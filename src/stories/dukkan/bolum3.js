import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 3: "Viral Oldu, Batırdık"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Mekânlar: kafe, sokak, ev (senin evin, gece).
// KARAKTERLER: riza, sevgul, emre, kerem, melis, cansu, anne, tuncay.
// Okunan önceki bayraklar: k2_emre_al / k2_emre_yok, k2_menu_klasik / k2_menu_avokado, kasar_ortak, melis_arastir.
// Büyük kararlar: k3_yorum_incele / k3_yorum_bosver (c3), k3_kart_al / k3_kart_yirt / k3_kart_riza (c4).
// Sonraki bölümlerin okuduğu küçük bayraklar: kerem_yardim.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'd3_viral', ad: 'Viral sabah', alt: 'Bir buçuk milyon kişi Rıza Dayı’yı izledi; şimdi yüzlercesi kapında. Kuyruğu yönet, zabıtayla anlaş, yorumları ayıkla.',
      adimlar: [{ id: 'kuyruk', ad: 'Kuyruğu yönet' }, { id: 'kerem', ad: 'Kerem’le kuyruk planını konuş' }, { id: 'yorum', ad: 'Sahte yorumları ayıkla' }], gerek: 2,
      odul: { guven: { mahalle: +1 }, not: 'Mahalle sana daha çok güveniyor · sezon ipucu: sahte yorumların hepsi aynı gece, aynı dakikada açılmış hesaplardan.' } }],
  onceki: [
    ['Bomonti’de Hikmet Bey’in kapısını yeğeni Ozan açtı. Cebinde turuncu bir kart vardı.'],
    ['Emre’yi işe aldın. Halka ışığıyla geldi.', 'k2_emre_al'],
    ['Emre’ye iş veremedin ama kamerasıyla müşteri olarak kaldı.', 'k2_emre_yok'],
    ['Menüye avokado girdi. Rıza Dayı kapıya çıkıp oturdu.', 'k2_menu_avokado'],
    ['Menü kırk yıllık hâliyle kaldı: kaşar, sucuk, yumurta.', 'k2_menu_klasik'],
    ['Gece bir video yüklendi: “Avokado ne lan?” Sabaha bir buçuk milyon kişi izlemişti.']],
  nodes: {
    g3soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Dikey bir telefon ekranında yetmiş yaşında bir adam tost makinesinin kapağını kapatıyor. Kaşları çatık, kameraya bakmıyor.'],
      [N, 'Arkadan biri soruyor: “Amca, avokadolu tost yapar mısın?” Adam başını kaldırmadan cevap veriyor: “Avokado ne lan?”'],
      [N, 'Ekranın köşesindeki sayaç durmadan dönüyor. Sabaha karşı dörtte bu videoyu bir buçuk milyon kişi izlemiş ve bunların kaçının sabah kapına geleceğini henüz kimse bilmiyor.']],
      next: 'c0' },

    c0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 3 · Viral Oldu, Batırdık', on: ['riza', 'emre', 'sevgul'], lines: [
      [N, 'Saat altı. Kepengi kaldırdığında gıcırtı bu kez alkışa karışıyor. Kaldırımda yüzü aşkın kişi var ve kuyruk köşedeki fırının önüne kadar uzanıyor.'],
      [N, 'Kuyrukta öğrenciler, takım elbiseliler, bebek arabalı bir çift, elinde selfie çubuğuyla bir turist var. Fırıncı kapısının önünde ağzı açık bekliyor.'],
      ['riza', 'Bu ne? Seçim mi var? Yoksa birisi mi öldü?'],
      ['emre', 'Rıza Dede, ortalığı yıktınız! İnternet sizi konuşuyor. “Avokado ne lan” tişörtü bile yapmışlar.', 'k2_emre_al'],
      ['emre', 'Rıza Dede, kuyruğa girmek için sabah beşte geldim, yine de on üçüncüyüm. İnternet sizi konuşuyor.', 'k2_emre_yok'],
      [N, 'Dükkânda kırk kişilik ekmek, otuz kiloluk kaşar ve bir tane makine var. Yüz kişiyi doyurmaya yetmeyeceği belli.'],
      ['sevgul', 'Yavrum, ne yapacaksan çabuk yap. Bu kalabalık sabırlı değil, bir saate kavga çıkar.']],
      ipucu: 'Kuyruğun nasıl yönetildiğini bütün internet izleyecek. Mahalle de.',
      choices: [
        { t: 'Menüyü daralt: yalnızca kaşarlı tost ve çay. Hızlı, seri, kimse beklemesin.', to: 'c0b', set: 'kuyruk_hizli', guven: { kasa: +1 }, adim: 'd3_viral.kuyruk' },
        { t: 'Numara dağıt. Yüz yirmi numara; gerisine “yarın gelin, çayınız bizden” de.', to: 'c0b', set: 'kuyruk_numara', guven: { mahalle: +1 }, adim: 'd3_viral.kuyruk' },
        { t: 'Karşıya koş: “Tuncay abi, kuyruğun yarısı senin! Kokoreç de satarsın, tost da.”', to: 'c0b', set: 'kuyruk_tuncay', guven: { mahalle: +1, kasa: -1 } }] },

    c0b: { set: 'sokak', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Tostlar ikiye kesilip kâğıda sarılarak hızla çıkıyor. Kimse menü sormuyor, herkes videodaki tostu istiyor.', 'kuyruk_hizli'],
      [N, 'Emre’nin defterinden koparıp numaraladığın kâğıtlar kuyrukta elden ele geçiyor. Yüz yirmi birinci kişi kâğıdı olmayınca söylenerek çayını alıyor.', 'kuyruk_numara'],
      [N, 'Tuncay önlüğünü bağlayıp kaldırıma çıkıyor. “Sağ taraf kokoreç, sol taraf tost!” diye bağırıyor. Kuyruk ikiye ayrılıyor, sokağın ortasında bir pazar kuruluyor.', 'kuyruk_tuncay'],
      ['tuncay', 'Bunu Rıza abiye borcumdan sayarım. Ama yarın da gelirlerse yüzde on isterim.', 'kuyruk_tuncay'],
      [N, 'Sevgül Teyze taburesini kapının önüne çekip kuyruğun başına oturuyor. Bir eli bastonunda, öbür elinde çay bardağı.'],
      ['sevgul', 'Sen, takım elbiseli! Arkandaki teyzeye yer ver. Sen, kızım, o bebek arabasıyla öne geç. Kuyruk değil burası, mahalle.'],
      [N, 'Kimse ona itiraz etmiyor. Yetmiş iki yaşındaki bir kadın yüz kişilik bir kuyruğu hiç sesini yükseltmeden düzene sokuyor.'],
      [N, 'Saat dokuzda kuyruğun ortasında güneş gözlüklü, yirmilerinin başında bir genç beliriyor. Etrafında üç kişi var ve hepsi onu çekiyor.']],
      next: 'c0c' },

    c0c: { set: 'sokak', on: ['sevgul'], lines: [
      [N, 'Tam o sırada kuyruğun ortasından bir çığlık yükseliyor. Hayri Amca’nın köpeği tasmasından kurtulmuş, selfie çubuklu turistin elindeki tostu kapmış.'],
      [N, 'Turist bir elindeki çubuğa, bir köpeğe bakıyor. Hayri Amca nefes nefese yetişip tasmayı yakalıyor; utancından kıpkırmızı.'],
      ['sevgul', 'Paşa! Bu köpek on iki yıldır sade ekmekten başka bir şey yemedi. Sizin tost ona bile gitmiş.'],
      [N, 'Kuyruk gülüyor ama herkes kendi tostunu biraz daha sıkı tutuyor. Turist hâlâ ne diyeceğini bilmiyor.']],
      ipucu: 'Hayri Amca her sabah buradan geçer. Turist bir daha geçmeyebilir.',
      choices: [
        { t: 'Turiste yenisini yap, Paşa’ya da bir dilim sade ekmek uzat.', to: 'c1', set: 'kopek_ekmek', guven: { mahalle: +1 } },
        { t: 'Turiste yenisini yap. Hayri Amca’ya kibarca “Paşa’yı bugün evde bırakın” de.', to: 'c1', set: 'kopek_kov', guven: { kasa: +1 } },
        { t: '“Feriköy’ün tadımcısıyla tanışın.” Turistle Paşa’yı yan yana çek.', to: 'c1', set: 'kopek_foto', guven: { mahalle: +1 } }] },

    c1: { set: 'kafe', on: ['emre', 'riza'], lines: [
      [N, 'Genç kuyruğu atlayıp tezgâha yaslanıyor. Telefonunu çevirip sana bir profil gösteriyor: bir milyon iki yüz bin takipçi.'],
      [N, 'Kuyruktan bir uğultu yükseliyor. Biri “Sıraya gir!” diye bağırıyor, genç duymamış gibi yapıyor.'],
      [N, 'Rıza Dayı’yla bir video çekmek istiyor: “Feriköy’ün efsane tostçusu”. Karşılığında tostlar bedava olacak, bir de dükkânı etiketleyecek.'],
      ['emre', 'Patron, bu adam ciddi bir hesap. Tek paylaşımı bizim bir aylık ciromuzu eder.', 'k2_emre_al'],
      [N, 'Emre kuyruktan sana el kol işaretleri yapıyor: “Kabul et” mi, “Sakın” mı, anlaşılmıyor.', 'k2_emre_yok'],
      [N, 'Rıza Dayı taburesinden genci süzüyor. Bastonunu iki elinin arasında yavaşça çeviriyor.']],
      ipucu: 'Kuyruktakiler seni izliyor. Bir milyon kişi de bu çocuğu.',
      choices: [
        { t: '“Kardeşim, kuyruğun sonu fırının önünde. Herkes gibi.”', to: 'c1b', set: 'fenomen_red', guven: { mahalle: +2 } },
        { t: '“Buyur, tost benden. Rıza Dayı’yı da çağırayım, birlikte çekin.”', to: 'c1b', set: 'fenomen_bedava', guven: { kasa: +1, mahalle: -2 } },
        { t: '“Video mu istiyorsun? Önlüğü giy, tezgâha geç, bir saat tost yap. Çek ama çalış.”', to: 'c1b', set: 'fenomen_mutfak', guven: { mahalle: +1, kasa: +1 } }] },

    c1b: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Genç bir an donakalıyor. Kuyruk alkışlıyor. Gözlüğünü çıkarıp en sona yürüyor; Sevgül Teyze arkasından “Aferin oğlum” diye sesleniyor.', 'fenomen_red'],
      [N, 'Genç Rıza Dayı’nın yanına oturup yirmi dakika çekim yapıyor. Kuyrukta bekleyenlerin yüzü asılıyor, biri yüksek sesle “Biz de mi ünlü olalım?” diyor.', 'fenomen_bedava'],
      [N, 'Genç önce gülüyor, sonra gerçekten önlüğü bağlıyor. İlk tostu yakıyor, ikincisinde kaşarı unutuyor, üçüncüsü fena olmuyor. Kuyruk ona tezahürat ediyor.', 'fenomen_mutfak'],
      [N, 'Saat on birde son kaşar dilimi de makineye giriyor. Kuyrukta hâlâ elli kişi var.'],
      [N, '“Kaşar bitti” diyorsun. Kuyruk dağılırken kaldırımı da, yolun yarısını da dolduruyor; arabalar korna çalmaya başlıyor.'],
      ['riza', 'Kırk yılda bir kere kaşar bitti. Seksen dokuzda, maç günü. O gün bile yola taşmamıştık.'],
      [N, 'Kuyruktan biri “Yarın kaşar olacak mı?” diye bağırıyor. Cevap veremeden karşıdan Tuncay’ın sesi geliyor.']],
      next: 'c1c' },

    c1c: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Tuncay iki eliyle büyük bir plastik kasa taşıyarak karşıdan geçiyor. Kasanın içinde vakumlu paketler var.', 'kasar_ortak'],
      ['tuncay', 'Ortak aldığımız kaşardan bende on kilo fazla var. Bugün senin, hesabı sonra yaparız. Faturayı ben keserim zaten.', 'kasar_ortak'],
      [N, 'Kuyruk Tuncay’ı alkışlıyor. Tuncay kızarıp bıyığını düzeltiyor, Rıza Dayı başını sallıyor: “Gördün mü? Ortak kaşar böyle günde lazım olur.”', 'kasar_ortak'],
      [N, 'Tuncay kapının önünden geçerken başını uzatıyor. “Kaşar mı bitti?” diye soruyor. “Bende var ama iki kat fiyatına. Ticaret bu.”', '!kasar_ortak'],
      [N, 'Rıza Dayı “Alma” diyor. “Kaşarı karşıdan alırsan kokoreç kokar.” Kuyruğa “Yarın sabah yedide” diyorsun; kuyruk söylene söylene dağılmaya başlıyor.', '!kasar_ortak'],
      [N, 'Kalabalığın yarısı gitse de yarısı kaldırımda kalıyor. Biri Rıza Dayı’yla fotoğraf çektirmek için taburenin yanına çömeliyor, arkasından üç kişi daha.'],
      ['riza', 'Bu fotoğraflar kimin eline geçiyor yeğenim? Benim yüzüm artık kimin?'],
      [N, 'Köşeden beyaz zabıta arabası dönüyor. Bu kez Kerem yalnız değil; yanında göbekli, yaşlıca bir zabıta daha var ve ikisinin de elinde metre var.']],
      next: 'c2' },

    c2: { set: 'sokak', on: ['kerem'], sure: 12, lines: [
      [N, 'Kerem kaldırıma, kalabalığa, yola taşan yayalara ve kornalara tek tek bakıyor. Metreyi açıp kaldırımın genişliğini ölçüyor.'],
      ['kerem', 'Kuyruk kaldırımın yüzde yüzünü kapatıyor. Yaya yolu kapanmış, trafik aksıyor. Bunun cezası iki bin dört yüz lira.'],
      [N, 'Yanındaki yaşlı zabıta koçanını şimdiden açmış, kalemin kapağını dişleriyle çıkarıyor. Kerem ise henüz yazmıyor; sana bakıyor.'],
      ['kerem', 'Bunu yazmak zorundayım. Ama bir şey söylemek isterseniz şimdi söyleyin.']],
      ipucu: 'Kerem yazmadan önce durdu. Bir sebep arıyor olabilir.',
      choices: [
        { t: '“Bana bir kuyruk planı yazın Kerem Bey. Nasıl dizmem gerekiyorsa söyleyin, yapayım.”', to: 'c2b', set: 'kerem_yardim', guven: { kerem: +2 } },
        { t: '“Haklısınız. Ne ceza varsa yazın, ödeyeceğim.”', to: 'c2b', set: 'kerem_cezaal', guven: { kerem: +1, kasa: -1 }, varsayilan: true },
        { t: '“Kalabalığı karşıya, Tuncay’ın kaldırımına alırım. Orası daha geniş.”', to: 'c2b', set: 'kerem_karsiya', guven: { mahalle: -1 } }] },

    c2b: { set: 'sokak', on: ['kerem', 'tuncay'], lines: [
      [N, 'Kerem’in yüzünde bir şaşkınlık beliriyor. Yaşlı zabıtaya dönüp “Ceza değil, uyarı” diyor. “Planı ben yazarım, yarın sabah uygulandığını görmek istiyorum.”', 'kerem_yardim'],
      [N, 'Kerem cezayı yazıyor ama koçandan koparırken bir an duraksıyor. “Yarın da böyle olursa tekrar yazmak zorunda kalırım” diyor. “Lütfen olmasın.”', 'kerem_cezaal'],
      [N, 'Kalabalığı karşıya yönlendirdiğinde Tuncay önlüğünü fırlatıyor. “Benim kaldırımım otopark değil!” diye bağırıyor. Kerem bu kez iki dükkâna da ceza yazıyor.', 'kerem_karsiya'],
      ['tuncay', 'Ben sana kuyruğu yarı yarıya bölelim dedim, kaldırımımı al demedim!', 'kerem_karsiya'],
      [N, 'Kerem arabasına dönerken telefonunu çıkarıyor. “Numaranız dükkânın camında yazıyordu” diyor. “Size yazacağım. Resmî değil.”']],
      next: 'g3kerem' },

    g3kerem: { set: 'sokak', on: ['kerem'], lines: [
      [N, 'Zabıta arabası köşeyi döner dönmez telefonun titriyor. Kerem arabaya biner binmez yazmaya başlamış.']],
      ipucu: 'Kerem kuralı sever. Kuralın içinde bir yer de arıyor.',
      oyun: { tur: 'sohbet', kim: 'kerem', soru: 'Zabıta Kerem kuyruk planı yazıyor.', akis: [
        ['kerem', 'Yönetmeliğe göre kuyruk duvar dibinde, tek sıra olmalı. Kaldırımın yüzde yetmişi yayaya kalır.'],
        ['kerem', 'Bir de saat aralığı verirseniz kalabalık birikmez.', 'kerem_yardim'],
        { secenek: [
          { t: 'Duvar dibi, tek sıra. Sevgül Teyze başında durur.', y: 1, cevap: [['kerem', 'Sevgül Teyze yönetmelikten daha etkili. Kabul.']] },
          { t: 'Numara sistemi kursak? Kimse beklemez.', y: 1, cevap: [['kerem', 'Bu yönetmelikte yok. Ama yasak da değil.']] },
          { t: 'Kuyruk benim sorunum değil.', y: -1, cevap: [['kerem', 'Kaldırım belediyenin. Kuyruk sizin.']] }] },
        ['kerem', 'Bir şey daha. Kişisel. Yarın kaşar kalırsa bir tane ayırır mısınız? Parasını veririm.'],
        { secenek: [
          { t: 'Senin adını yazıp bir tane ayırırım.', y: 1, cevap: [['kerem', 'Teşekkürler. Bu konuşma tutanağa girmedi.']] },
          { t: 'Kuyruğa girersen kalır.', y: 0, cevap: [['kerem', 'Haklısınız. Kurallar kurallar.']] }] }] },
      choices: [
        { t: 'Kerem’le kuyruk planını konuştun.', to: 'c2e', sonuc: 'iyi', adim: 'd3_viral.kerem', guven: { kerem: +1 } },
        { t: 'Kerem’le kısa yazıştın.', to: 'c2e', set: 'g3_kerem_kisa' }] },

    c2e: { set: 'sokak', on: [], lines: [
      [N, 'Kerem gidince köşedeki fırının sahibi Şenol Usta karşına dikiliyor. Kolları una bulanmış, yüzü kıpkırmızı.'],
      [N, 'Sabahtan beri kuyruk fırının kapısını kapatmış; müdavimleri ekmeğini alamadan geri dönmüş. Vitrindeki simitler soğumuş, satılmamış.'],
      [N, '“Kırk yıldır yan yanayız, böyle bir şey görmedim” diyor. Senin rafların bomboş, onun rafları dolu.']],
      ipucu: 'Yarın sabah da kuyruk olacak. Şenol Usta da yarın sabah fırınında olacak.',
      choices: [
        { t: '“Usta, yarın sabah bana yüz ekmek ayır. Kuyruğu da senin kapından çekeceğim.”', to: 'c2c', set: 'firin_anlasma', guven: { mahalle: +1, kasa: -1 } },
        { t: 'Soğuyan simitlerin hepsini satın al, kuyrukta kalanlara dağıt.', to: 'c2c', set: 'firin_simit', guven: { mahalle: +2, kasa: -1 } },
        { t: '“Kaldırım herkesin usta. Kuyruğa ben karışmam.”', to: 'c2c', set: 'firin_ters', guven: { mahalle: -1, kasa: +1 } }] },

    c2c: { set: 'ev', mood: 'gece', lines: [
      [N, 'Şenol Usta elini sıkıp yüz ekmeği sabah altıda kapına bırakacağını söyledi. Kuyruğun yönünü de tebeşirle kaldırıma çizdiniz.', 'firin_anlasma'],
      [N, 'Simitleri kuyruğun kalanına dağıttın. Şenol Usta parayı alırken bir tanesini de kendisi yedi, ilk kez gülümsedi.', 'firin_simit'],
      [N, 'Şenol Usta fırının camına bir kâğıt yapıştırdı: “Burası kuyruk değil, fırın.”', 'firin_ters'],
      [N, 'Öğleden sonra dükkân kapalı kalıyor; ne kaşar var ne ekmek. Gece evde, yatağın kenarında telefonunun ışığında yorumları okuyorsun.'],
      [N, 'Turist sabahki fotoğrafı paylaşmış: Paşa, tost ve sen. Altına bin beş yüz beğeni gelmiş, biri “Asıl ünlü köpek” yazmış.', 'kopek_foto'],
      [N, 'Bin iki yüz yorum gelmiş. Çoğu gerçek ve çoğu güzel. Necmettin Bey “Kırk yıldır buradayım, ilk defa kuyruğa girdim, değdi” yazmış.'],
      [N, 'Ama gece yarısından sonra kırk tane bir yıldız düşmüş. Hepsinde aynı cümle, aynı yazım hatasıyla: “Tostda saç çıktı.”'],
      [N, 'Kırk ayrı kişi, kırk ayrı hesap ve hepsi aynı “tostda”. Hesapların profil fotoğrafları da boş.'],
      [N, 'Uygulama puanın dört virgül sekizden üç virgül dokuza düşmüş. Sabah bir haber sitesi başlık atmış: “Viral tostçuda hijyen skandalı mı?”']],
      next: 'c2d' },

    c2d: { set: 'sokak', mood: 'safak', on: ['sevgul', 'emre'], lines: [
      [N, 'Sabah yedide kaldırımda bir kameraman ve mikrofonlu bir muhabir bekliyor. Haber sitesinin başlığının altına “canlı” yazılmış.'],
      [N, 'Muhabir mikrofonu sana uzatmadan önce Sevgül Teyze taburesinden kalkıp kameranın önüne geçiyor.'],
      ['sevgul', 'Saç mı çıkmış? Kırk yıldır bu dükkânda tost yiyorum. Bende saç kalmadı, tostta nasıl kalsın?'],
      [N, 'Muhabir gülmemek için dudağını ısırıyor, kameramanın omzundaki kamera sarsılıyor. Sevgül Teyze bir şey daha ekliyor.'],
      ['sevgul', 'Kim yazdıysa gelsin, yüzüme söylesin. Ben buradayım, saat yediden akşam altıya kadar.'],
      ['emre', 'Teyze, bu yayın şu an elli bin kişide. Biraz daha konuşur musunuz?', 'k2_emre_al'],
      [N, 'Emre kuyruğun başında kendi telefonuyla da çekiyor. Sevgül Teyze kameraya göz kırpınca muhabir bile gülüyor.', 'k2_emre_yok'],
      [N, 'Muhabir gidiyor ama kuyruğun bir kısmı tostunu ısırmadan önce içine bakıyor. Sahte yorumlar işini görmüş.']],
      next: 'c3' },

    c3: { set: 'kafe', on: ['melis', 'riza'], soru: 'Sahte yorumların peşine düşecek misin?', lines: [
      [N, 'Muhabir gidince kuyruk yarıya iniyor; kalanlar tostlarını sessizce yiyor. Öğlen Melis laptopuyla geliyor, yorumları ekrana diziyor.'],
      ['melis', 'Bunlar gerçek değil. Kırk kişi gece üçte aynı cümleyi, aynı yazım hatasıyla yazmaz.'],
      ['melis', 'Bir haftam olsa hesapların ne zaman açıldığını, hangi telefondan yazıldığını bulabilirim. Ama bir haftam yok, işim var.', '!melis_arastir'],
      ['melis', 'Zaten senin için zinciri araştırıyorum. Bu da aynı işin parçası olabilir.', 'melis_arastir'],
      ['riza', 'Saç mı? Ben kırk yıldır kasket takıyorum. Saç çıkacak olsa benim bıyığım çıkar.'],
      [N, 'Yorumların peşine düşmek Melis’in gecelerini, senin de dükkândaki gününü yiyecek. Ama kim yazdıysa bu dükkânı batırmak istiyor.']],
      ipucu: 'Bu yorumların bir sahibi var. Peşine düşersen o da senin peşine düşebilir.',
      choices: [
        { t: '“Melis, bu hesaplara bak. Ne zaman açıldılar, nereden yazıldılar, öğrenelim.”', to: 'g3yorum', set: 'k3_yorum_incele', guven: { melis: +1 },
          buyuk: 'Sahte yorumların peşine düştün. Biri bunu fark edecek.' },
        { t: '“Boş ver. Bin iki yüz yorumun çoğu beş yıldız. Kırk tanesi boğulur gider.”', to: 'c3x', set: 'k3_yorum_bosver', guven: { kasa: +1 },
          buyuk: 'Sahte yorumları görmezden geldin. Kimin yazdığı karanlıkta kaldı.' }] },

    g3yorum: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Melis yorumları üç sütuna ayırıyor: açılış tarihi, saati, cihaz. Ekran rakamlarla doluyor.'],
      ['melis', 'Hangisi sahte, bana göster. Bir tanesini kesin bilirsek gerisini zincirleme bulurum.']],
      ipucu: 'Gerçek müşteri dükkânı anlatır. Sahte olan sadece saçı anlatır, hem de aynı saatte.',
      oyun: { tur: 'kanit', kim: 'melis', soru: 'Hangi yorum sahte? Melis’e göster.', esyalar: [
        { id: 'saat', ad: 'Saat 03.12', t: '“Tostda saç çıktı.” Hesap aynı gece 03.12’de açılmış, başka hiçbir yere yorum yapmamış.', sonuc: 'dogru', tepki: 'Melis saati işaretliyor. “Kırk hesabın otuz dokuzu 03.10 ile 03.15 arasında açılmış. Hepsi aynı telefon modelinden.”' },
        { id: 'disruptif', ad: '“Disruptif değil”', t: '“Bu mekân hiç disruptif değil, saç da çıktı.” Bir yıldız.', sonuc: 'dogru', tepki: 'Melis kaşlarını kaldırıyor. “Disruptif mi? Bu kelimeyi Feriköy’de kimse kullanmaz. Plaza kelimesi bu.”' },
        { id: 'necmettin', ad: 'Necmettin Bey', t: '“Kenarları yanık, tam benim sevdiğim gibi. Ama kuyruk uzundu.” Üç yıldız.', sonuc: 'yanlis', tepki: 'Melis gülüyor. “Bu gerçek. Üç yıldız verip kuyruktan şikâyet eden tek kişi bir emeklidir.”' },
        { id: 'kedi', ad: 'Kedi fotoğrafı', t: 'Biri dükkânın önündeki sokak kedisinin fotoğrafını beş yıldızla paylaşmış.', sonuc: 'komik', tepki: 'Melis fotoğrafa bakıp eriyor. “Bu yorumların en dürüstü.”' }] },
      choices: [
        { t: 'Sahte yorumları ayıkladın.', to: 'c3b', sonuc: 'dogru', adim: 'd3_viral.yorum', delil: 'yorum', guven: { melis: +1 } },
        { t: 'Yorumların arasında kayboldun ama Melis bir şey yakaladı: hepsi aynı gece açılmış.', to: 'c3b', delil: 'yorum', set: 'g3_yorum_yarim' }] },

    c3x: { set: 'kafe', on: ['melis', 'riza'], lines: [
      [N, 'Melis laptopunu kapatıyor ama ekranda son bir şeye bakıyor. “Hepsi aynı gece açılmış” diye mırıldanıyor. “Neyse. Sen bilirsin.”'],
      [N, 'Yorumların hepsine kibar, kısa bir cevap yazıyorsun: “Saç çıktıysa tekrar gelin, tostunuzu yenileyelim.” Kimse geri gelmiyor.'],
      ['riza', 'Kırk yıl önce de biri dükkânın camına “Rıza hırsız” yazmıştı. Sildim, bir daha yazmadılar. İnternetin camı nerede, onu bilmiyorum.']],
      next: 'c3b' },

    c3b: { set: 'kafe', on: ['cansu', 'riza'], lines: [
      [N, 'Kepenk yarıdayken eğilerek bir kadın giriyor: otuzlarında, siyah takım elbiseli, saçları sıkı bir at kuyruğu, ayağında bembeyaz spor ayakkabılar.'],
      [N, 'Onu dün sabah kuyrukta görmüştün. Herkes tostunu beklerken o dükkânın içini, tabelayı ve kepengi telefonuyla çekiyordu.'],
      ['cansu', 'Selam! Rahatsız etmiyorum umarım. Cansu ben, TostLab’den. Growth tarafındayım, yani büyüme.'],
      [N, 'Tezgâha bir kartvizit bırakıyor: turuncu, parlak, kalın kâğıt, köşesinde tost dilimi şeklinde bir logo. Kepengin dibinde gördüğün çıkartmanın aynısı.'],
      ['cansu', 'Videonuza bayıldık. Gerçekten. Bu otantiklik satın alınamaz. Biz de satın almak istemiyoruz, ortaklık konuşmak istiyoruz.'],
      ['riza', 'Ortaklık mı? Ben son ortaklığımı seksen yedide bitirdim. Hâlâ küsüz.'],
      [N, 'Cansu gülüyor ama gözleri gülmüyor. Bakışı tabelada, semaverlerde ve köşedeki tahta taburede geziniyor.'],
      [N, 'Çekmecede sakladığın çıkartmayı çıkarıp kartın yanına koyuyorsun. Logo birebir aynı. Cansu ikisine bakıyor ve ilk kez bir an duraksıyor.', 'cikartma_sakla'],
      [N, 'Melis’in dün geceki mesajı aklına geliyor: “Logo bir yerden tanıdık.” Şimdi nereden tanıdık olduğu belli.', 'cikartma_melis']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Ne ortaklığı?', y: 0, cevap: 'Yarın Maslak’ta anlatayım, yirminci kat.' }, { t: '(kartı çevir)', y: 0 }, { t: 'Siz kimsiniz ya?', y: -1, cevap: 'Sizi en çok büyütecek kişiyim.' }] }],
      next: 'c4' },

    c4: { set: 'kafe', on: ['cansu', 'riza'], soru: 'Cansu’nun kartını ne yapacaksın?', lines: [
      ['cansu', 'Yarın saat onda Maslak’tayız. Bir sunum hazırladık, yarım saat sürer. Gelmezseniz de anlarım ama gelin.'],
      [N, 'Cansu kapıya yürürken durup tabureye bakıyor. “Bu tabure efsane” diyor. “Bunu bir yerde kullanırız.”'],
      [N, 'Kart tezgâhta duruyor. Rıza Dayı karta bakmıyor, sana bakıyor.']],
      ipucu: 'Bu kart bir kapı. Açık bırakırsan bir gün içinden biri girer.',
      choices: [
        { t: 'Kartı al: “Gelirim. Dinlerim. Söz vermem.”', to: 'c4b', set: 'k3_kart_al', guven: { kasa: +1, turuncu: +1 },
          buyuk: 'TostLab’in kartı cebinde. Cansu bunu not etti.' },
        { t: 'Kartı Cansu’nun gözünün önünde ikiye yırt.', to: 'c4b', set: 'k3_kart_yirt', guven: { riza: +1, mahalle: +1, turuncu: -1 },
          buyuk: 'TostLab’in kartını yırttın. Cansu bunu unutmayacak.' },
        { t: 'Kartı Rıza Dayı’ya uzat: “Dükkân senin dayı, sen karar ver.”', to: 'c4b', set: 'k3_kart_riza', guven: { riza: +2 },
          buyuk: 'Kararı Rıza Dayı’ya bıraktın. Rıza Dayı bunu unutmayacak.' }] },

    c4b: { set: 'kafe', on: ['cansu', 'riza', 'anne'], lines: [
      [N, 'Kartı cebine koyuyorsun. Cansu başını sallayıp gülümsüyor. “Harika” diyor. “Yarın görüşürüz.”', 'k3_kart_al'],
      [N, 'Kartın yırtılma sesi küçük dükkânda beklenenden yüksek çıkıyor. Cansu bir an yerinden kıpırdamıyor, sonra yere düşen yarıyı alıp çantasına koyuyor. “Hatıra” diyor.', 'k3_kart_yirt'],
      [N, 'Rıza Dayı kartı alıp gözlüğünü takıyor, uzun uzun okuyor. Sonra kartı katlayıp çay ocağının sallanan ayağının altına sıkıştırıyor. Ocak artık sallanmıyor.', 'k3_kart_riza'],
      ['riza', 'Kırk yıldır bu ocak sallanıyordu. İlk işe yarayan kartvizit.', 'k3_kart_riza'],
      [N, 'Akşam annen geliyor. Bankacı gözlüğü burnunda, gelir gelmez kasanın başına geçiyor.'],
      ['anne', 'Bu ne? Fiş yok, defter yok. Kırk yıl nasıl vergi verdiniz siz?'],
      ['riza', 'Verdik ya. Gözüm kapalı verdik. Muhasebeci Fevzi hesaplardı, ben imzalardım.'],
      ['anne', 'Fevzi öleli on yıl oldu abi.'],
      ['riza', 'Ondan beri de pek hesap tutmadım, doğru.'],
      [N, 'Annen gözlüğünün üstünden ağabeyine bakıyor, sonra sana. Bir şey demiyor ama ertesi gün eline bir fiş koçanıyla geleceği belli.'],
      [N, 'Annen bir saat boyunca bozuklukları sayıp deftere yazıyor. Bugünün cirosu kırk bin, ama kaşar, ekmek ve ceza düşünce elde yedi bin kalıyor. Yine de rekor.']],
      next: 'c4d' },

    c4d: { set: 'sokak', mood: 'gece', on: ['riza', 'tuncay'], lines: [
      [N, 'Gece kepenk inmiş, annen ve Emre gitmiş. Kaldırımda Rıza Dayı’nın taburesi ve Rıza Dayı var.'],
      [N, 'Tuncay karşıdan geçip Sevgül Teyze’nin boş taburesine oturuyor. “Yirmi beş yılda ilk kez oturuyorum” diyor. “Sevgül duymasın.”'],
      ['tuncay', 'TostLab dedin, değil mi? Geçen ay bir kız gelmiş, benim dükkânı da sormuş. “Satılık mı?” diye. Kovdum.'],
      ['riza', 'Bizimkini sormadılar. Bizimkini Hikmet’e sordular.'],
      [N, 'İkisi bir süre konuşmadan sokağa bakıyor. Bir kedi rögar kapağının üstünde uzanmış, ikisini de izliyor.'],
      [N, 'Hayri Amca akşam yürüyüşünden dönerken Paşa koşup Rıza Dayı’nın ayağının dibine yatıyor. Sabahki ekmeği unutmamış.', 'kopek_ekmek'],
      [N, 'Hayri Amca akşam yürüyüşünü karşı kaldırımdan yapıyor; Paşa’nın tasmasını kısa tutmuş.', 'kopek_kov'],
      ['tuncay', 'Rıza abi, yirmi beş yıl kavga ettik. Ama bu sokakta turuncu tabela istemem.'],
      ['riza', 'Ben de istemem. Ama benim isteyip istemediğime artık bakmıyorlar.']],
      next: 'c4e' },

    c4e: { set: 'sokak', mood: 'gece', on: ['riza', 'tuncay'], lines: [
      [N, 'Saat on bire geliyor. Sokağın başından bir motosiklet ağır ağır geçiyor; sürücü kaskın camını kaldırmış, dükkâna bakıyor.'],
      [N, 'Motosiklet köşede duruyor ama motoru kapanmıyor. Tuncay kaşlarını çatıyor.'],
      ['tuncay', 'Bu üçüncü geçişi. Akşamdan beri dolanıyor. Benim dükkâna bir kere bile bakmadı.'],
      ['riza', 'Benim zamanımda böyle dolanana çay ısmarlardık. Ya utanır ya konuşur.']],
      ipucu: 'Motosikletli kim olursa olsun bu sokağı biliyor. Senin onu ne kadar tanıyacağın sana kalmış.',
      choices: [
        { t: 'Kalk, motosiklete doğru yürü.', to: 'c4f', set: 'motor_yuru', guven: { mahalle: +1 } },
        { t: 'Telefonunu çıkar, plakanın fotoğrafını çekmeye çalış.', to: 'c4f', set: 'motor_foto' },
        { t: '“Boş ver dayı, kepengi kapatalım.”', to: 'c4f', set: 'motor_bosver', guven: { riza: +1 } }] },

    c4f: { set: 'sokak', mood: 'gece', on: ['riza', 'tuncay'], lines: [
      [N, 'İki adım atınca motosiklet gaz verip gidiyor. Kaskın altından turuncu bir yaka ipi sallanıyor.', 'motor_yuru'],
      [N, 'Fotoğraf bulanık çıkıyor. Plakanın yalnızca son iki rakamı okunuyor: yedi sekiz.', 'motor_foto'],
      [N, 'Rıza Dayı başını sallayıp kalkıyor. Motosikletin sesi uzaklaşırken kepengin anahtarını sana uzatıyor.', 'motor_bosver'],
      [N, 'Tuncay karşıya dönerken omzunun üstünden “Yarın ben de bakarım” diyor. Sokak yeniden sessizleşiyor.']],
      next: 'c5' },

    c5: { set: 'kafe', mood: 'gece', on: ['riza'], son: true, lines: [
      [N, 'Rıza Dayı kalkıp kepengin altından içeri giriyor. Elini her akşam yaptığı gibi tost makinesinin kapağına koyuyor, sonra hızla geri çekiyor.'],
      ['riza', 'Bu çok sıcak. Fişini çektin mi?'],
      [N, 'Fişin çekildiğinden eminsin; kepengi indirirken bezine sarılı hâlde tezgâhın altında duruyordu. Eğilip bakıyorsun: fiş prizde, bez yerde.'],
      [N, 'Makinenin içinden ince bir duman yükseliyor. Kaşar kokusu değil, plastik ve yanık tel kokusu.'],
      ['riza', 'Çek şunu! Çek!'],
      [N, 'Fişi çektiğin anda makinenin içinden bir kıvılcım sıçrıyor ve dükkânın bütün ışıkları bir anda sönüyor.'],
      [N, 'Telefonunun fenerini açıyorsun. Rıza Dayı makinenin başında duruyor, iki eli de kapağın üstünde, kımıldamıyor.'],
      ['riza', 'Bunu ben kapattım. Akşam fişini ben çektim, bezine sardım. Kırk yıldır her akşam yaparım.'],
      [N, 'Fener ışığında arka kapıya bakıyorsun. Kapı kapalı, ama sürgüsü açık. Akşam sürgüyü çektiğini hatırlıyorsun.'],
      [N, 'Kırk yıllık makine tezgâhta, karanlıkta soğurken tıkırdıyor. Rıza Dayı’nın nefesi hızlanıyor.']],
      gelecek: 'Tost makinesiz bir sabah, çadırlı bir kuyruk ve Maslak’ta, eski şirketinin iki kat altında seni bekleyen bir teklif.' }
  }
};
