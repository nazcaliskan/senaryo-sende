import { N } from '../_ortak.js';

// Fincandaki Büyü · Mini dizi · Bölüm 2: "Kelimesi Kelimesine"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: bahçede Kaan'ın isteği ("hayır" diyememe bulmacası) -> eve yürüyüş -> anneannenin yarım itirafı (1974) ->
// pazartesi okulda "hayır"sız bir gün ve Defne -> seçme sonuçları, Ece'nin dileği -> evde ikinci dilek ve ikiz fincanın
// telvesinde Defne'nin yazısı -> genel prova -> yeşil kapılı evde Nermin -> cezve kaybolur.
// Bitiş (son: true): büyü yanlış kişinin eline geçer. Defne cezveyi ve oyuncunun fincanını almıştır; gösteri için dileğini tutar.
//
// YENİ MEKÂN GEREKİYOR: okul — koridor, ilan panosu, kulis, ışık kabini. Şimdilik okul bahçesi 'bahce', salon 'gazino'.
//   Nermin'in yeşil kapılı evinin bahçe kapısı 'sokak' (gece) ile oynanıyor.
// YENİ KARAKTER: nermin (Nermin Hanım, Kaan ile Defne'nin babaannesi, 1974'teki N) bu bölümün cast'ında.
//
// Bölüm 1'den okunan bayraklar: bedeli_sordu, inanmadi, harfleri_gordu, ece_biliyor, ece_bilmiyor, dilek_sinav, dilek_ses,
// dilek_dikkatli, tasinma_acik, ters_cevirdi, pencere, anne_ayar, kaan_flort, kaan_supheli, ece_tanisti, defne_soruldu,
// defneden_kacti, kuzen_ogrendi, durust, hepsini_yazdi, kaana_not, duet, isaret, kaan_pesinde, foto_sende, anneye_sadik.
// Bu bölümün bayrakları (3. bölüm kullanır):
//   olmaz / sahte_cezve / nermin_sozu             Kaan'a "hayır"sız cevap
//   ceket / kaan_neden / ece_aradi                eve yürüyüş
//   anne_kelime / anneye_kizdi / sarildi          anneannenin itirafına tepki
//   defne_takas / ece_kalkan / sustu              Defne'nin isteğine cevap
//   dilek_titreme / dilek_korku / dileksiz        Ece için ikinci dilek (ilk ikisinde oyuncu "Ece" kelimesini kaybeder)
//   defneye_yazdi / izi_sildi / kaana_gosterdi    ikiz fincandaki yazı
//   geri_aldi / birakti / kabin                   provada
//   nermine_soz / bulusma_fikri / kaan_sorgu      Nermin'in bahçe kapısında
//   anneye_anlatti / kaana_yazdi / eceye_yazdi    cezve kaybolunca ilk iş
// Güven/ilişki: anne, ece, kaan, defne.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

