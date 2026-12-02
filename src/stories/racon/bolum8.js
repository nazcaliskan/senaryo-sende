import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 8: "Adaya Giden Motor"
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
    i1: { set: 'iskele', bolum: 'Bölüm 8 · Adaya Giden Motor', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Kırk bir yıldır öldü sanılan bir kadın bugün sana bir şarkının devamını söyleyecek. Ve o şarkının son dizesinde, iki ailenin yirmi yıldır aradığı kâğıt saklı.'],
      [N, 'Ama önce, saat onda, bir iskelede, dün akşam sana kapıyı kapatan kadının gelip gelmeyeceğini bekliyorsun; dünyanın en uzun on dakikası başlıyor.'],
      [N, 'Poyraz dinmiş, deniz düz, gri ve uykulu. Semtin iskelesinde balıkçılar ağ topluyor, çay ocağından demlik sesi geliyor; Beyaz Körfez ise dün geceden beri denizin ortasında yok.'],
      [N, 'İskelenin dibinde mavi boyası dökülmüş, adı silinmiş küçük bir motor bekliyor. Dümende şapkasında mavi bir dümen olan on beş yaşında bir çocuk var; Yusuf’un oğlu.', 'yusuf_cocuk'],
      [N, 'İskelenin dibinde küçük bir motor bekliyor ve dümende Yusuf’un kendisi, topal bacağını ön küpeşteye uzatmış. Seni görünce “Kadir Baba’nın sözü” diyor, “söz söz. Ben de bir söz vereyim: sizi götürür, getiririm.”', 'yusuf_soz'],
      [N, 'İskelenin dibindeki küçük motorun dümeninde, ağzında söndürülmüş bir sigarayla yaşlı bir balıkçı oturuyor. Kumru dediğinde kaşları kalkıyor: “Oraya kimse gitmez. Ben de gitmem. Ama paranı alırım, götürürüm.” Ticaret, korkudan her zaman bir adım öndedir.', '!yusuf_soz'],
      [N, 'Kadir Baba yokuştan yalnız iniyor, Hilmi arabada kalmış; paltosu düğmeli, şapkası başında, elleri boş. İskelenin başında durup motora bakıyor, bir adım atıyor ve duruyor.', 'adaya_kadir'],
      ['kadir', 'Gelemem {evlat}. Gece karar verdim, sabah bozdum. Kırk bir yıl sonra kapısını çalamam. Bu ellerle değil. Sen çal. Benim yerime değil; kendi yerine.', 'adaya_kadir'],
      [N, 'Kadir Baba bunu söyledikten sonra dönüp yokuşa yürüyor ve arkasını dönmüyor. Ama yokuşun ortasında, çeşmenin başında durup oradan izliyor.', 'adaya_kadir'],
      [N, 'Çay ocağındaki ihtiyar bir bardak çay getirip motorun kenarına bırakıyor ve para istemiyor. “Adaya gidene çay benden” diyor, “eskiden adet böyleydi. Dönüp dönmeyeceğini bilmezdin.”'],
      [N, 'Saat ona beş var ve Leyla yok. Saat on oluyor, yine yok; motorcu ipi çözmeye başlıyor.'],
      [N, 'Sonra topuk sesleri geliyor, koşan topuklar. Leyla, paltosu açık, saçları dağınık, nefes nefese; elinde koşarken çıkmış ayakkabılarından biri.'],
      ['leyla', 'İlk ben dedin. İlk ben bilmek istiyorum. Bir adaya gidiyorsan, ilk ben bileyim.', 'leyla_ozur'],
      ['leyla', 'Babama söyledim. Gece. Saniye Hanım’ı, telefonu, hepsini. Babam hiçbir şey demedi. Sabah kapımın önüne bir motor bileti koymuş. Kumru. Bilmiyorum nereden bildi.', 'leyla_saniye'],
      ['leyla', 'Gelmeyecektim. Dün akşam kapıyı iki kere kilitledim. Bu sabah iki kere açtım. Bir kere daha kilitlemeye vaktim olmadı.', 'leyla_ters'],
      [N, 'Kadir Baba’ya “yalnız gideceğim” demiştin ve Leyla’yı çağırmadın. Ama Leyla burada; bu semtte bir sır ancak yokuşu inene kadar sır kalır.', 'adaya_yalniz'],
      [N, 'Leyla motorun kenarında duruyor; inmek için mi, binmek için mi, belli değil. Ne yapacaksın?']],
      ipucu: 'Kapı kapatan biri ertesi sabah gelirse, ilk cümle çok şey taşır. Ona bir sır vermek, ona zaman vermek ya da ona elini vermek: her biri motorun içinde başka bir yolculuğa dönüşür.',
      choices: [
        { t: 'Cebinden yanık mektubu çıkar, arka yüzünü göster: “Kumru. Bunu kimseye göstermedim. İlk sen.”', to: 'i1r', set: 'leyla_ilk', guven: { leyla: +1 } },
        { t: 'Bir şey deme; motora bin, yanındaki yeri boş bırak', to: 'i1r', set: 'leyla_bekle', guven: { sahin: +1 } },
        { t: 'Elini uzat: “Ayakkabın. Ver, ben tutarım. Sen bin.”', to: 'i1r', set: 'leyla_el', guven: { leyla: +1 } }] },

    i1r: { set: 'iskele', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla mektubu alıp arka yüzündeki silik kelimeye bakıyor. “İlk ben” diyor ve gözleri bir an kapanıyor; sonra mektubu sana geri verip motora biniyor ve elini tutmadan, ama hemen yanına oturuyor.', 'leyla_ilk'],
      [N, 'Motora binip yanındaki yeri boş bırakıyorsun. Leyla bir süre iskelede durup biniyor, ama o yere değil, karşına oturuyor; bırakılmış yeri almamayı seçti, ama gözleri sende.', 'leyla_bekle'],
      [N, 'Leyla ayakkabıyı sana veriyor ve eli elinde motora iniyor. Motor sallanıyor, Leyla bir an sana tutunuyor ve motor durulduktan sonra da bırakmıyor.', 'leyla_el'],
      [N, 'Motorcu ipi çözüyor ve motor iskeleden ayrılıyor. Yokuşun ortasında, çeşmenin başında küçük siyah bir nokta duruyor; Kadir Baba elini kaldırmıyor, ama oradan da ayrılmıyor.', 'adaya_kadir'],
      [N, 'Semt arkanızda küçülüyor: gazinonun yarım tabelası, minareler, yanmış ambarın karaltısı. Önünüzde açık deniz ve uzakta bir avuç gri kaya; adalar.']],
      next: 'i2' },

    // ---------- Denizde ----------
    i2: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Motor küçük dalgaların üstünde zıplıyor ve her zıplayışta yüzünüze tuzlu bir serpinti vuruyor. Leyla yüzünü silmiyor, gözlerini kısıp ufka bakıyor.'],
      [N, 'Motorcu dümeni bir kayanın etrafından dolaştırıyor; su burada yeşil, dipteki taşlar görünüyor. Leyla elini küpeşteden sarkıtıp parmaklarını suya değdiriyor, soğuktan hemen çekiyor, sonra inatla yine değdiriyor.'],
      [N, 'Martılar motorun peşinde. Biri küpeşteye konup sana bakıyor, bir şey alamayacağını anlayınca küsmüş gibi havalanıyor; Leyla bu sabah ilk kez gülüyor.'],
      [N, 'Cebinden dünden kalma bir avuç leblebi, Cevdet’in leblebisini çıkarıp martıya atıyorsun. Martı havada kapıyor ve Leyla kahkahasını bastıramıyor; Cevdet bunu duysa ihanet sayardı.', 'cevdet_dost'],
      ['leyla', 'Annem Avrupa’ya gitmeme hiç razı olmadı. Babam razıydı. Git dedi, uzak dur. Neyden uzak durayım diye sormadım. Şimdi anlıyorum. Bu yokuştan. Bu masadan. Bu ambardan.'],
      ['leyla', 'Annem öldüğünde dönmedim. Cenazeye bile. Babam yazdı: gelme, dedi. Gelmedim. Üç ay önce annemin sandığını açtılar. Babaannemin çeyiz sandığı. İçinde bir ipek, bal rengi. Bir de bir mektup.'],
      [N, 'Leyla tespihi dizdiği ipeği anlatıyor; babaannesinin ipeği, üç ay önce bir sandıktan çıkan ipek.'],
      ['leyla', 'Mektupta annem diyordu ki: Leyla, bu ailenin her şeyi kırık. Ama kırık bir şeyi ancak bir onarımcı onarır. Dön. Ben de döndüm.'],
      [N, 'Leyla bunu söylerken ellerine bakıyor; ince, uzun parmaklar, tırnaklarının dibinde cila mı pas mı belli olmayan kalıcı bir leke. Onarımcı elleri.'],
      [N, 'Dün ambarda lambayı onun ellerinin üstünden tutmuştun. Şimdi o ellere baktığını Leyla görüyor ve ellerini saklamıyor.', 'lambayi_gosterdi'],
      [N, 'Motorun dibindeki kovada motorcunun sabah tuttuğu iki balık var, biri hâlâ arada bir kuyruğunu çırpıyor. Leyla ona bakıp kovayı eğiyor ve balığı denize bırakıyor; motorcu bir şey demiyor, yalnızca kaybettiği öğle yemeğine omuz silkiyor.'],
      ['leyla', 'Şimdi sen. Sen hiç anlatmıyorsun. Ayakkabı boyacısı. Okuma bilen. Kadir Baba’nın gözü. Bunlar seni anlatanlar. Sen kendini hiç anlatmıyorsun.'],
      [N, 'Uzakta, iki adanın arasında beyaz bir şey parlıyor; bir vapur mu, bir yelken mi, bir dalganın köpüğü mü, bu mesafeden anlaşılmıyor. Leyla görmüyor; sana bakıp bekliyor.']],
      ipucu: 'Bir kadın sana kendini anlatmanı istiyor; tam da ufukta bir şey parlarken. Kendini anlatmak, ona soru sormak ya da ufka bakmak: her biri seni başka biri olarak gösterir.',
      choices: [
        { t: 'Anlat: iskeledeki sandığı, annesiz babasız geceleri, okumayı nasıl öğrendiğini', to: 'i2r', set: 'gecmis_anlatti', guven: { leyla: +1 } },
        { t: '“Önce sen. Floransa’yı. Ferit’i. Hepsini. Sonra ben.”', to: 'i2r', set: 'floransa', guven: { sahin: +1 } },
        { t: 'Ufku göster: “Bir dakika. Şu beyazlık. Görüyor musun?”', to: 'i2r', set: 'ufku_izledi', guven: { kadir: +1 } }] },

    i2r: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Anlatıyorsun: iskelenin dibindeki tahta sandığı, fırçaları, kış sabahları donan ellerini. Bir yolcunun bıraktığı gazeteden harfleri tek tek söktüğünü ve annenin yüzünü hatırlamadığını.', 'gecmis_anlatti'],
      [N, 'Leyla sözünü hiç kesmiyor. Bitirdiğinde parmağının ucuyla yanağındaki tuzu siliyor: “Sandık. Ben de sandıktan çıktım sayılır; bir çeyiz sandığından.”', 'gecmis_anlatti'],
      [N, 'Leyla bir an sertleşip omuz silkiyor. “Peki” diyor, “Floransa. Bir atölye. Bir adam her hafta bir şey kırıp getirdi. Bir gün bana bir yüzük getirdi; kırık değildi. Almadım. Ertesi gün geri dönüş biletimi aldım.”', 'floransa'],
      ['leyla', 'Annemin mektubu o hafta geldi. Ferit’in yüzüğü de o hafta. İkisi aynı haftada. Ben mektubu seçtim. Şimdi sıra sende. Ama bu motorda değil. Dönüşte.', 'floransa'],
      [N, 'Leyla başını çeviriyor ve beyazlık iki adanın arasında ağır ağır kayboluyor; bir vapur, ya da bir vapurun hayaleti. Leyla’nın eli senin koluna gidiyor ve orada kalıyor.', 'ufku_izledi'],
      ['leyla', 'Hep bir şeyin peşinde gözlerin. Kadir Baba’nın gözü. Biliyorum. Bir gün de bir şeye yalnızca bakmak için bak. Peşinden değil.', 'ufku_izledi'],
      [N, 'Uzakta bir şehir hattı vapuru geçiyor; güvertesinde öğrenciler, simitler, martılar, sıradan bir sabah. Leyla ona bakıp iç çekiyor: “Bir gün sıradan bir vapura bineceğim ve hiçbir şey olmayacak.”'],
      [N, 'Motor bir kayanın etrafından dönüyor ve önünüzde Kumru Ada beliriyor: bir avuç kaya, yeşil bir tepe ve tepenin üstünde boyası dökülmüş, pencereleri açık ahşap bir köşk. İskele yok.'],
      [N, 'Kıyıda, kayaların arasındaki küçük koyda, kumun üstünde ters çevrilmiş bir kayık duruyor. Motordan atlayıp yanına gidiyorsunuz; tahtası kararmış, boyası çoktan gitmiş, kıçında oyulmuş iki harf var: M ve S. Leyla parmağını harflerin üstünde gezdiriyor.'],
      ['leyla', 'M ve S. Kırk bir yıllık bir kayık. Birileri bunu her yıl ters çevirip yağmurdan korumuş. Bir kayığı bu kadar sevmek için onunla bir yerden kaçmış olmak lazım.'],
      [N, 'Motorcu motoru koya sürüp burnunu kıyıya dayıyor. “Buradan yürüyeceksiniz” diyor, “ben beklerim. Güneş batana kadar.”']],
      next: 'i3' },

    // ---------- Kumru Ada: bahçe ----------
    i3: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kayalık bir patikada kekik ve güneşte ısınmış taş kokuyor. Leyla ayakkabılarını çıkarıp eline alıyor, çünkü bu yolda topuk yürümez; yukarıda köşk bekliyor.'],
      [N, 'Patikanın kenarına küçük, beyaz taşlarla bir yol dizilmiş; biri bu taşları gece karanlıkta yolu bulmak için tek tek yerleştirmiş. Bazıları yeni, bazıları yosun tutmuş; kırk bir yıl boyunca her ay birkaç taş.'],
      [N, 'Köşkün bahçesi bir zamanlar bir bahçeymiş, şimdi kendi kendine bir orman olmuş: portakal ağaçları, aralarında güller, güllerin arasında domates fideleri. Biri bu karmaşayı seviyor ve özenle büyütüyor.'],
      [N, 'İki portakal ağacının arasına bir çamaşır ipi gerilmiş, ipte iki mandal var. Mandallarda, güneşte, yakası kendi kendine kalkık, kar beyazı bir kürk.'],
      [N, 'Kakım; kırk bir yıldır on bir numaralı askıda duran, dün sabah vestiyerden kaybolan kürk. Şimdi bir adada, iki portakal ağacının arasında havalanıyor.'],
      [N, 'Kürkün astarı bir yerinden sökülmüş, dikişin ipliği yeni. Biri bir şeyi astardan çıkarmış.', 'kurk_astin'],
      [N, 'Bahçenin dibinde, bir gül fidanının önüne eğilmiş yaşlı bir kadın var; elinde teneke bir sulama kabı. Saçları bembeyaz, ensesinde sıkı bir topuz ve topuzun içinde iğneyle tutturulmuş kurumuş bir orkide.'],
      [N, 'Kadının ayağında topukları ezilip terlik gibi giyilmiş eski bir çift sahne ayakkabısı var; bir zamanlar simliymiş, şimdi toprak rengi. Yıllardır bahçede bu ayakkabılarla yürüyor.'],
      [N, 'Kadın suluyor ve şarkı söylüyor; alçak sesle, kendine, ne ud var ne sahne. Sesi yaşlı, çatlak, biraz deniz kokan bir ses.'],
      [N, 'Mavi Körfez, ikinci dörtlük; Leyla’nın annesinin hiç bilmediği dörtlük.'],
      [N, 'Leyla’nın elinden ayakkabısı düşüyor ve çimenin üstüne ses çıkarmadan iniyor. Ama kadın duyuyor, ya da hissediyor; şarkıyı yarıda kesip doğruluyor.'],
      [N, 'Kadın dönüyor; yüzü kırışık, ince, güneşte yanmış, gözleri açık renk, bir zamanlar bütün bir salonu susturan gözler. Önce sana, sonra Leyla’ya bakıyor.'],
      [N, 'Sonra Leyla’nın kulaklarına. Sulama kabı elinde eğiliyor ve su ayaklarının dibine akıyor; fark etmiyor.'],
      ['mualla', 'O küpeler...'],
      [N, 'Tek kelime daha söylemiyor, ağzı açık kalıyor. Kırk bir yıl önce bir sahnede kulaklarında duran ışık şimdi bir yabancı kızın kulaklarında, bir bahçenin ortasında.'],
      [N, 'Leyla kıpırdamıyor, sen kıpırdamıyorsun; güllerin arasında bir arı vızıldıyor. Kadın sana dönüyor ve bir şey söylemen gerekiyor; ne söyleyeceksin?']],
      ipucu: 'Kırk bir yıldır kimseyi beklemeyen bir kadının bahçesine girdin. İlk cümlen, onun kapısını sana mı, Leyla’ya mı, yoksa bir şarkıya mı açacağını belirler.',
      choices: [
        { t: '“Mualla Hanım. Kadir Baba’nın selamı var. Kırk bir yıllık bir selam.”', to: 'i3r', set: 'kadir_selami', guven: { kadir: +1 } },
        { t: 'Bir adım geri çekil; Leyla’nın omzuna dokun, onu öne bırak', to: 'i3r', set: 'kupe_one', guven: { leyla: +1 } },
        { t: 'Şarkının kaldığı yerden mırıldan; yanlış sözlerle, ama doğru melodiyle', to: 'i3r', set: 'sarki_baslatti', guven: { leyla: +1, sahin: +1 } }] },

    i3r: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kadir adını duyunca kadının elindeki sulama kabı yere düşüyor; teneke taşa çarpıyor ve ses bütün bahçede yankılanıyor. Kadın elini göğsüne götürüyor.', 'kadir_selami'],
      ['mualla', 'Kadir. Arka masadaki çocuk. Çayını hep soğuk içerdi; beni dinlerken içmeyi unuturdu. Yaşıyor mu? Hâlâ yaşıyor mu?', 'kadir_selami'],
      [N, 'Leyla çıplak ayaklarıyla çimenin üstünde bir adım öne çıkıp kadının önünde duruyor. Elini kaldırıp küpelerden birini çıkarıyor ve avucunda uzatıyor.', 'kupe_one'],
      ['leyla', 'Dedem anneme vermiş. Annem bana. Ben Leyla. Hüsnü Reis’in torunuyum.', 'kupe_one'],
      [N, 'Kadın küpeye değil, Leyla’nın yüzüne dokunuyor; kuru, ince, toprak kokan parmaklarıyla. Bir onarımcının bir eşyaya dokunduğu gibi; nerede kırık, nerede sağlam.', 'kupe_one'],
      [N, 'Mırıldanıyorsun ve sözler yanlış. Kadın bir an kaşlarını çatıyor, sonra dudakları kıpırdıyor ve doğru sözleri söyleyerek seni düzeltiyor; bir dize, bir dize daha, sonra gülmeye başlıyor.', 'sarki_baslatti'],
      ['mualla', 'Yanlış. Hepsi yanlış. Kırk bir yıldır bu şarkıyı kimse yanlış söylemedi bana. Ne güzel. Ne güzel bir yanlış.', 'sarki_baslatti'],
      [N, 'Boş sahnede, gece, bu sözleri bir kere daha yanlış söylemiştin. Leyla o geceyi hatırlıyor; arkanda gülüyor, gözleri ıslak.', 'sarki_soyledi'],
      [N, 'Mualla Hanım bir süre Leyla’nın yüzüne, sonra sana, sonra yeniden Leyla’ya bakıyor. Bir sahneden salona bakar gibi; kimin hangi masada oturduğunu, kimin kimi dinlediğini ölçen bir bakış.'],
      [N, 'Köşkün kapısı açılıyor ve eşikte bir gölge beliriyor: gri hırka, ipinden sallanan gözlük, elinde ipliği hâlâ takılı bir dikiş iğnesi.'],
      [N, 'Saniye Hanım.']],
      next: 'i4' },

    // ---------- Bahçe: Saniye ----------
    i4: { set: 'bahce', on: ['saniye', 'mualla', 'leyla'], lines: [
      [N, 'Saniye Hanım eşikte durup seni, sonra Leyla’yı görüyor ve yüzünde şaşkınlık yok. Kırk bir yıl her şeyi yazan biri, bir gün birinin bu bahçeye geleceğini de yazmış olmalı.'],
      ['saniye', 'Dokuzda gelmedim. Kırk bir yıldır ilk kez. Nejat korkmuştur. Defterimi buldu mu? Buldu. Okudu mu? Okudu. İyi.'],
      [N, 'Saniye Hanım’ın elindeki iğnenin ipliği beyaz; kürkün astarını yeniden dikiyormuş, bir şeyi çıkardıktan sonra yarayı kapatır gibi. Kırk bir yıllık bir kürkü bir kere daha onarmış.'],
      [N, 'Saniye Hanım iğneyi hırkasının yakasına takıp merdivenden iniyor ve Mualla Hanım’ın yanına geliyor. İki yaşlı kadın yan yana: biri kar beyazı topuzlu ve orkideli, öbürü gri ve gözlüklü.'],
      [N, 'Gece yarısı vestiyerde ona kiminle konuştuğunu sormuştun ve ölülerle demişti. Ölü sanılan biri şimdi tam yanında duruyor.', 'telefon_soruldu'],
      [N, 'Kürkü onun omuzlarından alıp on bir numaraya sen asmıştın, astarındaki kâğıt hışırtısını sen duymuştun. Saniye Hanım sana bakıyor ve o geceyi hatırlıyor.', 'kurk_astin'],
      [N, 'Kürkün sahibini sormuştun, “Ağabeyim bir kere omzuna aldı” demişti; kelime ağzından kaçmıştı. Şimdi o kelime bütün ağırlığıyla karşında duruyor.', 'kurk_soruldu'],
      [N, 'Saniye Hanım bir an susup bahçenin dibindeki çamaşır ipine, kürke bakıyor. Rüzgâr kürkün yakasını bir nefes gibi kaldırıp bırakıyor.'],
      ['saniye', 'Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Bunu bilmek istiyordun, değil mi evladım? Kırk bir yıldır kimse sormadı. Kimse sormadığı için kimseye söylemedim.'],
      [N, 'Rüstem bunu vapurun karnında sana söylemişti. Şimdi aynı cümle yaşlı bir kadının ağzından, bir portakal bahçesinde, hiç saklanmadan çıkıyor.', 'rustem_bilgi'],
      ['saniye', 'O gece Mualla Hanım’ı kayıkla ben kaçırdım. Ambarın iskelesinden. Kendi ellerimle kürek çektim. Ağabeyim sabah ona onu başka bir adama satacaktı. Ben de kız kardeşiyim; satılmanın ne olduğunu bilirim.'],
      ['saniye', 'Sonra gazinoya döndüm. Kürkü astım. Ağabeyime “götürdüler” dedim. Kim götürdü diye sordu. Bilmiyorum dedim. Kırk bir yıl bilmiyorum dedim. Her ay bir motorla buraya geldim. Gazinonun haberlerini getirdim. Şekerleri de.'],
      [N, 'Şekerler; kâğıdında mavi dümen. Saniye Hanım her ay yeğeninin vapurlarından şeker toplayıp bir adaya taşımış, çünkü Mualla Hanım çayını şekerli içer.', 'seker_alindi'],
      ['saniye', 'Üç hafta önce Ferit’e barış masasını söyledim. Bir hala yeğenine ne anlatır? Semtin haberini. Bilmiyordum. Bir hafta önce bir adamı geldi; vapurun lambaları için gaz yağı lazım dedi. Mahzenin anahtarını verdim. Bilmiyordum.'],
      [N, 'Saniye Hanım’ın sesi bu cümlede bir kere kırılıp yeniden düzeliyor. Kırk bir yıl bir tezgâhın arkasında durmuş bir ses kolay kırılmaz.'],
      ['saniye', 'Ambar yanınca anladım. Gece telefon ettim. Yeter dedim. O beni dinlemedi. O hiç kimseyi dinlemez; babası gibi. Tahsin de bana bir hafta önce bir zarf bırakmıştı. Kırk yıldır her şeyi saklayan kadın sensin dedi. Sakladım. Kürkün astarına diktim. Sahibine getirdim.'],
      [N, 'Leyla’nın gözleri Saniye Hanım’da. Kırk bir yıl her sabah kendi ailesinin düşmanının gazinosunda çay koyan, düşmanının kurtardığı kadını her ay ziyaret eden bir kadın; Leyla hangi tarafta olduğunu bilmiyor, Saniye Hanım da bilmiyor belki.'],
      [N, 'Mualla Hanım Saniye’nin elini tutuyor ve hiçbir şey söylemiyor. Kırk bir yıldır her ay bu elin bir motordan inip bu bahçeye geldiğini bilen bir tutuş bu.'],
      [N, 'Saniye Hanım gözlüğünü takmış ve seni bu sefer tam görüyor. Kırk bir yıldır kimsenin vermediği bir hüküm bekliyor; ne diyeceksin?']],
      ipucu: 'Bir kadın kırk bir yıl iki ailenin kapısında hem gözcü hem kurtarıcı oldu. Ona söyleyeceğin şey, son üç günde kimin yanında duracağını belirler: senin, yeğeninin ya da yalnızca kendi defterinin.',
      choices: [
        { t: '“Siz o gece bir kadını kurtardınız Saniye Hanım. Bir anahtarı yanlış ele verdiniz. İkisi bir değil.”', to: 'i4r', set: 'saniye_af', guven: { leyla: +1 } },
        { t: '“O anahtarla bir ambar yandı. Bir adam neredeyse öldü. Bunu masada söyleyeceksiniz.”', to: 'i4r', set: 'saniye_suc', guven: { kadir: +1 } },
        { t: '“Şimdi ne istiyorsunuz Saniye Hanım? Kimin yanında duracaksınız?”', to: 'i4r', set: 'saniye_soru', guven: { sahin: +1 } }] },

    i4r: { set: 'bahce', on: ['saniye', 'mualla'], lines: [
      [N, 'Saniye Hanım gözlüğünü çıkarıp silmeden elinde tutuyor. “İkisi bir değil” diyor alçak sesle, “kırk bir yıldır bunu bana biri söylesin istedim; bir genç, bir yabancı. Sen söyledin.”', 'saniye_af'],
      [N, 'Mualla Hanım Saniye’nin elini sıkıyor: “Ben de söyledim, her ay. Dinlemedi; benden dinlemez. Senden dinledi.”', 'saniye_af'],
      [N, 'Saniye Hanım’ın yüzü bir an sertleşiyor, sonra kabul edip başını sallıyor. “Masada” diyor, “kırk bir yıldır tezgâhın arkasında durdum. Bir kere de masanın önünde dururum; ezanda.”', 'saniye_suc'],
      [N, 'Mualla Hanım sana bakıyor; gözlerindeki şey kızgınlık değil, bir şarkıcının salondaki tek doğru notayı duyduğunda yaptığı bakış. “Sert” diyor, “Kadir de sertti. Ama doğruydu.”', 'saniye_suc'],
      [N, 'Saniye Hanım uzun süre düşünüp Mualla Hanım’a bakıyor. “Onun yanında” diyor, “kırk bir yıldır onun yanındaydım, kimse bilmeden. Bundan sonra herkes bilerek.”', 'saniye_soru'],
      ['saniye', 'Yeğenim beni affetmez. Ama ben de babasını affetmedim. Ödeşiriz.', 'saniye_soru'],
      [N, 'Köşkün merdiveninden bir kedi inip Saniye Hanım’ın bacaklarına sürtünüyor. Saniye Hanım eğilip başını okşuyor: “Her ay geldiğimde bu kedi de gelir. Benim kedim değil, ama beni bilir.”'],
      [N, 'Mualla Hanım sulama kabını yerden alıp gül fidanına son bir avuç su döküyor. Sonra doğrulup köşkün kapısını gösteriyor.'],
      ['mualla', 'İçeri gelin. Bir şey göstereceğim. Kırk bir yıldır bir çekmecede duruyor. Saniye dün astardan söküp yanına koydu. İkisi yan yana. Kırk bir yıl sonra.']],
      next: 'i5' },

    // ---------- Köşkün odası ----------
    i5: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Köşkün içi serin; tahta döşeme gıcırdıyor, duvarlarda solmuş kâğıt, köşelerde kitap yığınları var. Kapağı kapalı bir piyanonun üstünde, bir vazoda kuru çiçekler duruyor.'],
      [N, 'Piyanonun üstündeki kül tablasında kül değil, düğmeler var; bir sahne kostümünün sim kaplı, kararmış düğmeleri. Kırk bir yıl önce bir elbiseden sökülüp bir tablada saklanmış.'],
      [N, 'Pencere denize açık ve uzakta, çok uzakta semtin minareleri görünüyor. Buradan bakınca o yokuş, o gazino, o ambar bir kartpostal gibi; küçük ve zararsız.'],
      [N, 'Duvarlardaki fotoğraflarda bir sahne, bir mikrofon, kürklü genç bir kadın, bir iskele, bir kayık var. Köşede de ötekilerden küçük, sararmış bir fotoğraf.'],
      [N, 'Fotoğrafta iskelede iki genç var: gri hırkalı, adamın koluna girmiş, gülen bir kadın ve iri, kara bıyıklı, gülmeyen bir adam. Altında kurşun kalemle yazıyor: “Ağabeyimle, iskelede.”'],
      [N, 'Saniye; kırk bir yıl önce, Kara Cemil’in kolunda. Yüzünde, bu fotoğraftan sonra hiç görmediğin bir gülüş var.'],
      [N, 'Mualla Hanım piyanonun yanındaki çekmeceli dolabı açıp eski, sarı, köşesi mühürlü bir zarf çıkarıyor. Yanında astardan sökülmüş, dikiş delikleri hâlâ belli, daha yeni bir tomar kâğıt var.'],
      [N, 'Mualla Hanım zarfı açmadan önce elini bir kalp atışı ölçer gibi bir süre üstünde tutuyor. Sonra Saniye Hanım’a bakıyor ve Saniye Hanım başını sallıyor; aç, der gibi.'],
      ['mualla', 'Bu tapu. Eski Ambar’ın ve iskelesinin. O gece Hüsnü ile Kadir kazandılar. Cemil’in elinden aldılar. Sonra bana verdiler. Benim adıma yazdılar. Ben istemedim. Hüsnü “bir gün dönersin” dedi. Dönmedim.'],
      [N, 'Tapuyu açıyor: damgalar, imzalar, kırk bir yıllık mürekkep. Sahip hanesinde tek bir isim var: Mualla. Ne Hüsnü, ne Kadir, ne de Mavi Körfez.'],
      [N, 'Eski Ambar kırk bir yıldır bu kadının. Tahsin ile Rüstem iki ailenin imzasını taklit edip sattılar, ama iki ailenin satacak bir şeyi yoktu; satış baştan bir hayaletmiş, hem de pahalı bir hayalet.'],
      [N, 'Tapunun kenarında bir çay bardağının dibinin bıraktığı yuvarlak bir iz var. Kırk bir yıl önce biri bu kâğıdın üstüne çay bardağı koymuş; belki Hüsnü, belki de soğuk çayını unutan genç Kadir.'],
      [N, 'Leyla tapuya, sonra Mualla Hanım’a, sonra sana bakıyor. Bir onarımcının titizliğiyle kâğıda dokunmuyor, yalnızca bakıyor.'],
      ['leyla', 'İki aile yirmi yıl bir binanın kime ait olduğu için konuşmadı. Bina ikisinin de değilmiş. Babam bunu duyunca güler mi, ağlar mı?'],
      ['mualla', 'İkisini de yapar yavrum. Hüsnü de yapardı. Aynı anda.'],
      [N, 'Astardan sökülen kâğıtlar Hüsnü’nün Mualla’ya yazıp hiç göndermediği mektuplar. Bir de Hüsnü’nün vasiyetinin bir sureti: “Ambarın asıl sahibi ortaya çıkarsa, iki anahtar ona teslim edilsin.”'],
      [N, 'Saniye Hanım kapının eşiğinde, gözü fotoğrafta, kırk bir yıl önceki kendine, ağabeyinin kolunda gülen genç kıza bakıyor. Sonra gözlerini çekiyor.'],
      [N, 'Masada tapu, duvarda fotoğraf, çekmecede mektuplar. Mualla Hanım sana bakıyor: “Ne götüreceksin yavrum? Hepsini götüremezsin. Bir motor ancak bu kadar taşır.”']],
      ipucu: 'Bu odadan çıkardığın şey, ezanda masada kimin sesi olacak, onu belirler. Bir kâğıt bir mülkü, bir fotoğraf bir insanı, bir emanet ise bir aileyi konuşturur.',
      choices: [
        { t: 'Tapuyu al, katla, iç cebine koy', to: 'i5r', set: 'tapu_alindi', delil: 'asil_tapu', guven: { sahin: +1 } },
        { t: 'Duvardaki fotoğrafı al: “Masada Saniye Hanım’ı yalnız bırakmayalım.”', to: 'i5r', set: 'foto_alindi', delil: 'saniye_foto', guven: { kadir: +1 } },
        { t: '“Tapuyu Leyla taşısın Mualla Hanım. Hüsnü Reis’in torunu.”', to: 'i5r', set: 'tapu_leylada', delil: 'asil_tapu', guven: { leyla: +1 } }] },

    i5r: { set: 'oda', on: ['mualla', 'saniye', 'leyla'], lines: [
      [N, 'Tapuyu katlıyorsun; kırk bir yıllık kâğıdın kat yerleri bir mendil gibi yumuşamış. Onu iç cebine, sözleşmenin ve cevizlerin yanına koyuyorsun; cebin artık bir arşiv değil, bir mahkeme.', 'tapu_alindi'],
      [N, 'Fotoğrafı duvardan indiriyorsun ve Saniye Hanım bir an kıpırdayıp duruyor. “Onu ben de yıllardır görmedim” diyor, “ağabeyimin güldüğü tek fotoğraf. Aslında gülen benim.”', 'foto_alindi'],
      [N, 'Mualla Hanım fotoğrafın yerinde kalan solmamış dikdörtgene bakıyor. “Saniye’nin yeri” diyor, “boş kalsın. Bir gün buraya başka bir fotoğraf asarız.”', 'foto_alindi'],
      [N, 'Mualla Hanım tapuyu Leyla’ya uzatıyor ve Leyla onu bir kâse su taşır gibi iki eliyle alıyor. Göğsüne, sözleşmeyi taşıdığı yere bastırıyor.', 'tapu_leylada'],
      ['mualla', 'Hüsnü’nün torunu. Hüsnü bana bir gün dönersin dedi. Ben dönmedim. Ama sen geldin. Ödeştik.', 'tapu_leylada'],
      [N, 'Mualla Hanım dolabın çekmecesini kapatıp piyanonun kapağını açıyor. Tuşlara dokunmuyor; yıllardır kimsenin çalmadığı tuşlara yalnızca bakıyor.'],
      [N, 'Sonra sana dönüyor ve gözleri bir şey soruyor. Ama önce Leyla’ya bakıyor; uzun, bir şarkının ilk notasını arar gibi.']],
      next: 'i5b' },

    // ---------- Oda: şarkı ve Ferit ----------
    i5b: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Mualla Hanım dolabı kapatmadan önce bir şey daha çıkarıyor: üstünde kendi genç yüzü olan boş bir plak kabı. Plağın kendisi kırk bir yıldır bir gazinoda, bir pikabın yanında.'],
      ['mualla', 'Yavrum. Annen bu şarkının ilk dörtlüğünü söylermiş. Saniye anlattı. Söyle bana. Annenin söylediği gibi. Ben de gerisini söyleyeyim.'],
      [N, 'Leyla bir an duraksayıp söylemeye başlıyor. Sesi ince, titrek, hiç sahneye çıkmamış bir ses; mutfakta, babası görmesin diye dans eden bir annenin sesi.'],
      [N, 'İlk dörtlük bitince Mualla Hanım devralıyor; ikinci dörtlük, üçüncü. Sesi yaşlı, ama bir yerinden genç bir şey çıkıyor; kırk bir yıl önceki sahneden, bir avizenin altından.'],
      [N, 'Saniye Hanım kapının eşiğinde gözlüğünü çıkarmış duruyor ve dudakları kıpırdıyor; bütün sözleri ezbere biliyor. Kırk bir yıl her ay bu köşke gelip bu şarkıyı dinlemiş.'],
      [N, 'Son dize, plakta Mualla Hanım’ın sesinin kırıldığı dize. Bu sefer kırılmıyor, bitiyor; sonra bir süre kimse bir şey söylemiyor ve odada yalnızca deniz kalıyor.'],
      [N, 'Boş sahnede Leyla, plağın son dizesinde Mualla Hanım’ın ağladığını duymuştu. Şimdi aynı dizenin kırılmadan bittiğini duyuyor ve gözleri sana dönüyor.', 'dans'],
      ['mualla', 'O gece bu dizede ağladım. Kayığa binmeden önce. Cemil salonun dibindeydi. Oğlu da yanındaydı; dört yaşında bir çocuk. Babasının elini tutuyordu. Bana bakıyordu.'],
      ['mualla', 'Ferit. O çocuk Ferit. Kırk bir yıl önce bana bakan çocuk, şimdi benim ambarımı yakan adam. Saniye anlattı. Ona kızmayın demeyeceğim. Kızın. Ama bilin ki o, babasının gözyaşıyla büyüdü.'],
      [N, 'Saniye Hanım eşikte başını eğiyor. Yeğenini ne savunuyor ne suçluyor; yalnızca başını eğiyor.'],
      ['mualla', 'Ezanda o masada o çocukla karşılaşacaksın yavrum. Ona ne yapacaksın?']],
      ipucu: 'Bir adamın kötülüğü bir çocukluğun içinden çıkmış olabilir. Bunu bilmek ona merhamet, ona hesap ya da ona bir tuzak olarak dönebilir. Hangisini seçtiğin, ezanda sesinin tonunu belirler.',
      choices: [
        { t: '“Önce hesap soracağım. Sonra, kalırsa, merhamet.”', to: 'i5c', set: 'ferite_hesap', guven: { kadir: +1 } },
        { t: '“Babasının kaybettiği şeyi ona geri veremem. Ama bir masada onu yalnız bırakmam.”', to: 'i5c', set: 'ferite_merhamet', guven: { leyla: +1 } },
        { t: '“Onu kendi masasına oturtacağım. Kendi kurduğu oyunla.”', to: 'i5c', set: 'ferite_tuzak', guven: { sahin: +1 } }] },

    i5c: { set: 'oda', on: ['mualla', 'leyla'], lines: [
      [N, 'Mualla Hanım başını sallıyor. “Kadir de öyle derdi” diyor, “önce hesap. Sonra hiçbir zaman merhamet kalmazdı. Senin kalsın.”', 'ferite_hesap'],
      [N, 'Mualla Hanım sana uzun uzun bakıp Leyla’ya dönüyor. “Bunu tut” diyor, “bunu bir masada söyleyen adam az bulunur. Hüsnü söylerdi; bir tek o.”', 'ferite_merhamet'],
      [N, 'Leyla kızarıyor ve bir şey diyecekken vazgeçiyor. Ama elini piyanonun kapağının üstüne, senin elinin yanına koyuyor.', 'ferite_merhamet'],
      [N, 'Mualla Hanım kırk bir yıl önceki bir gecenin gülümsemesiyle gülümsüyor. “Kendi oyunu” diyor, “Cemil de kendi destesiyle oynadı ve kendi destesiyle kaybetti. Oğlu da babasının oğlu.”', 'ferite_tuzak'],
      [N, 'Piyanonun kapağı kapanıyor; dışarıda güneş bir karış alçalmış. Saniye Hanım eşikten çekiliyor, Mualla Hanım ise başka bir şey sormak ister gibi sana dönüyor; Leyla bunu anlayıp bahçeye çıkıyor.']],
      next: 'i6' },

    // ---------- Oda: Kadir'i sorar ----------
    i6: { set: 'oda', on: ['mualla'], lines: [
      ['mualla', 'Şimdi bana onu anlat. Kadir’i. Saçları kaldı mı? Ayakkabısını hâlâ ters mi bağlıyor?'],
      [N, 'Ayakkabı. Vapurda Ferit’e Kadir Baba’nın ayakkabılarını ters bağladığını sen söylemiştin; demek kırk bir yıl önce de öyleymiş. Bazı adamlar dünyayı değiştirir, ama bağcıklarını değiştirmez.', 'ayakkabi_dedi'],
      [N, 'Kadir Baba’yı anlatıyorsun: cevizlerini, kapıya dönük oturmasını, K harfinin içine koyduğu noktayı. Mualla Hanım her ayrıntıda başını sallıyor, bir şarkının bildik bir dizesini dinler gibi.'],
      [N, 'Her ayrıntıdan sonra küçük bir soru soruyor: hâlâ şekersiz mi içiyor çayını, hâlâ arka masada mı oturuyor, hâlâ şarkı dinlerken gözlerini kapatıyor mu? Hepsine evet diyorsun; sonuncusundan emin değilsin, ama yine de evet diyorsun.'],
      ['mualla', 'O gece bana gel demedi. Ben gitmeden önce. Hüsnü kayığın yanına kadar geldi, sarıldı. Kadir gelmedi. Merdivenin başında durdu. Ben ona dönmedim. Dönseydim kalırdım.'],
      ['mualla', 'Kalsaydım Cemil onu öldürürdü. Ya da o Cemil’i. Bir hamal ile bir kabadayı. Ben bir şarkıcıydım. Şarkıcılar gider. Şarkılar kalır.'],
      [N, 'Mualla Hanım ellerine bakıyor; yaşlı, lekeli, tırnakları toprak dolu. “Bu ellerle bir mikrofon tutardım” diyor, “şimdi domates bağlıyorum. İkisi de bir şeyi ayakta tutmak.”'],
      [N, 'Mualla Hanım piyanonun kapağını kapatıp bir süre denize bakıyor. Pencerenin ışığında yüzü genç; kırk bir yıl önceki sahne ışığı gibi.'],
      [N, 'Vapurda kadehini Mualla Hanım’a, o masada kaybetmeyen tek kişiye kaldırmıştın. Şimdi karşında; gerçekten kaybetmemiş mi, bilmiyorsun.', 'muallaya_kadeh'],
      [N, 'Kadir Baba’ya iskelede Mualla’nın nereye gittiğini sormuştun. Cevabı bu oda; kırk bir yıl sonra.', 'kadire_soru'],
      [N, 'Kadir Baba motora binemedi; iskelenin başında durdu, sonra yokuşta, çeşmenin başında bekledi. Tıpkı kırk bir yıl önce merdivenin başında beklediği gibi.', 'adaya_kadir'],
      [N, 'Cebindeki iki ceviz, Kadir Baba’nın iki cevizi, avucunda ısınıyor. Mualla Hanım sana bakıyor; Kadir Baba’dan ona ne götüreceksin, ya da ondan Kadir Baba’ya?']],
      ipucu: 'Kırk bir yıl sonra iki insan arasında bir köprü olabilirsin; ama köprü üç türlü kurulur. Bir davet, bir hatıra ya da bir sır. Hangisini kurduğun, ezanda bu kadının nerede olacağını belirler.',
      choices: [
        { t: '“Masaya gelin Mualla Hanım. Ezanda. Ambar sizin. Söz de sizin.”', to: 'i6r', set: 'masaya_davet', guven: { sahin: +1 } },
        { t: 'Cevizlerden birini avucuna bırak: “Bu onun. Öbürü ona dönecek.”', to: 'i6r', set: 'ceviz_verdi', guven: { kadir: +1 } },
        { t: '“Burada olduğunuzu kimse bilmeyecek. Kadir Baba bile. Söz.”', to: 'i6r', set: 'mualla_sakla', guven: { leyla: +1 } }] },

    i6r: { set: 'oda', on: ['mualla'], lines: [
      [N, 'Mualla Hanım bir süre susuyor, sonra genç, sahneden kalma bir gülüşle gülüyor. “Masa” diyor, “kırk bir yıldır bir masaya oturmadım, bir sahneye çıkmadım. Seksen yaşında bir kadın bir gazinoya mı döner?”', 'masaya_davet'],
      ['mualla', 'Düşüneceğim. Saniye bilir; ben düşünürsem gelirim. Düşünmezsem hiç gelmem.', 'masaya_davet'],
      [N, 'Cevizi avucuna bırakıyorsun. Mualla Hanım ona uzun süre bakıp avucunu kapatıyor, sonra kulağına götürüp içinde bir şey var mı diye sallıyor; bir şey yok ve gülüyor.', 'ceviz_verdi'],
      ['mualla', 'Bunu iskelede de çevirirdi. İki tane. Biri bende şimdi. Biri onda olsun. Bir gün yan yana gelirse bir ses çıkarırlar.', 'ceviz_verdi'],
      [N, 'Mualla Hanım başını sallıyor. “Söz” diyor, “söz iyi şey. Hüsnü de söz vermişti, Kadir de; ikisi de tuttu. Biri öldü, biri yaşlandı. Söz tutmak insanı bazen yalnız bırakır yavrum.”', 'mualla_sakla'],
      [N, 'Mualla Hanım kalkıp pencereye gidiyor ve uzaktaki semte bakarak bir şey mırıldanıyor; bir şarkı değil, bir isim. Kadir mi, Hüsnü mü, Cemil mi, duyamıyorsun; belki üçü birden.'],
      [N, 'Dışarıdan, bahçede, portakal ağaçlarının arasından Leyla’nın sesi geliyor; Saniye Hanım’a mı, kendine mi bir şey söylüyor. Güneş batıya doğru kaymış.'],
      ['mualla', 'Git. O kızın yanına git. Kırk bir yıl önce biri beni bir merdivenin başında bıraktı. Sen kimseyi bir bahçenin ortasında bırakma.']],
      next: 'i7' },

    // ---------- Bahçe, gün batımı ----------
    i7: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Gün batıyor ve bahçenin bütün renkleri bir saatliğine altına dönüyor. Portakallar yanıyor gibi, ipteki kürk güneşin son ışığında pembe.'],
      [N, 'Köşkün içinden piyano sesi geliyor; biri tek parmakla, yavaş ve tereddütlü bir melodi çalıyor, tuşları ilk kez yokluyormuş gibi. Mualla Hanım kırk bir yıldır kapalı duran kapağı açmış.'],
      [N, 'Leyla iki portakal ağacının arasında, kürkün yanında durup yakasına dokunuyor. Yumuşak; kırk bir yıl.'],
      [N, 'Motorcu aşağıda, koyda bekliyor ve kendine söylediği bir şarkının sesi yukarı geliyor. Güneş batana kadar demişti ve güneş batıyor.'],
      ['leyla', 'Bir kadın kırk bir yıl bir adada yaşadı. Bir başkası her ay ona şeker getirdi. Bir adam bir merdivenin başında durdu. Kimse kimseye gel demedi.'],
      ['leyla', 'Bunu onarmak isterdim. Ama bazı şeyler onarılmaz. Yalnızca görünür bırakılır. Kırığıyla.'],
      [N, 'Kürkün yanında, ipte lacivert, kenarı işlemeli küçük bir mendil asılı. Leyla ona bakıyor; babasının cebinde taşıdığı mendilin eşi, Hüsnü Reis’in mendillerinden biri, kırk bir yıldır bir adada.'],
      [N, 'Leyla dönüp sana bakıyor; güneş arkasında, yüzü gölgede, saçlarının kenarı ışıkta. Kulaklarında Mualla Hanım’ın küpeleri.'],
      [N, 'Motorda sana kendini anlatmanı istemişti ve anlatmıştın. Şimdi bakışında o sandık, o fırçalar, o donmuş eller var.', 'gecmis_anlatti'],
      [N, 'Motorda Floransa’yı ona anlattırmıştın ve “Şimdi sıra sende, dönüşte” demişti. Güneş batıyor ve dönüş yaklaşıyor.', 'floransa'],
      [N, 'İskelede elini tutmuştun, motor sallanınca sana tutunmuştu. Şimdi bahçenin ortasında hiçbir şey sallanmıyor, ama Leyla elini yine uzatıyor.', 'leyla_el'],
      [N, 'Boş sahnede ayağına iki kere basmıştın. Leyla şimdi bir adım yaklaşıp ayakkabısız ayağını bilerek senin ayakkabının ucuna koyuyor; rövanş, en tatlı hâliyle.', 'dans'],
      ['leyla', 'Mualla Hanım sana bir şey söyledi, değil mi? Yüzünden belli. Ne dedi?'],
      [N, 'Aranızda bir adım var. Kırk bir yıl önce bir merdivenin başında bir adım atılmamıştı; ne yapacaksın?']],
      ipucu: 'Bir bahçede, gün batarken, bir adım. Atılırsa bir şey başlar; atılmazsa bir şey beklemeye alınır. Hangisi doğru, yalnızca ezan bilecek.',
      choices: [
        { t: 'Adımı at. Onu öp; kısa, sessiz, güneş batarken', to: 'i7r', set: 'opucuk', guven: { leyla: +2 }, if: 'leyla>=3' },
        { t: 'Elini tut, yanına geç; ikiniz de denize bakın, gün bitene kadar', to: 'i7r', set: 'el_ele', guven: { leyla: +1 } },
        { t: '“Masadan sonra Leyla. Ezandan sonra. Söz.”', to: 'i7r', set: 'geri_cekil', guven: { kadir: +1 } }] },

    i7r: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Adımı atıyorsun. Leyla kıpırdamıyor, sonra başını kaldırıyor; kısa, sessiz, bir kapının aralanması kadar. Güneş tam o an denize değiyor.', 'opucuk'],
      [N, 'Leyla geri çekildiğinde gülmüyor, ciddi. “Kırk bir yıl” diyor, “biri bir adım atmadı diye. Ben beklemeyeceğim.” Sonra gülüyor, sonra yine ciddileşiyor.', 'opucuk'],
      [N, 'Elini tutup yanına geçiyorsun ve güneş denize iniyor. Hiçbiriniz konuşmuyor, gerek de yok; bir şey başlıyor, adı konmadan.', 'el_ele'],
      ['leyla', 'Bu da bir cevap. Ezandan sonra soracağım soruya şimdiden bir cevap. Ama ezandan sonra yine soracağım.', 'el_ele'],
      [N, 'Leyla bir an sana bakıp başını sallıyor. “Ezandan sonra” diyor, “söz bir sözdür. Ama ben tutarım seni sözüne.” Elini kürkün yakasından çekiyor.', 'geri_cekil'],
      [N, 'Leyla’nın yüzünde bir şey hem kırılıyor hem güçleniyor. Mualla Hanım’ın merdivendeki adamı gibi değilsin, çünkü adımı ertelemek, hiç atmamakla aynı şey değil; Leyla bunu biliyor mu?', 'geri_cekil'],
      [N, 'Bahçede bir portakal dalından düşüp çimenin üstünde yuvarlanıyor ve ayaklarınızın dibinde duruyor. Leyla eğilip alıyor, kokluyor ve paltosunun cebine koyuyor: “Hatıra. Bir adadan bir portakal.”'],
      [N, 'Aşağıdan motorcu sesleniyor; güneş battı. Köşkün kapısında elinde küçük bir bavulla Saniye Hanım duruyor, Mualla Hanım da arkasında, kapının pervazına yaslanmış.']],
      next: 'i8' },

    // ---------- Motor, dönüş ----------
    i8: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Koydan ayrılırken motorcu feneri yakıyor ve ışık kayıktaki iki harfi bir an yakalayıp bırakıyor: M ve S. Saniye Hanım dönüp bakmıyor ama biliyor; kırk bir yıl önce o kayığın küreklerini kendi elleri çekmişti.'],
      [N, 'Motor karanlık denizde ilerliyor. Adanın köşkünde yalnızca bir pencere, Mualla Hanım’ın penceresi yanıyor; küçülüyor, küçülüyor, sonra ufukta bir yıldız gibi duruyor.'],
      [N, 'Saniye Hanım motorun ortasında, bavulunu dizlerine almış oturuyor. Kürk bavulun içinde değil, adada, sahibinin yanında kaldı; Saniye Hanım’ın omuzları kırk bir yıldır ilk kez kürksüz bir hafiflikte.'],
      [N, 'Leyla yanında; tapu paltosunun içinde, göğsünün üstünde.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde, kalbinin üstünde; kırk bir yıllık, bir mendil kadar yumuşak bir kâğıt.', 'tapu_alindi'],
      [N, 'Fotoğraf bir mendile sarılı, Leyla’nın çantasında. Saniye Hanım arada bir, bakmamaya çalışarak çantaya bakıyor.', 'foto_alindi'],
      [N, 'Saniye Hanım’ın elleri bavulun sapında, parmakları sapı bir bırakıp bir sıkıyor. Kırk bir yıl bir tezgâhın kenarını tutmuş eller; şimdi tutacak bir tezgâh yok.'],
      ['saniye', 'Yarın sabah dokuzda vestiyerimi açacağım. Kırk bir yıldır nasılsa öyle. Sonra ne olacak, bilmiyorum. Ferit beni arayacak. Açmazsam gelir. Gelirse...'],
      [N, 'Motorcu dümende ıslıkla Mavi Körfez’i çalıyor; bahçeden bir kere duymuş, aklında kalmış olmalı. Saniye Hanım ıslığı duyunca gülümsüyor, sonra yüzünü denize çeviriyor.'],
      [N, 'Saniye Hanım cümlesini bitirmiyor ve motorun gürültüsü bir süre her şeyi örtüyor. Sonra sana dönüyor.'],
      ['saniye', 'Evladım. Masada ne yapmamı istiyorsun? Söyle. Kırk bir yıl başkalarının yerine yazdım. Bir kere de başkası benim yerime düşünsün.'],
      [N, 'Ferit’e vapurda “dört gün düşüneyim” demiştin ve Ferit bekliyor; hem bir halanın hem de bir sağ kolun cevabını.', 'ferit_blof'],
      [N, 'Maça kızı Ferit’in cebinde ve Saniye Hanım bunu bilmiyor. Bilse ne derdi; ağabeyinin kâğıdı yeğeninin cebinde.', 'karti_verdi'],
      [N, 'Semtin ışıkları yaklaşıyor; minareler, yokuş, gazinonun yarım tabelası. Saniye Hanım cevabını bekliyor; ne diyeceksin?']],
      ipucu: 'Saniye Hanım’ı üç yere koyabilirsin: masanın önüne, bir adanın güvenine ya da yeğeninin telefonunun ucuna. Her biri ezanda başka bir sesin çıkmasına yol açar.',
      choices: [
        { t: '“Ezanda masanın önünde durun. Anahtarı kime verdiğinizi herkesin önünde söyleyin.”', to: 'i8r', set: 'saniye_tanik', guven: { sahin: +1 } },
        { t: '“Motorcuya söyleyin, sizi geri götürsün. Adada kalın. Bu masa sizin yükünüz değil.”', to: 'i8r', set: 'saniye_kaldi', guven: { leyla: +1 } },
        { t: '“Ferit’i arayın. Ona bir şey bulduğunuzu söyleyin. Gelsin. Ben de orada olacağım.”', to: 'i8r', set: 'saniye_tuzak', guven: { kadir: +1 } }] },

    i8r: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Saniye Hanım başını bir kere sallıyor. “Masanın önünde” diyor, “kırk bir yıl tezgâhın arkasında; bir kere de önünde.” Bavulunu daha sıkı tutuyor.', 'saniye_tanik'],
      [N, 'Saniye Hanım bir an şaşırıyor, sonra gözleri doluyor. “Geri mi?” diyor, “kırk bir yıldır hep geri döndüm. Bir kere de kalayım mı diyorsun?” Motorcuya dönüp bir şey söylüyor ve motor yavaşlıyor.', 'saniye_kaldi'],
      [N, 'Motorcu motoru çeviriyor; Saniye Hanım’ı adaya geri götürecek, sonra sizi alacak, bir saat gecikeceksiniz. Leyla bir şey demiyor, ama elini Saniye Hanım’ın eline koyuyor.', 'saniye_kaldi'],
      [N, 'Saniye Hanım bir süre sana bakıp çantasından eski, küçük bir telefon defteri çıkarıyor; kırk bir yıldır tek bir numarayı aramak için tuttuğu defter. “Yarın” diyor, “yarın sabah dokuzda ararım. Vestiyerden.”', 'saniye_tuzak'],
      ['saniye', 'Ama bil ki o da bilir benim yalan söylemediğimi. Kırk bir yıl söylemedim. Bir kere söylersem, sesimden anlar. Belki anlamaz. Belki anlamak istemez.', 'saniye_tuzak'],
      [N, 'Leyla başını omzuna yaslıyor; yorgunluktan mı, başka bir şeyden mi, sormuyorsun. Motorun her sarsıntısında başı biraz kayıyor, sonra yeniden yerini buluyor.'],
      [N, 'Motor iskeleye yaklaşıyor, ama semtin iskelesinde fenerler, arabalar ve bir kalabalık var. Yüz adım ötede, yanmış ambarın iskelesinde ise ışıkları yanık beyaz bir vapur.']],
      next: 'i9' },

    // ---------- İskele: bölüm sonu ----------
    i9: { set: 'iskele', mood: 'gece', on: ['ferit', 'tahsin', 'leyla', 'nejat'], son: true, lines: [
      [N, 'Beyaz Körfez yanmış ambarın iskelesine bağlanmış, bütün ışıkları yanık, pruvasında altın yaldız. Güvertesinde iki adam duruyor.'],
      [N, 'Biri krem rengi takımıyla, elinde bir kâğıt kayıkla gülümseyen Ferit.'],
      [N, 'Öbürü onun yanında; gözlüğü fenerlerin ışığında iki beyaz daire, yeleğinin zinciri boş. Tahsin.'],
      [N, 'Tahsin vapurun güvertesinde, Ferit’in yanında, ellerini önünde birleştirmiş duruyor; bir kâtip gibi, bir rehine gibi. Hangisi olduğu bu mesafeden anlaşılmıyor.'],
      [N, 'Motorcu motoru durduruyor ve bir süre kimse inmiyor. Motor iskelenin dibinde sallanıyor ve her sallanışta iskelenin eski lastiklerine sürtünüp inliyor.'],
      [N, 'Semtin iskelesinde Kadir Baba’nın adamları, Şahin Reis’in adamları, meraklı balıkçılar ve Nejat var. Nejat’ın elindeki resmî kâğıt titriyor.'],
      ['nejat', 'Evladım! Gazino... Gazinonun rehnini paraya çevirmiş. Bugün öğleden sonra. İcra memuru geldi. Kapıya mühür vurdular. Sonra Ferit Bey geldi, mührü kendi eliyle söktü. Gazino onun artık.'],
      [N, 'Ferit güvertede ellerini açıyor ve kibar, sakin, sabırlı sesi iskeleden iskeleye taşınıyor.'],
      ['ferit', 'Barış masası iki gün sonra kurulacak, öyle değil mi? Yakamoz’da. Ezanda. Güzel. Ev sahibi olarak ben de masada olacağım. Bir sandalye de babama. Kırk bir yıl sonra o masa yine kendi sahibinde.'],
      ['ferit', 'Tahsin Bey bana bir şey getirdi bugün. Bir kâtibin sakladığı suret. Kâtipler her şeyin suretini saklar. Ama suretler bazen yanlış ele gider. Değil mi Tahsin Bey?'],
      [N, 'Tahsin başını eğiyor ve cevap vermiyor. Gözlüğünü ne çıkarıyor ne siliyor; ellerini birleştirmiş, öylece duruyor.'],
      [N, 'Tapu Leyla’nın paltosunun içinde; göğsüne bastırıyor ve parmakları kâğıdın kenarını buluyor. Ferit’in bilmediği bir kâğıt; henüz.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde. Ferit’in sureti ne olursa olsun, bu kâğıt ondan kırk bir yaş büyük ve Ferit bunu bilmiyor; henüz.', 'tapu_alindi'],
      [N, 'Kadir Baba kalabalığın içinde, şapkası başında, elleri paltosunun ceplerinde. Motordan inen seni ve yanındaki Leyla’yı görüyor ve bir şey sormuyor; gözleri yalnızca bir şeyi soruyor: buldun mu?'],
      [N, 'Şahin Reis kalabalığın öbür ucunda; önce kızına, sonra vapurdaki kardeşine bakıyor. Yüzü kıpırdamıyor, yalnızca yüzüğünü bir kere, çok yavaş çeviriyor.'],
      [N, 'Leyla’nın eli elini buluyor ve sıkıyor. Tek kelime söylüyor: “Amcam.”'],
      [N, 'Rüzgâr iskeleden iskeleye yanmış katran, deniz ve vapurun mutfağından yeni pişmiş bir şeyin kokusunu taşıyor. Ferit’in vapurunda bu gece de bir sofra kurulmuş; kimin için?'],
      [N, 'Ferit gülümseyip kâğıttan kayığı suya bırakıyor ve kayık fenerlerin ışığında yavaşça sana doğru yüzüyor. Tahsin neden o vapurda, ve bir kâtibin sureti iki gün sonra masada kimin elinde olacak?']],
      gelecek: 'Gelecek bölümde, finalden önce: Tahsin’in sureti, Saniye’nin vestiyeri, Rüstem’in son teklifi. İki reis yirmi yıl sonra ilk kez aynı sofrada yemek yiyor ve Ferit gazinonun kapısına kendi kilidini takıyor. Ezana bir gün kaldı.' }
  }
};
