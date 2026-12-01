import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 4: "Sekizinci Gün"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon ve sezon planı: docs/GECE_KANON.md.
// Bir hafta bitti; ikinci hafta başlıyor. Şafakta basamaktaki yabancı iz, Tayfun Sabuncuzade'nin gelişi, tapu dairesinde 1951 şerhi
// (satış durur, imza on beş kasıma kalır), Tayfun'un teklifi (bir hafta daha bekçilik), Nermin'in "bir hafta daha" ricası, kutunun çift
// dibinden 1971 notu (L.), Feride'nin sofrası ve annesinin kutusundaki fotoğraf, Kerem kapıda.
// Bitiş: gece yarısı Nermin yanındayken bile yirmi bir vuruş gelir, aceleyle, bahçenin altından (`son: true`, delil aceleci_vurus).
// YENİ KARAKTER: tayfun (Tayfun Sabuncuzade, index.js ortak cast'ında). Mekânlar: mahzen, yali, resmi_daire (tapu), kuzguncuk_oda.
// Önceki bölümlerden okunan bayraklar: plan_tapu, plan_sir, plan_deniz, yaninda_feride, yaninda_kerem, yaninda_salih, cuzdani_okudu,
//   kerem_ortak, salihi_savundu, feride_davet, feride_uzak, gul_yapragi, deftere_bakti, zorladi, not_kaydirdi, dosyayi_okudu, keremi_sordu,
//   haliya_bakti, carpiya_bakti, basamagi_kaldirdi, iz_birakmadi, feridede_kaldi, el_ele, keremle_kaldi, mektubu_verdi, salihe_soyledi.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   izi_cekti / dehlize_girdi / kapiyi_kapadi     şafakta yabancı izle ne yapıldı (izi_cekti: telefonla fotoğraf, ölçü)
//   tayfuna_yumusak / tayfuna_sert / tayfunu_yokladi   Tayfun'u nasıl karşıladın
//   kereme_iz / kereme_sustu / kerem_eli          arabada Kerem'e geceyi anlattın mı (kereme_iz: Kerem yabancı izi biliyor)
//   serh_kopya / tayfunu_izledi / kereme_destek   tapu dairesinde
//   tayfun_anahtar / kilide_hayir / kerem_sozlesme    Tayfun'un teklifi (hepsinde bekçilik bir hafta uzar)
//   nermine_soz / nermini_zorladi / lemani_sordu  Nermin'in "bir hafta daha"sı
//   notu_saliha / notu_nermine / notu_sakladi     çift dipteki 1971 notu kime gösterildi
//   feride_l / feride_yakin / anneyi_sordu        Feride'nin sofrasında
//   kerem_sofra / kerem_disarida / keremi_gonderdi    Kerem Feride'nin kapısında
// Gizli sayaçlar: sir (tayfunu_yokladi, tayfunu_izledi, izi_cekti), iz (serh_kopya, lemani_sordu, feride_l).

