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
      [N, 'Çarşamba, sabah altı buçuk. Annen dün gece gelmiş; şimdi salonda ütü masasının başında, senin gömleğini ütülüyor.'],
      [N, 'Ocakta tarhana kaynıyor. Ev Bursa’daki mutfağınız gibi kokuyor.'],
      ['anne', 'Kalk kuzum, kalk. Mülakata aç gidilmez. Gömleğin hazır, yakasını iki kere bastırdım.'],
      [N, 'Annen çantasından katlanmış bir kâğıt çıkarıp uzatıyor. Babanın el yazısı: “Kötü yerden kurtuldun. Hadi.”'],
      [N, 'Baban hiçbir zaman “iyi geceler” demez, “hadi” der. Telefonu kapatırken de, kapıdan çıkarken de.'],
      ['anne', 'Bir de bunu tak. Mavi boncuk. Ceketin içine, kimse görmez.']],
      ipucu: 'Annen sana bir boncuk veriyor. Asıl verdiği şey başka.',
      choices: [
        { t: 'Boncuğu yakanın içine iğnele.', to: 'e1', set: 'nazar_tak', guven: { anne: +1 } },
        { t: '“Anne, ben bunlara inanmıyorum.” Ama cebine koy.', to: 'e1', set: 'nazar_cep' }] },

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
      next: 'e1' },

    e1: { set: 'sokak', lines: [
      [N, 'Metroda Deniz yanında. Ataşehir’e dönmeden seni Maslak’a kadar bırakmaya gelmiş.'],
      [N, 'Telefonunu çıkarıp yazmaya başlıyor, sanki yanında değilmişsin gibi. “Ben Pınar Hanım’ım,” diye yazıyor. “Hazırlan.”']],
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
        { t: 'Prova iyi geçti.', to: 'e2', sonuc: 'iyi', set: 'g5_prova', guven: { deniz: +1 }, adim: 'm5_is.prova' },
        { t: 'Prova biraz aksadı.', to: 'e2', set: 'g5_prova_kotu' }] },

    e2: { set: 'ofis', on: ['pinar'], soru: 'Neden ayrıldığını nasıl anlatıyorsun?', lines: [
      [N, 'Fırat Ödeme’nin binası yirmi katlı; Kristal Kule’den bir kat eksik. İçerisi daha az cam, daha çok bitki.'],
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
        { t: '“Netra’dakinin yüzde yirmi fazlası.”', to: 'e5', set: 'maas_yuksek' },
        { t: '“Netra’dakiyle aynı.”', to: 'e5', set: 'maas_orta' },
        { t: '“Sizin teklifiniz ne?”', to: 'e5', set: 'maas_dusuk', varsayilan: true }] },

    e5: { set: 'ofis', on: ['pinar'], soru: 'Kimin adını veriyorsun?', lines: [
      ['pinar', 'Yazdım. Yüksek ama yazdım.', 'maas_yuksek'],
      ['pinar', 'Teklifi biz yapınca pazarlık şansınızı kaybedersiniz, bilin isterim.', 'maas_dusuk'],
      [N, 'Pınar Hanım kurabiye tabağını biraz daha sana itiyor. Bu sefer bir tane alıyorsun.'],
      ['pinar', 'Son olarak referans. Netra’dan kimi arayalım? Doğrudan bir yöneticinizi yazarsanız işimiz kolaylaşır.'],
      [N, 'Hakan Bey’in adını yazarsan Pınar Hanım onu arar ve Hakan Bey ne söyleyeceğini seçer. Eda’yı yazarsan Eda’nın adı ilk kez bu işe karışır.'],
      [N, 'Kimseyi yazmazsan Pınar Hanım İK’yı, yani Burcu Hanım’ı arar.']],
      ipucu: 'Referans verdiğin kişi, senin hakkında konuşurken kendisi hakkında da bir şey söyler.',
      choices: [
        { t: '“Eda Kaya. Finanstan, altı yıllık çalışma arkadaşım.”', to: 'e5b', set: 'k5_ref_eda', guven: { eda: +1 }, adim: 'm5_is.ref',
          buyuk: 'Eda’nın adını verdin. Artık o da bu işin içinde.' },
        { t: '“Hakan Akın. Satış direktörüm.”', to: 'e5b', set: 'k5_ref_hakan', adim: 'm5_is.ref',
          buyuk: 'Hakan Bey’in adını verdin. Senin hakkında ne söyleneceğine o karar verecek.' },
        { t: '“Netra’dan kimseyi yazmayın. İK arasın.”', to: 'e5b', set: 'k5_ref_yok',
          buyuk: 'Kimsenin adını vermedin. Netra seni yalnızca İK’nın kâğıtlarıyla anlatacak.' }] },

    e5b: { set: 'ofis', soru: 'Ne cevap veriyorsun?', lines: [
      [N, 'Asansöre binerken telefonun titriyor. Pınar Hanım’ın referans araması bu kadar hızlı olmuş.'],
      [N, 'Eda yazıyor: “pınar hanım aradı!! ne diyeceğimi bilemedim, altı yılı anlattım. ağlamadım merak etme. hakan koridordan geçti, gördü mü bilmiyorum.”', 'k5_ref_eda'],
      [N, 'Kayıtsız numaradan bir mesaj: “Pınar aradı. Merak etme, iyi şeyler söyledim. Bir iyilik bir iyiliği doğurur. H.”', 'k5_ref_hakan'],
      [N, 'Burcu Hanım’dan resmî bir mail: “Fırat Ödeme’den gelen referans talebi tarafımıza iletilmiştir. Yalnızca çalışma süreniz ve unvanınız teyit edilecektir.”', 'k5_ref_yok'],
      [N, 'Asansör yirminci kattan zemine iniyor. Aynada kravatının yamuk olduğunu ancak şimdi görüyorsun.']],
      ipucu: 'Referans bir telefonla biter sanılır. Ama arkasından bir mesaj gelir.',
      choices: [
        { t: 'Eda’ya yaz: “Sana bir pasta borçluyum.”', to: 'e6', set: 'ref_eda_tesekkur', guven: { eda: +1 }, if: 'k5_ref_eda' },
        { t: 'Mesajı Nermin Hanım’a ilet.', to: 'e6', set: 'ref_hakan_nermin', if: 'k5_ref_hakan' },
        { t: 'Cevap verme. Telefonu cebine koy.', to: 'e6', set: 'ref_sus' }] },

    e6: { set: 'ofis', lines: [
      [N, 'Bekleme salonunda kabanını alırken altmışlarında, kısa boylu bir kadın yanına oturuyor. Yüzü tanıdık geliyor.'],
      [N, '“Ben Tülin,” diyor. “Netra’da muhasebedeydim, dört yıl önce. Sözde istifa ettim.” Asansörde seni tanımış.'],
      [N, '“Hakan’ın ilk listesi değil bu,” diyor alçak sesle. “Benim zamanımda da bir çeyrek sonu vardı. Sorduğum soruyu sen de sormuşsun, değil mi?”'],
      [N, 'Cevabını beklemeden kalkıyor. Kapıda dönüp ekliyor: “Belgelerini kimseye verme. Avukatına bile tutanakla ver.”']],
      next: 'e7' },

    e7: { set: 'kafe', on: ['yusuf'], soru: 'Yusuf’a ne cevap veriyorsun?', lines: [
      [N, 'Sıfırıncı Kat’a döndüğünde saat bir buçuk. Yusuf bardakları kurulamayı bırakıp karşına oturuyor. Böyle bir şeyi ilk kez yapıyor.'],
      ['yusuf', 'Dayım dün aradı. Satıyor hocam. Devir dört yüz elli bin, kira aylık altmış bin. Zincir bir kahveci de gelip bakmış.'],
      [N, 'Yusuf’un yaptığın tabloyu dayısına gösterdiğini biliyorsun. Rakamları en iyi sen biliyorsun.', 'yusuf_hesap'],
      [N, 'Deniz’in peçeteye çizdiği plan hâlâ tezgâhın arkasında, bir mıknatısla buzdolabına tutturulmuş.', 'kafe_fikir'],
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
      [N, 'Eda öğle arasında geliyor, telefonunu masaya kapatarak bırakıyor.'],
      ['eda', 'Pınar Hanım beni aradı. İyi şeyler söyledim. Ama telefonu kapattığımda Hakan arkamdaydı. Duydu mu bilmiyorum.', 'k5_ref_eda'],
      ['eda', 'Hakan bugün Pınar Hanım’la telefonda konuştu. Kapısı aralıktı. “Biraz zor bir insandır,” dedi senin için.', 'k5_ref_hakan'],
      ['eda', 'Bir şey daha. Hakan’ın üçüncü çeyrek primi senin yıllık maaşından fazla. Bordroda gördüm.'],
      ['eda', 'Hukuk da senin için bir klasör açmış. Klasörün adı “Risk”.']],
      next: 'e8n' },

    e8n: { set: 'sokak', on: ['nermin'], soru: 'Nermin Hanım’a ne diyorsun?', lines: [
      [N, 'Akşamüstü metrobüs durağında Nermin Hanım arıyor. Arabuluculuk başvurusu yapılmış, ilk toplantı on sekiz Kasım’da Çağlayan’da.'],
      ['nermin', 'Bir de şunu sorayım: Fırat iş teklif ederse kabul edecek misiniz?'],
      ['nermin', 'Ederseniz işe iade istemenin anlamı kalmaz. Masada para konuşuruz. Etmezseniz masada başka bir şey konuşuruz. İkisini aynı anda isteyemezsiniz.'],
      [N, 'Metrobüs geliyor, kalabalık seni içeri itiyor. Nermin Hanım hâlâ hatta.']],
      ipucu: 'Fırat bir iş. İşe iade ise Netra’ya dönmek. Nermin Hanım ikisini aynı masada savunamaz.',
      choices: [
        { t: '“Fırat teklif ederse alırım. Netra’ya dönmem.”', to: 'e9', set: 'nermin_firat', if: 'strateji_iade' },
        { t: '“Netra’ya dönmek istiyorum. Fırat’ı beklemeyeceğim.”', to: 'e9', set: 'nermin_iade', if: 'strateji_iade' },
        { t: '“Ben zaten hakkımı alıp çıkmak istiyorum. Fırat bunu değiştirmez.”', to: 'e9', set: 'nermin_para', if: 'strateji_para' }] },

    e9: { set: 'ev', on: ['anne'], soru: 'Bilezikleri alıyor musun?', lines: [
      [N, 'Nermin Hanım “Peki,” diyor. “O zaman masada para konuşacağız. Pahalı konuşacağız.”', 'nermin_firat'],
      [N, 'Nermin Hanım bir süre susuyor. “Zor ama doğru,” diyor. “Ben zoru severim.”', 'nermin_iade'],
      [N, 'Nermin Hanım “Güzel,” diyor. “Net müvekkili severim.”', 'nermin_para'],
      [N, 'Eve vardığında annen ile Deniz mutfakta. Annen Deniz’e tarhananın püf noktasını gösteriyor; Deniz not alıyor.', 'anne_bilir'],
      [N, 'Annen sofrayı topladıktan sonra yanına oturuyor ve çantasından bir mendil çıkarıyor. Mendilin içinde iki burgu bilezik var.', 'anne_bilir'],
      ['anne', 'Babanla evlenirken taktılar bunları. Otuz beş yıl. Bozdur, düğününe koy. Ben takmıyorum zaten.', 'anne_bilir'],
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
      [N, 'Gece yarısına doğru Sarp yazıyor: “Biliyorum, arama dedin. Ama başka kime yazacağımı bilmiyorum.”', 'k2_sarp_kapat'],
      [N, 'Gece yarısına doğru Sarp’tan bir mesaj geliyor: “Hakan Bey kasım kapanışında benden bir şey istiyor. Yapamam.”'],
      [N, 'Bir dakika sonra bir mesaj daha: “Ve özür dilerim. Her şey için. Cuma sabah kafeye gelebilir miyim?”']],
      son: true, gelecek: 'Cuma sabahı Sarp kafeye gelecek ve sana Hakan Bey’in kasım planını anlatacak.' }
  }
};
