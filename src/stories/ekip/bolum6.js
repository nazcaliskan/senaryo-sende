import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Çınaraltı Nöbeti · Bölüm 6: "Altı Yıllık Küslük"
// Yapı: karakol (sabah; Zeynep'in imzasız istifası, ağabeyi Kerem'in hikâyesi; Leyla'nın telefonu) -> Beşinci Noterlik, Karaköy
//   (Noter Cengiz, lavanta kokan zarflar) -> Karaköy ara sokakları (kovalamaca; noterin çantasındaki gerçek zümrüt ya da Kerem'in
//   arabası) -> Kıyı Lokantası (Ilgaz'la sevgili rolü; karşı masada Behram, müdür, Kerem) -> lokantanın önü (Leyla'nın telefonu).
// Bitiş (`son: true`): Leyla ağlayarak arar: Aksoy Ekspertiz'in bürosu yanıyor. Karşı kıyıda duman.
//
// MEKÂNLAR: resmi_daire (karakol), avukat_burosu (noterlik), sokak (sahil yolu, Karaköy'ün ara sokakları ve Çınaraltı'nda eczanenin önü),
//   kafe (Kıyı Lokantası olarak).
// YENİ KARAKTERLER (kadro.js): cengiz (Noter Cengiz Aydemir), behram (Behram Tuna). kerem, mudur, leyla, selin önceden.
// Kanon: Zeynep ile Kerem Kaya, Komiser Necati Kaya'nın çocukları. Annelerinin tedavi borcunu Behram Tuna kapattı; Kerem altı yıl
//   önce onun avukatı oldu. Zeynep "Ya o, ya ben" dedi; anne iki yıl önce öldü, cenazede konuşmadılar.
// Gizli ipuçları: noterin zarfları lavanta kokar (isteğe bağlı delil); noter "Hanımefendi'nin sesini bir kez telefonda duydum,
//   kibar, eski İstanbul ağzı" der; Behram "Hanımefendi yeni birini bulur" der (kırmızı ringa: müdür "payımı unutmayın" der).
//
// Önceki bölümlerden okunan bayraklar: zeynep_sor / cemil_sor / zeynep_sakla, kagit_yanyana, noter_sor, leyla_ortak, leyla_zeynep,
//   tekneci_dinle, tekneci_rozet, ilgaz_sir, ilgaz_saka, ilgaz_marti, selin_guven, selin_sert, selin_bekle, mudur_foto,
//   melahat_sigorta, cemil_yardim, tarik_husnu.
// Bu bölümün bayrakları:
//   zeynep_guven / zeynep_test          Zeynep'in ağabeyi hikâyesine nasıl cevap verildi
//   leyla_bilgi / leyla_yalan           Leyla'ya noterden söz edildi mi
//   noter_baski / noter_musteri         notere nasıl girildi
//   zarf_kokla / zarf_harf              zarflarda neye bakıldı
//   noter_yakaladi / noter_takip        kovalamaca
//   ilgaz_davet / ilgaz_gorev           eczanede Ilgaz nasıl çağrıldı
//   ilgaz_cift / ilgaz_bar              lokantada sevgili rolü
//   kerem_konus / behram_kayit          lokantada ne yapıldı
//   ilgaz_selin_acik / ilgaz_selin_kac  "Selin kim?"
// Deliller: lavanta, egri_s (5. bölümde alınmadıysa burada da alınabilir).

export const cast = { cengiz: kadro.cengiz, behram: kadro.behram, kerem: kadro.kerem, mudur: kadro.mudur, leyla: kadro.leyla, selin: kadro.selin };

