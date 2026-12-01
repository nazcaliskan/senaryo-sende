import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Karşı Pencere · 1. Sezon · Bölüm 10: "Hıdrellez" (sezon finali)
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sezonun sonlarıyla (`end`) biter.
// Mevsim: 5 Mayıs, Hıdrellez.
//
// MEKÂNLAR: 'apartman' (yedi numara, sabah j1), 'kafe' (Telve, son toplantı j2-j5), 'bahce' (fırının yanındaki bahçe,
//   Saniye Hanım'ın gül ağacı j6, j7; p_copcatan, p_nermin), 'iskele' (p_ege). Sonlar: sonlar.js.
// YENİ KARAKTER: kamil (Kâmil Bey, yedi numaranın sahibi, Almanya'dan gelir).
//
// Gizemin çözümü (j3a): riskli yapı başvurusunu Kaptan Bayram Bey yaptı. Doğru suçlama yalnızca seyir_defteri delili,
//   bayram_anlatti ya da basvuru_no delili varsa açılır (route j3).
// Önceki bölümlerden okunan bayraklar: delil_seyir_defteri / bayram_anlatti / delil_basvuru_no / delil_catlak /
//   delil_defne_listesi, defne_ikna / ortak_kumbara / ege_halletsin, anne_ev / anne_birlikte / anne_hayir, dugun_plan /
//   dugun_sonra / nermin_cevap, aras_imza / aras_yirt / aras_kendi, deniz_imza / deniz_yirt / deniz_ortak, husnu_soz,
//   yonetici_sen, hediye_aras / hediye_deniz / hediye_ege, kavga_deniz / kavga_ege / kavga_aras, sevgili_*, davet14_*.
// Bu bölümün bayrakları: sabah_bayram / sabah_nermin / sabah_ege, emanet_bardak / emanet_kutu / emanet_nazarlik, gercek_once / oya_gec, sucla_bayram / sucla_nermin /
//   sucla_sirket / sucla_kimse, gercek, bina_guclendir / bina_otel / bina_yeniden, cik_aras / cik_deniz / cik_ege,
//   iki_not / tek_not / not_yok, sec_aras / sec_deniz / sec_ege / sec_nermin / sec_yalniz.

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] },
  kerem: { ad: 'Kerem', renk: 0x6a3a1a, sac: 0x1a120c, ek: ['onluk', 'pantolon'] },
  kamil: { ad: 'Kâmil Bey', renk: 0x3a4a3a, sac: 0xb8b4ac, ek: ['sapka', 'ceket', 'biyik'] }
};

