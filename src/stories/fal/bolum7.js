import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 7: "İlk Hayır"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Perşembe. Bir haftanın hayırları. Kaan sana "Orta" diyor. Nurhan Hoca çarşambayı hatırlamıyor. Ece'nin babası kolileri açtı.
// Okulun bodrumundaki arşiv: 1974'ün asıl programı (çizik yok, "Fotoğraflar: Leman Sarraf"), yanık kenarlı üç kız fotoğrafı,
// kulis negatifi. Köpük: amca hastanede. Anneannenin yeleğinde en üst gümüş düğme eksik. İskelede büyüsüz ateş; Kaan:
// "Seni seviyorum, Orta." Gece Nermin çizgiyi geçer ve düşer.
// Mekânlar: sokak (yokuş, iskele), okul, mahzen (okulun arşivi), kafe (Köpük), bahce (Nermin'in bahçesi).
// Okunan önceki bayraklar: k3_ece_*, k5_arda_*, k5_hoca_*, k6_kaan_*, k6_anne_*, hocaya_okudu.
// Büyük kararlar:
//   k7_lale_acima / k7_lale_ofke                     kulis negatifini görünce (h3b)
//   k7_kaan_opucuk / k7_kaan_bekle / k7_kaan_hayir   iskelede "Seni seviyorum, Orta" (h6b)
// Küçük bayraklar: nermine_el (8. bölümde okunur).
// Mini oyunlar: h3ara arşiv (ara) · h2sohbet Ece yazıyor (sohbet) · h7 süreli karar.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum7 = {
  start: 'h0',
  onceki: [
    ['Kaan her şeyi anlattı: adını ve doğum gününü o kadına o vermiş, provada ışıkları o söndürmüş.'],
    ['Kaan’ı affettin.', 'k6_kaan_affet'],
    ['Kaan’ı affetmedin.', 'k6_kaan_kiz'],
    ['Anneanneni koluna girerek fırına kadar indirdin.', 'k6_anne_indir'],
    ['Anneannen yokuşun yarısına kendi başına indi.', 'k6_anne_birak'],
    ['Hayırın geri geldi. Karşılığında Kaan senin adını verdi.']],
  gorevler: [
    { id: 't7_hayir', ad: 'İlk hayır', alt: 'Hayırın geri geldi. Şimdi doğru yere söyle. Bir de Leman Sarraf kim, öğren.',
      adimlar: [{ id: 'arsiv', ad: 'Arşivi tara' }, { id: 'ece', ad: 'Ece’yle yazış' }, { id: 'yelek', ad: 'Anneannenin yeleğine bak' },
        { id: 'ates', ad: 'İskeledeki ateşe git' }],
      gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor · ipucu: gümüş bir düğme bir kapıyı açabilir.' } }],
  nodes: {
    h0: { set: 'mahzen', soguk: true, lines: [
      [N, 'Bodrum karanlık. Tavanda tek bir ampul sallanıyor.'],
      [N, 'Rafların arasında üstünde “1974” yazan bir karton kutu. Elli yıllık toz, bantı hiç kesilmemiş.'],
      [N, 'Bir el bantı kesiyor. İçinden yanık kenarlı bir fotoğraf düşüyor.']],
      next: 'h1' },

    h1: { set: 'sokak', bolum: 'Bölüm 7 · İlk Hayır', on: ['kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Perşembe sabahı. Annen “Kahvaltı?” diyor. “Hayır” diyorsun. Annen şaşırıyor, sen gülüyorsun.'],
      [N, 'Simitçi “Susamlı mı?” diyor. “Hayır, sade.” Simitçi simidi bedavaya veriyor: “Hayır diyen müşteriye bedava. Bu hafta kimse demedi.”'],
      [N, 'Kaan yokuşun başında bekliyor. Seni görünce bir şey söyleyecek, adında takılıyor.'],
      ['kaan', 'Günaydın, Orta.'],
      [N, 'Herkesin adını söyleyebiliyor. Ece’yi, Defne’yi, simitçiyi. Bir tek seninkini değil.'],
      ['kaan', 'Her gece yatmadan önce “İyi geceler” deyip adını söylerdim. Kimse duymazdı. Şimdi o da yok.'],
      [N, 'Kaan senden bir adım geride yürüyor. Salı günü merdivende söylediklerin aranızda duruyor.', 'k6_kaan_kiz']],
      ipucu: 'Kaan senin için bir kelime verdi. Ona ne vereceksin?',
      choices: [
        { t: '“Adımı geri alacağız. Cumartesi.”', to: 'h1b', guven: { kaan: +1 }, set: 'adimi_geri' },
        { t: '“Orta da güzel. Bana yakışıyor.”', to: 'h1b', guven: { kaan: +1 } },
        { t: '“Bana sormadan verdin, Kaan.”', to: 'h1b', guven: { kaan: -1 }, set: 'kaana_sitem' }] },

    h1b: { set: 'sokak', on: ['kaan'], lines: [
      ['kaan', 'Cumartesi. Kelimesi kelimesine.', 'adimi_geri'],
      ['kaan', 'Biliyorum. Bir daha sormadan bir şey vermeyeceğim. Ama bunu yine verirdim.', 'kaana_sitem'],
      [N, 'Kaan gülüyor. İlk defa yanında yürüyor; kolu koluna değiyor.', '!kaana_sitem'],
      [N, 'Okulun kapısında Defne bekliyor. Kurdelesinin ucunda üç anahtar sallanıyor.'],
      ['defne', 'Dekor, kostüm, arşiv. Gösteri sorumlusunun anahtarları. Öğleden sonra bodruma iniyoruz.']],
      next: 'h1c' },

    h1c: { set: 'okul', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Koridorda Ece önünü kesiyor. Gözleri uykusuz ama gülüyor.'],
      ['ece', 'Duydum. Simitçi herkese anlatıyor. Bana da hayır de. Bir kere. Duymak istiyorum.'],
      [N, 'Sınıfın kapısında birkaç kişi duruyor. Ece kollarını kavuşturmuş, bekliyor.'],
      ['ece', 'Soruyorum: bu akşam iskeleye gelmeyecek misin?']],
      ipucu: 'Bir haftalık bir sessizlikten sonra ilk hayırlar oyun gibi. Ama Ece’nin sorusu gerçek.',
      choices: [
        { t: '“Hayır, gelmeyecek değilim. Geleceğim.”', to: 'h1d', guven: { ece: +1 } },
        { t: '“Hayır.” Sadece bu.', to: 'h1d', guven: { ece: -1 }, set: 'ece_hayir' }] },

    h1d: { set: 'okul', on: ['ece'], lines: [
      [N, 'Ece bir saniye bakıyor, sonra kahkahayı basıyor. “Hayır, gelmeyecek değilim” diyor taklit ederek. “Şu cümleye bak.”', '!ece_hayir'],
      [N, 'Ece’nin yüzü bir an düşüyor. Sonra gülüyor. “Tamam” diyor. “Hayır demeyi özlemişsin. Ama ben yine de bekleyeceğim.”', 'ece_hayir'],
      [N, 'Zil çalıyor. Ece sınıfa koşarken bağcığının yarısı ayakkabısından sarkıyor.']],
      next: 'f7nobet' },

    // Eklenen sahne (gündelik komedi): sınıf başkanı nöbeti sana yıkmak istiyor.
    f7nobet: { set: 'okul', on: [], soru: 'Nöbete ne diyeceksin?', lines: [
      [N, 'Sınıfa girer girmez sınıf başkanı önüne bir liste uzatıyor. Bu haftaki tahta nöbeti yine senin adının yanına yazılmış.'],
      [N, 'Geçen hafta da sen tutmuştun. Ondan önceki hafta da. Kimse sana sormamıştı, sen de bir şey diyememiştin.'],
      [N, 'Başkan kalemi uzatıyor. “İmzala, sen zaten hep tutuyorsun” diyor.'],
      [N, 'Arka sıradakiler sırıtıyor. Bu sabah simitçiden beri ağzında bir kelime var.']],
      ipucu: 'İlk gerçek hayır küçük bir şeye de söylenebilir.',
      choices: [
        { t: '“Hayır. Bu hafta sırası gelen tutsun.”', to: 'f7nobet2', set: 'f7_nobet_hayir' },
        { t: 'Gülüp imzala. Bir hafta daha, ne olacak.', to: 'f7nobet2', guven: { ece: -1 } }] },

    f7nobet2: { set: 'okul', on: [], lines: [
      [N, 'Başkanın ağzı açık kalıyor. Listeye bakıyor, kalemi bir sonraki ada götürüyor. Arka sıradan biri yavaşça alkışlıyor.', 'f7_nobet_hayir'],
      [N, 'İmzalıyorsun. Ece arka sıradan sana bakıp başını iki yana sallıyor: hayırın geri geldi, harcamıyorsun.', '!f7_nobet_hayir'],
      [N, 'Sırana oturunca kalbin hâlâ hızlı. Bir liste, bir kalem, tek bir kelime. Bir haftadır böyle bir şeyi yapamıyordun.', 'f7_nobet_hayir'],
      [N, 'Nurhan Hoca içeri giriyor ve sınıf susuyor.']],
      next: 'h2' },

    h2: { set: 'okul', on: ['hoca', 'ece'], lines: [
      [N, 'Matematik dersi. Nurhan Hoca tahtaya bir türev yazıyor, sonra sana dönüyor.'],
      ['hoca', 'Dün sana bir şey mi anlattım? Defterimde senin adın yazıyor. Neden yazdığımı hatırlamıyorum.', 'hocaya_okudu'],
      ['hoca', 'Defteri okudun mu? Okuduysan yarın bana anlatırsın. Ben okuyamam.', '!hocaya_okudu'],
      [N, 'Tahtanın köşesine yeni bir dize yazıyor, kendi kendine: “Bisiklet zili değil, bir ıslık; kimin ıslığı, bilmem.”'],
      [N, 'Ece arka sırada. Telefonu sıranın altında, ekranı açık. Gözleri kıpkırmızı.']],
      next: 'h2c' },

    h2c: { set: 'okul', on: ['hoca'], soru: 'Hoca’ya Rıza’yı anlatacak mısın?', lines: [
      [N, 'Zil çalınca Hoca seni kapıda durduruyor. Cep defterini açıp bir satırı gösteriyor. Kendi el yazısı: “Rıza.”'],
      ['hoca', 'Bunu ben yazmışım. Dün. Kim bu? Sen biliyor musun?'],
      [N, 'Kartpostallar. Bisiklet. Islık. Kırk yıl önce unutmak için dilediği ad.'],
      ['hoca', 'Biliyorsan söyleme. Biliyorsan söyle. İkisini de istiyorum, bak. Bu yaşta.']],
      ipucu: 'Döküm unutturur. Ama bir ad bir kere yazıldıysa geri gelmek ister.',
      choices: [
        { t: '“Bisikletle gelir, ıslık çalardı. Her yıl size kart yolluyor.”', to: 'h2d', guven: { anne: +1 }, set: 'hocaya_riza' },
        { t: '“Bilmiyorum hocam.” Defteri kapat.', to: 'h2d', guven: { kaan: +1 } }] },

    h2d: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Hoca gözlüğünü çıkarıyor. Bir şey hatırlamıyor, ama yüzü bir şey hatırlamış gibi. “Islık” diyor. “Peki.”', 'hocaya_riza'],
      [N, 'Hoca defteri cebine koyuyor. “Unutmak kolay” diyor. “Neyi unuttuğunu bilmemek zor.”', '!hocaya_riza'],
      [N, 'Telefonun titriyor. Ece yazıyor.']],
      next: 'h2sohbet' },

    // Mini oyun (sohbet): Ece yazıyor.
    h2sohbet: { set: 'okul', on: ['ece'], lines: [
      [N, 'Telefonun titriyor. Ece, iki sıra arkadan.']],
      ipucu: 'Ece’nin babası bir şeyi zorluyor. Ece’yi zorlamadan dinle.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Ece arka sıradan yazıyor.', akis: [
        ['ece', 'babam dün gece kolileri açtı'],
        ['ece', 'ece kırılır yazan koliyi de. içinde annemin fincanları vardı. biri kırık'],
        { secenek: [
          { t: 'Mert’in kalesi?', y: 1, cevap: [['ece', 'ona dokunmadı. kıyamadı']], sonuc: 'iyi' },
          { t: 'Baban iyi mi?', y: 0, cevap: [['ece', 'değil. sabah annemin yanına gidecekti']] },
          { t: 'Sonra konuşalım.', y: -1, cevap: [['ece', 'tamam']] }] },
        ['ece', 'depo doluydu. otoyolun girişinde benzini bitti'],
        ['ece', 'bu evde bir şey var ben deliriyorum dedi'],
        { secenek: [
          { t: 'Bu akşam ateşe gel.', y: 1, cevap: [['ece', 'gelirim. defne de geliyormuş']], sonuc: 'iyi' },
          { t: 'Yeter deme daha.', y: -1, cevap: [['ece', 'demiyorum. daha değil']] }] },
        ['ben', 'Buradayım.']] },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'h2b', sonuc: 'iyi', adim: 't7_hayir.ece', guven: { ece: +1 } },
        { t: 'Telefonu kapattın.', to: 'h2b', guven: { ece: -1 } }] },

    h2b: { set: 'okul', on: ['defne', 'ece', 'kaan'], soru: 'Bodruma kim inecek?', lines: [
      [N, 'Öğle arası. Defne, Ece ve Kaan pervazın önünde toplanmış. Defne’nin kurdelesindeki üç anahtar tıkırdıyor.'],
      [N, 'Ellerin tebeşir tozu içinde. Teneffüs boyunca tahtayı sildin.', '!f7_nobet_hayir'],
      ['defne', 'Bodruma üç kişi inebilir. Merdiven dar, ampul tek. Bu kişi ve sen. Bir kişi daha.'],
      ['ece', 'Ben gelirim. Fotoğraflara bakmak istiyorum. Annemin fincanları kırıldı, bari eski bir şey sağlam kalsın.'],
      ['kaan', 'Ben gelmeliyim. O kadın benim kapımı çaldı. Yüzünü görmem lazım.'],
      [N, 'Defne ikisine birden bakıyor, sonra sana. Kronometresini çıkarıyor; karar için on saniye veriyor gibi.'],
      [N, 'Ece’nin gözleri kırmızı, Kaan’ın yakası içe kıvrık. İkisi de hayır cevabına hazır.']],
      ipucu: 'Bir hafta sonra ilk kez hayır diyebiliyorsun. Kime diyeceksin?',
      choices: [
        { t: '“Ece gelsin. Kaan, sen kapıda bekle.”', to: 'h3', set: 'arsiv_ece', guven: { ece: +1, kaan: -1 } },
        { t: '“Kaan gelsin. Ece, sen bu akşama sesini sakla.”', to: 'h3', guven: { kaan: +1, ece: -1 } }] },

    h3: { set: 'mahzen', on: ['defne', 'kaan', 'ece?arsiv_ece'], lines: [
      [N, 'Kaan merdivenin başında, kapının eşiğinde bekliyor. Ona hayır dedin ve buna gülüyor; bir hafta önce bunu diyemezdin.', 'arsiv_ece'],
      [N, 'Öğleden sonra bodrumun kapısında “Girmeyiniz / Arşiv” yazıyor. Defne üçüncü anahtarı çeviriyor.'],
      [N, 'Raflarda eski gösterilerin kutuları. 1989’un afişi duvarda: “Sahne tasarımı ve fotoğraflar, L. S. Misafir sanatçı.”'],
      ['defne', 'L. S. Leman Sarraf. Babaannemin fotoğrafındaki kenardaki kız.'],
      [N, 'Kaan bir rafın önünde duruyor. Elinde kutuyu tutuyor: “1974.” Bantı elli yıldır kesilmemiş.']],
      next: 'h3ara' },

    // Mini oyun (ara): arşiv.
    h3ara: { set: 'mahzen', on: ['defne', 'kaan'], lines: [
      [N, 'Kutuyu açıyorsunuz. Toz havada asılı kalıyor. Kutunun etrafında ne varsa bakmak lazım.']],
      ipucu: 'Fotoğrafçının kendi fotoğrafı hiç yoktur. Ya da çok iyi saklanmıştır.',
      oyun: { tur: 'ara', soru: 'Arşivde 1974’ten ne kalmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandik', ad: '1974 kutusu', t: 'Basamaktaki kutunun dibinde asıl program. “Kapanış şarkısı: Saniye ve Nermin. Fotoğraflar: Leman Sarraf.” Hiçbir adın üstü çizili değil.' },
          { yer: 'sol_raf', ad: 'Korkuluğun dibi', t: 'Korkuluğun dibinde kenarı yanık bir fotoğraf. Üç kız, tam. Arkasında: “Bir kere de ben olayım. L.”' },
          { yer: 'sag_raf', ad: 'Taş duvarın oyuğu', t: 'Taş duvarın oyuğunda bir film rulosu. Işığa tutunca tek kare: kulis aynasının önünde ağlayan bir kız. Avucunda zincirli küçük bir cezve.' },
          { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altında eriyip yere akmış eski bir mum. Bodrumda elektrik kesilirmiş.' },
          { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Taşın üstünde Defne’nin kurdelesinden bir iplik.' }],
        sonucMetni: { tamam: 'Bir program, bir fotoğraf, bir negatif. Leman hep kadrajın dışındaydı. Bir kere kendini çekmiş.', eksik: 'Ampul cızırdayıp sönüyor. Elinde ne varsa onunla çıkıyorsunuz.' } },
      choices: [
        { t: 'Arşivi taradın.', to: 'h3b', sonuc: 'tamam', adim: 't7_hayir.arsiv', delil: ['program_1974', 'negatif'], set: 'arsiv_tam' },
        { t: 'Programı alıp çıktın.', to: 'h3b', delil: 'program_1974', guven: { defne: +1 } }] },

    h3b: { set: 'mahzen', on: ['defne', 'kaan', 'ece?arsiv_ece'], soru: 'Leman için ne hissediyorsun?', lines: [
      [N, 'Asıl programda kimsenin adı çizili değil. Anneannenin evindeki programdaki kurşun kalem çiziğini biri sonradan, bir evde atmış.'],
      [N, 'Negatifi ampule tutuyorsun. Kulis aynası. Ağlayan bir kız, kendi fotoğrafını kendisi çekmiş. Avucunda zincirli bir gümüş cezve.', 'arsiv_tam'],
      [N, 'Yanık fotoğrafta üç kız. Leman Saniye’ye bakıyor, Saniye Nermin’e, Nermin kameraya. Kimse Leman’a bakmıyor.', 'arsiv_tam'],
      ['defne', 'Bir kere de ben olayım. Bu kişi bu cümleyi biliyor.'],
      ['kaan', 'Bu kız benim kapımı çalan kadın. Elli yıl önce.'],
      ['ece', 'Hiç kimse ona bakmıyor. Fotoğrafta bile.', 'arsiv_ece'],
      [N, 'Defne fotoğrafı elinden bırakmıyor. Kendi yüzünü, kendi dileğini, on altı yaşındaki bir kızın yüzünde görüyor.']],
      ipucu: 'Elli yıl önce kimsenin bakmadığı bir kız. Bugün herkesin kelimesini saklayan bir kadın.',
      choices: [
        { t: '“Kimse ona bakmamış. Elli yıl.”', to: 'h3c', set: 'k7_lale_acima', guven: { defne: +1 },
          buyuk: 'Kuliste ağlayan Leman’a acıdın.' },
        { t: '“Ağladı diye herkesin kelimesini çalmaz insan.”', to: 'h3c', set: 'k7_lale_ofke', guven: { kaan: +1 },
          buyuk: 'Leman’a öfkelendin. Ağlamak onu affettirmiyor.' }] },

    h3c: { set: 'mahzen', on: ['defne', 'kaan'], lines: [
      ['defne', 'Bu kişiye de kimse bakmadı. Ama bu kişi kimsenin kelimesini almadı. Yalnızca... bir salonu.', 'k7_lale_acima'],
      [N, 'Defne negatifi bir mendile sarıp sana veriyor. Bir yara sarar gibi.', 'k7_lale_acima'],
      ['kaan', 'Haklısın. Ben de ağladım o gece. Kimsenin kelimesini almadım. Yalnızca adını verdim.', 'k7_lale_ofke'],
      [N, 'Kaan negatifi kutuya geri koymak istiyor. Defne elinden alıp sana veriyor.', 'k7_lale_ofke'],
      [N, 'Ampul sönüyor. Merdivenden çıkarken bir şey kulağında: bodrumun kapısının yanında biri ıslık çalıyor. Sonra sessizlik.']],
      next: 'h3d' },

    h3d: { set: 'okul', on: ['defne'], soru: 'Fotoğrafı kime vereceksin?', lines: [
      [N, 'Bodrum kapısının önünde kimse yok. Yerde bir bisiklet zili. Eski, paslı.'],
      ['defne', 'Bu yanık fotoğrafı babaanneme göstermek istiyorum. Üç kız. Tam. İlk defa.'],
      ['defne', 'Ama belki senin anneannene göstermek daha doğru. Ona hiç kimse göstermedi.'],
      [N, 'Fotoğraf avucunda. Üç kızın yüzü yanık kenarın arasında gülüyor; biri kameranın arkasından bakıyor.']],
      ipucu: 'Elli yıllık bir fotoğraf iki evden birine gidecek.',
      choices: [
        { t: '“Babaannene götür.”', to: 'f7islik', guven: { defne: +1 }, set: 'foto_nermine' },
        { t: '“Ben anneanneme götüreyim.”', to: 'f7islik', guven: { anne: +1 } }] },

    // Eklenen sahne (gizem): okul kapısında ıslık çalan bisikletli adam.
    f7islik: { set: 'okul', on: ['defne'], soru: 'Bisikletliye ne yapacaksın?', lines: [
      [N, 'Okulun bahçesine çıktığınızda ıslığı yeniden duyuyorsun. Kapının önünde yaşlı bir adam, eski bir bisikletin yanında.'],
      [N, 'Öğretmenlerin posta kutusuna bir kartpostal bırakıyor. Bisikletinin zili yok; zilin yeri boş.'],
      [N, 'Bodrum kapısının önünde bulduğun paslı zil cebinde. Defne de duymuş; kurdelesindeki anahtarları avucuna alıp susturuyor.'],
      [N, 'Adam bisikletine biniyor. Islığı Nurhan Hoca’nın tahtaya yazdığı dizedeki gibi: bir zil değil, bir ıslık.']],
      ipucu: 'Bir kartpostal kırk yıldır aynı kapıya geliyor. Getireni ilk kez görüyorsun.',
      choices: [
        { t: 'Arkasından koş: “Amca, zilin!”', to: 'f7islik2', set: 'f7_riza' },
        { t: 'Posta kutusuna git, kartpostala bak.', to: 'f7islik2', guven: { anne: +1 } }] },

    f7islik2: { set: 'okul', on: ['defne'], lines: [
      [N, 'Adam frene basıyor. Zili avucunda görünce yüzü değişiyor; kırk yıl önce kaybettiği bir şeyi görmüş gibi.', 'f7_riza'],
      [N, 'Zili alıp cebine koyuyor. “Nurhan’a söyleme” diyor. “Hatırlamasın. Ben hatırlıyorum, o yeter.” Sonra ıslık çalarak gidiyor.', 'f7_riza'],
      [N, 'Kartpostalda bir vapur fotoğrafı var. Arkasında kısa bir satır: “Bu yıl da geçtim kapının önünden. Islık çaldım. R.”', '!f7_riza'],
      [N, 'Pul yok, damga yok. Kırk yıldır elle getiriliyormuş.', '!f7_riza'],
      [N, 'Kartpostalı posta kutusuna geri bırakıyorsun. Yarın Hoca onu okuyacak ve kimden geldiğini yine bilmeyecek.', '!f7_riza'],
      [N, 'Islık köşede kayboluyor. Cebin hafifliyor; paslı zilin ağırlığı gitmiş.', 'f7_riza']],
      next: 'h4' },

    h4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Defne fotoğrafı bir mendile sarıyor. “Bu akşam” diyor. “Babaannem pencereden bakarken önüne koyacağım.”', 'foto_nermine'],
      [N, 'Köpük’ün camına bir kâğıt asılmış: “Bu akşam iskelede ateş. Büyüsüz. Herkes davetli.”'],
      [N, 'Kapının yanındaki masa boş. Kırk yılda ilk kez. Nişanlı amca gelmemiş.'],
      ['arda', 'Kalbi. Sabah hastaneye kaldırdılar. Babaannemin bildiği adam. Hâlâ yeter demedi.'],
      ['arda', 'Pirinç beklemeyi sever ama insan beklemekten ölür.'],
      [N, 'Arda pirinç cezveyi tezgâhın arkasında bir bezle siliyor. Kırmızı kurdeleyi düzeltiyor.'],
      ['arda', 'Perşembe yürüyüşümüz vardı. Herkesin ateşi oldu. Kızma.', 'k5_arda_evet'],
      ['arda', 'Ece gelecek mi? Gelir mi sence?', 'k5_arda_ece']],
      next: 'h4b' },

    h4b: { set: 'kafe', on: ['arda'], soru: 'Arda’ya ne diyeceksin?', lines: [
      [N, 'Arda tezgâhın altından bir defter çıkarıyor. Kapağında babaannesinin adı: Hatçe. Sayfalarda kahve lekeli tarihler.'],
      ['arda', 'Babaannem her pirinç dileğini buraya yazardı. Kim, ne, ne zaman. Amcanınki kırk yıl önce. Ece’ninki geçen cumartesi.'],
      ['arda', 'Bu akşam ateşte bir şey olacak. Bilmiyorum ne. Ama pirinç soğuk duruyor. Hiç böyle durmamıştı.'],
      [N, 'Pirinç cezvenin sapındaki kırmızı kurdele gevşemiş. Arda onu sıkıştırmaya çalışıyor, parmakları kayıyor.'],
      ['arda', 'Ece yeter derse ne kaybedecek, biliyor musun? Söylemediği en önemli kelimeyi. Yedinciyi. Sana olanı.']],
      ipucu: 'Arda Ece’yi korumak istiyor. Ama korumak bazen susmaktır.',
      choices: [
        { t: '“Ece o kelimeyi söyleyecek. Yeter’den önce.”', to: 'f7simit', guven: { arda: +1, ece: +1 } },
        { t: '“Bu Ece’nin işi, Arda. Bizim değil.”', to: 'f7simit', guven: { arda: -1, anne: +1 } }] },

    // Eklenen sahne (yan karakter): simitçinin arabası yokuşta kalıyor.
    f7simit: { set: 'sokak', on: [], soru: 'Simitçiye yardım edecek misin?', lines: [
      [N, 'Sahil yolundan yokuşa saparken simitçinin arabası tam dönemeçte kalmış. Tekerleğin biri çıkmış, tepsiler yamulmuş.'],
      [N, 'Simitçi tekerleği bir eliyle tutuyor, öbür eliyle tezgâhı. Yokuş yukarı tek başına itemiyor.'],
      [N, 'Yanından geçen iki adam başlarını çevirip yürüyor. Bir kedi kaldırıma düşen simidi kapıp kaçıyor.'],
      [N, '“Hayır diyen müşteri!” diye sesleniyor sana. “Bir el atar mısın? Yoksa yine hayır mı?”']],
      ipucu: 'Bugün herkese hayır diyebiliyorsun. Ama her soruya değil.',
      choices: [
        { t: 'Arabanın arkasına geç, birlikte yokuşa it.', to: 'h5', set: 'f7_simit' },
        { t: '“Bugün hayır, abi. Anneannem bekliyor.”', to: 'h5', guven: { anne: +1 } }] },

    h5: { set: 'sokak', on: ['anne'], soru: 'Anneannene Leman’ı soracak mısın?', adim: 't7_hayir.yelek', lines: [
      [N, 'Simitçiyle arabayı fırının önüne kadar itiyorsunuz. Kolların susam içinde. Simitçi “Akşama bekle beni” diyor, neden demiyor.', 'f7_simit'],
      [N, 'Simitçi arkandan gülüyor: “Bu hafta ikinci hayır!” Eve erken varıyorsun.', '!f7_simit'],
      [N, 'Evin önünde anneannen basamakta oturuyor, kucağında annesinin yeleği. İğneyle bir düğmeyi sağlamlaştırıyor.'],
      [N, 'En üstteki gümüş düğme yok. İpliği makasla kesilmiş, düzgünce.'],
      ['anne', 'Pazar gecesi gazinoya giydin. Biri yakana dokundu mu?'],
      [N, 'Lâl Hanım’ın soğuk parmakları. Yakan.'],
      ['anne', 'Gümüş düğme gümüşe gider. Annem öyle derdi. Kapı açar.'],
      [N, 'Cebindeki negatif ağırlaşıyor. Leman’ın adı ağzının ucunda.', 'arsiv_tam']],
      ipucu: 'Anneannen elli yıldır bir adı söylemiyor. Sen söylersen o da söyleyebilir.',
      choices: [
        { t: '“Leman Sarraf kim, anneanne?”', to: 'h5b', guven: { anne: +1 }, set: 'anneye_leman' },
        { t: 'Sorma. Yeleği al, “Ben dikerim” de.', to: 'h5b', guven: { anne: +1 } }] },

    h5b: { set: 'sokak', on: ['anne'], lines: [
      ['anne', 'Fotoğrafları o çekerdi. Bir kere de ben olayım derdi. Biz gülerdik. Gülmemeliydik.', 'anneye_leman'],
      ['anne', 'Gösteri gecesi kuliste ağladı. Kimse yanına gitmedi. Ben de gitmedim. Nermin’le şarkıya çalışıyorduk.', 'anneye_leman'],
      [N, 'Anneannen iğneyi yeleğe saplayıp bırakıyor. Gözlüğünü hırkasının ucuyla siliyor.', 'anneye_leman'],
      [N, 'Anneannen iğneyi sana veriyor. Elleri titriyor; senin ellerin titremiyor.', '!anneye_leman'],
      ['anne', 'Cumartesi giyeceksin. Bütün düğmeleri ilikle. Kaçmak gerekirse diye son düğme açıktı. Artık kaçmak yok.']],
      next: 'h5c' },

    h5c: { set: 'sokak', mood: 'gece', on: ['anne'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'Annen işten erken gelmiş. Kapıda ceketini çıkarırken seni görüyor. “Bu akşam evde kalıyorsun” diyor. “Bir haftadır her gece dışarıdasın.”'],
      [N, 'Bir hafta önce bu cümleye “tamam”dan başka bir şey diyemezdin.'],
      ['anne', 'Kızım, bırak gitsin. Bu gece iskelede arkadaşları var. Ben de giderdim.'],
      [N, 'Annen anneannene bakıyor. “Sen mi diyorsun bunu?” diyor. “Bana on altımda sokak lambasından öteye izin vermezdin.”']],
      ipucu: 'Hayırın geri geldi. Ama her hayır aynı hayır değil.',
      choices: [
        { t: '“Hayır anne. Bu gece gitmem lazım. Dönünce anlatacağım.”', to: 'h6', guven: { anne: +1 }, set: 'anneye_hayir' },
        { t: '“Bir saat. Söz. Bir saat sonra evdeyim.”', to: 'h6', guven: { anne: +1 } }] },

    h6: { set: 'sokak', mood: 'gece', on: ['arda', 'ece', 'defne', 'kaan'], adim: 't7_hayir.ates', lines: [
      [N, 'Annen bir süre sana bakıyor. Sonra gülüyor. “Hayır” diyor. “Bunu senden ilk defa duyuyorum. İyi geldi.”', 'anneye_hayir'],
      [N, 'İskelede eski bir tenekenin içinde ateş yanıyor. Arda alüminyum bir cezvede kahve pişiriyor.'],
      ['arda', 'Kural: bu gece kimse dilek tutmuyor. Alüminyum. Hiçbir aileden değil.'],
      [N, 'Ece ve Defne ateşin iki yanında. Defne “Yüksek yerden bir önceki dizenin sonu” diyor. Ece başını sallıyor.'],
      [N, 'İkisi nakarata giriyor. Yüksek yerden önce Ece gizli nefesi alıyor. Sesi çatlamıyor. Defne’ninki de.'],
      [N, 'Arda tenekeye vuruyor: iki kısa, bir uzun. Ece gülüyor; bir an Arda’ya bakıyor ve bakışını uzatıyor.', 'k5_arda_ece'],
      [N, 'Kaan iskelenin ucunda, tek başına. Sana bakıyor.']],
      next: 'f7arda' },

    // Eklenen sahne (5. bölümün kararı): perşembe yürüyüşü.
    f7arda: { set: 'sokak', mood: 'gece', on: ['arda', 'ece'], soru: 'Perşembe yürüyüşü ne olacak?', lines: [
      [N, 'Arda cezveyi tenekenin kenarına bırakıp yanına geliyor. Önlüğünü çıkarmış; ilk defa önlüksüz görüyorsun onu.'],
      ['arda', 'Perşembe yürüyüşü sözü vardı. Büyüsüz. İskelenin bir ucundan öbür ucuna, beş dakika. Ateş söner mi o arada?', 'k5_arda_evet'],
      ['arda', 'Ece’ye yürüyelim mi diyeceğim. Beş dakika. Diyeyim mi? Sen tanırsın onu.', 'k5_arda_ece'],
      [N, 'Ece ateşin öbür yanında, karton bardağını iki eliyle tutuyor. Arda’ya bakmıyormuş gibi bakıyor.']],
      ipucu: 'Beş dakikalık bir yürüyüş kimseyi bağlamaz. Ama kimin yürüdüğünü herkes görür.',
      choices: [
        { t: 'Arda’yla iskeleyi bir uçtan bir uca yürü.', to: 'f7arda2', set: 'f7_yuruyus', guven: { arda: +1 } },
        { t: '“Bu yürüyüş Ece’nin, Arda. Git.”', to: 'f7arda2', guven: { arda: +1, ece: +1 } }] },

    f7arda2: { set: 'sokak', mood: 'gece', on: ['arda', 'ece'], lines: [
      [N, 'İskelenin tahtaları ayağınızın altında gıcırdıyor. Arda bütün yol konuşmuyor, sonra bir tek “Teşekkürler” diyor. Neye, söylemiyor.', 'f7_yuruyus'],
      [N, 'Dönüşte Ece ikinize bakıp gülümsüyor. Gülüşü bir saniye geç geliyor.', 'f7_yuruyus'],
      [N, 'Arda önlüğünü yeniden takıyor. Cebinden düşen kâğıt peçeteye Ece’nin adını yazmış, üstünü çizmiş, yeniden yazmış.', 'f7_yuruyus'],
      [N, 'Arda derin bir nefes alıp ateşin öbür yanına geçiyor. Ece’nin yanına oturuyor ve beş dakika boyunca ikisi de denize bakıyor.', '!f7_yuruyus'],
      [N, 'Yokuştan bir tepsi sesi geliyor. Simitçi, elinde dumanı tüten bir sıra simitle iskeleye iniyor. “Bedava” diyor. “Hayır diyen müşteriye.”', 'f7_simit']],
      next: 'h6a' },

    h6a: { set: 'sokak', mood: 'gece', on: ['arda', 'ece', 'defne'], soru: 'Ateşin başında ne yapacaksın?', lines: [
      [N, 'Arda alüminyum cezveden kahveyi karton bardaklara paylaştırıyor. Senin bardağına orta, Kaan’ınkine sade.'],
      ['ece', 'Bir kere daha söyleyelim. Bu sefer sen de.'],
      ['defne', 'Bu kişi ikinci sesi tutar. Sen üçüncüyü.'],
      [N, 'Ateş çıtırdıyor. Teneke ısınmış, kenarında bir martı bekliyor. İskelenin ucunda Kaan hâlâ duruyor.']],
      ipucu: 'Bir şarkıya katılmak da, birinin yanına gitmek de bu gecenin parçası.',
      choices: [
        { t: 'Nakarata katıl. Üçüncü ses.', to: 'h6b', guven: { ece: +1, defne: +1 }, set: 'ates_sarki' },
        { t: '“Siz söyleyin.” İskelenin ucuna yürü.', to: 'h6b', guven: { kaan: +1 } }] },

    h6b: { set: 'sokak', mood: 'gece', on: ['kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Üç ses yüksek yere tırmanıyor. Seninki çatlıyor, Ece gülüyor, Defne kronometreye bakmadan devam ediyor. Şarkı bitince iskelenin ucuna yürüyorsun.', 'ates_sarki'],
      [N, 'İskelenin ucu. Denizin üstünde bir vapurun ışıkları. Kaan cebinden bir çakıl taşı çıkarıyor.'],
      ['kaan', 'Cumartesi gerekirse birinin camına atarsın. Babaannem gençken öyle yaparmış.'],
      [N, 'Taşı avucuna koyuyor. Parmakları bir an avucunda kalıyor.'],
      ['kaan', 'Bir şey söyleyeceğim. Adını söyleyemiyorum. Bunu söyleyebiliyorum.'],
      ['kaan', 'Seni seviyorum, Orta.'],
      [N, 'Merdivende ona söylediklerin hâlâ aranızda. Yine de söyledi.', 'k6_kaan_kiz'],
      [N, 'Arkanızda ateş çıtırdıyor. Ece ve Defne nakaratı bir kere daha söylüyor.']],
      ipucu: 'Bir hafta önce hayır diyemiyordun. Şimdi her şeyi diyebilirsin.',
      choices: [
        { t: 'Onu öp.', to: 'h6c', set: 'k7_kaan_opucuk', guven: { kaan: +2 },
          buyuk: 'İskelenin ucunda Kaan’ı öptün.' },
        { t: '“Cumartesiden sonra cevap vereceğim.”', to: 'h6c', set: 'k7_kaan_bekle', guven: { kaan: +1 },
          buyuk: 'Kaan’a cevabını cumartesiden sonraya bıraktın.' },
        { t: '“Hayır.” Bir hafta sonra ilk kez, doğru yere.', to: 'h6c', set: 'k7_kaan_hayir', guven: { kaan: -2 },
          buyuk: 'Kaan’a “Hayır” dedin.' }] },

    h6c: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan’ın dudakları soğuk, nane ve kahve kokuyor. Uzun sürmüyor. Ateşin başında biri ıslık çalıyor; Arda.', 'k7_kaan_opucuk'],
      ['kaan', 'Cumartesiden sonra. Peki. Ben beklerim. Pirinç değilim ama beklerim.', 'k7_kaan_bekle'],
      [N, 'Kaan bir an kıpırdamıyor. Sonra başını sallıyor. “Doğru kelime” diyor. “Bir hafta önce diyemezdin.”', 'k7_kaan_hayir'],
      [N, 'Kaan çakıl taşını geri istemiyor. Ateşe dönerken bileğinde boş ip sallanıyor.', 'k7_kaan_hayir'],
      [N, 'Telefonun titriyor; bilmediğin bir numara: “Nermin Hanım’ın komşusuyum. Kaan’a ulaşamadım. Gelin, kadın kapının önünde.”']],
      next: 'f7annen' },

    // Eklenen sahne (komplikasyon): annenin araması, verdiğin söz.
    f7annen: { set: 'sokak', mood: 'gece', on: ['kaan'], soru: 'Annenin aramasını açacak mısın?', lines: [
      [N, 'Kaan’la yokuşa koşarken telefon yeniden titriyor. Annen.'],
      [N, 'Bir saat demiştin. Bir saat on dakika oldu.', '!anneye_hayir'],
      [N, 'Ona dönünce anlatacağına söz vermiştin. Daha dönmedin bile.', 'anneye_hayir'],
      [N, 'Kaan iki adım önde, sana dönüp bakıyor. Nefes nefese, yüzü bembeyaz, eli cebindeki anahtarda.'],
      ['kaan', 'Aç istersen. Ama koşarak aç.']],
      ipucu: 'Bir gecede iki kişiye söz verilir mi? Verilir. Tutmak başka.',
      choices: [
        { t: 'Aç, koşarken anlat: “Nermin Hanım’a gidiyorum anne. Gel.”', to: 'h7', guven: { anne: +1 }, set: 'f7_anneye_soyle' },
        { t: 'Aramayı reddet. Koş.', to: 'h7', guven: { kaan: +1 } }] },

    h7: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan'], sure: 10, soru: 'Nermin Hanım çizgide. Ne yapacaksın?', lines: [
      [N, 'Yeşil kapının önü. Nermin Hanım bastonsuz, çizginin tam üstünde duruyor. Bahçedeki eski radyo fişe takılı, aynı şarkı çalıyor.'],
      ['nermin', 'Saniye fırına kadar indi. Ben de bir adım atabilirim.', 'k6_anne_indir'],
      ['nermin', 'Saniye yarı yola indi. Ben de yarım adım atabilirim.', 'k6_anne_birak'],
      [N, 'Dizleri titriyor. Bir eli havada, tutunacak bir şey arıyor.'],
      ['kaan', 'Babaanne, cumartesi. Cumartesiyi bekle.']],
      ipucu: 'Nermin Hanım bir adım atmak istiyor. Yanında olmak da, onu durdurmak da bir karar.',
      choices: [
        { t: 'Elini tut.', to: 'h8', set: 'nermine_el', guven: { kaan: +1, anne: -1 } },
        { t: '“Cumartesiyi bekleyin. Lütfen.”', to: 'h8', guven: { anne: +1 } },
        { t: 'Donup kal.', to: 'h8', varsayilan: true, guven: { kaan: -1 } }] },

    h8: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan'], son: true, lines: [
      [N, 'Nermin Hanım elini sıkıyor ve bir adım atıyor. Çizginin öbür yanı. Bir saniye. Sonra dizleri boşalıyor; senin elini tutarak yere çöküyor.', 'nermine_el'],
      [N, 'Nermin Hanım geri çekiliyor. Hasır sandalyesine oturuyor. Kaan’la sen gidiyorsunuz.', '!nermine_el'],
      [N, 'Gece bire doğru telefon çalıyor. Kaan: “Kapı açık. Anahtar cebimden kaybolmuş. Babaannem çizginin öbür yanında, yerde.”', '!nermine_el'],
      [N, 'Ambulansın ışıkları limon ağacının yapraklarında dönüyor. Nermin Hanım’ın avucunda bir şey parlıyor: anneannenin yeleğinden eksik gümüş düğme.', '!nermine_el'],
      ['nermin', 'Leman dün gece geldi. Geç dedi. Saniye yarı yolda seni bekliyor dedi.'],
      [N, 'Telefonuna bir mesaj düşüyor, numarasız: “Bir adım. Gördün mü, gümüş bir çizgiyi silebilir. Cumartesi gerisini konuşuruz. L.”'],
      [N, 'Yokuşun başında bir ışık yanıyor. Anneannen ambulansın arkasından yokuşu iniyor. Hiç durmadan.'],
      [N, 'Annen arkasında, elinde anneannenin hırkası. Telefonda “Gel” dediğin için gelmiş.', 'f7_anneye_soyle'],
      [N, 'Telefonunda annenden dört cevapsız arama. Beşincisi şimdi geliyor.', '!f7_anneye_soyle']],
      gelecek: 'Gelecek bölümde: İki Sandalye. Bir hastane odasında elli yıl sonra iki kadın. Ve gümüş fincanda bir teklif daha.' }
  }
};
