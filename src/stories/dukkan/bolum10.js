import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 10 (final): "Kepenk İner mi?"
// 2026-12 yeniden yazım; bu bölüme ilk kez görev ve mini oyunlar eklendi (g10ara, g10kanit). Kanon: docs/DUKKAN_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Mekânlar: sokak (sabah, minibüs, kestirme yol, noterin kapısı), resmi_daire (adliye, noter); sonlar: kafe, sokak, ofis.
// KARAKTERLER: riza, hikmet, cansu, melis, kerem, tuncay, sevgul, emre, anne, ozan.
// Okunan önceki bayraklar: hemen bütün büyük kararlar (k1_..k9_), ozan_dinle, gece_melis / gece_kerem, ve ölçerler.
// Büyük kararlar: k10_durusma_* (j0), k10_son_* (j1, son seçim).

export const cast = {};

export const bolum10 = {
  start: 'j_soguk',
  gorevler: [
    { id: 'd10_kepenk', ad: 'Kepenk iner mi?', alt: 'Dokuzda duruşma, onda noter. İkisine de yetiş ve dükkânın hakkını masaya koy.',
      adimlar: [{ id: 'emanet', ad: 'Adliyenin girişinde kimseyi geride bırakma' }, { id: 'yol', ad: 'Notere zamanında yetiş' }, { id: 'hak', ad: 'Noterde hakkını kanıtla' }], gerek: 2,
      odul: { not: 'Görev tamam: kepenk senin elinde.' } }],
  onceki: [
    ['TostLab gece yarısı mahkemeye gitti. Duruşma sabah dokuzda, noter onda.'],
    ['Son yardımı Tuncay’dan istedin. Kavanozun kapağı açıldı.', 'k9_kampanya_tuncay'],
    ['Annenin evini teminat gösterdin.', 'k9_kampanya_anne'],
    ['Son turu mahalleyle birlikte attın.', 'k9_kampanya_mahalle'],
    ['Son yardımı kimseden istemedin.', 'k9_kampanya_yok'],
    ['Mesajları herkesin önünde okudun.', 'k9_ifsa_yayin'],
    ['Mesajları savcılığa götürdün.', 'k9_ifsa_avukat'],
    ['Mesajları Hikmet Bey’e bıraktın.', 'k9_ifsa_hikmet']],
  nodes: {
    j_soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Çağlayan Adliyesi’nin girişinde bir güvenlik bandı. Bandın üstünden katlanır bir tahta tabure geçiyor.'],
      [N, 'Röntgen ekranının başındaki görevli taburenin içine uzun uzun bakıyor. Arkada yirmi kişilik bir mahalle sırasını bekliyor.'],
      [N, 'Saat sekiz kırk. Duruşmaya yirmi dakika, notere bir saat yirmi dakika var.']],
      next: 'j_a' },

    j_a: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Kepenk İner mi?', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Sabah beş. Hiç uyumadın. Bugün dükkân açılmayacak ama kepengi yine de kaldırıyorsun; bu artık senin alışkanlığın.'],
      [N, 'Kaldırımda Sevgül Teyze taburesinde oturuyor. Yanında bir termos ve iki bardak var. “Kim uyur bu gece?” diyor.'],
      [N, 'Kepengin üstündeki eski tabelaya ilk ışık vuruyor. Yıllar önce düşen i harfi yerinde duruyor.', 'k1_tabela_eski'],
      [N, 'Kepengin üstündeki siyah beyaz logoya ilk ışık vuruyor. Rıza Dayı’nın eski tabelası hâlâ içeride, duvara dayalı.', 'k1_tabela_yeni'],
      ['tuncay', 'Kapıya kâğıt astım: “Kokoreç bugün yok, komşumuz mahkemede.” Yirmi beş yılda ilk defa kapattım.'],
      [N, 'Altıda Emre geliyor. Babasından kalma bir takım elbise giymiş; omuzları geniş, kolları uzun. Saçını taramış, topuzu yok.', 'k2_emre_al'],
      [N, 'Altıda Emre geliyor. Dükkânda çalışmıyor ama babasının takım elbisesini giymiş. “Mahalle gidiyorsa ben de giderim” diyor.', 'k2_emre_yok'],
      [N, 'Yedide kapısında “Feriköy Turizm” yazan bir minibüs duruyor. Tuncay’ın kuzeninin. Sevgül Teyze katlanır taburesini alıp ön koltuğa oturuyor.'],
      ['emre', 'Yayın açayım mı? Mahkemeye gidiyoruz diye?']],
      next: 'j_b' },

    j_b: { set: 'sokak', mood: 'safak', on: ['riza', 'anne', 'tuncay'], tepki: [{ satir: 1, secenekler: [{ t: 'Otur dayı, lütfen.', y: 1, ifade: 'gulumse', cevap: 'Bugünlük. Sadece bugünlük.' }, { t: '(sandalyeyi tut)', y: 0 }, { t: 'Yürü o zaman.', y: -1, cevap: 'Yürürüm de, sonra kim taşıyacak beni?' }] }], lines: [
      [N, 'Minibüs Şişli’de annenin evinin önünde duruyor. Annen kapıda, yanında tekerlekli sandalyede Rıza Dayı var; doktor yürümesine izin vermemiş.'],
      ['riza', 'Bu sandalye ne? Ben yürürüm, bastonum var.'],
      ['anne', 'Abi, otur. Bugün sen otur, biz yürüyelim. Kırk yıl sen yürüdün.'],
      [N, 'Rıza Dayı söyleniyor ama oturuyor. Tuncay ve Albay sandalyeyi kaldırıp minibüse taşıyor; Rıza Dayı minibüsün ortasında bir taht gibi duruyor.'],
      [N, 'Rıza Dayı’nın üstünde ütülü bir yelek var. Hikmet Bey’in dün gece söylediği yelek.', 'g9_hikmet_yazdi'],
      [N, 'Minibüs Feriköy’ün sokaklarından geçerken pencerelerden insanlar el sallıyor. Bir teyze balkondan “Rıza’ya selam! Kazanın!” diye bağırıyor.'],
      [N, 'Rıza Dayı minibüsteki yüzlere bakıyor: Sevgül, Necmettin Bey, berber Kâmil, eczacı Nermin Hanım, Şükrü Hoca. Bir şey söyleyecek, söyleyemiyor.']],
      next: 'j_c' },

    j_c: { set: 'resmi_daire', on: ['sevgul', 'riza', 'melis'], lines: [
      [N, 'Saat sekiz buçuk. Çağlayan’da güvenlik kapısında kuyruk var. Sevgül Teyze’nin taburesi röntgenden geçiyor; görevli taburenin ne olduğunu soruyor.'],
      ['sevgul', 'Tabure oğlum. Kırk yıldır oturuyorum. Bugün de oturacağım.'],
      [N, 'Görevli emanet dolaplarını gösteriyor. Mahkeme salonuna kesici alet, yiyecek ve hoparlör alınmıyormuş. Tuncay’ın cebinden sucuk çıkıyor.'],
      [N, 'Melis panikle çantasını karıştırıyor. Rıza Dayı’nın ilacı, noter evrakı ve babasının kalemi bu kalabalığın içinde bir yere karışmış.']],
      next: 'g10ara' },

    g10ara: { set: 'resmi_daire', on: ['melis'], lines: [
      [N, 'Duruşmaya on beş dakika var. Kalabalık turnikelerin önünde birikmiş, herkes bir şeyini emanete bırakıyor.']],
      ipucu: 'İlaç Rıza Dayı’nın yanından ayrılmaz. Evrak düşmemesi gereken bir yerde olur. Kalem de Melis’in elinden çıktığı yerde.',
      oyun: { tur: 'ara', soru: 'Adliyenin girişinde kayıpları bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sira', ad: 'Sıra makinesi', t: 'Sıra makinesinin üstünde Melis’in noter dosyası duruyor. Biri kenara koymuş, kimse dokunmamış.' },
          { yer: 'saksi', ad: 'Büyük saksı', t: 'Saksının kenarında Rıza Dayı’nın ilaç kutusu. Sandalyeden düşmüş, yuvarlanıp buraya gelmiş.' },
          { yer: 'tabela', ad: 'Yön tabelası', t: 'Yön tabelasının dibinde siyah bir dolma kalem. Melis’in babasının kalemi; kapağı sıkıca kapalı.' },
          { yer: 'bayrak', ad: 'Bayrak', bos: true, t: 'Bayrağın altında Tuncay’ın emanete bırakmaya kıyamadığı sucuk. Görevli el koymuş.' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: 'Levhanın yanında bir temizlik görevlisi duruyor. “Mahalle mi geldi?” diye soruyor. “Evet” diyorsun.' }],
        sonucMetni: { tamam: 'Dosya, ilaç, kalem. Melis derin bir nefes alıyor; Rıza Dayı ilacını bir yudum suyla içiyor.', eksik: 'Bulamadıklarını Sevgül Teyze buluyor. “Siz gençler hep aceleci” diyor.' } },
      choices: [
        { t: 'Kimseyi ve hiçbir şeyi geride bırakmadın.', to: 'j0', sonuc: 'tamam', adim: 'd10_kepenk.emanet', guven: { melis: +1 } },
        { t: 'Kayıpları Sevgül Teyze buldu.', to: 'j0', set: 'g10_sevgul_buldu' }] },

    j0: { set: 'resmi_daire', on: ['riza', 'hikmet', 'cansu?k8_cansu_guven', 'ozan?ozan_dinle'], soru: 'Hâkimin karşısında kim konuşacak?', lines: [
      [N, 'Sabah dokuz. Küçük bir duruşma salonu. Bankta yelekli iki yaşlı adam yan yana oturuyor: Rıza Dayı ve Hikmet Bey.'],
      [N, 'Karşı masada TostLab’in iki avukatı var. Biri dosya karıştırıyor, öbürü saatine bakıyor.'],
      [N, 'Arka sırada Cansu oturuyor. Kot pantolonlu, sırt çantalı, elinde telefonu.', 'k8_cansu_guven'],
      [N, 'Kapının yanında kapüşonu inik bir genç duruyor. Ozan. Gelip gelmemeyi bütün gece düşünmüş gibi bir yüzü var.', 'ozan_dinle'],
      [N, 'Hâkim TostLab’in avukatlarını dinliyor: ön satış sözleşmesi, cezai şart, “haksız fesih”. Sonra gözlüğünü indirip size bakıyor.'],
      [N, 'Avukatın dosyası hazır. Ama hâkim kimin konuşacağını soruyor ve salon sessizleşiyor.']],
      ipucu: 'Bu salonda kimin sesi duyulursa, mahalle o sesi hatırlayacak.',
      choices: [
        { t: 'Avukat konuşsun: dosya, tutanaklar, hukuk.', to: 'j0b', set: 'k10_durusma_avukat', guven: { kasa: +1 },
          buyuk: 'Hukuku hukukçuya bıraktın.' },
        { t: 'Sen kalk: “Sayın hâkim, ben bir tost dükkânı işletiyorum. Size bir fareyi anlatacağım.”', to: 'j0b', set: 'k10_durusma_sen', guven: { mahalle: +1 },
          buyuk: 'Hâkimin karşısında kendin konuştun.' },
        { t: '“Sayın hâkim, bir tanığımız var: TostLab’in eski büyüme müdürü.”', to: 'j0b', set: 'k10_durusma_cansu', if: 'k8_cansu_guven', guven: { kasa: +1 },
          buyuk: 'Cansu’yu tanık kürsüsüne çağırdın.' },
        { t: '“Sayın hâkim, fareyi bırakan kişi burada. Kendisi anlatmak istiyor.”', to: 'j0b', set: 'k10_durusma_ozan', if: 'ozan_dinle', guven: { mahalle: +1 },
          buyuk: 'Ozan’a bir şans verdin. Hâkimin önünde her şeyi anlattı.' }] },

    j0b: { set: 'resmi_daire', on: ['riza', 'hikmet'], lines: [
      [N, 'Avukat on dakika konuşuyor: denetim tutanağı, kesik mühür, savcılık dosyası. Hâkim her belgeyi tek tek dosyaya ekletiyor.', 'k10_durusma_avukat'],
      [N, 'Ayağa kalkıp anlatıyorsun: kesik kablo, sahte yorumlar, gece ikide açılan kapı, kutudaki fare. Hâkim bir kez bile sözünü kesmiyor.', 'k10_durusma_sen'],
      [N, 'Cansu kürsüye çıkıp mesajları okuyor. TostLab’in avukatlarından biri itiraz ediyor; hâkim itirazı reddedip “Devam edin” diyor.', 'k10_durusma_cansu'],
      [N, 'Ozan kürsüde titreyerek konuşuyor. Anahtarı, fareyi, kabloyu kendisinin yaptığını, talimatı kimin verdiğini söylüyor. Hikmet Bey yeğenine bakmıyor ama dinliyor.', 'k10_durusma_ozan'],
      [N, 'Kerem’in tutanağı dosyada en üstte duruyor: “İhbar asılsız. Dışarıdan fare bırakılmış olma ihtimali yüksek.”', 'k5_denetim_anlat'],
      [N, 'Hâkim kararını on dakikada yazıp okuyor: “İhtiyati tedbir talebinin reddine.”'],
      [N, 'Rıza Dayı bastonunu bir kez yere vuruyor. Hikmet Bey gözlüğünü çıkarıp gözlerini siliyor. Saat dokuz kırk; noter onda, Şişli’de.']],
      route: [['k9_kampanya_yok', 'j_buruk'], ['mahalle<=1', 'j_buruk'], ['', 'j0c']] },

    j_buruk: { set: 'resmi_daire', on: ['riza', 'hikmet', 'melis'], lines: [
      [N, 'Noterin önünde saat on. Hikmet Bey, avukat, sen ve Rıza Dayı. Melis telefonunda tabloya bakıyor ve yüzü değişmiyor.'],
      [N, 'Sayaç dört milyon sekiz yüz bin. Peşinat beş milyon. İki yüz bin eksik ve son gece kimsenin kapısı çalınmadı.', 'k9_kampanya_yok'],
      [N, 'Sayaç dört milyon sekiz yüz bin. Peşinat beş milyon. Mahalle yorulmuş; son turda kapılar açılmadı.', '!k9_kampanya_yok'],
      [N, 'Mahallenin zarfını o gün geri çevirmiştin. Kırk iki bin bugün yetmezdi, ama o günden sonra kimse bir daha zarf getirmedi.', 'k6_yardim_red'],
      ['hikmet', 'Bir gün daha bekleyebilirim. İki gün. Ama torunumun ameliyatı bekleyemez.'],
      [N, 'Rıza Dayı Hikmet Bey’in elini tutuyor. “Sat Hikmet” diyor. “Torunun iyileşsin. Dükkân bir tabure kadar yer kaplar, onu da ben taşırım.”']],
      ipucu: 'Bazen kepengi indirmek de bir karar.',
      choices: [
        { t: 'Hikmet Bey’in elini sık: “Torununuz iyileşsin.” Sonra Rıza Dayı’nın koluna gir.', to: 'ep_kamyon', set: 'k10_son_kamyon', guven: { riza: +1 },
          buyuk: 'Kepengi kendi elinle indirdin. Ama tost bitmedi.' }] },

    j0c: { set: 'sokak', on: ['tuncay', 'kerem'], sure: 10, lines: [
      [N, 'Adliyenin önünde saat dokuz kırk beş. Minibüs trafiğe takılmış; Tuncay şoföre yol tarif ediyor ama Şişli’ye yirmi dakika var.'],
      [N, 'Kerem zabıta arabasıyla yanınızda duruyor. “Kestirmeden koşarsanız on dakika” diyor. “Ama Rıza Amca koşamaz.”'],
      [N, 'Melis’in elinde dosya, Rıza Dayı’nın sandalyesinin kolunda kalem. Ya şimdi koşacaksın ya da minibüste kalıp bekleyeceksin.']],
      ipucu: 'Notere sen yetişsen de Rıza Dayı yetişmezse imza eksik kalır mı?',
      choices: [
        { t: 'Kerem’in arabasına Rıza Dayı’yla bin, minibüs arkadan gelsin.', to: 'j0d', set: 'yol_kerem', guven: { kerem: +1 }, adim: 'd10_kepenk.yol' },
        { t: 'Sandalyeyi it ve kestirmeden koş. Tuncay da yanında.', to: 'j0d', set: 'yol_kos', guven: { mahalle: +1 }, adim: 'd10_kepenk.yol' },
        { t: 'Minibüste kal. Herkes birlikte gelsin.', to: 'j0d', set: 'yol_minibus', guven: { riza: +1 }, varsayilan: true }] },

    j0d: { set: 'sokak', on: ['hikmet', 'riza'], lines: [
      [N, 'Kerem sireni açmıyor, “resmî değil” diyor ama Şişli’ye sekiz dakikada varıyorsunuz. Rıza Dayı yol boyunca camdan dışarı bakıp gülüyor.', 'yol_kerem'],
      [N, 'Sandalyeyi iterek kestirme sokaklardan koşuyorsunuz. Bir kurye motorunu durdurup başparmağını kaldırıyor; turuncu montunda TostLab yazıyor.', 'yol_kos'],
      [N, 'Minibüs trafikte ağır ağır ilerliyor. Sevgül Teyze her kavşakta şoföre yol tarif ediyor, hepsi yanlış; yine de sonunda varıyorsunuz. Saat ona iki var.', 'yol_minibus'],
      [N, 'Noterin kapısında Hikmet Bey bekliyor. Telefonunda görüntülü bir arama açık; ekranda bir hastane yatağında on bir yaşlarında bir çocuk var.'],
      ['hikmet', 'Torunum. Selin. Rıza Dede’yi görmek istedi.'],
      [N, 'Selin’in yastığının yanında dün gönderdiğiniz kutu duruyor. Kapağında Rıza Dayı’nın titrek el yazısı okunuyor: “Kaşar bol olacak.”', 'selin_kutu'],
      [N, 'Hikmet Bey sesini alçaltıyor: “Mahalleniz Selin’e kırk bin göndermiş. Bunu hiç unutmayacağım.”', 'selin_zarf'],
      [N, 'Rıza Dayı telefonu alıp ekrana eğiliyor. “Sen bana bak” diyor. “Çıkınca sana bir tost yapacağım. Kaşarı bol. Ama önce iyileş.” Çocuk gülüyor.']],
      next: 'g10kanit' },

    g10kanit: { set: 'resmi_daire', on: ['hikmet', 'riza', 'melis'], lines: [
      [N, 'Noterin odası küçük ama mahalle sığıyor: bir masa, üç sandalye, bir mühür ve duvarlara yaslanmış yirmi kişi.'],
      [N, 'Noter evraka bakıyor. Sonra başını kaldırıp sana soruyor: “Önalım hakkını kullandığınızı gösteren asıl belge hangisi?”']],
      ipucu: 'Bu hakkı bir avukat yeğen 1998’de yazdı. Rıza Dayı da kırk yıl gömleğinin cebinde taşıdı.',
      oyun: { tur: 'kanit', kim: 'hikmet', soru: 'Notere hangi belgeyi gösteriyorsun?', esyalar: [
        { id: 'madde7', delil: 'madde7', sonuc: 'dogru', tepki: 'Noter maddeyi sesli okuyor. Hikmet Bey başını sallıyor: “Kemal yazmıştı. Ben de imzalamıştım.”' },
        { id: 'kontrat', ad: 'Sararmış kontrat', t: 'Rıza Dayı’nın gömleğinin cebinden çıkan 1998 kontratının aslı, dört katlı.', sonuc: 'dogru', tepki: 'Noter kontratın aslını kopyayla karşılaştırıyor. “Tamam” diyor. “Hak sizin.”' },
        { id: 'dosya', ad: 'Turuncu dosya', t: 'Cansu’nun bıraktığı TostLab sözleşmesi.', if: 'k7_cansu_dinle', sonuc: 'yanlis', tepki: 'Noter turuncu dosyayı açıp kapatıyor. “Bu karşı tarafın belgesi” diyor. Odadaki herkes sana bakıyor.' },
        { id: 'tost', ad: 'Folyolu tost', t: 'Sevgül Teyze’nin yolda eline tutuşturduğu emekli tostu.', sonuc: 'komik', tepki: 'Noter tostu kokluyor. “Bu delil değil” diyor. “Ama imzadan sonra yerim.”' }] },
      choices: [
        { t: 'Noterde hakkını kanıtladın.', to: 'j1', sonuc: 'dogru', adim: 'd10_kepenk.hak', guven: { riza: +1 } },
        { t: 'Noter belgeyi kendisi buldu.', to: 'j1', set: 'g10_noter_buldu' }] },

    j1: { set: 'resmi_daire', on: ['riza', 'hikmet', 'melis', 'kerem', 'tuncay', 'emre'], soru: 'İmzayı atacak mısın?', lines: [
      [N, 'Noter kâğıtları önüne koyuyor. Melis babasının kalemini uzatıyor; kalemin ucu ışıkta parlıyor.'],
      [N, 'Herkes sana bakıyor. Rıza Dayı sandalyesinde, Hikmet Bey yanında, Sevgül Teyze kapının eşiğinde taburesinde.'],
      [N, 'Melis’in gözü sende. Dün gece “imzadan sonra bir şey söyleyeceğim” demişti.', 'gece_melis'],
      [N, 'Kerem kapının yanında, kasketi koltuğunun altında. Bir şey söylemek ister gibi.', 'kerem>=4'],
      [N, 'Tuncay tezgâhından getirdiği boş kavanozu kucağında tutuyor.', 'k7_kavanoz_ortak'],
      [N, 'Telefonun cebinde titriyor. Ekranda turuncu bir logo ve bir mesaj var: “Son teklif. On iki milyon. Kişisel.”', 'turuncu>=4'],
      [N, 'Emre köşede, babasının takım elbisesiyle duruyor. Selçuk Bey’in telefonunu duyduğundan beri bir şey sormaya cesaret edemiyor.', 'k8_plaza_dusun']],
      ipucu: 'Buraya kadar verdiğin her karar bu masada bir sandalye açtı ya da kapattı.',
      choices: [
        { t: 'İmzala. Kooperatif adına. Mühür bassın.', to: 'ep_esnaf', set: 'k10_son_esnaf',
          buyuk: 'Dükkânı mahalle adına imzaladın.' },
        { t: 'İmzala. Sonra Melis’e dön: “İmzadan sonra söyleyecektin. Söyle.”', to: 'ep_melis', set: 'k10_son_melis', if: 'melis>=4',
          buyuk: 'İmzadan sonra Melis’e döndün.' },
        { t: 'İmzala. Sonra Kerem’e dön: “Bir uyarı borcun vardı.”', to: 'ep_kerem', set: 'k10_son_kerem', if: 'kerem>=4',
          buyuk: 'İmzadan sonra Kerem’e döndün.' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Ortağın imzası da lazım.”', to: 'ep_tuncay', set: 'k10_son_tuncay', if: 'k7_kavanoz_ortak',
          buyuk: 'Tuncay da imzaladı. Tabela iki satır olacak.' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Kavanozun sahibi de imzalasın.”', to: 'ep_tuncay', set: 'k10_son_tuncay', if: 'k9_kampanya_tuncay',
          buyuk: 'Tuncay da imzaladı. Tabela iki satır olacak.' },
        { t: 'Kalemi bırak. Telefonu çıkar. On iki milyon.', to: 'ep_franchise', set: 'k10_son_franchise', if: 'turuncu>=4',
          buyuk: 'Kalemi bıraktın ve turuncu telefonu açtın.' },
        { t: 'Kalemi Emre’ye uzat: “Kooperatifin başkanı sen ol. Ben başka bir yerde lazımım.”', to: 'ep_plaza', set: 'k10_son_plaza', if: 'k8_plaza_dusun',
          buyuk: 'Kalemi Emre’ye verdin ve plazaya döndün.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa bir düğüm (her son için en az üç koşullu satır)
    ep_esnaf: { set: 'resmi_daire', on: ['riza', 'sevgul'], lines: [
      [N, 'Kalemi kâğıda bastırırken aklından o ilk sabah geçiyor.'],
      [N, 'O sabah emekli tostunu otuzdan sattın. Bugün o emeklilerin her biri bu odada bir hisseyle duruyor.', 'k1_emekli_soz'],
      [N, 'O sabah emekli tostuna zam yaptın. Nuri Bey yine de buraya geldi, cebinde bir lokumla.', 'k1_emekli_zam'],
      [N, 'Mahallenin zarfını o gün kabul ettin. Kırk iki bin bugün dokuz yüz on iki hisseye dönüştü.', 'k6_yardim_kabul'],
      [N, 'Dükkânı mahalle hissesiyle almaya karar verdiğin gün annen babanın kooperatif defterini çıkarmıştı. Defter şimdi masada.', 'k6_plan_hisse'],
      [N, 'Rıza Dayı’ya o gün her şeyi anlattın. Bugün de imzayı onun gözünün önünde atıyorsun.', 'k4_riza_anlat'],
      [N, 'Rıza Dayı’dan bir şey saklamıştın. Bugün saklanacak hiçbir şey kalmadı.', 'k4_riza_sakla'],
      [N, 'Eski tabelanın i harfini taktığın gün Rıza Dayı “toz kaçtı” demişti. Bugün yine toz kaçıyor.', 'k1_tabela_eski']],
      next: 'e_esnaf' },

    ep_melis: { set: 'resmi_daire', on: ['melis'], lines: [
      [N, 'İmzadan sonra Melis’e dönüyorsun. Babasının kalemi hâlâ elinde.'],
      [N, 'Asansörde “gönder” dediğin gün Melis bir ağlamış, bir gülmüştü. Bugün yalnızca gülüyor.', 'k4_melis_git'],
      [N, 'Asansörde sustuğun gün Melis plazada kaldı. Ama öğle yemeklerini hiç kaçırmadı.', 'k4_melis_sus'],
      [N, 'Sahte yorumların peşine düştüğün gece Melis sabaha kadar tablo yapmıştı.', 'k3_yorum_incele'],
      [N, 'Hastane koridorunda onun kahvesini almıştın.', 'koridor_melis'],
      [N, 'Son gece onun yanına oturmuştun. Çayın tadı hâlâ ağzında.', 'gece_melis'],
      [N, 'Menüye avokado girdiği gün Melis’in tablosu ilk kez yeşil bir satır görmüştü.', 'k2_menu_avokado']],
      next: 'e_melis' },

    ep_kerem: { set: 'resmi_daire', on: ['kerem'], lines: [
      [N, 'İmzadan sonra Kerem’e dönüyorsun. Kasketi koltuğunun altında, makbuz koçanı elinde.'],
      [N, 'Denetimde her şeyi anlattığın gün Kerem tutanağa “ihbar asılsız” yazmıştı. O tutanak bugün hâkimin önündeydi.', 'k5_denetim_anlat'],
      [N, 'Denetimde sustuğun gün Kerem kapıda bir şey demeden bakmıştı. Bugün yine bakıyor, ama başka türlü.', 'k5_denetim_sus'],
      [N, 'Fareyi saklayıp denetçilerin önüne kendin koyduğun sabah Kerem tutanağı yazarken ilk kez başını kaldırıp sana bakmıştı.', 'k5_fare_sakla'],
      [N, 'Hastane koridorunda onun simidini almıştın.', 'koridor_kerem'],
      [N, 'Son gece nöbetinin bitmediğini söylemişti.', 'gece_kerem'],
      [N, 'Kuyruk günü ondan bir plan istemiştin. Planı hâlâ cüzdanında taşıyor.', 'kerem_yardim']],
      next: 'e_kerem' },

    ep_tuncay: { set: 'resmi_daire', on: ['tuncay', 'riza'], lines: [
      [N, 'Tuncay kalemi alıp adını yavaş yavaş, büyük harflerle yazıyor.'],
      [N, 'İlk gün karşıya bir tepsi tostla geçmiştin. Tuncay o gün “Komşuya bedava olmaz, ikram olur” demişti.', 'tuncay_ziyaret'],
      [N, 'Kavanozu ortaklık olarak aldığın sabah Rıza Dayı ameliyattaydı. Şimdi ikisi aynı masada.', 'k7_kavanoz_ortak'],
      [N, 'Son gece kavanozun kapağını herkesin önünde açmıştınız.', 'k9_kampanya_tuncay'],
      [N, 'Kaşarı ilk kez birlikte aldığınız gün Tuncay “Bu Rıza abiye bile nasip olmadı” demişti.', 'kasar_ortak'],
      [N, 'Makine yandığı sabah Tuncay ızgarasının yarısını sana açmıştı.', 'makine_tuncay'],
      [N, 'Fareyi parka bıraktığın sabah Tuncay elinde boş bir ayakkabı kutusuyla gelmişti.', 'k5_fare_birak']],
      next: 'e_tuncay' },

    ep_franchise: { set: 'resmi_daire', on: ['riza'], lines: [
      [N, 'Kalemi bırakıyorsun. Odadaki sessizlik Rıza Dayı’nın nefesinden bile ağır.'],
      [N, 'Kırk yıllık tabelayı indirdiğin ilk sabah Rıza Dayı onu kucağına alıp duvara dayamıştı.', 'k1_tabela_yeni'],
      [N, 'Emekli tostuna zam yaptığın sabah Nuri Bey lokumunu cebine koymuştu.', 'k1_emekli_zam'],
      [N, 'Menüye avokado yazdığın gün Rıza Dayı sırtını dükkâna dönmüştü.', 'k2_menu_avokado'],
      [N, 'Cansu’nun kartını cebine koyduğun gün bu kapı aralanmıştı.', 'k3_kart_al'],
      [N, 'Cansu’yu kendin aradığın gün annen bir şey dememişti.', 'k6_plan_cansu'],
      [N, 'Turuncu dosyayı tezgâhın altına koyduğun günden beri her gece onu düşündün.', 'k7_cansu_dinle'],
      [N, 'Rıza Dayı sandalyesinden kalkmaya çalışıyor, kalkamıyor. Sana bir şey söylemiyor.']],
      next: 'e_franchise' },

    ep_plaza: { set: 'resmi_daire', on: ['emre'], lines: [
      [N, 'Kalemi Emre’ye uzatıyorsun. Emre kalemi iki eliyle alıyor.'],
      [N, 'Onu işe aldığın gün semaverin musluğunu yanlışlıkla açmıştı. Bugün mührün altına imza atıyor.', 'k2_emre_al'],
      [N, 'Selçuk Bey’e “düşüneceğim” dediğin gün Emre fincanda ilk düzgün kalbi yapmıştı.', 'k8_plaza_dusun'],
      [N, 'Denetimden önceki gece kamerasını kapalı tutmuştu.', 'g5_emre_kamerasiz'],
      [N, 'Mesajları onun yayınında okumuştun. Bütün Türkiye o gün Emre’nin telefonundan izledi.', 'k9_ifsa_yayin'],
      [N, 'Menüyü kırk yıllık hâliyle bıraktığın gün Emre “dokunmayacağım” diye söz vermişti.', 'k2_menu_klasik']],
      next: 'e_plaza' },

    ep_kamyon: { set: 'sokak', on: ['riza', 'tuncay'], lines: [
      [N, 'Noterden çıkarken Rıza Dayı’nın sandalyesini sen itiyorsun.'],
      [N, 'Son gece kimsenin kapısını çalmadın. Belki çalsan da yetmezdi, bunu hiç bilmeyeceksin.', 'k9_kampanya_yok'],
      [N, 'Mahallenin zarfını o gün geri çevirmiştin. Sevgül Teyze yine de bugün buradaydı.', 'k6_yardim_red'],
      [N, 'İlk sabah emekli tostuna zam yapmıştın. Emeklilerin bir kısmı bir daha gelmedi.', 'k1_emekli_zam'],
      [N, 'İlk sabah emekli tostunu otuzdan satmıştın. O emekliler seni yeni köşende de bulacak.', 'k1_emekli_soz'],
      [N, 'Tuncay’ın kavanozunu geri vermiştin. Kavanoz hâlâ onun rafında, kapağı açık.', 'k7_kavanoz_red'],
      [N, 'Rıza Dayı’ya her şeyi anlatmıştın. Şimdi de anlatıyorsun: “Dükkân bitti dayı. Tost bitmedi.”', 'k4_riza_anlat']],
      next: 'e_kamyon' },

    ...sonlar
  }
};
