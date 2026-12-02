import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aşk-ı Nâtamam · 1. Sezon · Bölüm 10: "Gül Ağacına Dilek" (sezon finali)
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
    j1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 10 · Gül Ağacına Dilek', on: ['anne'], lines: [
      [N, 'Hıdrellez sabahı mandalda üç not hâlâ asılı; gece boyunca indirmedin. Sabah rüzgârı onları birbirine çarptırıyor: bir mandalın ağzında üç kâğıt, birbirine bir şey fısıldıyor gibi.'],
      [N, 'Altı ay önce bu pencereden ilk baktığında karşıda yarım bir şarkı, yeşil bir perde ve bir metronom vardı. Bugün karşıda bir adam, pervazda bir kavanoz sarı mandal ve bir yıl, ya da bir ömür var.'],
      [N, 'Annen mutfakta; bu sabah ıhlamur değil, Telve’nin harmanından kahve yapıyor. Fincanı önüne bir kurabiyeyle koyuyor; bunu Deniz’den öğrenmiş, kenarını yakmayı ise henüz öğrenememiş.'],
      [N, 'Annen dün gece cebine koyduğu kâğıdı bu sabah gül ağacına asılmak üzere masaya bırakmış. Katlanmış kâğıdın üstünde annenin el yazısıyla tek bir kelime var: Kalmak.'],
      [N, 'Annen Eskişehir’deki evi satışa çıkardı. Kâmil Bey bu akşam Almanya’dan bizzat toplantıya gelecek ve kararını orada verecek. Annen sabahtan beri elindeki dosyayı üç kere açıp kapattı.', 'anne_ev'],
      [N, 'Annen ve sen, yarı yarıya. Kâmil Bey iki kadının kavgasına bayıldığını söylemişti; bu akşam o kavganın sonucunu görecek.', 'anne_birlikte'],
      [N, '“Kiracı kalabilirim” demiştin. Annen dosyayı kapattı, ama Kâmil Bey’in telefonunu silmedi; bu sabah bir kere bakıp yine kapattı.', 'anne_hayir'],
      [N, 'Yokuşta Hıdrellez hazırlığı var. Fırının yanındaki bahçede Hüsnü Efendi gül ağacının dallarına kırmızı kurdeleler bağlıyor, çocuklar kâğıtlarına bir ev, bir köpek, bir anne çiziyor. Remzi bakkalın önüne gece üstünden atlanacak bir ateş çukuru kazılmış.'],
      [N, 'Telve’nin tahtasında tek kelime var: “Bugün.” Altında bir gül, bir mandal, bir kolon. Deniz bütün gece uyumamış; tahtanın kenarında bir sürü silinmiş başlangıç duruyor.'],
      [N, 'Karşı pencerede Aras var; bavulu kapının yanında, Viyana’ya beş gün kalmış. Bavulu Hıdrellez’den önce hazırlamış; gidecek de olsa, gitmeyecek de olsa.', 'aras_imza'],
      [N, 'Karşı pencerede Aras var. Sözleşmenin dört parçası pervazda, mandal kavanozunun altında duruyor. Lale’den Viyana’dan bir kartpostal gelmiş; arkasında: “Tahtaya adını yazdırdım. Almanca.”', 'aras_yirt'],
      [N, 'Karşı pencerede Aras var. “Karar verdim” demişti ve hâlâ ne karar verdiğini söylemedi. Bu sabah pencerede bir nota kâğıdına bir şey yazıyor, ama senin görebileceğin açıdan değil.', 'aras_kendi'],
      [N, 'İki numaranın kapısı açık; Ege paftaları son kez kontrol ediyor, kurdele bağlı. Kahvesini merdivende, Telve’nin fincanında içiyor: sade, şekersiz.'],
      [N, 'Bayram Bey bir numaranın kapısında, tekerlekli sandalyesinde güneşleniyor; şapkası başında, düdüğü boynunda, seyir defteri kucağında. Bu akşam herkesin önünde konuşacak mı? Kimse bilmiyor; belki kendisi de.'],
      [N, 'Nermin Hanım’ın perdesi açık ve kendisi kucağında Paşa’yla pencerede. Lacivert elbisesini giymiş, broşunu takmış; saat daha sabahın dokuzu.'],
      [N, 'Toplantı akşam yedide, gül ağacı gece yarısında; arada koca bir gün var. Bu son günün ilk saatini kime vereceksin?']],
      ipucu: 'Son günün sabahı. İlk kimin kapısını çalarsan, akşam o kişinin sesi seninkine eşlik edecek.',
      choices: [
        { t: 'Bir numaraya in. Bayram Bey’in tekerlekli sandalyesinin yanına otur.', to: 'j1b', set: 'sabah_bayram', guven: { nermin: +1 } },
        { t: 'Dört numaranın zilini çal. Nermin Hanım’a gelinlik sorma; yalnızca kahve götür.', to: 'j1b', set: 'sabah_nermin', guven: { nermin: +1, aras: +1 } },
        { t: 'İki numaranın merdivenine, Ege’nin yanına otur. Paftaları birlikte sar.', to: 'j1b', set: 'sabah_ege', guven: { ege: +1 } }] },

    j1b: { set: 'apartman', mood: 'apartman', bolum: 'Yedi numara · İkindi', on: ['anne'], lines: [
      [N, 'Bayram Bey’in yanında bir saat oturuyorsun ve hiç konuşmuyorsunuz. Sonunda Bayram Bey düdüğünü boynundan çıkarıp avucuna bırakıyor: “Akşam bunu bana geri ver. Vermezsen konuşmam. Verirsen konuşurum.”', 'sabah_bayram'],
      [N, 'Nermin Hanım kahveyi alıyor, önce sana, sonra kahveye bakıyor: “Gelinlik sormadın. Sormayan birine anlatılır.” Ve anlatıyor: altmış dört yazını, mandalı ağzında tuttuğunu, Ankara’yı. Sonunda tek bir cümle: “Bu akşam Bayram’ı yalnız bırakma.”', 'sabah_nermin'],
      [N, 'Paftaları Ege’yle birlikte sarıyorsunuz; Ege’nin elleri seninkilerin üstünden geçiyor ve kurdele her seferinde biraz daha sıkılaşıyor. “Kaybedersek” diyor, “bunları Lizbon’a götürmem. Burada bırakırım. Bir bina kurtulmasa da çizimi kalsın.”', 'sabah_ege'],
      [N, 'İkindi oluyor ve yedi numaranın salonu güneşle doluyor. Mayıs ışığı yüksek tavanlara vuruyor; altı ay önce koliler arasında gördüğün çatlak sıva bugün bir haritadan çok bir el yazısına benziyor.'],
      [N, 'Annen babaannenin dolabının önünde. Dolabın en üst rafında üç şey var: beş yaldızlı bardak, paslı teneke kutu ve bir mendilin içinde, kenarı kırık, mavi bir nazarlık.'],
      [N, 'Nazarlığı annen buldu; kış boyunca dolabın arkasında, bir çekmecenin dibindeymiş. Otuz yıl önce bavuluyla çarpıp kırdığı nazarlık; Saniye Hanım atmamış.'],
      ['anne', 'Hıdrellez’de babaannen gül ağacının dibine bir şey gömerdi. Her yıl başka bir şey. Bir yıl bir yüzük, bir yıl bir anahtar, bir yıl bir mektup. Dilek asmazdı; dilek gömerdi.'],
      ['anne', 'Kime sorsam ne gömdüğünü bilmezdi. Yalnızca Nermin bilirdi. Bu sabah sordum. Bir yıl bir mandal gömmüş, dedi. Sarı. Karşı pencerenin ipinden düşen ikinci mandal.'],
      [N, 'İkinci mandal. İpin ortasında hep bir tane vardı; demek bir zamanlar iki taneymiş. Biri düşmüş ve babaannen onu gül ağacının dibine gömmüş.'],
      [N, 'Annen önce rafa, sonra sana bakıyor. Bu gece babaannen adına ağacın dibine bir şey götürmek istiyor; ama neyi götüreceğine karar vermeyi sana bırakıyor.'],
      [N, 'Altı ay önce olsa annen bunu sana bırakmazdı; bir kutuya koyar, bir çekmeceye kaldırır, bir gün sonra söylerdi. Bugün soruyor. Zamanında.'],
      [N, 'Yaldızlı bardaklar; her biri bir yıl, biri kırık, beşi sağlam. Teneke kutu; bir yazın bütün notları ve kapağın içinde babaannenin son satırı. Kırık nazarlık; bir gelinin bavulu, bir kayınvalidenin affı.'],
      [N, 'Dışarıdan Hüsnü Efendi’nin sesi geliyor; gül ağacına kurdele bağlarken kendi kendine bir türkü söylüyor. Annen pencereyi aralayıp dinliyor; bu türküyü bildiği yüzünden belli.'],
      [N, 'Rafta üç şey var; ağacın dibine bir tanesi gidecek. Hangisi?']],
      ipucu: 'Babaannenin adına ağaca bir şey götüreceksin. Seçtiğin şey, bu gecenin kimin hatırasıyla açılacağını belirleyecek.',
      choices: [
        { t: 'Beş yaldızlı bardaktan birini al: “Bu yılın bardağı kırılmıştı. Yerine bu.”', to: 'j2', set: 'emanet_bardak', guven: { nermin: +1, deniz: +1 } },
        { t: 'Teneke kutuyu al: “Notlar ağacın dibinde değil, ağacın dalında olmalı. Bu gece okunsunlar.”', to: 'j2', set: 'emanet_kutu', guven: { aras: +1 } },
        { t: 'Kırık nazarlığı al ve annenin avucuna koy: “Bunu sen göm, anne. Senin kırdığın, senin affın.”', to: 'j2', set: 'emanet_nazarlik', guven: { nermin: +1, ege: +1 } }] },

    j2: { set: 'kafe', mood: 'gergin', bolum: 'Telve · Son toplantı · 19.00', on: ['nermin', 'husnu', 'bayram', 'ege', 'defne', 'kamil', 'aras', 'deniz'], lines: [
      [N, 'Annen bardağı iki eliyle alıp yaldızlı çizgiye parmağıyla dokunuyor: “Bu yılın bardağı. Kırılan yerine.” Bardağı bir mendile sarıp çantasına koyuyor.', 'emanet_bardak'],
      [N, 'Teneke kutuyu koltuğunun altına alıyorsun. Annen kapağın içindeki satırı bir kere daha okuyor: “Hâlâ bekliyor. S.” Sonra kapağı bir uyuyanı uyandırmamak ister gibi usulca kapatıyor.', 'emanet_kutu'],
      [N, 'Kırık nazarlığı avucuna alıyorsun. Annen onu görünce otuz yıllık bir utancın gülüşüyle gülüyor: “Kırık olan daha çok korur. Saniye Hanım öyle demişti. Bu gece bir binayı korusun bari.”', 'emanet_nazarlik'],
      [N, 'Akşam yedide Telve’nin masaları son kez yan yana çekiliyor. Bu sefer sandalyeler yetmiyor; ikizler tezgâhın üstüne oturmuş, Remzi ve fırıncı kapıda ayakta. Bütün sokak içeride.'],
      [N, 'Masanın başında, önünde gümüş zil ve kırmızı kapaklı aidat defteriyle Nermin Hanım oturuyor. Yılbaşı gecesi istifa etmişti; ama bu akşam kimse onu masanın başından kaldırmaya cesaret edemiyor.'],
      [N, 'Geçici yönetici sensin ve defteri sabah ona geri verdin. Masanın başına o oturdu; sen de sağ yanına.', 'yonetici_sen'],
      [N, 'Hüsnü Efendi tutanak defterini açmış, kalemi kulağının arkasında. Bıyığını bugün özenle taramış ve askıda kalpten çıkan notu cebinde taşıyor.'],
      [N, 'Masanın öbür ucunda Defne ve yanında gri takımlı yatırımcı var. Defne’nin önünde dört oy pusulası duruyor: iki, üç, beş, altı. Tableti kapalı.'],
      [N, 'Ve kapıdan, son dakikada, yaşlı bir adam giriyor: tüylü yeşil bir fötr şapka, bir yün ceket. Almanya’dan gelmiş; Kâmil Bey.'],
      ['kamil', 'İyi akşamlar. Kâmil. Yedi numara. On dört yıldır kiramı Nermin Hanım toplar, vergimi Nermin Hanım öder. Ben de bu binaya bir kere bile gelmedim. Ayıp. Bu akşam geldim.'],
      [N, 'Kâmil Bey seni görünce şapkasını çıkarıyor; kiracısının yüzünü ilk kez görüyor.'],
      ['kamil', 'Siz misiniz? Kiracım ne derse o dediğim kişi? Annenizle iki kere konuştum. İki kadın, bir daire. Çok eğlendim.'],
      [N, 'Aras tezgâhın yanında ayakta; dükkânın oyu onda. Deniz tezgâhın arkasında; oyu yok, ama bu akşam herkesten çok o konuşacakmış gibi bir yüzü var.'],
      [N, 'Ege paftalar kolunun altında, kapının yanında duruyor. Bayram Bey tekerlekli sandalyesinde, masanın köşesinde; seyir defteri kucağında, elleri defterin üstünde.'],
      [N, 'Kerem Telve’nin köşesinde, kavanozlarının yanında; bu akşam kavurmuyor. Annen kucağında dosyayla kapının dibinde. Muammer Bey yok; bakımevinde gece yarısını bekliyor. Nermin Hanım her beş dakikada bir saatine bakıyor.'],
      [N, 'Duvardaki cezveler yerli yerinde; altı ay önce koliye girmiş, sonra tek tek geri asılmışlardı. Bu akşam her biri bir oy, bir seyirci, bir tanık gibi duruyor.'],
      ['nermin', 'Toplantıyı açıyorum. Gündem tek madde. Bu binanın güçlendirilmesi ya da satılması. Bir de...'],
      [N, 'Nermin Hanım duruyor; Kâmil Bey elini kaldırmış.'],
      ['kamil', 'Pardon, Nermin Hanım. Benim bir şartım var. Kusura bakmayın, yaşlı adam şartsız oy vermez.'],
      ['kamil', 'Benim vekâletimle belediyeye başvuru yapıldığını yılbaşında duydum. Bir e-postadan. Nermin Hanım yaptım dedi. Ben Nermin Hanım’ı on dört yıldır tanırım. O kadın benim adıma yalan söylemez. Ama benim için yalan söyleyebilir.'],
      ['kamil', 'Kim yaptıysa söylensin. Bu binada yalanla oy vermem. Kiracım ne derse o. Ama kiracım önce gerçeği söylesin.'],
      [N, 'Bütün başlar sana dönüyor. Nermin Hanım gözlüğünü çıkarıp siliyor; Bayram Bey’in elleri defterin üstünde kenetleniyor.']],
      ipucu: 'Kâmil Bey oyunu bir gerçeğe bağladı. Önce gerçeği mi konuşursun, yoksa bu masayı doğrudan oya mı götürürsün? İkisi de bir bedel ister.',
      choices: [
        { t: '“Önce gerçek. Bu masada altı aydır bir yalan oturuyor. Kalksın.”', to: 'j3', set: 'gercek_once', guven: { nermin: +1, aras: +1 } },
        { t: '“Gerçek bir insanı korumak için söylenmiş bir yalanın içinde. Oya geçelim, Kâmil Bey. Benim oyum binadan yana.”', to: 'j3', set: 'oya_gec', guven: { nermin: +1, ege: +1 } }] },

    j3: { route: [['oya_gec', 'j4'], ['delil_seyir_defteri', 'j3a'], ['bayram_anlatti', 'j3a'], ['delil_basvuru_no', 'j3a'], ['', 'j3b']] },

    j3a: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'ege', 'husnu'], lines: [
      [N, 'Telve susuyor; Bülent bile. Masada sekiz oy, bir yalan ve bir gerçek var. Herkes senin ağzından çıkacak ismi bekliyor.'],
      [N, 'Elinde ne olduğunu düşünüyorsun: bir dilekçe tarihi, şafak, yedi kırk, elden, bütün bina için. Ve bodrumun en dibinden çekilmiş bir fotoğraf.', 'delil_dilekce'],
      [N, 'Bodrumdaki kolon: gemi tebeşiriyle çizilmiş bir çatlak, bir tarih ve küçük bir çapa.', 'delil_catlak'],
      [N, 'Gri bandın altında kalmayan tek bir rakam: daire bir.', 'delil_basvuru_no'],
      [N, 'Bir seyir defteri: “Bodrum su aldı. Kolon. Çocuklar uyuyor. Haber verilecek. Kaptan en son iner. Yedi kırk. Yapıldı.”', 'delil_seyir_defteri'],
      [N, 'İskelede, kendi bankında bir kaptanın sözü: “Sonrasını herkesin önünde anlatacağım. Bir kere söyleyeceğim; iki kere söyleyemem.”', 'bayram_anlatti'],
      [N, 'Defne’nin uçuş kartı ve fiyat listesi: şirket haberi mühürden öğrendi.', 'delil_defne_listesi'],
      [N, 'Kâmil Bey’in vekâleti; on dört yıldır Nermin Hanım’ın elinde. Bir yalan için kusursuz bir kılıf.', 'delil_vekalet'],
      [N, 'Ve sabah avucuna bırakılan bir düdük: “Akşam bunu bana geri ver.”', 'sabah_bayram'],
      [N, 'Nermin Hanım sana kırk bir yılın keskinliğiyle bakıyor; ama gözlerinin içinde bir rica var: söyleme. Ya da: söyle, artık taşıyamıyorum.']],
      ipucu: 'Elindeki deliller bir kapıyı gösteriyor. Yanlış ismi söylersen biri haksız yere suçlanır; doğru ismi söylersen biri nihayet yükünü bırakır.',
      choices: [
        { t: 'Bayram Bey’e dön: “Kaptan. Fırtına gecesinin şafağında belediyeye giden sizdiniz. Kimseyi suçlamak için değil. Herkesi kurtarmak için.”', to: 'j3c', set: ['sucla_bayram', 'gercek'], guven: { nermin: +2, aras: +1 } },
        { t: '“Nermin Hanım. Yılbaşında söylediğiniz doğruydu. Vekâlet sizdeydi.”', to: 'j3c', set: 'sucla_nermin', guven: { nermin: -2 } },
        { t: 'Defne’ye dön: “Şirketiniz iki numarayı mühürden önce aldı. Malik olarak başvuran sizdiniz.”', to: 'j3c', set: 'sucla_sirket', guven: { ege: -1, deniz: +1 } },
        { t: '“Kim olduğunu söylemeyeceğim. Bilen biliyor. Bu bina onu affetti bile.”', to: 'j3c', set: 'sucla_kimse', guven: { nermin: +1 } }] },

    j3b: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'ege', 'husnu'], lines: [
      [N, 'Telve susuyor; Bülent bile. Masada sekiz oy, bir yalan ve bir gerçek var. Herkes senin ağzından çıkacak ismi bekliyor.'],
      [N, 'Elinde ne olduğunu düşünüyorsun: bir dilekçe tarihi, şafak, yedi kırk, elden, bütün bina için. Ve bodrumun en dibinden çekilmiş bir fotoğraf.', 'delil_dilekce'],
      [N, 'Bodrumdaki kolon: gemi tebeşiriyle çizilmiş bir çatlak, bir tarih ve küçük bir çapa. Ama bu binada kim bir çapa çizmez ki?', 'delil_catlak'],
      [N, 'Defne’nin uçuş kartı ve fiyat listesi: şirket haberi mühürden öğrendi.', 'delil_defne_listesi'],
      [N, 'Kâmil Bey’in vekâleti; on dört yıldır Nermin Hanım’ın elinde.', 'delil_vekalet'],
      [N, 'Kafanda bir isim var, ama elinde onu taşıyacak bir kâğıt yok. Bir sezon boyunca bazı kapıları açmadın, bazı defterleri okumadın.'],
      [N, 'Nermin Hanım sana kırk bir yılın keskinliğiyle bakıyor. Bayram Bey’in elleri defterin üstünde kenetli ve kimse bir şey söylemiyor.']],
      ipucu: 'Elindeki deliller bir kapıyı tam göstermiyor. Bir isim söylersen biri suçlanır; söylemezsen yalan masada kalır.',
      choices: [
        { t: '“Nermin Hanım. Yılbaşında söylediğiniz doğruydu. Vekâlet sizdeydi.”', to: 'j3c', set: 'sucla_nermin', guven: { nermin: -2 } },
        { t: 'Defne’ye dön: “Şirketiniz iki numarayı mühürden önce aldı. Malik olarak başvuran sizdiniz.”', to: 'j3c', set: 'sucla_sirket', guven: { ege: -1, deniz: +1 } },
        { t: '“Kim olduğunu söylemeyeceğim. Bilmiyorum. Ama bu bina onu çoktan affetti.”', to: 'j3c', set: 'sucla_kimse', guven: { nermin: +1 } }] },

    j3c: { set: 'kafe', mood: 'gergin', on: ['nermin', 'bayram', 'defne', 'kamil', 'husnu'], lines: [
      [N, 'Bayram Bey başını kaldırıp bir süre sana, sonra Nermin Hanım’a bakıyor. Nermin Hanım’ın dudakları kıpırdıyor: sus. Bayram Bey susmuyor.', 'sucla_bayram'],
      [N, 'Sabah avucuna bıraktığı düdüğü cebinden çıkarıp masanın üstünden ona uzatıyorsun. Bayram Bey düdüğü alıp bir süre avucunda tutuyor; konuşacak.', 'sabah_bayram'],
      ['bayram', 'Evet. Ben yaptım. Fırtına gecesi bodrum su aldı. Hüsnü kova taşıyordu, ben fenerle kolona baktım. Çatlak uzamıştı. Doksan dokuzda gördüğüm çatlaklara benziyordu.', 'sucla_bayram'],
      ['bayram', 'Üçüncü katta iki çocuk uyuyordu. Ben bir gece denizdeydim ve karada kalanları kurtaramadım. Bu sefer karadaydım. Şafakta belediyeye gittim. Kimseye söylemedim; toplantıda hayır demiştim, utandım.', 'sucla_bayram'],
      ['bayram', 'Kaptan en son iner. Ama önce yolcuları indirir. Ben bunu unutmuştum. Yirmi beş yıl.', 'sucla_bayram'],
      ['bayram', 'Nermin bana kızdı. Yılbaşında bunu kendi üstüne aldı. Kırk iki yıl boyunca beni hep bir şeyden korudu. Bu sefer korunmak istemiyorum. Yolcular indi. Kaptan da inebilir artık.', 'sucla_bayram'],
      [N, 'Bayram Bey düdüğü boynuna geri takıyor, şapkasını çıkarıp kucağına koyuyor; başı ilk kez açık. Saçları bembeyaz ve inceymiş; kırk iki yıl bir şapkanın altında saklanmış bir baş.', 'sucla_bayram'],
      [N, 'Telve’nin içinde kimse kıpırdamıyor. Sonra ikizlerden kızıl saçlı olanı tezgâhtan inip Bayram Bey’in sandalyesinin önünde çömeliyor ve hiçbir şey söylemeden onun elini tutuyor.', 'sucla_bayram'],
      [N, 'Nermin Hanım ağlıyor; altmış yıldır kimse görmedi, şimdi bütün sokak görüyor. Paşa kucağından inip Bayram Bey’in tekerlekli sandalyesine atlıyor.', 'sucla_bayram'],
      ['kamil', 'İşte. Bu bina yalanla değil, böyle bir gerçekle oy verir. Kiracım ne derse o. Kiracım konuştu.', 'sucla_bayram'],
      [N, 'Nermin Hanım başını kaldırıp gözlüğünü takıyor: “Evet. Vekâlet bendeydi.” Sesi düz, gözleri Bayram Bey’de. Yalan bir kere daha masaya oturuyor ve bu sefer senin elinle.', 'sucla_nermin'],
      [N, 'Bayram Bey bir şey söylemek için ağzını açıyor, ama Nermin Hanım’ın bakışı onu susturuyor. Kâmil Bey şapkasını masaya bırakıyor: “Anladım.” Anlamadığı belli.', 'sucla_nermin'],
      [N, 'Defne tabletini açmadan sana bakıyor: “Uçuş kartımı gördün. Ya da görmedin. Fark etmez.” Yatırımcıya dönüp alçak sesle bir şey söylüyor; yatırımcı kaşlarını kaldırıyor.', 'sucla_sirket'],
      [N, 'Ege bir adım atıyor: “Değil. Defne değil.” Ama masadaki herkes bir şirkete bakıyor ve bir şirkete bakmak kolay. Kimse bir kaptana bakmıyor.', 'sucla_sirket'],
      [N, 'Kimseyi söylemiyorsun. Bayram Bey’in elleri defterin üstünde gevşiyor. Nermin Hanım sana bakıyor; teşekkür mü sitem mi, belli değil. Kâmil Bey omuz silkiyor: “Pekâlâ. Bazı binalar susmayı da bilir.”', 'sucla_kimse'],
      [N, 'Nermin Hanım zili çalıyor: oylama. Hüsnü Efendi kalemini kulağından alıyor.']],
      next: 'j4' },

    j4: { set: 'kafe', mood: 'gergin', bolum: 'Oylama', on: ['nermin', 'husnu', 'ege', 'defne', 'kamil', 'aras', 'deniz'], lines: [
      [N, 'Kâmil Bey bir süre sana bakıp gülümsüyor: “Gerçeği bilen bir kiracı. Gerçeği söylemeyen bir kiracı. Benim yaşımda bunu da anlarım.” Pusulasını önüne çekiyor.', 'oya_gec'],
      [N, 'Ege paftaları açıyor: çelik kuşaklar, yeni kolonlar, üçüncü katta bir makara. Herkes görüyor; Defne de.'],
      [N, 'Defne’nin önünde dört pusula var. Yatırımcı kulağına bir şey fısıldıyor; Defne elini kaldırıp onu susturuyor.'],
      [N, '“Eşikte bekleyenlerin binası” demiştin ona. Defne bunu hatırlıyor; yüzünden okunuyor.', 'defne_ikna'],
      [N, 'Bir kavanoz demiştin; ortak kumbara. Masanın ortasında gerçekten üçüncü işindeki Bülent’in kumbarası duruyor; içinde para değil, her dairenin, her dükkânın, her kiracının taahhüt kâğıtları var.', 'ortak_kumbara'],
      [N, 'Ege ona kolonları, ruhu anlatmış ve Defne dinlemişti. Şimdi Ege’ye bir ortağa değil, bir mimara bakar gibi bakıyor.', 'ege_halletsin'],
      [N, 'Annen elinde dosyayla kapının yanında; Kâmil Bey’e bakıyor. Kâmil Bey ona göz kırpıyor.', 'anne_ev'],
      [N, 'Annen kapının yanında. Kâmil Bey önce ona, sonra sana bakıyor ve kendi kendine, gülerek, “Yarı yarıya” diyor.', 'anne_birlikte'],
      [N, 'Hüsnü Efendi tutanağa bir şey yazmıyor, bekliyor; bıyığının ucu titriyor. Kapıcı dairesi ya bir depoya ya da bir otel lobisine dönüşecek; ya da kalacak, çünkü bir yönetici söz vermişti.', 'husnu_soz'],
      ['nermin', 'Oylama üç seçenekle. Güçlendirme: bina sarılır, herkes evinde kalır. Satış: şirketin teklifi, otel. Yeniden yapım: bina yıkılır, aynı yere, aynı sakinlerle yeni bir bina.'],
      ['nermin', 'Herkes oyunu söylesin. Yedi numaradan başlıyoruz. Kâmil Bey?'],
      ['kamil', 'Kiracım ne derse o. Ben bunu toplantıda bir kere söyledim, tutanağa yazıldı. Hüsnü Efendi, okuyun.'],
      ['husnu', 'Malik Kâmil Bey: Kiracım ne derse o. Ben karışmam. Tutanak, ekim ayı.'],
      [N, 'Bütün başlar yine sana dönüyor; ilk oy senin. Yedi numara, Saniye’nin dairesi: bir kiracının, bir malikin ve bir torunun oyu.'],
      [N, 'Aras tezgâhın yanında dükkânın oyunu bekliyor, Deniz tezgâhın arkasında oysuz. Ege kapının yanında paftalarıyla, Defne dört pusulayla. Hepsi senin ilk kelimeni bekliyor.']],
      ipucu: 'İlk oy senin. Arkasından gelecek dört oyun yönünü de belki sen belirleyeceksin; ama bir binanın kaderi tek bir oyla değil, bir sezonun bütün kararlarıyla tartılır.',
      choices: [
        { t: '“Güçlendirme. Bu bina sarılsın. Kimse evinden çıkmasın.”', to: 'j5', set: 'bina_guclendir', guven: { ege: +1, deniz: +1, nermin: +1 } },
        { t: '“Satış. Herkes payını alsın, korkmadan uyusun. Bina bir hatıra olarak kalsın.”', to: 'j5', set: 'bina_otel', guven: { ege: +1, deniz: -2, nermin: -2 } },
        { t: '“Yeniden yapım. Yıkılsın ve aynı yere, aynı pencerelerle, aynı insanlarla yeniden yapılsın.”', to: 'j5', set: 'bina_yeniden', guven: { aras: +1, nermin: -1 } }] },

    j5: { route: [['bina_otel', 'j5_otel'], ['bina_yeniden', 'j5_yeni'], ['gercek', 'j5_guc'], ['defne_ikna', 'j5_guc'], ['ortak_kumbara', 'j5_guc'], ['ege>=4', 'j5_guc'], ['', 'j5_kil']] },

    j5_guc: { set: 'kafe', mood: 'kafe', bolum: 'Güçlendirme', on: ['nermin', 'husnu', 'ege', 'defne', 'bayram', 'deniz'], lines: [
      [N, 'Bayram Bey: güçlendirme. Nermin Hanım: iki kere güçlendirme. Aras, dükkân için: güçlendirme. Dört oy. Masada bir uğultu yükseliyor, sonra herkes Defne’ye dönüyor.'],
      [N, 'Defne pusulalarına bakıyor. Yatırımcı bir şey söylüyor, Defne dinlemiyor. Sonra dört pusulayı birden masanın ortasına, kavanozun yanına koyuyor.'],
      ['defne', 'İki, üç, beş, altı. Güçlendirme. Yatırımcılarım beni kovabilir. Hesap makinem bozuldu. Ama bu binanın eşiğinde bir gece beklemiştim; bir eşik insana borç bırakır.'],
      [N, 'Yatırımcı kalkıp çıkıyor; kapının çıngırağı uzun uzun çalıyor ve kimse ona bakmıyor.'],
      [N, 'Bayram Bey’in gerçeği masaya oturduktan sonra Kâmil Bey kalkıp Bayram Bey’in elini sıkmıştı. Bu oylama o el sıkışmanın devamı gibi.', 'gercek'],
      [N, 'Nermin Hanım zili bir kere, uzun uzun çalıyor: sekiz oy, güçlendirme. Hüsnü Efendi tutanağa yazıyor; kalemi kâğıdın üstünde titriyor, ama yazı bu sefer iki kez geçmiyor.'],
      [N, 'Telve patlıyor. İkizler tezgâhtan atlıyor, Remzi kapıdan içeri bir kasa gazoz taşıyor, Kerem kavurucusunu çalıştırıyor; çekirdeklerin birinci çatlağı bir alkış gibi duyuluyor.'],
      [N, 'Ege paftaları göğsüne bastırıp gözlüğünü çıkarıyor; silmiyor, masaya bırakıp yüzünü ellerine gömüyor. Dört yıl önce bir binayı kurtarmak için gitmişti; şimdi bir binayı kurtarmak için kalmış.'],
      [N, 'Deniz tezgâhın arkasında, iki eli tezgâhın kenarında; on bir yıl. Gözlerini kapatıyor ve açtığında ilk sana bakıyor.'],
      [N, 'Hüsnü Efendi tutanağın altına kimseye göstermeden bir satır daha ekliyor, sonra sana gösteriyor: “Kapıcı kalır. Bodrum depo değil, kapıcı dairesi. Mimar Bey’in yeni çizimi.”']],
      next: 'j5c' },

    j5_kil: { set: 'kafe', mood: 'gergin', bolum: 'Dört dört', on: ['nermin', 'husnu', 'ege', 'defne', 'bayram'], lines: [
      [N, 'Bayram Bey: güçlendirme. Nermin Hanım: iki kere güçlendirme. Aras, dükkân için: güçlendirme. Senin oyunla dört. Herkes Defne’ye dönüyor.'],
      [N, 'Defne pusulalarına uzun süre bakıyor. Yatırımcı kulağına eğiliyor ve Defne gözlerini kapatıyor.'],
      ['defne', 'Dört oy satışa. Özür dilerim. Bir sebep istemiştim. Belki verdiniz, belki ben duyamadım.'],
      [N, 'Dört dört. Nermin Hanım zili havada tutuyor. Yönetmeliğe göre eşitlikte karar bir sonraki toplantıya kalır; ama bilirkişinin doksan günü yarın doluyor ve kararı belediye verecek: yıkım.'],
      [N, 'Hüsnü Efendi tutanağa yazıyor; kalemi bir yerde takılıyor ve yazıyı iki kez geçiyor. Telve’nin içinde kimse konuşmuyor.'],
      [N, 'Sonra Ege kalkıp paftaları masanın ortasına bırakıyor: “Yıkım belediyenin kararıysa, yeniden yapım bizim kararımız olur. Aynı sakinler. Aynı pencere. Aynı ip.” Kimse ne demek istediğini tam anlamıyor, ama herkes başını sallıyor.'],
      [N, 'Bina yıkılacak; ama ip, makara ve sarı mandal sökülüp saklanacak. Hüsnü Efendi bunu tutanağa ayrıca yazıyor: “Mandal kapıcıda.”']],
      next: 'j5c' },

    j5_otel: { set: 'kafe', mood: 'gergin', bolum: 'Satış', on: ['nermin', 'husnu', 'ege', 'defne', 'deniz'], lines: [
      [N, 'Telve’nin içinde biri soluğunu tutuyor. Sonra Defne dört pusulayı masaya koyuyor: satış. Senin oyunla beş; ön protokol.'],
      [N, 'Nermin Hanım zili çalmıyor; yavaşça masaya bırakıyor. Kırk bir yılın ilk ve son sessiz zili.'],
      [N, 'Deniz önlüğünü çıkarıp katlıyor ve tezgâhın üstüne bırakıyor. Duvardaki cezvelerin en küçüğünü, babaannesinin cezvesini çivisinden alıp göğsüne bastırıyor.'],
      [N, 'Ege paftaları masadan alıyor; rulo yapmıyor, bir mektup gibi katlıyor. Sana bakıyor ve bir şey söylemiyor; gerek yok.'],
      ['defne', 'Lobide bir cam fanus olacak. İçinde bir makara ve bir sarı mandal. Ege’nin fikriydi bu, aylar önce. Ben tutacağım.'],
      [N, 'Herkes payını alacak, kimse korkarak uyumayacak, bina bir hatıra olacak. Bu da bir son. Bazı sonlar soru gibi biter; bu nokta gibi bitiyor.'],
      [N, 'Hüsnü Efendi tutanağa yazıp altına bir satır ekliyor: “Kapıcı resepsiyon olmaz. Bıyığı uymaz.” En ciddi anda bile bıyığını savunuyor.']],
      next: 'j5c' },

    j5_yeni: { set: 'kafe', mood: 'kafe', bolum: 'Yeniden yapım', on: ['nermin', 'husnu', 'ege', 'defne', 'aras'], lines: [
      [N, 'Masa bir an susuyor. Yeniden yapım; kimse bu seçeneği ciddiye almamıştı, şimdi herkes ona bakıyor.'],
      [N, 'Ege paftaları çeviriyor; arkalarında kimseye göstermediği bir başka çizim var. Leylak Apartmanı yeni temeller üstünde: aynı cephe, aynı balkonlar ve üçüncü katta, iki binanın arasında bir ip.'],
      ['ege', 'Bunu da çizmiştim. Kimse istemez diye göstermedim. Bina bir yıl yok olur. Herkes bir yıl başka bir yerde kalır. Sonra herkes aynı kapıdan, aynı numarayla döner.'],
      [N, 'Defne çizime uzun süre bakıyor, sonra dört pusulasını yeniden yapıma koyuyor: “Şirket kat karşılığı yapar. Otel değil. Ev. Bu çizimle.”'],
      [N, 'Bayram Bey yeniden yapım diyor. Nermin Hanım bir an tereddüt ediyor; altmış yıldır bu duvarların içinde. Sonra o da: “Bir yıl. Altmış yıl bekledim, bir yıl beklerim.”'],
      [N, 'Aras dükkân için yeniden yapım diyor. Telve bir yıl Kerem’in Karaköy’deki dükkânına taşınıp sonra geri gelecek; tavandaki leke gidecek. Deniz bunun için önce ağlıyor, sonra gülüyor: “Yeni tavanı ilk ben ıslatırım.”'],
      [N, 'Hüsnü Efendi tutanağa yazıyor: “Yeniden yapım.” Altına: “Makara, ip, mandal kapıcıda saklanacak. Bir yıl.”']],
      next: 'j5c' },

    j5c: { set: 'kafe', mood: 'kafe', bolum: 'Toplantıdan sonra', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'Toplantı dağılıyor; sandalyeler gıcırdıyor ve Paşa, altı ay önceki gibi, masanın üstüne atlayıp tutanak defterine yatıyor. Bazı şeyler hiç değişmiyor; özellikle kediler.'],
      [N, 'Kâmil Bey şapkasını takıp annenin yanına gidiyor ve ikisi kapının dibinde alçak sesle konuşuyor. Annen bir kere gülüyor, Kâmil Bey bir kere omuz silkiyor; sonra el sıkışıyorlar. Neye, henüz kimse bilmiyor.'],
      [N, 'Defne tabletini çantasına koyuyor ve kapıya yürürken Deniz’in tezgâhının önünde duruyor. Deniz sormadan ona sütlü bir fincan uzatıyor; Defne ayakta, bir dikişte içiyor. “Güzel” diyor; Deniz başını sallıyor.'],
      [N, 'Nermin Hanım titreyen eliyle Muammer Bey’in bakımevini arıyor: “Gece yarısı gül ağacı. Bir piyano.” Hemşire bir şey diyor ve Nermin Hanım gülüyor.', 'dugun_plan'],
      [N, 'Nermin Hanım bir köşede, Bayram Bey’in sandalyesinin yanında. “Önce bina” demiştin; bina bitti, şimdi her şey. Nermin Hanım’ın elinde damgasız bir zarf var.', 'dugun_sonra'],
      [N, 'Nermin Hanım iskelede Muammer Bey’in önünde çömelmişti ve ne söylediğini duymamıştın. Bu akşam yüzük parmağında; altmış yıllık bir yüzük, yetmiş yedi yaşında bir el.', 'nermin_cevap'],
      [N, 'Kapıda üç kişi var; her biri başka bir yönden sana bakıyor ve her biri bu gecenin ilk saatini senden istiyor.'],
      [N, 'Aras tezgâhın yanında, elinde katlı bir nota kâğıdı. Yüzünde bir kararın ağırlığı mı, bir dileğin hafifliği mi var, kestiremiyorsun.'],
      [N, 'Deniz tezgâhın arkasından çıkmış; önlüğü yok, elinde babaannesinin bakır cezvesi.'],
      [N, 'Ege kapının pervazında, paftalar kolunun altında, gözlüğü yeniden takılı; cebinde bir çakıl.'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Aras’ın gözleri sana o çerçevenin içinden bakıyor.', 'hediye_aras'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Deniz’in gözleri sana Bülent’in üstündeki o çerçevenin içinden bakıyor.', 'hediye_deniz'],
      [N, 'Yılbaşında çerçeveni ona vermiştin. Ege’nin gözleri sana iki numaranın tek dolu duvarından bakıyor.', 'hediye_ege'],
      [N, 'Erguvan gecesi Deniz’in yanına gitmiştin ve Deniz bunu unutmadı; cezveyi sana doğru biraz eğiyor.', 'kavga_deniz'],
      [N, 'Erguvan gecesi Ege’nin devrilen sandalyesini kaldırmıştın ve Ege bunu unutmadı; kapının pervazından içeri bir adım atıyor.', 'kavga_ege'],
      [N, 'Erguvan gecesi kavganın yanından geçip Aras’a yürümüştün ve Aras bunu unutmadı; nota kâğıdını avucunda biraz daha sıkıyor.', 'kavga_aras'],
      [N, 'Gece yarısına daha üç saat var. Telve’nin kapısından kiminle çıkacaksın?']],
      ipucu: 'Gül ağacından önce üç saat var. Kiminle çıkarsan, o üç saat bu sezonun son sorusuna verdiğin cevabı biraz daha ağırlaştıracak.',
      choices: [
        { t: 'Aras’ın yanına git. Nota kâğıdını açmadan, birlikte yokuşa çık.', to: 'j6', set: 'cik_aras', guven: { aras: +1 } },
        { t: 'Deniz’in elinden cezveyi al. Birlikte çatıya, semavere.', to: 'j6', set: 'cik_deniz', guven: { deniz: +1 } },
        { t: 'Ege’nin koluna gir. Birlikte iskeleye in, son motorları seyret.', to: 'j6', set: 'cik_ege', guven: { ege: +1 } }] },

    j6: { set: 'bahce', mood: 'sihir', bolum: 'Gül ağacı · Gece yarısına doğru', on: ['husnu', 'nermin', 'muammer', 'anne'], lines: [
      [N, 'Aras’la yokuşu çıkıyorsunuz. Karşı binanın kapısında durup nota kâğıdını açmıyor: “Gül ağacında. Orada açacağım. Bando yok orada.” Tubalara karşı önlem almış.', 'cik_aras'],
      [N, 'Viyana’ya beş gün var. Aras bunu söylemiyor; ama yokuşun başında, iki pencerenin arasında ipe bakıp bir şey ölçüyor gibi. Bir yılı mı, bir ipi mi?', 'aras_imza'],
      [N, 'Sözleşme yırtıktı. Aras yokuşun başında, ipin altında “Burada kalıyorum” diyor; bir soru değil. Sana değil, ipe söylüyor.', 'aras_yirt'],
      [N, 'Deniz’le çatıdasınız ve semaver yanıyor. Deniz cezveyi kömürün üstüne koyuyor; kahve çatıda, semaverin ateşinde pişiyor. “Hiç denemedim. İlk kez.”', 'cik_deniz'],
      [N, 'Haziranda Karaköy’e taşınacak. Deniz bunu söylemiyor, ama çatıdan aşağı, Telve’nin tentesine bir yeri ezberler gibi bakıyor.', 'deniz_imza'],
      [N, 'Telve burada kalıyor. Deniz çatıdan aşağı, tentesine bakıp gülümsüyor; “İlk gece burada, kimse bilmez” demişti.', 'deniz_yirt'],
      [N, 'Ege’yle iskeledesiniz; son motorlar adalara gidiyor. Ege cebinden çakılı çıkarıp denize atıyor ve taş yedi kere sekiyor; dört yıldır ilk kez yedi.', 'cik_ege'],
      [N, 'Ege sayıyor, sen de sayıyorsun: yedi. İkiniz aynı anda gülmeye başlıyorsunuz.', 'cik_ege'],
      [N, 'Gece yarısına doğru herkes fırının yanındaki bahçede. Saniye Hanım’ın gül ağacı ip ışıklarla sarılmış; dallarında kırmızı kurdeleler ve yüzlerce kâğıt var: çocukların evleri, köpekleri, anneleri.'],
      [N, 'Remzi bakkalın önündeki ateş yanıyor ve ikizler el ele üstünden atlıyor. Kerem de atlıyor; sakalı tutuşacak sanıp herkes çığlık atıyor, ama tutuşmuyor. Kavurucular ateşi tanır.'],
      [N, 'Hüsnü Efendi Bayram Bey’in tekerlekli sandalyesini ateşin yanına itiyor. Bayram Bey atlayamıyor, ama elini bir dilek gibi ateşin üstünden geçiriyor; kıvılcımlar ip ışıkların arasına yükseliyor.'],
      [N, 'Ağacın dibinde Muammer Bey’in piyanosu duruyor. Aras onu bakımevinden kamyonetle getirtmiş ve Hüsnü Efendi’nin halatıyla yokuştan çıkarmışlar. Bu sefer kar yok, ama bütün sokak yine halata asıldı.', 'dugun_plan'],
      [N, 'Muammer Bey tekerlekli sandalyesinde, kolalı gömleği ve fötrüyle piyanonun yanında. Yanında lacivert elbisesi, broşu ve başında beyaz, eski, dantel bir taçla Nermin Hanım var.', 'dugun_plan'],
      [N, 'Muammer Bey ağacın altında, sandalyesinde, yanında Nermin Hanım. İkisi de bir şey bekliyor; ortada bir piyano yok, ama havada bir şarkı var.', '!dugun_plan'],
      [N, 'Annen ağacın dibine çömelip yaldızlı bardağı, bu yılın bardağını, kırılanın yerine toprağa gömüyor. Nermin Hanım yanında; ikisi birlikte toprağı düzeltiyor.', 'emanet_bardak'],
      [N, 'Teneke kutuyu ağacın dibine koyup kapağını açıyorsun: o yazın notları, çocuk harfleri, mandal izleri. Çocuklar notları tek tek alıp dallara asıyor: Karşıdan. Karşıdan. Karşıdan. Ağaç bir yazın bütün sesleriyle doluyor.', 'emanet_kutu'],
      [N, 'Annen kırık nazarlığı ağacın dibine gömüp toprağı avucuyla bastırıyor. Kalkarken dizleri, Nermin Hanım’ınkiler gibi, çıtırdıyor; iki kadın birbirine bakıp gülüyor.', 'emanet_nazarlik'],
      [N, 'Annen kendi kâğıdını ağacın en alt dalına asıyor: Kalmak. Sonra geri çekilip sana bakıyor. Senin kâğıdın hâlâ elinde ve boş.'],
      [N, 'Hüsnü Efendi ağacın yanında, elinde kalem ve bir deste boş kâğıtla herkese dağıtıyor. Sana iki tane veriyor: “Fazladan. Bazıları iki dilek tutar. Ben tutanağa yazmam.”'],
      [N, 'Notlarında yazdığına göre ağacın altında üç kişi bekliyor olacak. Saat on biri elli geçiyor; kalem elinde, iki boş kâğıt.']],
      ipucu: 'Elinde iki boş kâğıt var. Kaç dilek tutarsan, bu ağacın altındaki gecenin nasıl biteceği de o kadar karışık ya da o kadar sade olacak.',
      choices: [
        { t: 'İki kâğıda iki dilek yaz. Birinde Aras’ın, birinde Deniz’in adı. İkisini de Hüsnü Efendi’ye ver.', to: 'j7', set: 'iki_not', guven: { deniz: +1, aras: +1 } },
        { t: 'Tek bir kâğıda tek bir dilek yaz. Kimseye gösterme.', to: 'j7', set: 'tek_not', guven: { nermin: +1 } },
        { t: 'Kâğıtları boş as. Dileğini bu gece yüksek sesle söyleyeceksin.', to: 'j7', set: 'not_yok', guven: { aras: +1, deniz: +1, ege: +1 } }] },

    j7: { set: 'bahce', mood: 'sihir', bolum: 'Gece yarısı', on: ['aras', 'deniz', 'ege', 'nermin', 'muammer', 'husnu'], lines: [
      [N, 'Hüsnü Efendi iki kâğıdı alıp önlüğünün iki ayrı cebine koyuyor, sonra ikisini de çıkarıp hangisinin hangisi olduğuna bakıyor ve yine koyuyor. Bu sefer hangi cebe? Bilmiyorsun; altı ay önce de bilmiyordun. Hüsnü Efendi’nin cepleri bu sokağın en büyük gizemi.', 'iki_not'],
      [N, 'Tek kâğıda bir şey yazıp katlıyorsun; Hüsnü Efendi görmemiş gibi yapıyor. Kâğıdı parmak uçlarında uzanarak ağacın en yüksek dalına asıyorsun.', 'tek_not'],
      [N, 'Kâğıtları boş asıyorsun. Hüsnü Efendi kaşını kaldırıyor: “Boş dilek de dilektir. En pahalısı.”', 'not_yok'],
      [N, 'Saat on ikiyi vuruyor: bir yerde bir kilise çanı, bir yerde bir ezan, bir yerde bir vapur düdüğü. Bayram Bey düdüğünü ağzına götürüp bir kere, uzun uzun öttürüyor.'],
      [N, 'Gül ağacının altında, notlarında yazdığı gibi, üç kişi var.'],
      [N, 'Aras; elinde şimdi açık olan nota kâğıdı: dört nota ve bir isim. Senin adın. Altında eğik yazı: Karşıdan.'],
      [N, 'Deniz; elinde bakır cezve, çatıdan getirdiği kahve, iki fincan. Dileğini ezbere biliyor; kâğıda bile yazmamış.'],
      [N, 'Ege; elinde hiçbir şey yok. Dört yıl önce sorması gereken soruyu taşıyor; elleri boş, bir çakıl bile yok.'],
      [N, 'Ve biraz ötede, piyanonun ya da sandalyenin yanında, Muammer Bey’in mendili elinde, ucunda bir yüzükle Nermin Hanım. Altmış yıllık bir soru cevap bekliyor ve Nermin Hanım ayağa kalkacak gücü arıyor.'],
      [N, 'Aras’ın gözleri sende; bir pencerenin altında on yedi yıl bekleyen gözler.', 'aras>=3'],
      [N, 'Deniz’in gözleri sende; altı ay boyunca kenarı yanmış kurabiyeler uzatan, bir atkıyı hiç geri vermeyen gözler.', 'deniz>=3'],
      [N, 'Ege’nin gözleri sende; dört yıl geç kalmış, sonra bir kat aşağıya taşınmış gözler.', 'ege>=3'],
      [N, 'Kimse sana yaklaşmıyor; herkes bekliyor. Bu sokakta altı aydır herkes birbirini bekledi; bu gece bekleme sırası onlarda.'],
      [N, 'Annen ağacın öbür yanında elini kaldırıyor; bu bir el sallama değil, bir izin. Git, der gibi; nereye gidersen. Otuz yıl önce kimse ona bu izni vermemişti.'],
      [N, 'Hüsnü Efendi ateşin yanında bıyığını sıvazlıyor; tahmin oyununu bu gece de, kimseye söylemeden oynuyor. Kime gideceğini biliyormuş gibi bakıyor; ya da bilmiyormuş gibi. Kapıcılar ikisini de iyi yapar.'],
      [N, 'İki pencere arasındaki ip başının üstünde değil, bir sokak ötede; ama buradan da görünüyor. Sarı mandal ip ışıkların arasında altın gibi parlıyor.'],
      [N, 'Altı ay: bir kırık bardak, taşan bir küvet, bir sepet, bir teneke kutu, bir mühür, bir lodos, bir kar, bir hastane, bir erguvan. Ve hepsinin başında, ortasında ve sonunda iki pencere.'],
      [N, 'Ağacın dallarındaki kâğıtlar rüzgârda hışırdıyor: bir çocuğun evi, bir annenin kalmak dileği, bir kapıcının yazmadığı tutanak. Ve bir yerde, belki, senin adın; birinin elinde, birinin dileğinde.'],
      [N, 'Hıdrellez gecesi; dilekler asıldı. Sen nereye gidiyorsun?']],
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
