import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 2: "Zümrüt Takım"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Sabah mahalle Hurdacı Gani'yi suçlar. Saffet ifadesini değiştirir: dört milyonluk zümrüt takım da çalınmış; Sermet'in ona dört
// milyonluk icrası var. Koridorda Tarık'ın kaskı. Eksper Leyla: teminat iki ay önce üçe katlandı. Tapuda Nuri Amca'nın evi bir rehin
// formunun arkasından Sermet'e geçmek üzere; yokuşta altı ev daha. Ilgaz eczanenin kaydını getirir. Gece isimsiz bir mesaj:
// "Zümrüt dükkânın bodrumunda." Bodrum bir tuzaktır; çaylağın cebinden bir zümrüt küpe çıkar.
// Mekânlar: kuzguncuk (yokuş), resmi_daire (karakol, tapu), avukat_burosu (eksperin bürosu), mahzen (kuyumcunun bodrumu).
// Okunan önceki bayraklar: k1_nuri_*, k1_yangin_*, delil_toz_izi, delil_alarm, delil_kask, delil_rehin_kopya, delil_anahtar.
// Büyük kararlar: k2_gani_gozalti / k2_gani_dinle (m2) · k2_mesaj_cemil / k2_mesaj_zeynep / k2_mesaj_yalniz (m9).
// Mini oyunlar: e2ara yanık kapı (ara) · e2mesaj Zeynep yazıyor (sohbet) · m10 süreli karar.

export const cast = { gani: kadro.gani, leyla: kadro.leyla, sukran: kadro.sukran };

