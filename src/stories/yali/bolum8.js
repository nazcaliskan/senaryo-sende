import { N } from '../_ortak.js';

// Sırr-ı Sahil · 1. Sezon · Bölüm 8: "Kırk Yıllık İtiraf"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: bugün, hastane odası (soğuk açılış: 7. bölümün son cümlesi "Size bir şey itiraf edeceğim."; ev ve Kenan soruluyor)
// -> 1984, babaannenin gözünden: yalı (Rıfat'a not, Cevdet kasanın önünde, "Geç kalma", mutfakta anahtar) -> gazinonun
// üst katı (22.30: Nevzat'la anlaşma kâğıdı, krupiyeye ilk zarf; yan odadan aynada oyunu izlemek) -> bugüne kısa dönüş
// (BİLGİ KIRILMASI: dedeyi önce kazandıran Müzeyyen'di; kazandırma bir tuzak değil, çıkış kapısıydı; "ikinci kapı"
// büyük eldi) -> gazino 01.40 (Cevdet lavabodayken Nevzat'la; ikinci kapıya izin) -> gazinonun arka bahçesi (tek sigara,
// Vahap'ın zarfı, Nevzat'ın raporu, mendil, Rıfat'ın teklifini çınarın dibinden dinlemek) -> gazino 03.10 (üçüncü
// sandalye; "Dönmeyeceğinizi sanıyorduk."; Cevdet'e ne denildi; Rıfat'ın parası, plan elden çıkar, Nevzat kâğıdı saklar)
// -> yalı (şafak; 1986 mutfakta kırık tabak, "sen bu evin kızısın"; sonraki yıllar) -> bugün, hastane (Hatice'yi bildiği;
// hüküm; Müzeyyen'in torununa bıraktığı) -> bugün akşam, yanmış yalı: Nevzat elinde Müzeyyen'in imzalı kâğıdıyla gelir.
// Geçmiş sahnelerinde oyuncu Müzeyyen'dir (40 yaşında); {ad} ve hitaplar yalnızca bugünkü sahnelerde geçer.
//
// 3. bölümden kapatılan ipuçları: lavanta kokulu kâğıt (Müzeyyen'in kâğıdı; yırtılan sayfa Rıfat'a nottu, alttaki izde
// seçilen isim "Rıfat"), açık dolma kalem (Rıfat'a notu yazarken), Tarabya'yı bilmesi (yeri ve saati o seçti), "Geç kalma",
// Kandilli'de açılmayan telefon (ablasına "çalarsa açma" demişti), ruj izli fincan (salonun köşesinde, garson kaldırdı),
// portmantodaki trençkot (onundu; 01.40'ta aldı), lavanta mendil (bankta onun bıraktığı), Rıfat'a "bu gece burada ol"
// diyen kişi (o), "sanıyorduk" (Nevzat ve Müzeyyen). 4. bölümden: her eylül Kuzguncuk'a gelen lavanta kokulu hanım
// (her 22 Eylül Rıfat'la bir saat), "Hanım sordu ... Pazara dedim", "sen bu evin kızısın" (1986). 6. bölümden: Nevzat'ın
// kasasındaki mor mektup destesi (ilki imzasız ilk mektup; sonra her 22 Eylül "Kâğıdımı geri ver"; cevapsız).
// Açık bırakılanlar: yangını kim çıkardı, Kenan nerede (9. bölüm); senede satırı kimin eli yazdı (9. bölüm; Müzeyyen'in
// kâğıdındaki "öncelik" maddesiyle aynı fikir, el belli değil); Hatice'nin gece "almaya gittiği" şey.
//
// YENİ KARAKTER YOK. cast: 3. bölümün genç hâlleri (muzeyyen84, nevzat84, rifat, hatice_kucuk, cevdet, krupiye) aynen;
//   doktor 2. bölümden. muzeyyen ve hatice hikâyenin ana cast'ından.
// YENİ MEKÂN YOK. gazino_ust'ün bir köşesi olarak gazinocunun yan yazıhanesi (buzlu camlı kapı; aralıktan masa değil,
//   duvardaki büyük ayna görünür) ve arka merdiven anlatıda geçer; ayrı mekân gerekmez. Yangından sonraki yalı 'yali' + 'gece'.
//
// Önceki bölümlerden okunan bayraklar: ilk_sen / ilk_hatice / ilk_birlikte, kurtar_gunluk / kurtar_portre / kurtar_tapu /
// kurtar_piyano, gercegi_soyledi / yalan_soyledi, anahtar_verdi / anahtar_cepte, anahtar_masada, hile_gordu / hile_sustu /
// nevzat_izledi, gurur / nevzat_sartini_sordu, senet_cizdi / senet_bos, mendil_cepte / mendil_birakti, rifat_soz /
// rifat_mektup / rifat_ret, basucunda / kenan_cagrildi / selim_arandi, sayfa_cepte / sayfa_yerinde, odeme_defteri /
// sandik_kapali, duydu_sen / duydu_hatice / duydu_kenan, hatice_soruldu / hatice_gosterildi, senet_foto,
// nevzat_bekleyis, kagit_haticede.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   ev_soylendi / ev_saklandi / once_sen          uyanınca eve ve Kenan'a dair ona ne söylendi
//   rifata_not / rifata_plan / rifata_yalvar      1984 akşamı Rıfat'a ne kadarı söylendi (rifata_plan: Rıfat Nevzat'ın
//                                                 istediğini Müzeyyen'den öğrendi; "Sordum, ettim")
//   anlasma_imza / anlasma_cizgi / anlasma_ek     Nevzat'la anlaşma kâğıdı (Nevzat'ın 9. bölüme getirdiği kâğıt):
//                                                 olduğu gibi imzalandı / "öncelik" paragrafı çizildi / el yazısıyla
//                                                 "Bu masa bir gecelik. Cevdet'e bir daha kart verilmeyecek." eklendi
//   ikinci_kapi_evet / ikinci_kapi_bekle / ikinci_kapi_hayir   büyük ele (dört papaz) izin: evet ise Vahap'ın ikinci
//                                                 zarfını Müzeyyen verdi; bekle/hayır ise zarfı Nevzat'ın şoförü verdi
//                                                 (hayır: Nevzat Müzeyyen'e rağmen oynattı)
//   bahce_dinledi / bahce_kacti / rifat_gozgoze   Rıfat'ın teklifi: çınarın dibinden dinlendi / duyulmadı /
//                                                 Rıfat Müzeyyen'i gördü ve sustu
//   cevdete_itiraf / cevdete_yalan / cevdete_sessiz   03.20'de Cevdet'e ne denildi
//   kiz_soz / kiz_kaslar / cevdete_hatice         1986 mutfakta Hatice'ye (cevdete_hatice: Cevdet Müzeyyen'in
//                                                 bildiğini 1986'dan beri biliyordu)
//   affetti / haticeye_birak / affetmedi          itirafa torunun hükmü
//   miras_kalem / miras_alyans / miras_mektup     10. BÖLÜM İÇİN: Müzeyyen'in torununa bıraktığı (nişan dolma kalemi /
//                                                 alyansı / Nevzat'a yazıp gönderemediği kırk üçüncü mor mektup)
// Güven: dört ölçerden muzeyyen ve hatice oynar.

export const cast = {
  cevdet: { ad: 'Cevdet Karahanlı', renk: 0x2e2a36, sac: 0x2a1c14, ek: ['biyik'] },
  muzeyyen84: { ad: 'Müzeyyen', renk: 0x22305a, sac: 0x3a2418, ek: ['topuz'] },
  nevzat84: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0x1c1410, ek: ['kravat', 'biyik'] },
  rifat: { ad: 'Rıfat Efendi', renk: 0x5a4a32, sac: 0xb9b6b0, ek: ['biyik'] },
  hatice_kucuk: { ad: 'Hatice', renk: 0x3f7a5a, sac: 0x2a1c14, ek: ['uzun', 'onluk'] },
  krupiye: { ad: 'Krupiye Vahap', renk: 0x141418, sac: 0x1c1410, ek: ['kravat'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] }
};

