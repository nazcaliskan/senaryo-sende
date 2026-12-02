import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 2: "Duvarın Ardındaki Ses"
// İkinci, üçüncü ve dördüncü gün. Basamaktaki nota cevap; Feride 1996 gecesini anlatır (Rüştü Bey'in borçları,
// imzası istenen Nermin, açık bulunan kayıkhane kapısı, gözaltına alınan Salih, paşa efsanesi); Kerem'in dosyası (tapu,
// gaiplik kararı, taklit imza); çiydeki yalınayak izler; Salih'in kulübesindeki mektup; tepsiyle yazışma.
// Bitiş: mahzenin arka duvarına vurulan üç vuruşa cevap gelir ve duvarın ardındaki ses oyuncunun adını söyler (`son: true`).
// YENİ KARAKTER (bu bölümün cast'ında): ses ("Duvarın ardındaki ses"; sahneye çıkmaz, 3. bölümde Nermin olur).
// Mekânlar: yali, kuzguncuk_oda (Feride'nin evi), bahce (gece, Salih'in kulübesi ve kayıkhane), mahzen.
// 1. bölümden okunan bayraklar: feride_tanik, soz_verdi, alay_etti, cay_koydu, ilk_gece_indi, ilk_gece_komsu,
//   feridede_kaldi, kerem_davet, kereme_anlatti, tel_buldu, basamagi_kaldirdi, iz_birakmadi.
// Bu bölümün bayrakları (3. bölüm okur):
//   adini_yazdi / soru_yazdi / bos_birakti         kutudaki nota cevap
//   haliya_bakti / salihi_sordu / gordugunu_sordu  Feride'nin anlattıklarında neye yönelindi
//   inandi / feride_suphe / el_ele                 Feride'nin "fener" anısına cevap
//   dosyayi_okudu / keremi_sordu / mimari_oyaladi  Kerem'in dosyası
//   kayikhaneye_gitti / kulubeye_gitti / gece_feride   çiydeki izler
//   mektubu_aldi / salihe_guvendi / polis_dedi     Salih'in kulübesi
//   davet_yazdi / ikinci_bardak / tepsiye_dokunmadi    tepsi
//   keremle_kaldi / ucu_birlikte / feridele_kaldi  dördüncü gece kiminle
//   duvara_vurdu / adini_soyledi / bekledi         arka duvar

