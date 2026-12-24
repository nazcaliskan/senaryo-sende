import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 3: "Viral Oldu, Batırdık"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: sokak (dükkân önü, kuyruk), kafe (dükkân içi), kafe (gece).
// KARAKTERLER: riza, sevgul, emre, tuncay, kerem, melis, cansu.
// Okunan önceki bayraklar: emre_isci / emre_staj / emre_yok, menu_avokado / menu_klasik / menu_hibrit, kasar_ucuz / kasar_kars / kasar_ortak,
//   kerem_mutfak / kerem_resmi / kerem_saka, tuncay_ziyaret / tuncay_ayran, melis_fikir, ozan_soru / ozan_kapi.
// Bu bölümün bayrakları:
//   kuyruk_hizli / kuyruk_numara / kuyruk_tuncay   kuyruğu nasıl yönettin
//   fenomen_bedava / fenomen_red / fenomen_mutfak   kuyruğu delen fenomen
//   kerem_yardim / kerem_cezaal / kerem_karsiya    kaldırım krizi
//   yorum_incele / yorum_cevap / yorum_bosver      bir yıldızlar (incele: delil yorum)
//   kart_al / kart_yirt / kart_riza                TostLab'in kartviziti

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Bomonti’de ev sahibi Hikmet Bey’in kibar yeğeni Ozan’la tanıştın.'],
    ['Emre’yi işe aldın. Halka ışığıyla geldi.', 'emre_isci'],
    ['Emre’yi stajyer aldın. Az para, çok tost.', 'emre_staj'],
    ['Menüye avokado girdi. Rıza Dayı kapıya çıkıp oturdu.', 'menu_avokado'],
    ['Menü aynı kaldı. Kaşar, sucuk, yumurta.', 'menu_ayni'],
    ['Zabıta Kerem buzdolabının arkasına kadar baktı.', 'kerem_mutfak'],
    ['Gece bir video yüklendi. Sabaha bir buçuk milyon kişi izlemişti.']],
  gorevler: [
    { id: 'd3_viral', ad: 'Viral oldun, batma', alt: 'Kuyruk köşeyi döndü. Kaşar on kilo, tost makinesi dört gözlü. Bu günü kazasız bitir.',
      adimlar: [{ id: 'kuyruk', ad: 'Kuyruğu yönet' }, { id: 'kerem', ad: 'Kerem’le kuyruk planını konuş' }, { id: 'yorum', ad: 'Sahte yorumları ayıkla' }], gerek: 2,
      odul: { guven: { mahalle: +1 }, not: 'Mahalle sana daha çok güveniyor · sezon ipucu: sahte yorumların hepsi aynı gece, aynı saatte açılmış hesaplardan.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, video), kuyrukta Sevgül Teyze'yle uzun konuşma (g3sevgul), Zabıta
    // Kerem'le yazışma (g3kerem, sohbet), Melis'le sahte yorumları ayıkla (g3yorum, kanıt).
    g3soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Bir telefon ekranı. Dikey bir video. Yetmiş yaşında bir adam tost makinesinin kapağını kapatıyor.'],
      [N, 'Kaşları çatık. Kameraya bakmıyor. Arkadan biri soruyor: “Amca, avokadolu tost yapar mısın?” Adam ağır ağır dönüyor.'],
      [N, 'Videonun altında bir sayı dönüyor: yüz bin, beş yüz bin, bir buçuk milyon. Adam hâlâ cevap vermedi.'],
      [N, 'Bu videonun sabahına uyanmak için önce sabah altıda kepengi açman ve kaldırımda yüz yirmi kişi görmen gerekecek.']],
      next: 'c0' },

    g3sevgul: { set: 'sokak', mood: 'safak', on: ['sevgul'], tepki: [
      { satir: 1, secenekler: [{ t: 'Ne yapalım teyze?', y: 1, cevap: 'Beni dinle, o kadar.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Ben hallederim.', y: -1, cevap: 'Hallet bakalım. Seyrediyorum.' }] },
      { satir: 9, secenekler: [{ t: 'Sen bir dehasın.', y: 1, ifade: 'gulumse', cevap: 'Biliyorum. Kimse söylemiyor.' }, { t: 'Bu adil mi?', y: 0, ifade: 'saskin', cevap: 'Mahallede adil budur.' }, { t: 'Torpil bu.', y: -1, cevap: 'Torpil değil, sadakat.' }] }], lines: [
      [N, 'Sevgül Teyze kuyruğun başında, köşe taburesini kapının önüne çekmiş. Bir eli bastonunda, öbür eli kuyruğu yönetiyor.'],
      ['sevgul', 'Yavrum, bu kalabalık senin işin değil. Bu mahalle radyosunun işi.'],
      [N, '“Radyo kim teyze?” diyorsun.'],
      ['sevgul', 'Benim tabii. Kırk yıldır bu sokakta kim kiminle evlendi, kim kimden boşandı, kimin kaşarı ince, ben bilirim.'],
      [N, 'Kuyruğun ortasında biri bağırıyor: “Kaç dakika daha?” Sevgül Teyze dönmeden cevap veriyor: “Sabredenin tostu yanmaz!”'],
      ['sevgul', 'Gördün mü? Susturdum. Şimdi bak. Mahalleli bir yana, yabancı bir yana. Mahalleli önden.'],
      [N, '“Nasıl ayıracağız?” diyorsun. “Kimlik mi soracağız?”'],
      ['sevgul', 'Kimliğe ne gerek var? Telefonla video çeken yabancıdır. Selam veren mahallelidir. Selam verip video çeken Emre’dir.'],
      [N, 'Gülüyorsun. Sevgül Teyze gülmüyor. Ciddi. Kuyruğa bakıyor, birini işaret ediyor, biri kendiliğinden öne geçiyor.'],
      ['sevgul', 'Bir de Nuri Amca’ya ayrıca tost. Az pişmiş. Sıraya girmez o. Kırk yıldır girmedi.'],
      [N, 'Nuri Amca kuyruğun yanından geçiyor. Kimse bir şey demiyor. Gazetesini koltuğunun altına sıkıştırmış, doğruca tezgâha.'],
      ['sevgul', 'Tamam. Kuyruk yerinde. Sen tost bas. Ben buradayım. Radyo yayında.']],
      next: 'c1' },

    g3kerem: { set: 'sokak', on: ['tuncay'], lines: [
      [N, 'Zabıta arabası köşeyi döner dönmez telefonun titriyor. Kerem. Daha arabadan inmeden yazmaya başlamış.']],
      ipucu: 'Kerem kurallarla konuşur ama tostla düşünür. İkisine de cevap ver.',
      oyun: { tur: 'sohbet', kim: 'kerem', soru: 'Zabıta Kerem kuyruk planı yazıyor.', akis: [
        ['kerem', 'Kaldırım genişliği iki metre kırk. Kuyruk tek sıra olacak.'],
        ['kerem', 'Yaya geçişi için bir metre yirmi boş kalacak. Ölçtüm.'],
        { secenek: [
          { t: 'Tamam Kerem Bey, şerit çekiyorum.', y: 1, cevap: [['kerem', 'Şerit iyi. Sarı olursa daha iyi. Yönetmelikte renk yok ama sarı olsun.']] },
          { t: 'Metreyle mi ölçtünüz?', y: 0, cevap: [['kerem', 'Lazer metreyle. Kendi param. Belediye vermiyor.']] },
          { t: 'Kuyruk benim değil, internetin.', y: -1, cevap: [['kerem', 'İnternet kaldırımda durmuyor. İnsanlar duruyor.']] }] },
        ['kerem', 'Bir de bir şey soracağım. Resmî değil.'],
        ['kerem', 'Tost kaldı mı?'],
        { secenek: [
          { t: 'Size bir tane ayırdım. Az pişmiş.', y: 1, cevap: [['kerem', 'Rüşvet değil di mi?'], ['kerem', 'İkram. Yazıyorum: ikram.']] },
          { t: 'Sıraya girerseniz kalır.', y: 0, cevap: [['kerem', 'Sıraya giriyorum. Üniformayla. Örnek olsun.']] },
          { t: 'Zabıtaya tost yok.', y: -1, cevap: [['kerem', 'Anlaşıldı.'], ['kerem', 'Kuyruk planı yine geçerli.']] }] }],
        sonucMetni: { iyi: 'Kerem sarı şeritle geliyor. Bir de kendi parasıyla aldığı lazer metreyle. Kuyruk dümdüz.', orta: 'Kerem planı gönderdi. Bir PDF. Üç sayfa. Kenar boşlukları eşit.', kotu: 'Kerem bir şey yazmadı. Kuyruğu sessizce ölçüyor.' } },
      choices: [
        { t: 'Kerem’le kuyruk planını konuştun.', to: 'c2c', sonuc: 'iyi', adim: 'd3_viral.kerem' },
        { t: 'Kerem’le yazıştın.', to: 'c2c' }] },

    g3yorum: { set: 'kafe', mood: 'gece', on: ['melis'], lines: [
      ['melis', 'Bak. Dün geceden beri iki yüz yorum. Çoğu gerçek. Bazıları değil. Hangisi sahte, bana göster. Gerisini Excel halleder.']],
      ipucu: 'Gerçek müşteri tostu yer, sonra yazar. Sahte hesap yemeden yazar. Profil tarihine bak.',
      oyun: { tur: 'kanit', kim: 'melis', soru: 'Hangi yorum sahte? Melis’e göster.', esyalar: [
        { id: 'fare', ad: '“Tostta fare kuyruğu!!!”', t: 'Bir yıldız. Hesap dün gece açılmış. Profil fotoğrafı yok. Başka yorumu yok.', sonuc: 'dogru', tepki: 'Melis hesabı açıyor. Dün gece 03.12. “Aynı dakikada on dört hesap daha” diyor. “Hepsi tostunda fare bulmuş.”' },
        { id: 'gurme', ad: '“Gurme değil. Sıradan.”', t: 'Bir yıldız. “Disruptif bir deneyim değil, başka yerlere gidin.” Hesap dün gece açılmış.', sonuc: 'dogru', tepki: 'Melis bir kelimenin altını çiziyor: disruptif. “Feriköy’de kim disruptif der?” Cevabı ikiniz de biliyor gibisiniz.' },
        { id: 'sevgul', ad: '“Kaşarı az ama çayı güzel”', t: 'Dört yıldız. Profil fotoğrafı bir kedi. Altında: Sevgül K.', sonuc: 'yanlis', tepki: 'Melis gülüyor. “Bu gerçek. Sevgül Teyze kaşar konusunda acımasız.”' },
        { id: 'tuncay', ad: '“Karşıdaki daha iyi”', t: 'Bir yıldız. İmza: Tuncay K. Fotoğrafta bir kokoreç.', sonuc: 'komik', tepki: 'Melis kahkahayı basıyor. “Bu sahte değil. Bu Tuncay.” Tuncay karşıdan el sallıyor. Gururla.' }],
        sonucMetni: { dogru: 'Melis tabloyu açıyor. Kırk iki sahte hesap, aynı gece, aynı saat. “Biri sana bütçe ayırmış” diyor.', yanlis: 'Sevgül Teyze’yi şikâyet etmek üzereydin. Bunu kimse bilmesin.', komik: 'Tuncay’ın yorumu kalıyor. Bu mahallenin geleneği.' } },
      choices: [
        { t: 'Sahte yorumları ayıkladın.', to: 'c4', sonuc: 'dogru', adim: 'd3_viral.yorum', guven: { melis: +1 } },
        { t: 'Yorumların arasında kayboldun.', to: 'c4' }] },

    c0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 3 · Viral Oldu, Batırdık', on: ['riza', 'emre'], lines: [
      [N, 'Saat altı. Kepengi kaldırıyorsun. Gürültü bu sefer alkışla karışıyor. Kaldırımda yüz yirmi kişi. Ellerinde telefonlar. Biri “Avokado ne lan!” diye bağırıyor. Bütün kuyruk aynı anda gülüyor.'],
      [N, 'Kuyruk köşeyi dönmüş. Fırının önüne kadar. Fırıncı kapısından bakıyor, ağzı açık. Kırk yılda bu sokakta bu kadar insan görmemiş. Cenazelerde bile.'],
      [N, 'Rıza Dayı taburesinde. Saat altıda. Ütülü gömlek giymiş, bıyığını taramış. Biri yanına gelip selfie istiyor. Rıza Dayı poz veriyor. Ciddi. Kaşları çatık. Videodaki gibi. Kuyruk alkışlıyor.'],
      [N, 'Emre gelmiş. Saat altıda. Halka ışığıyla. Gözleri parlıyor. “Abi/abla, bu tarihi bir gün” diyor. “Bunu belgesel yapacağım.”', '!emre_yok'],
      [N, 'Emre de kuyrukta. Müşteri olarak. Halka ışığıyla. Sana el sallıyor. “Videoyu ben attım!” diye bağırıyor kuyruğa. Kuyruk ona alkışlıyor.', 'emre_yok'],
      [N, 'Elinde ne var? Dün iki katı ekmek, iki katı kaşar aldın. Altmış ekmek, on kilo kaşar. Yüz yirmi tost. Kuyrukta yüz yirmi kişi. Ve köşeden yenileri geliyor.'],
      [N, 'Tost makinesi bir seferde dört tost yapar. Dört dakikada. Saatte altmış tost. Kuyruk iki saat bekler. Kuyruğun sonundakiler üç saat.'],
      ['riza', 'Seksen dörtte gazeteye çıktım dedim ya. Ertesi gün kuyruk oldu. Ben herkese tost yetiştireyim derken kaşarı ince kestim. Mahalle bir ay “Rıza kaşarı kısıyor” dedi. Kuyruk geçer. Laf kalır.'],
      [N, 'Herkes sana bakıyor. Kuyruk, Rıza Dayı, Emre, Sevgül Teyze, fırıncı. Bir kuyruğu yönetmenin yolu.']],
      ipucu: 'Bir kuyruk hem bir zafer hem bir sınav. Nasıl yönettiğin, bu kalabalığın yarın geri gelip gelmeyeceğini belirler.',
      choices: [
        { t: 'Menüyü daralt: sadece kaşarlı tost ve çay. Hızlı, seri, kimse beklemesin.', to: 'c0b', set: 'kuyruk_hizli', adim: 'd3_viral.kuyruk', guven: { kasa: +1 } },
        { t: 'Numaralı fiş dağıt. Yüz yirmi numara. Gerisine “yarın gelin, size çay ikram” de.', to: 'c0b', set: 'kuyruk_numara', adim: 'd3_viral.kuyruk', guven: { mahalle: +1 } },
        { t: 'Karşıya koş: “Tuncay abi, kuyruğun yarısı senin. Kokoreç de satarsın, tost da!”', to: 'c0b', set: 'kuyruk_tuncay', guven: { mahalle: +1, kasa: -1 } }] },

    c0b: { set: 'sokak', mood: 'safak', on: ['tuncay', 'riza', 'sevgul'], lines: [
      [N, 'Kara tahtadaki menüyü siliyorsun. Tek satır: “Kaşarlı Tost · Çay.” Tost makinesi hiç durmuyor. Dört, dört, dört. Kuyruk ilerliyor. Ama biri “Avokado yok mu?” diye bağırıyor. “Videoda avokado vardı!” Hayal kırıklığı bir dalga gibi geçiyor kuyruktan.', 'kuyruk_hizli'],
      [N, 'Defterden yaprak koparıp numara yazıyorsun. Bir, iki, üç, yüz yirmi. Emre ya da Sevgül Teyze dağıtıyor. Yüz yirmi birinci kişiye “yarın” diyorsun. Adam sinirleniyor, sonra Sevgül Teyze ona bir çay uzatıyor, adam sakinleşiyor. Sevgül Teyze yüz kişiye çay dağıtıyor. Kendi taburesinden.', 'kuyruk_numara'],
      [N, 'Karşıya koşuyorsun. Tuncay kepengi yeni açmış, gözleri uykulu. Kuyruğu görüyor. Sana bakıyor. Teklifini dinliyor. Bir an. Sonra kahkahayı basıyor.', 'kuyruk_tuncay'],
      ['tuncay', 'Bana kuyruk mu veriyorsun? Rıza’nın yeğeni bana müşteri mi veriyor? Yirmi beş yıl! Rıza bana bir kere bile müşteri vermedi!', 'kuyruk_tuncay'],
      [N, 'Ama Tuncay mikrofonu alıyor. “Feriköy! Kuyruğun sonundakiler! Tuncay Kokoreç’e buyurun! Tost da var, kokoreç de! Rıza’nın yeğeninin tavsiyesi!” Kuyruğun arka yarısı karşıya geçiyor. Kaldırım nefes alıyor.', 'kuyruk_tuncay'],
      [N, 'Saat dokuz. Ekmekler bitmek üzere. Fırıncı kendi kapısından bir sepet daha uzatıyor, “borç” diyor. Kaşar beş kilo kaldı.'],
      [N, 'Kaşar. Bayram Usta’nın Kars kaşarı. Erir, uzar. Kuyruk videolar çekiyor, tostun uzayan kaşarını. “Bu kaşar!” diye bağırıyor biri.', 'kasar_kars'],
      [N, 'Kaşar. Tuncay’la ortak aldığınız Kars kaşarı. Tuncay sabah yedide yirmi kiloyu kendi eliyle taşıdı, kuyruğun ortasından geçerek. Kuyruk ona da alkışladı.', 'kasar_ortak'],
      [N, 'Kaşar. Trakya kaşarı. Ucuz, ama erimiyor. Tostun kenarında parlıyor. Kuyrukta biri videoyu çekiyor: “Bu kaşar mı plastik mi?” Rıza Dayı taburesinden duyuyor, gözlerini kapatıyor.', 'kasar_ucuz'],
      [N, 'Ve kuyruğun ortasında, bir kalabalık. Bir çocuk, yirmilerinin başında, güneş gözlüklü, arkasında iki kişi kamera tutuyor. Kuyruğu deliyor, doğrudan tezgâha geliyor. Telefonunu uzatıyor.']],
      next: 'g3sevgul' },

    c1: { set: 'kafe', on: ['emre', 'sevgul'], lines: [
      [N, 'Güneş gözlüklü çocuk tezgâha yaslanıyor. Telefonunun ekranında bir profil. Bir milyon iki yüz bin takipçi. Bir yemek fenomeni. Kuyruk homurdanıyor.'],
      [N, 'Fenomen anlatıyor: bir video çekecekmiş. “Feriköy’ün efsane tostçusu.” Rıza Amca’yla. Bedava tabii. İş birliği. “Bir milyon kişi izleyecek, sana reklam olacak” diyor. “Sen bana tost, ben sana görünürlük.”'],
      [N, 'Arkasındaki kuyruk bunu duyuyor. Biri “Biz iki saattir bekliyoruz!” diye bağırıyor. Biri “Fenomen diye sıra mı yok?” Sevgül Teyze taburesinden kalkıyor, bastonunu sallıyor.'],
      ['sevgul', 'Bu mahallede sıra herkesindir! Kaymakam bile gelse sıraya girer! Rıza’nın dükkânında başbakan sıraya girdi bir kere! Doksan birde!'],
      [N, 'Başbakan girdi mi, girmedi mi, kimse bilmiyor. Ama Sevgül Teyze inanıyor. Fenomen gülümsüyor, güneş gözlüğünü indirip sana bakıyor.'],
      [N, 'Emre yanında, fısıldıyor: “Abi/abla, bu adam çok büyük. Bir video çekse dükkân bir ay dolu olur.”', 'emre_isci'],
      [N, 'Emre yanında, fısıldıyor: “Bu adam çok büyük. Prim yaparım bundan.”', 'emre_staj'],
      [N, 'Emre kuyruktan bağırıyor: “Abi/abla, bu adam çok büyük! Ama sıraya girsin!”', 'emre_yok']],
      ipucu: 'Bir fenomen görünürlük vaat ediyor, kuyruk adalet istiyor. Seçimin, bu dükkânın kimin dükkânı olduğunu söyleyecek.',
      choices: [
        { t: '“Buyur. Tost benden. Rıza Amca’yı da çağırayım, birlikte çekin.”', to: 'c1b', set: 'fenomen_bedava', guven: { kasa: +1, mahalle: -2 } },
        { t: '“Kardeşim, kuyruğun sonu fırının önünde. Herkes gibi.”', to: 'c1b', set: 'fenomen_red', guven: { mahalle: +2 } },
        { t: '“Video mu istiyorsun? Önlüğü giy, tezgâha geç, bir saat tost yap. Çek, ama çalışarak.”', to: 'c1b', set: 'fenomen_mutfak', guven: { mahalle: +1, kasa: +1 } }] },

    c1b: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Fenomen tezgâhın arkasına geçiyor. Rıza Dayı’yı kapıdan çağırıyorlar. Rıza Dayı geliyor, poz veriyor, “Avokado ne lan” diyor kameraya, istendiği için. Fenomen gülüyor. Kuyruk gülmüyor. Biri kuyruktan çıkıp gidiyor. Sonra ikinci, üçüncü.', 'fenomen_bedava'],
      [N, 'Sevgül Teyze taburesine oturup sırtını dönüyor. “Rıza’nın dükkânında sıra delindi” diyor yüksek sesle. “Kırk yılda ilk defa.” Bu cümle akşama Feriköy’ün her kapısına ulaşacak.', 'fenomen_bedava'],
      [N, 'Fenomen bir an donuyor. Bir milyon iki yüz bin takipçi. Kimse ona “kuyruğun sonu” dememiş. Kuyruk alkışlamaya başlıyor. Sevgül Teyze bastonunu havaya kaldırıyor.', 'fenomen_red'],
      [N, 'Fenomen güneş gözlüğünü takıyor, kameramanlarına işaret ediyor, gidiyor. Kuyruğun sonuna değil. Arabasına. Bir saat sonra bir hikâye paylaşıyor: “Feriköy’de kibirli bir tostçu. Gitmeyin.” Ama kuyruk çoktan videoyu çekmiş, senin “herkes gibi” deyişini. O video daha çok izleniyor.', 'fenomen_red'],
      [N, 'Fenomen bir an sana bakıyor. Sonra güneş gözlüğünü çıkarıyor. Önlüğü alıyor. Tezgâhın arkasına geçiyor. Kameramanları çekmeye başlıyor. Bir milyon iki yüz bin takipçili biri, kırk yıllık bir tost makinesinin başında, kaşar kesiyor. Elini yakıyor. Küfrediyor. Kuyruk gülmekten kırılıyor.', 'fenomen_mutfak'],
      [N, 'Bir saat sonra fenomen önlüğü çıkarıyor. Ter içinde. Sana elini uzatıyor. “Bu en iyi videom olacak” diyor. “Gerçekten. İlk defa bir şey yaptım.” Rıza Dayı kapıdan başparmağını kaldırıyor.', 'fenomen_mutfak'],
      [N, 'Saat on bir. Kaşar bitti. Son tost çıkıyor. Kuyrukta hâlâ elli kişi var. “Kaşar bitti” diyorsun. Bir inilti. Biri “Sucuklu olur!” diyor. Sucuk da bitti. “Yumurtalı!” Yumurta da bitti. Bir tek domates var. Ve avokado, Melis’in aldırdığı on avokado, kimse istemiyor.'],
      [N, 'Kuyruk dağılmaya başlıyor. Ama dağılırken kaldırımı da dolduruyor. Kaldırımın tamamını. Yayalar yola taşıyor. Bir araba korna çalıyor. Bir başkası. Sonra beyaz bir araba. Kapısında belediyenin logosu.']],
      next: 'c2' },

    c2: { set: 'sokak', mood: 'gergin', on: ['kerem', 'riza'], lines: [
      [N, 'Zabıta Kerem arabadan iniyor. Bugün yalnız değil. Yanında bir zabıta daha. Yaşlı, göbekli, sert yüzlü. Kerem’in amiri olabilir.'],
      [N, 'Kerem kaldırıma bakıyor. Kalabalığa. Yola taşan yayalara. Kornalara. Metresini çıkarmıyor bu sefer. Gerek yok. Kaldırımın yüzde yüzü işgal.'],
      ['kerem', 'Bu bir kaldırım işgali değil. Bu bir kaldırım istilası. Yönetmelikte bunun bir maddesi bile yok. Yazmak için madde arıyorum.'],
      [N, 'Kerem’in amiri bir şey fısıldıyor kulağına. Kerem başını sallıyor. Makbuz koçanını çıkarıyor. Ama yazmadan önce sana bakıyor. Gözlerinde bir şey var. Yardım etmek istiyor. Ama amiri yanında.'],
      [N, 'Dün mutfağına birlikte baktınız. Kırk yıllık bir fotoğraf buldu.', 'kerem_mutfak'],
      [N, 'Dün belgelerine bakıp “plaza alışkanlığı mı?” dedi. Gülümsemişti.', 'kerem_resmi'],
      [N, 'Dün sana zabıta aboneliği teklif ettiğin için güldü, tam fiyat ödedi.', 'kerem_saka'],
      [N, 'Ceza büyük olacak. Kalabalık, trafik, işgal. Belki dükkânı bir gün kapatma. Belki para. Kerem’in kalemi havada.']],
      ipucu: 'Kerem bir kuralın ve bir amirin arasında. Ona nasıl bir çıkış verdiğin, aranızdaki şeyin ne kadar ilerleyeceğini belirler.',
      choices: [
        { t: '“Kerem Bey, bana bir kuyruk planı yazın. Neyi nasıl dizeyim, söyleyin, yapayım.”', to: 'c2b', set: 'kerem_yardim', guven: { kerem: +2 } },
        { t: '“Haklısınız. Ne ceza varsa yazın. Ben ödeyeceğim.”', to: 'c2b', set: 'kerem_cezaal', guven: { kerem: +1, kasa: -1 } },
        { t: '“Kalabalığı karşıya, Tuncay’ın kaldırımına alırım. Orası daha geniş.”', to: 'c2b', set: 'kerem_karsiya', guven: { mahalle: -1 } }] },

    c2b: { set: 'sokak', mood: 'gergin', on: ['kerem', 'tuncay'], lines: [
      [N, 'Kerem bir an şaşırıyor. Sonra amirine dönüyor. Amiri omuz silkiyor. Kerem makbuz koçanını cebine koyuyor, dosyasından boş bir kâğıt çıkarıyor. Bir çizim yapıyor. Kaldırım, dükkân, kuyruk, bir çizgi.', 'kerem_yardim'],
      [N, 'Kerem kuyruğu bizzat diziyor. Duvara yaslı, tek sıra, yüzde otuz. Düdüğünü çalıyor. Kuyruk itaat ediyor. Bir zabıta, bir tost kuyruğunu yönetiyor. Kuyruktan biri videoyu çekiyor: “Feriköy’ün zabıtası kuyruğu düzenliyor, efsane.”', 'kerem_yardim'],
      ['kerem', 'Bu bir ceza değil. Bir uyarı. Yarın kuyruk olursa bu plana göre olacak. Ben de yine geleceğim. Kontrol için. Ve... belki bir tost için. Tam fiyat.', 'kerem_yardim'],
      [N, 'Kerem kalemi bastırıyor. Ceza: iki bin beş yüz lira. Bugünün cirosunun yarısı. Sonra makbuzu sana uzatırken amirinin göremeyeceği bir açıyla bir şey daha uzatıyor. Bir kâğıt. Bir belediyenin “kuyruk düzenleme” broşürü. “Okuyun” diyor fısıltıyla. “Yarın lazım olur.”', 'kerem_cezaal'],
      [N, 'Kalabalığı karşıya yönlendiriyorsun. Tuncay’ın kaldırımına. Tuncay kepenginin önünde, ağzı açık. Kendi kaldırımı bir anda dolup taşıyor. Kerem karşıya geçiyor, makbuz koçanıyla. Tuncay’a yazıyor. Kaldırım işgali. Tuncay sana bakıyor. Kızgın.', 'kerem_karsiya'],
      ['tuncay', 'Kendi kuyruğunu benim kaldırımıma mı attın? Bana ceza mı yazdırdın? Rıza’nın yeğeni! Yirmi beş yıllık barışı bir sabahta mı bozdun!', 'kerem_karsiya'],
      [N, 'Öğleden sonra dükkân kapalı. Kaşar yok, ekmek yok, sucuk yok. Kepenk yarıda. Sen tezgâhın başında, Melis’in laptopuyla. Google yorumları.'],
      [N, 'Bin iki yüz yorum. Bir günde. Çoğu beş yıldız. “Efsane amca.” “Kaşar muhteşem.” “Avokado ne lan!” Ama bir kısmı bir yıldız. “Soğuktu.” “Üç saat bekledim.” “Plastik kaşar.”', 'kasar_ucuz'],
      [N, 'Bin iki yüz yorum. Bir günde. Çoğu beş yıldız. “Efsane amca.” “Kaşar muhteşem.” “Avokado ne lan!” Ama bir kısmı bir yıldız. “Soğuktu.” “Üç saat bekledim.” “Kaşar bitti, gittim.”', '!kasar_ucuz'],
      [N, 'Ve bir kısmı, kırk tanesi, gece yarısından sonra gelmiş. Hepsi bir yıldız. Hepsi aynı cümle. “Tostda saç çıktı. Mide bulantısı. Hijyen yok.” Tostda. De ayrı yazılmamış. Kırk kere aynı hata.']],
      next: 'g3kerem' },

    c2c: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece. Evde. Yatağın kenarında, telefonun ışığında yorumları okuyorsun. Kırk sahte yorum. Bir yıldız. “Tostda saç çıktı.” Kırk kere. Her birini okuyorsun. Okudukça midene bir şey oturuyor.'],
      [N, 'Ama başka yorumlar da var. Gerçek olanlar. Mahallenin. Biri Necmettin Bey: “Kırk yıldır buradan tost yerim. Tostta saç çıkmaz. Rıza’nın saçı yok zaten. Beş yıldız.” Kahkahayı basıyorsun, gece yarısı.'],
      [N, 'Cemal Abi: “Gazetemi okurken tost yerim. Dolar uçtu, tost aynı fiyat. Beş yıldız.” Bir başkası, örgülü kızın annesi: “Kızım her gün buradan kaşar alıyor. Hijyen yok diyenler gelip görsün. Beş yıldız.”'],
      [N, 'Sevgül Teyze de yazmış. Yeğeninin kızına yazdırmış belli, emojiler var: “Ben 72 yaşındayım her sabah buradayım ölmedim 🙏🙏 beş yıldız ⭐⭐⭐⭐⭐ Rıza’ya selam yeni çocuk da iyi çocuk 👍”'],
      [N, 'Telefon çalıyor. Annen. Gece yarısı. Annen gece yarısı aramaz.'],
      ['anne', 'Yorumları okudum. Komşunun kızı gösterdi. “Tostda saç çıktı.” Kim yazıyor bunları? Ben şimdi bir şey yazdım. Yayında mı?'],
      [N, 'Annenin yorumunu buluyorsun. En üstte. İki dakika önce: “Ben bu dükkânın sahibinin annesiyim. Oğlum/kızım plazadaki işini bıraktı, ben de çok kızdım. Ama tostu yedim. Plazadaki maaştan daha iyi. Beş yıldız. Saç çıkmadı. Ben baktım.”'],
      ['anne', 'Yanlış bir şey mi yazdım? Silsem mi?'],
      [N, 'Silmesin diyorsun. Annen bir süre susuyor. Sonra: “Ben de yarın gelirim” diyor. “Kasaya bakarım. Kırk yıl bankada çalıştım. Bir tost dükkânının kasası benden kaçmaz.”'],
      [N, 'Telefonu kapatıyorsun. Yorumlara bakıyorsun. Kırk sahte, yirmi gerçek. Gerçekler daha uzun. Daha kötü yazılmış. Daha güzel.']],
      next: 'c2d' },

    c2d: { set: 'sokak', on: ['emre', 'sevgul'], lines: [
      [N, 'Ertesi sabah kuyruk daha uzun. Sahte yorumlar bir haber sitesine düşmüş: “Viral tostçuya yorum saldırısı.” Haberden sonra insanlar merak etmiş. Saç çıkan tostu yemeye gelmişler.'],
      [N, 'Kuyrukta bir yemek blogcusu. Defteri, kalemi, profesyonel kamerası. Tostu alıyor, ışığa tutuyor, kokluyor, bir ısırık. Gözlerini kapatıyor. Not alıyor. Yüksek sesle.'],
      [N, 'Blogcu: “Nostalji notaları. Kırk yıllık makinenin karamelize ettiği kaşarın umami derinliği. Ekmeğin çıtırlığında bir Feriköy sabahının melankolisi.” Sevgül Teyze taburesinden: “Kaşarlı tost bu oğlum. Melankoli ne?”'],
      ['emre', 'Abi, bu adam yüz bin takipçili yemek eleştirmeni. Bir yazarsa bütün İstanbul gelir.'],
      [N, 'Blogcu ikinci ısırığı alıyor. Duruyor. Ağzından bir şey çıkarıyor. Herkes donuyor. Bir saç mı? Kuyruk nefesini tutuyor. Blogcu bakıyor. Bir şey değil. Bir parça kızarmış kaşar. Kenarı yanık. Necmettin Bey’in sevdiği türden.'],
      [N, 'Blogcu gülüyor. “Bu saç değil” diyor, kameraya. “Bu bir mucize. Yanık kaşar. Gurme mutfaklarda bunun adı ‘crispy cheese tuile.’ Burada bedava.” Kuyruk alkışlıyor. Necmettin Bey “benim tostumdan aldı” diye homurdanıyor.'],
      [N, 'Sevgül Teyze bu arada kuyruktaki herkese yeni bir haber veriyor. Sahte yorumları kimin yazdığını o biliyormuş. Kimse sormadan. “Karşının işi değil” diyor. “Tuncay yazmayı bilmez. Okuma yazma var ama klavye yok. Ben biliyorum, telefonunu ben kurdum.”'],
      [N, 'Tuncay karşıdan bağırıyor: “Sevgül Teyze, klavyem var! Sesli yazıyorum!” Sevgül Teyze: “Sesli yazıyorsun ama hep küfür çıkıyor! Telefon küfür yazıyor!” Kuyruk kahkahaya boğuluyor.'],
      [N, 'Blogcu son ısırığı alıyor. Kâğıt peçeteyle ağzını siliyor. Defterine bir şey yazıyor, büyük harflerle, sen göremiyorsun. Gidiyor. Akşam yazısı yayında. Başlık: “Feriköy’de bir tost: Saç değil, ruh çıkıyor.”']],
      next: 'c3' },

    c3: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Melis akşam geliyor. Yaka kartı yok. Çantasında da yok. “Bugün izin aldım” diyor. “Yarım gün. İlk defa. Videoyu gördüm, gelmem lazımdı.”', '!melis_para'],
      [N, 'Melis akşam geliyor. Yaka kartı boynunda. “Mesai bitti, metro, kırk dakika” diyor. “Videoyu gördüm. Bir şey olmuştur dedim.”', 'melis_para'],
      [N, 'Melis yorumlara bakıyor. Bir yıldızlara. Kırk tane. Aynı cümle. Aynı yazım hatası. Gece yarısından sonra. On dakika arayla.'],
      ['melis', 'Bunlar gerçek değil. Kırk kişi gece birde aynı cümleyi aynı yazım hatasıyla yazmaz. Bu bir bot. Ya da bir kişi, kırk hesapla.'],
      [N, 'Rıza Dayı kapıdan dinliyor. “Saç” kelimesini duyunca yüzü kızarıyor. Sevgül Teyze’ye bakıyor. Sevgül Teyze başını iki yana sallıyor. “Ben değilim” diyor. “Ben Rıza’ya kırk yılda bir kere saç dedim. O da doğruydu.”'],
      [N, 'Kırk sahte yorum. Biri dükkânını batırmak istiyor. Kim? Tuncay mı? Fenomen mi? Ya da siyah arabadaki biri, Hikmet Bey’in yeğeni, protein shake içen Ozan, yaka kartında bir tost dilimi.', 'ozan_soru'],
      [N, 'Kırk sahte yorum. Biri dükkânını batırmak istiyor. Kim? Tuncay mı? Fenomen mi? Ya da başka biri. Bir siyah araba, bir turuncu logo.', '!ozan_soru'],
      [N, 'Melis laptopuna eğilmiş. Bir şey yapabilir. Ya da yorumlara tek tek cevap yazabilirsin. Ya da hiçbir şey yapmazsın, beş yıldızlar kırk bir yıldızı boğar.']],
      ipucu: 'Sahte yorumlar bir el izi bırakır. Onları incelemek bir delil olabilir; cevaplamak bir kavga; görmezden gelmek bir sessizlik.',
      choices: [
        { t: '“Melis, bu hesaplara bakabilir misin? Ne zaman açıldılar, ne cihazdan?”', to: 'c3b', set: 'yorum_incele', delil: 'yorum', guven: { melis: +1 } },
        { t: 'Hepsine tek tek, kibarca cevap yaz. “Saç çıktıysa gelin, tostunuzu yenileyelim.”', to: 'c3b', set: 'yorum_cevap', guven: { mahalle: +1 } },
        { t: '“Boş ver. Bin iki yüz yorumun yüzde doksanı beş yıldız. Kırk tanesi boğulur.”', to: 'c3b', set: 'yorum_bosver', guven: { kasa: +1 } }] },

    c3b: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Melis parmaklarını çıtlatıyor. Plaza’da bir sosyal medya krizinde öğrendiği her şey. Hesaplar, profiller, açılış tarihleri. On dakika. Sonra ekranı sana çeviriyor.', 'yorum_incele'],
      ['melis', 'Kırk hesap. Hepsi dün akşam açılmış. Hepsinde aynı profil fotoğrafı tarzı, yapay zekâ yüzleri. Hepsi aynı telefon modelinden yorum yapmış, uygulama izinlerinden görünüyor. Bir kişi. Bir telefon. Kırk isim.', 'yorum_incele'],
      ['melis', 'Bir de şu: hesapların ikisi geçen ay başka bir yere de yorum yapmış. Bomonti’de bir kafeye. Bir yıldız. Aynı cümle. O kafe geçen ay kapandı. Yerine ne açıldı, biliyor musun? Bir TostLab.', 'yorum_incele'],
      [N, 'Kırk yoruma tek tek cevap yazıyorsun. Kibar, sabırlı. “Saç çıktıysa özür dileriz, gelin, tostunuz bizden.” Kimse gelmiyor. Tabii. Ama gerçek müşteriler cevapları görüyor. Bir kullanıcı yazıyor: “Bu tostçu kırk sahte yoruma tek tek cevap yazmış, helal.” O yorum beş yüz beğeni alıyor.', 'yorum_cevap'],
      [N, 'Laptopu kapatıyorsun. Melis bir şey diyecek, demiyor. Ama gözlerinde bir şey var. “Kırk sahte yorum kendiliğinden gelmez” diyor sonra, yavaşça. “Biri bunu yaptı. O biri durmaz.”', 'yorum_bosver'],
      [N, 'Kapıda biri. Kepenk yarıda, eğilerek giriyor. Kadın. Otuzlarında, siyah takım elbise, beyaz spor ayakkabı, saçları sıkı at kuyruğu. Elinde bir tablet. Yüzünde bir gülümseme. Profesyonel. Kalibre edilmiş.'],
      [N, 'Sabah kuyrukta gördün onu. Kuyruğun ortasında, telefonuyla dükkânı çekiyordu. Herkese kartvizit dağıtıyordu. Sana kadar gelmemişti. Şimdi geldi.']],
      next: 'g3yorum' },

    c4: { set: 'kafe', on: ['cansu', 'melis'], lines: [
      ['cansu', 'Selam! Rahatsız etmiyorum umarım. Cansu ben. TostLab’den. Growth tarafındayım. Büyüme. Bugünkü kuyruğu gördüm. Wow. Organik bir viral. Bunu satın alamazsın.'],
      [N, 'Cansu tezgâha bir kartvizit koyuyor. Turuncu, parlak, kalın kâğıt. Bir tost dilimi logosu. “Cansu · Head of Growth · TostLab.” Arkasında bir adres. Maslak. Senin eski binan. Yirminci kat.'],
      ['cansu', 'Biz de tost yapıyoruz ama farklı. Ekşi maya, artisan kaşar, trüf yağı. On iki şube. Yirmi dört olacak. Feriköy’de bir nokta arıyoruz. Köşe parsel. Ayak trafiği. Bilirsiniz.'],
      [N, 'Ayak trafiği. Köşe parsel. Ozan’ın kelimeleri. Hikmet Bey’in yeğeninin kelimeleri. Aynı sunum, aynı slayt.'],
      ['cansu', 'Bir kahve içelim. Ofiste. Yarın. Size bir teklifim var. Bir ortaklık. Bir “brand acquisition.” Rıza Amca’nın tostu bizim menümüzde. Onun hikâyesi bizim hikâyemiz. Siz de... bizimle büyürsünüz.'],
      [N, 'Melis Cansu’ya bakıyor. Gözleri kısık. Plaza’da bu bakışı tanırsın. Bir rakip sunumunu dinlerken. “Brand acquisition” kelimesinin ne demek olduğunu ikiniz de biliyorsunuz. Satın alma.'],
      [N, 'Kartvizit tezgâhta. Turuncu, parlak. Rıza Dayı kapıda, kartı görüyor. Logoyu görüyor. Bir şey söylemiyor. Ama taburesinden kalkıyor.']],
      ipucu: 'Bir kartvizit bir kapı. Açarsan içeride ne olduğunu görürsün, yırtarsan bir savaş ilan edersin, birine verirsen kararı paylaşırsın.',
      choices: [
        { t: 'Kartı al. “Yarın gelirim. Dinlerim. Söz vermem.”', to: 'c4b', set: 'kart_al', guven: { kasa: +1 } },
        { t: 'Kartı Cansu’nun gözü önünde ikiye yırt.', to: 'c4b', set: 'kart_yirt', guven: { riza: +1, mahalle: +1 } },
        { t: 'Kartı Rıza Dayı’ya uzat: “Dükkân senin dayı. Sen karar ver.”', to: 'c4b', set: 'kart_riza', guven: { riza: +2 } }] },

    c4b: { set: 'kafe', mood: 'gece', on: ['cansu', 'riza'], lines: [
      [N, 'Kartı alıyorsun. Cansu’nun gülümsemesi bir derece genişliyor. “Harika” diyor. “Saat on bir. Yirminci kat. Sizi aşağıdan aldırırım.” Gidiyor. Rıza Dayı kapıdan sana bakıyor. Bir şey diyecek, demiyor. Taburesine geri oturuyor.', 'kart_al'],
      [N, 'Kartı yırtıyorsun. İki parça. Tezgâhın üstüne bırakıyorsun. Cansu yırtık karta bakıyor. Gülümsemesi hiç düşmüyor. Çantasından bir kart daha çıkarıyor. Tezgâha koyuyor. “Fikriniz değişirse” diyor. “Hep değişir. Kira gelince.”', 'kart_yirt'],
      [N, 'Kira. Hikmet Bey’in mektubunu bilmesi lazım bunu söylemek için. Cansu biliyor.', 'kart_yirt'],
      [N, 'Kartı Rıza Dayı’ya uzatıyorsun. Rıza Dayı kartı alıyor. Gözlüğünü takıyor. Okuyor. Uzun uzun. Sonra kartı yeleğinin cebine koyuyor. Cansu’ya bakıyor.', 'kart_riza'],
      ['riza', 'Kızım. Seksen dörtte bir adam geldi, bana dükkânı satmamı söyledi. Bir banka şubesi açacaklarmış. Ben sattım mı? Satmadım. Banka karşıya açıldı, iki yıl sonra kapandı. Bu dükkân kırk yıldır burada. Senin kartın da benim cebimde. Bakarız.', 'kart_riza'],
      [N, 'Cansu gidiyor. Kapıda dönüp dükkâna bir daha bakıyor. Tabelaya, semaverlere, tabureye. Telefonunu kaldırıp bir fotoğraf çekiyor. Sonra kayboluyor.'],
      [N, 'Gece. Kasayı sayıyorsun. Bugün rekor. Altı yüz tost. Kırk bin lira ciro. Ama kaşar, ekmek, fırıncının borcu, ceza ya da ceza yok, Tuncay’ın kaşar payı ya da Tuncay’ın küskünlüğü. Hepsini düşünce yine de iyi bir gün. Bir haftanın kirası.'],
      [N, 'Rıza Dayı kepengin altından eğilip içeri giriyor. Tost makinesinin yanına geliyor. Elini üstüne koyuyor. Bütün gün çalıştı. Altı yüz tost. Kırk yıllık makine.'],
      ['riza', 'Seksen dörtten beri hiç bu kadar çalışmadı. Bir günde altı yüz. Ben bile yorulurdum. O yorulmadı. Almanya malı.']],
      next: 'c4c' },

    c4c: { set: 'kafe', mood: 'gece', on: ['anne', 'emre'], lines: [
      [N, 'Kasada annen. Bankacı gözlüğü, bankacı titizliği. Gelir gelmez Rıza Dayı’nın kasasını açtı, bozuklukları cinslerine göre ayırdı, onlukları bir lastikle bağladı, yirmilikleri yüzlere çevirdi. Rıza Dayı kırk yıl kasasını bir ayakkabı kutusunda tuttu. Annen ayakkabı kutusunu attı.'],
      ['anne', 'Bu ne? Fiş yok. Defter yok. Kırk yıl nasıl vergi verdiniz?'],
      [N, 'Rıza Dayı taburesinden bir şey mırıldanıyor. Duyulmuyor. Annen duyuyor. “Ne demek gönlümden?” diyor. “Vergi gönülden verilmez Rıza Abi. Tablodan verilir.”'],
      [N, 'Emre tezgâhta. Latte’ler. Kuyruk kapıya kadar. Emre bir yandan kahve yapıyor, bir yandan telefonuyla yayın. Annen Emre’ye bakıyor. “Çocuk” diyor. “Telefonu bırak. Ya kahve ya telefon. İkisi bir olmaz.”'],
      ['emre', 'Teyze, telefon kahveyi satıyor. Yayında iki bin kişi var. Yarısı buraya geliyor.'],
      [N, 'Annen kuyruğa bakıyor. Gerçekten de kuyruğun yarısı telefonlarını kaldırmış, Emre’yi çekiyor. Annen bir an düşünüyor. Sonra gözlüğünü düzeltiyor. “Peki” diyor. “Ama yayında kasayı gösterme. Kasa mahremdir.”'],
      [N, 'Akşam dokuz. Kepenk iniyor. Annen kasayı sayıyor. İki kere. Üçüncüde sana dönüyor. Gözleri kocaman.'],
      ['anne', 'Bugün altı yüz tost. İki yüz kahve. Bu dükkân bugün senin plazadaki bir haftalık maaşını kazandı. Bir günde.'],
      [N, 'Annen sandalyeye çöküyor. Bir süre bir şey demiyor. Sonra kasadan bir onluk çıkarıyor. Emre’ye uzatıyor. “Bahşiş” diyor. “Telefonun için. Haklıymışsın.” Emre onluğu alıyor, alnına koyuyor, öpüyor.'],
      [N, 'Rıza Dayı taburesinden kalkıyor. Annenin omzuna vuruyor. “Kız kardeşim” diyor. “Kırk yıl bankada çalıştı, ilk defa kasada güldüğünü görüyorum.” Annen gülüyor. Gerçekten. Bankacı gözlüğünün arkasından.']],
      next: 'c4d' },

    c4d: { set: 'sokak', mood: 'gece', on: ['tuncay', 'riza'], lines: [
      [N, 'Gece. Kepenk inmiş. Annen gitmiş. Emre gitmiş. Kaldırımda Rıza Dayı’nın taburesi, Rıza Dayı üstünde. Ve karşıdan biri geliyor. Tuncay. Bu sefer çaysız. Elleri cebinde.'],
      [N, 'Tuncay Sevgül Teyze’nin boş taburesine oturuyor. Rıza Dayı’nın yanına. Yirmi beş yıldır ilk defa. Rıza Dayı başını çeviriyor. Bakıyor. Bir şey demiyor.'],
      ['tuncay', 'Rıza abi. Bugün dört porsiyon sattım. Dört. Bütün gün. Senin kuyruğun benim dükkânın önüne kadar uzandı. Kimse benim dükkâna girmedi. Kuyruktan çıkıp kokoreç alan olmadı.'],
      [N, 'Rıza Dayı bir şey demiyor. Tuncay altın zincirini çekiştiriyor.'],
      ['tuncay', 'Kızmıyorum. Yemin ederim kızmıyorum. Sadece... ben de bir şey yapmalıyım. Ben de viral olmalıyım. Ama bir video çeksem kimse izlemez. Kokoreç viral olmaz. Bağırsak abi. Kim bağırsak paylaşır?'],
      ['riza', 'Tuncay. Bağırsak değil. Kokoreç. Kendi malını kötüleme. Bir esnaf kendi malını kötülerse müşteri inanır.'],
      [N, 'Tuncay Rıza Dayı’ya bakıyor. Rıza Dayı Tuncay’a. Yirmi beş yıllık düşman, bir tavsiye verdi. Tuncay bir şey diyemiyor. Sonra gülüyor. Rıza Dayı da gülüyor, burnundan, kalbine dikkat ederek.'],
      ['riza', 'Bir de şu. Yarın Emre sana gelsin. Bir video çeksin. Senin ızgaranın başında. Sen de türkü söyle. Arabesk. Sesin iyi, biliyorum. Yirmi beş yıldır dinliyorum hoparlöründen.'],
      ['tuncay', 'Sesim iyi mi?'],
      ['riza', 'Kötü. Ama içten. İnternet içten olanı sever. Bunu yeğen bana öğretti. Bir haftada.'],
      [N, 'Tuncay kalkıyor. Rıza Dayı’nın omzuna vuruyor. Hafifçe. Kalbine dikkat ederek. Karşıya geçiyor. Kendi kepenginin önünde duruyor, dönüyor. “Rıza abi” diyor. “Ambulansı ben çağırmıştım.” Rıza Dayı başını sallıyor. “Biliyorum” diyor. “Sevgül söyledi.” Tuncay gülüyor. “Sevgül her şeyi söyler.”']],
      next: 'c5' },

    c5: { set: 'kafe', mood: 'gece', on: ['riza'], son: true, lines: [
      [N, 'Rıza Dayı elini tost makinesinin üstünden çekiyor. Sonra bir daha koyuyor. Kaşları çatılıyor.'],
      ['riza', 'Bu çok sıcak. Fişini çektin mi?'],
      [N, 'Fişini çektin. Bir saat önce. Makine hâlâ sıcak. Hatta sıcaklaşıyor. İçinden bir ses geliyor. Bir tıkırtı. Bir cızırtı. Ve bir koku. Kaşar değil. Elektrik. Yanık plastik.'],
      [N, 'Makinenin arkasından ince bir duman yükseliyor. Gri, sonra siyah. Rıza Dayı geri çekiliyor. Sen fişe bakıyorsun. Fiş prizde değil. Ama makinenin içinde bir şey hâlâ yanıyor. Bir direnç. Bir kablo. Kırk yıllık bir kablo.'],
      [N, 'Yangın tüpü. Kapının arkasında. Rıza Dayı’nın kırk yıl önce aldığı, hiç kullanılmamış tüp. Tarihine bakmaya vaktin yok. Pimi çekiyorsun. Tetiğe basıyorsun. Beyaz bir bulut. Duman kesiliyor. Cızırtı kesiliyor. Sessizlik.'],
      [N, 'Tost makinesi beyaz tozun altında. Kırk yıllık, Almanya’dan bavulla gelmiş, Türkiye’de ilk, Feriköy’ün ilki. Kenarından hâlâ ince bir duman çıkıyor. Kapakları kararmış.'],
      [N, 'Rıza Dayı makinenin önünde duruyor. Hiçbir şey söylemiyor. Beyaz tozun içinden elini uzatıp kapağı açıyor. İçi kömür. Direnç kopmuş. Kablolar erimiş.'],
      ['riza', 'Altı yüz tost. Bir günde. Kırk yıl dayandı, bir güne dayanamadı. Benim gibi. Bir krize dayanamadı.'],
      [N, 'Rıza Dayı gülümsüyor. Sonra gülümsemesi titriyor. Elini göğsüne koyuyor. Bir an. Sonra çekiyor. “Toz” diyor. “Yangın tüpünün tozu.”'],
      [N, 'Telefonun titriyor. Melis: “Yarın on birde Maslak’a gidecek misin? Ben de gelirim istersen. Yirminci kat, bizim binanın. TostLab’in teklifini görmek istiyorum. Plaza’da bir dükkânı nasıl satın alırlar, merak ediyorum.”'],
      [N, 'Bir mesaj daha. Emre: “Abi/abla, yarın sabah için kuyruk şimdiden başladı. Gece yarısı. On iki kişi. Çadır kuranlar var 😳”'],
      [N, 'Yarın sabah kuyruk. Kaşar yok. Ekmek yok. Ve tost makinesi yok. Kırk yıllık makine bir yangın tüpünün tozunun altında, kömür.']],
      gelecek: 'Tost makinesiz bir sabah, çadırlı bir kuyruk ve Maslak’ta yirminci katta, eski şirketinin bir üst katında seni bekleyen bir teklif.' }
  }
};
