import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 6: "İskele Kahvesi"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk (tersanede projektörler); görev v6_kaptan, yan v6_yan.
//   f1 süreli karar (10 sn, varsayılan nazli_cevapsiz). f2: 5. bölümün g5_kuzguncuk_* sonuçları okunur.
//   f3 (Yusuf Reis’in 2003’ü) monologdan çıkarıldı: anlatıcı satırlarıyla bölündü; bölümün uzun konuşması.
//   f4a/f4b/f4c -> g6sohbet (sohbet): Komiser yazıyor, Kaptan aradı mı -> g6_komiser_bilgi / g6_komiser_gizli (f7’de) -> f5
//   f5 bölündü -> g6kanit (kanıt): Kemal Usta zarfı kime verdiğini bilmek ister (Kaptan’ın telefonu, mektup her yolda doğru) -> g6_zarf_emanet / g6_zarf_tereddut (f5z’de) -> f5k (f5’in kararı)
//   f6 bölündü -> g6ara (ara, iskele plakası): gece yarısını beklerken Kaptan’ın izleri -> g6_iz_haskoy / g6_iz_yok (f6a’da) -> f6b (f6’nın kararı)
//   f5w ve f6a’daki telefon satırları anlatıcıya alındı (konuşan sahnede değil).
export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Cemal’in mektubu açıldı: 2003’te Rıza Kaptan’ın öldüğü gece vapuru o kiralamış.'],
    ['Mektubu ilk Nazlı’ya sen söyledin. Babasının son gecesini.', 'nazliya_soyledin'],
    ['Mektubu ilk Kemal Usta’ya söyledin: “İlk adı Kemal Usta.”', 'kemale_soyledin'],
    ['Mektubu ilk Metin’e söyledin, mühürlü vapurun güvertesinde.', 'metine_soyledin'],
    ['Metin’e söz verdin: sabah dokuzda Kuzguncuk, simit senden.', 'g5_kuzguncuk_soz'],
    ['Kaptan Hayri gece aradı: “Yarın gece yarısı. Karaköy. Kalasın başında.”']],
  gorevler: [
    { id: 'v6_kaptan', ad: 'Kalasın başı', alt: 'Kaptan bu gece sana her şeyi anlatacak. Gece yarısına kadar onun izini kaybetme.',
      adimlar: [{ id: 'yusuf', ad: 'Yusuf Reis’e bir kapı açtır' }, { id: 'komiser', ad: 'Komiser’e cevap ver' }, { id: 'kemal', ad: 'Kemal Usta’nın güvenini kazan' },
        { id: 'iz', ad: 'İskelede Kaptan’ın izini bul' }, { id: 'tersane', ad: 'Tersanede bir şeye bak' }], gerek: 3,
      odul: { set: 'v6_kaptan', guven: { komiser: +1 }, not: 'Komiser defterinin yeni bir sayfasına tek satır yazdı: “Gazeteci geç kalmadı. Ben kaldım.”' } },
    { id: 'v6_yan', ad: 'Kuzguncuk', yan: true, alt: 'Bir tavla masası, bir yokuş, bir oğul. Pazar sabahı uzun sürer.',
      adimlar: [{ id: 'tavla', ad: 'Yusuf Reis’in masasına otur' }, { id: 'yokus', ad: 'Yokuşta Metin’le dur' }, { id: 'bora', ad: 'Bora’yı iskelede durdur' }], gerek: 2,
      odul: { not: 'Yusuf Reis kahvede tavlayı ilk kez kapattı. Kahveci bunu bütün mahalleye anlattı.' } }],
  nodes: {
    g6soguk: { set: 'vapur_guverte', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir tersanede projektörler. Paslı vinçler, yağlı su, havlayan bir köpek.'],
      [N, 'Rıhtımın taşlarında bir örtü. Kenarından sırılsıklam, apoletli bir kasket görünüyor.'],
      [N, 'Kalasın üstünde ıslak izler. Köşkte biri bir ışık yanık bırakmış.'],
      [N, 'Bundan önce bir mesaj, bir tavla masası ve bir zarf var. Cumartesi, gece yarısına on kala.']],
      next: 'f1' },

    // ---------- Ev, gece yarısı ----------
    f1: { set: 'apartman', bolum: 'Bölüm 6 · İskele Kahvesi', mood: 'gece', on: [], sure: 10, lines: [
      [N, 'Bu bölümün sonunda bir adam ölecek. Şu an, gece yarısına on kala, sağ ve bir telefonun öbür ucunda birine bir şans vermeye hazırlanıyor.'],
      [N, 'Ekranda Nazlı’nın mesajı: “Gitmeli miyim; sen olsan gider miydin?”'],
      [N, 'Panonun önündesin. 2003 kâğıdının altında Hayri’nin adı var ve okun ucu hâlâ boşlukta asılı.'],
      [N, 'Kaptan önce birine, Rıza Kaptan’ın hatırına bir şans vermek istiyor. O birinin kim olduğunu ikiniz de biliyorsunuz ve şimdi o biri sana soruyor.'],
      [N, 'Bu akşam ona babasının neden öldüğünü sen söyledin. Şimdi o, babasının ölümünde parası olan adamla görüşmeli mi diye sana soruyor.', 'nazliya_soyledin'],
      [N, 'Nazlı mektubu bilmiyor. Babasının son gecesinde bir yapımcının parası olduğunu da. Kaptan ona bunu mu anlatacak?', '!nazliya_soyledin'],
      [N, 'Kaptana bir gün beklemeyi kabul ettin: gece yarısı, kalasın başı. Ondan önce de o şans.', 'hayriye_evet'],
      [N, 'Kaptandan hemen anlatmasını istedin, anlatmadı. Önce o şans, dedi.', 'hayriye_simdi'],
      [N, 'Kaptana Komisere gitmesini söyledin. Önce sana, sonra ona, dedi. Bir de ondan önce...', 'hayri_komisere'],
      [N, 'Ekranın üstünde Nazlı’nın adı. Aslında kayıtlı değil, zarfın arkasından aldığın numara. Kaydederken ne yazacağını bilememiş, sonunda tek bir harf yazmıştın.'],
      [N, 'N. Cemal Ulubay’ın telefonundaki gibi. Yazarken fark etmemiştin. Şimdi fark ediyor ve bir an ürperiyorsun.'],
      [N, 'Balkon kapısı aralık, deniz karanlık. Kadıköy’den son vapurun düdüğü geliyor. Bir gece önce aynı düdük, iki gece önce aynı saat.'],
      [N, 'Parmakların ekranın üstünde. Bir cevap, iki insanın arasında ya bir köprü ya da bir duvar olacak.']],
      ipucu: 'Bu cevabı Nazlı unutmayacak. Ne yazarsan yaz, o gece neler olacağı değişmeyebilir; ama sonra, o geceyi nasıl anlatacağı değişir.',
      choices: [
        { t: '“Git. Bir insanın sana anlatacak bir şeyi varsa dinle.”', to: 'f1a', set: 'nazli_git', guven: { nazli: +1 } },
        { t: '“Gitme. Ne söyleyecekse Komisere söylesin.”', to: 'f1b', set: 'nazli_gitme', guven: { komiser: +1 } },
        { t: 'Cevap yazma. Telefonu kapat.', to: 'f1c', set: 'nazli_cevapsiz', varsayilan: true, guven: { nazli: -1 } }] },

    f1a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun: “Git. Bir insanın sana anlatacak bir şeyi varsa dinle.”'],
      [N, 'Gönderiyorsun. İki gri tik, sonra mavi.'],
      [N, 'Cevap hemen gelmiyor. Beş dakika boyunca telefonu ekranı yukarı bakacak şekilde masada tutuyorsun.'],
      [N, 'Sonra tek bir kelime: “Dinlerim.” Bir nokta. Yalnızca bir nokta.'],
      [N, 'Bu hafta ilk kez Nazlı Erk bir cümleyi bitiriyor.'],
      [N, 'Telefonu ters çevirip yatağa uzanıyorsun. Gözlerini kapatınca ıslak, uzun bir kalas görüyorsun. Bir ucunda bir kaptan, öbür ucunda bir kadın.']],
      next: 'f2' },

    f1b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun: “Gitme. Ne söyleyecekse Komisere söylesin.”'],
      [N, 'Gönderiyorsun. İki gri tik, sonra mavi, sonra ekranın üstünde “yazıyor”.'],
      [N, 'Perşembe gecesi Cemal Ulubay’a mesaj atan biri olsaydın aynı şeyi görecektin. Belki gördün de.', 'mesaj_attin'],
      [N, 'Sonunda cevap geliyor: “Haklısın; ama ben haklı olanı hiç seçmedim.”'],
      [N, 'Bir noktalı virgül ve seçilmemiş bir haklılığın sessizliği.']],
      next: 'f2' },

    f1c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu kapatıyorsun. Ekran kararıyor ve karanlık camda kendi yüzünü görüyorsun.'],
      [N, 'Bir soruya cevap vermemek. Perşembe gecesi Cemal Ulubay da sana bunu yapmıştı, okumuş ve cevap vermemişti.'],
      [N, 'Şimdi aynısını sen yapıyorsun ve bunun nasıl bir his olduğunu ilk kez öbür taraftan öğreniyorsun.'],
      [N, 'Yatağa uzanıyorsun ama uyumuyorsun. Balkondan son vapurun bir kez, uzun çalan düdüğü geliyor.']],
      next: 'f2' },

    // ---------- Kuzguncuk ----------
    f2: { set: 'kuzguncuk', mood: 'safak', on: ['metin', 'yusuf'], lines: [
      [N, 'Pazar sabahı, Kuzguncuk. Üsküdar’dan sahil yolu boyunca yürüyerek geliyorsun. Balıkçılar, oltalar ve kovalarda istavritler.'],
      [N, 'İskelenin karşısında eski bir kahve var, önündeki çınarın altında tavla masaları. Taşların şakırtısı ve çay bardaklarının tıkırtısı.'],
      [N, 'Metin kahvenin önünde seni bekliyor. Tulumunu çıkarmış, bir gömlek ve kazak giymiş. Onu ilk kez yağsız, issiz görüyorsun.', 'metin>=3'],
      [N, 'Başka biri gibi. Ya da tam kendisi, yalnızca makine dairesinin dışında.', 'metin>=3'],
      [N, 'Elinde bir simit poşeti. Dün gece söz vermiştin; simit senden.', 'g5_kuzguncuk_soz'],
      [N, 'Ne soracağını hâlâ bilmiyorsun. Dün gece Metin de bilmediğini yazmıştı. İkiniz bilmeyerek geliyorsunuz.', 'g5_kuzguncuk_tedirgin'],
      [N, 'Dün akşam ona babasıyla konuşmak istediğini yazmıştın. Cevap sabah altıda gelmişti: “Dokuzda kahvede. Ben de gelirim. Konuşmazsa ben konuşturamam ama.”'],
      [N, 'Metin seni görünce elini kaldırıyor ve başıyla kahvenin en köşesindeki masayı gösteriyor.'],
      [N, 'Çınarın en kalın dalının altında, yalnız bir masada yetmişlerinde bir adam tek başına tavla oynuyor. İki tarafı da kendisi oynuyor.'],
      [N, 'Kasketli, beyaz bıyıklı. Masanın kenarına sapı oyma bir çapa olan bir baston dayanmış.'],
      ['metin', 'Babam. Yusuf Reis. Sağ kulağı az duyar; soluna otur.'],
      ['metin', 'Bir de... sabırlı ol. Yirmi iki yıldır kimseyle konuşmadı bu konuda. Benimle bile.'],
      [N, 'Masaya yaklaşıyorsun ama Yusuf Reis başını kaldırmıyor. Zarları atıyor, dü se, ve taşlarını oynuyor.'],
      [N, 'Sonra öbür tarafa geçip onun zarlarını atıyor. Kendi kendini yeniyor, ya da kendine yeniliyor, ikisi de aynı kapıya çıkıyor.'],
      [N, 'Kahveci sormadan Yusuf Reis’in önüne bir çay bırakıyor. Yirmi iki yıldır aynı masa, aynı çay, belli.'],
      [N, 'Çayın yanında tek bir şeker var. Yusuf Reis onu atmıyor. Tabağın kenarına, bardağın dibine bir nöbetçi gibi diziyor.'],
      [N, 'Masaya bir adım daha yaklaşınca gölgen tavlanın üstüne düşüyor. Yaşlı adam zarları atmayı bırakıyor, ama başını hâlâ kaldırmıyor.']],
      ipucu: 'Yaşlı bir tayfanın kapısı üç şeyle açılır: bir oyun, bir haber ya da bir söz. Hangisiyle çalarsan, o kapıdan o kadarı girer.',
      choices: [
        { t: 'Karşısına otur, zarları al: “Bir el oynayalım.”', to: 'f2a', set: 'tavla_oynadin', adim: 'v6_yan.tavla', toast: 'Yusuf Reis ilk kez başını kaldırdı.' },
        { t: '“Cemal Ulubay ölmeden önce bir mektup yazdı. 2003’ü anlatıyor.”', to: 'f2b', set: 'mektubu_soyledin6', adim: 'v6_yan.tavla' },
        { t: 'Alçak sesle, sol kulağına: “Son vapur kimseyi beklemez.”', to: 'f2c', set: 'sozu_soyledin', adim: 'v6_yan.tavla', guven: { metin: +1 } }] },

    f2a: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Karşısına oturup zarları alıyorsun. Yusuf Reis taşları kendi tarafına toplamadan önce bir an duruyor.'],
      [N, 'Sonra sessizce taşları diziyor. Beyazlar sende, siyahlar onda.'],
      [N, 'İlk eli kaybediyorsun, hem de kötü kaybediyorsun. Daha iki taşın toplanmamışken.'],
      ['yusuf', 'Acele ediyorsun. Kapıyı açmadan çıkmaya çalışıyorsun.'],
      ['yusuf', 'Rıza Kaptan da böyle derdi bana. Gençken. “Yusuf, acele eden vapur iskeleye çarpar.”'],
      [N, 'Adı sen sormadan kendisi söyledi. Taşları yeniden dizerken eli titremiyor, ama yavaş.'],
      ['yusuf', 'İkinci el. Bu sefer acele etme. Ben de anlatayım; sen de dinle.'],
      [N, 'Metin kahvenin kapısında, babasının sesini duyunca olduğu yerde donup kalıyor. Elindeki çay tepsisi bir an eğiliyor.'],
      [N, 'Sonra tepsiyi bir masaya bırakıp yanınıza geliyor ve babasının arkasında, elleri ceplerinde, bir nöbetçi gibi ayakta duruyor.']],
      next: 'f3' },

    f2b: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Söylüyorsun: mektup, 2003, bir yapımcı, bir çekim, bir zarf.'],
      [N, 'Yusuf Reis zarları atmak üzereyken duruyor. Avucu kapalı kalıyor ve zarlar içinde bir kalp gibi atıyor.'],
      ['yusuf', 'Yazmış mı?'],
      [N, 'Başını sallıyorsun.'],
      ['yusuf', 'Yirmi iki yıl. Ben tek kelime söylemedim; o yazmış.'],
      [N, 'Zarları atıyor, şeş beş geliyor, ama bakmıyor bile.'],
      ['yusuf', 'Ölünce yazmış. Yaşarken yazsaydı, ben de yaşarken konuşurdum.'],
      [N, 'Sesi sert değil, yalnızca çok yorgun. Bir halatı yirmi iki yıl tutup sonunda bırakmış birinin sesi.'],
      [N, 'Metin babasının konuştuğunu görünce yanınıza gelmiyor. Dinlemeye yetecek kadar yakın, ama uzak bir sandalyeye oturuyor.']],
      next: 'f3' },

    f2c: { set: 'kuzguncuk', mood: 'safak', on: ['yusuf', 'metin'], lines: [
      [N, 'Soluna, iyi duyan kulağına eğilip fısıldıyorsun: “Son vapur kimseyi beklemez.”'],
      [N, 'Yusuf Reis’in eli taşın üstünde donup kalıyor ve bir süre kımıldamıyor. Sonra taşı yerine koymadan elini çekiyor.'],
      [N, 'Başını kaldırıp sana bakıyor. Gözleri sulu, mavi, yaşlı ve çok uyanık.'],
      ['yusuf', 'Bunu nereden duydun?'],
      [N, 'Bir e-postadan, diyorsun. Bir romandan, bir fotoğrafın altından.'],
      ['yusuf', 'Ben her akşam duyardım. Karaköy’de, son düdükten önce. Kalasın başında, yolcular koşarken.'],
      ['yusuf', 'Sonra o, herkes binene kadar düdüğü çalmazdı. Söylediğinin tam tersini yapardı. Her akşam.'],
      [N, 'Metin kapıdan yanınıza yürüyüp babasının yanına oturuyor. Babası ona bakmıyor, ama elini oğlunun dizine koyuyor.'],
      [N, 'Metin önce o ele, sonra sana bakıyor. Yüzündeki şey bir teşekkür.']],
      next: 'f3' },

    f3: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['yusuf', 'metin'], lines: [
      [N, 'Yusuf Reis anlatıyor. Sesi alçak ve düz, bir seyir defterinin satırları gibi: saat, hava, olay.'],
      ['yusuf', 'Kasım. Perşembe. Bir yapım şirketi vapuru gece çekimi için kiralamış. Şirket para almış, bize söylememiş.'],
      ['yusuf', 'Akşam onda ışıklar, kablolar, kameralar. Bir de başlarında genç bir adam. Uzun paltolu. Cemal Ulubay.'],
      ['yusuf', 'Rıza Kaptan kırk yıl bu hatta çalıştı. Haydarpaşa’nın açığında bir dalgayı uzaktan tanırdı; hangisi kırılır, hangisi geçer.'],
      [N, 'Metin çay bardağını iki eliyle tutuyor. Babasının sesini ilk kez bu kadar uzun duyuyor.'],
      ['yusuf', 'Kızına her perşembe iki düdük çalardı. Biz tayfalar gülerdik; şirket kızardı, yakıt diye. O yine çalardı.'],
      ['yusuf', 'Hava kötüydü. Rıza Kaptan sabahtan beri göğsünü ovuyordu. “Mide” diyordu. Altmış iki yaşında; mide.'],
      ['yusuf', 'On biri on geçe köşkte oturdu. Yüzü kül gibi. “Seferi keselim” dedi. “Ben bu gece dümeni tutamam.”'],
      [N, 'Kahvenin öbür masasında biri zar atıyor. Yusuf Reis duymuyor bile.'],
      ['yusuf', 'Yapımcı köşke geldi. “İki sahne kaldı” dedi. “Yarım saat.” Rıza Kaptan “olmaz” dedi.'],
      [N, 'Yusuf Reis susup zarları avucunda çeviriyor. Metin babasının yüzüne değil, masanın tahtasına bakıyor.'],
      ['yusuf', 'Sonra yapımcı ikinci kaptanın yanına gitti. Hayri. Otuz dört yaşındaydı. Evli, iki çocuklu, kirada.'],
      ['yusuf', 'Ben merdivendeydim. Gördüm. Bir zarf. Hayri zarfı aldı, cebine koydu. Sonra köşke girip Rıza Kaptan’a “ben sürerim, siz dinlenin” dedi.'],
      ['yusuf', 'Rıza Kaptan dinlenmedi. Dümenin başından kalkmadı. “Benim vapurum” dedi. “Ben yanaştırırım.”'],
      [N, 'Yusuf Reis bir an duruyor, bıyığını sıvazlıyor. Sonra aynı düz sesle devam ediyor.'],
      ['yusuf', 'Yarım saat daha çektiler. Fırtınanın içinde, iki sahne. Kaptan dümende, göğsünü tutarak.'],
      ['yusuf', 'Sonra Kadıköy. Yanaştırdı. Halat atıldı, kalas kondu. Yolcular indi; kameralar, kablolar, o genç adam.'],
      ['yusuf', 'Kaptan köşkte oturdu. Kalkmadı.'],
      [N, 'Metin’in eli masanın kenarında kaskatı. Kimse çayına dokunmuyor.'],
      ['yusuf', 'İskelede kızı bekliyordu. Elinde defter. Her perşembe beklerdi. O gece babası en son inmedi.'],
      ['yusuf', 'Ben kalası koşarak indim, kızın yanından geçtim. Ona bir şey söyleyemedim. Hâlâ söyleyemedim.'],
      [N, 'Metin başını kaldırıp babasının yüzüne bakıyor.'],
      ['metin', 'Sonra o adama vurdun. Kalasın üstünde. Ben gördüm. On yaşındaydım.'],
      ['yusuf', 'Vurdum. Bir kere. Bir ay sonra şirket beni çıkardı. Hayri kaptan oldu. Vapur yüzmeye devam etti.'],
      [N, 'Rıza Kaptan’ın adını Hayri’den ilk duyduğunda köşkte termostan çay içiyordun. Hayri o gece orada, yanında olduğunu söylemiş, zarftan hiç söz etmemişti.', 'riza_sordun'],
      [N, 'Yusuf Reis zarları masaya bırakıyor, atmıyor. Şeş beş gelmiş gibi duruyorlar ama kimse saymıyor.']],
      ipucu: 'Bir yaşlı adamın hafızasında üç kapı var: son söz, kayıp defter, bir arkadaşın zarfı. Birini açtırabilirsin; öbürleri bir başka güne kalır.',
      choices: [
        { t: '“Rıza Kaptan’ın son sözleri neydi?”', to: 'f3a', set: 'son_sozler', adim: 'v6_kaptan.yusuf', guven: { metin: +1 } },
        { t: '“Köşkte bir defter varmış. Kahverengi. Ne oldu ona?”', to: 'f3b', set: 'defter_sordun', adim: 'v6_kaptan.yusuf' },
        { t: '“Hayri. Yirmi iki yıl. Onunla hiç konuştunuz mu?”', to: 'f3c', set: 'hayri_sordun6', adim: 'v6_kaptan.yusuf' }] },

    f3a: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Son sözleri.'],
      [N, 'Yusuf Reis gözlerini kapatıyor. Hatırlamak için değil, hatırladığını görmemek için.'],
      ['yusuf', 'Halatı attıktan sonra köşke çıktım. Oturuyordu. Bana baktı. “Kızım iskelede mi?” dedi.'],
      ['yusuf', '“Evet kaptanım” dedim. “Defteriyle.”'],
      ['yusuf', '“Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      [N, 'Kahvenin camına bir martı konuyor, sonra uçup gidiyor.'],
      ['yusuf', 'Sonra gözlerini kapattı. Ben söylemedim kıza. Yirmi iki yıl. Söyleyemedim.'],
      [N, 'Bitmedi, durdu. Romanın ilk bölümünde kaptan kızının hikâyelerinin sonuna bir nokta ile bir virgül koyuyordu: bunlar bitmez, yalnızca durur.'],
      [N, 'Noktalı virgül. Bir babanın son sözü, bir kızın yirmi iki yıl boyunca her cümlesinin sonuna, bilmeden koyduğu işaret olmuş.'],
      [N, 'Metin elini babasının omzuna koyuyor. Yusuf Reis kımıldamıyor, ama başını çok hafifçe oğluna doğru eğiyor.'],
      ['metin', 'Bunu bana da hiç söylemedin.'],
      ['yusuf', 'Sen sormadın. Sen hep motorlara baktın. Ben de sevindim.']],
      next: 'f4' },

    f3b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Yolcu defteri.'],
      [N, 'Yusuf Reis bıyığının altından çok kısa gülümsüyor.'],
      ['yusuf', 'Rıza Kaptan yolcuları yazardı. Adlarını değil. Hikâyelerini. Her gün aynı yerde inip hiç aynı yere gitmeyen adam. Her sabah ağlayıp akşam gülen kadın.'],
      ['yusuf', 'Kızı da okurdu. Kız kendi hikâyelerini yazardı, babası onunkileri. Bir yarış gibi.'],
      ['yusuf', 'O gece köşkte, dümenin yanındaydı. Kaptan son sayfaya bir şey yazdı, on biri on beş gibi. Göğsünü tutarken.'],
      [N, 'Yusuf Reis zarları avucunda çeviriyor, bir defter sayfası çevirir gibi.'],
      ['yusuf', 'Kaptan öldükten sonra köşke çıktığımda defter yoktu. Ben her yere baktım. Hayri de baktı; yoktu.'],
      ['yusuf', 'Sonra o genç adamı hatırladım. Köşke gelip giden. Kalası en son o inmişti, paltosunun altında bir şey bastırarak.'],
      [N, 'Kahverengi, kalın, deri kaplı. Sevim’in sözleri aklına geliyor: o gece eve bir defter getirdi, kendi defteri değildi.', 'sevime_defter'],
      [N, 'Kahverengi bir defter ve ölen bir adamın son sayfası. Şimdi nerede?'],
      ['yusuf', 'Kızı o defteri hiç sormadı. Belki bilmiyordu. Belki bildiğini kimseye söylemedi.'],
      ['yusuf', 'O kız hep bildiğini kimseye söylemezdi. Babası gibi.']],
      next: 'f4' },

    f3c: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['yusuf', 'metin'], lines: [
      ['yusuf', 'Hayri.'],
      [N, 'Yusuf Reis adı bir taş gibi masaya bırakıyor.'],
      ['yusuf', 'Konuşmadık. Yirmi iki yıl. Bir kere Karaköy’de karşılaştık; o başını çevirdi, ben bastonumu.'],
      ['yusuf', 'Ama dün gece aradı. Yirmi iki yıl sonra. Numaramı Metin’in telefonundan almış.'],
      [N, 'Metin başını kaldırıyor. Bilmiyormuş.'],
      ['yusuf', '“Yusuf” dedi. “Ben o parayı hiç harcamadım. Zarf hâlâ dolapta.” Sonra sustu.'],
      ['yusuf', '“Yarın bir şey yapacağım” dedi. “Rıza’nın kızına bir şans vereceğim. Sonra gazeteciye her şeyi anlatacağım.”'],
      ['yusuf', '“Sonra sen de bana bir şey söyle” dedi. “Affettim de. Ya da affetmedim de. Ama bir şey söyle.”'],
      [N, 'Metin babasına bakıyor. Yusuf Reis kimseye bakmıyor.'],
      ['yusuf', 'Ben de bir şey söylemedim. Telefonu kapattım.'],
      [N, 'Zarları alıp avucunda sıkıyor ve parmaklarının eklemleri bembeyaz kesiliyor.'],
      ['yusuf', 'Bu akşam ararım belki. Belki.']],
      next: 'f4' },

    // ---------- Kuzguncuk yokuşu ----------
    f4: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Kahveden çıkıyorsunuz. Yusuf Reis masada kalıyor, tavlayı kapatmamış, taşlar yerinde, bir eli zarların üstünde.'],
      [N, 'Metin seni iki yanında renkli ahşap evler, pencerelerinde sardunyalar olan dar, dik, taş döşeli bir yokuşa götürüyor.'],
      ['metin', 'Burada büyüdüm. Şu mavi ev. İkinci kat. Pencerenin önünde bir vapur maketi vardı, ben yapmıştım. Hâlâ orada mı, bilmiyorum.'],
      [N, 'Yokuşun yarısında durup arkasını dönüyor ve denize bakıyor. Buradan Boğaz bir kartpostal gibi: vapurlar, martılar, karşıda Beşiktaş.'],
      ['metin', 'Babam yirmi iki yıl sustu. Bugün sana anlattı. Ben yirmi iki yıl bekledim.'],
      ['metin', 'Sana kızmam lazım belki. Kıskanmam. Ama kızamıyorum.'],
      [N, 'Sesi yumuşak. Bir itiraf değil, bir şaşkınlık.'],
      [N, 'Dün akşam vapurun merdiveninde başını onun omzuna yaslamıştın. Şimdi aynı omuz bir yokuşun ortasında, bir karış ötende.', 'guvertede_kaldin'],
      [N, 'Dün akşam ona bir şey söylemeden gitmiştin. Cebinde hâlâ makine dairesinin yedek anahtarı ve tahta martı var.', 'iskeleden_gittin'],
      [N, 'Dün akşam ona babasını sormuştun. Babam kimseyle konuşmaz, demişti. Seninle konuştu.', 'metin_anlatti'],
      [N, 'Metin sana dönüyor. Yokuşun eğimi yüzünden ikiniz şimdi aynı boydasınız ve gözleri gözlerinin hizasında.'],
      [N, 'Rüzgâr saçını yüzüne savuruyor. Elini kaldırıp itecek gibi oluyor, bu sefer elinde gres de yok. Yine de duruyor.'],
      [N, 'Metin çocuğun arkasından bakıyor ve bir an yüzünde, bir babanın elini tutup kalası koşarak inen on yaşında bir çocuk görüyorsun.']],
      ipucu: 'Bu yokuşta bir an var ve uzun sürmeyecek. Ya onu yaşarsın ya sorarsın ya da yokuşu inersin. Üçü de bir şey değiştirir.',
      choices: [
        { t: 'Elini tut, onun yerine sen it saçı. Sonra yaklaş.', to: 'f4a', set: 'yokusta_opustun', adim: 'v6_yan.yokus', guven: { metin: +1 }, toast: 'Metin gözlerini kapattı.' },
        { t: '“Neden bana anlatmadın? Makine dairesinde, kapının arkasında?”', to: 'f4b', set: 'yokusta_sordun', adim: 'v6_yan.yokus' },
        { t: 'Gülümse, bir adım geri çekil: “Karaköy’e geç kalacağız.”', to: 'f4c', set: 'yokustan_indin', guven: { metin: -1 } }] },

    f4a: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Havada, yüzünün yanında duran elini tutuyorsun. İndirmiyorsun, saçını onun parmaklarının arasından kendin itiyorsun.'],
      [N, 'Metin bir an kımıldamıyor, sonra gözlerini kapatıyor.'],
      [N, 'Yaklaşıyorsun. Bir karış, yarım karış. Rüzgâr, martılar, bir yerde bir radyo. Hepsi bir anda uzaklaşıyor.'],
      [N, 'Dudakları önce soğuk, sonra değil. Bir saniye, iki. Bir yerde bir balkon kapısı açılıp kapanıyor.'],
      [N, 'Ayrıldığınızda Metin gözlerini hemen açmıyor. Açınca bir çocuk gibi utanarak güldüğünü ve alnını alnına dayadığını görüyorsun.'],
      ['metin', 'Bu yokuşta... yani... burada büyüdüm dedim ya.'],
      ['metin', 'Bundan sonra burada büyüdüm diyemeyeceğim. Burada başka bir şey oldu diyeceğim.'],
      [N, 'Yukarıdaki balkonda ekmek sepetini sarkıtan kadın sepeti yarı yolda durdurmuş size bakıyor. Gülümseyip sepeti indirmeye devam ediyor. Kuzguncuk her şeyi görür ve hiçbir şey söylemez.']],
      next: 'g6sohbet' },

    f4b: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Soruyorsun: neden anlatmadı? Makine dairesinde, karanlıkta elini tutarken, mürettebat odasının kapısının ardında.'],
      [N, 'Metin elini indiriyor. Yüzünde bir şey kırılıyor, sonra toparlanıyor.'],
      ['metin', 'Çünkü anlatsaydım, o adamı ben öldürmüşüm gibi bakacaktın bana.'],
      ['metin', 'On yaşındaydım. O adam babamı işsiz bıraktı. Kaptanımızı öldürdü. Sonra on altı yıl her perşembe benim vapurumda yolculuk etti.'],
      ['metin', 'Ve ben onun salonunun kaloriferini yaktım. Her perşembe. Motivi olan biri varsa, benim.'],
      [N, 'Yokuşun taşlarına bakıp ayakkabısının ucuyla bir taşın kenarındaki yosunu eşeliyor.'],
      ['metin', 'Yapmadım. Biliyorsun. Ama bunu senden duymak istedim; benden duymanı istemedim.'],
      [N, 'Ona baktığında gördüğün şey bir şüpheli değil, bir oğul. Babasının sustuğu yirmi iki yılı tek başına taşımış bir adam.'],
      [N, 'Elini tutuyorsun ve ikiniz de bir şey demiyorsunuz. Yokuşu birlikte inmeye başlıyorsunuz.']],
      next: 'g6sohbet' },

    f4c: { set: 'kuzguncuk', mood: 'safak', on: ['metin'], lines: [
      [N, 'Gülümseyip bir adım geri çekiliyor ve Karaköy’e geç kalacağınızı söylüyorsun.'],
      [N, 'Metin elini indirip gülüyor. Ama gülüşü bir an gecikiyor.'],
      ['metin', 'Haklısın. Vapur bugün çekilecek. Tersaneye.'],
      ['metin', 'Benim de orada olmam lazım. Makinistsiz çekilmez; çekilir aslında, ama ben bakmak istiyorum.'],
      [N, 'Yokuşu iniyorsunuz. Aranızda bir karış, ne çok ne az, tam bir karış.'],
      [N, 'İskeleye vardığınızda Metin sana dönüyor: “Bir dahaki yokuşta.” Soru değil, bir randevu.'],
      [N, 'Üsküdar vapuruna biniyorsunuz. Metin ayakta, sen oturuyorsun. Aranızda artık bir karış değil, bir sıra var.']],
      next: 'g6sohbet' },

    // ---------- Karaköy, öğleden sonra ----------
    // Mini oyun (sohbet): Karaköy’e inerken Komiser yazıyor.
    g6sohbet: { set: 'kuzguncuk', mood: 'kuzguncuk', on: [], lines: [
      [N, 'Üsküdar vapurunda telefonun titriyor. Komiser Feride. Mesajlarında bile nokta var.']],
      ipucu: 'Komiser bir şey biliyor ve bir şey soruyor. Ne kadar anlattığın, bu gece kimin nerede bekleyeceğini belirler.',
      oyun: { tur: 'sohbet', kim: 'komiser', soru: 'Komiser Feride yazıyor.', akis: [
        ['komiser', 'Vapur bu akşam Hasköy tersanesine çekiliyor. Bakım. Biliyor musunuz?'],
        { secenek: [
          { t: 'Biliyorum. Kaptan söyledi.', y: 0, cevap: [['komiser', 'Kaptan size her şeyi söylüyor. Bana söylemiyor.']] },
          { t: 'Neden bana söylüyorsunuz?', y: 1, cevap: [['komiser', 'Çünkü siz oraya gidersiniz. Biliyorum.']] }] },
        ['komiser', 'Kaptan Hayri bugün emniyete uğrayacağını söylemiş, nöbetçi memura. Uğramadı.', 'hayri_komisere'],
        ['komiser', 'Kaptan Hayri sizi aradı mı?'],
        { secenek: [
          { t: 'Aradı. Bu gece yarısı Karaköy’de buluşacağız.', y: 1, sonuc: 'bilgi', cevap: [['komiser', 'Gece yarısı. Not ettim. Bir memur yollarım. Uzaktan.']] },
          { t: 'Aradı. Ama ne dediğini söyleyemem.', y: -1, sonuc: 'gizli', cevap: [['komiser', 'Söyleyemezsiniz. Peki. Ben de size bir şey söylemem o zaman.']] }] }],
        sonucMetni: { bilgi: 'Komiser bir şey daha yazıyor, sonra siliyor. Ekranda yalnızca “Dikkat.” kalıyor.', gizli: 'Komiser “Okundu.” Başka bir şey yok.' } },
      choices: [
        { t: 'Komiser’e gece yarısını söyledin.', to: 'f5', sonuc: 'bilgi', set: 'g6_komiser_bilgi', guven: { komiser: +1 }, adim: 'v6_kaptan.komiser' },
        { t: 'Komiser’den Kaptan’ın sözünü sakladın.', to: 'f5', set: 'g6_komiser_gizli', adim: 'v6_kaptan.komiser' }] },

    f5: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Karaköy, öğleden sonra üç. Nilüfer Hanım’ın polis şeridi sökülüyor. İskeleye yanaşmış bir römorkörden kalın bir halat vapurun baş tarafına bağlanıyor.'],
      [N, 'Metin vapura atlıyor ve seni iskelede bırakıyor. Köşkün camında kasketi başında, kollarını kavuşturmuş Kaptan Hayri’nin yüzü var.'],
      [N, 'Dümende değil. Dümen artık hiçbir şeyi yönlendirmiyor, römorkör çekecek. Yine de oraya, dümenin yanına geçmiş.'],
      [N, 'Kemal Usta’nın yanında iki termos var. Biri onun. Öbürüne bir kâğıt yapıştırmış: “Muslukçu değil.” Dünkü demlemen.', 'g5_cay_dogru'],
      [N, 'Kemal Usta’nın yanında iki termos var. Öbürüne bir kâğıt yapıştırmış: “Muslukçu.” Altında küçük bir gülen yüz.', 'g5_cay_karisik'],
      [N, 'Kemal Usta termosuyla iskele babasının dibinde. Seni görünce kalkıyor ve bu sefer çay doldurmuyor.'],
      ['kemal', 'Kaptan sabah geldi. Bana bunu verdi.'],
      [N, 'Önlüğünün cebinden üstünde iri, yuvarlak bir el yazısıyla “Gazeteciye. Ben gelmezsem.” yazan kalın, kahverengi bir zarf çıkarıyor.'],
      ['kemal', '“Yarın sabaha kadar sende dursun” dedi. “Ben gelmezsem gazeteciye ver.” Kırk yıllık kaptan bana bir şey emanet etti; ilk kez.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): Kemal Usta zarfı kime verdiğini bilmek ister. Kaptan’ın telefonu ve Cemal’in mektubu her yolda elde.
    g6kanit: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      ['kemal', 'Ama “gazeteci” dedi. Bu şehirde gazeteci çok. Dün iskelede üç tane vardı, biri bana mikrofon uzattı.'],
      ['kemal', 'Bana bir şey göster. Kaptanın gazetecisi sen olduğunu bileyim.']],
      ipucu: 'Kemal Usta bir kartı değil bir bağı sorar. Kaptan’la seni ya da kendisiyle Kaptan’ı bağlayan şey.',
      oyun: { tur: 'kanit', kim: 'kemal', soru: 'Kemal Usta’ya ne gösteriyorsun?', esyalar: [
        { id: 'telefon', ad: 'Kaptan’ın dünkü araması', t: 'Gece yarısına on kala kayıtlı olmayan bir numara. “Gazeteci. Ben Hayri.”', sonuc: 'dogru', tepki: 'Kemal Usta numaraya bakıyor. “Bu onun” diyor. “Kırk yılda beni bir kere aradı, o da yanlışlıkla.” Zarfı uzatıyor.' },
        { id: 'mektup', delil: 'cemal_mektup', sonuc: 'dogru', tepki: '“İlk adı Kemal Usta.” Kemal Usta kâğıda bakmıyor. “Biliyorum” diyor. “Kaptan da biliyor artık.” Zarfı avucuna bırakıyor.' },
        { id: 'kart', ad: 'Kıyı Haber basın kartı', t: 'Plastiği çatlamış, köşesi kalkmış.', sonuc: 'yanlis', tepki: 'Kemal Usta karta bakıyor. “Mikrofonlunun da vardı bundan” diyor. Zarf önlüğünün cebinde kalıyor.' },
        { id: 'cay', ad: 'İki şekerli çay', t: 'Kemal Usta’nın az önce doldurduğu ince belli.', sonuc: 'komik', tepki: 'Bardağı kaldırıyorsun. Kemal Usta bakıyor. “Onu ben koydum” diyor. “Kanıt değil, ikram.” Yine de gülümsüyor.' }],
        sonucMetni: { dogru: 'Kemal Usta zarfı uzatıyor. Elinin üç parmağı zarfın üstünde bir an duruyor.', yanlis: 'Kemal Usta bir süre bekliyor. Sonra zarfı yine de çıkarıyor. Ama yavaş.', komik: 'Kemal Usta zarfı çıkarıyor. Ama önce çayını bitirmeni bekliyor.' } },
      choices: [
        { t: 'Kemal Usta zarfı sana gönül rahatlığıyla verdi.', to: 'f5k', sonuc: 'dogru', set: 'g6_zarf_emanet', adim: 'v6_kaptan.kemal' },
        { t: 'Kemal Usta zarfı tereddütle verdi.', to: 'f5k', set: 'g6_zarf_tereddut' }] },

    f5k: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      ['kemal', 'Yarın sabah değil ama. Sen buradasın. Ben de yaşlıyım; unutkanım. Yarın sabah olduğunu unutabilirim.'],
      [N, 'Mektubu Kemal Usta’ya sen anlatmıştın. Adı bir vakfın ilk adı. Dün akşam Kaptanla ilk kez yan yana oturup konuşmuşlar.', 'kemale_soyledin'],
      [N, 'Zarfı tartıyorsun. İnce değil. İçinde kâğıtlar ve resmi bir belge gibi katlanmış, sert bir şey var.'],
      [N, 'Römorkör düdüğünü çalıyor ve vapur iskeleden ayrılıyor. Köşkün camından Kaptan bir an sana bakıp elini kasketine götürüyor. Bir selam.'],
      [N, 'Ben gelmezsem. Gelecek mi?']],
      ipucu: 'Bir zarf bir sözü bozar ya da korur. Şimdi açarsan bir şey öğrenirsin ama bir adamın güvenini delersin. Komisere verirsen kendi elinden çıkar.',
      choices: [
        { t: 'Zarfı şimdi aç.', to: 'f5a', set: 'zarf_actin', delil: 'sozlesme_2004', toast: 'Zarfın ağzı kolay açıldı. Yapıştırılmamıştı.' },
        { t: 'Zarfı Kemal Usta’ya geri ver: “Yarın sabaha kadar. Kaptanın dediği gibi.”', to: 'f5b', set: 'zarf_bekle', toast: 'Kemal Usta zarfı önlüğüne geri koydu. Gözleri yumuşadı.' },
        { t: 'Komiser Feride’yi ara: “Kaptan bir zarf bırakmış.”', to: 'f5c', set: 'zarf_komisere', guven: { komiser: +1 } }] },

    f5a: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı açıyorsun. Yapıştırılmamış, kaptan kapatmamış bile. Açılsın diye mi, unuttuğu için mi?'],
      [N, 'İçinde iki şey var. Birincisi noter mühürlü, katlanmış resmi bir kâğıt: Beyoğlu 14. Noterliği, 12 Mart 2004.'],
      [N, 'Bir sözleşme. Eser: Son Vapur, roman. Yazar: Nazlı Erk. Bütün yayın, uyarlama ve kullanım hakları süresiz olarak Cemal Ulubay’a devredilmiştir.'],
      [N, 'Madde yedi: eserin yayın tarihini yapımcı belirler. Madde dokuz: yazarın adının kullanımı yapımcının takdirindedir.'],
      [N, 'En altta üç imza: Nazlı’nın küçük, dik, düzenli imzası, Cemal’in kocaman, eğri C’si ve üçüncüsü, tanık: Hayri Kaya.'],
      [N, 'Yirmi beş yaşında, babasını dört ay önce kaybetmiş bir kız, romanını babasının vapurunda para alan adamın tanıklığıyla, babasının ölümüne sebep olan adama veriyor.'],
      [N, 'Ve hiçbir şeyden haberi yok.'],
      [N, 'İkinci şey Kaptanın iri, yuvarlak yazısıyla tek satırlık bir kâğıt parçası: “Bu kâğıdı yirmi iki yıl sakladım. Tanık oldum; tanıklık etmedim.”'],
      [N, 'Kemal Usta omzunun üstünden bakıyor. Gözlüğü olmadığı için okuyamıyor, ama yüzünden bir şeyi anlıyor.'],
      ['kemal', 'Kötü bir şey mi?'],
      [N, 'Eski bir şey, diyorsun. Eski şeyler bazen kötüdür, diyor Kemal Usta, yeniden okunana kadar.'],
      [N, 'Kâğıtları zarfa, zarfı montunun iç cebine koyuyorsun. Perşembe gecesi o cepte bir ölünün telefonu yatmıştı. Şimdi ölü bir sözleşme.']],
      next: 'f5x' },

    f5b: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Zarfı Kemal Usta’ya geri uzatıp yarın sabaha kadar onda kalmasını söylüyorsun. Kaptanın dediği gibi.'],
      [N, 'Kemal Usta zarfı önlüğünün cebine koyup düğmesini ilikliyor. Tıpkı Kaptanın perşembe gecesi anahtarını göğüs cebine koyduğu gibi.'],
      ['kemal', 'Sen iyi birisin. Merak ediyorsun ama sözü bozmuyorsun. Bu ikisi bir arada az olur.'],
      ['kemal', 'Kaptan gelir. Gelmezse... gelir.'],
      [N, 'Römorkörün arkasında vapur küçülerek Galata Köprüsü’nün altından geçiyor. Bacası köprünün demirine değecek sanıyorsun, değmiyor.']],
      next: 'f5x' },

    f5c: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Komiseri arıyorsun ve ilk çalışta açıyor. Zarfı ve açmadığını anlatıyorsun.'],
      [N, '“Açmayın” diyor, “Kemal Usta’da kalsın. Akşama bir memur yollarım, tutanakla alırız.”'],
      [N, 'Bir an susuyor, sonra sesi bir polisin değil, bir insanın sesine dönüyor.'],
      [N, '“Kaptan bir şey yapacak” diyor, “hissediyorum. Tersaneye de bir memur yollayayım, akşam.”'],
      [N, 'Kemal Usta zarfı önlüğüne koyuyor, römorkör düdüğünü çalıyor ve vapur Haliç’in içine doğru küçülüyor.'],
      [N, 'Komiser akşam bir memur yollayacak. Ama akşamın ne zaman olduğunu kimse söylemedi.'],
      [N, 'Kemal Usta “Polis mi alacak zarfı?” diye soruyor. Başını sallıyorsun.'],
      [N, '“İyi” diyor, sonra bir süre susuyor: “Kaptan kızar mı?” Bunu sana değil, Haliç’e soruyor ve Haliç cevap vermiyor.']],
      next: 'f5x' },

    f5x: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      [N, 'İskelenin girişinde bir araba hızla duruyor, kapısı açık kalıyor. Bora inip koşarak geliyor, gözü Haliç’e doğru uzaklaşan vapurda.'],
      ['bora', 'Gitti mi? Kaptan gitti mi?'],
      ['bora', 'Ona söz vermiştim. Bugün konuşacaktık.'],
      [N, 'Soluk soluğa. Gömleğinin yakası açık, kravatsız, gözleri kızarık. Dün asansörün kafesinin ardında ağlayan adam.'],
      [N, 'Ona babasının mektubunda adının geçmediğini söylemiştin. Şimdi o mektuptan çıkmış bir adamı kovalıyor.', 'bora_gercek'],
      [N, 'Ona babasının onu korumak istediğini söylemiştin. Bir yalan. Şimdi o yalanla, gözleri parıl parıl, bir vapurun peşinde.', 'bora_yarim'],
      ['bora', 'Kaptan on biri kırkta beni gördü. Köşkten. Kapıyı çaldığımı, sürgülü kapıya gittiğimi. Babamın sesini duymadığımı.'],
      ['bora', 'Polis bana inanmıyor. Bir tanık lazım. Kaptan tanıklık edecekti; ben de ona...'],
      [N, 'Cümlesini bitirmiyor. Bitirmesine gerek yok. Cebinde dün çay bahçesinde gördüğün kalın bir zarf olduğunu biliyorsun.'],
      [N, 'Kapının pervazında dört kez katlanmış bir peçete bulup denize atmıştı. O peçeteyi de Kaptana anlatacak mıydı?', 'bora_kapi_sordun'],
      ['bora', 'Tersane nerede biliyor musun? Hasköy. Ben bu gece giderim. Kaptan yalnız olur. Konuşuruz.']],
      ipucu: 'Bora bu gece tersaneye gidecek. Onu durdurursan bir şey önlersin belki; nerede olacağını sorarsan bir şey bilirsin.',
      choices: [
        { t: '“Gitme. Kaptana para teklif edersen ikinizi de yakarsın.”', to: 'f5y', set: 'bora_uyardin', adim: 'v6_yan.bora', toast: 'Bora durdu. Sonra omuz silkti.' },
        { t: '“Kaçta gideceksin? Nerede olacaksın?”', to: 'f5y', set: 'bora_nerede', adim: 'v6_yan.bora' },
        { t: 'Geçiştir: “Bilmiyorum, Bora. Ben başka bir şeyle meşgulüm.”', to: 'f5y', set: 'bora_gecistirdin' }] },

    f5y: { set: 'iskele', mood: 'gergin', on: ['bora'], lines: [
      ['bora', 'Yakarsam yakarım. Zaten yanıyorum.', 'bora_uyardin'],
      [N, 'Ama sözün bir yerine takılıyor. Elini bir an zarfın olduğu cebe götürüyor, sonra çekiyor.', 'bora_uyardin'],
      ['bora', 'Belki parayı vermem. Belki yalnızca konuşurum. Babam hiç yalnızca konuşmazdı.', 'bora_uyardin'],
      ['bora', 'On bir. Tersanenin kapısında. Arabam orada olur; gri, eski bir Alman arabası. Babamın.', 'bora_nerede'],
      [N, 'Defterine yazıyorsun. Bora bunu görünce yüzü bir an kararıyor, sonra omuz silkiyor.', 'bora_nerede'],
      ['bora', 'Yaz. Ben yazılmaya alıştım.', 'bora_nerede'],
      ['bora', 'Tamam. Herkes meşgul. Babam da hep meşguldü.', 'bora_gecistirdin'],
      [N, 'Arabasına geri yürüyüp kapıyı çarpmadan kapatıyor. Bunun daha kötü olduğunu biliyorsun.', 'bora_gecistirdin'],
      [N, 'Bora arabasıyla gidiyor ve egzozunun dumanı iskelenin üstünde bir an asılı kalıyor.']],
      next: 'f5z' },

    f5z: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Akşam iniyor ama Kemal Usta gitmiyor. Nilüfer Hanım’ın boş kalan yerinin yanında, iskele babasının dibinde oturmaya devam ediyor.'],
      [N, 'Termosundan iki bardak doldurup birini sana uzatıyor, öbürünü babanın üstüne, kimsenin olmadığı yere koyuyor.'],
      ['kemal', 'Kaptanın bardağı. Her akşam koyarım; içmez. Bir saat sonra ben içerim.'],
      ['kemal', 'Karısı dört yıl önce öldü. O zamandan beri eve geç gider. Ev boş, der. Vapur dolu.'],
      ['kemal', 'Fikret’e simit ufalar. Kimse görmesin diye arkasını döner. Kırk yıllık kaptan, bir martıya utana utana simit atar.'],
      [N, 'Gülüyor, sonra gülüşü bir yerde takılıyor ve bardağı iki eliyle tutuyor.'],
      ['kemal', 'Dün akşam ilk kez yanıma oturdu. Vakfı ona ben söyledim. Adımı. Sustu, sustu, sonra “Kemal” dedi. “Adın varmış.”', 'kemale_soyledin'],
      ['kemal', 'Bu sabah bana zarfı verirken elleri titriyordu. Kırk yıl dümende titremeyen eller.'],
      [N, 'Haliç’in ağzında bir ışık kıpırdıyor. Bir tekne ya da bir şamandıra. Karanlıkta her ışık bir vapur gibi görünüyor.'],
      [N, 'Telefon avucunda. Nazlı’nın numarası, Komiserin kartvizitindeki numara, Tarık Abi’nin numarası. Gece yarısına daha dört saat var.'],
      [N, 'Kemal Usta bir şey yapacağını anlamış gibi bakıyor: “Ara. Kimi arayacaksan. Bu saatte herkes açar.”']],
      ipucu: 'Bu akşam bir arama yapabilirsin. Nazlı’ya nerede olacağını sorarsan bir cevap alırsın; o cevap sonra bir şeyi ölçmeye yarar. Komisere ya da Tarık Abi’ye ise başka bir şey verirsin.',
      choices: [
        { t: 'Nazlı’yı ara: “Bu gece neredesin?”', to: 'f5w', set: 'nazliyi_aradin6', guven: { nazli: -1 } },
        { t: 'Komiseri ara: “Kaptan bu gece birini bekliyor. Tersanede.”', to: 'f5w', set: 'komisere_tersane', guven: { komiser: +1 } },
        { t: 'Tarık Abi’yi ara: “Yarın sabah bir haberim olabilir.”', to: 'f5w', set: 'tarige_haber' }] },

    f5w: { set: 'iskele', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Nazlı ikinci çalışta açıyor. Arkasında hiçbir ses yok, kapalı pencereli bir oda ve belki bir daktilo.', 'nazliyi_aradin6'],
      [N, 'Nazlı’nın sesi: “Evdeyim. Yazıyorum. Kaptan gece yarısı dedi; ben de belki giderim, belki gitmem.”', 'nazliyi_aradin6'],
      [N, 'Bir an susuyor: “Sen neredesin? Rüzgâr sesi geliyor. İskeledesin. Hep iskeledesin.”', 'nazliyi_aradin6'],
      [N, 'Hat kapanıyor: ev, yazmak, gece yarısı. Defterine bu üç kelimeyi, altlarına da bugünün saatini yazıyorsun.', 'nazliyi_aradin6'],
      [N, 'Komiser dinliyor: “Tersane. Hangi saatte?” Bilmediğini söylüyorsun. “Bir memur daha yollarım” diyor, “bir memur, bir sabır.”', 'komisere_tersane'],
      [N, 'Sonra sesini alçaltıyor: “Siz oraya gitmeyin. Kaptan size Karaköy dedi, Karaköy’de durun. Biri sizi yine bir yere yazmasın.”', 'komisere_tersane'],
      [N, 'Tarık Abi uykulu bir sesle açıyor: “Yarın sabah bir haber mi, bir istifa mı?” Bilmiyorsun. “O zaman yarın sabah konuşuruz” diyor.', 'tarige_haber'],
      [N, 'Kapatmadan önce ekliyor: “Dikkat et. Haber peşinden koşanı bazen ezer.”', 'tarige_haber'],
      [N, 'Kemal Usta gitmeden önce önlüğünün boş cebine bakıyor. “Doğru kişiye verdim” diyor kendi kendine. Bir kere daha söylüyor.', 'g6_zarf_emanet'],
      [N, 'Kemal Usta gitmeden önce önlüğünün boş cebine bakıyor. “Doğru mu yaptım” diye mırıldanıyor. Cevap beklemiyor.', 'g6_zarf_tereddut'],
      [N, 'Kemal Usta Kaptanın soğumuş bardağını alıp bir yudumda içiyor ve yüzünü buruşturuyor.'],
      ['kemal', 'Şekersiz içerdi. Hep. Kırk yıl. Ben de bir kere şekersiz içtim; onun için.'],
      [N, 'Termosunu kapatıp kalkıyor, önlüğünün cebini yoklayıp zarfın yerinde olduğuna bakıyor ve iskelenin karanlığına doğru yürüyor.']],
      next: 'f6' },

    // ---------- Karaköy, gece yarısı ----------
    f6: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Karaköy, gece yarısına yirmi var. Son vapur on beş dakika önce kalktı. Başka bir vapur, başka bir kaptan.'],
      [N, 'İskele boşalmış, simitçi tentesini indirmiş. Yalnızca köprünün altında bir balıkçı, oltasını suya sarkıtmış, kımıldamadan bekliyor.'],
      [N, 'Nilüfer Hanım’ın her gece yanaştığı yer boş. Kalas yok, yalnızca iskelenin kenarında iki demir baba ve birinin dibinde Kemal Usta’nın taburesinin izi.'],
      [N, 'Kaptan buraya gelecek: gece yarısı, kalasın başı. Kalas yok, ama yeri belli.'],
      [N, 'İskelenin saçağının altındaki banka oturuyorsun. Tahtasına biri çakıyla bacasından üç çizgi duman çıkan bir vapur çizmiş.'],
      [N, 'Gece yarısına on, beş. Kimse yok.']],
      next: 'g6ara' },

    // Mini oyun (ara): gece yarısını beklerken iskelede Kaptan’ın izleri.
    g6ara: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Kalkıp iskelede yürüyorsun. Kaptan her akşam buraya gelirdi, demişti Kemal Usta. Bir saat vapura bakar, sonra giderdi.'],
      [N, 'Her akşam gelen biri bir şey bırakır.']],
      ipucu: 'Kaptan her akşam aynı direğin dibinde durur, bir sigara içer. Bir de iskelenin kâğıtları gişede asılı durur.',
      oyun: { tur: 'ara', soru: 'Kaptan bugün de buraya geldi mi? İskeleye bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'fener', ad: 'Fener direği', t: 'Direğin dibinde bugünden bir izmarit. Kaptan bugün de gelmiş, vapur yokken bir saat boş suya bakmış.' },
          { yer: 'gise', ad: 'İskele gişesi', t: 'Camdaki tarifenin köşesine yuvarlak bir el yazısıyla kurşun kalem: “Hasköy. Bakım. Son.” Kaptanın yazısı.' },
          { yer: 'tabure', ad: 'Tabure', t: 'Kemal Usta’nın taburesinin altında bir kibrit kutusu. Üstünde bir damga: Hasköy Tersanesi.' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Simidin üstünde “Nilüfer Hanım” yazıyor. Vapur gitmiş, simidi kalmış.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'Tahtalarda kalasın her gece durduğu yerde iki solgun iz. Kalas yok. İzler bekliyor.' }],
        sonucMetni: { tamam: 'İzmarit, bir kurşun kalem, bir kibrit kutusu. Kaptanın aklı bütün gün Hasköy’deymiş.', eksik: 'İskele bomboş. Balıkçı oltasını bir kez kaldırıp indiriyor.' } },
      choices: [
        { t: 'Kaptan’ın izini buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_iz_haskoy', adim: 'v6_kaptan.iz' },
        { t: 'İskele sana bir şey söylemedi.', to: 'g6ara_kotu', set: 'g6_iz_yok' }] },

    g6ara_iyi: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Banka dönüyorsun ama oturmuyorsun. Kaptan gece yarısı Karaköy demişti. Ama aklı Hasköy’de. Arada bir Haliç var.']],
      next: 'f6b' },

    g6ara_kotu: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Banka dönüp oturuyorsun. Tahtaya çizilmiş vapurun dumanını parmağınla sayıyorsun. Üç çizgi. Üç dakika.']],
      next: 'f6b' },

    f6b: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Telefonunu açıyorsun. Ne Nazlı’dan bir mesaj var ne Kaptandan bir arama.'],
      [N, 'Telefonu kapatmıştın. Açınca ekranda tek bir bildirim yok. Nazlı cevapsızlığına cevap vermemiş.', 'nazli_cevapsiz'],
      [N, 'Metin’den akşam dokuzda gelmiş bir mesaj var: “Vapuru bağladık. Ben çıkıyorum. Kaptan köşkte kaldı; bir işi varmış.”'],
      [N, 'Kaptan köşkte kalmış. Hasköy’de, burada değil.'],
      [N, 'Gece yarısı, kalasın başı. Peki kalasın başı neresi? Kalasın kendisi neredeyse orası mı?'],
      [N, 'Saat on ikiyi geçiyor. Bir dakika, iki.']],
      ipucu: 'Beklemek bir sözü tutmaktır. Aramak bir kapıyı çalmaktır. Koşmak ise ikisini birden bırakmak. Hangisi daha geç kalır?',
      choices: [
        { t: 'Bekle. Söz gece yarısıydı; kaptanlar geç kalır.', to: 'f6a', set: 'bekledin_karakoy' },
        { t: 'Kaptanı ara.', to: 'f6a', set: 'hayriyi_aradin' },
        { t: 'Bir taksi çevir: “Hasköy. Tersane. Acele.”', to: 'f6a', set: 'tersaneye_kostun', guven: { komiser: +1 } }] },

    f6a: { set: 'iskele', mood: 'gergin', on: [], lines: [
      [N, 'Gişedeki kurşun kalem aklından çıkmıyor: Hasköy. Bakım. Son.', 'g6_iz_haskoy'],
      [N, 'İskelede Kaptan’dan bir iz bulamamıştın. Belki bugün hiç gelmemişti.', 'g6_iz_yok'],
      [N, 'Bekliyorsun: on iki on, on iki on beş. Balıkçı oltasını toplayıp sana bakarak başını sallıyor. İkiniz de bu gece bir şey tutamadınız.', 'bekledin_karakoy'],
      [N, 'Arıyorsun. Çalıyor, çalıyor, çalıyor, sonra bir ses geliyor, ama Kaptanın değil, kayıtlı bir kadın sesi: “Aradığınız kişiye şu an ulaşılamıyor.”', 'hayriyi_aradin'],
      [N, 'Telefon kapalı değil, çalıyor ama açan yok. Suyun içinde mi, bir cebin içinde mi çalıyor, bilmiyorsun.', 'hayriyi_aradin'],
      [N, 'Taksi Haliç kıyısından hızla geçiyor. Şoför radyoyu kısıyor, yüzündeki ifadeden ne düşündüğünü anlıyorsun ama sormuyor.', 'tersaneye_kostun'],
      [N, 'Kasımpaşa, Hasköy. Eski tersane duvarları, paslı vinçler, karanlık.', 'tersaneye_kostun'],
      [N, 'On ikiyi yirmi geçe telefon titriyor: Metin.'],
      [N, 'Sesi tanınmayacak kadar kırık. Arkada bir taksinin motoru, bir korna.'],
      [N, 'Metin: “Neredesin? Tersaneye gel. Hemen. Hasköy.”'],
      [N, '“Tersanenin bekçisi aradı az önce. Vapuru akşam ben bağladım, numaram onda. Suda bir şey var dedi. Vapurun yanında.”'],
      [N, '“Ben taksideyim, yoldayım. Polisi de aradım. Sen de gel.”'],
      [N, 'Metin taksiciye bağırıyor: “Bas abi, bas!” Sonra yine sana: “Kaptan... Kaptan köşkte kalacaktı. Biriyle konuşacaktı.”'],
      [N, 'Hat bir an kayboluyor, sonra geliyor. Metin bir şey daha diyor ama siren sesi cümlenin üstüne biniyor.'],
      [N, 'Hat kesiliyor.'],
      [N, 'Taksinin arka koltuğunda telefonu kulağına bastırıyorsun. Tersanenin kapısında mavi ışıklar dönüyor.', 'tersaneye_kostun'],
      [N, 'İlk taksiye atlıyorsun: Galata Köprüsü, Haliç kıyısı, Kasımpaşa. Yol yirmi dakika, ama on ikide alıyorsun.', '!tersaneye_kostun']],
      next: 'f7' },

    // ---------- Hasköy tersanesi ----------
    f7: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Hasköy tersanesinde projektörlerin beyaz ışığı rıhtımı bir sahneye çevirmiş. Paslı vinçler, yağlı su ve havlayan bir köpek.'],
      [N, 'Nilüfer Hanım rıhtıma bağlı, kıçı suya gömük. Kalası iskeleye uzatılmış, ıslak, kaygan ve yosunlu.'],
      [N, 'Kalasın dibinde, rıhtımın taşlarının üstünde bir örtü ve altında bir şekil var. Kenarından sırılsıklam, apoletli bir kasket görünüyor.'],
      [N, 'Kaptan Hayri.'],
      [N, 'Dün gece telefonda sesini duydun, bu sabah köşkün camında elini kasketine götürüp sana selam verdi. Şimdi bir rıhtımın taşında, bir örtünün altında.'],
      [N, 'Bacakların bir an seni taşımıyor ve bir vinç direğine tutunuyorsun. Demir soğuk, paslı, avucuna turuncu bir toz bulaşıyor.'],
      [N, 'Metin örtünün yanında diz çökmüş. Senden birkaç dakika önce varmış. Tulumu belinden aşağı ıslak, avucunda bir yerden kesilmiş bir kan.'],
      ['metin', 'Ben çıkardım. Polis dalgıç bekliyordu. Halatların arasındaydı, bekleyemedim, atladım. Geç kalmışım.'],
      ['metin', 'Kalasla vapurun arasında. Halatların arasında. Başı...'],
      [N, 'Susuyor ve elini örtünün kenarına koyuyor, ama kaldırmıyor.'],
      [N, 'Komiser Feride rıhtımın öbür ucundan geliyor. Paltosu açık, şapkası yok, saçı yine sıkı bir topuz ama bir tutamı kurtulup yüzüne düşmüş.'],
      [N, 'Seni görünce duruyor.'],
      ['komiser', 'Yine siz.'],
      [N, 'Ona gece yarısını yazmıştın. Gözleri rıhtımda yollayacağı memuru arıyor. Memur Karaköy’deydi, Kaptan burada.', 'g6_komiser_bilgi'],
      [N, 'Ona söylememiştin. Komiser bunu biliyor. Bakışında bir hesap var: bir gazeteci, bir sır, bir ölü.', 'g6_komiser_gizli'],
      [N, 'Sesinde suçlama yok, yorgunluk var. Bir de başka bir şey, korku mu, kendine kızgınlık mı.'],
      ['komiser', 'Bir memur yollayacaktım. Akşam. Memur dokuzda geldi, Kaptan “iyiyim, gidin” dedi. Gitti.', 'zarf_komisere'],
      ['komiser', 'Saat yirmi üçü kırkta 112 aranmış. Kaptanın kendi telefonundan. Bir kadın sesi. Hasköy tersanesinde bir adam suya düştü, demiş.'],
      ['komiser', 'Ekip yirmi dakikada gelmiş. Karanlıkta kimseyi görememiş. Bekçi on ikiyi çeyrek geçe suda bir şey seçmiş, vapuru bağlayan makinisti aramış.'],
      [N, 'Bir kadın sesi, Kaptanın telefonundan. Kim?'],
      [N, 'Rıhtımın kenarındaki bekçi kulübesinin önünde elinde fenerle yaşlı bir bekçi, titreyerek bir polise anlatıyor. Eliyle önce suyu, sonra kalası, sonra kendi gözlerini gösteriyor.'],
      [N, 'Rıhtımın öbür ucundaki otoparkta iki araba var: biri polis arabası, öbürü gri, eski bir Alman arabası. Kapısı kilitli, içi boş.', 'bora_nerede'],
      [N, 'Rıhtımın öbür ucundaki otoparkta iki araba var: biri polis arabası, öbürü gri, eski bir Alman arabası. Kimin olduğunu bilmiyorsun. Bora’ya sormamıştın.', '!bora_nerede'],
      [N, 'Projektör bir an titriyor. Vapurun köşkünde biri bir ışık yanık bırakmış ve kalasın üstünde ıslak izler var.'],
      [N, 'Komiser sana bakıyor. Bir şey söylemeyecek, ama bakmana izin veriyor. Bir dakikan var, belki daha az.']],
      ipucu: 'Bir ölü, bir köşk, bir kalas. Hepsi bir şey anlatıyor ama yalnızca birini dinleyecek vaktin var.',
      choices: [
        { t: 'Örtünün kenarından Kaptanın ellerine bak.', to: 'f7a', set: 'bilege_baktin', adim: 'v6_kaptan.tersane', delil: 'bilek_izi' },
        { t: 'Köşke çık. Işık neden yanıyor?', to: 'f7b', set: 'koske_baktin', adim: 'v6_kaptan.tersane', guven: { komiser: +1 } },
        { t: 'Kalasa eğil. Islak izlere bak.', to: 'f7c', set: 'kalasa_baktin', adim: 'v6_kaptan.tersane' }] },

    f7a: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Diz çöküyorsun ve Metin örtünün kenarını senin için biraz kaldırıyor. Kaptanın sağ eli taşın üstünde, avucu yukarı dönük.'],
      [N, 'Büyük, kalın parmaklı, kırk yıl dümen tutmuş bir el. Tırnaklarının arasında pas ve yosun.'],
      [N, 'Bileğinin iç tarafında küçük, oval, yan yana dört morluk. Öbür tarafta da daha büyük bir tane.'],
      [N, 'Bir el. Birinin eli bu bileği tutmuş. İnce parmaklı bir el, kaptanınkinin yarısı kadar.'],
      ['komiser', 'Gördünüz. Ben de gördüm.'],
      ['komiser', 'Biri onu tutmuş. Ya çekmek için. Ya bırakmamak için. Ya da bırakmak için.'],
      [N, 'Metin önce bileğe, sonra kendi ellerine bakıyor. Parmaklarının kalın ve nasırlı olduğunu görüp bir şey anlıyor ve rahatlıyor, sonra rahatladığı için utanıyor.'],
      [N, 'Kaptanın öbür eli göğsünün üstünde. Parmakları ceketinin sol cebini kavramış, ölüm onu o hâlde bırakmış.'],
      [N, 'Cebin düğmesi açık. Perşembe gecesi anahtarını koyup düğmesini iliklediği cep. Şimdi boş.'],
      [N, 'Ölen bir adamın bileğinde bir el izi. Son vapur kimseyi beklemez. Ama biri onu bir an, bir saniye tutmuş.']],
      next: 'f8' },

    f7b: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser başıyla izin veriyor ve kendisi de peşinden geliyor. Kaygan, ıslak kalası geçiyorsunuz.'],
      [N, 'Köşk. Kırk yıldır bir adamın yeri. Dümen soğuk, pusulanın camındaki çatlak projektörün ışığında parlıyor.'],
      [N, 'Rıza Kaptan’ın çerçevesi duvarda, son sefer de bir seferdir. Altında bir termos.'],
      [N, 'Pervazda iki bardak var. Birinde soğumuş çay kalmış, öbürü boş, temiz ve kenarında hiçbir iz yok.'],
      ['komiser', 'Misafiri varmış. Misafir çayını içmemiş.'],
      [N, 'Masada mavi kaplı seyir defteri açık duruyor. Sayfaları nemden kabarmış.'],
      [N, 'Komiser eldivenini takıp defteri çeviriyor. Son yazılı sayfa bu akşamın tarihini taşıyor: “Hasköy. Bağlandı. Hava sakin. Kaptan köşkte.”'],
      [N, 'Altında iri, yuvarlak bir satır daha: “Rıza’nın kızına bir şans.” Sonra bir boşluk. Sonraki sayfa yok, kenarı taze yırtılmış.'],
      [N, 'Defterin yanında kısa, ucu kör bir kurşun kalem duruyor. Kaptan bastırarak yazardı, kalemin ucu bunu anlatıyor.'],
      [N, 'Komiser yırtık sayfanın altındaki sayfaya eğilip ışığı yana çeviriyor. Sayfanın yüzeyinde mürekkepsiz, hafif çukurlar var.'],
      ['komiser', 'Kalem izi. Üstteki sayfaya bastırarak yazmış. Laboratuvar okur bunu. Bir hafta. Belki iki.']],
      next: 'f8' },

    f7c: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kalasın başına eğiliyorsun. Projektörün ışığında tahtalar gümüş gibi parlıyor, yosun, su ve tuz.'],
      [N, 'Ayak izleri var: kalın tabanlı, büyük, Kaptanın ayakkabıları olmalı. Bir de Metin’in suya atlarken bıraktığı derin bot izleri.'],
      [N, 'Ve başka bir iz: küçük, düz tabanlı, topuksuz. Kalasın ortasına kadar gidip bir kez dönüyor.'],
      [N, 'Topuksuz. Perşembe gecesi karanlıkta, salonda montunun yanından geçen adımlar da topuksuzdu.', 'salonda_kaldin'],
      [N, 'Ece ince topuklu çizmeler giyer, Sevim alçak topuklu iskarpinler. Bu iz kimin?'],
      ['komiser', 'Ben de gördüm. Fotoğrafladık. Yağmur başlarsa kaybolur.'],
      [N, 'Kalasın kenarında, tahtaların arasına sıkışmış küçük, beyaz bir şey görüp eğiliyorsun: ıslak bir kâğıt parçası.'],
      [N, 'Dört kez katlanmış, kenarları tırnakla bastırılmış.'],
      [N, 'Komiser onu eldivenli eliyle alıp açmadan bir poşete koyuyor ve gözlerini sana dikiyor.'],
      ['komiser', 'Peçete. Perşembe gecesi ödülün üstünde de peçete lifleri vardı. Bu şehirde herkes peçete kullanır.'],
      ['komiser', 'Ama herkes dört kere katlamaz.'],
      [N, 'Bunu söylerken sesi hiç değişmiyor. Yalnızca, kendisi de farkında olmadan, poşetin ağzını iki kez katlıyor.']],
      next: 'f8' },

    f8: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'metin'], son: true, lines: [
      [N, 'Ambulans, sedye, örtü. Kaptan Hayri kırk yıl sonra ilk kez bir kalası yatarak iniyor.'],
      [N, 'Metin sedyenin yanında yürüyor ve elini sedyenin kenarına koyuyor, bir kalasın korkuluğuna tutunur gibi.'],
      [N, 'Komiser Feride kalasın başında, elindeki poşetin içindeki Kaptanın telefonunun ekranına bakıyor.'],
      ['komiser', 'Son aramalar. Yirmi üçü kırk: 112.'],
      ['komiser', 'Ondan önce, yirmi üçü beş: giden arama. Rehberde kayıtlı ad...'],
      [N, 'Durup sana bakıyor.'],
      ['komiser', 'Rıza’nın kızı.'],
      [N, 'Rıza’nın kızı. Ad değil, bir unvan. Kaptan yirmi iki yıl boyunca onun adını telefonuna bile yazamamış.'],
      [N, 'Komiser telefonu cebine koyuyor. Bir şey daha söyleyecek, söylemiyor. Ambulansın kapısı kapanıyor.'],
      [N, 'Kemal Usta’nın önlüğünde bir zarf duruyor: ben gelmezsem gazeteciye. Kaptan gelmedi.', 'zarf_bekle'],
      [N, 'Cebinde bir noter kâğıdı var: tanık oldum. Tanıklık etmedim. Şimdi o tanıklığı artık kimse etmeyecek.', 'zarf_actin'],
      [N, 'Demek seni değil, onu tersanede kalasın başına çağırmıştı. Ya da iki kalas vardı, biri onun için, biri senin için.', 'bekledin_karakoy'],
      [N, 'Telefonun titriyor. Bir mesaj, saat on ikiyi elli iki geçiyor.'],
      [N, 'Nazlı.'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin dediğin gibi gittim.”', 'nazli_git'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Senin sözünü dinlemedim; yine de gelmedi.”', 'nazli_gitme'],
      [N, '“Karaköy’de kalasın başında bekledim; Kaptan gelmedi. Saat on bir buçuktan on ikiye kadar. Cevap vermedin; ben de bekledim.”', 'nazli_cevapsiz'],
      [N, 'Karaköy, kalasın başı, on bir buçuktan on ikiye kadar.'],
      [N, 'Sen de oradaydın. On ikiye yirmi kala vardın ve iskele bomboştu: bir balıkçı, bir simitçinin indirilmiş tentesi.', '!tersaneye_kostun'],
      [N, 'Sen de oradaydın, bir taksiye atlamadan önce. İskele bomboştu: bir balıkçı, bir simitçinin indirilmiş tentesi.', 'tersaneye_kostun'],
      [N, 'Nazlı Erk orada değildi.'],
      [N, 'Ya da oradaydı ve sen görmedin. İskelenin saçağı uzun, karanlık, köşeleri derin. Kimse onu görmesin isteyen bir kadın o saçağın altında kaybolabilir.'],
      [N, 'Ama bunu düşünürken bile inanmıyorsun. Bankta oturan sana kimse bakmadı. Sen de kimseye bakmadın, çünkü kimse yoktu.'],
      [N, 'Telefonu cebine koyuyorsun. Komiser yanında. Mesajı gördüğünü bilmiyorsun, ama yüzünden okuyor olabilir.'],
      [N, 'Akşam onu aradığında evde olduğunu, yazdığını söylemişti. Belki giderim, belki gitmem. Şimdi gittiğini yazıyor, ama başka bir kalasa.', 'nazliyi_aradin6'],
      [N, 'Metin ambulansın arkasından dönüp yanına geliyor. Bir şey söylemeden alnını bir saniyeliğine omzuna dayıyor, sonra çekiliyor.'],
      [N, 'Tulumu ıslak, ellerindeki kesik hâlâ kanıyor. Bir mendil çıkarıp sarıyorsun. O bakıyor, sen sarıyorsun.'],
      ['metin', 'Akşam dokuzda bıraktım onu. “Git” dedi. “Ben köşkte kalacağım. Biriyle konuşacağım.” Kiminle, sormadım.'],
      ['metin', 'Sormadım. Kalsaydım. Kalsaydım belki...'],
      [N, 'Komiser Metin’e uzun uzun bakıp defterine bir şey yazıyor. Metin bunu görmüyor, sen görüyorsun.'],
      [N, 'Bir kadın sesi, bir bilek, yırtık bir sayfa ve senin saatinle uyuşmayan bir mesaj. Kim yalan söylüyor? Ya da kim, bu sefer, doğruyu söylemiyor?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Telefondaki Ses. Bir 112 kaydı, bir yırtık sayfanın izi ve kelepçeyle götürülen, senin hiç beklemediğin biri.' }
  }
};
