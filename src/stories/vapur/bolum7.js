import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 7: "Telefondaki Ses" (pazartesi)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: resmi_daire/gergin ve resmi_daire/gece (emniyet), hastane/gece (Adli Tıp), sokak/gergin, sokak/gece (Moda sahili),
//   apartman/gece.
// KARAKTERLER: komiser, ece, sevim, bora, metin, yusuf, nazli. Konuşmayan: Dr. Selma Kıray, kapıcı Nurettin Efendi.
// Büyük kararlar: k7_goster / k7_sakla (g1: Nazlı’nın 00.52 mesajı), k7_haber_hayri / k7_haber_soru / k7_haber_yok (g10: manşet).
// Okunan önceki bayraklar: k2_ece_sakla, k4_bora_al, k4_anlasma, k5_hayri_sakla, k5_hayri_komiser, k6_opus, k6_sor, guvertede, bilege_baktin.
// Mini oyunlar: g7sohbet (Ece yazıyor), g7kanit (Metin’in gecesi). Süreli karar: g1.

export const cast = { komiser, yusuf };

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'v7_ses', ad: 'Telefondaki ses', alt: 'Kaptan Hayri öldü. 112’yi arayan bir kadın sesi var ve şehir bir katil istiyor.',
      adimlar: [{ id: 'kayit', ad: '112 kaydını dinle' }, { id: 'doktor', ad: 'Adli Tıp’a bir şey sor' }, { id: 'metin', ad: 'Metin’in gecesini kanıtla' }], gerek: 2,
      odul: { guven: { metin: +1 }, not: 'Metin sana daha çok güveniyor.' } }],
  onceki: [
    ['Nazlı’ya “git” dedin. Gitti.', 'k6_git'],
    ['Nazlı’ya “gitme” dedin. Yine de gitti.', 'k6_gitme'],
    ['Nazlı’nın sorusunu cevapsız bıraktın.', 'k6_cevapsiz'],
    ['Kuzguncuk yokuşunda Metin’i öptün.', 'k6_opus'],
    ['Kaptan Hayri Hasköy tersanesinde suda bulundu. Nazlı “Karaköy’de bekledim” diye yazdı; iskele bomboştu.']],
  nodes: {
    g7soguk: { set: 'resmi_daire', mood: 'gece', soguk: true, lines: [
      [N, 'Bir hoparlörden kırk saniyelik bir kayıt çalıyor. Arkada su sesi var.'],
      [N, 'Alçak, fısıltıya yakın bir kadın sesi: “Yüz on iki. Hasköy tersanesi. Bir adam suya düştü.”'],
      [N, 'Ses duraksıyor, bir cümlenin sonunu bekler gibi. “Son vapurun kaptanı. Çabuk.”'],
      [N, 'Kayıt bitiyor. Odadaki herkes sana bakıyor.']],
      next: 'g1' },

    g1: { set: 'resmi_daire', mood: 'gergin', bolum: 'Bölüm 7 · Telefondaki Ses', on: ['komiser'], lines: [
      [N, 'Pazartesi, sabah sekiz. Kadıköy Emniyeti’nde yine aynı oda, aynı karton bardak; ama Komiser bu sefer oturmuyor, pencerenin önünde ayakta duruyor.'],
      ['komiser', 'Karaköy iskelesinin kameraları. On birden on iki buçuğa kadar saçağın altında kimse yok. Bankta yalnızca siz varsınız; on ikiye yirmi kala oturmuşsunuz.'],
      ['komiser', 'Kaptan’ı bekliyordunuz. Size söz vermişti, değil mi? Ama bana söylemediniz.', 'k5_hayri_sakla'],
      ['komiser', 'Size evde kalın dedim, kalmadınız. Ama en azından bana söylemiştiniz; bunu unutmuyorum.', 'k5_hayri_komiser'],
      [N, 'Telefonun cebinde. Ekranda Nazlı’nın gece biri sekiz kala yazdığı mesaj duruyor: “Karaköy’de kalasın başında bekledim.”'],
      [N, 'Kameralar saçağın altında kimseyi görmedi. Nazlı yalan söylüyor ve Komiser bunu bilmiyor.'],
      ['komiser', 'Bana göstermediğiniz bir şey var mı?']],
      sure: 12, soru: 'Nazlı’nın mesajını Komiser’e gösterecek misin?',
      ipucu: 'Mesajı gösterirsen Komiser Nazlı’ya gider. Saklarsan Nazlı’nın yalanı yalnızca senin elinde kalır.',
      choices: [
        { t: 'Telefonu masaya koy, mesajı göster.', to: 'g1a', set: 'k7_goster', guven: { komiser: +1, nazli: -1 },
          buyuk: 'Nazlı’nın yalanını Komiser’e gösterdin.' },
        { t: '“Hayır, yok.” Telefonu cebinde tut.', to: 'g1b', set: 'k7_sakla', guven: { komiser: -1 }, varsayilan: true,
          buyuk: 'Nazlı’nın yalanını Komiser’den sakladın.' }] },

    g1a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser mesajı iki kez okuyor. Kalemini kulağının arkasından alıp saati defterine yazıyor: 00.52.'],
      ['komiser', 'On bir buçuktan on ikiye kadar Karaköy’de beklemiş. Kameraya göre Karaköy’de bekleyen tek kişi sizsiniz.'],
      ['komiser', 'Teşekkür ederim. Bunu bugün kendisine soracağım. Siz bir şey yapmayın. Gerçekten, hiçbir şey.']],
      next: 'g2' },

    g1b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, '“Yok” diyorsun. Komiser bir süre gözünün içine bakıyor; sonra defterine bir şey yazıp kapatıyor.'],
      ['komiser', 'Peki. Bir yalan bazen yalnızca söyleyeni korur, bazen de yakar. Göreceğiz.'],
      [N, 'Telefon cebinde ağırlaşıyor. Mesaj orada; Nazlı’yla aranızda.']],
      next: 'g2' },

    g2: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], adim: 'v7_ses.kayit', delil: 'ses_kaydi', lines: [
      [N, 'Komiser bir dizüstü bilgisayar açıp sana bir kulaklık uzatıyor. Kırk saniyelik kayıt yeniden çalıyor, bu sefer yalnızca senin için.'],
      [N, '“Yüz on iki. Hasköy tersanesi. Bir adam suya düştü.” Bir duraklama oluyor; sanki cümlenin sonunda bir kalem kaldırılıp bekleniyor. “Son vapurun kaptanı. Çabuk.”'],
      ['komiser', 'Kadın adını vermiyor. Kaptan’ın kendi telefonundan arıyor, sonra kapatıyor. Telefon suyun dibinden çıktı.'],
      ['komiser', 'Bu sesi tanıyabilecek biri lazım. Ama kime dinletirsem o kişi de bir şey öğrenecek.'],
      [N, 'Kulaklığı çıkarıyorsun. Sesin her kelimesi, her duraklaması kafanın içinde dönüp duruyor.']],
      ipucu: 'Bir ses en iyi, onu yıllarca duyan biri tarafından tanınır. Ama dinleyen de korkabilir.',
      choices: [
        { t: '“Ece’ye dinletin. Yıllardır o sesi okuma provalarında duyuyor.”', to: 'g2e', set: 'ece_dinlesin' },
        { t: '“Sevim Hanım’a dinletin.”', to: 'g2s', set: 'sevim_dinlesin' },
        { t: '“Kimseye dinletmeyin. Bir sesle kimse tutuklanmaz.”', to: 'g2k', set: 'kaydi_dinledin' }] },

    g2e: { set: 'resmi_daire', mood: 'gece', on: ['ece', 'komiser'], lines: [
      [N, 'Bir saat sonra Ece geliyor; topuksuz ayakkabılar, rimelsiz gözler. Kulaklığı takıp kaydı dinliyor ve sonuna gelmeden çıkarıyor.'],
      ['ece', 'Nazlı Abla. En ağır sahnede böyle okur. Cümleyi bitirmeden durur, sonra son kelimeyi söyler.'],
      ['ece', 'Ama bunu mahkemede söylemem. Bir duraklamayla kimseyi yakmam. Sen de yakma.'],
      [N, 'Komiser defterine bir şey yazıyor. Ece kulaklığı masaya bırakıp sana bakmadan çıkıyor.']],
      next: 'g3' },

    g2s: { set: 'resmi_daire', mood: 'gece', on: ['sevim', 'komiser'], lines: [
      [N, 'Sevim Hanım gelip kaydı dinliyor. Eldivenlerini çıkarmamış.'],
      ['sevim', 'Ece. Kızın sesi bu. Fısıldarken hep böyle konuşur.'],
      [N, 'Kaydı bir daha istiyor. Bu sefer “Son vapurun kaptanı” kısmında gözlerini kapatıyor.'],
      ['sevim', 'Hayır. Yanıldım. Ece böyle durmaz, hızlı konuşur. Bu başka biri. Bilmiyorum.']],
      next: 'g3' },

    g2k: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      ['komiser', 'Haklısınız. Bir sesle kimse tutuklanmaz. Ama bir sesle bir kapı çalınır.'],
      [N, 'Komiser bilgisayarı kapatıyor. Kaydın son duraklaması kulağında kalıyor: bir cümlenin sonunda bekleyen kalem.']],
      next: 'g3' },

    g3: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Öğle üzeri Komiser seni Adli Tıp’a götürüyor. Koridor soğuk ve lavanta kokuyor; bir odadan alçak sesle bir radyo geliyor.'],
      [N, 'Doktor Selma Kıray elli yaşlarında, kısa saçlı, gözlüğünü alnına itmiş bir kadın. Raporu Komiser’e uzatıp sana bakıyor.'],
      [N, '“Önce kalp krizi” diyor, “sonra boğulma. Ölüm saati on bir buçukla on biri kırk beş arası. Midede çay var, alkol yok. Suya düştüğünde yaşıyordu; beş, belki on dakika.”'],
      [N, '“Tırnaklarının altında pas, yosun ve siyah, ince bir yün lifi var. Kaşmir olabilir. Biri ona sarılmış ya da o birine tutunmuş.”'],
      ['komiser', 'Bir şey daha soracaksanız şimdi sorun. Doktor Hanım’ın yirmi dakikası var.']],
      ipucu: 'Bir ceset üç şey anlatır: ne zaman, nasıl ve kimin dokunduğu.',
      choices: [
        { t: '“Bileğindeki morluklar?”', to: 'g3a', set: 'doktora_bilek', delil: 'bilek_izi', adim: 'v7_ses.doktor' },
        { t: '“Kesin saat verebilir misiniz?”', to: 'g3b', set: 'doktora_saat', adim: 'v7_ses.doktor' },
        { t: '“Ceplerinde ne vardı?”', to: 'g3c', set: 'doktora_cep', adim: 'v7_ses.doktor' }] },

    g3a: { set: 'hastane', mood: 'gece', lines: [
      [N, '“Sağ el” diyor doktor, “küçük ve ince parmaklı. Bir dakikaya yakın tutmuş. Bu kadar uzun tutan biri ya çekmeye çalışmıştır ya da bırakmamaya.”'],
      [N, '“Ama ıslak bir bilek tutulmaz” diye ekliyor. “Kayar.” Tersanede örtünün kenarından gördüğün dört küçük morluk gözünün önüne geliyor.', 'bilege_baktin']],
      next: 'g3d' },

    g3b: { set: 'hastane', mood: 'gece', lines: [
      [N, '“Kalbi on bir buçuk gibi sıkıştı” diyor doktor. “Suya on bir otuz beşle otuz sekiz arası düştü. On biri kırkta biri 112’yi aradıysa, düştüğü anı görmüştür.”'],
      [N, 'Biri onun düştüğünü gördü, iki dakika bekledi, sonra aradı ve kaçtı.']],
      next: 'g3d' },

    g3c: { set: 'hastane', mood: 'gece', lines: [
      [N, '“Cüzdan, anahtar, kör bir kurşun kalem, bir mendil” diyor doktor. “Bir de sağ cebinde kurumuş bir mandalina vardı. Birkaç günlük.”'],
      [N, '“Sol göğüs cebi suya düşmeden önce açılmış; düğmesi sağlam ama ilik değil. Cep boş.” Perşembe gecesi Fehime Teyze’nin eksik mandalinası Kaptan’ın cebine girmiş. Göğüs cebinde ne vardıysa, biri onu almış.']],
      next: 'g3d' },

    g3d: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Komiser doktorla odada kalıyor. Koridorda bir görevli elinde şeffaf bir poşetle sana yaklaşıyor; içinde ıslak bir kasket, bir cüzdan ve bir saat var.'],
      [N, '“Hayri Kaya’nın yakını mısınız? Şuraya bir imza, eşyaları teslim edelim. Kimse gelmedi, poşet dünden beri bende.”'],
      [N, 'Görevli kalemi uzatıp bekliyor. Poşetin içinde cüzdanın kenarından bir fotoğrafın köşesi görünüyor.']],
      soru: 'Görevli seni Kaptan’ın yakını sanıyor. Ne yapıyorsun?',
      ipucu: 'Bir ölünün eşyası kimin elinde kalırsa, onun hikâyesi de orada kalır.',
      choices: [
        { t: '“Yakını değilim.” Poşeti geri it.', to: 'g3e', set: 'v7_esya_ret' },
        { t: 'Düzeltmeden önce cüzdana bir bak.', to: 'g3e', set: 'v7_esya_bak' },
        { t: 'Kemal Usta’yı ara: “Usta, Kaptan’ın eşyaları burada.”', to: 'g3e', set: 'v7_esya_kemal' }] },

    g3e: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Görevli omuz silkip poşeti dolabına geri koyuyor. “Kimsesi yokmuş demek” diyor kendi kendine.', 'v7_esya_ret'],
      [N, 'Cüzdanın içinde solmuş bir fotoğraf var: Kadıköy iskelesinde, kucağında kocaman bir defterle bekleyen on yedi yaşında bir kız. Arkasında kurşun kalemle: “Rıza’nın kızı. 2003.”', 'v7_esya_bak'],
      [N, 'Fotoğrafı yerine koyup “Yakını değilim” diyorsun. Görevli sana tuhaf tuhaf bakıp poşeti kapatıyor.', 'v7_esya_bak'],
      [N, 'Kemal Usta ilk çalışta açıyor. Bir şey sormuyor. “Geliyorum” diyor. “Kasketini kurutmak lazım. Islak kasket çürür.”', 'v7_esya_kemal'],
      [N, 'Görevli poşeti dizinin üstüne koyup bekliyor. “Usta gelecekmiş” diyorsun. Görevli ilk kez rahatlıyor.', 'v7_esya_kemal']],
      next: 'g4' },

    g4: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Adli Tıp’ın kapısında Bora bekliyor. Babasının gri Alman arabasını kaldırımın yarısına park etmiş; yüzü üç gecedir uyumamış gibi.'],
      ['bora', 'Arabam tersanenin kamerasında, on birden on bir yirmi beşe kadar. Polis bana iki saat soru sordu. Sana anlatacağım, sonra hiç kimseye.'],
      ['bora', 'Kaptan’a para teklif ettim, on biri kırkı tanıklık etsin diye. Güldü. “Babana benzemiyorsun” dedi, “bu iyi bir şey. Parasız da söylerim.”'],
      ['bora', 'Senin aldığın paranın aynısıydı, biliyor musun? Aynı zarftan.', 'k4_bora_al'],
      [N, 'Bora cebinden sigara paketini çıkarıyor, sigara içmediğini hatırlayıp geri koyuyor.'],
      ['bora', 'On bir yirmi gibi kalasın dibine bir kadın geldi. Koyu, uzun palto, şemsiyesiz. Kısa, ince. Kalasta hiç ses çıkarmadan yürüdü, göğsüne bir dosya bastırıyordu.'],
      ['bora', 'Kaptan ona bir kâğıt uzattı, almadı. Sonra bana döndü. “Rıza’nın kızı geldi” dedi. “Sen git.” Ben de gittim.']],
      ipucu: 'Bora orada olduğunu söylüyor ve bir kadını gördüğünü. İnanırsan bir tanık kazanırsın; sıkıştırırsan bir yalanı yakalayabilirsin.',
      choices: [
        { t: '“Sana inanıyorum, Bora.”', to: 'g4a', set: 'boraya_inandin' },
        { t: '“On bir yirmi beşte çıkmışsın. Sonra geri döndün mü?”', to: 'g4a', set: 'borayi_sikistirdin' },
        { t: '“Bunu Komiser’e kendin anlat. Şimdi.”', to: 'g4a', set: 'bora_komisere', guven: { komiser: +1 } }] },

    g4a: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora başını sallıyor. “İlk kez biri inanıyor” diyor. Telefonunu çıkarıp sana gösteriyor: bütün bahis uygulamalarını silmiş.', 'boraya_inandin'],
      [N, 'Bora sana dik dik bakıyor. “Dönmedim” diyor. “Dönseydim belki hâlâ yaşardı. Bunu her gece düşüneceğim, sen merak etme.”', 'borayi_sikistirdin'],
      [N, 'Bora Adli Tıp’ın kapısına dönüp bakıyor. Derin bir nefes alıp içeri yürüyor.', 'bora_komisere'],
      [N, 'Telefonun titriyor. Ece yazıyor.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Bir kaldırım taşına oturup mesajları açıyorsun.']],
      ipucu: 'Ece bir şey biliyor. Ona ne sorduğun, sana ne kadarını söyleyeceğini belirler.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Ece yazıyor.', akis: [
        ['ece', 'haberleri gördün mü. kaptanı katil yapmaya hazırlanıyorlar'],
        ['ece', 'anahtar meselesinde beni korudun. bunu unutmadım', 'k2_ece_sakla'],
        ['ece', 'sana bir şey söyleyeceğim ama bir yere yazma'],
        { secenek: [
          { t: 'Yazmam. Söyle.', y: 1, cevap: [['ece', 'nazlı abla yirmi yıldır hiç topuklu giymedi'], ['ece', 'setlerde bile. sesi çıkmasın diye. hep düz taban']] },
          { t: 'Komiser’e söyle.', y: 0, cevap: [['ece', 'söyledim. dinledi. bir şey demedi']] },
          { t: 'Bilmek istemiyorum.', y: -1, cevap: [['ece', 'tamam. ben de söylemem']] }] },
        ['ece', 'pazar gecesi onu aradım. açmadı'],
        ['ece', 'gece birde geri aradı. sesi fısıltı gibiydi. ağlamış gibi değil. yorgun gibi'],
        { secenek: [
          { t: 'Ne dedi?', y: 1, cevap: [['ece', '“son vapurun kaptanı” dedi. “yirmi yıl bana bakmadı.” sonra kapattı']] },
          { t: 'Sonra konuşalım.', y: 0 }] }],
        sonucMetni: { iyi: 'Ece’nin son mesajı ekranda kalıyor. Okudukça kulağında o duraklama çınlıyor.', orta: 'Ece çevrimdışı oluyor.', kotu: 'Ece mesajları siliyor.' } },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'g5', sonuc: 'iyi', set: 'ece_tanik', guven: { ece: +1 } },
        { t: 'Ece’yle kısa yazıştın.', to: 'g5', set: 'ece_sus' }] },

    g5: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Akşamüstü siyah bir araba önünde duruyor. Arka cam iniyor; Sevim Hanım sana binmeni işaret ediyor.'],
      ['sevim', 'Polis Cemal’in çantasını bugün geri verdi. İçinden bu çıktı.'],
      [N, 'Avucunda eski, pirinç bir anahtar var. Halkasına solmuş, mavi bir kurdele bağlanmış.'],
      ['sevim', 'Bebek’teki evde yirmi yıldır kimsenin girmediği oda. Cemal’in odası. O defter oradaysa, kocamın kim olduğu da orada.'],
      ['sevim', 'Yalnız açmaya cesaretim yok. Polisle açmak da istemiyorum. Otuz iki yıl her şeyi başkalarının önünde yaşadım.']],
      ipucu: 'Sevim Hanım odanın kapısını seninle açmak istiyor. Komiser’i çağırırsan oda daha güvenli olur, ama Sevim daha yalnız.',
      choices: [
        { t: '“Birlikte açarız. Yarın gece.”', to: 'g5a', set: 'sevim_oda_evet' },
        { t: '“Komiser de gelsin. Bu bir delil olabilir.”', to: 'g5a', set: 'sevim_oda_komiser', guven: { komiser: +1 } },
        { t: '“Bunu yapamam, Sevim Hanım. Sizin odanız.”', to: 'g5a', set: 'sevim_oda_hayir' }] },

    g5a: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Yarın gece. Önce cenaze işleri. Hayri’nin cenazesi çarşamba; Karaköy’den vapurla Kadıköy’e götürecekler.', 'sevim_oda_evet'],
      ['sevim', 'Komiser. Peki. Belki haklısın. Polisin önünde ağlamam; belki iyi olur.', 'sevim_oda_komiser'],
      [N, 'Sevim anahtarı avucunda sıkıyor. “O zaman yalnız açarım” diyor. “Bir gün. Belki bu gece.”', 'sevim_oda_hayir'],
      [N, 'Sevim’in telefonu çalıyor. Dinliyor, kapatıyor ve sana dönüyor.'],
      ['sevim', 'Makinisti gözaltına almışlar. Metin’i. Kaptan’ın telefonunda parmak izleri çıkmış.']],
      next: 'g6' },

    g6: { set: 'resmi_daire', mood: 'gergin', on: ['komiser', 'yusuf'], lines: [
      [N, 'Emniyetin koridorunda Yusuf Reis bir sırada oturuyor; bastonu dizlerinin arasında, kasketi elinde. Seni görünce kalkmaya çalışıyor.'],
      ['yusuf', 'Oğlumu aldılar. Kaptan’ın telefonunu makine dairesinde şarj ederdi, izleri ondan. Ama pazar gecesi dokuzdan on ikiye nerede olduğunu söylemiyor.'],
      ['yusuf', 'Akşam sekizde fırından iki simit aldı. “Birine götüreceğim” dedi ve kızardı. Otuz iki yaşında adam kızardı.'],
      [N, 'Yusuf Reis kalkarken bastonu kayıyor. Bir eliyle duvara tutunuyor; yüzü bembeyaz, dudakları mor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Çıkaracağız onu.', y: 1, cevap: 'Allah razı olsun.' }, { t: '(sus)', y: 0 }, { t: 'Bir şey saklıyor.', y: -1, cevap: 'Oğlum bir şey saklıyorsa iyiliğinden saklar.' }] }],
      soru: 'Yusuf Reis’in başı dönüyor. Ne yapıyorsun?',
      ipucu: 'Yaşlı bir tayfa yardım istemez. Kimin uzattığını ise hiç unutmaz.',
      choices: [
        { t: 'Onu sıraya oturt, çay ocağından şekerli su getir.', to: 'g6b', set: 'v7_yusuf_su' },
        { t: 'Komiser’in kapısını yumrukla: “Doktor lazım!”', to: 'g6b', set: 'v7_yusuf_doktor' }] },

    g6b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser', 'yusuf'], lines: [
      [N, 'Suyu bir dikişte içiyor. Rengi yavaş yavaş geri geliyor. “Şeker koydun mu buna?” diyor. “Ben şeker atmam.” Yine de bardağı bırakmıyor.', 'v7_yusuf_su'],
      [N, 'Komiser kapıyı açıp bir bakışta anlıyor. Kendi sandalyesini koridora çıkarıp Yusuf Reis’i oturtuyor, bir memuru revire koşturuyor.', 'v7_yusuf_doktor'],
      [N, 'Komiser kapıdan başını uzatıyor. Yüzü yorgun ve bir şeye kızgın.', 'v7_yusuf_su'],
      ['komiser', 'Makinistiniz konuşmuyor. Ya beni kızdırmak istiyor ya da birini koruyor. Hangisi olduğunu bilen var mı burada?'],
      [N, 'Koridorun ucunda yaşlı bir adam öksürüyor; üstünde kapıcı önlüğü, elinde bir flaş bellek. Senin apartmanının kapıcısı Nurettin Efendi.'],
      [N, '“Kendim geldim” diyor. “Apartmanın kapısında kamera var. Pazar gecesi on biri on geçe biri gelmiş, on ikiyi on yedi geçeye kadar basamakta oturmuş. Zile basmamış.”']],
      next: 'g7kanit' },

    g7kanit: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser flaş belleği alıp sana dönüyor. “Bir şey gösterebilir misiniz?” diyor. “Kanıt lazım, his değil.”']],
      ipucu: 'Metin o gece neredeydi? Kamera bir şey gösterir, ama bir ayrıntı daha çok şey söyler.',
      oyun: { tur: 'kanit', kim: 'komiser', soru: 'Komiser’e Metin’in gecesini ne kanıtlar?', esyalar: [
        { id: 'kamera', ad: 'Kapıcının kaydı', t: 'Pazar gecesi 23.10 ile 00.17 arası, apartmanının kapısı.', sonuc: 'dogru', tepki: 'Komiser kaydı hızlı ileri sarıyor. Basamakta bir adam, kucağında bir poşet. On ikiyi on yedi geçe telefon çalıyor, adam koşarak çıkıyor.' },
        { id: 'simit', ad: 'Basamaktaki simit', t: 'Sabah kapının önünde bulduğun, bir ısırık alınmış soğuk bir simit.', sonuc: 'dogru', tepki: 'Komiser simide bakıyor, sonra kayda. On biri kırkta adam simidi ısırıp kendi kendine gülüyor. “Hasköy’de değilmiş” diyor.' },
        { id: 'sargi', ad: 'Metin’in sargısı', t: 'Kaptan’ı sudan çıkarırken kesilen avucu.', sonuc: 'yanlis', tepki: 'Komiser başını sallıyor. “Bu onun suya atladığını gösterir” diyor. “Suya kimin düştüğünü değil.”' },
        { id: 'fikret', ad: 'Fikret', t: 'Tek ayaklı martı. Pazar akşamı Karaköy’deydi.', sonuc: 'komik', tepki: 'Komiser bir an sana bakıyor. “Martının ifadesini almadık” diyor. “Gerekirse alırım. Şimdilik kayda bakalım.”' }],
        sonucMetni: { dogru: 'Komiser kaydı durduruyor. “Bırakın onu” diyor kapıdaki memura.', yanlis: 'Komiser kaydı yine de sonuna kadar izliyor ve başını sallıyor.', komik: 'Komiser kaydı açıyor. Gülümsemesini saklamaya çalışıyor.' } },
      choices: [
        { t: 'Metin’in gecesini kanıtladın.', to: 'g7', sonuc: 'dogru', set: 'metine_inandim', adim: 'v7_ses.metin', guven: { metin: +1 } },
        { t: 'Komiser kaydı kendisi izledi.', to: 'g7', set: 'metine_sordun' }] },

    g7: { set: 'resmi_daire', mood: 'gece', on: ['metin', 'yusuf'], lines: [
      [N, 'Bir saat sonra Metin koridora çıkıyor. Elindeki sargı yenilenmiş; babasının önünde durup başını eğiyor.'],
      ['yusuf', 'Kızardın diye mi söyleyemedin? Simit götürdüğünü?'],
      ['metin', 'Bazı şeyler haber olmasın istedim, baba.'],
      ['metin', 'Pazar gecesi kapında oturdum. Basamağa bir şey çizdim. Zile basmadım; seni uyandırmak istemedim. Belki de kapıyı açıp beni görmeni istemedim.', 'k6_opus'],
      ['metin', 'Pazar gecesi kapında oturdum. Kızgındın, biliyordum. Sana bir simit getirdim, o kadar. Zile basamadım.', 'k6_sor'],
      [N, 'Yusuf Reis bastonuyla oğlunun dizine hafifçe vuruyor. “Bir dahaki sefere basarsın zile” diyor.'],
      ['yusuf', 'Gazeteci bana şekerli su içirdi. Yetmiş yıldır kimse içiremedi.', 'v7_yusuf_su'],
      ['yusuf', 'Komiser bana kendi sandalyesini verdi. Bunu da bil.', 'v7_yusuf_doktor']],
      ipucu: 'Metin seni korumak için sustu. Ona ne dediğin, aranızdaki sessizliği büyütür ya da küçültür.',
      choices: [
        { t: 'Sargılı elini tut. “Bir dahaki sefere bas.”', to: 'g7b', set: 'v7_metin_el', guven: { metin: +1 } },
        { t: '“Susman az kalsın seni hapse sokuyordu.”', to: 'g7b', set: 'metine_sustun' }] },

    g7b: { set: 'sokak', mood: 'gece', on: ['metin', 'yusuf'], lines: [
      [N, 'Emniyetin önündeki çay ocağında üçünüz bir masaya oturuyorsunuz. Yusuf Reis tek şekerini tabağın kenarına diziyor, atmıyor.'],
      ['yusuf', 'Hayri pazar öğleden sonra beni bir daha aradı. “Yusuf” dedi, “bu gece Rıza’nın kızıyla konuşacağım. Sonra gazeteciyle.” Sesi iyiydi. Hafiflemiş gibiydi.'],
      ['yusuf', 'Yirmi iki yıl sonra hafiflemiş bir adam suya düşmez. Bunu kimse bana anlatamaz.'],
      [N, 'Metin sargılı elini masanın altına saklıyor. Babasının sözlerinin üstüne bir şey eklemiyor.'],
      ['metin', 'Kaptan’ı sudan ben çıkardım. Gözleri açıktı. Bir şeye kızgın gibi değildi. Şaşırmış gibiydi.'],
      [N, 'Yusuf Reis bastonunun çapasını avucunda çeviriyor. Gözü emniyetin ışıklı penceresinde; içeride Komiser hâlâ çalışıyor.']],
      ipucu: 'Yusuf Reis bir şeyden emin. Ona ne dediğin, son seferde onun nerede duracağını belirleyebilir.',
      choices: [
        { t: '“Reis, perşembe gecesi son seferde siz de gelin.”', to: 'g8', set: 'v7_yusuf_davet' },
        { t: '“Haklısınız. Hayri kendini atmadı.”', to: 'g8', set: 'v7_yusuf_hakli', guven: { metin: +1 } }] },

    g8: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yusuf Reis bastonunu yere vuruyor. “Gelirim” diyor. “Yirmi iki yıldır vapura binmedim. Bir kere daha binerim.”', 'v7_yusuf_davet'],
      [N, 'Gece on. Moda sahilinde, çakılların üstünde yürüyorsun. Biri yanına geliyor; düz tabanlı ayakkabılar çakıllarda hiç ses çıkarmıyor.'],
      ['nazli', 'Komiser bugün beni çağırdı. Mesajımı göstermişsin. Karaköy’de değilmişim, kameralar öyle diyor.', 'k7_goster'],
      ['nazli', 'Mesajımı aldın mı? Cevap yazmadın. Karaköy’de bekledim, biliyorsun.', 'k7_sakla'],
      ['nazli', 'Bana git demiştin. Gittim. Keşke gitme deseydin.', 'k6_git'],
      ['nazli', 'Gitme demiştin. Yine de gittim. Hep yaptığım gibi.', 'k6_gitme'],
      ['nazli', 'Sorumu cevapsız bıraktın. Ben de kendime sordum; cevap veremedim.', 'k6_cevapsiz'],
      [N, 'Nazlı paltosunun altına siyah, ince bir kazak giymiş. Elleri ceplerinde.'],
      ['nazli', 'Seni gördüm. Bankta oturuyordun. Tahtasında üç çizgi dumanlı bir vapur çiziliydi.'],
      [N, 'O çizim Kaptan’ın bankında, yıllardır orada; Nazlı onu çok önceden biliyor olabilir. Ama seni o bankta görmek için saçağın altında olması gerekirdi. Saçağın altında kimse yoktu.'],
      [N, 'Kaptan’ın cüzdanındaki fotoğraf aklına geliyor: iskelede defteriyle bekleyen on yedi yaşında bir kız. Şimdi karşında, elleri ceplerinde.', 'v7_esya_bak']],
      ipucu: 'Nazlı bir ayrıntıyla sana yaklaşıyor. Yüzüne söylersen kapanır; susarsan bir şey daha söyleyebilir.',
      choices: [
        { t: '“Saçağın altında kimse yoktu, Nazlı. Kamera da gördü.”', to: 'g8a', set: 'nazli_yalan_yuz', guven: { nazli: -1 } },
        { t: 'Bir şey deme. Yanında yürümeye devam et.', to: 'g8b', set: 'nazli_takip' }] },

    g8a: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı duruyor. Çakılların arasından bir taş alıp denize atıyor; taş sekmeden batıyor.'],
      ['nazli', 'Haklısın. Orada değildim. Hasköy’deydim. Korktum, yalan yazdım. Bu gece Komiser’e kendim söyleyeceğim. Her şeyi.'],
      [N, 'Sesinde ne öfke ne korku var. Yalnızca bir kararın düzlüğü.']],
      next: 'g8c' },

    g8b: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Sahilin sonuna kadar yan yana yürüyorsunuz. Nazlı bir bankın önünde durup paltosunun iç cebinden dört kez katlanmış bir kâğıt çıkarıyor, açmadan geri koyuyor.'],
      ['nazli', 'Kaptan bana bir kâğıt uzattı. Almadım. Sonra çok şey oldu.'],
      ['nazli', 'Bu gece Komiser’e gideceğim. Kendim, avukatsız. Bunu önce bir okura söylemek istedim.']],
      next: 'g8c' },

    g8c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Eve döndüğünde tavandan panonun tam üstüne su damlıyor. Üst kattaki Ayten Hanım çamaşır makinesini yine gece çalıştırmış.'],
      [N, 'Damlalar Kaptan Hayri’nin fotoğrafında birikiyor; yanındaki saatlerin mürekkebi yavaş yavaş akmaya başlamış.']],
      soru: 'Tavan panonun üstüne akıyor. Ne yapıyorsun?',
      ipucu: 'Panoda dört günün var. Neyi kurtardığın, neyi yeniden yazacağını belirler.',
      choices: [
        { t: 'Panoyu duvardan indir, mutfağa taşı.', to: 'g8d', set: 'v7_pano_kurtar' },
        { t: 'Yukarı çık, Ayten Hanım’ın kapısını çal.', to: 'g8d', set: 'v7_ust_kat' },
        { t: 'Altına bir tencere koy. Telefonu bekle.', to: 'g8d', set: 'v7_tencere' }] },

    g8d: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Panoyu mutfak masasına yatırıyorsun. Fotoğraflar kurtuluyor; yalnızca bir raptiye lavaboya düşüp kayboluyor.', 'v7_pano_kurtar'],
      [N, 'Ayten Hanım kapıyı bigudileriyle açıyor, özür dileyip makineyi kapatıyor ve eline bir tabak börek tutuşturuyor. Aşağı indiğinde panonun köşesi sırılsıklam.', 'v7_ust_kat'],
      [N, 'Tencereye düşen damlaların sesi odayı dolduruyor. Tık. Tık. Panonun köşesi ıslanmaya devam ediyor.', 'v7_tencere']],
      next: 'g9' },

    g9: { set: 'apartman', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Gece yarısına doğru Komiser arıyor. Sesi hiç bu kadar yorgun olmamıştı.'],
      ['komiser', 'Senarist saat on birde kendi geldi. Avukatsız. Bir saat yirmi dakika ifade verdi.'],
      ['komiser', 'Pazar gecesi Hasköy’deymiş. Kaptan ona perşembe gecesi Cemal’i kendisinin öldürdüğünü itiraf etmiş. Cemal 2003’teki parayı basın toplantısında açıklayacakmış.'],
      ['komiser', 'Motor durunca köşkten inip sürgülü kapıdan girmiş, vurmuş, mesajı kurmuş. Pazar gecesi itiraftan sonra kalasa çıkıp atlamış. Senarist bileğinden tutmuş, tutamamış, 112’yi aramış, korkup kaçmış.'],
      [N, 'Komiser bir an susuyor. Arkada bir yazıcının sesi var.'],
      ['komiser', 'İfadenin altına kendi el yazısıyla bir şey eklemiş: “Ölüler kendilerini savunamaz. Ben onu savundum; bu ifadeyle.” Savcı memnun. İki dosya, bir katil, bir intihar.'],
      ['komiser', 'Ben memnun değilim. Perşembe gecesi on biri otuz sekizde Kaptan köşkte telsizle bağırıyordu. Bunu ben görmedim. Ama biri gördü.'],
      [N, 'Sen gördün. Güvertede, halatı tutarken.', 'guvertede'],
      ['komiser', 'Siz bu ifadeye inanıyor musunuz? Dürüst olun. Gece yarısı kimse kayıt tutmuyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kendi mi gelmiş?', y: 0, cevap: 'Kendi. Kimse çağırmadan.' }, { t: 'İnanmıyorum.', y: 1, cevap: 'Ben de.' }, { t: 'Bitti o zaman.', y: -1, cevap: 'Savcıya göre öyle.' }] }],
      ipucu: 'Komiser yalnız. Ona ne söylediğin, yarın sabah kimin dosyasının açık kalacağını belirleyebilir.',
      choices: [
        { t: '“Hayır. Kaptan on biri otuz sekizde köşkteydi. Ben gördüm.”', to: 'g10', set: 'v7_ifade_yalan', if: 'guvertede', guven: { komiser: +1 } },
        { t: '“Hayır. Ölü bir adamı katil yapmak çok kolay.”', to: 'g10', set: 'v7_ifade_kolay', guven: { komiser: +1 } },
        { t: '“Bilmiyorum. Belki doğrudur.”', to: 'g10', set: 'v7_ifade_belki' }] },

    g10: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Telefonu kapatır kapatmaz Tarık Abi arıyor. Arkada haber masasının uğultusu var; bu saatte bile.'],
      [N, '“Savcılık açıklama yaptı” diyor. “Katil son vapurun kaptanıymış. Herkes bunu manşet yapacak. Bizim elimizde senin dört günün var. Ne yazıyoruz?”'],
      [N, '“Komiser’e söz verdin, biliyorum” diyor. “Ama savcı açıkladı. Artık herkes yazıyor. Sen de yaz.”', 'k4_anlasma'],
      [N, 'Ekranda rakip sitenin manşeti şimdiden yanıyor: “Son vapurun katili kaptan çıktı.” Altında Kaptan Hayri’nin kasketli, gülümseyen bir fotoğrafı var.'],
      [N, 'Kaptan perşembe gecesi köşkteydi. Pazar gecesi göğüs cebinde bir şey vardı ve biri onu aldı. Yine de bütün şehir aynı cümleyi kuruyor.']],
      soru: 'Tarık Abi’ye ne yazıyorsun?',
      ipucu: 'Herkesin yazdığını yazarsan sen de haklı çıkarsın, bir süre. Bir soru yazarsan yalnız kalırsın. Hiç yazmazsan sessizliğin de bir şey söyler.',
      choices: [
        { t: '“Manşet: Katil son vapurun kaptanı.”', to: 'g10a', set: 'k7_haber_hayri', guven: { komiser: -1 },
          buyuk: 'Kaptan Hayri’yi katil diye yazdın. Adın o manşetin altında.' },
        { t: '“Manşet bir soru olsun: Kaptan Hayri on biri otuzda neredeydi?”', to: 'g10b', set: 'k7_haber_soru',
          buyuk: 'Herkes kaptanı katil diye yazarken sen bir soru yazdın.' },
        { t: '“Bir şey yazmıyoruz, Abi. Henüz değil.”', to: 'g10c', set: 'k7_haber_yok', guven: { komiser: +1 },
          buyuk: 'Savcının hikâyesini yazmadın.' }] },

    g10a: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Yazıyı yarım saatte bitiriyorsun. Tarık Abi tek kelimesine dokunmadan yayımlıyor; bir saat içinde sitenin yılın en çok okunan yazısı oluyor.'],
      [N, 'Telefon susmuyor. Biri seni tebrik ediyor, biri teşekkür ediyor. Kemal Usta’dan tek bir mesaj geliyor: “Kaptan kimseyi öldürmedi.” Sonra telefonunu kapatıyor.'],
      [N, 'Bir mesaj daha geliyor Kemal Usta’dan: “Eşyalarını bugün beni çağırdın diye ben aldım. Keşke çağırmasaydın.”', 'v7_esya_kemal']],
      next: 'g11' },

    g10b: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Yazın kısa: yalnızca saatler ve bir soru. Tarık Abi “Kimse okumaz bunu” diyor, ama yayımlıyor.'],
      [N, 'Gece ikide yazının altına adsız bir yorum düşüyor: “Ben o gece güvertedeydim. Kaptan köşkten hiç inmedi.”']],
      next: 'g11' },

    g10c: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Tarık Abi uzun süre bir şey demiyor. “Pişman olacaksın” diyor sonunda, “ya da ben olacağım.” Telefonu kapatıyor.'],
      [N, 'Bütün sitelerin manşeti aynı. Seninki boş. Boşluğun da bir sesi var.'],
      [N, 'Kemal Usta’dan bir fotoğraf geliyor: kalorifer peteğinin üstünde kuruyan bir kasket. Altında tek kelime: “Sağ ol.”', 'v7_esya_kemal']],
      next: 'g11' },

    g11: { set: 'apartman', mood: 'gece', son: true, lines: [
      [N, 'Panonun önünde oturuyorsun. Kaptan Hayri’nin fotoğrafının yanına kırmızı kalemle bir saat yazıyorsun: 23.38. Köşkte, telsizin başında.'],
      [N, 'Islak köşedeki saatler dağılmış. Hepsini yeniden, bastırarak yazıyorsun; Ayten Hanım’ın böreği soğuyor.', 'v7_ust_kat'],
      [N, 'Islak köşedeki saatler dağılmış. Hepsini yeniden, bastırarak yazıyorsun. Tencere hâlâ tıkırdıyor.', 'v7_tencere'],
      [N, 'Kapının önünde, basamağın tebeşirle çizilmiş kenarında, dünden kalma bir simit duruyor. Kimse almamış.'],
      [N, 'Hayri’nin cenazesi çarşamba; Karaköy’den vapurla Kadıköy’e götürülecek. Komiser son bir şey söylemişti: “Kaptan’ın yırtık sayfası bulunamadı.”'],
      [N, 'Perşembe gecesi on biri otuzda Kaptan neredeydi? Ve o yırtık sayfa şimdi kimin cebinde?']],
      gelecek: 'Bir sahafın vitrininde sırtı boş bir kitap, bir manav tezgâhında uyanık bir göz ve bir kalem izi.' }
  }
};
