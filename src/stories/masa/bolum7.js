import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 7: "Kırmızı Işık"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Çatıdan bir hafta sonra, törene on üç gün. Deniz'in kırk taslağı, imzasız gemi sözleşmesi. Nermin Teyze bahaneyle
// evlendirme dairesine gider; Hilmi Bey'in masası, sahte uzun form, yamuk kuğu, şahitsiz kalan bir çift. Kuzguncuk'ta Toprak'ın
// stüdyosu ve karanlık odası; durak camındaki yansıma (zincir). Toprak'ın otoportre denemesi, fötrdeki öğüt, Deniz'in Kemeraltı
// haritası. Şükran Hanım'ın zinciri inci çıkar. Gece Martı Hesabı teyzenle Hilmi Bey'in fotoğrafını atar; teyzen defteri kapatır,
// töreni iptal eder. Martı Hesabı ilk kez yazıyla özür diler ve iskelede buluşma ister.
// Mekânlar: apartman (Nermin Teyze'nin evi), resmi_daire (evlendirme dairesi), kuzguncuk (stüdyo önü), kuzguncuk_oda (karanlık oda).
// Okunan önceki bayraklar: k6_toprak_*, k6_yuzuk_*, hilmi_adres / hilmi_kese / hilmi_davet, k2_ceren_inkar, k5_bahis_*.
// Büyük kararlar: k7_hilmi_yardim / k7_hilmi_birak (r1b), k7_defter_al / k7_defter_geri (r7).
// Delil: gozluk (r4 düğümü, her yolda).
// Mini oyunlar: m7sohbet Deniz'in kırk taslağı (sohbet) · m7ara karanlık odada yansıma (ara).
// Genişletme (2026-12): g7kutu çarşamba sabahı yüzük kutusu kayıp sanılıyor, k6_yuzuk_* okunur (g7_kutu_kos / _bekle -> g7kutu2)
//   · g7cift şahitsiz çiftin fotoğrafı (g7_cift_sen / _toprak / _teyze -> r3b) · g7koridor koridorda örgü çantalı kadın (g7_koridor_* -> r8).

export const cast = {};

