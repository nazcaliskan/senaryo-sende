import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 2: "Saksıdaki Not"
// Ekin'in gittiği sabah. Saksıdaki not, Gülay Hoca'nın vizesi, grubun dedikodusu, Nurten Abla'nın turnike kaydı (04:12),
// yurt müdürü Cengiz Bey ("on gün içinde dönmezse yatak başkasına"), Sarp'ın Ekin'in laptopundaki "dosyası", laptopa düşen
// babanın mesajı (cumartesi geliyor), gece Ilgaz pencerenin altında. 03:17'de Fısıltı Kutusu oyuncuyu yazar ve ona DM atar.
//
// Mekânlar: oda (214), okul (vize amfisi, koridor), apartman (C Blok girişi, danışma), resmi_daire (yurt müdürlüğü).
// YENİ KARAKTER (index.js cast'ında): mudur (Cengiz Bey, yurt müdürü).
// Önceki bölümden okunan bayraklar: kural_tamam, dort_sordu, kendi_kural, anne_ekin, ilgaz_sarildi, ilgaz_soguk, sarp_flort,
//   sarp_kacti, kafe_ilgaz, kafe_sarp, gece_yaninda, durdurdu, birak, atki_verdi, defter_gordu, sir_paylasti, takip,
//   sikayet, itiraf_yolladi, nurten_cay.
// Bu bölümün bayrakları:
//   vizeye_kos / nurten_once / ilgaz_aradi        saksıdaki nottan sonra
//   sinav_tam / erken_cikti / sarp_cevap           sınavda Sarp'ın mesajı
//   ekin_savundu / grup_arama / sir_tuttu          koridorda grup
//   rapor_etme / nurten_gecmis / nurten_bilgi      Nurten Abla ve turnike (düğüm delil: kart_saat)
//   mudur_yalan / mudur_kismen / mudur_post        müdürün sorusu
//   laptop_vermedi / laptop_birlikte / sarp_bulusma   Sarp ve laptop
//   baba_yalan / baba_sessiz / baba_dogru          babanın mesajı (düğüm delil: baba_mesaj)
//   ilgaz_sir / ilgaz_sakladi / ilgaz_hack         gece, Ilgaz'la
//   dm_sustu / dm_cevap / dm_ekran                 Fısıltı Kutusu'nun DM'i

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g2soguk soğuk açılış (saksıdaki not) -> b0 · b1 süreli karar (varsayılan: sınava dön)
//   b2b -> g2ara Ekin'in boş tarafı (ara; oda plakası) -> g2baris kapıda Barış ve pilav (uzun konuşma) -> b3
//   b7 -> g2grup grup Ekin'i konuşuyor (sohbet) -> b8. Yeni bayraklar (sonraki bölümler kullanmaz): g2_baris_pilav / g2_baris_soru / g2_baris_sus
export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Ekin’le üç maddelik bir anayasa imzaladınız. Üçüncü madde: sorma.'],
    ['Her sabah altıyı yirmi geçe masanda taze bir simit vardı. “Fırından.”'],
    ['Ekin’in mavi defterinde “Yıldız” diye bir sütun gördün.', 'defter_gordu'],
    ['Vize gecesi 03:17’de Fısıltı Kutusu yazdı: “214’te okumayan biri yatıyor.”'],
    ['04:12’de Ekin çantasını aldı ve gitti. Kapının önüne geçtin: “Gitme.”', 'durdurdu']],
  gorevler: [
    { id: 'o2_not', ad: 'Saksıdaki not', alt: 'Ekin gitti, Profesör’ün saksısına bir not bıraktı. Vize, müdür, bir laptop ve Ekin’in babasından mesajlar.',
      adimlar: [{ id: 'oda', ad: 'Ekin’in tarafına bak' }, { id: 'nurten', ad: 'Nurten Abla’dan bilgi al' }, { id: 'sir', ad: 'Ekin’in sırrını koru' },
        { id: 'baba', ad: 'Ekin’in babasına dürüst ol' }, { id: 'kanit', ad: 'Gönderilerin kaydını tut' }], gerek: 3,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: Fısıltı Kutusu’na yazan, gönderiyi yazan değil.' } }],
  nodes: {
    g2soguk: { set: 'oda', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah yedi. Bir kaktüsün saksısında katlanmış küçük bir kâğıt, toprağa yarı gömülü.'],
      [N, 'Kâğıtta tanıdık, küçük harfler: “Profesör’e haftada bir bardak.” Başka hiçbir şey.'],
      [N, 'Ekin’in yatağı toplu. Dolabı boş. Isıtıcısı bile gitmiş.'],
      [N, 'Ve saat dokuzda Gülay Hoca’nın vizesi var. Mazeret kabul etmiyor.']],
      next: 'b0' },

    // Mini oyun (ara): Ekin'in boş tarafı.
    g2ara: { set: 'oda', lines: [
      [N, 'Sınavdan sonra odaya koşuyorsun. 214 sessiz. Ekin’in tarafı, birinin taşınıp gittiği bir evin sessizliğinde.'],
      [N, 'Üçüncü madde artık geçersiz. Sorman lazım. Önce odaya.']],
      ipucu: 'Giden biri neyi götürür, neyi bırakır? İkisi de bir şey söyler.',
      oyun: { tur: 'ara', soru: 'Ekin neyi götürmüş, neyi bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Cezve yerinde ama ısıtıcı gitmiş. Kablosu bile. Dönmeyi düşünmeyen biri ısıtıcıyı neden götürsün?' },
          { yer: 'perde', ad: 'Mor perde', t: 'Perdenin arkasındaki iş ayakkabıları yok. Tozda iki taban izi kalmış, kaymaz tabanın tırtılları.' },
          { yer: 'pervaz', ad: 'Pencere pervazı', t: 'Pervazda bir otobüs kartı unutulmuş. Son dolum makbuzu yanında: Moda iskelesi, saat 04:31.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karşı blokta biri perdesini kapatıyor. Bu kampüste herkes bir şeyi kapatıyor bu sabah.' },
          { yer: 'sehpa', ad: 'Sehpa', bos: true, t: 'Sehpada yarım bir pestil, senin. Ekin son dilimi almamış. Kibarlık mı, acele mi?' },
          { yer: 'hali', ad: 'Yuvarlak halı', bos: true, t: 'Halıda Ekin’in bir çorabı. Tek. Yurtta her şey tek kalır.' }],
        sonucMetni: { tamam: 'Isıtıcı yok, ayakkabılar yok, Moda iskelesi 04:31. Ekin kaçmadı. Bir yere gitti.', eksik: 'Kapı çalıyor. Odadaki sessizliği biri bozacak.' } },
      choices: [
        { t: 'Ekin’in tarafını inceledin.', to: 'g2baris', sonuc: 'tamam', adim: 'o2_not.oda' },
        { t: 'Odaya göz attın.', to: 'g2baris' }] },

    // Uzun, karşılıklı konuşma: kapıda Barış ve pilav.
    g2baris: { set: 'oda', on: ['baris'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Pilav ciddi iştir. Tereyağı kurtarır.' }, { t: '(kaşığı al)', y: 0 }, { t: 'Aç değilim.', y: -1, ifade: 'saskin', cevap: 'Aç olmak şart değil. Pilav açlık için değil, moral için.' }] },
      { satir: 9, secenekler: [{ t: 'Sağ ol Barış.', y: 1, cevap: 'Ne demek. Ben pilavımı herkese açmam.' }, { t: '(sus)', y: 0 }, { t: 'Sen ne biliyorsun?', y: -1, cevap: 'Hiçbir şey. Herkesin bildiği kadar. Yani çok şey.' }] }],
      lines: [
      [N, 'Kapıda Barış. Elinde tencere, tencerenin içinde pilav, pilavın üstünde iki kaşık.'],
      ['baris', 'Gece üçte yaptım. Kimse yemedi. Sen yersin dedim.'],
      [N, '“Gece üçte mi pilav yapıyorsun?” diyorsun.'],
      ['baris', 'Gece üç benim saatim. Herkes uyuyor, mutfak benim. Pilav, radyo, telefon. Huzur.'],
      [N, 'Tencereyi sehpaya bırakıyor. Gözü Ekin’in boş yatağına kayıyor, sonra hemen geri dönüyor.'],
      ['baris', 'Gerçekten gitti mi? Fısıltı Kutusu’nu gördüm. Herkes gördü.'],
      [N, '“Gitti” diyorsun. “Nereye, bilmiyorum.”'],
      ['baris', 'O hesap gece üçte paylaşım yapıyor ya. Ben de gece üçte uyanığım. Komik bir tesadüf.'],
      [N, 'Barış gülüyor. Gülmesi biraz uzun sürüyor. Sonra bir kaşık pilav alıp ağzına atıyor.'],
      ['baris', 'Bir şey lazım olursa söyle. Ben gece uyanığım, biliyorsun. Bir de pilav var.'],
      [N, 'Pilav ılık. Tereyağlı. Gece üçte yapılmış bir pilav, sabah onda hâlâ birine iyi geliyor.'],
      ['baris', 'Ekin iyi biridir. Az konuşur, çok dinler. Bu yurtta öyle insan az. Ne yapacaksın?']],
      ipucu: 'Barış çok şey duyuyor. Ona ne söylediğin, onun ne duyduğunu değiştirebilir.',
      choices: [
        { t: '“Önce pilavı bitireceğim. Sonra Ekin’i bulacağım.”', to: 'g2baris2', set: 'g2_baris_pilav', guven: { baris: +1 } },
        { t: '“Gece üçte uyanıksın. O hesabı kimin yazdığını gördün mü?”', to: 'g2baris2', set: 'g2_baris_soru' },
        { t: 'Bir şey deme. Bir kaşık daha al.', to: 'g2baris2', set: 'g2_baris_sus' }] },

    g2baris2: { set: 'oda', on: ['baris'], lines: [
      ['baris', 'İşte bu. Aç insan bir şey bulamaz. Tok insan bulur. Annem böyle derdi.', 'g2_baris_pilav'],
      [N, 'Barış tencereyi sana bırakıyor. “Tencereyi geri getir ama” diyor. “Annemin tenceresi.”', 'g2_baris_pilav'],
      ['baris', 'Ben mi? Ben pilavı görüyorum. Bir de tavanı. Ekranı başkası görüyor.', 'g2_baris_soru'],
      [N, 'Barış bunu söylerken kaşığı tencerenin kenarına iki kere vuruyor. Sonra gülümsüyor. Cevap mı bu, kaçış mı?', 'g2_baris_soru'],
      [N, 'Bir kaşık daha. Barış da bir kaşık. Bazen iki kişi aynı tencereden yiyince konuşmaya gerek kalmaz.', 'g2_baris_sus'],
      [N, 'Barış gidiyor. Kapıda dönüp “Danışmaya in” diyor. “Nurten Abla her şeyi yazar.”']],
      next: 'b3' },

    // Mini oyun (sohbet): grup Ekin'i konuşuyor.
    g2grup: { set: 'oda', mood: 'gece', lines: [
      [N, 'Ekin’in telefonunu bırakıyorsun. Kendi telefonun titriyor. Grup.']],
      ipucu: 'Grupta herkes Ekin için endişeli. Ama endişelerin hepsi aynı renkte değil.',
      oyun: { tur: 'sohbet', kim: 'su', soru: 'Grup Ekin’i konuşuyor.', akis: [
        ['su', 'ekin’den haber var mı'],
        ['baris', 'yok. yurtta herkes konuşuyor'],
        ['su', 'o hesabı kim yazdıysa çok ayıp. ama yani okumayan biri gerçekten yatıyorsa'],
        { secenek: [
          { t: 'Su, Ekin’i tanımıyorsun.', y: 0, cevap: [['su', 'tanımıyorum tabii. sadece diyorum'], ['su', 'gerçekten çok kritik bir durum']] },
          { t: 'Hesabı yazanı bulacağım.', y: 1, cevap: [['ilgaz', 'yardım ederim'], ['baris', 'ben de. gece uyanığım nasılsa']] },
          { t: 'Lütfen bunu konuşmayalım.', y: -1, cevap: [['su', 'tamam. pardon']] }] },
        ['ilgaz', 'ekin’in telefonu sende mi'],
        { secenek: [
          { t: 'Bende. Ama açmıyorum.', y: 1, cevap: [['ilgaz', 'doğru yapıyorsun']] },
          { t: 'Bir şey söyleyemem.', y: 0, cevap: [['ilgaz', 'anladım']] },
          { t: 'Babası yazıyor durmadan.', y: -1, cevap: [['su', 'babası mı? neden']] }] },
        ['baris', 'yarın danışmada toplanalım mı. nurten abla çay demler'],
        { secenek: [
          { t: 'Toplanalım.', y: 1, cevap: [['su', 'ben gelemem. sabah rutinim var']] },
          { t: 'Önce ben bakayım.', y: 0, cevap: [['baris', 'tamam. pilav hazır olur']] }] }],
        sonucMetni: { iyi: 'Grup bir plan yapıyor. Bu grubun ilk planı. Belki son.', orta: 'Grup susuyor. Su yazıyor, siliyor, yazıyor.', kotu: 'Grubu sessize alıyorsun. Su’nun son mesajı ekranda kalıyor: “gerçekten çok kritik.”' } },
      choices: [
        { t: 'Grubu Ekin için bir araya getirdin.', to: 'b8', sonuc: 'iyi' },
        { t: 'Grupla yazıştın.', to: 'b8' }] },
    b0: { set: 'oda', mood: 'safak', bolum: 'Bölüm 2 · Saksıdaki Not', on: [], lines: [
      [N, 'Kâğıdı saksıdan çekiyorsun. Toprak nemli. Yani Ekin gitmeden Profesör’ü sulamış, bir de sana not gömmüş.'],
      [N, 'Mavi defterden yırtılmış küçük bir kâğıt. Ekin’in el yazısı, ama bu sefer yavaş ve dikkatli yazılmış.'],
      [N, '“Babam gelirse ona iyi olduğumu söyle. Derslerimin iyi olduğunu söyle. Gerisini söyleme. Lütfen.”'],
      [N, '“Lütfen”in altı iki kere çizilmiş. İkinci çizgi kâğıdı yırtmış.'],
      [N, 'Babam gelirse, diyor. Bir aydır aynı odadasınız ve ailesi hakkında tek bildiğin şey: annesine her pazar “burs yattı” dediği.'],
      [N, 'Annen arayınca Ekin’in telefonu iki eliyle tuttuğu aklına geliyor. “Yedim teyze” derken sesi nasıl yumuşamıştı.', 'anne_ekin'],
      [N, 'Kapının önüne geçtiğin an aklına geliyor. Ekin seni hiç zorlamadan kenara çekmişti. Daha sıkı mı tutmalıydın, hiç mi tutmamalıydın, bilmiyorsun.', 'durdurdu'],
      [N, 'Atkın ya da şarjın, hangisiyse, şimdi şehrin bir köşesinde Ekin’in avucunda. Garip ama bu biraz rahatlatıyor.', 'atki_verdi'],
      [N, 'Dolaptaki anayasada senin dördüncü maddeni görüyorsun: “Kimse kimseye yalan söylemeyecek.” Ekin yalan söylemedi aslında. Hiçbir şey söylemedi. O madde yoktu.', 'kendi_kural'],
      [N, 'Kimya kitabının kenarındaki fırın resmine biri yeni bir şey eklemiş: dumanın içinde küçük bir ay. Yani gece. Gece çalışan bir fırın.'],
      [N, 'Banktaki kedi önce sana, sonra kapıya bakıyor. Bu sabah kimse ona bir şey getirmemiş ve suratından belli.'],
      [N, 'Saat 08:41. Vizeye on dokuz dakika var. Amfi yürüyerek on iki dakika, koşarak yedi. Sen hayatında hiç koşmadın.'],
      [N, 'Notu telefon kılıfının arkasına sıkıştırıyorsun. Ekin’in “lütfen”i artık sırtında.'],
      [N, 'Koridorda iki kişi 214’ün kapısının önünde dikiliyor. Biri telefonu cebine sokuyor, öbürü “Günaydın” deyip kaçıyor. Bu yurtta dedikodu asansörden hızlı.'],
      [N, 'Ekin’in isim kartının altına biri tükenmezle küçük bir soru işareti çizmiş. Gece, sen uyurken.'],
      [N, 'Aşağıda Nurten Abla telefonda. Seni görünce kapatmıyor, sadece elini kaldırıyor: dur.'],
      [N, 'Saat 08:43. Gülay Hoca mazeret kabul etmiyor, Nurten Abla’nın eli havada, cebinde Ilgaz arıyor. Üçüne birden yetişemezsin. Ne yapacaksın?']],
      ipucu: 'Sınav, Nurten Abla ve Ilgaz. Hepsine birden yetişemezsin. Hangisini seçtiğin, bugünün geri kalanının kimlerle geçeceğini belirler.',
      choices: [
        { t: 'Koş. Gülay Hoca bekleyemez; Ekin bekleyebilir.', to: 'b1', set: 'vizeye_kos' },
        { t: 'Danışmaya git. Nurten Abla bir şey biliyor.', to: 'b1', set: 'nurten_once', adim: 'o2_not.nurten', guven: { nurten: +1 }, toast: 'Nurten Abla telefonu kapattı.' },
        { t: 'Koşarken Ilgaz’ı aç: “Ekin gitti. Bir şey yapmam lazım.”', to: 'b1', set: 'ilgaz_aradi', guven: { ilgaz: +1 } }] },

    b1: { tel: { ad: 'Sarp', tur: 'dm' }, set: 'okul', on: ['gulay', 'su', 'baris'], lines: [
      [N, 'Koşuyorsun, hayatında hiç koşmadığın kadar, kampüsün çimlerinin üstünden ve “Çimlere basmayın” tabelasının tam yanından. Amfinin kapısına 08:59’da varıyorsun. Nefesin ciğerlerinde değil, boğazında.', 'vizeye_kos'],
      [N, 'Nurten Abla camı aralıyor: “Bu sabah dördü on iki geçe ikinci kattan biri indi. Uyumuyordum. Kart okuttu, çıktı, arkasına bakmadı. Akşam konuşuruz. Koş!” Koşuyorsun. Amfiye dokuzu yedi geçe varıyorsun.', 'nurten_once'],
      [N, 'Ilgaz ilk çalışta açıyor, sen anlatırken hiç sözünü kesmiyor. “Sınava gir. Ben bakarım. Çıkışta kapıdayım.” Kapatıyor. Amfiye dokuzu iki geçe varıyorsun.', 'ilgaz_aradi'],
      [N, 'Amfi büyük ve buz gibi. En aşağıda Gülay Hoca: gri ceket, kalemli topuz, bir elinde kâğıtlar, öbüründe kronometre. Yargı ve infaz bir arada.'],
      ['gulay', 'Geç kalan, kâğıdını kapıda alır. Kronometre senin için durmaz. Arz sabit.'],
      [N, 'Kâğıdı uzatırken sana bakmıyor, ama bıraktığı an parmağıyla saatini bir kez tıklatıyor. Bir not, bir hatırlatma. Gülay Hoca hiçbir şeyi unutmaz.', 'nurten_once'],
      [N, 'Merdivenleri inip boş bir sıraya oturuyorsun. İki sıra önünde Su var, saçı topuz, kulağının arkasında bir kalem. Yanında sarı beresi başında, gözleri yarı kapalı Barış.'],
      [N, 'Su başını çevirip kocaman gözlerle sana bakıyor ve dudaklarıyla sessizce “Gördün mü?” diyor. Sonra ekranı kararmış telefonunu sıranın altında sallıyor, sanki ekran kararınca haber de kararmış gibi.'],
      [N, 'Barış uyuyor gibi ama elleri sıranın altında. Sarı kılıflı telefon, ekran en kısıkta. Bir şey okuyor. Ya da yorumları sayıyor.'],
      [N, 'Soru bir, fiyat esnekliğini tanımlayınız. Soru iki, bir malın fiyatı yüzde on arttığında talebi yüzde yirmi düşüyorsa. Rakamlar kâğıdın üstünde yüzüyor, çünkü aklın aynanın kenarındaki sarı notta.'],
      [N, 'Kırk dakika sonra cebindeki telefon bir kez titriyor ve amfinin sessizliğinde bu, küçük bir deprem gibi yankılanıyor. Gülay Hoca başını kaldırıp bir sıraya bakıyor. Senin sırana değil, şimdilik.'],
      [N, 'Barış sıranın altından Su’ya bir şey gösteriyor. Gülay Hoca öksürünce ikisi aynı anda kâğıda eğiliyor. Provalı dans gibi.'],
      [N, 'Kâğıda bir talep eğrisi çiziyorsun ve eğri aşağı iniyor. Kalemin ucu eğrinin sonunda takılıp kâğıdı biraz yırtıyor, sen de farkında olmadan yırtığın yanına küçük bir kaktüs çiziyorsun.'],
      [N, 'Telefonu sıranın altında çeviriyorsun. Mesaj kayıtlı bir numaradan, oryantasyonda verilen ve altında “Kahve borcu” yazan numaradan geliyor.', 'sarp_flort'],
      [N, 'Bilinmeyen bir numaradan bir mesaj var, ama daha ilk kelimeden kimden geldiğini anlıyorsun.', '!sarp_flort'],
      [N, '“Sarp ben. Ekin seninle mi? Telefonu kapalı. Radyoya bir mesaj geldi, Ekin’in eski isteği. Aynı şarkı. Saat 04:30’da. Lütfen bir şey söyle.”'],
      [N, 'Saat 04:30, yani Ekin çıktıktan on sekiz dakika sonra. Ekin gitmeden önce Sarp’ın radyosundan bir şarkı istemiş.'],
      [N, 'Bir tren şarkısı, gece dört buçuk, kapalı bir telefon. Ekin bir duraktan ya da iskeleden radyoyu aramış. Kime seslenmiş peki? Sarp’a mı, odaya mı, sana mı?'],
      [N, 'Kâğıtta üçüncü soru bekliyor: bir malın fiyatı artarsa insanlar ondan vazgeçer mi? Bazı mallar için hayır. Bazı şeylerden insan ne olursa olsun vazgeçmez, ama bunu sınav kâğıdına yazamazsın.'],
      [N, 'Kronometre işliyor. Gülay Hoca kürsüden kalkıp sıraların arasında yürümeye başlıyor, topuklarının sesi merdivenlerde yankılanıyor. Senin telefonun ise hâlâ elinde, ekranı açık. Ne yapacaksın?']],
      sure: 9,
      ipucu: 'Sınav ya da Sarp. Gülay Hoca seni yakalarsa bunun bir bedeli var. Ama Sarp’ın elinde Ekin’in dün geceki son izi olabilir.',
      choices: [
        { t: 'Telefonu kapat, sınava dön. Her soruyu cevapla.', to: 'b2', set: 'sinav_tam', varsayilan: true, toast: 'Gülay Hoca senin sıranın yanından geçip gitti.' },
        { t: 'Son iki soruyu boş bırak, kâğıdı ver, çık.', to: 'b2', set: 'erken_cikti', guven: { sarp: +1 } },
        { t: 'Sıranın altından hızla yaz: “Benimle değil. Hangi şarkı?”', to: 'b2', set: 'sarp_cevap', guven: { sarp: +1 } }] },

    b2: { set: 'okul', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Telefonu cebine sokup yazıyorsun: esneklik, gelir etkisi, ikame etkisi. Gülay Hoca kâğıdına bir saniye bakıp geçiyor. Kâğıdı verdiğinde iki dakika kalmış.', 'sinav_tam'],
      [N, 'Kâğıdı verirken Gülay Hoca boş kalan iki soruya bakıyor. “Bilmediğin için mi boş, başka bir şey için mi?” diye soruyor, cevap beklemeden de kâğıdı yığının en üstüne koyuyor.', 'erken_cikti'],
      [N, 'Gönder tuşuna basarken sıranın üstüne bir gölge düşüyor. Gülay Hoca alçak sesle: “Bir dahakine sıfır. Bu sefer uyarı. Arz bazen esner.” Telefonunu ters çevirip kâğıdın yanına koyuyor.', 'sarp_cevap'],
      [N, 'Sarp’ın cevabı amfiden çıkarken geliyor: “Gece Yarısı Treni. Hep o. Geçen yıl her gece. Sonra bir ay hiç istemedi. Bu sabah yine.” Sonra bir mesaj daha: “Ekin hiçbir yere gitmez sanırdım.”', 'sarp_cevap'],
      [N, 'Amfinin önündeki koridorda sınavdan çıkan yüz kişi aynı anda konuşuyor, ama bugün kimse fiyat esnekliğini konuşmuyor.'],
      [N, 'Duvar dibinde birkaç kız tek telefona eğilmiş. Biri “214” diyor, seni görünce susuyor. Biri omzuna dokunuyor: “Geçmiş olsun.” Neyin geçmesi lazım, sen de bilmiyorsun.'],
      [N, 'Su seni kolundan yakalayıp bir köşeye çekiyor, Barış beresini çıkarıp kafasını kaşıyarak peşinden geliyor. Su’nun ekranında Fısıltı Kutusu’nun gönderisi açık, yorumlar beş bin olmuş.'],
      ['su', 'Bu gerçekten çok kritik. Senin oda arkadaşın mı? O sessiz olan? Ben hep bir şey var demiştim. Gece çıkan biri. Kim gece çıkar ya?'],
      ['baris', 'Ben gece çıkarım. Pilav için. Mutfağa. Bu da sayılır mı? Beni de yazarlar mı şimdi? “Barış gece pirinç yıkıyor, herkez bilsin.”'],
      [N, 'Barış gülüyor. Su gülmüyor, sen de gülmüyorsun. Barış gülmeyi bırakıp beresini yeniden başına geçiriyor ve iki eliyle kulaklarına kadar aşağı çekiyor, sanki bere bir sığınakmış gibi.'],
      [N, 'Ilgaz koridorun öbür ucunda beliriyor ve kalabalığın arasında seni arıyor. Seni görünce adımları hızlanıyor, yanına nefes nefese varıyor, elinde iki kâğıt bardak çay var.', 'ilgaz_aradi'],
      [N, 'Ilgaz koridorun öbür ucundan geliyor. Kimse ona haber vermedi, grubun mesajlarını okumuş olmalı. Elindeki tek kâğıt bardak çayı sana uzatıyor, kendine almamış.', '!ilgaz_aradi'],
      [N, 'Su’nun sesi yükseliyor. Hani duymasınlar diye konuşup herkese duyurmak var ya, o. “Ben sadece diyorum ki, biri bir şey saklıyorsa herkesi ilgilendirir. Burs bizim vergilerimizle.”'],
      [N, 'Fısıltı Kutusu’nu takip ettiğin gece Su sana bir kalp atmıştı. Şimdi aynı Su aynı ekrana aynı parmakla dokunuyor.', 'takip'],
      [N, 'Koridordaki kalabalık seyrekleşmiyor. Herkes bir şey biliyor gibi, kimse bir şey bilmiyor. Su, Barış ve Ilgaz sana bakıyor, çünkü bu grubun içinde 214’ün sesi artık sensin. Ne diyeceksin?']],
      ipucu: 'Grup Ekin hakkında ne düşünecek, biraz da senin ağzından çıkacak ilk cümleye bağlı. Ama söylediğin her şey bir yere yazılabilir.',
      choices: [
        { t: '“Ekin’i tanımıyorsunuz. Hiçbiriniz. Bu konuşmayı burada bitirelim.”', to: 'b2b', set: 'ekin_savundu', adim: 'o2_not.sir', guven: { ekin: +1, su: -1 } },
        { t: '“Yardım edin. Ekin’i bulmamız lazım. Hep birlikte.”', to: 'b2b', set: 'grup_arama', guven: { su: +1, baris: +1 } },
        { t: 'Omuz silk: “Bilmiyorum. Sınavım vardı, uyuyordum.”', to: 'b2b', set: 'sir_tuttu', adim: 'o2_not.sir', guven: { ekin: +1 } }] },

    b2b: { set: 'okul', on: ['baris', 'su', 'ilgaz'], next: 'g2ara', lines: [
      [N, 'Koridor bir an susuyor. Su ağzını açıp kapatıyor, Barış alçak sesle “Tamam, tamam” diyor. Ilgaz’ın gözlerinde önce bir şaşkınlık, hemen arkasından bir onay beliriyor.', 'ekin_savundu'],
      [N, 'Su anında telefonunu kaldırıyor: “Bir grup daha kuruyorum: Ekin’i Bul.” Barış “Ben ajan olurum” diyor, Ilgaz hiçbir şey demeden telefonunu çıkarıp gruba ilk katılan oluyor.', 'grup_arama'],
      [N, 'Su sana uzun uzun bakıyor. “Uyuyordun. Tamam” diyor, ama bu tamamın içinde inanmayan bir şey var. Ilgaz omzunu çok hafifçe senin omzuna yaslıyor. Bildiğini biliyor.', 'sir_tuttu'],
      [N, 'Merkez binanın merdivenleri güneşte ısınmış. Herkes birbirine “Üçüncüde ne yazdın?” diye soruyor. Sen kimseye bir şey sormuyorsun.'],
      [N, 'Barış basamağa uzanıp beresini yüzüne kapatıyor: “Ben ikinci soruya şiir yazdım. Fiyat esnekliği üzerine. Kafiyeli.” Gülay Hoca kaç verir, düşünmek bile istemiyorsun.'],
      ['baris', 'Şarj aletin var mı? Benimki öldü. Gece üçte öldü. Pilavın ortasında. Ilgaz’ınkini de aldım, o da öldü. Ben telefonları öldürüyorum galiba. Seri katil gibi.'],
      [N, 'Sarı kılıflı telefonunu havaya kaldırıp sallıyor, ekranda yüzde iki yazıyor. Su bakmadan bir powerbank fırlatıyor, Barış bakmadan yakalıyor. Bu ikisinin arasında görünmez bir anlaşma var.'],
      [N, 'Su telefonunu yüzüne tutup ışığı ayarlıyor ve bir hikâye çekiyor: merdivenler, güneş, kahve bardağı, arkada bulanık bir sen. Altına da yazıyor: “Vize günleri ama ruh hâlimiz Nişantaşı brunch.”'],
      ['su', 'Sen de gel cumartesi. Nişantaşı’nda bir yer var, yumurtası altın gibi. Tabii... cumartesi müsaitsen. Bilmiyorum, belki oda arkadaşını aramaya gidersin.'],
      [N, 'Bunu söylerken gözlerini telefonundan kaldırmıyor. Ses tonu bir davetle bir iğne arasında bir yerde duruyor.'],
      [N, 'Ilgaz bir alt basamakta, dizlerini kollarıyla sarmış oturuyor. Sana, Su’ya, sonra Barış’ın telefonuna bakıyor. Barış’ın telefonuna biraz fazla uzun bakıyor.'],
      [N, 'Merdivenin tepesinde Gülay Hoca beliriyor. İnerken herkes yol açıyor. Tam senin hizanda duruyor. Kalbin de dursun mu, karar veremiyorsun.'],
      ['gulay', 'Sen. Kâğıdın. Talep eğrisinin sonuna bir kaktüs çizmişsin. Neden?'],
      [N, 'Cevap vermeni beklemeden kolunun altındaki kâğıtları düzeltip devam ediyor.'],
      ['gulay', 'Benim de bir oda arkadaşım vardı. Ankara’da. Çiçek yetiştirirdi. Ben kurutmuştum hepsini, bir yaz tatilinde. Bana hiç kızmadı. Sadece yeni çiçek aldı. Kaktüsünü kurutma.'],
      [N, 'Ve gidiyor, topukları merdivenlerde tık tık. Barış beresini yüzünden kaldırıp fısıldıyor: “Gülay Hoca bir insanla konuştu mu şimdi? İnsan gibi?”'],
      [N, 'Su bu hikâyeyi paylaşmıyor. Ilgaz hafifçe gülümsüyor. Fark etmeden çizdiğin şeyi herkes fark ediyor. Kampüsün ikinci dersi.']] },

    b3: { set: 'apartman', on: ['nurten'], delil: 'kart_saat', lines: [
      [N, 'Öğleden sonra C Blok’un girişi bomboş. Kayıp şemsiye ilanının yanına yeni bir kâğıt iğnelenmiş: biri Fısıltı Kutusu’nun gönderisini yazıcıdan çıkarıp panoya asmış.'],
      [N, 'Nurten Abla kâğıdı panodan söküyor, buruşturmuyor, dörde katlayıp çekmecesine koyuyor. Çekmecede başka katlanmış kâğıtlar da var. Seni görünce çekmeceyi kapatıyor.'],
      ['nurten', 'Bu üçüncüsü. Sabahtan beri üç kere asıldı. Üç kere söktüm. Dördüncüyü asanı yakalarsam yoğurt listesine yazarım.'],
      [N, 'Bu sefer camı sonuna kadar açıyor. İçeride bir soba, bir radyo, bir takvim. Bugünün üstünde kırmızı yuvarlak, altında: “Ekin.”'],
      [N, 'Nurten Abla senin getirdiğin pestilden bir parça kesip çayının yanına koyuyor. Paket hiç azalmamış gibi duruyor. Sana da bir parça uzatıyor.', 'nurten_cay'],
      ['nurten', 'Bak. Ben bunu kimseye göstermem. Ama sen o odada yatıyorsun. Bilmen lazım.'],
      [N, 'Ekranı sana çeviriyor: dün gecenin turnike kayıtları, isimler, kart numaraları, saatler. Parmağı bir satırda duruyor.'],
      [N, '“Aydemir, Ekin. C-214. Çıkış. 04:12.” Sonraki satır sabah altıya kadar boş, sonra başka isimler geliyor. Ekin’in adı bir daha yok.'],
      ['nurten', 'Her sabah altıyı yirmi geçe girerdi dedim sana. Bu sabah girmedi. Saat dörtte çıkmış. Hiç bu saatte çıkmazdı. Hep on ikiye beş kala.'],
      [N, 'Nurten Abla parmağını ekranın köşesinde yukarı kaydırıp gönderinin saatini gösteriyor, 03:17, sonra yeniden aşağı, 04:12.'],
      ['nurten', 'Elli beş dakika. Bir insanın bir yılını çantaya koyması için elli beş dakika. Ben kırk yaşımda evden çıkarken üç gün sürmüştü.'],
      [N, 'Ekranı kendine çevirip bulmacasını alıyor. Altı harf, gizli olan. Kalemi bulmacanın üstünde tutuyor ama hiçbir şey yazmıyor.'],
      ['nurten', 'Müdür bey seni çağıracak. Biliyorsun değil mi? Benden de rapor isteyecek. Ne yazacağımı daha bilmiyorum.'],
      [N, 'Gözlüğünün üstünden sana bakıyor ve bu bakış bir soru. Nurten Abla on iki yıldır bu camın arkasında ve ilk kez birine ne yapacağını soruyor. Ne diyeceksin?']],
      ipucu: 'Nurten Abla’nın raporu Ekin’in bu yurttaki geleceğini değiştirebilir. Onu yönlendirmek de, ondan öğrenmek de mümkün.',
      choices: [
        { t: '“Raporda sadece saat yazsın. Başka bir şey bilmiyoruz.”', to: 'b4', set: 'rapor_etme', guven: { nurten: +1, ekin: +1 } },
        { t: '“Ekin daha önce hiç böyle bir şey yaptı mı?”', to: 'b4', set: 'nurten_gecmis', adim: 'o2_not.nurten', guven: { nurten: +1 } },
        { t: '“Ne biliyorsanız yazın. Ekin bir yerde tehlikedeyse bilinmesi lazım.”', to: 'b4', set: 'nurten_bilgi', guven: { ekin: -1 } }] },

    b4: { set: 'resmi_daire', on: ['mudur'], lines: [
      [N, 'Nurten Abla başını sallıyor ve bir kâğıda tek bir satır yazıyor: “04:12, çıkış.” Kâğıdı katlarken “Saat yalan söylemez. İnsanlar söyler. Saat, saat olarak kalsın” diyor.', 'rapor_etme'],
      [N, 'Nurten Abla gözlüğünü çıkarıyor. “Geçen nisan bir hafta yoktu. Döndüğünde zayıflamıştı. Annesi hastanedeymiş. Bana lokum getirdi, özür diledi. Kartını her gün bir arkadaşına okutturmuş. Ben fark ettim. Söylemedim.”', 'nurten_gecmis'],
      [N, 'Nurten Abla bir an sana bakıp yavaşça başını sallıyor. “Doğru. Tehlikede olabilir” diyor ve kalemi hiç kaldırmadan uzun uzun yazmaya başlıyor.', 'nurten_bilgi'],
      [N, 'Yurt müdürlüğü ana binanın zemin katında. Uzun bir koridor, kapıların üstünde aynı yazı tipinde kahverengi tabelalar ve turuncu plastik bekleme sandalyeleri. Burada beklemek bile resmî bir iş gibi.'],
      [N, 'Müdürün odası: dosya dolu masa, bir kâse naneli şeker, duvarda yurdun kat planı. 214’ün içine kurşun kalemle bir soru işareti konmuş.'],
      [N, 'Cengiz Bey, yurt müdürü. Elli yaşlarında, kravatı gevşek. Önündeki dosyada Ekin’in bir yıl önceki fotoğrafı: saçı uzun, yüzü dolgun.'],
      ['mudur', 'Otur. Şeker al. Korkma. Kimse suçlu değil. Henüz.'],
      [N, '“Henüz” kelimesinden sonra kalemini kaldırıp ucunu dosyaya bastırıyor ve uç kırılıyor. Hiç istifini bozmadan başka bir kalem alıyor. Bu masada kalemler sık sık şehit düşüyor olmalı.'],
      ['mudur', 'Ekin Aydemir reşit. Kendi isteğiyle çıkmış. Bu bir kayıp vakası değil. Polis bunu kayıp saymaz, ben de sayamam. Ama...'],
      [N, '“Ama”dan sonra dosyayı çeviriyor. Antetli bir yazı: “Kayıt Denetimi, Güz Dönemi.” Tarih, gelecek haftanın pazartesisi.'],
      ['mudur', 'Pazartesi her odaya bakacağız. Kart, öğrenci belgesi, harç dekontu. Ekin o gün burada değilse, ya da belgeleri eksikse, yatağı on gün içinde başka bir öğrenciye verilir. Bekleme listesinde kırk iki kişi var.'],
      [N, 'Kırk iki kişi. Sana bakarken bu rakamı bir kez daha tekrarlıyor. Senin suçunmuş gibi değil, bu rakamı söylemek ona da ağır geliyormuş gibi.'],
      [N, 'Cengiz Bey kâseden bir naneli şeker alıyor ama kâğıdını açmadan elinde çeviriyor. Pencerenin dışında bahçıvan çimleri suluyor, fıskiyenin sesi odaya kadar geliyor.'],
      ['mudur', 'Ben de yurtta kaldım. Otuz yıl önce. Erzurum’dan geldim. Oda arkadaşım bir gece gitti, bir daha dönmedi. Sonradan öğrendim, babası ölmüş, köye dönmüş, kimseye söyleyememiş. Utanmış. Ölüm utanılacak bir şeymiş gibi.'],
      [N, 'Bunu söylerken sana değil, duvardaki kat planına, 214’ün içindeki soru işaretine bakıyor. Sonra boğazını temizliyor ve sesi yeniden müdür sesine dönüyor.'],
      ['mudur', 'Neyse. Eski hikâye. Kurallar yeni. Benim elimde kurallar var, kalbim yok. Kalbim olsa bu masada oturamazdım.'],
      [N, 'Şekeri kâğıdından çıkarıp ağzına atıyor, kâğıdı katlayıp küçük bir kare yapıyor ve dosyanın üstüne koyuyor. Orada başka küçük kareler de var, bir sürü. Her biri bir konuşma.'],
      ['mudur', 'Sana bir şey sormam lazım. Sen o odada yatıyorsun. Ekin sana bir şey söyledi mi? Nereye gittiğini, neden gittiğini? O internetteki yazı doğru mu?'],
      [N, 'Telefon kılıfının arkasında Ekin’in notu duruyor, “Gerisini söyleme. Lütfen.” Notun köşesi kılıfın kenarından biraz taşmış. Cengiz Bey’in gözü bir an oraya kayıp sonra yeniden sana dönüyor.'],
      [N, 'Aklına Ekin’in mavi defterindeki sütun geliyor: “Yıldız”, her ay aynı rakam, “Dokunulmadı.”', 'defter_gordu'],
      [N, 'Naneli şeker kâsesi masada, Cengiz Bey bekliyor ve odadaki saat kulağına fazlasıyla yüksek sesle işliyor. Ne diyeceksin?']],
      ipucu: 'Müdüre ne kadar anlatırsan Ekin’in yatağı o kadar çabuk el değiştirebilir. Ne kadar saklarsan, o kadar çok şeyi tek başına taşırsın.',
      choices: [
        { t: '“Hiçbir şey söylemedi. Sadece kaktüsünü sulamamı istedi.”', to: 'b5', set: 'mudur_yalan', guven: { ekin: +1 } },
        { t: '“04:12’de çıktı. Çok üzgündü. Gerisini bilmiyorum.”', to: 'b5', set: 'mudur_kismen' },
        { t: '“O yazı yüzünden gitti. Bu yazıyı yazan kişiyi bulmanız lazım.”', to: 'b5', set: 'mudur_post', guven: { nurten: +1 }, toast: 'Cengiz Bey kalemini bıraktı.' }] },

    b5: { set: 'apartman', on: ['sarp', 'nurten'], lines: [
      [N, 'Cengiz Bey dosyaya “Kaktüs” yazıyor, altını çiziyor. Giderken eline bir naneli şeker tutuşturuyor: “Kaktüsü iyi sula. Belki sahibi döner.”', 'mudur_yalan'],
      [N, 'Cengiz Bey not alırken kendi kendine “Üzgündü” diyor, “Herkes üzgün. Bu dönem herkes üzgün.” Dosyayı kapatıyor, ama kapatmadan önce Ekin’in fotoğrafına bir saniye bakıyor.', 'mudur_kismen'],
      [N, 'Cengiz Bey kalemi bırakıyor. “Benim işim yurt, internet değil.” Ama telefonu çıkarıp hesaba bakıyor. Yüzü değişiyor: “Altı bin takipçi. Bu yurtta dört yüz kişi kalıyor.”', 'mudur_post'],
      [N, 'Akşamüstü C Blok’un kapısının camından turuncu bir ışık giriyor ve bahçedeki ağaçların gölgeleri danışmanın camına kadar uzanıyor.'],
      [N, 'Merdivenden çıkmak üzereyken Nurten Abla seni çağırıp kaşıyla bekleme koltuklarını gösteriyor: “Seni soran var.” Sesi bir haber verirken değil, bir uyarı verirken çıkan ses.'],
      [N, 'Koltukta Sarp oturuyor. Lacivert ceketi dizinin üstünde katlı, gömleğinin kolları yine dirseğe kadar sıvalı. Parmakları dizinin üstünde durmadan bir ritim tutuyor, Gece Yarısı Treni’nin ritmini.'],
      [N, 'Seni görünce fazla hızlı kalkıyor, ceket dizinden kayıp yere düşüyor ve almıyor.'],
      ['sarp', 'Yukarı çıkamıyorum. Biliyorum. Kurallar. O yüzden burada bekledim. Bir saattir. Nurten Abla bana iki çay verdi ve bir kere bile gülümsemedi.'],
      [N, 'Nurten Abla camın arkasında bulmacasına bakıyor ama kalemi bir milim bile kıpırdamıyor. Bulmaca bahane, kulak burada.'],
      [N, 'Sarp’ın gözleri sabahki mesajlarından da yorgun. Kampüsün yarısının dinlediği ses şimdi çok alçaktan geliyor.'],
      ['sarp', 'Ekin’in laptopunda benim bir dosyam var. Geçen dönem bana yardım etmişti. İstatistik. Proje dosyası. Onu alsam... Bir de... bakabilir miyim, Ekin bir şey bırakmış mı? Bir mesaj? Bir yer?'],
      [N, 'Sözcükler ağzından hızlı çıkıyor. İstatistik kelimesinde bir an duraklıyor, sanki dilinin ucunda başka bir kelime varmış da onu yutmuş gibi.'],
      [N, 'Sabah amfide sana yazdığı gibi şimdi de yalnızca Ekin’i soruyor, kendisi hakkında tek kelime etmiyor. Ama elleri yerdeki ceketini almaya bile yetmiyor.', 'sarp_cevap'],
      [N, 'Oryantasyonda ondan kaçıp Ilgaz’ın koluna girmiştin. Sarp bunu hatırlıyor gibi bakıyor. Kibar, dikkatli ve hafif bir mesafeyle.', 'sarp_kacti'],
      [N, 'İki kız girip Sarp’ı görüyor, biri telefonu kaldırıyor. Sarp bakmadan eliyle kibar bir dur işareti yapıyor. Kızlar kıkırdayıp kaçıyor. Şöhretin trafik polisliği de varmış.'],
      ['sarp', 'Kampüste herkes beni tanır ama kimse bilmez. Bu ikisi farklı şeyler. Ekin bilen tek kişiydi. Galiba.'],
      [N, 'Gülümsüyor, ama oryantasyondaki gülümseme değil bu. Daha küçük, daha az dişli, daha yorgun. Kampüsün yarısı bu gülümsemeyi hiç görmemiş olmalı.'],
      [N, 'Nurten Abla camın arkasından ikinci kez saatine bakıp bu sefer sesli sesli öksürüyor. Sarp mesajı alıp başını sallıyor ve sesini biraz daha alçaltıyor.'],
      [N, 'Laptop yukarıda, Ekin’in masasında, mavi defterin yanında duruyor. Üçüncü madde deftere dokunma diyor, ama laptop hakkında bir madde yok. Anayasada boşluk varsa, hukuk sana kalmış. Ne yapacaksın?']],
      ipucu: 'Sarp neden bu kadar acele ediyor? Laptopu ona vermek, birlikte açmak ya da hiç açmamak. Her biri Sarp hakkında farklı bir şey gösterir.',
      choices: [
        { t: '“Laptop Ekin’in. Ekin dönene kadar kimse açmıyor. Sen de.”', to: 'b6', set: 'laptop_vermedi', guven: { ekin: +1 } },
        { t: 'Laptopu aşağı getir, danışmanın önünde Nurten Abla’nın gözü önünde birlikte aç.', to: 'b6', set: 'laptop_birlikte', guven: { sarp: +1, nurten: +1 } },
        { t: 'Ceketini yerden al, ona uzat: “Önce sen otur ve bana Ekin’i anlat. Kahve borcu.”', to: 'b6', set: 'sarp_bulusma', guven: { sarp: +1 } }] },

    b6: { tel: { ad: 'Babam', tur: 'dm' }, set: 'oda', mood: 'gece', on: [], delil: 'baba_mesaj', lines: [
      [N, 'Sarp bir an itiraz edecek gibi oluyor, sonra ceketini yerden alıyor. “Haklısın. Ekin de böyle derdi” diyor ve kapıya yürürken dönüp ekliyor: “Bir şey olursa radyoyu aç. Gece yarısı. Ben oradayım.”', 'laptop_vermedi'],
      [N, 'Laptopu açıyorsunuz. Sarp “İst_Proje_S” klasörünü belleğine kopyalıyor, başka hiçbir şeye dokunmuyor. Ama gözü köşedeki “Yıldız” dosyasına takılıyor. Hemen başka yere bakıyor.', 'laptop_birlikte'],
      [N, 'Sarp koltuğa çöküyor. “Geçen yıl istatistikte Ekin yanımda oturuyordu. Ben o dersi üçüncü kez alıyordum, kimse bilmiyor. Ekin bana her hafta çalıştırdı, para almadı. Sadece radyodan bir şarkı istedi. Her gece aynısını.” Sesi yumuşuyor: “Bu bizim sırrımız. Sen de bil.”', 'sarp_bulusma'],
      [N, 'Gece 214’te Ekin’in yatağında kimse yok ve bu oda ilk kez bu kadar geniş geliyor.'],
      [N, 'Profesör’ü sabah suladın mı, hatırlamıyorsun. Parmağını toprağına bastırınca nemli olduğunu görüyorsun. Ekin gitmeden sulamış, notu da bu yüzden toprağa gömebilmiş.'],
      [N, 'Masada Ekin’in laptopu kapalı duruyor. Kapağında gözlüklü bir kaktüs çıkartması var, Profesör’ün çizgi film hâli.'],
      [N, 'Laptopun küçük ışığı yanıp sönüyor, şarjı yüzde dört. Hiç düşünmeden, sırf kapanmasın diye fişe takıyorsun.'],
      [N, 'Şarj olmaya başladığı an ekran kendiliğinden aydınlanıyor. Kilit ekranı yok, Ekin hiç şifre koymamış. Masaüstünde, bilgisayardan bağlanan türden bir mesajlaşma uygulaması açık kalmış.'],
      [N, 'Ve küçük, yumuşak bir ding sesiyle bir bildirim düşüyor. Odanın sessizliğinde bir zil gibi çalıyor.'],
      [N, 'Gönderen “Babam.” Profil fotoğrafında bir bahçe, bir domates fidesi ve fidenin yanında güneşte kısılmış bir göz var.'],
      [N, '“Yavrum, cumartesi geliyorum. Doğum gününe. Annen pastayı kendi eliyle yaptı, hastaneden beri ilk kez mutfağa girdi. Biletimi aldım. Burslu evladımı göreceğim. Bütün köy seninle gurur duyuyor. Telefonun neden kapalı?”'],
      [N, 'Altında bir pasta fotoğrafı var, üstünde harfleri biraz kaymış bir krema yazısı: “Doktor Ekin’e.” Doktor kelimesinin D’si kocaman, sonraki harfler küçülerek gidiyor, sanki yazanın eli yorulmuş.'],
      [N, 'Doktor. Ekin Moleküler Biyoloji okuyor, ya da okuyordu, ya da okuyor mu?'],
      [N, 'Yukarı kaydırmıyorsun, ama ekranda görünen son birkaç mesaj zaten yetiyor. Ekin’in yazdığı “Burs yattı baba, yolladım” bir hafta önce. Ondan önce de aynısı, ondan önce de.'],
      [N, 'Hep aynı cümle, hep aynı saat, pazar akşamı sekizi on geçe. Babanın cevapları değişiyor, bir dua, bir domates fotoğrafı, bir “Annen bugün iyiydi”. Ama Ekin’in cümlesi hiç değişmiyor.'],
      [N, 'Bir mesaj daha düşüyor, “Yavrum?”, sonra “Ekin?”, sonra yalnızca bir soru işareti. Babanın parmakları şu anda bir bahçede ya da bir otobüs terminalinde, telefonun başında bekliyor.'],
      [N, 'Ekranın altında bir imleç yanıp sönüyor ve mesaj kutusu boş. Ekin’in hesabından, Ekin’in adıyla yazabilirsin. Ne yapacaksın?']],
      ipucu: 'Bir babanın sorusu ekranda duruyor. Ekin “iyi olduğumu söyle” dedi. Ama kimin ağzından?',
      choices: [
        { t: 'Ekin gibi yaz: “İyiyim baba. Telefonum bozuldu. Cumartesi görüşürüz.”', to: 'b7', set: 'baba_yalan', guven: { ekin: +1 } },
        { t: 'Hiçbir şey yazma. Ekranı kapat.', to: 'b7', set: 'baba_sessiz' },
        { t: 'Kendin olarak yaz: “Ben Ekin’in oda arkadaşıyım. Ekin iyi. Size ulaşacak.”', to: 'b7', set: 'baba_dogru', adim: 'o2_not.baba', guven: { ekin: -1 }, toast: 'Mesajın yanında iki mavi tik.' }] },

    b7: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Ekin gibi yazıyorsun: kısa, noktalı, ünlemsiz. Bir dakikada cevap: üç kalp, bir “Allah’a şükür.” Sonra: “Annen sevinçten ağladı. Cumartesi öğlen yurttayım.” Laptopu kapatırken elin titriyor.', 'baba_yalan'],
      [N, 'Ekranı kapatıyorsun. Karanlıkta laptopun ışığı bir kez daha, bir kez daha yanıyor, sonra duruyor. Sessizlik mesajlardan daha gürültülü.', 'baba_sessiz'],
      [N, 'Kendi adınla yazıyorsun. Uzun süre bir şey olmuyor. “Yazıyor” çıkıyor, kayboluyor, yine çıkıyor. Sonunda: “Oda arkadaşı mı? Ekin nerede?” Cevap veremiyorsun.', 'baba_dogru'],
      [N, 'Saat on biri geçiyor. Pencerenin dışındaki bahçe karanlık. Bir sokak lambası, bir bank ve bankta yine Ekin’i bekleyen o kedi.'],
      [N, 'Camda bir tık, sonra bir tık daha. Küçük, sert bir şey cama çarpıyor ve kedi korkuyla banktan atlıyor.'],
      [N, 'Pencereyi açıyorsun. Aşağıda, bahçenin ortasında, sokak lambasının tam altında elinde bir avuç çakılla biri duruyor. Bir tanesini atmak üzereyken seni görüp duruyor.'],
      [N, 'Ilgaz, montunun fermuarı çenesine kadar çekili, başını kaldırmış sana bakıyor. Sekizinci sınıfta, telefonların olmadığı o yıllarda da böyle yapardı. Pencerene çakıl atardı, sen de inerdin.'],
      ['ilgaz', 'Telefonunu açmadın. Altı kere aradım. Sonra düşündüm ki eski usul daha garanti.'],
      [N, 'Alt kattan biri pencereyi açıyor: “Saat kaç kardeşim!” Ilgaz kibarca “Pardon abi” deyip sana dönüyor. Romantik sahne de komşu şikâyetinden muaf değil.'],
      [N, 'Oryantasyon sabahı ona sarıldığın an geliyor aklına, kollarını nereye koyacağını bilemediği o an. Şimdi de bahçenin ortasında, ellerini nereye koyacağını bilmeden duruyor.', 'ilgaz_sarildi'],
      [N, 'Ona göz kulak olmana gerek yok demiştin, yine de gecenin on birinde bir avuç çakılla buraya gelmiş. Büyüdüğünü kabul etmiş ama gitmemiş.', 'ilgaz_soguk'],
      [N, 'Kafede sana bıraktığı kekin son çatalı, boynuna sardığı atkı. Atkının şimdi kimde olduğunu bile bilmiyorsun.', 'kafe_ilgaz'],
      ['ilgaz', 'İn. Beş dakika. Kapı on ikide kapanıyor, biliyorum. On ikiye beş kala yukarıdasın. Söz. Ilgaz sözü. Barış sözünden daha sağlam.'],
      [N, 'Elindeki poşetten buhar tütüyor ve pişmiş mısır kokusu ta yukarıya kadar geliyor. Sokaktaki arabadan almış olmalı.'],
      [N, 'Laptop masada kapalı, babanın mesajı içinde. Kaktüs pervazda, Ilgaz aşağıda. İniyorsun.']],
      next: 'g2grup' },

    b8: { set: 'apartman', mood: 'gece', on: ['ilgaz'], lines: [
      [N, 'Yurdun kapısının önündeki soğuk taş merdivenlerde oturuyorsunuz. Ilgaz montunu çıkarıp altına seriyor, senin altına değil, ikinizin arasına. Mısırı ikiye bölüp büyük yarısını sana veriyor.'],
      [N, 'Nurten Abla danışmanın camından sizi görüyor ve hiçbir şey demiyor. Yalnızca saatine, sonra bulmacasına bakıyor.'],
      ['ilgaz', 'Ekin’i tanımıyorum ama gruptan okudum. Su her şeyi yazıyor. Her şeyi. Bir de... Fısıltı Kutusu’nu inceledim biraz. Merak ettim.'],
      [N, 'Mısırın tanelerini tek tek koparıp yemeden avucunda biriktiriyor. Çocukken de böyle yapardı, sonra hepsini birden ağzına atardı.'],
      ['ilgaz', 'Gönderileri kim atıyorsa kendi telefonundan atıyor. Zamanlayıcı yok. Hepsi tam aynı saatte, ama elle. 03:17. Bir insan her gece o saatte uyanık. Her gece.'],
      [N, 'Bunu söylerken bir an duraklıyor, avucundaki mısır tanelerine bakıyor. Bir şey düşünüyor ve o şeyi söylemiyor.'],
      ['ilgaz', 'Barış her gece üçte pilav yapıyor. Benim laptopumda bir şeyler izliyor. Ama Barış işte. Barış bir mesajı bile düzgün yazamaz, herkezi herkez yazar. Herkez.'],
      [N, 'Kendi şakasına gülüyor, sonra gülüşü yavaşça duruyor ve gözleri seninkilere takılıyor. İkiniz de aynı kelimeyi düşünüyorsunuz, ikiniz de söylemiyorsunuz.'],
      [N, 'Fısıltı Kutusu’na attığın o patates itirafını hatırlıyorsun. Bir saniyede görüldü olmuştu ve tam o an Barış telefonuna bakıp kıkırdamıştı.', 'itiraf_yolladi'],
      ['ilgaz', 'Neyse. Saçmalık. Sen nasılsın? Asıl soru bu. Ekin değil. Sen.'],
      [N, 'Sana dönüyor. Yüzü gölgede, sadece kaşındaki yara izi parlıyor. Yakandaki bir mısır tanesini alıyor, boynuna değmemeye dikkat ederek.'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Yoldan içi aydınlık, boş bir servis otobüsü geçiyor. Şoför radyoyu açmış, Sarp’ın programının tanıtım müziği bir an sokağa taşıp uzaklaşıyor.'],
      ['ilgaz', 'Annen beni dün aradı. Sana sormadan. “Ilgaz, benim çocuk yemek yiyor mu?” dedi. Ben de “Yiyor teyze” dedim. Bilmiyordum. Şimdi mısır yiyorsun, yalan söylememiş oldum.'],
      [N, 'Gülüyorsun, bu sabahtan beri ilk kez, ve ses kendi kulağına yabancı geliyor. Ilgaz gülüşünü duyunca başını öne eğiyor, sanki zor bir sınavı geçmiş gibi.'],
      [N, 'Ilgaz’ın cebinden eski, katlanmış bir kâğıdın köşesi görünüyor. Fark edip geri itiyor. Sen de sormuyorsun. Bu gece herkesin cebinde bir kâğıt var.'],
      [N, 'Kapının camından saat görünüyor: 23:47, yani on üç dakika.'],
      [N, 'Kılıfın arkasındaki not, laptoptaki pasta, turnikedeki 04:12 ve müdürün kırk iki kişilik listesi. Hepsi senin içinde, ve Ilgaz sana sadece nasıl olduğunu soruyor.'],
      [N, 'Ilgaz bir mısır tanesi parmaklarının arasında, bekliyor. Ne yapacaksın?']],
      ipucu: 'Ilgaz’a ne kadar güvendiğin, bundan sonra yanında kimin olacağını belirler. Ama Ilgaz’ın oda arkadaşı Barış.',
      choices: [
        { t: 'Her şeyi anlat. Notu, mesajı, pastayı. Ona göster.', to: 'b9', set: 'ilgaz_sir', guven: { ilgaz: +1 }, toast: 'Ilgaz notu iki kere okudu.' },
        { t: '“İyiyim. Gerçekten. Sadece uykusuzum.” Mısırı bitir.', to: 'b9', set: 'ilgaz_sakladi' },
        { t: '“Sen bu hesabın kimin olduğunu bulabilir misin? Teknik olarak?”', to: 'b9', set: 'ilgaz_hack', guven: { ilgaz: -1 } }] },

    b9: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Anlatıyorsun, Ilgaz hiç sözünü kesmiyor. Notu iki kere okuyup geri veriyor. “Pastada doktor yazıyor” diyor sadece. Uzun bir sessizlik. “Ekin bir şeyden kaçmıyor. Bir şeyi korumaya çalışıyor.”', 'ilgaz_sir'],
      [N, 'Ilgaz başını sallıyor. İnanmıyor ama ısrar da etmiyor. Mısırın son tanesini ağzına atıp kalkıyor: “Uykusuz olmak bir şey değil. Yalnız olmak bir şey. Ben buradayım.”', 'ilgaz_sakladi'],
      [N, 'Ilgaz’ın yüzü bir an kapanıyor. “Bulabilirim belki. Ama bunu yaparsam ben de onlardan biri olurum. Birinin kim olduğunu zorla açan biri.” Kalkıyor: “Düşüneyim.” Ve bu düşüneyim, açık bir hayır.', 'ilgaz_hack'],
      [N, 'On ikiye iki kala yukarıdasın. Ilgaz sözünü tuttu. Kapı arkanda kapanıyor, turnike bip diyor ve senin adın, senin saatin Nurten Abla’nın ekranına yazılıyor.'],
      [N, '214’te ışığı yakmıyorsun, sokak lambası yetiyor. Ekin’in yatağı, laptopun kapalı kapağı ve Profesör yarı karanlıkta seni izliyor.'],
      [N, 'Yatağa uzanıyorsun ama gözlerin kapanmıyor. Tavandaki fosforlu yıldızların yarısı sönmüş, yarısı yeşil.'],
      [N, 'İlk kez Ekin’in yatağının ucuna oturuyorsun. Seninkinden daha sert. Yastığın altına bir şey sıkıştırılmış mı diye bakmak istiyorsun, ama bakmıyorsun.'],
      [N, 'Pervazda, Profesör’ün yanında daha önce fark etmediğin küçük bir taş var. Düz, gri, deniz kenarından toplanmış. Üstüne kurşun kalemle küçücük bir kelime yazılmış: “Moda.”'],
      [N, 'Taşı avucuna alıyorsun, soğuk. Moda, Kadıköy’ün ucunda, denizin kenarında bir semt. Sen oraya hiç gitmedin, Ekin de hiç bahsetmedi. Taşı tam olduğu yere, aynı açıyla geri koyuyorsun.'],
      [N, 'Gece yarısına çeyrek kala annen: “Uyudun mu? Uyumadın, biliyorum. Yarın Ekin’le sıcak bir şey ye.” “Tamam anne” yazıyorsun. Küçük bir yalan. İlki değil, sonuncusu da olmayacak.'],
      [N, 'Ekin’in radyosunu açıyorsun, doksan sekiz nokta dört. Sarp’ın gece yarısı sesi yumuşak ve yorgun geliyor.'],
      ['sarp', 'Bu gece bir istek almadım. İlk kez. Bir yıldır her gece aynı kişiden aynı istek gelirdi. Bu gece gelmedi. O yüzden ben isteyeceğim. Gece Yarısı Treni. Nerede olursan ol.'],
      [N, 'Şarkı başlıyor. Bir tren sesi, bir piyano, uzaktan gelen bir ses. Ekin bu şarkıyı her gece istemiş. Peki her gece kendisi de dinlemiş mi, yoksa sadece istemiş mi?'],
      [N, 'Saat 03:16 ve neden ekrana baktığını gayet iyi biliyorsun. 03:17.'],
      [N, 'Ekran yanıyor: Fısıltı Kutusu, yeni gönderi, siyah zemin, beyaz harfler.'],
      [N, '“214’ün yenisi bugün yurt müdürüne gitti. Ne anlattı acaba? Arkadaşını mı kurtardı, yatağını mı garantiledi? Herkez merak ediyor.”'],
      [N, 'Müdürün odasında söyledikleri geçiyor aklından. Kaktüs, naneli şeker, aralık kalan kapı. Koridordaki turuncu sandalyelerde kimin oturduğunu ise hatırlamıyorsun.'],
      [N, 'Yorumlar akıyor: “Yatağı kapmış.” “Bence o da biliyordu.” “Oryantasyonda Sarp’la konuşurken gördüm.” Altında Su’nun çektiği oryantasyon fotoğrafın. En azından ağaç güzel çıkmış.'],
      [N, 'Ve gönderinin hemen üstünde küçük bir zarf simgesi yanıp sönmeye başlıyor: Fısıltı Kutusu’ndan sana bir mesaj.'],
      [N, '“Merhaba 214. Senin hikâyeni senden dinlemek isteriz. Yazarsan, kimse bilmeyecek. Yazmazsan, başkaları yazacak. Herkez bir şey biliyor. Sen ne biliyorsun?”'],
      [N, 'Radyoda şarkı bitiyor, Sarp bir şey söylemiyor ve oda sessizliğe gömülüyor. Mesaj ekranda, görüldü işareti senin bakacağın anı bekliyor. Ne yapacaksın?']],
      ipucu: 'Hesap seninle konuşmak istiyor. Susmak, cevap vermek ya da kanıt toplamak. Hepsi onun sana bakışını değiştirir.',
      choices: [
        { t: 'Mesajı açmadan telefonu ters çevir. Görüldü bile atma.', to: 'b10', set: 'dm_sustu', guven: { ekin: +1 } },
        { t: 'Yaz: “Ekin’i bırakın. Asıl kimi saklıyorsunuz, onu yazın.”', to: 'b10', set: 'dm_cevap', guven: { baris: -1 } },
        { t: 'Mesajın ve gönderinin ekran görüntüsünü al, saatleriyle bir klasöre kaydet.', to: 'b10', set: 'dm_ekran', adim: 'o2_not.kanit', toast: 'Klasörün adı: 03:17.' }] },

    b10: { set: 'apartman', mood: 'safak', on: ['nurten'], son: true, lines: [
      [N, 'Telefonu ters çeviriyorsun. Ekranın ışığı çarşafa sızıp sönüyor. Hesap bekliyor, varsın beklesin.', 'dm_sustu'],
      [N, 'Yazıp gönderiyorsun ve mesaj anında görülüyor, saat 03:18. Karşı tarafta biri şu anda uyanık. Cevap gelmiyor, ama “yazıyor” yazısı bir kez belirip kayboluyor.', 'dm_cevap'],
      [N, 'Ekran görüntülerini bir klasöre atıyorsun, adını düşünmeden koyuyorsun: 03:17. İki gönderi, bir mesaj, saatleriyle. İlk gönderide gözüne bir şey takılıyor. Ne olduğunu henüz bilmiyorsun.', 'dm_ekran'],
      [N, 'Sabah olmuş, ne zaman uyuduğunu hatırlamıyorsun. Radyo hâlâ açık, cızırtılı bir sabah programı çalıyor.'],
      [N, 'Kapı çalıyor ve kapıyı çalan Nurten Abla. Bu kattaki hiçbir kapıyı çalmaz, danışmadan telefonla arar. Ama bu sabah elinde bir çay bardağıyla ta yukarı çıkmış.'],
      ['nurten', 'Kalk. Aşağıda müdür bey. Kayıt denetimini öne almışlar. Bugün değil. Cuma. Cuma her odaya bakacaklar.'],
      [N, 'Cuma, yani üç gün sonra. Ekin’in yatağı, kart, öğrenci belgesi, harç dekontu. Hepsi bir anda sıraya giriyor.'],
      [N, 'Nurten Abla çayı sana uzatıp kapının eşiğinden içeri, Ekin’in toplu yatağına ve Profesör’e uzun uzun bakıyor.'],
      ['nurten', 'Bir de... Ekin’in babası aradı. Danışmayı. Sabah altıda. Cumartesi gelecekmiş. Otobüsteymiş. Bana “Burslu evladımın odasını görmek istiyorum” dedi. Ben de “Tabii efendim” dedim.'],
      [N, 'Babaya Ekin gibi yazdığın mesaj geliyor aklına. Kısa, noktalı, “Cumartesi görüşürüz.” Cumartesi gelecek ve Ekin’in yerinde kimse olmayacak.', 'baba_yalan'],
      [N, 'Kendi adınla yazdığın mesajı hatırlıyorsun: “Ekin iyi. Size ulaşacak.” Ekin kimseye ulaşmadı ve baba danışmayı aramış.', 'baba_dogru'],
      [N, 'Laptopu kapatmıştın ve babanın soru işareti ekranda kalmıştı. Şimdi o soru işareti bir otobüsün içinde İstanbul’a doğru geliyor.', 'baba_sessiz'],
      ['nurten', 'Ne diyeceğiz o adama? Bu odada ona ne göstereceğiz?'],
      [N, 'Nurten Abla cevap beklemiyor. Çay bardağını kapının yanına bırakıp merdivenden iniyor, ayak sesleri yavaş, sanki basamakları sayıyor.'],
      [N, 'Kapıyı kapatıp odanın ortasında duruyorsun: Ekin’in yatağı, senin yatağın, iki masa, iki dolap. Cuma günü bu odaya bir dosya, bir kalem ve bir soru işaretiyle üç kişi girecek.'],
      [N, 'Ekin’in dolabını açıyorsun. Kolu sökük lacivert mont hâlâ askıda. Cebinde bir şey hışırdıyor. Elini sokmuyorsun. Henüz.'],
      [N, 'Aynada sarı not ve altında silinmiş “Özür” duruyor, kendi yüzün de hemen yanında. Uykusuz, şişmiş gözler. Gülay Hoca bu yüzü görse mazeret kabul ederdi, belki.'],
      [N, 'Grupta Su’nun mesajı var: “Kayıt denetimi cuma! Herkesin kartı kontrol edilecek! Bu gerçekten çok kritik!” Altında Barış: “Benim kartım yıkandı. Pantolonla. Yine.”'],
      [N, 'Ilgaz gruba “Bu sabah kantinde çorba var. Mercimek. Gelen?” yazıyor ve kimse cevap vermiyor. Sonra yalnızca sana, gruptan ayrı bir mesaj geliyor: “Sen gel. Ben ısmarlıyorum. Mercimek iyi gelir.”'],
      [N, 'Gönderinin altına gece boyunca iki bin yorum daha gelmiş. Biri seni savunuyor, biri suçluyor, biri patlamış mısır resmi atmış. Sayfayı kapatıyorsun. Parmağın hiç sormadan yeniden açıyor.'],
      [N, 'Pervazdaki Profesör’ün toprağı kurumaya başlamış. Bir bardak su, fazla değil, dibine döküyorsun ve su toprağın içindeki küçük bir delikten akıp kayboluyor. Ekin’in notu tam orada duruyordu.'],
      [N, 'Ve grubun altında ayrı bir bildirim var, Sarp’tan, saat 05:40’ta atılmış. Belli ki hiç uyumamış.'],
      [N, '“Ekin’in laptopundaki proje dosyası değil aslında aradığım. Sana bir şey söylemem lazım. Ekin’in neden gittiğini sanırım biliyorum. Ama söylersem ben de yanarım. Kafede. Bugün. Saat beşte.”']],
      gelecek: 'Kayıt denetimi cuma, Ekin’in babası cumartesi. Sarp neyi biliyor ve söylerse neden o da yanacak?' }
  }
};
