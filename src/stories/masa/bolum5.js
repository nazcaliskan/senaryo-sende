import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 5: "İki Kişilik Süit"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Büyükada'da balayı süiti (gül yaprakları, ayran, havlu kuğular), yastıkta gönderensiz bir zarf (çekmece kokusu), Şükran
// Hanım'ın bahsi, Toprak'ın parlama açıklaması ve Kemeraltı stüdyosu, Deniz'le Aya Yorgi yokuşu ve Melis'in gemisi (Pusula),
// Bora'nın sırrı ortaya çıkar, fırtınada Ezgi son vapura biner.
// Mekânlar: oda (süit), bahce (otelin bahçesi, 'bahce' ışığı), sokak (ada yokuşu), iskele (yağmur).
// Okunan önceki bayraklar: k4_bora_soyle / k4_bora_sakla, k4_guverte_kos / k4_guverte_kal, k2_kina_*.
// Büyük kararlar: k5_bahis_kabul / k5_bahis_ret (s1), k5_ezgi_git / k5_ezgi_kal (s6).
// Delil: parlama (s2 düğümü, her yolda).
// Mini oyunlar: m5sira akşam masasının sırası (sıra) · m5ara haritasız Aya Yorgi yolu (ara).
// Genişletme (2026-12): g5kaymak kahvaltıda son kaymak (g5_kaymak_al / _ver / _bol -> s1, s1b, s4d)
//   · g5bora lobide Bora'nın özgeçmişi (g5_bora_cv / _satir / _ezgi -> s5).

export const cast = {};

