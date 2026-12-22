import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 10 (final): "Sıcak Su"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: sokak (Tophane, sabah), ev (dükkânın içi), apartman (akşam); sonlar: ev, okul, sokak, kafe, apartman.
// KARAKTERLER: ceren, yigit, arda, selin.
// Okunan önceki bayraklar: heyet_isim / heyet_tanik / heyet_disari, kitap_evet, maske_kapat, kaan_yuz / kaan_affet, nadir_kombi.
// Bu bölümün bayrakları: sabah_dukkan / sabah_arda (son sabah), son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Sıcak Su', on: ['arda'], lines: [
      [N, 'Kışın son sabahı. Takvim mart diyor. Pencerede kar yok artık. Cihangir’in çatılarında güneş. Ev sıcak. Kombi çalışıyor. Bir öksürüyor, bir vınlıyor.'],
      [N, 'Nadir Bey kanepende uyuyor, horluyor. Gece Antalya hikâyeleri anlattı, üç saat. Ya da kendi dairesinde, bavulunu açmadan.', 'nadir_kombi'],
      [N, 'Masada Arda’nın zarfı. Viyana. Bir orkestra. Bir yıl. Bir ay sonra. Arda dün gece kapıda “Gitmeli miyim?” diye sordu. Cevap vermedin. Arda bekliyor.'],
      [N, 'Telefonda Ceren’in mesajı. “Yarın sabah dükkâna gelir misin? Babamın defterinin son sayfasının arkasına bir şey yazmış.” Saat dokuzda. Tophane.'],
      [N, 'Merdivenin başında, dördüncü katta, Arda. Kapısının önünde, bir basamakta, çello yok. Bir kahve fincanı. Seni bekliyor. Seni görünce kalkıyor.'],
      ['arda', 'Bir cevap istemiyorum. Sadece... gitmeden önce bir kahve. Ya da gitmeden önce bir şey. Bilmiyorum. Bir kahve.'],
      [N, 'Saat sekiz buçuk. Tophane yarım saat. Arda’nın kahvesi beş dakika. Ya da on. Ya da bir sabah.']],
      ipucu: 'Kışın son sabahı. Önce kimin kapısına gittiğin, bu hikâyenin hangi kapıda biteceğini belirleyebilir.',
      choices: [
        { t: '“Önce Tophane. Sonra kahve. Söz.” Dükkâna git.', to: 'j0b', set: 'sabah_dukkan', guven: { ceren: +1 } },
        { t: 'Arda’nın yanına otur, basamağa. “Kahve. Şimdi.”', to: 'j0b', set: 'sabah_arda', guven: { arda: +1 } }] },

    j0b: { set: 'sokak', mood: 'safak', on: ['arda'], lines: [
      [N, 'Arda başını sallıyor. “Tamam” diyor. “Sonra.” Fincanını kaldırıyor, bir kadeh gibi. Merdivenden inerken arkandan bir ses: çello değil, bir ıslık. Aynı parça. Sonu olan parça. Arda ıslıkla çalıyor, yanlış notalarla, gülerek.', 'sabah_dukkan'],
      [N, 'Basamağa oturuyorsun. Arda ikinci fincanı uzatıyor, zaten hazırmış. Türk kahvesi. Köpüklü. “Annemden öğrendim” diyor. “Konservatuvarda tek öğrendiğim şey bu değil ama en işe yarayanı bu.”', 'sabah_arda'],
      ['arda', 'Biliyor musun, altı ay boyunca o parçayı çalarken hep aynı şeyi düşündüm. Alttaki komşu kim acaba. Duyuyor mu. Kızıyor mu. Bir gün kapımı çalacak mı. Sonra bir petek patladı ve sen çaldın. Kızgın. Bereli. Çok komiktin.', 'sabah_arda'],
      [N, 'Kahveni bitiriyorsun. Arda fincanını ters çeviriyor, tabağın üstüne. “Falına bakayım mı?” diyor. Bakıyor. “Bir yol görüyorum” diyor. “Bir de bir kombi. Bir de... bir çello mu bu, bir boru anahtarı mı? Bilemedim.” Gülüyorsun. Arda da gülüyor, ama gözleri gülmüyor tam.', 'sabah_arda'],
      [N, 'Sokak. Cihangir’in yokuşu. Kar erimiş, kaldırımlarda su birikintileri. Köşedeki bakkal kepengi açıyor, seni görünce el sallıyor: “Kombi düzeldi mi abi/abla? Bülent anlattı, usta kız mı yaptı?” Bakkal bile biliyor.'],
      [N, 'Yokuşun dibinde bir taksi. Taksici radyoyu açmış, bir sabah programı. Spiker bir şey okuyor: “Bir tüketici hakem heyeti dün bir yetkili servis zincirinin başvurusunu reddetti. Sosyal medyada ‘Usta Kemal’in Defteri’ etiketi gündemde.” Taksici dönüp bakıyor: “Bunu duydun mu? Kırk yıllık defter, kız ortaya çıkarmış. Helal.”'],
      [N, 'Tophane’ye iniyorsun. Dükkânın önünde bir kuyruk var. Beş kişi. Ellerinde kâğıtlar, faturalar, telefon ekranları. Biri Hatice Teyze’nin komşusu. Biri Bülent Abi’nin kuzeni. Hepsi kombilerine “bitti” denmiş insanlar. Yiğit kuyruğu düzenliyor, bir deftere isim yazıyor. Babasının defteri gibi değil. Spiralli, yeni.']],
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
      [N, 'Telefonun titriyor. Selin. “Yayınevi bugün imza istiyor. Ya da hayır. Ya da... sen bilirsin. Bu sefer soruyorum.”', 'kitap_evet'],
      [N, 'Kışın son günü. Bir dükkân. Bir defter. Bir zarf, Viyana. Bir hesap, dört yüz bin. Ve sen.']],
      route: [['heyet_disari', 'j2s'], ['', 'j2']] },

    j2: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren defteri kapatıyor. Tezgâhın üstünde bir çay. İki şeker. Kemal Usta’nın usulü. Sana uzatıyor.'],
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
      ['ceren', 'Faturan yok. Kombin çalışıyor. Bir şey lazım olursa yetkili servisi ara. Dokuz gün sürer ama. Garantili.'],
      [N, 'Yiğit rafların arasında, sana bakmıyor. Serçe parmağı yok bu sefer. Dükkânın camından Tophane’nin yokuşu. Bir kış bitti. Bir kapının önünde.']],
      ipucu: 'Bazı kapılar kapandığında anahtar senin cebinde kalır. Ama kapıyı açmak artık başka bir kış ister.',
      choices: [
        { t: 'Bir şey söyleme. Çık. Yokuştan yürü.', to: 'e_soguk', set: 'son_soguk' },
        { t: '“Bu akşam apartmanda bir sofra kuruluyor. Gelmezsen anlarım. Ama kapı açık.”', to: 'e_sicak', set: 'son_sicak' }] },

    ...sonlar
  }
};
