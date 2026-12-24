import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 3: "Oda Yedide Biri Horluyor"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: oda (motel, gece), bahce (motelin incirli bahçesi, gece), kafe (motel kahvaltısı, şafak), sokak (Ayvalık yolu).
// KARAKTERLER: nebahat, husnu, baris, baba, anne, gonul, efe.
// Okunan önceki bayraklar: oda_efe / oda_baris / oda_araba, msj_nerde / msj_endise / msj_turan, soz_asla / soz_ne / soz_baba,
//   bavul_tasi, hus_foto, not_goster, sikayet_et, bilmece_sakla, deli_degil.
// Bu bölümün bayrakları:
//   gece_baba / gece_yalniz / gece_baris        motel bahçesine kiminle gittin
//   tavla_yen / tavla_yenil / tavla_yok          Hüsnü'yle tavla
//   mektup_oku / mektup_okuma / mektup_foto      1965 mektubu (oku ve foto: delil mektup)
//   pazarlik_saat / pazarlik_ara / soz_imza      babaanneyle pazarlık
//   sabah_itiraf / sabah_yalan / sabah_efe       kahvaltıda yakalanınca
//   vasi_karsi / vasi_sus / vasi_uyar            Gönül'ün avukat telefonu

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Babaannen Susurluk’tan bir tost fotoğrafı attı. Bilmece gibi.'],
    ['Fotoğrafı bütün aileye gösterdin. Baban gaza bastı, babaannen bozuldu.', 'bilmece_aile'],
    ['Fotoğrafı sildin. Babaannenin sırrı sende.', 'bilmece_sakla'],
    ['Fotoğrafı yalnızca Barış’a gösterdin. Artık ikiniz bir ekipsiniz.', 'bilmece_baris'],
    ['Bozkurt yolda hararet yaptı. Gece Zeytin Dalı Motel’de kaldınız.'],
    ['Barış dedesinin cüzdanındaki fotoğrafı gösterdi: Ayvalık, Temmuz 1965.'],
    ['Gece yarısı babaannen yazdı: “Uyudun mu?”']],
  gorevler: [
    { id: 'f3_gece', ad: 'Gece yarısı pazarlığı', alt: 'Babaannen yüz kırk metre ötede. Aileyi uyandırmadan onunla anlaş, sabah da yüzüne bakabil.',
      adimlar: [{ id: 'mektup', ad: 'Mektubun hikâyesini doğru anlat' }, { id: 'pazarlik', ad: 'Babaannenle süre pazarlığı yap' }, { id: 'rapor', ad: 'Sabah babaannene rapor ver' }], gerek: 2,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · sezon ipucu: mektubu saklayan anne değil, “Verilmeyecek” yazan el.' } },
    { id: 'f3_yan', ad: 'Kaptanın fıkrası', yan: true, alt: 'Hüsnü Kaptan’ın fıkraları komik değil. Ama bir tanesi doğru.',
      adimlar: [{ id: 'fikra', ad: 'Kaptanın fıkrasını dinle' }],
      odul: { not: 'Kaptanın fıkrasını dinledin. Babaannen gizlice güldüğünü duydu.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk), babaanne kutuyu getirirken Hüsnü Kaptan'la uzun konuşma
    // (g3kaptan, gece_baba yolunda atlanır), mektubun hikâyesini sırala (g3sira), sabah babaanneyle yazışma (g3sabah).
    g3soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üç. Bir motel bahçesi. Bir incir ağacı, altında sarı bir ampul, bir semaver, bir tavla tahtası.'],
      [N, 'İki el sıkışıyor. Üç kere sallanıyor, Kapalıçarşı usulü. Biri yetmiş dokuz yaşında, öbürü senin.'],
      [N, 'Uzaktan bir horlama sesi geliyor. Düzenli, bir motor gibi. O horlama bu pazarlıktan habersiz.'],
      [N, 'Bu el sıkışmaya varmak için önce bir tavla oyununu kaybetmen ya da kazanman gerekecek. Hangisi daha zor, henüz bilmiyorsun.']],
      next: 'c0' },

    g3kaptanr: { route: [['gece_baba', 'c2'], ['', 'g3kaptan']] },
    g3kaptan: { set: 'bahce', mood: 'gece', on: ['husnu'], adim: 'f3_yan.fikra', tepki: [
      { satir: 3, secenekler: [{ t: 'Yelek mi?', y: 0, ifade: 'saskin', cevap: 'Yelek. Lacivert. Sürpriz.' }, { t: 'Ne romantik.', y: 1, ifade: 'gulumse', cevap: 'Romantik değil, pratik.' }, { t: 'Kırk kilo çok.', y: -1, cevap: 'Kırk kilo sevgi, evlat.' }] },
      { satir: 9, secenekler: [{ t: 'Çok güzelmiş.', y: 1, ifade: 'uzgun', cevap: 'Güzel değil. Doğru.' }, { t: '(sus)', y: 0 }, { t: 'Hiç komik değil.', y: -1, ifade: 'kizgin', cevap: 'Biliyorum. Bekle, sonra gülersin.' }] }], lines: [
      [N, 'Babaannen “Bir dakika, kutuyu getireyim” deyip odasına yürüyor. Hüsnü Kaptan çayını karıştırıyor. Kaşık bardağa bir kere bile değmiyor.'],
      ['husnu', 'Sen o bavulu taşıyan torun musun?'],
      [N, '“Hangi bavul?” diyorsun. Hüsnü Kaptan bıyığının altından gülüyor.'],
      ['husnu', 'Kırk kilo. İçinde gelinlik, iki takım iğne, bir de benim için ördüğü yelek. Kaptan yükünü bilir.'],
      [N, '“Yelek mi?” diyorsun. “Bayramda? Temmuz sıcağında?”'],
      ['husnu', 'Ayvalık’ın rüzgârı mevsim dinlemez evlat. Bir fıkra anlatayım mı?'],
      [N, 'Cevap vermene fırsat kalmıyor. Hüsnü Kaptan çayından bir yudum alıyor, kasketini düzeltiyor.'],
      ['husnu', 'Temel vapura binmiş. Kaptana sormuş: “Bu vapur Midilli’ye gider mi?” Kaptan “Gider” demiş.'],
      [N, '“Sonra?” diyorsun.'],
      ['husnu', 'Sonra Temel inmiş. “Ben burada kalayım, o bir gün buraya gelir” demiş. Elli dokuz yıl beklemiş.'],
      [N, 'Gülmüyorsun. Hüsnü Kaptan da gülmüyor. Bu fıkra komik değil. Ama doğru.'],
      ['husnu', 'Komik olmadı, biliyorum. Benim fıkralarım hep böyle. Nebahat da gülmezdi. Sonra gizlice gülerdi.']],
      next: 'c2' },

    g3sira: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      ['nebahat', 'Babana bir gün sen anlatacaksın. Ben anlatırsam ağlar, sonra soğan der. Sen anlat. Doğru sırayla.']],
      ipucu: 'Önce iskele, sonra ayrılık. Mektup yazıldı ama gelmedi. Gerisi elli dokuz yıl.',
      oyun: { tur: 'sira', soru: 'Babaannenle Hüsnü Kaptan’ın hikâyesini sırayla anlat.', hata: 3, kartlar: [
        'Ayvalık iskelesinde bir halat, bir kız', 'Eylülde İstanbul’a dönüş', 'Kurşunlu’dan üç sayfalık bir mektup',
        'Mektubun üstüne kırmızı kalem: “Verilmeyecek.”', 'Her on dört Mart’ta iskelede bir saat', 'Facebook’ta bir arkadaşlık isteği'],
        sonucMetni: { dogru: 'Babaannen başını sallıyor. “Tamam. Sen anlatırsın. Ama soğan deme.”', yanlis: 'Hüsnü Kaptan düzeltiyor: “Önce halat, evlat. Her şey halatla başladı.”' } },
      choices: [
        { t: 'Hikâyeyi doğru sırayla anlattın.', to: 'c3', sonuc: 'dogru', adim: 'f3_gece.mektup' },
        { t: 'Hikâyeyi biraz karıştırdın.', to: 'c3' }] },

    g3sabah: { set: 'kafe', mood: 'safak', on: ['baris'], lines: [
      [N, 'Kahvaltı masasından kalkarken telefonun titriyor. Babaannen. Sabah yedi buçukta. Uyumamış ya da çok erken kalkmış.']],
      ipucu: 'Babaannen ne olduğunu biliyor. Senden duymak istiyor. Bir de birinin dolmaları ısıtmamasını.',
      oyun: { tur: 'sohbet', kim: 'nebahat', soru: 'Babaannen sabah raporunu istiyor.', akis: [
        ['nebahat', 'Günaydın. Baban ne dedi?'],
        { secenek: [
          { t: 'Söyledim babaanne. Bağırmadı. Sadece yumurtasını bıraktı.', y: 1, if: 'sabah_itiraf', cevap: [['nebahat', 'Yumurtasını bırakıyorsa ciddi. Ama bağırmadıysa iyi.']] },
          { t: 'Babam bahçeye geldi zaten. Mektubu okudu.', y: 1, if: 'gece_baba', cevap: [['nebahat', 'Okudu. Soğan dedi. Ben biliyorum, soğan yoktu.']] },
          { t: 'Hiçbir şey söylemedim. Kızgınım biraz.', y: -1, cevap: [['nebahat', 'Kız. Kızmak serbest. Senin yerine yüzün söylemiştir. Yüzün hep söyler.']] }] },
        ['nebahat', 'Gönül’e söyle, dolmaları ısıtmasın. Zeytinyağlı dolma soğuk yenir. Isıtırsa annem değilim.'],
        ['nebahat', 'Bir de Gönül bir şey kuruyor. Telefonla çok konuşuyor. Yüzünden belli.'],
        { secenek: [
          { t: 'Gözüm üstünde babaanne.', y: 1, cevap: [['nebahat', 'Aferin. Ama belli etme. Gönül belli edeni hemen anlar.']] },
          { t: 'Halam seni seviyor, korkuyor sadece.', y: 1, cevap: [['nebahat', 'Biliyorum. Korkan insan en çok sevdiğini kırar. Sen kırma.']] },
          { t: 'Bunu kendisine söyle.', y: -1, cevap: [['nebahat', 'Söylersem ağlar. Ağlarsa Saniye’yi arar. Saniye’yi ararsa bayram biter.']] }] },
        ['nebahat', 'Tamam. Yirmi dört saat. Unutma. Ben unutmam.']],
        sonucMetni: { iyi: 'Babaannen bir kalp gönderiyor. Kırmızı. Sonra yanlışlıkla bir patlıcan. Sonra bir kalp daha.', orta: 'Babaannen “Görüldü” bırakıyor. Yetmiş dokuz yaşında, görüldü bırakmayı da öğrenmiş.', kotu: 'Babaannen sesli mesaj atıyor. Dört saniye. Sadece bir iç çekiş.' } },
      choices: [
        { t: 'Babaannene sabah raporunu verdin.', to: 'c6', sonuc: 'iyi', adim: 'f3_gece.rapor' },
        { t: 'Babaannenle sabah yazıştın.', to: 'c6' }] },

    c0: { set: 'oda', mood: 'gece', bolum: 'Bölüm 3 · Oda Yedide Biri Horluyor', on: ['baris'], lines: [
      [N, 'Saat ikiyi on geçiyor. Babaannen yüz kırk metre ötede. Ve bunu bu motelde bilen iki kişi var: sen ve Barış.'],
      [N, 'Barış yatağın kenarında, ayakkabılarını giymiş bile. Bağcıklarını çift düğüm atmış. Kabin memurları acil durumda hazırlıklıdır.', '!oda_araba'],
      [N, 'Barış motelin kapısından çıkıp Bozkurt’un camına vuruyor. Ayakkabılarını giymiş bile, bağcıklarını çift düğüm atmış. Kabin memurları acil durumda hazırlıklıdır.', 'oda_araba'],
      ['baris', 'Bahçenin arkasında bungalovlar var. Üç tane. Birinin ışığı yanıyordu, resepsiyondan geçerken gördüm. Bir de otoparkın en ucunda, ağacın altında beyaz bir araba var. Benim arabam.'],
      ['baris', 'Gidip bakalım mı? Ya da... ne bileyim. Babanı uyandıralım mı? Bu senin ailen. Sen söyle.'],
      [N, 'Duvarın öbür tarafında babanın odası. İnce duvar. Babanın horlaması bir motor gibi düzenli. Annen arada bir “Necati, yan dön” diyor, uykusunda.'],
      [N, 'Babaannen sana güvendi. Ama baban da bu gece kırmızı kutudan hapını içti, annesinin el yazısına bakarak. İkisinin arasında yüz kırk metre ve bir duvar var.'],
      [N, 'Barış kapının kolunu tutmuş, bekliyor. Pencereden motelin bahçesi görünüyor: karanlık, bir incir ağacı, ağacın altında küçük, sarı bir ışık. Biri orada oturuyor.']],
      ipucu: 'Bu gece kimi yanına alırsan, sabah ona hesap vereceksin. Kimseyi almazsan da herkese.',
      choices: [
        { t: 'Babanın kapısını çal. “Baba, kalk. Babaannem burada.”', to: 'c0b', set: 'gece_baba', guven: { baba: +2, nebahat: -1 } },
        { t: 'Barış’a “Sen kal” de. Tek başına git. Bu senin babaannen.', to: 'c0b', set: 'gece_yalniz', guven: { nebahat: +1 } },
        { t: '“Hadi. İkimiz.” Barış’la birlikte, sessizce çık.', to: 'c0b', set: 'gece_baris', guven: { baris: +1 } }] },

    c0b: { set: 'oda', mood: 'gece', on: ['baba', 'baris'], lines: [
      [N, 'Babanın kapısını çalıyorsun. Üç kere. Horlama duruyor. Bir şey devriliyor. Annenin sesi: “Necati, gözlüğün başucunda.” Babanın sesi: “Neredeee?”', 'gece_baba'],
      [N, 'Baban kapıyı açıyor. Pijamasının üstüne ceketini giymiş, gözlüğünü ters takmış. “Annem burada mı?” diye fısıldıyor. Sonra fısıltı bağırmaya dönüşüyor: “ANNEM BURADA MI?”', 'gece_baba'],
      [N, 'Barış elini alnına vuruyor. Bütün motelin ışıkları birer birer yanmaya başlıyor. Bir odadan “Ne oluyor ya?” diye bir ses geliyor. Babana “pantolonunu giy” diyorsun. Baban pantolonunu arıyor. Bu iki dakika sürüyor. İki dakika çok uzun.', 'gece_baba'],
      [N, 'Barış’a elinle “dur” işareti yapıyorsun. Barış bir an itiraz edecek gibi oluyor, sonra yatağa geri oturuyor. “Bir şey olursa ara” diyor. “Bir şey olmasa da ara.”', 'gece_yalniz'],
      [N, 'Kapıyı arkandan yavaşça kapatıyorsun. Koridorun halısı eski, her adımda bir yerden gıcırdıyor. Gönül Hala’nın odasının önünden geçerken nefesini tutuyorsun. Efe’nin telefonunun ışığı kapının altından sızıyor.', 'gece_yalniz'],
      [N, 'Barış’la koridora çıkıyorsunuz. Barış önde, parmak uçlarında. Uçakta gece uçuşlarında koridorda böyle yürürmüş, uyuyan yolcuları uyandırmadan. Sen arkasından, onun adımlarına basarak.', 'gece_baris'],
      [N, 'Gönül Hala’nın odasının önünde bir gıcırtı. İkiniz de donuyorsunuz. Kapının arkasından horlama devam ediyor. Barış sana dönüp kaşlarını kaldırıyor. Gülmemek için ikiniz de dudaklarınızı ısırıyorsunuz.', 'gece_baris'],
      [N, 'Dışarısı serin. Ağustosun sonu ama Balıkesir’in gecesi serin. Ağustos böcekleri ötüyor. Motelin havuzu boş, dibinde kurumuş yapraklar.'],
      [N, 'İncir ağacının altına yaklaşıyorsun. Bir masa. Bir semaver, buharı tütüyor. Bir tavla, açık. Ve iki sandalye. Birinde lila hırkalı bir kadın. Ötekinde, kasketi masanın üstünde, beyaz bıyıklı bir adam.']],
      next: 'c1' },

    c1: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannen başını kaldırıyor. Seni görüyor. Şaşırmıyor. Hiç şaşırmıyor. Sanki seni bekliyormuş gibi, sanki randevun varmış gibi.'],
      ['nebahat', 'Geldin mi? Otur. Çay koyayım. Hüsnü, bu benim torunum. Facebook’u o açtı.'],
      [N, 'Hüsnü Kaptan ayağa kalkıyor. Yavaş, dizlerinden ses gelerek, ama dimdik. Elini uzatıyor. Avucu nasırlı, sıcak, sıkışı kuvvetli. Seksen bir yaşında bir kaptanın eli.'],
      ['husnu', 'Demek suçlu sensin. Memnun oldum. Elli dokuz yıl bekledim, sen bir şifreyle bitirdin. Teşekkür mü edeyim, dava mı açayım, bilemedim.'],
      [N, 'Sesi yavaş, derin, her kelimeyi tartarak konuşuyor. Bir vapurun düdüğü gibi: önce bir nefes, sonra ses.'],
      [N, 'Baban yanında, pijama altı ve ceketle, gözlüğü artık düz. Babaannesini görünce donup kalıyor. Ağzını açıyor, kapatıyor. Kırk yıllık gümrük memuru, kelimesiz.', 'gece_baba'],
      ['nebahat', 'Necati. Otur oğlum. Ayakta durma, tansiyonun çıkar. İlacını içtin mi?', 'gece_baba'],
      ['baba', 'İçtim. Anne... Anne, ne yapıyorsun sen? Gece yarısı, bir motelde, bir adamla, tavla?', 'gece_baba'],
      ['nebahat', 'Tavla oynuyorum. Kırk yıl babanla oynadım, şimdi de Hüsnü’yle oynuyorum. Yasak mı?', 'gece_baba'],
      [N, 'Barış dedesini görünce yüzü önce aydınlanıyor, sonra kararıyor, sonra yine aydınlanıyor. Üç duygu üç saniyede.', 'gece_baris'],
      ['baris', 'Dede. Arabam. Benim arabam!', 'gece_baris'],
      ['husnu', 'Torunum! Gel otur. Araban iyi. Bir çiziği bile yok. Yalnız benzin aldım, kartından çekti. Telefonda kayıtlıymış, bilmiyordum.', 'gece_baris'],
      [N, 'Semaverin buharı ağacın yapraklarına doğru yükseliyor. Babaannen bardağa çay koyuyor, ince belli, tavşan kanı. Önüne itiyor.'],
      [N, 'Hüsnü Kaptan zarları avucunda sallıyor. Tıkırdıyor. Sonra sana bakıyor, gözlerinin içinde bir yaramazlık.'],
      ['husnu', 'Bir partiye ne dersin? Yenersen her şeyi anlatırız. Yenilirsen çayını içer, yatarsın, sabah hiçbir şey görmemiş olursun.'],
      ['nebahat', 'Hüsnü, çocuğu yorma. Saat iki.'],
      ['husnu', 'Nebo, ben bu çocuğa elli dokuz yılımı borçluyum. Bir parti tavla az bile.']],
      ipucu: 'Tavla masasında herkes bir şey öğrenir. Bazen zarlardan çok, kimin nasıl oynadığından.',
      choices: [
        { t: 'Otur ve yenmek için oyna. Mahalle kahvesinde öğrendiğin her şeyi kullan.', to: 'c1b', set: 'tavla_yen', guven: { nebahat: +1 } },
        { t: 'Otur ve yavaşça yenil. Bir kaptanın gururu kırılmaz.', to: 'c1b', set: 'tavla_yenil' },
        { t: '“Kaptan, oyun yok. Anlatın. Neler oluyor?”', to: 'c1b', set: 'tavla_yok', guven: { nebahat: -1, baba: +1 } }] },

    c1b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Zarlar atılıyor. Altı-bir. Hüsnü’nün kaşı kalkıyor. Sen de atıyorsun: dü-şeş. Babaannen kıkırdıyor. Hüsnü bıyığını sıvazlıyor, ciddileşiyor.', 'tavla_yen'],
      [N, 'On beş dakika sürüyor. Hüsnü her hamleden önce bir fıkra anlatıyor, dikkatini dağıtmak için. Sen gülmüyorsun. Son pulunu topluyorsun. Mars değil, ama galibiyet.', 'tavla_yen'],
      ['husnu', 'Vay. Vay vay. Nebo, bu çocuk senin gibi oynuyor. Merhametsiz.', 'tavla_yen'],
      ['nebahat', 'Benden öğrendi. Bayramlarda. Babası kızardı, “kumar öğretiyorsun” diye.', 'tavla_yen'],
      [N, 'Oyun başlıyor. Sen her hamlede bir pul açıkta bırakıyorsun. Hüsnü vuruyor, vuruyor, vuruyor. Sonunda zafer çığlığı atıyor, sonra sana dönüp gözlerini kısıyor.', 'tavla_yenil'],
      ['husnu', 'Bana yenildin. Ama bile bile yenildin. Kırk yıl vapurda kumar oynayan tayfalara baktım, bile bile yenileni tanırım.', 'tavla_yenil'],
      ['husnu', 'Kibarsın. Bu da bir şey. Nebo, anlat. Kibar çocuklara anlatılır.', 'tavla_yenil'],
      [N, 'Hüsnü zarları masaya bırakıyor. Bir an kırgın gibi. Sonra başını sallıyor, kasketini alıp dizine koyuyor.', 'tavla_yok'],
      ['husnu', 'Haklısın. Oyun saati değil. Elli dokuz yıl oyunla geçmedi zaten.', 'tavla_yok'],
      [N, 'Babaannen sana bir bakış atıyor. Sert değil ama soğuk. “Acele ediyorsun” der gibi. Senin yaşında o da acele ediyordu, bunu biliyorsun. Neden bilmiyorsun, ama biliyorsun.', 'tavla_yok'],
      [N, 'Babaannen çantasını dizlerine alıyor. Kocaman siyah el çantası. Açıyor. İçinden teneke bir kutu çıkarıyor. Eski bir lokum kutusu. Kapağında soluk bir gül resmi.'],
      [N, 'Baban kutuyu görünce bir adım geri atıyor. Yedi yaşındaki çocuk, gece yarısı, mutfak kapısında. Aynı kutu. Kırk sekiz yıl sonra.', 'gece_baba'],
      [N, 'Babanın arabada anlattığı kutu bu. Yedi yaşındayken gece yarısı mutfakta gördüğü kutu. Aynı gül, aynı paslı kenarlar.', '!gece_baba']],
      next: 'c1c' },

    c1c: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat'], lines: [
      [N, 'Motelin sahibi uyanmış. Pijamasının üstüne bir yelek, elinde bir tepsi. Tepside üç çay, bir tabak kurabiye. Gece ikide bahçede tavla oynayan iki yaşlıyı görünce yatamamış. “Misafirim uyumuyorsa ben de uyumam” diyor. Sonra bir sandalye çekip oturuyor. O da uyumayacak.'],
      ['husnu', 'Bir fıkra anlatayım. Vapurun biri bir gün martıya sormuş...'],
      ['nebahat', 'Hüsnü, bu fıkrayı bana üç kere anlattın. Telefonda iki, mektupta bir.'],
      ['husnu', 'Torun dinlemedi ama.'],
      [N, 'Fıkra şöyle: vapur martıya “neden hep peşimdesin” diye sormuş. Martı “simit atıyorsun” demiş. Vapur “ben atmıyorum, yolcular atıyor” demiş. Martı “olsun, sen getiriyorsun” demiş. Fıkra bu kadar. Hüsnü kahkahayı basıyor. Motel sahibi kibarlıktan gülüyor. Babaannen gözlerini deviriyor ama dudağının kenarı kıpırdıyor.'],
      ['husnu', 'Anladın mı? Sen getiriyorsun. Ben vapurum. Nebahat martı.'],
      ['nebahat', 'Ben martı mıyım? Elli dokuz yıl sonra beni martıya mı benzetiyorsun?'],
      ['husnu', 'En güzel martı. Simitsiz de gelir.'],
      [N, 'Babaannen pulları topluyor, sinirli gibi yapıyor. Ama pulları tahtaya dizerken birini Hüsnü’nün tarafına koyuyor, bir hediye gibi. Hüsnü fark ediyor. Bir şey demiyor. Bıyığının altından gülüyor.'],
      [N, 'Motel sahibi sana eğiliyor. Fısıldıyor: “Bunlar evli mi? Kırk yıllık gibi kavga ediyorlar.” Cevap vermiyorsun. Ne diyeceksin? Elli dokuz yıllık, ama evli değiller. Henüz.'],
      [N, 'Uzaktan bir köpek havlıyor. Babaannen saatine bakıyor. Sonra çantasına uzanıyor, içinden sararmış bir zarf çıkarıyor. Köşeleri yumuşamış, kat yerleri yırtılmak üzere. Elli dokuz yıllık bir zarf.']],
      next: 'g3kaptanr' },

    c2: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      ['nebahat', 'Bin dokuz yüz altmış beş. Temmuz. On dokuz yaşındayım. Teyzemin Ayvalık’taki evine gönderdiler beni, terziliği öğreneyim diye. Teyzem terziydi.'],
      ['nebahat', 'Her sabah iskeleye inerdim, teyzeme balık almaya. Her sabah bir vapur yanaşırdı, Midilli’den. Vapurun güvertesinde bir çocuk halat atardı. Kaptan değildi o zaman. Tayfaydı. Halatçı.'],
      ['husnu', 'Halatçı değil. Güverte lostromosunun yardımcısı. Unvan önemli.'],
      ['nebahat', 'Halatçıydı. Her sabah halatı benim ayağımın dibine atardı. Bilerek. Ben de üstünden atlardım. Bilerek.'],
      [N, 'Babaannen bunu anlatırken gülüyor. Elli dokuz yıl önceki halatın üstünden şu anda atlıyormuş gibi gülüyor.'],
      ['nebahat', 'Bir yaz. Sadece bir yaz. Eylülde annem beni İstanbul’a geri çağırdı. Hüsnü iskelede dedi ki, “Mektup yazacağım. Beklersen gelirim. Askerden sonra gelirim.”'],
      ['husnu', 'Yazdım. Askerden ilk izinde yazdım. Üç sayfa. Kendi el yazımla, Kurşunlu’daki çay ocağında. Bir yıl bekledim. Cevap gelmedi.'],
      ['nebahat', 'Cevap gelmedi çünkü mektup bana gelmedi. Annem aldı. Postacıdan aldı. Sakladı.'],
      [N, 'Bahçede bir sessizlik. Semaverin fokurtusu. Ağustos böcekleri bile susuyor gibi.'],
      ['nebahat', 'Ben mektup gelmedi sandım. Unuttu sandım. Ertesi yıl görücü geldi. Rahmetli deden. İyi bir adamdı. Evlendim. Necati doğdu. Gönül doğdu. Turan zaten... Turan dedenin ilk eşinden. Ben büyüttüm.'],
      ['nebahat', 'Bin dokuz yüz yetmiş dört. Annem öldü. Sandığını açtım. En dipte, bu kutu. İçinde mektup. Açılmamış. Zarfın üstüne annem yazmış: “Verilmeyecek.”'],
      [N, 'Babaannen kutuyu açıyor. İçinde sararmış bir zarf. Kenarları yumuşamış, köşesi yırtık. Üstünde mürekkeple bir adres: Nebahat Hanım’a, Bakırköy. Bir de başka bir el yazısı, keskin, kırmızı kurşun kalemle: “Verilmeyecek.”'],
      [N, 'Babaannen zarfı sana uzatıyor. Hüsnü başını çeviriyor, denize doğru. Deniz yok burada, ama o yine de o tarafa bakıyor. Bir kaptan, sıkılınca hep denize bakar.'],
      ['nebahat', 'Okumak istersen oku. Okumazsan da anlarım. Babana göstermek istersen göster. Artık saklanacak bir şey kalmadı.']],
      ipucu: 'Bir mektup, okunmadığı sürece sadece bir zarftır. Okunduğunda bir tanıktır.',
      choices: [
        { t: 'Zarfı aç, oku. Yavaşça, yüksek sesle değil.', to: 'c2b', set: 'mektup_oku', delil: 'mektup', guven: { nebahat: +1 } },
        { t: '“Bu sizin mektubunuz. Ben okumam.” Zarfı geri ver.', to: 'c2b', set: 'mektup_okuma', guven: { nebahat: +1, baris: +1 } },
        { t: 'Mektubun fotoğrafını çek. Babana lazım olacak.', to: 'c2b', set: 'mektup_foto', delil: 'mektup', guven: { baba: +1 } }] },

    c2b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Zarfı açıyorsun. Kâğıt ince, mürekkep solmuş ama okunuyor. Yatık, düzgün, bir askerin el yazısı.', 'mektup_oku'],
      [N, '“Nebahat. Kurşunlu’dayım. Burada denize bakan bir çay ocağı var. Her gün buraya geliyorum çünkü bu deniz Ayvalık’a da gidiyor. Bekle. On dört Mart’ta terhis oluyorum. O gün iskelede olacağım. Gelmezsen anlarım. Ama gel.”', 'mektup_oku'],
      [N, 'On dört Mart. Barış’ın dedesi her yıl on dört Mart’ta iskeleye iner, bir saat otururdu. Randevu. Elli dokuz yıldır her yıl aynı randevu. Karşı taraf hiç gelmedi, çünkü haberi yoktu.', 'mektup_oku'],
      [N, 'Zarfı açmadan babaannenin avucuna koyuyorsun, elini üstüne kapatıyorsun. Babaannen bir an gözlerini kapatıyor.', 'mektup_okuma'],
      ['nebahat', 'Teşekkür ederim. Kırk yıldır herkes bu kutuyu açmak istedi. Gönül açtı. Necati baktı. Bir sen açmadın.', 'mektup_okuma'],
      ['husnu', 'Bu çocuk elli dokuz yıl önce olsaydı mektubu postacıdan alır, sana getirirdi. Ben bunu bilirim. Yüzünden belli.', 'mektup_okuma'],
      [N, 'Telefonunu çıkarıyorsun. Babaannen bir an duraklıyor, sonra zarfı açıp mektubu düzleştiriyor, masaya koyuyor. Semaverin ışığında fotoğrafını çekiyorsun. Kâğıt sararmış, mürekkep solmuş ama okunuyor.', 'mektup_foto'],
      [N, 'Ekranda büyütünce son satırlar netleşiyor: “On dört Mart’ta terhis oluyorum. O gün iskelede olacağım. Gelmezsen anlarım. Ama gel.”', 'mektup_foto'],
      ['nebahat', 'Babana göster. Kırk sekiz yıl önce mutfakta ne gördüğünü bilsin.', 'mektup_foto'],
      [N, 'Baban mektubu elinde tutuyor. Okuyor. Bir kere, iki kere. Sonra gözlüğünü çıkarıyor, gözlerini ovuşturuyor. “Soğan” diyor. Gece yarısı. Soğan. Babaannen gülüyor, baban da gülüyor, ikisi de ağlıyor.', 'gece_baba'],
      [N, 'Hüsnü masaya vuruyor, yavaşça. Bir karar verir gibi.'],
      ['husnu', 'Ben anneannenizle elli yıl evli kaldım, evlat. İyi bir kadındı, iyi bir eşti. Ona ihanet etmedim. Ama her yıl on dört Mart’ta iskeleye indim. Kimseye söylemedim neden. Kendime bile.'],
      ['husnu', 'Şimdi seksen bir yaşındayım. Doktor kalbim için “bir yıl, belki beş” diyor. Ben beşe güvenmiyorum. Bir yıl yeter. Bir yıl, bir bayram, bir nikâh. Fazlasını istemiyorum.'],
      [N, 'Babaannen Hüsnü’nün elini tutuyor. Masanın üstünde, tavla pullarının arasında. İki buruşuk el. Biri iğne tutmuş elli yıl, öteki halat.']],
      next: 'c2c' },

    c2c: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat'], lines: [
      [N, 'Hüsnü Kaptan zarfı katlayıp ceketinin iç cebine koyuyor. Kalbinin olduğu tarafa. Bunu yaparken bile yavaş. Seksen bir yaşında bir adam her şeyi yavaş yapar, ama bunu kasten daha da yavaş yapıyor.'],
      ['husnu', 'Neden gelmedim diye sorarsın. Herkes sorar. Ben de kendime sordum, elli dokuz yıl.'],
      ['husnu', 'Askerdeydim. Kurşunlu’da. Mektup yazdım. On dört mektup. Bir tanesi ulaştı. Bu. Gerisini kim aldı, bilmiyordum.'],
      ['nebahat', 'Babam aldı. Postacıyla anlaşmıştı. Postacı bizim kahvenin müdavimiydi. Babam ona her ay bir okka tütün verirdi.'],
      [N, 'Babaannen bunu sakin söylüyor. Ama tavla pulunu elinde evirip çevirmesi sakin değil. Bir pul düşüyor. Hüsnü eğilip alıyor, iki dakika sürüyor, kimse yardım etmiyor, çünkü kaptan yardım istemez.'],
      ['husnu', 'On üç mektup. Bir okka tütün. Senin baban beni bir okka tütüne sattı.'],
      ['nebahat', 'Ayda bir okka. On dört ay. On dört okka. Ucuz değil.'],
      [N, 'İkisi gülüyor. Ama gülüşleri bir yerde kırılıyor, aynı anda, sanki aynı yerden. Hüsnü bıyığını sıvazlıyor. Babaannen pulu tahtaya koyuyor, kendi kapısına.'],
      ['husnu', 'Askerden döndüm. Ayvalık’a gittim. Teyzen dedi ki Nebahat evlendi. İstanbul’a, bir memura. Ben de vapura döndüm. Kırk yıl Midilli hattı. Her sabah o iskeleye yanaştım. Her sabah baktım.'],
      ['nebahat', 'Ben de her yaz Ayvalık’a geldim. Çocuklarla. İskeleye inmedim. Bir kere bile. Korktum. Görürsem ne yapacağımı bilmiyordum.'],
      [N, 'Hüsnü sana dönüyor. “Bak evlat” diyor. “Korkmak kötü bir şey değil. Ama elli dokuz yıl korkmak, o fazla. Biz fazla korktuk.”'],
      [N, 'Yüz kırk metre ötede motelin tabelası cızırdıyor. Bir harfi sönük. “Zeytin Dal Motel.” Babaannen tabelaya bakıp gülüyor. “Dikişi kaçmış” diyor.']],
      next: 'g3sira' },

    c3: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      ['nebahat', 'Şimdi beni dinle. Bayramda evleneceğim. Yerini söylemiyorum, çünkü söylersem Turan duyar. Turan duyarsa bir şey yapar. Ne yapacağını bilmiyorum ama yapar.'],
      ['nebahat', 'Bana yirmi dört saat ver. Sabah biz önden gideceğiz. Sizi biraz oyalayacağız. Sonra, söz, ararım. Herkesi. Davet ederim. İsteyen gelir.'],
      [N, 'Baban kafasını sallıyor, ama evet anlamında değil. Annesine bakıyor, kırk sekiz yıllık bir soruyla. Yetişkin olarak bakıyor ama yedi yaşındaki çocuk da gözlerinde.', 'gece_baba'],
      ['baba', 'Anne, sen beni yirmi dört saat oyalayacak mısın? Ben senin oğlunum. Bana söyleyemiyor musun nerede evleneceğini?', 'gece_baba'],
      ['nebahat', 'Sana söylerim Necati. Sen de abine söylersin. Kırk yıldır abine her şeyi söylersin. Abin de seni sever ama sana her şeyi söylemez.', 'gece_baba'],
      [N, 'Barış dedesine bakıyor. Dedesi bir şey söylemiyor, sadece başını eğiyor. Barış derin bir nefes alıyor. Onun da kendi babası var. Haluk Bey. Yarın onunla yüzleşmek zorunda kalacak.', 'gece_baris'],
      [N, 'Babaannen gözlerini sana dikiyor. Bu bir rica değil. Bir pazarlık. Babaannen kırk yıl Kapalıçarşı’da kumaş pazarlığı yapmış bir kadın. Sen bu masada çırak bile değilsin.'],
      [N, 'Bir de aklına Turan Amca’nın feribottaki sesi geliyor. “Tapu işlerini konuşalım. Ben hepsini hallederim.” Ve babaannenin gece yazdığı mesaj: “İki yıldır bir şeyler imzalatmaya çalışıyor.”', 'msj_turan'],
      [N, 'Bir de aklına Turan Amca’nın feribottaki sesi geliyor. “Tapu işlerini konuşalım. Ben hepsini hallederim.” Babaannen o an çayını tabağa nasıl bıraktıysa, şimdi de aynı sertlikle bakıyor.', '!msj_turan']],
      ipucu: 'Babaannen bir pazarlık açtı. Sen ne istersen iste, o mutlaka bir şey isteyecek. Senin istediğin şey, sonraki bölümlerde seni koruyacak ya da yakacak.',
      choices: [
        { t: '“Tamam. Yirmi dört saat. Ama her gece bir mesaj atacaksın.”', to: 'c3b', set: 'pazarlik_saat', adim: 'f3_gece.pazarlik', guven: { nebahat: +1 } },
        { t: '“Yirmi dört saat olmaz. Şimdi babamı ara. Sesini duysun.”', to: 'c3b', set: 'pazarlik_ara', guven: { baba: +1, nebahat: -1 } },
        { t: '“Bir şartım var: Turan Amca’nın hiçbir kâğıdına imza atmayacaksın.”', to: 'c3b', set: 'soz_imza' }] },

    c3b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannen elini uzatıyor. Sıkışıyorsunuz. Kapalıçarşı usulü: üç kere sallanır, son sallamada göz göze bakılır. Anlaşma tamam.', 'pazarlik_saat'],
      ['nebahat', 'Her gece. Bir mesaj. Belki bir fotoğraf. Sen de babana söyleme. Ya da söyle, ama yarın öğlenden sonra.', 'pazarlik_saat'],
      [N, 'Babaannen derin bir nefes alıyor. Telefonu çıkarıyor. Babanı arıyor. Duvarın öbür tarafında bir telefon çalıyor.', 'pazarlik_ara'],
      [N, 'Baban zaten yanında olduğu için telefon onun cebinde çalıyor. İkisi göz göze bakıyorlar, telefon çalarken. Babaannen kapatıyor. “Tamam” diyor. “Sesimi duydun.”', 'gece_baba'],
      [N, 'Babanın uykulu sesi telefondan duyuluyor. “Anne?” Babaannen “Necati, ilacını içtin mi?” diyor. Bir sessizlik. Sonra babanın sesi, kırılarak: “İçtim anne. Neredesin?” Babaannen “İyiyim” diyor, sadece bu. Kapatıyor.', '!gece_baba'],
      ['nebahat', 'Bu kadar. Sesimi duydu. Ama yerimi söylemedim. Pazarlığın yarısını kazandın.', 'pazarlik_ara'],
      [N, 'Babaannen kahkaha atıyor. Gerçekten. Bütün bahçe çınlıyor. Sonra birden susuyor.', 'soz_imza'],
      ['nebahat', 'Atmam. Atmadım zaten. Hiçbir kâğıdına imza atmadım.', 'soz_imza'],
      [N, 'Ama yüzünde bir şey kayıyor. Bir gölge. Parmakları çantasının kulpunda geziniyor, aklına bir şey gelmiş gibi.', 'soz_imza'],
      ['nebahat', 'Hiç atmadım. Bir kere hariç belki. Gözlerim ameliyat olduğunda. Bir kâğıt getirdi, “hastane parası için anne” dedi. Hatırlamıyorum ne olduğunu. Gözüm bantlıydı.', 'soz_imza'],
      [N, 'Hüsnü Kaptan bir şey diyecek gibi oluyor. Sonra kasketini başına geçiriyor. Ayağa kalkıyor.'],
      ['husnu', 'Nebo, saat üç. Sabah altıda yola çıkacağız. Gençler de uyusun. Yarın uzun gün.'],
      [N, 'Babaannen tavlayı kapatıyor. Pulları birer birer kutuya diziyor, renk renk, düzgün. Kutuyu kapatırken sana bakıyor.'],
      ['nebahat', 'Seni seviyorum. Bunu bil. Ne olursa olsun bil. Bir de babana söyle, ceketi ters giymiş.', 'gece_baba'],
      ['nebahat', 'Seni seviyorum. Bunu bil. Ne olursa olsun bil. Hadi git yat. Yarın beni arayacaksınız, yorgun olma.', '!gece_baba']],
      route: [['gece_baba', 'c4a'], ['', 'c4b']] },

    c4a: { set: 'bahce', mood: 'gece', on: ['baba', 'nebahat', 'husnu'], lines: [
      [N, 'Herkes kalkıyor. Ama baban kalkmıyor. Sandalyesinde oturmuş, mektubu elinde, annesine bakıyor.'],
      ['baba', 'Anne. Gitme. Bu gece gitme. Yarın birlikte gidelim. Nereye istersen. Ben götürürüm.'],
      ['nebahat', 'Necati, sen beni götüremezsin. Ehliyetin yok.'],
      [N, 'Bir an kimse gülmüyor. Sonra Hüsnü gülüyor. Sonra babaannen. Sonra baban, istemeye istemeye, bıyığının altından. Elli sekiz yaşında bir adam, annesinin karşısında, ehliyetsiz.'],
      ['baba', 'Peki. Tamam. Ama bir şey söyle bana. Bu adam seni mutlu ediyor mu?'],
      [N, 'Babaannen düşünmüyor bile. Tek kelime: “Evet.” Baban başını eğiyor. Mektubu katlıyor, annesine uzatıyor. Babaannen almıyor. “Sende kalsın” diyor. “Babanın fotoğrafının yanına koy. O da bilsin.”'],
      [N, 'Odaya dönerken baban hiç konuşmuyor. Koridorda bir an duruyor, sana dönüyor.'],
      ['baba', 'Sen biliyordun. Facebook’u sen açtın. Bu adamı sen buldun ona.'],
      [N, 'Cevap vermene fırsat vermeden omzunu sıkıyor. Sonra odasına giriyor. Kapı kapanıyor. İçeriden annenin sesi: “Necati? Ne oldu?” Babanın sesi: “Annem evleniyor hanım. Uyu.”'],
      [N, 'Sabah altıda motelin otoparkında beyaz araba yok. Baban pencereden bakıyor. Engel olmuyor. Engel olmamayı seçiyor. Bu da bir şey.']],
      next: 'c5' },

    c4b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu', 'baris'], lines: [
      [N, 'Odaya dönüyorsun. Barış ya yanında ya da kapıda bekliyor. Gözleri soru dolu. Bir şey demeden yatıyorsun. Uyuyamıyorsun.'],
      [N, 'Sabah beş buçukta pencereden bakıyorsun. Otoparkın ucunda, incir ağacının altında, beyaz araba çalışıyor. Farları yanıyor. Hüsnü Kaptan bagajı kapatıyor. Kırmızı bavul içeride.'],
      [N, 'Babaannen ön kapıyı açmadan önce dönüyor, motelin binasına bakıyor. Senin pencerene. Görüyor mu seni? Bilmiyorsun. Elini kaldırıyor. Bir kere sallıyor.'],
      [N, 'Sonra araba yavaşça otoparktan çıkıyor. Toprak yolda tozu kalkıyor. Ana yola dönerken sinyal veriyor. Seksen bir yaşında bir kaptan, sinyal vermeyi unutmuyor.'],
      [N, 'Barış yanında, pencereden bakıyor. Arabasının uzaklaşmasını izliyor. Yüzünde bir şey var. Kızgınlık değil. Hayranlık mı? Kıskançlık mı?', 'gece_baris'],
      ['baris', 'Dedem hiç bu kadar hızlı hareket etmezdi. Hastanede bir kat merdiven çıkamıyordu geçen ay. Şimdi bak.', 'gece_baris'],
      [N, 'Barış uyuyor. Kabin memurları her yerde uyur. Sen pencerede yalnızsın. Babaannen gidiyor. Sen biliyorsun ve kimse bilmiyor. Henüz.', '!gece_baris'],
      [N, 'Telefonun titriyor. Babaannen. Tek bir kelime: “Teşekkürler.” Altında bir emoji. Bir gül. Babaannen gülleri seviyor.']],
      next: 'c5' },

    c5: { set: 'kafe', mood: 'safak', on: ['gonul', 'efe', 'baba', 'anne'], lines: [
      [N, 'Sabah yedi. Motelin kahvaltısı: domates, salatalık, beyaz peynir, iki zeytin, bir yumurta, bir de reçel. Bütün reçeller aynı tadı veriyor. Garson “hepsi ev yapımı” diyor. Hangi evin, belli değil.'],
      [N, 'Efe masaya geliyor. Uyumamış. Gözlerinin altı mor. Telefonunu masanın ortasına koyuyor, ekranı yukarı.'],
      ['efe', 'Gece üçte motelin bahçesinden yayın yaptım. Ambiyans için. Cırcır böcekleri, yıldızlar, falan. Takipçiler sevdi. Sonra şunu fark ettim.'],
      [N, 'Ekranda yayının bir karesi. Karanlık bir bahçe, bir incir ağacı, ağacın altında sarı bir ışık. Ve ışığın altında dört siluet. Biri lila hırkalı. Biri kasketli. Biri, şüphe yok, sensin.', '!gece_baba'],
      [N, 'Ekranda yayının bir karesi. Karanlık bir bahçe, bir incir ağacı, ağacın altında sarı bir ışık. Ve ışığın altında silüetler. Biri lila hırkalı. Biri kasketli. Biri ceketini ters giymiş bir adam.', 'gece_baba'],
      ['gonul', 'Bu ne? Bu annem mi? Bu annem! Bu motelde miydi annem? Ve sen... sen oradaydın!', '!gece_baba'],
      ['gonul', 'Abi! Sen de mi oradaydın? Sen de mi biliyordun? Bir ben mi bilmiyorum bu ailede her şeyi?', 'gece_baba'],
      [N, 'Annen çayını bırakıyor. Babana bakıyor. Baban yumurtasını soyuyor. Çok yavaş. Hiç bu kadar yavaş yumurta soyulmamıştır.', 'gece_baba'],
      [N, 'Baban sana bakıyor. Yavaşça. Kahvaltı masasında bütün gözler senin üstünde. Gönül Hala’nın gözleri bir dedektif gibi kısılmış. Annenin gözleri kırgın. Efe’nin gözleri meraklı. Babanın gözleri, en kötüsü, bekleyen gözler.', '!gece_baba'],
      ['baba', 'Gece annemle mi konuştun? Ve beni uyandırmadın?', '!gece_baba']],
      route: [['gece_baba', 'c5baba'], ['', 'c5soru']] },

    c5soru: { set: 'kafe', mood: 'safak', on: ['gonul', 'efe', 'baba'], lines: [
      [N, 'Yalan söylemek kolay olur aslında. “Uyuyamadım, bahçeye çıktım, bir yaşlı çift tavla oynuyordu, tanımadım.” Efe’nin kamerası karanlıktı, yüzler belli değildi.'],
      [N, 'Ya da Efe’yi suçlarsın. “Yayın yapma dedik sana, şimdi de bizi gözetliyorsun.” Efe on yedi yaşında, kabak onun başına patlar. Gönül Hala oğluna kızar, konu dağılır.'],
      [N, 'Ya da gerçeği söylersin. Babaannen evleneceğini söyledi. Yirmi dört saat istedi. Sen verdin. Ya da vermedin. Ama konuştun.'],
      [N, 'Garson çay tazeliyor. Kimse bardağını uzatmıyor. Bütün masa bekliyor.']],
      ipucu: 'Bu ailede yalan bir kere söylenir, sonra bütün bayram boyunca sofraya gelir. Gerçek de öyle.',
      choices: [
        { t: '“Evet. Konuştum. Babaannem iyi. Bayramda evlenecek. Yirmi dört saat istedi.”', to: 'c5b', set: 'sabah_itiraf', guven: { baba: +1 } },
        { t: '“O ben değilim. Gece hiç çıkmadım.”', to: 'c5b', set: 'sabah_yalan', guven: { baba: -1 } },
        { t: '“Efe, bütün gece bizi mi çektin? Biraz mahremiyet!” Konuyu Efe’ye çevir.', to: 'c5b', set: 'sabah_efe', guven: { efe: -2 } }] },

    c5b: { set: 'kafe', mood: 'safak', on: ['baba', 'gonul', 'efe'], lines: [
      [N, 'Masada bir dalga geçiyor. Annen elini ağzına götürüyor. Gönül Hala bir sandalye geri itiyor. Baban hiçbir şey demiyor. Yumurtasını tabağına bırakıyor.', 'sabah_itiraf'],
      ['baba', 'İyi mi? Gerçekten iyi mi?', 'sabah_itiraf'],
      [N, 'Başını sallıyorsun. Baban bir süre sana bakıyor. Sonra çayını alıyor, bir yudum içiyor. “Bir dahakine beni uyandır” diyor. Ses tonu sert değil. Yorgun. Ama kapı açık.', 'sabah_itiraf'],
      [N, 'Baban kafasını sallıyor. İnanmıyor. Ama ısrar da etmiyor. Bu daha kötü. Israr etmemek, “sana artık güvenmiyorum” demenin sessiz hali.', 'sabah_yalan'],
      [N, 'Efe telefonu alıp karedeki silueti büyütüyor. Bir saniye sana bakıyor, sonra telefonu cebine koyuyor. Bir şey demiyor. Ama biliyor. Ve senin yalanını sakladı. Bunu sonra hatırlatacak.', 'sabah_yalan'],
      [N, 'Efe kıpkırmızı oluyor. Gönül Hala oğluna dönüyor, “Sen geceleri uyumuyor musun?” diye başlıyor ve konuşma oradan dağılıyor. Annen Efe’yi savunuyor, baban Gönül’e kızıyor. Kimse bahçedekinin kim olduğunu sormuyor artık.', 'sabah_efe'],
      [N, 'Efe masadan kalkıyor. Giderken sana bir bakış atıyor. On yedi yaşında birinin bakışı: ihanete uğramış, ama bunu belli etmemeye çalışan. Kapüşonunu çekiyor, dışarı çıkıyor.', 'sabah_efe'],
      [N, 'Barış masaya geliyor, saçları ıslak, gömleği yine ütülü. Nasıl ütülediğini kimse bilmiyor. Motelde ütü yok.'],
      ['baris', 'Babam aradı. Cunda’daymış. Dedemin evine gitmiş. Kapıya yeni bir kilit taktırmış. “Babam gelirse içeri giremesin, o kadını da sokmasın” diyormuş.'],
      ['gonul', 'O kadın! O kadın dediği benim annem! Bu Haluk Bey kim oluyor da benim anneme o kadın diyor?'],
      ['baris', 'Babam. Haluk Bey benim babam. Ve evet, kaba biri. Özür dilerim.'],
      [N, 'Gönül Hala bir an bocalıyor. Kızgınlığını yöneltecek yeni bir hedef buldu. Haluk Bey. Henüz görmedi ama şimdiden nefret ediyor. Bu da bir tür aile bağı.']],
      next: 'g3sabah' },

    c5baba: { set: 'kafe', mood: 'safak', on: ['baba', 'gonul', 'anne'], lines: [
      [N, 'Baban çatalını bırakıyor. Herkese bakıyor. Elli sekiz yıllık hayatında ilk defa bir masada ayağa kalkıyor, konuşma yapacak gibi.'],
      ['baba', 'Evet. Oradaydım. Annemle konuştum. Annem iyi. Bayramda evlenecek. O adamla. Hüsnü Bey’le.'],
      ['gonul', 'Ve sen engel olmadın mı? Abi, sen engel olmadın mı?!'],
      ['baba', 'Gönül, annem yetmiş dokuz yaşında. Ben ona neye engel olacağım? Tavla oynamasına mı?'],
      [N, 'Annen babana bakıyor. Gözleri dolu. Otuz yıllık evlilikte babanı ilk defa böyle görüyor. Kural adamı, harita adamı, “ben bu yolu bilirim” adamı. Şimdi bilmediği bir yolda.'],
      ['anne', 'Aferin Necati. Aferin sana.'],
      [N, 'Baban oturuyor. Yumurtasını yemeye devam ediyor. Ama elleri titriyor. Sana bakıyor, bir an. Gözlerinde bir şey var: “Bunu birlikte yaptık.”'],
      [N, 'Efe telefonu masadan alıyor. Yayına bir şey yazıyor. Sonra sana gösteriyor: “Güncelleme: Babaanne bulundu. Ve kaçmaya devam ediyor. Babam olaya dahil oldu. Gerçek bir aile dizisi.”'],
      ['gonul', 'Ben kabul etmiyorum. Bir bayram, bir adam, bir nikâh. Bu kadar basit mi? Peki ya miras? Peki ya Cunda’daki ev? Peki ya annemin zeytinliği?'],
      [N, 'Barış masaya geliyor, saçları ıslak, gömleği yine ütülü. “Babam aradı” diyor. “Cunda’da. Dedemin evine yeni kilit taktırmış. O kadın girmesin diye.”'],
      [N, 'Gönül Hala kızarıyor. “O kadın” dediği kendi annesi. Kızgınlığını yöneltecek yeni bir hedef buldu: Haluk Bey.']],
      next: 'g3sabah' },

    c6: { set: 'sokak', on: ['gonul', 'baris', 'baba'], lines: [
      [N, 'Ayvalık yolu. Zeytinlikler başlıyor. Gümüş yapraklar güneşte parlıyor, rüzgârda dönüyor. Yolun kenarında bir tabela: “Edremit Körfezi. Dünyanın En Temiz Havası.”'],
      [N, 'Gönül Hala telefonda. Hoparlörde. Gönül Hala telefonu hoparlöre almadan konuşamaz, çünkü kulağına yakın tutunca saçı bozuluyor.'],
      ['gonul', 'Selda Hanım, bayramınız mübarek, rahatsız ediyorum. Sorum şu. Yaşlı bir anne var. Bir adamla kaçtı. Evlenecek. Biz ailecek buna engel olabilir miyiz?'],
      [N, 'Telefonun öbür ucunda bir avukat sesi, sabırlı, yorgun, bayram sabahı rahatsız edilmiş. Kişinin ehliyetini kısıtlamak için mahkeme lazım. Doktor raporu lazım. Akli melekelerinin yerinde olmadığını gösteren rapor.'],
      ['gonul', 'Rapor. Tamam. Köyde bir doktor var. Turan abimin arkadaşı. Sinan Bey. Bir muayene etse, bir rapor yazsa?'],
      [N, 'Avukat bir şey söylüyor, kibar ama soğuk: rapor yazdırmak öyle bir ricayla olmaz. Ama Gönül Hala sadece istediği kısmı duyuyor.'],
      ['gonul', 'Tamam. Teşekkür ederim Selda Hanım. Bayramdan sonra ararım. Hayır, hayır, kötü bir niyetim yok. Annem için. Annemin iyiliği için.'],
      [N, 'Telefon kapanıyor. Arabada bir sessizlik. Barış camdan dışarı bakıyor, sana dönmüyor. Ama elleri yumruk olmuş, dizinin üstünde.'],
      [N, 'Baban Gönül Hala’ya dönüyor. Bir şey söyleyecek. Ama annen ondan önce davranıyor, elini dizine koyuyor. “Şimdi değil” diyor sessizce. Baban susuyor.'],
      [N, 'Rapor. Turan Amca’nın arkadaşı bir doktor. Yetmiş dokuz yaşında, tavlada seni bile yenebilecek bir kadın. Bu bayram bir nikâh değil, bir mahkeme olabilir.']],
      ipucu: 'Gönül Hala bir kapı araladı. Sen bu kapıyı kapatabilirsin, açık bırakabilirsin ya da arkasında ne olduğunu babaanneye haber verebilirsin.',
      choices: [
        { t: '“Hala, babaanneme rapor mu aldıracaksın? Ciddi misin?”', to: 'c6b', set: 'vasi_karsi', guven: { nebahat: +1 } },
        { t: 'Bir şey deme. Gönül Hala kızgınken konuşulmaz.', to: 'c6b', set: 'vasi_sus' },
        { t: 'Sessizce babaanneye yaz: “Gönül Hala doktor raporu diyor. Dikkat et.”', to: 'c6b', set: 'vasi_uyar', guven: { nebahat: +1, efe: +1 } }] },

    c6b: { set: 'sokak', on: ['gonul', 'baris', 'efe'], lines: [
      [N, 'Gönül Hala sana dönüyor. Yüzü önce kızarıyor, sonra bir şey kırılıyor içinde. Sesini alçaltıyor, ilk defa gerçekten alçaltıyor.', 'vasi_karsi'],
      ['gonul', 'Ben anneme kötülük istemiyorum. Anlıyor musun? Ben boşandığımda annem bir şey demedi. Bir kere bile “gel bende kal” demedi. Şimdi gidip bir adamla evleniyor. Benim için hiç kaçmadı.', 'vasi_karsi'],
      [N, 'Arabada kimse bir şey söylemiyor. Gönül Hala’nın kızgınlığının altında başka bir şey varmış. Kıskançlık. Yalnızlık. Bir kızın annesine kırgınlığı.', 'vasi_karsi'],
      [N, 'Gönül Hala devam ediyor. Selda Hanım’ın söylediklerini tekrarlıyor, kafasında bir plan kuruyor. “Turan abimle konuşurum. O halleder. O her şeyi halleder.” Barış sana bakıyor. İkiniz de aynı şeyi düşünüyorsunuz: her şeyi halleden adamlardan korkmak lazım.', 'vasi_sus'],
      [N, 'Mesajı gönderiyorsun. Bir dakika sonra cevap geliyor. Babaannen: “Gönül her bayram bir şey bulur. Geçen bayram da beni huzurevine yazdırmak istemişti. Ama sağ ol. Doktor kim?”', 'vasi_uyar'],
      [N, 'Yazıyorsun: “Sinan. Turan Amca’nın arkadaşı.” Cevap bu sefer gecikiyor. Sonra tek kelime: “Hmm.” Babaannen “hmm” yazmayı da öğrenmiş. Bu iyi bir “hmm” değil.', 'vasi_uyar'],
      [N, 'Efe arkada, telefonun ekranından bakıyor. Senin mesaj yazdığını görmüş. Bir şey demiyor. Kulaklığını takıyor. Ama yayında bir şey yazıyor: “Bazı aile üyeleri gerçek kahraman.” Kimden bahsettiği belli değil. Ama sana bakıyor.', 'vasi_uyar'],
      [N, 'Ayvalık görünüyor. Tepeden, zeytinliklerin arasından. Körfez, adalar, Cunda’ya giden köprü. Deniz masmavi, insanın gözünü acıtacak kadar mavi.'],
      [N, 'Barış öne eğiliyor. Parmağıyla gösteriyor: köprünün ötesinde, adanın sırtında, taş evler. Bir tanesi deniz kenarında, mavi panjurlu.'],
      ['baris', 'Şu ev. Mavi panjurlu. Dedemin evi. Ben orada büyüdüm. Yazları. Dedem her sabah beni iskeleye götürürdü, vapurları sayardık.']],
      next: 'c6b2' },

    c6b2: { set: 'sokak', on: ['baris', 'efe'], lines: [
      [N, 'Arka koltukta bir ders başlıyor. Efe, Barış’a canlı yayın öğretiyor. Barış, Efe’ye kabin anonsu öğretiyor. Takas.'],
      ['baris', 'Önce mikrofonu ağzından bir karış uzak tut. Sonra gülümse. Görünmüyor ama sesten anlaşılır. Sonra: “Sayın yolcularımız.”'],
      ['efe', 'Sayın yolcularımız. Babaannem kaçtı. Kemerlerinizi bağlayın.'],
      ['baris', 'Fena değil. Ama “kaçtı” deme. “Planlanmamış bir rota değişikliği yaptı” de.'],
      ['efe', 'Sayın yolcularımız, babaannem planlanmamış bir rota değişikliği yaptı. Yanında bir kaptan var. Türbülans bekliyoruz.'],
      [N, 'Barış kahkahayı basıyor. Kabin memurlarının kahkahası bile düzenlidir, üç saniye, sonra ciddiyet. Ama bu dört saniye sürüyor. Efe kaydediyor. Yayına koymuyor. Taslaklara.'],
      ['efe', 'Şimdi sen. Yayın açıyorsun. İlk cümle önemli. Takipçiyi ilk üç saniyede yakalayacaksın.'],
      ['baris', 'Merhaba. Ben Barış. Dedem bir terziyle kaçtı.'],
      ['efe', 'Abi bu çok iyi. Bu çok iyi. Bunu başlık yapıyorum.'],
      [N, 'Ön koltukta baban homurdanıyor: “Bu araba bir yayın stüdyosu oldu.” Ama dikiz aynasından bakıyorsun, babanın bıyığı kıpırdıyor. Gülüyor. Gizlice. Gönül Hala telefonunu kapatmış, arka koltuğa dönmüş, ikisini izliyor.'],
      ['gonul', 'Barış, sen evlenmeyi düşünüyor musun? Bir kız var mı?'],
      ['baris', 'Sayın yolcularımız. Bu soru için türbülans bekliyoruz.']],
      next: 'c6c' },

    c6c: { set: 'sokak', on: ['baris', 'efe', 'gonul'], lines: [
      [N, 'Ayvalık girişinde bir zeytinyağı dükkânı. Camında kocaman bir yazı: “İFLAS NEDENİYLE TÜM TURANOIL ÜRÜNLERİ YÜZDE ALTMIŞ İNDİRİMDE.” Gönül Hala camı indirip bağırıyor: “Dur! Dur dur dur!”'],
      [N, 'Duruyorsun. Gönül Hala arabadan fırlıyor, dükkâna giriyor, beş dakika sonra çıkıyor. Elinde iki şişe yağ ve bir fatura. Bir de dükkân sahibinin anlattıkları, hepsi bir nefeste.'],
      ['gonul', 'Turanoil batmış! Batmış diyorum! Dükkâncı söyledi. Bankaya borcu varmış. Kooperatife de. Bütün bayiler malı geri göndermiş. Bu adam da “bari indirimde satayım” demiş.'],
      ['efe', 'Anne, sen bunu almak için mi durdurdun arabayı?'],
      ['gonul', 'Yüzde altmış Efe! Yüzde altmış! Bir de delil bu. Bakın, etiketin arkasında yazıyor, “Üretici: Turan Zeytincilik, Kozluca”. Annemin köyü. Annemin zeytinliği.'],
      [N, 'Barış şişeyi alıp çeviriyor. Etiketin arkasında küçük harflerle bir adres. Bir de bir logo: bir zeytin dalı, bir taç. Taçlı zeytin. Kral zeytin. Turan Amca kendini kral sanmış.'],
      ['baris', 'Bir markanın batması bir zeytinliği neden ilgilendirir?'],
      [N, 'Herkes susuyor. Gönül Hala’nın cevabı var ama söylemek istemiyor gibi. Çünkü söylerse gerçek olacak. Sonra söylüyor, alçak sesle, Gönül Hala için çok alçak.'],
      ['gonul', 'Teminat. Bankaya bir şey gösterdiyse... Turan’ın kendi malı yok ki. Evi bile annemin.'],
      [N, 'Yağ şişeleri arka koltukta tıngırdıyor. Gümüş yapraklı zeytinlikler pencereden akıyor. Her ağacın altında bir gölge. Hangi gölge babaannenin, hangisi bankanın, bilmiyorsun artık.'],
      [N, 'Efe yayını kapatıyor. Kendiliğinden. Bunu takipçilere anlatmak istemiyor. On yedi yaşında, ilk defa, bir şeyi saklamaya karar veriyor.']],
      next: 'c7' },

    c7: { set: 'sokak', on: ['baris', 'baba', 'efe'], son: true, lines: [
      [N, 'Köprüyü geçiyorsunuz. Cunda. Taş sokaklar, begonviller, balıkçı restoranlarının önünde masalar. Bayram öncesi kalabalık, ama sakin bir kalabalık. Adanın sakinliği.'],
      [N, 'Barış’ın telefonu çalıyor. Haluk Bey. Barış açıyor. Bu sefer hoparlöre almıyor, ama Haluk Bey’in sesi yine de arabayı dolduruyor.'],
      [N, 'Haluk Bey Cunda’da, evin önünde bekliyormuş. Babası gelmemiş. Ama komşular bir şey söylemiş: sabah erkenden beyaz bir araba eve uğramış. Biri inip bir kutu almış. Sonra gitmiş.'],
      [N, 'Barış kapatıyor. Yüzü bembeyaz. “Kilit taktırmıştı” diyor. “Dedem yine de girmiş. Kendi evine. Kilidi değiştirmeyi bile bekleyemeden.”'],
      [N, 'Telefonun titriyor. Babaannen. Söz verdiği gibi. Bu sefer bir fotoğraf ve altında bir yazı.', 'pazarlik_saat'],
      [N, 'Telefonun titriyor. Babaannen. Söz vermedi ama yine de yazıyor. Bir fotoğraf ve altında bir yazı.', '!pazarlik_saat'],
      [N, 'Fotoğrafta bir masa. Masanın üstünde bir kâğıt. El yazısı, iki farklı el. Biri yatık, düzgün, bir terzinin yazısı. Öteki kalın, sert, bir kaptanın yazısı. Kâğıdın başlığında: “Nikâh Davetiyesi. Taslak.”'],
      [N, 'Altında iki isim: Nebahat ve Hüsnü. Tarih: Kurban Bayramı’nın ikinci günü, saat on bir. Yer kısmı karalanmış. Üstü çizili. Okunmuyor.'],
      [N, 'Babaannen yazıyor: “Yeri yazdık, sonra sildik. Hüsnü dedi ki çocuklar bulsun. Bulursanız davetlisiniz. Bulamazsanız sonra fotoğraf yollarız.”'],
      [N, 'Bir mesaj daha: “Bir ipucu vereyim, çünkü sen tavlada iyi oynadın. Hüsnü, evin anahtarını aldığı yerde bir şey unuttu. Bulursan neresi olduğunu anlarsın.”', 'tavla_yen'],
      [N, 'Bir mesaj daha: “Bir ipucu vereyim, çünkü mektubumu benim gibi tuttun. Hüsnü, evin anahtarını aldığı yerde bir şey unuttu. Bulursan neresi olduğunu anlarsın.”', 'mektup_okuma'],
      [N, 'Barış telefona bakıyor. Sen Barış’a. Arabada Efe yayını açıyor, baban haritayı açıyor, Gönül Hala telefonu açıyor. Herkes bir şey açıyor.'],
      [N, 'Ve mavi panjurlu evin önünde, kollarını kavuşturmuş, takım elbiseli bir adam duruyor. Haluk Bey. Size bakıyor. Elinde bir anahtar sallanıyor. Yeni kilidin anahtarı.'],
      [N, 'İki aile, bir kapının önünde. Bir nikâh, bir silinmiş adres ve bayrama bir gün.']],
      gelecek: 'Cunda’da mavi panjurlu evin önünde iki aile karşı karşıya geliyor, Haluk Bey’in kilidi ile Gönül Hala’nın sesi çarpışıyor ve hiç tanımadığın biri seni arıyor: “Ben Kozluca’nın muhtarıyım.”' }
  }
};
