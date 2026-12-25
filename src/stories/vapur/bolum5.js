import { N } from '../_ortak.js';
import { komiser, suat } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 5: "Noktasız Mektup" (cumartesi)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: apartman/safak ve apartman/gece (Moda), sokak/gergin (Nişantaşı), avukat_burosu (Suat Demirel’in bürosu),
//   sokak/gece, vapur_guverte/gece (Karaköy’de mühürlü vapur), vapur/gece.
// KARAKTERLER: komiser, suat, sevim, bora, kemal, metin, nazli, hayri (telefonda).
// Büyük kararlar: k5_nazliya_soyle / k5_metine_soyle / k5_sakla (e8: Cemal’in 2003 itirafı kime),
//   k5_hayri_sakla / k5_hayri_komiser (e9: Kaptan’ın gece telefonu).
// Okunan önceki bayraklar: k4_anlasma, k4_yaz, k4_bora_al, k4_bora_ret, k3_hayri, k3_nazli, kapiyi_actin, komiseri_aradin.
// Mini oyunlar: g5kanit (Suat Bey’e kim olduğunu göster), g5cay (Kemal Usta’nın çayı). Süreli karar: e2.

export const cast = { komiser, suat };

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'v5_mektup', ad: 'Vapurdaki gazeteciye', alt: 'Ölü bir adam sana bir mektup bıraktı. Bugün açılıyor.',
      adimlar: [{ id: 'suat', ad: 'Suat Bey’e kim olduğunu göster' }, { id: 'soru', ad: 'Mektubun bir ayrıntısını sor' }, { id: 'cay', ad: 'Kemal Usta’nın çayını demle' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride sana biraz daha güveniyor.' } }],
  onceki: [
    ['Komiser’e söz verdin: izni olmadan tek satır yazmayacaksın.', 'k4_anlasma'],
    ['Komiser’in şartını reddettin. Kıyı Haber senin yazını bastı.', 'k4_yaz'],
    ['Bora’nın parasını aldın. Mektubu ona ilk sen söyleyeceksin.', 'k4_bora_al'],
    ['Bora’nın parasını geri ittin.', 'k4_bora_ret'],
    ['Gece yarısı Nazlı kapına romanını bıraktı: “Okuyunca bana bir cümle söyle.”']],
  nodes: {
    g5soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısına on var. Telefon çalıyor; ekranda kayıtlı olmayan bir numara.'],
      [N, 'Karşıdaki ses yaşlı ve yorgun. Arkada dalgaların bir tekneye vurduğunu duyuyorsun.'],
      [N, '“Rıza’nın hatırına” diyor ses, “bir kişiye bir şans vereceğim. Sonra sana her şeyi anlatacağım.”'],
      [N, 'On sekiz saat önce mühürlü bir zarfı açmıştın.']],
      next: 'e1' },

    e1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 5 · Noktasız Mektup', lines: [
      [N, 'Cumartesi, sabah altı. Romanın ilk bölümünü bitirdin; sayfalar yatağın üstüne dağılmış, çayın çoktan soğumuş.'],
      [N, 'Romanda bir kız her perşembe akşamı iskelede büyük bir defterle bekliyor. Babası vapurun kaptanı; kızını görünce düdüğü iki kere kısa çalıyor, “bir onun için.”'],
      [N, 'Kız babasına yolcuların hikâyelerini uydurup anlatıyor. Babası her hikâyenin sonuna nokta ile virgülü birlikte koyuyor: “Bunlar bitmez. Yalnızca durur.”'],
      [N, 'Romanın ilk cümlesi kalın harflerle duruyor: “Son vapur kimseyi beklemez.” Perşembe akşamı sana gelen e-postanın ilk cümlesiyle harfi harfine aynı.'],
      [N, 'Telefonu alıyorsun. Nazlı bir cümle istemişti. Bir tane.']],
      soru: 'Nazlı’ya hangi cümleyi yazıyorsun?',
      ipucu: 'Bir okurun cümlesi bir yazara çok şey söyler. Ve bazen yazarın kendini ele vermesine yol açar.',
      choices: [
        { t: '“İlk cümleyi bir yerden tanıyorum.”', to: 'e1b', set: 'cumle_ilk', delil: 'ilk_cumle', guven: { nazli: -1 } },
        { t: '“Babanız sizi her perşembe beklemiş.”', to: 'e1b', set: 'cumle_baba', guven: { nazli: +1 } },
        { t: 'Hiçbir şey yazma. Cümleyi kendine sakla.', to: 'e1b', set: 'cumle_yok' }] },

    e1b: { set: 'apartman', mood: 'safak', lines: [
      [N, 'Cevap bir dakika sonra geliyor: “Herkes bir yerden tanır. Babam onu her akşam söylerdi.” Ardından bir mesaj daha: “Yine de dikkatli okuyorsun.”', 'cumle_ilk'],
      [N, 'Cevap uzun süre gelmiyor. Sonra tek satır düşüyor: “Beklemedi. Beklediğini sandım. Romanı onun için yazdım.”', 'cumle_baba'],
      [N, 'Telefonu ters çevirip sayfaları topluyorsun. Bir cümle, yazanın değil, okuyanın olabilir.', 'cumle_yok'],
      [N, 'Saat dokuzda Nişantaşı’nda olman lazım. Mühürlü zarf Avukat Suat Demirel’in bürosunda, savcılıktan bir memurun ve Komiser’in önünde açılacak.']],
      next: 'e2' },

    e2: { set: 'sokak', mood: 'gergin', on: ['sevim'], lines: [
      [N, 'Nişantaşı’nda, avukatın binasının önünde muhabirler toplanmış. Biri seni tanıyınca bütün mikrofonlar sana dönüyor.'],
      [N, '“Cemal Ulubay’ı siz mi öldürdünüz?” “Zarfta ne var?” “Telefon neden sizin cebinizdeydi?” Flaşlar gözlerini alıyor.'],
      [N, 'Dün emniyetin kapısındakilerden ikisini tanıyorsun. Biri bugün merdivenin en üst basamağına çıkmış, yerini kimseye vermiyor.'],
      [N, 'Kalabalığın arasından Sevim Hanım geçiyor; siyah gözlük, siyah eldiven. Seni görünce bir an duruyor.'],
      [N, 'Bir mikrofon çenene dayanıyor. Bir şey söylersen akşam haberlerinde olacak.']],
      sure: 9, soru: 'Muhabirlere ne diyorsun?',
      ipucu: 'Konuşursan adını kendi ağzınla duyarlar. Susarsan başkalarının ağzından.',
      choices: [
        { t: 'Hiçbir şey söyleme, başını eğip içeri gir.', to: 'e2b', set: 'basina_sustun', varsayilan: true },
        { t: '“Ben tanığım, şüpheli değil. Gerçeği ben yazacağım.”', to: 'e2b', set: 'basina_konustun', if: 'k4_yaz' },
        { t: '“Ben tanığım, şüpheli değil.” Komiser’e verdiğin sözü unut.', to: 'e2b', set: 'basina_konustun', if: 'k4_anlasma', guven: { komiser: -1 } },
        { t: 'Sevim Hanım’ın kolunu tut, onunla birlikte gir.', to: 'e2b', set: 'sevimle_girdin' }] },

    e2b: { set: 'avukat_burosu', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Mikrofonların önünde iki cümle söylüyorsun. Kapı arkandan kapanırken flaşlar hâlâ patlıyor.', 'basina_konustun'],
      [N, 'Sevim Hanım koluna giriyor. Muhabirler ikinizi birlikte görünce bir an susuyor. İçeride Sevim merdivenden çıkacağını söyleyip kolunu bırakıyor.', 'sevimle_girdin'],
      [N, 'Kafesli asansörün kapısı kapanırken Bora son anda içeri dalıyor. Asansör gıcırdayarak kalkıyor, üçüncü katı geçiyor ve iki katın arasında duruyor.'],
      [N, 'Işık bir kez yanıp sönüyor. Bora iki eliyle kafese yapışıyor; alnında ter var.'],
      ['bora', 'Ben bu asansörden çocukken de korkardım. Babam beni buraya bırakır, yukarı tek başıma yollardı. “Erkek ol” derdi.'],
      ['bora', 'Bir şey söyle. Herhangi bir şey. Sesini duyayım.']],
      soru: 'Asansör iki katın arasında. Ne yapıyorsun?',
      ipucu: 'Korkmuş bir adam, kimin onu korkuttuğunu değil, kimin yanında kaldığını hatırlar.',
      choices: [
        { t: 'Ona dün yediğin en kötü simidi anlat.', to: 'e2c', set: 'v5_asansor_konus' },
        { t: 'Alarm düğmesine bas, kapıcıya seslen.', to: 'e2c', set: 'v5_asansor_alarm' },
        { t: '“Babanın mektubunu okuyacağım, Bora. Sakin ol.”', to: 'e2c', set: 'v5_asansor_mektup' }] },

    e2c: { set: 'avukat_burosu', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Anlatıyorsun: susamı tutmayan, bayat, bir martının bile geri çevirdiği bir simit. Bora önce dinlemiyor, sonra gülmeye başlıyor. Asansör sarsılıp yeniden kalkıyor.', 'v5_asansor_konus'],
      [N, 'Zil apartmanın dibinde çınlıyor. Kapıcı aşağıdan bağırıp bir kolu çeviriyor; asansör sarsılıp yeniden kalkıyor. Bora kafesi hâlâ bırakmıyor.', 'v5_asansor_alarm'],
      [N, 'Bora mektup kelimesini duyunca kafesi bırakıp sana bakıyor. Asansör yeniden kalktığında yüzünde korkudan başka bir şey var.', 'v5_asansor_mektup'],
      ['bora', 'Kimseye söyleme bunu. Asansörü diyorum.']],
      next: 'e3' },

    e3: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser', 'sevim', 'bora'], lines: [
      [N, 'Dördüncü kattasın. Büro eski ve sessiz; pencerenin önünde sarı bir kanarya, duvarda fırtınada bir vapurun yağlıboyası var.'],
      [N, 'Avukat Suat Demirel altmışlarında, ince gözlüklü, temkinli bir adam. Masasının üstünde kırmızı mumla mühürlenmiş bir zarf duruyor.'],
      [N, 'Masanın köşesinde bir bardak dolusu kalem var. Hepsinin gövdesinde “Ulubay Yapım”, kapağında “Son Vapur. Hazırlık.” yazıyor.'],
      [N, 'Karakolda imza attığın kalemin aynısı. Suat Bey bakışını yakalıyor: “Geçen ay bastırdı. Dizinin adını bana bile kalemle söyledi.”'],
      ['suat', 'Cemal Bey’in talimatı açık: zarf yalnızca vapurdaki gazetecinin önünde açılacak. Önce sizin o gazeteci olduğunuzu görmem lazım.'],
      [N, 'Komiser pencerenin önünde kollarını kavuşturmuş. Sevim Hanım deri koltukta dimdik oturuyor, Bora arkasında ayakta.']],
      next: 'g5kanit' },

    g5kanit: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['suat', 'komiser'], lines: [
      [N, 'Suat Bey gözlüğünü çıkarıp mendiliyle siliyor ve bekliyor.']],
      ipucu: 'Suat Bey bir kart değil, bir vapur görmek istiyor.',
      oyun: { tur: 'kanit', kim: 'suat', soru: 'Suat Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'eposta', ad: '21.12’deki e-posta', t: 'Perşembe akşamı seni son vapura çağıran isimsiz e-posta.', sonuc: 'dogru', tepki: 'Suat Bey ekrana eğiliyor. “Davet” diyor. “Size gelmiş. Demek muhatap sizsiniz.”' },
        { id: 'komiser', ad: 'Komiser Feride', t: 'Pencerenin önünde, kollarını kavuşturmuş. Seni vapurdan beri tanıyor.', sonuc: 'dogru', tepki: 'Komiser başını bir kere sallıyor. “Vapurdaydı” diyor. “Maalesef.” Suat Bey ilk kez gülümsüyor.' },
        { id: 'kart', ad: 'Kıyı Haber basın kartı', t: 'Plastiği çatlamış.', sonuc: 'yanlis', tepki: 'Suat Bey kartı ışığa tutuyor. “Bu bir gazete gösteriyor” diyor. “Bir vapur göstermiyor.”' },
        { id: 'manset', ad: 'Gazetedeki manşetin', t: '“Gazeteci gözaltında.” Altında fotoğrafın.', if: 'g4_gazete_toplandi', sonuc: 'komik', tepki: 'Suat Bey manşete bakıyor, sonra sana. “Şüpheli” diyor. “Buna inanırım.” Bora ilk kez gülüyor.' }],
        sonucMetni: { dogru: 'Suat Bey zarfı memura uzatıyor. “Açın” diyor.', yanlis: 'Suat Bey omuz silkip zarfı memura uzatıyor. “Tutanağa yazarız” diyor. “Şüpheyle.”', komik: 'Suat Bey zarfı memura uzatıyor. Gülümsemesi hemen kayboluyor.' } },
      choices: [
        { t: 'Suat Bey’e kim olduğunu gösterdin.', to: 'e3m', sonuc: 'dogru', set: 'g5_suat_inandi', adim: 'v5_mektup.suat' },
        { t: 'Suat Bey şüpheyle zarfı açtırdı.', to: 'e3m', set: 'g5_suat_suphe' }] },

    e3m: { set: 'avukat_burosu', mood: 'gergin', on: ['suat', 'komiser'], delil: 'cemal_mektup', lines: [
      [N, 'Memur mührü bir maket bıçağıyla kesiyor. İçinden bir otelin antetli kâğıdına yazılmış iki sayfa çıkıyor. Suat Bey sayfaları sana uzatıyor.'],
      ['suat', 'Sesli okuyun lütfen. Talimat böyle.'],
      [N, 'Bütün harfler büyük, satırlar eğri, tek bir noktalama işareti yok. Okumaya başlıyorsun: “IŞIKÇILAR İÇİN HAKLISIN PARALARI ÖDENECEK BUNU SUAT BEY YAPACAK.”'],
      [N, '“HER ŞEYİMİ RIZA ERK VAKFINA BIRAKIYORUM YARALANAN DENİZCİLER VE SET İŞÇİLERİ İÇİN İLK ADI KEMAL USTA ADINI BİLMİYORDUM SENİN DOSYANDA OKUDUM.”'],
      [N, 'İkinci sayfada yazı daha da eğriliyor. “2003 KASIM RIZA KAPTANIN ÖLDÜĞÜ GECE O VAPURDA BEN DE VARDIM ÇEKİM VARDI VAPURU BEN KİRALAMIŞTIM.”'],
      [N, '“KAPTAN SEFERİ KESELİM DEDİ BEN İKİ SAHNE DAHA DEDİM İKİNCİ KAPTANA PARA VERDİM KAPTAN KALKMASIN DEDİ KALKTI.”'],
      [N, '“KEMAL USTA İÇİN SÖYLE ONA BEN YÜZÜNE BAKAMADIM ÇÜNKÜ ELİNE BAKAMADIM.” Bu satırı okurken boğazın düğümleniyor; Kemal Usta’nın üç parmaklı eli gözünün önüne geliyor.'],
      [N, 'Sesin titriyor. Komiser pencereden dönüp sana bakıyor. Sevim Hanım’ın eldivenli eli koltuğun kenarını sıkıyor.'],
      [N, '“DİZİYİ YİNE BEN YAPACAĞIM ADI SON VAPUR OLACAK AMA HERKES BİLECEK BUNU SEN YAZACAKSIN NAZLIYA SÖYLEME ONA BEN SÖYLEYECEĞİM.” Altında imza yerine tek bir harf var: C.']],
      next: 'e3b' },

    e3b: { set: 'avukat_burosu', mood: 'gergin', on: ['sevim', 'bora', 'suat', 'komiser'], lines: [
      ['sevim', 'Bir kaptanı parayla öldürmüş. Bir sahne için. Ve otuz iki yıl her sabah benimle aynı masada kahvaltı etmiş.'],
      ['bora', 'Benim adım yok. Değil mi? Benim adım hiç geçmiyor.'],
      ['komiser', 'İkinci kaptan. Para alan ikinci kaptan. O gece Rıza Kaptan’ın yanında olan kişi kim?'],
      [N, 'Suat Bey bir an duraksıyor, sonra gözlüğünü yine çıkarıyor. Bu adam kötü haberi her seferinde temiz camla vermek istiyor.'],
      ['suat', 'Hayri Kaya. Şimdi o vapurun kaptanı.'],
      [N, 'Kaptan Hayri’nin dün gece köşkte sana anlattıkları aklına geliyor; “Ben ikinci kaptandım. Bir şey demedim.” Parayı söylememişti.', 'k3_hayri'],
      [N, 'Masada mektubun yanında başka kâğıtlar da duruyor: bir vasiyet taslağı ve Cemal’in yıllar içinde Suat Bey’e yazdığı notlar.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Üzgünüm.', y: 1, ifade: 'uzgun', cevap: 'Üzülme. Ben otuz iki yıl üzülmedim.' }, { t: '(sus)', y: 0 }, { t: 'Bilmiyor muydunuz?', y: -1, cevap: 'Bilseydim burada mı otururdum?' }] }],
      ipucu: 'Mektup bir şey söyledi. Masadaki öbür kâğıtlar başka bir şey söyleyebilir.',
      choices: [
        { t: 'Vasiyet taslağına bak.', to: 'e3t', set: 'taslak_gordun', adim: 'v5_mektup.soru' },
        { t: 'Cemal’in eski notlarını mektupla karşılaştır.', to: 'e3y', set: 'yazi_karsilastir', delil: 'noktali_virgul', adim: 'v5_mektup.soru' },
        { t: 'Suat Bey’e sor: “Nazlı’ya ne zaman söyleyecekti?”', to: 'e3n', set: 'nazliya_ne_zaman', adim: 'v5_mektup.soru' }] },

    e3t: { set: 'avukat_burosu', mood: 'gergin', on: ['suat'], lines: [
      [N, 'Taslağın dördüncü maddesinde “Mütevelli heyeti başkanı: Nazlı Erk” yazıyor. Sevim ve Bora’ya yalnızca oturdukları evler kalıyor.'],
      [N, 'Kenarda Cemal’in büyük harfleriyle bir not var: “NAZLI KABUL ETMEZ ISRAR ET.”'],
      ['suat', 'Bunu bana geçen ay söyledi. “Kabul etmeyecek” dedi, “ama sen ısrar et. Bana değil, babasına borçluyum.”']],
      next: 'e4' },

    e3y: { set: 'avukat_burosu', mood: 'gergin', on: ['suat'], lines: [
      [N, 'Suat Bey eski notları bir deste hâlinde önüne koyuyor. Yirmi iki yıl, yüzlerce not; hepsi büyük harf, hiçbirinde tek bir noktalama işareti yok.'],
      ['suat', 'Noktalamadan nefret ederdi. Bir keresinde noktalı virgül için “Ya bitir ya bitirme, ortası yok” dedi. Bir daha da kullanmadı.'],
      [N, 'Oysa perşembe gecesinin mesajında “kilitledim” kelimesinden sonra minicik, kıvrık bir noktalı virgül vardı. O mesajı Cemal Ulubay yazmadı.']],
      next: 'e4' },

    e3n: { set: 'avukat_burosu', mood: 'gergin', on: ['suat'], lines: [
      ['suat', 'Basın toplantısından önce. O sabah. “Önce ona söyleyeceğim, sonra herkese” dedi.'],
      ['suat', 'Perşembe akşamı bana telefon etti, vapura binmeden. “Bu gece vapurda söyleyeceğim” dedi. “Yüzüne.”'],
      [N, 'Demek ki perşembe gecesi Birinci Mevki’de Cemal birini bekliyordu ve ona bir şey söyleyecekti.']],
      next: 'e4' },

    e4: { set: 'avukat_burosu', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Suat Bey kâğıtları toplarken Sevim Hanım seni pencerenin önüne çağırıyor. Kanarya kafesinin içinde kıpırdamadan duruyor.'],
      ['sevim', '2003 kasımında bir gece Cemal sabaha karşı eve geldi. Sırılsıklamdı. Bir hafta hiç konuşmadı; ben de hiç sormadım.'],
      ['sevim', 'Eve kalın, kahverengi, deri kaplı bir defter getirdi. Sonra defter kayboldu. Evde onun yalnız girdiği, yirmi yıldır kilitli bir oda var.'],
      ['sevim', 'Anahtarı bende değil. Hiç olmadı. Ama o defteri bulursan bana söyle. Kocamın kim olduğunu otuz iki yıl sonra öğrenmek istiyorum.']],
      ipucu: 'Sevim Hanım sana bir oda gösterdi. Ona verdiğin söz, o odanın kapısını kimin açacağını belirler.',
      choices: [
        { t: '“Söz veriyorum. Bulursam ilk size söylerim.”', to: 'e5', set: 'sevime_soz' },
        { t: '“O defter polise gitmeli, Sevim Hanım.”', to: 'e5', set: 'sevime_ret', guven: { komiser: +1 } }] },

    e5: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Merdivende Bora seni bekliyor. Asansörü beklememiş; dört kat aşağı inip yeniden çıkmış gibi nefes nefese.'],
      ['bora', 'Asansörde beni oyaladın. Şimdi oyalama. Benim adım yoktu, değil mi?', 'v5_asansor_konus'],
      ['bora', 'Asansörde mektubu okuyacağını söyledin, okudun. Bir kere bile Bora yazmıyor, değil mi?', 'v5_asansor_mektup'],
      ['bora', 'Benim adım yoktu. Değil mi? Baştan sona okudun. Bir kere bile Bora yazmıyor.', 'v5_asansor_alarm'],
      ['bora', 'Parasını verdim, ilk bana söyleyecektin. Söyle. Beni bir şeyle suçlamış mı, korumuş mu?', 'k4_bora_al'],
      [N, 'Bora’nın gözleri kıpkırmızı. Babasının mektubunda kendi adını arayan bir adam; bulamamaktan bulmaktan daha çok korkuyor.']],
      ipucu: 'Doğruyu söylersen Bora yıkılır ama sana güvenir. Yalan söylersen bugün rahatlar.',
      choices: [
        { t: '“Adın yok, Bora. Hiç geçmiyor.”', to: 'e5a', set: 'bora_gercek' },
        { t: '“Adın geçmiyor ama seni korumak istediği belli.”', to: 'e5a', set: 'bora_yarim' }] },

    e5a: { set: 'sokak', mood: 'gergin', on: ['bora', 'komiser'], lines: [
      [N, 'Bora başını merdivenin tırabzanına yaslıyor. Uzun süre öyle duruyor, sonra gülmeye başlıyor; gülmesi ağlamaya karışıyor.', 'bora_gercek'],
      ['bora', 'Tabii. Hiç geçmez. Otuz bir yıl geçmedim ki.', 'bora_gercek'],
      [N, 'Bora sana inanmak istiyor; inanıyor da. Omuzları iniyor. “Korumak” diyor, kelimeyi ilk kez söylüyormuş gibi.', 'bora_yarim'],
      [N, 'Kapının önünde Komiser seni bekliyor. Muhabirler dağılmış; kaldırımda yalnızca bir simitçi ve onun tablasına konmuş bir güvercin var.'],
      ['komiser', 'Yürüyelim. Arabaya kadar. Size bir şey söyleyeceğim, sonra unutacaksınız.']],
      next: 'e6' },

    e6: { set: 'sokak', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Teşvikiye’nin ağaçlı sokaklarında yürüyorsunuz. Komiser ellerini paltosunun ceplerine sokmuş, kasketini gözüne indirmiş.'],
      ['komiser', 'Kaptan Hayri dün akşam emniyete geldi. İfadesini değiştirmek istediğini söyledi. Masaya oturdu, kalemi aldı.'],
      ['komiser', 'Sonra kalemi bıraktı. “Bir haftaya kadar” dedi. “Önce bir kişiyle konuşmam lazım.” Kimle, söylemedi.'],
      [N, 'Komiser durup sana dönüyor. Sokak lambasının ışığı kasketinin siperinde parlıyor.'],
      ['komiser', 'Bana bir şey söyleyecekseniz şimdi söyleyin. Sonra geç olur. Bu işte hep geç olur.']],
      ipucu: 'Komiser bir isim bekliyor. Kimin adını verdiğin, Komiser’in kime bakacağını belirler.',
      choices: [
        { t: '“Kaptan bana da bir hafta istedi. Rıza’nın kızına bir şans borçluymuş.”', to: 'e6b', set: 'komiserle_yurudun', if: 'k3_hayri', guven: { komiser: +1 } },
        { t: '“Nazlı Erk. Rıza Kaptan’ın kızı. Kaptan onunla konuşmak istiyor olabilir.”', to: 'e6b', set: 'komiserle_yurudun', guven: { komiser: +1, nazli: -1 } },
        { t: '“Söyleyecek bir şeyim yok.” Yalnız yürümeye devam et.', to: 'e6b', set: 'tek_yurudun' }] },

    e6b: { set: 'sokak', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser bir süre bir şey demiyor, sonra başını sallıyor. “Bir kişiye bir şans” diyor. “Bu cümleyi bir kaptan kurmaz. Bir yazar kurar.”', 'komiserle_yurudun'],
      [N, 'Komiser omuz silkiyor. “Peki” diyor. “Ben de size bir şey söylemedim o zaman.” Ama yürümeye yanında devam ediyor.', 'tek_yurudun'],
      [N, 'Arabası köşede, eski bir beyaz sedan. Komiser kapıyı açıp sana Karaköy’e kadar binmeni işaret ediyor. Arabada naftalin ve soğuk kahve kokusu var.'],
      ['komiser', 'Yirmi yıldır cinayet bakıyorum. Çoğu katil öfkeyle öldürür, sonra ne yapacağını bilemez. Bu katil bir mesaj kurdu, bir telefonu sizin cebinize koydu, bir saat seçti.'],
      ['komiser', 'Bu cinayeti biri yazmış. Sahne sahne. Size soruyorum: sizce kim yazar böyle?'],
      [N, 'Köprünün ışıkları ön camda kayıyor. Komiser yola bakıyor ama cevabını bekliyor.']],
      ipucu: 'Komiser bir isim istemiyor, bir düşünce istiyor. Ne söylediğin, ona neyi aratacağını belirler.',
      choices: [
        { t: '“Her cümlenin sonuna işaret koyan biri.”', to: 'e7', set: 'v5_komiser_isaret', guven: { komiser: +1 } },
        { t: '“Bir yapımcı. Bir sahne. Belki hiç ölmedi.”', to: 'e7', set: 'v5_komiser_sahne' },
        { t: '“Bilmiyorum. Henüz.”', to: 'e7', set: 'v5_komiser_bilmem' }] },

    e7: { set: 'vapur_guverte', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Komiser kısa bir süre sana bakıyor. “Ben de öyle düşünüyorum” diyor. Karaköy’de seni indirip gidiyor.', 'v5_komiser_isaret'],
      [N, 'Komiser kısa bir süre susuyor. “Bilmemek iyidir” diyor. “Bilen erken konuşur.” Karaköy’de seni indirip gidiyor.', 'v5_komiser_bilmem'],
      [N, 'Komiser gülüyor, bu davada ilk kez. “Ölüler sahne yapmaz” diyor. “Ama yaşayanlar ölüleri sahneye koyar.”', 'v5_komiser_sahne'],
      [N, 'Akşamüstü Karaköy’desin. Nilüfer Hanım iskelede, polis mührüyle yatıyor. Kemal Usta iskele babasının dibine bir tabure çekmiş, termosundan çay dolduruyor.'],
      [N, 'Kemal Usta’nın önünde bir zabıta memuru dikiliyor, elinde makbuz defteri. “Amca, iskelede izinsiz çay satılmaz. Tabureyi kaldır” diyor.'],
      ['kemal', 'Satmıyorum ki. Veriyorum. Kırk yıldır bu vapurun çayını ben koyarım.'],
      [N, 'Memur makbuzun kapağını açıyor. Kemal Usta üç parmaklı eliyle termosu dizine bastırmış, kalkmıyor.']],
      soru: 'Zabıta Kemal Usta’ya ceza yazmak üzere. Ne yapıyorsun?',
      ipucu: 'Bir bardak çay kimin yanında durduğunu gösterir. Kemal Usta bunu sayar.',
      choices: [
        { t: 'Bir bardak al, memura uzat: “Ben ısmarladım.”', to: 'e7c', set: 'v5_kemal_savun' },
        { t: 'Basın kartını göster: “Bunu da yazarım ama.”', to: 'e7c', set: 'v5_kemal_kart' },
        { t: 'Karışma. Kemal Usta halleder.', to: 'e7c', set: 'v5_kemal_birak' }] },

    e7c: { set: 'vapur_guverte', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Memur bardağa bakıyor, sonra mühürlü vapura. Çayı alıp bir dikişte içiyor ve makbuzu kapatıyor. “Yarın burada görmeyeyim” diyor, yarın da geleceğini bile bile.', 'v5_kemal_savun'],
      [N, 'Memur kartına bakıp yüzünü buruşturuyor. Makbuzu kapatıp uzaklaşıyor. Kemal Usta arkasından “Gazeteci korkusu” diye homurdanıyor, ama memnun.', 'v5_kemal_kart'],
      [N, 'Kemal Usta tabureden kalkıp iskele babasının üstüne oturuyor. “Tabure benim değil, bu demir benim” diyor. Memur makbuzu yazıp gidiyor.', 'v5_kemal_birak']],
      next: 'e7d' },

    e7d: { set: 'vapur_guverte', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Babanın yanındaki bankın tahtasına biri çakıyla üç çizgi dumanlı bir vapur çizmiş. Çizgilerin içi yıllardır kararmış.'],
      ['kemal', 'Onu Hayri çizdi. Karısı öldüğü kış. Akşamları burada oturur, vapura bakardı.'],
      [N, 'Kemal Usta taburenin yanına bir demlik, bir semaver ve bir kutu kuru çay koyuyor. Sana bakıp kaşını kaldırıyor.'],
      ['kemal', 'Bugün sen demle. Ben bakayım. Kural basit, ama herkes bir yerini şaşırır.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Fotoğrafını çekeyim.', y: 0, cevap: 'Çek. O da bir hatıra.' }, { t: '(sus)', y: 0 }, { t: 'Siz de çizer misiniz?', y: 1, cevap: 'Ben çay koyarım. Herkesin işi ayrı.' }] }],
      next: 'g5cay' },

    g5cay: { set: 'vapur_guverte', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Kemal Usta kollarını kavuşturup izliyor. Üç parmaklı eli dizinin üstünde.']],
      ipucu: 'Önce ısıt, sonra koy. Önce demle, sonra sula.',
      oyun: { tur: 'sira', soru: 'Kemal Usta’nın çayını sırayla demle.', hata: 3,
        kartlar: ['Demliği kaynar suyla ısıt', 'Kuru çayı demliğe koy', 'Üstüne kaynar su dök', 'Altını kıs, on beş dakika bekle', 'Bardağa önce demi koy', 'Üstünü sudan tamamla'],
        sonucMetni: { dogru: 'Kemal Usta ince belliyi ışığa tutuyor. Tavşan kanı. İkinci bardağı da sana dolduruyor.', yanlis: 'Kemal Usta bardağa bakıyor. “Muslukçu” diyor, ama gülümseyerek. Bardağı yine de içiyor.' } },
      choices: [
        { t: 'Çayı doğru demledin.', to: 'e7m', sonuc: 'dogru', set: 'g5_cay_dogru', adim: 'v5_mektup.cay' },
        { t: 'Çay biraz karıştı.', to: 'e7m', set: 'g5_cay_karisik' }] },

    e7m: { set: 'vapur_guverte', mood: 'gece', on: ['kemal', 'metin', 'hayri'], lines: [
      [N, 'Kemal Usta’ya mektubu anlatıyorsun: vakfı, ilk adın onunki olduğunu. Kemal Usta bardağı tabağına bırakıp uzun süre hiçbir şey demiyor.'],
      ['kemal', 'On altı yıl yüzüme bakmadı. Adımı da bilmiyormuş. Bir dosyada okumuş.'],
      ['kemal', 'Neyse. Ölünün arkasından konuşulmaz. Ama çayını da koymam artık.'],
      ['kemal', 'Zabıtaya bir bardak uzattın ya. Kırk yıldır ilk kez biri benim yerime ısmarladı.', 'v5_kemal_savun'],
      [N, 'Köşkün camında bir siluet kıpırdıyor. Kaptan Hayri mühürlü vapurunun köşkünde, direğin dibinde oturuyor; her akşam bir saat böyle oturduğunu Kemal Usta söylüyor.'],
      [N, 'Makine dairesinin kapağı açılıyor ve Metin başını uzatıyor. Polis motoru mühürlemiş ama sintine pompalarını her gün çalıştırmasına izin vermiş.'],
      ['metin', 'Vapur su alır. Mühür suyu durdurmuyor. Gel, bir çay da ben içeyim.']],
      next: 'e8' },

    e8: { set: 'vapur_guverte', mood: 'gece', on: ['metin', 'kemal'], lines: [
      [N, 'Metin yanına oturuyor. Kemal Usta termosunu alıp iskelenin öbür ucuna, kendi babasının dibine çekiliyor; ikinizi baş başa bırakıyor.'],
      [N, 'Cemal’in mektubu montunun cebinde duruyor. Suat Bey sana bir fotokopisini vermişti. “NAZLIYA SÖYLEME ONA BEN SÖYLEYECEĞİM.” Cemal artık hiçbir şey söyleyemeyecek.'],
      [N, 'Nazlı babasının nasıl öldüğünü bilmiyor. Metin o gece on yaşında, köşkün merdivenindeydi. Kaptan Hayri parayı almıştı ve şu an yukarıda oturuyor.'],
      ['metin', 'Yüzünden bir şey var. Mektupta bir şey var, değil mi? Anlatmak zorunda değilsin.']],
      soru: 'Cemal’in itirafını kime anlatacaksın?',
      ipucu: 'Bu gerçek birinin elinde bir yara, birinin elinde bir silah olabilir. Kime verdiğin, sonra kimin ne yapacağını belirler.',
      choices: [
        { t: 'Nazlı’yı ara. Babasının nasıl öldüğünü bilmeye hakkı var.', to: 'e8a', set: 'k5_nazliya_soyle', guven: { nazli: +1 },
          buyuk: 'Nazlı’ya babasının nasıl öldüğünü sen söyledin.' },
        { t: 'Metin’e anlat. O gece o da oradaydı.', to: 'e8b', set: 'k5_metine_soyle', guven: { metin: +1 },
          buyuk: 'Cemal’in itirafını Metin’e anlattın. Nazlı’ya söylemedin.' },
        { t: 'Kimseye anlatma. Mektup sende kalsın.', to: 'e8c', set: 'k5_sakla',
          buyuk: 'Cemal’in itirafını kimseye anlatmadın.' }] },

    e8a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'İskelenin ucuna yürüyüp Nazlı’yı arıyorsun. İlk çalışta açıyor; arkada daktilo sesi var, sonra susuyor.'],
      [N, 'Ona her şeyi anlatıyorsun: gece çekimini, “iki sahne daha” denen anı, ikinci kaptana verilen zarfı. Hattın öbür ucunda tek bir ses yok.'],
      ['nazli', 'Yirmi yıl. Yirmi yıl her gün yüzüne baktım. O da bana baktı ve “Nazlı, yarın adını koyarız” dedi.'],
      ['nazli', 'Bir de yirmi yıldır bana bakamayan bir adam var. Şimdi neden bakamadığını biliyorum.'],
      [N, 'Telefonu kapatıyor. Başını kaldırınca köşkün camındaki siluetin sana baktığını görüyorsun.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Çok üzgünüm.', y: 1, cevap: 'Teşekkür ederim. Yine de.' }, { t: '(sus)', y: 0 }, { t: 'Siz bilmiyor muydunuz?', y: -1, cevap: 'Bilseydim ona yirmi yıl çay koyar mıydım?' }] }],
      next: 'e9' },

    e8b: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin’e mektubu anlatıyorsun. Dinlerken elindeki bardağı o kadar sıkıyor ki ince belli çatlayacak gibi.'],
      ['metin', 'Uzun paltolu bir adam. Genç. O gece köşke girip çıktı, iki kere. Babam onu kalasta yakaladı, bir yumruk attı. Ben gördüm.'],
      ['metin', 'Babam bana “unut” dedi. Ben de unuttum. On altı yıl o adamın salonunun kaloriferini yaktım ve unuttum.'],
      [N, 'Bardağı bırakıp ellerine bakıyor. Gres yok; ama sanki hâlâ bir şey var.']],
      next: 'e9' },

    e8c: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, '“Bir şey yok” diyorsun. Metin başını sallıyor; inanmıyor ama zorlamıyor.'],
      ['metin', 'Peki. Al şunu. Makine dairesinin yedek anahtarı. Bir gün lazım olur. Bu vapurda kapılar hep yanlış zamanda kilitlenir.'],
      [N, 'Avucuna tahta bir martı anahtarlığına takılı pirinç bir anahtar bırakıyor. Martının tek ayağı var.']],
      next: 'e9' },

    e9: { set: 'apartman', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Gece yarısına on var. Moda’daki evinde panonun önünde oturuyorsun. Telefon çalıyor; kayıtlı olmayan bir numara.'],
      ['hayri', 'Benim. Hayri. Numaranı Kemal’den aldım. Kimse bilmesin istiyorum.'],
      ['hayri', 'Perşembe gecesi köşkten bir şey gördüm. Yazdım, sonra o sayfayı yırttım. Çay döktüm dedim. Yalan söyledim.'],
      ['hayri', 'Yirmi iki yıl önce parayı ben aldım. Rıza Kaptan zarfı cebimde gördü, bir şey demedi. Ben de bir şey demedim.'],
      [N, 'Hattın öbür ucunda bir tekneye vuran dalgaların sesi var. Kaptan hâlâ vapurunda.'],
      ['hayri', 'Vapuru yarın akşam Hasköy tersanesine çekecekler, bakıma. Yarın gece yarısı Karaköy’de ol, kalasın başında. Sana her şeyi anlatacağım.'],
      ['hayri', 'Ama önce Rıza’nın hatırına bir kişiye bir şans vereceğim. Bunu kimseye söyleme. Komiser’e de.']],
      soru: 'Kaptan’a ne diyorsun?',
      ipucu: 'Kaptan bir sır istiyor. Sırrı tutarsan ona güvenirsin. Tutmazsan onu korursun, belki.',
      choices: [
        { t: '“Söz. Yarın gece yarısı kalasın başındayım. Kimseye söylemeyeceğim.”', to: 'e9a', set: 'k5_hayri_sakla',
          buyuk: 'Kaptan’ın sırrını tuttun. Komiser bu geceyi bilmeyecek.' },
        { t: '“Kaptanım, bunu Komiser’e söyleyeceğim. Kimseyle yalnız buluşmayın.”', to: 'e9b', set: 'k5_hayri_komiser', guven: { komiser: +1 },
          buyuk: 'Kaptan’ın telefonunu Komiser’e anlatacaksın.' }] },

    e9a: { set: 'apartman', mood: 'gece', on: ['hayri'], lines: [
      ['hayri', 'Sağ ol. Rıza da öyle derdi: son vapur kimseyi beklemez. Ama ben bekleyeceğim.'],
      [N, 'Kaptan telefonu kapatıyor. Panonun ortasındaki boşluğa küçük bir kâğıt iğneliyorsun: “Pazar. 00.00. Karaköy. Kalas.”']],
      next: 'e10' },

    e9b: { set: 'apartman', mood: 'gece', on: ['hayri', 'komiser'], lines: [
      ['hayri', 'Söyle. Ama bana bir gün ver. Bir kişiye bir şans, sonra hepinize her şey.'],
      [N, 'Kaptan telefonu kapatıyor. Hemen Komiser’i arıyorsun; ikinci çalışta açıyor, sesi uykulu ama hızlı.'],
      ['komiser', 'Hasköy mü? Yarın akşam oraya bir memur gönderirim. Kaptan istemese de. Siz de evde kalın, kalasın başında falan beklemeyin.']],
      next: 'e10' },

    e10: { set: 'apartman', mood: 'gece', son: true, on: ['nazli'], lines: [
      [N, 'Telefon bir kez daha titriyor. Ekranda “N” yazıyor; Nazlı’yı dün gece öyle kaydetmiştin.'],
      [N, '“Kaptan Hayri bu gece beni aradı. Yarın görüşmek istiyor. Gitmeli miyim; sen olsan gider miydin?”'],
      [N, 'Mesajın ortasında, “miyim” kelimesinden sonra, minicik, kıvrık bir işaret duruyor. Noktalı virgül.'],
      [N, 'Cemal’in mektubunda tek bir noktalama işareti yoktu. Perşembe gecesinin mesajında vardı. Bu gece Nazlı’nın mesajında da var.'],
      [N, 'Bir cevap yazıyorsun, siliyorsun. Bir daha yazıyorsun. Saat gece yarısını geçiyor.'],
      [N, 'Panonun ortasındaki kâğıda bakıyorsun. Yirmi dört saat sonra Karaköy’de bir kalasın başında olacaksın. Ondan önce biri Kaptan’la konuşacak.']],
      gelecek: 'Kuzguncuk’ta yaşlı bir tayfa yirmi iki yıl önceki gecenin son sözlerini hatırlıyor. Ve bir kalasın başında biri gelmeyecek.' }
  }
};
