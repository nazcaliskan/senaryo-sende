import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 2: "Savcı Bey Hatta"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ev (dairen, Sabahat Teyze’nin salonu), sokak (Yeldeğirmeni), apartman (Huzur Apartmanı merdiveni), vapur_guverte,
//   resmi_daire (Vatan, Dolandırıcılık Büro), kafe (çiğ köfteci), ofis (12. kat).
// KARAKTERLER: kuzey, fusun, sabahat, rustem, duru, serkan.
// Okunan önceki bayraklar: kapi_iceri / kapi_esik / kapi_duru, k1_tel_oyna / k1_tel_gercek / k1_tel_155, k1_cagri_uzun, serkan_evet / serkan_soru.
// Büyük kararlar: k2_teyze_teselli / k2_teyze_dogru / k2_teyze_soru (b3), k2_yem_sen / k2_yem_kuzey / k2_yem_yok (b7b).
// Küçük bayraklar: fusun_tatli / fusun_kacamak / fusun_dogru, savci_not / savci_sabahat / savci_sen, vapur_simit / vapur_sus / vapur_sor,
//   g2_rustem_ikna / g2_rustem_bos, g2_duru_*, muzik_serkan / muzik_sakla.
// Delil: script (savci_not).

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'c2_savci', ad: 'Savcı Bey kim?', alt: 'Bir teyze, bir kese ve kibar bir ses. Bir de polis.',
      adimlar: [{ id: 'fusun', ad: 'Füsun Hanım’ı geç' }, { id: 'not', ad: 'Savcı Bey’in sözlerini yaz' }, { id: 'rustem', ad: 'Başkomiser’i ikna et' }], gerek: 2,
      odul: { guven: { rustem: +1 }, not: 'Başkomiser sana daha çok güveniyor · sezon ipucu: Savcı Bey bir çağrı merkezi gibi konuşuyor.' } }],
  onceki: [
    ['Metrobüste çantan Kuzey’inkiyle karıştı. İçinden bir altın günü kasası ve “SAVCI BEY ARARSA AÇ” yazılı bir telefon çıktı.'],
    ['Savcı Bey’in telefonunu bir teyzenin sesiyle açtın.', 'k1_tel_oyna'],
    ['Savcı Bey’e çantanın karıştığını söyledin.', 'k1_tel_gercek'],
    ['Savcı Bey’in telefonunu açmadın, polisi aradın.', 'k1_tel_155'],
    ['Bekleme müziği Kargoyol’un müziğiydi. Aynı hıçkırık.', '!k1_tel_155'],
    ['Gece yarısı Kuzey kapına geldi.']],
  nodes: {
    g2soguk: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Bir telefon hoparlörde. Bir bekleme müziği çalıyor: dört nota, sonra yine aynı dört nota.'],
      [N, 'On dördüncü saniyede küçük bir cızırtı, bir hıçkırık gibi. Sonra müzik kaldığı yerden devam ediyor.'],
      [N, 'Bu müziği yüz yirmi kişi her gün sekiz saat dinliyor. Birisi onu bir dolandırıcılık hattına da koymuş.']],
      next: 'b0' },

    b0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 2 · Savcı Bey Hatta', on: ['kuzey?kapi_iceri', 'duru?kapi_duru'], lines: [
      [N, 'Sabah altı buçuk. Uyumadın; ya da uyudun ama rüyanda da bir telefon çaldı. Tuşlu telefon mutfak masasında, ekranı aşağıda.'],
      [N, 'Kuzey dün gece keseyi sende bırakıp babaannesine koşmuştu: “Bu gece en güvenli yer burası.” Sabah altıda kapında, iki simitle; içeri girer girmez keseye bakıp rahatlıyor.', 'kapi_iceri'],
      [N, 'Kuzey dün gece keseyle gitmişti ama tuşlu telefonu sana bırakmıştı, babaannesi bir daha açmasın diye. Sabah altıda kapında, iki simitle: “Birlikte gidelim.”', 'kapi_esik'],
      [N, 'Duru gece birde gelmiş, koltukta uyuyakalmış. Kuzey sabah altıda iki simitle kapıda; Duru ona gözlerini kısarak bakıyor.', 'kapi_duru'],
      [N, 'Tuşlu telefon gece iki kez çalmış. Sabah bir mesaj: “Sabahat Hanım, sesiniz dün çok yorgundu. Bugün dinlenin. Saat sekizde arayacağım.”', 'k1_tel_oyna'],
      [N, 'Tuşlu telefonda bir mesaj: “Çantayı sahibine iade edin. Bu bir resmî soruşturmadır. Görüşmemiz kayıt altındadır.”', 'k1_tel_gercek'],
      [N, '155’ten bir mesaj: “Başvurunuz Dolandırıcılık Büro’ya iletildi. Bugün saat on birde Vatan’a gidiniz.”', 'k1_tel_155'],
      [N, 'Huzur Apartmanı Yeldeğirmeni’nde, buraya yirmi dakika. Sabahat Teyze kesesini bekliyor.']],
      next: 'b1' },

    b1: { set: 'sokak', mood: 'safak', on: ['kuzey'], lines: [
      [N, 'Yeldeğirmeni’nde sabahın ilk güneşi duvardaki dev balina resminin gözüne vuruyor. Bir fırının önünde kuyruk var; Kuzey keseyi pazar çantasına koymuş, maydanozların altına.'],
      ['kuzey', 'Babaannem kırk yıl bu sokakta gelinlik dikti. Herkes onu tanır. Bu yüzden utanıyor. Kimse bilmesin istiyor.'],
      ['kuzey', 'Bir de Füsun Hanım var, alt kat. Her şeyi bilir, kimseye söylemez. Yani herkese söyler ama sonradan.'],
      [N, 'Kuzey merdivenin önünde duruyor. Gölgesi kapının camına düşmüş; elini kaldırıp gölgenin yerini değiştiriyor, alışkanlık.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Utanacak bir şey yok.', y: 1, cevap: 'Sen ona söyle. Ben söyledim, inanmadı.' }, { t: '(simit al)', y: 0 }, { t: 'Herkes duyar zaten.', y: -1, cevap: 'Duymasın. Lütfen.' }] }],
      next: 'b2' },

    b2: { set: 'apartman', on: ['fusun', 'kuzey'], lines: [
      [N, 'Huzur Apartmanı 1968 yapımı; mermer merdivenleri aşınmış, sahanlıklarda sardunya kokusu var. İkinci katta bir kapı aralık.'],
      [N, 'Kapının ardında yetmişlerinde, sıkı topuzlu, kırmızı rujlu bir kadın var. Elinde bir sulama kabı, arkasında yirmiyi aşkın saksı menekşe.'],
      ['fusun', 'Kuzey, bu saatte kim bu? Sabahat’e mi gidiyor? Sabahat bu sabah kimseye açmaz, ben bilirim. Siz kimsiniz evladım?'],
      [N, 'Füsun Hanım’ın gözleri pazar çantasında, maydanozların arasından çıkan bordo kumaşta.']],
      ipucu: 'Füsun Hanım her şeyi duyar. Ona ne söylediğini o da başkalarına söyler; bazen yalnızca kendine.',
      choices: [
        { t: '“Sabahat Teyze’nin dikiş müşterisiyim. Bir elbise.” Gülümse.', to: 'b2b', set: 'fusun_tatli', adim: 'c2_savci.fusun', guven: { sabahat: +1 } },
        { t: '“Bir kargo meselesi Füsun Hanım. Ben kargodanım.”', to: 'b2b', set: 'fusun_kacamak', adim: 'c2_savci.fusun' },
        { t: '“Sabahat Teyze’yi biri dolandırmaya çalışıyor. Yardıma geldim.”', to: 'b2b', set: 'fusun_dogru', adim: 'c2_savci.fusun', guven: { kuzey: -1 } }] },

    b2b: { set: 'apartman', on: ['fusun', 'kuzey'], lines: [
      ['fusun', 'Elbise mi? Sabahat beş yıldır dikiş dikmiyor, gözleri. Ama sen tatlı birisin. Bir gün bana da bir elbise diktir. Bel seksen iki.', 'fusun_tatli'],
      ['fusun', 'Kargo mu? Kargocular yalan söyler. Hep yarın derler.', 'fusun_kacamak'],
      [N, 'Füsun Hanım bir an donup kalıyor. Sulama kabındaki su menekşelere değil, paspasa akıyor.', 'fusun_dogru'],
      ['fusun', 'Dolandırmak mı? Sabahat’i mi? Kim? Telefonla mı?', 'fusun_dogru'],
      [N, 'Füsun Hanım bir şey daha söyleyecek gibi oluyor. Dudağı titriyor, sonra kapıyı yarıya kadar kapatıyor.'],
      ['fusun', 'Kargocu demişken. Bir kargocu bir kere bana da… Yok. Bir şey yok. Hadi çıkın, Sabahat bekliyor.']],
      next: 'b3' },

    b3: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Üçüncü kat. Sabahat Teyze küçük, ince ve dimdik; bembeyaz saçları sıkı bir topuz, üstünde mor bir hırka. Salonun ortasında örtülü bir dikiş makinesi duruyor.'],
      [N, 'Duvarda çerçeve çerçeve gelinler var. Hepsi onun diktiği gelinlikleri giymiş. Sabahat Teyze seni görünce kapıda kalakalıyor, sonra gözü keseye kayıyor.'],
      ['sabahat', 'Çantayı bulan siz misiniz? Kırk yıl kimseye borçlanmadım. Şimdi bir yabancıya borçlandım. Bir de bir savcıya, sözde.'],
      ['sabahat', 'Dört yüz on iki gelinlik diktim. Biri yarım kaldı, kızımınki. Hiçbir müşterim beni kandıramadı. Bir telefon kandırdı.'],
      [N, 'Elleri titriyor. Kuzey babaannesinin omzuna dokunuyor; Sabahat Teyze onun elini nazikçe itiyor.'],
      [N, 'Sabahat Teyze sana bakıyor. Senin ne diyeceğini bekliyor; yetmiş dört yıllık bir gurur senin cümlende.']],
      ipucu: 'Sabahat Teyze’ye bugün ne söylediğin, onun bu hikâyede saklanacak mı yoksa savaşacak mı olduğunu belirler.',
      choices: [
        { t: '“Siz dolandırılmadınız teyze. Altınlar burada. Dolandırılmak üzereydiniz, o başka.”', to: 'b3b', set: 'k2_teyze_teselli', guven: { sabahat: +2 },
          buyuk: 'Sabahat Teyze’ye “dolandırılmadınız” dedin.' },
        { t: '“Evet teyze, dolandırıldınız. Ama son anda Kuzey yetişti. Bundan sonra biz de varız.”', to: 'b3b', set: 'k2_teyze_dogru', guven: { sabahat: +1, kuzey: +1 },
          buyuk: 'Sabahat Teyze’ye doğruyu, olduğu gibi söyledin.' },
        { t: '“Önce bana anlatın. İlk telefon, ne dedi, nasıl dedi, kelime kelime.”', to: 'b3b', set: 'k2_teyze_soru', guven: { rustem: +1 },
          buyuk: 'Sabahat Teyze’ye Savcı Bey’i kelime kelime anlattırdın.' }] },

    b3b: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze bir şey demiyor. Bir sigara böreğini tabağına koyuyor, sonra bir tane daha. Sonra masaya oturup ilk kez gülümsüyor.', 'k2_teyze_teselli'],
      ['sabahat', 'Üzereydim. Doğru. Üzere olmak başka. Kırk yıl prova yaptım, gelinlik provası. Bu da bir provaydı demek.', 'k2_teyze_teselli'],
      [N, 'Sabahat Teyze bir an kızaracak gibi oluyor, sonra başını kaldırıyor. “Doğru” diyor. “Kandırıldım. Söyleyin bunu. Ben duymak istiyorum.”', 'k2_teyze_dogru'],
      ['sabahat', 'Biz de varız mı dedin? Kırk yıldır “biz” diyen bir altın günüm var. On iki kadın. Onlara da söyleyeceğim. Belki.', 'k2_teyze_dogru'],
      [N, 'Sabahat Teyze gözlerini kapatıp düşünüyor, sonra bir terzi titizliğiyle anlatmaya başlıyor. Sen not alıyorsun.', 'k2_teyze_soru'],
      ['sabahat', 'Önce “Sabahat Hanım, Ankara Emniyet’ten arıyorum” dedi. Sonra “görüşmemiz kayıt altındadır.” Sonra beni beklemeye aldı. Hep beklemeye alır. Bir müzik çalar.', 'k2_teyze_soru'],
      [N, 'Salonun köşesindeki duvar saati sekize beş kala vuruyor. Sabahat Teyze tuşlu telefona bakıyor.']],
      next: 'b3c' },

    b3c: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze keseyi açıp tek tek sayıyor; çeyrekleri onarlı, bilezikleri ayrı. İkinci bileziği ışığa tutup içindeki yazıyı okuyor.'],
      ['sabahat', 'Saadet’in bileziği. Kırkıncı yıl. Bu yaz ona verecektik. Bir harf çizilmiş, bakın; düşmüş bir yere.', 'c1_bilezik_sonra'],
      ['sabahat', 'Metrobüsteki o ses sendin, değil mi? “Torununuz yanımda” dedin. Sesinden tanıdım.', 'c1_sabahat_konus'],
      [N, 'Sonra dikiş kutusunu açıp bir iğneye iplik geçirmeye çalışıyor. İplik ucu üç kez iğnenin deliğini ıskalıyor; Sabahat Teyze dudaklarını sıkıyor.'],
      [N, 'Kuzey arkadan babaannesinin gözlüğünü uzatıyor. Sabahat Teyze gözlüğe bakmıyor bile; iğneyi pencerenin ışığına kaldırıyor.'],
      ['sabahat', 'Kırk yıl gözüm kapalı geçirdim bunu. Şimdi bir iğne bana kafa tutuyor.']],
      ipucu: 'Sabahat Teyze bir iğneyle uğraşıyor ama derdi iğne değil. Ne yaptığın, onun sana ne kadar güveneceğini belirler.',
      choices: [
        { t: 'İğneyi al, ipliği geçir, geri ver. Bir şey söyleme.', to: 'b4', set: 'c2_igne_sen', guven: { sabahat: +1 } },
        { t: '“Kuzey, babaannene iğne takma aleti alalım.”', to: 'b4', set: 'c2_igne_alet', guven: { kuzey: +1 } },
        { t: '“Siz geçirirsiniz teyze. Bekliyoruz.”', to: 'b4', set: 'c2_igne_bekle', guven: { sabahat: +1 } }] },

    b4: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Saat tam sekizde tuşlu telefon çalıyor. Masanın ortasında, zeytin tabağıyla peynir tabağının arasında. Ekranda: Savcı.'],
      ['sabahat', 'Açayım mı? Açmazsam şüphelenir. Açarsam ne diyeyim?'],
      [N, 'Kuzey eliyle “açma” işareti yapıyor. Oysa bu adamın sesini dinlemek, onu yakalamanın ilk adımı olabilir.']],
      ipucu: 'Savcı Bey’in her kelimesi bir ipucu. Ama Sabahat Teyze’nin de bir sesi var.',
      choices: [
        { t: 'Telefonu sessize al, not defterini aç: “Açın teyze. Ben her kelimesini yazarım.”', to: 'b4b', set: 'savci_not', delil: 'script', adim: 'c2_savci.not', guven: { rustem: +1 } },
        { t: 'Fısılda: “Ona kızın. Kırk yılın terzisi gibi.”', to: 'b4b', set: 'savci_sabahat', guven: { sabahat: +2 } },
        { t: 'Telefonu al. Kendi sesinle: “Savcı Bey, sicil numaranız nedir?”', to: 'b4b', set: 'savci_sen', guven: { kuzey: +1 } }] },

    b4b: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze konuşuyor, sen yazıyorsun. Karşılama, kimlik doğrulama, “görüşmemiz kayıt altındadır”, itiraz karşılama. Bir çağrı merkezi metni bu; Kargoyol’un eğitim dosyası gibi.', 'savci_not'],
      [N, 'Savcı Bey her itiraza hazır bir cevap veriyor. Sabahat Teyze “polise giderim” deyince ses bir an bile duraksamıyor: “Polis de bizim ekipte hanımefendi.”', 'savci_not'],
      ['sabahat', 'Bana bak oğlum! Kırk yıl gelinlik diktim, bir kere iğneyi yanlış yere batırmadım. Sen benim altınlarıma iğne batıramazsın!', 'savci_sabahat'],
      [N, 'Hat bir an susuyor. Sonra kibar ses, hiç bozulmadan: “Sabahat Hanım, sakin olun. Sizi beklemeye alıyorum.” Bekleme müziği başlıyor.', 'savci_sabahat'],
      [N, '“Savcı Bey, sicil numaranız nedir?” diyorsun. Hattın öbür ucunda bir nefes duyuluyor, sonra hat kapanıyor. Bir dakika sonra bir mesaj: “Sabahat Hanım, yanınızda kim var?”', 'savci_sen'],
      [N, 'Kuzey ceketini alıyor. “Polise gidiyoruz” diyor. “Şimdi. Altınlarla.” Sabahat Teyze keseyi kucağına alıyor ve bir süre bırakmıyor.'],
      [N, 'Sabahat Teyze kapıda senin geçirdiğin iplikli iğneyi hırkasının yakasına iliştiriyor. “Uğur getirsin” diyor.', 'c2_igne_sen'],
      [N, 'Sabahat Teyze kapıda iğneyi kaldırıp gösteriyor; ipliği kendi geçirmiş. “Beklediniz” diyor. “Kimse beklemez artık.”', 'c2_igne_bekle']],
      next: 'b5' },

    b5: { set: 'apartman', on: ['fusun'], lines: [
      [N, 'Merdivenden inerken pazar çantası Kuzey’in elinde; maydanozlar her basamakta biraz daha dökülüyor.'],
      [N, 'İkinci katta Füsun Hanım’ın kapısı yine aralık. Bu kez elinde sulama kabı yok, sesi alçak.'],
      ['fusun', 'Polise mi gidiyorsunuz? Ben bir şey söyleyecektim. Yani bir kargo… İki yıl önce…'],
      [N, 'Füsun Hanım duruyor. Kapının pervazını tutan eli beyazlamış.'],
      ['fusun', 'Yok. Bir şey yok. Sabahat’e söylemeyin. Hadi, geç kalırsınız.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ne oldu iki yıl önce?', y: 1, cevap: 'Hiç. Hiçbir şey.' }, { t: '(bekle)', y: 0 }, { t: 'Sonra konuşuruz.', y: 0, cevap: 'Sonra. Evet. Sonra.' }] }],
      next: 'b5b' },

    b5b: { set: 'apartman', on: ['kuzey'], lines: [
      [N, 'Füsun Hanım kapıyı kapatırken eşikten bir kâğıt kayıyor ve bir basamak aşağı düşüyor. Kuzey fark etmiyor; maydanozlarla uğraşıyor.'],
      [N, 'Kâğıt bir kargo teslim fişi. İki yıl önceki bir tarih, “Tahsilat: 40.000 TL” ve altında titrek bir imza: F. Gönderici kısmı boş.'],
      [N, 'Kapının ardından Füsun Hanım’ın terlik sesi uzaklaşıyor. Fiş elinde kalakalıyorsun; merdivenin otomatik ışığı sönmek üzere.'],
      [N, 'Aşağıdan Kuzey sesleniyor: “Geliyor musun? Vapur kaçacak.”']],
      ipucu: 'Bu fiş Füsun Hanım’ın sakladığı bir şey. Ne yaptığın, bir gün onun sana ne anlatacağını değiştirebilir.',
      choices: [
        { t: 'Fişi katlayıp kapının altından geri it.', to: 'b6', set: 'c2_fis_geri', guven: { sabahat: +1 } },
        { t: 'Fişin fotoğrafını çek, sonra geri it.', to: 'b6', set: 'c2_fis_foto' },
        { t: 'Fişi cebine koy. Rüstem’e göstereceksin; Füsun Hanım şimdilik bilmesin.', to: 'b6', set: 'c2_fis_rustem' }] },

    b6: { set: 'vapur_guverte', mood: 'safak', on: ['kuzey'], sure: 10, lines: [
      [N, 'Kadıköy–Eminönü vapuru, sabah sekiz kırk. Güverte yarı dolu, yarı rüzgâr. Martılar vapurun peşinden geliyor.'],
      [N, 'Kuzey korkuluğa yaslanmış, pazar çantasını iki ayağının arasına sıkıştırmış. Kız Kulesi’ne bakıyor.'],
      ['kuzey', 'Annemle babamı hiç tanımadım. Babaannem büyüttü. Okula gelinlik kumaşından dikilmiş önlükle giderdim. Herkes gülerdi, ben gururlanırdım.'],
      [N, 'Kuzey’in sol elindeki gri bant rüzgârda kalkıyor. Bandı başparmağıyla düzeltiyor, sonra sana bakıyor.']],
      ipucu: 'Bir vapurda susmak bazen en çok şey söyler. Bazen de bir simit.',
      choices: [
        { t: 'Simit al, martılara at. “Bir anlaşma yapalım: bu işi birlikte bitiririz.”', to: 'b6b', set: 'vapur_simit', guven: { kuzey: +1 } },
        { t: 'Bir şey söyleme. Yanında dur, Kız Kulesi’ne bak.', to: 'b6b', set: 'vapur_sus', varsayilan: true, guven: { kuzey: +1 } },
        { t: '“Önlüğün rengi neydi?”', to: 'b6b', set: 'vapur_sor', guven: { kuzey: +2 } }] },

    b6b: { set: 'vapur_guverte', mood: 'safak', on: ['kuzey'], lines: [
      [N, 'Simidi koparıp havaya atıyorsun; bir martı havada kapıyor, sonra bir başkası. Kuzey gülüyor. “Anlaştık” diyor. “Ama ben ışıkları tutarım, sen konuşursun.”', 'vapur_simit'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Vapur Kız Kulesi’nin önünden geçerken Kuzey başını senin omzuna doğru eğiyor, sonra vazgeçip korkuluğa bakıyor.', 'vapur_sus'],
      [N, 'Kuzey şaşırıp gülüyor. “Fildişi” diyor. “Fildişi bir önlük. Bütün okulda bir tek ben. Bunu kimse sormamıştı.”', 'vapur_sor'],
      [N, 'Eminönü yaklaşıyor. Kuzey pazar çantasını kaldırıp omzuna atıyor.'],
      [N, 'Kuzey telefonundan bir iğne takma aleti sipariş ediyor. “Babaanneme söyleme” diyor. “Önce kızar, sonra her gün kullanır.”', 'c2_igne_alet']],
      next: 'b7' },

    b7: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Vatan Caddesi, Emniyet Müdürlüğü, Dolandırıcılık Büro Amirliği. Dördüncü katta bir koridorun sonunda kapı açık, içeriden acılı dürüm kokusu geliyor.'],
      [N, 'Başkomiser Rüstem ellilerinde, gri bıyıklı, yorgun bir adam. Arkasındaki panoda kırk bir yaşlı insanın fotoğrafı var; her birinin altında aynı iki kelime: “Savcı Bey.”'],
      ['rustem', 'Hoş geldiniz. Kırk bir dosya; teyzeler, amcalar. Hepsi aynı adama altın verdi. Elinizde ne var, gösterin. Hikâye istemem.'],
      [N, 'Rüstem dürümünün son lokmasını yiyip peçeteyle bıyığını siliyor ve sana bakıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kırk bir mi?', y: 0, cevap: 'Kırk bir. Bu sabah itibarıyla.' }, { t: '(panoya bak)', y: 0 }, { t: 'Bizde fazlası var.', y: 1, cevap: 'Görelim.' }] }],
      next: 'g2kanit' },

    g2kanit: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Masaya ne varsa koyuyorsunuz.']],
      ipucu: 'Bir başkomiser bir altın kesesine değil, Savcı Bey’in kendi sesine bakar.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Başkomiser’e ne gösteriyorsun?', esyalar: [
        { id: 'telefon', ad: 'Tuşlu telefon', t: 'Arkasında “SAVCI BEY ARARSA AÇ.”', sonuc: 'dogru', tepki: 'Rüstem telefonu eldivenle açıyor. Yirmi üç arama, bir numara. “İlk defa elimde onun aradığı bir telefon var” diyor. “Kırk birinde de teyzeler telefonu atmıştı.”' },
        { id: 'metin', delil: 'script', sonuc: 'dogru', tepki: 'Rüstem notlarını okuyor. “Karşılama, doğrulama, itiraz” diyor. “Bu bir çağrı merkezi. Ben yıllardır bir adam arıyorum, meğer bir şirket arıyormuşum.”' },
        { id: 'defter', ad: 'Altın günü defteri', t: 'On iki kadın, kırk yıl.', sonuc: 'yanlis', tepki: 'Rüstem defteri karıştırıyor. “Güzel bir defter” diyor. “Ama Savcı Bey’i değil, teyzeleri anlatıyor.”' },
        { id: 'mandalina', ad: 'Ezik bir mandalina', t: 'Metrobüsten kalma.', sonuc: 'komik', tepki: 'Rüstem mandalinayı soyup yiyor. “Ekşi” diyor. “Teşekkürler.”' }] },
      choices: [
        { t: 'Başkomiser’e doğru şeyi gösterdin.', to: 'b7b', sonuc: 'dogru', set: 'g2_rustem_ikna', adim: 'c2_savci.rustem', guven: { rustem: +1 } },
        { t: 'Başkomiser mandalinayı yedi.', to: 'b7b', sonuc: 'komik', set: 'g2_rustem_mandalina' },
        { t: 'Başkomiser’i ikna edemedin.', to: 'b7b', set: 'g2_rustem_bos' }] },

    b7b: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      ['rustem', 'Bir plan var. Savcı Bey teslimatın olacağını sanıyor. Olsun. Bir kurye gelir, keseyi alır, biz kuryeyi izleriz. Kurye bizi patronuna götürür.'],
      ['rustem', 'Kese bizim, içini biz doldururuz. Ama birinin telefonda Sabahat Hanım olması, birinin de keseyi teslim etmesi lazım. Kim yapacak?'],
      [N, 'Kuzey sana bakıyor. Sabahat Teyze bunu duysa “ben yaparım” der, biliyorsun. Rüstem bir peçete daha alıp bekliyor.']],
      ipucu: 'Yemi kimin taşıyacağı, iskelede kimin kimle göz göze geleceğini belirler.',
      choices: [
        { t: '“Ben yaparım. Telefonda da, iskelede de.”', to: 'b7c', set: 'k2_yem_sen', guven: { rustem: +2, kuzey: -1 },
          buyuk: 'Savcı Bey’in yemini kendin taşımayı seçtin.' },
        { t: '“Kuzey teslim etsin. Ben telefonda Sabahat Teyze olurum.”', to: 'b7c', set: 'k2_yem_kuzey', guven: { kuzey: +1, rustem: +1 },
          buyuk: 'Keseyi Kuzey’e taşıttın, telefonda sen teyze oldun.' },
        { t: '“Kimse yapmasın. Altınlar emanette kalsın. Risk almayalım.”', to: 'b7c', set: 'k2_yem_yok', guven: { sabahat: +1, rustem: -1 },
          buyuk: 'Rüstem’in yem planına hayır dedin.' }] },

    b7c: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Rüstem yavaşça başını sallıyor. “Cesur” diyor, “ya da deli. Bu işte ikisi aynı şey.” Sana küçük bir kulaklık uzatıyor.', 'k2_yem_sen'],
      [N, 'Kuzey bir an duraksıyor, sonra “Tamam” diyor. “Ben ışıkçıyım, gölgede durmayı bilirim.” Rüstem sana dönüyor: “Sen de teyzeyi oyna.”', 'k2_yem_kuzey'],
      [N, 'Rüstem bir süre seni süzüyor. “Altınlar emanette kalır” diyor. “Ama Savcı Bey kırk ikinci teyzeyi bulur. Benim memurum Elif keseyi taşır. Siz uzaktan izlersiniz.”', 'k2_yem_yok'],
      ['rustem', 'Teslimat ne zaman derse kabul edin. Kahramanlık yok. Ben ne dersem o.'],
      [N, 'Füsun Hanım’ın kargo fişini masaya koyuyorsun. Rüstem fişe uzun uzun bakıyor. “Kırk ikinci dosya” diyor. “Kimse bize gelmemiş.”', 'c2_fis_rustem'],
      ['rustem', 'Kargo fişinin fotoğrafını at bana. Kimin olduğunu sorma, ben bulurum.', 'c2_fis_foto'],
      ['rustem', 'Metrobüs turnikesinde bir teyze mi? Dosyaların yarısı böyle başlar: “Oğluma verdim, kapattı.” Öbür yarısı oğluna vermez.', 'c1_teyze_savci']],
      next: 'b8' },

    b8: { set: 'kafe', on: ['kuzey'], lines: [
      [N, 'Emniyetin karşısında bir çiğ köfteci var; Rüstem’in dürümü buradan geliyor. Duvarda Rüstem’in gençliğinden bir fotoğraf asılı, bıyığı daha siyah.'],
      ['kuzey', 'Sen gerçekten iskeleye mi gideceksin? Bir kese ve bir kulaklıkla? Ben ışık tutarım, sen bir dolandırıcıyla göz göze geleceksin.', 'k2_yem_sen'],
      ['kuzey', 'Ben teslim edeceğim. Sen telefonda babaannem olacaksın. Ya sesin titrerse? Ya benimki titrerse?', 'k2_yem_kuzey'],
      ['kuzey', 'Belki doğrusu buydu. Babaannem bir daha bu işe karışmasın. Ama içimde bir şey rahat değil.', 'k2_yem_yok'],
      [N, 'Kuzey dürümünün yarısını bırakıp telefonuna bakıyor. Sabahat Teyze yazmış: “Börek yaptım. Akşam gelin.”'],
      [N, 'Sabahat Teyze, Füsun Hanım’dan gelen bir mesajı Kuzey’e iletmiş; Kuzey yüksek sesle okuyor: “Kapımın önünde bir kâğıt vardı. Geri bırakan kimse, sağ olsun.”', 'c2_fis_geri']],
      next: 'b8b' },

    b8b: { set: 'sokak', on: ['kuzey'], lines: [
      [N, 'Çiğ köftecinin önünde bir an duruyorsunuz. Karşıdan, emniyetin önünden beyaz bir araba yavaşça geçiyor; plakası yok, silecekleri kalkık.'],
      [N, 'Dün akşam durağın arkasında fotoğrafını çektiğin araba. Telefonundaki fotoğrafla aynı; sağ arka stopu çatlak.', 'c1_araba_foto'],
      [N, 'Telefonuna Hamdi Abi’den bir mesaj geliyor: “Sabah yine durağın arkasındaydı. Sekizde gitti.” Şimdi buradalar.', 'c1_hamdi_numara'],
      [N, 'Kuzey pazar çantasını göğsüne bastırıyor. Araba köşede dönüp kayboluyor; dönerken bir an yavaşlıyor.'],
      ['kuzey', 'Bu araba dün gece de sokağındaydı, değil mi? Ben de gördüm.']],
      ipucu: 'Araba sizi izliyor olabilir ya da olmayabilir. Ne yaptığın, Rüstem’in bu işi ne kadar ciddiye alacağını değiştirebilir.',
      choices: [
        { t: 'Geri dön, Rüstem’e arabayı anlat.', to: 'g2duru', set: 'c2_araba_rustem', guven: { rustem: +1 } },
        { t: 'Köşeye kadar koş, arabanın nereye döndüğüne bak.', to: 'g2duru', set: 'c2_araba_kos' },
        { t: 'Kuzey’in koluna gir, kalabalığa karış.', to: 'g2duru', set: 'c2_araba_kalabalik', guven: { kuzey: +1 } }] },

    g2duru: { set: 'sokak', on: ['kuzey'], lines: [
      [N, 'Çiğ köfteciden çıkarken telefonun titriyor. Duru, on ikinci kattan, kulaklığının altından yazıyor.']],
      ipucu: 'Duru seni bugün kurtardı. Ona ne kadarını anlatacağın ikinizin arasında kalacak.',
      oyun: { tur: 'sohbet', kim: 'duru', soru: 'Duru on ikinci kattan yazıyor.', akis: [
        ['duru', 'serkan seni sordu'],
        ['duru', 'senin sesinle serkan’ı aradım sanma. aradım. migren dedim. çok inandırıcıydım'],
        ['duru', 'bir de sabah attığın videoda arkadan bir müzik geliyordu'],
        ['duru', 'dört nota. hıçkırık. bu bizim bekleme müziği'],
        { secenek: [
          { t: 'Biliyorum. Savcı Bey’in hattı aynı müziği çalıyor.', y: 1, sonuc: 'muzik', cevap: [['duru', 'ne'], ['duru', 'nasıl yani'], ['duru', 'bu çok fena']] },
          { t: 'Sağ ol migren için. Sana bir kahve borçluyum.', y: 0, cevap: [['duru', 'iki kahve. bir de börek']] },
          { t: 'Sonra anlatırım.', y: -1, cevap: [['duru', 'sonra. hep sonra']] }] },
        ['duru', 'serkan bey bugün çok gergin bu arada. biri dokuzuncu kattan aradı, kapıyı kapattı'],
        { secenek: [
          { t: 'Dokuzuncu kat mı?', y: 1, cevap: [['duru', 'netiş. asansördeki kibar adamın katı']] },
          { t: 'Gergin olsun.', y: 0, cevap: [['duru', 'olsun. tableti düşürdü bir de']] }] }],
        sonucMetni: { iyi: 'Duru bir kalp ve bir dedektif emojisi gönderiyor.', orta: 'Duru “tamam” yazıyor.', kotu: 'Duru “görüldü”de kalıyor.' } },
      choices: [
        { t: 'Duru’ya müziği anlattın.', to: 'b9', sonuc: 'muzik', set: 'g2_duru_muzik', guven: { duru: +1 } },
        { t: 'Duru’yla yazıştın.', to: 'b9', set: 'g2_duru_yazisti' }] },

    b9: { set: 'ofis', on: ['duru', 'serkan'], lines: [
      [N, 'Öğleden sonra iki. On ikinci katta asansörden iniyorsun. Duru seni görünce ayağa kalkıp sarılıyor, sonra “migrenin geçti mi” diye yüksek sesle soruyor.'],
      ['serkan', 'Geçmiş olsun. Kampanya listesine seni yazdım, haftaya başlıyorsun. Altmış beş yaş üstü. Seviniyorsun, değil mi?', 'serkan_evet'],
      ['serkan', 'Geçmiş olsun. Dün ne kampanyası diye sormuştun. Satış değil, bilgilendirme. Merak etme.', 'serkan_soru'],
      [N, 'Serkan Bey’in masasındaki telefon çalıyor; ekranda dahili bir numara, 9 ile başlıyor. Serkan Bey açmadan önce cam bölmenin kapısını kapatıyor.'],
      [N, 'Bekleme müziğini ona sormak aklından geçiyor. Kargoyol’un müziği, bir dolandırıcının hattında. Serkan Bey bunu biliyor mu?']],
      ipucu: 'Bir soru bazen cevabından çok şey söyler. Kime sorduğuna dikkat et.',
      choices: [
        { t: 'Kapıyı tıklat: “Serkan Bey, bizim bekleme müziğini başka kimler kullanıyor?”', to: 'b9b', set: 'muzik_serkan', guven: { rustem: -1 } },
        { t: 'Sorma. Masana otur, kulaklığı tak.', to: 'b9b', set: 'muzik_sakla', guven: { duru: +1 } }] },

    b9b: { set: 'ofis', on: ['duru', 'serkan'], lines: [
      [N, 'Serkan Bey telefonu elinden bırakmadan sana bakıyor. Yüzü bir an bembeyaz. “Santral şirketinin müziği” diyor. “Yüzlerce firma kullanır. Neden sordun?”', 'muzik_serkan'],
      [N, '“Merak” diyorsun. Serkan Bey gülümsüyor ama tableti iki eliyle tutuyor. Telefonu kapatıp yeniden açıyor.', 'muzik_serkan'],
      [N, 'Kulaklığı takıp ilk çağrını alıyorsun. Serkan Bey cam bölmede telefonla konuşuyor, ses tonu her cümlede biraz daha alçalıyor.', 'muzik_sakla'],
      [N, 'Duru masasının altından bir post-it uzatıyor: “Akşam Sabahat Teyze’ye ben de geleyim mi? Börek dedin.”'],
      [N, 'Post-it’in altına küçük harflerle bir satır daha eklemiş: “Kirayı cuma veriyorum. Faizi börek.”', 'c1_duru_kira'],
      [N, 'Post-it’in altına küçük harflerle bir satır daha eklemiş: “Cumartesi vardiyam sende, unutma. Sana bir kahve borcum var.”', 'c1_duru_vardiya']],
      next: 'b9c' },

    b9c: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Mola saatinde Duru seni çay ocağına çekiyor. Kapıyı kapatıp sesini alçaltıyor.'],
      ['duru', 'Bana Sabahat Teyze’nin sesini bir kere dinlet, yeter. Ben o sesi yaparım. Titreği, “oğlum”ları, hepsini.'],
      ['duru', 'Savcı Bey bir gün teyzeyi isterse, teyze yorulursa, ben olurum. Tiyatro okulu bir işe yarasın.'],
      [N, 'Duru çay bardağını iki eliyle tutuyor. Gözleri parlıyor; korkudan mı heyecandan mı, belli değil.'],
      [N, 'Çay ocağının kapısının camından Serkan Bey geçiyor. Duru sesini hemen değiştiriyor: “Şeker de koy, iki tane.”'],
      [N, 'Serkan Bey geçip gidince Duru çay bardağını bırakıyor; parmak uçları titriyor ama gülüyor.']],
      ipucu: 'Duru bir sesle işe yaramak istiyor. Ne dediğin, bu hikâyede onun yerini değiştirebilir.',
      choices: [
        { t: '“Akşam börekte Sabahat Teyze’yi dinle. Sesini çalış.”', to: 'b10', set: 'c2_duru_ses', guven: { duru: +1 } },
        { t: '“Sakın. Bu adamlar şaka değil.”', to: 'b10', set: 'c2_duru_dur' },
        { t: '“Önce Rüstem’e soralım. O ne derse onu yaparız.”', to: 'b10', set: 'c2_duru_rustem', guven: { rustem: +1 } }] },

    b10: { set: 'sokak', mood: 'gece', son: true, lines: [
      [N, 'Akşam altı. Mecidiyeköy metrobüs durağının üst geçidi. Altta kırmızı stop lambaları köprüye kadar uzanıyor.'],
      [N, 'Cebindeki tuşlu telefon titriyor. Kuzey onu sana bırakmıştı, “Sende daha güvende” diyerek. Ekranda: Savcı.'],
      [N, 'Kulaklığı takıp açıyorsun. Aynı kibar, ezber ses: “Sabahat Hanım, perşembe saat beşte Kadıköy’de saat kulesinin önü. Kuryemiz gelecek. Görüşmemiz kayıt altındadır.”'],
      [N, 'Sonra bekleme müziği başlıyor, bir saniyeliğine, sanki biri yanlış tuşa basmış. Dört nota. Ve bu sefer arkasından bir ses: “Kat dokuz, hat iki.”'],
      [N, 'Üst geçidin altından beyaz bir araba geçiyor. Rüstem’e anlattığın araba; Rüstem öğleden sonra “Plakasız beyaz araba için devriye istedim” diye yazmıştı.', 'c2_araba_rustem'],
      [N, 'Vatan’da köşeyi dönüp gözden kaybolan araba şimdi üst geçidin altında, plazanın önünde duruyor.', 'c2_araba_kos']],
      gelecek: 'Perşembe saat beşte Kadıköy’de bir kurye gelecek. Ve Savcı Bey’in hattında biri “kat dokuz” dedi.' }
  }
};
