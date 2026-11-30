import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 2: "Feride'nin Anlattıkları"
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
  b1: { set: 'mahzen', bolum: 'Bölüm 2 · Feride’nin Anlattıkları', mood: 'gergin', on: ['feride?feride_tanik'], lines: [
    [N, 'Kâğıt avucunda. “Adı ne?” Kurşun kalemin ucu, kâğıdın üstünde, senin elinde bekliyor.'],
    [N, 'Mahzenden yükselen hava ensene değiyor. Aşağıdan hiçbir ses gelmiyor. Bu sessizlik, gece yarısının vuruşlarından daha kötü.'],
    [N, 'Feride feneri tutuyor. Işık titriyor, çünkü onun eli titriyor. Bir şey söylemek istiyor, söylemiyor; dudaklarını ısırıyor.', 'feride_tanik'],
    [N, 'Kalbin kulaklarında atıyor. Yanında kimse yok. Kâğıdı okuyan, cevabı yazacak olan, korkan da merak eden de yalnızca sensin.', '!feride_tanik'],
    [N, 'Destenin altındaki sararmış kâğıtlara bakıyorsun. Hepsinde aynı el yazısı. Hepsi kısa. “Yağmur yağdı mı?” “Erik ağacı çiçek açtı mı?” “Annemin gülünü budadın mı?” Tarih yok. Yalnızca sorular.'],
    [N, 'Bazılarının altında başka bir el yazısıyla cevaplar var. Kocaman, büyük harflerle, dikkatle yazılmış: “YAĞDI.” “AÇTI.” “BUDADIM.”'],
    [N, 'Bir tanesinde soru yok, yalnızca bir kelime var: “Üşüyorum.” Altında büyük harflerle: “YORGAN GETİRDİM.” Kâğıdın kenarı yıpranmış, çok katlanıp açılmış.'],
    [N, 'Tahtayı kaldırırken tebeşir çarpısının bir kolunu silmiştin. Salih bunu görecek.', 'basamagi_kaldirdi'],
    [N, 'Tahtaya iz bırakmadın. Ama kutunun kapağını kapatınca Salih bunu anlayacak mı? Kutunun içindeki düzen, kâğıtların katı, kalemin yönü... Sen fark etmezsin. O fark eder.', 'iz_birakmadi'],
    [N, 'En alttaki kâğıt en eski olanı. Kenarları dökülmüş, mürekkebi değil kurşunu silikleşmiş. Tek bir satır: “Bir hafta, dedin. Bugün sekizinci gün.” Altında cevap yok.'],
    [N, 'Salih öğlen çarşıya inmişti. Döndüğünde kutuya bakacak. Kâğıdın üstündeki boşluk seni bekliyor.']],
    ipucu: 'Kutuya ne yazarsan, aşağıdaki seni öyle tanıyacak. Hiçbir şey yazmamak da bir cevap.',
    choices: [
      { t: 'Adını yaz: “{ad}.”', to: 'b1b', set: 'adini_yazdi' },
      { t: 'Adının yerine bir soru yaz: “Sen kimsin?”', to: 'b1b', set: 'soru_yazdi' },
      { t: 'Hiçbir şey yazma. Kutuyu kapat, tahtayı yerine koy.', to: 'b1b', set: 'bos_birakti', guven: { salih: +1 } }] },

  b1b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Kalemi kâğıda bastırıyorsun. Adının harfleri o eğik, titiz yazının altında çocukça duruyor. Sanki bir okul defterine yazmışsın.', 'adini_yazdi'],
    [N, '“Sen kimsin?” Soru işaretini koyarken kalemin ucu kırılıyor. Kâğıtta küçük, siyah bir yara kalıyor.', 'soru_yazdi'],
    [N, 'Kâğıdı olduğu gibi katlıyorsun. Kutunun kapağını kapatıyorsun. Tahta yerine oturuyor. Hiçbir şey olmamış gibi. Ama oldu.', 'bos_birakti'],
    [N, 'İkindiye doğru Salih dönüyor. File elinde; içinde soğan, ekmek, bir demet lavanta. Kasımda lavanta. Hangi pazarda buldu, kimse bilmez.'],
    [N, 'Fileyi mutfağa bırakıp doğruca mahzen kapısına gidiyor. Merdivenin başında eğiliyor. Uzun sürüyor. Doğrulduğunda yüzü bembeyaz.'],
    [N, 'Bir eli kapının pervazında. Öbür eli göğsünde, gömleğinin cebinin üstünde. Nefesini toplamaya çalışıyor; yokuşu çıkmaktan değil.'],
    ['salih', 'Adını yazmışsın.', 'adini_yazdi'],
    ['salih', 'Yazacak bir şey bulamamışsın. İyi. Bazen en doğru cevap budur. Ama kutuyu açtığını biliyorum {kh}. Kâğıtlar ters katlanmış.', 'bos_birakti'],
    ['salih', 'Kim olduğunu soruyorsun. Kim olduğunu bilsen ne yapacaksın?', 'soru_yazdi'],
    [N, 'Sana bakıyor. Kızgın değil. Korkmuş. Altmış yaşında, iri yarı bir adam, senden korkuyor. Bu, kızgınlığından daha çok ürpertiyor seni.'],
    ['salih', 'O kutu otuz yıldır iki kişinin arasında. Şimdi üç kişinin arasında. Bu ev üçüncü kişiyi kaldırır mı, bilmiyorum.'],
    [N, 'İki kişi. Biri Salih. Öbürü kim? Sormak dilinin ucunda. Salih’in yüzü sormana izin vermiyor. Sorarsan bir şey kırılacak; ne olduğunu bilmeden kırmaktan korkuyorsun.'],
    [N, 'Cevabını beklemeden bahçeye çıkıyor. Kulübesinin kapısını bu sefer kapatıyor. Sürgüsünü çektiğini duyuyorsun.'],
    [N, 'Akşamüstü telefonuna bir mesaj düşüyor. Feride: “Akşam yemeğe gel. Anlatacaklarım var. Bu sefer hepsini.”']],
    next: 'b2' },

  b2: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Bahçe duvarını aşıp yan eve geçerken arkana bakıyorsun. Salih’in kulübesinin perdesi aralık. Bir göz. Sonra perde kapanıyor.'],
    [N, 'Feride’nin evinde sofra kurulmuş. İki tabak, bir tencere mercimek çorbası, bir kâse turşu. Masanın yarısı hâlâ sözlüklerle dolu. Bir mum yakmış; elektrik varken.'],
    ['feride', 'Mum mu? Bilmem. Annem hikâye anlatırken hep mum yakardı. Elektrikle anlatılan hikâye inandırıcı olmazmış.'],
    [N, 'Kanepede yattığın gecenin battaniyesi katlanıp sandalyenin arkasına asılmış. Feride onu kaldırmamış.', 'feridede_kaldi'],
    ['feride', 'İlk gece kapımı çaldığında yüzün kâğıt gibiydi. Bu akşam daha iyisin. Biraz.', 'ilk_gece_komsu'],
    ['feride', 'Demek ilk gece aşağı indin. Kimse inmez. Kerem bile o kapıyı açmaya korkuyor; açmak zorunda kalınca gözlerini kapatıp açıyor.', 'ilk_gece_indi'],
    ['feride', 'Otur. Çorba soğumadan anlatayım. Yoksa ikisi de soğur, hem çorba hem ben.'],
    [N, 'Ayaklarının altına bakıyorsun. Eski, ağır, koyu kırmızı bir halı. Bir köşesi kıvrılmış. Feride’nin terlikleri halının üstünde değil, yanında duruyor. Halıya basmamaya özen gösteriyor gibi.'],
    ['feride', 'Bin dokuz yüz doksan altı. Kasımın on dördü. O akşam fırtına vardı. Rüştü Bey, Nermin’in babası, salonda avukatıyla oturuyordu. Yanlarında da takım elbiseli iki adam.'],
    ['feride', 'Annem diyordu ki Rüştü Bey her şeyini kaybetmiş. Kumar falan değil; daha sıkıcı bir şey. Kötü yatırımlar, kefil olduğu arkadaşlar. Yalıyı satmaktan başka çaresi yokmuş.'],
    ['feride', 'Ama yalı onun değildi. Nermin’indi. Annesi ölürken her şeyini kızına bırakmıştı. Rüştü Bey’in satabilmesi için Nermin’in imzası lazımdı.'],
    [N, 'Feride kaşığını bırakıyor. Pencereden yalıya bakıyor. Salonda senin bıraktığın lamba yanıyor.'],
    ['feride', 'O gece bağırışlar duydum. Nermin’in sesi: “İmzalamayacağım!” Sonra bir kapı çarptı. Sonra mahzen kapısı. Onu tanırdım; o kapı mahalledeki bütün kapılardan başka türlü çarpar, tok ve alçak.'],
    ['feride', 'Sabah polis geldi. Nermin yoktu. Mahzende, kayıkhaneye açılan eski kapı ardına kadar açık bulundu. Deniz o gece kudurmuştu. Herkes Nermin’in suya düştüğünü düşündü.'],
    ['feride', 'Bir hafta denizi taradılar. Dalgıçlar geldi, gitti. Hiçbir şey bulamadılar. Bir ayakkabı bile.'],
    ['feride', 'Rüştü Bey her sabah iskelenin ucunda dururdu. Bir hafta. İki hafta. Sonra durmadı. Annem derdi ki adam kızını aramıyordu; imzasını arıyordu.'],
    [N, 'Feride’nin sesi bu cümlede sertleşiyor. Sonra yumuşuyor. Annesinin cümlesini annesinin sesiyle söylemiş gibi.'],
    [N, 'Soba çıtırdıyor. Feride çorbasını karıştırıyor, karıştırıyor, içmiyor.'],
    [N, 'Sen de içmiyorsun. Masanın üstünde iki dolu tabak soğuyor. Pencerenin camında ikinizin yansıması, arkasında yalının karanlık gövdesi.']],
    ipucu: 'Feride sana o geceyi anlatıyor. Neye bakarsan, o gecenin o köşesi aydınlanacak; öteki köşeler karanlıkta kalacak.',
    choices: [
      { t: 'Ayağının altındaki halıya eğil, köşesini düzelt.', to: 'b2a', set: 'haliya_bakti', delil: 'hali', guven: { iz: +1 } },
      { t: '“Salih o gece neredeydi?”', to: 'b2b', set: 'salihi_sordu', delil: 'ifade' },
      { t: '“Sen ne gördün, Feride? Sekiz yaşındaydın ama bir şey gördün.”', to: 'b2c', set: 'gordugunu_sordu', guven: { feride: +1 } }] },

  b2a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Halının kıvrık köşesini düzeltmek için eğiliyorsun. Elin bir şeye takılıyor. Köşede, desenin içine gizlenmiş küçük, beyaz bir düğüm. Bir harf. N.'],
    [N, 'Halının ortasındaki desene ilk kez dikkatle bakıyorsun. Bir merdiven. Dar, uzun, aşağı inen bir merdiven. Basamaklardan biri ötekilerden farklı renkte. Üçüncüsü. Beyaz.'],
    [N, 'Merdivenin dibinde, halının en karanlık köşesinde, minicik bir figür var. Oturmuş. Elinde bir şey tutuyor. Bir tarak mı, bir kirkit mi, seçemiyorsun.'],
    ['feride', 'Onu Kapalıçarşı’dan aldım. Yedi yıl önce. Satıcı “Anadolu işi, eski” dedi. Ama yünü yeniydi. Ben o zaman anlamazdım.'],
    ['feride', 'Merdiveni ben de gördüm tabii. Gördüm ve aldım. Neden aldığımı hâlâ bilmiyorum. Eve getirdim, serdim ve bir daha üstüne basamadım.'],
    [N, 'Elini halının üstünde gezdiriyorsun. Düğümler sık, sağlam, sabırlı. Bir insanın aylarını alacak kadar sabırlı.'],
    ['feride', 'Satıcıyı hatırlıyorum. Malı ona hep aynı adam getiriyormuş. Her mevsim bir halı. Yaşlı, bıyıklı, şapkalı. Hiç pazarlık etmezmiş.'],
    ['feride', 'Bir de şunu demişti, unutmadım: “Bu halıları dokuyan, dünyayı görmüyor ama her şeyi biliyor. Bakın, her halıda bir deniz var.”'],
    [N, 'Halının kenarına bakıyorsun. Gerçekten de. Kenar bordürü baştan sona dalga. Mavi, lacivert, beyaz köpük. Ve bir yerinde, dalgaların arasında, küçük, beyaz bir kayık.'],
    [N, 'İkiniz de aynı anda pencereye bakıyorsunuz. Bahçenin öbür ucunda, Salih’in kulübesinin ışığı yanıyor.']],
    next: 'b3' },

  b2b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Salih. O zaman yirmi yaşındaydı. Bahçıvanın oğlu. Nermin’e âşıktı. Bütün mahalle bilirdi. Bir Nermin bilmezdi. Ya da bilirdi de belli etmezdi.'],
    [N, 'Feride kalkıp bir çekmeceyi açıyor. Bir dosya. İçinde annesinin sakladığı sararmış bir gazete sayfası: “Bahçıvanın oğlu üç gün gözaltında kaldı.”'],
    ['feride', 'İfadesinde tek bir cümle varmış. Annem ezberlemişti: “Onu mahzene ben indirdim. Kapıda ben bekledim. Ondan sonrasını kimseye söylemem.”'],
    ['feride', 'Delil yok diye bıraktılar. Rüştü Bey ertesi bahar kalpten öldü. Salih o günden beri o evden bir gece bile ayrılmadı. Otuz yıl. Bir gece bile.'],
    [N, 'Feride gazeteyi katlıyor. Kenarlarına parmak izleri sinmiş. Bu sayfa çok okunmuş.'],
    ['feride', 'Mahallede iki türlü konuşulur. Biri der ki Salih onu öldürdü, vicdanından gidemiyor. Öbürü der ki Salih onu bekliyor. Ben hangisine inandığımı bilmiyorum.'],
    [N, 'Gazetenin fotoğrafına bakıyorsun. Yirmi yaşında bir delikanlı, iki polisin arasında. Başı dik. Gözleri kameraya değil, kameranın arkasındaki yalıya bakıyor.'],
    ['feride', 'Ben Salih’ten hiç korkmadım. Ama ona hiçbir şey de sormadım. Bu ikisi aynı şey olabilir mi sence?']],
    next: 'b3' },

  b2c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride uzun süre cevap vermiyor. Çorbasını karıştırıyor. Kaşık tabağın dibine sürtünüyor; ince, yorgun bir ses.'],
    ['feride', 'Işık gördüm. O gece, fırtınanın ortasında, kayıkhanenin yanında. Bir fener. Ama denize doğru gitmiyordu. Denizden eve doğru geliyordu.'],
    ['feride', 'Polise söyledim. Sekiz yaşındaydım, kimse dinlemedi. Annem “rüya gördün” dedi. Ben de büyüdükçe rüya gördüğüme inandım.'],
    [N, 'Sesindeki bir şey değişiyor. Bir çocuğun sesi gibi inceliyor, sonra yeniden kendi sesine dönüyor.'],
    ['feride', 'Yıllar sonra annem öldü, ben bu eve döndüm. Ve ilk gece... ilk gece o feneri yine gördüm. Aynı yerde. Aynı saatte. Kayıkhaneden eve doğru.'],
    [N, 'Sana bakıyor. Gözleri parlıyor. Ağlamak üzere değil. Biri sonunda soruyu sorduğu için.'],
    ['feride', 'Bunu kimseye anlatmadım. Psikoloğuma bile. Psikoloğum da bir gün gelip o yalıyı satın alırsa diye.'],
    [N, 'Gülüyor. Sen de gülüyorsun. Gülüşünüz mumun alevini eğiyor. Alev yalıya doğru eğiliyor, sonra doğruluyor.']],
    next: 'b3' },

  b3: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Annem başka bir şey de anlatırdı. Çok eski bir şey. Yalının ilk sahibi bir paşaymış. Kızını yalının altına kapattırmış.'],
    ['feride', 'Ölü değil. Diri. Kız sevdiği adamla kaçmak istemiş. Paşa da “Bu ev kızlarını bırakmaz” demiş. O günden beri yalının her kuşağında bir kız kaybolurmuş.'],
    [N, 'Feride gülüyor ama gülüşü çabuk bitiyor.'],
    ['feride', 'Saçma, değil mi? Ben de öyle diyorum. Gündüz.'],
    ['feride', 'Ama gece... Gece annemin sesini duyuyorum: “Pencereden çekil, Feride. O ev kızları sever.” Ben de çekilmiyorum. Otuz yıldır çekilmiyorum.'],
    [N, 'Mumun alevi kısalıyor. Feride bir tane daha yakmıyor. Yarı karanlıkta yüzü daha genç görünüyor. Sekiz yaşında bir kızın yüzü, otuz sekiz yaşında bir kadının gözleri.'],
    [N, 'Gece yarısına az kaldı. Saatine bakmıyor; bakmadan biliyor. Sandalyesini pencereye çeviriyor. Yanındaki sandalyeyi de.'],
    ['feride', 'Her gece yirmi bir vuruş. Saymayı bıraktım sanıyordum. Sonra fark ettim, saymayı bırakamamışım.'],
    [N, 'Yan yana oturuyorsunuz. Dizleriniz birbirine değmiyor. Değmemesi için ikiniz de biraz uğraşıyorsunuz.'],
    ['feride', 'O tel, piyanodaki. Bulduğundan beri aklımdan çıkmıyor. Biri aşağıdan nota çalıyor. Kime çalıyor?', 'tel_buldu'],
    ['feride', 'Kerem’le konuştun mu bugün? Bana da aradı. Senin numaranı verdiği için özür diledi. Sonra seni sordu. İki kere.', 'kerem_davet']],
    ipucu: 'Feride’ye ne dersen, otuz yıldır kimseye söyleyemediği bir şeye cevap vermiş olacaksın.',
    choices: [
      { t: '“Ben sana inanıyorum. O feneri gördün.”', to: 'b3a', set: 'inandi', guven: { feride: +1 } },
      { t: '“Belki gerçekten rüyaydı. Sekiz yaşındaydın.”', to: 'b3a', set: 'feride_suphe', guven: { feride: -1 } },
      { t: 'Bir şey deme. Elini, pervazın üstünde, onun elinin yanına koy.', to: 'b3a', set: 'el_ele', guven: { feride: +1 } }] },

  b3a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride başını sallıyor. Bir şey demiyor. Ama omuzları ilk kez gevşiyor. Otuz yıllık bir yükün bir köşesini sen tutmuşsun gibi.', 'inandi'],
    [N, 'Feride yüzünü cama çeviriyor. “Haklısın” diyor. Haklı olduğuna inanmadığı sesinden belli. Aranızdaki sandalye bir karış uzaklaşmış gibi.', 'feride_suphe'],
    [N, 'Elinin kenarı onunkine değiyor. Feride elini çekmiyor. Cama bakmaya devam ediyor. Camda, yüzünün yansımasında, gülümsediğini görüyorsun.', 'el_ele'],
    [N, 'Saat on ikiyi vuruyor. Bir yerlerde, yalının altında, ilk vuruş geliyor. Tak.'],
    [N, 'Feride parmaklarıyla sayıyor. Dudakları kıpırdıyor ama ses çıkmıyor. On dokuz. Yirmi. Yirmi bir.'],
    [N, 'Sonra karşıdan, yalının salonundan, o tek nota. Bu evin camından bile duyuluyor; ince, temiz, bir soru gibi havada kalıyor.'],
    ['feride', 'Yirmi bir. Hep yirmi bir. Bir eksik değil, bir fazla değil. Hayaletler bu kadar düzenli olur mu?'],
    [N, 'Cevabını beklemeden kalkıyor. Fincanları topluyor. Senin fincanını alırken elin hâlâ pervazda; fincanı alıp elini orada bırakıyor.'],
    ['feride', 'Yarın Kerem gelecek, değil mi? Dosyalarıyla. Ona da anlat bunları. Emlakçılar hayalete inanmaz ama sayılara inanır.']],
    next: 'b4' },

  b4: { set: 'yali', bolum: 'Üçüncü gün', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Üçüncü günün sabahı Kerem kapıda. Elinde iki karton bardak kahve ve kalın bir dosya. Gözlerinin altı mor.'],
    [N, 'Kapıdan girerken ayakkabılarını siliyor, sonra bir daha siliyor. Sanki ev onu tartıyor da temiz görünmek istiyor.'],
    ['kerem', 'Dün gece geldim ama kapıyı çalmadım. Arabada oturdum. Dinledim. Haklıymışsın. Boru sesi değil. Borular saymayı bilmez.', 'kerem_davet'],
    ['kerem', 'Anlattıklarını düşündüm bütün gece. Uyuyamadım. Bu yüzden erkenden geldim.', 'kereme_anlatti'],
    ['kerem', 'Borular, demiştin. Ben de inandım. Sonra dün gece buradan geçerken arabanın camını açtım. Borular hiç bu kadar düzenli konuşmaz.', 'kereme_yalan'],
    ['kerem', 'Tayfun Bey aradı. Alıcı acele ediyor. Mimar yarın değil, bugün öğleden sonra gelecek. Mahzene inmek istiyor. Ölçü alacak.'],
    [N, 'Mahzen kapısına bakıyorsun. Kerem senin baktığın yere bakıyor. Sonra ikiniz de bakmamaya çalışıyorsunuz.'],
    ['kerem', 'Tapuda bir şey ters giderse bütün iş yatar. Bu yüzden her kâğıt elimde. Tapu kaydı, mahkeme kararı, vekâletler, eski sözleşmeler. İstersen sen de bak. Sıkıcıdır.'],
    ['kerem', 'Bir de Tayfun Bey’in avukatı aradı. Satış günü mahzenin boş ve kilitli teslim edilmesini istiyorlar. Kilitli. Kilidi olmayan bir kapıyı nasıl kilitli teslim edeceğim, bilmiyorum.'],
    [N, 'Dosyayı masaya bırakıyor. Kahveni uzatıyor. Parmakları seninkilere değince kahveyi neredeyse düşürüyor. Gülüyorsunuz. Gülüşünüz yalının tavanında biraz fazla uzun yankılanıyor.'],
    [N, 'Kerem dosyanın kapağına elini koyuyor. Açmıyor. Sanki dosyanın içinde bir şey uyuyor da uyandırmaktan çekiniyor.']],
    ipucu: 'Bir dosyada otuz yıl var, bir bakışta tek bir öğleden sonra. Hangisine bakarsan, ötekini o gün kaçıracaksın.',
    choices: [
      { t: 'Dosyayı aç. Tapuyu ve mahkeme kararını oku.', to: 'b4a', set: 'dosyayi_okudu', delil: 'tapu', guven: { iz: +1 } },
      { t: 'Kerem’e sor: “Bu satış senin için neden bu kadar önemli?”', to: 'b4b', set: 'keremi_sordu', guven: { kerem: +1 } },
      { t: '“Mimarı oyala. Mahzen su aldı, bugün inilmez.”', to: 'b4c', set: 'mimari_oyaladi', guven: { salih: +1, kerem: -1 } }] },

  b4a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Tapu kaydı ince, resmî bir kâğıt. Malik: Nermin Sabuncuzade. Edinme sebebi: miras. Tarih, annesinin öldüğü yıl.'],
    [N, 'Altında mahkeme kararı. Gaiplik. Davacı: Tayfun Sabuncuzade, kuzen. Karar tarihi geçen ayın on dördü. Bir kasımın on dördü daha.'],
    [N, 'Bir paragrafı iki kez okuyorsun: “Gaip olduğuna karar verilen kişinin sağ olduğu anlaşılırsa karar hükümsüz kalır ve kişi mallarını geri isteyebilir.”'],
    ['kerem', 'O paragraf her kararda var. Formalite. Otuz yıl kayıp birinin çıkıp gelmesi... olmaz yani. Olmuşu yok.'],
    [N, 'Dosyanın arka kapağına iliştirilmiş bir kâğıt daha var. Bin dokuz yüz doksan altı tarihli, sararmış bir satış vaadi sözleşmesi. Altında Nermin’in imzası.'],
    [N, 'İmzaya bakıyorsun. Büyük, gösterişli, kendinden emin bir N. Kutudaki kâğıtlardaki o eğik, titiz N’ye hiç benzemiyor. Hiç.'],
    ['kerem', 'O eski sözleşme geçersiz zaten. Rüştü Bey ölünce düştü. Neden hâlâ dosyada duruyor, ben de bilmiyorum. Avukatlar hiçbir şeyi atmaz.'],
    [N, 'Sözleşmenin tarihi: on beş kasım. Kızın kaybolduğu gecenin sabahı. İmzalanmış. Kaybolan bir kız, kaybolduğu sabah bir satış imzalamış.'],
    [N, 'Bir kızın imzasını bir başkası atmış. O başkası, kızın kaybolduğunu bile bile, ertesi sabah tapuya gitmiş. Gidip ne yapmış? Satamamış. Bir şey eksik kalmış.'],
    [N, 'Bunu Kerem’e söylemiyorsun. Daha değil. Dosyayı kapatıp ona geri veriyorsun. Parmakların kâğıtların kenarında bir an fazla kalıyor.']],
    next: 'b5' },

  b4b: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Annem hasta. Ona bir ev almak istiyorum. Deniz görsün diye. Bu satıştan alacağım komisyon o evin peşinatı.'],
    [N, 'Söylerken sana bakmıyor. Kahvesinin kapağıyla oynuyor; plastik çıtırdıyor.'],
    ['kerem', 'Ayıp bir sebep değil, değil mi? Para. Herkesin bir mahzeni var işte. Benimki banka hesabım.'],
    [N, 'Gülüyor. Bu sefer gülüşü sana dönük. Kendine değil.'],
    ['kerem', 'Bunu kimseye söylemedim. Tayfun Bey’e hiç söylemedim. Neden sana söyledim, onu da bilmiyorum. Bu ev insanı konuşturuyor galiba. Ya da sen.'],
    [N, 'Dosya masada kapalı duruyor. Kerem onu açmadan çantasına koyuyor. Sonra çantanın fermuarını yarıya kadar çekip bırakıyor.'],
    ['kerem', 'Mimar yine de gelecek. Ama ben de yanında olacağım. Mahzene ben inmem, söylemiştim. Ama kapıda ışık tutarım.'],
    [N, 'Kapıdan çıkarken dönüyor. Bir şey unutmuş gibi ceplerini yokluyor. Bir şey unutmamış. Yalnızca biraz daha kalmak istemiş.']],
    next: 'b5' },

  b4c: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Su mu aldı? Dün su yoktu.'],
    [N, 'Gözlerinin içine bakıyorsun. Kerem bir saniye tartıyor. Sonra telefonu çıkarıp mimarı arıyor.'],
    ['kerem', 'Hocam merhaba. Bugün olmuyor maalesef. Mahzende bir su meselesi. Evet. Evet, eski evler. Pazar olur mu? Olur. Sağ olun.'],
    [N, 'Kapatıyor. Sana uzun uzun bakıyor. Yüzünde bir kırgınlık var. Bir de merak.'],
    ['kerem', 'Bir şey saklıyorsun. Ben de saklıyorum. Ama yalan söyleyeceğin tek kişi alıcının mimarı olsun, tamam mı? Bana söyleme.'],
    [N, 'Bahçede Salih çapayı bırakıp doğruluyor. Konuşmayı duymuş. Başını bir kez, belli belirsiz eğiyor. Bir teşekkür bu. Salih’in dilinde.'],
    [N, 'Kerem bunu görmüyor. Sen görüyorsun. Salih’in yüzünde bir şey var: yıllardır tek başına taşıdığı bir yükün bir köşesini, bir yabancının, hiç sormadan tuttuğunu görmenin şaşkınlığı.']],
    next: 'b5' },

  b5: { set: 'bahce', bolum: 'Üçüncü gece', mood: 'gece', on: [], delil: 'ayak_izi', lines: [
    [N, 'Üçüncü gece. Uyuyamıyorsun. Saat üçte bahçeye çıkıyorsun. Çimen ıslak; çiy ayaklarını üşütüyor.'],
    [N, 'Gece yarısının vuruşları çoktan bitti. Nota çoktan çaldı. Ama ev hâlâ uyumuyor. Duvarların içinde bir şey yürüyor; bir fare değil, daha ağır, daha sabırlı.'],
    [N, 'Ay bulutların arkasında. Bahçenin dibinde, sahil duvarının yanında, kayıkhanenin taş kemeri karanlık bir ağız gibi açılıyor.'],
    [N, 'Çimenin üstünde izler var. Çıplak ayak izleri. Küçük. Çiyin içinde koyu, yeşil lekeler gibi.'],
    [N, 'İzler kayıkhanenin kapısından çıkıyor, bahçenin ortasındaki eski gül ağacına gidiyor. Gülün dibinde bir daire çiziyor. Sonra geri dönüyor.'],
    [N, 'Gül ağacının dibine bir şey bırakılmış. Bir avuç toprak, yeni kazılmış. Toprağın üstünde, bir taşla bastırılmış, bir tutam lavanta.'],
    [N, 'Kutudaki kâğıtlardan biri geliyor aklına: “Annemin gülünü budadın mı?”'],
    [N, 'Feride’nin sekiz yaşında gördüğü fener geliyor gözünün önüne. Denizden eve doğru.', 'gordugunu_sordu'],
    [N, 'Halıdaki merdiven geliyor gözünün önüne. Ve merdivenin dibinde oturan o minicik figür.', 'haliya_bakti'],
    [N, 'Kerem’in dosyasındaki taklit imza. Kaybolan bir kız, kaybolduğu sabah satış imzalamış. Ve şimdi, otuz yıl sonra, biri gülün dibine lavanta bırakıyor.', 'dosyayi_okudu'],
    [N, 'Arkanda, yalının salonunda ışık yanmıyor. Ama piyanonun kapağı, camın ardında, açık. Sen kapatmıştın.']],
    ipucu: 'İzler bir kapıya, bahçe bir adama, telefon bir pencereye çıkar. Hangisine gidersen, bu gecenin sonunda aynı adamın karşısında olacaksın; ama elin boş olmayabilir.',
    choices: [
      { t: 'İzleri kayıkhanenin kapısına kadar izle.', to: 'b5a', set: 'kayikhaneye_gitti' },
      { t: 'Salih’in kulübesinin kapısını çal.', to: 'b6', set: 'kulubeye_gitti', guven: { salih: -1 } },
      { t: 'Feride’yi ara. Penceresinden ne görüyor, sor.', to: 'b5c', set: 'gece_feride', guven: { feride: +1 } }] },

  b5a: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'İzler kayıkhanenin demir kapısında bitiyor. Kapı aralık. Bir karış. İçeriden su sesi ve yağ kokusu geliyor.'],
    [N, 'Fenerini kaldırıyorsun. Taş bir rıhtım; içine deniz girmiş. Suyun üstünde küçük, beyaz bir kayık. Boyası yeni. Küreklerin sapı yağlanmış.'],
    [N, 'Rıhtımın ucunda bir gaz lambası duruyor. Elini camına yaklaştırıyorsun. Sıcak. Biri onu birkaç dakika önce söndürmüş.'],
    [N, 'Kayıkhanenin arka duvarında, yalıya bakan tarafta, alçak bir tahta kapı var. Kapalı. Kapının öbür yüzünde bir şey sürtünüyor. Yavaşça. Uzaklaşarak.'],
    [N, 'Kapıya elini koyuyorsun. İtiyorsun. Kımıldamıyor. Kilit deliği yok, kulp yok. Bu yüzde hiçbir şey yok. Bu kapı yalnızca öbür taraftan açılıyor.'],
    [N, 'Kayığın içine göz atıyorsun. Kıçta katlanmış bir yün battaniye. Pruvada bir sepet; içinde yarım bir simit, bir şişe su, bir de dergi. Derginin kapağındaki tarih bu ayın.'],
    [N, 'Hayaletler dergi okumaz. Bu cümleyi kafanda kuruyorsun ve gülmek istiyorsun. Gülemiyorsun.'],
    [N, 'Kapının dibinde, taşın üstünde, ıslak bir ayak izi daha. Kapıya dönük. Gelmiş ve girmiş. Senden bir dakika önce.'],
    [N, 'Tam o sırada arkanda biri boğazını temizliyor. Kalın, kısık bir öksürük.']],
    next: 'b6' },

  b5c: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'Feride telefonu ilk çalışta açıyor. Sesi uykulu değil. Bu saatte uyanık olduğunu biliyordun; yine de bir şey içini ısıtıyor.'],
    ['feride', 'Uyumuyorum. Görüyorum seni. Bahçenin ortasında ayakta duruyorsun. Çıplak ayaklısın, delirdin mi?'],
    ['feride', 'Bir şey daha. Bir dakika önce kayıkhanenin kapısı kapandı. Senden önce. Sen bahçeye çıkmadan hemen önce.'],
    [N, 'Arkana bakıyorsun. Kayıkhanenin kapısı kapalı. Kapının önündeki çiy izleri ay ışığında parlıyor. Bir çift ayak. Seninkilerden küçük.'],
    ['feride', 'Eve gir {ad}. Lütfen. Sabah konuşuruz. Ben buradayım, bakıyorum.'],
    [N, 'Telefonu kapatmıyorsun. O da kapatmıyor. Bir süre ikiniz de karşılıklı nefes alıyorsunuz. Uzaktan bir vapur geçiyor.'],
    [N, 'Eve dönerken kulübenin kapısı açılıyor. Salih eşikte duruyor. Uyumamış.']],
    next: 'b6' },

  b6: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih seni içeri alıyor. Kulübe küçük, sıcak; sigara ve gazyağı kokuyor. Bir sedir, bir soba, duvarda eski bir takvim. Takvim de Kasım 1996’da durmuş.'],
    ['salih', 'Gecenin üçünde bahçede ne arıyorsun {kh}?'],
    ['salih', 'İlk akşam Kerem’e hayalet var mı diye sormuştun. Hâlâ merak ediyor musun? Bak, bu saatte merak, sağlığa zararlıdır.', 'alay_etti'],
    ['salih', 'Bana söz vermiştin. Ben de sana bir söz vereyim. Bu ev sana bir şey yapmaz. Yeter ki sen ona bir şey yapma.', 'soz_verdi'],
    ['salih', 'O sabah bana çay koymuştun. Unutmadım. Otur bakalım. Bu sefer ben koyarım.', 'cay_koydu'],
    ['salih', 'Feride Hanım sana o geceyi anlattı. Yüzünden belli. Bir şeyi de mutlaka anlatmıştır: onu mahzene ben indirdim.'],
    [N, 'Sobanın kapağını açıp bir odun atıyor. Alevler yüzünü kızıla boyuyor. Bıyıklarının altındaki dudakları kıpırdamıyor.'],
    [N, 'Kulübenin köşesinde bir dikiş kutusu. İçinde iğne iplik değil, yumak yumak kırmızı, lacivert, safran sarısı yün. Bir bahçıvan neden yün biriktirir?'],
    ['salih', 'Doğru. Ben indirdim. Kapıda ben bekledim. Polis üç gün sordu, ben üç gün aynı şeyi söyledim. Otuz yıl sonra sana başka bir şey söyleyecek değilim.'],
    ['salih', 'Sen bu evden pazartesi gideceksin. Arkandan kapıyı kapatacaksın. Ben otuz yıldır bu kapının arkasındayım. Bırak, ben kapatayım.'],
    [N, 'Sedirin üstünde, yastığın altından bir zarfın köşesi görünüyor. Sararmış. Üstünde o eğik, titiz yazı: “Salih’e.”']],
    ipucu: 'Salih bir şey saklıyor ve bir şey anlatmak istiyor. Hangisine uzanırsan, öteki sende eksik kalacak.',
    choices: [
      { t: 'O sobaya eğilirken zarfı al, cebine koy.', to: 'b6a', set: 'mektubu_aldi', delil: 'mektup', guven: { iz: +1, salih: -1 } },
      { t: '“Seni suçlamıyorum, Salih Usta. Sadece anlat.”', to: 'b6b', set: 'salihe_guvendi', guven: { salih: +1 } },
      { t: '“Bunu polise anlatmam gerekecek.”', to: 'b6c', set: 'polis_dedi', guven: { salih: -1 } }] },

  b6a: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih sobaya eğildiğinde zarf çoktan cebinde. Kalbin göğsünü yumrukluyor. Salih bir şey fark etmiyor. Ya da fark ediyor ve susuyor.'],
    [N, 'Yalıya dönünce zarfı mutfak masasında açıyorsun. İçinde tek bir kâğıt. Mürekkep solmuş ama yazı okunuyor.'],
    [N, '“Salih, babam imzamı taklit etti. Sabah beni tapuya götürecekler, imzaladım diyecekler. Beni bulamazlarsa satamazlar. Bir hafta. Kimseye söyleme. Tepsiyi unutma. Üçüncüye basma. N.”'],
    [N, 'Kâğıdın köşesine, sonradan, başka bir kalemle, iri ve büyük harflerle bir not düşülmüş: “BİR HAFTA DEMİŞTİN.”'],
    [N, 'Okuyorsun. Bir daha okuyorsun. Bir hafta. Bir tepsi. Bir basamak. Kelimeler masanın üstünde yer değiştiriyor, bir türlü yerine oturmuyor.'],
    [N, 'On dokuz yaşında bir kız, bir haftalığına saklanmak istemiş. Babası satışı yapamasın diye. Sonra ne oldu? Bir hafta neden otuz yıl oldu?'],
    [N, 'Dosyadaki sahte imza. Kaybolduğu sabahın tarihi. Bir hafta saklanacak bir kız.', 'dosyayi_okudu'],
    [N, 'Mektubu katlayıp gömleğinin cebine koyuyorsun. Kalbinin üstüne. Salih’in bir sabah kulübesinin kapısında yaptığı gibi.']],
    next: 'b7' },

  b6b: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih uzun süre sobaya bakıyor. Sonra yastığın altındaki zarfı çekip çıkarıyor. Açmadan, avuçlarının arasında tutuyor.'],
    ['salih', 'Yirmi yaşındaydım. Babam bu bahçenin bahçıvanıydı. Gül budamayı ondan öğrendim. O gül ağacını Nermin’in annesi dikmişti. Ben otuz yıldır budarım.'],
    ['salih', 'Bir söz verdim. Bir hafta, dedi. Bir hafta sakla beni. Ben de sakladım.'],
    [N, 'Cümlenin ortasında duruyor. Ne dediğini fark ediyor. Zarfı yastığın altına geri itiyor, üstüne elini bastırıyor.'],
    ['salih', 'Herkes bana sordu. Polis, Rüştü Bey, mahalle. Kimse “anlat” demedi. Hep “itiraf et” dediler. Sen ilk “anlat” diyen oldun.'],
    ['salih', 'Sakladım derken... sırrını. Sırrını sakladım. Git yat {kh}. Sabah ola hayrola.'],
    [N, 'Kapıdan çıkarken dönüp bakıyorsun. Salih zarfı yeniden çıkarmış. Okumuyor. Yalnızca tutuyor. Bir insanın elini tutar gibi.']],
    next: 'b7' },

  b6c: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih gülüyor. Sesli, kısa bir gülüş. İçinde hiçbir neşe yok.'],
    ['salih', 'Git. Polis otuz yıl önce de geldi. Mahzeni aradılar. Denizi taradılar. Beni üç gün tuttular. Hiçbir şey bulamadılar. Neden, biliyor musun?'],
    [N, 'Cevap vermiyorsun. Salih ayağa kalkıyor. Başı neredeyse kulübenin tavanına değiyor.'],
    ['salih', 'Çünkü aranmak istemeyeni kimse bulamaz {kh}. Bunu bir yere yaz.'],
    ['salih', 'Polise git. Git de onlara benim üç gün söylediğimi söyle. Onu mahzene ben indirdim. Kapıda ben bekledim. Otuz yıldır da bekliyorum.'],
    [N, 'Kapıyı senin için açıyor. Dışarıda çiy ve ayaz. Kulübenin kapısı arkandan kapanırken sürgü çekilmiyor. Bu kez açık bırakıyor. Sanki “gel de bak” der gibi.']],
    next: 'b7' },

  b7: { set: 'yali', bolum: 'Dördüncü gün', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dördüncü günün sabahı Salih tepsiyle geliyor. Yüzü gri. Gece uyumamış.'],
    [N, 'Mektubu aldığını biliyor. Sana bakmıyor. Tepsiyi taşırken parmak eklemleri bembeyaz.', 'mektubu_aldi'],
    [N, 'Sana bakıp başını hafifçe sallıyor. Dün gecenin bir parçası, ikinizin arasında, sözsüz duruyor.', 'salihe_guvendi'],
    [N, 'Tepsiyi mutfak masasına bırakıp çay demlemeye gidiyor. Çaydanlık ısınırken tepsi bir dakika yalnız kalıyor. Seninle.'],
    [N, 'Tepsinin bakır kenarına bir çiçek iliştirilmiş. Gül ağacından koparılmış tek bir yaprak. Kasımda gül yaprağı. Salih onu nereden bulmuş, nasıl saklamış?'],
    [N, 'Örtünün altında: bir tas tarhana, iki dilim ekmek, bir parça beyaz peynir, ince belli bir bardak. Bir de büyük harflerle yazılmış bir kâğıt: “BUGÜN LODOS. DENİZ BULANIK.”'],
    [N, 'Hava raporu. Otuz yıldır her sabah biri, aşağıya, yukarının havasını gönderiyor. Aşağıdaki biri, yukarının havasını merak ediyor ama yukarı çıkmıyor.'],
    [N, 'Lodos. Bulanık deniz. Neden önemli olsun? Pencereden bakamayan biri için önemli. Ya da geceleri denize açılan biri için.'],
    [N, 'Mutfaktan çaydanlığın fokurtusu geliyor. Salih orada, sırtı sana dönük, bardakları yıkıyor. Elleri yavaş. Kulakları seninle.']],
    ipucu: 'Tepsiye ne koyarsan aşağı iner ve bir cevapla geri döner. Neyi gönderirsen, öyle bir cevap gelir.',
    choices: [
      { t: 'Kâğıdın altına yaz: “Yukarıda hava güzel. Çıkmak ister misin?”', to: 'b7a', set: 'davet_yazdi' },
      { t: 'Tepsiye ikinci bir bardak koy.', to: 'b7b', set: 'ikinci_bardak', guven: { salih: +1 } },
      { t: 'Hiçbir şeye dokunma. Salih’in çayını bekle.', to: 'b7c', set: 'tepsiye_dokunmadi', guven: { salih: +1 } }] },

  b7a: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Kalemin ucu kâğıdı çiziyor. Salih çaydanlıkla döndüğünde kâğıt örtünün altında, katlanmış.'],
    [N, 'Salih tepsiyi alıp mahzene iniyor. Üçüncüyü atlıyor. Bir dakika. İki. Üç. Bu kez uzun sürüyor.'],
    [N, 'Öğlen tepsi mutfak masasına geri geliyor. Boş tas, boş bardak. Kâğıt yine katlanmış. Senin cümlenin altında yeni bir satır var.'],
    [N, '“Yukarıda hava hiç güzel olmadı ki.”'],
    [N, 'Harfler titrek değil. Sakin. Biri bu cümleyi çok önce, çok düşünmüş; şimdi yalnızca kopyalıyor.'],
    [N, 'Kâğıdı çevirince arkasında bir satır daha görüyorsun. Daha küçük, daha aceleyle yazılmış: “Ama sor yine de. Her sabah sor.”'],
    [N, 'Salih kâğıdı görmüyor. Ya da görüyor ve görmemiş gibi yapıyor. Bardakları yıkarken bir türkü mırıldanıyor. İlk kez.']],
    next: 'b7d' },

  b7b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dolaptan ikinci bir ince belli bardak alıyorsun. Örtünün altına, ötekinin yanına koyuyorsun.'],
    [N, 'Salih dönüyor. Örtüyü kaldırıyor. İki bardağa bakıyor. Bir şey diyecek, demiyor. İkinci bardağı da doldurup tepsiyi aşağı indiriyor.'],
    [N, 'Öğlen tepsi geri geliyor. İki bardak da boş. İkisi de yıkanmış. Birinin içinde kırmızı, ince bir yün ipliği kıvrılmış duruyor.'],
    [N, 'İpliği çıkarıyorsun. Ucunda küçük, sıkı bir düğüm. Halıcı düğümü. İpliğin altında bir kâğıt parçası.'],
    [N, '“Çok oldu kimse benimle çay içmeyeli. Bir dahakine sıcak olsun. Sen de iç.”'],
    [N, 'Sen de iç. Seninle mi içti? Bardağın dudak değen kenarına bakıyorsun. Kök boyasından ince, kırmızı bir iz.']],
    next: 'b7d' },

  b7c: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Elini çekiyorsun. Örtüyü düzeltiyorsun. Salih çaydanlıkla dönüyor, tepsiye bakıyor, sonra sana.'],
    ['salih', 'Dokunmadın.'],
    [N, 'Bunu bir soru gibi değil, bir teşekkür gibi söylüyor. Sana bir bardak çay koyuyor. İlk kez.'],
    ['salih', 'Bu gece Feride Hanım’ın evine git. Burada yatma. Yarın anlatırım. Belki.'],
    [N, 'Tepsiyi alıp aşağı iniyor. Merdivende, üçüncüyü atlarken, ağır bedenine yakışmayan bir hafiflikle sıçrıyor. Otuz yıllık bir alışkanlık. Bir çocuk oyunu gibi.']],
    next: 'b7d' },

  b7d: { set: 'bahce', bolum: 'Öğleden sonra', on: ['feride'], lines: [
    [N, 'Öğleden sonra güneş çıkıyor. Lodos dinmiş, deniz hâlâ bulanık. Bahçe duvarının üstünden bir ses geliyor: “Pst.”'],
    [N, 'Feride duvarın öbür yanında, bir sandalyenin üstüne çıkmış. Elinde iki bardak çay. Birini duvarın üstünden sana uzatıyor.'],
    ['feride', 'Kapıdan gelseydim Salih görürdü. Duvar daha kısa yol. Çocukken hep buradan geçerdim. Nermin bana duvarın bu tarafından erik atardı.'],
    ['feride', 'İlk sabah kanepemden kalkıp giderken battaniyeni katlamışsın. Kimse katlamaz. Beni utandırdın.', 'feridede_kaldi'],
    ['feride', 'O ilk akşam pencereden el sallamıştın ya. Ben de sana fincan kaldırdım. Sonra bütün gece kendime kızdım. Neden bir el sallamadım ki?', 'el_salladi'],
    [N, 'Çayı içiyorsunuz. Duvar ikinizin arasında, göğüs hizasında. Taşın üstünde iki bardak, iki çift dirsek.'],
    ['feride', 'Kerem sabah yine aradı. Senin iyi olup olmadığını sordu. Ben de “Kendisine sor” dedim. Sesinden kızardığını duydum. Telefonda kızaran adam görmemiştim.'],
    [N, 'Feride bunu söylerken sana bakmıyor. Bardağının içindeki çay yaprağına bakıyor. Sesinde bir şey var; şaka değil, tam kıskançlık da değil. Arada bir şey.'],
    ['feride', 'Bu gece benim evime gel. Saat on ikiden önce. Annemin kutularını karıştırıyorum. Bir şey bulacağım, hissediyorum.'],
    [N, 'Duvarın dibine, senin tarafa, bir şey düşüyor. Bir erik. Kasımda erik. Kurumuş, buruşmuş, eski. Feride’ye bakıyorsun. Feride de şaşkın.'],
    ['feride', 'Ben atmadım. Yemin ederim ben atmadım.'],
    [N, 'İkiniz de yukarı, yalının üst katındaki kapalı pencereye bakıyorsunuz. Perde kıpırdamıyor. Rüzgâr da yok.']],
    next: 'b8' },

  b8: { set: 'yali', bolum: 'Dördüncü gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Akşam Kerem geliyor. Elinde bir şişe şarap, bir paket kestane şekeri. Kapıda bir an duruyor; yalıya girmek suya girmek gibi, önce derin bir nefes alıyor.'],
    ['kerem', 'Söz verdiğim gibi geldim. Dinlemek için. Sesleri yani. Bir de seni. Yani... sesleri.', 'kerem_davet'],
    ['kerem', 'Kötü bir haberim var. Mimar planı gönderdi. Mahzeni tamamen dolduracaklar. Beton. Yerine bir asansör boşluğu, bir de spa. Pazartesi imza, salı inşaat.'],
    [N, 'Beton kelimesi salonun ortasına düşüyor. Ağır. Halının üstünde duruyor, kimse onu kaldırmaya yeltenmiyor.'],
    ['kerem', 'Tapudaki o paragraf. Kayıp kişi sağ çıkarsa... O paragrafı her gece okuyorum artık. Senin yüzünden.', 'dosyayi_okudu'],
    ['kerem', 'Annemin evi yine olur. Başka bir satış, başka bir ev. Ama bu evde bir şey var, değil mi? Sen de biliyorsun.', 'keremi_sordu'],
    ['kerem', 'Mimara su aldı demiştin. Pazar günü gelecek. Pazar günü su yoksa, ne diyeceğiz?', 'mimari_oyaladi'],
    [N, 'Telefonun titriyor. Feride: “Işığınızı görüyorum. Misafirin mi var? Bu gece on ikiden önce gel. Bir şey buldum.”'],
    [N, 'Kerem ekrana bakmıyor. Bakmamaya çalışıyor. Şarabın mantarıyla uğraşıyor, tirbuşonu iki kez ters çeviriyor.'],
    [N, 'Salonun köşesinde piyano. Kapağı kapalı. Saat on bire yirmi var. Bir saat yirmi dakika sonra o tuş yine çalacak. Bu gece kimin yanında duyacaksın?']],
    ipucu: 'Bu gece yanında yalnızca bir kişiyi tutabilirsin ya da ikisini birden ve ikisinin de canını biraz sıkarak. Kimi seçersen, o, mahzen kapısının önünde seninle olacak.',
    choices: [
      { t: 'Kerem’le kal: “Feride bekleyebilir. Mantarı ben açarım.”', to: 'b8a', set: 'keremle_kaldi', guven: { kerem: +1, feride: -1 } },
      { t: 'Feride’ye git. Kerem’i de götür.', to: 'b8b', set: 'ucu_birlikte' },
      { t: 'Kerem’i nazikçe gönder, Feride’ye yalnız git.', to: 'b8c', set: 'feridele_kaldi', guven: { feride: +1, kerem: -1 } }] },

  b8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Mantar küçük bir iç çekişle çıkıyor. İki kadeh dolduruyorsun. Kerem kadehini kaldırıyor, ne için kaldıracağını bilemiyor.'],
    ['kerem', 'Satılmayan evlere mi? Yok, olmaz. Satılan evlere? O da olmaz bu gece.'],
    ['kerem', 'Sana. Bu evde bir hafta kalmayı kabul eden tek insana.'],
    [N, 'Kerem’in parmakları kadehin ayağında. Uzun, ince parmaklar; bir tırnağı yenmiş. İlk büyük satışının gerginliği ya da bu evin.'],
    [N, 'Kadehler tınlıyor. Piyanonun tellerinden biri, yalnızca titreşimden, belli belirsiz cevap veriyor. İkiniz de gülüyorsunuz. Biraz fazla yüksek sesle.'],
    [N, 'Kerem piyanonun taburesine oturuyor, sen yanına. Tabure iki kişilik değil. Omuzlarınız değiyor. Kimse kımıldamıyor.'],
    ['kerem', 'Ben çocukken karanlıktan korkardım. Hâlâ korkuyorum. Emlakçı olmamın sebebi bu galiba. Gösterdiğim bütün evlerin ışıklarını ben yakıyorum.'],
    ['kerem', 'Telefonun titredi. Feride, değil mi? Git istersen. Ben burada piyanoyla konuşurum. O da beni pek sevmiyor ama.'],
    [N, 'Gitmiyorsun. Kerem bunu fark ediyor. Kadehini bir kez daha dolduruyor; elleri artık titremiyor.'],
    [N, 'Saat on ikiye beş var. Kerem’in gözü mahzen kapısında. Elini senin elinin üstüne koyuyor, sonra fark edip çekecek oluyor. Çekmiyor.'],
    ['kerem', 'İnersen ben de inerim. Kapıda durmam. Söz.'],
    [N, 'Bunu söylerken sesi titremiyor. Gözleri titriyor. Bir emlakçının en zor satışı: kendini karanlığa satmak.']],
    next: 'b9' },

  b8b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Feride kapıyı açınca Kerem’i görüyor. Bir saniye. Yalnızca bir saniye, yüzünden bir şey geçiyor. Sonra gülümsüyor.'],
    ['feride', 'Emlakçı da gelmiş. Ne güzel. Evi bana mı satacaksınız?'],
    ['kerem', 'Yok, ben... Şarap getirdim. Yani size değil. Yani size de. Buyurun.'],
    [N, 'Kerem şişeyi uzatıyor. Feride alıyor, etiketine bakıyor, bir kaşını kaldırıyor. Kerem’in kulakları kızarıyor. Sen ikisinin arasında, kapının eşiğinde, nereye bakacağını bilemiyorsun.'],
    ['feride', 'Gelin içeri. İkiniz de. Yeterince büyük bir şey buldum; bir kişiye fazla gelir.'],
    [N, 'İçeride Kerem halıyı görüyor, üstüne basmamak için bir sıçrayışla kenarından dolaşıyor. Feride bunu görüp ilk kez ona gerçekten gülümsüyor.'],
    ['kerem', 'Ne? Pahalı bir halıya benziyor. Emlakçılar halıya basmaz. Halı kaçar, müşteri kaçar.']],
    next: 'b8f' },

  b8c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Kerem’i kapıya kadar geçiriyorsun. Şarabı sana bırakıyor. “Sonra içeriz” diyor. Sesi neşeli, gözleri değil.'],
    [N, 'Feride kapıyı açınca yalnız olduğunu görüyor. Gülümsemesi bir an gecikiyor, sonra bütün yüzüne yayılıyor.'],
    ['feride', 'Emlakçıyı göndermişsin. Zavallı çocuk. Yarın bana kızacak.'],
    [N, 'Kapıyı arkandan kapatırken omzu omzuna değiyor. Bu sefer ikiniz de çekilmiyorsunuz.'],
    ['feride', 'Gel. Sana bir şey göstereceğim. Bütün gün bunu bekledim. Yani... bunu göstermeyi.']],
    next: 'b8f' },

  b8f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?ucu_birlikte'], lines: [
    [N, 'Feride masaya eski bir ayakkabı kutusu koyuyor. Annesinin kutusu. İçinde fotoğraflar.'],
    [N, 'Bir fotoğrafı ayırıyor. Bin dokuz yüz doksan altı yazı. Mahzen. Bir lambanın altında, büyük, ahşap bir halı tezgâhı. Tezgâhın önünde uzun boylu, çekingen bir kız. Elinde bir kirkit.'],
    ['feride', 'Annem çekmiş. Nermin’e dikiş öğretmeye giderdi, o da annemi mahzene indirirdi. Tezgâh oradaydı. Mahzende. Annesinden kalma.'],
    ['feride', 'Şimdi dinle. Polis tutanağında mahzen için ne yazıyor, biliyor musun? “Boş. Fıçılar, eski eşya.” Tezgâh yok.'],
    [N, 'Fotoğrafa bakıyorsun. Tezgâh bir oda kadar büyük. Bir kapıdan geçmez. Bir gecede kaybolmaz.'],
    [N, 'Fotoğrafın arka planında, tezgâhın ardında, duvar. Ama o duvar taş değil. Ahşap. Koyu, eski, kapı gibi çerçevelenmiş bir ahşap.'],
    [N, 'Bu sabah, ya da dün, ya da ilk gece, mahzenin arka duvarına bakmıştın. Orada ahşap yoktu. Orada yalnızca taş vardı. Taş, harç ve düz bir çizgi.'],
    ['kerem', 'Tezgâh demek. Bir tezgâh nereye gider? Bir kayıkla bile gitmez o.', 'ucu_birlikte'],
    ['feride', 'Kızın kaybolduğu gece onunla birlikte bir oda dolusu tezgâh da kayboldu. Hayaletler halı tezgâhı taşımaz, değil mi?'],
    [N, 'Saat on ikiye on var. Feride fotoğrafı sana uzatıyor. Kerem bir şey söyleyecek gibi oluyor, susuyor.', 'ucu_birlikte'],
    [N, 'Saat on ikiye on var. Feride fotoğrafı sana uzatıyor. Sonra fikrini değiştirip kendi cebine koyuyor ve paltosunu alıyor.', 'feridele_kaldi'],
    ['feride', 'Bu gece yalnız inme. Ben de geliyorum. Otuz yıldır o merdivene bakıyorum. Bir kere de inmek istiyorum.'],
    [N, 'Bahçeyi geçerken Feride elini koluna takıyor. Çimenler ıslak. Yalının kapısı aralık; sen kapatmıştın. Bu artık seni şaşırtmıyor. Bu, en çok bu, seni korkutuyor.']],
    next: 'b9' },

  b9: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], lines: [
    [N, 'Gece yarısına iki dakika. Mahzen kapısı. Fener. Birinci basamak. İkinci.'],
    [N, 'Üçüncüyü atlıyorsun. Bu kez ayakların nereye basacaklarını biliyor. Dört günde bu evin alışkanlıkları sana da geçmiş.'],
    [N, 'Kerem arkandan geliyor. Elini omzundan çekmiyor. Üçüncüyü atlarken neredeyse düşüyor; kolundan tutuyorsun.', 'keremle_kaldi'],
    [N, 'Feride ilk basamakta duruyor. Sonra ikinciye iniyor. Otuz yıldır bakıp da hiç inmediği merdiven. Üçüncüyü atlarken eteğini topluyor, bir çocuk gibi.', 'feridele_kaldi'],
    [N, 'Kerem ve Feride arkanda. İkisi de feneri tutmak istiyor; sonunda ikisi birden tutuyor ve ışık, ikisinin arasında, sallanıp duruyor.', 'ucu_birlikte'],
    [N, 'Arka duvar. Fıçıların ardında, taşlar. Fotoğraftaki tezgâh tam burada olmalıydı. Şimdi yalnızca taş var.'],
    [N, 'İlk gece de buraya kadar gelmiştin. Taş yine ılık. Sanki öbür yüzünde bir soba yanıyor.', 'ilk_gece_indi'],
    [N, 'Mahzenin havası değişiyor. Lavanta kokusu ağırlaşıyor. Feneri taşa yaklaştırınca harcın arasında, kıl kadar ince bir çizgi görüyorsun. Dümdüz. Taşlar böyle düz çatlamaz.'],
    [N, 'Saat on iki. İlk vuruş. Tak. Ama bu sefer ayaklarının altından değil. Tam önünden, taşın öbür yüzünden geliyor. Bir karış ötede.'],
    [N, 'Her vuruşta taşın içinden ince bir toz dökülüyor. Fenerin ışığında yavaşça süzülüyor, ayaklarının dibine yağıyor. Taş titriyor. Taşın öbür yüzünde ağır, tahta bir şey sallanıyor.'],
    [N, 'Vuruşları sayıyorsun. On. On beş. Yirmi. Yirmi bir. Sessizlik.'],
    [N, 'Yukarıdan, salondan, o tek nota geliyor. Tel duvarın içinde titriyor. Duyuyorsun. Artık nereden geçtiğini biliyorsun.', 'tel_buldu']],
    ipucu: 'Duvarın öbür yüzündeki seni duydu. Ne yaparsan yap, bu gece bir cevap alacaksın; nasıl bir cevap, sana bağlı.',
    choices: [
      { t: 'Taşa üç kez vur.', to: 'b10', set: 'duvara_vurdu' },
      { t: 'Fısılda: “Nermin?”', to: 'b10', set: 'adini_soyledi' },
      { t: 'Avucunu taşa koy ve bekle.', to: 'b10', set: 'bekledi', guven: { salih: +1 } }] },

  b10: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], son: true, lines: [
    [N, 'Üç vuruş. Taşın öbür yüzünden. Seninkilerle aynı aralıkla, aynı güçle. Bu bir yankı değil. Yankı bu kadar bekleyip sonra cevap vermez.', 'duvara_vurdu'],
    [N, 'Ad ağzından çıkar çıkmaz taşın öbür yüzünde bir şey düşüyor. Tahta bir şey. Sonra uzun, çok uzun bir sessizlik.', 'adini_soyledi'],
    [N, 'Avucunun altında taş ısınıyor. Öbür yüzde biri de avucunu taşa koymuş. Yemin edebilirsin. Isı tam avucunun biçiminde.', 'bekledi'],
    [N, 'Sonra bir nefes. Duvarın içinden, taşların arasındaki harçtan sızan, çok yakın bir nefes.'],
    ['ses', '{ad}.'],
    [N, 'Adını kutuya yazmıştın. Okumuş.', 'adini_yazdi'],
    [N, 'Kim olduğunu sormuştun. Cevap yerine sana kendi adını veriyor.', 'soru_yazdi'],
    [N, 'Adını hiçbir kâğıda yazmadın. Ama bu evde Kerem telefonda adını kaç kez söyledi? Feride kaç kez seslendi? Duvarların kulağı var. Tellerin de.', 'bos_birakti'],
    ['ses', 'Üçüncüye basmadın. Dört gecedir basmadın. Teşekkür ederim.'],
    [N, 'Kerem’in eli omzunda kaskatı kesiliyor. Fenerin ışığı titriyor, çünkü artık onun elinde.', 'keremle_kaldi'],
    [N, 'Feride arkanda. Dudakları kıpırdıyor. Bir şarkı mırıldanıyor. Piyanoda öğrendiği tek şarkı.', 'feridele_kaldi'],
    [N, 'Kerem bir adım geri çekiliyor. Feride bir adım öne çıkıyor. Fener ikisinin arasında yere düşüyor ve sönmüyor.', 'ucu_birlikte'],
    [N, 'Fenerin ışığı taşın üstünde titriyor. Taşın tam ortasında avuç büyüklüğünde, ıslak, ılık bir leke beliriyor. Taşın içinden sızmış gibi. Senin avucun değil.'],
    [N, 'Yalnız değilsin. Bu evde hiç yalnız olmadın. İlk geceden beri biri seni dinliyordu: adını, nefesini, üçüncü basamakta duran ayağını.'],
    [N, 'Ses yaşlı değil, genç değil. Uzun süre kullanılmamış bir kapı gibi. Her kelimede biraz gıcırdıyor, sonra açılıyor.'],
    ['ses', 'Üç gece kaldı. Yedinci gece beni çağır. Ama Salih’e söyleme. Salih’in kalbi kaldırmaz.'],
    [N, 'Taşın ardında ayak sesleri uzaklaşıyor. Sonra çok uzakta, denizin olduğu yerde, bir kapı kapanıyor. Ve yukarıda, salonda, piyano bir kez daha çalıyor. İki nota bu kez. Sanki biri iyi geceler diyor.']],
    gelecek: 'Gelecek bölüm: Yedinci Gece. Duvarın ardındaki ses senin adını biliyor. Sen de onunkini öğreneceksin. Ama önce, otuz yıldır neden orada olduğunu.' }
} };
