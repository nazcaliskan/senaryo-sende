import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 6: "Altı Yıllık Küslük"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk (gece telefon: büro yanıyor); görev e6_kuslik, yan e6_yan.
//   g2b -> g6kanit (kanıt): Cemil Amir’e notere neyle çıktığını göster (noter mührü beşinci bölümde her yolda elde) -> g6_noter_hazir / g6_noter_bos (g3’te) -> g3
//   g5 süreli karar (8 sn, varsayılan noter_takip).
//   g5d -> g6zeynep (sohbet): Zeynep yazıyor, Kerem’in kaş çizgisi -> g6_zeynep_cizgi / g6_zeynep_konus / g6_zeynep_uzak (g6b’de masada) -> g6
//   g6 bölündü -> g6ara (ara, kafe plakası): lokantada üç adamın masasını süz -> g6_lokanta_tam / g6_lokanta_eksik (g8’de) -> g6m (g6’nın kararı)
//   Telefondaki Leyla ve Zeynep satırları anlatıcıya alındı. Kırmızı ringalar (müdür, Behram, Kerem) için yeni bir şey eklenmedi; Leyla daha açık hâle getirilmedi.
export const bolum6 = { set: 'resmi_daire', start: 'g6soguk',
  onceki: [
    ['Tapunun önünde bir fotoğraf: Zeynep ile Tuna Yapı’nın avukatı Kerem, yan yana.'],
    ['Fotoğrafı Zeynep’e uzattın: “Bu sizsiniz, değil mi?”', 'zeynep_sor'],
    ['Fotoğrafı Cemil Amir’e gönderdin. “Bu gece değil” dedi.', 'cemil_sor'],
    ['Fotoğrafı cebine koydun ve Zeynep’i izledin.', 'zeynep_sakla'],
    ['Yedi satış vaadinin yedisi de aynı noterde onaylanmış: Cengiz Aydemir.']],
  gorevler: [
    { id: 'e6_kuslik', ad: 'Altı yıllık küslük', alt: 'Bir istifa dilekçesi, bir noter, bir lokanta. Zincirin bir halkası Karaköy’de, bir halkası bir ağabeyde.',
      adimlar: [{ id: 'dilekce', ad: 'Zeynep’in dilekçesine karar ver' }, { id: 'hazir', ad: 'Notere hazır çık' }, { id: 'zarf', ad: 'Noterin çekmecesine bak' },
        { id: 'takip', ad: 'Kaçan noterin peşine düş' }, { id: 'lokanta', ad: 'Lokantada masayı süz' }], gerek: 3,
      odul: { set: 'e6_kuslik', guven: { zeynep: +1 }, not: 'Zeynep istifa dilekçesinin yırtık yarısını defterine yapıştırdı. Altına: “Bekliyor.”' } },
    { id: 'e6_yan', ad: 'Sevgili rolü', yan: true, alt: 'Bir eczacı, bir lokanta, bir rol. Rol bir yerde bitiyor mu?',
      adimlar: [{ id: 'zeynep', ad: 'Zeynep’in mesajına cevap ver' }, { id: 'rol', ad: 'Ilgaz’la masaya otur' }], gerek: 2,
      odul: { not: 'Hüsnü ertesi sabah tezgâha iki simit koydu. Birine “eczacı”, birine “polis” yazdı. Susamla.' } }],
  nodes: {

  g6soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
    [N, 'Gece. Bir telefon çalıyor. Arkada sirenler.'],
    [N, 'Nefes nefese bir kadın sesi: “Büro. Benim büro. Yanıyor.”'],
    [N, 'Masada yarım kalmış bir akşam yemeği, karşında gözlüklü biri, mumun alevi camında iki tane.'],
    [N, 'Bundan önce bir istifa dilekçesi, bir noter ve bir sahil yolu var. Sabah. Karakol.']],
    next: 'g1' },

  g1: { set: 'resmi_daire', bolum: 'Bölüm 6 · Altı Yıllık Küslük', on: ['zeynep', 'cemil'], lines: [
    [N, 'Komiser Zeynep’in masasında imzasız bir istifa dilekçesi var, kalemin kapağı açık. Dün öğrendiğin şey yüzünden: ağabeyi Kerem, Tuna Yapı’nın avukatı. Bir imza kadar uzakta bir son.'],
    [N, 'Saat yedi buçuk, karakol daha uyanmadı. Çay ocağında ilk demlik fokurduyor, numaratör yine sıfırda. En azından ona güvenebilirsin.'],
    [N, 'Zeynep’in odası küçük: dosya yığınları, bir kaktüs, ters çevrilmiş bir çerçeve. Zeynep dünkü kıyafetleriyle pencerenin önünde. Hiç eve gitmemiş.'],
    [N, 'Dün gece arabada sana “anlatacağım” demişti. Bu sabah seni kapıda karşılıyor, kapıyı arkandan kapatıyor ve dilekçeyi gösteriyor.', 'zeynep_sor'],
    [N, 'Dün gece fotoğrafı Cemil Amir’e de atmıştın. Bu sabah Zeynep seni çağırınca Cemil Amir kapının önünde nöbet tutar gibi bekliyor.', 'cemil_sor'],
    [N, 'Dün gece fotoğrafı kimseye göstermedin. Bu sabah Zeynep seni odasına çağırıyor ve ilk cümlesi seni yerinden oynatıyor.', 'zeynep_sakla'],
    ['zeynep', 'Selin Doğan dün gece sana bir fotoğraf yollamış. Bana da yolladı, bir saat sonra. Altına da yazmış: “Çaylak sizi korudu mu, bilmiyorum.”', 'zeynep_sakla'],
    ['zeynep', 'Korudun mu? Yoksa izledin mi?', 'zeynep_sakla'],
    [N, 'Zeynep çerçeveyi düzeltiyor: siyah beyaz bir fotoğraf. Üniformalı, gür bıyıklı bir adam, iki yanında kaşları çatık bir oğlan ve örgülü bir kız.'],
    ['zeynep', 'Babam. Komiser Necati Kaya. Otuz yıl bu şehirde polislik yaptı. Kalbi bir sabah nöbette durdu. Ben akademinin ikinci yılındaydım. Kerem hukukun üçüncü yılında.'],
    ['zeynep', 'Annem hastalandı. Uzun, pahalı bir hastalık. Babamın emekli maaşı, benim maaşım, Kerem’in stajyer parası. Yetmedi.'],
    ['zeynep', 'Bir gün borçların hepsi kapandı. Bir gecede. Kerem “bir iş buldum” dedi. Tuna Yapı. Behram Tuna annemin bütün hastane borcunu ödemiş.'],
      [N, 'Zeynep kalemin kapağını dişliyor.'],
    ['zeynep', 'Altı yıl önce öğrendim ki Kerem’in ilk işi, Fenerkapı’da on iki ailenin evden çıkarılmasıydı. Kâğıtlarını o hazırlamış.'],
    ['zeynep', '“Ya o, ya ben” dedim. Kerem bana annemin ilaç faturalarını gösterdi. Ben de kapıyı çarptım.'],
    [N, 'Zeynep kalemin kapağını dişlerinin arasına alıyor, sonra çıkarıp kapatıyor ve kalemi masaya bırakıyor.'],
    [N, 'Zeynep avluya bakıyor. Nöbetçi memur sigara içip dumanı saksılara üflüyor. Sardunyaların neden kuruduğu da çözüldü.'],
    ['zeynep', 'Kerem o gece bana bir şey söyledi. “Sen babamın kızısın, ben annemin oğluyum” dedi. Altı yıl bu cümleyi düşündüm. Hâlâ ne demek istediğini bilmiyorum.'],
    ['zeynep', 'Belki biliyorum. Babam ilkeli bir adamdı. İlkeleri annemin ilaçlarını ödemedi.'],
    ['zeynep', 'Annem iki yıl önce öldü. Cenazede yan yana durduk. Tek kelime etmedik. Dün gece altı yıl sonra ilk kez bana yazdı.'],
      [N, 'Zeynep defterine yeşil kalemle bir şey yazıyor, sonra üstünü çiziyor.'],
    ['zeynep', '“Kimin için çalıştığımı bilmiyorsun.” Bilmiyorum. Bildiğimi sanıyordum. Behram sanıyordum.'],
    ['zeynep', 'Bu dilekçe dün gece yazıldı. Ağabeyi ağın içinde olan bir komiser bu dosyaya bakmamalı. Müdür bunu duyarsa dosyayı elimden alır; almasın diye ben veriyorum.'],
    ['zeynep', 'Ama sen bana bak ve söyle. Bu dosyada kalayım mı, kalmayayım mı? Sen söylersen, inanırım.'],
    [N, 'Zeynep sana bakıyor. Bu sefer süzmüyor, ölçmüyor, tartmıyor; yalnızca bakıyor, ilk geceki çaylaktan daha genç bir yüzle, cevap bekleyerek.'],
    [N, 'Kahve soğumuş, masada yedi tane bardak halkası. Bütün gece kaç kere alıp bıraktığı belli. Kapının camında Cemil Amir’in şapkasının gölgesi. Bastonu pervaza bir kere vuruyor. Bekliyor.']],
    ipucu: 'İnanmak bir kapıyı açar, sınamak bir pencereyi. Zeynep ikisini de kabul edecek; ama hangisini seçtiğini unutmayacak.',
    choices: [
      { t: 'Dilekçeyi al, ikiye yırt: “Size inanıyorum komiserim. Kalın.”', to: 'g1b', set: 'zeynep_guven', adim: 'e6_kuslik.dilekce', guven: { zeynep: +2 } },
      { t: '“Kalın. Ama Kerem’le bir görüşme ayarlayın; ben de orada olayım.”', to: 'g1b', set: 'zeynep_test', adim: 'e6_kuslik.dilekce', guven: { cemil: +1 } }] },

  g1b: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Kâğıt yırtılırken ses beklenenden yüksek çıkıyor. İki parça, dört parça. Zeynep durdurmuyor. Bir süre susup kaktüsü bir parmak sağa itiyor. Bir şeyi düzeltmek için, herhangi bir şeyi.', 'zeynep_guven'],
    ['zeynep', 'Babam da böyle yapardı. Benim yazdığım kâğıtları yırtardı. “Daha iyisini yaz” derdi. Teşekkür ederim.', 'zeynep_guven'],
    [N, 'Zeynep başını sallayıp dilekçeyi katlıyor ve çekmecesine koyuyor; ne yırtıyor ne imzalıyor.', 'zeynep_test'],
    ['zeynep', 'Haklısın. Sevdiğin birine yavaş bakarsın, dedim sana. Bana da yavaş bak. Görüşmeyi ayarlarım. Bu hafta.', 'zeynep_test'],
    ['zeynep', 'Bir şeyi bil ama: Ağabeyim yalan söylerken kaşlarının arasındaki çizgi kaybolur. Doğruyu söylerken derinleşir. Bunu ondan başka bir tek ben bilirim. Şimdi sen de.', 'zeynep_test'],
    [N, 'Kapı açılıyor ve Cemil Amir Nuri Amca’nın yün kılıflı bastonuyla içeri giriyor; elinde üç ince belli bardak ve bir dosya var.'],
    ['cemil', 'Sabah sabah aile meselesi. Ben bunları çok gördüm. Çay iyi gelir. Dosya da.'],
    ['cemil', 'Noter Cengiz Aydemir. Savcılıktan çıkardım. On iki yıl önce bir disiplin soruşturması, kapatılmış. Oğlu üç kumarhane borcundan icralık. Geçen ay borçların hepsi kapanmış.'],
    ['cemil', 'Bir gecede. Tanıdık bir hikâye, değil mi komiserim?'],
    [N, 'Zeynep’in yüzü sertleşiyor, sonra yumuşuyor. Cemil Amir bunu onu kendine getirmek için söyledi. Bir gecede kapanan borçlar: Zeynep’in annesininki, noterin oğlununki, Saffet’in senetleri. Birinin cebi çok derin, borç kapatarak adam topluyor.'],
    [N, 'Tapudaki yedi kâğıdı ve tökezleyen ş’yi anlatıyorsun. Zeynep fotoğrafı büyütüp defterine yukarı kaymış bir ş çiziyor.', 'kagit_yanyana'],
    [N, 'Şükran Hanım’ın verdiği adres cebinde: Karaköy, eski bir han, ikinci kat, pirinç tabela.', 'noter_sor'],
    ['zeynep', 'Bugün notere gidiyorsun. Resmî değil. Bir vatandaş olarak. Bir kâğıt onaylatmak isteyen bir vatandaş.'],
    [N, 'Telefon çalıyor: Leyla Aksoy. Zeynep ekrana, sonra sana bakıyor, bir şey demiyor. Açıyorsun. Leyla’nın sesi bu saatte bile dinç, sıcak, emin.'],
    [N, 'Leyla: “Günaydın çaylak. Sarıyer’e gitmişsin. Melahat Hanım’a. Bütün sigorta camiası duydu, Selin Doğan’ın annesiymiş. Gazeteci kızla da tanışmışsın.”'],
    [N, '“Ortağına bir şey anlatmayacak mısın? Ben de sana bir şey anlatacağım: Sermet’in son iki ayda kimlerle görüştüğünü buldum. Bir isim var listede, ilgini çeker.”', 'leyla_ortak'],
    [N, '“Komiserine de söyledim, merak etme. Usulcü çaylak. Ama sen de bana bir şey söyle; ne buldun Sarıyer’de? Yaşlı bir kadının dolabında ne olabilir ki?”', 'leyla_zeynep'],
    [N, 'Zeynep defterine yeşil kalemle tek kelime yazıp çeviriyor: Dolap? Melahat Teyze kâğıtlarını dolabın kapağına iğneliyordu. Leyla bunu nereden biliyor?'],
    [N, 'Melahat Teyze’nin dolabındaki ekspertiz raporunu düşünüyorsun; kaşede Eksper L. Aksoy yazıyordu. Telefonu tutan elin bir an terliyor.', 'melahat_sigorta'],
    [N, '“Hadi çaylak. Bugün ne yapıyorsun? Belki yolumuz kesişir.”']],
    ipucu: 'Bir ortak her şeyi bilmek ister. Ona bir şey söylersen yarım saat sonra bir yerde bir çekmece kapanır; söylemezsen bir ortak kaybedersin.',
    choices: [
      { t: '“Bugün Karaköy’e, bir notere gidiyorum. Cengiz Aydemir. Tanır mısınız?”', to: 'g2', set: 'leyla_bilgi', guven: { zeynep: -1 } },
      { t: '“Sarıyer’de bir şey yoktu. Yaşlı bir kadın, bir fincan çay. Bugün masa başıyım.”', to: 'g2', set: 'leyla_yalan', guven: { zeynep: +1 } }] },

  g2: { set: 'resmi_daire', on: ['zeynep', 'cemil'], lines: [
    [N, 'Telefonun öbür ucunda bir saniyelik sessizlik, sonra Leyla’nın gülüşü.', 'leyla_bilgi'],
    [N, 'Leyla: “Cengiz mi? Herkes tanır. Bir zamanlar çok titiz bir adamdı. Dikkatli ol, oğlu kumarbaz, kendisi korkak. Korkaklar ısırır.”', 'leyla_bilgi'],
    [N, '“Öğleden sonra ararım seni. Bulduklarını konuşuruz.”', 'leyla_bilgi'],
    [N, 'Telefon kapanıyor. Zeynep sana bakıyor; kaşlarını kaldırmıyor, yalnızca yeşil kalemle kendi defterine bir şey not ediyor.', 'leyla_bilgi'],
    [N, '“Masa başı mı? Sen mi? Peki çaylak. İnandım. Öğleden sonra ararım.”', 'leyla_yalan'],
    [N, 'Telefon kapanıyor. Leyla “inandım” derken sesi bir nota bile inmemişti. Zeynep: “Yalan söylemeyi biliyorsun. İyi. Az kullan.”', 'leyla_yalan'],
    [N, 'Zeynep defterine bir çizgi daha çekiyor. Sonra bir iki saniye ellerini yüzüne kapatıyor. İnince yine komiser yüzü.'],
    ['zeynep', 'Leyla’yı bugün ben arayacağım. Kartvizitini sormayacağım. Bakalım kendisi söyleyecek mi.'],
    ['cemil', 'Ben arabayla gelirim, hanın önünde beklerim. Bu bacakla merdiven çıkamam ama sokak benim.'],
    [N, 'Cemil Amir bacağına bakıp yüzünü buruşturuyor. Nuri Amca’nın bastonu yere iki kez vuruyor; ikisinde de karar vermiş bir adamın sesi gibi.', 'cemil_yardim'],
    ['zeynep', 'Ben burada kalıyorum. Müdür dokuzda gelecek. Onu oyalamam lazım. Dosyanın açık olduğunu ona her sabah yeniden kanıtlamam lazım.'],
    [N, 'Zeynep kapıyı açarken bir an duruyor ve sana değil, kapının camına bakarak konuşuyor.'],
    ['zeynep', 'Babam da bir kere bir noter yakalamıştı. Dosyayı mühürle kapatırdı. Mühürlü dosyayı açmak, kasayı açmaktan zordur, derdi. Mühüre bak.']], next: 'g2b' },

  g2b: { set: 'sokak', bolum: 'Sahil Yolu · 10.20', on: ['cemil'], lines: [
    [N, 'Ekip minibüsü sahil yolunda. Cemil Amir direksiyonda, kötü bacağı yüzünden tuhaf oturmuş, her viteste dişlerini sıkıyor. Kaputta, sileceğin dibinde peçeteye sarılı çay bardağı. Minibüsün uğur böceği.'],
    ['cemil', 'Necati Kaya’yla on yıl aynı ekipte çalıştım. Zeynep’in babası. Kimseye söylemez, ben de söylemem. Sana söylüyorum.'],
    ['cemil', 'Necati çay içmezdi. Ayran içerdi, kışın bile. Bir gün bir kuyumcu soygununda bütün gece bekledik, sabah bana bir şişe ayran uzattı. “Çay seni uyutmaz Cemil, ayran uyutmaz, korku uyutmaz” dedi.'],
    ['cemil', 'O gece bir şey öğrendim. Polis uyanık kalmak için bir şeye ihtiyaç duymaz. Uyanık kalır, çünkü sabah birinin kapısı çalınacak.'],
    [N, 'Kırmızı ışıkta Cemil Amir camı indirip iki simit alıyor. Parayı verene kadar simitçi uzaklaşmış. Bu mahallede simit parayla değil sabırla ödeniyor.'],
    ['cemil', 'Zeynep küçükken karakola gelirdi. Babasının masasının altında oturur, kalemlerin kapağını ısırırdı. Hâlâ ısırıyor, görmüşsündür.'],
    ['cemil', 'Kerem de gelirdi. O masanın altına girmezdi. Babasının masasının başına geçer, dosyaları okurdu. Sekiz yaşında. İkisi de babalarından bir şey aldı. Biri kalemi, biri kâğıdı.'],
    [N, 'Işık yeşile dönüyor. Cemil Amir vitese uzanırken yüzünü buruşturuyor, sonra sesini hiç yükseltmeden devam ediyor.'],
    ['cemil', 'Ben Kerem’i suçlamam çaylak. Ama affetmem de. Annesinin ilaç parası için yapılan iş, bir başka annenin evini almak için yapılmaz. Bunu Necati ona söylerdi. Söyleyemedi.'],
    [N, 'Karaköy: vinçler, yeni oteller, arada sıkışmış eski hanlar. Bir hanın cephesinde dev afiş: Tuna Yapı. Burada yeni bir hayat. Altında yaşlı bir kadın maydanoz satıyor. Afiş ona bakmıyor, o da afişe.'],
    ['cemil', 'Sen notere çık. Ben aşağıda, köşede beklerim. Bir şey olursa telsiz. Telsiz çekmezse bağır. Bağırmayı da unutma; çaylaklar hep bağırmayı unutur.']], next: 'g6kanit' },

  // Mini oyun (kanıt): Cemil Amir çaylağa notere neyle girdiğini sorar.
  g6kanit: { set: 'sokak', on: ['cemil'], lines: [
    ['cemil', 'Dur. Notere neyle giriyorsun? Bir noter kâğıttan korkmaz. Kendi mührünü görünce korkar.'],
    [N, 'Cemil Amir minibüsün motorunu kapatıyor. Cebindeki boş bardağı torpidoya koyuyor ve bekliyor.']],
    ipucu: 'Cemil Amir bir noterin neyden korktuğunu söyledi. Elindekilerden hangisi doğrudan o adamı gösteriyor?',
    oyun: { tur: 'kanit', kim: 'cemil', soru: 'Cemil Amir’e ne gösteriyorsun?', esyalar: [
      { id: 'muhur', delil: 'noter_muhur', sonuc: 'dogru', tepki: '“Yedi onay, yedi mühür, hiçbir imza sahibi noteri hatırlamıyor.” Cemil Amir başını sallıyor. “Bununla gir. Masaya bunu koy, başka bir şey koyma.”' },
      { id: 'egri', delil: 'egri_s', sonuc: 'yanlis', tepki: 'Cemil Amir kayık ş’ye bakıyor. “Bu daktiloyu gösterir” diyor. “Daktilo kâğıt yazar, mühür basmaz. Cebinde dursun, sırası gelir.”' },
      { id: 'adres', delil: 'yedi_adres', sonuc: 'yanlis', tepki: '“Seyir defteri tekneciyi gösterir. Noter tekneye binmez çaylak. Midesi bulanır.”' },
      { id: 'tas', delil: 'cam_tas', sonuc: 'yanlis', tepki: '“Cam taş taşçıyı gösterir. Noter taştan anlamaz. Anlasaydı noter olmazdı.”' },
      { id: 'simit', ad: 'Kırmızı ışıktaki simit', t: 'Cemil Amir’in aldığı iki simitten biri. Parası hâlâ ödenmedi.', sonuc: 'komik', tepki: 'Simidi uzatıyorsun. Cemil Amir alıp ısırıyor. “Bu da delil” diyor. “Açlığa karşı.”' }],
      sonucMetni: { dogru: 'Cemil Amir torpidodan bardağı alıp cebine koyuyor. “Hadi” diyor. “Ben köşedeyim.”', yanlis: 'Cemil Amir bir şey demiyor. Bardağı torpidoda bırakıyor. Bu iyiye işaret değil.', komik: 'Cemil Amir simidin yarısını sana geri veriyor. “Yolda ye. Notere aç girilmez.”' } },
    choices: [
      { t: 'Notere mührün izini götürüyorsun.', to: 'g3', sonuc: 'dogru', set: 'g6_noter_hazir', guven: { cemil: +1 }, adim: 'e6_kuslik.hazir' },
      { t: 'Notere ne götüreceğinden emin değilsin.', to: 'g3', set: 'g6_noter_bos' }] },

  g3: { set: 'avukat_burosu', bolum: 'Beşinci Noterlik · Karaköy · 11.00', on: ['cengiz'], lines: [
    [N, 'Karaköy’de eski bir han. Oyulmuş taş basamaklar, merdiven boşluğunda kahve ve rutubet kokusu.'],
    [N, 'Cebinde yedi onayın fotokopisi: yedisinde aynı mühür. Masadaki otuz yıllık mühre bakıyorsun. O da sana bakıyor gibi.', 'g6_noter_hazir'],
    [N, 'Cebinde bir sürü kâğıt var ama hangisini masaya koyacağını bilmiyorsun. Cemil Amir aşağıda, köşede bekliyor.', 'g6_noter_bos'],
    [N, 'İkinci katta pirinç bir tabela var: Beşinci Noterlik. Harfleri cilalanmaktan aşınmış; Noter kelimesinin “o”su neredeyse silinmiş.'],
    [N, 'İçerisi eskiden zengin bir yazıhaneymiş: ceviz lambri, yeşil camlı kitaplıklar. Şimdi lambride nem, camlarda çatlak.'],
    [N, 'Bekleme sırasında bir araba satışı için gelmiş el ele bir genç çift ve bir vekâletname için şapkasını dizinde tutan yaşlı bir adam oturuyor.'],
    [N, 'Kâtibin masasında sararmış bir takvim ve bir fotoğraf: genç bir Cengiz Aydemir, kucağında bebek, gülüyor. Yanında yarısı içilmiş soğuk çay.'],
    [N, 'Kâtip kız el yazısı bir numara veriyor: yedi. Bu sayı seni takip ediyor: yedi taş, yedi ev, yedi kâğıt. Saçma. Yine de numarayı avucunda sıkıyorsun.'],
    [N, 'Camlı kapının arkasında Noter Cengiz Aydemir: iri, yorgun, gri bıyık, gri takım, gözlüğü boynunda zincirde. Masada mühürler ve açık bir mendil kutusu.'],
    [N, 'Mendil kutusundan bir mendil çekip alnını siliyor; hava serin, ama alnı ıslak.'],
    [N, 'Masanın sağ köşesinde kahverengi zarflar üst üste duruyor; alttakiler eskimiş, üsttekiler yeni. Hiçbirinin üstünde adres yok.'],
    [N, 'Kâtip kız numaranı söylüyor: yedi. Ayağa kalkıp camlı kapıdan giriyorsun.'],
    [N, 'Noter başını kaldırıyor, yüzünden bir şey geçiyor. Seni tanıyor. Sonra gözlüğünü takıp mührü bir santim kendine çekiyor.']],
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
    [N, 'Alt çekmece aralık. Dipte tozda iki taze iz: yakın zamanda boşaltılmış iki deste kâğıt. Biri yarım saat önce boşaltmış, telefon kapandıktan hemen sonra. Ama arka kenara sıkışmış tek bir kahverengi zarf kalmış. Aceleyle boşaltan el görmemiş.', 'leyla_bilgi'],
    [N, 'Masanın alt çekmecesi aralık. İçinde deste deste kahverengi zarf var; kimsenin dokunmadığı, yıllardır biriken bir arşiv gibi.', 'leyla_yalan'],
    [N, 'Bir zarf çekiyorsun, içinde iki kâğıt: titrek imzalı, üstü bomboş bir rehin formu ve daktiloyla bir satış vaadi taslağı.'],
    [N, 'Zarfı burnunun hizasına kaldırmadan önce bir koku seni karşılıyor; kâğıttan değil, zarfın kendisinden. Hafif, temiz, sabun gibi.'],
    [N, 'Masanın üstündeki mühürlerden biri ötekilerden yeni; sapı parlak, lastiği temiz, yanındaki ıstampanın mor mürekkebi taze. Ötekiler tozlu.'],
    [N, 'Dışarıda martı. Kâtip kız telefonda üçüncü kere “Noter bey müsait değil” diyor. Koridorda bir musluk açılıp kapanıyor. Bir dakikan var, belki daha az.']],
    ipucu: 'Bir zarf iki şey anlatır: içindeki yazı kimin elinden çıktığını, dışındaki koku kimin elinden geçtiğini. İkisine birden vaktin yok.',
    choices: [
      { t: 'Zarfı yüzüne yaklaştır, gözlerini kapat, kokla', to: 'g4', set: 'zarf_kokla', adim: 'e6_kuslik.zarf', delil: 'lavanta' },
      { t: 'Taslağı ışığa tut, harflere bak, fotoğrafını çek', to: 'g4', set: 'zarf_harf', adim: 'e6_kuslik.zarf', delil: 'egri_s', guven: { zeynep: +1 } }] },

  g4: { set: 'avukat_burosu', on: ['cengiz'], lines: [
    [N, 'Gözlerini kapatıyorsun: kâğıt, toz, mürekkep ve altında inatla bir çamaşır dolabı kokusu. Lavanta. Kafede Leyla’yla gelen koku, müdürün spreyi, Rıza Reis’in çamaşır dolabı. Koku delil mi? Avukat güler. Sen gülmüyorsun. Fotoğrafını çekip zarfı poşete koyuyorsun.', 'zarf_kokla'],
    [N, 'Taslağı ışığa tutuyorsun: işbu, satış, şerh. Ş yine yukarıda. Tapudaki yedi kâğıdın aynı ş’si. Henüz imzasız, sıradaki bir ev için hazırlanmış.', 'zarf_harf'],
    [N, 'Taslakta adres boş. Sadece bir semt yazılıp üstü çizilmiş: Fenerkapı. Zeynep’in ağabeyinin on iki aileyi çıkardığı semt. Defterde de var.', 'zarf_harf'],
    [N, 'Arka kapı açılıyor, noter elinde bir havluyla giriyor. Seni çekmecesine eğilmiş görüyor. Bir saniye ikiniz de donuyorsunuz. Yüzü griden beyaza dönüyor.'],
    [N, 'Noterin gözü sana, zarfa, sonra masadaki otuz yıllık mühre gidiyor. Uzanacak gibi oluyor, uzanmıyor. Bir insanın kendi mührünü bırakıp kaçtığını ilk defa görüyorsun.'],
    [N, 'Form elinden düşüyor. O ağır beden akla gelmeyecek bir hızla arka merdivene fırlıyor. Yaşlı bir adam şapkasını düşürüyor, kâtip kız çığlık atıyor. Noterlik tarihinde bu kadar heyecan görülmemiştir.'],
    [N, 'Arka merdivenin taş basamakları aşağıya, hanın arka avlusuna iniyor. Aşağıdan bir kapının gürültüyle açıldığını duyuyorsun.']], next: 'g5' },

  g5: { set: 'sokak', bolum: 'Karaköy · Ara Sokaklar · 11.25', mood: 'gergin', on: ['cengiz', 'cemil'], sure: 8, lines: [
    [N, 'Hanın arka kapısı dar bir sokağa açılıyor: hırdavatçılar, halatçılar, kaldırıma taşmış kasalar.'],
    [N, 'Noter Cengiz önde koşuyor; koşmayı bilmeyen bir adamın koşusu, omuzları önde, bacakları geride, bir eliyle göğsüne bastırdığı deri bir çanta.'],
    [N, 'Noter halat kangallarına takılıp sendeliyor, düşmüyor. Bir hamal kenara çekiliyor, noter sıyrılıyor. Otuz adım arkasındasın, yirmi beş.'],
    [N, 'Kahvecinin önünde tavla oynayan iki amca: “Koş beyim, koş!” Kime, belli değil. Bir balıkçı kasasına basıyorsun, uskumrular kaldırıma saçılıyor. Satıcı arkandan küfrediyor, sonra gülüyor.'],
    [N, 'Noterin çantasından bir kâğıt düşüyor ve rüzgâr onu bir halatçının kangallarının arasına sürüklüyor. Eğilip almıyorsun; gözün noterde.'],
    [N, 'Sokağın ucunda Cemil Amir’in minibüsü. Cemil Amir kapıyı açmış, elinde baston, noteri görüyor.'],
    ['cemil', 'Cengiz! Dur, kendini yorma! Kalbin dayanmaz!'],
    [N, 'Noter Cemil Amir’i görünce sola, bir pasajın ağzına dönüyor. Pasajın sonu deniz tarafına, iskeleye çıkıyor; iskelede bir vapur yanaşmak üzere.'],
    [N, 'Yakalayabilirsin, noterin nefesi kesilmiş. Ama koşarken telefonda bir numara tuşluyor. Kime koşuyor? Bırakırsan göreceksin, tutarsan konuşturacaksın.'],
    [N, 'Pasajın girişindeki simitçi seni ve noteri görüp tezgâhını kenara çekiyor; yol açık.']],
    ipucu: 'Tutulan bir adam ne biliyorsa onu anlatır. Bırakılan bir adam ise koştuğu yere seni götürür; ama oraya varınca tutamayabilirsin.',
    choices: [
      { t: 'Hızlan, pasajın ortasında çantasından yakala', to: 'g5b', set: 'noter_yakaladi', adim: 'e6_kuslik.takip', guven: { cemil: +1 } },
      { t: 'Yavaşla, mesafeyi koru; kime koştuğunu gör', to: 'g5b', set: 'noter_takip', adim: 'e6_kuslik.takip', varsayilan: true, guven: { zeynep: +1 } }] },

  g5b: { set: 'sokak', mood: 'gergin', on: ['cengiz', 'cemil?noter_yakaladi', 'kerem?noter_takip'], lines: [
    [N, 'Pasajın ortasında, bir saatçinin önünde çantanın sapını yakalıyorsun. İkiniz birden vitrine çarpıyorsunuz, bütün saatler titriyor. Noter yere çöküyor, çantanın ağzı açılıyor.', 'noter_yakaladi'],
    [N, 'Çantada mühürler, pasaport, bir tomar para ve koyu yeşil kadife bir kese. Sermet’in arabasındakinin ikizi. İçinden bir taş düşüyor. Yeşil ama cam kadar temiz değil. Işığa tutunca içinde sis, minik otlar. Bir bahçe. Bu gerçek zümrüt.', 'noter_yakaladi'],
    ['cengiz', 'Benim değil! Benim değil o! Bana verdiler. Borcumu kapattılar, üstüne bunu verdiler. “İhtiyacın olursa sat” dediler. Satamadım. Korktum.', 'noter_yakaladi'],
    ['cengiz', 'Kim mi? Bilmiyorum! Yüzünü hiç görmedim. Zarflar geliyordu. Vedat getiriyordu. Bir kere telefonda bir ses duydum. Bir hanım. Kibar, eski İstanbul ağzı. “Cengiz Bey, mührünüz çok kıymetli” dedi.', 'noter_yakaladi'],
    ['cengiz', 'Hanımefendi derlerdi. Hanımefendi. Ben yalnızca mühür bastım. Mühür basmak suç mu?', 'noter_yakaladi'],
    ['cemil', 'Kimsenin yüzünü görmeden yedi evin mührünü bastın Cengiz. Suç değilse ne?', 'noter_yakaladi'],
    [N, 'Cemil Amir pasajın ağzında, bastonuna yaslanmış, nefes nefese. Noterin önüne çömelemiyor; yukarıdan, eski bir dostun kızgınlığıyla bakıyor.', 'noter_yakaladi'],
    [N, 'Yavaşlıyorsun. Noter iskeleye çıkıp arkasına bakıyor, seni görmüyor. Telefona bir şey deyip iskeledeki siyah bir arabaya yürüyor. Arka kapı açılıyor.', 'noter_takip'],
    [N, 'Arka koltukta lacivert bir takım elbise ve kaşlarının arasında o çizgi: Avukat Kerem.', 'noter_takip'],
    [N, 'Arabadaki Kerem. Noteri içeri çekmiyor, kapıyı tutup kısa ve sert konuşuyor. Noter çantayı uzatıyor, Kerem eliyle geri itiyor. Noter yanaşan vapura koşuyor, araba gidiyor.', 'noter_takip'],
    [N, 'Fotoğraf çekiyorsun: plaka, Kerem’in yüzü, noterin sırtı. Vapur kalkıyor, noter güvertede çantasını göğsüne bastırmış.', 'noter_takip'],
    [N, 'Cemil Amir noterin koluna girip bastonunu sana uzatıyor. Noter omzuna yaslanıp ağlıyor. Pasajdaki bütün saatler on bir buçuğu vuruyor. Alkışlar gibi.', 'noter_yakaladi'],
    [N, 'Taşı güneşe tutuyorsun. Nuri Amca ne derdi, biliyorsun: içinde bahçe var, bu taş yalan söylemiyor. Gerdanlıktan kaybolan yedi taştan biri. Borcun üstüne ödül ya da sus payı.', 'noter_yakaladi'],
    [N, 'Pasajın sonundaki simitçi tezgâhını yeniden yerine itiyor ve sana bakıp başını sallıyor; ne olduğunu bilmeden bir şeyi onaylıyor.', 'noter_takip'],
    [N, 'Cemil Amir’e telsizden haber veriyorsun. Minibüs iskeleye geldiğinde araba yok. Cemil Amir fotoğraflara bakıp uzun süre konuşmuyor.', 'noter_takip'],
    ['cemil', 'Necati’nin oğlu. Bir noterin çantasını geri itiyor. Almıyor. Bu ne demek çaylak, bilmiyorum. Ama Necati’nin oğlu bir şeyi geri itti, bunu not al.', 'noter_takip'],
    [N, 'Telefonun titriyor: Zeynep. O daha bir şey söylemeden sesinin titrediğini duyuyorsun.'],
    [N, 'Zeynep: “Müdür dosyayı istedi. Verdim. Bir kopyasını. Aslı bende. Sen nerdesin?”'],
    [N, 'Anlatıyorsun: gerçek taşı ve hanımefendiyi. Zeynep susuyor.', 'noter_yakaladi'],
    [N, 'Anlatıyorsun: siyah arabayı ve arka koltuktaki takım elbiseyi. Zeynep o kadar uzun susuyor ki hattın düştüğünü sanıyorsun.', 'noter_takip'],
    [N, 'Zeynep’in arkasında bir kapı sesi, müdürün boğuk sesi. Zeynep telefonu kapatıp bir şey söylüyor, sonra sana dönüyor. Sesi bir ton alçalmış.'],
    [N, '“Müdür kapımda. Dosyanın kopyasını okumuş. Sana bir soru sordu: Çaylak bugün nerede? Dedim ki çaylak masa başında. İnandı mı, bilmiyorum.”'],
    [N, '“Bu akşam bir şey var. Selin Doğan aradı. Behram Tuna bu akşam Kıyı Lokantası’nda yemek yiyecekmiş, Müdür Hikmet’le. Bir de avukatıyla.”'],
    [N, '“Ben gidemem. Beni tanırlar. Sen de tek başına gidemezsin, bir masada tek başına oturan polis gibi görünürsün.”'],
    [N, '“Bir masada iki kişi oturursa kimse bakmaz. Kimi götüreceğini biliyorsun.”']], next: 'g5c' },

  g5c: { set: 'sokak', bolum: 'Çınaraltı · Eczanenin Önü · 18.40', on: ['ilgaz', 'husnu'], lines: [
    [N, 'Akşamüstü, Çınaraltı. Kuyumcunun vitrinine kalın bir tahta çakılmış, biri üstüne tebeşirle bir kedi çizmiş. Mahallenin sokak sanatı da vakaya katıldı.'],
    [N, 'Hüsnü’nün tezgâhında akşam simitleri, tüpün üstünde demlik var. Hüsnü seni görünce önlüğünü silkeleyip bıyığının altından sırıtıyor.'],
    ['husnu', 'Geldin mi evlat? Eczaneye mi? Hep eczaneye. Bu mahallede hiç kimse bu kadar hasta olmadı.'],
    [N, 'Ilgaz eczanede rafları düzeltiyor. Zil çınlıyor, dönüp bakıyor. Elindeki kutu havada kalıyor, sonra yanlış rafa konuyor.'],
    ['ilgaz', 'Mideye mi, başa mı, uykuya mı? Yüzünden üçü de belli.'],
    [N, 'Tezgâhta koca bir kâğıt kayık filosu, otuz tane falan. Ilgaz baktığını görünce hepsini tezgâhın altına süpürüyor. Birkaçı düşüyor, topluyorsun. Donanma kurtarıldı.'],
    [N, 'Söyleyeceğin şey basit: bu akşam bir lokanta, bir masa, bir görev. Ama cümle başka yerden başlamak istiyor. Dışarıdan Hüsnü bağırıyor: “Çaylak eczacıyı yemeğe çağırıyor galiba!” Kimse ona sormadı.'],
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
    [N, 'Sokak lambaları yanıyor. Çıkmazın ağzında tekir oturuyor, önce sana, sonra eczaneye bakıyor. Onaylıyor gibi. Simitten bir parça bırakıyorsun. Koklamıyor bile, peynir bekliyor.']], next: 'g6zeynep' },

  // Mini oyun (sohbet): lokantaya giderken Zeynep yazıyor.
  g6zeynep: { set: 'sokak', on: [], lines: [
    [N, 'Lokantaya yürürken telefonun titriyor. Zeynep. Mesajlarında bile nokta var.']],
    ipucu: 'Zeynep bir masadan söz ediyor ama aklı o masadaki bir kişide. Ona verdiğin söz, akşam neye bakacağını belirler.',
    oyun: { tur: 'sohbet', kim: 'zeynep', soru: 'Zeynep yazıyor.', akis: [
      ['zeynep', 'Yedide çıktım. Müdür hâlâ odasında. Koridor lavanta kokuyor.'],
      ['zeynep', 'Kimi götürüyorsun?'],
      { secenek: [
        { t: 'Ilgaz’ı.', y: 1, cevap: [['zeynep', 'Eczacı. İyi. Eczacılar sakin olur.']] },
        { t: 'Söylemem, gizli operasyon.', y: 0, cevap: [['zeynep', 'Gizli operasyonu bana gizleme. Ilgaz’dır.']] }] },
      ['zeynep', 'Kerem de o masada olacak.'],
      ['zeynep', 'Yalan söylerken kaşlarının arasındaki çizgi kaybolur. Doğruyu söylerken derinleşir. Sadece bunu izle.'],
      { secenek: [
        { t: 'Çizgiyi izlerim komiserim.', y: 1, sonuc: 'cizgi', cevap: [['zeynep', 'Söz verme. İzle.']] },
        { t: 'Ağabeyinizle konuşmamı ister misiniz?', y: 0, sonuc: 'konus', cevap: [['zeynep', 'Altı yıldır ben konuşmuyorum. Sen bilirsin.']] },
        { t: 'Bu iş size fazla yakın komiserim.', y: -1, sonuc: 'uzak', cevap: [['zeynep', 'Biliyorum. O yüzden sen gidiyorsun.']] }] }],
      sonucMetni: { cizgi: 'Zeynep bir şey daha yazıyor, siliyor. Ekranda yalnızca “İyi akşamlar.” kalıyor.', konus: 'Zeynep “Okundu.” Sonra hiçbir şey.', uzak: 'Zeynep çevrimdışı. Son görülme: şimdi.' } },
    choices: [
      { t: 'Kerem’in kaş çizgisini izleyeceksin.', to: 'g6', sonuc: 'cizgi', set: 'g6_zeynep_cizgi', guven: { zeynep: +1 }, adim: 'e6_yan.zeynep' },
      { t: 'Kerem’le konuşmayı düşünüyorsun.', to: 'g6', sonuc: 'konus', set: 'g6_zeynep_konus', adim: 'e6_yan.zeynep' },
      { t: 'Zeynep’i işin dışında tuttun.', to: 'g6', set: 'g6_zeynep_uzak' }] },

  g6: { set: 'kafe', bolum: 'Kıyı Lokantası · 20.30', on: ['ilgaz'], lines: [
    [N, 'Kıyı Lokantası suyun dibinde: beyaz örtüler, mumlar, karanfil, sessiz garsonlar. Karşı kıyının ışıkları suda titriyor.'],
    [N, 'Ilgaz karşında: lacivert ceket, beyaz gömlek, gözlük. Saçına bir şey yapmış, ne olduğunu söyleyemiyorsun. Kapıda ikiniz de iki saniye fazla bakmıştınız. Garson kurtarmıştı.'],
    ['ilgaz', 'Bir polis bana “sevgilim rolü yapar mısın” diye mesaj attı. Ömrümde aldığım en tuhaf reçete. Eczanede kimseye söylemedim. Patron sordu, “nöbet değişimi” dedim.'],
    [N, 'Vapurda korkuluğun üstünde elini senin elinin yanına koymuştu ve arada bir parmak kalmıştı. Bu akşam masanın üstünde o parmak yine arada.', 'ilgaz_sir'],
    [N, 'Vapurda “üniforma yakışıyor” diye şaka yapmıştın. Ilgaz bu akşam sana bakıp kaşını kaldırıyor: “Ceket de yakışıyor. Bunu şaka sanma.”', 'ilgaz_saka'],
    [N, 'Ilgaz’ın parmağında martı ısırığının küçük, kırmızı izi hâlâ duruyor; bir yara bandı bile yapıştırmamış. Neden yapıştırmadığını sormuyorsun.', 'ilgaz_marti'],
    [N, 'Lokanta tıklım tıklım. Bir masada doğum günü, mum sönerken alkış. Başka masada iki yaşlı kadın aynı tatlıyı konuşmadan yiyor.'],
    [N, 'Garson masanıza bir sepet sıcak ekmek ve üstünde kekik yüzen bir kâse zeytinyağı bırakıyor. Ilgaz ekmeği koparıp kokluyor, ama yemiyor.'],
    [N, 'Üç masa ötede, en güzel köşede üç adam. Biri iri, altmışlarında, kır saç, ağır saat. Kahkahası lokantanın öbür ucuna varıyor: inşaat patronu Behram Tuna.'],
    [N, 'Behram konuşurken eliyle havaya önce bir kule, sonra bir tane daha çiziyor; parmakları kalın, ama hareketleri bir mimarınki kadar ince.'],
    [N, 'Masada bir şişe şarap ve üç kadeh var: Behram’ınki boş, müdürünki yarım, Kerem’inki dolu ve dokunulmamış.'],
    [N, 'Behram’ın yanında mendiliyle Müdür Hikmet. Behram’ın her şakasına bir saniye geç gülüyor, gülerken dudağını mendille siliyor. Gecikmeli kahkaha bandı.'],
    [N, 'Üçüncüsü masanın ucunda, Behram’ın sağında: lacivert takım, koyu kestane saç ve kaşlarının arasında o çizgi. Avukat Kerem; yemeğine dokunmamış.'],
    ['ilgaz', 'Bizi görmesinler istiyorsan bana bakman lazım. Onlara değil. Bana.'],
    [N, 'Ilgaz ekmeği bölüp yarısını sana uzatıyor. Göz ucuyla salonu süzmek için bir dakikan var; ekmek bitene kadar.']], next: 'g6ara' },

  // Mini oyun (ara): lokantada üç adamın masası, göz ucuyla.
  g6ara: { set: 'kafe', on: [], lines: [
    [N, 'Ekmeği yavaş çiğniyorsun. Gözlerin Ilgaz’ın omzunun üstünden salona kayıyor.']],
    ipucu: 'Bir lokanta müdavimini defterinden, duvarından ve şoförünün oturduğu yerden ele verir.',
    oyun: { tur: 'ara', soru: 'Ekmek bitmeden lokantayı göz ucuyla süz.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında rezervasyon defteri açık: “Tuna, üç kişi, köşe masa, her perşembe.” Her perşembe.' },
        { yer: 'duvar', ad: 'Tuğla duvar', t: 'Duvarda çerçeveli bir fotoğraf: Behram ile müdür, bir açılış kurdelesi, ikisinin elinde aynı makas.' },
        { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburede müdürün şoförü ayran içiyor. Ceketinden lavanta kokusu geliyor. Arabada da sprey var demek.' },
        { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Tahtada: “Günün balığı: sormayın.” Sormuyorsun.' },
        { yer: 'fanus', ad: 'Pasta fanusu', bos: true, t: 'Fanusta bir doğum günü pastası, üstünde tek mum. Biri bu akşam bir yaş büyüyor, biri bir dosya kapatıyor.' },
        { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Küçük bir deniz resmi. Altında imza: “Hikmet.” Müdürün adı da Hikmet. Bu şehirde çok Hikmet var.' }],
      sonucMetni: { tamam: 'Ekmeğin son lokması. Defterine iki kelime yazıyorsun, masanın altında, Ilgaz’ın dizine yaslayarak.', eksik: 'Ekmek bitti. Ilgaz “Bana bakacaktın” diyor. Haklı.' } },
    choices: [
      { t: 'Masanın düzenini çıkardın.', to: 'g6m', sonuc: 'tamam', set: 'g6_lokanta_tam', adim: 'e6_kuslik.lokanta' },
      { t: 'Salon sana bir şey söylemedi.', to: 'g6m', set: 'g6_lokanta_eksik' }] },

  g6m: { set: 'kafe', on: ['ilgaz'], lines: [
    [N, 'Garson menüleri getiriyor. Ilgaz menünün üstünden sana bakıyor; gözlüğünün camında mumun alevi iki küçük nokta.']],
    ipucu: 'Bir rol ya iyi oynanır ya hiç. İyi oynarsan masadaki herkes inanır, belki sen de. Mesafede kalırsan gözün her şeyi görür, kalbin bir şeyi kaçırır.',
    choices: [
      { t: 'Ilgaz’ın elini masanın üstünde tut: “Ne yiyelim sevgilim?”', to: 'g6b', set: 'ilgaz_cift', adim: 'e6_yan.rol', guven: { ilgaz: +1 } },
      { t: 'Menüyü kaldır, gözünü masadan ayırma: “Sen sipariş ver. Ben bakıyorum.”', to: 'g6b', set: 'ilgaz_bar', adim: 'e6_yan.rol', guven: { zeynep: +1 } }] },

  g6b: { set: 'kafe', on: ['ilgaz', 'behram', 'mudur', 'kerem'], lines: [
    [N, 'Ilgaz’ın eli bir an kasılıyor, sonra gevşiyor; parmakları senin parmaklarının arasına kendiliğinden, sanki bu yolu daha önce yürümüş gibi yerleşiyor.', 'ilgaz_cift'],
    [N, 'Masanın ucunda Kerem. Zeynep’in tarifi aklında. Kerem Behram’ın şakasına gülümserken kaşlarının arasındaki çizgi kayboluyor.', 'g6_zeynep_cizgi'],
    [N, 'Kerem bir an sana bakıyor. Zeynep’in çaylağını tanıyor. Konuşmak için bir bahane arıyorsun.', 'g6_zeynep_konus'],
    [N, 'Zeynep’in son mesajı aklında: “O yüzden sen gidiyorsun.” Kerem’e bakmamaya çalışıyorsun.', 'g6_zeynep_uzak'],
    ['ilgaz', 'Levrek. İki levrek. Bir de... Bir de ne istiyorsan sevgilim.', 'ilgaz_cift'],
    [N, '“Sevgilim” kelimesi Ilgaz’ın ağzında sakız gibi takılıyor. Garson gülümsüyor. Sen elini çekersen her şey bitecekmiş gibi kıpırdamıyorsun.', 'ilgaz_cift'],
    [N, 'Ilgaz iki levrek sipariş edip ekmek ufalamaya başlıyor. Senin baktığın yere bakmamaya çalışıyor.', 'ilgaz_bar'],
    ['ilgaz', 'Sen işini yap. Ben ekmeği yiyeyim. Bir sevgili rolünde bu da olur, değil mi? Biri bakar, biri yer.', 'ilgaz_bar'],
    [N, 'Uzun masadan Behram’ın sesi geliyor; rüzgâr denizden esiyor ve sözleri sana kadar taşıyor.'],
    ['behram', 'Sermet’in işi bitti Hikmet. Bitti. Hanımefendi yeni birini bulur. Her zaman bulur. Benim derdim inşaat, gerisini sormam.'],
    ['mudur', 'Ben de sormam. Ama payımı unutmayın Behram Bey. Bu dosya kapanırsa benim sayemde kapanacak.'],
    [N, 'Hanımefendi. Rıza Reis’in kasketini çıkarıp söylediği kelime. Behram onu insan adı gibi değil, hava durumu gibi söylüyor.'],
    [N, 'Kerem başını kaldırıp müdürün yüzüne bakıyor ve kaşlarının arasındaki çizgi derinleşiyor.'],
    ['kerem', 'Hikmet Bey, sizin payınız bu masada konuşulmaz. Hiçbir masada konuşulmaz. Lütfen.'],
    ['behram', 'Kerem’e bakmayın, avukatlar hep böyledir. Kızkardeşi polis, o yüzden her şeyden korkar.'],
    [N, 'Behram gülüyor, müdür bir saniye geç gülüyor, Kerem gülmüyor. Peçetesini katlayıp masaya bırakıyor ve kalkıyor.'],
    [N, 'Kerem lavabolara yürürken masanızın yanında yavaşlıyor. Sana bakmıyor ama ekmek sepetinin yanına katlanmış bir peçete bırakıyor.'],
    [N, 'Peçeteyi açıyorsun. Kalemle, aceleyle yazılmış tek satır: Koridorda. Bir dakika. Zeynep için.'],
    [N, 'Ilgaz peçeteyi, sonra Kerem’in sırtını, sonra seni görüyor. Peçetede kalemin bastırdığı yer yırtılmış. Yazan el titremiş. Zeynep için.'],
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
    [N, 'Ilgaz ekmeği ufalamaya devam ediyor, ekrana bakıp başını sallıyor. “Sevgili rolü yaparken başka masayı kaydetmek. Not ettim.”', 'behram_kayit'],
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
    [N, 'Telefonun yüzüstü duruyor. Az önce ekranında bir mesaj belirdi, Ilgaz gördü. Selin: “Bu akşam ne öğrendin? Söz verdin, ilk ben.”', '!selin_bekle'],
    [N, 'Ilgaz bunu söyledikten sonra gözlüğünü çıkarmıyor, silmiyor; doğrudan bakıyor. Cesaret ettiğinde hep bunu yapıyor.']],
    ipucu: 'Bir soru, bir masa, bir mum. Kaçarsan rol devam eder. Söylersen rol biter; arkasında ne kalacağını göreceksin.',
    choices: [
      { t: '“Bir gazeteci. Annesinin evi yandı. Ve sen sormadan önce: Hayır, kimse değil.”', to: 'g8', set: 'ilgaz_selin_acik', guven: { ilgaz: +1 } },
      { t: '“İş Ilgaz. Hepsi iş.” Balığına dön.', to: 'g8', set: 'ilgaz_selin_kac' }] },

  g8: { set: 'kafe', mood: 'gece', on: ['ilgaz'], son: true, lines: [
    [N, 'Ilgaz bir süre sana bakıyor, sonra önce dudaklarıyla, sonra gözleriyle gülümsüyor; gözlüğünün camındaki mum alevleri bile gülüyormuş gibi.', 'ilgaz_selin_acik'],
    [N, 'Defterinde lokantadan üç not: her perşembe, aynı makas, lavanta. Üçü de bir yere gidiyor ama aynı yere değil.', 'g6_lokanta_tam'],
    [N, 'Lokantadan cebinde bir hesap fişinden başka bir şeyle çıkmadın.', 'g6_lokanta_eksik'],
    ['ilgaz', 'Sormadan önce cevap verdin. Bir eczacı buna ne der, biliyor musun? Önleyici tedavi.', 'ilgaz_selin_acik'],
    [N, 'Masanın altında ayağı ayağına değiyor; bu sefer kazara değil.', 'ilgaz_selin_acik'],
    [N, 'Ilgaz başını sallıyor. “İş” diyor. Çatalını alıp balığından bir lokma yiyor, çiğniyor, yutkunuyor.', 'ilgaz_selin_kac'],
    ['ilgaz', 'Tamam. Hepsi iş. Ben de bu akşam işteyim zaten. Sevgili rolü. Unutmuşum.', 'ilgaz_selin_kac'],
    [N, 'Bir süre ikiniz de konuşmuyorsunuz. Levrek güzel, ama hiçbiriniz tadına varmıyor.', 'ilgaz_selin_kac'],
    [N, 'Garson bir kazandibi ve iki kaşık bırakıyor. “Müessesenin ikramı, çiftlere.” İkiniz aynı anda kaşığa uzanıyorsunuz, kaşıklar çarpışıyor. Çın. Rol yapmanın en zor sahnesi tatlıda geldi.'],
    [N, 'Behram hesabı istiyor, müdür paltosunu giyiyor. Kerem en son kalkıyor, bir kere senin masana bakıyor. Behram arabasına, müdür kendi arabasına. Kerem sahil boyunca tek başına yürüyor.'],
    [N, 'Saat on bire geliyor. Ilgaz paltosunu giyiyor ve kapıda, mumların ışığının bittiği yerde bir an duruyorsunuz.'],
    ['ilgaz', 'Rol bitti mi? Yoksa bir sahne daha mı var? Söyle, ona göre paltomu iliklerim.'],
    [N, 'Cevap vermeden önce telefonun çalıyor; Ilgaz’ın gözü ekrana kayıyor, sen de bakıyorsun: Leyla Aksoy.'],
    [N, 'Açıyorsun. Leyla’nın sesi, ama ne kafedeki ses ne sabahki ses; nefes nefese, kırık ve arkasında sirenler.'],
    [N, 'Leyla: “Çaylak. Büro. Benim büro. Yanıyor. Her şey yanıyor. Dosyalar, arşiv, yirmi iki yıl.”'],
    [N, '“Biri camı kırıp içeri bir şey atmış. Ben... Ben içerideydim. Çıktım. Elim. Elim yandı.”'],
    [N, '“Gel. Ne olur gel. Kime güveneceğimi bilmiyorum.”'],
    [N, 'Telefon kapanıyor. Karşı kıyıda, Karaköy’ün yokuşlarından ince, gri bir duman yükseliyor. Bir yangın daha. Bu sefer yanan, kâğıtların kendisi.'],
    [N, 'Garsonlar rıhtıma çıkıp karşı kıyıya bakıyor. Doğum günü masası dumanı çekiyor. Biri “Yine mi yangın?” diyor. Yine.'],
    [N, 'Behram da müdür de çoktan gitmiş. Rıhtımda sadece Kerem’in sırtı. Dumanı görüp duruyor, telefonunu çıkarıyor. Kimi aradığını göremiyorsun.'],
    [N, 'Ilgaz elini koluna sıkıca koyuyor; parmaklarının ucunda hâlâ limon kokusu, avucunda mumun sıcaklığı var.'],
    ['ilgaz', 'Git. Ben de geliyorum. Yanık varsa eczacı lazım.'],
    [N, 'Cemil Amir’in ilk geceki sesi kafanda bir çay bardağı gibi şıngırdıyor: bir dükkân yanınca önce dükkân sahibinin ayakkabısına bak.'],
    [N, 'Bir taksi yanaşıyor. Ilgaz seni içeri itip biniyor. “Karaköy. Duman nereden çıkıyorsa.” Kucağında ilk yardım çantası. Lokantaya bile getirmiş.'],
    [N, 'Camdan dumanı izliyorsun; gri, ağır, Karaköy’ün damlarının üstünde bir yılan gibi kıvrılıyor ve sirenler çoğalıyor.'],
    [N, 'Leyla’nın kırık, korkmuş sesi. Bir de kafedeki sakin, her şeyden emin sesi, fincan kulpunu saat üçe hizalayan parmakları. İkisi aynı insan. Hangisi gerçek?'],
    [N, 'Lokantanın önündeki mumlar arkada, rüzgârla birer birer sönüyor ve taksi dumana doğru dönüyor.']],
    gelecek: 'Gelecek bölümde: Aksoy Ekspertiz’in bürosu kül oluyor. Leyla’nın eli sargılı, gözü Behram’da. Yanan rafların arasında temiz bir iz, eczanenin camında da bir cam taş.' }
} };
