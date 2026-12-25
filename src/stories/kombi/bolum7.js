import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 7: "Usta Kemal’in Defteri"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: sokak (Tophane merdivenleri, dürümcü, minibüs), ev (Ceren'in dükkânının içi ve Hatice Teyze'nin evi için ev plakası),
//   kafe (köşedeki kahveci).
// KARAKTERLER: ceren, yigit, kaan (telefonda).
// Yeni karakter yok; Hatice Teyze (91) anlatıcı satırlarında konuşur.
// Okunan önceki bayraklar: ceren_bilir, k6_itiraf / k6_sakla, k6_selin_kopar, k5_yigit_inkar, k6_selin_duzelt, sikayet_tweet,
//   k4_post_isimli, g6_eldiven, k3_dm_ozur.
// Büyük kararlar: k7_ozur_gercek / k7_ozur_yigit / k7_ozur_yok (g0a), k7_defter_foto / k7_defter_ozel (g1).
// Genişletme (2026-12): g2t Hatice Teyze'nin imzaladığı IsıPlus sözleşmesi (g7_cayma_ara / g7_cayma_sakla -> g2e) · g2k turuncu
//   araçtaki genç teknisyen (g7_teknisyen_kart / g7_teknisyen_git -> g3).
// · g1e dürümcünün kombisi, Yiğit'in ilk tek başına işi (g7_durum_yigit / g7_durum_sor -> g2y).
// Sonraki bölümlerin okuduğu küçük bayraklar: ceren_bilir (k7_ozur_gercek / _yigit ile), hatice_kayit / hatice_dinle,
//   neden_gercek / neden_espri, bul_soz / bul_kac, g7_garanti.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'k7_defter', ad: 'Kırmızı kalem', alt: 'Kemal Usta kırk yıl her evi yazdı. Takım elbiselileri kırmızı kalemle. Bugün o sayfalar açılıyor.',
      adimlar: [{ id: 'ozur', ad: 'Defter açılmadan önce Ceren’le yüzleş' }, { id: 'sira', ad: 'Kaan’ın hikâyesini sıraya koy' }, { id: 'hatice', ad: 'Hatice Teyze’yi dinle' }, { id: 'album', ad: 'Albümü bul' }],
      gerek: 3,
      odul: { guven: { ceren: +1 }, not: 'Ceren sana biraz daha güveniyor · sezon ipucu: defterin son sayfasının arkasında kurşun kalemle bir satır var.' } }],
  onceki: [
    ['Ceren’e hesabın senin olduğunu söyledin. “Sen gelme” dedi.', 'k6_itiraf'],
    ['Tweet’i silip yine sustun. Ceren hâlâ bilmiyor.', 'k6_sakla'],
    ['Selin’le birlikte bir düzeltme yazdınız.', 'k6_selin_duzelt'],
    ['Selin’le yollarını ayırdın.', 'k6_selin_kopar'],
    ['Bir haftada otuz sahte şikâyet geldi. Hepsi aynı misafir ağından.', 'sikayet_ip'],
    ['IsıPlus, Ceren’i tüketici hakem heyetine şikâyet etti. Duruşma iki hafta sonra.'],
    ['Yiğit yazdı: “Yarın saat on. Ustam babasının defterini açacak.”']],
  nodes: {
    g7soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Kurşun kalemle yazılmış yatık, düzgün bir el yazısı: “1987. Usta Kemal Isı. İlk iş: Hatice Hanım, Sıraselviler. Şofben. Ücret: bir çay.”'],
      [N, 'Sayfalar çevriliyor. Mavi, mavi, mavi. Sonra bir sayfada ilk kez kırmızı.'],
      [N, 'Bu defter otuz altı yıl kimseye açılmadı. Bugün açılacak, ama önce dört metrekarelik bir dükkânda biri sana bakıyor.']],
      next: 'g0' },

    g0: { set: 'sokak', bolum: 'Bölüm 7 · Usta Kemal’in Defteri', on: [], lines: [
      [N, 'Sabah dokuz. Cihangir’den Tophane’ye inen merdivenler yüz on iki basamak; bu sabah saydın, çünkü başka bir şey düşünmek istemedin.'],
      [N, 'Merdivenin ortasında bir simitçi tablasını kurmuş, ayağının dibinde bir kedi uyuyor. Bir simit alıyorsun, iki tane daha. Biri Yiğit’e, biri Ceren’e; yiyip yemeyeceğini bilmiyorsun.'],
      [N, 'Dükkânın kepengi yarıya kadar açık. Camda bantlı bir kâğıt var: “Bugün kapalıyız. Acil arıza için arayın.” Altında Yiğit’in el yazısıyla küçük bir ek: “Gerçekten acilse.”'],
      [N, 'Kepengin altından eğilip giriyorsun. Tezgâhın üstünde lastik bantla sarılmış, kapağı yağ lekeli bir defter duruyor.']],
      next: 'g0a' },

    g0a: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Defter açılmadan önce ne diyeceksin?', lines: [
      [N, 'Ceren tezgâhın arkasında. Seni görünce başını kaldırıyor; yüzünde ne öfke ne kırgınlık var, yalnızca bekleyen bir dikkat.', 'ceren_bilir'],
      ['ceren', 'Yiğit seni çağırmış. Ben de dur demedim. Otur.', 'ceren_bilir'],
      [N, 'Ceren tezgâhın arkasında. Seni görünce küçük, yorgun bir gülümsemeyle “Geldin” diyor. “Yiğit seni çağırmış. İyi yaptı.”', '!ceren_bilir'],
      [N, 'Yiğit köşede, alet çantasının üstünde oturuyor. Sana bakıyor, sonra ustasına. Ellerini dizlerinin arasına sıkıştırmış.', '!ceren_bilir'],
      [N, 'Yiğit köşede, alet çantasının üstünde oturuyor. Simidi alıyor ama ısırmıyor.', 'ceren_bilir'],
      [N, 'Ceren lastik bandı çözmek üzere. Bir kez çözülünce bu dükkânda başka bir şey konuşulmayacak.']],
      ipucu: 'Bu defter bir babanın sesi. Önce kimin sesinin duyulacağına sen karar ver.',
      choices: [
        { t: '“Defterden önce bir şey söylemem lazım. Sekiz ay önceki video benim hesabımdı. Bilmiyordum ama paylaştım. Özür dilerim.”', to: 'g0b', if: '!ceren_bilir', set: ['k7_ozur_gercek', 'ceren_bilir'], guven: { ceren: +1, yigit: +1 }, adim: 'k7_defter.ozur',
          buyuk: 'Defter açılmadan önce Ceren’e gerçeği söyledin.' },
        { t: 'Yiğit’e bak. Başınla işaret et: sen söyle.', to: 'g0b', if: '!ceren_bilir', set: ['k7_ozur_yigit', 'ceren_bilir'], guven: { ceren: -1, yigit: -1 },
          buyuk: 'Gerçeği Ceren’e Yiğit söyledi.' },
        { t: 'Bir şey söyleme. Defter açılsın. Sonra.', to: 'g0b', if: '!ceren_bilir', set: 'k7_ozur_yok', guven: { ceren: -1 },
          buyuk: 'Defter açıldı. Sen yine sustun.' },
        { t: '“Sekiz ay önce bir cenazeyle dalga geçtim. Bilmiyordum. Bilmemek bahane değil. Özür dilerim.”', to: 'g0b', if: 'ceren_bilir', set: 'k7_ozur_gercek', guven: { ceren: +2 }, adim: 'k7_defter.ozur',
          buyuk: 'Ceren’den gerçek bir özür diledin.' },
        { t: 'Bir şey söyleme. Tezgâhın karşısına otur, bekle.', to: 'g0b', if: 'ceren_bilir', set: 'k7_ozur_yok', guven: { ceren: -1 },
          buyuk: 'Ceren’in karşısında sustun.' }] },

    g0b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren lastik bandı yarım çözmüş, öyle kalıyor. Uzun süre sana bakıyor. Yiğit nefesini tutmuş.', 'k7_ozur_gercek'],
      ['ceren', 'Biliyorsun ki babam o hafta ölmüştü. Telefon defteri cenazede kaybolmuştu. O gün parçacının numarasını bulamadım diye bütün şehir güldü.', 'k7_ozur_gercek'],
      ['ceren', 'Özür dileyen ilk sensin. Sekiz ayda ilk. Bu bir şey değiştirmez. Ama bir yere yazılır.', 'k7_ozur_gercek'],
      [N, 'Yiğit yutkunuyor, sonra ayağa kalkıp ustasının önünde duruyor. “Ustam, o hesap... onun” diyor, seni göstermeden. “Ben bir haftadır biliyorum.”', 'k7_ozur_yigit'],
      [N, 'Ceren önce Yiğit’e, sonra sana bakıyor. Bir şey söylemiyor; kalkıp kepengi biraz daha indiriyor, sonra yerine dönüyor. “Kendin söyleyemedin demek” diyor sonunda.', 'k7_ozur_yigit'],
      [N, 'Kimse bir şey söylemiyor. Ceren bandı çözüyor ve defterin kapağını açıyor.', 'k7_ozur_yok'],
      [N, 'Ceren bir süre bekliyor. Bir cümle bekliyor, gelmiyor. Sonra bandı çözüp defteri açıyor. Yiğit sana bakmamaya çalışıyor.', 'k7_ozur_yok']],
      next: 'g0c' },

    g0c: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'İlk sayfa 1987. Kemal Usta’nın yatık, düzgün kurşun kalem yazısı. Ceren parmağıyla satırların üstünden geçiyor, kâğıda değmeden.'],
      [N, 'Sayfalar ilerliyor: adresler, markalar, arızalar. “Termostat.” “Pompa.” “Kireç, çok kireç, Beyoğlu suyu.” Her satırın sonunda bir cümle var.'],
      [N, '“1999. Tavşan Apartmanı, yönetici Bülent’in babası. Kombi sağlam. Adam doğalgaz şirketi dinliyor diyor, kombiye alüminyum folyo sarmış. Folyoyu aldım, çay içtik.”'],
      ['yigit', 'Genetikmiş demek.'],
      [N, '“2003. Daire 3’ün sahibi Nadir Bey, Antalya’dan telefon. ‘Kombi kiracıya aittir’ dedi. Kiracı yok. Kime ait o zaman, dedim. Kapattı.”'],
      ['ceren', 'Senin ev sahibin. Yirmi yıldır aynı cümle. Babam bile yenememiş.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Ben madde madde yazdım.', y: 1, ifade: 'gulumse', cevap: 'Babam da yazsaydı keşke.' }, { t: '(gül)', y: 0 }, { t: 'Atalarımız ne demiş...', y: 1, cevap: 'Deme. Yalvarırım deme.' }] }],
      next: 'g1' },

    g1: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Bu defterle ne yapılacak?', lines: [
      [N, '2009’da sayfalar değişiyor. İlk kez kırmızı kalem: “IsıPlus. Kaan. Sıraselviler 42, Hatice Hanım. Kombi sağlam. ‘Anakart bitti’ dediler. Değiştirtmedim. Kaan bana baktı, ben ona baktım.”'],
      [N, 'Sonraki sayfalar kırmızı, kırmızı, kırmızı. 2010, 2012, 2015, 2019. Yirmi üç adres ve her birinin yanında aynı not: “Sağlamdı. Sattılar.”'],
      [N, 'Araya sıkışmış, 2008’den kalma tek bir mavi sayfa var: “Kaan gitti. Yetkili servise. Üç yıl yanımda çıraklık yaptı, elleri iyiydi. Kalbi... bilmiyorum. Bir gün gelip ‘Usta, yanlış yaptım’ diyecek. Bekliyorum.”'],
      [N, 'Sayfanın arasından eski, renkli bir fotoğraf düşüyor: bu dükkânın önünde genç, bıyıklı bir Kemal Usta ve yanında tulumlu, sırık gibi bir çırak. Çırağın göğsündeki etikette kurşun kalemle “K.T.” yazıyor.'],
      ['ceren', 'K.T. Bülent Abi’nin kombisindeki etiketin parafı. Kaan Tunç.'],
      [N, 'Ceren fotoğrafı defterin arasına geri koyup kapatıyor. İki eliyle kapağın üstüne bastırıyor; bir şeyi içeride tutmak ister gibi.']],
      ipucu: 'Bu defter bir mahkemede delil olabilir. Ya da bir kızın babasıyla son konuşması.',
      choices: [
        { t: '“Her sayfanın fotoğrafını çekelim. Bir kopya bende, bir kopya avukatta. Asıl defter sende kalsın.”', to: 'g1s', set: 'k7_defter_foto', delil: 'defter', guven: { yigit: +1 },
          buyuk: 'Defterin her sayfasını fotoğrafladınız. Artık bir delil.' },
        { t: '“Bu babanın defteri. Sen ne istersen o. Belki sadece okumak istedin.”', to: 'g1s', set: 'k7_defter_ozel', guven: { ceren: +2 },
          buyuk: 'Defteri Ceren’e bıraktın. Ne olacağına o karar verecek.' }] },

    g1s: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Yiğit telefonunu çıkarıp sayfaları tek tek çekmeye başlıyor. Ceren her sayfayı kendisi çeviriyor, kimsenin dokunmasına izin vermiyor.', 'k7_defter_foto'],
      [N, 'Ceren defteri göğsüne bastırıyor. “Şimdilik okuyacağım” diyor. “Mahkemeye götürüp götürmemeye sonra karar veririm.” Sesi ilk kez titriyor.', 'k7_defter_ozel'],
      [N, 'Ceren tezgâhın altından bir kâğıt çıkarıp kurşun kalemle bir şeyler yazmaya başlıyor. “Kaan’ı sıraya koyalım” diyor. “Babamın gözünden.”']],
      next: 'g7sira' },

    g7sira: { set: 'ev', on: ['ceren'], lines: [
      ['ceren', 'Defterde her şey var ama sırası karışık. Babam önemli şeyleri sayfanın kenarına yazardı. Bana yardım et.']],
      ipucu: 'Bir çırak önce çırak olur, sonra gider. Kırmızı kalem gittikten sonra başlar.',
      oyun: { tur: 'sira', soru: 'Kemal Usta’nın defterinden Kaan’ın hikâyesini sıraya koy.', hata: 3,
        kartlar: ['Kaan, Kemal Usta’nın yanında çırak olur', 'Kaan yetkili servise geçer', 'Hatice Hanım’ın sağlam kombisine “anakart bitti” denir', 'Yirmi üç adrese “Sağlamdı. Sattılar.” yazılır', 'Kemal Usta “Bekliyorum” diye yazar'],
        sonucMetni: { dogru: 'Ceren kâğıda bakıp başını sallıyor. “Babam bunu hiç böyle görmemiş” diyor. “Hep sayfa sayfa görmüş.”', yanlis: 'Ceren kâğıdı alıp kendi düzeltiyor, sana bir şey demeden.' } },
      choices: [
        { t: 'Kaan’ın hikâyesini sıraya koydun.', to: 'g1b', sonuc: 'dogru', guven: { ceren: +1 }, adim: 'k7_defter.sira' },
        { t: 'Sıra karıştı.', to: 'g1b', set: 'g7_sira_karisik' }] },

    g1b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren defterin ilk sayfasına bir daha dönüyor. 1987, ilk müşteri: Hatice Hanım. Sonra 2009’un ilk kırmızı sayfası: yine Hatice Hanım.'],
      ['ceren', 'Babamın ilk müşterisi, IsıPlus’ın ilk kurbanı. Babam ikisini de yazmış. Hâlâ yaşıyor mu acaba?'],
      ['yigit', 'Yaşıyorsa doksanı geçmiştir, ustam.'],
      ['ceren', 'O zaman acele edelim. Ama önce bir şey yiyin. Aç adamla tanık dinlenmez.']],
      next: 'g1d' },

    g1d: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Tophane’de bir dürümcü. Tezgâhın üstündeki televizyonda sesi kapalı bir maç var. Yiğit iki dürüm söylüyor, birini sana uzatıyor.'],
      [N, 'Ceren dükkânda kalmış, defteri bir kez daha baştan okuyormuş. Yiğit dürümünü ısırıp sana bakıyor.'],
      ['yigit', 'Ustam babasının fotoğrafına bakarken ilk defa ağlamadı. Ağlamak üzereydi ama ağlamadı. Bu iyi bir şey mi bilmiyorum.'],
      ['yigit', 'Siz bana yalan söylemiştiniz ya. Ben de size bir şey söyleyeyim: ben de bir kere ustama yalan söyledim. Okulu bırakmadım dedim, bırakmıştım. Babası bilmiş, susmuş.', 'k5_yigit_inkar'],
      ['yigit', 'Kaan Bey bir zamanlar benim yerimdeydi demek. Bu tuhaf. Ben hiç gitmem ama. Ustam kovsa bile kapının önünde otururum.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bence iyi bir şey.', y: 1, cevap: 'Umarım.' }, { t: '(dürümünü ısır)', y: 0 }, { t: 'Ağlasa daha iyiydi.', y: -1, cevap: 'Siz ustamı tanımıyorsunuz.' }] }],
      next: 'g1e' },

    // Ek sahne (yan karakter): dürümcünün kombisi ve Yiğit'in ilk tek başına işi. Karşılığı g2y'de.
    g1e: { set: 'sokak', on: ['yigit'], soru: 'Dürümcüye ne diyeceksin?', lines: [
      [N, 'Hesap istediğinde dürümcü elini sallıyor. “Kemal’in çırağından para almam” diyor. “Kemal bana yirmi yıl kombi baktı, bir kere para almadı. Ama bir ricam var.”'],
      [N, '“Benim kombi üç gündür sabahları öksürüyor. Kemal olsa gelirdi. Kızı mahkemeyle uğraşıyor, duydum. Bu delikanlı bakar mı?” Yiğit dürümü elinde donup kalıyor.'],
      ['yigit', 'Ben mi? Tek başıma mı? Ustam bana daha tek başıma kombi vermedi.']],
      ipucu: 'Yiğit’in ilk tek başına işi bir dürümcünün kombisi olabilir. Ama izni ustası verir.',
      choices: [
        { t: '“Yiğit yarın sabah gelir. Ben ustasına söylerim.”', to: 'g2', set: 'g7_durum_yigit', guven: { yigit: +1 } },
        { t: '“Önce ustasına soralım. Usta izin verirse gelir.”', to: 'g2', set: 'g7_durum_sor' }] },

    g2: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Hatice Teyze’nin anlattıklarını ne yapacaksın?', lines: [
      [N, 'Sıraselviler 42, dördüncü kat. Kapıyı beyaz saçlı, mor hırkalı, doksan bir yaşında bir kadın açıyor; bir gözlüğü burnunda, öbürü boynunda bir zincirle sallanıyor.'],
      [N, 'Ceren’i görünce gözleri doluyor. “Kemal’in kızı!” diyor. “Alet çantası taşıyan kız. Gel, gel, çay koyayım. Kemal iki şeker içerdi.”'],
      [N, 'Salonda dantel örtüler, bir duvar saati ve duvarda sararmış ama çalışan eski bir kombi var. Ses çıkarmadan yanıyor.'],
      [N, 'Hatice Teyze anlatıyor. On beş yıl önce takım elbiseli bir genç gelmiş, “anakart bitti” demiş. Kemal Usta gelip bakmış, “Teyze, bu kombi senden çok yaşar” demiş.'],
      [N, 'Geçen ay yine gelmişler, turuncu tulumlular. “Kombiniz çok eski, devlet yasaklayacak, değiştirmezseniz ceza gelir” demişler. Hatice Teyze bir kâğıt imzalamış; pazartesi seksen beş bin liralık kombi takılacakmış.'],
      [N, 'Telefonun elinde. Doksan bir yaşında, her şeyi hatırlayan bir tanık karşında oturuyor.']],
      ipucu: 'Hatice Teyze’nin sesi bir dosyaya girebilir. Ya da bu salonda kalabilir.',
      choices: [
        { t: '“Teyze, izniniz olursa bunu kaydedebilir miyim? Lazım olabilir.”', to: 'g2b', set: 'hatice_kayit', guven: { yigit: +1 }, adim: 'k7_defter.hatice' },
        { t: 'Telefonu cebine koy. Sadece dinle, çayını iç.', to: 'g2b', set: 'hatice_dinle', guven: { ceren: +1 }, adim: 'k7_defter.hatice' }] },

    g2b: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Hatice Teyze gözlüğünü düzeltip telefonuna eğiliyor, sanki bir mikrofona konuşur gibi. “Kaydet evladım” diyor. “Benim sesim mahkemeye gitsin. Ben gidemem, merdiven çok.”', 'hatice_kayit'],
      [N, 'Telefonu cebine koyup çayını alıyorsun. Hatice Teyze bunu görüyor ve sana bir kurabiye daha uzatıyor. “Kemal de böyle dinlerdi” diyor.', 'hatice_dinle'],
      [N, 'Ceren bu arada kombinin kapağını açmış, fenerini dişlerinin arasına almış. Beş dakika sonra doğruluyor: “Sapasağlam. Bir conta değiştirdim. Babamın taktığı conta on beş yıl dayanmış.”'],
      [N, 'Hatice Teyze Ceren’in siyah, yağlı elini tutuyor ve bırakmıyor. “Baban burada, biliyor musun?” diyor. Ceren anlamıyor. Teyze kombiyi gösteriyor: “Her sabah çalışınca onun sesini duyuyorum.”'],
      [N, 'Ceren ağlıyor. Siyah elleriyle gözlerini silmeye çalıştıkça yüzüne yağ bulaşıyor. Hatice Teyze ona dantelli bir mendil veriyor.'],
      ['ceren', 'Teyze, pazartesi o turuncu tulumlular gelirse kapıyı açma. Beni ara.'],
      [N, 'Hatice Teyze başını sallıyor, sonra “Albüm” diyor. “Kemal’in bir fotoğrafı vardı. Nereye koydum, hatırlamıyorum.”'],
      [N, 'Ceren albümü aramadan önce yüzünü yıkamaya gidiyor. Yiğit çay bardaklarını mutfağa taşıyor; peşinden gidiyorsun.']],
      next: 'g2y' },

    g2y: { set: 'ev', on: ['yigit'], lines: [
      [N, 'Yiğit küçük mutfakta bardakları yıkıyor; suyu sonuna kadar açmış, sesi duyulmasın istiyor gibi.'],
      ['yigit', 'Kaan Bey de bir zamanlar bu bardakları yıkamış olabilir, değil mi? Kemal Usta’yla buraya gelip.'],
      ['yigit', 'Ben de bir gün öyle olur muyum? Biri bana üç katı maaş derse? Bilmiyorum. Bilmemek korkutuyor.'],
      ['yigit', 'Yarın sabah dürümcünün kombisine tek başıma gideceğim. İlk kez. Ellerim şimdiden titriyor.', 'g7_durum_yigit'],
      [N, 'Yiğit cebinden dürümcünün peçeteye yazdığı adresi çıkarıp bakıyor. “Ustama daha soramadım” diyor.', 'g7_durum_sor'],
      [N, 'Bardaklardan biri elinden kayıyor, lavabonun kenarına çarpıp kırılmadan duruyor. Yiğit bardağa uzun uzun bakıyor.']],
      ipucu: 'On dokuz yaşında bir çırak kendinden korkuyor. Ona bir cevap borçlusun.',
      choices: [
        { t: '“Korkuyorsan olmazsın. Kaan hiç korkmadı.”', to: 'g7ara', set: 'yigit_korku', guven: { yigit: +1 } },
        { t: '“Bunu bana değil, ustana sor.”', to: 'g7ara', set: 'yigit_usta_sor', guven: { ceren: +1 } }] },

    g7ara: { set: 'ev', on: [], lines: [
      [N, 'Hatice Teyze koltuğundan kalkamıyor, eliyle mutfağı gösteriyor: “Mutfakta bir yerde. Ya da şurada.” Ceren mendille yüzünü siliyor, Yiğit çayları topluyor.']],
      ipucu: 'Yaşlı insanlar değerli şeyleri kavanozların arkasına saklar. Kâğıtları da saksının altına.',
      oyun: { tur: 'ara', soru: 'Hatice Teyze’nin mutfağında albümü bul.', gerek: 2, hak: 3, noktalar: [
        { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğla duvarın önündeki kavanozların arkasında kadife kaplı, kalın bir albüm duruyor. Tozunu üfleyince bir anda bütün mutfak naftalin kokuyor.' },
        { yer: 'saksi', ad: 'Saksı', t: 'Saksının altına sıkıştırılmış, sararmış bir kâğıt: “Kombi garanti belgesi · 1998 · Usta Kemal Isı · Garanti: ömür boyu.” El yazısıyla.' },
        { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın dibinde bir çift kırk iki numara terlik var, rahmetli kocasının. Kapıya dönük duruyor.' },
        { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Ocakta bir tencere ıhlamur kaynıyor. Hatice Teyze “Kemal’e de koyardım” diyor.' },
        { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbazın kenarına bir ip bağlanmış, ucunda bir anahtar sallanıyor. Hatice Teyze “Yedek, unutmayayım diye” diyor.' }],
        sonucMetni: { tamam: 'Albüm kucağında, garanti belgesi elinde. Hatice Teyze “İkisini de buldun” diyor.', eksik: 'Bulamıyorsun. Hatice Teyze sonunda kendisi hatırlıyor: “Kavanozların arkası.”' } },
      choices: [
        { t: 'Albümü ve eski garanti belgesini buldun.', to: 'g2h', sonuc: 'tamam', set: 'g7_garanti', adim: 'k7_defter.album', guven: { ceren: +1 } },
        { t: 'Albümü Hatice Teyze hatırladı.', to: 'g2h', set: 'g7_album_teyze' }] },

    g2h: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Albümde siyah beyaz bir fotoğraf var: bu salon, bu duvar, ama kombinin yerinde bir şofben. Yanında genç, bıyıklı bir adam elinde tornavidayla gülümsüyor. Kemal Usta, yirmi beş yaşında.'],
      [N, 'Fotoğrafın arkasına zımbalanmış bir fiş: “1987. Şofben tamiri. Ücret: bir çay. Ödendi.”'],
      ['ceren', 'Teyze, o terliği ne yapacaksın?'],
      [N, 'Hatice Teyze gülümsüyor, cevap vermiyor. Terliği kapının arkasına, el altına koyuyor.'],
      [N, 'Ceren saksının altından çıkan garanti belgesini okuyor. “Ömür boyu” diye tekrarlıyor. “Babam ömür boyu garanti verirmiş. Ben bunu hiç bilmiyordum.”', 'g7_garanti'],
      [N, 'Hatice Teyze kapıda bir şey daha söylüyor: “Kemal’in çırağı vardı, uzun boylu bir oğlan. Çok severdi onu. Sonra gitti. Kemal ondan sonra kırmızı kalem aldı.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Terlik kimin için teyze?', y: 1, cevap: 'Göreceksin evladım.' }, { t: '(gül)', y: 0 }, { t: 'Atılmamış mı hâlâ?', y: -1, cevap: 'Bu evde hiçbir şey atılmaz.' }] }],
      next: 'g2t' },

    // Ek sahne (yan karakter): Hatice Teyze'nin imzaladığı sözleşme. Karşılığı g2e'nin başında.
    g2t: { set: 'ev', on: ['ceren'], soru: 'Hatice Teyze’nin kâğıdını ne yapacaksın?', lines: [
      [N, 'Kapıdan çıkarken Hatice Teyze hırkasının cebinden katlanmış bir kâğıt çıkarıp sana uzatıyor. Turuncu bir logo, minicik harfler, en altta titrek bir imza.'],
      [N, '“Bunu imzaladım” diyor. “Okuyamadım, harfler küçük. Kırk iki bin yazıyor galiba. Kemal’in kızına gösterme, üzülür.”'],
      [N, 'Kâğıdın tarihi dokuz gün önce; kaşesi IsıPlus Beyoğlu. Satıcının adı yazılmamış. Ceren koridorun ucunda Yiğit’le kombinin kapağını kapatıyor, duymuyor.']],
      ipucu: 'Bu kâğıdın bir son günü var. Ya bugün bir telefonla biter ya da bir dosyada bekler.',
      choices: [
        { t: '“Cayma hakkınız var teyze. Şimdi arayıp iptal edelim.”', to: 'g2e', set: 'g7_cayma_ara' },
        { t: 'Kâğıdı al: “Saklayalım. Bir gün lazım olur.”', to: 'g2e', set: 'g7_cayma_sakla' }] },

    g2e: { set: 'kafe', on: ['ceren'], lines: [
      [N, 'Kahveye gelmeden önce Hatice Teyze’nin telefonundan müşteri hizmetlerini aradın; on dört gün dolmadığı için sözleşme iptal edildi. Teyze telefonu kapatırken karşı tarafa “Pişt” dedi.', 'g7_cayma_ara'],
      [N, 'Hatice Teyze’nin imzaladığı kâğıt cebinde, katlı. On dört günün dokuzu geçti. Ceren’e hâlâ söylemedin.', 'g7_cayma_sakla'],
      [N, 'Cihangir’deki köşe kahvecisinde, kar günü salep içtiğiniz masadasınız. Bugün ortada salep yok, iki çay var.'],
      [N, 'Yiğit minibüsü almaya gitti; Ceren’le yalnızsınız. Ceren çayına şeker atıyor, bir, iki. Babasının usulü.'],
      ['ceren', 'Neden? Onu soracağım. Neden o videoyu paylaştın? Bir kadın bağırıyor diye mi, usta kadın diye mi?', 'ceren_bilir'],
      ['ceren', 'O hesabı bulacağım. KiraciGunlugu. Babamın defterini açtım ya, artık korkmuyorum. Bana yardım eder misin?', '!ceren_bilir'],
      [N, 'Ceren kaşığı bardağın kenarına bırakıp bekliyor. Kahvecinin camında çocuğun buğuya çizdiği kardan adam hâlâ duruyor, yarısı erimiş.']],
      ipucu: 'Ceren bir cevap istiyor. Kolay olanı zor olandan ayırmak sana kalmış.',
      choices: [
        { t: '“Kirayı ödeyemiyordum. Güldükçe büyüdü, büyüdükçe para geldi. Sana bakmadım bile. En kötüsü bu.”', to: 'g2i', if: 'ceren_bilir', set: 'neden_gercek', guven: { ceren: +1 } },
        { t: '“Kombiyle konuşan bir usta. Komik gelmişti.” Gülümse.', to: 'g2i', if: 'ceren_bilir', set: 'neden_espri', guven: { ceren: -2 } },
        { t: '“Bulurum. Söz.”', to: 'g2i', if: '!ceren_bilir', set: 'bul_soz', guven: { ceren: +1 } },
        { t: '“Bırak o hesabı. Defter önemli, babanın sesi.”', to: 'g2i', if: '!ceren_bilir', set: 'bul_kac' }] },

    g2i: { set: 'sokak', mood: 'gece', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren bardağı iki eliyle tutup uzun süre bakıyor. “En kötüsü bu” diye tekrarlıyor. “Doğru. En azından doğru.”', 'neden_gercek'],
      [N, 'Ceren gülümsemiyor. Çayını bitirmeden kalkıyor. “Komik” diyor. “Babam da çok gülerdi. Onu da komik bulurdun.”', 'neden_espri'],
      [N, 'Ceren başını sallıyor. “Söz” diye tekrarlıyor. Sözünün üstüne bir yük biniyor; onu taşıyan sensin.', 'bul_soz'],
      [N, 'Ceren bir şey demiyor. “Haklısın” diyor sonra. “Defter önemli.” Ama bakışı bir saniye fazla kalıyor yüzünde.', 'bul_kac'],
      [N, 'Kahveci iki çayı tazeleyip masaya bir tabak kurabiye bırakıyor. “Kar günü sizdiniz” diyor. “Çellist beyle. O bey kurabiyesini ikiye bölmüştü.” Ceren kahveciye bakıp ilk kez bugün gülümsüyor.'],
      ['ceren', 'Babam bu kahveciye gelirdi. Her salı. Kahveci onun çayını hiç sormadan getirirdi.'],
      [N, '“Sana da getiriyor” diyorsun. Ceren bardağına bakıyor. “Fark etmemiştim” diyor.'],
      [N, 'Yiğit minibüsü getiriyor. Kornası iki ses veriyor: biri normal, biri hasta bir kaz gibi. Akşam olmuş, Tophane’ye dönüyorsunuz.'],
      [N, 'Dar bir sokağın ortasında turuncu bir servis aracı yolu kesmiş. Kapısında genç bir teknisyen sigara içiyor; Ceren’i görünce sigarayı yere atıp ezip başını eğiyor.'],
      [N, 'Ceren camı indiriyor. “Bülent Abi’nin rakorunu sen mi taktın?” diye soruyor. Teknisyen başını kaldırmıyor. “Bize günde sekiz montaj veriyorlar abla” diyor. “Hedef.”'],
      [N, 'Ceren bir süre ona bakıyor. “Rakor iki tur” diyor. “Hedef ne derse desin.” Teknisyen başını sallıyor ve aracını kenara çekiyor.']],
      next: 'g2k' },

    // Ek sahne (gizem): genç teknisyen o geceyi anlatmak istiyor. Karşılığı g3'te.
    g2k: { set: 'sokak', mood: 'gece', on: ['ceren', 'yigit'], soru: 'Teknisyene ne diyeceksin?', lines: [
      [N, 'Teknisyen aracına binmeden duruyor. Yirmi yaşında ya var ya yok; tulumunun kolunda yeni bir yanık izi.'],
      [N, '“Abla” diyor Ceren’e. “Ben o gece Bülent Abi’deydim. Sekiz montaj, yarım saat. Kaan Bey ‘Hızlı ol’ dedi.” Sonra susup sana bakıyor.'],
      [N, 'Ceren direksiyonu bırakmıyor, parmakları beyazlamış. Yiğit arka koltukta doğrulmuş, ağzı açık, uykusu kaçmış.']],
      ipucu: 'Bu çocuk bir şey söylemek istiyor ama korkuyor. Ona bir kapı açabilir ya da onu gönderebilirsin.',
      choices: [
        { t: 'Ceren’in dükkânının kartını uzat: “Bir gün iş ararsan.”', to: 'g2r', set: 'g7_teknisyen_kart' },
        { t: '“Git kardeşim. Bu gece seni kimse görmedi.”', to: 'g2r', set: 'g7_teknisyen_git' }] },

    g2r: { route: [['sikayet_arda', 'g2nur'], ['', 'g3']] },

    g2nur: { set: 'sokak', mood: 'gece', on: ['ceren', 'yigit'], delil: 'sikayet', lines: [
      [N, 'Dükkânın önüne vardığınızda telefonun çalıyor. Arda’nın avukat arkadaşı Nur Hanım.'],
      [N, '“IP kayıtları geldi” diyor Nur Hanım, kısa ve net. “Otuz şikâyetin otuzu da aynı adresten: IsıPlus Beyoğlu bayisinin misafir ağı. Yazılı cevap bende.”'],
      [N, 'Ceren minibüsün kapısında durup dinliyor. Yiğit “Şifre yok çıkartması!” diye bağırıyor. “Ben size söylemiştim!” Söylememişti, ama kimse itiraz etmiyor.'],
      [N, 'Nur Hanım bir şey daha ekliyor: “Duruşmada yalnız bunu değil, gaz gecesini de anlatmanız gerekecek. Biri oradaydı, değil mi?”']],
      next: 'g3' },

    g3: { set: 'sokak', mood: 'yagmur', son: true, on: ['ceren', 'kaan'], lines: [
      [N, 'Ceren minibüsü yokuşun kenarına çekiyor. Motoru kapatmıyor, kalorifer açık. Yiğit arkada alet çantasına yaslanmış uyuyor.'],
      [N, 'Uyumadan önce dürümcüyü anlatmıştın. Ceren dikiz aynasından Yiğit’e bakıp “Yarın git” demişti. “Ama önce vana. Sonra kombi. Sonra çay.”', 'g7_durum_yigit'],
      [N, 'Uyumadan önce Yiğit sormuştu: “Ustam, dürümcüye gidebilir miyim?” Ceren uzun süre düşünüp “Benimle” demişti. “Bu sefer benimle.”', 'g7_durum_sor'],
      [N, 'Ceren’in telefonu çalıyor. Bilinmeyen bir numara. Hoparlöre alıyor.'],
      ['kaan', 'Ceren Hanım, Kaan. Gelecek hafta hakem heyetinde görüşeceğiz. Ama bir şey söyleyeceğim önce. O hesap, KiraciGunlugu. Sizi savundu, düzeltme yaptı. Ahlaklı bir hesap.', 'k6_selin_duzelt'],
      ['kaan', 'Ceren Hanım, Kaan. Gelecek hafta hakem heyetinde görüşeceğiz. O hesap, KiraciGunlugu. Sizin minibüsünüzün fotoğrafını paylaştı. Yani bizim tarafımızda.', '!k6_selin_duzelt'],
      ['kaan', 'Bir tavsiye. O hesabın sahibini tanıyorsanız, kendisi çıksın. Yoksa mahkeme çıkaracak. Mahkemenin çıkardığı isim kolay temizlenmez.'],
      [N, 'Telefon kapanıyor. Ceren telefona, sonra sana bakıyor. Yiğit arkada uyanmış, gözleri kocaman.'],
      ['ceren', 'Kendisi çıksın diyor. Sen ne diyorsun?', 'ceren_bilir'],
      [N, 'Ne diyeceğini bilmiyorsun. Ceren cevap beklemiyor gibi; direksiyonu iki eliyle tutup ön camdan yokuşa bakıyor.', 'ceren_bilir'],
      ['ceren', 'O hesabın sahibini bulursam önce bir çay koyacağım. Sonra soracağım. Babam öyle yapardı.', '!ceren_bilir'],
      [N, 'Yiğit arkadan, fısıltıyla: “Ustam, dava açarlarsa bizim dükkân da mahkemeye çıkar mı?” Ceren cevap vermiyor.'],
      [N, 'Ceren’in telefonu bir kez daha titriyor. Bir mesaj: “Abla ben Emre, turuncu araç. Kartınızı sakladım.” Ceren okuyor, silmiyor.', 'g7_teknisyen_kart'],
      [N, 'Dikiz aynasında turuncu aracın farları yokuşun başında dönüp kayboluyor. Ceren aynaya bir kez bakıyor, bir şey demiyor.', 'g7_teknisyen_git'],
      [N, 'Telefonun titriyor: “IsıPlus Hukuk Müşavirliği sizi bir gönderide etiketledi.” Açmıyorsun. Yağmur başlıyor, damlalar camda birikiyor.']],
      gelecek: 'Bir ihtarname geliyor, Selin kitap teklifiyle kapında, annen hesabını okuyor ve Arda’nın konserinde ön sıra dolu.' }
  }
};
