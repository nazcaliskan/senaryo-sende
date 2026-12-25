import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 6: "Ödünç Bardaklar"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k6_kupa_kaan / k6_kupa_tolga / k6_kupa_sakla   Kilitli klasördeki kupa fotoğrafını ne yapacaksın (yalnızca fotoğraf varsa)
//   k6_defne_kefil / k6_defne_sus                  Mavi dosya Defne'nin çekmecesinden çıkınca
// Önceki bölümlerden okunanlar: k4_arda_ac / k4_arda_dokunma, arda>=3, k5_nurten_gizli / k5_nurten_selma, k5_kaan_sir_*, k3_defne_sor.
// Delil: kupa (v2a, yalnızca Arda klasörü açtıysa).
// Mini oyunlar: g6ara vapurda bardakları say (ara) · v3 süreli karar.
// Genişletme (2026-12): v1z Kadıköy zabıtası (g6_zabita_selma / _cay -> v1b) · v2k Kemal Amca'nın torunu (g6_kemal_video /
//   _izin -> v3c) · v0d Arda'nın çizimi (g6_arda_cizim -> v3d / g6_arda_pano -> v4b) · v4a bozuk asansör çalışıyor, içinde Tolga ve "C." diye arayan (g6_asansor_sor / _gorme -> v4b).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Nurten Abla’nın puantajını gizli tuttun; fotoğrafı sende.', 'k5_nurten_gizli'],
    ['Nurten Abla’yla birlikte Selma Hanım’a gittiniz; dosyanın kopyası Selma Hanım’da.', 'k5_nurten_selma'],
    ['Kaan’ın Cem Parlak teklifini saklayacağına söz verdin.', 'k5_kaan_sir_tut'],
    ['Kaan’a süre verdin: teklifi Selma Hanım’a o söyleyecek.', 'k5_kaan_sir_soyle'],
    ['Gece yarısı Nurten Abla aradı: mavi dosya kayıp.']],
  gorevler: [
    { id: 'i6_bardak', ad: 'Ödünç bardaklar', alt: 'Feride Hanım’ın dedesinin on iki bardağıyla Kadıköy’de bir çekim. Hepsi geri dönecek.',
      adimlar: [{ id: 'bardak', ad: 'On iki bardağı say' }, { id: 'cekim', ad: 'Çekimi yap' }, { id: 'arda', ad: 'Arda’nın bulduğuna bak' }, { id: 'defne', ad: 'Pazartesi Defne’nin yanında ol' }], gerek: 3,
      odul: { guven: { arda: +1 }, not: 'On iki bardak, on iki çay. Hepsi döndü.' } }],
  nodes: {
    g6soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Cumartesi öğlen, Kadıköy çarşısı. Bir masanın üstünde kum saati akıyor, yanında ince belli bir bardak koyulaşıyor.'],
      [N, 'Masanın başındaki taburede yaşlı bir balıkçı uyuyor. Kum saati bitiyor. Kimse onu uyandırmıyor.']],
      next: 'v0' },

    v0: { set: 'vapur', bolum: 'Bölüm 6 · Ödünç Bardaklar', on: ['kaan', 'tolga', 'defne', 'arda'], lines: [
      [N, 'Cumartesi sabahı, Karaköy-Kadıköy vapuru. Kucağında Feride Hanım’ın on iki bardağının durduğu karton kutu var. Ödünç verdi, “Hepsi dönecek” dedi.'],
      [N, 'Kaan lacivert bir kazak giymiş; siyah ceketsiz ilk kez görüyorsun. Arda karşı sırada, dizinde bir çizim defteri. Selma Hanım onu çekim için storyboard çizeri olarak tutmuş.'],
      [N, 'Tolga kupasını getirmiş; içindeki çay hâlâ buğulu. “Şans getirir” diyor, simit poşetini Defne’ye uzatıyor.'],
      ['tolga', 'Nurten Abla dün gece ağlıyormuş diye duydum. Bir dosya mı kaybolmuş? Yazık kadına.'],
      [N, 'Nurten Abla seni gece yarısı aradı ve kimseye söylemediğini söyledi. Bunu Tolga nereden duydu?', 'k5_nurten_gizli'],
      [N, 'Nurten Abla’nın derdini Selma Hanım’dan başka kimse bilmiyor olmalıydı. Selma Hanım bu tür şeyleri kimseye anlatmaz.', 'k5_nurten_selma']],
      ipucu: 'Tolga’nın ağzından bir şey kaçtı. Üstüne gidersen o da bunu fark edecek.',
      choices: [
        { t: '“Kimden duydun abi?”', to: 'v0b', set: 'tolga_kimden' },
        { t: 'Bir şey deme. Kaan’a bak.', to: 'v0b', set: 'tolga_kaana_bak', guven: { kaan: +1 } },
        { t: '“Bilmiyorum abi.” Konuyu kapat.', to: 'v0b', set: 'tolga_kapat' }] },

    v0b: { set: 'vapur', on: ['tolga', 'kaan'], lines: [
      [N, 'Tolga simidini ısırıp bir an çiğniyor. “Kendisi aradı sabaha karşı” diyor. Sonra düzeltiyor: “Sabah yani. Erkenden.”', 'tolga_kimden'],
      [N, 'Kaan da duymuş. Tolga’ya bakmıyor, ama vapurun camında Tolga’nın yansımasına bakıyor.', 'tolga_kaana_bak'],
      [N, 'Tolga omuz silkiyor, simit poşetini Arda’ya uzatıyor. Arda bir tane alıp çizim defterinin üstüne koyuyor.', 'tolga_kapat'],
      [N, 'Vapur Haydarpaşa’nın önünden geçerken çalkalanıyor. Kutunun içinde bardaklar birbirine çarpıyor. Defne kutuyu açıp sayıyor.'],
      ['defne', 'On bir.']],
      next: 'g6ara' },

    g6ara: { set: 'vapur', lines: [
      [N, 'On iki bardak gelmişti, Defne on bir sayıyor. Feride Hanım dedesinin bardaklarını sana emanet etti. Vapur yanaşmadan bulman lazım.']],
      ipucu: 'Bir bardak vapurda kaybolmaz. Ya biri almıştır ya biri kullanıyordur.',
      oyun: { tur: 'ara', soru: 'Kayıp bardağı bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sol_sira', ad: 'Saksıların dibi', t: 'Saksıların dibinde gazete kâğıdına sarılı bir şey var: bardağın altın kenarlı tabağı. Bardak yok.' },
          { yer: 'sise', ad: 'Raftaki vazonun yanı', t: 'Raftaki vazonun yanında, büfenin önünde çaycı Feride Hanım’ın bardağıyla birine çay satıyor. “Güzel bardak” diyor. “Benim sandım.”' },
          { yer: 'can', ad: 'Mor lamba', bos: true, t: 'Mor lambanın altında Tolga’nın çantası duruyor. Ağzından kupanın kulpu görünüyor, yapıştırıcı izi parlıyor.' },
          { yer: 'sag_sira', ad: 'Koltuklar', bos: true, t: 'Koltuklardan birinde bir teyze uyukluyor. Kucağında bir saksı sardunya.' },
          { yer: 'koridor', ad: 'Merdiven', bos: true, t: 'Merdivende bir martı tüyü var. Martı bir dakika önce simit çalıp kaçmış.' }],
        sonucMetni: { tamam: 'Tabak sıranın altında, bardak çaycıda. On iki.', eksik: 'Vapur yanaşıyor. Defne bardağı büfeden kendisi alıyor.' } },
      choices: [
        { t: 'Bardağı buldun.', to: 'v0d', sonuc: 'tamam', set: 'g6_bardak_tam', adim: 'i6_bardak.bardak' },
        { t: 'Defne buldu.', to: 'v0d', set: 'g6_bardak_defne', guven: { defne: +1 } }] },

    // Ek sahne: Arda'nın vapurdaki çizimi. Karşılığı v3c'de (evde) ya da v4b'de (Selma'nın panosu).
    v0d: { set: 'vapur', on: ['arda'], soru: 'Arda’nın çizimini ne yapacaksın?', lines: [
      [N, 'Vapur yanaşmak üzere. Halatlar atılıyor, iskele gıcırdıyor. Arda defterinden bir sayfayı yavaşça koparıyor ve sana uzatıyor.'],
      [N, 'Sayfada sen varsın: kucağında karton kutu, bir elinde kayıp bardak, kaşların çatık. Altında küçük bir tilki, kuyruğu kıvrık.'],
      ['arda', 'Üniversitede de böyle sayardın. Kantinde, bardakları, kimse çalmasın diye. Hiç değişmemişsin.'],
      [N, 'Kaan iskeleye bakıyor, ama kulağı burada. Tolga simidini ikiye bölüp yarısını martıya atıyor.']],
      ipucu: 'Bir sayfa kâğıt. Ama bu kâğıdın nereye asılacağı Arda için önemli.',
      choices: [
        { t: 'Sayfayı katlayıp cebine koy: “Bunu saklıyorum.”', to: 'v1', set: 'g6_arda_cizim' },
        { t: '“Bunu Feride Hanım’ın bardaklarıyla birlikte panoya asalım. Ekibin çizimi.”', to: 'v1', set: 'g6_arda_pano' }] },

    v1: { set: 'sokak', on: ['kaan', 'defne', 'arda'], lines: [
      [N, 'Çaycı bardağı yıkayıp geri veriyor, bir de özür olarak sana bir çay ısmarlıyor. Kutu yeniden tam.', 'g6_bardak_tam'],
      [N, 'Defne bardağı büfeden alıp kutuya koyuyor, sana bakıp kaşını kaldırıyor. “Ortaklığın sigortası benim” diyor.', 'g6_bardak_defne'],
      [N, 'Kadıköy çarşısında, balıkçıların yanında bir masa kuruyorsunuz. Kaan tabelayı yazıyor: “Bir çay. Beş dakika. Telefonu ters çevir.”'],
      [N, 'Kamera Defne’nin elinde. Arda masanın kenarında hızlı hızlı çiziyor; her misafiri birkaç çizgiyle defterine geçiriyor.'],
      [N, 'İlk saat kimse oturmuyor. Sonra üç kişi aynı anda geliyor: kaykaylı, yeşil saçlı bir kız; koltuğunun altında tavlasıyla yaşlı bir adam; bir de birbirine küsmüş görünen bir çift.'],
      ['kaan', 'Biriyle konuş. Kim beş dakika bekleyebilir, onu bul.']],
      ipucu: 'Beş dakikayı kim bekleyebilir? Seçtiğin kişi kampanyanın yüzü olabilir.',
      choices: [
        { t: 'Kaykaylı kıza çay ver.', to: 'v1z', set: 'roportaj_kaykay', adim: 'i6_bardak.cekim' },
        { t: 'Tavlacı amcayı masaya çağır.', to: 'v1z', set: 'roportaj_tavla', guven: { kaan: +1 }, adim: 'i6_bardak.cekim' },
        { t: 'Küs çifti aynı masaya oturt.', to: 'v1z', set: 'roportaj_cift', adim: 'i6_bardak.cekim' }] },

    // Ek sahne (komplikasyon, komik): Kadıköy zabıtası. Karşılığı v1b'de, çekimin ortasında.
    v1z: { set: 'sokak', on: ['kaan', 'defne'], soru: 'Zabıtaya ne diyeceksin?', lines: [
      [N, 'Tam ilk çayı doldururken masanın önünde lacivert üniformalı bir zabıta beliriyor, elinde tutanak defteri.'],
      [N, '“Çarşıda masa açmak izne tabi” diyor. “Belgeniz?” Kaan’ın yüzü düşüyor; izin kâğıdı ofiste, Selma Hanım’ın masasında kalmış.'],
      ['defne', 'Ben her şeyin fotoğrafını çekerim ama bunu çekmedim. İlk kez.'],
      [N, 'Zabıta kalemin ucunu yalıyor. Arkada kaykaylı kız, tavlacı amca ve küs çift olacakları seyrediyor; küs çift ilk kez aynı yöne bakıyor.']],
      ipucu: 'Bir belge mi, bir bardak çay mı? Kadıköy’de ikisi de işe yarar, ama aynı şekilde değil.',
      choices: [
        { t: 'Selma Hanım’ı ara: “İzin kâğıdının fotoğrafını atar mısınız?”', to: 'v1b', set: 'g6_zabita_selma' },
        { t: 'Bir bardak çay uzat: “Beş dakika oturun. Sonra yazarsınız.”', to: 'v1b', set: 'g6_zabita_cay' }] },

    v1b: { set: 'sokak', on: ['kaan', 'arda'], lines: [
      [N, 'Önce zabıta oturuyor. Telefonunu ters çeviriyor, tutanak defterini kapatıyor. Beşinci dakikada kalkıyor: “Yazmıyorum” diyor. “Ama yarın yoksunuz.” Arda onu da çiziyor.', 'g6_zabita_cay'],
      [N, 'Selma Hanım’ın fotoğrafı iki dakikada geliyor, altında bir not: “Bir dahaki sefere çantana koy. Ben her kâğıdı saklarım.” Zabıta okuyup gidiyor.', 'g6_zabita_selma'],
      [N, 'Kızın adı Ece. Telefonunu ters çevirmek ona zor geliyor; üçüncü dakikada kaykayını sallamaya başlıyor. Beşinci dakikada telefonu çevirip annesini arıyor.', 'roportaj_kaykay'],
      [N, '“Anne” diyor, “ne yapıyorsun? Hiç. Öyle aradım.” Kaan kameranın arkasında sessizce başını sallıyor.', 'roportaj_kaykay'],
      [N, 'Adamın adı Kemal Amca, yetmiş beş yaşında. Tavlasını masaya koyup açmıyor. “Ömrüm beklemekle geçti” diyor. “Hanım çayı böyle demlerdi.”', 'roportaj_tavla'],
      [N, 'Beşinci dakikada Kemal Amca bardağı kaldırıp güneşe tutuyor. Kaan kameraya “Kesme” diye işaret ediyor; kayıt devam ediyor.', 'roportaj_tavla'],
      [N, 'Çift karşılıklı oturuyor, birbirine bakmıyor. İkinci dakikada kadın adamın bardağına şeker atıyor. Dördüncü dakikada adam gülüyor.', 'roportaj_cift'],
      [N, 'Beşinci dakikada kalkıp el ele gidiyorlar. Çaylarını bitirmeden. Kaan gülüyor; bütün gün ilk kez.', 'roportaj_cift'],
      [N, 'Masanın başındaki balıkçı uyuyakalmış. Kum saati bitiyor; kimse onu uyandırmıyor.'],
      [N, 'Öğle sıcağında masanın önünde lacivert ceketli bir kadın duruyor. Feride Hanım. Haber vermeden gelmiş.']],
      next: 'v1c' },

    v1c: { set: 'sokak', on: ['feride', 'kaan'], lines: [
      ['feride', 'Bardaklarım nasıl? Dayanabildiler mi Kadıköy’e?'],
      [N, 'Feride Hanım kutuyu açıp bardakları tek tek sayıyor. On iki. Sonra bir tanesini alıp kendine çay dolduruyor ve taburelerden birine oturuyor.'],
      [N, 'Beş dakika. Telefonunu ters çeviriyor. Kaan kamerayı ona çeviriyor, Feride Hanım el sallayıp vazgeçiriyor.'],
      ['feride', 'Dedem de böyle otururdu. Çarşının ortasında, kimseyi umursamadan.'],
      [N, 'Beşinci dakikada bardağı bırakıp sana dönüyor, sesini alçaltıyor.'],
      ['feride', 'Parlak dün beni aradı. Final için yeniden sunum yapmak istiyorlar. Sizden önce. Ne dersiniz?']],
      ipucu: 'Feride Hanım bir şey soruyor ama asıl cevabı yüzünde arıyor.',
      choices: [
        { t: '“Önce onları dinleyin. Sonra bizi. Fark ortaya çıkar.”', to: 'v1d', set: 'feride_once', guven: { kaan: +1 } },
        { t: '“Bize de bir şans verin. Aynı gün, aynı masa.”', to: 'v1d', set: 'feride_ayni' },
        { t: '“Sizin bardaklarınız bizde. Onlar bize güvendiğinizi biliyor mu?”', to: 'v1d', set: 'feride_bardak' }] },

    v1d: { set: 'sokak', on: ['feride'], lines: [
      ['feride', 'Cesur. Ama doğru. Dinlerim, sonra sizi dinlerim.', 'feride_once'],
      ['feride', 'Aynı masa. Bunu sevdim. İki ajansı yan yana görmek istiyorum zaten.', 'feride_ayni'],
      [N, 'Feride Hanım gülüyor, ilk kez kahkahayla. “Bilmiyorlar” diyor. “Bilmesinler de.”', 'feride_bardak'],
      [N, 'Feride Hanım kalkarken kum saatini çeviriyor. “Bitince haber verin” diyor ve kalabalığa karışıyor.'],
      [N, 'Mola veriyorsunuz. Arda defterini kapatıp seni sahildeki banka çağırıyor; yüzü bembeyaz.']],
      route: [['k4_arda_ac', 'v2a'], ['arda>=3', 'v2b'], ['', 'v2n']] },

    v2a: { set: 'sokak', on: ['arda'], lines: [
      [N, 'Arda telefonunu uzatıyor. Parlak’ın kilitli klasörü açık: Kaynak_K.'],
      ['arda', 'Şifre bir tarihti. On dokuz eylül iki bin on beş. Tolga’nın plaketinin tarihi. Kim koyduysa onu biliyor.'],
      [N, 'Klasörde otuz iki fotoğraf var. Bir masaya yayılmış sayfalar, gece ışığında, telefonla çekilmiş. Arda on sekizinci fotoğrafı büyütüyor.'],
      [N, 'Sayfaların köşesinde beyaz bir kupa görünüyor. Üstünde kırmızı harflerin bir kısmı: “...EN İYİ ABİSİ.” Kulpunun dibinde yapıştırıcı izi.'],
      [N, 'Masanın öbür ucunda Tolga, aynı kupadan çay içiyor.'],
      ['arda', 'Klasöre kimin girdiği kayda düşüyor. Benim adım orada artık. Bunu biliyorsun, değil mi?']],
      ipucu: 'Bu fotoğraf bir isim gösteriyor. Onu kime götürdüğün, o kişinin ne yapacağını da belirler.',
      choices: [
        { t: 'Fotoğrafı Kaan’a gönder.', to: 'v2c', set: 'k6_kupa_kaan', delil: 'kupa', adim: 'i6_bardak.arda', guven: { kaan: +1 },
          buyuk: 'Kupa fotoğrafını Kaan’a gönderdin. Kaan bu gece bir şey yapacak.' },
        { t: 'Tolga’ya git. Fotoğrafı yalnızca ona göster.', to: 'v2c', set: 'k6_kupa_tolga', delil: 'kupa', adim: 'i6_bardak.arda',
          buyuk: 'Fotoğrafı Tolga’ya gösterdin. Artık bildiğini biliyor.' },
        { t: 'Kimseye gösterme. Fotoğraf sende dursun.', to: 'v2c', set: 'k6_kupa_sakla', delil: 'kupa', adim: 'i6_bardak.arda',
          buyuk: 'Kupa fotoğrafını sakladın. Doğru günü bekliyorsun.' }] },

    v2b: { set: 'sokak', on: ['arda'], lines: [
      ['arda', 'Bana dokunma dedin. Dinlemedim. Senin için değil, kendim için. Fotoğrafların bana nereden geldiğini bilmek istedim.'],
      [N, 'Arda telefonunu uzatıyor. Parlak’ın kilitli klasörü açık: Kaynak_K. Şifre, Tolga’nın plaketindeki tarihmiş: on dokuz eylül iki bin on beş.'],
      [N, 'On sekizinci fotoğrafta sayfaların köşesinde beyaz bir kupa var. Kırmızı harflerin bir kısmı okunuyor: “...EN İYİ ABİSİ.” Kulpunun dibinde yapıştırıcı izi.'],
      [N, 'Masanın öbür ucunda Tolga, aynı kupadan çay içiyor.'],
      ['arda', 'Girdiğim kayda düştü. Ama sana söz verdiğim için değil, söz vermediğim için girdim. Sen bir şey borçlu değilsin.']],
      ipucu: 'Bu fotoğraf bir isim gösteriyor. Onu kime götürdüğün, o kişinin ne yapacağını da belirler.',
      choices: [
        { t: 'Fotoğrafı Kaan’a gönder.', to: 'v2c', set: 'k6_kupa_kaan', delil: 'kupa', adim: 'i6_bardak.arda', guven: { kaan: +1 },
          buyuk: 'Kupa fotoğrafını Kaan’a gönderdin. Kaan bu gece bir şey yapacak.' },
        { t: 'Tolga’ya git. Fotoğrafı yalnızca ona göster.', to: 'v2c', set: 'k6_kupa_tolga', delil: 'kupa', adim: 'i6_bardak.arda',
          buyuk: 'Fotoğrafı Tolga’ya gösterdin. Artık bildiğini biliyor.' },
        { t: 'Kimseye gösterme. Fotoğraf sende dursun.', to: 'v2c', set: 'k6_kupa_sakla', delil: 'kupa', adim: 'i6_bardak.arda',
          buyuk: 'Kupa fotoğrafını sakladın. Doğru günü bekliyorsun.' }] },

    v2n: { set: 'sokak', on: ['arda'], lines: [
      ['arda', 'Klasöre girmedim. Söz verdim. Ama bugün Parlak’tan bir mesaj geldi: Yalınkat’ın final sunumu için benden yeniden storyboard istiyorlar.'],
      ['arda', 'Sizin çekiminizi çiziyorum, onlar da sizin çekiminizi istiyor. Ben ortada kaldım.'],
      [N, 'Arda defterini açıyor. Bugünkü çizimler orada: Ece, Kemal Amca, küs çift, uyuyan balıkçı. Bir de sen, masanın arkasında, bardağı tutarken.']],
      ipucu: 'Arda iki ajansın arasında kaldı. Ona ne dediğin, yarın hangi masada çizeceğini belirler.',
      choices: [
        { t: '“Parlak’a hayır de. Sana iş ben bulurum.”', to: 'v2c', set: 'arda_hayir', guven: { arda: +1 }, adim: 'i6_bardak.arda' },
        { t: '“Kabul et. Bize onların ne istediğini söylersin.”', to: 'v2c', set: 'arda_casus', guven: { arda: -1 }, adim: 'i6_bardak.arda' },
        { t: '“Sen karar ver Arda.”', to: 'v2c', set: 'arda_sen', adim: 'i6_bardak.arda' }] },

    v2c: { set: 'sokak', on: ['arda', 'tolga'], lines: [
      [N, 'Fotoğrafı Kaan’a gönderiyorsun. Mesajın altında iki mavi tik beliriyor. Kaan masanın öbür ucunda telefonuna bakıyor, sonra Tolga’ya. Yüzünde hiçbir şey yok.', 'k6_kupa_kaan'],
      [N, 'Tolga’yı sahilin ucuna, iskele babalarının yanına çağırıyorsun. Fotoğrafı gösteriyorsun. Tolga uzun uzun bakıyor.', 'k6_kupa_tolga'],
      ['tolga', 'Bu kupa bende on yıldır var çırak. Her akşam eve götürürüm. Evimde çay içmek yasak mı?', 'k6_kupa_tolga'],
      [N, 'Tolga telefonu sana geri veriyor. Elleri titremiyor ama kupasını bir daha masaya getirmiyor; çantasına koyuyor.', 'k6_kupa_tolga'],
      [N, 'Telefonu cebine koyuyorsun. Masanın başında Tolga gülüyor, Kemal Amca’yla tavla oynuyor. Kupası yanında.', 'k6_kupa_sakla'],
      [N, 'Arda bir süre sana bakıyor. “Peki” diyor. “Çizime devam.”', 'arda_hayir'],
      [N, 'Arda bir şey demiyor. Defterini kapatıyor, kalemini kulağının arkasına sıkıştırıyor.', 'arda_casus'],
      [N, 'Arda başını sallıyor. “Sen hep böyle dersin” diyor. “Sen karar ver Arda. Ben de hep yanlış veririm.”', 'arda_sen'],
      [N, 'Gün batarken masayı topluyorsunuz. Kemal Amca tavlasını kapatıp yanına geliyor.']],
      next: 'v2k' },

    // Ek sahne (yan karakter): Kemal Amca'nın torunu. Karşılığı v3c'de, pazar akşamı.
    v2k: { set: 'sokak', on: ['kaan'], soru: 'Kemal Amca’ya ne diyeceksin?', lines: [
      [N, 'Kemal Amca cebinden kapaklı, eski bir telefon çıkarıyor. “Torunum Almanya’da” diyor. “Bugünkü videoyu ona gösterebilir miyim? Beni hiç gülerken görmedi.”'],
      [N, 'Kaan sana bakıyor. Çekim Yalınkat’ın; görüntüler müşteri onaylamadan kimseye gidemez. Sözleşmede yazıyor, Kaan bunu sabah üç kez söyledi. Ama şimdi bir şey demiyor; kararı sana bırakıyor.'],
      [N, 'Kemal Amca telefonunu iki eliyle tutuyor. Numarayı bir sigara paketinin arkasına, büyük harflerle yazmış bile; yanına da “ALMANYA” diye not düşmüş.']],
      ipucu: 'Bir sözleşme ve bir dede. Kural mı, gönül mü?',
      choices: [
        { t: 'Kâğıdı al: “Bu akşam torununuza en güzel parçasını atarım amca.”', to: 'v2d', set: 'g6_kemal_video' },
        { t: '“Önce Feride Hanım’dan izin alayım amca. Söz, unutmam.”', to: 'v2d', set: 'g6_kemal_izin' }] },

    v2d: { set: 'sokak', on: ['tolga', 'defne'], lines: [
      [N, 'Kemal Amca Tolga’yla üç el tavla oynamış, üçünü de kazanmış. Tolga zarları ona geri verirken gülüyor ama gözleri yorgun.'],
      [N, 'Kemal Amca sana dönüyor. “Bu adam zar atarken hep bir yere bakıyor” diyor. “Telefonuna. Bekleyen adam zara bakar, bu adam bakmıyor.”'],
      [N, 'Defne kutuyu bantlıyor. Kemal Amca’nın sözünü duymuş; sana bakıp kaşlarını kaldırıyor.'],
      ['defne', 'Bardakları kim taşıyacak? Ben dönüşte eczaneye uğrayacağım, babamın ilaçları gelmiş.'],
      ['tolga', 'Ben taşırım. Kupamla birlikte, hepsi bende güvende.']],
      ipucu: 'Feride Hanım’ın bardakları ödünç. Kime emanet ettiğin, küçük bir güven sınavı.',
      choices: [
        { t: '“Ben taşırım. Bana emanet edildi.”', to: 'v2e', set: 'kutu_ben' },
        { t: '“Sen taşı abi.” Kutuyu Tolga’ya ver.', to: 'v2e', set: 'kutu_tolga' },
        { t: '“Kaan’a verelim. Ofise o götürsün.”', to: 'v2e', set: 'kutu_kaan', guven: { kaan: +1 } }] },

    v2e: { set: 'sokak', on: ['tolga', 'defne'], lines: [
      [N, 'Kutuyu kucağına alıyorsun. Ağır değil ama dikkatli taşımak gerekiyor. Tolga omuz silkiyor.', 'kutu_ben'],
      [N, 'Tolga kutuyu alıyor, kupasını üstüne koyuyor. Vapura binerken kutuyu kendi yanına, sıranın altına bırakıyor. Gözün bütün yol kutuda.', 'kutu_tolga'],
      [N, 'Kaan kutuyu alırken “Feride Hanım’ın dedesine söz verdik” diyor, sanki adamı tanıyormuş gibi.', 'kutu_kaan'],
      [N, 'Dönüş vapurunda herkes yorgun. Defne Kadıköy’de inip Moda’ya yürüyor; el sallamadan, ama dönüp bir kez bakıyor.']],
      next: 'v3' },

    v3: { set: 'vapur_guverte', mood: 'safak', on: ['kaan'], lines: [
      [N, 'Dönüş vapurunun güvertesinde Kaan korkuluğa yaslanmış. Kadıköy arkada kalıyor, Haydarpaşa’nın üstünde gökyüzü pembeleşiyor.'],
      ['kaan', 'Bugün iyiydi. Bir şey çektik. Gerçek bir şey.'],
      ['kaan', 'Geçen pazar menemene gittim. Annemin. Babam tabağımı doldurdu, bir şey demedi. Bu bizim evde konuşmak demek.', 'kaan_tava'],
      [N, 'Kaan’ın eli korkuluğun üstünde, seninkinden bir karış uzakta. Vapur çalkalanıyor.']],
      sure: 8,
      ipucu: 'Bir karış. Ne yaptığın, yarın sabah Kaan’ın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini biraz yaklaştır.', to: 'v3b', set: 'korkuluk_el', guven: { kaan: +1 } },
        { t: '“Kamera açık değil, rahat olabilirsin.”', to: 'v3b', set: 'korkuluk_saka' },
        { t: 'Bir şey yapamıyorsun.', to: 'v3b', set: 'korkuluk_geri', varsayilan: true }] },

    v3b: { set: 'vapur_guverte', mood: 'safak', on: ['kaan'], lines: [
      [N, 'Elin korkulukta biraz kayıyor. Kaan’ın başparmağı bir kez kıpırdıyor, seninkine değiyor. İkiniz de elinizi çekmiyorsunuz; ikiniz de bakmıyorsunuz.', 'korkuluk_el'],
      [N, 'Kaan gülüyor. “Kamera hep açık” diyor. “Bu ofiste kavanoz bile kayıt alıyor.”', 'korkuluk_saka'],
      [N, 'Vapur yanaşıyor. Kaan korkuluktan elini çekip kutuyu kucağına alıyor. “Bardakları ben götürürüm” diyor.', 'korkuluk_geri'],
      [N, 'Karaköy’de inerken Kaan sana dönüyor. “Pazartesi erken gel” diyor. Sebebini söylemiyor.']],
      next: 'v3c' },

    v3c: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Pazar akşamı. Annen balkonda çamaşır asıyor, sen yardım ediyorsun. Telefonun çalıyor: Nurten Abla.'],
      [N, 'Sesi bu sefer titremiyor. Anahtarı bulmuş; yeleğinin öbür cebindeymiş. Ama dosya hâlâ yok. “Anahtar buradaysa dosya nasıl gitti evladım?” diye soruyor.'],
      [N, 'Annen mandalları elinde tutarak seni dinliyor. Kim olduğunu sormuyor, ama yüzünden kimin aradığını anladığı belli.'],
      [N, 'Telefonda bir de Almanya’dan mesaj var: “Dedemin videosu için teşekkürler. Onu hiç böyle gülerken görmemiştim.” Altında bir kalp.', 'g6_kemal_video'],
      [N, 'Telefonda Feride Hanım’dan bir mesaj var: “Kemal Bey’e videosunu verin. Dedem de isterdi.” Kemal Amca’nın numarası cebinde.', 'g6_kemal_izin']],
      ipucu: 'Nurten Abla bir soru soruyor. Cevabın onu korkutabilir de sakinleştirebilir de.',
      choices: [
        { t: '“Biri çekmeceyi açıp anahtarı geri koymuş Nurten Abla.”', to: 'v3d', set: 'nurten_gercek' },
        { t: '“Belki yanlış yere koymuşsundur. Yarın birlikte bakarız.”', to: 'v3d', set: 'nurten_teselli6', guven: { anne: +1 } },
        { t: '“Kimseye söyleme. Yarın Selma Hanım’la konuşuruz.”', to: 'v3d', set: 'nurten_yarin' }] },

    v3d: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Telefonun öbür ucunda uzun bir sessizlik oluyor. “O zaman biri ofiste” diyor Nurten Abla. “Bizden biri.”', 'nurten_gercek'],
      [N, 'Nurten Abla derin bir nefes alıyor. “Sağ ol evladım” diyor. “Örgüme döneyim, el oyalanınca akıl da oyalanıyor.”', 'nurten_teselli6'],
      [N, 'Nurten Abla “Tamam” diyor. “Ama sen de yanımda ol.” Telefonu kapatıyor.', 'nurten_yarin'],
      [N, 'Mandalları bitince annen senin cebinden düşen kâğıdı açıyor: Arda’nın çizimi. Bir süre bakıyor. “Bu çocuk seni iyi çizmiş” diyor. “Hâlâ.”', 'g6_arda_cizim'],
      [N, 'Annen son mandalı takıp sana dönüyor. “Bu kadın seni seviyor” diyor. “İşyerinde seni seven biri olsun. Yeter.”']],
      next: 'v4a' },

    // Ek sahne (küçük gizem, komik): yıllardır bozuk asansör çalışıyor; içinde Tolga. Karşılığı v4b'de.
    v4a: { set: 'ofis', on: ['tolga'], soru: 'Tolga’nın telefonu çalınca ne yapacaksın?', lines: [
      [N, 'Pazartesi, sekiz buçuk. Kaan erken gel demişti. Rıhtım Han’ın asansörünün kapısında yıllardır asılı duran “Bakımda” kâğıdı yok. Kapı açık.'],
      [N, 'İçeride Tolga, elinde simit poşeti. “Bin çırak” diyor. “Tarihî gün.” Kapı kapanıyor, kabin inleyerek kalkıyor. Üçüncü katla dördüncünün arasında sarsılıp duruyor. Işık bir kere göz kırpıyor.'],
      ['tolga', 'İşte bu yüzden on dört yıldır merdivenden çıkıyorum. Bir kere güvendim. Seksen altı basamak bana hiç ihanet etmedi.'],
      [N, 'Tolga’nın telefonu çalıyor. Ekranda tek bir harf: C. Tolga reddediyor, telefonu ters çevirip cebine koyuyor. Sonra sana simit uzatıyor.']],
      ipucu: 'Dar bir kabin, bir simit ve tek harfli bir arayan. Sorarsan Tolga cevap verir; ama nasıl bir cevap?',
      choices: [
        { t: '“Kim o C., abi?”', to: 'v4a2', set: 'g6_asansor_sor' },
        { t: 'Simidi al, görmemiş gibi yap: “Alarm düğmesi çalışıyor mu bari?”', to: 'v4a2', set: 'g6_asansor_gorme' }] },

    v4a2: { set: 'ofis', on: ['tolga', 'kaan'], lines: [
      ['tolga', 'C. mi? Eski bir müşteri. Matbaacı. On yıllık borcunu hâlâ benden istiyor. Sabah sabah açarsam bütün günüm gider.', 'g6_asansor_sor'],
      [N, 'Tolga cevap verirken simit poşetini bir elinden öbürüne alıyor. Sana bakmıyor, kapının aralığına bakıyor.', 'g6_asansor_sor'],
      [N, 'Tolga alarm düğmesine basıyor. Düğme içeri gömülüyor, bir daha çıkmıyor. İkiniz de gülmeye başlıyorsunuz.', 'g6_asansor_gorme'],
      [N, 'Asansör kendi kendine sarsılıp dördüncü kata çıkıyor. Kapı açılınca Kaan karşınızda; elinde iki bardak çay, kaşları havada.'],
      ['kaan', 'Erken gel dedim, asansöre bin demedim. Yedi yıldır bozuk olan bir şeye ilk gün güvenilmez.']],
      next: 'v4' },

    v4: { set: 'ofis', on: ['selma', 'nurten', 'defne'], lines: [
      [N, 'Pazartesi sabahı, saat dokuz. Ofiste kimse oturmuyor. Selma Hanım Defne’nin masasının başında, elinde mavi bir dosya.'],
      [N, 'Nurten Abla’nın kayıp puantaj dosyası. Defne’nin alt çekmecesinden çıkmış. Nurten Abla sabah kendi çekmecesinde ararken Defne’nin çekmecesi aralıkmış.'],
      ['defne', 'Ben koymadım. O çekmece kilitli değil, herkes açabilir.'],
      ['selma', 'Biliyorum. Ama kuzenin Parlak’ta, dosya senin çekmecende. Feride Hanım bunu duyarsa ikinci soruyu sormaz.'],
      [N, 'Selma Hanım’da dosyanın kopyası zaten var. Asıl soru, aslını kimin buraya koyduğu.', 'k5_nurten_selma'],
      [N, 'Defne sana bakıyor; Demlik’te onu herkesin önünde savunan kişiye bakar gibi.', 'k3_defne_savun'],
      [N, 'Defne sana bakmıyor. Demlik’teki soruyu unutmadı.', 'k3_defne_sor'],
      ['selma', 'Defne, bir hafta evde kal. Bu işi çözene kadar.']],
      ipucu: 'Bir haftalık bir uzaklaştırma, üç aylık bir denemede çok şey demek. Onu ancak birinin sözü durdurabilir.',
      choices: [
        { t: '“Selma Hanım, Defne’nin yerine ben kefilim. Gönderecekseniz beni gönderin.”', to: 'v4b', set: 'k6_defne_kefil', guven: { defne: +2 }, adim: 'i6_bardak.defne',
          buyuk: 'Defne için kendi yerini ortaya koydun. Defne bunu ödemenin yolunu bulacak.' },
        { t: 'Bir şey deme.', to: 'v4b', set: 'k6_defne_sus', guven: { defne: -1 },
          buyuk: 'Defne evine gönderildi. O hafta kadro için önünde kimse yok.' }] },

    v4b: { set: 'ofis', on: ['selma', 'defne', 'nurten'], lines: [
      [N, 'Selma Hanım sana uzun uzun bakıyor. Sonra mavi dosyayı Nurten Abla’ya veriyor.', 'k6_defne_kefil'],
      ['selma', 'Peki. Defne kalıyor. Ama bu dosya bir daha bir çekmeceden çıkarsa ikinizin de çekmecesi boşalır.', 'k6_defne_kefil'],
      [N, 'Defne masasına oturuyor. Bir yapışkan not alıp üstüne bir şey yazıyor ve senin klavyenin üstüne yapıştırıyor: “Borç.”', 'k6_defne_kefil'],
      [N, 'Defne çantasını topluyor. Termosunu, notlarını, kalemlerini. Kapıda bir an duruyor ama dönmüyor.', 'k6_defne_sus'],
      [N, 'Nurten Abla dosyayı göğsüne bastırıyor. Gözlerinin altı mor.', 'k6_defne_sus'],
      [N, 'Tolga masasında, kulaklıkları takılı, bir şey yazıyor. Bütün sabah başını kaldırmıyor.'],
      [N, 'Asansörde C.’nin eski bir müşteri olduğunu söylemişti. Şimdi telefonu masada ters duruyor ve bütün sabah bir kez bile çevirmiyor.', 'g6_asansor_sor'],
      [N, 'Tolga’nın telefonu masada iki kez yanıp sönüyor. Ekranda yine tek harf: C. Tolga ikisinde de açmıyor.', 'g6_asansor_gorme'],
      [N, 'Selma Hanım geçerken panoda Arda’nın çizimini görüyor: bardak kutusu, kaşları çatık bir stajyer, köşede bir tilki. Gözlüğünü indirip bakıyor. “Bu çocuğun adını not edin” diyor.', 'g6_arda_pano'],
      [N, 'Öğleden sonra Kaan’dan bir mesaj geliyor.']],
      next: 'v5' },

    v5: { set: 'ofis', mood: 'gece', son: true, on: ['kaan'], lines: [
      [N, 'Kaan’ın mesajı kısa: “Bu gece Mezarlık’ı açacağım. On yıllık kâğıt var. Gelir misin?”'],
      [N, 'Bir mesaj daha geliyor: “Fotoğrafı gördüm. Yarın sabah Tolga’nın masasına ben bakacağım.”', 'k6_kupa_kaan'],
      [N, 'Telefonun bir kez daha titriyor. Tolga: “Konuşalım çırak. Yarın. Sana bir teklifim var.”', 'k6_kupa_tolga'],
      [N, 'Saat dokuz. Ofis karanlık. Kaan masasının başında, alt çekmeceye eğilmiş; kilidi açıyor.']],
      gelecek: 'Gelecek bölümde: Mezarlık’ın dibinden on yıllık bir sızıntı çıkıyor. Selma Hanım bir karar veriyor ve Tolga sana bir kapı açıyor: Levent’te, iki kat maaşla.' }
  }
};