export const bolum6 = { set: 'resmi_daire', start: 'g1', nodes: {

  g1: { set: 'resmi_daire', bolum: 'Bölüm 6 · Altı Yıllık Küslük', on: ['zeynep', 'cemil'], lines: [
    [N, 'Zeynep’in masasında imzasız bir istifa dilekçesi duruyor; kalemi yanında, kapağı açık. Bir imza kadar uzakta bir son.'],
    [N, 'Saat yedi buçuk ve karakol henüz uyanmamış. Koridorda bir temizlikçi kovasını sürüklüyor, çay ocağında ilk demlik fokurduyor, numaratör her zamanki gibi sıfırda; en azından ona güvenebilirsin.'],
    [N, 'Zeynep’in odası koridorun sonunda, penceresi avluya bakan küçük bir oda: masada dosya yığınları, bir saksı kaktüs ve ters çevrilmiş bir çerçeve. Zeynep dün geceki kıyafetleriyle pencerenin önünde ayakta duruyor; hiç eve gitmemiş.'],
    [N, 'Dün gece arabada sana “anlatacağım” demişti. Bu sabah seni kapıda karşılıyor, kapıyı arkandan kapatıyor ve dilekçeyi gösteriyor.', 'zeynep_sor'],
    [N, 'Dün gece Cemil Amir’e fotoğrafı göndermiştin. Bu sabah Zeynep seni odasına çağırdığında Cemil Amir’in kapının önünde nöbet tutar gibi durduğunu görüyorsun.', 'cemil_sor'],
    [N, 'Dün gece fotoğrafı kimseye göstermedin. Bu sabah Zeynep seni odasına çağırıyor ve ilk cümlesi seni yerinden oynatıyor.', 'zeynep_sakla'],
    ['zeynep', 'Selin Doğan dün gece sana bir fotoğraf yollamış. Bana da yolladı, bir saat sonra. Altına da yazmış: “Çaylak sizi korudu mu, bilmiyorum.”', 'zeynep_sakla'],
    ['zeynep', 'Korudun mu? Yoksa izledin mi?', 'zeynep_sakla'],
    [N, 'Zeynep çerçeveyi düzeltiyor: siyah beyaz bir fotoğraf. Üniformalı, geniş omuzlu, gür bıyıklı bir adam ve iki yanında iki çocuk; biri kaşlarını çatmış bir oğlan, biri saçları örgülü bir kız.'],
    ['zeynep', 'Babam. Komiser Necati Kaya. Otuz yıl bu şehirde polislik yaptı. Kalbi bir sabah nöbette durdu. Ben akademinin ikinci yılındaydım. Kerem hukukun üçüncü yılında.'],
    ['zeynep', 'Annem hastalandı. Uzun, pahalı bir hastalık. Babamın emekli maaşı, benim maaşım, Kerem’in stajyer parası. Yetmedi.'],
    ['zeynep', 'Bir gün borçların hepsi kapandı. Bir gecede. Kerem “bir iş buldum” dedi. Tuna Yapı. Behram Tuna annemin bütün hastane borcunu ödemiş.'],
    ['zeynep', 'Altı yıl önce öğrendim ki Kerem’in ilk işi, Fenerkapı’da on iki ailenin evden çıkarılmasıydı. Kâğıtlarını o hazırlamış.'],
    ['zeynep', '“Ya o, ya ben” dedim. Kerem bana annemin ilaç faturalarını gösterdi. Ben de kapıyı çarptım.'],
    [N, 'Zeynep kalemin kapağını dişlerinin arasına alıyor, sonra çıkarıp kapatıyor ve kalemi masaya bırakıyor.'],
    [N, 'Zeynep pencereden avluya bakıyor; avluda kurumuş sardunyaların yanında nöbetçi memur sigara içip dumanı saksılara üflüyor. Sardunyaların neden kuruduğu da böylece aydınlanmış oluyor.'],
    ['zeynep', 'Kerem o gece bana bir şey söyledi. “Sen babamın kızısın, ben annemin oğluyum” dedi. Altı yıl bu cümleyi düşündüm. Hâlâ ne demek istediğini bilmiyorum.'],
    ['zeynep', 'Belki biliyorum. Babam ilkeli bir adamdı. İlkeleri annemin ilaçlarını ödemedi.'],
    ['zeynep', 'Annem iki yıl önce öldü. Cenazede yan yana durduk. Tek kelime etmedik. Dün gece altı yıl sonra ilk kez bana yazdı.'],
    ['zeynep', '“Kimin için çalıştığımı bilmiyorsun.” Bilmiyorum. Bildiğimi sanıyordum. Behram sanıyordum.'],
    ['zeynep', 'Bu dilekçe dün gece yazıldı. Ağabeyi ağın içinde olan bir komiser bu dosyaya bakmamalı. Müdür bunu duyarsa dosyayı elimden alır; almasın diye ben veriyorum.'],
    ['zeynep', 'Ama sen bana bak ve söyle. Bu dosyada kalayım mı, kalmayayım mı? Sen söylersen, inanırım.'],
    [N, 'Zeynep sana bakıyor. Bu sefer süzmüyor, ölçmüyor, tartmıyor; yalnızca bakıyor, ilk geceki çaylaktan daha genç bir yüzle, cevap bekleyerek.'],
    [N, 'Masanın üstündeki kahve bardağı soğumuş, üstünde ince bir zar var; masaya basılmış beş, altı, yedi halka, onu bir gece boyunca kaç kez eline alıp bıraktığını gösteriyor. Kapının camından Cemil Amir’in şapkasının gölgesi görünüyor; bastonun ucu pervaza bir kez vuruyor. Bekliyor.']],
    ipucu: 'İnanmak bir kapıyı açar, sınamak bir pencereyi. Zeynep ikisini de kabul edecek; ama hangisini seçtiğini unutmayacak.',
    choices: [
      { t: 'Dilekçeyi al, ikiye yırt: “Size inanıyorum komiserim. Kalın.”', to: 'g1b', set: 'zeynep_guven', guven: { zeynep: +2 } },
      { t: '“Kalın. Ama Kerem’le bir görüşme ayarlayın; ben de orada olayım.”', to: 'g1b', set: 'zeynep_test', guven: { cemil: +1 } }] },

  g1b: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Kâğıt yırtılırken sesi odada beklenenden yüksek çıkıyor; iki parça, sonra dört. Zeynep onları elinden almıyor, çöp kutusuna atmana izin veriyor. Bir süre hiçbir şey söylemiyor; sonra kaktüsün saksısını bir parmak sağa itiyor, bir şeyi düzeltmek için, herhangi bir şeyi.', 'zeynep_guven'],
    ['zeynep', 'Babam da böyle yapardı. Benim yazdığım kâğıtları yırtardı. “Daha iyisini yaz” derdi. Teşekkür ederim.', 'zeynep_guven'],
    [N, 'Zeynep başını sallayıp dilekçeyi katlıyor ve çekmecesine koyuyor; ne yırtıyor ne imzalıyor.', 'zeynep_test'],
    ['zeynep', 'Haklısın. Sevdiğin birine yavaş bakarsın, dedim sana. Bana da yavaş bak. Görüşmeyi ayarlarım. Bu hafta.', 'zeynep_test'],
    ['zeynep', 'Bir şeyi bil ama: Ağabeyim yalan söylerken kaşlarının arasındaki çizgi kaybolur. Doğruyu söylerken derinleşir. Bunu ondan başka bir tek ben bilirim. Şimdi sen de.', 'zeynep_test'],
    [N, 'Kapı açılıyor ve Cemil Amir Nuri Amca’nın yün kılıflı bastonuyla içeri giriyor; elinde üç ince belli bardak ve bir dosya var.'],
    ['cemil', 'Sabah sabah aile meselesi. Ben bunları çok gördüm. Çay iyi gelir. Dosya da.'],
    ['cemil', 'Noter Cengiz Aydemir. Savcılıktan çıkardım. On iki yıl önce bir disiplin soruşturması, kapatılmış. Oğlu üç kumarhane borcundan icralık. Geçen ay borçların hepsi kapanmış.'],
    ['cemil', 'Bir gecede. Tanıdık bir hikâye, değil mi komiserim?'],
    [N, 'Zeynep’in yüzü bir an sertleşiyor, sonra yumuşuyor; Cemil Amir’in bunu bilerek, onu kızdırarak kendine getirmek için söylediğini anlıyorsun. Bir gecede kapanan borçlar: Zeynep’in annesininki, noterin oğlununki, Saffet’in senetleri. Birinin cebi çok derin ve o cep borç kapatarak insan topluyor.'],
    [N, 'Şükran Hanım’ın masasındaki yedi kâğıdı ve tökezleyen ş harfini yeniden anlatıyorsun. Zeynep fotoğrafı büyütüp kendi defterine yukarıda, kayık bir ş çiziyor.', 'kagit_yanyana'],
    [N, 'Şükran Hanım’ın verdiği adres cebinde: Karaköy, eski bir han, ikinci kat, pirinç tabela.', 'noter_sor'],
    ['zeynep', 'Bugün notere gidiyorsun. Resmî değil. Bir vatandaş olarak. Bir kâğıt onaylatmak isteyen bir vatandaş.'],
    [N, 'Telefonun çalıyor ve ekranda bir isim beliriyor: Leyla Aksoy. Zeynep önce ekrana, sonra sana bakıyor ama bir şey demiyor. Açıyorsun; Leyla’nın sesi sabahın bu erken saatine rağmen dinç, sıcak ve bir şeyden emin.'],
    ['leyla', 'Günaydın çaylak. Sarıyer’e gitmişsin. Melahat Hanım’a. Bütün sigorta camiası duydu, Selin Doğan’ın annesiymiş. Gazeteci kızla da tanışmışsın.'],
    ['leyla', 'Ortağına bir şey anlatmayacak mısın? Ben de sana bir şey anlatacağım: Sermet’in son iki ayda kimlerle görüştüğünü buldum. Bir isim var listede, ilgini çeker.', 'leyla_ortak'],
    ['leyla', 'Komiserine de söyledim, merak etme. Usulcü çaylak. Ama sen de bana bir şey söyle; ne buldun Sarıyer’de? Yaşlı bir kadının dolabında ne olabilir ki?', 'leyla_zeynep'],
    [N, 'Zeynep defterini açıp bir sayfaya yeşil kalemle tek kelime yazıyor ve sana çeviriyor: Dolap? Bir yaşlı kadının dolabı. Leyla dolabı nereden biliyor? Melahat Teyze kâğıtlarını dolabın kapağına iğneliyordu; belki Selin söylemiştir, belki bir başkası.'],
    [N, 'Melahat Teyze’nin dolabındaki ekspertiz raporunu düşünüyorsun; kaşede Eksper L. Aksoy yazıyordu. Telefonu tutan elin bir an terliyor.', 'melahat_sigorta'],
    ['leyla', 'Hadi çaylak. Bugün ne yapıyorsun? Belki yolumuz kesişir.']],
    ipucu: 'Bir ortak her şeyi bilmek ister. Ona bir şey söylersen yarım saat sonra bir yerde bir çekmece kapanır; söylemezsen bir ortak kaybedersin.',
    choices: [
      { t: '“Bugün Karaköy’e, bir notere gidiyorum. Cengiz Aydemir. Tanır mısınız?”', to: 'g2', set: 'leyla_bilgi', guven: { zeynep: -1 } },
      { t: '“Sarıyer’de bir şey yoktu. Yaşlı bir kadın, bir fincan çay. Bugün masa başıyım.”', to: 'g2', set: 'leyla_yalan', guven: { zeynep: +1 } }] },

  g2: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Telefonun öbür ucunda bir saniyelik sessizlik, sonra Leyla’nın gülüşü.', 'leyla_bilgi'],
    ['leyla', 'Cengiz mi? Herkes tanır. Bir zamanlar çok titiz bir adamdı. Dikkatli ol, oğlu kumarbaz, kendisi korkak. Korkaklar ısırır.', 'leyla_bilgi'],
    ['leyla', 'Öğleden sonra ararım seni. Bulduklarını konuşuruz.', 'leyla_bilgi'],
    [N, 'Telefon kapanıyor. Zeynep sana bakıyor; kaşlarını kaldırmıyor, yalnızca yeşil kalemle kendi defterine bir şey not ediyor.', 'leyla_bilgi'],
    ['leyla', 'Masa başı mı? Sen mi? Peki çaylak. İnandım. Öğleden sonra ararım.', 'leyla_yalan'],
    [N, 'Telefon kapanıyor. Leyla’nın sesi “inandım” derken bir notadan bile inmemişti. Zeynep sana bakıyor. “Yalan söylemeyi biliyorsun” diyor. “İyi. Az kullan.”', 'leyla_yalan'],
    [N, 'Zeynep defterine bir çizgi daha çekiyor. Sonra kalemi bırakıp bir saniye, belki iki, ellerini yüzüne kapatıyor; elleri indiğinde yüzü yeniden komiserin yüzü.'],
    ['zeynep', 'Leyla’yı bugün ben arayacağım. Kartvizitini sormayacağım. Bakalım kendisi söyleyecek mi.'],
    ['cemil', 'Ben arabayla gelirim, hanın önünde beklerim. Bu bacakla merdiven çıkamam ama sokak benim.'],
    [N, 'Cemil Amir bacağına bakıp yüzünü buruşturuyor. Nuri Amca’nın bastonu yere iki kez vuruyor; ikisinde de karar vermiş bir adamın sesi gibi.', 'cemil_yardim'],
    ['zeynep', 'Ben burada kalıyorum. Müdür dokuzda gelecek. Onu oyalamam lazım. Dosyanın açık olduğunu ona her sabah yeniden kanıtlamam lazım.'],
    [N, 'Zeynep kapıyı açarken bir an duruyor ve sana değil, kapının camına bakarak konuşuyor.'],
    ['zeynep', 'Babam da bir kere bir noter yakalamıştı. Dosyayı mühürle kapatırdı. Mühürlü dosyayı açmak, kasayı açmaktan zordur, derdi. Mühüre bak.']], next: 'g2b' },

  g2b: { set: 'sokak', bolum: 'Sahil Yolu · 10.20', on: ['cemil'], lines: [
    [N, 'Ekip minibüsü sahil yolunda ağır ağır ilerliyor. Cemil Amir direksiyonda, kötü bacağını debriyajdan uzak tutmak için tuhaf bir açıyla oturmuş, her viteste dişlerini sıkıyor. Radyoda eski bir türkü çalıyor; Cemil Amir sesi ne kısıyor ne açıyor. Kaputun üstünde, sileceğin dibinde, bir kâğıt peçeteye sarılı ince belli bardağı duruyor; minibüsün uğur böceği.'],
    ['cemil', 'Necati Kaya’yla on yıl aynı ekipte çalıştım. Zeynep’in babası. Kimseye söylemez, ben de söylemem. Sana söylüyorum.'],
    ['cemil', 'Necati çay içmezdi. Ayran içerdi, kışın bile. Bir gün bir kuyumcu soygununda bütün gece bekledik, sabah bana bir şişe ayran uzattı. “Çay seni uyutmaz Cemil, ayran uyutmaz, korku uyutmaz” dedi.'],
    ['cemil', 'O gece bir şey öğrendim. Polis uyanık kalmak için bir şeye ihtiyaç duymaz. Uyanık kalır, çünkü sabah birinin kapısı çalınacak.'],
    [N, 'Minibüs kırmızı ışıkta duruyor ve camın yanından bir simitçi geçiyor. Cemil Amir camı indirip iki simit alıyor ve birini sana uzatıyor; parasını vermeye uğraşırken simitçi çoktan uzaklaşmış. Bu mahallede simit para ile değil, sabırla ödeniyor.'],
    ['cemil', 'Zeynep küçükken karakola gelirdi. Babasının masasının altında oturur, kalemlerin kapağını ısırırdı. Hâlâ ısırıyor, görmüşsündür.'],
    ['cemil', 'Kerem de gelirdi. O masanın altına girmezdi. Babasının masasının başına geçer, dosyaları okurdu. Sekiz yaşında. İkisi de babalarından bir şey aldı. Biri kalemi, biri kâğıdı.'],
    [N, 'Işık yeşile dönüyor. Cemil Amir vitese uzanırken yüzünü buruşturuyor, sonra sesini hiç yükseltmeden devam ediyor.'],
    ['cemil', 'Ben Kerem’i suçlamam çaylak. Ama affetmem de. Annesinin ilaç parası için yapılan iş, bir başka annenin evini almak için yapılmaz. Bunu Necati ona söylerdi. Söyleyemedi.'],
    [N, 'Karaköy’ün ilk binaları görünüyor: vinçler, yeni yapılan oteller ve aralarına sıkışmış eski hanlar. Bir hanın cephesine dev bir afiş asılmış: Tuna Yapı. Burada yeni bir hayat. Afişin altındaki eski taş kapıda yaşlı bir kadın oturmuş, önündeki birkaç demet maydanozu satıyor; afiştekiler ona bakmıyor, o da afişe.'],
    ['cemil', 'Sen notere çık. Ben aşağıda, köşede beklerim. Bir şey olursa telsiz. Telsiz çekmezse bağır. Bağırmayı da unutma; çaylaklar hep bağırmayı unutur.']], next: 'g3' },

  g3: { set: 'avukat_burosu', bolum: 'Beşinci Noterlik · Karaköy · 11.00', on: ['cengiz'], lines: [
    [N, 'Karaköy’de, denizden iki sokak içeride eski bir han. Taş merdivenler, oyulmuş basamaklar, korkuluğunda yüz yıllık bir el izi; merdiven boşluğunda kahve ve rutubet kokusu.'],
    [N, 'İkinci katta pirinç bir tabela var: Beşinci Noterlik. Harfleri cilalanmaktan aşınmış; Noter kelimesinin “o”su neredeyse silinmiş.'],
    [N, 'İçerisi bir zamanlar zengin bir yazıhaneymiş: ceviz lambri, yeşil camlı kitaplıklar, tavana kadar klasörler. Şimdi lambrinin üstünde nem lekeleri, kitaplıkların camında çatlaklar var.'],
    [N, 'Bekleme sırasında bir araba satışı için gelmiş el ele bir genç çift ve bir vekâletname için şapkasını dizinde tutan yaşlı bir adam oturuyor.'],
    [N, 'Kâtibin masasının üstünde sararmış bir takvim ve takvimin üstünde köşesi kıvrılmış bir fotoğraf var: cübbesiz, genç bir Cengiz Aydemir, kucağında bir bebek, gülüyor. Masada bir kutu mühür mürekkebi, bir yığın vekâletname ve üstünde ince bir zar bağlamış, yarısı içilmiş soğuk bir çay duruyor.'],
    [N, 'Kâtip kız sana kâğıttan, el yazısıyla bir numara veriyor: yedi. Bu sayının seni izlediğini düşünmeye başlıyorsun; yedi taş, yedi ev, yedi kâğıt, yedinci müşteri. Bunu kendine saçma buluyorsun ve yine de numarayı avucunda sıkıyorsun.'],
    [N, 'Odanın dibindeki camlı kapının arkasında, masasının başında Noter Cengiz Aydemir oturuyor: iri, ağır, yorgun bir adam; gri bıyık, gri saç, gri takım elbise, gözlüğü boynundaki zincirde asılı. Masasında mühürler, ıstampalar ve kapağı açık bir mendil kutusu var.'],
    [N, 'Mendil kutusundan bir mendil çekip alnını siliyor; hava serin, ama alnı ıslak.'],
    [N, 'Masanın sağ köşesinde kahverengi zarflar üst üste duruyor; alttakiler eskimiş, üsttekiler yeni. Hiçbirinin üstünde adres yok.'],
    [N, 'Kâtip kız numaranı söylüyor: yedi. Ayağa kalkıp camlı kapıdan giriyorsun.'],
    [N, 'Noter başını kaldırıp sana bakıyor ve bir an, yalnızca bir an, yüzünden bir şey geçiyor; seni tanıyor. Ya gazetelerden, ya televizyondan, ya da birinin anlatmasından. Sonra yüzünü toplayıp gözlüğünü takıyor ve mührü masanın üstünde bir santim, kendine doğru kaydırıyor.']],
    ipucu: 'Korkak bir adam rozete bakınca ya çöker ya kaçar. Bir müşteriye bakınca ise rahatlar; rahatlayan adam çekmecesini açık bırakır.',
    choices: [
      { t: 'Kimliğini mührün yanına koy: “Yedi satış vaadi. Yedi imza. Hiçbiri sizi görmemiş.”', to: 'g3b', set: 'noter_baski', guven: { zeynep: +1 } },
      { t: 'Gülümse, otur: “Babaannemin evini satacağım. İmzası atılmış bir kâğıt var, onaylatabilir miyiz?”', to: 'g3b', set: 'noter_musteri', guven: { cemil: +1 } }] },

  g3b: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Noter kimliğe bakıp mendili alnına götürüyor; bıyığının altında dudakları bir kez kıpırdıyor ama sesi çıkmıyor.', 'noter_baski'],
    ['cengiz', 'Ben... Ben her kâğıdı usulüne uygun onaylarım. Kişiler gelir, kimlik gösterir, okunur, imzalanır. Benim kayıtlarım...', 'noter_baski'],
    ['cengiz', 'Kayıtlarım düzgündür. Bakarsınız. Bakın. Ama izin verin, bir... Bir dakika. Mideme bir şey oldu.', 'noter_baski'],
    [N, 'Noter ağır ağır kalkıp arka kapıdan, lavabonun olduğu koridora çıkıyor ve kapıyı kapatmıyor. Masada sen ve kahverengi zarflar kalıyorsunuz.', 'noter_baski'],
    [N, 'Noterin yüzü bir anda aydınlanıyor ve alnını silmeyi bile unutuyor: bir müşteri, para.', 'noter_musteri'],
    ['cengiz', 'Tabii, tabii. Babaanneniz gelebiliyor mu? Gelemiyor mu? Olur. Olur öyle şeyler. Yaşlılar yorulur. Bizde usul var, merak etmeyin.', 'noter_musteri'],
    ['cengiz', 'Kâğıdı getirin, gerisini biz hallederiz. Ücreti biraz farklı olur, anlarsınız. Bir dakika, bir form getireyim.', 'noter_musteri'],
    [N, 'Noter iştahla kalkıp arka odadaki dolaplara gidiyor ve masada sen ve kahverengi zarflar kalıyorsunuz. Yaşlılar yorulur; bizde usul var.', 'noter_musteri'],
    [N, 'Masanın alt çekmecesi aralık. Dibinde iki iz var; yakın zamanda boşaltılmış iki deste kâğıdın tozda bıraktığı izler, kenarları keskin, bugünkü bir boşluk. Biri yarım saat önce bu çekmeceye girmiş; telefonu kapattıktan sonra geçen süre kadar. Ama çekmecenin arka kenarına sıkışmış, eğilip kıvrılmış tek bir kahverengi zarf kalmış; aceleyle boşaltan el onu görmemiş.', 'leyla_bilgi'],
    [N, 'Masanın alt çekmecesi aralık. İçinde deste deste kahverengi zarf var; kimsenin dokunmadığı, yıllardır biriken bir arşiv gibi.', 'leyla_yalan'],
    [N, 'Bir zarfı çekiyorsun; ağzı açık, içinde iki kâğıt var. Biri altında titrek bir imza olan, üstü bomboş bir rehin formu; öbürü daktiloyla yazılmış bir satış vaadi taslağı.'],
    [N, 'Zarfı burnunun hizasına kaldırmadan önce bir koku seni karşılıyor; kâğıttan değil, zarfın kendisinden. Hafif, temiz, sabun gibi.'],
    [N, 'Masanın üstündeki mühürlerden biri ötekilerden yeni; sapı parlak, lastiği temiz, yanındaki ıstampanın mor mürekkebi taze. Ötekiler tozlu.'],
    [N, 'Pencerenin dışında bir martı çığlık atıyor; bekleme salonunda kâtip kız telefonla birine üçüncü kez “Noter bey müsait değil” diyor. Koridordan su sesi geliyor; bir musluk açılmış, kapanmış. Bir dakikan var, belki daha az.']],
    ipucu: 'Bir zarf iki şey anlatır: içindeki yazı kimin elinden çıktığını, dışındaki koku kimin elinden geçtiğini. İkisine birden vaktin yok.',
    choices: [
      { t: 'Zarfı yüzüne yaklaştır, gözlerini kapat, kokla', to: 'g4', set: 'zarf_kokla', delil: 'lavanta' },
      { t: 'Taslağı ışığa tut, harflere bak, fotoğrafını çek', to: 'g4', set: 'zarf_harf', delil: 'egri_s', guven: { zeynep: +1 } }] },

  g4: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Gözlerini kapatıyorsun: kâğıt, toz, eski mürekkep ve hepsinin altında, inatla, bir çamaşır dolabının kokusu. Lavanta. Kafede masaya çöken o koku; Ilgaz’ın “bir eczacı kokuları unutmaz” dediği koku; müdürün pervazındaki mor kapaklı sprey; Rıza Reis’in çamaşır dolabı. Bir koku delil midir? Bir avukat buna güler. Ama sen gülmüyorsun; zarfın fotoğrafını çekip bir köşesini yırtıyor ve delil poşetine koyuyorsun.', 'zarf_kokla'],
    [N, 'Taslağı pencereden gelen ışığa tutuyorsun: işbu, satış, şerh. Ş harfi yine yukarıda; tökezleyen aynı tuş. Şükran Hanım’ın masasındaki yedi kâğıdın aynı ş’si. Bu taslak henüz kimsenin imzasını taşımıyor; yazılmış ama doldurulmamış, sıradaki bir ev için hazırlanmış.', 'zarf_harf'],
    [N, 'Taslağın üstünde adres boş; yalnızca bir semt yazılıp üstü çizilmiş. Çizginin altından okunuyor: Fenerkapı. Zeynep’in ağabeyinin on iki aileyi çıkardığı semt; defterde de var, Liman Yolu, iki.', 'zarf_harf'],
    [N, 'Arka kapının kolu dönüyor ve noter elinde bir form ya da bir havluyla içeri giriyor. Seni masasının çekmecesine eğilmiş görüyor. Bir saniye ikiniz de kıpırdamıyorsunuz; noterin yüzündeki gri renk birden beyaza dönüyor.'],
    [N, 'Noterin gözü önce sana, sonra elindeki zarfa, sonra masanın üstündeki otuz yıllık mühre gidiyor; belki babasından kalma. Bir an onu almak için uzanacak gibi oluyor, ama uzanmıyor. Bir insanın kendi mührünü bırakıp kaçtığını ilk kez görüyorsun.'],
    [N, 'Form elinden düşüyor. Noter, o ağır, yorgun beden, akla gelmeyecek bir hızla dönüp koridora, oradan arka merdivene fırlıyor ve kapı çarpıyor. Bekleme salonundaki yaşlı adam şapkasını düşürüyor, kâtip kız çığlık atıyor, genç çift birbirine sarılıyor; noterlikte bu kadar heyecan, vekâletname tarihinde görülmemiştir.'],
    [N, 'Arka merdivenin taş basamakları aşağıya, hanın arka avlusuna iniyor. Aşağıdan bir kapının gürültüyle açıldığını duyuyorsun.']], next: 'g5' },

  g5: { set: 'sokak', bolum: 'Karaköy · Ara Sokaklar · 11.25', mood: 'gergin', on: ['cengiz', 'cemil'], lines: [
    [N, 'Hanın arka kapısı dar bir sokağa açılıyor; Karaköy’ün ara sokakları: hırdavatçılar, halatçılar, bir kahveci, kaldırıma taşmış kasalar, rengârenk boyanmış eski cepheler.'],
    [N, 'Noter Cengiz önde koşuyor; koşmayı bilmeyen bir adamın koşusu, omuzları önde, bacakları geride, bir eliyle göğsüne bastırdığı deri bir çanta.'],
    [N, 'Bir halatçının önündeki kangallara takılıp sendeliyor ama düşmüyor; sırtındaki yükle bir hamal kenara çekiliyor ve noter aradan sıyrılıyor. Sen arkasındasın; otuz adım, yirmi beş.'],
    [N, 'Bir kahvecinin önünde masalar kaldırıma taşmış; tavla oynayan iki yaşlı adam başlarını kaldırıyor ve biri “Koş beyim, koş!” diye bağırıyor, kime bağırdığı belli değil. Bir balıkçı tezgâhının önünden geçerken ayağın ıslak bir kasaya basıyor ve buz parçaları kaldırıma saçılıyor; uskumrular gümüş gümüş parlıyor. Satıcı arkandan küfrediyor, sonra gülüyor.'],
    [N, 'Noterin çantasından bir kâğıt düşüyor ve rüzgâr onu bir halatçının kangallarının arasına sürüklüyor. Eğilip almıyorsun; gözün noterde.'],
    [N, 'Ara sokağın ucunda, ana caddeye çıkan köşede Cemil Amir’in minibüsü park etmiş. Cemil Amir kapıyı açmış, elinde bastonla sokağa bakıyor ve noteri görüyor.'],
    ['cemil', 'Cengiz! Dur, kendini yorma! Kalbin dayanmaz!'],
    [N, 'Noter Cemil Amir’i görünce sola, bir pasajın ağzına dönüyor. Pasajın sonu deniz tarafına, iskeleye çıkıyor; iskelede bir vapur yanaşmak üzere.'],
    [N, 'Yakalayabilirsin, bunu biliyorsun; noterin nefesi kesilmiş, çantası ağır, ayakları artık kendi ayakları değil. Ama noterin telefonu elinde ve koşarken bir numara tuşluyor. Kimi arıyor? Kime koşuyor? Bırakırsan göreceksin; tutarsan konuşturacaksın.'],
    [N, 'Pasajın girişindeki simitçi seni ve noteri görüp tezgâhını kenara çekiyor; yol açık.']],
    ipucu: 'Tutulan bir adam ne biliyorsa onu anlatır. Bırakılan bir adam ise koştuğu yere seni götürür; ama oraya varınca tutamayabilirsin.',
    choices: [
      { t: 'Hızlan, pasajın ortasında çantasından yakala', to: 'g5b', set: 'noter_yakaladi', guven: { cemil: +1 } },
      { t: 'Yavaşla, mesafeyi koru; kime koştuğunu gör', to: 'g5b', set: 'noter_takip', guven: { zeynep: +1 } }] },

  g5b: { set: 'sokak', mood: 'gergin', on: ['cengiz', 'cemil?noter_yakaladi', 'kerem?noter_takip'], lines: [
    [N, 'Pasajın ortasında, bir saatçinin vitrininin önünde çantanın sapını yakalıyorsun. Noter çantayı bırakmıyor ve ikiniz birden vitrine çarpıyorsunuz; vitrindeki saatlerin hepsi aynı anda titriyor. Noter sırtını vitrine verip yere çöküyor, nefes almaya çalışıyor; yüzü mosmor, çanta kucağına düşüp ağzı açılıyor.', 'noter_yakaladi'],
    [N, 'Çantanın içinde mühürler, bir pasaport, bir tomar para ve küçük, koyu yeşil, kadife bir kese var; Sermet’in arabasında bulduğun kesenin ikizi. Keseyi açıyorsun ve avucuna bir taş düşüyor. Yeşil, ama camınki gibi temiz değil; ışığa tutunca içinde ince çizgiler, sisler, küçük otlar görünüyor. Bir bahçe.', 'noter_yakaladi'],
    ['cengiz', 'Benim değil! Benim değil o! Bana verdiler. Borcumu kapattılar, üstüne bunu verdiler. “İhtiyacın olursa sat” dediler. Satamadım. Korktum.', 'noter_yakaladi'],
    ['cengiz', 'Kim mi? Bilmiyorum! Yüzünü hiç görmedim. Zarflar geliyordu. Vedat getiriyordu. Bir kere telefonda bir ses duydum. Bir hanım. Kibar, eski İstanbul ağzı. “Cengiz Bey, mührünüz çok kıymetli” dedi.', 'noter_yakaladi'],
    ['cengiz', 'Hanımefendi derlerdi. Hanımefendi. Ben yalnızca mühür bastım. Mühür basmak suç mu?', 'noter_yakaladi'],
    ['cemil', 'Kimsenin yüzünü görmeden yedi evin mührünü bastın Cengiz. Suç değilse ne?', 'noter_yakaladi'],
    [N, 'Cemil Amir pasajın ağzında, bastonuna yaslanmış, nefes nefese. Noterin önüne çömelemiyor; yukarıdan, eski bir dostun kızgınlığıyla bakıyor.', 'noter_yakaladi'],
    [N, 'Yavaşlıyorsun. Noter pasajın sonundan iskeleye çıkıp durarak arkasına bakıyor; seni görmüyor, bir hırdavatçının sergisinin arkasındasın. Telefonuna bir şey söyleyip elini sallıyor, sonra iskelenin önünde duran siyah bir arabaya yürüyor ve arka kapı açılıyor.', 'noter_takip'],
    [N, 'Arka koltukta lacivert bir takım elbise ve kaşlarının arasında o çizgi: Avukat Kerem.', 'noter_takip'],
    [N, 'Kerem noteri içeri çekmiyor; kapıyı açık tutup onunla kısa, sert, ama sesini yükseltmeden konuşuyor. Noter ağlar gibi başını sallıyor ve çantasını Kerem’e uzatıyor. Kerem çantayı almıyor; elini kaldırıp itiyor ve bir şey söylüyor. Noter dönüp yanaşan vapura koşuyor, araba kayıp gidiyor.', 'noter_takip'],
    [N, 'Fotoğraflarını çekiyorsun: arabanın plakası, Kerem’in yüzü, noterin sırtı. Kaşlarının arasındaki çizgi derin miydi? Bu uzaklıktan göremiyorsun. Vapur iskeleden ayrılıyor; noter güvertede, çantasını göğsüne bastırmış, sahile bakıyor. Seni görüyor mu, bilmiyorsun.', 'noter_takip'],
    [N, 'Cemil Amir noterin koluna girip kaldırıyor ve bastonunu sana uzatıyor, çünkü iki eliyle tutması lazım. Noter Cemil Amir’in omzuna yaslanıp ağlıyor; pasajın bütün saatleri birlikte on bir buçuğu vuruyor, sanki alkışlıyorlar.', 'noter_yakaladi'],
    [N, 'Taşı güneşe tutuyorsun. Nuri Amca burada olsaydı ne derdi, biliyorsun: içinde bahçe var, bu taş yalan söylemiyor. Gerdanlıktan kayıp yedi taştan biri, belki; bir notere borcunun üstüne verilmiş bir ödül, ya da bir sus payı.', 'noter_yakaladi'],
    [N, 'Pasajın sonundaki simitçi tezgâhını yeniden yerine itiyor ve sana bakıp başını sallıyor; ne olduğunu bilmeden bir şeyi onaylıyor.', 'noter_takip'],
    [N, 'Cemil Amir’e telsizden haber veriyorsun. Minibüs köşeyi dönüp iskelenin önüne geldiğinde araba çoktan yok. Cemil Amir camdan fotoğraflara bakıp uzun süre konuşmuyor.', 'noter_takip'],
    ['cemil', 'Necati’nin oğlu. Bir noterin çantasını geri itiyor. Almıyor. Bu ne demek çaylak, bilmiyorum. Ama Necati’nin oğlu bir şeyi geri itti, bunu not al.', 'noter_takip'],
    [N, 'Telefonun titriyor: Zeynep. O daha bir şey söylemeden sesinin titrediğini duyuyorsun.'],
    ['zeynep', 'Müdür dosyayı istedi. Verdim. Bir kopyasını. Aslı bende. Sen nerdesin?'],
    [N, 'Anlatıyorsun: gerçek taşı ve hanımefendiyi. Zeynep susuyor.', 'noter_yakaladi'],
    [N, 'Anlatıyorsun: siyah arabayı ve arka koltuktaki takım elbiseyi. Zeynep o kadar uzun susuyor ki hattın düştüğünü sanıyorsun.', 'noter_takip'],
    [N, 'Zeynep’in arkasından bir kapı sesi, sonra müdürün boğuk sesi geliyor. Zeynep telefonu eliyle kapatıp bir şey söylüyor, sonra yeniden sana dönüyor; sesi bir ton alçalmış.'],
    ['zeynep', 'Müdür kapımda. Dosyanın kopyasını okumuş. Sana bir soru sordu: Çaylak bugün nerede? Dedim ki çaylak masa başında. İnandı mı, bilmiyorum.'],
    ['zeynep', 'Bu akşam bir şey var. Selin Doğan aradı. Behram Tuna bu akşam Kıyı Lokantası’nda yemek yiyecekmiş, Müdür Hikmet’le. Bir de avukatıyla.'],
    ['zeynep', 'Ben gidemem. Beni tanırlar. Sen de tek başına gidemezsin, bir masada tek başına oturan polis gibi görünürsün.'],
    ['zeynep', 'Bir masada iki kişi oturursa kimse bakmaz. Kimi götüreceğini biliyorsun.']], next: 'g5c' },

  g5c: { set: 'sokak', bolum: 'Çınaraltı · Eczanenin Önü · 18.40', on: ['ilgaz', 'husnu'], lines: [
    [N, 'Akşamüstü, Çınaraltı’nın dar sokağı. Kuyumcunun vitrinindeki naylon sökülmüş, yerine kalın bir tahta çakılmış; biri tahtanın üstüne tebeşirle bir kedi çizmiş. Mahallenin sokak sanatı da bu vakaya katıldı.'],
    [N, 'Hüsnü’nün tezgâhında akşam simitleri, tüpün üstünde demlik var. Hüsnü seni görünce önlüğünü silkeleyip bıyığının altından sırıtıyor.'],
    ['husnu', 'Geldin mi evlat? Eczaneye mi? Hep eczaneye. Bu mahallede hiç kimse bu kadar hasta olmadı.'],
    [N, 'Nöbetçi eczanenin yeşil ışığı henüz yanmamış; bu akşam başka bir eczane nöbetçi. Ilgaz içeride, önlüğü üstünde, gözlüğü burnunun ucunda rafları düzeltiyor. Kapının zili çınlıyor ve Ilgaz dönüp bakıyor; elindeki kutu bir an havada kalıyor, sonra rafta yanlış bir yere konuyor.'],
    ['ilgaz', 'Mideye mi, başa mı, uykuya mı? Yüzünden üçü de belli.'],
    [N, 'Tezgâhın üstünde, kasanın yanında koca bir kâğıt kayık filosu var: beyaz, sarı, mavi fişlerden yirmi, belki otuz kayık; dünden beri birikmiş. Ilgaz kayıklara baktığını görüyor ve hepsini bir hamlede tezgâhın altına süpürüyor; birkaçı yere düşüyor, eğilip topluyorsun. Donanma batmadan kurtarıldı.'],
    [N, 'Söyleyeceğin şey basit: bu akşam bir lokantada, bir masada, iki kişi; bir görev. Ama ağzını açınca cümle başka bir yerden başlamak istiyor. Dışarıdan Hüsnü’nün yüksek sesi geliyor; birine “Çaylak eczacıyı yemeğe çağırıyor galiba” diyor. Kimse ona sormamış.'],
    [N, 'Ilgaz gözlüğünü çıkarıyor, siliyor ve bekliyor.']],
    ipucu: 'Aynı akşam, aynı masa. Nasıl sorduğun, Ilgaz’ın o masaya kim olarak oturacağını belirler.',
    choices: [
      { t: '“Bu akşam benimle yemeğe gelir misin? Bir görev var ama yalnız görev değil.”', to: 'g5d', set: 'ilgaz_davet', guven: { ilgaz: +1 } },
      { t: '“Bir görev için yardımın lazım. Bir lokantada, bir masada. Sevgili rolü.”', to: 'g5d', set: 'ilgaz_gorev', guven: { zeynep: +1 } }] },

  g5d: { set: 'sokak', on: ['ilgaz', 'husnu'], lines: [
    [N, 'Ilgaz gözlüğünü takıyor, sonra çıkarıyor, sonra yeniden takıyor; bu gözlük bu akşam bir karar verememiş.', 'ilgaz_davet'],
    ['ilgaz', 'Yalnız görev değil. Bu cümleyi bir prospektüse yazsan kimse ilacı almaz. Çok belirsiz.', 'ilgaz_davet'],
    ['ilgaz', 'Ama ben alıyorum. Saat kaçta?', 'ilgaz_davet'],
    [N, 'Ilgaz bir süre hiçbir şey söylemiyor, sonra burnundan kısa, inanamaz gibi bir gülüş kaçırıyor.', 'ilgaz_gorev'],
    ['ilgaz', 'Sevgili rolü. Bir polis bunu bir eczacıya teklif ediyor. Bunu babaanneme anlatsam mezarında döner, sonra güler.', 'ilgaz_gorev'],
    ['ilgaz', 'Tamam. Ama rol icabı ben ne istersem sipariş edeceğim. Ve hesabı polis ödeyecek.', 'ilgaz_gorev'],
    [N, 'Ilgaz önlüğünü çıkarıp askıya asıyor ve askının yanındaki küçük aynaya bir saniye bakıyor; kendine değil, arkasında duran sana.'],
    ['ilgaz', 'Sekizde lokantanın önünde. Önlükle gelmem. Sen de üniformayla gelme. Bir de... Kalemini düz tut.'],
    [N, 'Kapıdan çıkarken Hüsnü tezgâhından bir simit uzatıyor. “Yolda ye. Lokantada az verirler” diyor. Simidi alıyorsun.'],
    [N, 'Sokak lambaları birer birer yanıyor ve kuyumcunun tahtasındaki tebeşir kedi ışıkta bir an canlanıyor gibi. Çıkmazın ağzında ise gerçek kedi oturuyor: tekir, kuyruğunun ucu kıvrık. Önce sana, sonra eczanenin kapısına, sonra yine sana bakıyor. Bir kedinin bir şeyi onayladığını düşünmek saçma; yine de onaylıyor gibi. Simidin ucundan bir parça koparıp kaldırıma bırakıyorsun; kedi koklamıyor bile, peynir bekliyor.']], next: 'g6' },

  g6: { set: 'kafe', bolum: 'Kıyı Lokantası · 20.30', on: ['ilgaz'], lines: [
    [N, 'Kıyı Lokantası suyun hemen kenarında: beyaz örtülü masalar, her masada bir mum ve bir dal karanfil, siyah yelekli, sessiz adımlı garsonlar. Karşı kıyının ışıkları suyun üstünde uzayıp titriyor; geçen bir vapurun dalgası lokantanın taş rıhtımına vurup bir bardağı hafifçe şıngırdatıyor.'],
    [N, 'Ilgaz karşında oturuyor. Önlük yok, kazak yok; koyu lacivert bir ceket, beyaz bir gömlek ve gözlük var. Saçlarına bir şey yapmış; ne yaptığını söyleyemiyorsun, ama bir şey yapmış. Kapıda karşılaştığınızda ikiniz de birbirinize iki saniye fazla bakmıştınız; garson ikinizi de kurtarıp masaya götürmüştü.'],
    ['ilgaz', 'Bir polis bana “sevgilim rolü yapar mısın” diye mesaj attı. Ömrümde aldığım en tuhaf reçete. Eczanede kimseye söylemedim. Patron sordu, “nöbet değişimi” dedim.'],
    [N, 'Vapurda korkuluğun üstünde elini senin elinin yanına koymuştu ve arada bir parmak kalmıştı. Bu akşam masanın üstünde o parmak yine arada.', 'ilgaz_sir'],
    [N, 'Vapurda “üniforma yakışıyor” diye şaka yapmıştın. Ilgaz bu akşam sana bakıp kaşını kaldırıyor: “Ceket de yakışıyor. Bunu şaka sanma.”', 'ilgaz_saka'],
    [N, 'Ilgaz’ın parmağında martı ısırığının küçük, kırmızı izi hâlâ duruyor; bir yara bandı bile yapıştırmamış. Neden yapıştırmadığını sormuyorsun.', 'ilgaz_marti'],
    [N, 'Lokantanın içi tıklım tıklım. Bir masada doğum günü kutlanıyor ve mum söndürülürken bütün masa alkışlıyor; bir başka masada iki yaşlı kadın aynı tatlıyı iki kaşıkla, konuşmadan yiyor.'],
    [N, 'Garson masanıza bir sepet sıcak ekmek ve üstünde kekik yüzen bir kâse zeytinyağı bırakıyor. Ilgaz ekmeği koparıp kokluyor, ama yemiyor.'],
    [N, 'Üç masa ötede, rıhtımın en güzel köşesinde uzun bir masada üç adam oturuyor. Biri iri, geniş omuzlu, altmışlarında; kır saçları geriye taranmış, yakası açık, bileğinde ağır bir saat. Kahkahası lokantanın öbür ucuna kadar varıyor: Behram Tuna.'],
    [N, 'Behram konuşurken eliyle havaya önce bir kule, sonra bir tane daha çiziyor; parmakları kalın, ama hareketleri bir mimarınki kadar ince.'],
    [N, 'Masada bir şişe şarap ve üç kadeh var: Behram’ınki boş, müdürünki yarım, Kerem’inki dolu ve dokunulmamış.'],
    [N, 'Behram’ın yanında takım elbisesi ve mendiliyle Müdür Hikmet oturuyor. Behram’ın her şakasına bir saniye geç gülüyor ve gülerken mendiliyle dudağının kenarını siliyor; gecikmeli bir kahkaha bandı gibi.'],
    [N, 'Üçüncüsü masanın ucunda, Behram’ın sağında: lacivert takım, koyu kestane saç ve kaşlarının arasında o çizgi. Avukat Kerem; yemeğine dokunmamış.'],
    ['ilgaz', 'Bizi görmesinler istiyorsan bana bakman lazım. Onlara değil. Bana.'],
    [N, 'Garson menüleri getiriyor. Ilgaz menünün üstünden sana bakıyor; gözlüğünün camında mumun alevi iki küçük nokta.']],
    ipucu: 'Bir rol ya iyi oynanır ya hiç. İyi oynarsan masadaki herkes inanır, belki sen de. Mesafede kalırsan gözün her şeyi görür, kalbin bir şeyi kaçırır.',
    choices: [
      { t: 'Ilgaz’ın elini masanın üstünde tut: “Ne yiyelim sevgilim?”', to: 'g6b', set: 'ilgaz_cift', guven: { ilgaz: +1 } },
      { t: 'Menüyü kaldır, gözünü masadan ayırma: “Sen sipariş ver. Ben bakıyorum.”', to: 'g6b', set: 'ilgaz_bar', guven: { zeynep: +1 } }] },

  g6b: { set: 'kafe', on: ['ilgaz', 'behram', 'mudur', 'kerem'], lines: [
    [N, 'Ilgaz’ın eli bir an kasılıyor, sonra gevşiyor; parmakları senin parmaklarının arasına kendiliğinden, sanki bu yolu daha önce yürümüş gibi yerleşiyor.', 'ilgaz_cift'],
    ['ilgaz', 'Levrek. İki levrek. Bir de... Bir de ne istiyorsan sevgilim.', 'ilgaz_cift'],
    [N, '“Sevgilim” kelimesi Ilgaz’ın ağzında bir sakız gibi takılıp çıkıyor. Garson yazarken gülümsüyor; sen ise elini çekersen her şey bitecekmiş gibi kıpırdamıyorsun.', 'ilgaz_cift'],
    [N, 'Ilgaz iki levrek sipariş ediyor, sonra menüyü bırakıp ekmek sepetinden bir parça alıp ufalıyor. Sana bakmıyor; senin baktığın yere bakmamaya çalışıyor.', 'ilgaz_bar'],
    ['ilgaz', 'Sen işini yap. Ben ekmeği yiyeyim. Bir sevgili rolünde bu da olur, değil mi? Biri bakar, biri yer.', 'ilgaz_bar'],
    [N, 'Uzun masadan Behram’ın sesi geliyor; rüzgâr denizden esiyor ve sözleri sana kadar taşıyor.'],
    ['behram', 'Sermet’in işi bitti Hikmet. Bitti. Hanımefendi yeni birini bulur. Her zaman bulur. Benim derdim inşaat, gerisini sormam.'],
    ['mudur', 'Ben de sormam. Ama payımı unutmayın Behram Bey. Bu dosya kapanırsa benim sayemde kapanacak.'],
    [N, 'Hanımefendi. Rıza Reis’in kasketini çıkararak söylediği kelime; noterin telefonda duyduğu kibar ses. Behram onu bir insanın adı gibi değil, bir hava durumu gibi söylüyor.'],
    [N, 'Kerem başını kaldırıp müdürün yüzüne bakıyor ve kaşlarının arasındaki çizgi derinleşiyor.'],
    ['kerem', 'Hikmet Bey, sizin payınız bu masada konuşulmaz. Hiçbir masada konuşulmaz. Lütfen.'],
    ['behram', 'Kerem’e bakmayın, avukatlar hep böyledir. Kızkardeşi polis, o yüzden her şeyden korkar.'],
    [N, 'Behram gülüyor, müdür bir saniye geç gülüyor, Kerem gülmüyor. Peçetesini katlayıp masaya bırakıyor ve kalkıyor.'],
    [N, 'Kerem lavabolara giden koridora yürüyor ve yolu sizin masanızın yanından geçiyor. Bir adım, iki; masanın yanında yavaşlıyor. Sana bakmıyor, ama sağ elini masanın kenarından geçirirken ekmek sepetinin yanına katlanmış bir peçete bırakıyor.'],
    [N, 'Peçeteyi açıyorsun. Kalemle, aceleyle yazılmış tek satır: Koridorda. Bir dakika. Zeynep için.'],
    [N, 'Ilgaz önce peçeteyi, sonra Kerem’in koridorda kaybolan sırtını, sonra seni görüyor. Peçetenin köşesinde, kalemin bastırdığı yerde kâğıt yırtılmış; bu satırı yazan el titremiş. Zeynep için. Bir ağabeyin elinden çıkan iki kelime.'],
    [N, 'Uzun masada Behram ile müdür baş başa kalmış. Behram cebinden adres yazmayan kahverengi bir zarf çıkarıp müdürün önüne koyuyor.'],
    [N, 'Telefon cebinde ve kayıt düğmesi bir dokunuş uzakta; koridorun ağzı ise üç adım. Bu akşam her şey birkaç adım uzakta.']],
    ipucu: 'Bir zarf masada el değiştiriyor, bir ağabey koridorda bekliyor. İkisinden birini kaydedebilir, birini dinleyebilirsin. Zeynep hangisini isterdi?',
    choices: [
      { t: 'Kalk, koridora git: Kerem’i dinle', to: 'g7', set: 'kerem_konus', guven: { zeynep: +1 } },
      { t: 'Telefonu peçetenin altına koy, masayı kaydet; zarfın el değiştirmesini çek', to: 'g7', set: 'behram_kayit', guven: { cemil: +1 } }] },

  g7: { set: 'kafe', on: ['ilgaz', 'kerem?kerem_konus'], lines: [
    [N, 'Koridor dar ve loş; bir yanda mutfağın kapısı, öbür yanda lavabolar. Kerem duvara yaslanmış, elleri ceplerinde, yere bakıyor.', 'kerem_konus'],
    ['kerem', 'Zeynep’in çaylağı. Seni tanıyorum. Herkes seni tanıyor artık. Bu iyi bir şey değil.', 'kerem_konus'],
    ['kerem', 'Dinle. Behram kötü bir adam ama aptal değil. O alıcı. Satıcıyı hiç görmedi. Ben de görmedim.', 'kerem_konus'],
    ['kerem', 'Behram’a daktiloyla yazılmış mektuplar gelir. Hangi evin ne zaman satılacağı, hangi kâğıdın imzalanacağı. Ben o mektupları okurum, kâğıtları hazırlarım. Yıllardır.', 'kerem_konus'],
    ['kerem', 'Sermet’i kaybettiler. Sırada konuşabilecek olan herkes var. Noter. Saffet. Ben.', 'kerem_konus'],
    ['kerem', 'Kız kardeşime söyle: Bu dosyadan çekilsin. Ben de çıkacağım bu işten. Ama önce onu çıkarın.', 'kerem_konus'],
    [N, 'Kaşlarının arasındaki çizgiye bakıyorsun: derin. Zeynep’in söylediği gibi, doğruyu söylerken derinleşiyor.', 'zeynep_test'],
    [N, 'Kaşlarının arasındaki çizgiye bakıyorsun: derin; bir şey taşıyan bir adamın çizgisi.', '!zeynep_test'],
    [N, 'Kerem bir an duraksayıp sesini daha da alçaltıyor.', 'kerem_konus'],
    ['kerem', 'Mektuplar kokar. Behram bayılır o kokuya, “Hanımefendi’nin mektubu geldi” der, burnuna götürür. Ben de o kokuyu her duyduğumda midem bulanır.', 'kerem_konus'],
    [N, 'Koridorun ağzında bir garson beliriyor. Kerem elini cebinden çıkarıp kravatını düzeltiyor ve lavaboya giriyor; kapı kapanıyor.', 'kerem_konus'],
    [N, 'Telefonun ekranı peçetenin altında yanıyor; kırmızı nokta. Behram’ın sesi, müdürün sesi ve bir zarfın masada kayışı kaydediliyor.', 'behram_kayit'],
    [N, 'Müdür zarfı açmadan cebine koyuyor. Behram “Hanımefendi’nin selamı var” diyor; müdür “Selamımı ilet” deyip mendiliyle ağzını siliyor.', 'behram_kayit'],
    [N, 'Ilgaz ekmeği ufalamaya devam ediyor ve bir kere telefonun ekranına bakıp başını iki yana sallıyor. “Sevgili rolü yaparken başka bir masayı kaydetmek. Bunu not ediyorum.”', 'behram_kayit'],
    [N, 'Kerem lavabodan çıkıp sana bakmadan masanın yanından geçiyor. Peçetesini almak için masasına dönüp Behram’ın omzuna bir el koyuyor ve gülümsüyor.', 'behram_kayit'],
    [N, 'Masaya döndüğünde Ilgaz parmağıyla mumun alevini yokluyor; bir, iki kez, hızlı, yanmamak için yeterince hızlı.', 'kerem_konus'],
    ['ilgaz', 'Gelmeyeceksin sandım. Koridorda bir avukatla bir polis. Bir dizi sahnesi gibi. Ben de levreğe kalmış bir figüranım.', 'kerem_konus'],
    [N, 'Levrekler geliyor; ızgara, limon ve defne kokuyor. Ilgaz çatalını alıp balığın kılçığını ustaca, tek hamlede çıkarıyor.'],
    ['ilgaz', 'Babaannem öğretti. “Bir balığın kılçığını çıkaramayan, bir hastanın derdini de çıkaramaz” derdi. Tuhaf bir kadındı.'],
    ['ilgaz', 'Annemle babam ben dört yaşındayken başka bir şehre gittiler. Bir yıl, dediler. Bir yıl yirmi yıl oldu. Bayramlarda ararlar. Ben de açarım.'],
    ['ilgaz', 'Babaannem bana bir eczane, bir de bir alışkanlık bıraktı. Gece biri kapıyı çalarsa açmak. Başka bir şey bırakmadı. Yetti.'],
    [N, 'Bunu söylerken Ilgaz sana bakmıyor; balığın kılçıklarını tabağın kenarına tek tek, düzgünce, bir eczane rafı gibi diziyor.'],
    [N, 'Lokantanın piyanisti köşede eski bir şarkıya başlıyor. Behram’ın masasından yükselen bir kahkaha şarkının ortasına düşüp kayboluyor.'],
    [N, 'Ilgaz çatalını bırakıp uzun masaya bir bakış atıyor, sonra sana dönüyor; sesinde ilk kez bir pürüz var.'],
    ['ilgaz', 'Sana bir şey soracağım. İşle ilgili değil. Selin kim?'],
    [N, 'Telefonun masanın üstünde yüzüstü duruyor. Biraz önce ekranında bir mesaj belirmişti ve Ilgaz görmüş: Selin. “İkinci gün. Saat işliyor.”', 'selin_bekle'],
    [N, 'Telefonun masanın üstünde yüzüstü duruyor. Biraz önce ekranında bir mesaj belirmişti ve Ilgaz görmüş: Selin. “Bu akşam ne öğrendin? Söz verdin, ilk ben.”', '!selin_bekle'],
    [N, 'Ilgaz bunu söyledikten sonra gözlüğünü çıkarmıyor, silmiyor; doğrudan bakıyor. Cesaret ettiğinde hep bunu yapıyor.']],
    ipucu: 'Bir soru, bir masa, bir mum. Kaçarsan rol devam eder. Söylersen rol biter; arkasında ne kalacağını göreceksin.',
    choices: [
      { t: '“Bir gazeteci. Annesinin evi yandı. Ve sen sormadan önce: Hayır, kimse değil.”', to: 'g8', set: 'ilgaz_selin_acik', guven: { ilgaz: +1 } },
      { t: '“İş Ilgaz. Hepsi iş.” Balığına dön.', to: 'g8', set: 'ilgaz_selin_kac' }] },

  g8: { set: 'kafe', mood: 'gece', on: ['ilgaz'], son: true, lines: [
    [N, 'Ilgaz bir süre sana bakıyor, sonra önce dudaklarıyla, sonra gözleriyle gülümsüyor; gözlüğünün camındaki mum alevleri bile gülüyormuş gibi.', 'ilgaz_selin_acik'],
    ['ilgaz', 'Sormadan önce cevap verdin. Bir eczacı buna ne der, biliyor musun? Önleyici tedavi.', 'ilgaz_selin_acik'],
    [N, 'Masanın altında ayağı ayağına değiyor; bu sefer kazara değil.', 'ilgaz_selin_acik'],
    [N, 'Ilgaz başını sallıyor. “İş” diyor. Çatalını alıp balığından bir lokma yiyor, çiğniyor, yutkunuyor.', 'ilgaz_selin_kac'],
    ['ilgaz', 'Tamam. Hepsi iş. Ben de bu akşam işteyim zaten. Sevgili rolü. Unutmuşum.', 'ilgaz_selin_kac'],
    [N, 'Bir süre ikiniz de konuşmuyorsunuz. Levrek güzel, ama hiçbiriniz tadına varmıyor.', 'ilgaz_selin_kac'],
    [N, 'Garson kimsenin istemediği bir tatlı tabağı bırakıyor: tek bir kazandibi, iki kaşık. Göz kırpıyor; “Müessesenin ikramı, çiftlere” diyor. Ilgaz önce kazandibine, sonra sana bakıyor; ikiniz de aynı anda kaşığa uzanıyorsunuz ve kaşıklar tabağın ortasında çarpışıyor. Çın. Rol yapmanın en zor sahnesi tatlıda geliyor.'],
    [N, 'Uzun masada Behram hesabı istiyor, müdür paltosunu giyiyor. Kerem en son kalkıyor ve kalkarken bir kez, çok kısa, senin masana bakıyor. Behram’ın arabası rıhtımın önüne yanaşıyor ve şoför kapıyı açıyor; müdür kendi arabasına yürüyor, Kerem ise sahil boyunca tek başına yürüyerek gidiyor.'],
    [N, 'Saat on bire geliyor. Ilgaz paltosunu giyiyor ve kapıda, mumların ışığının bittiği yerde bir an duruyorsunuz.'],
    ['ilgaz', 'Rol bitti mi? Yoksa bir sahne daha mı var? Söyle, ona göre paltomu iliklerim.'],
    [N, 'Cevap vermeden önce telefonun çalıyor; Ilgaz’ın gözü ekrana kayıyor, sen de bakıyorsun: Leyla Aksoy.'],
    [N, 'Açıyorsun. Leyla’nın sesi, ama ne kafedeki ses ne sabahki ses; nefes nefese, kırık ve arkasında sirenler.'],
    ['leyla', 'Çaylak. Büro. Benim büro. Yanıyor. Her şey yanıyor. Dosyalar, arşiv, yirmi iki yıl.'],
    ['leyla', 'Biri camı kırıp içeri bir şey atmış. Ben... Ben içerideydim. Çıktım. Elim. Elim yandı.'],
    ['leyla', 'Gel. Ne olur gel. Kime güveneceğimi bilmiyorum.'],
    [N, 'Telefon kapanıyor. Karşı kıyıda, Karaköy’ün yokuşlarının arasından karanlık gökyüzüne ince, gri bir duman yükseliyor ve turuncu bir ışık titriyor. Bir yangın daha. Bu kıyıda her ev bir yangınla başlayıp bir kâğıtla bitiyordu; bu sefer yanan, kâğıtların kendisi.'],
    [N, 'Lokantanın garsonları rıhtıma çıkıp karşı kıyıya bakıyor. Doğum günü masasındakiler telefonlarını kaldırmış, dumanı çekiyor; biri “Yine mi yangın?” diyor. Yine.'],
    [N, 'Behram’ın arabası da, müdürünki de çoktan gitmiş. Rıhtımda yalnızca Kerem’in uzaklaşan sırtı kalmış; dumanı görüp duruyor ve telefonunu çıkarıyor. Kimi aradığını göremiyorsun.'],
    [N, 'Ilgaz elini koluna sıkıca koyuyor; parmaklarının ucunda hâlâ limon kokusu, avucunda mumun sıcaklığı var.'],
    ['ilgaz', 'Git. Ben de geliyorum. Yanık varsa eczacı lazım.'],
    [N, 'Cemil Amir’in ilk geceki sesi kafanda bir çay bardağı gibi şıngırdıyor: bir dükkân yanınca önce dükkân sahibinin ayakkabısına bak.'],
    [N, 'Arkandan bir taksi yanaşıyor. Ilgaz kapıyı açıp seni içeri itiyor, sonra kendisi biniyor. “Karaköy” diyor şoföre. “Duman nereden çıkıyorsa.” Kucağındaki çanta bir ilk yardım çantası; lokantaya bile onu getirmiş.'],
    [N, 'Camdan dumanı izliyorsun; gri, ağır, Karaköy’ün damlarının üstünde bir yılan gibi kıvrılıyor ve sirenler çoğalıyor.'],
    [N, 'Leyla’nın sesini düşünüyorsun: kırık, korkmuş, ilk kez korkmuş; Sermet’in son telefonundaki ses gibi. Sonra istemeden başka bir sesi düşünüyorsun: kafedeki sakin, sıcak, her şeyden emin sesi ve bir fincanın kulpunu saat üçe hizalayan parmakları. Bu iki ses aynı insana ait; bunu biliyorsun. Hangisinin daha gerçek olduğunu bilmiyorsun.'],
    [N, 'Lokantanın önündeki mumlar arkada, rüzgârla birer birer sönüyor ve taksi dumana doğru dönüyor.']],
    gelecek: 'Gelecek bölümde: Aksoy Ekspertiz’in bürosu kül oluyor. Leyla’nın eli sargılı, gözü Behram’da. Yanan rafların arasında temiz bir iz, eczanenin camında da bir cam taş.' }
} };
