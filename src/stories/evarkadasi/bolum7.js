import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 7: "Gecelik Kiralık"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Çarşamba. Kaan yok. Ege ilanı buluyor: "Moda'ya 5 dakika! Tarihi Lale Apartmanı", gecelik 2.500, ev sahibi Tolga. Dördüncü
// fotoğrafta salı sabahı: annenin folyolu börek tepsisi ve kira zarfı. Nevzat Bey kirayı almaya geliyor. Karaköy vapurunda Kaan,
// annenin kavanozuyla para topluyor; çatı kapısının aralığından gördüklerini anlatıyor. Hülya Hanım yarın sabah Kadıköy'de.
// Mekânlar: ev, kafe, iskele, vapur.
// Önceki bölümlerden okunanlar: k6_kaan_inan / k6_kaan_suphe, k6_anne_dogru / k6_anne_yalan, k5_nevzat_anlat / k5_nevzat_sakla,
//   k4_hulya_yaz, k1_ege_ortak.
// Büyük kararlar: k7_ilan_yayinla / k7_ilan_sakla (g2), k7_kaan_eve / k7_kaan_birak (g5).
// Genişletme (2026-12): g2t Ege'nin sahte misafir mesajı (g7_rezerv_yaz / g7_rezerv_yok -> g8) · g2u Sevim Abla Kaan'ın ilanını
// Fincan'ın camına asmak istiyor (g7_cam_as / g7_cam_yok -> g6) · g4v vapur görevlisi (g7_gorevli_kardes / g7_gorevli_laf -> g4b_r)
// · g7o sabaha bir önlük (g7_onluk_selim / g7_onluk_hirka -> g8) · g1n Nevzat Bey Tolga'nın ofisine gidecek (g7_nevzat_sule / g7_nevzat_leyla -> g2, g8).
// Mini oyunlar: g7ara ilanla salonu karşılaştır (ara) · g7sira Kaan'ın sabahı (sıra).

export const cast = {};

