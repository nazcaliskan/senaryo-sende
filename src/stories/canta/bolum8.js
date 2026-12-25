import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 8: "Emekli Maaşı Günü"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ev (Sabahat Teyze’nin salonu, Füsun Hanım’ın mutfağı), apartman (merdiven), sokak (Bayrampaşa), gazino (Altın Saray), apartman (karşı bina).
// KARAKTERLER: sabahat, duru, fusun, rustem, serkan (mesajla), kuzey, tayfun, cuneyt (telefonda).
// Okunan önceki bayraklar: k5_hat_kur / k5_hat_duru / k5_hat_yok, rustem_plan_sen / rustem_plan_teyze, k7_serkan_kabul / k7_serkan_red / k7_serkan_oyna,
//   k7_tayfun_rustem / k7_tayfun_kart / k7_tayfun_anne, merdiven_yakin.
// Büyük kararlar: k8_kiz_eve / k8_kiz_rustem / k8_kiz_ajan (h2b), k8_sabahat_nasihat / k8_sen_cuneyt (h2d).
// Küçük bayraklar: hat_kayit / hat_yaris, g8_serkan_*, g8_salon_tamam / g8_salon_yarim, takim_kuzey / takim_duru / takim_kendi.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'c8_maas', ad: 'Emekli maaşı günü', alt: 'Bugün bir buçuk milyon emeklinin hesabına maaş yatıyor. Savcı Bey de bunu biliyor.',
      adimlar: [{ id: 'hat', ad: 'Salonu çağrı merkezine çevir' }, { id: 'kiz', ad: 'Kurye kıza bir yol göster' }, { id: 'salon', ad: 'Altın Saray’ı keşfet' }], gerek: 2,
      odul: { guven: { sabahat: +1 }, not: 'Sabahat Teyze sana daha çok güveniyor · sezon ipucu: Altın Saray’ın bodrumunda bir kasa var.' } }],
  onceki: [
    ['Serkan Bey’in zarfını ve terfisini aldın.', 'k7_serkan_kabul'],
    ['Serkan Bey’in zarfını geri ittin.', 'k7_serkan_red'],
    ['Zarfı alıp Serkan Bey’i kaydettin: “Cüneyt Aksoy.”', 'k7_serkan_oyna'],
    ['Tayfun’u Rüstem’e tanık olarak götürdün.', 'k7_tayfun_rustem'],
    ['Tayfun’a kartını geri verdin.', 'k7_tayfun_kart'],
    ['Tayfun’a önce annesine anlatmasını söyledin.', 'k7_tayfun_anne'],
    ['Cumartesi Altın Saray’da bir düğün var. Savcı Bey masa on dörtte.']],
  nodes: {
    g8soguk: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Perşembe, ayın on yedisi, sabah altı. Türkiye’de bir buçuk milyon emeklinin hesabına maaş yatıyor.'],
      [N, 'Sabah altıyı bir geçe ilk telefon çalıyor. Moda’da bir teyze, Kadıköy’de bir amca, Üsküdar’da bir dul kadın. Hepsine aynı kibar ses: “Görüşmemiz kayıt altındadır.”'],
      [N, 'Ve bu sabah ilk kez, bazıları kapatmadan önce bir numara çeviriyor: Sabahat Teyze’nin numarası.']],
      next: 'h0' },

    h0: { set: 'ev', bolum: 'Bölüm 8 · Emekli Maaşı Günü', on: ['sabahat', 'duru', 'fusun'], lines: [
      [N, 'Sabah sekiz. Huzur Apartmanı, üçüncü kat. Sabahat Teyze’nin salonu bir çağrı merkezine dönmüş: masada on iki telefon, duvarda çerçeveli gelinler, ortada bir beyaz tahta.'],
      ['duru', 'Kural basit. Biri “savcıyım” diye ararsa kapatmıyorsunuz. Konuşuyorsunuz. Fasulye, torun, kanarya, tansiyon. Ne kadar uzun, o kadar iyi.'],
      ['sabahat', 'Bir de kibar olun. Kibarlık da bir kumaş. Biz dikeriz, onlar giyer.'],
      [N, 'Altın Günü Hattı’nın ucunda senin numaran var. Telefonun yedi buçuktan beri susmuyor.', 'k5_hat_kur'],
      [N, 'Duru beyaz tahtanın başında, elinde kırmızı bir kalem. Altın Günü Hattı’nın şefi o; bütün teyzeler ona “Duru Hanım” diyor.', 'k5_hat_duru'],
      [N, 'Rüstem’in numarası zincirin ucunda. Rüstem sabah yedide arayıp “Bu ne, bir santral mi?” demiş.', 'k5_hat_yok'],
      [N, 'Füsun Hanım kalemle tahtaya bir başlık yazıyor: “Oyalama tablosu.” Altına ilk ismi kendisi koyuyor.'],
      [N, 'Füsun Hanım tahtanın köşesine küçük bir menekşe çiziyor. Altına “Oyalayan kazanır” yazıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kibarlık da bir kumaş.', y: 1, cevap: 'Yazın bunu tahtaya.' }, { t: '(telefon al)', y: 0 }, { t: 'Ya biri kızarsa?', y: 0, cevap: 'Kızsın. Kızan kapatır.' }] }],
      next: 'h0b' },

    h0b: { set: 'ev', on: ['sabahat', 'fusun'], lines: [
      [N, 'Sekizi çeyrek geçe ilk sorun: on iki telefondan dördü hoparlörde, üçü sessizde, biri “Kırmızı Gül” çalıyor ve kimse susturamıyor.'],
      [N, 'Saadet Hanım telefonunu kulağından bir karış uzakta tutuyor. Füsun Hanım gözlüğünü iki kez değiştirip ekranı büyütmeye çalışıyor; ekran küçülüyor.'],
      ['sabahat', 'Kırk yıl dikiş makinesini çözdüm, bunlar beni çözüyor. Evladım, bir el at.'],
      [N, 'Kuzey alçılı koluyla kapıda duruyor; tek eliyle bir uzatma kablosu tutuyor.'],
      [N, 'Duru tahtanın önünde, kırmızı kalemin kapağını dişleriyle açıyor. “Sekiz buçukta ilk çağrı gelir” diyor. “Emekliler erken kalkar, dolandırıcılar da.”']],
      ipucu: 'On iki telefon, on iki kadın. Ne yaptığın, ilk çağrı geldiğinde salonun ne kadar hazır olacağını belirler.',
      choices: [
        { t: 'Masayı dolaş, her telefonu tek tek ayarla. Hoparlör, ses, sessiz.', to: 'h1', set: 'c8_telefon_sen' },
        { t: 'Tahtaya büyük harflerle yaz: “Yeşil tuş aç, kırmızı tuş kapat. Başka tuş yok.”', to: 'h1', set: 'c8_telefon_tahta' },
        { t: '“Kırmızı Gül” kimin? Önce onu bul, sustur.', to: 'h1', set: 'c8_telefon_gul' }] },

    h1: { set: 'ev', on: ['sabahat', 'duru', 'fusun'], lines: [
      [N, 'On iki telefon sırayla ayarlanmış; her birinin arkasında sahibinin adı, senin yazınla bantlanmış.', 'c8_telefon_sen'],
      [N, 'Tahtanın en üstünde kocaman harfler: “YEŞİL AÇ, KIRMIZI KAPAT.” Saadet Hanım her baktığında onaylarcasına başını sallıyor.', 'c8_telefon_tahta'],
      [N, '“Kırmızı Gül” Füsun Hanım’ın telefonuymuş. Kızı yüklemiş. Füsun Hanım susturmayı reddediyor: “Kızımın şarkısı.”', 'c8_telefon_gul'],
      [N, 'Dokuzu on geçe ilk çağrı Saadet Hanım’ın telefonuna geliyor. Saadet Hanım bir parmağını kaldırıyor ve salon susuyor.'],
      [N, 'Saadet Hanım kırk iki dakika boyunca damadının bir türlü bulamadığı işi anlatıyor. Savcı Bey önce sabırlı, sonra yorgun, en sonunda kapatıyor.'],
      [N, 'Füsun Hanım menekşelerini anlatıyor; yirmi üçünün adını tek tek. Nermin Hanım kocasının ameliyatını, Nesrin Hanım torununun düğününü.'],
      [N, 'Saat on bir olduğunda tahtada otuz yedi çağrı var. Hiçbirinde tek bir kuruş gitmemiş.']],
      ipucu: 'Bir tahtaya ne yazdığın, bir gün o tahtanın bir mahkemede okunup okunmayacağını belirler.',
      choices: [
        { t: '“Her çağrının saatini, numarasını, cümlesini yazalım. Rüstem’e lazım.”', to: 'h2', set: 'hat_kayit', adim: 'c8_maas.hat', guven: { rustem: +2 } },
        { t: '“Bir yarışma yapalım. En uzun oyalayana Sabahat Teyze’den bir börek.”', to: 'h2', set: 'hat_yaris', adim: 'c8_maas.hat', guven: { sabahat: +1, duru: +1 } }] },

    h2: { set: 'apartman', mood: 'gergin', on: ['fusun', 'sabahat'], lines: [
      [N, 'Duru tabloya iki sütun ekliyor: “Numara” ve “Cümle.” Teyzeler her çağrıdan sonra kalkıp yazıyor; Füsun Hanım’ın el yazısı en düzgünü.', 'hat_kayit'],
      [N, 'Tahtanın köşesine bir börek resmi çiziliyor. Saadet Hanım kırk iki dakikayla önde; Füsun Hanım “Menekşelerim daha uzun sürer” diye itiraz ediyor.', 'hat_yaris'],
      [N, 'Öğlene doğru ikinci katta bir zil çalıyor. Füsun Hanım aşağı inip kapı deliğinden bakıyor, sonra yukarı sesleniyor: “Bir kız. Kargo yelekli. Çok genç.”'],
      [N, 'Merdivenden iniyorsun. Füsun Hanım kızı mutfağına almış bile: on dokuzunda ya var ya yok, kargo yelekli, elinde boş bir koli. Gözleri ağlamaktan şiş.']],
      next: 'h2b' },

    h2b: { set: 'ev', on: ['fusun', 'sabahat'], lines: [
      [N, 'Füsun Hanım’ın mutfağı. Pencerede menekşeler, ortada bir masa, bir demlik. Kız bir sandalyede oturuyor; telefonu masada, durmadan titriyor.'],
      [N, 'Kız fısıldıyor: “İlk günüm. Bir ilandan buldum. Bir teyzeden bir paket alacaktım. Telefon ‘Füsun Hanım’ dedi. Siz misiniz?” Füsun Hanım başını sallıyor.'],
      ['fusun', 'İki yıl önce kapıma da biri geldi. Ben utancımdan yere baktım; o hiç utanmadı.'],
      [N, 'Kızın telefonu yine titriyor. Ekranda tek kelime: Ofis. Kız sana bakıyor; ne yapacağını senden bekliyor.']],
      ipucu: 'Bu kıza ne söylediğin, onun bu işi bugün mü bırakacağını yoksa sizin için mi yapacağını belirler.',
      choices: [
        { t: '“Açma. Evine git. Annen var mı? Annene git.”', to: 'h2c', set: 'k8_kiz_eve', adim: 'c8_maas.kiz', guven: { sabahat: +1, tayfun: +1 },
          buyuk: 'Kurye kızı evine, annesine gönderdin.' },
        { t: '“Açma. Aşağıda bir başkomiser var. Ona anlat.”', to: 'h2c', set: 'k8_kiz_rustem', adim: 'c8_maas.kiz', guven: { rustem: +1 },
          buyuk: 'Kurye kızı Rüstem’e götürdün.' },
        { t: '“Aç. ‘Teslim aldım, akşam getiriyorum’ de. Sonra bize yardım et.”', to: 'h2c', set: 'k8_kiz_ajan', adim: 'c8_maas.kiz', guven: { rustem: +2, tayfun: -1 },
          buyuk: 'Kurye kızı Savcı Bey’e karşı kullandın.' }] },

    h2c: { set: 'ev', on: ['fusun', 'sabahat', 'rustem'], lines: [
      [N, 'Kız çağrıyı reddediyor. Telefon yine çalıyor; bu kez telefonu tamamen kapatıp yeleğini çıkarıyor. Füsun Hanım ona bir revani paketliyor.', 'k8_kiz_eve'],
      [N, 'Kız kapıda dönüp “Annem Gaziosmanpaşa’da” diyor. “Bir saatte giderim.” Füsun Hanım “Bir saatte git” diyor. “İki saat sürerse ara.”', 'k8_kiz_eve'],
      [N, 'Rüstem merdivenden çıkıp mutfağın kapısında duruyor. Kız ona bakınca ağlamaya başlıyor. Rüstem eğilip “Kızım, dürüm sever misin?” diyor.', 'k8_kiz_rustem'],
      [N, 'Kız telefonu açıp sesini toparlıyor: “Teslim aldım. Akşam getiriyorum.” Kapatınca elleri titriyor. Rüstem merdivende bir şey yazıyor: “Ofis, akşam altı.”', 'k8_kiz_ajan'],
      ['rustem', 'Bu kız cumartesi Altın Saray’a çağrılacak. Bodrumda bir teslim var. Biz de orada olacağız.', 'k8_kiz_ajan'],
      [N, 'Füsun Hanım kızın arkasından kapıyı kapatıyor ve bir süre kapıya yaslanıyor. “İki yıl önce biri bana da bir yol gösterseydi” diyor.']],
      next: 'h2f' },

    h2f: { set: 'apartman', on: ['rustem', 'fusun'], lines: [
      [N, 'Apartmanın önünde beyaz bir minibüs duruyor; yanında kamerasıyla bir muhabir. Füsun Hanım’ın kızı sabah bir arkadaşına anlatmış; arkadaş bir haber kanalında.'],
      ['rustem', 'Haber olursa Savcı Bey cumartesi düğüne gelmez. Ama haber olursa yüz teyze daha kapatmayı öğrenir.'],
      [N, 'Muhabir zile basıp “Teyzelerin çağrı merkezi burası mı?” diye soruyor. Yukarıda on iki kadın pencereye üşüşüyor.'],
      [N, 'Saadet Hanım pencereden “Rujumu sürmeden kimse çekmesin!” diye sesleniyor. Rüstem gözlerini kapatıyor.'],
      [N, 'Muhabir kamerasını omzuna alıp apartmanın tabelasını çekiyor: Huzur Apartmanı. Rüstem bir adım öne çıkıp ceketini düzeltiyor; kameraya girmemeye çalışan biri gibi.']],
      ipucu: 'Bir haber bir kişiyi kaçırır, yüz kişiyi uyarır. Ne seçtiğin, cumartesi gecesinin nasıl geçeceğini değiştirebilir.',
      choices: [
        { t: 'Kapıya in: “Cumartesiden sonra gelin. Söz, ilk siz çekersiniz.”', to: 'h2d', set: 'c8_tv_sonra' },
        { t: 'Sabahat Teyze konuşsun, ama yüzü ve adı olmadan.', to: 'h2d', set: 'c8_tv_sabahat' },
        { t: 'Duru’yu yolla. Kamerada bir “teyze” olsun; Derya gibi, uydurma biri.', to: 'h2d', set: 'c8_tv_duru' }] },

    h2d: { set: 'ev', on: ['sabahat', 'duru'], lines: [
      [N, 'Muhabir kartını bırakıp gidiyor. Rüstem sigarasız bir nefes veriyor: “Cumartesiden sonra. Herkes duysun.”', 'c8_tv_sonra'],
      [N, 'Sabahat Teyze kamerada yalnızca elleriyle görünüyor; iğne izli, menekşe kokulu eller. “Kapatmayın, oyalayın” diyor. “Biz dikeriz, onlar giyer.”', 'c8_tv_sabahat'],
      [N, 'Duru kameraya Saadet Hanım’ın sesiyle konuşuyor; muhabir “Siz kaç yaşındasınız teyzeciğim?” diye soruyor. Duru “Seksen” diyor, yirmi yedi yaşında.', 'c8_tv_duru'],
      [N, 'Saat iki. Salonda ellinci çağrı. Sonra masanın ortasındaki tuşlu telefon titriyor. Ekranda: Savcı.'],
      [N, 'Salon susuyor. On iki kadın aynı anda tuşlu telefona bakıyor. Sabahat Teyze gözlüğünü takıp ekrana bakıyor.'],
      ['sabahat', 'Bu sefer ben konuşacağım. Ya da sen. Seç evladım. Bu telefon o akşam senin elindeydi.'],
      [N, 'Kibar ses bu hafta senin sesini de duydu; Sabahat Teyze’nin sesini, Duru’nun Sabahat Teyze sesini. Şimdi kimin sesini duyacak?']],
      ipucu: 'Savcı Bey’in bugün kimin sesini duyacağı, cumartesi bir bodrumda kime ne söyleyeceğini belirler.',
      choices: [
        { t: 'Sabahat Teyze konuşsun. Bütün kırk yıllık sabrıyla.', to: 'h2e', set: 'k8_sabahat_nasihat', guven: { sabahat: +2 },
          buyuk: 'Savcı Bey’e Sabahat Teyze’nin kendi sesiyle konuşmasına izin verdin.' },
        { t: 'Telefonu al. Kendi sesinle: “Benimle konuşun Cüneyt Bey.”', to: 'h2e', set: 'k8_sen_cuneyt', guven: { kuzey: +1, rustem: -1 },
          buyuk: 'Savcı Bey’i kendi sesinle, adıyla aradın.' }] },

    h2e: { set: 'ev', on: ['sabahat', 'duru', 'cuneyt'], lines: [
      ['sabahat', 'Oğlum. Sen bir annenin oğlusun. Annen terziymiş, duydum. Bir terzi kimsenin kumaşını çalmaz. Sen ne yapıyorsun?', 'k8_sabahat_nasihat'],
      [N, 'Hattın öbür ucunda uzun bir sessizlik var. Sonra kibar ses, ilk kez kırılarak: “Sabahat Hanım, annemi nereden biliyorsunuz?”', 'k8_sabahat_nasihat'],
      ['sabahat', 'Bir terzi bir terziyi bilir. Kırk sekiz dakika konuşacağız seninle. Sonra sen kapatacaksın. Ben değil.', 'k8_sabahat_nasihat'],
      [N, '“Cüneyt Bey” diyorsun. Hattın öbür ucunda bir nefes, sonra bir kahkaha. “Kargoyol, on ikinci kat” diyor. “Kanaryanın adını hâlâ söylemediniz.”', 'k8_sen_cuneyt'],
      ['cuneyt', 'Cumartesi bir düğündeyim. Gelin. Size bir teklifim olacak. Kibar bir teklif.', 'k8_sen_cuneyt'],
      [N, 'Hat kapanıyor. Salonda biri ilk kez alkışlıyor; sonra on iki kadın birden.']],
      next: 'h3' },

    h3: { set: 'ev', on: ['sabahat'], lines: [
      [N, 'Saat üç. Salonun balkonu; teyzelerin sesinden bir nefes. Telefonunda Serkan Bey’in adı yanıp sönüyor; arama değil, mesaj.']],
      ipucu: 'Serkan Bey sana bir şey söylemek istiyor. Ona nasıl cevap verdiğin, onun cuma ne yapacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'serkan', soru: 'Serkan Bey yazıyor.', akis: [
        ['serkan', 'cuma imza unutma. saat on', 'k7_serkan_kabul'],
        ['serkan', 'bugün işe gelmedim. kızım hastanede', 'k7_serkan_red'],
        ['serkan', 'denetim bitti. bir şey çıkmadı. sen de bir şey demedin', 'k7_serkan_oyna'],
        ['serkan', 'bir şey soracağım. o adam kimseye zarar verecek mi gerçekten'],
        { secenek: [
          { t: 'Verdi bile. Kırk iki kişiye.', y: 1, sonuc: 'gercek', cevap: [['serkan', 'biliyorum'], ['serkan', 'biliyordum']] },
          { t: 'Bilmiyorum Serkan Bey.', y: 0, cevap: [['serkan', 'ben de bilmiyorum. bilmemeyi seçtim']] },
          { t: 'Bunu bana sormayın.', y: -1, cevap: [['serkan', 'kime sorayım']] }] },
        ['serkan', 'rüstem beni aradı. yarın gideceğim. kızım için'],
        { secenek: [
          { t: 'Gidin. Kızınız için.', y: 1, cevap: [['serkan', 'tamam']] },
          { t: 'Geç kaldınız.', y: -1, cevap: [['serkan', 'biliyorum']] }] }],
        sonucMetni: { iyi: 'Serkan Bey bir şey yazıp siliyor. Sonra “teşekkürler” yazıyor.', orta: 'Serkan Bey “tamam” yazıyor.', kotu: 'Serkan Bey çevrimdışı oluyor.' } },
      choices: [
        { t: 'Serkan Bey’e gerçeği yazdın.', to: 'h3k', sonuc: 'gercek', set: 'g8_serkan_gercek', guven: { rustem: +1 } },
        { t: 'Serkan Bey’le yazıştın.', to: 'h3k', set: 'g8_serkan_yazisti' }] },

    h3k: { set: 'ev', on: ['sabahat', 'duru'], lines: [
      [N, 'Balkondan içeri döndüğünde salonda bir alkış kopuyor. Nermin Hanım bir sahte savcıyı tam altmış bir dakika oyalamış; adam en sonunda “Teyzeciğim, ben aslında savcı değilim” deyip kapatmış.'],
      ['duru', 'İtiraf etti! Telefonda itiraf etti! Bunu tahtaya yazıyorum, kırmızıyla.'],
      ['sabahat', 'Nermin kırk yıldır kocasını da böyle konuşturur. Adam bir kere bile yalan söyleyemedi.'],
      [N, 'Saat dört; tahtada yetmiş iki çağrı var. Füsun Hanım herkese limonata dağıtıyor, bardakların dibinde nane yaprakları.'],
      [N, 'Kuzey kapıdan başını uzatıyor; kolu hâlâ askıda. “Bayrampaşa’ya gidiyorum” diyor. “Altın Saray’a bakacağım. Gelir misin?”'],
      [N, 'Tam o sırada Füsun Hanım’ın telefonu “Kırmızı Gül” çalmaya başlıyor. Salon bir ağızdan şarkıya eşlik ediyor; Duru tahtaya bir nota çiziyor.', 'c8_telefon_gul']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kırmızıyla yaz.', y: 1, cevap: 'Yazdım. İki kere.' }, { t: '(alkışla)', y: 1 }, { t: 'Belki yalan söylüyordu.', y: -1, cevap: 'Savcı değilim derken mi? Hiç sanmam.' }] }],
      next: 'h3b' },

    h3b: { set: 'ev', on: ['duru'], lines: [
      [N, 'Kuzey’in arkasından telefonun çalıyor. Serkan Bey. Bu sefer arıyor.'],
      [N, '“Bugün işe gitmedim” diyor. Sesi kırık. “Kızımın tahlilleri iyi. Ben iyi değilim. Kime ne vereceğimi bilmiyorum artık.”', '!k7_serkan_kabul'],
      [N, '“Öğlen ofisten çıktım, kızımı tahliline ben götürdüm” diyor. Sesi kırık. “Tahliller iyi. Ben iyi değilim. Sana bir zarf verdim, şimdi kime ne vereceğimi bilmiyorum.”', 'k7_serkan_kabul'],
      [N, '“Sana bir şey söyleyeceğim. Cumartesi Cüneyt bir şey götürecek düğüne. Bir anahtar. Bana bir kere gösterdi.”'],
      [N, 'Hattın öbür ucunda bir çocuk sesi: “Baba, kiminle konuşuyorsun?”'],
      [N, 'Serkan Bey bir süre susuyor. Sonra “Duru’ya söyle, tutanakları yırttım” diyor. “Hepsini.”']],
      ipucu: 'Serkan Bey bir kapı arıyor. Ne söylediğin, onun cumartesiden sonra hangi tarafta duracağını değiştirebilir.',
      choices: [
        { t: '“Rüstem’e gidin Serkan Bey. Bugün. Kendiniz anlatın.”', to: 'h4', set: 'c8_serkan_rustem' },
        { t: '“Anahtarı bana anlatın. Gerisini ben söylerim, adınızı da iyi söylerim.”', to: 'h4', set: 'c8_serkan_anahtar' },
        { t: 'Kapat. Bugün onun derdi değil.', to: 'h4', set: 'c8_serkan_kapat' }] },

    h4: { set: 'sokak', on: ['kuzey', 'tayfun'], lines: [
      [N, 'Akşamüstü beş, Bayrampaşa. Bir ana cadde, bir pazar yeri ve kocaman bir tabela: “Altın Saray Düğün Salonu.” Kuzey kolu askıda, karşı kaldırımda bekliyor; yanında Tayfun.'],
      ['tayfun', 'Bodrum kapısı arkada. Mutfaktan girilir. Teslimi hep orada yaparlardı. Kasa da orada, et dolaplarının yanında.'],
      ['kuzey', 'Salonun şalteri de bodrumda. Işıkçılar her şeyi bilir. Cumartesi gece dokuzda takı töreninde ışıklar en parlak olur.'],
      [N, 'Tayfun kapüşonunu indirmiş, saçları taranmış. Rüstem onu bir sivil polisle buraya getirmiş.', 'k7_tayfun_rustem'],
      [N, 'Tayfun’un elinde öğrenci kartı var. “Okula kayıt yaptırdım” diyor ilk iş. “Sonra buraya geldim.”', 'k7_tayfun_kart'],
      [N, 'Tayfun’un annesi arka sokakta bir arabada bekliyor. “Annem gelmek istedi” diyor. “Beni bir daha bırakmıyor.”', 'k7_tayfun_anne'],
      [N, 'Tayfun ile Kuzey bir an birbirine bakıyor; vapurdaki o akşam ikisinin de aklında.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sen de mi geleceksin?', y: 1, cevap: 'Gelirim. Bu sefer kurye değil.' }, { t: '(bodrum kapısına bak)', y: 0 }, { t: 'Tehlikeli, Tayfun.', y: 0, cevap: 'Her şey tehlikeli. Annem bile.' }] }],
      next: 'h4c' },

    h4c: { set: 'sokak', on: ['tayfun'], lines: [
      [N, 'Arka sokaktan zayıf, başörtülü bir kadın yürüyerek geliyor; koluna hastane bilekliği takılı. Tayfun’un annesi.', 'k7_tayfun_anne'],
      [N, 'Tayfun telefonda annesiyle konuşuyor; dünkü ameliyat iyi geçmiş. Kapatınca sana dönüyor: “Kan bulundu. Annem bulanlara dua ediyor.”', '!k7_tayfun_anne'],
      [N, 'Tayfun Altın Saray’ın arka kapısına bakıyor. Cumartesi gecesi o kapıya bir teslim için çağrılmış.'],
      [N, 'Kapının yanında bir et kamyonu boşaltılıyor. Kasaplar Tayfun’u tanıyor gibi başlarıyla selam veriyor; Tayfun selam vermiyor.'],
      ['tayfun', 'Cumartesi gelirsem beni tanırlar. Gelmezsem şüphelenirler. Sen söyle, ne yapayım?']],
      ipucu: 'Tayfun bir kere daha bir kapıdan girecek ya da girmeyecek. Ne dediğin, cumartesi gecesi onun nerede olacağını belirler.',
      choices: [
        { t: '“Gel, ama Rüstem’in adamlarıyla. Yalnız değilsin.”', to: 'h4b', set: 'c8_tayfun_gel' },
        { t: '“Gelmek zorundaysan gel. Ama hiçbir şeye dokunma, ilk fırsatta çık.”', to: 'h4b', set: 'c8_tayfun_gelme' },
        { t: '“Sen bilirsin Tayfun. Kendi kararın.”', to: 'h4b', set: 'c8_tayfun_kendi' }] },

    h4b: { set: 'gazino', on: ['kuzey'], lines: [
      [N, 'Altın Saray’ın içi: kristal avizeler, desenli parke, yüz masa, her masada bir mum. Bir garson cumartesi günkü düğün için masa kartlarını diziyor.'],
      [N, 'Kuzey sette çalıştığını söyleyip içeri girmenizi sağlıyor. Garson başını kaldırmadan “Işıkçı mısınız? Şalter aşağıda” diyor.']],
      next: 'h4d' },

    h4d: { set: 'gazino', on: ['kuzey'], lines: [
      [N, 'Garson masa kartlarını bırakıp telefona koşuyor. Masa on dörtte iki kart duruyor, altın yaldızlı harflerle.'],
      [N, 'Birincisi “Cüneyt Aksoy.” İkincisi “Sabahat Hanım.” Altında küçük bir not: “Kız tarafının terzisi, onur konuğu.”'],
      ['kuzey', 'Babaannemi davet etmiş. Kendi masasına. Bu adam bizimle oynuyor.'],
      [N, 'Kuzey’in sağlam eli kartın üstünde duruyor. Mutfaktan garsonun ayak sesleri geliyor.'],
      [N, 'Masa on beşin kartında yalnızca “Kız tarafı, akrabalar” yazıyor. Mumlar cumartesi yakılacak; şimdilik soğuk ve beyaz.'],
      [N, 'Avizenin altında bir merdiven duruyor; biri ampulleri tek tek değiştiriyor. Kuzey başını kaldırıp “Cumartesi burası gündüz gibi olacak” diyor.']],
      ipucu: 'Bir masa kartı bir tuzak da olabilir, bir fırsat da. Ne yaptığın, cumartesi gecesi masa on dörtte kimin oturacağını değiştirebilir.',
      choices: [
        { t: 'Sabahat Teyze’nin kartını cebine koy. O masaya oturmayacak.', to: 'g8ara', set: 'c8_kart_al' },
        { t: 'Kartların fotoğrafını çek, yerinde bırak. Rüstem bilsin.', to: 'g8ara', set: 'c8_kart_foto' },
        { t: 'Sabahat Teyze’nin kartını başka masaya, on beşe koy. Yakın ama yan masada.', to: 'g8ara', set: 'c8_kart_degis' }] },

    g8ara: { set: 'gazino', lines: [
      [N, 'Garson mutfağa girince salonda yalnız kalıyorsunuz. Cumartesi her şey burada olacak.']],
      ipucu: 'Masa kartları, mum dipleri ve masa örtülerinin altı. Bir düğün salonu her şeyi saklar.',
      oyun: { tur: 'ara', soru: 'Garson dönmeden salonu kolaçan et.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında on dördüncü masanın kartı duruyor: “C. Aksoy, damat tarafı.” Kartın arkasına küçük bir anahtar bantlanmış.' },
          { yer: 'duvar', ad: 'Sahne perdesi', t: 'Perdenin arkasında bir kapı. Üstünde “Personel” yazıyor; aşağı inen beton merdivenin başı.' },
          { yer: 'mum', ad: 'Sahne ışıkları', bos: true, t: 'Işıkların dibinde bir önceki düğünden kalma bir pirinç. Biri gelinin üstüne atmayı unutmuş.' },
          { yer: 'sandalye', ad: 'Basamaklar', bos: true, t: 'Basamakta bir çocuk ayakkabısı. Tek. Sahibi geçen hafta oynarken kaybetmiş.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir halay izi. Kırk yıllık bir salonun parkesinde bin halay izi var.' }] },
      choices: [
        { t: 'Masa on dördü ve bodrum kapısını buldun.', to: 'h4e', sonuc: 'tamam', set: 'g8_salon_tamam', adim: 'c8_maas.salon', guven: { kuzey: +1 } },
        { t: 'Garson döndü, yarım kaldı.', to: 'h4e', set: 'g8_salon_yarim' }] },

    h4e: { set: 'kafe', on: ['rustem'], lines: [
      [N, 'Akşam Vatan’ın karşısındaki çiğ köftecide Rüstem bir peçeteye salonun planını çiziyor; dürümün yağı kâğıda geçiyor.'],
      [N, 'Rüstem’in yanında bir kutu baklava var. “Hanım yolladı” diyor. “Otuzuncu yıl için. Herkese.”'],
      ['rustem', 'Cumartesi gecesi üstünde ne taşıyacaksın, ona karar ver. Bir şey. Fazlası dikkat çeker.'],
      [N, 'Masaya üç şey koyuyor: minicik bir kulaklık, Duru’nun teyze sesinin kayıtlı olduğu eski bir telefon ve Sabahat Teyze’nin yollattığı iplikli bir iğne.']],
      ipucu: 'Bir kulaklık, bir ses, bir iğne. Hangisini taşıdığın, cumartesi gecesi neye güveneceğini değiştirir.',
      choices: [
        { t: 'Kulaklık. Rüstem’in sesi kulağında olsun.', to: 'h5', set: 'c8_tasi_kulaklik' },
        { t: 'Duru’nun kayıtlı sesi. Bir teyze lazım olursa diye.', to: 'h5', set: 'c8_tasi_ses' },
        { t: 'Sabahat Teyze’nin iğnesi. Yakana.', to: 'h5', set: 'c8_tasi_igne' }] },

    h5: { set: 'sokak', on: ['kuzey', 'duru'], lines: [
      [N, 'Cuma akşamı altı, Duru’nun evinin önü. Yarın bir düğüne gideceksiniz ve hiçbirinizin düğün kıyafeti yok.'],
      [N, 'Kuzey bir takım elbise getirmiş, lacivert ve dar kesim; bir galada giymiş. Duru bir poşet uzatıyor: Sabahat Teyze’nin kırk yıl önce diktiği siyah bir takım.'],
      ['duru', 'Sabahat Teyze “Bu takımı bir damat için diktim, düğün olmadı, damat gitti” dedi. “Bir gün bir düğüne gitsin istedim.”'],
      ['kuzey', 'Ya da kendi kıyafetinle gel. Bir çağrı merkezcisi düğüne de böyle gelir. Kimse bakmaz. En iyi kılık budur.']],
      ipucu: 'Yarın ne giydiğin, düğünde kimin seni nasıl göreceğini belirler.',
      choices: [
        { t: 'Kuzey’in laciverti. Dar kesim, gala.', to: 'h5c', set: 'takim_kuzey', guven: { kuzey: +1 } },
        { t: 'Sabahat Teyze’nin siyahı. Duru’nun poşetinden.', to: 'h5c', set: 'takim_duru', guven: { duru: +1, sabahat: +1 } },
        { t: 'Kendi kıyafetin.', to: 'h5c', set: 'takim_kendi', guven: { rustem: +1 } }] },

    h5c: { set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], lines: [
      [N, 'Duru bir anda duruyor ve ayaklarına bakıyor. Spor ayakkabı; biri bantla yapıştırılmış.'],
      ['duru', 'Ayakkabı. Düğün ayakkabım yok. Bütün kolilerimi topladım, bir tane topuklu yok. Derya’nın bile yok.'],
      [N, 'Kuzey alçılı koluyla telefonuna bakıyor; saat dokuz, dükkânlar kapanıyor. Sabahat Teyze’nin dolabında kırk yıllık bir çift rugan ayakkabı var; bunu Duru da biliyor, sen de.'],
      [N, 'Kadıköy çarşısında tek bir ayakkabıcı hâlâ açık; vitrini yarı karanlık.'],
      ['kuzey', 'Işıkçılar ayakkabıya bakar. Ayakkabı yanlışsa adam yanlış yürür, gölge yanlış düşer.'],
      [N, 'Duru bantlı ayakkabısının ucuyla kaldırımdaki bir taşı itiyor. “Derya topuklu giyerdi” diyor. “Duru giymez.”']],
      ipucu: 'Bir çift ayakkabı yarın gece kimin nasıl yürüyeceğini belirler. Ne yaptığın, Duru’nun bu düğüne nasıl gireceğini değiştirir.',
      choices: [
        { t: 'Ayakkabıcıya koşun. Parasını sen ver.', to: 'h5b', set: 'c8_ayakkabi_al' },
        { t: 'Sabahat Teyze’yi ara: “Rugan ayakkabılar duruyor mu?”', to: 'h5b', set: 'c8_ayakkabi_sabahat' },
        { t: '“Spor ayakkabıyla git. Kaçmak gerekirse en iyisi o.”', to: 'h5b', set: 'c8_ayakkabi_spor' }] },

    h5b: { set: 'sokak', mood: 'gece', son: true, on: ['kuzey', 'duru'], lines: [
      [N, 'Lacivert takım omuzlarında biraz geniş; Kuzey’in ölçüsü. Kuzey kravatını tek eliyle bağlamaya çalışıp beceremiyor. Duru gülüp kravatı ikinize de bağlıyor.', 'takim_kuzey'],
      [N, 'Siyah takım tam oturuyor; sanki kırk yıl önce senin için dikilmiş. Duru “Sabahat Teyze ölçünü almış olabilir mi?” diye soruyor. Muhtemelen almış.', 'takim_duru'],
      [N, 'Kendi gömleğin, kendi pantolonun. Kuzey seni baştan aşağı süzüp başparmağını kaldırıyor. “Kimse bakmaz” diyor. “Bu iyi bir şey.”', 'takim_kendi'],
      [N, 'Rüstem’den bir mesaj geliyor: “Yarın akşam yedi. Arka sokakta gri araba. Kimse kahramanlık yapmıyor. Gelinin gecesi bu.”'],
      [N, 'Tuşlu telefon cebinde titriyor. Tek kelime: “Masa on dört.”'],
      [N, 'Cebinde Sabahat Teyze’nin masa kartı. Masa on dörtte yarın onun yeri boş kalacak.', 'c8_kart_al'],
      [N, 'Rüstem kart fotoğrafına cevap yazmış: “Sabahat Hanım o masaya oturmayacak. Ama adam onu bekleyecek. İyi.”', 'c8_kart_foto'],
      [N, 'Masa on beşteki kartı düşünüyorsun. Sabahat Teyze yarın Cüneyt’e bir masa uzaklıkta olacak; bunu ona söylemedin.', 'c8_kart_degis'],
      [N, 'Duru yeni ayakkabılarını kutusundan çıkarıp kaldırımın ortasında deniyor. Topuk sesi metrobüs gürültüsünü bir an bastırıyor.', 'c8_ayakkabi_al'],
      [N, 'Sabahat Teyze’nin rugan ayakkabıları Duru’nun ayağında; bir numara büyük, burnuna pamuk konmuş. “Kırk yıl önce bir gelin giydi bunları” diyor Duru.', 'c8_ayakkabi_sabahat'],
      [N, 'Duru bantlı spor ayakkabısını yeniden bağlıyor. “Kaçmak gerekirse ilk ben kaçarım” diyor. Kuzey gülüyor.', 'c8_ayakkabi_spor'],
      [N, 'Kulaklık cebinde, minicik. Rüstem yarın gece hep kulağında olacak.', 'c8_tasi_kulaklik'],
      [N, 'Sabahat Teyze’nin iğnesi yakanda. İplik mor; hırkasının ipliği.', 'c8_tasi_igne'],
      [N, 'Duru’nun telefonunda akşam haberlerinin bir parçası dönüyor: kamerada seksen yaşında bir “teyze”, yirmi yedi yaşında bir ses. Duru utanarak gülüyor.', 'c8_tv_duru'],
      [N, 'Akşam haberlerinde iğne izli iki el ve bir ses: “Kapatmayın, oyalayın.” Sabahat Teyze’nin elleri, adsız.', 'c8_tv_sabahat'],
      [N, 'Tayfun’dan bir mesaj: “Yarın geliyorum. Rüstem’in adamı yanımda olacak.”', 'c8_tayfun_gel'],
      [N, 'Serkan Bey bir daha aramadı. Telefonunda cevapsız bir çağrı, sonra hiçbir şey.', 'c8_serkan_kapat'],
      [N, 'Serkan Bey’den bir mesaj: “Vatan’dayım. Başkomiser’e anlattım. Kızımı annem aldı.”', 'c8_serkan_rustem'],
      [N, 'Serkan Bey’den bir mesaj: “Anahtar küçük, pirinç. Kasanın değil, kasanın içindeki kutunun. Gerisini sen söyle.”', 'c8_serkan_anahtar'],
      [N, 'Tayfun’dan bir mesaj: “Yarın geliyorum. Hiçbir şeye dokunmayacağım. Söz.”', 'c8_tayfun_gelme']],
      gelecek: 'Yarın gece Altın Saray’da bir düğün var. Masa on dörtte bir adam ve bodrumda bir kasa seni bekliyor.' }
  }
};
