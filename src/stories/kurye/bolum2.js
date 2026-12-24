import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 2: "Kapıya Bırakıldı"
// Mekânlar: apartman (Saadet Hanım, Mert), kafe (Lezzet Durağı), sokak, hastane (Selin'in gece veteriner kliniği).
// Yeni karakter: Selin (veteriner, gece nöbeti). Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   savci_polis / savci_cengiz / savci_uyu        savcı telefonuna ilk tepki
//   anneye_saadet / anneye_sakla / anneye_saka     annenle telefonda
//   nazmiye_soyle / nazmiye_sakla / tuba_ogren     Lezzet Durağı'nda Saadet meselesi
//   selin_ozur / selin_laf / selin_mama            Selin'le ilk karşılaşma
//   telefon_al / telefon_dinle / telefon_isaret    savcı yeniden arayınca (dinle: numara_gordu)
//   cuma_mert / cuma_selin / cuma_prim             cuma gecesi
//   mert_ses / mert_cati / mert_kac                (cuma_mert)
//   selin_dikis / selin_kahve / selin_kac          (cuma_selin)
//   prim_volkan / prim_yalniz / prim_cemo          (cuma_prim)
//   grup_itiraz / grup_sessiz / grup_volkan        cuma gecesi grup

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   g2soguk soğuk açılış (gizli numara) -> b0 · g2saadet Saadet Hanım'la büyük harfli yazışma (sohbet)
//   g2nazmi arka kapıda Nazmi Usta (uzun konuşma) · g2kanit Saadet Hanım'a kanıt göster (kanıt) · b4 süreli karar (varsayılan: dinle)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g2_usta_soz / g2_usta_limon / g2_usta_sus
export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Perşembe gecesi puanın 4,87’den 4,79’a düştü. Sebep: “çorba soğuktu.” Bütün grubun puanı aynı gece düştü.'],
    ['Saadet Hanım’ın telefonunda sahte bir e-Devlet mesajı gördün.', 'delil_sms'],
    ['Saadet Hanım telefonunu sana uzattı. Senin acelen vardı.', 'saadet_gec'],
    ['Volkan Telegram’dan “avukat evrakı” taşıyor. Tanesi bin beş yüz lira.'],
    ['Gece dört onda Saadet Hanım’dan bir sipariş notu geldi: “SAVCI OLDUĞUNU SÖYLEDİ. KORKTUM.”']],
  gorevler: [
    { id: 'k2_hafta', ad: 'Bir haftayı idare et', alt: 'Saadet Hanım “bir hafta idare et” dedi. Bir haftada bir dolandırıcıyı tanıman gerek.',
      adimlar: [{ id: 'saadet', ad: 'Saadet Hanım’ın güvenini kaybetme' }, { id: 'kanit', ad: 'Ona bir kanıt göster' }, { id: 'numara', ad: 'Arayan numarayı aklına yaz' }, { id: 'anne', ad: 'Annene danış' }], gerek: 3,
      odul: { guven: { saadet: +1 }, not: 'Saadet Hanım sana daha çok güveniyor · sezon ipucu: dolandırıcılar parayı bir “görevli kurye”yle alır.' } },
    { id: 'k2_yan', ad: 'Usta’nın limonu', yan: true, alt: 'Nazmi Usta otuz yıldır Saadet Hoca’nın çorbasına limon kaçırıyor. Neden?',
      adimlar: [{ id: 'usta', ad: 'Nazmi Usta’yı dinle' }],
      odul: { not: 'Nazmi Usta’nın sırrını öğrendin. Sende kalsın.' } }],
  nodes: {
    g2soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Bir mutfak masası. İki kâse mercimek, biri dokunulmamış. Masanın ortasında bir telefon titriyor. Ekranda: “Gizli numara.”'],
      [N, 'Kibar, sakin, resmî bir erkek sesi: “Yanınızda kimse var mı şu an?”'],
      [N, 'Yetmiş dokuz yaşında bir kadın sana bakıyor. Gözlerini kaçırmadan “Yok” diyor. “Yalnızım.”'],
      [N, 'Bu masaya oturmak için önce sabahın dördünde seksen iki basamak çıkman gerekecek.']],
      next: 'b0' },
    b0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 2 · Kapıya Bırakıldı', on: ['saadet'], lines: [
      [N, 'Saat dört yirmi. Saadet Hanım kapıyı zinciri takılıyken açıyor. Sabahlığının üstüne bir hırka almış, elinde o çatlak ekranlı telefon.'],
      ['saadet', 'Geldin mi? Geldin. Allah razı olsun. İçeri gir, sesimiz çıkmasın. Duvarların kulağı var demişti.'],
      [N, 'Kim demişti? Soruyu sormana gerek kalmıyor. Saadet Hanım seni salona çekiyor, sesini fısıltıya indiriyor.'],
      [N, 'Dün gece mesajı birlikte silmiştiniz. Saadet Hanım bunu hatırlıyor, telefonu sana o yüzden bu kadar kolay uzatıyor.', 'saadet_uyar'],
      [N, 'Dün “acelem var” deyip telefonu geri vermiştin. Saadet Hanım şimdi telefonu sana uzatırken bir an duraksıyor. Sonra yine uzatıyor. Başka kimi var ki?', 'saadet_gec'],
      [N, 'Dün Cengiz’e bıraktığınız sesli mesajın cevabı hâlâ yok. Saadet Hanım telefonu eline alır almaz önce oraya bakıyor. Yok.', 'saadet_yegen'],
      ['saadet', 'Gece birde aradılar. Bir adam. Çok kibar. “Ben Savcı Kemal Bey” dedi. “İstanbul Cumhuriyet Başsavcılığı.” Arkada telsiz sesleri vardı, evladım. Polis telsizi.'],
      ['saadet', 'Dedi ki benim adıma bir banka hesabı açılmış. O hesaptan terör örgütüne para gitmiş. Ben mağdurmuşum ama soruşturma gizliymiş. Kimseye söylersem ben de şüpheli olurmuşum.'],
      [N, 'Saadet Hanım ellerini dizlerinin üstünde birleştirmiş. Parmakları titriyor. Kırk yıl sınıfta yirmi beş çocuğu susturmuş bir kadının parmakları.'],
      ['saadet', 'Bir de dedi ki kapıya gelen kimseye güvenme. “Polisin içinde de onların adamları var.” Ama sen polis değilsin. Sen Nazmi’nin çocuğusun. Sana söyleyebilirim, değil mi?'],
      [N, 'Kafanın içinde bir şey tık diye oturuyor. Bunu biliyorsun. Haberlerde gördün. Annen hastanede anlatmıştı. Gece aranan yaşlılar, “savcıyım” diyen sesler, kapıya gelen “görevliler.”'],
      [N, 'Ama Saadet Hanım haberleri izlemiyor. Saadet Hanım Fransızca romanlar okuyor. Ve şu an karşındaki bir savcı değil, korkmuş bir öğretmen.'],
      [N, 'Salonun köşesindeki ev telefonu sessiz. Ama yanına bir not kâğıdı konmuş, Saadet Hanım’ın titrek el yazısıyla: “Savcı Bey. Sabah tekrar arayacak. Telsizi duydum.” Telsizi duydum kelimesinin altı çizili.'],
      [N, 'Pamuk kucağına atlıyor. Saat dört yirmi beş. Saadet Hanım sana bakıyor, bir cevap bekliyor.']],
      ipucu: 'Korkmuş birine doğruyu söylemenin birçok yolu var. Bazısı kapıyı açar, bazısı zinciri bir halka daha sıkar.',
      choices: [
        { t: '“Bu adam savcı değil, dolandırıcı. Polisi arayalım, hemen.”', to: 'b0b', set: 'savci_polis', guven: { saadet: -1 } },
        { t: '“Cengiz Bey’i bir daha arayalım. Aileye söylemek suç değil.”', to: 'b0b', set: 'savci_cengiz', guven: { saadet: +1 } },
        { t: '“Siz uyuyun. Sabah gelir, sakin kafayla konuşuruz.”', to: 'b0b', set: 'savci_uyu', guven: { saadet: +1, puan: +1 } }] },

    b0b: { set: 'apartman', mood: 'gece', on: ['saadet'], lines: [
      [N, 'Telefonu çıkarıp yüz elli beşi tuşluyorsun. Saadet Hanım elini senin elinin üstüne koyuyor. Sertçe. Yetmiş dokuz yaşında bir el bu kadar güçlü olmamalı.', 'savci_polis'],
      ['saadet', 'Yapma! Söyledi sana. Polisin içinde onlar var. Sen arayınca benim adım çıkar. Beni şüpheli yaparlar. Ben kırk yıl bu devlete hizmet ettim evladım.', 'savci_polis'],
      [N, 'Telefonu indiriyorsun. Saadet Hanım’ın yüzü bembeyaz. Dolandırıcı ona tam bunu öğretmiş: yardım edecek herkesten korkmayı.', 'savci_polis'],
      [N, 'Cengiz’i bir daha arıyorsunuz. Uzun uzun çalıyor. Sonra bir kadın sesi: “Aradığınız kişiye şu anda ulaşılamıyor.” Saadet Hanım telefonu indiriyor, “Gece dört” diyor, “uyuyordur, çocuk.”', 'savci_cengiz'],
      ['saadet', 'Cengiz kırk yaşında. Ama benim için çocuk. Sabah tekrar ararım. Söz.', 'savci_cengiz'],
      [N, 'Saadet Hanım başını sallıyor ve ilk defa omuzları biraz iniyor. “Sabah” diyor. “Sabah iyidir. Sabah her şey küçülür.” Ama telefonu yastığının altına koyuyor.', 'savci_uyu'],
      [N, 'Kapıdan çıkarken Saadet Hanım bileğini tutuyor. Gözlüğünün arkasındaki gözler kocaman.'],
      ['saadet', 'Kimseye söyleme. Nazmi’ye bile. Savcı Bey dedi ki bu iş bir haftada biter. Bir hafta. Sen beni bir hafta idare et, ben seni bir ömür idare ederim.'],
      [N, 'Merdivenleri iniyorsun. Seksen iki basamak. Her basamakta kafanda aynı cümle: kimseye söyleme. Dolandırıcının en sevdiği cümle bu. Bunu biliyorsun.'],
      [N, 'Aşağıda Fıstık’ın üstünde bir kedi uyuyor. Kovmuyorsun. Selenin kenarına oturup sabahın ilk ezanını dinliyorsun. Kurtuluş’ta ezan üç ayrı camiden, üç ayrı hızda okunur.'],
      [N, 'Telefonunda yeni bir bildirim. Kapıda: “Dün gece harika iş çıkardın şampiyon! Bugün de prim günü!” Kapıcık bir yumruk kaldırmış. Kanatlı bir paketin yumruğu olur mu? Bu uygulamada olur.']],
      next: 'g2saadet' },

    // Mini oyun (sohbet): sabah altı, Saadet Hanım büyük harfle yazıyor (gözlüğü yok).
    g2saadet: { set: 'sokak', lines: [
      [N, 'Sabah altı. Daha eve varmadan telefon titriyor. Saadet Hanım. Büyük harflerle.']],
      ipucu: 'Korkmuş biri sana yazıyorsa, cevabın bir kapı. Fazla zorlarsan kapanır.',
      oyun: { tur: 'sohbet', kim: 'saadet', soru: 'Saadet Hanım uyuyamamış. Yazıyor.', akis: [
        ['saadet', 'GÜNAYDIN EVLADIM. UYUDUN MU'],
        ['saadet', 'BEN UYUYAMADIM. PAMUK DA UYUYAMADI. İKİMİZ PENCEREDEYİZ'],
        { secenek: [
          { t: 'Uyuyun biraz. Öğlen çorbayla gelirim.', y: 1, cevap: [['saadet', 'PEKİ. MERCİMEK. KÜÇÜK AYRAN'], ['saadet', 'BİR DE BİSKÜVİ. PAMUK İÇİN DEĞİL']] },
          { t: 'Kimseye söylemedim, merak etmeyin.', y: 0, cevap: [['saadet', 'AFERİN. SEN İYİ ÇOCUKSUN']] },
          { t: 'Bir daha ararsa açmayın.', y: -1, cevap: [['saadet', 'AÇARIM. SAVCI O. AÇMAZSAM ŞÜPHELİ OLURUM']] }] },
        ['saadet', 'BÜYÜK HARFLE YAZIYORUM ÇÜNKÜ GÖZLÜĞÜMÜ BULAMADIM. KIZMA'],
        { secenek: [
          { t: 'Kızmıyorum. Büyük harf güzel.', y: 1, cevap: [['saadet', 'RAUF DA ÖYLE DERDİ. BÜYÜK HARF NETTİR DERDİ']] },
          { t: 'Caps lock’u kapatayım mı size?', y: 0, cevap: [['saadet', 'O NE EVLADIM. KAPATMA. KORKARIM']] }] },
        ['saadet', 'BİR HAFTA. SÖZ VER'],
        { secenek: [
          { t: 'Söz.', y: 1, cevap: [['saadet', 'MERCİ']] },
          { t: 'Söz veremem Saadet Hanım. Ama yanınızdayım.', y: 0, cevap: [['saadet', 'YANIMDA OL YETER'], ['saadet', 'ÖĞLEN GEL']] }] }],
        sonucMetni: { iyi: 'Saadet Hanım bir kalp gönderiyor. Yanlışlıkla iki tane. Belki yanlışlıkla değil.', orta: 'Saadet Hanım çevrimdışı oluyor. Penceresinde bir ışık hâlâ yanıyor.', kotu: 'Saadet Hanım mesajları siliyor. Ama sende duruyorlar.' } },
      choices: [
        { t: 'Saadet Hanım’la yazıştın. Öğlen çorbayla gideceksin.', to: 'b1', sonuc: 'iyi', adim: 'k2_hafta.saadet' },
        { t: 'Saadet Hanım’la kısaca yazıştın.', to: 'b1' }] },

    // Arka kapıda Nazmi Usta: uzun, karşılıklı konuşma.
    g2nazmi: { set: 'kafe', on: ['nazmi'], lines: [
      [N, 'Paketi alıp çıkarken Nazmi Usta seni arka kapıya çağırıyor. Soğuk hava deposunun önü, bir kasa limon, bir de devrik bir tabure.'],
      ['nazmi', 'Otur bir dakika. Çorba bekler. Ben de bekleyemem ama bekliyorum.'],
      ['nazmi', 'Hoca ilk geldiğinde, Rauf Hoca öleli bir hafta olmuştu. Şu cam kenarına oturdu. Bir mercimek söyledi. Üç saat içti.'],
      [N, 'Nazmi Usta bir limonu eline alıp çeviriyor. Bıçağı yok elinde. Sadece çeviriyor.'],
      ['nazmi', 'Üç saatte bir kâse çorba soğur, ısınır, yine soğur. Ben de her soğuduğunda yenisini koydum. Yanına da limon.'],
      ['nazmi', 'Hoca hiç sormadı limon nereden geliyor. Ben de hiç söylemedim. Otuz yıl. Bir kere bile.'],
      ['nazmi', 'Hoca’nın derdi artık benim de derdim. Sen anlattın, ben dinledim. Kepçe şahit.', 'nazmiye_soyle'],
      [N, 'Nazmi Usta limonu kasaya geri koyuyor. Sana bakıyor. Bakışı kepçe vuruşu gibi: tek, net.'],
      ['nazmi', 'Şimdi sen söyle. O kapıya her gün sen çıkıyorsun. Hoca iyi mi?']],
      tepki: [
        { satir: 2, secenekler: [{ t: 'Üç saat mi?', y: 0, ifade: 'saskin', cevap: 'Üç saat. Ben saydım. Saatime baktım, çorbaya baktım.' }, { t: '(sessizce dinle)', y: 0 }, { t: 'Siz de bekledin.', y: 1, ifade: 'gulumse', cevap: 'Ben ocağın başındaydım zaten. Bekledim sayılmaz.' }] },
        { satir: 5, secenekler: [{ t: 'Hiç mi?', y: 0, cevap: 'Hiç. Söylersen limon değil, sadaka olur.' }, { t: 'Ben de söylemem.', y: 1, ifade: 'gulumse', cevap: 'Aferin. Bu mutfakta madalya böyle takılır.' }, { t: 'Söylemek lazım.', y: -1, ifade: 'kizgin', cevap: 'Her şeyi söylemek lazım değil evladım.' }] }],
      ipucu: 'Nazmi Usta’ya ne dersen, Hoca’nın çorbasına bir dilim daha düşer ya da düşmez.',
      choices: [
        { t: '“İyi değil Usta. Ama sizin limonunuzu seviyor.”', to: 'g2nazmi2', set: 'g2_usta_soz', adim: 'k2_yan.usta' },
        { t: '“Limonu da bana verin, ben götürürüm.”', to: 'g2nazmi2', set: 'g2_usta_limon', adim: 'k2_yan.usta' },
        { t: '“İyi Usta. İyi.” Kalk.', to: 'g2nazmi2', set: 'g2_usta_sus' }] },

    g2nazmi2: { set: 'kafe', on: ['nazmi'], lines: [
      ['nazmi', 'Seviyor. Otuz yıldır seviyor, bir kere söylemedi. Öyle insanlar vardır. Sevgisini limon gibi kabuğunda saklar.', 'g2_usta_soz'],
      [N, 'Nazmi Usta önlüğünün ucunu parmaklarında döndürüyor. Gözü yerde. Sonra kalkıp kepçeyi tencereye üç kere vuruyor. Üç vuruş: herkes işine.', 'g2_usta_soz'],
      ['nazmi', 'Al. İki dilim. Biri Hoca’ya, biri sana. Seninki dolandırıcıya karşı. Vitamin.', 'g2_usta_limon'],
      [N, 'Limonları cebine koyuyorsun. Cebin limon kokuyor. Kapıda’nın turuncu çantası bile bir an limon kokuyor.', 'g2_usta_limon'],
      ['nazmi', 'İyi mi? Yüzün öyle demiyor. Neyse. Sen bilirsin. Ama yüzünü Hoca’ya götürme, o yüz okur.', 'g2_usta_sus'],
      [N, 'Nazmi Usta tabureyi düzeltip mutfağa dönüyor. Kapıda bir an duruyor, dönmeden “Çorba soğumasın” diyor.', 'g2_usta_sus'],
      [N, 'Arka kapı kapanıyor. Sokakta bir kedi limon kasasının kokusunu alıp burnunu buruşturuyor. Kediler limonu sevmez. Saadet Hoca sever.']],
      next: 'b3' },

    b1: { tel: { ad: 'Annen', tur: 'dm' }, set: 'sokak', on: [], lines: [
      [N, 'Sabah sekiz. Üç saat uyudun. Telefon çalıyor, ekranda “Annem” yazıyor. Nöbetten çıkmış, servis bekliyor.'],
      ['anne', 'Uyandın mı? Bugün dersin var mı? Ben eve geliyorum, sen çıkarken kahvaltını et. Peynir buzdolabında, zeytin dolapta.'],
      [N, 'Annen kütüphaneye gittiğini sanıyor. Dün “Derslere gidiyorum” dediğin cümle şimdi telefonun içinde bir taş gibi duruyor.', 'anne_yalan'],
      [N, 'Dün “Biraz zorlanıyorum” demiştin. Annen bunu unutmamış. Sesindeki o ekstra yumuşaklık ondan.', 'anne_yarim'],
      [N, 'Dün soruyu çaya boğmuştun. Annen bugün soruyu sormuyor bile. Sadece “Dersin var mı” diyor, cevabı beklemeden peynire geçiyor.', 'anne_konu'],
      [N, 'Annenin arkasında hastanenin sesleri. Anons, sedye tekerleği, biri “hemşire” diye bağırıyor. Annen hemşire değil, hasta bakıcı. Ama herkes ona hemşire der, o da düzeltmekten vazgeçmiş.'],
      ['anne', 'Bu gece bir teyze getirdiler acile. Seksen yaşında. Tansiyonu fırlamış. Neden biliyor musun? Biri aramış, “oğlunuz kaza yaptı, para lazım” demiş. Kadın parayı vermiş, sonra oğlu kapıdan girmiş.'],
      [N, 'Kalbin bir vuruş atlıyor. Annen devam ediyor, sesi yorgun ama öfkeli.'],
      ['anne', 'Yaşlılar utanır. Kandırıldıklarını kimseye söylemezler. Torunları bile bilmez. Sen bir gün böyle bir şey görürsen, utandırma. Ama susma da. Tamam mı?'],
      [N, 'Annen sana bunu şimdi, tam bu sabah söylüyor. Evrenin bir mizah anlayışı var. Kötü bir mizah anlayışı.'],
      [N, 'Saadet Hanım’ın “kimseye söyleme” sözü bir yanında, annenin “susma” sözü öbür yanında. İkisi de senden bir şey istiyor.']],
      ipucu: 'Annen hastanede her gece bu tür hikâyeler dinliyor. Ona ne kadarını söylersen o da sana o kadarını öğretir.',
      choices: [
        { t: '“Anne, bir müşterim var. Ona da aynısını yapıyorlar galiba.”', to: 'b2', set: 'anneye_saadet', guven: { anne: +1 }, adim: 'k2_hafta.anne' },
        { t: '“Tamam anne. Görürsem söylerim.” Başka bir şey deme.', to: 'b2', set: 'anneye_sakla' },
        { t: '“Anne, beni ararlarsa para verme, ben kaza yapmam, Fıstık yapar.”', to: 'b2', set: 'anneye_saka', guven: { anne: +1 } }] },

    b2: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Anlatıyorsun. Annen hiç sözünü kesmiyor. Sonunda tek bir şey söylüyor: “Kadın sana güveniyorsa, o güveni bozma. Ama yalnız bırakma.” Servis geliyor, telefon kapanıyor.', 'anneye_saadet'],
      [N, 'Annen “Aferin” diyor. Sonra servis geliyor, telefon kapanıyor. Bu ailede her şey aferin’le başlar ve servis’le biter.', 'anneye_sakla'],
      [N, 'Annen gülüyor. Uzun zamandır duymadığın bir gülüş, hastanenin koridorunda yankılanıyor. “Fıstık’a söyle” diyor, “annenin de beli var.” Servis geliyor, telefon kapanıyor.', 'anneye_saka'],
      [N, 'Öğlen on iki. Lezzet Durağı tıklım tıklım. Mutfak bir savaş alanı, Nazmi Usta da general. Kepçeyi tencereye üç kere vuruyor: geldin mi?'],
      [N, 'Dün ayakta oturup çorba içtiğin tabure seni bekliyor. Nazmi Usta bugün tabağı önüne koyarken bir şey demiyor. Dün yeterince dedi.', 'corba_otur'],
      ['tuba', 'Boğa! Tekerlekli bir şey oldu mu? Olmadı mı? Olacak. Bugün de dikkat et.', 'tuba_burc'],
      [N, 'Tuba fiş yazıcısından çıkan sipariş notlarını yüksek sesle okuyor. Bu onun öğlen eğlencesi. Mutfaktaki herkes dinliyor, bulaşıkçı Hamza bile musluğu kısıyor.'],
      ['tuba', 'Dinleyin. “Soğan olmasın ama soğanın tadı olsun.” Bu ne demek dayı? Soğanın ruhu mu olsun?'],
      ['nazmi', 'Soğanı kokla, sonra koyma. Ruhu geçer.'],
      ['tuba', 'Bir tane daha. “Kurye güler yüzlü olsun. Bugün kötüyüm.” Kurye senin terapistin mi kardeşim? Kurye de kötü!'],
      ['tuba', 'Bu da benim favorim: “Lütfen kapıya bırakın ama kapıya bırakmayın, komşu alıyor.” Nereye bırakalım? Rüyana mı?'],
      [N, 'Mutfak gülmekten çalkalanıyor. Nazmi Usta bile bıyığının altından gülüyor. Sonra kepçeyi bırakıp sana dönüyor. Sesi değişiyor.'],
      ['nazmi', 'Saadet Hoca bu sabah siparişi telefonla verdi, uygulamadan değil. Sesi tuhaftı. Sesi tuhaf olan müşteriyi otuz yıldır tanırım. Neyi var bu kadının?'],
      [N, 'Tuba hemen kulak kabartıyor. Tuba’nın kulakları kristal kürelerden daha hassas. Saadet Hanım’ın sesi hâlâ kafanda: Nazmi’ye bile söyleme.']],
      ipucu: 'Bu mutfakta bir sırrın ömrü, bir çorbanın soğuma süresinden kısadır. Ama bazı sırlar paylaşılınca hafifler.',
      choices: [
        { t: 'Nazmi Usta’yı kenara çek. Sessizce anlat.', to: 'b2b', set: 'nazmiye_soyle', guven: { saadet: -1 } },
        { t: '“Yaşlılık usta. Uyuyamamış.” Geçiştir.', to: 'b2b', set: 'nazmiye_sakla', guven: { saadet: +1 } },
        { t: 'Tuba’ya dön: “Sen de bir şey duydun mu? Volkan’ın VIP işleri falan?”', to: 'b2b', set: 'tuba_ogren' }] },

    b2b: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Nazmi Usta’yı soğuk hava deposunun önüne çekiyorsun. Anlatıyorsun. Usta hiç kıpırdamadan dinliyor, sadece önlüğünün ucunu parmaklarının arasında büküyor.', 'nazmiye_soyle'],
      ['nazmi', 'Hoca söyleme dedi, sen söyledin. Doğru yaptın, yanlış yaptın, bilmiyorum. Ama ben de bilmiş oldum. Artık iki kişiyiz. İki kişi bir kişiden ağırdır.', 'nazmiye_soyle'],
      [N, 'Nazmi Usta sana uzun uzun bakıyor. İnanmıyor. Ama zorlamıyor da. “Peki” diyor. “Yaşlılık.” Kepçeyi bir kere vuruyor. Tek vuruş: sonra konuşacağız.', 'nazmiye_sakla'],
      [N, 'Tuba gözlerini kısıyor. Sonra fiş yazıcısının arkasına eğilip fısıldıyor.', 'tuba_ogren'],
      ['tuba', 'Duydum. Volkan dün akşam Bomonti’ye bir zarf götürmüş. Yaşlı bir adamdan almış zarfı, başka bir arabaya vermiş. Araba plakasızmış. Hamza görmüş, Hamza’nın kuzeni orada kapıcı.', 'tuba_ogren'],
      ['tuba', 'Hamza bana söyledi, ben sana söylüyorum, sen kimseye söyleme. Bu mahallede bilgi böyle akar. Kanalizasyon gibi.', 'tuba_ogren'],
      [N, 'Yaşlı bir adam. Bir zarf. Plakasız bir araba. Bir şey midene oturuyor ve çorbayla alakası yok.', 'tuba_ogren'],
      [N, 'Ekranda Saadet Hanım’ın siparişi: mercimek, küçük ayran, bir de yeni bir şey. “Bir paket bisküvi. Pamuk için değil.” Pamuk bisküvi yemez zaten. Saadet Hanım yalnız yemek yemek istemiyor.'],
      [N, 'Ama uygulama Saadet Hanım’ın siparişinin önüne başka bir sipariş yamamış. Market siparişi. Feriköy. Adres: “Feriköy Gece Veteriner Kliniği.”'],
      [N, 'Market listesi: “İki simit, bir ayran, bir kutu kedi maması, tavuklu, böbrek dostu. Lütfen böbrek dostu. Böbrek dostu olmayanı geri gönderirim.”'],
      ['tuba', 'Böbrek dostu kedi maması. Bu bir veteriner. Ya da kedisine çok düşkün bir terörist.'],
      [N, 'Marketten mamayı alıyorsun. Rafta üç tür var. Birinin üstünde böbrek resmi var. Böbrek mi, fasulye mi, emin değilsin. Onu alıyorsun.']],
      next: 'g2nazmi' },

    b3: { set: 'hastane', on: ['selin'], lines: [
      [N, 'Feriköy Gece Veteriner Kliniği. Bir apartmanın zemin katı. Camında bir kedi silueti, altında “Yirmi dört saat açık. Gerçekten.” Gerçekten kelimesi sonradan eklenmiş, başka bir renk kalemle.'],
      [N, 'İçeri giriyorsun. Antiseptik, ıslak köpek, bir de kahve kokusu. Bekleme salonunda bir adam kucağında bir kaplumbağa tutuyor. Kaplumbağa sana bakıyor. Sen kaplumbağaya bakıyorsun.'],
      [N, 'Tezgâhın arkasından biri çıkıyor. Yirmi beş yaşlarında, saçları bir kalemle topuz yapılmış, yeşil önlüğünde kedi tüyleri. Yaka kartında “Veteriner Hekim Selin” yazıyor. Gözlerinin altı annenin gözlerinin altı gibi.'],
      ['selin', 'Üç dakika geç kaldın. Uygulama bana her saniyeni gösteriyor biliyorsun, değil mi? Market durağında iki dakika durdun. Mama mı seçtin, hayatını mı sorguladın?'],
      [N, 'Poşeti uzatıyorsun. Selin mamayı çıkarıp etikete bakıyor. Bir kaşını kaldırıyor.'],
      ['selin', 'Böbrek dostu. Aferin. Çoğu kurye köpek maması getiriyor. Biri bir keresinde balık yemi getirdi. Kediye. Balık yemi.'],
      [N, 'Sonra gözü elinin üstüne kayıyor. Dün gece Pamuk’un tırmaladığı yer kızarmış, biraz da şişmiş. Fark etmemiştin bile.'],
      ['selin', 'O ne? Kedi mi? Göster. Hayır, çekme elini. Ben hayvan doktoruyum ama sen de teknik olarak hayvansın. Memeli. Kurye türü.'],
      [N, 'Selin elini tutup tezgâhın üstüne çekiyor, bir pamuğa bir şey döküyor. Yakıyor. Selin özür dilemiyor.'],
      ['selin', 'Kedi tırmığını hafife alma. Kedi tırmığı ateş yapar. Bunu bilmeyen tek meslek kurye. Bir de ses mühendisleri, bilmem neden.'],
      [N, 'Bekleme salonundaki adam kaplumbağasını sana doğru çeviriyor, sanki o da izlesin diye. Kaplumbağanın adı Sezar’mış. Adam bunu kimse sormadan söylüyor.'],
      [N, 'Selin pamuğu çöpe atıyor. Gözleri bir an seninkilerle buluşuyor. Sivri, yorgun, ama içinde gülmeye hazır bir şey. Sıra sende.']],
      ipucu: 'Sivri dil bazen bir kapıdır, bazen bir duvar. Hangisi olduğu senin cevabının tonuna bağlı.',
      choices: [
        { t: '“Geç kaldığım için özür dilerim. Eline sağlık, doktor.”', to: 'b3b', set: 'selin_ozur', guven: { selin: +1, puan: +1 } },
        { t: '“Kurye türü memeli, gece veterinerinden tedavi aldı. Puanımı kırma.”', to: 'b3b', set: 'selin_laf', guven: { selin: +1 } },
        { t: '“Mamayı ben seçtim bu arada. Fasulye resmi sandım.”', to: 'b3b', set: 'selin_mama', guven: { selin: +1 } }] },

    b3b: { set: 'hastane', on: ['selin'], lines: [
      [N, 'Selin bir an şaşırıyor. Belli ki kuryeler ona özür dilemiyor. “Rica ederim” diyor, sonra öksürüyor, sanki kibarlık boğazına kaçmış gibi.', 'selin_ozur'],
      [N, 'Selin gülüyor. Kısa, burnundan bir gülüş, hemen bastırıyor. “Puanını kırmam” diyor. “Ama yorumuma ‘memeli, sabırlı’ yazarım.”', 'selin_laf'],
      [N, 'Selin mamaya bir daha bakıyor. “Fasulye” diyor. “Fasulye.” Sonra kahkahayı bastıramıyor. Kaplumbağalı adam da gülüyor. Sezar gülmüyor, kaplumbağalar gülmez.', 'selin_mama'],
      [N, 'Arkadaki kapıdan bir miyavlama geliyor. İnce, ağlamaklı. Selin başını çeviriyor, yüzündeki bütün gülüş bir anda kayboluyor.'],
      ['selin', 'Sokaktan getirdiler bunu. Böbrekleri iflas etmiş. Mama onun için. Bu gece çıkar mı, çıkmaz mı bilmiyorum.'],
      [N, 'Selin bunu doğrudan söylüyor, süslemeden. Gece nöbetinde insan süslemeyi unutur. Annen de öyle konuşur.'],
      ['selin', 'Neyse. Git. Sen de yetiş bir yerlere. Simitler soğumasın. Simit soğuk olunca hiç yenmiyor.'],
      [N, 'Kapıya yürürken Selin arkandan sesleniyor. “Elini yıka. Akşama kadar iki kere. Kızarıklık büyürse gel.” Duraksıyor. “Gece buradayım. Hep.”'],
      [N, 'Kaplumbağalı adam arkandan “Sezar da sizi sevdi” diye sesleniyor. Bugün bir kaplumbağa seni sevdi, dün bir kedi tırmaladı. Puan sistemi hayvan oylarını saysaydı kırmızı bölgeden çoktan çıkmıştın.'],
      [N, 'Dışarı çıkıyorsun. Camdaki “Gerçekten” kelimesine bir daha bakıyorsun. Kim eklemiş acaba? Tahmin edebiliyorsun.']],
      next: 'b4' },

    b4: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Öğlen bir. Saadet Hanım’ın kapısı. Zili iki kere çalıyorsun. Bu sefer zincir yok, kapı hemen açılıyor. Saadet Hanım kapının arkasında bekliyormuş.'],
      [N, 'Sabah Cengiz’i aramış mı diye soruyorsun. “Aradım” diyor. “Mesajına cevap verdi. Toplantıdaymış. Akşam ararmış.” Akşam. Hep akşam.', 'savci_cengiz'],
      [N, 'Sabah sakin kafayla konuşacaktınız. Saadet Hanım’ın kafası sakin değil. Gözlerinin altı mor, saçları dün gece nasılsa öyle.', 'savci_uyu'],
      [N, 'Polisi aramak istediğin için sana bir an çekinerek bakıyor. Sonra içeri alıyor. Başka kimi var ki?', 'savci_polis'],
      [N, 'Mercimeği mutfak masasına koyuyorsun. Saadet Hanım iki kâse çıkarıyor. “Otur” diyor. “Bisküvi de aldım, sen ye.” Pamuk masanın altında senin ayakkabı bağcığınla kavga ediyor.']],
      next: 'g2kanit' },

    // Mini oyun (kanıt): Saadet Hanım'a "Savcı Bey"in dolandırıcı olduğunu göster. Tam inanmaz (kanon), ama aklına düşer.
    g2kanit: { set: 'apartman', on: ['saadet'], lines: [
      ['saadet', 'Savcı Bey sabah yine aradı. Çok kibar. “Hanımefendi” diyor. Dolandırıcı “hanımefendi” der mi, evladım?'],
      [N, 'Der. Hem de en çok onlar der. Ama bunu söylemek yetmez. Saadet Hanım kırk yıl öğretmenlik yapmış. Kanıt ister.']],
      ipucu: 'Bir öğretmeni ikna etmek için ders anlatma. Ödevi önüne koy.',
      oyun: { tur: 'kanit', kim: 'saadet', soru: 'Saadet Hanım’a “Savcı Bey”in kim olduğunu göster.',
        esyalar: [
          { id: 'sms', delil: 'sms', sonuc: 'dogru', tepki: 'Saadet Hanım sahte mesaja bir daha bakıyor. “Doğrulama iki türlü yazılmış” diyor. Öğretmen gözü. Sonra telefonu ters çeviriyor. “Ama Savcı Bey başka.” Sesi eskisi kadar emin değil.' },
          { id: 'acil', ad: 'Annenin anlattığı', t: 'Acile getirilen seksen yaşında teyze. “Oğlunuz kaza yaptı” diye aramışlar, parasını almışlar.', sonuc: 'dogru', tepki: 'Saadet Hanım dinliyor. “Benim oğlum yok ki” diyor, bir an gülüyor. Sonra gülmesi yarım kalıyor. “Ama yeğenim var.”' },
          { id: 'kapicik', ad: 'Kapıcık bildirimi', t: '“Hadi şampiyon! Prim günü!” Kanatlı bir paket yumruğunu kaldırmış.', sonuc: 'komik', tepki: 'Saadet Hanım ekrana bakıyor. “Bu ne evladım? Kanatlı kutu mu?” Konu bir dakikalığına kanatlı kutuya kayıyor. Bir dakikalığına korkmuyor.' },
          { id: 'zarf', ad: '“Merci” zarfı', t: 'Dünkü zarf. İçinde beş lira, üstünde Saadet Hanım’ın yazısı.', sonuc: 'yanlis', tepki: 'Saadet Hanım zarfa bakıp gülümsüyor. “Beğendin mi? Yarın da yazarım.” Bunu göstermek istememiştin aslında.' }],
        sonucMetni: { dogru: 'Saadet Hanım ikna olmadı. Ama kaşığı bıraktı ve pencereye baktı. Bir öğretmen düşünürken pencereye bakar.', yanlis: 'Saadet Hanım konuyu çorbaya getiriyor. “Soğumasın” diyor. Soğuyan çorba değil.', komik: 'Saadet Hanım gülüyor. Bu sabah ilk defa. Kanıt değil ama ilaç.' } },
      choices: [
        { t: 'Saadet Hanım’a bir kanıt gösterdin. Aklına düştü.', to: 'b4c', sonuc: 'dogru', adim: 'k2_hafta.kanit' },
        { t: 'Saadet Hanım’ı güldürdün. Kanatlı kutuyla.', to: 'b4c', sonuc: 'komik' },
        { t: 'Saadet Hanım’a gösterdiğin şey işe yaramadı.', to: 'b4c' }] },

    b4c: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Tam ilk kaşığı alacakken Saadet Hanım’ın cep telefonu çalıyor. Ekranda bir numara yok. “Gizli numara” yazıyor.'],
      [N, 'Saadet Hanım donuyor. Sonra telefonu açıp kulağına götürüyor. Ses o kadar yüksek ki sen de duyuyorsun. Yaşlıların telefonu hep son ses.'],
      [N, 'Bir erkek sesi. Kibar, sakin, resmi. “Saadet Hanım, Savcı Kemal. Rahatsız ediyorum. Yanınızda kimse var mı şu an?”'],
      [N, 'Saadet Hanım sana bakıyor. Sen ona bakıyorsun. “Yok” diyor. “Yalnızım.” Sesi titremiyor bile. Kırk yıl öğretmenlik. Kırk yıl veli toplantısı.'],
      [N, 'Ses devam ediyor. “Çok güzel. Pazartesi bankaya gitmeniz gerekecek. Size hangi şubeye gideceğinizi söyleyeceğiz. Kimseye bir şey söylemeyin. Banka memuruna bile. Banka memurlarının bir kısmı şüpheli.”'],
      [N, 'Saadet Hanım “Peki efendim” diyor. Sonra sana bakıp bir parmağını dudağına götürüyor. Şşş. Telefonun ekranı masanın üstünde, sana dönük.'],
      [N, 'Ekranda konuşma süresi akıyor. Bir dakika on iki saniye. Bir dakika on üç. Ses hâlâ konuşuyor. Senin elin masanın üstünde, telefona bir karış uzakta.']],
      ipucu: 'Bir telefona uzanmak, bir telefonu dinlemek ya da bir kadının gözüne bakmak. Üçü de bir şey öğretir; biri bir kapıyı kapatır.',
      sure: 9,
      choices: [
        { t: 'Telefonu kap. “Sen kimsin lan? Savcı mısın? Hangi savcılık?”', to: 'b4b', set: 'telefon_al', guven: { saadet: -2, cemo: +1 } },
        { t: 'Hiç ses çıkarma. Ekrana bak, ne görebiliyorsan aklına yaz.', to: 'b4b', set: ['telefon_dinle', 'numara_gordu'], adim: 'k2_hafta.numara', varsayilan: true },
        { t: 'Saadet Hanım’a bir kâğıt uzat: “KAPATIN. BU DOLANDIRICI.”', to: 'b4b', set: 'telefon_isaret', guven: { saadet: +1 } }] },

    b4b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Telefonu kapıyorsun. “Sen kimsin lan? Hangi savcılık?” Karşı taraf bir saniye susuyor. Sonra hat kapanıyor. Bir tık, sonra hiç.', 'telefon_al'],
      [N, 'Saadet Hanım ayağa kalkıyor. Bir öğretmenin “sınıftan çık” bakışı. Bu bakışı yirmi beş çocuk görmüş, hepsi çıkmış.', 'telefon_al'],
      ['saadet', 'Ne yaptın sen? Ne yaptın! Şimdi beni şüpheli yapacaklar. Adamın sesini duydun mu? Kibar bir adam! Sen ona “lan” dedin!', 'telefon_al'],
      [N, 'Saadet Hanım’ın gözleri doluyor. Seni kapıya kadar götürüyor ama kapıyı kapatmıyor. Kapının aralığından “Yarın gel” diyor. “Ama sus. Lütfen sus.”', 'telefon_al'],
      [N, 'Hiç kıpırdamıyorsun. Ekranda “Gizli numara” yazıyor ama arama bitince, tam bir saniyeliğine, geçmişte başka bir şey beliriyor. Sabah aynı adamın normal bir numaradan aradığı bir kayıt. Sıfır sekiz yüz elli ile başlıyor.', 'telefon_dinle'],
      [N, 'Son dört rakamı aklına kazıyorsun: dört, dört, bir, yedi. Aklına kazımak için Fıstık’ın kredisinin kalan taksit sayısıyla eşliyorsun. Dört dört, bir yedi. Saçma ama işe yarar.', 'telefon_dinle'],
      [N, 'Saadet Hanım konuşmayı bitirince sana dönüyor, rahatlamış. “Gördün mü?” diyor. “Çok kibar bir insan.” Kibar. Dolandırıcıların hepsi kibardır. Kaba olan gerçek savcıdır, çünkü yorgundur.', 'telefon_dinle'],
      [N, 'Kâğıdı itiyorsun. Saadet Hanım okuyor. Okurken dudakları kıpırdıyor, sanki bir öğrencinin ödevini okuyormuş gibi. Sonra telefona “Sonra arayın efendim, yemek yiyorum” diyor ve kapatıyor.', 'telefon_isaret'],
      ['saadet', 'Kapattım. Ama bak. Sen bilmezsin. Adam savcı. Yazdığın şey hatalı bir de. Dolandırıcı tek “r” ile yazılmaz, sen iki “r” koymuşsun. Kırmızı kalem olsa çizerdim.', 'telefon_isaret'],
      [N, 'Saadet Hanım kâğıdı katlayıp hırkasının cebine koyuyor. Atmıyor. Saklıyor. Bu bir şey demek.', 'telefon_isaret'],
      [N, 'Merdivenden inerken çorbayı içmediğin aklına geliyor. Saadet Hanım iki kâse çıkarmıştı. Şimdi biri dolu, masada, soğuyor.'],
      [N, 'Aşağıda telefonunu açıyorsun. Kapıda bildirimi: “Teslimat süreniz ortalamanın üstünde.” Altında Kapıcık, bir kronometre tutuyor. Kapıcık’ın da artık kronometresi var.']],
      next: 'b5' },

    b5: { set: 'sokak', on: [], lines: [
      [N, 'Öğleden sonra dört. Bomonti. Uygulamada bir sipariş “Teslim edilmedi” olarak işaretlenmiş. Senin siparişin. Dün geceki. Bebek uyuyan ev.'],
      [N, 'Paketi paspasa bırakmıştın. Fotoğrafını çekmiştin. Fotoğraf uygulamada duruyor: paspas, poşet, kapı numarası. Ama müşteri “Gelmedi” demiş. Uygulama müşteriye inanmış. Ücret iade edilmiş. Ceza sana kesilmiş.'],
      [N, 'Ceza: kırk lira. Bir de puan. 4,79’dan 4,74’e. Kırmızı bölgenin kapısı. Bir de yeni bir e-posta, Burak’tan: “Pazartesi saat onda Maslak ofisimizde görüşmenizi rica ederiz. Aile olarak sizi dinlemek istiyoruz.”'],
      [N, 'Aile olarak. Bir aile, çocuğuna kırk lira ceza kesip ona pazartesi randevu vermez. Ama Burak’ın ailesini tanımıyorsun. Belki öyle bir ailedir.'],
      [N, 'Dün gece puana itiraz etmiştin. Uygulama cevap vermiş: “İtirazınız değerlendirildi. Müşteri yorumu geçerli kabul edilmiştir.” Değerlendirme dört saat sürmüş. Gece dörtte. Kimin değerlendirdiği belli.', 'itiraz_et'],
      [N, 'Dün gruba toplu itiraz yazmıştın. Bugün grupta yirmi iki kişi itiraz ettiğini yazmış. Hepsine aynı cevap gelmiş. Kelimesi kelimesine aynı.', 'cemoya_yaz'],
      [N, 'Dün telefonu cebine koymuştun. Bugün grupta herkes itiraz ettiğini yazıyor. Sen yazmıyorsun. Kimse sana bir şey demiyor. Bu daha kötü.', 'sus_devam'],
      [N, 'Teslimat sayacı: yüz yetmiş dokuz. Hedefe yirmi bir. Bugün cuma. Pazar gecesine iki gün.'],
      [N, 'Volkan’dan mesaj: “İki yüz otuz. Hedefi geçtim. Bundan sonrası bebek bezi. Çayı unutma.” Dün elini sıkmıştın. Şimdi çay demlemenin vakti yaklaşıyor.', 'volkan_yaris'],
      [N, 'Telefonun titriyor. Üç mesaj arka arkaya. Üç farklı insan. Cuma akşamı, İstanbul.'],
      [N, 'Birincisi Mert’ten: “Kayıt tuttu. Stüdyo beğendi. Seni ‘ses sanatçısı’ diye jeneriğe yazmak istiyorlar. Bu gece gel, kutlayalım. Yedinci kat. Çay var. Asansör hâlâ yok.”', 'mert_kayit'],
      [N, 'Birincisi Mert’ten: “Kayıt tuttu. Stüdyo beğendi. Beş dakikada bitirdim, söz tuttum. Bu gece gel, kutlayalım. Yedinci kat. Çay var. Asansör hâlâ yok.”', 'mert_ucret'],
      [N, 'Birincisi Mert’ten: “Başka gece dedin. Bu gece başka gece mi? Motor sesine ihtiyacım var. Ve sanırım çaya. Yedinci kat. Asansör hâlâ yok.”', 'mert_numara'],
      [N, 'İkincisi bilinmeyen bir numaradan: “Klinikten Selin. Numaranı sipariş fişinden aldım, yasal değil, biliyorum. Kedi bu gece kritik. Mama tuttu ama. Elin nasıl? Kızarıklık büyüdüyse gel.”'],
      [N, 'Üçüncüsü Kapıda’dan: “Cuma gecesi ateşi! Bu gece her teslimata +10 lira. Süper Kurye’ye son düzlük!” Kapıcık bir roket üstünde.'],
      [N, 'Bir dördüncü mesaj daha geliyor, Cemo’dan, sesli. Açıyorsun: “Kardeşimmm. Bu gece benzinlikte değilim, Ali’nin annesine para topluyoruz. Sen de gel istersen. Gelmezsen de dert değil, sen gençsin, gez.” Cemo hep böyle. Davet eder, sonra kapıyı açık bırakır.'],
      [N, 'Fıstık’ın benzini yarım. Senin enerjin çeyrek. Bu gece nereye gidiyorsun?']],
      ipucu: 'Bir gece üç yöne bölünmez. Hangisine gidersen öbür ikisi seni bekler, ama aynı yerde değil.',
      choices: [
        { t: 'Cihangir. Yedinci kat. Bir çay içip çıkacaksın. Belki.', to: 'b6m', set: 'cuma_mert', guven: { mert: +1 } },
        { t: 'Feriköy. Klinik. Elin bahane.', to: 'b6s', set: 'cuma_selin', guven: { selin: +1 } },
        { t: 'Uygulama. Cuma ateşi. Yirmi bir teslimat.', to: 'b6w', set: 'cuma_prim', guven: { puan: +1 } }] },

    b6m: { set: 'apartman', mood: 'gece', on: ['mert'], lines: [
      [N, 'Yedi kat. Bu sefer söylenmeden çıkıyorsun. Kapı aralık. İçeriden bir ses geliyor: biri bir sandalyeyi yere sürüyor, ama ritimle. Mert bir kapı gıcırtısı çalışıyormuş.'],
      ['mert', 'Geldin! Bekle, dur, kapıyı kapatma. Kapat. Yavaşça. Evet. Bu gıcırtıyı kaydediyorum. Bir korku oyunu için. Teşekkürler.'],
      [N, 'Daire bir ses laboratuvarı. Duvarlarda yumurta kolisi gibi süngerler, masada üç mikrofon, yerde bir kova su ve bir kutu çakıl. Mutfakta çaydanlık tütüyor.'],
      [N, 'Mert sana çay koyuyor. Bardağı bir mikrofonun önüne bırakıyor. “Kaşığı çevir” diyor. Çeviriyorsun. Mert gözlerini kapatıyor. “Bu sesi ‘eve dönmek’ diye kaydedeceğim.”'],
      ['mert', 'Bak, şunu dinle. Senin motorun. Oyunun içinde. Bir karakter gece yağmurda bir yere yetişiyor.'],
      [N, 'Hoparlörden Fıstık’ın sesi geliyor. Ama tanıdığın ses değil. Mert altına yağmur koymuş, uzaktan bir vapur düdüğü, bir de birinin nefesi. Senin nefesin. Merdivende kaydetmiş.'],
      [N, 'Kendi sesini bir oyunun içinde duymak tuhaf. Sanki birisi seni görmüş, gerçekten görmüş, ve sonra bunu başkalarına göstermeye karar vermiş.'],
      ['mert', 'Bu şehirde kuryeleri kimse duymuyor. Herkes motor sesinden şikâyet ediyor, ama kimse o sesin içinde bir insan olduğunu düşünmüyor. Ben düşünüyorum. Mesleğim gereği.'],
      [N, 'Mert balkon kapısını açıyor. Yedinci kattan Boğaz, köprü ışıkları, bir tanker. Çatıya çıkan demir bir merdiven var balkonun ucunda.'],
      ['mert', 'Çatıdan şehrin sesi başka. Hiç dinledin mi? Herkes yukarıdan bakmayı sever. Ben yukarıdan dinlemeyi severim.']],
      ipucu: 'Bir çatı, bir mikrofon, bir merdiven. Mert sana bir şey gösteriyor; neyi göreceğini sen seçeceksin.',
      choices: [
        { t: '“Kaydet beni. Ne istersen. Ama gülmemi kesme.”', to: 'b7', set: 'mert_ses', guven: { mert: +1 } },
        { t: '“Çatıya çıkalım. Şehri dinleyelim.”', to: 'b7', set: 'mert_cati', guven: { mert: +2 } },
        { t: '“Çay için sağ ol. Benim gitmem lazım. Prim, hedef, falan.”', to: 'b7', set: 'mert_kac', guven: { mert: -1, puan: +1 } }] },

    b6s: { set: 'hastane', mood: 'gece', on: ['selin'], lines: [
      [N, 'Gece on bir. Klinik. Kaplumbağalı adam gitmiş, yerine kucağında tavşan olan bir çocuk gelmiş. Tavşan da sana bakıyor. Bu klinikte hayvanlar insanlardan daha meraklı.'],
      [N, 'Selin seni görünce önce saatine, sonra eline bakıyor. “Kızarıklık büyümemiş” diyor. “Yani gelmen için bir sebep yok.” Bir duraklama. “Otur.”'],
      [N, 'Arka odadaki kedi bir serum hortumuna bağlı. Kafeste, bir battaniyenin içinde, gözleri yarı açık. Selin camın önünde durup ona bakıyor, ellerini önlüğünün cebine sokmuş.'],
      ['selin', 'Adı yok. Sokaktan getirdiler. Adını koyarsam bağlanırım. Bağlanırsam ölürse ağlarım. Ağlarsam nöbet bitmez.'],
      [N, 'Selin bunu kuru kuru söylüyor ama sesi camın üstünde bir iz bırakıyor. Bir süre ikiniz de kediye bakıyorsunuz.'],
      ['selin', 'Biliyor musun neden gece nöbeti seçtim? Gece gelenler gerçekten çaresiz olanlar. Gündüz gelenler “tüyü dökülüyor” diye gelir. Gece gelenler “nefes almıyor” diye. Ben gece işe yararım.'],
      [N, 'Kapıdaki zil çalıyor. Bir adam, kucağında bir köpek, köpeğin patisi kanıyor. Selin bir saniyede başka biri oluyor. Hızlı, net, kesin.'],
      ['selin', 'Sen. Şuradan gazlı bezi uzat. Hayır, öbürü. Tut şunu. Sıkı tut. Köpek seni ısırmaz, korkuyor sadece. Korkanlar ısırmaz, ısıranlar korkmaz.'],
      [N, 'Köpeği tutuyorsun. Köpek titriyor. Sen de titriyorsun ama belli etmiyorsun. Selin patiyi temizliyor, bir cam parçası çıkarıyor, dikiş atıyor. Dört dakika. Bir teslimat süresi.'],
      [N, 'Adam teşekkür edip gidiyor. Selin eldivenlerini çıkarıp sana bakıyor. Yüzünde gece yarısının o tuhaf ışığı var.'],
      ['selin', 'Fena tutmadın. Kurye türü memeliler için fena değil. Şimdi git, primini kaçırma. Ya da kal. Kahve makinesi bozuk ama ben düzeltirim.']],
      ipucu: 'Gece nöbetinde zaman başka akar. Kalırsan bir şey görürsün; gidersen bir şey kazanırsın.',
      choices: [
        { t: '“Kedinin adını ben koyayım. Sen bağlanma, ben bağlanırım.”', to: 'b7', set: 'selin_dikis', guven: { selin: +2 } },
        { t: '“Kahve makinesini ben düzelteyim. Mühendislik okudum. Yarım.”', to: 'b7', set: 'selin_kahve', guven: { selin: +1 } },
        { t: '“Prim var. Kaçıyorum. Ama elimi yarın gösteririm.”', to: 'b7', set: 'selin_kac', guven: { selin: -1, puan: +1 } }] },

    b6w: { set: 'sokak', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Cuma gecesi İstanbul aç. Siparişler yağıyor. Şişli, Mecidiyeköy, Bomonti, yine Şişli. Kapıcık her teslimatta havai fişek patlatıyor. Ekranda. Gerçekten değil.'],
      [N, 'Bir müşteri kapıyı pijamayla açıyor ve sana bahşiş yerine tavsiye veriyor: “Kripto al. Ben aldım.” Kapısının arkasında taşınma kolileri. Belki de kriptodan sonra taşınıyor.'],
      [N, 'Bir başkası siparişi teslim alırken sana “Kaç yaşındasın” diye soruyor. Yirmi iki diyorsun. “Okumuyor musun” diyor. Okuyorum diyorsun. Bu yalan artık o kadar oturmuş ki yabancılara bile söylüyorsun.'],
      [N, 'Gece yarısı. Yüz doksan bir. Hedefe dokuz. Bir benzinliğin önünde mola veriyorsun. Volkan da orada. Kırmızı ceketi, gözlerinin altı simsiyah.'],
      ['volkan', 'Ne o, sen de mi son düzlükte? Gel, gel. Çay benden bu sefer. Ben iki yüz otuz sekizdeyim. Kafam gitti. Rüyamda Kapıcık beni kovalıyor.'],
      [N, 'Volkan’ın telefonu çalıyor. Ekrana bakıyor. Telegram. Bir mesaj: “Yarın 15.00. Kurtuluş. Adres sonra. Paket özel. 2.000.”'],
      [N, 'Volkan ekranı hızla kapatıyor. Ama sen gördün. O da senin gördüğünü gördü.'],
      ['volkan', 'Ne bakıyorsun? Avukat işi dedim ya. Evrak. Hem bu sefer iki bin veriyorlar. Bebek odasının boyası çıkar.'],
      ['volkan', 'Bak, sana bir şey söyleyeyim. Bu şehirde herkes bir şey taşıyor. Sen çorba taşıyorsun, ben evrak. Kimse kimsenin paketini açmaz. Kural bu.'],
      [N, 'Volkan çayını bir dikişte içip motoruna biniyor. Kurtuluş. Yarın. Saat üç. Saadet Hanım da Kurtuluş’ta. Ama Kurtuluş’ta yüz bin kişi yaşıyor. Değil mi?']],
      ipucu: 'Yirmi dört saat, dokuz teslimat ve bir Telegram mesajı. Ne kadarını takip edeceğine sen karar verirsin.',
      choices: [
        { t: 'Volkan’ın peşine düş. Uzaktan. Nereye gidiyor?', to: 'b7', set: 'prim_volkan', guven: { puan: -1 } },
        { t: 'Kafanı salla. Dokuz teslimat. Bitir şu işi.', to: 'b7', set: 'prim_yalniz', guven: { puan: +1 } },
        { t: 'Cemo’yu ara. “Volkan bir işe bulaşıyor abi.”', to: 'b7', set: 'prim_cemo', guven: { cemo: +1 } }] },

    b7: { tel: { ad: 'Kuryeler Dayanışma', tur: 'grup' }, set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Mert kayıt tuşuna basıyor. Sen bir şey anlatıyorsun, saçma bir şey, Burcu Hanım’ın haritadaki kırmızı dairesini. Gülüyorsun. Mert de gülüyor ve bu sefer kaydı durduruyor. “Bu bizim” diyor. “Bunu satmam.”', 'mert_ses'],
      [N, 'Çatıdasınız. Mert gözlerini kapatıyor, sen de. Bir vapur düdüğü, bir martı, uzakta bir ambulans, aşağıda bir kurye motoru. “Duydun mu” diyor Mert. “Şehir hiç uyumuyor. Senin gibi.”', 'mert_cati'],
      [N, 'Kapıdan çıkarken Mert bir şey demiyor. Sadece elini kaldırıyor. Kapı kapanırken bir gıcırtı. Mert onu kaydetmiyor.', 'mert_kac'],
      [N, 'Kedinin adını koyuyorsun: Fıstık İki. Selin gözlerini deviriyor ama kafesin üstüne bir bant yapıştırıp yazıyor. Fıstık İki. Sonra kafesin önünde biraz daha duruyor. Bağlanmamaya çalışıyor. Beceremiyor.', 'selin_dikis'],
      [N, 'Kahve makinesini açıyorsun. İçinden bir kâğıt klips, iki bozuk para ve bir kedi tüyü topu çıkıyor. Makine öksürüyor, sonra çalışıyor. Selin bir fincan alıyor. “Yarım mühendis” diyor. “Tam kahve.”', 'selin_kahve'],
      [N, 'Kapıdan çıkıyorsun. Camda “Gerçekten” kelimesi. Selin arkandan bakmıyor. Bakmadığını sen de görmüyorsun, çünkü sen de arkana bakmıyorsun.', 'selin_kac'],
      [N, 'Volkan’ın peşinden gidiyorsun. Kurtuluş’a sapıyor, bir sokakta duruyor, bir binanın numarasına bakıp fotoğraf çekiyor. Sonra gidiyor. Bina Saadet Hanım’ın sokağında değil. İki sokak ötesi. İki sokak.', 'prim_volkan'],
      [N, 'Dokuz teslimat. Sekiz. Yedi. Gece üçte yüz doksan dokuza varıyorsun. Bir kaldı. Uygulama donuyor. Sonra açılıyor. Sipariş yok. Bütün şehir uyumuş.', 'prim_yalniz'],
      [N, 'Cemo telefonu ilk çalışta açıyor. Dinliyor. Bir süre hiç konuşmuyor. Sonra “Kardeşim” diyor, “yarın benzinlikte. Ben Volkan’la konuşurum. Sen konuşma. Seni dinlemez, beni dinler.”', 'prim_cemo'],
      [N, 'Gece üç buçuk. Kuryeler Dayanışma grubu hâlâ uyanık. Cemo bir mesaj atıyor:'],
      ['cemo', 'Kardeşlerim. Pazartesi Burak Bey bazılarımızı ofise çağırmış. Bana da geldi o mail. Kime geldi?'],
      [N, 'Grupta birer birer yazılar beliriyor. Sen. Cemo. Ali, kolu alçıda olan Ali, Sivas’tan. Bir de sekiz kişi daha. Hepsinin puanı aynı gece düşmüş.'],
      ['cemo', 'Görüyor musunuz? Dilekçeye imza atanlar. On dört kişi imza attı, on biri çağrıldı. Tesadüf mü bu?', 'dilekce_imza'],
      ['cemo', 'Görüyor musunuz? Dilekçeye imza atanların çoğu. Sen imza atmadın ama sen de çağrıldın kardeşim. Demek ki puan düşen herkes. Tesadüf mü bu?', '!dilekce_imza'],
      ['volkan', 'Bana gelmedi. Çünkü ben iş yapıyorum, dilekçe yazmıyorum. Kusura bakmayın.'],
      ['cemo', 'Pazartesi ofise beraber gidelim mi? Hepimiz. On bir kişi. Plazanın önünde on bir motor. Görsünler bizi.'],
      [N, 'Grup susuyor. Yazıyor yazıları beliriyor, kayboluyor. Kimse ilk olmak istemiyor. Cemo’nun mesajının altında bekleyen boşluk büyüyor.']],
      ipucu: 'Bir grupta ilk yazan, herkesin adına konuşmuş olur. Son yazan ise herkesin bildiğini öğrenir.',
      choices: [
        { t: 'Yaz: “Ben varım. Pazartesi beraber gidelim.”', to: 'b8', set: 'grup_itiraz', guven: { cemo: +1, puan: -1 } },
        { t: 'Hiçbir şey yazma. Pazartesi tek git, sessiz git.', to: 'b8', set: 'grup_sessiz', guven: { puan: +1 } },
        { t: 'Volkan’a özelden yaz: “Yarın Kurtuluş’taki iş ne abi?”', to: 'b8', set: 'grup_volkan' }] },

    b8: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Yazıyorsun. Bir saniye sonra Cemo: “İki.” Sonra Ali: “Üç. Alçıyla gelirim.” Sonra biri, sonra biri daha. Sabaha karşı dörtte yedi kişi.', 'grup_itiraz'],
      [N, 'Telefonu ters çeviriyorsun. Grup titremeye devam ediyor. Yedi kişi yazıyor. Senin adın o yedinin içinde değil. Burak Bey bunu bilecek mi? Uygulama bilir mi?', 'grup_sessiz'],
      [N, 'Volkan’a yazıyorsun. İki mavi tik. Cevap gelmiyor. Bir dakika. İki. Sonra yalnızca bir kelime: “Evrak.” Sonra Volkan çevrimdışı oluyor.', 'grup_volkan'],
      [N, 'Fıstık’la Feriköy’e dönüyorsun. Sokaklar boş. Bir çöp kamyonu, bir simitçi, bir köpek sürüsü. İstanbul’un sabah dördündeki sakinleri.'],
      [N, 'Eve girmeden telefona son bir kez bakıyorsun. Saadet Hanım’dan mesaj var. Uygulamadan değil, normal mesaj. Numaranı nereden bulmuş? Sipariş fişinden, Nazmi’ye sorarak. Bu mahallede numaralar da kanalizasyon gibi akar.'],
      [N, 'Mesaj büyük harflerle. Saadet Hanım büyük harfle yazıyor çünkü küçükleri göremiyor.'],
      [N, '“EVLADIM SEN İYİ ÇOCUKSUN AMA ANLAMIYORSUN. SAVCI BEY ARADI. PAZARTESİ BANKAYA GİDECEĞİM. SEN GELME. KİMSEYE SÖYLEME. BİR HAFTA. SONRA HER ŞEY BİTECEK. SAADET.”'],
      [N, 'Altında bir mesaj daha, bir dakika sonra gelmiş:'],
      [N, '“PAMUK SENİ SEVDİ. BU ÖNEMLİ. KEDİLER BİLİR.”'],
      [N, 'Mesajı üç kere okuyorsun. “Anlamıyorsun.” Saadet Hanım haklı olabilir mi? Belki gerçekten bir savcıdır. Belki gerçekten bir soruşturma vardır. Belki sen sadece çorba taşıyan, her şeyden şüphelenen biri olmuşsundur.'],
      [N, 'Sonra annenin sabahki sesi aklına geliyor. Seksen yaşında bir teyze, acil servis, fırlamış bir tansiyon. “Utandırma. Ama susma da.”'],
      [N, 'Merdivenleri çıkıyorsun. Üçüncü kat. Anahtarı yavaşça çeviriyorsun, annen uyuyor olabilir. Ama annen uyumuyor. Mutfakta ışık yanıyor, çaydanlık ocakta.'],
      [N, 'Annen masada uyuyakalmış. Başı kollarının üstünde, önünde açık bir dosya. Dosyanın üstünde bankanın logosu. Babanın kredisi. Yanında bir hesap makinesi, ekranında bir rakam.'],
      [N, 'Rakama bakıyorsun. Senin hesapladığın rakamın aynısı. Annen de aynı hesabı yapıyormuş. Gece nöbetinden sonra, sabaha karşı, tek başına.'],
      [N, 'Annenin omzuna babanın hırkasını örtüyorsun. Koltuktan aldın. Dört aydır ilk defa birisi o hırkayı yerinden kaldırıyor. Annen kıpırdamıyor. Ama nefesi bir an yavaşlıyor.'],
      [N, 'Pazartesi. Saat onda Burak Bey’in ofisinde olman gerekiyor. Saadet Hanım da pazartesi bankada olacak. Hangi saatte? Hangi şubede? Mesajda yazmıyor.'],
      [N, 'Masadan kalkarken buzdolabına bakıyorsun. Kapağında annenin yeni notu: “Pazartesi akşam nöbet yok. Beraber yemek yiyelim. Sana anlatacaklarım var.” Altı iki kere çizilmiş. Annenin de sana anlatacakları var. Bu iyi bir şey mi?']],
      son: true,
      gelecek: 'Gelecek bölüm: Bir Yıldız. Pazartesi sabahı Maslak’ta bir plaza, “Biz bir aileyiz” yazan bir duvar ve kabul oranını kalbinden önce soran bir müdür. Aynı saatte Kurtuluş’ta bir buzdolabının kapağında yeni bir not var.' }
  }
};
