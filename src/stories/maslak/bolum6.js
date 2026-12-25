import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 6: "Sarp’ın İtirafı" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: kafe, sokak (otopark), apartman, ev.
// Okunan: k2_iptal_sakla / k2_iptal_sil / k2_sarp_kapat, delil_iptal, k5_ref_*, k5_ortak_*, cevdet_bilir, k4_kayit_ac, delil_ilan, k4_dugun_*, sarp_otur.
// Büyük kararlar: k6_sarp_affet / k6_sarp_mesafe · k6_prim_al / k6_sarp_koru
// Öteki bayraklar: g6_plan_tam, secim_firat / secim_kafe, kafe_sure.
// Mini oyunlar: g6sira (sıra), f6 (süreli). Görev m6_duvar.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Fırat’a referans olarak Eda’nın adını verdin.', 'k5_ref_eda'],
    ['Fırat’a referans olarak Hakan Bey’i yazdın. Hakan Bey seni “zor bir insan” diye anlattı.', 'k5_ref_hakan'],
    ['Yusuf’a ortak olmaya evet dedin.', 'k5_ortak_evet'],
    ['Yusuf’tan iki hafta süre istedin.', 'k5_ortak_dusun'],
    ['Yusuf’un ortaklık teklifini reddettin.', 'k5_ortak_hayir'],
    ['Gece yarısı Sarp yazdı: Hakan Bey kasım kapanışında ondan bir şey istiyor.']],
  gorevler: [
    { id: 'm6_duvar', ad: 'Duvara bir not daha', alt: 'Deniz salonun duvarını yapışkan notlarla doldurdu. Ortası hâlâ boş.',
      adimlar: [{ id: 'plan', ad: 'Kasım planını çöz' }, { id: 'tablo', ad: 'Prim tablosuna bir karar ver' }, { id: 'duvar', ad: 'Duvarı Deniz’le tamamla' }], gerek: 2,
      odul: { not: 'Duvarın ortası doldu.' } }],
  nodes: {
    g6soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Salonun duvarı sarı yapışkan notlarla dolu. Deniz notları ipliklerle birbirine bağlamış.'],
      [N, 'Ortada bir kâğıt boyutunda boşluk var. Deniz oraya bakıp “Burası Hakan,” diyor. “Ama elimizde onu bağlayacak bir şey yok.”']],
      next: 'f0' },

    f0: { set: 'kafe', bolum: 'Bölüm 6 · Sarp’ın İtirafı', on: ['sarp', 'yusuf'], soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Cuma, sabah yedi otuz iki. Sarp kafenin kapısında. Kravatı boynunda değil, ceketinin cebinden sarkıyor.'],
      [N, 'Karşıda Şükrü Abi sigara molasında. Sarp’ın kafeye girdiğini görüyor, bir şey demeden başını çeviriyor.'],
      ['sarp', 'Turnikeden geçmeden önce takıyorum. Bir de kartımı okuturken nefesimi tutuyorum. Sen de öyle yapıyor muydun?'],
      [N, 'Yusuf bir kahve koyuyor, Sarp’ın kravatına bakıp hiçbir şey demeden uzaklaşıyor.'],
      ['sarp', 'Annem öğretmen. Babam yok. KYK’ya kırk bin borcum var. Bu terfi olmasa bu yılı çıkaramazdım.'],
      ['sarp', 'Ben bir hafta önce biliyordum. Hakan Bey söyledi. “Kimseye deme, senin için iyi bir fırsat,” dedi. Ben de demedim.'],
      [N, 'Sarp’ın kulakları kızarmış. Kahvesine hiç dokunmamış.'],
      [N, '“LinkedIn’deki yorumunu gördüm,” diyor sonra, gözünü bardaktan kaldırmadan. “Çayı ben ısmarlayacağım. Bugün değil ama.”', 'sarp_yorum']],
      ipucu: 'Sarp’ı affetmek onu yanına almaktır. Mesafe koymak, onu Hakan Bey’e bırakmaktır.',
      choices: [
        { t: '“Ben de senin yerinde olsam belki susardım. Affettim.”', to: 'f0b', set: 'k6_sarp_affet', guven: { sarp: +2 },
          buyuk: 'Sarp’ı affettin. Bundan sonra o da senin tarafında.' },
        { t: '“Bir hafta. Bir hafta yanımda oturup sustun. Bunu unutamam.”', to: 'f0b', set: 'k6_sarp_mesafe', guven: { sarp: -1 },
          buyuk: 'Sarp’la arana mesafe koydun. Hakan Bey’in yanında yalnız kaldı.' }] },

    f0b: { route: [['k2_iptal_sakla', 'f0k'], ['k2_iptal_sil', 'f0s'], ['', 'f1']] },

    f0k: { set: 'kafe', on: ['sarp'], lines: [
      [N, 'Sarp çorabının içinden bir flaş bellek çıkarıyor. Kendisi de gülüyor bu hâline.'],
      ['sarp', 'Kopyayı aldım. Sen dediğin için. İptaller sayfası, iki yıllık. Geçen kasım da içinde.'],
      [N, 'Flaş belleği avucuna bırakıyor ve elini hemen çekiyor, sanki avucunu yakıyormuş gibi.']],
      route: [['delil_iptal', 'f1'], ['', 'f0kd']] },

    f0kd: { set: 'kafe', delil: 'iptal', lines: [
      [N, 'Pazartesi ofisten eli boş çıkmıştın. Şimdi elinde iki yılın iptalleri var.']],
      next: 'f1' },

    f0s: { set: 'kafe', on: ['sarp'], lines: [
      ['sarp', 'Sayfayı sildim. Sen dedin ya, başın yanmasın diye. Hakan Bey ertesi gün bilgisayarıma gelip kontrol etti.'],
      [N, 'Sarp bir süre bardağını çeviriyor.'],
      ['sarp', 'Keşke silmeseydim. Şimdi ne olduğunu anlatabilirim ama gösteremem.']],
      next: 'f1' },

    f1: { set: 'kafe', on: ['sarp'], lines: [
      ['sarp', 'Kasım kapanışı pazartesi, otuzunda. Hakan Bey altmış bayiyle konuşmuş. Yirmi yedi ile otuz arası sisteme girilecekler. Benim kullanıcı adımla.'],
      ['sarp', 'Aralığın ilk haftası “müşteri vazgeçti” diye iptal edilecekler. Prim brütten hesaplanıyor, iptaller düşülmüyor.'],
      [N, 'Sarp telefonunu çevirip gösteriyor: geçen yılın kasımında elli iki sözleşme girilmiş, aralıkta kırk dokuzu iptal edilmiş.'],
      [N, 'Her şey bir sırayla oluyor. O sırayı Nermin Hanım’a anlatabilmen lazım.']],
      ipucu: 'Önce sözleşmeler girilir. Prim en son değil.',
      oyun: { tur: 'sira', soru: 'Hakan Bey’in kasım planını sırala.', hata: 3, kartlar: [
        '27-30 Kasım: Sarp’ın adıyla altmış sözleşme girilir',
        '30 Kasım: çeyrek ve mali yıl kapanır',
        'Prim, iptaller düşülmeden brüt satıştan hesaplanır',
        'Aralık başı: “müşteri vazgeçti”, hepsi iptal'] },
      choices: [
        { t: 'Planı çözdün.', to: 'f1s', sonuc: 'dogru', set: 'g6_plan_tam', adim: 'm6_duvar.plan' },
        { t: 'Sıra biraz karıştı.', to: 'f1s', set: 'g6_plan_karisik' }] },

    f1s: { set: 'kafe', on: ['sarp'], soru: 'Sarp’a söz veriyor musun?', lines: [
      [N, 'Sarp masanın üstünden eğiliyor. Bir an etrafına bakıyor; kafede Nevzat Bey’den başka kimse yok.'],
      [N, 'Nevzat Bey köşedeki masada, kulaklıkları takılı. Hiçbir şey duymuyormuş gibi gazetesini çeviriyor.'],
      ['sarp', 'Bunları sana anlattım ama bir şey isteyeceğim. Adımı kimseye söyleme. Avukatına bile.'],
      ['sarp', 'Annem emekli olacak. Bu işi kaybedersem KYK borcunu o öder. Öğretmen maaşıyla.'],
      [N, 'Nermin Hanım’ın her şeyi bilmek isteyeceğini biliyorsun. Ama Sarp sana bakıyor ve gözünü kaçırmıyor; ilk kez.']],
      ipucu: 'Bir söz vermek kolaydır. Tutmak, avukatın sana soru sorduğunda zorlaşır.',
      choices: [
        { t: '“Söz. Adın benden çıkmaz.”', to: 'f2', set: 'sarp_soz', guven: { sarp: +1 } },
        { t: '“Söz veremem Sarp. Ama elimden geleni yaparım.”', to: 'f2', set: 'sarp_soz_yok' }] },

    f2: { set: 'kafe', on: ['sarp'], soru: 'Fotoğrafı çekiyor musun?', lines: [
      [N, 'Sarp ekranı kaydırıyor. Bir tablo açılıyor: “Q3 Prim Dağılımı.”'],
      [N, 'Prim matrahı brüt satış. İptaller düşülmemiş. Listenin en üstünde bir isim var: Hakan Akın. Yanındaki rakam, senin yıllık maaşından fazla.'],
      ['sarp', 'Bunu bana yanlışlıkla yolladılar. Finanstan. Bir saat sonra geri çekmek istediler, ama ben açmıştım bile.'],
      ['sarp', 'Fotoğrafını çekersen ve bir yerde görünürse, Hakan Bey bunu kimin gösterdiğini bir dakikada anlar. Bu tabloyu yalnızca beş kişi gördü.'],
      [N, 'Sarp telefonu masada bırakıyor. Ekran senin tarafına dönük. Kilidi kapanmasın diye parmağını ara sıra ekrana dokunduruyor.']],
      ipucu: 'Bu fotoğraf senin en güçlü kozun olabilir. Ama Sarp’ın adı da onunla birlikte gelir.',
      choices: [
        { t: 'Fotoğrafını çek.', to: 'f2e', set: 'k6_prim_al', delil: 'prim', guven: { sarp: -1 }, adim: 'm6_duvar.tablo',
          buyuk: 'Prim tablosu artık sende. Ama Sarp açıkta.' },
        { t: 'Telefonu ona geri it. “Kapat şunu. Sen bundan uzak dur.”', to: 'f2e', set: 'k6_sarp_koru', guven: { sarp: +1 }, adim: 'm6_duvar.tablo',
          buyuk: 'Prim tablosunu almadın. Sarp’ı korudun.' }] },

    f2e: { set: 'kafe', on: ['sarp', 'eda'], soru: 'Eda’ya ne diyorsun?', lines: [
      [N, 'Kapı açılıyor ve Eda giriyor. Sarp’ı seninle aynı masada görünce olduğu yerde duruyor; elindeki kahve bardağını sıkıyor.'],
      ['eda', 'Ne oluyor burada? Sarp, sen ne arıyorsun burada? Yerine oturmak yetmedi, masasına da mı geldin?'],
      ['sarp', 'Eda, ben sadece...'],
      [N, 'Eda’nın gözünün altı mor. Pınar Hanım’ın aramasından beri Hakan’ın koridorda ona selam vermediğini biliyorsun.', 'k5_ref_eda'],
      ['eda', 'Sen sadece bir hafta önceden biliyordun. Ben de biliyorum bunu Sarp. Bordrodan her şey geçer.'],
      [N, 'Sarp’ın kulakları kıpkırmızı. Eda sana bakıyor; kimin tarafında olduğunu senden duymak istiyor.']],
      ipucu: 'Eda da Sarp da senin yanında olmak istiyor. İkisini aynı masada tutmak kolay değil.',
      choices: [
        { t: '“Otur Eda. Sarp bize yardım ediyor.”', to: 'f2r', set: 'eda_sarp_baris', guven: { sarp: +1 } },
        { t: '“Haklısın Eda. Ama bunu sonra konuşalım.”', to: 'f2r', set: 'eda_sarp_sonra', guven: { eda: +1 } }] },

    f3: { set: 'sokak', on: ['hakan'], lines: [
      [N, 'Sarp kravatını takıp karşıya geçiyor. Sen kafenin önünde durup onun arkasından bakıyorsun.', 'sarp_on'],
      [N, 'Sarp depodan arka sokağa çıkıyor. Yusuf çöp kapısını arkasından kilitliyor. Sen kafenin önüne çıkıp bekliyorsun.', 'sarp_arka'],
      [N, 'Tam o sırada beyaz araba otoparkın girişinde yavaşlıyor. Cam iniyor. Hakan Bey kasımda bile güneş gözlüğü takıyor.'],
      ['hakan', 'Günaydın {ad}! Kahvesi güzel mi buranın? Ben hiç denemedim.'],
      ['hakan', 'Tebligat geldi bu arada, arabulucudan. Avukatın Nermin Tok’muş. Eski toprak, iyidir. Pahalıdır da.'],
      ['hakan', 'Pınar Hanım’la da konuştum, merak etme. Hakkında iyi şeyler söyledim. Gerçekten.', 'k5_ref_hakan'],
      [N, 'Cam yukarı çıkıyor. Sarp’ın biraz önce bu kapıdan çıktığını görüp görmediğini bilmiyorsun.', 'sarp_on'],
      [N, 'Cam yukarı çıkıyor. Sarp arka sokaktan çoktan binaya girmiştir; Hakan Bey onu burada görmedi.', 'sarp_arka']],
      next: 'f3k' },

    f3b: { set: 'sokak', soru: 'Nermin Hanım’a Sarp’ı anlatıyor musun?', lines: [
      [N, 'Telefonun çalıyor. Nermin Hanım, sabah dokuzda, selam vermeden başlıyor.'],
      [N, '“Tebligat karşı tarafa ulaştı. Bu arada yeni bir şey var mı? Sesinizden var gibi.”'],
      [N, 'Arabadaki dosyaların fotoğrafını Nermin Hanım’a gönderiyorsun. “Fırat mı?” diyor. “İlginç. Saklayın.”', 'firat_koli'],
      [N, 'Sarp’ın anlattıklarını düşünüyorsun: altmış sözleşme, onun kullanıcı adı, aralıkta iptal. Nermin Hanım bunu duyarsa dosyaya yazar.'],
      [N, 'Dosyaya yazılan her şey bir gün masada okunur. Sarp’ın adı da.']],
      ipucu: 'Avukatına her şeyi anlatmak seni korur. Ama kimin adını verdiğine dikkat et.',
      choices: [
        { t: '“Var. Netra kasımda aynı şeyi bir daha yapacak. Kimden duyduğumu şimdilik söylemeyeyim.”', to: 'f4', set: 'nermin_plan' },
        { t: '“Sarp Yılmaz anlattı. Kasım planını, her şeyi.”', to: 'f4', set: ['nermin_plan', 'nermin_sarp'], guven: { sarp: -1 } },
        { t: '“Yok Nermin Hanım. Sakin bir hafta.”', to: 'f4', set: 'nermin_sakla' }] },

    f4: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Nermin Hanım kısa bir sessizlikten sonra “Kaynağınızı koruyun,” diyor. “Ama tarihleri bana yazın.”', 'nermin_plan'],
      [N, 'Nermin Hanım “Yazdım,” diyor. Kalemin kâğıtta gezindiğini duyuyorsun. Sarp’ın adı artık bir dosyada.', 'nermin_sarp'],
      [N, 'Sabah Sarp’a söz vermiştin. Daha öğlen olmadı.', 'sarp_soz'],
      [N, 'Öğleden sonra Nevzat Bey gazetesini katlayıp tezgâha gidiyor. Bugün son kez takım elbiseyle gelmiş; pazartesi bir lojistik firmasında işe başlıyormuş, eski maaşının yarısına.'],
      [N, '“Bu sabah kravatımı eşim bağladı,” diyor. “O yalanı dört ay boşuna taşımışım.” Yusuf’un defterindeki adının üstünü kendi eliyle çiziyor.']],
      next: 'f4k' },

    f4c: { set: 'kafe', on: ['yusuf'], soru: 'Rıza Bey’e ne diyorsun?', lines: [
      [N, 'Rıza Bey öksürüğünü bastırıp bekliyor. “Kimse yok mu orada?” diyor.']],
      ipucu: 'Rıza Bey bir ses duymak istiyor. O ses senin olabilir.',
      choices: [
        { t: '“Rıza Bey, bize bir ay verin. Kaporayı getiririz.”', to: 'f5', set: 'kafe_sure', guven: { yusuf: +1 }, if: '!k5_ortak_hayir' },
        { t: 'Yusuf’un omzuna dokun, bir şey deme. Bu onun dayısı.', to: 'f5', set: 'kafe_sus' }] },

    f5: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Rıza Bey bir süre susuyor. “Bir ay,” diyor sonunda. “Kaporasız olmaz ama. Elli bin.” Telefon kapanıyor.', 'kafe_sure'],
      [N, 'Yusuf “Bir ay,” diye tekrar ediyor ve takvime kırmızı kalemle bir daire çiziyor.', 'kafe_sure'],
      [N, 'Yusuf telefonu kapatıyor. “İki hafta,” diyor, sana değil, tezgâha.', 'kafe_sus'],
      [N, 'Pınar Hanım’dan bir mail geliyor: genel müdürle ikinci bir görüşme ayarlanmış. Gelecek hafta perşembe.']],
      next: 'f5c' },

    f5b: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Annene ne diyorsun?', lines: [
      [N, 'Cuma akşamı saat sekizde annen arıyor. Arkada televizyon kapalı; demek baban da dinliyor.'],
      ['anne', 'Bilezikleri ne yaptın kuzum? Bozdurdun mu?', 'bilezik_al'],
      ['anne', 'Bileziklerin borç senedini baban buzdolabına yapıştırdı. Gülmekten öldüm kuzum.', 'bilezik_borc'],
      ['anne', 'Bilezikler hâlâ çekmecemde. Ne zaman istersen gönderirim, haberin olsun.', 'bilezik_ret'],
      ['anne', 'Teyzen her gün arıyor. “Selin’e söyleyelim mi,” diyor. Ben de “Kendi söyler,” dedim. Söyleyecek misin?', '!anne_bilir'],
      ['anne', 'Babanla konuştuk. Fırat’a mı gideceksin, o kafeye mi? Baban kafeyi sordu. İlk kez bir şey sordu.', 'anne_bilir'],
      [N, 'Deniz yanında, yapışkan notları sayıyor. Telefonun hoparlörü açık; annen bunu bilmiyor.']],
      ipucu: 'Annen sana bir şey soruyor. Aslında babanın sorusunu soruyor.',
      choices: [
        { t: '“Anne, babama söyle: henüz bilmiyorum ama yanlış bir şey imzalamayacağım.”', to: 'f5e', set: 'anne_baba_soz', guven: { anne: +1 } },
        { t: '“Anne, şimdi değil. Bu hafta çok yoğun.”', to: 'f5e', set: 'anne_kisa' }] },

    f6: { set: 'apartman', sure: 10, soru: 'Murat’a ne diyorsun?', lines: [
      [N, 'Cumartesi sabahı Deniz erkenden kalkmış; duvarın önünde, elinde kahvesiyle notları tek tek yeniden diziyor.'],
      [N, 'Kapı çalıyor. Cevdet Bey, yanında oğlu Murat ve Murat’ın nişanlısı. Nişanlının elinde bir metre.'],
      [N, '“Kusura bakma,” diyor Cevdet Bey. “Bir ölçü alacaklarmış, mobilya için.” Gözünü kaçırıyor.'],
      [N, 'Murat salonda duvarları ölçmeye başlıyor. Deniz’in yapışkan notlarına bakıp gülüyor: “Burada dedektiflik mi yapıyorsunuz?”'],
      [N, 'Nişanlısı mutfağı ölçerken “Buzdolabı sığmaz bu köşeye,” diyor, sanki ev zaten onlarınmış gibi.']],
      ipucu: 'Murat’a nasıl davrandığın, Cevdet Bey’in sana nasıl davranacağını belirler.',
      choices: [
        { t: '“Buyurun, rahat ölçün. Çay koyayım mı?”', to: 'f6b', set: 'murat_kibar', varsayilan: true },
        { t: '“Kontrat haziranda bitiyor Murat. Şimdi değil.”', to: 'f6b', set: 'murat_sinir' }] },

    f7: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Cevdet Bey çıkarken sana dönüp göz kırpıyor. Murat’a senin işsiz olduğunu söylememiş belli ki.', 'cevdet_bilir'],
      [N, 'Murat çıkarken kapıyı biraz sert kapatıyor. Cevdet Bey merdivende bir an duraksıyor.', 'murat_sinir'],
      [N, 'Deniz banyodan saçları ıslak çıkıyor. “Deiz mi?” diyor provaya bakıp. “Üç bin lira mı? Bırak. Deiz olsun. Ben artık Deiz’im.” Gülmekten oturuyor.', 'davetiye_sor'],
      [N, 'Akşam Deniz’le duvarın başındasınız. Sen söylüyorsun, o yazıp yapıştırıyor.'],
      [N, '“İlan, dört Kasım.” Deniz yapıştırıyor.', 'delil_ilan'],
      [N, '“Vapur. Yirmi dört dakika.” Deniz bunu kırmızı kalemle yazıyor.', 'k4_kayit_ac'],
      [N, '“Prim tablosu. Hakan en üstte.” Deniz bu notu ortadaki boşluğa yapıştırıyor ve bir adım geri çekiliyor.', 'k6_prim_al'],
      [N, '“Kasım planı: yirmi yedi, otuz, brüt, aralık.” Deniz dört ok çiziyor.', 'g6_plan_tam'],
      [N, '“Hakan’ın arabasında Fırat dosyaları.” Deniz bunu soru işaretiyle yazıyor ve kenara, Fırat notunun yanına yapıştırıyor.', 'firat_koli'],
      [N, '“Yılın Operasyon Çalışanı, 2022.” Deniz plaketin fotoğrafını telefonundan basıp duvarın en üstüne iğneliyor.', 'plaket_nermin'],
      [N, '“Arka kapı, sekiz elli.” Deniz bunu da yazıyor ve gülüyor: “Dizilerde hep bir arka kapı olur.”', 'sarp_arka'],
      ['deniz', 'Perşembe Fırat’ın genel müdürüyle görüşeceksin. Yusuf’un dayısı da bir ay dedi. Sen hangisini istiyorsun?']],
      ipucu: 'Henüz karar vermek zorunda değilsin. Ama Deniz senin ne istediğini bilmek istiyor.',
      choices: [
        { t: '“Fırat. Düzenli bir iş, düzenli bir maaş.”', to: 'f7d', set: 'secim_firat', adim: 'm6_duvar.duvar' },
        { t: '“Kafe. Biliyorum, delilik. Ama kafe.”', to: 'f7d', set: 'secim_kafe', guven: { yusuf: +1 }, adim: 'm6_duvar.duvar' },
        { t: '“Bilmiyorum Deniz. Gerçekten bilmiyorum.”', to: 'f7d', set: 'secim_yok', guven: { deniz: +1 }, adim: 'm6_duvar.duvar' }] },

    f8: { set: 'apartman', on: ['cevdet'], lines: [
      [N, 'Deniz notu ortaya yapıştırıyor: “GÜMÜŞ TİLKİ.” Bir adım geri çekilip “Oldu,” diyor.', 'kod_tilki'],
      [N, 'Deniz kahkahayı basıyor ve nota “SPİKER” yazıyor. Altına küçük harflerle ekliyor: “biz bir aileyiz.”', 'kod_spiker'],
      [N, 'Deniz omuz silkip notu eski yerine yapıştırıyor. HAKAN, büyük harflerle.', 'kod_yok'],
      [N, 'Gece Sarp yazıyor: “Hakan Bey bugün bana ‘sabah karşıdaki kafede miydin’ diye sordu. Yok dedim.”', 'sarp_on'],
      [N, 'Pazar sabahı Sarp yazıyor: “Eda yazacakmış. Sorun değil. Ben açtım, açtım. Bu sefer saklamayacağım.”', 'eda_liste_dogru'],
      [N, 'Yusuf’tan bir fotoğraf: plaket tezgâhın arkasında, altına tebeşirle eklenmiş: “ve 2026’nın kasiyeri.”', 'plaket_kafe'],
      [N, 'Pazar öğleden sonra Eda yazıyor: “ev sahibinin gelini story atmış. duvarınız. HAKAN yazısı bulanık ama okunuyor. hemen sildirin.”', 'duvar_foto'],
      [N, 'Deniz duvarın önünde durup notları yeniden sayıyor. Kırk bir tane; iptal listesindeki sözleşme kadar. Bunu fark edince ikiniz de bir süre susuyorsunuz.'],
      [N, 'Pazar gecesi kapı bir kez daha çalıyor. Cevdet Bey, tek başına, elinde bir kavanoz çam balıyla.'],
      ['cevdet', 'Murat’ın adına özür dilerim. Gençler acele eder. Ben de ederdim.'],
      [N, '“Haziran zor bir ay,” diyor balı uzatırken. “Ağustosa kadar kalabilirsiniz. Murat’a ben söylerim. Ama bu aramızda.”'],
      [N, 'Matbaa pazar akşamı yeni provayı yolluyor. Adam mesajın sonuna büyük harflerle eklemiş: “DENİZ.”', 'davetiye_duzelt'],
      [N, 'Pazartesi sabahı kapı çalıyor. Cevdet Bey elinde bir zarfla duruyor. Postacı az önce getirmiş; sen duştayken o imzalayıp almış.'],
      [N, 'Zarfın üstünde Beşiktaş Noterliği’nin mührü var. Gönderen: Av. Kerem Sayın, Netra Ödeme Sistemleri vekili.'],
      ['cevdet', 'Noterden gelen zarf hayırlı olmaz. Ama açmadan da bilemezsin.']],
      son: true, gelecek: 'Zarfın içinde bir ihtarname var. Netra seni ilk kez yazılı olarak suçluyor.' },

    // ---- genişletme (2026-12): Hakan'ın mesajı ve arka kapı, Nevzat Bey'in kravatı, arabadaki koli, duvarın fotoğrafı
    f2r: { set: 'kafe', on: ['sarp', 'eda', 'yusuf'], soru: 'Sarp’ı nereden çıkarıyorsun?', lines: [
      [N, 'Eda bir süre ayakta kalıyor, sonra Sarp’ın karşısına oturuyor. “Bir kahve borcun var,” diyor ona. Sarp ilk kez gülüyor.', 'eda_sarp_baris'],
      [N, 'Eda kahvesini alıp çıkıyor. Kapıda dönüp Sarp’a uzun uzun bakıyor.', 'eda_sarp_sonra'],
      [N, 'Sarp’ın telefonu masada titriyor. Ekranda tek satır: “Neredesin? 9’da odama gel. H.”'],
      [N, 'Saat sekizi elli geçiyor. Kafenin camından otoparkın girişi görünüyor; beyaz araba her sabah dokuza beş kala oradan girer.'],
      ['yusuf', 'Depodan arka sokağa bir kapı var hocam. Çöp kapısı. Kimse kullanmaz.']],
      ipucu: 'Hakan Bey Sarp’ı burada görürse ne olacağını ikiniz de biliyorsunuz.',
      choices: [
        { t: '“Arkadan çık Sarp. Yusuf, kapıyı aç.”', to: 'f3', set: 'sarp_arka', guven: { sarp: +1 } },
        { t: '“Önden çık. Saklanacak bir şey yapmadın.”', to: 'f3', set: 'sarp_on' }] },

    f3k: { set: 'sokak', soru: 'Fotoğrafını çekiyor musun?', lines: [
      [N, 'Araba rampanın başında bir an daha duruyor; bariyer takılmış. Arka koltukta bir koli var, kapağı açık.'],
      [N, 'Kolinin içinde lacivert dosyalar duruyor. Sırtlarında Fırat Ödeme’nin turuncu logosu.'],
      [N, 'Hakan Bey aynadan saçını düzeltiyor, seni görmüyor. Telefonun elinde.']],
      ipucu: 'Bir koli dosya hiçbir şey kanıtlamaz. Ama bir gün doğru soruya cevap olabilir.',
      choices: [
        { t: 'Telefonu kaldır, arka camdan fotoğrafını çek.', to: 'f3b', set: 'firat_koli' },
        { t: 'Bakma. Araba gitsin.', to: 'f3b', set: 'firat_koli_yok' }] },

    f4k: { set: 'kafe', on: ['yusuf'], soru: 'Kravatı alıyor musun?', lines: [
      [N, 'Nevzat Bey gitmeden senin masana uğruyor. Elinde lacivert, ince çizgili bir kravat var, özenle katlanmış.'],
      [N, '“Bölge müdürü olduğum gün taktım bunu,” diyor. “Arabulucuya giderken siz takın. Masanın öbür ucundakiler kravattan anlar.”'],
      [N, '“Pivot tabloyu görünce müdürün kaşları kalktı,” diye ekliyor. “Sizin sayenizde.”', 'nevzat_ders'],
      [N, '“Excel’imi beğenmediler ama yine de aldılar,” diyor gülerek.', '!nevzat_ders']],
      ipucu: 'Bir kravat. Nevzat Bey aslında dört ayını sana veriyor.',
      choices: [
        { t: 'Kravatı al. “On sekizinde takacağım.”', to: 'f4r', set: 'nevzat_kravat' },
        { t: '“Siz takın Nevzat Bey. Pazartesi yeni işinizde.”', to: 'f4r', set: 'nevzat_kravat_yok' }] },

    f4r: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Nevzat Bey kravatı avucuna bırakıyor ve elini iki kere sıkıyor. Kapıdan çıkarken ceketinin düğmesini ilk kez açık bırakıyor.', 'nevzat_kravat'],
      [N, 'Nevzat Bey kravatı boynuna bağlıyor, düğümü yerinde, aynaya bakmadan. “Haklısınız,” diyor. “Pazartesi.”', 'nevzat_kravat_yok'],
      [N, 'Nevzat Bey çıkınca Yusuf defteri açıp onun satırına bakıyor. Üstü çizili adın yanına küçük bir yıldız çiziyor, kimseye göstermeden.'],
      [N, 'Kafede kısa bir sessizlik oluyor. Kahve makinesi buhar salıyor.'],
      [N, 'Akşama doğru kafenin sabit telefonu çalıyor. Yusuf hoparlöre alıyor. Arayan Edremit’ten Rıza Bey; sesi kalın ve boğuk.'],
      [N, '“Yusuf, zincirci dört yüz yetmiş veriyor,” diyor Rıza Bey. “Peşin. Değerlemeci de bu yerin hakkı bu dedi. Ben yaşlandım oğlum, iki hafta içinde cevap vereceğim.”'],
      ['yusuf', 'Dayı, ortağım burada. Duyuyor.', 'k5_ortak_evet'],
      [N, 'Yusuf sana bakıyor. Telefon hâlâ hoparlörde, Rıza Bey öbür uçta öksürüyor.']],
      next: 'f4c' },

    f6b: { set: 'ev', soru: 'Ne yapıyorsun?', lines: [
      [N, 'Murat’ın nişanlısı salonun duvarının önünde duruyor. Telefonunu çıkarmış, yapışkan notların fotoğrafını çekiyor.'],
      [N, '“Çok tatlı ya,” diyor. “Ev sahibimizin kiracıları dedektif. Story’ye atıyorum.” Notların birinde büyük harflerle “HAKAN” yazıyor.'],
      [N, 'Deniz mutfaktan çıkıyor, elinde çay tepsisi. Duvara, sonra telefona bakıyor.']],
      ipucu: 'Duvardaki notlar bu evin içinde güvende. Dışarı çıkınca kimin eline geçeceği belli olmaz.',
      choices: [
        { t: '“Onu paylaşmasan olur mu? İşle ilgili notlar.”', to: 'f6m', set: 'duvar_sil' },
        { t: 'Gül, bir şey deme. Kimse bakmaz zaten.', to: 'f6m', set: 'duvar_foto' },
        { t: 'Notları hızlıca duvardan sök. “Daha bitmedi bu.”', to: 'f6m', set: 'duvar_sok' }] },

    f5c: { set: 'kafe', on: ['yusuf'], soru: 'Plaketi ne yapıyorsun?', lines: [
      [N, 'Öğleden sonra kapının çanı çalıyor. Yirmi üçüncü kattan pazarlamacı Ayla Hanım, kolunun altında kahverengi bir zarfla.'],
      [N, '“Masanı boşalttılar,” diyor. “Hatice Abla çekmecende bunu bulmuş, çöpe atmaya kıyamamış. Bana verdi.”'],
      [N, 'Zarfın içinde küçük, pirinç bir plaket var: “Yılın Operasyon Çalışanı 2022. Netra Ödeme Sistemleri.” Altında Hakan Bey’in imzası.'],
      [N, 'Ayla Hanım kahvesini almadan gidiyor. “Kimseye söyleme, ben vermedim,” diyor kapıda.']],
      ipucu: 'Hakan Bey bir yıl önce seni ödüllendirdi, bu ay “performans” dedi. İkisi aynı masada yan yana durabilir.',
      choices: [
        { t: 'Fotoğrafını çek, Nermin Hanım’a yolla: “Performans meselesi.”', to: 'f5b', set: 'plaket_nermin' },
        { t: 'Plaketi Yusuf’a ver. “Tezgâhın arkasına as, gülelim.”', to: 'f5b', set: 'plaket_kafe' }] },

    f7d: { set: 'ev', on: ['deniz'], soru: 'Hakan’ın notuna ne yazıyorsun?', lines: [
      [N, 'Deniz “Fırat,” diye tekrar ediyor ve duvarın sağ köşesine bir not yapıştırıyor.', 'secim_firat'],
      [N, 'Deniz gülüyor. “Delilik,” diyor. “Ama ben iç mimarım, delilik benim işim.”', 'secim_kafe'],
      [N, 'Deniz yanına oturup başını omzuna koyuyor. “O zaman bilmeyelim biraz,” diyor.', 'secim_yok'],
      [N, 'Sonra kalkıp ortadaki notu söküyor. “Bunun üstünde HAKAN yazmasın artık,” diyor. “Dizilerdeki gibi bir kod adı lazım.”'],
      [N, 'Elinde boş bir yapışkan not ve kalem, sana uzatıyor. Kalemin ucu çiğnenmiş.']],
      ipucu: 'Bir şaka. Ama Deniz bundan sonra her mesajında o adı kullanacak.',
      choices: [
        { t: '“Gümüş Tilki.”', to: 'f8', set: 'kod_tilki' },
        { t: '“Spiker.” Sesini taklit et: “Biz bir aileyiz.”', to: 'f8', set: 'kod_spiker' },
        { t: '“Hakan kalsın. Adıyla anılsın.”', to: 'f8', set: 'kod_yok' }] },

    f6m: { set: 'ev', on: ['deniz'], soru: 'Matbaaya ne diyorsun?', lines: [
      [N, 'Murat’lar gidince telefonun çalıyor. Matbaa, davetiyelerin son provası için arıyor. Deniz duşta.'],
      [N, 'Adam provayı mesajla yolluyor. Kartın ortasında, altın yaldızla: “Deiz & {ad}.”'],
      [N, '“Bin iki yüz tane basıldı bile,” diyor adam. “Düzeltirsek yeniden baskı, üç bin lira, bir hafta. Kimse fark etmez ama, siz bilirsiniz.”'],
      [N, 'Banyodan Deniz’in şarkı söylediğini duyuyorsun. Bu hafta ilk kez.']],
      ipucu: 'Üç bin lira mı, bir harf mi? Deniz o harfi bir gün görecek.',
      choices: [
        { t: '“Yeniden basın. Adı doğru yazılsın.”', to: 'f7', set: 'davetiye_duzelt' },
        { t: '“Bırakın kalsın.” Deniz’e de söyleme.', to: 'f7', set: 'davetiye_hata' },
        { t: 'Deniz’e sor. Kapıyı tıklat.', to: 'f7', set: 'davetiye_sor' }] },

    f5e: { set: 'ev', mood: 'gece', soru: 'Eda’ya ne diyorsun?', lines: [
      [N, 'Annenle konuşma biter bitmez Eda arıyor. Sesinin arkasında bir otobüsün kapısı açılıp kapanıyor.'],
      ['eda', 'Hukuk bana bir liste istedi. Prim tablosu yanlışlıkla kime gittiyse, açan kimse, adını yazacakmışım. Pazartesi sabaha.'],
      ['eda', 'Sistemde görünüyor. Sarp açmış. Ben yazarsam Sarp yanar. Yazmazsam ben yanarım, çünkü kayıt bende.'],
      [N, 'Sarp’ın telefonu bu sabah senin tarafına dönük duruyordu.', 'k6_prim_al'],
      [N, 'Sarp’ın telefonunu bu sabah ona geri itmiştin. Kimse fotoğraf çekmedi; ama Sarp yine de açtı.', 'k6_sarp_koru'],
      ['eda', 'Ne yapayım? Gerçekten soruyorum. Bir kere de sen söyle.']],
      ipucu: 'Eda’nın kaydı doğruyu söylüyor. Doğrunun kimi yakacağını sen seçmiyorsun; ama Eda’nın yalnız kalıp kalmayacağını seçiyorsun.',
      choices: [
        { t: '“Doğruyu yaz Eda. Ben Sarp’ı uyarırım.”', to: 'f5f', set: 'eda_liste_dogru', guven: { eda: +1 } },
        { t: '“Pazartesiye kadar bekle. Nermin Hanım’a sorayım.”', to: 'f5f', set: 'eda_liste_bekle' },
        { t: '“Bu senin kararın Eda. Ben karışamam.”', to: 'f5f', set: 'eda_liste_yalniz' }] },

    f5f: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Eda bir süre susuyor. “Tamam,” diyor. “Sarp’a sen söyle ama. Benden duymasın.” Telefonu kapattıktan sonra Sarp’a yazıyorsun; “görüldü” çıkıyor, cevap gelmiyor.', 'eda_liste_dogru'],
      [N, 'Nermin Hanım’a mesaj atıyorsun. Cevap on dakikada geliyor: “Kimse kimseye liste vermek zorunda değil. Hukuk istiyorsa yazılı istesin.” Eda’ya iletiyorsun. “Yazılı isteyecekler,” diye yazıyor. “Ama pazartesi değil.”', 'eda_liste_bekle'],
      [N, 'Eda “Peki,” diyor ve kapatıyor. Bir saat sonra son görülmesi hâlâ o dakikada.', 'eda_liste_yalniz'],
      [N, 'Deniz salondan sesleniyor: “Kimdi?” Duvardaki notlardan biri iplikten kopup yere düşmüş.']],
      next: 'f6' }
  }
};
