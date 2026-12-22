import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 2: "Bir Vesikalık, İki İmza"
// Mekânlar: kuzguncuk (sabah), resmi_daire (ilçe seçim kurulu), sokak (Üsküdar, fotoğrafçı), kafe (Deniz'in lansmanı), kuzguncuk_oda (gece).
// KARAKTERLER: tahsin, nuran, aysen, deniz, cevdet, semih.
// Okunan: aday_destek / aday_soru / aday_saka, cevdet_selam.
// Bu bölümün bayrakları:
//   aysen_sabir / aysen_israr            seçim kurulunda eksik evrak
//   foto_ciddi / foto_gulen              babanın vesikalığı
//   deniz_tebrik / deniz_igne            Deniz'in lansmanında
//   ekip_semih / ekip_anne               kampanyanın ilk elemanı

export const cast = {};

export const bolum2 = {
  start: 'b0',
  nodes: {
    b0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 2 · Bir Vesikalık, İki İmza', on: ['tahsin', 'nuran'], lines: [
      [N, 'Sabah altı. Baban kapıda. Takım elbise. Kravat. Kravat 1994’ten. Genişliği bir karış.'],
      ['tahsin', 'İlçe seçim kurulu dokuzda açılıyor. Biz sekiz buçukta oradayız. Postacı geç kalmaz.'],
      [N, 'Annen bir dosya uzatıyor. İçinde nüfus cüzdanı, ikametgâh, bir de diploma. Lise. 1979. Kenarı yanık.'],
      ['nuran', 'Bu diplomayı ben sakladım. Baban bir kere sobaya atmıştı. Kızgındı, hatırlamıyor bile.'],
      [N, 'Sokakta Semih bekliyor. Telefonu elinde. Video yirmi bin izlenmiş. “Amca, takipçi kasıyoruz” diyor. Baban ne olduğunu sormuyor. Gururla başını sallıyor.']],
      next: 'b0c' },

    b0c: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'hayriye', 'cevdet'], tepki: [{ satir: 4, secenekler: [{ t: 'Teşekkürler teyze!', y: 1, ifade: 'gulumse', cevap: 'Bir tane de sana. Göz değer.' }, { t: '(boncuğu tak)', y: 0 }, { t: 'Boncukla oy mu olur?', y: -1, ifade: 'kizgin', cevap: 'Olur! Ben on sekiz yıldır boncukla oy veriyorum!' }] }], lines: [
      [N, 'Sokağın başında fırın. Fırıncı Hamdi kapıda. Bir simit uzatıyor. Simidin üstünde susam değil, bir kürdan. Kürdanda kâğıttan küçük bir bayrak.'],
      [N, 'Bayrakta kalemle yazılmış: “TAHSİN.” Hamdi “Muhtar simidi” diyor. “Bugünlük bedava. Yarın kazanırsan pahalı.”'],
      [N, 'Pencere açılıyor. Hayriye Teyze. Gecelikli. Elinde bir nazar boncuğu, bir çengelli iğne.'],
      [N, 'Hayriye Teyze boncuğu ip ile aşağı sarkıtıyor. Bir sepet gibi. Baban boncuğu alıp kravatına iğneliyor. Kravat bir karış, boncuk bir avuç.'],
      ['hayriye', 'Tak onu! Cevdet’in gözü çok kötüdür. On sekiz yılda üç aday gitti. Üçü de nazardan.'],
      [N, 'Köşede bir gürültü. Bakkalın kepengi kalkıyor. Her sabahkinden sert. Metal metale çarpıyor. Cevdet içeride, kepengin ipini bırakıyor.'],
      [N, 'Cevdet babana bakıyor. Kravata. Boncuğa. Tespihini çeviriyor. Bir şey demiyor. Kapıya “AÇIK” levhasını asıyor. Ters.']],
      next: 'b0b' },

    b0b: { set: 'sokak', on: ['tahsin', 'semih'], tepki: [{ satir: 3, secenekler: [{ t: 'Gülümse baba!', y: 1, ifade: 'kahkaha', cevap: 'Gülümsüyorum! Bu benim gülüşüm!' }, { t: '(kravatı düzelt)', y: 0 }, { t: 'Rezil olduk.', y: -1, cevap: 'Şöhret böyle bir şey.' }] }], lines: [
      [N, 'Otobüs. Üsküdar yolu. Baban cam kenarında, kravatı bir karış.'],
      [N, 'Bir teyze babana bakıyor. Bir daha bakıyor. Telefonunu çıkarıyor. Ekranı babana çeviriyor. Video. Balkon. Kepçe.'],
      [N, 'Teyze: “Bu sen misin?” Baban başını sallıyor. Teyze: “Selfie!” Otobüs fren yapıyor. Selfie bulanık çıkıyor.'],
      ['tahsin', 'Hanımefendi, ben muhtar adayıyım. Ciddi bir insanım. Bir daha çekelim.'],
      [N, 'İkinci selfie. Baban ciddi. Teyze gülüyor. Arka koltuktan bir öğrenci: “Kepçe amca!” Otobüs gülüyor.'],
      [N, 'Şoför dikiz aynasından bakıyor. Bir durakta durmuyor, dümdüz geçiyor. “Pardon” diyor. “Videoyu izliyordum.”']],
      next: 'b1' },

    b1: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Üsküdar İlçe Seçim Kurulu. Bir koridor, bir bank, bir numaratör. Numara: 47. Ekranda: 12.'],
      [N, 'Baban numaratöre bakıyor. Sonra koridora. Sonra tekrar numaratöre. Sayıyor. Otuz beş kişi.'],
      [N, 'İki saat sonra 47. Masada Ayşen Hanım. Kırklarında, gözlüklü, bir bardak çay, bir sabır. Sabır biraz az.'],
      ['aysen', 'Muhtar adaylığı. Dilekçe, nüfus, ikametgâh, vesikalık iki adet, diploma. Vesikalık?'],
      ['tahsin', 'Vesikalık?'],
      ['aysen', 'Vesikalık. Son altı ay içinde çekilmiş. Fon beyaz.'],
      [N, 'Baban cüzdanından bir vesikalık çıkarıyor. 1987. Bıyığı simsiyah. Saçı var.'],
      ['aysen', 'Beyefendi, bu fotoğraftaki kişi siz misiniz?']],
      ipucu: 'Ayşen Hanım günde yüz aday görüyor. Ona nasıl yaklaştığın, son gün bir evrak eksik çıkarsa kapının açık kalıp kalmayacağını belirler.',
      choices: [
        { t: '“Haklısınız. Bir saatte yenisiyle geliyoruz. Kolay gelsin.”', to: 'b1b', set: 'aysen_sabir', guven: { oy: +1 } },
        { t: '“Hanımefendi, iki saat bekledik. Fotoğrafı ekleseniz?”', to: 'b1b', set: 'aysen_israr' }] },

    b1b: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Ayşen Hanım başını kaldırıyor. İlk defa bir aday ona “kolay gelsin” demiş. Bir kâğıda bir şey yazıyor. “Öğleden sonra gelin, sıra almayın. Doğrudan bana.”', 'aysen_sabir'],
      [N, 'Ayşen Hanım gözlüğünü çıkarıyor. “Kanun benim değil beyefendi” diyor. “Sıra da benim değil. Yeni numara alın.” Numaratör: 112.', 'aysen_israr'],
      [N, 'Koridorda baban bir sandalyeye çöküyor. Elinde 1987’nin vesikalığı.'],
      ['tahsin', 'Bu fotoğrafı annen çekmişti. Nikâhtan önce. Vesikalık değil aslında. Bir parktaydık. Kenarını kestim.'],
      [N, 'Fotoğrafı cüzdanına geri koyuyor. Dikkatle. Bir mektubu zarfına koyar gibi.']],
      next: 'b1d' },

    b1d: { set: 'resmi_daire', on: ['aysen', 'tahsin'], tepki: [{ satir: 6, secenekler: [{ t: 'Efsane şifre baba.', y: 1, ifade: 'kahkaha', cevap: 'Unutulmasın diye.' }, { t: '(yüzünü ov)', y: 0 }, { t: 'Herkes biliyor artık.', y: -1, ifade: 'utangac', cevap: 'Bilsinler. Saklayacak neyim var?' }] }], lines: [
      [N, 'Ayşen Hanım bir kâğıt daha uzatıyor. “İkametgâhınız eski tarihli. e-Devlet’ten yeni çıktı lazım. Şifreniz var mı?”'],
      [N, 'Baban cüzdanını açıyor. Bir kâğıt parçası. Katlanmış, sararmış. Açıyor. Boş. Arkasını çeviriyor. Arkası da boş.'],
      ['tahsin', 'Şifreyi annene verdim. Annen bir yere yazdı. Annen her şeyi bir yere yazar.'],
      [N, 'Anneni arıyorsun. Annen ilk çalışta açıyor. Arka planda mikser sesi.'],
      [N, 'Annen “Dur” diyor. Bir çekmece açılıyor, kapanıyor. “Buldum. Yazıyorum, yaz.” Hece hece okuyor. Bütün koridor dinliyor.'],
      [N, '“Postacı Tahsin bin dokuz yüz seksen altı.” Modemle aynı. Bankayla aynı. Muhtemelen her şeyle aynı.'],
      ['tahsin', 'Kolay hatırlansın diye. Kendi adım. Kendi mesleğim. Kendi yılım.'],
      [N, 'Ayşen Hanım bilgisayarına bakıyor. Gözlüğünün üstünden babana. Çok hafif gülümsüyor. Sonra çıktıyı yazıcıdan alıyor.'],
      ['aysen', 'Şifrenizi değiştirin beyefendi. Bugün. Bu koridorda otuz kişi duydu.']],
      next: 'b1c' },

    b1c: { set: 'resmi_daire', on: ['tahsin'], lines: [
      [N, 'Kurulun koridoru. Bir bank. Başka adaylar. Herkes elinde bir dosya, bir vesikalık, bir umut.'],
      [N, 'Yanında doksan yaşında bir amca. Beylerbeyi’nden. Yedinci adaylığı. Hiç kazanmamış. “Bu sefer kazanırım” diyor. “Rakibim öldü.”'],
      [N, 'Karşı bankta otuzlarında bir kadın. Vegan muhtar adayı. Elinde bir bez çanta. “Mahallemde her çöp kutusunun yanına bir kompost kutusu” diyor. Baban başını sallıyor. Anlamıyor ama sallıyor.'],
      [N, 'Bir adam koridorda koşuyor. Dosyası elinden düşüyor. Kâğıtlar saçılıyor. Herkes eğilip topluyor. Baban bir kâğıt uzatıyor. “Bu sizin vesikalığınız” diyor. Adam bakıyor. “Bu benim değil, bu sizin.” 1987.'],
      ['tahsin', 'Otuz sekiz yıl mektup dağıttım. Bir koridorda hepimiz aynı zarfın içindeymişiz.'],
      [N, 'Numaratör: 47. Kalkıyorsunuz. Doksanlık amca el sallıyor: “Kazanırsan beni aza yap!”']],
      next: 'b1f' },

    b1f: { set: 'sokak', on: ['tahsin', 'semih'], tepki: [{ satir: 6, secenekler: [{ t: 'Baba, sen bir efsanesin.', y: 1, ifade: 'utangac', cevap: 'Efsane değil. Postacı.' }, { t: '(mektuba bak)', y: 0 }, { t: 'Baba, emeklisin!', y: -1, ifade: 'kizgin', cevap: 'Elim emekli değil.' }] }], lines: [
      [N, 'Üsküdar çarşısı. Öğle kalabalığı. Semih babanın önüne geçiyor, telefonu mikrofon gibi uzatıyor.'],
      ['semih', 'Sokak röportajı amca. Ben soruyorum, insanlar seni tanıyor mu, bakıyoruz.'],
      [N, 'Semih bir adamı durduruyor. “Bu amcayı tanıyor musunuz?” Adam babana bakıyor. “Tanımıyorum” diyor. Sonra bir daha bakıyor. “Kepçe amca!” Kucaklaşma yok, ama el sıkışma var.'],
      [N, 'Bir genç tanımıyor. Bir manav tanımıyor. Bir güvercin, babanın ayakkabısının yanında yere konuyor. O da tanımıyor.'],
      [N, 'Bir teyze yaklaşıyor. Elinde bir zarf. “Siz postacı değil miydiniz?” diyor. “PTT çok uzak, bu dizim. Kızıma bir mektup. Ataşehir.”'],
      [N, 'Baban zarfı alıyor. Düşünmeden. Adresi okuyor. Pulu yokluyor. Cebine koyuyor. Otuz sekiz yılın eli.'],
      ['tahsin', 'Merak etmeyin hanımefendi. Yarın kızınızda. Postacı emekli olur, el emekli olmaz.'],
      [N, 'Teyze gidiyor. Semih kaydı durduruyor. “Amca” diyor. “Bu videoyu yüklesem, PTT bizi dava eder mi?”']],
      next: 'b2' },

    b2: { set: 'sokak', on: ['tahsin', 'semih'], lines: [
      [N, 'Fotoğrafçı babana bakıyor. Gözlüğünü indiriyor. “Tahsin efendi?” diyor. “Doksanlarda Bağlarbaşı’na mektup getiren?” Baban dikleşiyor. Tanındı.'],
      [N, 'Fotoğrafçı duvarı gösteriyor. Eski fotoğraflar arasında bir kare. Genç bir postacı, bisiklet, çanta. Yanında bir köpek. “Sizsiniz” diyor. “Bisikleti ben tutmuştum.”'],
      [N, 'Üsküdar çarşısı. “Foto Işık · Vesikalık 10 Dakikada.” Vitrinde düğün fotoğrafları, bebekler, bir köpek.'],
      [N, 'Fotoğrafçı seksenlerinde. Makinesi kırklarında. Baban perdenin önüne oturuyor. Kravatını düzeltiyor. Düzeltiyor. Düzeltiyor.'],
      ['semih', 'Amca gülümse. Seçim afişi bu. Kimse surat asan muhtara oy vermez.'],
      ['tahsin', 'Postacı gülmez. Ciddi iş.'],
      [N, 'Fotoğrafçı “bir, iki” diyor. Baban nefesini tutuyor. Gözleri kocaman.'],
      [N, 'Fotoğrafçı makinesinin arkasından sana bakıyor. Bir işaret bekliyor. Hangisi olacak?']],
      ipucu: 'Bir vesikalık bir afiştir. Babanın yüzünü mahalleye nasıl göstereceğin, sokakta ona nasıl bakılacağını belirler.',
      choices: [
        { t: '“Ciddi olsun. Babam ciddi bir adam.”', to: 'b2b', set: 'foto_ciddi', guven: { baba: +1 } },
        { t: 'Babanın arkasına geç, annenin gözleme tarifini fısılda. Gülsün.', to: 'b2b', set: 'foto_gulen', guven: { oy: +1 } }] },

    b2b: { set: 'sokak', on: ['tahsin', 'semih'], lines: [
      [N, 'Flaş. Baban ciddi. Kaşlar çatık. Bıyık dimdik. Bir devlet adamı. Ya da bir gümrük memuru.', 'foto_ciddi'],
      [N, 'Fısıldıyorsun: “Annem gözlemeye bu sabah yine fazla peynir koydu.” Baban kahkahayı basıyor. Flaş. Fotoğrafta kocaman bir gülüş, bir göz kapalı.', 'foto_gulen'],
      [N, 'On dakika sonra fotoğraflar hazır. Baban bakıyor. Uzun.'],
      ['tahsin', 'Yaşlanmışım.'],
      [N, 'Semih fotoğrafın birini alıyor. Telefonla çekiyor. Bir uygulama. Arkasına mor bir fon, üstüne yazı: “TAHSİN · KAPINI BİLEN MUHTAR.”'],
      ['semih', 'Slogan bu. Bedava. Gece düşündüm.'],
      [N, 'Öğleden sonra kurulda dosya tamam. Ayşen Hanım mührü vuruyor. Tak. Baban o sesi duyunca gözlerini kapatıyor.']],
      next: 'b2k' },

    b2k: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Kurulun kapısında çıkarken biriyle çarpışıyorsunuz. Lacivert takım. Parlak ayakkabı. Kulağında kablosuz kulaklık. Elinde bir dosya.'],
      [N, 'Dosyanın üstünde bir etiket: “Cevdet Yılmaz · Kuzguncuk · Muhtar Adaylığı.” Etiketin köşesinde küçük bir logo. Bir ev, bir vinç.'],
      [N, 'Adam özür dilemiyor. Doğrudan Ayşen Hanım’ın masasına yürüyor. Sıra almıyor. Numaratöre bakmıyor bile.'],
      [N, 'Ayşen Hanım başını kaldırıyor. “Sıra” diyor. Adam gülümsüyor. Telefonunu çıkarıyor. Birini arıyor. “Abi, sıra var diyorlar.”'],
      [N, 'Ayşen Hanım numaratörü gösteriyor. Parmağıyla. Tek kelime etmeden. Adam telefonu kapatıyor. Numara alıyor. 156.'],
      ['tahsin', 'Cevdet on sekiz yıl dosyasını kendi getirdi. Elinde, kolunun altında. Bu sene başkası taşıyor.'],
      [N, 'Baban kapıda duruyor. Adamın arkasından bakıyor. Bir postacı bakışı. Gönderen adresini okur gibi.'],
      ['aysen', 'Tahsin Bey. Mührünüz vuruldu. İyi şanslar. Bir de şifre. Unutmayın.']],
      next: 'b2c' },

    b2c: { set: 'iskele', on: ['tahsin', 'semih'], lines: [
      [N, 'Dönüş. Üsküdar iskelesi. Baban bir simit alıyor, ikiye bölüyor, yarısını martılara atıyor. Otuz sekiz yıl aynı alışkanlık.'],
      [N, 'Bir martı simidi kapıyor. Bir başkası kovalıyor. Semih çekiyor. “Seçim kampanyası metaforu” diyor. Kimse anlamıyor.'],
      [N, 'Vapur. Baban pencere kenarında. Dosya kucağında, mühürlü. Elini dosyanın üstünde tutuyor. Bırakmıyor.'],
      [N, 'Kuzguncuk iskelesine yanaşırken bir afiş görüyorsunuz. İskelenin panosunda. Cevdet. On sekiz yıllık gülüş. Altında yeni bir satır: “Deneyim Kazandırır.”'],
      ['tahsin', 'Deneyim. Ben de deneyimliyim. Otuz sekiz yıl. Benim gülüşüm nerede?'],
      ['semih', 'Amca, senin gülüşün internette. Yirmi bin.']],
      next: 'b2f' },

    b2f: { set: 'vapur', on: ['tahsin', 'semih'], lines: [
      [N, 'Vapurun ortası. Çay ocağından bardak sesi. Simitçi koridorda yürüyor. Baban birden ayağa kalkıyor. Dosyayı sana uzatıyor.'],
      [N, 'Baban boğazını temizliyor. İki kere. Bütün salon bir kez bakıp telefonuna dönüyor.'],
      ['tahsin', 'Değerli yolcular. Ben Tahsin. Kuzguncuk muhtar adayıyım. Beş dakikanızı alacağım.'],
      [N, 'Semih telefonunu kaldırıyor. Kırmızı nokta. Bir teyze örgüsünü bırakıyor. Bir öğrenci kulaklığının birini çıkarıyor. Yalnızca birini.'],
      [N, 'Çaycı bardakları dağıtırken babanın önünde duruyor. Ne yapacağını bilmiyor. Konuşmanın ortasında çay verilir mi?']],
      ipucu: 'Vapurun bütün salonu bakıyor. Babanın ilk konuşması bir prova da olabilir, bir yara da.',
      choices: [
        { t: 'Kalk, yanında dur. “Beş dakika verin, karşıda indiriyoruz!”', to: 'b2h', set: 'vapur_prova', guven: { baba: +1, oy: +1 } },
        { t: 'Kolundan çek. “Baba, oturalım. Burası Kuzguncuk değil.”', to: 'b2h', set: 'vapur_otur', guven: { anne: +1 } }] },

    b2h: { set: 'vapur', on: ['tahsin', 'semih'], lines: [
      [N, 'Yanında duruyorsun. Baban cesaret buluyor. Konuşuyor. Kapı numaraları, köpek adları, posta kutusu. Bir kadın “Benim de mahallem öyle” diyor. Alkış. Üç kişi. Vapura göre çok.', 'vapur_prova'],
      [N, 'Çaycı, konuşma bitince babana bir çay uzatıyor. Parasını almıyor. “Kepçe amcaya bedava” diyor. Video gemiden önce iskeleye ulaşıyor.', 'vapur_prova'],
      [N, 'Kolundan çekiyorsun. Baban oturuyor. Boğazını bir kez daha temizliyor, sonra susuyor. Teyze örgüsüne dönüyor. Salon unutuyor.', 'vapur_otur'],
      [N, 'Baban pencereden dışarı bakıyor. “Haklısın” diyor. Sesi alçak. “Daha mahallemi ikna etmedim, vapuru ne yapayım?”', 'vapur_otur'],
      [N, 'Vapur yanaşıyor. Halat atılıyor. Baban dosyayı senden geri alıyor. Kucağına koyuyor. Elini üstüne bırakıyor.']],
      next: 'b2d' },

    b2d: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Akşamüstü. Bakkal. Baban ekmek almaya giriyor. Sen arkasından.'],
      [N, 'Tezgâhta Cevdet. Önünde kalın bir defter: “Veresiye.” Sayfalar dolu. Mahallenin yarısı borçlu.'],
      ['cevdet', 'Tahsin! Adaylık hayırlı olsun. Çay?'],
      [N, 'Cevdet çay koyuyor. Bedava. Baban bardağa bakıyor. Bir aday rakibinin çayını içer mi? Baban içiyor.'],
      [N, 'Cevdet tezgâhtan defteri çekiyor, kapağını kapatıyor. Ama bir an önce bir sayfa açık kalıyor. Babanın adı. “Tahsin · 2019 · 340 TL.”'],
      ['cevdet', 'Eski hesap. Unutmuştum. Sil gitsin. Bir komşuluk.'],
      [N, 'Defterin kapağının içinde bir kartvizit sıkışmış. Ucu görünüyor. Bir ev, bir vinç. Sabah kurulda gördüğün logo.'],
      [N, 'Baban defterdeki adına bakıyor. 2019. Emekliliğe sayılır yıllar. O kış annen hastaydı. Ekmeği veresiye aldı. Unutmuş.']],
      ipucu: 'Bir borç bir hatıradır. Ama bir aday için bir bağ da olabilir.',
      choices: [
        { t: '“Babam öder. Şimdi. Silme.” Cüzdanını çıkar.', to: 'b2e', set: 'borc_ode', guven: { baba: +1, oy: +1 } },
        { t: 'Bir şey deme. Babana bırak.', to: 'b2e', set: 'borc_sus' }] },

    b2e: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Üç yüz kırk lira. Tezgâha koyuyorsun. Cevdet bakıyor. Gülümsemesi bir an duruyor. Defteri açıyor, babanın adının üstünü çiziyor. “Ödendi” yazıyor. “Ciddi aday” diyor.', 'borc_ode'],
      [N, 'Baban bir süre bakıyor. Sonra cebinden üç yüz kırk lira çıkarıyor. Bozukluklarla. Sayıyor. Tezgâha diziyor. “Bir postacı borç taşımaz” diyor. Cevdet parayı alıyor. Saymıyor.', 'borc_sus'],
      [N, 'Kapıda Hayriye Teyze. Görmüş. Gözlüğünü düzeltiyor. Sokağa yürüyor. Bir dakika sonra bütün mahalle biliyor: Tahsin veresiyeyi kapattı.']],
      next: 'b2g' },

    b2g: { set: 'kuzguncuk', on: ['nuran', 'tahsin'], lines: [
      [N, 'Ev. Balkon. Annen vesikalıkları masaya diziyor. Dört tane, yan yana. İskambil gibi.'],
      [N, 'Annen fotoğraflara bakıyor. Kaşlar çatık, bıyık dimdik. “Bu adam mektup değil, haciz getirir” diyor. Ama birini cüzdanına koyuyor.', 'foto_ciddi'],
      [N, 'Annen fotoğraflara bakıyor. Kocaman bir gülüş, bir göz kapalı. Elini ağzına götürüyor. Gülüyor. Sesli. Kırk iki yıldır bu gülüşü fotoğrafta görmemiş.', 'foto_gulen'],
      [N, 'Annen cüzdanını açıyor. İçinde 1987’nin parkta çekilmiş fotoğrafı. Kenarı kesik. Babanınkinin eşi.'],
      ['nuran', 'Bunu ben de saklamışım. Sen kenarını kestin. Ben kesmedim. Bak, yanında ben varım.'],
      [N, 'Fotoğrafın kesilmeyen kenarında genç bir kadın. Annen. Saçı uzun, eli babanın omzunda. Baban fotoğrafa uzun bakıyor. Bir şey demiyor.'],
      [N, 'Annen yeni vesikalığı eski fotoğrafın önüne koyuyor. Cüzdanı kapatıyor. “Şimdi ikisi de bende” diyor. Kalkıp mutfağa gidiyor. Hamur açacak.']],
      next: 'b3' },

    b3: { set: 'kafe', mood: 'gece', on: ['deniz', 'cevdet'], lines: [
      [N, 'Akşam. Kuzguncuk’un ana caddesinde yeni bir kafe. “Rota Coffee.” Beyaz duvarlar, bitkiler, bir neon: “Kuzguncuk’u Kuzguncuklulara.”'],
      [N, 'İçerisi dolu. Gençler, telefonlar, yulaf sütlü kahveler. Bir lansman. Bir aday lansmanı.'],
      [N, 'Masanın üstünde biri. Yirmi yedi yaşında. Uzun saç, keten ceket, bir mikrofon. Deniz. Üç yüz bin takipçi. Mahallenin yeni yüzü.'],
      ['deniz', 'Kuzguncuk bir müze değil! Yaşayan bir mahalle! Muhtarlık dijitalleşmeli. Uygulama, QR kod, kahve!'],
      [N, 'Alkış. Telefonlar havada. Kapının yanında Muhtar Cevdet. Bir kahve elinde. Yulaf sütlü. Tadına bakıyor. Yüzünü buruşturuyor.'],
      [N, 'Onu tanıyorsun. Dün iskelede martı çeken kız. Tripodun altından düşen broşür: “Yakında.” Yakın buymuş.'],
      [N, 'Deniz seni görüyor. Masadan iniyor. Doğrudan sana geliyor.'],
      ['deniz', 'Postacı amcanın kampanya müdürü! Videoyu izledim. Kepçe efsaneydi. Rakip olsak da hayranım.']],
      ipucu: 'Deniz bir rakip ve bir merak. Ona ilk cümlen, bu yarışın bir savaş mı bir dans mı olacağını belirler.',
      choices: [
        { t: '“Tebrikler. Güzel bir lansman. Bol şans.”', to: 'b3b', set: 'deniz_tebrik', guven: { deniz: +2 } },
        { t: '“QR kodla Hayriye Teyze’nin oyunu nasıl alacaksın?”', to: 'b3b', set: 'deniz_igne', guven: { deniz: +1, oy: +1 } }] },

    b3b: { set: 'kafe', mood: 'gece', on: ['deniz', 'cevdet'], lines: [
      [N, 'Deniz gülümsüyor. Kahvesini kaldırıyor. “Bol şans” diyor. “Galiba ikimize de lazım. Cevdet abi on sekiz yıldır kaybetmedi.”', 'deniz_tebrik'],
      [N, 'Deniz duruyor. Sonra kahkahayı basıyor. “Hayriye Teyze” diyor. “Doğru. Hayriye Teyze QR kod okumaz. Ama torununa okutur.” Göz kırpıyor. Bir puan ona. Bir puan sana.', 'deniz_igne'],
      [N, 'Cevdet yanınıza geliyor. Kahve bardağını çöpe atıyor. Yarısı dolu.'],
      ['cevdet', 'Gençler, kahve güzel. Ama Kuzguncuk’ta oy çayla verilir. Bakkalda. Veresiye defterinde. Bilir misiniz veresiye defteri?'],
      [N, 'Cevdet tespihini sallıyor. Gülümsüyor. Gidiyor. Kapıda dönüyor.'],
      ['cevdet', 'Tahsin’e söyle. Postacılık başka, muhtarlık başka. Mektup taşımakla mahalle taşınmaz.']],
      next: 'b3d' },

    b3d: { set: 'kafe', mood: 'gece', on: ['deniz', 'hayriye'], tepki: [{ satir: 5, secenekler: [{ t: 'Haklısın teyze!', y: 1, ifade: 'kahkaha', cevap: 'Tabii haklıyım. Yetmiş beş yaşındayım.' }, { t: '(bardağı al)', y: 0 }, { t: 'Teyze, ayıp oluyor.', y: -1, cevap: 'Ayıp olan bu fiyat!' }] }], lines: [
      [N, 'Barista adını soruyor. Bardağa yazacak. Söylüyorsun. Bardak geliyor. Üstünde yazıyor: “Tahsin’in çocuğu.” Adın bile mahalleye ait.'],
      [N, 'Kapı açılıyor. Hayriye Teyze. Yanında on iki yaşında bir torun. Torunun elinde telefon. Hayriye Teyze ortama bakıyor. Neonlara, bitkilere, kulaklıklara.'],
      [N, 'Torun masadaki QR kodu okutuyor. Menü açılıyor. Hayriye Teyze fiyatlara bakıyor. Gözlüğünü takıyor. Tekrar bakıyor.'],
      ['hayriye', 'Yüz on lira? Kahveye? Ben bu paraya Cevdet’ten bir ay ekmek alırım.'],
      [N, 'Deniz koşarak geliyor. “Teyzeciğim, size ikram” diyor. Bir bardak uzatıyor. Yulaf sütlü. Hayriye Teyze bir yudum alıyor.'],
      ['hayriye', 'Bu süt değil kızım. Bu yulaf. Yulaf atın yemeği.'],
      [N, 'Kafe susuyor. Sonra kahkaha. Deniz de gülüyor. Telefonlar Hayriye Teyze’ye dönüyor. Bir dakika sonra Deniz’in hesabında yeni bir video: “Mahallenin kraliçesi lansmanımızda.”'],
      [N, 'Hayriye Teyze çıkarken sana dönüyor. Kulağına eğiliyor. “Bu kız akıllı” diyor. “Ama babana söyle, oyum hâlâ kararsız. Bir gözleme gönderin.”']],
      next: 'b3c' },

    b3c: { set: 'iskele', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Gece. Lansmandan dönüş. İskele. Bir adam bir sırtında tahta, kucağında bir çanta alet. Oğuz.'],
      ['oguz', 'Rota Coffee’den mi? Kokundan belli. Yulaf sütü.'],
      [N, 'Oğuz tahtayı iskelenin bankına bırakıyor. Bir masa yapacak. Bostana. “Belediye masa koymayı yasakladı” diyor. “Masa yasak değil, oturmak yasak. Ben de masa yapıyorum, kimse oturmasın.”'],
      [N, 'Bir mantık. Tuhaf ama mantık. Oğuz bir çivi çıkarıyor ağzından. Konuşurken çivi tutuyor.'],
      ['oguz', 'Baban aday olmuş. Duydum. Kepçe. İyi adam baban. Bana çocukken mektup getirirdi. Bir kere bir mektubu yağmurda koynunda getirdi, ıslanmasın diye.'],
      [N, 'Oğuz tahtayı omzuna alıyor. Gidiyor. Bostana doğru. Dönüp bakmıyor. Ama ıslık çalıyor. Eski bir şarkı.']],
      next: 'b3e' },

    b3e: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oğuz’un ıslığını izliyorsun. Bostanın tel örgüsü. Deliğin yeri belli. Oğuz tahtayı içeri itiyor, sonra kendini.'],
      [N, 'Bostan gece başka. İncirin dalları karanlıkta bir el gibi. Bir kurbağa. Uzakta vapurun düdüğü.'],
      [N, 'Bostanın öbür ucunda bir ışık. Küçük, beyaz. Bir fener. Yerde bir şeyi arıyor gibi. Sağa, sola. Durup bir noktada kalıyor.'],
      ['oguz', 'Hey! Kim var orada?'],
      [N, 'Fener sönüyor. Bir hışırtı. Tel örgünün öbür tarafında bir ayak sesi. Hızlı. Sonra bir motor. Bir araba uzaklaşıyor. Farlarını yakmadan.'],
      ['oguz', 'Yine geldiler. Haftada bir. Gece. Ölçüyorlar. Ne ölçtüklerini bilsem.'],
      [N, 'Oğuz tahtaları yere bırakıyor. Bir masa olacak. Ayakları hazır, tablası yok. Elinde çekiç. Sana bakıyor.']],
      ipucu: 'Gece bostanda bir marangoz, yarım bir masa ve kaçan bir fener. Kalırsan bir şey yapılır; gidersen biri merak eder.',
      choices: [
        { t: 'Kolları sıva. Tahtayı tut, o çaksın.', to: 'b3f', set: 'masa_yardim', guven: { oguz: +1 } },
        { t: '“Annem merak eder. Yarın gelirim.”', to: 'b3f', set: 'masa_yarin', guven: { anne: +1 } }] },

    b3f: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Tahtayı tutuyorsun. Oğuz çakıyor. Bir çivi. İki. Parmağına vurmuyor. Bir kere vuruyor. Küfrü yutuyor. Gülüyorsun. O da gülüyor.', 'masa_yardim'],
      [N, 'Yarım saat sonra bir masa. Yamuk. Ama ayakta. Oğuz üstüne bir taş koyuyor. “Açılış” diyor. “Kimse oturmasın.”', 'masa_yardim'],
      [N, 'Oğuz başını sallıyor. “Git” diyor. “Annen haklı. Gece burada iyi değil.” Çekici kaldırıyor. Sen tel örgüden çıkarken ilk çivi sesi geliyor.', 'masa_yarin'],
      [N, 'Fenerin söndüğü yere bakıyorsun çıkarken. Yerde bir şey parlıyor. Bir kehribar tanesi. Küçük, yuvarlak, delikli. Bir tespihten düşmüş gibi.'],
      [N, 'Taneyi cebine koyuyorsun. Ceketinin cebinde dünden kalan bir kâğıt parçası var. Senin adın. İkisi yan yana duruyor.']],
      next: 'b3g' },

    b3g: { set: 'kuzguncuk', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Eve dönüyorsun. Sokak lambası yanıp sönüyor. Evin kapısında bir kâğıt. Bantla yapıştırılmış. Sarı.'],
      [N, 'Kâğıtta büyük harfler: “CEVDET MARKET. SEÇİM HAFTASI BÜTÜN VERESİYELERE YÜZDE ON İNDİRİM. HİZMET SÜREKLİDİR.”'],
      [N, 'Yan evin kapısında aynı kâğıt. Karşı evde de. Bütün sokağın kapısı sarı. Bir tek Hayriye Teyze’nin kapısı boş. Hayriye Teyze kâğıdı çoktan sökmüş.'],
      [N, 'Kapı açılıyor. Annen. Elinde süpürge. Kâğıda bakıyor. Bandın ucunu tırnağıyla kaldırıyor. Yavaşça söküyor. Yırtmadan.'],
      ['nuran', 'Yırtma. Arkası temiz. Gözleme listesini arkasına yazacağım. Cevdet’in kâğıdına bizim kampanya.'],
      [N, 'Annen kâğıdı katlıyor. Önlüğünün cebine koyuyor. Sana bakıyor. “İçeri gel” diyor. “Biri pencereden tırmanıyor. Ya hırsız ya Semih.”']],
      next: 'b4' },

    b4: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'semih'], lines: [
      [N, 'Gece. Çocukluk odan. Bir masa, bir laptop. Bir Excel: “Tahsin Kampanya.” Sütunlar: Bütçe. Afiş. Gönüllü. Oy tahmini.'],
      [N, 'Bütçe: babanın ikramiyesinin bir kısmı. Annen “bir kısmı” dedi. Kaç olduğunu söylemedi.'],
      [N, 'Gönüllü: boş.'],
      [N, 'Kapı çalıyor. İki kişi aynı anda. Biri annen, elinde bir tepsi gözleme. Biri pencerede, Semih, balkondan tırmanmış.'],
      ['nuran', 'Ben gönüllüyüm. Kırk yıl bu mahallede gözleme sattım. Bir gözleme bir oy eder.'],
      ['semih', 'Ben de. Sosyal medya müdürü. Maaş istemem. Bir de rap yazdım. “Kapını bilen adam.” Dinler misin?'],
      [N, 'Semih rap yapıyor. Pencerede. Gece on bir. Bir köpek havlıyor. Annen gözlemeyi masaya koyuyor. İkisi sana bakıyor.']],
      ipucu: 'Bir kampanyanın ilk elemanı onun sesini belirler. Ama kimse dışarıda kalmamalı.',
      choices: [
        { t: '“Semih, sen müdürsün. Video, afiş, her şey.”', to: 'b4c', set: 'ekip_semih', guven: { oy: +1 } },
        { t: '“Anne, sen kampanyanın beynisin. Semih de sesi.”', to: 'b4c', set: 'ekip_anne', guven: { anne: +2 } }] },

    b4c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'semih'], tepki: [{ satir: 2, secenekler: [{ t: 'Nakarat efsane!', y: 1, ifade: 'kahkaha', cevap: 'Biliyorum. Üç saatte yazdım.' }, { t: '(kulaklarını kapat)', y: 0 }, { t: 'Semih, gece yarısı!', y: -1, ifade: 'utangac', cevap: 'Sanat saat tanımaz.' }] }], lines: [
      [N, 'Semih nakarata geçiyor. Pencereden sokağa doğru. “Kapını bilen adam, köpeğini bilen adam, Tahsin, Tahsin, posta değil oy getiren adam.”'],
      [N, 'Karşı evde ışık yanıyor. Bir adam pencereden bağırıyor: “Yatıyoruz!” Sonra bir saniye bekliyor. “Ama nakarat iyiydi.”'],
      ['semih', 'Duydun mu? Karşı ev bizden. Bir oy.'],
      [N, 'Hayriye Teyze’nin penceresi açılıyor. Hayriye Teyze bir tencere kapağıyla ritim tutuyor. Bülbül pencerenin pervazında. Kuyruğu sallanıyor.'],
      [N, 'Annen pencereyi kapatıyor. Yavaşça. Semih’in yüzüne. Semih camın arkasında hâlâ rap yapıyor. Sessiz film gibi.'],
      ['nuran', 'Gürültüyle oy toplanmaz. Ama Hayriye kapak çaldıysa bir şey oluyor demek.'],
      [N, 'Annen pencereyi tekrar açıyor. Semih içeri düşüyor. Halıya. Telefonu havada, sağlam. Önce telefona bakıyor, sonra kendine.']],
      next: 'b4b' },

    b4b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], son: true, lines: [
      [N, 'Semih halıdan kalkıyor. Laptopa eğiliyor. On dakikada bir hesap açıyor: @TahsinMuhtar. İlk paylaşım: vesikalık, mor fon. Takipçi: üç. Annen, sen, Hayriye Teyze’nin torunu.', 'ekip_semih'],
      [N, 'Annen Excel’e bakıyor. Bir sütun ekliyor. “Gözleme.” Altına yazıyor: “Her sokağa bir tepsi.” Sonra bir sütun daha: “Kim kime küs.” Bu sütun en uzun oluyor.', 'ekip_anne'],
      [N, 'Kapıda baban. Pijamasıyla. Elinde bir defter. Kalın, eski, lastikli. Kenarları yıpranmış.'],
      [N, 'Defteri tanıyorsun. Dün dolaptaki çantanın dibinde gördün. Bir şey demiyorsun. Baban da sana bir şey demiyor.'],
      ['tahsin', 'Bu benim defterim. Otuz sekiz yıl. Her ev, her kapı, her köpek. Hangi kapı kaçta açılır, kim emekli, kimin oğlu Almanya’da.'],
      [N, 'Baban defteri masaya koyuyor. Excel’in yanına. Bir yazılımcının laptopu, bir postacının defteri.'],
      ['tahsin', 'Senin bilgisayarın bilmez bunları. Ben bilirim.'],
      [N, 'Defterin arasından bir zarf kayıyor. Eski. Üstünde bir damga. “Tapu Müdürlüğü.” Alıcı: “Muhtar Cevdet Bey.” Açılmamış. Tarih: üç yıl önce.'],
      [N, 'Baban zarfı görünce donuyor. Hızla alıp deftere geri sokuyor.'],
      ['tahsin', 'O... o adresi bulunamamış bir zarftı. İade edecektim. Unuttum.'],
      [N, 'Baban defteri kapatıyor. Lastiği takıyor. İki kere. Odadan çıkıyor. Annen sana bakıyor. Sen annene.']],
      gelecek: 'Afiş gecesi: bütçe bir matbaaya yetiyor ama bir gecede yüz afişin yetmişi duvardan iniyor; sabah duvarlarda Cevdet’in yüzü, gece nöbetinde de bir fener.' }
  }
};
