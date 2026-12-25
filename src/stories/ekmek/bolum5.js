import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 5: "Sekiz On İki"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: avukat_burosu/gece (soğuk açılış, Viral Medya kat 14), ev (kargo), sokak (Maslak), avukat_burosu (Tuna'nın ofisi),
//   resmi_daire (marka ofisi), kafe (fırın), ev/gece.
// KARAKTERLER: tuna, anne, mujgan (mesajla), gamze, hamdi, doruk (mesajla).
// Okunan önceki bayraklar: k4_mujgan_sakla / _soyle, k4_berk_dinle / _ifsa, k2_kart_al / _yirt, anne_arastir, k3_ucu_eve,
//   k3_kuyruk_uc / _imza / _kural, altin_soyle, doruk_satma / doruk_sat, k2_reklam_evet.
// Büyük kararlar: k5_itiraz_kendi / k5_itiraz_firin (e5; Uççu fikri varsa uc_fikir de konur), k5_sozlesme_imza / k5_sozlesme_red (e8).
// Deliller: adres (e1, her yolda), basvuru (e3, her yolda).

export const cast = {};

export const bolum5 = {
  start: 'e0',
  gorevler: [
    { id: 'e5_marka', ad: 'Bir gün dokuz dakika', alt: 'Cümlen artık bir şirketin başvurusunda. İtiraz etmek için kanıt, sözleşmeyi okumak için sabır lazım.',
      adimlar: [{ id: 'mujgan', ad: 'Müjgan Hanım’ın uyarısını al' }, { id: 'memur', ad: 'Memura doğru kanıtı göster' }, { id: 'oku', ad: 'Sözleşmenin son sayfasını oku' }],
      gerek: 2,
      odul: { guven: { hamdi: +1 }, not: 'Hamdi Usta “Okuyan adam aldanmaz” dedi.' } }],
  onceki: [
    ['Müjgan Hanım’ın Hesap Kitap Mizah’ın sahibi olduğunu öğrendin ve sakladın.', 'k4_mujgan_sakla'],
    ['Müjgan Hanım’ı Necdet Bey’in karşısına çıkardın. Necdet Bey bir şey söylemedi.', 'k4_mujgan_soyle'],
    ['Videoyu Berk’in çektiğini buldunuz. Berk’i dinledin; bir şeyi hâlâ saklıyor.', 'k4_berk_dinle'],
    ['Berk’i Doruk’un önünde suçladın. Berk kapıyı çarpıp gitti.', 'k4_berk_ifsa'],
    ['Tuna Ergin cümleni tescil ettirmek için başvurdu.']],
  nodes: {
    e0: { set: 'avukat_burosu', mood: 'gece', soguk: true, on: ['tuna'], lines: [
      [N, 'On dördüncü katta bir ofis. Cam masanın arkasında deri bir sandalye kendi kendine dönüyor.'],
      [N, 'Duvar boyunca koliler dizilmiş. Açık olanından sarı ördekli lacivert tişörtler taşıyor.'],
      ['tuna', 'Bir cümle bir kere söylenir. Ama bin kere satılır.']],
      next: 'e1' },

    e1: { set: 'ev', bolum: 'Bölüm 5 · Sekiz On İki', on: ['anne'], delil: 'adres', lines: [
      [N, 'Pazartesi sabahı kapı çalıyor. Kargocu elinde küçük bir paketle duruyor: “Nurhan Hoca?” Annen paketi alıp mutfak masasına koyuyor.'],
      [N, 'Annen sahte resmi hesaptan bir tişört sipariş etmiş. “Düşmanını tanı” diyor, makasla paketi açarken. “Kütüphanede böyle yazıyordu.”', 'anne_arastir'],
      [N, 'Annen sahte resmi hesaptan gizlice bir tişört sipariş etmiş. “Sen hallet dedin” diyor, makasla paketi açarken. “Ben de yardım ettim.”', '!anne_arastir'],
      [N, 'Ucu kutuyu koklayıp hapşırıyor.', 'k3_ucu_eve'],
      [N, 'Annen kargo etiketini kutudan dikkatle söküp sana uzatıyor. Gönderen: “UDY Mağaza.” Adres: Ayazağa, Maslak, Gökdelen Plaza, kat on dört.'],
      ['anne', 'U-D-Y. Ucunu Da Yedim. Kat on dört. Senin Tuna’nın katı değil mi bu?'],
      [N, 'Tuna’nın cuma gecesi attığı mesajdaki adres bu: Maslak, kat on dört.', 'k2_kart_al'],
      [N, 'Cuma gecesi telefonuna gelen marka başvurusundaki adresle aynı: aynı plaza, aynı kat.', 'k2_kart_yirt'],
      ['anne', 'Bir şeyi kendi adınla satıyorsan arkasında durursun. Bunlar sahte hesabın arkasına saklanıyor.'],
      [N, 'Kargocu hâlâ kapıda, imza kâğıdını uzatmış bekliyor; gözü sende. “Videodaki siz misiniz?” diyor. “Arabada kırk tane daha var bu kutudan. Hepsi bu mahalleye.”']],
      ipucu: 'Kırk kutu, tek mahalle. Kime gittiklerini kargocu biliyor.',
      choices: [
        { t: '“Bir bakabilir miyim, kimlere gidiyor?”', to: 'e1k', set: 'kargo_bak' },
        { t: 'İmzayı at, kapıyı kapat.', to: 'e1k', set: 'kargo_kapat' }] },

    e1k: { set: 'ev', on: ['anne'], lines: [
      [N, 'Kargocu tabletini çeviriyor. Liste uzun: Şükran Teyze, manav, bakkal. En altta bir isim seni durduruyor: “Gamze, Hamdi Fırını. Hediye paketi. Gönderen not ekledi.”', 'kargo_bak'],
      [N, '“Notta ne yazıyor?” diye soruyorsun. Kargocu omuz silkiyor. “Kapalı zarf. Ben taşırım, okumam.”', 'kargo_bak'],
      [N, 'İmzayı atıyorsun. Kargocu merdivenden inerken telefonunu çıkarıp gizlice kapının fotoğrafını çekiyor.', 'kargo_kapat'],
      [N, 'Annen kapıyı kapatıp etiketi buzdolabına mıknatısla yapıştırıyor.']],
      next: 'e1b' },

    e1b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Telefonun titriyor. Tuna’dan mesaj: “Bugün on birde kat on dört. Sözleşme hazır. Lütfen avukatsız gelin, aramızda kalsın.”'],
      [N, 'Annen mesajı omzunun üstünden okuyup okuma gözlüğünü masaya bırakıyor.'],
      ['anne', 'Avukatsız gel diyen adamın yanına avukatla gidilir. Ya da annenle.']],
      ipucu: 'Annen otuz yıl öğretmen odasında oturdu. Kimseden çekinmez.',
      choices: [
        { t: '“Gel anne. Ama konuşmayı bana bırak.”', to: 'e2', set: 'anne_gel', guven: { anne: +1 } },
        { t: '“Tek gideceğim. Sen Ucu’ya bak.”', to: 'e2', set: 'anne_kal', if: 'k3_ucu_eve' },
        { t: '“Tek gideceğim. Sen derse hazırlan.”', to: 'e2', set: 'anne_kal', if: '!k3_ucu_eve' }] },

    e2: { set: 'sokak', on: ['mujgan'], lines: [
      [N, 'Annen paltosunu giyip tebeşir kutusunu çantasına koyuyor. “Tebeşir niye?” diye soruyorsun. “Alışkanlık” diyor.', 'anne_gel'],
      [N, 'Metroda Maslak’a giderken telefonun titriyor. Yazan Müjgan Hanım; bugün işe gitmediğin ikinci pazartesi.'],
      [N, 'Karşı koltukta bir kadın ördekli bir tişört giymiş. Kadın sana bakmıyor, ama kucağındaki çocuk gözünü senden ayırmıyor.'],
      [N, 'Çocuk annesinin kolunu çekiştiriyor: “Anne, ekmekçi!” Kadın çocuğun ağzını eliyle kapatıp sana mahcup bir gülümsemeyle bakıyor.'],
      [N, 'Çocuğun elinde yarım bir simit var. Ucunu ısırıp sana gösteriyor, sonra yüzünü annesinin göğsüne gömüyor.']],
      next: 'g5sohbet' },

    g5sohbet: { set: 'sokak', on: ['mujgan'], lines: [
      [N, 'Ekranda Müjgan Hanım’ın kısa mesajları birbiri ardına düşüyor.']],
      ipucu: 'Müjgan Hanım kırk sayfalık sözleşmeleri okur. Herkesten önce.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım metroda yazıyor.', akis: [
        ['mujgan', 'Viral Medya’ya gidiyormuşsunuz. Serkan söyledi.'],
        ['mujgan', 'Size bir borcum var. Sırrımı sakladınız.', 'k4_mujgan_sakla'],
        ['mujgan', 'Necdet Bey beni kovmadı. Hâlâ bir şey söylemedi. Size kızgınım ama bu başka.', 'k4_mujgan_soyle'],
        ['mujgan', 'Onların sözleşmelerini bilirim. Bize de bir tane gelmişti, sayfa için.'],
        { secenek: [
          { t: 'Neye dikkat edeyim?', y: 1, cevap: [['mujgan', 'Otuz yedinci madde.'], ['mujgan', 'Kimse otuz altıdan sonrasını okumaz. Oraya koyarlar.']] },
          { t: 'Ben muhasebeciyim, okurum.', y: 0, cevap: [['mujgan', 'Biz rakam okuruz. Onlar kelime yazar.'], ['mujgan', 'Otuz yedinci maddeye bakın.']] },
          { t: 'Siz karışmayın Müjgan Hanım.', y: -1, cevap: [['mujgan', 'Peki.']] }] },
        ['mujgan', 'Bir de. İşe gelmediğiniz günleri izin yazıyorum. Kimseye söylemeyin.'],
        { secenek: [
          { t: 'Teşekkür ederim. Gerçekten.', y: 1, cevap: [['mujgan', 'Kahve borcunuz var. Unutmadım.']] },
          { t: 'Neden yapıyorsunuz bunu?', y: 0, cevap: [['mujgan', 'Muhasebe katında birbirimizi kollamazsak kimse kollamaz.']] }] }],
        sonucMetni: { iyi: 'Müjgan Hanım “İyi şanslar” yazıyor. Altında, ilk kez, bir gülen yüz var.', orta: 'Müjgan Hanım çevrimdışı oluyor.', kotu: 'Müjgan Hanım mesajı görüyor, cevap yazmıyor.' } },
      choices: [
        { t: 'Müjgan Hanım seni uyardı.', to: 'e2b', sonuc: 'iyi', set: 'g5_mujgan_uyardi', adim: 'e5_marka.mujgan', guven: { mujgan: +1 } },
        { t: 'Müjgan Hanım’la yazıştın.', to: 'e2b', set: 'g5_mujgan_kisa' }] },

    e2b: { set: 'sokak', lines: [
      [N, 'Maslak’ta metrodan çıkınca gökdelenler gökyüzünü kapatıyor. Plazanın dibindeki dürümcünün camına bir kâğıt yapıştırılmış: “Ucunu da yedim! Ünlü burada da yedi.”'],
      [N, 'Burada hiç dürüm yemedin. Dürümcü seni görünce gözleri parlıyor, ocağın başından el sallıyor: “Gel, gel! Bir fotoğraf, bir dürüm, bedava!”']],
      ipucu: 'Bu mahallede herkes senin cümlenden bir şey kazanıyor. Dürümcü de.',
      choices: [
        { t: 'Fotoğrafa gir, dürümü al. Adam en azından dürüst.', to: 'e2c', set: 'durum_poz', guven: { doruk: +1 } },
        { t: '“Ben burada hiç yemedim abi. Kâğıdı indir.”', to: 'e2c', set: 'durum_indir' }] },

    e2c: { set: 'sokak', lines: [
      [N, 'Dürümcü fotoğrafı çekip kâğıdın altına yeni bir satır ekliyor: “Gerçekten yedi.”', 'durum_poz'],
      [N, 'Dürümcü kâğıdı indirmiyor ama “burada da yedi” kısmını parmağıyla siliyor. Kâğıtta yalnızca “Ünlü” kalıyor.', 'durum_indir'],
      [N, 'Plazanın turnikesinde güvenlik görevlisi kimliğini istiyor. Görevlinin telefon kılıfında senin yüzünün çıkartması var. Önce kimliğe, sonra çıkartmaya bakıyor, bir şey demiyor.'],
      [N, 'Önüne ziyaretçi defterini itiyor. “Kat on dört, imza” diyor. Sayfa baştan sona “UDY Mağaza, kargo teslim” satırlarıyla dolu; aralarında bir tane farklı isim var.']],
      ipucu: 'Bu defter Tuna’nın bugün kimi ağırladığını biliyor.',
      choices: [
        { t: 'İmzalamadan önce sayfayı yukarı doğru oku.', to: 'e2d', set: 'defter_oku' },
        { t: 'İmzala ve asansöre yürü.', to: 'e2d', set: 'defter_imza' }] },

    e2d: { set: 'sokak', lines: [
      [N, 'Bugünün tarihi, dokuz kırk: “Leyla H., Altın Başak, kat on dört.” Görevli parmağını satırın üstüne koyuyor. “Sabah geldi, bir saat kaldı” diyor. “Ekmek getirmişti, paketli.”', 'defter_oku'],
      [N, 'İmzanı atıyorsun. Görevli defteri kapatırken “Bugün herkes on dörde gidiyor” diye mırıldanıyor.', 'defter_imza'],
      [N, 'Asansörün aynasına bakıyorsun. Üstünde pijama değil, babandan kalma ceket var; yine de aynadaki yüz videodaki yüz.'],
      [N, 'Yanındaki iki plaza çalışanı fısıldaşıyor. Biri telefonunu öbürüne gösterip “ucunu da yedim” diyor, ikisi de gülüyor. Aynada seni görünce aynı anda susup kat düğmelerine dikiliyorlar.']],
      next: 'e3' },

    e3: { set: 'avukat_burosu', on: ['tuna'], delil: 'basvuru', lines: [
      [N, 'On dördüncü katta asansörün kapısı açılır açılmaz karşında kocaman bir ekran var. Ekranda senin videon sessizce, durmadan dönüyor.'],
      [N, 'Tuna camlı odasından kollarını açarak çıkıyor. Arkasında, masanın üstünde ördekli tişört kutuları yığılmış.'],
      ['tuna', 'Hoş geldiniz! Önce dürüst olayım: evet, tişörtler bizim. Evet, hesap bizim. Korsanlar çalmasın diye biz çaldık. Şaka.'],
      [N, 'Tuna tableti çevirip sana uzatıyor. Türk Patent’in sayfası: “UCUNU DA YEDİM. Başvuran Viral Medya İletişim Limited. Tarih: Salı, saat sekiz on iki.”'],
      ['tuna', 'Video pazartesi akşamı yayıldı, ben salı sabahı başvurdum. Hız, canım. Bu sektörde her şey hız.'],
      [N, 'Annen tableti senin elinden alıp tarihe uzun uzun bakıyor. “Salı sabahı” diye tekrarlıyor, defterine yazıyor.', 'anne_gel']],
      next: 'e3b' },

    e3c: { set: 'avukat_burosu', on: ['tuna'], lines: [
      [N, 'Duvarın en sonunda boş bir çerçeve asılı. Altındaki kartta senin adın yazıyor; gün sayısının yeri boş.'],
      ['tuna', 'Onu İrem hazırladı. Ben istemedim, ama İrem her şeyi önceden hazırlar.'],
      [N, 'Masadaki İrem başını kaldırmıyor; yalnızca klavyesinin üstündeki elleri duruyor.']],
      ipucu: 'Bu çerçeve senin için asılmış. Ne yapacağını Tuna da İrem de görecek.',
      choices: [
        { t: 'Çerçeveyi duvardan indir, masaya ters koy.', to: 'e4', set: 'cerceve_indir', guven: { anne: +1 } },
        { t: 'Kartı al, cebine koy. “Bunu ben dolduracağım.”', to: 'e4', set: 'cerceve_kart' },
        { t: 'Dokunma. Dosyayı al ve çık.', to: 'e4', set: 'cerceve_birak' }] },

    e3b: { set: 'avukat_burosu', on: ['tuna'], lines: [
      [N, 'Tuna’nın odasının bir duvarı baştan sona fotoğraflarla kaplı. Hepsi tanıdık yüzler: metrobüste uyuyan bir hemşire, düğünde düşen bir damat, halay çeken bir teyze. Her birinin altında bir sayı yazıyor: “11 gün.” “19 gün.” “6 gün.”'],
      ['tuna', 'Mezarlık. Biz böyle diyoruz. Bunlar internetin ünlüleri. Ortalama ömür on dört gün.'],
      ['tuna', 'Siz sekizinci gündesiniz. Benim işim sizi bu duvara asmamak.'],
      [N, 'Masanın köşesinde yirmili yaşlarında bir kız bilgisayarına eğilmiş; yaka kartında “İrem · Stajyer” yazıyor. Göz göze gelince hemen başını çeviriyor.'],
      [N, 'Tuna masaya kırk üç sayfalık kalın bir dosya koyuyor. İlk sayfada iri harflerle rakamlar var: avans yüz elli bin, gelirden yüzde otuz, Altın Başak kampanyasında başrol.'],
      ['tuna', 'Cümle bizim, yüz sizin. Birlikte büyürüz. Bu akşama kadar düşünün; yarın Altın Başak’a sunuyoruz.'],
      [N, 'Yarın, diyor. Aşağıdaki defterde Leyla Hanım’ın adı bu sabah dokuz kırkta yazılıydı.', 'defter_oku'],
      [N, 'İrem’i tanıyorsun: Sarıyer’de, kamyonetin arkasında çekim yapan kız.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Benim cümlem ama.', y: -1, cevap: 'Söylediğiniz sizin. Tescil ettirdiğim benim.' }, { t: '(duvara bak)', y: 0 }, { t: 'On dört gün mü?', y: 0, cevap: 'Ortalama. Yarısını harcadınız bile.' }] }],
      ipucu: 'Bu dosya kırk üç sayfa. Tuna’nın acelesi var.',
      choices: [
        { t: 'Dosyayı al. “Okuyacağım. Hepsini.”', to: 'e3c', set: 'sozlesme_oku', adim: 'e5_marka.oku' },
        { t: 'İlk sayfaya bak, rakamları hesapla.', to: 'e3c', set: 'sozlesme_rakam' },
        { t: 'İrem’e dön: “Sen burada ne kadar zamandır çalışıyorsun?”', to: 'e3c', set: 'irem_sor' }] },

    e4: { set: 'avukat_burosu', on: ['tuna'], lines: [
      [N, 'Çerçeveyi indirip ters çeviriyorsun. Tuna kaşlarını kaldırıyor ama gülümsemesi bozulmuyor. İrem’in dudağının kenarı kıpırdıyor.', 'cerceve_indir'],
      [N, 'Kartı cebine koyuyorsun. Tuna “Güzel” diyor. “Mizah anlayışı satar.”', 'cerceve_kart'],
      [N, 'Dosyayı çantana koyuyorsun. Asansörde son sayfayı açıyorsun. Otuz yedinci madde: “Taraflar uygun gördüğünde Sanatçı’nın görüntüsü başka bir kişiyle değiştirilebilir. Bu durumda gelir payı sona erer.”', 'sozlesme_oku'],
      [N, 'Müjgan Hanım’ın metroda yazdığı aklına geliyor: kimse otuz altıdan sonrasını okumaz. Yüzün ancak onlara lazım olduğu sürece senin; cümle ise sonsuza kadar onların.', 'g5_mujgan_uyardi'],
      [N, 'Yüz elli bin avans. Kafanda bölüp çarpıyorsun: Hamdi Fırını’nın üçe katlanan kirasıyla üç ay eder. Rakamlar doğru; ama neyin karşılığı olduğu yazmıyor.', 'sozlesme_rakam'],
      [N, 'İrem bir an Tuna’ya bakıyor. “Üç ay” diyor. Tuna “İrem çok yetenekli” diyerek araya giriyor. İrem’in eli klavyenin üstünde titriyor.', 'irem_sor'],
      [N, 'Asansörün kapısı kapanmadan İrem koşarak geliyor ve elini kapıya koyuyor. “Bunu unuttunuz” deyip avucuna katlanmış bir kâğıt bırakıyor. Hiçbir şey unutmamıştın.', 'irem_sor'],
      [N, 'Plazanın önüne çıkınca kâğıdı açıyorsun.', 'irem_sor'],
      [N, 'İrem’in el yazısı: “Ham dosyayı ondan aldılar. Yirmi bin. Kim olduğunu biliyorsunuz.”', 'irem_sor'],
      [N, 'Öğleden sonra Türk Patent ve Marka Kurumu’nun İstanbul ofisinde, numaratörden aldığın kâğıtla bekliyorsun. Sıra numarası yüz on dört.']],
      next: 'e4q' },

    e4q: { set: 'resmi_daire', lines: [
      [N, 'Yanındaki sandalyede yaşlı bir adam formu dizine koymuş, kalemi kâğıda değdirip geri çekiyor. Önlüğünün cebinden lokma tatlısı kokusu geliyor.'],
      [N, '“Kırk yıl ‘Halit’in Lokmaları’ dedik” diyor kendi kendine. “Oğlanın arkadaşı adı almış, kendi adına. Şimdi tabelamı indirmemi istiyorlar.”'],
      [N, 'Ekranda yüz on iki yanıyor. Adamın numarası yüz on üç; formun yarısı boş.']],
      ipucu: 'Bu adamın kırk yıllık tabelası, senin bir haftalık cümlenle aynı sırada bekliyor.',
      choices: [
        { t: 'Formu al, beraber doldurun.', to: 'e4r', set: 'halit_yardim' },
        { t: 'Kendi dosyana dön. Sıran geliyor.', to: 'e4r', set: 'halit_gec' }] },

    e4r: { set: 'resmi_daire', lines: [
      [N, 'Kutucukları birlikte dolduruyorsunuz. Halit Amca “ilk kullanım tarihi” satırına gelince duruyor. “Bin dokuz yüz seksen dört” diyor. “Düğünümün ertesi günü açtık.”', 'halit_yardim'],
      [N, 'Sıra numaran iki kez okunuyor; Halit Amca formu memura uzatırken seni gösteriyor. “Bu evlat yardım etti, onu da alın.” Memur iç çekip ikinizi birden çağırıyor.', 'halit_yardim'],
      [N, 'Halit Amca formu dizinde düzeltmeye çalışıyor. Yüz on üç okunuyor; kalkıyor, yarım formla masaya yürüyor. Memur başını iki yana sallıyor.', 'halit_gec'],
      [N, 'Yüz on dört. Masaya oturuyorsun.']],
      next: 'g5kanit' },

    g5kanit: { set: 'resmi_daire', lines: [
      [N, 'Masanın arkasındaki memur gözlüğünü burnunun ucuna indirip dosyana bakıyor. “İtiraz” diyor. “Kanıtınız ne?”']],
      ipucu: 'Memura bir şeyin senden önce var olduğunu göstermen lazım.',
      oyun: { tur: 'kanit', soru: 'Memura hangi kanıtı gösteriyorsun?', esyalar: [
        { id: 'tarih', ad: 'İlk paylaşımın tarihi', t: 'Hesap Kitap Mizah’taki video, pazartesi gece dokuz kırk. Binlerce yorum, binlerce paylaşım.', sonuc: 'dogru', tepki: 'Memur başvuru saatine, sonra paylaşımın tarihine bakıyor. “Cümle başvurudan önce kamuya mal olmuş” diyor ve not alıyor.' },
        { id: 'basvuru', delil: 'basvuru', sonuc: 'dogru', tepki: 'Memur başvuruyu ekranında açıyor. “Salı sekiz on iki” diyor. “Videonun ertesi sabahı. Bu itiraz dosyasına girer.”' },
        { id: 'adres', delil: 'adres', sonuc: 'yanlis', tepki: 'Memur kargo etiketine bakıyor. “Bu bir satış adresi” diyor. “Tescile itiraz değil, ticaret şikâyeti. Başka masa.”' },
        { id: 'uc', ad: 'Bir ekmek ucu', t: 'Çantanda unutulmuş, Hamdi Fırını’ndan.', sonuc: 'komik', tepki: 'Memur ucu alıp ısırıyor. “Güzelmiş” diyor. “Ama kanıt değil.”' }],
        sonucMetni: { dogru: 'Memur itiraz formunu önüne itiyor. “Kimin adına?” diye soruyor.', yanlis: 'Memur başka bir masayı gösteriyor ama formu yine de veriyor.', komik: 'Memur ağzı dolu, formu uzatıyor.' } },
      choices: [
        { t: 'Memura doğru kanıtı gösterdin.', to: 'e5', sonuc: 'dogru', set: 'g5_memur_not', adim: 'e5_marka.memur' },
        { t: 'Memur formu verdi.', to: 'e5', set: 'g5_memur_bos' }] },

    e5: { set: 'resmi_daire', soru: 'İtirazı kimin adına yapacaksın?', lines: [
      [N, 'Memur not defterine “Kamuya mal olmuş, başvurudan önce” yazıp altını çiziyor.', 'g5_memur_not'],
      [N, 'Formun en üstünde bir kutu var: “İtiraz eden.” Senin adın yazılabilir. Ya da cümlenin doğduğu yerin adı.'],
      [N, 'Halit Amca giderken kulağına eğiliyor: “Kendi adına yapma evlat. Dükkânın adına yap. İnsan gider, tabela kalır.”', 'halit_yardim'],
      [N, 'O sabah ucunu yediğin ekmek Hamdi Fırını’ndan çıkmıştı. Kuyruk onun önünde kuruldu; Tuna’nın satın almaya çalıştığı da orası.'],
      [N, 'Memur kalemini masaya vuruyor. “Kendi adınıza yaparsanız cümle sizin olur” diyor. “Bir işletme adına yaparsanız işletmenin. Karar sizin, ben öğle arasına çıkıyorum.”']],
      ipucu: 'Bu kutuya yazdığın ad, cümlenin bir gün kime ait olacağını belirleyecek.',
      choices: [
        { t: 'Kendi adını yaz. Cümleyi sen söyledin.', to: 'e5b', set: 'k5_itiraz_kendi', guven: { anne: +1 },
          buyuk: 'İtirazı kendi adına yaptın. Cümle senin olacak, ya da kimsenin.' },
        { t: '“Hamdi Fırını” yaz. Ekmek onlarındı.', to: 'e5b', set: ['k5_itiraz_firin', 'uc_fikir'], if: 'k3_kuyruk_uc', guven: { hamdi: +1, gamze: +1 },
          buyuk: 'İtirazı Hamdi Fırını adına yaptın. Ucun satıldığı fırın cümleye de sahip çıkacak.' },
        { t: '“Hamdi Fırını” yaz. Ekmek onlarındı.', to: 'e5b', set: 'k5_itiraz_firin', if: '!k3_kuyruk_uc', guven: { hamdi: +1, gamze: +1 },
          buyuk: 'İtirazı Hamdi Fırını adına yaptın. Cümle o fırının olacak.' }] },

    e5b: { set: 'kafe', on: ['gamze'], lines: [
      [N, 'Formu imzalıyorsun. Memur damgayı vurup bir nüsha uzatıyor: “Altı ay ile bir yıl arası sürer. İyi günler.”'],
      [N, 'Akşamüstü fırına iniyorsun. Kapıda kuyruk bugün daha kısa; Gamze tezgâhta tek başına, elinde bir zarf.'],
      [N, 'Kendi adına yaptığın itirazın nüshasını tezgâha bırakıyorsun. Gamze okuyup başını sallıyor. “İyi” diyor. “Biri o adama dur demeli.”', 'k5_itiraz_kendi'],
      [N, 'İtirazın nüshasını tezgâha bırakıyorsun. Gamze “İtiraz eden: Hamdi Fırını” satırına uzun süre bakıyor. Sonra kâğıdı katlayıp kira defterinin arasına koyuyor.', 'k5_itiraz_firin'],
      ['gamze', 'Babam bunu görse “ekmeğe isim konmaz” der. Ama sonra cüzdanına koyar.', 'k5_itiraz_firin'],
      [N, 'Tezgâhın köşesinde açılmış bir UDY kutusu duruyor: içinde katlı bir tişört ve altın kalemle yazılmış bir kart. “Kira için bir yol var. T.” Sabah kargocunun listesinde gördüğün paket bu.', 'kargo_bak'],
      ['gamze', 'Neyse. Bu da geldi. Bugün.'],
      [N, 'Zarfın içinde binanın yeni sahibinden bir yazı var: kira üç katına çıkıyor, otuz gün içinde ödenmezse tahliye. Altında bir imza ve tanıdık bir şirket adı: “Altın Başak Gayrimenkul.”']],
      next: 'e6' },

    e6: { set: 'kafe', on: ['gamze', 'hamdi'], lines: [
      ['gamze', 'Binayı Altın Başak almış. Fırını satın alamadılar, binayı aldılar. Şimdi kirayla çıkaracaklar.'],
      [N, 'Fırının ağzından Hamdi Usta çıkıyor; elinde bir somun, önlüğü un içinde. Gözü zarfa takılıyor.'],
      ['hamdi', 'Yine o başaklılar mı? Bırak, ben konuşurum onlarla.', 'altin_soyle'],
      [N, 'Gamze zarfı hızla tezgâhın altına sokuyor ama Hamdi Usta görmüş. Bir şey demiyor; yalnızca somunu tezgâha her zamankinden biraz sert bırakıyor.', 'altin_sakla'],
      [N, 'Hamdi Usta gidince Gamze sana dönüyor. Sesi alçak.'],
      ['gamze', 'Tuna’nın sözleşmesinde avans vardı, değil mi? Annen anlattı, telefonda.', 'anne_gel'],
      ['gamze', 'Tuna bugün buraya da uğradı. Senin sözleşmeni imzalatırsam binanın kira artışını bir yıl ertelettirebileceğini söyledi. “Altın Başak’la aramız iyi” dedi.', '!anne_gel'],
      ['gamze', 'İmzala demiyorum. Sakın yanlış anlama. Ama yalan söylemeyeceğim, aklımdan geçti.'],
      [N, 'Bodrumdan Hamdi Usta’nın sesi geliyor: “Gamze! Bayramlık ceketim nerede?” Gamze’nin yüzü bir anda değişiyor.']],
      ipucu: 'Gamze bunu söylemekten utanıyor. Söylemeseydi daha çok utanacaktı.',
      choices: [
        { t: '“Aklından geçmesi normal. Bir yolunu bulacağız.”', to: 'e6c', set: 'gamze_anlayis', guven: { gamze: +1 } },
        { t: '“Benden yüzümü satmamı mı istiyorsun?”', to: 'e6c', set: 'gamze_kirgin', guven: { gamze: -1 } },
        { t: '“Kira defterini ver. Gece hesaplarım.”', to: 'e6c', set: 'gamze_defter', guven: { gamze: +1, hamdi: +1 } }] },

    e6c: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Gamze başını sallıyor. Kaşındaki unu silmek için elini kaldırıyor, sonra vazgeçip öyle bırakıyor.', 'gamze_anlayis'],
      [N, 'Gamze geri çekiliyor. “Haklısın” diyor. “Kusura bakma.” Sesi öyle kibar ki bağırsa daha iyiydi.', 'gamze_kirgin'],
      [N, 'Gamze defteri sana uzatıyor. Kırmızı soru işaretleri, kurşun kalemle düşülmüş notlar. Arka kapakta küçük bir çizim var: fırının bodrumuna açılan, yerin hizasında bir pencere.', 'gamze_defter'],
      [N, 'Hamdi Usta merdivenden çıkıyor. Bayramlık ceketini giymiş, düğmeleri yanlış iliklenmiş; koltuğunun altında kâğıda sarılmış sıcak bir somun var.'],
      ['hamdi', 'Altın Başak’ın genel müdürlüğü Levent’teymiş. Gidip yüzüne söyleyeceğim. Elden ekmek götürülür, kapıdan çevrilmez.'],
      [N, 'Gamze sana bakıyor. Saat altıya geliyor; Levent’e varana kadar bütün kapılar kapanmış olur.']],
      ipucu: 'Hamdi Usta ceketini yıllardır giymedi. Ne için giydiğini biliyor.',
      choices: [
        { t: 'Düğmelerini düzelt: “Usta, yarın sabah. Ben de gelirim.”', to: 'e7', set: 'hamdi_dur' },
        { t: 'Kapıyı aç: “Git usta. Söyle yüzüne.”', to: 'e7', set: 'hamdi_git' }] },

    e7: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Hamdi Usta düğmeleri senin düzeltmene izin veriyor. Sonra ceketi çıkarıp katlıyor, somunu tezgâha bırakıyor. “Yarın” diyor. “Ekmek de bayatlamasın, sen götür.”', 'hamdi_dur'],
      [N, 'Hamdi Usta kapıdan çıkıyor, somun koltuğunun altında. Gamze arkasından bakakalıyor, sonra önlüğünü çıkarıp peşinden koşuyor.', 'hamdi_git'],
      [N, 'Gece evde annen tripodun karşısında oturmuş. Bugünkü dersin başlığı tahtada: “İntihal: Başkasının cümlesini kendi adınla satmak.”'],
      ['anne', 'Kimsenin adını vermeyeceğim. Ama salı sabahı sekiz on ikiyi söyleyeceğim. Saatin adı yok.', 'anne_gel'],
      ['anne', 'Adını vermeyeceğim. Ama anlayan anlar.', '!anne_gel'],
      [N, 'Canlı yayının yorumları akıyor. Biri büyük harflerle yazmış: “HOCAM UCUNU DA YEDİM’DEKİ DA AYRI MI YAZILIR?” Altında üç yüz beğeni.'],
      [N, 'Annen kameranın arkasından sana bakıyor; tebeşiri uzatıyor.']],
      ipucu: 'Dört yüz bin kişi izliyor. Cümleyi kim yazsa doğru yazacak.',
      choices: [
        { t: 'Tebeşiri al, tahtaya yaz: “Ucunu da yedim. Da ayrı.”', to: 'e7b', set: 'ders_sen' },
        { t: '“Sen anlat anne. Senin dersin.”', to: 'e7b', set: 'ders_anne' }] },

    e7b: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Tahtaya yazıyorsun. Tebeşir gıcırdıyor, “da” biraz eğri çıkıyor. Annen “Bağlaç olan de, da ayrı yazılır” diye ekliyor, eğri harfi düzeltmeden.', 'ders_sen'],
      ['anne', 'Bağlaç olan de, da ayrı yazılır. Bulunma ekiyle karıştırmayın. “Ucunu da yedim”, “ucunu yedim de geldim.”', 'ders_anne'],
      [N, 'Yorumlar bir an duruyor, sonra kalp yağmuru başlıyor.'],
      [N, 'Sokakta bir arabanın farları sönüyor. Pencereden bakıyorsun: siyah bir araç, içinde telefonunun ışığıyla Tuna. Telefonun titriyor: “Aşağıdayım. Yarın sabah Altın Başak’a gidiyorum. Ya sizinle ya sizsiz.”']],
      next: 'e8' },

    e8: { set: 'sokak', mood: 'gece', on: ['tuna'], soru: 'Sözleşmeyi imzalayacak mısın?', lines: [
      [N, 'Aşağı iniyorsun. Tuna arabanın camını indiriyor; altın kalem elinde, sözleşmenin imza sayfası açık.'],
      ['tuna', 'Hadi ama. Yüz elli bin bu gece hesabınızda. Fırının kirası çözülür, annenizin dersleri büyür. Kimse kaybetmez.'],
      ['tuna', 'Hayır derseniz cümle yine benim. Sadece siz içinde olmazsınız.'],
      [N, 'Otuz yedinci maddeyi düşünüyorsun. Taraflar uygun gördüğünde.', 'sozlesme_oku'],
      [N, 'Gamze’nin zarfındaki “otuz gün içinde” yazan satır geliyor aklına.'],
      [N, 'Halit Amca’nın tabelasını düşünüyorsun. Kırk yıl asılı kalmış bir ad, tek bir imzayla inebiliyor.', 'halit_yardim'],
      [N, 'Hamdi Usta’nın bayramlık ceketi aklına geliyor; Levent’te kapıdan çevrilen bir somun.', 'hamdi_git'],
      [N, 'Tuna kalemi uzatıyor. Kalemin ucu sokak lambasında parlıyor.']],
      ipucu: 'Bu imzanın bedelini sen ödeyeceksin, ama kimin kirasını ödeyeceğini de sen seçeceksin.',
      choices: [
        { t: 'Kalemi al, imzala. Avansın ilk günü kira olacak.', to: 'e8b', set: 'k5_sozlesme_imza', guven: { gamze: +1, anne: -1 },
          buyuk: 'Tuna’nın sözleşmesini imzaladın. Yüzün artık yüzde otuz senin.' },
        { t: 'Kalemi geri it. “Cümle benim değilse bile, yüzüm benim.”', to: 'e8b', set: 'k5_sozlesme_red', guven: { anne: +1, doruk: +1 },
          buyuk: 'Tuna’ya hayır dedin. Bu savaşı ona sen açtın.' }] },

    e8b: { set: 'sokak', mood: 'gece', on: ['tuna'], lines: [
      [N, 'İmzalıyorsun. Tuna, mürekkep kurusun diye imzanın üstüne üflüyor. “Ortak” diyor. Telefonun titriyor: hesabına yüz elli bin lira yatmış.', 'k5_sozlesme_imza'],
      ['tuna', 'Cuma Gece Kuşu’ndasınız. Canlı yayın. Ben ne sorulacağını söylerim, siz cevap verirsiniz.', 'k5_sozlesme_imza'],
      [N, 'Tuna kalemi yavaşça cebine koyuyor. Gülümsemesi yerinde ama gözleri gülmüyor. “Peki” diyor. “Cuma Gece Kuşu’na çağrıldınız, biliyor musunuz? Orada görüşürüz.”', 'k5_sozlesme_red'],
      [N, 'Araba kalkıyor. Arka lambaları köşede kayboluyor.'],
      [N, 'Kapının önünde durup bir süre sokağa bakıyorsun. Annenin penceresinden tebeşir sesi geliyor.']],
      next: 'e9' },

    e9: { set: 'ev', mood: 'gece', son: true, on: ['anne'], lines: [
      [N, 'İçeri girdiğinde annen dersini bitirmiş, tripodu katlıyor. “İmzaladın mı?” diye soruyor; cevabı yüzünden okumuş bile.'],
      [N, 'Başını sallıyorsun. Annen bir şey demiyor. Gözlüğünü çıkarıp masaya bırakıyor ve mutfağa geçiyor; çaydanlığın sesi her zamankinden uzun sürüyor.', 'k5_sozlesme_imza'],
      [N, 'Başını iki yana sallıyorsun. Annen tripodu bırakıp sana sarılıyor; otuz yıllık tebeşir kokuyor.', 'k5_sozlesme_red'],
      [N, 'Gece yarısı telefonuna bir bildirim düşüyor; Gece Kuşu programından: “Cuma akşamı canlı yayın konuğumuz olmanızı rica ederiz.”'],
      [N, 'Gamze’den bir mesaj: “Babam ceketi dolaba astı. Somunu da sana sakladı. Yarın Levent’e gidecekmişsiniz, öyle dedi.”', 'hamdi_dur'],
      [N, 'Gamze’den bir mesaj: “Babamı Levent’te kapıdan almadılar. Somunu güvenlik görevlisine verip döndü. Hiç konuşmadı.”', 'hamdi_git'],
      [N, 'Annenin dersinin altında en çok beğenilen yorum: “Tahtaya yazan eğri yazmış ama doğru yazmış.”', 'ders_sen'],
      [N, 'Annenin dersinin altında en çok beğenilen yorum: “Hocam siz bizim öğretmenimiz olsaydınız ben hiç kopya çekmezdim.”', 'ders_anne'],
      [N, 'Son mesaj “Kadraj Dışı” adlı, profil fotoğrafı olmayan bir hesaptan geliyor: “Özür dilerim. Bir şey daha var. Henüz söyleyemem.”']],
      gelecek: 'Canlı yayında biri sana “Video kurgu mu?” diye soracak, kulisteki bir masada cevabı önceden yazılmış bir kâğıt bulacaksın ve son vapurda telefonun çalacak.' }
  }
};
