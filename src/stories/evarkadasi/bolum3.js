import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 3: "Kapıdaki Yabancı"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Tolga, Nevzat Bey ve kombici evde. Duvar_1'deki ses Tolga'nın sesi. Banyodaki ıslak makosen izi. Yeni kira: 38.000 TL.
// Tolga Ece'ye "doktor hanım" der. Ece'yle para kavgası. İskelede Umut ya da Ege'yle ses kaydı; kalabalıkta gri fakülte
// kapüşonlunu giymiş bir genç. Gece Ece kayıp; Gece Fırını'nda Cemal Abi. Çatı arası kapısının ardında Ece'nin ve bir gencin sesi.
// Bölüm, sabaha karşı Ece'den gelen mesajla biter.
//
// Mekânlar: ev (ev içi), apartman (merdiven, çatı kapısı), iskele (Kadıköy iskelesi, akşamüstü), sokak (Yeldeğirmeni, gece).
// Önceki bölümlerden okunan bayraklar: kayit_iste, ece_haber, nevzat_ara, kamera, sac_teli, cati_bak, saniye_defter, sardunya,
//   yazili, anahtar_sor, ayva_paylas, kapusonlu_sor, umut_cay, ege_merdiven, tanistir, umut_yuru, ege_kapat, proje_ev, ege_kurtar.
// Bu bölümün bayrakları:
//   tolga_yuzles / tolga_izle / kapi_hakki     kapıdaki Tolga'ya karşı
//   iz_foto / nevzat_sardunya / tolga_takip    kombi bakımı sırasında (iz_foto: delil makosen)
//   pazarlik / yasa / sus_kabul                38.000 TL'lik yeni kira
//   birlikte / ayri / dogru_iste               Ece'yle para kavgası
//   iskele_umut / iskele_ege / iskele_ucu      beşte iskelede kiminle
//   paylas / aile_ac / flort                   iskelede açılan konu
//   kovala / foto_cek / birak                  kapüşonlu genç (kovala ve foto_cek: delil kapusonlu)
//   firin_durust / firin_kuzen / firin_not     Gece Fırını'nda Cemal Abi'ye
//   cati_cal / cati_dinle / cati_not           çatı arası kapısında
// Deliller: makosen, kapusonlu.

export const cast = {};

const G = 'bahce'; // gündüz ışığı

