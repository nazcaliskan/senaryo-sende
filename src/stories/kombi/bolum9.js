import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 9: "Hakem Heyeti"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: resmi_daire (tüketici hakem heyeti, koridor), sokak (İstiklal), kafe (köşedeki kahveci), apartman.
// KARAKTERLER: ceren, kaan, bulent, yigit, selin, arda, nadir.
// Okunan önceki bayraklar: k8_maske_cikar / _avukat / _kapat, ceren_haberden, k3_dm_yok, yigit_konusma, g6_imza, kaan_kayit,
//   yukari_cek, kaan_mesaj, hatice_kayit, g7_garanti, k7_defter_foto / _ozel, k6_selin_kopar, k2_nadir_tehdit / _kanun, anne_soyle,
//   delil kayit / sikayet / defter / fatura.
// Büyük kararlar: k9_heyet_isim / k9_heyet_tanik / k9_heyet_disari (i0), k9_teklif_kabul / k9_teklif_red (i0c),
//   k9_viyana_git / k9_viyana_kal / k9_viyana_sus (i3b).
// Genişletme (2026-12; yalnızca bayrak, güven değişmez): i0y arada Yiğit'in titreyen elleri (g9_yigit_konus / g9_yigit_sus -> i0d,
//   i0k) · i3n Nadir Bey kendi evinde kalmak istiyor (g9_nadir_kanepe / g9_nadir_bulent -> i3b, i4).
// · i0q annenin kravat ısrarı (g9_kravat_tak / g9_kravat_yok -> i0).
// Sonraki bölümün okuduğu küçük bayraklar: heyet_kapida (10. bölümde e_soguk zorunlu), heyet_ceren_cagirdi, g9_gaz, g9_sahte,
//   kaan_affet / kaan_yuz / kaan_birak, nadir_kombi / nadir_gazeteci.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'k9_heyet', ad: 'Hakem heyeti', alt: 'Bir masa, üç hakem ve bir kapı. Ceren’in dükkânı bugün kurtulabilir de kapanabilir de.',
      adimlar: [{ id: 'gaz', ad: 'Gaz gecesini kanıtla' }, { id: 'sahte', ad: 'Sahte şikâyetleri ve sağlam kombileri kanıtla' }, { id: 'kaan', ad: 'Kaan Bey’in karşısında dur' }],
      gerek: 2,
      odul: { guven: { ceren: +1 }, not: 'Ceren sana biraz daha güveniyor · sezon ipucu: Ceren defteri ters çevirince bir satır daha bulacak.' } }],
  onceki: [
    ['Maskeyi çıkarmaya karar verdin. Heyete kendi adınla gireceksin.', 'k8_maske_cikar'],
    ['Maskeyi takılı tuttun. Nur Hanım anonimliğini savunacak.', 'k8_maske_avukat'],
    ['@KiraciGunlugu’nu kapattın: “Ötzi uyandı.”', 'k8_maske_kapat'],
    ['Ceren gerçeği Kaan’ın e-postasından öğrendi.', 'ceren_haberden'],
    ['Kitaba kendi adınla evet dedin.', 'k8_kitap_evet'],
    ['Arda parçayı sonuna kadar çaldı. Arada kuliste onun yanındaydın.', 'ara_kulis'],
    ['Konserin arasında Ceren’in yanında kaldın.', 'ara_ceren']],
  nodes: {
    g9soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Uzun bir koridor, duvara dizilmiş plastik sandalyeler ve kapısı aralık bir oda. İçeriden bir kadının dosya okuyan sesi geliyor.'],
      [N, 'Sandalyelerden birinde biri oturuyor, elleri dizlerinin arasında. Kapı bir karış aralık; içeri girmek için yalnızca kalkmak yeter.'],
      [N, 'O sandalyede oturan sen olabilirsin. Olmayabilirsin de. Saat ona on var.']],
      next: 'i0q' },

    // Ek sahne (gündelik): annen sabah görüntülü arıyor, kravat meselesi. Karşılığı i0'da, koridorda.
    i0q: { set: 'ev', mood: 'safak', on: ['anne'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'Sabah sekiz. Kapıdan çıkarken annen görüntülü arıyor. Kamerayı çenesinin altından tutuyor, arkada İzmir’in güneşi ve balkondaki fesleğenler.'],
      ['anne', 'Mahkemeye mi gidiyorsun? Komşunun kızı söyledi. Kravat tak. Kravatlı insana kimse yalan demez.'],
      ['anne', 'Bülent Bey’in kravatı vardır. Polis emeklisi, kesin vardır. Git iste.']],
      ipucu: 'Annen İzmir’den bile kılık kıyafetine karışır. Bazen haklıdır.',
      choices: [
        { t: '“Tamam anne. Bülent Abi’den isterim.”', to: 'i0p', set: 'g9_kravat_tak' },
        { t: '“Anne, heyet bu, düğün değil.”', to: 'i0p', set: 'g9_kravat_yok' }] },

    i0p: { set: 'sokak', mood: 'safak', on: ['arda'], lines: [
      [N, 'Saat dokuz buçukta İstiklal yeni uyanıyor. Kepenkler yarıya kadar açık, bir çaycı tepsisiyle kalabalığın arasından kayıyor.'],
      [N, 'Arda yanında yürüyor. Bugün provası varmış ama “Bir saat geç kalırım” demiş; ellerini montunun cebine sokmuş, soğuktan değil.'],
      ['arda', 'Sen konuşurken ben dışarıda içimden çalacağım. Sonu olan o parçayı. Bir işe yarar mı bilmiyorum.'],
      [N, 'Telefonuna Selin’den bir mesaj düşüyor: “Bugün ne olursa olsun, ben buradayım. Arka sırada değil, kapının önünde.”', '!k6_selin_kopar'],
      [N, 'Telefonuna bir mesaj düşmüyor. Selin’in son mesajı hâlâ aynı: “Haklısın.”', 'k6_selin_kopar'],
      [N, 'Hanın kapısına varınca Arda duruyor. İçeri girmeyecek; tanık listesinde adı yok. Bir an ne yapacağını bilemeden sana bakıyor.']],
      ipucu: 'Arda kapıda kalacak. Ondan ne istediğini bir cümleyle söyle.',
      choices: [
        { t: 'Elini tut. “Çal. İçeriden duyarım.”', to: 'i0', set: 'arda_kapi_el', guven: { arda: +1 } },
        { t: '“Sağ ol Arda. Provana git, akşam anlatırım.”', to: 'i0', set: 'arda_kapi_git' }] },

    i0: { set: 'resmi_daire', bolum: 'Bölüm 9 · Hakem Heyeti', on: ['ceren'], soru: 'Kapıdaki görevliye ne diyeceksin?', lines: [
      [N, 'Arda elini bir süre bırakmıyor, sonra cebine koyup kapının yanındaki duvara yaslanıyor. Merdivenleri çıkarken arkandan bir ıslık duyuyorsun; o parça.', 'arda_kapi_el'],
      [N, 'Arda başını sallayıp kalabalığa karışıyor. Merdivenleri çıkarken bir kez dönüp bakıyorsun; gitmiş.', 'arda_kapi_git'],
      [N, 'Beyoğlu’nda eski bir hanın üçüncü katı. Tüketici hakem heyeti bir koridorun sonunda, kapısında solmuş bir tabela var.'],
      [N, 'Koridorda Ceren’i görüyorsun. Dün akşamki gibi tulumsuz: lacivert bir pantolon, babasının beyaz gömleği. Gömlek ona büyük, kollarını iki kez kıvırmış.'],
      [N, 'Gömleğin yakasının altında ütüden kalma ince bir yanık izi var. Ceren seni görünce başını çeviriyor ama yerinden kalkmıyor.', 'ceren_haberden'],
      [N, 'Ceren seni görünce başını sallıyor. Kısa, ama sallıyor.', '!ceren_haberden'],
      [N, 'Boynunda Bülent Abi’den ödünç aldığın, üstünde küçük trafik levhaları olan bir kravat var. Ceren bir an kravata bakıyor; dudağının kenarı kıpırdıyor.', 'g9_kravat_tak'],
      [N, 'Kravatsızsın. Annenden bir mesaj geliyor: “Taktın mı?” Telefonu cebine koyuyorsun.', 'g9_kravat_yok'],
      [N, 'Nur Hanım dosyaları kucaklamış, kapının önünde bekliyor. Yiğit Arda’nın kravatını yine takmış, Bülent Abi’yi bekliyor.'],
      [N, 'Kapıdaki görevli elinde bir listeyle sana dönüyor. “Siz kimsiniz? Tanık mı, izleyici mi?”']],
      ipucu: 'Bu kapıdan nasıl geçtiğin, bu hikâyenin nasıl biteceğinin yarısı.',
      choices: [
        { t: '“Tanığım. Ve @KiraciGunlugu’nun sahibiyim. Adım bu.”', to: 'i0b', set: 'k9_heyet_isim', guven: { ceren: +2, yigit: +1, hesap: -1 },
          buyuk: 'Heyete kendi adınla, hesabın sahibi olarak girdin.' },
        { t: '“Gaz gecesinin tanığıyım.” Sadece bu.', to: 'i0b', set: 'k9_heyet_tanik', guven: { ceren: +1 },
          buyuk: 'Heyete yalnızca gaz gecesinin tanığı olarak girdin.' },
        { t: '“İzleyiciyim.” Koridorda kal. Kapı aralık.', to: 'i0z', set: 'k9_heyet_disari', guven: { ceren: -1, hesap: +1 },
          buyuk: 'Heyetin kapısında kaldın.' }] },

    i0z: { set: 'resmi_daire', on: ['ceren'], lines: [
      [N, 'Plastik sandalyeye oturuyorsun. Kapı bir karış aralık. İçeride Ceren masanın önüne geçiyor; kapıya dönüp bir an seni görüyor.'],
      [N, 'Ceren kalkıp kapıya kadar geliyor. Görevli itiraz edecek oluyor, Ceren elini kaldırıyor. “Bir dakika” diyor.', 'ceren>=3'],
      ['ceren', 'İçeri gel. Babam kapıda bekleyenleri sevmezdi. Bir kere de olsa içeri gel.', 'ceren>=3'],
      [N, 'Ceren bir süre kapıya bakıyor. Sonra arkasını dönüp masaya oturuyor. Kapı açık kalıyor ama kimse seni çağırmıyor.', 'ceren<=2']],
      ipucu: 'Bir kapı aralık. Ötesinde bir usta, berisinde bir hesap.',
      choices: [
        { t: 'Kalk. İçeri gir.', to: 'i0b', if: 'ceren>=3', set: 'heyet_ceren_cagirdi', guven: { ceren: +1 } },
        { t: 'Kalma. Ama girme de. Sandalyede otur.', to: 'i0b', set: 'heyet_kapida' }] },

    i0b: { set: 'resmi_daire', on: ['kaan', 'ceren'], lines: [
      [N, 'Masada üç hakem var. Ortadaki, ellilerinde, gözlüklü bir kadın; heyet başkanı. IsıPlus’ın başvurusunu okuyor: gaz kaçağı, yetkisiz müdahale, otuz tüketici şikâyeti.'],
      [N, 'Kapının ardından dinliyorsun. Sesler bölük pörçük geliyor; kâğıt hışırtısı, bir öksürük, Kaan Bey’in avukatının ezberlenmiş akıcılığı.', 'heyet_kapida'],
      [N, 'Görevli adını tutanağa yazıyor. Başkan gözlüğünün üstünden bakıyor: “Hesabın sahibi kendisi gelmiş. Bu dosyada ilk.” Kaan Bey’in avukatı not kâğıdına bir şey karalıyor.', 'k9_heyet_isim'],
      [N, 'Kaan Bey’in avukatı konuşuyor: bağımsız ustalar, sertifikasız işçilik, kamu güvenliği. Bir de “Bu süreçte anonim bir sosyal medya hesabı müvekkilime karşı karalama kampanyası yürüttü.”'],
      [N, 'Avukat bir tablette sekiz ay önceki videoyu açıp heyete çeviriyor: Ceren bir mutfakta telefona bağırıyor. Ceren ekrana bakmıyor.', 'k3_dm_yok'],
      [N, 'Kaan Bey ön sırada, takım elbisesiyle oturuyor. Bir kez başını çevirip Ceren’e bakıyor, sonra gözlerini masaya indiriyor.'],
      [N, 'Başkan on dakika ara veriyor.']],
      next: 'i0y' },

    // Ek sahne (yan karakter): arada Yiğit heyete bir şey söylemek istiyor. Karşılığı i0d ve i0k'de.
    i0y: { set: 'resmi_daire', on: ['yigit'], soru: 'Yiğit’e ne diyeceksin?', lines: [
      [N, 'Koridorda Yiğit su sebilinin önünde duruyor; plastik bardak elinde titriyor, su yere damlıyor. Kravatı yine dizlerine kadar sarkmış.'],
      ['yigit', 'İçeride ustamın adını söylediler, ben de sustum. Bir şey söylemem lazım. “Ben onun çırağıyım” bile yeter. Ama sesim çıkmazsa?'],
      [N, 'Arda’nın kravatını gevşetiyor, sonra yeniden sıkıyor. Bardağı buruşturup cebine koyuyor. İçeride bir sandalye gıcırdıyor; Yiğit irkiliyor.']],
      ipucu: 'Bir çırağın sesi bir heyette küçük kalabilir. Ama ustası onu duyar.',
      choices: [
        { t: '“Söyle. Tek cümle. Ustanın yanında dur.”', to: 'i0c', set: 'g9_yigit_konus' },
        { t: '“Nur Hanım konuşsun. Sen ustanın yanında otur, yeter.”', to: 'i0c', set: 'g9_yigit_sus' }] },

    i0c: { set: 'resmi_daire', on: ['kaan'], soru: 'Kaan Bey’in teklifini kabul edecek misin?', lines: [
      [N, 'Koridorda Kaan Bey pencerenin önünde duruyor. Seni görünce telefonunu cebine koyup yanına geliyor; avukatları yok.'],
      ['kaan', 'Kayıt cihazınızı kapatın lütfen. Ben de kapattım, bakın.'],
      [N, 'Telefonunun ekranını gösteriyor, kapalı. Sonra Beyoğlu’nun çatılarına dönüp alçak sesle konuşuyor; bir satış sunumunun sesi değil bu.'],
      ['kaan', 'Size bir teklif. Hesaptan bir düzeltme atın: “Gaz gecesi hakkında yanlış bilgi verdim.” Ben de bugün şikâyeti geri çekerim. Ceren Hanım’ın dosyası kapanır, dükkânı açık kalır. Kimse kimseyi yargılamaz.'],
      ['kaan', 'Düşünün. Heyet kararı aylar sürebilir. Bu teklif on dakika.'],
      [N, 'Teklif iyi görünüyor. Ceren’in dükkânı bugün kurtulur. Ama yirmi üç kırmızı adres, Hatice Teyze’nin pazartesi takılacak kombisi ve gaz gecesi bir yalanın altında kalır.']],
      ipucu: 'Bugün bir dükkân kurtulabilir. Ama hangi bedelle, kimin adına?',
      choices: [
        { t: '“Kabul. Ceren’in dosyası kapansın.”', to: 'i0k', set: 'k9_teklif_kabul', guven: { ceren: -2, selin: +1 },
          buyuk: 'Kaan Bey’in teklifini kabul ettin.' },
        { t: '“Hayır. Heyet karar versin.”', to: 'i0d', set: 'k9_teklif_red', guven: { ceren: +1, yigit: +1 }, adim: 'k9_heyet.kaan',
          buyuk: 'Kaan Bey’in teklifini reddettin.' }] },

    i0k: { set: 'resmi_daire', on: ['kaan', 'ceren'], lines: [
      [N, 'Telefonunu çıkarıp düzeltmeyi yazıyorsun. Kaan Bey omzunun üstünden bakıyor, bir kelimeyi değiştirmeni istiyor; değiştiriyorsun.'],
      [N, 'Heyet yeniden toplanınca Kaan Bey’in avukatı ayağa kalkıp başvurunun geri çekildiğini söylüyor. Başkan şaşkın; Nur Hanım’ın yüzü bembeyaz.'],
      [N, 'Ceren koridora çıkınca Kaan Bey ona gülümseyerek telefonunu gösteriyor. Ekranda senin düzeltmen var.'],
      ['ceren', 'Benim için mi yaptın bunu? Ben sana bir şey sordum mu?'],
      [N, 'Ceren babasının defterini çantasına koyup merdivenlere yürüyor. Yiğit bir sana bir ustasına bakıyor, sonra ustasının peşinden gidiyor.'],
      [N, 'Kaan Bey asansörün önünde bir an duruyor. Ceren’in arkasından uzun uzun bakıyor, bir şey söyleyecek gibi oluyor, söylemiyor.'],
      [N, 'Yiğit merdivenin başında bir an duruyor. İçeride söylemeye hazırlandığı cümle ağzında kalmış; “Ben onun çırağıyım” diye fısıldıyor, kimseye.', 'g9_yigit_konus'],
      [N, 'Yiğit ustasının yanında oturmuştu, sustu. Şimdi de susuyor; ama bu sefer sana bakmıyor.', 'g9_yigit_sus']],
      next: 'i2w' },

    i0d: { set: 'resmi_daire', on: ['bulent', 'yigit'], lines: [
      [N, 'Kaan Bey bir süre sana bakıyor. “Ustam da hep susardı” diyor. “Susan insanlardan korkarım. Bir şey söylemezler, sonra bir defter çıkar.” Odaya dönüyor.'],
      [N, 'Heyet yeniden toplanıyor. Başkan dosyaya bakıyor: “Davalı tarafın bir tanığı daha var. Bülent Bey?”'],
      [N, 'Kapı açılıyor ve Bülent Abi giriyor: ceketli, kravatsız. Kravatın yerine boynunda trafik polisliğinden kalma bir düdük asılı.'],
      ['bulent', 'Ben otuz yıl trafik polisiydim. Hiç yalan tutanak yazmadım. O gece rakoru gördüm, kokuyu aldım, o kız binamı kurtardı.'],
      [N, 'Bülent Abi ceketinin iç cebinden katlanmış bir kâğıt çıkarıyor: “Ustamıza güveniyoruz.” On iki daire, on iki imza. İki numaradaki teyze iki kere imzalamış.', 'g6_imza'],
      ['bulent', 'Bir de bunu söyleyeyim: ben her şeyin arkasında doğalgaz şirketini gördüm. Bu sefer arkasında bir yetkili servis vardı. Ben bile şaşırdım.'],
      [N, 'Bülent Abi oturunca Yiğit ayağa kalkıyor. Sesi titriyor ama çıkıyor: “Ben onun çırağıyım. Dört yıldır. Hiç yarım tur bıraktığını görmedim.” Sonra oturup ellerini dizlerine bastırıyor.', 'g9_yigit_konus'],
      [N, 'Yiğit ustasının yanında oturuyor, sırtı dimdik. Ceren masanın altından onun dizine bir kez dokunuyor.', 'g9_yigit_sus']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Helal olsun Bülent Abi.', y: 1, cevap: 'Daha bitmedi.' }, { t: '(gülümse)', y: 0 }, { t: 'Düdüğü çalmayın abi.', y: 0, cevap: 'Çalmayacağım. Henüz.' }] }],
      next: 'g9gaz' },

    g9gaz: { set: 'resmi_daire', on: ['ceren'], lines: [
      [N, 'Başkan gaz gecesine geçiyor. “Yetkisiz müdahale iddiası var. Bunun aksini gösteren bir şey var mı?” Nur Hanım sana bakıyor.'],
      [N, 'Kapının aralığından Nur Hanım’ın sesini duyuyorsun: “Tanığımız koridorda.” Başkan “Getirin” demiyor. Nur Hanım dosyadan bir şey çıkarıyor.', 'heyet_kapida']],
      ipucu: 'O gece önce bir resmi ekip geldi ve yazdı. Sonra Kaan Bey konuştu.',
      oyun: { tur: 'kanit', kim: 'kaan', soru: 'Gaz gecesi için heyete ne gösteriyorsun?', esyalar: [
        { id: 'tutanak', ad: '187 tutanağı', t: '187 şefinin o gece yazıp Ceren’e verdiği kopya: “Rakor gevşek, montaj hatası. Usta sızıntıyı gidermiş.”', sonuc: 'dogru', tepki: 'Başkan tutanağı okuyup gözlüğünü çıkarıyor. “Montaj hatası” diye tekrarlıyor. Kaan Bey’in avukatı not kâğıdına bakıyor.' },
        { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'Kaan Bey’in sesi odaya yayılıyor: “Rakor kelimesi geçmesin.” Kaan Bey gözlerini kapatıyor.' },
        { id: 'video', ad: 'Fener ışığında video', t: 'O gece Ceren’in arkasından çektiğin on saniye: gevşek rakor, IsıPlus etiketi.', if: 'yukari_cek', sonuc: 'dogru', tepki: 'Heyet videoyu iki kez izliyor. Etiketin köşesindeki “K.T.” parafı ekranda büyüyor.' },
        { id: 'mesaj', ad: 'Kaan’ın gece mesajı', t: 'Selin’in telefonundaki ekran görüntüsü: “Sabah yedide yayında olsun. Minibüs fotoğrafı yeter.”', if: 'kaan_mesaj', sonuc: 'dogru', tepki: 'Başkan ekran görüntüsünü okuyup Kaan Bey’e bakıyor. “Bunu siz mi yazdınız?” Kaan Bey cevap vermiyor.' },
        { id: 'tuz', ad: 'Bülent Abi’nin tuzu', t: 'Kar günü cebine koyduğun bir avuç tuz.', sonuc: 'komik', tepki: 'Başkan avucundaki tuza bakıyor. “Bu ne?” diye soruyor. Bülent Abi arkadan “Belediye vermez, ben veririm” diyor.' }] },
      choices: [
        { t: 'Gaz gecesini kanıtladın.', to: 'g9sahte', sonuc: 'dogru', set: ['g9_gaz', 'g9_kazan'], adim: 'k9_heyet.gaz', guven: { ceren: +1 } },
        { t: 'Heyet gaz gecesine ikna olmadı.', to: 'g9sahte', set: 'g9_gaz_yok' }] },

    g9sahte: { set: 'resmi_daire', on: ['ceren'], lines: [
      [N, 'Başkan otuz şikâyete geçiyor. “Bunlar gerçek müşteriler mi? Ve bu kombiler gerçekten bozuk muydu?”'],
      [N, 'Ceren masanın üstünde ellerini birleştirmiş, sana bakıyor. Bu sefer bir zincir lazım: şikâyetler, kartlar, bir babanın kırk yılı.', '!heyet_kapida'],
      [N, 'Ceren çantasından Hatice Teyze’nin saksısının altından çıkan sararmış kâğıdı da çıkarıp masaya koyuyor: “Garanti: ömür boyu.” Başkan kâğıdı ışığa tutuyor.', 'g7_garanti'],
      [N, 'Kapının aralığından Ceren’in ellerini masanın üstünde birleştirdiğini görüyorsun. Nur Hanım dosyanın sayfalarını çeviriyor.', 'heyet_kapida']],
      ipucu: 'Otuz şikâyet tek bir yerden geldi. Ve yirmi üç kombi sağlamdı.',
      oyun: { tur: 'kanit', kim: 'kaan', soru: 'Sahte şikâyetler ve sağlam kombiler için ne gösteriyorsun?', esyalar: [
        { id: 'sozlesme', ad: 'Bülent Abi’nin sözleşmesi', t: 'IsıPlus’ın Bülent Abi’ye sattığı yirmi iki bin liralık kombi; gerekçe: “anakart yanmış.”', sonuc: 'dogru', tepki: 'Bülent Abi sözleşmeyi masaya bırakıyor. “Anakart yanmamıştı” diyor. “Ceren o gün söyledi, ben dinlemedim.”' },
        { id: 'sikayet', delil: 'sikayet', sonuc: 'dogru', tepki: 'Başkan IP raporunu okuyor: otuz şikâyet, tek bir misafir ağı, IsıPlus Beyoğlu bayisi. Kaan Bey’in avukatı “Bir IP adresi bir kişiyi göstermez” diyor ama sesi alçak.' },
        { id: 'defter', delil: 'defter', sonuc: 'dogru', tepki: 'Nur Hanım defterin fotokopilerini dağıtıyor. Yirmi üç kırmızı sayfa, her birinde “Sağlamdı. Sattılar.” Başkan sayfaları tek tek çeviriyor.' },
        { id: 'defter_asil', ad: 'Kemal Usta’nın defteri', t: 'Ceren’in çantasındaki asıl defter. Açıp açmamak onun kararı.', if: 'k7_defter_ozel', sonuc: 'dogru', tepki: 'Ceren defteri kendisi açıyor ve heyete okuyor. Sesi ilk sayfada titriyor, yirmi üçüncüde titremiyor.' },
        { id: 'fatura', delil: 'fatura', sonuc: 'dogru', tepki: 'Ceren anakartı test cihazına bağlıyor. Yeşil ışık yanıyor. Faturada “Anakart değişimi, 14.000 TL” yazıyor.' },
        { id: 'hatice', ad: 'Hatice Teyze’nin sesi', t: 'Doksan bir yaşında bir kadının kaydı: “Kemal bu kombi senden çok yaşar dedi.”', if: 'hatice_kayit', sonuc: 'dogru', tepki: 'Hatice Teyze’nin sesi odayı dolduruyor: “Benim sesim mahkemeye gitsin, ben gidemem, merdiven çok.” Başkanın yüzünde bir gülümseme beliriyor.' }] },
      choices: [
        { t: 'Sahte şikâyetleri ve sağlam kombileri kanıtladın.', to: 'i2g', sonuc: 'dogru', set: ['g9_sahte', 'g9_kazan'], adim: 'k9_heyet.sahte', guven: { ceren: +1 } },
        { t: 'Heyet şikâyetlere ikna olmadı.', to: 'i2g', set: 'g9_sahte_yok' }] },

    i2g: { set: 'resmi_daire', on: ['kaan', 'ceren'], lines: [
      [N, 'Odada bir şey değişiyor. Kaan Bey’in avukatları birbirine bakıyor. Başkan dosyayı kapatmadan önce Ceren’e dönüyor: “Söylemek istediğiniz bir şey var mı?”'],
      [N, 'Ceren defterin arasından bir fotoğraf çıkarıyor: dükkânın önünde genç bir Kemal Usta ve yanında yirmilerinde, sırık gibi bir çırak. Fotoğrafı masaya, Kaan Bey’in önüne bırakıyor.'],
      ['ceren', 'Babamın son sayfası. Ölmeden bir hafta önce, kırmızı kalemle: “Kaan’a: Hâlâ bekliyorum.” Ne beklediğini biliyor musunuz?'],
      [N, 'Kaan Bey fotoğrafa uzun uzun bakıyor. Avukatı koluna dokunuyor, Kaan Bey kolunu çekiyor.'],
      ['kaan', 'Üç yıl o dükkânda çıraklık yaptım. İlk maaşımı o verdi. Sonra yetkili servis üç katı maaş dedi, gittim. Usta bana hiçbir şey demedi.'],
      ['kaan', 'On beş yıl kızsın diye bekledim. Hiç bağırmadı. Ben de her yıl biraz daha çok sattım.'],
      [N, 'Kaan Bey fotoğrafı eline alıyor, elleri titriyor. Bir şey bekliyor; bir kapı, bir hüküm.', '!heyet_kapida'],
      [N, 'Kapının aralığından Kaan Bey’in fotoğrafı eline aldığını görüyorsun. İçeride kimse kıpırdamıyor.', 'heyet_kapida']],
      route: [['heyet_kapida', 'i2k'], ['', 'i2s']] },

    i2s: { set: 'resmi_daire', on: ['kaan', 'ceren'], soru: 'Kaan Bey’e ne diyeceksin?', lines: [
      [N, 'Kaan Bey başını kaldırıp önce Ceren’e, sonra sana bakıyor. Odadaki herkes susuyor.']],
      ipucu: 'Kemal Usta on beş yıl bir cümle bekledi. O cümlenin bugün söylenip söylenmeyeceği biraz da sana bağlı.',
      choices: [
        { t: 'Bir şey söyleme. Ceren’e bak. Bu Ceren’in anı.', to: 'i2b', set: 'kaan_affet', guven: { ceren: +1 } },
        { t: '“Söyleyin Kaan Bey. Kemal Usta’nın beklediği cümleyi. Kızına söyleyin.”', to: 'i2b', set: 'kaan_yuz', guven: { yigit: +1, ceren: +1 } },
        { t: '“Heyet karar versin. Cümlelerin zamanı geçti.”', to: 'i2b', set: 'kaan_birak', guven: { hesap: +1 } }] },

    i2k: { set: 'resmi_daire', on: ['kaan', 'ceren'], lines: [
      [N, 'İçeride Kaan Bey bir şey söylüyor ama sesi kapıya kadar gelmiyor. Ceren başını eğiyor.'],
      [N, 'Koridorda yalnızsın. Plastik sandalyenin soğuğu pantolonundan geçiyor.']],
      next: 'i2b' },

    i2b: { set: 'resmi_daire', on: ['kaan', 'ceren'], lines: [
      [N, 'Kaan Bey uzun bir süre susuyor. Sonra fotoğrafı Ceren’e uzatıyor. “Usta” diyor, Ceren’e. “Yanlış yaptım.” Ceren fotoğrafı alıyor ve bir şey demiyor; ama elini fotoğrafla birlikte bir saniye Kaan Bey’in elinin üstünde tutuyor.', 'kaan_affet'],
      [N, 'Kaan Bey yutkunuyor. Sonra Ceren’in gözlerinin içine bakıp söylüyor: “Usta, yanlış yaptım.” Kırk beş yaşında bir adamın sesi bir çırağın sesine dönüyor. Yiğit kravatını sıkıyor.', 'kaan_yuz'],
      [N, 'Kaan Bey fotoğrafı masaya bırakıp yerine oturuyor. Cümle söylenmiyor. Ceren fotoğrafı alıp defterin arasına geri koyuyor.', 'kaan_birak'],
      [N, 'Kaan Bey fotoğrafı masaya bırakıyor. Ne dediğini duymuyorsun; Ceren’in omuzlarının bir an çöktüğünü, sonra doğrulduğunu görüyorsun.', 'heyet_kapida'],
      [N, 'Heyet çekiliyor. Yirmi dakika sonra başkan kararı okuyor: Usta Kemal Isı hakkındaki başvuru reddedildi.', 'g9_kazan'],
      [N, 'Başkan ekliyor: “IsıPlus Beyoğlu bayisi hakkında savcılığa suç duyurusunda bulunulmasına ve Bakanlığa bildirilmesine.” Kaan Bey’in avukatı dosyasını kapatıyor.', 'g9_sahte'],
      [N, 'Heyet çekiliyor ve dönünce ek inceleme kararı veriyor: dosya bir ay daha açık kalacak. Ceren’in dükkânı bir ay daha bekleyecek.', '!g9_kazan'],
      [N, 'Ceren masada kıpırdamıyor. Nur Hanım koluna dokununca gözlerini açıyor.']],
      next: 'i2y' },

    i2w: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Hanın önünde Yiğit seni bekliyor. Ustası minibüse binmiş, motoru çalıştırmış.'],
      ['yigit', 'Ustam “Biz kazanacaktık” dedi. Belki kazanamazdık. Ama ustam kazanmak istiyordu. Siz ona sormadınız.'],
      [N, 'Yiğit beresini çıkarıp tekrar takıyor. “Hatice Teyze’nin kombisi pazartesi değişecek” diyor. “Dosya kapandı ya.” Sonra minibüse koşuyor.']],
      next: 'i3' },

    i2y: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Hanın önü, İstiklal, akşamüstü kalabalığı. Ceren babasının defterini çantasına koyup gökyüzüne bakıyor; bulutların arasından bir parça güneş görünüyor.', '!heyet_kapida'],
      [N, 'Hanın önüne Ceren ve Yiğit senden önce çıkmış. Ceren seni görüyor, durmuyor; Yiğit bir an duraksıyor, sonra ustasının peşinden gidiyor.', 'heyet_kapida'],
      [N, 'Yiğit önden koşuyor. İstiklal’in yan sokağında IsıPlus Beyoğlu bayisinin kepengi iniyor; camdaki “Gönül Rahatlığı” afişi yarıya kadar kepengin arkasında kalıyor.', 'g9_sahte'],
      [N, 'Yiğit bayinin camındaki “IsiPlus_Misafir · şifre yok” çıkartmasının fotoğrafını çekiyor. “Bunu dükkâna asacağım” diyor. “Hatıra.”', 'g9_sahte']],
      route: [['heyet_kapida', 'i3'], ['', 'i2x']] },

    i2x: { set: 'kafe', on: ['ceren', 'selin', 'arda'], lines: [
      [N, 'Köşedeki kahveci sizi görünce bir şey sormadan dört çay getiriyor. Masaya bir de tabak kurabiye bırakıyor: “Zafer ikramı.”'],
      [N, 'Selin kapıdan nefes nefese giriyor, telefonu elinde. “Haber her yerde” diyor. “İlk defa iyi bir haber yüzünden telefonum susmuyor.”', '!k6_selin_kopar'],
      [N, 'Selin gelmiyor. Ama telefonuna tek bir mesaj düşüyor: “Haberi gördüm. Gurur duydum. Ama söylemem.”', 'k6_selin_kopar']],
      next: 'i2x2' },

    i2x2: { set: 'kafe', on: ['ceren', 'selin', 'arda'], lines: [
      [N, 'Arda çello kutusuyla geliyor; kutuyu bir sandalyeye oturtuyor, sanki o da bir misafir. Ceren kutuya bakıp “Paşa içinde mi?” diye soruyor. Arda “Bugün değil” diyor.'],
      ['ceren', 'Babam bu kahveciye her salı gelirdi. Bugün cumartesi. Ama sayılır.'],
      [N, 'Ceren çay bardağını kaldırıyor. Kimse kadeh kaldırır gibi kaldırmıyor; yalnızca herkes bardağını biraz yukarı tutuyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sayılır.', y: 1, ifade: 'gulumse', cevap: 'Sayılır.' }, { t: '(bardağını kaldır)', y: 1 }, { t: 'Salı da geliriz.', y: 1, cevap: 'Geliriz.' }] }],
      next: 'i3' },

    i3: { set: 'apartman', on: ['nadir', 'bulent'], lines: [
      [N, 'Akşam apartmana döndüğünde merdivenin başında yetmişlerinde, güneş yanığı, beyaz bıyıklı bir adam duruyor. Kışın ortasında başında hasır bir şapka var, yanında bir bavul.'],
      [N, 'Nadir Bey. Ev sahibin. Bülent Abi yanında, ellerini ovuşturuyor: “Nadir Bey geldi! Antalya’dan! Uçakla!”'],
      ['nadir', 'Dört yüz bin dediğin buymuş demek. Haberlerde adın geçti. Ben de gazeteci sanmıştım seni.', 'k2_nadir_tehdit'],
      ['nadir', 'Bana madde madde yazmıştın ya. Avukat oğlumun kızı o mesajı hâlâ saklıyor, “bu kiracı haklı” diye.', 'k2_nadir_kanun'],
      ['nadir', 'Annene selam söylemiştim, o da bana selam söylemiş. Komşusunun kızı aradı. Bütün İzmir biliyor.', 'anne_soyle'],
      ['nadir', 'Neyse. Bir karar verdim. Atalarımız ne demiş, kombi kiracıya ait değilmiş. Yeni kombi alıyorum, bu daireye. Ama bir şartla: o usta kız taksın.'],
      [N, 'Nadir Bey bavulundan bir kombi kataloğu çıkarıyor; sayfaların köşeleri kıvrılmış, en ucuzunun yanına kurşun kalemle “Kemal’in kızı ne derse” yazılmış.']],
      ipucu: 'Nadir Bey ilk kez bir şey veriyor. Ne istediğini düşün.',
      choices: [
        { t: '“Teşekkürler Nadir Bey. Ceren’i yarın çağırırım, kombiyi o taksın.”', to: 'i3n', set: 'nadir_kombi', guven: { ceren: +1 } },
        { t: '“Ben gazeteci değilim Nadir Bey, kiracıyım. Kiracılar için yazıyorum. Siz de bir gün okursunuz.”', to: 'i3n', set: 'nadir_gazeteci', guven: { hesap: +1 } }] },

    // Ek sahne (gündelik): Nadir Bey kendi dairesinde kalmak istiyor; daire senin. Karşılığı i3b ve i4'te.
    i3n: { set: 'apartman', on: ['nadir', 'bulent'], soru: 'Nadir Bey bu gece nerede kalacak?', lines: [
      [N, 'Nadir Bey bavulunun sapını tutup senin kapına bakıyor. “Ben kendi evimde kalırım” diyor. “On iki yıldır görmedim.”'],
      ['bulent', 'Nadir Bey, orada kiracı oturuyor. Kanun var. Benim evde misafir odası var, Paşa da size alışır.'],
      [N, 'Paşa merdivenin başında oturmuş, Nadir Bey’in hasır şapkasına bakıyor. Şapkanın kenarında bir martı tüyü var; Paşa bunu çok yakından incelemek istiyor.'],
      ['nadir', 'Atalarımız ne demiş, ev sahibi evinde misafir olmaz. Ama kiracı ne der, onu da bilmiyorum. Sen ne dersin evladım?']],
      ipucu: 'On iki yıldır görmediği evinde bir gece. Kapıyı açmak da kapatmak da bir şey söyler.',
      choices: [
        { t: '“Kanepe sizin Nadir Bey. Bir gecelik.”', to: 'i3b', set: 'g9_nadir_kanepe' },
        { t: '“Bülent Abi’de kalın. Kombiyi yarın birlikte görürüz.”', to: 'i3b', set: 'g9_nadir_bulent' }] },

    i3b: { set: 'apartman', mood: 'gece', on: ['arda'], soru: 'Arda gitmeli mi?', lines: [
      [N, 'Nadir Bey salonuna girip uzun uzun etrafa bakıyor. Tavandaki lekeye, peteklere, kombiye. “Kemal kurmuştu bunu” diyor. Sonra kanepeye oturup ayakkabılarını çıkarıyor.', 'g9_nadir_kanepe'],
      [N, 'Bülent Abi Nadir Bey’in bavulunu kapıyor; ikisi otuz yıllık bir tartışmaya merdivende kaldıkları yerden devam ederek yukarı çıkıyorlar.', 'g9_nadir_bulent'],
      [N, 'Gece tavandan çello sesi gelmiyor. Onun yerine kapı çalıyor. Arda elinde bir zarfla duruyor; yüzü hem mutlu hem korkmuş.'],
      ['arda', 'Konserden sonra biri kulise geldi. Viyana’dan, bir orkestradan. Bir yıllık sözleşme, solo çello. Sonu olan o parçayı duymuşlar.'],
      ['arda', 'Bir ay sonra gitmem lazım. Gitmeli miyim? Neden sana soruyorum bilmiyorum. Ama soruyorum.'],
      [N, 'Zarfta Almanca ve İngilizce bir mektup var, bir orkestranın logosu, bir tarih. Arda zarfı iki eliyle tutuyor; bırakırsan bırakacakmış gibi.']],
      ipucu: 'Arda’nın cevabı zarfta değil. Senin ağzında.',
      choices: [
        { t: '“Git Arda. Ama mektup yaz.”', to: 'i4', set: 'k9_viyana_git', guven: { arda: +1 },
          buyuk: 'Arda’ya “git” dedin.' },
        { t: '“Kalma diyemem. Ama kalsan... ben sevinirim.”', to: 'i4', set: 'k9_viyana_kal', guven: { arda: +1 },
          buyuk: 'Arda’ya kalmasını istediğini söyledin.' },
        { t: '“Sen bilirsin Arda.”', to: 'i4', set: 'k9_viyana_sus', guven: { arda: -1 },
          buyuk: 'Arda’nın sorusunu cevapsız bıraktın.' }] },

    i4: { set: 'apartman', mood: 'gece', son: true, on: ['arda'], lines: [
      [N, 'Arda bir süre sana bakıyor. Sonra zarfı göğsüne bastırıp gülümsüyor. “Mektup” diyor. “Kâğıda, pullu. E-postaya güvenmem.”', 'k9_viyana_git'],
      [N, 'Arda gözlerini kırpıştırıyor. “Sevinirsin” diye tekrarlıyor. Zarfı katlayıp cebine koyuyor ve uzun süre bir şey demiyor.', 'k9_viyana_kal'],
      [N, 'Arda başını sallıyor. “Tabii” diyor. “Ben bilirim.” Zarfı cebine koyup merdivenden çıkıyor.', 'k9_viyana_sus'],
      [N, 'Kendi kapına girerken telefonun titriyor. Ceren yazmış, tek satır: “Yarın sabah dükkâna gel. Babamın defterinin arkasında bir şey buldum.”', '!heyet_kapida'],
      [N, 'Kendi kapına girerken telefonuna bakıyorsun. Ceren’den bir şey yok. Yiğit’ten de.', 'heyet_kapida'],
      [N, 'Salondan Nadir Bey’in horultusu geliyor. Uykusunda bir şey mırıldanıyor: “Yirmi derece.” Kombi ona cevap verir gibi tıkırdıyor.', 'g9_nadir_kanepe'],
      [N, 'Tavandan değil, bir üst kattan iki yaşlı adamın gülüşü geliyor. Bülent Abi ile Nadir Bey hâlâ uyumamış, hâlâ tartışıyor.', 'g9_nadir_bulent'],
      [N, 'Kombi tıkırdıyor. Bahar kapıda. Bu kışın nasıl biteceği yarın sabaha kalmış.']],
      gelecek: 'Kışın son sabahı. Bir dükkânda bir defterin son satırı okunuyor, kapıda bir kuyruk var ve senin kararların bu hikâyenin hangi sonla biteceğini belirliyor.' }
  }
};
