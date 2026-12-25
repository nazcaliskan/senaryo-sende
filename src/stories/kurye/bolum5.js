import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 5: "Savcılıktan Gelen Kurye"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k4_banka_memur / k4_banka_izle, k4_sozcu_*, k3_kaptan_*, k1_dilekce_*, k3_volkan_uyar, k2_anne_dogru.
// Büyük kararlar:
//   k5_ankara_soyle / k5_ankara_oyna     Saadet Hanım "Ankara" deyip altınları uzatınca (ikisi de delil altin)
//   k5_kaza_paylas / k5_kaza_sus         kazadan sonra Kapıda'nın "Geçmiş olsun şampiyon" bildirimi
// Mini oyunlar: g5kanit Nazmi Usta'ya kanıt göster (kanıt) · e4 ve e5 süreli karar.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['İskelede eylemin yüzü olmayı kabul ettin. Cuma günü mikrofon sende.', 'k4_sozcu_evet'],
    ['İskelede kameradan uzak durdun, Ali konuşacak.', 'k4_sozcu_hayir'],
    ['Bankada müdürü çağırttın. Saadet Hanım iki yüz bin lira çekti, sana kırıldı.', 'k4_banka_memur'],
    ['Bankada sustun. Saadet Hanım dört yüz bin lirayı çekti, zarfları sen de gördün.', 'k4_banka_izle'],
    ['Savcı aradı: “Yarın saat üçte görevlimiz kurye kılığında gelecek. Şifre Ankara.”']],
  gorevler: [
    { id: 'k5_uc', ad: 'Saat üçe yetiş', alt: 'Yarın saat üçte biri Saadet Hanım’ın kapısını çalacak. Ondan önce herkesi hazırla.',
      adimlar: [{ id: 'ankara', ad: 'Saadet Hanım’la “Ankara”yı konuş' }, { id: 'usta', ad: 'Nazmi Usta’yı ikna et' }, { id: 'volkan', ad: 'Volkan’ın motoruna bak' }], gerek: 2,
      odul: { not: 'Mahalle saat üçü biliyor.' } }],
  nodes: {
    g5soguk: { set: 'apartman', mood: 'yagmur', soguk: true, lines: [
      [N, 'Perşembe, saat ikiyi kırk geçiyor. Dördüncü kattaki zil bir kere çalıyor. İki değil, bir.'],
      [N, 'Kapının deliğinden bakan göz kırmızı bir ceket görüyor, kaskın altında bir yüz, sırtta bir kurye çantası.'],
      [N, 'İçeriden Pamuk tıslıyor.']],
      next: 'e0' },

    e0: { set: 'apartman', bolum: 'Bölüm 5 · Savcılıktan Gelen Kurye', on: ['saadet'], lines: [
      [N, 'Çarşamba, bankadan döndüğünüz öğleden sonra. Saadet Hanım telefonu kapattıktan sonra hiçbir şey demeden yatak odasına gidiyor.'],
      [N, 'Elinde banka logolu zarflar ve kadife bir kutuyla dönüyor. Zarflar ince; yalnızca iki yüz bin.', 'k4_banka_memur'],
      [N, 'Elinde dört kalın banka zarfı ve kadife bir kutuyla dönüyor. Zarflar masaya koyunca ağır bir ses çıkarıyor.', 'k4_banka_izle'],
      [N, 'Zarfları ve kutuyu masanın üstünden sana doğru itiyor. Kutunun kapağı aralık, içinde Rauf Bey’in bilezikleri sıra sıra parlıyor.'],
      ['saadet', 'Ankara.'],
      [N, 'Sesi titremiyor. Yüzü sakin, sanki bir sınav kâğıdını teslim ediyor. Sonra ekliyor:'],
      ['saadet', 'Görevli sensin, değil mi? Savcı Bey kurye kılığında geleceğini söyledi. Her gün geldin. Başından beri sen miydin?']],
      ipucu: 'Gerçeği söylersen bir kadının dünyası yıkılır, ama kendi elleriyle yıkılır. Oynarsan parayı kurtarırsın, ama bir yalanın sahibi olursun.',
      choices: [
        { t: 'Kutuyu geri it. “Saadet Hanım, ben görevli değilim. Görevli diye biri yok. Sizi dolandırıyorlar.”', to: 'e0b', set: 'k5_ankara_soyle', guven: { saadet: +1 }, delil: 'altin', adim: 'k5_uc.ankara',
          buyuk: 'Saadet Hanım’a gerçeği söyledin. Bu gece ağlayacak, ama yarın kapıyı kimseye açmayacak.' },
        { t: '“Ankara.” Zarfları ve kutuyu al. Kimseye söylemeden Nazmi Usta’nın kasasına götür.', to: 'e0b', set: 'k5_ankara_oyna', delil: 'altin', adim: 'k5_uc.ankara',
          buyuk: 'Saadet Hanım’ın parası güvende, ama o bunu bilmiyor. Bir gün yalanını öğrenecek.' }] },

    e0b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım uzun süre bir şey demiyor. Sonra gözlüğünü çıkarıp masaya bırakıyor ve ellerini yüzüne kapatıyor.', 'k5_ankara_soyle'],
      ['saadet', 'Kırk yıl çocuklara yalanı nasıl anlarsınız diye ders verdim. Bir ses beni bir haftada aldı götürdü.', 'k5_ankara_soyle'],
      [N, 'Cebinden harcamadığın zarfları çıkarıp masaya diziyorsun. Yirmi üç tane, hepsinin üstünde “Merci” yazıyor. Saadet Hanım zarflara bakıp ağlarken bir yandan gülüyor.', 'k5_ankara_soyle'],
      [N, 'Parayı ve bilezikleri birlikte gardırobun üst rafına, çarşafların arasına koyuyorsunuz. Saadet Hanım kapıyı kilitleyip zinciri takıyor. “Yarın kimseye açmayacağım” diyor.', 'k5_ankara_soyle'],
      ['saadet', 'Merci. Teşekkür ederim. Yolun açık olsun. Dikkat et, Ankara uzak.', 'k5_ankara_oyna'],
      [N, 'Kutuyu ve zarfları çantana koyuyorsun. Çanta hiç bu kadar ağır olmamıştı. Seksen iki basamağı inerken her adımda bir yalanın daha ağırlığını hissediyorsun.', 'k5_ankara_oyna'],
      [N, 'Nazmi Usta mutfağın arkasındaki eski çelik kasayı açıyor, hiçbir şey sormadan çantayı içine koyuyor. “Kimin?” bile demiyor. Kepçeyi tencereye bir kere vuruyor.', 'k5_ankara_oyna'],
      [N, 'Akşam eve dönerken yarın saat üçü düşünüyorsun. Kırmızı ceketli biri, bir zil, bir şifre.']],
      next: 'e0c' },

    e0c: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece on bire doğru telefonun çalıyor. Saadet Hanım. Ev telefonundan arıyor; arkada Pamuk’un miyavlaması ve bir saatin tik takı duyuluyor.'],
      [N, 'Saadet Hanım uyuyamıyormuş. Gardırobun kapağını üç kere açıp kapatmış, çarşafların arasındaki paraya bakmış, her seferinde yerinde bulmuş.', 'k5_ankara_soyle'],
      [N, 'Saadet Hanım sesini alçaltıyor: “Ankara’ya vardı mı yavrum? Savcı Bey aramadı da. Teslim aldılar mı?” Çantanın Nazmi Usta’nın kasasında olduğunu bilen tek kişi sensin.', 'k5_ankara_oyna'],
      [N, '“Rauf yaşasaydı bana Fransızca şiir okurdu böyle gecelerde” diyor. “Ben de kızardım, uyutmuyorsun diye. Şimdi kimse beni uyutmuyor.”']],
      ipucu: 'Gece yarısı bir sesin yanında kalmak, bir kapının önünde beklemek kadar önemli olabilir.',
      choices: [
        { t: '“Telefonu kapatmayın. Ben buradayım, uyuyana kadar konuşalım.”', to: 'e0d', set: 'gece_kal', guven: { saadet: +1 } },
        { t: '“Saadet Hanım, kapı kilitli mi? Zincir takılı mı? Bir bakın.”', to: 'e0d', set: 'gece_kilit' },
        { t: '“Yarın her şey bitecek. Uyumaya çalışın.”', to: 'e0d', set: 'gece_uyu' }] },

    e0d: { set: 'ev', mood: 'gece', lines: [
      [N, 'Bir saat konuşuyorsunuz. Saadet Hanım sana Rauf’la tanıştıkları vapuru anlatıyor, sonra bir Fransız şarkısının ilk iki dizesini mırıldanıyor. Bir yerde sesi kesiliyor; uyumuş. Telefonu kapatmıyorsun.', 'gece_kal'],
      [N, 'Telefonun öbür ucundan terliklerin sesi geliyor, sonra zincirin şıkırtısı. “İkisi de takılı” diyor Saadet Hanım. “Ama kalbimin zinciri yok yavrum.”', 'gece_kilit'],
      [N, 'Saadet Hanım “Peki” diyor, ama sesinden uyumayacağını anlıyorsun. Telefonu kapatınca uzun süre tavana bakıyorsun.', 'gece_uyu'],
      [N, 'Sabah annen nöbetten dönmeden evden çıkıyorsun. Kapının önünde, buzdolabının notu hâlâ duruyor: “Kaskını tak, aklını da tak.”']],
      next: 'e1' },

    e1: { set: 'kafe', on: ['nazmi', 'tuba', 'mert?yagmur_mert', 'selin?yagmur_selin'], lines: [
      [N, 'Perşembe sabahı Lezzet Durağı. Tuba elinde sabahın ilk çay tepsisi, sana bakıp “Venüs ikizlerde” diyor. “Kaos günü.”'],
      [N, 'Nazmi Usta tezgâhın arkasından seni süzüyor. Dün akşam kasasına koyduğu çantayı hâlâ sormadı.', 'k5_ankara_oyna'],
      [N, 'Saat üçü Nazmi Usta’ya anlatmak için kendini zorluyorsun. Usta mahalleyi tanıyor, polisi de tanıyor; ama inanması için bir şey görmesi gerek.'],
      ['nazmi', 'Hoca’nın derdi neyse söyle aslanım. Ama ispatıyla söyle. Mahallede laf çok, ispat az.']],
      next: 'g5kanit' },

    g5kanit: { set: 'kafe', on: ['nazmi'], lines: [
      [N, 'Nazmi Usta ellerini önlüğüne silip bekliyor.']],
      ipucu: 'Usta bir şeyi kendi gözüyle görmek ister. Bir yazı, bir zarf, bir kutu.',
      oyun: { tur: 'kanit', kim: 'nazmi', soru: 'Nazmi Usta’ya ne gösteriyorsun?', esyalar: [
        { id: 'not', delil: 'dolap_notu', sonuc: 'dogru', tepki: 'Nazmi Usta notu okuyunca gözlüğünü çıkarıyor. “Perşembe saat üç” diyor. “Bugün.”' },
        { id: 'altin', delil: 'altin', sonuc: 'dogru', tepki: 'Nazmi Usta “Rauf Bey’in bilezikleri” diyor. “Ben onları her yıldönümü kadının bileğinde görürdüm.”' },
        { id: 'zarf', delil: 'zarf', sonuc: 'dogru', tepki: 'Usta zarfın üstündeki banka adına bakıyor. “Dört yüz bin mi? Hoca bunu yeğenine bile söylemez.”' },
        { id: 'sms', delil: 'sms', sonuc: 'yanlis', tepki: 'Usta mesaja bakıp omuz silkiyor. “Bunlardan bana da geliyor. Bu bir şey ispat etmez.”' },
        { id: 'kure', ad: 'Tuba’nın kristal küresi', t: 'Tezgâhın köşesinde, plastik.', sonuc: 'komik', tepki: 'Tuba “Küre de görüyor!” diye bağırıyor. Usta ikinizi de mutfaktan kovuyor, sonra geri çağırıyor.' }] },
      choices: [
        { t: 'Usta ikna oldu.', to: 'e1b', sonuc: 'dogru', set: 'g5_usta_ikna', adim: 'k5_uc.usta' },
        { t: 'Usta hâlâ kuşkulu.', to: 'e1b', set: 'g5_usta_suphe' }] },

    e1b: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      ['nazmi', 'Benim bir müşterim var. Her öğlen gelir, limonsuz mercimek içer. Şişli Emniyet’te dolandırıcılık masasında çalışıyor. Hülya Hanım.', 'g5_usta_ikna'],
      [N, 'Nazmi Usta telefonunu çıkarıp bir numara arıyor, mutfağın arka kapısına çekilip konuşuyor. Döndüğünde “Akşam gelecek” diyor.', 'g5_usta_ikna'],
      ['nazmi', 'Aslanım, ben ne göreyim? Bir kâğıt, bir mesaj. Hoca’ya bir şey olursa ben bakarım ama polise ne diyeyim?', 'g5_usta_suphe'],
      ['tuba', 'Geçen ay bir savcı çetesi çökertilmiş, haberde gördüm. Parayı “kurye kılığında” üyeleri topluyormuş. Kurye kılığında. Düşünsene.'],
      [N, 'Tuba bunu söylerken kapıdan bir kurye giriyor. Herkes bir an ona bakıyor. Sonra kurye “Üç lahmacun paket” diyor, herkes nefesini bırakıyor.'],
      [N, 'Mert de sabahın bu saatinde lokantada, önünde yedi dilim limon. Seni görünce kulaklığını çıkarıyor: “Saat üçte ne oluyor? Kayıt cihazım hazır.”', 'yagmur_mert'],
      [N, 'Selin kliniğe giderken uğramış, senin montunu getirmiş. “Saat üç dedin” diyor. “Kliniğe köpek gelmezse yanında olurum.”', 'yagmur_selin'],
      [N, 'Saat on bir. Saat üçe dört saat var.']],
      ipucu: 'Saat üçe hazırlıksız girmek de bir plandır. En kötüsü.',
      choices: [
        { t: 'Saat ikide Saadet Hanım’ın sokağında ol, gözün kapıda.', to: 'e1x', set: 'plan_burada', guven: { saadet: +1 } },
        { t: 'Saat üçe on kala 155’i ara, sokağa ekip gelsin.', to: 'e1x', set: 'plan_155' },
        { t: 'Kuryeler grubuna yaz: “Saat üçte Kurtuluş’ta, sarı apartmanın önünde kim varsa dursun.”', to: 'e1x', set: 'plan_ag', guven: { cemo: +1 } }] },

    e1x: { set: 'kafe', on: ['tuba'], lines: [
      [N, 'Kapının zili çalıyor. İçeri giren kadını bir an çıkaramıyorsun, sonra yaka kartını görüyorsun: Elif, bankadaki memur. Şube iki sokak ötede; öğle arasına erken çıkmış.'],
      [N, 'Elif seni görünce masana geliyor, sesini alçaltıyor. “Dün o parayı ben verdim, bütün gece uyumadım” diyor. “Bir şey olursa altında benim imzam var.”', 'k4_banka_izle'],
      [N, 'Elif seni görünce masana geliyor. “Dün müdürü sen çağırttın, değil mi?” diyor. “Teyze bana da kızdı. Ama iki yüz bin şubede kaldı.”', 'k4_banka_memur'],
      [N, '“Bir şey daha var” diyor. “Bu sabah şubeyi biri aradı. Avukatıymış, hanımefendinin hesabında ne kaldığını sordu. Söylemedim tabii.”'],
      [N, 'Saadet Hanım’ın kapısındaki takım elbiseli “avukat” aklına geliyor. Elif çayına dokunmadan cevabını bekliyor.']],
      ipucu: 'Elif bir şey yapmak istiyor ama ne yapacağını bilmiyor. Ona bir yol gösterebilirsin.',
      choices: [
        { t: '“Arayan numarayı bana yazar mısın?”', to: 'e1c', set: 'elif_numara' },
        { t: '“Müdürüne söyle Elif Hanım. Kayda geçsin.”', to: 'e1c', set: 'elif_mudur', guven: { saadet: +1 } },
        { t: '“Sen karışma Elif Hanım. Başın derde girmesin.”', to: 'e1c', set: 'elif_karisma' }] },

    e1c: { set: 'apartman', lines: [
      [N, 'Elif bir peçeteye numarayı yazıp sana uzatıyor. Sıfır sekiz yüz elliyle başlıyor. Peçeteyi telefon kılıfının arkasına sıkıştırıyorsun.', 'elif_numara'],
      [N, 'Elif başını sallayıp kalkıyor. “Bugün yazarım” diyor. “Müdür sevmez ama yazarım.”', 'elif_mudur'],
      [N, 'Elif bir süre sana bakıyor, sonra çayını bitirmeden çıkıyor. Kapıda bir an duruyor, dönmüyor.', 'elif_karisma'],
      [N, 'Saat üçü beklerken uygulama seni boş bırakmıyor. İlk sipariş Feriköy’de bir canlı yayıncıya: kapıyı açan genç kadın telefonunu sana çeviriyor, ekranda iki bin kişi izliyor.'],
      [N, '“Kuryemiz geldi! Bir dans etsin mi, yorumlara yazın!” diyor. Yorumlar akmaya başlıyor; çoğu “evet”, biri “kaskıyla”.'],
      [N, 'Elinde poşet, sırtında çanta, kapının eşiğinde duruyorsun. Kadın telefonu biraz daha yaklaştırıyor.']],
      ipucu: 'İki bin kişinin önünde ne yaparsan, iki bin kişi seni öyle hatırlar.',
      choices: [
        { t: 'Kaskınla iki adım dans et, poşeti uzat.', to: 'e1d', set: 'yayin_dans', guven: { puan: +1 } },
        { t: 'Kameraya dön: “Kuryelere sigorta yapılsın, dansı sonra ederiz.”', to: 'e1d', set: 'yayin_laf', guven: { cemo: +1 } },
        { t: 'Poşeti ver, gülümse, git.', to: 'e1d', set: 'yayin_git' }] },

    e1d: { set: 'apartman', lines: [
      [N, 'İki adım atıyorsun, kask bir tarafa kayıyor. Kadın kahkahayı basıyor, yorumlarda kalpler uçuşuyor. Beş yıldız, elli lira bahşiş.', 'yayin_dans'],
      [N, 'Kadın bir an duraksıyor, sonra “Haklı!” diye bağırıyor. Yorumlar ikiye bölünüyor. Dört yıldız, bir de “cesur kurye” notu.', 'yayin_laf'],
      [N, 'Kadın arkandan “Utangaç kuryemiz!” diye sesleniyor. İki bin kişi seni sırtından görüyor.', 'yayin_git'],
      [N, 'Sıradaki kapıda bir papağan karşılıyor seni. Kafesinden “Kurye geldi! Bahşiş yok!” diye bağırıyor. Ev sahibi utanıp yirmi lira uzatıyor; papağan yine “Bahşiş yok!” diyor.'],
      [N, 'Saat yarım. Benzinliğin önünden geçerken tanıdık bir kahkaha duyuyorsun.']],
      next: 'e1e' },

    e1e: { set: 'kafe', on: ['cemo', 'nazmi'], lines: [
      [N, 'Lezzet Durağı’nın arka masasında Cemo bir kâğıda Kurtuluş’un haritasını çizmiş. Saadet Hanım’ın sarı apartmanı ortada, etrafında küçük kareler var: fırın, berber, çiçekçi, kapıcı.'],
      ['cemo', 'Fırıncı Rıza sabah beşten beri sokakta. Kapıcı Hasan bütün plakaları ezbere bilir. Çiçekçi Zehra Abla da Saadet Hoca’nın eski öğrencisi, bu sokağı kırk yıldır bekler.'],
      ['cemo', 'Birine haber verelim, gözü kapıda olsun. Ama hepsine söylersek iş duyulur, dolandırıcı da duyar.'],
      [N, 'Cemo kalemi sana uzatıyor. Kâğıdın üstünde üç kare var; birinin etrafına bir halka çizmen gerekiyor.']],
      ipucu: 'Mahallenin her köşesinin bir gözü var. Hangisini açacağın, saat üçte neyin görüleceğini belirler.',
      choices: [
        { t: 'Fırıncı Rıza. Kapının tam karşısında.', to: 'e1f', set: 'esnaf_firinci' },
        { t: 'Kapıcı Hasan. Plakaları o bilir.', to: 'e1f', set: 'esnaf_kapici' },
        { t: 'Çiçekçi Zehra Abla. Hocasını kimseye bırakmaz.', to: 'e1f', set: 'esnaf_cicekci', guven: { saadet: +1 } }] },

    e1f: { set: 'kafe', on: ['cemo'], lines: [
      [N, 'Cemo fırına telefon ediyor. Rıza Usta “Saat üçte fırının önünde simit dizerim, gözüm kapıda olur” diyor ve telefonu kapatıyor. Fazla konuşmayı sevmez.', 'esnaf_firinci'],
      [N, 'Kapıcı Hasan telefonda bir defter karıştırıyor. “Bu sokağa giren her motoru yazarım” diyor. “Yeni bir motor gelirse ilk ben bilirim.”', 'esnaf_kapici'],
      [N, 'Zehra Abla haberi alınca telefonda bir süre susuyor. Sonra “Hocam bana kırk yıl önce yanlışımı söyleyen tek insandı” diyor. “Bugün dükkânı kapatıp kapısının önünde oturacağım.”', 'esnaf_cicekci'],
      [N, 'Cemo haritayı katlayıp göğüs cebine koyuyor. Saat on ikiyi geçiyor.']],
      next: 'e1y' },

    e1y: { set: 'sokak', lines: [
      [N, 'Lokantadan çıkarken telefonun çalıyor. Bilmediğin bir numara.'],
      [N, 'Arayan bir haber sitesinden genç bir muhabir. “Cuma eyleminin sözcüsü siz misiniz?” diyor. “Bugün beş dakika konuşabilir miyiz? Yüzünüz görünmeden de olur.”', 'k4_sozcu_evet'],
      [N, 'Arayan Ali, Sivas’tan, sesi telaşlı. “Cuma kameraya ben çıkacakmışım. Ne diyeceğimi bilmiyorum. Bir cümle söyle, ezberleyeyim.”', 'k4_sozcu_hayir'],
      [N, 'Telefon kulağında, gözün saatte. Saat üçe üç saat var.']],
      ipucu: 'Bugün söylediğin cümle cuma günü başkasının ağzından da çıkabilir.',
      choices: [
        { t: '“Beş dakika. Ama benim adımı değil, Cemo’nun kapanan hesabını yazın.”', to: 'e2', set: 'muhabir_cemo', guven: { cemo: +1 }, if: 'k4_sozcu_evet' },
        { t: '“Cuma görüşelim. Bugün işim var.”', to: 'e2', set: 'muhabir_sonra', if: 'k4_sozcu_evet' },
        { t: '“Kolunu göster Ali. Gerisini kol anlatır.”', to: 'e2', set: 'ali_kol', if: 'k4_sozcu_hayir' },
        { t: '“Cemo abiye sor Ali. Ben dışarıda kalayım dedim.”', to: 'e2', set: 'ali_cemo', if: 'k4_sozcu_hayir' }] },

    e2: { set: 'sokak', on: ['volkan'], lines: [
      [N, 'Öğlen benzinliğin önünden geçerken Volkan’ı görüyorsun. Elinde bir ultrason fotoğrafı, herkese gösteriyor.'],
      ['volkan', 'Bakın lan, burnu bana çekmiş! Kasımda geliyor.'],
      [N, 'Volkan’ın motoru her zamanki kırmızı motor değil. Siyah, arkası kutulu bir motor; çamurluğunda yeni, mavi bir çıkartma var: “BİBERON”.'],
      [N, 'Volkan seni görünce gözlerini kaçırıyor. Ultrason fotoğrafını cebine koyuyor.', 'k3_volkan_uyar'],
      ['volkan', 'Kardeş, bugün öğleden sonra bir iş var. Büyük iş. Akşam lahmacunlar yine benden.', 'k3_volkan_sus'],
      [N, 'Siyah motor, mavi çıkartma, öğleden sonra bir iş. Volkan kaskını takarken saatine bakıyor.']],
      ipucu: 'Volkan’ın motoru birini hatırlatabilir. Ya da sana bir şey söyleyebilir.',
      choices: [
        { t: 'Volkan’ın motorunun fotoğrafını çek, çıkartmayla birlikte.', to: 'e3', set: 'volkan_foto', adim: 'k5_uc.volkan' },
        { t: '“Abi, öğleden sonraki iş nerede?”', to: 'e3', set: 'volkan_sor', adim: 'k5_uc.volkan' },
        { t: 'Bir şey deme, yoluna devam et.', to: 'e3', set: 'volkan_gec' }] },

    e3: { set: 'sokak', mood: 'gergin', lines: [
      [N, 'Fotoğrafı çekiyorsun. Volkan fark etmiyor, motorun gazını açıp çıkıyor.', 'volkan_foto'],
      [N, 'Volkan bir an duruyor. “Şişli tarafı” diyor, sonra “Sana ne kardeşim” diye ekliyor. Gözünü kırpmadan yalan söyleyemiyor, bunu ilk kez fark ediyorsun.', 'volkan_sor'],
      [N, 'Saat ikiye beş var. Uygulama ekranında bir sipariş beliriyor: Sarıyer, on yedi kilometre. Kabul oranın yüzde seksen dört; bir ret daha seni sıranın sonuna atar.'],
      [N, 'Sarıyer’e gidersen saat üçte Kurtuluş’ta olamazsın. Uygulama kabul etmen için sekiz saniye veriyor.']],
      sure: 8,
      ipucu: 'Algoritma senin nerede olman gerektiğini bilmiyor. Ya da biliyor.',
      choices: [
        { t: 'Kabul et. Sarıyer, sonra Kurtuluş’a uçarsın.', to: 'e4', set: 'uzak_kabul', guven: { puan: +1 } },
        { t: 'Reddet.', to: 'e4', set: 'uzak_ret', guven: { puan: -1 }, varsayilan: true }] },

    e4: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Sarıyer yolunda yağmur başlıyor. Siparişi teslim ettiğinde saat ikiyi otuz beş geçiyor; Kurtuluş’a en az yirmi dakika var.', 'uzak_kabul'],
      [N, 'Siparişi reddediyorsun. Ekranda kırmızı bir yazı: “Hesabınız inceleme altına alındı.” Kurtuluş’ta, Saadet Hanım’ın sokağının köşesindesin; yağmur başlıyor.', 'uzak_ret'],
      [N, 'Saat ikiyi kırk geçe telefonun çalıyor. Saadet Hanım.'],
      ['saadet', 'Kapıda biri var. Kırmızı ceketli bir kurye. Saat üç değil, iki kırk. Zili bir kere çaldı. Ne yapayım?', 'k5_ankara_soyle'],
      ['saadet', 'Kapıda biri var. Kırmızı ceketli bir kurye, “Ankara” diyor. Ben dün verdim dedim. Dün kime verdim yavrum?', 'k5_ankara_oyna'],
      [N, 'Ergenekon Caddesi ıslak ve kalabalık. Önündeki ışık sarıya dönüyor.']],
      sure: 6,
      ipucu: 'Bazı yollarda hız bir şeyi kurtarır. Bazılarında hiçbir şey değiştirmez.',
      choices: [
        { t: 'Gazı aç. Sarıda geç.', to: 'e5', set: 'hizli_git', guven: { saadet: +1 } },
        { t: 'Kenara çek, 155’i ara, sonra git.', to: 'e5', set: 'dur_ara', varsayilan: true }] },

    e5: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Sarıda geçiyorsun. Fıstık ıslak asfaltta bir an kayıyor, toparlıyorsun.', 'hizli_git'],
      [N, 'Kenara çekip 155’i arıyorsun. Adresi veriyorsun, memur “Ekip yönlendiriyoruz” diyor. Telefonu kapatıp yola çıkıyorsun.', 'dur_ara'],
      [N, 'Ergenekon’da park etmiş siyah bir cipin kapısı tam önünde açılıyor.'],
      [N, 'Fren, kayma, bir ses. Sonra yağmurun asfalta vuruşu, birinin bağırışı ve dizinde sıcak bir şey.'],
      [N, 'Asfaltta yatıyorsun. Kaskın camı çatlamış, çatlağın arasından gökyüzü görünüyor. Gri ve çok yakın.']],
      next: 'e5b' },

    e5b: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Cipin şoförü kapının yanında, elleri başında. “Görmedim, vallahi görmedim” deyip duruyor. Kaldırımda biri telefonuyla çekiyor, bir başkası ambulansı arıyor.'],
      [N, 'Gidondaki telefon hâlâ çalışıyor; ekranı çatlamış ama sayaç ilerliyor. “Teslimat gecikiyor. Müşteriniz bekliyor.”'],
      [N, 'Fıstık iki metre ileride yan yatmış, ön tekeri boşta dönüyor. Bileğin sıcak ve tuhaf bir açıyla duruyor.'],
      [N, 'Yanına çömelen kadın telefonunu uzatıyor. “Birini arayayım mı? Kimi arayayım?”']],
      ipucu: 'Bir kazadan sonra ilk aradığın kişi, o günü seninle birlikte taşıyacak kişidir.',
      choices: [
        { t: '“Annemi arayın. Şişli’deki hastanede, Gülten.”', to: 'e6', set: 'ilk_anne', guven: { anne: +1 } },
        { t: '“Saadet Hanım’ı arayın. Kapıyı kimseye açmasın.”', to: 'e6', set: 'ilk_saadet', guven: { saadet: +1 } },
        { t: '“Cemo’yu arayın. Rehberde Kardeşim diye kayıtlı.”', to: 'e6', set: 'ilk_cemo', guven: { cemo: +1 } }] },

    e6: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Kadın annenin numarasını çeviriyor. Annen telefonda tek bir şey soruyor: “Kafası nasıl?” Sonra “Geliyoruz” diyen ambulansın sesi.', 'ilk_anne'],
      [N, 'Kadın Saadet Hanım’ı arıyor. Saadet Hanım’ın sesi telefondan bile duyuluyor: “Açmayacağım! Kimseye açmayacağım! Sen iyi misin yavrum?”', 'ilk_saadet'],
      [N, 'Kadın Cemo’yu arıyor. Cemo yedi dakikada geliyor; kaskını çıkarmadan yanına diz çöküp Fıstık’ı kaldırıyor, sonra seni.', 'ilk_cemo'],
      [N, 'Şişli’deki devlet hastanesinin acili. Sol bileğinde çatlak, dizinde altı dikiş. Altı hafta alçı, motor yok. Fıstık’ın ön çatalı eğrilmiş, bir çekici onu Kâğıthane’ye götürüyor.'],
      [N, 'Annen bugün gündüz vardiyasında. Acilin kapısından seni sedyede görüyor; elindeki dosyayı bırakıp koşuyor.'],
      ['anne', 'Yavrum. Yavrum, bak bana. Kafan, kafan iyi mi?'],
      [N, 'Doktor annene “Gülten Abla, korkacak bir şey yok” diyor. Annen yine de elini bırakmıyor.'],
      [N, 'Telefonun titriyor. Kapıda’dan bir bildirim. Üstünde bandajlı, turuncu Kapıcık resmi.'],
      [N, '“Geçmiş olsun şampiyon! Teslim edilemeyen sipariş için müşteri iptal ücreti hesabına yansıtılmıştır.”'],
      [N, 'Annen ekranı görüyor. Bir şey demiyor, sadece telefonu senden alıp ekranı bir süre okuyor.']],
      ipucu: 'Bu bildirim birinin hatası değil, bir şirketin dili. O dili herkes görürse ne olur?',
      choices: [
        { t: 'Ekran görüntüsünü al, kuryeler grubuna ve sosyal medyaya at: “Kapıda’nın geçmiş olsun mesajı.”', to: 'e6b', set: ['k5_kaza_paylas', 'unlu'], guven: { puan: -2, cemo: +1 },
          buyuk: 'Bandajlı Kapıcık artık herkesin telefonunda. Kapıda bunu unutmayacak.' },
        { t: 'Bildirimi sil. Hesabın inceleme altında, bir sorun daha çıkmasın.', to: 'e6b', set: 'k5_kaza_sus', guven: { puan: +1 },
          buyuk: 'Sustun. Kapıda bunun karşılığını sana sessizce teklif edecek.' }] },

    e6b: { set: 'hastane', on: ['anne', 'cemo', 'tuba'], lines: [
      [N, 'Bir saatte ekran görüntüsü on bin kişiye ulaşıyor. Bir haberci arıyor, annen telefonu açıp “Çocuğum şu an konuşamaz” diyor ve kapatıyor.', 'k5_kaza_paylas'],
      [N, 'Bildirimi siliyorsun. Annen sana bakıyor ama bir şey söylemiyor. Sonra hemşire odasına gidip bir süre dönmüyor.', 'k5_kaza_sus'],
      [N, 'Sabah konuştuğun muhabir haberi ilk paylaşanlardan. Başlığa Cemo’nun kapanan hesabını da koymuş: “Önce hesabını kapattılar, sonra arkadaşı düştü.”', 'muhabir_cemo'],
      [N, 'Sabah “cuma” dediğin muhabir akşam hastanenin kapısında bekliyor. Cuma artık çok uzak görünüyor.', 'muhabir_sonra'],
      [N, 'Ali’den mesaj geliyor: “Kolumu gösterecektim, şimdi ikimiz de alçılıyız. Cuma ikimiz göstereceğiz.”', 'ali_kol'],
      [N, 'Ali’den mesaj geliyor: “Cemo abi cümlemi yazdı. Sen iyileş, gerisini biz hallederiz.”', 'ali_cemo'],
      [N, 'Akşamüstü Cemo geliyor, kaskı elinde. Arkasından Tuba, elinde gerçek bir kristal küre, ağlıyor.'],
      ['tuba', 'Söylemiştim! Tekerlekli bir şey dedim. Ama ben kendi falıma inanmam ki!'],
      ['cemo', 'Kardeşim, bigudili komşu teyzeyle konuştum. Kırmızı ceketli kurye zili üç kere çalmış.'],
      ['cemo', 'Hoca açmamış. Kurye kapıya bir şey yazıp gitmiş. Motoru siyahmış, arkası kutulu. Çamurluğunda mavi bir çıkartma varmış, “biberon” diye.', 'k5_ankara_soyle'],
      ['cemo', 'Hoca kapıyı aralayıp “Dün verdim” demiş. Kurye bir an donmuş, sonra koşarak inmiş. Motoru siyahmış, çamurluğunda mavi bir çıkartma varmış.', 'k5_ankara_oyna'],
      [N, 'Cemo’yla birbirinize bakıyorsunuz. İkiniz de aynı ismi düşünüyorsunuz. İkiniz de söylemiyorsunuz.']],
      ipucu: 'Aklındaki ismi kime ilk söylersen, o isim onun da yüküdür.',
      choices: [
        { t: 'Cemo’ya: “Abi, o motor Volkan’ın. Bugün gördüm.”', to: 'e6c', set: 'isim_cemo', guven: { cemo: +1 } },
        { t: 'Annene dön: “Anne, bir kadını kurtarmaya gidiyordum.” Hepsini anlat.', to: 'e6c', set: 'isim_anne', guven: { anne: +1 } },
        { t: 'Gözlerini kapat. Bugün kimseye bir şey deme.', to: 'e6c', set: 'isim_sus' }] },

    e6c: { set: 'hastane', on: ['anne', 'cemo'], lines: [
      ['cemo', 'Biliyorum. Ben de gördüm. Altı yıl önce ona ilk kaskını ben almıştım. Sarı, acemi kaskı.', 'isim_cemo'],
      [N, 'Annen dinliyor. Sonunda “Benim çocuğum seksen iki basamak çıkıyormuş” diyor, sesi kırık. “Ben hiç bilmiyormuşum.”', 'isim_anne'],
      [N, 'Gözlerini kapatıyorsun. Annenin elinin saçlarında dolaştığını hissediyorsun, Cemo’nun koridorda telefonla konuştuğunu duyuyorsun.', 'isim_sus'],
      [N, 'Akşam dokuza doğru koridorda topuklu ayakkabı sesleri duyuluyor. Kırklarında, saçı sıkı bir topuz, elinde Lezzet Durağı’nın termosu olan bir kadın kapıda duruyor.', 'g5_usta_ikna'],
      [N, 'Akşam dokuza doğru kapıda sivil giyimli bir kadın beliriyor. Nazmi Usta yine de aramış; kadın kendini Şişli Emniyeti’nden Hülya Aydın diye tanıtıyor.', 'g5_usta_suphe'],
      ['hulya', 'Nazmi Usta’nın çorbasını on yıldır içerim, ilk defa bir ricası oldu. Kısa konuşacağım. Saat üçte o kapıya gelen kuryeyi gördün mü?'],
      [N, 'Annen sandalyesinden kalkıp kadının önünde duruyor. “Çocuğum ameliyattan yeni çıktı” diyor. Hülya başını sallıyor, ama gitmiyor.']],
      ipucu: 'Bir polise bir isim söylemek, o ismin sahibinin hayatını değiştirir. Söylememek de.',
      choices: [
        { t: '“Görmedim. Ama motoru biliyorum: siyah, arkası kutulu, çamurluğunda mavi bir biberon.”', to: 'e7', set: 'hulya_motor' },
        { t: '“Önce kendim emin olmak istiyorum komiserim.”', to: 'e7', set: 'hulya_bekle', guven: { cemo: +1 } },
        { t: 'Telefonundaki fotoğrafı göster.', to: 'e7', set: 'hulya_foto', if: 'volkan_foto' }] },

    e7: { set: 'hastane', son: true, on: ['anne', 'cemo'], lines: [
      [N, 'Hülya defterine yazıyor. “Biberon” kelimesinin altını iki kere çiziyor. “Bu yeter” diyor. “Şimdilik.”', 'hulya_motor'],
      [N, 'Hülya kartını komodinin üstüne bırakıyor. “Emin olunca ara” diyor. “Ama çok bekleme. Bunlar beklemez.”', 'hulya_bekle'],
      [N, 'Hülya fotoğrafa uzun uzun bakıyor, sonra kendi telefonuna geçirmeni istiyor. Çıkarken annene “Çocuğunuz iyi bir şey yaptı” diyor. Annen bunu üç kere tekrarlıyor.', 'hulya_foto'],
      [N, 'Telefon kılıfının arkasındaki peçeteyi de çıkarıp uzatıyorsun. Hülya numaraya bakınca kaşlarını kaldırıyor: “Bu numara bizde var. İkinci kez görüyorum.”', 'elif_numara'],
      [N, 'Hülya kapıdan çıkarken dönüyor. “Bankanın müdürü bu sabah bir tutanak yollamış” diyor. “Hesabı soran bir avukat. Senin işin mi?”', 'elif_mudur'],
      [N, 'Hülya’ya bankayı arayan avukatı anlatmak istiyorsun; adını, saatini bilmiyorsun. Elif’e karışma demiştin.', 'elif_karisma'],
      [N, 'Gece yarısına doğru telefonuna bir e-posta düşüyor. Gönderen Burak Yılmaz.'],
      [N, '“Bağımsız iş ortaklarımızın kazaları için şirketimizin bir sorumluluğu bulunmamaktadır. Kaptan teklifimiz farklı bir pozisyonda geçerliliğini koruyor. Yarın görüşelim.”'],
      [N, 'Bandajlı Kapıcık bu gece yüz bin telefonda. Burak’ın e-postası da bunun cevabı.', 'k5_kaza_paylas'],
      [N, 'Alçının içinde bileğin zonkluyor. Fıstık Kâğıthane’de bir sanayi dükkânının önünde, yağmurun altında bekliyor.']],
      gelecek: 'Altı hafta alçı, motor yok, sigorta yok. Yarın taburcu masasında birisi sana bir fatura uzatacak.' }
  }
};
