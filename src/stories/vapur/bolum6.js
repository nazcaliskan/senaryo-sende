import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Birinci Mevki · 1. Sezon · Bölüm 6: "İskele Kahvesi"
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
    f1: { set: 'apartman', bolum: 'Bölüm 6 · İskele Kahvesi', mood: 'gece', on: [], lines: [
      [N, 'Bu bölümün sonunda bir adam ölecek. Şu an, gece yarısına on kala, sağ ve bir telefonun öbür ucunda birine bir şans vermeye hazırlanıyor.'],
      [N, 'Ekranda Nazlı’nın mesajı: “Gitmeli miyim; sen olsan gider miydin?”'],
      [N, 'Panonun önündesin; 2003 kâğıdının altında Hayri’nin adı var ve okun ucu hâlâ boşlukta asılı.'],
      [N, 'Kaptan önce birine, Rıza Kaptan’ın hatırına bir şans vermek istiyor. O birinin kim olduğunu ikiniz de biliyorsunuz ve şimdi o biri sana soruyor.'],
      [N, 'Bu akşam ona babasının neden öldüğünü sen söyledin; şimdi o, babasının ölümünde parası olan adamla görüşmeli mi diye sana soruyor.', 'nazliya_soyledin'],
      [N, 'Nazlı mektubu bilmiyor; babasının son gecesinde bir yapımcının parası olduğunu da. Kaptan ona bunu mu anlatacak?', '!nazliya_soyledin'],
      [N, 'Kaptana bir gün beklemeyi kabul ettin: gece yarısı, kalasın başı. Ondan önce de o şans.', 'hayriye_evet'],
      [N, 'Kaptandan hemen anlatmasını istedin, anlatmadı; önce o şans, dedi.', 'hayriye_simdi'],
      [N, 'Kaptana Komisere gitmesini söyledin; önce sana, sonra ona, dedi. Bir de ondan önce...', 'hayri_komisere'],
      [N, 'Ekranın üstünde Nazlı’nın adı; aslında kayıtlı değil, zarfın arkasından aldığın numara. Kaydederken ne yazacağını bilememiş, sonunda tek bir harf yazmıştın.'],
      [N, 'N. Cemal Ulubay’ın telefonundaki gibi. Yazarken fark etmemiştin; şimdi fark ediyor ve bir an ürperiyorsun.'],
      [N, 'Balkon kapısı aralık, deniz karanlık. Kadıköy’den son vapurun düdüğü geliyor; bir gece önce aynı düdük, iki gece önce aynı saat.'],
      [N, 'Parmakların ekranın üstünde; bir cevap, iki insanın arasında ya bir köprü ya da bir duvar olacak.']],
      ipucu: 'Bu cevabı Nazlı unutmayacak. Ne yazarsan yaz, o gece neler olacağı değişmeyebilir; ama sonra, o geceyi nasıl anlatacağı değişir.',
      choices: [
        { t: '“Git. Bir insanın sana anlatacak bir şeyi varsa dinle.”', to: 'f1a', set: 'nazli_git', guven: { nazli: +1 } },
        { t: '“Gitme. Ne söyleyecekse Komisere söylesin.”', to: 'f1b', set: 'nazli_gitme', guven: { komiser: +1 } },
        { t: 'Cevap yazma. Telefonu kapat.', to: 'f1c', set: 'nazli_cevapsiz', guven: { nazli: -1 } }] },

    f1a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun: “Git. Bir insanın sana anlatacak bir şeyi varsa dinle.”'],
      [N, 'Gönderiyorsun; iki gri tik, sonra mavi.'],
      [N, 'Cevap hemen gelmiyor. Beş dakika boyunca telefonu ekranı yukarı bakacak şekilde masada tutuyorsun.'],
      [N, 'Sonra tek bir kelime: “Dinlerim.” Bir nokta; yalnızca bir nokta.'],
      [N, 'Bu hafta ilk kez Nazlı Erk bir cümleyi bitiriyor.'],
      [N, 'Telefonu ters çevirip yatağa uzanıyorsun. Gözlerini kapatınca ıslak, uzun bir kalas görüyorsun; bir ucunda bir kaptan, öbür ucunda bir kadın.'],
      [N, 'Ortasında kimse yok. Uyuyorsun ve rüyanda bir düdük iki kez, kısa kısa çalıyor.']],
      next: 'f2' },

    f1b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun: “Gitme. Ne söyleyecekse Komisere söylesin.”'],
      [N, 'Gönderiyorsun; iki gri tik, sonra mavi, sonra ekranın üstünde “yazıyor”.'],
      [N, 'Kayboluyor, beliriyor, kayboluyor.'],
      [N, 'Perşembe gecesi Cemal Ulubay’a mesaj atan biri olsaydın aynı şeyi görecektin; belki gördün de.', 'mesaj_attin'],
      [N, 'Sonunda cevap geliyor: “Haklısın; ama ben haklı olanı hiç seçmedim.”'],
      [N, 'Bir noktalı virgül ve seçilmemiş bir haklılığın sessizliği.']],
      next: 'f2' },

    f1c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu kapatıyorsun; ekran kararıyor ve karanlık camda kendi yüzünü görüyorsun.'],
      [N, 'Bir soruya cevap vermemek; perşembe gecesi Cemal Ulubay da sana bunu yapmıştı, okumuş ve cevap vermemişti.'],
      [N, 'Şimdi aynısını sen yapıyorsun ve bunun nasıl bir his olduğunu ilk kez öbür taraftan öğreniyorsun.'],
      [N, 'Yatağa uzanıyorsun ama uyumuyorsun; balkondan son vapurun bir kez, uzun çalan düdüğü geliyor.'],
      [N, 'Telefon kapalı. Nazlı bir cevap mı bekliyor, yoksa cevapsızlığı da bir cevap olarak okumayı çoktan öğrenmiş mi?']],
      next: 'f2' },

    // ---------- Kuzguncuk ----------
    f2: { set: 'kuzguncuk', mood: 'safak', on: ['metin', 'yusuf'], lines: [
      [N, 'Pazar sabahı, Kuzguncuk. Üsküdar’dan sahil yolu boyunca yürüyerek geliyorsun; balıkçılar, oltalar ve kovalarda istavritler.'],
      [N, 'İskelenin karşısında eski bir kahve var, önündeki çınarın altında tavla masaları; taşların şakırtısı ve çay bardaklarının tıkırtısı.'],
      [N, 'Metin kahvenin önünde seni bekliyor; tulumunu çıkarmış, bir gömlek ve kazak giymiş. Onu ilk kez yağsız, issiz görüyorsun.', 'metin>=3'],
      [N, 'Başka biri gibi; ya da tam kendisi, yalnızca makine dairesinin dışında.', 'metin>=3'],
      [N, 'Dün akşam ona babasıyla konuşmak istediğini yazmıştın; cevap sabah altıda gelmişti: “Dokuzda kahvede. Ben de gelirim. Konuşmazsa ben konuşturamam ama.”'],
      [N, 'Metin seni görünce elini kaldırıyor ve başıyla kahvenin en köşesindeki masayı gösteriyor.'],
      [N, 'Çınarın en kalın dalının altında, yalnız bir masada yetmişlerinde bir adam tek başına tavla oynuyor; iki tarafı da kendisi oynuyor.'],
      [N, 'Kasketli, beyaz bıyıklı; masanın kenarına sapı oyma bir çapa olan bir baston dayanmış.'],
      [N, 'Mürettebat odasındaki çapa değil bu; daha kaba, daha yıpranmış. Ama aynı el, aynı denizin adamı.'],
      ['metin', 'Babam. Yusuf Reis. Sağ kulağı az duyar; soluna otur.'],
      ['metin', 'Bir de... sabırlı ol. Yirmi iki yıldır kimseyle konuşmadı bu konuda. Benimle bile.'],
      [N, 'Masaya yaklaşıyorsun ama Yusuf Reis başını kaldırmıyor; zarları atıyor, dü se, ve taşlarını oynuyor.'],
      [N, 'Sonra öbür tarafa geçip onun zarlarını atıyor; kendi kendini yeniyor, ya da kendine yeniliyor, ikisi de aynı kapıya çıkıyor.'],
      [N, 'Kahveci sormadan Yusuf Reis’in önüne bir çay bırakıyor; yirmi iki yıldır aynı masa, aynı çay, belli.'],
      [N, 'Çayın yanında tek bir şeker var. Yusuf Reis onu atmıyor; tabağın kenarına, bardağın dibine bir nöbetçi gibi diziyor.'],
      [N, 'Masaya bir adım daha yaklaşınca gölgen tavlanın üstüne düşüyor. Yaşlı adam zarları atmayı bırakıyor, ama başını hâlâ kaldırmıyor.']],
      ipucu: 'Yaşlı bir tayfanın kapısı üç şeyle açılır: bir oyun, bir haber ya da bir söz. Hangisiyle çalarsan, o kapıdan o kadarı girer.',
      choices: [
        { t: 'Karşısına otur, zarları al: “Bir el oynayalım.”', to: 'f2a', set: 'tavla_oynadin', toast: 'Yusuf Reis ilk kez başını kaldırdı.' },
        { t: '“Cemal Ulubay ölmeden önce bir mektup yazdı. 2003’ü anlatıyor.”', to: 'f2b', set: 'mektubu_soyledin6' },
        { t: 'Alçak sesle, sol kulağına: “Son vapur kimseyi beklemez.”', to: 'f2c', set: 'sozu_soyledin', guven: { metin: +1 } }] },

    f2a: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Karşısına oturup zarları alıyorsun. Yusuf Reis taşları kendi tarafına toplamadan önce bir an duruyor.'],
      [N, 'Sonra sessizce taşları diziyor; beyazlar sende, siyahlar onda.'],
      [N, 'Hiç konuşmadan oynuyorsunuz; yalnızca zarların şakırtısı ve Yusuf Reis’in arada bir dilinin altından kaçan bir “hı”.'],
      [N, 'İlk eli kaybediyorsun, hem de kötü kaybediyorsun; daha iki taşın toplanmamışken.'],
      ['yusuf', 'Acele ediyorsun. Kapıyı açmadan çıkmaya çalışıyorsun.'],
      ['yusuf', 'Rıza Kaptan da böyle derdi bana. Gençken. “Yusuf, acele eden vapur iskeleye çarpar.”'],
      [N, 'Adı sen sormadan kendisi söyledi. Taşları yeniden dizerken eli titremiyor, ama yavaş.'],
      ['yusuf', 'İkinci el. Bu sefer acele etme. Ben de anlatayım; sen de dinle.'],
      [N, 'Metin kahvenin kapısında, babasının sesini duyunca olduğu yerde donup kalıyor; elindeki çay tepsisi bir an eğiliyor.'],
      [N, 'Sonra tepsiyi bir masaya bırakıp yanınıza geliyor ve babasının arkasında, elleri ceplerinde, bir nöbetçi gibi ayakta duruyor.']],
      next: 'f3' },

    f2b: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Söylüyorsun: mektup, 2003, bir yapımcı, bir çekim, bir zarf.'],
      [N, 'Yusuf Reis zarları atmak üzereyken duruyor; avucu kapalı kalıyor ve zarlar içinde bir kalp gibi atıyor.'],
      ['yusuf', 'Yazmış mı?'],
      [N, 'Başını sallıyorsun.'],
      ['yusuf', 'Yirmi iki yıl. Ben tek kelime söylemedim; o yazmış.'],
      [N, 'Zarları atıyor, şeş beş geliyor, ama bakmıyor bile.'],
      ['yusuf', 'Ölünce yazmış. Yaşarken yazsaydı, ben de yaşarken konuşurdum.'],
      [N, 'Sesi sert değil, yalnızca çok yorgun; bir halatı yirmi iki yıl tutup sonunda bırakmış birinin sesi.'],
      [N, 'Metin babasının konuştuğunu görünce yanınıza gelmiyor; dinlemeye yetecek kadar yakın, ama uzak bir sandalyeye oturuyor.']],
      next: 'f3' },

    f2c: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Soluna, iyi duyan kulağına eğilip fısıldıyorsun: “Son vapur kimseyi beklemez.”'],
      [N, 'Yusuf Reis’in eli taşın üstünde donup kalıyor ve bir süre kımıldamıyor; sonra taşı yerine koymadan elini çekiyor.'],
      [N, 'Başını kaldırıp sana bakıyor; gözleri sulu, mavi, yaşlı ve çok uyanık.'],
      ['yusuf', 'Bunu nereden duydun?'],
      [N, 'Bir e-postadan, diyorsun; bir romandan, bir fotoğrafın altından.'],
      ['yusuf', 'Ben her akşam duyardım. Karaköy’de, son düdükten önce. Kalasın başında, yolcular koşarken.'],
      ['yusuf', 'Sonra o, herkes binene kadar düdüğü çalmazdı. Söylediğinin tam tersini yapardı. Her akşam.'],
      [N, 'Metin kapıdan yanınıza yürüyüp babasının yanına oturuyor; babası ona bakmıyor, ama elini oğlunun dizine koyuyor.'],
      [N, 'Metin önce o ele, sonra sana bakıyor; yüzündeki şey bir teşekkür.']],
      next: 'f3' },

    f3: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      [N, 'Yusuf Reis anlatıyor; sesi alçak ve düz, bir seyir defterinin satırları gibi: saat, hava, olay.'],
      ['yusuf', 'Kasım. Perşembe. Bir yapım şirketi vapuru gece çekimi için kiralamış. Şirket para almış, bize söylememiş.'],
      ['yusuf', 'Akşam onda ışıklar, kablolar, kameralar. Bir de başlarında genç bir adam. Uzun paltolu. Cemal Ulubay.'],
      ['yusuf', 'Rıza Kaptan kırk yıl bu hatta çalıştı. Haydarpaşa’nın açığında bir dalgayı uzaktan tanırdı; hangisi kırılır, hangisi geçer.'],
      ['yusuf', 'Kızına her perşembe iki düdük çalardı. Biz tayfalar gülerdik; şirket kızardı, yakıt diye. O yine çalardı.'],
      ['yusuf', 'Hava kötüydü. Rıza Kaptan sabahtan beri göğsünü ovuyordu. “Mide” diyordu. Altmış iki yaşında; mide.'],
      ['yusuf', 'On biri on geçe köşkte oturdu. Yüzü kül gibi. “Seferi keselim” dedi. “Ben bu gece dümeni tutamam.”'],
      ['yusuf', 'Yapımcı köşke geldi. “İki sahne kaldı” dedi. “Yarım saat.” Rıza Kaptan “olmaz” dedi.'],
      [N, 'Yusuf Reis susup zarları avucunda çeviriyor; Metin babasının yüzüne değil, masanın tahtasına bakıyor.'],
      ['yusuf', 'Sonra yapımcı ikinci kaptanın yanına gitti. Hayri. Otuz dört yaşındaydı. Evli, iki çocuklu, kirada.'],
      ['yusuf', 'Ben merdivendeydim. Gördüm. Bir zarf. Hayri zarfı aldı, cebine koydu. Sonra köşke girip Rıza Kaptan’a “ben sürerim, siz dinlenin” dedi.'],
      ['yusuf', 'Rıza Kaptan dinlenmedi. Dümenin başından kalkmadı. “Benim vapurum” dedi. “Ben yanaştırırım.”'],
      ['yusuf', 'Yarım saat daha çektiler. Fırtınanın içinde, iki sahne. Kaptan dümende, göğsünü tutarak.'],
      ['yusuf', 'Sonra Kadıköy. Yanaştırdı. Halat atıldı, kalas kondu. Yolcular indi; kameralar, kablolar, o genç adam.'],
      ['yusuf', 'Kaptan köşkte oturdu. Kalkmadı.'],
      [N, 'Kahvenin içinden bir radyo, bir maç; biri “Gol!” diye bağırıyor ve kimse kımıldamıyor.'],
      ['yusuf', 'İskelede kızı bekliyordu. Elinde defter. Her perşembe beklerdi. O gece babası en son inmedi.'],
      ['yusuf', 'Ben kalası koşarak indim, kızın yanından geçtim. Ona bir şey söyleyemedim. Hâlâ söyleyemedim.'],
      [N, 'Metin başını kaldırıp babasının yüzüne bakıyor.'],
      ['metin', 'Sonra o adama vurdun. Kalasın üstünde. Ben gördüm. On yaşındaydım.'],
      ['yusuf', 'Vurdum. Bir kere. Bir ay sonra şirket beni çıkardı. Hayri kaptan oldu. Vapur yüzmeye devam etti.'],
      [N, 'Rıza Kaptan’ın adını Hayri’den ilk duyduğunda köşkte termostan çay içiyordun; Hayri o gece orada, yanında olduğunu söylemiş, zarftan hiç söz etmemişti.', 'riza_sordun'],
      [N, 'Yusuf Reis zarları masaya bırakıyor, atmıyor; şeş beş gelmiş gibi duruyorlar ama kimse saymıyor.']],
      ipucu: 'Bir yaşlı adamın hafızasında üç kapı var: son söz, kayıp defter, bir arkadaşın zarfı. Birini açtırabilirsin; öbürleri bir başka güne kalır.',
      choices: [
        { t: '“Rıza Kaptan’ın son sözleri neydi?”', to: 'f3a', set: 'son_sozler', guven: { metin: +1 } },
        { t: '“Köşkte bir defter varmış. Kahverengi. Ne oldu ona?”', to: 'f3b', set: 'defter_sordun' },
        { t: '“Hayri. Yirmi iki yıl. Onunla hiç konuştunuz mu?”', to: 'f3c', set: 'hayri_sordun6' }] },

    f3a: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Son sözleri.'],
      [N, 'Yusuf Reis gözlerini kapatıyor; hatırlamak için değil, hatırladığını görmemek için.'],
      ['yusuf', 'Halatı attıktan sonra köşke çıktım. Oturuyordu. Bana baktı. “Kızım iskelede mi?” dedi.'],
      ['yusuf', '“Evet kaptanım” dedim. “Defteriyle.”'],
      ['yusuf', '“Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      ['yusuf', 'Sonra gözlerini kapattı. Ben söylemedim kıza. Yirmi iki yıl. Söyleyemedim.'],
      [N, 'Bitmedi, durdu. Romanın ilk bölümünde kaptan kızının hikâyelerinin sonuna bir nokta ile bir virgül koyuyordu: bunlar bitmez, yalnızca durur.'],
      [N, 'Noktalı virgül. Bir babanın son sözü, bir kızın yirmi iki yıl boyunca her cümlesinin sonuna, bilmeden koyduğu işaret olmuş.'],
      [N, 'Metin elini babasının omzuna koyuyor; Yusuf Reis kımıldamıyor, ama başını çok hafifçe oğluna doğru eğiyor.'],
      ['metin', 'Bunu bana da hiç söylemedin.'],
      ['yusuf', 'Sen sormadın. Sen hep motorlara baktın. Ben de sevindim.']],
      next: 'f4' },

    f3b: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Yolcu defteri.'],
      [N, 'Yusuf Reis bıyığının altından çok kısa gülümsüyor.'],
      ['yusuf', 'Rıza Kaptan yolcuları yazardı. Adlarını değil. Hikâyelerini. Her gün aynı yerde inip hiç aynı yere gitmeyen adam. Her sabah ağlayıp akşam gülen kadın.'],
      ['yusuf', 'Kızı da okurdu. Kız kendi hikâyelerini yazardı, babası onunkileri. Bir yarış gibi.'],
      ['yusuf', 'O gece köşkte, dümenin yanındaydı. Kaptan son sayfaya bir şey yazdı, on biri on beş gibi. Göğsünü tutarken.'],
      ['yusuf', 'Kaptan öldükten sonra köşke çıktığımda defter yoktu. Ben her yere baktım. Hayri de baktı; yoktu.'],
      ['yusuf', 'Sonra o genç adamı hatırladım. Köşke gelip giden. Kalası en son o inmişti, paltosunun altında bir şey bastırarak.'],
      [N, 'Kahverengi, kalın, deri kaplı; Sevim’in sözleri aklına geliyor: o gece eve bir defter getirdi, kendi defteri değildi.', 'sevime_defter'],
      [N, 'Kahverengi bir defter ve ölen bir adamın son sayfası. Şimdi nerede?'],
      ['yusuf', 'Kızı o defteri hiç sormadı. Belki bilmiyordu. Belki bildiğini kimseye söylemedi.'],
      ['yusuf', 'O kız hep bildiğini kimseye söylemezdi. Babası gibi.']],
      next: 'f4' },

    f3c: { set: 'kuzguncuk', mood: 'gece', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Hayri.'],
      [N, 'Yusuf Reis adı bir taş gibi masaya bırakıyor.'],
      ['yusuf', 'Konuşmadık. Yirmi iki yıl. Bir kere Karaköy’de karşılaştık; o başını çevirdi, ben bastonumu.'],
      ['yusuf', 'Ama dün gece aradı. Yirmi iki yıl sonra. Numaramı Metin’in telefonundan almış.'],
      [N, 'Metin başını kaldırıyor; bilmiyormuş.'],
      ['yusuf', '“Yusuf” dedi. “Ben o parayı hiç harcamadım. Zarf hâlâ dolapta.” Sonra sustu.'],
      ['yusuf', '“Yarın bir şey yapacağım” dedi. “Rıza’nın kızına bir şans vereceğim. Sonra gazeteciye her şeyi anlatacağım.”'],
      ['yusuf', '“Sonra sen de bana bir şey söyle” dedi. “Affettim de. Ya da affetmedim de. Ama bir şey söyle.”'],
      ['yusuf', 'Ben de bir şey söylemedim. Telefonu kapattım.'],
      [N, 'Zarları alıp avucunda sıkıyor ve parmaklarının eklemleri bembeyaz kesiliyor.'],
      ['yusuf', 'Bu akşam ararım belki. Belki.'],
      [N, 'Belki. Bu hafta herkes sana belki diyor; bir şeyi yarına bırakmanın en kolay kelimesi.']],
      next: 'f4' },

    // ---------- Kuzguncuk yokuşu ----------
    f4: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Kahveden çıkıyorsunuz; Yusuf Reis masada kalıyor, tavlayı kapatmamış, taşlar yerinde, bir eli zarların üstünde.'],
      [N, 'Metin seni iki yanında renkli ahşap evler, pencerelerinde sardunyalar olan dar, dik, taş döşeli bir yokuşa götürüyor.'],
      [N, 'Bir bahçe duvarının üstünde bir kedi uyuyor, bir kadın balkondan ekmek almak için bir sepet sarkıtıyor; Kuzguncuk pazar sabahını hiç acele etmeden yaşıyor.'],
      ['metin', 'Burada büyüdüm. Şu mavi ev. İkinci kat. Pencerenin önünde bir vapur maketi vardı, ben yapmıştım. Hâlâ orada mı, bilmiyorum.'],
      [N, 'Yokuşun yarısında durup arkasını dönüyor ve denize bakıyor; buradan Boğaz bir kartpostal gibi: vapurlar, martılar, karşıda Beşiktaş.'],
      ['metin', 'Babam yirmi iki yıl sustu. Bugün sana anlattı. Ben yirmi iki yıl bekledim.'],
      ['metin', 'Sana kızmam lazım belki. Kıskanmam. Ama kızamıyorum.'],
      [N, 'Sesi yumuşak; bir itiraf değil, bir şaşkınlık.'],
      [N, 'Dün akşam vapurun merdiveninde başını onun omzuna yaslamıştın; şimdi aynı omuz bir yokuşun ortasında, bir karış ötende.', 'guvertede_kaldin'],
      [N, 'Dün akşam ona bir şey söylemeden gitmiştin; cebinde hâlâ makine dairesinin yedek anahtarı ve tahta martı var.', 'iskeleden_gittin'],
      [N, 'Dün akşam ona babasını sormuştun; babam kimseyle konuşmaz, demişti. Seninle konuştu.', 'metin_anlatti'],
      [N, 'Metin sana dönüyor; yokuşun eğimi yüzünden ikiniz şimdi aynı boydasınız ve gözleri gözlerinin hizasında.'],
      [N, 'Rüzgâr saçını yüzüne savuruyor. Elini kaldırıp itecek gibi oluyor, bu sefer elinde gres de yok; yine de duruyor.'],
      [N, 'Yokuşun başındaki bir fırının bacasından duman çıkıyor ve sıcak ekmek kokusu iniyor; elinde poşetle bir çocuk koşarak yanınızdan geçiyor.'],
      [N, 'Metin çocuğun arkasından bakıyor ve bir an yüzünde, bir babanın elini tutup kalası koşarak inen on yaşında bir çocuk görüyorsun.'],
      [N, 'Bu dördüncü kez; saymayı hiç bırakmadın.']],
      ipucu: 'Bu yokuşta bir an var ve uzun sürmeyecek. Ya onu yaşarsın ya sorarsın ya da yokuşu inersin. Üçü de bir şey değiştirir.',
      choices: [
        { t: 'Elini tut, onun yerine sen it saçı. Sonra yaklaş.', to: 'f4a', set: 'yokusta_opustun', guven: { metin: +1 }, toast: 'Metin gözlerini kapattı.' },
        { t: '“Neden bana anlatmadın? Makine dairesinde, kapının arkasında?”', to: 'f4b', set: 'yokusta_sordun' },
        { t: 'Gülümse, bir adım geri çekil: “Karaköy’e geç kalacağız.”', to: 'f4c', set: 'yokustan_indin', guven: { metin: -1 } }] },

    f4a: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Havada, yüzünün yanında duran elini tutuyorsun; indirmiyorsun, saçını onun parmaklarının arasından kendin itiyorsun.'],
      [N, 'Metin bir an kımıldamıyor, sonra gözlerini kapatıyor.'],
      [N, 'Yaklaşıyorsun; bir karış, yarım karış. Rüzgâr, martılar, bir yerde bir radyo; hepsi bir anda uzaklaşıyor.'],
      [N, 'Dudakları önce soğuk, sonra değil; bir saniye, iki. Bir yerde bir balkon kapısı açılıp kapanıyor.'],
      [N, 'Ayrıldığınızda Metin gözlerini hemen açmıyor; açınca bir çocuk gibi utanarak güldüğünü ve alnını alnına dayadığını görüyorsun.'],
      ['metin', 'Bu yokuşta... yani... burada büyüdüm dedim ya.'],
      ['metin', 'Bundan sonra burada büyüdüm diyemeyeceğim. Burada başka bir şey oldu diyeceğim.'],
      [N, 'Yukarıdaki balkonda ekmek sepetini sarkıtan kadın sepeti yarı yolda durdurmuş size bakıyor; gülümseyip sepeti indirmeye devam ediyor. Kuzguncuk her şeyi görür ve hiçbir şey söylemez.']],
      next: 'f5' },

    f4b: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Soruyorsun: neden anlatmadı? Makine dairesinde, karanlıkta elini tutarken, mürettebat odasının kapısının ardında.'],
      [N, 'Metin elini indiriyor; yüzünde bir şey kırılıyor, sonra toparlanıyor.'],
      ['metin', 'Çünkü anlatsaydım, o adamı ben öldürmüşüm gibi bakacaktın bana.'],
      ['metin', 'On yaşındaydım. O adam babamı işsiz bıraktı. Kaptanımızı öldürdü. Sonra on altı yıl her perşembe benim vapurumda yolculuk etti.'],
      ['metin', 'Ve ben onun salonunun kaloriferini yaktım. Her perşembe. Motivi olan biri varsa, benim.'],
      [N, 'Yokuşun taşlarına bakıp ayakkabısının ucuyla bir taşın kenarındaki yosunu eşeliyor.'],
      ['metin', 'Yapmadım. Biliyorsun. Ama bunu senden duymak istedim; benden duymanı istemedim.'],
      [N, 'Ona baktığında gördüğün şey bir şüpheli değil, bir oğul; babasının sustuğu yirmi iki yılı tek başına taşımış bir adam.'],
      [N, 'Elini tutuyorsun ve ikiniz de bir şey demiyorsunuz; yokuşu birlikte inmeye başlıyorsunuz.']],
      next: 'f5' },

    f4c: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Gülümseyip bir adım geri çekiliyor ve Karaköy’e geç kalacağınızı söylüyorsun.'],
      [N, 'Metin elini indirip gülüyor; ama gülüşü bir an gecikiyor.'],
      ['metin', 'Haklısın. Vapur bugün çekilecek. Tersaneye.'],
      ['metin', 'Benim de orada olmam lazım. Makinistsiz çekilmez; çekilir aslında, ama ben bakmak istiyorum.'],
      [N, 'Yokuşu iniyorsunuz; aranızda bir karış, ne çok ne az, tam bir karış.'],
      [N, 'İskeleye vardığınızda Metin sana dönüyor: “Bir dahaki yokuşta.” Soru değil, bir randevu.'],
      [N, 'Üsküdar vapuruna biniyorsunuz; Metin ayakta, sen oturuyorsun. Aranızda artık bir karış değil, bir sıra var.'],
      [N, 'Vapurun salonundaki çay ocağından çaycı iki bardak getiriyor. Metin seninkine iki şeker koyuyor, sonra bir şey sormak ister gibi durup sana bakıyor; sormuyor.']],
      next: 'f5' },

    // ---------- Karaköy, öğleden sonra ----------
    f5: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Karaköy, öğleden sonra üç. Nilüfer Hanım’ın polis şeridi sökülüyor; iskeleye yanaşmış bir römorkörden kalın bir halat vapurun baş tarafına bağlanıyor.'],
      [N, 'Metin vapura atlıyor ve seni iskelede bırakıyor. Köşkün camında kasketi başında, kollarını kavuşturmuş Kaptan Hayri’nin yüzü var.'],
      [N, 'Dümende değil; dümen artık hiçbir şeyi yönlendirmiyor, römorkör çekecek. Yine de oraya, dümenin yanına geçmiş.'],
      [N, 'Kemal Usta termosuyla iskele babasının dibinde; seni görünce kalkıyor ve bu sefer çay doldurmuyor.'],
      ['kemal', 'Kaptan sabah geldi. Bana bunu verdi.'],
      [N, 'Önlüğünün cebinden üstünde iri, yuvarlak bir el yazısıyla “Gazeteciye. Ben gelmezsem.” yazan kalın, kahverengi bir zarf çıkarıyor.'],
      ['kemal', '“Yarın sabaha kadar sende dursun” dedi. “Ben gelmezsem gazeteciye ver.” Kırk yıllık kaptan bana bir şey emanet etti; ilk kez.'],
      ['kemal', 'Yarın sabah değil ama. Sen buradasın. Ben de yaşlıyım; unutkanım. Yarın sabah olduğunu unutabilirim.'],
      [N, 'Mektubu Kemal Usta’ya sen anlatmıştın; adı bir vakfın ilk adı. Dün akşam Kaptanla ilk kez yan yana oturup konuşmuşlar.', 'kemale_soyledin'],
      [N, 'Zarfı tartıyorsun; ince değil. İçinde kâğıtlar ve resmi bir belge gibi katlanmış, sert bir şey var.'],
      [N, 'Römorkör düdüğünü çalıyor ve vapur iskeleden ayrılıyor. Köşkün camından Kaptan bir an sana bakıp elini kasketine götürüyor; bir selam.'],
      [N, 'Ben gelmezsem. Gelecek mi?']],
      ipucu: 'Bir zarf bir sözü bozar ya da korur. Şimdi açarsan bir şey öğrenirsin ama bir adamın güvenini delersin. Komisere verirsen kendi elinden çıkar.',
      choices: [
        { t: 'Zarfı şimdi aç.', to: 'f5a', set: 'zarf_actin', delil: 'sozlesme_2004', toast: 'Zarfın ağzı kolay açıldı. Yapıştırılmamıştı.' },
        { t: 'Zarfı Kemal Usta’ya geri ver: “Yarın sabaha kadar. Kaptanın dediği gibi.”', to: 'f5b', set: 'zarf_bekle', toast: 'Kemal Usta zarfı önlüğüne geri koydu. Gözleri yumuşadı.' },
        { t: 'Komiser Feride’yi ara: “Kaptan bir zarf bırakmış.”', to: 'f5c', set: 'zarf_komisere', guven: { komiser: +1 } }] },

    f5a: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı açıyorsun; yapıştırılmamış, kaptan kapatmamış bile. Açılsın diye mi, unuttuğu için mi?'],
      [N, 'İçinde iki şey var. Birincisi noter mühürlü, katlanmış resmi bir kâğıt: Beyoğlu 14. Noterliği, 12 Mart 2004.'],
      [N, 'Bir sözleşme. Eser: Son Vapur, roman. Yazar: Nazlı Erk. Bütün yayın, uyarlama ve kullanım hakları süresiz olarak Cemal Ulubay’a devredilmiştir.'],
      [N, 'Madde yedi: eserin yayın tarihini yapımcı belirler. Madde dokuz: yazarın adının kullanımı yapımcının takdirindedir.'],
      [N, 'En altta üç imza: Nazlı’nın küçük, dik, düzenli imzası, Cemal’in kocaman, eğri C’si ve üçüncüsü, tanık: Hayri Kaya.'],
      [N, 'Yirmi beş yaşında, babasını dört ay önce kaybetmiş bir kız, romanını babasının vapurunda para alan adamın tanıklığıyla, babasının ölümüne sebep olan adama veriyor.'],
      [N, 'Ve hiçbir şeyden haberi yok.'],
      [N, 'İkinci şey Kaptanın iri, yuvarlak yazısıyla tek satırlık bir kâğıt parçası: “Bu kâğıdı yirmi iki yıl sakladım. Tanık oldum; tanıklık etmedim.”'],
      [N, 'Kemal Usta omzunun üstünden bakıyor; gözlüğü olmadığı için okuyamıyor, ama yüzünden bir şeyi anlıyor.'],
      ['kemal', 'Kötü bir şey mi?'],
      [N, 'Eski bir şey, diyorsun. Eski şeyler bazen kötüdür, diyor Kemal Usta, yeniden okunana kadar.'],
      [N, 'Kâğıtları zarfa, zarfı montunun iç cebine koyuyorsun. Perşembe gecesi o cepte bir ölünün telefonu yatmıştı; şimdi ölü bir sözleşme.']],
      next: 'f5x' },

    f5b: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı Kemal Usta’ya geri uzatıp yarın sabaha kadar onda kalmasını söylüyorsun; Kaptanın dediği gibi.'],
      [N, 'Kemal Usta zarfı önlüğünün cebine koyup düğmesini ilikliyor; tıpkı Kaptanın perşembe gecesi anahtarını göğüs cebine koyduğu gibi.'],
      ['kemal', 'Sen iyi birisin. Merak ediyorsun ama sözü bozmuyorsun. Bu ikisi bir arada az olur.'],
      ['kemal', 'Kaptan gelir. Gelmezse... gelir.'],
      [N, 'Römorkörün arkasında vapur küçülerek Galata Köprüsü’nün altından geçiyor; bacası köprünün demirine değecek sanıyorsun, değmiyor.'],
      [N, 'Haliç’in içine doğru, Hasköy’e; son bakım, Kaptanın dediği gibi.']],
      next: 'f5x' },

    f5c: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Komiseri arıyorsun ve ilk çalışta açıyor; zarfı ve açmadığını anlatıyorsun.'],
      [N, '“Açmayın” diyor, “Kemal Usta’da kalsın. Akşama bir memur yollarım, tutanakla alırız.”'],
      [N, 'Bir an susuyor, sonra sesi bir polisin değil, bir insanın sesine dönüyor.'],
      [N, '“Kaptan bir şey yapacak” diyor, “hissediyorum. Tersaneye de bir memur yollayayım, akşam.”'],
      [N, 'Kemal Usta zarfı önlüğüne koyuyor, römorkör düdüğünü çalıyor ve vapur Haliç’in içine doğru küçülüyor.'],
      [N, 'Komiser akşam bir memur yollayacak; ama akşamın ne zaman olduğunu kimse söylemedi.'],
      [N, 'Kemal Usta “Polis mi alacak zarfı?” diye soruyor; başını sallıyorsun.'],
      [N, '“İyi” diyor, sonra bir süre susuyor: “Kaptan kızar mı?” Bunu sana değil, Haliç’e soruyor ve Haliç cevap vermiyor.']],
      next: 'f5x' },

    f5x: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      [N, 'İskelenin girişinde bir araba hızla duruyor, kapısı açık kalıyor; Bora inip koşarak geliyor, gözü Haliç’e doğru uzaklaşan vapurda.'],
      ['bora', 'Gitti mi? Kaptan gitti mi?'],
      ['bora', 'Ona söz vermiştim. Bugün konuşacaktık.'],
      [N, 'Soluk soluğa; gömleğinin yakası açık, kravatsız, gözleri kızarık. Dün asansörün kafesinin ardında ağlayan adam.'],
      [N, 'Ona babasının mektubunda adının geçmediğini söylemiştin; şimdi o mektuptan çıkmış bir adamı kovalıyor.', 'bora_gercek'],
      [N, 'Ona babasının onu korumak istediğini söylemiştin; bir yalan. Şimdi o yalanla, gözleri parıl parıl, bir vapurun peşinde.', 'bora_yarim'],
      ['bora', 'Kaptan on biri kırkta beni gördü. Köşkten. Kapıyı çaldığımı, sürgülü kapıya gittiğimi. Babamın sesini duymadığımı.'],
      ['bora', 'Polis bana inanmıyor. Bir tanık lazım. Kaptan tanıklık edecekti; ben de ona...'],
      [N, 'Cümlesini bitirmiyor; bitirmesine gerek yok. Cebinde dün çay bahçesinde gördüğün kalın bir zarf olduğunu biliyorsun.'],
      [N, 'Kapının pervazında dört kez katlanmış bir peçete bulup denize atmıştı; o peçeteyi de Kaptana anlatacak mıydı?', 'bora_kapi_sordun'],
      ['bora', 'Tersane nerede biliyor musun? Hasköy. Ben bu gece giderim. Kaptan yalnız olur. Konuşuruz.']],
      ipucu: 'Bora bu gece tersaneye gidecek. Onu durdurursan bir şey önlersin belki; nerede olacağını sorarsan bir şey bilirsin.',
      choices: [
        { t: '“Gitme. Kaptana para teklif edersen ikinizi de yakarsın.”', to: 'f5y', set: 'bora_uyardin', toast: 'Bora durdu. Sonra omuz silkti.' },
        { t: '“Kaçta gideceksin? Nerede olacaksın?”', to: 'f5y', set: 'bora_nerede' },
        { t: 'Geçiştir: “Bilmiyorum, Bora. Ben başka bir şeyle meşgulüm.”', to: 'f5y', set: 'bora_gecistirdin' }] },

    f5y: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      ['bora', 'Yakarsam yakarım. Zaten yanıyorum.', 'bora_uyardin'],
      [N, 'Ama sözün bir yerine takılıyor; elini bir an zarfın olduğu cebe götürüyor, sonra çekiyor.', 'bora_uyardin'],
      ['bora', 'Belki parayı vermem. Belki yalnızca konuşurum. Babam hiç yalnızca konuşmazdı.', 'bora_uyardin'],
      ['bora', 'On bir. Tersanenin kapısında. Arabam orada olur; gri, eski bir Alman arabası. Babamın.', 'bora_nerede'],
      [N, 'Defterine yazıyorsun; Bora bunu görünce yüzü bir an kararıyor, sonra omuz silkiyor.', 'bora_nerede'],
      ['bora', 'Yaz. Ben yazılmaya alıştım.', 'bora_nerede'],
      ['bora', 'Tamam. Herkes meşgul. Babam da hep meşguldü.', 'bora_gecistirdin'],
      [N, 'Arabasına geri yürüyüp kapıyı çarpmadan kapatıyor; bunun daha kötü olduğunu biliyorsun.', 'bora_gecistirdin'],
      [N, 'Bora arabasıyla gidiyor ve egzozunun dumanı iskelenin üstünde bir an asılı kalıyor.'],
      [N, 'Haliç’in içinde, uzakta, römorkörün düdüğü bir kez daha, kısa, bir kez çalıyor. Kimin için?']],
      next: 'f5z' },

    f5z: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Akşam iniyor ama Kemal Usta gitmiyor; Nilüfer Hanım’ın boş kalan yerinin yanında, iskele babasının dibinde oturmaya devam ediyor.'],
      [N, 'Termosundan iki bardak doldurup birini sana uzatıyor, öbürünü babanın üstüne, kimsenin olmadığı yere koyuyor.'],
      ['kemal', 'Kaptanın bardağı. Her akşam koyarım; içmez. Bir saat sonra ben içerim.'],
      ['kemal', 'Karısı dört yıl önce öldü. O zamandan beri eve geç gider. Ev boş, der. Vapur dolu.'],
      ['kemal', 'Fikret’e simit ufalar. Kimse görmesin diye arkasını döner. Kırk yıllık kaptan, bir martıya utana utana simit atar.'],
      [N, 'Gülüyor, sonra gülüşü bir yerde takılıyor ve bardağı iki eliyle tutuyor.'],
      ['kemal', 'Dün akşam ilk kez yanıma oturdu. Vakfı ona ben söyledim. Adımı. Sustu, sustu, sonra “Kemal” dedi. “Adın varmış.”', 'kemale_soyledin'],
      ['kemal', 'Bu sabah bana zarfı verirken elleri titriyordu. Kırk yıl dümende titremeyen eller.'],
      [N, 'Haliç’in ağzında bir ışık kıpırdıyor; bir tekne ya da bir şamandıra. Karanlıkta her ışık bir vapur gibi görünüyor.'],
      [N, 'Telefon avucunda; Nazlı’nın numarası, Komiserin kartvizitindeki numara, Tarık Abi’nin numarası. Gece yarısına daha dört saat var.'],
      [N, 'Kemal Usta bir şey yapacağını anlamış gibi bakıyor: “Ara. Kimi arayacaksan. Bu saatte herkes açar.”']],
      ipucu: 'Bu akşam bir arama yapabilirsin. Nazlı’ya nerede olacağını sorarsan bir cevap alırsın; o cevap sonra bir şeyi ölçmeye yarar. Komisere ya da Tarık Abi’ye ise başka bir şey verirsin.',
      choices: [
        { t: 'Nazlı’yı ara: “Bu gece neredesin?”', to: 'f5w', set: 'nazliyi_aradin6', guven: { nazli: -1 } },
        { t: 'Komiseri ara: “Kaptan bu gece birini bekliyor. Tersanede.”', to: 'f5w', set: 'komisere_tersane', guven: { komiser: +1 } },
        { t: 'Tarık Abi’yi ara: “Yarın sabah bir haberim olabilir.”', to: 'f5w', set: 'tarige_haber' }] },

    f5w: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Nazlı ikinci çalışta açıyor; arkasında hiçbir ses yok, kapalı pencereli bir oda ve belki bir daktilo.', 'nazliyi_aradin6'],
      ['nazli', 'Evdeyim. Yazıyorum. Kaptan gece yarısı dedi; ben de belki giderim, belki gitmem.', 'nazliyi_aradin6'],
      ['nazli', 'Sen neredesin? Rüzgâr sesi geliyor. İskeledesin. Hep iskeledesin.', 'nazliyi_aradin6'],
      [N, 'Hat kapanıyor: ev, yazmak, gece yarısı. Defterine bu üç kelimeyi, altlarına da bugünün saatini yazıyorsun.', 'nazliyi_aradin6'],
      [N, 'Komiser dinliyor: “Tersane. Hangi saatte?” Bilmediğini söylüyorsun. “Bir memur daha yollarım” diyor, “bir memur, bir sabır.”', 'komisere_tersane'],
      [N, 'Sonra sesini alçaltıyor: “Siz oraya gitmeyin. Kaptan size Karaköy dedi, Karaköy’de durun. Biri sizi yine bir yere yazmasın.”', 'komisere_tersane'],
      [N, 'Tarık Abi uykulu bir sesle açıyor: “Yarın sabah bir haber mi, bir istifa mı?” Bilmiyorsun. “O zaman yarın sabah konuşuruz” diyor.', 'tarige_haber'],
      [N, 'Kapatmadan önce ekliyor: “Dikkat et. Haber peşinden koşanı bazen ezer.”', 'tarige_haber'],
      [N, 'Kemal Usta Kaptanın soğumuş bardağını alıp bir yudumda içiyor ve yüzünü buruşturuyor.'],
      ['kemal', 'Şekersiz içerdi. Hep. Kırk yıl. Ben de bir kere şekersiz içtim; onun için.'],
      [N, 'Termosunu kapatıp kalkıyor, önlüğünün cebini yoklayıp zarfın yerinde olduğuna bakıyor ve iskelenin karanlığına doğru yürüyor.']],
      next: 'f6' },

    // ---------- Karaköy, gece yarısı ----------
    f6: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Karaköy, gece yarısına yirmi var. Son vapur on beş dakika önce kalktı; başka bir vapur, başka bir kaptan.'],
      [N, 'İskele boşalmış, simitçi tentesini indirmiş; yalnızca köprünün altında bir balıkçı, oltasını suya sarkıtmış, kımıldamadan bekliyor.'],
      [N, 'Nilüfer Hanım’ın her gece yanaştığı yer boş; kalas yok, yalnızca iskelenin kenarında iki demir baba ve birinin dibinde Kemal Usta’nın taburesinin izi.'],
      [N, 'Kaptan buraya gelecek: gece yarısı, kalasın başı. Kalas yok, ama yeri belli.'],
      [N, 'İskelenin saçağının altındaki banka oturuyorsun; tahtasına biri çakıyla bacasından üç çizgi duman çıkan bir vapur çizmiş.'],
      [N, 'Bekliyorsun. Rüzgâr hafif, su siyah; karşıda Eminönü’nün ışıkları, sağda Haliç’in karanlık ağzı.'],
      [N, 'Gece yarısına on, beş; kimse yok.'],
      [N, 'Telefonunu açıyorsun; ne Nazlı’dan bir mesaj var ne Kaptandan bir arama.'],
      [N, 'Telefonu kapatmıştın; açınca ekranda tek bir bildirim yok. Nazlı cevapsızlığına cevap vermemiş.', 'nazli_cevapsiz'],
      [N, 'Metin’den akşam dokuzda gelmiş bir mesaj var: “Vapuru bağladık. Ben çıkıyorum. Kaptan köşkte kaldı; bir işi varmış.”'],
      [N, 'Kaptan köşkte kalmış; Hasköy’de, burada değil.'],
      [N, 'Gece yarısı, kalasın başı. Peki kalasın başı neresi? Kalasın kendisi neredeyse orası mı?'],
      [N, 'Saat on ikiyi geçiyor; bir dakika, iki.']],
      ipucu: 'Beklemek bir sözü tutmaktır. Aramak bir kapıyı çalmaktır. Koşmak ise ikisini birden bırakmak. Hangisi daha geç kalır?',
      choices: [
        { t: 'Bekle. Söz gece yarısıydı; kaptanlar geç kalır.', to: 'f6a', set: 'bekledin_karakoy' },
        { t: 'Kaptanı ara.', to: 'f6a', set: 'hayriyi_aradin' },
        { t: 'Bir taksi çevir: “Hasköy. Tersane. Acele.”', to: 'f6a', set: 'tersaneye_kostun', guven: { komiser: +1 } }] },

    f6a: { set: 'iskele', mood: 'gergin', on: [], lines: [
      [N, 'Bekliyorsun: on iki on, on iki on beş. Balıkçı oltasını toplayıp sana bakarak başını sallıyor; ikiniz de bu gece bir şey tutamadınız.', 'bekledin_karakoy'],
      [N, 'Arıyorsun; çalıyor, çalıyor, çalıyor, sonra bir ses geliyor, ama Kaptanın değil, kayıtlı bir kadın sesi: “Aradığınız kişiye şu an ulaşılamıyor.”', 'hayriyi_aradin'],
      [N, 'Telefon kapalı değil, çalıyor ama açan yok; suyun içinde mi, bir cebin içinde mi çalıyor, bilmiyorsun.', 'hayriyi_aradin'],
      [N, 'Taksi Haliç kıyısından hızla geçiyor; şoför radyoyu kısıyor, yüzündeki ifadeden ne düşündüğünü anlıyorsun ama sormuyor.', 'tersaneye_kostun'],
      [N, 'Kasımpaşa, Hasköy; eski tersane duvarları, paslı vinçler, karanlık.', 'tersaneye_kostun'],
      [N, 'Telefon titriyor: Metin.'],
      [N, 'Tanımadığın bir ses; nefes nefese, kırık.'],
      ['metin', 'Neredesin? Tersaneye gel. Hemen.'],
      ['metin', 'Kaptan... Bekçi aradı beni. Suda bir şey var dedi. Vapurun yanında.'],
      ['metin', 'Polis geliyor. Ambulans geliyor. Ben buradayım. Kaptan...'],
      [N, 'Arkasından bir köpek havlıyor, bir zincir şakırdıyor ve biri bağırıyor: “Bir halat getirin, bir halat!”'],
      [N, 'Metin’in sesi hatta bir an kayboluyor; telefonu bir yere bırakıp suya doğru koşuyor olmalı. Sonra yeniden, bu sefer daha uzaktan geliyor.'],
      [N, 'Cümlesini bitirmiyor; hattın içinde bir siren, sonra bir başkası.'],
      [N, 'Taksinin arka koltuğunda telefonu kulağına bastırıyorsun; tersanenin kapısında mavi ışıklar dönüyor.', 'tersaneye_kostun'],
      [N, 'İlk taksiye atlıyorsun: Galata Köprüsü, Haliç kıyısı, Kasımpaşa. Yol yirmi dakika, ama on ikide alıyorsun.', '!tersaneye_kostun']],
      next: 'f7' },

    // ---------- Hasköy tersanesi ----------
    f7: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Hasköy tersanesinde projektörlerin beyaz ışığı rıhtımı bir sahneye çevirmiş; paslı vinçler, yağlı su ve havlayan bir köpek.'],
      [N, 'Nilüfer Hanım rıhtıma bağlı, kıçı suya gömük; kalası iskeleye uzatılmış, ıslak, kaygan ve yosunlu.'],
      [N, 'Kalasın dibinde, rıhtımın taşlarının üstünde bir örtü ve altında bir şekil var; kenarından sırılsıklam, apoletli bir kasket görünüyor.'],
      [N, 'Kaptan Hayri.'],
      [N, 'Dün gece telefonda sesini duydun, bu sabah köşkün camında elini kasketine götürüp sana selam verdi. Şimdi bir rıhtımın taşında, bir örtünün altında.'],
      [N, 'Bacakların bir an seni taşımıyor ve bir vinç direğine tutunuyorsun; demir soğuk, paslı, avucuna turuncu bir toz bulaşıyor.'],
      [N, 'Metin örtünün yanında diz çökmüş, tulumu belinden aşağı ıslak; suya girmiş. Elleri titriyor; gres yok, yalnızca su ve avuçlarında bir yerden kesilmiş bir kan.'],
      ['metin', 'Ben çıkardım. Bekçi gördü, ben atladım. Geç kalmışım.'],
      ['metin', 'Kalasla vapurun arasında. Halatların arasında. Başı...'],
      [N, 'Susuyor ve elini örtünün kenarına koyuyor, ama kaldırmıyor.'],
      [N, 'Komiser Feride rıhtımın öbür ucundan geliyor; paltosu açık, şapkası yok, saçı yine sıkı bir topuz ama bir tutamı kurtulup yüzüne düşmüş.'],
      [N, 'Seni görünce duruyor.'],
      ['komiser', 'Yine siz.'],
      [N, 'Sesinde suçlama yok, yorgunluk var; bir de başka bir şey, korku mu, kendine kızgınlık mı.'],
      ['komiser', 'Bir memur yollayacaktım. Akşam. Memur dokuzda geldi, Kaptan “iyiyim, gidin” dedi. Gitti.', 'zarf_komisere'],
      ['komiser', 'Saat yirmi üçü kırkta 112 aranmış. Kaptanın kendi telefonundan. Bir kadın sesi. Hasköy tersanesinde bir adam suya düştü, demiş.'],
      ['komiser', 'Ekip yirmi dakikada gelmiş. Kimse yok. Bekçi on ikiye doğru suda görmüş.'],
      [N, 'Bir kadın sesi, Kaptanın telefonundan. Kim?'],
      [N, 'Rıhtımın kenarındaki bekçi kulübesinin önünde elinde fenerle yaşlı bir bekçi, titreyerek bir polise anlatıyor; eliyle önce suyu, sonra kalası, sonra kendi gözlerini gösteriyor.'],
      [N, 'Rıhtımın öbür ucundaki otoparkta iki araba var: biri polis arabası, öbürü gri, eski bir Alman arabası; kapısı kilitli, içi boş.', 'bora_nerede'],
      [N, 'Rıhtımın öbür ucundaki otoparkta iki araba var: biri polis arabası, öbürü gri, eski bir Alman arabası. Kimin olduğunu bilmiyorsun; Bora’ya sormamıştın.', '!bora_nerede'],
      [N, 'Projektör bir an titriyor; vapurun köşkünde biri bir ışık yanık bırakmış ve kalasın üstünde ıslak izler var.'],
      [N, 'Komiser sana bakıyor; bir şey söylemeyecek, ama bakmana izin veriyor. Bir dakikan var, belki daha az.']],
      ipucu: 'Bir ölü, bir köşk, bir kalas. Hepsi bir şey anlatıyor ama yalnızca birini dinleyecek vaktin var.',
      choices: [
        { t: 'Örtünün kenarından Kaptanın ellerine bak.', to: 'f7a', set: 'bilege_baktin', delil: 'bilek_izi' },
        { t: 'Köşke çık. Işık neden yanıyor?', to: 'f7b', set: 'koske_baktin', guven: { komiser: +1 } },
        { t: 'Kalasa eğil. Islak izlere bak.', to: 'f7c', set: 'kalasa_baktin' }] },

    f7a: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Diz çöküyorsun ve Metin örtünün kenarını senin için biraz kaldırıyor; Kaptanın sağ eli taşın üstünde, avucu yukarı dönük.'],
      [N, 'Büyük, kalın parmaklı, kırk yıl dümen tutmuş bir el; tırnaklarının arasında pas ve yosun.'],
      [N, 'Bileğinin iç tarafında küçük, oval, yan yana dört morluk; öbür tarafta da daha büyük bir tane.'],
      [N, 'Bir el; birinin eli bu bileği tutmuş. İnce parmaklı bir el, kaptanınkinin yarısı kadar.'],
      ['komiser', 'Gördünüz. Ben de gördüm.'],
      ['komiser', 'Biri onu tutmuş. Ya çekmek için. Ya bırakmamak için. Ya da bırakmak için.'],
      [N, 'Metin önce bileğe, sonra kendi ellerine bakıyor; parmaklarının kalın ve nasırlı olduğunu görüp bir şey anlıyor ve rahatlıyor, sonra rahatladığı için utanıyor.'],
      [N, 'Kaptanın öbür eli göğsünün üstünde; parmakları ceketinin sol cebini kavramış, ölüm onu o hâlde bırakmış.'],
      [N, 'Cebin düğmesi açık; perşembe gecesi anahtarını koyup düğmesini iliklediği cep. Şimdi boş.'],
      [N, 'Ölen bir adamın bileğinde bir el izi. Son vapur kimseyi beklemez; ama biri onu bir an, bir saniye tutmuş.']],
      next: 'f8' },

    f7b: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser başıyla izin veriyor ve kendisi de peşinden geliyor; kaygan, ıslak kalası geçiyorsunuz.'],
      [N, 'Köşk; kırk yıldır bir adamın yeri. Dümen soğuk, pusulanın camındaki çatlak projektörün ışığında parlıyor.'],
      [N, 'Rıza Kaptan’ın çerçevesi duvarda, son sefer de bir seferdir; altında bir termos.'],
      [N, 'Pervazda iki bardak var; birinde soğumuş çay kalmış, öbürü boş, temiz ve kenarında hiçbir iz yok.'],
      ['komiser', 'Misafiri varmış. Misafir çayını içmemiş.'],
      [N, 'Masada mavi kaplı seyir defteri açık duruyor; sayfaları nemden kabarmış.'],
      [N, 'Komiser eldivenini takıp defteri çeviriyor. Son yazılı sayfa bu akşamın tarihini taşıyor: “Hasköy. Bağlandı. Hava sakin. Kaptan köşkte.”'],
      [N, 'Altında iri, yuvarlak bir satır daha: “Rıza’nın kızına bir şans.” Sonra bir boşluk; sonraki sayfa yok, kenarı taze yırtılmış.'],
      [N, 'Defterin yanında kısa, ucu kör bir kurşun kalem duruyor; kaptan bastırarak yazardı, kalemin ucu bunu anlatıyor.'],
      [N, 'Komiser yırtık sayfanın altındaki sayfaya eğilip ışığı yana çeviriyor; sayfanın yüzeyinde mürekkepsiz, hafif çukurlar var.'],
      ['komiser', 'Kalem izi. Üstteki sayfaya bastırarak yazmış. Laboratuvar okur bunu. Bir hafta. Belki iki.'],
      [N, 'Fikret pervazda değil, korkuluk boş; bu vapurda Fikret’in olmadığı ilk gece.']],
      next: 'f8' },

    f7c: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kalasın başına eğiliyorsun; projektörün ışığında tahtalar gümüş gibi parlıyor, yosun, su ve tuz.'],
      [N, 'Ayak izleri var: kalın tabanlı, büyük, Kaptanın ayakkabıları olmalı; bir de Metin’in suya atlarken bıraktığı derin bot izleri.'],
      [N, 'Ve başka bir iz: küçük, düz tabanlı, topuksuz; kalasın ortasına kadar gidip bir kez dönüyor.'],
      [N, 'Topuksuz. Perşembe gecesi karanlıkta, salonda montunun yanından geçen adımlar da topuksuzdu.', 'salonda_kaldin'],
      [N, 'Ece ince topuklu çizmeler giyer, Sevim alçak topuklu iskarpinler. Bu iz kimin?'],
      ['komiser', 'Ben de gördüm. Fotoğrafladık. Yağmur başlarsa kaybolur.'],
      [N, 'Kalasın kenarında, tahtaların arasına sıkışmış küçük, beyaz bir şey görüp eğiliyorsun: ıslak bir kâğıt parçası.'],
      [N, 'Dört kez katlanmış, kenarları tırnakla bastırılmış.'],
      [N, 'Komiser onu eldivenli eliyle alıp açmadan bir poşete koyuyor ve gözlerini sana dikiyor.'],
      ['komiser', 'Peçete. Perşembe gecesi ödülün üstünde de peçete lifleri vardı. Bu şehirde herkes peçete kullanır.'],
      ['komiser', 'Ama herkes dört kere katlamaz.'],
      [N, 'Bunu söylerken sesi hiç değişmiyor; yalnızca, kendisi de farkında olmadan, poşetin ağzını iki kez katlıyor.']],
      next: 'f8' },

    f8: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], son: true, lines: [
      [N, 'Ambulans, sedye, örtü; Kaptan Hayri kırk yıl sonra ilk kez bir kalası yatarak iniyor.'],
      [N, 'Metin sedyenin yanında yürüyor ve elini sedyenin kenarına koyuyor, bir kalasın korkuluğuna tutunur gibi.'],
      [N, 'Komiser Feride kalasın başında, elindeki poşetin içindeki Kaptanın telefonunun ekranına bakıyor.'],
      ['komiser', 'Son aramalar. Yirmi üçü kırk: 112.'],
      ['komiser', 'Ondan önce, yirmi üçü beş: giden arama. Rehberde kayıtlı ad...'],
      [N, 'Durup sana bakıyor.'],
      ['komiser', 'Rıza’nın kızı.'],
      [N, 'Rıza’nın kızı; ad değil, bir unvan. Kaptan yirmi iki yıl boyunca onun adını telefonuna bile yazamamış.'],
      [N, 'Komiser telefonu cebine koyuyor; bir şey daha söyleyecek, söylemiyor. Ambulansın kapısı kapanıyor.'],
      [N, 'Kemal Usta’nın önlüğünde bir zarf duruyor: ben gelmezsem gazeteciye. Kaptan gelmedi.', 'zarf_bekle'],
      [N, 'Cebinde bir noter kâğıdı var: tanık oldum; tanıklık etmedim. Şimdi o tanıklığı artık kimse etmeyecek.', 'zarf_actin'],
      [N, 'Demek seni değil, onu tersanede kalasın başına çağırmıştı; ya da iki kalas vardı, biri onun için, biri senin için.', 'bekledin_karakoy'],
      [N, 'Telefonun titriyor; bir mesaj, saat on ikiyi elli iki geçiyor.'],
      [N, 'Nazlı.'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin dediğin gibi gittim.”', 'nazli_git'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin sözünü dinlemedim; yine de gelmedi.”', 'nazli_gitme'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Cevap vermedin; ben de bekledim.”', 'nazli_cevapsiz'],
      [N, 'Karaköy, kalasın başı, on bir buçuktan on ikiye kadar.'],
      [N, 'Sen de oradaydın; on ikiye yirmi kala vardın ve iskele bomboştu: bir balıkçı, bir simitçinin indirilmiş tentesi.', '!tersaneye_kostun'],
      [N, 'Sen de oradaydın, bir taksiye atlamadan önce; iskele bomboştu: bir balıkçı, bir simitçinin indirilmiş tentesi.', 'tersaneye_kostun'],
      [N, 'Nazlı Erk orada değildi.'],
      [N, 'Ya da oradaydı ve sen görmedin. İskelenin saçağı uzun, karanlık, köşeleri derin; kimse onu görmesin isteyen bir kadın o saçağın altında kaybolabilir.'],
      [N, 'Ama bunu düşünürken bile inanmıyorsun. Bankta oturan sana kimse bakmadı; sen de kimseye bakmadın, çünkü kimse yoktu.'],
      [N, 'Telefonu cebine koyuyorsun; Komiser yanında. Mesajı gördüğünü bilmiyorsun, ama yüzünden okuyor olabilir.'],
      [N, 'Akşam onu aradığında evde olduğunu, yazdığını söylemişti; belki giderim, belki gitmem. Şimdi gittiğini yazıyor, ama başka bir kalasa.', 'nazliyi_aradin6'],
      [N, 'Metin ambulansın arkasından dönüp yanına geliyor; bir şey söylemeden alnını bir saniyeliğine omzuna dayıyor, sonra çekiliyor.'],
      [N, 'Tulumu ıslak, ellerindeki kesik hâlâ kanıyor. Bir mendil çıkarıp sarıyorsun; o bakıyor, sen sarıyorsun.'],
      ['metin', 'Akşam dokuzda bıraktım onu. “Git” dedi. “Ben köşkte kalacağım. Biriyle konuşacağım.” Kiminle, sormadım.'],
      ['metin', 'Sormadım. Kalsaydım. Kalsaydım belki...'],
      [N, 'Komiser Metin’e uzun uzun bakıp defterine bir şey yazıyor; Metin bunu görmüyor, sen görüyorsun.'],
      [N, 'Rıhtımın ucunda, paslı bir vincin tepesinde tek ayağının üstünde bir martı sana bakıyor.'],
      [N, 'Bir kadın sesi, bir bilek, yırtık bir sayfa ve senin saatinle uyuşmayan bir mesaj. Kim yalan söylüyor? Ya da kim, bu sefer, doğruyu söylemiyor?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Telefondaki Ses. Bir 112 kaydı, bir yırtık sayfanın izi ve kelepçeyle götürülen, senin hiç beklemediğin biri.' }
  }
};