export const bolum8 = {
  start: 'm1',
  nodes: {
    // ---------- Bugün: hastane odası, soğuk açılış ----------
    m1: { set: 'hastane', bolum: 'Bölüm 8 · Kırk Yıllık İtiraf', mood: 'safak', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Size bir şey itiraf edeceğim.'],
      [N, 'Cümle odada asılı kalıyor. Monitör aynı ritimle ötüyor ve babaannen elini bırakmıyor.'],
      [N, 'Hatice hâlâ eşikte duruyor ve babaannen onun ayakkabılarına bakıyor. “Gir Hatice. Kapıda durma. Bu söz sana da.”', 'ilk_sen'],
      [N, 'Hatice yatağın ayak ucunda, elleri çarşafın kenarında düzeltecek bir şey arıyor ama bulamıyor.', 'ilk_hatice'],
      [N, 'Yatağın iki yanındasınız ve babaannen bir terazinin kefelerine bakar gibi bir sana, bir Hatice’ye bakıyor.', 'ilk_birlikte'],
      ['muzeyyen', 'Su ver. Şimdi istiyorum.'],
      [N, 'Sesi kuru ama yüksek. Hemşire kapının camından bakıyor, babaannen ona bakmıyor; odada iki kişi var ve ikisiyle de konuşuyor.'],
      [N, 'Pipeti dudağına tutuyorsun; iki yudum alıyor, üçüncüde başını çevirip gözünü ardında kimse olmayan kapıya dikiyor.'],
      ['muzeyyen', 'Kenan nerede?'],
      [N, 'Burun kanatları açılıyor; saçındaki külü kokluyor ve ellerine, kurumuş kana, ise bakıyor.'],
      [N, 'Komodindeki defterlerin sırtlarını tek tek sayıyor: üç. Eli birine uzanıyor ve yarıda kalıyor.', 'kurtar_gunluk'],
      [N, 'Avucundaki dedenin çerçevesinden kopma yaldızlı parçaya bakıyor; gözünü kapatıp açıyor.', 'kurtar_portre'],
      [N, 'Göğsündeki kâğıdın kenarı ceketinden görünüyor ve babaannen o kenara bakıyor. Kâğıdın kimin adına olduğunu senden iyi biliyor.', 'kurtar_tapu'],
      [N, 'Cebindeki pirinç tekerleği istiyor; avucuna koyunca parmaklarıyla çeviriyor da çeviriyor.', 'kurtar_piyano'],
      [N, 'Dışarıdan bir sedye geçiyor. Babaannen gözlerini kapıdan çekip tavandaki bir su lekesine dikiyor, onu sayıyor gibi.'],
      [N, 'Hemşire dünkü orkidelerden birini içeri, komodine taşımış. Babaannen kimin getirdiğini sormuyor ama bakışı çiçekte bir saniye fazla kalıyor.'],
      [N, 'Hatice yastığı düzeltmek için eğiliyor ve babaannen onun bileğini tutup bırakmıyor; Hatice eğik kalıyor, yüzü babaannenin yüzünden bir karış uzakta.'],
      ['muzeyyen', 'Ev, {evlat}. Önce evi söyle. Sonra ben söyleyeceğim.'],
      [N, 'Doktorun sesi kulağında: eskiyi yeni sanabilir; düzeltmeyin, dinleyin. Hatice sana bakıyor ve bekliyor.']],
      ipucu: 'İtirafını senin cevabının üstüne kuracak. Bu odada yalanı en iyi kim tanır?',
      choices: [
        { t: 'Doğruyu söyle: “Ev yandı babaanne. Duvarlar ayakta. Kenan iki gündür yok.”', to: 'm2', set: 'ev_soylendi', guven: { muzeyyen: +1 }, toast: 'Babaannen gözünü kırpmadı.' },
        { t: 'Onu koru: “Ev yerinde. Kenan yolda, birazdan gelir.”', to: 'm2', set: 'ev_saklandi', guven: { muzeyyen: -1 }, toast: 'Babaannen saçındaki küle baktı.' },
        { t: '“Önce sen anlat. Bizim gecemiz bekler.”', to: 'm2', set: 'once_sen', guven: { hatice: +1 }, toast: 'Hatice sandalyeyi yatağa yaklaştırdı.' }] },

    m2: { set: 'hastane', mood: 'safak', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Yandı.', 'ev_soylendi'],
      [N, 'Tekrar etmiyor; bir hesabın son satırını okur gibi söylüyor. Sonra Kenan’ın adını bir kere fısıldıyor ve başka bir şey demiyor.', 'ev_soylendi'],
      [N, 'Babaannen başını yastığa bırakıp kelimeyi ağzında tartıyor: “Yolda.” Sonra Hatice’ye bakıyor ve Hatice gözünü kaçırıyor.', 'ev_saklandi'],
      ['muzeyyen', 'Peki. Yolda.', 'ev_saklandi'],
      ['muzeyyen', 'Akıllı çocuk. Bunu benden öğrenmedin. Dedenden de öğrenmedin. Kimden öğrendin?', 'once_sen'],
      [N, 'Cevap vermiyorsun ve babaannen gülümser gibi oluyor, ama gülümsemiyor.', 'once_sen'],
      ['muzeyyen', 'Uyanırken bir isim söylemişim. Doktor size söylemedi, değil mi? Ben söyleyeyim. Saliha.'],
      [N, 'Hatice’nin elleri çarşaftan çekiliyor. Saliha; Rıfat’ın kızı, Hatice’nin annesi. Hatice bu adı kırk yıl bir mezar taşından başka yerde okumadı.'],
      ['muzeyyen', 'Kırk iki yıldır her uyandığımda o kızı görürüm. Bu sabah da gördüm. Sonra sizi gördüm.'],
      ['muzeyyen', 'Kırk iki yıl bu odaya girmeyi bekledim. Bu odayı değil. Böyle bir odayı. Kaçamayacağım bir yatak, kapıyı kapatamayacağım bir oda.'],
      [N, 'Hatice bir şey diyecek oluyor ama babaannen başını bir kere sallıyor ve Hatice kırk yıllık bir işaretle susuyor.'],
      ['muzeyyen', 'Dinleyin. Yarıda kesmeyin. Bir yerde susarsam elimi sıkın. Devam ederim.'],
      [N, 'Gözlerini tavana dikiyor; sesi kısık ama kırk iki yıldır kafasında kurduğu cümleler yerli yerinde.'],
      ['muzeyyen', 'O yaz deden annesinin küpelerini sattı. Kumkapı’dan adamlar bahçe kapısına kadar geldi. Rıfat onları yolladı. Ben pencereden baktım.'],
      ['muzeyyen', 'Babanız on yaşındaydı. Bir gece kapıda bekleyen adamı gördü. “Anne, o amca kimi bekliyor?” dedi. “Babanı” diyemedim. “Kimseyi” dedim.'],
      ['muzeyyen', 'Ertesi sabah bir adama mektup yazdım. İmzasız. Yirmi yıllık evliliğimde yazdığım en kısa mektup.'],
      [N, 'Dinledikçe odanın sesleri, monitör, koridor, Hatice’nin nefesi, birbiri ardına çekiliyor.'],
      [N, 'Artık torun değilsin. Kırk iki yıl önce, bir eylül akşamında, kırk yaşında Müzeyyen Karahanlı’sın; yazı masanın başındasın ve kalemin kâğıdın üstünde.']],
      next: 'y1' },

    // ---------- 1984: yalı ----------
    y1: { set: 'yali', bolum: 'Eylül 1984 · Karahanlı Yalısı · 20.40', mood: 'gece', on: [], lines: [
      [N, 'Yatak odanın penceresi açık ve Boğaz’dan giren nemli rüzgârla perde bir kabarıp bir iniyor.'],
      [N, 'Yazı masanın açık çekmecesinde annenin her bayram gönderdiği açık mor, lavanta kokulu kâğıtlar var; bu yaz desteler çabuk bitti.'],
      [N, 'İlk mektubu ağustosta yazdın: bir yer, bir saat, bir cümle ve imza yok. Gerisini o adam anladı.'],
      ['muzeyyen84', '“Cevdet bu gece her şeyini ortaya koyacak. Kazan ki bir daha oynamasın.”'],
      [N, 'O adamı geçen yıl bir düğünde tanıdın; sana yalının pencerelerini, sonra piyanoyu sordu. Sabahları çaldığını kimse bilmez, o biliyordu; vapurdan duyarmış.'],
      [N, 'Masanın üstündeki mücevher kutunun kapağı açık. Çeyiz bileziklerin bir zarfta, annenden kalan iğne ve iki yüzük ikinci bir zarfta; kutuda yalnızca alyansın kutusu kaldı, alyans parmağında.'],
      [N, 'Öğleden sonra Kandilli’yi arayıp ablana tek bir şey söyledin: “Bu gece telefon çalarsa açma.” Seni tanıdığı için neden diye sormadı, yalnızca “Kaçta dönersin?” dedi; cevap veremedin.'],
      [N, 'Koridorun ucundaki oğlunun odasının kapısı aralık ve yatağın ucundan bir ayak sarkıyor; battaniyeyi yine tekmelemiş. Babası çıkarken örtsün diye örtmüyorsun. Örtecek mi?'],
      [N, 'Bu akşam başka birine, kısa, kalemi bastırarak yazıyorsun.'],
      [N, '“Rıfat. Bu gece Tarabya. Gazinonun arka bahçesi, denize inen basamaklar. İkiyi yarım geçe. Bu gece burada ol.”'],
      [N, 'Sayfayı destenin üstünden yırtıyorsun ve kenarı eğri kalıyor. Kalemin izi alttaki sayfaya geçti, bir isim; fark ediyorsun ama vaktin yok.'],
      [N, 'Aşağıdan Cevdet’in telefonda kısa, alçak sesi geliyor: “Bu gece. Evet. Geleceğim.” Ahize yerine konuyor, merdiveni çıkan ayak sesleri çalışma odasına sapıyor, kapı kapanıyor ve anahtar dönüyor.'],
      [N, 'Ajandasını kilitledi. İçine yazdığı tek kelimeyi biliyorsun, çünkü onu da sen yazdırdın.'],
      [N, 'Kalemin kapağını kapatmıyorsun. Nişanda Cevdet’e bir dolma kalem almıştın, o da sana aynısını; yirmi yıl önce bu bir şaka gibiydi.'],
      [N, 'Arka merdivenden bahçeye inerken mutfaktan ekmek kokusu geliyor. Hatice bir şarkı mırıldanarak hamur yoğuruyor ve seni görmüyor.'],
      [N, 'Manolyanın altından bahçıvan kulübesine yürüyorsun. Kapının altından ışık sızıyor, Rıfat ağ onarıyor ve Martı’nın halatı iskelede gergin.'],
      [N, 'Kâğıt avucunda nemleniyor. Kapının önünde durduğunda içerideki makas sesi kesiliyor; Rıfat ayak sesini tanıdı. Ne kadarını söyleyeceksin?']],
      ipucu: 'Rıfat bu gece orada olacak; bunu değiştiremezsin. Ona ne kadar söylersen, bahçede o kadarını senden önce bilecek.',
      choices: [
        { t: 'Kâğıdı kapının altından it. Bekleme.', to: 'y2', set: 'rifata_not', toast: 'Makas sesi bir süre sonra yeniden başladı.' },
        { t: 'İçeri gir ve her şeyi anlat: masayı, Nevzat’ı, yalıyı.', to: 'y2', set: 'rifata_plan', guven: { muzeyyen: +1 }, toast: 'Rıfat makası bıraktı. Bir kez bile sözünü kesmedi.' },
        { t: 'Kâğıdı eline ver: “Ne olursa olsun Bey’i eve getir. Sorma.”', to: 'y2', set: 'rifata_yalvar', guven: { hatice: +1 }, toast: 'Rıfat kâğıdı okumadan cebine koydu.' }] },

    y2: { set: 'yali', mood: 'gece', on: ['rifat?!rifata_not'], lines: [
      [N, 'Kâğıt kapının altından kayıp gidiyor. İçeride bir sandalye gıcırdıyor ama kapı açılmıyor ve sen manolyaya varmadan kulübenin ışığı sönüyor.', 'rifata_not'],
      [N, 'Her şeyi anlatıyorsun: mektubu, Nevzat’ı, kazanırsa kalksın diye kurulan ilk kapıyı, kalkmazsa kaybetsin diye kurulan ikinciyi ve yalının Nevzat’tan senin adına döneceğini.', 'rifata_plan'],
      ['rifat', 'Nevzat Bey size yalıyı neden versin Hanımım?', 'rifata_plan'],
      [N, '“Söz verdi” diyorsun. Rıfat ağın düğümünü bir kere, iki kere çekip “Ne kadar istiyor?” diye soruyor; söylüyorsun ve neden sorduğunu sormuyorsun.', 'rifata_plan'],
      ['rifat', 'Bey’i eve getiririm Hanımım. Siz nerede olacaksınız? Bunu da mı sormayayım?', 'rifata_yalvar'],
      [N, '“Sorma” diyorsun ve Rıfat kasketini alıyor. Kâğıt okunmadan cebinde; okumadan nereye gideceğini nasıl bilecek?', 'rifata_yalvar'],
      [N, 'Yukarı dönüyorsun. Çalışma odasının kapısının altından ışık sızıyor ve içeriden kasanın çarkı duyuluyor: sağa üç, sola bir, sağa yedi. Yirmi yılda sen de ezberledin.'],
      [N, 'Kahve getirecektin ama vazgeçtin. Kalem elinde, kapağı açık, kapıyı itiyorsun.'],
      [N, 'Cevdet kasanın kapağını itiyor; çark sıfırda değil ve ceketinin iç cebi hafifçe şişik. “Ne aldın?”'],
      [N, '“Tapuyu” diyor. “Bu gece masaya oturuyorum.” Yirmi yılda ilk kez doğruyu bu kadar çabuk söylüyor ve senin elindeki kalemin ucu titriyor.', 'gercegi_soyledi'],
      [N, '“Masaya” diyorsun. Geçen sefer masanın köşesindeki vazoyu duvara atmıştın; bu sefer kravatına uzanıyorsun ve gözüne bakmıyorsun, çünkü bakarsan anlar.', 'gercegi_soyledi'],
      [N, '“Bankaya” diyor, “sabah imza var.” Tarabya’yı da saati de sen seçtin ve ağzından kaçıyor: “Banka Tarabya’da şube mi açtı Cevdet?”', 'yalan_soyledi'],
      [N, 'Cevdet’in yüzü bembeyaz oluyor; ona göre Tarabya’yı sana kimse söylemedi ve kendini ele verdin. Ellerine bir iş lazım; kravatına uzanıyorsun.', 'yalan_soyledi'],
      [N, 'Düğümü bir kere sıkıp gevşetiyorsun ve sana yabancı gelen bir sesle “Git” diyorsun. “Ama bu gece son olsun. Kendine söz ver.”'],
      [N, 'Cevdet bir şey diyecekken vazgeçip ceketinin cebini düzeltiyor ve tapunun köşesi kumaşın altından bir an belirip kayboluyor.', 'gercegi_soyledi'],
      [N, 'Cevdet senin ne bildiğini bilmediği için ne diyeceğini de bilmiyor. Yirmi yılda ilk kez bir kapının iki yanında aynı soruyu soruyorsunuz.', 'yalan_soyledi'],
      [N, 'Kalemin ucundan halıya bir damla düşüyor; görüyor ama silmiyorsun. Bu gece silinecek çok şey var.'],
      [N, 'Eşikte bileğindeki saate bakıyorsun: dokuz buçuk. Martı’nın halatı şimdiye çözülmüş olmalı.'],
      [N, 'Yirmi yıldır “Geç kalma” sözünü kapı kapanırken, sırtın dönükken söylersin; bu akşam yüzüne bakarak söylüyorsun. Neye geç kalmamasını istediğini sen de bilmiyorsun.'],
      [N, 'Arka merdivenden inerken mutfak kapısı aralık. Hatice’ye “Gece serin olur, Bey paltosuz çıkmasın” demiştin; basamakta duruyorsun.'],
      [N, 'Hatice tabağı Cevdet’in önüne itiyor, Cevdet “Sonra” diyor ve Hatice itiraz etmiyor. Bu evde kimse Cevdet’e itiraz etmez; sen de etmedin, ama bu gece başka bir yoldan ediyorsun.'],
      [N, 'Cevdet yeleğinin cebinden küçük, pirinç bir şey çıkarıp Hatice’nin avucuna bırakıyor: babasının anahtarı, yirmi yılda sana bir kere bile göstermediği anahtar.', 'anahtar_verdi'],
      [N, 'Cevdet’in eli yeleğinin cebinde bir şeyi tartıyor ama çıkarmıyor; “Yat sen kızım” deyip elini fazla hızlı çekiyor.', 'anahtar_cepte'],
      [N, 'Hatice’nin kaşları Cevdet’in kaşları ve bunu senden başka kimse görmüyor; sen on yedi yıldır görüyorsun.'],
      [N, 'Bahçe kapısından çıkıp yokuşun dibindeki taksiye binerken şoföre “Kandilli” diyorsun, köşeyi dönünce “Tarabya.” Şoför dikiz aynasından bakıyor; daha kaç kere bakacak?']],
      next: 'g1' },

    // ---------- 1984: gazino ----------
    g1: { set: 'gazino_ust', bolum: 'Tarabya · Gazinonun üst katı · 22.30', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Sahil yolu boş: sağında su, solunda içlerinde birer masa, birer kasa, birer koca olan karanlık yalılar. Taksi Tarabya’da gazinonun yan sokağında durunca şoföre fazlasını verip “Beni görmedin” diyorsun; gülüyor: “Kimseyi görmem Hanımefendi.”'],
      [N, 'Gazinoya mutfak kapısından giriyorsun. Bahşişini önceden almış olan kapıcı adını sormadan başıyla arka merdiveni gösteriyor.'],
      [N, 'Salondan orkestranın akordu, rakı, kızarmış ekmek ve kolonya kokusu geliyor. Yirmi yıl önce Cevdet seni buraya bir kere getirmiş, dans etmiş, sen de masaların arasından sana bakan adamları saymıştın; şimdi kimse bakmıyor.'],
      [N, 'Üst katta yeşil çuhalı masa, tavandan sarkan tek lamba, üç sandalye, duvarda büyük bir ayna ve köşede bir portmanto var.'],
      [N, 'Pencerenin önündeki, gömleğinin kolları kıvrık kırk yaşındaki Nevzat seni görünce sigarasını söndürüyor.'],
      ['nevzat84', 'Müzeyyen Hanım. Gelmezsiniz diye bahse girecektim. Kimse benimle girmedi.'],
      [N, 'Trençkotunu çıkarıp portmantoya asıyorsun; bu hareketi kırk iki yıl hatırlayacaksın.'],
      [N, 'Köşede yeni desteleri dizen uzun parmaklı, kel Vahap’a içinde çeyiz bileziklerin olan bir zarf uzatıyorsun; zarfı tartmadan cebine koyuyor.'],
      ['krupiye', 'Gece yarısından sonra kartlar Beyefendi’ye gelecek Hanımefendi. Saat ikiye kadar. Sonrası sizin işiniz.'],
      [N, 'İlk kapı bu: Cevdet bütün borcunu kapatacak kadar kazanacak, sonra Nevzat ona tapusunu ve fişlerini alıp kalkmasını teklif edecek. Tek şart: bir daha hiçbir masaya oturmayacak.'],
      [N, 'Kalkarsa kimse bir şey kaybetmez. Kalkmazsa ikinci kapı var; onu düşünmek istemiyorsun, ama düşünmeden onu da kurdun.'],
      ['nevzat84', 'Oturmayacak mısınız? Sandalyeniz hazır. Bütün gece hazır olacak.'],
      [N, 'Masaya özenle yanaştırılmış, arkalığı temiz üçüncü sandalyeye bakıyor ama oturmuyorsun. “Ben burada olmayacağım” diyorsun. “Yan odada olacağım. O kadar.”'],
      ['nevzat84', 'Yan oda da bir sandalyedir Müzeyyen Hanım. Masaya bakan her yer bir sandalyedir.'],
      [N, 'Ona neden güvendiğini kendine bir kere daha soruyorsun ve cevap aynı: İstanbul’da Cevdet’i masadan kaldırabilecek tek adam, onun yenmek istediği adam. Cevdet başkasını dinlemez, kendinden zengin birini dinler.'],
      ['nevzat84', 'Bir kâğıt istemiştim. Getirmeyeceğinizi biliyordum. Ben yazdırdım.'],
      [N, 'Çuhanın üstüne daktiloyla yazılmış iki paragraflık bir kâğıt koyuyor.'],
      [N, '“Bu gece Tarabya’da kurulan masa benim isteğimle kurulmuştur. Kocam Cevdet Karahanlı yalıyı bu masada kaybederse, Nevzat Arslan yalıyı bir lira bedelle bana devredecektir.”'],
      [N, '“Karşılığında: yalı bir gün satılırsa, ilk teklif Nevzat Arslan’a yapılacaktır.” Altındaki iki imza yerinden biri, Nevzat’ın uzun, yatık imzasıyla dolu.'],
      [N, 'Bir lira; kâğıdın üstünde bir yalının fiyatı, oysa bir liraya bir çay bile içilmez. Nevzat’ın kısa, temiz tırnaklı, simit sepeti taşımış parmağı o kelimenin üstünde duruyor.'],
      ['nevzat84', 'Acele etmem Müzeyyen Hanım. Yalı bir gün satılır. Herkes bir gün satar. O gün kapıyı ben çalarım. O kadar.'],
      [N, 'Kapağı hâlâ açık dolma kalem elinde ve aşağıda orkestra akort ediyor; önce bir keman, sonra bir ud. Kâğıdın üstüne eğiliyorsun.']],
      ipucu: 'Bu kâğıt bu geceden sonra senin olmayacak. Kırk iki yıl sonra biri onu bir kapıda tutacak; üstünde ne kalacağını şimdi sen belirliyorsun.',
      choices: [
        { t: 'Okuduğun gibi imzala. Adını, soyadını, tarihi.', to: 'g2', set: 'anlasma_imza', toast: 'Nevzat kâğıdı katlayıp göğüs cebine koydu.' },
        { t: 'İkinci paragrafın üstüne çapraz bir çizgi çek. Sonra imzala.', to: 'g2', set: 'anlasma_cizgi', guven: { muzeyyen: +1 }, toast: 'Nevzat çizgiye baktı. Gülümsedi.' },
        { t: 'İmzanın altına kendi elinle bir satır ekle: “Bu masa bir gecelik. Cevdet’e bir daha kart verilmeyecek.”', to: 'g2', set: 'anlasma_ek', toast: 'Nevzat satırı iki kere okudu.' }] },

    g2: { set: 'gazino_ust', bolum: 'Tarabya · 23.00', mood: 'gece', on: ['nevzat84', 'krupiye', 'cevdet'], lines: [
      ['nevzat84', 'Teşekkür ederim. Bundan sonrası kolay.', 'anlasma_imza'],
      ['nevzat84', 'Çizgi de bir imzadır Müzeyyen Hanım. Ama ben bu kâğıdı çizgisiyle de saklarım. Kâğıt kâğıttır.', 'anlasma_cizgi'],
      ['nevzat84', 'Bir gecelik. Peki. Kadınlar her şeyin süresini yazar. Biz unuturuz.', 'anlasma_ek'],
      [N, 'Aşağıda bir taksi kapısı kapanıyor. Pencereden Cevdet’in ceketini düzeltip elini iç cebine götürdüğünü, tapunun yerinde olup olmadığına baktığını görüyorsun.'],
      [N, 'Taksinin motoru susuyor. Cevdet bir an gazinonun tabelasına bakıp ön kapıya yürüyor. Kumkapı’nın arabası henüz gelmedi, ama gelecek ve kapıcı onu da biliyor.'],
      [N, 'Nevzat yan kapıyı, gazinocunun buzlu camlı küçük yazıhanesini gösteriyor: bir masa, bir hesap makinesi, bir sandalye. Giriyor ve kapıyı aralık bırakıyorsun.'],
      [N, 'Aralıktan masayı göremezsin ama aynayı görürsün, ayna da masayı görür.'],
      [N, 'Merdivende yirmi yıldır aynı ritimle Cevdet’in topuğu duyuluyor. Kapı açılıyor ve aynada portmanto görünüyor; trençkotun orada, açık renkli, ince. Unuttun.'],
      [N, 'Cevdet portmantonun önünden bakmadan geçiyor ve nefesini ancak o oturunca bırakıyorsun.'],
      [N, 'Nevzat ona Kandilli’yi, ablanın hastalığını soruyor. Kandilli’yi Nevzat’a sen yazdın; fazla konuşan bir adamın eline kâğıt verdin.', 'gercegi_soyledi'],
      [N, 'Nevzat “Kadınlar her şeyi bilir” diyor ve aynada Cevdet’in ensesi kızarıyor. Akşam ağzından kaçan Tarabya şimdi bu odada, ikinizin arasında asılı.', 'yalan_soyledi'],
      [N, 'Cevdet paltosunu çıkarırken cebinden pirinç anahtar çuhaya düşüyor. Nevzat neyi açtığını soruyor, “Hiçbir şeyi” diyor; mahzendeki sandığı açar. Sen biliyorsun, Cevdet bildiğini bilmiyor.', 'anahtar_cepte'],
      [N, 'Cevdet’in eli boş yeleğinin cebine gidiyor, bir dakika sonra yine gidiyor. Anahtar Hatice’nin önlüğünde ve bu gece o kızın cebindeki şey bu masadaki her şeyden ağır.', 'anahtar_verdi'],
      [N, 'İlk eller yavaş geçiyor ve Nevzat iskeleyi, simit sepetini, piyanoyu anlatıyor: “Müzeyyen Hanım hâlâ çalıyor mu?” Aynaya bakmıyor; bakması gerekmiyor.'],
      [N, '“Çalıyor” diyor Cevdet, düz bir sesle. Senin sabahlarını yirmi yıldır duymadığını sanıyordun; duyuyormuş.'],
      [N, 'Yazıhanenin masasında bir hesap defteri, bir kül tablası ve içmediğin bir bardak su var. Bardağın dibinde aynadan yansıyan lambanın ışığı her kart dağıtıldığında bir kere titriyor.'],
      [N, 'Aynada Cevdet’in elleri. Yirmi yıl önce nikâh masasında titreyip kalemi düşürmüşlerdi ve sen eğilip almıştın. Kartları tutarken ise hiç titremezler.'],
      [N, 'Gece yarısı geçerken Vahap’ın başparmağı destenin köşesinde duruyor ve Cevdet’in önündeki fişler, her biri bir bilezik, büyüyor.'],
      [N, 'Cevdet eli masaya vurup yeni deste istiyor, mühürü kendi koparıyor, kendi karıyor ve kartlar yine ona geliyor. Yazıhanenin karanlığında elini ağzına bastırıyorsun.', 'hile_gordu'],
      [N, 'Hile destede değil, Nevzat’ın elinde; kaybetmeyi bilen adam kartı ne olursa olsun kaybeder.', 'hile_gordu'],
      [N, 'Cevdet Vahap’la göz göze gelip bir şey anlıyor ve susuyor, fişlerini topluyor. Yirmi yıldır kendisini kazandıran krupiyelere hiç soru sormadı; bu gece de sormuyor.', 'hile_sustu'],
      [N, 'Cevdet kartlarına değil Nevzat’a, Nevzat ise senin aynana bakıyor. Eli göğüs cebine, orada katlanmış açık mor kâğıda, ilk mektubuna gidiyor.', 'nevzat_izledi'],
      [N, 'Midene bir taş oturuyor. Cevdet o rengi yirmi yıldır yazı masanda görür; gördü mü?', 'nevzat_izledi'],
      [N, 'Saat biri geçiyor ve Cevdet bütün borçlarını fazlasıyla kapatacak kadar kazandı. Şimdi kalkacak; bunun için bilezik verdin. Kalk Cevdet.'],
      [N, 'Nevzat bu sefer aynaya bakıyor, sonra Cevdet’e dönüp teklif değil, bir yoklama yapıyor: “Yorulmadınız mı Cevdet Bey?”'],
      [N, 'Cevdet gülüp fişlerini bir eliyle dağıtıyor, yeniden topluyor; yirmi yıldır kazandığı gecelerde yaptığı, ilk yıl sevdiğin hareket.'],
      [N, 'Kalkmıyor; bir el daha istiyor.'],
      [N, 'Yazıhanenin arka kapısından inip salonun karanlık bir köşesine oturuyor ve bir kahve söylüyorsun; fincanın kenarı rujunla boyanıyor. Merdivenin başını görebiliyorsun. Kalkarsa o merdivenden inecek; inecek mi?']],
      next: 'k1' },

    // ---------- Bugün: bilgi kırılması ----------
    k1: { set: 'hastane', bolum: 'Bugün · Yoğun bakım', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Bileziklerimi o krupiyeye ben verdim. Deden o gece kazandıysa benim yüzümden kazandı.'],
      [N, 'Babaannen gözlerini kapatıp konuşmaya ara veriyor. Hatice’nin uzattığı pipetten içmiyor; dediği gibi elini sıkıyorsun ve gözlerini açıyor.'],
      [N, 'Defterdeki kelime gözünün önünde, dedenin kalemi kâğıdı yırtmıştı: “lehime.” Biri onu önce kazandırıyordu ve sen, onun gözünden, bunu tuzağın ilk adımı sanmıştın.'],
      [N, 'Tuzak değilmiş; bir çıkış kapısıymış. O kapıyı açan kadın şimdi elini tutuyor. Tuzak ikinci kapıymış ve onu da o kurmuş.'],
      [N, 'O sabah defteri onun başucunda okumuştun ve “lehime” dediğin an monitörün çizgisi sıklaşmıştı. Duymuş.', 'basucunda'],
      [N, 'Kenan o kelimeye gelince durup sana bakmış, soracakken sormamıştı. Şimdi burada olsa sorardı.', 'kenan_cagrildi'],
      [N, 'Selim’in sesi kulağında: “Babam bir kere ‘Cevdet kazanıyordu’ demişti. ‘Kalkmasını bekledim. Kalkmadı.’” Nevzat da beklemiş; ikisi de beklemiş.', 'selim_arandi'],
      ['muzeyyen', 'Kalksın diye kurdum. Kalkmadı. Kalksaydı sizin bu sabahınız başka olurdu.'],
      [N, 'Bütün hayatın boyunca bildiğin hikâye iki cümleydi: deden yalıyı bir masada kaybetti ve kazanan adam Nevzat Arslan’dı. İki cümle de doğru; aradaki her şey yanlış.'],
      [N, 'Hatice elini yatağın demirinden çekiyor ve önlüğü olmayan cebini arıyor. Kırk iki yıl önce o cepte bir anahtar vardı; eli cebi olmayan bir paltoya iniyor.'],
      ['hatice', 'Hanımım. Bey bunu biliyor muydu?'],
      ['muzeyyen', 'Defterinin bir sayfasında “M. bilmemeli” yazıyor. Kırk yıl okudum. Neyi bilmemeliymişim? Yoksa bildiğimi bilmesin diye mi yazdı?'],
      [N, 'Dörde katlı o sayfa cüzdanında. Babaannenin gözü komodindeki boşluğa, defterin olmadığı yere gidiyor ve cüzdan ceketinde ağırlaşıyor.', 'sayfa_cepte'],
      [N, 'O sayfayı yerinde bırakmıştın ve babaannen kırk yıl onu okumuş. Her okuyuşta aynı soru, ama cevabı veren olmamış.', 'sayfa_yerinde'],
      ['muzeyyen', 'Sonra. Önce gece bitsin. Gece daha bitmedi.'],
      [N, 'Elini sıkıyorsun ve devam ediyor; oda yeniden çekiliyor: bir kahve fincanı, bir merdiven başı ve saat biri kırk geçiyor. Merdivenin başında biri mi beliriyor?']],
      next: 'g3' },

    g3: { set: 'gazino_ust', bolum: 'Tarabya · 01.40', mood: 'gergin', on: ['nevzat84'], lines: [
      [N, 'Kahve soğuyor ve bir saattir merdivenin başına bakıyorsun. Orkestra tangodan eski bir şarkıya, sonra yine tangoya geçti; garson iki kere geldi ve ikisinde de bir şey istemedin.'],
      [N, 'Merdivenin başında kravatı düzgün, yüzü bembeyaz Cevdet beliriyor ve lavaboya yürüyor. Fincanı hâlâ sıcakken bırakıp mutfaktan arka merdivene geçiyorsun.'],
      [N, 'Garson fincanı kaldıracak, ona öyle söyledin; bir fincan bile iz bırakır.'],
      [N, 'Arka merdiven dar ve dik, topukların demirde ses yapıyor. Ayakkabılarını çıkarıp elinde taşıyorsun ve çoraplarının altında basamaklar soğuk; kırk yaşında bir hanım, bir gazinonun arka merdiveninde.'],
      [N, 'Üst katta Nevzat masada yalnız, Vahap köşede desteleri sayıyor. Nevzat seni görünce kalkmadan sesini alçaltıyor.'],
      ['nevzat84', 'Kalkmıyor Müzeyyen Hanım. Teklifi etmedim daha. Etsem de kalkmayacak. Gözünü gördüm.'],
      [N, 'Koridordan bir jetonun düşüşü geliyor; Cevdet bir numara çeviriyor ve hangisi olduğunu biliyorsun. Ablana “Bu gece telefon çalarsa açma” demiştin.'],
      [N, 'Kandilli’de bir telefon çalıyor da çalıyor. Ablan yatağında, gözleri açık sayıyor; sen de burada sayıyorsun.'],
      [N, 'Bir jeton daha, bu sefer kısa; biri açıyor ve Cevdet kapatıyor. Yalı, Hatice. Ne diyecekti ona?'],
      [N, 'Masada Cevdet’in dirseğine kadar yükselen fiş yığını duruyor: bileziklerinin, borçların ve fazlasının karşılığı. Birini alıp parmaklarında çeviriyorsun; plastik, hafif.'],
      ['nevzat84', 'Neden kalkmaz, biliyor musunuz? Kazanırken kalkan adam bir daha kazanacağına inanmaz. Kocanız inanıyor. Bu gece ona inanç verdiniz.'],
      ['nevzat84', 'İkiyi on geçe büyük el. İkinci kapı. Söz verdiğimiz gibi. Yoksa vazgeçtiniz mi?'],
      [N, 'Trençkotunu portmantodan alıyorsun ve kolunun üstünde ağır geliyor. Koridorda musluk kapanıyor; bir dakikan var, belki daha az.']],
      ipucu: 'Büyük el bu gece oynanacak. Değişecek olan, kırk iki yıl sonra o eli kimin dağıttığını kendine nasıl anlatacağın.',
      choices: [
        { t: '“Geç. İkinci kapı.”', to: 'g3b', set: 'ikinci_kapi_evet', guven: { muzeyyen: -1 }, toast: 'Nevzat başını salladı.' },
        { t: '“Bir el daha bekle. Belki kalkar.”', to: 'g3b', set: 'ikinci_kapi_bekle', toast: 'Nevzat saatine baktı.' },
        { t: '“Hayır. Bitti. Bırak kazansın, kalkıp gitsin.”', to: 'g3b', set: 'ikinci_kapi_hayir', guven: { muzeyyen: +1 }, toast: 'Nevzat cevap vermedi. Gülümsedi.' }] },

    g3b: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      ['nevzat84', 'Vahap birazdan aşağı iner. Zarfı ona siz verirsiniz. Ben sizin paranıza dokunmam.', 'ikinci_kapi_evet'],
      ['nevzat84', 'Bir el. Saat ikiyi on geçe kalkmamışsa ben kalkmasını beklemem Müzeyyen Hanım. Ben de yoruldum.', 'ikinci_kapi_bekle'],
      ['nevzat84', 'Bitti. Peki. Kazansın. Kalksın.', 'ikinci_kapi_hayir'],
      [N, 'Sesi fazla yumuşak; sana değil, kül tablasına bakıyor. Neden bakmıyor?', 'ikinci_kapi_hayir'],
      [N, 'Kapının kolu dönerken yazıhaneye kayıyorsun. Buzlu camın ardında Cevdet’in gölgesi ve Nevzat’ın sesi: “Kendi kendime konuşurum Cevdet Bey. Yaşlanıyorum.”'],
      [N, 'Yazıhanenin karanlığında duvara yaslanıyorsun. Camın öbür yanında bir sandalye gıcırdıyor, Cevdet oturuyor ve kartlar dağıtılırken fişler şıngırdıyor; gece yarısı onun ceplerinden komodine boşalırken yirmi yıldır tanıdığın ses.'],
      [N, 'Arka kapıdan, dar bir merdivenden, mutfağın buharından geçip trençkotun kolunda bahçeye çıkıyorsun: ıslak, tuzlu bir rüzgâr, denize inen basamaklar ve bir bank.'],
      [N, 'Banka oturup mendilinle alnını siliyor, mendili yanına bırakıyorsun. Çantandan masadaki paketten aldığın bir sigara çıkarıyorsun; kırk yaşında ilk sigaran. Yakmayı biliyor musun?']],
      next: 'b1' },

    // ---------- 1984: gazinonun arka bahçesi ----------
    b1: { set: 'gazino_bahce', bolum: 'Gazinonun arka bahçesi · 02.00', mood: 'gece', on: ['krupiye'], lines: [
      [N, 'Biliyorsun. Öksürüyorsun, filtrede rujun kalıyor ve dumanı karşıda Beykoz’un ışıklarına doğru, denize üflüyorsun.'],
      [N, 'Mutfak kapısı açılıyor ve Vahap ceketini ilikleyerek basamakları iniyor.'],
      ['krupiye', 'Hanımefendi. Saat iki. Beyefendi kalkmadı.'],
      [N, 'Çantandan ikinci zarfı, annenden kalan iğneyi ve iki yüzüğü çıkarıyorsun. Vahap bu sefer zarfı tartıp cebine koyuyor ve ceketi dolgunlaşıyor.', 'ikinci_kapi_evet'],
      ['krupiye', 'Dört papaz Hanımefendi. Usul budur.', 'ikinci_kapi_evet'],
      [N, '“Bir el daha” diyorsun ve Vahap başını sallıyor: “Nevzat Bey bir el bekledi Hanımefendi. Araba aşağıda. Şoför bir zarf verdi.”', 'ikinci_kapi_bekle'],
      [N, 'Ceketi dolgun ve zarfı sen vermedin. Büyük eli şimdi kim dağıtıyor, sen mi Nevzat mı? Aradaki fark bir ceket cebi kadar.', 'ikinci_kapi_bekle'],
      [N, '“Ben vazgeçtim” diyorsun, “Nevzat Bey’e söyledim.” Vahap’ın yüzünde acıma mı eğlence mi belli olmayan bir şey kıpırdıyor.', 'ikinci_kapi_hayir'],
      ['krupiye', 'Nevzat Bey vazgeçmedi Hanımefendi. Şoförü bir zarf verdi. Ben dağıtırım. Kim öderse.', 'ikinci_kapi_hayir'],
      [N, 'Ceketi dolgun ve sen bir şey vermedin; plan elinden çıktı. Ne zaman; şimdi mi, ilk mektubu yazdığın gece mi?', 'ikinci_kapi_hayir'],
      [N, 'Vahap basamakları çıkıyor ve kapı arkasından mandal sesiyle kapanıyor.'],
      [N, 'Saat ikiyi on geçiyor. Yukarıda lamba yanıyor ve perdenin ardında bir gölge, Nevzat, kalkıp sırtı masaya dönük pencereye gidiyor.'],
      [N, 'Orkestra mola vermiş ve yukarıdan ses değil, sessizlik geliyor. Yıllarca kasada durmuş bir kâğıt şimdi çuhanın üstünde.'],
      [N, 'Bahçe denize doğru basamak basamak iniyor: bir çınar, kurumuş bir havuz ve Rıfat görse makasını çıkaracağı budanmamış güller.'],
      [N, 'İskelenin ucu karanlık ve saat henüz ikiyi yarım geçmedi. Rıfat gelecek mi, kâğıdı okudu mu? Martı bu saatte Tarabya açıklarında bir yerde ışıksız mı bekliyor?'],
      [N, 'Sigara parmaklarının arasında sönmüş ve bir daha yakmıyorsun. İzmariti çakılların arasına bırakıyorsun; kırk iki yıl sonra kimse bulmayacak. Biri bulacak.'],
      [N, 'İkiyi otuz beş geçe mutfak kapısı yeniden açılıyor ve paltosuz, elinde sigarasıyla Nevzat bankın öbür ucuna oturuyor.'],
      ['nevzat84', 'Bitti.'],
      ['nevzat84', 'Teklifi yaptım. “Karahanlılar kazanırken masadan kalkmaz” dedi. Gurur iyi bir şeydir Müzeyyen Hanım. Pahalıdır.', 'gurur'],
      ['nevzat84', '“Bu şartı sana kim söyletiyor” dedi. Gözümü kırptım. Sayıyordu. Ne kadarını anladı, bilmiyorum.', 'nevzat_sartini_sordu'],
      ['nevzat84', 'Tapunun yanına bir anahtar koydu. Pirinç. Başında çapa. Ben kapı istemem. Ama o çapayı bir yerden hatırlıyorum.', 'anahtar_masada'],
      ['nevzat84', 'Senedin ikinci nüshasındaki boşluğa çizgi çekti. Bastırarak. Kâğıdı az kalsın yırtıyordu.', 'senet_cizdi'],
      ['nevzat84', 'İmzaladı, boşluğa bakmadı. İkinci nüsha ceketimde. Lazım olur.', 'senet_bos'],
      [N, 'Nevzat’ın yüzü karanlıkta, yalnızca sigarasının ucu her nefeste yanağının bir kısmını aydınlatıp kayboluyor. Kazanan bir adamın yüzü bu; kazanan bir adam neden bu bahçeye iniyor?'],
      [N, 'Sigarasının külü dizine düşüyor ama silkelemiyor ve izmaritini çakılların arasına, seninkinin yanına atıyor.'],
      ['nevzat84', 'Kumkapı’nın adamları ön kapıda. Kapıcı onu arkadan çıkaracak. Bunu ben ayarlamadım. Bu gece herkes her şeyi biliyordu Müzeyyen Hanım. Bir o bilmiyordu.'],
      [N, '“Sabah dokuz” diyorsun. “Bir lira.” Nevzat cevap vermeden mutfak kapısı çarpıyor ve yirmi yıldır tanıdığın bir yürüyüşün ayak sesleri geliyor.'],
      [N, 'Nevzat kalkıp duvarın dibinden sokağa çıkan patikada kayboluyor. İskelenin ucunda bir fener yanıyor; ne zaman geldi? Mendilin bankta ve uzanmaya vaktin yok. Basamakların başında bir gölge, Cevdet; nereye?']],
      ipucu: 'Cevdet bu bahçede Rıfat’la konuşacak. Ne kadarını duyacağın, kırk yıl boyunca kime ne borçlu olduğunu bilip bilmeyeceğini belirler.',
      choices: [
        { t: 'Kurumuş havuzun ardındaki çınarın gölgesine geç. Dinle.', to: 'b2d', set: 'bahce_dinledi', toast: 'Çınarın kabuğu avucuna battı.' },
        { t: 'Demir merdivene kaç. Duymak istemiyorsun.', to: 'b2k', set: 'bahce_kacti', guven: { muzeyyen: -1 }, toast: 'Merdivenin demiri soğuktu.' },
        { t: 'Çınarın ardından fenerin ışığına bir adım at. Rıfat seni görsün. Parmağını dudağına götür.', to: 'b2d', set: 'rifat_gozgoze', guven: { hatice: +1 }, toast: 'Fener bir an titredi.' }] },

    b2d: { set: 'gazino_bahce', mood: 'gece', on: ['cevdet', 'rifat'], lines: [
      [N, 'İskelenin ucundaki fenerin ışığı bir anlığına sana dönüyor ve Rıfat dudağında parmağın olan yüzünü görüyor. Fener başka yöne dönüyor; Rıfat bu gece seni görmedi ve kırk yıl da görmeyecek.', 'rifat_gozgoze'],
      [N, 'Cevdet sahil duvarına yürüyüp suya uzun uzun bakıyor. Bir adım daha atarsa? Avucun çınarın kabuğunda; atmıyor, geri çekiliyor.'],
      [N, 'Bankın önünde eğilip beyaz bir şey, mendilini alıyor.'],
      [N, 'Katlayıp göğüs cebine koyuyor ve elini bir süre cebin üstünde tutuyor. Kokuyu tanıdı mı?', 'mendil_cepte'],
      [N, 'Kokluyor, bir süre elinde tutuyor, sonra banka geri bırakıyor ve dudakları kendine bir şey söyler gibi kıpırdıyor.', 'mendil_birakti'],
      [N, 'Fener basamakları çıkıyor: kasketi göğsünde Rıfat. Konuşuyorlar ve rüzgâr kelimeleri sana getirip götürüyor.'],
      [N, 'Rıfat “Sordum, ettim” diyor; kime sordu? Sana, akşam kulübede. Nevzat’ın ne isteyeceğini sen söyledin ve Rıfat şimdi o rakamı sayıyor: birikimini, Martı’yı, bağı.', 'rifata_plan'],
      [N, 'Rıfat birikiminden, Martı’dan, bağdan söz ediyor: “Sordum, ettim.” Kime? Senin kâğıdında yalnızca bir saat ve bir yer yazıyordu.', 'rifata_not'],
      [N, '“Bey’i eve getir” demiştin. Rıfat birikiminden, Martı’dan, bağdan söz ediyor; Bey’i eve değil, evi Bey’e getirecek.', 'rifata_yalvar'],
      [N, 'Yalıyı geri alacak ve tapu onun adına olacak; karşılığında sessizlik. Hatice hiçbir zaman bilmeyecek.'],
      [N, 'Hatice. Rıfat bu adı söylerken sesi değişmiyor, ama Cevdet’in omuzları çöküyor.'],
      [N, 'Rıfat Saliha’yı, ilacı, adı yazılmadan gelen parayı, senin saydığın eksiği anlatıyor. Çınarın kabuğu avucunu kesiyor ama elini çekmiyorsun.'],
      [N, '“Bu ev bir gün onun olacak.” Rıfat bunu Cevdet’e söylüyor, ama fener bir an çınara dönük; sana söylüyor gibi.'],
      [N, 'Cevdet elini sıkıyor ve Rıfat bırakmıyor. Senin bilmediğin sanılarak, senin çınarının dibinde bir söz veriliyor.', 'rifat_soz'],
      [N, 'Cevdet elini sıkarken bir şey ekliyor: “Bir mektupla.” Rıfat uzun süre susup başını sallıyor. Cevdet bir mektup yazacak; kırk yıl sonra kim okuyacak?', 'rifat_mektup'],
      [N, 'Cevdet elini sıkmıyor: “Bu benim borcum.” Rıfat elini indiriyor ama gitmiyor: “Kuru dalı keser, kökü kurtarırım.” Rıfat yine de yapacak.', 'rifat_ret'],
      [N, 'Rıfat motora dönüyor ve fener suyun üstünde küçülüyor; Cevdet basamakları çıkıyor. Sen çınarın dibindesin. Bu sessizliğin bedelini kim ödeyecek?']],
      next: 'g4' },

    b2k: { set: 'gazino_bahce', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Demir merdivenin ilk basamağında arkana bakmamak için duruyorsun; bakıyorsun.'],
      [N, 'Cevdet bankın önünde eğilip beyaz bir şey, mendilini alıyor.'],
      [N, 'Mendili göğüs cebine koyup elini üstünde tutuyor.', 'mendil_cepte'],
      [N, 'Kokluyor ve banka geri bırakıyor.', 'mendil_birakti'],
      [N, 'Fener basamakları çıkıyor, Rıfat’ın kasketi görünüyor ve iki adam konuşmaya başlıyor. Sen merdiveni çıkarken her basamak bir öncekinden soğuk.'],
      [N, 'Merdivenin ortasında duruyorsun. Aşağıda fener bir yerden bir yere taşınıyor, bir el uzanıyor ama kimin eli olduğu buradan görünmüyor. Rüzgâr tek bir kelime getiriyor, “Hatice,” ve gerisini götürüyor.'],
      [N, 'Ne konuştuklarını duymuyorsun ve kırk yıl duymayacaksın. Rıfat’a her ayın birinde nereye yürüdüğünü sorduğunda “Pazara” diyecek ve inanacaksın; inanmak kolay olacak.'],
      [N, 'Merdivenin başında yazıhanenin buzlu camlı kapısı var ve öbür yanında lamba yanıyor. Elini kola koyuyorsun.']],
      next: 'g4' },

    // ---------- 1984: gazino, üçüncü sandalye ----------
    g4: { set: 'gazino_ust', bolum: 'Tarabya · 03.10', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Yazıhaneden odaya geçiyorsun. Nevzat pencerenin önünde, Vahap fişleri kutulara diziyor ve tapu çuhanın üstünde kimsesiz duruyor.'],
      [N, 'Köşesinde babasının çatlak, kırmızı mum mührü var. Düğünden sonraki ilk sabah Cevdet o mührü sana gösterip “Bu ev bizden sonra da durur” demişti.'],
      [N, 'Bütün gece Cevdet’i aynadan izledin; şimdi aynada yalnızca sen varsın: yeşil çuha, sarı lamba, lacivert döpiyes. Bir kumar masasının başında bir hanım; kim inanır?'],
      [N, 'Nevzat’ın senin için masaya yanaştırdığı ve bütün gece oturmadığın üçüncü sandalyeye şimdi oturuyorsun; sandalye soğuk.'],
      [N, 'Masada Cevdet’in boş, kenarında dudağının izi olan konyak kadehi var. Yanına, Nevzat’ın söylediği garsonun az önce getirdiği taze kahve fincanını koyuyorsun.'],
      [N, '“Sabah dokuz” diyorsun. “Bir lira.” Nevzat pencereden dönmüyor.'],
      ['nevzat84', 'Bir yalıyı geri vermek almaktan zordur Müzeyyen Hanım. Bunu ben de bu gece öğrendim.'],
      ['nevzat84', 'Kâğıdınız bende. Adınız, soyadınız, tarih. Temiz bir kâğıt.', 'anlasma_imza'],
      ['nevzat84', 'Çizdiğiniz paragraf çizgisiyle duruyor. Kâğıt bende.', 'anlasma_cizgi'],
      ['nevzat84', '“Bir gecelik” yazmıştınız. Gece bitmedi daha.', 'anlasma_ek'],
      [N, 'Kısa, kuru bir sesle gülüyorsun ve kendi kahkahanı tanımıyorsun; Vahap başını kaldırıp sana bakıyor.'],
      [N, 'Merdivenden her biri bir öncekinden yüksek, yavaş ayak sesleri geliyor. Gülüşün boğazında kalıyor ama kalkmıyorsun.'],
      [N, 'Menteşe gıcırdıyor ve kapıda Cevdet beliriyor. Gözü önce Nevzat’ta, sonra Vahap’ta, sonra masada.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, '“Sanıyorduk.” Nevzat bunu sana bakarak söyledi ve Cevdet de duydu.'],
      [N, 'Vahap desteyi bırakıp duvara çekiliyor ve ellerini arkasında bir şahit gibi kavuşturuyor.'],
      [N, 'Önündeki fincanın kenarında rujun var ve kahvenin dumanı tütüyor. Odada lavanta kokusu, dizinin üstünde trençkotun.'],
      [N, 'Cevdet’in eli göğüs cebine gidiyor ve kendi kokunu onun cebinden duyuyorsun.', 'mendil_cepte'],
      [N, 'Akşam sana doğruyu söylemiş, sen de kravatını düzeltmiştin. Aynı kravat, aynı düğüm, şimdi gevşemiş.', 'gercegi_soyledi'],
      [N, 'Akşam sana yalan söylemiş, sen de ona Tarabya’yı söylemiştin. Şimdi ikiniz de aynı yalanın içindesiniz.', 'yalan_soyledi'],
      [N, 'Cevdet sana yirmi yıllık bir bakışla bakıp ağzını açıyor. Ondan önce sen konuşmalısın; ne söyleyeceksin?']],
      ipucu: 'Cevdet bu odadan senin bir cümlenle çıkacak. O cümle onun defterine girecek; kırk iki yıl sonra torunun okuyacak.',
      choices: [
        { t: '“Otur Cevdet. Bu masayı ben kurdurdum.”', to: 'g5', set: 'cevdete_itiraf', guven: { muzeyyen: +1 }, toast: 'Cevdet oturmadı.' },
        { t: '“Nevzat Bey haber yolladı. Seni eve götürmeye geldim.”', to: 'g5', set: 'cevdete_yalan', guven: { muzeyyen: -1 }, toast: 'Nevzat pencereye döndü.' },
        { t: 'Hiçbir şey söyleme. Kalk, koluna gir.', to: 'g5', set: 'cevdete_sessiz', toast: 'Cevdet kolunu çekmedi.' }] },

    g5: { set: 'gazino_ust', mood: 'gergin', on: ['cevdet', 'nevzat84'], lines: [
      [N, 'Cevdet oturmadan masanın kenarını tutuyor ve önce tapuya, sonra sana, sonra Nevzat’a bakıp gözleriyle üçünüzün arasına bir çizgi çekiyor.', 'cevdete_itiraf'],
      ['cevdet', 'Ne zamandan beri?', 'cevdete_itiraf'],
      [N, '“Ağustostan” diyorsun. “İlk mektuptan.” Cevdet şaşırmadan başını sallıyor ve kırk yıl bunu, şaşırmamasını düşüneceksin.', 'cevdete_itiraf'],
      [N, 'Cevdet Nevzat’a, Nevzat pencereye, Vahap duvara bakıyor. Kimse yalanını düzeltmiyor; bu odada herkes senin yalanına bakıyor.', 'cevdete_yalan'],
      ['cevdet', 'Kandilli’den mi geldin? Bu saatte?', 'cevdete_yalan'],
      [N, '“Taksiyle” diyorsun. Cevdet akşam portmantoda asılı duran trençkota, şimdi kolunda duran trençkota bakıyor ve bir şey demiyor. Defterine ne yazacak?', 'cevdete_yalan'],
      [N, 'Kalkıp taş gibi koluna giriyorsun ve bir dakika öyle duruyorsunuz. Ne kolunu çekiyor ne konuşuyor.', 'cevdete_sessiz'],
      ['cevdet', 'Hiçbir şey söylemeyecek misin Müzeyyen?', 'cevdete_sessiz'],
      [N, 'Söylemiyorsun. Yirmi yıl o sustu; bu gece sıra sende.', 'cevdete_sessiz'],
      ['cevdet', 'Nevzat Bey. Sabah dokuzda bahçıvan Rıfat parayı getirecek. Senet onun adına çevrilecek.'],
      [N, 'Rıfat; birikim, Martı, bağ. Senin bir liralık kâğıdın şimdi bir bahçıvanın ömrünün karşısında duruyor.'],
      [N, 'Nevzat bekleyerek sana bakıyor. Bir cümle, “Yalı bana”; Cevdet’in önünde söylersen her şeyi söylemiş olursun. Söylemiyorsun.'],
      [N, 'Rıfat’ın kulübesi, yastığın altındaki para, Martı’nın burnundaki beyaz yazı, Sarıyer’deki bağ; hepsini biliyorsun ve hiçbirini istemedin.'],
      ['nevzat84', 'Bahçıvanın parası nakit Cevdet Bey. Ben nakit severim. Kabul.'],
      [N, '“Nevzat Bey” diyorsun ve sesin çıkıyor. Cevdet sana dönüyor, Nevzat buyurun der gibi elini hafifçe kaldırıyor, ama gerisini getiremiyorsun.'],
      [N, 'Kâğıdın hâlâ onun göğüs cebinde: bir lira, bir satış, bir öncelik. Nevzat ne elini cebine götürüyor ne kâğıdı çıkarıp yırtıyor.'],
      ['nevzat84', 'Bazı kâğıtlar lazım olur. Kimse bilemez ne zaman.'],
      [N, 'Vahap ikinci nüshayı katlayıp Nevzat’ın ceketine, senin kâğıdının yanına koyuyor. Aynı cepte iki kâğıt; biri kocanın borcu, biri senin.'],
      [N, 'Cevdet tapuyu masadan almıyor, çünkü artık onun değil; Nevzat da almıyor ve sabah dokuza kadar kimsenin değil. Vahap onu bir zarfa koyup çekmeceye kilitliyor.'],
      [N, 'Plan elinden çıktı. Cevdet’in kumarı bitti, bunu istemiştin, ama yalı sana değil Rıfat’a gidiyor. Bedelini kimin ödeyeceğini henüz bilmiyorsun.'],
      [N, 'Merdivenden iniyorsunuz, Cevdet önde, sen arkada. Ön kapıda Kumkapı’nın arabası hâlâ bekliyor; Cevdet mutfağa, arka kapıya yürüyor ve sen arkasından. Kaçıncı kez arkasından?']],
      next: 'y3' },

    // ---------- 1984 ve sonrası: yalı ----------
    y3: { set: 'yali', bolum: '22 Eylül 1984 · Şafak', mood: 'safak', on: ['hatice_kucuk'], lines: [
      [N, 'Mutfağın kapısından bahçeye çıkıyorsunuz: çakıllar, bank, kurumuş havuz. Cevdet banka bakmadan geçiyor, sen bakıyorsun.'],
      [N, 'Yan sokakta kapıcının çağırdığı bir taksi bekliyor. Cevdet yirmi yıldır her akşam yaptığı gibi kapıyı sana açıyor; bu akşam da.'],
      [N, 'Taksi sahil yolunda yavaş gidiyor ve kimse konuşmuyor. Şoför radyoyu açıyor, Cevdet uzanıp kapatıyor.'],
      [N, 'Yalının mutfağında ışık yanıyor; Hatice hamuru kabartmış, fırının ağzı kızarmış.'],
      ['hatice_kucuk', 'Hanımım? Kandilli’den... Bey’le mi geldiniz?'],
      [N, '“Kapıda karşılaştık” diyorsun. Hatice başını önüne eğiyor; bir şey sormamayı Rıfat’tan öğrendi.'],
      [N, 'Önlüğünün cebi bir yerinden ağır ve Hatice eliyle bastırıyor. Ne sakladığını biliyorsun ve hiç sormayacaksın.', 'anahtar_verdi'],
      [N, 'Cevdet’in ceketini sandalyenin arkasına asarken göğüs cebinden bir koku yükseliyor. Elini sokunca menekşe işlemeli mendilini buluyorsun ve cebe geri koyuyorsun; kimin cebinde kalacağına o karar versin.', 'mendil_cepte'],
      [N, 'Cevdet’in ceketini sandalyenin arkasına asıyorsun; sigara ve konyak kokuyor ama lavanta yok. Mendilin bankta kaldı, sabah biri bulur.', 'mendil_birakti'],
      [N, 'Yukarıda lacivert döpiyesi dolaba asıp topuzunu çözüyorsun. Aynada rujunun yarısını fincanda bırakmış kırk yaşında bir kadın var; silmiyorsun.'],
      [N, 'Yazı masanın üstündeki lavanta kokulu destenin en üst sayfasında bir ismin izi var: Rıfat. Sayfayı yırtıp dörde katlıyor, çekmeceye koyuyor, sonra yine çıkarıyorsun. Onunla ne yapacaksın?'],
      [N, 'Kahvaltıda oğlun merdivenden koşarak iniyor: “Baba, vapura?” Cevdet ona uzun uzun bakıp paltosunu alıyor ve o gün ikisi Kadıköy’e gidip dönüyor. Sen pencereden bakıyorsun.'],
      [N, 'Dokuzu yirmi geçe pencereden Martı’nın iskeleden ayrıldığını görüyorsun; dümende Rıfat, arkasına bakmıyor.'],
      [N, 'On iki Kasım’da tapu müdürlüğünde bir kâğıt imzalanıyor ve malik hanesine bir bahçıvanın adı yazılıyor. Cevdet o gün evden çıkmıyor; sen piyano çalıyorsun ve kimse dinlemiyor.'],
      [N, 'Cevdet bir daha bir kere bile masaya oturmuyor. Akşamları çalışma odasında bir defter yazıyor ve ne yazdığını sormuyorsun.'],
      [N, 'Bir gece yatakta sırtı sana dönük, ikiniz de uyumuyorsunuz. “Müzeyyen” diyor ve bekliyorsun, ama bir şey demiyor. Sabah kahvaltıda aynı adı yine söylüyor; tuzu istiyor.'],
      [N, 'Kumkapı’dan bir daha kimse bahçe kapısına gelmiyor ve nedenini sormuyorsun. Sormamak bu evde bir dil; sen de öğreniyorsun.'],
      [N, 'Kırk yıl sonra o defteri ambulansta göğsüne bastıracaksın. Bir akşam Hatice mutfakta hamur yoğururken kapıda duruyorsun; o hamura, sen onun kaşlarına bakıyorsun. Ne kadar susacaksın?']],
      next: 'y4' },

    y4: { set: 'yali', bolum: 'Mart 1986 · Mutfak', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Bir buçuk yıl geçiyor ve bir mart akşamı mutfaktan bir şangırtı geliyor.'],
      [N, 'Hatice yerde, elinde düğün takımından bir tabağın yarısı, öbür yarısı fırının dibinde. On dokuz yaşında ve sesini kısarak ağlıyor.'],
      ['hatice_kucuk', 'Hanımım, ödeyeceğim. Aylığımdan kesin. Ben bu evin tabağını kırdım.'],
      [N, 'Cevdet yukarıda, kapısının altından ışık sızan çalışma odasında; kalemin kâğıtta kayışı duyulmuyor ama oradan geliyor. Rıfat bahçede, kulübesinde ve yarın ayın biri.'],
      [N, 'Yanına çömelip kırığı elinden alıyorsun. Parmakları un kokuyor; kaşları, yine kaşları.'],
      [N, 'Saliha bu mutfakta çalışırdı ve sen gelin geldiğinde o da on dokuzundaydı. Sonra hastalandı, Cevdet adını yazmadan para gönderdi ve sen kocanın cüzdanındaki eksiği sayıp kimseye söylemedin.'],
      [N, '“Ağlama” diyorsun. “Sen bu evin kızısın. Bu evin tabağı senin tabağın.” Hatice laf olsun diye söylendiğini sanıp burnunu çekerek gülüyor. Bir cümle daha mı?']],
      ipucu: 'Bu mutfakta söylenen söz Hatice’nin aklında kırk yıl kalacak. Bir şey eklersen, bugün o odada onu da hatırlayacak.',
      choices: [
        { t: 'Bu kadar. Kırığı topla, ona bir bardak su ver.', to: 'y5', set: 'kiz_soz', toast: 'Hatice suyu bir dikişte içti.' },
        { t: 'Başparmağınla kaşını düzelt: “Kaşların kime çekmiş, biliyor musun?” Cevap bekleme.', to: 'y5', set: 'kiz_kaslar', guven: { hatice: +1 }, toast: 'Hatice kaşına dokundu. Bir şey sormadı.' },
        { t: 'O gece çalışma odasının kapısını aç: “Cevdet. Hatice’yi biliyorum. Hep bildim.”', to: 'y5', set: 'cevdete_hatice', guven: { muzeyyen: +1 }, toast: 'Cevdet kalemini bıraktı.' }] },

    y5: { set: 'yali', bolum: 'Sonraki yıllar', mood: 'gece', on: ['cevdet?cevdete_hatice'], lines: [
      [N, 'Cevdet defterini kapatıp bir süre sana bakıyor ve gazinodaki soruyu soruyor: “Ne zamandan beri?”', 'cevdete_hatice'],
      ['cevdet', 'Rıfat’a söz verdim Müzeyyen. Ben söylemem. Sen de söyleme.', 'cevdete_hatice'],
      [N, 'Hatice o akşam aynada kaşlarına uzun uzun bakıyor; sen kapının aralığından görüyorsun. Sonra ışığı söndürüyor.', 'kiz_kaslar'],
      [N, 'Hatice kırığı süpürüyor ve ertesi sabah takımda bir tabak eksik; kimse saymıyor, bir tek sen.', 'kiz_soz'],
      [N, 'Yıllar boyunca her ayın birinde Rıfat sabah erkenden bahçe kapısından çıkıyor ve akşam ayakkabıları tozlu dönüyor.'],
      [N, 'Bir gün “Nereye gidiyorsun Rıfat?” diye soruyorsun, “Pazara Hanımım” diyor. Pazar perşembe kurulur, ayın biri ise her gün olur; bir daha sormuyorsun.'],
      [N, 'Her eylülün yirmi ikisinde Kuzguncuk’a gidip yokuşun dibinde taksiden iniyorsun. Rıfat’ın kapattığı evin bahçesindeki iki sandalyede konuşmadan bir saat oturup dönüyorsun.'],
      [N, 'Aynı gece Nevzat’a lavanta kokulu kâğıda, imzasız bir mektup yazıyorsun: “Kâğıdımı geri ver.” Cevap gelmiyor; ertesi eylül bir tane daha.'],
      [N, 'Oğlun büyüyüp evleniyor, bir oğlu oluyor, Kenan, sonra bir çocuğu daha. Cevdet küçüğü kucağına alıp iskeleye indiriyor ve vapurları sayıyor.'],
      [N, 'Bir kış Cevdet çalışma odasında, babasının öldüğü koltukta ölüyor. Pipolarını iskeleden denize birer birer atıyorsun.'],
      [N, 'Cenazede Nevzat, henüz bastonsuz, elinde bir orkideyle mezarlığın kapısında duruyor ama içeri girmiyor ve kimseye vermiyor. Sen çıkarken onu taşın üstüne bırakılmış buluyorsun.'],
      [N, 'Cevdet’in defterini çekmecesinde buluyorsun: 1984. Bir sayfanın kenarında titrek bir kurşun kalem yazısı var, “M. bilmemeli.” O gece sabaha kadar, sonra her gece okuyorsun.'],
      [N, 'Küçük torunun sekiz yaşında iskeleden düşüyor, Kenan peşinden atlıyor ve ikisini Rıfat çıkarıyor. O akşam Rıfat’a bir bardak çay götürüyorsun; onun elleri titremiyor, seninkiler titriyor.'],
      [N, 'Bir nisan sabahı kulübenin kapısı açılmıyor. Önce Hatice, arkasından sen giriyorsun; Rıfat sedirin üstünde, ayakkabıları tozlu. Son yürüyüşü nereyeydi?'],
      [N, 'O eylül Kuzguncuk’a yine gidiyorsun; bahçede tek sandalye var, ikincisi duvara yaslanmış. Oturmadan bir saat ayakta duruyor ve bir daha gitmiyorsun.'],
      [N, 'Yıllar sonra bir öğle vakti torununun nişanlısı Selim’i iskeleye çağırıp ona yalnızca babasının adını söylüyorsun, gerisini anlatmıyorsun. Bir hafta sonra düğün olmuyor.'],
      [N, 'O gece Nevzat’a ilk kez eylül olmayan bir ayda, ne yazdığını kendin de bilmediğin bir mektup daha yazıyorsun. Sabah zarfı postaya Hatice götürüyor; zarfın kime gittiğini okuyor mu?']],
      next: 'h1' },

    // ---------- Bugün: hastane ----------
    h1: { set: 'hastane', bolum: 'Bugün · Yoğun bakım · 09.30', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      [N, 'Babaannenin sesi kısılıyor ve pipete uzanıyor; Hatice tutuyor ve bu sefer içiyor. Odanın sesleri geri geliyor.'],
      ['muzeyyen', 'Kırk yıldır aynı çatının altında yaşadığım kadının kim olduğunu bilmediğimi mi sandınız?'],
      [N, 'Hatice yatağın demirini parmak boğumları beyazlayana kadar sıkıyor.'],
      [N, 'Kimse kıpırdamıyor. Koridordaki çay arabası duruyor; görevli kapının camından bakıp bir şey anlıyor ve arabayı itip uzaklaşıyor.'],
      [N, 'Hatice’nin elleri yatağın demirinde, babaanneninkiler çarşafın üstünde ve aralarında kırk yıldır aynı olan bir karış var.', 'hatice>=3'],
      [N, 'Hatice yatağın demirinden bir adım geri, duvara çekiliyor; bir karış daha uzak.', 'hatice<3'],
      ['hatice', 'Kaşlarım. Bir akşam kaşlarımı sordunuz. Kırk yıl aynaya baktım Hanımım.', 'kiz_kaslar'],
      ['hatice', '“Sen bu evin kızısın” dediniz. Bir tabak için dediniz sandım.', 'kiz_soz'],
      ['hatice', 'Bey de biliyordu. Siz de biliyordunuz. Bir ben bilmiyordum.', 'cevdete_hatice'],
      ['muzeyyen', 'Rıfat istedi. Sen bilme diye. Onun sözünü tuttum. Benim sözüm değildi. Tuttum.'],
      ['muzeyyen', 'Saliha’yı ben işe aldım Hatice. On dokuz yaşındaydı. Hastalandığında doktoru ben buldum. Parayı Cevdet gönderdi. Ben de bildim. Kimse bana söylemedi. Söylemeleri gerekmedi.'],
      [N, 'Hatice başını kaldırıp kırk yıldır her sabah yatağının kenarında durduğu kadına ilk kez görür gibi bakıyor.'],
      ['hatice', 'Bana her bayram bir mendil verirdiniz. Lavanta kokan. Ben onları hiç kullanmadım. Çekmecemde dururdu.'],
      [N, 'Hatice’nin odası yandı, çekmece de; kimse bunu söylemiyor.'],
      [N, 'Çantandan Rıfat’ın Kasım 1984’ten Mart 2004’e, her ayın birinde Kumkapı yazan ödeme defterini çıkarıyorsun. Babaannen sayfaları çevirip bir satırda duruyor: “Hanım sordu, nereye gidiyorsun dedi. Pazara dedim.”', 'odeme_defteri'],
      [N, 'Babaannene Kumkapı’yı, ayın birlerini, yirmi yılı anlatıyorsun. Defter Kuzguncuk’ta, sandıkta kaldı ve babaannen gözlerini kapatıyor.', 'sandik_kapali'],
      ['muzeyyen', 'Pazara.'],
      [N, 'Kelime ağzında dağılıyor; kırk iki yıl sonra bir pazarın adresini öğreniyor.'],
      [N, 'Rıfat’ın sandığındaki ütülü, katlı mendili anlatıyorsun. Babaannen “Bankta bırakmıştım” diyor. “Rıfat almış. Bana hiç söylemedi.”', 'mendil_birakti'],
      ['muzeyyen', 'Dedenin cebindeki mendil sonra kayboldu. Nereye koyduğunu hiç sormadım.', 'mendil_cepte'],
      ['muzeyyen', 'Saçında kül var {evlat}. Ellerinde is. Ev yerinde, öyle mi? Yalanı benden öğrendin. İyi öğrenmemişsin.', 'ev_saklandi'],
      [N, 'Yüzün yanıyor ve babaannen elini sıkıyor. Kızgın değil; bu daha kötü.', 'ev_saklandi'],
      ['muzeyyen', 'Ev yandı dedin. Doğru söyledin. O gece bana doğruyu söyleyen bir tek kartlardı.', 'ev_soylendi'],
      [N, 'Babaannen “Ev?” diye soruyor ve “Yandı” diyorsun. Bekliyormuş gibi gözünü kırpmıyor.', 'once_sen'],
      [N, 'Hatice’nin sabahki sözü aklında: “Hanımım uyanınca ona sor.” Babaannen Hatice’nin ayakkabısındaki çamura bakıp kime söylediği belli olmadan “Sonra” diyor.', 'hatice_soruldu'],
      ['muzeyyen', 'Nevzat’ta benim bir kâğıdım var. O geceden. İmzalı. Bir lira yazıyor. Bir de öncelik: yalı bir gün satılırsa önce ona sorulacak.'],
      [N, 'Ambulanstaki cümle, “Nevzat söz vermişti”; sözün ne olduğunu şimdi biliyorsun: bir lira.', 'duydu_sen'],
      [N, 'Hatice ambulansta bu cümleyi duymuş ve kırk yıl sustuğu gibi üç gün susmuştu.', 'duydu_hatice'],
      ['muzeyyen', 'Her eylül geri istedim. Vermedi. Bir gün o kâğıt bir kapıda belirecek. Ben o gün olmayabilirim. Sen olacaksın.'],
      [N, 'Bir lira, bir öncelik; kırk iki yıl önce bir gazinonun üst katında daktiloyla yazılmış iki paragraf. Senin elinde tuttuğun her şey o iki paragrafın gölgesinde durmuş.'],
      ['muzeyyen', 'Yalı Rıfat’ın. Rıfat’tan sonra kimin, onu Rıfat bilirdi. Ben bilmiyorum. Bildiğimi sandığım her şey o gece elimden çıktı.'],
      [N, 'Gözü sende, bir hüküm bekliyor; Hatice de bekliyor. Monitörün çizgisi bir tepe yapıyor. Ne diyeceksin?']],
      ipucu: 'Babaannen bir hüküm bekliyor. Cevabın, Hatice’nin bu odada kimin yanında duracağını da değiştirir.',
      choices: [
        { t: '“Seni affediyorum babaanne.”', to: 'h2', set: 'affetti', guven: { muzeyyen: +1 }, toast: 'Babaannen gözlerini kapadı. Elini bırakmadı.' },
        { t: '“Bunu ben değil, Hatice affeder. Ona sor.”', to: 'h2', set: 'haticeye_birak', guven: { hatice: +1 }, toast: 'Hatice bir adım yaklaştı.' },
        { t: '“Affetmek benim işim değil. Rıfat’ındı. Rıfat yok.”', to: 'h2', set: 'affetmedi', guven: { muzeyyen: -1 }, toast: 'Babaannen başını duvara çevirdi.' }] },

    h2: { set: 'hastane', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Çabuk affediyorsun. Deden de öyleydi. Her şeyi çabuk affederdi. En çabuk kendini.', 'affetti'],
      [N, 'Babaannen Hatice’ye dönüyor. Hatice bir süre bakıyor ama elini ne uzatıyor ne geri çekiyor.', 'haticeye_birak'],
      ['hatice', 'Sonra Hanımım. Önce o kâğıt.', 'haticeye_birak'],
      [N, 'Babaannen önce duvara bakıyor, sonra yüzünü sana çeviriyor; gözleri kuru.', 'affetmedi'],
      ['muzeyyen', 'Doğru. Rıfat’ındı. O da affetmedi. Her eylül bir saat oturdu, affetmedi. Ben yine de her eylül gittim.', 'affetmedi'],
      [N, 'Hatice kırk yıldır yaptığı gibi babaannenin ayak ucundaki çarşafı düzeltiyor ve bu sefer elini çarşafın üstünde bırakıyor.', 'hatice_tutuldu'],
      [N, 'Hatice bu sabah kurtardığın şeye bakmıştı; şimdi babaannene de öyle, uzun uzun, bir şey sayar gibi bakıyor.', 'hatice_gosterildi'],
      [N, 'Babaannenin işaretiyle Hatice hastanenin şeffaf torbasını getiriyor: alyans, gözlük, terlikler ve kapağı kapalı bir dolma kalem.'],
      [N, 'Torbanın dibinde katlanmış, açık mor, pulsuz bir zarf var ve üstünde tek kelime yazıyor: Nevzat.'],
      ['muzeyyen', 'Kırk üçüncüsü. Bu eylül gönderemedim. Ambulans erken geldi.'],
      [N, 'Zarfı kokluyorsun: lavanta ve altında hastane kokusu. Kâğıdın bir yeri kabarmış; yazılırken bir damla düşmüş olmalı.'],
      ['muzeyyen', 'Nevzat yangını biliyor mu? Biliyordur. Her şeyi benden önce bilir. Kırk iki yıldır öyle.'],
      [N, 'Doktor kapıyı aralayıp “Yorulmasın” diyor ama babaannen elini kaldırıp onu bir dakika daha bekletiyor.'],
      ['muzeyyen', 'Birini al {evlat}. Yalnızca birini. Gerisini Hatice saklar.'],
      [N, 'Hatice torbayı ağzı açık hâlde yatağın kenarına koyuyor ve elin torbanın üstünde duruyor. Hangisine uzanacak?']],
      ipucu: 'Babaannen sana bir şey bırakıyor. Ne aldığın, o kâğıt kapına geldiğinde elinde neyle karşılayacağını belirler.',
      choices: [
        { t: 'Dolma kalemi al. Dedenin o gece çıkarmadığı kalemin ikizi.', to: 'e1', set: 'miras_kalem', toast: 'Kalemin kapağı avucunda tıkladı.' },
        { t: 'Alyansı al. İçinde bir tarih, bir ad.', to: 'e1', set: 'miras_alyans', toast: 'Alyans serçe parmağına ancak girdi.' },
        { t: 'Mor zarfı al. Kırk üçüncü mektubu.', to: 'e1', set: 'miras_mektup', toast: 'Zarf lavanta kokuyordu.' }] },

    // ---------- Bugün akşam: yanmış yalı ----------
    e1: { set: 'yali', bolum: 'Yalı · 19.40', mood: 'gece', on: [], son: true, lines: [
      [N, 'Hastaneden Yeniköy’e otobüsle geliyorsun; taksiye para mı kalmadı, yoksa yolu uzatmak mı istedin? Durakta inip yokuşu yürüyorsun; kırk iki yıl önce bir kadın bu yokuşu ters yönde inmişti.'],
      [N, 'Akşam komiser sarı şeridi kaldırıp seni geçiriyor: “Bir saat. Hiçbir şeye dokunmayın.” Neye dokunulur ki?'],
      [N, 'Bahçede kurtarılan eşya branda altında ve brandanın bir köşesi rüzgârda kalkıp iniyor. Altında ne olduğunu da, neyin olmadığını da biliyorsun.'],
      [N, 'Hol tavansız ve kirişlerin arasından gök görünüyor. Salonun ortasında kırk sekiz mumu kırık avize, yarısı olmayan bir merdiven, su ve kül.'],
      [N, 'Telefonunda icra mesajı hâlâ açık: tahliyeye altı gün, gece yarısı beş olacak. Kenan’ın numarası kapalı; tek tik.'],
      [N, 'Piyanonun durduğu yerde dört is izi var ve pirinç tekerlek cebinde.', 'kurtar_piyano'],
      [N, 'Portrenin durduğu duvarda ateşin çerçevenin ardını yakamadığı açık renkli bir dikdörtgen kalmış.', 'kurtar_portre'],
      [N, 'Tapu göğsünde; malik hanesinde Rıfat. Bir bahçıvanın yirmi yıllık yürüyüşü bir kâğıtta.', 'kurtar_tapu'],
      [N, 'Kurtardığın defterler hastanede, babaannenin komodininde, gerisi yukarıda yandı. Kırk iki yılın kaçı kül oldu? Kimse saymadı.', 'kurtar_gunluk'],
      [N, 'Sabah Nevzat’ı bahçe kapısından kovmuş, “Bu kapıdan bir daha girmeyin” demiştin. Kapı yok artık, yalnızca menteşeleri.', 'nevzat_kovuldu'],
      [N, 'Sabah Nevzat bahçe kapısında “Bu evi yanarken görmek istemezdim” demişti ve sesi ilk kez yaşlıydı.', 'nevzat_sessiz'],
      [N, 'Komiser gece senin yazdırdığın şüpheyle Nevzat’ın arabasının camına vurmuştu; kırk yıllık aynı plaka.', 'supheli_nevzat'],
      [N, 'Rüzgâr kararmış perde parçalarını kıpırdatıyor; dışarıda bir vapur düdük çalıyor, bir martı, sonra bir başkası. Yeniköy akşam yemeğinde; karşı yalıda yaşlı komşu perdeyi aralayıp bakıyor ve kapatıyor.'],
      [N, 'Dolma kalem cebinde. Kapağını açıyorsun; ucu kuru, kırk iki yıldır kimse onunla bir şey imzalamamış.', 'miras_kalem'],
      [N, 'İçinde Haziran 1964 ve bir ad yazan alyans serçe parmağında dönüyor.', 'miras_alyans'],
      [N, 'Mor zarf ceketinin iç cebinde ve açmadın; babaannen ne “aç” dedi ne “açma.”', 'miras_mektup'],
      [N, 'Babaannenin odasına çıkan merdiven artık yok. Yukarıda bir yerde sandık, defterler, lavanta kokulu bir deste vardı; gökyüzünden yukarı bakıyorsun ve ilk yıldızı görüyorsun.'],
      [N, 'Hastaneden çıkarken Hatice seninle kapıya kadar yürüyüp “Akşam o eve gitme” demiş, sonra “Git” demişti, “ama yalnız oturma.” Yalnız oturuyorsun.'],
      [N, 'Mutfağın ayakta kalan yarısında, arka kapının yanındaki taburede oturuyorsun. Kırk iki yıl önce bu kapıdan “Kandilli” deyip Tarabya’ya giden bir kadın çıkmıştı.'],
      [N, 'Ocağın kararmış düğmelerinden biri yarı erimiş, bir yöne dönük; hangi yöne, okunmuyor. Komiserin sorusu da buydu ve cevabı bu akşam değil.'],
      [N, 'Bahçe kapısında farlar beliriyor; bir araba yokuşun dibinde durup motorunu susturuyor. Bir kapı, sonra çakıllarda bir baston sesi.'],
      [N, 'Bu sabah “Kırk iki yıl önce de bir haber beklemiştim, o gelmişti” demişti. Gelen haber bir kadındı; üçüncü sandalyeye oturan.', 'nevzat_bekleyis'],
      [N, 'Kalkmıyorsun. Kırk iki yıl önce bir kadın üçüncü sandalyede oturmuş ve kapı açılınca kalkmamıştı; bu akşam o sandalyede, kararmış bir mutfağın taburesinde sen varsın.'],
      [N, 'El fenerini kaldırıyorsun ve ışık çakıllardan bastona, bastondan dörde katlanmış, sararmış bir daktilo kâğıdı tutan bir ele çıkıyor.'],
      [N, 'Kâğıdın arkasından geçen ışıkta bir paragrafın üstündeki çapraz çizgi seçiliyor.', 'anlasma_cizgi'],
      [N, 'Daktilo satırlarının altında, mürekkebi solmuş el yazısıyla tek bir satır var: “Bir gecelik.”', 'anlasma_ek'],
      [N, 'Kâğıdın altında iki imza var: biri uzun ve yatık, öbürü kısa, dik; babaannenin imzası.', 'anlasma_imza'],
      [N, 'Telefonundaki icra dosyası fotoğrafı aklına geliyor ve senedin altına sonradan yazılmış satır: “önceliğin Nevzat Arslan’a ait olduğunu.” Öncelik; aynı kelime, kırk iki yıl arayla.', 'senet_foto'],
      [N, 'Baston kapısı olmayan, yalnızca menteşeleri kalmış kararmış eşikte duruyor.'],
      [N, 'Nevzat, elinde Müzeyyen’in o geceye ait imzalı kâğıdıyla yalıya geliyor.']],
      gelecek: 'Gelecek bölümde: Nevzat masaya son kez oturuyor, Hatice son sözünü söylüyor ve yokuşta hiç beklemediğin bir ayak sesi var.' }
  }
};
