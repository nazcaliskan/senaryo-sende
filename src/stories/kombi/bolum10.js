import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 10 (final): "Sıcak Su"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: sokak (Tophane, sabah), ev (dükkânın içi), apartman (akşam); sonlar: ev, okul, sokak, kafe, apartman.
// KARAKTERLER: ceren, yigit, arda, selin.
// Okunan önceki bayraklar: heyet_isim / heyet_tanik / heyet_disari, kitap_evet, maske_kapat, kaan_yuz / kaan_affet, nadir_kombi.
// Bu bölümün bayrakları: sabah_dukkan / sabah_arda (son sabah), son_* (son karar).
// Akış: sokak/safak (son sabah, Arda) → apartman/safak (yeni kombinin kutusu) → sokak (yokuş, taksi radyosu) → sokak (kuyruk, Hatice
//   Teyze’nin terliği) → ev (dükkân, son sayfa) → ev (yeni defterin ilk satırı) → sokak (eşik) → ev (Yiğit’in contası, dört bardak) → son karar.
// heyet_disari yolunda Ceren yeni defteri sensiz açar: j1 → j2s.

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Sıcak Su', on: ['arda'], lines: [
      [N, 'Kışın son sabahı. Takvim mart diyor. Pencerede kar yok artık. Cihangir’in çatılarında güneş. Ev sıcak. Kombi çalışıyor. Bir öksürüyor, bir vınlıyor.'],
      [N, 'Nadir Bey kanepende uyuyor, horluyor. Gece Antalya hikâyeleri anlattı, üç saat. Ya da kendi dairesinde, bavulunu açmadan.', 'nadir_kombi'],
      [N, 'Nadir Bey mutfakta. Hasır şapkası başında, pijamasıyla. Kombinin önünde durmuş, kulağını kapağına dayamış. “Bir öksürüyor” diyor. “Ben de sabahları öksürürüm. Yaşlandı. Ama şimdi yeni bir kombi geliyor.”', 'nadir_kombi'],
      [N, 'Nadir Bey bir not bırakmış masaya, gitmeden. Kâğıdın üstünde titrek bir yazı: “Kiracım beni yazmış. Okudum. Güldüm. Bu ay kira yüzde on eksik. Bir kerelik. Nadir.”', 'nadir_gazeteci'],
      [N, 'Masada Arda’nın zarfı. Viyana. Bir orkestra. Bir yıl. Bir ay sonra. Arda dün gece kapıda “Gitmeli miyim?” diye sordu. Cevap vermedin. Arda bekliyor.'],
      [N, 'Telefonda Ceren’in mesajı. “Yarın sabah dükkâna gelir misin? Babamın defterinin son sayfasının arkasına bir şey yazmış.” Saat dokuzda. Tophane.'],
      [N, 'Kapının altından bir kâğıt girmiş. Apartmanın yönetim duyurusu, Bülent Abi’nin el yazısı: “Bu akşam saat yedide merdiven boşluğunda toplantı. Gündem: Kombiler. Ve yemek. Herkes bir şey getirsin. Doğalgaz şirketi davetli değil.”'],
      [N, 'Merdivenin başında, dördüncü katta, Arda. Kapısının önünde, bir basamakta, çello yok. Bir kahve fincanı. Seni bekliyor. Seni görünce kalkıyor.'],
      ['arda', 'Bir cevap istemiyorum. Sadece... gitmeden önce bir kahve. Ya da gitmeden önce bir şey. Bilmiyorum. Bir kahve.'],
      [N, 'Saat sekiz buçuk. Tophane yarım saat. Arda’nın kahvesi beş dakika. Ya da on. Ya da bir sabah.']],
      ipucu: 'Kışın son sabahı. Önce kimin kapısına gittiğin, bu hikâyenin hangi kapıda biteceğini belirleyebilir.',
      choices: [
        { t: '“Önce Tophane. Sonra kahve. Söz.” Dükkâna git.', to: 'j0a', set: 'sabah_dukkan', guven: { ceren: +1 } },
        { t: 'Arda’nın yanına otur, basamağa. “Kahve. Şimdi.”', to: 'j0a', set: 'sabah_arda', guven: { arda: +1 } }] },

    j0a: { set: 'apartman', mood: 'safak', on: ['bulent'], tepki: [{ satir: 2, secenekler: [{ t: 'Kutuda ne var abi?', y: 1, ifade: 'saskin', cevap: 'Kombi. Belki. Belki değil.' }, { t: '(kenara çekil)', y: 0 }, { t: 'Abi, adamlar yoruldu.', y: -1, cevap: 'Yorulsunlar. Ben de yoruldum.' }] }], lines: [
      [N, 'Merdiven boşluğunda bir gürültü. İki adam, kocaman bir karton kutu. Kutunun üstünde bir kombi resmi ve kırmızı harflerle: “Bu taraf yukarı.”'],
      [N, 'Kutu ters. Bülent Abi sahanlıkta, kollarını açmış, trafik polisi gibi. “Sola! Sola! Benim solum değil, sizin solunuz!”'],
      ['bulent', 'Nadir Bey yeni kombi almış. Bu sabah gelmiş. Ama ben açmadan girmez bu kutu. İçinde dinleme cihazı olabilir. Doğalgaz şirketinin.'],
      [N, 'Adamlardan biri kutuyu bırakıyor. Alnını siliyor. “Abi, biz kargocuyuz” diyor. “Doğalgazla işimiz yok.” Bülent Abi gözlerini kısıyor. “Kargo şirketi de onların” diyor.'],
      [N, 'Kutunun yan tarafında bir etiket. “Montaj: Usta Kemal Isı. Yetkili servis değildir.” Biri kalemle yazmış. Yiğit’in yazısı. Ters “s”leri var.'],
      [N, 'Bülent Abi etiketi görünce yumuşuyor. Kutuyu okşuyor. “Bunu bizim kız takacak” diyor, adamlara. “Dikkatli taşıyın. Kızın elleri değerli.”'],
      [N, 'Adamlar kutuyu bir daha kaldırıyor. Bu sefer düz. Bir basamak. İki. Kutu senin kapının önüne iniyor. Kapıyı açık bırakıp çıkıyorsun.']],
      next: 'j0b' },
    j0b: { set: 'sokak', mood: 'safak', on: ['arda'], lines: [
      [N, 'Arda başını sallıyor. “Tamam” diyor. “Sonra.” Fincanını kaldırıyor, bir kadeh gibi. Merdivenden inerken arkandan bir ses: çello değil, bir ıslık. Aynı parça. Sonu olan parça. Arda ıslıkla çalıyor, yanlış notalarla, gülerek.', 'sabah_dukkan'],
      [N, 'Basamağa oturuyorsun. Arda ikinci fincanı uzatıyor, zaten hazırmış. Türk kahvesi. Köpüklü. “Annemden öğrendim” diyor. “Konservatuvarda tek öğrendiğim şey bu değil ama en işe yarayanı bu.”', 'sabah_arda'],
      ['arda', 'Biliyor musun, altı ay boyunca o parçayı çalarken hep aynı şeyi düşündüm. Alttaki komşu kim acaba. Duyuyor mu. Kızıyor mu. Bir gün kapımı çalacak mı. Sonra bir petek patladı ve sen çaldın. Kızgın. Bereli. Çok komiktin.', 'sabah_arda'],
      [N, 'Kahveni bitiriyorsun. Arda fincanını ters çeviriyor, tabağın üstüne. “Falına bakayım mı?” diyor. Bakıyor. “Bir yol görüyorum” diyor. “Bir de bir kombi. Bir de... bir çello mu bu, bir boru anahtarı mı? Bilemedim.” Gülüyorsun. Arda da gülüyor, ama gözleri gülmüyor tam.', 'sabah_arda'],
      [N, 'Sokak. Cihangir’in yokuşu. Kar erimiş, kaldırımlarda su birikintileri. Köşedeki bakkal kepengi açıyor, seni görünce el sallıyor: “Kombi düzeldi mi abi/abla? Bülent anlattı, usta kız mı yaptı?” Bakkal bile biliyor.'],
      [N, 'Yokuşun dibinde bir taksi. Taksici radyoyu açmış, bir sabah programı. Spiker bir şey okuyor: “Bir tüketici hakem heyeti dün bir yetkili servis zincirinin başvurusunu reddetti. Sosyal medyada ‘Usta Kemal’in Defteri’ etiketi gündemde.” Taksici dönüp bakıyor: “Bunu duydun mu? Kırk yıllık defter, kız ortaya çıkarmış. Helal.”'],
      [N, 'Tophane’ye iniyorsun. Dükkânın önünde bir kuyruk var. Beş kişi. Ellerinde kâğıtlar, faturalar, telefon ekranları. Biri Hatice Teyze’nin komşusu. Biri Bülent Abi’nin kuzeni. Hepsi kombilerine “bitti” denmiş insanlar. Yiğit kuyruğu düzenliyor, bir deftere isim yazıyor. Babasının defteri gibi değil. Spiralli, yeni.']],
      next: 'j0c' },

    j0c: { set: 'sokak', mood: 'safak', on: ['yigit'], tepki: [{ satir: 4, secenekler: [{ t: 'Sıra sıra, teyzeler!', y: 1, ifade: 'kahkaha', cevap: 'Ben de onu diyorum!' }, { t: '(kuyruğa gir)', y: 0 }, { t: 'Bu ne kalabalık?', y: -1, cevap: 'Bizim kalabalık bu.' }] }], lines: [
      [N, 'Kuyruğun başında bir adam. Elinde bir poşet, poşetin içinde bir anakart. Ondan sonraki kadının elinde iki anakart. “Biri annemin” diyor. “Bir de kayınvalidemin. O gelemedi, küs.”'],
      [N, 'Kuyruğun ortasında bir genç, telefonundan bir faturayı herkese gösteriyor. “Yirmi iki bin” diyor. “Eskisi bir sigortaymış, öyle diyorlar.” Herkes başını sallıyor. Bir sigorta.'],
      [N, 'Kuyruğun sonunda tanıdık bir hırka. Mor. Hatice Teyze. Bastonuyla, dördüncü kattan inmiş, yokuşu inmiş. Kolunun altında bir paket. Baklava.'],
      [N, 'Hatice Teyze’nin öbür elinde bir terlik. Kırk iki numara. Sallıyor.'],
      ['yigit', 'Teyzeler, amcalar, sıra sıra! Ustam bir tane! Ben yarım! Herkese bakılacak!'],
      [N, 'Yokuştan turuncu bir servis aracı iniyor. Yavaşlıyor. Kapısında yeni bir yazı: “Ücretsiz kontrol kampanyası!” Kuyruk dönüp bakıyor. Bir kişi. İki. Bütün kuyruk.'],
      [N, 'Hatice Teyze terliği kaldırıyor. Atmıyor. Sadece kaldırıyor. Araç hızlanıyor. Yokuşun dibinde ters yöne dönüyor. Bu sefer doğru yöne.'],
      [N, 'Kuyrukta bir alkış. Hatice Teyze terliği koltuğunun altına geri koyuyor, baklavanın yanına. “Kırk iki numara” diyor sana, göz kırparak. “Sesi uzaktan duyulur.”'],
      [N, 'Yiğit seni kuyruğun başına çekiyor. “Sen sıraya girme” diyor. “Senin kombin zaten bizim. İçeri gir. Ustam bekliyor.”']],
      next: 'j1' },
    j1: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Tophane. Dört metrekarelik dükkân. Kepenk açık, tamamen. Camda kırmızı harfler. İçeride Ceren tezgâhın arkasında, defter önünde. Yiğit rafları diziyor. Seni görünce Ceren defteri çeviriyor, sana doğru, son sayfasının arkası.', 'sabah_dukkan'],
      [N, 'Arda’yla basamakta bir kahve. Konuşmadan. Mart güneşi merdivenin penceresinden. Sonra Tophane. Dükkân. Kepenk açık. Ceren tezgâhın arkasında. Seni görünce saatine bakıyor, bir şey demiyor. Defteri çeviriyor, son sayfasının arkası.', 'sabah_arda'],
      [N, 'Kurşun kalem. Kemal Usta’nın yatık, düzgün el yazısı. Bir satır. “Ceren’e: Kombiler susunca dinle. Bir şey anlatırlar. İnsanlar da.”'],
      ['ceren', 'Dün gece buldum. Hakem heyetinden sonra. Defteri ters çevirdim, bir kere daha okumak için. Arkasında bu. Babam bunu bana yazmış. Ölmeden önce. Hiç söylemedi.'],
      [N, 'Ceren sana bakıyor. Gözlerinde bir şey değişmiş. Bir kış boyunca bir arızaya bakar gibi baktı sana. Şimdi başka.'],
      ['ceren', 'Kombiler susunca dinle. Senin kombin bir ay önce sustu. Ben geldim. Dinledim. Sonra sen konuştun. Geç konuştun. Ama konuştun.', 'heyet_isim'],
      ['ceren', 'Kombiler susunca dinle. Senin kombin bir ay önce sustu. Ben geldim. Dinledim. Sen bir şeyler söyledin, bir şeyler söylemedin. Heyette yanımdaydın ama. Tanık olarak.', 'heyet_tanik'],
      ['ceren', 'Kombiler susunca dinle. Senin kombin sustu, ben geldim. Sonra heyette sen sustun. Kapının önünde. Ben dinledim. Hiçbir şey duymadım.', 'heyet_disari'],
      [N, 'Yiğit rafların arasından bakıyor. Bir şey söylemiyor. Ama serçe parmağını kaldırıyor, Ceren görmeden.'],
      [N, 'Kapının camına bir yüz yapışıyor. Kuyruktaki amca. Elinde anakart, burnu camda. “Usta Hanım” diyor, cam buğulanarak. “Bu yeşil ışık iyi bir şey mi?” Ceren başını kaldırmadan bağırıyor: “Yeşil iyidir amca! Bekle!”'],
      [N, 'Amca camdan çekiliyor. Anakartı göğsüne bastırıyor. Kuyruktakilere dönüp sevinçle sesleniyor: “Yeşil iyiymiş!” Bütün kuyruk kendi anakartının ışığına bakıyor.'],
      [N, 'Telefonun titriyor. Selin. “Yayınevi bugün imza istiyor. Ya da hayır. Ya da... sen bilirsin. Bu sefer soruyorum.”', 'kitap_evet'],
      [N, 'Kışın son günü. Bir dükkân. Bir defter. Bir zarf, Viyana. Bir hesap, dört yüz bin. Ve sen.']],
      route: [['heyet_disari', 'j2s'], ['', 'j1b']] },

    j1b: { set: 'ev', on: ['ceren', 'yigit'], tepki: [{ satir: 1, secenekler: [{ t: '“Kombi öldü.”', y: 1, ifade: 'gulumse', cevap: 'Klasik. Ama doğru.' }, { t: '(kalemi al)', y: 0 }, { t: 'Ben yazamam.', y: -1, cevap: 'Yazarsın. İşin bu.' }] }], lines: [
      [N, 'Ceren babasının defterini rafın en üstüne koyuyor. Kemal Usta’nın fotoğrafının yanına.'],
      ['ceren', 'Yeni defter lazım. Babamınki doldu. Yiğit spiralli bir şey almış, kuyruk için. O olmaz. Bunu sen yaz. İlk satırı. Sen yazarsın ya.'],
      [N, 'Yanına sararmış bir kâğıt tomarı. Lastikle bağlı. Kaan Bey’in on beş yıllık fotokopileri. İkiz defterler, yan yana.', 'kaan_yuz'],
      [N, 'Yanına sararmış bir kâğıt tomarı. Lastikle bağlı. Kaan Bey’in on beş yıllık fotokopileri. İkiz defterler, yan yana.', 'kaan_affet'],
      [N, 'Ceren tezgâhın çekmecesinden yeni bir defter çıkarıyor. Kahverengi, deri kapaklı. Babasınınkinin aynısı. Kapağı daha sert, köşeleri sivri.'],
      [N, 'Kalemi sana uzatıyor. Kurşun kalem. Ucu Ceren’in maket bıçağıyla açılmış, babasının yaptığı gibi.'],
      [N, 'İlk sayfa. Bir tarih yazıyorsun. Sonra bir adres. Senin adresin. Tavşan Apartmanı, Daire 3. Sonra bir arıza. “Kombi öldü. Ocakta. En soğuk gece.”'],
      [N, 'Ceren omzunun üstünden okuyor. Nefesi ensende. Kalemi elinden alıyor, satırın yanına kendi yazısıyla ekliyor: “Tamir edildi. Para alındı. Altı yüz lira.” Sonra bir şey daha. “Kiracı fener tutamıyor.”'],
      [N, 'Yiğit arkadan gülüyor. Ceren de gülüyor. Kalemi defterin arasına koyup kapatıyor. “Bir defter böyle başlar” diyor. “Bir arızayla. Kırk yıl sonra bir yalanla bitmesin yeter.”'],
      [N, 'Dışarıdan kuyruğun sesi. Biri kapıyı tıklatıyor. “Usta Hanım, sıra bizde mi?” Ceren bağırıyor: “Bir dakika!” Sonra sana dönüyor. Bir dakika. Belki daha az.']],
      next: 'j1c' },

    j1c: { set: 'sokak', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Ceren seni kapının önüne çıkarıyor. Kuyruğun yanından. “Bir dakika” diyor kuyruğa. “Nefes.”'],
      [N, 'Dükkânın eşiği. Tophane’nin yokuşu güneşte. Aşağıda deniz, bir vapur, bir martı. Ceren eşiğe oturuyor. Sen de.'],
      [N, 'Telefonun titriyor. Arda’dan bir mesaj: “Uçak biletine bakıyorum. Ya da bakmıyorum. Ekran açık, parmağım havada. Senin gibi.”'],
      [N, 'Bir bildirim daha. Hesabın bildirimi. “@KiraciGunlugu · Bu sabah 9.412 yeni takipçi.” Dört yüz bin artık dört yüz otuz bin.', '!maske_kapat'],
      [N, 'Bir bildirim daha. Kapalı hesabın e-postası: “Hesabınızı otuz gün içinde yeniden etkinleştirebilirsiniz.” Yirmi sekiz gün kaldı.', 'maske_kapat'],
      [N, 'Selin’den bir mesaj: “Bugün ne karar verirsen ver, ben buradayım. Bu sefer sorarak. Bir de, Kaan istifa etmiş. Haberi okudun mu?”', 'selin_duzelt'],
      [N, 'Selin’den bir mesaj: “Bugün ne karar verirsen ver, ben buradayım. Bu sefer sorarak.”', 'selin_affet'],
      [N, 'Selin’den bir mesaj, haftalar sonra ilk: “Tebrikler. Heyeti okudum. Hepsi bu.” Altında bir kalp. Silinmemiş.', 'selin_kopar'],
      [N, 'Annenden bir fotoğraf. İzmir’deki kombi. Üstündeki dantel örtü kaldırılmış. Fesleğen pencerenin önüne taşınmış. Altında tek bir cümle: “Örtüyü kaldırdım. Usta kıza saygımdan.”', 'anne_soyle'],
      [N, 'Ceren telefonuna bakmıyor. Yokuşa bakıyor. Kuyruktaki bir çocuk bir anakartı güneşe tutmuş, içinden bakıyor. Yeşil, delikli, bir harita gibi.'],
      ['ceren', 'Babam bu eşikte otururdu. Her sabah. Bir çay, bir sigara. Sigarayı ben bıraktırdım. Çayı bırakmadı.'],
      ['ceren', 'Sana bir şey soracağım. Şimdi ne yapacaksın? Hesap, kitap, Viyana, apartman. Bir kış bitti. Sen ne yapacaksın?'],
      [N, 'Ceren cevabı beklemeden kalkıyor. Tulumunun dizini silkeliyor. “İçeride söyle” diyor. “Çayla. Babamın usulü. Önemli şey ayakta söylenmez.”']],
      next: 'j1d' },

    j1d: { set: 'ev', on: ['yigit', 'ceren'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok güzel Yiğit.', y: 1, ifade: 'utangac', cevap: 'Conta ama. Sıradan.' }, { t: '(anahtarlığı tak)', y: 0 }, { t: 'Bu bir conta mı?', y: -1, cevap: 'Evet. Değerli bir conta.' }] }], lines: [
      [N, 'İçeride Yiğit seni bekliyor. Tezgâhın köşesinde, elleri arkasında. Ceren çaydanlığı ocağa koyuyor, arkası dönük.'],
      [N, 'Yiğit elini uzatıyor. Avucunda bir anahtarlık. Halkaya bir kombi contası geçirilmiş. Siyah, yuvarlak, küçük. Bir de minicik bir etiket, elle yazılmış: “Daire 3.”'],
      ['yigit', 'Senin kombinden çıkan conta. Ustam o gece değiştirdi, eskisini atacaktı, ben sakladım. Sen de sakla. Hatıra.'],
      [N, 'Anahtarlığı alıyorsun. Conta yumuşak, biraz yağlı. Kokusu bir kışın kokusu. Gaz değil. Çay ve demir.'],
      ['yigit', 'Ben bu kış çok şey öğrendim. Boru anahtarı tutmayı öğrenmedim hâlâ. Ama bir hesabın arkasında bir insan olduğunu öğrendim. Bir de ustamın gülünce babası gibi öksürdüğünü.'],
      [N, 'Ceren arkasını dönmeden “Öksürmüyorum” diyor. Sonra öksürüyor. Yiğit kahkahayı basıyor. Ceren dönüp elindeki bezi Yiğit’e fırlatıyor. Bez Yiğit’in berenine konuyor. Bere düşmüyor.'],
      [N, 'Çaydanlık ötüyor. Ceren iki bardak çıkarıyor. Sonra bir tane daha. Yiğit için. Sonra bir an duruyor, rafın en üstündeki fotoğrafa bakıyor. Bir bardak daha çıkarıyor. Dördüncü. Boş bırakıyor, babasının yerine.']],
      next: 'j2' },
    j2: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren defteri kapatıyor. Tezgâhın üstünde bir çay. İki şeker. Kemal Usta’nın usulü. Sana uzatıyor.'],
      [N, 'Dükkânın radyosu açık. Klasik. Kemal Usta’nın radyosu, otuz yıllık, anteni bir kombi borusuyla uzatılmış.'],
      [N, 'Yiğit kuyruktan birini içeri alıyor, sonra vazgeçip çıkarıyor. “Bir dakika teyzeciğim” diyor. “Ustamın önemli bir çayı var.” Teyze camdan bakıyor. Bekliyor. Herkes bekliyor.'],
      [N, 'Bir kış bitiyor. Bir kombi, bir petek, bir gaz gecesi, bir kar fırtınası, bir merdiven konseri, bir defter, bir hakem heyeti. Şimdi bir çay ve bir seçim.']],
      ipucu: 'Bu hikâye bitiyor. Kimin yanında, hangi adla, hangi kapıda duracağına sen karar veriyorsun.',
      choices: [
        { t: 'Ceren’in elini tut, çay bardağının üstünden. “Dinliyorum. Babanın dediği gibi.”', to: 'e_ceren', set: 'son_ceren', if: 'ceren>=4' },
        { t: 'Telefonu çıkar, Arda’yı ara. “Git. Ama mektup yaz.”', to: 'e_arda', set: 'son_arda', if: 'arda>=4' },
        { t: '“Ceren, bir fikrim var. Sen tamir et, ben anlatayım. Yiğit çeksin.”', to: 'e_kanal', set: 'son_kanal', if: 'ceren>=3' },
        { t: 'Selin’e yaz: “Evet. Kendi adımla.”', to: 'e_kalem', set: 'son_kalem', if: 'kitap_evet' },
        { t: 'Selin’e yaz: “Ajansı kuralım. Hesap büyüsün.”', to: 'e_selin', set: 'son_selin', if: 'selin>=4' },
        { t: 'Çayı iç. “Bu akşam apartmanda bir sofra kuralım. Herkesi çağıralım.”', to: 'e_sicak', set: 'son_sicak' }] },

    j2s: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Ceren defteri kapatıyor. Çay koymuyor. Tezgâhın arkasından sana bakıyor. Bir usta, bir müşteriye bakar gibi. Bir arıza var, biliyor, ama tamir etmek onun işi değil.'],
      [N, 'Tezgâhın üstünde yeni bir defter. Kahverengi. Ceren ilk sayfayı kendi yazmış. Senin adresin yok içinde. Bir tarih, bir adres, bir arıza. Başkasının.'],
      ['ceren', 'Faturan yok. Kombin çalışıyor. Bir şey lazım olursa yetkili servisi ara. Dokuz gün sürer ama. Garantili.'],
      [N, 'Yiğit rafların arasında, sana bakmıyor. Serçe parmağı yok bu sefer. Dükkânın camından Tophane’nin yokuşu. Bir kış bitti. Bir kapının önünde.']],
      ipucu: 'Bazı kapılar kapandığında anahtar senin cebinde kalır. Ama kapıyı açmak artık başka bir kış ister.',
      choices: [
        { t: 'Bir şey söyleme. Çık. Yokuştan yürü.', to: 'e_soguk', set: 'son_soguk' },
        { t: '“Bu akşam apartmanda bir sofra kuruluyor. Gelmezsen anlarım. Ama kapı açık.”', to: 'e_sicak', set: 'son_sicak' }] },

    ...sonlar
  }
};
