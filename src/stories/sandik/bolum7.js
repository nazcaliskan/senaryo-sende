import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 7: "Vapurda Miting"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Deniz'in kiraladığı vapur, büfeciyle annenin pul biberi, güvertede miting, düdüklü adam, kaptan köşkü, alt salonda Murat'ın baklavası, iskelede ittifak teklifi, bostanda tabela.
// Büyük kararlar: k7_rusvet_red / k7_rusvet_kayit / k7_rusvet_al (g2), k7_ittifak_evet / k7_ittifak_hayir (g3).
// Sonraki bölümlerin okuduğu küçük bayraklar: hukuk (k7_rusvet_kayit), g7_kart41, murat_anlat / murat_sakla, cevdet_otur.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 's7_vapur', ad: 'Boğaz’da miting', alt: 'Vapur bir saat sürecek. O bir saatte babanın sesi bütün Boğaz’a ulaşsın, kimse de sizi satın almasın.',
      adimlar: [{ id: 'bufe', ad: 'Büfeciyle annenin arasını bul' }, { id: 'yorum', ad: 'Canlı yayındaki yorumları yatıştır' }, { id: 'kaptan', ad: 'Kaptanın davetine git' }, { id: 'iz', ad: 'Murat’ın bıraktığı izi bul' }], gerek: 2,
      odul: { guven: { oy: +1 }, not: 'Vapur videosu bir gecede iki yüz bin kez izlendi. En çok izlenen an babanın kaptan köşkünden çaldığı düdük.' } }],
  onceki: [
    ['Kırk bir hayaleti seçim kuruluna resmi itirazla götürdün. Ayşen Hanım mührü bastı.', 'k6_itiraz_resmi'],
    ['Kırk bir hayaleti internete verdin. Herkes biliyor ama listede hepsi duruyor.', 'k6_itiraz_basin'],
    ['Cevdet’in ihtiyar heyeti teklifini geri çevirdin.', 'k6_teklif_red'],
    ['Cevdet’e “Düşünürüz” dedin; kapıyı aralık bıraktın.', 'k6_teklif_dusun'],
    ['Baban Tapu zarfının hikâyesini anlattı: otuz sekiz yılın tek teslim etmediği zarf.', 'k5_baba_bilsin'],
    ['Tapu Müdürlüğü zarfı gömleğinin iç cebinde.', 'zarf_sende'],
    ['Tapu Müdürlüğü zarfı babanın teslim defterinin arasında.', 'zarf_babada']],
  nodes: {
    g7soguk: { set: 'vapur', soguk: true, lines: [
      [N, 'Bir şehir hatları vapurunun alt salonunda plastik bir koltuğun üstünde yeşil kurdeleli bir baklava kutusu duruyor.'],
      [N, 'Kutunun altından beyaz bir zarfın köşesi görünüyor. Kimse ona dokunmuyor.'],
      [N, 'Yukarıda güvertede bir megafonun sesini rüzgâr alıp götürüyor. Aşağıda biri gülümseyerek senin koltuğuna oturmuş.'],
      [N, 'O koltuğa gelmeden önce annenin vapurun büfecisiyle savaşmaması gerekiyor.']],
      next: 'g0' },

    g0: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 7 · Vapurda Miting', on: ['deniz', 'tahsin', 'nuran'], lines: [
      [N, 'Cumartesi sabahı Kuzguncuk iskelesine bir şehir hatları vapuru yanaşıyor. Kapısına bir pankart asılmış: “Kuzguncuk Konuşuyor.”'],
      [N, 'Deniz iskelede elinde bir megafonla bekliyor. Vapuru kendi parasıyla kiralamış; üç adayın üçünü de çağırmış.'],
      ['deniz', 'Cevdet Bey gelmiyor. “Deniz kimseyi taşımaz” dedi. Ben de “Vapur taşır” dedim.'],
      ['deniz', 'Canlı yayında seni bir kere yendim, bir kere de sen beni. Bugün berabere kalalım mı?', 'k2_canli_baba'],
      ['deniz', 'Sponsor parasını dün iade ettim. Vapuru kafenin eşyalarını satarak kiraladım. Kimseye söyleme.', 'deniz_sponsor_al'],
      ['tahsin', 'Kızım, vapuru kiralamışsın. Ben otuz sekiz yıl bu vapura bilet aldım.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haha, iyiydi.', y: 1, ifade: 'kahkaha', cevap: 'Biliyorum. Ben de güldüm.' }, { t: 'Gelmesin.', y: 0 }] }],
      next: 'g0b' },

    g0b: { set: 'iskele', mood: 'safak', on: ['tahsin', 'hayriye', 'semih'], lines: [
      [N, 'Baban vapura binmeden önce montunu çıkarıyor. Altında lacivert, eskimiş, cebinde kuş amblemi olan postacı yeleği var; annen gece ütülemiş.'],
      [N, 'Hayriye Teyze hasır bir sepetle geliyor. Sepetin kapağı kıpırdıyor, içinden bir kuyruk sarkıyor.'],
      ['hayriye', 'Bülbül de geliyor. Bu kedi kırk bir hayaleti buldu, mitinge de gelir.'],
      [N, 'Arkasından Rüştü Bey ve Paşa beliriyor. Paşa vapurun rampasının önünde oturuyor ve kımıldamıyor.'],
      ['semih', 'Köpek binerse yayın patlar. Binmezse de rampayı kapatıyor zaten.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kedi de mi?', y: 0, cevap: 'Kedi de. Seçmen değil ama tanık.' }, { t: 'Hoş geldin Bülbül.', y: 1 }] }],
      ipucu: 'Vapura kimin bindiği, mitingi kimin hatırlayacağını belirler.',
      choices: [
        { t: '“Paşa da binsin. Kangalsız miting olmaz.”', to: 'g0p', set: 'pasa_bin', guven: { oy: +1 } },
        { t: '“Rüştü Bey, Paşa iskelede beklesin. Kalabalık olacak.”', to: 'g0p', set: 'pasa_yok', guven: { anne: +1 } }] },

    g0p: { set: 'vapur', on: ['nuran'], lines: [
      [N, 'Paşa rampadan ağır ağır çıkıp güvertenin ortasına yatıyor. Kimse ona yer göstermiyor; yer kendiliğinden açılıyor.', 'pasa_bin'],
      [N, 'Paşa rampanın başında oturup vapurun gidişini izliyor. Rüştü Bey yanına çömelip “Sen de aday ol” diyor.', 'pasa_yok']],
      next: 'g0x' },

    g0x: { set: 'vapur', on: ['aysen'], lines: [
      [N, 'Alt salonun en arka sırasında biri yüzünü bir gazetenin arkasına saklamış. Gazetenin üstünden tanıdık bir gözlük görünüyor: Ayşen Hanım.'],
      [N, 'Seni görünce gazeteyi biraz daha kaldırıyor. Kucağında termos, ayağında yürüyüş ayakkabısı; Bebek’te inecekmiş.'],
      ['aysen', 'Ben burada değilim. Seçim kurulu başkanı mitinge gelmez. Ben Bebek’e teyzeme gidiyorum.'],
      [N, 'Semih telefonunu çoktan kaldırmış, salonu çekiyor.']],
      ipucu: 'Ayşen Hanım tarafsız kalmak zorunda. Onu ne kadar görünür kılacağın sana bağlı.',
      choices: [
        { t: 'Yüksek sesle selam ver: “Ayşen Hanım! Hoş geldiniz!”', to: 'g0c', set: 'aysen_selam' },
        { t: 'Semih’in kamerasının önüne geç, onu kadrajdan çıkar.', to: 'g0c', set: 'aysen_gorme' },
        { t: 'Büfeden bir çay al, sessizce önüne bırak.', to: 'g0c', set: 'aysen_cay', guven: { anne: +1 } }] },

    g0c: { set: 'vapur', on: ['nuran'], lines: [
      [N, 'Alt salonda annen üç tepsi gözlemeyle büfenin önünden geçiyor. Büfeci beyaz önlüklü, bıyıklı bir adam; tostlarıyla, simitleriyle, keklerinin başında bekliyor.'],
      [N, 'Annenin tepsilerine bakıp kollarını kavuşturuyor. “Hanımefendi, burada yiyecek ben satarım” diyor.'],
      ['nuran', 'Ben satmıyorum ki evladım. Veriyorum.'],
      [N, 'Büfecinin bıyığı titriyor. Kuyruk iki tarafa bölünüyor: tost bir yanda, gözleme öbür yanda.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne, yavaş.', y: 0, cevap: 'Yavaşım. Gözleme sıcak ama.' }, { t: 'Haha!', y: 1 }] }],
      ipucu: 'Vapurun büfecisi kırk yıldır bu salonda. Annen de kırk yıldır bu mahallede.',
      choices: [
        { t: 'Büfeciye: “Gözleme bizden, çay sizden. Ortak olalım.”', to: 'g0d', set: 'bufe_ortak', guven: { oy: +1 }, adim: 's7_vapur.bufe' },
        { t: 'Annenin yanında dur, bir şey deme. Annen halleder.', to: 'g0d', set: 'bufe_anne', guven: { anne: +1 }, adim: 's7_vapur.bufe' }] },

    g0d: { set: 'vapur', on: ['nuran'], lines: [
      [N, 'Büfeci bir an düşünüyor, sonra çay ocağını açıyor. “Gözlemeye çay şart” diyor. Vapurun bütün çayları bir anda bitiyor.', 'bufe_ortak'],
      [N, 'Annen bir gözleme kesip büfeciye uzatıyor. Adam ısırıyor, gözlerini kapatıyor. “Pul biber” diyor. “Hangi pul biber?”', 'bufe_anne'],
      [N, 'Annen pul biber tarifini bir peçeteye yazıp veriyor. Büfeci peçeteyi katlayıp önlüğünün cebine koyuyor; kırk yıllık bir sırrı alır gibi.'],
      [N, 'Afiş ekibinin üç çocuğu salonun köşesinde kâğıttan şapkalar katlıyor. Her şapkada aynı yazı: “Kapını Bilen Muhtar.”']],
      next: 'g0e' },

    g0e: { set: 'vapur', on: ['semih'], lines: [
      [N, 'Kısa boylu çocuk bir şapkayı sana uzatıyor. “Kampanya müdürü takacak” diyor. “Kural.”'],
      ['semih', 'Takarsan yayın patlar. Takmazsan çocuklar küser, ikisi de patlar.'],
      [N, 'Şapkanın içine biri kurşun kalemle “gözleme” yazmış. Ödeme hatırlatması.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Patlasın.', y: 1, cevap: 'Tamam, sen dedin.' }, { t: 'Semih!', y: 0 }] }],
      ipucu: 'Kâğıt bir şapka bir kampanyanın yüzü olabilir.',
      choices: [
        { t: 'Şapkayı tak. Çocuklara selam ver.', to: 'g0f', set: 'sapka_tak', guven: { oy: +1 } },
        { t: 'Şapkayı babanın başına koy.', to: 'g0f', set: 'sapka_baba', guven: { baba: +1 } }] },

    g0f: { set: 'vapur', on: ['semih'], lines: [
      [N, 'Şapkayı takıyorsun. Çocuklar alkışlıyor; biri telefonunla bir fotoğraf çekip “Profil yap” diyor.', 'sapka_tak'],
      [N, 'Baban şapkayı ciddi ciddi düzeltiyor. Kâğıt şapka 1994’ün kravatıyla tuhaf bir biçimde uyuşuyor.', 'sapka_baba'],
      [N, 'Telefonun titriyor. Semih yukarıdan yazıyor: “Canlı yayına troller geldi.”']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'vapur', on: ['nuran'], lines: [
      [N, 'Semih güvertede yayını açmış. Yorumlar akıyor; bir kısmı aynı cümleyi aynı saniyede yazıyor.']],
      ipucu: 'Aynı saniyede aynı cümleyi yazanlar insan değildir. İnsanlara cevap ver.',
      oyun: { tur: 'sohbet', kim: 'semih', soru: 'Semih canlı yayındaki yorumları soruyor.', akis: [
        ['semih', 'bak. "cevdet yine cevdet" yazan otuz hesap. hepsi bugün açılmış'],
        ['semih', 'bir de gerçek biri soruyor: "kiralar ne olacak, ben kuzguncuk’tan taşınmak üzereyim"'],
        { secenek: [
          { t: 'Gerçek olana cevap ver. Trolleri boş ver.', y: 1, cevap: [['semih', 'tamam. "deniz abla birazdan kirayı konuşacak" yazdım'], ['semih', 'troller sustu bile, kimse onlara bakmıyor']] },
          { t: 'Trolleri tek tek engelle.', y: 0, cevap: [['semih', 'otuz tane… tamam. yirmi dokuz. biri cevdet abinin yeğeninin hesabı']] },
          { t: 'Sen de yaz: “TAHSİN YİNE TAHSİN.”', y: -1, cevap: [['semih', 'bu çok cringe'], ['semih', 'yazdım ama']] }] },
        ['semih', 'bir yorum daha: "postacı amca benim dedemin mektubunu getirmişti. 1998, beylerbeyi"'],
        { secenek: [
          { t: 'Babama göster. Okusun.', y: 1, cevap: [['semih', 'gösterdim. amca gözlüğünü taktı. "Çamlıca sokağı" dedi. adres bile doğru']] },
          { t: 'Kaydet, sonra videoya koyarız.', y: 0, cevap: [['semih', 'kaydettim']] }] }],
        sonucMetni: { iyi: 'Troller sustu. Yorumlarda insanlar babanın getirdiği mektupları yazıyor.', orta: 'Yayın sakinleşti ama troller hâlâ orada.', kotu: 'Yorumlar birbirine girdi. Semih yayını beş dakika kapatıyor.' } },
      choices: [
        { t: 'Canlı yayını yatıştırdın.', to: 'g1', sonuc: 'iyi', adim: 's7_vapur.yorum', set: 'g7_yorum_iyi', guven: { oy: +1 } },
        { t: 'Yorumlar kendi hâlinde aktı.', to: 'g1', set: 'g7_yorum_karisik' }] },

    g1: { set: 'vapur_guverte', on: ['deniz', 'tahsin'], soru: 'Megafonu kime vereceksin?', lines: [
      [N, 'Güvertede rüzgâr var, martılar vapurun peşinde. Kalabalık bankların üstüne, korkulukların dibine sıkışmış.'],
      [N, 'Deniz megafonu kaldırıyor, rüzgâr sesini alıp götürüyor. Gülerek megafonu indiriyor ve sana uzatıyor.'],
      ['deniz', 'Önce kim konuşsun? Sen karar ver. Ev sahibi benim ama sahne senin.'],
      [N, 'Baban yeleğinin cebindeki kâğıda dokunuyor. Deniz’in elinde de bir not kâğıdı var; köşesine “kira” yazmış.']],
      ipucu: 'İlk konuşan kalabalığı ısıtır. İkinci konuşan hatırlanır.',
      choices: [
        { t: 'Megafonu babana ver: “Balkondaki gibi baba.”', to: 'g1a', set: 'konusma_baba', guven: { baba: +1 } },
        { t: '“Deniz başlasın. Bu onun vapuru.”', to: 'g1a', set: 'konusma_deniz', guven: { deniz: +1 } }] },

    g1a: { set: 'vapur_guverte', on: ['tahsin', 'deniz'], lines: [
      [N, 'Baban megafonu kepçe gibi tutuyor ve bir an kendi sesinden ürküyor. Sonra konuşmaya başlıyor.', 'konusma_baba'],
      [N, 'Deniz kirayı anlatıyor: kafelerin, influencer’ların mahalleyi nasıl pahalılaştırdığını, rakamlarıyla. Kalabalık sessizce dinliyor.', 'konusma_deniz'],
      [N, 'Deniz megafonu babana uzatıyor. Baban megafonu kepçe gibi tutuyor.', 'konusma_deniz'],
      ['tahsin', 'Kırk bir kişi bakkalın üstüne kayıtlı. Kurul inceliyor. Ölüler bu sefer oy vermeyecek.', 'k6_itiraz_resmi'],
      ['tahsin', 'Kırk bir hayaleti haberlerde gördünüz. Ama hâlâ listedeler. Sandıkta gözünüzü açın.', 'k6_itiraz_basin']],
      next: 'g1b' },

    g1b: { set: 'vapur_guverte', on: ['tahsin', 'deniz'], lines: [
      ['tahsin', 'Otuz sekiz yıl kapınızı çaldım. Bostanın kapısını da ben çalacağım. Kilidi kimde, onu da bulacağım.'],
      [N, 'Rumeli Hisarı’nın önünden geçerken alkış başlıyor. Semih’in yayınında yirmi bin kişi var.'],
      ['deniz', 'Bir şey ekleyeyim. Bu mahallede kira son beş yılda üç katına çıktı. Ben de bunun sebeplerinden biriyim. Özür dilerim.'],
      [N, 'Güverte bir an susuyor. Sonra arka sıralardan biri “Helal olsun” diye bağırıyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Bravo baba!', y: 1, cevap: 'Daha bitmedi!' }, { t: '(alkışla)', y: 1 }] }],
      next: 'g1d' },

    g1d: { set: 'vapur_guverte', on: ['tahsin', 'deniz', 'hayriye'], sure: 8, lines: [
      [N, 'Kalabalığın arkasından uzun, tiz bir düdük sesi geliyor. Üstünde “CEVDET YİNE CEVDET” yazan bir tişört giymiş adam düdüğü öttürüp sırıtıyor.'],
      [N, 'Güverte ikiye bölünüyor. Bir yarısı adama dönüyor, öbür yarısı babana.'],
      ['hayriye', 'Utanmaz! Vapurda düdük çalınmaz, kaptan çalar onu!'],
      [N, 'Annenin son tepsisinde bir gözleme kalmış.']],
      ipucu: 'Düdük çalanı susturmanın birden çok yolu var.',
      choices: [
        { t: 'Adama gözleme uzat: “Düdük boğaz kurutur. Ye.”', to: 'g1e', set: 'yuh_espri', guven: { oy: +1, anne: +1 } },
        { t: 'Bir şey yapma. Konuşma sürsün.', to: 'g1e', set: 'yuh_sus', guven: { baba: +1 }, varsayilan: true }] },

    g1e: { set: 'vapur_guverte', on: ['tahsin', 'hayriye'], lines: [
      [N, 'Adam gözlemeye bakıyor, sonra sana. Düdüğü cebine koyup gözlemeyi alıyor. Kalabalık gülüyor, adam da gülüyor.', 'yuh_espri'],
      [N, 'Baban konuşmaya devam ediyor. Düdük bir kez daha ötüyor, sonra adam yorulup susuyor.', 'yuh_sus'],
      [N, 'Kaptan köprüden kısa bir düdük çalıyor. Destek mi uyarı mı belli değil; güverte gülüyor.'],
      [N, 'Paşa bir kere havlıyor, kalın sesiyle. Sonra başını patilerinin üstüne koyup yeniden uyuyor.', 'pasa_bin']],
      next: 'g1k' },

    g1k: { set: 'vapur_guverte', on: ['hayriye'], lines: [
      [N, 'Hayriye Teyze’nin sepetinin kapağı açılıyor. Bülbül fırlayıp korkuluğun üstüne çıkıyor ve orada, Boğaz’ın tam ortasında oturuyor.'],
      ['hayriye', 'Bülbül! İn oradan! Evladım, bir şey yap, kedi denize düşecek!'],
      [N, 'Kedi kuyruğunu sallıyor. Aşağıda dalgalar köpürüyor; güvertedeki herkes nefesini tutmuş.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Tamam teyze!', y: 1, cevap: 'Çabuk!' }, { t: '(koş)', y: 1 }] }],
      ipucu: 'Bir kedi kendini kurtarmak istemezse kimse onu kurtaramaz.',
      choices: [
        { t: 'Yavaşça yaklaş, kucağına al.', to: 'g1m', set: 'kedi_kurtar', guven: { oy: +1 } },
        { t: 'Gözlemeden bir parça kopar, yere koy. Kendi insin.', to: 'g1m', set: 'kedi_gozleme', guven: { anne: +1 } }] },

    g1m: { set: 'vapur_guverte', on: ['hayriye'], lines: [
      [N, 'Kediye yaklaştıkça Bülbül sana bakıyor ve son anda kendi kendine iniyor. Ama inerken tasmasındaki kamera senin yüzünü çekiyor.', 'kedi_kurtar'],
      [N, 'Bülbül gözleme parçasını kokluyor, korkuluktan atlayıp yemeye başlıyor. Hayriye Teyze onu sepete koyup kapağı bağlıyor.', 'kedi_gozleme'],
      ['hayriye', 'Bu kedinin aklı benden de fazla. Ben de oraya çıkmak isterdim bazen.'],
      [N, 'Kalabalık alkışlıyor. Semih’in yayınında bir yorum: “Kedi muhtar olsun.”']],
      next: 'g1g' },

    g1g: { set: 'vapur_guverte', on: ['tahsin', 'semih'], lines: [
      [N, 'Köprünün kapısı açılıyor. Beyaz gömlekli, gri sakallı kaptan babana el ediyor: “Tahsin efendi! Bir dakika gelir misiniz?”'],
      ['semih', 'Amca, kaptan köşkü! Bu içerik değil, tarih!'],
      [N, 'Kaptan babanın elini sıkıyor. “Babamın mektuplarını sen getirirdin” diyor. “Bağlarbaşı, doksanlar. Babam seni pencereden beklerdi.”'],
      [N, 'Kaptan düdüğün ipini babana uzatıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sakin Semih.', y: 0, cevap: 'Sakinim, çok sakinim.' }, { t: 'Çek çek!', y: 1 }] }],
      ipucu: 'Bir vapur düdüğünü bir kere çalarsın.',
      choices: [
        { t: '“Çal baba. Bir kere, uzun.”', to: 'g1h', set: 'duduk_baba', guven: { baba: +1 }, adim: 's7_vapur.kaptan' },
        { t: '“Kaptanım siz çalın. Babam selam versin.”', to: 'g1h', set: 'duduk_kaptan', guven: { oy: +1 }, adim: 's7_vapur.kaptan' }] },

    g1h: { set: 'vapur_guverte', on: ['tahsin', 'semih'], lines: [
      [N, 'Baban ipi çekiyor. Vapurun düdüğü Bebek koyunda yankılanıyor; kıyıdaki balıkçılar başlarını kaldırıp el sallıyor.', 'duduk_baba'],
      [N, 'Kaptan düdüğü çalarken baban köprünün camından kıyıya el sallıyor. Kıyıdan biri de ona el sallıyor; kim olduğunu kimse bilmiyor.', 'duduk_kaptan'],
      [N, 'Merdivenin başında Necati amca telefonunu iki eliyle tutmuş, ekrana yüzünü yaklaştırıyor. Yazılar kocaman.', 'telefon_tamir'],
      [N, 'Merdivenin başında Necati amca telefonunu iki eliyle tutmuş, ekranı sana uzatıyor. “Bunu okuyamıyorum” diyor. “Kızım bir şey yazmış.”', 'telefon_ret']],
      ipucu: 'Necati amcanın telefonu. Bir kere daha.',
      choices: [
        { t: 'Yanına otur: “Ver amca, okuyayım.”', to: 'g1j', set: 'necati_oku', guven: { oy: +1 } },
        { t: '“Sonra amca. Çay alıp geliyorum.”', to: 'g2', set: 'necati_sonra' }] },

    g1j: { set: 'vapur_guverte', lines: [
      [N, 'Necati amcanın kızı yazmış: “Baba, pazar günü oy vermeye geliyorum. Tahsin amcaya selam söyle. Bir de ilaçlarını iç.”'],
      [N, 'Necati amca mesajı iki kez dinliyor, senin sesinden. Sonra gözlüğünü çıkarıp siliyor. “Gelecek” diyor. “Üç yıl sonra.”'],
      [N, 'Alt salona inmek için merdivenlere yöneliyorsun. Bir çay almak, bir dakika oturmak istiyorsun.']],
      next: 'g2' },

    g2: { set: 'vapur', on: ['murat'], soru: 'Baklava kutusunu ne yapacaksın?', lines: [
      [N, 'Alt salon sessiz. Lavabodan döndüğünde koltuğunda biri oturuyor: lacivert takım, turuncu kravat, beyaz dişler. Murat Bey.'],
      ['murat', 'Oturun lütfen. Koltuğunuzu aldım, kusura bakmayın. Bir şey getirdim.'],
      ['murat', 'Ataşehir’deki sunumunuzu çok beğendim bu arada. Sunum yapmadınız ama. Lavabomuzu kullandınız.', 'ofis_lavabo'],
      ['murat', 'Asansörde Cevdet Bey sizi gördü. Bana söyledi. Merak etmeyin, kızmadım. Merak ettim.', 'ofis_asansor'],
      [N, 'Yanındaki koltukta yeşil kurdeleli bir baklava kutusu duruyor. Kutunun altından beyaz bir zarfın köşesi görünüyor.'],
      ['murat', 'Cevdet Bey “düşünüyorlar” dedi, ben de düşünmenize yardım edeyim istedim.', 'k6_teklif_dusun'],
      ['murat', 'Levent’te bir iş, sizin seviyenize uygun. Ailenize Kuzguncuk Rezidans’tan bir daire. Babanız sadece çekilsin. Sağlık sebebiyle, kimse ayıplamaz.'],
      [N, 'Cebinde telefonun var. Ekran kilitli, kayıt uygulaması bir dokunuş uzakta.']],
      ipucu: 'Bu kutuyu almak, itmek ve kaydetmek. Üçü de seni bir yere götürür.',
      choices: [
        { t: 'Kutuyu geri it: “Baklavayı annem yapar. Daha iyisini.”', to: 'g2b', set: 'k7_rusvet_red', guven: { oy: +1 },
          buyuk: 'Murat’ın baklava kutusunu geri ittin.' },
        { t: 'Cebindeki kaydı başlat: “Tekrar eder misiniz? Şartı anlamadım.”', to: 'g2b', set: ['k7_rusvet_kayit', 'hukuk'], delil: 'ses',
          buyuk: 'Murat’ın teklifini telefonuna kaydettin.' },
        { t: 'Kutuyu al: “Düşüneceğim.”', to: 'g2b', set: 'k7_rusvet_al', guven: { baba: -2, oy: -1 },
          buyuk: 'Murat’ın baklava kutusunu, altındaki zarfla birlikte aldın.' }] },

    g2b: { set: 'vapur', on: ['murat'], lines: [
      [N, 'Murat Bey gülümsüyor. Kutuyu kucağına alıyor. “Anneniz” diyor. “Tabii. Gözleme. Çok samimi.”', 'k7_rusvet_red'],
      ['murat', 'Tekrar edeyim: babanız çekilsin, size iş, ailenize daire. Seçimden sonra bostan bizim. Postacıyı kafaya takmıyoruz zaten.', 'k7_rusvet_kayit'],
      [N, 'Telefon cebinde ısınıyor. Murat Bey bir an cebine bakıyor ama bir şey demiyor.', 'k7_rusvet_kayit'],
      [N, 'Kutu kucağında ağırlaşıyor. Murat Bey elini omzuna koyuyor. “Akıllı birisiniz” diyor. “Biliyordum.”', 'k7_rusvet_al'],
      [N, 'Murat Bey kalkarken ceketini düzeltiyor. “Babanıza geçmiş olsun” diyor. Neden geçmiş olsun dediğini anlamıyorsun.'],
      [N, 'Vapur yanaşırken Murat Bey ilk iniyor. İskelede siyah bir araba bekliyor; kapısını Selçuk açıyor.']],
      next: 'g7ara' },

    g7ara: { set: 'vapur', lines: [
      [N, 'Salon boşalıyor. Murat Bey’in oturduğu koltuk hâlâ ılık; etrafta bir baklava kırıntısı ve bir şeyler daha var.']],
      ipucu: 'Aceleyle kalkan adam ya cebinden ya da elinden bir şey düşürür.',
      oyun: { tur: 'ara', soru: 'Murat’ın bıraktığı izi bul.', gerek: 1, hak: 3,
        noktalar: [
          { yer: 'sag_sira', ad: 'Koltuklar', t: 'Koltukların arasına düşmüş bir kartvizit: “Murat Kaya.” Arkasında Cevdet’in el yazısı: “41 · tamam · seçimden sonra.”' },
          { yer: 'sol_sira', ad: 'Saksı yeşilliği', bos: true, t: 'Saksının yapraklarına turuncu bir kravat iğnesi takılmış. Ucunda bir ev ve bir vinç. Güzel ama bir şey anlatmıyor.' },
          { yer: 'koridor', ad: 'Merdiven', bos: true, t: 'Merdivenin basamaklarında baklava kırıntıları. Bir martı içeri girmiş, topluyor.' },
          { yer: 'saat', ad: 'Hoparlör', bos: true, t: 'Hoparlörden anons geliyor: “Vapurumuz Kuzguncuk iskelesine yanaşmaktadır.” Tarifeden iki dakika geç.' },
          { yer: 'can', ad: 'Mor lamba', bos: true, t: 'Tavandaki mor lamba yanıp sönüyor. Kimseyi aydınlatmıyor, bekliyor.' }],
        sonucMetni: { tamam: 'Kartı cebine koyuyorsun: “41 · tamam · seçimden sonra.” Cevdet’in el yazısı.', eksik: 'Çaycı salonu süpürmeye başlıyor. Ne kaldıysa küreğe gidiyor.' } },
      choices: [
        { t: 'Cevdet’in el yazısını buldun.', to: 'g2x', sonuc: 'tamam', adim: 's7_vapur.iz', set: 'g7_kart41', guven: { oy: +1 } },
        { t: 'Bir şey bulamadın.', to: 'g2x', set: 'g7_kart_yok' }] },

    g2x: { set: 'iskele', on: ['semih'], lines: [
      [N, 'Kuzguncuk iskelesinde Semih telefonunu kaldırmış, Murat Bey’in arabasını çekiyor. Selçuk kapıyı kapatıp direksiyona geçiyor.'],
      ['semih', 'Bu ne şimdi? Cevdet’in yeğeni müteahhidin şoförü. Atayım mı bunu?'],
      ['semih', 'Selçuk’un yüzünü geçen sefer kapattık ama. Hatırlatayım dedim.', 'selcuk_koru'],
      [N, 'Araba yokuşu dönüp gözden kayboluyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bekle Semih.', y: 0, cevap: 'Bekliyorum. Ama hep bekliyoruz.' }, { t: 'Vay be.', y: 1 }] }],
      ipucu: 'Bir şoförün yüzü mü, arabanın sahibi mi?',
      choices: [
        { t: '“Arabayı at, Selçuk’u kes. Önemli olan arka koltuk.”', to: 'g2w', set: 'semih_araba', guven: { oy: +1, cevdet: +1 } },
        { t: '“Atma. Saklayalım. Zamanı gelince.”', to: 'g2w', set: 'semih_sakla', guven: { baba: +1 } }] },

    g2w: { set: 'iskele', on: ['semih'], lines: [
      [N, 'Akşamüstü iskeleye döndüğünde siyah araba yine orada. Selçuk bir bezle kaputu siliyor, hep aynı yeri, tekrar tekrar.'],
      [N, 'Seni görünce bezi bırakıyor. Etrafına bakınıp yanına geliyor ve sesini alçaltıyor.'],
      [N, '“Amcam yarın gazeteye ilan verecek” diyor. “Tahsin amcanın sağlığı hakkında. Murat Bey yazdırdı. Ben okudum, araba kullanırken.”'],
      ['semih', 'Bu ne demek? Sağlığı mı? Amca turp gibi.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Turp gibi, evet.', y: 1, cevap: 'Turp gibi.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Selçuk sana bir şey veriyor. Karşılığında ne istiyor?',
      choices: [
        { t: '“Sağ ol Selçuk. Bunu kimseye senin söylediğini söylemem.”', to: 'g2y', set: 'selcuk_ilan_sir', guven: { cevdet: +1 } },
        { t: '“Neden bize söylüyorsun?”', to: 'g2v', set: 'selcuk_neden', guven: { oy: +1 } }] },

    g2v: { set: 'iskele', on: ['semih'], lines: [
      [N, 'Selçuk bir süre denize bakıyor. “Tahsin amca beni bebekken eve taşımış” diyor. “Dizim açılmış. Annem anlatır hep.”'],
      [N, 'Bezini alıp arabaya dönüyor. Kaputu silmeye devam ediyor, ama bu sefer başka bir yeri.']],
      next: 'g2y' },

    g2y: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], lines: [
      [N, 'Akşamüstü baban balkonda, sesi kısılmış. Annen elinde bir bardak ballı sütle başında bekliyor; baban fısıldayarak itiraz ediyor.'],
      ['nuran', 'İç Tahsin. Megafonla bağıran adamın boğazı yarılır. Kepçeyle bağırsaydın bir şey olmazdı.'],
      [N, 'Annenin telefonuna Ayşen Hanım’dan bir mesaj gelmiş: “Vapurda beni bütün salona tanıttınız. Pazar günü gözlemeyi uzaktan yiyeceğim.”', 'aysen_selam'],
      [N, 'Annen gülüyor. “Ayşen Hanım vapurdaymış” diyor. “Büfeciye ‘Kimse görmesin beni’ demiş, büfeci de herkese söylemiş.”', 'aysen_gorme'],
      [N, 'Annenin telefonunda Ayşen Hanım’dan tek satır var: “Çay için teşekkürler. Tarafsız bir çaydı.”', 'aysen_cay'],
      [N, 'Baban sütü yudumlarken gözünü senden ayırmıyor.'],
      ['nuran', 'Bir de bütün gözlemeler bitti. Büfeci benim tarifimi aldı, adam artık rakibim.'],
      ['tahsin', 'Alt salonda kiminle konuştun? Semih lacivert bir takım gördüğünü söyledi.'],
      [N, 'Kutu senin odanda.', 'k7_rusvet_al'],
      [N, 'Telefonunda dört dakikalık bir kayıt var.', 'k7_rusvet_kayit']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Haha, anne!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Senin boğazın da yarılır.' }, { t: 'İç baba.', y: 0 }] }],
      ipucu: 'Babanın kısık sesle sorduğu soruya verdiğin cevap, sesinin geri gelip gelmeyeceğini belirleyebilir.',
      choices: [
        { t: 'Anlat. Murat’ı, teklifi, kutuyu, her şeyi.', to: 'g2z', set: 'murat_anlat', guven: { baba: +1 } },
        { t: '“Bir yolcu baba. Yol sordu.”', to: 'g2z', set: 'murat_sakla', guven: { baba: -1 } }] },

    g2z: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban dinliyor. Sütün yarısını bitiriyor, sonra bardağı bırakıyor.', 'murat_anlat'],
      ['tahsin', 'Daire mi? Benim dairem var. Altmış basamak yukarıda.', 'murat_anlat'],
      ['tahsin', 'Kutuyu aldıysan geri verirsin. Ben seni öyle büyütmedim.', 'k7_rusvet_al'],
      [N, 'Baban başını sallıyor. Yol sormuş biri. Sana inanıp inanmadığı belli olmuyor; sütünü bitirip içeri giriyor.', 'murat_sakla'],
      [N, 'Telefonun titriyor. Deniz: “İskeleye gelir misin? Konuşmamız lazım. Ciddi.”']],
      next: 'g3' },

    g3: { set: 'iskele', mood: 'gece', on: ['deniz'], soru: 'Deniz’in teklifine ne diyeceksin?', lines: [
      [N, 'Akşam iskele boş. Deniz bir bankta oturuyor; megafon kucağında, ayakkabılarını çıkarmış. Yorgun ve mutlu görünüyor.'],
      ['deniz', 'Bugün vapurda iki yüz kişi vardı. Yarısı babanı dinledi, yarısı beni. Geri kalanı gözleme yedi.'],
      ['deniz', 'Bir teklifim var, ciddi. Cevdet’i tek başımıza yenemeyiz. Oylar bölünüyor.'],
      ['deniz', 'Ben çekilirim. Babanı desteklerim, üç yüz bin takipçimle. Karşılığında baban bostanı kooperatif yapsın, kiralara da bir sınır koysun.'],
      ['deniz', 'Ofiste o planı sen gördün. Ben de senin telefonunda gördüm. Kaşe kimdeyse bostan onun.', 'g5_deniz_gordu'],
      [N, 'Megafonu yanına bırakıp sana dönüyor. Rüzgâr saçını yüzüne savuruyor; düzeltmiyor.']],
      ipucu: 'Bir ittifak babanı kazandırabilir. Ama kazanan kim olur?',
      choices: [
        { t: '“Kabul. Ama babama sen söyle. Yarın sabah, gözlemenin başında.”', to: 'g3b', set: 'k7_ittifak_evet', guven: { deniz: +1, oy: +2 },
          buyuk: 'Deniz’in ittifak teklifini kabul ettin; Deniz yarıştan çekiliyor.' },
        { t: '“Sen yarıştan çekilme. Babam kendi başına kazanmalı, ya da kaybetmeli.”', to: 'g3b', set: 'k7_ittifak_hayir', guven: { baba: +1, deniz: -1 },
          buyuk: 'Deniz’in ittifak teklifini geri çevirdin; üç aday sandığa kadar gidecek.' }] },

    g3b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz gülümsüyor ve elini uzatıyor. Tokalaşıyorsunuz; eli soğuk ama sıkı tutuyor.', 'k7_ittifak_evet'],
      ['deniz', 'Kafemi kurtaramadım ama mahalleyi kurtarabilirim belki. İkisi aynı şey değilmiş.', 'k7_ittifak_evet'],
      [N, 'Deniz bir süre denize bakıyor. “Haklısın” diyor. “Ben de kendi başıma kaybederim o zaman.” Gülüyor, ama gözleri gülmüyor.', 'k7_ittifak_hayir'],
      [N, 'Uzaktan bir çekiç sesi geliyor. Bostanın tarafından.'],
      ['deniz', 'Bir şey soracağım, cevap verme istersen. Bu bir iş birliği miydi, yoksa başka bir şey mi?']],
      ipucu: 'Deniz bu soruyu kamerasız soruyor.',
      choices: [
        { t: '“Başka bir şey de olabilir. Seçimden sonra konuşalım.”', to: 'g3f', set: 'deniz_flort', guven: { deniz: +1 } },
        { t: '“İş birliği Deniz. Şimdilik.”', to: 'g3f', set: 'deniz_is', guven: { oguz: +1 } }] },

    g3f: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz ayakkabılarını giyiyor ve kalkarken eğilip yanağına hafifçe dokunuyor. “Seçimden sonra” diyor. “Not aldım.”', 'deniz_flort'],
      [N, 'Deniz gülümsüyor. “Şimdilik” kelimesini bir kez tekrar ediyor, kendine. Sonra megafonunu alıp iskelenin öbür ucuna yürüyor.', 'deniz_is'],
      [N, 'Çekiç sesi devam ediyor. Bostana yürüyorsun.']],
      next: 'g3x' },

    g3x: { set: 'kuzguncuk', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Yokuşun başında Hayriye Teyze’nin penceresi açık. Elinde torununun tableti, ekranı sana çeviriyor.'],
      ['hayriye', 'Torunum Ankara’dan aradı. Bülbül’ün kamerası vapurda da çekmiş. Alt salon. Bir lacivert adam, bir kutu.'],
      ['hayriye', 'Kutuyu kime verdiğini göremedim, gözlüğüm yoktu. Torunum “anneanne bu önemli” dedi. Ne yapayım?'],
      [N, 'Tabletin ekranında yamuk bir kare donmuş: yeşil bir kurdele, turuncu bir kravatın ucu.']],
      ipucu: 'Bir kedinin gözü bazen bir kameradan daha çok şey görür. Ama gördüğünü herkes görmeli mi?',
      choices: [
        { t: '“Bana atın teyze. Ben saklarım.”', to: 'g3c', set: 'vapur_kamera_al' },
        { t: '“Torununuz silsin teyze. Kimsenin işine yaramaz.”', to: 'g3c', set: 'vapur_kamera_sil' },
        { t: '“Sizde dursun teyze. Bülbül’ün hatırası.”', to: 'g3c', set: 'vapur_kamera_birak' }] },

    g3c: { set: 'sokak', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Bostana yürürken bakkalın önünden geçiyorsun. Kepenk kapalı ama önünde bir tabure var; taburede Cevdet tek başına oturmuş, sigara içiyor.'],
      [N, 'Cevdet sigara içmezdi. On sekiz yıldır içtiğini kimse görmedi.'],
      ['cevdet', 'İyi miting. Vapurdan sesiniz buraya kadar geldi.'],
      ['cevdet', 'Kırk bir isim annemin köyünden. Ben yazmadım. Ama sildirmedim de. Bunu kimse bilmesin.', 'cevdet>=4'],
      [N, 'Yanında bir tabure daha var, boş.']],
      ipucu: 'Bir muhtarın gece yarısı yanında boş bir tabure.',
      choices: [
        { t: 'Boş tabureye otur. Bir şey söyleme.', to: 'g3d', set: 'cevdet_otur', guven: { cevdet: +1 } },
        { t: '“İyi geceler muhtarım.” Yürü.', to: 'g4', set: 'cevdet_gec' }] },

    g3d: { set: 'sokak', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Cevdet sigarasını söndürüp izmariti cebine koyuyor.'],
      ['cevdet', 'Baban bana otuz sekiz yıl mektup getirdi. Bir tek mektup getirmedi. Biliyor musun hangisi?'],
      [N, 'Ne diyeceğini bilmiyorsun. Gömleğinin iç cebi bir an ağırlaşıyor.', 'zarf_sende'],
      ['cevdet', 'Neyse. Git, Oğuz bekliyordur. Çekiç sesi geliyor.']],
      next: 'g4' },

    g4: { set: 'bahce', mood: 'gece', on: ['oguz'],
      tepki: [{ satir: 1, secenekler: [{ t: 'Deden mi?', y: 1, cevap: 'Dedem. Yorgo’nun çırağıymış.' }, { t: '(dinle)', y: 0 }] }],
      lines: [
      [N, 'Bostanda Oğuz incirin dibinde bir tahtaya harf oyuyor. Elle yazılmış bir tabela: “Kuzguncuk Bostanı · 1904 · Halkındır.”'],
      ['oguz', 'Yorgo’nun dikildiği yıl. Kimse bilmiyor. Ben biliyorum, dedem anlatırdı.'],
      ['oguz', 'Tut şunu. İki elim lazım, biri çiviye biri çekice.'],
      [N, 'Tabelayı tutuyorsun, Oğuz çiviyi çakıyor. Çekicin her vuruşunda tabela biraz titriyor, sonra duruyor.'],
      ['oguz', 'Vapurdan sesiniz buraya geliyordu. Bir de bir düdük. Baban çaldı, değil mi? O çalar.'],
      ['oguz', 'Deniz’le el sıkıştınız mı? İskeleden çekiç sesi duyulur da el sıkışma duyulmaz sanıyorsun.', 'k7_ittifak_evet'],
      [N, 'Oğuz son çiviyi çakarken eli elinin üstüne geliyor. Çekmiyorsun.', 'gece_yakin']],
      ipucu: 'Bostan kurtulursa ilk ne ekileceği, kimin bostanı olacağını da söyler.',
      choices: [
        { t: '“Bostan kurtulursa ilk ne ekeriz?”', to: 'g4b', set: 'oguz_ekim', guven: { oguz: +1 } },
        { t: 'Bir şey sorma. Tabelaya bak, birlikte.', to: 'g4b', set: 'oguz_sessiz' }] },

    g4b: { set: 'bahce', mood: 'gece', on: ['oguz'], son: true, lines: [
      ['oguz', 'Domates. Sonra bir masa daha. Sonra… bilmiyorum. Sen söyle, sen ekersin.', 'oguz_ekim'],
      [N, 'Tabelaya bakıyorsunuz. Ay ışığı harflerin oyuklarına doluyor; “Halkındır” yazısı karanlıkta en çok o seçiliyor.', 'oguz_sessiz'],
      [N, 'Telefonuna Bülbül’ün videosu düşüyor: alt salon, yeşil kurdeleli kutu, Murat Bey’in eli. Görüntü yamuk ama yüz net.', 'vapur_kamera_al'],
      [N, 'Hayriye Teyze’den bir mesaj geliyor: “Torunum sildi. Neden sildirdin bilmiyorum, sormadım.”', 'vapur_kamera_sil'],
      [N, 'Hayriye Teyze’nin penceresinde tabletin mavi ışığı hâlâ yanıyor. Bir kedinin çektiği vapur yolculuğu orada duruyor.', 'vapur_kamera_birak'],
      [N, 'Tam o sırada telefonun çalıyor. Annen arıyor; gece yarısı, sesi titriyor.'],
      [N, '“Baban” diyor annen. “Ambulans çağırdım. Neredesin?”']],
      gelecek: 'Tansiyon: bir ambulansın ışıkları ahşap evlerin üstünde dönüyor, kampanyanın son haftasında bir hastane sandalyesi boş kalıyor.' }
  }
};
