import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 9: "Yasak Başladı"
// Mekânlar: avukat_burosu (Üsküdar), gazino (Cevdet'in kiraladığı salon), gazino_ust/gece, kuzguncuk/gece (yasak), bahce/gece, kuzguncuk_oda/gece.
// KARAKTERLER: tahsin, nuran, cevdet, murat, deniz, oguz, semih.
// Okunan: delil_zarf / delil_hayalet / delil_plan / delil_ses / delil_foto, rusvet_al, ittifak_evet, zarf_iade, meydan_anne.
// Bu bölümün bayrakları:
//   para_iade / para_sakla               (rusvet_al) baklava kutusundaki zarf
//   yayin_hepsi / yayin_resmi / yayin_yok   delilleri ne yapacaksın
//   son_gece_oguz / son_gece_deniz / son_gece_aile

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'avukat_burosu', bolum: 'Bölüm 9 · Yasak Başladı', on: ['nuran'], lines: [
      [N, 'Cumartesi sabahı. Üsküdar. Bir avukat bürosu. Annenin kırk yıllık müşterisi Avukat Şükrü Bey. Gözlüğü burnunun ucunda. Masasında ne topladıysan.'],
      [N, 'Bir tapu bildirimi. Cevdet’in imzası. Bostanın kiralanmasına “olumlu” görüş.', 'delil_zarf'],
      [N, 'Kırk bir hayalet seçmen. Seçim kurulunun mührüyle.', 'delil_hayalet'],
      [N, 'Bir imar taslağı fotoğrafı. Kırk sekiz daire, otopark, kaşe yeri boş.', 'delil_plan'],
      [N, 'Bir ses kaydı. Murat Bey: “Seçimden sonra bostan bizim. Cevdet kaşeyi basacak.”', 'delil_ses'],
      [N, 'Bir kedi kamerası. Gece. Bir tespih.', 'delil_foto'],
      [N, 'Şükrü Bey her şeye bakıyor. Uzun. Sonra gözlüğünü çıkarıyor.'],
      [N, 'Şükrü Bey anlatıyor: Propaganda yasağı akşam altıda başlıyor. Ondan sonra paylaşılan her şey suç duyurusuna dönebilir. Resmi yol yavaş: savcılık, seçim kurulu, haftalar. Hızlı yol tehlikeli. Hiçbir şey yapmamak... o da bir yol.'],
      ['nuran', 'Şükrü Bey, sen olsan ne yapardın?'],
      [N, 'Şükrü Bey gülümsüyor. “Ben kırk yıl avukatlık yaptım Nuran Hanım. Hiçbir zaman hiçbir şeyi müvekkilim yerine yapmadım. Ama annenin gözlemesini yerdim.”']],
      next: 'i0x' },

    i0x: { set: 'sokak', on: ['nuran'], lines: [
      [N, 'Şükrü Bey’in bürosundan çıkıyorsunuz. Üsküdar çarşısı. Cumartesi. Kalabalık. Bir balıkçı, bir kasap, bir pazarcı. Herkes bağırıyor.'],
      [N, 'Annen bir domates tezgâhında duruyor. Domateslere bakıyor. Elleriyle tartıyor. Kırk yıllık pazar alışkanlığı. “Kuzguncuk domatesi değil bunlar” diyor. “Bostanınki gibi değil.”'],
      [N, 'Pazarcı annenin yüzüne bakıyor. “Siz gözlemeci teyze değil misiniz?” diyor. “Videoda gördüm.” Bir kilo domates uzatıyor. Para almıyor.'],
      ['nuran', 'Ben aday değilim oğlum. Kocam aday.'],
      [N, 'Pazarcı: “Ben size oy verirdim. Kocanıza da veririm ama. Gözleme için.” Annen kızarıyor. Domatesleri alıyor. Yürüyor. Arkasından pazarcı bağırıyor: “Muhtar hanım! Domatesler!” Annen dönmüyor. Ama gülüyor.']],
      next: 'i1' },

    i1: { set: 'gazino', on: ['cevdet', 'murat'], lines: [
      [N, 'Öğleden sonra. Beylerbeyi’nde bir gazino. “Zafer kutlaması” için hazırlık. Garsonlar masaları diziyor. Bir sahne. Bir orkestra prova yapıyor.'],
      [N, 'Kapıdan içeri süzülüyorsun. Bir garson sana bir tepsi uzatıyor. Seni garson sanıyor. Tepsiyi alıyorsun. Kılık değiştirmek bu kadar kolay.'],
      [N, 'Sahnenin önünde Cevdet ve Murat Bey. Bir masa. Bir şişe. Erken.'],
      ['murat', 'Yarın akşam bitti. Pazartesi kaşe. Salı iş makineleri. Çarşamba incir yok.'],
      ['cevdet', 'Murat Bey, bir şey söyleyeyim mi? O incirin altında ilk sigaramı içtim. On iki yaşında. Babam yakaladı, dövdü.'],
      ['murat', 'Duygusallaşma Cevdet abi. Kırk sekiz daire. Bir tanesi senin. Deniz manzaralı. İncirden daha iyi.'],
      [N, 'Cevdet tespihini sallamıyor. Kadehine bakıyor. Bir şey diyecek. Diyemiyor. Murat kadehini kaldırıyor. Cevdet kaldırıyor. Tın.'],
      [N, 'Tepsin elinde. Bir bardak düşüyor. Kırılıyor. Cevdet dönüyor. Seni görüyor. Bir saniye. İki. Sonra gözlerini kaçırıyor. Murat’a bir şey söylemiyor. Tespihini cebine koyuyor.']],
      next: 'i1b' },

    i1b: { set: 'gazino_ust', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Gazinonun üst katı. Bir balkon. Boğaz. Akşam. Cevdet orada. Yalnız. Seni çağırmış, bir garsonla. Bir kâğıt: “Balkona gel.”'],
      ['cevdet', 'Garson olmuşsun. Yakışmış.'],
      [N, 'Cevdet Boğaz’a bakıyor. Tespihi elinde, sallamıyor.'],
      ['cevdet', 'On sekiz yıl. Kaldırım yaptım, çöp yaptım, cenaze yaptım. Bir kere bile kimse teşekkür etmedi. Sonra Murat geldi. Bir daire dedi. Annemin akrabaları için. Sivas’ta yerle bir oldular, depremde. Bir daire. Ben de kaşe dedim.'],
      ['cevdet', 'Baban iyi adam. Ben iyi adam değilim. Ama kötü de değilim. Yorgunum. Bunu bil.'],
      [N, 'Cevdet tespihini sana uzatıyor. Kehribar. Annesinden kalma. Bir hediye mi, bir rüşvet mi, bir veda mı, belli değil.'],
      [N, 'Almıyorsun. Ya da alıyorsun. Cevdet tespihi balkonun korkuluğuna bırakıyor. Gidiyor.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Gazinodan çıkıyorsun. Garson önlüğü hâlâ üstünde. Beylerbeyi sahili. Akşam. Balıkçılar.'],
      [N, 'Bir balıkçı sana bakıyor. Önlüğe. “Gazinoda mı çalışıyorsun?” “Bir günlüğüne” diyorsun. Balıkçı gülüyor. “Cevdet’in partisi mi? Yarın akşam? Ben de davetliyim. Gitmem. Bostanda incir yerdim çocukken.”'],
      [N, 'Önlüğü çıkarıp katlıyorsun. Bir çöp kutusunun üstüne bırakıyorsun. Biri alır.'],
      [N, 'Telefonunda saat. Dört elli. Bir saat on dakika sonra yasak. Semih’ten mesaj: “İskeledeyim. Video hazır. Karar senin.”'],
      [N, 'Sahil yolu boyunca koşuyorsun. Çengelköy. Kuzguncuk. Ahşap evler. Afişler. Babanın yüzü her köşede. Bir milim bile eğri değil.']],
      next: 'i2' },

    i2: { set: 'kuzguncuk', mood: 'gece', on: ['semih'], lines: [
      [N, 'Akşam beş buçuk. Kuzguncuk. Yarım saat sonra yasak. Afişler duvarlarda son kez. Babanın yüzü, Cevdet’in yüzü, Deniz’in QR kodu.'],
      [N, 'Baklava kutusu odanda. Zarf hâlâ baklavaların altında. Açmadın.', 'rusvet_al'],
      [N, 'Semih yanında. Telefonu elinde. Bir taslak hazır. Bütün deliller, bir video. Kırk bir hayalet, tapu, ses, kedi, plan. Başlık: “Kuzguncuk’un Gerçeği.” Gönder tuşu bir dokunuş uzakta.'],
      ['semih', 'Yirmi dakika. Atarsak yarın bütün mahalle sandığa öfkeyle gider. Atmazsak... Cevdet kazanır. Hayaletlerle.'],
      [N, 'Telefonun cebinde. Şükrü Bey’in sözleri kafanda. Babanın sesi kafanda: “Usulüyle.”']],
      ipucu: 'Yasağa yirmi dakika var. Hızlı mı, usulle mi, yoksa hiç mi? Yarın sabah sandığa giden mahalle bu kararı taşıyacak.',
      choices: [
        { t: '“Gönder. Hepsini. Şimdi.”', to: 'i2b', set: 'yayin_hepsi', guven: { oy: +2, baba: -1 } },
        { t: '“Atmıyoruz. Pazartesi savcılığa. Şükrü Bey’le. Usulüyle.”', to: 'i2b', set: 'yayin_resmi', guven: { baba: +2 } },
        { t: '“Sil. Babam kendi yüzüyle kazansın ya da kaybetsin.”', to: 'i2b', set: 'yayin_yok', guven: { baba: +1, oy: -1 } }] },

    i2b: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'nuran'], lines: [
      [N, 'Semih basıyor. Saat beş elli üç. Video gidiyor. Bir dakikada on bin. On dakikada yüz bin. Saat altı. Yasak. Video dönüyor, dönüyor. Bütün Kuzguncuk telefonuna bakıyor.', 'yayin_hepsi'],
      [N, 'Semih videoyu taslaklara kaydediyor. Silmiyor. “Pazartesi” diyor. “Pazartesi bütün Türkiye görür. Ama usulüyle.” Saat altı. Yasak. Duvarlardaki afişler son kez.', 'yayin_resmi'],
      [N, 'Semih bir süre ekrana bakıyor. Sonra siliyor. “Abi, ilk defa bir video sildim” diyor. “Bir milyon izlenirdi. Ama tamam.” Saat altı. Yasak.', 'yayin_yok'],
      [N, 'Baklava kutusunu alıp Murat Bey’in ofisine kuryeyle gönderiyorsun. Zarf açılmadan. Bir not: “Annemin baklavası daha iyi.”', 'para_iade'],
      [N, 'Annen kapıda. Elinde bir tepsi. Gözleme değil. Kurabiye. Yasaktan sonra propaganda yok. Ama kurabiye propaganda sayılmaz. “Komşuya kurabiye götürmek kanunda yok” diyor.']],
      route: [['rusvet_al', 'i2c'], ['', 'i3']] },

    i2c: { set: 'kuzguncuk_oda', mood: 'gece', on: [], lines: [
      [N, 'Odanda. Baklava kutusu masada. Kapağı açık. Fıstıklar. Zarfın köşesi baklavaların arasından görünüyor.'],
      [N, 'Bir iş teklifi. Üç kat maaş. Bir zarf. Babanın kampanyası yarın. Bu kutu bu evde kaldıkça bir şey değişiyor. Senin içinde.']],
      ipucu: 'Bir kutu, bir zarf, bir gece. Yarın sandık. Bu kutu evde kalırsa sen de bir parça değişirsin.',
      choices: [
        { t: 'Kutuyu kapat. Kuryeyle Murat Bey’e geri gönder. Bir notla.', to: 'i3', set: 'para_iade', guven: { baba: +1 } },
        { t: 'Kutuyu dolaba koy. Yarın düşünürsün.', to: 'i3', set: 'para_sakla', guven: { oy: -1 } }] },

    i3: { set: 'bahce', mood: 'gece', on: ['oguz', 'deniz'], lines: [
      [N, 'Gece. Bostan. Tel örgüde Oğuz’un tabelası: “1904 · Halkındır.” Biri sökmemiş. Hâlâ orada.'],
      [N, 'İncirin dibinde Oğuz. Bir fener. Yatmıyor. Nöbet tutuyor. “Salı iş makineleri gelirse önce beni ezsinler” diyor.'],
      [N, 'Tel örgünün dışında Deniz. Bir termos. İki bardak. “Ben de nöbete geldim” diyor. “Kafeyi kapattım. Yatırımcı Murat’mış zaten. Kirayı ödemem. Bırakıyorum.”'],
      [N, 'Oğuz Deniz’e bakıyor. Deniz Oğuz’a. Sonra ikisi de sana. Bir bostan, bir incir, bir son gece.'],
      [N, 'Evde baban kravatını ütülüyor. Seçimden önceki son gece. Annen yanında.']],
      ipucu: 'Son gece. Kimin yanında olduğun, yarın sandıktan sonra kimin yanında duracağını belirleyebilir.',
      choices: [
        { t: 'Tel örgünün deliğinden geç. Oğuz’un yanına, incirin dibine.', to: 'i3b', set: 'son_gece_oguz', guven: { oguz: +2 } },
        { t: 'Deniz’in termosundan bir bardak al. Onunla tel örgünün dışında, bankta.', to: 'i3b', set: 'son_gece_deniz', guven: { deniz: +2 } },
        { t: 'İkisine iyi geceler de. Eve, babanın kravatına.', to: 'i3b', set: 'son_gece_aile', guven: { baba: +1, anne: +1 } }] },

    i3b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'İncirin dibi. Oğuz’un yanı. Toprak soğuk. Oğuz fenerini kapatıyor. Yıldızlar. Kuzguncuk’ta yıldız görünmez. Bu gece görünüyor. Oğuz bir şey söylemiyor. Elini toprağa koyuyor. Senin elinin yanına.', 'son_gece_oguz'],
      [N, 'Bank. Deniz’in termosu. Ihlamur. Deniz omzunu omzuna yaslıyor. “Yarın ne olursa” diyor. “Ben bu mahalleye geç geldim ama erken gitmeyeceğim.”', 'son_gece_deniz'],
      [N, 'Eve dönüyorsun. Mutfak. Baban ütünün başında. Kravat. 1994. Annen yanında, bir bardak çay. Kaçak.', 'son_gece_aile'],
      [N, 'Gece yarısı. Baban kravatını sandalyenin üstüne asmış. Yanına defterini koymuş. Lastikli. Yarın sandığa defterle gidecek. Neden, bilmiyor.'],
      ['tahsin', 'Otuz sekiz yıl her sabah altıda kalktım. Yarın da kalkacağım. Ama bu sefer bir mektup götürmeyeceğim. Bir mektup bırakacağım. Bir sandığa.'],
      ['nuran', 'Uyu Tahsin. Tansiyonun.'],
      [N, 'Baban uyumuyor. Pencereden bostana bakıyor. İncirin üstünde ay. Sokakta bir kedi. Bülbül. Tasması yanıp sönüyor. Kırmızı. Kayıtta.']],
      gelecek: 'Final: sandık. Kuzguncuk İlkokulu’nda üç sandık, bir sayım, bir hayalet listesi, bir zafer kutlaması ve bir incir ağacının kaderi.' }
  }
};
