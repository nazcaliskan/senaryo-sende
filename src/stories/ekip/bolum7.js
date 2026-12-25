import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 7: "Kül Olan Arşiv"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Aksoy Ekspertiz yanıyor. Leyla mermer merdivende: topuzu bozulmamış, avucunun ortasında yanık, ayakkabıları boyalı ve kuru.
// Rafta isin ortasında temiz bir dikdörtgen: yangından önce oradan ağır bir şey kaldırılmış (Olympia daktilo). Hastanede Leyla
// bir tehdit mesajı ve bir liste verir; daktiloyu "tamire verdim" der. Tuna Yapı'nın 32. katında Behram, maket, "Sermet Karan'ın
// kapısı kapanacaktır" yazan daktilolu mektup. Gece eczanenin camı kırılır: "KAMERAYI KAPAT. TAŞ GİBİ SUS." 03.33'te Sermet arar.
// Mekânlar: avukat_burosu (yanan büro), hastane, apartman (Tuna Yapı örnek dairesi), sokak (eczane önü).
// Okunan önceki bayraklar: k3_baskin_yuz, k4_leyla_ortak, k6_leyla_*, k6_noter_*.
// Büyük kararlar: k7_yangin_ayakkabi / k7_yangin_dosya / k7_yangin_teselli (h1) · k7_kamera_acik / k7_kamera_kapat (h6).
// Mini oyunlar: g7ara yanık büroda tur (ara) · g7sira yangın gününün saatleri (sıra) · h1 süreli karar.
// Genişletme (2026-12): h2n sekreterin çantası (g7_nesrin_* -> h2b, h3x) · g7sira (g7_saat_dogru -> h3x) · h3z noter kararının
//   karşılığı (g7_zumrut_goster / g7_kerem_soyle / g7_leyla_anlatsin -> h3b) · h4d galoş (g7_galos* -> h5) · h5d müdürün telefonu
//   (g7_mudur_* -> h7) · h6t kayıklardaki cam taş (g7_tas_lup / g7_tas_poset -> h7).

export const cast = { leyla: kadro.leyla, behram: kadro.behram, mudur: kadro.mudur, kerem: kadro.kerem, selin: kadro.selin };

