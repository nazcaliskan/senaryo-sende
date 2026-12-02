import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 4: "Çatıdaki Misafir"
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
    d0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 4 · Çatıdaki Misafir', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah yedi, kapı açılıyor ve Ece içeri yalnız girmiyor. Arkasında, senin gri kapüşonlunun içinde titreyen bir çocuk var.'],
      [N, 'Uzun, ince, omuzları kapüşonlunun içinde kaybolmuş; saçları terden alnına yapışmış, yanakları ateşten kıpkırmızı, dudakları kurumuş. Gözleri ise Ece’nin gözleri: aynı kahverengi, aynı yorgunluk.'],
      [N, 'Burnu açılmış eski, beyaz spor ayakkabılarını çıkarıp Ece’ninkilerin yanına diziyor, topukları aynı hizada. Belli ki ablasından öğrenmiş.'],
      [N, 'Göğsünde fakültenin logosu, dört yılın bütün sınav geceleri; kolları dirseklerden incelmiş. Şimdi o incelmiş dirsekler başka birinin dirsekleri.'],
      [N, 'Dün gece kapıyı çaldığında Ece yalnızca yüzünü göstermişti, şimdi her şeyi gösteriyor. Elini çocuğun sırtına koyuyor; bir tanıştırma gibi değil, bir teslim gibi.', 'cati_cal'],
      [N, 'Dün gece kapının önünde dinleyip sessizce inmiştin ve Ece bunu biliyor. Sana bakarken bildiğini de belli ediyor, ama tek kelime etmiyor.', 'cati_dinle'],
      [N, 'Elinde Cemal Abi’nin katlanmış, boş kese kâğıdı var, üstünde senin yazın: “Ben aşağıdayım.” Ece kâğıdı tezgâha bırakıp bir mektup gibi özenle düzlüyor.', 'cati_not'],
      [N, 'Telefonun gece boyunca üç kez çaldı: Hülya Demir, Ece’nin annesi. Ece bunu bilmiyor ve telefon cebinde bir taş kadar ağır duruyor.', 'hulya_ara'],
      [N, 'Ece’nin gözaltları mor, saçları dağınık, bütün gece uyumamış. Montunun kolunda çorba mı ilaç mı belli olmayan bir leke var, arka cebinden de ucunda ayıcık olan dijital bir çocuk termometresi sarkıyor.'],
      [N, 'Çocuk mutfağın ortasında dikiliyor; kimse ona otur demediği için oturmuyor. Gözleri önce buzdolabındaki kuralların altındaki yıldıza, sonra sana kayıyor.'],
      ['kaan', 'Merhaba. Ben Kaan. Kapüşonlunu... yıkayıp vereceğim. Çatı çok soğuk. Bir gece aldım, sonra geri koyacaktım. Koyamadım. Özür dilerim.'],
      [N, 'Sesi ateşten kısık, her kelimeden sonra yutkunuyor. “Özür dilerim” kelimesini öyle düzgün söylüyor ki, yuvarlak, eğri harflerle bir post-it’e de yazabilirdi; zaten yazmıştı.'],
      [N, 'İskelede simidini ikiye bölen çocuk bu; kapüşonlun ondaydı, simidin yarısı cebindeydi. O gün gözleriniz bir kez karşılaşmıştı, şimdi yeniden karşılaşıyor ve o da hatırlıyor.', 'kovala'],
      [N, 'Telefonundaki fotoğrafı hatırlıyorsun: bulanık yüz, net logo, eski spor ayakkabılar. Şimdi o ayakkabılar senin ayakkabılığında, ablasınınkilerin yanında duruyor.', 'foto_cek'],
      [N, 'İskelede onu bırakmış, köşeyi dönüp gitmesine izin vermiştin. Şimdi senin mutfağında, kapüşonlun hâlâ sırtında, ve sen ona hâlâ tek bir soru sormadın.', 'birak'],
      [N, 'Kaan ayakkabılığın yanında, burnu açılmış ayakkabısına bakıyor: “Bunu sizin tutkalınızla yapıştırdım, mutfak çekmecesindeydi. Geri koydum ama yarısını kullandım.” Bir liste daha; bu çocuk her şeyin hesabını tutuyor.'],
      [N, 'Ece termometreyi çocuğun koltuğunun altına sokuyor ve bir dakika boyunca kimse konuşmuyor. Termometre ötüyor: otuz sekiz buçuk; gece otuz dokuzdu.'],
      ['ece', 'Kardeşim. Kaan. Kuzenim değil. Hiç kuzenim olmadı. Telefondaki fotoğraf onun. Reçel onun. Yoğurt onun. Post-it onun. Kapüşonlu onun. Gece dörtte gelen o. Ben değilim. Ben gerçekten işteydim.'],
      [N, 'Ece bunu, üç haftadır içinde tuttuğu bir listeyi okur gibi tek nefeste söylüyor. Sonra susup sana bakıyor; Kaan da bakıyor, iki çift aynı göz.']],
      ipucu: 'Ateşi olan bir çocuğa ilk cümle bir kapı açar. Bir şaka da açar. Bir hesap sormak ise kapıyı bir süre aralık tutar.',
      choices: [
        { t: '“Kapüşonlu sende kalsın. Sana daha çok yakışıyor.”', to: 'd1', set: 'kapusonlu_hediye', guven: { kaan: +1 }, toast: 'Kaan kapüşonun ipini çekti. Gülümsedi.' },
        { t: '“Vişne reçeli nasıldı peki?”', to: 'd1', set: 'recel_sor', guven: { kaan: +1, ece: +1 } },
        { t: '“Önce ateşin. Sonra her şey.”', to: 'd1', set: 'ates_once', guven: { ece: +1 } }] },

    d1: { set: 'ev', mood: 'safak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Gerçekten mi? Bu fakülte benim fakültem değil ama. Ben hiçbir fakülteye girmeyeceğim. Babam öyle sanıyor ama.', 'kapusonlu_hediye'],
      [N, 'Kaan kapüşonlunun kollarını avuçlarının içine çekiyor; ateşten titriyor ama gülümsemesi titremiyor. Ece’nin dudağının kenarı kıpırdıyor, bir yıldır görmediği bir şeyi görmüş gibi.', 'kapusonlu_hediye'],
      ['kaan', 'Çok güzeldi. Çok. Kaşıkla yedim. Kavanozun dibini ekmekle sildim. Sonra utandım. Yıkadım. Teşekkür ederim yazdım. Annen kim? Annene teşekkür ederim.', 'recel_sor'],
      [N, 'Ece gülmemek için dudağını ısırıyor ama başaramıyor, kısa ve kırık bir gülüş kaçıyor. Kaan da gülüyor ve öksürmeye başlıyor; gülüşle öksürük birbirine karışıyor.', 'recel_sor'],
      [N, 'Ece başını sallayıp Kaan’ı bir sandalyeye oturtuyor: bir bardak su, iki tablet, ıslak bir havlu. Hareketleri hızlı, kesin ve ezberlenmiş; bir hemşire gibi, ya da bir doktor gibi.', 'ates_once'],
      [N, 'Kendine de bir sandalye çekiyor ama oturmuyor, sandalyenin arkasını iki eliyle kavrıyor; tutunacak bir şeye ihtiyacı var. Sonra sana değil, buzdolabındaki kurallara bakarak konuşmaya başlıyor.'],
      ['ece', 'Tıp fakültesi. Bursa’da başladım, İstanbul’a yatay geçtim. Beşinci sınıf. Ameliyathanede iki kez bayıldım. Üçüncüsünde bayılmadım ama ellerim titredi. Hasta... hasta iyiydi. Ben iyi değildim.'],
      ['ece', 'Bıraktım. Kimseye söylemeden. Babam eczacı. Dedem doktordu. Annem her bayram “Bizim doktorumuz” der. Ben bir sabah fakülteye gitmedim. Ertesi sabah da. Bir ay sonra fırına başladım.'],
      [N, 'Elleri sandalyenin arkasında; avuçlarındaki yanıklar, bileğindeki ince çizgi. Ece onları sana göstermek için ellerini açmıyor, ama artık saklamıyor da.'],
      ['ece', 'Cemal Abi beni ilk gece işe aldı. Ellerime baktı, “Doktor elleri” dedi. Ben ağladım. O bir şey sormadı. Bir buçuk yıldır her gece hamur yoğuruyorum. Perşembeleri şarkı söylüyorum. Annem bilmiyor.'],
      ['ece', 'Kirayı fırından ödüyorum. Annem her ay “intern maaşı yetiyor mu” diye para göndermek istiyor. Almıyorum. Yalanın parasını almıyorum. Tek kuralım bu.'],
      [N, 'Kaan’a bakıyor; Kaan alnında havlu, gözleri kapalı dinliyor. “O da üç hafta önce geldi” diyor Ece, “bir gece fırının kapısında, sırt çantası ve yırtık ayakkabıyla. Abla dedi, başka bir şey demedi.”'],
      ['kaan', 'Babam beni tıp dershanesine yazdırdı. Gitarımı sattı. “Ablan gibi ol” dedi. Ablam gibi oldum. Ben de kaçtım.'],
      [N, 'Kaan bunu gözlerini açmadan, şaka yapar gibi söylüyor. Ece’nin yüzü bir an kırılıyor, sonra toparlanıyor; sandalyenin arkasını bırakıp sonunda oturuyor.'],
      ['ece', 'Çatı arası. Nevzat Bey’in Ev Defteri, çekmecede. Melahat Hanım’ın defteri. Arasında eski bir anahtar vardı, “çatı” yazıyordu. Kapıyı açtım. Paslı kilidi kestim, yenisini taktım. Kural 5’i yazdım, sonra sildim.'],
      [N, 'Kural 5: Çatı kapısını aç... İşte o silinmiş satır; Ece sana yazmak istemiş, sonra korkmuş. Şimdi sana bakıyor, her şeyi söyledi ve sıra sende.'],
      [N, 'Sözleşmenin dördüncü maddesi kafanda dönüyor: Kiracı, kiralananı başkasına kullandıramaz. Bir yanda Tolga’nın “Yıl sonuna kadar boşalır” diyen sesi, öbür yanda Hülya Demir’in uykulu “Ece, sen misin kızım?” sorusu.']],
      ipucu: 'Bir sırrı taşımayı kabul etmek ağırdır; reddetmek hafiftir ama bir şeyi kırar. Koşul koymak ise ikisinin ortasında bir köprü kurar.',
      choices: [
        { t: '“Annene söylemen lazım, Ece. İkisini de.”', to: 'd2', set: 'ece_soyle', guven: { ece: -1 } },
        { t: '“Sır bende. İkisi de.”', to: 'd2', set: 'sir_tut', guven: { ece: +1, kaan: +1 }, toast: 'Ece buzdolabındaki yıldıza dokundu.' },
        { t: '“Tamam. Bir koşulla: artık bana yalan yok.”', to: 'd2', set: 'kosul', guven: { ece: +1 } }] },

    d2: { set: 'apartman', on: ['ece', 'kaan'], lines: [
      ['ece', 'Biliyorum. Biliyorum. Her gece biliyorum. Ama annemin sesini düşünüyorum. “Bizim doktorumuz.” Sonra telefonu kapatıyorum. Yarın diyorum. Bir buçuk yıldır yarın diyorum.', 'ece_soyle'],
      [N, 'Ece’nin sesi sertleşmiyor, yalnızca yoruluyor; sanki bu cümleyi ona başkaları da söylemiş, Cemal Abi, belki de kendi aynası.', 'ece_soyle'],
      [N, 'Ece hiçbir şey söylemeden kalkıp buzdolabına gidiyor ve yıldızın yanına bir yıldız daha çiziyor, bu sefer uçları eşit. Sonra kalemi bırakıp arkasını dönüyor ve gözlerini siliyor.', 'sir_tut'],
      ['ece', 'Yalan yok. Tamam. Anlaştık. Şunu bil: bu üç haftada sana söylediğim her yalanı bir kâğıda yazdım. Kendime. Yedi tane. Kâğıt cebimde. İstersen okursun.', 'kosul'],
      [N, 'Cebinden katlanmış bir kâğıt çıkarıp sana uzatıyor; okumadan cebine koyuyorsun. Ece bunu görünce omuzları bir parmak aşağı iniyor, bir buçuk yıllık bir yükten bir parmak.', 'kosul'],
      [N, 'Ece tezgâhın çekmecesini açıp Nevzat Bey’in ilk gün gösterdiği Ev Defteri’ni çıkarıyor. Melahat Hanım’ın yazısıyla doğalgaz, tarifler, telefonlar; sayfaları tek tek çeviriyor.'],
      [N, 'Ortalarda bir sayfa kalın; arasına eski, sararmış bir zarf yapıştırılmış ve üstünde aynı yazıyla “Çatı” yazıyor. Zarf boş, ama kâğıda yıllarca orada durmuş bir anahtarın izi çıkmış.'],
      [N, 'Zarfın yanında Melahat Hanım’ın bir notu daha var: “Çamaşırlar için. Nevzat’a verme, kaybeder.” Ece gülümsüyor: “Melahat Hanım’ı hiç tanımadım ama sanki bu anahtarı bana o verdi.”'],
      [N, 'Defterin son sayfasında bir tarif: “İrmik helvası, yalnız yapılmaz.” Nevzat Bey de söylemişti. Ece sayfanın kenarını parmağıyla düzeltip defteri kapatıyor ve çekmeceye geri koyuyor.'],
      [N, 'Kaan sandalyesinde, ateşten mi yorgunluktan mı, sallanıyor. Ece termometreye bir kez daha, sonra sana bakıyor: “Yukarı çıkarayım, eşyaları orada, ilaçları orada.” Kaan itiraz etmiyor, edecek hali yok.'],
      [N, 'Kaan’ı çatıya geri çıkarmak için merdivene tırmanıyorsunuz. Çatı arası Ece’nin anlattığı gibi: kapının ardında dar bir merdiven, eğik bir tavan, kirişler ve küçük bir pencere.'],
      [N, 'İçeride üstünde iki battaniye olan bir şilte, bir kamp lambası ve aşağıdan, senin katının prizinden çekilmiş bir uzatma kablosuna bağlı bir şarj aleti var. Bir şişe su ve “Ses Mühendisliğine Giriş” adlı bir kitap da.'],
      [N, 'Kirişlerin arasına iğneyle tutturulmuş nota kâğıtları var, yuvarlak, eğri bir el yazısıyla, Kaan’ın yazısıyla. Bir şarkı, başlığı da “Kırk İki Basamak.”'],
      [N, 'Bir kirişe de bir liste iğnelenmiş: “Yediklerim.” Altında reçel, vişne; yoğurt; peynir, iki dilim; ekmek, Cemal Abi. Her satırın yanında bir tarih ve aynı not: “Geri ödenecek.”'],
      [N, 'Bir başka kirişte, bir çivide, senin vişne reçeli kavanozunun kâğıt etiketi asılı, annenin yazısıyla: “Bunu tek başına yeme.” Kaan etiketi kavanozdan söküp bir hatıra gibi saklamış.'],
      [N, 'Köşede, Saniye Teyze’nin perdelerinden artmış gibi duran katlanmış bir mavi kadife parçası var; Kaan onu yastık yapmış. Kenarında minicik bir lale işlemesi göz kırpıyor.'],
      [N, 'Şiltenin yanında kapağında bir dershane logosu olan bir okul defteri duruyor. Kaan defteri ters çevirip arkadan başlamış: ön sayfalarda formüller, arka sayfalarda notalar, iki hayat ortada bir türlü buluşamamış.'],
      [N, 'Çatının penceresinden bütün Kadıköy görünüyor: çatılar, antenler, uzakta deniz. Kaan her gece buradan şehri izlemiş olmalı; senin balkonunu da, Umut’unkini de.'],
      [N, 'Kaan şilteye oturur oturmaz öksürmeye başlıyor ve bu kez öksürük durmuyor, iki dakika, üç. Ece yanına diz çöküp kulağını sırtına dayıyor, bir stetoskop yokmuş gibi dinliyor.'],
      [N, 'Ece’nin yüzü değişiyor; bir şey duymuş. Kulağını bir yere, sonra bir yere daha koyuyor: “Sağ alt” diyor kendi kendine, “hırıltı.” Termometre otuz dokuz buçuk gösteriyor; ilaç hiçbir şey yapmamış.'],
      [N, 'Ece kalkıp küçük pencereyi açıyor, içeri soğuk hava doluyor, ama Kaan titreyince hemen kapatıyor. Camda Kaan’ın parmaklarıyla buğuya yazılmış, silinmeye yüz tutmuş bir kelime var: “Eve.”'],
      ['ece', 'Zatürre başlangıcı olabilir. Olabilir. Ben doktor değilim. Röntgen lazım. Antibiyotik lazım. Burada, bu çatıda, ben bunu tedavi edemem.'],
      ['kaan', 'Hastane olmaz abla. Hastane kimlik ister. Kimlik isterse babamı arar. Babamı ararsa... olmaz. Ben iyiyim. Bak. İyiyim.'],
      [N, 'Kaan iyi olduğunu göstermek için ayağa kalkmaya çalışıyor ama dizleri onu tutmuyor ve şilteye geri düşüyor. Ece onu tutuyor; ikisi birden sana bakıyor, elinde de telefon var.']],
      ipucu: 'Acil hızlıdır ama soru sorar. Bir eczacı soru sormaz ama her şeyi çözemez. Bir komşu ise bir kapı daha açar.',
      choices: [
        { t: '“Acile gidiyoruz. Gerisini sonra düşünürüz.”', to: 'd3', set: 'acil', guven: { ece: +1 } },
        { t: '“Önce nöbetçi eczane. Ece, sen ne lazımsa söyle.”', to: 'd3', set: 'eczane' },
        { t: 'Duvara üç kez vur. “Umut, bize yardım lazım.”', to: 'd3', set: 'umut_yardim', guven: { umut: +1 } }] },

    d3: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Ece başını sallıyor; Kaan’ın bir kolunu o, öbürünü sen omzuna alıyorsun ve kırk iki basamak iniyorsunuz. Kaan her basamakta bir özür diliyor, otuz dokuzuncuda vazgeçiyor.', 'acil'],
      [N, 'Nöbetçi eczane köşede. Eczacı Ece’nin listesini okuyup kaşlarını kaldırıyor: “Bu bir doktor listesi. Ama bu çocuk acile gitmeli, bunu eczaneden çözemezsin kızım.” Ece başını eğiyor, eczacı haklı; taksi çağırıyorsunuz.', 'eczane'],
      [N, 'Duvara üç kez vuruyorsun ve kırk saniye sonra Umut kapıda; pijama, mont, kulaklık. Çatıya, Kaan’a bakıyor, hiçbir şey sormadan Kaan’ı sırtına alıyor ve kırk iki basamağı tek solukta iniyor.', 'umut_yardim'],
      [N, 'Umut Kaan’ı taksiye yerleştirip öne biniyor: “Ben de geliyorum. Hastanelerde ses çok, biri dikkatini dağıtsın.”', 'umut_yardim'],
      [N, 'Taksinin arka koltuğunda Kaan başını Ece’nin kucağına koymuş. Taksici dikiz aynasından bakıp radyonun sesini kısıyor, hiçbir şey sormuyor ve kırmızı ışıklarda bile yavaşlamıyor gibi; İstanbul taksicileri bazen bilir.'],
      [N, 'Ece elini önce Kaan’ın, sonra kendi alnına koyup karşılaştırıyor; anneden kalma eski bir hareket. Kaan gözlerini açmadan “Annem gibi yapma” diyor, ama Ece elini çekmiyor.'],
      [N, 'Sabah sekizde acil servis: floresan ışıklar, plastik sandalyeler, sesi kapalı bir televizyonda bir yemek programı, kimsenin iştahı olmadığı halde. Bir adam havluya sarılı elini havada tutuyor, bir çocuk ağlıyor, yaşlı bir kadın oturduğu yerde uyuyor; acil servis, her derdin aynı sırada beklediği tek yer.'],
      [N, 'Kaan’ı bir sandalyeye oturtuyorsunuz ve kapüşonunun içinde küçülüyor. Etrafındaki her beyaz önlükte bir babanın gölgesini görüyor gibi; Ece’nin elini tutuyor ve bırakmıyor.'],
      [N, 'Ece hastaneyi tanıyor; buna şaşırmıyorsun, ama görünce yine de içine bir şey batıyor. Triyajın yerini, hangi kapının röntgene, hangi koridorun kantine açıldığını ezbere biliyor.'],
      [N, 'Triyaj masasında orta yaşlı, gözlükleri saçının üstünde, yüzü bin gecelik nöbetin yüzü olan bir hemşire oturuyor. Başını kaldırmadan “Hasta kim? Kimlik?” diyor, kalemi formun üstünde bekliyor.'],
      [N, 'Ece formdaki “Veli adı” kutusuna bakıyor. Bir buçuk yıldır kendi hayatındaki hiçbir forma doğru bir şey yazmadı, kayıp kart hattı, çağrı merkezi; şimdi bir formun önünde ve doğruyu yazmak zorunda.'],
      [N, 'Kaan’ın cüzdanı yok, kimliği çatıdaki sırt çantasında; yalnızca Ece’nin telefonunda bir fotoğrafı var. Hemşire fotoğrafa, sonra doğum tarihine bakıp kaşlarını kaldırıyor.'],
      ['ece', 'On yedi. Biliyorum. Reşit değil. Ben ablasıyım. Vasi değilim. Ama ateşi otuz dokuz buçuk, sağ alt lobda hırıltı var, üç gündür öksürüyor. Lütfen önce baksınlar.'],
      [N, 'Hemşire gözlüklerini saçından indirip Ece’ye bakıyor ve yavaşça tekrar ediyor: “Sağ alt lob. Siz sağlıkçı mısınız?” Ece cevap vermiyor; hemşire formun köşesine bir şey not ediyor.'],
      [N, 'Arkanızda biri öksürüyor, ama Kaan’ınkine benzemiyor, yaşlı ve kuru. Kaan dönüp eli göğsünde bir adamı görünce cebinden bir peçete çıkarıp uzatıyor; hasta bir çocuk, hasta bir adama.'],
      [N, 'Hemşire anlatıyor: acil durumda herkes tedavi edilir, kimse kapıdan çevrilmez, ama reşit olmayan bir hastanın ailesi bilgilendirilir, sistem bunu ister. Aile telefonu? Adres? Veli adı?'],
      [N, 'Kaan’ın eli Ece’nin avucunda bembeyaz kesiliyor, gözleri kapalı. Yalnızca dudaklarıyla, sessizce “Babam” diyor, “babam.” Ece sana bakıyor, kalem de formun üstünde bekliyor.']],
      ipucu: 'Gerçeği yazdırmak sistemi bir aileye doğru yürütür. Ablanın konuşması zaman kazandırır. Kaan’a seçtirmek ise ona ilk kez bir söz hakkı verir.',
      choices: [
        { t: '“Gerçeği yazın. Annesinin adı Hülya Demir.”', to: 'd4', set: 'dogru_kayit', guven: { kaan: -1 } },
        { t: 'Ece’ye bak: “Sen konuş. Sen bu dili biliyorsun.”', to: 'd4', set: 'ece_konus', guven: { ece: +1 } },
        { t: 'Kaan’a eğil: “Senin hastan. Sen söyle, kimi aradınız?”', to: 'd4', set: 'kaan_secsin', guven: { kaan: +1 } }] },

    d4: { set: 'hastane', on: ['ece', 'kaan'], lines: [
      [N, 'Hemşire yazıyor: Hülya Demir, Bursa. Kaan gözlerini açıp sana uzun uzun bakıyor ve hiçbir şey söylemiyor. Bir bakışın içine bir ihanet sığar mı? Sığıyormuş.', 'dogru_kayit'],
      [N, 'Ece’nin dudakları bir an titriyor, sonra hemşireye dönüyor: “Lütfen, önce tedavi. Annemi sonra ben ararım, söz.” Hemşire başını sallıyor; kalemi bırakıyor, ama formu kaldırmıyor.', 'dogru_kayit'],
      [N, 'Ece hemşireye eğilip alçak sesle, hızlı ve kesin konuşuyor: anamnez, saturasyon, ayakta tedavi, aile bilgilendirmesini ben yaparım. Hemşire dinliyor ve gözlüğünü yeniden saçının üstüne kaldırıyor; bu bir onay.', 'ece_konus'],
      [N, 'Kaan gözlerini açıp önce sana, sonra hemşireye bakıyor: “Annemi, babamı değil. Ama bugün değil; bugün ablam benim velim.” Hemşire ilk kez gülümsüyor ve formun kenarına “Bugün” yazıyor.', 'kaan_secsin'],
      [N, 'Bir perde açılıyor ve muayene bölmesinden genç bir doktor çıkıyor: otuzuna yakın, saçları dağınık, yakasında kalem, boynunda stetoskop. Elindeki dosyaya bakıp adı okuyor.'],
      [N, '“Kaan Demir?” Başını kaldırıyor, gözleri Kaan’ı geçip yanındakine takılıyor ve olduğu yerde kalıyor. Dosya elinde yarı açık asılı duruyor.'],
      [N, '“Ece?” diyor. “Ece Demir?” Bir adım atıyor: “Nerelerdesin sen? İki yıl! İki yıldır kimse seni... Anatomi sınavında yanıma oturan Ece mi bu?”'],
      [N, 'Yakasındaki kartta “Dr. Selim Kaya, Acil Tıp Asistanı” yazıyor. Ece’nin yüzü bir anda bembeyaz oluyor, elleri Kaan’ın omzunda donup kalıyor; fırının sıcağında yanmayan yüz şimdi alev alev.'],
      [N, 'Selim ona bakıyor: hardal renkli mont, unlu tırnaklar, bilekteki fırın yanığı. Bir doktorun gözü bir anda her şeyi görüyor ve Ece bunu biliyor, çünkü o da bir doktorun gözüyle bakmayı biliyor.'],
      ['ece', 'Selim. Merhaba. Kardeşim. Ateş otuz dokuz buçuk, sağ alt lob, üç gündür. Önce o. Lütfen önce o.'],
      [N, 'Selim bir an daha bakıyor, sonra yalnızca bir doktor oluyor. “Tamam” diyor, “içeri alalım.” Ama gözü Ece’de kalıyor; ertelenmiş ama unutulmamış bir soru gibi.'],
      [N, 'Ece’nin elleri titriyor, hafifçe ama fark edemeyeceğin kadar hafif değil. Ameliyathanede de böyle mi titriyordu? Bakışını görünce ellerini montunun ceplerine gömüyor.'],
      [N, 'Ece’nin gözleri bir an Selim’in boynundaki stetoskoba, bir zamanlar kendi boynunda olan şeye kayıyor. Bileği dokunacakmış gibi kıpırdıyor, ama elini kaldırmıyor.'],
      [N, 'Selim perdeyi tutuyor; Kaan içeri girecek ve biri onunla girmeli. Ece kıpırdamıyor, Kaan sana, Selim Ece’ye bakıyor. Bekleme salonundaki televizyonda sessizce bir pasta kesiliyor, kimsenin umurunda değil.']],
      ipucu: 'Bir sırrın yanında durmak onu korur. Ece’yi bırakmak ona kendi yüzleşmesini verir. Kaan’la içeri girmek ise ikisine de nefes aldırır.',
      choices: [
        { t: 'Ece’nin yanına geç: “Ben ev arkadaşıyım. O benimle.”', to: 'd5', set: 'selim_ort', guven: { ece: +1 } },
        { t: 'Bir adım geri çekil. Ece konuşsun.', to: 'd5', set: 'ece_yuzles' },
        { t: '“Ben Kaan’la girerim. Siz konuşun.”', to: 'd5', set: 'kaan_iceri', guven: { kaan: +1 } }] },

    d5: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Ece’nin yanına geçiyorsun, omzun omzuna değiyor. Selim önce sana, sonra Ece’ye bakıp “Ev arkadaşı” diyor ve bir şey anlamış gibi başını sallıyor: “İyi. Birinin olması iyi.”', 'selim_ort'],
      [N, 'Ece’nin omzu bir saniyeliğine omzuna yaslanıyor, sonra doğruluyor ve Kaan’ı içeri götürüyor; perde kapanıyor. Selim perdenin önünde bir an kalıyor, sonra o da giriyor.', 'selim_ort'],
      [N, 'Bir adım geri çekiliyorsun ve Ece ile Selim karşı karşıya kalıyor. Ece’nin söylediğini duyamıyorsun; Selim başını sallayıp bir sınıf arkadaşı gibi omzuna dokunuyor. Ece ağlamıyor, ama gözlerini kapatıyor.', 'ece_yuzles'],
      [N, 'Kaan’la birlikte perdenin arkasına giriyorsun, çünkü biri girmeli ve o biri bugün sensin; Kaan sedyeye oturup kapüşonlunu çıkarıyor, altındaki incecik tişörtten kaburgaları sayılıyor. Selim stetoskobu sırtına koyuyor, perdenin dışında Ece’nin nefesi duyuluyor.', 'kaan_iceri'],
      [N, 'Kaan yattığı yerden sana fısıldıyor: “Ablam onu severdi, sınıftan. Bir kere evde anlattı, babam duydu, önce mezun ol dedi.” Sonra öksürüyor; Selim “Nefes al” diyor, Kaan nefes alıyor.', 'kaan_iceri'],
      [N, 'Perdenin arkasından Selim’in soruları geliyor: ne zamandır, nerede kalıyorsun, ne yiyorsun. Kaan’ın cevapları kısa; bir yerde “Çatıda” diyor, Selim bir an susup yalnızca “Anladım” diyor.'],
      [N, 'Kaan önce röntgende, sonra kan tahlilinde, sonra serumda. Ece plastik sandalyenin kenarında oturmuş, ayakkabısının ucunu yere bir şarkının ritmiyle vuruyor.'],
      [N, 'Karşınızda kucağında uyuyan bir kız çocuğuyla bir anne oturuyor; gözleri kapalı, ama eli kızının sırtında durmadan küçük daireler çiziyor. Ece o eli uzun uzun izliyor.'],
      [N, 'Ece’nin telefonu ekranı yukarı bakarken titriyor ve ekranda tek kelime parlıyor: “Annem.” Ece bakmıyor, telefon susuyor; bir dakika sonra yine titriyor, yine susuyor. Üçüncü, dördüncü.'],
      [N, 'Hülya Demir’i gece sen aradın ve sesini duydun: “Ece, sen misin kızım?” Ece bunu bilmiyor, annesinin bu sabah neden bu kadar ısrar ettiğini bilmiyor; ama sen biliyorsun.', 'hulya_ara'],
      ['ece', 'Her sabah sekizde arar. “Nöbet nasıldı” der. Ben “yorucu” derim. Bir buçuk yıldır her sabah “yorucu.” Bugün dokuz oldu, hâlâ arıyor. Bir şey olmuş. Bir şey biliyor.'],
      [N, 'Umut otomattan ağzına kadar dolu, elini yakan üç plastik bardak çay alıyor; birini Ece’ye, birini sana uzatıyor. Kendininkini içmeden avuçlarını ısıtıyor: “Hastaneler hep soğuk, neden bilmiyorum.”', 'umut_yardim'],
      [N, 'Ece çayı alıp teşekkür ediyor ve Umut’a ilk kez doğru dürüst bakıyor: “Duvarın öbür tarafındaki. Sen beni hiç duymadın, değil mi? Ben hep gece yoktum.” Umut başını sallıyor: “Bir kez duydum. Duşta şarkı söylüyordun.”', 'umut_yardim'],
      [N, 'Bekleme salonunun köşesinde kapağı kilitli, üstünde bir saksı duran eski bir piyano var ve kimse çalmıyor. Ece ona bakarken birden “Perşembeleri şarkı söylüyorum” diyor, “Arka Oda’da. Küçük bir bar, on iki masa.”'],
      [N, '“Sahnede ellerim titremiyor” diyor, “hiç. Ameliyathanede titriyordu, sahnede hiç. Annem duysa şarkıcı mı olacaksın der. Hayır, ben bir şey olmayacağım. Ben yalnızca perşembeleri şarkı söyleyeceğim.”'],
      [N, 'Bunu söylerken avuçlarını açıp kapatarak ellerine bakıyor: bir gece hamur yoğuran, bir gece mikrofon tutan, bir zamanlar neşter tutmak için çalışan eller.'],
      [N, 'Selim perdenin arkasından elinde bir röntgen filmiyle çıkıyor ve bir doktor bir doktora gösterir gibi Ece’ye doğru ışığa tutuyor. Ece kalkıp filme bakıyor ve parmağını bir gölgenin üstüne koyuyor.'],
      ['ece', 'Sağ alt. Erken. Ayakta tedavi edilebilir. Antibiyotik, on gün. Kontrol üç gün sonra.'],
      [N, 'Selim gülümsüyor: “Hâlâ benden hızlı okuyorsun.” Ece gülmüyor ama filmi ışığa tutan parmakları dimdik, hiç titremiyor; Selim bunu görüyor, sen de görüyorsun.'],
      [N, 'Kaan perdenin arkasından sesleniyor: “Abla, röntgende ne var? Kalbim var mı?” Ece burnundan, gerçekten gülüyor: “Var. Büyük, fazla büyük. Sorun da bu.”'],
      [N, 'Selim reçeteyi yazarken başını kaldırmadan konuşuyor: “Dönersen yer var, biliyorsun. Beşinci sınıftan. Dekanlıkta dosyan açık, kimse kapatmadı. Ben bakarım.” Ece hiçbir şey söylemiyor.'],
      [N, 'Ece reçeteye bakıyor; Selim’in sınıfta da kimsenin okuyamadığı, bir tek Ece’nin söktüğü el yazısı. Dudakları kıpırdıyor, doz, süre, saat; kendi kendine tekrarlayıp ezberliyor.'],
      [N, 'Telefon beşinci, altıncı kez titriyor. Ece elini uzatıp geri çekiyor; yedincide annesinin adı ekranda yanıp sönerken sana bir soru gibi bakıyor.']],
      ipucu: 'Bir anneye “iyiyim” demek kısa bir köprüdür. Bir el ise köprü değil, bir tutamak. Kaan’ın sesi ise her şeyi değiştirebilir.',
      choices: [
        { t: '“Aç. Yalnızca ‘iyiyim anne’ de. Bugün bu kadar yeter.”', to: 'd6', set: 'telefon_ac' },
        { t: 'Telefonu ters çevir ve elini tut.', to: 'd6', set: 'el_tut', guven: { ece: +1 }, toast: 'Ece elini bırakmadı.' },
        { t: '“Kaan çıksın, onunla konuş önce. Ne söyleyeceğinize birlikte karar verin.”', to: 'd6', set: 'kaan_konus', guven: { kaan: +1 } }] },

    d6: { set: 'sokak', mood: G, on: ['ece', 'kaan'], lines: [
      [N, 'Ece telefonu açıyor: “Anne. İyiyim. Nöbet... yorucuydu.” Annesinin sesinden kelimeler değil, yalnızca endişeli, hızlı bir ton taşıyor. Ece “Sonra ararım” deyip kapatıyor; eli titremiyor, sesi titriyor.', 'telefon_ac'],
      [N, 'Telefonu ters çevirip Ece’nin elini tutuyorsun; eli soğuk, avucu nasırlı, parmakları uzun. Telefon masada dönerek titreyip duruyor, Ece bakmıyor, yalnızca elini sıkıyor ve sekizinci arama gelmiyor.', 'el_tut'],
      [N, 'Kaan kolunda bir bantla serumdan çıkıyor ve Ece telefonu ona gösteriyor; Kaan ekrana bakıp “Annem” diyor. Bir süre fısıldaşıyorlar, sonra Ece annesine bir mesaj yazıyor, Kaan bir kelimesini değiştiriyor ve birlikte gönderiyorlar.', 'kaan_konus'],
      [N, 'Öğleden sonra hastaneden çıkıyorsunuz; Kaan’ın elinde antibiyotik, şurup ve ateş düşürücü dolu bir poşet var. Ece reçeteyi katlayıp cüzdanına koyuyor. Hastanenin önünde bir simitçi var ve Kaan ona bakıyor.'],
      [N, 'Simitçiden üç simit alıp birini Kaan’a uzatıyorsun. Kaan alıyor ve bu kez ikiye bölmüyor; bütün yiyor, yavaşça, ilk kez yarısını cebine saklamadan. Simitçi de bunu görüp, nedenini bilmeden, bir dördüncüyü kâğıda sarıp uzatıyor.'],
      [N, 'Yolunuz Yeldeğirmeni’nden geçiyor; Ece başka yoldan gitmek istiyor ama Kaan yorgun ve en kısa yol bu. Gece Fırını’nın kepengi gündüz yarıya kadar inik, altından Cemal Abi’nin ayakları görünüyor.'],
      [N, 'Kepenk kalkıyor ve Cemal Abi gün ışığına alışık olmayan gözlerini kısıyor. Ece’yi, Kaan’ı ve Kaan’ın kolundaki bandı görüyor, tek kelime etmeden içeri dönüp bir torba getiriyor.'],
      [N, 'Torbada iki somun, bir kavanoz bal ve küçük bir şişe pekmez var. “Pekmez kan yapar” diyor ve Kaan’ın saçını bir baba gibi sertçe karıştırıyor; Kaan bu dokunuşa ne yapacağını bilemeyip olduğu yerde kalıyor.'],
      [N, 'Cemal Abi sana dönüyor; kese kâğıdının, gece yarısının, “Git ama yavaş git”in adamı. Kısa, onaylayan bir baş selamı verip kepengi indiriyor; uyuması lazım, bu gece Ece yok ve iki kişilik hamur var.'],
      [N, 'Kadıköy öğleden sonra kalabalık ve Kaan yavaş yürüyor; serum biraz güç vermiş ama bacakları ateşin ağırlığını hâlâ taşıyor. Ece bir adım önde gidip duruyor, bekliyor, sonra yine bir adım önde.'],
      [N, 'Gözleri kapalı kadının resminin önünde Kaan duruyor: “Bunu her gece görüyorum, çatıdan değil, rüyamda. Gözlerini açacak sanıyorum, hiç açmıyor.”'],
      ['kaan', 'Senin evinin seslerini biliyorum, biliyor musun? Çatıdan her şey duyuluyor. Buzdolabı. Kombi. Senin müziğin. Umut abinin öksürük kesmesi. O iyi biri. Kendi kendine konuşuyor.'],
      [N, 'Yerinden oynamış bir kaldırım taşına basınca taş tık diye ses çıkarıyor. Kaan geri dönüp bir kez daha basıyor, tık: “Bu da bir nota. Fa, belki fa diyez.”'],
      [N, 'Kaan cebinden ekranı çatlak eski bir telefon çıkarıp bir ses dosyası açıyor: gece, bir buzdolabının uğultusu, bir kombi, uzakta bir vapur düdüğü. Ve üstünde, çok hafif, ağızla yapılmış bir gitar sesi.'],
      ['kaan', 'Gitarım yok artık. Ağzımla yapıyorum. “Kırk İki Basamak.” Senin merdiveninin şarkısı. Her basamak bir nota. Otuz dokuzuncu bozuk. Gıcırdıyor. O yüzden şarkıda da bozuk.'],
      [N, 'Otuz dokuzuncu basamak; kutunun dibinin açıldığı, ezberleyip basmadan geçtiğin basamak. Kaan da onu ezberlemiş; aynı merdiveni iki kişi iki ayrı yerden ezberlemiş.'],
      ['kaan', 'Gündüzleri de duyuyorum. Bazen biri geliyor. Tık tık. Sert ayakkabı. Salı sabahları. Ben o zaman hiç kıpırdamıyorum. Nefesimi tutuyorum. Kapı açılıyor, senin kapın, sonra bir sürü klik sesi.'],
      [N, 'Tık tık, salı sabahı, klik sesleri. Kaan bunu bir bilgi verir gibi değil, bir çocukluk korkusunu anlatır gibi söylüyor. Ece durup arkasını dönüyor: “Ne zamandan beri?” Kaan omuz silkiyor: “Hep.”'],
      [N, 'Ece’nin yüzünden bir şey geçiyor: Tolga’nın sesi, “Doktor hanım”, kapı kolu. Ama şimdi düşünmenin sırası değil; apartmanın kapısı göründü ve Kaan’ın bu gece nerede uyuyacağına karar vermek gerek.'],
      [N, 'Çatı, ateşli biri için fazla soğuk. Salon sıcak, ama Madde 4 var, Tolga var, salı var. Bir de duvarın öbür yanında tek başına yaşayan, öksürük kesen biri var.']],
      ipucu: 'Salon sıcaktır ama sözleşme soğuk. Çatı gizlidir ama ateşe iyi gelmez. Bir komşuya sormak ise bir sırrı bir kapı daha öteye taşır.',
      choices: [
        { t: '“Salonda yatacak. Kanepe onun. Sözleşmeyi sonra düşünürüz.”', to: 'd7', set: 'salon_kal', guven: { ece: +1, kaan: +1 } },
        { t: '“Çatıda kalsın ama ısıtıcı alalım. Kimse bilmesin.”', to: 'd7', set: 'cati_kal' },
        { t: '“Umut’a soralım. Onun evinde bir oda boş.”', to: 'd7', set: 'umut_sor', guven: { umut: +1 } }] },

    d7: { set: 'apartman', on: ['saniye', 'kaan'], lines: [
      [N, 'Ece bir an durup başını sallıyor: “Kanepe kısa, bacakları sarkar.” Kaan “Ben kısayım” diyor, hiç de değil, ve ikisi birden gülüyor; Ece’nin gülüşü bu kez yarım kalmıyor.', 'salon_kal'],
      [N, 'Ece başını sallıyor: “Bakkalın yanında bir hırdavatçı var, küçük bir ısıtıcı alırız.” Kaan yere bakıyor; yine çatı, ama bu kez bir ısıtıcıyla, ve bu kez birileri biliyor.', 'cati_kal'],
      [N, 'Ece şaşırıyor: “Umut mu? Yan komşu? Onu tanımıyorum bile.” Ama Kaan’ın gözleri parlıyor: “Öksürük kesen abi mi? Stüdyosu var mı? Mikrofonu var mı?”', 'umut_sor'],
      [N, 'Apartmanın kapısı bu kez aralık değil, biri kâğıdı çekmiş; anahtarla açıyorsun. Kaan mermerdeki kırık laleye ve tükenmez kalemle çizilmiş yenisine bakıyor: “Onu ben çizdim. İlk gece. Kırıktı, üzüldüm.”'],
      [N, 'Merdivende Kaan fısıltıyla saymaya başlıyor, bir, iki, üç, ve her basamakta ağzıyla bir gitar notası mırıldanıyor. Ece arkasından geliyor, bir eli Kaan’ın sırtında.'],
      [N, 'Otuz dokuzuncuya varmadan, ikinci katta durmanız gerekiyor; ama Kaan aklından o basamağı da geçiriyor olmalı. Bozuk nota, belki de şarkının en sevdiği yeri.'],
      [N, 'İkinci katta Saniye Teyze’nin kapısı açık; eşikte bir elinde mama kabı, öbüründe gözlüğüyle Teyze, ayaklarının dibinde Paşa. Hepsi yukarı, hepsi Kaan’a bakıyor.'],
      ['saniye', 'Bu çocuk kim, {kh}? Ben bu adımı biliyorum. Gece dörtte hafif adım. Yukarı çıkan. Üç haftadır defterimde bir soru işareti. Bu çocuk benim soru işaretim mi?'],
      [N, 'Defteri açıyor: sayfalarca soru işareti, her gece dörde doğru hafif bir adım ve bir soru işareti. Bazılarının yanında küçük notlar: “Ekmek kokusu.” “Öksürük.” “Bir şarkı mı?”'],
      [N, 'Defterin son sayfasında, dünkü tarihin altında bir çizim var ve Saniye Teyze çizim yapmaz. Bir merdiven, tepesinde küçük bir kapı, kapının altında ince bir ışık ve kocaman bir soru işareti.'],
      [N, 'Kaan Saniye Teyze’ye bakıyor; yakalanmış bir çocuğun değil, tanınmış bir çocuğun yüzüyle. “Siz terzi teyzesiniz” diyor, “makineniz gece yarısı çalışıyor. Ben ona eşlik ediyorum, ağzımla.”'],
      [N, 'Saniye Teyze’nin kaşları kalkıyor. Paşa Kaan’ın ayağına uzun uzun, ısrarla sürtünüyor; oysa Paşa bu apartmanda kimseye sürtünmez, sana bile yalnızca bir kez, o da çöp torbası hatırına sürtündü.'],
      ['saniye', 'Paşa seni tanıyor. Gece mamasını sen mi yiyorsun yoksa? Yarısı her sabah yok oluyor.'],
      ['kaan', 'Hayır! Yani... bir kere. Bir tane. Balık şekilliydi. Tadı da balık gibiydi. Bir kere yedim. Ama Paşa’ya her gece ekmek veriyorum. O da beni bekliyor. Biz arkadaşız.'],
      [N, 'Saniye Teyze gülmemek için dudaklarını büzüyor, Ece arkanda nefesini tutuyor. Bu kadın apartmanın hafızası; defterine ne yazarsa bir gün biri okuyacak, belki Tolga, belki Nevzat Bey.'],
      [N, 'Yukarıdan bir kapı sesi geliyor; Umut’un kapısı aralanıp kapanıyor. Bütün apartman bu sahanlığı dinliyor, çünkü Lale Apartmanı’nda her konuşma bir kat yukarı, bir kat aşağı taşınır.'],
      [N, 'Saniye Teyze gözlüğünü takıp Kaan’ı baştan aşağı süzüyor: hasta, zayıf, kapüşonlu. Sonra Ece’ye, sonra sana bakıyor ve kalemini topuzundan çıkarıp bekliyor; ne yazacağını sen söyleyeceksin.']],
      ipucu: 'Bir sırrı apartmanın hafızasına emanet etmek onu güçlendirir ya da yayar. Yalan defterde bir soru işareti daha bırakır. Kaan ise kendi cevabını bulmuş olabilir.',
      choices: [
        { t: '“Saniye Teyze, bu Ece’nin kardeşi. Saklanıyor. Kimseye söylemeyin, lütfen.”', to: 'd8', set: 'saniye_sir', guven: { ece: +1 } },
        { t: '“Benim kuzenim. İzmir’den geldi, birkaç gün kalacak.”', to: 'd8', set: 'kuzen_yalan', guven: { ece: -1 } },
        { t: 'Kaan’a bırak: “Sen söyle.”', to: 'd8', set: 'pasa_arkadas', guven: { kaan: +1 } }] },

    d8: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'umut?umut_sor', 'umut?umut_yardim'], lines: [
      [N, 'Saniye Teyze kalemi topuzuna geri sokup defterini kapatıyor. “Ben bunu yazmam” diyor, “bazı şeyler deftere değil, kalbe yazılır. Kalp de benim defterim, hem daha eski.”', 'saniye_sir'],
      [N, 'Saniye Teyze defterine “Kuzen. İzmir.” yazıp yanına küçük bir soru işareti koyuyor. Önce Ece’ye, sonra Kaan’a bakıyor; aynı kaşlar. Teyze terzi, kumaşın eşini tanır.', 'kuzen_yalan'],
      ['kaan', 'Ben Paşa’nın yeni arkadaşıyım. Ve Ece’nin kardeşiyim. Biraz hastayım. Biraz kaçağım. Ama kimseye zararım yok. Sadece yemek. Bir de kapüşonlu.', 'pasa_arkadas'],
      [N, 'Saniye Teyze uzun uzun bakıp kapıyı biraz daha açıyor: “Gel, sana rahmetli kocamın kazağını vereyim. Kapüşonlu iyi ama yün başka.” Kaan içeri giriyor, Paşa da peşinden, sanki bu kararı o vermiş gibi.', 'pasa_arkadas'],
      [N, 'Akşamüstü Kaan’ın ilaç saatlerini, sekiz, on altı, gece yarısı, bir kâğıda yazıp buzdolabına, Ece’nin kurallarının yanına yapıştırıyorsun. Ece kâğıda bakıp bir satır ekliyor: “Ateş otuz sekizi geçerse beni uyandır.”'],
      [N, 'Kaan altına büyük, yuvarlak, eğri harflerle bir satır daha ekliyor: “Reçel yok artık. Söz.” Yanına da gülen bir kavanoz çiziyor; senin üzgün kavanozuna cevap gibi.'],
      [N, 'Buzdolabının kapağı artık bir duvar gazetesi: Nevzat Bey’in listesi, Ece’nin kuralları, senin yıldızın, ilaç saatleri ve gülen bir kavanoz. Bir evin bütün hikâyesi tek bir buzdolabı kapağında; mıknatıslar bu yükü taşımakta zorlanıyor, Kuşadası 1998 bile ter döküyor.'],
      [N, 'Akşam mutfakta; Ece bu gece işe gitmiyor, Cemal Abi sakın gelme demiş. Kaan önündeki tabakta annenin tarhanasından kalan çorbaya kaşığı daldırıp kokluyor ve gözlerini kapatıyor.'],
      [N, 'Kapı çalıyor, bu kez gerçekten zille; Umut elinde bir tencereyle duruyor. “Mercimek” diyor, “annemin tarifi. Ben hep fazla yaparım, bir insan için yemek yapmayı hiç öğrenemedim.”', '!umut_yardim'],
      [N, 'Umut Kaan’ı, Kaan Umut’u görüyor ve Kaan’ın gözleri kocaman açılıyor: “Öksürük kesen abi!” Umut gülüyor: “Bütün apartman bana bunu mu diyor?” Kaan “Hayır, bir tek ben” diyor.', '!umut_yardim'],
      [N, 'Umut bu sefer önce duvara üç kez vuruyor, sonra kapıyı çalıyor; elinde bir tencere var. “Mercimek” diyor, “az önce Kaan’ı merdivenden taşıdım, bütün gün ne yediğini merak ettim.”', 'umut_yardim'],
      [N, 'Masa dört kişilik değil, üç sandalye var; Umut kendi evinden bir tabure getiriyor. Dar bir mutfakta dört kişi, bir tencere mercimek, yarım tencere tarhana; pazar değil, ama buzdolabındaki yıldız bu masaya bakıyor.'],
      [N, 'Karar verildi: Kaan Umut’ta kalacak. Umut boş odasını anlatıyor, içinde yalnızca ses yalıtım süngerleri ve eski bir kanepe var: “Dünyanın en sessiz odası.” Kaan “Ben sessizlikten korkarım” diyor, Umut “Ben de” diyor.', 'umut_sor'],
      [N, 'Ece mercimeği tadıp kaşığı bırakıyor: “Bunda kimyon var. Annem de kimyon koyar.” Umut “Herkesin annesi kimyon koyar” diyor, “kimyon annelerin ortak dili.” Kaan gülüyor ve bu kez öksürmüyor.'],
      [N, 'Umut tencerenin kapağını açınca buhar lambaya doğru yükseliyor ve Kaan onu izliyor: “Bunun da sesi var, buharın.” Umut kulağını tencereye eğiyor: “Var. Haklısın. Çok hafif bir tıslama.”'],
      [N, 'Kaan Umut’a mikrofonları soruyor, Umut anlatıyor ve Kaan ateşini unutmuş gibi dinliyor. Ece onları izliyor, yüzünde bir yıldır olmayan bir şey var; sen de onu izliyorsun.'],
      [N, 'Telefonuna Ege’den bir mesaj düşüyor: “Ortak! Yarın jüri ön sunumu! Kayıtlar sende! Sen bende misin? Yani projede? Ciddi ol.” Ardından bir çizim: bir hastane yatağının üstünde bir patates latte.'],
      [N, 'Bugün kafeye gitmedin, Sevim Abla’ya acil durum yazdın ve Ege senin yerine iki vardiya kalmış. Bunu kendisi söylemiyor, Sevim Abla söyledi; Ege yalnızca patates çiziyor, ki bu da onun dilinde koca bir sevgi mektubu sayılır.', 'ege_merdiven'],
      [N, 'Umut başıyla balkon kapısını gösteriyor, çıkalım mı der gibi. Kaan Ece’nin omzunda uyuklamaya başlamış, Ece saçlarını okşuyor. Gece uzun ve senin aynı anda üç ayrı yerde olman gerekiyor.']],
      ipucu: 'Bir balkon bir karışlık bir boşluktur. Bir telefon bir ortaklık. Bir mutfak masası ise bir aile, ya da ona benzer bir şey.',
      choices: [
        { t: 'Umut’la balkona çık.', to: 'd9', set: 'balkon_umut', guven: { umut: +1 } },
        { t: 'Ege’yi ara. Yarın için kayıtları gözden geçirin.', to: 'd9', set: 'ege_ara', guven: { ege: +1 } },
        { t: 'Masada kal. Ece’ye bir bardak çay koy.', to: 'd9', set: 'aile_masa', guven: { ece: +1, kaan: +1 } }] },

    d9: { tel: { ad: 'Hülya Hanım', tur: 'dm' }, set: 'ev', mood: 'gece', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Bu kez iki balkon değil, tek bir balkon, seninki; Umut boşluktan atlamadı, kapıdan geldi. Sardunyaların yanında korkuluğa yaslanmış, kolu kolunun yanında.', 'balkon_umut'],
      ['umut', 'Bugün bir çocuğu sırtımda kırk iki basamak indirdim. Hayatımda yaptığım en anlamlı montaj. Hiçbir şeyi kesmedim. Her şey olduğu gibi kaldı.', 'balkon_umut'],
      [N, 'Umut sana bakıyor; sokak lambası yüzünün yarısını aydınlatıyor. Bir şey söyleyecek, söylemiyor; elini korkuluğun üstünde, senin elinin bir parmak ötesine bırakıyor. Bir parmak.', 'balkon_umut'],
      [N, 'Ege’yi arıyorsun ve ilk çalışta açıyor; arkada Kurbağalıdere’deki evin gürültüsü, dört kişi ve bir televizyon. “Ortak!” diyor, sonra sesini alçaltıyor: “İyi misin? Sevim Abla acil durum dedi.”', 'ege_ara'],
      ['ege', 'Anlatmak zorunda değilsin. Ben yarın sunarım. Kayıtları gönder, ben hallederim. Bir kere de ben halledeyim. Sen hep hallediyorsun. Yoruluyorsun. Görüyorum.', 'ege_ara'],
      [N, 'Ece’nin önüne ince belli, yaldızlı bir bardak çay koyuyorsun. Ece çayı iki eliyle tutuyor, Kaan’ın başı omzunda: “Bir buçuk yıldır kimse bana çay koymamıştı. Bu ikinci.” Saymış.', 'aile_masa'],
      [N, 'Elini masanın üstünde Ece’nin elinin yanına, bardağın yanına koyuyorsun, tutmadan. Ece bir süre bardağa bakıyor: “Annem bu bardakları severdi. Yaldızlı. Bayramlık.”', 'aile_masa'],
      [N, 'Gece on bir, Umut gitmiş. Kaan kararınız neyse orada uyuyor; Ece mutfakta, elindeki telefonun ekranı yanıyor. Annesinden bir sesli mesaj.'],
      [N, 'Senin telefonuna da bir bildirim düşüyor: Saniye Teyze’nin bir gün “her şey orada konuşulur” diyerek seni eklettiği Kadıköy mahalle grubu. Biri kedisini kaybetmiş, biri bisiklet satıyor, biri kiraları konuşuyor.'],
      [N, 'Biri bir ilan paylaşmış: “Moda’ya beş dakika, tarihi binada yüksek tavanlı şirin daire, günlük kiralık, yakında.” Fotoğraf yok, yalnızca bir telefon numarası, ve numara Tolga’nın.'],
      [N, '“Yakında,” yani yıl sonu; otuz sekiz bin ya da kapının önü. Telefonu ters çeviriyorsun, bu gece değil; bu gece mutfakta başka bir şey oluyor.'],
      [N, 'Ece mesajı açıyor ve hoparlörü kapatmayı unutuyor; Hülya Hanım’ın sesi mutfak fayanslarında yankılanınca Kaan’ın gözleri açılıyor.'],
      ['hulya', 'Ece. Kızım. Seni rahatsız etmek istemedim, nöbettesin. Ama dayanamadım. Kaan kayıp. Üç haftadır. Sana söylemedik, sınavların vardı. Baban bugün polise gitti. Kayıp ilanı verdik.'],
      ['hulya', 'Gece biri aradı beni, bir İstanbul numarası. Konuşmadı. Kaan mı diye düşündüm. Sende değil, değil mi? Söyle bana kızım. Sende değil.', 'hulya_ara'],
      ['hulya', 'Sende değil, değil mi? Söyle bana kızım. Bir şey bilsen bana söylersin. Sen benim doktorumsun.'],
      [N, '“Sen benim doktorumsun.” Ece’nin yüzünde bu cümlenin bir buçuk yılı birden beliriyor: her sabah sekizde söylenen “yorucu”, her bayram sofrasında kurulan o sandalye, hepsi aynı anda.'],
      [N, 'Kaan’ın elleri kapüşonlunun cebinde yumruk olmuş. Babasının polise gittiğini, kendi adının bir kayıp ilanında olduğunu duydu; çatıda üç hafta saklanmak bu kadar büyük bir şey miymiş?'],
      [N, 'Mesaj bitiyor, mutfak sessiz, yalnızca buzdolabı uğulduyor. Kaan yattığı yerden kapüşonlunun içinde doğrulup Ece’ye, Ece ise telefona bakıyor.'],
      [N, 'Ece yavaş parmaklarla yazmaya başlıyor, siliyor, yeniden yazıyor, yine siliyor. Kaan’a bakıyor ve Kaan başını hafifçe sallıyor; hayır mı, evet mi, karanlıkta ayırt edemiyorsun.'],
      [N, 'Umut’un duvarından ses gelmiyor; belki uyuyor, belki dinliyor. Bu evde artık hiçbir şey iki kişinin arasında kalmıyor; duvarlar, çatılar, defterler hepsini duyuyor.'],
      [N, 'Ece bir kez daha yazıyor, üç kelime, ve parmağı gönder tuşunun üstünde bir an asılı kalıyor. Sonra basıyor: iki gri tik, iki mavi tik.'],
      [N, '“Bende değil anne.”'],
      [N, 'Kaan bir şey söylemek için ağzını açıp kapatıyor, sonunda yalnızca “Abla” diyebiliyor. Ece başını kaldırmadan “Biliyorum” diyor, “biliyorum Kaan. Bir gün. Ama bugün değil.”'],
      [N, 'Ece telefonu masaya bırakıp ellerini yüzüne kapatıyor. Kaan kanepeden kalkıp yanına oturuyor ve başını ablasının omzuna koyuyor. Hiçbiri ağlamıyor; buzdolabı ağlıyor, uğultusu bir an tıkanıp yeniden başlıyor.']],
      gelecek: 'Ertesi sabah Kadıköy’ün mahalle gruplarında bir fotoğraf dolaşıyor: “Kayıp: Kaan Demir, 17.” Ve kapının altından içeri, noterden gelmiş beyaz bir zarf itiliyor. Üstünde kırmızı bir damga: İhtarname.' }
  }
};
