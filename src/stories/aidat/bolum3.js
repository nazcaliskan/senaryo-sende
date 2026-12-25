import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 3: "Kediler Ne Gördü"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: ev (7 numara, Gülseren Hanım’ın dairesi), apartman (bahçe, lobi, Kaya’nın kapısı), kafe (Moda kahvecisi), sokak.
// KARAKTERLER: lal, remzi, gulseren, kaya, hulusi, ezgi, burak, nalan (mesajla).
// Okunan önceki bayraklar: k2_mesaj_herkes / k2_mesaj_nalan / k2_mesaj_sakla, k2_lal_dogru / k2_lal_teselli / k2_lal_sakla,
//   k1_soru_sor, kaya_yalan / kaya_dogru / kaya_numara.
// Büyük kararlar: k3_kedi_koru / k3_kedi_soyle / k3_kedi_ikna (c2), k3_kaya_anlasma / k3_kaya_tehdit / k3_kaya_flort (c3).
// Küçük bayraklar: defter_nalan / defter_biz, kedi_telefon / kedi_lal / kedi_birak, ezgi_soz / ezgi_sus, g3_nalan_*.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'a3_kedi', ad: 'Kediler ne gördü?', alt: 'Bir şirket adı, bir silinmiş kayıt ve gece bahçede olan bir komşu.',
      adimlar: [{ id: 'fatura', ad: 'Yükselen Asansör’ü araştır' }, { id: 'kahveci', ad: 'Kahvecide kulak kabart' }, { id: 'nalan', ad: 'Komisere haber ver' }], gerek: 2,
      odul: { guven: { lal: +1 }, not: 'Lal sana daha çok güveniyor · sezon ipucu: Yükselen Asansör’ün tek bir ortağı var, adı S. ile başlıyor.' } },
    { id: 'a3_yan', ad: 'Kapıcının zarfı', yan: true, alt: 'Remzi Efendi’nin ceketindeki zarf gittikçe kalınlaşıyor.',
      adimlar: [{ id: 'zarf', ad: 'Zarfı sor' }], odul: { guven: { remzi: +1 }, not: 'Remzi Efendi sana bir sır verdi.' } }],
  onceki: [
    ['Necdet Bey’in son mesajını bütün lobiye dinlettin. Ferruh Bey “kuruntu” dedi.', 'k2_mesaj_herkes'],
    ['Necdet Bey’in mesajını yalnızca Komiser Nalan’a dinlettin. Dosya açık kaldı.', 'k2_mesaj_nalan'],
    ['Necdet Bey’in mesajını kendine sakladın.', 'k2_mesaj_sakla'],
    ['Sığınak merdiveninin ampulü yanmamıştı, gevşetilmişti.'],
    ['Lal’e “kaza değil” dedin.', 'k2_lal_dogru'],
    ['Lal’in yanına oturdun, bir şey söylemedin.', 'k2_lal_teselli'],
    ['Lal’den şüpheni sakladın.', 'k2_lal_sakla'],
    ['Necdet Bey’in defterinin son sayfasında bir şirket adı vardı: Yükselen Asansör.']],
  nodes: {
    g3soguk: { set: 'apartman', mood: 'bahce', soguk: true, lines: [
      [N, 'Sabah yedi. Bahçede iki çam, bir çöp konteyneri ve on üç kedi var; on dördüncüsü konteynerin üstünde bekçilik yapıyor.'],
      [N, 'Bahçe yolunda bir baston ilerliyor ama hiç ses çıkarmıyor. Lastik ucu çakılların arasında sessizce batıp çıkıyor.'],
      [N, 'Sokağın başında beyaz bir belediye minibüsü duruyor. Kediler minibüsü herkesten önce görüyor.']],
      next: 'c0' },

    c0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 3 · Kediler Ne Gördü', on: ['lal'], lines: [
      [N, 'Lal gece kolilerin arasındaki koltukta, yeşil defter kucağında uyuyakalmış. Uyandığında bir an nerede olduğunu bilemiyor, sonra defteri görüp her şeyi hatırlıyor.'],
      ['lal', 'Rüyamda dedem bana para üstü veriyordu. İki kere saydı. Hep iki kere sayardı.'],
      [N, 'Telefonundan “Yükselen Asansör”ü aratıyorsun. Bir internet sitesi yok, bir telefon numarası yok. Yalnızca bir adres çıkıyor: Kartal’da bir ara sokak.'],
      ['lal', 'Bak, dedem kenarlara not almış. “Ocak bakımı yapıldı mı? Remzi’ye sor.” “Şubat bakımı yapıldı mı? Remzi’ye sor.” Altı yıl boyunca her ay.'],
      [N, 'Lal sayfaları çevirirken yüzü ciddileşiyor. Sana dönüyor.'],
      ['lal', 'Dün bana “kaza değil” dedin. Bütün gece bunu düşündüm. Haklısın.', 'k2_lal_dogru'],
      ['lal', 'Dün yanıma oturdun. Sonra da kapını açtın. Bunu dedem görse sevinirdi.', 'k2_lal_teselli'],
      ['lal', 'Bana bir şey söylemiyorsun, biliyorum. Ama defteri ben getirdim. Bunu birlikte okuyacağız.', 'k2_lal_sakla']],
      ipucu: 'Bir defteri polise vermek onu güvene alır. Kendin okumak ise sana zaman kazandırır.',
      choices: [
        { t: '“Defterin fotoğraflarını hemen komisere yollayalım.”', to: 'c0b', set: 'defter_nalan', guven: { nalan: +1 }, adim: 'a3_kedi.fatura' },
        { t: '“Önce şirketi biz bulalım. Sonra komisere götürürüz.”', to: 'c0b', set: 'defter_biz', guven: { lal: +1 }, adim: 'a3_kedi.fatura' }] },

    c0b: { set: 'ev', mood: 'safak', on: ['lal'], lines: [
      [N, 'Yirmi sayfayı tek tek fotoğraflayıp komisere yolluyorsun. Cevap iki dakikada geliyor: “aldım şirkete bakıyorum sen de bak”.', 'defter_nalan'],
      [N, 'Lal defteri kapatıp göğsüne bastırıyor. “Önce biz” diyor. “Dedem de önce kendisi bakardı, sonra konuşurdu.”', 'defter_biz'],
      ['lal', 'Remzi Efendi’ye soralım o zaman. Dedem her ay ona sormuş. Remzi Efendi her ay ne demiş?'],
      [N, 'Pencereden aşağı bakıyorsun. Belediye minibüsü apartmanın önüne yanaşmış; iki görevli elinde kafeslerle bahçe kapısını açmaya çalışıyor.'],
      ['lal', 'Kediler! Bunlar Gülseren Hanım’ın kedileri. Kısırlaştırmalarını ben yaptım, hepsinin küpesi var.']],
      next: 'g3remzi' },

    g3remzi: { set: 'apartman', on: ['remzi'], lines: [
      [N, 'Lobiden geçerken Remzi Efendi’yi posta kutularının önünde görüyorsun. Bir zarfı aceleyle ceketinin iç cebine sokuyor. Zarf dünkünden kalın.'],
      ['remzi', 'Günaydın. Belediye geldi, Gülseren Hanım kapısını açmıyor. Ben de açmam. Açarsam kediler gider.'],
      [N, '“Remzi Efendi, Necdet Bey asansör bakımını her ay sana sormuş. Bakımcılar geliyor muydu?” diye soruyorsun.'],
      ['remzi', 'Asansörcü mü? Ben altı yılda bir tane asansörcü görmedim. Asansörü ben tamir ederim, tornavidayla. Necdet Bey her ay sorardı, ben her ay aynısını derdim.'],
      ['remzi', 'Toplantıda faturaları sen sordun ya. O geceden beri herkes seni konuşuyor.', 'k1_soru_sor'],
      [N, 'Elini yine ceketinin iç cebine götürüyor. Zarfın içinde kâğıt paralar var, onu hissedebiliyorsun.']],
      ipucu: 'Kapıcının zarfı ya bir sırdır ya bir yük. Sormak ikisini de açar.',
      choices: [
        { t: '“O zarfta ne var Remzi Efendi?”', to: 'g3remzi2', set: 'zarf_sor', adim: 'a3_yan.zarf' },
        { t: 'Sorma. Bahçeye koş, kedilere yetiş.', to: 'c1', set: 'zarf_birak' }] },

    g3remzi2: { set: 'apartman', on: ['remzi'], lines: [
      ['remzi', 'Elektrik, doğalgaz, su. Hepsi tek zarfta. Ben öderim, Necdet Bey öyle isterdi.'],
      [N, 'Elektrik faturası bankadan otomatik ödeniyor; salı akşamki toplantıda Necdet Bey söylemişti. Remzi Efendi yüzüne bakmıyor.'],
      ['remzi', 'Tamam, yalan. Aidatlar. Necdet Bey öldü, banka hesabı kime kaldı bilmiyorum. Yatırırsam kaybolur diye korktum. Kimseye söyleme, para bende güvende.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Söylemem, makbuz kes.', y: 1, cevap: 'Kesiyorum. Hepsini kestim.' }, { t: '(başını salla)', y: 0 }, { t: 'Bu çok kötü görünür.', y: -1, cevap: 'Görünür. Ben ne yapayım?' }] }],
      next: 'g3z' },

    c1: { set: 'apartman', mood: 'bahce', on: ['gulseren', 'lal'], lines: [
      [N, 'Bahçede iki görevli kafes kuruyor. Gülseren Hanım penceresinin ardından bağırıyor: “Onlar kayıtlı! Kısır! Aşılı!” Kediler çamların altına kaçmış.'],
      [N, 'Görevlilerden biri bir kâğıt gösteriyor: “Lale Apartmanı yönetiminden şikâyet. Gece besleme, gürültü, koku.” Tarih dün sabah, imza yok.'],
      ['gulseren', 'Necdet Bey yazmaz bunu! O kedilere kızardı ama yazmazdı. Bunu başkası yazdı!'],
      [N, 'Lal önlüğünü giyip görevlilere doğru yürüyor. Sen de yanındasın; kafeslerden biri çoktan kapanmış, içinde sarı ve huysuz bir kedi var. Adı Necdet.']],
      ipucu: 'Gülseren Hanım kedileri için ne yaptığını unutmaz. Komiser de kimin yönetim adına konuştuğunu öğrenir.',
      choices: [
        { t: 'Belediyeyi ara: “Yönetim adına arıyorum, şikâyeti geri çekiyoruz.”', to: 'c1b', set: 'kedi_telefon', guven: { gulseren: +1, nalan: -1 } },
        { t: '“Lal, sen veterinersin. Kedileri kendi hastan olarak yaz.”', to: 'c1b', set: 'kedi_lal', guven: { gulseren: +2, lal: +1 } },
        { t: 'Karışma. Belediyenin işi bu.', to: 'c1b', set: 'kedi_birak', guven: { gulseren: -2 } }] },

    c1b: { set: 'apartman', mood: 'bahce', on: ['gulseren', 'lal'], lines: [
      [N, 'Telefonda sesini olabildiğince resmî tutuyorsun. Memur “yönetici vefat etmemiş miydi” diye soruyor; “vekâleten” diyorsun. Görevliler kafesi açıp gidiyor.', 'kedi_telefon'],
      [N, 'Lal kliniğinin kâşesini görevlinin kâğıdına basıyor: “On dört kedi, tedavi altında.” Görevli omuz silkip kafesi açıyor.', 'kedi_lal'],
      [N, 'Bir kenarda duruyorsun. Görevliler iki kediyi minibüse koyuyor. Gülseren Hanım’ın penceresi bir daha açılmıyor.', 'kedi_birak'],
      [N, 'Necdet adlı sarı kedi kafesten çıkıp doğruca senin ayaklarının dibine geliyor, sonra sana tıslıyor.', '!kedi_birak'],
      [N, 'Bir süre sonra iki numaranın kapısı aralanıyor. Gülseren Hanım seni içeri çağırıyor, bastonuyla.']],
      next: 'c2' },

    c2: { set: 'ev', on: ['gulseren', 'lal'], lines: [
      [N, 'İki numara kedi tüyü, naftalin ve demlenmiş çay kokuyor. Duvarda bir adamın fotoğrafı var: kocası Halit Bey, emekli vapur kaptanı.'],
      ['gulseren', 'Halit derdi ki, kafa unutur, kâğıt unutmaz. Kırk yıldır her gece deftere yazarım. Hangi kedi geldi, kim kapıdan girdi, kim çıktı.'],
      [N, 'Önüne spiral bir defter koyuyor. Salı gecesinin sayfası açık.'],
      ['gulseren', 'On biri yirmi, bahçe, Tarçın ve Necdet. On biri kırk beş, sığınağın penceresinde ışık. On biri elli iki, merdivende tık tık, aşağıdan yukarı.'],
      ['gulseren', 'Komisere “erken yattım” dedim. Gece beslediğimi yazarlarsa belediye kedileri toplar. Bugün gördün işte. Ne olur kimseye söyleme.'],
      [N, 'Lal defterdeki saatlere bakıyor, sonra sana. Necdet Bey’in mesajı on bir otuz sekizdeydi. Merdivendeki tık sesi on bir elli ikide.'],
      [N, 'Gülseren Hanım’ın titreyen elleri defterin üstünde. Bu sayfa bir komiserin elinde başka bir anlama gelir.']],
      ipucu: 'Gülseren Hanım’ın defteri bir gün herkesin önünde okunabilir. Ya da hiç okunmaz. Bunu senin sözün belirleyecek.',
      choices: [
        { t: '“Söz veriyorum, kimseye söylemeyeceğim. Kediler de sizde kalacak.”', to: 'c2b', set: 'k3_kedi_koru', guven: { gulseren: +2, nalan: -1 },
          buyuk: 'Gülseren Hanım’ın sırrını saklayacağına söz verdin.' },
        { t: '“Bunu Komiser Nalan’a söylemem lazım. Bu bir cinayet olabilir.”', to: 'c2b', set: 'k3_kedi_soyle', guven: { nalan: +2, gulseren: -2 },
          buyuk: 'Gülseren Hanım’ın defterini komisere söyleyeceğini söyledin.' },
        { t: '“Komisere siz söyleyin. Ben yanınızda olurum, kedileri de Lal korur.”', to: 'c2b', set: 'k3_kedi_ikna', guven: { gulseren: +1, nalan: +1, lal: +1 },
          buyuk: 'Gülseren Hanım’ı komisere kendisinin gitmesi için ikna ettin.' }] },

    c2b: { set: 'ev', on: ['gulseren', 'lal'], lines: [
      [N, 'Gülseren Hanım derin bir nefes alıp defteri kapatıyor ve elini tutuyor. Eli kuru ve ince, avucunda kedi tüyü var.', 'k3_kedi_koru'],
      ['gulseren', 'Halit’ten sonra bana söz veren ilk insansın. Tutarsın, biliyorum.', 'k3_kedi_koru'],
      [N, 'Gülseren Hanım defteri göğsüne çekiyor. “Sen de onlardansın demek” diyor. Çayı daha içmeden kalkıp kapıyı gösteriyor.', 'k3_kedi_soyle'],
      [N, 'Lal kapıda sana bakıyor; yüzünde “haklısın ama” diyen bir ifade var. Komisere mesaj yazarken parmakların ağırlaşıyor.', 'k3_kedi_soyle'],
      [N, 'Gülseren Hanım uzun süre susuyor. Sonra bastonuna dayanıp kalkıyor. “Halit olsa sen haklısın derdi” diyor. “Yarın karakola giderim. Sen de gel.”', 'k3_kedi_ikna'],
      ['lal', 'Kedileri ben kliniğe yazarım Gülseren Hanım. Belediye artık dokunamaz.', 'k3_kedi_ikna'],
      [N, 'Çıkarken kapının yanındaki kediler sırayla sana bakıyor. Gülseren Hanım’ın sesi arkandan geliyor: “Dört numaranın kapısında kırmızı bir ışık yanar. O gece de yanıyordu.”']],
      next: 'c2f' },

    c2f: { set: 'apartman', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Lobide posta kutularının üstüne yeni bir kâğıt asılmış. Daktiloyla yazılmış gibi düzgün bir bilgisayar yazısı: “Ortak alanlara ve bahçeye mama bırakmak yasaktır. Yönetim adına, F.”'],
      [N, 'Ferruh Bey kâğıdın önünde, bastonuna dayanmış, köşesini düzeltiyor. Seni görünce başını hafifçe eğiyor.'],
      ['ferruh', 'Geçici yönetici olarak bir düzen kurmak zorundayım. Belediyeye de bu sabah bilgi verdim. Necdet’in zamanında her şey gevşemişti.'],
      [N, 'Belediyenin kâğıdındaki tarih dün sabahtı. Necdet Bey öldüğü saatlerde, yani. Gülseren Hanım kapısından çıkıp bastonunu kâğıda doğru kaldırıyor.'],
      ['gulseren', 'Sen yazdın demek! Necdet’in cenazesi kalkmadan kedilerimi şikâyet ettin!'],
      ['ferruh', 'Gülseren Hanım, usulüne uygun bir başvuru yaptım. Sesinizi yükseltmeniz bir şey değiştirmez. Yalan söyleyenin sesi yükselir, bilirsiniz.'],
      [N, 'Gülseren Hanım bir an susuyor, sonra kâğıdı duvardan koparıp buruşturuyor. Ferruh Bey sana bakıyor; bu sahneye şahit olduğundan memnun gibi.']],
      ipucu: 'Ferruh Bey sana ne kadar dikkat ettiğini gizlemiyor. Ona nasıl karşılık verdiğini de unutmayacak.',
      choices: [
        { t: '“Şikâyeti Necdet Bey öldüğü sabah yazmışsınız. Acele etmişsiniz.”', to: 'c2g', set: 'ferruh_sikayet_sor', guven: { gulseren: +1, nalan: +1 } },
        { t: 'Gülseren Hanım’ın koluna gir, onu içeri götür.', to: 'c2g', set: 'ferruh_sikayet_gec', guven: { gulseren: +1 } },
        { t: '“Haklısınız Ferruh Bey, bir düzen lazım.”', to: 'c2g', set: 'ferruh_sikayet_hak', guven: { gulseren: -2 } }] },

    c2g: { set: 'apartman', on: ['ferruh'], lines: [
      ['ferruh', 'Acele değil, öngörü. Siz ses kurguluyorsunuz, ben dosya kurgulardım. Her şeyin bir sırası vardır.', 'ferruh_sikayet_sor'],
      [N, 'Gülseren Hanım koluna yaslanıp kapısına kadar yürüyor. “Halit olsa onu vapurdan atardı” diye mırıldanıyor.', 'ferruh_sikayet_gec'],
      [N, 'Ferruh Bey gülümsüyor. Gülseren Hanım’ın kapısı sertçe kapanıyor; ardından bir kedi bağırıyor.', 'ferruh_sikayet_hak'],
      [N, 'Ferruh Bey merdivene dönüyor. Pirinç uç mermere her vurduğunda kulağın sesi kaydediyor: tık, bir kısa sessizlik, tık. Uç biraz oynuyor, ikinci bir ince tıkırtı daha duyuluyor.'],
      [N, 'Bu ince ikinci tıkırtıyı daha önce de duydun. Kırk iki saniyelik bir mesajın son iki saniyesinde.', 'mesaj_dinle']],
      next: 'c3' },

    c3: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Dört numaranın kapı zilinin üstünde küçük, siyah, yuvarlak bir kamera var. Kırmızı ışığı yanıp sönüyor. Zile basmadan kapı açılıyor; Kaya seni ekranında görmüş.'],
      ['kaya', 'Hoş geldin komşu. Kahve? Şarap? Sabah on bir ama ben yargılamam.'],
      [N, 'Ona kamerayı soruyorsun. Kaya telefonundaki uygulamayı açıp salı gecesinin kayıtlarını gösteriyor. On bir yirmiden gece yarısına kadar boş.'],
      ['kaya', 'Şarjı bitmiş. Olur öyle. Sabaha kadar kaydetmemiş.'],
      [N, 'Ekranın altında küçük bir satır var: “Silinen kayıtlar: 1.” Kaya’nın başparmağı tam o satırın üstünde duruyor.'],
      [N, 'Kaya sana kahveyi uzatırken gözlerini kaçırıyor. Dün Norveçliler için ona yardım ettin; bunu ikiniz de hatırlıyorsunuz.', 'kaya_yalan'],
      [N, 'Kaya dün komisere doğruyu söylediğini unutmamış. Sesinde bir mesafe var.', 'kaya_dogru'],
      [N, 'Kırk dakikalık bir boşluk ve bir silinme işareti. Kaya kanepeye oturup bacak bacak üstüne atıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kahve olsun.', y: 1, cevap: 'Kahve. Ciddi bir ziyaret yani.' }, { t: '(kameraya bak)', y: 0 }, { t: 'İkisi de olmasın.', y: -1, cevap: 'Peki. Su da yok o zaman.' }] }],
      ipucu: 'Kaya’dan bir şey alacaksan karşılığında ne vereceğini seç. Bu seçim onun sana nasıl bakacağını değiştirir.',
      choices: [
        { t: '“Airbnb’ni kimseye söylemem. Sen de o kırk dakikayı bana ver.”', to: 'c3b', set: 'k3_kaya_anlasma', guven: { kaya: +1 },
          buyuk: 'Kaya’yla anlaştın: senin sessizliğin, onun kaydı.' },
        { t: '“Bu kayıt silinmiş Kaya. Komiser bunu benden önce öğrenirse sana yazık olur.”', to: 'c3b', set: 'k3_kaya_tehdit', guven: { kaya: -2, nalan: +1 },
          buyuk: 'Kaya’yı komiserle tehdit ettin.' },
        { t: 'Yanına otur, gülümse: “Yalan söylerken çok tatlı oluyorsun, biliyor musun?”', to: 'c3b', set: 'k3_kaya_flort', guven: { kaya: +2 },
          buyuk: 'Kaya’yla flört ettin. O bunu ciddiye aldı.' }] },

    c3b: { set: 'apartman', on: ['kaya'], lines: [
      ['kaya', 'Anlaştık. Ama bil ki bu binada bana ilk anlaşma teklif eden sensin. Necdet Bey bile pazarlık etmezdi.', 'k3_kaya_anlasma'],
      ['kaya', 'Komiser mi? Peki. Ben de sana bir şey söyleyeyim: bu binada herkesin bir kaydı var. Seninki de bir gün çıkar.', 'k3_kaya_tehdit'],
      [N, 'Kaya bir an duraksıyor, sonra gerçekten, gözleriyle gülüyor. “Tatlı mı?” diyor. “Bunu bana en son teyzem söylemişti. Sekiz yaşındaydım.”', 'k3_kaya_flort'],
      ['kaya', 'O gece Norveçliler parti verdi. İki kişinin kaldığı bir eve on beş kişi geldi. Kayıt ortaya çıkarsa teyzem dairesini elimden alır. O yüzden sildim.'],
      ['kaya', 'Ama telefondan silinen bulutta otuz gün durur. Bulutun şifresi teyzemde. Almanya’da. Yarın ararım.'],
      [N, 'Kapıdan çıkarken Kaya kolunu tutuyor. “Kırk dakikada partiden başka bir şey de olabilir, değil mi?” diye soruyor. Cevap vermeden merdivene yürüyorsun.']],
      next: 'c3d' },

    c3d: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Merdivende Hulusi bekliyor. Elinde yine bir dosya, yüzünde emlakçı gülümsemesi. Seni görünce dosyayı kapatıyor.'],
      ['hulusi', 'Komşu! Duydum, Yükselen Asansör’ü soruyormuşsun. Lal Hanım bana sordu da. Kartal’daysa ben bilirim, Kartal benim memleketim.'],
      ['hulusi', 'O sokakta bir kahvehane, bir terzi, bir de kepenk kapalı bir dükkân var. Asansörcü yok. Hiç olmadı.'],
      [N, '“Kimin dükkânı?” diye soruyorsun. Hulusi omuz silkiyor ama sesini alçaltıyor.'],
      ['hulusi', 'Bilmem. Ama Moda’daki kahvecide sor. Orada emekliler gazete okur, Ticaret Sicil Gazetesi bile okuyan var. Hepsi kim kimin şirketini açtı bilir.'],
      [N, 'Sonra yine eski hâline dönüyor. “Bir de on iki numara satılırsa söyle” diyor. “Komisyonun yarısını sana veririm. Şaka. Üçte birini.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sağ ol Hulusi.', y: 1, cevap: 'Sağ olma, komisyon olsun.' }, { t: '(not al)', y: 0 }, { t: 'Her şeyi biliyorsun.', y: 0, cevap: 'Emlakçı bilir. Bilmeyen kira toplar.' }] }],
      next: 'g3ara' },

    g3ara: { set: 'kafe', lines: [
      [N, 'Moda’nın köşesindeki eski kahveci. Lal’le buluşmana on dakika var. Masalar emeklilerle dolu; gazete hışırtısı, kaşık sesi ve bir radyodan haber bülteni geliyor.']],
      ipucu: 'Emeklilerin okuduğu gazeteler, duvardaki eski fotoğraflar ve kahvecinin veresiye defteri. Hepsi bir şey hatırlar.',
      oyun: { tur: 'ara', soru: 'Lal gelmeden kahveciyi kolaçan et.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabure', ad: 'Kanepe', t: 'Kanepede unutulmuş bir Ticaret Sicil Gazetesi. Kırmızıyla işaretli ilan: “Yükselen Asansör Ltd. Şti., 2019, Kartal.” Ortağın adı yırtık.' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', t: 'Duvarda 1974’ten bir fotoğraf: Lale Apartmanı’nın inşaatı. Önünde iki genç adam poz veriyor. Biri ince ve gözlüklü, biri bastonsuz ama aynı duruşta.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada kahvecinin veresiye defteri açık kalmış. Necdet Bey’in sayfasında yirmi iki yıl boyunca tek bir borç yok.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıkta bir önlük asılı. Cebindeki fişte “Necdet Bey’in kahvesi: sade, yanında bardak su” yazıyor; biri yanına kurşun kalemle küçük bir yıldız koymuş.' },
          { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Beyaz duvarda bir levha asılı: “Burada sigara içilmez, tavla oynanır.”' },
          { yer: 'tezgah', ad: 'Gri sandalye', bos: true, t: 'Gri sandalyenin altında bir kedi uyuyor. Gülseren Hanım’ın kedilerinden biri, küpesinden belli.' }] },
      choices: [
        { t: 'Kahveciyi kolaçan ettin.', to: 'c4', sonuc: 'tamam', adim: 'a3_kedi.kahveci', set: 'g3_gazete' },
        { t: 'Kahvecide oyalandın.', to: 'c4', set: 'g3_kahve_yarim' }] },

    c4: { set: 'kafe', on: ['ezgi', 'lal'], sure: 10, lines: [
      [N, 'Lal gelip karşına oturuyor. Sen ona gazetedeki yırtık ilanı anlatırken masanıza bir gölge düşüyor. Ezgi, öğle arasında, elinde bir kahve.'],
      ['ezgi', 'Selam. Büro iki sokak ötede. Yükselen Asansör’ü soruyormuşsunuz, Hulusi her yere söylemiş.'],
      ['ezgi', 'Ticaret sicilinde ortakları bulabilirim. Büronun aboneliği var. Ama bir şey isteyeceğim.'],
      [N, 'Ezgi kahvesini masaya bırakıyor, elleri bardağın etrafında. Sesi bir an titriyor.'],
      ['ezgi', 'Polis sığınağı açacak, biliyorum. Orada bir şey bulursanız, önce bana söyler misiniz? Polise değil. Önce bana.'],
      [N, 'Lal masanın altından dizine dokunuyor. Bir şey söyleyecekse şimdi söylemen gerek.']],
      ipucu: 'Ezgi bir şeyi korumaya çalışıyor. Ona söz verirsen o sözü bir gün tutman gerekecek.',
      choices: [
        { t: '“Söz. Önce sana söylerim.”', to: 'c4b', set: 'ezgi_soz', guven: { nalan: -1 } },
        { t: '“Söz veremem Ezgi. Ama yardımın için teşekkür ederim.”', to: 'c4b', set: 'ezgi_hayir', guven: { nalan: +1 } },
        { t: 'Bir şey söyleme. Kahveni iç.', to: 'c4b', set: 'ezgi_sus', varsayilan: true }] },

    c4b: { set: 'kafe', on: ['ezgi', 'lal'], lines: [
      [N, 'Ezgi rahatlayıp gülümsüyor. “Akşam yazarım” diyor. Kalkarken sandalyesini masaya özenle itiyor.', 'ezgi_soz'],
      [N, 'Ezgi bir an sana bakıyor, sonra başını sallıyor. “Dürüstsün” diyor. “Bu daha kötü.” Yine de akşam yazacağını söylüyor.', 'ezgi_hayir'],
      [N, 'Sessizliğini evet diye anlıyor. “Akşam yazarım” diyor ve kahvesini bırakıp çıkıyor.', 'ezgi_sus'],
      ['lal', 'Burak’ı koruyor. O gece ben de Burak’ı gördüm.'],
      [N, '“Sen nereden gördün?” diye soruyorsun. Lal kahvesini bırakıyor.'],
      ['lal', 'Dedem telefonu açmayınca nöbetten çıkıp saat birde buraya geldim. Dış kapı kilitliydi, camdan baktım. Lobide Burak bir çuvalla duruyordu. Zil çalmadan döndüm. Bunu kimseye söylemedim.']],
      next: 'g3nalan' },

    g3nalan: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Sahilden dönerken telefonun titriyor. Komiser Nalan. Mesajlarında nokta yok, virgül yok, selam da yok.']],
      ipucu: 'Komiser her şeyi duymak istemez. Ama duyduğu şeyi kimden duyduğunu unutmaz.',
      oyun: { tur: 'sohbet', kim: 'nalan', soru: 'Komiser Nalan yazıyor.', akis: [
        ['nalan', 'kulak ne var ne yok'],
        ['nalan', 'defteri aldım teşekkür', 'defter_nalan'],
        ['nalan', 'gülseren hanım yarın geliyormuş sen mi ikna ettin', 'k3_kedi_ikna'],
        { secenek: [
          { t: 'Yükselen Asansör diye bir şirket var. Hiç asansörcüsü yok.', y: 1, sonuc: 'sirket', cevap: [['nalan', 'biliyorum dün akşamdan beri bakıyorum'], ['nalan', 'ortağını bulursan bana söyle']] },
          { t: 'Gülseren Hanım o gece bahçedeydi. Bir defteri var.', y: 1, sonuc: 'gulseren', cevap: [['nalan', 'tamam'], ['nalan', 'yaşlı kadını korkutmadan alırım']] },
          { t: 'Bir şey yok şimdilik.', y: -1, cevap: [['nalan', 'şimdilik'], ['nalan', 'güzel kelime']] }] },
        ['nalan', 'yarın sığınağın mührünü açıyorum saat dokuz'],
        ['nalan', 'gel'],
        { secenek: [
          { t: 'Gelirim.', y: 1, cevap: [['nalan', 'kahve getirme kendim içerim']] },
          { t: 'Bir şey bulacak mıyız sence?', y: 0, cevap: [['nalan', 'her zaman bir şey bulunur soru ne bulunacağı']] }] }],
        sonucMetni: { iyi: 'Komiser bir emoji gönderiyor: tek bir başparmak. Bu ondan beklenebilecek en sıcak şey.', orta: 'Komiser “tamam” yazıp çevrimdışı oluyor.', kotu: 'Komiser yazmayı bırakıyor. Görüldü.' } },
      choices: [
        { t: 'Komisere şirketi anlattın.', to: 'c4s', sonuc: 'sirket', set: 'g3_nalan_sirket', adim: 'a3_kedi.nalan', guven: { nalan: +1 } },
        { t: 'Komisere Gülseren Hanım’ı anlattın.', to: 'c4s', sonuc: 'gulseren', set: 'g3_nalan_gulseren', adim: 'a3_kedi.nalan', guven: { nalan: +1, gulseren: -1 } },
        { t: 'Komiserle yazıştın.', to: 'c4s', set: 'g3_nalan_yazisti' }] },

    c4s: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Moda sahilinde, bankların önünden yürüyorsunuz. Martılar, köpekler ve bisikletliler. Lal elini cebine sokmuş, bir taşa basıp duruyor.'],
      ['lal', 'Cenaze pazar öğlen. Otopsi yüzünden geç kaldı. Moda Camii. Sonra Karacaahmet. Herkes gelecek. Ferruh Bey de gelecek, değil mi?'],
      [N, '“Gelir” diyorsun. “Kırk yıllık komşusu.” Lal başını sallıyor ama gözü denizde.'],
      ['lal', 'Dedem toplantılarda hep son sözü kendisi söylerdi. Cenazede de birinin bir şey söylemesi lazım. Ben söyleyemem, ağlarım.'],
      ['lal', 'Sen söyler misin? Onu iki gün tanıdın, biliyorum. Ama seni seçmiş. Şahidim olsun demiş.']],
      ipucu: 'Bir cenazede kimin konuştuğunu herkes hatırlar. Kimin arkada durduğunu da.',
      choices: [
        { t: '“Söylerim Lal. Kısa ve doğru.”', to: 'c5k', set: 'cenaze_konus', guven: { lal: +1 } },
        { t: '“Gülseren Hanım konuşsun. Onu kırk yıldır tanıyor.”', to: 'c5k', set: 'cenaze_gulseren', guven: { gulseren: +1, lal: +1 } },
        { t: '“Ben arkada dururum. Ama yanında olurum.”', to: 'c5k', set: 'cenaze_arka' }] },

    c5: { set: 'apartman', on: ['burak'], lines: [
      [N, 'Apartmana döndüğünde lobide Burak’ı görüyorsun. Elinde moloz dolu bir çuval var, üstü başı toz. Seni görünce çuvalı bırakmadan duruyor.'],
      ['burak', 'Lal Hanım bir şey dedi mi? O gece beni gördüğünü söyledi mi? Yani ben molozu indiriyordum. Tadilat. Gece de iniyorum, gündüz olmuyor.'],
      [N, 'Bodrumdan, kazan dairesinin önünden boğuk bir uğultu geliyor. Kazan çalışmıyor; ekim ayında kalorifer yanmaz.'],
      ['burak', 'O uğultu kazan. Eski kazan. Gece de öyle öter. Sen ses işindesin, bilirsin.'],
      [N, 'Uğultunun bir kazanın sesi olmadığını biliyorsun. Bu ses daha ince, daha düzenli; vantilatör gibi. Burak yüzüne bakarak yalan söylemeyi beceremiyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bilirim, evet.', y: 0, cevap: 'Tamam. Güzel. Tamam.' }, { t: '(uğultuyu dinle)', y: 0 }, { t: 'Burak, o kazan değil.', y: 1, cevap: 'Değil mi? Ne o zaman? Neyse. İyi geceler.' }] }],
      next: 'c6' },

    c6: { set: 'ev', mood: 'gece', son: true, on: ['lal'], lines: [
      [N, 'Gece on bir. Lal bu gece kendi evine gitti ama gitmeden telefonunu masanda unuttu, sonra döndü, aldı, bir daha unuttu. En son kapıda “yarın dokuzda” dedi.'],
      [N, 'Ezgi’den bir mesaj geliyor: “Yükselen Asansör Ltd. Şti. Tek ortak, S. A. Tam adı yarın sabah. Kuruluş tarihinden bir hafta sonra Lale Apartmanı’yla bakım sözleşmesi imzalamışlar. Sözleşmede onay: F.”'],
      [N, 'Bir şirket, bir sözleşme ve iki harf: S. A. ve F. Yukarıdan, on bir numaradan, pipo kokusu merdiven boşluğuna iniyor.'],
      [N, 'Kulaklığını takıp bodrumdan gelen uğultuyu kaydediyorsun. Dalga formunda düzenli, ince bir çizgi var; bir motorun değil, bir sürü küçük fanın sesi.'],
      [N, 'Sarı kedi kolilerin üstünde uyuyor. Uğultu yükselince başını kaldırıyor, kulaklarını merdivene doğru çeviriyor ve bir süre öyle kalıyor.', 'kedi_ev'],
      [N, 'Gülseren Hanım’ın penceresinde sarı bir gölge oturuyor. Necdet, merdivene bakıyor. Gülseren Hanım ışığı söndürmüş ama perdesini kapatmamış.', 'kedi_gulsere'],
      [N, 'Lal’den bir mesaj: “Necdet nasıl? Mama kabını mutfağın köşesine koy, kapının önüne değil.”', 'kedi_ev'],
      [N, 'Masanın çekmecesinde Remzi Efendi’yle imzaladığınız zarf duruyor. On bir daire, elli beş bin lira.', 'zarf_tutanak'],
      [N, 'Tavandan, on bir numaradan, bir sandalyenin sürüklendiğini duyuyorsun; sonra yine sessizlik.'],
      [N, 'Uğultu bir an kesilip yeniden başlıyor.'],
      [N, 'Yarın sabah dokuzda sığınağın mührü açılacak. Bodrumdaki uğultu gece boyunca hiç susmuyor.']],
      gelecek: 'Sığınağın kapısı yarın açılıyor. İçinde bir klasörün boşluğu, bir uğultunun kaynağı ve bir anahtarın izi var.' },

    // ---- genişletme (2026-12): Remzi'nin zarfına tutanak, eve gelen sarı kedi
    g3z: { set: 'apartman', on: ['remzi'], soru: 'Zarfı ne yapıyorsun?', lines: [
      [N, 'Remzi Efendi zarfı yarım çıkarıp gösteriyor. İçinde katlanmış banknotlar ve bir kâğıt: daire numaraları, yanlarında tikler. On iki dairenin on biri ödemiş.'],
      [N, '“Necdet Bey her ayın beşinde bankaya yatırırdı,” diyor. “Bu ay beşi gelmedi.”'],
      [N, 'Merdivenden bir kapının açıldığını duyuyorsunuz. Remzi Efendi zarfı hemen geri sokuyor.']],
      ipucu: 'Bu para Remzi Efendi’nin elinde güvende. Ama bir gün “nerede” diye sorulursa, cevabı kâğıtta olmalı.',
      choices: [
        { t: '“Bir tutanak yazalım. Kaç para, hangi daireler. İkimiz imzalayalım.”', to: 'g3z2', set: 'zarf_tutanak', guven: { remzi: +1 } },
        { t: '“Kimseye söylemem Remzi Efendi. Sende dursun.”', to: 'g3z2', set: 'zarf_sir' }] },

    g3z2: { set: 'apartman', on: ['remzi'], lines: [
      [N, 'Posta kutularının üstünde, bir zarfın arkasına yazıyorsunuz: “On bir daire, elli beş bin lira, Remzi Efendi’de. Tarih, iki imza.” Remzi Efendi imzasını üç kere atıyor; elleri titriyor.', 'zarf_tutanak'],
      [N, 'Remzi Efendi başını sallıyor. “Allah razı olsun,” diyor. Ceketinin iç cebini iki kere sıvazlıyor, sonra bahçeye bakıyor.', 'zarf_sir'],
      [N, 'Bahçeden Gülseren Hanım’ın sesi yükseliyor. Belediye görevlileri kafes kuruyor.']],
      next: 'c1' },

    c5k: { set: 'apartman', on: ['lal'], soru: 'Kediyi ne yapıyorsun?', lines: [
      [N, 'Apartmanın kapısında sarı kedi Necdet seni bekliyor. Sabah sana tıslamıştı; şimdi bacaklarına sürünüyor ve seninle birlikte içeri giriyor.'],
      [N, 'Lal arkandan geliyor. “Dedemin adını taşıyan kedi,” diyor yorgun bir gülümsemeyle. “Kimseye gitmez. Sana geldi.”'],
      [N, '“Bu gece bende kalabilir mi?” diye soruyor Lal. “Kliniğe götürsem korkar. Gülseren Hanım’ın da on dört kedisi var zaten.”']],
      ipucu: 'Bir kedi bir gece kalır. Ama bu apartmanda kediler insanlardan çok şey duyar.',
      choices: [
        { t: 'Kapıyı aç. “Gir bakalım Necdet.”', to: 'c5', set: 'kedi_ev', guven: { lal: +1 } },
        { t: '“Gülseren Hanım’a götürelim. Orada daha rahat eder.”', to: 'c5', set: 'kedi_gulsere' }] }
  }
};
