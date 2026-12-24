import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 1: "Takvime Düşen Toplantı"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: sokak (metrobüs, M2, Maslak, Büyükdere), ofis (Netra, Kristal Kule 23. kat), kafe (Sıfırıncı Kat), ev (Hasanpaşa).
// KARAKTERLER (index.js cast): eda, sarp, hakan, burcu, yusuf, deniz, anne.
// Ölçerler: deniz (kalp), eda, yusuf, anne (güven).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   davet_kabul / davet_sor / davet_eda        takvim davetine tepki
//   sarp_sor / masa_topla / rapor_calistir     toplantıdan önce
//   neden_ben / sakin / mail_ima               toplantıda tepki (mail_ima: eylül mailini ima ettin)
//   imza_yok / teslim_imza / pazarlik          kâğıtlar (hiçbirinde ikale imzalanmaz)
//   makro_ver / makro_sifre                    Pazartesi makrosunun şifresi (makro_sifre: vermedin)
//   dosya_mail / dosya_foto / dosya_yok        iptal listesi ve eylül maili (mail: iz bırakır; foto: bırakmaz)
//   eda_bilir / eda_bilmez / eda_goz           Eda'ya şüpheni anlattın mı
//   ara_deniz / kafe_ilk / direkt_ev           çıkışta
//   deniz_bilir / deniz_yalan / deniz_yarim    Deniz'e söyledin mi (deniz_bilir sonraki bölümlerde itirafla da gelir)

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   c0 soğuk açılış (akşam, yağmur, ZİYARETÇİ kartı) -> a0 · a3 süreli karar (varsayılan: sakin) · g1ara masanı topla (ara)
//   g1lobi/g1lobi2 lobide Sarp (uzun karşılıklı konuşma) · g1eda Eda'yla yazışma (sohbet) · g1bonus görev ödülü (Hatice Abla)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g1_sarp_biliyordun / g1_sarp_yardim / g1_sarp_sus
export const bolum1 = {
  start: 'c0',
  gorevler: [
    { id: 'm1_iz', ad: 'Eli boş çıkma', alt: 'Saat altıda kartın gidiyor. O saate kadar ne varsa topla: masanı, maili, bir müttefik.',
      adimlar: [{ id: 'masa', ad: 'Masanı topla' }, { id: 'mail', ad: 'Eylül mailini sakla' }, { id: 'eda', ad: 'Eda’yı yanına al' }], gerek: 2,
      odul: { set: 'm1_bonus', not: 'Bonus sahne açıldı: lobide Hatice Abla' } },
    { id: 'm1_yan', ad: 'Kim ne biliyor?', yan: true, alt: 'Sarp bir şey biliyor. Eda her şeyi biliyor.',
      adimlar: [{ id: 'sarp', ad: 'Sarp’ı sıkıştır' }, { id: 'eda', ad: 'Eda’yla yazış' }],
      odul: { not: 'Sarp’ın kulaklarını artık okuyabiliyorsun.' } }],
  nodes: {
    c0: { set: 'sokak', mood: 'yagmur', soguk: true, lines: [
      [N, 'Saat altı on iki. Yağmur yandan geliyor. Kucağında bir karton kutu var, kutunun içinde bir kaktüs.'],
      [N, 'Boynunda kordon yok. Cebinde beyaz bir kart var, üstünde tek kelime: ZİYARETÇİ. Altı yıl çalıştığın binadan misafir olarak çıkıyorsun.'],
      [N, 'Telefonun ekranında Deniz’in adı yanıp sönüyor. Açmıyorsun. Açarsan ilk cümleyi bilmiyorsun.'],
      [N, 'Bu sabah her şey normaldi. Turnike yeşildi, kaktüs masadaydı, sen sendin. Dokuz saat önce.']],
      next: 'a0' },

    a0: { set: 'sokak', bolum: 'Bölüm 1 · Takvime Düşen Toplantı', lines: [
      [N, 'Pazartesi, sabah sekiz kırk yedi. Zincirlikuyu’da metrobüsten iniyorsun ve telefon titriyor. Takvim daveti.'],
      [N, '“Kısa bir görüşme. On beş dakika. Hakan Akın, Burcu Tezel. Boğaziçi toplantı odası, 09.30.”'],
      [N, 'Burcu Tezel. İK. Pazartesi sabahı. On beş dakika. Bu üçü yan yana gelince iyi bir şey çıkmaz, abi. Hiç çıkmamıştır.'],
      [N, 'Olay şu: sen {ad}, Netra Ödeme Sistemleri’nde altı yıldır satış operasyondasın. Excel’le konuşan insansın. Raporları sen dökersin.'],
      [N, 'Kalabalık seni metroya doğru itiyor. Herkesin elinde karton bardak, kulağında kulaklık. Kimsenin takvimine İK düşmemiş, belli.'],
      [N, 'M2’nin merdiveninde bir el omzuna çarpıyor, biri “pardon” bile demiyor. Normal pazartesi. Ama sen davete bakmaya devam ediyorsun.'],
      [N, 'Açıklama kısmı boş. Konu yok. Sadece bir oda adı ve iki isim. Burcu Hanım’ın adının yanında küçük, yeşil bir nokta: çevrimiçi. Erken gelmiş.'],
      [N, 'Bir de ekran üstünde Deniz’in mesajı var: “Salonu tuttuk!!! Kaporayı senin karttan çektim, akşam anlatırım.” Üç ünlem. Deniz üç ünlemi düğün için saklar.'],
      [N, 'Kabul et butonu yeşil, reddet kırmızı. Bir de ortada “belki” var, ki kimse İK’ya belki demez. Ne yapıyorsun?']],
      ipucu: 'Davete ne yazdığın kimseyi kurtarmaz. Ama kimin haberinin olduğunu değiştirir.',
      choices: [
        { t: 'Kabul et. Belki gerçekten kısa bir görüşmedir.', to: 'a1', set: 'davet_kabul' },
        { t: 'Hakan Bey’e yaz: “Konu nedir, hazırlık yapayım mı?”', to: 'a1', set: 'davet_sor' },
        { t: 'Eda’ya yaz: “Bu ne lan?”', to: 'a1', set: 'davet_eda', guven: { eda: +1 } }] },

    a1: { tel: { ad: 'Eda', tur: 'dm' }, set: 'sokak', on: ['eda?davet_eda'], lines: [
      [N, 'Kabul ediyorsun. Takviminde dokuz buçuğa gri bir kutu oturuyor. Kutunun rengi bile mutsuz.', 'davet_kabul'],
      [N, 'Bir dakika sonra Eda yazıyor, sen sormadan: “Sana da mı düştü bişey? Burcu bu sabah yedi buçukta geldi. Yedi buçuk!!”', 'davet_kabul'],
      [N, 'Hakan Bey’e yazıyorsun. Mesaj iletildi, okundu. Cevap yok. Üç nokta bile çıkmıyor. Hakan Bey normalde emojiyle cevap verir, beğeni atar en kötü.', 'davet_sor'],
      [N, 'Yarım dakika sonra bir bildirim: Hakan Bey seni değil, Burcu Hanım’ı davete “zorunlu katılımcı” diye bir kez daha eklemiş. Cevap bu.', 'davet_sor'],
      [N, 'Eda’ya yazıyorsun. Eda üç saniyede görüyor. Eda her şeyi üç saniyede görür, kahve makinesinin önünde dururken bile.', 'davet_eda'],
      ['eda', 'NE?? dur bakıyım', 'davet_eda'],
      ['eda', 'burcu 7.30da gelmiş. masasında bi deste dosya var. renkli klasör değil, beyaz zarf', 'davet_eda'],
      ['eda', 'bişey yok ya. yok bişey. sarp da erken geldi ama. o da garip', 'davet_eda'],
      [N, 'Eda’nın “bişey yok”u, hava durumundaki “parçalı bulutlu” gibidir. Yağmur gelir ama kimse şemsiye alsın demez.'],
      [N, 'Metro İTÜ-Ayazağa’ya giriyor. Kapılar açılıyor, sen de herkesle birlikte yukarı akıyorsun. Ayakların seni altı yıldır aynı yola götürüyor; bugün de götürüyor.'],
      [N, 'Büyükdere Caddesi her zamanki gibi kilit. Kornalar, bir motokurye, bir de servis minibüsü üç şeridi birden kapatmış. Maslak trafiği, kimsenin işten çıkarılmasını umursamaz.'],
      [N, 'Kristal Kule önünde. Otuz iki kat cam, sabah güneşinde göz kırpıyor. Yirmi üçüncü kat senin katın. Hâlâ.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['eda', 'sarp'], lines: [
      [N, 'Turnike yeşil yanıyor. Bip. Mavi kordonlu yaka kartın her sabahki gibi göğsünde sallanıyor. Bir an rahatlıyorsun. Kart çalışıyorsa sen de çalışıyorsun, değil mi?'],
      [N, 'Asansörde on iki kişi, kimse konuşmuyor. Yirmi üçte iniyorsun. Halı, aynı gri halı. Klima, aynı uğultu.'],
      [N, 'Masanın üstünde her şey yerli yerinde. Monitörün dibinde kaktüsün duruyor. Adı Bütçe. Altı yıldır hiç büyümedi, hiç de ölmedi. Tam bir kurumsal çalışan.'],
      [N, 'Ama yan masa garip. Sarp bu saatte asla burada olmaz. Bugün burada, ceketi sandalyesinde, kravatı bile takılı. Pazartesi kravat. Kim takar?'],
      ['sarp', 'Günaydın {ad}! Hafta sonu nasıldı? Bu arada... Pazartesi raporunu bugün beraber mi çalıştırsak? Bi göreyim nasıl yapıyorsun.'],
      [N, 'Sarp yirmi altı yaşında. LinkedIn’de haftada üç kere “bugün öğrendiğim beş şey” paylaşır. Senin makronu iki yıldır merak eder. İki yıldır hiç sormadı. Bugün soruyor.'],
      [N, 'Eda karşı sıradan bakıyor. Eda senin iş yerindeki en yakın arkadaşın; finansta, ama kahve makinesi onun gerçek departmanı. Kaşlarıyla bir şey söylüyor. Ne olduğunu anlamıyorsun.'],
      [N, 'Saat dokuz on sekiz. On iki dakika var. Hakan Bey’in camlı odasının kapısı kapalı, perdesi yarım. Perde hiç yarım olmaz.'],
      [N, 'Önünde on iki dakika ve üç seçenek var. Hangisiyle geçireceksin?']],
      ipucu: 'Toplantıdan önceki on iki dakika, toplantıdan sonra sana kimin ne bildiğini söyleyecek.',
      choices: [
        { t: 'Sarp’a dön: “Raporu niye bugün merak ettin?”', to: 'a2b', set: 'sarp_sor', adim: 'm1_yan.sarp' },
        { t: 'Sessizce çekmeceni boşalt. İçinden bir ses diyor ki...', to: 'a2b', set: 'masa_topla' },
        { t: 'Normal davran. Pazartesi makrosunu çalıştır.', to: 'a2b', set: 'rapor_calistir' }] },

    a2b: { set: 'ofis', on: ['sarp', 'eda'], lines: [
      ['sarp', 'Ne bileyim, öğreneyim dedim. Hani... ekip için. Bi şey olursa diye.', 'sarp_sor'],
      [N, 'Sarp kravatıyla oynuyor. “Bi şey olursa” derken gözü Hakan Bey’in kapısına kayıyor. Sonra hızla ekranına dönüyor. Biliyor. Bu çocuk bir şey biliyor.', 'sarp_sor'],
      ['sarp', 'Yani sen yoksun diye demiyorum. Tatil falan. Hastalık. Allah korusun.', 'sarp_sor'],
      [N, 'Allah korusun. Sarp bunu söylerken bir an gerçekten utanıyor. Kulakları kızarıyor. İnsan kulak kızarmasını LinkedIn’e koyamaz.', 'sarp_sor'],
      [N, 'Çekmeceyi açıyorsun. İçinde iki şarj aleti, yarım paket bisküvi, eski bir doğum günü kartı ve dört yıllık bir ajanda var.', 'masa_topla'],
      [N, 'Hepsini sırt çantana koyuyorsun. Kimse görmüyor. Sadece Eda görüyor ve kahvesini masaya koyup bir daha kaldırmıyor.', 'masa_topla'],
      [N, 'Elin bir an kaktüse gidiyor. Sonra bırakıyorsun. Bütçe’yi şimdi alırsan kabul etmiş olursun. Henüz etmedin.', 'masa_topla'],
      [N, 'Makroyu çalıştırıyorsun. Pazartesi.xlsm. Ekran üç saniye donuyor, sonra rakamlar şelale gibi akıyor. Altı yıldır her pazartesi bu şelaleyi sen akıtırsın.', 'rapor_calistir'],
      [N, 'Şifre kutusu çıkıyor, ezbere yazıyorsun. Pamuk2019. Çocukken kedinin adı Pamuk’tu. Netra’nın bütün satış raporu bir kedinin anısıyla açılıyor ve kimsenin haberi yok.', 'rapor_calistir'],
      [N, 'Sarp ekranına bakmıyormuş gibi bakıyor. Parmaklarını sayıyor. Şifreyi mi sayıyor? Yok artık.', 'rapor_calistir'],
      [N, 'Saat dokuz yirmi dokuz. Burcu Hanım koridorun ucunda beliriyor, kucağında beyaz bir zarf. Gülümsüyor. İK gülümsemesi. Diş var, göz yok.'],
      ['burcu', '{ad}, hazırsan? Boğaziçi’ndeyiz.'],
      [N, 'Boğaziçi odasında Boğaz görünmez. Karşı plazanın otoparkı görünür. Bunu herkes bilir, kimse söylemez. Altı yıldır bu ofisin en dürüst şakası budur.']],
      next: 'a3' },

    a3: { set: 'ofis', on: ['hakan', 'burcu'], delil: 'fesih', lines: [
      [N, 'Masada üç bardak su. Sana ayrılan bardağın yanında bir kutu peçete. Peçete. Abi, peçete koymuşlar.'],
      [N, 'Hakan Bey ayağa kalkıyor, elini sıkıyor. İki eliyle. Hakan Bey satış direktörü, elli yaşında, saçları gümüş, sesi radyo spikeri gibi. İki elle tokalaşıyorsa birini kovuyordur.'],
      ['hakan', 'Otur {ad}, otur. Su iç. Nasılsın, hafta sonu nasıldı? Deniz nasıl? Düğün hazırlıkları?'],
      [N, 'Düğünü biliyor. Geçen ay sana tebrik maili atmıştı, bütün departmanı bilgiye koyarak. Şimdi o mailin altına bir de bu toplantıyı koyuyor.'],
      ['hakan', 'Biliyorsun, biz burada bir aileyiz. Aile bazen zor kararlar verir. Ana şirket yeni bir yapı istedi. Yeniden yapılanma.'],
      [N, '“Yeniden yapılanma” lafı odaya giriyor ve bir sandalye çekip oturuyor. Kimse ona su vermiyor ama o en rahat olanı.'],
      ['burcu', 'Pozisyonunuz yeni yapıda kaldırılıyor. Bugün itibarıyla iş sözleşmenizi feshediyoruz. Yazılı bildirimi size şimdi veriyorum.'],
      [N, 'Burcu Hanım zarfı masanın üstünden itiyor. Kâğıt kayarken hafif bir ses çıkarıyor, “şşş” gibi. Sanki kâğıt da “sakin ol” diyor.'],
      [N, 'İlk paragrafı okuyorsun. “Yeniden yapılanma nedeniyle pozisyonunuz kaldırılmıştır.” Altında iki imza. Tarih bugün. Saat yazmıyor ama saat dokuz otuz iki.'],
      [N, 'Altı yıl dört ay. Üç Hakan, iki ofis taşınması, bir pandemi, bir sistem değişikliği. Hepsini atlattın. Bir zarfı atlatamıyorsun.'],
      [N, 'Kafanda bir şey çınlıyor. Eylülde Hakan Bey’e bir mail atmıştın. Çeyrek sonu sözleşmeleri, iptaller. Cevap bir gülen yüzdü. Sonra hiç konuşulmadı.'],
      [N, 'Hakan Bey sana bakıyor. Bekliyor. Peçeteye uzanmanı mı bekliyor, yoksa bir soruyu mu?']],
      sure: 10,
      ipucu: 'Bu odada söylediğin cümle, bir gün bir dosyaya yazılacak. Hangi dosyaya, o senin elinde.',
      choices: [
        { t: '“Neden ben? Altı yıldır bu raporları ben çıkarıyorum.”', to: 'a3b', set: 'neden_ben' },
        { t: 'Bir şey deme. Kâğıdı baştan sona oku.', to: 'a3b', set: 'sakin', varsayilan: true },
        { t: '“Eylülde attığım iptal maili ile bir ilgisi var mı bunun?”', to: 'a3b', set: 'mail_ima' }] },

    a3b: { set: 'ofis', on: ['hakan', 'burcu'], lines: [
      ['hakan', 'Kişisel değil {ad}. İnan bana. Liste ana şirketten geldi. Ben senin için savaştım, bilmen lazım.', 'neden_ben'],
      [N, 'Hakan Bey göğsüne vuruyor. Savaşmış. Takım elbisesinde tek bir kırışık yok. Bu savaşta kimse yaralanmamış belli ki.', 'neden_ben'],
      ['burcu', 'Performansınızla ilgili bir sorun yok. Bunu yazılı olarak da belirtebiliriz.', 'neden_ben'],
      [N, 'Burcu Hanım bunu söylerken Hakan Bey ona bir bakış atıyor. Kısa. Çok kısa. Burcu Hanım cümlenin sonunu yutuyor.', 'neden_ben'],
      [N, 'Hiçbir şey demiyorsun. Kâğıdı okuyorsun. Satır satır. Hakan Bey sandalyesinde kıpırdanıyor. Sessizlik ona pahalı geliyor.', 'sakin'],
      [N, 'İkinci sayfada bir rakam: kıdem, ihbar, kullanılmamış izin. Altında el yazısıyla eklenmiş bir satır daha: “İyi niyet ödemesi: iki brüt maaş. Karşılıklı anlaşma imzalanması halinde.”', 'sakin'],
      ['hakan', 'Bak, sakin olman çok güzel. Olgunluk bu. Ben de zaten sana bunu yakıştırırdım.', 'sakin'],
      [N, 'Hakan Bey bir saniye donuyor. Bir saniye. Gözünü kırpmıyor. Sonra gülümsüyor, ama gülümseme yüzüne geç geliyor, metrobüs gibi.', 'mail_ima'],
      ['hakan', 'Hangi mail? Ha, o. Yok canım. Ne alaka. Onu çoktan konuştuk zaten, değil mi?', 'mail_ima'],
      [N, 'Konuşmadınız. Hiç konuşmadınız. “Yüz yüze konuşalım” dedi, sonra iki ay yüzünü göstermedi.', 'mail_ima'],
      [N, 'Burcu Hanım not defterine bir şey yazıyor. Sonra kalemini bırakıp Hakan Bey’e bakıyor. Hakan Bey ona bakmıyor. Bu odada herkes birine bakmıyor.', 'mail_ima'],
      ['burcu', 'Şimdi haklarınızı anlatayım. Kıdem tazminatı, ihbar süresi sekiz hafta, ücreti peşin ödenecek. Kullanılmamış on dört gün izin.'],
      ['burcu', 'Bir de şirket, karşılıklı anlaşma imzalarsanız iki brüt maaş ek ödeme yapmaya hazır. Teklif on dört gün geçerli.'],
      ['hakan', 'Bu bir jest {ad}. Aile jesti. Başka yerde böyle bir şey yok.'],
      [N, 'İkinci kâğıt. Başlığı kalın: “Karşılıklı Anlaşma ve İbra Sözleşmesi.” İbra. Yani “benden bir daha hiçbir şey isteme” sözleşmesi. Güzel kelime ama, bunu kabul edelim.'],
      [N, 'Kafanda hesap makinesi çalışıyor. Kart borcu. Kira, otuz sekiz bin, ayın beşinde. Deniz’in sabah çektiği kapora. İki brüt maaş bir yama gibi duruyor. Ama yama neyi kapatacak?'],
      [N, 'Bir de şu var: imzalarsan bitti. Bir daha hiçbir şey soramazsın. Ne eylülü, ne iptalleri, ne de neden senin adının bu sabah bu masada olduğunu.'],
      [N, 'Burcu Hanım bir kalem uzatıyor. Mavi, Netra logolu. Şirketin sana verdiği son promosyon ürünü.']],
      ipucu: 'Bugün imzaladığın her şey, ileride senin adına konuşacak. İmzalamadığın şeyler de.',
      choices: [
        { t: '“Bugün hiçbir şey imzalamıyorum.”', to: 'a4', set: 'imza_yok' },
        { t: 'Sadece “tebliğ aldım” kısmını imzala. Anlaşmayı çantana koy.', to: 'a4', set: 'teslim_imza' },
        { t: '“İki değil, dört maaş. O zaman konuşuruz.”', to: 'a4', set: 'pazarlik' }] },

    a4: { set: 'ofis', on: ['burcu', 'hakan'], lines: [
      [N, 'Kalemi almıyorsun. Burcu Hanım kalemi masaya koyuyor, ucu sana dönük. Kalem orada öylece duruyor, bekliyor, bir köpek gibi.', 'imza_yok'],
      ['burcu', 'Anlıyorum. Hakkınız. Yalnız tebliğ aldığınızı bir tutanakla belirteceğiz. İki şahit imzalayacak.', 'imza_yok'],
      [N, 'Şahit. Kapıyı açıp iki kişi çağırıyor. Muhasebeden iki çocuk, ikisi de sana bakmamaya yeminli. Biri geçen yıl doğum gününde pasta getirmişti.', 'imza_yok'],
      [N, 'Kalemi alıp tek bir yere imza atıyorsun: “Tebliğ aldım.” Altı yıl, tek bir imza. Anlaşmayı katlayıp çantaya koyuyorsun.', 'teslim_imza'],
      ['burcu', 'Çok doğru. Okuyun, düşünün. On dört gün. Sorunuz olursa bana yazın.', 'teslim_imza'],
      [N, 'Burcu Hanım bunu söylerken gerçekten rahatlıyor. Sanki “en azından ağlamadı” diye bir kutucuğu işaretliyor.', 'teslim_imza'],
      [N, 'Hakan Bey gülüyor. Bu sefer gerçekten gülüyor. Pazarlık onun dili. Altı yıldır satış toplantılarında bu kahkahayı duydun.', 'pazarlik'],
      ['hakan', 'Bak sen! Benden öğrendin bunu. Dört olmaz. Ama Burcu Hanım’la konuşuruz. Belki üç. Belki. Sözüm değil.', 'pazarlik'],
      ['burcu', 'Teklifi yazılı olarak revize ederim. Bu arada tebliğ aldığınızı imzalamanız gerekiyor.', 'pazarlik'],
      [N, '“Tebliğ aldım” kısmını imzalıyorsun. Anlaşmayı imzalamıyorsun. Hakan Bey göz kırpıyor. Göz kırpmak. Seni kovan adam sana göz kırpıyor.', 'pazarlik'],
      [N, 'Hakan Bey saatine bakıyor. Akıllı saat, nabzını ölçüyor. Seninki şu an ölçülse sistem çöker.'],
      ['hakan', 'Ben bir müşteri görüşmesine giriyorum. Burcu Hanım devir teslimi anlatacak. {ad}... Her şey için teşekkürler. Gerçekten.'],
      [N, 'Kapıda duruyor, dönüyor. Bir şey söyleyecek gibi. Sonra kapıyı açık bırakıp gidiyor. Gerçekten. Bu kelimeyi en çok yalan söyleyenler kullanır.'],
      ['burcu', 'Bilgisayarınızı ve yaka kartınızı akşam altıda teslim alacağız. IT’den Tuna Bey gelecek. Sistemlerdeki şifrelerinizi bir listeye yazarsanız çok iyi olur.'],
      ['burcu', 'Özellikle haftalık rapor. Sarp Bey devralacak.'],
      [N, 'Sarp Bey. Sabahki Sarp. Kravatlı Sarp. “Allah korusun” Sarp. Demek ki Sarp biliyormuş. Herkes biliyormuş.'],
      [N, 'Burcu Hanım bir A4 kâğıt uzatıyor. Başlık: “Sistem ve Şifre Devir Listesi.” Satırlar boş. İlk satırda zaten bir şey yazılı: “Pazartesi.xlsm: ?”']],
      ipucu: 'Altı yıldır kimsenin bilmediği bir şey var. Kimse bilmezse kime lazım olursun?',
      choices: [
        { t: 'Hepsini yaz. Makro şifresi dahil. Pamuk2019.', to: 'a5', set: 'makro_ver' },
        { t: 'Hepsini yaz. Makro şifresinin yanına “hatırlamıyorum” yaz.', to: 'a5', set: 'makro_sifre' }] },

    a5: { set: 'ofis', on: ['sarp?makro_ver'], lines: [
      [N, 'Pamuk2019 yazıyorsun. Kalem bir an takılıyor, sonra bitiriyor. Pamuk on dört yıl yaşadı. Şimdi Sarp’ın maaşının bir kısmı onun adıyla açılacak.', 'makro_ver'],
      [N, 'Kâğıdı Burcu Hanım’a veriyorsun. Sarp yan masadan uzanıp kâğıda bakıyor, bir şey not ediyor. Sonra sana dönüyor, kulakları yine kırmızı.', 'makro_ver'],
      ['sarp', 'Sağ ol {ad}. Yani... Takılırsam arayabilir miyim?', 'makro_ver'],
      [N, 'Ne diyeceğini bilmiyorsun. Sarp da bilmiyor. İkiniz de bilmediğinizi biliyorsunuz. Kurumsal hayat bu.', 'makro_ver'],
      [N, '“Hatırlamıyorum” yazıyorsun. Yalan değil tam olarak. Şu an hiçbir şeyi hatırlamak istemiyorsun.', 'makro_sifre'],
      [N, 'Burcu Hanım kâğıda bakıyor, kaşlarını kaldırıyor, sonra indiriyor. “IT çözer” diyor. IT o makroyu altı yıldır açamadı. Bilirsin.', 'makro_sifre'],
      [N, 'Pazartesi.xlsm’in içinde on bir sayfa, yüz yirmi satır kod, bir de en altta senin yazdığın tek bir yorum satırı var: “Bunu okuyan kişi bana bir çay borçlu.”', 'makro_sifre'],
      [N, 'Burcu Hanım gidiyor. Masanda yalnızsın. Saat on bire geliyor. Altıya kadar bilgisayar senin. Yedi saat. Yedi saatte ne yapılır?'],
      [N, 'Ekranı açıyorsun. Mail kutusu. Eylül. Arama kutusuna yazıyorsun: “iptal.” İlk sonuç senin mailin. 12 Eylül, 17.48.'],
      [N, '“Hakan Bey merhaba, çeyrek sonunda girilen sözleşmelerin çoğu iki hafta sonra iptal oluyor. Q3’te 41’in 38’i. Bunlar prime dahil mi? Raporda ayrı mı gösterelim?”'],
      [N, 'Cevap, 12 Eylül, 22.14: “Yüz yüze konuşalım :)” Gece on biri on dört geçe. Bir gülen yüz. O kadar.'],
      [N, 'Ek dosya hâlâ duruyor: Q3_iptal.xlsx. Kırk bir satır. Otuz sekizinin yanında senin kırmızın. “Müşteri vazgeçti.” Otuz sekiz esnaf, aynı hafta, aynı cümleyle vazgeçmiş.'],
      [N, 'Şirketin bilgisayarı. Şirketin maili. Şirketin dosyası. Ama senin soruların. Ve bu sabah senin işin gitti.'],
      [N, 'Ekranın köşesinde Outlook bildirimi: “Bilgi Güvenliği: Kişisel e-posta adreslerine dosya iletimi kayıt altındadır.” Altı yıldır görmezden geldiğin o uyarı, bugün sana bakıyor.']],
      ipucu: 'Bir dosyayı almanın birden fazla yolu var. Bazıları iz bırakır. İz bırakmayan yol da her şeyi taşımaz belki.',
      choices: [
        { t: 'Maili ve dosyayı kişisel adresine ilet.', to: 'a6', set: 'dosya_mail', delil: ['soru_maili', 'iptal'], adim: 'm1_iz.mail' },
        { t: 'Telefonla ekranın fotoğrafını çek. Mail de, liste de.', to: 'a6', set: 'dosya_foto', delil: ['soru_maili', 'iptal'], adim: 'm1_iz.mail' },
        { t: 'Hiçbir şey alma. Kapat. Senin değil bu.', to: 'a6', set: 'dosya_yok' }] },

    a6: { set: 'ofis', on: ['eda'], lines: [
      [N, 'İlet. Adres: senin Gmail’in. Gönder. Mail uçuyor, “gönderildi” yazıyor. Bir saniye sonra ekranın köşesinde gri bir yazı: “Bu ileti politika gereği kaydedildi.”', 'dosya_mail'],
      [N, 'Kaydedildi. Kim kaydetti? Bir sunucu. Sunucu kime söyler? Sunucu herkese söyler. Kalbin bir anda metrobüs kapısı gibi çarpıyor.', 'dosya_mail'],
      [N, 'Telefonu çıkarıp ekrana tutuyorsun. Klik. Mail. Klik. Liste, birinci sayfa. Klik. İkinci sayfa. Ellerin titriyor, fotoğraflar biraz eğri ama okunuyor.', 'dosya_foto'],
      [N, 'Arkandan biri geçiyor, temizlik görevlisi Hatice Abla. Sana gülümsüyor. Sen de gülümsüyorsun. Bir suçlu gibi değil, bir turist gibi. Ekranı fotoğraflayan turist.', 'dosya_foto'],
      [N, 'Pencereyi kapatıyorsun. Mail duruyor, dosya duruyor, ama artık senin değil. Elini klavyeden çekiyorsun. Temiz çıkmak istiyorsun. En azından bu kısmı.', 'dosya_yok'],
      [N, 'Yine de bir şey aklında kalıyor. Kırk bir. Otuz sekiz. On iki Eylül. Gülen yüz. Akıl fotoğraf çekmez ama not alır.', 'dosya_yok'],
      [N, 'Öğle oluyor. Ofis yemeğe iniyor. Kimse seni çağırmıyor. Kötü niyet değil. Kimse ne diyeceğini bilmiyor. Bir kovulmuş insanla yemekte ne konuşulur? Köfte?'],
      [N, 'Masada oturuyorsun ve ekrana bakıyorsun. Teams’te yeşil noktan hâlâ yanıyor. “Müsait.” Sistem henüz haber almamış. Sistem yediye kadar seni çalışan sanacak.'],
      [N, 'Bir ara biri gelip masanın kenarına yaslanıyor, “Hocam şu raporu bi atar mısın” diyor, sonra yüzüne bakıp cümlenin ortasında geri dönüyor. Haber koridorda senden hızlı yürüyor.'],
      [N, 'Telefonda banka uygulaması açık. Kart limiti yüz bin. Kullanılabilir: on iki bin altı yüz. Altmış bini sabah avize yedi. Gerisini sen yemişsin, altı ay boyunca, taksit taksit.'],
      [N, 'Mutfakta kahve makinesinin önündesin. Makine öğütüyor, ses bütün koridoru dolduruyor. Arkandan bir el sırtına konuyor.'],
      ['eda', 'Duydum. Herkes duydu. Burcu’nun asistanı söyledi, o da Sarp’tan duymuş. Sarp geçen hafta biliyormuş, düşünebiliyor musun?'],
      [N, 'Eda sarılıyor. Parfümü ağır, vanilya gibi. Kulağına fısıldıyor, çünkü Eda her şeyi fısıldar, “günaydın”ı bile.'],
      ['eda', 'Ayrıca şunu bil. Dün akşam Hakan’ın odasında Burcu’yla iki saat oturdular. Kapı kapalı. Liste ana şirketten gelseydi iki saat ne konuşacaklar?'],
      ['eda', 'Bir de... Senin adın listede en sondaymış. Sonradan eklenmiş gibi. Asistan öyle dedi. Bilmiyorum, belki yanlış görmüştür.'],
      [N, 'Sonradan eklenmiş. Kahve makinesi duruyor. Mutfak bir anda çok sessiz. Eda sana bakıyor, gözleri iri. Eda’nın gözleri bir şey bildiği zaman hep iri olur.'],
      [N, 'Eylül maili aklında. Eda’ya anlatsan, Eda bilir. Eda bilirse bütün kat bilir mi? Ya da Eda tam ihtiyacın olan göz kulak olur mu?']],
      ipucu: 'Eda bir sırrı tutar mı? Tutar. Bir süre. Ne kadar süre, sana olan güvenine bağlı.',
      choices: [
        { t: 'Anlat: “Eylülde Hakan’a iptallerle ilgili bir mail attım.”', to: 'a7', set: 'eda_bilir', guven: { eda: +1 }, adim: 'm1_iz.eda' },
        { t: '“Bilmiyorum Eda. Yeniden yapılanma işte.”', to: 'a7', set: 'eda_bilmez' },
        { t: '“Bir şey anlatmayacağım. Ama gözün kulağın ol, olur mu?”', to: 'a7', set: 'eda_goz', adim: 'm1_iz.eda' }] },

    a7: { set: 'ofis', on: ['eda', 'burcu?!eda_bilmez'], lines: [
      [N, 'Anlatıyorsun. Kısaca. Kırk bir, otuz sekiz, gülen yüz. Eda’nın ağzı yavaş yavaş açılıyor, bir kapı gibi.', 'eda_bilir'],
      ['eda', 'Sen deli misin? Hakan’ın Q3 primi... Ben bordroda gördüm. Kimseye deme. Ben de demiyorum. Ama gördüm.', 'eda_bilir'],
      [N, 'Eda finansta. Bordro Eda’nın masasından geçer. Eda bir şey gördüyse, o şey gerçekten vardır. Bu ofiste Eda’nın gözü güvenlik kamerasından iyidir.', 'eda_bilir'],
      ['eda', 'Peki. Yeniden yapılanma. Tamam. Ama bak, bir şey olursa bana yaz. Gece de olsa.', 'eda_bilmez'],
      [N, 'Eda sana inanmıyor. Belli. Ama zorlamıyor. Kahvesini alıp gidiyor, kapıda dönüp bir kere daha bakıyor. Bakışında küçük bir kırgınlık var.', 'eda_bilmez'],
      [N, 'Eda bir an susuyor. Sonra başını sallıyor, ciddi ciddi, bir görev almış gibi.', 'eda_goz'],
      ['eda', 'Anladım. Sormuyorum. Ama gözüm kulağım. Bana kahve borcun var bu arada. Bundan sonra kafeden alırsın.', 'eda_goz'],
      [N, 'Öğleden sonra yavaş geçiyor. Bilgisayarda dosyaları tek tek kapatıyorsun. Kimse yanına gelmiyor. Sadece biri masana bir çikolata bırakıp kaçıyor. Kim olduğunu görmüyorsun.']],
      next: 'g1ara' },

    // Mini oyun (ara): IT gelmeden masanı topla. Sonuç g1ara2'ye gider; tamam ise görev adımı.
    g1ara: { set: 'ofis', lines: [
      [N, 'Saat beşe on var. IT altıda gelecek. Bir saatte altı yıl toplanır mı? Toplanır. Altı yıl dediğin bir masa, iki çekmece.'],
      [N, 'Etrafına bakıyorsun. Bu masada senin olan ne var? Daha önemlisi, işine yarayacak ne var?']],
      ipucu: 'Her şey toplanmaya değmez. Kaktüse sonra da bakılır.',
      oyun: { tur: 'ara', soru: 'Tuna Bey gelmeden masanı topla. İşine yarayanı bul.', gerek: 3, hak: 5,
        noktalar: [
          { x: 22, y: 34, ad: 'Masa takvimi', t: 'Netra’nın masa takvimi. 12 Eylül’ün etrafında senin kırmızı kalemin: “Hakan’a sor: iptaller?” Sayfayı koparıp cebine koyuyorsun.' },
          { x: 70, y: 28, ad: 'Yazıcı', t: 'Tepside unutulmuş bir çıktı: Boğaziçi odası rezervasyonu. Oluşturan: Hakan Akın. Pazar, 21.05. Yani dün akşam. Ana şirket pazar akşamı oda tutmaz.' },
          { x: 48, y: 58, ad: 'Monitörün altı', t: 'Eski bir post-it, senin el yazın: “Pamuk2019. Kimseye verme.” Buruşturup cebine atıyorsun. Geç kalmış bir tavsiye.' },
          { x: 84, y: 62, ad: 'Burcu’nun masası', t: 'Masada bir deste beyaz zarf. Seninkinin üstündeki isim başka kalemle yazılmış, mürekkep daha koyu. Sonradan eklenmiş gibi.' },
          { x: 14, y: 66, ad: 'Bütçe', bos: true, t: 'Bütçe. Onu en son alacaksın. Bir kaktüse veda acele edilmez.' },
          { x: 36, y: 22, ad: 'Klima', bos: true, t: 'Klima uğulduyor. Altı yıldır aynı nota. Do mu, re mi? Hiçbir zaman öğrenemeyeceksin artık.' },
          { x: 60, y: 74, ad: 'Kahve makinesi', bos: true, t: 'Ekranında “Su haznesini doldurun” yazıyor. Altı yıldır yazıyor. Kimse doldurmaz. Sen de doldurmuyorsun.' }],
        sonucMetni: { tamam: 'Takvim yaprağı, rezervasyon çıktısı, zarfların hikâyesi. Cebin bir sabah öncesinden daha ağır.', eksik: 'Bakış hakkın bitti. Kafan dağınık, masan da öyle.' } },
      choices: [
        { t: 'Masanı topladın: takvim yaprağı ve rezervasyon çıktısı cebinde.', to: 'g1ara2', sonuc: 'tamam', adim: 'm1_iz.masa' },
        { t: 'Masanı yarım yamalak topladın.', to: 'g1ara2' }] },

    g1ara2: { set: 'ofis', lines: [
      [N, 'Saat altıda IT’den Tuna Bey geliyor. Kibar, yirmi beş yaşında, elinde bir koli. Laptopu alıyor, şarj aletini alıyor, kulaklığı alıyor.'],
      [N, 'Sonra yaka kartını istiyor. Kordonu boynundan çıkarıyorsun. Mavi kordon, altı yıllık, ucu yıpranmış. Tuna Bey kartı bir zarfa koyuyor, zarfı kapatıyor.'],
      [N, 'Bütçe’yi alıyorsun. Kaktüs. Bir de çekmecede kalanları. Hepsi bir kartondan çıkma kutuya sığıyor. Altı yıl, bir koli. Sığdı yani.'],
      [N, 'Tuna Bey sana geçici bir çıkış kartı veriyor. Beyaz, üstünde “ZİYARETÇİ” yazıyor. Kendi şirketinden ziyaretçi olarak çıkıyorsun. Mizahın bu kadar inceliği, abi.'],
      [N, 'Asansörde yalnızsın. Kutu kucağında. Aynada biri var. Takım elbiseli, elinde kaktüs, gözleri biraz kırmızı. Kim bu? Tanıyorsun ama tanışmak istemiyorsun.']],
      next: 'a7b' },

    a7b: { tel: { ad: 'Satış Ops 💪', tur: 'grup' }, set: 'ofis', lines: [
      [N, 'Asansör yirmi üçten yere iniyor. Tam on üçüncü katta telefonun titriyor. WhatsApp grubu. “Satış Ops 💪.” Kırk iki kişi. Hâlâ içindesin.'],
      [N, 'Grubu altı yıl önce sen kurdun. Adını da sen koydun. Kas emojisi senin fikrin. O zaman komik gelmişti.'],
      [N, 'Burcu Hanım’dan bir mesaj, resmî, noktalı virgüllü: “Değerli ekip; aramızdan ayrılan arkadaşımız {ad}’ya Netra’ya katkıları için teşekkür ediyor, yeni yolunda başarılar diliyoruz.”'],
      [N, 'Altında sıra sıra el kalbi. Sekiz tane. Dokuz. Sonra biri “🙏” atıyor. Sonra biri yanlışlıkla bir kedi videosu atıp siliyor. “Bu mesaj silindi.” Taziye evinde yanlış şarkı çalmak gibi.'],
      [N, 'Sonra Sarp yazıyor. Uzun bir mesaj. “Senden çok şey öğrendim, her zaman bir abi, bir abla, bir mentor oldun.” Abi ya da abla. Sarp kararsız kalmış, ikisini de yazmış.'],
      [N, 'Hakan Bey yazmıyor. Ama mesajları görüyor. Görüldü listesinde adı ilk sırada. Saat on sekiz on dört.'],
      [N, 'Sonra Eda yazıyor. Tek kelime. “Kafeye.” Kimse anlamıyor. Sen anlıyorsun. Eda sabah söylediğini unutmamış: kahve borcun var.', 'eda_goz'],
      [N, 'Sonra Eda yazıyor, grup değil, özel: “Çıkınca bana yaz. Sonra her şeyi konuşacağız. Herkesi. Her şeyi.” Eda’nın “her şeyi”si bir sezonluk dizidir.', 'eda_bilir'],
      [N, 'Sonra Eda yazıyor, gruba: “Seni özleyeceğiz.” Kısa. Soğuk değil ama sıcak da değil. Sabah sana açılmadın diye bir parmak geri çekilmiş.', 'eda_bilmez'],
      [N, 'Asansör yere iniyor. Grupta bir bildirim daha: “Burcu Tezel, {ad} adlı kişiyi gruptan çıkardı.” Kapı açılıyor. Ding. Asansör de kendi usulünce veda ediyor.'],
      [N, 'Kurduğun gruptan atıldın. Kurduğun raporu başkası çalıştıracak. Lobide bir kahve kokusu var, dışarıda bir yağmur. Bu gece çok şey yeni başlıyor ve hiçbirini sen başlatmadın.']],
      next: 'g1lobi' },

    // Lobide Sarp: uzun, karşılıklı konuşma (araya girme tepkileri + karar).
    g1lobi: { set: 'ofis', on: ['sarp'], lines: [
      [N, 'Turnikeye üç adım kala biri adını bağırıyor. Sarp. Merdivenden inmiş, kravatı omzuna kaymış, elinde bir kupa.'],
      ['sarp', '{ad}! Dur, dur. Bunu unuttun. Masada kalmıştı.'],
      [N, 'Kupa. Üstünde yamuk harflerle “Dünyanın En İyi Excel’cisi” yazıyor. Üç yıl önce yılbaşı çekilişinden çıkmıştı. Çeken Sarp’tı.'],
      ['sarp', 'Atarlar diye korktum. Temizlik akşam her şeyi topluyor. Kupaları da.'],
      [N, 'Kupayı alıyorsun. İçinde sabahki çay poşetinin ipi hâlâ sarkıyor. Sabah ne kadar uzakmış.'],
      ['sarp', 'Ben... şey. Ben bilmiyordum. Yani bugün olacağını. Bilseydim söylerdim.'],
      [N, 'Sarp’ın kulakları kızarıyor. Önce sol, sonra sağ. Sarp’ın kulakları yalan makinesidir, abi. Pilsiz çalışır.'],
      ['sarp', 'Hakan Bey de çok üzüldü bu arada. Bütün gün odasından çıkmadı.'],
      [N, 'Odasından çıkmadı. Ama gruptaki veda mesajlarını ilk o gördü. On sekiz on dört.'],
      ['sarp', 'Raporlar falan... Takılırsam sana yazabilir miyim? Yani, sorun olmazsa.']],
      tepki: [
        { satir: 3, secenekler: [{ t: 'Sağ ol Sarp.', y: 1, ifade: 'gulumse', cevap: 'Ne demek. Yani... rica ederim.' }, { t: '(kupaya bak)', y: 0 }, { t: 'Kupayı da mı aldınız?', y: -1, ifade: 'saskin', cevap: 'Yok! Yok, ben aldım. Sana.' }] },
        { satir: 7, secenekler: [{ t: 'Hiç mi çıkmadı?', y: 0, cevap: 'Yani... ben görmedim.' }, { t: '(gül)', y: -1, ifade: 'utangac' }, { t: 'Hakan’ı anlatma.', y: -1, ifade: 'uzgun', cevap: 'Tamam. Tamam, haklısın.' }] }],
      ipucu: 'Sarp’a ne dersen de yarın aynı masada oturacak. Senin masanda.',
      choices: [
        { t: '“Biliyordun Sarp. Kulakların söylüyor.”', to: 'g1lobi2', set: 'g1_sarp_biliyordun', adim: 'm1_yan.sarp' },
        { t: '“Yaz. Ama Pazartesi.xlsm’e iyi bak, adamı ısırır.”', to: 'g1lobi2', set: 'g1_sarp_yardim' },
        { t: 'Kupayı kutuya koy. Bir şey deme.', to: 'g1lobi2', set: 'g1_sarp_sus' }] },

    g1lobi2: { set: 'ofis', on: ['sarp'], lines: [
      ['sarp', 'Ne? Hayır. Yani... geçen hafta bir şey duydum. Ama emin değildim. İnsan emin olmadığı şeyi söylerse...', 'g1_sarp_biliyordun'],
      [N, 'Cümlenin sonu gelmiyor. Sarp cümleyi lobinin mermerine bırakıyor, sonra üstüne basmamaya çalışıyor.', 'g1_sarp_biliyordun'],
      ['sarp', 'Özür dilerim. Bunu LinkedIn’e yazmam, merak etme.', 'g1_sarp_biliyordun'],
      [N, 'Gülmek istemiyorsun ama dudağının kenarı kendi kafasına göre kıvrılıyor. Sarp bunu görüyor ve daha çok kızarıyor.', 'g1_sarp_biliyordun'],
      ['sarp', 'Isırır mı? Makro mu ısırır?', 'g1_sarp_yardim'],
      [N, 'On bir sayfa, yüz yirmi satır kod, bir de bir kedinin adı. Evet, ısırır. Sarp bunu yüzünden okuyor.', 'g1_sarp_yardim'],
      ['sarp', 'Tamam. Çok sağ ol. Cidden. Sen olmasan o dosyayı açamazdım bile.', 'g1_sarp_yardim'],
      [N, 'Açamazdı. Bunu ikiniz de biliyorsunuz. Bu sabah Burcu Hanım da biliyordu.', 'g1_sarp_yardim'],
      [N, 'Bir şey demiyorsun. Kupayı kutunun köşesine, Bütçe’nin yanına sıkıştırıyorsun. Sarp ellerini nereye koyacağını bilemiyor.', 'g1_sarp_sus'],
      ['sarp', 'Tamam. Ben... yukarı çıkayım. Hakan Bey akşam toplantı yapacakmış.', 'g1_sarp_sus'],
      [N, 'Akşam toplantısı. Pazartesi akşamı. Senin olmadığın ilk toplantı. Gündemin ilk maddesi belli.', 'g1_sarp_sus'],
      [N, 'Sarp asansöre dönüyor. Kapı kapanırken bir kere daha el sallıyor. Yarım bir el. Kravatı hâlâ omzunda.']],
      next: 'g1eda' },

    // Mini oyun (sohbet): Eda özelden yazıyor. İyi giderse Eda'nın güveni artar, yan görev adımı.
    g1eda: { set: 'ofis', lines: [
      [N, 'Telefon bir kez daha titriyor. Bu sefer grup değil. Eda, özelden.']],
      ipucu: 'Eda’yla yazışmak kolay. Eda’nın seni bırakmaması daha da kolay, yeter ki kapıyı kapatma.',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda özelden yazıyor. Cevap ver.', akis: [
        ['eda', 'burcu gruptan attı di mi seni'],
        ['eda', 'noktalı virgülle vedalaştı bir de. noktalı virgülle!!'],
        ['eda', 'sabah anlatmadın biliyorum. sorun değil. ama yaz bana', 'eda_bilmez'],
        { secenek: [
          { t: 'Atıldım. Kendi kurduğum gruptan.', y: 0, cevap: [['eda', 'kas emojisini de sen bulmuştun. kas da gitti şimdi']] },
          { t: 'Kedi videosunu kim attı, onu söyle.', y: 1, cevap: [['eda', 'muhasebeden Nuri. sildi ama herkes gördü'], ['eda', 'kedi de güzeldi bu arada. tek güzel şey o bugün']] },
          { t: 'Boş ver Eda.', y: -1, cevap: [['eda', 'boş vermiyorum. vermem de']] }] },
        ['eda', 'bak bişey diycem'],
        ['eda', 'hakan grupta mesajları okuyor ama hiç yazmıyor. ilk o görmüş, 18.14'],
        ['eda', 'sanki bekliyor. birinin bişey yazmasını'],
        { secenek: [
          { t: 'Ne bekliyor sence?', y: 1, cevap: [['eda', 'bilmiyorum. ama korkan adam öyle okur. ben bordrodan bilirim']] },
          { t: 'Hakan herkesi okur zaten.', y: 0, cevap: [['eda', 'okur. ama bugün başka okuyor']] },
          { t: 'Benimle yazışma, başın yanmasın.', y: -1, cevap: [['eda', 'kiminle yazışacağıma burcu karar veremez. annem bile veremiyo']] }] },
        ['eda', 'neyse. ıslanma. kaktüsü de ıslatma'],
        ['eda', 'yarın ne yapıyosun'],
        { secenek: [
          { t: 'Bilmiyorum. Alarmı kapatamıyorum.', y: 0, cevap: [['eda', 'kapatma. kalk. bi yere git. evde oturma sakın']] },
          { t: 'Karşıdaki kafede bir çay içerim belki.', y: 1, cevap: [['eda', 'tamam. ben de inerim bi ara. kimse görmeden'], ['eda', 'gözlük takarım. kimse tanımaz']] }] }],
        sonucMetni: { iyi: 'Eda bir kalp atıyor. Sonra bir kalp daha. Eda’nın kalpleri ciddidir.', orta: 'Eda “tamam” yazıyor. Eda’nın “tamam”ı ne evet ne hayır.', kotu: 'Eda görüldü bırakıyor. Sonra yazıyor, siliyor, yine yazıyor.' } },
      choices: [
        { t: 'Eda’yla yazıştın: “Yarın görüşürüz.”', to: 'g1r', sonuc: 'iyi', guven: { eda: +1 }, adim: 'm1_yan.eda' },
        { t: 'Eda’yla kısaca yazıştın.', to: 'g1r' }] },

    g1r: { route: [['gorev_m1_iz', 'g1bonus'], ['', 'a8']] },

    // Görev ödülü (m1_iz): kısa bonus sahne.
    g1bonus: { set: 'ofis', lines: [
      [N, 'Turnikenin yanında temizlik arabası duruyor. Hatice Abla paspası bırakıp sana doğru geliyor. Sesini alçaltıyor.'],
      [N, '“Bu sabah yedi buçukta Burcu Hanım’ın odasını sildim” diyor. “Çöpte bir kâğıt vardı. Bir isim çizilmiş, yerine seninki yazılmış. Kalem bile değişmiş.”'],
      [N, 'Sonra paspasına dönüyor. “Ben bir şey demedim” diyor, yere bakarak. “Ben yer silerim.”'],
      [N, 'Bir isim çizilmiş. Yerine seninki. Eda’nın “sonradan eklenmiş gibi”si şimdi bir kâğıt kadar somut. Ama kâğıt çöpte.']],
      next: 'a8' },

    a8: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Lobi. Turnike. Ziyaretçi kartını okutuyorsun. Kart giriyor, makine yutuyor. Yeşil ışık. Bip. Kapı açılıyor.'],
      [N, 'Ama bir saniye, sırf alışkanlıktan, eski kartını cebinde arıyorsun. Yok. Turnike arkanda kapanıyor, klak. Bu sesi altı yıl her akşam duydun. İlk defa bu kadar yüksek.'],
      [N, 'Dışarıda yağmur başlamış. Maslak yağmuru. İnce, inatçı, yandan gelen. Büyükdere’de bütün arabalar kırmızı stop lambası, uçtan uca. Kimse bir yere gidemiyor. Sen de.'],
      [N, 'Bir servis minibüsü önünde duruyor, şoför camı indirip “Ataşehir’e mi abla, abi, hocam?” diye bağırıyor. Kimseye bakmıyor, herkese soruyor. Başını sallıyorsun. Bugün hiçbir servise binmiyorsun.'],
      [N, 'Kutunun kenarı ıslanıyor. Bütçe yağmur görüyor. Altı yıldır ilk defa. Kaktüse iyi gelir herhalde. Bir kişiye iyi gelsin bu akşam.'],
      [N, 'Karşı kaldırımda eski bir plaza var. On iki katlı, cam değil beton. Altında küçük bir kafe: Sıfırıncı Kat. Camı buğulu, içi sarı ışık. Altı yıldır önünden geçtin, bir kere girmedin.'],
      [N, 'Telefon ekranında Deniz’in sabahki mesajı duruyor. Üç ünlem. Salonu tuttuk. Kaporayı senin karttan çektim.'],
      [N, 'Kaporanın kaç olduğunu biliyorsun. Altmış bin. Senin kartından. Bu sabah. Senin işin daha yerindeyken.'],
      [N, 'Annen her akşam sekizde arar. Saat altı on iki. İki saatin var. Kime ne söyleyeceğine karar vermek için iki saat.'],
      [N, 'Metroya mı yürüyorsun, kafeye mi giriyorsun, yoksa yağmurun altında telefonu kulağına mı götürüyorsun?']],
      ipucu: 'Bu akşam ilk kime gittiğin, yarın sabah kimin seni arayacağını belirler.',
      choices: [
        { t: 'Deniz’i ara. Şimdi. Telefonda söyle ya da söyleme.', to: 'a8d', set: 'ara_deniz', guven: { deniz: +1 } },
        { t: 'Karşıya geç. Sıfırıncı Kat’a gir. Bir çay iç önce.', to: 'a8k', set: 'kafe_ilk', guven: { yusuf: +1 } },
        { t: 'Metroya yürü. Eve git. Yolda düşünürsün.', to: 'a8m', set: 'direkt_ev' }] },

    a8d: { tel: { ad: 'Deniz', tur: 'dm' }, set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Deniz’i arıyorsun. Çalıyor. Çalıyor. Meşgule atıyor. Bir saniye sonra mesaj geliyor.'],
      ['deniz', 'toplantıdayım aşkım 😍 akşam konuşalım!! salonun fotolarını attım bak'],
      [N, 'Altına dört fotoğraf. Avizeli bir salon. Beyaz sandalyeler. Bir de Deniz’in salon müdürüyle selfiesi, iki başparmak havada. Arka planda bir pasta maketi var. Maket bile mutlu.'],
      ['deniz', 'haziran 14!! cumartesi!! annem ağladı'],
      [N, 'Telefonu cebine koyuyorsun. Söyleyemedin. Ama denedin. Deniz bilmiyor ki denediğini. Akşam bilecek mi?'],
      [N, 'Islak kaldırımda metroya yürüyorsun. Kutu kucağında. Bir motokurye yanından geçerken su sıçratıyor. Pantolonun sırılsıklam. Maslak sana veda ediyor, kendi usulünce.']],
      next: 'a9' },

    a8k: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Kapının çanı çınlıyor. Kafe küçük. Altı masa, bir tezgâh, duvarda bir saat, saat yedi dakika geri. Kahve ve ıslak mont kokusu.'],
      [N, 'Tezgâhın arkasında bir çocuk. Yirmi yedi, yirmi sekiz. Siyah önlük, kolunda dövme gibi duran bir un lekesi. Sana bakıyor, sonra kucağındaki kutuya, sonra kaktüse.'],
      ['yusuf', 'Hoş geldin hocam. Kutu ne? Taşınıyor musun? Yoksa...'],
      [N, 'Cümlenin gerisini söylemiyor. Gerek yok. Bu kafe karşı plazaya bakıyor. Bu kafenin camından her gün kutulu insanlar geçiyor.'],
      ['yusuf', 'Anladım. Otur hocam. Çay benden. Kaktüse de su vereyim mi?'],
      [N, 'Kaktüse bir çay kaşığı su veriyor. Ciddi ciddi. Sonra önüne ince belli bir bardak koyuyor. Bardakta çay, tabağın kenarında iki şeker, bir de küçük bir lokum.'],
      ['yusuf', 'Ben Yusuf. Burası dayımın. Ben bakıyorum. Plazadan gelenler önce kahve içer, sonra burada çay içer. Kahve mesai içindir, çay mesaiden sonra.'],
      [N, 'Yusuf ağzındaki laf sakızını bir yerden öğrenmemiş, kendi uydurmuş. Bunu anlıyorsun çünkü kendisi de söyledikten sonra biraz şaşırıyor.'],
      [N, 'Cama yaslanıyorsun. Karşıda Kristal Kule. Yirmi üçüncü katın ışıkları yanıyor. Senin masan orada. Boş. Ya da Sarp oturuyor. Buradan görünmüyor.'],
      ['yusuf', 'Hocam, yarın da gelirsen sabah yedi buçukta açıyorum. Sabah çayı da benden. İlk hafta kafa dağıtmaya gelenlere öyle yapıyorum.'],
      [N, 'İlk hafta. Yusuf bunu çok görmüş. Bu cümleyi söyleme biçiminden belli: üzülmeden, acımadan. Hava durumu gibi.'],
      [N, 'Çayı bitiriyorsun. Ücret almıyor. Bardağın altına yirmi lira sıkıştırıyorsun, o görmeden. Kutu kucağında, metroya yürüyorsun. Yağmur biraz dinmiş.']],
      next: 'a9' },

    a8m: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'İTÜ-Ayazağa metrosuna iniyorsun. Kutuyla turnikeden geçmek bir zanaat. Kaktüs bir adamın montuna takılıyor, adam “ya sabır” diyor.'],
      [N, 'Metro dolu. Ayaktasın. Kutuyu göğsüne bastırıyorsun. Karşında bir kız telefonunda LinkedIn’e bakıyor. Ekranında bir paylaşım: “Yeni bir başlangıç! 🚀” Herkesin yeni başlangıcı var bu akşam.'],
      [N, 'Zincirlikuyu’da metrobüse aktarıyorsun. Metrobüs sardalye kutusu. Kutu, kaktüs ve sen. Biri kaktüsün dikenine dokunup “ay” diyor. Bütçe ilk defa birini savunuyor.'],
      [N, 'Köprüden geçerken Boğaz’a bakıyorsun. Gerçek Boğaz. Altı yıl Boğaziçi odasında oturdun, Boğaz’ı metrobüsten gördün. Hep buradaymış.'],
      [N, 'Uzunçayır’da iniyorsun. Eve on beş dakika yürüyüş. Yürürken kafanda bir cümle kuruyorsun, Deniz’e söyleyeceğin. Kuruyorsun, yıkıyorsun, yeniden kuruyorsun. Hiçbiri ayakta kalmıyor.']],
      next: 'a9' },

    a9: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Kapıyı açar açmaz Deniz boynuna atlıyor. Kutu yere düşüyor, kaktüs yuvarlanıyor. Deniz fark etmiyor. Deniz bu akşam hiçbir şeyi fark etmeyecek kadar mutlu.'],
      ['deniz', 'Gördün mü fotoları? Avize! Gördün mü avizeyi? Haziran on dört. Annem ağladı, babam “pahalı” dedi ama sonra o da ağladı.'],
      [N, 'Deniz iç mimar. Ataşehir’de bir ofiste çalışıyor. Avizelere karşı zaafı var. Bir avize için bir nişan bile bozabilir. Bu salonun avizesi için düğün yapıyor.'],
      [N, 'Deniz yerdeki kaktüsü görüyor. Kaktüsü, kutuyu, kutunun içindeki ajandayı. Bir saniye susuyor.'],
      ['deniz', 'Bütçe niye burada? Masa mı değiştirdiniz yine?'],
      [N, 'Masa değiştirmek. Altı yıl önce de değiştirmiştiniz, Bütçe bir hafta evde kalmıştı. Hazır bir yalan önünde duruyor, bir tabak gibi. Sadece alıp yemek gerekiyor.'],
      [N, 'Mutfakta tencere fokurduyor. Deniz mercimek yapmış. Kutlama mercimeği. Deniz kutlamaları mercimekle yapar çünkü “mercimek bereket” der, annesinden duymuş.'],
      ['deniz', 'Bu arada kaporayı senin karttan çektim, benimkinin limiti dolmuştu. Ay sonu ödeşiriz. Altmış bin. Biliyorum, çok. Ama avize!'],
      [N, 'Ay sonu. Ay sonunda maaş yatar. Bu ay maaş yatacak. Son maaş. Artı kıdem. Artı ihbar. Hesap kafanda dönüyor ama sonuç hep aynı yerde duruyor: sonra?'],
      [N, 'Deniz sana bakıyor. Gülümsüyor. Mercimek kokusu, avize fotoğrafları, kucağında Bütçe. Bu mutfakta şu an söyleyeceğin her cümle bir avizeyi düşürebilir.']],
      ipucu: 'Bir yalan bir gece için iyi uyutur. Sonraki gecelerin faturası kime çıkacak, bunu sen seçiyorsun.',
      choices: [
        { t: 'Söyle: “Deniz. Bugün beni işten çıkardılar.”', to: 'a9b', set: 'deniz_bilir', guven: { deniz: +1 } },
        { t: '“Evet, masa değiştirdik yine.” Gülümse. Mercimeği karıştır.', to: 'a9b', set: 'deniz_yalan', guven: { deniz: -1 } },
        { t: '“Şirkette yeniden yapılanma var. Belirsizlik. Biraz gerginim.”', to: 'a9b', set: 'deniz_yarim' }] },

    a9b: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’in elindeki kepçe havada kalıyor. Mercimek damlıyor. Bir damla, iki damla. Ocağın üstüne. Cız.', 'deniz_bilir'],
      ['deniz', 'Ne demek çıkardılar? Bugün mü? Ben sabah kaporayı... Ben sabah sen işteyken...', 'deniz_bilir'],
      [N, 'Deniz ocağı kapatıyor. Sonra açıyor. Sonra yine kapatıyor. Elleri bir şey yapmak istiyor, ne yapacağını bilmiyor.', 'deniz_bilir'],
      ['deniz', 'Tamam. Tamam. Otur. Yemek yiyelim. Sonra konuşuruz. Hayır, şimdi konuşalım. Hayır, önce ye.', 'deniz_bilir'],
      [N, 'Deniz seni masaya oturtuyor, önüne çorbayı koyuyor ve karşına oturup elini tutuyor. Çorba soğuyor. Kimse kaşığa dokunmuyor. İyi bir gece değil. Ama dürüst bir gece.', 'deniz_bilir'],
      [N, 'Deniz gülüyor, “yine mi” diyor, kaktüsü kaldırıp pencere kenarına koyuyor. “Bütçe tatile geldi” diyor. Sen de gülüyorsun. Gülmen biraz geç geliyor.', 'deniz_yalan'],
      [N, 'Yemek boyunca Deniz salonu anlatıyor. Masa düzeni, gelinlik ya da damatlık, nikâh şekeri. Sen “hı hı” diyorsun. “Hı hı” bu akşamın en uzun cümlen.', 'deniz_yalan'],
      [N, 'Yatağa girerken Deniz sırtını dönüp hemen uyuyor. Sen tavana bakıyorsun. Bir yalanla uyumak zor değil. Zor olan sabah onunla uyanmak.', 'deniz_yalan'],
      ['deniz', 'Ne demek belirsizlik? Seni etkiler mi? Altı yıldır oradasın. Seni kimse çıkaramaz ki. Excel’i sen biliyorsun.', 'deniz_yarim'],
      [N, 'Deniz kendi kendini ikna ediyor. Sen de ona yardım ediyorsun, başını sallayarak. Yarım bir doğru, bütün bir yalandan daha ağır. Çünkü taşırken bir tarafı hep düşüyor.', 'deniz_yarim'],
      [N, 'Saat sekizde annen arıyor. Her akşam sekizde, haberlerden hemen sonra. Bursa’dan. Sesi hep biraz yüksek, çünkü babanın televizyonu hep biraz yüksek.'],
      ['anne', 'Yemeğini yedin mi {evlat}? Sesin bir tuhaf. Hasta mısın? Bu Maslak seni bitirecek. Bir gün o plazayı başına yıkacaklar.'],
      ['anne', 'Babanın tansiyonu iyi, merak etme. Kuzenin Selin terfi almış bu arada. Bankada. Müdür yardımcısı. Teyzen sabahtan beri herkese söylüyor.'],
      [N, 'Kuzen Selin. Ailenin terfi haberleri her zaman en kötü günde gelir. Bu bir doğa kanunu. Newton bulamamış, teyzen bulmuş.'],
      [N, 'Annen her akşam Maslak’ı suçlar. Bu akşam ilk defa haklı. Ama söylemiyorsun. Annen “Allah rahatlık versin” diyip kapatıyor. Babanın televizyonunda bir dizi müziği.'],
      [N, 'Gece yarısı. Telefonun ışığı yüzüne vuruyor. LinkedIn bildirimi. “Sarp Yılmaz yeni bir pozisyona başladı: Satış Operasyon Ekip Lideri, Netra Ödeme Sistemleri.”'],
      [N, 'Ekip lideri. Senin pozisyonun “kaldırıldı.” Sarp’ınki kuruldu. Altına Hakan Bey yorum yazmış: “Gurur duyuyoruz 👏” Beğeni sayısı kırk iki. Saat yirmi üç elli dokuz.'],
      [N, 'Sandalyenin üstünde takım elbisen duruyor. Yarın sabah onu giyecek misin? Nereye gideceksin? Kimseye bir şey olmamış gibi metrobüse mi bineceksin?'],
      [N, 'Telefonun saati 06.45’e kurulu. Altı yıldır. Alarmı kapatmak için uzanıyorsun. Parmağın ekranın üstünde, bir an duruyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: Takım Elbiseyle Kahvaltı. Alarm çalıyor, takım elbise sandalyede bekliyor, kart ekstresi kesiliyor. Karşı plazanın kafesinde bir masa senin oluyor. Herkes sana bakıyor ama kimse sormuyor. Ta ki biri sorana kadar.' }
  }
};