const G = 'bahce';

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Kira zarfı salı sabahı kayboldu. Saniye Teyze’nin defteri: “11.05 T. yukarı, 11.38 aşağı.”'],
    ['Annene Kaan’ı olduğu gibi anlattın.', 'k6_anne_dogru'],
    ['Annene Kaan’ın misafir bir kuzen olduğunu söyledin.', 'k6_anne_yalan'],
    ['Kaan’a inandığını söyledin. Gece yine de gitti: “Ev benim yüzümden gitmesin.”', 'k6_kaan_inan'],
    ['Kaan’a inanamadın. Gece gitti: “İnanmazsan da almadım.”', 'k6_kaan_suphe']],
  gorevler: [
    { id: 'e7_ilan', ad: 'Gecelik kiralık', alt: 'Evinin ilanı internette. Kaan şehirde bir yerde. İkisini de bugün bulman lazım.',
      adimlar: [{ id: 'foto', ad: 'İlanı mutfakla karşılaştır' }, { id: 'nevzat', ad: 'Nevzat Bey’e ilanı göster' }, { id: 'sabah', ad: 'Kaan’ın sabahını çöz' },
        { id: 'kaan', ad: 'Kaan’ı bul' }], gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor.' } }],
  nodes: {
    g7soguk: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Bir telefon ekranında bir ilan: “Moda’ya 5 dakika! Tarihi Lale Apartmanı’nda yüksek tavanlı, aydınlık daire.”'],
      [N, 'Gecelik iki bin beş yüz lira. Ocak’tan itibaren müsait. Ev sahibi: Tolga. Rozeti var: “Süper Ev Sahibi.”'],
      [N, 'İlk fotoğrafta senin salonun var. Senin perden. Senin kanepen.']],
      next: 'g0' },

    g0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 7 · Gecelik Kiralık', on: ['ece', 'ege'], delil: 'ilan', lines: [
      [N, 'Sabah sekiz. Ece bütün gece Kaan’ı aradı, sen de. Telefonu hâlâ kapalı.'],
      [N, 'Kapı çalıyor. Ege, elinde telefonuyla, nefes nefese. Bisikletle yokuşu bir solukta çıkmış.'],
      ['ege', 'Kaan’ı ararken “Lale Apartmanı” yazdım. Kayıp ilanı çıkar diye. Bu çıktı. Bak. Hepsini kaydettim, ekran görüntüsü, link, her şey.'],
      [N, 'Fotoğraflar sırayla geçiyor. Balkonda sardunyalar kadraj dışına itilmiş, yerlerine bir şampanya kadehi konmuş.'],
      [N, 'Dördüncü fotoğrafta mutfak tezgâhı. Annenin folyolu börek tepsisi. Yanında, köşede, beyaz bir zarf: “Kira, Ekim.”'],
      ['ece', 'Börek. Annenin böreği. Bu dün sabah çekilmiş. Zarf da orada. Kaan o saatte vapurdaydı.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ege, sen bir harikasın.', y: 1, cevap: 'Biliyorum. Ama şimdi değil, sonra söyle.' }, { t: '(ekrana bak)', y: 0 }] }],
      next: 'g1_r' },

    g1_r: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'ege'], lines: [
      [N, 'Öğlen Nevzat Bey geliyor; elinde simit torbası, cebinde anahtarlığı. Kira günü.'],
      [N, 'Nevzat Bey içeri girer girmez Ece’nin yüzüne, sonra boş kanepeye bakıyor. Bir şey olduğunu anlıyor.'],
      ['nevzat', 'Tolga’yı iki gündür arıyorum. Kırmızı ipi sordum. “Posta kutusu amca” dedi, kapattı. Bir daha açmadı.', 'k5_nevzat_anlat'],
      ['nevzat', 'Kira günü. Ama önce bir çay içelim. Yüzünüz düşmüş.', 'k5_nevzat_sakla']],
      next: 'g1' },

    g1: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'ege'], lines: [
      [N, 'Ege telefonu Nevzat Bey’e uzatıyor. Nevzat Bey gözlüğünü takıp ilana bakıyor. Bir dakika. İki dakika.'],
      ['nevzat', 'Benim evim. Bu benim evim. Melahat’in perdesi bu. Gecelik mi? Ne demek gecelik?'],
      [N, 'Kira zarfının kaybolduğunu, Saniye Teyze’nin defterini, dördüncü fotoğrafı anlatıyorsun. Nevzat Bey gözlüğünü çıkarıp silmeye başlıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Haklısınız.', y: 1, cevap: 'Haklıyım tabii. Ama ne fayda.' }, { t: '(çay koy)', y: 0, cevap: 'Koy, evladım. Koy.' }] }],
      next: 'g7ara' },

    // Mini oyun (ara): ilanla mutfağı karşılaştır.
    g7ara: { set: 'ev', on: ['nevzat'], lines: [
      [N, 'Nevzat Bey gözlüğünü siliyor, siliyor. Sen ilandaki mutfak fotoğrafını açıp mutfağın kendisiyle karşılaştırıyorsun.']],
      ipucu: 'İlanda saksı yoktu. Ocağın üstünde ne duruyordu? Duvarın tuğlalarına da bak.',
      oyun: { tur: 'ara', soru: 'İlanla mutfak arasındaki üç şeyi bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Saksı', t: 'Saksı yerinde. İlanda yoktu, kadraj dışına itilmişti. Fotoğraftan sonra biri onu geri koymuş.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', t: 'İlanda ocağın üstünde annenin folyolu börek tepsisi duruyor. Tepsi dün öğlene kadar bitti. Fotoğraf dün sabah çekilmiş.' },
          { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğla duvarın her derzi fotoğraftakiyle aynı; köşedeki kırık tuğla bile. Fotoğraf bu mutfakta çekilmiş.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbazın lambası yanmıyor. İlanda yazmıyor tabii.' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adada bir börek kırıntısı. Annenin. Kanıt değil, kahvaltı.' }],
        sonucMetni: { tamam: 'Saksı, börek, tuğlalar. Fotoğraf bu mutfakta, dün sabah, sen yokken çekilmiş.', eksik: 'Fotoğrafla mutfak birbirine karışıyor. Nevzat Bey hâlâ gözlüğünü siliyor.' } },
      choices: [
        { t: 'İlanı mutfakla karşılaştırdın.', to: 'g1b', sonuc: 'tamam', set: 'g7_foto_tam', adim: 'e7_ilan.foto' },
        { t: 'Karşılaştırma yarım kaldı.', to: 'g1b', set: 'g7_foto_eksik' }] },

    g1b: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Kirayı ne yapacaksın?', adim: 'e7_ilan.nevzat', lines: [
      [N, 'Nevzat Bey salona geçip perdenin ucunu parmaklarının arasına alıyor. “Melahat’in perdesi” diyor. “Fotoğrafa girdiğini bilse utanırdı.”', 'g7_foto_tam'],
      [N, 'Nevzat Bey cebinden bir kâğıt çıkarıp dizinin üstünde yazmaya başlıyor. El yazısı titrek ama okunaklı.'],
      [N, '“Bu evin balkonundaki saksılar bu balkonda kalacak. Kimse kaldıramaz. Nevzat Arslan.” Gözlüğünü takıp imzalıyor, tarihi atıyor.'],
      ['nevzat', 'Kira mı? Bu ay kira yok. Zarf benim evimde kaybolduysa, benim evimde kaybolmuştur. Ben kendimden kira almam.']],
      ipucu: 'Nevzat Bey sana bir iyilik yapıyor. Kabul etmek de bir cevap, reddetmek de.',
      choices: [
        { t: '“Sağ olun, Nevzat Bey. Unutmayacağım.”', to: 'g1n', set: 'kira_kabul', guven: { nevzat: +1 } },
        { t: '“Olmaz. Şimdilik yedi bin vereyim, kalanını ay sonunda.”', to: 'g1n', set: 'kira_yedi', guven: { ece: +1 } }] },

    // Ek sahne (yan karakter): Nevzat Bey Tolga'nın ofisine tek başına gitmek istiyor. Karşılığı g2 ve g8'de.
    g1n: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Nevzat Bey’e ne diyeceksin?', lines: [
      [N, 'Nevzat Bey elini sallıyor. “Unutma” diyor. “Ben de unutmam.”', 'kira_kabul'],
      [N, 'Nevzat Bey yedi bini almadan önce uzun uzun sana bakıyor. Sonra parayı katlayıp göğüs cebine koyuyor. “Mektup gibi taşırım” diyor.', 'kira_yedi'],
      [N, 'Bastonunu alıp kalkıyor. Ceketini ilikliyor, yanlış ilikliyor, yeniden iliklemiyor.'],
      ['nevzat', 'Ben şimdi Tolga’nın ofisine gidiyorum. Bağdat Caddesi’nde. Yüzüne bakacağım. Melahat’in perdesini sorarım ona.'],
      [N, 'Elleri titriyor. Bastonlu, yaşlı bir adam, borçlu ve öfkeli bir yeğenin karşısına tek başına çıkacak.']],
      ipucu: 'Nevzat Bey’in öfkesi gerçek ama dizleri yorgun. Kimi yanına aldığı, o kapıdan nasıl çıkacağını belirler.',
      choices: [
        { t: '“Tek başınıza gitmeyin. Kızınızı arayın, birlikte gidin.”', to: 'g2', set: 'g7_nevzat_sule', guven: { nevzat: +1 } },
        { t: '“Önce Leyla Hanım’la konuşun. Hazırlıksız gitmeyin.”', to: 'g2', set: 'g7_nevzat_leyla' }] },

    g2: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'ege'], soru: 'İlanı ne yapacaksın?', lines: [
      [N, 'Nevzat Bey telefonunu çıkarıp kızını arıyor. “Şule, kızım, yarın beni bir yere götüreceksin” diyor. Sonra kapının yanındaki sandalyeye oturuyor.', 'g7_nevzat_sule'],
      [N, 'Nevzat Bey Leyla’nın numarasını gözlüğünü takıp kendi telefonuna yazıyor, harf harf. “Avukat” diye kaydediyor. Sonra yine oturuyor.', 'g7_nevzat_leyla'],
      [N, 'Ege telefonu masanın ortasına koyuyor. İlan hâlâ açık. Altında kırk iki değerlendirme, hepsi beş yıldız.'],
      ['ege', 'Bunu mahalle grubuna atalım. Tolga’nın adıyla, fotoğraflarla. Bütün Yeldeğirmeni görsün. Saniye Teyze’den başlayalım.'],
      ['ece', 'Atarsak Tolga anlar. İlanı siler, başka bir şey yapar. Kaan’ın fotoğrafları da onda.'],
      [N, 'Leyla “Kim, ne zaman, hangi anahtarla” demişti. İlan “ne zaman”ın cevabı. Ama onu herkese mi göstereceksin, yoksa yalnızca avukata mı?']],
      ipucu: 'Bir ilanı herkese göstermek mahalleyi yanına çeker ama Tolga’yı uyarır. Sessiz kalmak onu habersiz bırakır ama yalnız kalırsın.',
      choices: [
        { t: '“Atalım. Herkes bilsin bu evde ne olduğunu.”', to: 'g2r', set: 'k7_ilan_yayinla', guven: { ege: +1 },
          buyuk: 'İlanı mahalle grubuna attın. Bütün Yeldeğirmeni Tolga’nın ne yaptığını gördü.' },
        { t: '“Hayır. Her şeyi kaydet, Leyla’ya gönder. Tolga bildiğimizi bilmesin.”', to: 'g2r', set: 'k7_ilan_sakla', guven: { ece: +1 },
          buyuk: 'İlanı sessizce sakladın. Tolga bildiğini bilmiyor.' }] },

    g2r: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Ege ekran görüntülerini gruba atıyor. Bir dakika içinde ilk yorum geliyor: Saniye Teyze. “Bu benim perdem. Kırk yıl önce diktim. Tolga, utan.”', 'k7_ilan_yayinla'],
      [N, 'Bakkal yazıyor. Simitçi yazıyor. Karşı apartmandan biri yazıyor. Akşama kadar yorum sayısı yüzü geçiyor.', 'k7_ilan_yayinla'],
      [N, 'Ege her şeyi bir klasöre kaydediyor ve Leyla’ya yolluyor. Leyla tek kelime cevap veriyor: “Mükemmel.” Sonra bir kelime daha: “Susun.”', 'k7_ilan_sakla'],
      [N, 'Öğleden sonra Fincan’da arama ekibi kuruluyor. Umut geliyor; gece üçte çatı kapısının açıldığını duymuş, sonra merdivende bir şarkı uzaklaşmış. Simitçi Kaan’ı sabah yediden beri iskelede görüyormuş.'],
      [N, 'Ege ilanın değerlendirmelerini tek tek açıyor. Kırk iki yorumun hepsi son iki ayda yazılmış, hepsi aynı cümleyle başlıyor: “Ev sahibi çok ilgili.”']],
      next: 'g2t' },

    // Ek sahne (gizem): Ege ilana misafir gibi yazmak istiyor. Karşılığı g8'de, gece.
    g2t: { set: 'kafe', mood: G, on: ['ege'], soru: 'Ege Tolga’ya misafir gibi yazsın mı?', lines: [
      ['ege', 'Bak, biri “Kombisi bile bakımlı” yazmış. Sizin kombiye bakım yaptırdığı hafta. Bu yorumları kendisi yazıyor.'],
      ['ege', 'Bir fikrim var. Misafir gibi yazayım: “Ocak’ın ilk haftası müsait mi? Daire boş mu olacak?” Bakalım ne diyecek.'],
      [N, 'Ege’nin başparmağı “Ev sahibine mesaj gönder” düğmesinin üstünde duruyor.']],
      ipucu: 'Tolga kendi ilanında konuşmayı sever. Ona bir soru sormak bir şey söyletebilir; ya da onu uyandırabilir.',
      choices: [
        { t: '“Yaz. Kibar bir misafir ol.”', to: 'g2u', set: 'g7_rezerv_yaz' },
        { t: '“Yazma. Bir mesaj fazla, kokusunu alır.”', to: 'g2u', set: 'g7_rezerv_yok' }] },

    // Ek sahne (yan karakter): Sevim Abla kayıp ilanını Fincan'ın camına asmak istiyor. Karşılığı g6'da, iskelede.
    g2u: { set: 'kafe', mood: G, on: ['ege'], soru: 'İlan cama asılsın mı?', lines: [
      [N, 'Sevim Abla kapıya “Kapalı” levhasını asmış, tezgâha arama ekibi için poğaça dizmiş. Elinde Kaan’ın kayıp ilanının çıktısı var.'],
      [N, '“Bunu cama yapıştırayım” diyor. “Bütün Moda bu camın önünden geçer. Biri görmüştür.”'],
      [N, 'İlanda Kaan’ın dershane fotoğrafı ve babasının telefon numarası var. Cam bütün gün oradaysa, babası da birinden duyar.']],
      ipucu: 'Bir ilan Kaan’ı bulmayı kolaylaştırır. Ama Kaan’ı başkaları da bulur.',
      choices: [
        { t: '“Yapıştırın Sevim Abla. Önce Kaan bulunsun.”', to: 'g2v', set: 'g7_cam_as' },
        { t: '“Yapıştırmayın. Babası bulursa bir daha kaçar.”', to: 'g2v', set: 'g7_cam_yok' }] },

    g2v: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Ege mesajı gönderiyor. “Ayşe, Ankara” diye bir profil açmış. Fotoğraf olarak bir kedi koymuş.', 'g7_rezerv_yaz'],
      [N, 'Ege telefonu ters çeviriyor. “Haklısın” diyor. “Ama elim kaşınıyor.” Telefonu cebine koyup bir daha çıkarmamak için ellerini önlüğüne siliyor.', 'g7_rezerv_yok'],
      [N, 'Sevim Abla ilanı cama, tam “Taze poğaça” yazısının altına yapıştırıyor. Kaan’ın fotoğrafı sokağa bakıyor.', 'g7_cam_as'],
      [N, 'Sevim Abla ilanı katlayıp önlüğünün cebine koyuyor. “Bulunca yırtarım” diyor.', 'g7_cam_yok'],
      [N, 'Arama ekibi poğaçaları cebine doldurup kapıdan çıkıyor. Ege bisikletini, Umut kayıt cihazını, sen de telefonunu alıyorsun.'],
      [N, 'Ece’nin telefonuna bir mesaj düşüyor; gruptan biri yazmış: “Karaköy vapurunda kapüşonlu bir çocuk şarkı söylüyor. On dakika önce.”']],
      next: 'g2s' },

    g2s: { set: 'apartman', mood: G, on: ['saniye'], soru: 'Saniye Teyze’den ne isteyeceksin?', lines: [
      [N, 'Merdivenden koşarak iniyorsun. Saniye Teyze ikinci kat sahanlığında, montunu giymiş, Paşa’yı kapının içine kapatıyor.'],
      ['saniye', 'Ben de geliyorum. Ne bakıyorsun? Yetmiş sekiz yaşındayım, bacaklarım yürür.'],
      ['saniye', 'Gece üçü on iki geçe indi. Pıt pıt. Kapıdan çıkıp sola döndü. Sola dönen iskeleye gider. Sağa dönen fırına.'],
      [N, 'Elinde bir termos var. Kapağının üstüne bantla “Kaan” yazmış.']],
      ipucu: 'Saniye Teyze bu merdivenin hafızası. Onu yanına alırsan yavaşlarsın; evde bırakırsan bir göz kaybedersin.',
      choices: [
        { t: '“Siz burada kalın. Kaan dönerse ilk sizi görür. Hemen beni arayın.”', to: 'g2h', set: 'saniye_nobet' },
        { t: 'Termosu al: “Bunu ona ben veririm. Siz de gelin, yavaş yavaş.”', to: 'g2h', set: 'saniye_gel', guven: { kaan: +1 } }] },

    g2h: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      [N, 'Saniye Teyze taburesini kapının önüne çekip oturuyor. Defterini dizlerine koyuyor. “Nöbetteyim” diyor. “Kırk yıldır nöbetteyim zaten.”', 'saniye_nobet'],
      [N, 'Saniye Teyze koluna giriyor. Kırk iki basamağı birlikte iniyorsunuz. Otuz dokuzuncuda ikiniz de duruyorsunuz, sonra atlıyorsunuz.', 'saniye_gel'],
      [N, 'Kapıda telefonun titriyor. Bilmediğin bir numara değil; gece yazdığın numara. Hülya Hanım.', 'k4_hulya_yaz'],
      [N, 'Hülya Hanım’dan: “Siz kimsiniz bilmiyorum. Ama oğlum nerede, biliyorsunuz. Lütfen. Yalnızca bir kelime yazın.”', 'k4_hulya_yaz']],
      route: [['k4_hulya_yaz', 'g2y'], ['', 'g7sira']] },

    g2y: { set: 'sokak', mood: G, on: [], soru: 'Hülya Hanım’a ne yazacaksın?', lines: [
      [N, 'Ekrana bakıyorsun. Bir yanda haftalardır oğlunu arayan bir anne. Öbür yanda bir vapurda kavanozla para toplayan bir çocuk.']],
      ipucu: 'Bir kelime bir anneyi rahatlatır. Ama o kelime Kaan’ı ve Ece’yi de bağlar.',
      choices: [
        { t: 'Yaz: “Karaköy vapurunda. İyi. Onu bugün eve getireceğim. Söz.”', to: 'g7sira', set: 'hulya_soz' },
        { t: 'Yaz: “Güvende. Yarına kadar bekleyin, lütfen.”', to: 'g7sira', set: 'hulya_bekle', guven: { ece: +1 } }] },

    // Mini oyun (sıra): Kaan'ın sabahı.
    g7sira: { set: 'iskele', lines: [
      [N, 'Umut’un gece üçü, simitçinin sabah yedisi, gruptaki mesaj. Hepsi aynı çocuğun yarım günü.']],
      ipucu: 'Çatı kapısı gece açıldı. Simitçi sabah yediden beri görüyor, borcu sonra ödendi. Mesaj on dakika önce.',
      oyun: { tur: 'sira', soru: 'Kaan’ın gecesini ve sabahını sırala.', hata: 2,
        kartlar: ['Gece üç: çatı kapısı açılır, bir şarkı uzaklaşır', 'Sabah yedi: ilk vapura biner', 'Simitçiye iki simit borcunu bozuk parayla öder', 'On dakika önce: Karaköy vapurunda görülür'],
        sonucMetni: { dogru: 'Dört satır. Kaan şu an ya gidiyor ya dönüyor. Yirmi dakikada bir.', yanlis: 'Borcu vapura binmeden ödemiş olamaz. Simitçi “sabah yediden beri” dedi.' } },
      choices: [
        { t: 'Kaan’ın sabahı kâğıtta.', to: 'g4_r', sonuc: 'dogru', set: 'g7_sabah_tam', adim: 'e7_ilan.sabah' },
        { t: 'Sıra karıştı.', to: 'g4_r', set: 'g7_sabah_yok' }] },

    g4_r: { set: 'vapur', on: ['kaan'], lines: [
      [N, 'İskeleden geçerken simitçiye soruyorsun. “Doğru” diyor. “Borcunu tam onda ödedi.” Bir sonraki Karaköy vapuruna atlıyorsun.', 'g7_sabah_tam'],
      [N, 'Sıra karışık ama bir şey kesin: Kaan vapurda. Bir sonraki Karaköy vapuruna atlıyorsun.', 'g7_sabah_yok']],
      next: 'g4' },

    g4: { set: 'vapur', on: ['kaan'], lines: [
      [N, 'Karaköy vapurunun alt salonu. Çay ocağının yanında gri kapüşonlu biri duruyor. Önünde annenin vişne reçelinin boş kavanozu.'],
      [N, 'Kaan şarkı söylüyor. “Kırk iki basamak, otuz dokuzu kırık.” Kavanozun dibinde bozuk paralar birikmiş.'],
      [N, 'Bir teyze elli lira atıyor. Çay ocağındaki adam bir bardak çay uzatıyor. Kaan şarkıyı bitirince başını eğip teşekkür ediyor.'],
      [N, 'Sonra seni görüyor. Kavanozu kucaklıyor. Kaçacak gibi oluyor; vapurda kaçacak yer yok.'],
      ['kaan', 'Seksen yedi lira. Sabahtan beri. Simitçiye borcumu ödedim. Bu kavanozu da geri vereceğim, yıkayıp.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Güzel söylüyorsun.', y: 1, cevap: 'Biliyorum. Ama sağ ol.' }, { t: 'Kaan...', y: 0, cevap: 'Biliyorum. Ablam ağlıyor.' }] }],
      next: 'g4v' },

    // Ek sahne (karışıklık): vapur görevlisi para toplamayı yasaklıyor; kayıp ilanını görmüş olabilir. Karşılığı g4b_r'de.
    g4v: { set: 'vapur', on: ['kaan'], soru: 'Görevliye ne diyeceksin?', lines: [
      [N, 'Lacivert yelekli bir vapur görevlisi kalabalığı yararak geliyor. “Delikanlı, burada para toplanmaz” diyor. “Yönetmelik.”'],
      [N, 'Görevli Kaan’ın yüzüne biraz fazla uzun bakıyor. Cebinden telefonunu çıkarıyor. Kayıp ilanı bütün mahalle gruplarında dolaşıyor; bu adamın telefonunda da olabilir.'],
      ['kaan', 'Ben gidiyorum zaten. Kavanozu verin yalnızca.']],
      ipucu: 'Görevli Kaan’ı tanımaya bir adım uzakta. Onu bir kelimeyle sahiplenebilir ya da konuyu değiştirebilirsin.',
      choices: [
        { t: '“Kardeşim o. Sınavına çalışıyor, bir daha olmaz.”', to: 'g4b_r', set: 'g7_gorevli_kardes' },
        { t: '“Para toplamıyor, şarkı söylüyor. Para kendiliğinden geliyor.”', to: 'g4b_r', set: 'g7_gorevli_laf' }] },

    g4b_r: { set: 'vapur', on: ['kaan'], lines: [
      [N, 'Görevli telefonu cebine koyup söylene söylene gidiyor. Kaan sana bakıyor: “Kardeşim dedin.” Gülmemeye çalışıyor, beceremiyor. “Ablama söyleme, kıskanır.”', 'g7_gorevli_kardes'],
      [N, 'Görevli bir an duruyor, sonra gülüyor. “Bir dahakine üst salonda söyle, orası benim bölgem değil” diyor. Telefonunu açmadan cebine koyuyor.', 'g7_gorevli_laf'],
      [N, 'Yanına oturuyorsun. Kaan cebinden katlanmış bir kâğıt çıkarıyor. Borç listesi. En alta yeni bir satır eklemiş.'],
      [N, '“Zarf: almadım. Ödenmeyecek.” Altı iki kez çizilmiş.'],
      ['kaan', 'Dün gece sen inandın. Ben yine de gittim. Çünkü ben buradayken herkes bana bakacaktı. Sana da bakacaklardı.', 'k6_kaan_inan'],
      ['kaan', 'Dün gece inanmadın. Kızmadım. Ben de kendime inanmıyorum bazen. Ama almadım.', 'k6_kaan_suphe']],
      next: 'g4b' },

    g4b: { set: 'vapur', on: ['kaan'], lines: [
      [N, 'Vapur Haydarpaşa’nın önünden geçiyor. Kaan camdan dışarı bakıyor, sonra sesini alçaltıyor.'],
      ['kaan', 'Bir şey söyleyeceğim. Dün sabah çatıdaydım. Sen annenle çıktıktan sonra. Umut abi gelmeden önce.'],
      ['kaan', 'Biri merdiveni çıktı. Tık tık. Çatı kapısının aralığından baktım. Sivri burunlu ayakkabı. Elinde anahtar, kırmızı ipli. Gümüş yüzüğüyle kapına tık diye vurdu.'],
      ['kaan', 'Sonra ablamın kapısının kolunu indirdi. Telefonda biriyle konuşuyordu: “Kız uyuyor, hiçbir şey duymaz.” Ben duydum.'],
      [N, 'Kaan kavanozu dizlerinin arasında çeviriyor. Bir süre ikiniz de denize bakıyorsunuz.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biliyorum.', y: 1, cevap: 'Bilmiyorsun ama sağ ol.' }, { t: '(dinle)', y: 0 }] }],
      next: 'g4c' },

    g4c: { set: 'vapur', on: ['kaan'], lines: [
      ['kaan', 'Bir de... Leman Hoca diye biri var. Arka Oda’daki gitaristin hocası. Müzik lisesine hazırlıyormuş. Sınav martta.'],
      ['kaan', 'Babam duysa güler. “Müzik meslek mi?” der. Ama ben sabahtan beri seksen yedi lira kazandım. Dershanede kimse bir lira kazanmadı.'],
      [N, 'Gülüyor. Haftalardır ilk kez gerçekten gülüyor.'],
      [N, 'Hülya Hanım’a söz verdin: Kaan’ı bugün eve getireceksin. Telefon cebinde ağırlaşıyor.', 'hulya_soz'],
      [N, 'Kaan arada sana bakıp gülümsüyor. Görevliye söylediğin “kardeşim” lafını hâlâ aklında evirip çeviriyor gibi.', 'g7_gorevli_kardes'],
      [N, 'Kaan’ın gözü merdivende, üst salonda. Görevlinin sözünü ciddiye almış; bir dahaki şarkının yerini şimdiden seçiyor.', 'g7_gorevli_laf']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Haklısın.', y: 1, cevap: 'Biliyorum. Ama sen söyleyince başka.' }, { t: '(gül)', y: 1 }] }],
      next: 'g5' },

    g5: { set: 'vapur', on: ['kaan'], soru: 'Kaan’a ne yapmasını söyleyeceksin?', lines: [
      [N, 'Kaan’ın gördüğü şey bir tanıklık. Tolga’nın kırmızı ipli anahtarla içeri girdiğini gören tek göz. Ama o göz on yedi yaşında ve kayıp ilanı olan bir çocuğun gözü.'],
      ['kaan', 'Eve dönersem herkes yine bana bakar. Dönmezsem ablam ağlar. Sen söyle. Ben bilmiyorum.']],
      ipucu: 'Kaan’ı eve götürürsen ablasına kavuşur ama yine o kanepeye döner. Bırakırsan kendi ayakları üstünde durur, ama yalnız.',
      choices: [
        { t: '“Bu akşam eve dönüyoruz. Ablan bekliyor. Kimse sana bakmayacak, ben bakmayacağım.”', to: 'g5b', set: 'k7_kaan_eve', guven: { kaan: +1, ece: +1 }, adim: 'e7_ilan.kaan',
          buyuk: 'Kaan’ı vapurdan eve getirdin.' },
        { t: '“Sen bilirsin. Paranı topla, kararını ver. Ama beni ara, telefonunu açık tut.”', to: 'g5b', set: 'k7_kaan_birak', guven: { kaan: +1 }, adim: 'e7_ilan.kaan',
          buyuk: 'Kaan’ı vapurda bıraktın. Eve kendi ayağıyla dönecek ya da dönmeyecek.' }] },

    g5b: { set: 'vapur', on: ['kaan'], lines: [
      ['kaan', 'Bir şey soracağım. Babam... sence babam beni hiç anlar mı? Yani müzik. Gitar. Kahon.'],
      [N, 'Vapurun camından Karaköy’ün ışıkları yaklaşıyor. Kaan kavanozdaki paraları sayıyor, saymıyor; elleri bir şey yapsın diye.'],
      ['kaan', 'Gitarımı sattığı gün ağlamadım. Sonra çatıda ağladım. Ablam duymasın diye yastığa. Mavi yastık, laleli.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Anlar. Zamanla.', y: 1, cevap: 'Zaman. Bizde zaman hep uzun sürer.' }, { t: 'Bilmiyorum.', y: 0, cevap: 'Ben de. İyi, ikimiz de bilmiyoruz.' }] }],
      next: 'g6' },

    g6: { set: 'iskele', mood: G, on: ['umut', 'ege'], soru: 'Gün batıyor. Kimin yanında duracaksın?', lines: [
      [N, 'Kaan başını omzuna yaslıyor. “Tamam” diyor. Kavanozu kucağına alıyor. Karaköy’de inip Kadıköy’e dönen ilk vapura biniyorsunuz.', 'k7_kaan_eve'],
      [N, 'Kaan telefonunu açıyor. Ekran yanınca yirmi üç cevapsız arama beliriyor; hepsi Ece. Kaan bir mesaj yazıyor, sana göstermeden gönderiyor.', 'k7_kaan_birak'],
      [N, 'Karaköy iskelesinde Umut ve Ege seni bekliyor. İkisi de koşarak gelmiş, ikisi de nefes nefese.'],
      [N, 'Güneş Haliç’in üstünde batıyor. Martılar vapurların arkasına dizilmiş. Umut kayıt cihazını açmış, martıları kaydediyor.'],
      ['umut', 'Bu ses. Gün batarken martılar başka bağırıyor. Daha alçak. Hiç fark etmemiştim.'],
      ['ege', 'Ben çizdim. Bak. Martı değil bu, sensin. Kulaklıklı martı da Umut.'],
      [N, 'Ege telefonunu gösteriyor: Sevim Abla yazmış. Fincan’ın camındaki ilanın önünde bir polis durmuş, fotoğrafını çekip gitmiş.', 'g7_cam_as'],
      [N, 'Ege telefonunu gösteriyor: Sevim Abla yazmış. “Çocuk bulundu mu? İlan hâlâ cebimde. Yırtayım mı?”', 'g7_cam_yok'],
      [N, 'İkisi de sana bakıyor. Bir an kimse konuşmuyor.']],
      ipucu: 'İki kişi aynı günü seninle geçirdi. Bu iskelede kimin yanında durduğunu ikisi de görecek.',
      choices: [
        { t: 'Umut’un yanına geç, kulaklığın bir tarafını iste.', to: 'g7_r', set: 'iskele_umut', guven: { umut: +1 } },
        { t: 'Ege’nin çizimini al, “Bunu saklıyorum” de.', to: 'g7_r', set: 'iskele_ege', guven: { ege: +1 } },
        { t: 'İkisinin arasında dur, denize bak.', to: 'g7_r', set: 'iskele_deniz' }] },

    g7_r: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Umut kulaklığın bir tarafını sana uzatıyor. Martılar, vapur düdüğü, senin nefesin. “Bu kaydı kimseye vermeyeceğim” diyor.', 'iskele_umut'],
      [N, 'Ege çizimi katlamadan, düz tutarak sana veriyor. “Katlarsan kalbe benzemez” diyor. Hiçbir şey kalbe benzemiyor ama yine de kızarıyor.', 'iskele_ege'],
      [N, 'Denize bakıyorsun. İkisi de bir süre senin baktığın yere bakıyor. Sonra Ege bir martıya laf atıyor, Umut gülüyor.', 'iskele_deniz']],
      route: [['k7_kaan_eve', 'g7e'], ['', 'g7b']] },

    g7e: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], soru: 'Ece’yle Kaan sarılıyor. Ne yapacaksın?', lines: [
      [N, 'Kapı açılınca Ece koridorda donup kalıyor. Kaan kavanozu uzatıyor: “Yıkadım.” Ece kavanozu almıyor, kardeşini alıyor.'],
      ['kaan', 'Ödeştik. Sen bir saniye şüphelendin, ben bir gece kaçtım. Ödeştik.'],
      [N, 'Annen valizini hazırlamış. Bir gün erken dönüyor. Buzdolabına, Ece’nin listesinin altına kendi numarasını yazmış: “Annen. Gece de ara.”', 'k6_anne_dogru'],
      [N, 'Annen valizini hazırlamış. Saniye Teyze ona kayıp ilanını göstermiş. “Kuzen” diyor yalnızca, sana bakmadan. “Bana kuzen dedin.”', 'k6_anne_yalan'],
      [N, 'Annen kapıda sana sarılıyor, uzun uzun. “Bileti iptal etmedim” diyor kulağına. “Cumaya kadar düşün. Mavi oda bekliyor.”']],
      tepki: [{ satir: 1, secenekler: [{ t: '(gülümse)', y: 1 }, { t: 'Ödeştiniz.', y: 1, cevap: 'Ödeştik. Yazıyorum listeye.' }] }],
      ipucu: 'Bu gece iki kardeş kavuştu, bir anne gidiyor. Kimin yanında durduğun küçük ama görünür.',
      choices: [
        { t: 'Annenin valizini aşağı sen taşı.', to: 'g7h', set: 'anne_valiz' },
        { t: 'Ece’yle Kaan’ı yalnız bırak, mutfağa geçip çay koy.', to: 'g7h', set: 'kardes_yalniz', guven: { ece: +1 } }] },

    g7b: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece ağlıyor. Ne yapacaksın?', lines: [
      [N, 'Ece’nin telefonuna Kaan’dan bir sesli mesaj düşüyor. Ece hoparlörü açıyor: “Abla. Ödeştik. Yarın dönüyorum. Ağlama.” Ece ağlıyor.'],
      [N, 'Annen valizini hazırlamış. Bir gün erken dönüyor. Buzdolabına, Ece’nin listesinin altına kendi numarasını yazmış: “Annen. Gece de ara.”', 'k6_anne_dogru'],
      [N, 'Annen valizini hazırlamış. Saniye Teyze ona kayıp ilanını göstermiş. “Kuzen” diyor yalnızca, sana bakmadan. “Bana kuzen dedin.”', 'k6_anne_yalan'],
      [N, 'Annen kapıda sana sarılıyor, uzun uzun. “Bileti iptal etmedim” diyor kulağına. “Cumaya kadar düşün. Mavi oda bekliyor.”']],
      ipucu: 'Ece’nin kardeşi yarın dönecek. Bu gece onun yanında kim kalacak?',
      choices: [
        { t: 'Annenin valizini aşağı sen taşı.', to: 'g7h', set: 'anne_valiz' },
        { t: 'Ece’nin yanına otur, mesajı bir daha dinleyin.', to: 'g7h', set: 'ece_dinle', guven: { ece: +1 } }] },

    g7h: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Gece on bir. Ece’nin telefonu çalıyor. Annesi. Ece bu sefer açıyor; hoparlörde değil ama sesi bütün salona yayılıyor.'],
      [N, 'Hülya Hanım’ın sesi: “Yarın sabah Kadıköy’deyim. Kaan’ı bir arkadaşın görmüş, iyiymiş. Seni de hastanende görmek istiyorum. Beyaz önlükle.”'],
      [N, 'Ece telefonu kapatıp sana dönüyor. “Bir arkadaşın” diyor. “Benim arkadaşım yok. Bir tek sen varsın.”', 'k4_hulya_yaz'],
      ['ece', 'Ona sen mi yazdın? Söyle. Kızmayacağım. Kızacağım ama söyle.', 'k4_hulya_yaz'],
      [N, 'Başını sallıyorsun. Ece uzun bir süre susuyor. Sonra “Belki iyi ki yazdın” diyor. “Bilmiyorum. Yarın bilirim.”', 'k4_hulya_yaz'],
      [N, 'Ece hastane lafına gülüyor; acı bir gülüş. “Beyaz önlük” diyor. “Benim bir önlüğüm bile yok artık.”', '!k4_hulya_yaz']],
      next: 'g7o' },

    // Ek sahne (karışıklık): sabaha kadar bir beyaz önlük. Karşılığı g8'de.
    g7o: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece sabaha kadar ne yapsın?', lines: [
      [N, 'Ece telefonunun rehberini aşağı kaydırıyor. “Selim” yazısının üstünde duruyor, sonra yukarı kaydırıyor, sonra yine duruyor.'],
      ['ece', 'Selim’den bir önlük isteyebilirim. Bir sabahlığına. Annem görür, sevinir, gider.'],
      ['ece', 'Ya da hiçbir şey istemem. Annem kapıyı çalınca... bilmiyorum. Söyle bir şey.'],
      [N, 'Koridordaki askıda annenin ördüğü yeşil hırka asılı duruyor.']],
      ipucu: 'Bir önlük bir sabahı kurtarır. Önlüksüz bir sabah, bir buçuk yılı bitirebilir.',
      choices: [
        { t: '“Selim’i ara. Yarın sabah için.”', to: 'g8', set: 'g7_onluk_selim' },
        { t: '“Önlük isteme. Hırkanı giy.”', to: 'g8', set: 'g7_onluk_hirka', guven: { ece: +1 } }] },

    g8: { set: 'ev', mood: 'gece', son: true, on: ['ece'], lines: [
      [N, 'Ece Selim’i arıyor. Kısa bir konuşma. Kapatınca “Sabah altıda acilin kapısında” diyor. “Önlük var. Yaka kartı yok.” Sesi hiç rahatlamış gibi değil.', 'g7_onluk_selim'],
      [N, 'Ece askıdan yeşil hırkayı alıp sandalyesinin arkasına asıyor. Uzun uzun bakıyor. Bir şey demiyor.', 'g7_onluk_hirka'],
      [N, 'Ege’nin sahte misafir hesabına bir cevap düşüyor. Tolga: “Ocak’ın beşinden itibaren müsait. Şimdiki kiracılar o tarihe kadar çıkmış olur. Size özel indirim yaparım.”', 'g7_rezerv_yaz'],
      [N, 'Ege ekran görüntüsünü sana yolluyor, altına tek kelime yazmış: “Kiracılar.”', 'g7_rezerv_yaz'],
      [N, 'Gece yarısı ilan siteden siliniyor. Tolga’nın profili de. Ama Ege her şeyi kaydetti.', 'k7_ilan_yayinla'],
      [N, 'Gece yarısı ilan hâlâ yayında. Takvimde Ocak ayı boş görünüyor. Tolga hiçbir şeyden haberi yokmuş gibi bir yorum yazmış: “Yakında hizmetinizdeyiz.”', 'k7_ilan_sakla'],
      [N, 'Nevzat Bey’den bir mesaj, iri harflerle: “Şule yarın beni götürecek. Merak etme. Tolga’ya söyleyecek çok şeyim var.”', 'g7_nevzat_sule'],
      [N, 'Nevzat Bey’den bir mesaj, iri harflerle: “Avukat hanım beklememi söyledi. Bekliyorum. Kırk yıldır bu kadar zor beklememiştim.”', 'g7_nevzat_leyla'],
      [N, 'Tolga’dan bir mesaj: “Arabuluculuk başvurusu yapıldı. İki hafta sonra pazartesi, saat onda. Avukatınız da gelsin.”'],
      [N, 'Sabah yediyi on geçe kapı çalıyor. Kapıda kahverengi mantolu, topuzlu bir kadın duruyor. Elinde folyoyla örtülü kocaman bir tepsi.']],
      gelecek: 'Hülya Hanım kızını beyaz önlükle görmek istiyor. Ece’nin ya bir önlük bulması ya da bir buçuk yıllık yalanı annesinin yüzüne söylemesi lazım.' }
  }
};