export const bolum7 = {
  start: 'm7soguk',
  onceki: [
    ['Gazinonun çatısında yüzükler bulundu. Madde 4’ü rüzgâr aldı, martı kaptı.'],
    ['Toprak’a kahvenin gerçek olduğunu söyledin.', 'k6_toprak_acik'],
    ['Toprak’a arkadaş olduğunuzu söyledin.', 'k6_toprak_arkadas'],
    ['Toprak’a otoportresinde yanında olacağına söz verdin.', 'k6_toprak_sergi'],
    ['Yüzükler törene kadar sende.', 'k6_yuzuk_sen'],
    ['Yüzükler törene kadar Deniz’de.', 'k6_yuzuk_deniz'],
    ['Yüzükler törene kadar teyzende.', 'k6_yuzuk_teyze']],
  gorevler: [
    { id: 'm7_isik', ad: 'Kırmızı ışık', alt: 'Törene on üç gün var. Teyzenin bir bahanesi, Toprak’ın bir karanlık odası, martının bir peçetesi var.',
      adimlar: [{ id: 'taslak', ad: 'Deniz’in taslaklarını oku' }, { id: 'daire', ad: 'Daireye teyzenle git' }, { id: 'sahit', ad: 'Şahitsiz çifte yardım et' },
        { id: 'yansima', ad: 'Karanlık odada yansımayı bul' }, { id: 'ogut', ad: 'Fötrün astarındaki kâğıt' }], gerek: 3,
      odul: { guven: { toprak: +1 }, not: 'Toprak bunu fark etti · ipucu: bu hikâyede gözlüğü zincirli iki kadın var. Zincirlerden biri ışığı yutar.' } }],
  nodes: {
    m7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir masanın üstünde arkası dönük bir çerçeve duruyor. Biri çerçeveyi çevirmeye uzanıyor, sonra vazgeçip elini çekiyor.'],
      [N, 'Masanın öbür ucunda yamuk bir kâğıt kuğu var. Birinin parmakları kuğunun boynunu yavaşça düzeltiyor.'],
      [N, 'Kapının dışında bir genç çift el ele bekliyor. Şahitleri yok.']],
      next: 'r0' },

    r0: { set: 'apartman', bolum: 'Bölüm 7 · Kırmızı Işık', on: [], lines: [
      [N, 'Çatıdan bu yana bir hafta geçti; törene on üç gün var. Martı yuvaya dönmedi, peçete de dönmedi.'],
      [N, 'Kutu sende. Her sabah uyanınca ilk iş cebine bakıyorsun; her sabah yerinde, her sabah biraz daha ağır.', 'k6_yuzuk_sen'],
      [N, 'Kutu Deniz’de. Her sabah sekizde sana tek kelimelik bir mesaj atıyor: “Yerinde.” Bir kere “Yerinde mi?” yazdı; sonra düzeltti.', 'k6_yuzuk_deniz'],
      [N, 'Kutu teyzende. Teyzen onu rugan çantasının iç gözünde, bir mendile sarılı taşıyor; çantayı bir kere bile yere koymadı.', 'k6_yuzuk_teyze'],
      [N, 'Deniz her akşam dokuzda yine bir peçete fotoğrafı yolluyor. Bu hafta peçetelerde ne kayık var ne kuğu; gagası boş bir martı çiziyor.']],
      next: 'g7kutu' },

    // Ek sahne (6. bölümdeki yüzük kararının karşılığı): çarşamba sabahı kutu kayıp sanılıyor. Karşılığı g7kutu2'de.
    g7kutu: { set: 'apartman', soru: 'Kutu yok gibi. Ne yapacaksın?', lines: [
      [N, 'Çarşamba sabahı, sekizi beş geçiyor.'],
      [N, 'Cebine bakıyorsun; kutu yok. Montun öbür cebi, pantolon, çanta. Sonra çamaşır makinesinin camının arkasında lacivert bir şey dönüyor.', 'k6_yuzuk_sen'],
      [N, 'Deniz’in her sabah sekizde attığı “Yerinde” gelmedi. Sekizi beş geçiyor, sonra sekizi yedi.', 'k6_yuzuk_deniz'],
      [N, 'Teyzen arıyor, sesi fısıltı: çantanın iç gözü boş. Gece kutuyu çıkarıp bir yere koymuş, nereye koyduğunu hatırlamıyor.', 'k6_yuzuk_teyze']],
      ipucu: 'Yüzükleri bir kere bir martı aldı. Bu sabah ne kadar çabuk paniğe kapıldığını herkes duyacak.',
      choices: [
        { t: 'Hemen ara, koş, herkesi uyandır.', to: 'g7kutu2', set: 'g7_kutu_kos' },
        { t: 'Bir dakika bekle. Derin bir nefes al.', to: 'g7kutu2', set: 'g7_kutu_bekle' }] },

    g7kutu2: { set: 'apartman', lines: [
      [N, 'Makineyi durdurup kapağı açıyorsun. Köpüğün içinden kadife kutu çıkıyor, sırılsıklam ama kapalı. Yüzükler kuru.', 'k6_yuzuk_sen'],
      [N, 'Sekizi on iki geçe mesaj geliyor: “Yerinde. Pardon. Uyuyakalmışım.” Arkasından bir kayık fotoğrafı.', 'k6_yuzuk_deniz'],
      [N, 'Dokuzu iki geçe teyzen yine arıyor: kutu yastığının altındaymış. “Yaşlılık değil” diyor. “Dikkat.”', 'k6_yuzuk_teyze'],
      [N, 'O beş dakikada iki kişiyi uyandırdın. Ezgi aile grubuna “Kim öldü?” yazdı; teyzen “Kimse ölmedi, yeğenim panikledi” diye cevap verdi.', 'g7_kutu_kos'],
      [N, 'O bir dakikada saatin bütün saniyelerini saydın. Kimseye bir şey söylemedin; söylemediğin için kimse bir şey sormadı.', 'g7_kutu_bekle'],
      [N, 'Akşam saat dokuzda telefonun titriyor. Bu sefer fotoğraf değil, mesaj.']],
      next: 'm7sohbet' },

    // Mini oyun (sohbet): Deniz'in kırk taslağı.
    m7sohbet: { set: 'apartman', lines: [
      [N, 'Deniz yazıyor. Yazıyor, siliyor, yine yazıyor; ekranın altında “yazıyor...” üç kere yanıp sönüyor.']],
      ipucu: 'Deniz bir maddeyi kırk kere yazdı. Ona bir kelime söylemen yetebilir.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'kırk taslak yazdım. madde 4 için. hiçbiri olmadı'],
        ['deniz', 'birinin üstünü çizmedim. tek kelime var: pazartesi'],
        { secenek: [
          { t: 'Pazartesi ne?', y: 0, cevap: [['deniz', 'bilmiyorum. madde 3 pazartesiydi. belki madde 4 de'], ['deniz', 'belki ikisi aynı gün']] },
          { t: 'O taslağı sakla.', y: 1, cevap: [['deniz', 'sakladım. cüzdanımda. kaybetmem diye']] },
          { t: 'Kırk taslak çok.', y: 0, cevap: [['deniz', 'haritalar da kırk kere çizilir. sonra biri doğru çıkar']] }] },
        ['deniz', 'dün karşı apartmanın çatısından dürbünle gazinoyu izliyordum. kapıcı polis çağırdı'],
        ['deniz', 'polise martıyı anlattım. polis de güldü. sonra numaramı istedi, kendi düğünü için'],
        { secenek: [
          { t: 'Martı döndü mü?', y: 0, cevap: [['deniz', 'gece yarısı döndü. gagasında beyaz bir şey vardı. sonra gitti']] },
          { t: 'Sen de dön artık. Uyu.', y: 1, cevap: [['deniz', 'uyuyamıyorum. masamda gemi sözleşmesi duruyor. imzasız']] }] },
        ['deniz', 'kaptan bir hafta süre verdi. ama bunu yazmayacaktım. pardon. iyi geceler'] ],
      sonucMetni: { iyi: 'Deniz son mesajın altına bir kayık emojisi koyuyor. Bu hafta ilk kayık.', orta: 'Deniz “iyi geceler” yazıp çevrimdışı oluyor. Sonra yine çevrimiçi.', kotu: 'Deniz yazmayı bırakıyor. Ekranda yalnızca “pazartesi” kalıyor.' } },
      choices: [
        { t: 'Deniz’i yalnız bırakmadın.', to: 'r1', sonuc: 'iyi', set: 'taslak_iyi', adim: 'm7_isik.taslak', guven: { deniz: +1 } },
        { t: 'Deniz’le kısa yazıştın.', to: 'r1', set: 'taslak_kisa', adim: 'm7_isik.taslak' }] },

    r1: { set: 'resmi_daire', on: ['nermin', 'hilmi'], lines: [
      [N, 'Ertesi sabah dokuzda teyzen kapında. “Ezgi’nin nikâh belgesinin onaylı suretini alacağız” diyor. “Bir kişi yetmez, iki kişi lazım.” Bir kişi yeter, ikiniz de biliyorsunuz.'],
      [N, 'Evlendirme dairesinin koridoru çiçek ve fotokopi kokuyor; sıralarda gelinlikli iki kız, takım elbiseli bir çocuk, bir de elinde pasta kutusuyla bekleyen bir anne. En sondaki odanın kapısında pirinç bir levha: “Hilmi Bey. Nikâh Memuru.”'],
      [N, 'Hilmi Bey dün akşam teyzenin kapısını çalmış. Teyzen açmamış; ama bu sabah en sevdiği rujunu sürmüş.', 'hilmi_adres'],
      [N, 'Tokayı dün akşam teyzene sen verdin. Teyzen kimin bulduğunu sormadı; tokayı yalnızca topuzuna taktı. Şu anda da topuzunda.', 'hilmi_kese'],
      [N, 'Teyzen yolda sana döndü: “Hilmi Bey’i yüzük törenine sen mi çağırdın?” Cevap vermedin; teyzen de üstelemedi.', 'hilmi_davet'],
      [N, 'Masanın arkasında tek bir sandalye var, sırtı yüksek. Masanın köşesinde arkası dönük bir çerçeve, yanında kırk yıllık bir mühür ve bir kavanoz nane şekeri.'],
      ['hilmi', 'Onaylı suret. Tabii. Ama önce bir form doldurmanız gerekiyor, Nermin Hanım. Uzun bir form. Yeni yönetmelik.']],
      next: 'r1a' },

    r1a: { set: 'resmi_daire', on: ['nermin', 'hilmi'], tepki: [{ satir: 1, secenekler: [{ t: 'Yeni yönetmelik mi?', y: 0, ifade: 'saskin', cevap: 'Çok yeni. Bu sabah çıktı. Ben çıkardım.' }, { t: '(gülme)', y: 0 }] }], lines: [
      [N, 'Hilmi Bey teyzene üç sayfalık bir kâğıt uzatıyor. İlk soru: “En sevdiğiniz mevsim?” İkincisi: “Bir masada hangi tarafta oturursunuz?”'],
      ['nermin', 'Bu ne biçim form? Onaylı suret için mevsim mi sorulur?'],
      [N, 'Hilmi Bey gözlüğünün bantlı sapını düzeltip öksürüyor. Teyzen kâğıdı alıp pencerenin önüne geçiyor; okuyor, kızarıyor, yine okuyor.'],
      [N, 'Sonra “Bir bardak su içeyim” deyip koridora çıkıyor. Kâğıt masada, kalem kâğıdın üstünde.'],
      ['hilmi', 'Bakın, bir şey soracağım, ayıp olmasın. Teyzeniz neyi sever? Ben otuz dokuz yıldır başkalarının formunu doldurdum. Kendiminkini bilmiyorum.']],
      next: 'r1b' },

    r1b: { set: 'resmi_daire', on: ['hilmi'], soru: 'Hilmi Bey’e yardım edecek misin?', lines: [
      [N, 'Teyzenin neyi sevdiğini biliyorsun. Sonbaharı sever. Bir masada hep solda oturur, sağ tarafını hep boş bırakır; eniştenden beri.'],
      [N, 'Kalem masada. Teyzen koridorda, su sebilinin başında, kapıya sırtı dönük.'],
      ['hilmi', 'Söylemezseniz de anlarım. Teyzeniz kırk yıl herkesi evlendirmiş. Belki kimse onu evlendirmeye kalkmasın istiyordur.']],
      ipucu: 'Bir çöpçatanın yeğeni olmak kolaydır. Çöpçatanın çöpçatanı olmak başka.',
      choices: [
        { t: 'Kalemi al, formun cevaplarını yaz: “Sonbahar. Solda oturur. Sağı boş.”', to: 'r1c', set: 'k7_hilmi_yardim', adim: 'm7_isik.daire',
          buyuk: 'Teyzenin formunu Hilmi Bey için gizlice sen doldurdun.' },
        { t: '“Bunu ona siz sorun, Hilmi Bey. Ben söyleyemem.”', to: 'r1c', set: 'k7_hilmi_birak', adim: 'm7_isik.daire', guven: { nermin: +1, durust: +1 },
          buyuk: 'Hilmi Bey’e teyzenin sırrını vermedin: “Ona siz sorun.”' }] },

    r1c: { set: 'resmi_daire', on: ['hilmi', 'nermin'], lines: [
      [N, 'Kalemi alıp üç satır yazıyorsun. Hilmi Bey kâğıdı okumuyor; katlayıp ceketinin iç cebine koyuyor, tokanın kesesini koyduğu cebe.', 'k7_hilmi_yardim'],
      [N, 'Hilmi Bey başını sallıyor. “Haklısınız” diyor. “Soracağım. Bir gün. Cesaretim olursa.” Kalemi kendi cebine koyuyor.', 'k7_hilmi_birak'],
      [N, 'Teyzen içeri girerken Hilmi Bey masasının çekmecesinden bir peçete çıkarmış, katlamaya uğraşıyor. Peçete bir kuğuya benzemeye çalışıyor; boynu yamuk.'],
      ['hilmi', 'Kırk deneme oldu. Bir türlü boynu düz durmuyor. Düğünlerde masalarda görüyorum, çok beğeniyorum.'],
      [N, 'Teyzen bir şey demeden kuğuyu Hilmi Bey’in elinden alıyor, boynunu bir kere büküp bir kere düzeltiyor ve masaya koyuyor. Hilmi Bey kuğuya değil, teyzenin eline bakıyor.']],
      next: 'r2' },

    r2: { set: 'resmi_daire', on: ['nermin', 'hilmi'], soru: 'Şahitsiz çifte kim şahit olacak?', tepki: [{ satir: 2, secenekler: [{ t: 'Koridor boş.', y: 0, cevap: 'Koridor hep boştur. Biri doldurur.' }, { t: '(teyzene bak)', y: 1 }] }], lines: [
      [N, 'Kapı çalınıyor. Kot pantolonlu, telaşlı bir çift; kızın elinde bir demet papatya. Nikâhları on dakika sonra, şahitleri gelmemiş.'],
      [N, 'Kız anlatıyor: bir arkadaşlarının düğününde Masa 3’ü Masa 8 diye okumuş, yanlış masaya oturmuş, bu çocukla tanışmış. Teyzen dinlerken bir kere gülümsüyor.'],
      ['hilmi', 'Şahitsiz nikâh kıyılmaz. İki kişi lazım. Koridorda kimse var mı?'],
      [N, 'Koridor boş. Teyzen kızın elindeki papatyalara bakıyor. Kırk yılda yüzlerce nikâhın arka sırasında oturdu; hiçbir zaman masada değil.']],
      ipucu: 'Teyzen hep kalabalığın arkasında durur. Biri onu öne itebilir.',
      choices: [
        { t: 'Teyzenin koluna gir: “Biz oluruz. İkimiz.”', to: 'r2b', set: 'sahit_ikimiz', adim: 'm7_isik.sahit', guven: { nermin: +1 } },
        { t: 'Teyzeni hafifçe öne it: “Teyzem olur. Kırk yıllık şahit.”', to: 'r2b', set: 'sahit_teyze', adim: 'm7_isik.sahit', guven: { nermin: +1 } },
        { t: '“Ben olurum. Teyzem de bakar.”', to: 'r2b', set: 'sahit_sen', adim: 'm7_isik.sahit' }] },

    r2b: { set: 'resmi_daire', on: ['nermin', 'hilmi'], tepki: [{ satir: 2, secenekler: [{ t: 'Ağlıyor musun?', y: 1, cevap: 'Göz kalemim aktı. Başka bir şey yok.' }, { t: '(mendil uzat)', y: 1 }] }], lines: [
      [N, 'Masanın iki yanında, iki şahit sandalyesinde oturuyorsunuz. Teyzen imza atarken kalemi iki eliyle tutuyor. Kâğıda adını yazarken dudakları kıpırdıyor.'],
      [N, 'Kız “Evet” derken ağlamaya başlıyor. Teyzen çantasından ütülü, işlemeli bir mendil çıkarıp geline uzatıyor ve geri istemiyor.'],
      ['nermin', 'Bu mendili eniştenle tanıştığım gece kullanmıştım. Bir daha kullanırım sanmıyordum.'],
      [N, 'Hilmi Bey nikâhı kıyarken bir kere bile deftere bakmıyor. Teyzeye bakıyor.'],
      [N, 'Çıkarken teyzen koridorda duruyor, arkasına bakmadan. “Onaylı suret almadık” diyor. Sonra gülmeye başlıyor; uzun zamandır böyle gülmemişti.']],
      next: 'g7cift' },

    // Ek sahne (yan karakter): şahitsiz çiftin fotoğrafçısı da yok. Karşılığı r3b'de, karanlık odada.
    g7cift: { set: 'resmi_daire', on: ['nermin'], soru: 'Çiftin fotoğrafını kim çekecek?', lines: [
      [N, 'Kapının önünde yeni evli çift duruyor; kız papatyaları göğsüne bastırmış. “Fotoğrafçımız yok” diyor oğlan. “Bir tane çeker misiniz?”'],
      [N, 'Telefonunu sana uzatıyor. Ekranın camı çatlak değil ama parmak iziyle dolu. Teyzen çoktan çantasından mendil çıkarmış, camı silmek için elini uzatıyor.']],
      ipucu: 'Bir nikâhın tek fotoğrafı bu olacak. Kimin çektiği, nasıl çıktığını belirler.',
      choices: [
        { t: 'Telefonu al, papatyaları ortalayarak çek.', to: 'r2c', set: 'g7_cift_sen' },
        { t: 'Toprak’ı ara, ışığı nasıl ayarlayacağını sor.', to: 'r2c', set: 'g7_cift_toprak' },
        { t: 'Telefonu teyzene ver: “Kırk yılın şahidi sensin.”', to: 'r2c', set: 'g7_cift_teyze' }] },

    r2c: { set: 'resmi_daire', on: ['hilmi'], soru: 'Hilmi Bey’in çerçevesine ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Başınız sağ olsun.', y: 1, cevap: 'Sağ olun. On iki yıl oldu. Hâlâ söylenince iyi geliyor.' }, { t: '(fotoğrafa bak)', y: 0 }] }], lines: [
      [N, 'Teyzen merdivende telefonla konuşurken çantanı almak için odaya dönüyorsun. Hilmi Bey masasında, arkası dönük çerçeveyi eline almış.'],
      ['hilmi', 'Eşim. On iki yıl önce kaybettim. Çerçeveyi o günden beri ters koyuyorum; bakarsam çalışamıyorum, bakmazsam da çalışamıyorum.'],
      [N, 'Hilmi Bey çerçeveyi çeviriyor: gülümseyen, gözlüklü bir kadın, bir sahil yolunda, arkasında bir martı.'],
      ['hilmi', 'Teyzenize bakınca ilk kez çerçeveyi düz koymak istedim. Bu ayıp mı? Size soruyorum çünkü başka soracak kimsem yok.']],
      ipucu: 'Bir adam on iki yıldır bir çerçeveyi ters tutuyor. Ona ne söylersen, çerçeve o masada öyle kalacak.',
      choices: [
        { t: '“Ayıp değil. Çerçeveyi düz koyun.”', to: 'r2d', set: 'cerceve_duz', guven: { nermin: +1 } },
        { t: '“Bunu bir tek siz bilirsiniz, Hilmi Bey.”', to: 'r2d', set: 'cerceve_siz', guven: { durust: +1 } },
        { t: '“Eşiniz ne derdi?”', to: 'r2d', set: 'cerceve_es' }] },

    r2d: { set: 'resmi_daire', on: ['hilmi'], lines: [
      [N, 'Hilmi Bey çerçeveyi düz koyuyor ve bir süre bakıyor. Sonra kâğıt kuğuyu çerçevenin önüne yerleştiriyor. “Tanışsınlar” diyor.', 'cerceve_duz'],
      [N, 'Hilmi Bey başını sallıyor. “Doğru” diyor. “Bunu bir tek ben bilirim.” Çerçeveyi ters bırakmıyor; yan çeviriyor, ikisinin arası.', 'cerceve_siz'],
      [N, 'Hilmi Bey gülümsüyor. “Derdi ki: Hilmi, otuz dokuz yıl başkalarını evlendirdin, bir kere de kendine bak.” Çerçeveyi düz koyuyor.', 'cerceve_es'],
      [N, 'Merdivenden teyzenin sesi geliyor: “Yeğenim! Kuzguncuk’a gidecektin, geç kalıyorsun!” Teyzen her şeyi duymuştur; teyzen hep her şeyi duyar.']],
      next: 'g7koridor' },

    // Ek sahne (küçük gizem): evlendirme dairesinin koridorunda örgü çantalı bir kadın. Karşılığı r8'de.
    g7koridor: { set: 'resmi_daire', soru: 'Koridordaki kadına ne yapacaksın?', lines: [
      [N, 'Çıkarken koridorun ucunda, su sebilinin başında biri duruyor: sırtı dönük, başında bir eşarp, kolunda kocaman bir örgü çanta.'],
      [N, 'Çantanın ağzından bir peçete destesinin ucu görünüyor. Kadın bardağını bırakıp merdiven kapısına yürüyor; acele etmeden ama dönmeden.'],
      [N, 'Koridorda hafif bir lavanta kokusu kalıyor. Aşağıdan teyzen yine sesleniyor: “Yeğenim!”']],
      ipucu: 'Bu koridordan bugün kimler geçti? Biri arkasına bakmadan geçti.',
      choices: [
        { t: 'Merdiven kapısına koş.', to: 'r3', set: 'g7_koridor_kos' },
        { t: 'Seslen: “Hanımefendi, çantanız açık!”', to: 'r3', set: 'g7_koridor_seslen' },
        { t: 'Teyzene yetiş. Kuzguncuk bekliyor.', to: 'r3', set: 'g7_koridor_birak' }] },

    r3: { set: 'kuzguncuk', on: ['toprak', 'ceren'], lines: [
      [N, 'Öğleden sonra Kuzguncuk’a geçiyorsun; yokuşun ortasındaki yeşil, iki katlı ahşap evin kapısında pirinç bir tabela var: “Toprak. Fotoğraf.” Kapıyı Ceren açıyor, elinde bir dosya; sergiye on dört gün kalmış.'],
      [N, 'Ceren seni görünce gülümsüyor; kınadan beri ilk kez rahat bir gülümseme. “Girin” diyor. “Karanlık odada. Kırmızı ışık yanıyorsa kapıyı açma.”', '!k2_ceren_inkar'],
      [N, 'Ceren seni görünce bir an duruyor. “Toprak içeride” diyor, kuru bir sesle. “Kırmızı ışık yanıyorsa kapıyı açma.”', 'k2_ceren_inkar'],
      [N, 'Merdivenin altındaki küçük kapının üstünde kırmızı bir ampul var, sönük. Kapıyı tıklatınca Toprak açıyor; içerisi kimyasal kokuyor, bir ipe mandallarla kareler asılmış.'],
      [N, 'Toprak seni görünce bir an duruyor, sonra kapıyı sonuna kadar açıyor. “Gel” diyor. “Bir şey göstereceğim.”', 'k6_toprak_acik'],
      [N, 'Toprak seni görünce “Arkadaşım” diyor, biraz fazla neşeyle. “Gel. Bir şey göstereceğim.”', 'k6_toprak_arkadas'],
      [N, 'Toprak seni görünce “Söz vermiştin” diyor. “Otoportre için. Ama önce bir şey göstereceğim.”', 'k6_toprak_sergi']],
      next: 'r3b' },

    r3b: { set: 'kuzguncuk_oda', on: ['toprak'], tepki: [{ satir: 1, secenekler: [{ t: 'Kırmızı halka mı?', y: 0, cevap: 'Her birinde aynı yer. Sol üst köşe. Bak.' }, { t: '(duvara bak)', y: 0 }] }], lines: [
      [N, 'Duvarda Martı Hesabı’nın şimdiye kadar attığı altı kare yan yana asılı: nikâh, vapur, iskele, fırtına, yuva, çatı. Her birinin altında Toprak’ın kurşun kalemle yazdığı bir tarih ve bir saat var.'],
      ['toprak', 'Altısını da büyüttüm. Her birinin köşesine kırmızı halka çizdim. Çizgi hep aynı yerde. Aynı çatlak, aynı telefon.'],
      [N, 'Toprak çatı gecesinin karesini ipten indirip sana uzatıyor. Kare sahil yolundan, aşağıdan çekilmiş.'],
      ['toprak', 'Bu karede bir şey var ama bulamıyorum. Üç gecedir bakıyorum. Senin gözün temiz; bak bakalım.'],
      [N, 'Önce sabahki çiftin fotoğrafını gösteriyorsun; papatyalar kadrajın yarısını kaplıyor. Toprak bakıp “Fena değil” diyor. Bu ağızdan büyük laf.', 'g7_cift_sen'],
      [N, 'Sabah telefonda ışığı nasıl ayarlayacağını Toprak söylemişti. Çiftin fotoğrafına bakıp “Gördün mü” diyor, gülerek. “Pencereyi arkana alacaksın, hep.”', 'g7_cift_toprak'],
      [N, 'Teyzenin çektiği fotoğrafın sol köşesinde onun parmağı var, pembe ve kocaman. Toprak gülmemek için duvara dönüyor.', 'g7_cift_teyze']],
      next: 'm7ara' },

    // Mini oyun (ara): karanlık odada yansıma.
    m7ara: { set: 'kuzguncuk_oda', lines: [
      [N, 'Kırmızı ışığın altında her şey aynı renk. Kareleri, karanlık odanın köşelerini, ipteki fotoğrafları tek tek tarıyorsun.']],
      ipucu: 'Fotoğraf yalnızca çekileni göstermez. Bazen cam olan her yer çekeni de gösterir.',
      oyun: { tur: 'ara', soru: 'Çatı gecesinin karesinde çekenin izi nerede?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kiris', ad: 'Duvar lambası', t: 'Duvar lambasının altına çatı gecesinin büyütülmüş karesi asılmış. Sahil yolundaki otobüs durağının camında bir yansıma var: çekenin kendisi.' },
          { yer: 'tablo', ad: 'Duvardaki tablo', t: 'Tablonun çerçevesinde bir büyüteç asılı. Alıp kareye bakıyorsun: kısa boylu, dar omuzlu biri, elinde telefon. Boynunda parlayan ince bir zincir.' },
          { yer: 'sandik', ad: 'Ahşap raf', t: 'Ahşap rafta aynı karenin bir kopyası daha var. Yansımadaki kişinin göğsünde katlanmış beyaz bir şey var.' },
          { yer: 'afis', ad: 'Lambader', bos: true, t: 'Lambaderin dibine eski bir film afişi yaslanmış. Toprak’ın babasının stüdyosundan kalma; köşesi yanık.' },
          { yer: 'kilim', ad: 'Kırmızı abajur', bos: true, t: 'Kırmızı abajurun altında dibi kurumuş bir fincan. Toprak burada birkaç gece uyuyakalmış olmalı.' }],
        sonucMetni: { tamam: 'Durak camında bir yansıma: kısa boylu biri, telefon, göğsünde beyaz bir şey, boynunda zincir.', eksik: 'Toprak büyüteci alıp durak camını parmağıyla gösteriyor.' } },
      choices: [
        { t: 'Yansımayı sen buldun.', to: 'r4', sonuc: 'tamam', set: 'yansima_sen', adim: 'm7_isik.yansima', guven: { toprak: +1 } },
        { t: 'Yansımayı Toprak gösterdi.', to: 'r4', set: 'yansima_toprak' }] },

    r4: { set: 'kuzguncuk_oda', on: ['toprak'], delil: 'gozluk', tepki: [{ satir: 0, secenekler: [{ t: 'Gözlük zinciri mi?', y: 0, cevap: 'Gözlük zinciri. Ya da kolye. Ama bence gözlük.' }, { t: '(büyütece eğil)', y: 0 }] }], lines: [
      ['toprak', 'Zincir. Gözlük zinciri. Bu yaşta biri. Göğsündeki şey bir peçete olabilir; katlanmış.'],
      [N, 'Toprak büyüteci bırakıyor. İkiniz aynı şeyi düşünüyorsunuz ve ikiniz de söylemiyorsunuz: gözlüğü zincirli bir kadın. Kırmızı ampul bir kere titreyip yeniden yanıyor.'],
      ['toprak', 'Şükran Hanım’ın gözlüğü zincirli. Adadan beri her yerde. Bahsi kazanmak için her şeyi yapar, Ceren öyle diyor.'],
      [N, 'Ama başka biri daha var aklında, gözlüğü boynunda incecik bir zincire bağlı biri. Bunu Toprak’a söylemiyorsun; daha emin değilsin.'],
      ['toprak', 'Bir şey daha. Sergi duvarındaki o ceviz rengi boş çerçeve için otoportreyi bugün deneyeceğim. Zamanlayıcı on saniye. Ama kaçıyorum. Hep dokuzuncu saniyede kaçıyorum.']],
      next: 'r4b' },

    r4b: { set: 'kuzguncuk_oda', on: ['toprak'], tepki: [{ satir: 3, secenekler: [{ t: 'Bir daha dene.', y: 1, cevap: 'Denedim. Dokuz kere. Dokuzunda da dokuzda.' }, { t: '(sus)', y: 0 }] }], soru: 'Toprak’ın otoportresinde ne yapacaksın?', lines: [
      [N, 'Toprak makineyi bir sehpaya koyup boş çerçevenin önüne bir tabure çekiyor. Zamanlayıcıya basıyor, taburenin üstüne oturuyor.'],
      [N, 'Makine saymaya başlıyor; kırmızı ışık her saniyede bir yanıp sönüyor. Yedi, sekiz. Dokuzda Toprak kalkıp kadrajın dışına çıkıyor.'],
      [N, 'Deklanşör boş bir tabureyi çekiyor. Toprak sırtını duvara yaslıyor, nefes nefese.'],
      ['toprak', 'Gördün mü? Dokuzuncu saniye. Babam da kalkardı. Stüdyodaki aynanın önünden geçerken başını çevirirdi.'],
      [N, 'Söz verdin; bunun için buradasın.', 'k6_toprak_sergi']],
      ipucu: 'Toprak kendi fotoğrafından kaçıyor. Bir şeyi değiştirmek için bazen birinin kadrajda kalması yeter.',
      choices: [
        { t: '“Sen otur. Deklanşöre ben basacağım. Zamanlayıcı yok.”', to: 'r4c', set: 'deklansor_sen', adim: 'm7_isik.ogut', guven: { toprak: +1 } },
        { t: 'Taburenin yanına geç: “Ben de kadrajdayım. Kaçarsan ikimiz kaçarız.”', to: 'r4c', set: 'kadraja_gir', adim: 'm7_isik.ogut', guven: { toprak: +1 } },
        { t: 'Işığı kapat, yalnızca kırmızı ampul kalsın: “Görünmezsin. Otur.”', to: 'r4c', set: 'karanlikta_kal', adim: 'm7_isik.ogut' }] },

    r4c: { set: 'kuzguncuk_oda', on: ['toprak'], soru: 'Fötrün astarındaki kâğıdı ne yapacaksın?', lines: [
      [N, 'Toprak taburede oturuyor, sen makinenin arkasındasın. Deklanşöre basıyorsun. Toprak kaçmıyor ama gözlerini kapatıyor.', 'deklansor_sen'],
      [N, 'Taburenin yanında duruyorsun. Makine sayıyor; dokuzda Toprak kalkmaya davranıyor, sonra senin omzuna bakıp oturuyor. On.', 'kadraja_gir'],
      [N, 'Işığı kapatıyorsun. Kırmızı ampulün altında Toprak taburede, bir gölge gibi. Deklanşör çıt ediyor; kare kapkaranlık çıkacak.', 'karanlikta_kal'],
      ['toprak', 'Kare iyi çıkmayacak. Ama ben oradaydım. İlk kez.'],
      [N, 'Toprak fötrünü çıkarıp dizine koyuyor. Astarındaki sararmış kâğıt yine görünüyor; kenarı yıpranmış.'],
      ['toprak', 'Babamın yazısı. Öldüğü hafta fötrün astarına koymuş. Bir yıldır açmadım.']],
      ipucu: 'Bir babanın son sözü bir şapkanın içinde bir yıl bekledi. Belki bir yıl daha bekler.',
      choices: [
        { t: '“Aç. Yüksek sesle oku. Ben buradayım.”', to: 'r5', set: 'ogut_oku', guven: { toprak: +1 } },
        { t: '“Okumak istiyor musun? İstemiyorsan okuma.”', to: 'r5', set: 'ogut_sor', guven: { toprak: +1 } },
        { t: '“Bir gün okursun. Bugün otoportre günüydü.”', to: 'r5', set: 'ogut_birak' }] },

    r5: { set: 'kuzguncuk_oda', on: ['toprak', 'deniz'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok güzel.', y: 1, cevap: 'Babamdı. Az konuşurdu, hep böyle konuşurdu.' }, { t: '(fötrü uzat)', y: 0 }] }], lines: [
      [N, 'Toprak kâğıdı açıyor. Sesi ilk satırda titriyor, sonra düzeliyor.'],
      [N, 'Kâğıtta babasının eğik, kalın yazısı var. Toprak okuyor; kırmızı ışığın altında her kelime yavaş.'],
      ['toprak', '“Oğlum. Kadraja bak. Ama kadrajda kalma. Arada bir makineyi indir ve kimin sana baktığına bak. Annene böyle baktım. Kırk yıl.”'],
      [N, 'Toprak kâğıdı katlayıp fötrün astarına geri koymuyor; gömleğinin cebine, kalbinin üstüne koyuyor. Fötrü boş kalıyor ve Toprak onu ilk kez hafif buluyor.'],
      [N, 'Kapı çalınıyor. Deniz, elinde rulo hâlinde bir kâğıt. Ceren onu içeri almış. Deniz karanlık odanın kırmızı ışığına gözlerini kısarak bakıyor.'],
      ['deniz', 'Rahatsız ediyorum. Biliyorum. Ama bir harita çizdim. Kemeraltı. Stüdyonun olduğu pasaj.']],
      next: 'r5b' },

    r5b: { set: 'kuzguncuk_oda', on: ['toprak', 'deniz'], tepki: [{ satir: 1, secenekler: [{ t: 'Sen mi çizdin?', y: 1, cevap: 'Üç gece. Uyuyamıyordum zaten.' }, { t: '(haritaya eğil)', y: 0 }] }], lines: [
      [N, 'Deniz haritayı sehpanın üstüne seriyor. El çizimi, bütün Kemeraltı; dar sokaklar, hanlar, bir pasajın içi, pasajın içinde küçük bir dükkân ve dükkânın vitrinine çizilmiş minicik bir gelin.'],
      ['deniz', 'Pasaj eski bir han. Koruma altında. Satın alacak kişi binaya dokunamaz; bu yüzden fiyat düşer. Ev sahibine bunu söyle.'],
      [N, 'Kenarlarda küçük notlar var: “Köşede simitçi. Çatı yağmurda akıyor. Karşıdaki saatçi babanı tanıyor olabilir.”'],
      [N, 'Toprak haritaya uzun uzun bakıyor. Sonra elini uzatıyor; Deniz bir an duraksıyor, sonra sıkıyor. İki adam, bir harita, bir boş çerçeve.'],
      ['toprak', 'Neden yaptın bunu?'],
      ['deniz', 'Bilmiyorum. Biri bir şeyi kaybetmek üzereyse, haritasını çizerim. Elimden gelen bu.']],
      next: 'r5c' },

    r5c: { set: 'kuzguncuk', mood: 'gece', on: ['deniz'], soru: 'Deniz’e ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Kıskandın mı?', y: 1, cevap: 'Ben mi? Haritacılar kıskanmaz. Ölçer.' }, { t: '(yürümeye devam et)', y: 0 }] }], lines: [
      [N, 'Akşam iskeleye kadar Deniz’le yürüyorsunuz. Kuzguncuk’un yokuşu taş döşeli; bir kedi sizi iki sokak boyunca takip ediyor.'],
      ['deniz', 'Toprak iyi biri. Haritayı bu yüzden çizdim. Bir de... senin yüzünden çizdim galiba. Onun bir şey kaybetmesini istemezsin diye.'],
      [N, 'Deniz durup kediye bakıyor. Kedi de durup ona bakıyor.'],
      ['deniz', 'Bir şey soracağım ve cevabı haritama yazmayacağım. Söz. Toprak’la... yani siz... Hayır. Sormuyorum. Gemiyi soracağım: gideyim mi?']],
      ipucu: 'Deniz bir şeyi sormaktan vazgeçti, başka bir şeyi sordu. Hangisine cevap vereceğin senin elinde.',
      choices: [
        { t: '“Önce sorduğun soruyu sor, Deniz.”', to: 'r5d', set: 'deniz_soru', guven: { deniz: +1, durust: +1 } },
        { t: '“Gemiyi cumartesi konuşalım. Bugün değil.”', to: 'r5d', set: 'deniz_cumartesi' },
        { t: '“Toprak’la bir şey yok, Deniz.”', to: 'r5d', set: 'deniz_toprak_yok', guven: { deniz: +1, toprak: -1 } }] },

    r5d: { set: 'kuzguncuk', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz uzun süre susuyor. Sonra “Peki” diyor. “Toprak’la siz bir şey misiniz?” Cevap vermeden önce iskelenin ışığı yanıyor; Deniz cevabı beklemiyor, gülümsüyor. “Sormuş olayım.”', 'deniz_soru'],
      [N, 'Deniz başını sallıyor. “Cumartesi” diyor. “Cumartesi annem gelir, sefer tasıyla. Sözleşmenin son günü.”', 'deniz_cumartesi'],
      [N, 'Deniz sana bakıyor. “Biliyorum” diyor. “Yani bilmiyordum. Şimdi biliyorum.” Kedi bacağına sürünüp gidiyor.', 'deniz_toprak_yok'],
      [N, 'İskelenin yanındaki bakkalın önünde yeşil bir şemsiye görüyorsun. Deniz vapura bakıp “Ben bir sonrakine binerim” diyor ve kediyle birlikte yokuşa geri dönüyor.']],
      next: 'r6' },

    r6: { set: 'kuzguncuk', mood: 'gece', on: ['sukran'], tepki: [{ satir: 2, secenekler: [{ t: 'İnci mi?', y: 0, cevap: 'İnci. Annemden. Sahte değil, merak etme.' }, { t: '(zincire bak)', y: 0 }] }], soru: 'Şükran Hanım’a ne soracaksın?', lines: [
      [N, 'Şükran Hanım bakkalın kızına sarılıyor; kızı geçen bahar o evlendirmiş. Bakkal da iki ekmeği poşete koyup parasını almıyor.'],
      [N, 'Seni görünce gözlüğünü zincirinden çekip takıyor. Zincir sokak lambasının altında parlamıyor; süt beyazı, yuvarlak taneler. İnci.'],
      ['sukran', 'Zincirime bakıyorsun. Toprak’ın karanlık odasından çıktın, belli. İnci, yavrum. İnci ışığı yutar, parlamaz.'],
      ['sukran', 'Martı Hesabı’nı ben de merak ettim. Yüzde doksan biliyorum kim olduğunu. Ama bahis bitmeden söylemem. Söylersem Nermin kazanır.'],
      [N, 'Şükran Hanım şemsiyesini kapatıp ucunu kaldırıma vuruyor; bir kere, iki kere.']],
      ipucu: 'Şükran Hanım bir şey biliyor ve söylemeyecek. Ama bir ipucu verebilir; ne sorduğuna bağlı.',
      choices: [
        { t: '“Bir ipucu verin. Bahis bozulmaz.”', to: 'r6b', set: 'sukran_ipucu', guven: { durust: +1 } },
        { t: '“Bahsi bırakın artık. Kırk yıl yetmedi mi?”', to: 'r6b', set: 'sukran_bahis' },
        { t: 'Bir şey sorma. Şemsiyesini tut, yokuşa kadar eşlik et.', to: 'r6b', set: 'sukran_eslik', guven: { nermin: -1 } }] },

    r6b: { set: 'kuzguncuk', mood: 'gece', on: ['sukran'], lines: [
      ['sukran', 'Kuğulara dikkat et. Bu kadar. Kuğular her yerde, değil mi? Her masada. Her pastanın dibinde.', 'sukran_ipucu'],
      ['sukran', 'Kırk yıl yetmez yavrum. Bir defter kırk yılda dolmaz. Ama kuğulara dikkat et; bunu bedava söylüyorum.', 'sukran_bahis'],
      [N, 'Yokuşu birlikte çıkıyorsunuz. Şükran Hanım tepede durup “Kuğulara dikkat et” diyor, bir şey sormadığın hâlde. Sonra taksiye biniyor.', 'sukran_eslik'],
      [N, 'Telefonun titriyor. Aile grubu. Martı Hesabı yeni bir fotoğraf atmış ve bu sefer grubun yarısı aynı anda yazmaya başlamış.']],
      next: 'r7' },

    r7: { set: 'apartman', on: ['nermin'], tepki: [{ satir: 3, secenekler: [{ t: 'Teyze...', y: 1, cevap: 'Sus. Bir dakika sus. Kırk yıl konuştum.' }, { t: '(yanına otur)', y: 1 }] }], soru: 'Teyzenin kapattığı defteri ne yapacaksın?', lines: [
      [N, 'Fotoğrafta evlendirme dairesindeki oda: Hilmi Bey’in masası, yamuk bir kuğu, kuğunun boynunu düzelten bir el. Teyzenin eli. Altında: “Yanlış masa. Doğru zaman.”'],
      [N, 'Teyzenin evine koşuyorsun. Kapı aralık; salonda ışık yanmıyor, yalnızca sokak lambası perdeden içeri sızıyor. Teyzen pencerenin önünde, kucağında bordo defter.'],
      [N, 'Defteri Ezgi’nin gelin buketinin kurdelesiyle bağlamış, iki kere düğüm atmış.'],
      ['nermin', 'Kırk yıl herkesin fotoğrafını ben bildim. Kimin kime baktığını ben bildim. Şimdi biri beni çekiyor. Benim bakışımı herkese gösteriyor.'],
      ['nermin', 'Defter kapandı. Yüzük töreni de iptal. Aile grubuna yazdım. Şükran kazandı; söyleyin ona.'],
      [N, 'Teyzen Hilmi Bey’in formunu çantasından çıkarıyor. “Bu senin yazın” diyor, sesini yükseltmeden. “Sonbahar. Solda. Sağı boş. Sen yazdın.”', 'k7_hilmi_yardim'],
      [N, 'Defteri sana uzatıyor; ya da bırakıyor, hangisi olduğunu bilmiyorsun.']],
      ipucu: 'Teyzen kırk yıllık defterini kapattı. Onu senin elinde açık tutman ya da kendi eline geri koyman başka şeyler söyler.',
      choices: [
        { t: 'Defteri al: “Ben tutarım teyze. Sen dinlen. Bir gün açarız.”', to: 'r8', set: 'k7_defter_al', guven: { nermin: +1 },
          buyuk: 'Teyzenin kapattığı defteri sen aldın.' },
        { t: 'Defteri geri, kucağına koy: “Kapanmadı teyze. Sen tutacaksın.”', to: 'r8', set: 'k7_defter_geri', guven: { nermin: +1, durust: +1 },
          buyuk: 'Teyzenin defterini kendi eline geri verdin: “Kapanmadı.”' }] },

    r8: { set: 'apartman', son: true, on: ['nermin'], lines: [
      [N, 'Defteri alıp göğsüne bastırıyorsun. Kurdeleyi çözmüyorsun. Teyzen bir şey demiyor ama elini bir an defterin kapağına koyuyor.', 'k7_defter_al'],
      [N, 'Defteri kucağına geri koyuyorsun. Teyzen kurdeleye bakıyor; çözmüyor, ama düğümlerden birini gevşetiyor.', 'k7_defter_geri'],
      [N, 'Teyzen sana yalnızca bir kere bakıyor ve başka bir şey söylemiyor. Hilmi Bey’in formu masada, katlı duruyor. Teyzen formu çöpe atmıyor.', 'k7_hilmi_yardim'],
      [N, 'Gece yarısı teyzenin telefonu titriyor. Aile grubundan değil; özel bir mesaj. Gönderen: Martı Hesabı.'],
      [N, 'Teyzen mesajı yüksek sesle okuyor, yavaş yavaş: “Nermin Hanım, özür dilerim. Bu fotoğrafı atmamalıydım.”'],
      [N, '“Yarın akşam dokuzda gazinonun iskelesinde olacağım. Yalnız gelin.”'],
      [N, 'Evlendirme dairesinin merdivenini hatırlıyorsun: aşağı baktığında kimse yoktu, basamakta yalnızca bir peçete köşesi. Fotoğraf o dakikalarda çekilmiş olmalı.', 'g7_koridor_kos'],
      [N, 'Koridordaki kadını hatırlıyorsun: “Çantanız açık” deyince durmuş, ama dönmemişti. Fotoğraf o dakikalarda çekilmiş olmalı.', 'g7_koridor_seslen'],
      [N, 'Koridordaki örgü çantalı kadın aklına geliyor. Arkana bakmadan çıkmıştın; o da arkasına bakmamıştı.', 'g7_koridor_birak'],
      [N, 'Teyzen telefonu dizine koyuyor. Pencereden gazinonun bacası görünüyor; bacanın ağzında rüzgârda kıpırdayan beyaz bir şey var. “Gideceğim” diyor teyzen, sana değil, bacaya.']],
      gelecek: 'Gelecek bölüm: Martının Yuvası. Deniz’in gemi sözleşmesinin süresi doluyor, Saadet Hanım’ın çantası bir şey kokuyor ve teyzen dokuzda iskeleye yalnız gidiyor.' }
  }
};
