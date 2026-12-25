import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 5: "Mülakatta Kırk Dakika" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: ev, sokak (metro), ofis (Fırat Ödeme, 20. kat), kafe.
// Okunan: k3_anne_soyle / k3_anne_sakla, k3_ilan_paylas, k4_dugun_*, k4_kayit_ac, kafe_fikir, yusuf_hesap, yusuf_bilir, eda_arastir, k2_sarp_kapat, koruma_bahane.
// Büyük kararlar: k5_ref_eda / k5_ref_hakan / k5_ref_yok · k5_ortak_evet / k5_ortak_dusun / k5_ortak_hayir
// Öteki bayraklar: anne_bilir (anne_itiraf5), anne_yalan5, bilezik_al / bilezik_ret / bilezik_borc, g5_prova, vaka_durust.
// Mini oyunlar: g5sohbet (sohbet), e4 (süreli). Görev m5_is.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Vapurda Hakan Bey’i gizlice kaydettin.', 'k4_kayit_ac'],
    ['Deniz yalanı Netra’nın santralinden öğrendi.', 'koruma_bahane'],
    ['Deniz’le düğünü ertelediniz.', 'k4_dugun_ertele'],
    ['Deniz’le düğünü küçülttünüz; tarih aynı, avize yok.', 'k4_dugun_kucuk'],
    ['Düğün yerinde: on dört Haziran, avizeli salon.', 'k4_dugun_ayni'],
    ['Hakan Bey üç maaş ve bir telefon teklif etti. Karşılığında susmanı istiyor.']],
  gorevler: [
    { id: 'm5_is', ad: 'Kırk dakikayı kazan', alt: 'Fırat Ödeme’de kırk dakikan var. Hazırlıklı gir, dürüst çık.',
      adimlar: [{ id: 'prova', ad: 'Deniz’le prova yap' }, { id: 'vaka', ad: 'Selim Bey’in vakasını çöz' }, { id: 'ref', ad: 'Bir referans ver' }], gerek: 2,
      odul: { not: 'Pınar Hanım not defterine bir yıldız çizdi.' } }],
  nodes: {
    g5soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Masada bin iki yüz satırlık bir tablo açık. Rakamlar ekranın aşağısına doğru akıp gidiyor.'],
      [N, 'Kel, gözlüklü bir adam saatine bakıyor. “Kırk dakikanız var,” diyor. “Bu tabloda bir şey yanlış. Bulun.”']],
      next: 'e0' },

    e0: { route: [['k3_anne_soyle', 'e0a'], ['', 'e0y']] },

    e0a: { set: 'ev', bolum: 'Bölüm 5 · Mülakatta Kırk Dakika', on: ['anne'], soru: 'Nazar boncuğunu takıyor musun?', lines: [
      [N, 'Çarşamba, sabah altı buçuk. Annen beşte Bursa otobüsünden inip gelmiş; şimdi salonda ütü masasının başında, senin gömleğini ütülüyor.'],
      [N, 'Ocakta tarhana kaynıyor. Ev Bursa’daki mutfağınız gibi kokuyor.'],
      ['anne', 'Kalk kuzum, kalk. Mülakata aç gidilmez. Gömleğin hazır, yakasını iki kere bastırdım.'],
      [N, 'Annen çantasından katlanmış bir kâğıt çıkarıp uzatıyor. Babanın el yazısı: “Kötü yerden kurtuldun. Hadi.”'],
      [N, 'Baban hiçbir zaman “iyi geceler” demez, “hadi” der. Telefonu kapatırken de, kapıdan çıkarken de.'],
      ['anne', 'Bir de bunu tak. Mavi boncuk. Ceketin içine, kimse görmez.']],
      ipucu: 'Annen sana bir boncuk veriyor. Asıl verdiği şey başka.',
      choices: [
        { t: 'Boncuğu yakanın içine iğnele.', to: 'e0c', set: 'nazar_tak', guven: { anne: +1 } },
        { t: '“Anne, ben bunlara inanmıyorum.” Ama cebine koy.', to: 'e0c', set: 'nazar_cep' }] },

    e0y: { set: 'ev', bolum: 'Bölüm 5 · Mülakatta Kırk Dakika', on: ['anne'], soru: 'Annene ne diyorsun?', lines: [
      [N, 'Çarşamba, sabah altı buçuk. Kapı zili çalıyor. Kapıda annen ve teyzen, ellerinde poşetler.'],
      ['anne', 'Erkenden geldik, Çapa’daki randevu dokuzda. Seni de işe gitmeden bir göreyim dedim.'],
      [N, 'Teyzen içeri girer girmez mutfak masasına oturuyor. Masada Burcu Hanım’ın kâğıtları duruyor, en üstte büyük harflerle: FESİH BİLDİRİMİ.'],
      [N, 'Annen gözlüğünü takıp kâğıdı okuyor. Teyzen bir şey anlamamış, Selin’in yeni arabasını anlatıyor.'],
      ['anne', 'Bu ne kuzum? “Pozisyonunuz kaldırılmıştır.” Bu senin adın değil mi?']],
      ipucu: 'Annen kâğıdı okudu bile. Şimdi soru, ona yalan söyleyip söylemeyeceğin.',
      choices: [
        { t: '“Evet anne. Geçen hafta çıkarıldım. Söyleyemedim.”', to: 'e0b', set: ['anne_itiraf5', 'anne_bilir'] },
        { t: '“Bir arkadaşın kâğıdı anne. Ona yardım ediyorum.”', to: 'e0b', set: 'anne_yalan5', guven: { anne: -1 } }] },

    e0b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen kâğıdı katlayıp masaya bırakıyor. Teyzen o sırada susuyor; ilk kez sözünün ortasında susuyor.', 'anne_itiraf5'],
      ['anne', 'Bir hafta. Bir hafta ben her akşam aradım, sen bana iyiyim dedin.', 'anne_itiraf5'],
      [N, 'Sonra kalkıp ocağın altını yakıyor. “Mülakata aç gidilmez,” diyor. Sesi titriyor ama elleri hiç titremiyor.', 'anne_itiraf5'],
      [N, 'Annen başını sallıyor. Kâğıdı yerine koyuyor, ama sen gömleğini giyerken mutfaktan teyzenle fısıldaştığını duyuyorsun.', 'anne_yalan5'],
      [N, 'Teyzen kapıdan çıkarken “Selin’in bankada yer açılır belki,” diyor. Annen onu kolundan çekiyor.', 'anne_yalan5']],
      next: 'e0c' },

    e1: { set: 'sokak', lines: [
      [N, 'Metroda Deniz yanında. Ataşehir’e dönmeden seni Maslak’a kadar bırakmaya gelmiş.'],
      [N, 'Deniz pazar günkü kasayı anlatıp duruyor. “Yusuf’un rafları felaket,” diyor. “Bir gün o kafeyi baştan dizeceğim.”', 'deniz_kasa'],
      [N, 'Merdivende annenin Cevdet Bey’e akşam çayı sözü verdiğini duymuştun. Bu akşam sofrada bir tabak fazla olacak.', 'annen_cevdet'],
      [N, 'Deniz telefonunu çıkarıp yazmaya başlıyor, sanki yanında değilmişsin gibi. “Ben Pınar Hanım’ım,” diye yazıyor. “Hazırlan.”']],
      ipucu: 'Asıl soru “neden ayrıldınız” olacak. Deniz bunu biliyor.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz, Pınar Hanım’ı oynuyor.', akis: [
        ['deniz', 'Merhaba, hoş geldiniz. Netra’dan neden ayrıldınız?'],
        { secenek: [
          { t: 'Pozisyonum kaldırıldı. İki gün sonra aynı pozisyona ilan açıldı.', y: 1, cevap: [['deniz', 'net. ama sinirli değilsin. güzel']] },
          { t: 'Yeni bir meydan okuma arıyordum.', y: -1, cevap: [['deniz', 'yalan söylediğinde sol kaşın kalkıyor biliyor musun']] },
          { t: 'Yönetimle anlaşamadık.', y: 0, cevap: [['deniz', 'olabilir ama hemen “neden” diye sorar']] }] },
        ['deniz', 'Peki maaş beklentiniz nedir?'],
        { secenek: [
          { t: 'Netra’dakinden biraz fazlası.', y: 1, cevap: [['deniz', 'işte bu. kendini ucuza satma']] },
          { t: 'Ne verirseniz.', y: -1, cevap: [['deniz', 'asla bunu deme. asla']] }] },
        ['deniz', 'tamam pınar hanım bitti. ben deniz. seni seviyorum. git kazan']] },
      choices: [
        { t: 'Prova iyi geçti.', to: 'e1l', sonuc: 'iyi', set: 'g5_prova', guven: { deniz: +1 }, adim: 'm5_is.prova' },
        { t: 'Prova biraz aksadı.', to: 'e1l', set: 'g5_prova_kotu' }] },

    e2: { set: 'ofis', on: ['pinar'], soru: 'Neden ayrıldığını nasıl anlatıyorsun?', lines: [
      [N, 'Lobide Kaan’ın elindeki yeni çıktı hâlâ sıcak. Seni görünce iki başparmağını birden kaldırıyor.', 'kaan_yardim'],
      [N, 'Fırat Ödeme’nin binası yirmi katlı, Kristal Kule’den on iki kat alçak. İçerisi daha az cam, daha çok bitki.'],
      [N, 'Toplantı odasının adı “Fırat”. Pınar Hanım kırmızı çerçeveli gözlüğünü düzeltip önüne bir tabak kurabiye itiyor.'],
      ['pinar', 'Ev yapımı, ben yaptım. Mülakatta kimse yemez ama ben yine de getiririm. Hoş geldiniz.'],
      ['pinar', 'Paylaşımınızı gördüm. Cesurdu. Bizim de bir yönetim kurulumuz var ama, onu da söyleyeyim.', 'k3_ilan_paylas'],
      ['pinar', 'Netra’dan neden ayrıldınız?'],
      [N, 'Deniz’in sesi kulağında: kendini ucuza satma.', 'g5_prova']],
      ipucu: 'Pınar Hanım yalanı anlar. Netra’yı kötülemeyi de sevmez.',
      choices: [
        { t: '“Pozisyonum kaldırıldı dediler. İki gün sonra aynı pozisyona ilan açtılar.”', to: 'e3', set: 'mulakat_durust' },
        { t: '“Yeni bir meydan okuma arıyordum.”', to: 'e3', set: 'mulakat_klise' },
        { t: '“Netra’nın yönetimi çürük. Size de anlatırım.”', to: 'e3', set: 'mulakat_kotule' }] },

    e3: { set: 'ofis', on: ['pinar'], soru: 'Selim Bey’e ne diyorsun?', lines: [
      ['pinar', 'Teşekkür ederim. Bunu söyleyebilmek kolay değil.', 'mulakat_durust'],
      ['pinar', 'Herkes öyle diyor. Neyse.', 'mulakat_klise'],
      [N, 'Pınar Hanım not defterini kapatıyor. “Burada eski işvereni kötüleyene güvenmezler,” diyor, ama sesi kızgın değil.', 'mulakat_kotule'],
      [N, 'Kapı açılıyor ve kel, gözlüklü bir adam giriyor. Operasyon direktörü Selim Bey. Bilgisayarını önüne çeviriyor.'],
      [N, 'Ekranda bin iki yüz satırlık bir işlem tablosu var. Selim Bey “Kırk dakika,” diyor ve oturuyor. Başka bir şey söylemiyor.'],
      [N, 'Otuz beşinci dakikada buluyorsun: aynı işlem iki ayrı saatte iki kez kaydedilmiş. Toplamı yüzde dört şişiriyor.'],
      [N, 'Selim Bey ilk kez kalemini bırakıyor. “Ne diyorsunuz? Bunu biri bilerek mi yapmış?”']],
      ipucu: 'Selim Bey kimi suçlayacağını değil, nasıl düşündüğünü merak ediyor.',
      choices: [
        { t: '“Sistem hatası gibi duruyor. Ama kim onaylamış, ona bakarım.”', to: 'e4', set: 'vaka_durust', adim: 'm5_is.vaka' },
        { t: '“Biri bunu bilerek yapmış. Netra’da da aynısını gördüm.”', to: 'e4', set: 'vaka_supheli' }] },

    e4: { set: 'ofis', on: ['pinar'], sure: 10, soru: 'Maaş beklentin ne?', lines: [
      [N, 'Selim Bey başını sallıyor. “Önce onay zinciri, sonra kişi. Doğru sıra,” diyor ve çıkıyor.', 'vaka_durust'],
      [N, 'Selim Bey bir süre sana bakıyor. “Burası Netra değil,” diyor ve çıkıyor. Kapıyı açık bırakıyor.', 'vaka_supheli'],
      ['pinar', 'Son bir soru. Maaş beklentiniz nedir?']],
      ipucu: 'Yüksek söylersen pazarlık başlar. Düşük söylersen pazarlık biter.',
      choices: [
        { t: '“Netra’dakinin yüzde yirmi fazlası.”', to: 'e4k', set: 'maas_yuksek' },
        { t: '“Netra’dakiyle aynı.”', to: 'e4k', set: 'maas_orta' },
        { t: '“Sizin teklifiniz ne?”', to: 'e4k', set: 'maas_dusuk', varsayilan: true }] },

    e5: { set: 'ofis', on: ['pinar'], soru: 'Kimin adını veriyorsun?', lines: [
      ['pinar', 'Yazdım. Yüksek ama yazdım.', 'maas_yuksek'],
      ['pinar', 'Teklifi biz yapınca pazarlık şansınızı kaybedersiniz, bilin isterim.', 'maas_dusuk'],
      ['pinar', 'Kimse bana bunu söylemezdi. Herkes iki tane yiyip gülümser.', 'kurabiye_durust'],
      [N, 'Pınar Hanım ikinci kurabiyeyi yuttuğunu görüyor. Gözlükleri hafifçe kayıyor ama bir şey demiyor.', 'kurabiye_yalan'],
      ['pinar', 'Son olarak referans. Netra’dan kimi arayalım? Doğrudan bir yöneticinizi yazarsanız işimiz kolaylaşır.'],
      [N, 'Hakan Bey’in adını yazarsan Pınar Hanım onu arar ve Hakan Bey ne söyleyeceğini seçer. Eda’yı yazarsan Eda’nın adı ilk kez bu işe karışır.'],
      [N, 'Kimseyi yazmazsan Pınar Hanım İK’yı, yani Burcu Hanım’ı arar.']],
      ipucu: 'Referans verdiğin kişi, senin hakkında konuşurken kendisi hakkında da bir şey söyler.',
      choices: [
        { t: '“Eda Kaya. Finanstan, altı yıllık çalışma arkadaşım.”', to: 'e5r', set: 'k5_ref_eda', guven: { eda: +1 }, adim: 'm5_is.ref',
          buyuk: 'Eda’nın adını verdin. Artık o da bu işin içinde.' },
        { t: '“Hakan Akın. Satış direktörüm.”', to: 'e5r', set: 'k5_ref_hakan', adim: 'm5_is.ref',
          buyuk: 'Hakan Bey’in adını verdin. Senin hakkında ne söyleneceğine o karar verecek.' },
        { t: '“Netra’dan kimseyi yazmayın. İK arasın.”', to: 'e5r', set: 'k5_ref_yok',
          buyuk: 'Kimsenin adını vermedin. Netra seni yalnızca İK’nın kâğıtlarıyla anlatacak.' }] },

    e5r: { route: [['yusuf_pazar', 'e5p'], ['', 'e5b']] },

    e5b: { set: 'ofis', soru: 'Ne cevap veriyorsun?', lines: [
      [N, 'Pınar Hanım gülüyor. “Latteyi affettim,” diyor. “Kasayı da izledim. Bir kuruş açık vermediniz.”', 'pinar_kafe_durust'],
      [N, 'Pınar Hanım “Olabilir,” deyip elini kapıdan çekiyor. Kapı kapanırken hâlâ sana bakıyor.', 'pinar_kafe_inkar'],
      [N, 'Asansöre binerken telefonun titriyor. Pınar Hanım referansı hemen aramış.'],
      [N, 'Eda yazıyor: “pınar hanım aradı!! ne diyeceğimi bilemedim, altı yılı anlattım. ağlamadım merak etme. hakan koridordan geçti, gördü mü bilmiyorum.”', 'k5_ref_eda'],
      [N, 'Kayıtsız numaradan bir mesaj: “Pınar aradı. Merak etme, iyi şeyler söyledim. Bir iyilik bir iyiliği doğurur. H.”', 'k5_ref_hakan'],
      [N, 'Burcu Hanım’dan resmî bir mail: “Fırat Ödeme’den gelen referans talebi tarafımıza iletilmiştir. Yalnızca çalışma süreniz ve unvanınız teyit edilecektir.”', 'k5_ref_yok'],
      [N, 'Pınar Hanım’dan da kısa bir mail var: “Tuz konusunda haklıydınız. Ekibe düzeltilmiş tarifi yolladım.”', 'kurabiye_durust'],
      [N, 'Asansör yirminci kattan zemine iniyor. Aynada yakanın yamuk durduğunu ancak şimdi görüyorsun.']],
      ipucu: 'Referans bir telefonla biter sanılır. Ama arkasından bir mesaj gelir.',
      choices: [
        { t: 'Eda’ya yaz: “Sana bir pasta borçluyum.”', to: 'e6', set: 'ref_eda_tesekkur', guven: { eda: +1 }, if: 'k5_ref_eda' },
        { t: 'Mesajı Nermin Hanım’a ilet.', to: 'e6', set: 'ref_hakan_nermin', if: 'k5_ref_hakan' },
        { t: 'Cevap verme. Telefonu cebine koy.', to: 'e6', set: 'ref_sus' }] },

    e6: { set: 'ofis', lines: [
      [N, 'Bekleme salonunda kabanını alırken altmışlarında, kısa boylu bir kadın yanına oturuyor. Yüzü tanıdık geliyor.'],
      [N, '“Ben Tülin,” diyor. “Netra’da muhasebedeydim, dört yıl önce. Sözde istifa ettim.” Asansörde seni tanımış.'],
      [N, '“Hakan’ın ilk listesi değil bu,” diyor alçak sesle. “Benim zamanımda da bir çeyrek sonu vardı. Sorduğum soruyu sen de sormuşsun, değil mi?”'],
      [N, 'Cevabını beklemeden kalkıyor. Kapıda dönüp ekliyor: “Belgelerini kimseye verme. Avukatına bile tutanakla ver.”'],
      [N, 'Kaan koridordan koşarak geliyor. “Aldılar!” diyor, sesini alçaltmayı unutarak. “Özgeçmişimi beğendiler. Düzgün çıktı ya, sayenizde.”', 'kaan_yardim'],
      [N, 'Kaan koridordan geçerken sana el sallıyor. Özgeçmişindeki çizik satırı göstermiş, gülmüşler. “Dürüst çocuk,” demişler.', 'kaan_ciz'],
      [N, 'Koridorda Kaan’ı görüyorsun; dosyası koltuğunun altında, yüzü kıpkırmızı. Netra yazan satırı okumuşlar.', 'kaan_yok']],
      next: 'e7' },

    e7: { set: 'kafe', on: ['yusuf'], soru: 'Yusuf’a ne cevap veriyorsun?', lines: [
      [N, 'Sıfırıncı Kat’a döndüğünde saat bir buçuk. Yusuf bardakları kurulamayı bırakıp karşına oturuyor. Böyle bir şeyi ilk kez yapıyor.'],
      ['yusuf', 'Dayım dün aradı. Satıyor hocam. Devir dört yüz elli bin, kira aylık altmış bin. Zincir bir kahveci de gelip bakmış.'],
      ['yusuf', 'Değerlemeciyi siz haber vermiştiniz ya, dayıma “bekle” dedim. Bir hafta kazandık.', 'degerleme_soyle'],
      [N, 'Yusuf’un yaptığın tabloyu dayısına gösterdiğini biliyorsun. Rakamları en iyi sen biliyorsun.', 'yusuf_hesap'],
      [N, 'Deniz’in peçeteye çizdiği plan hâlâ tezgâhın arkasında, bir mıknatısla buzdolabına tutturulmuş.', 'kafe_fikir'],
      [N, 'Yusuf pazar günkü kasa fişini masaya koyuyor. “Sıfır açık,” diyor. “Bunu bir ortaktan başka kim yapar?”', 'yusuf_pazar'],
      [N, 'Yusuf önüne bir peçete koyuyor. Üstünde rakamlar, en altta da büyük harflerle ve soru işaretiyle tek bir kelime: ORTAK?'],
      ['yusuf', 'Benim yarım var. Yarısı da sizden. Siz rakamdan anlarsınız, ben kahveden. Şimdi demeyin, ama hayır da demeyin.']],
      ipucu: 'Bu peçeteye vereceğin cevap, Fırat’a vereceğin cevabı da değiştirir.',
      choices: [
        { t: '“Evet Yusuf. Ortağız.”', to: 'e8', set: 'k5_ortak_evet', guven: { yusuf: +2 },
          buyuk: 'Yusuf’a evet dedin. Sıfırıncı Kat’ın yarısı artık senin hayalin de.' },
        { t: '“Bana iki hafta ver. Ciddiyim.”', to: 'e8', set: 'k5_ortak_dusun',
          buyuk: 'Yusuf’tan süre istedin. Peçete hâlâ tezgâhta bekliyor.' },
        { t: '“Benim bir işe ihtiyacım var Yusuf. Kafe değil.”', to: 'e8', set: 'k5_ortak_hayir', guven: { yusuf: -1 },
          buyuk: 'Yusuf’a hayır dedin. Kafenin kaderi artık sende değil.' }] },

    e8: { set: 'kafe', on: ['yusuf', 'eda'], lines: [
      [N, 'Yusuf peçeteyi katlayıp önlüğünün cebine koyuyor ve elini uzatıyor. Tokalaşıyorsunuz. Eli un içinde.', 'k5_ortak_evet'],
      [N, 'Yusuf peçeteyi kasanın altına sıkıştırıyor. “İki hafta,” diyor. “Saydım bak.”', 'k5_ortak_dusun'],
      [N, 'Yusuf başını sallıyor, peçeteyi buruşturmadan çöpe atıyor. Sonra çayını her zamanki gibi getiriyor.', 'k5_ortak_hayir'],
      [N, 'Eda öğle arasının sonunda geliyor, telefonunu masaya ekranı aşağı dönük bırakıyor.'],
      ['eda', 'Pınar Hanım’la konuştuktan sonra Hakan masamın önünden üç kere geçti. Üç kere! Hiç uğramazdı oraya.', 'k5_ref_eda'],
      ['eda', 'Hakan bugün Pınar Hanım’la telefonda konuştu. Kapısı aralıktı. “Biraz zor bir insandır,” dedi senin için.', 'k5_ref_hakan'],
      ['eda', 'Bir şey daha. Hakan’ın üçüncü çeyrek primi senin yıllık maaşından fazla. Bordroda gördüm.'],
      ['eda', 'Hukuk da senin için bir klasör açmış. Klasörün adı “Risk”.']],
      next: 'e8a' },

    e8n: { set: 'sokak', on: ['nermin'], soru: 'Nermin Hanım’a ne diyorsun?', lines: [
      [N, 'Akşamüstü Nermin Hanım arıyor. Arabuluculuk başvurusu yapılmış, ilk toplantı on sekiz Kasım’da Çağlayan’da.'],
      ['nermin', 'Bir de şunu sorayım: Fırat iş teklif ederse kabul edecek misiniz?'],
      ['nermin', 'Ederseniz işe iade istemenin anlamı kalmaz. Masada para konuşuruz. Etmezseniz masada başka bir şey konuşuruz. İkisini aynı anda isteyemezsiniz.'],
      [N, 'Metrobüs geliyor, kalabalık seni içeri itiyor. Nermin Hanım hâlâ hatta.']],
      ipucu: 'Fırat bir iş. İşe iade ise Netra’ya dönmek. Nermin Hanım ikisini aynı masada savunamaz.',
      choices: [
        { t: '“Fırat teklif ederse alırım. Netra’ya dönmem.”', to: 'e8m', set: 'nermin_firat', if: 'strateji_iade' },
        { t: '“Netra’ya dönmek istiyorum. Fırat’ı beklemeyeceğim.”', to: 'e8m', set: 'nermin_iade', if: 'strateji_iade' },
        { t: '“Ben zaten hakkımı alıp çıkmak istiyorum. Fırat bunu değiştirmez.”', to: 'e8m', set: 'nermin_para', if: 'strateji_para' }] },

    e9: { set: 'ev', on: ['anne'], soru: 'Bilezikleri alıyor musun?', lines: [
      [N, 'Eve vardığında annen ile Deniz mutfakta. Annen Deniz’e tarhananın püf noktasını gösteriyor; Deniz not alıyor.', 'anne_bilir'],
      [N, 'Annen sofrayı topladıktan sonra yanına oturuyor ve çantasından bir mendil çıkarıyor. Mendilin içinde iki burgu bilezik var.', 'anne_bilir'],
      ['anne', 'Babanla evlenirken taktılar bunları. Otuz beş yıl. Bozdur, düğününe koy. Ben takmıyorum zaten.', 'anne_bilir'],
      [N, 'Annen sofrada Cevdet Bey’i anlatıyor. “Çok kibar adam,” diyor. “Tarhanayı öğlen içmiş, kapıyı çalıp teşekkür etti.”', 'annen_cevdet'],
      [N, 'Deniz annene Pınar Hanım’ın kurabiyesini anlatıyor. Annen “Tuzlu kurabiye mi olur?” diye gülerken tarhanayı masaya döküyor.', 'kurabiye_durust'],
      [N, 'Teyzen sofrada Selin’in yeni arabasını anlatırken annen sana bakmıyor. Tabağına üçüncü kez tarhana koyuyor.', 'anne_yalan5'],
      [N, 'Teyzen “Sen nasıl, işler iyi mi?” diye soruyor. Annen cevap vermene fırsat bırakmadan “Çok iyi,” diyor.', 'anne_yalan5']],
      ipucu: 'Annen sana bir şey vermek istiyor. Almak da reddetmek de ona bir şey söyler.',
      choices: [
        { t: 'Bilezikleri al ve annene sarıl.', to: 'e10', set: 'bilezik_al', guven: { anne: +1 }, if: 'anne_bilir' },
        { t: '“Anne, bunları bozdurmam. Sende kalsın.”', to: 'e10', set: 'bilezik_ret', if: 'anne_bilir' },
        { t: '“Borç olarak alırım. Kıdem yatınca geri veririm.”', to: 'e10', set: 'bilezik_borc', if: 'anne_bilir' },
        { t: 'Teyzene gülümse, bir şey deme.', to: 'e10', set: 'teyze_sus', if: '!anne_bilir' },
        { t: '“Teyze, ben işten çıkarıldım. Selin’e de söyleyebilirsin.”', to: 'e10', set: ['teyze_patla', 'anne_bilir'], guven: { anne: -1 }, if: '!anne_bilir' }] },

    e10: { set: 'ev', mood: 'gece', lines: [
      [N, 'Annen bileziklerin mendilini kapatıp avucuna bırakıyor. “Hadi,” diyor, babanın sesiyle.', 'bilezik_al'],
      [N, 'Annen bilezikleri geri koyuyor. “İnatçısın,” diyor. “Babana çekmişsin.”', 'bilezik_ret'],
      [N, 'Annen gülüyor. “Bankacı gibi konuşma benimle,” diyor, ama bilezikleri yine de avucuna bırakıyor.', 'bilezik_borc'],
      [N, 'Masada bir sessizlik oluyor. Teyzen çatalını bırakıyor. Annen kalkıp balkona çıkıyor ve uzun süre geri gelmiyor.', 'teyze_patla'],
      [N, 'Sofradan erken kalkıp kulaklığı takıyorsun. Saat birde döküm on bir sayfa. Hakan Bey’in sesi her sayfada biraz daha sakin, biraz daha soğuk.', 'vapur_doku'],
      [N, 'Deniz listeyi açıp masa üçe bakıyor. “Yusuf mu?” diyor ve bu akşam ilk kez gülüyor.', 'davet_hakan_sil'],
      [N, 'Deniz kırk yedinci satıra bakıyor. Hakan Bey ve eşi hâlâ orada. Bir şey demeden dosyayı kapatıyor.', 'davet_hakan_kal'],
      [N, 'Annen yatmadan kapıda duruyor. “Çapa’nın bahçesinde beni bulduğun an,” diyor, “onu babana anlatacağım. Başka bir şey anlatmayacağım.”', 'capa_git'],
      [N, 'Gece yarısına doğru Sarp yazıyor: “Biliyorum, arama dedin. Ama başka kime yazacağımı bilmiyorum.”', 'k2_sarp_kapat'],
      [N, 'Gece yarısını az geçe Sarp’ın asıl mesajı geliyor: “Hakan Bey kasım kapanışında benden bir şey istiyor. Yapamam.”'],
      [N, 'Bir dakika sonra bir mesaj daha: “Ve özür dilerim. Her şey için. Cuma sabah kafeye gelebilir miyim?”']],
      son: true, gelecek: 'Cuma sabahı Sarp kafeye gelecek ve sana Hakan Bey’in kasım planını anlatacak.' },

    // ---- genişletme (2026-12): lobideki aday, tuzlu kurabiye, Pınar'ın pazarı, Çapa, davetiye listesi
    e1l: { set: 'ofis', soru: 'Kaan’a yardım ediyor musun?', lines: [
      [N, 'Fırat Ödeme’nin lobisinde, bekleme koltuğunda yirmi iki yaşlarında bir çocuk oturuyor. Takım elbisesi omuzlarından taşıyor, elinde bir dosya.'],
      [N, 'Dosyayı açıp kapatıyor, sonra sana dönüyor. “Pardon, siz de mülakata mı geldiniz? Bir şeye bakabilir misiniz?”'],
      [N, 'Adı Kaan. Stajyer pozisyonuna başvurmuş. Özgeçmişinin en üstünde, kalın harflerle: “Fırat Ödeme Sistemlerine katılmak için sabırsızlanıyorum.” Bir satır aşağıda: “Netra ailesinin bir parçası olmak benim için...”'],
      [N, 'Aynı özgeçmişi dün Netra’ya da göndermiş; ikinci satırda şirketin adını değiştirmeyi unutmuş.'],
      [N, 'Görevli “Kaan Bey, sizi bekliyorlar,” diyor. Lobideki yazıcı tam karşınızda.']],
      ipucu: 'Bir iyilik, kendi mülakatından birkaç dakika çalar. Kimse görmez; ama bir kişi hiç unutmaz.',
      choices: [
        { t: 'Dosyayı al, yazıcıya koş. “Bir dakika oyalanın, düzeltip getiriyorum.”', to: 'e2', set: 'kaan_yardim' },
        { t: '“Netra yazan yeri kaleme al, üstünü çiz. Dürüst olur.”', to: 'e2', set: 'kaan_ciz' },
        { t: 'Gülümse. “Şansın açık olsun.”', to: 'e2', set: 'kaan_yok' }] },

    e4k: { set: 'ofis', on: ['pinar'], soru: 'Kurabiye için ne diyorsun?', lines: [
      [N, 'Pınar Hanım deftere bir şey yazarken kurabiye tabağını sana doğru itiyor. Bu sefer bir tane alıyorsun.'],
      [N, 'İlk ısırıkta ağzın tuzla doluyor. Şekerin yerine tuz konmuş; hem de bolca.'],
      [N, 'Pınar Hanım başını kaldırıp bekliyor. “Nasıl? Yeni tarif denedim.”']],
      ipucu: 'Küçük bir yalan herkesi rahatlatır. Küçük bir doğru bazen daha çok şey anlatır.',
      choices: [
        { t: '“Pınar Hanım, sanırım şeker yerine tuz koymuşsunuz.”', to: 'e5', set: 'kurabiye_durust' },
        { t: '“Çok güzel olmuş.” Yut, bir tane daha al.', to: 'e5', set: 'kurabiye_yalan' }] },

    e5p: { set: 'ofis', on: ['pinar'], soru: 'Pınar Hanım’a ne diyorsun?', lines: [
      [N, 'Pınar Hanım seni asansöre kadar geçiriyor. Düğmeye basarken birden duruyor ve sana dikkatle bakıyor.'],
      ['pinar', 'Pazar günü Sıfırıncı Kat’ta kasada siz miydiniz? Ekibimin doğum günüydü. Bana yanlış latteyi siz verdiniz.'],
      [N, 'Sarı yaka kartlı kadın. Pastasını alıp bir şey demeden masasına dönmüştü.'],
      [N, 'Asansörün kapısı açılıyor. Pınar Hanım elini kapıya koyup bekliyor.']],
      ipucu: 'Pınar Hanım seni bir önlükle gördü. Önemli olan önlük değil, ona nasıl anlattığın.',
      choices: [
        { t: '“Bendim. Arkadaşımın kafesi, o gün yalnız kalmıştı.”', to: 'e5b', set: 'pinar_kafe_durust' },
        { t: '“Benzetmişsiniz herhalde.”', to: 'e5b', set: 'pinar_kafe_inkar' }] },

    e8a: { set: 'kafe', on: ['eda'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Eda daha cümlesini bitirmeden telefonun çalıyor. Annen, Çapa’dan.'],
      ['anne', 'Kuzum, göz damlası koydular, hiçbir şey göremiyorum. Hastanenin bahçesindeyim. Teyzen beni bırakıp Selin’e gitti.'],
      ['anne', 'Bir taksi bulsam da Hasanpaşa’yı tarif edemem şimdi. Sen işteysen hiç gelme, ben bir yolunu bulurum.', '!anne_bilir'],
      [N, 'Eda telefonunu çantasına koyuyor, kalkmak üzere. Hukukun “Risk” klasörü hakkında daha söyleyeceği var; yüzünden belli.']],
      ipucu: 'Bir yanda Eda’nın yarım kalan cümlesi, öbür yanda bahçede bekleyen annen.',
      choices: [
        { t: '“Geliyorum anne.” Eda’ya özür dile, çık.', to: 'e8b', set: 'capa_git', guven: { anne: +1 } },
        { t: 'Annene telefondan bir taksi çağır, Eda’yı dinlemeye devam et.', to: 'e8b', set: 'capa_taksi' }] },

    e8b: { set: 'sokak', lines: [
      [N, 'Bir buçuk saat sonra Çapa’nın bahçesinde annenin koluna giriyorsun. Annen güneş gözlüğünün altından gülüyor. “Bir şey görmüyorum ama seni tanıdım,” diyor.', 'capa_git'],
      [N, 'Annen taksiye binerken telefonda Cevdet Bey’in tarhanayı içip içmediğini soruyor. Ona göre bu önemli bir soru.', 'annen_cevdet'],
      [N, 'Eda giderken masaya bir peçete bırakmış: “klasörü sonra anlatırım. dikkat et.”', 'capa_git'],
      [N, 'Taksinin plakasını annene mesajla atıyorsun. Annen sesli mesajla cevap veriyor: “Yazıyı okuyamıyorum kuzum, ama şoför çok efendi.”', 'capa_taksi'],
      [N, 'Eda sesini alçaltıyor. “Risk klasöründe senin eylül mailin var,” diyor. “Bir de bir not: ‘Gerekirse kod yirmi dokuz.’ Hakan’ın el yazısı.”', 'capa_taksi'],
      [N, 'Teyzen sonradan arayıp annenin taksiden “Ne efendi şoför!” diyerek indiğini anlatıyor.', 'capa_taksi'],
      [N, 'Eda bunu söyledikten sonra telefonunu açmadan uzun süre ekranına bakıyor.', 'capa_taksi']],
      next: 'e8n' },

    e8m: { set: 'sokak', lines: [
      [N, 'Nermin Hanım “Peki,” diyor. “O zaman masada para konuşacağız. Pahalı konuşacağız.”', 'nermin_firat'],
      [N, 'Nermin Hanım bir süre susuyor. “Zor ama doğru,” diyor. “Ben zoru severim.”', 'nermin_iade'],
      [N, 'Nermin Hanım “Güzel,” diyor. “Net müvekkili severim.”', 'nermin_para'],
      [N, 'Nermin Hanım kapatmadan bir şey daha soruyor: “Manav Gül Hanım’ı unutmayın. İmzasız sözleşme. Onu da dosyaya koyalım.”', 'gul_numara']],
      next: 'e8k' },

    e9d: { set: 'sokak', soru: 'Hakan Bey’i listeden siliyor musun?', lines: [
      [N, 'Metrobüste Deniz bir dosya gönderiyor: “Davetli listesi v4.” Davetiyeler cumartesi matbaaya gidecek.'],
      [N, 'Yanına bir not yazmış: “Matbaa tarihi değiştirmek için iki bin lira istiyor. Nisan otuz. Sen bak, ben bakamadım.”', 'k4_dugun_ertele'],
      [N, 'Yanına bir not yazmış: “Küçük salon yüz elli kişi. Üç yüz on kişiden yüz altmışını sileceğiz. Sen başla, ben ağlıyorum.”', 'k4_dugun_kucuk'],
      [N, 'Yanına bir not yazmış: “Üç yüz on kişi. Hepsi geliyor. Avize de geliyor.”', 'k4_dugun_ayni'],
      [N, 'Listeyi aşağı kaydırıyorsun. Kırk yedinci satır: “Hakan Akın ve eşi. Masa 3.” Altı ay önce kendin eklemiştin.']],
      ipucu: 'Bir satır silmek kolay. Haziranda o masada kimin oturacağı zor.',
      choices: [
        { t: 'Satırı sil. Masa üçe Yusuf’u yaz.', to: 'e9', set: 'davet_hakan_sil' },
        { t: 'Satırı sil, yerine bir şey yazma.', to: 'e9', set: 'davet_hakan_bos' },
        { t: 'Dokunma. Davetiyesi gelsin, gelmeye yüzü varsa gelsin.', to: 'e9', set: 'davet_hakan_kal' }] },

    e0c: { set: 'apartman', on: ['anne', 'cevdet'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Merdivende Cevdet Bey saksılarını suluyor. Annen onu görür görmez çantasını açıyor.'],
      ['anne', 'Siz ev sahibimizsiniz değil mi? Buyurun, Bursa’dan tarhana. Ev yapımı.'],
      ['cevdet', 'Hanımefendi, zahmet etmişsiniz. Ben de bu sabah tam çorba ne içsem diye düşünüyordum.'],
      [N, 'Cevdet Bey ibriği bırakıp bıyığını düzeltiyor. Annen gülüyor; Bursa’dan beri ilk kez.'],
      [N, 'Mülakat saat onda. Yol bir buçuk saat sürüyor ve metrobüse hiç güven olmaz.']],
      ipucu: 'Annen burada kimseyi tanımıyor. Cevdet Bey de yalnız yaşıyor.',
      choices: [
        { t: 'Bir dakika dur. “Anne, Cevdet Bey emekli fizik öğretmeni. Çay sever.”', to: 'e1', set: 'annen_cevdet' },
        { t: '“Anne, geç kalıyorum.” Annenin kolundan tutup in.', to: 'e1', set: 'annen_acele' }] },

    e8k: { set: 'sokak', on: ['nermin'], soru: 'Nermin Hanım’a ne diyorsun?', lines: [
      ['nermin', 'Bir de vapur kaydı. Bu akşam bana gönderin. Ama dökümünü kendiniz yazın, dakikasıyla.', 'k4_kayit_ac'],
      ['nermin', 'Bir de vapur. Kaydınız yok, biliyorum. Bu akşam hatırladığınız her cümleyi yazın, saatiyle. Hafıza da delildir, tazeyken.', 'k4_kayit_yok'],
      [N, 'Metrobüs Zincirlikuyu’da boşalıyor. Annen ve Deniz evde, sofra kurulmuş.'],
      [N, 'Yirmi dört dakikayı dinleyip yazmak bütün gecen demek.', 'k4_kayit_ac'],
      [N, 'Hakan Bey’in cümleleri hâlâ kulağında, ama sırası şimdiden karışmaya başladı.', 'k4_kayit_yok']],
      ipucu: 'Bu gece annenle sofrada oturabilirsin ya da Hakan Bey’le baş başa kalırsın.',
      choices: [
        { t: '“Bu gece yazarım.” Sofradan erken kalkacaksın.', to: 'e9d', set: 'vapur_doku' },
        { t: '“Hafta sonu yazayım Nermin Hanım. Annem burada.”', to: 'e9d', set: 'vapur_doku_sonra' }] }
  }
};
