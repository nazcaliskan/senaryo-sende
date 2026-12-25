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
      ['sarp', 'Turnikeden geçmeden önce takıyorum. Bir de kartımı okuturken nefesimi tutuyorum. Sen de öyle yapıyor muydun?'],
      [N, 'Yusuf bir kahve koyuyor, Sarp’ın kravatına bakıp hiçbir şey demeden uzaklaşıyor.'],
      ['sarp', 'Annem öğretmen. Babam yok. KYK’ya kırk bin borcum var. Bu terfi olmasa bu yılı çıkaramazdım.'],
      ['sarp', 'Ben bir hafta önce biliyordum. Hakan Bey söyledi. “Kimseye deme, senin için iyi bir fırsat,” dedi. Ben de demedim.'],
      [N, 'Sarp’ın kulakları kızarmış. Kahvesine hiç dokunmamış.']],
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
      [N, 'Flaş belleği avucuna bırakıyor ve elini hemen çekiyor, sanki elini yakacakmış gibi.']],
      route: [['delil_iptal', 'f1'], ['', 'f0kd']] },

    f0kd: { set: 'kafe', delil: 'iptal', lines: [
      [N, 'Pazartesi ofisten çıkarken hiçbir şey alamamıştın. Şimdi elinde iki yılın iptalleri var.']],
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
      [N, 'Kapı açılıyor ve Eda giriyor. Sarp’ı senin masanda görünce olduğu yerde duruyor; elindeki kahve bardağını sıkıyor.'],
      ['eda', 'Ne oluyor burada? Sen buraya mı geliyorsun artık? Onun masasına mı oturuyorsun?'],
      ['sarp', 'Eda, ben sadece...'],
      ['eda', 'Sen sadece bir hafta önceden biliyordun. Ben de biliyorum bunu Sarp. Bordrodan her şey geçer.'],
      [N, 'Sarp’ın kulakları kıpkırmızı. Eda sana bakıyor; kimin tarafında olduğunu senden duymak istiyor.']],
      ipucu: 'Eda da Sarp da senin yanında olmak istiyor. İkisini aynı masada tutmak kolay değil.',
      choices: [
        { t: '“Otur Eda. Sarp bize yardım ediyor.”', to: 'f3', set: 'eda_sarp_baris', guven: { sarp: +1 } },
        { t: '“Haklısın Eda. Ama bunu sonra konuşalım.”', to: 'f3', set: 'eda_sarp_sonra', guven: { eda: +1 } }] },

    f3: { set: 'sokak', on: ['hakan'], lines: [
      [N, 'Eda bir süre ayakta kalıyor, sonra Sarp’ın karşısına oturuyor. “Bir kahve borcun var,” diyor ona. Sarp ilk kez gülüyor.', 'eda_sarp_baris'],
      [N, 'Eda kahvesini alıp çıkıyor. Kapıda dönüp Sarp’a uzun uzun bakıyor.', 'eda_sarp_sonra'],
      [N, 'Sarp kravatını takıp karşıya geçiyor. Sen kafenin önünde durup onun arkasından bakıyorsun.'],
      [N, 'Tam o sırada beyaz araba otoparkın girişinde yavaşlıyor. Cam iniyor. Hakan Bey’in güneş gözlükleri kasım ayında bile takılı.'],
      ['hakan', 'Günaydın {ad}! Kahvesi güzel mi buranın? Ben hiç denemedim.'],
      ['hakan', 'Tebligat geldi bu arada, arabulucudan. Avukatın Nermin Tok’muş. Eski toprak, iyidir. Pahalıdır da.'],
      ['hakan', 'Pınar Hanım’la da konuştum, merak etme. Hakkında iyi şeyler söyledim. Gerçekten.', 'k5_ref_hakan'],
      [N, 'Cam yukarı çıkıyor ve araba rampadan aşağı iniyor. Sarp’ın biraz önce bu kapıdan çıktığını görüp görmediğini bilmiyorsun.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Pahalı ama iyi.', y: 0, cevap: 'Göreceğiz.' }, { t: '(sus)', y: 0 }, { t: 'Siz de pahalısınız.', y: -1, cevap: 'Hah!' }] }],
      next: 'f3b' },

    f3b: { set: 'sokak', soru: 'Nermin Hanım’a Sarp’ı anlatıyor musun?', lines: [
      [N, 'Telefonun çalıyor. Nermin Hanım, sabah dokuzda, selam vermeden başlıyor.'],
      [N, '“Tebligat gitti. İlk toplantı on sekizinde, Çağlayan’da. Bu arada yeni bir şey var mı? Sesinizden var gibi.”'],
      [N, 'Sarp’ın anlattıklarını düşünüyorsun: altmış sözleşme, onun kullanıcı adı, aralıkta iptal. Nermin Hanım bunu duyarsa dosyaya yazar.'],
      [N, 'Dosyaya yazılan her şey bir gün masada okunur. Sarp’ın adı da.']],
      ipucu: 'Avukatına her şeyi anlatmak seni korur. Ama kimin adını verdiğine dikkat et.',
      choices: [
        { t: '“Var. Netra kasımda aynı şeyi bir daha yapacak. Kimden duyduğumu şimdilik söylemeyeyim.”', to: 'f4', set: 'nermin_plan' },
        { t: '“Sarp Yılmaz anlattı. Kasım planını, her şeyi.”', to: 'f4', set: ['nermin_plan', 'nermin_sarp'], guven: { sarp: -1 } },
        { t: '“Yok Nermin Hanım. Sakin bir hafta.”', to: 'f4', set: 'nermin_sakla' }] },

    f4: { set: 'kafe', on: ['yusuf'], soru: 'Rıza Bey’e ne diyorsun?', lines: [
      [N, 'Nermin Hanım kısa bir sessizlikten sonra “Kaynağınızı koruyun,” diyor. “Ama tarihleri bana yazın.”', 'nermin_plan'],
      [N, 'Nermin Hanım “Yazdım,” diyor. Kalemin kâğıtta gezindiğini duyuyorsun. Sarp’ın adı artık bir dosyada.', 'nermin_sarp'],
      [N, 'Sabah Sarp’a söz vermiştin. Daha öğlen olmadı.', 'sarp_soz'],
      [N, 'Öğleden sonra Nevzat Bey son kez takım elbiseyle geliyor. Pazartesi bir lojistik firmasında işe başlıyormuş, eski maaşının yarısına.'],
      [N, '“Eşime söyledim,” diyor. “Hiç kızmadı. Dört ay boşuna taşımışım.” Defterdeki adının üstünü kendi eliyle çiziyor.'],
      [N, 'Akşama doğru kafenin sabit telefonu çalıyor. Yusuf hoparlöre alıyor. Edremit’ten, bıyıklı sesiyle Rıza Bey.'],
      [N, '“Yusuf, zincirci dört yüz yetmiş veriyor,” diyor Rıza Bey. “Peşin. Ben yaşlandım oğlum, iki hafta içinde cevap vereceğim.”'],
      ['yusuf', 'Dayı, ortağım burada. Duyuyor.', 'k5_ortak_evet'],
      [N, 'Yusuf sana bakıyor. Telefon hâlâ hoparlörde, Rıza Bey öbür uçta öksürüyor.']],
      ipucu: 'Rıza Bey bir ses duymak istiyor. O ses senin olabilir.',
      choices: [
        { t: '“Rıza Bey, bize bir ay verin. Kaporayı getiririz.”', to: 'f5', set: 'kafe_sure', guven: { yusuf: +1 }, if: '!k5_ortak_hayir' },
        { t: 'Yusuf’un omzuna dokun, bir şey deme. Bu onun dayısı.', to: 'f5', set: 'kafe_sus' }] },

    f5: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Rıza Bey bir süre susuyor. “Bir ay,” diyor sonunda. “Kaporasız olmaz ama. Elli bin.” Telefon kapanıyor.', 'kafe_sure'],
      [N, 'Yusuf “Bir ay,” diye tekrar ediyor ve takvime kırmızı kalemle bir daire çiziyor.', 'kafe_sure'],
      [N, 'Yusuf telefonu kapatıyor. “İki hafta,” diyor, sana değil, tezgâha.', 'kafe_sus'],
      [N, 'Pınar Hanım’dan bir mail geliyor: genel müdürle ikinci bir görüşme ayarlanmış. Gelecek hafta perşembe.']],
      next: 'f5b' },

    f5b: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Annene ne diyorsun?', lines: [
      [N, 'Cuma akşamı saat sekizde annen arıyor. Arkada televizyon kapalı; demek baban da dinliyor.'],
      ['anne', 'Bileziklerin yerini bulduk mu kuzum? Bozdurdun mu?', 'bilezik_al'],
      ['anne', 'Bilezikler hâlâ çekmecemde. Ne zaman istersen gönderirim, haberin olsun.', 'bilezik_ret'],
      ['anne', 'Teyzen her gün arıyor. “Selin’e söyleyelim mi,” diyor. Ben de “Kendi söyler,” dedim. Söyleyecek misin?', '!anne_bilir'],
      ['anne', 'Babanla konuştuk. Fırat’a mı gideceksin, o kafeye mi? Baban kafeyi sordu. İlk kez bir şey sordu.', 'anne_bilir'],
      [N, 'Deniz yanında, yapışkan notları sayıyor. Telefonun hoparlörü açık; annen bunu bilmiyor.']],
      ipucu: 'Annen sana bir şey soruyor. Aslında babanın sorusunu soruyor.',
      choices: [
        { t: '“Anne, babama söyle: henüz bilmiyorum ama yanlış bir şey imzalamayacağım.”', to: 'f6', set: 'anne_baba_soz', guven: { anne: +1 } },
        { t: '“Anne, şimdi değil. Bu hafta çok yoğun.”', to: 'f6', set: 'anne_kisa' }] },

    f6: { set: 'apartman', sure: 10, soru: 'Murat’a ne diyorsun?', lines: [
      [N, 'Cumartesi sabahı kapı çalıyor. Cevdet Bey, yanında oğlu Murat ve Murat’ın nişanlısı. Nişanlının elinde bir metre.'],
      [N, '“Kusura bakma,” diyor Cevdet Bey. “Bir ölçü alacaklarmış, mobilya için.” Gözünü kaçırıyor.'],
      [N, 'Murat salonda duvarları ölçmeye başlıyor. Deniz’in yapışkan notlarına bakıp gülüyor: “Burada dedektiflik mi yapıyorsunuz?”'],
      [N, 'Nişanlısı mutfağı ölçerken “Buzdolabı sığmaz bu köşeye,” diyor, sanki ev zaten onlarınmış gibi.']],
      ipucu: 'Murat’a nasıl davrandığın, Cevdet Bey’in sana nasıl davranacağını belirler.',
      choices: [
        { t: '“Buyurun, rahat ölçün. Çay koyayım mı?”', to: 'f7', set: 'murat_kibar', varsayilan: true },
        { t: '“Kontrat haziranda bitiyor Murat. Şimdi değil.”', to: 'f7', set: 'murat_sinir' }] },

    f7: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Cevdet Bey çıkarken sana dönüp göz kırpıyor. Murat’a senin işsiz olduğunu söylememiş belli ki.', 'cevdet_bilir'],
      [N, 'Murat çıkarken kapıyı biraz sert kapatıyor. Cevdet Bey merdivende bir an duraksıyor.', 'murat_sinir'],
      [N, 'Akşam Deniz duvarın başında. Yeni notlar yazıp yapıştırıyor, sen de söylüyorsun.'],
      [N, '“İlan, dört Kasım.” Deniz yapıştırıyor.', 'delil_ilan'],
      [N, '“Vapur. Yirmi dört dakika.” Deniz bunu kırmızı kalemle yazıyor.', 'k4_kayit_ac'],
      [N, '“Prim tablosu. Hakan en üstte.” Deniz bu notu ortadaki boşluğa yapıştırıyor ve bir adım geri çekiliyor.', 'k6_prim_al'],
      [N, '“Kasım planı: yirmi yedi, otuz, brüt, aralık.” Deniz dört ok çiziyor.', 'g6_plan_tam'],
      ['deniz', 'Pazartesi Fırat’ın genel müdürüyle görüşeceksin. Yusuf’un dayısı da bir ay dedi. Sen hangisini istiyorsun?']],
      ipucu: 'Henüz karar vermek zorunda değilsin. Ama Deniz senin ne istediğini bilmek istiyor.',
      choices: [
        { t: '“Fırat. Düzenli bir iş, düzenli bir maaş.”', to: 'f8', set: 'secim_firat', adim: 'm6_duvar.duvar' },
        { t: '“Kafe. Biliyorum, delilik. Ama kafe.”', to: 'f8', set: 'secim_kafe', guven: { yusuf: +1 }, adim: 'm6_duvar.duvar' },
        { t: '“Bilmiyorum Deniz. Gerçekten bilmiyorum.”', to: 'f8', set: 'secim_yok', guven: { deniz: +1 }, adim: 'm6_duvar.duvar' }] },

    f8: { set: 'apartman', on: ['cevdet'], lines: [
      [N, 'Deniz “Fırat,” diye tekrar ediyor ve duvarın sağ köşesine bir not yapıştırıyor.', 'secim_firat'],
      [N, 'Deniz gülüyor. “Delilik,” diyor. “Ama ben iç mimarım, delilik benim işim.”', 'secim_kafe'],
      [N, 'Deniz yanına oturup başını omzuna koyuyor. “O zaman bilmeyelim biraz,” diyor.', 'secim_yok'],
      [N, 'Pazar gecesi kapı bir kez daha çalıyor. Cevdet Bey, tek başına, elinde bir kavanoz çam balıyla.'],
      ['cevdet', 'Murat’ın adına özür dilerim. Gençler acele eder. Ben de ederdim.'],
      [N, '“Haziran zor bir ay,” diyor balı uzatırken. “Ağustosa kadar kalabilirsiniz. Murat’a ben söylerim. Ama bu aramızda.”'],
      [N, 'Pazartesi sabahı kapı çalıyor. Cevdet Bey elinde bir zarfla duruyor. Postacı sen yokken getirmiş, o imzalayıp almış.'],
      [N, 'Zarfın üstünde Beşiktaş Noterliği’nin mührü var. Gönderen: Av. Kerem Sayın, Netra Ödeme Sistemleri vekili.'],
      ['cevdet', 'Noterden gelen zarf hayırlı olmaz. Ama açmadan da bilemezsin.']],
      son: true, gelecek: 'Zarfın içinde bir ihtarname var. Netra seni ilk kez yazılı olarak suçluyor.' }
  }
};
