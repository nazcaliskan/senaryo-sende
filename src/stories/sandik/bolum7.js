import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 7: "Vapurda Miting"
// Mekânlar: iskele/safak, vapur_guverte (miting), vapur (alt salon), iskele/gece, bahce/gece (bostan).
// KARAKTERLER: deniz, tahsin, nuran, murat, semih, oguz.
// Okunan: itiraz_resmi / itiraz_basin, teklif_red / teklif_dusun, iskele_yardim, gece_yakin.
// Bu bölümün bayrakları:
//   konusma_baba / konusma_deniz         güvertede kim konuşacak
//   rusvet_red / rusvet_kayit / rusvet_al   Murat'ın baklava kutusu (kayit: delil ses)
//   ittifak_evet / ittifak_hayir         Deniz'in teklifi
// Ek (Aralık 2026): vapur büfecisi ve pul biber, Semih'in iskele direği, Paşa'nın turu (iki tarafın sucuğu), afiş çocuklarının kareli defter anketi.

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
      [N, 'Semih iskelenin direğine tırmanmış, telefonunu tutuyor. “Abi geniş açı lazım” diye bağırıyor. Bir iskele memuru aşağıdan bağırıyor: “İn oradan!” Semih iniyor. Ama geniş açıyı almış.'],
      [N, 'Vapur düdük çalıyor. Kalkıyor.']],
      next: 'g0b' },

    g0b: { set: 'iskele', mood: 'safak', on: ['tahsin', 'hayriye', 'semih'], tepki: [{ satir: 4, secenekler: [{ t: 'Paşa da seçmen!', y: 1, ifade: 'kahkaha', cevap: 'Paşa kayıtlı değil ama gönüllü.' }, { t: '(köpeğe yer aç)', y: 0 }, { t: 'Köpek vapura binmez!', y: -1, cevap: 'Bu köpek her yere biner.' }] }], lines: [
      [N, 'Baban vapura binmeden önce montunu çıkarıyor. Altında bir yelek. Lacivert, eskimiş, cebinde bir kuş amblemi. Postacı yeleği. Annen gece ütülemiş.'],
      [N, 'İskelede bir uğultu. Kalabalığın arasından bir kangal yürüyor. Paşa. Kimse tutmuyor. Paşa doğrudan babanın yanına geliyor. Oturuyor. Binmeye hazır.'],
      [N, 'Paşa’nın sahibi koşarak geliyor. Atletle. “Sabahtan beri kapıda bekliyordu” diyor. “Postacının sesini duydu herhalde.”'],
      [N, 'Kaptan köprüden bakıyor. Bir köpek, bir kedi, yüz seksen kişi, üç tepsi gözleme. Telsizine bir şey söylüyor. Sonra omuz silkiyor.'],
      ['hayriye', 'Köpek binerse ben de binerim. Bülbül köpeği sevmez ama vapuru da sevmez. İkisini birden sevmezse belki birini sever.'],
      [N, 'Paşa vapura biniyor. Herkesten önce. Güvertenin ortasına uzanıyor. Kimse oraya basmıyor. Bir sahne doğuyor. Paşa’nın etrafında.'],
      [N, 'Necati amca kalabalığın arasında. Elinde bir pankart. Kocaman harflerle: “YAZILAR BÜYÜSÜN.” Harfler o kadar büyük ki pankartta iki kelime ancak sığmış.', 'telefon_tamir']],
      next: 'g0c' },

    g0c: { set: 'vapur', on: ['nuran'], tepki: [{ satir: 3, secenekler: [{ t: 'Anne, sen bir efsanesin!', y: 1, ifade: 'kahkaha', cevap: 'Efsane değil, gözlemeci.' }, { t: '(tepsiyi taşı)', y: 0 }, { t: 'Adamın işi ama bu.', y: -1, ifade: 'kizgin', cevap: 'Gözleme herkesin işi.' }] }], lines: [
      [N, 'Vapurun alt salonu. Çay ocağı. Büfeci bir adam, beyaz önlüklü, bıyıklı. Tezgâhında tost, simit, kek. Annen üç tepsi gözlemeyle salona giriyor. Büfecinin bıyığı bir milim kalkıyor.'],
      [N, '“Hanımefendi” diyor büfeci. “Burada yiyecek satışı benim.” Annen gülümsüyor. “Satmıyorum” diyor. “Dağıtıyorum. Bedava.” Büfecinin bıyığı bir milim daha kalkıyor. Tostları bir kenara itiyor.'],
      [N, 'Yolcular gözlemeye dalıyor. Tostlara kimse bakmıyor. Büfeci tezgâhın arkasında kollarını kavuşturmuş. Annen bir gözlemeyi kâğıda sarıp ona uzatıyor. Büfeci bir süre bakıyor. Sonra alıyor. Bir ısırık.'],
      ['nuran', 'Peynirli. Maydanozlu. Bir de biraz pul biber. Tostuna koy, yarın satışın iki katı olur. Bunu kimseye söylemedim. Sana söylüyorum. Rakip değiliz.'],
      [N, 'Büfeci çiğnemeyi bırakıyor. Annene bakıyor. Sonra tostlarına. Sonra bir kalem çıkarıyor, peçeteye yazıyor: “Pul biber.” Peçeteyi göğüs cebine koyuyor. Bir tarif gibi değil. Bir hazine gibi.'],
      [N, 'Vapur iskeleden ayrılıyor. Büfeci çayları dağıtmaya başlıyor. Bedava. Tabelasında “Çay 15 TL” yazıyor. Kimse sormuyor. Annen tepsiyi kaldırıp güverteye çıkıyor. Arkasında bir çaycı, bir tepsi çay.']],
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
      next: 'g1d' },

    g1d: { set: 'vapur_guverte', on: ['tahsin', 'deniz', 'hayriye'], lines: [
      [N, 'Kalabalığın arkasından bir düdük. Uzun, tiz. Bir adam, sırtında bir tişört: “CEVDET YİNE CEVDET.” Bir düdük, bir sırıtma.'],
      [N, 'Adam düdüğü bir daha çalıyor. Babanın cümlesinin ortasında. Sonra bağırıyor: “Postacı amca! Mektup kim getirecek sen muhtar olursan?” Birkaç kişi gülüyor.', 'konusma_baba'],
      [N, 'Adam düdüğü bir daha çalıyor. Deniz’in cümlesinin ortasında. Sonra bağırıyor: “Kahveci kız! Bostana kaç liralık kahve satacaksın?” Birkaç kişi gülüyor.', 'konusma_deniz'],
      [N, 'Güverte bölünüyor. Yarısı adama bakıyor, yarısı sana. Paşa başını kaldırıyor. Hayriye Teyze bastonunu yokluyor.']],
      ipucu: 'Bir düdük bir mitingi bozabilir de kurtarabilir de. Ne yaptığını yüz seksen kişi ve bir canlı yayın görecek.',
      choices: [
        { t: 'Adama bir gözleme uzat. “Düdük boğaz kurutur. Ye.”', to: 'g1e', set: 'yuh_espri', guven: { oy: +1, anne: +1 } },
        { t: 'Hiçbir şey yapma. Konuşma sürsün.', to: 'g1e', set: 'yuh_sus', guven: { baba: +1 } }] },

    g1e: { set: 'vapur_guverte', on: ['tahsin', 'hayriye'], lines: [
      [N, 'Adam gözlemeye bakıyor. Düdüğü ağzından çıkarıyor. Gözlemeyi alıyor. Isırıyor. Peynir uzuyor. Bir daha düdük çalamıyor. Ağzı dolu. Alkış.', 'yuh_espri'],
      [N, 'Adam gözlemeyi bitiriyor. Tişörtüne bakıyor. Bir şey düşünüyor. Ceketinin fermuarını kapatıyor. Tişört görünmüyor artık. “Bir tane daha var mı?” diyor.', 'yuh_espri'],
      [N, 'Konuşma sürüyor. Adam bir daha düdük çalıyor. Hayriye Teyze kalkıyor. Bastonla adamın düdüğüne vuruyor. Hafifçe. Düdük denize düşüyor. Hayriye Teyze oturuyor.', 'yuh_sus'],
      ['hayriye', 'On sekiz yıldır o düdüğü dinliyorum. Her seçim. Bu vapurda düdük yok. Kaptanın düdüğü var, o yeter.', 'yuh_sus'],
      [N, 'Kaptan köprüden düdük çalıyor. Bir kere. Kısa. Destek mi, uyarı mı belli değil. Güverte gülüyor. Paşa havlıyor. Bir kere.']],
      next: 'g1f' },

    g1f: { set: 'vapur_guverte', on: ['deniz'], tepki: [{ satir: 3, secenekler: [{ t: 'Martı da muhalefet!', y: 1, ifade: 'kahkaha', cevap: 'Martı Cevdet’çi. Kesin.' }, { t: '(simidini böl)', y: 0 }, { t: 'Dikkat etseydin.', y: -1, ifade: 'kizgin', cevap: 'Bir simitten ders mi çıkaracağız?' }] }], lines: [
      [N, 'Arka güverte. Rüzgâr daha sakin. Deniz korkuluğa yaslanmış. Bir simit, bir çay. Konuşmadan beri ilk nefesi.'],
      [N, 'Yanına geçiyorsun. Boğaz akıyor. Bir yalı, bir yalı daha, bir balıkçı teknesi. Deniz simidini sana uzatıyor. Yarısını.'],
      [N, 'Bir martı iniyor. Hiç tereddüt etmeden. Deniz’in elindeki yarım simidi kapıyor. Deniz bağırıyor. Martı bir bankın üstüne konuyor. Simidi yiyor. Deniz’e bakarak.'],
      ['deniz', 'Gördün mü? Bu mahallede herkes bir şey kapıyor. Martı simit, müteahhit bostan, ev sahibi kira.'],
      [N, 'Kendi yarım simidini uzatıyorsun. Deniz bakıyor. Alıyor. Bu sefer sıkıca tutuyor. İki eliyle.'],
      [N, 'Deniz bir şey söyleyecek gibi. Rüzgâr saçını yüzüne atıyor. Saçını çekiyor. Söylemiyor. Bir yalının önünden geçiyorsunuz. Yalının iskelesinde bir köpek havlıyor. Paşa güverteden cevap veriyor.']],
      next: 'g1g' },

    g1g: { set: 'vapur_guverte', on: ['tahsin', 'semih'], lines: [
      [N, 'Köprüden bir kapı açılıyor. Kaptan. Beyaz gömlek, apolet, gri sakal. Babana el ediyor. “Tahsin efendi! Bir dakika gelir misiniz?”'],
      [N, 'Baban köprüye çıkıyor. Sen arkasından. Dümen, telsiz, bir radar ekranı. Camdan bütün Boğaz. Kaptan babanın elini sıkıyor.'],
      [N, 'Kaptan “Babamın mektuplarını siz getirirdiniz” diyor. “Paşabahçe’de. Ben çocuktum. Bir kere bisikletinizden düştünüz, mektubu yine de getirdiniz. Dizinizden kan akıyordu.”'],
      [N, 'Baban dizine bakıyor. Pantolonun altında bir iz var. Unutmuş. Kaptan unutmamış.'],
      [N, 'Kaptan düdüğün ipini gösteriyor. “Çekin” diyor. “Bir kere. Uzun.” Baban ipi tutuyor. Eli titriyor. Çekiyor. Vapur bütün Boğaz’a bağırıyor.'],
      [N, 'Karşı yakadan bir vapur cevap veriyor. Sonra bir başkası. Boğaz düdükleşiyor. Semih kapıda, telefonu havada, ağzı açık. “Bu” diyor, “bu tarih.”']],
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
      next: 'g2c' },

    g2c: { set: 'vapur', on: [], lines: [
      [N, 'Salon boş. Murat Bey’in oturduğu koltuk hâlâ sıcak. Bir baklava kırıntısı. Bir de bir turuncu kravat iğnesi. Düşürmüş.'],
      [N, 'Lavaboya giriyorsun. Kapıyı kilitliyorsun. Telefonu çıkarıyorsun. Kaydı dinliyorsun. Murat Bey’in sesi, motorun uğultusu, bir martı. “Cevdet kaşeyi basacak.” Elin titriyor.', 'rusvet_kayit'],
      [N, 'Kaydı üç ayrı yere kaydediyorsun. Buluta. Bilgisayara. Bir de annene gönderiyorsun. Annen sesli mesajları hiç açmaz. En güvenli yer.', 'rusvet_kayit'],
      [N, 'Kutu kucağında. Ağır. Baklava kokusu. Kutunun dibinde zarfın kenarı. Açmıyorsun. Bir koltuğun altına itiyorsun. Sonra geri çekiyorsun. Sonra yine itiyorsun.', 'rusvet_al'],
      [N, 'Yukarıdan babanın sesi. Rüzgâra karşı. Kutuyu montunun altına saklıyorsun. Kutu montundan büyük. Bir köşesi görünüyor.', 'rusvet_al'],
      [N, 'Salonun penceresinden Murat Bey’i görüyorsun. Güvertenin arka tarafında. Telefonla konuşuyor. Gülmüyor artık. Kaşları çatık. Kutusu boş eline bakıyor.', 'rusvet_red'],
      [N, 'Çaycı yanına geliyor. Bir bardak çay. Senin için. “O adam üç kere çay aldı” diyor. “Bir kere bile teşekkür etmedi. Baklavasını da bana vermedi.”'],
      [N, 'Kravat iğnesini alıyorsun. Cebine. Kehribar tanesinin yanına. Ceplerin bir müzeye dönüyor.']],
      next: 'g2x' },

    g2x: { set: 'iskele', on: ['semih'], lines: [
      [N, 'Kuzguncuk iskelesi. Vapur yanaşıyor. Murat Bey önden iniyor. Siyah araba. Selçuk kapıyı açıyor.'],
      [N, 'Semih yanında. Telefonu kaldırmış. Çekiyor. “Selçuk müteahhidin şoförü mü oldu?” diyor. “Bakkal yeğeni, şoför. Kariyer.”'],
      [N, 'Araba gidiyor. İskelede yüz kişi iniyor. Hepsi gözlemeyle, hepsi gülerek. Bir miting vapurdan iniyor, bir mahalleye dağılıyor.'],
      [N, 'Hayriye Teyze bastonuyla en son iniyor. Bülbül kucağında, deniz tutmuş. “Bir daha vapura binmem” diyor. Sonra: “Gelecek hafta yine var mı?”'],
      [N, 'Annen boş tepsileri topluyor. Üç tepsi, yüz yirmi gözleme. Bir Japon turistin bıraktığı bir kartpostal tepsinin üstünde. Japonca. Altına İngilizce: “Thank you, mother of the candidate.”'],
      ['semih', 'Deniz abla iskelenin ucunda. Seni bekliyor galiba. Ya da martıları.']],
      next: 'g2v' },

    g2v: { set: 'sokak', on: ['semih'], tepki: [{ satir: 2, secenekler: [{ t: 'Paşa da seçmen!', y: 1, ifade: 'kahkaha', cevap: 'Kırk ikinci hayalet!' }, { t: '(Paşa’yı sev)', y: 0 }, { t: 'Köpek oy vermez.', y: -1, ifade: 'saskin', cevap: 'Ama oy toplar abi.' }] }], lines: [
      [N, 'İskeleden eve yürüyüş. Paşa önde. Kangal, iri, vakur. Vapurdan inince eve gitmemiş. Sizin peşinize takılmış. Her köşede durup bekliyor. Bir koruma gibi.'],
      [N, 'Bir kapı açılıyor. Bir teyze Paşa’yı görüyor. “Paşa, sen de mi Tahsinci oldun?” Paşa kuyruğunu bir kere sallıyor. Teyze kapıyı kapatıyor. Sonra yeniden açıyor. “Ben de” diyor. Kapatıyor.'],
      ['semih', 'Abi bu köpek yürüdüğü her sokakta oy topluyor. Ben bunu çekiyorum. Bir dakikalık video. Adı “Paşa’nın Turu.” Siyaset bilimine katkı.'],
      [N, 'Paşa bakkalın önünde duruyor. Cevdet’in kapısında. Oturuyor. Kımıldamıyor. İçeriden Cevdet’in sesi geliyor: “Paşa! Yine mi sen? Al, sucuk.” Bir parça sucuk kapıdan uzanıyor. Paşa alıyor. Sonra kalkıp yine sizin peşinize takılıyor.'],
      [N, 'Semih kamerayı indiriyor. “Abi” diyor, “bu köpek iki tarafla da çalışıyor.” “Köpek bu” diyorsun. “Sucuk verenle.” Semih ciddi ciddi not alıyor.']],
      next: 'g2y' },

    g2y: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], tepki: [{ satir: 3, secenekler: [{ t: 'Baba, efsaneydin!', y: 1, ifade: 'kahkaha', cevap: 'Efsane değil. Ses kısıldı ama.' }, { t: '(gözleme uzat)', y: 0 }, { t: 'Biraz abarttın baba.', y: -1, cevap: 'Rüzgâr abarttı.' }] }], lines: [
      [N, 'Akşamüstü. Balkon. Baban sandalyede. Sesi kısılmış. Bir bardak ballı süt. Annen zorla içiriyor. Baban fısıldayarak itiraz ediyor.'],
      [N, 'Baban Semih’in videosunu izliyor. Kendisini. Rüzgâra karşı. Yeleğiyle. Paşa’yla. Bıyığı uçuyor. Gözleri yaşarıyor. Rüzgârdan mı, değil mi?'],
      [N, 'Annen ayran bardaklarını topluyor. Bir yandan videoya bakıyor. Bir yandan babana. Kırk iki yıldır bu adamı izliyor. Bugün başka biri gibi izliyor.'],
      ['tahsin', 'Kırk yıl o vapura bindim. Hep alt salonda oturdum. Bugün güverteye çıktım. Boğaz bu kadar büyük müymüş?'],
      [N, 'Annen kapının yanında duruyor. Montuna bakıyor. Montunun altından bir kutu köşesi. Baklava kutusu. Annen bir şey demiyor. Ama bakışı kutuda kalıyor.', 'rusvet_al'],
      [N, 'Annen telefonuna bakıyor. Bir sesli mesaj. Senden. Açmıyor. Hiç açmaz. Telefonu önlüğünün cebine koyuyor. “Sonra” diyor. Sonra hiç gelmez.', 'rusvet_kayit'],
      ['nuran', 'Deniz iskelede. Seni soruyor. Git. Ama yemeğe gel. Bu evde yemeğe gelmeyen küser.'],
      [N, 'Balkonun altından bir ses. Komşu çocuğu. “Tahsin Amca! Vapurdaki sen miydin?” Baban kısık sesiyle “Bendim” diyor. Çocuk bağırıyor: “Annem sana oy verecek! Babam vermeyecek! Ama annem kazanır, hep kazanır!”'],
      [N, 'Baban gülüyor. Sesi çıkmıyor, sadece omuzları sallanıyor. Annen ayranın son yudumunu ona uzatıyor. “İç” diyor. “Yarın da konuşacaksın. Sesini benden ödünç alamazsın.”']],
      next: 'g2w' },

    g2w: { set: 'iskele', on: [], lines: [
      [N, 'İskele. Akşam. Deniz’e yürürken bir araba görüyorsun. Siyah. Motoru kapalı. Selçuk kaputu siliyor. Bir bezle. Aynı yeri tekrar tekrar.'],
      [N, 'Selçuk seni görüyor. Bezi bırakmıyor. Ama siliyor da değil artık. Bekliyor.'],
      [N, 'Selçuk “Şoförlük” diyor. Sesi düz. “Murat Bey’in arabası. Amcamın ona borcu var. Bakkalın kasası. Ben arabasını sürünce borç azalıyor. Günde iki yüz.”'],
      [N, 'Selçuk kaputa bakıyor. Kendi yansımasına. “Arabada telefonla konuşuyor hep” diyor. “Bugün ‘Postacının çocuğu ne dedi’ diye sordu birine. Sonra güldü.”'],
      [N, 'Selçuk bezi katlıyor. Cebine koyuyor. “Ben bir şey demedim” diyor. “Araba konuşuyor. Ben sadece sürüyorum.” Arabaya biniyor. Motor çalışmıyor. Oturuyor sadece.']],
      next: 'g3' },

    g3: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Akşam. İskele boş. Vapur gitmiş. Deniz bir bankta, megafonu kucağında. Yorgun, mutlu. Ayakkabılarını çıkarmış.'],
      ['deniz', 'Bir teklifim var. Ciddi. Cevdet’i tek başımıza yenemeyiz. Oylar bölünür. Kırk hayalet de onun.'],
      ['deniz', 'Ben çekilirim. Babanı desteklerim. Takipçilerim, gençler, kafeciler. Hepsi babana. Ama bir şartım var: baban kazanırsa bostan bir kooperatif olur. Mahallenin. Ben de yönetim kurulunda olurum. Babanın yanında.'],
      [N, 'Deniz sana bakıyor. Ay ışığı yüzünde. Bir aday, bir rakip, bir müttefik. Bir de başka bir şey belki.'],
      [N, 'Deniz telefonunu gösteriyor. Bir tablo. Kendi anketi. Takipçilerine sormuş. Yüzde otuz Deniz, yüzde otuz bir Tahsin. Gerisi kırk bir hayalet ve Cevdet.'],
      ['deniz', 'Bak. Ayrı ayrı ikimiz de ikinciyiz. Beraber birinciyiz. Matematik bu. Duygusal değil. Biraz duygusal.'],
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
      next: 'g3d' },

    g3d: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Merdivenli sokak. Bir basamakta üç çocuk. Afiş ekibi. Müdür çocuk telefonuna bakıyor, yüzü mavi ışıkta. “Vapur videosu” diyor. “Yüz bin izlenme. Ama yorumların yarısı yunus hakkında.”'],
      [N, 'İkinci çocuk bir defter açıyor. Kareli, okul defteri. “Anket yaptık” diyor. “Bütün sokak. Kapı kapı. Bir sınıf ödevi gibi.” Defterde çetele. Tahsin, Cevdet, Deniz. Çeteleler birbirine yakın. Çok yakın.'],
      [N, 'Müdür çocuk defterin bir sütununu gösteriyor. Başlığı: “Deniz + Tahsin.” Altında çetele yok. Boş. “Bunu sormadık” diyor. “Böyle bir şey var mı?” Sana bakıyor. Üç çocuk sana bakıyor.', 'ittifak_evet'],
      [N, 'Müdür çocuk defteri kapatıyor. “Abi, Deniz abla iskelede ağlıyor muydu?” diyor. “Hayır” diyorsun. “Rüzgâr” diyor çocuk. “Rüzgâr herkesi ağlatır. Öğretmenimiz öyle diyor.”', 'ittifak_hayir'],
      [N, 'Üçüncü çocuk, en küçüğü, cebinden bir şey çıkarıyor. Bir kehribar tane değil. Bir şeker. Naneli. Sana uzatıyor. “Seçimden önce boğaz açılsın diye” diyor. “Babana ver. Sesi kısılmış. Videoda duydum.”']],
      next: 'g3c' },

    g3c: { set: 'sokak', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Bostana yürürken bakkalın önünden geçiyorsun. Kepenk kapalı. Ama kepengin önünde bir tabure. Taburede Cevdet. Tek başına. Bir sigara. Hiç içmezdi.'],
      [N, 'Cevdet seni görüyor. Sigarayı söndürmüyor. Sadece bakıyor. Tespih kucağında. Eksik tanesiyle.'],
      ['cevdet', 'Vapur güzel miydi? Ben hiç vapurla miting yapmadım. On sekiz yıl. Bu aklıma gelmedi.'],
      [N, 'Bir an susuyor. Sonra kendine konuşur gibi devam ediyor. “Annem vapuru severdi. Sivas’tan her gelişinde bir kere Boğaz turu. Simit atardı martıya. Tahsin gibi.”'],
      [N, 'Cevdet kalkıyor. Tabureyi içeri alıyor. Kepengin küçük kapısından girerken dönüyor. “İyi geceler kampanya müdürü” diyor. Kapı kapanıyor. İçeride bir telefon çalıyor. Cevdet açmıyor. Telefon susmuyor.']],
      next: 'g4' },

    g4: { set: 'bahce', mood: 'gece', on: ['oguz'], son: true, lines: [
      [N, 'Bostan. Oğuz incirin dibinde. Bir tahta, çiviler, bir çekiç. Bir tabela yapıyor. Elle yazılmış: “Kuzguncuk Bostanı · 1904 · Halkındır.”'],
      ['oguz', 'Yorgo’nun torununa sordum. Kuruluş yılını. 1904. Bunu tel örgüye asacağım. Biri sökene kadar.'],
      [N, 'Oğuz bir çivi daha çakıyor. Sonra sana bakmadan konuşuyor.'],
      ['oguz', 'Vapurdaki videoyu gördüm. Deniz’le. İkiniz iskeledeydiniz sonra. Semih yayını kapatmayı unutmuş.'],
      [N, 'Çekiç havada. Oğuz sana bakıyor. Bir şey soracak. Sormuyor. Tabelayı kaldırıyor. Tel örgüye asıyor. İki çivi.'],
      ['oguz', 'Bostan kimin olursa olsun. Ben burada olacağım. Bunu bil.'],
      [N, 'Oğuz çekici yere bırakıyor. İncirin dibine oturuyor. Yanında bir yer bırakıyor. Geçen geceki yer. Bir an duruyorsun. Sonra oturuyorsun. Bir dakika. Sonra kalkıyorsun.', 'gece_yakin'],
      [N, 'Oğuz çuvalı gösteriyor. Geçen gece söktüğünüz kazıklar. Hepsi bir tabelanın ayakları olmuş. “Kazık kazığa” diyor. Gülüyor. Yorgun.', 'gece_dost'],
      [N, 'Eve dönüyorsun. Mutfakta ışık yanık. Baban masada. Zarf açık. Önünde bir kâğıt. Yüzü bembeyaz.', 'baba_bilsin'],
      [N, 'Eve dönüyorsun. Mutfakta ışık yanık. Annen masada. Zarf açık. Annen açmış. Baban uyuyor. Annen kâğıda bakıyor. Yüzü bembeyaz.', '!baba_bilsin'],
      [N, 'Kâğıtta bir tapu tescil bildirimi. Üç yıl önce. Kuzguncuk Bostanı, ada 104, parsel 9. Malik: Hazine. “Kiralama talebi: Kuzguncuk Yapı A.Ş. Muhtarlık görüşü: olumlu. İmza: Cevdet Sarıkaya.”'],
      [N, 'Üç yıl önce. Bostan üç yıl önce satılmaya başlanmış. Ve bu zarf üç yıldır bu evde.'],
      [N, 'Mutfaktan bir ses. Baban yere düşüyor. Yavaşça. Elinde kâğıt. Annen bağırıyor.', 'baba_bilsin'],
      [N, 'Yatak odasından bir ses. Baban kalkmış, kapıda. Kâğıdı görüyor. Bir adım atıyor. Sonra duvara tutunuyor. Yavaşça yere kayıyor. Annen bağırıyor.', '!baba_bilsin']],
      gelecek: 'Tansiyon: bir acil servis, bir postacının vicdanı, kampanyanın son haftasında boş kalan bir sandalye ve annenin aldığı bir karar.' }
  }
};
