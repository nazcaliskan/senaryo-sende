import { N } from '../_ortak.js';

// Oturma Planı · Sezon uzatması · Bölüm 8: "Martının Yuvası"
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
      [N, 'Deniz’in evinde duvar yok; duvarların olması gereken her yerde harita var. Şehir, Boğaz, adalar, Ege ve bir köşede Kemeraltı’nın bir kopyası; raptiyeler, ipler, kurşun kalem izleri. Bir haritacının evi, kendi kendine bir atlas.'],
      [N, 'Mutfak masasının üstünde tek bir beyaz, resmi, antetli kâğıt duruyor; antette bir geminin çizimi ve bir ad var: Pusula. Altında boş bir imza yeri ve kâğıdın kenarında bir haftalık bekleyişin izini taşıyan bir kahve lekesi.'],
      [N, 'Deniz gri kazağı, yeşil çorabı ve kulağının arkasındaki kalemiyle kâğıdın karşısında oturuyor. Gözleri kâğıtta değil, pencerede; pencereden sahil yolu ve uzakta bir çatının üstünde eğri bir baca görünüyor.'],
      [N, 'Masanın öbür ucunda bir lastikle bağlanmış kırk peçete var; Deniz onları atmamış. Haritacılar eski haritaları, yanlış da olsalar, atmaz; bir gün birinin yanlış yere gittiğini anlamak için lazım olurlar.'],
      [N, 'Ocağın üstündeki cezvede kahve taşmış, kurumuş ve ocağın üstünde kahverengi bir ada bırakmış. Deniz ona bakıp “Haritada yok” diyor ama gülmüyor; bu sabah kendi şakalarına bile gülmüyor.'],
      ['deniz', 'Bu evi bu pencere için tuttum. Üç yıl önce. Gazinonun çatısını görmek için değil, Boğaz’ı görmek için. Şimdi bacadan başka bir şey görmüyorum.'],
      [N, 'Pencerenin pervazında bir dürbün, yanında kareli defter duruyor. Defterin son sayfasında dün gecenin tarihi ve tek bir not var: “Yuvaya döndü. 23.40. Gagasında bir şey vardı. Beyaz?”'],
      [N, 'Önceki sayfalarda başka notlar da var: “Pazartesi. Gelmedi.” “Salı. Gelmedi. Kapıcı polisi aradı.” “Çarşamba. Gelmedi. Polis kahve ısmarladı.” Bir haftalık bir bekleyişin, ve bir mahallenin sabrının günlüğü.'],
      ['deniz', 'Dün gece martı yuvaya döndü. Gagasında beyaz bir şey. Bir peçete olabilir. Bir poşet olabilir. Bir simit olabilir. Haritacılar emin olmadıkları şeyi haritaya koymaz.'],
      [N, 'Kaptan bugün saat beşe kadar süre vermiş; kâğıdın üstüne yapıştırılmış notta “Saat 17.00. Bir yıl. Ege. İmza ya da isim” yazıyor. Kaptanın el yazısı Deniz’inkine benziyor; dümdüz, sınırlarının içinde.'],
      [N, 'Kaptanın notunun altına Melis de yeşil mürekkeple bir şey eklemiş: “Gelirsen kıyıları ikiye bölüşürüz. Gelmezsen hepsi benim.” Altında bir gülen yüz çizimi; haritacıların da şakası varmış.'],
      [N, 'Deniz bu notu üç kez okumuş olmalı; kâğıdın o köşesi parmak izleriyle grileşmiş.'],
      [N, 'Adada ona git demiştin. Deniz kâğıdı sana doğru itiyor: “Gitmemi isteyen tek kişi. Bu yüzden önce sana göstermek istedim.”', 'gemi_git'],
      [N, 'Adada ona gitme demiştin. Deniz kâğıdı ters çevirip duruyor: “Gitme demiştin. O kelime bir haftadır kulağımda; ama bir haftadır o kelimenin arkasında ne olduğunu sormadım.”', 'gemi_kal'],
      [N, 'Adada iki kurdele bağlamıştınız ve bu konuşma törene kalmıştı. Deniz bileğindeki kurdeleye bakıyor: “Tören iptal oldu. Konuşma da mı iptal?”', 'gemi_sus'],
      [N, 'Göğüs cebinde senin yazdığın, katlı bir peçete var ve Deniz onu bir haftadır açmadı. Bunu biliyorsun, çünkü katlama izleri tam senin katladığın gibi, hiç bozulmamış.', 'taslak_sen'],
      [N, 'Mutfak masasında kırk taslağın yanında kırk birinci bir peçete duruyor; birlikte yazdığınız cümle: “İlk bozan ben olayım.” Altına Deniz bir soru işareti eklemiş.', 'taslak_birlikte'],
      [N, 'Boş peçete hâlâ senin cebinde ve Deniz bunu biliyor. Gözleri bir an cebine kayıyor, sonra kâğıda dönüyor.', 'taslak_bekle'],
      ['deniz', 'Saat on bir. Altı saat var. Bir yıl boyunca bir gemide, Ege’nin bütün kıyılarını çizeceğim. Yedi yaşımdan beri istediğim şey. Neden imzalayamıyorum?'],
      [N, 'Duvardaki haritalardan birinin üstüne sararmış, kenarı yırtık eski bir vapur bileti iğnelenmiş: Kabataş, Büyükada, tarihi otuz yıl önce. Yedi yaşında bir çocuğun kaybettiği bilet olamaz; ama o bilet.'],
      ['deniz', 'Annem bulmuş. Yıllar sonra, eski bir çantanın astarında. Bana vermedi. Duvara kendisi iğneledi. Bir gün ada haritası yaptığımda yanına koyayım diye.'],
      [N, 'Kalemi kulağının arkasından alıp masaya koyuyor ve kalemin ucu bir pusula iğnesi gibi kâğıdın imza yerine bakıyor. Ne diyeceksin?']],
      ipucu: 'Bu imza bir yıl sürer. Ne dersen de, Deniz onu kendi eliyle atacak ya da atmayacak; ama senin cümlenle.',
      choices: [
        { t: '“İmzala. Ben buradayım. Bir yıl bir harita kadar kısa.”', to: 'i0b', set: 'imza_git', guven: { toprak: +1 } },
        { t: '“İmzalama. Seni bu masada istiyorum.”', to: 'i0b', set: 'imza_kal', guven: { deniz: +2 }, toast: 'Deniz kalemi kulağının arkasına geri koydu.' },
        { t: '“Kaptana bir şart koy: törenden sonra. Bir ay gecikmeli.”', to: 'i0b', set: 'imza_sart', guven: { deniz: +1, nermin: +1 } }] },

    i0b: { set: 'apartman', mood: G, on: ['deniz', 'saadet'], lines: [
      [N, 'Deniz kâğıda uzun uzun bakıyor, sonra kalemi alıp imza atmıyor; imza yerinin yanına küçük bir harita işareti koyuyor. “Burası” diyor, “burası imzanın yeri. Akşama kadar oraya varacağım.”', 'imza_git'],
      [N, 'Deniz kalemi kulağının arkasına koyup kâğıdı bir harita gibi dört kez katlıyor ve çekmeceye koyuyor; kapatmıyor. “Bu masada” diye tekrarlıyor ve sesinin içinde bir şey yerine oturuyor.', 'imza_kal'],
      [N, 'Deniz telefonunu alıp kaptanı arıyor ve kısa konuşuyor: “Bir ay. Bir tören var; sağdıcım.” Bir sessizlik, Deniz gülüyor ve kapatıyor. “Kaptan da evliymiş” diyor, “bir ay vermiş. Karısının yüzüğünü kırk yıl önce bir martı almış.” Bu şehirde martıların bir sicili var.', 'imza_sart'],
      [N, 'Kapı iki kez, aralıklı çalınıyor; Deniz’in kapı çalışının aynısı. Deniz gülümsüyor: “Annem. Bu çalışı ondan öğrendim.”'],
      [N, 'Eşikte bir elinde sefer tası, öbür kolunda örgü çantası, gözlüğü zincirinde Saadet Hanım duruyor. Seni görünce şaşırmıyor; burada olacağını biliyormuş gibi bir tabak daha getirmiş.'],
      ['saadet', 'Kahvaltı. Oğlum kahvaltı etmez. Haritaya bakar, kahve içer, gider. Ben de her cumartesi gelirim, sefer tasını bırakırım. Bu sefer iki tabak getirdim. Ne tesadüf.'],
      [N, 'Sefer tasının katları masaya diziliyor: peynir, zeytin, haşlanmış yumurta ve bir kat da menemen. Saadet Hanım tabakları koyarken pencereye, dürbüne, deftere ve bacaya bakıyor.'],
      ['saadet', 'Oğlum bir haftadır martı sayıyor. Bir annenin duyacağı en tuhaf cümle. Ben de ona dedim ki, martıları sayan kuğuları unutur. Dinlemedi. Hiç dinlemez.'],
      [N, 'Saadet Hanım masanın üstündeki gemi sözleşmesine bakıp gözlüğünü takıyor ve okuyor. Sonra gözlüğünü çıkarıp sözleşmenin üstüne katlamadan düz, beyaz bir peçete bırakıyor; bir şey söylemiyor.'],
      [N, 'Vapurda Saadet Hanım’ın yanına oturmuştun ve sana Deniz’in yedi yaşında vapuru kaçırdığını anlatmıştı. Bugün seni görünce o hikâyenin devamını anlatacakmış gibi gülümsüyor; anlatmıyor.', 'saadet_sohbet'],
      [N, 'Örgü çantasını sandalyenin arkasına asıyor ve çantanın ağzı açık kalıyor: peçeteler, bir yumak, iki şiş, kapaklı eski telefon ve bir kese lavanta. Çantadan bir koku yükseliyor.'],
      [N, 'Naftalin ve kuru lavanta; eski bir dolabın, bir çekmecenin içi. Bu kokuyu biliyorsun: adada, balayı süitinde, yastığın üstündeki bej zarftan gelen ve bir saniye kalıp kaybolan koku.'],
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
      [N, 'Saadet Hanım’ın kaşığı tabakta bir saniye duruyor, sonra menemeni karıştırmaya devam ediyor. “Adada çok zarf var” diyor, “otellerin hepsi lavantayla yıkar çarşafları.” Deniz annesine bakıyor; hiçbir şey anlamıyor.', 'koku_zarf'],
      [N, 'Öğleden sonra sahil yolundaki kafedesin: mermer masalar, hasır sandalyeler, tezgâhın arkasında buhar çıkaran makine. Toprak’la karada ilk kahveyi burada içmiştin.'],
      [N, 'Toprak’ın oturduğu cam kenarındaki sandalye, fötrün bıraktığı izi taşır gibi boş. Garson o masaya kimseyi oturtmamış, bir rezerve kartı koymuş; kimin için olduğunu sormuyorsun.'],
      [N, 'Bugün cam kenarındaki masada Ezgi ve karşısında Bora oturuyor. Bora takım giymiş, ama bu sefer bir parka gitmiyor; kravatı düzgün, yüzü düzgün, elinde üstünde mimarın şirketinin logosu olan bir dosya var.'],
      ['bora', 'Pazartesi başlıyorum. Mimarın şirketinde. Proje mühendisi. Maaş eskisinden az ama müdür halay çekmiyor. Ve martı yok. Ofis yedinci katta. Martılar yedinci kata çıkmaz.'],
      ['ezgi', 'Çıkar. Martılar her yere çıkar. Ama tebrikler. Gerçekten. Bu sefer takımın gerçek.'],
      [N, 'Ezgi’nin parmağında bir şey yok; peçete yüzük adada, yağmurda erimişti, parmağında yalnızca soluk, ince bir iz kalmış. Bora o ize bakıyor; Ezgi baktığını görüyor ve elini masanın altına çekmiyor.'],
      [N, 'Ezgi’ye affet ve bir taksit ödet demiştin. Bora’nın dosyasının yanında üstünde “Taksit 4” yazan bir zarf daha var; Bora onu Ezgi’ye uzatıyor ve Ezgi gülerek, açmadan çantasına koyuyor.', 'ezgi_affet'],
      ['ezgi', 'Annem töreni iptal etmiş. Dün gece. Aile grubuna yazmış: “Yüzük töreni yapılmayacaktır. Ben karışmam.” İki yüz on dört kişi bir gecede iptal edildi.'],
      ['ezgi', 'Ama ben iptal etmiyorum. Yüzükler bulundu. Salon tutuldu. Kaporası verildi. Bu benim törenim. Annem karışmıyorsa ben karışırım. Biri bu töreni kuracak.'],
      [N, 'Ezgi bunu söylerken masaya vuruyor ve fincanlar zıplıyor. Bora önce kendi fincanını, sonra Ezgi’ninkini tutuyor; bu, annesinin kırk yıllık masaya vuruşu ve Ezgi bunu fark etmiyor.'],
      ['bora', 'Annesi gibi oldu. Fark ettin mi? Üç gündür. Sabah çorba yapıyor. Benim kravatımı düzeltiyor. Dün akşam bir komşunun kızını mimarın stajyeriyle tanıştırdı.'],
      [N, 'Ezgi yirmi beş yıllık bakışıyla sana bakıyor, Bora da bakıyor, garson da; nişandaki börek garsonu bu kafede de çalışıyormuş. Bu şehirde bir garson, bir martı kadar her yerde.'],
      ['ezgi', 'Bir ay önce seni bir organizatör sandılar, hatırlıyor musun? Nişanda. Sağdıç seni organizasyondan sanmıştı. Şimdi sana iş teklif ediyorum. Gerçek bir iş. Bu töreni kur.'],
      [N, 'Nişan sabahı Deniz’e organizatör olduğunu söylemiştin; bir yalan. Garson şimdi o sabahı hatırlayıp başını sallıyor ve “Siz organizasyondan değil miydiniz?” diye yeniden soruyor; bu sefer cevap belki evet.', 'organizator'],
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
      [N, 'Ezgi defteri geri alıp bir süre boş sayfaya bakıyor. Sonra kalemi alıp annesinin el yazısına benzeyen yuvarlak, süslü harflerle yazmaya başlıyor; Ezgi bunu fark etmiyor, sen ediyorsun.', 'ezgi_kendi'],
      [N, 'Kafenin kapısının çanı çalıyor ve içeri kısa saçları rüzgârda dağılmış, gözlüğü burnunun ucunda Melis giriyor. Yalnız değil; yanında beyaz önlüklü, ışıl ışıl dişli biri var: dişçi.'],
      [N, 'İkisi el ele. Melis seni görünce elini çekmiyor, dişçi de hâlâ kusursuz gülüşüyle gülümsüyor; masanıza geliyorlar.'],
      [N, 'Dişçinin önlüğünün cebinde bir diş fırçası, bir kartvizit destesi ve katlanmış küçük bir şehir haritası var. Melis ona vermiş olmalı; dişçi muayenehanesinin yerini bir yıldızla işaretlemiş.'],
      ['ezgi', 'Melis? Şükran Hanım’ın Melis’i? Deniz’le gemiye binecek olan Melis?'],
      [N, 'Melis gülüyor. Masa 7 Kulübü’nde dişçinin yanına oturmuş ve dişçi gülüşünü on üzerinden on bir puanlamış; Melis bunu bir haritacının hesabıyla değerlendirmiş: imkânsız bir sayı, yani gerçek.'],
      [N, 'Masa 7 Kulübü’nde Melis’i mimarın yanına oturtmuştun; cetveller, köprüler. Melis gülüyor: “Mimar çok iyi bir adam. Ama bir köprüden sonra dişçiyle tanıştım. Mimar köprüyü bana çizdi; ben karşıya geçtim.”', 'plan_melis'],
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
      [N, 'Melis derin bir nefes alıp “Birlikte” diyor ve telefonunu çıkarıp teyzesini arıyor. Şükran Hanım açıyor, Melis konuşuyor; bir sessizlik oluyor, sonra telefonun öbür ucundan kırk yıllık bir kahkaha geliyor.', 'melis_sukran'],
      [N, 'Melis telefonu kapatıp şaşkınlıkla anlatıyor: “Teyzem güldü. Dedi ki: Yanlış masa; Nermin’den öğrendin bunu. Kırk yıldır onun yöntemine karşıyım, kırk yıldır işe yarıyor.”', 'melis_sukran'],
      [N, 'Melis başını sallayıp dişçinin elini sıkıyor: “Tören günü. Dans pistinde. Teyzem görecek; kırk yıllık bahis bir dansla bitecek.” Dişçi dans etmeyi bilmediğini söylüyor, Melis “Ben de” diyor; mükemmel bir eşleşme.', 'melis_sir'],
      [N, 'Kahveler geliyor ve Melis ile dişçi kahvelerini aynı anda kaldırıyor. Ezgi alkışlıyor, Bora da, kafedeki yaşlı bir çift de ne olduğunu bilmeden alkışlıyor; garson ikram olarak bir tabak börek getiriyor.', 'melis_kutla'],
      [N, 'Kafenin kapısındaki çan bir kez daha çalıyor: gri ceket, ütülü pantolon, beyaz bıyık. Bu sefer elinde evrak çantası değil, papatya, gelincik ve bir dal lavantadan oluşan bir kır çiçeği buketi var.'],
      [N, 'Hilmi Bey kafenin ortasında buketi bir diploma gibi iki eliyle tutarak duruyor. Seni görünce bir kayıp eşyayı bulmuş gibi rahatlıyor; Melis ile dişçi masadan kalkıp ona yer açıyor.'],
      ['hilmi', 'Nermin Hanım telefonlarıma çıkmıyor. Dün akşamdan beri. O fotoğraftan beri. Kapısına gittim, açmadı. Kapıcı “Hanımefendi kimseyi kabul etmiyor” dedi. Kırk yılda ilk kez, dedi kapıcı.'],
      [N, 'Buketi masaya koyuyor; gelinciklerin yaprakları dökülmeye başlamış, bir gecedir elinde taşıdığı belli. Lavanta dalı ezilmiş; Hilmi Bey dalı düzeltmeye çalışıyor ve kırıyor.'],
      ['hilmi', 'O fotoğrafı ben çekmedim. Bunu bilmesini istiyorum. Kim çektiyse iyi çekmiş, ama ben değilim. Ben otuz dokuz yıl başkalarının fotoğraflarında kenarda durdum. Bir kere ortada çıktım. Bir kere.'],
      [N, 'Ezgi annesine kur yapan bu adama bakıyor ve bir an kaşları çatılıyor, sonra çözülüyor. “Annemin tokasını siz mi buldunuz?” diye soruyor; Hilmi Bey başını sallıyor. Ezgi gülümsüyor: “O toka babamdan kalma.”'],
      [N, 'Bora boğazını temizliyor: “Hilmi Bey, bizim nikâhımızı siz kıydınız; yüzüksüz. Tören yapacağız. Kaynanam iptal etti ama karım iptal etmedi. Siz de gelin.”'],
      [N, 'Hilmi Bey’in yüzünde bir şey kıpırdıyor. “Tören” diyor, “yüzük töreni. Yüzükleri ben takayım mı? Memur olarak değil, misafir olarak. Kanunen gerek yok ama...” Cümlesini bitirmiyor.'],
      [N, 'Masa 7 Kulübü’nün davetini kabul etmemiş, kapıya kadar gelip dönmüştü. Şimdi bir tören daveti var ve bu sefer kapıdan dönmeyeceği belli.', 'hilmi_davet'],
      [N, 'Ceketinin iç cebinden küçük, kırmızı kadife bir kutu çıkarıyor; bir yüzük kutusundan daha küçük, belki bir broş kutusu. Açmıyor; kutu masanın üstünde, buketin yanında duruyor.'],
      ['hilmi', 'Gelecek ay emekli oluyorum. Otuz dokuz yıl. Her gün birine aynı soruyu sordum. Kabul ediyor musunuz. Bir kere bile kendime sormadım. Emekli olunca sorabilirim belki. Tören gecesi.'],
      [N, 'Ezgi önce gözlerini kırpıştırıyor, sonra kahvesine, sonra sana bakıyor. Annesinin hayatında bir adam, babasının fotoğrafının önünde bir kuğu; annesinin kızı olarak bunun ne demek olduğunu bir saniyede anlıyor.'],
      ['ezgi', 'Annem kırk yıl herkesin masasını kurdu. Benimkini de. Babam gittiğinden beri kendi masasında tek tabak var. Ben bunu hiç görmedim. Şimdi görüyorum.'],
      [N, 'Ezgi’nin ağzı açık kalıyor, Bora kahvesini döküyor, Melis dişçinin elini sıkıyor; kafenin garsonu tepsisini bırakıp tezgâha yaslanıyor. Annesine bir nikâh memurunun bir soru soracağını duyan bir kız.'],
      [N, 'Hilmi Bey tek parmağıyla kutuyu sana doğru itiyor. “Siz yeğenisiniz” diyor, “bunu sormalı mıyım? Ya da ne zaman, nasıl? Otuz dokuz yıl kitaptan okudum; bu kitapta yok.”']],
      ipucu: 'Teyzene bir soru sorulacak. Ne zaman, nasıl sorulacağına sen karar verirsen, teyzenin masasını ilk kez sen kurmuş olacaksın.',
      choices: [
        { t: '“Tören gecesi sorun. Mikrofonsuz. Yalnızca siz ve o.”', to: 'i2', set: 'hilmi_toren', guven: { nermin: +1 } },
        { t: '“Önce bir kahve. Sonra bir yemek. Sonra sorarsınız. Teyzem acele sevmez.”', to: 'i2', set: 'hilmi_yavas', guven: { deniz: +1 } },
        { t: 'Kutuyu ona geri it: “Bunu bana değil, ona sorun. Bu akşam. Kapısını çalın, açmazsa bekleyin.”', to: 'i2', set: 'hilmi_simdi', toast: 'Hilmi Bey kutuyu cebine koydu. Eli titremedi.' }] },

    i2: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Hilmi Bey başını sallayıp kelimeyi tadına bakar gibi söylüyor: “Tören gecesi. Mikrofonsuz.” Sonra buketi alıp kalkıyor ve kapıda dönüp ekliyor: “Bir ay sonra emekliyim. Bir gece beklerim.”', 'hilmi_toren'],
      [N, 'Hilmi Bey bıyığının altından, ilk kez sesli gülüyor: “Kahve, yemek, soru. Bir nikâh protokolü gibi. Anladım.” Buketi sana bırakıyor: “Bunu ona siz verin. Kahvenin daveti.”', 'hilmi_yavas'],
      [N, 'Hilmi Bey kutuyu cebine koyup kalkıyor ve buketi alıyor. Kapıda durup gözlüğünü düzeltiyor: “Açmazsa beklerim. Otuz dokuz yıl kapıda bekleyen çiftleri izledim; bir kere de ben bekleyeyim.”', 'hilmi_simdi'],
      [N, 'Akşam sekiz buçukta sahil yolunda lambalar yanıyor; her biri suyun üstüne titreyen sarı bir çizgi bırakıyor. Balıkçılar oltalarını korkuluğa yaslamış, bir simitçi son simitlerini satıyor.'],
      [N, 'Simitçiden neden aldığını bilmeden iki simit alıyorsun; belki bir martı için, belki alışkanlıktan. Bir yarısını kâğıda sarıp cebine koyuyorsun; nişan sabahından beri cebinde hep yarım bir simit var.'],
      [N, 'Teyzenin apartmanının kapısı açılıyor ve teyzen çıkıyor: topuzu, ruju, rugan çantası yerinde. Bir haftadır ilk kez Nermin Teyze gibi görünüyor; yalnızca yürüyüşü bir milim yavaş.'],
      [N, 'Fiyonklu defteri dün gece sana vermişti ve şu an senin çantanda. Teyzen çantana bakıp bir şey söylemiyor, ama yürürken elini bir an senin çantanın üstüne koyuyor.', 'defter_al'],
      [N, 'Defteri kucağına geri koymuştun. Teyzenin rugan çantasının ağzından kırmızı kurdelenin ucu sarkıyor; fiyonklu defter yanında, kapalı ama yanında.', 'defter_geri'],
      [N, 'Fiyonkun ucunu birlikte tutmuştunuz; kurdele çözülmemiş, ama gevşemişti. Teyzenin çantasının ağzından gevşek bir fiyonk görünüyor.', 'defter_ac2'],
      ['nermin', 'Yalnız gelin dedi. Yalnız gideceğim. Ben her yere yalnız gittim yavrum. Kırk yıl. Bir tek nişanda yalnız değildim. Yanımda bir mikrofon vardı.'],
      [N, 'Teyzen yürürken bir lambanın altında durup çantasından aynasını çıkarıyor ve topuzuna bakıyor. Sonra aynayı kapatıp çantaya geri koyuyor ve topuzuna dokunmuyor; kırk yılda ilk kez topuzunu olduğu gibi bırakıyor.'],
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
      [N, 'Koluna giriyorsun; teyzen kolunu çekmiyor, ama merdivenin ilk basamağında duruyor. “Yavrum” diyor, “kırk yıl önce biri bana böyle girseydi koluma, Masa 12’ye oturamazdım. Bırak beni.” Kolunu yavaşça çekiyor ve merdivenin başında kalıyorsun.', 'teyze_yanina'],
      [N, 'Teyzen sana bakıp başını sallıyor ve her basamakta bir topuk sesi bırakarak merdivenleri iniyor. Sen merdivenin başında, bir sütunun gölgesinde kalıyorsun; iskele aşağıda, tek lambanın halkasında.', 'teyze_arkasindan'],
      [N, 'Teyzen inerken bir basamakta durup topuklu ayakkabılarını çıkarıyor ve tahtalar ses çıkarmasın diye çıplak ayakla iniyor. Nermin Teyze kimseye duyurmadan bir yere gidiyor; kırk yılda ilk kez.', 'teyze_arkasindan'],
      [N, 'Teyzenin yanağını öpüyorsun ve teyzen bir an gözlerini kapatıyor, sonra merdivenleri iniyor. Sen sahil yoluna dönüyorsun, ama yirmi adım sonra duruyorsun; gazinonun terasının korkuluğu buradan iskeleyi görüyor.', 'teyze_yalniz'],
      [N, 'Teyzen merdivenleri inmeden önce sahil yolunun öbür ucunda bir şey kıpırdıyor: açık yeşil, dantel kenarlı, kapalı, bir baston gibi taşınan bir şemsiye. Gece, yağmur yok.'],
      [N, 'Şükran Hanım, gazinonun iskelesini tam karşıdan gören bir bankta oturuyor. Boynunda ucunda gözlük sallanan inci bir zincir, kucağında kapalı, yeşil bir defter.'],
      [N, 'Teyzen onu görmüyor, gözleri merdivende; sen görüyorsun, Şükran Hanım da seni görüyor. Bir parmağını dudaklarına götürüyor; teyzenin kırk yıllık rakibi, teyzenin kırk yıllık hareketini yapıyor.'],
      [N, 'Teyzen merdivenin başında dururken sen geri geri çekilip bankın yanına geliyorsun ve Şükran Hanım yer açıyor. Bank soğuk; kırk yıllık bir rakibin yanında oturmak bir iskelede oturmak gibi, tahtalar gıcırdar.'],
      ['sukran', 'Ben de davetliyim sanma. Kimse beni davet etmedi. Ama kırk yıldır Nermin’in hayatının önemli gecelerini buradan izledim. Bir bankın üstünden. Nişanını, düğününü, kocasının cenazesini.'],
      ['sukran', 'Bu gece de önemli bir gece. Bu gece Nermin bir şeyi öğrenecek. Ben kırk yıldır biliyorum. Hiç söylemedim. Bahis gibi bir şey bu. Kim önce söylerse kaybeder.'],
      [N, 'Melis’in sırrını biliyor mu? Bilmiyorsa bile yüzünde bilen birinin sakinliği var; kafede Melis’in telefonuna gülen o kahkaha belki bu bankta atılmıştı.', 'melis_sukran'],
      [N, 'Şükran Hanım’ın yüzünde bir çöpçatanın sabrı var. Melis’in elinin bir dişçinin elinde olduğunu henüz bilmiyor; bunu bu bankta yalnızca sen biliyorsun.', 'melis_sir'],
      [N, 'Kafedeki kutlamadan kalma bir parça börek hâlâ cebinde ve Şükran Hanım kokusunu alıyor. “Kutlama mı vardı?” diye soruyor ve gözleri bir an kısılıyor; bir çöpçatanın burnu, bir martınınki kadar iyidir.', 'melis_kutla'],
      [N, 'İnci zincir lambanın ışığında parlamıyor; Şükran Hanım haklıydı, inci ışığı yutar. Zincirin ucundaki gözlüğün camında o ince çizik var, ama gözlük boynunda, telefon çantasında; bu gece kimseyi çekmeyecek.'],
      [N, 'Aşağıda teyzen merdivenleri iniyor ve bankın üstünden her basamak görünüyor. Şükran Hanım dikleşip defterini kucağında iki eliyle tutuyor; sen ne yapacaksın?']],
      ipucu: 'Teyzenin rakibi teyzenin en önemli gecesinde burada. Onu göndermek, yanında tutmak ya da onunla birlikte izlemek; her biri bu iki kadının kırk yılına başka bir sayfa ekler.',
      choices: [
        { t: '“Şükran Hanım, bu gece onun gecesi. Gidin lütfen.”', to: 'i3', set: 'sukran_gonder', guven: { nermin: +1 } },
        { t: 'Bankta kal. Şükran Hanım’la birlikte izle.', to: 'i3', set: 'sukran_izle', guven: { toprak: +1 } },
        { t: '“Siz biliyorsunuz. Neden kırk yıl sustunuz?”', to: 'i3', set: 'sukran_neden', toast: 'Şükran Hanım defterini açtı. İlk sayfayı gösterdi.' }] },

    i3: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Şükran Hanım sana uzun uzun bakıp kalkıyor ve şemsiyesini alıyor. “Haklısın” diyor, “ama kırk yıldır ilk kez biri beni gönderiyor; teyzen bunu hiç yapamadı.” Yokuşa doğru yürüyor ve bir kez dönüp iskeleye bakıyor.', 'sukran_gonder'],
      [N, 'Bankta kalıyorsun. Şükran Hanım bir şey söylemeden defterini açıp boş bir sayfaya bugünün tarihini yazıyor; altına bir şey yazmıyor, kalemi tıpkı senin gibi sayfanın üstünde bekliyor.', 'sukran_izle'],
      [N, 'Şükran Hanım defterini ilk sayfasında açıyor: iki el yazısı ve altında soluk bir fotoğraf; bir düğünde, bir masanın başında iki genç kız, biri gür topuzlu, öbürünün elinde bir fotoğraf makinesi. “Kuzenimdi” diyor, “Masa 12’nin kızı.” Fotoğrafı kapatıyor.', 'sukran_neden'],
      [N, 'İskelenin eski tahtaları lambanın ışığında, suyun üstünde yağ gibi bir parıltı var. İskelenin ucundaki banka teyzen oturuyor, çantasını kucağına alıyor ve bekliyor.'],
      [N, 'Saat dokuz; uzaktan bir vapurun düdüğü geliyor. Dokuzu iki geçe teyzen saatine bakıyor; dokuzu beş geçe topuzunu düzeltiyor.'],
      [N, 'İskelenin altında su tahtalara yavaş ve düzenli, bir saat gibi vuruyor. Bir balık sıçrıyor ve teyzen irkiliyor, sonra kendine gülüyor; kırk yıllık bir çöpçatan bir balıktan korkuyor.'],
      [N, 'Sonra iskelenin öbür ucunda, sahil yolundan inen başka bir merdivende bir siluet beliriyor: kısa boylu, dar omuzlu, bir eli göğsünde bir şey tutuyor. Lambanın halkasının dışında duruyor.'],
      [N, 'Yüzü görünmüyor; lambanın ışığı ancak ayaklarına kadar uzanıyor, gerisi karanlık. Siluet bir an durup iskelenin tahtalarına basıyor ve tahtalar gıcırdıyor; teyzen kalkmıyor.'],
      [N, 'Siluet bankın öbür ucuna, teyzenle arasında bir çanta mesafesi bırakarak oturuyor. Teyzen başını çevirip uzun süre bakıyor, sonra başını eğiyor; bir selam gibi, ya da bir yenilgi gibi.'],
      [N, 'Bir süre ikisi de konuşmuyor ve iskelenin lambası aralarındaki boşluğu, o çanta mesafesini aydınlatıyor. Su tahtalara vuruyor; bir martı iskelenin babasına konup ikisine bakıyor.'],
      [N, 'Rüzgâr sana kelimeler getiriyor ama cümleler getirmiyor. Teyzenin sesi: “...sen mi?” Bir sessizlik, öbür ses, alçak ve yumuşak: “...kırk yıl...” Bir martı bağırıyor ve kelimeler dağılıyor.'],
      [N, 'Siluet göğsündeki beyaz, katlanmış şeyi teyzene uzatıyor. Teyzen alıp lambanın ışığına tutuyor; bir kuğu mu, bir zarf mı, buradan seçilmiyor.'],
      [N, 'Teyzen elindeki şeye bakarken omuzları sarsılıyor; ağlıyor mu, gülüyor mu? Siluet elini teyzenin elinin üstüne koyuyor ve lambanın halkasına bir an ince, yaşlı bir bilek giriyor; bileğin üstünde bir zincirin ucu sallanıyor.'],
      [N, 'Merdiven on beş basamak ve tahtalar gıcırdar. Ama yaklaşırsan yüzü görebilirsin; ya da teyzen seni görür. Ne yapacaksın?']],
      ipucu: 'Bu buluşma teyzene ait. Yaklaşırsan bir şey duyarsın; ama teyzen de seni duyar. Beklersen yalnızca onun anlatacağı kadarını bilirsin.',
      choices: [
        { t: 'Merdivenleri sessizce in, tahtaların başına kadar yaklaş', to: 'i4', set: 'yaklas_dinle', guven: { nermin: -1 } },
        { t: 'Olduğun yerde kal. Bekle.', to: 'i4', set: 'uzak_bekle', guven: { nermin: +1 } },
        { t: 'Arkanı dön. Sahil yoluna çık. Bu teyzenin masası.', to: 'i4', set: 'geri_don', guven: { nermin: +1, deniz: +1 } }] },

    i4: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Merdivenleri iniyorsun: on üç, on dört. Son basamakta bir tahta gıcırdıyor ve siluet aynı anda kalkıp lambanın öbür yanına, karanlığa, öbür merdivene yürüyor; hızlı değil, acele etmeyen birinin adımlarıyla.', 'yaklas_dinle'],
      [N, 'Yalnızca bir şey görüyorsun: bankın üstünde, siluetin kalktığı yerde kalmış bir peçete. Kuğu değil, boynu henüz kalkmamış, yarım kalmış bir kuğu; teyzen onu alıp çantasına koyuyor ve sana dönüp bakıyor. Ne kızgın, ne hayal kırıklığına uğramış.', 'yaklas_dinle'],
      [N, 'Olduğun yerde kalıyorsun ve bir saat geçiyor. Saat ona kadar iki kadın bir bankta, bazen konuşmadan oturuyor; sonra siluet kalkıp gidiyor. Teyzen bir süre daha oturup merdivenleri çıkıyor ve seni sütunun gölgesinde buluyor.', 'uzak_bekle'],
      [N, 'Sahil yoluna çıkıp bir bankta bekliyorsun. Bir saat sonra teyzen merdivenleri çıkıp yanına oturuyor ve bir süre konuşmuyor; sonra başını omzuna koyuyor. Nermin Teyze ilk kez başını birinin omzuna koyuyor.', 'geri_don'],
      [N, 'Teyzenin elinde katlanmış bir kâğıt var; bir mektup değil, bir fotoğrafın arkası. Fotoğrafı göstermiyor, arkasını gösteriyor; tek satır: “Kırk yıl önce de ben çektim.”'],
      [N, 'Teyzen fotoğrafı göğsüne bastırıyor ve ön yüzünü göremiyorsun. Ama kenarından siyah beyaz, eski bir köşe görünüyor: bir masanın kenarı ve bir peçete; bir peçeteyle baş edemeyen bir adamın peçetesi.'],
      ['nermin', 'Biliyorum artık. Kim olduğunu. Neden yaptığını. Kırk yıldır neden yaptığını.'],
      [N, 'Kırk yıl; teyzen bu kelimeyi iki kez söylüyor. Kırk yıl önce bir düğünde, bir masada biri ilk fotoğrafı çekmiş ve teyzen o fotoğrafı kimin çektiğini hiç sormadan yıllarca bir defterin kenarında taşımış.'],
      [N, 'Defterin kenarındaki fotoğraf: gür topuzlu genç bir Nermin, Masa 12. Arkasında “Yanlış masa. Doğru adam” yazıyor; bu fotoğrafı kim çekmişti? Kimse sormamıştı.', 'defter'],
      [N, 'Teyzen bunu söylerken sesi değişiyor. Bir sırrın ağırlığı değil bu, bir sırrın hafifliği; yıllardır taşıdığı bir şeyi biri elinden alıvermiş gibi.'],
      ['nermin', 'Ama söylemeyeceğim. Söz verdim. Tören günü kendisi söyleyecek. Herkesin önünde. Mikrofonla. Benim mikrofonumla. Bunu istedi. Ben de verdim.'],
      [N, 'Tören günü. Teyzen töreni iptal etmişti, ama bunu söylerken sesinde iptal edilmiş hiçbir şey yok.'],
      ['nermin', 'Tören var. Aile grubuna yazacağım. Yüzük töreni yapılacaktır. İptal iptal edilmiştir. Ben karışırım. Kırk yıl karıştım, kırk yıl daha karışırım.'],
      [N, 'Ezgi’ye töreni sen kuracağını söylemiştin ve teyzen bunu duymuş; Ezgi ona yazmış olmalı. “Organizatör” diyor sana gülerek, “masa planı sende. Ama ilk masayı ben kurarım.”', 'organizator_ol'],
      [N, 'Ezgi’ye önce teyzeni ikna edeceğini söylemiştin ve teyzen bunu bilmiyor. Ama ikna olmuş; bir bankta, bir iskelede, bir siluetin elinden.', 'teyze_ikna'],
      [N, 'Ezgi’ye töreni kendisinin kurmasını söylemiştin. Teyzen telefonunda Ezgi’den gelen bir fotoğrafa bakıyor: çizgili bir defter, yuvarlak süslü harfler. Teyzen kendi el yazısını kızının elinde görüyor.', 'ezgi_kendi'],
      [N, 'Aklında deliller dolaşıyor: bir üst güverte, bir köşedeki çizgi, bir çatıdaki kuğu, bir durağın camındaki zincir, bir zarfın kokusu. Hepsi bir yere bakıyor; ya da iki yere, ya da hiçbir yere.'],
      [N, 'Teyzen sana bakıyor. “Sen tahmin et istersen” diyor, “dedektifsin ya. Ben söylemem; ama sen bilirsen benim sözüm bozulmaz.” Gözleri parlıyor; ne diyeceksin?']],
      ipucu: 'Teyzen bir söz verdi. Ona saygı duymak, zorlamak ya da tahminini fısıldamak; her biri tören gecesine başka bir sahne hazırlar.',
      choices: [
        { t: '“Sözünü tut teyze. Tören gecesini bekleyeceğim.”', to: 'i5', set: 'soz_saygi', guven: { nermin: +1 } },
        { t: '“Söyle teyze. Bir isim. Kimseye söylemem.”', to: 'i5', set: 'soz_zorla', guven: { nermin: -1 }, toast: 'Nermin Teyze dudaklarını birbirine bastırdı.' },
        { t: 'Teyzenin kulağına bir isim fısılda', to: 'i5', set: 'soz_tahmin', guven: { nermin: +1 }, toast: 'Nermin Teyze ne evet dedi ne hayır. Gülümsedi.' }] },

    i5: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Teyzen başını sallayıp elini elinin üstüne koyuyor. “Kırk yıldır kimse sözümü tutmama izin vermedi” diyor, “hep söyle dediler, hep söyledim. Bir kere de susayım.”', 'soz_saygi'],
      [N, 'Teyzen dudaklarını birbirine bastırıyor ve bir ruj izi kalıyor. “Söz sözdür yavrum” diyor, “senin peçetende bile öyle yazıyordu; bir martı bile onu bozamadı.” Kalkıyor, ama giderken elini omzunda bir an tutuyor.', 'soz_zorla'],
      [N, 'Teyzenin kulağına bir isim fısıldıyorsun ve teyzen kıpırdamıyor; ne evet diyor ne hayır. Sonra kırk yılın en geniş değil, en ince gülümsemesiyle gülümsüyor: “Dedektif.” Başka bir şey demiyor.', 'soz_tahmin'],
      [N, 'Teyzeni evine bırakıyorsun; gece yarısına bir saat var. Sahil yolu ıssız, balıkçılar ve simitçi gitmiş; yalnızca lambalar ve bir bankta oturan bir adam kalmış.'],
      [N, 'Teyzen apartmanının kapısında dönüp bir kez el sallıyor ve içeri giriyor. Üçüncü katın penceresinde bir ışık, sonra bir ışık daha yanıyor; bir haftadır sönük olan salonun avizesi.'],
      [N, 'Bankta oturan Deniz; gri kazak, elinde ne dürbün ne başka bir şey, elleri boş. Seni görünce kalkıyor; bekliyormuş, kaç saattir, sormuyorsun.'],
      [N, 'Bankın üstünde biri boş, biri soğumuş iki bardak çay duruyor; Deniz birini içmiş, öbürünü senin için bekletmiş. Soğumuş çayı sana uzatıyor: “Soğuk çay da çaydır. Haritada sıcaklık yazmaz.”'],
      ['deniz', 'Annem dokuzda bir yere gitti. Kime gittiğini söylemedi. Ömrümde annemin akşam dokuzda bir yere gittiğini hiç görmedim. Çantasını aldı. Bir de kuğu katlamadan çıktı. Hiç kuğusuz çıkmaz.'],
      [N, 'Deniz bunu söylerken sana değil denize bakıyor; bir haritacının, haritasında bir boşluk gördüğündeki yüzüyle. Bir şey bilmiyor, ama bir şey seziyor.'],
      [N, 'Sözleşmeyi imzalamış mı? Göğüs cebinde katlanmış, antetli bir kâğıt görüyorsun; Deniz cebine dokunuyor. “Saat beşte imzaladım” diyor, “bir yıl.” Sesi düz; gözleri değil.', 'imza_git'],
      [N, 'Çekmecede bir kâğıt duruyor; sen biliyorsun. Deniz saat beşte kaptanı arayıp “Bir başkasını bulun” demiş, kaptan gülüp “Bunu bekliyordum” demiş; Deniz bunu anlatırken kulakları kızarıyor.', 'imza_kal'],
      [N, 'Kaptan bir ay vermişti ve Deniz o bir ayın içine sığan şeyleri parmaklarıyla sayıyor: bir tören, bir sergi, bir martı ve bir madde. “Bir ayda çok şey sığar” diyor, “bir ayda bir sahte sevgili gerçek olur mesela.”', 'imza_sart'],
      [N, 'Gazinoya doğru yürümeye başlıyorsunuz ve lambalar birer birer geçiyor. Her lambanın altında gölgeleriniz kısalıp uzuyor; bir an yan yana, bir an iç içe.'],
      [N, 'Deniz yürürken lambaları sayıyor; on iki, on üç, on dört, sonra saymayı bırakıyor. “Haritasız yürüyorum” diyor, “adada öğrendim; bir yokuşta, biriyle.” Kimle olduğunu söylemiyor; gerek yok.'],
      [N, 'Gazinonun önünde Deniz durup başını çatıya, bacaya kaldırıyor; ay bacanın arkasında. Ay ışığında bacanın ağzında beyaz bir şey rüzgârla, bir bayrak gibi kıpırdıyor.'],
      ['deniz', 'Peçete. Bu bir peçete. Haritaya koyabilirim artık. Emin oldum.'],
      [N, 'Deniz bacaya bakarken başını hafifçe, bir martının başını eğişi gibi yana eğiyor. Bir aydır martılarla uğraşan adam onlara benzemeye başlamış; bunu ona söylemiyor, gülümsüyorsun.'],
      ['deniz', 'Bir yıl gemide kalırsam bu bacayı bir yıl görmem. Bir yıl sonra döndüğümde yuva burada olur mu? Martılar her yıl aynı yuvaya döner. İnsanlar dönmez. Bunu bir kitapta okumuştum.'],
      [N, 'Sesi titriyor. Madde 4 yuvada; martı onu bir hazine gibi, bir pazarlık payı gibi yuvasına götürüp saklamış. Deniz’in eli bir an seninkine doğru kalkıyor ve havada kalıyor.'],
      [N, 'Cebindeki yarım simidi hatırlıyorsun; martılar pazarlığa açıktır. Simit cebinde, peçete yuvada, yüzükler bir çekmecede ya da bir cepte; tören gecesi bütün bunlar aynı yerde olacak.'],
      [N, 'Sahil yolunda kimse yok. Açık bir pencereden eski bir şarkı, nişandaki şarkı geliyor; Deniz’in eli havada. Ne yapacaksın?']],
      ipucu: 'Gece, sahil yolu, bir şarkı. Bir el havada. Ne yaparsan, tören gecesine bir adım daha taşınacak.',
      choices: [
        { t: 'Elini tut', to: 'i6', set: 'el_tut', guven: { deniz: +1 } },
        { t: 'Elini tut ve onu bir kez döndür: “Cezai şartın taksidi.”', to: 'i6', set: 'sokak_dans', guven: { deniz: +2 } },
        { t: 'Elini tutmadan yanında dur. Omzun omzuna.', to: 'i6', set: 'yan_yana', guven: { toprak: +1 } }] },

    i6: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Elini tutuyorsun; Deniz’in eli önce soğuk, sonra ılık. Parmakları bir an ne yapacaklarını bilmiyor, sonra biliyor; ikiniz de bacaya bakıyorsunuz ve kimse kimseye bakmıyor, bu daha kolay.', 'el_tut'],
      [N, 'Elini tutup onu bir kez döndürüyorsun; Deniz döndüğü yerde sendeleyip burnundan kısa bir gülüşle gülüyor ve bir kez de kendisi dönüyor. Sahil yolunun ortasında, bir lambanın altında iki kişi beceriksizce dans ediyor; balıkçılar gitmiş olduğu için şanslısınız.', 'sokak_dans'],
      [N, 'Elini tutmuyorsun, yanında omzun omzuna duruyorsun. Deniz elini indiriyor ama kızmıyor; yalnızca omzunu bir milim daha yaklaştırıyor. Bir haritacının sınırı bir milim kaydırması.', 'yan_yana'],
      [N, 'Telefonun titriyor; Toprak’tan bir mesaj, saat on biri geçiyor.'],
      [N, '“Galerici aradı. Otoportre olmadan sergi yok. Açılış törenden bir gece önce, değişmedi. Kemeraltı’nın ev sahibi de aradı. Cevap tören sabahı. İzmir’de, yüz yüze. Uçağım tören sabahı yedide.”'],
      [N, 'Bir mesaj daha: “Törene gelemeyeceğim. Ya da gelirsem İzmir’e gidemeyeceğim. Bunu sana sormak istemiyorum. Ama başka kime sorayım?”'],
      [N, 'Mesajın altında üç nokta beliriyor, kayboluyor, yeniden beliriyor; Toprak bir şey yazıp siliyor. Sonunda ekrana yalnızca tek bir kelime düşüyor: “Henüz.” Bu şehirde artık herkes bu kelimeyi kullanıyor.'],
      [N, 'Karanlık odada deklanşöre sen basmıştın; o kare banyo edilmiş mi? Toprak bir şey yazmıyor, mesajın altına yalnızca bir fotoğraf iliştirmiş: boş duvar, hâlâ boş.', 'deklansor_sen'],
      [N, 'Karanlık odada on saniye birlikte durmuştunuz ve mesajın altında o kare var: kırmızı ışıkta, karanlık, ama iki siluet seçiliyor; elleri birbirine değen iki siluet.', 'kadraja_gir'],
      [N, 'Karanlık odanın dışında beklemiştin ve mesajın altında bir fotoğraf var: aralık bir kapı ve kapının önünde, merdivenin dibinde oturan biri; sen. Toprak seni sen fark etmeden çekmiş.', 'karanlikta_kal'],
      [N, 'Kafede o kahveye buluşma demiştin ve Toprak bunu hatırlıyor olmalı; mesajın sonunda bir satır daha var: “Buluşmanın üçüncü bölümü İzmir’de olabilir mi?”', 'kahve_gercek'],
      [N, 'Deniz telefonuna bakmıyor, ama yüzüne vuran mavi ışığı görüyor. Bir şey sormuyor; elini göğüs cebine koyup orada ne varsa onu tutuyor.'],
      ['deniz', 'Toprak mı? Bir şey mi oldu? Söylemek zorunda değilsin. Bir haritacı her yolu bilmek zorunda değil. Bazı yollar başkalarının.'],
      [N, 'Yukarıda, gazinonun çatısında bacanın ağzındaki beyaz şey rüzgârda bir kez daha kıpırdıyor. Sonra karanlığın içinden gri bir kanat çıkıyor; martı yuvasına dönüyor.'],
      [N, 'Bekçinin kulübesinin ışığı sönüyor ve sahil yolunda yalnızca lambalar kalıyor. Bir lambanın altındaki bankın üstünde kimse yok, ama katlanmış, küçük, beyaz bir şey var; bu sefer rüzgârda kıpırdamıyor, birinin üstüne taş koyduğu belli.'],
      [N, 'Deniz yaklaşıp alıyor: bir kuğu ve taşın altında, harfleri gazeteden tek tek kesilip yapıştırılmış bir kâğıt: “Tören gecesi her şey yerine oturur.” Deniz gülüyor: “Annem bunu yapmaz. Annem gazete okumaz.”'],
      [N, 'Martı bacanın kenarına konup peçeteyi gagasıyla düzeltiyor ve yuvanın içine itiyor. Sonra başını çevirip aşağıya, sahil yoluna, ikinize bakıyor.'],
      [N, 'Tören sabahı yedide bir uçak, tören gecesi bir martı, bir peçetenin içinde bir madde ve bir iskelede birinin kırk yıllık sırrı. Hangisi önce?']],
      gelecek: 'Gelecek bölüm: Boş Çerçeve. Törenden bir gece önce, Toprak’ın sergisi açılıyor. Boş duvar hâlâ boş, bir uçak bileti cepte, bir defter kurdelesinden kurtulmak üzere.' }
  }
};
