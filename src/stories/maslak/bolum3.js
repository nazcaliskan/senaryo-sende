import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 3: "Ofisinin Altında Öğle Yemeği" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: kafe, sokak (Maslak), avukat_burosu (Av. Nermin Tok, Şişli), ev.
// Okunan: k1_deniz_*, deniz_bilir, persembe_gel / persembe_kac, k2_iptal_*, k2_kumbara_*, kumbara_gizli, yusuf_bilir, yusuf_hesap, k1_dosya_*, eda_arastir.
// Büyük kararlar: k3_ilan_paylas / k3_ilan_sakla · k3_anne_soyle / k3_anne_sakla
// Öteki bayraklar: acik_savas (ilan paylaşıldı; 9. bölümde ifşa da koyar), itiraf3 / yalan_inat (+deniz_bilir), kafe_fikir, strateji_iade / strateji_para.
// Mini oyunlar: g3sira (sıra), g3kanit (kanıt). Görev m3_koz.

export const cast = {};

export const bolum3 = {
  start: 'c0',
  onceki: [
    ['Kumbaradan Deniz’e sormadan para çektin.', 'kumbara_gizli'],
    ['Sarp’a İptaller sayfasının bir kopyasını almasını söyledin.', 'k2_iptal_sakla'],
    ['Sarp’a İptaller sayfasını silmesini söyledin.', 'k2_iptal_sil'],
    ['Sarp’ı bu işlerin dışında bıraktın; telefonu kapattın.', 'k2_sarp_kapat'],
    ['Deniz hâlâ her sabah işe gittiğini sanıyor.', '!deniz_bilir'],
    ['Eda gece yazdı: Netra senin pozisyonuna ilan açacak.']],
  gorevler: [
    { id: 'm3_koz', ad: 'Elindekini avukata göster', alt: 'Bir avukat bulduysan, ona eksiksiz ve sırayla anlat.',
      adimlar: [{ id: 'ilan', ad: 'İlanı kaydet' }, { id: 'sira', ad: 'Olanları sırayla anlat' }, { id: 'kanit', ad: 'En güçlü kâğıdı göster' }], gerek: 2,
      odul: { not: 'Nermin Hanım dosyanı ciddiye aldı.' } }],
  nodes: {
    c0: { set: 'avukat_burosu', soguk: true, lines: [
      [N, 'Şişli’de, eski bir binanın beşinci katında bir avukatlık bürosu. Masada bir kavanoz nane şekeri, kül tablasında hiç yakılmamış bir sigara.'],
      [N, 'Karşındaki kadın gözlüğünü çıkarıp zincirinden sarkıtıyor. “Sus payı alacaksanız,” diyor, “bari pahalı susun.”'],
      [N, 'Bu cümleyi duymadan önce bir ilan görmen gerekecek.']],
      next: 'c1' },

    c1: { set: 'kafe', bolum: 'Bölüm 3 · Ofisinin Altında Öğle Yemeği', soru: 'İlanla ne yapıyorsun?', lines: [
      [N, 'Çarşamba sabahı, fesihten iki gün sonra. Sıfırıncı Kat’ta ilk çayını içerken Eda bir bağlantı gönderiyor, yanına tek kelime yazmış: “Bak.”'],
      [N, 'Netra Ödeme Sistemleri iş ilanı yayınlamış: “Satış Operasyon Uzmanı. VBA makro bilgisi şart. Haftalık raporlama süreçlerinin yönetimi.”'],
      [N, 'Görev tanımını okudukça boğazın kuruyor. Kelimesi kelimesine senin görev tanımın. Üç yıl önce kendi elinle yazıp İK’ya göndermiştin.'],
      [N, 'İlanın altında küçük bir not: “Acil.” Bir saat içinde kırk yedi kişi başvurmuş.'],
      ['yusuf', 'Hocam, yüzünüz kireç gibi oldu. Su getireyim mi?'],
      [N, 'Kaldırıldığı söylenen pozisyon, iki gün sonra senin cümlelerinle geri gelmiş.'],
      [N, 'Ekran görüntüsünü alıyorsun. Parmağın paylaş tuşunun üstünde duruyor. Altına bir cümle yazsan, Netra’daki herkes okur.']],
      ipucu: 'Herkes görürse arkanda kalabalık olur. Kimse görmezse koz sende kalır.',
      choices: [
        { t: 'Paylaş: “İki gün önce pozisyonunuz kaldırıldı dediler. İşte pozisyonum.”', to: 'c1b', set: ['k3_ilan_paylas', 'acik_savas'], delil: 'ilan', adim: 'm3_koz.ilan',
          buyuk: 'İlanı herkesin önünde paylaştın. Artık Netra’yla açıktan karşı karşıyasın.' },
        { t: 'Ekran görüntüsünü sakla. Bunu doğru yerde kullanacaksın.', to: 'c1b', set: 'k3_ilan_sakla', delil: 'ilan', adim: 'm3_koz.ilan',
          buyuk: 'İlanı kimseye göstermedin. Bu koz yalnızca sende.' }] },

    c1b: { set: 'kafe', on: ['yusuf'], soru: 'Ece Hanım’a ne diyorsun?', lines: [
      [N, 'Paylaşım öğleye kadar üç bin kez görüntüleniyor. Eski müşterilerin, üniversiteden arkadaşların yorum yazıyor. Netra’dan kimse beğenmiyor, ama hepsinin baktığını biliyorsun.', 'k3_ilan_paylas'],
      [N, 'Eda’dan mesaj geliyor: “Deli misin sen? Hakan’ın odasının kapısı yarım saattir kapalı.”', 'k3_ilan_paylas'],
      [N, 'Ekran görüntüsünü telefonunda yeni bir klasöre koyuyorsun. Klasöre ad verirken bir süre düşünüyorsun, sonra sadece “Kasım” yazıyorsun.', 'k3_ilan_sakla'],
      [N, 'Öğleden sonra LinkedIn’den bir mesaj düşüyor. Ece Hanım, bir işe alım danışmanı.'],
      [N, '“Merhaba {ad}, Fırat Ödeme’de bir operasyon pozisyonu var. Profiliniz çok uygun görünüyor. Gelecek hafta bir görüşme ayarlayabilir miyiz?”'],
      [N, 'Ece Hanım bir satır daha eklemiş: “Paylaşımınızı gördüm. Cesurdu.”', 'k3_ilan_paylas'],
      [N, 'Fırat Ödeme, Netra’nın en büyük rakibi. Ofisleri iki plaza ötede.'],
      ['yusuf', 'Fırat mı? Onların çalışanları da buraya gelir. Hep kahve içerler, hiç çay içmezler.']],
      ipucu: 'İş görüşmesi bir kapı. Ama bu kapı Netra’ya çok yakın.',
      choices: [
        { t: '“Memnuniyetle. Ne zaman uygunsanız.”', to: 'c1d', set: 'firat_evet' },
        { t: '“Teşekkürler. Önümüzdeki hafta dönebilir miyim?”', to: 'c1d', set: 'firat_sonra' }] },

    c1c: { set: 'kafe', on: ['sarp', 'yusuf'], soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Perşembe sabahı, saat dokuza on var. Kafenin kapısı açılıyor ve Sarp giriyor. Seni görünce bir an kapıda kalıyor.'],
      [N, 'Yusuf ona bakıyor, sonra sana. “Kahve mi hocam?” diye soruyor. Sarp başını sallıyor, sesi çıkmıyor.'],
      ['sarp', 'Burada olduğunu bilmiyordum. Valla bilmiyordum.'],
      ['sarp', 'İlanı gördün mü? Hakan Bey bana “yanına bir uzman alacağız” dedi. Senin yerine. Benim yanıma.'],
      [N, 'Sarp cebinden bir flaş bellek çıkarıyor, avucunda tutuyor, sonra geri koyuyor. Bir şey söyleyecek gibi oluyor, vazgeçiyor.', 'k2_iptal_sakla'],
      ['sarp', 'Sayfayı sildim. Hakan Bey sonra yanıma geldi, baktı, “Aferin,” dedi. İlk kez aferin dedi bana.', 'k2_iptal_sil'],
      [N, 'Sarp sana bakmadan kahvesini alıyor. Telefon numaranı silmiş mi diye merak ediyorsun; o da senin ne yaptığını merak ediyor gibi.', 'k2_sarp_kapat']],
      ipucu: 'Sarp hâlâ senin yerinde oturuyor. Ama orada rahat değil.',
      choices: [
        { t: '“Otur Sarp. Kahveni burada iç.”', to: 'c2', set: 'sarp_otur', guven: { sarp: +1 } },
        { t: '“Geç kalacaksın. Hakan Bey bekler.”', to: 'c2', set: 'sarp_git', guven: { sarp: -1 } }] },

    c2: { set: 'kafe', lines: [
      [N, 'Sarp karşına oturuyor. Kahvesini iki elle tutuyor, buhar yüzüne vuruyor. “Annem öğretmen,” diyor durup dururken. “Bu işi alınca bana börek yaptı.”', 'sarp_otur'],
      [N, 'Kahvesini bitirip gidiyor. Bardağın altına bir peçete sıkıştırmış: “Özür dilerim.”', 'sarp_otur'],
      [N, 'Sarp kapıdan çıkarken bir an duruyor, ama dönmüyor. Kristal Kule’ye kadar koşar adım yürüyor.', 'sarp_git'],
      [N, 'Saat öğleye yaklaşıyor. Telefonunda Deniz’in adı beliriyor.']],
      route: [['deniz_bilir', 'c2a'], ['', 'c2y']] },

    c2a: { set: 'kafe', on: ['deniz', 'yusuf'], soru: 'Deniz’in fikrine ne diyorsun?', lines: [
      [N, 'Perşembe öğlen. Deniz Ataşehir’deki ofisinden çıkıp Maslak’a gelmiş, salonun sözleşmesini çantasında getirmiş.'],
      [N, 'Sıfırıncı Kat’a girer girmez duruyor. Tavana, beyaz duvarlara, yedi dakika geri kalan saate bakıyor.'],
      ['deniz', 'Burası çok iyi olabilir. Şu duvarı açık bıraksan, şuraya bir tezgâh uzatsan... Kim işletiyor burayı?'],
      ['yusuf', 'Ben işletiyorum. Ama dükkân dayımın. Dayım da satmak istiyor, o yüzden çok uzatmayın.'],
      [N, 'Deniz çantasından kalemini çıkarıyor ve bir peçetenin arkasına kafenin planını çizmeye başlıyor. İç mimardır; boş bir duvar gördü mü dayanamaz.'],
      ['deniz', 'Sen burada her gün oturuyorsun ya. Ne düşünüyorsun?']],
      ipucu: 'Bir peçetenin arkasına çizilen plan bazen gerçek olur.',
      choices: [
        { t: '“Bence de çok iyi olabilir. Yusuf, dayın ne kadar istiyor?”', to: 'c2w', set: 'kafe_fikir', guven: { yusuf: +1, deniz: +1 } },
        { t: '“Benim önce bir işim olması lazım Deniz.”', to: 'c2w', set: 'kafe_ret' }] },

    c2y: { set: 'sokak', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Perşembe öğlen. Deniz Kristal Kule’nin önünde, elinde salonun sözleşmesi, gülerek sana el sallıyor.', 'persembe_gel'],
      [N, 'Perşembe öğlen. Deniz sana haber vermeden gelmiş; Kristal Kule’nin önünde, elinde salonun sözleşmesiyle duruyor. Sürpriz yapmak istemiş.', 'persembe_kac'],
      [N, 'Deniz’i yakalamak için caddenin karşısından koşuyorsun. Takım elbisenin ceketi ter içinde.', '!persembe_kac'],
      [N, 'Telefonun titriyor. Deniz’den mesaj var: “Lobideyim! Kartını unuttum de, beni yukarı çıkar, masanı göreyim.”', 'persembe_kac'],
      ['deniz', 'Hadi yukarı çıkalım, masanı bir göreyim. Altı yıldır bir kez bile görmedim.'],
      [N, 'Turnikenin başında gündüz güvenliği Şükrü Abi duruyor. Salı sabahı kartının kırmızı yandığını o görmüştü.'],
      [N, 'Şükrü Abi Deniz’e, sonra sana bakıyor. Hiç belli etmeden turnikenin önüne geçiyor: “Kart sistemi bugün arızalı hanımefendi.” Sana zaman kazandırıyor; ama ne kadar?'],
      [N, 'Deniz sözleşmeyi uzatıyor, bir yandan da turnikeye doğru yürüyor.']],
      ipucu: 'Bu yalan bugün biter ya da bir hafta daha büyür. Büyürse, başkası anlatır.',
      choices: [
        { t: 'Deniz’in kolunu tut. “Burada değil. Gel, sana bir şey anlatacağım.”', to: 'c2i', set: ['itiraf3', 'deniz_bilir'] },
        { t: '“Toplantı odaları dolu. Gel, karşıda çok iyi bir kafe var.”', to: 'c2k', set: 'yalan_inat', guven: { deniz: -1 } }] },

    c2i: { set: 'kafe', on: ['deniz', 'yusuf'], lines: [
      [N, 'Sıfırıncı Kat’ın en arka masasında her şeyi anlatıyorsun. Pazartesi sabahını, takım elbiseyi, salıyı, bu sabahı.'],
      [N, 'Kumbaradan para çektiğini de söylüyorsun. Deniz bunu duyunca gözlerini kapatıp bir süre öyle kalıyor.', 'kumbara_gizli'],
      ['deniz', 'İki gün. İki gündür her sabah takım elbise giyip buraya mı geliyorsun?'],
      [N, '“Üç,” diyorsun. “Bugünü de sayarsan.”'],
      ['deniz', 'Salonun sözleşmesi çantamda duruyor. Bunu imzalatmaya geldim. Sen bana yalan söylerken ben avize seçiyordum.'],
      [N, 'Yusuf iki çay getiriyor, bir şey sormadan geri çekiliyor. Deniz çayına dokunmuyor, ama kalkıp gitmiyor da.'],
      ['deniz', 'Bir daha olmayacak. Söz ver.']],
      next: 'c2w' },

    c2k: { set: 'kafe', on: ['deniz', 'yusuf'], lines: [
      [N, 'Deniz’i Sıfırıncı Kat’a götürüyorsun. Kapıdan girer girmez Yusuf sesleniyor: “Hocam, sabahki masanız boş!”'],
      [N, 'Deniz sana bakıyor. “Sabahki masa mı?” diye soruyor. “Toplantıdan önce buraya uğruyorum,” diyorsun. Yusuf bir şey anlamış gibi tezgâha dönüyor.'],
      ['deniz', 'Neyse. Şu sözleşmeyi imzala, ben dönmeden salona yollayayım.'],
      [N, 'İmzalıyorsun. Kalem senin değil, kafenin; sapında bir kaktüs çıkartması var.'],
      [N, 'Deniz kalkarken “Bir dahakine yukarı çıkacağız ama, söz,” diyor. Arkasından bakarken bu yalanın daha ne kadar dayanacağını düşünüyorsun.']],
      next: 'c2w' },

    c3: { set: 'avukat_burosu', on: ['nermin'], soru: 'Nermin Hanım’a ne diyorsun?', lines: [
      [N, 'Beşinci katın koridoru nane kokuyor. Kapıdaki pirinç tabelada “Av. Nermin Tok” yazıyor.'],
      [N, 'Avukat Nermin Tok altmışına yakın, kısa gri saçlı bir kadın. Gözlüğü boynunda bir zincire takılı. Seni kapıda karşılamıyor, masasından başıyla oturmanı işaret ediyor.'],
      [N, '“Lahmacunlarımı siz mi getirdiniz?” diyor, dizindeki toza bakarak. “Asansör yine durdu demek. Yarısı sizin.”', 'lahmacun_tasi'],
      [N, 'On iki dakika gecikmişsin. Nermin Hanım saatine bakıyor ama bir şey demiyor; lahmacununu kuryenin elinden alıp kenara koyuyor.', 'asansor_bekle'],
      ['nermin', 'Deniz Hanım’ın mimarının kardeşi aradı, sizi o yolladı. Oturun. Ne kadar çalıştınız orada?', 'deniz_bilir'],
      ['nermin', 'Yusuf diye bir çocuk aradı, eski bir müşterimin yeğeniymiş. Sizi o yolladı. Oturun. Ne kadar çalıştınız orada?', '!deniz_bilir'],
      [N, '“Altı yıl dört ay,” diyorsun. “Şirkette üç yüz kişiden fazla çalışıyor.”'],
      ['nermin', 'Otuzdan fazla çalışan, altı aydan fazla kıdem. Demek işe iade davası açabilirsiniz. Önce zorunlu arabulucuya gideceğiz; fesihten itibaren bir ay süremiz var.'],
      ['nermin', 'Benim ücretim, kazandığınızın yüzde on beşi. Kazanamazsak bir şey ödemezsiniz. Şimdi anlatın. Baştan, sırayla.']],
      ipucu: 'Nermin Hanım lafı dolandırmayı sevmez.',
      choices: [
        { t: 'Anlatmaya başla.', to: 'g3sira', set: 'nermin_anlat' },
        { t: '“Önce bir şey sorayım: kazanır mıyız?”', to: 'g3sira', set: 'nermin_sor' }] },

    g3sira: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'Kazanır mıyız diye soran müvekkile “bilmem” derim. Bilen avukat yalancıdır. Anlatın.', 'nermin_sor'],
      [N, 'Nermin Hanım bir kâğıt çekip ortadan ikiye katlıyor. “Tarihler,” diyor. “Önce hangisi oldu?”']],
      ipucu: 'Önce sen bir soru sordun. Cevabı gelmedi. Sonra onlar sana bir şey dedi.',
      oyun: { tur: 'sira', soru: 'Olanları Nermin Hanım’a sırayla anlat.', hata: 3, kartlar: [
        '12 Eylül: iptallerin prime dahil olup olmadığını sordun',
        'Hakan Bey: “Yüz yüze konuşalım.” O konuşma hiç olmadı',
        '2 Kasım: pozisyonun kaldırıldı',
        '4 Kasım: Netra aynı pozisyona ilan açtı'] },
      choices: [
        { t: 'Sıra doğru.', to: 'g3kanit', sonuc: 'dogru', set: 'g3_sira_tam', adim: 'm3_koz.sira' },
        { t: 'Biraz karıştı.', to: 'g3kanit', set: 'g3_sira_karisik' }] },

    g3kanit: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'Güzel. Sırayı bilen müvekkil işin yarısını yapmıştır.', 'g3_sira_tam'],
      ['nermin', 'Karışık ama olur. Ben bunu düzeltirim, siz düzeltmeyin.', 'g3_sira_karisik'],
      [N, 'Bir nane şekeri alıp kâğıdını yavaşça açıyor. Ağzına atmıyor, avucunda tutuyor.'],
      ['nermin', 'Şimdi bana elinizdeki en güçlü şeyi gösterin. Bir tane. En güçlüsü.']],
      ipucu: 'Onların yazdığı kâğıt değil, seni haklı çıkaran kâğıt.',
      oyun: { tur: 'kanit', kim: 'nermin', soru: 'Nermin Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'ilan', delil: 'ilan', sonuc: 'dogru', tepki: 'Nermin Hanım ilanı iki kez okuyor. “Kaldırılan pozisyona iki gün sonra ilan. Bu, yeniden yapılanma savunmasını yıkar.”' },
        { id: 'mail', delil: 'soru_maili', sonuc: 'dogru', tepki: '“Sorunuzu sormuşsunuz, cevap gelmemiş, sonra siz gitmişsiniz. Bunu hâkim de okur.”' },
        { id: 'iptal', delil: 'iptal', sonuc: 'dogru', tepki: '“Kırk birde otuz sekiz. Bu, neden sizin seçildiğinizi açıklıyor olabilir.”' },
        { id: 'fesih', delil: 'fesih', sonuc: 'yanlis', tepki: '“Bu onların kâğıdı. Bunu ben zaten okudum, bana kendi kâğıdınızı gösterin.”' },
        { id: 'kaktus', ad: 'Bütçe’nin fotoğrafı', t: 'Telefonundaki kaktüs fotoğrafı.', sonuc: 'komik', tepki: 'Nermin Hanım fotoğrafa uzun uzun bakıyor. “Güzel kaktüs. Mahkemede işe yaramaz.”' }] },
      choices: [
        { t: 'Doğru kâğıdı gösterdin.', to: 'c3b', sonuc: 'dogru', set: 'g3_kanit', adim: 'm3_koz.kanit' },
        { t: 'Nermin Hanım başka bir şey bekliyordu.', to: 'c3b', set: 'g3_kanit_yok' }] },

    c3b: { set: 'avukat_burosu', on: ['nermin'], soru: 'Nermin Hanım’a ne istediğini söylüyorsun?', lines: [
      [N, 'Nermin Hanım sonunda nane şekerini ağzına atıyor. Sigarayı yedi yıl önce bırakmış; şekeri ondan beri bırakamamış.'],
      ['nermin', 'Pazartesi bir ikale teklifi önünüze koydular, değil mi? İki maaş, gizlilik, karşılıklı ibra.'],
      ['nermin', 'İmzalarsanız rahatlarsınız, ama bir daha bu konuyu açamazsınız. Sus payı alacaksanız, bari pahalı susun.'],
      [N, '“Peki imzalamazsam?” diye soruyorsun.'],
      ['nermin', 'O zaman ya işinize geri dönmek için ya da hakkınız olanı almak için uğraşırız. İkisi ayrı yollar. Hangisini istiyorsunuz?']],
      ipucu: 'Geri dönmek de, hakkını alıp gitmek de bir zafer. Ama masada başka cümleler kurdurur.',
      choices: [
        { t: '“İşimi geri istiyorum. Haksızlık olduğu yazılsın.”', to: 'c3c', set: 'strateji_iade' },
        { t: '“Geri dönmem. Hakkımı alıp çıkmak istiyorum.”', to: 'c3c', set: 'strateji_para' }] },

    c3e: { set: 'sokak', soru: 'Eda’ya avukatı söylüyor musun?', lines: [
      [N, 'Şişli’den metroya yürürken Eda arıyor. Sesi fısıltı; hâlâ ofiste, merdiven boşluğundan konuşuyor.'],
      [N, '“Hakan bugün IT’yi odasına çağırdı,” diyor. “Senin gönderdiğin mailleri sordu. Tuna Bey ağzını açmamış ama yüzünden belli.”', 'k1_dosya_mail'],
      [N, '“Hakan bugün Burcu’ya seni sordu,” diyor. “Eşyalarını kim topladı, masanda bir şey kaldı mı diye.”', '!k1_dosya_mail'],
      [N, '“Bir de bordroya baktım,” diye ekliyor. “Son altı yılın değerlendirmeleri: hepsi beklentinin üstünde. Performans dedikleri yalan.”', 'eda_arastir'],
      [N, '“Bu arada Ayla Hanım herkese seni kafede gördüğünü anlattı. Hakan’ın da kulağına gitmiştir.”'],
      [N, '“Sen ne yapıyorsun? Bir avukata falan gittin mi?” Eda’nın sesi merdiven boşluğunda yankılanıyor; birisi duyabilir.']],
      ipucu: 'Eda’ya söylediğin her şey bir merdiven boşluğunda yankılanabilir.',
      choices: [
        { t: '“Gittim. Nermin Tok. Kimseye söyleme.”', to: 'c4', set: 'eda_nermin', guven: { eda: +1 } },
        { t: '“Telefonda olmaz Eda. Yarın kafede anlatırım.”', to: 'c4', set: 'eda_nermin_yok' }] },

    c4: { set: 'ev', mood: 'gece', soru: 'Annene söylüyor musun?', lines: [
      [N, 'Nermin Hanım kapıda iki şey tembihlemişti: “Hiçbir şey imzalamayın. Eski patronunuzla da telefonda konuşmayın.”'],
      [N, 'Eve vardığında saat sekize iki var. Telefonu elinde tutuyorsun, çünkü annen tam sekizde arayacak.'],
      [N, 'Tam sekizde çalıyor. Annen Bursa’dan; arkada babanın televizyonu, ocakta bir tencere.'],
      ['anne', 'Kuzum, bu hafta hep kısa konuştun benimle. Bir şey mi var? Sesinden anlarım ben, saklama.'],
      [N, 'Annen her şeyi babana anlatır, babanın sessizliği de her şeyi teyzene anlatır. Teyzenin kızı Selin bu pazartesi müdür yardımcısı oldu.'],
      ['anne', 'Bak, gelecek hafta İstanbul’a gelmeyi düşünüyorum. Çapa’da göz kontrolüm var zaten. Size de uğrarım.']],
      ipucu: 'Annen gelecek hafta kapına gelecek. Ya bilerek gelir ya da gelince öğrenir.',
      choices: [
        { t: '“Anne, işten çıkarıldım. Ama iyiyim, bir avukat buldum.”', to: 'c5', set: ['k3_anne_soyle', 'anne_bilir'], guven: { anne: +1 },
          buyuk: 'Annen artık biliyor. İstanbul’a bilerek gelecek.' },
        { t: '“Bir şey yok anne, iş yoğun. Gel tabii, bekliyorum.”', to: 'c5', set: 'k3_anne_sakla',
          buyuk: 'Annene söylemedin. Kapına geldiğinde ne göreceğini bilmiyor.' }] },

    c5: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonun öbür ucunda uzun bir sessizlik oluyor. Sonra annen babanı çağırıyor: “Bey, gel buraya.”', 'k3_anne_soyle'],
      ['anne', 'Bak kuzum, bizim için sen bir işten büyüksün. Ben çarşamba geliyorum. Tarhana da getiririm, sen bana karşı çıkma.', 'k3_anne_soyle'],
      [N, 'Annen sevinçle göz kontrolünü, teyzenin de geleceğini anlatıyor. “Selin’e de bir uğrarız,” diyor. Telefonu kapattığında elin terlemiş.', 'k3_anne_sakla'],
      [N, 'Yusuf’tan bir mesaj: “Değerlemeci raporu dayıma yollamış. Sizin tabloyu da eklemiş.”', 'degerleme_tablo'],
      [N, 'Yusuf’tan bir mesaj: “Fotoğrafçı sizi de çekmiş hocam. Dayım ‘Bu kim, müşteri mi?’ dedi. ‘Müdavim,’ dedim.”', 'degerleme_oyun'],
      [N, 'Yusuf o akşam kepengi her zamankinden erken indirmiş. Bir şey yazmıyor.', 'degerleme_karisma'],
      [N, 'Gece on bir buçukta telefon bir kez daha çalıyor. Ekranda kayıtlı bir isim var: Hakan Bey.'],
      ['hakan', '{ad}, geç saatte kusura bakma. Cumartesi sabah onda Beşiktaş iskelesinde olur musun? Vapurda bir çay içeriz, ikimiz.'],
      ['hakan', 'O paylaşımı da kaldırırsan iyi olur bu arada. Kimseye faydası yok.', 'k3_ilan_paylas'],
      ['hakan', 'Bir de... Avukatlarla uğraşma. Masraf, zaman, sinir. Biz bunu aramızda hallederiz.'],
      [N, 'Ekranın ışığı mutfağı aydınlatıyor. Deniz yatak odasının kapısından bakıyor ama bir şey sormuyor.'],
      [N, 'Telefonu kapatıyorsun. Nermin Hanım’ın bürosundan çıkalı beş saat olmuş. Hakan Bey avukattan nasıl haberdar oldu?'],
      [N, 'Eda’ya söylemiştin. Merdiven boşluğunda. Eda bunu kimseye anlatmaz; ama o merdivenden başkaları da iner.', 'eda_nermin'],
      [N, 'Kimseye söylemedin. Demek Hakan Bey bir tahmin yürütüyor.', 'eda_nermin_yok'],
      [N, 'Bir de Tuna Bey’e yazdığın cevap var: “Avukatımla görüşmeden imzalamam.” O cümle salıdan beri Netra’da dolaşıyor olmalı.', 'beyan_yok'],
      [N, 'İmzaladığın beyan aklına geliyor. Hakan Bey bir yandan senden imza alıyor, bir yandan da avukatını soruyor.', 'beyan_imza'],
      [N, 'Sonra telefonundaki takvime bakıyorsun. Sabah aldığın randevu orada duruyor: “Nermin Tok, 17.00, Şişli.” Takvimin hâlâ Netra hesabına bağlı.', 'numara_ara'],
      [N, 'Hesabı telefondan siliyorsun. Ekranda “Eşitleme durduruldu” yazıyor. Üç gün geç kaldın; Eda’dan şüphelenmene gerek yokmuş.', 'numara_ara'],
      [N, 'Nermin Hanım’ın çekmecesindeki sarı not aklına geliyor. Arayan her kimse, oraya gideceğini senden önce biliyordu.', 'numara_birak']],
      son: true, gelecek: 'Cumartesi sabah onda, Beşiktaş vapurunda Hakan Bey seni bekleyecek.' },

    // ---- genişletme (2026-12): Nevzat Bey'in mülakatı, değerleme, asansör, santralin araması
    c1d: { set: 'kafe', on: ['yusuf'], soru: 'Nevzat Bey’e yardım ediyor musun?', lines: [
      [N, 'Akşamüstü kafe boşalırken Nevzat Bey her zamanki masasına oturuyor. Bugün gazetesi yok; önünde eski, kalın bir dizüstü bilgisayar var.'],
      [N, '“Eşimle konuştum,” diyor sen sormadan. “Uzun uzun. Takım elbiseyi yine giyiyorum ama. Alışkanlık.”'],
      [N, '“Yarın bir lojistik firmasında mülakatım var,” diyor. “İlanda ileri düzey Excel yazıyor. Otuz yıl rakam okudum ama tabloları hep gençler yaptı.”'],
      [N, 'Ekranı sana çeviriyor. Boş bir sayfa, sol üstte yanıp sönen imleç.']],
      ipucu: 'Bir saatin var. Nevzat Bey’e verirsen başka bir şeye vermezsin; ama bazı saatler geri döner.',
      choices: [
        { t: 'Yanına otur. “Pivot tablo. Bir saatte öğrenirsiniz.”', to: 'c1e', set: 'nevzat_ders' },
        { t: '“Size üç kısayol yazayım, gerisini mülakatta idare edersiniz.”', to: 'c1e', set: 'nevzat_kisayol' },
        { t: '“Bugün olmaz Nevzat Bey, kafam çok dolu.”', to: 'c1e', set: 'nevzat_ders_yok' }] },

    c1e: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Bir saat değil, iki saat sürüyor. Nevzat Bey her yeni adımda gözlüğünü çıkarıp siliyor, sonra yeniden takıyor.', 'nevzat_ders'],
      [N, 'Sonunda ekranda kendi şubesinin eski rakamları düzgün bir tablo oluyor. “Otuz yıl,” diyor, “bunu bilmeden müdür olmuşum.” Hesabını da seninkini de o ödüyor.', 'nevzat_ders'],
      [N, 'Bir peçeteye üç kısayol yazıyorsun. Nevzat Bey peçeteyi katlayıp ceketinin iç cebine koyuyor. “Ezberlerim,” diyor, pek emin olmayan bir sesle.', 'nevzat_kisayol'],
      [N, 'Nevzat Bey başını sallıyor ve bilgisayarı kapatıyor. Yusuf ona bir çay daha götürüyor; Nevzat Bey bu kez hesabı istiyor.', 'nevzat_ders_yok'],
      ['yusuf', 'Hocam, yarın sabah ilk çay benden. Kimseye söylemeyin, dayım duymasın.', 'nevzat_ders'],
      [N, 'Yusuf bardakları dizerken ikinizi izliyor. Nevzat Bey’in masasına bir tabak kurabiye bırakıyor.'],
      [N, 'Kafenin saati altıyı gösteriyor, yani altıyı yedi geçiyor. Yusuf kepengi yarıya indiriyor.']],
      next: 'c1c' },

    c2w: { set: 'kafe', on: ['yusuf'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Deniz öğle arasının sonunda Ataşehir’e dönüyor. Saat ikiyi beş geçe kafenin kapısı yeniden açılıyor.'],
      [N, 'Bej trençkotlu adam yine gelmiş, bu sefer yanında bir fotoğrafçıyla.'],
      [N, 'Yusuf tezgâhın arkasında hazır bekliyor. Dün gece dayısıyla bir saat telefonda konuşmuş; gözlerinin altı mor.', 'degerleme_soyle'],
      [N, 'Yusuf adamı görünce elindeki fincanı bırakıyor. “Siz kimsiniz?” diye soruyor. Adam kartını uzatıyor; Yusuf okurken gözü sana kayıyor.', '!degerleme_soyle'],
      [N, 'Adam ölçüm yaparken fotoğrafçı boş masaları çekiyor. “Müşteri potansiyeli düşük,” diye mırıldanıp defterine bir şey yazıyor.'],
      ['yusuf', 'Hocam, şu bilgisayarı açıp oturur musunuz? Bari dolu görünsün.']],
      ipucu: 'Bu kâğıt bir gün Rıza Bey’in masasına gidecek. Üstünde ne yazacağı biraz da sana bağlı.',
      choices: [
        { t: 'Yusuf’un tablosunu adama göster. “Kâr küçük ama her ay düzenli.”', to: 'c2w2', set: 'degerleme_tablo', if: 'yusuf_hesap' },
        { t: 'Bilgisayarı aç, telefonda yüksek sesle toplantı yapıyormuş gibi konuş.', to: 'c2w2', set: 'degerleme_oyun' },
        { t: 'Karışma. Bu Yusuf’la dayısının işi.', to: 'c2w2', set: 'degerleme_karisma' }] },

    c2w2: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Adam tabloya kaşlarını kaldırarak bakıyor. “Bunu kim hazırladı?” diye soruyor. Yusuf seni gösteriyor. Adam defterine bir satır daha yazıyor; bu sefer sesli okumuyor.', 'degerleme_tablo'],
      [N, '“Evet, Hollanda’yla da konuştum, rakamlar çok iyi,” diyorsun boş telefona. Fotoğrafçı seni de kadraja alıyor. Yusuf tezgâhın arkasına eğilip gülmemek için dudağını ısırıyor.', 'degerleme_oyun'],
      [N, 'Çayını alıp en arka masaya geçiyorsun. Adam yarım saatte işini bitirip çıkıyor. Yusuf kapıyı arkasından kapatıyor ve bir süre camın önünde öyle duruyor.', 'degerleme_karisma'],
      ['yusuf', 'Dayım ne der bilmiyorum. Ama sizin tablo onun bildiği her şeyden düzgün.', 'degerleme_tablo'],
      [N, 'Saat dördü yirmi geçiyor. Beşte Şişli’de olman lazım.']],
      next: 'c2z' },

    c2z: { set: 'avukat_burosu', soru: 'Ne yapıyorsun?', lines: [
      [N, 'Şişli’deki binanın kafesli asansörü dördüncü katla beşincinin arasında sarsılıp duruyor. Işık bir kez yanıp sönüyor.'],
      [N, 'Yanında bir kurye var, elinde folyoya sarılı iki lahmacun ve bir ayran. Fişte “Tok Hukuk, kat 5” yazıyor.'],
      [N, 'Kurye alarm düğmesine iki kez basıyor, hiçbir şey olmuyor. “Burası hep böyle,” diyor. “Kapıyı zorlarsan bir buçuk metre tırmanırsın.”'],
      [N, 'Randevuna üç dakika var. Kafesin arasından beşinci katın mermer döşemesi tam göz hizanda görünüyor.']],
      ipucu: 'İlk izlenim bazen bir dosyadan, bazen bir lahmacundan olur.',
      choices: [
        { t: 'Kafes kapıyı zorla, yukarı tırman. Lahmacunları da al.', to: 'c3', set: 'lahmacun_tasi' },
        { t: 'Bekle. Kurye kapıcıyı arasın.', to: 'c3', set: 'asansor_bekle' }] },

    c3c: { set: 'avukat_burosu', on: ['nermin'], soru: 'Numarayı ne yapıyorsun?', lines: [
      [N, 'Kapı tıklatılıyor. Sekreter başını uzatıyor: “Nermin Hanım, öğleden sonra arayan numara yine aradı. Yine isim vermedi.”'],
      [N, '“Ne soruyor?” diyor Nermin Hanım. Sekreter sana bakıyor. “{ad} isimli birinin bugün randevusu var mı, diye.”'],
      [N, 'Nermin Hanım nane şekerini dişlerinin arasında kırıyor. “Size kimseye söylemeyin diyecektim,” diyor. “Birisi zaten öğrenmiş.”'],
      [N, 'Sekreterin elinde numaranın yazılı olduğu sarı bir not kâğıdı var.']],
      ipucu: 'Arayanı bilmek bir şeyi değiştirmez. Ama kimden şüphelendiğini değiştirir.',
      choices: [
        { t: 'Notu al, numarayı hemen ara.', to: 'c3d', set: 'numara_ara' },
        { t: '“Kimseye bir şey söylemeyin. Arayan yine arasın.”', to: 'c3d', set: 'numara_birak' }] },

    c3d: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Numara iki kez çalıyor, sonra kayıtlı bir ses açılıyor: “Netra Ödeme Sistemleri’ne hoş geldiniz. Bağlanmak istediğiniz dahili numarayı tuşlayınız.”', 'numara_ara'],
      [N, 'Telefonu kapatıyorsun. Nermin Hanım kaşlarını kaldırıyor. “Eski işyeriniz,” diyor. “Sizi çok özlemişler.”', 'numara_ara'],
      [N, 'Sekreter notu masanın kenarına bırakıp çıkıyor. Nermin Hanım kâğıdı çekmecesine koyuyor. “Merak eden merak etsin,” diyor.', 'numara_birak'],
      ['nermin', 'Bundan sonra randevularınızı kimseye yazmayın. Hiçbir yere.']],
      next: 'c3e' }
  }
};