export const bolum4 = { start: 'd1', nodes: {
  d1: { set: 'mahzen', bolum: 'Bölüm 4 · Sekizinci Gün', mood: 'gergin', on: ['salih', 'nermin'], lines: [
    [N, 'Bir hafta bitti. Kimse gitmiyor. Ve üçüncü basamakta, senin ayağından iki numara büyük, ıslak bir ayakkabı izi kuruyor.'],
    [N, 'Fenerin ışığında iz yavaş yavaş soluyor. Önce topuk, sonra parmak ucu. Tabandaki tuz kalıyor yalnızca; beyaz, ince, balık kılçığı gibi çizgiler.'],
    [N, 'Yukarıda kapı zili ikinci kez çalıyor. Tayfun Bey bahçe kapısını kendi anahtarıyla açtı, ama yalının kapısını çalmayı seçti. Bir nezaket gösterisi. Ya da bir uyarı.'],
    [N, 'Salih merdivenin dibinde, avucunu duvara dayamış duruyor. Göğsünü tutmuyor. Tutmamak için çabaladığı belli.'],
    ['salih', 'Ben yukarı çıkarım. Tayfun Bey’i ben karşılarım. Sen burada beş dakika kal. Beş dakika. Sonra çık.'],
    [N, 'Nermin kapısının eşiğinde. Hırkasının iki ucunu göğsünde birleştirmiş, parmakları beyaz. Yabancı izin geçtiği taşlara bakıyor; sanki taşlar kirlenmiş.'],
    ['nermin', 'Bir haftalığına değil, demiştim ya. Karar ver, demiştim. Vazgeçtim. Bir hafta daha ver bana. Bir hafta. Bu sefer gerçekten bir hafta.'],
    [N, 'Bu cümleyi otuz yıl önce bir başkası da duymuştu. Salih’in yüzüne bakıyorsun. Salih başını çeviriyor.'],
    [N, 'Tapuya benimle gel demiştin ona. Şimdi tapu üç saat ötede, ve Nermin gün ışığından bir adım geri çekiliyor.', 'plan_tapu'],
    [N, 'Sırrı saklarız demiştin. Ama sır artık yalnızca sizin değil. Bir yabancı bu merdiveni ezbere inmiş.', 'plan_sir'],
    [N, 'Merdivensiz bir yere git demiştin. Kayık hâlâ rıhtımda. Ama dehlizdeki su, birinin o rıhtımı bu gece başka bir kayıkla kullandığını söylüyor.', 'plan_deniz'],
    [N, 'Şafakta Feride’nin omzuna yaslanmıştın. Feride şimdi yukarıda, salonda, elinde cezve, ne yapacağını bilmeden bekliyor.', 'yaninda_feride'],
    [N, 'Dehlizin ağzından soğuk bir hava esiyor. Deniz kokusu, bir de yabancı bir koku. Tıraş losyonu. Bu mahzende otuz yıldır kimse tıraş olmamıştı.']],
    ipucu: 'Beş dakikan var. İzi saklarsan elinde bir kanıt kalır, peşine düşersen bir yol, kapıyı kapatırsan bir insan.',
    choices: [
      { t: 'Telefonunla izi fotoğrafla, yanına kendi ayağını koyup ölç.', to: 'd1a', set: 'izi_cekti', guven: { sir: +1 } },
      { t: 'İzi dehlize kadar takip et.', to: 'd1b', set: 'dehlize_girdi' },
      { t: 'Nermin’i odasına sok, kapısını kapat, sürgüyü çektir.', to: 'd1c', set: 'kapiyi_kapadi', guven: { salih: +1 } }] },

  d1a: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Telefonun flaşı mahzeni bir anlığına bembeyaz yapıyor. Nermin gözlerini kapatıyor, yüzünü duvara dönüyor. Otuz yıldır böyle bir ışık görmemiş.'],
    [N, 'Ayağını izin yanına koyuyorsun. Senin ayakkabın bitiyor, izin burnu iki parmak daha gidiyor. Kırk dört numara, belki kırk beş. Tabanı yumuşak, kaymaz; tekne güvertesinde giyilen türden.'],
    [N, 'Bir fotoğraf daha. Bir tane daha. Tebeşir dairesine yaklaşıyorsun. Ekranda daire çarpıdan farklı görünüyor. Beyaz değil gibi. Ama telefonun ekranı da yalan söyler, fenerin ışığı da.'],
    ['nermin', 'Sil onları. Hayır. Silme. Bilmiyorum. Bir fotoğrafta olmak nasıl bir şey, onu da bilmiyorum.'],
    [N, 'Telefonu cebine koyuyorsun. Cebin bir anda ağırlaşıyor. İçinde bir yabancının ayak izi var artık.']],
    next: 'd2' },

  d1b: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Dehliz alçak. Başını eğerek yürüyorsun. Duvarlar ıslak, tavandan arada bir damla iniyor, ensende soğuk bir parmak gibi duruyor.'],
    [N, 'İzler önce belirgin, sonra çamura karışıyor. Bir yerde biri duvara tutunmuş. Taşın yosunu silinmiş; beş parmak, iri bir avuç.'],
    [N, 'Kayıkhanenin rıhtımına çıkıyorsun. Salih’in beyaz kayığı yerinde. Ama rıhtımın öbür ucunda, demir halkada, taze kesilmiş bir halat parçası sallanıyor. Biri burada başka bir kayık bağlamış, aceleyle çözememiş, kesmiş.'],
    [N, 'Suyun üstünde gökkuşağı renkli ince bir leke. Motor yağı. Salih’in kayığının motoru yok.'],
    ['nermin', 'Ben buradan otuz yıl çıktım, girdim. Bir kere bile ip kesmedim. İp kesen, geri gelmeyi düşünmeyendir. Ya da çok acele edendir.'],
    [N, 'Nermin dehlizin ağzında duruyor, rıhtıma çıkmıyor. Doğu tarafı ağarıyor. Işık suyun üstünden kayıkhanenin içine sızıyor ve Nermin bir adım geri çekiliyor.']],
    next: 'd2' },

  d1c: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Nermin’in koluna dokunuyorsun. İrkiliyor, sonra seni tanıyor. Odasına geri giriyor. Kapı kapanmadan önce bir an sana bakıyor.'],
    ['nermin', 'Sürgüyü çekeyim mi? Otuz yıldır kimseden saklanmak için çekmedim onu. Kendimden saklanmak için çektim.'],
    [N, 'Pirinç sürgü taşa sürtünüyor. O uzun, ince ses. Sonra sessizlik. Kapının öbür yüzünde bir insanın sırtını kapıya dayadığını duyuyorsun.'],
    [N, 'Salih merdivenin ortasında durmuş, seni izliyor. Bir şey söylemiyor. Ama yukarı çıkmadan önce elini bir an omzuna koyuyor. Ağır, sıcak bir el.'],
    ['salih', 'Otuz yıl o kapıyı ben tuttum. Bu sabah sen tuttun. İyi tuttun.']],
    next: 'd2' },

  d2: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih'], lines: [
    [N, 'Salonda bir yabancı var. Uzun boylu, kır saçlı, deve tüyü bir palto. Paltoyu çıkarmamış. Oturmamış. Piyanonun önünde durmuş, kapağına bakıyor.'],
    [N, 'Elinde gümüş bir çakmak var. Kapağını açıyor, kapatıyor. Tık. Tık. Sigara yok. Hiç yakmıyor. Yalnızca açıp kapatıyor.'],
    ['tayfun', 'Siz {ad} olmalısınız. Bir hafta evime göz kulak oldunuz. Teşekkür ederim. Tayfun. Sabuncuzade.'],
    [N, 'Soyadını ayrı söylüyor, bir unvan gibi. Elini uzatmıyor. Gözleri seni tartıyor, sonra salonu, sonra masadaki iki kahve fincanını.'],
    [N, 'Feride yok. Mutfağın arka kapısından çıkıp gitmiş. Fincanlardan biri onun, biri Nermin’in. Nermin’in fincanının kenarında ince, kırmızı bir iz: kök boyası.'],
    ['tayfun', 'İki fincan. Misafiriniz mi vardı? Bekçiler misafir ağırlamaz diye bilirdim. Neyse. Ev artık sizin sorununuz değil.'],
    [N, 'Çakmak kapanıyor. Tık. Tayfun mahzen kapısına dönüyor. Kapının önündeki taşlıkta, yerde, tuzlu ince bir çizgi var. Senin taşıdığın ya da başkasının.'],
    ['tayfun', 'Mahzen kapısının önü ıslak. Bekçimiz geceleri denize mi giriyor, Salih Usta?'],
    [N, 'Salih cevap vermiyor. Tayfun’un yüzünde bir gülümseme var, ama gülümseme ağzında kalıyor; gözlerine çıkmıyor. Bu evde ilk kez biri mahzene doğrudan, korkmadan, bir mal gibi bakıyor.'],
    ['tayfun', 'Saat dokuzda tapudayız. Alıcı bekliyor, ben de bekliyorum. Babam bu evi hiç sevmezdi. Ben de sevmiyorum. Ama satmayı severim.'],
    [N, 'Piyanonun kapağına bir parmağıyla dokunuyor. Tozsuz kapak. Parmağına bakıyor. Bir şey düşünüyor ve söylemiyor.'],
    [N, 'Duvardaki fotoğraflara dönüyor. Düğün, kayık gezintisi, gül ağacının önündeki uzun boylu kadın. Boş çerçevenin bıraktığı açık renkli dikdörtgende bir an duruyor.'],
    ['tayfun', 'Buradaki fotoğrafı babam kaldırtmıştı. Ben çocuktum. Kimin fotoğrafıydı, hiç söylemedi. Bu evde söylenmeyen şeyleri saymaya kalksan yirmi bir vuruş yetmez.'],
    [N, 'Yirmi bir. Bu sayıyı ağzından kolayca çıkarıyor. Kerem’in ağzından mı duydu, Salih’in mi, başka birinin mi, bilmiyorsun. Ama biliyor.']],
    ipucu: 'Bu adam bu evin sahibi gibi konuşuyor. Ona nasıl davrandığın, onun sana ne kadar dikkat edeceğini belirleyecek.',
    choices: [
      { t: 'Kibar ol: “Hoş geldiniz. Kahve ister misiniz?”', to: 'd2a', set: 'tayfuna_yumusak' },
      { t: 'Soğuk ol: “Ev imzaya kadar bana emanet. Dokuzu dışarıda bekleyin.”', to: 'd2a', set: 'tayfuna_sert', guven: { salih: +1 } },
      { t: 'Yokla: “Gece biri mahzene girdi. Sizin bir haberiniz var mı?”', to: 'd2a', set: 'tayfunu_yokladi', guven: { sir: +1 } }] },

  d2a: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih'], lines: [
    ['tayfun', 'Kahve mi? Sağ olun. Ben kahveyi tapudan sonra içerim. Kazanılmış kahve daha güzel olur.', 'tayfuna_yumusak'],
    [N, 'Fincanlardan birini, Nermin’inkini, eline alıyor. Kenarındaki kırmızı ize bakıyor. Sonra fincanı yerine çok yavaş bırakıyor.', 'tayfuna_yumusak'],
    [N, 'Tayfun kaşlarını kaldırıyor. Bir an, yalnızca bir an, kendi evinden kovulan bir adamın şaşkınlığı yüzünden geçiyor. Sonra gülüyor.', 'tayfuna_sert'],
    ['tayfun', 'Emanet. Ne güzel bir kelime. Babam da bu evi kendine emanet sanırdı. Peki. Dokuzda görüşürüz, bekçi.', 'tayfuna_sert'],
    [N, 'Salih’in bıyığı belli belirsiz kıpırdıyor. Bir gülümseme değil. Bir onay.', 'tayfuna_sert'],
    [N, 'Çakmak yarıda duruyor. Kapak açık. Tayfun’un parmağı çarkın üstünde. İki saniye. Sonra kapak kapanıyor. Tık. Tık. İki kez.', 'tayfunu_yokladi'],
    ['tayfun', 'Biri mi girdi? Ne ilginç. Eski evler gece konuşur, emlakçımız öyle der. Belki bir kedi. Salih Usta’nın kedisi.', 'tayfunu_yokladi'],
    [N, 'Kedi. İlk sabah Salih de sana kedi demişti. Tayfun bunu nereden biliyor? Salih’in yüzü taş gibi. O da aynı şeyi düşünüyor.', 'tayfunu_yokladi'],
    [N, 'Tayfun kapıya yürüyor. Eşikte durup mahzen kapısına son bir kez bakıyor, sonra sana.'],
    ['tayfun', 'Bir şey daha. Satış günü mahzen boş ve kilitli olacak. Kilit getirdim. Arabada. Salih Usta takar.'],
    [N, 'Kapı kapanıyor. Salih elini kapı koluna koyup bir süre öyle kalıyor. Sonra fısıldıyor, sana değil, kapıya.'],
    ['salih', 'Babası da böyle konuşurdu. Necdet Bey. Hiç bağırmazdı. Bağırmaya gerek duymazdı.']],
    next: 'd3' },

  d3: { set: 'yali', bolum: 'Sabah', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Sekizi çeyrek geçe Kerem geliyor. Takım elbise giymiş, kravatı yamuk, saçları ıslak. Arabadan inerken dosyayı düşürüyor, kâğıtlar bahçe yoluna saçılıyor.'],
    [N, 'Toplamana yardım ediyorsun. Kerem’in elleri titriyor. Bir kâğıdı iki kez yere düşürüyor.'],
    ['kerem', 'Uyumadım. Bu gece iskelede ne oldu, bilmiyorum. Bilmek istemiyorum. Yani istiyorum. Ama dokuzdan sonra.', 'yaninda_kerem'],
    ['kerem', 'Bu sabah dörtte yokuşun başındaydım. Arabada. Kornaya basmadım. Bir şey olmadı demek. Değil mi? Olmadı?', 'kerem_ortak'],
    ['kerem', 'Cüzdanı okumuştun. Salih Usta’ya yanlış bakmışım. Bu sabah ilk iş ondan özür dileyeceğim. Tapudan sonra. Ya da önce.', 'cuzdani_okudu'],
    ['kerem', 'Salih Usta’yı savunmuştun. Haklı mıydın, bilmiyorum. Ama bu sabah yüzüne bakınca haklı olduğunu düşündüm. Garip.', 'salihi_savundu'],
    ['kerem', 'Tayfun Bey seni de istiyor. Teslim tutanağı varmış. Bekçi olarak sen de imzalayacakmışsın. Evin sağlam teslim edildiğine dair.'],
    [N, 'Sağlam. Bu evin neresi sağlam? Mahzenin arka duvarı bir kapı, basamağın altı bir posta kutusu, piyanonun içi bir zil. Bu ev bir saatin içi gibi. Her şey bir şeye bağlı.'],
    [N, 'Arabaya biniyorsunuz. Kerem kontağı çeviriyor, sonra çevirmeyi unutuyor. Elleri direksiyonda. Sana dönüyor.'],
    ['kerem', 'Yüzün bembeyaz. Bir şey oldu. Bana söyle. Ya da söyleme. Ama bir şey oldu.']],
    ipucu: 'Kerem sana bakıyor. Ona ne anlatırsan, o bunu taşıyacak; kime taşıyacağını henüz bilmiyorsun.',
    choices: [
      { t: 'Anlat: “Bu sabah biri mahzene girdi. Bir yabancı. İzini gördüm.”', to: 'd3a', set: 'kereme_iz', guven: { kerem: +1 } },
      { t: '“Tapudan sonra. Şimdi sür.”', to: 'd3a', set: 'kereme_sustu' },
      { t: 'Bir şey deme. Elini direksiyondaki elinin üstüne koy.', to: 'd3a', set: 'kerem_eli', guven: { kerem: +1 } }] },

  d3a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Bir yabancı mı? Mahzene mi? Nasıl? Kapı... Kapının kilidi yok. Tamam. Tamam. Bunu Tayfun Bey’e söylemeyelim. Ya da söyleyelim. Hayır. Söylemeyelim.', 'kereme_iz'],
    [N, 'Kerem bir an susuyor. Gözünü yoldan ayırmadan telefonuna bakıyor, ekranı ters çeviriyor. Bir mesaj gelmiş olmalı. Okumuyor.', 'kereme_iz'],
    [N, 'Kerem başını sallıyor. Sorduğu soruyu geri almıyor; yalnızca bekletiyor. Bir emlakçının sabrı. Bir de başka bir şeyin.', 'kereme_sustu'],
    [N, 'Kerem’in eli direksiyonun üstünde kaskatı. Sonra gevşiyor. Elini çekmiyor. Arabayı tek elle kullanıyor, yokuşu iniyorsunuz; vites değiştirmesi gerekince bile elini bırakmıyor, vitesi senin elinle değiştiriyor.', 'kerem_eli'],
    ['kerem', 'Bu kötü bir fikir. Yani güvenlik açısından. Yani tamamen yanlış. Bırakma ama.', 'kerem_eli'],
    [N, 'Boğaz’ın kıyısı sabah trafiğiyle dolu. Vapur iskelesinde insanlar simit alıyor, martılar çığlık atıyor. Bir haftadır yalının içinden dünyanın böyle gürültülü olduğunu unutmuşsun.'],
    [N, 'Yan aynada yalı küçülüyor. Üst kattaki genç kız odasının perdesi aralık. Bir an orada biri duruyor gibi geliyor. Sonra yokuş dönüyor ve yalı kayboluyor.']],
    next: 'd4' },

  d4: { set: 'resmi_daire', bolum: 'Tapu, saat 09.00', on: ['tayfun', 'kerem'], delil: 'serh', lines: [
    [N, 'Tapu dairesi floresan ışığı ve kâğıt kokuyor. Uzun bir bekleme salonu, numaratör, plastik sandalyeler. Bir köşede çay ocağı fokurduyor.'],
    [N, 'Tayfun Bey en öndeki sandalyede, bacak bacak üstüne atmış oturuyor. Yanında avukatı: ince, gri takım elbiseli, hiç gülümsemeyen bir adam. Alıcının temsilcisi telefonla konuşuyor.'],
    [N, 'Kerem’in numarası geliyor. Bir memurun masasına oturuyorsunuz. Memur yaşlı, gözlüklerini burnunun ucuna indirmiş, ağır ağır klavyeye bakıyor.'],
    [N, 'Memur ekrandaki bir satırda duruyor. Kaşlarını kaldırıyor. Arkasındaki dolaba gidip kalın, yeşil bir cilt çıkarıyor. Tozunu üflüyor.'],
    [N, 'Cildin sayfaları el yazısı. Mürekkep kahverengiye dönmüş. Memur parmağıyla bir satırı takip ediyor. Dudakları kıpırdıyor.'],
    [N, 'Bin dokuz yüz elli bir tarihli bir şerh. Memur sesli okuyor, yavaş, kelimeleri tartarak: “Saadet Hanım vasiyeti gereğince taşınmaz kız evlatta kalır. Erkek evlat oturur, tasarruf edemez. Vasiyetin aslı malikte.”'],
    [N, 'Salonda bir sessizlik oluyor. Çay ocağı bile susmuş gibi.'],
    ['kerem', 'Ama... bu şerh sistemde yoktu. Ben her kaydı çektim. İki kez.'],
    [N, 'Memur gözlüğünün üstünden Kerem’e bakıyor. Bir babanın oğluna bakışı. Sabırlı ve biraz acıyan.'],
    [N, 'Sistemde yok, çünkü sisteme hiç girilmemiş. Cilt elli yıl dolapta kalmış. Bir satış olmadan kimse açmamış. Bu evi bir de babası satmaya kalkmıştı, değil mi? Bin dokuz yüz doksan altıda. O zaman da kimse bu cildi açmamıştı. Açtırmamışlardı.'],
    [N, 'Memur başını kaldırıyor. Vasiyetin aslı olmadan bu satışı yapamayacağını söylüyor. Ya vasiyetin aslı getirilecek ve satışa engel olmadığı görülecek, ya da mahkeme şerhi kaldıracak.'],
    [N, 'Tayfun’un avukatı bir şey fısıldıyor. Tayfun kımıldamıyor. Çakmağı avucunda, kapalı.'],
    [N, 'Kerem’in dosyasındaki o taklit imzalı sözleşme geliyor aklına. Bin dokuz yüz doksan altıda Rüştü Bey de bu satıra mı takılmıştı? Kızının imzası yetmeyecekti belki. Kızının kendisi lazımdı.', 'dosyayi_okudu'],
    [N, 'Kerem sana annesinin evini anlatmıştı. Şimdi dosyasının kenarını tutan parmaklarının ucu beyaz. Bir evin peşinatı, bir satırın altında titriyor.', 'keremi_sordu'],
    [N, 'Kız evlat. Bu satırı yazan kim? Saadet Hanım kim? Kaybolan bir kız, kızlarını bırakmayan bir ev, kızlara kalan bir yalı. Feride’nin annesinin masalı bir anda bir tapu cildinden yükseliyor.']],
    ipucu: 'Bu salonda üç kişi aynı satırı duydu ve her biri başka bir şey anladı. Sen hangisine bakarsan, onu anlayacaksın.',
    choices: [
      { t: 'Memurdan şerhin onaylı bir sureti iste.', to: 'd4a', set: 'serh_kopya', guven: { iz: +1 } },
      { t: 'Gözünü Tayfun’dan ayırma. Yüzü ne söylüyor?', to: 'd4b', set: 'tayfunu_izledi', guven: { sir: +1 } },
      { t: 'Kerem’in yanında dur. Komisyonu gözünün önünde eriyor.', to: 'd4c', set: 'kereme_destek', guven: { kerem: +1 } }] },

  d4a: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Memur seni süzüyor. Bir bekçinin bu kâğıdı neden istediğini soracak sanıyorsun. Sormuyor. Fotokopi makinesine gidiyor.'],
    [N, 'Makine ısınırken arkanda bir tık sesi. Tayfun’un çakmağı. Bir kez açılıp kapanıyor. Sonra bir daha.'],
    [N, 'Sureti eline aldığında kâğıt hâlâ sıcak. Altında memurun mührü, imzası. Bin dokuz yüz elli bir. Saadet Hanım. Kız evlat.'],
    [N, 'Şerhin kenarında, eski cildin sayfasında, el yazısıyla küçük bir not daha var; memur onu fotokopiye almamış. Göz ucuyla okuyorsun: “1971’de malik değişikliği talebi, reddedildi.”'],
    [N, 'Bin dokuz yüz yetmiş bir. Kimse sana bu yıldan söz etmedi. Kâğıdı katlayıp iç cebine koyuyorsun. Tayfun’un gözü cebinde.']],
    next: 'd5' },

  d4b: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Kerem’in yüzü bembeyaz. Alıcının temsilcisi telefonu kapatmış. Avukat kaşlarını çatmış. Herkes şaşkın.'],
    [N, 'Tayfun değil. Tayfun şaşkın değil. Memur satırı okurken başını bir kez bile kaldırmadı. Bir cümleyi ilk kez duyan biri başını kaldırır.'],
    [N, 'Çakmak avucunun içinde. Başparmağı kapağın kenarını okşuyor. Sakin, ritmik. Saydığın vuruşlar gibi.'],
    [N, 'Sonra Tayfun avukatına eğilip bir şey söylüyor. Dudaklarını okuyamıyorsun ama bir kelimeyi seçiyorsun. Kısa bir kelime. Aslı.'],
    [N, 'Tayfun bu şerhi biliyordu. Bunu bilerek gelmiş. Belki de bu yüzden bu kadar acele ediyor. Bir cildin dolaptan çıkmasından önce satışı bitirmek istemiş.'],
    [N, 'Göz göze geliyorsunuz. Tayfun gülümsüyor. Bu sefer gülümseme gözlerine kadar çıkıyor. Ve o gözlerde hiç şaşkınlık yok.']],
    next: 'd5' },

  d4c: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Kerem dosyasını karıştırıyor. Aynı kâğıtları baştan sona, sonra sondan başa. Şerhi bulmaya çalışıyor; bulamayacağını bile bile.'],
    [N, 'Elini sırtına koyuyorsun. Kerem duruyor. Derin bir nefes alıyor. Omuzlarının bir karış indiğini hissediyorsun.'],
    ['kerem', 'Annemin evinin peşinatı. Şu anda bir dolabın içinde, elli yıllık bir ciltte, bir satırın altında kaldı.'],
    ['kerem', 'Komik, değil mi? Ben bu evi satamadığım için üzülmem gerekirken içimde bir yer seviniyor. Bir yer “oh” diyor. Senin yüzünden. O evin yüzünden.'],
    [N, 'Kerem gülüyor, gözleri nemli. Dosyayı kapatıyor, kucağına bastırıyor. İlk gün yaptığı gibi. Bir kalkan gibi. Ama bu kez kalkanın arkasında sen de varsın.']],
    next: 'd5' },

  d5: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Dışarıda, tapu dairesinin merdivenlerinde, Tayfun seni yakalıyor. Kerem birkaç basamak aşağıda, telefonda alıcıyla konuşuyor; elini havada sallıyor, açıklamaya çalışıyor.'],
    ['tayfun', 'Bir aksilik. Eski evler eski kâğıt çıkarır. Avukatım bir haftada halleder. Mahkemeye başvuruyoruz bugün. Aslı olmayan şerh kalkar.'],
    ['tayfun', 'Yeni tarih on beş kasım. Sabah dokuz. Noteri yalıya getireceğim; tapu dairesinin floresanlarını bir daha görmek istemiyorum.'],
    [N, 'On beş kasım. Kerem’in dosyasındaki o taklit imzanın tarihi. Bir kızın kaybolduğu gecenin sabahı. Tayfun bu tarihi rastgele seçmiş olabilir mi?'],
    ['tayfun', 'Sizden bir ricam var. Bir hafta daha kalın. Sigorta evde birini istiyor. Ücretinizi iki katına çıkarırım. Salih Usta’ya güvenim tam değil. Size tam.'],
    [N, 'Bunu söylerken sana bakmıyor. Yalının yönüne bakıyor, Boğaz’ın öbür ucuna. Sanki yalıyı buradan görebiliyormuş gibi.'],
    ['tayfun', 'Tek şartım şu: mahzen kilitli kalacak. Kilidi bugün taktırıyorum. Anahtarı bende, bir tanesi de sizde. Başkasında değil. Salih Usta’da hiç değil.'],
    [N, 'Bir hafta daha. Nermin de aynı şeyi istedi. İki ayrı insan, iki ayrı sebeple, aynı yedi günü istiyor senden.'],
    [N, 'Hayır dersen biri başka gelir. Tayfun’un seçtiği biri. O biri de mahzen kapısına bir mal gibi bakar.']],
    ipucu: 'Kalacaksın, bu belli. Ama hangi anahtarı cebine koyduğun, kime karşı sorumlu olduğunu belirleyecek.',
    choices: [
      { t: 'Kabul et, Tayfun’un uzattığı anahtarı al.', to: 'd5a', set: 'tayfun_anahtar' },
      { t: '“Kalırım. Ama mahzene kilit yok. Salih Usta’nın kuralı var.”', to: 'd5a', set: 'kilide_hayir', guven: { salih: +1 } },
      { t: '“Kalırım. Ama sözleşmeyi Kerem’le yaparım, sizinle değil.”', to: 'd5a', set: 'kerem_sozlesme', guven: { kerem: +1 } }] },

  d5a: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Tayfun paltosunun cebinden bir anahtar çıkarıyor. Yeni, parlak, pirinç. Avucuna bırakırken parmakları seninkilere değmiyor. Değmemeye özen gösteriyor.', 'tayfun_anahtar'],
    ['tayfun', 'Güzel. Akıllı insanlarla çalışmayı severim. Kilidi öğlen bir usta takacak. Siz de başında durursunuz.', 'tayfun_anahtar'],
    [N, 'Anahtar avucunda ağır. Bu anahtarla açılacak kapının arkasında bir insan yaşıyor. Tayfun’un bilmediği. Ya da bildiği.', 'tayfun_anahtar'],
    [N, 'Tayfun bir an sana bakıyor. Sonra gülüyor. Kısa, kuru bir gülüş.', 'kilide_hayir'],
    ['tayfun', 'Bir bahçıvanın kuralı. Peki. Kilit yok. Ama mahzene bir şey olursa, sizden bilirim. Sizden ve Salih Usta’dan.', 'kilide_hayir'],
    [N, 'Kazandın mı, kaybettin mi, bilmiyorsun. Tayfun bir şeyi kolayca bıraktı. Kolayca bırakan, başka bir yerden alacağını bilendir.', 'kilide_hayir'],
    ['kerem', 'Ben mi? Benimle mi? Olur. Yani olur. Sözleşme yazarım. Öğlene. Kahveyle birlikte.', 'kerem_sozlesme'],
    [N, 'Tayfun kaşlarını kaldırıyor, Kerem’e bakıyor. Kerem bakışın altında biraz küçülüyor, sonra kendini toparlayıp dikleşiyor. Bir santim. Ama dikleşiyor.', 'kerem_sozlesme'],
    ['tayfun', 'Emlakçımız bekçi de oldu. Ne güzel. Herkes terfi ediyor bu hafta.', 'kerem_sozlesme'],
    [N, 'Tayfun arabasına biniyor. Kapıyı kapatmadan önce durup sana sesleniyor.'],
    ['tayfun', 'Bu arada. Alıcının mimarı yarın gelecek. Orhan Bey. Bahçeye, temele bakacak. Ona yardımcı olun. Kayıkhaneyi de görmek istiyor. Çok meraklı bir adamdır.'],
    [N, 'Kayıkhane. İlk gün Kerem de söylemişti. Mimar kayıkhaneye açılan eski kapıyı soruyormuş. Evi hiç görmeden.']],
    next: 'd5b' },

  d5b: { set: 'yali', bolum: 'Öğle', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Öğlen yalının kapısında bir çilingir minibüsü duruyor. Çilingir genç, sakızlı, kulağında kulaklık. Elinde parlak, ağır bir asma kilit, bir de matkap.', 'tayfun_anahtar'],
    [N, 'Salih bahçede, gül ağacının dibinde durup izliyor. Matkap yeşil kapının pervazına girerken yüzü bir cenazede duran adamın yüzü. Otuz yıl kilitsiz kalmış bir kapı, on dakikada kilitleniyor.', 'tayfun_anahtar'],
    [N, 'Çilingir işini bitirip anahtarlardan birini sana veriyor. Öbürünü bir zarfa koyup “Tayfun Bey’e” diye üstüne yazıyor. Bir üçüncü anahtar daha var. Onu da cebine atıyor. “Yedek” diyor. “Bizde durur.”', 'tayfun_anahtar'],
    [N, 'Öğlen yalının kapısında bir çilingir minibüsü duruyor. Sen kapıya çıkıp Tayfun Bey’in vazgeçtiğini söylüyorsun. Çilingir omuz silkiyor, sakızını patlatıyor, gidiyor.', 'kilide_hayir'],
    [N, 'Salih bahçeden izliyor. Minibüs yokuşu tırmanınca kulübesinin kapısına yaslanıp gözlerini kapatıyor. Bir dakika. İki. Sonra gözlerini açıp sana tek kelime söylüyor: “Sağ ol.”', 'kilide_hayir'],
    [N, 'Öğlen yalının kapısında bir çilingir minibüsü duruyor. Kerem’in telefonu çalıyor; Kerem çilingirle telefonda tartışıyor, “Sözleşmede kilit yok” diyor, “Bekçinin onayı lazım.” Çilingir anlamıyor ama gidiyor.', 'kerem_sozlesme'],
    [N, 'Salih bahçede, olanları izliyor. Kerem’in arabası uzaklaşırken başını iki yana sallıyor. Yüzünde bir şey var: bir emlakçının bir bahçıvanın kapısını korumasına alışamamış bir şaşkınlık.', 'kerem_sozlesme'],
    [N, 'Salih seni kulübesine çağırıyor. İçerisi sıcak, soba yanıyor. Sedirin üstünde ilaç kutuları; iki tanesi yeni, eczane etiketli.'],
    ['salih', 'Bugün tepsiyi sen indir. Ben inemem. Kalbim değil. Dizlerim. Kalbim de. İkisi birden.'],
    [N, 'Kalkıp mutfaktan tepsiyi getiriyor. Örtüyü özenle örtüyor, kenarına bir dal lavanta iliştiriyor. Ellerini tepsinin kenarında bir an tutuyor. Bırakmak istemiyor.'],
    ['salih', 'Mercimek. Ekmek. Lokum. Lokumu sever, söylemez. Bir de kâğıt yazdım. Okuma. Okusan da bir şey olmaz ya. Okuma yine de.'],
    [N, 'Kulübenin penceresinden Feride görünüyor. Bahçe duvarının üstünden boynunu uzatmış, sana bir işaret yapıyor: başparmak yukarı, sonra aşağı, sonra omuz silkme. Tapu ne oldu, diyor.'],
    [N, 'Duvara gidip ona anlatıyorsun. Şerh. Saadet Hanım. Kız evlat. On beş kasım. Feride dinlerken elleri taşın üstünde, parmakları yosunu kazıyor.'],
    ['feride', 'Kız evlat. Annem bu evin kızlarını hep söylerdi. Kızlarını bırakmaz derdi. Belki yanlış anlamışız. Belki ev kızlarını bırakmıyor değil, kızlarından başkasına gitmiyor.'],
    [N, 'Feride bunu söyledikten sonra susuyor. Kendi cümlesinden kendisi ürkmüş gibi. Sonra duvardan iniyor. “Akşam yemekte” diyor. “Unutma.”']],
    next: 'd6' },

  d6: { set: 'mahzen', bolum: 'Öğleden sonra', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Öğleden sonra mahzene iniyorsun. Elinde bir tepsi. Salih kulübesinde uzanıyor; sabahki kornadan beri göğsünü ovuyor, tepsiyi ilk kez sana verdi.'],
    [N, 'Birinci, ikinci, üçüncüyü atla. Tepside bir kâse mercimek, ekmek, bir dilim lokum. Bir de Salih’in büyük harfleriyle bir kâğıt: “BUGÜN TAPU YOK. EV SENİN.”'],
    [N, 'Kapı aralık. Nermin tezgâhın başında. Kirkiti elinde, ama vurmuyor. Yarım kalmış halıya bakıyor; merdivenin başındaki fenerli figüre.'],
    [N, 'Odayı ilk kez gün içinde görüyorsun. Soba alçak yanıyor. Tavandan sarkan lavanta demetleri sobanın sıcağında hafifçe dönüyor. Raflarda defterler, sırtlarında yıllar. Duvarda tek bir saat, ama akrebi yok; yalnızca bir yelkovan.', 'deftere_bakti'],
    [N, 'Dün gece omzunla yüklendiğin kapının iç yüzünde, sürgünün hemen altında, taze bir çizik var. Nermin sabah onu bir parça yünle silmeye çalışmış. Çizik silinmemiş, yalnızca parlamış.', 'zorladi'],
    [N, 'Kapının altından kaydırdığın kâğıt tezgâhın kenarına iliştirilmiş. “Yarın gece. Söz.” Bir çiviyle değil, kırmızı bir iplikle bağlanmış.', 'not_kaydirdi'],
    ['nermin', 'Salih’in yazısı bugün titrek. Ona bir şey olmuş. Söyleme. Biliyorum. Otuz yıldır yazısından hastalığını okurum.'],
    [N, 'Tepsiyi tezgâhın yanına bırakıyorsun. Nermin kâğıdı okuyor. “Ev senin.” Okuyor, bir daha okuyor. Kâğıdı göğsüne bastırıyor.'],
    ['nermin', 'Ev benim. Otuz yıldır kimse bunu bana yazmamıştı.'],
    [N, 'Ona tapudaki şerhi anlatıyorsun. Saadet Hanım. Kız evlat. Nermin dinlerken kirkiti bırakıyor.'],
    ['nermin', 'Saadet Hanım babaannemin annesi. Paşanın kızı. Bu evin hanımı. Evi kızlarına bırakmış, oğullarına değil. Bunu bilmiyordum. Babam da bilmiyordu, sanırım.'],
    ['nermin', 'Bilseydi o gece beni üçüncü basamakta yakalamazdı. Ya da daha sıkı yakalardı.'],
    [N, 'Odanın arka duvarında, yatağın ayak ucunda, ilk gece fark etmediğin bir şey görüyorsun. Duvara yarı gömülü, küçük, demir bir kapak. Pas tutmuş. Bir fırın kapağı büyüklüğünde.'],
    ['nermin', 'O mu? Halamın kapısı. Annem öyle derdi. Leman halam. Ben doğmadan boğulmuş. On yedi yaşındaymış. Annem o kapıyı hiç açtırmazdı. Ben de hiç açmadım. Otuz yılda bir kere bile.'],
    [N, 'Bu evde her kuşakta bir kız kaybolurmuş. Feride ilk gün söylemişti. Bir masal gibi. Şimdi bir duvarda, demir bir kapak olarak duruyor.'],
    ['nermin', 'Bir hafta. Sabah sana bir hafta dedim. Söz verir misin? Bir hafta sonra gün ışığına çıkacağım. Ya da çıkamayacağımı kabul edeceğim. Ama bir hafta.']],
    ipucu: 'Nermin bir söz istiyor. Ona söz verirsen bir güven, onu zorlarsan bir korku, halasını sorarsan bir kapı kazanırsın.',
    choices: [
      { t: '“Söz. Bir hafta. Bu sefer gerçekten.”', to: 'd6a', set: 'nermine_soz', guven: { salih: +1 } },
      { t: '“Bir hafta çok. Tayfun beklemeyecek. Yarın çık.”', to: 'd6a', set: 'nermini_zorladi', guven: { salih: -1 } },
      { t: '“Önce Leman’ı anlat. Halanı.”', to: 'd6a', set: 'lemani_sordu', guven: { iz: +1 } }] },

  d6a: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Nermin başını sallıyor. Bir kırmızı yün ipliği koparıp bileğine bağlıyor. Sonra bir tane daha koparıp senin bileğine. Düğüm küçük, sıkı.', 'nermine_soz'],
    ['nermin', 'Söz düğümü. Annem öğretti. Çözülürse söz bozulmuş demektir. Çözülmez ama. Ben bağladım.', 'nermine_soz'],
    [N, 'Nermin’in yüzü bir anda kapanıyor. Bir pencerenin kepengi iner gibi. Kirkiti eline alıyor, tezgâha dönüyor.', 'nermini_zorladi'],
    ['nermin', 'Yarın. Herkes yarın der. Babam da yarın demişti. Yarın imzalayacaksın. Ben otuz yıldır yarına inanmıyorum.', 'nermini_zorladi'],
    [N, 'Bir süre sırtı sana dönük oturuyor. Sonra kirkit iniyor. Tak. Bir sıra oturtuyor. Konuşma bitti.', 'nermini_zorladi'],
    ['nermin', 'Leman halam. Fotoğrafını bir kez gördüm. Babamın masasında, ters çevrilmiş bir çerçevede. Uzun boylu, gülerken burnunu kırıştıran bir kız.', 'lemani_sordu'],
    ['nermin', 'Annem derdi ki halam da halı dokurmuş. Benden önce. Bu tezgâhı belki o da kullandı. Bin dokuz yüz yetmiş bir. Bir kasım gecesi. İskeleden düşmüş. Necdet amcam görmüş, öyle anlatmış.', 'lemani_sordu'],
    ['nermin', 'Ben doğduğumda o çoktan bir masaldı. Bu evde kızlar önce masal olur, sonra kaybolur. Ya da önce kaybolur, sonra masal olur. Hangisi, bilmiyorum.', 'lemani_sordu'],
    [N, 'Demir kapağa bakıyorsun. Kapağın kenarında, pasın altında, bir zamanlar kazınmış bir harf. Tırnakla. Bir L mi, bir çizik mi, seçemiyorsun.'],
    [N, 'Nermin tepsideki kâğıdı katlayıp hırkasının cebine koyuyor. Sonra sana bakıyor.'],
    ['nermin', 'Kutuyu boşalttın mı hiç? Basamağın altındakini. Ben otuz yıldır yalnızca en üstteki kâğıdı alırım. Dibine hiç bakmadım. Salih de bakmaz. İkimiz de korkarız galiba. Ne korkusu, bilmem.']],
    next: 'd7' },

  d7: { set: 'mahzen', mood: 'gece', on: [], delil: 'l_notu', lines: [
    [N, 'Akşam. Üçüncü basamağın önünde diz çöküyorsun. Tebeşir çarpısı, yanında o yabancı daire. Daire sabahtan beri biraz silinmiş; biri üstüne basmış, belki sen.'],
    [N, 'Tahtayı kaldırıyorsun. Teneke lokum kutusu yerinde. Kâğıtları tek tek çıkarıp dizine koyuyorsun. Otuz yılın soruları ve cevapları. Yağdı mı. Açtı mı. Üşüyorum. Yorgan getirdim.'],
    [N, 'Kutu boşaldığında elinde beklenenden ağır. Bir tenekenin ağırlığı değil bu. Dibine parmak boğumunla vuruyorsun. Tok değil.'],
    [N, 'Çift dip. Basamağın altında bir sır, sırrın altında bir sır daha. Bu ev bir soğan gibi; her kat bir öncekini örtüyor.'],
    [N, 'Bıçağın ucuyla dibi kaldırıyorsun. Altında, paslı tenekenin içinde, sararmış, katlanmış tek bir kâğıt. Kâğıt Nermin’in kâğıtlarından da eski. Kenarları kahverengi, katları neredeyse yırtılmış.'],
    [N, 'Açıyorsun. Mürekkep. Kurşun kalem değil. Yuvarlak, aceleci, genç bir el yazısı.'],
    [N, '“İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. L.”'],
    [N, 'Altında bir tarih: on dört kasım bin dokuz yüz yetmiş bir.'],
    [N, 'Basamağın altını ilk kaldırdığın gün tebeşirin bir kolunu silmiştin. O kol yeniden çizilmiş. Salih çizmiş. Ama bu kâğıdı Salih de hiç görmemiş.', 'basamagi_kaldirdi'],
    [N, 'İlk gün bıçağın ucuyla iz bırakmadan kaldırmıştın bu tahtayı. Bugün de öyle kaldırdın. Ellerin artık bu basamağı tanıyor; bir kutunun kapağını açar gibi.', 'iz_birakmadi'],
    [N, 'Elin titriyor. On dört kasım. Nermin’in kaybolduğu gece. Ondan yirmi beş yıl önce aynı gece. L. Leman. Boğulduğu söylenen kız. Gidiyorum diye yazmış. Boğulan biri gidiyorum demez.'],
    [N, 'İsmail kim? Senet hangi senet? Bugün tapu dairesinde duyduğun kelime mi? Ve sarnıç. Bu evin bir sarnıcı mı var?'],
    [N, 'Kızlara basamağı öğret. Üçüncü basamak, zil, kutu. Bu kural Nermin’den önce de vardı. Bu basamak Nermin için yapılmamış. Nermin bu basamağı miras almış.'],
    [N, 'Kâğıdı fenerin ışığına tutuyorsun. Arkasında, silik bir kalemle, bir çocuk çizimi: kare, üçgen, bir kapı. Kapının içinde bir nokta. İlk gece mahzen kapısının iç yüzünde gördüğün işaretin aynısı.', 'carpiya_bakti'],
    [N, 'Yukarıda, bahçe kapısı gıcırdıyor. Salih kulübesinden çıkmış, yalıya doğru yürüyor. Ağır ağır, bir eli göğsünde.']],
    ipucu: 'Bu kâğıt elli beş yıldır biri tarafından bulunmayı bekledi. Kime gösterirsen, o kişi bu evi başka türlü görecek.',
    choices: [
      { t: 'Salih’e göster. İsmail adını o tanıyabilir.', to: 'd7a', set: 'notu_saliha', guven: { salih: +1 } },
      { t: 'Nermin’e götür. Bu onun halası.', to: 'd7b', set: 'notu_nermine' },
      { t: 'Şimdilik kimseye gösterme. Cebine koy.', to: 'd7c', set: 'notu_sakladi', guven: { sir: +1 } }] },

  d7a: { set: 'mahzen', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih merdivenin başında duruyor. Kâğıdı uzatıyorsun. Gözlüğünü takıyor. Okuyor. Gözlüğünü çıkarıyor, siliyor, yeniden takıyor.'],
    ['salih', 'İsmail benim babam.'],
    [N, 'Bunu çok sessiz söylüyor. Mahzenin taş duvarları bile yankılamıyor.'],
    ['salih', 'Babam bu bahçenin bahçıvanıydı. Ben doğmadan beş yıl önce... Hep bir şey anlatacak gibi olurdu. Anlatmadı. Öldüğü gece bana yalnızca bir şey söyledi. Basamağa basma, oğlum. O kızlar basmaz.'],
    ['salih', 'Ben sandım ki Nermin’i kastediyor. Nermin daha o zaman küçücüktü. Kızlar dedi. Çoğul. Ben hiç sormadım.'],
    [N, 'Salih merdivenin basamağına oturuyor. İkinciye. Üçüncünün hemen üstüne. Kâğıdı dizinin üstünde tutuyor.'],
    ['salih', 'Otuz yıldır bu kutuyu babamdan miras sandım. Babam da birinden miras almış. Bu ev bizi kuşaklar boyu aynı kapının önüne dikmiş.']],
    next: 'd8' },

  d7b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kâğıdı iki eliyle alıyor. Okuyor. Uzun süre bir şey söylemiyor. Sonra kâğıdı yüzüne yaklaştırıp kokluyor.'],
    ['nermin', 'Lavanta. Elli beş yıl sonra hâlâ. Annem lavantayı halamdan öğrenmiş, derdi. Ben sanırdım annemin âdeti.'],
    ['nermin', 'Gidiyorum diye yazmış. Boğulmamış. Gitmiş. Kaçmış. Benim gibi. Benden önce.'],
    [N, 'Gülüyor. Sesli, kısa. Sonra gülüşü bir hıçkırığa dönüyor, onu da yutuyor.'],
    ['nermin', 'Kızlara basamağı öğret. Bana kimse öğretmedi. Ben kendim öğrendim. Ya da öğrettiler de ben duymadım. Bir zil, bir kutu, bir kâğıt. Bunlar benden önce de vardı. Ben yalnızca devam ettim.'],
    [N, 'Kâğıdı göğsüne bastırıyor. Sonra demir kapağa, halasının kapısına bakıyor. Bakışı değişmiş. Korku değil artık. Merak.']],
    next: 'd8' },

  d7c: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Kâğıdı katlıyor, gömleğinin iç cebine koyuyorsun. Çift dibi yerine oturtuyorsun. Kutuyu kapatıyorsun. Tahta yerine.'],
    [N, 'Bu evde herkesin bir sırrı var. Salih’in, Nermin’in, Feride’nin, Tayfun’un. Şimdi senin de var. Kimseye göstermediğin, elli beş yıllık bir kâğıt.'],
    [N, 'Merdiveni çıkarken bir şey fark ediyorsun. Kutunun yanından geçen zil teli. Tahtanın altında, duvara girdiği yerde, tel çizilmiş. Yeni bir çizik. Biri teli yerinden oynatmaya çalışmış ve beceriksizce bırakmış.'],
    [N, 'Bu sabahki yabancı. Basamağa bastı, zili çaldırdı. Sonra telle oynadı. Neden? Zili susturmak için mi? Bir dahaki gelişinde kimse duymasın diye mi?'],
    [N, 'Yukarı çıkıyorsun. Salih kapının ağzında. Sana bakıyor. Cebinde bir şey taşıdığını biliyor. Sormuyor. Otuz yıldır kimseye bir şey sormamanın ustası.']],
    next: 'd8' },

  d8: { set: 'kuzguncuk_oda', bolum: 'Akşam', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride’nin evi bu akşam başka kokuyor. Tarçın, tereyağı, kızarmış soğan. Masada mum yok. Bir avize, bütün ampulleriyle yanıyor.'],
    ['feride', 'Söz vermiştim. Mercimek değil. Mum da yok. Düzgün bir yemek. Fırında kabak, pilav, bir de annemin tarifiyle bir tatlı. Tarifini bulamadım, aklımdan yaptım.', 'feride_davet'],
    ['feride', 'Bu gece benimle yemek ye. Dün bana evinde kal demiştin. Tehlikeli diye. Ben de bu gece sana evimde kal diyorum. Tehlikeli değil diye.', 'feride_uzak'],
    [N, 'Feride’nin saçında yine bir gül yaprağı var. Bu sefer kurumuş. Dünkü yaprak. Saklamış.', 'gul_yapragi'],
    [N, 'Halı yine yerinde. Feride bu akşam onun üstüne bir sandalye koymuş. Senin sandalyeni. Üstüne basabilesin diye mi, basmayasın diye mi, anlamıyorsun.'],
    ['feride', 'Onu gördüm. Nermin’i. Merdivenden inip yüzünü gördüm. Sana anlatamam ne hissettiğimi. Kırkına merdiven dayamış bir kadın olarak sekiz yaşındaki kendimi gördüm.'],
    ['feride', 'Bana “Hâlâ çalıyor musun?” dedi. Şarkıyı. Evet dedim. Otuz yıldır her gece. Bilmeden ona çalıyormuşum.'],
    [N, 'Yemek yiyorsunuz. Feride bu sefer çorbasını karıştırıp bırakmıyor. Yiyor. Sen de yiyorsun. Bir haftadır ilk kez bir sofradan doymuş kalkıyorsun.'],
    [N, 'Tatlıdan sonra Feride kalkıp dolaptan bir kutu çıkarıyor. Annesinin kutularından biri. Kapağında solmuş bir kalemle: “Çengelköy.”'],
    ['feride', 'Bütün gün bunları karıştırdım. Nermin’i gördükten sonra annemin her şeyine başka bakıyorum. Bak.'],
    [N, 'Bir fotoğraf. Siyah beyaz, kenarları tırtıklı. Yalının iskelesinde, on altı on yedi yaşlarında bir kız. Uzun boylu, rüzgârda saçları uçuşuyor, gülerken burnunu kırıştırıyor.'],
    [N, 'Fotoğrafın arkasında mürekkeple: “L. 1969.”'],
    ['feride', 'Annemin kutusunda neden Sabuncuzadelerin kızının fotoğrafı var? Annem o evi hiç sevmezdi. Kapısından bile geçmezdi. Sevmediği bir evin kızının fotoğrafını neden saklar insan?'],
    [N, 'Cebindeki kâğıdı düşünüyorsun. Aynı L. Aynı yıllar.', 'notu_sakladi']],
    ipucu: 'Feride’nin elinde bir fotoğraf, senin elinde bir isim. Ona ne verirsen, gece onunla başka bir yere varacaksınız.',
    choices: [
      { t: 'L’nin notunu anlat: “Leman. Boğulmamış. Gitmiş.”', to: 'd8a', set: 'feride_l', guven: { iz: +1 } },
      { t: 'Fotoğrafı bırak. Elini tut: “Bu gece yalnızca sen ve ben.”', to: 'd8a', set: 'feride_yakin', guven: { feride: +1 } },
      { t: '“Annen nasıl biriydi? Nereden gelmişti?”', to: 'd8a', set: 'anneyi_sordu' }] },

  d8a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride dinliyor. Fotoğraf elinde. Her kelimede fotoğrafa bakıyor, sonra sana. Leman. Gidiyorum. Senet. Sarnıç.', 'feride_l'],
    ['feride', 'Gitmiş. Boğulmamış. Peki nereye gitmiş? Elli beş yıl. İnsan bir yere gitse, bir gün geri gelir. Değil mi?', 'feride_l'],
    [N, 'Feride fotoğrafı masaya koyuyor. Sonra bir şey düşünüyor ve yüzü bir an karanlıklaşıyor. Bir düşünceyi düşünmemeye çalışıyor; beceremiyor.', 'feride_l'],
    [N, 'Elini tutuyorsun. Feride fotoğrafı bırakıyor. Kutu açık kalıyor. Kimse kapatmıyor.', 'feride_yakin'],
    ['feride', 'Bir haftadır her şey o evle ilgili. Bir akşam da başka bir şeyle ilgili olsun. Seninle mesela.', 'feride_yakin'],
    [N, 'Feride gülüyor, sonra gülmeyi bırakıyor. Parmakları parmaklarının arasında. Avizenin bütün ampulleri yanıyor; Feride uzanıp düğmeye basıyor, yarısını söndürüyor. Yarısı yeterli.', 'feride_yakin'],
    ['feride', 'Annem mi? Çengelköy’den gelmiş. Babamla, balıkçı Rıza’yla evlenmiş, buraya taşınmışlar. Ben doğmadan sekiz yıl önce. Ailesi yokmuş. Hiç kimsesi. Hiç bayram ziyaretimiz olmadı.', 'anneyi_sordu'],
    ['feride', 'Bir de... annem hep sol bileğini kapatırdı. Bilezikle, saatle, uzun kolla. Bir yara izi varmış. İp izi. Çocukken sorardım, “Bir kapı kapandı üstüme” derdi. Ben masal sanırdım.', 'anneyi_sordu'],
    [N, 'Bir kapı kapandı üstüme. Nermin’in odasındaki demir kapak geliyor gözünün önüne. Halamın kapısı.', 'anneyi_sordu'],
    [N, 'Kapı çalıyor. Üç kez, kısa. Feride irkiliyor. Saat on bir. Bu saatte bu kapıyı kimse çalmaz.'],
    [N, 'Kapının camından bir silüet. Bir beden büyük bir ceket. Elinde bir kese kâğıdı. Kerem.']],
    next: 'd9' },

  d9: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem'], lines: [
    ['kerem', 'Rahatsız etmiyorum, değil mi? Yalıya gittim, ışıklar kapalıydı. Salih Usta kulübeden “Feride Hanım’dalar” diye seslendi. “Dalar” dedi. Çoğul.'],
    [N, 'Kerem kese kâğıdını uzatıyor. İçinde sıcak kestane. Kâğıdın dibi buharla ıslanmış.'],
    ['kerem', 'Sözleşmeyi getirdim. Bekçilik sözleşmesini. İmzalaman lazım. Bir de... kestane. Kestaneyi sözleşme için getirmedim.', 'kerem_sozlesme'],
    ['kerem', 'Bir şey söylemem lazım. Tapudan sonra Tayfun Bey beni yemeğe çağırdı. Gitmedim. Ama çağırdı. İlk kez.'],
    [N, 'Feride kapının yanında, kollarını göğsünde kavuşturmuş duruyor. Kestaneye bakıyor, Kerem’e bakıyor, sana bakıyor. Yüzünde bir şey var; hesap gibi, kıskançlık gibi, ikisinin arası.'],
    ['feride', 'Gelin içeri, Kerem Bey. Yemek bitti ama tatlı kaldı. Aklımdan yaptım, kimse beğenmedi. Siz de beğenmezsiniz.', 'keremle_kaldi'],
    ['feride', 'Kestane mi? Ne kibar. Bizim mahallede kestaneyi ancak birinin gönlünü almak için getirirler.', '!keremle_kaldi'],
    [N, 'Kerem kızarıyor. Kesesi elinde, eşikte duruyor. İçeri adım atmıyor. Senin bir şey söylemeni bekliyor.'],
    [N, 'Sabah arabada elini tutmuştun. Kerem de bunu hatırlıyor; gözü bir an ellerine kayıyor.', 'kerem_eli']],
    ipucu: 'Bir kapı eşiğinde iki insan sana bakıyor. Kimi içeri alırsan, kim dışarıda kalırsa, bu gece o hatırlanacak.',
    choices: [
      { t: '“Gir Kerem. Üçümüz oturalım.”', to: 'd9a', set: 'kerem_sofra' },
      { t: 'Kerem’le kapının önüne çık, biraz konuş.', to: 'd9a', set: 'kerem_disarida', guven: { kerem: +1, feride: -1 } },
      { t: '“Yarın konuşalım Kerem. Bu gece olmaz.”', to: 'd9a', set: 'keremi_gonderdi', guven: { feride: +1, kerem: -1 } }] },

  d9a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?kerem_sofra', 'kerem?kerem_disarida'], lines: [
    [N, 'Kerem içeri giriyor. Halıyı görüyor, bu sefer basmamak için sıçramıyor; Feride’nin halının üstüne koyduğu sandalyeye bakıyor, kendi sandalyesini halının kenarına çekiyor.', 'kerem_sofra'],
    [N, 'Üçünüz masada. Kestaneler soyuluyor, kabuklar bir tabakta birikiyor. Feride tatlıdan Kerem’e bir kaşık veriyor. Kerem tadıyor, gözleri büyüyor.', 'kerem_sofra'],
    ['kerem', 'Bu... bu çok güzel. Annemin yaptığına benziyor. Annem bunu Çengelköy’de bir komşusundan öğrenmiş.', 'kerem_sofra'],
    [N, 'Feride’nin kaşığı yarı yolda duruyor. Çengelköy. Bu akşam bu kelime ikinci kez masaya düştü.', 'kerem_sofra'],
    [N, 'Kapının önünde, sokak lambasının altında, Kerem kesesini sana veriyor. Elleri boşalınca ne yapacağını bilemiyor, ceplerine sokuyor.', 'kerem_disarida'],
    ['kerem', 'Ben kıskanç biri değilim. Hiç olmadım. Bu akşam ilk kez yokuşta arabada oturup bir pencereye baktım ve “Orada ne konuşuyorlar?” dedim. Bu çok kötü. Bunu söylemem de kötü.', 'kerem_disarida'],
    [N, 'Arkanda pencerenin perdesi kıpırdıyor. Feride. Bakmıyormuş gibi bakıyor. Kerem de görüyor, sesini alçaltıyor.', 'kerem_disarida'],
    [N, 'Kerem bir an sana bakıyor. Sonra başını sallıyor. Kestaneyi sana uzatıyor, eşikten geri çekiliyor.', 'keremi_gonderdi'],
    ['kerem', 'Haklısın. Geç oldu. Sözleşme yarına kalır. Kestane soğumasın ama.', 'keremi_gonderdi'],
    [N, 'Kapı kapanıyor. Feride bir şey demiyor. Kestanelerden birini alıp soyuyor, yarısını sana veriyor. Kabuğu avucunda sıcak.', 'keremi_gonderdi'],
    [N, 'Saat on ikiye çeyrek var. Bu gece Nermin sana bir söz verdi: yukarıda, salonda, seninle oturacak. Gece yarısını ilk kez mahzende değil, yukarıda karşılayacak.'],
    [N, 'Yalıya dönerken arkana bakıyorsun. Feride pencerede. Elini kaldırıyor. Bu sefer fincan yok. Bir el.']],
    next: 'd10' },

  d10: { set: 'yali', bolum: 'Gece yarısı', mood: 'gece', on: ['nermin'], delil: 'aceleci_vurus', son: true, lines: [
    [N, 'Salon karanlık. Yalnızca piyanonun yanındaki lamba yanıyor. Nermin kanepenin bir ucunda, sen öbür ucunda. Arada bir battaniye, bir hafta önce senin üstünden kayıp düşen o battaniye.'],
    [N, 'Nermin bahçe kapısından girdi. Merdivensiz yoldan. Odasının sobasını söndürmeden, kirkitini tezgâhın üstüne bırakarak. Otuz yılda ilk kez gece yarısı tezgâhın başında olmayacak.'],
    ['nermin', 'Garip. Saat on ikiye yaklaştıkça ellerim kaşınıyor. Kirkiti arıyor. Otuz yıl. Eller unutmaz.'],
    [N, 'Elinde bir kırmızı yün ipliği var. Parmaklarında dolayıp çözüyor, dolayıp çözüyor.'],
    [N, 'Bileğindeki söz düğümüne bakıyorsun. Nermin de bakıyor. Düğüm yerinde.', 'nermine_soz'],
    [N, 'Pencerenin dışında bahçe karanlık. Feride’nin penceresinde ışık. Salih’in kulübesinde ışık. Bu gece bütün ışıklar yanık; kimse uyumuyor.'],
    [N, 'Saat on iki.'],
    [N, 'Nermin nefesini tutuyor. Sen de. Bu gece vuruş gelmeyecek. Vuran burada, yanında, elinde bir yün ipliği.'],
    [N, 'Tak.'],
    [N, 'Nermin’in parmaklarındaki iplik gerilip kopuyor. Gözleri sana dönüyor. İri, kapkara.'],
    [N, 'Tak. Tak. Tak. Aşağıdan. Ayaklarının altından. Ama mahzenden değil. Daha uzaktan. Bahçenin altından, denize doğru bir yerden.'],
    ['nermin', 'Bu ben değilim. Ben buradayım. Bu ben değilim.'],
    [N, 'Sayıyorsun. Sekiz. Dokuz. On. Bir şey yanlış. İlk gece bir insanın sabrı gibi gelmişti bu ses. Şimdi sabırsız. Vuruşların arası bir uzuyor, bir kısalıyor. Biri sayarken acele ediyor.'],
    ['nermin', 'Benim vuruşlarımın arası hep aynıdır. Annem öyle öğretti. Kalp gibi değil, nefes gibi. Bu nefes değil. Bu biri koşarken vuruyor.'],
    [N, 'On dokuz. Yirmi. Yirmi bir. Sessizlik.'],
    [N, 'Sonra, sessizliğin altında, çok hafif, başka bir ses. Metalin taşa sürtünmesi. Bir keski. Bir kez. İki kez. Vuruşların örttüğü ses bu. Yirmi bir vuruş biter bitmez susuyor.'],
    [N, 'Piyanonun sessiz tuşu kımıldamıyor. Bu gece kimse teli çekmedi. Ama birisi, bu evin gece yarısı dilini öğrenmiş ve o dili bir örtü gibi kullanıyor.'],
    [N, 'Nermin ayağa kalkıyor. Pencereye gidiyor, camı açıyor. Gece havası içeri doluyor; tuz, yosun ve uzaklarda bir motor sesi.'],
    ['nermin', 'Halamın kapısı. Bahçenin altında. Annem “Orası sarnıç, orası Leman’ın” derdi. Biri oraya giriyor. Benim sesimle.'],
    [N, 'Bahçeden bir fener sallanıyor. Salih kulübesinden çıkmış, göğsünü tutarak kuru havuza doğru yürüyor. Havuzun başında durup fenerini taşlara tutuyor. Sonra yere, havuzun dibine eğiliyor, kulağını taşa dayıyor.'],
    [N, 'Feride’nin penceresinde ışık sönüyor. Bir dakika sonra yan evin kapısı açılıyor. Feride paltosunu sırtına atmış, bahçe duvarına koşuyor. Yarı yolda duruyor; Salih’e bakıyor, sonra salonun açık penceresine, sana.'],
    [N, 'Nermin pencereden çekilmiyor. Gece yarısı, açık bir pencerenin önünde, bahçeye bakıyor. Otuz yılda ilk kez. Elleri pervazın üstünde, kopmuş ipliğin iki ucu parmaklarında.'],
    ['nermin', 'Otuz yıldır bu ses beni korudu. Kimse inmedi, çünkü herkes korktu. Şimdi biri bu korkuyu bana karşı kullanıyor. Kendi sesimden korkacağım bir geceyi hiç düşünmemiştim.']],
    gelecek: 'Gelecek bölüm: Kızlar Senedi. Bahçenin altında bir oda var ve biri Nermin’in sesiyle o odanın kapısını açmaya çalışıyor. Yarın sabah bir mimar gelecek. Kayıkhaneyi görmek istiyor.' }
} };