// GÖREVLER VE MİNİ OYUNLAR: g3soguk soğuk açılış (çatı kapısı, gece) -> c0 · g3ara kombi bakımında Tolga'nın dolaştığı salon (ara; ev plakası)
//   c1 bölündü (c1b) · c4 -> g3nev balkonda Nevzat Bey ve sardunyalar (uzun konuşma) -> g3anne -> c5 · g3anne annenle yazışma (sohbet) · c9 süreli karar (varsayılan: kıpırdama, dinle).
//   Yeni bayraklar (sonraki bölümler kullanmaz): g3_melahat / g3_kira / g3_sus
export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Umut’un mikrofonu salı sabahı on biri on iki geçe senin boş evinde bir erkek sesi kaydetti.'],
    ['Gri kapüşonlun gardıroptan kayboldu. Yerde bir nane sakızı kâğıdı vardı.'],
    ['Kapının üstüne kimseye söylemeden bir saç teli koydun.', 'sac_teli'],
    ['Koridora eski telefonunla gizli bir kamera kurdun.', 'kamera'],
    ['Ece’ye kapüşonlunu sordun.', 'ece_kapusonlu'],
    ['Ece’nin telefonunda bisikletli bir çocuk gördün. “Kuzenim” dedi.']],
  gorevler: [
    { id: 'e3_kira', ad: 'Kapıdaki yabancı', alt: 'Ev sahibinin yeğeni kapıda, kira artıyor, Ece gece kayboluyor. Bu evde kim kimden ne saklıyor?',
      adimlar: [{ id: 'tolga', ad: 'Tolga’ya kapıda dur de' }, { id: 'salon', ad: 'Tolga’nın dolaştığı yerlere bak' }, { id: 'iz', ad: 'Islak izi fotoğrafla' },
        { id: 'anne', ad: 'Annene içini dök' }, { id: 'kapusonlu', ad: 'Kapüşonlu genci kaçırma' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor · ipucu: Gece Fırını’nda gece çalışan biri var.' } }],
  nodes: {
    g3soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını geçiyor. Çatı arasına çıkan son basamaklar, tozun ortasında açılmış bir yol.'],
      [N, 'Paslı bir kapının ardında iki ses. Biri tanıdık. Biri çok genç.'],
      [N, 'Kapının önünde, elinde sıcak bir kese kâğıdı, sen. Kâğıttan fırın kokusu yükseliyor.'],
      [N, 'Ama bu kapıya gelmeden önce başka bir kapıyı açman gerekecek. Bu sabah zil çalıyor.']],
      next: 'c0' },

    // Mini oyun (ara): kombi bakımı sırasında salon.
    g3ara: { set: 'ev', mood: G, lines: [
      [N, 'Kombici alet çantasını banyoya taşıyor. Nevzat Bey balkon kapısının önünde oyalanıyor. Tolga salonda, telefonu elinde, evi geziyor.'],
      [N, 'Tolga bir yere dokunuyor, sonra bir yere daha. Ev sahibi gibi değil, emlakçı gibi. Onun baktığı yerlere sen de bak.']],
      ipucu: 'Fotoğraf çeken biri ışık ister, açı ister, düzen ister.',
      oyun: { tur: 'ara', soru: 'Tolga salonda neye dokundu?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'perde', ad: 'Mavi perde', t: 'Perde yine bir karış aralanmış. Tolga’nın telefonu tam bu açıdan bakıyordu. Salı sabahı da böyle aralıktı.' },
          { yer: 'saksi', ad: 'Sardunya', t: 'Saksı yine sola çekilmiş, tozdaki eski dairenin yanına. Biri bu saksının kadrajda nerede durduğunu ezberlemiş.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', t: 'Kolda taze bir parmak izi, kremli. Tolga az önce cebinden bir krem çıkarıp ellerine sürdü.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda kombicinin ayakkabı izi. Kombici masum. Kombici yalnızca kombiye bakıyor.' },
          { yer: 'gunes', ad: 'Güneşli parke', bos: true, t: 'Güneş yine parkede. Tolga da tam buraya bakıp “ışık güzel” diyor. Işığın suçu yok.' }],
        sonucMetni: { tamam: 'Perde, saksı, kremli bir el. Salı sabahı bu evde fotoğraf çekildi. Çeken de şimdi salonunda.', eksik: 'Tolga dönüp sana gülümsüyor. Sen de gülümsüyorsun. Kimse bir şey bulmuyor.' } },
      choices: [
        { t: 'Tolga’nın izlerini takip ettin.', to: 'c1b', sonuc: 'tamam', adim: 'e3_kira.salon' },
        { t: 'Tolga’yı uzaktan izledin.', to: 'c1b' }] },

    // Uzun, karşılıklı konuşma: balkonda Nevzat Bey.
    g3nev: { set: 'ev', mood: G, on: ['nevzat'], tepki: [
      { satir: 5, secenekler: [{ t: '(gülümse)', y: 1, ifade: 'gulumse', cevap: 'Gülme. Ciddiyim. Sardunya küser.' }, { t: '(başını salla)', y: 0 }, { t: 'Çiçek konuşmaz.', y: -1, ifade: 'kizgin', cevap: 'Konuşmaz. Dinler. Sizin kuşak bunu bilmez.' }] }],
      lines: [
      [N, 'Çıkmak üzereyken kapı çalıyor. Nevzat Bey, bu sefer yalnız, elinde bir paket gübre. “Sardunyalara bakacağım” diyor, “beş dakika.” Balkona geçiyor.'],
      ['nevzat', 'Melahat bunları akşamüstü sulardı. Sabah sulayan çiçeği yakar derdi. Güneş suyu kızdırırmış.'],
      [N, '“Siz de akşam mı suluyorsunuz?” diyorsun.'],
      ['nevzat', 'Ben hiç sulamadım. Kırk yıl o suladı, ben baktım. Şimdi bakıyorum, sulayan yok.'],
      [N, 'Gübreyi saksıya serpiyor, ölçerek. Bir kaşık, bir kaşık daha. Kâğıda inanan adam gübreye de ölçüyle inanıyor.'],
      ['nevzat', 'Konuşurdu bunlarla. Ben gülerdim. Şimdi ben konuşuyorum. Melahat duysa gülerdi.'],
      [N, '“Ne diyorsunuz onlara?”'],
      ['nevzat', 'Kira artmayacak diyorum. Onlar da inanmıyor. Çiçekler de Tolga’yı tanıyor galiba.'],
      [N, 'Nevzat Bey ilk kez gülüyor. Bıyığı kıpırdıyor. Sonra gülmeyi kesiyor, aralık kapıdan sahanlıktaki sahipsiz saksıya bakıyor.'],
      ['nevzat', 'Kapıdaki saksıya dondurma çubuğu kim dikti? “Ben de koparmadım.” Sen mi yazdın?'],
      [N, '“Ben yazmadım” diyorsun. Doğru söylüyorsun.'],
      ['nevzat', 'Melahat da böyle şeyler yazardı. Saksılara not. Sonra bir gün yazmadı.'],
      [N, 'Gübre paketini katlayıp ceketinin cebine koyuyor. Kâğıda inanan adam, kimin yazdığını bilmediği bir notun karşısında. Ne diyeceksin?']],
      ipucu: 'Nevzat Bey kâğıda inanır. Ona söylediğin söz, kâğıda yazılmış gibi aklında kalır.',
      choices: [
        { t: '“Melahat Hanım’ın sardunyalarını ben sularım. Akşamüstü.”', to: 'g3nev2', set: 'g3_melahat', guven: { nevzat: +1 } },
        { t: '“Kira konusunu Tolga’ya bırakmayın Nevzat Bey. Siz konuşun.”', to: 'g3nev2', set: 'g3_kira' },
        { t: 'Bir şey deme. Saksıyı biraz sağa, eski yerine çek.', to: 'g3nev2', set: 'g3_sus' }] },

    g3nev2: { set: 'ev', mood: G, on: ['nevzat'], lines: [
      ['nevzat', 'Akşamüstü. Sabah değil. Bunu bir kâğıda yazayım, buzdolabına asarsın.', 'g3_melahat'],
      [N, 'Cebinden bir not kâğıdı çıkarıp yazıyor: “Akşamüstü. Bir bardak.” Altına imza atıyor. Bir sulama talimatına imza atan tek ev sahibi.', 'g3_melahat'],
      ['nevzat', 'Tolga işten anlar. Ben kâğıttan anlarım. Kâğıt da diyor ki artış sınırlı. Bakarız.', 'g3_kira'],
      [N, 'Bakarız. Bu şehrin en kalabalık semti. Ama Nevzat Bey bunu söylerken sana bakıyor, Tolga’nın gittiği kapıya değil.', 'g3_kira'],
      [N, 'Saksıyı eski dairesinin üstüne oturtuyorsun. Nevzat Bey bakıyor, bir şey demiyor. Sonra başını bir kere eğiyor. Teşekkür bu.', 'g3_sus'],
      [N, 'Nevzat Bey gübre paketini katlayıp çıkıyor. Saat dört buçuk. İskelede biri seni bekliyor.']],
      next: 'g3anne' },

    // Mini oyun (sohbet): iskeleye giderken annen yazıyor.
    g3anne: { set: 'sokak', mood: G, lines: [
      [N, 'İskeleye yürürken telefon titriyor. Annen. Annen mesaj atmaz, sesli mesaj atar. Bu sefer yazmış. Demek ki bir şey var.']],
      ipucu: 'Annen her şeyi sorar ama asıl sorusu en sondadır.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor. Kira lafını Saniye Teyze’den duymuş.', akis: [
        ['anne', 'kira artıyormuş. doğru mu'],
        ['anne', 'kim söyledi deme. komşular konuşur'],
        { secenek: [
          { t: 'Doğru. Otuz sekiz bin diyorlar.', y: 1, cevap: [['anne', 'otuz sekiz mi'], ['anne', 'bizim burada o paraya ev alırsın. küçük ama alırsın']] },
          { t: 'Hallederiz anne, merak etme.', y: 0, cevap: [['anne', 'merak etme diyenler hep merak ettirir']] },
          { t: 'Saniye Teyze’yle mi konuşuyorsun?!', y: -1, cevap: [['anne', 'konuşuyorum. kadın beni senden çok arıyor']] }] },
        ['anne', 'burak bankada müdür yardımcısı oldu biliyorsun'],
        ['anne', 'dön gel demiyorum. diyorum ki odan duruyor'],
        { secenek: [
          { t: 'Biliyorum anne. Ama burada bir şey kuruyorum.', y: 1, cevap: [['anne', 'ne kuruyorsun'], ['anne', 'tamam sorma dersin. sormuyorum. aferin']] },
          { t: 'Burak’a tebrikler.', y: 0, cevap: [['anne', 'kendin söyle. o da seni soruyor']] },
          { t: 'Odamı misafir odası yapın.', y: -1, cevap: [['anne', 'yaptık zaten. yatak senin yatağın ama']] }] },
        ['anne', 'kapıyı iki kez kilitle'],
        { secenek: [
          { t: 'İki kez. Her zaman.', y: 1, cevap: [['anne', 'aferin']] },
          { t: 'Bu binada herkes zaten öyle yapıyor.', y: 0, cevap: [['anne', 'herkes yapıyorsa bir sebebi vardır']] }] }],
        sonucMetni: { iyi: 'Annen bir kalp atıyor. Sonra bir kalp daha. Sonra bir vişne fotoğrafı.', orta: 'Annen “tamam” yazıyor. Annenin “tamam”ı on dakika sürer.', kotu: 'Annen sesli mesaj atıyor. Dinlemiyorsun. Biliyorsun ne dediğini.' } },
      choices: [
        { t: 'Annene içini döktün.', to: 'c5', sonuc: 'iyi', adim: 'e3_kira.anne' },
        { t: 'Annenle kısa yazıştın.', to: 'c5' }] },
    c0: { set: 'ev', mood: G, bolum: 'Bölüm 3 · Kapıdaki Yabancı', on: ['nevzat', 'tolga'], lines: [
      [N, 'Saat onu iki geçe kapı çalıyor. Nevzat Bey’in arkasındaki adam “Günaydın” diyor. Ve sen bu sesi tanıyorsun. Duvarın öbür tarafından. Duvar_1.'],
      [N, 'Lacivert takım, kravat yok, saçlar jöleyle geriye. Ayağında çorapsız, parlak, kahverengi makosenler. Ağzında sakız, hiç durmuyor.'],
      [N, 'Nane sakızı ve o biberli parfüm. Koku senden önce içeri giriyor, Nevzat Bey’in simit kokusunu bir lokmada yutuyor.'],
      ['tolga', 'Tolga Ersoy. Nevzat amcamın yeğeni, aynı zamanda gayrimenkul danışmanı. Kombi bakımı, yıllık. Mevzuat gereği. Şükrü Usta arkadan geliyor, merdivende soluklanıyor.'],
      [N, 'Elini uzatıyor. Kocaman gümüş yüzüğü parmağına batıyor. Üstünde anahtar kabartması var. Mesleğini bu kadar mı seversin abi?'],
      [N, 'Aşağıda Saniye Teyze’nin kapısı aralık. Aralıkta bir gözlük camı Tolga’yı izliyor. Paşa’nın kuyruğu da kapının altından nöbette.'],
      [N, '“Duvar_1”i yüz kez dinledin. “Perdeler eski, atarız.” Şimdi o ses karşında durmuş, sana günaydın diyor.', 'kayit_iste'],
      [N, 'Ece gece “Biliyorum kim olduğunu. Galiba” demişti. Şimdi odasında. Kapısı iki kez kilitli.', 'ece_haber'],
      [N, 'Nevzat Bey sana bakamıyor, gözü pervazda. Dün gece telefonda “Tolga mı?” demişti. İşte Tolga.', 'nevzat_ara'],
      [N, 'Kitaplıktaki eski telefon şarjda, kayıtta. Şu an kapıyı, seni ve Tolga’yı görüyor. Pil yüzde doksan bir. Gururla.', 'kamera'],
      [N, 'Bu sabah kapıya yeni bir saç teli koymuştun. Kapıyı sen açınca düştü, fark etmedin bile. O tel artık senin ne kadar korktuğunu ölçüyor.', 'sac_teli'],
      [N, 'Nevzat Bey elinde simitle öne çıkıyor: “Kusura bakma evladım, haber vermeden. Tolga mesaj attım dedi. Attı mı?”'],
      ['tolga', 'Attım amca. Dün akşam. Gördüler. Değil mi? Evde olmanız şart değil demiştim ama olmanız da güzel. Böyle daha şeffaf.'],
      [N, '“Şeffaf.” Gözleri seni geçip salona, perdelere, sardunyalara, tavana gidiyor. Dudakları sessizce bir rakam söylüyor. Tavanı ölçüyor bu adam.'],
      [N, 'Makosenin burnu paspasına değiyor. Çekilmeni bekliyor. Ama bekleyen biri gibi değil, nasılsa geçecek biri gibi.'],
      [N, 'Merdivenden alet çantası tangırtısı. Kombici Şükrü Usta geliyor. Kapı şu an tamamen senin elinde.'],
      ['tolga', 'Ee? Girebilir miyiz? Ustanın vakti kısa. Benim de.']],
      ipucu: 'Bir sesi tanıdığını söylemek bir silahı erken çekmektir; susmak onu saklamak. Kapının hakkını savunmak ise bir sınır çizer.',
      choices: [
        { t: '“Bu sesi tanıyorum. Salı sabahı on biri on iki geçe evimdeydiniz.”', to: 'c1', set: 'tolga_yuzles', guven: { nevzat: -1 }, adim: 'e3_kira.tolga' },
        { t: 'Kenara çekil, gülümse. İzle.', to: 'c1', set: 'tolga_izle' },
        { t: '“Kiracının evine haber vermeden girilmez. Sizin sözünüz, Nevzat Bey bana söyledi.”', to: 'c1', set: 'kapi_hakki', guven: { nevzat: +1 }, adim: 'e3_kira.tolga' }] },

    c1: { set: 'ev', mood: G, on: ['nevzat', 'tolga'], lines: [
      [N, 'Tolga’nın çenesi bir an duruyor. Sonra yine çiğniyor: “Salı mı? Salı ben Ataşehir’deydim. Üç tapu, iki sözleşme. Takvimim açık, bakın isterseniz.”', 'tolga_yuzles'],
      [N, 'Nevzat Bey bir şey soracak oluyor. Tolga elini amcasının omzuna koyuyor: “Gençler amca. Her şeyi kaydediyorlar, her şeyden şüpheleniyorlar.” Nevzat Bey yere bakıyor.', 'tolga_yuzles'],
      [N, 'Kenara çekiliyorsun ve Tolga içeri girer girmez kombiye değil, doğruca salona yürüyor. Telefonunu çıkarıp tavanı, perdeleri, balkonu çekiyor. Sormadığın halde “Sigorta için” diyor.', 'tolga_izle'],
      [N, 'Tolga amcasına bakıyor. Nevzat Bey alçak sesle: “Evladım haklı. Kiracının evine girilmez. Sen öyle dedin.” Tolga sakızını yutacak gibi oluyor.', 'kapi_hakki'],
      ['tolga', 'Elbette. Haklısınız. Ben de onu diyorum. O yüzden mesaj attım. Bakın, kapıda bekliyorum. Usta girsin, ben girmem. Ben şeffaflığa inanırım.', 'kapi_hakki'],
      [N, 'Ama Şükrü Usta girer girmez Tolga da “Ustaya bir şey göstereceğim” deyip arkasından süzülüyor. Sen çizgi çekiyorsun, o makosenleriyle üstünden atlıyor.', 'kapi_hakki']],
      next: 'g3ara' },

    c1b: { set: 'ev', mood: G, on: ['nevzat', 'tolga'], lines: [
      [N, 'Şükrü Usta kısa, bıyıklı, geniş. Kombinin kapağını açıp fener tutuyor: “Vay vay vay.” Bir kombide üç vay ne arar, bilmiyorsun.'],
      [N, 'Kombi banyoda, zemin ıslak. Ece sabah yıkanmış, silmemiş. Usta’nın terlikleri de Tolga’nın makosenleri de vıcık vıcık.'],
      [N, 'Tolga banyonun kapısından içeri bir adım atıp ayaklı eski küveti çekiyor. “Bu nostaljik” diyor, “insanlar nostaljiye para verir.” Kime söylüyor bunu, küvete mi?'],
      [N, 'Tolga banyodan çıkarken ıslak fayansta bir iz bırakıyor: uzun, sivri burunlu. Topuğunda küçük bir çentik var.'],
      [N, 'Bu izi ilk kez görmüyorsun. Gardırobunun önündeki tozda da bir iz vardı. O zaman bakmamıştın. Şimdi bakıyorsun.'],
      [N, 'Tolga banyoyu çekiyor: küvet, musluklar, pencere. Deklanşör sesi Duvar_1’dekinin aynısı. Bir, iki, beş.'],
      [N, 'Nevzat Bey salonda, balkon kapısının önünde, elinde simit torbasıyla sardunyalara bakıyor. Sarı bir yaprak görüp eğiliyor, koparıyor ve avucunda tutuyor.'],
      [N, 'Sardunyaların toprağı nemli, çünkü sabah suladın. Nevzat Bey parmağını toprağa değdirip bir an gözlerini kapatıyor. Melahat sabah sulardı, sen de sabah suladın.', 'sardunya'],
      [N, 'Sardunyaların toprağı kupkuru. Nevzat Bey parmağını toprağa değdirip yeleğine siliyor ve tek kelime etmiyor. Etmemesi her şeyi söylüyor.', '!sardunya'],
      [N, 'Tolga koridorda, senin kapının önünden geçip Ece’nin kapısının önünde duruyor. Elini kola koyup indiriyor. Kapı kilitli. Bir kez daha deniyor, bu sefer yavaşça.'],
      [N, 'Üç şey birden oluyor: banyodaki iz kuruyor, salonda Nevzat Bey sarı bir yaprağı avucunda tutuyor, koridorda Tolga Ece’nin kapı kolunu bırakmıyor. Nereye koşuyorsun?']],
      ipucu: 'Bir iz birkaç dakika içinde kurur. Yaşlı bir adamın avucundaki yaprak da bir şeyin başlangıcı olabilir. Bir kapı kolu ise sorulmayı bekliyor.',
      choices: [
        { t: 'Telefonu çıkar, ıslak izi fotoğrafla. Kurumadan.', to: 'c2', set: 'iz_foto', delil: 'makosen', adim: 'e3_kira.iz', toast: 'Fotoğraf çekildi. Topuktaki çentik net.' },
        { t: 'Nevzat Bey’in yanına git: “Melahat Hanım sabah mı sulardı, akşam mı?”', to: 'c2', set: 'nevzat_sardunya', guven: { nevzat: +1 } },
        { t: 'Koridora yürü: “O kapı Ece’nin. Kilitli. Neden açmaya çalışıyorsunuz?”', to: 'c2', set: 'tolga_takip', guven: { ece: +1 } }] },

    c2: { set: 'ev', mood: G, on: ['nevzat', 'tolga', 'ece'], lines: [
      [N, 'Telefonu ıslak fayansa eğiyorsun. İz net: topuktaki çentik, sivri burun, tabanda ters bir marka yazısı. Çektin. Kanıt bu.', 'iz_foto'],
      [N, 'Fotoğrafı çektiğin anda Şükrü Usta lastik terliğiyle banyodan çıkıp izin tam üstüne basıyor ve iz siliniyor. Ama artık telefonunda, güvende.', 'iz_foto'],
      ['nevzat', 'Sabah. Hep sabah. Kahvesini içerken. Fincanı korkuluğa koyardı, bir eliyle suyu dökerdi. Ben ona “Fincanı düşüreceksin” derdim. Otuz bir yılda bir kez bile düşürmedi.', 'nevzat_sardunya'],
      [N, 'Nevzat Bey yaprağı yeleğinin cebine koyuyor ve ilk kez gözüne bakıyor: “Sen iyi bir çocuksun.” Bu yaşta bir adamdan iltifat sayılır.', 'nevzat_sardunya'],
      [N, 'Tolga elini kapı kolundan çekip gülümsüyor: “Kontrol. Eski kilitler sıkışır. Yangın olsa? Mevzuat.” Kelimeyi kalkan gibi tutuyor.', 'tolga_takip'],
      [N, 'Kapının ardında yatak gıcırdıyor. Ece uyandı. İçeriden kilit bir tur daha dönüyor.', 'tolga_takip'],
      [N, 'Şükrü Usta: “Kombi yaşlı ama ölmez. Ben gibi.” Kimse gülmüyor, kendi gülüyor. Tolga tam o sırada cebinden bir zarf çıkarıyor.'],
      [N, 'Beyaz, kalın bir zarf. Üstünde senin ve Ece’nin adları bilgisayarla yazılmış. Zarfı sana uzatıyor, Nevzat Bey ise zarfa değil, balkona bakıyor.'],
      ['tolga', 'Sözleşme yıl sonunda bitiyor. Yeni dönem için bedel güncellemesi. Piyasa koşulları. Kadıköy, biliyorsunuz. Bu evin günlüğü... yani aylığı, bu bölgede, bu metrekarede, otuz sekiz bin.'],
      [N, 'Otuz sekiz bin. Şimdi kişi başı dokuz, o zaman on dokuz. Kafede ayda kaç saat çalışıyorsun ki? Rakamlar kafanda dönüyor, hiçbiri yere inmiyor.'],
      [N, 'Nevzat Bey zarfı görmemiş gibi yapıyor, sonra dayanamıyor: “Otuz sekiz çok değil mi oğlum? Melahat’in evi bu.”'],
      [N, 'Tolga amcasının koluna giriyor, çocukla konuşur gibi: “Amca, yengem de isterdi ki sen rahat edesin. Kızına yük olmayasın. Di mi?” Nevzat Bey susuyor.'],
      [N, 'Ece’nin kapısı açılıyor. Saçlar dağınık, gözler kırmızı, siyah tişörtünde unlu bir avuç izi. Tolga onu görünce sırıtıyor.'],
      ['tolga', 'Aa, doktor hanım! Uyandırdık mı? Kusura bakmayın. Nöbetten mi geldiniz? Annenizin kefaletini hatırlıyorum, “Kızım intern, kirası aksamaz” demişti. Haklı çıktı.'],
      [N, 'Doktor hanım. Odadaki hava bir anda çekiliyor. Ece kapı kasasına tutunuyor. Yüzü maske gibi dümdüz.'],
      [N, 'Kayıp kart hattı, çağrı merkezi, gece vardiyası. Ece’nin gözü bir saniye sana kayıyor. O bir saniyede koca bir rica var: sus, ne olur sus.'],
      ['ece', 'Evet. Nöbet. Yorgunum. Otuz sekiz bin mi? Duydum. Sonra konuşuruz. Lütfen. Şimdi değil.'],
      [N, 'Tolga zarfı havada sallıyor, Nevzat Bey öksürüyor. Bir şey demen lazım. Ece’nin adına değil, kendi adına.']],
      ipucu: 'Pazarlık bir kapıyı aralık tutar, yasa onu kilitler. Susmak ise bir zarfı cebine koymaktır; sonra çıkarması zor olur.',
      choices: [
        { t: '“Otuz sekiz değil. Yirmi iki diyelim, konuşalım.”', to: 'c3', set: 'pazarlik' },
        { t: '“Kira artışı TÜFE’yle sınırlı. Bunu yazılı isteriz.”', to: 'c3', set: 'yasa', guven: { nevzat: -1 }, toast: 'Tolga’nın sakızı durdu.' },
        { t: 'Zarfı al. Hiçbir şey söyleme.', to: 'c3', set: 'sus_kabul', guven: { ece: +1 } }] },

    c3: { set: 'apartman', on: ['ece', 'tolga'], lines: [
      ['tolga', 'Yirmi iki. Güzel rakam. Ama piyasa öyle konuşmuyor. Ben konuşmuyorum, piyasa konuşuyor. Otuz iki diyelim. Size özel. Amcamın hatırına.', 'pazarlik'],
      [N, 'Otuz sekizden otuz ikiye, tek cümlede altı bin. Demek rakam baştan uydurmaymış. Nevzat Bey’in bıyığı titriyor.', 'pazarlik'],
      ['tolga', 'TÜFE. Tabii. Yasayı bilen kiracı. Ne güzel. Ben de bilirim. İhtiyaç nedeniyle tahliye de yasada var. Amcamın yeğeni evlenecek mesela. Yasada her şey var.', 'yasa'],
      [N, 'Nevzat Bey başını kaldırıp “Yeğenim kim, evlenen?” diye soruyor. Tolga gülüyor: “Örnek amca, örnek.” Ama yüzü hiç de örnek bir yüz değil.', 'yasa'],
      [N, 'Zarfı alıyorsun. Ağır değil ama elinde ağır. Tolga memnun: “İşte böyle, kibar insanlar.” Ece’nin bakışı teşekkür mü, özür mü, ayıramıyorsun.', 'sus_kabul'],
      [N, 'Tolga önden iniyor, Nevzat Bey arkadan. İkinci katta Saniye Teyze’nin kapısı ardına kadar açılıyor.'],
      ['saniye', 'Tolga. Selamın yok mu? Camımı iki kez kırdın, bir selamı çok mu görüyorsun bana?'],
      ['tolga', 'Saniye Teyze! Maşallah, hâlâ dimdik. Sizin daireye de bakarız bir gün. Bu binada değer var. Sizin daire mesela, avlu tarafı, sessiz. Turistler sessizliği sever.'],
      [N, 'Saniye Teyze kapıyı kapatmıyor. Defterini çıkarıp Tolga’nın gözünün önünde, büyük harflerle bir şey yazıyor. Resmi tutanak gibi.'],
      [N, 'Aşağıda Tolga’nın telefonu çalıyor. Bu bina her sesi yukarı taşır: “Amca imzalar. Merak etme. Yıl sonuna kadar boşalır. Fotoğraflar hazır.”'],
      [N, 'Fotoğraflar hazır. Aşağıda kapı kapanıyor, merdiven ışığı sönüyor ve karanlıkta yalnızca Ece’nin kısa, sık nefesini duyuyorsun.'],
      ['ece', 'Otuz sekiz. Ya da otuz iki. Fark etmez. Ben bu ayki dokuzu zor buldum. Ben... giderim. Başka bir ev bulurum. Sen kalabilirsin. Senin annen var, yardım eder.'],
      [N, 'Ece’nin sesi düz, kararını vermiş gibi. Ama tişörtünün ucunu büküp tutan elleri titriyor ve unlu avuç izi buruşuyor.'],
      ['ece', 'Ve evet. Doktor hanım. Annem öyle biliyor. Kefil o. Tolga da öyle biliyor. Sen de... Sen ne biliyorsun bilmiyorum. Ama bir şey biliyorsun. Gözünden anlıyorum.'],
      [N, 'Ece’nin arkasında açık kapıdan oda görünüyor: dümdüz bir yatak, bir masa. Masada yıpranmış kalın kitaplar: anatomi, fizyoloji, farmakoloji.'],
      [N, 'Kitapların üstünde uzun süredir açılmadıklarını söyleyen ince bir toz tabakası var. En üsttekinin sırtına rengi solmuş bir post-it yapıştırılmış: “Son bir sınav.”'],
      [N, 'Ece bakışını yakalayıp arkasına uzanıyor ve kapıyı yavaşça kapatıyor. Kimse kimseyi utandırmadan.'],
      [N, 'Merdiven ışığının düğmesine basıyorsun ve Ece ışıkta gözlerini kısıyor. Ağladı mı? Hayır. Bu, ağlamamak için çok çalışmış birinin yüzü.'],
      [N, 'Merdiven ışığı otuz saniye yanar. O otuz saniyede bir şey söylemen lazım. Baskı yok tabii.'],
      [N, 'Ece’nin elleri titriyor. Bu kız ilk kez senden bir şey istiyor. Ve ne istediğini bile söyleyemiyor.']],
      ipucu: 'Birlikte direnmek iki kişiyi tek bir kapıya kilitler. Ayrı durmak kapıları açık bırakır. Doğruyu istemek ise önce bir bedel ister.',
      choices: [
        { t: '“Kimse gitmiyor. Birlikte direneceğiz.”', to: 'c4', set: 'birlikte', guven: { ece: +1 }, toast: 'Işık söndü. Ece karanlıkta “Tamam” dedi.' },
        { t: '“Haklısın, bu senin sorunun. Ben kendi payımı düşüneceğim.”', to: 'c4', set: 'ayri', guven: { ece: -1 } },
        { t: '“Önce bana doğruyu söyle. Gece nerede çalışıyorsun?”', to: 'c4', set: 'dogru_iste' }] },

    c4: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', on: ['ece'], lines: [
      [N, 'Işık sönüyor ve karanlıkta Ece’nin eli bir saniyeliğine koluna dokunup çekiliyor. “Birlikte” diyor, kelimeyi ilk kez duyuyormuş gibi, “tamam, bir deneyelim.”', 'birlikte'],
      [N, 'Ece başını sallıyor: “Doğru, herkes kendi payını düşünür.” Kapısına yürüyüp iki kez kilitliyor ve bu sefer kilidin sesi kulağına çok daha yüksek geliyor.', 'ayri'],
      [N, 'Ece uzun uzun bakıyor. Işık sönüyor, cevap karanlıktan geliyor: “Söyleyeceğim. Ama bugün değil. Bugün bir şey daha kaldıramam.” Kilit dönüyor.', 'dogru_iste'],
      [N, 'Öğle oldu ve zarf mutfak masasında, açılmadan duruyor. Açmasan da içinde ne yazdığını biliyorsun. Üstünde Ece’nin ve senin adın bilgisayar harfleriyle yan yana.'],
      [N, 'Okumadan imzaladığın ortak kira sözleşmesini çıkarıyorsun. Madde 4: “Kiracı, kiralananı başkasına kullandıramaz.” Madde 9: “Kefil: Hülya Demir. Annesi.”'],
      [N, 'Kefilin altında Bursa’lı bir numara. Kenarda el yazısı bir not: “Kızım tıp fakültesi altıncı sınıf, intern doktor.”'],
      [N, 'Tolga’nın yazılı isteme sözüne cevabı zaten hazırmış. Kâğıt Nevzat Bey’in dili demiştin. Tolga da bu dili konuşuyor, hem de senden çok daha akıcı.', 'yazili'],
      [N, 'Nevzat Bey’in kırmızı iplikli anahtarı aklına geliyor. “Olmaması lazım.” Tolga bu sabah anahtarlığa hiç bakmadı. Belki gerek yoktu.', 'anahtar_sor'],
      [N, 'Zarfı açıyorsun. Antetli tek sayfa: “1 Ocak itibarıyla aylık kira bedeli 38.000 TL olarak güncellenecektir. Kabul etmemeniz halinde...” Gerisini okumuyorsun.'],
      [N, 'Sayfanın arkasında kurşun kalemle, Tolga’nın kendine notu: “6 numara fotolar tamam. 5 numara? Duvar sorunu.” Yani Umut’un duvarı. Adam notunu zarfın arkasına unutmuş.'],
      [N, 'Telefonun titriyor, Umut: “Bugün beşte iskelede vapur düdüğü kaydı yapacağım. Akşamüstü düdükleri başka olur. Gelmek ister misin? Ekipman taşımaya yardım. Yani... gel.”'],
      [N, 'Bir mesaj daha, Ege: “Ortak! İskele sesleri lazım! Beşte Kadıköy iskelesinde misin? Simit benden. Ciddi ol, bu bir ders.”'],
      [N, 'İkisi de beşte, ikisi de iskelede, ikisi de aynı düdüğü istiyor. Ekranda iki mesaj alt alta bekliyor.'],
      [N, 'Balkonların arasındaki boşluktan Umut’a bir çay uzatmıştın ve o bardağı hâlâ geri vermedi. Korkuluğunda duruyor, içine de bir dal nane koymuş.', 'umut_cay'],
      [N, 'Ege’yle merdiveni kaydetmek için sözleşmiştiniz. Dün akşam kırk iki basamağı çizip yollamış, her basamağın üstünde bir nota var.', 'ege_merdiven'],
      [N, 'Kafede ikisini tanıştırmıştın, şimdi ikisi de aynı düdüğün peşinde. Tesadüf mü? Kadıköy’de tesadüf yoktur derler, herkes herkesi bir yolunu bulup bulur.', 'tanistir'],
      [N, 'Annenden yazılı mesaj. Annen yazmayı sevmez, yazıyorsa iş ciddi: “Teyzen dedi ki Kadıköy’de kiralar ikiye katlanmış. Doğru mu? Sana ne kadar dediler?”'],
      [N, 'Annen nereden biliyor ya? Teyzenin komşusunun oğlu emlakçıymış. Bütün emlakçılar aynı merdivende. Cevap yazmıyorsun.'],
      [N, 'Bir mesaj daha: “Babana söylemedim. Ama gelirsen evin hazır. Odanı boyattık. Mavi.” Sen dönmeden odanı boyatmışlar. Bir oda, bir ihtimal için hazırda bekliyor.'],
      [N, 'Zarf, telefon, kapalı kapı. Duvarın öbür tarafında Umut bir kablo makarası düşürüyor. Beşe üç saat var.'],
      [N, 'Umut mu, Ege mi? Ya da ikisi birden. Valla zor seçim.']],
      ipucu: 'Bir akşamüstü iki kişiye birden verilemez. Ya da verilir ve o akşam üç kişinin akşamı olur.',
      choices: [
        { t: 'Umut’a yaz: “Geliyorum. Ekipmanı ben taşırım.”', to: 'g3nev', set: 'iskele_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Geliyorum. Simit iki tane olsun.”', to: 'g3nev', set: 'iskele_ege', guven: { ege: +1 } },
        { t: 'İkisine de yaz: “Beşte iskelede. Hep birlikte kaydederiz.”', to: 'g3nev', set: 'iskele_ucu', toast: 'İki mesaj da okundu. İki cevap da gelmedi.' }] },

    c5: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Kadıköy iskelesi, akşamüstü beş. Güneş Haydarpaşa’nın arkasına iniyor, su turuncu. Vapurlar yanaşıp kalkıyor, her biri ayrı tonda düdük çalıyor.'],
      [N, 'Bir martı turistin elindeki simidi kapıp gidiyor. Simitçi ağlayan turiste bedava simit uzatıyor. Kadıköy işte.'],
      [N, 'Umut iskelenin ucuna tripod kurmuş, mikrofon suya dönük. Sana ağır bir kutu uzatıyor: “Kablolar. Kalbimin bir parçası.”', 'iskele_umut'],
      [N, 'Ege simitçinin önünde iki simitle bekliyor. Kayıt cihazı yok, telefon var: “Telefon da kaydeder. Profesyoneller abartıyor.”', 'iskele_ege'],
      [N, 'İkisi de orada, iskelenin iki ucunda. İkisi de el sallıyor. Sonra birbirlerini görüyorlar. Eller aynı anda iniyor.', 'iskele_ucu'],
      [N, 'Ege tripoda yürüyüp Umut’a simit uzatıyor. Umut “Rüzgârlığa kırıntı dökme” diyor. Ege kırıntıyı tam rüzgârlığın üstüne döküyor. Kaza değil.', 'iskele_ucu'],
      [N, 'Karaköy vapuru yanaşırken kalın, karnında titreyen bir düdük çalıyor. Herkes susuyor. Kayıt ışığı kırmızı.'],
      ['umut', 'Bu düdük re bemol. Karaköy vapuru hep re bemol. Beşiktaş’ınki daha tiz. Eminönü’nünki biraz bozuk, bir kere söyledim kaptana, gücendi.', 'iskele_umut'],
      [N, 'Umut kulaklığın bir tekini sana veriyor. Kablo kısa, kafalar yaklaşmak zorunda. Kayıttaki deniz gerçeğinden daha yakın geliyor.', 'iskele_umut'],
      ['ege', 'Bu düdük lacivert. Sonra bir şerit turuncu. Sonuna doğru biraz mor. Ben bunu çizeceğim. Hocaya da derim: hocam, bu mor, kanıtı yok.', 'iskele_ege'],
      [N, 'Ege defterini açıp düdüğü çiziyor: kalın bir lacivert çizgi, ucunda kıvrılan bir turuncu. Altına iki küçük insan ekliyor. Biri simit tutuyor, biri tutmuyor.', 'iskele_ege'],
      [N, 'Düdük kavgası: biri re bemol diyor, öbürü lacivert. İkisi de sana dönüyor. Sen simidini yiyorsun.', 'iskele_ucu'],
      [N, 'Bir balıkçı motoru düdükle aynı anda çalışmış. Umut “Felaket” diyor, Ege “Şaheser.” Aynı anda.', 'iskele_ucu'],
      [N, 'Umut kulaklığını taç takar gibi senin başına geçiriyor. Bir şey çalmıyor. İkiniz de sadece bekliyorsunuz.', 'iskele_umut'],
      [N, 'Ege simidinin susamlarını tek tek ayıklayıp martılara atıyor. “Pazarlık” diyor, “susamı veriyorum, simidi istemiyorlar. Martılarla anlaşılır, insanlarla anlaşmak zor.”', 'iskele_ege'],
      [N, 'Bir süre konuşmadan oturuyorsunuz. İskelenin tahtaları altınızda hafifçe sallanıyor ve aralarından görünen su önce yeşil, sonra siyah. Bir vapur daha yanaşıyor.'],
      [N, 'Yanındaki kişi sana dönüyor: “Hep çok dikkatlisin. Her şeyi sayıyorsun; basamakları, kavanozları, kilitleri. Ne oluyor o evde? Ya da sende?”'],
      [N, 'Soru basit, cevabı değil. Kayıt ışığı hâlâ kırmızı yanıyor, bir martı tripodun tepesine konuyor ve kimse onu kovmaya kalkmıyor.']],
      ipucu: 'İskelede açılan konu, açtığın kişinin kalbinde nereye konacağını da belirler. Bazen bir sır, bazen bir gülüş daha yakına getirir.',
      choices: [
        { t: 'Evi anlat: reçeli, kapüşonluyu, sesi, Tolga’yı.', to: 'c6', set: 'paylas' },
        { t: 'Anneni anlat: Burak’ı, bankayı, “dön gel”i.', to: 'c6', set: 'aile_ac', guven: { umut: +1, ege: +1 } },
        { t: '“Bende bir şey yok. Yalnızca dikkatli birini arıyorum.”', to: 'c6', set: 'flort', guven: { umut: +1, ege: +1 }, toast: 'Martı havalandı. Kimse fark etmedi.' }] },

    c6: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Anlatıyorsun: kavanoz, “Teşekkür ederim”, kapüşonlu, koku, sabah on birdeki ses, Tolga, otuz sekiz bin.', 'paylas'],
      [N, 'Bir kez bile sözünü kesmiyor. Sonunda tek soru: “Peki teşekkür eden kim?” Asıl kafanı kurcalayan sorunun bu olduğunu o an anlıyorsun.', 'paylas'],
      [N, 'Annenden söz ediyorsun. Sesli mesajlarından, teyzenden, Burak’ın kadrosundan, babanın sandalyeye bakışından. Ağzından çıkınca hepsi biraz küçülüyor, ama ağırlığından hiçbir şey kaybetmiyor.', 'aile_ac'],
      [N, 'Gülümsüyor: “Benimki de öyle.” Herkesin bir “dön gel”i var demek.', 'aile_ac'],
      [N, 'Cümle havada kalıyor. Karşındaki ne diyeceğini bilemiyor, sonra gülüyor, kulakları kızarıyor. Martı bile havalanıyor.', 'flort'],
      ['umut', 'Ben dikkatliyim. Bir öksürüğü, bir nefesten ayırırım. Bir sesi milisaniyesine kadar keserim. Bu bir referans mektubu sayılır mı?', 'iskele_umut'],
      ['ege', 'Ben hiç dikkatli değilim. Ama dikkatli insanları çizmeyi severim. Kaşlarını çatarken. Şimdi çattığın gibi. Dur, çizeceğim.', 'iskele_ege'],
      [N, 'Su tahtaların arasında şapırdıyor. Bir kadın telefonda “Vapurdayım” diyor, daha binmemiş. Kadıköy herkese beş dakikalık yalan hakkı tanır.'],
      [N, 'Sonra gözün bir şeye takılıyor. Turnikelerin yanında, ince uzun, on yedi yaşlarında biri. Üstünde bir kapüşonlu.'],
      [N, 'Gri bir kapüşonlu, kolları dirseklerden incelmiş, göğsünde soluk ama buradan bile okunan bir logo: fakültenin logosu. Senin kapüşonlun.'],
      [N, 'Çocuk avucundaki bozuklukları sayıp simitçiye uzatıyor. Simitçi saymadan alıyor, bir simit, sonra bir tane daha veriyor, ikincisi ikram. Çocuk başıyla teşekkür ediyor.'],
      [N, 'Çocuk simidi ikiye bölüp yarısını kapüşonlunun cebine, yani senin cebine koyuyor. Öbür yarısını yürürken, çok aç biri gibi hızlı hızlı yiyor.'],
      [N, 'Kapüşon başında, yüzü seçilmiyor. Bir an iskeleye bakıyor ama seni tanımıyor. Peki sen onu tanıyor musun?'],
      [N, 'Ece’nin telefonundaki fotoğraf: bisikletli, gri kapüşonlu çocuk. O on yaşındaydı, bu on yedi. Aynı kaşlar mı? Bu uzaklıktan bilemezsin.'],
      [N, 'Çocuk rıhtım boyunca Yeldeğirmeni’ne doğru yürüyüp kalabalığa karışıyor ve her adımda biraz daha küçülüyor. Bir otobüs geçerken onu bir an saklıyor.'],
      [N, 'Yanındaki kişi bakışını takip edip “Ne oldu?” diye soruyor. Çocuk otobüsün arkasından yeniden beliriyor ve köşeye yaklaşıyor. Üç saniye, belki dört.']],
      ipucu: 'Koşan biri kalabalıkta iz bırakır ama gürültü de yapar. Bir fotoğraf sessizdir. Bırakmak ise bazen bir kapıyı açık tutar.',
      choices: [
        { t: 'Koş. Peşinden git.', to: 'c7', set: 'kovala', delil: 'kapusonlu', adim: 'e3_kira.kapusonlu' },
        { t: 'Telefonu kaldır, yakınlaştır, fotoğraf çek.', to: 'c7', set: 'foto_cek', delil: 'kapusonlu', adim: 'e3_kira.kapusonlu' },
        { t: 'Bırak. Simidini yiyen birinin peşine düşülmez.', to: 'c7', set: 'birak', guven: { ece: +1 } }] },

    c7: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun. Turnike, simitçi, bebek arabası, kalabalık. Köşede çocuk yok. Yerde bir otobüs bileti: Bursa İstanbul, tek yön.', 'kovala'],
      [N, 'Tarih üç hafta önce. Senin taşınmandan bir gün önce. Tek yön, dönüş yok. Arkanda biri nefes nefese adını söylüyor.', 'kovala'],
      [N, 'Telefonu kaldırıp yakınlaştırıyorsun, çekiyorsun. Çocuk köşeyi dönüyor. Yüz bulanık ama göğüsteki logo net. Bir de ayakkabılar: eski, beyaz spor ayakkabı.', 'foto_cek'],
      [N, 'Spor ayakkabı, makosen değil. Gardırobun önündeki izi bu ayaklar bırakmadı. Yani bu işte iki ayrı kişi var.', 'foto_cek'],
      [N, 'Bırakıyorsun. Çocuk kapüşonlunla gidiyor. İçinde tuhaf bir rahatlık var. Kapüşonlun en azından birini ısıtıyor.', 'birak'],
      [N, 'Yanındaki kişi nefes nefese sana yetişip “Kim o?” diye soruyor. Bilmiyorsun. Ama kapüşonlunu biliyorsun, ve simidinin yarısını cebine koyan birinin aç olduğunu da.', 'kovala'],
      [N, 'İskeleden ayrılırken vapur düdük çalıyor. Kime sorduğuna göre re bemol ya da lacivert.'],
      [N, 'Gece eve dönüyorsun. Merdivende Saniye Teyze, elinde mama kabı. Paşa kaba değil sana geliyor. Kedi için büyük taviz.'],
      ['saniye', 'Ece kız akşam çıkmadı, {kh}. Hep yedide çıkar. Hızlı adım. Bu akşam çıkmadı. Ama evde de değil. Ben iki kez kapıyı dinledim. Ses yok. Ne giriş var ne çıkış. Defterimde boşluk var.'],
      [N, 'Defterini açıyor: “10.00: T., N., usta. 11.30: T. çıktı, N. çıktı. 17.00: altı numara çıktı.” Yani sen. Sonra koca bir boşluk. Ece’nin ne çıkışı var ne girişi.'],
      [N, 'Kenarda bir not: “T. merdivende telefonda: fotolar hazır.” Saniye Teyze duymadığını da yazar. Bunu duymuş.'],
      ['saniye', 'Bu kızı merak ediyorum, {kh}. Bir buçuk yıldır sabahları kapıma sıcak ekmek bırakır. Bu sabah bırakmadı. Ekmek gelmeyince anlıyor insan.'],
      [N, 'Kapını açıyorsun. Ece’ninki kapalı. Kural 2’yi ilk kez bozup çalıyorsun, cevap yok. Kolu indiriyorsun, kilitli. Arıyorsun, telefonu kapalı. Mesaj atıyorsun, tek gri tik.'],
      [N, 'Saat on bir. Gece Fırını. Ece’nin ekmek kokusu, unlu parmaklar, yanıklar, “Hastanede misin.” Montunu alıyorsun.'],
      [N, 'Sokaklar bomboş. Fırının vitrini buğulu, arka kapı açık, un kokusu sokağa taşıyor.'],
      [N, 'Kasaların yanında duruyorsun. İçeri girmek Ece’nin izin vermediği bir kapıdan geçmek demek. Ama Ece’nin telefonu kapalı ve eve gelmedi.'],
      [N, 'İçeride beyaz önlüklü, beyaz bıyıklı, iri bir adam. Elinde bir tepsi ekmek. Başıyla “Buyur” diyor.'],
      [N, 'Bu, ekmekler yanıyor diye bağıran ses olmalı, Cemal Abi. Hamurcu tezgâhı boş, bonesi bir çiviye asılı. Bone çivide, sahibi bilinmez bir yerde.'],
      [N, 'Cemal Abi ellerini önlüğüne siliyor: “Ekmek mi? Kapalıyız, gece toptan çıkıyoruz.” Ama gözleri başka şey soruyor: sen kimsin?'],
      [N, 'Ne diyeceksin? Ev arkadaşı mı, akraba mı, yoksa hiçbir şey demeyip bir not mu bırakacaksın?']],
      ipucu: 'Bir fırıncıya kim olduğunu söylemek, Ece’nin sırrına girmenin anahtarıdır. Yalan söylemek kapıyı açar ama arkasında bir borç bırakır.',
      choices: [
        { t: '“Ece’yi arıyorum. Ev arkadaşıyım. Eve gelmedi.”', to: 'c8', set: 'firin_durust', guven: { ece: +1 } },
        { t: '“Ece’nin kuzeniyim. Ailesi merak ediyor.”', to: 'c8', set: 'firin_kuzen', guven: { ece: -1 } },
        { t: 'Bir kâğıda “Ece, evde bekliyorum” yaz, bonesinin yanına bırak.', to: 'c8', set: 'firin_not' }] },

    c8: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Cemal Abi’nin yüzü yumuşuyor: “Kayıp kart hattı, ha?” Kocaman güldü: “Bana da ilk gün bir şey anlattı. Sonra hamuru gördüm. Hamur yalan söylemez.”', 'firin_durust'],
      [N, 'Cemal Abi’nin yüzü kepenk gibi iniyor: “Ailesine söyle, Ece iyi. Hastanede, nöbette.” Yalanı ezbere biliyor. Demek daha önce de söylemiş.', 'firin_kuzen'],
      [N, 'Kâğıdı okuyor: “Evde bekliyorum. Ece’nin bekleyeni var demek. İyi.” Kâğıdı katlayıp kendi cebine koyuyor.', 'firin_not'],
      [N, 'Fırının ağzını kapatıyor, turuncu ışık sönüyor. Bir tabureye oturup ayağıyla sana da bir tabure itiyor.'],
      [N, '“Bir buçuk yıldır burada. Gece onda gelir, sabah altıda çıkar. Hamuru benden iyi yoğurur. Elleri sıcak. Doktor elleri, derdim. Gülmezdi.”'],
      [N, 'Bir somunu ikiye bölüyor, içinden buhar yükseliyor, ve hayır demene fırsat vermeden yarısını sana uzatıyor. “Ye” diyor, “ekmek reddedilmez, bu fırının kuralı.”'],
      [N, 'Ekmek sıcak, kabuğu çıtır, içi yumuşacık. Ece’nin eve getirdiği, menemenle yediğiniz ekmek bu. Ece’nin elleriyle yoğrulmuş ekmek.'],
      [N, 'Cemal Abi bir süre konuşmuyor, fırının taşından gelen ısı yüzüne vuruyor. Sonra çok alçak sesle, sanki fırın dinliyormuş gibi, konuşmaya başlıyor.'],
      [N, '“Bugün aradı, gelemem dedi. Kardeşi hastaymış, ateşi varmış.” Sonra ağzından kaçanı duymuş gibi duraksıyor: “Kuzeni. Kuzeni. Ben karıştırdım, yaşlandım.”'],
      [N, 'Kardeşi. Ece’nin telefonundaki çocuk, kuzenim Bursa’da dediği. İskeledeki kapüşonlu çocuk. Bursa, İstanbul, tek yön. Parçalar daha yerine oturmuyor, ama birbirlerine yaklaşıyor.'],
      [N, 'Duvarda un firmasının takvimi. Perşembeler kırmızıyla işaretli, yanlarında minik notalar.'],
      [N, '“Perşembeleri erken çıkar. Köşedeki Arka Oda’da şarkı söyler. Para için değil. Onun için alkış ekmekten değerli.” Baba gibi gülümsüyor.'],
      [N, 'Kese kâğıdına üç somun, iki poğaça koyuyor. “Ece’ye götür. Yemek yemiyor bu kız. Kendine değil, başkasına ayırıyor.”'],
      [N, 'Telefon titriyor. Umut: “Neredesin? Tavanda ses var. Senin tarafta, yukarıda. Biri öksürüyor. İnsan öksürüğü bu, eski ev öksürüğü değil.”'],
      [N, 'Bir mesaj daha: “Ben öksürük keserim, öksürük tanırım. Bu ateşli bir öksürük. Genç biri.” Umut sesi tanıyor, sen de kâğıttaki sıcaklığı.'],
      [N, 'Cemal Abi bakışından bir şey anlıyor ama söylemiyor. “Git. Ama yavaş git. Korkan insan kaçar, kaçan insan geri gelmez.”'],
      [N, 'Parmak boğumları kalın, tırnaklarının altında hamur. Otuz yıldır aynı iş. Ece’ninkiler bir buçuk yıldır. Doktor elleri.'],
      [N, 'Kalkıyorsun. Sözleşmedeki numarayı sabah kaydetmiştin: Hülya Demir, annesi. Tek tuş. Ya da eve koş. Ya da bir soru daha.']],
      ipucu: 'Bir anneyi aramak bir kapıyı kırmaktır; içeride kim varsa korkar. Eve koşmak hızlıdır. Bir soru daha ise ipin ucunu sağlamlaştırır.',
      choices: [
        { t: 'Eve koş. Kese kâğıdını sıkıca tut.', to: 'c9', set: 'eve_kos', guven: { umut: +1 } },
        { t: '“Cemal Abi, kardeşi kaç yaşında? Ne zamandır burada?”', to: 'c9', set: 'cemal_sor' },
        { t: 'Hülya Demir’in numarasını ara.', to: 'c9', set: 'hulya_ara', guven: { ece: -2 } }] },

    c9: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun. Sağ, sol, balina, kapalı gözler. Ekmekler hâlâ sıcak. Apartman kapısı yine kâğıtla aralık.', 'eve_kos'],
      [N, 'Cemal Abi düşünüyor: “On yedi. Üç haftadır. Bir gece Ece’nin peşinden geldi, ayakkabısı yırtık, sırtında çanta. Ben sormadım, sen de sorma. Ama yemek götür.”', 'cemal_sor'],
      [N, 'Üç çalış, bir kadın açıyor: “Alo? Ece? Ece sen misin kızım?” Ağzını açıyorsun, ses çıkmıyor. Kadın üçüncü kez “Ece?” diyor.', 'hulya_ara'],
      [N, 'Kapatıyorsun. Bir saniye sonra Hülya Demir geri arıyor. Bir kez, iki kez. Telefon cebinde titreyerek eve kadar sana eşlik ediyor.', 'hulya_ara'],
      [N, 'Apartmanın önünde yukarı bakıyorsun: senin karanlık balkonun, Umut’un mavi ekran ışığı. Ve ikisinin üstünde o küçük çatı penceresi.'],
      [N, 'İlk gece orada bir ışık görmüştün. Göz yanılması demiştin. Şimdi camın arkasına bir şey asılmış. Battaniye mi?'],
      [N, 'Kırk iki basamağı merdiven ışığına basmadan, karanlıkta çıkıyorsun, artık ezberledin. Kutunun açıldığı, biraz gıcırdayan otuz dokuzuncu basamağa basmadan geçiyorsun.'],
      [N, 'Üçüncü kat. Umut’un kapısı aralık, içerisi karanlık. Biri kapının arkasında dinliyor.'],
      [N, 'Yukarıda, çatı arasının demir kapısının altından ince, mavi bir ışık sızıyor. Telefon ekranı gibi.'],
      [N, 'O yeni, parlak asma kilidi daha önce görmüştün. Şimdi açık ve halkasından sarkıyor. Kapı kapalı, ama kilitli değil.', 'cati_bak'],
      [N, 'Saniye Teyze’nin defterinde salı ve perşembe sabahları makosenli biri yukarı çıkıyordu. Peki geceleri kim çıkıyor? Saniye Teyze geceleri uyur, defter de.', 'saniye_defter'],
      [N, 'Üç basamak, dört, kapının önündesin. İçeriden bir öksürük. Uzun, derin, ateşli, genç bir göğüsten. Sonra çok alçak bir kadın sesi.'],
      ['ece', 'Şunu iç. Hepsini. Yarısını değil, hepsini. Ateşin otuz dokuz. Yarın sabah hâlâ böyleyse seni... seni bir yere götürürüm.'],
      [N, 'Ece’nin sesi bu. Seninle on dört dakika konuşan, “Kapım kapalıysa çalma” diyen ses. Şimdi gece yarısı bir çatı arasında birine ilaç içiriyor.'],
      [N, 'Genç, ateşten kısılmış bir erkek sesi: “Abla. Ev arkadaşın beni gördü. İskelede. Kapüşonluyu tanıdı.” Sessizlik. “Bana baktı abla.”'],
      [N, 'Abla. Kuzen değil, abla. Ece: “Sus. Biri var.” Mavi ışık sönüyor. Kapının ardında iki kişi nefesini tutuyor.'],
      [N, 'Sen de tutuyorsun. Ekmeklerin kokusu kapının altından içeri sızıyordur. Ece bu kokuyu tanır. Bir adım geri mi, bir adım ileri mi?'],
      [N, 'Kalbin küt küt. Merdiven ışığı sönmek üzere.']],
      sure: 8,
      ipucu: 'Kapıyı çalmak bir sırrı ikiye böler. Dinlemek onu bütün tutar ama sana ait olmaz. Bir kese ekmek ise bazen bir cümleden çok şey söyler.',
      choices: [
        { t: 'Kapıyı yavaşça çal. Üç kez.', to: 'c10', set: 'cati_cal' },
        { t: 'Kıpırdama. Dinlemeye devam et.', to: 'c10', set: 'cati_dinle', guven: { ece: -1 }, varsayilan: true },
        { t: 'Kese kâğıdını kapının önüne bırak. Üstüne yaz: “Cemal Abi’den. Ben aşağıdayım.” İn.', to: 'c10', set: 'cati_not', guven: { ece: +1 }, toast: 'Kapının ardında biri ağladı. Çok kısa.' }] },

    c10: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'safak', son: true, on: ['ece?cati_cal'], lines: [
      [N, 'Üç tık. Kapı bir parmak aralanıyor. Ece’nin kıpkırmızı gözlü yüzü aralığı tamamen kapatıyor, arkası görünmüyor.', 'cati_cal'],
      ['ece', 'Lütfen. Sabah. Sabah her şeyi anlatacağım. Şimdi değil. O hasta. Lütfen in. Kimseye söyleme. Lütfen.', 'cati_cal'],
      [N, 'Kese kâğıdını aralıktan uzatıyorsun. Ece alıp kokluyor ve bir an gözlerini kapatıyor. “Cemal Abi” diyor. Kapı kapanıyor ve kilit içeriden takılıyor.', 'cati_cal'],
      [N, 'Kıpırdamıyorsun. Beş dakika sessizlik. Sonra öksürük yine başlıyor, bir kolun içine bastırılmış. Senin kapüşonlunun koluna. Sessizce iniyorsun.', 'cati_dinle'],
      [N, 'Kese kâğıdına bir şey yazıp kapının önüne bırakıyorsun. Otuz dokuzuncu basamağa basmadan iniyorsun. Arkandan tek, bastırılmış bir hıçkırık.', 'cati_not'],
      [N, 'Evdesin, ışıkları yakmadan karanlık mutfakta oturuyorsun. Buzdolabı uğulduyor ve tavanın üstünde bir yerde iki insan var, biri ateşler içinde.'],
      [N, 'Duvardan tek tık, sonra Umut’tan mesaj: “İyi misin?” “Bilmiyorum” yazıyorsun. Duvar bir kez daha tıklıyor. Buradayım.'],
      [N, 'Bir şey yapmak lazım. Annenin her hastalıkta yaptığını yapıyorsun: dolabın dibindeki tarhanayı kaynatıyorsun.'],
      [N, 'Tarhananın ekşi, sıcak kokusu, annenin mutfağının kokusu, bütün evi dolduruyor. Bir termosa doldurup merdivene açılan kapının önüne, yukarı bakacak şekilde bırakıyorsun.'],
      [N, 'Yarım saat sonra termos yok. Ses duymadın. Yerinde büyük, yuvarlak, eğri harflerle bir kâğıt: “Annem de yapardı.”'],
      [N, 'Saat üç, dört. Ece inmiyor. Tavandan arada bir gıcırtı, bir fısıltı. Sonra uzun bir sessizlik.'],
      [N, 'Zarf masada, otuz sekiz bin. Yanında sözleşme. Madde 4: kiralananı başkasına kullandıramaz. Çatı arası kiralanana dahil mi? Avukat olsan bilirdin.'],
      [N, 'Umut’un duvarı saatte bir tıklıyor. Nöbet. İkiniz de uyumuyorsunuz. İkiniz de bunu biliyorsunuz.'],
      [N, 'Bir cevapsız arama daha, dördü on bir geçe, Hülya Demir. Mesaj: “Kimsiniz? Ece’yle mi ilgili? Lütfen arayın.”', 'hulya_ara'],
      [N, 'Ece’nin tıp kitapları aklına geliyor. Ateşi otuz dokuz olan bir genç, yanında ona ilaç içiren, tıp kitaplarını tozlandırmış bir abla.'],
      [N, 'Ece doktor değil. Ama bu gece bir çatı arasında bir doktorun yapacağı her şeyi yapıyor.'],
      [N, 'Pencereden yanıp sönen sokak lambasına bakıyorsun, şafak sökmek üzere. Fırın sabah altıda kapanır, ama Ece bu sabah fırından gelmeyecek. Yukarıdan inecek.'],
      [N, 'Kural 3: Gece dörtte gelirsem bir şey sorma. Dört geçti, Ece gelmedi. Sorulacak bir şey yok. Beklenecek.'],
      [N, 'Saat beşi on iki geçe telefonun titriyor: Ece’den uzun, noktalama işaretleri titizlikle yerleştirilmiş tek bir mesaj. Bir kez okuyorsun, sonra bir kez daha.'],
      [N, '“Bana bir şey olursa annem arayacak. Ona hiçbir şey söyleme. Ne fırını, ne çatıyı, ne onu. Lütfen. Sabah anlatacağım. Söz.”'],
      [N, 'Bir fotoğraf daha: boş bir kese kâğıdı, iki ekmek kabuğu ve ateşten kızarmış, uzun parmaklı bir el. Başparmak havada.'],
      [N, 'Gözlerin kapanıyor. Ama kafanda bir soru dönüyor: bu çocuk kim ve neden saklanıyor?']],
      gelecek: 'Sabah Ece aşağı iniyor, ama tek başına değil. Ve Ece’nin anlatacağı ilk şey çatı arasındaki çocuk değil: Gece Fırını, yarım kalmış bir tıp fakültesi ve annesinin iki hafta sonraki ziyareti.' }
  }
};