export const bolum2 = {
  start: 'k1',
  nodes: {
    k1: { set: 'bahce', bolum: 'Bölüm 2 · Kelimesi Kelimesine', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir kelimeyi kaybetmek, dişini kaybetmeye benziyor. Dilin durmadan o boşluğa gidiyor.'],
      [N, 'Bahçe kararmış. Kapıcı süpürgesini bırakıp içeri girmiş. Çınarın tepesinde bir karga tek bir notayı tekrar tekrar söylüyor. Saat dokuzu geçiyor olmalı; annen merak eder.'],
      [N, 'Kaan hâlâ karşında. Sorusu aranızda asılı: Cezveyi bana bir günlüğüne verir misin? Ağzın açık, kelime yok.'],
      [N, 'Kaan’ın yüzündeki umut yavaş yavaş başka bir şeye dönüşüyor. Önce şaşkınlık. Sonra tanıma. Sonra, en tuhafı, utanç.'],
      ['kaan', 'Diyemiyorsun. Değil mi? Bir kelime gitti.'],
      [N, 'Başını sallıyorsun. Bunu yapabiliyorsun en azından. Başın hâlâ senin.'],
      ['kaan', 'Babaannemin masalında da vardı bu. Kız bir dilek tutar, sabah uyandığında bir kelimesi eksiktir. Ben masal sanıyordum. Bir masalın bu kadar ayrıntılı olacağını düşünmedim.'],
      [N, 'Kaan eliyle yüzünü kapatıyor. Parmaklarının arasından konuşuyor.'],
      ['kaan', 'Özür dilerim. Bunu bilseydim sormazdım. Yani sorardım belki, ama böyle sormazdım. Bir çıkış kapısı bırakırdım.'],
      ['kaan', 'Bak, şunu bil. Az önce sorduğum soruyu geri alamam. Ama sen şimdi “evet” desen bile, ben bunu evet saymayacağım. Hayır diyemeyen birinin evetine güvenilmez.'],
      [N, 'Bunu söylemesi gerekmiyordu. Söyledi. Bileğindeki boncuğu çeviriyor; bu sefer durmadan değil, bir kere, kararlı.'],
      [N, 'Dilin ağzının içinde dolaşıyor, kaybolan kelimenin etrafında. Etrafında başka kelimeler var. Kısa, kolay, hazır. Ve biri bir fikir veriyor.'],
      [N, 'Kaybettiğin bir kelime. Ama bu dil bir kelimeyle kurulmadı. Kelimesi kelimesine. Fincan yalnızca o kelimeyi aldı.']],
      ipucu: 'Kaybolan kelimenin yerine ne koyarsan, Kaan seni ondan tanıyacak. Bazı cevaplar zaman kazandırır, bazıları güven.',
      choices: [
        { t: 'Gülümse ve söyle: “Olmaz.” Hayır yok ama olmaz var.', to: 'k1b', set: 'olmaz', guven: { kaan: +1 }, toast: 'Kaan kahkahayı bastı.' },
        { t: 'Zaman kazan: “Yarın getiririm.” Aklında mutfaktaki sıradan cezve var.', to: 'k1b', set: 'sahte_cezve', guven: { kaan: -1 } },
        { t: 'Pazarlık et: “Önce babaanneni görmek istiyorum.”', to: 'k1b', set: 'nermin_sozu', guven: { kaan: +1 } }] },

    k1b: { set: 'bahce', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan bir an sana bakıyor. Sonra bir kahkaha, bahçenin boşluğunda yankılanan, çınarın yapraklarını titreten bir kahkaha.', 'olmaz'],
      ['kaan', 'Olmaz. Kelimesi kelimesine. Tamam. Anladım. Seninle tartışmak zor olacak.', 'olmaz'],
      [N, 'Kaan’ın yüzü aydınlanıyor. Bu aydınlıktan rahatsız oluyorsun. Mutfaktaki alüminyum cezveyi düşünüyorsun; sapı yarı erimiş, dibi kararmış, annenin sabah kahvesi için.', 'sahte_cezve'],
      ['kaan', 'Gerçekten mi? Sağ ol. Sağ ol. Babaanneme bu gece söyleyeceğim. Elli yıldır ilk defa.', 'sahte_cezve'],
      [N, 'Teşekkürü göğsüne bir taş gibi oturuyor. Kaan sevinçten boncuğunu iki kere çeviriyor. Senin dilin damağına yapışıyor. Ama bu sefer kelime eksik olduğu için değil.', 'sahte_cezve'],
      [N, 'Kaan’ın kaşları kalkıyor. Sonra yavaşça iniyor. Başını sallıyor.', 'nermin_sozu'],
      ['kaan', 'Adil. Bunu ben de isterdim. Kimden ne istediğini bilmeden kimse bir şey vermemeli.', 'nermin_sozu'],
      ['kaan', 'Yarın akşam. Provadan sonra. Yeşil kapı. Babaannem misafirleri pek sevmez ama sen misafir sayılmazsın. Sen bir cevapsın.', 'nermin_sozu'],
      [N, 'Kaan defterini sırt çantasına koyuyor. Fotoğrafın durduğu sayfayı kapatırken eli bir an kapağın üstünde duruyor.'],
      [N, 'Kaan ayağa kalkıyor, sırt çantasını omzuna atıyor. Çantanın fermuarı yarıya kadar açık; içinde defterin yanında bir termos, bir de katlanmış bir harita görünüyor. Haritanın üstünde kırmızı bir daire, yokuşun sonunda.'],
      ['kaan', 'Seni eve bırakayım. Karanlık oldu. Hem yolda sana bir şey daha anlatmam lazım. Defne hakkında.'],
      [N, 'Okulun demir kapısından çıkıyorsunuz. Bekçi kulübesinin camında bir radyo çalıyor. Eski bir şarkı. Anneannenin her akşam dinlediği nakarat.']],
      next: 'k2' },

    k2: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Sokak lambalarının ikisinden biri yanıyor. Yokuşun başında simitçinin tezgâhı örtülmüş, üstüne bir taş konmuş. Ayak sesleriniz kaldırımda yan yana.'],
      ['kaan', 'Defne benim kuzenim. Biliyorsun ya da bilmiyorsun, ama öyle. Babalarımız kardeş.'],
      [N, 'Bunu sabah duymuştun zaten. Bu sefer Kaan bunu söylerken sesinde başka bir şey var. Bir yorgunluk.', 'kuzen_ogrendi'],
      ['kaan', 'Defne o fincanı on iki yaşında babaannemin camlı dolabında buldu. Kimseye sormadan aldı. Babaannem fark etti ama bir şey demedi. Belki sevindi. Belki o fincanı görmekten yorulmuştu.'],
      ['kaan', 'Dört yıldır Defne her sabah o fincandan kahve içiyor ve içine bakıyor. Hiçbir şey görmüyordu. Fincan susuyordu.'],
      ['kaan', 'Senin doğum günün gecesi fincan konuştu. Defne gece yarısı beni aradı. Sesi titriyordu. “Öteki uyandı” dedi.'],
      [N, 'Kaan duruyor. Yokuşun ortasında, yanan lambanın altında. Sana bakıyor.'],
      ['kaan', 'Babaannem kurtulmak istiyor. Bu kadar. Bir kere denizi görmek, bir kere halamın mezarına gitmek. Defne ise başka bir şey istiyor.'],
      ['kaan', 'Defne istemek istiyor. Hep istedi. Ve şimdi istediğini alabileceği bir şey var.'],
      [N, 'Bunu söylerken Kaan’ın sesi kuzenine kızgın değil. Üzgün. Bir yaranın yerini gösterir gibi. Defne’yi çocukken tanıdığını, onunla aynı bahçede büyüdüğünü sesinden duyuyorsun.'],
      [N, 'Rüzgâr çıkıyor. Kaan ceketini çıkarıyor, bir an elinde tutuyor, ne yapacağını bilmiyormuş gibi.'],
      [N, 'Telefonun cebinde titriyor. Ece. Ekranda adı yanıp sönüyor; bu saatte hiç aramaz. Kaan ceketi uzatıyor. Telefon titremeye devam ediyor.']],
      ipucu: 'Bu yürüyüşte kime yaklaşırsan, yarın akşam yanında o olur. Bazı sorular yakınlığı bozar, bazıları sağlamlaştırır.',
      choices: [
        { t: 'Ceketi omzuna almasına izin ver, telefonu sustur', to: 'k2b', set: 'ceket', guven: { kaan: +1 }, toast: 'Kaan’ın ceketinde nane şekeri kokusu var.' },
        { t: 'Kaan’a dön: “Bana bu yüzden mi yaklaştın? Cezve yüzünden?”', to: 'k2b', set: 'kaan_neden', guven: { anne: +1 } },
        { t: 'Telefonu aç: “Ece? Ne oldu?”', to: 'k2b', set: 'ece_aradi', guven: { ece: +1, kaan: -1 } }] },

    k2b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Ceket omzuna iniyor. Ağır, sıcak, içi biraz kahve biraz nane kokuyor. Cebinde bir şey hışırdıyor; bir nane şekeri kâğıdı, bir de katlanmış bir not.', 'ceket'],
      [N, 'Kaan elini ceketin yakasında bir saniye fazla tutuyor. Sonra çekiyor. İkiniz de yürümeye devam ediyorsunuz. Daha yavaş.', 'ceket'],
      ['kaan', 'Hem evet hem hayır. Pardon. Hayır demek istemedim. Yani evet.', 'kaan_neden'],
      [N, 'Kaan kendi cümlesinde boğuluyor. Duruyor. Derin bir nefes alıyor.', 'kaan_neden'],
      ['kaan', 'Buraya cezve için geldim. Okula cezve için yazıldım. Adını cezve için sordum. Ama simitçinin camında saçını düzelttiğini görmem cezve için değildi.', 'kaan_neden'],
      ['ece', 'Neredesin? Annem bir şey söyledi. Telefonda değil. Gel. Hayır, gelme. Yarın konuşalım. Hayır, şimdi konuşalım.', 'ece_aradi'],
      [N, 'Ece’nin sesi bir dalganın üstünde gibi, iniyor çıkıyor. Arkada bir koli bandının cırtlak sesi geliyor. Ece bir şey paketliyor.', 'ece_aradi'],
      [N, 'Kaan bir adım geri çekiliyor. Ceketini yeniden giyiyor. Sen Ece’yle konuşurken o önden yürüyor, lambadan lambaya, aranızda kibar bir mesafe bırakarak.', 'ece_aradi'],
      [N, 'Evinin kapısına geliyorsunuz. Yukarıda anneannenin penceresinde ışık yanıyor. Perde aralık. Bir gölge.'],
      ['kaan', 'İyi geceler, {ad}. Bir şey söyleyeyim mi? Hayır demeyi bilmeyen biri olarak, kendine dikkat et. Sana bir şey soran herkes iyi niyetli değil.'],
      [N, 'Kaan yokuşun sonuna doğru yürüyor. Yeşil kapılı evin önünde duruyor, bahçeye girmeden önce dönüp bakıyor. Sonra kapı kapanıyor. Anneannenin penceresindeki perde de.']],
      next: 'k3' },

    k3: { set: 'oda', bolum: 'Gece · Anneannenin odası', on: ['anne'], lines: [
      [N, 'Anneannenin kapısı aralık. Radyo kısık. Yatağının kenarında oturuyor, mor hırkası omuzlarında, elinde boş bir çay bardağı.'],
      ['anne', 'Gel kuzum. Yeşil kapılı evin çocuğu seni bıraktı. Gördüm. Kapıda durup baktı. Dedesi de öyle bakardı.'],
      [N, 'Karşısına oturuyorsun. Ağzını açıyorsun. Bir şey söyleyeceksin ve bir kelime eksik olduğu için, cümleyi baştan kurmak zorunda kalıyorsun. Anneannen bunu görüyor.'],
      ['anne', 'Bir kelime gitti, değil mi?'],
      [N, 'Başını sallıyorsun. Anneannen gözlüğünü çıkarıp hırkasının ucuyla siliyor. Uzun uzun siliyor. Camlar zaten temiz.'],
      ['anne', 'Dün gece sordun, söylemedim. Kusura bakma. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca alır.', 'bedeli_sordu'],
      ['anne', 'Dün gece güldün. Şimdi gülmüyorsun. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca.', 'inanmadi'],
      ['anne', 'Saptaki harfleri gördün. Biliyorum. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca. Harflerin hikâyesi de oradan başlıyor.', 'harfleri_gordu'],
      ['anne', 'Fincanı ters çevirdin, dileği geri aldın. Aferin. Ama ters çevirmek dileği geri alır, bedeli değil. Fincan aldığını vermez.', 'ters_cevirdi'],
      [N, 'Ceketinden fotoğrafı çıkarıp yatağın üstüne koyuyorsun. Anneannen fotoğrafa bakmıyor. Fotoğrafın yanındaki boşluğa bakıyor.', 'foto_sende'],
      [N, 'Kaan’ın fotoğrafını geri itmiştin. Anneanneme sormadan seni dinlemem demiştin. Şimdi soruyorsun. Anneannen bunu biliyormuş gibi bekliyor.', 'anneye_sadik'],
      ['anne', 'Nermin’le aynı sıradaydık. On altı yaşındaydık. Okul gösterisinde ikimiz birlikte söyleyecektik. Bir şarkı vardı, bir nakarat. Hâlâ her akşam dinlediğim.'],
      ['anne', 'Nermin’in sesi benimkinden güzeldi. Herkes bilirdi. Ben bilirdim. Yüksek yerde o tutardı, ben arkasından giderdim. Teneffüslerde merdivenin altında prova yapardık. Hademe bizi kovardı, biz geri gelirdik.'],
      [N, 'Anneannen gülümsüyor. Gülümsemesi yüzünde bir saniye kalıyor, sonra bir pencereden çekilen perde gibi kayboluyor.'],
      ['anne', 'Gösteriden bir hafta önce Nermin bana Ankara’ya taşınacaklarını söyledi. Babasının tayini çıkmış. Ben de o gece cezveyi ocağa koydum.'],
      ['anne', 'Fincana dedim ki: Nermin hiç gitmesin.'],
      [N, 'Radyodaki nakarat yüksek yere geliyor. Anneannen sesi kısıyor. Odada yalnızca saatin tıkırtısı kalıyor.'],
      ['anne', 'Kelimesi kelimesine. Hiç. Ailesi gitti, o kaldı. Teyzesinin yanında. Sonra evlendi, kocası öldü, çocukları büyüdü, gitti. O kaldı. Elli yıldır o yokuşun sonunda.'],
      ['anne', 'Gösteri gecesi bana fincanını fırlattı. Ben eğildim. Fincan duvara çarpmadı; havada döndü ve onun avucuna geri düştü. Sonra kesemdeki yuvayı boş bıraktı ve bir daha benimle konuşmadı.'],
      [N, 'Anneannen bir şey daha söyleyecek. Dudakları bir kelimenin şeklini alıyor. Kelime gelmiyor. Bunu tanıyorsun. Bugün kendi ağzında tanıdın.'],
      ['anne', 'O gece ben de bir kelime kaybettim. Hangisi olduğunu sorma. Söyleyemem zaten.']],
      ipucu: 'Anneannenin kaybettiği kelimeyi bulursan, ona bir kapı açarsın. Kızarsan, o kapıyı bir süre kendin kaparsın.',
      choices: [
        { t: 'Yavaşça tahmin et: “Özür. Değil mi anneanne? Elli yıldır özür dileyemedin.”', to: 'k3b', set: 'anne_kelime', guven: { anne: +1 }, toast: 'Anneannen başını salladı.' },
        { t: 'Kız: “Elli yıldır bir kadını bahçesine hapsetmişsin ve bana bir cezve verdin!”', to: 'k3b', set: 'anneye_kizdi', guven: { anne: -1 } },
        { t: 'Hiçbir şey söyleme, kalkıp ona sarıl', to: 'k3b', set: 'sarildi', guven: { anne: +1, ece: -1 } }] },

    k3b: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen başını sallıyor. Bir kere. İkinci kere sallayamıyor; çenesi titriyor. Elinin tersiyle gözünü siliyor, gözlüğünü değil.', 'anne_kelime'],
      ['anne', 'Kusura bakma diyorum. Öyle oldu diyorum. Bilmiyordum diyorum. Elli yıldır o kelimenin etrafında dolanıp duruyorum. Bir kere bile değemedim.', 'anne_kelime'],
      [N, 'Anneannen fotoğrafı ya da fotoğrafın boşluğunu bırakıp sana bakıyor. Yüzü sertleşmiyor. Daha kötüsü, kabul ediyor.', 'anneye_kizdi'],
      ['anne', 'Haklısın. Sana bu cezveyi vermemeliydim belki. Ama verilmeseydi başkasının eline geçecekti. Bu cezvenin sahipsiz kalması daha kötü.', 'anneye_kizdi'],
      [N, 'Kapıyı çarparak çıkmıyorsun. Kapıyı yavaşça kapatıyorsun. Bu daha çok ses çıkarıyor.', 'anneye_kizdi'],
      [N, 'Kalkıp sarılıyorsun. Anneannen önce kaskatı. Sonra omuzları gevşiyor. Mor hırkası lavanta kokuyor. Seni bebekken de böyle tutmuş olmalı.', 'sarildi'],
      [N, 'Telefonun cebinde titriyor. Ece. Bir kere, iki kere. Açmıyorsun. Sarılmayı bırakmak istemiyorsun.', 'sarildi'],
      ['anne', 'Bir şey daha. Kese boş yuvayla verildi sana. Öteki fincan nerede biliyorsun artık. İki fincan ikizdir kuzum. Birine söylenen, ötekinin telvesinde görünür.'],
      ['anne', 'Bundan sonra cezveyi de fincanı da yanından ayırma. Evde bırakma. Hiçbir yerde bırakma.'],
      [N, 'Anneannen fotoğrafın arkasını çeviriyor. Saniye ve Nermin yazısının altında, solmuş kurşun kalemle bir tarih daha var. Gösteri gecesinin tarihi. Bu cumartesiyle aynı gün, aynı ay. Elli yıl arayla.', 'foto_sende'],
      [N, 'Anneannen kalkıp camlı dolabını açıyor. En arkadan eski bir gösteri programı çıkarıyor. Sararmış, kenarı yırtık. Kapanış şarkısı: Saniye ve Nermin. İkinci adın üstü kurşun kalemle çizilmiş. Kim çizmiş, sormuyorsun.', '!foto_sende'],
      [N, 'Odana dönüyorsun. Kese masanın üstünde. Fincan yuvasında. Gece boyunca iki kere uyanıp yerinde mi diye bakıyorsun. Yerinde. Şimdilik.']],
      next: 'k4' },

    k4: { set: 'bahce', bolum: 'Pazartesi · Okul bahçesi', on: ['ece', 'defne'], lines: [
      [N, 'Pazartesi. Hayır diyemeyen biri olarak okula girmek, kapısı olmayan bir evde yaşamaya benziyor. Herkes içeri girebilir.'],
      [N, 'Sınıf başkanı yanına geliyor. “Gösterinin dekorunda yardım eder misin?” Olur diyorsun. Olur. Bir kelime ki ağzından kayıp düşüyor, kimse tutmuyor.'],
      [N, 'Arka sıradaki çocuk ödevini istiyor. “Bakarım” diyorsun. Bakıyor. Kantinci son tostu sana değil, arkandakine vermeyi soruyor. “Tabii” diyorsun. Tostsuz kalıyorsun.'],
      [N, 'Nurhan Hoca koridorda seni durduruyor. “Öğle arası bana uğrar mısın? Kâğıdınla ilgili.” Uğrarım. Ağzının içinde başka bir kelime arıyorsun. Bulamıyorsun.', 'hepsini_yazdi'],
      [N, 'Kaan’la koridorda karşılaşıyorsunuz. Sana bir şey soracak gibi oluyor, sonra vazgeçiyor. Hayır diyemeyen birine soru sormamayı seçiyor. Bunu fark ediyorsun. Kalbin tuhaf bir şekilde hızlanıyor.'],
      [N, 'Ece yanında yürüyor ve sana her seferinde biraz daha tuhaf bakıyor. Sonunda kolundan tutup çınarın altına çekiyor.'],
      ['ece', 'Sende bir şey var. Bugün herkese evet diyorsun. Sen kimseye evet demezsin. Sen bana bile evet demezsin, iki kere sormam gerekir.'],
      ['ece', 'Fincan mı? Yine fincan mı? Bir şey mi kaybettin?', 'ece_biliyor'],
      ['ece', 'Hasta mısın? Biri seni tehdit mi ediyor? Kaan mı? Söyle, giderim, yüzüne söylerim.', 'ece_bilmiyor'],
      [N, 'Çınarın öbür tarafından ince bir tıkırtı geliyor. Porselenin porselene değişi. Defne bankta oturuyor, fincanını tabağına bırakmış.'],
      ['defne', 'Hayır kaybolmuş. Fincanım bana söyledi. Elli yıldır ilk defa bir şey söyledi ve söylediği şey bu oldu.'],
      [N, 'Defne ayağa kalkıp yanınıza geliyor. Kurdelesi bugün siyah. Elinde gösteri programı, kenarları kalemle doldurulmuş.'],
      [N, 'Defne’nin gözlerinin altı mor. Elindeki programın kenarına sayılar yazılmış, üstleri çizilmiş, yeniden yazılmış. Dakikalar. Saniyeler. Kimin ne kadar sahnede kalacağı.'],
      ['defne', 'Ben dolandırmayı sevmem. Doğrudan soracağım. Hayır diyemediğini bile bile soracağım. Bu ayıp, biliyorum.'],
      ['defne', 'Bu akşam provaya cezveni getirir misin? Bana. Bir fincanlığına.'],
      [N, 'Ece’nin ağzı açılıyor. Sen ağzını açıyorsun. Kelime yine o boşluğa gidiyor. Defne bekliyor. Gözleri yorgun; bu sabah uyumamış gibi.']],
      ipucu: 'Hayır diyemiyorsan başka bir kapı bul. Soruya soruyla cevap vermek de bir cevaptır; susmak da.',
      choices: [
        { t: 'Soruyla cevap ver: “Sen bana fincanını verir misin?”', to: 'k4b', set: 'defne_takas', guven: { defne: +1 } },
        { t: 'Ece’ye bak. Senin yerine o cevap versin.', to: 'k4b', set: 'ece_kalkan', guven: { ece: +1 }, toast: 'Ece öne çıktı.' },
        { t: 'Hiçbir şey söyleme. Arkanı dön ve yürü.', to: 'k4b', set: 'sustu', guven: { defne: -1 } }] },

    k4b: { set: 'bahce', on: ['ece', 'defne'], lines: [
      [N, 'Defne bir an dona kalıyor. Sonra gülüyor. Gerçekten gülüyor; ilk defa gülüşü yüzüne ulaşıyor.', 'defne_takas'],
      ['defne', 'Kelimesi kelimesine. İyisin. Hayır, vermem. Ben hayır diyebiliyorum. Sen diyemiyorsun. Ama güzel hamleydi.', 'defne_takas'],
      ['defne', 'Biliyor musun, babaannem bütün gün pencereden bakar. Yokuşun başına. Senin evinin olduğu yere. Elli yıl. Ben o pencerenin yanında büyüdüm. Bir kere de bana dönüp bakmadı.', 'defne_takas'],
      ['ece', 'Hayır. Getirmeyecek. Ben söylüyorum. Ben bu kişinin hayır kelimesiyim bugün.', 'ece_kalkan'],
      [N, 'Ece’nin sesi bir an titriyor, sonra sağlamlaşıyor. Defne kaşlarını kaldırıyor. Ece’ye ilk kez bir yarışmacıya değil, bir insana bakar gibi bakıyor.', 'ece_kalkan'],
      ['defne', 'Peki Ece. İyi. Arkadaşına sahip çık. Herkesin öyle biri yok.', 'ece_kalkan'],
      [N, 'Arkanı dönüp yürüyorsun. Ece peşinden geliyor. Arkandan Defne’nin sesi gelmiyor. Gelmemesi daha kötü.', 'sustu'],
      [N, 'Merdivenin başında dönüp bakıyorsun. Defne bankta, fincanının içine bir şey yazıyor. Parmağıyla. Telveye. Sonra fincanı kapatıyor.', 'sustu'],
      [N, 'Defne programını koltuğunun altına alıp uzaklaşıyor. Arkasından baktığında, kurdelesinin ucunun yırtık olduğunu görüyorsun. Bir parçası eksik, kesilmiş gibi.'],
      [N, 'Zil çalıyor. Ece sana dönüyor. “Öğle arası salonun kapısında” diyor. “Sonuçlar asılıyor. Elimi tut. Ama hayır deme. Zaten diyemiyorsun.” Gülümsemeye çalışıyor. Başaramıyor.']],
      next: 'k4c' },

    k4c: { set: 'bahce', bolum: 'Teneffüs · Matematik sonuçları', on: ['ece'], lines: [
      [N, 'İkinci teneffüs. Nurhan Hoca sınav kâğıtlarını sınıf sınıf dağıtıyor. Senin sınıfının kapısında duruyor, kâğıtları sayıyor, birini destenin en altına koyuyor.'],
      [N, 'Seninki en altta. Nurhan Hoca kâğıdını uzatırken bırakmıyor bir an. Yüz. Kırmızı kalemle, daire içinde. Altında küçük bir not: “Cuma günü bir sınav daha. Yalnız ikimiz.”', 'hepsini_yazdi'],
      [N, 'Yüz almak bu kadar ağır olmamalıydı. Kâğıdı katlayıp çantana koyuyorsun. Arka sıradaki çocuk “Kopya mı çektin?” diye soruyor. Hayır diyemiyorsun. “Çekmedim” diyorsun. Bu da oluyor ama inandırıcı olmuyor.', 'hepsini_yazdi'],
      [N, 'Kâğıdında altmış beş. Bildiğin yerler dolu, bilmediğin yerler bembeyaz. Nurhan Hoca boşlukların yanına küçük, kırmızı soru işaretleri koymuş. Bir tanesinin yanında: “Bunu biliyordun, neden yazmadın?”', 'durust'],
      [N, 'Biliyordun. Fincan söylemişti. Yazmadın. Neden yazmadığını Nurhan Hoca’ya anlatamazsın. Ama kâğıda bakınca içinde garip bir gurur var. Altmış beşin hepsi senin.', 'durust'],
      [N, 'Kâğıdında kırk iki. Dördüncü sorunun ilk satırı doğru. Gerisi senin. Nurhan Hoca bir şey yazmamış, yalnızca kırk ikinin altını çizmiş. Bir kere.', 'ters_cevirdi'],
      [N, 'Kâğıdında kırk. Ece’nin sesini dilediğin gece türev öğrenmeyi unuttun. Ece kâğıdına bakıp “Benim yüzümden” diyor. “Senin yüzünden değil, türev yüzünden” diyorsun. Gülüyor. Ağlamaya yakın bir gülüş.', 'dilek_ses'],
      [N, 'Kâğıdında yüz. On iki soru, on iki cevap, temiz. Nurhan Hoca kâğıdı verirken hiçbir şey demiyor, yalnızca kaşlarını kaldırıyor. Fincan dediğin her şeyi yaptı. Fazlasını değil.', 'dilek_dikkatli'],
      [N, 'Kâğıdın köşesinde, yırttığın yerin hemen yanında, Nurhan Hoca’nın kırmızı kalemle yazdığı bir not var: “Sınavda mektuplaşılmaz. Ama güzel kalp.” Yüzün yanıyor.', 'kaana_not'],
      [N, 'Kaan’ın sırası kapının yanında. Kâğıdını alıp katlamadan çantasına sokuyor. Kâğıdın üstünde not yok, yalnızca köşede çizilmiş o fincan, o kalp, o çizik.'],
      ['ece', 'Benim notum otuz sekiz. Söyleme kimseye. İzmir’deki okul öğrenmesin. Bir de, iyi ki taşınıyormuşum, diyeceğim, ama demeyeceğim.'],
      [N, 'Ece kâğıdını ikiye katlıyor, sonra dörde, sonra bir uçak yapıyor. Pencereden fırlatıyor. Uçak bahçenin üstünde bir tur atıp çınarın dalına takılıyor.'],
      [N, 'İkiniz de dala bakıyorsunuz. Kâğıt uçak rüzgârda sallanıyor, düşmüyor. Ece “Bir şey kalsın burada” diyor. Sonra zil çalıyor ve salonun önüne koşuyorsunuz.']],
      next: 'k5' },

    k5: { set: 'gazino', bolum: 'Öğle arası · Salonun kapısı', on: ['ece', 'defne'], lines: [
      [N, 'Konferans salonunun kapısında ilan panosu. Önünde bir kalabalık. Müzik öğretmeni elinde raptiyelerle geliyor, kalabalık ikiye ayrılıyor.'],
      [N, 'Listeyi asıyor. En üstte, büyük harflerle: Solo, Ece. Altında küçük bir not: “Gösterinin kapanış şarkısı.” Sunucu: Defne Aksoy.', 'dilek_ses'],
      [N, 'Defne listeye bakıyor. Yüzü bembeyaz. Ece’ye dönüyor, alçak sesle, yalnızca üçünüzün duyabileceği kadar: “O ses senin değil.” Ece bir adım geri çekiliyor.', 'dilek_ses'],
      [N, 'Listeyi asıyor. Solo, Defne Aksoy. Altında: Koro ve yedek solist, Ece. Ece’nin parmakları elinde kaskatı.', 'kaan_pesinde'],
      [N, 'Seçmede yarıda kalan nakarat. Kapıdan çıkarken arkanda bıraktığın sessizlik. Ece sana bakmıyor. Listeye bakıyor. Bir süre daha bakıyor.', 'kaan_pesinde'],
      [N, 'Listeyi asıyor. Solo, Ece. Altında, müzik öğretmeninin el yazısıyla: “Çatlağın içinden geçip devam ettiği için.” Sunucu: Defne Aksoy.', 'isaret'],
      [N, 'Listeyi asıyor. Solo, Ece. İkinci ses olarak senin adın. Altında not: “Bu bir düet seçmesi değildi. Ama oldu.” Sunucu: Defne Aksoy.', 'duet'],
      [N, 'Defne listeye bir kere bakıyor. Kurdelesinin yırtık ucunu parmağına doluyor. Sonra kimseye bir şey demeden kalabalığın arasından çıkıp gidiyor.'],
      [N, 'Kalabalık dağılırken birkaç kişi Ece’yi tebrik ediyor. Biri omzuna vuruyor, biri “Defne’yi geçtin ha” diyor. Ece her birine teşekkür ediyor ama gözü hep sende. Bir yardım ister gibi.', '!kaan_pesinde'],
      [N, 'Kalabalık dağılırken birkaç kişi Ece’nin omzuna dokunuyor, kimse bir şey söylemiyor. Yedek solist. Ece bu kelimeyi ağzında evirip çeviriyor, bir şekerin tadını anlamaya çalışır gibi.', 'kaan_pesinde'],
      [N, 'Ece seni salonun boş koridoruna çekiyor. Sırtını duvara dayıyor. Kalabalığın sesi uzaktan geliyor.'],
      ['ece', 'Cumartesi. Gösteri cumartesi. Pazar sabahı da biz gidiyoruz. İzmir. Bunu biliyorsun zaten. Tekrar söylemek istedim. Söyledikçe gerçek oluyor.', 'tasinma_acik'],
      ['ece', 'Sana bir şey söylemem lazım. Dün akşam annem kesinleştirdi. Pazar sabahı taşınıyoruz. İzmir’e. Gösteriden bir gün sonra.', '!tasinma_acik'],
      [N, 'Ece’nin gözleri kuru. Bunu çok ağlayarak, çok önceden hazırlamış. Sen hazırlanmadın. Kelimeler yine o boşluğa gidiyor.', '!tasinma_acik'],
      ['ece', 'Son gösterim bu. Bu okulda, seninle. Bir şey istiyorum senden. Fincanına söyle. Sesim titremesin. Bir kere olsun titremesin.', 'ece_biliyor'],
      ['ece', 'Keşke bir sihir olsa. Bir gece için. Sesim titremese. Bir kere olsun.', 'ece_bilmiyor'],
      [N, 'Ece’nin isteği koridorda asılı kalıyor. Fincan evde, kesede, yuvasında. Akşam pişecek kahvede hangi kelimeleri söyleyeceğini şimdi seçmen gerekiyor. Kelimesi kelimesine.']],
      ipucu: 'Fincan her kelimeyi tartar, sen tartmasan bile. Bir dilek daha bir kelime daha demek. Dilememek de bir cevap.',
      choices: [
        { t: 'Akşam fincana diyeceğin cümle: “Ece’nin sesi gösteride hiç titremesin.”', to: 'k5b', set: 'dilek_titreme' },
        { t: 'Akşam fincana diyeceğin cümle: “Ece gösteride hiç korkmasın.”', to: 'k5b', set: 'dilek_korku' },
        { t: 'Ece’ye dön: “Senin sesine büyü lazım değil.” Ve dileme.', to: 'k5b', set: 'dileksiz', guven: { ece: +1 }, toast: 'Ece sana uzun uzun baktı.' }] },

    k5b: { set: 'sokak', bolum: 'Okul çıkışı · Yokuş', on: ['ece'], lines: [
      [N, 'Okul çıkışı yokuşu birlikte iniyorsunuz. Ece her vitrinin önünde biraz duruyor. Bakkal, kırtasiye, kuaför, eczane. Sanki her birini ezberliyor.'],
      ['ece', 'İzmir’de deniz varmış. Her yerden görünüyormuş. Annem öyle diyor. Ben denizden korkarım, biliyorsun. Annem bunu unuttu galiba.'],
      [N, 'Bakkalın önünde yaşlı bakkal Ece’yi görünce kepengi yarıya indirip duruyor. Bir şey mırıldanıyor. Bir nakarat. Ece kızarıyor. Mahalle o gecenin şarkısını unutmadı.', 'pencere'],
      [N, 'Karşı apartmanın balkonundan bir kadın Ece’ye el sallıyor. “Kızım, o gece sen miydin?” diye bağırıyor. “Ben de söyledim, sesim hiç o kadar güzel olmamıştı!” Ece sana bakıyor. Sen omuz silkiyorsun. Hayır diyemiyorsun.', 'pencere'],
      [N, 'Ece yokuşun ortasında bir an duruyor ve kendi kendine mırıldanıyor. Havaya ince, altın bir nota yükseliyor. Anneannenin kapağı yerinde ama nota yine de kaçmış. Ece onu avucuyla yakalayıp cebine koyuyor.', 'anne_ayar'],
      [N, 'Ece’nin yanında yürürken bir kelimeyi hep ağzının ucunda tutuyorsun. Söylemek için değil. Unutmamak için. Hâlâ orada mı diye yokluyorsun. Orada. Şimdilik.'],
      [N, 'Ece’nin evinin önüne geliyorsunuz. Balkonda koliler üst üste. Birinin üstüne keçeli kalemle “Ece kitaplar” yazılmış. Bir başkasında “Kırılacak”.'],
      ['ece', 'Hangi koliye seni koyayım? Kırılacak mı, kitaplar mı?'],
      [N, 'Şaka yapıyor. Gülmen gerekiyor. Gülüyorsun. Ece kapıya giriyor, merdivende dönüp bakıyor.'],
      ['ece', 'Akşam gelmeyeyim mi? Gelsem mi? Sen söyle. Ama hayır deme. Ha, doğru, diyemiyorsun. O zaman geliyorum.', 'dileksiz'],
      ['ece', 'Akşam fincanla bir şey yapacaksan, bana söyleme. Sürpriz olsun. Ya da olmasın. Bilmiyorum. Kafam koli gibi.', '!dileksiz'],
      [N, 'Kapı kapanıyor. Balkondaki koliler rüzgârda hafifçe sallanıyor. Yokuşun sonunda, yeşil kapının önünde biri seni izliyor. Uzakta. Bastonlu biri.']],
      next: 'k6' },

    k6: { set: 'oda', bolum: 'Akşamüstü · Mutfak', mood: 'sihir', on: ['ece?dileksiz'], lines: [
      [N, 'Akşamüstü. Mutfak. Bakır cezve ocakta. Anneannen odasında; radyo kapalı. Ev hiç bu kadar sessiz olmamıştı.', '!dileksiz'],
      [N, 'Bütün gün o cümleyi tarttın. Sesi titremesin. Titreme ne demek? Korku mu, heyecan mı, nefes mi? Fincan hangisini anlayacak? Bilmiyorsun. Köpük kabarıyor.', 'dilek_titreme'],
      [N, 'Bütün gün o cümleyi tarttın. Hiç korkmasın. Korku kötü bir şey mi? Ece’yi kenardan geri çeken şey de korku değil mi? Bilmiyorsun. Köpük kabarıyor.', 'dilek_korku'],
      [N, 'Ocağın başında anneannenin sesi kulağında: o gün en çok söylediğin kelime. Bugün en çok ne söyledin? Olur, dedin. Tabii, dedin. Bakarım, dedin. Bir de bir ad. Bunu düşünmüyorsun. Düşünmemeyi seçiyorsun.', '!dileksiz'],
      [N, 'Fincana eğilip cümleyi söylüyorsun. Kelimesi kelimesine. Yaldızın üstünde ışık bir tur atıyor. Telve çöküyor.', '!dileksiz'],
      [N, 'Sonra telefonu alıp Ece’yi arıyorsun. Söyleyeceksin: Ece, tamam, oldu. Ağzını açıyorsun. Adı gelmiyor.', '!dileksiz'],
      [N, 'Bütün gün o adı kaç kere söyledin? Koridorda, listenin önünde, merdivende, telefonda. O gün en çok söylediğin kelime. Fincan onu aldı. Telefonun ucunda Ece “Alo? Alo?” diyor. Sen yalnızca nefes alıyorsun.', '!dileksiz'],
      [N, 'Ece mutfakta. Bakır cezveyi değil, annenin alüminyum cezvesini ocağa koyuyorsun. Sıradan kahve, sıradan fincanlar. Ece fincanını ters çeviriyor, tabağın üstünde soğumasını bekliyor.', 'dileksiz'],
      ['ece', 'Ben fal bakmayı bilmem ama bakıyorum. Burada bir yol var. Burada bir kuş. Burada, bak, boncuklu bir oğlan. Kulakları kızarmış. Çok net.', 'dileksiz'],
      ['ece', 'Burada da ben varım. Sahnede. Sesim titriyor. Ama sen ön sıradasın. Bu fal da gerçek olsun. Büyüsüz.', 'dileksiz'],
      [N, 'Gülüyorsunuz. Ece fincanı bırakıp seninkine uzanıyor; içine bakıp bir şey diyecekken susuyor. Kesedeki mineli fincanın içinden bir tıkırtı geliyor.', 'dileksiz'],
      [N, 'Kesedeki mineli fincanı çıkarıyorsun. İçi temiz olmalıydı; dün yıkadın. Ama dibinde ıslak bir telve tabakası var. Sen koymadın.'],
      [N, 'Telvenin üstünde, parmakla yazılmış gibi, harfler beliriyor. Biri yazıyor. Şu anda. Uzakta. Başka bir fincanın dibinde.'],
      [N, '“Cezve benim olacak. Gösteride herkes beni dinleyecek.”'],
      [N, 'Harfler yavaşça siliniyor, sonra bir satır daha beliriyor, daha küçük, daha titrek: “Söylersen olur. Yazarsan gider. Babaannem öyle derdi.”'],
      [N, 'Kelimesi kelimesine: fincana söylenen dilek olur, fincana yazılan ise ikizine gider. Defne bunu senden önce biliyordu. Parmağın telveye yaklaşıyor.']],
      ipucu: 'Yazarsan Defne okur. Silersen bir kapıyı kapatırsın. Başkasına gösterirsen yükü paylaşırsın.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Neden?”', to: 'k6b', set: 'defneye_yazdi', guven: { defne: +1 } },
        { t: 'Fincanı musluğun altına tut, izi sil', to: 'k6b', set: 'izi_sildi', guven: { defne: -1 } },
        { t: 'Telvenin fotoğrafını çek, Kaan’a gönder', to: 'k6b', set: 'kaana_gosterdi', guven: { kaan: +1 } }] },

    k6b: { set: 'oda', mood: 'sihir', on: [], lines: [
      [N, 'Neden, diye yazıyorsun. Harfler senin parmağının altında koyulaşıyor, sonra kayboluyor. Gitti. Bir süre hiçbir şey olmuyor.', 'defneye_yazdi'],
      [N, 'Sonra telve kıpırdıyor. Defne’nin yazısı, bu sefer yavaş, düzgün, bir ödev yazar gibi: “Çünkü bir kere birinin bana bakmasını istiyorum. Bir kere. Bütün salon.”', 'defneye_yazdi'],
      [N, 'Bir satır daha, daha da küçük: “Sen bilmezsin. Sana herkes bakar.” Sonra telve kuruyor ve harfler bir daha gelmiyor.', 'defneye_yazdi'],
      [N, 'Su telveyi alıp götürüyor. Harfler giderken bir an daha parlıyor, sonra yok. Fincan tertemiz. Ama içinde bir şey kırılmış gibi soğuk.', 'izi_sildi'],
      [N, 'Fincanı kurulayıp yuvasına koyuyorsun. Kesenin ağzını sıkıca bağlıyorsun. Kesenin içinden bir süre daha ince bir tıkırtı geliyor. Sonra o da susuyor.', 'izi_sildi'],
      [N, 'Fotoğraf gidiyor. Üç nokta beliriyor, kayboluyor, yine beliriyor. Sonunda Kaan’ın cevabı: “Bu Defne’nin el yazısı. Provada yanından ayrılmayacağım. Seninkinden de.”', 'kaana_gosterdi'],
      [N, 'Bir mesaj daha: “Bu arada. Fotoğrafın köşesinde senin yüzün de çıkmış. Fincana yansımış. Silme.” Telefonu bırakıyorsun. Yüzün yanıyor. Silmiyorsun.', 'kaana_gosterdi'],
      [N, 'Anneannen mutfak kapısında beliriyor. Kesenin bağını, fincanı, yüzünü görüyor. Bir şey sormuyor. Yalnızca kesenin ipini bir daha sıkıyor ve sana veriyor.'],
      ['anne', 'Provaya götür. Yanından ayırma. Telve sabah ezanına kadar kurumaz. Bir şey ters giderse fincanı ters çevir. Unutma.'],
      [N, 'Keseyi çantana koyuyorsun. Çanta bir anda ağırlaşıyor. İçinde bir cezve, bir fincan ve ıslak bir dilek. Okula yürürken bir kere bile çantayı omzundan indirmiyorsun.']],
      next: 'k6c' },

    k6c: { set: 'gazino', bolum: 'Kulis · Provadan önce', on: ['defne'], lines: [
      [N, 'Salona herkesten önce varıyorsun. Kulisin kapısı aralık. İçeride tek bir lamba yanıyor; aynanın etrafındaki ampullerin yarısı yanmış, yarısı sönük.'],
      [N, 'Defne aynanın önünde oturuyor. Saçını örüyor, bozuyor, yeniden örüyor. Kurdele masanın üstünde, yırtık ucu sana dönük.'],
      [N, 'Seni aynada görüyor. Dönmüyor. Örgüsünü bitiriyor. Sonra yalnızca aynadaki sana konuşuyor.'],
      ['defne', 'Biliyor musun, babaannemin evinde bir pencere var. Yokuşun başına bakar. Ben o pencerenin önünde ödev yaptım, oyun oynadım, şarkı söyledim. Babaannem hep pencereye baktı.'],
      ['defne', 'Bir kere gösteride söyledim, ilkokulda. Babaannem gelemedi tabii. Kapıdan çıkamaz. Kasete kaydettim, eve götürdüm. Dinledi. Bitince “Saniye de böyle söylerdi” dedi.'],
      [N, 'Defne kurdeleyi saçına bağlıyor. Sıkı. Çok sıkı. Parmak uçları beyazlıyor.'],
      ['defne', 'Fincan bana elli yıldır susan bir şeyin sesini getirdi. Senin doğum günün gecesi. Babaannemin pencereden baktığı evden. Ve ben onu dinlerken bir şey anladım.'],
      ['defne', 'O cezve hep sizdeydi. Hep. Dilek hep sizindi. Biz yalnızca bekleyendik.'],
      [N, 'Çantanın askısını omzunda sıkıyorsun. Defne bunu aynada görüyor. Gözleri çantaya kayıyor, sonra yeniden yüzüne.'],
      ['defne', 'Korkma. Ben hırsız değilim. Daha değil.'],
      [N, 'Kapıdan koronun sesleri geliyor. Defne kalkıyor, kulaklığını takıyor, programı alıyor. Yanından geçerken yine omzuna dokunuyor, toz silker gibi. Bu sefer eli biraz daha uzun kalıyor.'],
      [N, 'Kulis boşalıyor. Aynada yalnızca sen kalıyorsun. Ampullerin biri cızırdayıp sönüyor. Çantan omzunda, ağır. Şimdilik ağır.']],
      next: 'k7' },

    k7: { set: 'gazino', bolum: 'Genel prova · Akşam', on: ['ece', 'defne', 'kaan'], lines: [
      [N, 'Konferans salonu ışıl ışıl. Perdenin önünde merdivenler, sahnenin üstünde bir projektör, kulisin kapısında karton ay. Biri ayın kenarını sonunda boyamış, gümüş.'],
      [N, 'Defne sahnenin önünde, elinde program, başında kulaklık. Herkese bir yer, herkese bir saniye. Senin önünden geçerken çantana bakıyor. Bir saniye fazla.'],
      [N, 'Kaan ışık kabininin camının arkasında. Seni görünce elini kaldırıyor. Sonra bileğindeki boncuğu gösteriyor. Yerinde.'],
      [N, 'Prova sırası. Önce koro. Sonra bir şiir okuyan çocuk, sözlerini kolunun içine yazmış. Sonra iki kişilik bir skeç; biri repliğini unutuyor, öteki onun yerine de söylüyor. Defne her birinin süresini kronometreyle tutuyor.'],
      [N, 'Sonra kapanış şarkısı.'],
      [N, 'Ece sahneye çıkıyor. Müzik başlıyor. Ece ağzını açıyor ve şarkı çıkıyor. Kusursuz. Dümdüz. Titreşimsiz. Bir metro anonsu gibi. Bir bilgisayarın okuduğu bir şiir gibi.', 'dilek_titreme'],
      [N, 'Hiç titremiyor. Kelimesi kelimesine. Ne korku, ne heyecan, ne de o güzel dalgalanma, sesin bir notanın etrafında kıvrılıp durduğu yer. Müzik öğretmeni kulaklarını tıkıyor. Ece’nin yüzü korkudan beyaz, sesi dümdüz.', 'dilek_titreme'],
      [N, 'Ece sahneye çıkmıyor. Sahnenin üstündeki ışık merdivenine tırmanıyor. En tepede, projektörün yanında, bir ayağı boşlukta, şarkının ilk kıtasını söylüyor.', 'dilek_korku'],
      [N, 'Sonra aşağı iniyor ve müzik öğretmenine kravatının çok çirkin olduğunu söylüyor. Sonra Defne’ye dönüp “Senden korkmuyorum, hiç korkmadım” diyor. Sonra sahnenin kenarından boşluğa doğru bir adım atıyor. Kelimesi kelimesine. Hiç korkmuyor.', 'dilek_korku'],
      [N, 'Ece sahneye çıkıyor. Elleri titriyor. Mikrofon titriyor. İlk notada sesi titriyor. İkinci notada sana bakıyor. Üçüncü notada sesi hâlâ titriyor ama artık umursamıyor.', 'dileksiz'],
      [N, 'Defne sahnenin kenarında kıpırdamadan izliyor. Bir an Ece’ye bakıyor, bir an çantana. Kulaklığından bir şey söylüyor. Işıklar yarım saniye için sönüp yanıyor.'],
      [N, 'Salonun arka kapısı açılıyor, kapanıyor. Biri girdi mi, çıktı mı, göremiyorsun. Işık kabininde Kaan bir şey arıyor; sürgülerin arasında elleri telaşlı.'],
      [N, 'Çantan sandalyenin üstünde, yanında. Her şey bir anda oluyor ve hepsi aynı anda senden bir şey istiyor.']],
      ipucu: 'Telve hâlâ ıslak. Fincanı ters çevirirsen dilek gider ama bedel kalır. Nereye koşarsan çantan orada kalır.',
      choices: [
        { t: 'Çantayı kap, kulise koş, fincanı ters çevir', to: 'k7b', if: '!dileksiz', set: 'geri_aldi', guven: { ece: +1 } },
        { t: 'Çantayı sandalyede bırak, sahneye çık, Ece’nin yanında dur', to: 'k7b', set: 'birakti', guven: { ece: +1 } },
        { t: 'Kaan’ın yanına, ışık kabinine koş', to: 'k7b', set: 'kabin', guven: { kaan: +1 } }] },

    k7b: { set: 'gazino', on: ['ece', 'kaan?kabin'], lines: [
      [N, 'Kulisin karanlığında keseyi açıyorsun. Fincanın telvesi hâlâ ıslak. Ters çeviriyorsun. Sahneden bir ses: Ece’nin sesi, kendi sesi, titreyerek ve gerçek olarak geri geliyor.', 'geri_aldi'],
      [N, 'Fincanı tabağın üstünde ters bırakıp sahneye koşuyorsun. Çantan kulisin sandalyesinde, ağzı açık kalıyor. Arkana bakmıyorsun.', 'geri_aldi'],
      [N, 'Ece’nin adını söylemeye çalışıyorsun, yine olmuyor. Dilek gitti. Bedel kaldı. Anneannen söylemişti. Fincan aldığını geri vermez.', 'geri_aldi'],
      [N, 'Sahneye çıkıp Ece’nin yanında duruyorsun. Bir şey yapmıyorsun. Sadece duruyorsun. Ece’nin omzu omzuna değiyor.', 'birakti'],
      [N, 'Ece’nin dümdüz sesi senin yanında ilk kez bir yerde kırılıyor. Minicik. Bir saç teli kadar. Ama kırılıyor. Fincanın da bilmediği bir yer var.', 'dilek_titreme'],
      [N, 'Ece’yi sahnenin kenarından geri çekiyorsun. Kolunu sıkıca tutuyorsun. Ece gülüyor. Korkusuzluğu senin elinin ağırlığında bir an duraklıyor.', 'dilek_korku'],
      [N, 'Ece’nin titreyen elini tutuyorsun. Şarkının sonuna kadar bırakmıyorsun. Bitirdiğinde yerinde sallanıyor ama ayakta. Salonun arkasından biri ıslık çalıyor.', 'dileksiz'],
      [N, 'Kabinin merdivenini ikişer ikişer çıkıyorsun. Kaan seni görünce kapıyı açıyor. İçeride düğmeler, sürgüler, küçük kırmızı ışıklar. Kaan bir sürgüyü yukarı itiyor; sahne altın rengine boyanıyor.', 'kabin'],
      ['kaan', 'Buradan her şey görünüyor. Herkesin nereye baktığı. Bak, Defne kimseye bakmıyor. Bir tek senin sandalyene.', 'kabin'],
      [N, 'Kaan’ın omzuyla omzun arasında bir parmak boşluk. Işık sürgüsünü birlikte tutuyorsunuz. Parmakları seninkilerin üstünde. Sahne bir an kararıyor, sonra daha parlak yanıyor.', 'kabin'],
      [N, 'Arkadaki sandalyelerden biri gıcırdıyor. Dönüp bakıyorsun. Boş. Yalnızca bir koltuğun altında bir şey parlıyor; bordo bir kurdele parçası mı, bir ışık yansıması mı, buradan anlaşılmıyor.'],
      [N, 'Prova bitiyor. Alkış, sandalye gıcırtısı, birinin düşürdüğü bir kalem. Defne kulaklığını çıkarıp herkese teşekkür ediyor. Sesi her zamankinden yumuşak.'],
      [N, 'Çantanı alıyorsun. Omzuna atıyorsun. Hafif. Fark etmiyorsun.'],
      ['kaan', 'Hadi. Yeşil kapı. Babaannem uyanık. Hep uyanık zaten.']],
      next: 'k8' },

    k8: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Yokuşun sonu. Yeşil kapının boyası kat kat kalkmış; altından mavi, onun altından kırmızı çıkıyor. Bahçede bir limon ağacı, bir hasır sandalye, bir lamba.'],
      [N, 'Kapının arkasında, bahçenin içinde, bastonuna yaslanmış yaşlı bir kadın duruyor. Kapıya bir adım mesafede. Elli yıldır o adımı atamamış bir kadın.'],
      ['nermin', 'Saniye’nin torunu. Aynı burun. Aynı inat. Gel, kapıya kadar gel. Ben gelemem, sen bilirsin.'],
      [N, 'Bahçe kapısının eşiğinde bir çizgi var. Toprakta, kireçle çekilmiş gibi beyaz. Kimse çekmemiş. Elli yılda kendi kendine oluşmuş, Nermin Hanım’ın her sabah durduğu yerde.'],
      [N, 'Kapıya yaklaşıyorsun. Nermin Hanım’ın elleri bastonunun üstünde. Bileğinde, Kaan’ınkinin aynısı, kahverengi bir ipe dizilmiş mavi bir boncuk.'],
      ['nermin', 'Kaan’a ben verdim o boncuğu. Gittiği yerde bana bir şey getirsin diye. Hep bir şey getirir. Bu sefer seni getirdi.'],
      ['nermin', 'Ben sizin cezveyi istemiyorum. Kaan yanlış anlattıysa onun suçu değil. Ben sadece bir kere yokuşun başına kadar yürümek istiyorum. Saniye’nin penceresinin altına.'],
      [N, 'Bahçenin hasır sandalyesinin üstünde yarım kalmış bir örgü duruyor. Mavi. Bir kolu bitmiş, öteki başlanmamış. Elli yıldır böyle mi, diye düşünüyorsun. Sonra kendine gülüyorsun.'],
      [N, 'Kaan senin yanında, kapının dışında. Ellerini ceplerine sokmuş. Babaannesine bakarken yüzü hiç görmediğin kadar genç.'],
      [N, 'Sabah sözünü tutmuşsun. Önce babaanneni göreyim demiştin. İşte. Nermin Hanım bunu biliyor gibi başını eğiyor.', 'nermin_sozu'],
      [N, 'Mutfaktaki alüminyum cezve aklına geliyor. Kaan’a yarın getiririm demiştin. Nermin Hanım’ın yüzüne bakıyorsun ve o cezveyi aklından silip atmak istiyorsun.', 'sahte_cezve'],
      ['nermin', 'Biliyor musun, ben o gösteride söyleyecektim. Saniye’yle birlikte. Saniye birinci ses, ben ikinci. Gösteriden sonra trene binecektim. Bavulum kuliste hazırdı.'],
      ['nermin', 'Gösteri sabahı bavulun kilidi bozuldu. Öğlen trenin bileti kayboldu. Akşam babamın arabası yolda kaldı. Gece de anladım. Saniye bana bir şey yaptı.'],
      [N, 'Nermin Hanım limon ağacının yaprağını koparıp parmaklarının arasında eziyor. Koku yayılıyor. Sesinde öfke yok. Bir hava durumu anlatır gibi.'],
      ['nermin', 'Saniye bana kızgın sanıyor. Değilim. Elli yıl çok uzun bir süre kızgın kalmak için. Ben sadece yoruldum.'],
      ['nermin', 'Bir de şunu söyle ona. O gece fincanı ona fırlattığımda, kendime dönsün diye fırlatmadım. Ona ulaşsın diye fırlattım. Fincan beni anlamadı. Kelimesi kelimesine anladı.'],
      [N, 'Nermin Hanım bir şarkı mırıldanmaya başlıyor. Anneannenin radyosundaki nakarat. Yüksek yere geliyor ve tam orada susuyor. Ece’nin çatladığı yerde.']],
      ipucu: 'Bir söz verirsen yarın onu tutman gerekir. Bir buluşma önerirsen iki yaşlı kadını aynı kapıya getirirsin. Kaan’ı sorgularsan cevap alırsın ama bir şey kaybedebilirsin.',
      choices: [
        { t: 'Söz ver: “Sizi bu bahçeden çıkaracağım.”', to: 'k8b', set: 'nermine_soz', guven: { kaan: +1 } },
        { t: 'Öner: “Önce anneannemle yüz yüze konuşmalısınız.”', to: 'k8b', set: 'bulusma_fikri', guven: { anne: +1 } },
        { t: 'Kaan’a dön: “Bütün bunlar için mi bana yaklaştın?”', to: 'k8b', set: 'kaan_sorgu', guven: { kaan: -1 } }] },

    k8b: { set: 'sokak', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Nermin Hanım’ın gözleri parlıyor. “Söz büyük kelime” diyor. “Saniye de bana bir söz vermişti. Gösteride yanımda olacağına. Sonra fincana bir dilek söyledi.”', 'nermine_soz'],
      [N, 'Kaan sana dönüyor. Bir şey söylemiyor. Ama elini kapının demirine, senin elinin yanına koyuyor. İki el, bir kapı.', 'nermine_soz'],
      ['nermin', 'Yüz yüze. Saniye’yle. Elli yıl. Belki. Belki gelir. O gösteri salonuna bir kere daha girersem, belki gelir.', 'bulusma_fikri'],
      [N, 'Nermin Hanım bunu söylerken bastonunu bırakıp iki eliyle kapının demirini tutuyor. Kaan şaşkın. “Hiç bırakmazdı o bastonu” diye fısıldıyor.', 'bulusma_fikri'],
      ['kaan', 'Evet. Başta evet. Cezve için geldim. Sana söylemiştim.', 'kaan_sorgu'],
      ['kaan', 'Ama şu an burada olmamın cezveyle hiçbir ilgisi yok. Bunu sana ispat edemem. Kelimesi kelimesine ispat edemem.', 'kaan_sorgu'],
      [N, 'Nermin Hanım torununa bakıyor. Sonra sana. Bir şey söylemiyor ama dudaklarının kenarında bir gülümseme var. Yaşlı bir kadın gençlerin kavgasını çok görmüştür.', 'kaan_sorgu'],
      [N, 'Nermin Hanım bahçenin lambasını söndürmeden önce sana son bir kez bakıyor. “Saniye hâlâ zeytin çekirdeklerini dokuz dokuz mu diziyor?” diye soruyor. Başını sallıyorsun. Gülüyor. “Dokuz yaşında tanıştık” diyor. “Bunu hiç söylemedi değil mi? Söylemez.”'],
      [N, 'Kaan kapının kanadını yavaşça kapatıyor. Aranızda yeşil boyalı demir çubuklar. Elini uzatıp boncuğunun ipini düzeltiyor. “Yarın” diyor. Sadece bu.'],
      [N, 'Eve dönüyorsun. Yalnız. Kaan kapıda kaldı; babaannesini içeri sokacak. Yokuş aşağı inerken çantan omzunda. Hafif.'],
      [N, 'Çok hafif.']],
      next: 'k9' },

    k9: { set: 'oda', bolum: 'Gece yarısı · Oda', mood: 'gergin', on: [], lines: [
      [N, 'Eve girdiğinde mutfakta annen bulaşık yıkıyor. “Prova nasıldı?” diye soruyor. “İyiydi” diyorsun. “Yemek ister misin?” Olur diyorsun. Aç değilsin. Bir tabak makarna önüne geliyor. Çatalını tabağın içinde gezdirip odana kaçıyorsun.'],
      [N, 'Odanda çantayı masanın üstüne boşaltıyorsun. Defterler. Kalem kutusu. Prova programı. Bir nane şekeri kâğıdı. Kese yok.'],
      [N, 'Bir daha bakıyorsun. Çantanın her gözünü. Masanın altını. Yatağın altını. Merdiveni. Kapının önünü. Kese yok. Cezve yok. Fincan yok.'],
      [N, 'Kulisin sandalyesi. Ağzı açık çanta. Arkana bakmadan koşman.', 'geri_aldi'],
      [N, 'Salonun sandalyesi. Sahneye çıkarken arkanda bıraktığın çanta. Ece’nin yanında geçen bir şarkılık süre.', 'birakti'],
      [N, 'Kabinin merdiveni. Aşağıda, salonun sandalyesinde bıraktığın çanta. Işıklar yarım saniye sönüp yandığında aşağıda kim vardı?', 'kabin'],
      [N, 'Defne’nin kulaklığından söylediği bir şey. Işıkların yarım saniye sönmesi. Kurdelesinin kesik ucu. Yumuşak sesle teşekkür etmesi. Hepsi bir anda yerine oturuyor.'],
      [N, 'Ece’ye yazacaksın. Adını yazabilir misin? Ekrana parmağınla E harfini yazıyorsun, sonra c, sonra e. Yazılıyor. Söylenmiyor ama yazılıyor. Yazarsan gider.', '!dileksiz'],
      [N, 'Telefonda iki mesaj, ikisi de Defne’den, ikisi de bir saat önce. Hiçbirini açmamışsın. Ekran parmağının altında soğuk.'],
      [N, 'Kapının önüne çıkıp sokağa bakıyorsun. Yokuş boş. Lambaların biri yanıyor, biri sönük. Yokuşun sonunda Defne’nin evinin olduğu sokağın ağzında, ikinci kattaki bir pencerede ışık var. Perdenin arkasında bir gölge eğilmiş. Bir masanın üstüne.'],
      [N, 'Anneannenin kapısının altından ışık sızıyor. Radyo yine açık. Nakarat. Saatin tıkırtısı.']],
      ipucu: 'Cezve gitti. Kime ilk koşarsan, yarın en zor anda yanında o olacak.',
      choices: [
        { t: 'Anneannenin kapısını çal, her şeyi anlat', to: 'k10', set: 'anneye_anlatti', guven: { anne: +1 } },
        { t: 'Kaan’a yaz: “Cezve gitti. Defne.”', to: 'k10', set: 'kaana_yazdi', guven: { kaan: +1 } },
        { t: 'Ece’ye yaz: “Bir şey oldu. Sana her şeyi anlatmam lazım.”', to: 'k10', set: 'eceye_yazdi', guven: { ece: +1 } }] },

    k10: { set: 'oda', mood: 'gergin', on: ['anne?anneye_anlatti'], son: true, lines: [
      [N, 'Anneannen kapıyı açıyor. Yüzüne bakınca ne olduğunu anlıyor. Sormuyor. Elini kapının kasasına koyup ağır ağır oturuyor, eşiğe.', 'anneye_anlatti'],
      ['anne', 'Bir cezvenin iki fincanı, iki fincanın bir cezvesi var kuzum. Hepsi şimdi aynı elde. Ben bunu elli yıldır görmemiştim.', 'anneye_anlatti'],
      [N, 'Kaan’ın cevabı bir saniyede geliyor: “Geliyorum.” Sonra: “Hayır, gelmiyorum, Defne’nin evine gidiyorum.” Sonra: “Hayır. Babaannem kapıyı kilitlemiş. Kendi üstüne. Neden?”', 'kaana_yazdi'],
      [N, 'Ece yazıyor, siliyor, yazıyor. Sonunda tek kelime geliyor: “Geliyorum.” On dakika sonra zil çalıyor. İki kısa, bir uzun.', 'eceye_yazdi'],
      [N, 'Defne’nin mesajlarını açıyorsun. İlki bir fotoğraf. Bir masanın üstünde bakır bir cezve. Yanında iki mineli fincan. Biri onun. Biri senin.'],
      [N, 'İkincisi bir ses kaydı. Defne’nin sesi, fısıltı gibi, bir fincanın üstüne eğilmiş: “Yarın gösteride herkes yalnızca beni dinlesin.”'],
      [N, 'Telefon bir kere daha titriyor. Yeni bir mesaj, şimdi, gün ağarırken. Defne’den. Tek satır, tuhaf bir cümle, bir kelimesi eksik gibi.'],
      [N, '“Yarın salonda görüşürüz. Bu kişi özür dilemez.”'],
      [N, 'Bu kişi. Defne kendinden bahsediyor ama o kelimeyi kullanmıyor. Kullanamıyor mu? Telve kurudu demek. Ve fincan Defne’den de bir şey aldı.'],
      [N, 'Ece mutfak masasına oturmuş, ellerini çay bardağına sarmış. Sana bakıyor. “Defne mi aldı?” Başını sallıyorsun. “O zaman yarın ona hayır diyeceğiz. Ben diyeceğim. Sen de bir yolunu bulursun.”', 'eceye_yazdi'],
      [N, 'Anneannen radyoyu kapatıyor. Elli yıldır ilk kez, nakaratın ortasında. Saatin tıkırtısı odayı dolduruyor.', 'anneye_anlatti'],
      [N, 'Pencerenin dışında gökyüzü ağarmaya başlıyor. Bir yerlerde bir telve kuruyor. Kelimesi kelimesine. Herkes. Yalnızca. Onu.'],
      [N, 'Bir cezve, iki fincan, bir yokuş. Elli yıl önce bir kız bir fincana “hiç” dedi. Bu gece bir başka kız “yalnızca” dedi. Kelimeler küçük. Fincan küçük şeyleri sevmez. Her şeyi büyütür.'],
      [N, 'Ve sen, hayır diyemeyen biri olarak, ona hayır demenin bir yolunu bulmak zorundasın. Gösteriye on dört saat var.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Okul Gösterisi. Salondaki herkes yalnızca bir kişiyi dinleyecek. Ve iki eski arkadaş elli yıl sonra aynı sahnenin önünde.' }
  }
};
