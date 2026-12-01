import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Son Vapur · 1. Sezon · Bölüm 6: "Kaptan"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: oyuncunun evi, gece yarısı (Nazlı’nın sorusuna cevap) -> Kuzguncuk, pazar sabahı: Yusuf Reis’in kahvesi
// (Rıza Kaptan’ın son seferi, 2003) -> Kuzguncuk yokuşu (Metin) -> Karaköy iskelesi, öğleden sonra (Kemal’deki zarf,
// vapurun tersaneye çekilişi, Bora) -> Karaköy, gece yarısı (gelmeyen kaptan) -> Hasköy tersanesi, Nilüfer Hanım’ın
// güvertesi (Kaptan Hayri’nin cesedi; bölüm sonu).
// MEKÂNLAR: apartman (Moda’daki ev), kuzguncuk (yokuş, iskele kahvesi, çınar altı tavla masaları), iskele (Karaköy
//   iskelesi), vapur_guverte (Hasköy tersanesinde, rıhtıma bağlı Nilüfer Hanım’ın güvertesi; projektör ışığı).
// YENİ KARAKTER: yusuf (Yusuf Reis, Metin’in babası, yetmişlerinde, Rıza Kaptan’ın on iki yıllık tayfası; 2003’ten sonra
//   denize çıkmadı; Kuzguncuk iskele kahvesinde tavla oynar, sağ kulağı az duyar, bastonunun sapı oyma bir çapa).
//
// Önceki bölümlerden okunan bayraklar: nazliya_soyledin, metine_soyledin, metin_anlatti, baba_sordun, guvertede_kaldin,
//   iskeleden_gittin, hayriye_evet / hayriye_simdi / hayri_komisere, kemale_soyledin, bora_yarim / bora_gercek,
//   bora_kapi_sordun, sevime_defter, riza_sordun, metinle_gittin, canta, pano_vakif.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   nazli_git / nazli_gitme / nazli_cevapsiz      Nazlı’nın “Gitmeli miyim?” sorusuna cevabın
//   metinle_kuzguncuk / yalniz_kuzguncuk           Kuzguncuk’a kiminle gittin
//   tavla_oynadin / mektubu_soyledin6 / sozu_soyledin   Yusuf Reis’e nasıl yaklaştın
//   son_sozler / defter_sordun / hayri_sordun6     Yusuf Reis’e ne sordun
//   yokusta_opustun / yokusta_sordun / yokustan_indin   Kuzguncuk yokuşunda Metin
//   zarf_actin / zarf_bekle / zarf_komisere        Kemal Usta’daki, Kaptan’ın bıraktığı zarf
//   bora_uyardin / bora_nerede / bora_gecistirdin  iskelede Bora
//   nazliyi_aradin6 / komisere_tersane / tarige_haber   akşam iskelede yapılan telefon (nazliyi_aradin6: Nazlı “Evdeyim,
//                                                  yazıyorum” dedi; saat 20.10 civarı)
//   bekledin_karakoy / hayriyi_aradin / tersaneye_kostun   gece yarısı Karaköy
//   bilege_baktin / koske_baktin / kalasa_baktin   tersanede, cesedin başında

export const cast = { komiser, yusuf };

