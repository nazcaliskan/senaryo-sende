import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 1: "Kepenk Açılış"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Mekânlar: sokak (Feriköy, sabah), kafe (dükkân), ev (annenin evi, akşam).
// KARAKTERLER: riza, sevgul, tuncay, kerem, melis, anne.
// Ölçerler: kasa, riza, mahalle (güven), melis, kerem (kalp), turuncu (gizli: TostLab'e kayış).
// Büyük kararlar: k1_tabela_eski / k1_tabela_yeni (a0), k1_emekli_soz / k1_emekli_zam (a1).
// Sonraki bölümlerin okuduğu küçük bayraklar: tuncay_ziyaret, kerem_tost, melis_fikir.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'd1_kepenk', ad: 'İlk gün kepenk', alt: 'Kırk yıllık büfe artık senin. İlk gün batırma; Rıza Dayı taburesinden izliyor.',
      adimlar: [{ id: 'tezgah', ad: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırla' }, { id: 'emekli', ad: 'Emekli tostu sözünü tut' }, { id: 'siparis', ad: 'Emekliler saatinde siparişleri karıştırma' }], gerek: 2,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor · sezon ipucu: Rıza’nın kontratında kimsenin okumadığı maddeler var.' } }],
  nodes: {
    g1soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Feriköy’de yarıya kadar inmiş bir kepengin altından beyaz, kalın bir zarf uzanıyor.'],
      [N, 'Üstünde el yazısıyla “Rıza’nın Yeri, kiracıya” yazıyor. İçindeki kâğıtta bir rakam var ve rakam üç sıfırla bitiyor.'],
      [N, 'Karşı kaldırımda bir kokoreççi kepengini indirirken hoparlöründen son bir arabesk yükseliyor.'],
      [N, 'Bu zarfa daha on altı saat var. Önce sabahın altısında o kepengi kaldırman gerekiyor.']],
      next: 'a0' },

    a0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 1 · Kepenk Açılış', on: ['riza'], soru: 'Tabela ne olacak?', lines: [
      [N, 'Sabahın altısı. Altı yıl Maslak’taki plazanın yirmi ikinci katında sunum hazırladın; bugün elinde bir levyeyle Feriköy’de, paslı bir kepengin önündesin.'],
      [N, 'Üç hafta önce sabah toplantısında müdürün yine “sinerji” dediği an ayağa kalkıp “Bu iş benim değil” dedin ve çıktın. O akşam dayın Rıza kalp krizi geçirdi.'],
      [N, 'Atlattı ama doktor dükkânı yasakladı. Rıza Dayı da kırk yıllık büfesini sana devretti.'],
      [N, 'Şimdi kepengin yanındaki tahta taburede oturmuş, beyaz bıyığının altından seni izliyor.'],
      ['riza', 'Levye öyle tutulmaz yeğenim. Kepengi zorlarsan inat eder, okşayarak kaldıracaksın.'],
      [N, 'Kepenk inleyerek kalkıyor. İçeride bir tezgâh, kırk yıllık tost makinesi, iki semaver ve dört masa var. Tabeladaki “Rıza’nın Yeri” yazısının i harfi yıllar önce bir lodosta düşmüş.'],
      ['riza', 'İlk iş tabela. Adını değiştirecek misin? Ben karışmam, sen bilirsin.'],
      [N, 'Telefonunda gece yarısı tasarladığın bir logo duruyor: siyah zemin, ince beyaz harfler, “TOST & ÇAY”. Rıza Dayı ekrana bakmıyor bile.']],
      ipucu: 'Tabelayı mahalle her sabah görecek. Rıza Dayı da.',
      choices: [
        { t: '“Tabela kalıyor dayı. Düşen i’yi takacağız, o kadar.”', to: 'a0b', set: 'k1_tabela_eski', guven: { riza: +1, mahalle: +1 },
          buyuk: 'Eski tabela yerinde kaldı. Rıza Dayı bunu unutmayacak.' },
        { t: '“Yeni logo dayı. Mahalle değişiyor, biz de değişeceğiz.”', to: 'a0b', set: 'k1_tabela_yeni', guven: { riza: -1, kasa: +1, turuncu: +1 },
          buyuk: 'Kırk yıllık tabela indi. Feriköy bunu konuşacak.' }] },

    a0b: { set: 'sokak', mood: 'safak', on: ['riza', 'sevgul'], lines: [
      [N, 'Merdivene çıkıp i harfini yerine vidalıyorsun. Rıza Dayı aşağıdan “Biraz sağa, dur, şimdi oldu” diye yönetiyor, sonra gözlerini siliyor.', 'k1_tabela_eski'],
      ['riza', 'Toz kaçtı.', 'k1_tabela_eski'],
      [N, 'Eski tabelayı indiriyorsun. Rıza Dayı hiçbir şey söylemeden tabelayı kucağına alıyor ve taburesinin yanına, duvara dayıyor.', 'k1_tabela_yeni'],
      ['riza', 'Şık olmuş. Maslak gibi. Ben bir şey demem ama mahalle der.', 'k1_tabela_yeni']],
      next: 'a0c' },

    a0c: { set: 'sokak', mood: 'safak', on: ['riza', 'sevgul'], lines: [
      [N, 'Saat yedide köşeden çiçekli elbiseli, filelerini iki eline almış bir kadın çıkıyor. Doğruca köşedeki tahta tabureye oturuyor.'],
      ['sevgul', 'Çay. Açık olsun, iki şeker. Rıza bilir. Sen yeğeni misin? Hıh. Bakalım.'],
      [N, 'Sevgül Teyze. Rıza Dayı anlatmıştı: o tabure kırk yıldır onun, çayının parasını da bir kez olsun ödemedi.'],
      ['sevgul', 'Bu sokakta dükkân üç kişiyle ayakta durur: Rıza’yla, benimle, bir de karşıdakiyle. Karşıdakini görürsün.'],
      [N, 'Çayı tabağına döküp üflüyor. Rıza Dayı’ya bakıp “Doktor ne dedi?” diye soruyor; Rıza Dayı “Dükkân yok dedi” diye cevap veriyor.'],
      ['sevgul', 'Dükkân yok da sen niye buradasın? Hıh. Sen de bu tabureden kalkmazsın, ben bilirim.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Hemen geliyor.', y: 1, ifade: 'gulumse', cevap: 'Aferin. Rıza da öyle derdi.' }, { t: '(çayı koy)', y: 0 }, { t: 'Çay ücretli mi?', y: -1, cevap: 'Kırk yıldır değil. Bugün de değil.' }] }],
      next: 'g1ara' },

    g1ara: { set: 'kafe', on: ['riza'], lines: [
      [N, 'İçeride hava ağır, kırk yılın yağ kokusu duvarlara sinmiş. Rıza Dayı kapının eşiğine kadar geliyor ama içeri girmiyor.'],
      ['riza', 'Sekize yarım saat var. Tezgâhı hazırla ama benim sistemime göre. Kırk yıllık sistem, hiçbir yerde yazmaz.']],
      ipucu: 'Rıza Dayı’nın sistemi basit: makine çalışacak, çay demlenecek, emekli tostunun fiyatı tahtada duracak.',
      oyun: { tur: 'ara', soru: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırla.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Tost makinesinin fişi gri sandalyenin üstünde, bir beze sarılı duruyor. Takıyorsun, makine homurdanarak ısınmaya başlıyor.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada bir çay kavanozu, üstünde Rıza Dayı’nın el yazısı: “Rize. Karışık değil.” Semaveri dolduruyorsun.' },
          { yer: 'menu', ad: 'Askılıktaki tahta', t: 'Askılığa küçük bir kara tahta asılmış. Köşesinde tebeşirle “Emekli tostu 30” yazıyor. Yazı silinmiş, üstünden yeniden geçiyorsun.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Tam oturacakken Rıza Dayı kapıdan sesleniyor: “Oturma, orası Sevgül’ün!”' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', bos: true, t: 'Fotoğrafın çerçevesine bir lira iliştirilmiş, altında “İlk kazanç, 1984” yazıyor. Bugün o lirayla peçete bile alınmıyor.' },
          { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Beyaz duvara bantlanmış solmuş bir fotoğraf: genç Rıza ve aynı tost makinesi. Makine o zaman da eskiymiş.' }],
        sonucMetni: { tamam: 'Makine ısındı, çay demde, fiyat tahtada. Rıza Dayı taburesine dönüyor.', eksik: 'Rıza Dayı söylene söylene içeri girip eksikleri kendisi tamamlıyor.' } },
      choices: [
        { t: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırladın.', to: 'a1', sonuc: 'tamam', adim: 'd1_kepenk.tezgah', guven: { riza: +1 } },
        { t: 'Tezgâhı kendi bildiğin gibi hazırladın.', to: 'a1', set: 'g1_tezgah_kendi' }] },

    a1: { set: 'kafe', on: ['riza', 'sevgul'], soru: 'Emekli tostu kaç lira?', lines: [
      [N, 'İlk müşteri sekizde geliyor: kasketli, bastonlu bir amca. Tezgâha yaslanıp Rıza Dayı’ya el sallıyor, sonra sana dönüyor.'],
      ['riza', 'Nuri Bey. Otuz yıl postacılık yaptı. Emekli tostu yer, çayı yanında.'],
      [N, 'Emekli tostu, Rıza Dayı’nın şartlarından biri: tereyağlı, bol kaşarlı ve otuz lira. Kaşarın fiyatıyla her tostta on iki lira zarar ediyorsun.'],
      [N, 'Dün gece hesapladın. Günde kırk emekli gelirse bu tost ayda on dört bin lira tutuyor.'],
      [N, 'Nuri Bey cebinden üç tane buruşuk on lira çıkarıyor, tek tek düzeltip tezgâha diziyor. Yanına bir de lokum koyuyor.'],
      ['sevgul', 'Kırk yıldır otuz. Bakalım yeğen ne yapacak.']],
      ipucu: 'Bu fiyatı bütün emekliler akşama öğrenir. Kasa da öğrenir.',
      choices: [
        { t: 'Otuz lira. Söz sözdür. Tostu yap, lokumu da al.', to: 'a1b', set: 'k1_emekli_soz', guven: { riza: +1, mahalle: +1, kasa: -1 }, adim: 'd1_kepenk.emekli',
          buyuk: 'Emekli tostu otuz lirada kaldı. Mahalle bunu unutmayacak.' },
        { t: '“Kusura bakmayın Nuri Bey, artık kırk beş. Kaşar çok pahalandı.”', to: 'a1b', set: 'k1_emekli_zam', guven: { mahalle: -2, kasa: +1, turuncu: +1 },
          buyuk: 'Kırk yılda ilk kez emekli tostuna zam geldi.' }] },

    a1b: { set: 'kafe', on: ['riza', 'sevgul', 'tuncay'], lines: [
      [N, 'Kaşarı bol koyuyorsun, makine cızırdıyor. Nuri Bey ilk lokmayı alınca gözlerini kapatıyor, lokumu da tezgâhta bırakıyor.', 'k1_emekli_soz'],
      [N, 'Sevgül Teyze taburesinden bir kez başını sallıyor. Kasada on iki lira eksik var ama bu sabahın ilk onayını aldın.', 'k1_emekli_soz'],
      ['riza', 'Bu lokum Nuri’nin teşekkürüdür. Kırk yıldır her sabah bir tane bırakır. Çekmecede bir kutu dolusu birikti.', 'k1_emekli_soz'],
      [N, 'Nuri Bey paraları geri alıyor, yanına bir on lira, sonra bir beşlik ekliyor. Lokumu cebine koyup tostunu sessizce yiyor.', 'k1_emekli_zam'],
      ['sevgul', 'Kırk beş ha. Akşama bütün emekliler duyar. Yarın kaç kişi gelecek, görürüz.', 'k1_emekli_zam'],
      [N, 'Kapıdan çıkarken Nuri Bey dönüp bir kez daha menü tahtasına bakıyor. Tahtada hâlâ otuz yazıyor; silmeyi unutmuşsun.', 'k1_emekli_zam'],
      [N, 'Rıza Dayı taburesinden kalkıp arkasını sokağa dönüyor. Uzun süre öyle duruyor.', 'k1_emekli_zam'],
      [N, 'Saat dokuzda karşı kaldırımdan bir hoparlör cızırdıyor. Arabesk kesiliyor ve bir adam sesi bütün sokağa yayılıyor.'],
      ['tuncay', 'Feriköy halkı! Bugün Tuncay Kokoreç’te her porsiyonun yanında ayran bedava! Yeni komşumuza hoş geldin olsun!'],
      [N, 'Tuncay kırk beşlerinde, göbekli, boynunda altın zincir. Kollarını kavuşturmuş, senin kapına bakıyor.'],
      ['riza', 'Başladı. Yirmi beş yıldır aynı numara. Sadece ayranın markası değişiyor.']],
      next: 'a2' },

    a2: { set: 'sokak', on: ['tuncay', 'riza', 'sevgul'], lines: [
      [N, 'Tuncay’ın önünde kuyruk oluşuyor. Sabah senden tost alan iki emekli bile ayranlarını almak için karşıya geçiyor.'],
      ['riza', 'Her yeni gelene yapar bunu. Doksan dokuzda bana da yaptı, bir ay yüzüne bakmadım.'],
      ['sevgul', 'Bir ay kokoreç yemedin, ondan söylüyorsun.'],
      [N, 'Buzdolabında otuz şişe ayran var. Bedava dağıtırsan kasa sızlar, hiçbir şey yapmazsan Tuncay sokağın sesini alır.']],
      ipucu: 'Tuncay bir cevap bekliyor. Hangi cevabı verdiğini bütün sokak duyacak.',
      choices: [
        { t: 'Bir tepsiye iki tost koyup karşıya geç: “Hoş bulduk komşu. Tost benden, ayran senden.”', to: 'a2b', set: 'tuncay_ziyaret', guven: { mahalle: +1, riza: +1 } },
        { t: 'Kapıya çık ve sen de bağır: “Rıza’nın Yeri’nde her tostun yanında çay bedava!”', to: 'a2b', set: 'tuncay_ayran', guven: { kasa: -1, mahalle: +1 } },
        { t: 'Hiçbir şey yapma. Tuncay bağırsın, sen tostunu yap.', to: 'a2b', set: 'tuncay_yok', guven: { kasa: +1 } }] },

    a2b: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Tepsiyle karşıya geçtiğinde Tuncay mikrofonu indiriyor. Bir tostu alıp ısırıyor, uzun uzun çiğniyor.', 'tuncay_ziyaret'],
      ['tuncay', 'Kaşarı az koymuşsun, Rıza abi daha bol koyardı. Ama ekmek iyi. Al, ayranın. Komşuya bedava olmaz, komşuya ikram olur.', 'tuncay_ziyaret'],
      [N, 'Sen bağırınca Tuncay bir an susuyor, sonra mikrofona eğiliyor: “Çay mı? O zaman bizde turşu suyu da bedava!” Öğlene kadar sokak panayır yerine dönüyor.', 'tuncay_ayran'],
      [N, 'İçeride kalıp tost yapıyorsun. Tuncay bir saat daha bağırıyor, sonra sesi kısılıyor. Karşıdan sana bakıp omuz silkiyor.', 'tuncay_yok'],
      ['tuncay', 'Bir şey diyeyim mi? Rıza abiyle yirmi beş yıl kavga ettik. Sen de kavga edeceksin. Ama kaşarı sen getirirsen ben de ekmeği getiririm.', 'tuncay_ziyaret'],
      [N, 'Akşama kadar iki dükkânın arasında bardaklar, tepsiler, bir de Sevgül Teyze gidip geliyor. Kasada çay parası yerine gülüşmeler birikiyor.', 'tuncay_ayran'],
      ['riza', 'Gürültücüdür ama iyi adamdır. Bir gün ona ihtiyacın olacak, görürsün.'],
      [N, 'Saat onda kapısında belediye logosu olan beyaz bir araba dükkânın önüne yanaşıyor. İnen genç adam önce kaldırımdaki iki masaya, sonra elindeki metreye bakıyor.']],
      next: 'a3' },

    a3: { set: 'sokak', on: ['kerem', 'riza'], sure: 10, lines: [
      ['kerem', 'Günaydın. Zabıta Kerem. Masalarınız kaldırımın yüzde altmışını kapatıyor. Yönetmelik yüzde otuz diyor.'],
      [N, 'Yönetmeliği ezbere biliyor, her kelimenin üstüne basa basa söylüyor. Makbuz koçanı koltuğunun altında.'],
      ['riza', 'Kerem oğlum, kırk yıldır bu masalar burada! Rahmetli baban da bu masada çay içerdi.'],
      ['kerem', 'Babam o masaya ceza da yazardı Rıza Amca. Hatırlıyorum.'],
      [N, 'Kerem’in gözü bir an tezgâhtaki makineye, cızırdayan kaşara kayıyor. Sonra hemen koçana dönüyor.'],
      [N, 'Ceza bin iki yüz lira. Kalemin ucu kâğıda değmek üzere.']],
      ipucu: 'Kerem kuralları sever. Ama gözü tezgâhta kaldı.',
      choices: [
        { t: '“Haklısınız, yazın. Masaları hemen içeri alıyorum.”', to: 'a3b', set: 'kerem_ceza', guven: { kerem: +1, kasa: -1 }, varsayilan: true },
        { t: '“Cezayı yazmadan bir tost yer misiniz? Sıcakken. Rüşvet değil, ikram.”', to: 'a3b', set: 'kerem_tost', guven: { kerem: +1 } },
        { t: '“Kırk yıllık masa bu. Yönetmelik kaç yaşında? İtiraz ederim.”', to: 'a3b', set: 'kerem_tartis', guven: { kerem: -1, mahalle: +1 } }] },

    a3b: { set: 'sokak', on: ['kerem', 'riza', 'sevgul'], lines: [
      [N, 'Kerem bir an duraksıyor; ona “haklısınız” diyen pek çıkmıyor belli ki. Cezayı yazıyor, sonra masalardan birini içeri taşımana yardım ediyor.', 'kerem_ceza'],
      ['kerem', 'İkram parasıyla olur. Otuz lira mı? Emekli tostu otuz diye duydum.', 'kerem_tost'],
      [N, 'Tostu kaldırımda ayakta yiyor. İkinci lokmada gözlerini kapatıyor, sonra cezayı yazmadan uyarı kâğıdı kesiyor: “Yarına kadar yüzde otuz.”', 'kerem_tost'],
      [N, 'Kerem itirazını sonuna kadar dinliyor, sonra cezayı yazıp makbuzu kibarca uzatıyor. Sevgül Teyze taburesinden “Ayıp!” diye bağırıyor.', 'kerem_tartis'],
      [N, 'Kerem arabasına binerken durup tabelaya, Rıza Dayı’ya ve sana bakıyor. “Yarın yine geçerim” diyor. “Güzergâhım burası.”'],
      ['riza', 'Babası da her gün geçerdi. Ceza yazardı, sonra gelip çayını içerdi.']],
      next: 'a3c' },

    a3c: { set: 'kafe', on: ['sevgul', 'riza'], lines: [
      [N, 'Kerem gidince Sevgül Teyze taburesini biraz daha kapıya çekiyor. Kimse sormadığı hâlde mahallenin sabah haberlerini sıralamaya başlıyor.'],
      ['sevgul', 'Üç numaranın gelini hamile, daha kimse bilmiyor. Ben eczanede gördüm. Manav Hilmi’nin oğlu da yine sınavı kaçırmış.'],
      ['riza', 'Sevgül, çocuğa ilk gün bu kadar haber yükleme. Daha kasayı açmayı bilmiyor.'],
      ['sevgul', 'Öğrensin. Bu mahallede tost yapmak kolay, kimin ne yaptığını bilmek zor.'],
      [N, 'Sonra sesini alçaltıp sana eğiliyor. Çay bardağını tabağına öyle yavaş bırakıyor ki kaşık bile ses çıkarmıyor.'],
      ['sevgul', 'Bir de Hikmet’in yeğeni var, Ozan. Son bir ayda üç kere bu dükkânın önünden geçti, telefonla fotoğraf çekti. Ben gördüm.'],
      [N, '“Hikmet Bey kim?” diye soruyorsun. Rıza Dayı cevap vermeden önce bıyığını sıvazlıyor.'],
      ['riza', 'Ev sahibimiz. Kırk yıl önceki ortağım. Sonra öğretmen oldu, ben burada kaldım. Neyse, emekliler geliyor.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Fotoğraf mı?', y: 1, ifade: 'saskin', cevap: 'Fotoğraf. Ben de onun fotoğrafını çektim.' }, { t: '(dinle)', y: 0 }, { t: 'Dedikodu bu.', y: -1, cevap: 'Dedikodu değil yavrum, haber.' }] }],
      next: 'g1sira' },

    g1sira: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Saat on bir, emekliler saati. Önce gazetesiyle Necmettin Bey geliyor, ardından tabağıyla Sevgül Teyze, sonra köpeğiyle Hayri Amca, en son da nefes nefese Fikriye Teyze.'],
      ['riza', 'Bu saatte sipariş geliş sırasıyla verilir. Karıştırırsan Necmettin küser, Fikriye ağlar, köpek havlar.']],
      ipucu: 'Gazete, tabak, köpek, nefes nefese. Geliş sırası bu.',
      oyun: { tur: 'sira', soru: 'Emekliler saati. Siparişleri geliş sırasıyla ver.', hata: 3, kartlar: [
        'Necmettin Bey: kenarları yanık kaşarlı', 'Sevgül Teyze: tost yok, sadece tadım', 'Hayri Amca: köpeğe sade ekmek', 'Fikriye Teyze: şekersiz çay, acele'],
        sonucMetni: { dogru: 'Kimse küsmedi, köpek havlamadı. Rıza Dayı bir kez başını sallıyor; bu ondan madalya demek.', yanlis: 'Necmettin Bey gazetesini katlayıp kalkıyor. Küstü ama yarın yine gelir.' } },
      choices: [
        { t: 'Emekliler saatini kazasız atlattın.', to: 'a4', sonuc: 'dogru', adim: 'd1_kepenk.siparis', guven: { mahalle: +1 } },
        { t: 'Emekliler saatinde siparişler karıştı.', to: 'a4', set: 'g1_siparis_karisti' }] },

    a4: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Öğlen birde kapıda topuklu, takım elbiseli biri beliriyor. Boynundaki mavi kordonlu yaka kartını görünce kim olduğunu hemen anlıyorsun.'],
      [N, 'Melis. Altı yıl yan masandaydı; Excel’de senden hızlı, toplantılarda senden sessizdi.'],
      ['melis', 'Maslak’tan buraya metroyla kırk dakika. Ya bu tost çok iyi olacak ya da ben delirdim.'],
      [N, 'Yaka kartını çıkarıp çantasına koyuyor. Sonra laptopunu açıp sana bir tablo gösteriyor.'],
      ['melis', 'Mesajlarından çıkardım: kaşar, ekmek, gaz, kira. Bir de emekli tostu. Kırmızı satır o.'],
      [N, 'Tostunu yapıyorsun. Melis ilk lokmadan sonra bir süre konuşmuyor, sonra “Tamam” diyor. “Bu tost kırk dakikaya değer.”']],
      ipucu: 'Melis buraya tost için gelmedi. Ne için geldiğini sen belirleyeceksin.',
      tepki: [{ satir: 4, secenekler: [{ t: 'Sen yine yapmışsın.', y: 1, ifade: 'gulumse', cevap: 'Yapmadan duramıyorum, biliyorsun.' }, { t: '(tabloya bak)', y: 0 }, { t: 'Kırmızı satırı sil.', y: -1, cevap: 'Silersem gerçek değişmez ama.' }] }],
      choices: [
        { t: '“Bugün benden. İlk gün, ilk eski dost.”', to: 'a4b', set: 'melis_bedava', guven: { melis: +1, kasa: -1 } },
        { t: 'Parasını al: “Esnafız artık Melis, normal fiyat.”', to: 'a4b', set: 'melis_para', guven: { kasa: +1 } },
        { t: '“Para yok. Tabloyu bana gönder, danışmanım ol. Ücretin her gün bir tost.”', to: 'a4b', set: 'melis_fikir', guven: { melis: +2 } }] },

    a4b: { set: 'kafe', on: ['melis', 'riza'], lines: [
      ['melis', 'Böyle yaparsan her gün gelirim, haberin olsun.', 'melis_bedava'],
      [N, 'Melis parayı uzatırken gülüyor. “Esnaf olmuşsun” diyor. “Fiş de kesecek misin?”', 'melis_para'],
      ['melis', 'Danışman mı? Tamam. İlk tavsiyem şu: emekli tostunu kimseye anlatma, sadece yap.', 'melis_fikir'],
      [N, 'Melis tezgâhın kırk yıllık çiziklerinde parmağını gezdiriyor, sesini alçaltıyor.'],
      ['melis', 'Kimseye söyleme. Ben de bir istifa mektubu yazdım. Taslaklarda duruyor, gönderemiyorum.'],
      [N, '“Neden?” diye soruyorsun. Melis omuz silkiyor; kredi kartının borcunu, annesinin kirasını, bir de kendi korkusunu sayıyor. Sonuncusunu en kısık sesle söylüyor.'],
      ['melis', 'Sen nasıl yaptın? Gerçekten soruyorum. O sabah toplantıda ne oldu da kalktın?'],
      [N, '“Bilmiyorum” diyorsun. “Yirmi ikinci kattan aşağı baktım, oradaki hiçbir şeyin benim olmadığını gördüm. O kadar.”'],
      [N, 'Rıza Dayı kapıdan başını uzatıyor: “Çaylar soğuyor, içeride toplantı mı var?” Melis gülerek çantasını alıyor.'],
      ['melis', 'Yarın yine gelirim. Bu arada, Selçuk Bey senin sunumunu kendi sunumu diye anlattı.']],
      next: 'a4m' },

    a4m: { set: 'kafe', on: ['melis'], lines: [
      [N, '“Hangi sunumu?” diye soruyorsun. Melis kapıda duruyor, gitmekten vazgeçip tabureye geri oturuyor.'],
      ['melis', 'Çeyrek sonu sunumu. Senin yaptığın. Slaytları değiştirmemiş bile, senin yazım hatan hâlâ duruyordu: “sinerijk.”'],
      [N, '“O hatayı bilerek yapmıştım” diyorsun. “Kim okuyor diye merak etmiştim.”'],
      ['melis', 'Kimse okumuyor. İki yüz kişinin önünde “sinerijk” dedi, alkış aldı.'],
      [N, 'Melis gülüyor ama gülüşü çabuk sönüyor. Çantasından yaka kartını çıkarıp parmaklarının arasında çeviriyor.'],
      ['melis', 'Sen bu sabah tabela taktın. Ben bu sabah bir e-postaya “bilginize” yazdım. Sence hangisi daha ağır?'],
      [N, '“Tabela ağır” diyorsun. “Ama en azından tabela kimseyi bilgiye eklemiyor.” Melis bu sefer gerçekten gülüyor.'],
      ['melis', 'Tamam, gidiyorum. Saat ikide toplantım var. Konusu da tahmin et ne?']],
      tepki: [{ satir: 7, secenekler: [{ t: 'Sinerji.', y: 1, ifade: 'kahkaha', cevap: 'Bildin. Ödülün yok.' }, { t: '(omuz silk)', y: 0 }, { t: 'Beni ilgilendirmez.', y: -1, cevap: 'İlgilendirirdi. Altı ay önce.' }] }],
      next: 'a4c' },

    a4c: { set: 'kafe', on: ['riza'], lines: [
      [N, 'Öğleden sonra üçte telefonuna bir sipariş düşüyor. Dün gece dükkânı bir yemek uygulamasına kaydetmiştin, ilk sipariş bu.'],
      [N, 'Siparişte “Vegan tost, kaşarsız, glütensiz ekmekle. Yanına yulaf sütü. Not: Lütfen sevgiyle hazırlayın” yazıyor.'],
      ['riza', 'Kaşarsız tost mu? Ona tost denmez, kızarmış ekmek denir.'],
      [N, 'Dükkânda glütensiz ekmek de, yulaf sütü de yok. Bakkal iki sokak ötede ve tezgâhı on dakika boş bırakman gerekiyor.'],
      ['riza', 'Kırk yılda bir kere ton balıklı tost denedim. Bir hafta kimse benimle konuşmadı.']],
      ipucu: 'İlk sipariş, ilk puan. Rıza Dayı izliyor.',
      choices: [
        { t: 'Bakkala koş, malzemeyi al, siparişi hazırla.', to: 'a4c2', set: 'g1_vegan_yap', guven: { kasa: +1 } },
        { t: 'Siparişi kibarca iptal et: “Bugün yalnızca kaşarlı var, kusura bakmayın.”', to: 'a4c2', set: 'g1_vegan_iptal', guven: { riza: +1 } }] },

    a4c2: { set: 'kafe', on: ['riza'], lines: [
      [N, 'Bakkaldan döndüğünde Rıza Dayı tezgâhın arkasına geçmiş, iki emekliye çay veriyor. “Doktor yasakladı” diyorsun, “Çay vermek yasak değil” diyor.', 'g1_vegan_yap'],
      [N, 'Kaşarsız tostu paketleyip kuryeye veriyorsun. Yarım saat sonra uygulamada ilk yorum düşüyor: “Sevgi az, ekmek çok. Üç yıldız.”', 'g1_vegan_yap'],
      [N, 'İptal tuşuna basıyorsun. Uygulama hemen bir uyarı gönderiyor: “İptal oranınız yüksek.” İlk siparişte yüzde yüz.', 'g1_vegan_iptal'],
      ['riza', 'Yüzde yüz ha? Ben de kırk yıl önce ilk müşteriyi kapıdan çevirmiştim. Sonra kayınbiraderim oldu.', 'g1_vegan_iptal'],
      [N, 'Saat dörtte okul çıkışı. Feriköy İlkokulu’nun çocukları önlükleri ve çantalarıyla kaldırımdan geçiyor, birkaçı camın önünde duruyor.'],
      [N, 'En öndeki küçük kız gözlüklü, saçları iki örgü. Avucunu açıp sana uzatıyor: içinde yirmi lira bozukluk var.'],
      [N, '“Rıza Dede yarım tostu yirmiye verirdi” diyor. “Hep. Annem de biliyor.”']],
      next: 'a4d' },

    a4d: { set: 'sokak', on: ['riza'], lines: [
      [N, 'Arkasındaki on bir çocuk da ceplerini yokluyor. Kimisinde on lira var, kimisinde hiç yok.'],
      [N, 'Rıza Dayı taburesinden sana bakıyor ama bir şey söylemiyor. Bu kez kararı tamamen sana bırakıyor.']],
      ipucu: 'Yarım tost küçük bir para. Söz büyük.',
      choices: [
        { t: '“Yarım tost yirmi. Parası olmayana da yarım benden.”', to: 'a4d2', set: 'g1_cocuk_yarim', guven: { mahalle: +1, kasa: -1 } },
        { t: '“Yarım tost yirmi, ama bu hafta. Haftaya bakarız.”', to: 'a4d2', set: 'g1_cocuk_hafta', guven: { kasa: +1 } }] },

    a4d2: { set: 'sokak', on: ['riza'], lines: [
      [N, 'On iki yarım tost çıkarıyorsun. Çocuklar kaldırıma dizilip yiyor, örgülü kız kaşarı en sona saklıyor.'],
      [N, 'Rıza Dayı bıyığının altından gülümsüyor. “Benim de ilk müşterilerim bunlardı” diyor. “Şimdi hepsi torun sahibi.”'],
      ['riza', 'Çocuğa yalan söyleme, emekliye zam yapma, zabıtaya kafa tutma. Gerisi kolay.']],
      next: 'a5' },

    a5: { set: 'kafe', on: ['riza'], lines: [
      [N, 'Akşam sekiz. Kepengi yarıya indirip kasayı sayıyorsun: bozukluklar, onluklar, birkaç yirmilik. Masraflar çıkınca elinde yüz yirmi lira kalıyor.', '!k1_emekli_zam'],
      [N, 'Akşam sekiz. Kepengi yarıya indirip kasayı sayıyorsun. Zamlı tost kasayı biraz doldurmuş, ama öğleden sonra iki emekli camdan fiyata bakıp yürüdü gitti.', 'k1_emekli_zam'],
      [N, 'Rıza Dayı kepengin altından eğilip içeri giriyor. Bütün gün dışarıda oturdu; şimdi elini makinenin hâlâ sıcak kapağına koyuyor.'],
      ['riza', 'Kırk yıl önce ilk akşam ben de saydım. Doksan lira çıktı, ağladım. Sonra ertesi sabah yine açtım.'],
      [N, 'Paraları ona uzatıyorsun ama almıyor. Bozuklukları tek tek üst üste dizmeni, kâğıtları da yüzleri aynı tarafa bakacak şekilde katlamanı istiyor.'],
      ['riza', 'Para düzgün durursa kasa da düzgün durur. Bunu bana Hikmet öğretti. Hesapta çok iyiydi.'],
      [N, 'Hikmet Bey’in adını söylerken sesi değişiyor. Bir şey daha diyecek gibi oluyor, sonra makinenin fişini çekip bezine sarıyor.'],
      [N, 'Telefonun titriyor. Annen yazmış: “Yemeğe gel. Dolma yaptım. Konuşacağız.”']],
      next: 'a6' },

    a6: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annenin Şişli’deki evinde masa kurulmuş. Annen otuz yıl bir bankanın gişesinde çalıştı ve hayatında hiç işten kaçmadı.'],
      ['anne', 'Anlat bakalım. Kaç para kazandın? Rıza da ilk yıl kimse gelmedi derdi, ben bilirim.'],
      [N, 'Tabağına üç dolma koyuyor, bir dördüncüsünü ekliyor. Bileğinde eski, ince bir altın bilezik var.'],
      ['anne', 'O maaşı bırakıp tost satacaksın yani. Babana söylesem mezarında döner.'],
      [N, '“Babam kendi dükkânını açmıştı” diyorsun. Annen bir an duruyor, sonra dolmanın limonunu sıkmaya devam ediyor.'],
      ['anne', 'Açtı ve iki yıl sonra kapattı. Ben de o iki yılı unutmadım. Sabahları kasayı ben sayardım, akşamları da borcu.'],
      [N, 'Sesi sert ama gözü tabağında. Sana bakmadan dolmasını kesiyor, sonra ikinci kez soruyor: “Kaç para?”']],
      ipucu: 'Annen kızmaya hazır. Neye kızacağını sen seçiyorsun.',
      choices: [
        { t: '“Yüz yirmi lira anne. Batabilirim. Ama ilk defa sabah kalkmak istedim.”', to: 'a6b', set: 'anne_gercek', guven: { kasa: +1 } },
        { t: '“Çok iyi geçti anne. Herkes geldi, Rıza Dayı gurur duydu.”', to: 'a6b', set: 'anne_tatli', guven: { riza: +1 } }] },

    a6b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen çatalını bırakıyor. Bir süre sana bakıyor, sonra bileziğini parmaklarıyla çeviriyor.', 'anne_gercek'],
      ['anne', 'Batabilirsin, evet. Ama sabah kalkmak istemek de bir şey. Babanın dükkânı da öyle başlamıştı.', 'anne_gercek'],
      ['anne', 'Herkes geldiyse kasada niye yüz yirmi lira var? Bana bankacı yalanı söyleme.', 'anne_tatli'],
      [N, '“Kasayı nereden biliyorsun?” diyorsun. Annen omuz silkiyor. “Rıza aradı” diyor. “Senden önce.”', 'anne_tatli'],
      [N, 'Annen bileziğini çıkarıp masaya, tabağının yanına koyuyor. Yıllardır bileğinden çıkardığını görmedin.'],
      ['anne', 'Bunu Rıza düğünümde taktı. O dükkânın ilk iyi yılında. “Bir gün lazım olursa boz” dedi. Hiç lazım olmadı.'],
      [N, 'Bileziği geri takıyor ve konuyu kapatmak için dolmaların tuzunu soruyor. Ama bilezik bu akşam bir kez masaya kondu, bunu ikiniz de biliyorsunuz.'],
      [N, 'Telefonun titriyor. Rıza Dayı yazmış: “Kapının altında bir zarf var. Ev sahibinden. Gel.”'],
      [N, 'Annenle göz göze geliyorsunuz. Annen dolma tabağını kenara itip ayağa kalkıyor. “Ben de geliyorum” diyor.']],
      next: 'a7' },

    a7: { set: 'sokak', mood: 'gece', on: ['riza', 'anne'], son: true, lines: [
      [N, 'Gece on. Sokak boş, Tuncay’ın kepengi inmiş. Rıza Dayı taburesinde, elindeki zarfı açmadan seni beklemiş.'],
      [N, 'Zarfın içinden ev sahibi Hikmet Bey’in imzalı mektubu çıkıyor. Kibar bir dille yazılmış ama söylediği şey kibar değil.'],
      [N, 'Kira on beş binden kırk beş bine çıkıyor. Kabul etmezsen üç ay içinde dükkânı boşaltman isteniyor.'],
      ['anne', 'Kırk beş bin mi? Bu dükkân ayda kırk beş bin kazanmaz ki.'],
      ['riza', 'Hikmet böyle yapmazdı. Kırk yıl önce bu dükkânı beraber açtık biz. Bu onun eli değil.'],
      [N, '“Ortak mıydınız?” diye soruyorsun. Rıza Dayı başını sallıyor; ilk makinenin parasını beraber biriktirdiklerini, sonra bir kavgayla ayrıldıklarını anlatıyor.'],
      ['riza', 'Kavganın sebebini ikimiz de unuttuk. Ama küslüğü unutmadık. Otuz beş yıldır kirayı bankaya yatırırım, yüzünü görmem.'],
      [N, 'Annen mektubu elinden alıp okuyor, gözlüğünü çıkarıp bir daha okuyor. Otuz yıllık bankacı, imzaya bakmadan geçmiyor.'],
      ['anne', 'Hikmet bunu kendi yazmamış. Bu bir avukatın dili. Birisi bu dükkânı istiyor.'],
      [N, 'Kepengin dibinde, zarfın düştüğü yerde parlak turuncu bir çıkartma görüyorsun. Üstünde bir tost dilimi çizilmiş ve altında tek kelime var: “Yakında.”'],
      [N, 'Rıza Dayı çıkartmaya bakıyor, sonra zarfı katlayıp gömleğinin cebine koyuyor. Uzun süre karşı kaldırımdaki karanlığa bakıyor.']],
      gelecek: 'Hikmet Bey’in kapısını çalıyorsun ama kapıyı başka biri açıyor. Dükkânda menü kavgası başlıyor ve işe aldığın çocuk ilk günden kamerayı açıyor.' }
  }
};
