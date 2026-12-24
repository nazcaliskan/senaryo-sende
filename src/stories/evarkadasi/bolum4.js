import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 4: "Çatıdaki Misafir"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Ece sabah çatıdan Kaan'la iner. İtiraf: tıp fakültesini beşinci sınıfta bıraktı, bir buçuk yıldır Gece Fırını'nda hamurcu;
// kardeşi Kaan üç hafta önce Bursa'dan kaçtı, çatı arasında yaşıyor; çatı anahtarı Melahat Hanım'ın Ev Defteri'nin arasındaydı,
// yeni asma kilidi Ece taktı. Kaan'ın ateşi yükselir: hastane acili, veli sorunu, Ece'nin eski sınıf arkadaşı Dr. Selim.
// Kaan'ın gündüz duyduğu "tık tık" ayak sesleri. Saniye Teyze Kaan'ı merdivende yakalar. Bölüm, Hülya Hanım'ın sesli mesajıyla
// ("Kaan kayıp, baban polise gitti") ve Ece'nin "Bende değil anne" cevabıyla biter.
//
// Mekânlar: ev (ev içi), hastane (devlet hastanesinin acili), sokak (hastaneden dönüş, akşam), apartman (merdiven, çatı arası).
// Yeni karakter: kaan (index.js cast'ta). Dr. Selim ve Cemal Abi yalnızca anlatıcı ağzından.
// Ölçer: kaan (güven) bu bölümde başlar.
// Önceki bölümlerden okunan bayraklar: cati_cal, cati_dinle, cati_not, hulya_ara, kovala, foto_cek, birak, birlikte, ayri,
//   dogru_iste, firin_durust, firin_kuzen, cemal_sor, recel_postit, umut_cay, iskele_umut, iskele_ege, ege_merdiven, sardunya.
// Bu bölümün bayrakları:
//   kapusonlu_hediye / recel_sor / ates_once    Kaan'a ilk söz
//   ece_soyle / sir_tut / kosul                 Ece'nin itirafına cevap (kosul: "bana yalan yok")
//   acil / eczane / umut_yardim                 ateş yükselince
//   dogru_kayit / ece_konus / kaan_secsin       acilde kayıt
//   selim_ort / ece_yuzles / kaan_iceri         Dr. Selim Ece'yi tanıyınca
//   telefon_ac / el_tut / kaan_konus            annesi yedinci kez arayınca
//   salon_kal / cati_kal / umut_sor             Kaan nerede kalacak (6. bölüm okur)
//   saniye_sir / kuzen_yalan / pasa_arkadas     Saniye Teyze Kaan'ı yakalayınca (saniye_sir: 6 ve 9. bölüm okur)
//   balkon_umut / ege_ara / aile_masa           gecenin sonu

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev e4_cati.
//   d2 bölündü: Ev Defteri’nden sonra g4cati (ara: çatı arasının anlatı satırları oyuna döndü) -> d2b (öksürük, ateş, karar).
//     g4_kirk_iki (çatlak telefondaki "Kırk İki Basamak"; d6'da anılır) / g4_cati_gurultu (otuz dokuzuncu basamağa bastın; d7'de Saniye Teyze anar)
//   d5 süreli karar (varsayılan el_tut). d6 bölündü: telefon tepkilerinden sonra (Umut yardıma gelmediyse) g4umut (sohbet: Umut duvardan ses alamıyor)
//     -> d6b. g4_umut_haber / g4_umut_soguk (d8'de Umut’un tenceresinde anılır)
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Çatı kapısının arkasında biri yaşıyor. Kese kâğıdında yarım simit vardı.'],
    ['Kapüşonlunu giymiş genci iskelede kovaladın.', 'kovala'],
    ['Kapüşonlunu giymiş gencin fotoğrafını çektin. Yüzü Ece’ye benziyordu.', 'foto_cek'],
    ['Nevzat Bey balkonda Melahat Hanım’ı anlattı. Sardunyalar akşamüstü sulanırmış.'],
    ['Gece yarısı çatıdan bir öksürük geldi. Sonra Ece’nin sesi: “Sus. Uyusunlar.”']],
  gorevler: [
    { id: 'e4_cati', ad: 'Çatıdaki misafiri ayağa kaldır', alt: 'Kaan ateşler içinde. Ece’nin sırrı ortada. Sıra sende.',
      adimlar: [{ id: 'ates', ad: 'Önce ateşe bak' }, { id: 'cati', ad: 'Çatı arasını tanı' }, { id: 'kayit', ad: 'Acilde doğruyu yazdır' }, { id: 'umut', ad: 'Umut’a haber ver' }], gerek: 3,
      odul: { set: 'e4_cati', guven: { kaan: +1 }, not: 'Kaan buzdolabına bir yıldız çizdi. Uçları eşit değil ama beş tane.' } }],
  nodes: {
    g4soguk: { set: 'hastane', soguk: true, lines: [
      [N, 'Floresan ışığı. Bir triyaj masası. Hemşire kalemini kaldırıyor: “Annesinin adı?”'],
      [N, 'Yanında bir kız var, elinde bir röntgen. Işığa tutuyor. Elleri titremiyor.'],
      [N, 'Bir sedyenin üstünde, senin gri kapüşonlunu giymiş biri öksürüyor. Kapüşon sana yakışırdı. Ona daha çok.'],
      [N, 'Bu soruyu duymadan önce mutfağına iki kişi inecek. Sabah yedi.']],
      next: 'd0' },

    d0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 4 · Çatıdaki Misafir', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah yedi. Kapı açılıyor ve Ece içeri yalnız girmiyor. Arkasında, senin gri kapüşonlunun içinde titreyen bir çocuk var.'],
      [N, 'Uzun, ince, omuzları kapüşonluda kaybolmuş. Yanakları ateşten kıpkırmızı. Gözleri Ece’nin gözleri: aynı kahverengi, aynı yorgunluk.'],
      [N, 'Burnu açılmış beyaz spor ayakkabılarını çıkarıp Ece’ninkilerin yanına diziyor. Topukları aynı hizada. Ablasından öğrenmiş.'],
      [N, 'Göğsünde fakültenin logosu. Senin kapüşonlun. Şimdi o incelmiş dirsekler başkasının.'],
      [N, 'Dün gece kapıyı çaldığında Ece sadece yüzünü göstermişti. Şimdi her şeyi gösteriyor. Elini çocuğun sırtına koyuyor. Tanıştırma değil bu, teslim.', 'cati_cal'],
      [N, 'Dün gece kapıda dinleyip sessizce inmiştin. Ece biliyor. Bakışından belli. Ama bir şey demiyor.', 'cati_dinle'],
      [N, 'Elinde Cemal Abi’nin boş kese kâğıdı, üstünde senin yazın: “Ben aşağıdayım.” Ece kâğıdı tezgâhta mektup gibi düzlüyor.', 'cati_not'],
      [N, 'Telefonun gece üç kez çaldı: Hülya Demir. Ece bilmiyor. Telefon cebinde taş gibi.', 'hulya_ara'],
      [N, 'Ece’nin gözaltları mor. Arka cebinden ucunda ayıcık olan bir çocuk termometresi sarkıyor.'],
      [N, 'Çocuk mutfağın ortasında dikiliyor. Kimse otur demediği için oturmuyor.'],
      ['kaan', 'Merhaba. Ben Kaan. Kapüşonlunu... yıkayıp vereceğim. Çatı çok soğuk. Bir gece aldım, sonra geri koyacaktım. Koyamadım. Özür dilerim.'],
      [N, 'Sesi ateşten kısık. “Özür dilerim”i öyle düzgün söylüyor ki, yuvarlak, eğri harflerle bir post-it’e de yazabilirdi. Zaten yazmıştı.'],
      [N, 'İskelede simidini ikiye bölen çocuk bu. O gün gözleriniz karşılaşmıştı. O da hatırlıyor.', 'kovala'],
      [N, 'Fotoğraftaki bulanık yüz, net logo, eski spor ayakkabılar. O ayakkabılar şimdi senin ayakkabılığında.', 'foto_cek'],
      [N, 'İskelede gitmesine izin vermiştin. Şimdi senin mutfağında. Ve sen ona hâlâ tek soru sormadın.', 'birak'],
      [N, 'Ayakkabısına bakıyor: “Bunu sizin tutkalınızla yapıştırdım. Yarısını kullandım.” Bu çocuk her şeyin hesabını tutuyor.'],
      [N, 'Ece termometreyi koltuğunun altına sokuyor. Bir dakika sessizlik. Ötüyor: otuz sekiz buçuk. Gece otuz dokuzdu.'],
      ['ece', 'Kardeşim. Kaan. Kuzenim değil. Hiç kuzenim olmadı. Telefondaki fotoğraf onun. Reçel onun. Yoğurt onun. Post-it onun. Kapüşonlu onun. Gece dörtte gelen o. Ben değilim. Ben gerçekten işteydim.'],
      [N, 'Üç haftadır içinde tuttuğu bir listeyi tek nefeste okudu. Kaan da sana bakıyor. İki çift aynı göz.'],
      ['ece', 'Kapıyı bir kez kilitlemesi de ondan. Anahtarımın kopyasını yaptırdım ona. Ben hep iki kez kilitlerim. O bilmiyordu.'],
      [N, 'Tek tur kilit. Unlu parmak izi. “Teşekkür ederim.” Bütün parçalar bir anda yerine oturuyor. Olay buymuş.'],
      [N, 'Peki şimdi? Kızacak mısın, soracak mısın, yoksa önce şu ateşe mi bakacaksın?']],
      ipucu: 'Ateşi olan bir çocuğa ilk cümle bir kapı açar. Bir şaka da açar. Bir hesap sormak ise kapıyı bir süre aralık tutar.',
      choices: [
        { t: '“Kapüşonlu sende kalsın. Sana daha çok yakışıyor.”', to: 'd1', set: 'kapusonlu_hediye', guven: { kaan: +1 }, toast: 'Kaan kapüşonun ipini çekti. Gülümsedi.' },
        { t: '“Vişne reçeli nasıldı peki?”', to: 'd1', set: 'recel_sor', guven: { kaan: +1, ece: +1 } },
        { t: '“Önce ateşin. Sonra her şey.”', to: 'd1', set: 'ates_once', guven: { ece: +1 }, adim: 'e4_cati.ates' }] },

    d1: { set: 'ev', mood: 'safak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Gerçekten mi? Bu fakülte benim fakültem değil ama. Ben hiçbir fakülteye girmeyeceğim. Babam öyle sanıyor ama.', 'kapusonlu_hediye'],
      [N, 'Kaan kapüşonlunun kollarını avuçlarının içine çekiyor. Ateşten titriyor ama gülümsemesi titremiyor. Ece’nin dudağının kenarı kıpırdıyor, bir yıldır görmediği bir şeyi görmüş gibi.', 'kapusonlu_hediye'],
      ['kaan', 'Çok güzeldi. Çok. Kaşıkla yedim. Kavanozun dibini ekmekle sildim. Sonra utandım. Yıkadım. Teşekkür ederim yazdım. Annen kim? Annene teşekkür ederim.', 'recel_sor'],
      [N, 'Ece gülmemek için dudağını ısırıyor ama başaramıyor, kısa ve kırık bir gülüş kaçıyor. Kaan da gülüyor ve öksürmeye başlıyor. Gülüşle öksürük birbirine karışıyor.', 'recel_sor'],
      [N, 'Ece Kaan’ı oturtuyor: su, iki tablet, ıslak havlu. Hızlı, kesin, ezberlenmiş hareketler. Hemşire gibi. Ya da doktor gibi.', 'ates_once'],
      [N, 'Kendine sandalye çekiyor ama oturmuyor, arkasını iki eliyle kavrıyor. Tutunacak bir şey lazım. Sana değil, buzdolabına bakarak konuşuyor.'],
      ['ece', 'Tıp fakültesi. Bursa’da başladım, İstanbul’a yatay geçtim. Beşinci sınıf. Ameliyathanede iki kez bayıldım. Üçüncüsünde bayılmadım ama ellerim titredi. Hasta... hasta iyiydi. Ben iyi değildim.'],
      ['ece', 'Bıraktım. Kimseye söylemeden. Babam eczacı. Dedem doktordu. Annem her bayram “Bizim doktorumuz” der. Ben bir sabah fakülteye gitmedim. Ertesi sabah da. Bir ay sonra fırına başladım.'],
      [N, 'Elleri sandalyenin arkasında. Avuçlarındaki yanıklar, bileğindeki ince çizgi. Ece onları sana göstermek için ellerini açmıyor, ama artık saklamıyor da.'],
      ['ece', 'Cemal Abi beni ilk gece işe aldı. Ellerime baktı, “Doktor elleri” dedi. Ben ağladım. O bir şey sormadı. Bir buçuk yıldır her gece hamur yoğuruyorum. Perşembeleri şarkı söylüyorum. Annem bilmiyor.'],
      ['ece', 'Kirayı fırından ödüyorum. Annem her ay “intern maaşı yetiyor mu” diye para göndermek istiyor. Almıyorum. Yalanın parasını almıyorum. Tek kuralım bu.'],
      [N, 'Kaan’a bakıyor. “O da üç hafta önce geldi. Bir gece fırının kapısında, sırt çantası, yırtık ayakkabı. Abla dedi. Başka bir şey demedi.”'],
      ['kaan', 'Babam beni tıp dershanesine yazdırdı. Gitarımı sattı. “Ablan gibi ol” dedi. Ablam gibi oldum. Ben de kaçtım.'],
      [N, 'Kaan bunu gözlerini açmadan, şaka yapar gibi söylüyor. Ece’nin yüzü bir an kırılıyor, sonra toparlanıyor. Sandalyenin arkasını bırakıp sonunda oturuyor.'],
      ['ece', 'Çatı arası. Nevzat Bey’in Ev Defteri, çekmecede. Melahat Hanım’ın defteri. Arasında eski bir anahtar vardı, “çatı” yazıyordu. Kapıyı açtım. Paslı kilidi kestim, yenisini taktım. Kural 5’i yazdım, sonra sildim.'],
      [N, 'Kural 5: Çatı kapısını aç. İşte o silinmiş satır. Sana yazmak istemiş, sonra korkmuş. Şimdi her şeyi söyledi. Sıra sende.'],
      [N, 'Madde 4 kafanda dönüyor: başkasına kullandıramaz. Bir yanda Tolga’nın “Yıl sonuna kadar boşalır”ı. Öbür yanda Hülya Demir’in “Ece, sen misin kızım?”ı.'],
      [N, 'Yani olay şu: ev arkadaşın doktor değil, fırıncı. Kuzeni yok, kardeşi var. Ve kardeşi senin başının üstünde, çatıda yaşıyor.'],
      [N, 'Kızgın mısın? Biraz. Üzgün müsün? Daha çok. Ama en çok merak ediyorsun: şimdi ne olacak?']],
      ipucu: 'Bir sırrı taşımayı kabul etmek ağırdır; reddetmek hafiftir ama bir şeyi kırar. Koşul koymak ise ikisinin ortasında bir köprü kurar.',
      choices: [
        { t: '“Annene söylemen lazım, Ece. İkisini de.”', to: 'd2', set: 'ece_soyle', guven: { ece: -1 } },
        { t: '“Sır bende. İkisi de.”', to: 'd2', set: 'sir_tut', guven: { ece: +1, kaan: +1 }, toast: 'Ece buzdolabındaki yıldıza dokundu.' },
        { t: '“Tamam. Bir koşulla: artık bana yalan yok.”', to: 'd2', set: 'kosul', guven: { ece: +1 } }] },

    d2: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Ece cevabını duyuyor. Bir şey söylemiyor ama yüzü her şeyi söylüyor.'],
      ['ece', 'Biliyorum. Biliyorum. Her gece biliyorum. Ama annemin sesini düşünüyorum. “Bizim doktorumuz.” Sonra telefonu kapatıyorum. Yarın diyorum. Bir buçuk yıldır yarın diyorum.', 'ece_soyle'],
      [N, 'Ece’nin sesi sertleşmiyor, yalnızca yoruluyor. Sanki bu cümleyi ona başkaları da söylemiş, Cemal Abi, belki de kendi aynası.', 'ece_soyle'],
      [N, 'Ece kalkıp buzdolabındaki yıldızın yanına bir yıldız daha çiziyor. Bu sefer uçları eşit. Sonra arkasını dönüp gözlerini siliyor.', 'sir_tut'],
      ['ece', 'Yalan yok. Tamam. Anlaştık. Şunu bil: bu üç haftada sana söylediğim her yalanı bir kâğıda yazdım. Kendime. Yedi tane. Kâğıt cebimde. İstersen okursun.', 'kosul'],
      [N, 'Cebinden katlanmış bir kâğıt uzatıyor. Okumadan cebine koyuyorsun. Ece’nin omuzları bir parmak iniyor. Bir buçuk yıllık yükten bir parmak.', 'kosul'],
      [N, 'Ece tezgâhın çekmecesini açıp Nevzat Bey’in ilk gün gösterdiği Ev Defteri’ni çıkarıyor. Melahat Hanım’ın yazısıyla doğalgaz, tarifler, telefonlar. Sayfaları tek tek çeviriyor.'],
      [N, 'Defterin ortasında eski bir zarf, üstünde aynı yazıyla “Çatı.” Zarf boş ama kâğıtta yıllarca durmuş bir anahtarın izi var.'],
      [N, 'Yanında Melahat Hanım’ın notu: “Çamaşırlar için. Nevzat’a verme, kaybeder.” Ece gülümsüyor: “Hiç tanımadım ama bu anahtarı bana o vermiş gibi.”'],
      [N, 'Son sayfada bir tarif: “İrmik helvası. Yalnız yapılmaz.” Ece defteri çekmeceye geri koyuyor.'],
      [N, 'Kaan sandalyede sallanıyor. Ece: “Yukarı çıkarayım, ilaçları orada.” Kaan itiraz etmiyor, edecek hali yok.'],
      [N, 'Çatı arasına çıkıyorsunuz. Dar merdiven, eğik tavan, kirişler, küçük bir pencere.']],
      next: 'g4cati' },

    // Mini oyun (ara): çatı arası; eskiden anlatıcının saydığı eşyalar artık oyuncunun bulduğu şeyler.
    g4cati: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Ece Kaan’ı şilteye oturtuyor, ilaç poşetini karıştırıyor. Kamp lambası yanıyor, tavan eğik, kirişler alçak.'],
      [N, 'Bir dakikan var. Kaan’ın üç haftası bu kirişlerin arasında. Bakarsan görürsün.']],
      ipucu: 'Kaçan biri yanına az şey alır, ama aldığı her şey bir şey anlatır. Camdaki buğuya da bak.',
      oyun: { tur: 'ara', soru: 'Kaan’ın çatısına bak. Üç haftayı oku.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'pencere', ad: 'Küçük pencere', t: 'Camda buğuya parmakla yazılmış, silinmeye yüz tutmuş bir kelime: “Eve.”' },
          { yer: 'kalorifer', ad: 'Kalorifer borusu', t: 'Boruya sıkıştırılmış bir liste: “Yediklerim.” Reçel, yoğurt, iki dilim peynir, ekmek Cemal Abi. Her satırın yanında: geri ödenecek.' },
          { yer: 'telefon', ad: 'Çatlak telefon', t: 'Yerde çatlak bir telefon. Ekranda bir ses dosyası: “Kırk İki Basamak.” Otuz dokuzuncu saniyede bir nota bozuk.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Işık senin katının prizinden çekilmiş bir uzatma kablosuna bağlı. Elektrik faturasının bir sırrı çözüldü.' },
          { yer: 'lambader', ad: 'Lambader', bos: true, t: 'Abajursuz bir lambader. Abajur nerede, kimse bilmiyor. Kaan bilmiyor gibi yapıyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının üstünde laleli mavi kadife bir yastık. Saniye Teyze’nin perdesinden artma. Yumuşak. Kanıt değil.' }],
        sonucMetni: { tamam: 'Ece arkasını dönmeden “baktın mı” diyor. Baktın.', eksik: 'Geri çekilirken ayağın bir basamağa takılıyor. Merdiven inliyor.' } },
      choices: [
        { t: 'Çatıyı okudun.', to: 'g4cati_iyi', sonuc: 'tamam', set: 'g4_kirk_iki', adim: 'e4_cati.cati' },
        { t: 'Otuz dokuzuncu basamağa bastın.', to: 'g4cati_kotu', set: 'g4_cati_gurultu' }] },

    g4cati_iyi: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Listeye baktın. Biliyorum. Hepsini ödeyeceğim. Reçel hariç. Reçel hediyeydi, etiketinde öyle yazıyordu.'],
      ['ece', 'Kaan, sus. Nefes al. Ödemeler sonra.']],
      next: 'd2b' },

    g4cati_kotu: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Otuz dokuzuncu basamak. Ezberlediğin, hep atladığın basamak. Bütün apartman duyacak kadar gıcırdıyor. Aşağıda bir kapı aralanıyor, sonra kapanıyor.'],
      ['kaan', 'Ona basılmaz. Ben üç haftadır basmıyorum. Sen bir dakikada bastın.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Pardon.', y: 1, ifade: 'gulumse', cevap: 'Olsun. Saniye Teyze zaten biliyor bence.' }, { t: '(sus)', y: 0 }, { t: 'Merdiven eski.', y: -1, cevap: 'Merdiven eski değil. Sen acemisin.' }] }],
      next: 'd2b' },

    d2b: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      [N, 'Bir kirişte bir liste: “Yediklerim.” Reçel, yoğurt, peynir iki dilim, ekmek Cemal Abi. Her satırın yanında: “Geri ödenecek.”'],
      [N, 'Bir çivide senin reçel kavanozunun etiketi: “Bunu tek başına yeme.” Hatıra gibi saklamış.'],
      [N, 'Bir dershane defteri. Önde formüller, arkada notalar. İki hayat ortada buluşamamış.'],
      [N, 'Çatının penceresinden bütün Kadıköy görünüyor: çatılar, antenler, uzakta deniz. Kaan her gece buradan şehri izlemiş olmalı. Senin balkonunu da, Umut’unkini de.'],
      [N, 'Kaan oturur oturmaz öksürüyor. Durmuyor. İki dakika, üç. Ece kulağını sırtına dayıyor, stetoskop yokmuş gibi.'],
      [N, 'Ece’nin yüzü değişiyor. “Sağ alt. Hırıltı.” Termometre otuz dokuz buçuk. İlaç hiçbir şey yapmamış.'],
      ['ece', 'Zatürre başlangıcı olabilir. Olabilir. Ben doktor değilim. Röntgen lazım. Antibiyotik lazım. Burada, bu çatıda, ben bunu tedavi edemem.'],
      ['kaan', 'Hastane olmaz abla. Hastane kimlik ister. Kimlik isterse babamı arar. Babamı ararsa... olmaz. Ben iyiyim. Bak. İyiyim.'],
      [N, 'Kaan kalkmaya çalışıyor, dizleri tutmuyor. Ece onu tutuyor. İkisi de sana bakıyor. Telefon sende.'],
      ['kaan', 'Ben iyiyim. Gerçekten. Sadece biraz... üşüyorum.'],
      [N, 'Dişleri birbirine vuruyor. Bu çocuk iyi değil, abi. Hiç iyi değil.']],
      ipucu: 'Acil hızlıdır ama soru sorar. Bir eczacı soru sormaz ama her şeyi çözemez. Bir komşu ise bir kapı daha açar.',
      choices: [
        { t: '“Acile gidiyoruz. Gerisini sonra düşünürüz.”', to: 'd3', set: 'acil', guven: { ece: +1 } },
        { t: '“Önce nöbetçi eczane. Ece, sen ne lazımsa söyle.”', to: 'd3', set: 'eczane' },
        { t: 'Duvara üç kez vur. “Umut, bize yardım lazım.”', to: 'd3', set: 'umut_yardim', guven: { umut: +1 } }] },

    d3: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Kaan’ın bir kolu Ece’de, öbürü sende. Kırk iki basamak. Kaan her basamakta özür diliyor, otuz dokuzuncuda vazgeçiyor.', 'acil'],
      [N, 'Nöbetçi eczacı listeye bakıp kaşlarını kaldırıyor: “Bu doktor listesi kızım. Ama bu çocuk acile gitmeli.” Haklı. Taksi çağırıyorsunuz.', 'eczane'],
      [N, 'Duvara üç kez vuruyorsun. Kırk saniye sonra Umut kapıda: pijama, mont, kulaklık. Hiç soru sormadan Kaan’ı sırtına alıp kırk iki basamağı tek solukta iniyor.', 'umut_yardim'],
      [N, 'Umut Kaan’ı taksiye yerleştirip öne biniyor: “Ben de geliyorum. Hastanelerde ses çok, biri dikkatini dağıtsın.”', 'umut_yardim'],
      [N, 'Taksinin arkasında Kaan başını Ece’nin kucağına koymuş. Taksici aynadan bakıp radyoyu kısıyor. Soru yok. İstanbul taksicileri bazen bilir.'],
      [N, 'Ece elini önce Kaan’ın, sonra kendi alnına koyuyor. Anneden kalma hareket. Kaan: “Annem gibi yapma.” Ece elini çekmiyor.'],
      [N, 'Sabah sekiz, acil servis. Floresan ışıklar, plastik sandalyeler, eli havlulu bir adam, ağlayan bir çocuk. Her derdin aynı sırada beklediği yer.'],
      [N, 'Kaan’ı bir sandalyeye oturtuyorsunuz ve kapüşonunun içinde küçülüyor. Etrafındaki her beyaz önlükte bir babanın gölgesini görüyor gibi. Ece’nin elini tutuyor ve bırakmıyor.'],
      [N, 'Ece hastaneyi tanıyor. Hangi kapı röntgene, hangi koridor kantine, ezbere biliyor.'],
      [N, 'Triyajda yorgun yüzlü bir hemşire. Başını kaldırmadan: “Hasta kim? Kimlik?”'],
      [N, 'Ece “Veli adı” kutusuna bakıyor. Bir buçuk yıldır hiçbir forma doğru yazmadı. Şimdi yazmak zorunda.'],
      [N, 'Kaan’ın cüzdanı yok, kimliği çatıdaki sırt çantasında. Yalnızca Ece’nin telefonunda bir fotoğrafı var. Hemşire fotoğrafa, sonra doğum tarihine bakıp kaşlarını kaldırıyor.'],
      ['ece', 'On yedi. Biliyorum. Reşit değil. Ben ablasıyım. Vasi değilim. Ama ateşi otuz dokuz buçuk, sağ alt lobda hırıltı var, üç gündür öksürüyor. Lütfen önce baksınlar.'],
      [N, 'Hemşire gözlüğünü indiriyor: “Sağ alt lob. Siz sağlıkçı mısınız?” Ece cevap vermiyor. Hemşire köşeye bir not düşüyor.'],
      [N, 'Arkanızda yaşlı bir adam öksürüyor. Kaan cebinden peçete çıkarıp uzatıyor. Hasta bir çocuk, hasta bir adama.'],
      [N, 'Hemşire anlatıyor: acilde kimse çevrilmez. Ama reşit olmayanın ailesi bilgilendirilir, sistem öyle. Veli adı? Telefon?'],
      [N, 'Ece’nin eli kalemin üstünde. Ne yazacak? Ya da sen ne diyeceksin?'],
      [N, 'Kaan’ın eli Ece’nin avucunda bembeyaz kesiliyor, gözleri kapalı. Yalnızca dudaklarıyla, sessizce “Babam” diyor, “babam.” Ece sana bakıyor, kalem de formun üstünde bekliyor.']],
      ipucu: 'Gerçeği yazdırmak sistemi bir aileye doğru yürütür. Ablanın konuşması zaman kazandırır. Kaan’a seçtirmek ise ona ilk kez bir söz hakkı verir.',
      choices: [
        { t: '“Gerçeği yazın. Annesinin adı Hülya Demir.”', to: 'd4', set: 'dogru_kayit', guven: { kaan: -1 }, adim: 'e4_cati.kayit' },
        { t: 'Ece’ye bak: “Sen konuş. Sen bu dili biliyorsun.”', to: 'd4', set: 'ece_konus', guven: { ece: +1 } },
        { t: 'Kaan’a eğil: “Senin hastan. Sen söyle, kimi aradınız?”', to: 'd4', set: 'kaan_secsin', guven: { kaan: +1 } }] },

    d4: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Hemşire yazıyor: Hülya Demir, Bursa. Kaan sana uzun uzun bakıyor. Tek kelime yok. Bir bakışa ihanet sığar mı? Sığıyormuş.', 'dogru_kayit'],
      [N, 'Ece’nin dudağı titriyor: “Önce tedavi. Annemi sonra ben ararım, söz.” Hemşire kalemi bırakıyor ama formu kaldırmıyor.', 'dogru_kayit'],
      [N, 'Ece hemşireye eğilip hızlı ve kesin konuşuyor: anamnez, saturasyon, ayakta tedavi, aileyi ben bilgilendiririm. Hemşire gözlüğünü kaldırıyor. Onay bu.', 'ece_konus'],
      [N, 'Kaan gözlerini açıyor: “Annemi yazın, babamı değil. Ama bugün ablam benim velim.” Hemşire ilk kez gülümsüyor, kenara “Bugün” yazıyor.', 'kaan_secsin'],
      [N, 'Bir perde açılıyor ve muayene bölmesinden genç bir doktor çıkıyor: otuzuna yakın, saçları dağınık, yakasında kalem, boynunda stetoskop. Elindeki dosyaya bakıp adı okuyor.'],
      [N, '“Kaan Demir?” Başını kaldırıyor, gözleri Kaan’ı geçip yanındakine takılıyor ve olduğu yerde kalıyor. Dosya elinde yarı açık asılı duruyor.'],
      [N, '“Ece?” diyor. “Ece Demir?” Bir adım atıyor: “Nerelerdesin sen? İki yıl! İki yıldır kimse seni... Anatomi sınavında yanıma oturan Ece mi bu?”'],
      [N, 'Yakasında: “Dr. Selim Kaya, Acil Tıp Asistanı.” Ece bembeyaz kesiliyor. Fırının sıcağında yanmayan yüz şimdi alev alev.'],
      [N, 'Selim bakıyor: hardal mont, unlu tırnaklar, bilekte fırın yanığı. Bir doktorun gözü her şeyi görüyor. Ece de biliyor.'],
      ['ece', 'Selim. Merhaba. Kardeşim. Ateş otuz dokuz buçuk, sağ alt lob, üç gündür. Önce o. Lütfen önce o.'],
      [N, 'Selim bir an daha bakıyor, sonra sadece doktor oluyor: “Tamam, içeri alalım.” Ama gözü Ece’de kalıyor.'],
      [N, 'Ece’nin elleri titriyor, hafifçe ama fark edemeyeceğin kadar hafif değil. Ameliyathanede de böyle mi titriyordu? Bakışını görünce ellerini montunun ceplerine gömüyor.'],
      [N, 'Ece’nin gözleri bir an Selim’in boynundaki stetoskoba, bir zamanlar kendi boynunda olan şeye kayıyor. Bileği dokunacakmış gibi kıpırdıyor, ama elini kaldırmıyor.'],
      [N, 'Selim perdeyi tutuyor. Biri Kaan’la girmeli. Ece kıpırdamıyor. Kaan sana bakıyor, Selim Ece’ye.'],
      ['ece', 'Ben... giremem. Yani girebilirim ama o içerideyken giremem.']],
      ipucu: 'Bir sırrın yanında durmak onu korur. Ece’yi bırakmak ona kendi yüzleşmesini verir. Kaan’la içeri girmek ise ikisine de nefes aldırır.',
      choices: [
        { t: 'Ece’nin yanına geç: “Ben ev arkadaşıyım. O benimle.”', to: 'd5', set: 'selim_ort', guven: { ece: +1 } },
        { t: 'Bir adım geri çekil. Ece konuşsun.', to: 'd5', set: 'ece_yuzles' },
        { t: '“Ben Kaan’la girerim. Siz konuşun.”', to: 'd5', set: 'kaan_iceri', guven: { kaan: +1 } }] },

    d5: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Ece’nin yanına geçiyorsun, omuz omuza. Selim: “Ev arkadaşı. İyi. Birinin olması iyi.”', 'selim_ort'],
      [N, 'Ece’nin omzu bir saniye sana yaslanıyor. Sonra doğrulup Kaan’ı içeri götürüyor. Perde kapanıyor.', 'selim_ort'],
      [N, 'Bir adım geri çekiliyorsun. Ece ile Selim karşı karşıya. Ne konuştuklarını duymuyorsun. Selim omzuna dokunuyor. Ece gözlerini kapatıyor.', 'ece_yuzles'],
      [N, 'Kaan’la perdenin arkasına giriyorsun. Kapüşonluyu çıkarınca kaburgaları sayılıyor. Selim stetoskobu sırtına koyuyor.', 'kaan_iceri'],
      [N, 'Kaan fısıldıyor: “Ablam onu severdi. Sınıftan. Babam duydu, önce mezun ol dedi.” Sonra öksürüyor.', 'kaan_iceri'],
      [N, 'Selim soruyor: ne zamandır, nerede kalıyorsun, ne yiyorsun. Kaan bir yerde “Çatıda” diyor. Selim susup sadece “Anladım” diyor.'],
      [N, 'Kaan önce röntgende, sonra kan tahlilinde, sonra serumda. Ece plastik sandalyenin kenarında oturmuş, ayakkabısının ucunu yere bir şarkının ritmiyle vuruyor.'],
      [N, 'Karşıda kucağında uyuyan kızıyla bir anne. Eli kızın sırtında durmadan küçük daireler çiziyor. Ece o eli izliyor.'],
      [N, 'Ece’nin telefonu titriyor: “Annem.” Bakmıyor. Bir dakika sonra yine. Üçüncü, dördüncü.'],
      [N, 'Hülya Demir’i gece sen aradın. Ece bilmiyor. Annesinin bu sabah neden bu kadar ısrar ettiğini sen biliyorsun.', 'hulya_ara'],
      ['ece', 'Her sabah sekizde arar. “Nöbet nasıldı” der. Ben “yorucu” derim. Bir buçuk yıldır her sabah “yorucu.” Bugün dokuz oldu, hâlâ arıyor. Bir şey olmuş. Bir şey biliyor.'],
      [N, 'Umut otomattan üç çay alıyor. Kendi bardağıyla sadece avuçlarını ısıtıyor: “Hastaneler hep soğuk ya.”', 'umut_yardim'],
      [N, 'Ece Umut’a ilk kez doğru dürüst bakıyor: “Duvarın öbür tarafındaki. Beni hiç duymadın, di mi?” Umut: “Bir kez. Duşta şarkı söylüyordun.”', 'umut_yardim'],
      [N, 'Köşede kilitli, üstünde saksı duran eski bir piyano. Ece ona bakıp birden: “Perşembeleri şarkı söylüyorum. Arka Oda’da. On iki masalık bir bar.”'],
      [N, '“Sahnede ellerim titremiyor. Hiç. Annem duysa şarkıcı mı olacaksın der. Yok. Ben sadece perşembeleri şarkı söyleyeceğim.”'],
      [N, 'Bunu söylerken avuçlarını açıp kapatarak ellerine bakıyor: bir gece hamur yoğuran, bir gece mikrofon tutan, bir zamanlar neşter tutmak için çalışan eller.'],
      [N, 'Selim elinde röntgenle çıkıyor, doktor doktora gösterir gibi Ece’ye tutuyor. Ece parmağını bir gölgenin üstüne koyuyor.'],
      ['ece', 'Sağ alt lob. Zatürre başlangıcı. Erken gelmişiz. Antibiyotikle geçer.'],
      [N, 'Elleri titremiyor. Röntgeni okurken bir kere bile titremiyor. Selim de fark ediyor.'],
      [N, 'Şimdi telefon yine titriyor. Annesi. Yedinci arama.'],
      ['ece', 'Sağ alt. Erken. Ayakta tedavi edilebilir. Antibiyotik, on gün. Kontrol üç gün sonra.'],
      [N, 'Selim gülümsüyor: “Hâlâ benden hızlı okuyorsun.” Ece gülmüyor ama filmi ışığa tutan parmakları dimdik, hiç titremiyor. Selim bunu görüyor, sen de görüyorsun.'],
      [N, 'Kaan perdenin arkasından sesleniyor: “Abla, röntgende ne var? Kalbim var mı?” Ece burnundan, gerçekten gülüyor: “Var. Büyük, fazla büyük. Sorun da bu.”'],
      [N, 'Selim reçeteyi yazarken başını kaldırmadan konuşuyor: “Dönersen yer var, biliyorsun. Beşinci sınıftan. Dekanlıkta dosyan açık, kimse kapatmadı. Ben bakarım.” Ece hiçbir şey söylemiyor.'],
      [N, 'Ece reçeteye bakıyor. Selim’in sınıfta da kimsenin okuyamadığı, bir tek Ece’nin söktüğü el yazısı. Dudakları kıpırdıyor, doz, süre, saat. Kendi kendine tekrarlayıp ezberliyor.'],
      [N, 'Telefon beşinci, altıncı kez titriyor. Ece elini uzatıp geri çekiyor. Yedincide annesinin adı ekranda yanıp sönerken sana bir soru gibi bakıyor.']],
      sure: 8,
      ipucu: 'Bir anneye “iyiyim” demek kısa bir köprüdür. Bir el ise köprü değil, bir tutamak. Kaan’ın sesi ise her şeyi değiştirebilir.',
      choices: [
        { t: '“Aç. Yalnızca ‘iyiyim anne’ de. Bugün bu kadar yeter.”', to: 'd6', set: 'telefon_ac' },
        { t: 'Telefonu ters çevir ve elini tut.', to: 'd6', set: 'el_tut', guven: { ece: +1 }, toast: 'Ece elini bırakmadı.', varsayilan: true },
        { t: '“Kaan çıksın, onunla konuş önce. Ne söyleyeceğinize birlikte karar verin.”', to: 'd6', set: 'kaan_konus', guven: { kaan: +1 } }] },

    d6: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Hastanenin bekleme salonu yavaş yavaş boşalıyor. Kaan’ın ateşi düşmüş, serum bitmiş.'],
      [N, 'Ece açıyor: “Anne. İyiyim. Nöbet... yorucuydu.” Karşıdan hızlı, endişeli bir ses. “Sonra ararım.” Eli titremiyor. Sesi titriyor.', 'telefon_ac'],
      [N, 'Telefonu ters çevirip Ece’nin elini tutuyorsun. Avucu nasırlı. Telefon dönüp duruyor. Ece bakmıyor, sadece elini sıkıyor.', 'el_tut'],
      [N, 'Kaan kolunda bantla çıkıyor. Ece telefonu gösteriyor. Fısıldaşıyorlar, birlikte annelerine bir mesaj yazıp gönderiyorlar.', 'kaan_konus']],
      next: 'g4umut_r' },

    g4umut_r: { set: 'sokak', mood: G, route: [['umut_yardim', 'd6b'], ['', 'g4umut']] },

    // Mini oyun (sohbet): Umut duvardan üç saattir ses alamıyor.
    g4umut: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Hemşire Kaan’ın kolundaki bandı çıkarırken telefonun titriyor. Umut. Duvarın öbür tarafı.']],
      ipucu: 'Umut duvardan dinler ama bugün duvar susuyor. Ona ne kadarını anlatırsan, akşam kapında o kadar tencere olur.',
      oyun: { tur: 'sohbet', kim: 'umut', soru: 'Umut yazıyor. Cevap ver.', akis: [
        ['umut', 'üç saattir duvardan hiç ses yok'],
        ['umut', 'sessizliği kaydettim. 3 saat 12 dakika. hiç bu kadar temiz kayıt almamıştım. korktum'],
        { secenek: [
          { t: 'Hastanedeyiz. Ece’nin kardeşi hasta.', y: 1, cevap: [['umut', 'kardeşi mi? çatıdaki öksürük'], ['umut', 'tamam. sormuyorum. ne lazım']] },
          { t: 'Dışarıdayız, merak etme.', y: 0, cevap: [['umut', 'merak etmiyorum. dinliyorum. aynı şey değil']] },
          { t: 'Beni dinlemeyi bırak Umut.', y: -1, cevap: [['umut', 'haklısın. kapattım. mikrofonu da kapattım. ikisini de']] }] },
        ['umut', 'akşam mercimek yapıyorum. annemin tarifi. hep fazla oluyor'],
        { secenek: [
          { t: 'Getir. Kimyonu bol olsun.', y: 1, cevap: [['umut', 'kimyon her şeyi çözer. annem öyle der']] },
          { t: 'Bakarız.', y: 0, cevap: [['umut', 'bakarız iyi bir cevap. mercimek bekler']] },
          { t: 'Gerek yok.', y: -1, cevap: [['umut', 'tamam'], ['umut', 'yine de yaparım. fazla olur']] }] }],
        sonucMetni: { iyi: 'Umut bir tencere emojisi atıyor. Sonra bir kalp. Sonra kalbi siliyor, tencere kalıyor.', orta: 'Umut “peki” yazıyor. Duvarın öbür tarafında bir mikrofon yeniden açılıyor.', kotu: 'Umut görüldü bırakıyor. Duvar bu akşam daha kalın.' } },
      choices: [
        { t: 'Umut’a olanı anlattın.', to: 'd6b', sonuc: 'iyi', set: 'g4_umut_haber', guven: { umut: +1 }, adim: 'e4_cati.umut' },
        { t: 'Umut’u geri çevirdin.', to: 'd6b', sonuc: 'kotu', set: 'g4_umut_soguk' },
        { t: 'Umut’a kısaca yazdın.', to: 'd6b' }] },

    d6b: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Öğleden sonra çıkıyorsunuz. Kaan’ın elinde antibiyotik, şurup. Kapıda simitçi var. Kaan simitçiye bakıyor.'],
      [N, 'Üç simit alıp birini Kaan’a veriyorsun. Bu kez bölmüyor. Bütün yiyor, ilk kez yarısını saklamadan. Simitçi bir dördüncüyü sarıp uzatıyor.'],
      [N, 'Yol Yeldeğirmeni’nden geçiyor. Gece Fırını’nın kepengi yarıya inik, altından Cemal Abi’nin ayakları görünüyor.'],
      [N, 'Kepenk kalkıyor. Cemal Abi Ece’yi, Kaan’ı, koldaki bandı görüyor. Tek kelime etmeden içeri dönüp bir torba getiriyor.'],
      [N, 'İki somun, bal, pekmez. “Pekmez kan yapar.” Kaan’ın saçını baba gibi karıştırıyor. Kaan donup kalıyor.'],
      [N, 'Sana kısa bir baş selamı verip kepengi indiriyor. Bu gece Ece yok, iki kişilik hamur var.'],
      [N, 'Kaan yavaş yürüyor. Ece bir adım önde gidip duruyor, bekliyor, sonra yine bir adım önde.'],
      [N, 'Gözleri kapalı kadının resminin önünde Kaan duruyor: “Bunu her gece görüyorum, çatıdan değil, rüyamda. Gözlerini açacak sanıyorum, hiç açmıyor.”'],
      ['kaan', 'Senin evinin seslerini biliyorum, biliyor musun? Çatıdan her şey duyuluyor. Buzdolabı. Kombi. Senin müziğin. Umut abinin öksürük kesmesi. O iyi biri. Kendi kendine konuşuyor.'],
      [N, 'Kaan oynak bir kaldırım taşına basıyor. Tık. Geri dönüp bir daha basıyor: “Bu da bir nota. Fa, belki fa diyez.”'],
      [N, 'Çatlak bir telefondan bir ses dosyası açıyor: buzdolabı, kombi, uzakta vapur. Üstünde ağızla yapılmış bir gitar.'],
      ['kaan', 'Gitarım yok artık. Ağzımla yapıyorum. “Kırk İki Basamak.” Senin merdiveninin şarkısı. Her basamak bir nota. Otuz dokuzuncu bozuk. Gıcırdıyor. O yüzden şarkıda da bozuk.'],
      [N, 'Otuz dokuzuncu basamak. Kutunun dibinin açıldığı, ezberleyip basmadan geçtiğin basamak. Kaan da onu ezberlemiş. Aynı merdiveni iki kişi iki ayrı yerden ezberlemiş.'],
      [N, 'Çatıdaki çatlak telefonda gördüğün dosyanın adı buydu. Demek o bozuk nota bir basamakmış.', 'g4_kirk_iki'],
      ['kaan', 'Gündüzleri de duyuyorum. Bazen biri geliyor. Tık tık. Sert ayakkabı. Salı sabahları. Ben o zaman hiç kıpırdamıyorum. Nefesimi tutuyorum. Kapı açılıyor, senin kapın, sonra bir sürü klik sesi.'],
      [N, 'Tık tık, salı sabahı, klik sesleri. Kaan bunu bilgi verir gibi değil, kâbus anlatır gibi söylüyor. Ece duruyor: “Ne zamandan beri?” Kaan: “Hep.”'],
      [N, 'Ece’nin yüzünden Tolga geçiyor. “Doktor hanım.” Ama şimdi sırası değil. Apartman göründü. Kaan bu gece nerede uyuyacak?'],
      [N, 'Çatı, ateşli biri için fazla soğuk. Salon sıcak ama Madde 4 var, Tolga var, salı var. Bir de duvarın öbür yanında tek yaşayan Umut var.'],
      ['kaan', 'Ben nerede olsam olur. Yeter ki kimse babamı aramasın.'],
      ['ece', 'Kimse aramayacak. Şimdilik.']],
      ipucu: 'Salon sıcaktır ama sözleşme soğuk. Çatı gizlidir ama ateşe iyi gelmez. Bir komşuya sormak ise bir sırrı bir kapı daha öteye taşır.',
      choices: [
        { t: '“Salonda yatacak. Kanepe onun. Sözleşmeyi sonra düşünürüz.”', to: 'd7', set: 'salon_kal', guven: { ece: +1, kaan: +1 } },
        { t: '“Çatıda kalsın ama ısıtıcı alalım. Kimse bilmesin.”', to: 'd7', set: 'cati_kal' },
        { t: '“Umut’a soralım. Onun evinde bir oda boş.”', to: 'd7', set: 'umut_sor', guven: { umut: +1 } }] },

    d7: { set: 'apartman', on: ['saniye', 'kaan'], lines: [
      [N, 'Apartmanın önüne geldiğinizde güneş batmak üzere. Kaan yorgun, ama gözleri her şeye bakıyor.'],
      [N, 'Ece başını sallıyor: “Kanepe kısa, bacakları sarkar.” Kaan: “Ben kısayım.” Hiç de değil. İkisi birden gülüyor.', 'salon_kal'],
      [N, 'Ece: “Hırdavatçıdan küçük bir ısıtıcı alırız.” Kaan yere bakıyor. Yine çatı. Ama bu sefer birileri biliyor.', 'cati_kal'],
      [N, 'Ece şaşırıyor: “Umut mu? Yan komşu? Onu tanımıyorum bile.” Ama Kaan’ın gözleri parlıyor: “Öksürük kesen abi mi? Stüdyosu var mı? Mikrofonu var mı?”', 'umut_sor'],
      [N, 'Kaan mermerdeki kırık laleye ve tükenmezle çizilmiş yenisine bakıyor: “Onu ben çizdim. İlk gece. Kırıktı, üzüldüm.”'],
      [N, 'Merdivende Kaan fısıltıyla saymaya başlıyor, bir, iki, üç, ve her basamakta ağzıyla bir gitar notası mırıldanıyor. Ece arkasından geliyor, bir eli Kaan’ın sırtında.'],
      [N, 'Otuz dokuzuncuya varmadan, ikinci katta durmanız gerekiyor. Ama Kaan aklından o basamağı da geçiriyor olmalı. Bozuk nota, belki de şarkının en sevdiği yeri.'],
      [N, 'İkinci katta Saniye Teyze’nin kapısı açık. Eşikte bir elinde mama kabı, öbüründe gözlüğüyle Teyze, ayaklarının dibinde Paşa. Hepsi yukarı, hepsi Kaan’a bakıyor.'],
      ['saniye', 'Bu çocuk kim, {kh}? Ben bu adımı biliyorum. Gece dörtte hafif adım. Yukarı çıkan. Üç haftadır defterimde bir soru işareti. Bu çocuk benim soru işaretim mi?'],
      ['saniye', 'Bir de sabah biri otuz dokuzuncu basamağa bastı. Gıcırdadı. O basamağa yalnızca acemiler basar.', 'g4_cati_gurultu'],
      [N, 'Defteri açıyor: sayfalarca soru işareti. Her gece dörde doğru hafif bir adım. Yanlarında notlar: “Ekmek kokusu.” “Öksürük.” “Şarkı mı?”'],
      [N, 'Son sayfada bir çizim. Saniye Teyze çizim yapmaz. Bir merdiven, tepesinde bir kapı, altında ince bir ışık ve kocaman bir soru işareti.'],
      [N, 'Kaan Saniye Teyze’ye yakalanmış değil, tanınmış bir çocuğun yüzüyle bakıyor: “Siz terzi teyzesiniz. Makineniz gece yarısı çalışıyor. Ben ağzımla eşlik ediyorum.”'],
      [N, 'Saniye Teyze’nin kaşları kalkıyor. Paşa Kaan’ın ayağına ısrarla sürtünüyor. Oysa Paşa bu binada kimseye sürtünmez.'],
      ['saniye', 'Paşa seni tanıyor. Gece mamasını sen mi yiyorsun yoksa? Yarısı her sabah yok oluyor.'],
      ['kaan', 'Hayır! Yani... bir kere. Bir tane. Balık şekilliydi. Tadı da balık gibiydi. Bir kere yedim. Ama Paşa’ya her gece ekmek veriyorum. O da beni bekliyor. Biz arkadaşız.'],
      [N, 'Saniye Teyze gülmemek için dudaklarını büzüyor. Bu kadın apartmanın hafızası. Defterine ne yazarsa bir gün biri okuyacak.'],
      [N, 'Yukarıda Umut’un kapısı aralanıp kapanıyor. Bütün bina bu sahanlığı dinliyor.'],
      [N, 'Saniye Teyze gözlüğünü takıp Kaan’ı süzüyor: hasta, zayıf, kapüşonlu. Kalemini topuzundan çıkarıp bekliyor. Ne yazacağını sen söyleyeceksin.'],
      [N, 'Saniye Teyze bekliyor. Kaan bekliyor. Paşa bile bekliyor.']],
      ipucu: 'Bir sırrı apartmanın hafızasına emanet etmek onu güçlendirir ya da yayar. Yalan defterde bir soru işareti daha bırakır. Kaan ise kendi cevabını bulmuş olabilir.',
      choices: [
        { t: '“Saniye Teyze, bu Ece’nin kardeşi. Saklanıyor. Kimseye söylemeyin, lütfen.”', to: 'd8', set: 'saniye_sir', guven: { ece: +1 } },
        { t: '“Benim kuzenim. İzmir’den geldi, birkaç gün kalacak.”', to: 'd8', set: 'kuzen_yalan', guven: { ece: -1 } },
        { t: 'Kaan’a bırak: “Sen söyle.”', to: 'd8', set: 'pasa_arkadas', guven: { kaan: +1 } }] },

    d8: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'umut?umut_sor', 'umut?umut_yardim'], lines: [
      [N, 'Saniye Teyze kararını verdi. Ve sen de verdin.'],
      [N, 'Kalemi topuzuna geri sokuyor: “Ben bunu yazmam. Bazı şeyler deftere değil kalbe yazılır. O da benim defterim, hem daha eski.”', 'saniye_sir'],
      [N, 'Defterine “Kuzen. İzmir.” yazıp yanına bir soru işareti koyuyor. Ece’ye, Kaan’a bakıyor. Aynı kaşlar. Terzi kumaşın eşini tanır.', 'kuzen_yalan'],
      ['kaan', 'Ben Paşa’nın yeni arkadaşıyım. Ve Ece’nin kardeşiyim. Biraz hastayım. Biraz kaçağım. Ama kimseye zararım yok. Sadece yemek. Bir de kapüşonlu.', 'pasa_arkadas'],
      [N, 'Kapıyı biraz daha açıyor: “Gel, rahmetli kocamın kazağını vereyim. Kapüşonlu iyi ama yün başka.” Kaan giriyor, Paşa da peşinden.', 'pasa_arkadas'],
      [N, 'Akşamüstü Kaan’ın ilaç saatlerini buzdolabına yapıştırıyorsun. Ece bir satır ekliyor: “Ateş otuz sekizi geçerse beni uyandır.”'],
      [N, 'Kaan yuvarlak, eğri harflerle ekliyor: “Reçel yok artık. Söz.” Yanına gülen bir kavanoz. Senin üzgün kavanozuna cevap.'],
      [N, 'Buzdolabı artık duvar gazetesi: Nevzat Bey’in listesi, Ece’nin kuralları, yıldızlar, ilaç saatleri, gülen kavanoz. Kuşadası 1998 mıknatısı ter döküyor.'],
      [N, 'Akşam mutfak. Ece bu gece işe gitmiyor, Cemal Abi “Sakın gelme” demiş. Kaan tarhanaya kaşığı daldırıp gözlerini kapatıyor.'],
      [N, 'Kapı çalıyor. Umut, elinde tencere: “Mercimek. Annemin tarifi. Hep fazla yaparım. Tek kişilik yemek yapmayı öğrenemedim.”', '!umut_yardim'],
      [N, 'Umut Kaan’ı, Kaan Umut’u görüyor ve Kaan’ın gözleri kocaman açılıyor: “Öksürük kesen abi!” Umut gülüyor: “Bütün apartman bana bunu mu diyor?” Kaan “Hayır, bir tek ben” diyor.', '!umut_yardim'],
      [N, 'Umut tencereyi uzatırken gülümsüyor. Öğlen yazdıklarından sonra mercimeği iki kat yapmış. “Biri hasta dedin, biri aç dedin.”', 'g4_umut_haber'],
      [N, 'Umut tencereyi uzatırken gözünü kaçırıyor. Öğlen yazdıklarına kısa cevap vermiştin. Yine de gelmiş. Tencere ağır.', 'g4_umut_soguk'],
      [N, 'Umut önce duvara üç kez vuruyor, sonra kapıyı çalıyor. Elinde tencere: “Mercimek. Az önce Kaan’ı taşıdım, bütün gün ne yedi merak ettim.”', 'umut_yardim'],
      [N, 'Üç sandalye var, Umut evinden tabure getiriyor. Dar mutfakta dört kişi. Pazar değil ama buzdolabındaki yıldız bu masaya bakıyor.'],
      [N, 'Karar verildi: Kaan Umut’ta kalacak. Boş odasında sadece ses süngerleri ve eski bir kanepe var: “Dünyanın en sessiz odası.” Kaan: “Ben sessizlikten korkarım.” Umut: “Ben de.”', 'umut_sor'],
      [N, 'Ece mercimeği tadıyor: “Kimyon var. Annem de koyar.” Umut: “Herkesin annesi kimyon koyar. Annelerin ortak dili.” Kaan gülüyor, bu sefer öksürmüyor.'],
      [N, 'Tencereden buhar yükseliyor. Kaan: “Bunun da sesi var.” Umut kulağını eğiyor: “Var. Çok hafif bir tıslama.”'],
      [N, 'Kaan mikrofonları soruyor, Umut anlatıyor. Kaan ateşini unutmuş. Ece onları izliyor, yüzünde bir yıldır olmayan bir şey. Sen de onu izliyorsun.'],
      [N, 'Ege’den mesaj: “Ortak! Yarın jüri ön sunumu! Kayıtlar sende! Sen bende misin? Yani projede?” Bir de çizim: hastane yatağında bir patates latte.'],
      [N, 'Bugün kafeye gitmedin, Sevim Abla’ya acil durum yazdın. Ege senin yerine iki vardiya kalmış. Kendisi söylemiyor. Sadece patates çiziyor. Onun dilinde sevgi mektubu bu.', 'ege_merdiven'],
      [N, 'Umut başıyla balkonu gösteriyor. Kaan Ece’nin omzunda uyukluyor. Gece uzun ve sen aynı anda üç yerde olmalısın.'],
      [N, 'Hangi yöne gideceksin? Balkona mı, telefona mı, yoksa bu masada kalıp herkese çay koymaya mı?']],
      ipucu: 'Bir balkon bir karışlık bir boşluktur. Bir telefon bir ortaklık. Bir mutfak masası ise bir aile, ya da ona benzer bir şey.',
      choices: [
        { t: 'Umut’la balkona çık.', to: 'd9', set: 'balkon_umut', guven: { umut: +1 } },
        { t: 'Ege’yi ara. Yarın için kayıtları gözden geçirin.', to: 'd9', set: 'ege_ara', guven: { ege: +1 } },
        { t: 'Masada kal. Ece’ye bir bardak çay koy.', to: 'd9', set: 'aile_masa', guven: { ece: +1, kaan: +1 } }] },

    d9: { tel: { ad: 'Hülya Hanım', tur: 'dm' }, set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Bu kez iki balkon değil, tek bir balkon, seninki. Umut boşluktan atlamadı, kapıdan geldi. Sardunyaların yanında korkuluğa yaslanmış, kolu kolunun yanında.', 'balkon_umut'],
      ['umut', 'Bugün bir çocuğu sırtımda kırk iki basamak indirdim. Hayatımda yaptığım en anlamlı montaj. Hiçbir şeyi kesmedim. Her şey olduğu gibi kaldı.', 'balkon_umut'],
      [N, 'Umut sana bakıyor. Sokak lambası yüzünün yarısını aydınlatıyor. Bir şey söyleyecek, söylemiyor. Elini korkuluğun üstünde, senin elinin bir parmak ötesine bırakıyor. Bir parmak.', 'balkon_umut'],
      [N, 'Ege’yi arıyorsun, ilk çalışta açıyor. Arkada dört kişi ve bir televizyon. “Ortak!” Sonra sesini alçaltıyor: “İyi misin? Sevim Abla acil durum dedi.”', 'ege_ara'],
      ['ege', 'Anlatmak zorunda değilsin. Ben yarın sunarım. Kayıtları gönder, ben hallederim. Bir kere de ben halledeyim. Sen hep hallediyorsun. Yoruluyorsun. Görüyorum.', 'ege_ara'],
      [N, 'Ece’ye ince belli bir bardak çay koyuyorsun. Kaan’ın başı omzunda: “Bir buçuk yıldır kimse bana çay koymamıştı. Bu ikinci.” Saymış.', 'aile_masa'],
      [N, 'Elini masanın üstünde Ece’nin elinin yanına, bardağın yanına koyuyorsun, tutmadan. Ece bir süre bardağa bakıyor: “Annem bu bardakları severdi. Yaldızlı. Bayramlık.”', 'aile_masa'],
      [N, 'Gece on bir, Umut gitmiş. Kaan kararınız neyse orada uyuyor. Ece mutfakta, elindeki telefonun ekranı yanıyor. Annesinden bir sesli mesaj.'],
      [N, 'Telefonuna bildirim: Saniye Teyze’nin seni eklettiği Kadıköy mahalle grubu. Kayıp kedi, satılık bisiklet, kira dedikodusu.'],
      [N, 'Biri bir ilan paylaşmış: “Moda’ya beş dakika, tarihi binada yüksek tavanlı daire, günlük kiralık, yakında.” Fotoğraf yok. Numara Tolga’nın.'],
      [N, '“Yakında.” Yani yıl sonu. Telefonu ters çeviriyorsun. Bu gece mutfakta başka bir şey oluyor.'],
      [N, 'Ece mesajı açıyor ve hoparlörü kapatmayı unutuyor. Hülya Hanım’ın sesi mutfak fayanslarında yankılanınca Kaan’ın gözleri açılıyor.'],
      ['hulya', 'Ece. Kızım. Seni rahatsız etmek istemedim, nöbettesin. Ama dayanamadım. Kaan kayıp. Üç haftadır. Sana söylemedik, sınavların vardı. Baban bugün polise gitti. Kayıp ilanı verdik.'],
      ['hulya', 'Gece biri aradı beni, bir İstanbul numarası. Konuşmadı. Kaan mı diye düşündüm. Sende değil, değil mi? Söyle bana kızım. Sende değil.', 'hulya_ara'],
      ['hulya', 'Sende değil, değil mi? Söyle bana kızım. Bir şey bilsen bana söylersin. Sen benim doktorumsun.'],
      [N, '“Sen benim doktorumsun.” Ece’nin yüzünde bir buçuk yıllık “yorucu” beliriyor. Hepsi aynı anda.'],
      [N, 'Kaan’ın elleri cepte yumruk. Babası polise gitmiş, adı bir kayıp ilanında. Üç hafta çatıda saklanmak bu kadar büyük bir şey miymiş?'],
      [N, 'Mesaj bitiyor, mutfak sessiz, yalnızca buzdolabı uğulduyor. Kaan yattığı yerden kapüşonlunun içinde doğrulup Ece’ye, Ece ise telefona bakıyor.'],
      [N, 'Ece yazıyor, siliyor, yazıyor, siliyor. Kaan’a bakıyor. Kaan başını hafifçe sallıyor. Evet mi hayır mı, seçemiyorsun.'],
      [N, 'Umut’un duvarından ses gelmiyor. Belki uyuyor, belki dinliyor. Bu evde artık hiçbir şey iki kişinin arasında kalmıyor. Duvarlar, çatılar, defterler hepsini duyuyor.'],
      [N, 'Üç kelime yazıyor. Parmağı gönder tuşunda asılı kalıyor. Sonra basıyor. İki mavi tik.'],
      [N, '“Bende değil anne.”'],
      [N, 'Kaan ağzını açıp kapatıyor. Sadece “Abla” diyebiliyor. Ece: “Biliyorum Kaan. Bir gün. Ama bugün değil.”'],
      [N, 'Ece ellerini yüzüne kapatıyor. Kaan yanına oturup başını ablasının omzuna koyuyor. Kimse ağlamıyor. Buzdolabı ağlıyor. Uğultusu bir an tıkanıp yeniden başlıyor.'],
      [N, 'O üç kelime ekranda duruyor. Yalan. Ama koruyan bir yalan.'],
      [N, 'Ve sen artık bu yalanın içindesin. İstesen de istemesen de.']],
      gelecek: 'Ertesi sabah Kadıköy’ün mahalle gruplarında bir fotoğraf dolaşıyor: “Kayıp: Kaan Demir, 17.” Ve kapının altından içeri, noterden gelmiş beyaz bir zarf itiliyor. Üstünde kırmızı bir damga: İhtarname.' }
  }
};