export const bolum2 = {
  start: 'e2soguk',
  onceki: [
    ['Nuri Amca’yı kelepçeyle karakola götürdün.', 'k1_nuri_kelepce'],
    ['Nuri Amca’yı kelepçesiz, kolunda götürdün.', 'k1_nuri_emanet'],
    ['Bileziği Nuri Amca’ya bıraktın; Saffet şikâyetten vazgeçti.', 'k1_nuri_birak'],
    ['Yanan eve daldın, rehin senedinin nüshasını kurtardın.', 'k1_yangin_ic'],
    ['Işıksız motorun peşine düştün; kırık bir vizör buldun.', 'k1_yangin_motor'],
    ['Yangında kalabalığı geri çektin. Kimse yanmadı.', 'k1_yangin_kalabalik'],
    ['Yanık kapıda bir not vardı: “Ev de bilezik gibi gider.”']],
  gorevler: [
    { id: 'e2_takim', ad: 'Zümrüt takım', alt: 'Bir bilezikle başlayan gece dört milyonluk bir takıma döndü. Kâğıtların peşine düş.',
      adimlar: [{ id: 'iz', ad: 'Yanık kapıya bir daha bak' }, { id: 'gani', ad: 'Gani’yi dinle' }, { id: 'saffet', ad: 'Saffet’i sıkıştır' },
        { id: 'tapu', ad: 'Tapudaki kâğıdı gör' }, { id: 'zeynep', ad: 'Zeynep’le yazış' }], gerek: 3,
      odul: { guven: { cemil: +1 }, not: 'Cemil Amir sana daha çok güveniyor · ipucu: bir kâğıdın iki yüzü olur.' } }],
  nodes: {

  e2soguk: { set: 'mahzen', mood: 'gergin', soguk: true, lines: [
    [N, 'Saat on bir. Taş tonozlu bir bodrum. Fenerin ışığı bir kutuya, kutunun üstündeki bir kâğıda vuruyor.'],
    [N, 'Arkanda demir kapı ağır ağır kapanıyor. Bir sürgü sesi.'],
    [N, 'Karanlıkta biri bağırmak için nefes alıyor.'],
    [N, 'Bu sabah yedide hâlâ yokuşta bir kapının dumanı tütüyordu.']],
    next: 'm1' },

  m1: { set: 'kuzguncuk', bolum: 'Bölüm 2 · Zümrüt Takım', on: ['husnu', 'cemil', 'gani'], lines: [
    [N, 'Sabah yedi. Hiç uyumadın; itfaiyenin suyu hâlâ kaldırım taşlarından aşağı süzülüyor. Mavi evin alt katı kapkara.'],
    [N, 'Cebindeki sarı kâğıt, rehin senedinin nüshası, hâlâ is kokuyor.', 'k1_yangin_ic'],
    [N, 'Delil poşetindeki kırık vizör parçası cebinde: beyaz şerit, yıldırımın ucu.', 'k1_yangin_motor'],
    [N, 'Bir teyze koluna dokunuyor: “Allah razı olsun.” Gece kalabalığı geri çektiğini bütün yokuş biliyor.', 'k1_yangin_kalabalik'],
    [N, 'Nuri Amca hâlâ karakolda; savcı dokuzda ifadesini alacak. Evinin bu hâlini henüz görmedi.', 'k1_nuri_kelepce'],
    [N, 'Nuri Amca komşunun bahçesindeki tahta masada, önünde bir bardak çay. Bir gecede on yaş yaşlanmış.', '!k1_nuri_kelepce']],
    next: 'm1h' },

  m1h: { set: 'kuzguncuk', on: ['husnu', 'cemil', 'gani'], lines: [
    [N, 'Yokuşun başında yirmi kişi var; herkes bir şey biliyor, kimse bir şey bilmiyor.'],
    ['husnu', 'Gani’ydi. Söylemesi bana düşmez ama Gani’ydi. Gece üçte o arka sokaktaydı. Kendi gözümle gördüm, çuvalıyla.'],
    [N, 'Yokuşun dibinde, hurda dolu sepetli eski bir kırmızı motorun yanında kalın, esmer bir adam kollarını kavuşturmuş duruyor. Kalabalık ona bakıyor, o kalabalığa.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Gördün mü Hüsnü Abi?', y: 0, cevap: 'Gördüm diyorum ya evlat. Yani... bir çuval gördüm.' }, { t: '(Gani’ye bak)', y: 0 }] }],
    next: 'm1x' },

  m1x: { set: 'kuzguncuk', on: ['husnu', 'cemil', 'gani'], soru: 'Ne yapacaksın?', lines: [
    ['cemil', 'Hurdacı Gani. İki sabıkası var. İkisi de bakır kablo. Kimsenin kapısını yakmadı bugüne kadar.'],
    [N, 'Balkondan bir kadın bağırıyor: “Gece Gani’nin motoru öttü, duydum!” Bir başkası: “Gani’nin motoru hep öter!” Kimi gülüyor, kimi kızıyor.'],
    ['cemil', 'Ne yapıyoruz çaylak? Herkes bize bakıyor. Mahalle, polis ne yapacak diye bekliyor.']],
    ipucu: 'Bir mahalle bir isim fısıldıyorsa ya doğrudur ya kolaydır.',
    choices: [
      { t: 'Doğruca Gani’ye yürü: “Gece üçte arka sokakta ne arıyordun?”', to: 'm2', set: 'gani_sert', guven: { zeynep: +1 } },
      { t: 'Önce mahalleyi dinle: Hüsnü’ye, teyzelere, pencerelere sor', to: 'm1b', set: 'mahalle_dinledi', guven: { cemil: +1 } }] },

  m1b: { set: 'kuzguncuk', on: ['husnu', 'cemil'], lines: [
    [N, 'Fırıncının çırağı gece üçte arka sokakta bir motor duymuş. “Yeni bir motordu. Sesi tiz. Gani Abi’ninki öksürür.”'],
    [N, 'Bakkalın karısı söylüyor: emlakçının adamları bir aydır yokuştaki her kapıyı çalıyormuş. “Nuri Amca’nın evi kaldı, o da kalmayacak dediler.”'],
    [N, 'Bisikletli bir çocuk sana bakıyor. “Ben gece kasklı bir abi gördüm. Kaskında şimşek vardı.” Annesi kolundan çekip içeri alıyor.'],
    ['cemil', 'Gani’nin kaskını gördün mü hiç Hüsnü? Ben gördüm. Ayva sarısı. Üstünde şimşek değil, kocaman bir çatlak var.']],
    next: 'm2' },

  m2: { set: 'kuzguncuk', on: ['gani', 'cemil'], soru: 'Gani’yi ne yapacaksın?', lines: [
    [N, 'Gani’nin önüne geliyorsun. Adam senden bir baş uzun; tulumunun cebinden bir pense ve yarım bir ekmek sarkıyor.'],
    ['gani', 'Bilirim ne diyeceğini. Mahalle söyledi değil mi? Gani yaptı. Her şeyi Gani yapar. Kar yağmazsa da Gani yaptı.'],
    ['gani', 'Gece üçte arka sokaktaydım, evet. Karton toplarım ben, fırın her gece un çuvallarının kartonunu atar. Ekmeğimi oradan çıkarırım.'],
    [N, 'Motor kırmızı. Ama yakından bakınca solmuş, güneşte yanmış, pembeye dönmüş bir vişne çürüğü. Çamurluk bantlı.'],
    ['gani', 'Ben oradayken biri koşarak geldi. Dükkânın arka kapısından. Kara kask, beyaz şerit. Yeni, parlak, kırmızı bir motora atladı, ışığını yakmadan gitti.'],
    [N, 'Yokuşun tepesindeki duvarın sıvasında taze, kırmızı bir sürtünme izi güneşte parlıyor. Gani’nin motoruyla o duvar arasında elli adım var.'],
    [N, 'Cemil Amir arkanda duruyor ve konuşmuyor; kararı sana bırakmış. Pencerelerdeki yüzler bekliyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kimse bir şey demedi.', y: 1, cevap: 'Demediler. Fısıldadılar. Daha kötü.' }, { t: '(sus, dinle)', y: 0 }, { t: 'Sen yaptın mı?', y: -1, cevap: 'Yapsam burada durur muydum polis?' }] }],
    ipucu: 'Kalabalığın istediği adamı vermek kolaydır. Ama kalabalık yarın da bu yokuşta olacak, Gani de.',
    choices: [
      { t: 'Gani’yi gözaltına al: “Karakolda konuşursun.”', to: 'm2b', set: 'k2_gani_gozalti', guven: { cemil: -1 },
        buyuk: 'Mahallenin istediği adamı, Gani’yi gözaltına aldın.' },
      { t: 'Eldiven tak, motorun boyasını duvardaki izle karşılaştır', to: 'm2b', set: 'k2_gani_dinle', delil: 'gani_boya', guven: { cemil: +1 }, adim: 'e2_takim.gani',
        buyuk: 'Kalabalığa rağmen Gani’yi dinledin. Gani bunu unutmayacak.' }] },

  m2b: { set: 'kuzguncuk', on: ['gani', 'cemil', 'husnu'], lines: [
    [N, 'Gani’nin bileklerine kelepçe takıyorsun. Kalabalıktan bir uğultu yükseliyor, sonra alkışa benzer bir şey.', 'k2_gani_gozalti'],
    ['gani', 'Tamam. Alışığım. Ama aklında olsun polis, o çocuk bu gece yine gelir.', 'k2_gani_gozalti'],
    [N, 'Cemil Amir bantlı çamurluğa, sonra tepedeki duvara uzun uzun bakıyor. Şapkasını düzeltip minibüse yürüyor.', 'k2_gani_gozalti'],
    [N, 'Duvardaki boya parlak, fabrikadan yeni çıkmış bir kırmızı. Gani’nin çamurluğu ise eldivende tebeşir gibi solgun bir vişne bırakıyor. İki ayrı renk, iki ayrı motor.', 'k2_gani_dinle'],
    ['gani', 'Söylemiştim. Sağ ol. Bu mahallede ilk kez biri bana bakıp da görüyor.', 'k2_gani_dinle'],
    ['gani', 'Bir şey daha. O çocuk koşarken bir şey düşürdü, arka sokaktaki tekir kaptı kaçtı. Parlıyordu.', 'k2_gani_dinle'],
    ['husnu', 'Bu mahallede üç motor var evlat. Biri de Saffet’in yeğeninde, Tarık’ta. Bir ay önce yepyeni bir motor aldı. Kırmızı.', 'k1_yangin_kalabalik'],
    [N, 'Telsizden Zeynep’in sesi geliyor: “Karakola gelin. Saffet ifadesini değiştirmek istiyor. Bunu dinlemek isteyeceksiniz.”']],
    next: 'e2ara' },

  // Mini oyun (ara): karakola gitmeden yanık kapıya bir daha bak.
  e2ara: { set: 'kuzguncuk', lines: [
    [N, 'Minibüse binmeden yanık kapıya bir daha bakıyorsun. Sabahın ışığında gece görmediğin şeyler var.']],
    ipucu: 'Not gitmiş ama notu kim asmışsa iz bırakmış. Kapıya, duvara, taşlara bak.',
    oyun: { tur: 'ara', soru: 'Yanık kapının önünde ne var?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'kapi', ad: 'Yanık kapı', t: 'Notun çivisi yerinde, kömür tahtanın ortasında pırıl pırıl. Çivi yangından sonra çakılmış.' },
        { yer: 'zemin', ad: 'Taş döşeme', t: 'Taşların arasındaki toprakta küçük, derin bir çukur: bir motorun yan ayağı. Gani’nin motorunun ayağı bantlı ve yassı; bu çukur sivri.' },
        { yer: 'pencere', ad: 'Pencere kepengi', t: 'İsli kepengin aralığından içerisi görünüyor: duvarda boş bir çerçeve çivisi. Nuri Amca’nın fotoğrafı orada asılıydı.' },
        { yer: 'sacak', ad: 'Balkon', bos: true, t: 'Balkonun demirinde bir güvercin tüneklemiş. Başka bir şey yok.' },
        { yer: 'duvar', ad: 'Saksıların dibi', bos: true, t: 'Saksıların dibinde ıslak kül ve itfaiyecilerin unuttuğu bir eldiven. İşe yarar bir şey yok.' }],
      sonucMetni: { tamam: 'Yangından sonra çakılmış bir çivi, sivri ayaklı yeni bir motor. Kapıyı yakan, notunu asmak için geri dönmüş.', eksik: 'Cemil Amir korna çalıyor. Kapı bekler; karakol beklemez.' } },
    choices: [
      { t: 'Yanık kapıda iz buldun.', to: 'm3a', sonuc: 'tamam', set: 'e2_iz', adim: 'e2_takim.iz' },
      { t: 'Kapıya şöyle bir baktın.', to: 'm3a', set: 'e2_iz_yok' }] },

  m3a: { set: 'resmi_daire', on: ['zeynep', 'nuri?k1_nuri_kelepce', 'gani?k2_gani_gozalti'], lines: [
    [N, 'Karakol sabah başka bir yer; sıralar dolu. Zeynep çay ocağının önünde, elinde kahve. İkinci bardağı sana uzatıyor.'],
    ['zeynep', 'Şekersiz. Herkes şekerli içer diye ben şekersiz alırım. Sen de alışırsın.'],
    ['nuri', 'Evimi söylemediler bana. Ama yüzlerinden anladım. Yandı mı {evlat}? Saniye’nin fotoğrafı da mı?', 'k1_nuri_kelepce'],
    [N, 'Nuri Amca savcılığa götürülürken bastonunu sana uzatıyor. “Tut şunu, dönünce alırım.”', 'k1_nuri_kelepce'],
    [N, 'Nöbetçi masasında bir poşet simit duruyor. Nuri Amca sabah bırakmış: “Çaylak polise.”', '!k1_nuri_kelepce'],
    ['gani', 'Ben buradayım komiser. Ben hep buradayım. O çocuk dışarıda.', 'k2_gani_gozalti'],
    ['zeynep', 'Müdür bey sabah aradı. Gece kuyumcu, sabah kundaklama, mahalle ayakta. Akşama kadar bir isim isteyecek.']],
    next: 'm3' },

  m3: { set: 'resmi_daire', on: ['saffet', 'zeynep', 'cemil'], soru: 'Saffet’e ne soracaksın?', lines: [
    [N, 'İfade odası gündüz daha küçük. Saffet bu sabah takım elbiseli: kravat sıkı, saç yağlı, elinde deri dosya.'],
    ['saffet', 'Komiser hanım, gece şoktaydım. Kafam yerinde değildi. Sabah envanter yaptım. Eksik var. Çok büyük eksik var.'],
    [N, 'Dosyadan bir fotoğraf çıkarıp masaya koyuyor: koyu yeşil kadife üstünde yedi büyük zümrütlü bir gerdanlık, bir çift küpe, bir yüzük.'],
    ['saffet', 'Zümrüt takım. Dedemden kalma. Ekspertiz değeri dört milyon. Gece onu da almışlar.'],
    ['zeynep', 'Gece bize takımı akşam kasaya kaldırdığınızı söylediniz.'],
    ['saffet', 'Yanlış hatırlamışım. Unutmuşum. İnsan yaşlanınca...'],
    ['zeynep', '{ad}, sorulacak bir şey varsa şimdi sor. Saffet Bey yarın sigortaya gidiyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ne eksik?', y: 0, cevap: 'Şimdi göstereceğim. Sabırlı olun.' }, { t: '(Zeynep’e bak)', y: 1 }] }],
    ipucu: 'Gece gördüğün bir ayrıntı bu sabahki hikâyeyi bozar. Hangisini elinde tutuyorsun?',
    choices: [
      { t: 'Tozlu boyunluğu hatırlat: “O yatakta haftalardır bir şey yatmamış.”', to: 'm3b', if: 'delil_toz_izi', set: 'saffet_toz', guven: { zeynep: +1 }, adim: 'e2_takim.saffet' },
      { t: 'Kabloyu sor: “Alarmın kablosunu kim yuvasından çıkardı?”', to: 'm3b', if: 'delil_alarm', set: 'saffet_alarm', guven: { cemil: +1 }, adim: 'e2_takim.saffet' },
      { t: 'Bileziği sor: “Rehin süresi dolmamış bir bilezik neden satılık vitrindeydi?”', to: 'm3b', set: 'saffet_rehin' }] },

  m3b: { set: 'resmi_daire', on: ['saffet', 'zeynep', 'cemil'], lines: [
    ['saffet', 'Toz mu? Ben dükkânımı her sabah silerim! Sen kim oluyorsun da benim kadifeme bakıyorsun?', 'saffet_toz'],
    ['zeynep', 'Fotoğrafı var Saffet Bey. Üç tane. Saat üç on ikide çekildi.', 'saffet_toz'],
    ['saffet', 'Kablo mu? Usta söktü. Usta gelmişti, söyledim ya.', 'saffet_alarm'],
    ['cemil', 'Gece usta gelmedi demiştin Saffet. Hangisi?', 'saffet_alarm'],
    ['saffet', 'Rehin mi? Süresi dolmuştu! Nuri Amca bir türlü gelmedi, ben de... Dükkân bu, hayır kurumu değil.', 'saffet_rehin'],
    [N, 'Saffet dosyasını kapatıyor, açıyor, yine kapatıyor. Sonra kimse ona bir şey sormadan sesi yükseliyor.'],
    ['saffet', 'Benim Sermet Bey’e hiçbir borcum yok! Kim ne derse desin! O senetler eski, kapandı!'],
    ['cemil', 'Kimse senet demedi Saffet.']],
    next: 'm3c' },

  m3c: { set: 'resmi_daire', delil: 'senet', on: ['saffet', 'zeynep'], lines: [
    [N, 'Zeynep bilgisayarına dönüp birkaç tuşa basıyor ve ekranı sana çeviriyor: bir icra kaydı. Alacaklı Sermet Karan, borçlu Saffet Ilgın; dört milyon.'],
    [N, 'Zümrüt takımın ekspertiz değeriyle kuruşu kuruşuna aynı.'],
    ['saffet', 'Avukatım olmadan tek kelime etmem. Gidebilir miyim? Gözaltında değilim, değil mi?'],
    ['zeynep', 'Değilsiniz. Şimdilik.'],
    [N, 'Zeynep onun arkasından bakarken defterine yeşil kalemle tek bir kelime yazıp iki kez çiziyor; okuyamıyorsun.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Gidebilirsiniz.', y: 0, cevap: 'Sağ olun. Çok sağ olun.' }, { t: 'Şimdilik.', y: 1, cevap: 'Şimdilik. Sen öğrenirsin bu kelimeyi.' }, { t: '(deftere bak)', y: 0 }] }],
    next: 'm4' },

  m4: { set: 'resmi_daire', on: ['saffet', 'tarik', 'zeynep'], soru: 'Tarık’a bir şey diyecek misin?', lines: [
    [N, 'Koridorda Saffet’i biri bekliyor: yirmi yaşlarında, zayıf, siyah deri ceketli bir genç. Sakız çiğniyor ve Saffet’i görünce sakızı yanağına itiyor.'],
    ['saffet', 'Tarık. Yeğenim. Dükkânda çıraklık eder. Hadi oğlum, gidiyoruz.'],
    [N, 'Tarık’ın koltuğunun altında siyah bir kask var; ortasından boydan boya beyaz bir şerit geçiyor, yanında yarısı kazınmış sarı bir yıldırım çıkartması.'],
    [N, 'Kaskın vizörünün sol alt köşesi kırık ve cebindeki poşette duran plastik parçası tam o boşluğun biçiminde.', 'delil_kask'],
    [N, 'Vizörün sol alt köşesi kırık; kenarları beyazlamış, yeni bir kırık.', '!delil_kask'],
    [N, 'Tarık’ın sağ elinin sırtında yeni bir yara bandı var. Ayakkabılarında kurumuş gri bir leke; çamur değil, kül.'],
    [N, 'Saffet yeğeninin kolunu tutup kapıya çekiyor. Şimdi bir şey söylersen ikisi de neyi bildiğini öğrenecek.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Memnun oldum Tarık.', y: 0, cevap: 'Tarık bir şey demiyor, sakızı daha hızlı çiğniyor.' }, { t: '(kaska bak)', y: 0 }] }],
    ipucu: 'Bildiğini göstermek bazen bir insanı konuşturur, bazen kaçırır.',
    choices: [
      { t: 'Kaskı sor: “Kaskın güzelmiş. Vizörü nerede kırdın?”', to: 'm4b', set: 'tarik_uyandi', guven: { zeynep: -1 } },
      { t: 'Hiçbir şey belli etme; pencereden motorunun plakasını not al', to: 'm4b', set: 'tarik_iz', guven: { cemil: +1 } }] },

  m4b: { set: 'resmi_daire', on: ['tarik', 'zeynep', 'cemil'], lines: [
    ['tarik', 'Vizör mü? Kask arkadaşımın. Ödünç aldım. Ben gece Kartal’daydım zaten, sorun herkese.', 'tarik_uyandi'],
    [N, 'Kimse ona gece nerede olduğunu sormadı; Tarık bunu söyledikten sonra fark ediyor. Kulaklarına kadar kızarıyor.', 'tarik_uyandi'],
    ['zeynep', 'Şimdi biliyorlar. Biliyorlar ki biz biliyoruz. Bir dahaki sefere sormadan önce bana sor.', 'tarik_uyandi'],
    [N, 'Karakolun önünde parlak, yeni, kırmızı bir motor. Tarık kaskını takıp biniyor; sen plakayı avucunun içine tükenmezle yazıyorsun.', 'tarik_iz'],
    ['cemil', 'İyi yaptın. Avucunu yıkama. Ben o plakayı bir sorayım.', 'tarik_iz'],
    ['zeynep', 'Bize iki kâğıt lazım. Biri sigorta eksperinden; Saffet sabah hasar ihbarı yapmış. Öteki tapudan; Nuri Amca’nın evinde bir işlem varmış. İkisine de sen git.']],
    next: 'm5' },

  m5: { set: 'avukat_burosu', delil: 'police', on: ['leyla'], soru: 'Leyla’ya gece fotoğraflarını gösterecek misin?', lines: [
    [N, 'Eski bir apartmanın üçüncü katı; balıksırtı parke her adımda gıcırdıyor. Tavana kadar dosya, bir ceviz masa ve yeşil şapkalı bir lamba var. Odada hafif bir lavanta kokusu.'],
    [N, 'Sigorta eksperi Leyla Aksoy ellilerinde: sıkı topuz, gözlük burnunun ucunda, gözlüğün üstünden bakıyor.'],
    ['leyla', 'Seni mi gönderdiler? Komiserin kendisi gelir sanıyordum. Neyse, otur.'],
    ['leyla', 'Bu takım için poliçe beş yıldır var. Değeri bir milyon üç yüz bin. İki ay önce Saffet Bey aradı, teminatı dört milyona yükseltmek istedi.'],
    ['leyla', 'İki ay sonra takım çalınıyor. Bu sabah dokuzda hasar ihbarı. Benim işim böyle tesadüflere inanmamak.'],
    [N, 'Fotoğrafları çeviriyorsun: yeşil kadife, stüdyo ışığı. Sonuncusunda kadrajın kenarında yarım bir adam var: takım, jöleli saç, parmakta kocaman mühür yüzük.'],
    ['leyla', 'O mu? Saffet Bey’in ortağı dedi. Adı Sermet Karan. Geçen ay beni de aradı. Takımın piyasa değerini sordu.'],
    ['leyla', 'Gece olay yerinde fotoğraf çekildi mi? Olsa bu dosyayı bugün kapatırdım. Ödemeyi reddederdim.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Komiser meşgul.', y: 0, cevap: 'Komiserler hep meşguldür. Çaylaklar gelir.' }, { t: '(otur)', y: 1 }] }],
    ipucu: 'Bu kadın senden bir şey istiyor. Vermek işi hızlandırır; usulüyle vermek seni korur.',
    choices: [
      { t: 'Telefonunu çıkar, Zeynep’in gece çektiği fotoğrafları göster', to: 'm5b', set: 'eksper_ortak', guven: { zeynep: -1 } },
      { t: '“Savcılık isteyecek. Usulüyle gelsin, usulüyle kalsın.”', to: 'm5b', set: 'eksper_resmi', guven: { zeynep: +1 } }] },

  m5b: { set: 'avukat_burosu', on: ['leyla'], lines: [
    [N, 'Leyla fotoğrafları iki parmağıyla büyütüyor ve kadifenin üstündeki tozu görünce dudakları ince bir çizgiye dönüyor.', 'eksper_ortak'],
    ['leyla', 'Teşekkür ederim. Senin komiserin bunu bana bu kadar çabuk vermezdi. Bunu ona söyleme.', 'eksper_ortak'],
    [N, 'Leyla numaranı kaydediyor. Kayıt adını yazarken bir an duraklıyor, sonra yazıyor: Çaylak.', 'eksper_ortak'],
    [N, 'Leyla başını sallıyor; yüzünde ilk kez bir saygı izi var. Dosyanın kapağına bir not düşüyor: Polis yazısı bekleniyor. Ödeme durduruldu.', 'eksper_resmi'],
    ['leyla', 'Usulcü bir polis. Nadir. Sana usulsüz bir şey söyleyeyim: Saffet Bey bu sabah ödemeyi bir haftada istedi.', 'eksper_resmi'],
    ['leyla', 'Sermet Karan’ı tanırım. Borç verir, karşılığında ev alır. Hiç kaybetmez. Dikkatli ol çaylak.'],
    [N, 'Merdivenden inerken telefonun çalıyor: Cemil Amir. “Tarık’ın motorunu sordum. Onun üstüne kayıtlı değil; Karan Gayrimenkul’ün şirket aracı.”']],
    next: 'm6' },

  m6: { set: 'resmi_daire', on: ['sukran'], lines: [
    [N, 'Tapu müdürlüğü. Camın arkasında tapu memuru Şükran Hanım: altmışına yakın, gri topuz, gözlük zinciri. Masada bir menekşe ve kesme şeker.'],
    ['sukran', 'Çınaraltı, ada yüz on iki, parsel dokuz. Nuri Uysal. Evet, bir başvuru var evladım. Satış vaadi sözleşmesine dayanarak devir isteniyor.'],
    ['sukran', 'Alıcı Sermet Karan. Yarın sabah on birde tescil randevusu var. Nuri Bey bilmiyor mu? Kendi imzası var. Hem de bir değil iki yerde.'],
    [N, 'Şükran Hanım dosyadan tek sayfalık bir kâğıt çıkarıyor: üstte daktiloyla doldurulmuş bir sözleşme metni, altta Nuri Amca’nın titrek imzası.'],
    [N, 'Kâğıdı çeviriyorsun. Arkada soluk mavi bir form: Saffet Kuyumculuk, Rehin Senedi, no 0417, 12 Mayıs. Altında aynı imza.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Nuri Amca okumadı.', y: 1, cevap: 'Okumamış. Kimse okumaz evladım. O yüzden ben okurum.' }, { t: '(kâğıdı iste)', y: 0 }] }],
    next: 'm6x' },

  m6x: { set: 'resmi_daire', delil: 'rehin_arkasi', on: ['sukran'], soru: 'Şükran Hanım’dan ne isteyeceksin?', lines: [
    [N, 'Cebinden sarı nüshayı çıkarıyorsun: aynı numara, aynı tarih, aynı form. Orijinali şu an önünde, arkasına bir ev satışı yazılmış hâlde duruyor.', 'delil_rehin_kopya'],
    [N, 'Formu tanıyorsun: Nuri Amca’nın bileziği rehin bıraktığı gün imzaladığı kâğıt bu. Arkasına sonradan bir ev satışı yazılmış.', '!delil_rehin_kopya'],
    ['sukran', 'Bak. Çınaraltı yokuşu. Son bir yılda altı ev el değiştirmiş. Altısında da alıcı aynı: Sermet Karan.'],
    ['sukran', 'Altısı da satış vaadiyle başlamış. Altısının da sahibi yetmiş yaşın üstünde. Hepsinin dosyasında bir kuyumcu borcu varmış.'],
    [N, 'Numaratör bir sayı ilerliyor. Şükran Hanım sesini alçaltıp sana bakıyor; bir şey istemeni bekliyor.']],
    ipucu: 'Yarın on birde bir mühür basılacak. Ya şimdi durdurursun ya da kimseye belli etmeden kanıtını alırsın.',
    choices: [
      { t: '“İşlemi durdurun. Savcılık yazısı bugün gelecek.”', to: 'm6b', set: 'serh', guven: { zeynep: +1 }, adim: 'e2_takim.tapu' },
      { t: 'Sessizce iki yüzünü de fotoğrafla; kimseye bir şey belli etme', to: 'm6b', set: 'sessiz_tapu', guven: { cemil: +1 }, adim: 'e2_takim.tapu' }] },

  m6b: { set: 'resmi_daire', on: ['sukran', 'sermet'], lines: [
    ['sukran', 'Otuz dört yıldır bu masadayım. Bir kere bile bir rehin senedinin arkasına tapu yazıldığını görmedim. Durduruyorum.', 'serh'],
    [N, 'Şükran Hanım dosyanın kapağına kırmızı bir etiket yapıştırıyor: İşlem durduruldu. Sonra bir kesme şekeri sana uzatıyor.', 'serh'],
    [N, 'Telefonunla önce ön yüzün, sonra arka yüzün fotoğrafını çekiyorsun. Şükran Hanım bir şey görmemiş gibi menekşesini suluyor.', 'sessiz_tapu'],
    [N, 'Koridorda bekleme sırasında takım elbiseli bir adam kalkıyor: jöleli saç, parmağında mühür yüzük. Yürürken bir kez dönüp sana bakıyor ve gülümsüyor.']],
    next: 'e2mesaj' },

  // Mini oyun (sohbet): Zeynep yazıyor.
  e2mesaj: { set: 'resmi_daire', lines: [
    [N, 'Tapu müdürlüğünün kapısından çıkarken telefonun titriyor. Zeynep. Noktalı, kısa, şekersiz.']],
    ipucu: 'Zeynep az yazar. Ona ne verirsen, o da sana o kadarını verir.',
    oyun: { tur: 'sohbet', kim: 'zeynep', soru: 'Zeynep yazıyor.', akis: [
      ['zeynep', 'Tapu?'],
      { secenek: [
        { t: 'Rehin formunun arkasına satış vaadi yazmışlar.', y: 1, cevap: [['zeynep', 'Biliyordum.'], ['zeynep', 'Yani tahmin ediyordum. Şimdi biliyorum.']] },
        { t: 'Altı ev daha var. Hepsi Sermet’e.', y: 1, cevap: [['zeynep', 'Altı.'], ['zeynep', 'Müdüre bunu söylersem bana delirdin der.']] },
        { t: 'Bir şey yok, prosedür.', y: -1, cevap: [['zeynep', 'Yalan söylerken nokta koymuyorsun.']] }] },
      ['zeynep', 'Müdür isim istiyor. Akşama.'],
      { secenek: [
        { t: 'Ona Gani’yi vermeyin.', y: 1, cevap: [['zeynep', 'Vermem.'], ['zeynep', 'Kimseyi vermem. Doğru isim gelene kadar.']] },
        { t: 'Sermet Karan.', y: 0, cevap: [['zeynep', 'Erken.'], ['zeynep', 'Ama yanlış değil.']] },
        { t: 'Müdür beklesin.', y: 0, cevap: [['zeynep', 'Müdür beklemez. Ben bekletirim.']] }] },
      ['zeynep', 'Sermet yokuşa çıkmış. Elinde çiçek.']],
      sonucMetni: { iyi: 'Zeynep son mesajına bir nokta koyuyor. Onda bu, teşekkür demek.', orta: 'Zeynep çevrimdışı. Son görülme: şimdi.', kotu: 'Zeynep okuyor, cevap yazmıyor.' } },
    choices: [
      { t: 'Zeynep’le yazıştın.', to: 'm7', sonuc: 'iyi', set: 'e2_zeynep_iyi', guven: { zeynep: +1 }, adim: 'e2_takim.zeynep' },
      { t: 'Telefonu cebine koydun.', to: 'm7', set: 'e2_zeynep_kisa', adim: 'e2_takim.zeynep' }] },

  m7: { set: 'kuzguncuk', mood: 'safak', on: ['sermet', 'nuri', 'cemil'], soru: 'Sermet’le nasıl konuşacaksın?', lines: [
    [N, 'Akşam. Güneş yokuşun dibindeki denize iniyor ve mavi evin yanık kapısı turuncu bir ışıkta yıkanıyor.'],
    [N, 'Nuri Amca bastonuna dayanmış, yanık kapıya bakıyor. Yanında kucağında beyaz bir lilyum demetiyle takım elbiseli bir adam: Sermet Karan.'],
    ['sermet', 'Nuri Amca, çok üzüldüm. Gerçekten çok üzüldüm. Bu evde artık kalamazsınız. Duvarlar is, elektrik yok, kış geliyor.'],
    ['sermet', 'Size sahilde, asansörlü, sıcacık bir daire ayarladım. Kira yok, masraf yok. Yalnızca birkaç kâğıt. Zaten imzaladığınız şeyler.'],
    [N, 'Sermet çiçekleri Nuri Amca’nın kucağına bırakıyor. Nuri Amca tutmuyor, çiçekler kaldırıma düşüyor. Sermet gülümsemesini bozmadan eğilip topluyor.'],
    [N, 'Eğilirken parmağındaki mühür yüzük parlıyor: ortada koyu yeşil, büyük bir taş, tırnakları yepyeni. Yüzük yeniden yapılmış.'],
    ['sermet', 'Ah, polis {kh}. Tapu müdürlüğünde gördüm sizi. Siz de söyleyin. Yaşlı bir adam yanmış bir evde kalamaz, değil mi?']],
    ipucu: 'Bu adamın önüne geçersen Nuri Amca bu akşam rahat uyur. Konuşturursan sen bir şey öğrenirsin.',
    choices: [
      { t: 'Nuri Amca’nın önüne geç: “Nuri Amca bu akşam hiçbir şey imzalamayacak.”', to: 'm7b', set: 'sermet_karsi', guven: { cemil: +1 } },
      { t: 'Gülümse, konuştur: “Saffet Bey’le ortaksınız galiba?”', to: 'm7b', set: 'sermet_konustu', guven: { zeynep: +1 } }] },

  m7b: { set: 'kuzguncuk', mood: 'safak', on: ['sermet', 'nuri', 'cemil'], lines: [
    ['sermet', 'Elbette. Kimse kimseyi zorlamıyor. Ama yarın on birde, polis {kh}, sizin elinizden bir şey gelmez. Kâğıt kâğıttır.', 'sermet_karsi'],
    ['nuri', 'Saniye bu adamı görse süpürgeyle kovardı. Sen süpürge değilsin ama yeter.', 'sermet_karsi'],
    ['sermet', 'Ortak mı? Saffet benim çocukluk arkadaşım. Biraz borcu var, kimin yok? O dükkân zaten bir yerde benim sayılır.', 'sermet_konustu'],
    [N, 'Sermet konuştukça yüzüğünü bir, iki kez çeviriyor. Dükkân benim sayılır. Kafanda not ediyorsun.', 'sermet_konustu'],
    [N, 'Tapudaki kırmızı etiketi duymuş olmalı; yüzü bir an geriliyor, sonra yine gülümsüyor.', 'serh']],
    next: 'm7c' },

  m7c: { set: 'kuzguncuk', mood: 'safak', on: ['sermet', 'nuri', 'cemil'], lines: [
    ['sermet', 'Bu arada, yeğeni Tarık’la tanıştınız mı? Çok çalışkan bir çocuk. Gece gündüz çalışır. Gece özellikle.'],
    [N, 'Sermet arabasına biniyor, araba yokuştan aşağı kayıp gidiyor. Cemil Amir yanına geliyor, gözü denizde.'],
    ['cemil', 'O adamı çocukken tanırdım. Babası bu yokuşta kömürcüydü. Mahalle ona “Kömür” derdi. Şimdi mahalleyi alıyor. Ev ev, kapı kapı.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Tanıştık.', y: 0, cevap: 'Ne güzel. Selam söyleyin.' }, { t: '(cevap verme)', y: 1 }] }],
    next: 'm8' },

  m8: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], soru: 'Kaydı nerede izleyeceksin?', lines: [
    [N, 'Hava kararmış. Nuri Amca Hüsnü’nün evine yerleşmiş. Sen yanık kapının önündeki taş kuyunun kenarına oturmuşsun, kalkamıyorsun.'],
    [N, 'Yokuştan bir el feneri ışığı tırmanıyor: önlüksüz, gri bir kazakla Ilgaz. Bir elinde termos, ötekinde bir paket.'],
    ['ilgaz', 'Hüsnü Abi dedi ki çaylak polis yokuşun başında oturuyor, yemek yememiş. Ben de dedim ki bir eczacı olarak buna müdahale etmem gerekir.'],
    [N, 'Paketi açıyor: iki simit, bir parça peynir. Sonra cebinden mavi, kapağı kayıp küçük bir bellek çıkarıyor.'],
    ['ilgaz', 'Sabah patron geldi, kaydı açtırdım. İzledim. Ne gördüğümü söylemeyeceğim. Kendin gör.'],
    ['ilgaz', 'Ama gördükten sonra Nuri Amca hakkında bir daha kimse kötü konuşmasın.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Müdahale et o zaman.', y: 1, ifade: 'gulumse', cevap: 'Ediyorum. Simit, peynir. Reçetesiz.' }, { t: '(gülümse)', y: 1 }, { t: 'Aç değilim.', y: -1, cevap: 'Yalan. Midenin sesi yokuşun dibinden duyuluyor.' }] }],
    ipucu: 'Bu kaydı biriyle izleyeceksin. Kimin yanında oturduğun, kimin sana yakın kalacağını belirler.',
    choices: [
      { t: 'Yanına kay: “Burada, şimdi, seninle izleyelim.”', to: 'm8b', set: 'ilgaz_yakin', guven: { ilgaz: +1 }, delil: 'kamera' },
      { t: 'Belleği cebine koy: “Bunu Zeynep’le izlemeliyim. Resmî olmalı.”', to: 'm8b', set: 'kayit_zeynep', guven: { zeynep: +1, ilgaz: -1 }, delil: 'kamera' }] },

  m8b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz?ilgaz_yakin', 'zeynep?kayit_zeynep'], lines: [
    [N, 'Taşın üstünde omuz omuza oturuyorsunuz. Ekranın ışığı ikinizin yüzünü aynı soluk maviye boyuyor.', 'ilgaz_yakin'],
    [N, 'On dakika sonra yokuşun başında, minibüsün açık kapısında, Zeynep’in dizüstü bilgisayarına eğiliyorsunuz. Ilgaz termosunu alıp uzaklaşıyor.', 'kayit_zeynep'],
    [N, 'Ekranda kuyumcunun cephesi; saat iki elli sekiz. Dükkânın içinde, arka odada bir cep feneri tavana vurup kayıyor.'],
    [N, '03.01. Vitrin içeriden patlıyor, cam kaldırıma saçılıyor. Kasklı bir gölge arkaya kaçıyor. Bankta Nuri Amca ayağa kalkıp bağırıyor.'],
    [N, 'Bir dakika sonra Nuri Amca vitrine yürüyor, tek bir bilezik alıp göğsüne bastırıyor, banka geri oturuyor. Başka hiçbir şeye dokunmuyor.'],
    ['ilgaz', 'Gördün mü? Elleri kanadı, yine de başka hiçbir şeye dokunmadı.', 'ilgaz_yakin'],
    ['zeynep', 'Bu kayıt Nuri Amca’yı kurtarır. Ama kimseyi yakmaz. Kask var, motor var, yüz yok.', 'kayit_zeynep'],
    [N, 'Tam o anda telefonun titriyor; kayıtlı olmayan bir numaradan bir mesaj: “Zümrüt dükkânın bodrumunda. Bu gece on bir. Yalnız gel. Kimseye söylersen bir daha bulamazsın.”']],
    next: 'm9' },

  m9: { set: 'kuzguncuk', mood: 'gece', on: [], soru: 'Kimi arayacaksın?', lines: [
    [N, 'Numarayı arıyorsun; bir kez çalıyor, kapanıyor, sonra kapalı. Saat dokuz kırk.'],
    [N, 'Bu bir tuzak olabilir. Ama yarın on birde Nuri Amca’nın evi bir rehin formunun arkasından Sermet’e geçebilir; takım bulunursa her şey bulunur.']],
    ipucu: 'Mesaj yalnız gelmeni istiyor. Arkanda kim olursa, o kapı açıldığında yanında o olacak.',
    choices: [
      { t: 'Cemil Amir’i ara: “Amirim, bir mesaj aldım. Arkamda olun.”', to: 'm10', set: 'k2_mesaj_cemil', guven: { cemil: +1 },
        buyuk: 'Bodrum mesajını Cemil Amir’e söyledin. Arkanda o var.' },
      { t: 'Mesajı Zeynep’e göster: “Usulüyle gidelim. Ben gireyim, siz arkadan gelin.”', to: 'm10', set: 'k2_mesaj_zeynep', guven: { zeynep: +1 },
        buyuk: 'Bodrum mesajını Zeynep’e gösterdin. Telsiz açık.' },
      { t: 'Kimseye söyleme. Yalnız git.', to: 'm10', set: 'k2_mesaj_yalniz', guven: { zeynep: -1, cemil: -1 },
        buyuk: 'Bodruma kimseye söylemeden, yalnız indin.' }] },

  m10: { set: 'mahzen', mood: 'gergin', on: [], soru: 'Fenerin ışığında ne yapacaksın?', lines: [
    [N, 'Dükkânın arka sokağı; kepenk inik, arka kapı aralık. Kapıyı ittiğinde uzun, ince, yaşlı bir gıcırtı yükseliyor.'],
    [N, 'Cemil Amir köşedeki fırının önünde, karanlıkta bekliyor. “Beş dakika ver, sonra giriyorum” demişti.', 'k2_mesaj_cemil'],
    [N, 'Zeynep iki sokak ötede, arabada. Telsiz kemerinde, ışığı yeşil.', 'k2_mesaj_zeynep'],
    [N, 'Kimse nerede olduğunu bilmiyor ve telefonunun şarjı yüzde on dört.', 'k2_mesaj_yalniz'],
    [N, 'Arka odadan aşağı taş bir merdiven iniyor. Aşağıda rutubet ve eski kâğıt kokusu. Raflarda kırmızı etiketli rehin kutuları.'],
    [N, 'Ortadaki sandığın üstünde açık bir kutu. İçinde zümrüt yok; katlanmış bir kâğıt var. Üstünde tek satır: “Geç kaldın çaylak.”'],
    [N, 'Arkanda bir ayak sesi. Merdivenin başında demir kapı kıpırdıyor.']],
    sure: 8, ipucu: 'Birkaç saniyen var. Delili mi tutacaksın, kapıyı mı?',
    choices: [
      { t: 'Kâğıdın ve kutunun fotoğrafını çek', to: 'm11', set: 'bodrum_foto', varsayilan: true },
      { t: 'Merdivene atıl, kapıyı tut', to: 'm11', set: 'bodrum_kapi', guven: { cemil: +1 } },
      { t: 'Telsize bas: “Bodrumdayım! Kapı!”', to: 'm11', if: 'k2_mesaj_zeynep', set: 'bodrum_telsiz', guven: { zeynep: +1 } }] },

  m11: { set: 'mahzen', mood: 'gergin', son: true, delil: 'kupe', on: [], lines: [
    [N, 'Flaş patlıyor; kâğıt, kutu, rafların gölgesi. Aynı anda biri karanlıktan omzuna çarpıp merdivene fırlıyor.', 'bodrum_foto'],
    [N, 'Merdivene atılıyorsun. Bir el seni göğsünden itiyor; karanlıkta deri ceket ve sakız kokusu.', 'bodrum_kapi'],
    [N, 'Telsize bağırıyorsun. Bir el seni göğsünden itiyor ve telsiz taşın üstüne düşüyor.', 'bodrum_telsiz'],
    [N, 'Demir kapı kapanıyor. Bir sürgü sesi. Karanlıkta yalnızsın.'],
    [N, 'Beş dakika sonra kapıyı Cemil Amir açıyor; nefes nefese, beli elinde. Arkasında müdürün gönderdiği iki polis var; onları kimin çağırdığını Cemil Amir de bilmiyor.', 'k2_mesaj_cemil'],
    [N, 'Kapıyı on dakika sonra Zeynep açıyor; yüzü bembeyaz. Arkasında müdürün gönderdiği iki polis.', 'k2_mesaj_zeynep'],
    [N, 'Kapıyı yarım saat sonra bekçi açıyor; arkasında müdürün gönderdiği iki polis. Biri karakolu aramış: “Bir polis kuyumcunun bodrumunda zümrüt arıyor.”', 'k2_mesaj_yalniz'],
    [N, 'Polislerden biri seni usulen arıyor. Ceketinin cebinden küçük, yeşil, ağır bir şey çıkıyor: bir zümrüt küpe.'],
    [N, 'Sen koymadın.']],
    gelecek: 'Kimliğin müdürün çekmecesinde. Rozetsiz bir çaylağın bir sabahı var: o küpeyi cebine kimin koyduğunu bulmak.' }
  }
};
