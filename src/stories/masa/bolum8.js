import { N } from '../_ortak.js';

// Yanlış Masa · Sezon uzatması · Bölüm 8: "İskele"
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
    i0: { set: 'apartman', mood: G, bolum: 'Bölüm 8 · İskele', on: ['deniz'], lines: [
      [N, 'Deniz’in evinde duvar yok. Duvarların olması gereken her yerde harita var. Şehir, Boğaz, adalar, Ege, bir köşede Kemeraltı’nın bir kopyası. Raptiyeler, ipler, kurşun kalem izleri.'],
      [N, 'Mutfak masasının üstünde tek bir kâğıt. Beyaz, resmi, antetli. Antette bir geminin çizimi ve bir ad: Pusula. Altında imza yeri. İmza yeri boş. Kâğıdın kenarında bir kahve lekesi; bir haftalık bir bekleyişin izi.'],
      [N, 'Deniz kâğıdın karşısında oturuyor. Gri kazak, yeşil çorap, kulağının arkasında kalem. Gözleri kâğıtta değil; pencerede. Pencereden sahil yolu ve uzakta, bir çatının üstünde, eğri bir baca görünüyor.'],
      [N, 'Masanın öbür ucunda kırk peçete, bir lastikle bağlanmış. Deniz onları atmamış. Haritacılar eski haritaları atmaz; yanlış da olsalar. Bir gün birinin yanlış yere gittiğini anlamak için lazım olurlar.'],
      [N, 'Ocağın üstünde bir cezve. Kahve taşmış, kurumuş, ocağın üstünde kahverengi bir ada bırakmış. Deniz ona bakıp “Haritada yok” diyor. Gülmüyor. Bu sabah kendi şakalarına gülmüyor.'],
      ['deniz', 'Bu evi bu pencere için tuttum. Üç yıl önce. Gazinonun çatısını görmek için değil, Boğaz’ı görmek için. Şimdi bacadan başka bir şey görmüyorum.'],
      [N, 'Pencerenin pervazında bir dürbün. Yanında kareli defter. Defterin son sayfasında dün gecenin tarihi ve tek bir not: “Yuvaya döndü. 23.40. Gagasında bir şey vardı. Beyaz?”'],
      [N, 'Defterin önceki sayfalarında başka notlar da var. “Pazartesi. Gelmedi.” “Salı. Gelmedi. Kapıcı polisi aradı.” “Çarşamba. Gelmedi. Polis kahve ısmarladı.” Bir haftalık bir bekleyişin günlüğü.'],
      ['deniz', 'Dün gece martı yuvaya döndü. Gagasında beyaz bir şey. Bir peçete olabilir. Bir poşet olabilir. Bir simit olabilir. Haritacılar emin olmadıkları şeyi haritaya koymaz.'],
      [N, 'Kaptan bugün saat beşe kadar süre vermiş. Kâğıdın üstüne yapıştırılmış bir notta yazıyor: “Saat 17.00. Bir yıl. Ege. İmza ya da isim.” Kaptanın el yazısı Deniz’inkine benziyor; dümdüz, sınırlarının içinde.'],
      [N, 'Kaptanın notunun altına Melis de bir şey eklemiş, yeşil mürekkeple: “Gelirsen kıyıları ikiye bölüşürüz. Gelmezsen hepsi benim.” Altında bir gülen yüz çizimi. Haritacıların da şakası varmış.'],
      [N, 'Deniz bu notu üç kez okumuş olmalı. Kâğıdın o köşesi parmak izleriyle grileşmiş.'],
      [N, 'Adada ona git demiştin. Deniz kâğıdı sana doğru itiyor. “Gitmemi isteyen tek kişi” diyor. “Bu yüzden önce sana göstermek istedim.”', 'gemi_git'],
      [N, 'Adada ona gitme demiştin. Deniz kâğıdı ters çevirip duruyor. “Gitme demiştin” diyor. “O kelime bir haftadır kulağımda. Ama bir haftadır o kelimenin arkasında ne olduğunu sormadım.”', 'gemi_kal'],
      [N, 'Adada iki kurdele bağlamıştınız; bu konuşma törene kalmıştı. Deniz bileğindeki kurdeleye bakıyor. “Tören iptal oldu” diyor. “Konuşma da mı iptal?”', 'gemi_sus'],
      [N, 'Göğüs cebinde bir peçete. Senin yazdığın. Katlı. Deniz bir haftadır onu açmadı. Bunu biliyorsun çünkü katlama izleri senin katladığın gibi; hiç bozulmamış.', 'taslak_sen'],
      [N, 'Mutfak masasında kırk taslağın yanında kırk birinci bir peçete var. Birlikte yazdığınız cümle: “İlk bozan ben olayım.” Altına Deniz bir soru işareti eklemiş.', 'taslak_birlikte'],
      [N, 'Boş peçete hâlâ sende, cebinde. Deniz bunu biliyor. Gözleri bir an cebine kayıyor, sonra kâğıda dönüyor.', 'taslak_bekle'],
      ['deniz', 'Saat on bir. Altı saat var. Bir yıl boyunca bir gemide, Ege’nin bütün kıyılarını çizeceğim. Yedi yaşımdan beri istediğim şey. Neden imzalayamıyorum?'],
      [N, 'Duvardaki haritalardan birinin üstünde küçük bir kâğıt iğnelenmiş. Bir vapur bileti. Eski, sararmış, kenarı yırtık. Kabataş, Büyükada. Tarihi otuz yıl önce. Yedi yaşında bir çocuğun kaybettiği bilet olamaz. Ama o bilet.'],
      ['deniz', 'Annem bulmuş. Yıllar sonra, eski bir çantanın astarında. Bana vermedi. Duvara kendisi iğneledi. Bir gün ada haritası yaptığımda yanına koyayım diye.'],
      [N, 'Kalemi kulağının arkasından alıp masaya koyuyor. Kalemin ucu kâğıdın imza yerine bakıyor. Bir pusula iğnesi gibi. Ne diyeceksin?']],
      ipucu: 'Bu imza bir yıl sürer. Ne dersen de, Deniz onu kendi eliyle atacak ya da atmayacak; ama senin cümlenle.',
      choices: [
        { t: '“İmzala. Ben buradayım. Bir yıl bir harita kadar kısa.”', to: 'i0b', set: 'imza_git', guven: { toprak: +1 } },
        { t: '“İmzalama. Seni bu masada istiyorum.”', to: 'i0b', set: 'imza_kal', guven: { deniz: +2 }, toast: 'Deniz kalemi kulağının arkasına geri koydu.' },
        { t: '“Kaptana bir şart koy: törenden sonra. Bir ay gecikmeli.”', to: 'i0b', set: 'imza_sart', guven: { deniz: +1, nermin: +1 } }] },

    i0b: { set: 'apartman', mood: G, on: ['deniz', 'saadet'], lines: [
      [N, 'Deniz kâğıda bakıyor. Uzun. Sonra kalemi alıp imza atmıyor; imza yerinin yanına küçük bir işaret koyuyor. Bir harita işareti. “Burası” diyor. “Burası imzanın yeri. Akşama kadar oraya varacağım.”', 'imza_git'],
      [N, 'Deniz kalemi kulağının arkasına koyuyor. Kâğıdı alıp katlıyor; dört kez, bir harita gibi. Çekmeceye koyuyor. Kapatmıyor. “Bu masada” diye tekrarlıyor. Sesinin içinde bir şey yerine oturuyor.', 'imza_kal'],
      [N, 'Deniz telefonunu alıp kaptanı arıyor. Konuşma kısa. Deniz “Bir ay” diyor. “Bir tören var. Sağdıcım.” Bir sessizlik. Deniz gülüyor. Kapatıyor. “Kaptan da evliymiş” diyor. “Bir ay vermiş. Karısının yüzüğünü bir martı almış. Kırk yıl önce.”', 'imza_sart'],
      [N, 'Kapı çalınıyor. İki kez, aralıklı. Deniz’in kapı çalışının aynısı. Deniz gülümsüyor. “Annem” diyor. “Bu çalışı ondan öğrendim.”'],
      [N, 'Saadet Hanım eşikte. Bir elinde sefer tası, öbür kolunda örgü çanta. Gözlüğü zincirinde. Seni görünce şaşırmıyor; sanki burada olacağını biliyormuş gibi bir tabak daha getirmiş.'],
      ['saadet', 'Kahvaltı. Oğlum kahvaltı etmez. Haritaya bakar, kahve içer, gider. Ben de her cumartesi gelirim, sefer tasını bırakırım. Bu sefer iki tabak getirdim. Ne tesadüf.'],
      [N, 'Sefer tasının katları masaya diziliyor. Peynir, zeytin, haşlanmış yumurta, bir kat da menemen. Saadet Hanım tabakları koyarken pencereye bakıyor; dürbüne, defterine, bacaya.'],
      ['saadet', 'Oğlum bir haftadır martı sayıyor. Bir annenin duyacağı en tuhaf cümle. Ben de ona dedim ki, martıları sayan kuğuları unutur. Dinlemedi. Hiç dinlemez.'],
      [N, 'Saadet Hanım masanın üstündeki gemi sözleşmesine bakıyor. Gözlüğünü takıp okuyor. Sonra gözlüğünü çıkarıyor ve sözleşmenin üstüne bir peçete bırakıyor. Katlamadan. Düz, beyaz bir peçete. Bir şey söylemiyor.'],
      [N, 'Vapurda Saadet Hanım’ın yanına oturmuştun. Deniz’in yedi yaşında vapuru kaçırdığını anlatmıştı. Bugün seni görünce o hikâyenin devamını anlatacakmış gibi gülümsüyor. Anlatmıyor.', 'saadet_sohbet'],
      [N, 'Örgü çantasını sandalyenin arkasına asıyor. Çantanın ağzı açık. İçinde peçeteler, bir yumak, iki şiş, kapaklı eski telefon ve bir kese lavanta. Çantadan bir koku yükseliyor.'],
      [N, 'Naftalin. Kuru lavanta. Eski bir dolabın, bir çekmecenin içi. Bu kokuyu biliyorsun. Adada, balayı süitinde, yastığın üstündeki bej zarftan gelen koku. Bir saniye kalıp kaybolan.'],
      [N, 'Zarfı Toprak’a götürmüştün. Toprak onu ışığa tutmuş, kokusuna bakmamıştı. Sen bakmıştın. O koku şimdi bir sandalyenin arkasında asılı.', 'zarf_toprak'],
      [N, 'Zarf hâlâ valizinin dibinde. Adadan beri. Kimseye göstermedin. Şimdi bu mutfakta onun kokusunu duyuyorsun.', 'zarf_sakla'],
      [N, 'Ama bu koku bu şehrin bütün eski dolaplarında var. Teyzenin gardırobunda da. Şükran Hanım’ın yasemin kokusunun altında da olabilir. Bir koku bir isim değildir.'],
      [N, 'Çantanın içinde kapaklı telefon duruyor. Kapağı kapalı. Arkası çantanın dibine dönük. Saadet Hanım telefonu hiç çıkarmıyor; sanki orada olduğunu unutmuş gibi. Ya da unutturmak istiyormuş gibi.'],
      [N, 'Mırıldandığı şarkıyı tanıyorsun. Nişandaki şarkı. Düğünde iskeledeyken orkestranın çaldığı şarkı. Saadet Hanım bunu bilmiyor olmalı. Ya da biliyor.'],
      [N, 'Saadet Hanım menemeni tabaklara bölüştürürken bir şarkı mırıldanıyor. Deniz annesine bakıyor; bir çocuğun bakışıyla. Saadet Hanım sana dönüp bir tabak uzatıyor. Ne yapacaksın?']],
      ipucu: 'Bir koku bir iz olabilir ya da bir anı. Onu sormak bir kapı açar; susmak başka bir kapıyı açık tutar.',
      choices: [
        { t: '“Saadet Hanım, çantanız ne güzel kokuyor. Lavanta mı?”', to: 'i1', set: 'koku_sor', delil: 'zarf_koku' },
        { t: 'Tabağı al, teşekkür et, menemeni ye. Hiçbir şey sorma.', to: 'i1', set: 'koku_sus', guven: { deniz: +1 } },
        { t: '“Adada odama bir zarf bırakılmıştı. Aynı kokuyordu.”', to: 'i1', set: 'koku_zarf', delil: 'zarf_koku', toast: 'Saadet Hanım’ın kaşığı tabakta durdu.' }] },

    i1: { set: 'kafe', on: ['ezgi', 'bora'], lines: [
      [N, 'Saadet Hanım gülümsüyor. “Lavanta” diyor. “Annemin dolabından. Her şeyimi onun dolabında saklarım. Peçetelerimi de.” Kesenin ağzını sıkıyor. Gözlüğünü takıp çıkarıyor. Takıp çıkarıyor.', 'koku_sor'],
      [N, 'Menemeni yiyorsun. Saadet Hanım ikinizi izliyor. Deniz annesinin menemeninden ikinci tabağı alırken Saadet Hanım’ın gözleri bir an doluyor; sonra pencereye, bacaya dönüyor.', 'koku_sus'],
      [N, 'Saadet Hanım’ın kaşığı tabakta duruyor. Bir saniye. Sonra menemeni karıştırmaya devam ediyor. “Adada çok zarf var” diyor. “Otellerin hepsi lavantayla yıkar çarşafları.” Deniz annesine bakıyor. Hiçbir şey anlamıyor.', 'koku_zarf'],
      [N, 'Öğleden sonra. Sahil yolundaki kafe. Mermer masalar, hasır sandalyeler, tezgâhın arkasında buhar çıkaran makine. Toprak’la karada ilk kahveyi burada içmiştin.'],
      [N, 'Toprak’ın oturduğu sandalye boş. Cam kenarında, fötrün bıraktığı izi taşır gibi. Garson o masaya kimseyi oturtmuyor; bir rezerve kartı koymuş. Kimin için olduğunu sormuyorsun.'],
      [N, 'Bugün cam kenarındaki masada Ezgi oturuyor. Karşısında Bora. Bora takım giymiş; ama bu sefer bir parka gitmiyor. Kravatı düzgün, yüzü düzgün, elinde bir dosya. Dosyanın üstünde mimarın şirketinin logosu.'],
      ['bora', 'Pazartesi başlıyorum. Mimarın şirketinde. Proje mühendisi. Maaş eskisinden az ama müdür halay çekmiyor. Ve martı yok. Ofis yedinci katta. Martılar yedinci kata çıkmaz.'],
      ['ezgi', 'Çıkar. Martılar her yere çıkar. Ama tebrikler. Gerçekten. Bu sefer takımın gerçek.'],
      [N, 'Ezgi’nin parmağında bir şey yok. Peçete yüzük adada, yağmurda erimişti. Parmağında yalnızca soluk, ince bir iz. Bora o ize bakıyor; Ezgi ona baktığını görüyor ve elini masanın altına çekmiyor.'],
      [N, 'Ezgi’ye affet demiştin, bir taksit ödet. Bora’nın dosyasının yanında bir zarf daha var. Üstünde “Taksit 4” yazıyor. Bora onu Ezgi’ye uzatıyor. Ezgi gülüyor; zarfı açmadan çantasına koyuyor.', 'ezgi_affet'],
      ['ezgi', 'Annem töreni iptal etmiş. Dün gece. Aile grubuna yazmış: “Yüzük töreni yapılmayacaktır. Ben karışmam.” İki yüz on dört kişi bir gecede iptal edildi.'],
      ['ezgi', 'Ama ben iptal etmiyorum. Yüzükler bulundu. Salon tutuldu. Kaporası verildi. Bu benim törenim. Annem karışmıyorsa ben karışırım. Biri bu töreni kuracak.'],
      [N, 'Ezgi bunu söylerken masaya vuruyor. Fincanlar zıplıyor. Bora kendi fincanını tutuyor, sonra Ezgi’ninkini. Ezgi’nin bu hareketi annesininki. Kırk yıllık bir masaya vuruş. Ezgi bunu fark etmiyor.'],
      ['bora', 'Annesi gibi oldu. Fark ettin mi? Üç gündür. Sabah çorba yapıyor. Benim kravatımı düzeltiyor. Dün akşam bir komşunun kızını mimarın stajyeriyle tanıştırdı.'],
      [N, 'Ezgi sana bakıyor. Uzun, yirmi beş yıllık bakış. Bora da sana bakıyor. Garson da bakıyor; nişandaki börek garsonu. Bu kafede de çalışıyormuş.'],
      ['ezgi', 'Bir ay önce seni bir organizatör sandılar, hatırlıyor musun? Nişanda. Sağdıç seni organizasyondan sanmıştı. Şimdi sana iş teklif ediyorum. Gerçek bir iş. Bu töreni kur.'],
      [N, 'Nişan sabahı Deniz’e organizatör olduğunu söylemiştin. Bir yalan. Garson şimdi kafeden başını sallıyor; o sabahı hatırlıyor. “Siz organizasyondan değil miydiniz?” diye soruyor yeniden. Bu sefer cevap belki evet.', 'organizator'],
      [N, 'Nişan sabahı Deniz’e dürüst olmuştun; organizatör değilim demiştin. Ezgi bunu bilmiyor. Garson biliyor. Bir kahve getirirken fısıldıyor: “Bu sefer gerçekten olun.”', '!organizator'],
      [N, 'Ezgi’nin önünde bir defter. Okul defteri, çizgili, kapağında bir martı çıkartması. Ezgi onu sana doğru itiyor. İlk sayfada başlık: “Yüzük Töreni. Plan.” Altı boş.'],
      [N, 'Defterin arka kapağının içine bir kâğıt sıkıştırılmış. Gazinonun kapora makbuzu. Teyzenin imzası. Tarih: düğünün ertesi günü. Teyzen bu töreni martı daha yüzükleri bırakmadan ayarlamış.']],
      ipucu: 'Teyzenin masasını bu sefer sen kurabilirsin. Ama bir masayı kurmak onu kimin elinden aldığını da belirler.',
      choices: [
        { t: 'Defteri al: “Kabul. Organizatör benim. Gerçekten.”', to: 'i1b', set: 'organizator_ol', guven: { nermin: +1 } },
        { t: '“Önce teyzemi ikna edeyim. Bu tören onun masası.”', to: 'i1b', set: 'teyze_ikna', guven: { nermin: +1, deniz: +1 } },
        { t: 'Defteri geri it: “Senin törenin Ezgi. Sen kur. Ben yardım ederim.”', to: 'i1b', set: 'ezgi_kendi', guven: { deniz: +1 } }] },

    i1b: { set: 'kafe', on: ['ezgi', 'bora'], lines: [
      [N, 'Defteri alıyorsun. İlk satıra yazıyorsun: “Masa planı.” Ezgi ellerini çırpıyor. Bora bir kahve daha ısmarlıyor. Garson kahveyi getirirken sana bir kartvizit uzatıyor: “Börek lazım olursa.”', 'organizator_ol'],
      [N, 'Ezgi bir an bozuluyor. Sonra başını sallıyor. “Haklısın” diyor. “Annemin masası. Ama annem şu an masasının başında değil. Bir koltukta, televizyonun karşısında.”', 'teyze_ikna'],
      [N, 'Ezgi defteri geri alıyor. Bir süre boş sayfaya bakıyor. Sonra kalemi alıp yazmaya başlıyor; annesinin el yazısına benzeyen yuvarlak, süslü harflerle. Ezgi bunu fark etmiyor. Sen ediyorsun.', 'ezgi_kendi'],
      [N, 'Kafenin kapısının çanı çalıyor. İçeri Melis giriyor. Kısa saçları rüzgârda dağılmış, gözlüğü burnunun ucunda. Yalnız değil. Yanında beyaz önlüklü, ışıl ışıl dişli biri. Dişçi.'],
      [N, 'İkisi el ele. Melis seni görünce elini çekmiyor. Dişçi seni görünce gülümsüyor; gülüşü hâlâ kusursuz. Masanıza geliyorlar.'],
      [N, 'Dişçinin önlüğünün cebinde bir diş fırçası, bir kartvizit destesi ve bir harita. Katlanmış, küçük bir şehir haritası. Melis ona vermiş olmalı. Dişçi muayenehanesinin yerini işaretlemiş; bir yıldızla.'],
      ['ezgi', 'Melis? Şükran Hanım’ın Melis’i? Deniz’le gemiye binecek olan Melis?'],
      [N, 'Melis gülüyor. Masa 7 Kulübü’nde dişçinin yanına oturmuş. Dişçi ona gülüşünü puanlamış. On üzerinden on bir. Melis bunu bir haritacının hesabıyla değerlendirmiş: imkânsız bir sayı, yani gerçek.'],
      [N, 'Masa 7 Kulübü’nde Melis’i mimarın yanına oturtmuştun. Cetveller, köprüler. Melis gülüyor: “Mimar çok iyi bir adam. Ama bir köprüden sonra dişçiyle tanıştım. Mimar köprüyü bana çizdi. Ben karşıya geçtim.”', 'plan_melis'],
      [N, 'Melis dişçinin elini tutuyor. Dişçi Melis’in elini tutuyor. Ezgi ikisine bakıyor ve bir an annesine benziyor; bir şeyi deftere yazmak isteyen biri gibi.'],
      ['ezgi', 'Teyzen biliyor mu? Şükran Hanım. Bahis. Deniz ile sen. Yüzük töreninde el ele dans.'],
      [N, 'Dişçi bu soruyu duyunca Melis’in elini bir an bırakıyor. Sonra yeniden tutuyor; bu sefer daha sıkı. Bir dişçinin bir dişi tutması gibi. Kararlı ve nazik.'],
      [N, 'Melis’in yüzü bir an değişiyor. Gözlüğünü çıkarıp siliyor. “Teyzem bilmiyor” diyor. “Teyzem kırk yıldır doğru masaya oturtur. Ben yanlış masaya oturdum. Bunu ona nasıl söyleyeceğim?”'],
      ['bora', 'Kaynanamın yöntemi. Herkes yanlış masaya oturuyor ve herkes mutlu oluyor. Ben de yanlış masaya oturdum. Bir bayram yemeğinde. Ezgi’nin karşısına. Yanlış sandalyeydi. Üç sene teşekkür edemedim.'],
      [N, 'Adada bahsi kabul etmiştin. Melis’in eli dişçinin elinde; bu bahsin öbür tarafı çöktü. Teyzen bunu duysa koltuğundan kalkardı.', 'bahis_kabul'],
      [N, 'Adada bahse karşı çıkmıştın. Bahis yine de kendi kendine bozuluyor. Kimse bir şey yapmadan. Masalar bazen kendi kendine kurulur.', 'bahis_karsi'],
      [N, 'Melis sana bakıyor. Dişçi de. Ezgi de. Bora kahvesini karıştırmayı bırakıyor. Bu sırrın ilk duyanı sensin. Ne yapacaksın?']],
      ipucu: 'Melis’in sırrı iki çöpçatanın bahsini değiştirir. Bu sırrı kime taşırsan, o defter ona göre açılacak.',
      choices: [
        { t: '“Şükran Hanım’a birlikte söyleyelim. Bugün. Ben de gelirim.”', to: 'i1c', set: 'melis_sukran', guven: { nermin: +1 } },
        { t: '“Bu sizin sırrınız. Tören gününe kadar kimse bilmesin.”', to: 'i1c', set: 'melis_sir', guven: { toprak: +1 } },
        { t: 'Kalk, ikisine birer kahve ısmarla: “Bu bir kutlama.”', to: 'i1c', set: 'melis_kutla', guven: { deniz: +1 }, toast: 'Dişçi bütün dişleriyle gülümsedi.' }] },

    i1c: { set: 'kafe', on: ['hilmi'], lines: [
      [N, 'Melis derin bir nefes alıyor. “Birlikte” diyor. Telefonunu çıkarıp teyzesini arıyor. Şükran Hanım açıyor. Melis konuşuyor. Bir sessizlik. Sonra telefonun öbür ucundan bir kahkaha. Kırk yıllık bir kahkaha.', 'melis_sukran'],
      [N, 'Melis telefonu kapatıyor. “Teyzem güldü” diyor şaşkın. “Dedi ki: Yanlış masa. Nermin’den öğrendin bunu. Kırk yıldır onun yöntemine karşıyım, kırk yıldır işe yarıyor.”', 'melis_sukran'],
      [N, 'Melis başını sallıyor. Dişçinin elini sıkıyor. “Tören günü” diyor. “Dans pistinde. Teyzem görecek. Kırk yıllık bahis bir dansla bitecek.” Dişçi dans etmeyi bilmediğini söylüyor. Melis “Ben de” diyor.', 'melis_sir'],
      [N, 'Kahveler geliyor. Melis ile dişçi kahvelerini aynı anda kaldırıyor. Ezgi alkışlıyor. Bora da. Kafedeki yaşlı bir çift de, ne olduğunu bilmeden, alkışlıyor. Garson bir tabak börek getiriyor; ikram.', 'melis_kutla'],
      [N, 'Kafenin kapısındaki çan bir kez daha çalıyor. Gri ceket, ütülü pantolon, beyaz bıyık. Bu sefer elinde evrak çantası yok. Bir buket var. Kır çiçekleri; papatya, gelincik, bir dal lavanta.'],
      [N, 'Hilmi Bey. Kafenin ortasında duruyor, buketi bir diploma gibi iki eliyle tutuyor. Seni görünce rahatlıyor; bir kayıp eşyayı bulmuş gibi. Melis ile dişçi masadan kalkıp ona yer açıyor.'],
      ['hilmi', 'Nermin Hanım telefonlarıma çıkmıyor. Dün akşamdan beri. O fotoğraftan beri. Kapısına gittim, açmadı. Kapıcı “Hanımefendi kimseyi kabul etmiyor” dedi. Kırk yılda ilk kez, dedi kapıcı.'],
      [N, 'Buketi masaya koyuyor. Gelinciklerin yaprakları dökülmeye başlamış; bir gecedir elinde taşıdığı belli. Lavanta dalı ezilmiş. Hilmi Bey dalı düzeltmeye çalışıyor, kırıyor.'],
      ['hilmi', 'O fotoğrafı ben çekmedim. Bunu bilmesini istiyorum. Kim çektiyse iyi çekmiş, ama ben değilim. Ben otuz dokuz yıl başkalarının fotoğraflarında kenarda durdum. Bir kere ortada çıktım. Bir kere.'],
      [N, 'Ezgi Hilmi Bey’e bakıyor; annesine kur yapan bir adama. Bir an kaşları çatılıyor. Sonra çözülüyor. “Annemin tokasını siz mi buldunuz?” diye soruyor. Hilmi Bey başını sallıyor. Ezgi gülümsüyor. “O toka babamdan kalma” diyor.'],
      [N, 'Bora boğazını temizliyor. “Hilmi Bey” diyor, “bizim nikâhımızı siz kıydınız. Yüzüksüz. Tören yapacağız. Kaynanam iptal etti ama karım iptal etmedi. Siz de gelin.”'],
      [N, 'Hilmi Bey’in yüzünde bir şey kıpırdıyor. “Tören” diyor. “Yüzük töreni. Yüzükleri ben takayım mı? Memur olarak değil. Misafir olarak. Kanunen gerek yok ama...” Cümlesini bitirmiyor.'],
      [N, 'Masa 7 Kulübü’nün davetini kabul etmemişti. Kapıya kadar gelip dönmüştü. Şimdi bir tören daveti; bu sefer kapıdan dönmeyeceği belli.', 'hilmi_davet'],
      [N, 'Ceketinin iç cebinden küçük bir şey çıkarıyor. Kırmızı kadife bir kutu. Bir yüzük kutusu değil; daha küçük. Bir broş kutusu belki. Açmıyor. Masanın üstünde, buketin yanında duruyor.'],
      ['hilmi', 'Gelecek ay emekli oluyorum. Otuz dokuz yıl. Her gün birine aynı soruyu sordum. Kabul ediyor musunuz. Bir kere bile kendime sormadım. Emekli olunca sorabilirim belki. Tören gecesi.'],
      [N, 'Ezgi önce gözlerini kırpıştırıyor. Sonra kahvesine bakıyor. Sonra sana. Annesinin hayatında bir adam. Babasının fotoğrafının önünde bir kuğu. Ezgi bunun ne demek olduğunu bir saniyede anlıyor; annesinin kızı.'],
      ['ezgi', 'Annem kırk yıl herkesin masasını kurdu. Benimkini de. Babam gittiğinden beri kendi masasında tek tabak var. Ben bunu hiç görmedim. Şimdi görüyorum.'],
      [N, 'Ezgi’nin ağzı açık kalıyor. Bora kahvesini döküyor. Melis dişçinin elini sıkıyor. Kafenin garsonu tepsisini bırakıp tezgâha yaslanıyor. Annesine bir nikâh memurunun bir soru soracağını duyan bir kız.'],
      [N, 'Hilmi Bey kutuyu sana doğru itiyor. Bir parmakla. “Siz yeğenisiniz” diyor. “Bunu sormalı mıyım? Ya da ne zaman? Ya da nasıl? Otuz dokuz yıl kitaptan okudum. Bu kitapta yok.”']],
      ipucu: 'Teyzene bir soru sorulacak. Ne zaman, nasıl sorulacağına sen karar verirsen, teyzenin masasını ilk kez sen kurmuş olacaksın.',
      choices: [
        { t: '“Tören gecesi sorun. Mikrofonsuz. Yalnızca siz ve o.”', to: 'i2', set: 'hilmi_toren', guven: { nermin: +1 } },
        { t: '“Önce bir kahve. Sonra bir yemek. Sonra sorarsınız. Teyzem acele sevmez.”', to: 'i2', set: 'hilmi_yavas', guven: { deniz: +1 } },
        { t: 'Kutuyu ona geri it: “Bunu bana değil, ona sorun. Bu akşam. Kapısını çalın, açmazsa bekleyin.”', to: 'i2', set: 'hilmi_simdi', toast: 'Hilmi Bey kutuyu cebine koydu. Eli titremedi.' }] },

    i2: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Hilmi Bey başını sallıyor. “Tören gecesi” diyor. “Mikrofonsuz.” Kelimeyi tadına bakar gibi söylüyor. Sonra buketi alıp kalkıyor. Kapıda dönüp bir şey daha söylüyor: “Bir ay sonra emekliyim. Bir gece beklerim.”', 'hilmi_toren'],
      [N, 'Hilmi Bey gülüyor; bıyığının altından, ilk kez sesli. “Kahve, yemek, soru” diyor. “Bir nikâh protokolü gibi. Anladım.” Buketi sana bırakıyor. “Bunu ona siz verin. Kahvenin daveti.”', 'hilmi_yavas'],
      [N, 'Hilmi Bey kutuyu cebine koyuyor. Kalkıyor. Buketi alıyor. Kapıda duruyor, gözlüğünü düzeltiyor. “Açmazsa beklerim” diyor. “Otuz dokuz yıl kapıda bekleyen çiftleri izledim. Bir kere de ben bekleyeyim.”', 'hilmi_simdi'],
      [N, 'Akşam sekiz buçuk. Sahil yolu. Lambalar yanıyor; her biri suyun üstüne titreyen sarı bir çizgi bırakıyor. Balıkçılar oltalarını korkuluğa yaslamış. Bir simitçi son simitlerini satıyor.'],
      [N, 'Simitçiden iki simit alıyorsun. Neden aldığını bilmiyorsun. Belki bir martı için. Belki bir alışkanlık. Bir yarısını kâğıda sarıp cebine koyuyorsun; nişan sabahından beri cebinde hep yarım bir simit var.'],
      [N, 'Teyzenin apartmanının kapısı açılıyor. Teyzen çıkıyor. Topuz yerinde. Ruj yerinde. Rugan çanta yerinde. Bir haftadır ilk kez Nermin Teyze gibi görünüyor. Yalnızca yürüyüşü değişik; bir milim yavaş.'],
      [N, 'Defteri sana vermişti dün gece. Fiyonklu. Şu an senin çantanda. Teyzen çantana bakıyor, bir şey söylemiyor. Ama yürürken elini bir an senin çantanın üstüne koyuyor.', 'defter_al'],
      [N, 'Defteri kucağına geri koymuştun. Teyzenin rugan çantasının ağzından kırmızı kurdelenin ucu sarkıyor. Fiyonklu defter yanında. Kapalı, ama yanında.', 'defter_geri'],
      [N, 'Fiyonkun ucunu birlikte tutmuştunuz. Kurdele çözülmemişti; ama gevşemişti. Teyzenin çantasının ağzından gevşek bir fiyonk görünüyor.', 'defter_ac2'],
      ['nermin', 'Yalnız gelin dedi. Yalnız gideceğim. Ben her yere yalnız gittim yavrum. Kırk yıl. Bir tek nişanda yalnız değildim. Yanımda bir mikrofon vardı.'],
      [N, 'Teyzen yürürken bir lambanın altında duruyor ve çantasından aynasını çıkarıyor. Topuzuna bakıyor. Sonra aynayı kapatıp çantaya geri koyuyor. Topuzuna dokunmuyor. Kırk yılda ilk kez topuzunu olduğu gibi bırakıyor.'],
      [N, 'Gazino sahil yolunun ucunda. Işıkları sönük. Bekçinin kulübesinde bir lamba. Gazinonun altına inen taş merdiven ve merdivenin sonunda iskele. İskelenin ucunda tek bir lamba yanıyor.'],
      [N, 'Bekçi kulübesinden başını uzatıyor. Teyzeni görünce terliklerini sürüye sürüye çıkıyor. “Nermin Hanım” diyor, “iskeleyi açtım. Biri istedi. Sizin için. Adını söylemedi. Kibar bir sesti.”'],
      [N, 'Teyzen merdivenin başında duruyor. Saat dokuza on var. Bir martı gazinonun çatısından havalanıp suyun üstünde bir tur atıyor. Teyzen martıyı izliyor. Sonra sana dönüyor.'],
      ['nermin', 'Ne yapacaksın? Benimle mi geleceksin, arkamdan mı, yoksa evine mi döneceksin? Söyle. Ben karışmam. Bu sefer gerçekten karışmam.']],
      ipucu: 'Teyzen yalnız gitmek istiyor. Yanında olmak, arkasında olmak ya da ona güvenmek; hepsi bir sevgi biçimi. Ama yalnızca biri bu buluşmayı duyacak.',
      choices: [
        { t: 'Koluna gir: “Yalnız gelin dedi. Yalnız sayılırız. İkimiz bir kişiyiz.”', to: 'i2b', set: 'teyze_yanina', guven: { nermin: -1 } },
        { t: '“Git teyze.” De. Sonra merdivenin başında, gölgede kal.', to: 'i2b', set: 'teyze_arkasindan', guven: { nermin: +1 } },
        { t: 'Yanağını öp, geri dön: “Sana güveniyorum. Evde bekliyorum.”', to: 'i2b', set: 'teyze_yalniz', guven: { nermin: +2 } }] },

    i2b: { set: 'sokak', mood: 'gece', on: ['sukran'], lines: [
      [N, 'Koluna giriyorsun. Teyzen kolunu çekmiyor ama merdivenin ilk basamağında duruyor. “Yavrum” diyor. “Kırk yıl önce biri bana böyle girseydi koluma, Masa 12’ye oturamazdım. Bırak beni.” Kolunu yavaşça çekiyor. Merdivenin başında kalıyorsun.', 'teyze_yanina'],
      [N, 'Teyzen sana bakıyor. Başını sallıyor. Merdivenleri iniyor; her basamakta bir topuk sesi. Sen merdivenin başında, bir sütunun gölgesinde kalıyorsun. İskele aşağıda, tek lambanın halkasında.', 'teyze_arkasindan'],
      [N, 'Teyzen inerken bir basamakta duruyor, ayakkabısını çıkarıyor. Topuklu ayakkabısını eline alıp çıplak ayakla iniyor. Tahtalar ses çıkarmasın diye. Nermin Teyze kimseye duyurmadan bir yere gidiyor; kırk yılda ilk kez.', 'teyze_arkasindan'],
      [N, 'Teyzenin yanağını öpüyorsun. Teyzen bir an gözlerini kapatıyor. Sonra merdivenleri iniyor. Sen sahil yoluna dönüyorsun. Ama yirmi adım sonra duruyorsun. Gazinonun terasının korkuluğu buradan iskeleyi görüyor.', 'teyze_yalniz'],
      [N, 'Teyzen merdivenleri inmeden önce sahil yolunun öbür ucunda bir şey kıpırdıyor. Bir şemsiye. Gece. Yağmur yok. Açık yeşil, dantel kenarlı, kapalı; bir baston gibi taşınan bir şemsiye.'],
      [N, 'Şükran Hanım. Bir bankta oturuyor. Gazinonun iskelesini tam karşıdan gören bir bank. Boynunda inci zincir, ucunda gözlük. Kucağında yeşil defter, kapalı.'],
      [N, 'Teyzen onu görmüyor; gözleri merdivende. Sen görüyorsun. Şükran Hanım da seni görüyor. Bir parmağını dudaklarına götürüyor. Teyzenin kırk yıllık rakibi, teyzenin kırk yıllık hareketini yapıyor.'],
      [N, 'Teyzen merdivenlerin başında dururken sen geri geri çekilip bankın yanına geliyorsun. Şükran Hanım yer açıyor. Bank soğuk. Kırk yıllık bir rakibin yanında oturmak bir iskelede oturmak gibi; tahtalar gıcırdar.'],
      ['sukran', 'Ben de davetliyim sanma. Kimse beni davet etmedi. Ama kırk yıldır Nermin’in hayatının önemli gecelerini buradan izledim. Bir bankın üstünden. Nişanını, düğününü, kocasının cenazesini.'],
      ['sukran', 'Bu gece de önemli bir gece. Bu gece Nermin bir şeyi öğrenecek. Ben kırk yıldır biliyorum. Hiç söylemedim. Bahis gibi bir şey bu. Kim önce söylerse kaybeder.'],
      [N, 'Melis’in sırrını biliyor mu? Bilmiyorsa bile yüzünde bilen birinin sakinliği var. Kafede Melis’in telefonuna gülen kahkaha, belki bu bankta atılmıştı.', 'melis_sukran'],
      [N, 'Şükran Hanım’ın yüzünde bir çöpçatanın sabrı. Melis’in elinin bir dişçinin elinde olduğunu bilmiyor. Henüz. Bunu yalnızca sen biliyorsun bu bankta.', 'melis_sir'],
      [N, 'Dişçinin börek kutusundan bir parça hâlâ cebinde; kafede kutlamadan kalma. Şükran Hanım kokusunu alıyor. “Kutlama mı vardı?” diye soruyor. Gözleri bir an kısılıyor.', 'melis_kutla'],
      [N, 'İnci zincir lambanın ışığında parlamıyor. Şükran Hanım haklıydı; inci ışığı yutar. Zincirin ucundaki gözlüğün camında o ince çizik var. Ama gözlük boynunda, telefonu çantasında. Bu gece kimseyi çekmeyecek.'],
      [N, 'Aşağıda teyzen merdivenleri iniyor. Bankın üstünden her basamak görünüyor. Şükran Hanım dikleşiyor. Defterini kucağında iki eliyle tutuyor. Sen ne yapacaksın?']],
      ipucu: 'Teyzenin rakibi teyzenin en önemli gecesinde burada. Onu göndermek, yanında tutmak ya da onunla birlikte izlemek; her biri bu iki kadının kırk yılına başka bir sayfa ekler.',
      choices: [
        { t: '“Şükran Hanım, bu gece onun gecesi. Gidin lütfen.”', to: 'i3', set: 'sukran_gonder', guven: { nermin: +1 } },
        { t: 'Bankta kal. Şükran Hanım’la birlikte izle.', to: 'i3', set: 'sukran_izle', guven: { toprak: +1 } },
        { t: '“Siz biliyorsunuz. Neden kırk yıl sustunuz?”', to: 'i3', set: 'sukran_neden', toast: 'Şükran Hanım defterini açtı. İlk sayfayı gösterdi.' }] },

    i3: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Şükran Hanım sana uzun uzun bakıyor. Sonra kalkıyor. Şemsiyesini alıyor. “Haklısın” diyor. “Ama kırk yıldır ilk kez biri beni gönderiyor. Teyzen bunu hiç yapamadı.” Yokuşa doğru yürüyor. Bir kez dönüp iskeleye bakıyor.', 'sukran_gonder'],
      [N, 'Bankta kalıyorsun. Şükran Hanım bir şey söylemiyor. Yalnızca defterini açıp boş bir sayfaya bugünün tarihini yazıyor. Altına bir şey yazmıyor. Kalemi sayfanın üstünde bekliyor; senin gibi.', 'sukran_izle'],
      [N, 'Şükran Hanım defterini açıyor. İlk sayfa. İki el yazısı. Altında soluk bir fotoğraf: iki genç kız, bir düğünde, bir masanın başında. Biri gür topuzlu. Öbürünün elinde bir fotoğraf makinesi. “Kuzenimdi” diyor. “Masa 12’nin kızı.” Fotoğrafı kapatıyor.', 'sukran_neden'],
      [N, 'İskele. Eski tahtalar. Lambanın ışığında suyun üstünde yağ gibi bir parıltı. İskelenin ucunda bir bank. Teyzen banka oturuyor. Çantasını kucağına alıyor. Bekliyor.'],
      [N, 'Saat dokuz. Bir vapurun düdüğü uzaktan. Saat dokuzu iki geçe. Teyzen saatine bakıyor. Saat dokuzu beş geçe. Teyzen topuzunu düzeltiyor.'],
      [N, 'İskelenin altında su tahtalara vuruyor; yavaş, düzenli, bir saat gibi. Bir balık sıçrıyor. Teyzen irkiliyor, sonra kendine gülüyor. Kırk yıllık bir çöpçatan bir balıktan korkuyor.'],
      [N, 'Sonra iskelenin öbür ucunda, sahil yolundan inen başka bir merdivenden, bir siluet. Kısa boylu. Dar omuzlu. Bir eli göğsünde bir şey tutuyor. Lambanın halkasının dışında duruyor.'],
      [N, 'Yüzü görünmüyor. Lambanın ışığı ayaklarına kadar uzanıyor, gerisi karanlık. Siluet bir an duruyor. Sonra iskelenin tahtalarına basıyor. Tahtalar gıcırdıyor. Teyzen kalkmıyor.'],
      [N, 'Siluet bankın öbür ucuna oturuyor. Teyzenle arasında bir çanta mesafesi. Teyzen başını çeviriyor. Uzun süre bakıyor. Sonra başını eğiyor. Bir selam gibi. Ya da bir yenilgi gibi.'],
      [N, 'Bir süre ikisi de konuşmuyor. İskelenin lambası ikisinin arasındaki boşluğu aydınlatıyor; çantanın mesafesini. Su tahtalara vuruyor. Bir martı iskelenin babasına konup ikisine bakıyor.'],
      [N, 'Rüzgâr sana kelimeler getiriyor ama cümleler değil. Teyzenin sesi: “...sen mi?” Bir sessizlik. Öbür ses, alçak, yumuşak: “...kırk yıl...” Bir martı bağırıyor. Kelimeler dağılıyor.'],
      [N, 'Siluet göğsündeki şeyi teyzene uzatıyor. Beyaz bir şey. Katlanmış. Teyzen alıyor, lambanın ışığına tutuyor. Bir kuğu mu? Bir zarf mı? Buradan seçilmiyor.'],
      [N, 'Teyzen elindeki şeye bakarken omuzları sarsılıyor. Ağlıyor mu, gülüyor mu? Siluet elini teyzenin elinin üstüne koyuyor. Lambanın halkasına bir an bir bilek giriyor. İnce. Yaşlı. Bileğin üstünde bir zincirin ucu sallanıyor.'],
      [N, 'Merdiven on beş basamak. Tahtalar gıcırdar. Ama yaklaşırsan yüzü görebilirsin. Ya da teyzen seni görür. Ne yapacaksın?']],
      ipucu: 'Bu buluşma teyzene ait. Yaklaşırsan bir şey duyarsın; ama teyzen de seni duyar. Beklersen yalnızca onun anlatacağı kadarını bilirsin.',
      choices: [
        { t: 'Merdivenleri sessizce in, tahtaların başına kadar yaklaş', to: 'i4', set: 'yaklas_dinle', guven: { nermin: -1 } },
        { t: 'Olduğun yerde kal. Bekle.', to: 'i4', set: 'uzak_bekle', guven: { nermin: +1 } },
        { t: 'Arkanı dön. Sahil yoluna çık. Bu teyzenin masası.', to: 'i4', set: 'geri_don', guven: { nermin: +1, deniz: +1 } }] },

    i4: { set: 'iskele', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Merdivenleri iniyorsun. On üç. On dört. Son basamakta bir tahta gıcırdıyor. Siluet aynı anda kalkıyor; lambanın öbür yanına, karanlığa. Öbür merdivene doğru yürüyor. Hızlı değil; acele etmeyen birinin adımları.', 'yaklas_dinle'],
      [N, 'Yalnızca bir şey görüyorsun: bankın üstünde, sildiği yerde kalmış bir peçete. Kuğu değil. Yarım kalmış bir kuğu. Boynu henüz kalkmamış. Teyzen onu alıp çantasına koyuyor ve sana dönüp bakıyor. Kızgın değil. Hayal kırıklığı da değil.', 'yaklas_dinle'],
      [N, 'Olduğun yerde kalıyorsun. Bir saat. Saat ona kadar iki kadın bir bankta oturuyor. Konuşmuyorlar bile bazen. Sonra siluet kalkıyor, gidiyor. Teyzen bir süre daha oturuyor. Sonra merdivenleri çıkıyor. Seni sütunun gölgesinde buluyor.', 'uzak_bekle'],
      [N, 'Sahil yoluna çıkıyorsun. Bir bankta oturup bekliyorsun. Bir saat sonra teyzen merdivenleri çıkıyor. Yanına oturuyor. Bir süre konuşmuyor. Sonra başını omzuna koyuyor. Nermin Teyze ilk kez başını birinin omzuna koyuyor.', 'geri_don'],
      [N, 'Teyzenin elinde katlanmış bir kâğıt. Bir mektup. El yazısı değil; bir fotoğrafın arkası. Fotoğrafı göstermiyor. Arkasını gösteriyor. Tek satır: “Kırk yıl önce de ben çektim.”'],
      [N, 'Teyzen fotoğrafı göğsüne bastırıyor. Ön yüzünü göremiyorsun. Ama kenarından bir köşe görünüyor; siyah beyaz, eski, bir masanın kenarı ve bir peçete. Bir peçeteyle baş edemeyen bir adamın peçetesi.'],
      ['nermin', 'Biliyorum artık. Kim olduğunu. Neden yaptığını. Kırk yıldır neden yaptığını.'],
      [N, 'Kırk yıldır. Teyzen bu kelimeyi iki kez söylüyor. Kırk yıl önce bir düğünde, bir masada, biri ilk fotoğrafı çekmiş. Teyzen o fotoğrafı yıllarca bir defterin kenarında taşımış. Kimin çektiğini hiç sormadan.'],
      [N, 'Defterin kenarındaki fotoğraf. Genç bir Nermin, gür bir topuz, Masa 12. Fotoğrafın arkasında: “Yanlış masa. Doğru adam.” Bu fotoğrafı kim çekmişti? Kimse sormamıştı.', 'defter'],
      [N, 'Kırk yıl. Teyzen bunu söylerken sesi değişiyor. Bir sırrın ağırlığı değil bu. Bir sırrın hafifliği; yıllardır taşıdığı bir şeyi birinin elinden alıvermiş gibi.'],
      ['nermin', 'Ama söylemeyeceğim. Söz verdim. Tören günü kendisi söyleyecek. Herkesin önünde. Mikrofonla. Benim mikrofonumla. Bunu istedi. Ben de verdim.'],
      [N, 'Tören günü. Teyzen töreni iptal etmişti. Bunu söylerken sesinde iptal edilmiş hiçbir şey yok.'],
      ['nermin', 'Tören var. Aile grubuna yazacağım. Yüzük töreni yapılacaktır. İptal iptal edilmiştir. Ben karışırım. Kırk yıl karıştım, kırk yıl daha karışırım.'],
      [N, 'Ezgi’ye töreni sen kuracağını söylemiştin. Teyzen bunu duymuş; Ezgi ona yazmış olmalı. “Organizatör” diyor sana, gülerek. “Masa planı sende. Ama ilk masayı ben kurarım.”', 'organizator_ol'],
      [N, 'Ezgi’ye önce teyzeni ikna edeceğini söylemiştin. Teyzen bunu bilmiyor. Ama ikna olmuş. Bir bankta, bir iskelede, bir siluetin elinden.', 'teyze_ikna'],
      [N, 'Ezgi’ye töreni kendisinin kurmasını söylemiştin. Teyzen telefonuna bakıyor; Ezgi’den gelen bir fotoğraf. Çizgili bir defter, yuvarlak süslü harfler. Teyzen kendi el yazısını kızının elinde görüyor.', 'ezgi_kendi'],
      [N, 'Aklında deliller. Bir üst güverte, bir köşedeki çizgi, bir çatıdaki kuğu, bir durağın camındaki zincir, bir zarfın kokusu. Hepsi bir yere bakıyor. Ya da iki yere. Ya da hiçbir yere.'],
      [N, 'Teyzen sana bakıyor. “Sen tahmin et istersen” diyor. “Dedektifsin ya. Ben söylemem. Ama sen bilirsen benim sözüm bozulmaz.” Gözleri parlıyor. Ne diyeceksin?']],
      ipucu: 'Teyzen bir söz verdi. Ona saygı duymak, zorlamak ya da tahminini fısıldamak; her biri tören gecesine başka bir sahne hazırlar.',
      choices: [
        { t: '“Sözünü tut teyze. Tören gecesini bekleyeceğim.”', to: 'i5', set: 'soz_saygi', guven: { nermin: +1 } },
        { t: '“Söyle teyze. Bir isim. Kimseye söylemem.”', to: 'i5', set: 'soz_zorla', guven: { nermin: -1 }, toast: 'Nermin Teyze dudaklarını birbirine bastırdı.' },
        { t: 'Teyzenin kulağına bir isim fısılda', to: 'i5', set: 'soz_tahmin', guven: { nermin: +1 }, toast: 'Nermin Teyze ne evet dedi ne hayır. Gülümsedi.' }] },

    i5: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Teyzen başını sallıyor. Elini elinin üstüne koyuyor. “Kırk yıldır kimse sözümü tutmama izin vermedi” diyor. “Hep söyle dediler. Hep söyledim. Bir kere de susayım.”', 'soz_saygi'],
      [N, 'Teyzen dudaklarını birbirine bastırıyor. Bir ruj izi kalıyor. “Söz sözdür yavrum” diyor. “Senin peçetende bile öyle yazıyordu. Bir martı bile onu bozamadı.” Kalkıyor. Ama giderken elini omzunda bir an tutuyor.', 'soz_zorla'],
      [N, 'Teyzenin kulağına bir isim fısıldıyorsun. Teyzen kıpırdamıyor. Ne evet diyor ne hayır. Sonra gülümsüyor; kırk yılın en geniş gülümsemesi değil, en ince olanı. “Dedektif” diyor. Başka bir şey demiyor.', 'soz_tahmin'],
      [N, 'Teyzeni evine bırakıyorsun. Gece yarısına bir saat var. Sahil yolu ıssız; balıkçılar gitmiş, simitçi gitmiş. Yalnızca lambalar ve bir bankta oturan bir adam.'],
      [N, 'Teyzen apartmanının kapısında dönüp bir kez el sallıyor. Sonra içeri giriyor. Üçüncü katın penceresinde bir ışık yanıyor. Sonra bir ışık daha; salonun avizesi. Bir haftadır sönük olan avize.'],
      [N, 'Deniz. Gri kazak. Elinde dürbün değil; hiçbir şey. Elleri boş. Seni görünce kalkıyor. Bekliyormuş. Kaç saattir, sormuyorsun.'],
      [N, 'Bankın üstünde iki bardak çay. Biri boş, biri soğumuş. Deniz iki çay almış; birini içmiş, birini senin için bekletmiş. Soğumuş çayı sana uzatıyor. “Soğuk çay da çaydır” diyor. “Haritada sıcaklık yazmaz.”'],
      ['deniz', 'Annem dokuzda bir yere gitti. Kime gittiğini söylemedi. Ömrümde annemin akşam dokuzda bir yere gittiğini hiç görmedim. Çantasını aldı. Bir de kuğu katlamadan çıktı. Hiç kuğusuz çıkmaz.'],
      [N, 'Deniz bunu söylerken sana bakmıyor; denize bakıyor. Bir haritacının, haritasında bir boşluk gördüğündeki yüzü. Bir şeyi biliyor mu? Bilmiyor. Ama bir şeyi seziyor.'],
      [N, 'Sözleşmeyi imzalamış mı? Göğüs cebinde katlanmış bir kâğıt görüyorsun. Antetli. Deniz cebine dokunuyor. “Saat beşte” diyor. “İmzaladım. Bir yıl.” Sesi düz. Gözleri değil.', 'imza_git'],
      [N, 'Çekmecede bir kâğıt duruyor; sen biliyorsun. Deniz saat beşte kaptanı aramış. “Bir başkasını bulun” demiş. Kaptan gülmüş. “Bunu bekliyordum” demiş. Deniz bunu sana anlatırken kulakları kızarıyor.', 'imza_kal'],
      [N, 'Kaptan bir ay vermişti. Deniz o bir ayın içinde bir tören, bir sergi, bir martı ve bir madde sayıyor. Parmaklarıyla. “Bir ayda çok şey sığar” diyor. “Bir ayda bir sahte sevgili gerçek olur mesela.”', 'imza_sart'],
      [N, 'Yürümeye başlıyorsunuz. Gazinoya doğru. Lambalar birer birer geçiyor. Her lambanın altında gölgeleriniz kısalıp uzuyor; bir an yan yana, bir an iç içe.'],
      [N, 'Deniz yürürken lambaları sayıyor. On iki, on üç, on dört. Sonra saymayı bırakıyor. “Haritasız yürüyorum” diyor. “Adada öğrendim. Bir yokuşta. Biriyle.” Kimle olduğunu söylemiyor. Gerek yok.'],
      [N, 'Gazinonun önünde Deniz duruyor. Başını kaldırıp çatıya bakıyor. Bacaya. Ay bacanın arkasında. Ay ışığında bacanın ağzında beyaz bir şey kıpırdıyor. Rüzgârla. Bir bayrak gibi.'],
      ['deniz', 'Peçete. Bu bir peçete. Haritaya koyabilirim artık. Emin oldum.'],
      [N, 'Deniz bacaya bakarken başını hafifçe yana eğiyor. Bir martının başını eğişi gibi. Bir aydır martılarla uğraşan bir adam onlara benzemeye başlamış. Bunu ona söylemiyorsun. Gülümsüyorsun.'],
      ['deniz', 'Bir yıl gemide kalırsam bu bacayı bir yıl görmem. Bir yıl sonra döndüğümde yuva burada olur mu? Martılar her yıl aynı yuvaya döner. İnsanlar dönmez. Bunu bir kitapta okumuştum.'],
      [N, 'Sesi titriyor. Madde 4 yuvada. Martı onu yuvasına götürmüş, saklamış. Bir hazine gibi. Bir pazarlık payı gibi. Deniz’in eli bir an seninkine doğru kalkıyor ve havada kalıyor.'],
      [N, 'Cebindeki yarım simidi hatırlıyorsun. Martılar pazarlığa açıktır. Simit cebinde, peçete yuvada, yüzükler bir çekmecede ya da bir cepte. Tören gecesi bütün bunlar aynı yerde olacak.'],
      [N, 'Sahil yolunda kimse yok. Bir yerden, açık bir pencereden, eski bir şarkı geliyor. Nişandaki şarkı. Deniz’in eli havada. Ne yapacaksın?']],
      ipucu: 'Gece, sahil yolu, bir şarkı. Bir el havada. Ne yaparsan, tören gecesine bir adım daha taşınacak.',
      choices: [
        { t: 'Elini tut', to: 'i6', set: 'el_tut', guven: { deniz: +1 } },
        { t: 'Elini tut ve onu bir kez döndür: “Cezai şartın taksidi.”', to: 'i6', set: 'sokak_dans', guven: { deniz: +2 } },
        { t: 'Elini tutmadan yanında dur. Omzun omzuna.', to: 'i6', set: 'yan_yana', guven: { toprak: +1 } }] },

    i6: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Elini tutuyorsun. Deniz’in eli soğuk, sonra ılık. Parmakları bir an ne yapacaklarını bilmiyor; sonra biliyorlar. İkiniz de bacaya bakıyorsunuz. Kimse kimseye bakmıyor. Bu daha kolay.', 'el_tut'],
      [N, 'Elini tutup onu bir kez döndürüyorsun. Deniz döndüğü yerde sendeliyor, sonra gülüyor; kısa, burnundan. Bir kez daha dönüyor, bu sefer kendisi. Sahil yolunun ortasında, bir lambanın altında, iki kişi beceriksizce dans ediyor.', 'sokak_dans'],
      [N, 'Elini tutmuyorsun. Yanında duruyorsun; omzun omzuna. Deniz elini indiriyor. Kızmıyor. Sadece omzunu biraz daha yaklaştırıyor; bir milim. Bir haritacının sınırı bir milim kaydırması.', 'yan_yana'],
      [N, 'Telefonun titriyor. Bir mesaj. Toprak. Saat on biri geçiyor.'],
      [N, '“Galerici aradı. Otoportre olmadan sergi yok. Açılış törenden bir gece önce, değişmedi. Kemeraltı’nın ev sahibi de aradı. Cevap tören sabahı. İzmir’de, yüz yüze. Uçağım tören sabahı yedide.”'],
      [N, 'Bir mesaj daha: “Törene gelemeyeceğim. Ya da gelirsem İzmir’e gidemeyeceğim. Bunu sana sormak istemiyorum. Ama başka kime sorayım?”'],
      [N, 'Mesajın altında üç nokta beliriyor, kayboluyor, yeniden beliriyor. Toprak bir şey daha yazıyor ve siliyor. Sonunda yalnızca bir kelime düşüyor ekrana: “Henüz.” Bu şehirde herkes bu kelimeyi kullanıyor artık.'],
      [N, 'Karanlık odada deklanşöre sen basmıştın. O kare banyo edilmiş mi? Toprak bir şey yazmıyor. Mesajın altına yalnızca bir fotoğraf iliştirmiş: boş duvar. Hâlâ boş.', 'deklansor_sen'],
      [N, 'Karanlık odada on saniye birlikte durmuştunuz. Mesajın altında bir fotoğraf var: o kare. Kırmızı ışıkta, karanlık, ama iki siluet seçiliyor. Elleri birbirine değen iki siluet.', 'kadraja_gir'],
      [N, 'Karanlık odanın dışında beklemiştin. Mesajın altında bir fotoğraf: bir kapı. Aralık. Kapının önünde, merdivenin dibinde biri oturuyor. Sen. Toprak seni çekmiş, sen fark etmeden.', 'karanlikta_kal'],
      [N, 'Kafede o kahveye buluşma demiştin. Toprak bunu hatırlıyor olmalı; mesajın sonunda bir satır daha var: “Buluşmanın üçüncü bölümü İzmir’de olabilir mi?”', 'kahve_gercek'],
      [N, 'Deniz telefonuna bakmıyor. Ama ışığı görüyor; yüzüne vuran mavi ışığı. Bir şey sormuyor. Elini cebine koyuyor. Göğüs cebine. Orada ne varsa onu tutuyor.'],
      ['deniz', 'Toprak mı? Bir şey mi oldu? Söylemek zorunda değilsin. Bir haritacı her yolu bilmek zorunda değil. Bazı yollar başkalarının.'],
      [N, 'Yukarıda, gazinonun çatısında, bacanın ağzındaki beyaz şey rüzgârda bir kez daha kıpırdıyor. Sonra karanlığın içinden gri bir kanat. Martı yuvasına dönüyor.'],
      [N, 'Bekçinin kulübesinin ışığı sönüyor. Sahil yolunda yalnızca lambalar kalıyor. Bir lambanın altında bir bank. Bankın üstünde kimse yok. Ama bir şey var: katlanmış, küçük, beyaz. Rüzgârda kıpırdamıyor bu sefer; birinin üstüne taş koyduğu belli.'],
      [N, 'Deniz yaklaşıp alıyor. Bir kuğu. Taşın altında bir kâğıt: “Tören gecesi her şey yerine oturur.” Harfler gazeteden kesilmiş gibi, ayrı ayrı yapıştırılmış. Deniz gülüyor. “Annem bunu yapmaz” diyor. “Annem gazete okumaz.”'],
      [N, 'Martı bacanın kenarına konuyor. Peçeteyi gagasıyla düzeltiyor. Yuvanın içine itiyor. Sonra başını çevirip aşağıya bakıyor. Sahil yoluna. İkinize.'],
      [N, 'Tören sabahı yedide bir uçak. Tören gecesi bir martı. Bir peçetenin içinde bir madde. Ve bir iskelede, birinin kırk yıllık sırrı. Hangisi önce?']],
      gelecek: 'Gelecek bölüm: Kadrajın Arkası. Törenden bir gece önce, Toprak’ın sergisi açılıyor. Boş duvar hâlâ boş, bir uçak bileti cepte, bir defter kurdelesinden kurtulmak üzere.' }
  }
};
