import { N } from '../_ortak.js';

// Yalıdaki Sır · 1. Sezon · Bölüm 1: "Sofra"
// Yemek, Selim'in gelişi, ipotek itirafı, zarf, iskele, mahzen.
// Bitiş: sandık açılır, mektup okunur, Kenan merdivende belirir (`son: true`).
// Bayraklar: acik (zarf herkesin önünde), yuzles (Selim'le sofrada yüzleşme), selim (Selim'e inanıldı),
// demir_kapi (mahzendeki demir kapıya bakıldı). Güven: selim.
export const bolum1 = { ad: 'Sofra', start: 'b1', nodes: {
  b1: { bolum: 'Bölüm 1 · Sofra', on: ['muzeyyen', 'kenan'], lines: [
    [N, 'Boğaz’da bir sonbahar akşamı. Karahanlı Yalısı’nın uzun yemek masasında çatal sesinden başka ses yok. Babaannen bu akşam herkesi çağırdı; nedenini kimseye söylemedi.'],
    ['muzeyyen', '{ad}, {evlat}. Doktorum bana fazla vakit vermedi. Bu gece, ben hayattayken, yalının kime kalacağını açıklayacağım.'],
    ['kenan', 'Babaanne, böyle konuşma. Hem açıklanacak bir şey yok. Otel zinciri teklifini yeniledi. İmzalarız, hepimiz kurtuluruz.'],
    ['muzeyyen', 'Kurtulmak mı? Neyden kurtulacakmışız Kenan?'],
    [N, 'Kenan cevap vermiyor. Tam o sırada kapı çalıyor. Hatice Kalfa misafiri içeri alıyor ve sen nefes almayı unutuyorsun.']], next: 'b1b' },
  b1b: { on: ['muzeyyen', 'selim', 'kenan'], lines: [
    [N, 'Kapıdaki adam Selim. Üç yıl önce, düğününüze bir hafta kala, tek satır yazmadan ortadan kaybolan nişanlın.'],
    ['selim', 'İyi akşamlar. Arslan Otelleri adına geldim... Merhaba {ad}.'],
    ['kenan', 'Selim Bey’i ben çağırdım. Teklifi kendisi sunacak.']],
    ipucu: 'Bu karar sonu değiştirmez ama Selim’in iskelede sana nasıl açılacağını belirler.',
    choices: [{ t: 'Buz gibi davran: “Hoş geldiniz Selim Bey. Paltonuzu alayım mı?”', to: 'b1c', toast: 'Selim gözlerini kaçırdı.' },
              { t: 'Herkesin önünde sor: “Üç yıl önce neden gittin?”', to: 'b1c', set: 'yuzles', toast: 'Babaannen çatalını bıraktı.' }] },
  b1c: { on: ['muzeyyen', 'selim', 'kenan'], mood: 'gergin', lines: [
    ['selim', 'Bunu burada konuşamam {ad}. Ama konuşacağım. Bu gece. Söz.', 'yuzles'],
    ['selim', 'Teklifimiz açık Müzeyyen Hanım. Yalnız bilmeniz gereken bir şey var: yalı on aydır bankaya ipotekli. On gün içinde borç kapanmazsa satışa gerek kalmayacak. Banka el koyacak.'],
    ['muzeyyen', 'İpotek mi? Bu evin tapusu benim kasamda durur. Kim ipotek ettirmiş?'],
    [N, 'Kimse konuşmuyor. Herkes Kenan’a bakıyor. Kenan ise masa örtüsüne.'],
    ['kenan', 'Ben ettirdim. Şirket üç yıldır batık babaanne. Maaşları, senin hastane faturalarını, bu sofradaki gümüşü... Hepsini o parayla ödedim. Sen üzülme diye.'],
    [N, 'Babaannen ayağa kalkmak istiyor, kalkamıyor. Eli göğsüne gidiyor. Hatice Kalfa koşup koluna giriyor ve onu odasına çıkarıyor.']], next: 'b1d' },
  b1d: { on: ['kenan', 'selim'], lines: [
    [N, 'Salonda üçünüz kalıyorsunuz. Geri çekilirken sırtın piyanoya çarpıyor; kapağın altından sararmış bir zarf düşüyor. Üstünde dedenin el yazısı: “Yalı için. Zamanı gelince.”']],
    ipucu: 'Zarfı herkesin önünde açarsan Kenan da sandığın peşine düşer.',
    choices: [{ t: 'Zarfı ikisinin de önünde aç', to: 'b1e', set: 'acik' },
              { t: 'Zarfı kimse görmeden cebine at', to: 'b2', toast: 'Sır şimdilik yalnızca sende.' }] },
  b1e: { on: ['kenan', 'selim'], mood: 'gergin', toast: 'Kenan artık sandığı biliyor.', lines: [
    [N, 'Yüksek sesle okuyorsun: “Bu yalıyı 1984’te bir gecede, bir kumar masasında kaybettim. Onu bana geri veren, bahçıvanımız Rıfat’tır. Karşılığında tek bir şey istedi: sessizlik. Asıl tapu mahzende, sandıktadır.”'],
    ['kenan', 'Ver onu bana. {ad}, ver dedim!'],
    [N, 'Kenan mektubu elinden kapıp salondan çıkıyor. Selim’in yüzü kireç gibi. “1984” dediğin anda ona bir şey oldu.']], next: 'b2' },
  b2: { set: 'iskele', bolum: 'Gece · İskele', on: ['selim'], lines: [
    [N, 'Nefes almak için iskeleye çıkıyorsun. Boğaz simsiyah. Arkandan ayak sesleri geliyor.'],
    ['selim', 'Söz vermiştim. Dinlersen anlatacağım.', 'yuzles'],
    ['selim', '{ad}. Beş dakika. Sonra istersen bir daha yüzümü görmezsin.', '!yuzles'],
    ['selim', 'Düğünden bir hafta önce babaannen beni buraya, bu iskeleye çağırdı. Bana tek bir isim söyledi: Nevzat Arslan. Babam.'],
    ['selim', '1984’te deden bu yalıyı bir kumar masasında kaybetmiş. Kazanan adam benim babammış. Babaannen “o adamın oğlu bu eve damat giremez” dedi. Haklıydı. Ben de sana anlatacak yüzü bulamadım.'],
    [N, 'Üç yıldır beklediğin cevap buymuş. Bir kumar masası; sen doğmadan önce oynanmış.'],
    ['selim', 'Babam o geceden beri bu yalıyı istiyor. Beni de bunun için gönderdi. Ben satın almaya gelmedim {ad}. Seni uyarmaya geldim: bankadaki iş onun işi. On gün sonra yalı zaten onun olacak.']],
    ipucu: 'Selim’e güvenirsen finalde yeni bir seçenek açılır.',
    choices: [{ t: 'Ona inan: “O zaman bana yardım et. Babana karşı.”', to: 'b2b', set: 'selim', guven: { selim: +1 }, toast: 'Selim başını salladı. Bu sefer kaçmadı.' },
              { t: 'Onu kov: “Bu iskeleden bir kere gittin. Yine git.”', to: 'b2b', guven: { selim: -1 }, toast: 'Selim gitti. Giderken bir kere dönüp baktı.' }] },
  b2b: { set: 'iskele', on: ['hatice', 'selim?selim'], lines: [
    [N, 'İskelenin ucunda bir fener beliriyor. Hatice Kalfa. Boynundaki zincirde, kırk yıldır taşıdığı küçük pirinç anahtar parlıyor.'],
    ['hatice', '{Kh}, babaannen uyudu. Uyumadan önce bana tek bir şey söyledi: “Sandığı {ad} açsın.”'],
    ['hatice', 'Bu anahtarı bana rahmetli deden verdi. “Neyi açtığını sorma, günü gelince anlarsın” dedi. Kırk yıl sormadım.'],
    ['hatice', 'Acele edelim. Kenan Bey elinde levyeyle mahzene indi.', 'acik'],
    ['hatice', 'Kenan Bey çalışma odasında, bankayla bağıra bağıra konuşuyor. Vaktimiz var ama çok değil.', '!acik']], next: 'b3' },
  b3: { set: 'mahzen', bolum: 'Mahzen', on: ['hatice', 'selim?selim'], lines: [
    [N, 'Mahzen taş, rutubet ve eski şarap kokuyor. Mum ışığında tozlu bir sandık duruyor. Hemen arkasında, duvara gömülü paslı bir demir kapı var.'],
    [N, 'Sandığın kilidinde taze levye izleri var. Kenan denemiş, açamamış. Yukarıdan ayak sesleri geliyor.', 'acik'],
    ['hatice', 'Anahtar kilide uyuyor {kh}. Benim elim titriyor. Sen çevir.']],
    ipucu: 'Demir kapı bu gece açılmayacak ama onu gördüğünü unutma. Aile sırrı sandıkta.',
    choices: [{ t: 'Anahtarı çevir, sandığı aç', to: 'b3b' },
              { t: 'Önce demir kapıya bak: dedem onu neden gizlemiş?', to: 'b3d', set: 'demir_kapi' }] },
  b3b: { set: 'mahzen', on: ['hatice', 'selim?selim'], son: true, lines: [
    [N, 'Sandıktan üç şey çıkıyor: Rıfat Efendi adına düzenlenmiş asıl tapu, bir kumar senedi ve dedenin ikinci mektubu.'],
    [N, 'Mektubu okuyorsun: “Rıfat yalıyı geri almak için bütün birikimini, teknesini, her şeyini verdi. Çünkü torununu korumak istiyordu. Müzeyyen bilmez: Hatice benim kızımdır.”'],
    [N, 'Mum titriyor. Hatice Kalfa mektubu senden alıyor, bir kere daha okuyor, sonra duvara tutunuyor.'],
    ['hatice', 'Ben... Ben kırk yıl bu evin hizmetçisi sandım kendimi. Baban benim kardeşimmiş. Sen benim yeğenimsin.'],
    ['selim', '{ad}, bu tapu Rıfat Efendi adınaysa Kenan’ın ipoteği geçersiz. Ne banka ne de babam bu yalıya dokunabilir.', 'selim'],
    [N, 'Merdivenlerde bir gölge beliriyor. Kenan. Her şeyi duymuş.']], 
    gelecek: 'Gelecek bölümde: Kenan mumu kâğıtlara yaklaştırıyor ve kararı sana bırakıyor.' },
  // Demir kapı: hikâyeyi bitirmez, `demir_kapi` bayrağını koyar ve sandığa döner (gizli son için).
  b3d: { set: 'mahzen', on: ['hatice', 'selim?selim'], lines: [
    [N, 'Demir kapıya yaklaşıyorsun. Pas, parmaklarının arasında un gibi dağılıyor. Kilidin olması gereken yerde bir delik yok; pirinçten küçük bir çapa kabartması var.'],
    [N, 'Kulağını soğuk demire dayıyorsun. Çok derinden bir uğultu geliyor. Su sesi gibi. Ya da çok eski bir motorun.'],
    ['selim', 'Bu kapının arkası Boğaz’a çıkıyor olmalı. Yalının altında başka ne var {ad}?', 'selim'],
    ['hatice', 'Deden bu kapıya kimseyi yaklaştırmazdı {kh}. Ben de hiç sormadım. Gel, sandığa dönelim. Kenan Bey her an inebilir.']],
    next: 'b3b' }
} };
