import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 4: "Çatıdaki Misafir"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Kaan'ın ateşi kırk. Çatı arasında üç hafta: "Eve", borç listesi, "Kırk İki Basamak". Acil, triyaj, Dr. Selim Kaya (Ece'nin
// sınıf arkadaşı; yalnızca anlatıcı). Ece'nin itirafı: tıp beşinci sınıfta bırakıldı, bir buçuk yıldır Gece Fırını. Kaan'ın kaçışı.
// Kaan nerede, kime söylenecek? Gece Hülya Hanım'ın sesli mesajı: "Kaan kayıp."
// Mekânlar: apartman (çatı arası), hastane, sokak, ev.
// Önceki bölümlerden okunanlar: k3_cati_gir / k3_cati_sus, k2_ece_zorla / k2_ece_birak, k1_gece_ac / k1_gece_umut / k1_gece_kayit,
//   k3_kira_imza / k3_kira_ret.
// Büyük kararlar: k4_kaan_sakla / k4_kaan_aile (d6), k4_hulya_yaz / k4_hulya_sus (d8).
// Genişletme (2026-12): d4a bekleme salonunda Ece'yi tanıyan amca (g4_amca_sen / g4_amca_ece -> d4) · d6t buzdolabındaki beşinci
// kural (g4_kural_kaan / g4_kural_ece -> d9) · d6y Saniye Teyze'nin defteri
// (g4_defter_yok / g4_defter_misafir -> d7) · d5h gece ikideki ilaç (g4_ilac_sen / g4_ilac_ece -> d9) · d7t Tolga'nın fotoğrafçı telefonu (g4_tolga_hasta / g4_tolga_ret -> d9).
// Mini oyunlar: g4cati çatı arası (ara) · g4umut Umut yazıyor (sohbet).

export const cast = {};

