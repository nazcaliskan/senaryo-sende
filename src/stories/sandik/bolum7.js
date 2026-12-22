import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 7: "Vapurda Miting"
// Mekânlar: iskele/safak, vapur_guverte (miting), vapur (alt salon), iskele/gece, bahce/gece (bostan).
// KARAKTERLER: deniz, tahsin, nuran, murat, semih, oguz.
// Okunan: itiraz_resmi / itiraz_basin, teklif_red / teklif_dusun, iskele_yardim, gece_yakin.
// Bu bölümün bayrakları:
//   konusma_baba / konusma_deniz         güvertede kim konuşacak
//   rusvet_red / rusvet_kayit / rusvet_al   Murat'ın baklava kutusu (kayit: delil ses)
//   ittifak_evet / ittifak_hayir         Deniz'in teklifi

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 7 · Vapurda Miting', on: ['deniz', 'tahsin', 'nuran'], lines: [
      [N, 'Cumartesi sabahı. Kuzguncuk iskelesi. Bir şehir hatları vapuru yanaşıyor. Kapısında bir pankart: “Kuzguncuk Konuşuyor.”'],
      [N, 'Deniz iskelede. Bir megafon. Bir liste. “Kiraladım” diyor. “Üç saat. Herkes bedava biniyor. Boğaz’da bir tur, bir miting, bir çay.”'],
      [N, 'Baban vapura bakıyor. Gözleri parlıyor. Kırk yıl vapurla işe gitti. Hiç güverteye çıkmadı. Hep salonda, mektupları ayırırdı.'],
      [N, 'Annen bir tepsi gözlemeyle. Üç tepsi. Bir de bir tencere ayran. “Vapurda aç kalınmaz” diyor.'],
      [N, 'Yüz kişi biniyor. İki yüz. Hayriye Teyze bastonuyla. Kahveci Rıza Abi. Papaz. İmam. Fırıncı Hamdi. Semih, telefonu bir sopaya bağlı.'],
      [N, 'Vapur düdük çalıyor. Kalkıyor.']],
      next: 'g1' },

    g1: { set: 'vapur_guverte', on: ['deniz', 'tahsin'], lines: [
      [N, 'Güverte. Rüzgâr. Martılar. Boğaz’ın iki yakası. Kalabalık bankların üstünde, korkulukların dibinde.'],
      [N, 'Deniz megafonu kaldırıyor. Rüzgâr sesini alıp götürüyor. Megafon bir şey cızırdıyor. Kimse duymuyor.'],
      ['deniz', 'Bu megafon çalışmıyor. Biri konuşsun ama rüzgâra karşı bağırabilen biri.'],
      [N, 'Herkes babana bakıyor. Balkondan bağıran adama. Baban da sana bakıyor. Deniz de sana bakıyor. Bir sahne, bir rüzgâr, iki aday.']],
      ipucu: 'Bir güverte, bir megafon, iki aday. Sahneyi kime verdiğin, bu yarışın bundan sonra kimin sesiyle anılacağını belirler.',
      choices: [
        { t: 'Babana kepçeyi... yani megafonu ver. “Balkondaki gibi baba.”', to: 'g1b', set: 'konusma_baba', guven: { baba: +1, oy: +1 } },
        { t: '“Deniz konuşsun. Biz arkasındayız. Bu onun vapuru.”', to: 'g1b', set: 'konusma_deniz', guven: { deniz: +2 } }] },

    g1b: { set: 'vapur_guverte', on: ['tahsin', 'deniz'], lines: [
      [N, 'Baban megafonu bırakıyor. Megafonsuz bağırıyor. Rüzgâra karşı. “Kuzguncuklular! Bu vapur kırk yıl beni işe götürdü! Bugün beni size götürüyor!” Alkış. Martılar havalanıyor.', 'konusma_baba'],
      [N, 'Deniz megafonsuz konuşuyor. Sesi kısık ama net. Bostanı anlatıyor. Kafeleri. Kendini. “Ben de bu mahalleye sonradan geldim” diyor. “Ama bu mahalle beni kabul etti. Şimdi ben onu korumak istiyorum.” Hayriye Teyze ilk defa bir gence alkışlıyor.', 'konusma_deniz'],
      [N, 'Vapur Rumeli Hisarı’nın önünden geçiyor. Semih’in yayını yirmi bin. Annen gözleme dağıtıyor. Bir turist çifti de bir tane alıyor. Japon. “Oy?” diyorlar. Annen “afiyet” diyor.']],
      next: 'g1c' },

    g1c: { set: 'vapur_guverte', on: ['nuran', 'semih'], lines: [
      [N, 'Vapur Bebek’in önünde. Annen gözleme dağıtıyor. Tepsi bitti. İkinci tepsi. Bir gençler grubu şarkı söylüyor. Semih’in rap’i. Herkes nakaratı biliyor.'],
      [N, 'Bir yunus. Boğaz’ın ortasında. Biri bağırıyor. Bütün güverte korkuluğa koşuyor. Vapur bir tarafa yatıyor. Kaptan anons yapıyor: “Lütfen dağılın, vapur yan yatıyor.” Kimse dağılmıyor.'],
      [N, 'Yunus bir daha çıkıyor. Semih çekiyor. “Yunus da Tahsin amcayı destekliyor” diye yazıyor. Yüz bin.'],
      [N, 'Hayriye Teyze bankta, Bülbül kucağında. Bülbül yunusa bakıyor. Tıslıyor. Kedi denizden hoşlanmaz.'],
      [N, 'Vapurun alt salonuna iniyorsun. Lavabo. Ve bir çay. Yukarıda baban rüzgâra karşı bağırmaya devam ediyor.']],
      next: 'g2' },

    g2: { set: 'vapur', on: ['murat'], lines: [
      [N, 'Alt salon. Sessiz. Plastik koltuklar, bir çay ocağı. Lavaboya iniyorsun. Döndüğünde koltuğunda biri oturuyor.'],
      [N, 'Lacivert takım. Turuncu kravat. Beyaz dişler. Kucağında bir kutu baklava. Murat Bey.'],
      ['murat', 'Uygulamacı! Ataşehir’de görüşmüştük. Uygulama nasıl gidiyor? Ah, pardon. Kampanya müdürü. Tahsin Bey’in. Cevdet abi söyledi.'],
      [N, 'Murat Bey baklava kutusunu açıyor. Fıstıklı. Kırk dilim. Kutunun dibinde, baklavaların altında, bir zarf. Kalın.'],
      ['murat', 'Bir uygulama işi var. Gerçekten. Bize lazım. Proje müdürü. Maaş, şu an aldığının üç katı. Kuzguncuk Rezidans’ın satış uygulaması. Tek şart: seçimden sonra başla. Babanı da biraz... sakinleştir. Yaşlı adam. Yorulmasın.'],
      [N, 'Murat Bey kutuyu sana uzatıyor. Baklava. Zarf. Bir iş.'],
      [N, 'Telefonun cebinde. Kayıt uygulaması bir dokunuş uzakta.']],
      ipucu: 'Bir baklava kutusu, bir zarf, bir iş teklifi. Bu kutu ya bir delil olur, ya bir sır, ya bir hayat.',
      choices: [
        { t: 'Kutuyu geri it. “Baklavayı annem yapar. Daha iyisini.”', to: 'g2b', set: 'rusvet_red', guven: { oy: +1 } },
        { t: 'Cebindeki kaydı başlat. “Tekrar eder misiniz? Şartı anlamadım.”', to: 'g2b', set: 'rusvet_kayit', delil: 'ses', guven: { oy: +1 } },
        { t: 'Kutuyu al. “Düşüneceğim.”', to: 'g2b', set: 'rusvet_al', guven: { baba: -2, oy: -2 } }] },

    g2b: { set: 'vapur', on: ['murat'], lines: [
      [N, 'Murat Bey kutuyu geri alıyor. Gülümsemesi yerinde. “Anlıyorum” diyor. “Ama teklif açık. Seçimden sonra da. Kaybedenlere iş lazım olur.”', 'rusvet_red'],
      [N, 'Murat Bey tekrar ediyor. Yavaş, net, bir satışçı gibi. Kelimesi kelimesine. “Babanı sakinleştir. Seçimden sonra bostan bizim. Cevdet kaşeyi basacak.” Cebindeki telefon kaydediyor. Her kelimeyi.', 'rusvet_kayit'],
      [N, 'Kutuyu alıyorsun. Ağır. Murat Bey gülümsüyor. Elini sıkıyor. “Akıllısın” diyor. Gidiyor. Kutu kucağında. Zarf baklavaların altında. Yukarıdan babanın sesi geliyor, rüzgâra karşı.', 'rusvet_al'],
      [N, 'Vapur iskeleye yanaşıyor. Murat Bey ilk iniyor. Siyah bir araba bekliyor. Kapısını Cevdet’in yeğeni Selçuk açıyor.']],
      next: 'g2x' },

    g2x: { set: 'iskele', on: ['semih'], lines: [
      [N, 'Kuzguncuk iskelesi. Vapur yanaşıyor. Murat Bey önden iniyor. Siyah araba. Selçuk kapıyı açıyor.'],
      [N, 'Semih yanında. Telefonu kaldırmış. Çekiyor. “Selçuk müteahhidin şoförü mü oldu?” diyor. “Bakkal yeğeni, şoför. Kariyer.”'],
      [N, 'Araba gidiyor. İskelede yüz kişi iniyor. Hepsi gözlemeyle, hepsi gülerek. Bir miting vapurdan iniyor, bir mahalleye dağılıyor.'],
      [N, 'Hayriye Teyze bastonuyla en son iniyor. Bülbül kucağında, deniz tutmuş. “Bir daha vapura binmem” diyor. Sonra: “Gelecek hafta yine var mı?”'],
      [N, 'Annen boş tepsileri topluyor. Üç tepsi, yüz yirmi gözleme. Bir Japon turistin bıraktığı bir kartpostal tepsinin üstünde. Japonca. Altına İngilizce: “Thank you, mother of the candidate.”'],
      ['semih', 'Deniz abla iskelenin ucunda. Seni bekliyor galiba. Ya da martıları.']],
      next: 'g3' },

    g3: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Akşam. İskele boş. Vapur gitmiş. Deniz bir bankta, megafonu kucağında. Yorgun, mutlu. Ayakkabılarını çıkarmış.'],
      ['deniz', 'Bir teklifim var. Ciddi. Cevdet’i tek başımıza yenemeyiz. Oylar bölünür. Kırk hayalet de onun.'],
      ['deniz', 'Ben çekilirim. Babanı desteklerim. Takipçilerim, gençler, kafeciler. Hepsi babana. Ama bir şartım var: baban kazanırsa bostan bir kooperatif olur. Mahallenin. Ben de yönetim kurulunda olurum. Babanın yanında.'],
      [N, 'Deniz sana bakıyor. Ay ışığı yüzünde. Bir aday, bir rakip, bir müttefik. Bir de başka bir şey belki.'],
      [N, 'Uzaktan, bostanın yönünden, bir çekiç sesi. Oğuz. Gece yarısı bir şey çakıyor.']],
      ipucu: 'Bir ittifak oyları birleştirir ama bir şeyi de böler. Kararın babanın yarışını, belki de kendi kalbini değiştirir.',
      choices: [
        { t: '“Kabul. Ama babama sen söyle. Yarın sabah, gözlemenin başında.”', to: 'g3b', set: 'ittifak_evet', guven: { deniz: +2, oy: +2 } },
        { t: '“Sen yarıştan çekilme. Babam kendi başına kazanmalı. Ya da kaybetmeli.”', to: 'g3b', set: 'ittifak_hayir', guven: { baba: +1 } }] },

    g3b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz elini uzatıyor. Sıkıyorsun. Bir el sıkışma. Uzun. Bir saniye fazla. Deniz fark ediyor. Sen de. İkiniz de elinizi çekmiyorsunuz.', 'ittifak_evet'],
      ['deniz', 'Gözleme. Yarın sabah. Annene de söyleyeceğim. Annen beni sever mi sence?', 'ittifak_evet'],
      [N, 'Deniz başını sallıyor. “Haklısın” diyor. “Babanın kendi zaferi olsun. Ben kendi yarışımı koşarım.” Ayakkabılarını giyiyor. Gidiyor. Bir kere dönüp bakıyor.', 'ittifak_hayir'],
      [N, 'Çekiç sesi devam ediyor. Bostana yürüyorsun.']],
      next: 'g4' },

    g4: { set: 'bahce', mood: 'gece', on: ['oguz'], son: true, lines: [
      [N, 'Bostan. Oğuz incirin dibinde. Bir tahta, çiviler, bir çekiç. Bir tabela yapıyor. Elle yazılmış: “Kuzguncuk Bostanı · 1904 · Halkındır.”'],
      ['oguz', 'Yorgo’nun torununa sordum. Kuruluş yılını. 1904. Bunu tel örgüye asacağım. Biri sökene kadar.'],
      [N, 'Oğuz bir çivi daha çakıyor. Sonra sana bakmadan konuşuyor.'],
      ['oguz', 'Vapurdaki videoyu gördüm. Deniz’le. İkiniz iskeledeydiniz sonra. Semih yayını kapatmayı unutmuş.'],
      [N, 'Çekiç havada. Oğuz sana bakıyor. Bir şey soracak. Sormuyor. Tabelayı kaldırıyor. Tel örgüye asıyor. İki çivi.'],
      ['oguz', 'Bostan kimin olursa olsun. Ben burada olacağım. Bunu bil.'],
      [N, 'Eve dönüyorsun. Mutfakta ışık yanık. Baban masada. Zarf açık. Önünde bir kâğıt. Yüzü bembeyaz.', 'baba_bilsin'],
      [N, 'Eve dönüyorsun. Mutfakta ışık yanık. Annen masada. Zarf açık. Annen açmış. Baban uyuyor. Annen kâğıda bakıyor. Yüzü bembeyaz.', '!baba_bilsin'],
      [N, 'Kâğıtta bir tapu tescil bildirimi. Üç yıl önce. Kuzguncuk Bostanı, ada 104, parsel 9. Malik: Hazine. “Kiralama talebi: Kuzguncuk Yapı A.Ş. Muhtarlık görüşü: olumlu. İmza: Cevdet Sarıkaya.”'],
      [N, 'Üç yıl önce. Bostan üç yıl önce satılmaya başlanmış. Ve bu zarf üç yıldır bu evde.'],
      [N, 'Mutfaktan bir ses. Baban yere düşüyor. Yavaşça. Elinde kâğıt. Annen bağırıyor.', 'baba_bilsin'],
      [N, 'Yatak odasından bir ses. Baban kalkmış, kapıda. Kâğıdı görüyor. Bir adım atıyor. Sonra duvara tutunuyor. Yavaşça yere kayıyor. Annen bağırıyor.', '!baba_bilsin']],
      gelecek: 'Tansiyon: bir acil servis, bir postacının vicdanı, kampanyanın son haftasında boş kalan bir sandalye ve annenin aldığı bir karar.' }
  }
};
