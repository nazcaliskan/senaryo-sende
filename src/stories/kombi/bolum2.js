import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 2: "Ev Sahibi Antalya’da"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev, apartman (Arda'nın dairesi, merdiven), sokak (apartmanın önü, Beyoğlu), kafe (Beyoğlu'nda bir bar).
// KARAKTERLER: nadir (sesli mesaj), ceren, yigit, arda, bulent, kaan, selin.
// Okunan önceki bayraklar: k1_tweet_at / k1_tweet_sil, k1_video_bul / k1_video_unut, ceren_kahve / ceren_izle / ceren_laf,
//   arda_yardim, selin_ilk_merak.
// Büyük kararlar: k2_nadir_kanun / k2_nadir_tatli / k2_nadir_tehdit (b0), k2_teklif_red / k2_teklif_dusun / k2_teklif_metin (b4, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: kaan_ceren / kaan_sus / kaan_brosur, konser_evet / konser_hayir / konser_ceren.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'k2_ev', ad: 'Kombi kimin?', alt: 'Ev sahibi “kombi kiracıya aittir” diyor. Değildir. Bir de takım elbiseli biri ustalara laf atıyor.',
      adimlar: [{ id: 'nadir', ad: 'Nadir Bey’e kanunu hatırlat' }, { id: 'bulent', ad: 'Bülent Abi’ye kimin haklı olduğunu göster' }, { id: 'arda', ad: 'Arda’nın davetine cevap ver' }],
      gerek: 2,
      odul: { guven: { hesap: +1 }, not: 'Takipçilerin sana daha çok güveniyor · sezon ipucu: Kaan Bey her binaya aynı broşürü bırakıyor.' } }],
  onceki: [
    ['İstanbul’un en soğuk gecesinde kombin öldü.'],
    ['Gece üçte Ötzi tweet’ini attın. Dört yüz bin kişi seninle birlikte üşüdü.', 'k1_tweet_at'],
    ['Gece üçte yazdığın tweet’i sildin. Hesap sessiz kaldı.', 'k1_tweet_sil'],
    ['Üst kattaki Arda’nın peteği tavanını ıslattı. Vanayı birlikte kapattınız.', 'arda_yardim'],
    ['Kapına gelen usta Ceren’di. Minibüsünde “Usta Kemal Isı” yazıyordu.'],
    ['Sekiz ay önce paylaştığın videoyu buldun. O usta Ceren’di.', 'k1_video_bul'],
    ['Minibüse bakıp perdeyi çektin. Belki aynı usta değildir dedin.', 'k1_video_unut']],
  nodes: {
    g2soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Antalya’da bir balkonda, portakal ağacının dibindeki hasır koltukta yetmiş yaşında bir adam oturuyor. Telefonu ağzına yaklaştırıp bir sesli mesaj kaydediyor.'],
      [N, 'Mesajın ilk otuz saniyesi bir atasözü: “Kiracı kombiyi sever, ev sahibi kirayı.” Hiçbir atanın böyle bir söz söylemediğinden emin olabilirsin.'],
      [N, 'Son on saniyede tek bir cümle var: “Kombi kiracıya aittir.” Adam gönder tuşuna basıyor ve ağaçtan bir yaprak düşüyor.']],
      next: 'b0' },

    b0: { set: 'ev', bolum: 'Bölüm 2 · Ev Sahibi Antalya’da', on: ['nadir'], soru: 'Nadir Bey’e ne yazacaksın?', lines: [
      [N, 'Sabah dokuz. Kombi gece boyunca bir kez bile durmadı; ev ilk kez ılık. Dün gece ev sahibine fotoğrafları ve faturayı yollayıp kombinin değişmesi gerektiğini yazmıştın. Cevap dört sesli mesaj olarak gelmiş, toplam on bir dakika.'],
      ['nadir', 'Evladım günaydın, Antalya’dan selamlar. Burada hava on sekiz derece, bu sabah denize girdim. Ocakta!'],
      ['nadir', 'Kombi meselesine gelince, atalarımız ne demiş? Kimin evinde oturursan onun kombisine bakarsın. Kombi evin içinde, sen de evin içindesin. Yani kombi kiracıya aittir.'],
      ['nadir', 'Bir de merdiven altı usta çağırmışsın. O faturayı ödemem. Tavandaki lekeyi de Bülent söyledi, depozitodan keserim. Hayırlı işler, annene selam.'],
      [N, 'Kombi kiracıya ait değil. Kiralanan evdeki ayıplardan ev sahibi sorumlu, kanun açık. Bunu biliyorsun, çünkü @KiraciGunlugu’nda üç kere paylaştın.'],
      [N, 'Parmakların ekranın üstünde bekliyor. Ne yazacağın Nadir Bey’in seni nasıl hatırlayacağını belirleyecek.']],
      ipucu: 'Ev sahibine nasıl yazdığını o da unutmayacak. Bir gün Antalya’dan kapına gelebilir.',
      choices: [
        { t: 'Kanunu madde madde yaz. Kibar ama net ol.', to: 'b0b', set: 'k2_nadir_kanun', guven: { hesap: +1 }, adim: 'k2_ev.nadir',
          buyuk: 'Nadir Bey’e kanunu yazdın. Madde madde.' },
        { t: '“Nadir Bey, denize girmenize çok sevindim. Kombiye de bir el atsanız...”', to: 'b0b', set: 'k2_nadir_tatli', guven: { arda: +1 },
          buyuk: 'Nadir Bey’i tatlı dille idare ettin.' },
        { t: '“Bu yazışmayı dört yüz bin kişiyle paylaşsam ne derler sizce?”', to: 'b0b', set: 'k2_nadir_tehdit', guven: { hesap: -1 },
          buyuk: 'Nadir Bey’e dört yüz bin kişiden bahsettin. Bunu merak edecek.' }] },

    b0b: { set: 'ev', on: ['nadir'], lines: [
      ['nadir', 'Madde mi? Avukat oğlumun kızına sordum, haklısın dedi. Peki. Elektrodu öderim, eşanjörü öderim, yeni kombiyi ödemem. Tavan yine senin.', 'k2_nadir_kanun'],
      ['nadir', 'Ah evladım, ne tatlı konuşuyorsun, annen iyi yetiştirmiş. Elektrodu ben öderim. Yeni kombi mi? Yaz gelsin, gerek kalmaz.', 'k2_nadir_tatli'],
      ['nadir', 'Dört yüz bin mi? Ne dört yüz bini? Sen gazeteci misin? Ben kimseden korkmam. Kira artışını da ona göre yaparım.', 'k2_nadir_tehdit'],
      [N, 'Nadir Bey seni engellemiyor ama son mesajında bir şüphe var. Dört yüz bin ne demek, bunu soracak.', 'k2_nadir_tehdit'],
      [N, 'Öğleden sonra ikide kapı iki kez, kısa kısa çalıyor. Kapı deliğinde Ceren var; elinde küçük bir karton kutu, arkasında telefonuyla Yiğit.'],
      [N, 'Kapıyı açarken dün gece bulduğun video gözünün önüne geliyor. O mutfak, o ses, iki bin beğenili yorum.', 'k1_video_bul'],
      [N, 'Kapıyı açarken dün minibüsün kapısında gördüğün kırmızı harfler aklına geliyor. Belki aynı usta değildir, diye tekrarlıyorsun içinden.', 'k1_video_unut']],
      next: 'b1' },

    b1: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren selam vermeden banyoya giriyor ve kombinin kapağını açıyor.', 'ceren_laf'],
      [N, 'Ceren banyonun kapısında bir an duruyor. “Kahven iyiydi dün” diyor, sonra kombinin kapağını açıyor.', 'ceren_kahve'],
      [N, 'Ceren banyonun kapısında bir an duruyor. “Dün babamı sordunuz” diyor. “Kimse sormaz.” Sonra kombinin kapağını açıyor.', 'ceren_izle'],
      [N, 'Yiğit alet çantasını yere bırakıp koridorda sana dönüyor; beresinin ucu kulaklarına inmiş, burnu yine soğuktan kızarmış. Ustası çalışırken susmayan çıraklardan olduğu belli.'],
      ['yigit', 'KiraciGunlugu’nu biliyor musunuz? Ev sahipleriyle dalga geçen hesap. Dün gece Ötzi’yi yazdı, gece üçte! Adamın da kombisi bozulmuş olabilir.', 'k1_tweet_at'],
      ['yigit', 'KiraciGunlugu’nu biliyor musunuz? Ev sahipleriyle dalga geçen hesap. Dört yüz bin takipçisi var, kimin olduğunu kimse bilmiyor.', 'k1_tweet_sil']],
      next: 'b1t' },

    b1t: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, '“Biliyorum” diyorsun. Fazla hızlı söylüyorsun ama Yiğit fark etmiyor.'],
      ['yigit', 'Ben onunla tanışmak istiyorum. Bir kahve ısmarlayıp bir şey soracağım.'],
      [N, '“Ne soracaksın?” diye soruyorsun. Yiğit telefonunu cebine koyuyor, gülüşü yavaş yavaş kayboluyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Belki o istemez.', y: -1, cevap: 'İster. Ben iyi çırağım.' }, { t: '(yutkun)', y: 0 }, { t: 'Neymiş o soru?', y: 1, cevap: 'Söyleyeceğim. Bir saniye.' }] }],
      next: 'b1a' },

    b1a: { set: 'ev', on: ['yigit'], lines: [
      ['yigit', 'Sekiz ay önce ustamın bir videosunu paylaştı. Ustam o gün parça bulamamıştı, telefonda bağırıyordu. Müşteri çekip internete atmış, o hesap da dalga geçerek paylaşmış.'],
      ['yigit', 'Ustamın babası o hafta ölmüştü. Kimse bilmiyordu, sadece videoyu biliyorlardı. Müşterilerimiz yarıya düştü.'],
      [N, 'Dün gece okuduğun yorum aklına geliyor: “Artık kimse çağırmıyor, iyi oldu.” Bu cümleyi senin hesabının altında iki bin kişi beğenmişti.', 'k1_video_bul'],
      [N, 'Midene bir şey oturuyor. Minibüs, kırmızı harfler, bulanık bir video. Demek aynı ustaymış.', 'k1_video_unut'],
      [N, 'Banyodan Ceren’in sesi geliyor: “Yiğit, on üçlük!” Yiğit koşmadan önce sana fısıldıyor: “Ustama söylemeyin anlattığımı. O hesabın adını duyunca hâlâ kızarır.”'],
      [N, 'İki metre ötede, senin bir paylaşımın yüzünden iki ay dükkânından çıkmamış bir kadın senin kombini tamir ediyor. Yiğit banyonun kapısından bir an başını uzatıp seninle göz göze geliyor.']],
      ipucu: 'Yiğit sana bir sır verdi. Ne kadarını geri vereceğine sen karar ver.',
      choices: [
        { t: '“O hesap videoyu sildi mi peki?” Bilerek sor.', to: 'b1b', set: 'video_sor', guven: { yigit: +1 } },
        { t: '“Kombi ne zaman biter sence?” Konuyu değiştir.', to: 'b1b', set: 'video_degistir' },
        { t: '“O hesabı ben de takip ediyorum aslında.” Yarım bir gerçek söyle.', to: 'b1b', set: 'video_takip', guven: { yigit: +1, hesap: +1 } }] },

    b1b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      ['yigit', 'Silmedi. Hâlâ orada. Bir gün o hesaba yazıp silmesini isteyeceğim ama cesaretim yok.', 'video_sor'],
      [N, 'Yiğit omuz silkiyor. “Ustam on beş dakika der, kırk beş dakika sürer.” Banyoya dönerken aralık kapıdan Ceren’in alçak sesi geliyor: “Yine o videoyu mu anlattın?”', 'video_degistir'],
      [N, 'Yiğit’in gözleri parlıyor. “Siz de mi? Çok komik değil mi?” diyor, sonra sesini alçaltıyor. “Ama o video hariç. O komik değildi.”', 'video_takip'],
      [N, 'Ceren banyodan çıkıyor; elleri siyah, yanağında bir yağ izi var. “Yeni elektrodu taktım, eşanjörü de temizledim” diyor. “Bir ay dayanır, sonra yeni kombi lazım.”'],
      [N, 'Fatura dört yüz lira. Ödüyorsun, Ceren yine iki kez sayıyor. Sonra kapıda durup tavana bakıyor.'],
      ['ceren', 'Üst kattaki petekçiye de bakacağım şimdi. Gelin isterseniz, tavanınızın sahibini tanırsınız.'],
      [N, '“Tanışıyoruz” diyorsun. Ceren kaşını kaldırıyor ama bir şey sormuyor ve merdivene yürüyor.']],
      next: 'b2' },

    b2: { set: 'apartman', on: ['arda', 'ceren'], lines: [
      [N, 'Arda kapıyı açtığında ütülü bir gömlek giymiş, çorapları da bu sefer aynı renk. Ceren’i görünce gözlerini kırpıştırıyor, sonra sana gülümsüyor.'],
      ['arda', 'Usta Hanım, hoş geldiniz! Petek sizi bekliyor, ben de onu bekliyorum. Bütün gece birbirimize baktık.'],
      [N, 'Ceren kırık vanaya, sonra Arda’ya bakıyor. “Videodan mı öğrendiniz?” diye soruyor. Arda kızarıyor: “Dört dakikalık bir videoydu, kendine çok güvenen bir adam anlatıyordu.”'],
      ['ceren', 'Kendine güvenen adamlar en çok petek kırar.'],
      [N, 'Ceren vanayı on dakikada değiştiriyor. Arda piyanonun başına geçip alçak sesle bir şey çalmaya başlıyor; Ceren başını kaldırmadan “Bu ne?” diye soruyor. “Petek değiştirme müziği” diyor Arda. Ceren gülmüyor ama elleri müziğe uyuyor.'],
      [N, 'Sonra Arda masadan iki bilet alıyor. Cuma akşamı küçük bir salonda oda müziği gecesi var ve programda ilk kez onun solosu yazıyor.'],
      ['arda', 'Kimse gelmez diye korkuyorum. Siz gelir misiniz? İkiniz de, ya da biriniz. Gelmezseniz de anlarım.'],
      [N, 'Ceren siyah ellerine, sonra bilete bakıyor. Bir şey diyecek gibi oluyor, demiyor ve sana bakıyor.']],
      ipucu: 'Arda ilk solosuna kimi davet ettiğini hatırlayacak. Kimin geldiğini de.',
      choices: [
        { t: '“Gelirim Arda. Ön sıra.”', to: 'b2b', set: 'konser_evet', guven: { arda: +2 } },
        { t: '“Ceren de gelirse gelirim. Ceren?”', to: 'b2b', set: 'konser_ceren', guven: { ceren: +1, arda: +1 } },
        { t: '“Cuma çok yoğunum, kusura bakma.”', to: 'b2b', set: 'konser_hayir', guven: { arda: -1 } }] },

    b2b: { set: 'apartman', on: ['arda', 'ceren'], lines: [
      [N, 'Arda’nın yüzü aydınlanıyor. “Ön sıra” diye tekrarlıyor. “Seni görürsem yanlış çalmam. Ya da daha çok yanlış çalarım.” Ceren bileti katlayıp tulumunun cebine koyuyor.', 'konser_evet'],
      [N, 'Ceren uzun uzun sana bakıyor, sonra Arda’ya dönüyor. “Tulumla gelirim, başka kıyafetim yok” diyor. Arda gülüyor, sonra üçünüz birden gülüyorsunuz. Ceren’in gülüşü beklemediğin kadar yüksek.', 'konser_ceren'],
      [N, 'Arda başını sallıyor, “Tabii, tabii” diyor. Bileti bir süre elinde tutup masaya bırakıyor. Ceren bileti alıyor ve kendine şaşırarak “Ben gelirim” diyor.', 'konser_hayir'],
      [N, 'Merdivenden inerken apartman kapısından Bülent Abi’nin sesi geliyor, yüksek ve heyecanlı: “Buyurun buyurun! Yetkili servis! Ben çağırdım!”'],
      [N, 'Kapıda kırklarında bir adam duruyor: lacivert takım, turuncu kravat, bembeyaz dişler. Yakasındaki rozette “IsıPlus · Yetkili Servis” yazıyor, arkasında turuncu tulumlu iki teknisyen var.'],
      ['kaan', 'Merhaba! Ben Kaan, IsıPlus Beyoğlu bölge satış müdürü. Bülent Bey’in davetiyle ücretsiz kombi kontrolüne geldik.']],
      next: 'g2arda' },

    g2arda: { set: 'apartman', on: ['arda'], lines: [
      [N, 'Kaan Bey kapıda Bülent Abi’yle konuşurken telefonun titriyor. Arda bir kat yukarıdan yazıyor; yüz yüze söyleyemediklerini yazmayı seçen biri.']],
      ipucu: 'Arda her cevabını kâğıda not ediyor. Gerçekten.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda konser davetini yazıyla netleştiriyor.', akis: [
        ['arda', 'cuma sekizde. küçük bir salon, kırk kişilik'],
        ['arda', 'ön sıra senin. yani istersen. arka sıradan daha iyi duyulur aslında', 'konser_evet'],
        ['arda', 'gelmeyeceğini biliyorum. ama programa adını yazdım yine de', 'konser_hayir'],
        ['arda', 'ceren gelecek mi sence? tulumla gelirse ben de frakla gelmem', 'konser_ceren'],
        { secenek: [
          { t: 'Ön sıra. Kesin.', y: 1, cevap: [['arda', 'tamam. not aldım. kâğıda, kalemle']] },
          { t: 'Belki gelirim, söz veremem.', y: 0, cevap: [['arda', 'belki de güzel bir kelime']] },
          { t: 'Ceren de gelsin, üç kişi oluruz.', y: 0, cevap: [['arda', 'sandalye getiririm']] }] },
        ['arda', 'bir de tavanın. boyacı bir tanıdığım var, ben öderim'],
        ['arda', 'yani borcumu ödemek için. sadece onun için'],
        { secenek: [
          { t: 'Tavan beklesin, önce konser.', y: 1, cevap: [['arda', 'tamam. önce konser. sonra tavan. sonra belki çay']] },
          { t: 'Boyacıyı da konsere getir.', y: 1, cevap: [['arda', 'getiririm. o da ön sıraya']] },
          { t: 'Sadece onun için mi?', y: -1, cevap: [['arda', 'yazıyor...'], ['arda', 'evet. galiba']] }] }],
        sonucMetni: { iyi: 'Arda bir nota emojisi yolluyor. Yukarıdan çello sesi geliyor ve parça bu sefer biraz daha uzun sürüyor.', orta: 'Arda “tamam” yazıyor ve çevrimdışı oluyor.', kotu: 'Arda yazmayı bırakıyor. Yukarıdan bir şey düşüyor, büyük ihtimalle nota sehpası.' } },
      choices: [
        { t: 'Arda’nın davetine gönülden cevap verdin.', to: 'b3', sonuc: 'iyi', guven: { arda: +1 }, adim: 'k2_ev.arda' },
        { t: 'Arda’yla yazıştın.', to: 'b3', set: 'g2_arda_yazisti' }] },

    b3: { set: 'sokak', on: ['kaan', 'ceren', 'bulent'], lines: [
      [N, 'Kaan Bey tabletini açıp sana bir broşür gösteriyor: “Kış kampanyası. Eski kombinizi getirin, yenisinde yüzde yirmi indirim.” Seksen beş bin yerine altmış sekiz.'],
      [N, 'Sonra gözü sokağın aşağısına, iki arabanın arasına sıkışmış beyaz minibüse takılıyor. Gülümsemesi değişiyor.'],
      ['kaan', 'Usta Kemal Isı mı? Hâlâ çalışıyor demek. Kemal Usta’yı tanırdım, rahmetli. Kızı ise... neyse. Merdiven altı işçilik garantiyi bozar, bilirsiniz.'],
      [N, 'Ceren alet çantasıyla merdivenin başında duruyor. Kaan Bey’i duyuyor ve her basamakta biraz daha yavaş iniyor.'],
      ['ceren', 'Kaan Bey, babam on yıl önce de sizden aynı cümleyi duymuştu. O zaman dükkânı gerçekten merdiven altındaydı. Şimdi dört metrekarelik bir dükkânım var, merdivenin üstünde.'],
      ['kaan', 'Ceren Hanım! Rahmetli babanız da bizimle çok tartışırdı. Gelenek bozulmasın.'],
      [N, 'Bülent Abi ikisinin arasında şaşkın kalıyor: “Siz tanışıyor musunuz?” Kimse cevap vermiyor. Kaan Bey sana dönüp gülümsüyor: “Siz hangisini tercih edersiniz? Yetkili mi, yoksa...”']],
      ipucu: 'Ceren bir kelime bekliyor. Kaan Bey de.',
      choices: [
        { t: '“Benim kombimi dün Ceren Usta tamir etti. Teşekkürler Kaan Bey.”', to: 'b3b', set: 'kaan_ceren', guven: { ceren: +2, yigit: +1 } },
        { t: 'Bir şey söyleme. İki ustanın kavgasına girme.', to: 'b3b', set: 'kaan_sus' },
        { t: '“Broşürünüzü alabilir miyim? Kampanyalar ilgimi çekiyor.”', to: 'b3b', set: 'kaan_brosur', guven: { selin: +1, ceren: -1 } }] },

    b3b: { set: 'sokak', on: ['kaan', 'ceren', 'yigit'], lines: [
      [N, 'Kaan Bey’in gülümsemesi bir milim düşüp geri geliyor. “Her müşteri tercihinde özgür” diyor. Ceren’in alet çantasını tutan eli gevşiyor.', 'kaan_ceren'],
      [N, 'Yiğit minibüsün yanından fısıldıyor ama herkes duyuyor: “Ustam, sizi savundu!” Ceren minibüse yürürken kulakları kızarmış.', 'kaan_ceren'],
      [N, 'Sesini çıkarmıyorsun. Kaan Bey bunu bir zafer sayıp Bülent Abi’yle içeri giriyor. Ceren kapıda bir an sana bakıyor; bir şey bekliyor ama gelmiyor. Minibüse biniyor.', 'kaan_sus'],
      [N, 'Kaan Bey broşürle birlikte turuncu bir kartvizit uzatıyor. Ceren bir saniye sana bakıyor, sonra minibüsün kapısını sertçe çarpıyor. Yiğit arkasından koşuyor.', 'kaan_brosur'],
      [N, 'Bir saat sonra apartman grubuna Bülent Abi yazıyor: “IsıPlus bütün kombilere baktı. Hepsi değişmeli dediler. Ben de kendiminkini değiştiriyorum, anakartı yanmış.”'],
      [N, 'Bülent Abi’nin kombisi dün seninki gibi E04 veriyordu. Ceren seninkini zımparayla düzeltti, IsıPlus Bülent Abi’ninkine “anakart yanmış” dedi.'],
      [N, 'Yarım saat sonra senin kapın çalıyor. Turuncu tulumlu teknisyenlerden biri, elinde tableti, kapı eşiğinde gülümsüyor: “Ücretsiz kontrol. Beş dakika sürer.”']],
      next: 'b3d' },

    b3d: { set: 'ev', on: [], lines: [
      [N, 'Teknisyen yirmili yaşlarında, tulumu yepyeni, ayakkabıları hiç kombi görmemiş kadar temiz. Tabletinde şimdiden bir form açık; formun en üstünde “Değişim önerilir” kutusu işaretlenmiş.'],
      [N, 'Daha kombine bakmadan neyi önereceğini yazmış. Arkasındaki merdivende ikinci teknisyen Arda’nın zilini çalıyor; Arda kapıyı açmıyor ama çello da susuyor.'],
      [N, 'Teknisyen kibar ama aceleci; konuşurken gözü hep tabletteki saatte. “Kampanya bu hafta bitiyor” diyor. “Sonra fiyatlar değişir.”']],
      ipucu: 'Bu kâğıt bir gün bir masanın üstünde durabilir.',
      choices: [
        { t: 'İçeri al, ne yazacağını gör. Formun bir fotoğrafını çek.', to: 'b3e', set: 'form_foto', guven: { hesap: +1 } },
        { t: '“Kombim dün tamir edildi, teşekkürler.” Kapıyı kapat.', to: 'b3e', set: 'form_red', guven: { ceren: +1 } }] },

    b3e: { set: 'ev', on: [], lines: [
      [N, 'Teknisyen kombinin kapağını açıp bir dakika bakıyor, kapatıyor. “Anakart riskli” diyor. Formu imzalatmak için tableti uzatınca imzalamıyorsun ama ekranın fotoğrafını çekiyorsun: “Değişim önerilir. Tahmini bedel: 68.000 TL.”', 'form_foto'],
      [N, 'Kapıyı kapatıyorsun. Teknisyen bir süre sahanlıkta bekleyip kapının altından bir broşür itiyor. Broşürün arkasına kurşun kalemle “Anakart riskli” yazılmış.', 'form_red'],
      [N, 'Kombi aynı mavi alevle, sessizce çalışmaya devam ediyor. Bir dakikalık bakışla altmış sekiz bin liralık bir hüküm verilmiş.'],
      [N, 'Akşamüstü apartmanın önünde Bülent Abi’yle karşılaşıyorsun. Elinde turuncu bir sözleşme var, yirmi iki bin liralık; Paşa ayağının dibinde sözleşmenin ucunu koklamaya çalışıyor.']],
      next: 'g2kanit' },

    g2kanit: { set: 'sokak', on: ['bulent'], lines: [
      ['bulent', 'Şimdi ben kime inanayım? Takım elbiseli diyor ki bağımsız ustalar merdiven altı. O kız diyor ki kombi değişmez. Bana bir şey göster.']],
      ipucu: 'Bülent Abi rakama inanır. Hele kendi cebinden çıkacaksa.',
      oyun: { tur: 'kanit', kim: 'bulent', soru: 'Bülent Abi’ye kimin haklı olduğunu göster.', esyalar: [
        { id: 'fatura', ad: 'Ceren’in el yazısı fişi', t: 'Yeni elektrot, eşanjör temizliği ve işçilik, toplam dört yüz lira. Altında “Bir ay garantili, bozulursa ben gelirim” yazıyor.', sonuc: 'dogru', tepki: 'Bülent Abi fişi okuyor. “Dört yüz mü?” diyor. “Takım elbiseli yirmi iki bin dedi.” Gözlüğünü çıkarıyor.' },
        { id: 'brosur', ad: 'IsıPlus broşürü', t: '“Kombiniz on yaşını geçtiyse değiştirin. Yetkili servis, güvenli gelecek.”', sonuc: 'yanlis', tepki: 'Bülent Abi broşürü katlıyor. “Benim kombi on dört yaşında, ben elli beş” diyor. “Beni de mi değiştirecekler?”' },
        { id: 'selfie', ad: 'Kombiyle selfie', t: 'Dün gece, bereli hâlin, arkanda ölü kombi.', sonuc: 'komik', tepki: 'Bülent Abi fotoğrafa bakıyor. “Bere yakışmış” diyor. “Kombiye değil, sana.”' }] },
      choices: [
        { t: 'Bülent Abi’ye kimin haklı olduğunu gösterdin.', to: 'b3c', sonuc: 'dogru', set: 'g2_bulent_ikna', guven: { ceren: +1 }, adim: 'k2_ev.bulent' },
        { t: 'Bülent Abi kararını vermedi.', to: 'b3c', set: 'g2_bulent_kararsiz' }] },

    b3c: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Bülent Abi sözleşmeyi cebine koyuyor. “İmzalamadım daha” diyor. “Bir gece düşüneyim.” Yukarı çıkarken merdivende bir kez dönüp sana bakıyor.', 'g2_bulent_ikna'],
      [N, 'Bülent Abi sözleşmeyi katlayıp “Yetkili yetkilidir” diyor ve yukarı çıkıyor.', '!g2_bulent_ikna'],
      [N, 'Akşam Cihangir’den Beyoğlu’na yürüyorsun. Kaldırımlar buz tutmuş, herkes duvara yakın yürüyor. Köşedeki kombi bayisinin vitrininde turuncu bir afiş var: “Bağımsız Ustaya Güvenme. Yetkili Servis, Gönül Rahatlığı.”'],
      [N, 'Afişin önünde bir kedi uyuyor, sırtını afişe dönmüş. Fotoğrafını çekip hesaba atsan bin beğeni alır; atmıyorsun.'],
      [N, 'Biraz aşağıda, bir fırının kapısında Usta Kemal Isı’nın minibüsü park etmiş. Camdan içeri bakınca Ceren’i görüyorsun: fırının kombisinin önünde diz çökmüş, Yiğit yanında feneri tutuyor.'],
      [N, 'Fırıncı tezgâhtan bir tepsi poğaça uzatıyor. Ceren eldivenini çıkarmadan bir tane alıyor, yarısını kapının önündeki köpeğe veriyor. Seni görmüyor; sen de camın önünde fazla kalmadan yürüyorsun.'],
      [N, 'İstiklal’de bir sokak çalgıcısı keman çalıyor ve parçayı tam ortasında kesip baştan başlıyor. Bir an durup dinliyorsun, sonra Selin’in seni beklediği bara yürüyorsun.']],
      next: 'b4' },

    b4: { set: 'kafe', mood: 'gece', on: ['selin'], sure: 12, soru: 'Selin’e ne diyeceksin?', lines: [
      [N, 'Selin köşedeki masada, kırmızı rujuyla oturuyor; önünde dokunmadığı bir kadeh şarap, telefonu masada, ekranı yukarıda. Selin telefonunu asla ters koymaz.'],
      ['selin', 'IsıPlus bugün yine aradı. Teklifi iki yüz elliye çıkardılar. Tek bir tweet için!', '!selin_ilk_merak'],
      ['selin', 'Dün yüz yüze konuşalım dedin ya, bugün bir daha aradılar. İki yüz elli! Tek bir tweet için!', 'selin_ilk_merak'],
      [N, 'Telefonu sana çeviriyor. Ekranda @KiraciGunlugu’nun profil fotoğrafı ve senin tarzında ama senin yazmadığın bir cümle var: “Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder. #reklam”'],
      ['selin', 'Reklam etiketi var, yasal. Herkes yapıyor. İki yıldır bu hesap bedavaya çalışıyor, bunun bir karşılığı olmalı.'],
      [N, 'Merdiven altı. Bugün Kaan Bey’in Ceren’e söylediği kelime, on yıl önce Ceren’in babasına söylenen kelime. Şimdi senin hesabından, iki yüz elli bin liraya.'],
      [N, 'Selin bekliyor. Seni sevdiğini biliyorsun; şifreyi ona verdiğin gece ağlamış, “bir gün bunu büyüteceğim” demişti. Şimdi büyütüyor.']],
      ipucu: 'Selin şifreyi biliyor. Ona ne dediğini, sen yokken de hatırlayacak.',
      choices: [
        { t: '“Hayır Selin. Bu tweet atılmayacak. Ne iki yüz elliye, ne beş yüze.”', to: 'b4b', set: 'k2_teklif_red', guven: { selin: -1, hesap: +1, ceren: +1 },
          buyuk: 'IsıPlus’a hayır dedin. Selin bunu unutmayacak.' },
        { t: '“Metni değiştirelim. ‘Merdiven altı’ çıksın, sadece ‘bakım yaptırın’ desin.”', to: 'b4b', set: 'k2_teklif_metin', guven: { selin: +1 },
          buyuk: 'Metni yumuşatmaya çalıştın. Pazarlık başladı.' },
        { t: '“Bir hafta düşüneyim.”', to: 'b4b', set: 'k2_teklif_dusun', varsayilan: true,
          buyuk: 'Bir hafta istedin. Selin takvimine not aldı.' }] },

    b4b: { set: 'kafe', mood: 'gece', on: ['selin'], lines: [
      [N, 'Selin bir an donuyor, sonra telefonu kendine çevirip ekranı kapatıyor. “Peki” diyor, sesi kırık. “İki yıldır o yorumlara gece gündüz ben cevap verdim. Sen yoğurt yazarken.”', 'k2_teklif_red'],
      ['selin', 'Şifre hâlâ bende. Bunu da unutma.', 'k2_teklif_red'],
      [N, 'Selin markaya bir mesaj yazıyor, bir dakika sonra cevap geliyor. Yüzü kararıyor: “‘Merdiven altı’ kampanyanın ana fikriymiş. Çıkarırsak teklif yüz bine düşüyor.” Omuz silkiyor. “Yine de iyi para.”', 'k2_teklif_metin'],
      [N, 'Selin gülümseyip telefonuna bir şey yazıyor. Sana göstermiyor ama ekranı görüyorsun: “Salı. KiraciGunlugu x IsıPlus. Yayın.”', 'k2_teklif_dusun'],
      [N, 'Garson iki kadeh daha bırakıp gidiyor. Selin kadehini çevirirken gözünü senden ayırmıyor.']],
      next: 'b4c' },

    b4c: { set: 'kafe', mood: 'gece', on: ['selin'], lines: [
      ['selin', 'Sen bu akşam başka yerdesin. O usta mı? Kombini yapan kız?'],
      [N, '“Bugün bir yetkili servisçi ona merdiven altı dedi” diyorsun. “Ben de oradaydım.”'],
      ['selin', 'Ve sen bunu kendi hesabından, kendi cümlenle söylemeyeceksin, çünkü kızı tanıdın. Anladım.'],
      ['selin', 'Bak, ben de o kızı tanımıyorum. Ama müdürümü tanıyorum. Bu ay hedef tutmazsa ilk ben giderim.'],
      [N, 'Bunu ilk kez söylüyor; iki yıldır tek kelime etmemişti. Gülümsemeye çalışıyor ama ruju bardağın kenarında kalmış, dudakları solgun.'],
      ['selin', 'Neyse. Benim derdim benim. Hadi, seni taksiye bindireyim.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Neden söylemedin?', y: 1, cevap: 'Söyleseydim ne değişecekti?' }, { t: '(elini tut)', y: 1, guven: { selin: +1 }, cevap: 'Tamam, tamam. Duygusallaşma.' }, { t: 'O senin işin Selin.', y: -1, cevap: 'Biliyorum. Hatırlattığın için sağ ol.' }] }],
      next: 'b4d' },

    b4d: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Eve döndüğünde gece yarısını geçmiş. Merdivenden çıkarken dördüncü kattan prova sesi geliyor; Arda parçayı o notaya kadar çalıyor, bir saniye bekliyor, sonra baştan başlıyor.'],
      [N, 'Kombi çalışıyor ve ev hâlâ sıcak. Ceren’in tamir ettiği kombi; bir ay dayanır demişti.']],
      next: 'b5' },

    b5: { set: 'ev', mood: 'gece', son: true, on: [], lines: [
      [N, 'Gece birde @KiraciGunlugu’nun mesaj kutusuna bir bildirim düşüyor. Önizlemede tek bir kelime görüyorsun: “Ustam.”'],
      [N, 'Gönderenin profil fotoğrafı bir boru anahtarı, kullanıcı adı @yigit_cirak_19. Yiğit, hesabın en büyük hayranı, yazıyor: “Merhaba. Sizi iki yıldır takip ediyorum. Bir ricam var.”'],
      [N, 'Bir mesaj daha: “Sekiz ay önce bir kadın ustanın videosunu paylaştınız. O benim ustam. Babası o hafta ölmüştü, telefon defteri cenazede kaybolmuştu, parçacıyı bulamadı. Videoda görünmüyor ama ağlıyordu.”'],
      [N, 'Son mesaj: “Bugün bir müşterimiz ustamı bir yetkili servisçiye karşı savundu. Ustam akşam minibüste ‘bazen insanlar iyi’ dedi. Lütfen o videoyu silin.”', 'kaan_ceren'],
      [N, 'Son mesaj: “Bugün bir yetkili servisçi ustama yine ‘merdiven altı’ dedi. Kimse bir şey demedi. Ustam akşam minibüste hiç konuşmadı. Lütfen o videoyu silin.”', '!kaan_ceren'],
      [N, 'İmleç yazma kutusunda yanıp sönüyor. Yiğit kime yazdığını bilmiyor; bugün ustasını savunan ya da savunmayan o müşteriye yazıyor.'],
      [N, 'Dördüncü kattan çello sesi tam o notada kesiliyor.']],
      gelecek: 'Yiğit’in mesajı cevap bekliyor, petek temizliği Ceren’i bütün gün evinde tutuyor ve gece yarısı merdiven boşluğunda bir koku başlıyor.' }
  }
};
