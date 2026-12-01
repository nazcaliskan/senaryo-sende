import { N } from '../_ortak.js';

// Barış Masası · Bölüm 8: "Kumru Ada"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: iskele, sabah onda (Leyla kapıyı kapattığı gecenin sabahı gelir; motor) -> denizde, motorun güvertesi (Leyla'yla
//   geçmiş) -> Kumru Ada, köşkün bahçesi (ipte kakım kürk; sulama kabıyla şarkı söyleyen yaşlı bir kadın: Mualla Hanım) ->
//   bahçe: Saniye köşkten çıkar, kırk bir yıllık itirafı (Cemil'in kız kardeşi; Mualla'yı o gece kayıkla kendisi kaçırdı;
//   mahzenin anahtarını Ferit'in adamına o verdi; Tahsin'in emanet ettiği kâğıtları kürkün astarına dikip sahibine getirdi)
//   -> köşkün odası (asıl tapu Mualla'nın adına; duvarda genç Saniye ile Kara Cemil'in fotoğrafı) -> oda: Mualla Kadir'i
//   sorar -> bahçe, gün batımı (Leyla) -> motor, gece dönüş (Saniye ne yapacak) -> iskele.
// Bölüm sonu (son: true): iskelede Beyaz Körfez yanmış ambara bağlı; güvertede Ferit ve yanında Tahsin. Ferit gazinonun
//   rehnini paraya çevirdiğini, masanın "kendi gazinosunda" kurulacağını, ev sahibi olarak kendisinin de oturacağını söyler.
//
// Mekânlar: iskele, vapur_guverte (motorun güvertesi), bahce (Kumru Ada'daki köşkün bahçesi), oda (köşkün odası).
// YENİ MEKÂN YOK (Kumru Ada kurgusal bir adadır; bahçe 'bahce', iç oda 'oda' ile anlatılır).
// YENİ KARAKTER: mualla (Mualla Hanım; index.js cast'ında). saniye 2. bölümden.
// Önceki bölümlerden okunan bayraklar: adaya_leyla / adaya_kadir / adaya_yalniz, leyla_ozur / leyla_saniye / leyla_ters,
//   yusuf_cocuk / yusuf_soz, sarki_soyledi, dans, ayakkabi_dedi, kurk_astin, telefon_soruldu, rustem_bilgi, muallaya_kadeh,
//   kadire_soru, karti_verdi, ferit_blof, seker_alindi, kupe_takti, leyla_anlatsin, lambayi_gosterdi, kurk_soruldu.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   leyla_ilk / leyla_bekle / leyla_el           iskelede Leyla
//   gecmis_anlatti / floransa / ufku_izledi      motorda
//   kadir_selami / kupe_one / sarki_baslatti     Mualla'yla ilk an
//   saniye_af / saniye_suc / saniye_soru         Saniye'nin itirafına cevap
//   tapu_alindi / foto_alindi / tapu_leylada     köşkün odasında (tapu_alindi, tapu_leylada: asil_tapu; foto_alindi: saniye_foto)
//   masaya_davet / ceviz_verdi / mualla_sakla    Mualla'ya Kadir'den ne götürdün
//   opucuk / el_ele / geri_cekil                 gün batımında Leyla
//   saniye_tanik / saniye_kaldi / saniye_tuzak   dönüşte Saniye
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum8 = {
  start: 'i1',
  nodes: {
    // ---------- İskele, sabah ----------
    i1: { set: 'iskele', bolum: 'Bölüm 8 · Kumru Ada', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Kırk bir yıldır öldü sanılan bir kadın bugün sana bir şarkının devamını söyleyecek. Ve o şarkının son dizesinde, iki ailenin yirmi yıldır aradığı kâğıt saklı.'],
      [N, 'Ama önce, saat onda, bir iskelede, dün akşam sana kapıyı kapatan kadının gelip gelmeyeceğini bekliyorsun.'],
      [N, 'Poyraz dinmiş. Deniz düz, gri, uykulu. Semtin iskelesinde balıkçılar ağ topluyor. Çay ocağından demlik sesi. Beyaz Körfez denizin ortasında yok; dün geceden beri yok.'],
      [N, 'İskelenin dibinde küçük bir motor. Mavi boyası dökülmüş, adı silinmiş. Dümende on beş yaşında bir çocuk; şapkasında mavi bir dümen. Yusuf’un oğlu.', 'yusuf_cocuk'],
      [N, 'İskelenin dibinde küçük bir motor. Dümende Yusuf’un kendisi; topal bacağını ön küpeşteye uzatmış. “Kadir Baba’nın sözü” diyor seni görünce. “Söz, söz. Ben de bir söz vereyim: sizi götürür, getiririm.”', 'yusuf_soz'],
      [N, 'İskelenin dibinde küçük bir motor. Dümende yaşlı bir balıkçı, ağzında söndürülmüş bir sigara. Kumru dediğinde kaşları kalkıyor. “Oraya kimse gitmez” diyor. “Ben de gitmem. Ama paranı alırım, götürürüm.”', '!yusuf_soz'],
      [N, 'Kadir Baba yokuştan iniyor. Yalnız. Hilmi arabada kalmış. Paltosu düğmeli, şapkası başında, elinde bir şey yok. İskelenin başında duruyor. Motora bakıyor. Bir adım atıyor. Duruyor.', 'adaya_kadir'],
      ['kadir', 'Gelemem {evlat}. Gece karar verdim, sabah bozdum. Kırk bir yıl sonra kapısını çalamam. Bu ellerle değil. Sen çal. Benim yerime değil; kendi yerine.', 'adaya_kadir'],
      [N, 'Kadir Baba bunu söyledikten sonra dönüp yokuşa yürüyor. Arkasını dönmüyor. Ama yokuşun ortasında, çeşmenin başında, duruyor ve oradan izliyor.', 'adaya_kadir'],
      [N, 'Çay ocağındaki ihtiyar bir bardak çay getirip motorun kenarına bırakıyor. Para istemiyor. “Adaya gidene çay benden” diyor. “Eskiden adet böyleydi. Dönüp dönmeyeceğini bilmezdin.”'],
      [N, 'Saat ona beş var. Leyla yok. Saat on. Yok. Motorcu ipi çözmeye başlıyor.'],
      [N, 'Sonra topuk sesleri. Koşan topuklar. Leyla. Paltosu açık, saçları toplu değil, nefes nefese. Bir elinde ayakkabılarından biri; koşarken çıkmış.'],
      ['leyla', 'İlk ben dedin. İlk ben bilmek istiyorum. Bir adaya gidiyorsan, ilk ben bileyim.', 'leyla_ozur'],
      ['leyla', 'Babama söyledim. Gece. Saniye Hanım’ı, telefonu, hepsini. Babam hiçbir şey demedi. Sabah kapımın önüne bir motor bileti koymuş. Kumru. Bilmiyorum nereden bildi.', 'leyla_saniye'],
      ['leyla', 'Gelmeyecektim. Dün akşam kapıyı iki kere kilitledim. Bu sabah iki kere açtım. Bir kere daha kilitlemeye vaktim olmadı.', 'leyla_ters'],
      [N, 'Kadir Baba’ya “yalnız gideceğim” demiştin. Leyla’yı çağırmadın. Ama Leyla burada. Bu semtte bir sır yokuşu inene kadar sır kalır.', 'adaya_yalniz'],
      [N, 'Leyla motorun kenarında duruyor. İnmek için. Ya da binmek için. Ne yapacaksın?']],
      ipucu: 'Kapı kapatan biri ertesi sabah gelirse, ilk cümle çok şey taşır. Ona bir sır vermek, ona zaman vermek ya da ona elini vermek: her biri motorun içinde başka bir yolculuğa dönüşür.',
      choices: [
        { t: 'Cebinden yanık mektubu çıkar, arka yüzünü göster: “Kumru. Bunu kimseye göstermedim. İlk sen.”', to: 'i1r', set: 'leyla_ilk', guven: { leyla: +1 } },
        { t: 'Bir şey deme; motora bin, yanındaki yeri boş bırak', to: 'i1r', set: 'leyla_bekle', guven: { sahin: +1 } },
        { t: 'Elini uzat: “Ayakkabın. Ver, ben tutarım. Sen bin.”', to: 'i1r', set: 'leyla_el', guven: { leyla: +1 } }] },

    i1r: { set: 'iskele', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla mektubu alıyor. Arka yüzündeki silik kelimeye bakıyor. “İlk ben” diyor. Gözleri bir an kapanıyor. Sonra mektubu sana geri verip motora biniyor; elini tutmadan, ama hemen yanına oturarak.', 'leyla_ilk'],
      [N, 'Motora biniyorsun. Yanındaki yer boş. Leyla bir süre iskelede duruyor. Sonra biniyor. O yere değil; karşına. Gözleri sende. Bir yer bırakılmış; o yeri almamayı seçti. Ama karşına oturdu.', 'leyla_bekle'],
      [N, 'Leyla ayakkabıyı sana veriyor. Sen tutuyorsun. Sonra eli elinde, motora iniyor. Motor sallanıyor; Leyla bir an sana tutunuyor. Bırakmıyor. Motor durulduktan sonra da.', 'leyla_el'],
      [N, 'Motorcu ipi çözüyor. Motor iskeleden ayrılıyor. Yokuşun ortasında, çeşmenin başında, küçük bir siyah nokta. Kadir Baba. Elini kaldırmıyor. Ama oradan ayrılmıyor.', 'adaya_kadir'],
      [N, 'Semt arkada küçülüyor. Gazinonun yarım tabelası, minareler, yanmış ambarın karaltısı. Önünüzde açık deniz ve uzakta, bir avuç gri kaya: adalar.']],
      next: 'i2' },

    // ---------- Denizde ----------
    i2: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Motor küçük dalgaların üstünde zıplıyor. Her zıplayışta tuzlu bir serpinti yüzünüze vuruyor. Leyla yüzünü silmiyor. Gözlerini kısıp ufka bakıyor.'],
      [N, 'Motorcu dümeni bir kayanın etrafından dolaştırıyor. Su burada yeşil, dipteki taşlar görünüyor. Leyla elini küpeşteden aşağı sarkıtıp parmaklarını suya değdiriyor; soğuktan hemen çekiyor, sonra yine değdiriyor.'],
      [N, 'Martılar motorun peşinde. Biri küpeşteye konuyor, sana bakıyor, bir şey alamayacağını anlayınca havalanıyor. Leyla gülüyor; bu sabah ilk kez.'],
      [N, 'Cebinden bir avuç leblebi çıkarıp martıya atıyorsun. Dünden kalma; Cevdet’in leblebisi. Martı havada kapıyor. Leyla kahkahayı bastıramıyor.', 'cevdet_dost'],
      ['leyla', 'Annem Avrupa’ya gitmeme hiç razı olmadı. Babam razıydı. Git dedi, uzak dur. Neyden uzak durayım diye sormadım. Şimdi anlıyorum. Bu yokuştan. Bu masadan. Bu ambardan.'],
      ['leyla', 'Annem öldüğünde dönmedim. Cenazeye bile. Babam yazdı: gelme, dedi. Gelmedim. Üç ay önce annemin sandığını açtılar. Babaannemin çeyiz sandığı. İçinde bir ipek, bal rengi. Bir de bir mektup.'],
      [N, 'Leyla tespihi dizdiği ipeği anlatıyor. Babaannesinin ipeği. Üç ay önce bir sandıktan çıkan ipek.'],
      ['leyla', 'Mektupta annem diyordu ki: Leyla, bu ailenin her şeyi kırık. Ama kırık bir şeyi ancak bir onarımcı onarır. Dön. Ben de döndüm.'],
      [N, 'Leyla bunu söylerken ellerine bakıyor. İnce, uzun parmaklar; tırnakların dibinde kalıcı bir lekesi var, cila mı, pas mı. Onarımcı elleri.'],
      [N, 'Dün ambarda lambayı onun ellerinin üstünden tutmuştun. O ellere şimdi bakıyorsun ve Leyla bunu görüyor. Ellerini saklamıyor.', 'lambayi_gosterdi'],
      [N, 'Motorun dibinde bir kova, içinde iki balık; motorcunun sabah tuttukları. Biri hâlâ arada bir kuyruğunu çırpıyor. Leyla ona bakıyor, sonra kovayı eğip balığı denize bırakıyor. Motorcu bir şey demiyor; yalnızca omuz silkiyor.'],
      ['leyla', 'Şimdi sen. Sen hiç anlatmıyorsun. Ayakkabı boyacısı. Okuma bilen. Kadir Baba’nın gözü. Bunlar seni anlatanlar. Sen kendini hiç anlatmıyorsun.'],
      [N, 'Uzakta, iki adanın arasında, beyaz bir şey parlıyor. Bir vapur mu, bir yelken mi, bir dalganın köpüğü mü, bu mesafeden anlaşılmıyor. Leyla görmüyor. Sana bakıyor. Bekliyor.']],
      ipucu: 'Bir kadın sana kendini anlatmanı istiyor; tam da ufukta bir şey parlarken. Kendini anlatmak, ona soru sormak ya da ufka bakmak: her biri seni başka biri olarak gösterir.',
      choices: [
        { t: 'Anlat: iskeledeki sandığı, annesiz babasız geceleri, okumayı nasıl öğrendiğini', to: 'i2r', set: 'gecmis_anlatti', guven: { leyla: +1 } },
        { t: '“Önce sen. Floransa’yı. Ferit’i. Hepsini. Sonra ben.”', to: 'i2r', set: 'floransa', guven: { sahin: +1 } },
        { t: 'Ufku göster: “Bir dakika. Şu beyazlık. Görüyor musun?”', to: 'i2r', set: 'ufku_izledi', guven: { kadir: +1 } }] },

    i2r: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Anlatıyorsun. İskelenin dibindeki tahta sandığı. Fırçaları. Kış sabahları elinin donduğunu. Bir yolcunun bıraktığı gazeteden harfleri tek tek söktüğünü. Annenin yüzünü hatırlamadığını.', 'gecmis_anlatti'],
      [N, 'Leyla hiç sözünü kesmiyor. Bitirdiğinde elini uzatıp parmağının ucuyla yanağındaki tuzu siliyor. “Sandık” diyor. “Ben de sandıktan çıktım sayılır. Bir çeyiz sandığından.”', 'gecmis_anlatti'],
      [N, 'Leyla bir an sertleşiyor. Sonra omuz silkiyor. “Peki” diyor. “Floransa. Bir atölye. Bir adam her hafta bir şey kırıp getirdi. Bir gün bana bir yüzük getirdi. Kırık değildi. Almadım. Ertesi gün geri dönüş biletimi aldım.”', 'floransa'],
      ['leyla', 'Annemin mektubu o hafta geldi. Ferit’in yüzüğü de o hafta. İkisi aynı haftada. Ben mektubu seçtim. Şimdi sıra sende. Ama bu motorda değil. Dönüşte.', 'floransa'],
      [N, 'Leyla başını çeviriyor. Beyazlık iki adanın arasında, ağır ağır kayboluyor. Bir vapur. Ya da bir vapurun hayaleti. Leyla’nın eli senin koluna gidiyor ve orada kalıyor.', 'ufku_izledi'],
      ['leyla', 'Hep bir şeyin peşinde gözlerin. Kadir Baba’nın gözü. Biliyorum. Bir gün de bir şeye yalnızca bakmak için bak. Peşinden değil.', 'ufku_izledi'],
      [N, 'Uzakta bir şehir hattı vapuru geçiyor; güvertesinde öğrenciler, simitler, martılar. Sıradan bir sabah. Leyla ona bakıp iç çekiyor. “Bir gün” diyor. “Bir gün sıradan bir vapura bineceğim. Hiçbir şey olmayacak.”'],
      [N, 'Motor bir kayanın etrafından dönüyor. Ve önünüzde Kumru Ada. Bir avuç kaya, yeşil bir tepe, tepenin üstünde ahşap bir köşk; boyası dökülmüş, pencereleri açık. İskele yok.'],
      [N, 'Kıyıda, kayaların arasında, küçük bir koy. Kumda bir kayık, ters çevrilmiş. Motordan atlayıp yanına gidiyorsunuz. Tahtası kararmış, boyası çoktan gitmiş. Kıçında oyulmuş iki harf: M ve S. Leyla parmağını harflerin üstünde gezdiriyor.'],
      ['leyla', 'M ve S. Kırk bir yıllık bir kayık. Birileri bunu her yıl ters çevirip yağmurdan korumuş. Bir kayığı bu kadar sevmek için onunla bir yerden kaçmış olmak lazım.'],
      [N, 'Motorcu motoru koya sürüp kıyıya burnunu dayıyor. “Buradan yürüyeceksiniz” diyor. “Ben beklerim. Güneş batana kadar.”']],
      next: 'i3' },

    // ---------- Kumru Ada: bahçe ----------
    i3: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kayalık bir patika. Kekik kokusu, güneşte ısınmış taş. Leyla ayakkabılarını çıkarıp eline alıyor; bu yolda topuk yürümez. Yukarıda köşk.'],
      [N, 'Patikanın kenarında küçük, beyaz taşlarla bir yol işaretlenmiş. Biri bu taşları tek tek dizmiş; gece karanlıkta yolu bulmak için. Taşların bazıları yeni, bazıları yosun tutmuş. Kırk bir yıl boyunca her ay birkaç taş.'],
      [N, 'Köşkün bahçesi bir zamanlar bir bahçeymiş; şimdi kendi kendine bir orman. Portakal ağaçları, aralarında güller, güllerin arasında domates fideleri. Biri bu karmaşayı seviyor ve özenle büyütüyor.'],
      [N, 'İki portakal ağacının arasına bir çamaşır ipi gerilmiş. İpte iki mandal. Mandallarda, güneşte, kar beyazı bir kürk. Yakası kendi kendine kalkık.'],
      [N, 'Kakım. Kırk bir yıldır on bir numaralı askıda duran kürk. Dün sabah vestiyerden kaybolan kürk. Şimdi bir adada, iki portakal ağacının arasında, havalanıyor.'],
      [N, 'Kürkün astarı bir yerinden sökülmüş. Dikişin ipliği yeni. Birisi bir şeyi astardan çıkarmış.', 'kurk_astin'],
      [N, 'Ve bahçenin dibinde, bir gül fidanının önünde, eğilmiş yaşlı bir kadın. Elinde teneke bir sulama kabı. Saçları bembeyaz, ensesinde sıkı bir topuz. Topuzun içinde, iğneyle tutturulmuş, kurumuş bir orkide.'],
      [N, 'Kadının ayağında eski, terlik gibi giyilmiş, topukları ezilmiş bir çift sahne ayakkabısı. Bir zamanlar simliymiş; şimdi toprak rengi. Bahçede bu ayakkabılarla yürüyor; yıllardır.'],
      [N, 'Kadın suluyor. Ve şarkı söylüyor. Alçak sesle, kendine. Bir ud olmadan, bir sahne olmadan. Sesi yaşlı, çatlak, biraz deniz kokan bir ses.'],
      [N, 'Mavi Körfez. İkinci dörtlük. Leyla’nın annesinin hiç bilmediği dörtlük.'],
      [N, 'Leyla’nın elinden ayakkabısı düşüyor. Ses çıkarmıyor; çimenin üstüne düşüyor. Ama kadın duyuyor. Ya da hissediyor. Şarkıyı yarıda kesip doğruluyor.'],
      [N, 'Kadın dönüyor. Yüzü kırışık, ince, güneşte yanmış. Gözleri açık renk; bir zamanlar bütün bir salonu susturan gözler. Önce sana bakıyor. Sonra Leyla’ya.'],
      [N, 'Sonra Leyla’nın kulaklarına. Sulama kabı elinde eğiliyor; su ayaklarının dibine akıyor. Fark etmiyor.'],
      ['mualla', 'O küpeler...'],
      [N, 'Tek kelime daha söylemiyor. Ağzı açık kalıyor. Kırk bir yıl önce bir sahnede kulaklarında duran ışık, şimdi bir yabancı kızın kulaklarında, bir bahçenin ortasında.'],
      [N, 'Leyla kıpırdamıyor. Sen kıpırdamıyorsun. Bir arı güllerin arasında vızıldıyor. Kadın sana dönüyor. Bir şey söylemen gerekiyor. Ne söyleyeceksin?']],
      ipucu: 'Kırk bir yıldır kimseyi beklemeyen bir kadının bahçesine girdin. İlk cümlen, onun kapısını sana mı, Leyla’ya mı, yoksa bir şarkıya mı açacağını belirler.',
      choices: [
        { t: '“Mualla Hanım. Kadir Baba’nın selamı var. Kırk bir yıllık bir selam.”', to: 'i3r', set: 'kadir_selami', guven: { kadir: +1 } },
        { t: 'Bir adım geri çekil; Leyla’nın omzuna dokun, onu öne bırak', to: 'i3r', set: 'kupe_one', guven: { leyla: +1 } },
        { t: 'Şarkının kaldığı yerden mırıldan; yanlış sözlerle, ama doğru melodiyle', to: 'i3r', set: 'sarki_baslatti', guven: { leyla: +1, sahin: +1 } }] },

    i3r: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kadir adını duyunca kadının elindeki sulama kabı yere düşüyor. Teneke taşa çarpıyor. Ses bütün bahçede yankılanıyor. Kadın elini göğsüne götürüyor.', 'kadir_selami'],
      ['mualla', 'Kadir. Arka masadaki çocuk. Çayını hep soğuk içerdi; beni dinlerken içmeyi unuturdu. Yaşıyor mu? Hâlâ yaşıyor mu?', 'kadir_selami'],
      [N, 'Leyla bir adım öne çıkıyor. Çıplak ayakları çimende. Kadının önünde duruyor. Elini kaldırıp küpelerden birini çıkarıyor. Avucunda uzatıyor.', 'kupe_one'],
      ['leyla', 'Dedem anneme vermiş. Annem bana. Ben Leyla. Hüsnü Reis’in torunuyum.', 'kupe_one'],
      [N, 'Kadın küpeye dokunmuyor. Leyla’nın yüzüne dokunuyor. Kuru, ince, toprak kokan parmaklarıyla. Bir onarımcının bir eşyaya dokunduğu gibi; nerede kırık, nerede sağlam.', 'kupe_one'],
      [N, 'Mırıldanıyorsun. Sözler yanlış. Kadın bir an kaşlarını çatıyor; sonra dudakları kıpırdıyor, doğru sözleri söylüyor, seni düzeltiyor. Bir dize. Bir dize daha. Sonra gülmeye başlıyor.', 'sarki_baslatti'],
      ['mualla', 'Yanlış. Hepsi yanlış. Kırk bir yıldır bu şarkıyı kimse yanlış söylemedi bana. Ne güzel. Ne güzel bir yanlış.', 'sarki_baslatti'],
      [N, 'Boş sahnede, gece, bu sözleri bir kere daha yanlış söylemiştin. Leyla o geceyi hatırlıyor; arkanda gülüyor, gözleri ıslak.', 'sarki_soyledi'],
      [N, 'Mualla Hanım bir süre Leyla’nın yüzüne bakıyor. Sonra sana. Sonra yeniden Leyla’ya. Bir sahneden salona bakar gibi; kimin hangi masada oturduğunu, kimin kimi dinlediğini ölçen bir bakış.'],
      [N, 'Köşkün kapısı açılıyor. Eşikte bir gölge. Gri hırka. Gözlük ipinden sallanıyor. Elinde bir dikiş iğnesi, ipliği hâlâ takılı.'],
      [N, 'Saniye Hanım.']],
      next: 'i4' },

    // ---------- Bahçe: Saniye ----------
    i4: { set: 'bahce', on: ['saniye', 'mualla', 'leyla'], lines: [
      [N, 'Saniye Hanım eşikte duruyor. Seni görüyor. Leyla’yı görüyor. Yüzünde şaşkınlık yok. Kırk bir yıl her şeyi yazan biri, bir gün birinin bu bahçeye geleceğini de yazmış olmalı.'],
      ['saniye', 'Dokuzda gelmedim. Kırk bir yıldır ilk kez. Nejat korkmuştur. Defterimi buldu mu? Buldu. Okudu mu? Okudu. İyi.'],
      [N, 'Saniye Hanım’ın elindeki iğnenin ipliği beyaz. Kürkün astarını yeniden dikiyormuş; bir şeyi çıkardıktan sonra yarayı kapatır gibi. Kırk bir yıllık bir kürkü bir kere daha onarmış.'],
      [N, 'Saniye Hanım iğneyi hırkasının yakasına takıyor. Merdivenden iniyor. Mualla Hanım’ın yanına geliyor. İki yaşlı kadın yan yana. Biri kar beyazı topuzlu, biri gri. Biri orkideli, biri gözlüklü.'],
      [N, 'Gece yarısı vestiyerde ona kiminle konuştuğunu sormuştun. Ölülerle demişti. Ölü sanılan biri şimdi yanında duruyor.', 'telefon_soruldu'],
      [N, 'Kürkü onun omuzlarından alıp on bir numaraya sen asmıştın. Astarındaki kâğıt hışırtısını sen duymuştun. Saniye Hanım sana bakıyor; o geceyi hatırlıyor.', 'kurk_astin'],
      [N, 'Kürkün sahibini sormuştun ona. Ağabeyim bir kere omzuna aldı demişti. Kelime ağzından kaçmıştı. Şimdi o kelimenin bütün ağırlığıyla duruyor karşında.', 'kurk_soruldu'],
      [N, 'Saniye Hanım bir an susuyor. Bahçenin dibindeki çamaşır ipine bakıyor. Kürke. Rüzgâr kürkün yakasını kaldırıp bırakıyor; bir nefes gibi.'],
      ['saniye', 'Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Bunu bilmek istiyordun, değil mi evladım? Kırk bir yıldır kimse sormadı. Kimse sormadığı için kimseye söylemedim.'],
      [N, 'Rüstem bunu vapurun karnında sana söylemişti. Şimdi aynı cümle bir yaşlı kadının ağzından, bir portakal bahçesinde, hiç saklanmadan.', 'rustem_bilgi'],
      ['saniye', 'O gece Mualla Hanım’ı kayıkla ben kaçırdım. Ambarın iskelesinden. Kendi ellerimle kürek çektim. Ağabeyim sabah ona onu başka bir adama satacaktı. Ben de kız kardeşiyim; satılmanın ne olduğunu bilirim.'],
      ['saniye', 'Sonra gazinoya döndüm. Kürkü astım. Ağabeyime “götürdüler” dedim. Kim götürdü diye sordu. Bilmiyorum dedim. Kırk bir yıl bilmiyorum dedim. Her ay bir motorla buraya geldim. Gazinonun haberlerini getirdim. Şekerleri de.'],
      [N, 'Şekerler. Kâğıdında mavi dümen. Saniye Hanım her ay yeğeninin vapurlarından şeker toplayıp bir adaya taşımış. Mualla Hanım çayını şekerli içer.', 'seker_alindi'],
      ['saniye', 'Üç hafta önce Ferit’e barış masasını söyledim. Bir hala yeğenine ne anlatır? Semtin haberini. Bilmiyordum. Bir hafta önce bir adamı geldi; vapurun lambaları için gaz yağı lazım dedi. Mahzenin anahtarını verdim. Bilmiyordum.'],
      [N, 'Saniye Hanım’ın sesi bu cümlede bir kere kırılıyor. Sonra yeniden düzeliyor. Kırk bir yıl bir tezgâhın arkasında durmuş bir ses kolay kırılmaz.'],
      ['saniye', 'Ambar yanınca anladım. Gece telefon ettim. Yeter dedim. O beni dinlemedi. O hiç kimseyi dinlemez; babası gibi. Tahsin de bana bir hafta önce bir zarf bırakmıştı. Kırk yıldır her şeyi saklayan kadın sensin dedi. Sakladım. Kürkün astarına diktim. Sahibine getirdim.'],
      [N, 'Leyla’nın gözleri Saniye Hanım’da. Kırk bir yıl her sabah kendi ailesinin düşmanının gazinosunda çay koyan, düşmanının kurtardığı kadını her ay ziyaret eden bir kadın. Leyla hangi tarafta olduğunu bilmiyor; Saniye Hanım da bilmiyor belki.'],
      [N, 'Mualla Hanım Saniye’nin elini tutuyor. Hiçbir şey söylemiyor. Yalnızca tutuyor; kırk bir yıldır her ay bu elin bir motordan inip bu bahçeye geldiğini bilen bir tutuş.'],
      [N, 'Saniye Hanım sana bakıyor. Gözlüğünü takmış. Seni bu sefer tam görüyor. Bir hüküm bekliyor; kırk bir yıldır kimsenin vermediği bir hüküm. Ne diyeceksin?']],
      ipucu: 'Bir kadın kırk bir yıl iki ailenin kapısında hem gözcü hem kurtarıcı oldu. Ona söyleyeceğin şey, son üç günde kimin yanında duracağını belirler: senin, yeğeninin ya da yalnızca kendi defterinin.',
      choices: [
        { t: '“Siz o gece bir kadını kurtardınız Saniye Hanım. Bir anahtarı yanlış ele verdiniz. İkisi bir değil.”', to: 'i4r', set: 'saniye_af', guven: { leyla: +1 } },
        { t: '“O anahtarla bir ambar yandı. Bir adam neredeyse öldü. Bunu masada söyleyeceksiniz.”', to: 'i4r', set: 'saniye_suc', guven: { kadir: +1 } },
        { t: '“Şimdi ne istiyorsunuz Saniye Hanım? Kimin yanında duracaksınız?”', to: 'i4r', set: 'saniye_soru', guven: { sahin: +1 } }] },

    i4r: { set: 'bahce', on: ['saniye', 'mualla'], lines: [
      [N, 'Saniye Hanım gözlüğünü çıkarıyor. Silmiyor. Elinde tutuyor. “İkisi bir değil” diyor. Sesi alçak. “Kırk bir yıldır bunu bana biri söylesin istedim. Bir genç. Bir yabancı. Sen söyledin.”', 'saniye_af'],
      [N, 'Mualla Hanım Saniye’nin elini sıkıyor. “Ben de söyledim” diyor. “Her ay. Dinlemedi. Benden dinlemez. Senden dinledi.”', 'saniye_af'],
      [N, 'Saniye Hanım’ın yüzü bir an sertleşiyor; sonra kabul ediyor. Başını sallıyor. “Masada” diyor. “Kırk bir yıldır tezgâhın arkasında durdum. Bir kere de masanın önünde dururum. Ezanda.”', 'saniye_suc'],
      [N, 'Mualla Hanım sana bakıyor. Gözlerinde bir şey. Kızgınlık değil. Bir şarkıcının, salondaki tek doğru notayı duyduğunda yaptığı bakış. “Sert” diyor. “Kadir de sertti. Ama doğruydu.”', 'saniye_suc'],
      [N, 'Saniye Hanım uzun süre düşünüyor. Sonra Mualla Hanım’a bakıyor. “Onun yanında” diyor. “Kırk bir yıldır onun yanındaydım. Kimse bilmeden. Bundan sonra herkes bilerek.”', 'saniye_soru'],
      ['saniye', 'Yeğenim beni affetmez. Ama ben de babasını affetmedim. Ödeşiriz.', 'saniye_soru'],
      [N, 'Bir kedi köşkün merdiveninden iniyor, Saniye Hanım’ın bacaklarına sürtünüyor. Saniye Hanım eğilip başını okşuyor. “Her ay geldiğimde bu kedi de gelir” diyor. “Benim kedim değil. Ama beni bilir.”'],
      [N, 'Mualla Hanım sulama kabını yerden alıyor. Gül fidanına son bir avuç su döküyor. Sonra doğrulup köşkün kapısını gösteriyor.'],
      ['mualla', 'İçeri gelin. Bir şey göstereceğim. Kırk bir yıldır bir çekmecede duruyor. Saniye dün astardan söküp yanına koydu. İkisi yan yana. Kırk bir yıl sonra.']],
      next: 'i5' },

    // ---------- Köşkün odası ----------
    i5: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Köşkün içi serin. Tahta döşeme, gıcırdıyor. Duvarlarda solmuş kâğıt, köşelerde kitap yığınları. Bir piyano, kapağı kapalı, üstünde bir vazo kuru çiçek.'],
      [N, 'Piyanonun üstünde bir kül tablası; içinde kül yok, düğmeler var. Bir sahne kostümünün düğmeleri; sim kaplı, kararmış. Kırk bir yıl önce bir elbiseden sökülmüş, bir tablada saklanmış.'],
      [N, 'Pencere denize açık. Uzakta, çok uzakta, semtin minareleri. Buradan bakınca o yokuş, o gazino, o ambar bir kartpostal gibi; küçük ve zararsız.'],
      [N, 'Duvarlarda fotoğraflar. Bir sahne, bir mikrofon, kürklü genç bir kadın. Bir iskele. Bir kayık. Ve köşede, diğerlerinden küçük, sararmış bir fotoğraf.'],
      [N, 'İskelede iki genç. Bir kadın ve bir adam. Kadın gri bir hırka giymiş, adamın koluna girmiş. Adam iri, kara bıyıklı, gülmüyor. Kadın gülüyor. Fotoğrafın altında, kurşun kalemle: “Ağabeyimle, iskelede.”'],
      [N, 'Saniye. Kırk bir yıl önce. Kara Cemil’in kolunda. Yüzünde, bu fotoğraftan sonra hiç görmediğin bir gülüş.'],
      [N, 'Mualla Hanım piyanonun yanındaki çekmeceli dolabı açıyor. Çekmeceden bir zarf çıkarıyor. Eski, sarı, köşesinde bir mühür. Yanında daha yeni bir tomar kâğıt; astardan sökülmüş, dikiş delikleri hâlâ belli.'],
      [N, 'Mualla Hanım zarfı açmadan önce elini üstünde bir süre tutuyor. Bir kalp atışı ölçer gibi. Sonra Saniye Hanım’a bakıyor. Saniye Hanım başını sallıyor; aç, der gibi.'],
      ['mualla', 'Bu tapu. Eski Ambar’ın ve iskelesinin. O gece Hüsnü ile Kadir kazandılar. Cemil’in elinden aldılar. Sonra bana verdiler. Benim adıma yazdılar. Ben istemedim. Hüsnü “bir gün dönersin” dedi. Dönmedim.'],
      [N, 'Tapuyu açıyor. Damgalar, imzalar, kırk bir yıllık bir mürekkep. Sahip hanesinde tek bir isim. Mualla. Ne Hüsnü. Ne Kadir. Ne Mavi Körfez.'],
      [N, 'Eski Ambar kırk bir yıldır bu kadının. Tahsin ile Rüstem iki ailenin imzasını taklit edip sattılar. Ama iki ailenin satacak bir şeyi yoktu. Satış baştan bir hayalet.'],
      [N, 'Tapunun kenarında bir leke. Bir çay bardağının dibinin bıraktığı yuvarlak bir iz. Kırk bir yıl önce biri bu kâğıdın üstüne çay bardağı koymuş. Belki Hüsnü. Belki genç Kadir, soğuk çayını unutup.'],
      [N, 'Leyla tapuya bakıyor. Sonra Mualla Hanım’a. Sonra sana. Elinde bir onarımcının titizliği; kâğıda dokunmuyor, yalnızca bakıyor.'],
      ['leyla', 'İki aile yirmi yıl bir binanın kime ait olduğu için konuşmadı. Bina ikisinin de değilmiş. Babam bunu duyunca güler mi, ağlar mı?'],
      ['mualla', 'İkisini de yapar yavrum. Hüsnü de yapardı. Aynı anda.'],
      [N, 'Astardan sökülen kâğıtlar Hüsnü’nün mektupları. Mualla’ya yazılmış, hiç gönderilmemiş. Bir de Hüsnü’nün vasiyetinin bir sureti: “Ambarın asıl sahibi ortaya çıkarsa, iki anahtar ona teslim edilsin.”'],
      [N, 'Saniye Hanım kapının eşiğinde. Gözü fotoğrafta. Kırk bir yıl önceki kendine bakıyor; ağabeyinin kolunda gülen bir genç kıza. Sonra gözlerini çekiyor.'],
      [N, 'Masada tapu, duvarda fotoğraf, çekmecede mektuplar. Mualla Hanım sana bakıyor. “Ne götüreceksin yavrum?” diyor. “Hepsini götüremezsin. Bir motor ancak bu kadar taşır.”']],
      ipucu: 'Bu odadan çıkardığın şey, ezanda masada kimin sesi olacak, onu belirler. Bir kâğıt bir mülkü, bir fotoğraf bir insanı, bir emanet ise bir aileyi konuşturur.',
      choices: [
        { t: 'Tapuyu al, katla, iç cebine koy', to: 'i5r', set: 'tapu_alindi', delil: 'asil_tapu', guven: { sahin: +1 } },
        { t: 'Duvardaki fotoğrafı al: “Masada Saniye Hanım’ı yalnız bırakmayalım.”', to: 'i5r', set: 'foto_alindi', delil: 'saniye_foto', guven: { kadir: +1 } },
        { t: '“Tapuyu Leyla taşısın Mualla Hanım. Hüsnü Reis’in torunu.”', to: 'i5r', set: 'tapu_leylada', delil: 'asil_tapu', guven: { leyla: +1 } }] },

    i5r: { set: 'oda', on: ['mualla', 'saniye', 'leyla'], lines: [
      [N, 'Tapuyu katlıyorsun. Kâğıt kırk bir yıllık; kat yerleri yumuşamış, bir mendil gibi. İç cebine, sözleşmenin ve cevizlerin yanına koyuyorsun. Cebin artık bir arşiv değil; bir mahkeme.', 'tapu_alindi'],
      [N, 'Fotoğrafı duvardan indiriyorsun. Saniye Hanım bir an kıpırdıyor, sonra duruyor. Fotoğraf elinde. “Onu ben de yıllardır görmedim” diyor. “Ağabeyimin güldüğü tek fotoğraf. Aslında gülen benim.”', 'foto_alindi'],
      [N, 'Mualla Hanım fotoğrafın yerinde kalan solmamış dikdörtgene bakıyor. “Saniye’nin yeri” diyor. “Boş kalsın. Bir gün buraya başka bir fotoğraf asarız.”', 'foto_alindi'],
      [N, 'Mualla Hanım tapuyu Leyla’ya uzatıyor. Leyla iki eliyle alıyor; bir kâse su taşır gibi. Göğsüne bastırıyor. Sözleşmeyi taşıdığı yere.', 'tapu_leylada'],
      ['mualla', 'Hüsnü’nün torunu. Hüsnü bana bir gün dönersin dedi. Ben dönmedim. Ama sen geldin. Ödeştik.', 'tapu_leylada'],
      [N, 'Mualla Hanım dolabın çekmecesini kapatıyor. Sonra piyanonun kapağını açıyor. Tuşlara dokunmuyor. Yalnızca bakıyor; yıllardır kimsenin çalmadığı tuşlara.'],
      [N, 'Sonra sana dönüyor. Gözleri bir şey soruyor. Ama önce Leyla’ya bakıyor; uzun, bir şarkının ilk notasını arar gibi.']],
      next: 'i5b' },

    // ---------- Oda: şarkı ve Ferit ----------
    i5b: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Mualla Hanım dolabı kapatmadan önce bir şey daha çıkarıyor. Bir plak kabı; boş. Üstünde onun genç yüzü. Plağın kendisi kırk bir yıldır bir gazinoda, bir pikabın yanında.'],
      ['mualla', 'Yavrum. Annen bu şarkının ilk dörtlüğünü söylermiş. Saniye anlattı. Söyle bana. Annenin söylediği gibi. Ben de gerisini söyleyeyim.'],
      [N, 'Leyla bir an duraklıyor. Sonra söylemeye başlıyor. Sesi ince, titrek, hiç sahneye çıkmamış bir ses. Mutfakta, babası görmesin diye dans eden bir annenin sesi.'],
      [N, 'İlk dörtlük bitince Mualla Hanım devralıyor. İkinci dörtlük. Üçüncü. Sesi yaşlı ama bir yerden genç bir şey çıkıyor; kırk bir yıl önceki sahneden, bir avizenin altından.'],
      [N, 'Saniye Hanım kapının eşiğinde duruyor. Gözlüğünü çıkarmış. Dudakları kıpırdıyor; bütün sözleri ezbere biliyor. Kırk bir yıl her ay bu köşke gelmiş, bu şarkıyı dinlemiş.'],
      [N, 'Son dize. Plakta Mualla Hanım’ın sesinin kırıldığı dize. Bu sefer kırılmıyor. Bitiriyor. Sonra bir süre hiçbir şey söylemiyor; odada yalnızca deniz.'],
      [N, 'Boş sahnede Leyla, plağın son dizesinde Mualla Hanım’ın ağladığını duymuştu. Şimdi aynı dizenin kırılmadan bittiğini duyuyor. Gözleri sana dönüyor.', 'dans'],
      ['mualla', 'O gece bu dizede ağladım. Kayığa binmeden önce. Cemil salonun dibindeydi. Oğlu da yanındaydı; dört yaşında bir çocuk. Babasının elini tutuyordu. Bana bakıyordu.'],
      ['mualla', 'Ferit. O çocuk Ferit. Kırk bir yıl önce bana bakan çocuk, şimdi benim ambarımı yakan adam. Saniye anlattı. Ona kızmayın demeyeceğim. Kızın. Ama bilin ki o, babasının gözyaşıyla büyüdü.'],
      [N, 'Saniye Hanım eşikte başını eğiyor. Yeğenini savunmuyor. Suçlamıyor da. Yalnızca başını eğiyor.'],
      ['mualla', 'Ezanda o masada o çocukla karşılaşacaksın yavrum. Ona ne yapacaksın?']],
      ipucu: 'Bir adamın kötülüğü bir çocukluğun içinden çıkmış olabilir. Bunu bilmek ona merhamet, ona hesap ya da ona bir tuzak olarak dönebilir. Hangisini seçtiğin, ezanda sesinin tonunu belirler.',
      choices: [
        { t: '“Önce hesap soracağım. Sonra, kalırsa, merhamet.”', to: 'i5c', set: 'ferite_hesap', guven: { kadir: +1 } },
        { t: '“Babasının kaybettiği şeyi ona geri veremem. Ama bir masada onu yalnız bırakmam.”', to: 'i5c', set: 'ferite_merhamet', guven: { leyla: +1 } },
        { t: '“Onu kendi masasına oturtacağım. Kendi kurduğu oyunla.”', to: 'i5c', set: 'ferite_tuzak', guven: { sahin: +1 } }] },

    i5c: { set: 'oda', on: ['mualla', 'leyla'], lines: [
      [N, 'Mualla Hanım başını sallıyor. “Kadir de öyle derdi” diyor. “Önce hesap. Sonra hiçbir zaman merhamet kalmazdı. Senin kalsın.”', 'ferite_hesap'],
      [N, 'Mualla Hanım sana uzun uzun bakıyor. Sonra Leyla’ya dönüyor. “Bunu tut” diyor. “Bunu bir masada söyleyen adam az bulunur. Hüsnü söylerdi. Bir tek o.”', 'ferite_merhamet'],
      [N, 'Leyla kızarıyor. Bir şey diyecek; demiyor. Ama elini senin elinin yanına, piyanonun kapağının üstüne koyuyor.', 'ferite_merhamet'],
      [N, 'Mualla Hanım gülümsüyor; kırk bir yıl önceki bir gecenin gülümsemesi. “Kendi oyunu” diyor. “Cemil de kendi destesiyle oynadı. Kendi destesiyle kaybetti. Oğlu da babasının oğlu.”', 'ferite_tuzak'],
      [N, 'Piyanonun kapağı kapanıyor. Dışarıda güneş bir karış alçalmış. Saniye Hanım eşikten çekiliyor. Mualla Hanım sana dönüyor; odada başka bir şey sormak istiyor. Leyla bunu anlayıp bahçeye çıkıyor.']],
      next: 'i6' },

    // ---------- Oda: Kadir'i sorar ----------
    i6: { set: 'oda', on: ['mualla'], lines: [
      ['mualla', 'Şimdi bana onu anlat. Kadir’i. Saçları kaldı mı? Ayakkabısını hâlâ ters mi bağlıyor?'],
      [N, 'Ayakkabı. Vapurda Ferit’e Kadir Baba’nın ayakkabılarını ters bağladığını sen söylemiştin. Kırk bir yıl önce de öyleymiş.', 'ayakkabi_dedi'],
      [N, 'Kadir Baba’yı anlatıyorsun. Cevizleri. Kapıya dönük oturmasını. K harfinin içine koyduğu noktayı. Mualla Hanım her ayrıntıda başını sallıyor; bir şarkının bildik bir dizesini dinler gibi.'],
      [N, 'Mualla Hanım her ayrıntıdan sonra küçük bir soru soruyor. Hâlâ şekersiz mi içiyor çayını? Hâlâ arka masada mı oturuyor? Hâlâ şarkı dinlerken gözlerini kapatıyor mu? Hepsine evet diyorsun. Son soruya emin değilsin; yine de evet diyorsun.'],
      ['mualla', 'O gece bana gel demedi. Ben gitmeden önce. Hüsnü kayığın yanına kadar geldi, sarıldı. Kadir gelmedi. Merdivenin başında durdu. Ben ona dönmedim. Dönseydim kalırdım.'],
      ['mualla', 'Kalsaydım Cemil onu öldürürdü. Ya da o Cemil’i. Bir hamal ile bir kabadayı. Ben bir şarkıcıydım. Şarkıcılar gider. Şarkılar kalır.'],
      [N, 'Mualla Hanım ellerine bakıyor. Yaşlı, lekeli, toprakla dolu tırnaklar. “Bu ellerle bir mikrofon tutardım” diyor. “Şimdi domates bağlıyorum. İkisi de bir şeyi ayakta tutmak.”'],
      [N, 'Mualla Hanım piyanonun kapağını kapatıyor. Bir süre denize bakıyor. Yüzü pencerenin ışığında genç; kırk bir yıl önceki sahne ışığı gibi.'],
      [N, 'Vapurda kadehini Mualla Hanım’a kaldırmıştın. O masada kaybetmeyen tek kişiye. Şimdi karşında. Kaybetmemiş mi? Bilmiyorsun.', 'muallaya_kadeh'],
      [N, 'Kadir Baba’ya iskelede Mualla’nın nereye gittiğini sormuştun. Cevabı bu oda. Kırk bir yıl sonra.', 'kadire_soru'],
      [N, 'Kadir Baba motora binemedi. İskelenin başında durdu, sonra yokuşta, çeşmenin başında bekledi. Kırk bir yıl önce merdivenin başında beklediği gibi.', 'adaya_kadir'],
      [N, 'Cebinde iki ceviz. Kadir Baba’nın iki cevizi. Avucunda ısınıyorlar. Mualla Hanım sana bakıyor. Kadir Baba’dan ona ne götüreceksin; ya da ondan Kadir Baba’ya?']],
      ipucu: 'Kırk bir yıl sonra iki insan arasında bir köprü olabilirsin; ama köprü üç türlü kurulur. Bir davet, bir hatıra ya da bir sır. Hangisini kurduğun, ezanda bu kadının nerede olacağını belirler.',
      choices: [
        { t: '“Masaya gelin Mualla Hanım. Ezanda. Ambar sizin. Söz de sizin.”', to: 'i6r', set: 'masaya_davet', guven: { sahin: +1 } },
        { t: 'Cevizlerden birini avucuna bırak: “Bu onun. Öbürü ona dönecek.”', to: 'i6r', set: 'ceviz_verdi', guven: { kadir: +1 } },
        { t: '“Burada olduğunuzu kimse bilmeyecek. Kadir Baba bile. Söz.”', to: 'i6r', set: 'mualla_sakla', guven: { leyla: +1 } }] },

    i6r: { set: 'oda', on: ['mualla'], lines: [
      [N, 'Mualla Hanım bir süre susuyor. Sonra gülüyor; genç, sahneden kalma bir gülüş. “Masa” diyor. “Kırk bir yıldır bir masaya oturmadım. Bir sahneye çıkmadım. Seksen yaşında bir kadın bir gazinoya mı döner?”', 'masaya_davet'],
      ['mualla', 'Düşüneceğim. Saniye bilir; ben düşünürsem gelirim. Düşünmezsem hiç gelmem.', 'masaya_davet'],
      [N, 'Cevizi avucuna bırakıyorsun. Mualla Hanım ona uzun süre bakıyor. Avucunu kapatıyor. Sonra kulağına götürüp sallıyor; içinde bir şey var mı diye. Bir şey yok. Gülüyor.', 'ceviz_verdi'],
      ['mualla', 'Bunu iskelede de çevirirdi. İki tane. Biri bende şimdi. Biri onda olsun. Bir gün yan yana gelirse bir ses çıkarırlar.', 'ceviz_verdi'],
      [N, 'Mualla Hanım başını sallıyor. “Söz” diyor. “Söz iyi şey. Hüsnü de söz vermişti. Kadir de. İkisi de tuttu. Biri öldü, biri yaşlandı. Söz tutmak insanı bazen yalnız bırakır yavrum.”', 'mualla_sakla'],
      [N, 'Mualla Hanım ayağa kalkıp pencereye gidiyor. Uzaktaki semte bakıyor. Bir şey mırıldanıyor; bir şarkı değil, bir isim. Kadir mi, Hüsnü mü, Cemil mi, duyamıyorsun. Belki üçü birden.'],
      [N, 'Dışarıdan Leyla’nın sesi. Bahçede, portakal ağaçlarının arasında bir şey söylüyor. Saniye Hanım’a mı, kendine mi. Güneş batıya doğru kaymış.'],
      ['mualla', 'Git. O kızın yanına git. Kırk bir yıl önce biri beni bir merdivenin başında bıraktı. Sen kimseyi bir bahçenin ortasında bırakma.']],
      next: 'i7' },

    // ---------- Bahçe, gün batımı ----------
    i7: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Gün batıyor. Bahçenin bütün renkleri bir saatliğine altın. Portakallar yanıyor gibi. Kürk ipte, güneşin son ışığında pembe.'],
      [N, 'Köşkün içinden piyano sesi. Biri tek parmakla bir melodi çalıyor; yavaş, tereddütlü, sanki tuşları ilk kez yokluyor. Mualla Hanım. Kırk bir yıldır kapalı duran kapağı açmış.'],
      [N, 'Leyla iki portakal ağacının arasında, kürkün yanında duruyor. Kürkün yakasına dokunuyor. Yumuşak. Kırk bir yıl.'],
      [N, 'Motorcu aşağıda, koyda, bekliyor. Sesi yukarı geliyor; bir şarkı, kendine. Güneş batana kadar demişti. Güneş batıyor.'],
      ['leyla', 'Bir kadın kırk bir yıl bir adada yaşadı. Bir başkası her ay ona şeker getirdi. Bir adam bir merdivenin başında durdu. Kimse kimseye gel demedi.'],
      ['leyla', 'Bunu onarmak isterdim. Ama bazı şeyler onarılmaz. Yalnızca görünür bırakılır. Kırığıyla.'],
      [N, 'Kürkün yanında, ipte, bir de küçük bir mendil asılı. Lacivert, kenarı işlemeli. Leyla ona bakıyor: babasının cebinde taşıdığı mendilin eşi. Hüsnü Reis’in mendillerinden biri. Kırk bir yıldır bir adada.'],
      [N, 'Leyla dönüp sana bakıyor. Güneş arkasında. Yüzü gölgede, saçlarının kenarı ışıkta. Kulaklarında Mualla Hanım’ın küpeleri.'],
      [N, 'Motorda sana kendini anlatmanı istemişti. Anlatmıştın. Şimdi sana bakışında o sandık, o fırçalar, o donmuş eller var.', 'gecmis_anlatti'],
      [N, 'Motorda Floransa’yı ona anlattırmıştın. Şimdi sırada sen varsın, demişti. Dönüşte. Güneş batıyor ve dönüş yaklaşıyor.', 'floransa'],
      [N, 'İskelede elini tutmuştun. Motor sallanınca sana tutunmuştu. Şimdi bahçenin ortasında, hiçbir şey sallanmıyor. Ama Leyla elini yine uzatıyor.', 'leyla_el'],
      [N, 'Boş sahnede ayağına basmıştın. İki kere. Leyla şimdi bir adım yaklaşıyor ve ayakkabısız ayağını senin ayakkabının ucuna koyuyor. Bilerek.', 'dans'],
      ['leyla', 'Mualla Hanım sana bir şey söyledi, değil mi? Yüzünden belli. Ne dedi?'],
      [N, 'Aranızda bir adım. Kırk bir yıl önce bir merdivenin başında bir adım atılmamıştı. Ne yapacaksın?']],
      ipucu: 'Bir bahçede, gün batarken, bir adım. Atılırsa bir şey başlar; atılmazsa bir şey beklemeye alınır. Hangisi doğru, yalnızca ezan bilecek.',
      choices: [
        { t: 'Adımı at. Onu öp; kısa, sessiz, güneş batarken', to: 'i7r', set: 'opucuk', guven: { leyla: +2 }, if: 'leyla>=3' },
        { t: 'Elini tut, yanına geç; ikiniz de denize bakın, gün bitene kadar', to: 'i7r', set: 'el_ele', guven: { leyla: +1 } },
        { t: '“Masadan sonra Leyla. Ezandan sonra. Söz.”', to: 'i7r', set: 'geri_cekil', guven: { kadir: +1 } }] },

    i7r: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Adımı atıyorsun. Leyla kıpırdamıyor. Sonra başını kaldırıyor. Kısa. Sessiz. Bir kapının aralanması kadar. Güneş tam o an denize değiyor.', 'opucuk'],
      [N, 'Leyla geri çekildiğinde gülmüyor. Ciddi. “Kırk bir yıl” diyor. “Biri bir adım atmadı diye. Ben beklemeyeceğim.” Sonra gülüyor. Sonra yine ciddileşiyor.', 'opucuk'],
      [N, 'Elini tutuyorsun. Yanına geçiyorsun. Güneş denize iniyor. Hiçbiriniz konuşmuyor. Konuşmaya gerek yok. Bir şey başlıyor; adı konmadan.', 'el_ele'],
      ['leyla', 'Bu da bir cevap. Ezandan sonra soracağım soruya şimdiden bir cevap. Ama ezandan sonra yine soracağım.', 'el_ele'],
      [N, 'Leyla bir an sana bakıyor. Sonra başını sallıyor. “Ezandan sonra” diyor. “Söz bir sözdür. Ama ben tutarım seni sözüne.” Elini kürkün yakasından çekiyor.', 'geri_cekil'],
      [N, 'Leyla’nın yüzünde bir şey hem kırılıyor hem güçleniyor. Mualla Hanım’ın merdivendeki adamı gibi değilsin; adımı ertelemekle atmamak aynı şey değil. Leyla bunu biliyor mu?', 'geri_cekil'],
      [N, 'Bahçede bir portakal dalından düşüyor. Çimenin üstünde yuvarlanıp ayaklarınızın dibinde duruyor. Leyla eğilip alıyor, kokluyor, paltosunun cebine koyuyor. “Hatıra” diyor. “Bir adadan bir portakal.”'],
      [N, 'Aşağıdan motorcu sesleniyor. Güneş battı. Köşkün kapısında Saniye Hanım duruyor, elinde küçük bir bavul. Mualla Hanım arkasında, kapının pervazına yaslanmış.']],
      next: 'i8' },

    // ---------- Motor, dönüş ----------
    i8: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Koydan ayrılırken motorcu feneri yakıyor. Işık kayıktaki iki harfi bir an yakalıyor, sonra bırakıyor. M ve S. Saniye Hanım başını çevirip bakmıyor ama biliyor; kırk bir yıl önce o kayığın küreklerini kendi elleri çekmişti.'],
      [N, 'Motor karanlık denizde. Adanın köşkünde bir tek pencere yanık; Mualla Hanım’ın penceresi. Küçülüyor, küçülüyor. Sonra bir yıldız gibi duruyor ufukta.'],
      [N, 'Saniye Hanım motorun ortasında, bavulunu dizlerine almış. Kürk bavulun içinde değil; adada kaldı. Sahibinin yanında. Saniye Hanım’ın omuzları kırk bir yıldır ilk kez kürksüz bir hafiflikte.'],
      [N, 'Leyla yanında. Tapu paltosunun içinde, göğsünün üstünde.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde, kalbinin üstünde. Kırk bir yıllık bir kâğıt, bir mendil kadar yumuşak.', 'tapu_alindi'],
      [N, 'Fotoğraf bir mendile sarılı, Leyla’nın çantasında. Saniye Hanım arada bir çantaya bakıyor; bakmamaya çalışarak.', 'foto_alindi'],
      [N, 'Saniye Hanım’ın elleri bavulun sapında. Parmakları sapı bir bırakıp bir sıkıyor. Kırk bir yıl bir tezgâhın kenarını tutmuş eller; şimdi tutacak bir tezgâh yok.'],
      ['saniye', 'Yarın sabah dokuzda vestiyerimi açacağım. Kırk bir yıldır nasılsa öyle. Sonra ne olacak, bilmiyorum. Ferit beni arayacak. Açmazsam gelir. Gelirse...'],
      [N, 'Motorcu dümende ıslık çalıyor. Bu sefer Mavi Körfez’i. Bahçeden duymuş olmalı; melodiyi bir kere duymuş, aklında kalmış. Saniye Hanım ıslığı duyunca gülümsüyor, sonra yüzünü denize çeviriyor.'],
      [N, 'Saniye Hanım cümlesini bitirmiyor. Motorun gürültüsü bir süre her şeyi örtüyor. Sonra sana dönüyor.'],
      ['saniye', 'Evladım. Masada ne yapmamı istiyorsun? Söyle. Kırk bir yıl başkalarının yerine yazdım. Bir kere de başkası benim yerime düşünsün.'],
      [N, 'Ferit’e vapurda “dört gün düşüneyim” demiştin. Ferit bekliyor. Bir halanın da, bir sağ kolun da cevabını.', 'ferit_blof'],
      [N, 'Maça kızı Ferit’in cebinde. Saniye Hanım bunu bilmiyor. Bilse ne derdi? Ağabeyinin kâğıdı yeğeninin cebinde.', 'karti_verdi'],
      [N, 'Semtin ışıkları yaklaşıyor. Minareler, yokuş, gazinonun yarım tabelası. Saniye Hanım cevabını bekliyor. Ne diyeceksin?']],
      ipucu: 'Saniye Hanım’ı üç yere koyabilirsin: masanın önüne, bir adanın güvenine ya da yeğeninin telefonunun ucuna. Her biri ezanda başka bir sesin çıkmasına yol açar.',
      choices: [
        { t: '“Ezanda masanın önünde durun. Anahtarı kime verdiğinizi herkesin önünde söyleyin.”', to: 'i8r', set: 'saniye_tanik', guven: { sahin: +1 } },
        { t: '“Motorcuya söyleyin, sizi geri götürsün. Adada kalın. Bu masa sizin yükünüz değil.”', to: 'i8r', set: 'saniye_kaldi', guven: { leyla: +1 } },
        { t: '“Ferit’i arayın. Ona bir şey bulduğunuzu söyleyin. Gelsin. Ben de orada olacağım.”', to: 'i8r', set: 'saniye_tuzak', guven: { kadir: +1 } }] },

    i8r: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Saniye Hanım başını sallıyor. Bir kere. “Masanın önünde” diyor. “Kırk bir yıl tezgâhın arkasında. Bir kere de önünde.” Bavulunu daha sıkı tutuyor.', 'saniye_tanik'],
      [N, 'Saniye Hanım bir an şaşırıyor. Sonra gözleri doluyor. “Geri mi?” diyor. “Kırk bir yıldır hep geri döndüm. Bir kere de kalayım mı diyorsun?” Motorcuya dönüp bir şey söylüyor. Motor yavaşlıyor.', 'saniye_kaldi'],
      [N, 'Motorcu motoru çeviriyor. Saniye Hanım’ı adaya geri götürecek, sonra sizi alacak. Bir saat gecikeceksiniz. Leyla bir şey demiyor; ama elini Saniye Hanım’ın eline koyuyor.', 'saniye_kaldi'],
      [N, 'Saniye Hanım bir süre sana bakıyor. Sonra çantasından eski, küçük bir telefon defteri çıkarıyor. Kırk bir yıldır tek bir numarayı aramak için tuttuğu defter. “Yarın” diyor. “Yarın sabah dokuzda ararım. Vestiyerden.”', 'saniye_tuzak'],
      ['saniye', 'Ama bil ki o da bilir benim yalan söylemediğimi. Kırk bir yıl söylemedim. Bir kere söylersem, sesimden anlar. Belki anlamaz. Belki anlamak istemez.', 'saniye_tuzak'],
      [N, 'Leyla başını omzuna yaslıyor. Yorgunluktan mı, başka bir şeyden mi, sormuyorsun. Motorun her sarsıntısında başı biraz kayıyor, sonra yeniden yerini buluyor.'],
      [N, 'Motor iskeleye yaklaşıyor. Ama semtin iskelesinde bir kalabalık var. Fenerler. Arabalar. Ve yüz adım ötede, yanmış ambarın iskelesinde, ışıkları yanık, beyaz bir vapur.']],
      next: 'i9' },

    // ---------- İskele: bölüm sonu ----------
    i9: { set: 'iskele', mood: 'gece', on: ['ferit', 'tahsin', 'leyla', 'nejat'], son: true, lines: [
      [N, 'Beyaz Körfez yanmış ambarın iskelesine bağlanmış. Bütün ışıkları yanık. Pruvasında altın yaldız. Güvertesinde iki adam.'],
      [N, 'Biri Ferit. Krem rengi takım. Elinde bir kâğıt kayık. Gülümsüyor.'],
      [N, 'Öbürü, onun yanında, gözlüğü fenerlerin ışığında iki beyaz daire, yeleğinin zinciri boş. Tahsin.'],
      [N, 'Tahsin vapurun güvertesinde. Ferit’in yanında. Ellerini önünde birleştirmiş; bir kâtip gibi, bir rehine gibi. Hangisi olduğu bu mesafeden anlaşılmıyor.'],
      [N, 'Motorcu motoru stop ediyor. Bir süre kimse inmiyor. Motor iskelenin dibinde sallanıyor; her sallanışta iskelenin eski lastiklerine sürtünüp inliyor.'],
      [N, 'Semtin iskelesinde kalabalık. Kadir Baba’nın adamları, Şahin Reis’in adamları, meraklı balıkçılar, Nejat. Nejat’ın elinde resmî bir kâğıt; titriyor.'],
      ['nejat', 'Evladım! Gazino... Gazinonun rehnini paraya çevirmiş. Bugün öğleden sonra. İcra memuru geldi. Kapıya mühür vurdular. Sonra Ferit Bey geldi, mührü kendi eliyle söktü. Gazino onun artık.'],
      [N, 'Ferit güvertede ellerini açıyor. Sesi iskeleden iskeleye taşıyor; kibar, sakin, sabırlı.'],
      ['ferit', 'Barış masası iki gün sonra kurulacak, öyle değil mi? Yakamoz’da. Ezanda. Güzel. Ev sahibi olarak ben de masada olacağım. Bir sandalye de babama. Kırk bir yıl sonra o masa yine kendi sahibinde.'],
      ['ferit', 'Tahsin Bey bana bir şey getirdi bugün. Bir kâtibin sakladığı suret. Kâtipler her şeyin suretini saklar. Ama suretler bazen yanlış ele gider. Değil mi Tahsin Bey?'],
      [N, 'Tahsin başını eğiyor. Cevap vermiyor. Gözlüğünü çıkarmıyor. Silmiyor. Ellerini birleştirmiş, öylece duruyor.'],
      [N, 'Tapu paltosunun içinde. Leyla göğsüne bastırıyor; parmakları kâğıdın kenarını buluyor. Ferit’in bilmediği bir kâğıt. Henüz.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde. Ferit’in sureti neyse, bu kâğıt ondan kırk bir yaş büyük. Ferit bunu bilmiyor. Henüz.', 'tapu_alindi'],
      [N, 'Kadir Baba kalabalığın içinde. Şapkası başında, elleri paltosunun ceplerinde. Seni görüyor; motordan inen seni, yanındaki Leyla’yı. Bir şey sormuyor. Gözleri yalnızca bir şeyi soruyor: buldun mu?'],
      [N, 'Şahin Reis kalabalığın öbür ucunda. Kızına bakıyor, sonra vapurdaki kardeşine. Yüzü kıpırdamıyor. Yalnızca yüzüğünü bir kere, çok yavaş, çeviriyor.'],
      [N, 'Leyla’nın eli elini buluyor. Sıkıyor. Bir şey diyor: “Amcam.” Tek kelime.'],
      [N, 'Rüzgâr iskeleden iskeleye bir koku taşıyor: yanmış katran, deniz, ve bir de vapurun mutfağından yeni pişmiş bir şey. Ferit’in vapurunda bu gece de bir sofra kurulmuş. Kimin için?'],
      [N, 'Ferit gülümsüyor. Kâğıttan kayığı suya bırakıyor. Kayık fenerlerin ışığında yüzerek, yavaşça, sana doğru geliyor. Tahsin neden o vapurda? Ve bir kâtibin sureti, iki gün sonra masada kimin elinde olacak?']],
      gelecek: 'Gelecek bölümde, finalden önce: Tahsin’in sureti, Saniye’nin vestiyeri, Rüstem’in son teklifi. İki reis yirmi yıl sonra ilk kez aynı sofrada yemek yiyor ve Ferit gazinonun kapısına kendi kilidini takıyor. Ezana bir gün kaldı.' }
  }
};
