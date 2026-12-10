import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 8: "Martının Yuvası"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Martı Hesabı'nın davet ettiği akşam. Sabah Deniz'in haritalarla dolu evinde gemi sözleşmesinin son günü; Saadet Hanım
// kahvaltı getirir, örgü çantası zarftaki kokuyu taşır (delil zarf_koku). Sahil yolundaki kafede Ezgi yüzük törenini
// iptal etmez; oyuncu bu kez gerçekten organizatör olabilir. Melis'in sürprizi bahsi sarsar. Akşam dokuzda Nermin Teyze
// gazinonun iskelesinde gizli fotoğrafçıyla buluşur, kim olduğunu öğrenir ama söz verir: tören günü kendisi söyleyecek.
// Tören geri gelir. Gece sahil yolunda Deniz. Bölüm, Toprak'ın İzmir'e tören sabahı gideceğini söylemesiyle ve martının
// yuvasında beyaz bir peçetenin görünmesiyle biter.
//
// Mekânlar: apartman (Deniz'in haritalarla dolu evi), kafe (sahil yolundaki kafe), sokak (sahil yolu, akşam ve gece),
//   iskele (gazinonun altındaki iskele, gece).
// Karakterler: saadet, sukran yok; Melis, mimar, dişçi anlatıcı ağzından.
// Önceki bölümlerden okunan bayraklar: gemi_git, gemi_kal, gemi_sus, taslak_birlikte, taslak_bekle, taslak_sen,
//   kahve_gercek, kahve_arkadas, kahve_ceren, deklansor_sen, kadraja_gir, karanlikta_kal, defter_al, defter_geri, defter_ac2,
//   ezgi_affet, organizator, plan_melis, plan_ceren, bahis_kabul, bahis_karsi, saadet_sohbet, zarf_toprak, zarf_sakla.
// Bu bölümün bayrakları:
//   imza_git / imza_kal / imza_sart              Pusula sözleşmesi (10. bölüm okur)
//   koku_sor / koku_sus / koku_zarf              Saadet Hanım'ın çantası (koku_sor ve koku_zarf: delil zarf_koku)
//   organizator_ol / teyze_ikna / ezgi_kendi     yüzük töreni iptal edilmeyecek (9. ve 10. bölüm okur)
//   melis_sukran / melis_sir / melis_kutla       Melis'in sürprizi
//   hilmi_toren / hilmi_yavas / hilmi_simdi      Hilmi Bey'in sorusu ne zaman (9. ve 10. bölüm okur)
//   teyze_yanina / teyze_arkasindan / teyze_yalniz   iskeleye yürüyüş
//   sukran_gonder / sukran_izle / sukran_neden   bankta Şükran Hanım
//   yaklas_dinle / uzak_bekle / geri_don         iskeledeki buluşma
//   soz_saygi / soz_zorla / soz_tahmin           teyzenin sözü (soz_tahmin: 10. bölüm okur)
//   el_tut / sokak_dans / yan_yana               gece sahil yolu, Deniz (10. bölüm okur)

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum8 = {
  start: 'i0',
  nodes: {
    i0: { set: 'apartman', mood: G, bolum: 'Bölüm 8 · Martının Yuvası', on: ['deniz'], lines: [
      [N, 'Saat on bir. Deniz’in gemi sözleşmesinin süresi bugün beşte doluyor. Ya imzalayıp bir yıllığına Ege’ye açılacak ya da kalacak.'],
      [N, 'Mutfak masasında antetli bir kâğıt: üstünde bir gemi çizimi ve adı, Pusula. İmza yeri boş. Kenarında bir haftalık kahve lekesi.'],
      [N, 'Deniz’in evinde duvar yok abi, her yer harita. Şehir, Boğaz, adalar, Ege. Raptiyeler, ipler, kurşun kalem izleri.'],
      [N, 'Deniz kâğıdın karşısında oturuyor ama gözü pencerede. Pencereden sahil yolu ve uzakta gazinonun eğri bacası görünüyor. Martının yuvası orada.'],
      [N, 'Masanın öbür ucunda lastikle bağlı kırk peçete. Atmamış. Haritacılar yanlış haritaları da atmaz.'],
      ['deniz', 'Bu evi bu pencere için tuttum. Üç yıl önce. Boğaz’ı görmek için. Şimdi bacadan başka bir şey görmüyorum.'],
      [N, 'Pervazda dürbün ve kareli defter. Son not dün geceden: “Yuvaya döndü. 23.40. Gagasında bir şey vardı. Beyaz?”'],
      [N, 'Önceki sayfalar: “Pazartesi. Gelmedi.” “Salı. Gelmedi. Kapıcı polisi aradı.” “Çarşamba. Gelmedi. Polis kahve ısmarladı.”'],
      ['deniz', 'Dün gece martı yuvaya döndü. Gagasında beyaz bir şey. Peçete olabilir. Poşet olabilir. Simit olabilir. Haritacılar emin olmadıkları şeyi haritaya koymaz.'],
      [N, 'Kâğıda yapıştırılmış notta kaptanın el yazısı: “Saat 17.00. Bir yıl. Ege. İmza ya da isim.”'],
      [N, 'Altına Melis yeşil mürekkeple eklemiş: “Gelirsen kıyıları ikiye bölüşürüz. Gelmezsen hepsi benim.” Melis, Şükran Hanım’ın yeğeni, Deniz’in gemideki meslektaşı olacak kişi.'],
      [N, 'Adada ona git demiştin. Deniz kâğıdı sana itiyor: “Gitmemi isteyen tek kişi. Bu yüzden önce sana göstermek istedim.”', 'gemi_git'],
      [N, 'Adada ona gitme demiştin. Deniz kâğıdı ters çeviriyor: “Gitme demiştin. Bir haftadır kulağımda. Ama arkasında ne olduğunu sormadım.”', 'gemi_kal'],
      [N, 'Adada iki kurdele bağlamıştınız, bu konuşma törene kalmıştı. Deniz bileğindeki kurdeleye bakıyor: “Tören iptal oldu. Konuşma da mı iptal?”', 'gemi_sus'],
      [N, 'Göğüs cebinde senin yazdığın katlı peçete var. Bir haftadır açmamış. Katlama izleri tam senin katladığın gibi.', 'taslak_sen'],
      [N, 'Masada kırk taslağın yanında kırk birinci peçete: birlikte yazdığınız cümle, “İlk bozan ben olayım.” Altına Deniz bir soru işareti eklemiş.', 'taslak_birlikte'],
      [N, 'Boş peçete hâlâ senin cebinde. Deniz biliyor; gözü bir an cebine kayıyor.', 'taslak_bekle'],
      ['deniz', 'Altı saat var. Bir yıl boyunca bir gemide, Ege’nin bütün kıyılarını çizeceğim. Yedi yaşımdan beri istediğim şey. Neden imzalayamıyorum?'],
      [N, 'Duvardaki haritaya sararmış bir vapur bileti iğnelenmiş. Kabataş, Büyükada, otuz yıl önce. Yedi yaşındaki Deniz’in kaybettiği bilet.'],
      ['deniz', 'Annem bulmuş. Yıllar sonra, eski bir çantanın astarında. Bana vermedi. Duvara kendisi iğneledi. Bir gün ada haritası yaparsam yanına koyayım diye.'],
      [N, 'Kalemi kulağının arkasından alıp masaya koyuyor. Ucu imza yerine bakıyor. Ne diyorsun?']],
      ipucu: 'Bu imza bir yıl sürer. Ne dersen de, Deniz onu kendi eliyle atacak ya da atmayacak; ama senin cümlenle.',
      choices: [
        { t: '“İmzala. Ben buradayım. Bir yıl bir harita kadar kısa.”', to: 'i0b', set: 'imza_git', guven: { toprak: +1 } },
        { t: '“İmzalama. Seni bu masada istiyorum.”', to: 'i0b', set: 'imza_kal', guven: { deniz: +2 }, toast: 'Deniz kalemi kulağının arkasına geri koydu.' },
        { t: '“Kaptana bir şart koy: törenden sonra. Bir ay gecikmeli.”', to: 'i0b', set: 'imza_sart', guven: { deniz: +1, nermin: +1 } }] },

    i0b: { set: 'apartman', mood: G, on: ['deniz', 'saadet'], lines: [
      [N, 'Deniz kâğıda uzun uzun bakıyor. Kalemi alıyor ama imza atmıyor; imza yerinin yanına küçük bir harita işareti koyuyor. “Burası imzanın yeri. Akşama kadar oraya varacağım.”', 'imza_git'],
      [N, 'Deniz kalemi kulağına koyup kâğıdı dört kat katlıyor, çekmeceye koyuyor, kapatmıyor. “Bu masada” diye tekrarlıyor. Sesinin içinde bir şey yerine oturuyor.', 'imza_kal'],
      [N, 'Deniz kaptanı arıyor: “Bir ay. Bir tören var; sağdıcım.” Sessizlik, sonra gülüyor. “Kaptan da evliymiş. Bir ay vermiş. Karısının yüzüğünü kırk yıl önce bir martı almış.” Bu şehirde martıların sicili kabarık.', 'imza_sart'],
      [N, 'Kapı iki kez, aralıklı çalınıyor; Deniz’in kapı çalışının aynısı. Deniz gülümsüyor: “Annem. Bu çalışı ondan öğrendim.”'],
      [N, 'Eşikte bir elinde sefer tası, öbür kolunda örgü çantası, gözlüğü zincirinde Saadet Hanım duruyor. Seni görünce şaşırmıyor; burada olacağını biliyormuş gibi bir tabak daha getirmiş.'],
      ['saadet', 'Kahvaltı. Oğlum kahvaltı etmez. Haritaya bakar, kahve içer, gider. Ben de her cumartesi gelirim, sefer tasını bırakırım. Bu sefer iki tabak getirdim. Ne tesadüf.'],
      [N, 'Sefer tasının katları masaya diziliyor: peynir, zeytin, haşlanmış yumurta ve bir kat da menemen. Saadet Hanım tabakları koyarken pencereye, dürbüne, deftere ve bacaya bakıyor.'],
      ['saadet', 'Oğlum bir haftadır martı sayıyor. Bir annenin duyacağı en tuhaf cümle. Ben de ona dedim ki, martıları sayan kuğuları unutur. Dinlemedi. Hiç dinlemez.'],
      [N, 'Saadet Hanım masanın üstündeki gemi sözleşmesine bakıp gözlüğünü takıyor ve okuyor. Sonra gözlüğünü çıkarıp sözleşmenin üstüne katlamadan düz, beyaz bir peçete bırakıyor; bir şey söylemiyor.'],
      [N, 'Vapurda Saadet Hanım’ın yanına oturmuştun ve sana Deniz’in yedi yaşında vapuru kaçırdığını anlatmıştı. Bugün seni görünce o hikâyenin devamını anlatacakmış gibi gülümsüyor; anlatmıyor.', 'saadet_sohbet'],
      [N, 'Örgü çantasını sandalyenin arkasına asıyor ve çantanın ağzı açık kalıyor: peçeteler, bir yumak, iki şiş, kapaklı eski telefon ve bir kese lavanta. Çantadan bir koku yükseliyor.'],
      [N, 'Naftalin ve kuru lavanta. Eski bir dolabın, çekmecenin içi. Bu kokuyu biliyorsun: adada, süitte, yastıktaki bej zarftan gelen koku.'],
      [N, 'Zarfı Toprak’a götürmüştün; Toprak onu ışığa tutmuş, ama kokusuna bakmamıştı. Sen bakmıştın ve o koku şimdi bir sandalyenin arkasında asılı.', 'zarf_toprak'],
      [N, 'Zarf adadan beri hâlâ valizinin dibinde ve onu kimseye göstermedin. Şimdi bu mutfakta onun kokusunu duyuyorsun.', 'zarf_sakla'],
      [N, 'Ama bu koku bu şehrin bütün eski dolaplarında var; teyzenin gardırobunda da, belki Şükran Hanım’ın yasemin kokusunun altında da. Bir koku bir isim değildir.'],
      [N, 'Kapaklı telefon çantanın içinde, kapağı kapalı, arkası çantanın dibine dönük duruyor. Saadet Hanım onu hiç çıkarmıyor; orada olduğunu unutmuş gibi, ya da unutturmak istiyormuş gibi.'],
      [N, 'Mırıldandığı şarkıyı tanıyorsun; nişandaki şarkı, düğünde iskeledeyken orkestranın çaldığı şarkı. Saadet Hanım bunu bilmiyor olmalı; ya da biliyor.'],
      [N, 'Saadet Hanım menemeni tabaklara bölüştürürken bir şarkı mırıldanıyor ve Deniz annesine bir çocuğun bakışıyla bakıyor. Saadet Hanım sana dönüp bir tabak uzatıyor; ne yapacaksın?']],
      ipucu: 'Bir koku bir iz olabilir ya da bir anı. Onu sormak bir kapı açar; susmak başka bir kapıyı açık tutar.',
      choices: [
        { t: '“Saadet Hanım, çantanız ne güzel kokuyor. Lavanta mı?”', to: 'i1', set: 'koku_sor', delil: 'zarf_koku' },
        { t: 'Tabağı al, teşekkür et, menemeni ye. Hiçbir şey sorma.', to: 'i1', set: 'koku_sus', guven: { deniz: +1 } },
        { t: '“Adada odama bir zarf bırakılmıştı. Aynı kokuyordu.”', to: 'i1', set: 'koku_zarf', delil: 'zarf_koku', toast: 'Saadet Hanım’ın kaşığı tabakta durdu.' }] },

    i1: { set: 'kafe', on: ['ezgi', 'bora'], lines: [
      [N, 'Saadet Hanım gülümsüyor: “Lavanta. Annemin dolabından. Her şeyimi onun dolabında saklarım; peçetelerimi de.” Kesenin ağzını sıkıyor ve gözlüğünü takıp çıkarıyor, takıp çıkarıyor.', 'koku_sor'],
      [N, 'Menemeni yiyorsun ve Saadet Hanım ikinizi izliyor. Deniz annesinin menemeninden ikinci tabağı alırken Saadet Hanım’ın gözleri bir an doluyor; sonra pencereye, bacaya dönüyor.', 'koku_sus'],
      [N, 'Saadet Hanım’ın kaşığı bir saniye duruyor, sonra karıştırmaya devam ediyor. “Adada çok zarf var. Otellerin hepsi çarşafları lavantayla yıkar.” Deniz annesine bakıyor; bir şey anlamıyor.', 'koku_zarf'],
      [N, 'Öğleden sonra sahil yolundaki kafedesin: mermer masalar, hasır sandalyeler, tezgâhın arkasında buhar çıkaran makine. Toprak’la karada ilk kahveyi burada içmiştin.'],
      [N, 'Toprak’ın oturduğu cam kenarındaki sandalye, fötrün bıraktığı izi taşır gibi boş. Garson o masaya kimseyi oturtmamış, bir rezerve kartı koymuş; kimin için olduğunu sormuyorsun.'],
      [N, 'Cam kenarında Ezgi, karşısında Bora. Bora takım giymiş ama bu sefer parka gitmiyor. Kravatı düzgün, elinde mimarın şirketinin logolu bir dosya.'],
      ['bora', 'Pazartesi başlıyorum. Mimarın şirketinde. Proje mühendisi. Maaş eskisinden az ama müdür halay çekmiyor. Ve martı yok. Ofis yedinci katta. Martılar yedinci kata çıkmaz.'],
      ['ezgi', 'Çıkar. Martılar her yere çıkar. Ama tebrikler. Gerçekten. Bu sefer takımın gerçek.'],
      [N, 'Ezgi’nin parmağında bir şey yok; peçete yüzük adada yağmurda erimişti, soluk bir iz kalmış. Bora o ize bakıyor. Ezgi görüyor, elini saklamıyor.'],
      [N, 'Bora’nın dosyasının yanında “Taksit 4” yazan bir zarf. Ezgi’ye uzatıyor, Ezgi gülerek açmadan çantasına koyuyor.', 'ezgi_affet'],
      ['ezgi', 'Annem töreni iptal etmiş. Dün gece. Aile grubuna yazmış: “Yüzük töreni yapılmayacaktır. Ben karışmam.” İki yüz on dört kişi bir gecede iptal edildi.'],
      ['ezgi', 'Ama ben iptal etmiyorum. Yüzükler bulundu. Salon tutuldu. Kaporası verildi. Bu benim törenim. Annem karışmıyorsa ben karışırım. Biri bu töreni kuracak.'],
      [N, 'Ezgi bunu söylerken masaya vuruyor ve fincanlar zıplıyor. Bora önce kendi fincanını, sonra Ezgi’ninkini tutuyor; bu, annesinin kırk yıllık masaya vuruşu ve Ezgi bunu fark etmiyor.'],
      ['bora', 'Annesi gibi oldu. Fark ettin mi? Üç gündür. Sabah çorba yapıyor. Benim kravatımı düzeltiyor. Dün akşam bir komşunun kızını mimarın stajyeriyle tanıştırdı.'],
      [N, 'Ezgi bakıyor, Bora bakıyor, garson da. Nişandaki börek garsonu bu kafede de çalışıyormuş. Bu şehirde garson martı kadar her yerde.'],
      ['ezgi', 'Bir ay önce seni bir organizatör sandılar, hatırlıyor musun? Nişanda. Sağdıç seni organizasyondan sanmıştı. Şimdi sana iş teklif ediyorum. Gerçek bir iş. Bu töreni kur.'],
      [N, 'Nişan sabahı organizatör olduğunu söylemiştin; yalandı. Garson başını sallıyor: “Siz organizasyondan değil miydiniz?” Bu sefer cevap belki evet.', 'organizator'],
      [N, 'Nişan sabahı Deniz’e dürüst olup organizatör değilim demiştin; Ezgi bunu bilmiyor, garson biliyor. Bir kahve getirirken fısıldıyor: “Bu sefer gerçekten olun.”', '!organizator'],
      [N, 'Ezgi’nin önünde kapağında bir martı çıkartması olan çizgili bir okul defteri var. Onu sana doğru itiyor; ilk sayfada “Yüzük Töreni. Plan” başlığı ve altı boş.'],
      [N, 'Defterin arka kapağının içine gazinonun kapora makbuzu sıkıştırılmış; teyzenin imzası ve düğünün ertesi günü tarihi. Teyzen bu töreni martı yüzükleri daha bırakmadan ayarlamış.']],
      ipucu: 'Teyzenin masasını bu sefer sen kurabilirsin. Ama bir masayı kurmak onu kimin elinden aldığını da belirler.',
      choices: [
        { t: 'Defteri al: “Kabul. Organizatör benim. Gerçekten.”', to: 'i1b', set: 'organizator_ol', guven: { nermin: +1 } },
        { t: '“Önce teyzemi ikna edeyim. Bu tören onun masası.”', to: 'i1b', set: 'teyze_ikna', guven: { nermin: +1, deniz: +1 } },
        { t: 'Defteri geri it: “Senin törenin Ezgi. Sen kur. Ben yardım ederim.”', to: 'i1b', set: 'ezgi_kendi', guven: { deniz: +1 } }] },

    i1b: { set: 'kafe', on: ['ezgi', 'bora'], lines: [
      [N, 'Defteri alıp ilk satıra “Masa planı” yazıyorsun. Ezgi ellerini çırpıyor, Bora bir kahve daha ısmarlıyor; garson kahveyi getirirken sana bir kartvizit uzatıyor: “Börek lazım olursa.”', 'organizator_ol'],
      [N, 'Ezgi bir an bozuluyor, sonra başını sallıyor: “Haklısın. Annemin masası. Ama annem şu an masasının başında değil; bir koltukta, televizyonun karşısında.”', 'teyze_ikna'],
      [N, 'Ezgi defterin boş sayfasına bakıyor. Sonra annesininkine benzeyen yuvarlak, süslü harflerle yazmaya başlıyor. Ezgi fark etmiyor. Sen ediyorsun.', 'ezgi_kendi'],
      [N, 'Kafenin kapısının çanı çalıyor ve içeri kısa saçları rüzgârda dağılmış, gözlüğü burnunun ucunda Melis giriyor. Yalnız değil; yanında beyaz önlüklü, ışıl ışıl dişli biri var: dişçi.'],
      [N, 'İkisi el ele. Melis seni görünce elini çekmiyor, dişçi de hâlâ kusursuz gülüşüyle gülümsüyor; masanıza geliyorlar.'],
      [N, 'Dişçinin önlüğünün cebinde bir diş fırçası, bir kartvizit destesi ve katlanmış küçük bir şehir haritası var. Melis ona vermiş olmalı; dişçi muayenehanesinin yerini bir yıldızla işaretlemiş.'],
      ['ezgi', 'Melis? Şükran Hanım’ın Melis’i? Deniz’le gemiye binecek olan Melis?'],
      [N, 'Melis gülüyor. Kulüpte dişçinin yanına oturmuş, dişçi gülüşünü on üzerinden on bir puanlamış. Melis bunu haritacı hesabıyla değerlendirmiş: imkânsız sayı, yani gerçek.'],
      [N, 'Melis gülüyor: “Mimar çok iyi adam. Ama bir köprüden sonra dişçiyle tanıştım. Mimar köprüyü çizdi, ben karşıya geçtim.”', 'plan_melis'],
      [N, 'Melis dişçinin, dişçi Melis’in elini tutuyor. Ezgi ikisine bakarken bir an annesine benziyor; bir şeyi deftere yazmak isteyen biri gibi.'],
      ['ezgi', 'Teyzen biliyor mu? Şükran Hanım. Bahis. Deniz ile sen. Yüzük töreninde el ele dans.'],
      [N, 'Dişçi bu soruyu duyunca Melis’in elini bir an bırakıp yeniden, bu sefer daha sıkı tutuyor; bir dişçinin bir dişi tutması gibi, kararlı ve nazik.'],
      [N, 'Melis’in yüzü bir an değişiyor ve gözlüğünü çıkarıp siliyor. “Teyzem bilmiyor” diyor, “teyzem kırk yıldır doğru masaya oturtur. Ben yanlış masaya oturdum; bunu ona nasıl söyleyeceğim?”'],
      ['bora', 'Kaynanamın yöntemi. Herkes yanlış masaya oturuyor ve herkes mutlu oluyor. Ben de yanlış masaya oturdum. Bir bayram yemeğinde. Ezgi’nin karşısına. Yanlış sandalyeydi. Üç sene teşekkür edemedim.'],
      [N, 'Adada bahsi kabul etmiştin ve şimdi Melis’in eli bir dişçinin elinde; bahsin öbür tarafı çöktü. Teyzen bunu duysa koltuğundan fırlardı.', 'bahis_kabul'],
      [N, 'Adada bahse karşı çıkmıştın ve bahis kimse bir şey yapmadan kendi kendine bozuluyor. Masalar bazen kendi kendine kurulur.', 'bahis_karsi'],
      [N, 'Melis, dişçi ve Ezgi sana bakıyor; Bora kahvesini karıştırmayı bırakıyor. Bu sırrı ilk duyan sensin; ne yapacaksın?']],
      ipucu: 'Melis’in sırrı iki çöpçatanın bahsini değiştirir. Bu sırrı kime taşırsan, o defter ona göre açılacak.',
      choices: [
        { t: '“Şükran Hanım’a birlikte söyleyelim. Bugün. Ben de gelirim.”', to: 'i1c', set: 'melis_sukran', guven: { nermin: +1 } },
        { t: '“Bu sizin sırrınız. Tören gününe kadar kimse bilmesin.”', to: 'i1c', set: 'melis_sir', guven: { toprak: +1 } },
        { t: 'Kalk, ikisine birer kahve ısmarla: “Bu bir kutlama.”', to: 'i1c', set: 'melis_kutla', guven: { deniz: +1 }, toast: 'Dişçi bütün dişleriyle gülümsedi.' }] },

    i1c: { set: 'kafe', on: ['hilmi'], lines: [
      [N, 'Melis derin bir nefes alıyor: “Birlikte.” Teyzesini arıyor. Şükran Hanım açıyor. Sessizlik, sonra telefondan kırk yıllık bir kahkaha.', 'melis_sukran'],
      [N, 'Melis telefonu kapatıp şaşkınlıkla anlatıyor: “Teyzem güldü. Dedi ki: Yanlış masa; Nermin’den öğrendin bunu. Kırk yıldır onun yöntemine karşıyım, kırk yıldır işe yarıyor.”', 'melis_sukran'],
      [N, 'Melis dişçinin elini sıkıyor: “Tören günü. Dans pistinde. Teyzem görecek; kırk yıllık bahis bir dansla bitecek.” Dişçi dans bilmiyor. Melis: “Ben de.” Mükemmel eşleşme.', 'melis_sir'],
      [N, 'Melis ile dişçi kahvelerini aynı anda kaldırıyor. Ezgi alkışlıyor, Bora da, yaşlı bir çift de ne olduğunu bilmeden. Garson ikram börek getiriyor.', 'melis_kutla'],
      [N, 'Kapının çanı: gri ceket, ütülü pantolon, beyaz bıyık. Bu sefer elinde evrak çantası değil, papatya, gelincik ve lavantadan bir kır buketi.'],
      [N, 'Hilmi Bey buketi diploma gibi iki eliyle tutuyor. Seni görünce kayıp eşyasını bulmuş gibi rahatlıyor. Melis ile dişçi ona yer açıyor.'],
      ['hilmi', 'Nermin Hanım telefonlarıma çıkmıyor. Dün akşamdan beri. O fotoğraftan beri. Kapısına gittim, açmadı. Kapıcı “Hanımefendi kimseyi kabul etmiyor” dedi. Kırk yılda ilk kez, dedi kapıcı.'],
      [N, 'Buketi masaya koyuyor; gelinciklerin yaprakları dökülmeye başlamış, bir gecedir elinde taşıdığı belli. Lavanta dalı ezilmiş; Hilmi Bey dalı düzeltmeye çalışıyor ve kırıyor.'],
      ['hilmi', 'O fotoğrafı ben çekmedim. Bunu bilmesini istiyorum. Kim çektiyse iyi çekmiş, ama ben değilim. Ben otuz dokuz yıl başkalarının fotoğraflarında kenarda durdum. Bir kere ortada çıktım. Bir kere.'],
      [N, 'Ezgi annesine kur yapan adama kaşlarını çatıp bakıyor, sonra çözülüyor. “Annemin tokasını siz mi buldunuz?” Hilmi Bey başını sallıyor. Ezgi gülümsüyor: “O toka babamdan kalma.”'],
      [N, 'Bora boğazını temizliyor: “Hilmi Bey, bizim nikâhımızı siz kıydınız; yüzüksüz. Tören yapacağız. Kaynanam iptal etti ama karım iptal etmedi. Siz de gelin.”'],
      [N, 'Hilmi Bey’in yüzünde bir şey kıpırdıyor. “Tören” diyor, “yüzük töreni. Yüzükleri ben takayım mı? Memur olarak değil, misafir olarak. Kanunen gerek yok ama...” Cümlesini bitirmiyor.'],
      [N, 'Masa 7 Kulübü’nün davetini kabul etmemiş, kapıya kadar gelip dönmüştü. Şimdi bir tören daveti var ve bu sefer kapıdan dönmeyeceği belli.', 'hilmi_davet'],
      [N, 'Ceketinin iç cebinden küçük, kırmızı kadife bir kutu çıkarıyor; bir yüzük kutusundan daha küçük, belki bir broş kutusu. Açmıyor; kutu masanın üstünde, buketin yanında duruyor.'],
      ['hilmi', 'Gelecek ay emekli oluyorum. Otuz dokuz yıl. Her gün birine aynı soruyu sordum. Kabul ediyor musunuz. Bir kere bile kendime sormadım. Emekli olunca sorabilirim belki. Tören gecesi.'],
      [N, 'Ezgi gözlerini kırpıştırıyor. Annesinin hayatında bir adam, babasının fotoğrafının önünde bir kuğu. Ne demek olduğunu bir saniyede anlıyor.'],
      ['ezgi', 'Annem kırk yıl herkesin masasını kurdu. Benimkini de. Babam gittiğinden beri kendi masasında tek tabak var. Ben bunu hiç görmedim. Şimdi görüyorum.'],
      [N, 'Ezgi’nin ağzı açık, Bora kahvesini döküyor, Melis dişçinin elini sıkıyor, garson tepsiyi bırakıyor. Annesine bir nikâh memurunun soru soracağını duyan bir kız.'],
      [N, 'Hilmi Bey kutuyu sana itiyor. “Siz yeğenisiniz. Bunu sormalı mıyım? Ne zaman, nasıl? Otuz dokuz yıl kitaptan okudum; bu kitapta yok.”']],
      ipucu: 'Teyzene bir soru sorulacak. Ne zaman, nasıl sorulacağına sen karar verirsen, teyzenin masasını ilk kez sen kurmuş olacaksın.',
      choices: [
        { t: '“Tören gecesi sorun. Mikrofonsuz. Yalnızca siz ve o.”', to: 'i2', set: 'hilmi_toren', guven: { nermin: +1 } },
        { t: '“Önce bir kahve. Sonra bir yemek. Sonra sorarsınız. Teyzem acele sevmez.”', to: 'i2', set: 'hilmi_yavas', guven: { deniz: +1 } },
        { t: 'Kutuyu ona geri it: “Bunu bana değil, ona sorun. Bu akşam. Kapısını çalın, açmazsa bekleyin.”', to: 'i2', set: 'hilmi_simdi', toast: 'Hilmi Bey kutuyu cebine koydu. Eli titremedi.' }] },

    i2: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Hilmi Bey kelimeyi tadına bakar gibi söylüyor: “Tören gecesi. Mikrofonsuz.” Buketi alıp kapıda dönüyor: “Bir ay sonra emekliyim. Bir gece beklerim.”', 'hilmi_toren'],
      [N, 'Hilmi Bey bıyığının altından, ilk kez sesli gülüyor: “Kahve, yemek, soru. Bir nikâh protokolü gibi. Anladım.” Buketi sana bırakıyor: “Bunu ona siz verin. Kahvenin daveti.”', 'hilmi_yavas'],
      [N, 'Hilmi Bey kutuyu cebine koyup kalkıyor. Kapıda gözlüğünü düzeltiyor: “Açmazsa beklerim. Otuz dokuz yıl kapıda bekleyen çiftleri izledim. Bir kere de ben bekleyeyim.”', 'hilmi_simdi'],
      [N, 'Akşam sekiz buçukta sahil yolunda lambalar yanıyor; her biri suyun üstüne titreyen sarı bir çizgi bırakıyor. Balıkçılar oltalarını korkuluğa yaslamış, bir simitçi son simitlerini satıyor.'],
      [N, 'Simitçiden iki simit alıyorsun; martı için mi, alışkanlıktan mı? Yarısını cebine koyuyorsun. Nişandan beri cebinde hep yarım simit var.'],
      [N, 'Teyzenin apartmanının kapısı açılıyor ve teyzen çıkıyor: topuzu, ruju, rugan çantası yerinde. Bir haftadır ilk kez Nermin Teyze gibi görünüyor; yalnızca yürüyüşü bir milim yavaş.'],
      [N, 'Fiyonklu defteri dün gece sana vermişti ve şu an senin çantanda. Teyzen çantana bakıp bir şey söylemiyor, ama yürürken elini bir an senin çantanın üstüne koyuyor.', 'defter_al'],
      [N, 'Defteri kucağına geri koymuştun. Teyzenin rugan çantasının ağzından kırmızı kurdelenin ucu sarkıyor; fiyonklu defter yanında, kapalı ama yanında.', 'defter_geri'],
      [N, 'Fiyonkun ucunu birlikte tutmuştunuz; kurdele çözülmemiş, ama gevşemişti. Teyzenin çantasının ağzından gevşek bir fiyonk görünüyor.', 'defter_ac2'],
      ['nermin', 'Yalnız gelin dedi. Yalnız gideceğim. Ben her yere yalnız gittim yavrum. Kırk yıl. Bir tek nişanda yalnız değildim. Yanımda bir mikrofon vardı.'],
      [N, 'Teyzen bir lambanın altında aynasını çıkarıp topuzuna bakıyor. Sonra aynayı kapatıyor, topuzuna dokunmuyor. Kırk yılda ilk kez topuzunu olduğu gibi bırakıyor.'],
      [N, 'Gazino sahil yolunun ucunda, ışıkları sönük; bekçinin kulübesinde bir lamba yanıyor. Gazinonun altına inen taş merdivenin sonunda iskele ve iskelenin ucunda tek bir lamba var.'],
      [N, 'Bekçi kulübesinden başını uzatıyor ve teyzeni görünce terliklerini sürüye sürüye çıkıyor: “Nermin Hanım, iskeleyi açtım. Biri istedi, sizin için. Adını söylemedi; kibar bir sesti.”'],
      [N, 'Teyzen merdivenin başında duruyor; saat dokuza on var. Bir martı gazinonun çatısından havalanıp suyun üstünde bir tur atıyor; teyzen martıyı izliyor, sonra sana dönüyor.'],
      ['nermin', 'Ne yapacaksın? Benimle mi geleceksin, arkamdan mı, yoksa evine mi döneceksin? Söyle. Ben karışmam. Bu sefer gerçekten karışmam.']],
      ipucu: 'Teyzen yalnız gitmek istiyor. Yanında olmak, arkasında olmak ya da ona güvenmek; hepsi bir sevgi biçimi. Ama yalnızca biri bu buluşmayı duyacak.',
      choices: [
        { t: 'Koluna gir: “Yalnız gelin dedi. Yalnız sayılırız. İkimiz bir kişiyiz.”', to: 'i2b', set: 'teyze_yanina', guven: { nermin: -1 } },
        { t: '“Git teyze.” De. Sonra merdivenin başında, gölgede kal.', to: 'i2b', set: 'teyze_arkasindan', guven: { nermin: +1 } },
        { t: 'Yanağını öp, geri dön: “Sana güveniyorum. Evde bekliyorum.”', to: 'i2b', set: 'teyze_yalniz', guven: { nermin: +2 } }] },

    i2b: { set: 'sokak', mood: 'gece', on: ['sukran'], lines: [
      [N, 'Koluna giriyorsun. Teyzen çekmiyor ama ilk basamakta duruyor. “Yavrum. Kırk yıl önce biri koluma böyle girseydi Masa 12’ye oturamazdım. Bırak beni.” Kolunu yavaşça çekiyor.', 'teyze_yanina'],
      [N, 'Teyzen sana bakıp başını sallıyor ve her basamakta bir topuk sesi bırakarak merdivenleri iniyor. Sen merdivenin başında, bir sütunun gölgesinde kalıyorsun; iskele aşağıda, tek lambanın halkasında.', 'teyze_arkasindan'],
      [N, 'Teyzen bir basamakta topuklularını çıkarıp tahtalar ses etmesin diye çıplak ayakla iniyor. Nermin Teyze kimseye duyurmadan bir yere gidiyor. Kırk yılda ilk kez.', 'teyze_arkasindan'],
      [N, 'Yanağını öpüyorsun, teyzen bir an gözünü kapatıp iniyor. Sen sahil yoluna dönüyorsun ama yirmi adım sonra duruyorsun; terasın korkuluğundan iskele görünüyor.', 'teyze_yalniz'],
      [N, 'Teyzen merdivenleri inmeden önce sahil yolunun öbür ucunda bir şey kıpırdıyor: açık yeşil, dantel kenarlı, kapalı, bir baston gibi taşınan bir şemsiye. Gece, yağmur yok.'],
      [N, 'Şükran Hanım, gazinonun iskelesini tam karşıdan gören bir bankta oturuyor. Boynunda ucunda gözlük sallanan inci bir zincir, kucağında kapalı, yeşil bir defter.'],
      [N, 'Teyzen onu görmüyor, gözleri merdivende; sen görüyorsun, Şükran Hanım da seni görüyor. Bir parmağını dudaklarına götürüyor; teyzenin kırk yıllık rakibi, teyzenin kırk yıllık hareketini yapıyor.'],
      [N, 'Geri geri çekilip bankın yanına geliyorsun, Şükran Hanım yer açıyor. Kırk yıllık bir rakibin yanında oturmak iskelede oturmak gibi; tahtalar gıcırdar.'],
      ['sukran', 'Ben de davetliyim sanma. Kimse beni davet etmedi. Ama kırk yıldır Nermin’in hayatının önemli gecelerini buradan izledim. Bir bankın üstünden. Nişanını, düğününü, kocasının cenazesini.'],
      ['sukran', 'Bu gece de önemli bir gece. Bu gece Nermin bir şeyi öğrenecek. Ben kırk yıldır biliyorum. Hiç söylemedim. Bahis gibi bir şey bu. Kim önce söylerse kaybeder.'],
      [N, 'Melis’in sırrını biliyor mu? Bilmiyorsa bile yüzünde bilen birinin sakinliği var; kafede Melis’in telefonuna gülen o kahkaha belki bu bankta atılmıştı.', 'melis_sukran'],
      [N, 'Şükran Hanım’ın yüzünde bir çöpçatanın sabrı var. Melis’in elinin bir dişçinin elinde olduğunu henüz bilmiyor; bunu bu bankta yalnızca sen biliyorsun.', 'melis_sir'],
      [N, 'Cebindeki börek parçasının kokusunu Şükran Hanım alıyor. “Kutlama mı vardı?” Gözleri kısılıyor. Bir çöpçatanın burnu martınınki kadar iyidir.', 'melis_kutla'],
      [N, 'İnci zincir lambanın ışığında parlamıyor; inci ışığı yutar. Gözlüğün camında o ince çizik var. Ama gözlük boynunda, telefon çantasında; bu gece kimseyi çekmeyecek.'],
      [N, 'Aşağıda teyzen merdivenleri iniyor ve bankın üstünden her basamak görünüyor. Şükran Hanım dikleşip defterini kucağında iki eliyle tutuyor; sen ne yapacaksın?']],
      ipucu: 'Teyzenin rakibi teyzenin en önemli gecesinde burada. Onu göndermek, yanında tutmak ya da onunla birlikte izlemek; her biri bu iki kadının kırk yılına başka bir sayfa ekler.',
      choices: [
        { t: '“Şükran Hanım, bu gece onun gecesi. Gidin lütfen.”', to: 'i3', set: 'sukran_gonder', guven: { nermin: +1 } },
        { t: 'Bankta kal. Şükran Hanım’la birlikte izle.', to: 'i3', set: 'sukran_izle', guven: { toprak: +1 } },
        { t: '“Siz biliyorsunuz. Neden kırk yıl sustunuz?”', to: 'i3', set: 'sukran_neden', toast: 'Şükran Hanım defterini açtı. İlk sayfayı gösterdi.' }] },

    i3: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Şükran Hanım kalkıp şemsiyesini alıyor. “Haklısın. Ama kırk yıldır ilk kez biri beni gönderiyor. Teyzen bunu hiç yapamadı.” Yokuşa yürüyor, bir kez dönüp iskeleye bakıyor.', 'sukran_gonder'],
      [N, 'Bankta kalıyorsun. Şükran Hanım bir şey söylemeden defterini açıp boş bir sayfaya bugünün tarihini yazıyor; altına bir şey yazmıyor, kalemi tıpkı senin gibi sayfanın üstünde bekliyor.', 'sukran_izle'],
      [N, 'Şükran Hanım defterinin ilk sayfasını açıyor: altında soluk bir fotoğraf. Bir düğünde iki genç kız; biri gür topuzlu, öbürünün elinde fotoğraf makinesi. “Kuzenimdi. Masa 12’nin kızı.” Kapatıyor.', 'sukran_neden'],
      [N, 'İskelenin eski tahtaları lambanın ışığında, suyun üstünde yağ gibi bir parıltı var. İskelenin ucundaki banka teyzen oturuyor, çantasını kucağına alıyor ve bekliyor.'],
      [N, 'Saat dokuz; uzaktan bir vapurun düdüğü geliyor. Dokuzu iki geçe teyzen saatine bakıyor; dokuzu beş geçe topuzunu düzeltiyor.'],
      [N, 'İskelenin altında su tahtalara saat gibi vuruyor. Bir balık sıçrıyor, teyzen irkiliyor, sonra kendine gülüyor.'],
      [N, 'İskelenin öbür ucunda, başka bir merdivende bir siluet beliriyor: kısa boylu, dar omuzlu, bir eli göğsünde bir şey tutuyor. Lambanın ışığına girmiyor.'],
      [N, 'Yüzü görünmüyor; lambanın ışığı ancak ayaklarına kadar uzanıyor, gerisi karanlık. Siluet bir an durup iskelenin tahtalarına basıyor ve tahtalar gıcırdıyor; teyzen kalkmıyor.'],
      [N, 'Siluet bankın öbür ucuna, teyzenle arasında bir çanta boşluk bırakıp oturuyor. Teyzen uzun uzun bakıp başını eğiyor; selam gibi, ya da yenilgi gibi.'],
      [N, 'Bir süre ikisi de konuşmuyor ve iskelenin lambası aralarındaki boşluğu, o çanta mesafesini aydınlatıyor. Su tahtalara vuruyor; bir martı iskelenin babasına konup ikisine bakıyor.'],
      [N, 'Rüzgâr sana kelimeler getiriyor ama cümleler getirmiyor. Teyzenin sesi: “...sen mi?” Bir sessizlik, öbür ses, alçak ve yumuşak: “...kırk yıl...” Bir martı bağırıyor ve kelimeler dağılıyor.'],
      [N, 'Siluet göğsündeki beyaz, katlanmış şeyi teyzene uzatıyor. Teyzen alıp lambanın ışığına tutuyor; bir kuğu mu, bir zarf mı, buradan seçilmiyor.'],
      [N, 'Teyzenin omuzları sarsılıyor; ağlıyor mu, gülüyor mu? Siluet elini teyzenin elinin üstüne koyuyor. Işığa bir an ince, yaşlı bir bilek giriyor; üstünde bir zincirin ucu sallanıyor.'],
      [N, 'Merdiven on beş basamak ve tahtalar gıcırdar. Ama yaklaşırsan yüzü görebilirsin; ya da teyzen seni görür. Ne yapacaksın?']],
      ipucu: 'Bu buluşma teyzene ait. Yaklaşırsan bir şey duyarsın; ama teyzen de seni duyar. Beklersen yalnızca onun anlatacağı kadarını bilirsin.',
      choices: [
        { t: 'Merdivenleri sessizce in, tahtaların başına kadar yaklaş', to: 'i4', set: 'yaklas_dinle', guven: { nermin: -1 } },
        { t: 'Olduğun yerde kal. Bekle.', to: 'i4', set: 'uzak_bekle', guven: { nermin: +1 } },
        { t: 'Arkanı dön. Sahil yoluna çık. Bu teyzenin masası.', to: 'i4', set: 'geri_don', guven: { nermin: +1, deniz: +1 } }] },

    i4: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Merdiveni iniyorsun. Son basamakta bir tahta gıcırdıyor. Siluet hemen kalkıp karanlığa, öbür merdivene yürüyor. Acele etmeden.', 'yaklas_dinle'],
      [N, 'Bankta siluetin kalktığı yerde bir peçete kalmış: boynu henüz kalkmamış, yarım bir kuğu. Teyzen alıp çantasına koyuyor, sana dönüyor. Ne kızgın, ne kırgın.', 'yaklas_dinle'],
      [N, 'Olduğun yerde kalıyorsun. Saat ona kadar iki kadın bankta, bazen konuşmadan oturuyor. Sonra siluet gidiyor. Teyzen merdivenleri çıkıp seni sütunun gölgesinde buluyor.', 'uzak_bekle'],
      [N, 'Sahil yolunda bir bankta bekliyorsun. Bir saat sonra teyzen gelip yanına oturuyor, konuşmuyor. Sonra başını omzuna koyuyor. Nermin Teyze ilk kez başını birinin omzuna koyuyor.', 'geri_don'],
      [N, 'Teyzenin elinde katlanmış bir kâğıt var; bir mektup değil, bir fotoğrafın arkası. Fotoğrafı göstermiyor, arkasını gösteriyor; tek satır: “Kırk yıl önce de ben çektim.”'],
      [N, 'Teyzen fotoğrafı göğsüne bastırıyor. Kenarından eski, siyah beyaz bir köşe görünüyor: bir masanın kenarı, bir peçete.'],
      ['nermin', 'Biliyorum artık. Kim olduğunu. Neden yaptığını. Kırk yıldır neden yaptığını.'],
      [N, 'Kırk yıl. Teyzen bunu iki kez söylüyor. Kırk yıl önce bir düğünde biri bir fotoğraf çekmiş; teyzen kimin çektiğini sormadan yıllarca defterinde taşımış.'],
      [N, 'Defterin kenarındaki fotoğraf: gür topuzlu genç bir Nermin, Masa 12. Arkasında “Yanlış masa. Doğru adam” yazıyor; bu fotoğrafı kim çekmişti? Kimse sormamıştı.', 'defter'],
      [N, 'Teyzen bunu söylerken sesi değişiyor. Bir sırrın ağırlığı değil bu, bir sırrın hafifliği; yıllardır taşıdığı bir şeyi biri elinden alıvermiş gibi.'],
      ['nermin', 'Ama söylemeyeceğim. Söz verdim. Tören günü kendisi söyleyecek. Herkesin önünde. Mikrofonla. Benim mikrofonumla. Bunu istedi. Ben de verdim.'],
      [N, 'Tören günü. Teyzen töreni iptal etmişti, ama bunu söylerken sesinde iptal edilmiş hiçbir şey yok.'],
      ['nermin', 'Tören var. Aile grubuna yazacağım. Yüzük töreni yapılacaktır. İptal iptal edilmiştir. Ben karışırım. Kırk yıl karıştım, kırk yıl daha karışırım.'],
      [N, 'Ezgi’ye töreni sen kuracağını söylemiştin ve teyzen bunu duymuş; Ezgi ona yazmış olmalı. “Organizatör” diyor sana gülerek, “masa planı sende. Ama ilk masayı ben kurarım.”', 'organizator_ol'],
      [N, 'Ezgi’ye önce teyzeni ikna edeceğini söylemiştin ve teyzen bunu bilmiyor. Ama ikna olmuş; bir bankta, bir iskelede, bir siluetin elinden.', 'teyze_ikna'],
      [N, 'Ezgi’ye töreni kendisinin kurmasını söylemiştin. Teyzen telefonunda Ezgi’den gelen bir fotoğrafa bakıyor: çizgili bir defter, yuvarlak süslü harfler. Teyzen kendi el yazısını kızının elinde görüyor.', 'ezgi_kendi'],
      [N, 'Aklında deliller: üst güverte, köşedeki çizgi, çatıdaki kuğu, durağın camındaki zincir, zarfın kokusu. Hepsi bir yeri gösteriyor. Ya da iki yeri.'],
      [N, 'Teyzen sana bakıyor. “Sen tahmin et istersen” diyor, “dedektifsin ya. Ben söylemem; ama sen bilirsen benim sözüm bozulmaz.” Gözleri parlıyor; ne diyeceksin?']],
      ipucu: 'Teyzen bir söz verdi. Ona saygı duymak, zorlamak ya da tahminini fısıldamak; her biri tören gecesine başka bir sahne hazırlar.',
      choices: [
        { t: '“Sözünü tut teyze. Tören gecesini bekleyeceğim.”', to: 'i5', set: 'soz_saygi', guven: { nermin: +1 } },
        { t: '“Söyle teyze. Bir isim. Kimseye söylemem.”', to: 'i5', set: 'soz_zorla', guven: { nermin: -1 }, toast: 'Nermin Teyze dudaklarını birbirine bastırdı.' },
        { t: 'Teyzenin kulağına bir isim fısılda', to: 'i5', set: 'soz_tahmin', guven: { nermin: +1 }, toast: 'Nermin Teyze ne evet dedi ne hayır. Gülümsedi.' }] },

    i5: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Teyzen başını sallayıp elini elinin üstüne koyuyor. “Kırk yıldır kimse sözümü tutmama izin vermedi” diyor, “hep söyle dediler, hep söyledim. Bir kere de susayım.”', 'soz_saygi'],
      [N, 'Teyzen dudaklarını bastırıyor. “Söz sözdür yavrum. Senin peçetende bile öyle yazıyordu; bir martı bile bozamadı.” Kalkarken elini omzunda bir an tutuyor.', 'soz_zorla'],
      [N, 'Teyzenin kulağına bir isim fısıldıyorsun. Kıpırdamıyor; ne evet ne hayır. Sonra kırk yılın en ince gülümsemesi: “Dedektif.” Başka bir şey demiyor.', 'soz_tahmin'],
      [N, 'Teyzeni evine bırakıyorsun; gece yarısına bir saat var. Sahil yolu ıssız, balıkçılar ve simitçi gitmiş; yalnızca lambalar ve bir bankta oturan bir adam kalmış.'],
      [N, 'Teyzen apartmanının kapısında el sallayıp giriyor. Üçüncü katta bir ışık, sonra bir tane daha yanıyor. Bir haftadır sönük olan avize.'],
      [N, 'Bankta oturan Deniz; gri kazak, elinde ne dürbün ne başka bir şey, elleri boş. Seni görünce kalkıyor; bekliyormuş, kaç saattir, sormuyorsun.'],
      [N, 'Bankta biri boş, biri soğumuş iki bardak çay. Deniz soğumuşu sana uzatıyor: “Soğuk çay da çaydır. Haritada sıcaklık yazmaz.”'],
      ['deniz', 'Annem dokuzda bir yere gitti. Kime gittiğini söylemedi. Ömrümde annemin akşam dokuzda bir yere gittiğini hiç görmedim. Çantasını aldı. Bir de kuğu katlamadan çıktı. Hiç kuğusuz çıkmaz.'],
      [N, 'Deniz bunu söylerken sana değil denize bakıyor; bir haritacının, haritasında bir boşluk gördüğündeki yüzüyle. Bir şey bilmiyor, ama bir şey seziyor.'],
      [N, 'Sözleşmeyi imzalamış mı? Göğüs cebinde katlanmış, antetli bir kâğıt görüyorsun; Deniz cebine dokunuyor. “Saat beşte imzaladım” diyor, “bir yıl.” Sesi düz; gözleri değil.', 'imza_git'],
      [N, 'Çekmecede bir kâğıt duruyor; sen biliyorsun. Deniz saat beşte kaptanı arayıp “Bir başkasını bulun” demiş, kaptan gülüp “Bunu bekliyordum” demiş; Deniz bunu anlatırken kulakları kızarıyor.', 'imza_kal'],
      [N, 'Deniz kaptanın verdiği bir aya sığanları parmaklarıyla sayıyor: bir tören, bir sergi, bir martı, bir madde. “Bir ayda çok şey sığar. Mesela sahte bir sevgili gerçek olur.”', 'imza_sart'],
      [N, 'Gazinoya doğru yürümeye başlıyorsunuz ve lambalar birer birer geçiyor. Her lambanın altında gölgeleriniz kısalıp uzuyor; bir an yan yana, bir an iç içe.'],
      [N, 'Deniz yürürken lambaları sayıyor; on iki, on üç, on dört, sonra saymayı bırakıyor. “Haritasız yürüyorum” diyor, “adada öğrendim; bir yokuşta, biriyle.” Kimle olduğunu söylemiyor; gerek yok.'],
      [N, 'Gazinonun önünde Deniz durup başını çatıya, bacaya kaldırıyor; ay bacanın arkasında. Ay ışığında bacanın ağzında beyaz bir şey rüzgârla, bir bayrak gibi kıpırdıyor.'],
      ['deniz', 'Peçete. Bu bir peçete. Haritaya koyabilirim artık. Emin oldum.'],
      [N, 'Deniz bacaya bakarken başını hafifçe, bir martının başını eğişi gibi yana eğiyor. Bir aydır martılarla uğraşan adam onlara benzemeye başlamış; bunu ona söylemiyor, gülümsüyorsun.'],
      ['deniz', 'Bir yıl gemide kalırsam bu bacayı bir yıl görmem. Bir yıl sonra döndüğümde yuva burada olur mu? Martılar her yıl aynı yuvaya döner. İnsanlar dönmez. Bunu bir kitapta okumuştum.'],
      [N, 'Sesi titriyor. Madde 4 yuvada; martı onu pazarlık payı gibi saklamış. Deniz’in eli bir an seninkine doğru kalkıp havada kalıyor.'],
      [N, 'Cebindeki yarım simidi hatırlıyorsun; martılar pazarlığa açıktır. Simit cebinde, peçete yuvada, yüzükler bir çekmecede ya da bir cepte; tören gecesi bütün bunlar aynı yerde olacak.'],
      [N, 'Sahil yolunda kimse yok. Açık bir pencereden eski bir şarkı, nişandaki şarkı geliyor; Deniz’in eli havada. Ne yapacaksın?']],
      ipucu: 'Gece, sahil yolu, bir şarkı. Bir el havada. Ne yaparsan, tören gecesine bir adım daha taşınacak.',
      choices: [
        { t: 'Elini tut', to: 'i6', set: 'el_tut', guven: { deniz: +1 } },
        { t: 'Elini tut ve onu bir kez döndür: “Cezai şartın taksidi.”', to: 'i6', set: 'sokak_dans', guven: { deniz: +2 } },
        { t: 'Elini tutmadan yanında dur. Omzun omzuna.', to: 'i6', set: 'yan_yana', guven: { toprak: +1 } }] },

    i6: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Elini tutuyorsun. Önce soğuk, sonra ılık. İkiniz de bacaya bakıyorsunuz; kimse kimseye bakmıyor, böylesi daha kolay.', 'el_tut'],
      [N, 'Elini tutup onu bir kez döndürüyorsun. Deniz sendeliyor, burnundan gülüyor, bir kez de kendisi dönüyor. Lambanın altında iki kişi beceriksizce dans ediyor. Balıkçılar gitmiş, şanslısınız.', 'sokak_dans'],
      [N, 'Elini tutmuyorsun, yanında omzun omzuna duruyorsun. Deniz elini indiriyor ama kızmıyor; yalnızca omzunu bir milim daha yaklaştırıyor. Bir haritacının sınırı bir milim kaydırması.', 'yan_yana'],
      [N, 'Telefonun titriyor; Toprak’tan bir mesaj, saat on biri geçiyor.'],
      [N, '“Galerici aradı. Otoportre olmadan sergi yok. Açılış törenden bir gece önce, değişmedi. Kemeraltı’nın ev sahibi de aradı. Cevap tören sabahı. İzmir’de, yüz yüze. Uçağım tören sabahı yedide.”'],
      [N, 'Bir mesaj daha: “Törene gelemeyeceğim. Ya da gelirsem İzmir’e gidemeyeceğim. Bunu sana sormak istemiyorum. Ama başka kime sorayım?”'],
      [N, 'Mesajın altında üç nokta beliriyor, kayboluyor, yine beliriyor. Sonunda tek kelime: “Henüz.” Bu şehirde artık herkes bu kelimeyi kullanıyor.'],
      [N, 'Karanlık odada deklanşöre sen basmıştın; o kare banyo edilmiş mi? Toprak bir şey yazmıyor, mesajın altına yalnızca bir fotoğraf iliştirmiş: boş duvar, hâlâ boş.', 'deklansor_sen'],
      [N, 'Karanlık odada on saniye birlikte durmuştunuz ve mesajın altında o kare var: kırmızı ışıkta, karanlık, ama iki siluet seçiliyor; elleri birbirine değen iki siluet.', 'kadraja_gir'],
      [N, 'Mesajın altında bir fotoğraf: aralık bir kapı, önünde merdivenin dibinde oturan biri; sen. Toprak seni sen fark etmeden çekmiş.', 'karanlikta_kal'],
      [N, 'Kafede o kahveye buluşma demiştin ve Toprak bunu hatırlıyor olmalı; mesajın sonunda bir satır daha var: “Buluşmanın üçüncü bölümü İzmir’de olabilir mi?”', 'kahve_gercek'],
      [N, 'Deniz telefonuna bakmıyor, ama yüzüne vuran mavi ışığı görüyor. Bir şey sormuyor; elini göğüs cebine koyup orada ne varsa onu tutuyor.'],
      ['deniz', 'Toprak mı? Bir şey mi oldu? Söylemek zorunda değilsin. Bir haritacı her yolu bilmek zorunda değil. Bazı yollar başkalarının.'],
      [N, 'Yukarıda, gazinonun çatısında bacanın ağzındaki beyaz şey rüzgârda bir kez daha kıpırdıyor. Sonra karanlığın içinden gri bir kanat çıkıyor; martı yuvasına dönüyor.'],
      [N, 'Bekçinin ışığı sönüyor. Bir lambanın altındaki bankta katlanmış küçük beyaz bir şey var; üstüne taş konmuş.'],
      [N, 'Deniz alıyor: bir kuğu, ve taşın altında gazeteden kesilmiş harflerle bir kâğıt: “Tören gecesi her şey yerine oturur.” Deniz gülüyor: “Annem bunu yapmaz. Annem gazete okumaz.”'],
      [N, 'Martı bacanın kenarına konup peçeteyi gagasıyla düzeltiyor ve yuvanın içine itiyor. Sonra başını çevirip aşağıya, sahil yoluna, ikinize bakıyor.'],
      [N, 'Tören sabahı yedide bir uçak, tören gecesi bir martı, bir peçetenin içinde bir madde ve bir iskelede birinin kırk yıllık sırrı. Hangisi önce?']],
      gelecek: 'Gelecek bölüm: Boş Çerçeve. Törenden bir gece önce, Toprak’ın sergisi açılıyor. Boş duvar hâlâ boş, bir uçak bileti cepte, bir defter kurdelesinden kurtulmak üzere.' }
  }
};