export const bolum5 = {
  start: 'm5soguk',
  onceki: [
    ['Aile grubuna “Martı Hesabı” katıldı; gizli fotoğraflar atıyor.'],
    ['Bora’yı Ezgi’ye vapurda söylemeye ikna ettin. Ezgi sustu.', 'k4_bora_soyle'],
    ['Bora’nın işten çıkarıldığını Ezgi’den saklamaya söz verdin.', 'k4_bora_sakla'],
    ['Gizli fotoğrafçının peşinden üst güverteye koştun; Deniz güvertede yalnız kaldı.', 'k4_guverte_kos'],
    ['Fotoğrafın peşine düşmedin; güvertede Deniz’in yanında kaldın.', 'k4_guverte_kal']],
  gorevler: [
    { id: 'm5_suit', ad: 'Balayını atlat', alt: 'Bir süit, bir kanepe, iki çöpçatan ve bir zarf. Bir hafta değil, bir gün yeter her şeyin değişmesine.',
      adimlar: [{ id: 'zarf', ad: 'Zarfı incele' }, { id: 'plan', ad: 'Akşam masasını kur' }, { id: 'mercek', ad: 'Çizginin sırrını öğren' },
        { id: 'yol', ad: 'Aya Yorgi’ye çık' }, { id: 'ezgi', ad: 'Ezgi’yi yalnız bırakma' }], gerek: 3,
      odul: { guven: { nermin: +1 }, not: 'Nermin Teyze bunu gördü · ipucu: zarf çekmece kokuyordu. Bu adada çekmecesiyle gezen biri var.' } }],
  nodes: {
    m5soguk: { set: 'iskele', mood: 'yagmur', soguk: true, lines: [
      [N, 'Yağmur iskelenin tahtalarını dövüyor. Birinin avucunda peçeteden katlanmış bir yüzük yavaş yavaş eriyor.'],
      [N, 'Son vapurun düdüğü çalıyor. Rampada biri sana elini uzatmış.'],
      [N, 'Arkanda, yağmurun altında, bir başkası hiçbir şey söylemeden bekliyor.']],
      next: 's0' },

    s0: { set: 'oda', bolum: 'Bölüm 5 · İki Kişilik Süit', on: ['deniz'], soru: 'Bu gece kim nerede yatacak?', lines: [
      [N, 'Balayı süiti otelin en üst katında. Yatağın üstünde gül yapraklarından bir kalp; kalbin içinde iki harf, senin adının ilk harfi ve bir D.'],
      [N, 'Şampanya kovasında iki şişe ayran var. Kovanın kenarına iliştirilmiş not teyzenin yazısıyla: “Ayık kafayla âşık olunur. N.”'],
      [N, 'Yatağın ayak ucunda havludan iki kuğu, boyunları birbirine kıvrılmış. Resepsiyondaki genç “Bu sabah bir kutuyla geldi, gönderen yok” diyor.'],
      [N, 'Deniz vapurdan beri biraz sessiz. Güvertede bir şey söyleyecekti; sen merdivene koştun.', 'k4_guverte_kos'],
      [N, 'Deniz vapurdan beri gülümseyip duruyor. Güvertede ikiniz de bir şey söylemediniz ama bir şey değişti.', 'k4_guverte_kal'],
      ['deniz', 'Ben kanepede yatarım. Ayaklarım dışarıda kalır ama olsun. Haritacılar her yerde uyur.']],
      ipucu: 'Bir odada bir yatak, bir kanepe ve iki inatçı insan var.',
      choices: [
        { t: '“Peki. Kanepe senin.”', to: 's0b', set: 'koltuk_deniz' },
        { t: '“Kanepede ben yatarım. Benim bacaklarım daha kısa.”', to: 's0b', set: 'koltuk_sen', guven: { deniz: +1 } },
        { t: 'Yatağın ortasına bir yastık koy: “Bu sınır. Haritacı saygı duyar.”', to: 's0b', set: 'koltuk_sinir', guven: { deniz: +1 } }] },

    s0b: { set: 'oda', on: ['deniz'], soru: 'Zarfı ne yapacaksın?', lines: [
      [N, 'Deniz küçücük, çiçekli kanepeye uzanıyor. Ayakları dizlerinden itibaren havada kalıyor. “Mükemmel” diyor, gözlerini kapatarak.', 'koltuk_deniz'],
      [N, 'Kanepeye oturuyorsun; yayları gıcırdıyor. Deniz “Olmaz” diyor ama sen çoktan battaniyeyi üstüne çekmişsin.', 'koltuk_sen'],
      [N, 'Yastığı yatağın ortasına koyuyorsun. Deniz yastığa ciddi ciddi bakıyor. “Sınır” diyor. “Tamam. Ben sınırlara saygı duyarım.”', 'koltuk_sinir'],
      [N, 'Yastıkların birinin üstünde bej bir zarf duruyor. Üstünde kurşun kalemle çizilmiş, gagası boş bir martı.'],
      [N, 'İçinde vapur karesinin baskısı var: açık güverte, sen ve Deniz. Arkasında tek satır: “Hoş geldiniz.” Zarf eski bir dolabın içi gibi kokuyor.'],
      ['deniz', 'Bunu odaya biri getirmiş. Kapı kilitliydi. Resepsiyon kuğuları kimin getirdiğini bilmiyor, zarfı hiç görmemiş.'],
      [N, 'Fotoğrafın sol üst köşesinde ince, çapraz bir ışık çizgisi var. Düğün karesinde de vardı; vapurdakinde de.']],
      ipucu: 'Bu zarf birinin elinden geçti. Kime gösterirsen o da bir şey söyleyecek.',
      choices: [
        { t: 'Toprak’a götür: “Bu çizgi ne?”', to: 's0c', set: 'zarf_toprak', adim: 'm5_suit.zarf', guven: { toprak: +1 } },
        { t: 'Teyzene götür. Kırk yıllık çöpçatan, kırk yıllık dedektiftir.', to: 's0c', set: 'zarf_teyze', adim: 'm5_suit.zarf', guven: { nermin: +1 } },
        { t: 'Zarfı kokla, sonra valizine koy. Şimdilik kimseye söyleme.', to: 's0c', set: 'zarf_sakla', adim: 'm5_suit.zarf' }] },

    s0c: { set: 'oda', on: ['deniz'], soru: 'Deniz’e ne diyeceksin?', lines: [
      [N, 'Teyzen zarfı büyüteçle inceleyip defterine bir çizgi çiziyor: “Sol üst köşe. Not edildi.” Sonra zarfı koklayıp yüzünü buruşturuyor.', 'zarf_teyze'],
      [N, 'Zarfı valizinin dibine koyuyorsun. Kokusu ellerinde kalıyor: naftalin, bir de kuru bir çiçek.', 'zarf_sakla'],
      [N, 'Zarf gece boyunca aklından çıkmıyor. Kanepenin yayları her dönüşte gıcırdıyor; ikiniz de uyumuyorsunuz, ikiniz de uyuyor gibi yapıyorsunuz.'],
      [N, 'Sabah altıda balkondan bir kalem sesi geliyor. Deniz balkonda, dizinin üstünde bir defter, adanın kıyısını çiziyor.'],
      ['deniz', 'Uyandırdım mı? Sabah ışığında kıyılar daha net görünüyor. Güneş doğarken çizersen yalan söylemezler.'],
      [N, 'Defterde adanın kıyısı, iskele, otel. Otelin üst katındaki bir pencerenin yanına minicik bir nokta koymuş.'],
      ['deniz', 'Bu nokta biz. Yani bu oda. Haritacılar her yeri işaretler, demiştim. Bunu da işaretledim.'],
      [N, 'Bir an ikiniz de noktaya bakıyorsunuz. Aşağıda bir fayton geçiyor, atın nalları taşlarda tıkırdıyor.']],
      ipucu: 'Deniz bir noktayı haritaya koydu. Onu silmek de, yanına bir şey yazmak da senin elinde.',
      choices: [
        { t: 'Kalemi al, noktanın yanına küçük bir kalp çiz.', to: 's0d', set: 'nokta_kalp', guven: { deniz: +1 } },
        { t: '“Gerçek haritalarda bu nokta olmaz, Deniz.”', to: 's0d', set: 'nokta_sil', guven: { deniz: -1, durust: +1 } },
        { t: '“Kahvaltıya inelim. Teyzen bizi bekler.”', to: 's0d', set: 'nokta_gec' }] },

    s0d: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Noktanın yanına küçük bir kalp çiziyorsun. Deniz defteri kapatmıyor; açık bırakıyor, rüzgâr sayfayı çevirmesin diye üstüne bir taş koyuyor.', 'nokta_kalp'],
      [N, 'Deniz başını sallıyor. “Haklısın” diyor. “Gerçek haritalarda olmaz.” Ama noktayı silmiyor.', 'nokta_sil'],
      [N, 'Deniz defteri kapatıp “Teyzen bekler” diyor. “Teyzen bekletilmez.” Merdivenden inerken bir kere daha defterine bakıyor.', 'nokta_gec'],
      [N, 'Kahvaltı salonunda teyzen bir masayı çoktan ele geçirmiş. Ama masaya oturmuyor; pencereden bahçeye bakıyor.']],
      next: 'g5kaymak' },

    // Ek sahne (komik): kahvaltı büfesinde son kaymak. Karşılığı s1'de, iki masanın arasında.
    g5kaymak: { set: 'kafe', on: ['nermin'], soru: 'Son kaymağı ne yapacaksın?', lines: [
      [N, 'Büfede tek bir kâse kaymak kalmış. Teyzen pencereden dönmeden, dudağını oynatmadan “Al onu” diyor.'],
      [N, 'Büfenin öbür ucundan Melis tabağıyla yaklaşıyor; arkasında yeşil şemsiye, masadan izliyor.'],
      [N, 'Kâse tam ortada. Melis de görüyor, sen de görüyorsun. Garson ikinizin arasında bekliyor, kaşık elinde.']],
      ipucu: 'Bu kahvaltı salonunda bir kâse kaymak bile iki çöpçatanın savaşı.',
      choices: [
        { t: 'Kâseyi al.', to: 's1', set: 'g5_kaymak_al' },
        { t: 'Kâseyi Melis’e uzat.', to: 's1', set: 'g5_kaymak_ver' },
        { t: 'Garsondan iki tabak iste, ikiye böl.', to: 's1', set: 'g5_kaymak_bol' }] },

    s1: { set: 'bahce', mood: 'bahce', on: ['nermin', 'sukran'], soru: 'Bahse girecek misin?', lines: [
      [N, 'Öğlen otelin bahçesinde iki masa kurulmuş. Birinin üstünde teyzenin el yazısıyla bir kart: “Balayı Masası.” Yirmi adım ötede öbürü: “Asıl Masa.”'],
      [N, 'Asıl Masa’da Şükran Hanım oturuyor, yeşil şemsiyesini sandalyesine dayamış. Yanında Melis, elinde bir harita tüpü.'],
      ['nermin', 'Şükran. Kırk yıl sonra karşıma bir masa kurdun. Ne istiyorsun?'],
      ['sukran', 'Bahse girelim, Nermin. Yüzük töreninde kimin çifti el ele dans ederse o kazanır. Kaybeden defterini verir.'],
      ['sukran', 'Senin çiftin: yeğenin ve Deniz. Benimki: Deniz ve Melis. Haritacıya haritacı. Bence daha mantıklı.'],
      [N, 'Şükran Hanım konuşurken senin tarafına bakıyor. “Kaymağı da kaptı” diye ekliyor. “Nermin’in yeğeni, tabii.”', 'g5_kaymak_al'],
      [N, 'Melis seni görünce gülümsüyor; sabahki kaymak ondaydı. Teyzen bunu hâlâ sindiremedi, yüzünden belli.', 'g5_kaymak_ver'],
      [N, 'Melis’le kaymağı ikiye böldüğünüzü iki masa da gördü. Teyzen de Şükran Hanım da bunu kendi lehine saydı.', 'g5_kaymak_bol'],
      ['nermin', 'Yeğenim. Bu bahis senin. Bu sefer sormadan karar vermeyeceğim. Sen ne dersen o.']],
      ipucu: 'Bir bahis kırk yıllık bir kavgayı bitirebilir. Ya da seni o kavganın ortasına koyar.',
      choices: [
        { t: '“Varım teyze. Bu bahsi kazanacağız.”', to: 's1b', set: 'k5_bahis_kabul', guven: { nermin: +1 },
          buyuk: 'Teyzenin bahsine girdin. Şükran Hanım’ın defteri ortada.' },
        { t: '“Beni bahse koymayın. Deniz’i de.”', to: 's1b', set: 'k5_bahis_ret', guven: { deniz: +1, nermin: -1 },
          buyuk: 'İki çöpçatanın bahsine girmeyi reddettin.' }] },

    s1b: { set: 'bahce', mood: 'bahce', on: ['nermin', 'sukran', 'saadet', 'deniz'], lines: [
      [N, 'Teyzen elini masaya vuruyor. “Duydun mu Şükran? Varız.” Şükran Hanım yeşil kapaklı defterine bir şey yazıp altını çiziyor.', 'k5_bahis_kabul'],
      [N, 'Teyzen bir an bocalıyor. Sonra Şükran’a dönüyor: “Yeğenim bahse girmiyor. Ama bahsi ben kabul ediyorum.” Seni dinledi; ama yalnızca yarısını.', 'k5_bahis_ret'],
      ['saadet', 'Oğlumu bahse koymayın. O kendisi bir harita; nereye gideceğini kendi çizer.'],
      [N, 'Saadet Hanım bunu kimse onu çağırmamışken, iki masanın tam ortasında durup söylüyor. Sonra elindeki kuğuyu Balayı Masası’na bırakıp gidiyor.'],
      [N, 'Deniz kalabalığın kenarında, Melis’in açtığı haritaya eğilmiş. Ege kıyıları, elle çizilmiş, her koy ayrı renkte. Deniz bir koyun üstüne parmağını koyup uzun uzun tutuyor.'],
      [N, 'Teyzen sana dönüyor. “Akşam yemeği bu masada” diyor. “Kim nereye oturacak, akşam sen söyleyeceksin bana.”'],
      [N, 'Melis harita tüpünü sallayarak Deniz’in yanına geçiyor. Sabahki kaymağı unutmamış; sana bakmıyor.', 'g5_kaymak_al'],
      [N, 'Melis haritayı Deniz’e açarken bir köşesini de sana tutturuyor. “Yarı yarıya” diyor, gülerek.', 'g5_kaymak_bol']],
      next: 'g5bora' },

    // Mini oyun (sıra): akşam yemeğinin oturma düzeni.
    m5sira: { set: 'bahce', mood: 'bahce', lines: [
      [N, 'Otele döndüğünüzde teyzen bahçede, Balayı Masası’nın başında bekliyor. İsim kartlarını sana uzatıp sırayı bir kere, hızlı hızlı söylüyor; Şükran Hanım yirmi adım öteden laf atıyor.']],
      ipucu: 'Teyzenin her masası aynı kuralla kurulur: en önemli çift başa, teyzen ortaya, en tehlikeli aday en sona.',
      oyun: { tur: 'sira', soru: 'Kartları teyzenin söylediği sırayla masaya koy.', hata: 3,
        kartlar: ['Ezgi ile Bora, masanın başına', 'Nermin Teyze, ortaya', 'Saadet Hanım, teyzenin sağına', 'Sen ve Deniz, yan yana', 'Toprak, en son, karşınıza'] },
      choices: [
        { t: 'Masayı teyzenin istediği gibi kurdun.', to: 's4c', sonuc: 'dogru', set: 'masa_dogru', adim: 'm5_suit.plan', guven: { nermin: +1 } },
        { t: 'Kartlar biraz karıştı.', to: 's4c', set: 'masa_karisik' }] },

    s4c: { set: 'bahce', mood: 'bahce', on: ['nermin', 'deniz', 'toprak', 'bora'], soru: 'Melis Deniz’in yanına oturunca ne yapacaksın?', lines: [
      [N, 'Kartları masaya diziyorsun. Teyzen her kartı bir kere daha düzeltiyor, Toprak’ınkini bir parmak sağa itiyor.', 'masa_dogru'],
      [N, 'Kartlar karışıyor: Saadet Hanım masanın başına, Toprak teyzenin yanına düşüyor. Teyzen hiçbir şey demeden hepsini yeniden diziyor.', 'masa_karisik'],
      [N, 'Akşam bahçede fenerler yanıyor. Balayı Masası’nda balık, roka, bir de teyzenin evden getirdiği kurabiyeler var. Asıl Masa’da Şükran Hanım tek başına oturuyor, yanındaki sandalye boş.'],
      [N, 'Bora Ezgi’nin karşısına oturmuş; Ezgi tabağına bakıyor. Deniz cebinden mavi burgulu bir misket çıkarıp Bora’nın avucuna koyuyor.'],
      ['deniz', 'Yirmi yıl önce benden kazanmıştın, sonra geri vermiştin. Al. Bu sefer senin.'],
      [N, 'Tam o sırada Asıl Masa’dan Melis kalkıyor, tabağını alıp Balayı Masası’na geliyor ve Deniz’in yanındaki boş sandalyeye oturuyor.'],
      ['nermin', 'O sandalye boş değil kızım. Orada... şey var. Kurabiye var.'],
      [N, 'Melis gülümseyip kurabiyeyi kenara koyuyor ve Deniz’e Ege’nin bir koyunu anlatmaya başlıyor. Şükran Hanım yirmi adım öteden kadehini kaldırıyor.']],
      ipucu: 'Şükran Hanım hamlesini yaptı. Senin hamlen Deniz’e de bir şey söyleyecek.',
      choices: [
        { t: 'Sandalyeni Deniz’in öbür yanına çek, sohbete katıl.', to: 's4d', set: 'melis_katil', guven: { deniz: +1 } },
        { t: 'Bırak konuşsunlar. Toprak’ın yanına geç.', to: 's4d', set: 'melis_birak', guven: { toprak: +1, deniz: -1 } },
        { t: 'Melis’e dön: “Gemiyi anlat. Ben de merak ediyorum.”', to: 's4d', set: 'melis_sor', guven: { durust: +1 } }] },

    s4d: { set: 'bahce', mood: 'bahce', on: ['deniz', 'toprak', 'nermin'], lines: [
      [N, 'Sandalyeni çekip Deniz’in öbür yanına oturuyorsun. Deniz bir haritacıyla senin aranda kalıyor; masanın altında dizi seninkine değiyor ve çekmiyor.', 'melis_katil'],
      [N, 'Toprak’ın yanına geçiyorsun. Toprak bir şey demiyor, sana ekmek uzatıyor. Masanın öbür ucunda Deniz bir an susup sana bakıyor.', 'melis_birak'],
      [N, 'Melis gemiyi anlatıyor: yirmi metrelik eski bir araştırma teknesi, dört kişilik bir ekip, bir yıl. “Deniz gelirse beş” diyor. Deniz tabağına bakıyor.', 'melis_sor'],
      [N, 'Yemeğin sonunda teyzen kalkıp kadehini kaldırıyor. “Balayımıza” diyor. “Bir de doğru masaya.” Şükran Hanım uzaktan aynı kadehi kaldırıyor.'],
      [N, 'Masa dağılırken Bora misketi avucunda tutup Ezgi’nin kalktığı sandalyeye bakıyor. Ezgi odasına çıkmış.'],
      [N, 'Melis giderken kurabiye tabağını sana bırakıyor. “Sabahki kaymağın karşılığı” diyor; teyzen kurabiyeye dokunmuyor.', 'g5_kaymak_ver'],
      [N, 'Şükran Hanım kalkarken senin tabağına bakıyor. “Bu sefer kaymak yok mu?” diyor. Teyzen kadehini biraz daha yukarı kaldırıyor.', 'g5_kaymak_al'],
      [N, 'Melis masadan kalkarken sana göz kırpıyor. Teyzen bunu görüyor ve ilk kez ne düşüneceğini bilemiyor.', 'g5_kaymak_bol']],
      next: 's4e' },

    s4e: { set: 'bahce', mood: 'bahce', on: ['sukran'], tepki: [{ satir: 1, secenekler: [{ t: 'Anlatmadı.', y: 0, cevap: 'Tabii anlatmaz. O zaman ben anlatayım.' }, { t: '(dinle)', y: 1 }] }], soru: 'Şükran Hanım’a ne diyeceksin?', lines: [
      [N, 'Bahçe yolunda yeşil şemsiye önünü kesiyor. Şükran Hanım gözlüğünü zincirinden çıkarıp takıyor; camlardan birinde ince bir çizik var.'],
      ['sukran', 'Teyzen sana bizi anlatmadı, değil mi? Anlatmaz. Kırk yıldır aynı yerden kızgın.'],
      ['sukran', 'Bin dokuz yüz seksen dokuz. Nermin’le tek bir defter tutuyorduk; onun annesinin defteri. Bir düğünde masaları birlikte kurduk.'],
      ['sukran', 'Masa 12’nin ikinci sandalyesi kuzenime ayrılmıştı. Karşısında da bir adam oturacaktı. Nermin Masa 4 yerine yanlış masaya, o sandalyeye oturdu.'],
      [N, 'Şükran Hanım bunu kızgın değil, yorgun söylüyor. Şemsiyesinin ucuyla çakılları itiyor.'],
      ['sukran', 'O adam enişten oldu. Defter o gece ikiye bölündü: bordo kapak Nermin’e, yeşil kapak bana. O günden beri her düğünde ayrı masalarda oturuyoruz.']],
      ipucu: 'Şükran Hanım kırk yıllık bir hikâyenin yarısını anlatıyor. Öbür yarısı başka birinde.',
      choices: [
        { t: '“Peki kuzeniniz? O gece ne oldu ona?”', to: 's4f', set: 'sukran_kuzen', guven: { durust: +1 } },
        { t: '“Bunu teyzemden duymak isterim, Şükran Hanım.”', to: 's4f', set: 'sukran_ret', guven: { nermin: +1 } },
        { t: '“Kırk yıl çok uzun. Barışsanız ya?”', to: 's4f', set: 'sukran_baris' }] },

    s4f: { set: 'bahce', mood: 'bahce', on: ['sukran'], lines: [
      ['sukran', 'Kuzenim mi? O da o gece başka birini buldu. Boş kalan Masa 4’te. Ama bunu Nermin bilmez; hiç sormadı ki.', 'sukran_kuzen'],
      [N, 'Şükran Hanım bunu söyleyip hemen susuyor; fazla söylemiş biri gibi şemsiyesini kapatıyor.', 'sukran_kuzen'],
      [N, 'Şükran Hanım gülümsüyor. “Nermin’in yeğeni” diyor. “Tabii. Ondan duyarsın. Kırk yıl sonra belki.”', 'sukran_ret'],
      [N, 'Şükran Hanım uzun uzun gülüyor. “Barışmak” diyor. “Biz çöpçatanız yavrum. Biz başkalarını barıştırırız.”', 'sukran_baris'],
      [N, 'Uzakta otelin ışıkları birer birer yanıyor. Denizden soğuk bir rüzgâr kalkmış. Şükran Hanım şemsiyesini açmadan yürüyüp gidiyor.']],
      next: 's5' },

    // Ek sahne (yan karakter, 4. bölümdeki Bora kararının devamı): lobide Bora'nın özgeçmişi. Karşılığı s5'te, koridorda.
    g5bora: { set: 'kafe', on: ['bora'], soru: 'Bora’ya ne diyeceksin?', lines: [
      [N, 'Öğleden sonra Bora’yı otelin lobisinde, misafir bilgisayarının başında buluyorsun. Ekranda bir iş ilanı, yanında yarım bir özgeçmiş.'],
      ['bora', 'Üç haftadır başvuru yapıyorum. Hiçbiri dönmedi. Bunda bir yanlış var ama ne, bilmiyorum.'],
      [N, '“Hobiler” başlığının altında tek bir satır var: “Harita okuyamam ama eve hep yolu bulurum.”']],
      ipucu: 'Bora işini kaybetti ama kendini kaybetmedi. Ne söylediğin, bu akşam koridorda yüzüne yansıyacak.',
      choices: [
        { t: 'Yanına otur, özgeçmişi birlikte düzeltin.', to: 's2', set: 'g5_bora_cv' },
        { t: '“O satırı silme. En doğru satır o.”', to: 's2', set: 'g5_bora_satir' },
        { t: '“Önce Ezgi’yle otur. Özgeçmiş bekler.”', to: 's2', set: 'g5_bora_ezgi' }] },

    s2: { set: 'bahce', mood: 'bahce', on: ['toprak'], delil: 'parlama', tepki: [{ satir: 2, secenekler: [{ t: 'Peki kimin?', y: 0, cevap: 'Bilmiyorum. Ama eski. Çok eski.' }, { t: '(objektife bak)', y: 1 }] }], lines: [
      [N, 'Lobiden çıkınca Toprak’ı bahçenin dibinde, bir bankta buluyorsun. Objektiflerini tek tek bir beze sarıyor.'],
      [N, 'Martı Hesabı’nın karelerini ona gösteriyorsun: düğün, vapur, iskele. Hepsinin sol üst köşesinde aynı çizgi.'],
      ['toprak', 'Bu çizgi parlama. Mercekte bir çatlak olunca ışık böyle kırılır. Sol üstten aşağı, çapraz.'],
      ['toprak', 'Benim objektiflerim temiz. Bak. Telefonumunki bile. Bunu çeken eski bir telefon; camı çatlamış ve yıllardır kimse değiştirmemiş.'],
      [N, 'Toprak bütün objektiflerini tek tek ışığa tutup gösteriyor. Hepsi pırıl pırıl.'],
      [N, 'Makine çantasından bir kartvizit düşüyor. Bir emlakçının kartı; arkasında kurşun kalemle iki kelime: “Kemeraltı. Bir ay.”']],
      next: 's2b' },

    s2b: { set: 'bahce', mood: 'bahce', on: ['toprak'], soru: 'Toprak’a ne diyeceksin?', lines: [
      ['toprak', 'Babamın stüdyosu. İzmir’de, Kemeraltı’nda, bir pasajın içinde. Vitrinde kırk yıllık bir gelin fotoğrafı var.'],
      ['toprak', 'Babam geçen yıl öldü. Stüdyoyu kimse istemiyor. Bir ay içinde ya satın alacağım ya boşaltacaklar. O kadar param yok.'],
      [N, 'Fötrünü çıkarıp dizine koyuyor. Astarında katlanmış, sararmış bir kâğıt var; Toprak kâğıda dokunuyor ama açmıyor.'],
      ['toprak', 'Bunu sana neden anlatıyorum, bilmiyorum. Bu balayını kabul ettim çünkü sen gelecektin. Bunu da bilmiyordum; şimdi biliyorum.'],
      [N, 'Bahçenin öbür ucundan Deniz’in sesi geliyor; Melis’e bir koyu tarif ediyor. Toprak o yöne bakmıyor.']],
      ipucu: 'Toprak ilk kez kadrajın arkasından çıktı. Ne dersen onu kadrajın neresine koyacağını belirler.',
      choices: [
        { t: 'Fötrünü al, eline ver: “Anlat. Babanı anlat.”', to: 's3', set: 'toprak_dinle', adim: 'm5_suit.mercek', guven: { toprak: +1 } },
        { t: '“Stüdyoyu bırakma. Bir yolu vardır.”', to: 's3', set: 'toprak_izmir', adim: 'm5_suit.mercek', guven: { toprak: +1 } },
        { t: '“Toprak, ben buraya Deniz’le geldim.”', to: 's3', set: 'toprak_sinir', adim: 'm5_suit.mercek', guven: { toprak: -1, deniz: +1 } }] },

    s3: { set: 'sokak', mood: 'bahce', on: ['deniz'], soru: 'Haritayla mı çıkacaksınız?', lines: [
      [N, 'Toprak gülümsüyor ve anlatıyor: babası her sabah vitrinin camını kendisi silermiş, kimse görmeden. “Ben de onun gibi kimseye görünmeden çalışırım” diyor.', 'toprak_dinle'],
      [N, 'Toprak başını sallıyor. “Bir yolu vardır” diye tekrarlıyor. “Bunu bana kimse söylememişti.”', 'toprak_izmir'],
      [N, 'Toprak fötrünü başına geçiriyor. “Biliyorum” diyor. “Bu yüzden söyledim zaten. Bilmeyen birine söylemek kolay.”', 'toprak_sinir'],
      [N, 'İkindiye doğru Deniz otelin önünde iki pembe kiralık bisikletle bekliyor. “Aya Yorgi’ye çıkalım” diyor. “Tepede bir dilek ağacı varmış.”'],
      [N, 'Cebinden katlanmış bir şehir haritası çıkarıyor. Düğün salonu bir yıldızla, senin evin bir daireyle işaretli.'],
      ['deniz', 'Senin evini haritama ben işaretledim. Haritacılar her yeri işaretler. Bir anlamı yok.'],
      [N, 'Bunu söylerken haritayı hemen katlıyor.'],
      ['deniz', 'Haritayla mı çıkalım, haritasız mı? Ben hep haritayla yürüdüm. Hiç kaybolmadım. Hiçbir yere de varmadım galiba.']],
      ipucu: 'Bir haritacı hiç kaybolmamıştır. Belki de kaybolmak istiyordur.',
      choices: [
        { t: '“Haritayla. Kaybolmayalım.”', to: 's3b', set: 'haritali' },
        { t: '“Haritayı bana ver. Bugün kaybolalım.”', to: 's3b', set: 'haritasiz', guven: { deniz: +1 } }] },

    s3b: { set: 'sokak', mood: 'bahce', on: ['deniz'], lines: [
      [N, 'Yokuşun ilk virajında bir faytonun tekerleği su birikintisine giriyor. Deniz’in haritası eline yapışıp eriyor. “Haritasız o zaman” diyor, gülerek.', 'haritali'],
      [N, 'Haritayı katlayıp cebine koyuyorsun. Deniz boş ellerine bakıyor, ne yapacağını bilemiyor, sonra bisikletin gidonunu tutuyor.', 'haritasiz'],
      [N, 'Bisikletleri bir duvarın dibine bırakıp yürüyorsunuz. Yol çatallanıyor, sonra bir daha çatallanıyor. Deniz her çatalda durup sana bakıyor; ilk kez yolu o seçmiyor.']],
      next: 'm5ara' },

    // Mini oyun (ara): haritasız Aya Yorgi yolu.
    m5ara: { set: 'sokak', mood: 'bahce', lines: [
      [N, 'Ada sokakları birbirine benziyor; hepsi yukarı gidiyor ama hepsi aynı yere çıkmıyor. Yol sorabileceğin bir işaret ara.']],
      ipucu: 'Bir adada yolu haritalar değil, insanlar bilir. Bir de çocuklar.',
      oyun: { tur: 'ara', soru: 'Aya Yorgi’nin yolunu ne gösteriyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kaldirim', ad: 'Kaldırım', t: 'Taşın üstünde tebeşirle bir ok: “AYA YORGİ.” Yanında bir çocuk eliyle çizilmiş bir güneş.' },
          { yer: 'golge', ad: 'Kepenkler', t: 'Kapalı bir dükkânın kepengine kırmızı bir bez takılmış. Dilek ağacından uçmuş. Rüzgâr yukarıdan esiyor.' },
          { yer: 'pencere', ad: 'Karşı balkon', t: 'Bir teyze balkondan sarkıp parmağıyla yukarıyı gösteriyor. “Hep yukarı yavrum. Yorulunca da yukarı.”' },
          { yer: 'rogar', ad: 'Yerdeki gazete', bos: true, t: 'Yerde ıslak bir gazete; ilk sayfasında vapur saatleri var. Yol göstermiyor.' },
          { yer: 'araba', ad: 'Park etmiş araba', bos: true, t: 'Adada araba yasak ama bu bir belediye aracı. Şoförü uyuyor; yolu ona soramazsın.' }],
        sonucMetni: { tamam: 'Bir ok, bir bez, bir teyze. Hepsi aynı yönü gösteriyor: yukarı.', eksik: 'Bir fayton yanınızda duruyor. Arabacı gülerek “Binin” diyor.' } },
      choices: [
        { t: 'Yolu birlikte buldunuz.', to: 's4', sonuc: 'tamam', set: 'yol_buldu', adim: 'm5_suit.yol', guven: { deniz: +1 } },
        { t: 'Faytonla çıktınız.', to: 's4', set: 'yol_fayton', adim: 'm5_suit.yol' }] },

    s4: { set: 'sokak', mood: 'bahce', on: ['deniz'], soru: 'Dilek kurdelesine ne yazacaksın?', lines: [
      [N, 'Tepede eski bir kilise, önünde dalları bezlerle dolu bir ağaç. Herkes bir kurdele bağlamış; kırmızı, beyaz, sarı. Rüzgâr kurdeleleri aynı yöne yatırıyor, denize doğru.'],
      [N, 'Ağacın en alt dalında sarı bir kurdele var. Üstünde dümdüz bir yazıyla: “Doğru gemi. M.” Melis buraya senden önce çıkmış.'],
      ['deniz', 'Melis’in bahsettiği gemi. Adı Pusula. Bir yıl boyunca Ege kıyılarını çizecekler. Beni istiyorlar.'],
      ['deniz', 'Kalkış yüzük töreninden bir hafta sonra. Gemide internet yok. Bir yıl, kıyıdan kıyıya.'],
      [N, 'Deniz bir kurdele çıkarıp sana uzatıyor. Kendi kurdelesi boş; elinde kalem, bir şey yazamıyor.'],
      ['deniz', 'Sana sormadan karar vermeyeceğim. Bunu bilmeni istedim. Şimdi bir şey dileyelim; ne dilersen.']],
      ipucu: 'Bir kurdele bir karar değildir. Ama Deniz onu okuyacak.',
      choices: [
        { t: 'Kurdeleye yaz: “Kal.”', to: 's4b', set: 'dilek_kal', guven: { deniz: +1 } },
        { t: 'Kurdeleye yaz: “Git. Sonra dön.”', to: 's4b', set: 'dilek_git', guven: { deniz: +1 } },
        { t: 'Kurdeleyi boş bırak, dala bağla.', to: 's4b', set: 'dilek_bos' }] },

    s4b: { set: 'sokak', mood: 'bahce', on: ['deniz'], lines: [
      [N, 'Kurdeleye “Kal” yazıp dala bağlıyorsun. Deniz okuyor, bir şey demiyor. Kendi kurdelesine bir şey yazıp senin kurdelenin yanına bağlıyor; göstermiyor.', 'dilek_kal'],
      [N, 'Kurdeleye “Git. Sonra dön” yazıyorsun. Deniz uzun uzun bakıyor. “İkisi birden” diyor. “Haritacıların en sevdiği şey: dönüş yolu.”', 'dilek_git'],
      [N, 'Kurdeleyi boş bağlıyorsun. Deniz de kendi kurdelesini boş bağlıyor. “Sonra yazarız” diyor. Rüzgâr iki boş kurdeleyi birbirine dolaştırıyor.', 'dilek_bos'],
      [N, 'Aşağı inerken hava kararıyor. Denizin üstünde kurşun rengi bulutlar toplanmış; bir vapur düdük çalıyor, sesi her zamankinden uzun.']],
      next: 'm5sira' },

    s5: { set: 'oda', on: ['nermin', 'bora'], soru: 'Kapının önündeki teyzeni ne yapacaksın?', lines: [
      [N, 'Yukarı çıktığında koridorda Bora’yla karşılaşıyorsun. Gözleri kızarmış, kravatı yok; ilk kez kravatsız görüyorsun.'],
      ['bora', 'Ezgi konuşmuyor. Vapurdan beri. Söyledim, iyi ki söyledim. Ama bir gün lazımmış ona. Ben de bir gün daha güvercinlerle konuşacağım galiba.', 'k4_bora_soyle'],
      ['bora', 'Bu gece söyleyeceğim. Az önce kendime söz verdim. Sana söylediğim gibi, ona da.', 'k4_bora_sakla'],
      [N, 'Elinde öğleden sonra birlikte düzelttiğiniz özgeçmişin çıktısı var, dört katlanmış. Kenarında senin el yazınla bir not: “Hobiler kalsın.”', 'g5_bora_cv'],
      [N, 'Telefonunu gösteriyor: bir e-posta. “Hobileriniz ilgimizi çekti. Perşembe görüşelim.” Bora bunu okurken ilk kez gülüyor.', 'g5_bora_satir'],
      [N, '“Ezgi’nin yanına oturdum” diyor Bora. “Bir şey demedim. O da demedi. Bu da bir şeydir herhalde.”', 'g5_bora_ezgi'],
      [N, 'Bora odasına giriyor. Koridorun ucunda Nermin Teyze, kulağını Ezgi’lerin duvarına dayadığı bir su bardağına bastırmış.'],
      [N, 'Teyzen seni görüyor, parmağını dudağına götürüyor. Bardağı bırakmıyor.']],
      ipucu: 'Bir duvarın öbür yanında bir evlilik konuşuyor. Teyzen de dinliyor.',
      choices: [
        { t: 'Teyzeni kolundan çek: “Ayıp teyze. Gel.”', to: 's5b', set: 'duvar_cek', guven: { durust: +1 } },
        { t: 'Sen de yanına eğil, dinle.', to: 's5b', set: 'duvar_dinle', guven: { nermin: +1 } },
        { t: 'Kendi odana gir, kapıyı kapat.', to: 's5b', set: 'duvar_kapi' }] },

    s5b: { set: 'oda', on: ['nermin'], lines: [
      [N, 'Teyzeni kolundan çekiyorsun. Bardak elinde kalıyor; “Su içecektim” diyor, kimseyi kandırmadan. Sonra bardağı sana uzatıyor: “Sen iç bari.”', 'duvar_cek'],
      [N, 'Yanına eğiliyorsun. Duvarın öbür yanından Bora’nın sesi geliyor, kelimeler seçilmiyor, yalnızca bir kelime: “Özür.”', 'duvar_dinle'],
      [N, 'Kendi odana girip kapıyı kapatıyorsun. Deniz kanepede bir peçete katlıyor. Kuğu. Kötü gün kuğusu.', 'duvar_kapi'],
      [N, 'Birkaç dakika sonra yan odanın kapısı çarparak açılıyor. Ezgi koridorda, elinde valiz. Gözleri kuru, çenesi dimdik; annesinin kızı.'],
      [N, 'Dışarıda yağmur başlamış.']],
      next: 's6' },

    s6: { set: 'iskele', mood: 'yagmur', on: ['ezgi', 'deniz', 'saadet'], soru: 'Ezgi’yle gidecek misin, Deniz’le kalacak mısın?', lines: [
      [N, 'İskelede son vapurun ışıkları yanıyor. Ezgi rampanın başında, yağmurdan sırılsıklam, valizi elinde. Rampanın demirinden su damlıyor, iskele görevlisi düdüğünü ağzına götürmüş.'],
      ['ezgi', 'Bir gece lazım bana. Annemin evinde, kendi odamda. Bora’ya kızgın değilim. Kendime kızgınım; üç hafta görmedim.', 'k4_bora_soyle'],
      ['ezgi', 'Sen biliyordun. Vapurda biliyordun. Bora söyledi: “O da biliyordu, ona söz verdirdim.” Bir sen kalmıştın bana.', 'k4_bora_sakla'],
      [N, 'Saadet Hanım şemsiyesini açıp rampaya yürüyor: “Gelinim yalnız gitmesin.” Arkasından, bu kez yeğeni olmadan, yeşil şemsiyesiyle Şükran Hanım geliyor.'],
      [N, 'Deniz iskelenin başında, yağmurun altında, sana bakıyor. Bir şey demiyor; gitme de demiyor, kal da.'],
      ['ezgi', 'Benimle gelir misin? Bir gece. Sadece bir gece.']],
      ipucu: 'Ezgi bu gece yalnız kalırsa unutmaz. Deniz de bu iskelede yalnız kalırsa.',
      choices: [
        { t: 'Rampaya çık, Ezgi’nin valizini al.', to: 's7', set: 'k5_ezgi_git', adim: 'm5_suit.ezgi', guven: { nermin: +1, deniz: -1 },
          buyuk: 'Fırtınada Ezgi’yle son vapura bindin. Deniz adada kaldı.' },
        { t: 'Ezgi’ye sarıl: “Yarın gelirim.” Sonra Deniz’in yanına dön.', to: 's7', set: 'k5_ezgi_kal', guven: { deniz: +1 },
          buyuk: 'Ezgi’yi vapura yolladın, adada Deniz’le kaldın.' }] },

    s7: { set: 'iskele', mood: 'yagmur', son: true, on: ['deniz', 'ezgi'], lines: [
      [N, 'Vapur iskeleden ayrılırken pencereden Deniz’i görüyorsun: yağmurun altında, elleri ceplerinde, tek başına.', 'k5_ezgi_git'],
      [N, 'Ezgi başını omzuna koyuyor. Telefonunu çıkarıp gösteriyor: ekranı çatlamış. “Düğün sabahı düşürdüm” diyor. “Bora bilmiyor. Bunu da kimseye söylemedim.”', 'k5_ezgi_git'],
      [N, 'İki sıra önde Saadet Hanım örgüsünü örüyor, Şükran Hanım uyuyor. Kimse telefona bakmıyor.', 'k5_ezgi_git'],
      [N, 'Vapur uzaklaşıyor. Deniz yanında, ikiniz de sırılsıklam. Deniz cebinden ıslak bir peçete çıkarıp bir yüzük katlıyor; peçete avucunda eriyor.', 'k5_ezgi_kal'],
      ['deniz', 'Yüzük katlamayı annem öğretmedi. Kendim öğrendim. Galiba yanlış öğrendim.', 'k5_ezgi_kal'],
      [N, 'Bora bir şemsiyeyle koşarak geliyor. “Ezgi’nin telefonunun camı düğün sabahı çatlamıştı” diyor, nefes nefese. “Bana söylemedi. Neden söylemedi?”', 'k5_ezgi_kal'],
      [N, 'Telefonun titriyor. Martı Hesabı yeni bir kare atmış: yağmurlu iskele, ışıklar, rampa. Sol üst köşede aynı ince çizgi.'],
      [N, 'Kare vapurun içinden çekilmiş. Altında tek satır: “Yüzük töreni: yirmi üç gün.”']],
      gelecek: 'Gelecek bölüm: Kuruluş Yemeği. Ezgi annesinin evindeki eski odasına kapandı, teyzen Masa 7 Kulübü’nü kuruyor ve Martı Hesabı bir gece martının yuvasının fotoğrafını atıyor.' }
  }
};