export const cast = {
  ses: { ad: 'Duvarın ardındaki ses', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

export const bolum2 = { start: 'b1', nodes: {
  b1: { set: 'mahzen', bolum: 'Bölüm 2 · Duvarın Ardındaki Ses', mood: 'gergin', on: ['feride?feride_tanik'], lines: [
    [N, 'Kâğıt avucunda, “Adı ne?” sorusu kâğıdın üstünde, kurşun kalemin ucu da senin elinde bekliyor.'],
    [N, 'Mahzenden yükselen hava ensene değiyor ama aşağıdan hiçbir ses gelmiyor. Bu sessizlik, gece yarısının vuruşlarından bile kötü.'],
    [N, 'Feride feneri tutuyor ve ışık titriyor, çünkü onun eli titriyor. Bir şey söylemek istiyor, söylemek yerine dudaklarını ısırıyor.', 'feride_tanik'],
    [N, 'Kalbin kulaklarında atıyor ve yanında kimse yok. Kâğıdı okuyan da, cevabı yazacak olan da, korkan da merak eden de yalnızca sensin.', '!feride_tanik'],
    [N, 'Destenin altındaki sararmış kâğıtların hepsinde aynı el yazısı, aynı kısa sorular var: “Yağmur yağdı mı?” “Erik ağacı çiçek açtı mı?” “Annemin gülünü budadın mı?” Ne bir tarih ne bir imza, yalnızca sorular.'],
    [N, 'Bazılarının altında başka bir elden, kocaman ve özenli büyük harflerle cevaplar var: “YAĞDI.” “AÇTI.” “BUDADIM.”'],
    [N, 'Birinde soru yok, tek kelime var: “Üşüyorum.” Altında büyük harflerle “YORGAN GETİRDİM” yazıyor ve kâğıdın kenarı, belli ki defalarca katlanıp açılmaktan yıpranmış.'],
    [N, 'Tahtayı kaldırırken tebeşir çarpısının bir kolunu silmiştin ve Salih bunu görecek.', 'basamagi_kaldirdi'],
    [N, 'Tahtaya iz bırakmadın ama kutunun içindeki düzeni, kâğıtların katını, kalemin yönünü Salih fark eder mi? Sen fark etmezsin. O eder.', 'iz_birakmadi'],
    [N, 'En alttaki, en eski kâğıdın kenarları dökülmüş, kurşunu silikleşmiş ve üstünde tek bir satır var: “Bir hafta, dedin. Bugün sekizinci gün.” Altında cevap yok.'],
    [N, 'Salih öğlen çarşıya inmişti ve döndüğünde ilk iş kutuya bakacak. Kâğıdın üstündeki boşluk seni bekliyor.']],
    ipucu: 'Kutuya ne yazarsan, aşağıdaki seni öyle tanıyacak. Hiçbir şey yazmamak da bir cevap.',
    choices: [
      { t: 'Adını yaz: “{ad}.”', to: 'b1b', set: 'adini_yazdi' },
      { t: 'Adının yerine bir soru yaz: “Sen kimsin?”', to: 'b1b', set: 'soru_yazdi' },
      { t: 'Hiçbir şey yazma. Kutuyu kapat, tahtayı yerine koy.', to: 'b1b', set: 'bos_birakti', guven: { salih: +1 } }] },

  b1b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Kalemi kâğıda bastırıyorsun ve adının harfleri o eğik, titiz yazının altında bir okul defterine yazılmış gibi çocukça duruyor.', 'adini_yazdi'],
    [N, '“Sen kimsin?” Soru işaretini koyarken kalemin ucu kırılıyor ve kâğıtta küçük, siyah bir yara kalıyor.', 'soru_yazdi'],
    [N, 'Kâğıdı olduğu gibi katlıyor, kutuyu kapatıyor, tahtayı yerine oturtuyorsun. Hiçbir şey olmamış gibi, ama oldu.', 'bos_birakti'],
    [N, 'İkindiye doğru Salih elinde fileyle dönüyor; içinde soğan, ekmek ve bir demet lavanta var. Kasımda lavantayı hangi pazarda bulduğunu kimse bilmez.'],
    [N, 'Fileyi mutfağa bırakıp doğruca mahzen kapısına gidiyor ve merdivenin başında eğiliyor. Uzun sürüyor; doğrulduğunda yüzü bembeyaz.'],
    [N, 'Bir eli kapının pervazında, öbürü göğsünde, gömleğinin cebinin üstünde. Nefesini toplamaya çalışıyor ve bunun yokuşla hiçbir ilgisi yok.'],
    ['salih', 'Adını yazmışsın.', 'adini_yazdi'],
    ['salih', 'Yazacak bir şey bulamamışsın. İyi. Bazen en doğru cevap budur. Ama kutuyu açtığını biliyorum {kh}. Kâğıtlar ters katlanmış.', 'bos_birakti'],
    ['salih', 'Kim olduğunu soruyorsun. Kim olduğunu bilsen ne yapacaksın?', 'soru_yazdi'],
    [N, 'Sana bakıyor ama kızgın değil, korkmuş. Altmış yaşında, iri yarı bir adamın senden korkması, kızgınlığından çok daha fazla ürpertiyor seni.'],
    ['salih', 'O kutu otuz yıldır iki kişinin arasında. Şimdi üç kişinin arasında. Bu ev üçüncü kişiyi kaldırır mı, bilmiyorum.'],
    [N, 'İki kişiden biri Salih, peki öbürü kim? Soru dilinin ucunda, ama Salih’in yüzü sormana izin vermiyor; sorarsan neyi kırdığını bilmeden bir şey kıracakmışsın gibi geliyor.'],
    [N, 'Cevabını beklemeden bahçeye çıkıyor ve bu sefer kulübesinin kapısını kapatıp sürgüsünü çekiyor, sesini duyuyorsun.'],
    [N, 'Akşamüstü telefonuna Feride’den bir mesaj düşüyor: “Akşam yemeğe gel. Anlatacaklarım var. Bu sefer hepsini.”']],
    next: 'b2' },

  b2: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Bahçe duvarını aşarken arkana bakıyorsun. Salih’in kulübesinin perdesi aralık, aralıkta bir göz var, sonra perde kapanıyor.'],
    [N, 'Feride’nin evinde sofra kurulmuş: iki tabak, bir tencere mercimek çorbası, bir kâse turşu ve masanın yarısını hâlâ işgal eden sözlükler. Elektrik varken bir de mum yakmış.'],
    ['feride', 'Mum mu? Bilmem. Annem hikâye anlatırken hep mum yakardı. Elektrikle anlatılan hikâye inandırıcı olmazmış.'],
    [N, 'Kanepede yattığın gecenin battaniyesi katlanıp sandalyenin arkasına asılmış; Feride onu kaldırmamış.', 'feridede_kaldi'],
    ['feride', 'İlk gece kapımı çaldığında yüzün kâğıt gibiydi. Bu akşam daha iyisin. Biraz.', 'ilk_gece_komsu'],
    ['feride', 'Demek ilk gece aşağı indin. Kimse inmez. Kerem bile o kapıyı açmaya korkuyor; açmak zorunda kalınca gözlerini kapatıp açıyor.', 'ilk_gece_indi'],
    ['feride', 'Otur. Çorba soğumadan anlatayım. Yoksa ikisi de soğur, hem çorba hem ben.'],
    [N, 'Ayaklarının altında eski, ağır, koyu kırmızı bir halı var ve bir köşesi kıvrılmış. Feride’nin terlikleri halının üstünde değil yanında duruyor, sanki halıya basmamaya özen gösteriyor.'],
    ['feride', 'Bin dokuz yüz doksan altı. Kasımın on dördü. O akşam fırtına vardı. Rüştü Bey, Nermin’in babası, salonda avukatıyla oturuyordu. Yanlarında da takım elbiseli iki adam.'],
    ['feride', 'Annem diyordu ki Rüştü Bey her şeyini kaybetmiş. Kumar falan değil; daha sıkıcı bir şey. Kötü yatırımlar, kefil olduğu arkadaşlar. Yalıyı satmaktan başka çaresi yokmuş.'],
    ['feride', 'Ama yalı onun değildi. Nermin’indi. Annesi ölürken her şeyini kızına bırakmıştı. Rüştü Bey’in satabilmesi için Nermin’in imzası lazımdı.'],
    [N, 'Feride kaşığını bırakıp pencereden yalıya bakıyor; salonda senin bıraktığın lamba yanıyor.'],
    ['feride', 'O gece bağırışlar duydum. Nermin’in sesi: “İmzalamayacağım!” Sonra bir kapı çarptı. Sonra mahzen kapısı. Onu tanırdım; o kapı mahalledeki bütün kapılardan başka türlü çarpar, tok ve alçak.'],
    ['feride', 'Sabah polis geldi. Nermin yoktu. Mahzende, kayıkhaneye açılan eski kapı ardına kadar açık bulundu. Deniz o gece kudurmuştu. Herkes Nermin’in suya düştüğünü düşündü.'],
    ['feride', 'Bir hafta denizi taradılar. Dalgıçlar geldi, gitti. Hiçbir şey bulamadılar. Bir ayakkabı bile.'],
    ['feride', 'Rüştü Bey her sabah iskelenin ucunda dururdu. Bir hafta. İki hafta. Sonra durmadı. Annem derdi ki adam kızını aramıyordu; imzasını arıyordu.'],
    [N, 'Feride’nin sesi bu cümlede sertleşip yeniden yumuşuyor, annesinin cümlesini annesinin sesiyle söylemiş gibi.'],
    [N, 'Soba çıtırdarken Feride çorbasını karıştırıyor da karıştırıyor, ama bir kaşık bile içmiyor.'],
    [N, 'Sen de içmiyorsun ve masada iki dolu tabak soğuyor. Pencerenin camında ikinizin yansıması, arkasında da yalının karanlık gövdesi duruyor.']],
    ipucu: 'Feride sana o geceyi anlatıyor. Neye bakarsan, o gecenin o köşesi aydınlanacak; öteki köşeler karanlıkta kalacak.',
    choices: [
      { t: 'Ayağının altındaki halıya eğil, köşesini düzelt.', to: 'b2a', set: 'haliya_bakti', delil: 'hali', guven: { iz: +1 } },
      { t: '“Salih o gece neredeydi?”', to: 'b2b', set: 'salihi_sordu', delil: 'ifade' },
      { t: '“Sen ne gördün, Feride? Sekiz yaşındaydın ama bir şey gördün.”', to: 'b2c', set: 'gordugunu_sordu', guven: { feride: +1 } }] },

  b2a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Halının kıvrık köşesini düzeltmek için eğilince elin desenin içine gizlenmiş küçük, beyaz bir düğüme takılıyor. Bir harf bu: N.'],
    [N, 'Halının ortasındaki desene ilk kez dikkatle bakıyorsun ve gördüğün şey dar, uzun, aşağı inen bir merdiven. Basamaklardan biri ötekilerden farklı renkte; üçüncüsü, bembeyaz.'],
    [N, 'Merdivenin dibinde, halının en karanlık köşesinde, oturmuş minicik bir figür var; elinde bir tarak mı bir kirkit mi tuttuğunu seçemiyorsun.'],
    ['feride', 'Onu Kapalıçarşı’dan aldım. Yedi yıl önce. Satıcı “Anadolu işi, eski” dedi. Ama yünü yeniydi. Ben o zaman anlamazdım.'],
    ['feride', 'Merdiveni ben de gördüm tabii. Gördüm ve aldım. Neden aldığımı hâlâ bilmiyorum. Eve getirdim, serdim ve bir daha üstüne basamadım.'],
    [N, 'Elini halının üstünde gezdiriyorsun. Düğümler sık, sağlam ve bir insanın aylarını alacak kadar sabırlı.'],
    ['feride', 'Satıcıyı hatırlıyorum. Malı ona hep aynı adam getiriyormuş. Her mevsim bir halı. Yaşlı, bıyıklı, şapkalı. Hiç pazarlık etmezmiş.'],
    ['feride', 'Bir de şunu demişti, unutmadım: “Bu halıları dokuyan, dünyayı görmüyor ama her şeyi biliyor. Bakın, her halıda bir deniz var.”'],
    [N, 'Kenar bordürüne bakıyorsun ve gerçekten de baştan sona dalga: mavi, lacivert, beyaz köpük. Bir yerinde, dalgaların arasında, küçük beyaz bir kayık var.'],
    [N, 'İkiniz de aynı anda pencereye bakıyorsunuz. Bahçenin öbür ucunda Salih’in kulübesinin ışığı yanıyor.']],
    next: 'b3' },

  b2b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Salih. O zaman yirmi yaşındaydı. Bahçıvanın oğlu. Nermin’e âşıktı. Bütün mahalle bilirdi. Bir Nermin bilmezdi. Ya da bilirdi de belli etmezdi.'],
    [N, 'Feride kalkıp bir çekmeceden bir dosya çıkarıyor; içinde annesinin sakladığı sararmış bir gazete sayfası var: “Bahçıvanın oğlu üç gün gözaltında kaldı.”'],
    ['feride', 'İfadesinde tek bir cümle varmış. Annem ezberlemişti: “Onu mahzene ben indirdim. Kapıda ben bekledim. Ondan sonrasını kimseye söylemem.”'],
    ['feride', 'Delil yok diye bıraktılar. Rüştü Bey ertesi bahar kalpten öldü. Salih o günden beri o evden bir gece bile ayrılmadı. Otuz yıl. Bir gece bile.'],
    [N, 'Feride gazeteyi katlıyor. Kenarlarına parmak izleri sinmiş, bu sayfa çok okunmuş.'],
    ['feride', 'Mahallede iki türlü konuşulur. Biri der ki Salih onu öldürdü, vicdanından gidemiyor. Öbürü der ki Salih onu bekliyor. Ben hangisine inandığımı bilmiyorum.'],
    [N, 'Fotoğrafta iki polisin arasında yirmi yaşında bir delikanlı var, başı dik. Gözleri kameraya değil, kameranın arkasındaki yalıya bakıyor.'],
    ['feride', 'Ben Salih’ten hiç korkmadım. Ama ona hiçbir şey de sormadım. Bu ikisi aynı şey olabilir mi sence?']],
    next: 'b3' },

  b2c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride uzun süre cevap vermiyor. Kaşığı tabağın dibine sürtünüyor ve ince, yorgun bir ses çıkarıyor.'],
    ['feride', 'Işık gördüm. O gece, fırtınanın ortasında, kayıkhanenin yanında. Bir fener. Ama denize doğru gitmiyordu. Denizden eve doğru geliyordu.'],
    ['feride', 'Polise söyledim. Sekiz yaşındaydım, kimse dinlemedi. Annem “rüya gördün” dedi. Ben de büyüdükçe rüya gördüğüme inandım.'],
    [N, 'Sesindeki bir şey bir çocuğun sesi gibi incelip yeniden kendi sesine dönüyor.'],
    ['feride', 'Yıllar sonra annem öldü, ben bu eve döndüm. Ve ilk gece... ilk gece o feneri yine gördüm. Aynı yerde. Aynı saatte. Kayıkhaneden eve doğru.'],
    [N, 'Sana bakan gözleri parlıyor; ağlamak üzere olduğu için değil, biri sonunda o soruyu sorduğu için.'],
    ['feride', 'Bunu kimseye anlatmadım. Psikoloğuma bile. Psikoloğum da bir gün gelip o yalıyı satın alırsa diye.'],
    [N, 'Gülüyor, sen de gülüyorsun ve gülüşünüz mumun alevini yalıya doğru eğiyor. Alev bir an öyle kalıyor, sonra doğruluyor.']],
    next: 'b3' },

  b3: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Annem başka bir şey de anlatırdı. Çok eski bir şey. Yalının ilk sahibi bir paşaymış. Kızını yalının altına kapattırmış.'],
    ['feride', 'Ölü değil. Diri. Kız sevdiği adamla kaçmak istemiş. Paşa da “Bu ev kızlarını bırakmaz” demiş. O günden beri yalının her kuşağında bir kız kaybolurmuş.'],
    [N, 'Feride gülüyor ama gülüşü çabucak tükeniyor.'],
    ['feride', 'Saçma, değil mi? Ben de öyle diyorum. Gündüz.'],
    ['feride', 'Ama gece... Gece annemin sesini duyuyorum: “Pencereden çekil, Feride. O ev kızları sever.” Ben de çekilmiyorum. Otuz yıldır çekilmiyorum.'],
    [N, 'Mumun alevi kısalıyor ve Feride yenisini yakmıyor. Yarı karanlıkta yüzü daha genç görünüyor: sekiz yaşında bir kızın yüzü, otuz sekiz yaşında bir kadının gözleri.'],
    [N, 'Gece yarısına az kaldı ve Feride saatine bakmadan bunu biliyor. Sandalyesini pencereye çeviriyor, ardından yanındakini de.'],
    ['feride', 'Her gece yirmi bir vuruş. Saymayı bıraktım sanıyordum. Sonra fark ettim, saymayı bırakamamışım.'],
    [N, 'Yan yana oturuyorsunuz. Dizleriniz birbirine değmiyor, değmemesi için ikiniz de biraz uğraşıyorsunuz.'],
    ['feride', 'O tel, piyanodaki. Bulduğundan beri aklımdan çıkmıyor. Biri aşağıdan nota çalıyor. Kime çalıyor?', 'tel_buldu'],
    ['feride', 'Kerem’le konuştun mu bugün? Bana da aradı. Senin numaranı verdiği için özür diledi. Sonra seni sordu. İki kere.', 'kerem_davet']],
    ipucu: 'Feride’ye ne dersen, otuz yıldır kimseye söyleyemediği bir şeye cevap vermiş olacaksın.',
    choices: [
      { t: '“Ben sana inanıyorum. O feneri gördün.”', to: 'b3a', set: 'inandi', guven: { feride: +1 } },
      { t: '“Belki gerçekten rüyaydı. Sekiz yaşındaydın.”', to: 'b3a', set: 'feride_suphe', guven: { feride: -1 } },
      { t: 'Bir şey deme. Elini, pervazın üstünde, onun elinin yanına koy.', to: 'b3a', set: 'el_ele', guven: { feride: +1 } }] },

  b3a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir şey demeden başını sallıyor ama omuzları ilk kez gevşiyor, sanki otuz yıllık bir yükün bir köşesini sen tutmuşsun gibi.', 'inandi'],
    [N, 'Feride yüzünü cama çevirip “Haklısın” diyor, ama sesinden buna inanmadığı belli. Aranızdaki sandalye bir karış uzaklaşmış gibi.', 'feride_suphe'],
    [N, 'Elinin kenarı onunkine değiyor ve Feride elini çekmiyor. Cama bakmaya devam ediyor; camdaki yansımasında gülümsediğini görüyorsun.', 'el_ele'],
    [N, 'Saat on ikiyi vuruyor ve bir yerlerde, yalının altında, ilk vuruş geliyor. Tak.'],
    [N, 'Feride parmaklarıyla sayıyor, dudakları ses çıkarmadan kıpırdıyor. On dokuz. Yirmi. Yirmi bir.'],
    [N, 'Sonra karşıdan, yalının salonundan, o tek nota geliyor; bu evin camından bile duyuluyor ve ince, temiz bir soru gibi havada asılı kalıyor.'],
    ['feride', 'Yirmi bir. Hep yirmi bir. Bir eksik değil, bir fazla değil. Hayaletler bu kadar düzenli olur mu?'],
    [N, 'Cevabını beklemeden kalkıp fincanları topluyor. Seninkini alırken elin hâlâ pervazda; fincanı alıp elini orada bırakıyor.'],
    ['feride', 'Yarın Kerem gelecek, değil mi? Dosyalarıyla. Ona da anlat bunları. Emlakçılar hayalete inanmaz ama sayılara inanır.']],
    next: 'b4' },

  b4: { set: 'yali', bolum: 'Üçüncü gün', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Üçüncü günün sabahı Kerem kapıda; elinde iki karton bardak kahve, koltuğunun altında kalın bir dosya, gözlerinin altında mor halkalar var.'],
    [N, 'Kapıdan girerken ayakkabılarını siliyor, sonra bir daha siliyor, sanki ev onu tartıyor da temiz görünmek istiyor.'],
    ['kerem', 'Dün gece geldim ama kapıyı çalmadım. Arabada oturdum. Dinledim. Haklıymışsın. Boru sesi değil. Borular saymayı bilmez.', 'kerem_davet'],
    ['kerem', 'Anlattıklarını düşündüm bütün gece. Uyuyamadım. Bu yüzden erkenden geldim.', 'kereme_anlatti'],
    ['kerem', 'Borular, demiştin. Ben de inandım. Sonra dün gece buradan geçerken arabanın camını açtım. Borular hiç bu kadar düzenli konuşmaz.', 'kereme_yalan'],
    ['kerem', 'Tayfun Bey aradı. Alıcı acele ediyor. Mimar yarın değil, bugün öğleden sonra gelecek. Mahzene inmek istiyor. Ölçü alacak.'],
    [N, 'Mahzen kapısına bakıyorsun, Kerem de senin baktığın yere bakıyor ve sonra ikiniz de bakmamaya çalışıyorsunuz.'],
    ['kerem', 'Tapuda bir şey ters giderse bütün iş yatar. Bu yüzden her kâğıt elimde. Tapu kaydı, mahkeme kararı, vekâletler, eski sözleşmeler. İstersen sen de bak. Sıkıcıdır.'],
    ['kerem', 'Bir de Tayfun Bey’in avukatı aradı. Satış günü mahzenin boş ve kilitli teslim edilmesini istiyorlar. Kilitli. Kilidi olmayan bir kapıyı nasıl kilitli teslim edeceğim, bilmiyorum.'],
    [N, 'Dosyayı masaya bırakıp kahveni uzatıyor; parmakları seninkilere değince kahveyi neredeyse düşürüyor. Gülüyorsunuz ve gülüşünüz yalının tavanında biraz fazla uzun yankılanıyor.'],
    [N, 'Kerem elini dosyanın kapağına koyuyor ama açmıyor, sanki içinde uyuyan bir şeyi uyandırmaktan çekiniyor.']],
    ipucu: 'Bir dosyada otuz yıl var, bir bakışta tek bir öğleden sonra. Hangisine bakarsan, ötekini o gün kaçıracaksın.',
    choices: [
      { t: 'Dosyayı aç. Tapuyu ve mahkeme kararını oku.', to: 'b4a', set: 'dosyayi_okudu', delil: 'tapu', guven: { iz: +1 } },
      { t: 'Kerem’e sor: “Bu satış senin için neden bu kadar önemli?”', to: 'b4b', set: 'keremi_sordu', guven: { kerem: +1 } },
      { t: '“Mimarı oyala. Mahzen su aldı, bugün inilmez.”', to: 'b4c', set: 'mimari_oyaladi', guven: { salih: +1, kerem: -1 } }] },

  b4a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Tapu kaydı ince, resmî bir kâğıt. Malik Nermin Sabuncuzade, edinme sebebi miras, tarih de annesinin öldüğü yıl.'],
    [N, 'Altında mahkemenin gaiplik kararı var. Davacı kuzen Tayfun Sabuncuzade, karar tarihi geçen ayın on dördü; bir kasımın on dördü daha.'],
    [N, 'Bir paragrafı iki kez okuyorsun: “Gaip olduğuna karar verilen kişinin sağ olduğu anlaşılırsa karar hükümsüz kalır ve kişi mallarını geri isteyebilir.”'],
    ['kerem', 'O paragraf her kararda var. Formalite. Otuz yıl kayıp birinin çıkıp gelmesi... olmaz yani. Olmuşu yok.'],
    [N, 'Dosyanın arka kapağına iliştirilmiş bir kâğıt daha var: bin dokuz yüz doksan altı tarihli, sararmış bir satış vaadi sözleşmesi ve altında Nermin’in imzası.'],
    [N, 'İmza büyük, gösterişli, kendinden emin bir N. Kutudaki kâğıtlardaki o eğik, titiz N’ye hiç, ama hiç benzemiyor.'],
    ['kerem', 'O eski sözleşme geçersiz zaten. Rüştü Bey ölünce düştü. Neden hâlâ dosyada duruyor, ben de bilmiyorum. Avukatlar hiçbir şeyi atmaz.'],
    [N, 'Sözleşmenin tarihi on beş kasım, yani kızın kaybolduğu gecenin sabahı. Kaybolan bir kız, kaybolduğu sabah bir satış imzalamış.'],
    [N, 'Bir kızın imzasını bir başkası atmış ve kızın kaybolduğunu bile bile ertesi sabah tapuya gitmiş. Ama satamamış; bir şey eksik kalmış.'],
    [N, 'Bunu Kerem’e henüz söylemiyorsun. Dosyayı kapatıp geri verirken parmakların kâğıtların kenarında bir an fazla kalıyor.']],
    next: 'b5' },

  b4b: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Annem hasta. Ona bir ev almak istiyorum. Deniz görsün diye. Bu satıştan alacağım komisyon o evin peşinatı.'],
    [N, 'Söylerken sana bakmıyor, kahvesinin plastik kapağıyla oynuyor ve kapak çıtır çıtır ötüyor.'],
    ['kerem', 'Ayıp bir sebep değil, değil mi? Para. Herkesin bir mahzeni var işte. Benimki banka hesabım.'],
    [N, 'Gülüyor ve bu sefer gülüşü kendine değil, sana dönük.'],
    ['kerem', 'Bunu kimseye söylemedim. Tayfun Bey’e hiç söylemedim. Neden sana söyledim, onu da bilmiyorum. Bu ev insanı konuşturuyor galiba. Ya da sen.'],
    [N, 'Dosyayı açmadan çantasına koyuyor, fermuarı yarıya kadar çekip bırakıyor.'],
    ['kerem', 'Mimar yine de gelecek. Ama ben de yanında olacağım. Mahzene ben inmem, söylemiştim. Ama kapıda ışık tutarım.'],
    [N, 'Kapıdan çıkarken dönüp ceplerini yokluyor, bir şey unutmuş gibi. Hiçbir şey unutmamış; yalnızca biraz daha kalmak istemiş.']],
    next: 'b5' },

  b4c: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Su mu aldı? Dün su yoktu.'],
    [N, 'Gözlerinin içine bakıyorsun; Kerem bir saniye tartıyor, sonra telefonu çıkarıp mimarı arıyor.'],
    ['kerem', 'Hocam merhaba. Bugün olmuyor maalesef. Mahzende bir su meselesi. Evet. Evet, eski evler. Pazar olur mu? Olur. Sağ olun.'],
    [N, 'Telefonu kapatıp sana uzun uzun bakıyor ve yüzünde kırgınlıkla merak yan yana duruyor.'],
    ['kerem', 'Bir şey saklıyorsun. Ben de saklıyorum. Ama yalan söyleyeceğin tek kişi alıcının mimarı olsun, tamam mı? Bana söyleme.'],
    [N, 'Bahçede Salih çapayı bırakıp doğruluyor; konuşmayı duymuş. Başını bir kez, belli belirsiz eğiyor, ki bu Salih’in dilinde teşekkür demek.'],
    [N, 'Kerem bunu görmüyor ama sen görüyorsun. Salih’in yüzünde, yıllardır tek başına taşıdığı yükün bir köşesini bir yabancının hiç sormadan tuttuğunu görmenin şaşkınlığı var.']],
    next: 'b5' },

  b5: { set: 'bahce', bolum: 'Üçüncü gece', mood: 'gece', on: [], delil: 'ayak_izi', lines: [
    [N, 'Üçüncü gece de uyku yok. Saat üçte bahçeye çıkıyorsun, çimen ıslak ve çiy ayaklarını üşütüyor.'],
    [N, 'Vuruşlar çoktan bitti, nota çoktan çaldı, ama ev hâlâ uyumuyor. Duvarların içinde bir şey yürüyor; fareden daha ağır, fareden çok daha sabırlı.'],
    [N, 'Ay bulutların arkasında ve bahçenin dibinde, sahil duvarının yanında, kayıkhanenin taş kemeri karanlık bir ağız gibi açılıyor.'],
    [N, 'Çimenin üstünde küçük, çıplak ayak izleri var; çiyin içinde koyu yeşil lekeler gibi duruyorlar.'],
    [N, 'İzler kayıkhanenin kapısından çıkıp bahçenin ortasındaki eski gül ağacına gidiyor, gülün dibinde bir daire çizip geri dönüyor.'],
    [N, 'Gül ağacının dibinde yeni kazılmış bir avuç toprak, toprağın üstünde de bir taşla bastırılmış bir tutam lavanta var.'],
    [N, 'Kutudaki kâğıtlardan biri geliyor aklına: “Annemin gülünü budadın mı?”'],
    [N, 'Feride’nin sekiz yaşında gördüğü, denizden eve doğru gelen fener canlanıyor gözünde.', 'gordugunu_sordu'],
    [N, 'Halıdaki merdiven ve dibinde oturan o minicik figür geliyor gözünün önüne.', 'haliya_bakti'],
    [N, 'Kerem’in dosyasındaki taklit imza aklında: kaybolduğu sabah satış imzalayan bir kız. Ve otuz yıl sonra biri, gülün dibine lavanta bırakıyor.', 'dosyayi_okudu'],
    [N, 'Arkanda, yalının salonunda ışık yanmıyor ama camın ardında piyanonun kapağı açık. Oysa sen kapatmıştın.']],
    ipucu: 'İzler bir kapıya, bahçe bir adama, telefon bir pencereye çıkar. Hangisine gidersen, bu gecenin sonunda aynı adamın karşısında olacaksın; ama elin boş olmayabilir.',
    choices: [
      { t: 'İzleri kayıkhanenin kapısına kadar izle.', to: 'b5a', set: 'kayikhaneye_gitti' },
      { t: 'Salih’in kulübesinin kapısını çal.', to: 'b6', set: 'kulubeye_gitti', guven: { salih: -1 } },
      { t: 'Feride’yi ara. Penceresinden ne görüyor, sor.', to: 'b5c', set: 'gece_feride', guven: { feride: +1 } }] },

  b5a: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'İzler kayıkhanenin demir kapısında bitiyor ve kapı bir karış aralık. İçeriden su sesi ve yağ kokusu geliyor.'],
    [N, 'Fenerini kaldırınca içine deniz girmiş taş bir rıhtım görüyorsun; suyun üstünde boyası yeni, kürek sapları yağlanmış küçük, beyaz bir kayık var.'],
    [N, 'Rıhtımın ucundaki gaz lambasının camına elini yaklaştırıyorsun. Sıcak; biri onu birkaç dakika önce söndürmüş.'],
    [N, 'Kayıkhanenin yalıya bakan arka duvarında alçak, kapalı bir tahta kapı var ve öbür yüzünde bir şey yavaşça, uzaklaşarak sürtünüyor.'],
    [N, 'Kapıya elini koyup itiyorsun ama kımıldamıyor. Ne kilit deliği var ne kulp; bu kapı yalnızca öbür taraftan açılıyor.'],
    [N, 'Kayığın kıçında katlanmış bir yün battaniye, pruvasında bir sepet var; sepette yarım bir simit, bir şişe su ve kapağında bu ayın tarihi yazan bir dergi.'],
    [N, 'Hayaletler dergi okumaz, diye düşünüp gülmek istiyorsun. Gülemiyorsun.'],
    [N, 'Kapının dibinde, taşın üstünde, kapıya dönük ıslak bir ayak izi daha var. Gelmiş ve girmiş, hem de senden bir dakika önce.'],
    [N, 'Tam o sırada arkanda biri kalın, kısık bir öksürükle boğazını temizliyor.']],
    next: 'b6' },

  b5c: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'Feride telefonu ilk çalışta açıyor ve sesi hiç uykulu değil. Bu saatte uyanık olduğunu biliyordun, yine de bu bir şekilde içini ısıtıyor.'],
    ['feride', 'Uyumuyorum. Görüyorum seni. Bahçenin ortasında ayakta duruyorsun. Çıplak ayaklısın, delirdin mi?'],
    ['feride', 'Bir şey daha. Bir dakika önce kayıkhanenin kapısı kapandı. Senden önce. Sen bahçeye çıkmadan hemen önce.'],
    [N, 'Arkana bakıyorsun. Kayıkhanenin kapısı kapalı ve önündeki çiy izleri ay ışığında parlıyor; bir çift ayak, seninkilerden küçük.'],
    ['feride', 'Eve gir {ad}. Lütfen. Sabah konuşuruz. Ben buradayım, bakıyorum.'],
    [N, 'Telefonu ikiniz de kapatmıyorsunuz ve bir süre karşılıklı nefes alıp veriyorsunuz. Uzaktan bir vapur geçiyor.'],
    [N, 'Eve dönerken kulübenin kapısı açılıyor ve eşikte, hiç uyumamış belli olan Salih duruyor.']],
    next: 'b6' },

  b6: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih seni içeri alıyor. Kulübe küçük ve sıcak, sigara ve gazyağı kokuyor; bir sedir, bir soba ve o da Kasım 1996’da durmuş bir takvim var.'],
    ['salih', 'Gecenin üçünde bahçede ne arıyorsun {kh}?'],
    ['salih', 'İlk akşam Kerem’e hayalet var mı diye sormuştun. Hâlâ merak ediyor musun? Bak, bu saatte merak, sağlığa zararlıdır.', 'alay_etti'],
    ['salih', 'Bana söz vermiştin. Ben de sana bir söz vereyim. Bu ev sana bir şey yapmaz. Yeter ki sen ona bir şey yapma.', 'soz_verdi'],
    ['salih', 'O sabah bana çay koymuştun. Unutmadım. Otur bakalım. Bu sefer ben koyarım.', 'cay_koydu'],
    ['salih', 'Feride Hanım sana o geceyi anlattı. Yüzünden belli. Bir şeyi de mutlaka anlatmıştır: onu mahzene ben indirdim.'],
    [N, 'Sobanın kapağını açıp bir odun atıyor; alevler yüzünü kızıla boyuyor ama bıyıklarının altındaki dudakları kıpırdamıyor.'],
    [N, 'Köşedeki dikiş kutusunda iğne iplik değil, yumak yumak kırmızı, lacivert, safran sarısı yün var. Bir bahçıvan neden yün biriktirir ki?'],
    ['salih', 'Doğru. Ben indirdim. Kapıda ben bekledim. Polis üç gün sordu, ben üç gün aynı şeyi söyledim. Otuz yıl sonra sana başka bir şey söyleyecek değilim.'],
    ['salih', 'Sen bu evden pazartesi gideceksin. Arkandan kapıyı kapatacaksın. Ben otuz yıldır bu kapının arkasındayım. Bırak, ben kapatayım.'],
    [N, 'Sedirin üstünde, yastığın altından sararmış bir zarfın köşesi görünüyor ve üstünde o eğik, titiz yazı var: “Salih’e.”']],
    ipucu: 'Salih bir şey saklıyor ve bir şey anlatmak istiyor. Hangisine uzanırsan, öteki sende eksik kalacak.',
    choices: [
      { t: 'O sobaya eğilirken zarfı al, cebine koy.', to: 'b6a', set: 'mektubu_aldi', delil: 'mektup', guven: { iz: +1, salih: -1 } },
      { t: '“Seni suçlamıyorum, Salih Usta. Sadece anlat.”', to: 'b6b', set: 'salihe_guvendi', guven: { salih: +1 } },
      { t: '“Bunu polise anlatmam gerekecek.”', to: 'b6c', set: 'polis_dedi', guven: { salih: -1 } }] },

  b6a: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih sobaya eğildiğinde zarf çoktan cebinde ve kalbin göğsünü yumrukluyor. Salih bir şey fark etmiyor, ya da ediyor ve susuyor.'],
    [N, 'Yalıya dönünce zarfı mutfak masasında açıyorsun; içinde tek bir kâğıt var, mürekkebi solmuş ama okunuyor.'],
    [N, '“Salih, babam imzamı taklit etti. Sabah beni tapuya götürecekler, imzaladım diyecekler. Beni bulamazlarsa satamazlar. Bir hafta. Kimseye söyleme. Tepsiyi unutma. Üçüncüye basma. N.”'],
    [N, 'Kâğıdın köşesine sonradan, başka bir kalemle, iri büyük harflerle bir not düşülmüş: “BİR HAFTA DEMİŞTİN.”'],
    [N, 'Okuyor, bir daha okuyorsun. Bir hafta, bir tepsi, bir basamak; kelimeler masanın üstünde yer değiştiriyor ve bir türlü yerine oturmuyor.'],
    [N, 'On dokuz yaşında bir kız, babası satışı yapamasın diye bir haftalığına saklanmak istemiş. Peki bir hafta nasıl otuz yıl oldu?'],
    [N, 'Dosyadaki sahte imza, kaybolduğu sabahın tarihi ve bir hafta saklanacak bir kız; parçalar yan yana diziliyor.', 'dosyayi_okudu'],
    [N, 'Mektubu katlayıp gömleğinin cebine, kalbinin üstüne koyuyorsun, tıpkı Salih’in bir sabah kulübesinin kapısında yaptığı gibi.']],
    next: 'b7' },

  b6b: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih uzun süre sobaya bakıyor, sonra yastığın altındaki zarfı çekip açmadan avuçlarının arasında tutuyor.'],
    ['salih', 'Yirmi yaşındaydım. Babam bu bahçenin bahçıvanıydı. Gül budamayı ondan öğrendim. O gül ağacını Nermin’in annesi dikmişti. Ben otuz yıldır budarım.'],
    ['salih', 'Bir söz verdim. Bir hafta, dedi. Bir hafta sakla beni. Ben de sakladım.'],
    [N, 'Cümlenin ortasında ne dediğini fark edip duruyor, zarfı yastığın altına geri itip üstüne elini bastırıyor.'],
    ['salih', 'Herkes bana sordu. Polis, Rüştü Bey, mahalle. Kimse “anlat” demedi. Hep “itiraf et” dediler. Sen ilk “anlat” diyen oldun.'],
    ['salih', 'Sakladım derken... sırrını. Sırrını sakladım. Git yat {kh}. Sabah ola hayrola.'],
    [N, 'Kapıdan çıkarken dönüp bakıyorsun. Salih zarfı yeniden çıkarmış ve okumadan, bir insanın elini tutar gibi tutuyor.']],
    next: 'b7' },

  b6c: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih sesli, kısa bir gülüşle gülüyor, ama içinde hiç neşe yok.'],
    ['salih', 'Git. Polis otuz yıl önce de geldi. Mahzeni aradılar. Denizi taradılar. Beni üç gün tuttular. Hiçbir şey bulamadılar. Neden, biliyor musun?'],
    [N, 'Cevap vermiyorsun. Salih ayağa kalkıyor ve başı kulübenin tavanına neredeyse değiyor.'],
    ['salih', 'Çünkü aranmak istemeyeni kimse bulamaz {kh}. Bunu bir yere yaz.'],
    ['salih', 'Polise git. Git de onlara benim üç gün söylediğimi söyle. Onu mahzene ben indirdim. Kapıda ben bekledim. Otuz yıldır da bekliyorum.'],
    [N, 'Kapıyı senin için açıyor; dışarıda çiy ve ayaz var. Bu kez kapı arkandan kapanırken sürgü çekilmiyor, sanki gel de bak der gibi.']],
    next: 'b7' },

  b7: { set: 'yali', bolum: 'Dördüncü gün', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dördüncü günün sabahı Salih tepsiyle geliyor; yüzü gri, gece uyumadığı her halinden belli.'],
    [N, 'Mektubu aldığını biliyor. Sana bakmıyor ve tepsiyi taşıyan parmaklarının eklemleri bembeyaz.', 'mektubu_aldi'],
    [N, 'Sana bakıp başını hafifçe sallıyor; dün gecenin bir parçası ikinizin arasında sözsüzce duruyor.', 'salihe_guvendi'],
    [N, 'Tepsiyi mutfak masasına bırakıp çay demlemeye gidiyor ve çaydanlık ısınırken tepsi bir dakika seninle yalnız kalıyor.'],
    [N, 'Tepsinin bakır kenarına gül ağacından koparılmış tek bir yaprak iliştirilmiş. Kasımda gül yaprağı; Salih onu nereden bulmuş, nasıl saklamış?'],
    [N, 'Örtünün altında bir tas tarhana, iki dilim ekmek, bir parça beyaz peynir, ince belli bir bardak ve büyük harflerle yazılmış bir kâğıt var: “BUGÜN LODOS. DENİZ BULANIK.”'],
    [N, 'Bu bir hava raporu. Otuz yıldır her sabah biri aşağıya yukarının havasını gönderiyor ve aşağıdaki biri, yukarıyı merak ettiği hâlde bir türlü çıkmıyor.'],
    [N, 'Lodos, bulanık deniz, ne önemi var ki? Pencereden bakamayan biri için önemli, ya da geceleri denize açılan biri için.'],
    [N, 'Mutfaktan çaydanlığın fokurtusu geliyor. Salih sırtı sana dönük, bardakları yavaş yavaş yıkıyor; elleri bardaklarda, kulakları sende.']],
    ipucu: 'Tepsiye ne koyarsan aşağı iner ve bir cevapla geri döner. Neyi gönderirsen, öyle bir cevap gelir.',
    choices: [
      { t: 'Kâğıdın altına yaz: “Yukarıda hava güzel. Çıkmak ister misin?”', to: 'b7a', set: 'davet_yazdi' },
      { t: 'Tepsiye ikinci bir bardak koy.', to: 'b7b', set: 'ikinci_bardak', guven: { salih: +1 } },
      { t: 'Hiçbir şeye dokunma. Salih’in çayını bekle.', to: 'b7c', set: 'tepsiye_dokunmadi', guven: { salih: +1 } }] },

  b7a: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Kalemin ucu kâğıdı çiziyor ve Salih çaydanlıkla döndüğünde kâğıt çoktan örtünün altında, katlanmış duruyor.'],
    [N, 'Salih tepsiyi alıp mahzene iniyor, üçüncüyü atlıyor. Bir dakika, iki, üç; bu kez uzun sürüyor.'],
    [N, 'Öğlen tepsi mutfak masasına geri geliyor; tas boş, bardak boş, kâğıt yine katlanmış ve senin cümlenin altında yeni bir satır var.'],
    [N, '“Yukarıda hava hiç güzel olmadı ki.”'],
    [N, 'Harfler titrek değil, sakin. Biri bu cümleyi çok önce düşünmüş, şimdi yalnızca temize çekmiş.'],
    [N, 'Kâğıdı çevirince arkasında daha küçük, daha aceleyle yazılmış bir satır daha görüyorsun: “Ama sor yine de. Her sabah sor.”'],
    [N, 'Salih kâğıdı görmüyor, ya da görmemiş gibi yapıyor. Bardakları yıkarken ilk kez bir türkü mırıldanıyor.']],
    next: 'b7d' },

  b7b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dolaptan ikinci bir ince belli bardak alıp örtünün altına, ötekinin yanına koyuyorsun.'],
    [N, 'Salih dönüp örtüyü kaldırıyor ve iki bardağa bakıyor. Bir şey diyecekken vazgeçiyor, ikinci bardağı da doldurup tepsiyi aşağı indiriyor.'],
    [N, 'Öğlen tepsi geri geldiğinde iki bardak da boş ve yıkanmış. Birinin içinde ince, kırmızı bir yün ipliği kıvrılmış duruyor.'],
    [N, 'İpliği çıkarıyorsun; ucunda küçük, sıkı bir halıcı düğümü, altında da bir kâğıt parçası var.'],
    [N, '“Çok oldu kimse benimle çay içmeyeli. Bir dahakine sıcak olsun. Sen de iç.”'],
    [N, 'Sen de iç, demiş. Seninle mi içti yani? Bardağın dudak değen kenarında kök boyasından ince, kırmızı bir iz var.']],
    next: 'b7d' },

  b7c: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Elini çekip örtüyü düzeltiyorsun. Salih çaydanlıkla dönüyor, önce tepsiye, sonra sana bakıyor.'],
    ['salih', 'Dokunmadın.'],
    [N, 'Bunu soru gibi değil, teşekkür gibi söylüyor ve ilk kez sana bir bardak çay koyuyor.'],
    ['salih', 'Bu gece Feride Hanım’ın evine git. Burada yatma. Yarın anlatırım. Belki.'],
    [N, 'Tepsiyi alıp aşağı iniyor ve üçüncüyü atlarken ağır bedenine hiç yakışmayan bir hafiflikle sıçrıyor; otuz yıllık bir alışkanlık, bir çocuk oyunu gibi.']],
    next: 'b7d' },

  b7d: { set: 'bahce', bolum: 'Öğleden sonra', on: ['feride'], lines: [
    [N, 'Öğleden sonra güneş çıkıyor; lodos dinmiş ama deniz hâlâ bulanık. Bahçe duvarının üstünden bir ses geliyor: “Pst.”'],
    [N, 'Feride duvarın öbür yanında bir sandalyenin üstüne çıkmış ve elindeki iki bardak çaydan birini duvarın üstünden sana uzatıyor.'],
    ['feride', 'Kapıdan gelseydim Salih görürdü. Duvar daha kısa yol. Çocukken hep buradan geçerdim. Nermin bana duvarın bu tarafından erik atardı.'],
    ['feride', 'İlk sabah kanepemden kalkıp giderken battaniyeni katlamışsın. Kimse katlamaz. Beni utandırdın.', 'feridede_kaldi'],
    ['feride', 'O ilk akşam pencereden el sallamıştın ya. Ben de sana fincan kaldırdım. Sonra bütün gece kendime kızdım. Neden bir el sallamadım ki?', 'el_salladi'],
    [N, 'Çaylarınızı içiyorsunuz. Duvar göğüs hizasında ikinizin arasında duruyor; taşın üstünde iki bardak, iki çift dirsek.'],
    ['feride', 'Kerem sabah yine aradı. Senin iyi olup olmadığını sordu. Ben de “Kendisine sor” dedim. Sesinden kızardığını duydum. Telefonda kızaran adam görmemiştim.'],
    [N, 'Bunu söylerken sana değil, bardağındaki çay yaprağına bakıyor. Sesinde şaka da değil, tam kıskançlık da değil, ikisinin arasında bir şey var.'],
    ['feride', 'Bu gece benim evime gel. Saat on ikiden önce. Annemin kutularını karıştırıyorum. Bir şey bulacağım, hissediyorum.'],
    [N, 'Duvarın dibine, senin tarafına bir şey düşüyor: kurumuş, buruşmuş, eski bir erik. Kasımda erik. Feride’ye bakıyorsun, o da en az senin kadar şaşkın.'],
    ['feride', 'Ben atmadım. Yemin ederim ben atmadım.'],
    [N, 'İkiniz de yalının üst katındaki kapalı pencereye bakıyorsunuz. Perde kıpırdamıyor ve rüzgâr da yok.']],
    next: 'b8' },

  b8: { set: 'yali', bolum: 'Dördüncü gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Akşam Kerem elinde bir şişe şarap ve bir paket kestane şekeriyle geliyor. Kapıda bir an duruyor; yalıya girmek ona suya girmek gibi geliyor, önce derin bir nefes alıyor.'],
    ['kerem', 'Söz verdiğim gibi geldim. Dinlemek için. Sesleri yani. Bir de seni. Yani... sesleri.', 'kerem_davet'],
    ['kerem', 'Kötü bir haberim var. Mimar planı gönderdi. Mahzeni tamamen dolduracaklar. Beton. Yerine bir asansör boşluğu, bir de spa. Pazartesi imza, salı inşaat.'],
    [N, 'Beton kelimesi salonun ortasına ağır ağır düşüyor ve halının üstünde öylece kalıyor; kimse onu kaldırmaya yeltenmiyor.'],
    ['kerem', 'Tapudaki o paragraf. Kayıp kişi sağ çıkarsa... O paragrafı her gece okuyorum artık. Senin yüzünden.', 'dosyayi_okudu'],
    ['kerem', 'Annemin evi yine olur. Başka bir satış, başka bir ev. Ama bu evde bir şey var, değil mi? Sen de biliyorsun.', 'keremi_sordu'],
    ['kerem', 'Mimara su aldı demiştin. Pazar günü gelecek. Pazar günü su yoksa, ne diyeceğiz?', 'mimari_oyaladi'],
    [N, 'Telefonun titriyor. Feride: “Işığınızı görüyorum. Misafirin mi var? Bu gece on ikiden önce gel. Bir şey buldum.”'],
    [N, 'Kerem ekrana bakmamaya çalışıyor ve şarabın mantarıyla uğraşırken tirbuşonu iki kez ters çeviriyor. Tirbuşon da bu gece onun tarafında değil.'],
    [N, 'Köşedeki piyanonun kapağı kapalı ve saat on bire yirmi var. Bir saat yirmi dakika sonra o tuş yine çalacak; bu gece onu kimin yanında duyacaksın?']],
    ipucu: 'Bu gece yanında yalnızca bir kişiyi tutabilirsin ya da ikisini birden ve ikisinin de canını biraz sıkarak. Kimi seçersen, o, mahzen kapısının önünde seninle olacak.',
    choices: [
      { t: 'Kerem’le kal: “Feride bekleyebilir. Mantarı ben açarım.”', to: 'b8a', set: 'keremle_kaldi', guven: { kerem: +1, feride: -1 } },
      { t: 'Feride’ye git. Kerem’i de götür.', to: 'b8b', set: 'ucu_birlikte' },
      { t: 'Kerem’i nazikçe gönder, Feride’ye yalnız git.', to: 'b8c', set: 'feridele_kaldi', guven: { feride: +1, kerem: -1 } }] },

  b8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Mantar küçük bir iç çekişle çıkıyor ve iki kadeh dolduruyorsun. Kerem kadehini kaldırıyor ama ne için kaldıracağını bir türlü bilemiyor.'],
    ['kerem', 'Satılmayan evlere mi? Yok, olmaz. Satılan evlere? O da olmaz bu gece.'],
    ['kerem', 'Sana. Bu evde bir hafta kalmayı kabul eden tek insana.'],
    [N, 'Kerem’in uzun, ince parmakları kadehin ayağında ve bir tırnağı yenmiş; ya ilk büyük satışın gerginliği, ya bu evin.'],
    [N, 'Kadehler tınlıyor ve piyanonun tellerinden biri, yalnızca titreşimden, belli belirsiz cevap veriyor. İkiniz de gülüyorsunuz, biraz fazla yüksek sesle.'],
    [N, 'Kerem piyanonun taburesine, sen de yanına oturuyorsun. Tabure iki kişilik değil, omuzlarınız değiyor ve kimse kımıldamıyor.'],
    ['kerem', 'Ben çocukken karanlıktan korkardım. Hâlâ korkuyorum. Emlakçı olmamın sebebi bu galiba. Gösterdiğim bütün evlerin ışıklarını ben yakıyorum.'],
    ['kerem', 'Telefonun titredi. Feride, değil mi? Git istersen. Ben burada piyanoyla konuşurum. O da beni pek sevmiyor ama.'],
    [N, 'Gitmiyorsun ve Kerem bunu fark ediyor. Kadehini bir kez daha dolduruyor; elleri artık titremiyor.'],
    [N, 'Saat on ikiye beş var ve Kerem’in gözü mahzen kapısında. Elini senin elinin üstüne koyuyor, fark edip çekecek oluyor, sonra çekmiyor.'],
    ['kerem', 'İnersen ben de inerim. Kapıda durmam. Söz.'],
    [N, 'Bunu söylerken sesi titremiyor, gözleri titriyor. Bir emlakçının en zor satışı bu: kendini karanlığa satmak.']],
    next: 'b9' },

  b8b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Feride kapıyı açınca Kerem’i görüyor ve bir saniyeliğine, yalnızca bir saniyeliğine yüzünden bir şey geçiyor. Sonra gülümsüyor.'],
    ['feride', 'Emlakçı da gelmiş. Ne güzel. Evi bana mı satacaksınız?'],
    ['kerem', 'Yok, ben... Şarap getirdim. Yani size değil. Yani size de. Buyurun.'],
    [N, 'Kerem şişeyi uzatıyor; Feride etikete bakıp bir kaşını kaldırıyor, Kerem’in kulakları kızarıyor. Sen kapının eşiğinde, ikisinin arasında, nereye bakacağını bilemiyorsun.'],
    ['feride', 'Gelin içeri. İkiniz de. Yeterince büyük bir şey buldum; bir kişiye fazla gelir.'],
    [N, 'İçeride Kerem halıyı görünce, üstüne basmamak için bir sıçrayışla kenarından dolaşıyor. Feride bunu görüp ona ilk kez gerçekten gülümsüyor.'],
    ['kerem', 'Ne? Pahalı bir halıya benziyor. Emlakçılar halıya basmaz. Halı kaçar, müşteri kaçar.']],
    next: 'b8f' },

  b8c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Kerem’i kapıya kadar geçiriyorsun. Şarabı sana bırakıp “Sonra içeriz” diyor; sesi neşeli, gözleri değil.'],
    [N, 'Feride kapıyı açıp yalnız olduğunu görünce gülümsemesi bir an gecikiyor, sonra bütün yüzüne yayılıyor.'],
    ['feride', 'Emlakçıyı göndermişsin. Zavallı çocuk. Yarın bana kızacak.'],
    [N, 'Kapıyı arkandan kapatırken omzu omzuna değiyor ve bu sefer ikiniz de çekilmiyorsunuz.'],
    ['feride', 'Gel. Sana bir şey göstereceğim. Bütün gün bunu bekledim. Yani... bunu göstermeyi.']],
    next: 'b8f' },

  b8f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?ucu_birlikte'], lines: [
    [N, 'Feride masaya annesinin eski ayakkabı kutusunu koyuyor; içi fotoğraf dolu.'],
    [N, 'Bir fotoğrafı ayırıyor: bin dokuz yüz doksan altı, mahzen. Bir lambanın altında büyük, ahşap bir halı tezgâhı ve önünde, elinde kirkitle, uzun boylu, çekingen bir kız.'],
    ['feride', 'Annem çekmiş. Nermin’e dikiş öğretmeye giderdi, o da annemi mahzene indirirdi. Tezgâh oradaydı. Mahzende. Annesinden kalma.'],
    ['feride', 'Şimdi dinle. Polis tutanağında mahzen için ne yazıyor, biliyor musun? “Boş. Fıçılar, eski eşya.” Tezgâh yok.'],
    [N, 'Fotoğraftaki tezgâh bir oda kadar büyük; bir kapıdan geçmez, bir gecede de kaybolmaz.'],
    [N, 'Tezgâhın ardındaki duvar ise taş değil; koyu, eski, kapı gibi çerçevelenmiş bir ahşap.'],
    [N, 'Oysa mahzenin arka duvarına baktığında orada ahşap yoktu. Yalnızca taş, harç ve düz bir çizgi vardı.'],
    ['kerem', 'Tezgâh demek. Bir tezgâh nereye gider? Bir kayıkla bile gitmez o.', 'ucu_birlikte'],
    ['feride', 'Kızın kaybolduğu gece onunla birlikte bir oda dolusu tezgâh da kayboldu. Hayaletler halı tezgâhı taşımaz, değil mi?'],
    [N, 'Saat on ikiye on var. Feride fotoğrafı sana uzatıyor; Kerem bir şey söyleyecek gibi oluyor, sonra susuyor.', 'ucu_birlikte'],
    [N, 'Saat on ikiye on var. Feride fotoğrafı sana uzatıyor, sonra fikrini değiştirip kendi cebine koyuyor ve paltosunu alıyor.', 'feridele_kaldi'],
    ['feride', 'Bu gece yalnız inme. Ben de geliyorum. Otuz yıldır o merdivene bakıyorum. Bir kere de inmek istiyorum.'],
    [N, 'Bahçeyi geçerken Feride koluna giriyor; çimenler ıslak. Yalının kapısı aralık, oysa sen kapatmıştın. Bu artık seni şaşırtmıyor, en çok da bu korkutuyor.']],
    next: 'b9' },

  b9: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], lines: [
    [N, 'Gece yarısına iki dakika var. Mahzen kapısı, fener, birinci basamak, ikinci.'],
    [N, 'Üçüncüyü atlıyorsun ve bu kez ayakların nereye basacağını kendiliğinden biliyor; dört günde bu evin alışkanlıkları sana da sinmiş.'],
    [N, 'Kerem arkandan geliyor ve elini omzundan çekmiyor. Üçüncüyü atlarken neredeyse düşüyor, kolundan yakalıyorsun.', 'keremle_kaldi'],
    [N, 'Feride ilk basamakta durup ikinciye iniyor; otuz yıldır bakıp da hiç inmediği merdiven bu. Üçüncüyü atlarken eteğini bir çocuk gibi topluyor.', 'feridele_kaldi'],
    [N, 'Kerem’le Feride arkanda ve ikisi de feneri tutmak istiyor. Sonunda ikisi birden tutuyor, ışık da aralarında sallanıp duruyor.', 'ucu_birlikte'],
    [N, 'Arka duvara geldiniz. Fıçıların ardında yalnızca taşlar var; fotoğraftaki tezgâh tam burada olmalıydı.'],
    [N, 'İlk gece de buraya kadar gelmiştin ve taş yine ılık, sanki öbür yüzünde bir soba yanıyor.', 'ilk_gece_indi'],
    [N, 'Mahzenin havası değişiyor, lavanta kokusu ağırlaşıyor. Feneri taşa yaklaştırınca harcın arasında kıl kadar ince, dümdüz bir çizgi görüyorsun; taşlar böyle düz çatlamaz.'],
    [N, 'Saat on iki ve ilk vuruş: Tak. Ama bu sefer ayaklarının altından değil, tam önünden, bir karış ötedeki taşın öbür yüzünden geliyor.'],
    [N, 'Her vuruşta taşın içinden ince bir toz dökülüyor, fenerin ışığında süzülüp ayaklarının dibine yağıyor. Taş titriyor; öbür yüzünde ağır, tahta bir şey sallanıyor.'],
    [N, 'Vuruşları sayıyorsun: on, on beş, yirmi, yirmi bir. Sonra sessizlik.'],
    [N, 'Yukarıdan, salondan o tek nota geliyor ve tel duvarın içinde titriyor. Artık nereden geçtiğini biliyorsun.', 'tel_buldu']],
    ipucu: 'Duvarın öbür yüzündeki seni duydu. Ne yaparsan yap, bu gece bir cevap alacaksın; nasıl bir cevap, sana bağlı.',
    choices: [
      { t: 'Taşa üç kez vur.', to: 'b10', set: 'duvara_vurdu' },
      { t: 'Fısılda: “Nermin?”', to: 'b10', set: 'adini_soyledi' },
      { t: 'Avucunu taşa koy ve bekle.', to: 'b10', set: 'bekledi', guven: { salih: +1 } }] },

  b10: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], son: true, lines: [
    [N, 'Taşın öbür yüzünden, seninkilerle aynı aralıkla, aynı güçle üç vuruş geliyor. Bu bir yankı değil; yankı bu kadar bekleyip sonra cevap vermez.', 'duvara_vurdu'],
    [N, 'Ad ağzından çıkar çıkmaz taşın öbür yüzünde tahta bir şey düşüyor, ardından uzun, çok uzun bir sessizlik.', 'adini_soyledi'],
    [N, 'Avucunun altındaki taş ısınıyor. Öbür yüzde biri de avucunu taşa koymuş, yemin edebilirsin; ısı tam avucunun biçiminde.', 'bekledi'],
    [N, 'Sonra bir nefes duyuyorsun; duvarın içinden, taşların arasındaki harçtan sızan, çok yakın bir nefes.'],
    ['ses', '{ad}.'],
    [N, 'Adını kutuya yazmıştın. Okumuş.', 'adini_yazdi'],
    [N, 'Kim olduğunu sormuştun ve cevap yerine sana kendi adını veriyor.', 'soru_yazdi'],
    [N, 'Adını hiçbir kâğıda yazmadın, ama Kerem telefonda kaç kez söyledi, Feride kaç kez seslendi? Bu evde duvarların kulağı var, tellerin de.', 'bos_birakti'],
    ['ses', 'Üçüncüye basmadın. Dört gecedir basmadın. Teşekkür ederim.'],
    [N, 'Kerem’in omzundaki eli kaskatı kesiliyor ve fenerin ışığı titriyor, çünkü fener artık onun elinde.', 'keremle_kaldi'],
    [N, 'Arkanda Feride’nin dudakları kıpırdıyor; piyanoda öğrendiği o tek şarkıyı mırıldanıyor.', 'feridele_kaldi'],
    [N, 'Kerem bir adım geri çekiliyor, Feride bir adım öne çıkıyor ve fener ikisinin arasında yere düşüyor, ama sönmüyor.', 'ucu_birlikte'],
    [N, 'Fenerin ışığı taşın üstünde titrerken taşın tam ortasında avuç büyüklüğünde, ıslak, ılık bir leke beliriyor; içeriden sızmış gibi. Senin avucun değil.'],
    [N, 'Yalnız değilsin, bu evde hiç yalnız olmadın. İlk geceden beri biri seni dinliyordu: adını, nefesini, üçüncü basamakta duran ayağını.'],
    [N, 'Ses ne yaşlı ne genç; uzun süre kullanılmamış bir kapı gibi, her kelimede biraz gıcırdıyor, sonra açılıyor.'],
    ['ses', 'Üç gece kaldı. Yedinci gece beni çağır. Ama Salih’e söyleme. Salih’in kalbi kaldırmaz.'],
    [N, 'Taşın ardında ayak sesleri uzaklaşıyor ve çok uzakta, denizin olduğu yerde bir kapı kapanıyor. Yukarıda piyano bir kez daha çalıyor, bu sefer iki nota, sanki biri iyi geceler diyor.']],
    gelecek: 'Gelecek bölüm: Bir Haftanın Sonu. Duvarın ardındaki ses senin adını biliyor. Sen de onunkini öğreneceksin. Ama önce, otuz yıldır neden orada olduğunu.' }
} };
