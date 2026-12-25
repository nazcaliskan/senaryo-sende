import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 8: "Adaya Giden Motor"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: iskele, vapur_guverte, bahce, oda. KARAKTERLER: kadir, leyla, mualla, saniye, ferit, tahsin.
// Gün 5. Okunan önceki bayraklar: k7_yusuf_soz / _tehdit, k7_kasa_birlikte / _sen, k5_kadir_birak, leyla_saniye, leyla_ters.
// Büyük kararlar: k8_leyla_gel / k8_leyla_kal (i1), k8_saniye_tanik / _kal / _tuzak (i7).
// Küçük bayraklar (sonra okunur): masaya_davet (Mualla masaya çağrıldı).

export const cast = {};

export const bolum8 = {
  start: 'i0',
  gorevler: [
    { id: 'r8_ada', ad: 'Kumru Ada', alt: 'Mektup bir adayı gösteriyor. Kürk de oraya gitti. Kırk bir yıllık sırrın sahibini bul.',
      adimlar: [{ id: 'motor', ad: 'Adaya geç' }, { id: 'mualla', ad: 'Bahçedeki kadını bul' }, { id: 'saniye', ad: 'Saniye Hanım’ı dinle' },
        { id: 'tapu', ad: 'Köşkte asıl kâğıdı bul' }], gerek: 3,
      odul: { guven: { leyla: +1 }, not: 'Leyla sana daha çok güveniyor · ipucu: tapuda yazan ad, masadaki her şeyi değiştirir.' } }],
  onceki: [
    ['Hüsnü Reis’in kasası boş çıktı. Dipte bir mektup kaldı: “Kumru.”'],
    ['İki reis kasayı birlikte açtı.', 'k7_kasa_birlikte'],
    ['Kasayı iki reis yerine sen açtın.', 'k7_kasa_sen'],
    ['Yusuf’a Kadir Baba’nın adıyla söz verdin.', 'k7_yusuf_soz'],
    ['Yusuf’u tehditle konuşturdun.', 'k7_yusuf_tehdit']],
  nodes: {
    i0: { set: 'bahce', mood: 'safak', soguk: true, lines: [
      [N, 'Küçük bir koyun kumunda ters çevrilmiş eski bir kayık yatıyor. Kıçına iki harf oyulmuş: M ve S.'],
      [N, 'Kayıktan yukarı doğru beyaz taşlarla işaretlenmiş bir patika çıkıyor.'],
      [N, 'Patikanın ucundan bir kadın sesi şarkı söylüyor.'],
      [N, 'Oraya varmak için önce bir motora binmek gerekiyor.']],
      next: 'i1' },

    i1: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 8 · Adaya Giden Motor', on: ['kadir', 'leyla'], soru: 'Leyla’yı götürecek misin?', lines: [
      [N, 'Sabah yedi. İskelede küçük, mavi boyalı bir motor çalışıyor.'],
      [N, 'Dümende Yusuf’un oğlu var. Babası göndermiş; “Sözünüzü tuttuğunuz sürece bu motor sizin” demiş.', 'k7_yusuf_soz'],
      [N, 'Dümende yaşlı bir balıkçı var. Yusuf’un oğlu gelmemiş; balıkçı paranın yarısını peşin istiyor.', 'k7_yusuf_tehdit'],
      [N, 'Kadir Baba iskelenin başına kadar geliyor ama motora binmiyor. Bir ayağı tahtada, öbürü taşta kalıyor.'],
      ['kadir', 'Binemem. Kırk bir yıl önce bir merdivenin başında durdum, aşağı inemedim. Bugün de inemiyorum.'],
      [N, 'Yokuştan biri koşarak iniyor. Leyla; elinde küçük bir çanta, saçları dağınık.'],
      ['leyla', 'Beni almadan gitmeyecektin, değil mi? Söz vermiştin.', 'leyla_saniye'],
      ['leyla', 'Bütün gece gözümü kırpmadım. Ben de geliyorum.', '!leyla_saniye']],
      ipucu: 'Leyla’yı götürürsen kendi ailesinin sırrını kendi gözüyle görür. Bırakırsan onu korumuş olursun, ama yine en son öğrenir.',
      choices: [
        { t: 'Elini uzatıp Leyla’yı motora al.', to: 'i1b', set: 'k8_leyla_gel', adim: 'r8_ada.motor', guven: { leyla: +1 },
          buyuk: 'Leyla’yı adaya götürdün. Bu yolculuğu ikiniz de unutmayacaksınız.' },
        { t: '“Kal Leyla. Orada ne olacağını bilmiyorum.”', to: 'i1b', set: 'k8_leyla_kal', adim: 'r8_ada.motor', guven: { leyla: -1, sahin: +1 },
          buyuk: 'Leyla’yı iskelede bıraktın. Leyla bunu unutmayacak.' }] },

    i1b: { set: 'iskele', mood: 'safak', on: ['kadir'], lines: [
      [N, 'Motor halatını çözerken Kadir Baba ceketinin iç cebinden sararmış, katlanmış bir kâğıt çıkarıyor. Eski bir gazino programı: “Yakamoz. Bu akşam: Mualla.”'],
      ['kadir', 'Kırk bir yıldır cebimde. O gecenin programı. Bunu ona… Yok. Bilmiyorum.'],
      [N, 'Kâğıdı uzatıyor, sonra elini yarı yolda durduruyor. Motor bekliyor.']],
      ipucu: 'Kadir Baba kırk bir yıldır bu kâğıdı taşıyor. Şimdi senin taşımanı istiyor, ya da istemiyor.',
      choices: [
        { t: 'Kâğıdı al: “Ona veririm Baba.”', to: 'i2', set: 'program_al' },
        { t: '“Bunu bir gün sen vereceksin Baba.” Kâğıdı cebine geri koy.', to: 'i2', set: 'program_kendi' }] },

    i2: { set: 'vapur_guverte', mood: 'safak', on: ['leyla?k8_leyla_gel'], lines: [
      [N, 'Kadir Baba kâğıdı bırakıyor ve hiçbir şey demeden yokuşa dönüyor. Kâğıt avucunda, hâlâ ceketinin sıcaklığında.', 'program_al'],
      [N, 'Kadir Baba kâğıdı cebine geri koyuyor ve bir kez başını sallıyor. “Bir gün” diyor. Sonra çeşmenin başına oturuyor.', 'program_kendi'],
      [N, 'Motor iskeleden ayrılıyor. Leyla kıçta oturmuş, elini suya sarkıtıyor.', 'k8_leyla_gel'],
      ['leyla', 'Annemin sandığını üç ay önce açtım. İçinde babaannemin bal rengi ipeği ve bir mektup vardı. “Bu ailenin her şeyi kırık. Dön, yapıştır” yazıyordu.', 'k8_leyla_gel'],
      ['leyla', 'Ben de döndüm. İlk iş tespihi o ipekle dizdim. Sonra bir kuş onu çaldı.', 'k8_leyla_gel'],
      [N, 'Leyla iskelede kalıyor. Motor uzaklaşırken sana el sallamıyor; kollarını kavuşturmuş, öylece bakıyor.', 'k8_leyla_kal'],
      [N, 'Motorcu yol boyunca Kumru’yu anlatıyor: adada eskiden bir köşk varmış, şimdi orman olmuş. Bazı geceler oradan şarkı sesi gelirmiş.'],
      [N, 'Motorun burnu dalgaları yararak açılıyor. Uzakta, adaların en küçüğü sisin içinden çıkıyor.'],
      [N, 'Sisin öbür yanında beyaz bir gövde beliriyor. Beyaz Körfez, adaların arasında ağır ağır dolaşıyor.']],
      next: 'i2b' },

    i2b: { set: 'vapur_guverte', mood: 'safak', on: ['leyla?k8_leyla_gel'], sure: 10, lines: [
      [N, 'Motorcu gazı kesiyor. “Bizi görürlerse peşimize düşerler” diyor. “Bu motor o vapura yetişemez ama o vapur bu motora yetişir.”'],
      ['leyla', 'Ferit her sabah adaların etrafında tur atar. Floransa’da da her sabah aynı köprüden geçerdi.', 'k8_leyla_gel'],
      [N, 'Vapur yavaşça dönüyor. Burnu Kumru’ya doğru mu, yoksa açığa doğru mu, buradan seçilmiyor.']],
      ipucu: 'Ferit’in gözüne görünürsen adaya gittiğini öğrenir. Saklanırsan zaman kaybedersin.',
      choices: [
        { t: '“Kayalıkların arkasına gir. Vapur geçene kadar bekle.”', to: 'i2c', set: 'kayalik_bekle', varsayilan: true },
        { t: '“Gazı aç. Dosdoğru adaya.”', to: 'i2c', set: 'dosdogru' },
        { t: 'Ayağa kalk ve vapura el salla.', to: 'i2c', set: 'vapura_el', guven: { leyla: -1 } }] },

    i2c: { set: 'vapur_guverte', mood: 'safak', on: ['leyla?k8_leyla_gel'], lines: [
      [N, 'Yarım saat kayalıkların gölgesinde bekliyorsunuz. Vapur açığa dönüp gözden kayboluyor.', 'kayalik_bekle'],
      [N, 'Motor adaya dosdoğru gidiyor. Arkanızda vapurun düdüğü bir kez çalıyor; görüldünüz mü, bilmiyorsun.', 'dosdogru'],
      [N, 'Vapurun güvertesinde krem rengi ceketli biri elini kaldırıyor. Ferit seni gördü ve bunu sana göstermek istedi.', 'vapura_el'],
      [N, 'Koya iki yüz metre kala motor öksürüp susuyor. Motorcu kapağı açıyor; içeriden kara bir duman çıkıyor. “Mazot filtresi” diyor. “Yarım saat.”'],
      ['leyla', 'Mazot filtresi. Babam her yaz tekneye binince bu cümleyi kurardı. Sonra adamlarına bağırırdı.', 'k8_leyla_gel'],
      [N, 'Akıntı motoru yavaş yavaş kayalıklara doğru itiyor. Teknenin dibinde iki eski kürek yatıyor.']],
      ipucu: 'Kumru’ya ya kollarınla ya sabırla varacaksın.',
      choices: [
        { t: 'Küreklere geç, koya kadar çek.', to: 'i2e', set: 'kurek_cek' },
        { t: 'Motorcunun yanına çök, filtreyi beraber sökün.', to: 'i2e', set: 'motor_tamir' }] },

    i2e: { set: 'bahce', mood: 'safak', on: ['leyla?k8_leyla_gel'], lines: [
      [N, 'Kürekleri çekiyorsun. İlk beş dakikada avuçların yanıyor, onuncu dakikada su topluyor. Teknenin burnu kuma oturduğunda kollarını hissetmiyorsun.', 'kurek_cek'],
      [N, 'Filtreyi söküp mazotla yıkıyorsunuz. Motorcu bir türkü mırıldanıyor, sen anahtarı tutuyorsun. Motor öksürerek çalışınca ikiniz de el sıkışıyorsunuz, mazotlu elle.', 'motor_tamir'],
      [N, 'Koyun kumunda taze ayak izleri var: büyük, kundura izleri. Kayıktan değil, kayalıkların arkasından geliyorlar. İzlerin yanında ezilmiş bir sigara izmariti.'],
      [N, 'İzler çalılığın içine giriyor. Çalılığın arasından beyaz boyalı bir filikanın burnu görünüyor; bordasında küçük, mavi bir dümen.']],
      ipucu: 'Ferit bu adaya senden önce birini göndermiş.',
      choices: [
        { t: 'Filikanın halatını çöz, akıntıya bırak.', to: 'i3', set: 'filika_coz' },
        { t: 'Çalılığa sessizce gir, filikadakine bak.', to: 'i3', set: 'filika_bak' },
        { t: 'İzlerden uzak dur. Patikaya çık.', to: 'i3', set: 'filika_birak' }] },

    i3: { set: 'bahce', mood: 'safak', on: ['mualla', 'leyla?k8_leyla_gel'], lines: [
      [N, 'Halatı çözüyorsun. Filika sessizce kumdan sıyrılıp akıntıya kapılıyor; birkaç dakika sonra koyun ağzında küçük bir nokta oluyor.', 'filika_coz'],
      [N, 'Filikanın içinde bir tayfa uyuyor; yanında bir dürbün ve bir termos. Ceketinin cebinden Ferit’in el yazısıyla bir not taşmış: “Kürkü bul. Kimseye dokunma.”', 'filika_bak'],
      [N, 'Patikaya çıkarken arkana bakıyorsun. Filikanın burnu çalılığın içinde, hiç kıpırdamıyor.', 'filika_birak'],
      [N, 'Koyda ters çevrilmiş bir kayık, kıçında M ve S harfleri. Beyaz taşlı patika ormanın içine giriyor.'],
      [N, 'Patika dik ve dar. Beyaz taşların bir kısmı yerinden oynamış; biri onları yeni dizmiş gibi düzgün.'],
      [N, 'Patikanın ucunda kendi kendine orman olmuş bir bahçe var. İki ağacın arasına gerilmiş bir ipte eski, kahverengi bir kürk sallanıyor.'],
      [N, 'Bahçenin kenarında sıra sıra fesleğen saksıları var. Her saksının üstüne bir kesme şeker kâğıdı iliştirilmiş, mavi dümenler güneşte parlıyor.'],
      [N, 'Kürkün altında, sulama kabıyla saksılara su veren yaşlı bir kadın duruyor. Beyaz topuzunda kurumuş bir orkide, ayaklarında ezik, simli sahne ayakkabıları var.'],
      [N, 'Kadın bir şarkının ikinci dörtlüğünü söylüyor: Mavi Körfez.'],
      ['mualla', 'Yavrum, geldin mi? Saniye bir gün biri gelecek derdi. Kırk bir yıl bekledim, demek bugünmüş.'],
      ['mualla', 'Ben Mualla. Gazinonun eski sesi. Şimdi yalnızca bu bahçenin sesi.']],
      ipucu: 'Mualla Hanım kırk bir yıldır kimseyle konuşmamış. İlk sözün, ne kadarını anlatacağını belirler.',
      choices: [
        { t: '“Kadir Baba sizi hiç unutmadı.”', to: 'i3b', set: 'kadir_selami', adim: 'r8_ada.mualla' },
        { t: 'Leyla’nın kulağındaki küpeleri göster.', to: 'i3b', set: 'kupe_one', adim: 'r8_ada.mualla', if: 'k8_leyla_gel', guven: { leyla: +1 } },
        { t: 'Şarkının üçüncü dörtlüğünü sor.', to: 'i3b', set: 'sarki_baslatti', adim: 'r8_ada.mualla' }] },

    i3b: { set: 'bahce', mood: 'safak', on: ['mualla', 'saniye', 'leyla?k8_leyla_gel'], lines: [
      ['mualla', 'Kadir mi? Hamal Kadir? O çocuk arka masada çay içerdi, şarkının sonunda ağlardı. Unutmadı demek.', 'kadir_selami'],
      [N, 'Mualla Hanım Leyla’nın küpelerine dokunuyor. “Benim küpelerim” diyor. “Hüsnü’ye bırakmıştım. Demek bir kıza gitmiş.”', 'kupe_one'],
      ['mualla', 'Üçüncü dörtlük yok yavrum. Şarkı ikinci dörtlükte biter. Üçüncüsünü kimse yazmadı.', 'sarki_baslatti'],
      [N, 'Mualla Hanım koya doğru bakıyor. “Bu sabah bir filika geldi” diyor. “Bir adam bahçenin kenarında durdu, kürke baktı, gitti. Kibar bir adamdı, ayakkabısını çıkarmıştı.”', 'filika_bak'],
      [N, 'Köşkün kapısı açılıyor. Saniye Hanım eşikte duruyor; elinde bir tepsi, tepside iki fincan çay ve bir avuç kesme şeker.'],
      ['saniye', 'Geleceğini biliyordum evladım. Otur. Kırk bir yıldır kimseye söylemediğimi söyleyeceğim.']],
      next: 'i4' },

    i4: { set: 'bahce', mood: 'safak', on: ['saniye', 'mualla'], tepki: [{ satir: 6, secenekler: [{ t: 'Kâğıtlar burada mı?', y: 1, cevap: 'Burada. Astarın her dikişinde.' }, { t: '(kürke bak)', y: 0 }, { t: 'Ferit’e mi götürecektin?', y: -1, cevap: 'Hayır. Sahibine. Ferit’in değil.' }] }], lines: [
      ['saniye', 'Kara Cemil benim ağabeyimdi. Ferit de yeğenim. Bu yüzden kırk bir yıl onun adını ağzıma almadım.'],
      ['saniye', 'O gece Mualla’yı ben kaçırdım. Kayığı ben çektim, bu adaya ben getirdim. Ağabeyime “götürdüler” dedim. İnandı.'],
      [N, 'Mualla Hanım çayına üç şeker atıyor. Saniye Hanım’ın kırk yıldır neden şeker biriktirdiğini şimdi anlıyorsun.'],
      ['saniye', 'Her ay bir kez geldim. Gazinonun haberini, şekerini getirdim. Üç hafta önce de Ferit’e barış masasını anlattım. Bilsin dedim, babasının hesabı kapansın dedim.'],
      ['saniye', 'İki hafta önce Ferit’in bir adamına mahzenin anahtarını verdim. Vapur lambaları için dedi. Ben de inandım. O şişelerle ambarı yaktılar.'],
      [N, 'Saniye Hanım fincanı bırakıyor. Elleri titriyor ama yüzü dimdik.'],
      ['saniye', 'Tahsin de kasadan aldığı kâğıtları bana emanet etti. Ben kürkün astarına diktim, buraya getirdim. Ferit’e değil, sahibine.']],
      ipucu: 'Saniye Hanım iki aileyi de satmış, bir kadını da kurtarmış. Ona ne diyeceğin sana kalmış.',
      choices: [
        { t: '“Bir hayatı kurtarmışsın Saniye Hanım. Gerisini masa konuşur.”', to: 'i4b', set: 'saniye_af', adim: 'r8_ada.saniye', guven: { kadir: +1 } },
        { t: '“Ambar o şişelerle yandı. O anahtarı sen verdin.”', to: 'i4b', set: 'saniye_suc', adim: 'r8_ada.saniye', guven: { sahin: +1 } },
        { t: '“Neden şimdi anlatıyorsun?”', to: 'i4b', set: 'saniye_soru', adim: 'r8_ada.saniye' }] },

    i4b: { set: 'bahce', mood: 'safak', on: ['saniye', 'mualla'], lines: [
      [N, 'Saniye Hanım başını eğiyor. Mualla Hanım elini onun elinin üstüne koyuyor.', 'saniye_af'],
      ['saniye', 'Biliyorum. Bu yüzden kürkü aldım geldim. Bir daha o vestiyere dönmeye yüzüm yok.', 'saniye_suc'],
      ['saniye', 'Çünkü o çocuk, Ferit, babasının yaptığını yapıyor. Bu sefer susarsam ben de ağabeyim olurum.', 'saniye_soru'],
      [N, 'Mualla Hanım çayına uzanırken elleri titriyor. Saniye Hanım tepsinin altından boş bir ilaç kutusu çıkarıp sana gösteriyor; sesini alçaltıyor.'],
      ['saniye', 'Kalp ilacı. Ben ayda bir getiriyordum. Bu ay gazinodan çıkamadım. Üç gün idare eder, sonra bilmem.']],
      ipucu: 'Bu adaya iskele yok. Bir kutu ilaç, bir motorcuya bağlı.',
      choices: [
        { t: 'Kutuyu cebine koy: “Yarın sabah motorla ilk iş bu gelecek.”', to: 'i4c', set: 'ilac_soz' },
        { t: 'Motorcuya koş, cebindeki bütün parayı ve kutuyu ver: “Bu akşam getir.”', to: 'i4c', set: 'ilac_bugun' }] },

    i4c: { set: 'bahce', mood: 'safak', on: ['saniye', 'mualla'], lines: [
      [N, 'Saniye Hanım başını sallıyor. “Sen söz verince inanıyorum” diyor. “Kırk bir yıldır birine inanmadım, bir kere de sana.”', 'ilac_soz'],
      [N, 'Motorcu parayı sayıp cebine koyuyor, kutuyu göğsüne bastırıyor. “Akşam ezanında burada” diyor ve motoru çalıştırıyor.', 'ilac_bugun'],
      ['mualla', 'Ben ölmem yavrum. Kırk bir yıl ölmedim, üç günde mi öleceğim?'],
      ['mualla', 'Gel yavrum. İçeride sana bir şey göstereyim. Hüsnü’nün kâğıtları içeride.']],
      next: 'i5' },

    i5: { set: 'oda', on: ['mualla', 'leyla?k8_leyla_gel'], lines: [
      [N, 'Köşkün tek odası. Pencereden deniz, duvarda soluk bir sahne afişi, masada sökülmüş bir astar ve katlanmış kâğıtlar.'],
      [N, 'Açık kapıdan kahverengi bir keçi giriyor, dosdoğru masaya yürüyüp sökülmüş astarın ucunu çiğnemeye başlıyor. Kâğıtların bir köşesi ağzının hizasında.']],
      ipucu: 'Kırk bir yıllık kâğıtlar bir keçinin dişlerine bir karış uzakta.',
      choices: [
        { t: 'Keçiyi boynuzlarından tutup kapıya çek.', to: 'i5k', set: 'keci_kov' },
        { t: 'Cebindeki son simit parçasını kapıya doğru at.', to: 'i5k', set: 'keci_simit' },
        { t: 'Mualla Hanım’a dön: “Bu sizin mi?”', to: 'i5k', set: 'keci_sor' }] },

    i5k: { set: 'oda', on: ['mualla', 'leyla?k8_leyla_gel'], lines: [
      [N, 'Keçi boynuzlarını silkip seni duvara itiyor. Mualla Hanım kahkahayla gülüyor; kırk bir yıldır böyle gülmemiş gibi.', 'keci_kov'],
      [N, 'Keçi simidin peşinden kapıdan çıkıyor. Astarın bir köşesi yenmiş ama kâğıtlar sağlam.', 'keci_simit'],
      ['mualla', 'Benim. Adı Kadir. İnatçı, yediğini bırakmaz, bir yere gidemez. Ona benziyor.', 'keci_sor'],
      ['mualla', 'Kadir! Çık dışarı!', 'keci_kov'],
      ['leyla', 'Restoratör olarak söylüyorum: o keçi astardan benden iyi anlıyor.', 'k8_leyla_gel'],
      [N, 'Keçi çıkınca Mualla Hanım kâğıtları sana doğru itiyor. Elleri hâlâ gülmekten titriyor.'],
      [N, 'En üstteki kâğıt bir tapu. Eski Ambar ve iskelesi. Malik hanesinde tek bir ad: Mualla.'],
      ['mualla', 'Hüsnü ile Kadir o gece kazandılar ve benim adıma yazdırdılar. Kendilerine bir çivi bile almadılar. Yalnızca bekçisi oldular.'],
      [N, 'Tapunun altında Hüsnü Reis’in hiç gönderilmemiş mektupları ve bir vasiyet sureti var: “Ambarın asıl sahibi ortaya çıkarsa iki anahtar ona teslim edilsin.”'],
      [N, 'Duvarda solmuş bir fotoğraf asılı: genç bir kız, iri yarı bir adamın koluna girmiş. Arkasında Saniye Hanım’ın yazısı: “Ağabeyimle, iskelede.”'],
      ['leyla', 'Yani ambar hiç kimsenin değildi. Ne babamın ne Kadir Baba’nın. Ferit’in satın aldığı şey hiç satılık değildi.', 'k8_leyla_gel']],
      ipucu: 'Tapu masaya gelirse satış baştan geçersiz olur. Onu kimin taşıyacağı önemli.',
      choices: [
        { t: 'Tapuyu ve fotoğrafı katlayıp iç cebine koy.', to: 'i6', set: 'tapu_alindi', adim: 'r8_ada.tapu', delil: 'asil_tapu' },
        { t: 'Tapuyu Leyla’ya ver: “Deden bunu sana bırakırdı.”', to: 'i6', set: 'tapu_leylada', adim: 'r8_ada.tapu', delil: 'asil_tapu', if: 'k8_leyla_gel', guven: { leyla: +1 } },
        { t: 'Fotoğrafı al, tapuyu Mualla Hanım’a uzat: “Bunu masaya siz getirin.”', to: 'i6', set: 'foto_alindi', adim: 'r8_ada.tapu', delil: 'asil_tapu' }] },

    i6: { set: 'oda', on: ['mualla'], lines: [
      [N, 'Fotoğrafı da alıyorsun. Saniye Hanım kapıda, gözünü fotoğraftaki kızdan ayırmıyor.', 'tapu_alindi'],
      [N, 'Leyla tapuyu iki eliyle tutuyor. Sonra dedesinin el yazısının üstüne parmağını koyuyor.', 'tapu_leylada'],
      ['mualla', 'Ben mi? Masaya mı? Yavrum, ben o salona kırk bir yıldır girmedim.', 'foto_alindi'],
      [N, 'Kadir Baba’nın kâğıdını çıkarıp Mualla Hanım’a uzatıyorsun. Mualla Hanım kendi adını okuyor, sonra kâğıdı yüzüne bastırıyor. Uzun süre öyle kalıyor.', 'program_al'],
      ['mualla', 'O gece son dizede ağladım. Salonun dibinde Cemil oturuyordu, kucağında dört yaşında bir oğlan çocuğu. Ferit.'],
      ['mualla', 'Kadir merdivenin başındaydı. “Gel” demedi. Deseydi belki dönerdim. Ama dönseydim Cemil onu öldürürdü. Ben de gelmedim.'],
      [N, 'Mualla Hanım ezik ayakkabılarına bakıyor. Sahneden indiği gibi kalmışlar.'],
      [N, 'Odanın köşesinde eski bir ayna ve bir askıda simli bir sahne elbisesi duruyor. Kırk bir yıl önceki gecenin elbisesi.'],
      ['mualla', 'Şimdi ne olacak yavrum? Bu kâğıtlar masaya gidince ben de mi gideceğim?']],
      ipucu: 'Mualla Hanım’ı masaya çağırırsan yedi gün sonra kırk bir yıllık hesap kendi sahibini görür. Ama bir sır da açılır.',
      choices: [
        { t: '“Gelin. Ezanda masanın başında siz oturun.”', to: 'i7', set: 'masaya_davet', guven: { sahin: +1 } },
        { t: 'Kadir Baba’nın cevizini avucuna koy: “O size bunu yolladı.”', to: 'i7', set: 'ceviz_verdi', if: 'k5_kadir_birak', guven: { kadir: +1 } },
        { t: '“Siz burada kalın. Sırrınızı ben taşırım.”', to: 'i7', set: 'mualla_sakla', guven: { kadir: +1 } }] },

    i7: { set: 'bahce', mood: 'safak', on: ['mualla', 'saniye'], soru: 'Saniye Hanım ne yapacak?', lines: [
      ['mualla', 'Gelirim. Bir kere daha o sahneye bakarım. Ama ayakkabılarımı giyerim, bilesin.', 'masaya_davet'],
      [N, 'Mualla Hanım cevizi avucunda sıkıyor. Çevirmeyi bilmiyor; yalnızca tutuyor.', 'ceviz_verdi'],
      ['mualla', 'Kadir hâlâ ceviz mi çeviriyor? Çevirsin. O ses bana kırk bir yıl önce iyi gelirdi.', 'ceviz_verdi'],
      [N, 'Mualla Hanım başını sallıyor. “Taşı yavrum” diyor. “Ama ağır bir taş bu.”', 'mualla_sakla'],
      [N, 'Saniye Hanım ipteki kürkü topluyor. Bir kayığa binip dönecek mi, yoksa kalacak mı, kararını sana bırakıyor gibi bakıyor.'],
      ['saniye', 'Söyle evladım. Ne yapayım? Masada mı konuşayım, burada mı kalayım? Bir de bir yolu var: Ferit’i arar, “Kürkün astarında tapu var, gel” derim.']],
      ipucu: 'Saniye Hanım masada konuşursa yeğenini kendi ağzıyla verir. Kalırsa bir kadını daha korur. Ferit’i çağırırsa bir tuzak kurar ama tuzaklar iki yana keser.',
      choices: [
        { t: '“Masada konuş. Defterinle.”', to: 'i8', set: 'k8_saniye_tanik', delil: 'vestiyer_defteri', guven: { sahin: +1 },
          buyuk: 'Saniye Hanım ezanda masada konuşacak. Yeğenini kendi ağzıyla verecek.' },
        { t: '“Burada kal. Mualla Hanım’ın yanında.”', to: 'i8', set: 'k8_saniye_kal', delil: 'vestiyer_defteri', guven: { kadir: +1 },
          buyuk: 'Saniye Hanım adada kaldı. Defterini sana bıraktı.' },
        { t: '“Ferit’i ara. Gece gazinoya gelsin.”', to: 'i8', set: 'k8_saniye_tuzak',
          buyuk: 'Saniye Hanım’a Ferit için bir tuzak kurdurdun. Ferit gelecek.' }] },

    i8: { set: 'bahce', mood: 'safak', on: ['saniye', 'leyla?k8_leyla_gel'], lines: [
      [N, 'Saniye Hanım defterini çantasından çıkarıp kucağına alıyor. “Getiririm” diyor. “Kırk yıl yazdım, bir kere de okurum.”', 'k8_saniye_tanik'],
      [N, 'Saniye Hanım kareli defterini sana uzatıyor. “Al bunu. On dört numaranın satırı orada. Ben bu bahçeden çıkmam artık.”', 'k8_saniye_kal'],
      [N, 'Saniye Hanım köşkün duvarındaki eski telefona yürüyor. Ahizeyi kaldırıp bir numara çeviriyor. “Çocuk” diyor. “Kürkün astarında tapu var. Yarın gece gel.”', 'k8_saniye_tuzak'],
      [N, 'Güneş batmaya başlıyor. Leyla koyun kenarında, ters kayığın üstüne oturmuş seni bekliyor.', 'k8_leyla_gel'],
      [N, 'Koyun ağzında motorun sesi duyuluyor; motorcu dönmüş, elinde ilaç kutusu. Saniye Hanım kutuyu alıp Mualla Hanım’ın avucuna sıkıştırıyor.', 'ilac_bugun'],
      [N, 'Güneş batmaya başlıyor. Mualla Hanım sana bir bardak su getiriyor, Kadir’in hâlâ tek başına mı yaşadığını soruyor.', 'k8_leyla_kal'],
      [N, 'Motora yürümeden önce Mualla Hanım seni kolundan tutuyor. “Kadir’e bir şey söyler misin?” diyor. “Merdivenin başında durduğu için ona kızmadım. Hiç kızmadım.”']],
      ipucu: 'Gün batıyor. Motor dönmek için bekliyor.',
      choices: [
        { t: 'Leyla’nın yanına otur ve onu öp.', to: 'i8k', set: 'opucuk', if: 'k8_leyla_gel', guven: { leyla: +1 } },
        { t: 'Leyla’nın elini tut.', to: 'i8k', set: 'el_ele', if: 'k8_leyla_gel', guven: { leyla: +1 } },
        { t: 'Motora yürü. Bekleyen bir masa var.', to: 'i8k', set: 'geri_cekil' }] },

    i8k: { set: 'iskele', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Leyla gözlerini kapatıyor. Bir an dalgalardan başka ses kalmıyor.', 'opucuk'],
      [N, 'Motor koydan ayrılırken Mualla Hanım bahçenin kenarında, keçinin yanında duruyor. Bir elini kaldırıyor; elinde Kadir Baba’nın eski programı var.', 'program_al'],
      [N, 'Leyla parmaklarını parmaklarına geçiriyor ve dönüş yolu boyunca, motor iskeleye yanaşana kadar bırakmıyor.', 'el_ele'],
      [N, 'Dönüş yolunda motorcu tek kelime etmiyor. Deniz kararıyor, adaların ışıkları bir bir yanıyor.'],
      [N, 'Su toplamış avuçların dümenin tahtasına değdikçe sızlıyor. Motorcu sana bir şişe su uzatıyor, bir şey demeden.', 'kurek_cek'],
      [N, 'Motor tıkır tıkır çalışıyor. Motorcu filtrenin olduğu yere eliyle vurup göz kırpıyor. “Sende usta eli var” diyor. “Gelecek yaz bana çırak ol.”', 'motor_tamir'],
      [N, 'Motorcu kucağındaki boş ilaç kutusunu gösteriyor. “Sabah ilk iş” diyor. “Unutmam.”', 'ilac_soz'],
      [N, 'Koyun ağzında ters dönmüş beyaz bir filika yüzüyor. Biri kıyıda bağırıyor, sesi rüzgârda kayboluyor.', 'filika_coz'],
      [N, 'İskeleye yaklaşırken Kadir Baba’yı görüyorsun. Sabahki yerinde, yokuştaki çeşmenin başında, bütün gün beklemiş gibi.'],
      ['kadir', 'Buldun mu?'],
      [N, 'Kadir Baba ceketinin iç cebine dokunuyor; kırk bir yıllık kâğıt hâlâ orada. “Bir gün” diyor yine, bu sefer kendine.', 'program_kendi'],
      [N, 'Kadir Baba avucuna bakıyor; programı verip vermediğini soracak, sormuyor. Yüzünden sorusunun cevabını okuyor.', 'program_al'],
      [N, 'Başını sallıyorsun. Kadir Baba bir şey sormuyor; yalnızca cevizleri avucunda sıkıyor.'],
      [N, 'Mualla Hanım’ın sözü hâlâ kulağında: merdivenin başında durduğu için ona hiç kızmamış.']],
      ipucu: 'Mualla Hanım’ın sözünü Kadir Baba’ya taşıyacak mısın?',
      choices: [
        { t: 'Sözü olduğu gibi söyle.', to: 'i8r', set: 'soz_iletildi', guven: { kadir: +1 } },
        { t: '“Selamı var Baba” de, gerisini sakla.', to: 'i8r', set: 'selam_iletildi' }] },

    i8r: { set: 'iskele', mood: 'gece', on: ['kadir', 'nejat'], lines: [
      [N, 'Kadir Baba’nın gözleri doluyor. Başını çevirip denize bakıyor ve uzun süre öyle kalıyor.', 'soz_iletildi'],
      [N, 'Kadir Baba “Aleykümselam” diyor, sesi kısılıyor. Yokuşa doğru birkaç adım atıp duruyor.', 'selam_iletildi'],
      [N, 'Yokuştan biri koşarak iniyor. Nejat; önlüğü hâlâ üstünde, elinde bir anahtar halkası, nefes nefese.'],
      ['nejat', 'Kapıya kilit vurdular. Ferit’in adamları. Benim anahtarım artık hiçbir kapıyı açmıyor.'],
      ['kadir', 'Otur Nejat. Önce nefes al.']],
      ipucu: 'Nejat bu gece ya Ferit’in karşısına çıkacak ya da evine dönecek.',
      choices: [
        { t: '“Eve git Nejat. Yarın lazımsın, bu gece değil.”', to: 'i9', set: 'nejat_ev8' },
        { t: '“Yanımda dur. Ferit seni görsün.”', to: 'i9', set: 'nejat_yaninda8' }] },

    i9: { set: 'iskele', mood: 'gece', on: ['ferit', 'tahsin', 'nejat?nejat_yaninda8'], son: true, lines: [
      [N, 'Nejat anahtar halkasını cebine koyup yokuşa yürüyor. Kadir Baba arkasından “Uyu biraz” diye sesleniyor.', 'nejat_ev8'],
      [N, 'Nejat yanına geliyor. Önlüğünü çıkarıp katlıyor, kolunun altına sıkıştırıyor.', 'nejat_yaninda8'],
      [N, 'Motor gece iskeleye yanaştığında yanmış ambarın dibinde Beyaz Körfez bağlı. Bütün ışıkları yanıyor; güverteden eski bir gramofonun cızırtısı geliyor.'],
      [N, 'Güvertede iki kişi duruyor. Biri Ferit. Öbürü Tahsin; gözlüğü yerinde, elinde deri çantası.'],
      ['ferit', 'Hoş geldiniz. Bir haber vereyim: gazinonun rehnini bugün paraya çevirdim. Kapıya kendi kilidimi kendi elimle taktım. Yakamoz artık benim.'],
      ['ferit', 'Yedi günün sonunda o masaya ev sahibi olarak oturacağım. Babama da bir sandalye koyacağım.'],
      [N, 'Ferit Nejat’ı görünce gülümsüyor. “Nejat Bey, anahtarlarınızı yarın teslim alırım.” Nejat halkayı avucunda sıkıyor. “Benim halam bu iskelede şarkı söylerdi” diyor. Sesi titremiyor.', 'nejat_yaninda8'],
      [N, 'Tahsin gözlerini kaçırıyor. Ferit onun omzuna elini koyuyor.'],
      ['ferit', 'Tahsin Bey bana bir kâtibin suretini getirdi. Herkes bir gün getirir.'],
      ['ferit', 'Bu arada, adamlarımdan biri bu akşam Kumru’dan yüzerek döndü. Filikası bir şekilde kaçmış. Siz de oradaydınız galiba.', 'filika_coz'],
      ['ferit', 'Kumru güzel bir adadır. Kürkü buldunuz mu? Ben de arıyorum.', '!filika_coz']],
      gelecek: 'Gazinonun kapısına yabancı bir kilit vuruldu. Masanın başında oyma bir sandalye bekliyor.' }
  }
};
