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
      [N, 'Bugün Kumru Ada’ya gidiyorsun. Mualla Hanım’ın yanık mektubu orayı gösteriyor. Saniye Hanım da kürkü alıp kayboldu; defterine “sahibine götürüldü” yazmış.'],
      [N, 'Herkes kırk bir yıldır Mualla Hanım’ı ölü sanıyor. Sen o kadar emin değilsin.'],
      [N, 'Saat ona çeyrek var. Semtin iskelesinde balıkçılar ağ topluyor, çay ocağından demlik sesi geliyor. Beyaz Körfez dün geceden beri denizde yok.'],
      [N, 'İskelenin dibinde mavi boyası dökülmüş küçük bir motor. Dümende on beş yaşında bir çocuk, şapkasında mavi bir dümen. Yusuf’un oğlu.', 'yusuf_cocuk'],
      [N, 'İskelenin dibinde küçük bir motor, dümende Yusuf’un kendisi, topal bacağını küpeşteye uzatmış. “Kadir Baba’nın sözü söz” diyor. “Ben de bir söz vereyim: götürür, getiririm.”', 'yusuf_soz'],
      [N, 'Motorun dümeninde yaşlı bir balıkçı, ağzında sönük sigara. Kumru deyince kaşları kalkıyor: “Oraya kimse gitmez. Ama paranı alırım, götürürüm.” Ticaret korkudan hep bir adım önde, valla.', '!yusuf_soz'],
      [N, 'Kadir Baba yokuştan yalnız iniyor. Elleri boş. İskelenin başında motora bakıyor, bir adım atıyor, duruyor.', 'adaya_kadir'],
      ['kadir', 'Gelemem {evlat}. Gece karar verdim, sabah bozdum. Kırk bir yıl sonra kapısını çalamam. Bu ellerle değil. Sen çal. Benim yerime değil, kendi yerine.', 'adaya_kadir'],
      [N, 'Dönüp yokuşa yürüyor, arkasına bakmıyor. Ama çeşmenin başında durup oradan izliyor.', 'adaya_kadir'],
      [N, 'Çay ocağındaki ihtiyar motorun kenarına bir bardak çay bırakıyor, para almıyor. “Adaya gidene çay benden. Eskiden adet böyleydi. Dönüp dönmeyeceğin belli olmazdı.”'],
      [N, 'Saat ona beş var, Leyla yok. Saat on, yine yok. Motorcu ipi çözmeye başlıyor.'],
      [N, 'Sonra koşan topuk sesleri. Leyla, paltosu açık, saçı dağınık, nefes nefese. Elinde koşarken çıkan ayakkabısının teki.'],
      ['leyla', 'İlk ben dedin. İlk ben bilmek istiyorum. Bir adaya gidiyorsan, ilk ben bileyim.', 'leyla_ozur'],
      ['leyla', 'Babama söyledim. Gece. Saniye Hanım’ı, telefonu, hepsini. Babam bir şey demedi. Sabah kapımın önüne bir motor bileti koymuş. Kumru. Nereden bildi, bilmiyorum.', 'leyla_saniye'],
      ['leyla', 'Gelmeyecektim. Dün akşam kapıyı iki kere kilitledim. Bu sabah iki kere açtım. Bir kere daha kilitlemeye vaktim olmadı.', 'leyla_ters'],
      [N, 'Kadir Baba’ya yalnız gideceğim demiştin, Leyla’yı çağırmadın. Ama Leyla burada. Bu semtte sır ancak yokuşu inene kadar sır kalır.', 'adaya_yalniz'],
      [N, 'Leyla motorun kenarında. İnecek mi, binecek mi, belli değil. Ne yapıyorsun?']],
      ipucu: 'Kapı kapatan biri ertesi sabah gelirse, ilk cümle çok şey taşır. Ona bir sır vermek, ona zaman vermek ya da ona elini vermek: her biri motorun içinde başka bir yolculuğa dönüşür.',
      choices: [
        { t: 'Cebinden yanık mektubu çıkar, arka yüzünü göster: “Kumru. Bunu kimseye göstermedim. İlk sen.”', to: 'i1r', set: 'leyla_ilk', guven: { leyla: +1 } },
        { t: 'Bir şey deme; motora bin, yanındaki yeri boş bırak', to: 'i1r', set: 'leyla_bekle', guven: { sahin: +1 } },
        { t: 'Elini uzat: “Ayakkabın. Ver, ben tutarım. Sen bin.”', to: 'i1r', set: 'leyla_el', guven: { leyla: +1 } }] },

    i1r: { set: 'iskele', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla mektubu alıp arkasındaki silik kelimeye bakıyor. “İlk ben” diyor, gözü bir an kapanıyor. Mektubu geri verip motora biniyor, hemen yanına oturuyor.', 'leyla_ilk'],
      [N, 'Yanındaki yeri boş bırakıyorsun. Leyla biniyor ama o yere değil, karşına oturuyor. Gözü sende.', 'leyla_bekle'],
      [N, 'Leyla ayakkabıyı sana verip eli elinde motora iniyor. Motor sallanıyor, sana tutunuyor. Motor durulduktan sonra da bırakmıyor.', 'leyla_el'],
      [N, 'Motor ayrılıyor. Yokuşun ortasında, çeşmenin başında küçük siyah bir nokta: Kadir Baba. El sallamıyor ama oradan da ayrılmıyor.', 'adaya_kadir'],
      [N, 'Semt arkada küçülüyor. Önünüzde açık deniz ve uzakta bir avuç gri kaya: adalar.']],
      next: 'i2' },

    // ---------- Denizde ----------
    i2: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Motor dalgalarda zıplıyor, yüzünüze tuzlu serpinti vuruyor. Leyla silmiyor, ufka bakıyor.'],
      [N, 'Su burada yeşil, dipteki taşlar görünüyor. Leyla parmaklarını suya değdiriyor, soğuktan çekiyor, inatla yine değdiriyor.'],
      [N, 'Bir martı küpeşteye konuyor, bir şey alamayacağını anlayınca küsüp havalanıyor. Leyla bu sabah ilk kez gülüyor.'],
      [N, 'Cebinden Cevdet’in leblebilerini çıkarıp martıya atıyorsun. Leyla kahkahayı tutamıyor. Cevdet duysa ihanet sayardı.', 'cevdet_dost'],
      ['leyla', 'Annem Avrupa’ya gitmeme hiç razı olmadı. Babam razıydı. Git dedi, uzak dur. Neyden uzak durayım diye sormadım. Şimdi anlıyorum. Bu yokuştan. Bu masadan. Bu ambardan.'],
      ['leyla', 'Annem öldüğünde dönmedim. Cenazeye bile. Babam yazdı: gelme, dedi. Gelmedim. Üç ay önce annemin sandığını açtılar. Babaannemin çeyiz sandığı. İçinde bir ipek, bal rengi. Bir de bir mektup.'],
      [N, 'Leyla tespihin ipeğini anlatıyor; babaannesinin ipeği, üç ay önce bir sandıktan çıkan.'],
      ['leyla', 'Mektupta annem diyordu ki: Leyla, bu ailenin her şeyi kırık. Ama kırık bir şeyi ancak bir onarımcı onarır. Dön. Ben de döndüm.'],
      [N, 'Anlatırken ellerine bakıyor. İnce, uzun parmaklar, tırnak diplerinde kalıcı bir leke. Onarımcı elleri.'],
      [N, 'Dün ambarda o ellerin üstünden lambayı tutmuştun. Leyla ellerine baktığını görüyor, saklamıyor.', 'lambayi_gosterdi'],
      [N, 'Kovadaki iki balıktan biri hâlâ çırpınıyor. Leyla kovayı eğip balığı denize bırakıyor. Motorcu öğle yemeğine omuz silkiyor.'],
      ['leyla', 'Şimdi sen. Sen hiç anlatmıyorsun. Ayakkabı boyacısı. Okuma bilen. Kadir Baba’nın gözü. Bunlar seni anlatanlar. Sen kendini hiç anlatmıyorsun.'],
      [N, 'Uzakta iki adanın arasında beyaz bir şey parlıyor. Vapur mu, yelken mi, köpük mü? Leyla görmüyor, sana bakıyor.']],
      ipucu: 'Bir kadın sana kendini anlatmanı istiyor; tam da ufukta bir şey parlarken. Kendini anlatmak, ona soru sormak ya da ufka bakmak: her biri seni başka biri olarak gösterir.',
      choices: [
        { t: 'Anlat: iskeledeki sandığı, annesiz babasız geceleri, okumayı nasıl öğrendiğini', to: 'i2r', set: 'gecmis_anlatti', guven: { leyla: +1 } },
        { t: '“Önce sen. Floransa’yı. Ferit’i. Hepsini. Sonra ben.”', to: 'i2r', set: 'floransa', guven: { sahin: +1 } },
        { t: 'Ufku göster: “Bir dakika. Şu beyazlık. Görüyor musun?”', to: 'i2r', set: 'ufku_izledi', guven: { kadir: +1 } }] },

    i2r: { set: 'vapur_guverte', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Anlatıyorsun: iskelenin dibindeki tahta sandığı, fırçaları, kışın donan ellerini. Yolcuların bıraktığı gazetelerden harfleri tek tek söktüğünü. Annenin yüzünü hatırlamadığını.', 'gecmis_anlatti'],
      [N, 'Leyla sözünü hiç kesmiyor. Sonra yanağındaki tuzu siliyor: “Sandık. Ben de sandıktan çıktım sayılır; bir çeyiz sandığından.”', 'gecmis_anlatti'],
      [N, 'Leyla omuz silkiyor. “Peki. Floransa. Bir atölye. Bir adam her hafta bir şey kırıp getirdi. Bir gün bir yüzük getirdi; kırık değildi. Almadım. Ertesi gün dönüş biletimi aldım.”', 'floransa'],
      ['leyla', 'Annemin mektubu o hafta geldi. Ferit’in yüzüğü de o hafta. İkisi aynı haftada. Ben mektubu seçtim. Şimdi sıra sende. Ama bu motorda değil. Dönüşte.', 'floransa'],
      [N, 'Leyla başını çeviriyor. Beyazlık iki adanın arasında kayboluyor. Leyla’nın eli koluna gidiyor, orada kalıyor.', 'ufku_izledi'],
      ['leyla', 'Hep bir şeyin peşinde gözlerin. Kadir Baba’nın gözü. Biliyorum. Bir gün de bir şeye yalnızca bakmak için bak. Peşinden değil.', 'ufku_izledi'],
      [N, 'Uzakta sıradan bir şehir hattı vapuru geçiyor: öğrenciler, simitler, martılar. Leyla iç çekiyor: “Bir gün sıradan bir vapura bineceğim ve hiçbir şey olmayacak.”'],
      [N, 'Bir kayanın arkasından Kumru Ada çıkıyor: bir avuç kaya, yeşil bir tepe, tepede boyası dökük ahşap bir köşk. İskele yok.'],
      [N, 'Koyda kumun üstünde ters çevrilmiş bir kayık. Tahtası kararmış, kıçına iki harf oyulmuş: M ve S. Leyla parmağını harflerde gezdiriyor.'],
      ['leyla', 'M ve S. Kırk bir yıllık bir kayık. Birileri bunu her yıl ters çevirip yağmurdan korumuş. Bir kayığı bu kadar sevmek için onunla bir yerden kaçmış olmak lazım.'],
      [N, 'Motorcu motorun burnunu kıyıya dayıyor. “Buradan yürüyeceksiniz. Ben beklerim. Güneş batana kadar.”']],
      next: 'i3' },

    // ---------- Kumru Ada: bahçe ----------
    i3: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kayalık patikada kekik ve güneşte ısınmış taş kokusu. Leyla ayakkabılarını eline alıyor; bu yolda topuk yürümez.'],
      [N, 'Patikanın kenarına küçük beyaz taşlar dizilmiş. Gece yolu bulmak için. Bazıları yeni, bazıları yosunlu. Kırk bir yıl boyunca her ay birkaç taş.'],
      [N, 'Köşkün bahçesi kendi kendine orman olmuş: portakal ağaçları, güller, güllerin arasında domates fideleri. Biri bu karmaşayı seviyor.'],
      [N, 'İki portakal ağacının arasında bir çamaşır ipi. İpte, güneşte, kar beyazı bir kürk.'],
      [N, 'Kakım. Kırk bir yıl on bir numarada duran, dün sabah vestiyerden kaybolan kürk.'],
      [N, 'Kürkün astarı bir yerinden sökülüp yeniden dikilmiş. İplik yeni. Biri astardan bir şey çıkarmış.', 'kurk_astin'],
      [N, 'Bahçenin dibinde bir gül fidanına eğilmiş yaşlı bir kadın, elinde teneke sulama kabı. Bembeyaz topuzunda iğneyle tutturulmuş kurumuş bir orkide.'],
      [N, 'Ayağında topukları ezilmiş eski sahne ayakkabıları. Bir zamanlar simliymiş, şimdi toprak rengi.'],
      [N, 'Suluyor ve şarkı söylüyor. Alçak sesle, kendine. Yaşlı, çatlak, biraz deniz kokan bir ses.'],
      [N, 'Mavi Körfez. İkinci dörtlük. Leyla’nın annesinin hiç bilmediği dörtlük.'],
      [N, 'Leyla’nın elinden ayakkabısı çimenin üstüne düşüyor. Kadın duyuyor ya da hissediyor; şarkıyı kesip doğruluyor.'],
      [N, 'Dönüyor. Kırışık, güneşte yanmış bir yüz, açık renk gözler. Bir zamanlar bütün bir salonu susturan gözler.'],
      [N, 'Sonra Leyla’nın kulaklarına bakıyor. Sulama kabı eğiliyor, su ayaklarına akıyor. Fark etmiyor.'],
      ['mualla', 'O küpeler...'],
      [N, 'Ağzı açık kalıyor. Kırk bir yıl önce bir sahnede kendi kulaklarında duran ışık şimdi bir yabancı kızın kulaklarında.'],
      [N, 'Leyla kıpırdamıyor, sen kıpırdamıyorsun. Güllerin arasında bir arı vızıldıyor. Kadın sana dönüyor. Ne diyorsun?']],
      ipucu: 'Kırk bir yıldır kimseyi beklemeyen bir kadının bahçesine girdin. İlk cümlen, onun kapısını sana mı, Leyla’ya mı, yoksa bir şarkıya mı açacağını belirler.',
      choices: [
        { t: '“Mualla Hanım. Kadir Baba’nın selamı var. Kırk bir yıllık bir selam.”', to: 'i3r', set: 'kadir_selami', guven: { kadir: +1 } },
        { t: 'Bir adım geri çekil; Leyla’nın omzuna dokun, onu öne bırak', to: 'i3r', set: 'kupe_one', guven: { leyla: +1 } },
        { t: 'Şarkının kaldığı yerden mırıldan; yanlış sözlerle, ama doğru melodiyle', to: 'i3r', set: 'sarki_baslatti', guven: { leyla: +1, sahin: +1 } }] },

    i3r: { set: 'bahce', on: ['leyla', 'mualla'], lines: [
      [N, 'Kadir adını duyunca sulama kabı yere düşüyor, teneke taşa çarpıyor. Kadın elini göğsüne götürüyor.', 'kadir_selami'],
      ['mualla', 'Kadir. Arka masadaki çocuk. Çayını hep soğuk içerdi; beni dinlerken içmeyi unuturdu. Yaşıyor mu? Hâlâ yaşıyor mu?', 'kadir_selami'],
      [N, 'Leyla çıplak ayakla bir adım öne çıkıyor, küpelerden birini çıkarıp avucunda uzatıyor.', 'kupe_one'],
      ['leyla', 'Dedem anneme vermiş. Annem bana. Ben Leyla. Hüsnü Reis’in torunuyum.', 'kupe_one'],
      [N, 'Kadın küpeye değil, Leyla’nın yüzüne dokunuyor. Kuru, toprak kokan parmaklarla. Nerede kırık, nerede sağlam, yokluyor.', 'kupe_one'],
      [N, 'Mırıldanıyorsun, sözler yanlış. Kadın kaşlarını çatıyor, sonra doğru sözlerle seni düzeltiyor. Bir dize, bir dize daha. Sonra gülmeye başlıyor.', 'sarki_baslatti'],
      ['mualla', 'Yanlış. Hepsi yanlış. Kırk bir yıldır bu şarkıyı kimse yanlış söylemedi bana. Ne güzel. Ne güzel bir yanlış.', 'sarki_baslatti'],
      [N, 'Bu sözleri boş sahnede de yanlış söylemiştin. Leyla arkanda gülüyor, gözleri ıslak.', 'sarki_soyledi'],
      [N, 'Mualla Hanım Leyla’ya, sana, yine Leyla’ya bakıyor. Sahneden salona bakar gibi: kim hangi masada, kim kimi dinliyor.'],
      [N, 'Köşkün kapısı açılıyor. Eşikte gri bir hırka, ipinden sallanan bir gözlük, elde iplikli bir dikiş iğnesi.'],
      [N, 'Saniye Hanım.']],
      next: 'i4' },

    // ---------- Bahçe: Saniye ----------
    i4: { set: 'bahce', on: ['saniye', 'mualla', 'leyla'], lines: [
      [N, 'Saniye Hanım seni ve Leyla’yı görüyor. Yüzünde şaşkınlık yok. Kırk bir yıl her şeyi yazan biri, bir gün birinin bu bahçeye geleceğini de yazmış olmalı.'],
      ['saniye', 'Dokuzda gelmedim. Kırk bir yıldır ilk kez. Nejat korkmuştur. Defterimi buldu mu? Buldu. Okudu mu? Okudu. İyi.'],
      [N, 'İğnedeki iplik beyaz. Kürkün astarını yeniden dikiyormuş; bir şeyi çıkarıp yarayı kapatır gibi.'],
      [N, 'İğneyi yakasına takıp Mualla Hanım’ın yanına geliyor. İki yaşlı kadın yan yana: biri beyaz topuzlu, orkideli; öbürü gri, gözlüklü.'],
      [N, 'Vestiyerde “ölülerle konuşuyorum” demişti. Ölü sanılan kadın şimdi tam yanında.', 'telefon_soruldu'],
      [N, 'Kürkü onun omzundan sen almıştın, astardaki kâğıtları sen duymuştun. Saniye Hanım o geceyi hatırlıyor.', 'kurk_astin'],
      [N, '“Ağabeyim bir kere omzuna aldı” demişti, kelime ağzından kaçmıştı. Şimdi o kelime bütün ağırlığıyla karşında.', 'kurk_soruldu'],
      [N, 'Saniye Hanım çamaşır ipindeki kürke bakıyor. Rüzgâr yakasını nefes gibi kaldırıp bırakıyor.'],
      ['saniye', 'Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Bunu bilmek istiyordun, değil mi evladım? Kırk bir yıldır kimse sormadı. Kimse sormadığı için kimseye söylemedim.'],
      [N, 'Rüstem bunu vapurda söylemişti. Şimdi aynı cümle bir portakal bahçesinde, hiç saklanmadan çıkıyor.', 'rustem_bilgi'],
      ['saniye', 'O gece Mualla Hanım’ı kayıkla ben kaçırdım. Ambarın iskelesinden. Kendi ellerimle kürek çektim. Ağabeyim sabah ona onu başka bir adama satacaktı. Ben de kız kardeşiyim; satılmanın ne olduğunu bilirim.'],
      ['saniye', 'Sonra gazinoya döndüm. Kürkü astım. Ağabeyime “götürdüler” dedim. Kim götürdü diye sordu. Bilmiyorum dedim. Kırk bir yıl bilmiyorum dedim. Her ay bir motorla buraya geldim. Gazinonun haberlerini getirdim. Şekerleri de.'],
      [N, 'Şekerler. Kâğıdında mavi dümen. Saniye Hanım her ay yeğeninin vapurlarından şeker toplayıp adaya taşımış. Mualla Hanım çayını şekerli içer.', 'seker_alindi'],
      ['saniye', 'Üç hafta önce Ferit’e barış masasını söyledim. Bir hala yeğenine ne anlatır? Semtin haberini. Bilmiyordum. Bir hafta önce bir adamı geldi; vapurun lambaları için gaz yağı lazım dedi. Mahzenin anahtarını verdim. Bilmiyordum.'],
      [N, 'Sesi bir kere kırılıp düzeliyor. Kırk bir yıl tezgâh arkasında durmuş bir ses kolay kırılmaz.'],
      ['saniye', 'Ambar yanınca anladım. Gece telefon ettim. Yeter dedim. O beni dinlemedi. O hiç kimseyi dinlemez; babası gibi. Tahsin de bana bir hafta önce bir zarf bırakmıştı. Kırk yıldır her şeyi saklayan kadın sensin dedi. Sakladım. Kürkün astarına diktim. Sahibine getirdim.'],
      [N, 'Leyla Saniye Hanım’a bakıyor. Kırk bir yıl düşmanın gazinosunda çay koymuş, düşmanın kurtardığı kadını her ay ziyaret etmiş bir kadın. Hangi tarafta? Belki kendi de bilmiyor.'],
      [N, 'Mualla Hanım Saniye’nin elini tutuyor. Tek kelime yok. Kırk bir yıldır her ay bu elin bu bahçeye geldiğini bilen bir tutuş.'],
      [N, 'Saniye Hanım gözlüğünü takmış, seni bu sefer tam görüyor. Kırk bir yıldır kimsenin vermediği bir hüküm bekliyor. Ne diyorsun?']],
      ipucu: 'Bir kadın kırk bir yıl iki ailenin kapısında hem gözcü hem kurtarıcı oldu. Ona söyleyeceğin şey, son iki günde kimin yanında duracağını belirler: senin, yeğeninin ya da yalnızca kendi defterinin.',
      choices: [
        { t: '“Siz o gece bir kadını kurtardınız Saniye Hanım. Bir anahtarı yanlış ele verdiniz. İkisi bir değil.”', to: 'i4r', set: 'saniye_af', guven: { leyla: +1 } },
        { t: '“O anahtarla bir ambar yandı. Bir adam neredeyse öldü. Bunu masada söyleyeceksiniz.”', to: 'i4r', set: 'saniye_suc', guven: { kadir: +1 } },
        { t: '“Şimdi ne istiyorsunuz Saniye Hanım? Kimin yanında duracaksınız?”', to: 'i4r', set: 'saniye_soru', guven: { sahin: +1 } }] },

    i4r: { set: 'bahce', on: ['saniye', 'mualla'], lines: [
      [N, 'Saniye Hanım gözlüğünü çıkarıyor. “İkisi bir değil. Kırk bir yıldır bunu biri söylesin istedim; bir genç, bir yabancı. Sen söyledin.”', 'saniye_af'],
      [N, 'Mualla Hanım Saniye’nin elini sıkıyor: “Ben de söyledim, her ay. Benden dinlemedi. Senden dinledi.”', 'saniye_af'],
      [N, 'Saniye Hanım’ın yüzü sertleşiyor, sonra başını sallıyor. “Masada. Kırk bir yıl tezgâhın arkasında durdum. Bir kere de masanın önünde dururum. Ezanda.”', 'saniye_suc'],
      [N, 'Mualla Hanım sana bakıyor; salondaki tek doğru notayı duyan şarkıcının bakışı. “Sert. Kadir de sertti. Ama doğruydu.”', 'saniye_suc'],
      [N, 'Saniye Hanım Mualla Hanım’a bakıyor. “Onun yanında. Kırk bir yıl onun yanındaydım, kimse bilmeden. Bundan sonra herkes bilerek.”', 'saniye_soru'],
      ['saniye', 'Yeğenim beni affetmez. Ama ben de babasını affetmedim. Ödeşiriz.', 'saniye_soru'],
      [N, 'Köşkten bir kedi inip Saniye Hanım’ın bacaklarına sürtünüyor. “Her ay geldiğimde bu kedi de gelir. Benim değil ama beni bilir.”'],
      [N, 'Mualla Hanım güle son bir avuç su döküp köşkün kapısını gösteriyor.'],
      ['mualla', 'İçeri gelin. Bir şey göstereceğim. Kırk bir yıldır bir çekmecede duruyor. Saniye dün astardan söküp yanına koydu. İkisi yan yana. Kırk bir yıl sonra.']],
      next: 'i5' },

    // ---------- Köşkün odası ----------
    i5: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Köşkün içi serin. Tahta döşeme gıcırdıyor, köşelerde kitap yığınları, kapağı kapalı bir piyano, üstünde kuru çiçekler.'],
      [N, 'Piyanodaki kül tablasında kül değil, düğme var: bir sahne kostümünden sökülmüş, kararmış simli düğmeler.'],
      [N, 'Pencereden uzakta semtin minareleri. Buradan o yokuş, o gazino, o ambar kartpostal gibi; küçük ve zararsız.'],
      [N, 'Duvarlarda fotoğraflar: bir sahne, bir mikrofon, kürklü genç bir kadın, bir kayık. Köşede küçük, sararmış bir tane.'],
      [N, 'İskelede iki genç: gri hırkalı, adamın koluna girmiş, gülen bir kadın ve iri, kara bıyıklı, gülmeyen bir adam. Altında: “Ağabeyimle, iskelede.”'],
      [N, 'Saniye. Kırk bir yıl önce, Kara Cemil’in kolunda. Yüzünde o günden sonra hiç görmediğin bir gülüş.'],
      [N, 'Mualla Hanım bir çekmeceden eski, köşesi mühürlü sarı bir zarf çıkarıyor. Yanında astardan sökülmüş, dikiş delikleri belli bir tomar kâğıt.'],
      [N, 'Zarfı açmadan elini bir süre üstünde tutuyor. Saniye Hanım’a bakıyor. Saniye Hanım başını sallıyor: aç.'],
      ['mualla', 'Bu tapu. Eski Ambar’ın ve iskelesinin. O gece Hüsnü ile Kadir kazandılar. Cemil’in elinden aldılar. Sonra bana verdiler. Benim adıma yazdılar. Ben istemedim. Hüsnü “bir gün dönersin” dedi. Dönmedim.'],
      [N, 'Tapu. Damgalar, imzalar, kırk bir yıllık mürekkep. Sahip hanesinde tek isim: Mualla. Ne Hüsnü, ne Kadir, ne Mavi Körfez.'],
      [N, 'Olay şu: Eski Ambar kırk bir yıldır bu kadının. Tahsin ile Rüstem iki ailenin imzasını taklit edip sattılar ama iki ailenin satacak bir şeyi yoktu. Satış baştan hayaletmiş. Pahalı bir hayalet.'],
      [N, 'Tapunun kenarında bir çay bardağı izi. Kırk bir yıl önce biri üstüne bardak koymuş; belki Hüsnü, belki genç Kadir.'],
      [N, 'Leyla tapuya dokunmuyor, yalnızca bakıyor. Onarımcı titizliği.'],
      ['leyla', 'İki aile yirmi yıl bir binanın kime ait olduğu için konuşmadı. Bina ikisinin de değilmiş. Babam bunu duyunca güler mi, ağlar mı?'],
      ['mualla', 'İkisini de yapar yavrum. Hüsnü de yapardı. Aynı anda.'],
      [N, 'Astardan sökülenler Hüsnü’nün Mualla’ya yazıp hiç göndermediği mektuplar. Bir de vasiyetinin sureti: “Ambarın asıl sahibi ortaya çıkarsa, iki anahtar ona teslim edilsin.”'],
      [N, 'Saniye Hanım eşikte, fotoğraftaki kendine, ağabeyinin kolunda gülen genç kıza bakıyor. Sonra gözünü çekiyor.'],
      [N, 'Masada tapu, duvarda fotoğraf, çekmecede mektuplar. Mualla Hanım: “Ne götüreceksin yavrum? Hepsini götüremezsin. Motor ancak bu kadar taşır.”']],
      ipucu: 'Bu odadan çıkardığın şey, ezanda masada kimin sesi olacak, onu belirler. Bir kâğıt bir mülkü, bir fotoğraf bir insanı, bir emanet ise bir aileyi konuşturur.',
      choices: [
        { t: 'Tapuyu al, katla, iç cebine koy', to: 'i5r', set: 'tapu_alindi', delil: 'asil_tapu', guven: { sahin: +1 } },
        { t: 'Duvardaki fotoğrafı al: “Masada Saniye Hanım’ı yalnız bırakmayalım.”', to: 'i5r', set: 'foto_alindi', delil: 'saniye_foto', guven: { kadir: +1 } },
        { t: '“Tapuyu Leyla taşısın Mualla Hanım. Hüsnü Reis’in torunu.”', to: 'i5r', set: 'tapu_leylada', delil: 'asil_tapu', guven: { leyla: +1 } }] },

    i5r: { set: 'oda', on: ['mualla', 'saniye', 'leyla'], lines: [
      [N, 'Tapuyu katlıyorsun; kat yerleri mendil gibi yumuşamış. İç cebine, sözleşmenin ve cevizlerin yanına. Cebin artık arşiv değil, mahkeme.', 'tapu_alindi'],
      [N, 'Fotoğrafı duvardan indiriyorsun. Saniye Hanım bir an kıpırdıyor. “Ağabeyimin güldüğü tek fotoğraf. Aslında gülen benim.”', 'foto_alindi'],
      [N, 'Mualla Hanım duvarda kalan solmamış dikdörtgene bakıyor. “Saniye’nin yeri. Boş kalsın. Bir gün başka bir fotoğraf asarız.”', 'foto_alindi'],
      [N, 'Mualla Hanım tapuyu Leyla’ya uzatıyor. Leyla onu su dolu kâse taşır gibi iki eliyle alıp göğsüne bastırıyor.', 'tapu_leylada'],
      ['mualla', 'Hüsnü’nün torunu. Hüsnü bana bir gün dönersin dedi. Ben dönmedim. Ama sen geldin. Ödeştik.', 'tapu_leylada'],
      [N, 'Mualla Hanım piyanonun kapağını açıyor. Tuşlara dokunmuyor, yalnızca bakıyor.'],
      [N, 'Sonra sana dönüyor. Ama önce Leyla’ya uzun uzun bakıyor; bir şarkının ilk notasını arar gibi.']],
      next: 'i5b' },

    // ---------- Oda: şarkı ve Ferit ----------
    i5b: { set: 'oda', on: ['mualla', 'leyla', 'saniye'], lines: [
      [N, 'Mualla Hanım dolaptan bir şey daha çıkarıyor: üstünde kendi genç yüzü olan boş bir plak kabı. Plağın kendisi kırk bir yıldır bir gazinoda.'],
      ['mualla', 'Yavrum. Annen bu şarkının ilk dörtlüğünü söylermiş. Saniye anlattı. Söyle bana. Annenin söylediği gibi. Ben de gerisini söyleyeyim.'],
      [N, 'Leyla bir an duraksayıp söylemeye başlıyor. İnce, titrek bir ses. Mutfakta, babası görmesin diye dans eden bir annenin sesi.'],
      [N, 'İlk dörtlük bitince Mualla Hanım devralıyor. Sesi yaşlı ama bir yerinden genç bir şey çıkıyor.'],
      [N, 'Saniye Hanım eşikte, dudakları kıpırdıyor. Bütün sözleri ezbere biliyor. Kırk bir yıl her ay gelip dinlemiş.'],
      [N, 'Son dize. Plakta sesin kırıldığı dize. Bu sefer kırılmıyor, bitiyor. Odada yalnızca deniz kalıyor.'],
      [N, 'Leyla boş sahnede bu dizede Mualla Hanım’ın ağladığını duymuştu. Şimdi kırılmadan bittiğini duyuyor. Gözleri sana dönüyor.', 'dans'],
      ['mualla', 'O gece bu dizede ağladım. Kayığa binmeden önce. Cemil salonun dibindeydi. Oğlu da yanındaydı; dört yaşında bir çocuk. Babasının elini tutuyordu. Bana bakıyordu.'],
      ['mualla', 'Ferit. O çocuk Ferit. Kırk bir yıl önce bana bakan çocuk, şimdi benim ambarımı yakan adam. Saniye anlattı. Ona kızmayın demeyeceğim. Kızın. Ama bilin ki o, babasının gözyaşıyla büyüdü.'],
      [N, 'Saniye Hanım başını eğiyor. Yeğenini ne savunuyor ne suçluyor.'],
      ['mualla', 'Ezanda o masada o çocukla karşılaşacaksın yavrum. Ona ne yapacaksın?']],
      ipucu: 'Bir adamın kötülüğü bir çocukluğun içinden çıkmış olabilir. Bunu bilmek ona merhamet, ona hesap ya da ona bir tuzak olarak dönebilir. Hangisini seçtiğin, ezanda sesinin tonunu belirler.',
      choices: [
        { t: '“Önce hesap soracağım. Sonra, kalırsa, merhamet.”', to: 'i5c', set: 'ferite_hesap', guven: { kadir: +1 } },
        { t: '“Babasının kaybettiği şeyi ona geri veremem. Ama bir masada onu yalnız bırakmam.”', to: 'i5c', set: 'ferite_merhamet', guven: { leyla: +1 } },
        { t: '“Onu kendi masasına oturtacağım. Kendi kurduğu oyunla.”', to: 'i5c', set: 'ferite_tuzak', guven: { sahin: +1 } }] },

    i5c: { set: 'oda', on: ['mualla', 'leyla'], lines: [
      [N, 'Mualla Hanım başını sallıyor. “Kadir de öyle derdi: önce hesap. Sonra merhamet hiç kalmazdı. Senin kalsın.”', 'ferite_hesap'],
      [N, 'Mualla Hanım Leyla’ya dönüyor. “Bunu tut. Bunu bir masada söyleyen adam az bulunur. Hüsnü söylerdi; bir tek o.”', 'ferite_merhamet'],
      [N, 'Leyla kızarıyor. Bir şey demiyor ama elini piyanonun kapağına, senin elinin yanına koyuyor.', 'ferite_merhamet'],
      [N, 'Mualla Hanım kırk bir yıl önceki bir gecenin gülümsemesiyle: “Kendi oyunu. Cemil de kendi destesiyle oynadı, kendi destesiyle kaybetti. Oğlu da babasının oğlu.”', 'ferite_tuzak'],
      [N, 'Piyanonun kapağı kapanıyor. Güneş bir karış alçalmış. Mualla Hanım sana başka bir şey sormak istiyor; Leyla anlayıp bahçeye çıkıyor.']],
      next: 'i6' },

    // ---------- Oda: Kadir'i sorar ----------
    i6: { set: 'oda', on: ['mualla'], lines: [
      ['mualla', 'Şimdi bana onu anlat. Kadir’i. Saçları kaldı mı? Ayakkabısını hâlâ ters mi bağlıyor?'],
      [N, 'Ayakkabı. Vapurda Ferit’e Kadir Baba’nın bağcıklarını ters bağladığını sen söylemiştin. Demek kırk bir yıl önce de öyleymiş.', 'ayakkabi_dedi'],
      [N, 'Kadir Baba’yı anlatıyorsun: cevizleri, kapıya dönük oturması, K’nin içindeki nokta. Mualla Hanım her ayrıntıda başını sallıyor.'],
      [N, 'Her birinin ardından küçük bir soru: hâlâ şekersiz mi içiyor? Hâlâ arka masada mı oturuyor? Şarkı dinlerken gözünü kapatıyor mu? Hepsine evet diyorsun. Sonuncusundan emin değilsin ama yine evet.'],
      ['mualla', 'O gece bana gel demedi. Ben gitmeden önce. Hüsnü kayığın yanına kadar geldi, sarıldı. Kadir gelmedi. Merdivenin başında durdu. Ben ona dönmedim. Dönseydim kalırdım.'],
      ['mualla', 'Kalsaydım Cemil onu öldürürdü. Ya da o Cemil’i. Bir hamal ile bir kabadayı. Ben bir şarkıcıydım. Şarkıcılar gider. Şarkılar kalır.'],
      [N, 'Mualla Hanım ellerine bakıyor; lekeli, tırnakları toprak dolu. “Bu ellerle mikrofon tutardım. Şimdi domates bağlıyorum. İkisi de bir şeyi ayakta tutmak.”'],
      [N, 'Pencerenin ışığında yüzü genç. Kırk bir yıl önceki sahne ışığı gibi.'],
      [N, 'Vapurda kadehini ona kaldırmıştın. Şimdi karşında.', 'muallaya_kadeh'],
      [N, 'İskelede Kadir Baba’ya Mualla’nın nereye gittiğini sormuştun. Cevap bu oda.', 'kadire_soru'],
      [N, 'Kadir Baba motora binemedi, çeşmenin başında bekledi. Kırk bir yıl önce merdivenin başında beklediği gibi.', 'adaya_kadir'],
      [N, 'Kadir Baba’nın iki cevizi avucunda ısınıyor. Ondan ona ne götüreceksin? Ya da ondan ona?']],
      ipucu: 'Kırk bir yıl sonra iki insan arasında bir köprü olabilirsin; ama köprü üç türlü kurulur. Bir davet, bir hatıra ya da bir sır. Hangisini kurduğun, ezanda bu kadının nerede olacağını belirler.',
      choices: [
        { t: '“Masaya gelin Mualla Hanım. Ezanda. Ambar sizin. Söz de sizin.”', to: 'i6r', set: 'masaya_davet', guven: { sahin: +1 } },
        { t: 'Cevizlerden birini avucuna bırak: “Bu onun. Öbürü ona dönecek.”', to: 'i6r', set: 'ceviz_verdi', guven: { kadir: +1 } },
        { t: '“Burada olduğunuzu kimse bilmeyecek. Kadir Baba bile. Söz.”', to: 'i6r', set: 'mualla_sakla', guven: { leyla: +1 } }] },

    i6r: { set: 'oda', on: ['mualla'], lines: [
      [N, 'Mualla Hanım sahneden kalma bir gülüşle gülüyor. “Masa. Kırk bir yıldır bir masaya oturmadım. Seksen yaşında bir kadın gazinoya mı döner?”', 'masaya_davet'],
      ['mualla', 'Düşüneceğim. Saniye bilir; ben düşünürsem gelirim. Düşünmezsem hiç gelmem.', 'masaya_davet'],
      [N, 'Cevizi avucuna bırakıyorsun. Mualla Hanım uzun uzun bakıp kulağına götürüyor, sallıyor. İçinde bir şey yok. Gülüyor.', 'ceviz_verdi'],
      ['mualla', 'Bunu iskelede de çevirirdi. İki tane. Biri bende şimdi. Biri onda olsun. Bir gün yan yana gelirse bir ses çıkarırlar.', 'ceviz_verdi'],
      [N, 'Mualla Hanım başını sallıyor. “Söz iyi şey. Hüsnü de söz vermişti, Kadir de. İkisi de tuttu. Biri öldü, biri yaşlandı. Söz tutmak insanı bazen yalnız bırakır yavrum.”', 'mualla_sakla'],
      [N, 'Pencereye gidip uzaktaki semte bakarak bir isim mırıldanıyor. Kadir mi, Hüsnü mü, Cemil mi? Belki üçü birden.'],
      [N, 'Bahçeden Leyla’nın sesi geliyor. Güneş batıya kaymış.'],
      ['mualla', 'Git. O kızın yanına git. Kırk bir yıl önce biri beni bir merdivenin başında bıraktı. Sen kimseyi bir bahçenin ortasında bırakma.']],
      next: 'i7' },

    // ---------- Bahçe, gün batımı ----------
    i7: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Gün batıyor. Bahçe bir saatliğine altın rengi. İpteki kürk pembe.'],
      [N, 'Köşkten piyano sesi: tek parmakla, tereddütlü bir melodi. Mualla Hanım kırk bir yıllık kapağı açmış.'],
      [N, 'Leyla kürkün yanında durup yakasına dokunuyor. Yumuşak. Kırk bir yıl.'],
      [N, 'Motorcu aşağıda bekliyor, şarkısı yukarı geliyor. Güneş batana kadar demişti.'],
      ['leyla', 'Bir kadın kırk bir yıl bir adada yaşadı. Bir başkası her ay ona şeker getirdi. Bir adam bir merdivenin başında durdu. Kimse kimseye gel demedi.'],
      ['leyla', 'Bunu onarmak isterdim. Ama bazı şeyler onarılmaz. Yalnızca görünür bırakılır. Kırığıyla.'],
      [N, 'İpte kürkün yanında lacivert, kenarı işlemeli küçük bir mendil. Babasının cebindeki mendilin eşi. Hüsnü Reis’in mendillerinden biri.'],
      [N, 'Leyla dönüp sana bakıyor. Güneş arkasında, yüzü gölgede, kulaklarında Mualla Hanım’ın küpeleri.'],
      [N, 'Motorda kendini anlatmıştın. Bakışında o sandık, o fırçalar var.', 'gecmis_anlatti'],
      [N, 'Motorda Floransa’yı anlatmıştı ve “dönüşte sıra sende” demişti. Dönüş yaklaşıyor.', 'floransa'],
      [N, 'İskelede elini tutmuştun. Şimdi hiçbir şey sallanmıyor ama Leyla elini yine uzatıyor.', 'leyla_el'],
      [N, 'Boş sahnede ayağına iki kere basmıştın. Leyla şimdi çıplak ayağını bilerek ayakkabının ucuna koyuyor. Rövanş.', 'dans'],
      ['leyla', 'Mualla Hanım sana bir şey söyledi, değil mi? Yüzünden belli. Ne dedi?'],
      [N, 'Aranızda bir adım var. Kırk bir yıl önce bir merdivenin başında bir adım atılmamıştı. Ne yapıyorsun?']],
      ipucu: 'Bir bahçede, gün batarken, bir adım. Atılırsa bir şey başlar; atılmazsa bir şey beklemeye alınır. Hangisi doğru, yalnızca ezan bilecek.',
      choices: [
        { t: 'Adımı at. Onu öp; kısa, sessiz, güneş batarken', to: 'i7r', set: 'opucuk', guven: { leyla: +2 }, if: 'leyla>=3' },
        { t: 'Elini tut, yanına geç; ikiniz de denize bakın, gün bitene kadar', to: 'i7r', set: 'el_ele', guven: { leyla: +1 } },
        { t: '“Masadan sonra Leyla. Ezandan sonra. Söz.”', to: 'i7r', set: 'geri_cekil', guven: { kadir: +1 } }] },

    i7r: { set: 'bahce', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Adımı atıyorsun. Leyla başını kaldırıyor. Kısa, sessiz, bir kapının aralanması kadar. Güneş tam o an denize değiyor.', 'opucuk'],
      [N, 'Leyla geri çekiliyor, ciddi. “Kırk bir yıl, biri bir adım atmadı diye. Ben beklemeyeceğim.” Sonra gülüyor. Sonra yine ciddi.', 'opucuk'],
      [N, 'Elini tutup yanına geçiyorsun. Güneş denize iniyor. Kimse konuşmuyor. Bir şey başlıyor, adı konmadan.', 'el_ele'],
      ['leyla', 'Bu da bir cevap. Ezandan sonra soracağım soruya şimdiden bir cevap. Ama ezandan sonra yine soracağım.', 'el_ele'],
      [N, 'Leyla başını sallıyor. “Ezandan sonra. Söz sözdür. Ama ben seni sözüne tutarım.” Elini kürkten çekiyor.', 'geri_cekil'],
      [N, 'Leyla’nın yüzünde bir şey hem kırılıyor hem güçleniyor. Adımı ertelemek, hiç atmamakla aynı şey değil. Leyla bunu biliyor mu?', 'geri_cekil'],
      [N, 'Bir portakal düşüp ayaklarınızın dibinde duruyor. Leyla alıp kokluyor, cebine koyuyor: “Hatıra. Bir adadan bir portakal.”'],
      [N, 'Aşağıdan motorcu sesleniyor. Köşkün kapısında elinde küçük bir bavulla Saniye Hanım, arkasında Mualla Hanım.']],
      next: 'i8' },

    // ---------- Motor, dönüş ----------
    i8: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Koydan ayrılırken fener kayıktaki iki harfi yakalıyor: M ve S. Saniye Hanım bakmıyor ama biliyor. Kırk bir yıl önce o kürekleri kendi çekmişti.'],
      [N, 'Adada yalnızca Mualla Hanım’ın penceresi yanıyor. Küçülüyor, ufukta bir yıldız gibi kalıyor.'],
      [N, 'Saniye Hanım bavulunu dizine almış. Kürk adada, sahibinin yanında kaldı. Omuzları kırk bir yıldır ilk kez hafif.'],
      [N, 'Leyla yanında, tapu paltosunun içinde.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde, kalbinin üstünde.', 'tapu_alindi'],
      [N, 'Fotoğraf mendile sarılı, Leyla’nın çantasında. Saniye Hanım bakmamaya çalışarak çantaya bakıyor.', 'foto_alindi'],
      [N, 'Saniye Hanım’ın parmakları bavulun sapını bir sıkıp bir bırakıyor. Kırk bir yıl tezgâh tutmuş eller. Şimdi tutacak tezgâh yok.'],
      ['saniye', 'Yarın sabah dokuzda vestiyerimi açacağım. Kırk bir yıldır nasılsa öyle. Sonra ne olacak, bilmiyorum. Ferit beni arayacak. Açmazsam gelir. Gelirse...'],
      [N, 'Motorcu ıslıkla Mavi Körfez’i çalıyor; bahçeden duymuş. Saniye Hanım gülümseyip yüzünü denize çeviriyor.'],
      [N, 'Cümlesini bitirmiyor. Motorun gürültüsü her şeyi örtüyor. Sonra sana dönüyor.'],
      ['saniye', 'Evladım. Masada ne yapmamı istiyorsun? Söyle. Kırk bir yıl başkalarının yerine yazdım. Bir kere de başkası benim yerime düşünsün.'],
      [N, 'Ferit’e “dört gün düşüneyim” demiştin. Ferit bekliyor; hem halanın hem senin cevabını.', 'ferit_blof'],
      [N, 'Maça kızı Ferit’in cebinde. Saniye Hanım bilmiyor. Ağabeyinin kâğıdı yeğeninin cebinde.', 'karti_verdi'],
      [N, 'Semtin ışıkları yaklaşıyor. Saniye Hanım cevabını bekliyor. Ne diyorsun?']],
      ipucu: 'Saniye Hanım’ı üç yere koyabilirsin: masanın önüne, bir adanın güvenine ya da yeğeninin telefonunun ucuna. Her biri ezanda başka bir sesin çıkmasına yol açar.',
      choices: [
        { t: '“Ezanda masanın önünde durun. Anahtarı kime verdiğinizi herkesin önünde söyleyin.”', to: 'i8r', set: 'saniye_tanik', guven: { sahin: +1 } },
        { t: '“Motorcuya söyleyin, sizi geri götürsün. Adada kalın. Bu masa sizin yükünüz değil.”', to: 'i8r', set: 'saniye_kaldi', guven: { leyla: +1 } },
        { t: '“Ferit’i arayın. Ona bir şey bulduğunuzu söyleyin. Gelsin. Ben de orada olacağım.”', to: 'i8r', set: 'saniye_tuzak', guven: { kadir: +1 } }] },

    i8r: { set: 'vapur_guverte', mood: 'gece', on: ['saniye', 'leyla'], lines: [
      [N, 'Saniye Hanım başını bir kere sallıyor. “Masanın önünde. Kırk bir yıl tezgâhın arkasında; bir kere de önünde.” Bavulunu sıkı tutuyor.', 'saniye_tanik'],
      [N, 'Saniye Hanım şaşırıyor, gözleri doluyor. “Kırk bir yıldır hep geri döndüm. Bir kere de kalayım mı diyorsun?” Motorcuya bir şey söylüyor, motor yavaşlıyor.', 'saniye_kaldi'],
      [N, 'Motor dönüyor. Saniye Hanım’ı adaya bırakacak, sonra sizi götürecek. Bir saat gecikeceksiniz. Leyla elini Saniye Hanım’ın eline koyuyor.', 'saniye_kaldi'],
      [N, 'Saniye Hanım çantasından küçük, eski bir telefon defteri çıkarıyor. Kırk bir yıldır tek bir numara için tuttuğu defter. “Yarın sabah dokuzda ararım. Vestiyerden.”', 'saniye_tuzak'],
      ['saniye', 'Ama bil ki o da bilir benim yalan söylemediğimi. Kırk bir yıl söylemedim. Bir kere söylersem, sesimden anlar. Belki anlamaz. Belki anlamak istemez.', 'saniye_tuzak'],
      [N, 'Leyla başını omzuna yaslıyor. Motor her sarsıldığında kayıyor, yine yerini buluyor.'],
      [N, 'Semtin iskelesinde fenerler, arabalar, bir kalabalık. Yüz adım ötede, yanmış ambarın iskelesinde ışıl ışıl beyaz bir vapur.']],
      next: 'i9' },

    // ---------- İskele: bölüm sonu ----------
    i9: { set: 'iskele', mood: 'gece', on: ['ferit', 'tahsin', 'leyla', 'nejat'], son: true, lines: [
      [N, 'Beyaz Körfez yanmış ambarın iskelesine bağlı, ışıkları yanık. Güvertede iki adam.'],
      [N, 'Biri krem takımıyla, elinde kâğıt kayık, gülümseyen Ferit.'],
      [N, 'Öbürü yanında; gözlüğü fenerlerde iki beyaz daire, yelek zinciri boş. Tahsin.'],
      [N, 'Elleri önünde birleşik. Kâtip gibi mi, rehine gibi mi? Bu mesafeden anlaşılmıyor.'],
      [N, 'Motor duruyor. Kimse inmiyor. Motor iskelenin eski lastiklerine sürtünüp inliyor.'],
      [N, 'Semtin iskelesinde iki tarafın adamları, meraklı balıkçılar ve Nejat. Nejat’ın elindeki resmî kâğıt titriyor.'],
      ['nejat', 'Evladım! Gazino... Gazinonun rehnini paraya çevirmiş. Bugün öğleden sonra. İcra memuru geldi. Kapıya mühür vurdular. Sonra Ferit Bey geldi, mührü kendi eliyle söktü. Gazino onun artık.'],
      [N, 'Ferit güvertede ellerini açıyor. Sakin, sabırlı sesi iskeleden iskeleye taşınıyor.'],
      ['ferit', 'Barış masası iki gün sonra kurulacak, öyle değil mi? Yakamoz’da. Ezanda. Güzel. Ev sahibi olarak ben de masada olacağım. Bir sandalye de babama. Kırk bir yıl sonra o masa yine kendi sahibinde.'],
      ['ferit', 'Tahsin Bey bana bir şey getirdi bugün. Bir kâtibin sakladığı suret. Kâtipler her şeyin suretini saklar. Ama suretler bazen yanlış ele gider. Değil mi Tahsin Bey?'],
      [N, 'Tahsin başını eğiyor, cevap vermiyor. Gözlüğüne dokunmuyor.'],
      [N, 'Tapu Leyla’nın paltosunda. Parmakları kâğıdın kenarını buluyor. Ferit’in bilmediği bir kâğıt. Henüz.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde. Ferit’in sureti ne olursa olsun, bu kâğıt ondan kırk bir yaş büyük. Ferit bilmiyor. Henüz.', 'tapu_alindi'],
      [N, 'Kadir Baba kalabalıkta, elleri ceplerinde. Seni ve Leyla’yı görüyor. Gözleri tek şey soruyor: buldun mu?'],
      [N, 'Şahin Reis öbür uçta. Önce kızına, sonra vapurdaki kardeşine bakıyor. Yüzüğünü çok yavaş bir kere çeviriyor.'],
      [N, 'Leyla’nın eli elini buluyor. Tek kelime: “Amcam.”'],
      [N, 'Rüzgâr vapurun mutfağından yemek kokusu getiriyor. Bu gece de bir sofra kurulmuş. Kimin için?'],
      [N, 'Ferit kâğıt kayığı suya bırakıyor. Kayık yavaşça sana doğru yüzüyor. Tahsin neden o vapurda? Ve bir kâtibin sureti iki gün sonra masada kimin elinde olacak?']],
      gelecek: 'Gelecek bölümde, finalden önce: Tahsin’in sureti, Saniye’nin vestiyeri, Rüstem’in son teklifi. İki reis yirmi yıl sonra ilk kez aynı sofrada yemek yiyor ve Ferit gazinonun kapısına kendi kilidini takıyor. Ezana bir gün kaldı.' }
  }
};
