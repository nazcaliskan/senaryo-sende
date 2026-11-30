import { N } from '../_ortak.js';

// Yalıdaki Sır · 1. Sezon · Bölüm 8: "Müzeyyen"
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
    m1: { set: 'hastane', bolum: 'Bölüm 8 · Müzeyyen', mood: 'safak', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Size bir şey itiraf edeceğim.'],
      [N, 'Cümle odada asılı kalıyor. Monitör aynı ritimle ötüyor. Babaannen elini bırakmıyor.'],
      [N, 'Hatice hâlâ eşikte. Babaannen onun ayakkabılarına bakıyor. “Gir Hatice. Kapıda durma. Bu söz sana da.”', 'ilk_sen'],
      [N, 'Hatice yatağın ayak ucunda. Elleri çarşafın kenarında, düzeltecek bir şey arıyor. Bulamıyor.', 'ilk_hatice'],
      [N, 'İkiniz yatağın iki yanındasınız. Babaannen bir sana bakıyor, bir Hatice’ye. Bir terazinin kefelerine bakar gibi.', 'ilk_birlikte'],
      ['muzeyyen', 'Su ver. Şimdi istiyorum.'],
      [N, 'Sesi kuru, ama yüksek. Hemşire kapının camından bakıyor. Babaannen ona bakmıyor. Odada iki kişi var ve ikisine de konuşuyor.'],
      [N, 'Pipeti dudağına tutuyorsun. İki yudum. Üçüncüde başını çeviriyor. Gözü kapıda. Kapının ardında kimse yok.'],
      ['muzeyyen', 'Kenan nerede?'],
      [N, 'Burun kanatları açılıyor. Saçındaki külü kokluyor. Ellerine bakıyor; kurumuş kana, ise.'],
      [N, 'Komodindeki defterlere bakıyor. Sırtlarını tek tek sayıyor. Üç. Eli birine uzanıyor, yarıda kalıyor.', 'kurtar_gunluk'],
      [N, 'Avucundaki yaldızlı parçaya bakıyor. Dedenin çerçevesinin köşesi. Gözünü kapatıyor. Açıyor.', 'kurtar_portre'],
      [N, 'Göğsündeki kâğıdın kenarı ceketinden görünüyor. Babaannen o kenara bakıyor. Kâğıdın kimin adına olduğunu senden iyi biliyor.', 'kurtar_tapu'],
      [N, 'Cebindeki pirinç tekerleği istiyor. Avucuna koyuyorsun. Parmaklarıyla çeviriyor. Çeviriyor.', 'kurtar_piyano'],
      [N, 'Dışarıda bir sedye geçiyor. Babaannen gözlerini kapıdan çekip tavana dikiyor. Tavanda bir su lekesi. Onu sayıyor gibi.'],
      [N, 'Komodinde dünkü orkidelerden biri. Hemşire içeri taşımış. Babaannen çiçeğe bakıyor. Kimin getirdiğini sormuyor. Bakışı çiçekte bir saniye fazla kalıyor.'],
      [N, 'Hatice yastığı düzeltmek için eğiliyor. Babaannen onun bileğini tutuyor. Bırakmıyor. Hatice eğik kalıyor, yüzü babaannenin yüzüne bir karış.'],
      ['muzeyyen', 'Ev, {evlat}. Önce evi söyle. Sonra ben söyleyeceğim.'],
      [N, 'Doktorun sesi kulağında: eskiyi yeni sanabilir; düzeltmeyin, dinleyin. Hatice sana bakıyor. Bekliyor.']],
      ipucu: 'İtirafını senin cevabının üstüne kuracak. Bu odada yalanı en iyi kim tanır?',
      choices: [
        { t: 'Doğruyu söyle: “Ev yandı babaanne. Duvarlar ayakta. Kenan iki gündür yok.”', to: 'm2', set: 'ev_soylendi', guven: { muzeyyen: +1 }, toast: 'Babaannen gözünü kırpmadı.' },
        { t: 'Onu koru: “Ev yerinde. Kenan yolda, birazdan gelir.”', to: 'm2', set: 'ev_saklandi', guven: { muzeyyen: -1 }, toast: 'Babaannen saçındaki küle baktı.' },
        { t: '“Önce sen anlat. Bizim gecemiz bekler.”', to: 'm2', set: 'once_sen', guven: { hatice: +1 }, toast: 'Hatice sandalyeyi yatağa yaklaştırdı.' }] },

    m2: { set: 'hastane', mood: 'safak', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Yandı.', 'ev_soylendi'],
      [N, 'Tekrar etmiyor. Bir hesabın son satırını okur gibi söylüyor. Sonra Kenan’ın adını bir kere fısıldıyor. Başka bir şey demiyor.', 'ev_soylendi'],
      [N, 'Babaannen başını yastığa bırakıyor. “Yolda” diyor. Kelimeyi ağzında tartıyor. Sonra Hatice’ye bakıyor. Hatice gözünü kaçırıyor.', 'ev_saklandi'],
      ['muzeyyen', 'Peki. Yolda.', 'ev_saklandi'],
      ['muzeyyen', 'Akıllı çocuk. Bunu benden öğrenmedin. Dedenden de öğrenmedin. Kimden öğrendin?', 'once_sen'],
      [N, 'Cevap vermiyorsun. Gülümser gibi oluyor. Gülümsemiyor.', 'once_sen'],
      ['muzeyyen', 'Uyanırken bir isim söylemişim. Doktor size söylemedi, değil mi? Ben söyleyeyim. Saliha.'],
      [N, 'Hatice’nin elleri çarşaftan çekiliyor. Saliha. Rıfat’ın kızı. Hatice’nin annesi. Hatice bu adı kırk yıl bir mezar taşından başka yerde okumadı.'],
      ['muzeyyen', 'Kırk iki yıldır her uyandığımda o kızı görürüm. Bu sabah da gördüm. Sonra sizi gördüm.'],
      ['muzeyyen', 'Kırk iki yıl bu odaya girmeyi bekledim. Bu odayı değil. Böyle bir odayı. Kaçamayacağım bir yatak, kapıyı kapatamayacağım bir oda.'],
      [N, 'Hatice bir şey diyecek oluyor. Babaannen başını bir kere sallıyor. Hatice susuyor. Kırk yıllık bir işaret.'],
      ['muzeyyen', 'Dinleyin. Yarıda kesmeyin. Bir yerde susarsam elimi sıkın. Devam ederim.'],
      [N, 'Gözlerini tavana dikiyor. Sesi kısık, ama cümleleri yerinde. Kırk iki yıldır kafasında kurulmuş cümleler.'],
      ['muzeyyen', 'O yaz deden annesinin küpelerini sattı. Kumkapı’dan adamlar bahçe kapısına kadar geldi. Rıfat onları yolladı. Ben pencereden baktım.'],
      ['muzeyyen', 'Babanız on yaşındaydı. Bir gece kapıda bekleyen adamı gördü. “Anne, o amca kimi bekliyor?” dedi. “Babanı” diyemedim. “Kimseyi” dedim.'],
      ['muzeyyen', 'Ertesi sabah bir adama mektup yazdım. İmzasız. Yirmi yıllık evliliğimde yazdığım en kısa mektup.'],
      [N, 'Dinledikçe odanın sesi çekiliyor. Monitör. Koridor. Hatice’nin nefesi. Biri biri ardına.'],
      [N, 'Artık torun değilsin. Kırk iki yıl önce, bir eylül akşamında, Müzeyyen Karahanlı’sın. Kırk yaşındasın. Yazı masanın başındasın ve kalemin kâğıdın üstünde.']],
      next: 'y1' },

    // ---------- 1984: yalı ----------
    y1: { set: 'yali', bolum: 'Eylül 1984 · Karahanlı Yalısı · 20.40', mood: 'gece', on: [], lines: [
      [N, 'Yatak odanın penceresi açık. Boğaz’dan nemli bir rüzgâr giriyor. Perde bir kabarıyor, bir iniyor.'],
      [N, 'Yazı masanın çekmecesi açık. Lavanta kokulu kâğıtların. Açık mor. Annen her bayram bir deste gönderir. Bu yaz desteler çabuk bitti.'],
      [N, 'İlk mektubu ağustosta yazdın. Yer, saat, bir cümle. İmza yok. Gerisini o adam anladı.'],
      ['muzeyyen84', '“Cevdet bu gece her şeyini ortaya koyacak. Kazan ki bir daha oynamasın.”'],
      [N, 'O adamı geçen yıl bir düğünde tanıdın. Sana yalının pencerelerini sordu. Sonra piyanoyu. Sabahları çaldığını kimse bilmez. O biliyordu. Vapurdan duyarmış.'],
      [N, 'Masanın üstünde mücevher kutun. Kapağı açık. Çeyiz bileziklerin bir zarfın içinde. Annenden kalan iğne ve iki yüzük ikinci bir zarfta. Kutuda yalnızca alyansın kutusu kaldı. Alyans parmağında.'],
      [N, 'Öğleden sonra Kandilli’yi aradın. Ablana tek bir şey söyledin: “Bu gece telefon çalarsa açma.” Ablan “Neden?” demedi. Seni tanır. Yalnızca “Kaçta dönersin?” dedi. Cevap veremedin.'],
      [N, 'Koridorun ucunda oğlunun odası. Kapı aralık. Yatağın ucundan bir ayak sarkıyor. Battaniyeyi yine tekmelemiş. Örtmüyorsun. Birazdan babası çıkarken örtsün istiyorsun. Örtecek mi?'],
      [N, 'Bu akşam başka birine yazıyorsun. Kısa. Kalemi bastırarak.'],
      [N, '“Rıfat. Bu gece Tarabya. Gazinonun arka bahçesi, denize inen basamaklar. İkiyi yarım geçe. Bu gece burada ol.”'],
      [N, 'Sayfayı destenin üstünden yırtıyorsun. Kenarı eğri kalıyor. Alttaki sayfaya kalemin izi geçti. Bir isim. Fark ediyorsun. Vaktin yok.'],
      [N, 'Aşağıdan Cevdet’in sesi geliyor. Telefonda biriyle konuşuyor. Kısa, alçak. “Bu gece. Evet. Geleceğim.” Ahize yerine konuyor. Merdivenden çıkan ayak sesleri çalışma odasına sapıyor. Kapı kapanıyor. Anahtar dönüyor.'],
      [N, 'Ajandasını kilitledi. İçine ne yazdığını biliyorsun. Tek bir kelime. Onu da sen yazdırdın.'],
      [N, 'Kalemin kapağını kapatmıyorsun. Nişanda Cevdet’e bir dolma kalem almıştın. O da sana aynısını. Yirmi yıl önce bu bir şaka gibiydi.'],
      [N, 'Arka merdivenden bahçeye iniyorsun. Mutfaktan ekmek kokusu. Hatice hamur yoğuruyor, bir şarkı mırıldanıyor. Seni görmüyor.'],
      [N, 'Manolyanın altından bahçıvan kulübesine yürüyorsun. Kapının altından ışık sızıyor. Rıfat ağ onarıyor. Martı iskelede, halatı gergin.'],
      [N, 'Kâğıt avucunda nemleniyor. Kapının önünde duruyorsun. İçeride makas sesi kesiliyor. Rıfat ayak sesini tanıdı. Ne kadarını söyleyeceksin?']],
      ipucu: 'Rıfat bu gece orada olacak; bunu değiştiremezsin. Ona ne kadar söylersen, bahçede o kadarını senden önce bilecek.',
      choices: [
        { t: 'Kâğıdı kapının altından it. Bekleme.', to: 'y2', set: 'rifata_not', toast: 'Makas sesi bir süre sonra yeniden başladı.' },
        { t: 'İçeri gir ve her şeyi anlat: masayı, Nevzat’ı, yalıyı.', to: 'y2', set: 'rifata_plan', guven: { muzeyyen: +1 }, toast: 'Rıfat makası bıraktı. Bir kez bile sözünü kesmedi.' },
        { t: 'Kâğıdı eline ver: “Ne olursa olsun Bey’i eve getir. Sorma.”', to: 'y2', set: 'rifata_yalvar', guven: { hatice: +1 }, toast: 'Rıfat kâğıdı okumadan cebine koydu.' }] },

    y2: { set: 'yali', mood: 'gece', on: ['rifat?!rifata_not'], lines: [
      [N, 'Kâğıt kapının altından kayıp gidiyor. İçeride bir sandalye gıcırdıyor. Kapı açılmıyor. Manolyaya varmadan kulübenin ışığı sönüyor.', 'rifata_not'],
      [N, 'Anlatıyorsun. Mektubu. Nevzat’ı. Kazanırsa kalksın diye kurulan ilk kapıyı. Kalkmazsa kaybetsin diye kurulan ikinciyi. Yalının Nevzat’tan sana, senin adına döneceğini.', 'rifata_plan'],
      ['rifat', 'Nevzat Bey size yalıyı neden versin Hanımım?', 'rifata_plan'],
      [N, '“Söz verdi” diyorsun. Rıfat ağın düğümünü çekiyor. Bir kere. İki kere. “Ne kadar istiyor?” diye soruyor. Söylüyorsun. Neden sorduğunu sormuyorsun.', 'rifata_plan'],
      ['rifat', 'Bey’i eve getiririm Hanımım. Siz nerede olacaksınız? Bunu da mı sormayayım?', 'rifata_yalvar'],
      [N, '“Sorma” diyorsun. Rıfat kasketini alıyor. Kâğıt cebinde; okumadı. Okumadan nereye gideceğini nasıl bilecek?', 'rifata_yalvar'],
      [N, 'Yukarı dönüyorsun. Çalışma odasının kapısının altından ışık sızıyor. İçeriden kasanın çarkı. Sağa üç. Sola bir. Sağa yedi. Yirmi yılda sen de ezberledin.'],
      [N, 'Kahve getirecektin. Vazgeçtin. Kalem elinde, kapağı açık. Kapıyı itiyorsun.'],
      [N, 'Cevdet kasanın kapağını itiyor. Çark sıfırda değil. Ceketinin iç cebi hafifçe şişik. “Ne aldın?”'],
      [N, '“Tapuyu” diyor. “Bu gece masaya oturuyorum.” Yirmi yılda ilk kez doğruyu bu kadar çabuk söylüyor. Kalemin ucu titriyor. Kalem senin elinde.', 'gercegi_soyledi'],
      [N, '“Masaya” diyorsun. Vazo masanın köşesinde. Geçen sefer duvara atmıştın. Bu sefer kravatına uzanıyorsun. Gözüne bakmıyorsun; bakarsan anlar.', 'gercegi_soyledi'],
      [N, '“Bankaya” diyor. “Sabah imza var.” Tarabya’yı sen seçtin, saati sen yazdın. Ağzından kaçıyor: “Banka Tarabya’da şube mi açtı Cevdet?”', 'yalan_soyledi'],
      [N, 'Cevdet’in yüzü bembeyaz oluyor. Ona göre Tarabya’yı sana kimse söylemedi. Kendini ele verdin. Kravatına uzanıyorsun. Ellerine bir iş lazım.', 'yalan_soyledi'],
      [N, 'Düğümü bir kere sıkıyorsun, sonra gevşetiyorsun. “Git” diyorsun. “Ama bu gece son olsun. Kendine söz ver.” Sesin sana yabancı.'],
      [N, 'Cevdet bir şey diyecek oluyor. Söylemiyor. Ceketinin cebini düzeltiyor. Tapunun köşesi kumaşın altından bir an beliriyor, kayboluyor.', 'gercegi_soyledi'],
      [N, 'Cevdet ne diyeceğini bilmiyor. Senin ne bildiğini bilmiyor. Yirmi yılda ilk kez bir kapının iki yanında aynı soruyu soruyorsunuz.', 'yalan_soyledi'],
      [N, 'Kalemin ucundan halıya bir damla düşüyor. Görüyorsun. Silmiyorsun. Bu gece silinecek çok şey var.'],
      [N, 'Eşikte bileğindeki saate bakıyorsun. Dokuz buçuk. Martı’nın halatı şimdiye çözülmüş olmalı.'],
      [N, '“Geç kalma.” Yirmi yıldır bunu kapı kapanırken, sırtın dönükken söylersin. Bu akşam yüzüne bakarak söylüyorsun. Neye geç kalmamasını istediğini sen de bilmiyorsun.'],
      [N, 'Arka merdivenden iniyorsun. Mutfak kapısı aralık. Hatice’ye “Gece serin olur, Bey paltosuz çıkmasın” demiştin. Basamakta duruyorsun.'],
      [N, 'Hatice tabağı Cevdet’in önüne itiyor. Cevdet “Sonra” diyor. Hatice itiraz etmiyor. Bu evde kimse Cevdet’e itiraz etmez. Sen de etmedin. Bu gece başka bir yoldan ediyorsun.'],
      [N, 'Cevdet’in eli yeleğinin cebinde. Bir şey çıkarıp Hatice’nin avucuna bırakıyor. Küçük, pirinç. Babasının anahtarı. Yirmi yılda sana bir kere bile göstermediği anahtar.', 'anahtar_verdi'],
      [N, 'Cevdet’in eli yeleğinin cebinde bir şeyi tartıyor. Çıkarmıyor. “Yat sen kızım” diyor. Elini fazla hızlı çekiyor.', 'anahtar_cepte'],
      [N, 'Hatice’nin kaşları Cevdet’in kaşları. Bunu senden başka kimse görmüyor. Sen on yedi yıldır görüyorsun.'],
      [N, 'Bahçe kapısından çıkıyorsun. Yokuşun dibinde taksi bekliyor. Şoföre “Kandilli” diyorsun. Köşeyi dönünce “Tarabya” diyorsun. Şoför dikiz aynasından bakıyor. Kaç kere daha bakacak?']],
      next: 'g1' },

    // ---------- 1984: gazino ----------
    g1: { set: 'gazino_ust', bolum: 'Tarabya · Gazinonun üst katı · 22.30', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Sahil yolu boş. Sağında su, solunda karanlık yalılar. Her birinin içinde bir masa, bir kasa, bir koca. Taksi Tarabya’da, gazinonun yan sokağında duruyor. Şoföre fazlasını veriyorsun. “Beni görmedin.” Gülüyor. “Kimseyi görmem Hanımefendi.”'],
      [N, 'Gazinoya mutfak kapısından giriyorsun. Kapıcı başıyla arka merdiveni gösteriyor. Bahşişini önceden aldı. Adını sormadı.'],
      [N, 'Salondan orkestranın akordu geliyor. Rakı kokusu, kızarmış ekmek, kolonya. Yirmi yıl önce Cevdet seni buraya bir kere getirmişti. Dans etmiştiniz. Masaların arasından sana bakan adamları saymıştın. Şimdi kimse bakmıyor.'],
      [N, 'Üst kat. Yeşil çuhalı masa, tavandan sarkan tek lamba, üç sandalye. Duvarda büyük bir ayna. Köşede bir portmanto.'],
      [N, 'Nevzat pencerenin önünde. Kırk yaşında. Gömleğinin kolları kıvrık. Seni görünce sigarasını söndürüyor.'],
      ['nevzat84', 'Müzeyyen Hanım. Gelmezsiniz diye bahse girecektim. Kimse benimle girmedi.'],
      [N, 'Trençkotunu çıkarıyorsun. Portmantoya asıyorsun. Bu hareketi kırk iki yıl hatırlayacaksın.'],
      [N, 'Vahap köşede yeni desteleri diziyor. Uzun parmaklı, kel bir adam. Ona bir zarf uzatıyorsun. İçinde çeyiz bileziklerin. Vahap zarfı tartmadan cebine koyuyor.'],
      ['krupiye', 'Gece yarısından sonra kartlar Beyefendi’ye gelecek Hanımefendi. Saat ikiye kadar. Sonrası sizin işiniz.'],
      [N, 'İlk kapı bu. Cevdet kazanacak. Bütün borcunu kapatacak kadar. Sonra Nevzat ona bir teklif yapacak: tapunu al, fişlerini al, kalk. Tek şart: bir daha hiçbir masaya oturmayacaksın.'],
      [N, 'Kalkarsa kimse bir şey kaybetmez. Kalkmazsa ikinci kapı var. O kapıyı düşünmek istemiyorsun. Düşünmeden onu da kurdun.'],
      ['nevzat84', 'Oturmayacak mısınız? Sandalyeniz hazır. Bütün gece hazır olacak.'],
      [N, 'Üçüncü sandalyeye bakıyorsun. Masaya özenle yanaştırılmış. Arkalığı temiz. Oturmuyorsun. “Ben burada olmayacağım” diyorsun. “Yan odada olacağım. O kadar.”'],
      ['nevzat84', 'Yan oda da bir sandalyedir Müzeyyen Hanım. Masaya bakan her yer bir sandalyedir.'],
      [N, 'Ona neden güvendiğini kendine bir kere daha soruyorsun. Cevap aynı. İstanbul’da Cevdet’i masadan kaldırabilecek tek adam, onun yenmek istediği adam. Başkasını dinlemez. Kendinden zengin birini dinler.'],
      ['nevzat84', 'Bir kâğıt istemiştim. Getirmeyeceğinizi biliyordum. Ben yazdırdım.'],
      [N, 'Çuhanın üstüne daktiloyla yazılmış bir kâğıt koyuyor. İki paragraf.'],
      [N, '“Bu gece Tarabya’da kurulan masa benim isteğimle kurulmuştur. Kocam Cevdet Karahanlı yalıyı bu masada kaybederse, Nevzat Arslan yalıyı bir lira bedelle bana devredecektir.”'],
      [N, '“Karşılığında: yalı bir gün satılırsa, ilk teklif Nevzat Arslan’a yapılacaktır.” Altında iki imza yeri. Biri dolu. Nevzat’ın imzası, uzun ve yatık.'],
      [N, 'Bir lira. Kâğıdın üstünde bir yalının fiyatı. Bir liraya bir çay bile içilmez. Nevzat’ın parmağı o kelimenin üstünde duruyor. Tırnağı kısa, temiz. Simit sepeti taşımış bir el.'],
      ['nevzat84', 'Acele etmem Müzeyyen Hanım. Yalı bir gün satılır. Herkes bir gün satar. O gün kapıyı ben çalarım. O kadar.'],
      [N, 'Dolma kalem elinde. Kapağı hâlâ açık. Aşağıda orkestra akort ediyor. Bir keman, sonra bir ud. Kâğıdın üstüne eğiliyorsun.']],
      ipucu: 'Bu kâğıt bu geceden sonra senin olmayacak. Kırk iki yıl sonra biri onu bir kapıda tutacak; üstünde ne kalacağını şimdi sen belirliyorsun.',
      choices: [
        { t: 'Okuduğun gibi imzala. Adını, soyadını, tarihi.', to: 'g2', set: 'anlasma_imza', toast: 'Nevzat kâğıdı katlayıp göğüs cebine koydu.' },
        { t: 'İkinci paragrafın üstüne çapraz bir çizgi çek. Sonra imzala.', to: 'g2', set: 'anlasma_cizgi', guven: { muzeyyen: +1 }, toast: 'Nevzat çizgiye baktı. Gülümsedi.' },
        { t: 'İmzanın altına kendi elinle bir satır ekle: “Bu masa bir gecelik. Cevdet’e bir daha kart verilmeyecek.”', to: 'g2', set: 'anlasma_ek', toast: 'Nevzat satırı iki kere okudu.' }] },

    g2: { set: 'gazino_ust', bolum: 'Tarabya · 23.00', mood: 'gece', on: ['nevzat84', 'krupiye', 'cevdet'], lines: [
      ['nevzat84', 'Teşekkür ederim. Bundan sonrası kolay.', 'anlasma_imza'],
      ['nevzat84', 'Çizgi de bir imzadır Müzeyyen Hanım. Ama ben bu kâğıdı çizgisiyle de saklarım. Kâğıt kâğıttır.', 'anlasma_cizgi'],
      ['nevzat84', 'Bir gecelik. Peki. Kadınlar her şeyin süresini yazar. Biz unuturuz.', 'anlasma_ek'],
      [N, 'Aşağıda bir taksi kapısı kapanıyor. Pencereden bakıyorsun. Cevdet ceketini düzeltiyor. Elini iç cebine götürüyor. Tapu yerinde mi, bakıyor.'],
      [N, 'Taksi motoru kapanıyor. Cevdet gazinonun tabelasına bakıyor. Bir an. Sonra ön kapıya yürüyor. Kumkapı’nın arabası daha gelmedi. Gelecek. Kapıcı onu da biliyor.'],
      [N, 'Nevzat yan kapıyı gösteriyor. Gazinocunun küçük yazıhanesi. Kapısı buzlu camlı. Bir masa, bir hesap makinesi, bir sandalye. Giriyorsun. Kapıyı aralık bırakıyorsun.'],
      [N, 'Aralıktan masayı göremezsin. Aynayı görürsün. Ayna masayı görür.'],
      [N, 'Merdivende Cevdet’in topuğu. Yirmi yıldır aynı ritim. Kapı açılıyor. Aynada portmanto görünüyor. Trençkotun orada. Açık renkli, ince. Unuttun.'],
      [N, 'Cevdet portmantonun önünden geçiyor. Bakmıyor. Nefesini ancak o oturunca bırakıyorsun.'],
      [N, 'Nevzat ona Kandilli’yi soruyor. Ablanın hastalığını. Kandilli’yi Nevzat’a sen yazdın. Fazla konuşan bir adamın eline kâğıt verdin.', 'gercegi_soyledi'],
      [N, 'Nevzat “Kadınlar her şeyi bilir” diyor. Aynada Cevdet’in ensesi kızarıyor. Akşam ağzından kaçan Tarabya şimdi bu odada, ikinizin arasında asılı.', 'yalan_soyledi'],
      [N, 'Cevdet paltosunu çıkarırken cebinden bir şey çuhaya düşüyor. Pirinç anahtar. Nevzat soruyor: neyi açar? “Hiçbir şeyi.” Mahzendeki sandığı açar. Sen biliyorsun. Cevdet bildiğini bilmiyor.', 'anahtar_cepte'],
      [N, 'Cevdet’in eli yeleğinin cebine gidiyor. Boş. Bir dakika sonra yine gidiyor. Anahtar Hatice’nin önlüğünde. Bu gece o kızın cebindeki şey bu masadaki her şeyden ağır.', 'anahtar_verdi'],
      [N, 'İlk eller yavaş. Nevzat konuşuyor. İskeleyi anlatıyor, simit sepetini, piyanoyu. “Müzeyyen Hanım hâlâ çalıyor mu?” Aynaya bakmıyor. Bakması gerekmiyor.'],
      [N, '“Çalıyor” diyor Cevdet. Sesi düz. Senin sabahlarını yirmi yıldır duymadığını sanıyordun. Duyuyormuş.'],
      [N, 'Yazıhanenin masasında bir hesap defteri, bir kül tablası, bir bardak su. Suyu içmiyorsun. Bardağın dibinde lambanın aynadan yansıyan ışığı titriyor. Her kart dağıtıldığında bir kere.'],
      [N, 'Aynada Cevdet’in elleri. Yirmi yıl önce nikâh masasında o eller titremişti. Kalemi düşürmüştü. Sen eğilip almıştın. Şimdi titremiyorlar. Kartları tutarken hiç titremezler.'],
      [N, 'Gece yarısı geçiyor. Vahap’ın başparmağı destenin köşesinde duruyor. Cevdet’in önündeki fişler büyüyor. Her fiş bir bilezik.'],
      [N, 'Cevdet eli masaya vuruyor. Yeni deste istiyor. Mühürü kendi koparıyor, kendi karıyor. Kartlar yine ona geliyor. Yazıhanenin karanlığında elini ağzına bastırıyorsun.', 'hile_gordu'],
      [N, 'Hile destede değil. Hile Nevzat’ın elinde. Kaybetmeyi bilen adam, kartı ne olursa olsun kaybeder.', 'hile_gordu'],
      [N, 'Cevdet Vahap’la göz göze geliyor. Bir şey anlıyor. Susuyor. Fişlerini topluyor. Yirmi yıldır kendisini kazandıran krupiyelere hiç soru sormadı. Bu gece de sormuyor.', 'hile_sustu'],
      [N, 'Cevdet kartlarına değil, Nevzat’a bakıyor. Nevzat aynaya bakıyor. Senin aynana. Eli göğüs cebine gidiyor. Orada katlanmış bir kâğıt var. Açık mor. İlk mektubun.', 'nevzat_izledi'],
      [N, 'Midene bir taş oturuyor. Cevdet o rengi yirmi yıldır yazı masanda görür. Gördü mü?', 'nevzat_izledi'],
      [N, 'Saat biri geçiyor. Cevdet bütün borçlarını kapatacak kadar kazandı. Fazlasıyla. Şimdi kalkacak. Sen bunun için bilezik verdin. Kalk Cevdet.'],
      [N, 'Nevzat aynaya bir kez bakıyor. Bu sefer bakıyor. Sonra Cevdet’e dönüp bir şey söylüyor. Teklif değil daha. Yoklama. “Yorulmadınız mı Cevdet Bey?”'],
      [N, 'Cevdet gülüyor. Fişlerini bir eliyle dağıtıp yeniden topluyor. Yirmi yıldır kazandığı gecelerde yaptığı hareket. Bu hareketi ilk yıl sevmiştin.'],
      [N, 'Kalkmıyor. Bir el daha istiyor.'],
      [N, 'Yazıhanenin arka kapısından aşağı iniyorsun. Salonun karanlık bir köşesine oturuyorsun. Bir kahve söylüyorsun. Fincanın kenarı rujunla boyanıyor. Merdivenin başını görebiliyorsun. Kalkarsa o merdivenden inecek. İnecek mi?']],
      next: 'k1' },

    // ---------- Bugün: bilgi kırılması ----------
    k1: { set: 'hastane', bolum: 'Bugün · Yoğun bakım', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Bileziklerimi o krupiyeye ben verdim. Deden o gece kazandıysa benim yüzümden kazandı.'],
      [N, 'Babaannen gözlerini kapatıyor. Konuşmaya ara veriyor. Hatice pipeti uzatıyor. Babaannen içmiyor. Elini sıkıyorsun; dediği gibi. Gözlerini açıyor.'],
      [N, 'Defterdeki kelime gözünün önünde. Dedenin kalemi kâğıdı yırtmıştı: “lehime.” Biri onu önce kazandırıyordu. Sen, onun gözünden, bunu tuzağın ilk adımı sandın.'],
      [N, 'Tuzak değilmiş. Kapıymış. Çıkış kapısı. Kapıyı açan kadın şimdi elini tutuyor. Tuzak ikinci kapıymış. Onu da o kurmuş.'],
      [N, 'O sabah defteri onun başucunda okumuştun. “Lehime” dediğin an monitörün çizgisi sıklaşmıştı. Duymuş.', 'basucunda'],
      [N, 'Kenan o kelimeye gelince durmuştu. Sana bakmıştı. Soracaktı. Sormamıştı. Şimdi burada olsa sorardı.', 'kenan_cagrildi'],
      [N, 'Selim’in sesi kulağında: “Babam bir kere ‘Cevdet kazanıyordu’ demişti. ‘Kalkmasını bekledim. Kalkmadı.’” Nevzat da beklemiş. İkisi de beklemiş.', 'selim_arandi'],
      ['muzeyyen', 'Kalksın diye kurdum. Kalkmadı. Kalksaydı sizin bu sabahınız başka olurdu.'],
      [N, 'Bütün hayatın boyunca bildiğin hikâye iki cümleydi: deden yalıyı bir masada kaybetti; kazanan adam Nevzat Arslan’dı. İki cümle de doğru. Arada kalan her şey yanlış.'],
      [N, 'Hatice yatağın demirinden elini çekiyor. Önlüğü yok; eli önlüğün cebini arıyor. Kırk iki yıl önce o cepte bir anahtar vardı. Cebi olmayan bir paltoya iniyor eli.'],
      ['hatice', 'Hanımım. Bey bunu biliyor muydu?'],
      ['muzeyyen', 'Defterinin bir sayfasında “M. bilmemeli” yazıyor. Kırk yıl okudum. Neyi bilmemeliymişim? Yoksa bildiğimi bilmesin diye mi yazdı?'],
      [N, 'O sayfa cüzdanında. Dörde katlı. Babaannenin gözü komodindeki boşluğa gidiyor. Defter orada değil. Cüzdan ceketinde ağırlaşıyor.', 'sayfa_cepte'],
      [N, 'O sayfayı yerinde bırakmıştın. Babaannen kırk yıl onu okumuş. Her okuyuşta aynı soru. Cevabı veren olmamış.', 'sayfa_yerinde'],
      ['muzeyyen', 'Sonra. Önce gece bitsin. Gece daha bitmedi.'],
      [N, 'Elini sıkıyorsun. Devam ediyor. Oda yeniden çekiliyor. Bir kahve fincanı. Bir merdiven başı. Saat biri kırk geçiyor. Merdivenin başında biri mi beliriyor?']],
      next: 'g3' },

    g3: { set: 'gazino_ust', bolum: 'Tarabya · 01.40', mood: 'gergin', on: ['nevzat84'], lines: [
      [N, 'Kahve soğuyor. Bir saattir merdivenin başına bakıyorsun. Orkestra tangodan eski bir şarkıya geçti, sonra yine tangoya. Garson iki kere geldi. İkisinde de bir şey istemedin.'],
      [N, 'Merdivenin başında Cevdet. Kravatı düzgün, yüzü bembeyaz. Lavaboya yürüyor. Fincanı bırakıyorsun. Kahve hâlâ sıcak. Mutfaktan arka merdivene.'],
      [N, 'Garson fincanı kaldıracak. Ona öyle söyledin. Bir fincan bile iz bırakır.'],
      [N, 'Arka merdiven dar ve dik. Topukların demirde ses yapıyor. Ayakkabılarını çıkarıp elinde taşıyorsun. Çoraplarının altında soğuk basamaklar. Kırk yaşında bir hanım, ayakkabıları elinde, bir gazinonun arka merdiveninde.'],
      [N, 'Üst kat. Nevzat masada yalnız. Vahap köşede desteleri sayıyor. Nevzat seni görünce kalkmıyor. Sesini alçaltıyor.'],
      ['nevzat84', 'Kalkmıyor Müzeyyen Hanım. Teklifi etmedim daha. Etsem de kalkmayacak. Gözünü gördüm.'],
      [N, 'Koridordan jetonun düşüşü geliyor. Telefon. Cevdet bir numara çeviriyor. Hangisi, biliyorsun. Ablana “Bu gece telefon çalarsa açma” demiştin.'],
      [N, 'Kandilli’de bir telefon çalıyor, çalıyor. Ablan yatağında, gözleri açık, sayıyor. Sen burada sayıyorsun.'],
      [N, 'Bir jeton daha. Bu sefer kısa. Biri açtı, Cevdet kapattı. Yalı. Hatice. Ne diyecekti ona?'],
      [N, 'Masada Cevdet’in fişleri. Yığın dirseğine kadar. Bileziklerinin karşılığı, borçların karşılığı, fazlası. Bir tanesini alıp parmaklarında çeviriyorsun. Plastik. Hafif.'],
      ['nevzat84', 'Neden kalkmaz, biliyor musunuz? Kazanırken kalkan adam bir daha kazanacağına inanmaz. Kocanız inanıyor. Bu gece ona inanç verdiniz.'],
      ['nevzat84', 'İkiyi on geçe büyük el. İkinci kapı. Söz verdiğimiz gibi. Yoksa vazgeçtiniz mi?'],
      [N, 'Trençkotun portmantoda. Uzanıp alıyorsun. Kolunun üstünde ağır. Koridorda musluk kapanıyor. Bir dakikan var. Belki daha az.']],
      ipucu: 'Büyük el bu gece oynanacak. Değişecek olan, kırk iki yıl sonra o eli kimin dağıttığını kendine nasıl anlatacağın.',
      choices: [
        { t: '“Geç. İkinci kapı.”', to: 'g3b', set: 'ikinci_kapi_evet', guven: { muzeyyen: -1 }, toast: 'Nevzat başını salladı.' },
        { t: '“Bir el daha bekle. Belki kalkar.”', to: 'g3b', set: 'ikinci_kapi_bekle', toast: 'Nevzat saatine baktı.' },
        { t: '“Hayır. Bitti. Bırak kazansın, kalkıp gitsin.”', to: 'g3b', set: 'ikinci_kapi_hayir', guven: { muzeyyen: +1 }, toast: 'Nevzat cevap vermedi. Gülümsedi.' }] },

    g3b: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      ['nevzat84', 'Vahap birazdan aşağı iner. Zarfı ona siz verirsiniz. Ben sizin paranıza dokunmam.', 'ikinci_kapi_evet'],
      ['nevzat84', 'Bir el. Saat ikiyi on geçe kalkmamışsa ben kalkmasını beklemem Müzeyyen Hanım. Ben de yoruldum.', 'ikinci_kapi_bekle'],
      ['nevzat84', 'Bitti. Peki. Kazansın. Kalksın.', 'ikinci_kapi_hayir'],
      [N, 'Sesi fazla yumuşak. Kül tablasına bakıyor. Sana bakmıyor. Neden bakmıyor?', 'ikinci_kapi_hayir'],
      [N, 'Kapının kolu dönüyor. Yazıhaneye kayıyorsun. Buzlu camın ardında Cevdet’in gölgesi. Nevzat’ın sesi: “Kendi kendime konuşurum Cevdet Bey. Yaşlanıyorum.”'],
      [N, 'Yazıhanenin karanlığında duvara yaslanıyorsun. Camın öbür yanında sandalyenin gıcırtısı. Cevdet oturdu. Kartlar dağıtılıyor. Fişlerin şıngırtısı. Bu sesi yirmi yıldır tanırsın; gece yarısı, onun ceplerinden komodine boşalırken.'],
      [N, 'Arka kapıdan, dar bir merdivenden, mutfağın buharından geçip bahçeye çıkıyorsun. Trençkot kolunda. Islak, tuzlu bir rüzgâr. Denize inen basamaklar. Bir bank.'],
      [N, 'Banka oturuyorsun. Mendilini çıkarıp alnını siliyorsun, yanına bırakıyorsun. Çantandan bir sigara çıkarıyorsun. Masadaki paketten aldın. Kırk yaşında ilk sigaran. Yakmayı biliyor musun?']],
      next: 'b1' },

    // ---------- 1984: gazinonun arka bahçesi ----------
    b1: { set: 'gazino_bahce', bolum: 'Gazinonun arka bahçesi · 02.00', mood: 'gece', on: ['krupiye'], lines: [
      [N, 'Biliyorsun. Öksürüyorsun. Filtrede rujun kalıyor. Dumanı denize üflüyorsun. Karşıda Beykoz’un ışıkları.'],
      [N, 'Mutfak kapısı açılıyor. Vahap. Ceketini ilikleyerek basamakları iniyor.'],
      ['krupiye', 'Hanımefendi. Saat iki. Beyefendi kalkmadı.'],
      [N, 'Çantandan ikinci zarfı çıkarıyorsun. Annenden kalan iğne, iki yüzük. Vahap bu sefer zarfı tartıyor. Cebine koyuyor. Ceketi dolgunlaşıyor.', 'ikinci_kapi_evet'],
      ['krupiye', 'Dört papaz Hanımefendi. Usul budur.', 'ikinci_kapi_evet'],
      [N, '“Bir el daha” diyorsun. Vahap başını sallıyor. “Nevzat Bey bir el bekledi Hanımefendi. Araba aşağıda. Şoför bir zarf verdi.”', 'ikinci_kapi_bekle'],
      [N, 'Ceketi dolgun. Zarfı sen vermedin. Büyük eli kim dağıtıyor şimdi, sen mi, Nevzat mı? Aradaki fark bir ceket cebi kadar.', 'ikinci_kapi_bekle'],
      [N, '“Ben vazgeçtim” diyorsun. “Nevzat Bey’e söyledim.” Vahap’ın yüzünde bir şey kıpırdıyor. Acıma mı, eğlence mi?', 'ikinci_kapi_hayir'],
      ['krupiye', 'Nevzat Bey vazgeçmedi Hanımefendi. Şoförü bir zarf verdi. Ben dağıtırım. Kim öderse.', 'ikinci_kapi_hayir'],
      [N, 'Ceketi dolgun. Sen bir şey vermedin. Plan elinden çıktı. Ne zaman? Şimdi mi, ilk mektubu yazdığın gece mi?', 'ikinci_kapi_hayir'],
      [N, 'Vahap basamakları çıkıyor. Kapı arkasından kapanıyor. Mandalın sesi.'],
      [N, 'Saat ikiyi on geçiyor. Yukarıda lamba yanıyor. Perdenin ardında bir gölge kalkıyor, pencereye gidiyor. Nevzat. Sırtı masaya dönük.'],
      [N, 'Orkestra mola vermiş. Yukarıdan ses gelmiyor. Sessizlik geliyor. Yıllarca kasada duran bir kâğıt şimdi çuhanın üstünde.'],
      [N, 'Bahçe denize doğru basamak basamak iniyor. Bir çınar, kurumuş bir havuz, budanmamış güller. Rıfat bu gülleri görse makasını çıkarırdı.'],
      [N, 'İskelenin ucu karanlık. Saat henüz ikiyi yarım geçmedi. Rıfat gelecek mi? Kâğıdı okudu mu? Martı bu saatte Tarabya açıklarında bir yerde, ışıksız mı bekliyor?'],
      [N, 'Sigara parmaklarının arasında sönmüş. Bir daha yakmıyorsun. İzmariti çakılların arasına bırakıyorsun. Kırk iki yıl sonra kimse bulmayacak. Biri bulacak.'],
      [N, 'İkiyi otuz beş geçe mutfak kapısı yeniden açılıyor. Nevzat. Paltosuz. Elinde sigarası. Bankın öbür ucuna oturuyor.'],
      ['nevzat84', 'Bitti.'],
      ['nevzat84', 'Teklifi yaptım. “Karahanlılar kazanırken masadan kalkmaz” dedi. Gurur iyi bir şeydir Müzeyyen Hanım. Pahalıdır.', 'gurur'],
      ['nevzat84', '“Bu şartı sana kim söyletiyor” dedi. Gözümü kırptım. Sayıyordu. Ne kadarını anladı, bilmiyorum.', 'nevzat_sartini_sordu'],
      ['nevzat84', 'Tapunun yanına bir anahtar koydu. Pirinç. Başında çapa. Ben kapı istemem. Ama o çapayı bir yerden hatırlıyorum.', 'anahtar_masada'],
      ['nevzat84', 'Senedin ikinci nüshasındaki boşluğa çizgi çekti. Bastırarak. Kâğıdı az kalsın yırtıyordu.', 'senet_cizdi'],
      ['nevzat84', 'İmzaladı, boşluğa bakmadı. İkinci nüsha ceketimde. Lazım olur.', 'senet_bos'],
      [N, 'Nevzat’ın yüzü karanlıkta. Yalnızca sigarasının ucu. Her nefeste yanağının bir kısmı aydınlanıyor, sonra kayboluyor. Kazanan bir adamın yüzü bu. Kazanan bir adam neden bu bahçeye iniyor?'],
      [N, 'Sigarasının külü dizine düşüyor. Silkelemiyor. İzmariti çakılların arasına atıyor. Seninkinin yanına.'],
      ['nevzat84', 'Kumkapı’nın adamları ön kapıda. Kapıcı onu arkadan çıkaracak. Bunu ben ayarlamadım. Bu gece herkes her şeyi biliyordu Müzeyyen Hanım. Bir o bilmiyordu.'],
      [N, '“Sabah dokuz” diyorsun. “Bir lira.” Nevzat cevap vermeden mutfak kapısı çarpıyor. Ayak sesleri. Yirmi yıldır tanıdığın bir yürüyüş.'],
      [N, 'Nevzat kalkıyor. Duvarın dibinden sokağa çıkan patikada kayboluyor. İskelenin ucunda bir fener yanıyor. Ne zaman geldi? Mendilin bankta. Uzanmaya vaktin yok. Basamakların başında bir gölge. Cevdet. Nereye?']],
      ipucu: 'Cevdet bu bahçede Rıfat’la konuşacak. Ne kadarını duyacağın, kırk yıl boyunca kime ne borçlu olduğunu bilip bilmeyeceğini belirler.',
      choices: [
        { t: 'Kurumuş havuzun ardındaki çınarın gölgesine geç. Dinle.', to: 'b2d', set: 'bahce_dinledi', toast: 'Çınarın kabuğu avucuna battı.' },
        { t: 'Demir merdivene kaç. Duymak istemiyorsun.', to: 'b2k', set: 'bahce_kacti', guven: { muzeyyen: -1 }, toast: 'Merdivenin demiri soğuktu.' },
        { t: 'Çınarın ardından fenerin ışığına bir adım at. Rıfat seni görsün. Parmağını dudağına götür.', to: 'b2d', set: 'rifat_gozgoze', guven: { hatice: +1 }, toast: 'Fener bir an titredi.' }] },

    b2d: { set: 'gazino_bahce', mood: 'gece', on: ['cevdet', 'rifat'], lines: [
      [N, 'Fener iskelenin ucunda. Işık bir anlığına sana dönüyor. Rıfat yüzünü görüyor. Parmağın dudağında. Fener başka yöne dönüyor. Rıfat bu gece seni görmedi. Kırk yıl da görmeyecek.', 'rifat_gozgoze'],
      [N, 'Cevdet sahil duvarına yürüyor. Suya bakıyor. Uzun uzun. Bir adım daha atarsa? Avucun çınarın kabuğunda. Atmıyor. Geri çekiliyor.'],
      [N, 'Bankın önünde eğiliyor. Beyaz bir şey alıyor. Mendilin.'],
      [N, 'Katlıyor. Göğüs cebine koyuyor. Elini bir süre cebin üstünde tutuyor. Kokuyu tanıdı mı?', 'mendil_cepte'],
      [N, 'Kokluyor. Bir süre elinde tutuyor. Sonra banka geri bırakıyor. Dudakları kıpırdıyor. Kendine bir şey söylüyor.', 'mendil_birakti'],
      [N, 'Fener basamakları çıkıyor. Rıfat. Kasketi göğsünde. Konuşuyorlar. Rüzgâr kelimeleri sana getiriyor, sonra götürüyor.'],
      [N, 'Rıfat “Sordum, ettim” diyor. Kime sordu? Sana. Akşam kulübede. Nevzat’ın ne isteyeceğini sen söyledin. Rıfat şimdi o rakamı sayıyor. Birikimini. Martı’yı. Bağı.', 'rifata_plan'],
      [N, 'Rıfat birikiminden, Martı’dan, bağdan söz ediyor. “Sordum, ettim.” Kime? Senin kâğıdında bir saat ve bir yer yazıyordu, o kadar.', 'rifata_not'],
      [N, '“Bey’i eve getir” demiştin. Rıfat birikiminden, Martı’dan, bağdan söz ediyor. Bey’i eve değil, evi Bey’e getirecek.', 'rifata_yalvar'],
      [N, 'Yalıyı geri alacak. Tapu onun adına olacak. Karşılığında sessizlik. Hatice hiçbir zaman bilmeyecek.'],
      [N, 'Hatice. Rıfat bu adı söylerken sesi değişmiyor. Cevdet’in omuzları çöküyor.'],
      [N, 'Rıfat Saliha’yı anlatıyor. İlacı. Adı yazılmadan gelen parayı. Senin saydığın eksiği. Kabuğun avucunu kesiyor. Elini çekmiyorsun.'],
      [N, '“Bu ev bir gün onun olacak.” Rıfat bunu Cevdet’e söylüyor. Ama fener bir an çınara dönük. Sana söylüyor gibi.'],
      [N, 'Cevdet elini sıkıyor. Rıfat bırakmıyor. Bir söz veriliyor. Senin çınarının dibinde. Senin bilmediğin sanılarak.', 'rifat_soz'],
      [N, 'Cevdet elini sıkıyor ama bir şey ekliyor: “Bir mektupla.” Rıfat uzun süre susuyor. Sonra başını sallıyor. Cevdet bir mektup yazacak. Kırk yıl sonra kim okuyacak?', 'rifat_mektup'],
      [N, 'Cevdet elini sıkmıyor. “Bu benim borcum.” Rıfat elini indiriyor ama gitmiyor. “Kuru dalı keser, kökü kurtarırım.” Rıfat yine de yapacak.', 'rifat_ret'],
      [N, 'Rıfat motora dönüyor. Fener suyun üstünde küçülüyor. Cevdet basamakları çıkıyor. Sen çınarın dibindesin. Bu sessizliğin bedelini kim ödeyecek?']],
      next: 'g4' },

    b2k: { set: 'gazino_bahce', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Demir merdivenin ilk basamağında duruyorsun. Arkana bakmamak için. Bakıyorsun.'],
      [N, 'Cevdet bankın önünde eğiliyor. Beyaz bir şey alıyor. Mendilin.'],
      [N, 'Göğüs cebine koyuyor. Elini üstünde tutuyor.', 'mendil_cepte'],
      [N, 'Kokluyor. Banka geri bırakıyor.', 'mendil_birakti'],
      [N, 'Fener basamakları çıkıyor. Rıfat’ın kasketi. İki adam konuşmaya başlıyor. Sen merdiveni çıkıyorsun. Her basamak bir öncekinden soğuk.'],
      [N, 'Merdivenin ortasında duruyorsun. Aşağıda fener bir yerden bir yere taşınıyor. Bir el uzanıyor; feneri kim tutuyor, kimin eli uzanıyor, buradan görünmüyor. Rüzgâr tek bir kelime getiriyor: “Hatice.” Gerisini götürüyor.'],
      [N, 'Ne konuştuklarını duymuyorsun. Kırk yıl duymayacaksın. Rıfat her ayın birinde nereye yürüdüğünü sorduğunda “Pazara” diyecek. İnanacaksın. İnanmak kolay olacak.'],
      [N, 'Merdivenin başında yazıhanenin kapısı. Buzlu cam. Öbür yanında lamba. Elini kola koyuyorsun.']],
      next: 'g4' },

    // ---------- 1984: gazino, üçüncü sandalye ----------
    g4: { set: 'gazino_ust', bolum: 'Tarabya · 03.10', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Yazıhaneden odaya geçiyorsun. Nevzat pencerenin önünde. Vahap fişleri kutulara diziyor. Masada tapu. Çuhanın üstünde, kimsesiz.'],
      [N, 'Babasının mührü köşesinde. Kırmızı mum, çatlak. Düğünden sonraki ilk sabah Cevdet o mührü sana göstermişti. “Bu ev bizden sonra da durur” demişti.'],
      [N, 'Aynaya bakıyorsun. Bütün gece Cevdet’i oradan izledin. Şimdi aynada yalnızca sen varsın. Yeşil çuha, sarı lamba, lacivert döpiyes. Bir kumar masasının başında bir hanım. Kim inanır?'],
      [N, 'Üçüncü sandalye. Nevzat onu senin için masaya yanaştırmıştı. Bütün gece oturmadın. Şimdi oturuyorsun. Sandalye soğuk.'],
      [N, 'Masada bir konyak kadehi. Boş. Cevdet’in. Kenarında dudağının izi. Yanına kendi fincanını koyuyorsun. Garson az önce taze kahve getirdi. Nevzat söylemiş.'],
      [N, '“Sabah dokuz” diyorsun. “Bir lira.” Nevzat pencereden dönmüyor.'],
      ['nevzat84', 'Bir yalıyı geri vermek almaktan zordur Müzeyyen Hanım. Bunu ben de bu gece öğrendim.'],
      ['nevzat84', 'Kâğıdınız bende. Adınız, soyadınız, tarih. Temiz bir kâğıt.', 'anlasma_imza'],
      ['nevzat84', 'Çizdiğiniz paragraf çizgisiyle duruyor. Kâğıt bende.', 'anlasma_cizgi'],
      ['nevzat84', '“Bir gecelik” yazmıştınız. Gece bitmedi daha.', 'anlasma_ek'],
      [N, 'Gülüyorsun. Kısa, kuru bir ses. Kendi kahkahanı tanımıyorsun. Vahap başını kaldırıp sana bakıyor.'],
      [N, 'Merdivende ayak sesleri. Yavaş. Her basamak bir öncekinden yüksek. Gülüşün boğazında kalıyor. Kalkmıyorsun.'],
      [N, 'Menteşe gıcırdıyor. Kapıda Cevdet. Gözü önce Nevzat’ta. Sonra Vahap’ta. Sonra masada.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, '“Sanıyorduk.” Nevzat bunu sana bakarak söyledi. Cevdet de duydu.'],
      [N, 'Vahap desteyi bırakıp duvara çekiliyor. Ellerini arkasında kavuşturuyor. Bir şahit gibi.'],
      [N, 'Önündeki fincanda kahve. Kenarında rujun. Dumanı tütüyor. Odada lavanta. Trençkotun dizinin üstünde.'],
      [N, 'Cevdet’in eli göğüs cebine gidiyor. Kendi kokunu onun cebinden duyuyorsun.', 'mendil_cepte'],
      [N, 'Akşam sana doğruyu söylemişti. Sen ona kravatını düzeltmiştin. Aynı kravat. Aynı düğüm. Gevşemiş.', 'gercegi_soyledi'],
      [N, 'Akşam sana yalan söylemişti. Sen de ona Tarabya’yı söylemiştin. Şimdi ikiniz de aynı yalanın içindesiniz.', 'yalan_soyledi'],
      [N, 'Cevdet sana bakıyor. Yirmi yıllık bir bakış. Ağzını açıyor. Ondan önce sen konuşmalısın. Ne söyleyeceksin?']],
      ipucu: 'Cevdet bu odadan senin bir cümlenle çıkacak. O cümle onun defterine girecek; kırk iki yıl sonra torunun okuyacak.',
      choices: [
        { t: '“Otur Cevdet. Bu masayı ben kurdurdum.”', to: 'g5', set: 'cevdete_itiraf', guven: { muzeyyen: +1 }, toast: 'Cevdet oturmadı.' },
        { t: '“Nevzat Bey haber yolladı. Seni eve götürmeye geldim.”', to: 'g5', set: 'cevdete_yalan', guven: { muzeyyen: -1 }, toast: 'Nevzat pencereye döndü.' },
        { t: 'Hiçbir şey söyleme. Kalk, koluna gir.', to: 'g5', set: 'cevdete_sessiz', toast: 'Cevdet kolunu çekmedi.' }] },

    g5: { set: 'gazino_ust', mood: 'gergin', on: ['cevdet', 'nevzat84'], lines: [
      [N, 'Cevdet oturmuyor. Masanın kenarını tutuyor. Tapuya bakıyor. Sana. Nevzat’a. Gözleriyle üçünüzün arasına bir çizgi çekiyor.', 'cevdete_itiraf'],
      ['cevdet', 'Ne zamandan beri?', 'cevdete_itiraf'],
      [N, '“Ağustostan” diyorsun. “İlk mektuptan.” Cevdet başını sallıyor. Şaşırmıyor. Kırk yıl bunu düşüneceksin: şaşırmamasını.', 'cevdete_itiraf'],
      [N, 'Cevdet Nevzat’a bakıyor. Nevzat pencereye. Vahap duvara. Kimse yalanını düzeltmiyor. Bu odada herkes senin yalanına bakıyor.', 'cevdete_yalan'],
      ['cevdet', 'Kandilli’den mi geldin? Bu saatte?', 'cevdete_yalan'],
      [N, '“Taksiyle” diyorsun. Cevdet kolundaki trençkota bakıyor. Akşam portmantoda asılı duran trençkota. Bir şey demiyor. Defterine ne yazacak?', 'cevdete_yalan'],
      [N, 'Kalkıyorsun. Koluna giriyorsun. Kolu taş gibi. Bir dakika öyle duruyorsunuz. Kolunu çekmiyor. Konuşmuyor da.', 'cevdete_sessiz'],
      ['cevdet', 'Hiçbir şey söylemeyecek misin Müzeyyen?', 'cevdete_sessiz'],
      [N, 'Söylemiyorsun. Yirmi yıl o sustu. Bu gece sıra sende.', 'cevdete_sessiz'],
      ['cevdet', 'Nevzat Bey. Sabah dokuzda bahçıvan Rıfat parayı getirecek. Senet onun adına çevrilecek.'],
      [N, 'Rıfat. Birikim. Martı. Bağ. Senin bir liralık kâğıdın şimdi bir bahçıvanın ömrünün karşısında duruyor.'],
      [N, 'Nevzat sana bakıyor. Bekliyor. Bir cümle: “Yalı bana.” Cevdet’in önünde söylersen her şeyi söylemiş olursun. Söylemiyorsun.'],
      [N, 'Rıfat’ın kulübesi. Yastığın altındaki para. Martı’nın burnundaki beyaz yazı. Sarıyer’deki bağ. Hepsini biliyorsun. Hiçbirini istemedin.'],
      ['nevzat84', 'Bahçıvanın parası nakit Cevdet Bey. Ben nakit severim. Kabul.'],
      [N, '“Nevzat Bey” diyorsun. Sesin çıkıyor. Cevdet sana dönüyor. Nevzat elini hafifçe kaldırıyor. Buyurun. Gerisini getiremiyorsun.'],
      [N, 'Kâğıdın hâlâ onun göğüs cebinde. Bir lira, bir satış, bir öncelik. Nevzat elini cebine götürmüyor. Kâğıdı çıkarıp yırtmıyor da.'],
      ['nevzat84', 'Bazı kâğıtlar lazım olur. Kimse bilemez ne zaman.'],
      [N, 'Vahap ikinci nüshayı katlayıp Nevzat’ın ceketine koyuyor. Senin kâğıdının yanına. İki kâğıt aynı cepte. Biri kocanın borcu, biri senin.'],
      [N, 'Cevdet tapuyu masadan almıyor. Artık onun değil. Nevzat da almıyor. Sabah dokuza kadar kimsenin değil. Vahap onu bir zarfa koyup çekmeceye kilitliyor.'],
      [N, 'Plan elinden çıktı. Cevdet’in kumarı bitti; bunu istemiştin. Ama yalı sana gelmedi. Rıfat’a gidiyor. Bedelini kim ödeyecek, henüz bilmiyorsun.'],
      [N, 'Merdivenden iniyorsunuz. Cevdet önde, sen arkada. Ön kapıda Kumkapı’nın arabası hâlâ bekliyor. Cevdet mutfağa, arka kapıya yürüyor. Sen arkasından. Kaçıncı kez arkasından?']],
      next: 'y3' },

    // ---------- 1984 ve sonrası: yalı ----------
    y3: { set: 'yali', bolum: '22 Eylül 1984 · Şafak', mood: 'safak', on: ['hatice_kucuk'], lines: [
      [N, 'Mutfağın kapısından çıkıyorsunuz. Bahçede çakıllar, bank, kurumuş havuz. Cevdet banka bakmadan geçiyor. Sen bakıyorsun.'],
      [N, 'Yan sokakta bir taksi. Kapıcı çağırmış. Cevdet kapıyı sana açıyor. Yirmi yıldır her akşam yaptığı gibi. Bu akşam da.'],
      [N, 'Taksi sahil yolunda yavaş gidiyor. Kimse konuşmuyor. Şoför radyoyu açıyor. Cevdet uzanıp kapatıyor.'],
      [N, 'Yalının mutfağında ışık. Hatice. Hamur kabarmış. Fırının ağzı kızarmış.'],
      ['hatice_kucuk', 'Hanımım? Kandilli’den... Bey’le mi geldiniz?'],
      [N, '“Kapıda karşılaştık” diyorsun. Hatice başını önüne eğiyor. Bir şey sormamayı Rıfat’tan öğrendi.'],
      [N, 'Önlüğünün cebi bir yerinden ağır. Hatice eliyle bastırıyor. Ne sakladığını biliyorsun. Hiç sormayacaksın.', 'anahtar_verdi'],
      [N, 'Cevdet’in ceketini sandalyenin arkasına asıyorsun. Göğüs cebinden bir koku yükseliyor. Elini sokuyorsun. Menekşe işlemeli bir mendil. Senin. Mendili cebe geri koyuyorsun. Kimin cebinde kalacağına o karar versin.', 'mendil_cepte'],
      [N, 'Cevdet’in ceketini sandalyenin arkasına asıyorsun. Sigara ve konyak kokuyor. Lavanta yok. Mendilin bankta kaldı. Sabah biri bulur.', 'mendil_birakti'],
      [N, 'Yukarı çıkıyorsun. Lacivert döpiyesi çıkarıp dolaba asıyorsun. Topuzunu çözüyorsun. Aynada kırk yaşında bir kadın. Rujun yarısı fincanda kaldı. Silmiyorsun.'],
      [N, 'Yazı masanın üstünde lavanta kokulu deste. En üstteki sayfada bir ismin izi. Rıfat. Sayfayı yırtıp dörde katlıyorsun. Çekmeceye. Sonra yine çıkarıyorsun. Ne yapacaksın onunla?'],
      [N, 'Kahvaltıda oğlun merdivenden koşarak iniyor. “Baba, vapura?” Cevdet ona bakıyor. Uzun uzun. Sonra kalkıp paltosunu alıyor. O gün ikisi Kadıköy’e gidip dönüyor. Sen pencereden bakıyorsun.'],
      [N, 'Dokuzu yirmi geçe pencereden bakıyorsun. Martı iskeleden ayrılıyor. Rıfat dümende. Arkasına bakmıyor.'],
      [N, 'On iki Kasım’da tapu müdürlüğünde bir kâğıt imzalanıyor. Malik hanesine bir bahçıvanın adı yazılıyor. Cevdet o gün evden çıkmıyor. Sen piyano çalıyorsun. Kimse dinlemiyor.'],
      [N, 'Cevdet bir daha masaya oturmuyor. Bir kere bile. Akşamları çalışma odasında bir defter yazıyor. Ne yazdığını sormuyorsun.'],
      [N, 'Bir gece yatakta Cevdet’in sırtı sana dönük. Uyumuyor. Sen de uyumuyorsun. “Müzeyyen” diyor. Bekliyorsun. Bir şey demiyor. Sabah kahvaltıda aynı adı yine söylüyor; tuzu istiyor.'],
      [N, 'Kumkapı’dan bir daha kimse bahçe kapısına gelmiyor. Neden gelmediklerini sormuyorsun. Sormamak bu evde bir dil. Sen de öğreniyorsun.'],
      [N, 'Kırk yıl sonra o defteri ambulansta göğsüne bastıracaksın. Bir akşam mutfakta Hatice hamur yoğuruyor. Sen kapıda duruyorsun. Hatice hamura bakıyor, sen Hatice’nin kaşlarına. Ne kadar susacaksın?']],
      next: 'y4' },

    y4: { set: 'yali', bolum: 'Mart 1986 · Mutfak', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Bir buçuk yıl geçiyor. Bir mart akşamı mutfaktan bir şangırtı.'],
      [N, 'Hatice yerde. Elinde düğün takımından bir tabağın yarısı. Öbür yarısı fırının dibinde. On dokuz yaşında. Sesini kısarak ağlıyor.'],
      ['hatice_kucuk', 'Hanımım, ödeyeceğim. Aylığımdan kesin. Ben bu evin tabağını kırdım.'],
      [N, 'Cevdet yukarıda, çalışma odasında. Kapısının altından ışık. Kalemin kâğıtta kayışı duyulmuyor; ama oradan geliyor. Rıfat bahçede, kulübesinde. Ayın biri yarın.'],
      [N, 'Yanına çömeliyorsun. Kırığı elinden alıyorsun. Parmakları un kokuyor. Kaşları. Yine kaşları.'],
      [N, 'Saliha bu mutfakta çalışırdı. Sen gelin geldiğinde o da on dokuzundaydı. Sonra hastalandı. Cevdet adını yazmadan para gönderdi. Sen kocanın cüzdanındaki eksiği saydın. Kimseye söylemedin.'],
      [N, '“Ağlama” diyorsun. “Sen bu evin kızısın. Bu evin tabağı senin tabağın.” Hatice burnunu çekip gülüyor. Laf olsun diye söylendiğini sanıyor. Bir cümle daha mı?']],
      ipucu: 'Bu mutfakta söylenen söz Hatice’nin aklında kırk yıl kalacak. Bir şey eklersen, bugün o odada onu da hatırlayacak.',
      choices: [
        { t: 'Bu kadar. Kırığı topla, ona bir bardak su ver.', to: 'y5', set: 'kiz_soz', toast: 'Hatice suyu bir dikişte içti.' },
        { t: 'Başparmağınla kaşını düzelt: “Kaşların kime çekmiş, biliyor musun?” Cevap bekleme.', to: 'y5', set: 'kiz_kaslar', guven: { hatice: +1 }, toast: 'Hatice kaşına dokundu. Bir şey sormadı.' },
        { t: 'O gece çalışma odasının kapısını aç: “Cevdet. Hatice’yi biliyorum. Hep bildim.”', to: 'y5', set: 'cevdete_hatice', guven: { muzeyyen: +1 }, toast: 'Cevdet kalemini bıraktı.' }] },

    y5: { set: 'yali', bolum: 'Sonraki yıllar', mood: 'gece', on: ['cevdet?cevdete_hatice'], lines: [
      [N, 'Cevdet defterini kapatıyor. Bir süre sana bakıyor. “Ne zamandan beri?” Gazinodaki soru.', 'cevdete_hatice'],
      ['cevdet', 'Rıfat’a söz verdim Müzeyyen. Ben söylemem. Sen de söyleme.', 'cevdete_hatice'],
      [N, 'Hatice o akşam aynada kaşlarına uzun uzun bakıyor. Sen kapının aralığından görüyorsun. Sonra ışığı söndürüyor.', 'kiz_kaslar'],
      [N, 'Hatice kırığı süpürüyor. Ertesi sabah takım bir tabak eksik. Kimse saymıyor. Bir tek sen.', 'kiz_soz'],
      [N, 'Yıllar. Her ayın birinde Rıfat sabah erkenden bahçe kapısından çıkıyor. Akşam ayakkabıları tozlu dönüyor.'],
      [N, 'Bir gün soruyorsun: “Nereye gidiyorsun Rıfat?” “Pazara Hanımım.” Pazar perşembe kurulur. Ayın biri her gün olur. Bir daha sormuyorsun.'],
      [N, 'Her eylülün yirmi ikisinde Kuzguncuk’a gidiyorsun. Yokuşun dibinde taksiden iniyorsun. Rıfat’ın kapattığı evin bahçesinde iki sandalye. Konuşmuyorsunuz. Bir saat. Sonra dönüyorsun.'],
      [N, 'Aynı gece Nevzat’a bir mektup yazıyorsun. Lavanta kokulu kâğıda, imzasız. “Kâğıdımı geri ver.” Cevap gelmiyor. Ertesi eylül bir tane daha.'],
      [N, 'Oğlun büyüyor. Evleniyor. Bir oğlu oluyor; Kenan. Sonra bir çocuğu daha. Cevdet küçüğü kucağına alıp iskeleye indiriyor, vapurları sayıyor.'],
      [N, 'Bir kış Cevdet ölüyor. Çalışma odasında, babasının öldüğü koltukta. Pipolarını iskeleden denize atıyorsun. Birer birer.'],
      [N, 'Cenazede Nevzat mezarlığın kapısında duruyor. İçeri girmiyor. Bastonu yok daha. Elinde bir orkide. Kimseye vermiyor. Sen çıkarken taşın üstüne bırakılmış buluyorsun.'],
      [N, 'Defterini çekmecesinde buluyorsun. 1984. Bir sayfanın kenarında titrek bir kurşun kalem: “M. bilmemeli.” O gece sabaha kadar okuyorsun. Sonra her gece.'],
      [N, 'Küçük torunun sekiz yaşında iskeleden düşüyor. Kenan peşinden atlıyor. İkisini Rıfat çıkarıyor. O akşam Rıfat’a bir bardak çay götürüyorsun. Elleri titremiyor. Seninkiler titriyor.'],
      [N, 'Bir nisan sabahı kulübenin kapısı açılmıyor. Hatice ilk o giriyor. Sen arkasından. Rıfat sedirin üstünde. Ayakkabıları tozlu. Son yürüyüşü nereyeydi?'],
      [N, 'O eylül Kuzguncuk’a yine gidiyorsun. Bahçede tek sandalye. İkincisi duvara yaslanmış. Oturmuyorsun. Ayakta bir saat. Bir daha gitmiyorsun.'],
      [N, 'Yıllar sonra bir öğle vakti torununun nişanlısını iskeleye çağırıyorsun. Selim. Babasının adını söylüyorsun. Yalnızca adını. Gerisini anlatmıyorsun. Bir hafta sonra düğün olmuyor.'],
      [N, 'O gece Nevzat’a bir mektup daha yazıyorsun. Eylül değil. İlk kez eylül değil. Ne yazdığını kendin de bilmiyorsun. Sabah zarfı postaya Hatice götürüyor. Hatice zarfın kime gittiğini okuyor mu?']],
      next: 'h1' },

    // ---------- Bugün: hastane ----------
    h1: { set: 'hastane', bolum: 'Bugün · Yoğun bakım · 09.30', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      [N, 'Babaannenin sesi kısılıyor. Pipete uzanıyor. Hatice tutuyor. Bu sefer içiyor. Odanın sesi geri geliyor.'],
      ['muzeyyen', 'Kırk yıldır aynı çatının altında yaşadığım kadının kim olduğunu bilmediğimi mi sandınız?'],
      [N, 'Hatice yatağın demirini tutuyor. Parmak boğumları beyazlaşıyor.'],
      [N, 'Kimse kıpırdamıyor. Koridorda çay arabası duruyor; görevli kapının camından bakıyor, bir şey anlıyor, arabayı itip uzaklaşıyor.'],
      [N, 'Hatice’nin elleri yatağın demirinde. Babaanneninkiler çarşafın üstünde. Arada bir karış. Kırk yıldır aynı karış.', 'hatice>=3'],
      [N, 'Hatice yatağın demirinden bir adım geri çekiliyor. Duvara. Bir karış daha uzak.', 'hatice<3'],
      ['hatice', 'Kaşlarım. Bir akşam kaşlarımı sordunuz. Kırk yıl aynaya baktım Hanımım.', 'kiz_kaslar'],
      ['hatice', '“Sen bu evin kızısın” dediniz. Bir tabak için dediniz sandım.', 'kiz_soz'],
      ['hatice', 'Bey de biliyordu. Siz de biliyordunuz. Bir ben bilmiyordum.', 'cevdete_hatice'],
      ['muzeyyen', 'Rıfat istedi. Sen bilme diye. Onun sözünü tuttum. Benim sözüm değildi. Tuttum.'],
      ['muzeyyen', 'Saliha’yı ben işe aldım Hatice. On dokuz yaşındaydı. Hastalandığında doktoru ben buldum. Parayı Cevdet gönderdi. Ben de bildim. Kimse bana söylemedi. Söylemeleri gerekmedi.'],
      [N, 'Hatice başını kaldırıyor. Babaannene bakıyor. Kırk yıldır her sabah yatağının kenarında durduğu kadına. İlk kez görür gibi.'],
      ['hatice', 'Bana her bayram bir mendil verirdiniz. Lavanta kokan. Ben onları hiç kullanmadım. Çekmecemde dururdu.'],
      [N, 'Hatice’nin odası yandı. Çekmece de. Kimse bunu söylemiyor.'],
      [N, 'Çantandan Rıfat’ın ödeme defterini çıkarıyorsun. Kasım 1984’ten Mart 2004’e, her ayın biri, Kumkapı. Babaannen sayfaları çeviriyor. Bir satırda duruyor: “Hanım sordu, nereye gidiyorsun dedi. Pazara dedim.”', 'odeme_defteri'],
      [N, 'Babaannene Kumkapı’yı anlatıyorsun. Ayın birlerini. Yirmi yılı. Defter Kuzguncuk’ta, sandıkta kaldı. Babaannen gözlerini kapatıyor.', 'sandik_kapali'],
      ['muzeyyen', 'Pazara.'],
      [N, 'Kelime ağzında dağılıyor. Kırk iki yıl sonra bir pazarın adresini öğreniyor.'],
      [N, 'Rıfat’ın sandığındaki mendili anlatıyorsun. Ütülü, katlı. Babaannen “Bankta bırakmıştım” diyor. “Rıfat almış. Bana hiç söylemedi.”', 'mendil_birakti'],
      ['muzeyyen', 'Dedenin cebindeki mendil sonra kayboldu. Nereye koyduğunu hiç sormadım.', 'mendil_cepte'],
      ['muzeyyen', 'Saçında kül var {evlat}. Ellerinde is. Ev yerinde, öyle mi? Yalanı benden öğrendin. İyi öğrenmemişsin.', 'ev_saklandi'],
      [N, 'Yüzün yanıyor. Babaannen elini sıkıyor. Kızgın değil. Bu daha kötü.', 'ev_saklandi'],
      ['muzeyyen', 'Ev yandı dedin. Doğru söyledin. O gece bana doğruyu söyleyen bir tek kartlardı.', 'ev_soylendi'],
      [N, 'Babaannen “Ev?” diye soruyor. “Yandı” diyorsun. Gözünü kırpmıyor. Bekliyormuş gibi.', 'once_sen'],
      [N, 'Hatice’nin sabahki sözü aklında: “Hanımım uyanınca ona sor.” Babaannen Hatice’nin ayakkabısındaki çamura bakıyor. “Sonra” diyor. Kime söylediği belli değil.', 'hatice_soruldu'],
      ['muzeyyen', 'Nevzat’ta benim bir kâğıdım var. O geceden. İmzalı. Bir lira yazıyor. Bir de öncelik: yalı bir gün satılırsa önce ona sorulacak.'],
      [N, 'Ambulanstaki cümle: “Nevzat söz vermişti.” Sözün ne olduğunu şimdi biliyorsun. Bir lira.', 'duydu_sen'],
      [N, 'Hatice ambulansta bu cümleyi duymuştu. Kırk yıl sustuğu gibi üç gün sustu.', 'duydu_hatice'],
      ['muzeyyen', 'Her eylül geri istedim. Vermedi. Bir gün o kâğıt bir kapıda belirecek. Ben o gün olmayabilirim. Sen olacaksın.'],
      [N, 'Bir lira. Bir öncelik. Kırk iki yıl önce bir gazinonun üst katında daktiloyla yazılmış iki paragraf. Senin elinde tuttuğun her şey, o iki paragrafın gölgesinde durmuş.'],
      ['muzeyyen', 'Yalı Rıfat’ın. Rıfat’tan sonra kimin, onu Rıfat bilirdi. Ben bilmiyorum. Bildiğimi sandığım her şey o gece elimden çıktı.'],
      [N, 'Gözü sende. Bir hüküm bekliyor. Hatice de bekliyor. Monitörün çizgisi bir tepe yapıyor. Ne diyeceksin?']],
      ipucu: 'Babaannen bir hüküm bekliyor. Cevabın, Hatice’nin bu odada kimin yanında duracağını da değiştirir.',
      choices: [
        { t: '“Seni affediyorum babaanne.”', to: 'h2', set: 'affetti', guven: { muzeyyen: +1 }, toast: 'Babaannen gözlerini kapadı. Elini bırakmadı.' },
        { t: '“Bunu ben değil, Hatice affeder. Ona sor.”', to: 'h2', set: 'haticeye_birak', guven: { hatice: +1 }, toast: 'Hatice bir adım yaklaştı.' },
        { t: '“Affetmek benim işim değil. Rıfat’ındı. Rıfat yok.”', to: 'h2', set: 'affetmedi', guven: { muzeyyen: -1 }, toast: 'Babaannen başını duvara çevirdi.' }] },

    h2: { set: 'hastane', mood: 'hastane', on: ['muzeyyen', 'hatice'], lines: [
      ['muzeyyen', 'Çabuk affediyorsun. Deden de öyleydi. Her şeyi çabuk affederdi. En çabuk kendini.', 'affetti'],
      [N, 'Babaannen Hatice’ye dönüyor. Hatice bir süre bakıyor. Elini uzatmıyor. Geri de çekmiyor.', 'haticeye_birak'],
      ['hatice', 'Sonra Hanımım. Önce o kâğıt.', 'haticeye_birak'],
      [N, 'Babaannen duvara bakıyor. Sonra yüzünü sana çeviriyor. Gözleri kuru.', 'affetmedi'],
      ['muzeyyen', 'Doğru. Rıfat’ındı. O da affetmedi. Her eylül bir saat oturdu, affetmedi. Ben yine de her eylül gittim.', 'affetmedi'],
      [N, 'Hatice çarşafı düzeltiyor. Babaannenin ayak ucunda, kırk yıldır düzelttiği gibi. Bu sefer elini çarşafın üstünde bırakıyor.', 'hatice_tutuldu'],
      [N, 'Hatice bu sabah kurtardığın şeye bakmıştı. Şimdi babaannene de öyle bakıyor. Uzun uzun. Bir şey sayar gibi.', 'hatice_gosterildi'],
      [N, 'Babaannen Hatice’ye bir işaret yapıyor. Hatice hastanenin şeffaf torbasını getiriyor. Alyans, gözlük, terlikler. Bir de dolma kalem. Kapağı kapalı.'],
      [N, 'Torbanın dibinde katlanmış, açık mor bir zarf. Pulsuz. Üstünde tek kelime: Nevzat.'],
      ['muzeyyen', 'Kırk üçüncüsü. Bu eylül gönderemedim. Ambulans erken geldi.'],
      [N, 'Zarfı kokluyorsun. Lavanta. Altında hastane kokusu. Kâğıt bir yerinden kabarmış; yazılırken bir damla düşmüş olmalı.'],
      ['muzeyyen', 'Nevzat yangını biliyor mu? Biliyordur. Her şeyi benden önce bilir. Kırk iki yıldır öyle.'],
      [N, 'Doktor kapıyı aralıyor. “Yorulmasın” diyor. Babaannen elini kaldırıp doktoru bekletiyor. Bir dakika daha.'],
      ['muzeyyen', 'Birini al {evlat}. Yalnızca birini. Gerisini Hatice saklar.'],
      [N, 'Hatice torbayı yatağın kenarına koyuyor. Ağzı açık. Elin torbanın üstünde duruyor. Hangisine uzanacak?']],
      ipucu: 'Babaannen sana bir şey bırakıyor. Ne aldığın, o kâğıt kapına geldiğinde elinde neyle karşılayacağını belirler.',
      choices: [
        { t: 'Dolma kalemi al. Dedenin o gece çıkarmadığı kalemin ikizi.', to: 'e1', set: 'miras_kalem', toast: 'Kalemin kapağı avucunda tıkladı.' },
        { t: 'Alyansı al. İçinde bir tarih, bir ad.', to: 'e1', set: 'miras_alyans', toast: 'Alyans serçe parmağına ancak girdi.' },
        { t: 'Mor zarfı al. Kırk üçüncü mektubu.', to: 'e1', set: 'miras_mektup', toast: 'Zarf lavanta kokuyordu.' }] },

    // ---------- Bugün akşam: yanmış yalı ----------
    e1: { set: 'yali', bolum: 'Yalı · 19.40', mood: 'gece', on: [], son: true, lines: [
      [N, 'Hastaneden Yeniköy’e otobüsle geliyorsun. Taksiye para kalmadı mı, yoksa yolu uzatmak mı istedin? Durakta inip yokuşu yürüyorsun. Kırk iki yıl önce bir kadın bu yokuşu ters yönde indi.'],
      [N, 'Akşam. Komiser sarı şeridi kaldırıp seni geçiriyor. “Bir saat” diyor. “Hiçbir şeye dokunmayın.” Neye dokunulur ki?'],
      [N, 'Bahçede kurtarılan eşya branda altında. Brandanın bir köşesi rüzgârda kalkıp iniyor. Altında ne olduğunu biliyorsun. Neyin olmadığını da.'],
      [N, 'Hol tavansız. Kirişlerin arasından gök. Salonun ortasında avize, kırk sekiz mumu kırık. Merdivenin yarısı yok. Su ve kül.'],
      [N, 'Telefonunda icra mesajı hâlâ açık. Tahliyeye altı gün. Gece yarısı beş olacak. Kenan’ın numarası kapalı. Tek tik.'],
      [N, 'Piyanonun durduğu yerde dört is izi. Pirinç tekerlek cebinde.', 'kurtar_piyano'],
      [N, 'Portrenin durduğu duvarda açık renkli bir dikdörtgen. Ateş çerçevenin ardını yakamamış.', 'kurtar_portre'],
      [N, 'Tapu göğsünde. Malik hanesinde Rıfat. Bir bahçıvanın yirmi yıllık yürüyüşü bir kâğıtta.', 'kurtar_tapu'],
      [N, 'Kurtardığın defterler hastanede, babaannenin komodininde. Gerisi yukarıda yandı. Kırk iki yılın kaçı kül oldu? Kimse saymadı.', 'kurtar_gunluk'],
      [N, 'Bahçe kapısında sabah Nevzat’ı kovmuştun. “Bu kapıdan bir daha girmeyin.” Kapı yok artık. Yalnızca menteşeleri.', 'nevzat_kovuldu'],
      [N, 'Sabah Nevzat bahçe kapısında “Bu evi yanarken görmek istemezdim” demişti. Sesi ilk kez yaşlıydı.', 'nevzat_sessiz'],
      [N, 'Komiser gece Nevzat’ın arabasının camına vurmuştu. Senin yazdırdığın şüphe. Kırk yıllık aynı plaka.', 'supheli_nevzat'],
      [N, 'Rüzgâr kararmış perde parçalarını kıpırdatıyor. Dışarıda bir vapur düdük çalıyor. Bir martı, sonra bir başkası. Yeniköy akşam yemeğinde. Karşı yalıda bir pencere yanıyor; yaşlı komşu perdeyi aralayıp bakıyor, kapatıyor.'],
      [N, 'Dolma kalem cebinde. Kapağını açıyorsun. Ucu kuru. Kırk iki yıldır kimse onunla bir şey imzalamamış.', 'miras_kalem'],
      [N, 'Alyans serçe parmağında. İçinde Haziran 1964 ve bir ad. Parmağında dönüyor.', 'miras_alyans'],
      [N, 'Mor zarf ceketinin iç cebinde. Açmadın. Babaannen “aç” demedi. “Açma” da demedi.', 'miras_mektup'],
      [N, 'Babaannenin odasına çıkan merdiven yok artık. Yukarıda bir yerde sandık vardı, defterler, lavanta kokulu bir deste. Gökyüzünden yukarı bakıyorsun. İlk yıldız.'],
      [N, 'Hastaneden çıkarken Hatice kapıya kadar seninle yürüdü. “Akşam o eve gitme” dedi. Sonra “Git” dedi. “Ama yalnız oturma.” Yalnız oturuyorsun.'],
      [N, 'Mutfağın yarısı ayakta. Arka kapının yanındaki taburede oturuyorsun. Kırk iki yıl önce bu kapıdan bir kadın çıktı. “Kandilli” dedi. Tarabya’ya gitti.'],
      [N, 'Ocağın kararmış düğmelerine bakıyorsun. Biri yarı erimiş, bir yöne dönük. Hangi yöne? Okunmuyor. Komiserin sorusu da buydu. Cevabı bu akşam değil.'],
      [N, 'Bahçe kapısında farlar. Bir araba yokuşun dibinde duruyor. Motor susuyor. Bir kapı. Sonra çakıllarda bir baston.'],
      [N, 'Bu sabah “Kırk iki yıl önce de bir haber beklemiştim, o gelmişti” demişti. Gelen haber bir kadındı. Üçüncü sandalyeye oturan.', 'nevzat_bekleyis'],
      [N, 'Kalkmıyorsun. Kırk iki yıl önce bir kadın üçüncü sandalyede oturdu ve kapı açılınca kalkmadı. Bu akşam o sandalyede sen varsın. Bir tabure. Kararmış bir mutfak.'],
      [N, 'El fenerini kaldırıyorsun. Işık çakıllardan bastona, bastondan bir ele çıkıyor. Elde dörde katlanmış, sararmış bir daktilo kâğıdı.'],
      [N, 'Kâğıdın arkasından ışık geçiyor. Bir paragrafın üstünde çapraz bir çizgi seçiliyor.', 'anlasma_cizgi'],
      [N, 'Daktilo satırlarının altında, el yazısıyla tek satır. Mürekkebi solmuş. “Bir gecelik.”', 'anlasma_ek'],
      [N, 'Kâğıdın altında iki imza. Biri uzun ve yatık. Öbürü kısa, dik. Babaannenin imzası.', 'anlasma_imza'],
      [N, 'Telefonundaki fotoğraf aklına geliyor. İcra dosyası. Senedin altına sonradan yazılmış satır: “önceliğin Nevzat Arslan’a ait olduğunu.” Öncelik. Aynı kelime. Kırk iki yıl arayla.', 'senet_foto'],
      [N, 'Baston eşikte duruyor. Eşik kararmış. Kapı yok; yalnızca menteşeleri kalmış.'],
      [N, 'Nevzat, elinde Müzeyyen’in o geceye ait imzalı kâğıdıyla yalıya geliyor.']],
      gelecek: 'Gelecek bölümde: Nevzat masaya son kez oturuyor, Hatice son sözünü söylüyor ve yokuşta hiç beklemediğin bir ayak sesi var.' }
  }
};
