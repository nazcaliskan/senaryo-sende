// Yalıdaki Sır · 1. Sezon · Bölüm 2: "Kriz"
// Biçim: index.html içindeki WORLDS[].nodes ile aynı.
//   lines:   [konuşan, metin, koşul?]   konuşan '*' = anlatıcı; koşul 'bayrak' ya da '!bayrak'
//   choices: { t: metin, to: düğüm, set?: bayrak, guven?: { kim: +1/-1 }, toast?: not, if?: koşul }
//   next:    karar yoksa gidilecek düğüm;  route: [[koşul, düğüm], ...]
//   set:     mekân ('mahzen', 'yali', 'hastane' ...);  bolum: bölüm kartı yazısı
// Yeni gerekenler: 'hastane' mekânı, 'nevzat' ve 'doktor' karakterleri, guven ölçeri.
// Bölüm 1'den gelen bayraklar: acik, yuzles, selim, demir_kapi. Güven: selim.
// Bu bölümün bayrakları (sonraki bölümler kullanır): kagit_sende / kagit_haticede / kagit_kul,
// duydu_sen / duydu_hatice / duydu_kenan, nevzat_red / nevzat_oyala / nevzat_sordu, anahtar.
// Mekân ruh hâlleri: 'hastane' (gece, soğuk floresan), 'safak' (soğuk maviden sıcak sarıya yavaş geçiş).

const N = '*';

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston', 'orkide'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] }
};

