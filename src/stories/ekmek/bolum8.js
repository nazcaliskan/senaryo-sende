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
      [N, 'İçerisi karanlık ve soğuk; fırın iki gündür yanmadı. Bir el duvardaki şalteri arıyor.']],
      next: 'i1' },

    i1: { set: 'kafe', mood: 'safak', bolum: 'Bölüm 8 · Pazartesi, Yine', on: ['gamze', 'hamdi'], lines: [
      [N, 'Şalteri buluyorsun, ışıklar titreyerek yanıyor. Kendi anahtarınla açtığın ilk kepenk bu; elin hâlâ kilidin üstünde.', 'anahtar_al'],
      [N, 'Gamze şalteri buluyor, ışıklar titreyerek yanıyor. Sen arkasındasın; anahtar onun elinde.', '!anahtar_al'],
      [N, 'Ucu kepengin altından süzülüp her sabahki gibi fırının eşiğine yatıyor. Künyesinde “Hamdi Fırını” yazıyor.', 'k7_ucu_mahalle'],
      [N, 'Ucu tasmasını çekiştirerek içeri giriyor, her köşeyi kokluyor, sonra eşikte yerini alıyor.', 'k7_ucu_sahiplen'],
      [N, 'Dörde beş kala kapı açılıyor. Hamdi Usta, kolunda hastane bilekliği, eşikte duruyor. Doktor “bir hafta dinlen” demişti; o, iki gün dinlenmiş.'],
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
        { t: 'Hamuru ustanın usulüyle yaptın.', to: 'i2k', sonuc: 'dogru', set: 'g8_hamur', adim: 'e8_pazartesi.hamur', guven: { hamdi: +1 } },
        { t: 'Hamur biraz yanlış oldu.', to: 'i2k', set: 'g8_hamur_yanlis' }] },

    i2k: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Beş buçukta kapının camına iki kişi vuruyor. Biri okul formalı, Dikilitaş’tan gelen kız; babaannesi için. Öbürü kucağında halka ışığı olan bir genç: “İlk somunu canlı yayında almak istiyorum, iki yüz lira veririm.”'],
      [N, 'Tepside ilk somun duruyor: ustanın hastaneden sonraki ilk ekmeği. Gamze sana bakıyor.']],
      ipucu: 'İlk ekmeğin kime gittiğini mahalle hatırlar.',
      choices: [
        { t: 'İlk somunu kıza ver.', to: 'i2m', set: 'ilk_kiz' },
        { t: 'Yayıncıya sat: “İki yüz lira kiraya.”', to: 'i2m', set: 'ilk_yayinci' }] },

    i2m: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Kız somunu kesekâğıdına sarıp koşuyor. Yayıncı ikinci somunu alıp yayına “İkinci ekmek de ekmektir” diye başlıyor.', 'ilk_kiz'],
      [N, 'Yayıncı somunu kameraya tutup “Ustanın hastaneden sonraki ilk ekmeği!” diye bağırıyor. Kız ikinci somunu alıp sessizce gidiyor. Gamze iki yüz lirayı kira defterinin arasına koyuyor.', 'ilk_yayinci']],
      next: 'i3' },

    i3: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Altıda ilk somunlar çıkıyor. Kapının önünde kuyruk yok ama başka bir şey var: mahalle.'],
      [N, 'Şükran Teyze elinde kareli defteriyle en önde. Arkasında Şevket Amca, manav Selçuk, iskelenin gişe görevlisi, hatta Sevim Teyze. Defterin kapağında Şükran Teyze’nin el yazısı: “Fırınımıza dokunma. Mahalle.”'],
      [N, 'Defterde iki yüz on iki imza var. Şükran Teyze kırk yıldır kimin hangi ekmeği aldığını bu deftere yazmış; şimdi aynı sayfaların arkasına imza toplamış.'],
      [N, 'Kalabalığın kenarında sabahki yayıncı defteri çekiyor; halka ışığı Şükran Teyze’nin yüzüne vurdukça teyze gözlerini kısıyor.', 'ilk_yayinci'],
      [N, 'Defterin ilk sayfasında, en üstte, titrek bir el yazısı: “Dikilitaş’tan. İlk ekmek için.” Kızın babaannesi imzalamış.', 'ilk_kiz'],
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
      [N, 'Saat yedi buçuk. Merter’e yetişmek için tramvaya koşman lazım; Gamze tezgâhta tek başına kalacak.']],
      ipucu: 'İki yer seni aynı anda bekliyor. Birine geç kalacaksın.',
      choices: [
        { t: 'Sevim Teyze’ye sarıl, tramvaya koş.', to: 'i3t', set: 'sevim_saril', guven: { anne: +1 } },
        { t: 'Gamze’ye son tepsiyi taşı, sonra koş. Geç kalırsın.', to: 'i3t', set: 'gec_kal', guven: { gamze: +1, mujgan: -1 } }] },

    i3t: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Kabataş’ta turnike kırmızı yanıp ötüyor. Kartında bakiye kalmamış; arkandaki kuyruk homurdanmaya başlıyor. Dolum makinesinin önünde altı kişi var.'],
      [N, 'Arkandaki okul çantalı çocuk kartını uzatıyor. “Ben basarım” diyor. “Ama defterime imza atacaksın. Öğretmenim inanmıyor.”'],
      [N, 'Tramvay perona giriyor. Çocuğun defteri açık, kalem elinde.']],
      ipucu: 'Bir imza, bir bilet. Ya da beş dakika.',
      choices: [
        { t: 'Defteri al, imzala: “Öğretmenine selam. Ucunu da yedim.”', to: 'i3u', set: 'kart_cocuk' },
        { t: '“Sağ ol aslanım, kendim dolduracağım.” Dolum kuyruğuna gir.', to: 'i3u', set: 'kart_dolum' }] },

    i3u: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Çocuk kartını basıyor, turnike yeşil yanıyor. Tramvayda defteri arkadaşlarına gösteriyor; üç çocuk birden sana dönüp el sallıyor. Unlu parmak izin sayfada kalıyor.', 'kart_cocuk'],
      [N, 'Dolum makinesi bozuk paranı iki kez geri tükürüyor. Kartı doldurduğunda tramvay gitmiş; bir sonrakini dokuz dakika bekliyorsun.', 'kart_dolum'],
      [N, 'Merter’e kadar ellerindeki una bakıp duruyorsun; tırnaklarının arasında hamur kurumuş.']],
      next: 'i4' },

    i4: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      [N, 'Merter’e geç varıyorsun. Müjgan Hanım saatine bakıyor, bir şey demeden defterine bir not düşüyor.', 'gec_kal'],
      [N, 'Turnikede, dolum kuyruğunda kaybettiğin dakikalar Müjgan Hanım’ın defterinde bir satır oluyor: “8.41.”', 'kart_dolum'],
      [N, 'İki hafta önce işe gitmemek için bir mesaj yazmıştın. Bugün iki ayrı işe birden gelmiş gibisin; ellerin hâlâ unlu.'],
      [N, 'Müjgan Hanım masasında. Kupasının yanında yeni bir şey var: bir kartvizit. “Müjgan Aydın · Hesap Kitap Mizah.” Sabah sayfasında kendi yüzüyle bir video koymuş; altı yıl sonra ilk kez.', 'mujgan_dur'],
      [N, 'Müjgan Hanım masasında. Ekranında Hesap Kitap Mizah’ın sayfası yok; dün gece kapatmış. Kupasını iki eliyle tutuyor, hiç içmeden.', 'mujgan_kapat'],
      [N, 'Necdet Bey’in kapısının önünde Nazmiye Abla bekliyor; elinde yemekhanenin ekmek sepeti, önlüğü katlı. Gözleri kızarmış.'],
      [N, '“Yemekhaneyi bir catering firmasına veriyorlarmış” diyor. “Altın Başak Catering. Paketli ekmek getirecekler. On iki yıl bu sepeti ben doldurdum.”'],
      [N, 'Necdet Bey’in kapısı açılıyor. Nazmiye Abla sepeti arkasına saklıyor.']],
      ipucu: 'Necdet Bey birazdan seni çağıracak. Bir cümle daha sığar.',
      choices: [
        { t: '“Necdet Bey, önce Nazmiye Abla’yı dinleyin. Bir dakika.”', to: 'i4n', set: 'nazmiye_soyle' },
        { t: 'Nazmiye Abla’nın elini sık: “Konuşacağım, söz.”', to: 'i4n', set: 'nazmiye_soz' },
        { t: 'Bir şey deme. Necdet Bey bekliyor.', to: 'i4n', set: 'nazmiye_sus' }] },

    i4n: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      [N, 'Necdet Bey Nazmiye Abla’yı dinliyor, sepete bakıyor. “Catering’i ben imzalamadım” diyor. “Satın alma imzaladı. Sepet kalıyor Nazmiye Abla. Siz de.”', 'nazmiye_soyle'],
      [N, 'Nazmiye Abla başını sallayıp merdivenlere yürüyor. Sepeti hâlâ arkasında saklıyor.', 'nazmiye_soz'],
      [N, 'Nazmiye Abla kenara çekiliyor. Kapı arkandan kapanırken sepetin hasır sesi geliyor.', 'nazmiye_sus'],
      [N, 'Necdet Bey bizzat kapıya kadar geliyor. Bu sefer yatakta değil, ayakta.']],
      next: 'i4a' },

    i4a: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      ['necdet', 'Çocuğum, gel. Müjgan Hanım, siz de.'],
      [N, 'Odada yatağın üstüne kâğıtlar yayılmış. Necdet Bey telefonunu gösteriyor: altı yıl önce takip etmeye başladığı bir sayfa. Hesap Kitap Mizah.'],
      ['necdet', 'İlk günden beri takip ediyorum. “Yatağa Uzanan Patron” eskizini yazıcıdan çıkarıp evdeki buzdolabına astım. Uyuyamadığım gecelerde onu okurdum.'],
      [N, 'Müjgan Hanım kıpırdamadan duruyor; ilk kez söyleyecek bir şey bulamıyor.'],
      ['necdet', 'Ben kimseyi kovmam. Kovsaydım bu şirkette gülen kimse kalmazdı.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Buzdolabına mı?', y: 1, ifade: 'kahkaha', cevap: 'Mıknatısla. Torunum yaptı mıknatısı.' }, { t: '(Müjgan Hanım’a bak)', y: 0 }, { t: 'Neden şimdi?', y: 0, cevap: 'Çünkü artık gerek kalmadı saklamaya.' }] }],
      next: 'i4b' },

    i4b: { set: 'ofis', on: ['necdet'], soru: 'Necdet Bey’in teklifine ne diyorsun?', lines: [
      ['necdet', 'Reklam cuma akşamından beri yayında. Sen, ağzın ekmekle dolu. Satışlar iki katına çıktı.', 'k2_reklam_evet'],
      ['necdet', 'Reklam cuma akşamından beri yayında. Ufuk pijamanla iyi iş çıkardı ama herkes “bu o değil” diyor. Satışlar yine de arttı.', 'k2_reklam_hayir'],
      ['necdet', 'Sana pazarlama müdürlüğü öneriyorum. Maaş iki katı. Ya da muhasebede kalırsın, Müjgan Hanım’ın yardımcısı olursun. Ya da…'],
      [N, 'Necdet Bey senin ellerine, parmaklarındaki una bakıyor.'],
      [N, 'Masada, kâğıtların arasında Altın Başak Catering’in sözleşmesi duruyor. Necdet Bey kâğıdı çevirip yüzüstü bırakıyor.', 'nazmiye_soz'],
      ['necdet', 'Ya da gidersin. Ellerin bunu söylüyor. Kızmam, gerçekten. Ben de bir zamanlar kamyonetin kasasında uyurdum.']],
      ipucu: 'Bu karar, yarın sabah alarmının kaçta çalacağını belirleyecek: yedi on ikide mi, dörtte mi?',
      choices: [
        { t: '“Muhasebede kalıyorum. Müjgan Hanım’ın yanında.”', to: 'i4c', set: 'k8_is_muhasebe', guven: { mujgan: +2 }, adim: 'e8_pazartesi.is',
          buyuk: 'Muhasebede kaldın. Müjgan Hanım’ın yanında, sabah sekiz buçukta.' },
        { t: '“Pazarlamayı kabul ediyorum.”', to: 'i4c', set: 'k8_is_pazarlama', guven: { mujgan: -1 }, adim: 'e8_pazartesi.is',
          buyuk: 'Uykum Yatak’ın pazarlama müdürü oldun. Yüzün artık şirketin.' },
        { t: '“İstifa ediyorum. Bir fırına lazımım.”', to: 'i4c', set: 'k8_is_birak', guven: { gamze: +1, hamdi: +1, anne: -1 }, adim: 'e8_pazartesi.is',
          buyuk: 'Uykum Yatak’tan istifa ettin. Artık alarm dörde kurulu.' }] },

    i4c: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      [N, 'Necdet Bey elini sıkıyor. Müjgan Hanım bir şey demeden masana, unlu ellerin için bir ıslak mendil bırakıyor.', 'k8_is_muhasebe'],
      [N, 'Necdet Bey elini sıkıyor. Kapının önünde Müjgan Hanım kupasıyla duruyor; “Tebrikler” diyor, sesi kuru.', 'k8_is_pazarlama'],
      [N, 'Necdet Bey kalkıp sana sarılıyor; patronun sana sarıldığı ilk ve son gün. Müjgan Hanım kapıda kupasını sana uzatıyor: “Bakiye. Hatıra.”', 'k8_is_birak'],
      [N, 'Yemekhanede Nazmiye Abla tabağına yine iki köfte fazladan koyuyor. Bu sefer şaka yapmıyor. “Duydum” diyor. “Hayırlısı olsun.”'],
      [N, 'Masaların ortasında hasır sepet yerinde duruyor, içi sıcak ekmek dolu. Nazmiye Abla sepetin yanından geçerken eliyle bir kez okşuyor.', 'nazmiye_soyle'],
      [N, 'Tezgâhta paketli ekmekler dizilmiş, üstlerinde sarı başak. Nazmiye Abla tabağına bir dilim koyarken yüzünü buruşturuyor.', '!nazmiye_soyle'],
      [N, 'Tepsini alırken telefonun titriyor. Gamze: “Fırına kırk çuval un geldi. Biz sipariş etmedik. Kamyoncu imza istiyor, sen bilirsin bu işleri.”']],
      next: 'i4d' },

    i4d: { set: 'kafe', on: ['gamze'], lines: [
      [N, 'Öğleden sonra fırına vardığında kapının önünde bir kamyonet duruyor, kasasında kırk çuval un. Çuvalların üstünde sarı bir başak. Şoför elindeki teslim tutanağını sallıyor: “Hediye diyorlar. İmzalayın da gideyim.”'],
      [N, 'Ucu çuvallardan birini kokluyor, sonra arka bacağını kaldırıyor. Şoför “Hey!” diye bağırıyor; Gamze gülmemek için dudağını ısırıyor.'],
      ['gamze', 'Kırk çuval bedava un. Bir ay hamur. Bilmiyorum.'],
      [N, 'Tutanağın arkasında, küçük puntoyla bir paragraf var.']],
      ipucu: 'Muhasebeci olarak öğrendiğin ilk şey: bedava olan bir şeyin faturası arkasında yazar.',
      choices: [
        { t: 'Tutanağın arkasını yüksek sesle oku.', to: 'i4e', set: 'un_oku' },
        { t: 'İmzala. Kırk çuval un, bir ay hamur.', to: 'i4e', set: 'un_imza' },
        { t: '“Geri götür abi. Ekmeğimizi kendi unumuzla yaparız.”', to: 'i4e', set: 'un_ret' }] },

    i4e: { set: 'kafe', on: ['gamze'], lines: [
      [N, '“İşbu teslimle Alıcı, Altın Başak tedarik ağına katılmayı ve ürünlerinde tedarikçinin adını kullanmayı kabul eder.” Gamze tutanağı şoförün elinden alıp ikiye yırtıyor.', 'un_oku'],
      [N, 'Tutanağı imzalıyorsun. Şoför çuvalları bodruma indirip gidiyor. Gamze arka sayfayı çevirip okuyor; yüzü değişiyor. “Tedarik ağına katılmayı kabul eder” diyor. “Ne imzaladık biz?”', 'un_imza'],
      [N, 'Şoför omuz silkip çuvalları geri yüklüyor. Gamze “Babam duysa sevinirdi” diyor. “Kendi unumuzla. Saniye öyle derdi.”', 'un_ret'],
      [N, 'Kamyonet köşeyi dönerken siyah bir araba gelip fırının önünde duruyor. Camı iniyor.']],
      next: 'i5' },

    i5: { set: 'kafe', on: ['tuna', 'gamze', 'hamdi'], lines: [
      [N, 'Arabadan Tuna ve Leyla Hanım inip fırına giriyorlar. Leyla Hanım tezgâha mavi bir dosya bırakıyor: “Ön Protokol.”'],
      [N, 'Tuna tezgâhın köşesindeki yırtık tutanağı görüyor. Parçalardan birini iki parmağıyla kaldırıp bakıyor, sonra yerine bırakıyor.', 'un_oku'],
      [N, 'Leyla Hanım bodrum merdivenine, aşağıya inen başaklı çuvallara bakıp memnun memnun başını sallıyor.', 'un_imza'],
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
        { t: '“Yanındayım. En önde.”', to: 'i5c', set: 'pazar_gamze', guven: { gamze: +1 } },
        { t: '“Yanındayım ama Doruk’la bir plan yapmam lazım.”', to: 'i5c', set: 'pazar_doruk', guven: { doruk: +1 } },
        { t: 'Defteri al. “Önce bu rakamları bir gece hesaplayayım.”', to: 'i5c', set: 'pazar_defter', guven: { hamdi: +1 } }] },

    i5c: { set: 'kafe', on: ['gamze', 'doruk'], lines: [
      [N, 'Gamze başını sallıyor. Kaşındaki unu sonunda fark edip siliyor. “En önde” diye tekrarlıyor, kendi kendine.', 'pazar_gamze'],
      [N, 'Gamze “Doruk” diye tekrarlıyor, bir şey diyecek gibi oluyor, sonra yalnızca omuz silkiyor. “Peki. Planınız iyi olsun.”', 'pazar_doruk'],
      [N, 'Gamze defteri sana bırakıyor. Akşama kadar tezgâhın köşesinde, kuyruk günlerinin kasasıyla kiranın farkını satır satır yazıyorsun.', 'pazar_defter'],
      [N, 'Beşe doğru kapı çalıyor. Gelen Doruk; elinde bir paket çay, Pamuk koltuğunun altında. “Babamın markası” diyor, paketi tezgâha bırakırken. “Usta için.”'],
      [N, 'Gamze çay paketine bakıyor, sonra Doruk’a. Doruk sana bakıyor. Fırında üç kişi ve bir köpek var; kimse ilk lafı söylemiyor.', 'k6_gece_gamze'],
      [N, 'Gamze çay paketini almadan tepsileri taşımaya devam ediyor. Doruk’un uzattığı eli bir süre havada kalıyor.', 'k6_gece_doruk'],
      [N, 'Tezgâhta altmış somun soğumayı bekliyor, akşam ekmeği için.']],
      ipucu: 'Bu fırında iki kişi var ve ikisi de sana bakıyor. Bir işi paylaştırmak bazen bir şeyi çözer.',
      choices: [
        { t: '“Doruk, tepsilerin öbür ucundan tut. Gamze tek başına taşıyor.”', to: 'i5d', set: 'doruk_tepsi' },
        { t: 'Doruk’u dışarı çıkar: “Gel, pazarı konuşalım.”', to: 'i5d', set: 'doruk_disari' }] },

    i5d: { set: 'kafe', on: ['gamze', 'doruk'], lines: [
      [N, 'Doruk tepsinin öbür ucundan tutuyor. Gamze bir an duraksıyor, sonra “Yavaş, yavaş, sıcak” diyor. Üçüncü tepside Doruk somunlardan birini düşürüyor; Gamze ilk kez ona gülüyor.', 'doruk_tepsi'],
      ['gamze', 'Sen bunu Pamuk’la mı tutuyorsun? İki el lazım. İki el.', 'doruk_tepsi'],
      [N, 'Kapının önünde Doruk sigarasını yakıp söndürüyor. “Gamze bana kızgın mı?” diye soruyor. “Kızgın değil” diyorsun. “Yorgun.” Doruk başını sallıyor, inanmıyor.', 'doruk_disari'],
      [N, 'Akşam ekmeği altıda çıkıyor. Doruk Pamuk’u alıp gidiyor; kapıda bir an duruyor, bir şey söyleyecek gibi oluyor, söylemiyor.']],
      next: 'i6a' },

    i6a: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Gece on bir. Gamze kasayı sayıp eve gitti. Sen son tepsiyi kaldırmak için bodruma iniyorsun.'],
      [N, 'Hamdi Usta un çuvallarının üstünde uyuyakalmış. Önlüğü üstünde, bir eli hâlâ hamur teknesinin kenarında, hastane bilekliği bileğinde. Nefesi derin ve yorgun.'],
      [N, 'Duvarın üst köşesinde, yerin hizasındaki küçük pencerede bir ışık kıpırdıyor. Bir telefon ekranı yanıp sönüyor. Sokaktan biri içeri bakıyor, ya da az önce baktı.']],
      ipucu: 'Bu pencereyi Gamze defterine çizmişti. Dışarıdan bakan biri ustayı görebilir.',
      choices: [
        { t: 'Bir un çuvalını pencerenin önüne dayayıp ışığı kes.', to: 'i6p', set: 'pencere_kapat' },
        { t: 'Merdivenden koş, sokağa çık, kim olduğuna bak.', to: 'i6p', set: 'pencere_bak' },
        { t: 'Bir kedidir. Ustanın yanında kal.', to: 'i6p', set: 'pencere_kal' }] },

    i6p: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Çuvalı pencereye dayıyorsun. Bodrum biraz daha kararıyor; geriye yalnızca fırının közü kalıyor.', 'pencere_kapat'],
      [N, 'Sokağa çıktığında kimse yok. Pencerenin önündeki kaldırımda bir sigara izmariti, filtresinde sarı bir başak. Köşede bir arabanın motoru çalışıyor, sonra uzaklaşıyor. Bodruma geri iniyorsun.', 'pencere_bak'],
      [N, 'Pencereden bir kedi geçiyor. Ya da geçtiğini düşünüyorsun. Ustanın nefesini dinleyerek merdivenin dibinde oturuyorsun.', 'pencere_kal'],
      [N, 'Telefonun titriyor. Yazan Tuna; sanki bodrumu görüyor.'],
      [N, 'Tuna: “Perdeyi niye kapattınız? Neyse.”', 'pencere_kapat'],
      [N, 'Tuna: “Tutanağı yırtmışsınız. Muhasebeci olduğunuzu unutmuşum.”', 'un_oku'],
      [N, 'Tuna’dan bir mesaj: “Bir fotoğraf. Yorgun usta, un çuvalları. Altın Başak’ın kampanyası: Ustalarımızı Dinlendiriyoruz. Gönderirsen binanın tahliyesini bir yıl durdururum. Söz.”'],
      [N, 'Ardından bir mesaj daha: “Sözleşmemizin dokuzuncu maddesi: Sanatçı, Ajans’ın talep ettiği içeriği üretir.”', 'k5_sozlesme_imza'],
      [N, 'Bir mesaj daha: “Bu arada kırk çuval için teşekkürler. Tutanağınız elimde. Hamdi Fırını artık resmen tedarikçimizin müşterisi.”', 'un_imza'],
      [N, 'Bir mesaj daha: “Unu geri göndermişsiniz. Gururlu insanlar. Bakalım kira da gururla mı ödenecek.”', 'un_ret']],
      next: 'i6' },

    i6: { set: 'mahzen', mood: 'gece', on: ['hamdi'], soru: 'Fotoğrafı çekecek misin?', lines: [
      [N, 'Ateşin son ışığı, kırk beş yıldır her sabah dörtte kalkan adamın yüzüne vuruyor.'],
      [N, 'Fotoğraf bir saniye sürer. Tahliye bir yıl durur. Hamdi Usta bunu belki hiç görmez; görürse ne olur, bilemezsin.'],
      [N, 'Merdivenin yanındaki çivide eski, kalın bir battaniye asılı; Gamze çocukken fırında bunun altında uyurmuş.']],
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
      [N, 'Telefonda tanımadığın bir numaradan mesaj: “Ben Emir’in öğretmeniyim. Defterdeki imzayı gördüm, unlu parmak izini de. Yarın sınıfa bir ekmek getirir misiniz? Ucunu ben yerim.”', 'kart_cocuk'],
      [N, 'Nazmiye Abla’dan bir fotoğraf: hasır sepet, içinde yarın sabahın ekmekleri için ayrılmış boş bir bez. Altında “Sepet kaldı” yazıyor.', 'nazmiye_soyle'],
      [N, 'Gamze’den kısa bir mesaj: “Doruk tepsiyi düşürdü. Söyleme ona, güldüğümü.”', 'doruk_tepsi'],
      [N, 'Telefonun bir kez daha titriyor. Tuna’nın hesabı bir video paylaşmış: un çuvallarının üstünde uyuyan bir usta. “Ustalarımızı dinlendiriyoruz. Altın Başak.” İzlenme sayısı sen bakarken iki milyonu geçiyor.', 'k8_uyuyan_gonder'],
      [N, 'Annen telefonuna bakıp sana dönüyor. Bir şey sormuyor. Bu, sorudan daha kötü.', 'k8_uyuyan_gonder'],
      [N, 'Annen kumandayı bırakıp sana bakıyor. “Pazar günü meydana ben de geleceğim” diyor. “Tebeşirimle.”', 'k8_uyuyan_ort']],
      gelecek: 'Pazar sabahı meydana şişme bir ördek kurulacak, sahne arkasında son bir teklif bekleyecek ve dev ekran yedi saniye boyunca senin olacak.' }
  }
};
