import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 4: "Çatı Arası"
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

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum4 = {
  start: 'd0',
  nodes: {
    d0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 4 · Çatı Arası', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah yedi. Kapı açılıyor ve Ece içeri tek başına girmiyor. Arkasında, senin gri kapüşonlunun içinde, titreyen bir çocuk var.'],
      [N, 'Uzun, ince, omuzları kapüşonlunun içinde kaybolmuş. Saçları alnına yapışmış, terden. Yanakları ateşten kırmızı, dudakları kuru. Gözleri Ece’nin gözleri. Aynı kahverengi, aynı yorgunluk.'],
      [N, 'Ayakkabılarını çıkarıyor. Eski, beyaz spor ayakkabılar; birinin burnu açılmış. Ece’nin ayakkabılarının yanına diziyor. Topuklar aynı hizada. Ablasından öğrenmiş.'],
      [N, 'Göğsündeki logo. Fakültenin logosu. Dört yılın bütün sınav geceleri. Kolları dirseklerden incelmiş. Şimdi o incelmiş dirsekler başka birinin dirsekleri.'],
      [N, 'Dün gece kapıyı çaldığında Ece yalnızca yüzünü göstermişti. Şimdi her şeyi gösteriyor. Elini çocuğun sırtına koyuyor. Bir tanıştırma gibi değil; bir teslim gibi.', 'cati_cal'],
      [N, 'Dün gece kapının önünde dinledin ve sessizce indin. Ece bunu biliyor. Sana bakarken bunu bildiğini de gösteriyor. Ama bir şey söylemiyor.', 'cati_dinle'],
      [N, 'Elinde Cemal Abi’nin kese kâğıdı, katlanmış, boş. Üstünde senin yazın: “Ben aşağıdayım.” Ece kâğıdı mutfak tezgâhına bırakıyor. Düzlüyor. Bir mektup gibi.', 'cati_not'],
      [N, 'Telefonun gece boyunca üç kez çaldı. Hülya Demir. Ece’nin annesi. Ece bunu bilmiyor. Telefonun cebinde, ağır, bir taş gibi.', 'hulya_ara'],
      [N, 'Ece’nin gözlerinin altı mor, saçları dağınık. Bütün gece uyumamış. Montunun kolunda bir leke; çorba mı, ilaç mı. Arka cebinden bir termometre sarkıyor. Dijital, çocuk termometresi, ucunda bir ayıcık.'],
      [N, 'Çocuk mutfağın ortasında duruyor. Bir yere oturmuyor; kimse ona “otur” demedi. Gözleri buzdolabına kayıyor. Kuralların altındaki yıldıza. Sonra sana.'],
      ['kaan', 'Merhaba. Ben Kaan. Kapüşonlunu... yıkayıp vereceğim. Çatı çok soğuk. Bir gece aldım, sonra geri koyacaktım. Koyamadım. Özür dilerim.'],
      [N, 'Sesi kısık, ateşten. Her kelimeden sonra yutkunuyor. “Özür dilerim” kelimesini öyle düzgün söylüyor ki, yuvarlak, eğri bir yazıyla bir post-it’e de yazabilirdi. Yazmıştı zaten.'],
      [N, 'İskelede simidini ikiye bölen çocuk bu. Kapüşonlun ondaydı, simidin yarısı cebindeydi. Bir kez gözlerin karşılaşmıştı. Şimdi karşılaşıyor ve o bunu hatırlıyor.', 'kovala'],
      [N, 'Telefonundaki fotoğrafı hatırlıyorsun. Bulanık yüz, net logo, eski spor ayakkabılar. Şimdi o ayakkabılar senin ayakkabılığında, ablasınınkilerin yanında.', 'foto_cek'],
      [N, 'İskelede onu bırakmıştın. Köşeyi dönüp gitmesine izin vermiştin. Şimdi senin mutfağında, kapüşonlun hâlâ sırtında, ve sen hâlâ ona hiçbir şey sormamışsın.', 'birak'],
      [N, 'Kaan ayakkabılığın yanında, ayakkabılarına bakıyor. Burnu açılmış olan. “Bunu da sizin tutkalınızla yapıştırdım” diyor. “Mutfak çekmecesindeydi. Geri koydum. Ama yarısını kullandım.” Bir liste daha. Bu çocuk her şeyi sayıyor.'],
      [N, 'Ece termometreyi çocuğun koltuğunun altına sokuyor. Bir dakika. Hiç kimse konuşmuyor. Termometre ötüyor. Ece bakıyor. Otuz sekiz buçuk. Gece otuz dokuzdu.'],
      ['ece', 'Kardeşim. Kaan. Kuzenim değil. Hiç kuzenim olmadı. Telefondaki fotoğraf onun. Reçel onun. Yoğurt onun. Post-it onun. Kapüşonlu onun. Gece dörtte gelen o. Ben değilim. Ben gerçekten işteydim.'],
      [N, 'Ece bunu tek nefeste söylüyor. Sanki üç haftadır içinde tuttuğu bir listeyi okuyor. Sonra susuyor ve sana bakıyor. Kaan da bakıyor. İki çift aynı göz.']],
      ipucu: 'Ateşi olan bir çocuğa ilk cümle bir kapı açar. Bir şaka da açar. Bir hesap sormak ise kapıyı bir süre aralık tutar.',
      choices: [
        { t: '“Kapüşonlu sende kalsın. Sana daha çok yakışıyor.”', to: 'd1', set: 'kapusonlu_hediye', guven: { kaan: +1 }, toast: 'Kaan kapüşonun ipini çekti. Gülümsedi.' },
        { t: '“Vişne reçeli nasıldı peki?”', to: 'd1', set: 'recel_sor', guven: { kaan: +1, ece: +1 } },
        { t: '“Önce ateşin. Sonra her şey.”', to: 'd1', set: 'ates_once', guven: { ece: +1 } }] },

    d1: { set: 'ev', mood: 'safak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Gerçekten mi? Bu fakülte benim fakültem değil ama. Ben hiçbir fakülteye girmeyeceğim. Babam öyle sanıyor ama.', 'kapusonlu_hediye'],
      [N, 'Kaan kapüşonlunun kollarını avuçlarının içine çekiyor. Ateşten titriyor ama gülümsemesi titremiyor. Ece’nin dudağının kenarı kıpırdıyor; bir yıldır görmediği bir şeyi görmüş gibi.', 'kapusonlu_hediye'],
      ['kaan', 'Çok güzeldi. Çok. Kaşıkla yedim. Kavanozun dibini ekmekle sildim. Sonra utandım. Yıkadım. Teşekkür ederim yazdım. Annen kim? Annene teşekkür ederim.', 'recel_sor'],
      [N, 'Ece gülmemek için dudağını ısırıyor. Başaramıyor. Kısa, kırık bir gülüş kaçıyor ağzından. Kaan da gülüyor ve öksürmeye başlıyor. Gülüş ile öksürük birbirine karışıyor.', 'recel_sor'],
      [N, 'Ece başını sallıyor. Kaan’ı bir sandalyeye oturtuyor. Bir bardak su, iki tablet, bir ıslak havlu. Hareketleri hızlı, kesin, ezberlenmiş. Bir hemşire gibi. Ya da bir doktor gibi.', 'ates_once'],
      [N, 'Ece kendine de bir sandalye çekiyor. Ama oturmuyor. Sandalyenin arkasını tutuyor, iki eliyle. Tutunacak bir şey lazım ona. Sonra konuşmaya başlıyor; sana değil, buzdolabındaki kurallara bakarak.'],
      ['ece', 'Tıp fakültesi. Bursa’da başladım, İstanbul’a yatay geçtim. Beşinci sınıf. Ameliyathanede iki kez bayıldım. Üçüncüsünde bayılmadım ama ellerim titredi. Hasta... hasta iyiydi. Ben iyi değildim.'],
      ['ece', 'Bıraktım. Kimseye söylemeden. Babam eczacı. Dedem doktordu. Annem her bayram “Bizim doktorumuz” der. Ben bir sabah fakülteye gitmedim. Ertesi sabah da. Bir ay sonra fırına başladım.'],
      [N, 'Elleri sandalyenin arkasında. Avuçlarındaki yanık izleri, bileğindeki ince çizgi. Ece bunları sana göstermek için ellerini açmıyor. Ama saklamıyor da artık.'],
      ['ece', 'Cemal Abi beni ilk gece işe aldı. Ellerime baktı, “Doktor elleri” dedi. Ben ağladım. O bir şey sormadı. Bir buçuk yıldır her gece hamur yoğuruyorum. Perşembeleri şarkı söylüyorum. Annem bilmiyor.'],
      ['ece', 'Kirayı fırından ödüyorum. Annem her ay “intern maaşı yetiyor mu” diye para göndermek istiyor. Almıyorum. Yalanın parasını almıyorum. Tek kuralım bu.'],
      [N, 'Kaan’a bakıyor. Kaan havlu alnında, gözleri kapalı, dinliyor. “O da üç hafta önce geldi” diyor Ece. “Bir gece fırının kapısında. Sırt çantası, yırtık ayakkabı. ‘Abla’ dedi. Başka bir şey demedi.”'],
      ['kaan', 'Babam beni tıp dershanesine yazdırdı. Gitarımı sattı. “Ablan gibi ol” dedi. Ablam gibi oldum. Ben de kaçtım.'],
      [N, 'Kaan bunu gözlerini açmadan söylüyor. Bir şaka gibi. Ece’nin yüzü bir an kırılıyor. Sonra toparlıyor. Sandalyenin arkasını bırakıyor ve sonunda oturuyor.'],
      ['ece', 'Çatı arası. Nevzat Bey’in Ev Defteri, çekmecede. Melahat Hanım’ın defteri. Arasında eski bir anahtar vardı, “çatı” yazıyordu. Kapıyı açtım. Paslı kilidi kestim, yenisini taktım. Kural 5’i yazdım, sonra sildim.'],
      [N, 'Kural 5: Çatı kapısını aç... Silgiyle silinmiş satır. Ece onu sana yazmak istemiş. Sonra korkmuş. Ece sana bakıyor; her şeyi söyledi. Şimdi sıra sende.'],
      [N, 'Sözleşmenin dördüncü maddesi aklında. Kiracı, kiralananı başkasına kullandıramaz. Ve Tolga’nın sesi: “Yıl sonuna kadar boşalır.” Ve Hülya Demir’in uykulu sesi: “Ece, sen misin kızım?”']],
      ipucu: 'Bir sırrı taşımayı kabul etmek ağırdır; reddetmek hafiftir ama bir şeyi kırar. Koşul koymak ise ikisinin ortasında bir köprü kurar.',
      choices: [
        { t: '“Annene söylemen lazım, Ece. İkisini de.”', to: 'd2', set: 'ece_soyle', guven: { ece: -1 } },
        { t: '“Sır bende. İkisi de.”', to: 'd2', set: 'sir_tut', guven: { ece: +1, kaan: +1 }, toast: 'Ece buzdolabındaki yıldıza dokundu.' },
        { t: '“Tamam. Bir koşulla: artık bana yalan yok.”', to: 'd2', set: 'kosul', guven: { ece: +1 } }] },

    d2: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      ['ece', 'Biliyorum. Biliyorum. Her gece biliyorum. Ama annemin sesini düşünüyorum. “Bizim doktorumuz.” Sonra telefonu kapatıyorum. Yarın diyorum. Bir buçuk yıldır yarın diyorum.', 'ece_soyle'],
      [N, 'Ece’nin sesi sertleşmiyor. Yalnızca yoruluyor. Sanki bu cümleyi başkaları da söylemiş; Cemal Abi, belki kendi aynası.', 'ece_soyle'],
      [N, 'Ece bir şey söylemiyor. Kalkıp buzdolabına gidiyor, yıldızın yanına bir yıldız daha çiziyor. Bu sefer uçları eşit. Sonra kalemi bırakıyor ve arkasını dönüp gözlerini siliyor.', 'sir_tut'],
      ['ece', 'Yalan yok. Tamam. Anlaştık. Şunu bil: bu üç haftada sana söylediğim her yalanı bir kâğıda yazdım. Kendime. Yedi tane. Kâğıt cebimde. İstersen okursun.', 'kosul'],
      [N, 'Cebinden katlanmış bir kâğıt çıkarıyor, sana uzatıyor. Okumuyorsun; cebine koyuyorsun. Ece bunu görünce omuzları bir parmak aşağı iniyor. Bir buçuk yıllık bir yük.', 'kosul'],
      [N, 'Ece mutfak tezgâhının çekmecesini açıyor. Nevzat Bey’in ilk gün gösterdiği defter. “Ev Defteri.” Melahat Hanım’ın yazısı. Ece defteri tezgâha koyuyor, sayfaları çeviriyor; doğalgaz, tarifler, telefonlar.'],
      [N, 'Ortalarda bir sayfa kalın. Arasında bir zarf yapıştırılmış, eski, sararmış. Zarfın üstünde “Çatı” yazıyor, aynı yazıyla. Zarfın içi boş. Anahtarın şekli kâğıda çıkmış; yıllarca orada durmuş bir anahtarın izi.'],
      [N, 'Zarfın yanında bir not daha var, Melahat Hanım’ın: “Çamaşırlar için. Nevzat’a verme, kaybeder.” Ece gülümsüyor. “Melahat Hanım’ı hiç tanımadım” diyor. “Ama sanki o bana verdi bu anahtarı.”'],
      [N, 'Defterin son sayfasında bir tarif. “İrmik helvası, yalnız yapılmaz.” Nevzat Bey de söylemişti bunu. Ece sayfanın kenarını parmağıyla düzeltiyor. Defteri kapatıyor, çekmeceye geri koyuyor.'],
      [N, 'Kaan sandalyesinde sallanıyor. Ateşten mi, yorgunluktan mı. Ece termometreye bir kez daha bakıyor, sonra sana. “Yukarı çıkarayım. Orada eşyaları var. İlaçları var.” Kaan itiraz etmiyor. İtiraz edecek gücü yok.'],
      [N, 'Kaan’ı çatıya geri çıkarmak için merdivene çıkıyorsunuz. Çatı arası Ece’nin dediği gibi: kapının ardında dar bir merdiven, sonra eğik bir tavan, kirişler, bir küçük pencere.'],
      [N, 'İçeride bir şilte, üstünde iki battaniye. Bir kamp lambası. Bir şarj aleti, uzatma kablosuyla aşağıdan, senin katının prizinden çekilmiş. Bir şişe su. Bir kitap: “Ses Mühendisliğine Giriş.”'],
      [N, 'Duvarda, kirişlerin arasına iğneyle tutturulmuş kâğıtlar. Nota kâğıtları. El yazısı, yuvarlak, eğri. Kaan’ın yazısı. Bir şarkı. Başlığı: “Kırk İki Basamak.”'],
      [N, 'Kirişlerin birine bir kâğıt daha iğnelenmiş. Bir liste. “Yediklerim.” Altında: Reçel, vişne. Yoğurt. Peynir, iki dilim. Ekmek, Cemal Abi. Her satırın yanında bir tarih ve bir not: “Geri ödenecek.”'],
      [N, 'Ve kirişin birinde, bir çivide, senin vişne reçelinin kavanozunun kâğıt etiketi asılı. Annenin yazısı. “Bunu tek başına yeme.” Kaan etiketi kavanozdan sökmüş, saklamış. Bir hatıra gibi.'],
      [N, 'Bir köşede, katlanmış, Saniye Teyze’nin perdelerinden birinin artığı gibi duran mavi bir kadife parçası. Kaan onu yastık yapmış. Kadife parçasının kenarında minicik bir lale işlemesi.'],
      [N, 'Şiltenin yanında bir defter. Okul defteri, kapağında bir dershanenin logosu. Kaan defteri çevirmiş, arka sayfalarından başlamış. Ön sayfalarda formüller, arka sayfalarda notalar. İki hayat, ortada buluşamamış.'],
      [N, 'Çatının penceresinden bütün Kadıköy görünüyor. Çatılar, antenler, uzakta deniz. Kaan buradan her gece şehri izlemiş olmalı. Ve senin balkonunu. Umut’un balkonunu.'],
      [N, 'Kaan şilteye oturuyor ve öksürmeye başlıyor. Bu sefer öksürük durmuyor. İki dakika. Üç. Ece yanına diz çöküyor, sırtını dinliyor; kulağını sırtına dayayarak, bir stetoskop yokmuş gibi.'],
      [N, 'Ece’nin yüzü değişiyor. Bir şey duyuyor. Kulağını bir yere daha koyuyor, sonra bir yere daha. “Sağ alt” diyor kendi kendine. “Hırıltı.” Termometre. Otuz dokuz buçuk. Ilaç bir şey yapmamış.'],
      [N, 'Ece kalkıyor, çatının küçük penceresini açıyor. Soğuk hava içeri doluyor. Sonra kapatıyor; havayı değiştirmek istemiş, ama Kaan titriyor. Pencerenin camında Kaan’ın parmak izleri, buğuya yazılmış, silinmeye yüz tutmuş bir kelime: “Eve.”'],
      ['ece', 'Zatürre başlangıcı olabilir. Olabilir. Ben doktor değilim. Röntgen lazım. Antibiyotik lazım. Burada, bu çatıda, ben bunu tedavi edemem.'],
      ['kaan', 'Hastane olmaz abla. Hastane kimlik ister. Kimlik isterse babamı arar. Babamı ararsa... olmaz. Ben iyiyim. Bak. İyiyim.'],
      [N, 'Kaan ayağa kalkmaya çalışıyor, iyi olduğunu göstermek için. Dizleri onu tutmuyor. Şilteye geri oturuyor. Ece onu tutuyor. İkisi birden sana bakıyor. Senin elinde telefon var.']],
      ipucu: 'Acil hızlıdır ama soru sorar. Bir eczacı soru sormaz ama her şeyi çözemez. Bir komşu ise bir kapı daha açar.',
      choices: [
        { t: '“Acile gidiyoruz. Gerisini sonra düşünürüz.”', to: 'd3', set: 'acil', guven: { ece: +1 } },
        { t: '“Önce nöbetçi eczane. Ece, sen ne lazımsa söyle.”', to: 'd3', set: 'eczane' },
        { t: 'Duvara üç kez vur. “Umut, bize yardım lazım.”', to: 'd3', set: 'umut_yardim', guven: { umut: +1 } }] },

    d3: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Ece başını sallıyor. Kaan’ın kolunu omzuna alıyor; sen öbür kolunu. Kırk iki basamak aşağı. Kaan her basamakta bir özür diliyor. Otuz dokuzuncuda vazgeçiyor.', 'acil'],
      [N, 'Nöbetçi eczane köşede. Eczacı Ece’nin listesini okuyor, kaşlarını kaldırıyor. “Bu bir doktor listesi” diyor. “Ama bu çocuk acile gitmeli. Bunu eczaneden çözemezsin kızım.” Ece başını eğiyor. Eczacı haklı. Taksi çağırıyorsunuz.', 'eczane'],
      [N, 'Duvara üç kez vuruyorsun. Kırk saniye sonra Umut kapıda. Pijama, mont, kulaklık. Çatıya bakıyor, Kaan’a bakıyor, hiçbir şey sormuyor. Kaan’ı sırtına alıyor. Kırk iki basamağı bir solukta iniyor.', 'umut_yardim'],
      [N, 'Umut taksiye Kaan’ı yerleştiriyor, kendisi öne biniyor. “Ben de geliyorum” diyor. “Hastanelerde ses çok. Biri dikkatini dağıtsın.”', 'umut_yardim'],
      [N, 'Taksi. Kaan arka koltukta, başı Ece’nin kucağında. Taksici dikiz aynasından bakıyor, radyonun sesini kısıyor, hiçbir şey sormuyor. Kırmızı ışıklarda bile yavaşlamıyor gibi. İstanbul taksicileri bazen bilir.'],
      [N, 'Ece Kaan’ın alnına elini koyuyor, sonra kendi alnına. Karşılaştırıyor. Eski bir el hareketi, anneden kalma. Kaan gözlerini açmadan “Annem gibi yapma” diyor. Ece elini çekmiyor.'],
      [N, 'Acil servis. Sabah sekiz. Floresan ışıklar, plastik sandalyeler, bir televizyonda sesi kapalı bir yemek programı. Bir adam elini havada tutuyor, havlu sarılmış. Bir çocuk ağlıyor. Bir yaşlı kadın uyuyor.'],
      [N, 'Kaan’ı bir sandalyeye oturtuyorsunuz. Kapüşonun içinde küçülüyor. Etrafına bakıyor; her beyaz önlükte bir babanın gölgesini görüyor gibi. Ece’nin elini tutuyor. Hiç bırakmıyor.'],
      [N, 'Ece hastaneyi tanıyor. Buna şaşırmıyorsun; yine de görünce bir şey içine batıyor. Triyaj masasının nerede olduğunu biliyor. Hangi kapının röntgene açıldığını. Hangi koridorun kantine çıktığını.'],
      [N, 'Triyaj masasında bir hemşire. Orta yaşlı, gözlükleri saçının üstünde, yüzü bin gecelik nöbetin yüzü. “Hasta kim? Kimlik?” diyor, başını kaldırmadan. Kalemi bir formun üstünde bekliyor.'],
      [N, 'Ece formu görüyor. “Veli adı” yazan kutuya. Bir buçuk yıldır kendi hayatında hiçbir forma doğru bir şey yazmadı. Kayıp kart hattı. Çağrı merkezi. Şimdi bir formun önünde, doğruyu yazmak zorunda.'],
      [N, 'Kaan’ın cüzdanı yok. Kimliği sırt çantasında, çatıda. Ece’nin telefonunda bir fotoğrafı var. Hemşire fotoğrafa bakıyor. Doğum tarihine. Kaşlarını kaldırıyor.'],
      ['ece', 'On yedi. Biliyorum. Reşit değil. Ben ablasıyım. Vasi değilim. Ama ateşi otuz dokuz buçuk, sağ alt lobda hırıltı var, üç gündür öksürüyor. Lütfen önce baksınlar.'],
      [N, 'Hemşire gözlüklerini saçından indiriyor. Ece’ye bakıyor. “Sağ alt lob” diyor, yavaşça. “Siz sağlıkçı mısınız?” Ece cevap vermiyor. Hemşire formun bir köşesine bir şey yazıyor.'],
      [N, 'Arkanızda biri öksürüyor. Kaan’ın öksürüğüne benzemiyor; yaşlı, kuru. Kaan dönüp bakıyor. Yaşlı bir adam, eli göğsünde. Kaan ona bir peçete uzatıyor, kendi cebinden. Hasta bir çocuk, hasta bir adama.'],
      [N, 'Hemşire anlatıyor: Acil durumda tedavi edilir. Kimse kapıdan çevrilmez. Ama reşit olmayan bir hasta için aile bilgilendirilir. Sistem bunu ister. Aile telefonu? Adres? Veli adı?'],
      [N, 'Kaan’ın eli Ece’nin elinin içinde beyazlaşıyor. Gözleri kapalı. “Babam” diyor sessizce. Sadece dudakları. “Babam.” Ece sana bakıyor. Formun üstünde bekleyen kalem.']],
      ipucu: 'Gerçeği yazdırmak sistemi bir aileye doğru yürütür. Ablanın konuşması zaman kazandırır. Kaan’a seçtirmek ise ona ilk kez bir söz hakkı verir.',
      choices: [
        { t: '“Gerçeği yazın. Annesinin adı Hülya Demir.”', to: 'd4', set: 'dogru_kayit', guven: { kaan: -1 } },
        { t: 'Ece’ye bak: “Sen konuş. Sen bu dili biliyorsun.”', to: 'd4', set: 'ece_konus', guven: { ece: +1 } },
        { t: 'Kaan’a eğil: “Senin hastan. Sen söyle, kimi aradınız?”', to: 'd4', set: 'kaan_secsin', guven: { kaan: +1 } }] },

    d4: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Hemşire yazıyor. Hülya Demir. Bursa. Kaan gözlerini açıyor ve sana bakıyor. Uzun. Hiçbir şey söylemiyor. Bir bakışın içine bir ihanet sığdırılabilir mi? Sığdırılabilir.', 'dogru_kayit'],
      [N, 'Ece’nin dudakları bir an titriyor. Sonra hemşireye dönüyor: “Lütfen, önce tedavi. Annemi sonra ben ararım. Ben ararım. Söz.” Hemşire başını sallıyor. Kalemi bırakıyor ama formu kaldırmıyor.', 'dogru_kayit'],
      [N, 'Ece hemşireye eğiliyor. Alçak sesle, hızlı, kesin. Kelimeler: anamnez, saturasyon, ayakta tedavi, aile bilgilendirmesi ben yaparım. Hemşire dinliyor ve gözlüğünü yeniden saçının üstüne kaldırıyor. Bu bir onay.', 'ece_konus'],
      [N, 'Kaan gözlerini açıyor. Sana, sonra hemşireye bakıyor. “Annemi” diyor. “Babamı değil. Annemi. Ama bugün değil. Bugün ablam benim velim.” Hemşire gülümsüyor. İlk kez. “Bugün” diye yazıyor formun kenarına.', 'kaan_secsin'],
      [N, 'Bir perde açılıyor. Muayene bölmesi. İçeriden genç bir doktor çıkıyor; otuzuna yakın, saçları dağınık, yakasında bir kalem, boynunda bir stetoskop. Elindeki dosyaya bakıyor, adı okuyor.'],
      [N, '“Kaan Demir?” diyor. Başını kaldırıyor. Gözleri Kaan’ı geçiyor, yanındaki kişiye takılıyor. Duruyor. Dosya elinde yarı açık kalıyor.'],
      [N, '“Ece?” diyor. “Ece Demir?” Bir adım atıyor. “Sen... Nerelerdesin sen? İki yıl! İki yıldır kimse seni... Anatomi sınavında yanıma oturan Ece mi?”'],
      [N, 'Yakasındaki isim kartı: Dr. Selim Kaya, Acil Tıp Asistanı. Ece’nin yüzü bir anda bembeyaz. Elleri Kaan’ın omzunda donup kalıyor. Fırının sıcağında yanmayan yüz şimdi yanıyor.'],
      [N, 'Selim ona bakıyor. Hardal renkli monta. Unlu tırnaklarına. Bileğindeki fırın yanığına. Bir doktorun gözü, bir anda, her şeyi görüyor. Ece bunu biliyor; o da bir doktorun gözüyle bakmayı biliyor.'],
      ['ece', 'Selim. Merhaba. Kardeşim. Ateş otuz dokuz buçuk, sağ alt lob, üç gündür. Önce o. Lütfen önce o.'],
      [N, 'Selim bir an daha bakıyor. Sonra bir doktor oluyor; o kadar. “Tamam” diyor. “İçeri alalım.” Ama gözü Ece’de kalıyor. Bir soru, ertelenmiş ama unutulmamış.'],
      [N, 'Ece’nin elleri titriyor. Hafifçe. Fark etmeyeceğin kadar hafif değil. Ameliyathanede de böyle mi titriyordu? Ece bakışını görüyor, ellerini montunun cebine sokuyor.'],
      [N, 'Selim’in boynundaki stetoskop. Ece’nin gözleri bir an ona kayıyor; bir zamanlar kendi boynunda olan şeye. Bileği kıpırdıyor, sanki elini kaldırıp dokunacakmış gibi. Kaldırmıyor.'],
      [N, 'Selim perdeyi tutuyor. Kaan içeri girecek. Biri onunla girmeli. Ece kıpırdamıyor. Kaan sana bakıyor. Selim Ece’ye bakıyor. Bekleme salonunda televizyon bir pastanın kesilişini gösteriyor, sessiz.']],
      ipucu: 'Bir sırrın yanında durmak onu korur. Ece’yi bırakmak ona kendi yüzleşmesini verir. Kaan’la içeri girmek ise ikisine de nefes aldırır.',
      choices: [
        { t: 'Ece’nin yanına geç: “Ben ev arkadaşıyım. O benimle.”', to: 'd5', set: 'selim_ort', guven: { ece: +1 } },
        { t: 'Bir adım geri çekil. Ece konuşsun.', to: 'd5', set: 'ece_yuzles' },
        { t: '“Ben Kaan’la girerim. Siz konuşun.”', to: 'd5', set: 'kaan_iceri', guven: { kaan: +1 } }] },

    d5: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Ece’nin yanına geçiyorsun. Omzun omzuna değiyor. Selim sana bakıyor, sonra Ece’ye. “Ev arkadaşı” diyor. Bir şey anlamış gibi başını sallıyor. “İyi. Birinin olması iyi.”', 'selim_ort'],
      [N, 'Ece’nin omzu bir an omzuna yaslanıyor. Bir saniye. Sonra doğruluyor. Kaan’ı içeri götürüyor, perde kapanıyor. Selim perdenin önünde bir an kalıyor, sonra o da içeri giriyor.', 'selim_ort'],
      [N, 'Bir adım geri çekiliyorsun. Ece ile Selim karşı karşıya. Ece bir şey söylüyor, duyamıyorsun. Selim başını sallıyor. Sonra Ece’nin omzuna dokunuyor; bir sınıf arkadaşı gibi. Ece ağlamıyor. Ama gözlerini kapatıyor.', 'ece_yuzles'],
      [N, 'Kaan’la perdenin arkasına giriyorsun. Kaan sedyeye oturuyor, kapüşonlunu çıkarıyor; altında incecik bir tişört, kaburgaları görünüyor. Selim stetoskobu sırtına koyuyor. Perdenin dışında Ece’nin nefesi.', 'kaan_iceri'],
      [N, 'Kaan yattığı yerden sana fısıldıyor: “Ablam onu severdi. Sınıftan. Bir kere evde anlattı. Babam duydu, ‘Önce mezun ol’ dedi.” Sonra öksürüyor. Selim “Nefes al” diyor. Kaan nefes alıyor.', 'kaan_iceri'],
      [N, 'Perdenin arkasından Selim’in sesi geliyor, Kaan’a soru soruyor: ne zamandır, nerede kalıyorsun, ne yiyorsun. Kaan’ın cevapları kısa. “Çatıda” diyor bir yerde. Selim bir an susuyor. Sonra yalnızca “Anladım” diyor.'],
      [N, 'Bekleme salonu. Kaan röntgende. Sonra kan tahlili. Sonra bir serum. Ece yanında oturuyor, plastik sandalyenin kenarında. Ayakkabısının ucunu yere vuruyor; ritimle, bir şarkının ritmiyle.'],
      [N, 'Karşınızda bir anne oturuyor, kucağında uyuyan bir kız çocuğu. Annenin gözleri kapalı, ama eli kızının sırtında, durmadan, küçük daireler çiziyor. Ece o eli izliyor. Uzun süre.'],
      [N, 'Ece’nin telefonu titriyor. Ekranı yukarı. “Annem.” Ece bakmıyor. Telefon susuyor. Bir dakika sonra yeniden titriyor. “Annem.” Yine susuyor. Üçüncü. Dördüncü.'],
      [N, 'Hülya Demir’i gece sen aradın. Sesini duydun: “Ece, sen misin kızım?” Ece bunu bilmiyor. Annesinin neden bu sabah bu kadar ısrarla aradığını bilmiyor. Sen biliyorsun.', 'hulya_ara'],
      ['ece', 'Her sabah sekizde arar. “Nöbet nasıldı” der. Ben “yorucu” derim. Bir buçuk yıldır her sabah “yorucu.” Bugün dokuz oldu, hâlâ arıyor. Bir şey olmuş. Bir şey biliyor.'],
      [N, 'Umut bir otomattan üç çay alıyor. Plastik bardaklar, ağzına kadar dolu, elini yakıyor. Birini Ece’ye uzatıyor, birini sana. Kendininkini içmiyor; avuçlarını ısıtıyor. “Hastaneler hep soğuk” diyor. “Neden bilmiyorum.”', 'umut_yardim'],
      [N, 'Ece çayı alıyor, teşekkür ediyor. Umut’a ilk kez bakıyor; doğru dürüst. “Duvarın öbür tarafındaki” diyor. “Sen beni hiç duymadın, değil mi? Ben hep gece yoktum.” Umut başını sallıyor. “Bir kez duydum” diyor. “Şarkı söylüyordun. Duşta.”', 'umut_yardim'],
      [N, 'Bekleme salonunun köşesinde bir piyano var. Eski, kapağı kilitli, üstünde bir saksı. Kimse çalmıyor. Ece piyanoya bakıyor. “Perşembeleri şarkı söylüyorum” diyor birden. “Arka Oda’da. Küçük bir bar. On iki masa.”'],
      [N, '“Sahnede ellerim titremiyor” diyor. “Hiç. Ameliyathanede titriyordu. Sahnede hiç. Bunu kimseye söylemedim. Annem duysa ‘şarkıcı mı olacaksın’ der. Hayır. Ben bir şey olmayacağım. Ben yalnızca perşembeleri şarkı söyleyeceğim.”'],
      [N, 'Bunu söylerken ellerine bakıyor. Avuçlarını açıyor, kapatıyor. Bir gece hamuru yoğuran, bir gece mikrofonu tutan, bir zamanlar bir neşter tutmak için çalışan eller.'],
      [N, 'Selim perdenin arkasından çıkıyor, elinde bir film. Röntgen. Işığa tutuyor; Ece’ye. Bir doktor bir doktora gösterir gibi. Ece kalkıyor, filme bakıyor. Bir parmağını bir gölgenin üstüne koyuyor.'],
      ['ece', 'Sağ alt. Erken. Ayakta tedavi edilebilir. Antibiyotik, on gün. Kontrol üç gün sonra.'],
      [N, 'Selim gülümsüyor. “Hâlâ benden hızlı okuyorsun” diyor. Ece gülmüyor. Ama elleri titremiyor. Filmi ışığa tutan parmakları dimdik. Selim bunu görüyor. Sen de görüyorsun.'],
      [N, 'Kaan perdenin arkasından sesleniyor: “Abla, röntgende ne var? Kalbim var mı?” Ece gülüyor; gerçekten, kısa, burnundan. “Var” diyor. “Büyük. Fazla büyük. Sorun da bu.”'],
      [N, 'Selim reçeteyi yazarken başını kaldırmadan konuşuyor: “Dönersen yer var, biliyorsun. Beşinci sınıftan. Dekanlıkta bir dosya açık. Kimse kapatmadı. Ben bakarım.” Ece bir şey söylemiyor.'],
      [N, 'Ece reçeteye bakıyor. Selim’in el yazısı. Sınıfta da böyleymiş; kimse okuyamazmış, bir tek Ece. Ece okuyor. Dudakları kıpırdıyor. Doz, süre, saat. Kendi kendine tekrar ediyor; ezberliyor.'],
      [N, 'Telefon beşinci kez titriyor. Altıncı. Ece telefona bakıyor. Elini uzatıyor, sonra çekiyor. Yedinci. Annesinin adı ekranda yanıp sönüyor. Ece sana bakıyor. Bir soru gibi.']],
      ipucu: 'Bir anneye “iyiyim” demek kısa bir köprüdür. Bir el ise köprü değil, bir tutamak. Kaan’ın sesi ise her şeyi değiştirebilir.',
      choices: [
        { t: '“Aç. Yalnızca ‘iyiyim anne’ de. Bugün bu kadar yeter.”', to: 'd6', set: 'telefon_ac' },
        { t: 'Telefonu ters çevir ve elini tut.', to: 'd6', set: 'el_tut', guven: { ece: +1 }, toast: 'Ece elini bırakmadı.' },
        { t: '“Kaan çıksın, onunla konuş önce. Ne söyleyeceğinize birlikte karar verin.”', to: 'd6', set: 'kaan_konus', guven: { kaan: +1 } }] },

    d6: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Ece telefonu açıyor. “Anne. İyiyim. Nöbet... yorucuydu.” Bir sessizlik. Annesinin sesi telefondan taşıyor, kelimeler değil, yalnızca ton; endişeli, hızlı. Ece “Sonra ararım” diyor ve kapatıyor. Eli titremiyor. Sesi titriyor.', 'telefon_ac'],
      [N, 'Telefonu ters çeviriyorsun. Ece’nin elini tutuyorsun. Eli soğuk, avucu nasırlı, parmakları uzun. Telefon titreyip duruyor, masanın üstünde dönüyor. Ece bakmıyor. Elini sıkıyor. Sekizinci arama gelmiyor.', 'el_tut'],
      [N, 'Kaan serumla çıkıyor, kolunda bant. Ece telefonu ona gösteriyor. Kaan ekrana bakıyor, “Annem” diyor. İkisi bir süre fısıldaşıyor. Sonra Ece annesine bir mesaj yazıyor; Kaan okuyor, bir kelimeyi değiştiriyor. Gönderiyorlar.', 'kaan_konus'],
      [N, 'Öğleden sonra. Hastaneden çıkıyorsunuz. Kaan’ın elinde bir poşet ilaç; antibiyotik, şurup, ateş düşürücü. Ece reçeteyi katlayıp cüzdanına koyuyor. Hastanenin önünde bir simitçi. Kaan bakıyor.'],
      [N, 'Simitçiden üç simit alıyorsun. Kaan’a birini uzatıyorsun. Kaan alıyor ve ikiye bölmüyor. Bütün yiyor. Yavaşça. İlk kez yarısını cebine koymadan.'],
      [N, 'Yolunuz Yeldeğirmeni’nden geçiyor; Ece başka yoldan gitmek istiyor ama Kaan yorgun, en kısa yol bu. Gece Fırını’nın önünden geçiyorsunuz. Gündüz kepenk yarı inik. Kepengin altından Cemal Abi’nin ayakları görünüyor.'],
      [N, 'Kepenk kalkıyor. Cemal Abi gözlerini kısıyor, gün ışığına alışık değil. Ece’yi görüyor. Kaan’ı görüyor. Kaan’ın kolundaki bandı görüyor. Bir şey söylemiyor. İçeri dönüp bir torba getiriyor.'],
      [N, 'Torbada iki somun, bir kavanoz bal, bir de küçük bir şişe pekmez. “Pekmez kan yapar” diyor. Kaan’ın saçını karıştırıyor, sert, bir baba gibi. Kaan bu dokunuşa ne yapacağını bilemiyor; olduğu yerde kalıyor.'],
      [N, 'Cemal Abi sana dönüyor. Kese kâğıdının, gece yarısının, “Git ama yavaş git”in adamı. Başıyla bir selam veriyor; kısa, onaylayan. Sonra kepengi indiriyor. Uyuması lazım. Bu gece Ece yok, iki kişilik hamur var.'],
      [N, 'Yürüyorsunuz. Kadıköy öğleden sonra kalabalık. Kaan yavaş; serum ona biraz güç vermiş ama bacakları hâlâ ateşin ağırlığını taşıyor. Ece bir adım önde, sonra durup bekliyor. Bir adım önde, durup bekliyor.'],
      [N, 'Bir duvar resminin önünden geçiyorsunuz; gözleri kapalı kadın. Kaan duruyor. “Bunu her gece görüyorum” diyor. “Çatıdan değil. Rüyamda. Gözlerini açacak sanıyorum. Hiç açmıyor.”'],
      ['kaan', 'Senin evinin seslerini biliyorum, biliyor musun? Çatıdan her şey duyuluyor. Buzdolabı. Kombi. Senin müziğin. Umut abinin öksürük kesmesi. O iyi biri. Kendi kendine konuşuyor.'],
      [N, 'Bir kaldırım taşı yerinden oynamış. Kaan ona basıyor; taş tık diye bir ses çıkarıyor. Kaan geri dönüp bir kez daha basıyor. Tık. “Bu da bir nota” diyor. “Fa. Belki fa diyez.”'],
      [N, 'Kaan cebinden bir telefon çıkarıyor. Eski, ekranı çatlak. Bir ses dosyası açıyor. Gece. Bir buzdolabının uğultusu, bir kombi, uzakta bir vapur düdüğü. Ve üstünde, çok hafif, bir gitar. Ağızla yapılmış bir gitar sesi.'],
      ['kaan', 'Gitarım yok artık. Ağzımla yapıyorum. “Kırk İki Basamak.” Senin merdiveninin şarkısı. Her basamak bir nota. Otuz dokuzuncu bozuk. Gıcırdıyor. O yüzden şarkıda da bozuk.'],
      [N, 'Otuz dokuzuncu basamak. Kutunun dibinin açıldığı, ezberlediğin, basmadan geçtiğin basamak. Kaan da onu ezberlemiş. Aynı merdiveni iki kişi iki ayrı yerden ezberlemiş.'],
      ['kaan', 'Gündüzleri de duyuyorum. Bazen biri geliyor. Tık tık. Sert ayakkabı. Salı sabahları. Ben o zaman hiç kıpırdamıyorum. Nefesimi tutuyorum. Kapı açılıyor, senin kapın, sonra bir sürü klik sesi.'],
      [N, 'Tık tık. Salı sabahı. Klik sesleri. Kaan bunu bir şey anlatır gibi değil, bir çocukluk korkusunu anlatır gibi söylüyor. Ece duruyor. Arkasını dönüyor. “Ne zamandan beri?” diye soruyor. Kaan omuz silkiyor. “Hep.”'],
      [N, 'Ece’nin yüzünden bir şey geçiyor. Tolga’nın sesi. “Doktor hanım.” Kapı kolu. Ama şimdi düşünecek zaman değil. Apartmanın kapısı görünüyor. Kaan’ın bu gece nerede uyuyacağına karar vermek gerek.'],
      [N, 'Çatı soğuk. Ateşi olan biri için soğuk. Salon sıcak ama Madde 4 var, Tolga var, salı var. Ve bir de Umut var, duvarın öbür tarafında, tek başına yaşayan, öksürük kesen biri.']],
      ipucu: 'Salon sıcaktır ama sözleşme soğuk. Çatı gizlidir ama ateşe iyi gelmez. Bir komşuya sormak ise bir sırrı bir kapı daha öteye taşır.',
      choices: [
        { t: '“Salonda yatacak. Kanepe onun. Sözleşmeyi sonra düşünürüz.”', to: 'd7', set: 'salon_kal', guven: { ece: +1, kaan: +1 } },
        { t: '“Çatıda kalsın ama ısıtıcı alalım. Kimse bilmesin.”', to: 'd7', set: 'cati_kal' },
        { t: '“Umut’a soralım. Onun evinde bir oda boş.”', to: 'd7', set: 'umut_sor', guven: { umut: +1 } }] },

    d7: { set: 'apartman', on: ['saniye', 'kaan'], lines: [
      [N, 'Ece bir an duruyor. Sonra başını sallıyor. “Kanepe kısa” diyor. “Bacakları sarkar.” Kaan “Ben kısayım” diyor. Değil. İkisi de gülüyor. Ece’nin gülüşü bu kez yarım kalmıyor.', 'salon_kal'],
      [N, 'Ece başını sallıyor. “Bakkalın yanında bir hırdavatçı var. Küçük bir ısıtıcı.” Kaan yere bakıyor. Çatı. Yine. Ama bu kez bir ısıtıcıyla. Bu kez birileri biliyor.', 'cati_kal'],
      [N, 'Ece şaşırıyor. “Umut mu? Yan komşu? Onu tanımıyorum bile.” Ama Kaan’ın gözleri parlıyor. “Öksürük kesen abi mi?” diyor. “Onun stüdyosu var mı? Mikrofonu var mı?”', 'umut_sor'],
      [N, 'Apartmanın kapısı. Bu sefer aralık değil; biri kâğıdı çekmiş. Anahtarla açıyorsun. Kaan kapının kenarındaki mermere bakıyor, kırık laleye, tükenmez kalemle çizilmiş yeni laleye. “Onu ben çizdim” diyor. “İlk gece. Kırıktı, üzüldüm.”'],
      [N, 'Merdivene ilk adımı atıyorsunuz. Kaan saymaya başlıyor, fısıltıyla. Bir, iki, üç. Her basamakta bir nota mırıldanıyor. Ağzıyla yapılmış bir gitar. Ece arkasından geliyor, bir eli Kaan’ın sırtında.'],
      [N, 'Otuz dokuzuncu basamağa gelmeden önce durmanız gerekiyor; ikinci katta. Ama Kaan otuz dokuzuncuyu da düşünüyor olmalı. Bozuk nota. Şarkının en sevdiği yeri, belki.'],
      [N, 'Merdiven. İkinci kat. Saniye Teyze’nin kapısı açık. Teyze eşikte, bir elinde mama kabı, öbüründe gözlüğü. Paşa ayaklarının dibinde. Hepsi yukarı bakıyor. Hepsi Kaan’a bakıyor.'],
      ['saniye', 'Bu çocuk kim, {kh}? Ben bu adımı biliyorum. Gece dörtte hafif adım. Yukarı çıkan. Üç haftadır defterimde bir soru işareti. Bu çocuk benim soru işaretim mi?'],
      [N, 'Defteri açıyor. Sayfalarca soru işareti. Her gece, dörde doğru, hafif bir adım ve bir soru işareti. Bazen yanında bir not: “Ekmek kokusu.” “Öksürük.” “Bir şarkı mı?”'],
      [N, 'Defterin son sayfasında, dünkü tarihin altında, bir çizim var. Saniye Teyze çizim yapmaz; ama bu bir çizim. Bir merdiven, en üstünde küçük bir kapı, kapının altında ince bir ışık. Ve bir soru işareti.'],
      [N, 'Kaan Saniye Teyze’ye bakıyor. Yakalanmış bir çocuğun yüzü değil bu. Tanınmış bir çocuğun yüzü. Kaşlarını kaldırıyor. “Siz terzi teyzesiniz” diyor. “Makineniz gece yarısı çalışıyor. Ben ona eşlik ediyorum. Ağzımla.”'],
      [N, 'Saniye Teyze’nin kaşları kalkıyor. Paşa Kaan’ın ayağına sürtünüyor; uzun, ısrarlı. Paşa bu apartmanda kimseye sürtünmez. Sana bile bir kez sürtündü, o da çöp torbası yüzünden.'],
      ['saniye', 'Paşa seni tanıyor. Gece mamasını sen mi yiyorsun yoksa? Yarısı her sabah yok oluyor.'],
      ['kaan', 'Hayır! Yani... bir kere. Bir tane. Balık şekilliydi. Tadı da balık gibiydi. Bir kere yedim. Ama Paşa’ya her gece ekmek veriyorum. O da beni bekliyor. Biz arkadaşız.'],
      [N, 'Saniye Teyze gülmemek için dudaklarını büzüyor. Ece arkanda nefesini tutuyor. Bu kadın apartmanın hafızası. Defterine ne yazarsa, bir gün biri o defteri okuyacak. Belki Tolga. Belki Nevzat Bey.'],
      [N, 'Merdivenin yukarısından bir kapı sesi. Umut’un kapısı aralanıyor, kapanıyor. Bütün apartman dinliyor bu sahanlığı. Lale Apartmanı’nda her konuşma bir kat yukarı, bir kat aşağı taşınır.'],
      [N, 'Saniye Teyze gözlüğünü takıyor. Kaan’a baştan aşağı bakıyor. Hasta, zayıf, kapüşonlu. Sonra Ece’ye. Sonra sana. Kalemini topuzundan çıkarıyor. Bekliyor. Ne yazacağını sen söyleyeceksin.']],
      ipucu: 'Bir sırrı apartmanın hafızasına emanet etmek onu güçlendirir ya da yayar. Yalan defterde bir soru işareti daha bırakır. Kaan ise kendi cevabını bulmuş olabilir.',
      choices: [
        { t: '“Saniye Teyze, bu Ece’nin kardeşi. Saklanıyor. Kimseye söylemeyin, lütfen.”', to: 'd8', set: 'saniye_sir', guven: { ece: +1 } },
        { t: '“Benim kuzenim. İzmir’den geldi, birkaç gün kalacak.”', to: 'd8', set: 'kuzen_yalan', guven: { ece: -1 } },
        { t: 'Kaan’a bırak: “Sen söyle.”', to: 'd8', set: 'pasa_arkadas', guven: { kaan: +1 } }] },

    d8: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'umut?umut_sor', 'umut?umut_yardim'], lines: [
      [N, 'Saniye Teyze kalemi topuzuna geri sokuyor. Defterini kapatıyor. “Ben yazmam bunu” diyor. “Bazı şeyler deftere yazılmaz. Kalbe yazılır. Kalp de benim defterim, daha eski.”', 'saniye_sir'],
      [N, 'Saniye Teyze defterini açıyor. Bir şey yazıyor. “Kuzen. İzmir.” Sonra yanına küçük bir soru işareti koyuyor. Ece’ye bakıyor, sonra Kaan’a. Aynı kaşlar. Teyze terzi; kumaşın eşini tanır.', 'kuzen_yalan'],
      ['kaan', 'Ben Paşa’nın yeni arkadaşıyım. Ve Ece’nin kardeşiyim. Biraz hastayım. Biraz kaçağım. Ama kimseye zararım yok. Sadece yemek. Bir de kapüşonlu.', 'pasa_arkadas'],
      [N, 'Saniye Teyze uzun uzun bakıyor. Sonra kapıyı biraz daha açıyor. “Gel” diyor. “Sana bir kazak vereyim. Rahmetli kocamın. Kapüşonlu iyi ama yün başka.” Kaan içeri giriyor. Paşa da arkasından.', 'pasa_arkadas'],
      [N, 'Akşamüstü. Evde Kaan’ın ilaç saatlerini bir kâğıda yazıyorsun, buzdolabının kapağına, Ece’nin kurallarının yanına yapıştırıyorsun. Sekiz, on altı, gece yarısı. Ece kâğıda bakıyor ve bir şey ekliyor: “Ateş otuz sekizi geçerse beni uyandır.”'],
      [N, 'Kaan kâğıdın altına bir şey daha ekliyor, büyük, yuvarlak, eğri harflerle: “Reçel yok artık. Söz.” Sonra bir kavanoz çiziyor. Gülen bir kavanoz. Senin üzgün kavanozuna cevap gibi.'],
      [N, 'Buzdolabının kapağı artık bir duvar gazetesi. Nevzat Bey’in listesi, Ece’nin kuralları, senin yıldızın, ilaç saatleri, gülen bir kavanoz. Bir evin bütün hikâyesi bir buzdolabı kapağında.'],
      [N, 'Akşam. Mutfak. Ece işe gitmiyor bu gece; Cemal Abi “Sakın gelme” demiş. Kaan’ın önünde bir tabak; içinde annenin tarhanasından kalan çorba. Kaan kaşığı daldırıyor, kokluyor, gözlerini kapatıyor.'],
      [N, 'Umut kapıyı çalıyor. Kayıt yok, zil çalıyor. Elinde bir tencere. “Mercimek” diyor. “Annemin tarifi. Ben hep fazla yaparım. Bir insan için yemek yapmayı hiç öğrenemedim.”', '!umut_yardim'],
      [N, 'Umut Kaan’ı görüyor. Kaan Umut’u görüyor. Kaan’ın gözleri büyüyor. “Öksürük kesen abi!” diyor. Umut gülüyor. “Bütün apartman bana bunu mu diyor?” Kaan “Hayır, bir tek ben” diyor.', '!umut_yardim'],
      [N, 'Umut kapıyı çalmıyor bu sefer; duvara vuruyor. Üç kez. Sonra kapıyı çalıyor. Elinde bir tencere. “Mercimek” diyor. “Az önce Kaan’ı merdivenden taşıdım, bütün gün ne yediğini merak ettim.”', 'umut_yardim'],
      [N, 'Masa dört kişilik değil; üç sandalye var. Umut kendi evinden bir tabure getiriyor. Dört kişi, dar bir mutfak, bir tencere mercimek, yarım tencere tarhana. Pazar değil. Ama buzdolabındaki yıldız bu masaya bakıyor.'],
      [N, 'Kaan Umut’un evine kalacak, karar böyle. Umut boş odayı anlatıyor: içinde yalnızca ses yalıtım süngerleri ve eski bir kanepe var. “Dünyanın en sessiz odası” diyor. Kaan “Ben sessizlikten korkarım” diyor. Umut “Ben de” diyor.', 'umut_sor'],
      [N, 'Ece mercimeği tadıyor. Kaşığı bırakıyor. “Bunda kimyon var” diyor. “Annem de kimyon koyar.” Umut “Herkesin annesi kimyon koyar” diyor. “Kimyon annelerin ortak dili.” Kaan gülüyor ve bu kez öksürmüyor.'],
      [N, 'Umut tencerenin kapağını açıyor ve buhar mutfağın lambasına doğru yükseliyor. Kaan buharı izliyor. “Bunun da sesi var” diyor. “Buharın.” Umut bir an duruyor, kulağını tencereye eğiyor. “Var” diyor. “Haklısın. Çok hafif bir tıslama.”'],
      [N, 'Kaan Umut’a mikrofonları soruyor. Umut anlatıyor. Kaan dinliyor; ateşini unutmuş gibi. Ece onları izliyor. Bir yıldır yüzünde olmayan bir şey var. Sen onu izliyorsun.'],
      [N, 'Telefonuna Ege’den bir mesaj düşüyor: “Ortak! Yarın jüri ön sunumu! Kayıtlar sende! Sen bende misin? Yani projede? Ciddi ol.” Ardından bir çizim: bir hastane yatağı, üstünde bir patates latte.'],
      [N, 'Kafeye bugün gitmedin. Sevim Abla’ya bir mesaj attın, “acil durum.” Ege senin yerine iki vardiya kalmış. Bunu söylemiyor. Sevim Abla söyledi. Ege yalnızca patates çiziyor.', 'ege_merdiven'],
      [N, 'Umut balkon kapısına bakıyor. Bir baş hareketi; “çıkalım mı?” Kaan Ece’nin omzunda uyuklamaya başlamış. Ece onun saçlarını okşuyor. Gece uzun. Ve senin üç ayrı yerde olman gerekiyor.']],
      ipucu: 'Bir balkon bir karışlık bir boşluktur. Bir telefon bir ortaklık. Bir mutfak masası ise bir aile, ya da ona benzer bir şey.',
      choices: [
        { t: 'Umut’la balkona çık.', to: 'd9', set: 'balkon_umut', guven: { umut: +1 } },
        { t: 'Ege’yi ara. Yarın için kayıtları gözden geçirin.', to: 'd9', set: 'ege_ara', guven: { ege: +1 } },
        { t: 'Masada kal. Ece’ye bir bardak çay koy.', to: 'd9', set: 'aile_masa', guven: { ece: +1, kaan: +1 } }] },

    d9: { tel: { ad: 'Hülya Hanım', tur: 'dm' }, set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Balkon. İki balkon değil, bu kez tek bir balkon; senin balkonun. Umut boşluktan atlamadı, kapıdan geldi. Sardunyaların yanında, korkuluğa yaslanmış. Kolu kolunun yanında.', 'balkon_umut'],
      ['umut', 'Bugün bir çocuğu sırtımda kırk iki basamak indirdim. Hayatımda yaptığım en anlamlı montaj. Hiçbir şeyi kesmedim. Her şey olduğu gibi kaldı.', 'balkon_umut'],
      [N, 'Umut sana bakıyor. Sokak lambası yüzünün yarısını aydınlatıyor. Bir şey söyleyecek. Söylemiyor. Elini korkuluğun üstünde, senin elinin bir parmak ötesinde bırakıyor. Bir parmak.', 'balkon_umut'],
      [N, 'Ege’yi arıyorsun. İlk çalışta açıyor. Arkada gürültü; Kurbağalıdere’deki ev, dört kişi, bir televizyon. “Ortak!” diyor. Sonra sesini alçaltıyor: “İyi misin? Sevim Abla acil durum dedi.”', 'ege_ara'],
      ['ege', 'Anlatmak zorunda değilsin. Ben yarın sunarım. Kayıtları gönder, ben hallederim. Bir kere de ben halledeyim. Sen hep hallediyorsun. Yoruluyorsun. Görüyorum.', 'ege_ara'],
      [N, 'Ece’nin önüne bir bardak çay koyuyorsun. İnce belli, yaldızlı. Ece çayı iki eliyle tutuyor. Kaan’ın başı omzunda. “Bir buçuk yıldır kimse bana çay koymamıştı” diyor. “Bu ikinci.” Saymış.', 'aile_masa'],
      [N, 'Ece’nin elini tutuyorsun masanın üstünde, ya da tutmuyorsun; yalnızca bardağın yanına koyuyorsun. Ece bir süre bardağa bakıyor. “Annem bu bardaklardan severdi” diyor. “Yaldızlı. Bayramlık.”', 'aile_masa'],
      [N, 'Gece on bir. Umut gitmiş. Kaan kanepede ya da çatıda ya da kendi kararınızın verdiği yerde, uyuyor. Ece mutfakta, telefonu elinde. Ekran yanıyor. Bir sesli mesaj. Annesinden.'],
      [N, 'Telefonuna bir bildirim düşüyor. Kadıköy’ün mahalle grubu; Saniye Teyze seni bir gün oraya ekletmişti, “her şey orada konuşulur” diye. Biri bir kedi kaybetmiş. Biri bir bisiklet satıyor. Biri kiraları konuşuyor.'],
      [N, 'Biri bir ilan paylaşmış: “Moda’ya beş dakika, tarihi binada yüksek tavanlı şirin daire, günlük kiralık, yakında.” Fotoğraf yok. Yalnızca bir anahtar emojisi ve bir telefon numarası. Numaraya bakıyorsun. Tolga’nın numarası.'],
      [N, '“Yakında.” Yıl sonu. Otuz sekiz bin ya da kapı. Telefonu ters çeviriyorsun. Bu gece değil. Bu gece mutfakta başka bir şey oluyor.'],
      [N, 'Ece mesajı açıyor. Hoparlör açık kalmış, kapatmayı unutuyor. Hülya Hanım’ın sesi mutfağın fayanslarında yankılanıyor. Kaan’ın gözleri açılıyor.'],
      ['hulya', 'Ece. Kızım. Seni rahatsız etmek istemedim, nöbettesin. Ama dayanamadım. Kaan kayıp. Üç haftadır. Sana söylemedik, sınavların vardı. Baban bugün polise gitti. Kayıp ilanı verdik.'],
      ['hulya', 'Gece biri aradı beni, bir İstanbul numarası. Konuşmadı. Kaan mı diye düşündüm. Sende değil, değil mi? Söyle bana kızım. Sende değil.', 'hulya_ara'],
      ['hulya', 'Sende değil, değil mi? Söyle bana kızım. Bir şey bilsen bana söylersin. Sen benim doktorumsun.'],
      [N, '“Sen benim doktorumsun.” Ece’nin yüzünde bu cümlenin bir buçuk yılı birden görünüyor. Her sabah sekizde “yorucu” demenin. Her bayram masada kurulan o sandalyenin. Hepsi aynı anda.'],
      [N, 'Kaan’ın elleri kapüşonlunun cebinde. Yumruk olmuş. Babasının polise gittiğini duydu. Kayıp ilanını duydu. Kendi adının bir ilanda olduğunu. Çatıda üç hafta saklanmak bu kadar büyük bir şey miymiş?'],
      [N, 'Mesaj bitiyor. Mutfak sessiz. Buzdolabı uğulduyor. Kaan yattığı yerden doğruluyor, kapüşonlunun içinde. Ece’ye bakıyor. Ece telefona bakıyor.'],
      [N, 'Ece yazmaya başlıyor. Parmakları yavaş. Siliyor. Yeniden yazıyor. Siliyor. Kaan’a bakıyor. Kaan başını hafifçe sallıyor, hayır anlamında. Ya da evet. Karanlıkta ayırt edemiyorsun.'],
      [N, 'Umut’un duvarından bir ses gelmiyor. Belki uyuyor. Belki dinliyor. Bu evde artık hiçbir şey yalnızca iki kişinin arasında kalmıyor; duvarlar, çatılar, defterler hepsini duyuyor.'],
      [N, 'Ece bir kez daha yazıyor. Üç kelime. Gönder tuşunun üstünde parmağı bir an duruyor. Sonra basıyor. İki gri tik. İki mavi tik.'],
      [N, '“Bende değil anne.”'],
      [N, 'Kaan bir şey söylemek istiyor. Ağzını açıyor. Kapatıyor. “Abla” diyor sonunda. Sadece bu. Ece başını kaldırmıyor. “Biliyorum” diyor. “Biliyorum Kaan. Bir gün. Ama bugün değil.”'],
      [N, 'Ece telefonu masaya bırakıyor. Ellerini yüzüne kapatıyor. Kaan kanepeden kalkıyor, ablasının yanına gelip oturuyor. Başını onun omzuna koyuyor. Hiçbiri ağlamıyor. Buzdolabı ağlıyor; uğultusu bir an tıkanıp yeniden başlıyor.']],
      gelecek: 'Ertesi sabah Kadıköy’ün mahalle gruplarında bir fotoğraf dolaşıyor: “Kayıp: Kaan Demir, 17.” Ve kapının altından içeri, noterden gelmiş beyaz bir zarf itiliyor. Üstünde kırmızı bir damga: İhtarname.' }
  }
};