export const bolum10 = {
  start: 'j1',
  nodes: {
    j1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 10 · Hıdrellez', on: ['anne'], lines: [
      [N, 'Hıdrellez sabahı mandalda üç not hâlâ asılı. Gece boyunca indirmedin. Sabah rüzgârı onları birbirine çarptırıyor; üç kâğıt, bir mandalın ağzında, birbirine bir şey fısıldıyor gibi.'],
      [N, 'Altı ay önce bu pencereden ilk kez baktığında karşıda yarım bir şarkı, bir yeşil perde ve bir metronom vardı. Bugün karşıda bir adam, pervazda bir kavanoz sarı mandal ve bir yıl ya da bir ömür.'],
      [N, 'Annen mutfakta. Bu sabah ıhlamur değil, kahve yapıyor. Telve’nin harmanından. Fincanı önüne koyuyor; bir kurabiye ile. Deniz’den öğrenmiş.'],
      [N, 'Annen dün gece cebine bir kâğıt koymuştu. Bu sabah o kâğıt gül ağacına asılmak için masada bekliyor; katlı, üstünde annenin el yazısıyla tek kelime: Kalmak.'],
      [N, 'Annen Eskişehir’deki evi satışa çıkardı. Kâmil Bey bu akşam toplantıya gelecek; Almanya’dan, bizzat. Kararını orada verecek. Annen sabahtan beri elindeki dosyayı üç kere açıp kapattı.', 'anne_ev'],
      [N, 'Annen ve sen, yarı yarıya. Kâmil Bey iki kadının kavgasına bayıldığını söylemişti. Bu akşam o kavganın sonucunu görecek.', 'anne_birlikte'],
      [N, 'Kiracı kalabilirim demiştin. Annen dosyayı kapattı ama Kâmil Bey’in telefonunu silmedi. Bu sabah bir kere bakıp yine kapattı.', 'anne_hayir'],
      [N, 'Yokuşta Hıdrellez hazırlığı. Fırının yanındaki bahçede Hüsnü Efendi gül ağacının dallarına kırmızı kurdeleler bağlıyor. Çocuklar kâğıtlarını hazırlıyor; bir ev, bir köpek, bir anne. Remzi bakkalın önüne bir ateş çukuru kazılmış; gece üstünden atlanacak.'],
      [N, 'Telve’nin tahtasında tek kelime: Bugün. Altında bir gül, bir mandal, bir kolon. Deniz bütün gece uyumamış; tahtanın kenarında bir sürü silinmiş başlangıç var.'],
      [N, 'Karşı pencerede Aras. Bavulu kapının yanında. Viyana’ya beş gün var. Bavulu Hıdrellez’den önce hazırlamış; gidecek de olsa, gitmeyecek de olsa.', 'aras_imza'],
      [N, 'Karşı pencerede Aras. Sözleşmenin dört parçası pervazda, mandal kavanozunun altında. Lale’den bir kartpostal gelmiş; Viyana’dan. Arkasında: Tahtaya adını yazdırdım. Almanca.', 'aras_yirt'],
      [N, 'Karşı pencerede Aras. Karar verdim demişti. Hâlâ ne karar verdiğini söylemedi. Bu sabah pencerede bir nota kâğıdına bir şey yazıyor; senin görebileceğin açıyla değil.', 'aras_kendi'],
      [N, 'İki numaranın kapısı açık. Ege paftaları son kez kontrol ediyor. Kurdele bağlı. Kahvesini merdivende içiyor; sade, şekersiz. Telve’nin fincanında.'],
      [N, 'Bayram Bey bir numaranın kapısında, tekerlekli sandalyesinde. Güneşleniyor. Şapkası başında, düdüğü boynunda. Seyir defteri kucağında. Bu akşam herkesin önünde konuşacak mı? Kimse bilmiyor. Belki kendisi de.'],
      [N, 'Nermin Hanım’ın perdesi açık. Kendisi pencerede; Paşa kucağında. Lacivert elbisesini giymiş, broşunu takmış. Saat daha sabahın dokuzu.'],
      [N, 'Toplantı akşam yedide. Gül ağacı gece yarısı. Arada bütün bir gün var. Bu son günün ilk saatini kime vereceksin?']],
      ipucu: 'Son günün sabahı. İlk kimin kapısını çalarsan, akşam o kişinin sesi seninkine eşlik edecek.',
      choices: [
        { t: 'Bir numaraya in. Bayram Bey’in tekerlekli sandalyesinin yanına otur.', to: 'j1b', set: 'sabah_bayram', guven: { nermin: +1 } },
        { t: 'Dört numaranın zilini çal. Nermin Hanım’a gelinlik sorma; yalnızca kahve götür.', to: 'j1b', set: 'sabah_nermin', guven: { nermin: +1, aras: +1 } },
        { t: 'İki numaranın merdivenine, Ege’nin yanına otur. Paftaları birlikte sar.', to: 'j1b', set: 'sabah_ege', guven: { ege: +1 } }] },

    j1b: { set: 'apartman', mood: 'apartman', bolum: 'Yedi numara · İkindi', on: ['anne'], lines: [
      [N, 'Bayram Bey’in yanında bir saat oturuyorsun. Bir şey konuşmuyorsunuz. Sonunda Bayram Bey düdüğünü boynundan çıkarıp avucuna bırakıyor. “Akşam bunu bana geri ver,” diyor. “Vermezsen konuşmam. Verirsen konuşurum.”', 'sabah_bayram'],
      [N, 'Nermin Hanım kahveyi alıyor. Sana bakıyor, sonra kahveye. “Gelinlik sormadın,” diyor. “Sormayan birine anlatılır.” Ve anlatıyor: altmış dört yazını, mandalı ağzında tuttuğunu, Ankara’yı. Sonunda tek cümle: “Bu akşam Bayram’ı yalnız bırakma.”', 'sabah_nermin'],
      [N, 'Paftaları Ege’yle birlikte sarıyorsunuz. Ege’nin elleri seninkilerin üstünden geçiyor; kurdele her seferinde biraz daha sıkı. “Kaybedersek,” diyor, “bunları Lizbon’a götürmem. Burada bırakırım. Bir bina kurtulmasa da çizimi kalsın.”', 'sabah_ege'],
      [N, 'İkindi. Yedi numaranın salonu güneşle dolu. Mayıs ışığı yüksek tavanlara vuruyor; altı ay önce koliler arasında gördüğün çatlak sıva bugün bir haritadan çok bir el yazısına benziyor.'],
      [N, 'Annen babaannenin dolabının önünde. Dolabın en üst rafında üç şey var: beş yaldızlı bardak, paslı teneke kutu ve bir mendilin içinde, kenarı kırık, mavi bir nazarlık.'],
      [N, 'Nazarlığı annen buldu. Kış boyunca dolabın arkasında, bir çekmecenin dibinde. Otuz yıl önce bavuluyla çarpıp kırdığı nazarlık. Saniye Hanım atmamış.'],
      ['anne', 'Hıdrellez’de babaannen gül ağacının dibine bir şey gömerdi. Her yıl başka bir şey. Bir yıl bir yüzük, bir yıl bir anahtar, bir yıl bir mektup. Dilek asmazdı; dilek gömerdi.'],
      ['anne', 'Kime sorsam ne gömdüğünü bilmezdi. Yalnızca Nermin bilirdi. Bu sabah sordum. Bir yıl bir mandal gömmüş, dedi. Sarı. Karşı pencerenin ipinden düşen ikinci mandal.'],
      [N, 'İkinci mandal. İpin ortasında hep bir tane vardı. Bir zamanlar iki tane olmalı. Biri düşmüş ve babaannen onu gül ağacının dibine gömmüş.'],
      [N, 'Annen rafa bakıyor. Sonra sana. Bu gece ağacın dibine babaannen adına bir şey götürmek istiyor; ama neyi götüreceğine karar vermeyi sana bırakıyor.'],
      [N, 'Altı ay önce olsa annen bunu sana bırakmazdı. Bir kutuya koyar, bir çekmeceye kaldırır, bir gün sonra söylerdi. Bugün soruyor. Zamanında.'],
      [N, 'Yaldızlı bardaklar. Her biri bir yıl; biri kırık, beşi sağlam. Teneke kutu; bir yazın bütün notları, kapağın içinde babaannenin son satırı. Kırık nazarlık; bir gelinin bavulu, bir kayınvalidenin affı.'],
      [N, 'Dışarıda Hüsnü Efendi’nin sesi; gül ağacına kurdele bağlarken kendi kendine bir türkü söylüyor. Annen pencereyi aralıyor, dinliyor. Bu türküyü biliyor; yüzünden belli.'],
      [N, 'Rafta üç şey. Ağacın dibine bir tanesi. Hangisi?']],
      ipucu: 'Babaannenin adına ağaca bir şey götüreceksin. Seçtiğin şey, bu gecenin kimin hatırasıyla açılacağını belirleyecek.',
      choices: [
        { t: 'Beş yaldızlı bardaktan birini al: “Bu yılın bardağı kırılmıştı. Yerine bu.”', to: 'j2', set: 'emanet_bardak', guven: { nermin: +1, deniz: +1 } },
        { t: 'Teneke kutuyu al: “Notlar ağacın dibinde değil, ağacın dalında olmalı. Bu gece okunsunlar.”', to: 'j2', set: 'emanet_kutu', guven: { aras: +1 } },
        { t: 'Kırık nazarlığı al ve annenin avucuna koy: “Bunu sen göm, anne. Senin kırdığın, senin affın.”', to: 'j2', set: 'emanet_nazarlik', guven: { nermin: +1, ege: +1 } }] },

    j2: { set: 'kafe', mood: 'gergin', bolum: 'Telve · Son toplantı · 19.00', on: ['nermin', 'husnu', 'bayram', 'ege', 'defne', 'kamil', 'aras', 'deniz'], lines: [
      [N, 'Annen bardağı iki eliyle alıyor. Yaldızlı çizgiye parmağıyla dokunuyor. “Bu yılın bardağı,” diyor. “Kırılan yerine.” Bardağı çantasına, bir mendile sarıp koyuyor.', 'emanet_bardak'],
      [N, 'Teneke kutuyu koltuğunun altına alıyorsun. Annen kapağın içindeki satırı bir kere daha okuyor: Hâlâ bekliyor. S. Sonra kapağı kapatıyor; usulca, bir uyuyanı uyandırmamak için kapatır gibi.', 'emanet_kutu'],
      [N, 'Kırık nazarlığı avucuna alıyorsun. Annen onu görünce gülüyor; otuz yıllık bir utancın gülüşü. “Kırık olan daha çok korur,” diyor. “Saniye Hanım öyle demişti. Bu gece bir binayı korusun bari.”', 'emanet_nazarlik'],
      [N, 'Akşam yedide Telve’nin masaları son kez yan yana. Bu sefer sandalyeler yetmiyor; ikizler tezgâhın üstüne oturmuş, Remzi ve fırıncı kapıda ayakta. Bütün sokak içeride.'],
      [N, 'Masanın başında Nermin Hanım. Gümüş zil önünde. Kırmızı kapaklı aidat defteri yanında. Yılbaşı gecesi istifa etmişti; bu akşam kimse onu masanın başından kaldırmaya cesaret edemiyor.'],
      [N, 'Geçici yönetici sensin. Defteri sabah ona geri verdin. Masanın başına o oturdu; sen sağ yanında.', 'yonetici_sen'],
      [N, 'Hüsnü Efendi tutanak defterini açmış. Kalemi kulağının arkasında. Bıyığı bugün özenle taranmış; askıda kalpten çıkan notu cebinde taşıyor.'],
      [N, 'Masanın öbür ucunda Defne. Yanında gri takımlı yatırımcı. Defne’nin önünde dört oy pusulası; iki, üç, beş, altı. Tableti kapalı.'],
      [N, 'Ve kapıdan, son dakikada, yaşlı bir adam giriyor. Yeşil bir fötr şapka, şapkanın kenarında bir tüy, bir yün ceket. Almanya’dan. Kâmil Bey.'],
      ['kamil', 'İyi akşamlar. Kâmil. Yedi numara. On dört yıldır kiramı Nermin Hanım toplar, vergimi Nermin Hanım öder. Ben de bu binaya bir kere bile gelmedim. Ayıp. Bu akşam geldim.'],
      [N, 'Kâmil Bey seni görünce şapkasını çıkarıyor. Kiracısı. Yüzünü ilk kez görüyor.'],
      ['kamil', 'Siz misiniz? Kiracım ne derse o dediğim kişi? Annenizle iki kere konuştum. İki kadın, bir daire. Çok eğlendim.'],
      [N, 'Aras tezgâhın yanında, ayakta. Dükkânın oyu onda. Deniz tezgâhın arkasında, oyu yok; ama bu akşam herkesten çok o konuşacakmış gibi bir yüzle.'],
      [N, 'Ege kapının yanında, paftalar kolunun altında. Bayram Bey tekerlekli sandalyesinde, masanın köşesinde. Seyir defteri kucağında, elleri defterin üstünde.'],
      [N, 'Kerem Telve’nin köşesinde, kavanozlarının yanında; bu akşam kavurmuyor. Annen kapının dibinde, dosya kucağında. Muammer Bey yok; bakımevinde, gece yarısını bekliyor. Nermin Hanım her beş dakikada bir saatine bakıyor.'],
      [N, 'Duvardaki cezveler yerli yerinde. Altı ay önce koliye girmişler, sonra tek tek geri asılmışlardı. Bu akşam her biri bir oy gibi, bir seyirci gibi, bir tanık gibi duruyor.'],
      ['nermin', 'Toplantıyı açıyorum. Gündem tek madde. Bu binanın güçlendirilmesi ya da satılması. Bir de...'],
      [N, 'Nermin Hanım duruyor. Kâmil Bey elini kaldırmış.'],
      ['kamil', 'Pardon, Nermin Hanım. Benim bir şartım var. Kusura bakmayın, yaşlı adam şartsız oy vermez.'],
      ['kamil', 'Benim vekâletimle belediyeye başvuru yapıldığını yılbaşında duydum. Bir e-postadan. Nermin Hanım yaptım dedi. Ben Nermin Hanım’ı on dört yıldır tanırım. O kadın benim adıma yalan söylemez. Ama benim için yalan söyleyebilir.'],
      ['kamil', 'Kim yaptıysa söylensin. Bu binada yalanla oy vermem. Kiracım ne derse o. Ama kiracım önce gerçeği söylesin.'],
      [N, 'Bütün başlar sana dönüyor. Nermin Hanım gözlüğünü çıkarıp siliyor. Bayram Bey’in elleri defterin üstünde kenetleniyor.']],
      ipucu: 'Kâmil Bey oyunu bir gerçeğe bağladı. Önce gerçeği mi konuşursun, yoksa bu masayı doğrudan oya mı götürürsün? İkisi de bir bedel ister.',
      choices: [
        { t: '“Önce gerçek. Bu masada altı aydır bir yalan oturuyor. Kalksın.”', to: 'j3', set: 'gercek_once', guven: { nermin: +1, aras: +1 } },
        { t: '“Gerçek bir insanı korumak için söylenmiş bir yalanın içinde. Oya geçelim, Kâmil Bey. Benim oyum binadan yana.”', to: 'j3', set: 'oya_gec', guven: { nermin: +1, ege: +1 } }] },

    j3: { route: [['oya_gec', 'j4'], ['delil_seyir_defteri', 'j3a'], ['bayram_anlatti', 'j3a'], ['delil_basvuru_no', 'j3a'], ['', 'j3b']] },

    j3a: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'ege', 'husnu'], lines: [
      [N, 'Telve susuyor. Bülent bile. Masada sekiz oy, bir yalan, bir gerçek. Herkes senin ağzından çıkacak ismi bekliyor.'],
      [N, 'Elinde ne var, düşünüyorsun. Bir dilekçe tarihi: şafak, yedi kırk, elden, bütün bina için. Bodrumun en dibinden bir fotoğraf.', 'delil_dilekce'],
      [N, 'Bodrumdaki kolon. Gemi tebeşiriyle çizilmiş bir çatlak, bir tarih, küçük bir çapa.', 'delil_catlak'],
      [N, 'Gri bandın altında kalmayan tek bir rakam. Daire bir.', 'delil_basvuru_no'],
      [N, 'Bir seyir defteri. Bodrum su aldı. Kolon. Çocuklar uyuyor. Haber verilecek. Kaptan en son iner. Yedi kırk. Yapıldı.', 'delil_seyir_defteri'],
      [N, 'İskelede, kendi bankında, bir kaptanın sözü: sonrasını herkesin önünde anlatacağım. Bir kere söyleyeceğim; iki kere söyleyemem.', 'bayram_anlatti'],
      [N, 'Defne’nin uçuş kartı ve fiyat listesi. Şirket haberi mühürden öğrendi.', 'delil_defne_listesi'],
      [N, 'Kâmil Bey’in vekâleti. Nermin Hanım’ın elinde on dört yıldır. Bir yalan için kusursuz bir kılıf.', 'delil_vekalet'],
      [N, 'Ve sabah avucuna bırakılan bir düdük. Akşam bunu bana geri ver, demişti.', 'sabah_bayram'],
      [N, 'Nermin Hanım sana bakıyor. Kırk bir yılın keskinliğiyle; ama gözlerinin içinde bir rica var. Söyleme. Ya da: söyle, artık taşıyamıyorum.']],
      ipucu: 'Elindeki deliller bir kapıyı gösteriyor. Yanlış ismi söylersen biri haksız yere suçlanır; doğru ismi söylersen biri nihayet yükünü bırakır.',
      choices: [
        { t: 'Bayram Bey’e dön: “Kaptan. Fırtına gecesinin şafağında belediyeye giden sizdiniz. Kimseyi suçlamak için değil. Herkesi kurtarmak için.”', to: 'j3c', set: ['sucla_bayram', 'gercek'], guven: { nermin: +2, aras: +1 } },
        { t: '“Nermin Hanım. Yılbaşında söylediğiniz doğruydu. Vekâlet sizdeydi.”', to: 'j3c', set: 'sucla_nermin', guven: { nermin: -2 } },
        { t: 'Defne’ye dön: “Şirketiniz iki numarayı mühürden önce aldı. Malik olarak başvuran sizdiniz.”', to: 'j3c', set: 'sucla_sirket', guven: { ege: -1, deniz: +1 } },
        { t: '“Kim olduğunu söylemeyeceğim. Bilen biliyor. Bu bina onu affetti bile.”', to: 'j3c', set: 'sucla_kimse', guven: { nermin: +1 } }] },

    j3b: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'ege', 'husnu'], lines: [
      [N, 'Telve susuyor. Bülent bile. Masada sekiz oy, bir yalan, bir gerçek. Herkes senin ağzından çıkacak ismi bekliyor.'],
      [N, 'Elinde ne var, düşünüyorsun. Bir dilekçe tarihi: şafak, yedi kırk, elden, bütün bina için. Bodrumun en dibinden bir fotoğraf.', 'delil_dilekce'],
      [N, 'Bodrumdaki kolon. Gemi tebeşiriyle çizilmiş bir çatlak, bir tarih, küçük bir çapa. Ama bu binada bir çapayı kim çizmez?', 'delil_catlak'],
      [N, 'Defne’nin uçuş kartı ve fiyat listesi. Şirket haberi mühürden öğrendi.', 'delil_defne_listesi'],
      [N, 'Kâmil Bey’in vekâleti. Nermin Hanım’ın elinde on dört yıldır.', 'delil_vekalet'],
      [N, 'Kafanda bir isim var ama elinde onu taşıyacak bir kâğıt yok. Bir sezon boyunca bazı kapıları açmadın; bazı defterleri okumadın.'],
      [N, 'Nermin Hanım sana bakıyor. Kırk bir yılın keskinliğiyle. Bayram Bey’in elleri defterin üstünde, kenetli. Ve kimse bir şey söylemiyor.']],
      ipucu: 'Elindeki deliller bir kapıyı tam göstermiyor. Bir isim söylersen biri suçlanır; söylemezsen yalan masada kalır.',
      choices: [
        { t: '“Nermin Hanım. Yılbaşında söylediğiniz doğruydu. Vekâlet sizdeydi.”', to: 'j3c', set: 'sucla_nermin', guven: { nermin: -2 } },
        { t: 'Defne’ye dön: “Şirketiniz iki numarayı mühürden önce aldı. Malik olarak başvuran sizdiniz.”', to: 'j3c', set: 'sucla_sirket', guven: { ege: -1, deniz: +1 } },
        { t: '“Kim olduğunu söylemeyeceğim. Bilmiyorum. Ama bu bina onu çoktan affetti.”', to: 'j3c', set: 'sucla_kimse', guven: { nermin: +1 } }] },

    j3c: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'husnu'], lines: [
      [N, 'Bayram Bey başını kaldırıyor. Bir süre sana bakıyor. Sonra Nermin Hanım’a. Nermin Hanım’ın dudakları kıpırdıyor; sus, diyor. Bayram Bey susmuyor.', 'sucla_bayram'],
      [N, 'Sabah avucuna bıraktığı düdüğü cebinden çıkarıp masanın üstünden ona uzatıyorsun. Bayram Bey düdüğü alıyor. Avucunda bir süre tutuyor. Konuşacak.', 'sabah_bayram'],
      ['bayram', 'Evet. Ben yaptım. Fırtına gecesi bodrum su aldı. Hüsnü kova taşıyordu, ben fenerle kolona baktım. Çatlak uzamıştı. Doksan dokuzda gördüğüm çatlaklara benziyordu.', 'sucla_bayram'],
      ['bayram', 'Üçüncü katta iki çocuk uyuyordu. Ben bir gece denizdeydim ve karada kalanları kurtaramadım. Bu sefer karadaydım. Şafakta belediyeye gittim. Kimseye söylemedim; toplantıda hayır demiştim, utandım.', 'sucla_bayram'],
      ['bayram', 'Kaptan en son iner. Ama önce yolcuları indirir. Ben bunu unutmuştum. Yirmi beş yıl.', 'sucla_bayram'],
      ['bayram', 'Nermin bana kızdı. Yılbaşında bunu kendi üstüne aldı. Kırk iki yıl boyunca beni hep bir şeyden korudu. Bu sefer korunmak istemiyorum. Yolcular indi. Kaptan da inebilir artık.', 'sucla_bayram'],
      [N, 'Bayram Bey düdüğü boynuna geri takıyor. Şapkasını çıkarıp kucağına koyuyor; ilk kez başı açık. Saçları bembeyaz, inceymiş. Kırk iki yıl bir şapkanın altında saklanmış bir baş.', 'sucla_bayram'],
      [N, 'Telve’nin içinde kimse kıpırdamıyor. Sonra ikizlerden biri, kızıl saçlı olanı, tezgâhtan iniyor, Bayram Bey’in sandalyesinin önüne gidip çömeliyor ve onun elini tutuyor. Hiçbir şey söylemeden.', 'sucla_bayram'],
      [N, 'Nermin Hanım ağlıyor. Altmış yıldır kimse görmedi; şimdi bütün sokak görüyor. Paşa kucağından inip Bayram Bey’in tekerlekli sandalyesine atlıyor.', 'sucla_bayram'],
      ['kamil', 'İşte. Bu bina yalanla değil, böyle bir gerçekle oy verir. Kiracım ne derse o. Kiracım konuştu.', 'sucla_bayram'],
      [N, 'Nermin Hanım başını kaldırıyor. Gözlüğünü takıyor. “Evet,” diyor. “Vekâlet bendeydi.” Sesi düz. Gözleri Bayram Bey’de. Yalan bir kere daha masaya oturuyor ve bu sefer senin elinle.', 'sucla_nermin'],
      [N, 'Bayram Bey bir şey söylemek için ağzını açıyor; Nermin Hanım’ın bakışı onu susturuyor. Kâmil Bey şapkasını masaya bırakıyor. “Anladım,” diyor. Anlamadığı belli.', 'sucla_nermin'],
      [N, 'Defne tabletini açmadan sana bakıyor. “Uçuş kartımı gördün,” diyor. “Ya da görmedin. Fark etmez.” Yatırımcıya dönüp alçak sesle bir şey söylüyor. Yatırımcı kaşlarını kaldırıyor.', 'sucla_sirket'],
      [N, 'Ege bir adım atıyor. “Değil,” diyor. “Defne değil.” Ama masadaki herkes bir şirkete bakıyor ve bir şirkete bakmak kolay. Kimse bir kaptana bakmıyor.', 'sucla_sirket'],
      [N, 'Kimseyi söylemiyorsun. Bayram Bey’in elleri defterin üstünde gevşiyor. Nermin Hanım sana bakıyor; bir teşekkür mü, bir sitem mi, belli değil. Kâmil Bey omuz silkiyor. “Pekâlâ,” diyor. “Bazı binalar susmayı da bilir.”', 'sucla_kimse'],
      [N, 'Nermin Hanım zili çalıyor. Oylama. Hüsnü Efendi kalemini kulağından alıyor.']],
      next: 'j4' },

    j4: { set: 'kafe', mood: 'gergin', bolum: 'Oylama', on: ['nermin', 'husnu', 'ege', 'defne', 'kamil', 'aras', 'deniz'], lines: [
      [N, 'Kâmil Bey bir süre sana bakıyor. Sonra gülümsüyor. “Gerçeği bilen bir kiracı,” diyor. “Gerçeği söylemeyen bir kiracı. Benim yaşımda bunu da anlarım.” Pusulasını önüne çekiyor.', 'oya_gec'],
      [N, 'Ege paftaları açıyor. Çelik kuşaklar, yeni kolonlar, üçüncü katta bir makara. Herkes görüyor. Defne de görüyor.'],
      [N, 'Defne’nin önünde dört pusula. Yatırımcı kulağına bir şey fısıldıyor. Defne elini kaldırıyor; susturuyor.'],
      [N, 'Eşikte bekleyenlerin binası, demiştin ona. Defne bunu hatırlıyor; yüzünden okunuyor.', 'defne_ikna'],
      [N, 'Bir kavanoz, demiştin. Ortak kumbara. Masanın ortasında gerçekten bir kavanoz var; Bülent’in kumbarası, üçüncü işinde. İçinde paralar değil, kâğıtlar: her dairenin, her dükkânın, her kiracının taahhüdü.', 'ortak_kumbara'],
      [N, 'Ege anlatmıştı ona; kolonları, ruhu. Defne dinlemişti. Şimdi Ege’ye bakıyor; bir ortağa değil, bir mimara.', 'ege_halletsin'],
      [N, 'Annen kapının yanında, elinde dosya. Kâmil Bey’e bakıyor. Kâmil Bey ona göz kırpıyor.', 'anne_ev'],
      [N, 'Annen kapının yanında. Kâmil Bey ona, sonra sana bakıyor. “Yarı yarıya,” diyor, kendi kendine, gülerek.', 'anne_birlikte'],
      [N, 'Hüsnü Efendi tutanağa bir şey yazmıyor. Bekliyor. Bıyığının ucu titriyor. Kapıcı dairesi bir depoya dönüşecek ya da bir otelin lobisine. Ya da kalacak; bir yönetici söz vermişti.', 'husnu_soz'],
      ['nermin', 'Oylama üç seçenekle. Güçlendirme: bina sarılır, herkes evinde kalır. Satış: şirketin teklifi, otel. Yeniden yapım: bina yıkılır, aynı yere, aynı sakinlerle yeni bir bina.'],
      ['nermin', 'Herkes oyunu söylesin. Yedi numaradan başlıyoruz. Kâmil Bey?'],
      ['kamil', 'Kiracım ne derse o. Ben bunu toplantıda bir kere söyledim, tutanağa yazıldı. Hüsnü Efendi, okuyun.'],
      ['husnu', 'Malik Kâmil Bey: Kiracım ne derse o. Ben karışmam. Tutanak, ekim ayı.'],
      [N, 'Bütün başlar yine sana dönüyor. İlk oy senin. Yedi numara. Saniye’nin dairesi. Bir kiracının oyu, bir malikin oyu, bir torunun oyu.'],
      [N, 'Aras tezgâhın yanında, kendi oyunu bekliyor; dükkân. Deniz tezgâhın arkasında, oysuz. Ege kapının yanında, paftalarıyla. Defne dört pusulayla. Hepsi senin ilk kelimeni bekliyor.']],
      ipucu: 'İlk oy senin. Arkasından gelecek dört oyun yönünü de belki sen belirleyeceksin; ama bir binanın kaderi tek bir oyla değil, bir sezonun bütün kararlarıyla tartılır.',
      choices: [
        { t: '“Güçlendirme. Bu bina sarılsın. Kimse evinden çıkmasın.”', to: 'j5', set: 'bina_guclendir', guven: { ege: +1, deniz: +1, nermin: +1 } },
        { t: '“Satış. Herkes payını alsın, korkmadan uyusun. Bina bir hatıra olarak kalsın.”', to: 'j5', set: 'bina_otel', guven: { ege: +1, deniz: -2, nermin: -2 } },
        { t: '“Yeniden yapım. Yıkılsın ve aynı yere, aynı pencerelerle, aynı insanlarla yeniden yapılsın.”', to: 'j5', set: 'bina_yeniden', guven: { aras: +1, nermin: -1 } }] },

    j5: { route: [['bina_otel', 'j5_otel'], ['bina_yeniden', 'j5_yeni'], ['gercek', 'j5_guc'], ['defne_ikna', 'j5_guc'], ['ortak_kumbara', 'j5_guc'], ['ege>=4', 'j5_guc'], ['', 'j5_kil']] },

    j5_guc: { set: 'kafe', mood: 'kafe', bolum: 'Güçlendirme', on: ['nermin', 'husnu', 'ege', 'defne', 'bayram', 'deniz'], lines: [
      [N, 'Bayram Bey: güçlendirme. Nermin Hanım: iki kere güçlendirme. Aras dükkân için: güçlendirme. Dört oy. Masada bir uğultu; sonra herkes Defne’ye dönüyor.'],
      [N, 'Defne pusulalarına bakıyor. Yatırımcı bir şey söylüyor; Defne dinlemiyor. Sonra dört pusulayı birden masaya, ortaya, kavanozun yanına koyuyor.'],
      ['defne', 'İki, üç, beş, altı. Güçlendirme. Yatırımcılarım beni kovabilir. Hesap makinem bozuldu. Ama bu binanın eşiğinde bir gece beklemiştim; bir eşik insana borç bırakır.'],
      [N, 'Yatırımcı kalkıp çıkıyor. Kapının çıngırağı uzun uzun çalıyor. Kimse ona bakmıyor.'],
      [N, 'Bayram Bey’in gerçeği masaya oturduktan sonra Kâmil Bey kalkıp Bayram Bey’in elini sıkmıştı. Bu oylama o el sıkışmanın devamı gibi.', 'gercek'],
      [N, 'Nermin Hanım zili çalıyor. Bir kere, uzun. Sekiz oy, güçlendirme. Hüsnü Efendi tutanağa yazıyor ve kalemi kâğıdın üstünde titriyor ama yazı bu sefer iki kez geçmiyor.'],
      [N, 'Telve patlıyor. İkizler tezgâhtan atlıyor. Remzi kapıdan içeri bir kasa gazoz taşıyor. Kerem kavurucusunu çalıştırıyor; çekirdeklerin birinci çatlağı bir alkış gibi.'],
      [N, 'Ege paftaları göğsüne bastırıyor. Gözlüğünü çıkarıyor. Silmiyor. Masanın üstüne bırakıp yüzünü ellerine gömüyor. Dört yıl önce bir binayı kurtarmak için gitmişti; şimdi bir binayı kurtarmak için kalmış.'],
      [N, 'Deniz tezgâhın arkasında, iki eli tezgâhın kenarında. On bir yıl. Gözlerini kapatıyor. Açtığında ilk sana bakıyor.'],
      [N, 'Hüsnü Efendi tutanağın altına bir satır daha ekliyor, kimseye göstermeden. Sonra sana gösteriyor: Kapıcı kalır. Bodrum depo değil, kapıcı dairesi. Mimar Bey’in yeni çizimi.']],
      next: 'j5c' },

    j5_kil: { set: 'kafe', mood: 'gergin', bolum: 'Dört dört', on: ['nermin', 'husnu', 'ege', 'defne', 'bayram'], lines: [
      [N, 'Bayram Bey: güçlendirme. Nermin Hanım: iki kere güçlendirme. Aras dükkân için: güçlendirme. Senin oyunla dört. Herkes Defne’ye dönüyor.'],
      [N, 'Defne pusulalarına uzun süre bakıyor. Yatırımcı kulağına eğiliyor. Defne gözlerini kapatıyor.'],
      ['defne', 'Dört oy satışa. Özür dilerim. Bir sebep istemiştim. Belki verdiniz, belki ben duyamadım.'],
      [N, 'Dört dört. Nermin Hanım zili havada tutuyor. Yönetmelik: eşitlikte karar bir sonraki toplantıya kalır. Ama bilirkişinin doksan günü yarın doluyor; belediye kararı kendisi verecek. Yıkım.'],
      [N, 'Hüsnü Efendi tutanağa yazıyor. Kalemi bir yerde takılıyor, yazıyı iki kez geçiyor. Telve’nin içinde kimse konuşmuyor.'],
      [N, 'Sonra Ege kalkıyor. Paftaları masanın ortasına bırakıyor. “Yıkım belediyenin kararıysa,” diyor, “yeniden yapım bizim kararımız olur. Aynı sakinler. Aynı pencere. Aynı ip.” Kimse ne demek istediğini tam anlamıyor ama herkes başını sallıyor.'],
      [N, 'Bina yıkılacak. Ama ip, makara ve sarı mandal sökülüp saklanacak. Hüsnü Efendi bunu tutanağa ayrıca yazıyor: Mandal kapıcıda.']],
      next: 'j5c' },

    j5_otel: { set: 'kafe', mood: 'gergin', bolum: 'Satış', on: ['nermin', 'husnu', 'ege', 'defne', 'deniz'], lines: [
      [N, 'Telve’nin içinde biri soluğunu tutuyor. Sonra Defne dört pusulayı masaya koyuyor: satış. Senin oyunla beş. Ön protokol.'],
      [N, 'Nermin Hanım zili çalmıyor. Zili masaya bırakıyor. Yavaşça. Kırk bir yılın ilk ve son sessiz zili.'],
      [N, 'Deniz önlüğünü çıkarıyor, katlıyor, tezgâhın üstüne bırakıyor. Duvardaki cezvelerden birini, en küçüğünü, babaannesinin cezvesini, çivisinden alıp göğsüne bastırıyor.'],
      [N, 'Ege paftaları masadan alıyor. Rulo yapmıyor; katlıyor, bir mektup gibi. Sana bakıyor. Bir şey söylemiyor. Gerek yok.'],
      ['defne', 'Lobide bir cam fanus olacak. İçinde bir makara ve bir sarı mandal. Ege’nin fikriydi bu, aylar önce. Ben tutacağım.'],
      [N, 'Herkes payını alacak. Kimse korkarak uyumayacak. Bina bir hatıra olacak. Bu da bir son. Bazı sonlar soru gibi biter; bu nokta gibi bitiyor.'],
      [N, 'Hüsnü Efendi tutanağa yazıyor. Altına bir satır ekliyor: Kapıcı resepsiyon olmaz. Bıyığı uymaz.']],
      next: 'j5c' },

    j5_yeni: { set: 'kafe', mood: 'kafe', bolum: 'Yeniden yapım', on: ['nermin', 'husnu', 'ege', 'defne', 'aras'], lines: [
      [N, 'Masa bir an susuyor. Yeniden yapım. Kimse bu seçeneği ciddiye almamıştı; şimdi herkes ona bakıyor.'],
      [N, 'Ege paftaları çeviriyor. Arkalarında bir başka çizim var; kimseye göstermediği. Leylak Apartmanı, yeni temeller üstünde, aynı cephe, aynı balkonlar. Ve üçüncü katta, iki binanın arasında, bir ip.'],
      ['ege', 'Bunu da çizmiştim. Kimse istemez diye göstermedim. Bina bir yıl yok olur. Herkes bir yıl başka bir yerde kalır. Sonra herkes aynı kapıdan, aynı numarayla döner.'],
      [N, 'Defne çizime bakıyor. Uzun süre. Sonra dört pusulasını yeniden yapıma koyuyor. “Şirket kat karşılığı yapar,” diyor. “Otel değil. Ev. Bu çizimle.”'],
      [N, 'Bayram Bey yeniden yapım diyor. Nermin Hanım bir an tereddüt ediyor; altmış yıldır bu duvarların içinde. Sonra o da. “Bir yıl,” diyor. “Altmış yıl bekledim, bir yıl beklerim.”'],
      [N, 'Aras dükkân için: yeniden yapım. Telve bir yıl Kerem’in Karaköy’deki dükkânına taşınacak; sonra geri gelecek. Tavandaki leke gidecek. Deniz bunun için ağlıyor; sonra gülüyor. “Yeni tavanı ilk ben ıslatırım,” diyor.'],
      [N, 'Hüsnü Efendi tutanağa yazıyor: Yeniden yapım. Altına: Makara, ip, mandal kapıcıda saklanacak. Bir yıl.']],
      next: 'j5c' },

    j5c: { set: 'kafe', mood: 'kafe', bolum: 'Toplantıdan sonra', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'Toplantı dağılıyor. Sandalyeler gıcırdıyor, Paşa masanın üstüne atlayıp tutanak defterine yatıyor. Altı ay önceki gibi. Bazı şeyler hiç değişmiyor.'],
      [N, 'Kâmil Bey şapkasını takıp annenin yanına gidiyor. İkisi kapının dibinde, alçak sesle konuşuyor. Annen bir kere gülüyor; Kâmil Bey bir kere omuz silkiyor. Sonra el sıkışıyorlar. Neye, henüz kimse bilmiyor.'],
      [N, 'Defne tabletini çantasına koyuyor. Kapıya yürürken Deniz’in tezgâhının önünde duruyor. Deniz ona sormadan bir fincan uzatıyor; sütlü. Defne fincanı alıp ayakta, bir dikişte içiyor. “Güzel,” diyor. Deniz başını sallıyor.'],
      [N, 'Nermin Hanım Muammer Bey’in bakımevini arıyor; telefonu kulağına götürürken eli titriyor. Gece yarısı gül ağacı, diyor. Bir piyano. Hemşire bir şey diyor; Nermin Hanım gülüyor.', 'dugun_plan'],
      [N, 'Nermin Hanım bir köşede, Bayram Bey’in sandalyesinin yanında. Önce bina, demiştin. Bina bitti. Şimdi her şey. Nermin Hanım’ın elinde bir zarf; damgasız.', 'dugun_sonra'],
      [N, 'Nermin Hanım iskelede Muammer Bey’in önünde çömelmişti. Ne söylediğini duymamıştın. Bu akşam yüzüğü parmağında. Altmış yıllık bir yüzük, yetmiş yedi yaşında bir el.', 'nermin_cevap'],
      [N, 'Kapıda üç kişi. Her biri bir yönden sana bakıyor; her biri bu gecenin ilk saatini senden istiyor.'],
      [N, 'Aras tezgâhın yanından. Elinde bir nota kâğıdı, katlı. Yüzünde bir şey; bir kararın ağırlığı mı, bir dileğin hafifliği mi.'],
      [N, 'Deniz tezgâhın arkasından çıkmış. Önlüğü yok. Elinde bakır cezve. Babaannesinin.'],
      [N, 'Ege kapının pervazında, paftalar kolunun altında. Gözlüğü yeniden takılı. Cebinde bir çakıl.'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Aras’ın gözleri sana o çerçevenin içinden bakıyor.', 'hediye_aras'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Deniz’in gözleri sana Bülent’in üstündeki o çerçevenin içinden bakıyor.', 'hediye_deniz'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Ege’nin gözleri sana iki numaranın tek dolu duvarından bakıyor.', 'hediye_ege'],
      [N, 'Erguvan gecesi Deniz’in yanına gitmiştin. Deniz bunu unutmadı; cezveyi sana doğru biraz eğiyor.', 'kavga_deniz'],
      [N, 'Erguvan gecesi Ege’nin sandalyesini kaldırmıştın. Ege bunu unutmadı; kapının pervazından bir adım içeri atıyor.', 'kavga_ege'],
      [N, 'Erguvan gecesi kavganın yanından geçip Aras’a yürümüştün. Aras bunu unutmadı; nota kâğıdını avucunda biraz daha sıkıyor.', 'kavga_aras'],
      [N, 'Gece yarısına daha üç saat var. Telve’nin kapısından kiminle çıkacaksın?']],
      ipucu: 'Gül ağacından önce üç saat var. Kiminle çıkarsan, o üç saat bu sezonun son sorusuna verdiğin cevabı biraz daha ağırlaştıracak.',
      choices: [
        { t: 'Aras’ın yanına git. Nota kâğıdını açmadan, birlikte yokuşa çık.', to: 'j6', set: 'cik_aras', guven: { aras: +1 } },
        { t: 'Deniz’in elinden cezveyi al. Birlikte çatıya, semavere.', to: 'j6', set: 'cik_deniz', guven: { deniz: +1 } },
        { t: 'Ege’nin koluna gir. Birlikte iskeleye in, son motorları seyret.', to: 'j6', set: 'cik_ege', guven: { ege: +1 } }] },

    j6: { set: 'bahce', mood: 'sihir', bolum: 'Gül ağacı · Gece yarısına doğru', on: ['husnu', 'nermin', 'muammer', 'anne'], lines: [
      [N, 'Aras’la yokuşu çıkıyorsunuz. Karşı binanın kapısında duruyor. Nota kâğıdını açmıyor. “Gül ağacında,” diyor. “Orada açacağım. Bando yok orada.”', 'cik_aras'],
      [N, 'Viyana’ya beş gün var. Aras bunu söylemiyor; ama yokuşun başında, iki pencerenin arasında, ipe bakıyor ve bir şey ölçüyor gibi. Bir yılı mı, bir ipi mi.', 'aras_imza'],
      [N, 'Sözleşme yırtıktı. Aras yokuşun başında, ipin altında, “Burada kalıyorum,” diyor. Soru değil. Sana değil; ipe söylüyor.', 'aras_yirt'],
      [N, 'Deniz’le çatıdasınız. Semaver yanıyor. Deniz cezveyi kömürün üstüne koyuyor; kahve çatıda, semaverin ateşinde. “Hiç denemedim,” diyor. “İlk kez.”', 'cik_deniz'],
      [N, 'Haziranda Karaköy’e taşınacak. Deniz bunu söylemiyor ama çatıdan aşağı, Telve’nin tentesine bakıyor; bir yeri ezberler gibi.', 'deniz_imza'],
      [N, 'Telve burada kalıyor. Deniz çatıdan aşağı, tentesine bakıyor ve gülümsüyor; ilk gece burada, kimse bilmez, demişti.', 'deniz_yirt'],
      [N, 'Ege’yle iskeledesiniz. Son motorlar adalara gidiyor. Ege cebinden çakılı çıkarıp denize atıyor; taş yedi kere sekiyor. Dört yıldır ilk kez yedi.', 'cik_ege'],
      [N, 'Ege sayıyor. Sen de sayıyorsun. Yedi. İkiniz aynı anda gülüyorsunuz.', 'cik_ege'],
      [N, 'Gece yarısına doğru herkes fırının yanındaki bahçede. Saniye Hanım’ın gül ağacı ip ışıklarla sarılmış. Dallarında kırmızı kurdeleler ve yüzlerce kâğıt: çocukların evleri, köpekleri, anneleri.'],
      [N, 'Remzi bakkalın önündeki ateş yanıyor. İkizler el ele üstünden atlıyor. Kerem atlıyor; sakalı tutuşacak sanıp herkes çığlık atıyor, tutuşmuyor.'],
      [N, 'Bayram Bey’in tekerlekli sandalyesini Hüsnü Efendi ateşin yanına itiyor. Bayram Bey atlayamaz; ama elini ateşin üstünden geçiriyor, bir dilek gibi. Kıvılcımlar yukarı, ip ışıkların arasına yükseliyor.'],
      [N, 'Ağacın dibinde Muammer Bey’in piyanosu. Aras onu bakımevinden kamyonetle getirtmiş; Hüsnü Efendi’nin halatıyla yokuştan çıkarmışlar. Bu sefer kar yok; ama yine bütün sokak halata asıldı.', 'dugun_plan'],
      [N, 'Muammer Bey tekerlekli sandalyesinde, piyanonun yanında. Kolalı gömlek, fötr. Yanında Nermin Hanım; lacivert elbise, broş, ve başında beyaz, eski, dantel bir taç.', 'dugun_plan'],
      [N, 'Muammer Bey ağacın altında, sandalyesinde. Nermin Hanım yanında. İkisi de bir şey bekliyor; bir piyano yok ama bir şarkı var, havada.', '!dugun_plan'],
      [N, 'Annen ağacın dibine çömelip yaldızlı bardağı toprağa gömüyor. Bu yılın bardağı. Kırılan yerine. Nermin Hanım yanında; ikisi birlikte toprağı düzeltiyor.', 'emanet_bardak'],
      [N, 'Teneke kutuyu ağacın dibine koyuyorsun ve kapağını açıyorsun. O yazın notları; çocuk harfleri, mandal izleri. Çocuklar notları tek tek alıp dallara asıyor. Karşıdan. Karşıdan. Karşıdan. Ağaç bir yazın bütün sesleriyle doluyor.', 'emanet_kutu'],
      [N, 'Annen kırık nazarlığı ağacın dibine gömüyor. Toprağı avucuyla bastırıyor. Kalkarken dizleri çıtırdıyor; Nermin Hanım’ınki gibi. İki kadın birbirine bakıp gülüyor.', 'emanet_nazarlik'],
      [N, 'Annen ağacın en alt dalına kendi kâğıdını asıyor. Kalmak. Sonra geri çekilip sana bakıyor. Senin kâğıdın hâlâ elinde. Boş.'],
      [N, 'Hüsnü Efendi ağacın yanında, elinde kalem ve bir deste boş kâğıt. Herkese dağıtıyor. Sana iki tane veriyor. “Fazladan,” diyor. “Bazıları iki dilek tutar. Ben tutanağa yazmam.”'],
      [N, 'Ağacın altında üç kişi bekliyor olacak. Notlarında öyle yazıyordu. Saat on biri elli geçiyor. Kalem elinde. İki boş kâğıt.']],
      ipucu: 'Elinde iki boş kâğıt var. Kaç dilek tutarsan, bu ağacın altındaki gecenin nasıl biteceği de o kadar karışık ya da o kadar sade olacak.',
      choices: [
        { t: 'İki kâğıda iki dilek yaz. Birinde Aras’ın, birinde Deniz’in adı. İkisini de Hüsnü Efendi’ye ver.', to: 'j7', set: 'iki_not', guven: { deniz: +1, aras: +1 } },
        { t: 'Tek bir kâğıda tek bir dilek yaz. Kimseye gösterme.', to: 'j7', set: 'tek_not', guven: { nermin: +1 } },
        { t: 'Kâğıtları boş as. Dileğini bu gece yüksek sesle söyleyeceksin.', to: 'j7', set: 'not_yok', guven: { aras: +1, deniz: +1, ege: +1 } }] },

    j7: { set: 'bahce', mood: 'sihir', bolum: 'Gece yarısı', on: ['aras', 'deniz', 'ege', 'nermin', 'muammer', 'husnu'], lines: [
      [N, 'Hüsnü Efendi iki kâğıdı alıp önlüğünün iki ayrı cebine koyuyor. Sonra ikisini de çıkarıp hangisinin hangisi olduğuna bakıyor. Sonra yine koyuyor. Bu sefer hangi cebe? Bilmiyorsun. Altı ay önce de bilmiyordun.', 'iki_not'],
      [N, 'Tek kâğıda bir şey yazıp katlıyorsun. Hüsnü Efendi görmemiş gibi yapıyor. Kâğıdı ağacın en yüksek dalına, parmak uçlarında uzanarak asıyorsun.', 'tek_not'],
      [N, 'Kâğıtları boş asıyorsun. Hüsnü Efendi kaşını kaldırıyor. “Boş dilek de dilektir,” diyor. “En pahalısı.”', 'not_yok'],
      [N, 'Saat on ikiyi vuruyor. Bir yerde bir kilise çanı, bir yerde bir ezan, bir yerde bir vapur düdüğü. Bayram Bey düdüğünü ağzına götürüp bir kere, uzun, öttürüyor.'],
      [N, 'Gül ağacının altında üç kişi. Notlarında yazdığı gibi.'],
      [N, 'Aras. Elinde nota kâğıdı, şimdi açık. Dört nota ve bir isim. Senin adın. Altında eğik yazı: Karşıdan.'],
      [N, 'Deniz. Elinde bakır cezve; çatıdan getirdiği kahve, iki fincan. Dileğini ezbere biliyor; kâğıda bile yazmamış.'],
      [N, 'Ege. Elinde bir şey yok. Dört yıl önce sorması gereken soruyu taşıyor; elleri boş, bir çakıl bile yok.'],
      [N, 'Ve biraz ötede, piyanonun ya da sandalyenin yanında, Nermin Hanım. Muammer Bey’in mendili elinde, ucunda bir yüzük. Altmış yıllık bir soru cevap bekliyor ve Nermin Hanım ayağa kalkacak gücü arıyor.'],
      [N, 'Aras’ın gözleri sende. Bir pencerenin altında on yedi yıl bekleyen gözler.', 'aras>=3'],
      [N, 'Deniz’in gözleri sende. Altı ay boyunca kenarı yanmış kurabiyeler uzatan, bir atkıyı hiç geri vermeyen gözler.', 'deniz>=3'],
      [N, 'Ege’nin gözleri sende. Dört yıl geç kalmış, sonra bir kat aşağıya taşınmış gözler.', 'ege>=3'],
      [N, 'Kimse sana yaklaşmıyor. Herkes bekliyor. Bu sokakta altı aydır herkes birbirini bekledi; bu gece bekleme sırası onlarda.'],
      [N, 'Annen ağacın öbür yanında. Elini kaldırıyor; bir el sallama değil, bir izin. Git, der gibi. Nereye gidersen. Otuz yıl önce kimse ona bu izni vermemişti.'],
      [N, 'Hüsnü Efendi ateşin yanında, bıyığını sıvazlıyor. Tahmin oyununu bu gece de oynuyor; kimseye söylemeden. Kime gideceğini biliyormuş gibi bakıyor. Ya da bilmiyormuş gibi; kapıcılar ikisini de iyi yapar.'],
      [N, 'İki pencere arasındaki ip başının üstünde değil; bir sokak ötede. Ama buradan da görünüyor. Sarı mandal, ip ışıkların arasında, altın gibi parlıyor.'],
      [N, 'Altı ay. Bir kırık bardak, taşan bir küvet, bir sepet, bir teneke kutu, bir mühür, bir lodos, bir kar, bir hastane, bir erguvan. Ve hepsinin başında, ortasında ve sonunda, iki pencere.'],
      [N, 'Ağacın dallarındaki kâğıtlar rüzgârda hışırdıyor. Bir çocuğun evi, bir annenin kalmak dileği, bir kapıcının yazmadığı tutanak. Ve bir yerde, belki, senin adın; birinin elinde, birinin dileğinde.'],
      [N, 'Hıdrellez gecesi. Dilekler asıldı. Sen nereye gidiyorsun?']],
      ipucu: 'Son karar. Kalbin kimi seçerse seçsin, o kalp de seni seçmiş olmalı. Ölçerlerin ve bütün bir sezonun kararları seni nereye taşıyacağını biliyor.',
      choices: [
        { t: 'Aras’a git. İpin öbür ucuna.', to: 'yon', set: 'sec_aras', if: 'aras>=3' },
        { t: 'Deniz’e git. Bakır cezvenin başına.', to: 'yon', set: 'sec_deniz', if: 'deniz>=3' },
        { t: 'Ege’ye git. İskeleye. Sabah dörtte motor var.', to: 'yon', set: 'sec_ege', if: 'ege>=3' },
        { t: 'Nermin Hanım’ın koluna gir, onu Muammer Bey’e götür', to: 'yon', set: 'sec_nermin', guven: { nermin: +1 } },
        { t: 'Kimseye gitme. Yokuşu çık, kendi pencerene dön.', to: 'yon', set: 'sec_yalniz' }] },

    // ---------- Yönlendirme ----------
    yon: { route: [['sec_ege', 'p_ege'], ['sec_nermin', 'p_nermin'], ['iki_not', 'yon_komik'], ['sec_aras', 'yon_aras'], ['sec_deniz', 'yon_deniz'], ['', 'p_kendin']] },
    yon_komik: { route: [['sec_yalniz', 'p_kendin'], ['', 'p_copcatan']] },
    yon_aras: { route: [['aras>=4', 'p_aras'], ['', 'p_kendin']] },
    yon_deniz: { route: [['deniz>=4', 'p_deniz'], ['', 'p_kendin']] },

    // ---------- Sonlar (metinleri sonlar.js içinde) ----------
    p_aras: { ...sonlar.p_aras },
    p_deniz: { ...sonlar.p_deniz },
    p_kendin: { ...sonlar.p_kendin },
    p_ege: { ...sonlar.p_ege },
    p_copcatan: { ...sonlar.p_copcatan },
    p_nermin: { ...sonlar.p_nermin }
  }
};
