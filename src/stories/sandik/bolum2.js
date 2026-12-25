import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 2: "Bir Vesikalık, İki İmza"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Seçim kurulu, Üsküdar çarşısında vesikalık, vapurda ilk konuşma, bakkalda veresiye defteri, Deniz'in lansmanı, gece bostan.
// Büyük kararlar: k2_borc_ode / k2_borc_sildir (b2d, süreli), k2_canli_baba / k2_canli_deniz (b3).
// Sonraki bölümlerin okuduğu küçük bayraklar: masa_yardim, delil yok (kehribar tane bu bölümde bulunur: tane bende).

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 's2_evrak', ad: 'Adaylık dosyası', alt: 'Seçim kurulu kapanmadan babanın dosyasını eksiksiz teslim et.',
      adimlar: [{ id: 'aysen', ad: 'Ayşen Hanım’ı kızdırma' }, { id: 'dosya', ad: 'Belgeleri listedeki sırayla diz' }, { id: 'borc', ad: 'Babanın bakkaldaki borcunu kapat' }], gerek: 2,
      odul: { guven: { baba: +1 }, not: 'Dosya teslim edildi. Baban gömleğinin cebindeki makbuzu iki kez yokluyor.' } }],
  onceki: [
    ['Balkonun altında “Tahsin’e oy!” diye bağırdın. Baban kepçeyi göğsüne bastırdı.', 'k1_aday_destek'],
    ['Babanın ilanını mutfakta konuşmak istedin. Baban “kendi mektubumu yazıyorum” dedi.', 'k1_aday_soru'],
    ['Babanın adaylığını mahallenin önünde şakaya vurdun. Baban gece boyunca kapısını açmadı.', 'k1_aday_saka'],
    ['Annene bu eve kalmaya geldiğini söyledin.', 'k1_donus_kalici'],
    ['Annene en fazla iki ay kalacağını söyledin.', 'k1_donus_gecici'],
    ['Babanın çantasında “Teslim edilmedi” notu düşülmüş bir Tapu Müdürlüğü zarfı gördün.']],
  nodes: {
    g2soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Üsküdar çarşısında küçük bir fotoğrafçının mavi fonunun önünde baban kravatını düzeltiyor. Kravat 1994’ten kalma, bir karış genişliğinde.'],
      [N, 'Fotoğrafçı gözlüğünü indirip “Biraz gülümseyin Tahsin efendi” diyor. Baban gülümsemiyor.'],
      [N, 'Otuz sekiz yıl başkalarının kapısını çaldı. Bugün ilk kez kendi adına bir kapının önünde bekleyecek.'],
      [N, 'Flaş patlıyor. O fotoğraf çekilmeden önce baban bir memurun karşısında iki saat sıra bekleyecek.']],
      next: 'b0' },

    b0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 2 · Bir Vesikalık, İki İmza', on: ['tahsin', 'nuran'], lines: [
      [N, 'Sabah altı. Baban kapının önünde takım elbisesiyle bekliyor; ayakkabılarını gece boyamış.'],
      ['tahsin', 'İlçe seçim kurulu dokuzda açılıyor. Biz sekiz buçukta oradayız.'],
      [N, 'Annen bir dosya uzatıyor: nüfus cüzdanı, ikametgâh ve babanın 1979 tarihli lise diploması. Diplomanın köşesi çay lekeli.'],
      ['nuran', 'İki ay kalacaksan bu iki ayın en zor günü bugün. Babanı yalnız bırakma.', 'k1_donus_gecici'],
      ['nuran', 'Kalacağım dedin. Kalmak böyle günlerde belli olur.', 'k1_donus_kalici'],
      ['tahsin', 'Gelmek zorunda değilsin. Ben dün de tek başımaydım.', 'k1_aday_saka'],
      [N, 'Baban dosyaya bakıyor, sonra sana. Elini uzatmıyor; senin almanı bekliyor.']],
      ipucu: 'Bir dosyayı kimin taşıdığı, o dosyada kimin adının yazdığından önemli olabilir.',
      choices: [
        { t: 'Dosyayı al, koltuğunun altına sıkıştır.', to: 'b0c', set: 'dosya_sen', guven: { baba: +1 } },
        { t: '“Senin dosyan baba. Sen taşı, ben yanındayım.”', to: 'b0c', set: 'dosya_baba', guven: { anne: +1 } }] },

    b0c: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Yokuşu inerken Hayriye Teyze’nin penceresinden iple bir sepet sarkıyor. Sepetin içinde mavi bir nazar boncuğu ve bir not var.'],
      ['hayriye', 'Tahsin’e tak onu. Cevdet’in gözü kötüdür, on sekiz yıldır bakıyorum.'],
      [N, 'Baban boncuğa bakıp başını iki yana sallıyor. “Ben postacıyım” diyor, “postacıya nazar değmez.”']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Teyze, ayıp!', y: 0, cevap: 'Ayıp değil, tecrübe.' }, { t: 'Sağ olun.', y: 1 }] }],
      ipucu: 'Hayriye Teyze kimin yakasında ne gördüğünü unutmaz.',
      choices: [
        { t: 'Boncuğu babanın yakasına iğnele.', to: 'b0b', set: 'nazar_yaka', guven: { oy: +1, baba: -1 } },
        { t: 'Boncuğu kendi cebine koy. Teyzeye el salla.', to: 'b0b', set: 'nazar_cep', guven: { baba: +1 } }] },

    b0b: { set: 'sokak', on: ['tahsin', 'semih'], lines: [
      [N, 'Fırıncı Hamdi kapıda size bir simit uzatıyor. Simidin üstüne kürdanla kâğıttan bir bayrak dikmiş, kalemle “TAHSİN” yazmış.'],
      [N, 'Üsküdar otobüsünde bir teyze babanı tanıyor ve telefonunu çıkarıp balkon videosunu açıyor.'],
      ['semih', 'Amca, bu teyze seni tanıdı! Bir selfie, hadi. Kampanya bu.'],
      [N, 'Semih nereden çıktığı belli olmadan arka koltuktan uzanıyor. Okulu kırmış, belli ki.'],
      ['tahsin', 'Semih, okul? Saat sekiz.'],
      ['semih', 'Amca bugün tarih yazılıyor. Okulda tarih okunuyor, burada yazılıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Çek bakalım.', y: 1, cevap: 'Gülümse amca, gülümse!' }, { t: 'Semih, okul!', y: 0, cevap: 'Abi sen de kırardın.' }] }],
      next: 'b0x' },

    b0x: { set: 'sokak', on: ['semih', 'tahsin'], lines: [
      [N, 'Otobüs Üsküdar’a girerken Semih’in telefonu titriyor. Ekranda “Annem” yazıyor. Semih telefonu sana uzatıyor.'],
      ['semih', 'Abi sen aç. Sen büyüksün, sana kızmaz.'],
      [N, 'Hoparlörden bir kadın sesi taşıyor: “Semih! Okuldan aradılar, neredesin sen?” Baban camdan dışarı bakıyor, gülmemek için bıyığını tutuyor.']],
      ipucu: 'Semih’in annesi bu kampanyanın en sessiz seçmeni olabilir. Ona bugün ne söylediğin akşam belli olur.',
      choices: [
        { t: '“Yengeciğim, Semih bizimle. Kurula gidiyoruz, öğlen okulda olur.”', to: 'b1', set: 'semih_dogru' },
        { t: '“Semih kim? Yanlış numara.”', to: 'b1', set: 'semih_yalan' },
        { t: 'Telefonu Semih’e geri ver: “Kendi annene kendin anlat.”', to: 'b1', set: 'semih_kendin', guven: { baba: +1 } }] },

    b1: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Üsküdar İlçe Seçim Kurulu’nda numaratörden kırk yedi numarayı alıyorsunuz. Ekranda on iki yazıyor.'],
      [N, 'İki saat sonra masanın karşısındasınız. Ayşen Hanım kırklarında, gözlüklü, önünde bir termos ıhlamur var. Dosyayı açıp vesikalığa bakıyor.'],
      ['aysen', 'Tahsin Bey, bu fotoğraf kaç yılından?'],
      ['tahsin', 'Seksen yedi. Ama yüzüm aynı.'],
      ['aysen', 'Son altı ay içinde çekilmiş olacak. Yüz aynı olsa da yönetmelik aynı değil.'],
      [N, 'Arkanızda sıra uzuyor. Baban fotoğrafa uzun uzun bakıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Baba!', y: 0, cevap: 'Ne var? Doğru söylüyorum.' }, { t: '(gülme)', y: 1 }] }],
      ipucu: 'Ayşen Hanım bütün gün aynı soruyu soruyor. Ona nasıl davrandığını hatırlayacak.',
      choices: [
        { t: '“Haklısınız. Bir saate yenisiyle geliyoruz, kolay gelsin.”', to: 'b1b', set: 'aysen_sabir', guven: { oy: +1 }, adim: 's2_evrak.aysen' },
        { t: '“Hanımefendi, iki saat bekledik. Fotoğrafı sonra eklesek?”', to: 'b1b', set: 'aysen_israr', guven: { baba: +1 } }] },

    b1b: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Ayşen Hanım bir an gözlüğünün üstünden bakıyor, sonra numaratörün yanına küçük bir kâğıt koyuyor: “Kırk yedi, öncelikli.”', 'aysen_sabir'],
      ['aysen', 'Yönetmelik sonra eklemez. Bir saat sonra kırk yedi numarayı yeniden alırsınız.', 'aysen_israr'],
      [N, 'Koridorda baban sandalyeye çöküp cüzdanındaki 1987 fotoğrafını çıkarıyor. Kenarı makasla düzgünce kesilmiş.'],
      ['tahsin', 'Bunu annen çekmişti, nikâhtan önce, bir parkta. Vesikalık değil aslında. Kenarını ben kestim.'],
      [N, 'Ayşen Hanım dosyadan bir kâğıt daha çıkarıyor. İkametgâh eski tarihliymiş; e-Devlet’ten yenisi lazım.']],
      next: 'b1d' },

    b1d: { set: 'resmi_daire', on: ['tahsin', 'aysen'], lines: [
      [N, 'Baban cüzdanından katlanmış, sararmış bir kâğıt çıkarıyor. Açıyor, boş. Arkasını çeviriyor, arkası da boş.'],
      ['tahsin', 'Şifreyi annene verdim. Annen de bir yere yazdı. O yeri de bana söylemedi.'],
      ['aysen', 'Beş dakikada getirirseniz sıranızı tutarım. Beş dakika.'],
      [N, 'Telefonda annenin numarası var. Senin telefonunda da kendi e-Devlet şifren kayıtlı; babanınkine girmek için onun telefonuna kod gelecek.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Baba ya!', y: 0, cevap: 'Ne yapayım, annen saklar.' }, { t: 'Tipik.', y: 1, ifade: 'gulumse' }] }],
      ipucu: 'Annen her şeyi bir yere yazar. Bulmak başka iş.',
      choices: [
        { t: 'Anneni ara, hoparlörü aç.', to: 'b1e', set: 'sifre_anne', guven: { anne: +1 } },
        { t: 'Babanın telefonunu al, kodu kendin gir.', to: 'b1e', set: 'sifre_sen', guven: { baba: +1 } }] },

    b1e: { set: 'resmi_daire', on: ['tahsin', 'aysen'], lines: [
      [N, 'Annen telefonu ilk çalışta açıyor. “Buzdolabının üstünde, şeker kavanozunun altında” diyor. “Şifre Nuran altmış iki. Herkes duydu mu?” Koridor duydu.', 'sifre_anne'],
      [N, 'Kod geliyor, giriyorsun. Babanın telefonunda tek bir uygulama yüklü: bir hava durumu. Baban ekranın üstünden “Ne yaptın?” diye bakıyor.', 'sifre_sen'],
      [N, 'İkametgâh çıkıyor. Ayşen Hanım kâğıdı alırken ilk kez gülümsüyor, çabuk geçen bir gülümseme.'],
      [N, 'Yan sandalyede doksan yaşında bir amca oturuyor, Beylerbeyi’nden. Babana dönüp eğiliyor.']],
      next: 'b1c' },

    b1c: { set: 'resmi_daire', on: ['tahsin'], lines: [
      [N, 'Amca yedinci kez aday olduğunu söylüyor. Hiç kazanmamış. “Bu sefer kazanırım” diyor, “rakibim öldü.”'],
      ['tahsin', 'Başınız sağ olsun. Sırrınız ne peki, yedi kere?'],
      [N, 'Amca bastonunu iki dizinin arasına alıp gülüyor. “Her seferinde biri bana oy verdi” diyor. “O biri için girerim.”'],
      [N, 'Sonra sana dönüyor. “Sen kimin nesisin?” diye soruyor.']],
      ipucu: 'Yedi kere kaybetmiş bir adam neyi bilir?',
      choices: [
        { t: '“Oğluyum, kızıyım… çocuğuyum işte. Kampanya müdürüyüm.”', to: 'b1f', set: 'amca_muduru', guven: { baba: +1 } },
        { t: '“Kimin nesi olduğum önemli değil amca. Sizin o biri kimdi?”', to: 'b1g', set: 'amca_sor', guven: { oy: +1 } }] },

    b1g: { set: 'resmi_daire', on: ['tahsin'], lines: [
      [N, 'Amca bir süre susuyor. “Hanımım” diyor. “Altı seçim bana oy verdi. Yedincide yoktu. Bu sefer ben ona veriyorum.”'],
      [N, 'Baban amcanın elini tutuyor. Koridordaki numaratör kırk yediyi gösteriyor ama baban hemen kalkmıyor.']],
      next: 'b1f' },

    b1f: { set: 'sokak', on: ['tahsin', 'semih'], lines: [
      [N, 'Çarşıda Semih telefonunu mikrofon gibi uzatıp yoldan geçen birini durduruyor: “Bu amcayı tanıyor musunuz?”'],
      [N, 'Adam babana bakıp “Tanımıyorum” diyor. İkinci kadın “Postacı” diyor ve geçip gidiyor. Üçüncüsü babana sarılıyor.'],
      [N, 'Fotoğrafçının vitrininde yirmi yıllık kareler var. Birinde genç bir postacı bisikletinin yanında duruyor.'],
      ['tahsin', 'Bu benim. Doksan iki. Bağlarbaşı’nda.'],
      [N, 'Fotoğrafçı babanı tanıyor ve mavi fonun önüne bir tabure çekiyor. Baban taburede kaskatı oturuyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Yakışıklıymışsın.', y: 1, cevap: 'Hâlâ öyleyim.' }, { t: '(fotoğrafı çek)', y: 0 }] }],
      ipucu: 'Bu fotoğraf otuz gün boyunca her duvarda olacak.',
      choices: [
        { t: '“Ciddi olsun. Babam ciddi bir adamdır.”', to: 'b2b', set: 'foto_ciddi', guven: { baba: +1 } },
        { t: 'Fotoğrafçının arkasına geç, annenin gözleme tarifini fısılda. Gülsün.', to: 'b2b', set: 'foto_gulen', guven: { oy: +1 } }] },

    b2b: { set: 'sokak', on: ['tahsin', 'semih'], lines: [
      [N, 'Baban kaşlarını çatıp objektife bakıyor. Fotoğrafta otuz sekiz yılın bütün ciddiyeti var.', 'foto_ciddi'],
      [N, '“Bir kilo un, iki yumurta, bir avuç kıskançlık” diye fısıldıyorsun. Baban kahkahayı basıyor ve flaş tam o anda patlıyor.', 'foto_gulen'],
      [N, 'Semih fotoğrafı telefonla çekip arkasına mor bir fon koyuyor, üstüne de bir yazı ekliyor: “Tahsin · Kapını Bilen Muhtar.”'],
      ['semih', 'Slogan bu. Bedava. Bütün gece düşündüm.']],
      next: 'b2l' },

    b2l: { set: 'resmi_daire', on: ['semih', 'tahsin'], lines: [
      [N, 'Kurula döndüğünüzde koridorun panosunda seçmen listeleri asılı. Semih Kuzguncuk sayfasını bulup parmağıyla aşağı iniyor.'],
      ['semih', 'Bak, herkes burada. Hayriye Teyze, Hamdi abi, Necati amca. Sen de varsın, yeni eklenmişsin.'],
      [N, 'Baban listeye gözlüğünü takarak bakıyor. Bir adreste duruyor, sonra bir sonrakinde, sonra yine aynı adreste.'],
      ['tahsin', 'Cevdet Market’in üstünde tek bir oda var. Bu kadar insan orada oturmaz.'],
      [N, 'Arkadan Ayşen Hanım kırk yedi numarayı okuyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ben de mi?', y: 0, cevap: 'Sen de. Hoş geldin seçmen.' }, { t: 'Göster.', y: 1 }] }],
      ipucu: 'Bir postacı bir adresi yanlış görmez.',
      choices: [
        { t: 'Sayfanın fotoğrafını çek. Sonra bakarsın.', to: 'g2sira', set: 'liste_foto', guven: { baba: +1 } },
        { t: '“Sonra baba, sıra bizde.” Dosyayı kap, masaya yürü.', to: 'g2sira', set: 'liste_gec', guven: { oy: +1 } }] },

    g2sira: { set: 'resmi_daire', on: ['tahsin', 'aysen'], lines: [
      [N, 'Ayşen Hanım’ın camına bir liste bantlanmış: dilekçe, kimlik fotokopisi, iki vesikalık, güncel ikametgâh, adli sicil kaydı. Bu sırayla.'],
      ['tahsin', 'Ben otuz sekiz yıl zarf dağıttım, bir kere sırasını karıştırmadım. Hadi bakalım kampanya müdürü.']],
      ipucu: 'Camdaki liste ne diyorsa o. Ayşen Hanım sırası karışık dosyayı geri verir.',
      oyun: { tur: 'sira', soru: 'Dosyayı camdaki listeye göre diz.', hata: 3,
        kartlar: ['Dilekçe', 'Kimlik fotokopisi', 'İki vesikalık', 'Güncel ikametgâh', 'Adli sicil kaydı'],
        sonucMetni: { dogru: 'Ayşen Hanım dosyayı kapatıp mühürlüyor. Baban mühür sesini duyunca gözlerini kapatıyor.', yanlis: 'Ayşen Hanım belgeleri kendisi diziyor. Bir şey demiyor, iç çekiyor.' } },
      choices: [
        { t: 'Dosyayı listedeki sırayla dizdin.', to: 'b2k', sonuc: 'dogru', adim: 's2_evrak.dosya', set: 'g2_dosya_tam', guven: { baba: +1 } },
        { t: 'Dosyanın sırası karıştı.', to: 'b2k', set: 'g2_dosya_karisik' }] },

    b2k: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Kurulun kapısında lacivert takımlı, kulağı kablosuz kulaklıklı bir adamla çarpışıyorsunuz. Elindeki dosya yere düşüyor.'],
      [N, 'Dosyanın etiketinde “Cevdet · Kuzguncuk · Muhtar Adaylığı” yazıyor. Köşesinde küçük bir logo var: bir ev ve bir vinç.'],
      [N, 'Adam dosyayı yerden alıp tozunu silkeliyor. Babanı tepeden tırnağa süzüp gülümsüyor.'],
      [N, '“Kolay gelsin Tahsin Bey” diyor. Babanın adını biliyor.']],
      ipucu: 'Lacivert takımlı adam Cevdet’in dosyasını neden taşıyor?',
      choices: [
        { t: '“Kolay gelsin. Cevdet Bey’e selam söyleyin, dosyası sizde kalmasın.”', to: 'b2c', set: 'lacivert_igne', guven: { baba: +1 } },
        { t: 'Bir şey deme. Logoyu aklına yaz.', to: 'b2c', set: 'lacivert_sus', guven: { oy: +1 } }] },

    b2c: { set: 'vapur', on: ['tahsin', 'semih'], lines: [
      [N, 'Adamın gülümsemesi bir an donuyor, sonra çabucak yerine geliyor. Hiçbir şey demeden merdivenleri inip gidiyor.', 'lacivert_igne'],
      [N, 'Adam merdivenleri inerken telefonunu kulağına götürüyor. “Postacı dosyasını verdi” dediğini duyuyorsun.', 'lacivert_sus'],
      [N, 'Dönüşte vapura biniyorsunuz. Baban yarısını martılara atacağı simidi ikiye bölmüş ama atmıyor, elinde tutuyor.'],
      [N, 'Vapur Kuzguncuk’a yaklaşırken birden ayağa kalkıp boğazını iki kez temizliyor. Salondaki herkes başını telefonundan kaldırıyor.'],
      ['tahsin', 'Değerli yolcular. Ben Tahsin. Kuzguncuk muhtar adayıyım. Beş dakikanızı alacağım.'],
      [N, 'Kimse bir şey demiyor. Bir teyze örgüsünü bırakıyor; çay ocağından bardak sesi kesiliyor.']],
      ipucu: 'Vapurda kimse oy vermez. Ama vapurda konuşan adamı herkes hatırlar.',
      choices: [
        { t: 'Kalk, yanında dur: “Beş dakika verin, karşıda indiriyoruz!”', to: 'b2h', set: 'vapur_prova', guven: { baba: +1 } },
        { t: 'Kolundan hafifçe çek: “Baba, oturalım. Burası Kuzguncuk değil.”', to: 'b2h', set: 'vapur_otur', guven: { anne: +1, baba: -1 } }] },

    b2h: { set: 'vapur', on: ['tahsin', 'semih'], lines: [
      [N, 'Baban konuşuyor. Kapıları, mektupları, bostanı anlatıyor. Sonunda örgüsünü bırakan teyze alkışlıyor, iki kişi de ona katılıyor.', 'vapur_prova'],
      [N, 'Baban oturuyor, ama gözlerini kıyıdan ayırmıyor. Semih kayıt tuşuna basmış, bastığını unutmuş.', 'vapur_otur'],
      [N, 'Vapur yanaşıyor. Baban dosyanın makbuzunu gömleğinin cebinden çıkarıp bir daha okuyor, sonra cebine geri koyuyor.']],
      next: 'b2i' },

    b2i: { set: 'iskele', on: ['tahsin', 'semih'], lines: [
      [N, 'İskelede taşınma günü kolilerini taşıyan üç çocuk sizi bekliyor. Ortadaki, kısa boylu ve sert bakışlı olanı, elinde bir kâğıt tutuyor.'],
      [N, 'Kâğıtta kurşun kalemle yazılmış bir teklif var: “Afiş ekibi. Yüz afiş, yüz gözleme. Wi-Fi şifresi değişmeyecek.”'],
      ['semih', 'Abi bunlar profesyonel. Geçen sene Cevdet’in afişlerini de bunlar asmış.'],
      [N, 'Kısa boylu çocuk kollarını kavuşturuyor. “Cevdet amca para verdi” diyor. “Gözleme daha iyi.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Cevdet’in mi?', y: 0, cevap: 'Para veren herkesin.' }, { t: 'Haha, iyiymiş.', y: 1 }] }],
      ipucu: 'Bir afiş ekibinin sadakati gözlemeye bağlıdır.',
      choices: [
        { t: 'Elini uzat: “Anlaştık. Gözlemeler annemden.”', to: 'b2d', set: 'afis_cocuk', guven: { anne: -1, oy: +1 } },
        { t: '“Okulunuz yok mu sizin? Önce ödev, sonra afiş.”', to: 'b2d', set: 'afis_cocuk_ret', guven: { baba: +1 } }] },

    b2d: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], sure: 9, soru: 'Cevdet defteri açtı. Ne yapacaksın?', lines: [
      [N, 'Akşamüstü ekmek almak için bakkala giriyorsunuz. Tezgâhta iki müşteri var; Cevdet seni görünce gülümsüyor.'],
      ['cevdet', 'Tahsin! Adaylığın hayırlı olsun. Bir şey göstereyim, çok güleceksin.'],
      [N, 'Tezgâhın altından kalın, sararmış bir veresiye defteri çıkarıyor. Bir sayfayı açıp müşterilere çeviriyor.'],
      ['cevdet', 'Bakın. Doksan dört, Tahsin. Bir tüp, bir tencere, iki aylık ekmek. Hiç kapanmamış. Bugünün parasıyla epey eder.'],
      ['cevdet', 'Silelim gitsin. Adaylık hediyem olsun. Komşuluk böyle günler içindir.'],
      [N, 'Müşteriler gülümsüyor. Babanın yüzü kızarıyor; eli cebine gidiyor ama cüzdanı orada değil, evde unutmuş.']],
      ipucu: 'Bir borcu ödemek de silinmesine izin vermek de bütün mahallenin ağzına düşer.',
      choices: [
        { t: 'Cüzdanını çıkar: “Babam öder. Bugünün parasıyla. Silmeyin.”', to: 'b2e', set: 'k2_borc_ode', guven: { baba: +1, oy: +1 }, adim: 's2_evrak.borc',
          buyuk: 'Babanın otuz yıllık veresiyesini bugünün parasıyla kapattın.' },
        { t: 'Bir şey deme. Babana bak.', to: 'b2e', set: 'k2_borc_sildir', guven: { oy: -1, cevdet: +1 }, varsayilan: true,
          buyuk: 'Cevdet babanın borcunu herkesin önünde sildi; sen sustun.' }] },

    b2e: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Parayı sayıp tezgâha koyuyorsun. Cevdet bir an duraksıyor, sonra sayfaya “kapandı” yazıp imzalıyor. Baban kapıda dikleşmiş duruyor.', 'k2_borc_ode'],
      ['tahsin', 'Borcu borç bilmeyene muhtarlık emanet edilmez. Sağ ol evlat.', 'k2_borc_ode'],
      [N, 'Cevdet sayfayı yırtıp buruşturuyor ve “geçmiş olsun” diyor. Baban teşekkür etmiyor, gözünü yerden kaldırmıyor.', 'k2_borc_sildir'],
      [N, 'Arka kapıdan kapüşonlu bir genç kucağında koliyle giriyor. Cevdet ona sert bir sesle “Depoya, yukarı” diyor; genç sana bakmadan merdivene yöneliyor.']],
      next: 'b2j' },

    b2j: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      ['cevdet', 'Yeğenim Selçuk. Yukarıda kalıyor, depoyu da o bekliyor. Utangaçtır.'],
      [N, 'Selçuk merdivenin başında bir an duruyor. Koli ağır; içinde şişeler tıngırdıyor.'],
      [N, 'Kapıda Hayriye Teyze duruyor, her şeyi görmüş. Telefonunu çıkarıp mahalle grubuna yazmaya başlıyor.']],
      ipucu: 'Bir bakkalın yukarısında kim oturur?',
      choices: [
        { t: 'Selçuk’a seslen: “Kolay gelsin. Ben de yeni geldim, tanışırız.”', to: 'b2g0', set: 'selcuk_tanis', guven: { cevdet: +1 } },
        { t: 'Bir şey deme. Babanın koluna girip çık.', to: 'b2g0', set: 'selcuk_gec', guven: { baba: +1 } }] },

    b2g0: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Selçuk merdivende dönüp sana başıyla kısa bir selam veriyor. Cevdet bunu görünce tespihini tezgâha bırakıyor.', 'selcuk_tanis'],
      [N, 'Grupta Hayriye Teyze’nin mesajı duruyor: “Tahsin’in çocuğu veresiyeyi kapattı. Kuruşu kuruşuna.”', 'k2_borc_ode'],
      [N, 'Grupta Hayriye Teyze’nin mesajı duruyor: “Cevdet Tahsin’in borcunu sildi. Ne cömert adam.” Altına üç kişi alkış koymuş.', 'k2_borc_sildir']],
      next: 'b2g' },

    b2g: { set: 'kuzguncuk', on: ['nuran', 'tahsin'], lines: [
      [N, 'Balkonda annen dört vesikalığı masaya iskambil gibi diziyor. Sonra kendi cüzdanından 1987’nin fotoğrafını çıkarıyor.'],
      ['nuran', 'Bunu ben de saklamışım. Sen kenarını kestin Tahsin, ben kesmedim. Bak, yanında ben varım.'],
      [N, 'Baban fotoğrafa uzun süre bakıyor. Sonra annenin elini, kimse görmesin diye masanın altından tutuyor.'],
      [N, 'Annen vesikalıkları toplarken mutfağa bakıyor. “Çocuklara yüz gözleme mi dedin?” diyor. “O kadar un evde yok. Hamdi’ye haber ver.”', 'afis_cocuk'],
      [N, 'Kapının altına kareli defterden koparılmış bir kâğıt sıkıştırılmış: “Ödev bitti. Teklif hâlâ geçerli. Afiş Ekibi.”', 'afis_cocuk_ret']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Anne…', y: 1, cevap: 'Ne var? Ben de gençtim.' }, { t: '(sessizce izle)', y: 0 }] }],
      next: 'g2deniz' },

    g2deniz: { set: 'kuzguncuk', on: ['nuran'], lines: [
      [N, 'Telefonun titriyor. Profil fotoğrafında iskele, gün batımı ve bir kahve bardağı var. Deniz.']],
      ipucu: 'Deniz rakip ama düşman değil. Henüz.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz özelden yazıyor.', akis: [
        ['deniz', 'selam kampanya müdürü :)'],
        ['deniz', 'babanın vapur videosunu izledim. çok samimi'],
        ['deniz', 'bu akşam rota coffee’de adaylık lansmanım var. gelmez misin?'],
        { secenek: [
          { t: 'Rakip lansmanına mı? Cesursun.', y: 1, cevap: [['deniz', 'rakip değil, komşu. kuzguncuk küçük'], ['deniz', 'yulaf sütü bende']] },
          { t: 'Gelirim. Ama babamı da getiririm.', y: 0, cevap: [['deniz', 'getir! tahsin amca içerik altını']] },
          { t: 'Kahveyle oy toplanmaz.', y: -1, cevap: [['deniz', 'gelince görürsün. sekizde']] }] },
        ['deniz', 'bir de… o martı videosu için özür dilerim. iznini sormadım'],
        { secenek: [
          { t: 'Sorun değil. Martı da şikâyet etmedi.', y: 1, cevap: [['deniz', 'haha. sekizde görüşürüz']] },
          { t: 'Babama söyle, bana değil.', y: 0, cevap: [['deniz', 'haklısın. söylerim']] }] }],
        sonucMetni: { iyi: 'Deniz bir martı çıkartması gönderiyor.', orta: 'Deniz konumu atıyor: Rota Coffee, saat sekiz.', kotu: 'Deniz yalnızca “sekiz” yazıyor.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'b3', sonuc: 'iyi', set: 'g2_deniz_iyi', guven: { deniz: +1 } },
        { t: 'Deniz’e kısa cevap verdin.', to: 'b3', set: 'g2_deniz_kisa' }] },

    b3: { set: 'kafe', mood: 'gece', on: ['deniz', 'cevdet'], soru: 'Deniz kamerayı sana çevirdi. Ne diyeceksin?', lines: [
      [N, 'Rota Coffee’nin beyaz duvarlarında bitkiler sarkıyor, köşede bir neon yanıyor: “Kuzguncuk’u Kuzguncuklulara.” İçerisi gençlerle dolu.'],
      [N, 'Deniz bir masanın üstüne çıkmış. Afişlerinde fotoğraf yok, yalnızca bir QR kod var: “Okut, fikrini söyle.”'],
      ['deniz', 'Kuzguncuk’un QR kodlu çöp kutularına, bisiklet yollarına ve şeffaf bir muhtarlığa ihtiyacı var!'],
      [N, 'Canlı yayındaki telefonunu bir anda sana çeviriyor. Ekranın köşesinde iki bin kişi izliyor.'],
      ['deniz', 'Bakın kim gelmiş! Tahsin amcanın kampanya müdürü. Söyle, Kuzguncuk’un genç bir muhtara ihtiyacı yok mu?'],
      [N, 'Kalabalık sana dönüyor. Kapının yanında Cevdet, elinde yarısı dolu bir kahve bardağıyla seni izliyor.']],
      ipucu: 'Canlı yayında söylenen cümle silinmez. Baban da izliyor olabilir.',
      choices: [
        { t: '“Kuzguncuk’un kapısını bilen bir muhtara ihtiyacı var. Yaşı fark etmez.”', to: 'b3a', set: 'k2_canli_baba', guven: { oy: +1, deniz: -1 },
          buyuk: 'Deniz’in canlı yayınında babanı savundun.' },
        { t: '“Belki var. Ama önce bir kahve, sonra kavga.”', to: 'b3a', set: 'k2_canli_deniz', guven: { deniz: +2, baba: -1 },
          buyuk: 'Deniz’in canlı yayınında ona hak verdin; baban da izliyordu.' }] },

    b3a: { set: 'kafe', mood: 'gece', on: ['deniz', 'cevdet'], lines: [
      [N, 'Kafede alkış kopuyor. Deniz gülümsüyor ama gözleri bir an kısılıyor. “Bunu da kaydettim” diyor.', 'k2_canli_baba'],
      [N, 'Deniz kahkahayı basıp telefonu indiriyor. Telefonun titriyor; babandan tek kelimelik bir mesaj: “İzledim.”', 'k2_canli_deniz']],
      next: 'b3b' },

    b3b: { set: 'kafe', mood: 'gece', on: ['deniz', 'cevdet', 'hayriye'], lines: [
      ['cevdet', 'Gençler, kahveniz güzel. Ama Kuzguncuk’ta oy çayla verilir, bakkalda, veresiye defterinde.'],
      [N, 'Cevdet kahvesini yarısı dolu hâlde çöpe atıp çıkıyor. Kapıda Hayriye Teyze’yle karşılaşıyor ve ona yol veriyor.'],
      ['hayriye', 'QR kod mu bu? Ben okutamam. Bana kâğıda yaz kızım, ben okurum.'],
      [N, 'Deniz bir an duruyor, sonra peçeteye elle bir şeyler yazıp Hayriye Teyze’ye uzatıyor. Hayriye Teyze peçeteyi katlayıp çantasına koyuyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haklısınız teyze.', y: 1, cevap: 'Tabii haklıyım.' }, { t: '(gül)', y: 0 }] }],
      next: 'b3d' },

    b3d: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Lansman dağılırken Deniz seni tezgâhın arkasına çağırıyor. Barista bardağına adını yazmış: “Tahsin’in çocuğu.”'],
      ['deniz', 'Bir şey soracağım, rakip olarak değil. Bu sabah bir e-posta geldi. Kuzguncuk Yapı kampanyama sponsor olmak istiyor.'],
      [N, 'Telefonu uzatıyor. E-postanın altında bir imza var: Murat Kaya, Genel Müdür. Logoda bir ev ve bir vinç.'],
      ['deniz', 'Kafemin kirası iki ay gecikti. Bu parayla hem kampanya döner hem kafe. Sence alayım mı?'],
      [N, 'Bugün kurulun kapısında aynı logoyu bir dosyanın köşesinde görmüştün.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sor bakalım.', y: 1, cevap: 'Dürüst ol ama.' }, { t: 'Neden ben?', y: 0, cevap: 'Çünkü sen bana yalan söylemezsin. Henüz.' }] }],
      ipucu: 'Bir rakibe verilen dürüst cevap, bir dosta verilenden ağırdır.',
      choices: [
        { t: '“Alma. O logoyu bugün Cevdet’in dosyasında gördüm.”', to: 'b3f', set: 'deniz_sponsor_ret', guven: { deniz: +1 } },
        { t: '“Para paradır. Al, kafeni kurtar.”', to: 'b3f', set: 'deniz_sponsor_al', guven: { deniz: -1, oy: +1 } }] },

    b3f: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz telefonun ekranına uzun uzun bakıyor. Sonra e-postayı arşive kaydırıyor, silmiyor.', 'deniz_sponsor_ret'],
      ['deniz', 'Cevdet’in dosyasında mı? Bunu bana neden söylüyorsun ki? Rakibim değil misin?', 'deniz_sponsor_ret'],
      [N, 'Deniz başını sallıyor. “Haklısın” diyor, ama sesinde bir rahatlama yok. “Herkes bunu söyleyecekti zaten.”', 'deniz_sponsor_al'],
      [N, 'Neon tabelanın fişini kendisi çekiyor. “Kuzguncuk’u Kuzguncuklulara” yazısı karanlıkta griye dönüyor.']],
      next: 'b3c' },

    b3c: { set: 'iskele', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Dönüşte iskelede Oğuz’a rastlıyorsun. Sırtında üç uzun tahta, elinde bir çanta alet var.'],
      ['oguz', 'Rota Coffee’den mi? Üstüne yulaf sütü kokusu sinmiş.'],
      ['oguz', 'Dün delikten geçen sendin. Bu gece bostana bir masa kuracağım. Tahtayı tutacak biri lazım.', 'oguz_yardim'],
      ['oguz', 'Bostana bir masa kuracağım. Yasakmış, biliyorum. Gelme istersen.', 'oguz_laf'],
      [N, 'Tahtaları bankın üstüne bırakıp sana bakıyor. Yokuşun yukarısında annenin mutfak ışığı yanıyor.']],
      ipucu: 'Gece kurulan masa kimin masası olacak?',
      choices: [
        { t: 'Kollarını sıva: “Ver bakalım, tahtayı ben tutarım.”', to: 'b3e', set: 'masa_yardim', guven: { oguz: +1 } },
        { t: '“Annem merak eder. Yarın gelirim.”', to: 'b3g', set: 'masa_yarin', guven: { anne: +1 } }] },

    b3e: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Bostanda Oğuz son çiviyi çakıyor. Masa sallanınca bir bacağının altına taş koyuyor; masa duruyor.'],
      ['oguz', 'Bu bostanda yüz yıldır kimse masa kurmadı. Herkes eğilip çalıştı. Ben dedim ki biri otursun.'],
      [N, 'Bostanın öbür ucunda küçük, beyaz bir fener ışığı yanıp sönüyor. Oğuz başını kaldırınca ışık kayboluyor.'],
      [N, 'Işığın söndüğü yere yürüyorsun. Toprakta delikli, bal rengi bir kehribar tane parlıyor; bir tespihten kopmuş olmalı.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ben otururum.', y: 1, cevap: 'İlk sen otur o zaman.' }, { t: 'Güzel olmuş.', y: 0 }] }],
      next: 'b4' },

    b3g: { set: 'kuzguncuk', mood: 'gece', lines: [
      [N, 'Yokuşu çıkarken bostanın tel örgüsünün dibinde bir şey parlıyor. Eğilip alıyorsun: delikli, bal rengi bir kehribar tane.'],
      [N, 'Bir tespihten kopmuş olmalı. Bostanın içinde, incirin yanında küçük bir fener bir yanıp bir sönüyor.'],
      [N, 'Taneyi cebine koyuyorsun. Kapında sarı bir kâğıt bantlanmış: “Cevdet Market. Seçim haftası veresiyeye yüzde on indirim.”']],
      next: 'b4' },

    b4: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'semih'], lines: [
      [N, 'Gece odanda bilgisayarı açıp bir tablo hazırlıyorsun: bütçe, afiş, gönüllü, oy tahmini. Gönüllü sütunu bomboş.'],
      [N, 'Kapı çalıyor. Annen elinde bir tabak gözlemeyle giriyor, arkasından pencereden Semih tırmanıyor.'],
      ['semih', 'Abi kapı varmış, gördüm. Pencere daha sinematik.'],
      ['nuran', 'Gönüllü sütunu boşmuş. Doldurun beni. Ben ve gözlemem.'],
      ['semih', 'Ben de varım. Video, afiş, rap. Bir de nakarat yazdım: “Kapını bilen adam.”'],
      ['semih', 'Annem öğlen beni okula kendisi götürdü. Ama akşam “Tahsin amcaya selam söyle” dedi. Bu bir onaydır abi.', 'semih_dogru'],
      ['semih', 'Annem numarayı geri aradı abi, sesini tanıdı. Bir ay cezalıyım. Ama pencere ceza sayılmaz.', 'semih_yalan'],
      [N, 'Semih’in koluna annesinin el yazısıyla bir not iğnelenmiş: “Ödev bitmeden afiş yok.” Semih notu gösterip omuz silkiyor.', 'semih_kendin'],
      [N, 'Semih tablonun altına bir satır ekliyor: geçen seçim. Cevdet kırk iki oy farkla kazanmış.'],
      ['semih', 'Kırk iki oy abi. Bir apartman kadar. Nereden bulduysa.', 'liste_foto']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haha, Semih!', y: 1, ifade: 'kahkaha', cevap: 'Bak, beğendin.' }, { t: 'Düşeceksin!', y: 0 }] }],
      ipucu: 'Kampanyayı kimin yöneteceği, nasıl bir kampanya olacağını belirler.',
      choices: [
        { t: '“Semih, sen sosyal medyasın. Video, afiş, ne varsa.”', to: 'b4b', set: 'ekip_semih', guven: { oy: +1 } },
        { t: '“Anne, kampanyanın beyni sensin. Semih de sesimiz.”', to: 'b4b', set: 'ekip_anne', guven: { anne: +2 } }] },

    b4b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], son: true, lines: [
      [N, 'Semih nakaratını pencereden sokağa söylüyor. Karşıdan biri “Yatıyoruz!” diye bağırıyor, sonra ekliyor: “Ama nakarat iyiydi.”', 'ekip_semih'],
      [N, 'Annen bilgisayarı dizine çekip tabloya bir sütun daha ekliyor: “Gözleme.” Altına ilk rakamı yazıyor: yüz.', 'ekip_anne'],
      [N, 'Kapıda pijamalı baban görünüyor. Elinde çantadaki o mavi kapaklı defter var.'],
      ['tahsin', 'Bu benim defterim. Otuz sekiz yıl, her kapı, her ad. Kim nerede oturur, kim taşındı, kim öldü.'],
      ['tahsin', 'Kampanya bununla yapılır. Al. Ama kırmızı kalemle yazılmış sayfayı açma.', 'zarf_sordu'],
      [N, 'Defteri sana uzatıyor ve hiçbir şey demeden yatmaya gidiyor. Cebindeki kehribar taneyle defter yan yana duruyor.']],
      gelecek: 'Afiş gecesi: bir matbaa, bir çuval baba yüzü ve sabaha karşı yokuşta maket bıçaklı üç gölge.' }
  }
};