export const bolum7 = {
  start: 'h0',
  onceki: [
    ['Kıyı Lokantası’nda Behram müdüre bir zarf verdi: “Hanımefendi’nin selamı var.”'],
    ['Leyla’ya noteri söyledin; noterin çekmecesi yarım saatte boşaldı.', 'k6_leyla_soyle'],
    ['Leyla’ya yalan söyledin; noterin çekmecesi doluydu.', 'k6_leyla_yalan'],
    ['Noter Cengiz’i pasajda yakaladın; çantasında gerçek bir zümrüt vardı.', 'k6_noter_yakala'],
    ['Noter Cengiz’i izledin; Kerem çantayı geri itti.', 'k6_noter_takip'],
    ['Gece Leyla ağlayarak aradı: bürosu yanıyor.']],
  gorevler: [
    { id: 'e7_kul', ad: 'Kül olan arşiv', alt: 'Bir büro yandı, bir kadın kurtuldu. Kurtulanın neyi kurtardığını bul.',
      adimlar: [{ id: 'merdiven', ad: 'Merdivendeki kadına bak' }, { id: 'buro', ad: 'Yanık büroda tur at' }, { id: 'hastane', ad: 'Leyla’yı hastanede dinle' },
        { id: 'tuna', ad: 'Behram’ı otuz ikinci katta bul' }, { id: 'eczane', ad: 'Eczanenin gecesine karar ver' }], gerek: 3,
      odul: { guven: { ilgaz: +1 }, not: 'Ilgaz bunu beğendi ♥ · ipucu: demir yanmaz, ama taşınır.' } }],
  nodes: {

  h0: { set: 'avukat_burosu', mood: 'yangin', soguk: true, lines: [
    [N, 'Bir mermer merdiven, baştan aşağı is ve su. İtfaiye hortumları basamaklardan yılan gibi iniyor.'],
    [N, 'Merdivenin ortasında bir kadın oturuyor, omzunda gri bir battaniye. Topuzu bozulmamış.'],
    [N, 'Ayakkabıları pırıl pırıl.']],
    next: 'h1' },

  h1: { set: 'avukat_burosu', mood: 'yangin', bolum: 'Bölüm 7 · Kül Olan Arşiv', on: ['leyla'], lines: [
    [N, 'Gece yarısı. Aksoy Ekspertiz’in eski apartmanı. Üçüncü katın camlarından duman çıkıyor; sokak su, hortum ve mavi ışıkla dolu.'],
    [N, 'Leyla merdivenin ortasında. Yüzünde tek bir is lekesi, sol yanağında. Sağ eli battaniyenin altından çıkıyor; avucunun ortasında para büyüklüğünde kırmızı bir yanık.'],
    ['leyla', 'Geldin. Arşivim gitti. Yirmi iki yıl. Bütün dosyalar, bütün fotoğraflar.'],
    ['leyla', 'Saat onda geri döndüm, bir dosya unutmuştum. Kapıyı açtım, duman. Arşiv rafına uzandım, bir şey kurtarayım diye. Elim...'],
    [N, 'İtfaiye çavuşu yukarıdan sesleniyor: “Üçüncü kat hâlâ sıcak! Kimse çıkmasın!” Merdiven baştan aşağı ıslak, kapkara.'],
    [N, 'Leyla’nın parmak uçları tertemiz. Topuzunda tek bir tel yerinden oynamamış.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Geçmiş olsun.', y: 0, cevap: 'Geçmedi. Yirmi iki yıl geçmez.' }, { t: '(yanına diz çök)', y: 0 }] }],
    next: 'h1x' },

  h1x: { set: 'avukat_burosu', mood: 'yangin', on: ['leyla'], soru: 'Ne yapacaksın?', lines: [
    [N, 'Yukarıda bir cam patlıyor. Çavuş birine bağırıyor: “Arşiv odası! Bir raf kurtulmuş olabilir!”'],
    [N, 'Leyla battaniyeyi omzuna çekiyor. Sana bakıyor; bir şey bekliyor.']],
    sure: 10, ipucu: 'Bu merdivende üç şey var: bir kadın, bir duman ve bir çift ayakkabı. Hepsine birden bakamazsın.',
    choices: [
      { t: 'Gözünü Leyla’nın yüzünden indir: ayakkabılarına bak', to: 'h1b', set: 'k7_yangin_ayakkabi', delil: 'ayakkabi', guven: { zeynep: +1 }, adim: 'e7_kul.merdiven',
        buyuk: 'Yangın merdiveninde Leyla’nın ayakkabılarına baktın.' },
      { t: 'Çavuşun yanından geç, dumanlı merdivenden üçüncü kata çık: bir dosya kurtar', to: 'h1b', set: 'k7_yangin_dosya', delil: 'mor_damga', guven: { cemil: +1 }, adim: 'e7_kul.merdiven',
        buyuk: 'Leyla’nın yanan arşivinden bir dosya kurtardın.' },
      { t: 'Leyla’nın yanına otur, battaniyeyi omzuna geri koy: “Anlatın. Baştan.”', to: 'h1b', set: 'k7_yangin_teselli', varsayilan: true, guven: { zeynep: -1 },
        buyuk: 'Yangın gecesi Leyla’nın yanında oturdun. Sana güveniyor.' }] },

  h1b: { set: 'avukat_burosu', mood: 'yangin', on: ['leyla', 'zeynep'], lines: [
    [N, 'Ayakkabılar boyalı, bağcıkları bağlı. Tabanları kupkuru. Merdiven baştan aşağı is ve su; bir kadın dumanın içinden bu basamaklarla inmiş olsa ayakkabısında bir iz kalırdı.', 'k7_yangin_ayakkabi'],
    [N, 'Cemil Amir’in sesi aklında: bir dükkân soyulunca önce sahibinin ayakkabısına bak.', 'k7_yangin_ayakkabi'],
    [N, 'Montunu başına geçirip merdivene atılıyorsun. Duman gözlerini yakıyor. Arşiv odasında kapı yarı erimiş; yerde yanmamış tek bir klasör.', 'k7_yangin_dosya'],
    [N, 'Klasörün üstünde: Teminat, Saffet Ilgın, Zümrüt Takım. İçinde cetvelli bir stüdyo fotoğrafı; arkasında yarım bir mor damga.', 'k7_yangin_dosya'],
    [N, 'Leyla’nın yanına oturuyorsun. Battaniyeyi omzuna geri koyuyorsun. Leyla bir süre konuşmuyor; sonra başını omzuna yaslıyor.', 'k7_yangin_teselli'],
    ['leyla', 'Babam derdi ki her şey yanar kızım, insan yanmaz. Yalan söylemiş. İnsan da yanıyor.', 'k7_yangin_teselli'],
    [N, 'Zeynep merdivenin başında beliriyor, yüzü gergin. İtfaiye çavuşu arkasında.']],
    next: 'h1c' },

  h1c: { set: 'avukat_burosu', mood: 'yangin', on: ['leyla', 'zeynep'], lines: [
    [N, 'Sağlık ekibi Leyla’yı sedyeye almak istiyor. Leyla kalkıyor, sedyeye değil ambulansın basamağına oturuyor.'],
    ['leyla', 'Arşivde Behram’ın dosyası vardı. Tuna Yapı’nın bütün ekspertizleri. Hepsi gitti. Biri bunu istedi.'],
    [N, 'Leyla kolundan tutuyor; sargısız eliyle, sıkı. Parmakları serin.'],
    ['leyla', 'Kimseye söyleme. Zeynep Hanım’a bile. Ağabeyi Tuna Yapı’nın avukatı. Biliyorsun, değil mi?'],
    ['zeynep', 'Leyla Hanım, ambulans bekliyor.'],
    [N, 'Leyla Zeynep’e bakıp gülümsüyor. Ambulansın kapısı kapanırken topuzu hâlâ yerinde.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Behram mı istedi?', y: 0, cevap: 'Kim bilir. Ben bir şey demedim.' }, { t: '(kolunu çekme)', y: 0 }] }, { satir: 3, secenekler: [{ t: 'Biliyorum.', y: 0, cevap: 'İyi. Bilen polis yaşar.' }, { t: '(Zeynep’e bak)', y: 1 }] }],
    next: 'h2' },

  h2: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], lines: [
    [N, 'Sabah beş. Yangın sönmüş. Üçüncü kat kül, su ve sıcak demir kokuyor. Çavuş fenerini arşiv rafına tutuyor.'],
    [N, '“Yangın buradan başlamış” diyor. “Arşiv rafından. Hızlandırıcı var; benzin değil, daha temiz bir şey.”'],
    [N, '“Bir de şu: cam ısıdan dışarı patlamış. İçeride şişe kalıntısı yok. Usta işi ama usta da camı unutmuş.”'],
    ['zeynep', 'Leyla Hanım arşive uzandığını söylüyor. Elini bir şey kurtarmaya çalışırken yakmış.'],
    [N, 'Çavuş omuz silkiyor. “Raftan bir şey kurtarmaya çalışan elin parmak uçları yanar, komiserim” diyor. “Avucun ortası değil.”']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Kurtarmış mı?', y: 0, cevap: 'Bir şey kurtarmadı. Ya da biz bilmiyoruz.' }, { t: '(rafa bak)', y: 0 }] }],
    next: 'g7ara' },

  // Mini oyun (ara): yanık büroda tur.
  g7ara: { set: 'apartman', lines: [
    [N, 'Çavuş aşağı iniyor. Zeynep telefonda. Kül olmuş bir oda, bir fener ve birkaç dakika.']],
    ipucu: 'Yanan bir odada yanmamış olan şey konuşur. Şömineye, yere, duvara bak.',
    oyun: { tur: 'ara', soru: 'Yanık büroda ne var?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin isli mermerinde temiz, dikdörtgen bir iz. Otuz iki santime yirmi sekiz. Yangından önce buradan ağır bir şey kaldırılmış.' },
        { yer: 'hali', ad: 'Post halı', t: 'Post halının ortası yanmış, kenarları ıslak. Ama kapıdan şömineye giden yolda tek bir ayak izi yok; kimse dumanın içinde yürümemiş.' },
        { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının yanındaki çivi boş. Yirmi yıllık o gazete kupürünün çerçevesi yangından önce indirilmiş.' },
        { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervaz isten simsiyah olmuş. Sokaktan itfaiye aracının motoru hâlâ duyuluyor.' },
        { yer: 'fincan', ad: 'Şöminedeki mumlar', bos: true, t: 'Erimiş mumların arasında kırık bir kahve fincanı. Leyla Hanım’ın değil; sekreterin, kenarında ruj izi var.' }],
      sonucMetni: { tamam: 'Bir raftan bir şey, bir duvardan bir kupür. İkisi de yangından önce gitmiş.', eksik: 'Zeynep seni çağırıyor. Kül bekler, Leyla beklemez.' } },
    choices: [
      { t: 'Yanık büroyu taradın.', to: 'h2n', sonuc: 'tamam', set: 'g7_buro_tam', guven: { zeynep: +1 }, adim: 'e7_kul.buro' },
      { t: 'Büroya şöyle bir baktın.', to: 'h2n', set: 'g7_buro_yarim' }] },

  // Ek sahne: sekreterin çantası (yan karakter). Ajanda h2b'de ve h3x'te karşılık bulur.
  h2n: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], soru: 'Nesrin Hanım’ın çantası ne olacak?', lines: [
    [N, 'Merdivende yaşlı bir kadın bekliyor, elinde bir mendil. Leyla’nın sekreteri Nesrin Hanım; yirmi yıldır bu büroda.'],
    [N, '“Çantam masamda kaldı” diyor. “Tansiyon ilacım, evin anahtarı, bir de ajandam. Çavuş beni yukarı bırakmıyor.”'],
    [N, 'Nesrin Hanım’ın masası arşiv odasının kapısının hemen yanında. Isıdan kabarmış, ıslak ama yanmamış. Çantanın sapı sandalyenin arkasından sarkıyor.'],
    ['zeynep', 'Olay yerinden bir şey çıkarmak yasak. Ama kadını ilaçsız da bırakamayız. Sen bilirsin.']],
    ipucu: 'Bir çanta, bir yaşlı kadın ve bir kural. Kural seni korur; çanta onu.',
    choices: [
      { t: 'Yukarı çık, çantayı kül içinden al, Nesrin Hanım’ın eline ver', to: 'g7sira', set: 'g7_nesrin_canta' },
      { t: '“Çavuş getirsin Nesrin Hanım. Ben olay yerine dokunamam.”', to: 'g7sira', set: 'g7_nesrin_bekle' }] },

  // Mini oyun (sıra): yangın gecesinin saatleri. Sonucu h3x'te Leyla'nın anlattığıyla çarpışır.
  g7sira: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], lines: [
    ['zeynep', 'Leyla Hanım’ın anlattığını, Nesrin Hanım’ın anlattığını, çavuşun söylediğini yan yana koyalım. Saat saat.'],
    [N, 'Zeynep defterini dizine açıyor, yeşil kalemin kapağını dişliyor ve sana uzatıyor.']],
    ipucu: 'Öğlenden gece yarısına: önce paket gelir, sonra Leyla çıkar, sonra geri döner. Yangın ondan sonra.',
    oyun: { tur: 'sira', soru: 'Yangın gününü saat saat sırala.', hata: 3,
      kartlar: ['Öğlen bereli bir adam paket bırakıyor', 'Akşam dokuzda Leyla büroyu kilitleyip çıkıyor', 'Saat onda Leyla “bir dosya için” geri dönüyor',
        'Arşiv rafı tutuşuyor', 'Cam ısıdan sokağa patlıyor', 'Leyla merdivende, ayakkabıları kuru'],
      sonucMetni: { dogru: 'Zeynep dokuzla onun arasına bir çizgi çekiyor. “Bir saat” diyor. “Bir daktiloyu aşağı indirmeye yeter.”', yanlis: 'Zeynep defteri kapatıyor. “Saatler birbirine girdi. Sonra yine bakarız.”' } },
    choices: [
      { t: 'Yangın gününü doğru sıraladın.', to: 'h2b', sonuc: 'dogru', set: 'g7_saat_dogru' },
      { t: 'Saatler karıştı.', to: 'h2b', set: 'g7_saat_karisik' }] },

  h2b: { set: 'avukat_burosu', mood: 'safak', delil: 'daktilo_izi', on: ['zeynep'], soru: 'Zeynep’e ne diyeceksin?', lines: [
    [N, 'Nesrin Hanım çantasını göğsüne bastırıyor. Ajandasını açıp bir sayfayı gösteriyor: “Dün, 12.40. V. paket getirdi. L. H. kendisi imzaladı.”', 'g7_nesrin_canta'],
    [N, 'Çavuş çantayı yarım saat sonra indiriyor. Ajanda sırılsıklam; dünün sayfası mavi bir mürekkep gölü.', 'g7_nesrin_bekle'],
    [N, 'Nesrin Hanım sesini alçaltıyor. “Rafta babasının daktilosu dururdu” diyor. “Yeşil bir Olympia. Fahri Bey’den kalma. Kimseye dokundurmazdı. Daktilo yanmaz, demirdir. Nerede?”'],
    [N, '“Leyla Hanım dün akşam dokuzda çıktı. Yirmi yılda ilk kez gece geri döndü. Öğlen bereli bir adam bir paket bırakmıştı.”'],
    [N, 'Nesrin Hanım mendilini büküyor. “Babasının dükkânını hiç anlatmazdı” diyor. “Bir kere sordum, bir hafta benimle konuşmadı.”'],
    ['zeynep', 'Bereli. Vedat. Daktilo yok. Arşiv yandı. Leyla Hanım’dan şüpheleniyor musun?']],
    ipucu: 'Bir şüpheyi söylemek onu gerçek yapar. Söylemezsen bir süre daha seninle kalır.',
    choices: [
      { t: '“Evet komiserim. Şüpheleniyorum. Henüz kanıtım yok.”', to: 'h3', set: 'leyla_supheli', guven: { zeynep: +1 } },
      { t: '“Henüz değil. Önce Behram’ı görmek istiyorum.”', to: 'h3', set: 'leyla_bekle', guven: { cemil: +1 } }] },

  h3: { set: 'avukat_burosu', mood: 'safak', on: ['zeynep'], lines: [
    ['zeynep', 'Ben de. Ama müdüre bunu söylersek ikimizi de kapı dışarı eder. Kanıt. Bir tane, sağlam.', 'leyla_supheli'],
    ['zeynep', 'Behram. Peki. Ben Leyla’yı izlerim, sen Behram’a git.', 'leyla_bekle']],
    next: 'h3z' },

  // Ek sahne: 6. bölümdeki noter kararının karşılığı. Seçim h3b'de Leyla'nın tepkisini değiştirir.
  h3z: { set: 'sokak', on: ['zeynep'], soru: 'Leyla’nın karşısına ne götüreceksin?', lines: [
    [N, 'Hastaneye Zeynep’in arabasıyla gidiyorsunuz. Zeynep kırmızı ışıkta bile gözünü yoldan ayırmıyor. Torpidodaki telefonu iki kez titriyor; ikisinde de bakmıyor.'],
    ['zeynep', 'Noterin çantasındaki zümrüt delil odasında. Fotoğrafı telefonunda. Bahçeli, gerçek. Bir eksper bunu bir bakışta tanır.', 'k6_noter_yakala'],
    ['zeynep', 'Kerem o çantayı geri itti. Aklımdan çıkmıyor. Altı yıldır ilk kez bir şeye hayır dedi.', 'k6_noter_takip'],
    ['zeynep', 'Leyla Hanım’a bir şey göstereceksen göster. Ama elini değil, yüzünü izle.']],
    ipucu: 'Bir eksperin önüne ne koyarsan ona bakar. Hiçbir şey koymazsan sana bakar.',
    choices: [
      { t: 'Zümrüdün fotoğrafını aç: “Bunu göstereceğim komiserim.”', to: 'h3a', if: 'k6_noter_yakala', set: 'g7_zumrut_goster' },
      { t: '“Kerem’in çantayı geri ittiğini söyleyeceğim. Bakalım ne diyecek.”', to: 'h3a', if: 'k6_noter_takip', set: 'g7_kerem_soyle' },
      { t: '“Hiçbir şey göstermeyeceğim. Bırakalım o anlatsın.”', to: 'h3a', set: 'g7_leyla_anlatsin' }] },

  h3a: { set: 'hastane', on: ['leyla'], lines: [
    [N, 'Öğlen. Hastanenin üçüncü katı, tek kişilik bir oda. Leyla yatakta, sağ eli sargılı. Komodinde kocaman bir beyaz lilyum demeti; kartında Tuna Yapı.'],
    ['leyla', 'Geldin mi? İyi. Sana bir şey göstereceğim. Kimseye göstermedim.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Nasılsınız?', y: 0, cevap: 'Yanmış bir eksper nasıl olur? İyi.' }, { t: '(lilyumlara bak)', y: 0 }] }],
    next: 'h3x' },

  h3x: { set: 'hastane', on: ['leyla'], soru: 'Leyla’ya ne soracaksın?', lines: [
    [N, 'Leyla sol eliyle telefonunu uzatıyor. Ön ödemeli bir hattan gelen bir mesaj, yangından üç gün önce: “Fazla konuşuyorsun eksper hanım.”'],
    ['leyla', 'Ben bir şey biliyorum. Bu yangınları kimin yaptırdığını. Bir liste yaptım, aklımdan yazdım. Behram Tuna. Müdür Hikmet. Belki başkaları.'],
    [N, 'Kâğıtta iki isim. Eksper adı yok. Sigortacı adı yok.'],
    [N, 'Dokuzla on arası, Zeynep’in defterindeki o bir saat. Leyla o saatten hiç söz etmiyor.', 'g7_saat_dogru'],
    [N, 'Aklında Nesrin Hanım’ın ajandası: 12.40, V., paket. Leyla bir paketten hiç bahsetmiyor.', 'g7_nesrin_canta'],
    ['leyla', 'Noteri duydum. Ne yazık. Sen bana söylediğinde Cengiz Bey’i aramayı düşünmüştüm.', 'k6_leyla_soyle'],
    ['leyla', 'Noteri duydum. Masa başı demiştin. Masa başında çok iş çıkarıyorsun.', 'k6_leyla_yalan']],
    ipucu: 'Bu kadın sana iki isim verdi. Sen de ona bir soru soracaksın; ya onun listesini ya onun eşyasını.',
    choices: [
      { t: 'Listeyi katla, cebine koy: “Behram’ı bugün göreceğim Leyla Hanım.”', to: 'h3b', set: 'behram_hedef', guven: { cemil: +1 }, adim: 'e7_kul.hastane' },
      { t: 'Listeyi bırak: “Babanızın daktilosu nerede Leyla Hanım?”', to: 'h3b', set: 'leyla_soru', guven: { zeynep: +1 }, adim: 'e7_kul.hastane' }] },

  h3b: { set: 'hastane', on: ['leyla'], lines: [
    ['leyla', 'Git. Dikkatli ol. Behram kibar bir adamdır. Kibar adamlardan kork.', 'behram_hedef'],
    [N, 'Leyla’nın yüzü bir saniye kıpırdamıyor. Sonra gülümsüyor.', 'leyla_soru'],
    ['leyla', 'Daktilo mu? Geçen ay tamire verdim. Ş tuşu takılıyordu. Beyoğlu’nda bir usta. Adını hatırlamıyorum, ilaçlar.', 'leyla_soru'],
    [N, 'Ş tuşu takılıyordu. Kimse ona ş harfinden söz etmedi.', 'leyla_soru'],
    [N, 'Çıkmadan telefonu uzatıyorsun: noterin çantasındaki zümrüt. Leyla bir saniye bakıyor. “Bahçeli” diyor. “Eski kesim, çarşı işi.” Fotoğrafta ölçek yok, ama taşın boyunu biliyor gibi konuşuyor.', 'g7_zumrut_goster'],
    ['leyla', 'Kerem Bey çantayı geri mi itmiş? Demek o da korkuyor. Korkan adamdan iyi avukat olmaz.', 'g7_kerem_soyle'],
    [N, 'Bir şey göstermiyorsun. Leyla da bir şey sormuyor; telefonunu alıp ekranını komodine ters çeviriyor.', 'g7_leyla_anlatsin'],
    [N, 'Leyla gözlerini kapatıyor. Hemşire içeri giriyor, serumu kontrol ediyor.']],
    next: 'h3c' },

  h3c: { set: 'hastane', on: ['selin', 'ilgaz'], lines: [
    [N, 'Koridorda kırmızı montlu biri bekliyor: Selin. Elinde telefonu; ekranda büyütülmüş bir fotoğraf.'],
    ['selin', 'Golf fotoğrafını hatırlıyor musunuz? Arkadaki arabadaki kadın. Bütün gece büyüttüm, netleştirdim.'],
    [N, 'Bulanık bir yüz, koyu bir gözlük, sıkı bir topuz. Yakasında küçük, altın bir şey parlıyor; bir çiçek. Lale.'],
    ['selin', 'Yüzü yok. Ama topuzu var. Bu şehirde kaç kişi golf arabasında topuzla oturur?'],
    ['selin', 'Beni dışarıda tuttunuz ama ben yine de geldim. Bir gün bana teşekkür edersiniz.', 'k5_selin_sus'],
    [N, 'Koridorun öbür ucunda bir eczane poşetiyle Ilgaz bekliyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Göster.', y: 1, cevap: 'İşte. Netleştirdikçe daha çok kayboluyor.' }, { t: '(telefona eğil)', y: 0 }] }, { satir: 3, secenekler: [{ t: 'Bir kişi.', y: 1, cevap: 'Bir kişi. Ben de öyle düşünüyorum.' }, { t: 'Herkes olabilir.', y: -1, cevap: 'Olabilir. Ama değil.' }] }],
    next: 'h4' },

  h4: { set: 'hastane', on: ['ilgaz'], soru: 'Ilgaz’dan ne isteyeceksin?', lines: [
    ['ilgaz', 'Hastanenin eczanesine ilaç getirdim. Sonra senin burada olduğunu duydum. Bütün hastane eksperi konuşuyor.'],
    [N, 'Telefonundaki fotoğrafı gösteriyorsun: Leyla’nın avucu, ortasında yuvarlak bir yanık. Ilgaz fotoğrafı büyütüyor.'],
    ['ilgaz', 'Bu yanık bir şeye uzanırken olmaz. Uzanan elin parmak uçları yanar. Bu, sıcak bir şeyi avucunun ortasında tutan bir elin yanığı. Bilerek.'],
    ['ilgaz', 'Ya da biri bir kibriti, bir çakmağı avucunda söndürmüş. Acıya dayanabilen biri.'],
    [N, 'Ilgaz telefonu geri veriyor. Elleri hafifçe titriyor; fark ettirmemeye çalışıyor.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Emin misin?', y: 0, cevap: 'Bu tezgâhın arkasında büyüdüm, çok yanık sardım. Eminim.' }, { t: '(fotoğrafa bak)', y: 1 }] }],
    ipucu: 'Ilgaz bir şey biliyor ve korkuyor. Ondan bunu yazmasını istersen dosyaya girer; istemezsen onu korursun.',
    choices: [
      { t: '“Bunu bir kâğıda yaz Ilgaz. İmzala. Bilirkişi gibi.”', to: 'h4b', set: 'ilgaz_yanik', guven: { zeynep: +1 } },
      { t: 'Elini titreyen elinin üstüne koy: “Eve git. Uyu. Bugün bu dosyadan uzak dur.”', to: 'h4b', set: 'ilgaz_koru', guven: { ilgaz: +1 } }] },

  h4b: { set: 'hastane', on: ['ilgaz'], lines: [
    [N, 'Ilgaz bir peçete çekip yazıyor; küçük, düzgün harflerle. Altına imza atıyor. Üstüne bir kelime: “Rapor.”', 'ilgaz_yanik'],
    ['ilgaz', 'İlk bilirkişi raporum. Bir peçeteye. Babaannem görse gülerdi.', 'ilgaz_yanik'],
    ['ilgaz', 'Uzak durmak mı? Ben eczanedeyim. Eczane mahallenin ortasında. Ama peki. Bugün rafları düzeltirim.', 'ilgaz_koru'],
    [N, 'Ilgaz elini çekmiyor. Bir süre koridorda öyle duruyorsunuz.', 'ilgaz_koru'],
    [N, 'Telefonun titriyor. Tuna Yapı’dan bir mesaj: “Behram Bey sizi bugün saat dörtte otuz ikinci katta bekliyor.”'],
    [N, 'Sen istemeden randevun verilmiş.']],
    next: 'h4c' },

  h4c: { set: 'kuzguncuk', mood: 'safak', on: ['nuri', 'husnu'], lines: [
    [N, 'Öğleden sonra iki. Tuna Yapı’ya gitmeden yokuşa uğruyorsun. Nuri Amca kapının önünde, gazete dizinde; manşette yanan büro.'],
    ['nuri', 'Yangın yangını çağırır evlat. Bir mahallede bir kapı yandı mı, sırası gelir hepsinin.'],
    ['husnu', 'Eksper hanım mı? Kibar kadındı. Bir kere buraya geldi, Nuri’nin evine baktı. Çok güzel ev dedi. Lavanta kokuyordu.'],
    [N, 'Nuri Amca gazeteyi katlıyor. “Ne zaman geldi?” diye soruyorsun. Hüsnü düşünüyor.'],
    ['husnu', 'Bilezik meselesinden bir ay önce. Ekspertiz yapıyorum dedi. Kimin için, demedi.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Buraya mı geldi?', y: 1, cevap: 'Geldi. Simit bile aldı, parasını tam verdi.' }, { t: '(Nuri Amca’ya bak)', y: 0 }] }],
    next: 'h4d' },

  // Ek sahne (gündelik, komik): Tuna Yapı'nın galoşu. h5'te Behram'ın ayakkabı sözü buna göre değişir.
  h4d: { set: 'apartman', on: [], soru: 'Galoşu giyecek misin?', lines: [
    [N, 'Tuna Yapı’nın lobisi baştan aşağı mermer. Resepsiyondaki genç kadın yakana bir kart iliştiriyor: “Tuna Yapı Ailesine Hoş Geldiniz.”'],
    [N, 'Sonra tezgâhın altından bir çift mavi naylon galoş çıkarıyor. “Örnek dairenin halıları İtalyan” diyor. “Behram Bey bu konuda çok hassastır.”'],
    [N, 'Ayakkabılarının kenarında hâlâ dün geceden kalma kül var. Arkanda bir kurye galoşlarını giymiş, elinde koca bir çiçek sepetiyle tek ayak üstünde sekiyor; sepetteki kart yine Tuna Yapı’nın.']],
    ipucu: 'Bir çift naylon galoş. Giyersen misafirsin, giymezsen polis.',
    choices: [
      { t: 'Galoşları giy, kartı düzelt, asansöre bin', to: 'h5', set: 'g7_galos' },
      { t: '“Polisim hanımefendi. Halıya dikkat ederim.” Galoşsuz bin', to: 'h5', set: 'g7_galossuz' }] },

  h5: { set: 'apartman', on: ['behram'], lines: [
    [N, 'Saat dört. Tuna Yapı’nın örnek dairesi, otuz ikinci kat. Duvarlar cam, aşağıda Boğaz bir harita gibi.'],
    [N, 'Salonun ortasında büyük bir maket: sahil boyunca kuleler, havuzlar. Çınaraltı yokuşunda mavi bir parselin üstünde kırmızı bir etiket: Rezerve.'],
    ['behram', 'Hoş geldiniz. Çay mı, kahve mi? Siz çay içersiniz, bilirim. Cemil Bey’in ekibindesiniz.'],
    ['behram', 'Galoş giymişsiniz, sağ olun. Bir tek sigortanın eksperi galoş istemezdi. Kendi galoşunu çantasında getirirdi. Titiz kadın.', 'g7_galos'],
    [N, 'İtalyan halıda iki gri ayak izi kalıyor. Behram bakıyor, bir şey demiyor. “Leyla Hanım buraya hep tertemiz ayakkabıyla gelir” diyor sonra. “Hep.”', 'g7_galossuz'],
    ['behram', 'Açık konuşayım. Ben alıcıyım. Yedi evin hepsini aldım. Kâğıtları doğru, mühürleri doğru. Bana kâğıt gelir, ben öderim.'],
    ['behram', 'Bir tek şey tuhaf. Her alışta bir taş istendi benden. Bir zümrüt. Hanımefendi böyle isterdi. Para değil, taş.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Çay.', y: 0, cevap: 'Bilirim. İnce belli.' }, { t: '(maketi izle)', y: 0 }] }],
    next: 'h5x' },

  h5x: { set: 'apartman', delil: 'egri_s', on: ['behram'], soru: 'Behram’a ne diyeceksin?', lines: [
    [N, 'Behram masadan bir zarf alıp uzatıyor. İçinde daktilolu bir mektup: “Sermet Karan’ın kapısı kapanacaktır.” Altta küçük yeşil bir nokta.'],
    [N, 'Her ş satırdan bir saç teli yukarıda. Kâğıt lavanta kokuyor. Tarih: Sermet kaybolmadan bir gün önce.'],
    ['behram', 'Bunu polise vermek istedim. Kerem bekle dedi. Ben de bekledim. Şimdi veriyorum. Ben ev alırım, adam kaybettirmem.'],
    ['behram', 'Müdüre verdiğim zarf mı? Torununun okul taksidi. Hikmet eski dostumdur. Ayıp mı?']],
    ipucu: 'Bu adam her şeyi doğru söylüyor gibi. Ya ona bir rol teklif edersin ya da bildiğini masaya koyarsın.',
    choices: [
      { t: '“Tanık olun Behram Bey. Alıcı olduğunuzu söyleyin; satıcıyı bize verin.”', to: 'h5b', set: 'behram_anlasma', guven: { cemil: +1 }, adim: 'e7_kul.tuna' },
      { t: '“Müdüre verdiğiniz kahverengi zarfı ben de gördüm. Selin Hanım da gördü.”', to: 'h5b', set: 'behram_tehdit', guven: { zeynep: +1 }, adim: 'e7_kul.tuna' }] },

  h5b: { set: 'apartman', on: ['behram'], lines: [
    ['behram', 'Tanık. Olurum. Ama satıcıyı ben tanımıyorum. Yalnızca mektuplarını tanıyorum. Bir de kokusunu.', 'behram_anlasma'],
    ['behram', 'Selin Hanım her şeyi görür. Görsün. Benim saklayacak bir şeyim yok, yalnızca utanacak bir şeyim var.', 'behram_tehdit']],
    next: 'h5c' },

  h5c: { set: 'apartman', on: ['behram', 'kerem'], lines: [
    [N, 'Kapı açılıyor; Kerem içeri giriyor. Seni görünce durmuyor, Behram’ın yanına yürüyüp mektuba bakıyor.'],
    ['kerem', 'Bunu verdin demek. İyi. Bekle demiştim ama doğrusu buydu. Bu mektubu getiren zarfı ben açtım. Zarfın içinde bir şey daha vardı: yeşil bir kese, içi boş.'],
    [N, 'Kerem’in kaşlarının arasındaki çizgi derin. Dosyada sana ilk kez doğru bir şey veriyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Boş mu?', y: 0, cevap: 'Boş. Bir taş için yapılmış bir kese. Taş başka yere gitmiş.' }, { t: '(Kerem’in kaşına bak)', y: 1 }] }],
    next: 'h5d' },

  // Ek sahne (komplikasyon): müdür Tuna Yapı ziyaretini duymuş. Cevap h7'de Ilgaz'ın ağzından geri döner.
  h5d: { set: 'sokak', mood: 'gece', on: ['mudur'], soru: 'Müdüre ne diyeceksin?', lines: [
    [N, 'Akşam yedi. Tuna Yapı’nın döner kapısından çıkar çıkmaz telefonun çalıyor. Müdür Hikmet.'],
    ['mudur', 'Behram Bey’in otuz ikinci katında ne işin vardı çaylak? Behram Bey beni aradı. Çok kibar aradı. Kibar aranmaktan hoşlanmıyorum.'],
    ['mudur', 'Bir cümleyle anlat. İki cümle kurarsan yalan söylüyorsundur.', 'k4_mudur_karsi'],
    ['mudur', 'Bana güveniyorsun, biliyorum. Ben de sana güveniyorum. O yüzden doğruyu söyle.', 'k4_mudur_sus'],
    [N, 'Arkanda bir otobüs kornaya basıyor. Cebindeki mektubun kenarı parmaklarına batıyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kibar aradıysa iyi.', y: 0, cevap: 'İyi değil çaylak. Kibar adam hesap sormaz, hesap keser.' }, { t: '(sus, dinle)', y: 0 }] }],
    ipucu: 'Müdürün masasına giden her kelime bir yere gider. Doğruyu söylersen kaydı olur; şaka yaparsan dedikodusu.',
    choices: [
      { t: '“Tanık ifadesi aldım müdürüm. Bir mektup verdi, yarın masanızda.”', to: 'h6', set: 'g7_mudur_dogru' },
      { t: '“Daire bakıyordum müdürüm. Otuz ikinci kat, deniz manzaralı.”', to: 'h6', set: 'g7_mudur_saka' }] },

  h6: { set: 'sokak', mood: 'gece', on: ['ilgaz'], soru: 'Kamerayı ne yapacaksın?', lines: [
    [N, 'Gece iki. Telefonun çalıyor: Ilgaz. Sesi sakin ama nefesi hızlı. “Gel.”'],
    [N, 'Eczanenin cam kapısı dışarıdan kırılmış. Kırıklar içeride, tezgâhın önünde. Ilgaz tezgâhın arkasında, önlüğü üstünde, elinde süpürge.'],
    [N, 'Tezgâhın üstünde kâğıt kayıklar dizili; yüz tane kadar. Kayıkların ortasına bir cam taş konmuş. Altında daktiloyla yazılmış bir kâğıt.'],
    [N, '“KAMERAYI KAPAT. TAŞ GİBİ SUS.”'],
    ['ilgaz', 'Kimse yaralanmadı. Ben yukarıdaydım, babaannemin evinde. Ses duydum, indim. Kimse yoktu. Bir de bu.'],
    ['ilgaz', 'Kamera sokağa bakıyor. İlk gecenin kaydı da, ondan sonrakiler de bende. Biri bunu biliyor.'],
    [N, 'Ilgaz süpürgeyi duvara dayıyor. Elleri titriyor; bu sefer saklamıyor.']],
    tepki: [{ satir: 4, secenekler: [{ t: 'İyi misin?', y: 1, cevap: 'İyiyim. Ellerim dışında.' }, { t: '(süpürgeyi al)', y: 1 }] }],
    ipucu: 'Kamera açık kalırsa biri bir daha gelir ve kayda girer. Kapanırsa Ilgaz güvende olur, sokak karanlıkta kalır.',
    choices: [
      { t: 'Ceketini çıkar, tezgâhın arkasındaki tabureye otur: “Kamera açık kalsın. Bu gece nöbet ikimizin.”', to: 'h6t', set: 'k7_kamera_acik', guven: { ilgaz: +1 }, adim: 'e7_kul.eczane',
        buyuk: 'Eczanenin kamerası açık kaldı. O gece nöbeti Ilgaz’la tuttun.' },
      { t: 'Kamerayı kapat, notu poşetle, Zeynep’i ara: “Ilgaz bu dosyadan çıkıyor.”', to: 'h6t', set: 'k7_kamera_kapat', guven: { zeynep: +1, ilgaz: -1 }, adim: 'e7_kul.eczane',
        buyuk: 'Eczanenin kamerasını kapattın. Ilgaz güvende, sokak karanlıkta.' }] },

  // Ek sahne (küçük gizem): kayıkların üstündeki cam taş. Karşılığı h8'de; 8. bölümün taşçısına bir adım.
  h6t: { set: 'sokak', mood: 'gece', on: ['ilgaz'], soru: 'Cam taşı ne yapacaksın?', lines: [
    [N, 'Cam taş kayıkların ortasında duruyor. Sermet’in arabasındaki taşın ikizi; aynı koyu yeşil, aynı eğik kenar. Biri onu buraya özenle, tam ortaya koymuş.'],
    ['ilgaz', 'Tezgâhın çekmecesinde babaannemin lupu var. İlaç kutularının son kullanma tarihine bakardı onunla.'],
    [N, 'Ilgaz çekmeceyi açıyor; lupun yanında yarım bir paket nane şekeri, bir de solmuş bir reçete. Lupu sana uzatırken elleri hâlâ titriyor.']],
    ipucu: 'Bir taş iki türlü konuşur: ya bir laboratuvarda ya bir lupun altında.',
    choices: [
      { t: 'Lupu al, taşı ışığa tut, dibine bak', to: 'h7', set: 'g7_tas_lup' },
      { t: 'Taşa dokunma; peçeteyle al, delil poşetine koy', to: 'h7', set: 'g7_tas_poset' }] },

  h7: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'zeynep?k7_kamera_kapat'], soru: 'Ilgaz’a anlatacak mısın?', lines: [
    [N, 'Tabureye oturuyorsun. Ilgaz camın kırıklarını süpürüyor, sonra yanına oturuyor. Kırık kapıdan soğuk giriyor; ikiniz de kalkmıyorsunuz.', 'k7_kamera_acik'],
    [N, 'Kamera kapanıyor. Zeynep yirmi dakikada geliyor, notu alıyor, kapıya bir devriye diktiriyor. Ilgaz bir şey demiyor; rafları düzeltiyor.', 'k7_kamera_kapat'],
    [N, 'Lupun altında taşın dibinde, bir toz tanesi kadar, kazınmış bir K duruyor. Nuri Amca’nın andığı, on yıl önce öldü denen taşçının harfi.', 'g7_tas_lup'],
    [N, 'Cam taş delil poşetinde, tezgâhın üstünde. Üstünden parmak izi çıkmayacağını ikiniz de biliyorsunuz.', 'g7_tas_poset'],
    ['ilgaz', 'Bu arada otuz ikinci katta daire bakıyormuşsun. Müdürün şoförü Hüsnü’ye söylemiş, Hüsnü bütün yokuşa. Polis maaşıyla, tebrikler.', 'g7_mudur_saka'],
    [N, 'Zeynep’ten mesaj: “Müdür Behram’ın mektubunu tutanağa geçirtti. Kızgın ama mührü bastı.”', 'g7_mudur_dogru'],
    ['ilgaz', 'Bir şey söyleyeyim mi? Leyla Hanım haftada bir şişe lavanta kolonyası alır, nakit. Yirmi yıldır. Bu hafta üç şişe aldı.'],
    ['ilgaz', 'Sen bir şey biliyorsun. Yüzünden okunuyor. Ama söylemiyorsun.']],
    ipucu: 'Ilgaz bu gece bir camını kaybetti. Ona her şeyi söylersen yükünü paylaşır; söylemezsen korursun.',
    choices: [
      { t: 'Her şeyi anlat: ayakkabı, raftaki iz, daktilo, ş harfi, lavanta', to: 'h8', set: 'leyla_anlatti', guven: { ilgaz: +1 } },
      { t: '“Henüz bilmiyorum Ilgaz. Bildiğim gün ilk sana söyleyeceğim.”', to: 'h8', set: 'ilgaz_sustu', guven: { zeynep: +1 } }] },

  h8: { set: 'sokak', mood: 'gece', son: true, on: ['ilgaz'], lines: [
    [N, 'Ilgaz dinliyor. Bir kere bile sözünü kesmiyor. Bitince gözlüğünü çıkarıp tezgâha bırakıyor.', 'leyla_anlatti'],
    ['ilgaz', 'Kolonyayı ben satıyorum ona. Yirmi yıldır. Babaannem satıyordu, şimdi ben.', 'leyla_anlatti'],
    ['ilgaz', 'İlk bana. Peki. Bekliyorum o zaman.', 'ilgaz_sustu'],
    [N, 'Saat üç otuz üç. Telefonun çalıyor. Gizli numara. Açıyorsun; nefes, rüzgâr, sonra bir ses. Sermet.'],
    ['sermet', 'Yaşıyorum. Rumelikavağı, İskele Arkası üç. Yanık bir ev. Vedat gündüz burada, gece gidiyor. Mektupları sakladım, hepsini.'],
    ['sermet', 'Barınakta yüzüme bakmıştınız. O yüzden sizi arıyorum.', 'k3_baskin_yuz'],
    ['sermet', 'Bir şey sorun kendinize. Her işin sonunda kim bir taş ister? Para değil, taş. Onu bulun.'],
    [N, 'Hat kesiliyor. Ilgaz’ın kayıklarından biri tezgâhtan düşüyor, kırıkların arasında yüzer gibi duruyor.'],
    [N, 'Zeynep’i arıyorsun. İlk çalışta açıyor; uyumuyormuş. “Rumelikavağı” diyorsun. Zeynep bir an susuyor. “Yarın gece” diyor. “Önce bir ölüyü dirilteceğiz.”']],
    gelecek: 'Sermet yaşıyor. Ama ondan önce ölü bir adam Nuri Amca’nın kapısının altından bir mektup bırakacak: on yıl önce gömülen taşçı Kirkor.' }
  }
};
