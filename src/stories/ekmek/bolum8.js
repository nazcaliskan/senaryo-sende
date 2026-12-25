import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 8: "Pazartesi, Yine"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: kafe/safak (fırın), mahzen/yangin (taş fırın), sokak/safak (çarşı), ofis (Merter), kafe (öğlen), mahzen/gece, ev/gece.
// KARAKTERLER: hamdi, gamze, necdet, mujgan, tuna, anne.
// Okunan önceki bayraklar: anahtar_al / anahtar_gamze / anahtar_ret, k7_berk_affet / _ifsa, k7_ucu_sahiplen / _mahalle,
//   k5_sozlesme_imza / _red, mujgan_dur / mujgan_kapat, k4_mujgan_sakla / _soyle, k2_reklam_evet / _hayir, k1_bahane_yalan / _durust.
// Büyük kararlar: k8_is_muhasebe / k8_is_pazarlama / k8_is_birak (i4b), k8_uyuyan_gonder / k8_uyuyan_ort (i6).
// Sonraki bölümlerin okuduğu küçük bayraklar: irem_yedi, g8_hamur.

export const cast = {};

export const bolum8 = {
  start: 'i0',
  gorevler: [
    { id: 'e8_pazartesi', ad: 'Bir pazartesi daha', alt: 'İki hafta önce bir pazartesi işe gitmemek için yalan söylemiştin, ya da söylememiştin. Bugün iki yere birden gitmen gerekiyor.',
      adimlar: [{ id: 'hamur', ad: 'Hamuru ustanın usulüyle yoğur' }, { id: 'is', ad: 'Necdet Bey’e cevap ver' }, { id: 'irem', ad: 'İrem’i dinle' }],
      gerek: 2,
      odul: { guven: { hamdi: +1 }, not: 'Hamdi Usta “Bu hamuru sen yoğurdun” dedi, kimse sormadan.' } }],
  onceki: [
    ['Hamdi Usta fırının yeni anahtarını sana verdi.', 'anahtar_al'],
    ['Berk’i affettin. Tuna’yla yazışmaları artık sende.', 'k7_berk_affet'],
    ['Berk’in itirafını herkese açtın.', 'k7_berk_ifsa'],
    ['Ucu’yu sahiplendin. Künyesinde senin numaran var.', 'k7_ucu_sahiplen'],
    ['Ucu’yu mahalle köpeği olarak çarşıya geri verdin.', 'k7_ucu_mahalle'],
    ['Berk’in ham kaydı sende: pazartesi, sekiz sıfır üç.']],
  nodes: {
    i0: { set: 'kafe', mood: 'safak', soguk: true, lines: [
      [N, 'Sabahın dördü. Kepengin kilidinde bir anahtar iki tur dönüyor.'],
      [N, 'İçerisi karanlık ve soğuk; fırın üç gündür yanmadı. Bir el duvardaki şalteri arıyor.']],
      next: 'i1' },

    i1: { set: 'kafe', mood: 'safak', bolum: 'Bölüm 8 · Pazartesi, Yine', on: ['gamze', 'hamdi'], lines: [
      [N, 'Şalteri buluyorsun. Işıklar titreyerek yanıyor. Kendi anahtarınla açtığın ilk kepenk bu; elin hâlâ kilidin üstünde.', 'anahtar_al'],
      [N, 'Gamze şalteri buluyor. Işıklar titreyerek yanıyor. Arkasında duruyorsun; anahtar onun elinde.', '!anahtar_al'],
      [N, 'Ucu kepengin altından süzülüp her sabahki gibi fırının eşiğine yatıyor. Künyesinde “Hamdi Fırını” yazıyor.', 'k7_ucu_mahalle'],
      [N, 'Ucu tasmasını çekiştirerek içeri giriyor, her köşeyi kokluyor, sonra eşikte yerini alıyor.', 'k7_ucu_sahiplen'],
      [N, 'Dörde beş kala kapı açılıyor. Hamdi Usta, kolunda hastane bilekliği, eşikte duruyor. Doktor “bir hafta dinlen” demişti; o, üç gün dinlenmiş.'],
      ['gamze', 'Baba! Doktor ne dedi?'],
      ['hamdi', 'Doktor ekmek yapmaz kızım.'],
      [N, 'Hamdi Usta önlüğünü askıdan alıyor ama elleri titriyor; düğümü bir türlü atamıyor.']],
      ipucu: 'Bu adam kırk beş yıldır bu saatte burada. Ona ne diyeceksin?',
      choices: [
        { t: '“Usta, eve git. Bugünü biz hallederiz.”', to: 'i2', set: 'usta_ev', guven: { gamze: +1, hamdi: -1 } },
        { t: 'Önlüğünün düğümünü sen at. “Otur taburene. Bize söyle, biz yapalım.”', to: 'i2', set: 'usta_tabure', guven: { hamdi: +1, gamze: +1 } }] },

    i2: { set: 'mahzen', mood: 'yangin', on: ['hamdi'], lines: [
      [N, 'Hamdi Usta “eve” kelimesini duymamış gibi yapıyor. Merdivenden ağır ağır bodruma iniyor. Gamze arkasından bakıp başını iki yana sallıyor.', 'usta_ev'],
      [N, 'Önlüğün düğümünü atıyorsun. Hamdi Usta taburesini fırının ağzına çekip oturuyor. “Söylerim” diyor. “Ama yanlış yaparsan da söylerim.”', 'usta_tabure'],
      [N, 'Taş fırının ağzında odunlar tutuşuyor. Tekneye un, su, tuz ve Saniye’nin kavanozundaki maya giriyor.'],
      ['hamdi', 'Hamur yoğurulur, sonra dinlenir, sonra yine yoğurulur. İnsan gibi. Hadi bakalım. Sırasıyla.']],
      next: 'g8sira' },

    g8sira: { set: 'mahzen', mood: 'yangin', on: ['hamdi'], lines: [
      [N, 'Hamdi Usta kollarını kavuşturup bekliyor. Gamze merdivenin başında, karışmamak için kendini zor tutuyor.']],
      ipucu: 'Önce un, sonra maya. Hamur dinlenmeden fırına girmez.',
      oyun: { tur: 'sira', soru: 'Hamuru Hamdi Usta’nın usulüyle yap.', hata: 3,
        kartlar: ['Unu tekneye ele', 'Mayayı ılık suda aç', 'Tuzu en son kat', 'Okşayarak yoğur', 'Bezle örtüp dinlendir', 'Somunlara böl ve fırına ver'],
        sonucMetni: { dogru: 'Hamdi Usta hamura parmağıyla bastırıyor, iz yavaşça kapanıyor. “Oldu” diyor. Başka bir şey demiyor.', yanlis: 'Hamdi Usta tuzu elinden alıyor. “Tuz mayayı öldürür, evlat. Önce maya yaşasın.”' } },
      choices: [
        { t: 'Hamuru ustanın usulüyle yaptın.', to: 'i3', sonuc: 'dogru', set: 'g8_hamur', adim: 'e8_pazartesi.hamur', guven: { hamdi: +1 } },
        { t: 'Hamur biraz yanlış oldu.', to: 'i3', set: 'g8_hamur_yanlis' }] },

    i3: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Altıda ilk somunlar çıkıyor. Kapının önünde kuyruk yok ama başka bir şey var: mahalle.'],
      [N, 'Şükran Teyze elinde kareli defteriyle en önde. Arkasında Şevket Amca, manav Selçuk, iskelenin gişe görevlisi, hatta Sevim Teyze. Defterin kapağında Şükran Teyze’nin el yazısı: “Fırınımıza dokunma. Mahalle.”'],
      [N, 'Defterde iki yüz on iki imza var. Şükran Teyze kırk yıldır kimin hangi ekmeği aldığını bu deftere yazmış; şimdi aynı sayfaların arkasına imza toplamış.'],
      ['gamze', 'Bunu Altın Başak’a götürürsek gülerler. Ama babam görürse ağlar.']],
      ipucu: 'İki yüz on iki imza hukuken bir şey değil. Ama bir şey.',
      choices: [
        { t: 'Defteri Hamdi Usta’ya götür.', to: 'i3b', set: 'defter_usta', guven: { hamdi: +1 } },
        { t: 'Defterin fotoğrafını çek, Tuna’ya gönder: “Mahalle diyor ki…”', to: 'i3b', set: 'defter_tuna' },
        { t: 'Şükran Teyze’den defteri pazara kadar iste: “Meydanda lazım olacak.”', to: 'i3b', set: 'defter_meydan', guven: { gamze: +1 } }] },

    i3b: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Hamdi Usta defteri alıp sayfaları tek tek çeviriyor. İki yüz on iki ismin her birini tanıyor. Bir şey demeden defteri önlüğünün cebine sokuyor.', 'defter_usta'],
      [N, 'Tuna’dan cevap hemen geliyor: bir gülen yüz ve “Çok tatlı.” Gamze ekranı görüp telefonunu kapatıyor.', 'defter_tuna'],
      [N, 'Şükran Teyze defteri göğsüne bastırıyor, sonra sana uzatıyor. “Kaybedersen kırk yılımı kaybedersin” diyor.', 'defter_meydan'],
      [N, 'Kalabalığın arasından Sevim Teyze yanına geliyor, elinde bir mendil. “Programdan sonra torunum beni ilk kez kendi arkadaşlarına gösterdi” diyor. “Halay Teyze diye değil. Babaannem diye.”'],
      [N, 'Saat sekizi geçiyor. Merter’e gitmek için tramvaya yetişmen lazım; Gamze tezgâhta tek başına kalacak.']],
      ipucu: 'İki yer seni aynı anda bekliyor. Birine geç kalacaksın.',
      choices: [
        { t: 'Sevim Teyze’ye sarıl, tramvaya koş.', to: 'i4', set: 'sevim_saril', guven: { anne: +1 } },
        { t: 'Gamze’ye son tepsiyi taşı, sonra koş. Geç kalırsın.', to: 'i4', set: 'gec_kal', guven: { gamze: +1, mujgan: -1 } }] },

    i4: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      [N, 'Merter’e on dakika geç varıyorsun. Müjgan Hanım saatine bakıyor, bir şey demiyor, deftere bir not düşüyor.', 'gec_kal'],
      [N, 'Dokuz buçukta Merter’desin. İki hafta önce işe gitmemek için bir mesaj yazmıştın; bugün iki ayrı işe gelmiş gibisin, ellerin hâlâ unlu.'],
      [N, 'Müjgan Hanım masasında. Kupasının yanında yeni bir şey var: bir kartvizit. “Müjgan Aydın · Hesap Kitap Mizah.” Sabah sayfasında kendi yüzüyle bir video koymuş; altı yıl sonra ilk kez.', 'mujgan_dur'],
      [N, 'Müjgan Hanım masasında. Ekranında Hesap Kitap Mizah’ın sayfası yok; dün gece kapatmış. Kupasını iki eliyle tutuyor, hiç içmeden.', 'mujgan_kapat'],
      [N, 'Necdet Bey kendisi kapına geliyor; ayakkabılarını bu sefer ayağında, yatakta değil.']],
      next: 'i4a' },

    i4a: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      ['necdet', 'Çocuğum, gel. Müjgan Hanım, siz de.'],
      [N, 'Odada yatağın üstüne kâğıtlar yayılmış. Necdet Bey telefonunu gösteriyor: altı yıl önce takip etmeye başladığı bir sayfa. Hesap Kitap Mizah.'],
      ['necdet', 'İlk günden beri takip ediyorum. “Yatağa Uzanan Patron” eskizini yazıcıdan çıkarıp evdeki buzdolabına astım. Uyuyamadığım gecelerde onu okurdum.'],
      [N, 'Müjgan Hanım kıpırdamadan duruyor. İlk kez bir şey söyleyecek kelimesi yok.'],
      ['necdet', 'Ben kimseyi kovmam. Kovsaydım bu şirkette gülen kimse kalmazdı.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Buzdolabına mı?', y: 1, ifade: 'kahkaha', cevap: 'Mıknatısla. Torunum yaptı mıknatısı.' }, { t: '(Müjgan Hanım’a bak)', y: 0 }, { t: 'Neden şimdi?', y: 0, cevap: 'Çünkü artık gerek kalmadı saklamaya.' }] }],
      next: 'i4b' },

    i4b: { set: 'ofis', on: ['necdet'], soru: 'Necdet Bey’in teklifine ne diyorsun?', lines: [
      ['necdet', 'Reklam dün akşam yayına girdi. Sen ağzın ekmekle doluyken. Satışlar iki katı.', 'k2_reklam_evet'],
      ['necdet', 'Reklam dün akşam yayına girdi. Ufuk pijamanla iyi iş çıkardı ama herkes “bu o değil” diyor. Satışlar yine de arttı.', 'k2_reklam_hayir'],
      ['necdet', 'Sana pazarlama müdürlüğü öneriyorum. Maaş iki katı. Ya da muhasebede kalırsın, Müjgan Hanım’ın yardımcısı olursun. Ya da…'],
      [N, 'Necdet Bey ellerine bakıyor, ellerinin üstündeki una.'],
      ['necdet', 'Ya da gidersin. Ellerin bunu söylüyor. Kızmam, gerçekten. Ben de bir zamanlar kamyonetin kasasında uyurdum.']],
      ipucu: 'Bu kararın ertesi sabahki alarmını belirleyecek: yedi on iki mi, dört mü?',
      choices: [
        { t: '“Muhasebede kalıyorum. Müjgan Hanım’ın yanında.”', to: 'i5', set: 'k8_is_muhasebe', guven: { mujgan: +2 }, adim: 'e8_pazartesi.is',
          buyuk: 'Muhasebede kaldın. Müjgan Hanım’ın yanında, sabah sekiz buçukta.' },
        { t: '“Pazarlamayı kabul ediyorum.”', to: 'i5', set: 'k8_is_pazarlama', guven: { mujgan: -1 }, adim: 'e8_pazartesi.is',
          buyuk: 'Uykum Yatak’ın pazarlama müdürü oldun. Yüzün artık şirketin.' },
        { t: '“İstifa ediyorum. Bir fırına lazımım.”', to: 'i5', set: 'k8_is_birak', guven: { gamze: +1, hamdi: +1, anne: -1 }, adim: 'e8_pazartesi.is',
          buyuk: 'Uykum Yatak’tan istifa ettin. Artık alarm dörde kurulu.' }] },

    i5: { set: 'kafe', on: ['tuna', 'gamze', 'hamdi'], lines: [
      [N, 'Necdet Bey elini sıkıyor. Müjgan Hanım masana bir ıslak mendil bırakıyor, unlu ellerin için, bir şey demeden.', 'k8_is_muhasebe'],
      [N, 'Necdet Bey elini sıkıyor. Kapının önünde Müjgan Hanım kupasıyla duruyor; “Tebrikler” diyor, sesi kuru.', 'k8_is_pazarlama'],
      [N, 'Necdet Bey kalkıp sana sarılıyor; patronun sana sarıldığı ilk ve son gün. Müjgan Hanım kapıda kupasını sana uzatıyor: “Bakiye. Hatıra.”', 'k8_is_birak'],
      [N, 'Yemekhanede Nazmiye Abla tabağına yine iki köfte fazladan koyuyor. Bu sefer şaka yapmıyor. “Duydum” diyor. “Hayırlısı olsun.”'],
      [N, 'Öğle saatinde fırına döndüğünde tezgâhın önünde Tuna ve Leyla Hanım duruyor. Masanın üstünde mavi bir dosya: “Ön Protokol.”'],
      ['tuna', 'Hamdi Usta, son kez rica ediyorum. Fırının adı Altın Başak’a geçer, siz de danışman olursunuz. Bina sizin, kira yok, ömür boyu. İmza yeter.'],
      ['hamdi', 'Benim adım bu fırının kapısında kırk beş yıl durdu. Bir başak da onun yanında durabilir. Ama onun yerine değil.'],
      [N, 'Leyla Hanım dosyayı kapatıyor. Tuna ise kapatmıyor; sana dönüyor.'],
      ['tuna', 'Pazar günü meydanda festival var. Ben orada bir sürpriz yapacağım. Sizin için de bir teklifim var. Akşam konuşuruz.']],
      next: 'i5b' },

    i5b: { set: 'kafe', on: ['gamze'], lines: [
      [N, 'Tuna gidince Gamze kira defterini tezgâhın üstüne açıyor. Kırmızı soru işaretlerinin yanına bu hafta yeni rakamlar eklenmiş: kuyruk günlerinin kasası.'],
      ['gamze', 'İki aylık kirayı çıkardık. Üçüncüsü yok. Tahliyeye yirmi iki gün var.'],
      [N, 'Rakamlara bakıyorsun. Kuyruk sürmez; Tuna da biliyor, sen de biliyorsun.'],
      ['gamze', 'Pazar günü meydanda yanımda mısın? Babam gelmeyecek, “ben çadıra çıkmam” diyor. Ben gideceğim.']],
      ipucu: 'Gamze bir şey istemeyi sevmez. İkinci kez istiyor.',
      choices: [
        { t: '“Yanındayım. En önde.”', to: 'i6a', set: 'pazar_gamze', guven: { gamze: +1 } },
        { t: '“Yanındayım ama Doruk’la bir plan yapmam lazım.”', to: 'i6a', set: 'pazar_doruk', guven: { doruk: +1 } },
        { t: 'Defteri al. “Önce bu rakamları bir gece hesaplayayım.”', to: 'i6a', set: 'pazar_defter', guven: { hamdi: +1 } }] },

    i6a: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Gamze başını sallıyor. Kaşındaki unu sonunda fark edip siliyor. “En önde” diye tekrarlıyor, kendi kendine.', 'pazar_gamze'],
      [N, 'Gamze “Doruk” diye tekrarlıyor, bir şey diyecek gibi oluyor, sonra yalnızca omuz silkiyor. “Peki. Planınız iyi olsun.”', 'pazar_doruk'],
      [N, 'Gamze defteri sana bırakıyor. Akşama kadar tezgâhın köşesinde, kuyruk günlerinin kasasıyla kiranın farkını satır satır yazıyorsun.', 'pazar_defter'],
      [N, 'Gece on bir. Gamze kasayı sayıp eve gitti. Sen son tepsiyi kaldırmak için bodruma iniyorsun.'],
      [N, 'Hamdi Usta un çuvallarının üstünde uyumuş. Önlüğü üstünde, bir eli hâlâ hamur teknesinin kenarında. Hastane bilekliği bileğinde. Nefesi derin ve yorgun.'],
      [N, 'Telefonun titriyor. Tuna, sanki bodrumu görüyormuş gibi.'],
      [N, 'Tuna’dan bir mesaj: “Bir fotoğraf. Yorgun usta, un çuvalları. Altın Başak’ın kampanyası: Ustalarımızı Dinlendiriyoruz. Gönderirsen binanın tahliyesini bir yıl durdururum. Söz.”'],
      [N, 'Ardından bir mesaj daha: “Sözleşmemizin dokuzuncu maddesi: Sanatçı, Ajans’ın talep ettiği içeriği üretir.”', 'k5_sozlesme_imza']],
      next: 'i6' },

    i6: { set: 'mahzen', mood: 'gece', on: ['hamdi'], soru: 'Fotoğrafı çekecek misin?', lines: [
      [N, 'Ateşin son ışığı Hamdi Usta’nın yüzüne vuruyor. Kırk beş yıldır her sabah dörtte kalkan bir adam.'],
      [N, 'Fotoğraf bir saniye sürer. Tahliye bir yıl durur. Hamdi Usta bunu belki hiç görmez; görürse bilmezsin ne olur.'],
      [N, 'Merdivenin yanındaki çivide eski, kalın bir battaniye asılı. Gamze’nin çocukken fırında uyuduğu battaniye.']],
      ipucu: 'Bu fotoğrafı kimse görmeyecek, ya da on iki milyon kişi görecek.',
      choices: [
        { t: 'Fotoğrafı çek ve Tuna’ya gönder. Bir yıl, kira yok.', to: 'i6b', set: 'k8_uyuyan_gonder', guven: { hamdi: -1, gamze: -1 },
          buyuk: 'Uyuyan ustanın fotoğrafını Tuna’ya gönderdin.' },
        { t: 'Telefonu cebine koy. Battaniyeyi al, üstünü ört.', to: 'i6b', set: 'k8_uyuyan_ort', guven: { hamdi: +1 },
          buyuk: 'Hamdi Usta’nın üstünü örttün. Fotoğraf hiç çekilmedi.' }] },

    i6b: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Telefonu kaldırıyorsun. Deklanşör sesi bodrumda bir taş gibi düşüyor. Hamdi Usta kıpırdamıyor. “Gönderildi.” Tuna’nın cevabı on saniyede geliyor: “Mükemmel.”', 'k8_uyuyan_gonder'],
      [N, 'Merdivenden çıkarken arkana bakmıyorsun.', 'k8_uyuyan_gonder'],
      [N, 'Battaniyeyi Hamdi Usta’nın omzuna çekiyorsun. Usta uykusunda bir şey mırıldanıyor: “Saniye, maya.” Ateşi küllemeye bırakıp sessizce merdivenden çıkıyorsun.', 'k8_uyuyan_ort'],
      [N, 'Tuna’ya tek kelime yazıyorsun: “Hayır.” Mesaj görülüyor, cevap gelmiyor.', 'k8_uyuyan_ort'],
      [N, 'Kepengi indirirken Doruk’tan mesaj geliyor: “Uyanık mısın? Viral Medya’daki stajyer kız, İrem, istifa etmiş. Bana yazdı. Pazar günü için sana söylemem gereken üç şey var.”']],
      next: 'g8sohbet' },

    g8sohbet: { set: 'sokak', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Kepengin önünde, sokak lambasının altında Doruk’un mesajlarını okuyorsun.']],
      ipucu: 'İrem üç ay Tuna’nın yanında oturdu. Her şeyi gördü.',
      oyun: { tur: 'sohbet', kim: 'doruk', soru: 'Doruk, İrem’in söylediklerini yazıyor.', akis: [
        ['doruk', 'bir. Altın Başak’ın protokolü pazar günü sahnede imzalanacakmış. canlı, dev ekranda'],
        ['doruk', 'iki. marka başvurusu senin itirazın yüzünden askıdaymış. Tuna kimseye söylemiyor'],
        { secenek: [
          { t: 'Askıda mı? Yani cümle hâlâ kimsenin değil?', y: 1, cevap: [['doruk', 'evet. ama pazardan sonra Altın Başak “biz kullanıyoruz” diyecek. İrem kullanılan marka güçlenir diyor']] },
          { t: 'İrem neden yardım ediyor?', y: 0, cevap: [['doruk', 'Mezarlık duvarına her sabah fotoğrafı o asıyormuş. artık asmak istemiyormuş']] }] },
        ['doruk', 'üç. sahnedeki dev ekran imzadan önce yedi saniye boş kalıyormuş. sponsor logosu yüklenirken'],
        ['doruk', 'yedi saniye kanka. o ekrana ne verirsen bütün meydan görür'],
        { secenek: [
          { t: 'Yedi saniye. Tamam.', y: 1, cevap: [['doruk', 'kablo sahnenin arkasında, mavi olan. teknisyen Cemal abi, iyi biriymiş']] },
          { t: 'Bu çok riskli.', y: 0, cevap: [['doruk', 'biliyorum. İrem de öyle dedi. o yüzden sana yazdı, kendisi yapamazmış']] }] }],
        sonucMetni: { iyi: 'Doruk son bir mesaj atıyor: “İrem pazar meydanda olacakmış, en arkada. Ben de oradayım.”', orta: 'Doruk “yarın konuşuruz” yazıyor.', kotu: 'Doruk mesajlarını silmiş.' } },
      choices: [
        { t: 'İrem’in üç bilgisini aldın. Yedi saniye.', to: 'i7', sonuc: 'iyi', set: 'irem_yedi', adim: 'e8_pazartesi.irem', guven: { doruk: +1 } },
        { t: 'Doruk’la yazıştın.', to: 'i7', set: 'irem_kisa' }] },

    i7: { set: 'ev', mood: 'gece', son: true, on: ['anne'], lines: [
      [N, 'Eve döndüğünde annen televizyonun karşısında. Uykum Yatak’ın reklamı dönüyor: deniz, yatak, ördekli pijama, ağzı ekmekle dolu bir yüz. Senin yüzün.', 'k2_reklam_evet'],
      [N, 'Eve döndüğünde annen televizyonun karşısında. Uykum Yatak’ın reklamı dönüyor: deniz, yatak, ördekli pijama, ağzı ekmekle dolu Ufuk.', 'k2_reklam_hayir'],
      [N, 'Reklamın sonunda, ekranın köşesinde, bir an için Necdet Bey görünüyor: kumların üstünde, ceketini yastık yapmış, uyuyor.'],
      [N, 'Telefonun bir kez daha titriyor. Tuna’nın hesabı bir video paylaşmış: un çuvallarının üstünde uyuyan bir usta. “Ustalarımızı dinlendiriyoruz. Altın Başak.” İzlenme sayısı sen bakarken iki milyonu geçiyor.', 'k8_uyuyan_gonder'],
      [N, 'Annen telefonuna bakıp sana dönüyor. Bir şey sormuyor. Bu, sorudan daha kötü.', 'k8_uyuyan_gonder'],
      [N, 'Annen kumandayı bırakıp sana bakıyor. “Pazar günü meydana ben de geleceğim” diyor. “Tebeşirimle.”', 'k8_uyuyan_ort']],
      gelecek: 'Pazar sabahı meydana şişme bir ördek kurulacak, sahne arkasında son bir teklif bekleyecek ve dev ekran yedi saniye boyunca senin olacak.' }
  }
};