const G = 'bahce';

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Tolga kira zarfını bıraktı: Ocak’tan itibaren otuz sekiz bin. Zarfın arkasında “6 numara fotolar tamam.”'],
    ['Ek protokolü imzaladın. Kira otuz ikide sabit, imzan Tolga’nın dosyasında.', 'k3_kira_imza'],
    ['Tolga’nın kâğıdını imzalamadın. Tolga “ihtiyaç” lafını ağzına aldı.', 'k3_kira_ret'],
    ['Ece’yi Gece Fırını’nda hamur yoğururken gördün. Gece çatı arasında ateşli bir genç vardı.'],
    ['Çatı arasına girip ıslak havlu taşıdın. Kaan seni gördü.', 'k3_cati_gir'],
    ['Çatının kapısına ilaç ve su bıraktın. Kapıdan bir “Teşekkür ederim” geldi.', 'k3_cati_sus']],
  gorevler: [
    { id: 'e4_cati', ad: 'Çatıdaki misafir', alt: 'Ece’nin sakladığı çocuk hasta. Hastane veli ister, veli Bursa’da.',
      adimlar: [{ id: 'cati', ad: 'Çatı arasını oku' }, { id: 'acil', ad: 'Kaan’ı acile götür' }, { id: 'umut', ad: 'Umut’a haber ver' },
        { id: 'dinle', ad: 'Ece’nin hikâyesini dinle' }], gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor.' } }],
  nodes: {
    g4soguk: { set: 'hastane', soguk: true, lines: [
      [N, 'Acilin ışığı insanın yüzünü griye boyuyor. Bir hemşire röntgen filmini ışıklı panoya asıyor.'],
      [N, 'Panonun önünde hardal rengi montlu bir kadın duruyor. Filme bir saniye bakıyor ve hiç düşünmeden konuşuyor: “Sağ alt lob. Başlangıç.”'],
      [N, 'Elleri titremiyor. Hemşire şaşkınlıkla ona dönüyor: “Siz doktor musunuz?”']],
      next: 'd0_r' },

    d0_r: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 4 · Çatıdaki Misafir', on: ['ece'], lines: [
      [N, 'Sabah altı buçuk. Ece çatı arasında, kamp lambasının ışığında kardeşinin başında sabahı etmiş.', 'k3_cati_gir'],
      [N, 'Sabah yedi. Kapın üç kez çalınıyor. Açtığında Ece’yi görüyorsun; gözleri kızarmış, elinde boş bir ilaç kutusu.', 'k3_cati_sus'],
      ['ece', 'Dün gece kapının önüne ilaç bırakan sendin. Biliyorum. Yardım lazım. Lütfen.', 'k3_cati_sus']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'safak', on: ['ece'], lines: [
      ['ece', 'Ateş düşmüyor. Kırk. Kırkı bir kere gördüm, iki kere gördüm. Bu sefer düşmüyor.'],
      [N, 'Sesi ilk kez titriyor. Bir an seni değil, kendini ikna etmeye çalışıyor gibi.'],
      ['ece', 'Hastaneye götürürsem veli isterler. Veli Bursa’da. Annem duyarsa... her şey biter.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Sakin ol.', y: 1, cevap: 'Sakinim. Değilim. Tamam.' }, { t: '(elini tut)', y: 1, ifade: 'gulumse' }] }],
      next: 'g4cati' },

    // Mini oyun (ara): çatı arası.
    g4cati: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Ece Kaan’ı şilteye oturtuyor, ilaç poşetini karıştırıyor. Çatı arası sandığından büyük: alçı süslemeli duvarlar, yıllardır yakılmamış bir şömine. Kamp lambası hepsini sarıya boyuyor.'],
      [N, 'Bir dakikan var. Kaan üç haftadır bu odada yaşıyor; bakarsan görürsün.']],
      ipucu: 'Kaçan biri yanına az şey alır, ama aldığı her şey bir şey anlatır. Pervazdaki toza da bak.',
      oyun: { tur: 'ara', soru: 'Kaan’ın çatısına bak. Üç haftayı oku.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'pencere', ad: 'Duvar pervazı', t: 'Pervazın tozuna parmakla yazılmış, silinmeye yüz tutmuş bir kelime: “Eve.”' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Soğuk şöminenin ağzına bir liste sıkıştırılmış: “Yediklerim.” Reçel, yoğurt, iki dilim peynir, ekmek. Her satırın yanında: geri ödenecek.' },
          { yer: 'telefon', ad: 'Şömine rafı', t: 'Şömine rafında çatlak bir telefon. Ekranda bir ses dosyası: “Kırk İki Basamak.” Otuz dokuzuncu saniyede bir nota bozuk.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemeye bir uzatma kablosu dolanmış; Ece’nin odasından geliyor. Elektrik faturası buradan artıyormuş.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Kararmış gümüş bir şamdan, mumları yarıya kadar yanmış. Melahat Hanım’dan kalma olmalı.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının üstünde laleli mavi kadife bir yastık. Saniye Teyze’nin perdesinden artma.' }],
        sonucMetni: { tamam: 'Ece arkasını dönmeden “Baktın mı?” diyor. Baktın.', eksik: 'Geri çekilirken ayağın bir basamağa takılıyor. Merdiven inliyor.' } },
      choices: [
        { t: 'Çatıyı okudun.', to: 'g4cati_iyi', sonuc: 'tamam', set: 'g4_kirk_iki', adim: 'e4_cati.cati' },
        { t: 'Otuz dokuzuncu basamağa bastın.', to: 'g4cati_kotu', set: 'g4_cati_gurultu' }] },

    g4cati_iyi: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Listeye baktın. Biliyorum. Hepsini ödeyeceğim. Reçel hariç. Reçel hediyeydi, etiketinde öyle yazıyordu.'],
      ['ece', 'Kaan, sus. Nefes al. Ödemeler sonra.']],
      next: 'd2' },

    g4cati_kotu: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Otuz dokuzuncu basamak bütün apartmanın duyacağı kadar gıcırdıyor. Aşağıda bir kapı aralanıyor, sonra kapanıyor.'],
      ['kaan', 'Ona basılmaz. Ben üç haftadır basmıyorum. Sen bir dakikada bastın.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Pardon.', y: 1, ifade: 'gulumse', cevap: 'Olsun. Saniye Teyze zaten biliyor bence.' }, { t: '(sus)', y: 0 }] }],
      next: 'd2' },

    d2: { set: 'apartman', on: ['ece', 'kaan'], soru: 'Kaan’ı aşağı nasıl indireceksiniz?', lines: [
      [N, 'Kaan öksürüyor. Bu sefer durmuyor. Ece bir elini sırtına koyuyor, öbür eliyle saati tutuyor; nefes sayıyor.'],
      ['ece', 'Dakikada otuz iki. Çok. Gidiyoruz. Veli meselesini orada hallederim.'],
      ['kaan', 'Abla, olmaz. Babam bulur. Beni yine dershaneye yazdırır.'],
      [N, 'Kaan ayağa kalkmaya çalışıyor, dizleri tutmuyor. Kırk iki basamak var aşağıya. Ece tek başına taşıyamaz.']],
      ipucu: 'Kaan’ı aşağı indirmek için birinin yardımı lazım. Kimi çağırdığın, sırrı kimin bileceğini de belirler.',
      choices: [
        { t: 'Kaan’ın koluna gir: “Ben taşırım. Hadi.”', to: 'd3_r', set: 'tasi_ben', guven: { kaan: +1 }, adim: 'e4_cati.acil' },
        { t: 'Duvara üç tık: Umut’u çağır.', to: 'd3_r', set: 'tasi_umut', guven: { umut: +1 }, adim: ['e4_cati.acil', 'e4_cati.umut'] },
        { t: '“Taksi çağırıyorum. Ece, sen montunu giy.”', to: 'd3_r', set: 'tasi_taksi', guven: { ece: +1 }, adim: 'e4_cati.acil' }] },

    d3_r: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Kaan’ın kolunu omzuna alıp basamak basamak iniyorsun. Otuz dokuzuncuyu atlıyorsun. Kaan bunu görünce, ateşin içinden, gülümsüyor.', 'tasi_ben'],
      [N, 'Umut pijamasıyla, kulaklık boynunda, otuz saniyede kapıda. Hiçbir şey sormadan Kaan’ı sırtlıyor. “Sonra anlatırsın” diyor. “Şimdi merdiven.”', 'tasi_umut'],
      [N, 'Taksi beş dakikada geliyor. Kaan’ı ikiniz indiriyorsunuz. Ece taksinin arka koltuğunda kardeşinin başını dizine koyuyor.', 'tasi_taksi']],
      next: 'd3' },

    d3: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Acilde triyaj hemşiresi bir form uzatıyor. “Hastanın yakını? Velisi? On yedi yaşında, değil mi?”'],
      [N, 'Ece formu alıyor. Kalemi tutuyor ama yazmıyor. Arkadan beyaz önlüklü genç bir adam geçerken duruyor.'],
      [N, 'Adam Ece’ye bakıyor, sonra bir daha bakıyor. “Ece? Ece Demir?” Önlüğünün yakasında “Dr. Selim Kaya” yazıyor.'],
      ['ece', 'Selim. Merhaba. Kardeşim. Zatürre başlangıcı olabilir. Sağ alt lob. Nefes dakikada otuz iki.'],
      [N, 'Selim bir saniye Ece’ye, bir saniye forma bakıyor. Sonra formu hemşireden alıp kendi koltuğunun altına sıkıştırıyor. “Ben bakarım” diyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(Ece’ye bak)', y: 0 }, { t: 'Tanışıyor musunuz?', y: 0, cevap: 'Sınıf arkadaşıydık. Bir zamanlar.' }] }],
      next: 'd3b' },

    d3b: { set: 'hastane', on: ['ece'], soru: 'Hemşire sana dönüyor: “Siz kimsiniz?”', lines: [
      [N, 'Röntgen çıkıyor. Ece filmi panoya asılmadan okuyor: sağ alt lob, başlangıç. Selim başını sallıyor; söyleyecek bir şey bırakmamış.'],
      [N, 'Ece’nin elleri titremiyor. Sabahtan beri ilk kez titremiyor.'],
      [N, 'Hemşire bu sefer sana dönüyor. Formda bir boşluk kalmış: “Refakatçi, yakınlık derecesi.”']],
      ipucu: 'Bir form boşluğu. Doğruyu yazarsan sorular başlar, yalan yazarsan sen de bu sırrın içindesin.',
      choices: [
        { t: 'Doğruyu yaz: “Ev arkadaşı.”', to: 'd4_r', set: 'form_dogru' },
        { t: 'Yaz: “Kuzeni.” Ece’ye bak, başını salla.', to: 'd4_r', set: 'form_yalan', guven: { ece: +1 } },
        { t: 'Kalemi Ece’ye uzat: “Sen yaz.”', to: 'd4_r', set: 'form_ece' }] },

    d4_r: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Hemşire “Ev arkadaşı” yazısına bakıp kaşını kaldırıyor. Selim araya giriyor: “Ablası da burada, sorun yok.” Bir sorun var ama şimdilik kimse açmıyor.', 'form_dogru'],
      [N, 'Kuzeni yazıyorsun. Hemşire formu alıp gidiyor. Ece sana bakıyor; yalanı ilk kez başkasının ağzından duymuş gibi.', 'form_yalan'],
      [N, 'Ece kalemi alıyor. “Ablası” yazıyor, altına adını. Sonra bir süre o kelimeye bakıyor.', 'form_ece']],
      next: 'd4a' },

    // Ek sahne (gizem): bekleme salonunda Ece'yi stajdan tanıyan bir amca. Karşılığı d4'te.
    d4a: { set: 'hastane', on: ['ece'], soru: 'Amca reçeteyi uzatıyor. Ne yapacaksın?', lines: [
      [N, 'Bekleme salonunda karşınızda yaşlı bir amca oturuyor. Gözlüğü yok; elindeki reçeteyi bir uzağa, bir yakına tutuyor.'],
      [N, 'Ece’yi görünce yüzü aydınlanıyor. “Doktor hanım! Siz değil miydiniz? İki yıl önce, dahiliyede, benim tansiyonu ölçen?”'],
      ['ece', 'Yok amca. Karıştırdınız.'],
      [N, 'Amca bırakmıyor. “Karıştırmam. Kolumu sıvarken elleriniz soğuk diye özür dilemiştiniz. Kimse özür dilemez.” Reçeteyi Ece’ye uzatıyor: “Şunu bir okusanıza.”']],
      ipucu: 'Ece’nin eski hayatı bu salonda oturuyor. Araya girersen onu korursun; girmezsen Ece kendi elleriyle tanışır.',
      choices: [
        { t: 'Reçeteyi sen al: “Ben okurum amca.”', to: 'd4a_r', set: 'g4_amca_sen' },
        { t: 'Bir şey deme. Reçeteyi Ece alsın ya da almasın.', to: 'd4a_r', set: 'g4_amca_ece' }] },

    d4a_r: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Reçeteyi yüksek sesle okuyorsun: günde iki kez, tok karnına. Amca teşekkür edip gidiyor. Ece arkasından bakıyor: “Hatırlıyorum onu. Stajda ilk ölçtüğüm tansiyondu.”', 'g4_amca_sen'],
      [N, 'Ece bir an duruyor, sonra reçeteyi alıp okuyor. Sesi değişiyor, bir doktorun sesi oluyor: “Günde iki, tok karnına. Tuzu azaltın amca.” Amca gidince Ece ellerine bakıyor. Titremiyorlar.', 'g4_amca_ece']],
      next: 'd4' },

    d4: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Kaan’a serum takılıyor. Ece ile sen bekleme salonunda, plastik sandalyelerde oturuyorsunuz. Makineden iki çay alıyorsun; ikisi de çok tatlı.'],
      ['ece', 'Tıp fakültesi. Beşinci sınıf. Ameliyathanede iki kez bayıldım. Ellerim titredi. Üçüncü gün gitmedim. Bir daha da gitmedim.'],
      ['ece', 'Babam eczacı. Dedem doktordu. Annem beni herkese “Bizim doktorumuz” diye tanıtır. Hâlâ öyle biliyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: '(dinle)', y: 1 }, { t: 'İki yıl mı?', y: 0, cevap: 'Bir buçuk. İki olacak.' }] }],
      next: 'd4b' },

    d4b: { set: 'hastane', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Ece çay bardağını iki eliyle tutuyor. Avuçlarındaki yanıklar plastiğin üstünde pembe pembe duruyor.'],
      ['ece', 'Bir buçuk yıldır Gece Fırını’ndayım. Cemal Abi beni kapıda gördü, sormadan işe aldı. Kirayı oradan ödüyorum. Annemin yolladığı intern maaşına hiç dokunmadım.'],
      ['ece', 'Telefonda o kadar sordun ki az kalsın anlatıyordum. Sonra kapıyı kilitledim. Kusura bakma.', 'k2_ece_zorla'],
      ['ece', 'Hiç sormadın. O yüzden anlatabiliyorum galiba. Soranlara anlatamıyorum.', 'k2_ece_birak'],
      [N, 'Selim koridorun ucundan geliyor. Ece’ye alçak sesle bir şey söylüyor; yalnızca son cümlesini duyuyorsun: “Dekanlıkta dosyan açık. Dönersen yer var.”'],
      [N, 'Ece cevap vermiyor. Selim gidince çayına bakıyor.'],
      ['ece', 'Selim’le aynı gruptaydık. Bir ara... neyse. Ben bırakınca o da beni bıraktı. Şimdi kapıyı tutuyor. Tuhaf.']],
      ipucu: 'Ece hayatının en büyük yalanını şimdi sana anlattı. İlk cümlen ona ne kadar yalnız olduğunu söyleyecek.',
      choices: [
        { t: '“Fırın da bir hayat, Ece. Kimseye borçlu değilsin.”', to: 'd5_r', set: 'ece_firin_hayat', guven: { ece: +1 }, adim: 'e4_cati.dinle' },
        { t: '“Selim haklı olabilir. Dönmek istemez misin?”', to: 'd5_r', set: 'ece_don', adim: 'e4_cati.dinle' },
        { t: 'Bir şey deme. Omzuna dokun.', to: 'd5_r', set: 'ece_omuz', guven: { ece: +1 }, adim: 'e4_cati.dinle' }] },

    d5_r: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Ece başını kaldırıp sana bakıyor. “Cemal Abi de öyle diyor” diyor. “Hamurun da bir hayat olduğunu.”', 'ece_firin_hayat'],
      [N, 'Ece omuz silkiyor. “Bilmiyorum” diyor. “Bazen istiyorum. Sonra ellerim aklıma geliyor.”', 'ece_don'],
      [N, 'Omzu bir an gerginleşiyor, sonra gevşiyor. Başını senin omzuna yaslamıyor ama çekip gitmiyor da.', 'ece_omuz']],
      next: 'd5' },

    d5: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Kaan serumun yanında uyanmış, tavana bakıyor. Yanına oturuyorsun.'],
      ['kaan', 'Babam beni tıp dershanesine yazdırdı. Gitarımı sattı, parasını dershaneye verdi. Ben de Bursa’dan kaçtım. Abla burada diye.'],
      ['kaan', 'Senin taşınmandan üç hafta önce geldim. Çatının eski anahtarı Melahat Hanım’ın defterindeydi, “Çatı” yazan bir zarfta. Kilit paslıydı, dönmedi. Abla kesip yenisini taktı.'],
      ['kaan', 'Abla bana dairenin anahtarını da kopyalattı. Ben bir kez kilitliyorum, o iki kez. O gece mutfakta da ben vardım.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gitarını mı sattı?', y: 1, cevap: 'Sattı. Ben de onu. Aynı gün.' }, { t: '(başını salla)', y: 0 }] }],
      next: 'd5b' },

    d5b: { set: 'hastane', on: ['kaan'], lines: [
      ['kaan', 'Kapını açtın, mutfağa yürüdün. Ben tezgâhın arkasındaydım. Işığı yakmadan önce çıktım. Az kalsın.', 'k1_gece_ac'],
      ['kaan', 'Duvara vurdun, yan komşu kalktı. Ben çatıya koştum. Sonra bütün gece duvardan bir şey kaydediyor sandım.', 'k1_gece_umut'],
      ['kaan', 'Kapına dayanıp dinledin. Biliyorum, nefesini duydum. Ben de nefesimi tuttum. Ödeştik.', 'k1_gece_kayit'],
      [N, 'Kaan bir süre susuyor. Sonra sesini alçaltıyor, hemşire duymasın diye.'],
      ['kaan', 'Bir şey daha var. Salı sabahları biri geliyor. Tık tık, sert ayakkabı. Senin kapını açıyor. Sonra içeride klik klik sesleri.'],
      ['kaan', 'Ben çatı kapısının aralığından gördüm ama yüzünü göremedim. Sadece ayakkabılarını. Sivri burunlu.']],
      next: 'g4umut' },

    // Mini oyun (sohbet): Umut yazıyor.
    g4umut: { set: 'hastane', on: [], lines: [
      [N, 'Hemşire Kaan’ın kolundaki bandı çıkarırken telefonun titriyor. Mesaj Umut’tan.']],
      ipucu: 'Umut duvardan dinler ama bugün duvar susuyor. Ona ne kadarını anlatırsan, akşam kapında o kadar tencere olur.',
      oyun: { tur: 'sohbet', kim: 'umut', soru: 'Umut yazıyor. Cevap ver.', akis: [
        ['umut', 'üç saattir duvardan hiç ses yok'],
        ['umut', 'iyi misiniz', 'tasi_umut'],
        { secenek: [
          { t: 'Hastanedeyiz. Ece’nin kardeşi hasta.', y: 1, cevap: [['umut', 'kardeşi mi? çatıdaki öksürük'], ['umut', 'tamam. sormuyorum. ne lazım']] },
          { t: 'Dışarıdayız, merak etme.', y: 0, cevap: [['umut', 'merak etmiyorum. dinliyorum. aynı şey değil']] },
          { t: 'Beni dinlemeyi bırak Umut.', y: -1, cevap: [['umut', 'haklısın. kapattım. mikrofonu da kapattım']] }] },
        ['umut', 'akşam mercimek yapıyorum. annemin tarifi. hep fazla oluyor'],
        { secenek: [
          { t: 'Getir. Kimyonu bol olsun.', y: 1, cevap: [['umut', 'kimyon her şeyi çözer. annem öyle der']] },
          { t: 'Bakarız.', y: 0, cevap: [['umut', 'bakarız iyi bir cevap. mercimek bekler']] },
          { t: 'Gerek yok.', y: -1, cevap: [['umut', 'tamam'], ['umut', 'yine de yaparım. fazla olur']] }] }],
        sonucMetni: { iyi: 'Umut bir tencere emojisi atıyor.', orta: 'Umut “peki” yazıyor.', kotu: 'Umut görüldü bırakıyor. Duvar bu akşam daha kalın.' } },
      choices: [
        { t: 'Umut’a olanı anlattın.', to: 'd5e', sonuc: 'iyi', set: 'g4_umut_haber', guven: { umut: +1 }, adim: 'e4_cati.umut' },
        { t: 'Umut’u geri çevirdin.', to: 'd5e', sonuc: 'kotu', set: 'g4_umut_soguk' },
        { t: 'Umut’a kısaca yazdın.', to: 'd5e', set: 'g4_umut_kisa' }] },

    d5e: { set: 'hastane', on: ['ege'], soru: 'Ege’ye ne diyeceksin?', lines: [
      [N, 'Telefon bu sefer çalıyor. Ege. Saat on bir; vardiyan dokuzda başlamıştı.'],
      ['ege', 'Neredesin? Sevim Abla beni tezgâha tek başıma bıraktı. Üç latte yaptım, üçü de patates. Bir müşteri ağladı.'],
      ['ege', 'Şaka şaka. Ağlamadı. Ama sen hiç geç kalmazsın. İyi misin?'],
      [N, 'Ege’nin sesinde gerçek bir merak var. Arkada dede makinesinin homurtusu.']],
      ipucu: 'Ege senin hiç geç kalmadığını biliyor. Bugün ona ne kadar açılacağına sen karar ver.',
      choices: [
        { t: '“Hastanedeyim. Ece’nin kardeşi hasta. Akşam anlatırım.”', to: 'd5f', set: 'ege_haber', guven: { ege: +1 } },
        { t: '“Uyuyakaldım, kusura bakma. Yarın iki vardiya girerim.”', to: 'd5f', set: 'ege_yalan' }] },

    d5f: { set: 'sokak', mood: G, on: ['ece', 'kaan'], soru: 'Kaan simitçiye bakıyor. Ne yapacaksın?', lines: [
      ['ege', 'Hastane mi? Tamam. Hiçbir şey sorma, ben hallederim. Sevim Abla’ya da bir şey derim. Ne derim bilmiyorum ama derim.', 'ege_haber'],
      ['ege', 'Uyuyakaldın mı? Sen mi? Tamam. Peki. Yarın sekiz elli dokuz.', 'ege_yalan'],
      [N, 'Ege gülerek kapatıyor ama gülüşü biraz kısa.', 'ege_yalan'],
      [N, 'Öğleden sonra hastaneden çıkıyorsunuz. Kaan’ın elinde antibiyotik ve şurup var. Kapının önünde bir simitçi duruyor.'],
      [N, 'Kaan simitçiye bakıyor. Cebini yokluyor; boş. Yine de bakmaya devam ediyor.']],
      ipucu: 'Kaan üç haftadır yarım simitle yaşıyor. Küçük bir şey ona büyük bir şey söyleyebilir.',
      choices: [
        { t: 'Üç simit al. Birini bütün olarak Kaan’a ver.', to: 'd5g_r', set: 'simit_ver', guven: { kaan: +1 } },
        { t: '“Eve gidince yemek var, sabret.”', to: 'd5g_r', set: 'simit_yok' }] },

    d5g_r: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Kaan simidi bu kez bölmüyor. Bütün yiyor, ilk kez yarısını saklamadan. Simitçi bir dördüncüyü sarıp uzatıyor: “Hastaya.”', 'simit_ver'],
      [N, 'Kaan başını sallıyor. Simitçinin önünden geçerken gözünü kaçırıyor.', 'simit_yok']],
      next: 'd5g' },

    d5g: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Yol Yeldeğirmeni’nden geçiyor. Gece Fırını’nın kepengi yarıya inik, altından Cemal Abi’nin ayakları görünüyor.'],
      [N, 'Kepenk kalkıyor. Cemal Abi Ece’yi, Kaan’ı, koldaki bandı görüyor. Tek kelime etmeden içeri dönüp bir torba getiriyor.'],
      [N, 'İki somun, bal, pekmez. “Pekmez kan yapar” diyor. Kaan’ın saçını baba gibi karıştırıyor. Kaan donup kalıyor.'],
      ['kaan', 'Babam hiç böyle yapmadı. Saçıma dokunmadı yani. Saçımı kestirdi bir kere, zorla.'],
      [N, 'Ece bir adım önde yürüyor. Durup bekliyor, sonra yine bir adım önde. Kaan’ın elini tutmuyor ama hiç de uzaklaşmıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(Kaan’ın omzuna vur)', y: 1, cevap: 'Tamam. Tamam. İyiyim.' }, { t: '(sus)', y: 0 }] }],
      next: 'd5h' },

    // Ek sahne (karışıklık): Cemal Abi Ece'ye bu gece izin veriyor; gece ikideki ilacı kim verecek? Karşılığı d9'da.
    d5h: { set: 'sokak', mood: G, on: ['ece', 'kaan'], soru: 'Gece ikideki ilacı kim verecek?', lines: [
      [N, 'Cemal Abi kepengin altından sesleniyor: “Ece, bu gece gelme. Kardeşinin başında dur. Hamuru ben yoğururum, bir gece bozuk olsun.”'],
      ['ece', 'Gelirim abi. Antibiyotik on iki saatte bir. Gece ikide verip çıkarım, sabah dönerim.'],
      [N, 'Cemal Abi cevap vermiyor, kepengi indiriyor. Ece ilaç kutusundaki saati okuyor, sonra sana bakıyor. Gözlerinin altı mor.']],
      ipucu: 'Ece iki gündür uyumadı. Birinin gece ikide uyanması gerekiyor.',
      choices: [
        { t: '“Sen uyu. İkideki ilacı ben veririm, alarm kurarım.”', to: 'd6', set: 'g4_ilac_sen' },
        { t: '“Cemal Abi haklı. Evde kal, ilacı sen ver.”', to: 'd6', set: 'g4_ilac_ece' }] },

    d6: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'umut?g4_umut_haber'], soru: 'Kaan nerede, nasıl kalacak?', lines: [
      [N, 'Akşam. Kaan salondaki kanepede, battaniyenin altında. Elinde antibiyotik, sehpada Cemal Abi’nin yolladığı pekmez.'],
      [N, 'Kapı çalıyor. Umut elinde bir tencere mercimekle duruyor. Kimyon kokusu bütün eve yayılıyor. Kaan’a bakıp yalnızca “Kaşık getireyim” diyor.', 'g4_umut_haber'],
      [N, 'Kolunun altında bir kitap ve eski bir gitar da var. Kitabın adı “Ses Mühendisliğine Giriş.” Kaan’ın gözleri ateşin içinden parlıyor.', 'g4_umut_haber'],
      [N, 'Kapının önünde bir tencere mercimek. Üstünde bir not: “Fazla oldu. U.”', 'g4_umut_soguk'],
      [N, 'Kapının önünde bir tencere mercimek. Üstünde bir not: “Fazla oldu. U.”', 'g4_umut_kisa'],
      ['ece', 'Çatıya dönemez. Orası soğuk, ateş yine çıkar. Ama burada da... sözleşmede bir madde var. Kiralananı başkasına kullandıramazsın.'],
      [N, 'Ece sana bakıyor. Bu ev ikinizin. Kaan’ın kalıp kalmayacağına ikiniz karar vereceksiniz.']],
      ipucu: 'Kaan’ı saklarsan Ece’nin yanında durursun ama bir madde ihlal edilir. Ailesine haber verirsen Kaan’ın güveni sınanır.',
      choices: [
        { t: '“Kalsın. Salonda. Kimseye söylemeyiz. İyileşene kadar biz bakarız.”', to: 'd6r_r', set: 'k4_kaan_sakla', guven: { ece: +1, kaan: +1 },
          buyuk: 'Kaan’ı evde saklamaya karar verdin. Ece’nin sırrı artık senin de sırrın.' },
        { t: '“Kalsın. Ama bir hafta. Bir hafta içinde ailesi Kaan’ın iyi olduğunu öğrenecek.”', to: 'd6r_r', set: 'k4_kaan_aile', guven: { kaan: -1 },
          buyuk: 'Kaan’a bir hafta verdin. Ailesi onun iyi olduğunu öğrenecek.' }] },

    d6r_r: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Ece’nin omuzları iniyor. “Teşekkür ederim” diyor. Kaan kanepeden başını kaldırıp senin için bir kaşık mercimek ayırıyor.', 'k4_kaan_sakla'],
      ['kaan', 'Ses çıkarmam. Salı sabahları da çatıya çıkarım. Kimse bilmez.', 'k4_kaan_sakla'],
      [N, 'Kaan battaniyeyi başına çekiyor. Ece bir süre susuyor, sonra “Haklısın” diyor. “Bir hafta.” Sesinde kırgınlık var ama kızgınlık yok.', 'k4_kaan_aile'],
      ['kaan', 'Bir haftada babam değişmez. Ama tamam. Söz verdim sayılır.', 'k4_kaan_aile']],
      next: 'd6r' },

    d6r: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Kapı çalıyor. Saniye Teyze, elinde Paşa’nın mama kabıyla duruyor. Kanepedeki Kaan’ı görüyor ve hiç şaşırmıyor.'],
      [N, 'Saniye Teyze anlatıyor: Paşa bir hafta önce kapı önündeki mamayı kaybetmiş. Defterine “pıt pıt adımlar, gece üç” yazmış. Şimdi o adımların sahibini görüyor.'],
      ['kaan', 'Bir kere. Bir kere mamasını yedim. Çok açtım. Paşa kızmadı ama.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme ama. Ciddiyim.' }, { t: '(Saniye Teyze’ye bak)', y: 0 }] }],
      next: 'd6y' },

    // Ek sahne (yan karakter): Saniye Teyze'nin defteri. Kaan deftere yazılsın mı? Karşılığı d7'de, kapıda.
    d6y: { set: 'ev', mood: 'gece', on: ['saniye', 'kaan'], soru: 'Saniye Teyze defterine ne yazsın?', lines: [
      [N, 'Saniye Teyze hırkasının cebinden küçük, kareli bir defter çıkarıyor. Kalemin ucunu diliyle ıslatıyor.'],
      ['saniye', 'Kırk yıldır bu merdivenden kim geçtiyse yazarım. Adını yazmazsam olmaz. Ama nasıl yazayım, onu siz söyleyin.'],
      [N, 'Kaan battaniyeyi çenesine kadar çekiyor. Ece mutfak kapısında, elinde kurulanmamış bir bardak.']],
      ipucu: 'Saniye Teyze’nin defteri bu binanın tek tanığı. İçinde ne yazdığı, ileride kimin işine yarayacağını belirler.',
      choices: [
        { t: '“Yazmayın Saniye Teyze. Bu çocuk hiç gelmedi.”', to: 'd6y_r', set: 'g4_defter_yok' },
        { t: '“Yazın. Misafir diye. Gelişi ve saati, o kadar.”', to: 'd6y_r', set: 'g4_defter_misafir' }] },

    d6y_r: { set: 'ev', mood: 'gece', on: ['saniye', 'kaan'], lines: [
      [N, 'Saniye Teyze Paşa’yı kucağına alıp gidiyor. Kapıda dönüp defterini gösteriyor: “Bir sayfayı boş bıraktım. Ben söylemem.”', 'g4_defter_yok'],
      [N, 'Saniye Teyze Paşa’yı kucağına alıp gidiyor. Kapıda dönüp okuyor: “Misafir, on yedi yaşında, pıt pıt yürür. Gece üç.” Kaan gülmemek için yastığı ısırıyor.', 'g4_defter_misafir']],
      next: 'd6k' },

    d6k: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], soru: 'Kardeşler kavga ediyor. Ne yapacaksın?', lines: [
      [N, 'Saniye Teyze gidince Kaan kanepede doğruluyor. Sesi çatlak ama kararlı.'],
      ['kaan', 'Abla, annemi arayacağım. Üç haftadır uyumuyordur. Ben biliyorum onu.'],
      ['ece', 'Ararsan babam gelir. Babam gelirse seni dershaneye geri götürür. Beni de... beni de görür.'],
      ['kaan', 'Seni görsün! Ne olacak? Fırında çalışıyorsun diye ölmez kimse.'],
      [N, 'Ece’nin yüzü kızarıyor. Bir şey söyleyecek, söylemiyor. Mutfağa gidip bardakları yıkamaya başlıyor; hepsi zaten temiz.'],
      [N, 'Kaan sana bakıyor. Ece sana bakmıyor ama sırtı seni dinliyor.']],
      ipucu: 'İki kardeş aynı korkunun iki ucunda. Kimin yanına geçtiğin, ikisinin de sana güvenini değiştirir.',
      choices: [
        { t: 'Kaan’ın yanına otur: “Annen oğlunu merak ediyor. Bu yanlış değil.”', to: 'd6s', set: 'kavga_kaan', guven: { kaan: +1, ece: -1 } },
        { t: 'Mutfağa git, Ece’nin yanında dur: “Ne zaman söyleneceğine o karar versin.”', to: 'd6s', set: 'kavga_ece', guven: { ece: +1, kaan: -1 } },
        { t: '“İkiniz de haklısınız. Bu gece kimse kimseyi aramıyor. Yarın konuşuruz.”', to: 'd6s', set: 'kavga_orta' }] },

    d6s: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Kaan başını yastığa gömüyor. “Teşekkürler” diyor. Mutfakta bir bardak biraz sert bırakılıyor.', 'kavga_kaan'],
      [N, 'Ece yıkadığı bardağı kuruluyor, sana uzatıyor. “Sağ ol” diyor. Kanepeden Kaan’ın derin, kırgın bir nefesi geliyor.', 'kavga_ece'],
      [N, 'İkisi de bir süre susuyor. Sonra Kaan “Tamam” diyor. Ece “Tamam” diyor. Aynı anda. İkisi de buna gülmemeye çalışıyor.', 'kavga_orta'],
      [N, 'Kaan battaniyenin altından telefonunu çıkarıyor, bir şarkı açıyor. Kendi sesi. “Kırk İki Basamak.”'],
      ['kaan', 'Bu apartmanın şarkısı. Kırk iki basamak. Otuz dokuzuncu gıcırdıyor, o yüzden otuz dokuzuncu nota bozuk. Bilerek.']],
      next: 'd6t' },

    // Ek sahne (gündelik): Kaan buzdolabındaki boş beşinci kurala bir şey yazmak istiyor. Karşılığı d9'da, sabah.
    d6t: { set: 'ev', mood: 'gece', on: ['kaan', 'ece'], soru: 'Kaan beşinci kuralı yazsın mı?', lines: [
      [N, 'Kaan battaniyeye sarınıp mutfağa kadar yürüyor. Buzdolabındaki dört kurala uzun uzun bakıyor, silinmiş beşincinin izinde parmağını gezdiriyor.'],
      ['kaan', 'Beşinci kural boş. Bir şey yazabilir miyim? Burada kalacaksam kurallara uyarım. Kural yazmak daha kolay ama.'],
      ['ece', 'Kaan, yat. Ateşin var.'],
      [N, 'Kaan mıknatıslı kalemi kapmış bile. Ece’ye değil, sana bakıyor.']],
      ipucu: 'Bu buzdolabı evin anayasası. Kime kalem verdiğin, evin kime ait olduğunu da söyler.',
      choices: [
        { t: '“Yaz. Ama kısa olsun.”', to: 'd7', set: 'g4_kural_kaan' },
        { t: '“O satır Ece’nin. O karar versin.”', to: 'd7', set: 'g4_kural_ece' }] },

    d7: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Telefonuna mahalle grubundan bir bildirim düşüyor. Biri bir ilanı paylaşmış: “Lale Apartmanı’nda günlük kiralık daire, yakında. Moda’ya beş dakika.” Fotoğraf yok.'],
      [N, 'İlanın altında bir numara var. Tolga’nın kartvizitindeki numara.'],
      ['ece', 'Günlük kiralık mı? Hangi daire? Bizim mi?'],
      [N, 'Kaan kanepeden doğruluyor. Salı sabahları duyduğu deklanşör sesleri artık bir anlam kazanıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bizim daire.', y: 0, cevap: 'Olamaz. Nevzat Bey izin vermez.' }, { t: '(sus)', y: 0 }] }],
      next: 'd7t' },

    // Ek sahne (karışıklık): Tolga arıyor, yarın sabah eve fotoğrafçı göndermek istiyor. Karşılığı d9'da.
    d7t: { set: 'ev', mood: 'gece', on: ['tolga'], soru: 'Tolga’ya ne diyeceksin?', lines: [
      [N, 'Telefonun çalıyor. Numara kayıtlı değil ama tanıyorsun: ilandaki numara. Mutfağa geçip açıyorsun.'],
      ['tolga', 'İyi akşamlar. Rahatsız etmiyorum umarım. Yarın on bir gibi bir fotoğrafçı arkadaş uğrayacak. Sigorta için, ışık ölçümü. On dakika sürmez.'],
      ['tolga', 'Siz okulda olursunuz zaten. Doktor hanım da uyur. Anahtar bende var, zahmet etmeyin.'],
      [N, 'Salondan Kaan’ın öksürüğü geliyor. Telefonu göğsüne bastırıyorsun. Tolga duydu mu?']],
      ipucu: 'Tolga bu evde kimin olduğunu bilmek istiyor. Cevabın ya kapıyı kapatır ya da ona yeni bir soru verir.',
      choices: [
        { t: '“Gelmeyin. Evde hasta var.”', to: 'd8', set: 'g4_tolga_hasta' },
        { t: '“Kiracının evine randevusuz girilmez. Yazılı bildirin.”', to: 'd8', set: 'g4_tolga_ret' }] },

    d8: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], soru: 'Hülya Hanım’a bir şey yazacak mısın?', lines: [
      [N, 'Gece on bir. Ece’nin telefonu masada titriyor. Ekranda “Annem.” Ece açmıyor. Bir sesli mesaj düşüyor; Ece hoparlörü açıyor.'],
      [N, 'Kadının sesi boğuk: “Ece, Kaan kayıp. Üç haftadır. Baban polise gitti, kayıp ilanı verdik. Sen bir şey biliyor musun? Sen benim doktorumsun, bir şey yap.”'],
      [N, 'Ece mesajı sonuna kadar dinliyor. Sonra parmakları hızla yazıyor: “Bende değil anne. Bilmiyorum.” Gönderiyor.'],
      [N, 'Kanepede Kaan sırtını dönmüş. Uyuyor gibi yapıyor ama omuzları titriyor.'],
      [N, 'Ece telefonu masada bırakıp banyoya giriyor. Ekranda annesinin numarası açık duruyor. Hülya Demir.']],
      ipucu: 'Bir anne üç haftadır oğlunu arıyor. Bir abla her şeyi kendi zamanında söylemek istiyor. Araya girersen biri sana teşekkür eder, biri seni affetmeyebilir.',
      choices: [
        { t: 'Numarayı kendi telefonuna kaydet. Gece yaz: “Kaan iyi, güvende. Bir arkadaşı.”', to: 'd9', set: 'k4_hulya_yaz',
          buyuk: 'Hülya Hanım’a Kaan’ın iyi olduğunu gizlice yazdın. Ece bunu bilmiyor.' },
        { t: 'Ekrana dokunma. Bu Ece’nin kararı.', to: 'd9', set: 'k4_hulya_sus', guven: { ece: +1 },
          buyuk: 'Ece’nin sırrına dokunmadın. Hülya Hanım hâlâ oğlunu arıyor.' }] },

    d9: { set: 'ev', mood: 'gece', son: true, on: ['kaan'], lines: [
      [N, 'Saat ikide yazıyorsun. Mesaj iletiliyor. Bir dakika sonra “Görüldü.” Cevap gelmiyor. Sonra tek bir kelime: “Allahım.”', 'k4_hulya_yaz'],
      [N, 'Telefonu ters çevirip yatıyorsun. Yan odadan Ece’nin nefesi geliyor. Bilmiyor.', 'k4_hulya_yaz'],
      [N, 'Ece banyodan çıkıyor, telefonunu alıp odasına giriyor. Kapıyı kapatıyor, kilitlemiyor.', 'k4_hulya_sus'],
      [N, 'İlaç için kurduğun alarm çalıyor. Kaan’a antibiyotiğini veriyorsun. Gözlerini açmadan içiyor, “Sağ ol” diye mırıldanıp yine uyuyor.', 'g4_ilac_sen'],
      [N, 'Ece’nin ilaç alarmı çalıyor. Salondan bir bardak suyun, bir kaşığın sesi geliyor; sonra Ece’nin çıplak ayakları koridorda.', 'g4_ilac_ece'],
      [N, 'Gece üçte salondan çok alçak bir gitar sesi geliyor. Kaan Umut’un ödünç verdiği eski gitarı çalıyor.', 'g4_umut_haber'],
      [N, 'Gece üçte salondan çok alçak bir mırıltı geliyor. Kaan gitarsız, ağzıyla bir şarkı söylüyor.', '!g4_umut_haber'],
      [N, '“Kırk iki basamak, otuz dokuzu kırık.” Otuz dokuzuncu notada sesi bilerek bozuluyor.'],
      [N, 'Tolga’nın gece yarısı attığı mesaj hâlâ ekranda: “Geçmiş olsun. Hastanız kim, sorabilir miyim?” Cevap vermiyorsun; mesaj “görüldü” olarak kalıyor.', 'g4_tolga_hasta'],
      [N, 'Tolga gece yarısı yazmış: “Peki. Yazılı bildiririz.” Arkasından göz kırpan bir surat.', 'g4_tolga_ret'],
      [N, 'Sabah buzdolabında beşinci kural yazıyor, yuvarlak harflerle: “Otuz dokuzuncu basamağa basılmaz.” Altına Ece kendi köşeli yazısıyla eklemiş: “Ateşi olan da kalkmaz.”', 'g4_kural_kaan'],
      [N, 'Sabah buzdolabında beşinci satır hâlâ boş. Kalemin kapağı açık kalmış; Ece bir şey yazmaya başlayıp vazgeçmiş.', 'g4_kural_ece'],
      [N, 'Sabah kapının altından kırmızı damgalı bir zarf giriyor. Üstünde “Noter” yazıyor.']],
      gelecek: 'Noterden gelen ihtarname “ihtiyaç nedeniyle tahliye” diyor. Ve dördüncü maddeyi hatırlatıyor: kiralananı başkasına kullandıramazsın.' }
  }
};