export const bolum6 = {
  start: 'f1',
  nodes: {
    // ---------- Ev, gece yarısı ----------
    f1: { set: 'apartman', bolum: 'Bölüm 6 · Kaptan', mood: 'gece', on: [], lines: [
      [N, 'Bu bölümün sonunda bir adam ölecek. Şu an, gece yarısına on kala, sağ, bir telefonun öbür ucunda, bir şans vermeye hazırlanıyor.'],
      [N, 'Ekranda Nazlı’nın mesajı. Gitmeli miyim; sen olsan gider miydin?'],
      [N, 'Panonun önündesin. 2003 kâğıdının altında Hayri’nin adı, okun ucu hâlâ boşlukta.'],
      [N, 'Kaptan önce birine bir şans vermek istiyor. Rıza Kaptan’ın hatırına. O birinin kim olduğunu ikiniz de biliyorsunuz; şimdi o biri sana soruyor.'],
      [N, 'Bu akşam ona babasının neden öldüğünü sen söyledin. Şimdi o, babasının ölümünde parası olan adamla görüşmeli mi diye sana soruyor.', 'nazliya_soyledin'],
      [N, 'Nazlı mektubu bilmiyor. Babasının son gecesinde bir yapımcının parası olduğunu bilmiyor. Kaptan ona bunu mu anlatacak?', '!nazliya_soyledin'],
      [N, 'Kaptana bir gün beklemeyi kabul ettin. Gece yarısı, kalasın başı. Ondan önce o şans.', 'hayriye_evet'],
      [N, 'Kaptandan şimdi anlatmasını istedin. Anlatmadı. Önce o şans, dedi.', 'hayriye_simdi'],
      [N, 'Kaptana Komisere gitmesini söyledin. Önce sana, sonra ona, dedi. Bir de ondan önce...', 'hayri_komisere'],
      [N, 'Ekranın üstünde Nazlı’nın adı. Kayıtlı değil aslında; zarfın arkasından aldığın numara. Kayıt ederken ne yazacağını bilememiştin. Sonunda yalnızca bir harf yazmıştın.'],
      [N, 'N. Cemal Ulubay’ın telefonundaki gibi. Bunu yazarken fark etmemiştin; şimdi fark ediyorsun ve bir an ürperiyorsun.'],
      [N, 'Balkonun kapısı aralık. Deniz karanlık. Kadıköy’den son vapurun düdüğü geliyor; bir gece önce aynı düdük, iki gece önce aynı saat.'],
      [N, 'Parmakların ekranın üstünde. Bir cevap, iki insanın arasında bir köprü ya da bir duvar olacak.']],
      ipucu: 'Bu cevabı Nazlı unutmayacak. Ne yazarsan yaz, o gece neler olacağı değişmeyebilir; ama sonra, o geceyi nasıl anlatacağı değişir.',
      choices: [
        { t: '“Git. Bir insanın sana anlatacak bir şeyi varsa dinle.”', to: 'f1a', set: 'nazli_git', guven: { nazli: +1 } },
        { t: '“Gitme. Ne söyleyecekse Komisere söylesin.”', to: 'f1b', set: 'nazli_gitme', guven: { komiser: +1 } },
        { t: 'Cevap yazma. Telefonu kapat.', to: 'f1c', set: 'nazli_cevapsiz', guven: { nazli: -1 } }] },

    f1a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun. Git. Bir insanın sana anlatacak bir şeyi varsa dinle.'],
      [N, 'Gönder. İki gri tik. Sonra mavi.'],
      [N, 'Cevap hemen gelmiyor. Beş dakika. Telefonu masaya koyuyorsun; ekranı yukarı bakacak şekilde.'],
      [N, 'Sonra tek kelime: “Dinlerim.” Bir nokta. Yalnızca bir nokta.'],
      [N, 'Bu hafta ilk kez Nazlı Erk bir cümleyi bitiriyor.'],
      [N, 'Telefonu ters çevirip yatağa uzanıyorsun. Gözlerini kapatınca bir kalas görüyorsun; ıslak, uzun, bir ucunda bir kaptan, öbür ucunda bir kadın.'],
      [N, 'Ortasında kimse yok. Uyuyorsun. Rüyanda bir düdük iki kere çalıyor. Kısa, kısa.']],
      next: 'f2' },

    f1b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun. Gitme. Ne söyleyecekse Komisere söylesin.'],
      [N, 'Gönder. İki gri tik. Sonra mavi. Sonra ekranın üstünde “yazıyor”.'],
      [N, 'Kayboluyor. Beliriyor. Kayboluyor.'],
      [N, 'Perşembe gecesi Cemal Ulubay’a mesaj atan biri olsaydın aynı şeyi görecektin. Belki gördün de.', 'mesaj_attin'],
      [N, 'Sonunda bir cevap: “Haklısın; ama ben haklı olanı hiç seçmedim.”'],
      [N, 'Bir noktalı virgül. Bir de seçilmemiş haklılığın sessizliği.']],
      next: 'f2' },

    f1c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu kapatıyorsun. Ekran kararıyor; karanlık camda kendi yüzün.'],
      [N, 'Bir soruya cevap vermemek. Perşembe gecesi Cemal Ulubay da sana böyle yapmıştı. Okudu, cevap vermedi.'],
      [N, 'Şimdi aynı şeyi sen yapıyorsun. Ve bunun nasıl bir his olduğunu ilk kez öbür taraftan öğreniyorsun.'],
      [N, 'Yatağa uzanıyorsun. Uyumuyorsun. Balkondan son vapurun düdüğü geliyor; bir kere, uzun.'],
      [N, 'Telefon kapalı. Nazlı bir cevap bekliyor mu? Yoksa cevapsızlığı da bir cevap olarak okumayı çoktan öğrenmiş mi?']],
      next: 'f2' },

    // ---------- Kuzguncuk ----------
    f2: { set: 'kuzguncuk', mood: 'safak', on: ['metin', 'yusuf'], lines: [
      [N, 'Pazar sabahı. Kuzguncuk. Üsküdar’dan yürüyerek geliyorsun; sahil yolu boyunca balıkçılar, oltalar, kovalarda istavrit.'],
      [N, 'İskelenin karşısında eski bir kahve. Önünde çınarın altında tavla masaları. Taşların şakırtısı, çay bardaklarının tıkırtısı.'],
      [N, 'Metin kahvenin önünde seni bekliyor. Tulumunu çıkarmış; bir gömlek, bir kazak. İlk kez onu yağsız, issiz görüyorsun.', 'metin>=3'],
      [N, 'Başka biri gibi. Ya da tam o; yalnızca makine dairesinin dışında.', 'metin>=3'],
      [N, 'Dün akşam ona bir mesaj atmıştın: babanla konuşmak istiyorum. Cevap sabah altıda gelmişti. “Dokuzda kahvede. Ben de gelirim. Konuşmazsa ben konuşturamam ama.”'],
      [N, 'Metin seni görünce elini kaldırıyor. Sonra kahvenin en köşesindeki masayı başıyla gösteriyor.'],
      [N, 'Çınarın en kalın dalının altında, yalnız bir masa. Yetmişlerinde bir adam tek başına tavla atıyor. Kendi kendine; iki tarafı da o oynuyor.'],
      [N, 'Kasketli. Beyaz bıyıklı. Masanın kenarına dayanmış bir baston; bastonun sapı oyma bir çapa.'],
      [N, 'Mürettebat odasının sandığındaki çapa değil bu; daha kaba, daha yıpranmış. Ama aynı el, aynı denizin adamı.'],
      ['metin', 'Babam. Yusuf Reis. Sağ kulağı az duyar; soluna otur.'],
      ['metin', 'Bir de... sabırlı ol. Yirmi iki yıldır kimseyle konuşmadı bu konuda. Benimle bile.'],
      [N, 'Masaya yaklaşıyorsun. Yusuf Reis başını kaldırmıyor. Zarları atıyor: dü se. Taşlarını oynuyor.'],
      [N, 'Sonra öbür tarafa geçip onun zarlarını atıyor. Kendi kendini yeniyor; ya da yeniliyor.'],
      [N, 'Kahveci bir tepsiyle geçiyor, Yusuf Reis’in önüne bir çay bırakıyor. Sormadan. Yirmi iki yıldır aynı masa, aynı çay, belli.'],
      [N, 'Çayın yanında tek bir şeker. Yusuf Reis şekeri atmıyor; tabağın kenarına, bardağın dibine bir nöbetçi gibi diziyor.'],
      [N, 'Masaya bir adım daha yaklaşıyorsun. Gölgen tavlanın üstüne düşüyor. Yaşlı adam zarları atmayı bırakıyor ama başını hâlâ kaldırmıyor.']],
      ipucu: 'Yaşlı bir tayfanın kapısı üç şeyle açılır: bir oyun, bir haber ya da bir söz. Hangisiyle çalarsan, o kapıdan o kadarı girer.',
      choices: [
        { t: 'Karşısına otur, zarları al: “Bir el oynayalım.”', to: 'f2a', set: 'tavla_oynadin', toast: 'Yusuf Reis ilk kez başını kaldırdı.' },
        { t: '“Cemal Ulubay ölmeden önce bir mektup yazdı. 2003’ü anlatıyor.”', to: 'f2b', set: 'mektubu_soyledin6' },
        { t: 'Alçak sesle, sol kulağına: “Son vapur kimseyi beklemez.”', to: 'f2c', set: 'sozu_soyledin', guven: { metin: +1 } }] },

    f2a: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Karşısına oturuyorsun. Zarları alıyorsun. Yusuf Reis taşları kendi tarafına toplamadan önce bir an duruyor.'],
      [N, 'Sonra sessizce taşları dizmeye başlıyor. Beyazlar sende, siyahlar onda.'],
      [N, 'Oynuyorsunuz. Hiç konuşmadan. Yalnızca zarların şakırtısı ve Yusuf Reis’in arada bir dilinin altından çıkan bir “hı”.'],
      [N, 'İlk eli kaybediyorsun. Kötü kaybediyorsun; iki taşın daha toplanmamışken.'],
      ['yusuf', 'Acele ediyorsun. Kapıyı açmadan çıkmaya çalışıyorsun.'],
      ['yusuf', 'Rıza Kaptan da böyle derdi bana. Gençken. “Yusuf, acele eden vapur iskeleye çarpar.”'],
      [N, 'Adı kendisi söyledi. Sen sormadan. Taşları yeniden dizerken eli titremiyor ama yavaş.'],
      ['yusuf', 'İkinci el. Bu sefer acele etme. Ben de anlatayım; sen de dinle.'],
      [N, 'Metin kahvenin kapısında. Babasının sesini duyunca olduğu yerde donup kalıyor. Elindeki çay tepsisi bir an eğiliyor.'],
      [N, 'Sonra tepsiyi bir masaya bırakıp yanınıza geliyor. Babasının arkasında, ayakta, ellerini ceplerine sokup duruyor. Bir nöbetçi gibi.']],
      next: 'f3' },

    f2b: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Söylüyorsun. Mektup. 2003. Bir yapımcı, bir çekim, bir zarf.'],
      [N, 'Yusuf Reis zarları atmak üzereyken duruyor. Avucu kapalı kalıyor; zarlar içinde, bir kalp gibi atıyor.'],
      ['yusuf', 'Yazmış mı?'],
      [N, 'Başını sallıyorsun.'],
      ['yusuf', 'Yirmi iki yıl. Ben tek kelime söylemedim; o yazmış.'],
      [N, 'Zarları atıyor. Şeş beş. Bakmıyor bile.'],
      ['yusuf', 'Ölünce yazmış. Yaşarken yazsaydı, ben de yaşarken konuşurdum.'],
      [N, 'Sesi sert değil. Yalnızca çok yorgun. Bir halatı yirmi iki yıl tutmuş, sonunda bırakmış birinin sesi.'],
      [N, 'Metin kapıda duruyor. Babasının konuştuğunu görünce yanınıza gelmiyor. Bir sandalye çekip uzağa oturuyor; dinlemek için yeterince yakın.']],
      next: 'f3' },

    f2c: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Soluna eğiliyorsun. İyi duyan kulağına. Fısıldıyorsun: Son vapur kimseyi beklemez.'],
      [N, 'Yusuf Reis’in eli taşın üstünde donup kalıyor. Bir süre kımıldamıyor. Sonra taşı yerine koymadan elini çekiyor.'],
      [N, 'Başını kaldırıp sana bakıyor. Gözleri sulu, mavi, yaşlı. Ve çok uyanık.'],
      ['yusuf', 'Bunu nereden duydun?'],
      [N, 'Bir e-postadan, diyorsun. Bir romandan. Bir fotoğrafın altından.'],
      ['yusuf', 'Ben her akşam duyardım. Karaköy’de, son düdükten önce. Kalasın başında, yolcular koşarken.'],
      ['yusuf', 'Sonra o, herkes binene kadar düdüğü çalmazdı. Söylediğinin tam tersini yapardı. Her akşam.'],
      [N, 'Metin kapıdan yanınıza yürüyor. Babasının yanına oturuyor. Babası ona bakmıyor ama elini onun dizine koyuyor.'],
      [N, 'Metin o ele bakıyor. Sonra sana. Yüzündeki şey bir teşekkür.']],
      next: 'f3' },

    f3: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      [N, 'Yusuf Reis anlatıyor. Sesi alçak, düz, bir seyir defterinin satırları gibi. Saat, hava, olay.'],
      ['yusuf', 'Kasım. Perşembe. Bir yapım şirketi vapuru gece çekimi için kiralamış. Şirket para almış, bize söylememiş.'],
      ['yusuf', 'Akşam onda ışıklar, kablolar, kameralar. Bir de başlarında genç bir adam. Uzun paltolu. Cemal Ulubay.'],
      ['yusuf', 'Rıza Kaptan kırk yıl bu hatta çalıştı. Haydarpaşa’nın açığında bir dalgayı uzaktan tanırdı; hangisi kırılır, hangisi geçer.'],
      ['yusuf', 'Kızına her perşembe iki düdük çalardı. Biz tayfalar gülerdik; şirket kızardı, yakıt diye. O yine çalardı.'],
      ['yusuf', 'Hava kötüydü. Rıza Kaptan sabahtan beri göğsünü ovuyordu. “Mide” diyordu. Altmış iki yaşında; mide.'],
      ['yusuf', 'On biri on geçe köşkte oturdu. Yüzü kül gibi. “Seferi keselim” dedi. “Ben bu gece dümeni tutamam.”'],
      ['yusuf', 'Yapımcı köşke geldi. “İki sahne kaldı” dedi. “Yarım saat.” Rıza Kaptan “olmaz” dedi.'],
      [N, 'Yusuf Reis duruyor. Zarları avucunda çeviriyor. Metin babasının yüzüne bakmıyor; masanın tahtasına bakıyor.'],
      ['yusuf', 'Sonra yapımcı ikinci kaptanın yanına gitti. Hayri. Otuz dört yaşındaydı. Evli, iki çocuklu, kirada.'],
      ['yusuf', 'Ben merdivendeydim. Gördüm. Bir zarf. Hayri zarfı aldı, cebine koydu. Sonra köşke girip Rıza Kaptan’a “ben sürerim, siz dinlenin” dedi.'],
      ['yusuf', 'Rıza Kaptan dinlenmedi. Dümenin başından kalkmadı. “Benim vapurum” dedi. “Ben yanaştırırım.”'],
      ['yusuf', 'Yarım saat daha çektiler. Fırtınanın içinde, iki sahne. Kaptan dümende, göğsünü tutarak.'],
      ['yusuf', 'Sonra Kadıköy. Yanaştırdı. Halat atıldı, kalas kondu. Yolcular indi; kameralar, kablolar, o genç adam.'],
      ['yusuf', 'Kaptan köşkte oturdu. Kalkmadı.'],
      [N, 'Kahvenin içinden bir radyo sesi. Bir maç. Biri gol diye bağırıyor; kimse kımıldamıyor.'],
      ['yusuf', 'İskelede kızı bekliyordu. Elinde defter. Her perşembe beklerdi. O gece babası en son inmedi.'],
      ['yusuf', 'Ben kalası koşarak indim, kızın yanından geçtim. Ona bir şey söyleyemedim. Hâlâ söyleyemedim.'],
      [N, 'Metin başını kaldırıyor. Gözleri babasının yüzünde.'],
      ['metin', 'Sonra o adama vurdun. Kalasın üstünde. Ben gördüm. On yaşındaydım.'],
      ['yusuf', 'Vurdum. Bir kere. Bir ay sonra şirket beni çıkardı. Hayri kaptan oldu. Vapur yüzmeye devam etti.'],
      [N, 'Rıza Kaptan’ın adını Hayri’den ilk duyduğunda köşkte termostan çay içiyordun. Hayri o gece buradaydı, demişti. Yanında. Zarfı söylememişti.', 'riza_sordun'],
      [N, 'Yusuf Reis zarları masaya bırakıyor. Atmıyor; bırakıyor. Şeş beş gelmiş gibi duruyorlar, ama kimse saymıyor.']],
      ipucu: 'Bir yaşlı adamın hafızasında üç kapı var: son söz, kayıp defter, bir arkadaşın zarfı. Birini açtırabilirsin; öbürleri bir başka güne kalır.',
      choices: [
        { t: '“Rıza Kaptan’ın son sözleri neydi?”', to: 'f3a', set: 'son_sozler', guven: { metin: +1 } },
        { t: '“Köşkte bir defter varmış. Kahverengi. Ne oldu ona?”', to: 'f3b', set: 'defter_sordun' },
        { t: '“Hayri. Yirmi iki yıl. Onunla hiç konuştunuz mu?”', to: 'f3c', set: 'hayri_sordun6' }] },

    f3a: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Son sözleri.'],
      [N, 'Yusuf Reis gözlerini kapatıyor. Hatırlamak için değil; hatırladığını görmemek için.'],
      ['yusuf', 'Halatı attıktan sonra köşke çıktım. Oturuyordu. Bana baktı. “Kızım iskelede mi?” dedi.'],
      ['yusuf', '“Evet kaptanım” dedim. “Defteriyle.”'],
      ['yusuf', '“Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      ['yusuf', 'Sonra gözlerini kapattı. Ben söylemedim kıza. Yirmi iki yıl. Söyleyemedim.'],
      [N, 'Bitmedi, durdu. Romanın ilk bölümünde kaptan kızının hikâyelerinin sonuna bir nokta ile bir virgül koyuyordu. Bunlar bitmez. Yalnızca durur.'],
      [N, 'Noktalı virgül. Bir babanın son sözü, bir kızın yirmi iki yıl boyunca her cümlesinin sonuna koyduğu işaret olmuş. Bilmeden.'],
      [N, 'Metin babasının omzuna elini koyuyor. Yusuf Reis kımıldamıyor. Ama başını çok hafifçe oğluna doğru eğiyor.'],
      ['metin', 'Bunu bana da hiç söylemedin.'],
      ['yusuf', 'Sen sormadın. Sen hep motorlara baktın. Ben de sevindim.']],
      next: 'f4' },

    f3b: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Yolcu defteri.'],
      [N, 'Yusuf Reis gülümsüyor. Bıyığının altında, çok kısa.'],
      ['yusuf', 'Rıza Kaptan yolcuları yazardı. Adlarını değil. Hikâyelerini. Her gün aynı yerde inip hiç aynı yere gitmeyen adam. Her sabah ağlayıp akşam gülen kadın.'],
      ['yusuf', 'Kızı da okurdu. Kız kendi hikâyelerini yazardı, babası onunkileri. Bir yarış gibi.'],
      ['yusuf', 'O gece köşkte, dümenin yanındaydı. Kaptan son sayfaya bir şey yazdı, on biri on beş gibi. Göğsünü tutarken.'],
      ['yusuf', 'Kaptan öldükten sonra köşke çıktığımda defter yoktu. Ben her yere baktım. Hayri de baktı; yoktu.'],
      ['yusuf', 'Sonra o genç adamı hatırladım. Köşke gelip giden. Kalası en son o inmişti, paltosunun altında bir şey bastırarak.'],
      [N, 'Kahverengi, kalın, deri kaplı. Sevim’in sözleri aklına geliyor. O gece eve bir defter getirdi. Kendi defteri değildi.', 'sevime_defter'],
      [N, 'Kahverengi bir defter. Ölen bir adamın son sayfası. Şimdi nerede?'],
      ['yusuf', 'Kızı o defteri hiç sormadı. Belki bilmiyordu. Belki bildiğini kimseye söylemedi.'],
      ['yusuf', 'O kız hep bildiğini kimseye söylemezdi. Babası gibi.']],
      next: 'f4' },

    f3c: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Hayri.'],
      [N, 'Yusuf Reis adı bir taş gibi masaya bırakıyor.'],
      ['yusuf', 'Konuşmadık. Yirmi iki yıl. Bir kere Karaköy’de karşılaştık; o başını çevirdi, ben bastonumu.'],
      ['yusuf', 'Ama dün gece aradı. Yirmi iki yıl sonra. Numaramı Metin’in telefonundan almış.'],
      [N, 'Metin başını kaldırıyor. Bilmiyormuş.'],
      ['yusuf', '“Yusuf” dedi. “Ben o parayı hiç harcamadım. Zarf hâlâ dolapta.” Sonra sustu.'],
      ['yusuf', '“Yarın bir şey yapacağım” dedi. “Rıza’nın kızına bir şans vereceğim. Sonra gazeteciye her şeyi anlatacağım.”'],
      ['yusuf', '“Sonra sen de bana bir şey söyle” dedi. “Affettim de. Ya da affetmedim de. Ama bir şey söyle.”'],
      ['yusuf', 'Ben de bir şey söylemedim. Telefonu kapattım.'],
      [N, 'Zarları alıp avucunda sıkıyor. Parmaklarının eklemleri bembeyaz.'],
      ['yusuf', 'Bu akşam ararım belki. Belki.'],
      [N, 'Belki. Bu hafta herkes sana belki diyor. Bir şeyi yarına bırakmanın en kolay kelimesi.']],
      next: 'f4' },

    // ---------- Kuzguncuk yokuşu ----------
    f4: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Kahveden çıkıyorsunuz. Yusuf Reis masada kalıyor; tavlayı kapatmamış, taşlar yerinde. Bir eli zarların üstünde.'],
      [N, 'Metin seni yokuşa doğru götürüyor. Dar, dik, taş döşeli bir sokak. İki yanında renkli ahşap evler, pencerelerde sardunyalar.'],
      [N, 'Bir kedi bir bahçe duvarının üstünde uyuyor. Bir kadın balkondan bir sepet indiriyor; ekmek almak için.'],
      ['metin', 'Burada büyüdüm. Şu mavi ev. İkinci kat. Pencerenin önünde bir vapur maketi vardı, ben yapmıştım. Hâlâ orada mı, bilmiyorum.'],
      [N, 'Yokuşun yarısında duruyor. Arkasına dönüp denize bakıyor. Buradan Boğaz bir kartpostal gibi; vapurlar, martılar, karşıda Beşiktaş.'],
      ['metin', 'Babam yirmi iki yıl sustu. Bugün sana anlattı. Ben yirmi iki yıl bekledim.'],
      ['metin', 'Sana kızmam lazım belki. Kıskanmam. Ama kızamıyorum.'],
      [N, 'Sesi yumuşak. Bir itiraf değil; bir şaşkınlık.'],
      [N, 'Dün akşam vapurun merdiveninde başını omzuna yaslamıştın. Şimdi aynı omuz, bir yokuşun ortasında, bir karış ötende.', 'guvertede_kaldin'],
      [N, 'Dün akşam ona bir şey söylemeden gitmiştin. Cebinde hâlâ makine dairesinin yedek anahtarı; tahta bir martı.', 'iskeleden_gittin'],
      [N, 'Dün akşam ona babasını sormuştun. Babam kimseyle konuşmaz, demişti. Seninle konuştu.', 'metin_anlatti'],
      [N, 'Metin sana dönüyor. Yokuşun eğimi yüzünden ikiniz aynı boydasınız şimdi. Gözleri gözlerinin hizasında.'],
      [N, 'Rüzgâr saçını yüzüne savuruyor. Elini kaldırıp itecek gibi oluyor; bu sefer elinde gres yok. Duruyor yine de.'],
      [N, 'Yokuşun başında bir fırının bacasından duman çıkıyor; sıcak ekmek kokusu iniyor. Bir çocuk elinde bir poşetle koşarak yanınızdan geçiyor.'],
      [N, 'Metin çocuğun arkasından bakıyor. Bir an yüzünde on yaşında bir çocuk görüyorsun; elinde bir babanın elini tutan, bir kalası koşarak inen.'],
      [N, 'Bu dördüncü kez. Saymayı hiç bırakmadın.']],
      ipucu: 'Bu yokuşta bir an var ve uzun sürmeyecek. Ya onu yaşarsın ya sorarsın ya da yokuşu inersin. Üçü de bir şey değiştirir.',
      choices: [
        { t: 'Elini tut, onun yerine sen it saçı. Sonra yaklaş.', to: 'f4a', set: 'yokusta_opustun', guven: { metin: +1 }, toast: 'Metin gözlerini kapattı.' },
        { t: '“Neden bana anlatmadın? Makine dairesinde, kapının arkasında?”', to: 'f4b', set: 'yokusta_sordun' },
        { t: 'Gülümse, bir adım geri çekil: “Karaköy’e geç kalacağız.”', to: 'f4c', set: 'yokustan_indin', guven: { metin: -1 } }] },

    f4a: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Elini tutuyorsun. Havada, yüzünün yanında duran elini. İndirmiyorsun; saçını kendin itiyorsun, onun parmaklarının arasından.'],
      [N, 'Metin bir an kımıldamıyor. Sonra gözlerini kapatıyor.'],
      [N, 'Yaklaşıyorsun. Bir karış, yarım karış. Rüzgâr, martılar, bir yerde bir radyo. Hepsi bir anda uzaklaşıyor.'],
      [N, 'Dudakları soğuk, sonra değil. Bir saniye, iki. Bir balkon kapısı açılıyor bir yerde, kapanıyor.'],
      [N, 'Ayrıldığınızda Metin gözlerini açmıyor hemen. Açınca güldüğünü görüyorsun; bir çocuk gibi, utanarak, alnını alnına dayayarak.'],
      ['metin', 'Bu yokuşta... yani... burada büyüdüm dedim ya.'],
      ['metin', 'Bundan sonra burada büyüdüm diyemeyeceğim. Burada başka bir şey oldu diyeceğim.'],
      [N, 'Yukarıdaki balkondan ekmek sepetini indiren kadın sepeti yarı yolda durdurmuş, size bakıyor. Gülümseyip sepeti yeniden indirmeye devam ediyor.']],
      next: 'f5' },

    f4b: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Soruyorsun. Neden anlatmadı? Makine dairesinde, karanlıkta, elini tutarken. Mürettebat odasının kapısının arkasında.'],
      [N, 'Metin elini indiriyor. Yüzünde bir şey kırılıyor, sonra toparlanıyor.'],
      ['metin', 'Çünkü anlatsaydım, o adamı ben öldürmüşüm gibi bakacaktın bana.'],
      ['metin', 'On yaşındaydım. O adam babamı işsiz bıraktı. Kaptanımızı öldürdü. Sonra on altı yıl her perşembe benim vapurumda yolculuk etti.'],
      ['metin', 'Ve ben onun salonunun kaloriferini yaktım. Her perşembe. Motivi olan biri varsa, benim.'],
      [N, 'Yokuşun taşlarına bakıyor. Bir taşın kenarındaki yosunu ayakkabısının ucuyla eşeliyor.'],
      ['metin', 'Yapmadım. Biliyorsun. Ama bunu senden duymak istedim; benden duymanı istemedim.'],
      [N, 'Ona baktığında gördüğün şey bir şüpheli değil. Bir oğul. Babasının sustuğu yirmi iki yılı tek başına taşımış bir adam.'],
      [N, 'Elini tutuyorsun. Bir şey demiyorsun. O da demiyor. Yokuşu birlikte inmeye başlıyorsunuz.']],
      next: 'f5' },

    f4c: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Gülümsüyorsun. Bir adım geri çekiliyorsun. Karaköy’e geç kalacağınızı söylüyorsun.'],
      [N, 'Metin elini indiriyor. Gülüyor; ama gülüşü bir an gecikiyor.'],
      ['metin', 'Haklısın. Vapur bugün çekilecek. Tersaneye.'],
      ['metin', 'Benim de orada olmam lazım. Makinistsiz çekilmez; çekilir aslında, ama ben bakmak istiyorum.'],
      [N, 'Yokuşu iniyorsunuz. Aranızda bir karış. Ne çok, ne az; tam bir karış.'],
      [N, 'İskeleye vardığınızda Metin sana dönüyor. “Bir dahaki yokuşta” diyor. Soru değil. Bir randevu.'],
      [N, 'Üsküdar vapuruna biniyorsunuz. Metin ayakta duruyor, sen oturuyorsun. Aranızda bir karış değil artık; bir sıra.'],
      [N, 'Vapurun salonunda bir çay ocağı var. Çaycı iki bardak getiriyor. Metin seninkine iki şeker koyuyor, sonra durup sana bakıyor; bir şey sormak ister gibi. Sormuyor.']],
      next: 'f5' },

    // ---------- Karaköy, öğleden sonra ----------
    f5: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Karaköy. Öğleden sonra üç. Nilüfer Hanım’ın polis şeridi sökülüyor. Bir römorkör iskeleye yanaşmış; kalın bir halat vapurun baş tarafına bağlanıyor.'],
      [N, 'Metin vapura atlıyor; seni iskelede bırakıyor. Köşkün camında bir yüz var: Kaptan Hayri. Kasketi başında, kollarını kavuşturmuş.'],
      [N, 'Dümende değil. Dümen artık hiçbir şeyi yönlendirmiyor; römorkör çekecek. Yine de oraya, dümenin yanına geçmiş.'],
      [N, 'Kemal Usta iskele babasının dibinde, termosuyla. Seni görünce kalkıyor. Bu sefer çay doldurmuyor.'],
      ['kemal', 'Kaptan sabah geldi. Bana bunu verdi.'],
      [N, 'Önlüğünün cebinden kalın, kahverengi bir zarf çıkarıyor. Üstünde iri, yuvarlak bir el yazısı: “Gazeteciye. Ben gelmezsem.”'],
      ['kemal', '“Yarın sabaha kadar sende dursun” dedi. “Ben gelmezsem gazeteciye ver.” Kırk yıllık kaptan bana bir şey emanet etti; ilk kez.'],
      ['kemal', 'Yarın sabah değil ama. Sen buradasın. Ben de yaşlıyım; unutkanım. Yarın sabah olduğunu unutabilirim.'],
      [N, 'Kemal Usta’ya mektubu sen anlatmıştın. Adı bir vakfın ilk adı. Dün akşam Kaptanla çay içmişler; ilk kez konuşmuşlar.', 'kemale_soyledin'],
      [N, 'Zarfı tartıyorsun. İnce değil. İçinde kâğıtlar var; bir de katlanmış, sert bir şey, resmi bir belge gibi.'],
      [N, 'Römorkör düdüğünü çalıyor. Vapur iskeleden ayrılıyor. Köşkün camında Kaptan bir an sana bakıyor; elini kasketine götürüyor. Bir selam.'],
      [N, 'Ben gelmezsem. Gelecek mi?']],
      ipucu: 'Bir zarf bir sözü bozar ya da korur. Şimdi açarsan bir şey öğrenirsin ama bir adamın güvenini delersin. Komisere verirsen kendi elinden çıkar.',
      choices: [
        { t: 'Zarfı şimdi aç.', to: 'f5a', set: 'zarf_actin', delil: 'sozlesme_2004', toast: 'Zarfın ağzı kolay açıldı. Yapıştırılmamıştı.' },
        { t: 'Zarfı Kemal Usta’ya geri ver: “Yarın sabaha kadar. Kaptanın dediği gibi.”', to: 'f5b', set: 'zarf_bekle', toast: 'Kemal Usta zarfı önlüğüne geri koydu. Gözleri yumuşadı.' },
        { t: 'Komiser Feride’yi ara: “Kaptan bir zarf bırakmış.”', to: 'f5c', set: 'zarf_komisere', guven: { komiser: +1 } }] },

    f5a: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı açıyorsun. Yapıştırılmamış; kaptan kapatmamış bile. Açılsın diye mi, unuttuğu için mi?'],
      [N, 'İçinde iki şey. Birincisi katlanmış, resmi bir kâğıt. Bir noter mührü. Beyoğlu 14. Noterliği. Tarih: 12 Mart 2004.'],
      [N, 'Bir sözleşme. Eser: Son Vapur, roman. Yazar: Nazlı Erk. Bütün yayın, uyarlama ve kullanım hakları süresiz olarak Cemal Ulubay’a devredilmiştir.'],
      [N, 'Madde yedi: Eserin yayın tarihini yapımcı belirler. Madde dokuz: Yazarın adının kullanımı yapımcının takdirindedir.'],
      [N, 'En altta üç imza. Nazlı’nın küçük, dik, düzenli imzası. Cemal’in kocaman, eğri C’si. Bir de üçüncü: Tanık. Hayri Kaya.'],
      [N, 'Yirmi beş yaşında, babasını dört ay önce kaybetmiş bir kız. Romanını, babasının vapurunda para alan adamın tanıklığıyla, babasının ölümüne sebep olan adama veriyor.'],
      [N, 'Ve hiçbir şeyden haberi yok.'],
      [N, 'İkinci şey bir kâğıt parçası. Kaptanın iri, yuvarlak yazısı. Tek satır: “Bu kâğıdı yirmi iki yıl sakladım. Tanık oldum; tanıklık etmedim.”'],
      [N, 'Kemal Usta omzunun üstünden bakıyor. Okuyamıyor; gözlüğü yok. Yine de yüzünden bir şeyi anlıyor.'],
      ['kemal', 'Kötü bir şey mi?'],
      [N, 'Eski bir şey, diyorsun. Eski şeyler kötüdür bazen, diyor Kemal Usta. Yeniden okunana kadar.'],
      [N, 'Kâğıtları zarfa geri koyuyorsun. Zarfı montunun iç cebine. Perşembe gecesi o cepte bir ölünün telefonu yatmıştı. Şimdi bir ölü sözleşme.']],
      next: 'f5x' },

    f5b: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı Kemal Usta’ya geri uzatıyorsun. Yarın sabaha kadar, diyorsun. Kaptanın dediği gibi.'],
      [N, 'Kemal Usta zarfı alıyor. Önlüğünün cebine koyuyor, düğmesini ilikliyor; Kaptanın perşembe gecesi anahtarı göğüs cebine koyduğu gibi.'],
      ['kemal', 'Sen iyi birisin. Merak ediyorsun ama sözü bozmuyorsun. Bu ikisi bir arada az olur.'],
      ['kemal', 'Kaptan gelir. Gelmezse... gelir.'],
      [N, 'Römorkörün arkasında vapur küçülüyor. Galata Köprüsü’nün altından geçiyor; bacası köprünün demirine değecek sanıyorsun, değmiyor.'],
      [N, 'Haliç’in içine doğru, Hasköy’e. Son bakım. Kaptanın dediği gibi.']],
      next: 'f5x' },

    f5c: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Komiseri arıyorsun. İlk çalışta açıyor. Zarfı anlatıyorsun; açmadığını da.'],
      [N, '“Açmayın” diyor. “Kemal Usta’da kalsın. Akşama bir memur yollarım; tutanakla alırız.”'],
      [N, 'Bir an susuyor. Sonra sesi değişiyor; bir polisin değil, bir insanın sesi.'],
      [N, '“Kaptan bir şey yapacak” diyor. “Bunu hissediyorum. Ben de bir memur yollayayım tersaneye. Akşam.”'],
      [N, 'Kemal Usta zarfı önlüğüne koyuyor. Römorkör düdüğünü çalıyor. Vapur Haliç’in içine doğru küçülüyor.'],
      [N, 'Komiser bir memur yollayacak. Akşam. Akşamın ne zaman olduğunu kimse söylemedi.'],
      [N, 'Kemal Usta sana bakıyor. “Polis mi alacak zarfı?” diye soruyor. Başını sallıyorsun.'],
      [N, '“İyi” diyor. Sonra bir süre susuyor. “Kaptan kızar mı?” Bunu sana değil, Haliç’e soruyor. Haliç cevap vermiyor.']],
      next: 'f5x' },

    f5x: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      [N, 'İskelenin girişinde bir araba hızla duruyor. Kapısı açık kalıyor. Bora iniyor, koşarak geliyor; gözü Haliç’e doğru uzaklaşan vapurda.'],
      ['bora', 'Gitti mi? Kaptan gitti mi?'],
      ['bora', 'Ona söz vermiştim. Bugün konuşacaktık.'],
      [N, 'Soluk soluğa. Gömleğinin yakası açık, kravatsız, gözleri kızarık. Dün asansörün kafesinin arkasında ağlayan adam.'],
      [N, 'Ona babasının mektubunda adının olmadığını söylemiştin. Şimdi o mektuptan bir adam kovalıyor.', 'bora_gercek'],
      [N, 'Ona babasının onu korumak istediğini söylemiştin. Bir yalan. Şimdi o yalanla, gözleri parlak, bir vapurun peşinde.', 'bora_yarim'],
      ['bora', 'Kaptan on biri kırkta beni gördü. Köşkten. Kapıyı çaldığımı, sürgülü kapıya gittiğimi. Babamın sesini duymadığımı.'],
      ['bora', 'Polis bana inanmıyor. Bir tanık lazım. Kaptan tanıklık edecekti; ben de ona...'],
      [N, 'Cümlesini bitirmiyor. Bitirmesine gerek yok. Cebinde kalın bir zarf olduğunu biliyorsun; dün çay bahçesinde görmüştün.'],
      [N, 'Kapının pervazında dört kere katlanmış bir peçete bulmuştu, denize atmıştı. O peçeteyi de Kaptana anlatacak mıydı?', 'bora_kapi_sordun'],
      ['bora', 'Tersane nerede biliyor musun? Hasköy. Ben bu gece giderim. Kaptan yalnız olur. Konuşuruz.']],
      ipucu: 'Bora bu gece tersaneye gidecek. Onu durdurursan bir şey önlersin belki; nerede olacağını sorarsan bir şey bilirsin.',
      choices: [
        { t: '“Gitme. Kaptana para teklif edersen ikinizi de yakarsın.”', to: 'f5y', set: 'bora_uyardin', toast: 'Bora durdu. Sonra omuz silkti.' },
        { t: '“Kaçta gideceksin? Nerede olacaksın?”', to: 'f5y', set: 'bora_nerede' },
        { t: 'Geçiştir: “Bilmiyorum, Bora. Ben başka bir şeyle meşgulüm.”', to: 'f5y', set: 'bora_gecistirdin' }] },

    f5y: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      ['bora', 'Yakarsam yakarım. Zaten yanıyorum.', 'bora_uyardin'],
      [N, 'Ama sözün bir yerine takılıyor. Zarfın olduğu cebe bir an elini götürüyor; sonra çekiyor.', 'bora_uyardin'],
      ['bora', 'Belki parayı vermem. Belki yalnızca konuşurum. Babam hiç yalnızca konuşmazdı.', 'bora_uyardin'],
      ['bora', 'On bir. Tersanenin kapısında. Arabam orada olur; gri, eski bir Alman arabası. Babamın.', 'bora_nerede'],
      [N, 'Defterine yazıyorsun. Bora bunu görüyor. Bir an yüzü kararıyor; sonra omuz silkiyor.', 'bora_nerede'],
      ['bora', 'Yaz. Ben yazılmaya alıştım.', 'bora_nerede'],
      ['bora', 'Tamam. Herkes meşgul. Babam da hep meşguldü.', 'bora_gecistirdin'],
      [N, 'Arabasına geri yürüyor. Kapıyı çarpmadan kapatıyor. Bunun daha kötü olduğunu biliyorsun.', 'bora_gecistirdin'],
      [N, 'Bora arabasına binip gidiyor. Egzozun dumanı iskelenin üstünde bir an asılı kalıyor.'],
      [N, 'Haliç’in içinde, uzakta, römorkörün düdüğü bir kez daha çalıyor. Kısa. Bir kere. Kimin için?']],
      next: 'f5z' },

    f5z: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Akşam iniyor. Kemal Usta gitmiyor. Nilüfer Hanım’ın boş kalan yerinin yanında, iskele babasının dibinde oturmaya devam ediyor.'],
      [N, 'Termosunu açıp iki bardak dolduruyor. Birini sana uzatıyor. Öbürünü babanın üstüne, kimsenin olmadığı yere koyuyor.'],
      ['kemal', 'Kaptanın bardağı. Her akşam koyarım; içmez. Bir saat sonra ben içerim.'],
      ['kemal', 'Karısı dört yıl önce öldü. O zamandan beri eve geç gider. Ev boş, der. Vapur dolu.'],
      ['kemal', 'Fikret’e simit ufalar. Kimse görmesin diye arkasını döner. Kırk yıllık kaptan, bir martıya utana utana simit atar.'],
      [N, 'Gülüyor. Sonra gülüşü bir yerde takılıyor; bardağı iki eliyle tutuyor.'],
      ['kemal', 'Dün akşam ilk kez yanıma oturdu. Vakfı ona ben söyledim. Adımı. Sustu, sustu, sonra “Kemal” dedi. “Adın varmış.”', 'kemale_soyledin'],
      ['kemal', 'Bu sabah bana zarfı verirken elleri titriyordu. Kırk yıl dümende titremeyen eller.'],
      [N, 'Haliç’in ağzında bir ışık kıpırdıyor. Bir tekne. Ya da bir şamandıra. Karanlıkta her ışık bir vapur gibi görünüyor.'],
      [N, 'Telefonun avucunda. Nazlı’nın numarası, Komiserin kartvizitindeki numara, Tarık Abi’nin numarası. Gece yarısına daha dört saat var.'],
      [N, 'Kemal Usta sana bakıyor. Bir şey yapacağını anlamış gibi. “Ara” diyor. “Kimi arayacaksan. Bu saatte herkes açar.”']],
      ipucu: 'Bu akşam bir arama yapabilirsin. Nazlı’ya nerede olacağını sorarsan bir cevap alırsın; o cevap sonra bir şeyi ölçmeye yarar. Komisere ya da Tarık Abi’ye ise başka bir şey verirsin.',
      choices: [
        { t: 'Nazlı’yı ara: “Bu gece neredesin?”', to: 'f5w', set: 'nazliyi_aradin6', guven: { nazli: -1 } },
        { t: 'Komiseri ara: “Kaptan bu gece birini bekliyor. Tersanede.”', to: 'f5w', set: 'komisere_tersane', guven: { komiser: +1 } },
        { t: 'Tarık Abi’yi ara: “Yarın sabah bir haberim olabilir.”', to: 'f5w', set: 'tarige_haber' }] },

    f5w: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Nazlı ikinci çalışta açıyor. Arkasında bir ses yok; bir oda, kapalı pencereler, belki bir daktilo.', 'nazliyi_aradin6'],
      ['nazli', 'Evdeyim. Yazıyorum. Kaptan gece yarısı dedi; ben de belki giderim, belki gitmem.', 'nazliyi_aradin6'],
      ['nazli', 'Sen neredesin? Rüzgâr sesi geliyor. İskeledesin. Hep iskeledesin.', 'nazliyi_aradin6'],
      [N, 'Hattı kapatıyor. Ev. Yazmak. Gece yarısı. Defterine üç kelime yazıyorsun, altlarına bugünün saatini.', 'nazliyi_aradin6'],
      [N, 'Komiser dinliyor. “Tersane” diyor. “Hangi saatte?” Bilmediğini söylüyorsun. “Bir memur daha yollarım” diyor. “Bir memur, bir sabır.”', 'komisere_tersane'],
      [N, 'Sonra sesini alçaltıyor: “Siz oraya gitmeyin. Kaptan size Karaköy dedi; Karaköy’de durun. Biri sizi yine bir yere yazmasın.”', 'komisere_tersane'],
      [N, 'Tarık Abi uykulu açıyor. “Yarın sabah” diyor. “Yarın sabah bir haber mi, bir istifa mı?” Bilmiyorsun. “O zaman yarın sabah konuşuruz” diyor.', 'tarige_haber'],
      [N, 'Kapatmadan önce ekliyor: “Dikkat et. Haber peşinden koşanı bazen ezer.”', 'tarige_haber'],
      [N, 'Kemal Usta Kaptanın bardağını alıyor. Soğumuş. Bir yudumda içiyor, yüzünü buruşturuyor.'],
      ['kemal', 'Şekersiz içerdi. Hep. Kırk yıl. Ben de bir kere şekersiz içtim; onun için.'],
      [N, 'Termosunu kapatıp kalkıyor. Önlüğünün cebini yokluyor; zarf yerinde mi diye. Sonra iskelenin karanlığına doğru yürüyor.']],
      next: 'f6' },

    // ---------- Karaköy, gece yarısı ----------
    f6: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Karaköy. Gece yarısına yirmi var. Son vapur on beş dakika önce kalktı; başka bir vapur, başka bir kaptan.'],
      [N, 'İskele boşalmış. Simitçi tentesini indirmiş. Yalnızca bir balıkçı köprünün altında, oltasını suya sarkıtmış, kımıldamadan bekliyor.'],
      [N, 'Nilüfer Hanım’ın her gece yanaştığı yer boş. Kalas yok; yalnızca iskelenin kenarında iki demir baba. Birinin dibinde Kemal Usta’nın tabure izi.'],
      [N, 'Kaptan buraya gelecek. Gece yarısı, kalasın başı. Kalas yok ama yeri belli.'],
      [N, 'İskelenin saçağının altında bir bank. Oturuyorsun. Bankın tahtasında biri çakıyla bir vapur çizmiş; bacasından üç çizgi duman çıkıyor.'],
      [N, 'Bekliyorsun. Rüzgâr hafif. Su siyah. Karşıda Eminönü’nün ışıkları, sağında Haliç’in ağzı; içerisi karanlık.'],
      [N, 'Gece yarısına on. Beş. Kimse yok.'],
      [N, 'Telefonunu açıyorsun. Nazlı’dan bir mesaj yok. Kaptandan bir arama yok.'],
      [N, 'Telefonu kapatmıştın. Açınca ekranda tek bir bildirim bile yok. Nazlı cevapsızlığına cevap vermemiş.', 'nazli_cevapsiz'],
      [N, 'Metin’den bir mesaj var, akşam dokuzdan: “Vapuru bağladık. Ben çıkıyorum. Kaptan köşkte kaldı; bir işi varmış.”'],
      [N, 'Kaptan köşkte kaldı. Hasköy’de. Burada değil.'],
      [N, 'Gece yarısı. Kalasın başı. Kalasın başı neresi? Kalasın kendisi neredeyse orası mı?'],
      [N, 'Saat on ikiyi geçiyor. Bir dakika. İki.']],
      ipucu: 'Beklemek bir sözü tutmaktır. Aramak bir kapıyı çalmaktır. Koşmak ise ikisini birden bırakmak. Hangisi daha geç kalır?',
      choices: [
        { t: 'Bekle. Söz gece yarısıydı; kaptanlar geç kalır.', to: 'f6a', set: 'bekledin_karakoy' },
        { t: 'Kaptanı ara.', to: 'f6a', set: 'hayriyi_aradin' },
        { t: 'Bir taksi çevir: “Hasköy. Tersane. Acele.”', to: 'f6a', set: 'tersaneye_kostun', guven: { komiser: +1 } }] },

    f6a: { set: 'iskele', mood: 'gergin', on: [], lines: [
      [N, 'Bekliyorsun. On iki on. On iki on beş. Balıkçı oltasını topluyor, sana bakıp başını sallıyor; ikiniz de bir şey tutamadınız.', 'bekledin_karakoy'],
      [N, 'Arıyorsun. Çalıyor. Çalıyor. Çalıyor. Sonra bir ses; ama Kaptanın sesi değil. Bir kadın, kayıtlı bir ses: “Aradığınız kişiye şu an ulaşılamıyor.”', 'hayriyi_aradin'],
      [N, 'Telefon kapalı değil; çalıyor ama açan yok. Bir telefonun suyun içinde mi, bir cebin içinde mi çaldığını bilmiyorsun.', 'hayriyi_aradin'],
      [N, 'Taksi Haliç kıyısından hızla geçiyor. Şoför radyoyu kısıyor; yüzündeki ifadeden ne düşündüğünü anlıyorsun ama sormuyor.', 'tersaneye_kostun'],
      [N, 'Kasımpaşa. Hasköy. Eski tersane duvarları, paslı vinçler, karanlık.', 'tersaneye_kostun'],
      [N, 'Telefon titriyor. Metin.'],
      [N, 'Sesi tanımadığın bir ses. Nefes nefese, kırık.'],
      ['metin', 'Neredesin? Tersaneye gel. Hemen.'],
      ['metin', 'Kaptan... Bekçi aradı beni. Suda bir şey var dedi. Vapurun yanında.'],
      ['metin', 'Polis geliyor. Ambulans geliyor. Ben buradayım. Kaptan...'],
      [N, 'Arkasında bir köpek havlıyor. Bir zincir şakırdıyor. Biri bağırıyor: “Bir halat getirin, bir halat!”'],
      [N, 'Metin’in sesi hattın içinde bir an kayboluyor; telefonu bir yere bırakmış, suya doğru koşuyor olmalı. Sonra yeniden geliyor; bu sefer daha uzaktan.'],
      [N, 'Cümlesini bitirmiyor. Hattın içinde bir siren, sonra bir başkası.'],
      [N, 'Taksinin arka koltuğunda telefonu kulağına bastırıyorsun. Tersanenin kapısında mavi ışıklar dönüyor.', 'tersaneye_kostun'],
      [N, 'İlk taksiye atlıyorsun. Galata Köprüsü, Haliç kıyısı, Kasımpaşa. Yol yirmi dakika; on ikide alıyorsun.', '!tersaneye_kostun']],
      next: 'f7' },

    // ---------- Hasköy tersanesi ----------
    f7: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Hasköy tersanesi. Projektörlerin beyaz ışığı rıhtımı bir sahneye çeviriyor. Paslı vinçler, yağlı su, bir köpek havlıyor.'],
      [N, 'Nilüfer Hanım rıhtıma bağlı, kıçı suya gömük. Kalası iskeleye uzatılmış; ıslak, kaygan, yosunlu.'],
      [N, 'Kalasın dibinde, rıhtımın taşlarının üstünde bir örtü. Örtünün altında bir şekil. Kenarından bir kasket görünüyor; sırılsıklam, apoletli.'],
      [N, 'Kaptan Hayri.'],
      [N, 'Dün gece telefonda sesini duydun. Bu sabah köşkün camında elini kasketine götürüp sana selam verdi. Şimdi bir örtünün altında, bir rıhtımın taşında.'],
      [N, 'Bacakların bir an seni taşımıyor. Bir vinç direğine tutunuyorsun. Demir soğuk, paslı; avucuna turuncu bir toz bulaşıyor.'],
      [N, 'Metin örtünün yanında diz çökmüş. Tulumu belinden aşağı ıslak; suya girmiş. Elleri titriyor. Gres yok; yalnızca su ve kan, avuçlarında bir yerden kesilmiş.'],
      ['metin', 'Ben çıkardım. Bekçi gördü, ben atladım. Geç kalmışım.'],
      ['metin', 'Kalasla vapurun arasında. Halatların arasında. Başı...'],
      [N, 'Susuyor. Elini örtünün kenarına koyuyor, kaldırmıyor.'],
      [N, 'Komiser Feride rıhtımın öbür ucundan geliyor. Paltosu açık, şapkası yok. Saçı yine sıkı bir topuz ama bir tutam kurtulmuş, yüzüne düşmüş.'],
      [N, 'Seni görüyor. Duruyor.'],
      ['komiser', 'Yine siz.'],
      [N, 'Sesinde suçlama yok. Yorgunluk var. Bir de başka bir şey; korku mu, kendine kızgınlık mı.'],
      ['komiser', 'Bir memur yollayacaktım. Akşam. Memur dokuzda geldi, Kaptan “iyiyim, gidin” dedi. Gitti.', 'zarf_komisere'],
      ['komiser', 'Saat yirmi üçü kırkta 112 aranmış. Kaptanın kendi telefonundan. Bir kadın sesi. Hasköy tersanesinde bir adam suya düştü, demiş.'],
      ['komiser', 'Ekip yirmi dakikada gelmiş. Kimse yok. Bekçi on ikiye doğru suda görmüş.'],
      [N, 'Bir kadın sesi. Kaptanın telefonundan. Kim?'],
      [N, 'Rıhtımın kenarında bir bekçi kulübesi. Önünde yaşlı bir bekçi, elinde bir fener, titreyerek bir polise bir şey anlatıyor. Eliyle suyu gösteriyor, sonra kalası, sonra kendi gözlerini.'],
      [N, 'Rıhtımın öbür ucunda bir otopark. İki araba. Biri polis arabası. Öbürü gri, eski bir Alman arabası; kapısı kilitli, içi boş.', 'bora_nerede'],
      [N, 'Rıhtımın öbür ucunda bir otopark. İki araba. Biri polis arabası. Öbürü gri, eski bir Alman arabası. Bunun kimin olduğunu bilmiyorsun; Bora’ya sormamıştın.', '!bora_nerede'],
      [N, 'Projektör bir an titriyor. Vapurun köşkünde bir ışık yanıyor; biri içeride bırakmış. Kalasın üstünde ıslak izler.'],
      [N, 'Komiser sana bakıyor. Bir şey söylemeyecek; ama bakmana izin veriyor. Bir dakikan var, belki daha az.']],
      ipucu: 'Bir ölü, bir köşk, bir kalas. Hepsi bir şey anlatıyor ama yalnızca birini dinleyecek vaktin var.',
      choices: [
        { t: 'Örtünün kenarından Kaptanın ellerine bak.', to: 'f7a', set: 'bilege_baktin', delil: 'bilek_izi' },
        { t: 'Köşke çık. Işık neden yanıyor?', to: 'f7b', set: 'koske_baktin', guven: { komiser: +1 } },
        { t: 'Kalasa eğil. Islak izlere bak.', to: 'f7c', set: 'kalasa_baktin' }] },

    f7a: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Diz çöküyorsun. Metin örtünün kenarını senin için biraz kaldırıyor. Kaptanın sağ eli, taşın üstünde, avucu yukarı dönük.'],
      [N, 'Eli büyük, kalın parmaklı. Kırk yıl dümen tutmuş bir el. Tırnaklarının arasında pas ve yosun.'],
      [N, 'Bileğinin iç tarafında morluklar. Dört tane. Küçük, oval, yan yana. Bir de öbür tarafta bir tane, daha büyük.'],
      [N, 'Bir el. Birinin eli, bu bileği tutmuş. İnce parmaklı bir el; kaptanınkinin yarısı kadar.'],
      ['komiser', 'Gördünüz. Ben de gördüm.'],
      ['komiser', 'Biri onu tutmuş. Ya çekmek için. Ya bırakmamak için. Ya da bırakmak için.'],
      [N, 'Metin bileğe bakıyor. Sonra kendi ellerine. Kendi parmaklarının kalın, nasırlı olduğunu görüyor; bir şey anlıyor ve rahatlıyor, sonra rahatladığı için utanıyor.'],
      [N, 'Kaptanın öbür eli göğsünün üstünde. Parmakları ceketinin sol cebini kavramış; ölüm onu o hâlde bırakmış.'],
      [N, 'Cebin düğmesi açık. Perşembe gecesi anahtarını koyup düğmesini iliklediği cep. Şimdi boş.'],
      [N, 'Ölen bir adamın bileğinde bir el. Son vapur kimseyi beklemez. Ama biri onu bir an, bir saniye, tutmuş.']],
      next: 'f8' },

    f7b: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser başıyla izin veriyor; kendisi de peşinden geliyor. Kalası geçiyorsunuz. Kaygan. Islak.'],
      [N, 'Köşk. Kırk yıldır bir adamın yeri. Dümen soğuk. Pusulanın camındaki çatlak projektörün ışığında parlıyor.'],
      [N, 'Rıza Kaptan’ın çerçevesi duvarda. Son sefer de bir seferdir. Altında bir termos.'],
      [N, 'Pervazın üstünde iki bardak. İki. Birinde çay kalmış, soğuk. Öbürü boş, temiz; kenarında hiçbir iz yok.'],
      ['komiser', 'Misafiri varmış. Misafir çayını içmemiş.'],
      [N, 'Masanın üstünde mavi kaplı seyir defteri. Açık. Sayfaları nemden kabarmış.'],
      [N, 'Komiser eldivenini takıp defteri çeviriyor. Son yazılı sayfa bu akşamın tarihini taşıyor: “Hasköy. Bağlandı. Hava sakin. Kaptan köşkte.”'],
      [N, 'Altında bir satır daha, iri ve yuvarlak: “Rıza’nın kızına bir şans.” Sonra bir boşluk. Sonraki sayfa yok; kenarı yırtılmış, taze.'],
      [N, 'Defterin yanında bir kalem. Kurşun kalem, kısa, ucu kör. Kaptan bastırarak yazardı; kalemin ucu bunu anlatıyor.'],
      [N, 'Komiser yırtık sayfanın altındaki sayfaya eğiliyor. Işığı yana çeviriyor. Sayfanın yüzeyinde, mürekkepsiz, hafif çukurlar.'],
      ['komiser', 'Kalem izi. Üstteki sayfaya bastırarak yazmış. Laboratuvar okur bunu. Bir hafta. Belki iki.'],
      [N, 'Fikret pervazda değil. Korkuluk boş. Bu vapurda Fikret’in olmadığı ilk gece.']],
      next: 'f8' },

    f7c: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kalasın başına eğiliyorsun. Projektörün ışığında tahtalar gümüş gibi parlıyor; yosunlar, su, tuz.'],
      [N, 'Ayak izleri. Kalın tabanlı, büyük; Kaptanın ayakkabıları olmalı. Ve Metin’in botları, suya atlarken bıraktığı derin izler.'],
      [N, 'Bir de başka bir iz. Küçük, düz tabanlı, topuksuz. Kalasın ortasına kadar gidip dönüyor. Bir kere.'],
      [N, 'Topuksuz. Perşembe gecesi karanlıkta, salonda, montunun yanından geçen adımlar da topuksuzdu.', 'salonda_kaldin'],
      [N, 'Ece ince topuklu çizmeler giyer. Sevim alçak topuklu iskarpinler. Bu iz kimin?'],
      ['komiser', 'Ben de gördüm. Fotoğrafladık. Yağmur başlarsa kaybolur.'],
      [N, 'Kalasın kenarında, tahtaların arasına sıkışmış küçük beyaz bir şey. Eğiliyorsun. Bir kâğıt parçası, ıslak.'],
      [N, 'Dört kere katlanmış. Kenarları tırnakla bastırılmış.'],
      [N, 'Komiser eldivenli eliyle alıyor. Açmıyor; bir poşete koyuyor. Gözleri seninkilere bakıyor.'],
      ['komiser', 'Peçete. Perşembe gecesi ödülün üstünde de peçete lifleri vardı. Bu şehirde herkes peçete kullanır.'],
      ['komiser', 'Ama herkes dört kere katlamaz.'],
      [N, 'Bunu söylerken sesi hiç değişmiyor. Yalnızca poşetin ağzını iki kere katlıyor, kendisi de farkında olmadan.']],
      next: 'f8' },

    f8: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], son: true, lines: [
      [N, 'Ambulans geliyor. Sedye. Örtü. Kaptan Hayri kırk yıl sonra ilk kez bir kalası yatarak iniyor.'],
      [N, 'Metin sedyenin yanında yürüyor. Elini sedyenin kenarına koyuyor. Bir kalasın korkuluğuna tutunur gibi.'],
      [N, 'Komiser Feride kalasın başında. Kaptanın telefonu bir poşetin içinde, elinde. Ekranına bakıyor.'],
      ['komiser', 'Son aramalar. Yirmi üçü kırk: 112.'],
      ['komiser', 'Ondan önce, yirmi üçü beş: giden arama. Rehberde kayıtlı ad...'],
      [N, 'Durup sana bakıyor.'],
      ['komiser', 'Rıza’nın kızı.'],
      [N, 'Rıza’nın kızı. Ad değil; bir unvan. Kaptan yirmi iki yıl onun adını telefonuna bile yazamamış.'],
      [N, 'Komiser telefonu cebine koyuyor. Bir şey daha söyleyecek; söylemiyor. Ambulansın kapısı kapanıyor.'],
      [N, 'Kemal Usta’nın önlüğünde bir zarf duruyor. Ben gelmezsem gazeteciye. Kaptan gelmedi.', 'zarf_bekle'],
      [N, 'Cebinde bir noter kâğıdı var. Tanık oldum; tanıklık etmedim. Şimdi o tanıklığı kimse etmeyecek.', 'zarf_actin'],
      [N, 'Onu tersanede kalasın başına çağırmıştı demek, Karaköy’e değil. Ya da iki kalas vardı: biri onun için, biri senin için.', 'bekledin_karakoy'],
      [N, 'Telefonun titriyor. Bir mesaj. Saat on ikiyi elli iki geçiyor.'],
      [N, 'Nazlı.'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin dediğin gibi gittim.”', 'nazli_git'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin sözünü dinlemedim; yine de gelmedi.”', 'nazli_gitme'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Cevap vermedin; ben de bekledim.”', 'nazli_cevapsiz'],
      [N, 'Karaköy. Kalasın başı. On bir buçuktan on ikiye kadar.'],
      [N, 'Sen de oradaydın. On ikiye yirmi kala vardın. İskele bomboştu; bir balıkçı, bir simitçinin indirilmiş tentesi.', '!tersaneye_kostun'],
      [N, 'Sen de oradaydın, bir taksiye atlamadan önce. İskele bomboştu; bir balıkçı, bir simitçinin indirilmiş tentesi.', 'tersaneye_kostun'],
      [N, 'Nazlı Erk orada değildi.'],
      [N, 'Ya da oradaydı da sen görmedin. İskelenin saçağı uzun, karanlık, köşeleri derin. Bir kadın, kimse onu görmesin isterse, o saçağın altında kaybolabilir.'],
      [N, 'Ama bunu düşünürken bile inanmıyorsun. Bankta oturan sana kimse bakmadı. Sen de kimseye bakmadın; çünkü kimse yoktu.'],
      [N, 'Telefonu cebine koyuyorsun. Komiser yanında. Mesajı gördüğünü bilmiyorsun; yüzünden okuyor olabilir.'],
      [N, 'Akşam onu aradığında evde olduğunu, yazdığını söylemişti. Belki giderim, belki gitmem. Şimdi gittiğini yazıyor; ama başka bir kalasa.', 'nazliyi_aradin6'],
      [N, 'Metin ambulansın arkasından dönüyor. Yüzün yanına geliyor. Bir şey söylemiyor; alnını omzuna dayıyor. Bir saniye. Sonra çekiliyor.'],
      [N, 'Tulumu ıslak. Ellerindeki kesik kanamaya devam ediyor. Bir mendil çıkarıp sarıyorsun; o bakıyor, sen sarıyorsun.'],
      ['metin', 'Akşam dokuzda bıraktım onu. “Git” dedi. “Ben köşkte kalacağım. Biriyle konuşacağım.” Kiminle, sormadım.'],
      ['metin', 'Sormadım. Kalsaydım. Kalsaydım belki...'],
      [N, 'Komiser Metin’e bakıyor. Uzun. Bir şey yazıyor defterine. Metin bunu görmüyor; sen görüyorsun.'],
      [N, 'Rıhtımın ucunda, paslı bir vincin tepesinde bir martı. Tek ayağının üstünde. Sana bakıyor.'],
      [N, 'Bir kadın sesi, bir bilek, bir yırtık sayfa. Ve senin saatinle uyuşmayan bir mesaj. Kim yalan söylüyor? Ya da kim, bu sefer, doğruyu söylemiyor?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Kimin Sesi. Bir 112 kaydı, bir yırtık sayfanın izi ve kelepçeyle götürülen, senin hiç beklemediğin biri.' }
  }
};