export const bolum2 = {
  start: 'k1',
  nodes: {
    k1: { set: 'mahzen', bolum: 'Bölüm 2 · Kriz', mood: 'gergin', on: ['kenan', 'hatice'], lines: [
      [N, 'Mahzen. Mektup hâlâ elinde. Kenan merdivenin son basamağında duruyor; yüzünde hiçbir şey yok. En çok bundan korkuyorsun.'],
      ['kenan', 'Demek öyle. Yalı bizim bile değilmiş. Ben üç yıldır kimin evini kurtarmaya çalışıyorum?'],
      ['hatice', 'Kenan Bey, ben bir şey istemiyorum. Ben bu kâğıdı bugüne kadar görmedim bile.'],
      ['kenan', 'Sen karışma Hatice. Kırk yıl sustun, beş dakika daha sus.'],
      [N, 'Kenan sehpadaki mumu alıyor. Alev, elindeki kâğıtlara bir karış uzakta. Eli titriyor. Ağlıyor; onu çocukluğunuzdan beri ilk kez ağlarken görüyorsun.'],
      ['kenan', '{ad}, yak gitsin. Babaannem bunu öğrenirse bu geceyi çıkaramaz. Ben de hapse girerim. Hiçbir şey olmamış gibi devam edelim. Ne olur.']],
      ipucu: 'Bu karar kimseyi kaybettirmez ama sezon boyunca kimin sana güveneceğini belirler.',
      choices: [
        { t: 'Bileğini tut: “Yeter ağabey. Bu ev yalanla ayakta durmayacak.”', to: 'k2', set: 'kagit_sende', guven: { kenan: -1, hatice: +1 }, toast: 'Kenan bunu unutmayacak.' },
        { t: 'Kâğıtları Hatice Kalfa’ya uzat: “Karar senin. Bu senin hayatın.”', to: 'k2', set: 'kagit_haticede', guven: { hatice: +2 }, toast: 'Hatice kâğıtları göğsüne bastırdı.' },
        { t: 'Mektubu yak, tapuyu sakla: “Sır gitsin, ev kalsın.”', to: 'k2', set: 'kagit_kul', guven: { kenan: +2, hatice: -2 }, toast: 'Hatice gözlerini senden kaçırdı.' }] },

    k2: { set: 'mahzen', on: ['kenan', 'hatice'], lines: [
      [N, 'Mektup avucunda kıvrılıp küle dönüyor. Geriye yalnızca tapu kalıyor. Hatice külün düştüğü yere bakıyor, sana bakmıyor.', 'kagit_kul'],
      [N, 'Kenan mumu bırakıyor. Omuzları çöküyor. Bir an, yalnızca bir an, sana çocukken baktığı gibi bakıyor.', '!kagit_kul'],
      [N, 'Tam o sırada yukarıdan bir ses geliyor. Önce bir sandalyenin devrilişi. Sonra bir şeyin, ağır bir şeyin, parkeye düşüşü.'],
      ['hatice', 'Hanımım!']], next: 'k3' },

    k3: { set: 'yali', mood: 'gergin', on: ['muzeyyen', 'hatice', 'kenan'], lines: [
      [N, 'Salon. Babaannen merdivenin dibinde, halının üstünde yatıyor. Odasından inmeye çalışmış. Gözleri açık ama sizi görmüyor.'],
      ['muzeyyen', 'Rıfat’a söyleyin... Masayı... Masayı ben...'],
      [N, 'Cümlenin sonu gelmiyor. Kenan telefona sarılıyor. On bir dakika sonra kapının önünde mavi ışıklar dönüyor.'],
      [N, 'Sağlık görevlisi sedyeyi iterken soruyor: “Yanında bir kişi gelebilir. Kim geliyor?”']],
      ipucu: 'Babaannen yolda konuşmaya devam edecek. Onu kim duyarsa sırrı o taşır.',
      choices: [
        { t: '“Ben geliyorum.”', to: 'k4', set: 'duydu_sen', guven: { muzeyyen: +1 } },
        { t: '“Hatice gelsin. En çok onun elini tanır.”', to: 'k4', set: 'duydu_hatice', guven: { hatice: +1 } },
        { t: '“Kenan gitsin. Evraklar onda.”', to: 'k4', set: 'duydu_kenan', guven: { kenan: +1 } }] },

    k4: { set: 'hastane', bolum: 'Gece 02.40 · Yoğun bakım koridoru', on: ['doktor'], lines: [
      [N, 'Ambulansta babaannen elini bırakmadı. Sayıklarken aynı cümleyi üç kez söyledi: “Masayı ben kurdurdum. Nevzat söz vermişti.” Ne demek olduğunu bilmiyorsun. Henüz.', 'duydu_sen'],
      [N, 'Ambulanstan inen Hatice’nin yüzü bembeyaz. Babaannen yolda ona bir şey söylemiş. Ne söylediğini soruyorsun; başını iki yana sallıyor.', 'duydu_hatice'],
      [N, 'Kenan ambulanstan indiğinde gözlerini kaçırıyor. “Bir şey demedi” diyor. Çok hızlı söylüyor.', 'duydu_kenan'],
      ['doktor', 'Müzeyyen Hanım’ı yoğun bakıma aldık. Kalbi yorgun. Bu gece kritik; sabaha çıkarsa konuşuruz.'],
      ['doktor', 'Bir şey daha. Bilinci kapanmadan önce “vasiyetim kasada değil” dedi. Bunu size söylemem gerektiğini düşündüm.'],
      [N, 'Koridorun ucundaki otomatik kapı açılıyor.']],
      route: [['selim', 'k5a'], ['', 'k5b']] },

    k5a: { set: 'hastane', on: ['selim'], lines: [
      [N, 'Selim. İki elinde iki karton bardak. Birini sana uzatıyor: sade, şekersiz. Üç yıl geçmiş, unutmamış.'],
      ['selim', 'Haberi alınca geldim. {ad}, dinle: babam da yolda. Çiçekle gelecek, çok kibar konuşacak ve sana bir kâğıt uzatacak. O kâğıdı bu gece imzalama.'],
      ['selim', 'Babam kırk yıldır tek bir şey bekliyor: bu ailenin en zayıf gecesini. Bu gece o gece.']], next: 'k6' },

    k5b: { set: 'hastane', on: [], lines: [
      [N, 'Kapıdan kimse girmiyor; yalnızca rüzgâr. Telefonun titriyor. Kayıtlı olmayan bir numara, ama rakamları ezbere biliyorsun.'],
      [N, 'Selim’in mesajı: “Kovdun, haklıydın. Yine de bil: babam hastaneye geliyor. Sana bir kâğıt uzatacak. Bu gece imzalama.”']], next: 'k6' },

    k6: { set: 'hastane', mood: 'gece', on: ['nevzat', 'selim?selim'], lines: [
      [N, 'Yirmi dakika sonra koridorda bir baston sesi yankılanıyor. Gri saçlı, siyah paltolu bir adam. Kucağında beyaz orkideler.'],
      ['nevzat', 'Geçmiş olsun. Ben Nevzat Arslan. Sen küçük torun olmalısın. Gözlerin dedenin gözleri.'],
      ['nevzat', 'Müzeyyen’i kırk yıldır tanırım. Sert kadındır, severim. O masada o da vardı; sana söylemediler mi?'],
      [N, 'Paltosunun iç cebinden katlanmış bir kâğıt çıkarıyor. Kalemi de hazır.'],
      ['nevzat', 'Teklifim basit. Bu gece imzalarsan hastanenin bütün masrafı benden. Ağabeyinin borcu sabah kapanır. Siz de bir yıl boyunca yalıda kalırsınız. Misafirim olarak.'],
      ['selim', 'Baba, yoğun bakımın kapısındayız.', 'selim'],
      ['nevzat', 'İş, oğlum, her kapının önünde yapılır.', 'selim']],
      ipucu: 'Nevzat’a soru sorarsan cevap verir. Ama onun anlattığı 1984, başkalarınınkiyle aynı olmayacak.',
      choices: [
        { t: 'Kâğıdı al ve ikiye yırt: “Dedem size bir kere kaybetti. Ben kaybetmeyeceğim.”', to: 'k7', set: 'nevzat_red', toast: 'Nevzat gülümsedi. Bu, kızmasından daha kötüydü.' },
        { t: 'Zaman kazan: “Babaannem gözünü açmadan hiçbir şey imzalamam.”', to: 'k7', set: 'nevzat_oyala', toast: 'Nevzat kâğıdı sandalyeye bıraktı.' },
        { t: 'Sor: “O masada babaannem ne arıyordu?”', to: 'k6b', set: 'nevzat_sordu' }] },

    k6b: { set: 'hastane', mood: 'gece', on: ['nevzat'], lines: [
      ['nevzat', 'Demek gerçekten söylememişler. Otur evladım.'],
      ['nevzat', 'O gece o masayı ben kurmadım. Bana bir mektup geldi: yer, saat ve tek bir cümle. “Cevdet bu gece her şeyini ortaya koyacak. Kazan ki bir daha oynamasın.”'],
      ['nevzat', 'İmza yoktu. Ama o lavanta kokulu kâğıdı ben Karahanlı Yalısı’nda çok gördüm.'],
      [N, 'Bastonuna yaslanıp ayağa kalkıyor. Orkideleri hemşire bankosuna bırakıyor.'],
      ['nevzat', 'Büyükannene sor. Uyanırsa.']], next: 'k7' },

    k7: { set: 'hastane', bolum: 'Şafak', mood: 'safak', on: [], lines: [
      [N, 'Koridorun penceresi ağarıyor. Bir ara gözlerin kapanmış. Uyandığında koridor boş.'],
      [N, 'Kenan’ın oturduğu sandalyede yalnızca ceketi var. Telefonu kapalı.'],
      [N, 'Hatice’nin sandalyesinde ise iki şey duruyor: boynundan kırk yıldır çıkarmadığı pirinç anahtar ve dörde katlanmış bir kâğıt.'],
      [N, '“Beni aramayın. Babamın evine gidiyorum. Sormam gereken biri var. Anahtar artık benim değil. Hatice.”'],
      [N, 'Kâğıdın altında, daha titrek bir yazıyla bir satır daha: “Hanımım yolda bana her şeyi söyledi.”', 'duydu_hatice']],
      ipucu: 'Anahtar yalnızca sandığı açmıyordu.',
      choices: [
        { t: 'Anahtarı al, zincirini boynuna geçir', to: 'k8', set: 'anahtar', toast: 'Anahtar artık sende.' },
        { t: 'Anahtarı sandalyede bırak: “O, onun. Dönünce kendi alır.”', to: 'k8', guven: { hatice: +1 } }] },

    k8: { set: 'hastane', mood: 'safak', on: ['doktor'], son: true, lines: [
      [N, 'Yoğun bakımın kapısı açılıyor. Dr. Aylin maskesini indiriyor, yüzünden hiçbir şey okunmuyor.'],
      [N, 'Tam ağzını açacakken telefonun titriyor. Bankadan bir mesaj:'],
      [N, '“Sayın ilgili, ipotekli taşınmaza ilişkin dosyanız icra müdürlüğüne devredilmiştir. Tahliye tarihi: 9 gün sonra.”'],
      [N, 'Doktor konuşmaya başlıyor. İlk kelimesi: “Maalesef...”'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: 1984. O geceyi dedenin gözünden sen oynayacaksın.' }
  }
};
