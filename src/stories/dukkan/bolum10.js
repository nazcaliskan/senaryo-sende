import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 10 (final): "Kepenk İner mi?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: resmi_daire (adliye, noter), sokak (adliye önü); sonlar: kafe, sokak, ofis.
// KARAKTERLER: riza, hikmet, cansu, melis, kerem, tuncay, sevgul, emre, anne.
// Okunan önceki bayraklar: cansu_guven, ifsa_yayin / ifsa_avukat / ifsa_hikmet, delil_vana, delil_fare, delil_anahtar, delil_yorum,
//   kavanoz_ortak, son_kampanya_tuncay, plan_cansu, cansu_dinle, emre_yok.
// Bu bölümün bayrakları: durusma_avukat / durusma_cansu / durusma_sen, son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'resmi_daire', mood: 'safak', bolum: 'Bölüm 10 · Kepenk İner mi?', on: ['hikmet', 'riza'], lines: [
      [N, 'Sabah sekiz kırk beş. Çağlayan Adliyesi. Turnikeler, kalabalık, cübbeler, dosyalar. Asliye Ticaret Mahkemesi, dördüncü kat. Bir koridor, bir bank, bir kapı.'],
      [N, 'Bankta Rıza Dayı. Bastonuyla. Ütülü yelek. Yanında Hikmet Bey. Yelekli, gözlüklü. İki ortak yan yana. Kırk yıl sonra bir adliye bankında.'],
      [N, 'Avukat bey dosyayla geliyor. Kalın dosya. İçinde ne varsa: Kerem’in tutanağı, gaz şirketinin tutanağı ya da senin fotoğrafların, pet shop fişi, yorumların analizi, Cansu’nun telefonundaki mesajların fotoğrafları.'],
      [N, 'Karşı koridorda TostLab’in avukatları. Üç kişi. Pahalı takımlar, deri çantalar, laptoplar. Biri telefonda. Biri seni görünce gülümsüyor. Bir avukat gülümsemesi.'],
      [N, 'TostLab’in avukatlarından biri bir dosya sallıyor. “Hakaret ve iftira” yazıyor üstünde. Senin canlı yayınına karşı açılmış bir şikâyet. Mahkemede bunu kullanacaklar: dükkân sahibi bir şirketi karalamış.', 'ifsa_yayin'],
      [N, 'Kapı açılıyor. Bir mübaşir. “Rıza’nın Yeri, TostLab Gıda A.Ş. dosyası.” İçeri giriyorsunuz. Bir hâkim. Kırklarında, kadın, gözlüklü, yorgun. Önünde iki dosya. Bir saat. Saat dokuz.'],
      [N, 'Hâkim dosyayı açıyor. TostLab’in talebini okuyor. İhtiyati tedbir. Satış durdurulsun. Sonra karşı tarafa bakıyor. “Söyleyecekleriniz?” diyor. Avukat bey ayağa kalkacak. Ya da Cansu, arkada, tanık olarak gelmiş. Ya da sen.']],
      ipucu: 'Bir hâkim on dakika dinleyecek. Kimin konuştuğu, ne kadar ikna edici olacağını belirler.',
      choices: [
        { t: 'Avukat bey konuşsun. Dosya, tutanaklar, hukuk.', to: 'j0b', set: 'durusma_avukat' },
        { t: '“Sayın hâkim, bir tanığımız var. TostLab’in eski büyüme müdürü.”', to: 'j0b', set: 'durusma_cansu', if: 'cansu_guven' },
        { t: 'Sen kalk. “Sayın hâkim, ben bir tost dükkânı işletiyorum. Size bir fareyi anlatayım.”', to: 'j0b', set: 'durusma_sen', guven: { mahalle: +1 } }] },

    j0b: { set: 'resmi_daire', mood: 'safak', on: ['cansu', 'hikmet'], lines: [
      [N, 'Avukat bey kalkıyor. Sakin, yavaş, kırk yıllık bir avukatın sesiyle. Tutanaklar. Fiş. Mühür. Mesajlar. Her birini hâkimin masasına koyuyor, tek tek. Hâkim okuyor. Kaşları kalkıyor. “21.00 şalter.” Bir kere daha okuyor.', 'durusma_avukat'],
      [N, 'Cansu kalkıyor. TostLab’in avukatları bir an donuyor. Eski müdürleri. Cansu kürsünün önüne geliyor. Telefonunu çıkarıyor, şirket telefonunu, iade etmemiş. Mesajları gösteriyor, kendi sesiyle anlatıyor. “Bu benim şirketimdi. Ben bunu yapmadım. Ama gördüm. Ve görmezden gelemem.”', 'durusma_cansu'],
      [N, 'TostLab’in avukatlarından biri itiraz ediyor. “Gizlilik sözleşmesi!” Hâkim elini kaldırıyor. “Suç teşkil eden fiillerin bildirimi gizlilik kapsamında değildir” diyor. Bir avukat oturuyor.', 'durusma_cansu'],
      [N, 'Kalkıyorsun. Hâkim kaşlarını kaldırıyor. Bir tostçu, bir ticaret mahkemesinde, avukatı varken söz istiyor. Ama izin veriyor. Anlatıyorsun. Bir ayakkabı kutusu, delikli. Beyaz bir fare, kırmızı gözlü. Gece ikide arka avlu. Bir kesik mühür. Karanlıkta mumlar. Bir mahalle.', 'durusma_sen'],
      [N, 'Hâkim dinliyor. Kalemi elinde ama yazmıyor. Sonra bir şey soruyor, kendi kendine gibi: “Fare ne oldu? Fareye ne oldu?” Söylüyorsun. Hâkim gülümsüyor. Bir an. Sonra ciddileşiyor. Dosyayı kapatıyor.', 'durusma_sen'],
      [N, 'Hâkim kararını yazıyor. Uzun sürmüyor. On dakika. Okuyor: “İhtiyati tedbir talebinin reddine. Davacının sunduğu belgelerle, ön satış sözleşmesinin feshine ilişkin itirazının ciddi olmadığı, davacı aleyhine suç duyurusunda bulunulmasını gerektirir nitelikte deliller bulunduğu anlaşılmakla...”'],
      [N, 'Reddedildi. Rıza Dayı bastonunu yere vuruyor, bir kere. Hikmet Bey gözlüğünü çıkarıyor. TostLab’in avukatları dosyalarını topluyor, sessizce. Biri telefonla konuşmaya başlıyor, koridora çıkarken.'],
      [N, 'Saat dokuz otuz. Noter Şişli’de. Saat onda. Yarım saat. Taksi. Çağlayan’dan Şişli’ye, sabah trafiğinde, yarım saat.']],
      route: [['son_kampanya_yok', 'j_buruk'], ['mahalle<=1', 'j_buruk'], ['', 'j1']] },

    j_buruk: { set: 'resmi_daire', on: ['hikmet', 'riza'], lines: [
      [N, 'Noterin önü. Saat on. Hikmet Bey, avukat, sen, Rıza Dayı. Melis telefonda, tabloya bakıyor. Yüzü bembeyaz.'],
      [N, 'Sayaç: dört milyon sekiz yüz bin. Peşinat beş milyon. İki yüz bin eksik. Son gece kapılar açılmadı. Mahalle yorulmuştu. Ya da sen mahalleyi yormuştun. Bir kavga, bir fenomen, bir zam, bir ret. Kırk yıllık bir mahalle bir ayda yoruldu.'],
      [N, 'Hikmet Bey sana bakıyor. Sonra Rıza Dayı’ya. “Bir gün daha beklerim” diyor. “İki gün. Ama torunumun ameliyatı cumartesi. Dolar. Bekleyemem.”'],
      [N, 'Rıza Dayı bastonuna dayanıyor. Bir şey söylemiyor. Sonra elini omzuna koyuyor. “Kepenk” diyor. “Bazen iner. İnerse inmesin diye ağlanmaz. İndirilir. Okşayarak.”']],
      ipucu: 'Bazı hikâyeler bir imzayla bitmez. Ama bir kepenk inerken bile bir şey açık kalabilir.',
      choices: [
        { t: 'Hikmet Bey’in elini sık. “Torununuz iyileşsin.” Sonra Rıza Dayı’nın koluna gir.', to: 'e_kamyon', set: 'son_kamyon' }] },

    j1: { set: 'resmi_daire', on: ['hikmet', 'riza', 'melis'], lines: [
      [N, 'Saat ona iki var. Şişli. Bir noter. Bir apartmanın ikinci katı. Merdivenlerden koşarak çıkıyorsun. Rıza Dayı arkada, Tuncay koluna girmiş, yavaş yavaş. Hikmet Bey önde, nefes nefese.'],
      [N, 'Noterin odası küçük. Bir masa, üç sandalye, bir mühür, bir Atatürk portresi. Ama oda dolu. Annen, Melis, Tuncay, Sevgül Teyze, Emre, Kerem üniformalı, Cansu kapının ağzında. Bir de kapının dışında, merdivenlerde, Feriköy’den gelen kırk kişi.'],
      [N, 'Noter yaşlı bir adam. Gözlüğünü indiriyor. Bu kalabalığa bakıyor. “Bir taşınmaz satışı mı, düğün mü?” diyor. Kimse gülmüyor ilk anda. Sonra Sevgül Teyze gülüyor. Sonra herkes.'],
      [N, 'Sözleşme masada. Satış bedeli: sekiz milyon. Peşin: beş milyon. Kalanı yirmi dört ayda. Alıcı: “Rıza’nın Yeri Mahalle Kooperatifi.” Kooperatifin temsilcisi olarak bir imza gerekiyor. Senin imzan.'],
      [N, 'Melis tabloyu son kez açıyor. Sayaç: beş milyon dört yüz bin. Peşinat tamam. Taksitler için güvence tamam. Gözleri dolu. “Tamam” diyor. “Tamam. Rakamlar tamam. Excel ağlamıyor.”'],
      [N, 'Kalem önünde. Mavi. Noterin kalemi. Bir imza. Bir dükkân. Kırk yıl. Ve bu odadaki herkes, kapının dışındaki herkes, sana bakıyor.'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara. TostLab’in yeni büyüme müdürü: “Son bir teklif. Şahsınıza. On iki milyon. Marka ve tarif. Mahallenin parası faiziyle iade edilir. Kimse zarar etmez. İmza atmadan önce düşünün.”', 'plan_cansu'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara. TostLab’in yeni büyüme müdürü: “Sözleşmeyi okumuştunuz. Son bir teklif. Şahsınıza. On iki milyon. Marka ve tarif. Mahallenin parası faiziyle iade edilir.”', 'cansu_dinle']],
      ipucu: 'Bir kalem, bir imza, bir oda dolusu insan. Bu hikâyenin nasıl biteceğine sen karar veriyorsun.',
      choices: [
        { t: 'İmzala. Kooperatif adına. Mühür bassın.', to: 'e_esnaf', set: 'son_esnaf' },
        { t: 'İmzala. Sonra Melis’e dön: “İmzadan sonra söyleyecektin. Söyle.”', to: 'e_melis', set: 'son_melis', if: 'melis>=4' },
        { t: 'İmzala. Sonra Kerem’e dön: “Bir uyarı borcun vardı.”', to: 'e_kerem', set: 'son_kerem', if: 'kerem>=4' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Ortak imzası da lazım.”', to: 'e_tuncay', set: 'son_tuncay', if: 'kavanoz_ortak' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Kavanozun sahibi de imzalasın.”', to: 'e_tuncay', set: 'son_tuncay', if: 'son_kampanya_tuncay' },
        { t: 'Kalemi bırak. Telefonu çıkar. On iki milyon.', to: 'e_franchise', set: 'son_franchise', if: 'plan_cansu' },
        { t: 'Kalemi bırak. Okuduğun sözleşmeyi hatırla. Telefonu çıkar.', to: 'e_franchise', set: 'son_franchise', if: 'cansu_dinle' },
        { t: 'Kalemi Emre’ye uzat. “Kooperatifin başkanı sen ol. Ben başka bir yerde lazımım.”', to: 'e_plaza', set: 'son_plaza', if: '!emre_yok' }] },

    ...sonlar
  }
};
