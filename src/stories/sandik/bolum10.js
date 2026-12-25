import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Sandıktan Babam Çıktı · Bölüm 10: "Sandık"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Sabah altıda kayıp kimlik, brandası kalkmış kepçe, Kuzguncuk İlkokulu'nda sandık, hayalet seçmen ya da Selçuk, çınarın altında mektup, sayım.
// Büyük kararlar: k10_hayalet_dur / k10_hayalet_sus (j1h, liste temizlenmediyse) ya da k10_selcuk_konus / k10_selcuk_gonder (j1s),
// k10_son_* (j_kazan / j_berabere / j_kaybet; yalnızca açılmış sonlar).
// Sayım: k9_para_sakla → kaybet; hayaletler düştüyse (k6_itiraz_resmi / k10_hayalet_dur) oy>=4 kazan, oy>=2 berabere; düşmediyse oy>=5 kazan, oy>=3 berabere.

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  gorevler: [
    { id: 's10_sandik', ad: 'Sandık günü', alt: 'Sabah altıdan akşam beşe kadar. Babanı sandığa, oyları sayıma götür.',
      adimlar: [{ id: 'kimlik', ad: 'Babanın kimliğini bul' }, { id: 'sandik', ad: 'Sandık başında hileye izin verme' }, { id: 'anket', ad: 'Çıkış anketini sırala' }], gerek: 2,
      odul: { guven: { baba: +1 }, not: 'Baban oyunu attıktan sonra sandığın üstüne bir kez, bir zarfın üstüne vurur gibi vurdu.' } }],
  onceki: [
    ['Yasaktan yarım saat önce her şeyi internete verdin.', 'k9_yayin_hepsi'],
    ['Videoyu yayınlamadın; her şey pazartesi savcılığa gidecek.', 'k9_yayin_resmi'],
    ['Semih’in videosunu sildirdin; sandığa yalnızca babanın yüzü kaldı.', 'k9_yayin_yok'],
    ['Murat’ın parası hâlâ dolabında.', 'k9_para_sakla'],
    ['Son geceyi bostanda Oğuz’un yanında geçirdin.', 'k9_gece_oguz'],
    ['Son geceyi Deniz’le bankta geçirdin.', 'k9_gece_deniz'],
    ['Son gece eve, ailenin yanına döndün.', 'k9_gece_aile']],
  nodes: {
    g10soguk: { set: 'okul', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam beşte bir ilkokul sınıfında üç sandık bir sıranın üstüne dizilmiş. Sınıfın, koridorun ve bahçenin her yeri dolu.'],
      [N, 'Bir masanın başında Ayşen Hanım bir zarfı açıp içindeki pusulayı ışığa tutuyor ve yüksek sesle okuyor.'],
      [N, 'Pencerenin dışında bostanın incir ağacının tepesi görünüyor. Sokağın sonunda sarı bir kepçe bekliyor.'],
      [N, 'O sınıfa gelmeden önce babanın kimliğini bulman gerekiyor.']],
      next: 'j0' },

    j0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 10 · Sandık', on: ['tahsin', 'nuran'], lines: [
      [N, 'Pazar sabahı altıda baban kapıda duruyor. Kravatı bağlı, postacı yeleği üstünde, teslim defteri koltuğunun altında.'],
      [N, 'Annen arkasında boş bir tepsiyle bekliyor. Sandık günü propaganda yasak; tepsi de yasak sayılır mı diye bütün gece düşünmüş.'],
      ['nuran', 'Boş tepsi propaganda değildir. Ben de boş elle gitmem.'],
      [N, 'Kırk adım sonra baban duruyor. Ceketinin cebini yokluyor, sonra pantolonunu, sonra defterin arasını.'],
      ['tahsin', 'Kimliğim yok. Kimliksiz oy verilmez. Otuz sekiz yıl kimseye kimliksiz zarf vermedim.'],
      [N, 'Sesi sakin, fazla sakin. Kırk adım geri dönüyorsunuz.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haklısın anne.', y: 1, cevap: 'Biliyorum.' }, { t: '(gülümse)', y: 0 }] }, { satir: 4, secenekler: [{ t: 'Buluruz baba.', y: 1, cevap: 'Bulursun. Sen bulursun.' }, { t: '(sakin ol)', y: 0 }] }],
      next: 'g10ara' },

    g10ara: { set: 'kuzguncuk_oda', lines: [
      [N, 'Evde baban mutfağın ortasında duruyor, annen bütün çekmeceleri açıyor. Sen salona geçiyorsun.']],
      ipucu: 'Baban dün gece mektubu yazarken kâğıdı nereden almıştı?',
      oyun: { tur: 'ara', soru: 'Babanın kimliğini bul.', gerek: 1, hak: 3,
        noktalar: [
          { yer: 'sandik', ad: 'Ahşap raf', t: 'Ahşap rafta annenin küçük çeyiz sandığı duruyor. Dantelli kâğıtların arasında babanın kimliği var; dün gece mektup kâğıdını alırken bırakmış.' },
          { yer: 'kilim', ad: 'Kırmızı abajur', bos: true, t: 'Kırmızı abajurun dibinde bir düğme ve Semih’in kâğıttan bıyığı.' },
          { yer: 'tablo', ad: 'Duvardaki tablo', bos: true, t: 'Tablonun arkasında yalnızca bir örümcek ağı. Örümcek de oy vermiyor.' },
          { yer: 'afis', ad: 'Lambader', bos: true, t: 'Lambaderin dibine yamalı bir afiş dayanmış, babanın yüzü. Kimlik değil ama kimlik kadar baban.' },
          { yer: 'kiris', ad: 'Duvar lambası', bos: true, t: 'Duvar lambasının üstünde unutulmuş bir yılbaşı süsü. Kimse oraya kimlik koymaz.' }],
        sonucMetni: { tamam: 'Kimliği babana uzatıyorsun. Baban kimliğe, sonra sana bakıyor. “Postacı unutmaz” diyor. “Postacı bazen bırakır.”', eksik: 'Annen kimliği buzdolabının üstünde, şeker kavanozunun altında buluyor. “Her şey orada” diyor.' } },
      choices: [
        { t: 'Kimliği buldun.', to: 'j0a', sonuc: 'tamam', adim: 's10_sandik.kimlik', set: 'g10_kimlik_sen', guven: { baba: +1 } },
        { t: 'Kimliği annen buldu.', to: 'j0a', set: 'g10_kimlik_anne', guven: { anne: +1 } }] },

    j0a: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Kapıdan ikinci kez çıkarken baban duvardaki askıda asılı postacı çantasına bakıyor. Otuz sekiz yıl her sabah o çantayı almış.'],
      ['tahsin', 'Alayım mı? Bugün teslim edecek bir şeyim yok. Bir mektup var, o da cebimde.'],
      ['nuran', 'Al Tahsin. Çantasız gidersen yolu şaşırırsın.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne!', y: 0, cevap: 'Ne? Doğru söylüyorum.' }, { t: 'Haha.', y: 1 }] }],
      ipucu: 'Bir postacı çantasız mı gider sandığa, aday olarak mı?',
      choices: [
        { t: '“Çantayı al baba. Bugün de bir şey teslim ediyorsun.”', to: 'j0c', set: 'canta_al', guven: { baba: +1 } },
        { t: '“Bırak. Bugün postacı değil, adaysın.”', to: 'j0c', set: 'canta_birak', guven: { oy: +1 } }] },

    j0c: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban çantayı omzuna asıyor ve bir an kendi omzuna bakıyor; yük yerine oturmuş.', 'canta_al'],
      [N, 'Baban çantayı askıda bırakıyor. Kapıyı kapatırken eli bir saniye kulpta kalıyor.', 'canta_birak']],
      next: 'j0b' },

    j0b: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Okula yürürken bostanın önünden geçiyorsunuz. Sokağın sonundaki kepçenin brandası gece biri tarafından kaldırılmış.'],
      [N, 'Kepçenin sarı gövdesi kâğıtlarla kaplı: “Salı da değil.” “Hiç değil.” “Kepçe kardeş, sen de evine dön.” Mahallenin el yazısı.'],
      ['tahsin', 'Bu yazıların hepsini tanıyorum. Hamdi’nin, Rıza’nın, Necati’nin. Şu yamuk olan Hayriye’nin.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hepsini mi?', y: 1, cevap: 'Hepsini. Otuz sekiz yıl zarf okudum.' }, { t: '(oku)', y: 0 }] }],
      next: 'j0x' },

    j0x: { set: 'okul', mood: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Okulun bahçesinde sabah sekiz. Bir polis, iki sandık görevlisi, bir masa, bir liste ve kapıya kadar uzanan bir kuyruk var.'],
      [N, 'Hayriye Teyze bir pazar arabasıyla geliyor. Arabanın içinde Bülbül oturuyor, başını uzatmış sırayı izliyor.'],
      ['hayriye', 'Bülbül de gelecek. Kırk bir hayaleti o buldu, sayımı da o görsün.'],
      [N, 'Polis bir şey diyecek oluyor, sonra kedinin bakışını görüp vazgeçiyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hoş geldi Bülbül.', y: 1, cevap: 'Hoş bulduk diyor.' }, { t: '(gül)', y: 0 }] }],
      next: 'j1' },

    j1: { set: 'okul', on: ['aysen', 'tahsin', 'cevdet'], lines: [
      [N, 'Kuzguncuk İlkokulu’nda üç sınıf, üç sandık var. Kapıda sandık kurulu başkanı olarak Ayşen Hanım duruyor; gözlüğü, termosu, mühürleri yanında.'],
      ['aysen', 'Tahsin Bey, Cevdet Bey, Deniz Hanım. Görevlileriniz buradaysa başlıyoruz. Bugün tarafsızım, dün de tarafsızdım.'],
      [N, 'Cevdet kapının yanında, tespihini tutuyor. Babanla göz göze gelince başını hafifçe eğiyor.'],
      [N, 'Baban perdenin arkasına giriyor ve uzun süre çıkmıyor. Çıktığında zarfı sandığa bir mektubu posta kutusuna atar gibi atıyor.']],
      route: [['k6_itiraz_resmi', 'j1s'], ['', 'j1h']] },

    j1h: { set: 'okul', on: ['aysen', 'tahsin'], soru: 'Hayalet seçmenin karşısında ne yapacaksın?', lines: [
      [N, 'Öğleye doğru kuyruğa kırklı yaşlarda, şapkalı bir adam giriyor. Masaya kimliğini değil, bir seçmen kartını uzatıyor.'],
      [N, 'Görevli listeden okuyor: “Halil Sarıkaya.” Adres: bakkalın üstü.'],
      ['tahsin', 'Halil Bey 2011’de öldü. Cenazesine gittim. Karacaahmet’te, üç sıra arkada.'],
      [N, 'Adam şapkasını düzeltiyor, sesi titremiyor. “Benim” diyor. Ayşen Hanım sana bakıyor. Kırk bir hayalet listede duruyor; biri şimdi karşında.']],
      ipucu: 'Bir hayaletin önünde susmak, kırkının da oy vermesine izin vermek olabilir.',
      choices: [
        { t: 'Masaya yürü: “İtiraz ediyorum. Tutanağa geçsin.”', to: 'g10kanit', set: 'k10_hayalet_dur', guven: { oy: +1 }, adim: 's10_sandik.sandik',
          buyuk: 'Sandık başında hayalet seçmene itiraz ettin.' },
        { t: 'Bir şey deme. Kuyruk ilerlesin.', to: 'j1hs', set: 'k10_hayalet_sus', guven: { oy: -1 },
          buyuk: 'Sandık başında hayalet seçmenin önünde sustun.' }] },

    g10kanit: { set: 'okul', on: ['aysen', 'tahsin'], lines: [
      ['aysen', 'İtiraz ancak belgeyle tutanağa geçer. Bu adamın Halil Sarıkaya olmadığını nereden biliyoruz?']],
      ipucu: 'Ayşen Hanım bir isim, bir tarih ya da bir tanık ister.',
      oyun: { tur: 'kanit', kim: 'aysen', soru: 'Ayşen Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'mezar', ad: 'Mezar taşının fotoğrafı', t: 'Halil Sarıkaya, 1938-2011. Karacaahmet.', if: 'mezar_foto', sonuc: 'dogru', tepki: 'Ayşen Hanım fotoğrafa, sonra adama bakıyor. “Doğum tarihiniz?” diye soruyor. Adam cevap vermiyor.' },
        { id: 'baba', ad: 'Babanın tanıklığı', t: 'Halil Bey’in cenazesinde bulunduğunu söylüyor. Teslim defterinde tarih de var.', sonuc: 'dogru', tepki: 'Baban tutanağa adını yazıyor: “Cenazesindeydim.” Ayşen Hanım imzayı bekliyor; baban imzalıyor.' },
        { id: 'kart', ad: 'Murat’ın kartı', t: '“41 · tamam · seçimden sonra.”', if: 'g7_kart41', sonuc: 'dogru', tepki: 'Ayşen Hanım kartı tutanağın ekine koyuyor. Adam kuyruktan geri çekiliyor.' },
        { id: 'kedi', ad: 'Bülbül', t: 'Pazar arabasında oturmuş, adamı izliyor.', sonuc: 'komik', tepki: 'Bülbül adama tısladığında Ayşen Hanım gülmemek için dudağını ısırıyor. “Kediyi tutanağa yazamam” diyor.' }],
        sonucMetni: { dogru: 'Ayşen Hanım tutanağı mühürlüyor. Adam şapkasını çıkarıp sessizce kapıdan çıkıyor.', yanlis: 'Ayşen Hanım bekliyor.', komik: 'Ayşen Hanım “ciddi bir belge” diyor. Baban yine de tanıklık ediyor.' } },
      choices: [
        { t: 'İtiraz tutanağa geçti.', to: 'j1hd', sonuc: 'dogru', set: 'g10_tutanak', guven: { baba: +1 } },
        { t: 'Ayşen Hanım babanın tanıklığını yazdı.', to: 'j1hd', set: 'g10_tutanak_baba' }] },

    j1hd: { set: 'okul', on: ['aysen', 'tahsin'], lines: [
      [N, 'Adam gidiyor. Bir saat içinde aynı adresten üç kişi daha geliyor; üçü de kapıda Ayşen Hanım’ı görünce geri dönüyor.'],
      ['aysen', 'Liste askıdayken kimse itiraz etmedi. Bugün sandık başında itiraz ettiniz. İkisi de olur. Biri daha geç olur.'],
      [N, 'Cevdet koridorun sonunda telefonla konuşuyor. Yüzü bembeyaz.']],
      next: 'j2' },

    j1hs: { set: 'okul', on: ['aysen', 'tahsin'], lines: [
      [N, 'Adam pusulayı alıp perdenin arkasına giriyor. Baban dişlerini sıkıyor ama bir şey demiyor; konuşursa sesinin titreyeceğini biliyor.'],
      [N, 'Öğleden sonra aynı adresten kırk kişi daha geliyor, teker teker, saat başı birkaç kişi. Hiçbiri kimseye bakmıyor.'],
      [N, 'Ayşen Hanım her birinin adını okurken sana bir kez bakıyor. Sonra bakmayı bırakıyor.']],
      next: 'j2' },

    j1s: { set: 'okul', on: ['aysen', 'tahsin'], soru: 'Selçuk’u ne yapacaksın?', lines: [
      [N, 'Kırk bir hayalet listeden silindiği için bakkalın adresinden kimse gelmiyor. Öğleye doğru kuyruğa kapüşonlu biri giriyor: Selçuk.'],
      [N, 'Selçuk oy vermeye gelmemiş; o Üsküdar’a kayıtlı. Ayşen Hanım’ın masasının önünde durup sana bakıyor.'],
      [N, '“Bir şey söylemek istiyorum” diyor, sesi kısık. “Gece bostanda ölçüm yapanları. Murat Bey’in adamlarını. Ben götürdüm. Amcam da yanımdaydı.”'],
      [N, 'Cevdet koridorun öbür ucunda duruyor ve yeğenini görüyor. Tespihi elinden kayıp yere düşüyor.']],
      ipucu: 'Selçuk’un söyleyecekleri bir sandık başında söylenirse bütün mahalle duyar. Bir yeğenin amcasını ele vermesi.',
      choices: [
        { t: '“Söyle Selçuk. Ayşen Hanım tutanağa yazsın.”', to: 'j1sk', set: 'k10_selcuk_konus', guven: { oy: +1, cevdet: +1 }, adim: 's10_sandik.sandik',
          buyuk: 'Selçuk’un sandık başında konuşmasına izin verdin.' },
        { t: '“Bugün değil Selçuk. Eve git. Pazartesi Şükrü Bey’e anlatırsın.”', to: 'j1sk', set: 'k10_selcuk_gonder', guven: { cevdet: +1, baba: +1 }, adim: 's10_sandik.sandik',
          buyuk: 'Selçuk’u sandık başından eve gönderdin.' }] },

    j1sk: { set: 'okul', on: ['aysen', 'tahsin', 'cevdet'], lines: [
      [N, 'Ayşen Hanım tutanağı çıkarıp Selçuk’un söylediklerini tek tek yazıyor. Kuyruktaki herkes susuyor; Cevdet tespihini yerden almıyor.', 'k10_selcuk_konus'],
      [N, 'Selçuk başını sallayıp kapıdan çıkıyor. Cevdet eğilip tespihini yerden alıyor ve sana uzun süre bakıyor; teşekkür eder gibi.', 'k10_selcuk_gonder'],
      ['cevdet', 'Benim yeğenim o. Ben de onun amcasıyım. İkimiz de bugün yorulduk.']],
      next: 'j2' },

    j2: { set: 'okul', mood: 'bahce', on: ['deniz', 'oguz', 'semih'], lines: [
      [N, 'Öğleden sonra oy kullanan herkes bahçede kalıyor; kimse eve gitmiyor. Bütün mahalle bir okul bahçesinde bekleşiyor.'],
      [N, 'Semih ilk kez telefonuna bakmıyor. Oğuz bahçe duvarına oturmuş, elinde bir incir. Deniz bankta, megafonu yok.'],
      ['semih', 'İlk kez bir şeyi çekmiyorum. Garip bir his. Ellerim ne yapacağını bilmiyor.'],
      [N, 'Oğuz duvardan iniyor ve yanına geliyor. Sabaha kadar uyumadığı gözlerinden belli; senin de.', 'k9_gece_oguz'],
      [N, 'Deniz yanına gelip bankta yer açıyor. Elinde iki karton bardak ıhlamur var; biri senin.', 'k9_gece_deniz'],
      ['deniz', 'Yarıştan çekildim ama oyumu verdim. Kime verdiğimi söylemem, yasak. Ama bıyıklıydı.', 'k7_ittifak_evet'],
      [N, 'Bahçede herkes birbirine sırayla çay uzatıyor. Kimse sonucu konuşmuyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Alışırsın.', y: 1, cevap: 'Alışmak istemiyorum.' }, { t: 'Haha!', y: 1 }] }],
      next: 'j2b' },

    j2b: { set: 'okul', mood: 'bahce', on: ['tahsin', 'cevdet'], lines: [
      [N, 'Bahçenin köşesindeki çınarın altında baban Cevdet’i buluyor. Yeleğinin iç cebinden kenarı dantelli bir zarf çıkarıyor.'],
      [N, 'Cevdet zarfı alıp açıyor. Okurken yüzü bir kez değişiyor, iki kez değişiyor. Sonra zarfı katlayıp ceketinin iç cebine koyuyor.'],
      [N, 'Baban cebinden kehribar tespihi çıkarıp Cevdet’e uzatıyor. “Annenin” diyor. “Tamamdır, saydım.”', 'tespih_al'],
      [N, 'Baban cebinden kehribar tespihi çıkarıp Cevdet’e uzatıyor. “Sana emanet etmiş, ben de sana veriyorum” diyor.', 'tespih_emanet'],
      ['cevdet', 'Zarf çekmecede, Tahsin. Kilitli. Ne olursa olsun, sayımdan sonra konuşalım.', 'k8_zarf_iade'],
      ['cevdet', 'Tahsin, sayımdan sonra bir şey söyleyeceğim. Kim kazanırsa kazansın.', 'cevdet>=4']],
      next: 'j2c' },

    j2c: { set: 'okul', on: ['semih'], lines: [
      [N, 'Okulun kapısında afiş ekibinin üç çocuğu bir sırayı dışarı taşımış. Sıranın üstünde kareli bir defter var; kapağında “Çıkış Anketi. Gizli.” yazıyor.'],
      [N, 'Oy verip çıkan herkese naneli şeker uzatıyorlar: sağ elden alan Tahsin, sol elden alan Cevdet, cebine koyan Deniz.'],
      ['semih', 'Gün sonu raporunu yazıyorlar. Saatleri karıştırmışlar, yardım et. Ben çekmiyorum, söz.']],
      next: 'g10sira' },

    g10sira: { set: 'okul', on: ['semih'], lines: [
      [N, 'Kısa boylu çocuk defteri sana uzatıyor. “Sırayla” diyor. “Rapor dediğin sıralı olur.”']],
      ipucu: 'Sabahtan akşama.',
      oyun: { tur: 'sira', soru: 'Sandık gününü olduğu sırayla diz.', hata: 3,
        kartlar: ['Baban kimliğini çeyiz sandığında bırakmış', 'Kepçenin üstü mahallenin notlarıyla kaplı', 'Hayriye Teyze pazar arabasıyla geliyor', 'Baban oyunu bir mektup gibi atıyor', 'Çınarın altında Cevdet mektubu okuyor', 'Çocuklar naneli şeker dağıtıyor'],
        sonucMetni: { dogru: 'Kısa boylu çocuk raporu imzalıyor: “Doğru. Müdür.”', yanlis: 'Çocuk kartları düzeltiyor. “Kepçe sabahtı” diyor.' } },
      choices: [
        { t: 'Raporu sıraladın.', to: 'j2x', sonuc: 'dogru', adim: 's10_sandik.anket', set: 'g10_anket_tam', guven: { oy: +1 } },
        { t: 'Rapor karıştı.', to: 'j2x', set: 'g10_anket_karisik' }] },

    j2x: { set: 'sokak', on: ['aysen', 'cevdet'], lines: [
      [N, 'Öğleden sonra okulun önünden kapısında Cevdet’in afişi olan bir minibüs geçiyor. İçinde davul, zurna, hoparlörden “Cevdet yine Cevdet!”'],
      [N, 'Yasak var. Ayşen Hanım termosunu bırakıp kapıya çıkıyor.'],
      [N, 'Ama minibüsü önce Cevdet durduruyor. Elini kaldırıp şoförün camına vuruyor: “Kapat şunu. Bugün olmaz.”', 'cevdet>=4'],
      [N, 'Ayşen Hanım minibüsün önüne geçip elini kaldırıyor. Minibüs duruyor, davul susuyor. Cevdet uzaktan bakıyor, bir şey demiyor.', 'cevdet<=3'],
      ['aysen', 'Tarafsızım. Ama kanun da tarafsızdır. İkimiz aynı taraftayız.']],
      next: 'j2z' },

    j2z: { set: 'okul', mood: 'bahce', on: ['aysen', 'nuran'], lines: [
      [N, 'Saat üçte bahçede bekleyen mahalle acıkıyor. Annenin boş tepsisi bir sıranın üstünde duruyor.'],
      [N, 'Önce biri bir kurabiye koyuyor, sonra biri iki dolma, sonra biri bir kap pilav. Yarım saatte tepsi mahallenin sofrası oluyor.'],
      ['nuran', 'Ben boş getirdim. Siz doldurdunuz. Propaganda değil bu, komşuluk.'],
      [N, 'Ayşen Hanım bir dolma alıyor, ısırıyor ve bir şey söylüyor.'],
      ['aysen', 'Tarafsız. Ama çok iyi.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Haha, Ayşen Hanım!', y: 1, ifade: 'kahkaha', cevap: 'Yazmayın bunu bir yere.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'j3' },

    j3: { set: 'okul', mood: 'gece', on: ['aysen', 'tahsin', 'cevdet', 'hayriye'], lines: [
      [N, 'Akşam beşte sandık kapanıyor. Sayım bir sınıfta yapılıyor; sınıf, koridor ve bahçe dolu.'],
      [N, 'Ayşen Hanım zarfları tek tek açıyor ve okuyor. Baban pencerenin önünde, Cevdet kapının yanında duruyor; ikisi de birbirine bakmıyor.'],
      [N, 'Bülbül Hayriye Teyze’nin kucağından inip sandıkların arasında dolaşıyor. Kimse onu kovmuyor.'],
      [N, 'Buraya kadar verdiğin her karar bu sınıfta bir zarfa dönüştü. Ayşen Hanım son zarfı açıyor.']],
      next: 'j3r' },

    j3r: { route: [['k9_para_sakla', 'j_kaybet'], ['k6_itiraz_resmi', 'j3a'], ['k10_hayalet_dur', 'j3a'], ['', 'j3h']] },
    j3a: { route: [['oy>=4', 'j_kazan'], ['oy>=2', 'j_berabere'], ['', 'j_kaybet']] },
    j3h: { route: [['oy>=5', 'j_kazan'], ['oy>=3', 'j_berabere'], ['', 'j_kaybet']] },

    j_kazan: { set: 'okul', mood: 'gece', on: ['tahsin', 'nuran', 'cevdet'], soru: 'Bu gece nerede olacaksın?', lines: [
      [N, 'Ayşen Hanım okuyor: Tahsin yedi yüz on iki, Cevdet beş yüz seksen sekiz.'],
      [N, 'Bir saniye sessizlik oluyor. Sonra Hayriye Teyze’nin bastonu yere bir kez vuruyor; koridor, bahçe, bütün okul alkışlıyor.'],
      [N, 'Baban kımıldamıyor. Annen yanına gidip elini tutuyor; baban ancak o zaman nefes veriyor.'],
      [N, 'Cevdet yanına geliyor ve elini uzatıyor. “Kapını bilen muhtar” diyor. “Hayırlı olsun, Tahsin.”'],
      ['cevdet', 'Söyleyeceğim şuydu: Pazartesi kaşeyi basmayacaktım. Kazansam da. Mektubunu okuduktan sonra.', 'cevdet>=4']],
      ipucu: 'Buraya kadar kimin yanında durduysan, o kapı bu gece açık.',
      choices: [
        { t: 'Babana sarıl: “Muhtarım.”', to: 'ep_muhtar', set: 'k10_son_muhtar',
          buyuk: 'Sayım biter bitmez babana sarıldın.' },
        { t: 'Babanın elindeki ihtiyar heyeti kâğıdını al: “Ben de varım.”', to: 'ep_aza', set: 'k10_son_aza', if: 'k8_is_birak',
          buyuk: 'Babanın ihtiyar heyetine aza oldun.' },
        { t: 'Kalabalığın arasında Deniz’i bul. Elini tut.', to: 'ep_deniz', set: 'k10_son_deniz', if: 'k9_gece_deniz',
          buyuk: 'Sayım gecesi Deniz’in elini tuttun.' },
        { t: 'Bahçeye çık. Duvarda oturan Oğuz’un yanına.', to: 'ep_oguz', set: 'k10_son_oguz', if: 'k9_gece_oguz',
          buyuk: 'Sayım gecesi bahçe duvarında Oğuz’un yanına oturdun.' },
        { t: 'Telefonuna bak. Sabah yedi kırk vapuru. Levent.', to: 'ep_vapur', set: 'k10_son_vapur', if: 'sehir>=4',
          buyuk: 'Babanın zafer gecesinde Levent’e dönmeye karar verdin.' }] },

    j_berabere: { set: 'okul', mood: 'gece', on: ['tahsin', 'cevdet', 'hayriye', 'aysen'], soru: 'Kura çekilecek. Sen ne yapacaksın?', lines: [
      [N, 'Ayşen Hanım okuyor: Tahsin altı yüz on iki, Cevdet altı yüz on iki.'],
      [N, 'Sınıf donup kalıyor. Ayşen Hanım bir daha sayıyor, bir daha. Aynı. Eşit.'],
      ['aysen', 'Kanun açık. Eşitlikte kura çekilir. Bir torba, iki kâğıt.'],
      [N, 'Baban Cevdet’e bakıyor. Cevdet de babana bakıyor ve ikisi aynı anda gülmeye başlıyor; on sekiz yılın kahkahası.'],
      [N, 'Kimin çekeceğini kimse bilmiyor. Hayriye Teyze bastonuna dayanıp ayağa kalkıyor.']],
      ipucu: 'Buraya kadar kimin yanında durduysan, o kapı bu gece açık.',
      choices: [
        { t: '“Hayriye Teyze çeksin. Bu mahallenin en eski seçmeni.”', to: 'ep_kura', set: 'k10_son_kura',
          buyuk: 'Kurayı Hayriye Teyze’ye bıraktın.' },
        { t: 'Kurayı bekleme. Bahçeye çık, Deniz’in yanına.', to: 'ep_deniz', set: 'k10_son_deniz', if: 'k9_gece_deniz',
          buyuk: 'Kurayı beklemeden Deniz’in yanına gittin.' },
        { t: 'Kurayı bekleme. Bostana koş, incirin altına. Oğuz orada.', to: 'ep_oguz', set: 'k10_son_oguz', if: 'k9_gece_oguz',
          buyuk: 'Kurayı beklemeden bostana, Oğuz’un yanına koştun.' },
        { t: 'Kura ne olursa olsun telefonu aç: “Şükrü Bey, pazartesi savcılık.”', to: 'ep_bostan', set: 'k10_son_bostan', if: 'hukuk',
          buyuk: 'Kura çekilirken Şükrü Bey’i aradın; bostanı mahkemeye götürdün.' },
        { t: 'Telefonuna bak. Sabah yedi kırk vapuru. Levent.', to: 'ep_vapur', set: 'k10_son_vapur', if: 'sehir>=4',
          buyuk: 'Kura gecesi Levent’e dönmeye karar verdin.' }] },

    j_kaybet: { set: 'okul', mood: 'gece', on: ['tahsin', 'nuran'], soru: 'Babanın yanında ne yapacaksın?', lines: [
      [N, 'Ayşen Hanım okuyor: Cevdet yedi yüz bir, Tahsin beş yüz on iki.'],
      [N, 'Sessizlik. Koridorda biri iç çekiyor; bahçede bir şişe kırılıyor.'],
      [N, 'Dolabında duran kutunun haberi sabah mahalleye yayılmış. Hayriye Teyze sana bakmıyor.', 'k9_para_sakla'],
      [N, 'Baban yerinden kalkıyor, Cevdet’in yanına gidip elini sıkıyor. “Hayırlı olsun” diyor. Sesi titremiyor.'],
      [N, 'Annen babanın koluna giriyor. Baban sana dönüyor; gözlerinde bir soru var ama sormuyor.']],
      ipucu: 'Buraya kadar kimin yanında durduysan, o kapı bu gece açık.',
      choices: [
        { t: 'Babanın koluna gir. Eve yürü. Bir şey deme.', to: 'ep_rezidans', set: 'k10_son_rezidans',
          buyuk: 'Kaybettiğiniz gece babanın koluna girip eve yürüdün.' },
        { t: '“Baba, elimizde belgeler var. Pazartesi savcılık. Bostan daha bitmedi.”', to: 'ep_bostan', set: 'k10_son_bostan', if: 'hukuk',
          buyuk: 'Kaybettiğiniz gece bostanı mahkemeye götürmeye karar verdin.' },
        { t: 'Telefonuna bak. Sabah yedi kırk vapuru. Levent.', to: 'ep_vapur', set: 'k10_son_vapur', if: 'sehir>=4',
          buyuk: 'Kaybettiğiniz gece Levent’e dönmeye karar verdin.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler (her son için en az üç koşullu satır)
    ep_muhtar: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Babana sarılıyorsun. Postacı yeleğinin kumaşı sert; altında kalbi hızlı atıyor.'],
      [N, 'İlk akşam balkonun altında “Tahsin’e oy!” diye bağırmıştın. Bu gece bütün okul bağırıyor.', 'k1_aday_destek'],
      [N, 'İlk akşam babanın adaylığını şakaya vurmuştun. Baban bunu bu gece hatırlamıyor; sen hatırlıyorsun.', 'k1_aday_saka'],
      [N, 'Kırk bir hayaleti kurula götürmüştün. Bu sınıfta hiçbiri yoktu.', 'k6_itiraz_resmi'],
      [N, 'Sandık başında hayalete itiraz etmiştin. Ayşen Hanım’ın tutanağı hâlâ masada.', 'k10_hayalet_dur'],
      [N, 'Murat’ın baklava kutusunu vapurda geri itmiştin.', 'k7_rusvet_red'],
      [N, 'Deniz’in ittifakını kabul etmiştin. Deniz bahçede, alkışlayanların en önünde.', 'k7_ittifak_evet'],
      [N, 'Babanın otuz yıllık veresiyesini kapatmıştın. Cevdet’in defterinde o sayfa bugün de “kapandı” yazıyor.', 'k2_borc_ode']],
      next: 'e_muhtar' },

    ep_aza: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'semih'], lines: [
      [N, 'Baban kâğıdı sana uzatıyor: ihtiyar heyeti azalığı. Az maaşlı, çok işli.'],
      [N, 'Hastane koridorunda Kaan’a “Gelmeyeceğim” demiştin. O gün elin hafiflemişti.', 'k8_is_birak'],
      [N, 'Annene bu eve kalmaya geldiğini söylemiştin. Annen perdeleri yıkamıştı, şimdi bir de oda boyayacak.', 'k1_donus_kalici'],
      [N, 'Annene iki ay kalacağını söylemiştin. İki ay oldu. Kalıyorsun.', 'k1_donus_gecici'],
      [N, 'Kahvehanede Necati amcanın telefonunu düzeltmiştin. Bütün mahalle seni o gün “bilgisayarcı” diye çağırmaya başlamıştı.', 'telefon_tamir'],
      [N, 'Yasaktan önce Semih’in videosunu sildirmiştin. Semih şimdi senin yanında, yeni bir video için izin istiyor.', 'k9_yayin_yok']],
      next: 'e_aza' },

    ep_deniz: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’i kalabalığın arasında buluyorsun. Elini tuttuğunda şaşırmıyor; bekliyormuş gibi.'],
      [N, 'Son geceyi onunla bankta geçirmiştin. Termostaki ıhlamur hâlâ ılık.', 'k9_gece_deniz'],
      [N, 'Canlı yayında ona hak vermiştin. Deniz o günü “ilk kavgamız” diye anıyor.', 'k2_canli_deniz'],
      [N, 'Canlı yayında babanı savunmuştun. Deniz o günü “ilk yenilgim” diye anıyor.', 'k2_canli_baba'],
      [N, 'İttifakını kabul etmiştin. Deniz yarıştan çekildi ve kendi kafesini kaybetti; mahalleyi kazandı.', 'k7_ittifak_evet'],
      [N, 'İttifakını geri çevirmiştin. Deniz sonuna kadar yarıştı ve sana bir kez bile kızmadı.', 'k7_ittifak_hayir'],
      [N, 'Ona sponsor parasını almamasını söylemiştin. Kafesi o yüzden kapandı, o yüzden yeniden açılacak.', 'deniz_sponsor_ret']],
      next: 'e_deniz' },

    ep_oguz: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oğuz incirin dibinde. Seni görünce kalkmıyor, yanında bir kişilik yer açıyor.'],
      [N, 'Son geceyi burada, onun yanında geçirmiştin. Sabaha kadar ikiniz de uyumamıştınız.', 'k9_gece_oguz'],
      [N, 'İlk gün tel örgüdeki delikten geçip bir fide dikmiştin. O domates bu yaz kızardı.', 'oguz_yardim'],
      [N, 'Münazarada babana inciri anlattırmıştın. Oğuz o gece kapıda başparmağını kaldırmıştı.', 'k4_cevap_incir'],
      [N, 'Kazıkları söktüğünüz gece omzun omzundaydı.', 'gece_yakin'],
      [N, 'Hastanenin bahçesinde onun inciriyle babanın yanına oturmuştun.', 'ziyaret_oguz'],
      [N, 'Okulun kalabalığını arkanda bıraktın. Gerisini Hayriye Teyze telefonla haber verecek.', 'k10_son_oguz']],
      next: 'e_oguz' },

    ep_kura: { set: 'okul', mood: 'gece', on: ['hayriye', 'tahsin', 'cevdet'], lines: [
      [N, 'Hayriye Teyze bastonunu masaya dayayıp torbaya bakıyor. “Ben çekmem” diyor. “Elim titrer. Bülbül çeksin.”'],
      [N, 'Kırk bir hayaleti internete vermiştin. Herkes biliyordu, ama listede duruyorlardı.', 'k6_itiraz_basin'],
      [N, 'Sandık başında hayaletin önünde susmuştun. Kırk bir oy bu sayının içinde bir yerde.', 'k10_hayalet_sus'],
      [N, 'Cevdet’in teklifine “Düşünürüz” demiştin. Cevdet bu gece hâlâ düşünüyor.', 'k6_teklif_dusun'],
      [N, 'Deniz’in ittifakını geri çevirmiştin. Deniz’in yüz seksen oyu iki adayın arasında duruyor.', 'k7_ittifak_hayir'],
      [N, 'Bülbül’ün kamerasını almıştın. O kedi bu mahallenin her sırrını gördü; şimdi bir de bunu görecek.', 'kamera_al'],
      [N, 'Cevdet’in tespih tanesini ona vermiştin. Cevdet tespihini kuranın yanına koyuyor.', 'k4_tane_ver']],
      next: 'e_kura' },

    ep_bostan: { set: 'bahce', on: ['tahsin', 'oguz'], lines: [
      [N, 'Şükrü Bey telefonu ilk çalışta açıyor. “Pazartesi sabah dokuz” diyor. “Mahkeme de gelsin.” Kedisini kastediyor.'],
      [N, 'Tapu zarfını kapalı hâliyle Şükrü Bey’e götürmüştün. Dosyanın ilk sayfası o.', 'k8_zarf_avukat'],
      [N, 'Murat’ın vapurdaki sesini kaydetmiştin. Dört dakika; savcı ikinci dakikada kalemini bırakacak.', 'k7_rusvet_kayit'],
      [N, 'Videoyu yayınlamayıp savcılığa saklamıştın. Semih bütün gece dosyayı numaralandırdı.', 'k9_yayin_resmi'],
      [N, 'Murat’ın masasındaki planın fotoğrafını çekmiştin. Boş kaşe kutusu dosyanın ortasında.', 'k5_plan_foto'],
      [N, 'Babana gece ikide her şeyi anlatmıştın. Baban o gece bir dilekçe yazmıştı, yüz on iki imzalı.', 'k5_baba_bilsin'],
      [N, 'Cevdet’in annesinin tespihini tamamlamıştın. Cevdet ifadesinde bostanı “annemin dua ettiği yer” diye anlatacak.', 'tespih_tamam']],
      next: 'e_bostan' },

    ep_rezidans: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Babanın koluna girip yokuşu çıkıyorsunuz. Kimse bir şey demiyor; mahallenin pencereleri bu gece kapalı.'],
      [N, 'Murat’ın parası dolabında kaldı. Mahalle bunu senden önce öğrendi.', 'k9_para_sakla'],
      [N, 'Murat’ın kutusunu vapurda almıştın. Baban o gün sana “Ben seni öyle büyütmedim” demişti.', 'k7_rusvet_al'],
      [N, 'Sandık başında hayaletin önünde susmuştun.', 'k10_hayalet_sus'],
      [N, 'Bakkalın camındaki afişi kendi elinle kesmiştin. Cevdet münazarada bunu herkese hatırlatmıştı.', 'k3_intikam_var'],
      [N, 'Semih’in videosunu sildirmiştin. Mahalle Murat’ın yüzünü hiç görmedi.', 'k9_yayin_yok'],
      [N, 'Cevdet’in teklifine “Düşünürüz” demiştin. Murat da o gün düşünmeye başlamıştı.', 'k6_teklif_dusun']],
      next: 'e_rezidans' },

    ep_vapur: { set: 'iskele', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Sabah yedi kırk. Kuzguncuk iskelesinde bir bavul ve bir laptop çantasıyla vapuru bekliyorsun.'],
      [N, 'Babanın hastane yatağından kalkıp Levent’teki sunuma gitmiştin. Kaan o gün sana bir terfi sözü verdi.', 'k8_is_git'],
      [N, 'Annene iki ay kalacağını söylemiştin. Sözünü tuttun.', 'k1_donus_gecici'],
      [N, 'Kaan’a “Pazartesi oradayım” diye yazmıştın, vapurda, Ataşehir yolunda.', 'is_cevap'],
      [N, 'Murat’ın masasındaki taslağa dokunmamıştın. Ofisten bir baklavayla çıkmıştın.', 'k5_plan_birak'],
      [N, 'Necati amcanın telefonunu düzeltmemiştin. “Ben proje yöneticisiyim” demiştin.', 'telefon_ret'],
      [N, 'Baban iskelede yanında duruyor. Bir simidi ikiye bölüp yarısını martılara, yarısını sana uzatıyor.']],
      next: 'e_vapur' },

    ...sonlar
  }
};
