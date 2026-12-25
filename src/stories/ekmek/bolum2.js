import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 2: "Dört Milyon Kişi Pijamamı Gördü"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: ofis/gergin (soğuk açılış), apartman, sokak/safak (Kabataş tramvayı), ofis (Merter), iskele/gece, vapur_guverte/gece, kafe/gece.
// KARAKTERLER: necdet, mujgan, anne, tuna, doruk, berk, gamze (mesajla).
// Okunan önceki bayraklar: k1_bahane_yalan / k1_bahane_durust, bahane_babaanne, k1_izin_ver / k1_izin_yok, ucu_kos, gece_doruk, sukran_anlat, ekmek_ver.
// Büyük kararlar: k2_reklam_evet / k2_reklam_hayir (b4), k2_kart_al / k2_kart_yirt (b6).
// Sonraki bölümlerin okuduğu küçük bayraklar: mujgan_gordu, doruk_suc.

export const cast = {};

export const bolum2 = {
  start: 'b0',
  gorevler: [
    { id: 'e2_dalga', ad: 'Dalgayı karşıla', alt: 'Bir gecede dört milyon kişi seni tanıdı. Bugün işe gitmen, patronunun karşısına çıkman ve videoyu kimin çektiğini bulman gerekiyor.',
      adimlar: [{ id: 'tram', ad: 'Tramvayda paniğe kapılma' }, { id: 'aci', ad: 'Videonun çekildiği yeri bul' }, { id: 'gamze', ad: 'Gamze’ye cevap ver' }],
      gerek: 2,
      odul: { guven: { doruk: +1 }, not: 'Doruk sana biraz daha güveniyor.' } }],
  onceki: [
    ['Müjgan Hanım’a migren yazdın, sonra pijamayla ekmeğe çıktın.', 'k1_bahane_yalan'],
    ['Müjgan Hanım’a doğruyu yazdın: tükendim, bir gün lazım.', 'k1_bahane_durust'],
    ['Doruk’a videoyu yayımlaması için izin verdin.', 'k1_izin_ver'],
    ['Doruk’a hayır dedin, o da videoyu sildi. Ama video başka bir hesaptan dört milyon kez izlendi.', 'k1_izin_yok'],
    ['Gece yarısı sarı köpek kapına bir ekmek ucu bıraktı.']],
  nodes: {
    b0: { set: 'ofis', mood: 'gergin', soguk: true, on: ['necdet'], lines: [
      [N, 'Camlı bir odanın ortasında iki kişilik ortopedik bir yatak var. Yatağın üstünde takım elbiseli bir adam, ayakkabılarıyla, sırtüstü yatıyor.'],
      ['necdet', 'Bu yüz, çocuğum. Bu yüz bizim reklamımız olacak.'],
      [N, 'Adam telefonunu tavana doğru kaldırıyor. Ekranda senin yüzün var, ağzında ekmekle.']],
      next: 'b1' },

    b1: { set: 'apartman', bolum: 'Bölüm 2 · Dört Milyon Kişi Pijamamı Gördü', lines: [
      [N, 'Sabah yedi buçuk. Kapıyı açınca sarı köpek paspastan kalkıp geriniyor. Boynuna biri bir kurdele bağlamış; kurdelenin ucuna iliştirilmiş kâğıtta kurşun kalemle tek kelime yazıyor: “Ucu.”'],
      [N, 'Merdivenden Şükran Teyze’nin sesi geliyor: “Ben koydum adını! Dün bütün apartmana anlattın ya, bir adı olsun dedim.”', 'sukran_anlat'],
      [N, 'Merdivenden Şükran Teyze’nin sesi geliyor: “Ben koydum adını! Dün akşam bütün mahalle videonu izledi, bir adı olsun dedim.”', 'sukran_inkar'],
      [N, 'Dün iskelede sen onun peşinden koşmuştun; bugün o senin peşinde. Merdivenden inerken bir basamak arkandan geliyor.', 'ucu_kos'],
      [N, 'Dün ekmeği ona bırakmıştın. Ucu bunu unutmamış; merdivenden inerken bir basamak arkandan geliyor.', 'ucu_birak'],
      [N, 'Kapının önünde durup sana bakıyor. Tramvay durağı iki sokak ötede.'],
      [N, 'Kurdelenin ucundaki kâğıtta tek kelime var: “UCU.” Altına biri küçük bir kalp çizmiş, sonra üstünü karalamış.']],
      ipucu: 'Bu köpek bir yere ait değil. Ama yavaş yavaş birine ait olmaya başlıyor.',
      choices: [
        { t: 'Ucu’yu fırına kadar götür, Gamze’ye bırak.', to: 'b1b', set: 'ucu_firina', guven: { gamze: +1 } },
        { t: 'Durağa kadar gelsin. Sonra kendi yolunu bulur.', to: 'b1b', set: 'ucu_durak' }] },

    b1b: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Fırının önünde Gamze kepengi kaldırıyor. Ucu’yu görünce eğilip kurdeleyi düzeltiyor, sana da bir ekmek uzatıyor: “Bugün sıcağı bedava. Dün gece babam videoyu yedi kere izledi.”', 'ucu_firina'],
      [N, 'Ucu durağa kadar geliyor, sonra sana son bir kez bakıp çarşıya doğru dönüyor. Kulağındaki sarı küpe güneşte parlıyor.', 'ucu_durak'],
      [N, 'Kabataş tramvayı geliyor. Kalabalığın arasına sıkışıyorsun. Karşındaki koltukta okul formalı bir çocuk telefonundan başını kaldırıp sana bakıyor, sonra telefonuna, sonra yine sana.'],
      [N, 'Çocuk annesini dürtüyor. Annesi de bakıyor. Arkadaki iki üniversiteli birbirine bir şey fısıldayıp telefonlarını kaldırıyor.'],
      [N, 'Kadın gülmemek için dudağını ısırıyor, sonra vazgeçip gülüyor. Elindeki pazar filesinden bir ekmeğin ucu görünüyor.'],
      [N, 'Çocuk bütün vagonun duyacağı bir sesle bağırıyor: “Anne! Ucunu da yedim!”']],
      sure: 8, soru: 'Bütün vagon sana bakıyor. Ne yapıyorsun?',
      ipucu: 'Kameralar açık. Ne yaparsan o da bir video olacak.',
      choices: [
        { t: 'Gülümse, çocuğa el salla.', to: 'b2', set: 'tram_poz', guven: { anne: +1 }, adim: 'e2_dalga.tram' },
        { t: 'Çantanı başına kaldır, ilk durakta in.', to: 'b2', set: 'tram_kac' },
        { t: 'Donup kal.', to: 'b2', set: 'tram_don', varsayilan: true }] },

    b2: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Çocuğa el sallıyorsun. Vagon alkışlıyor. Biri “Köpek nerede?” diye bağırıyor. Daha bir durak geçmeden el sallarken çekilmiş bir video internete düşüyor.', 'tram_poz'],
      [N, 'Çantanı başına kaldırıp ilk durakta iniyorsun. Arkandan biri “Kaçıyor!” diye gülüyor. Bir sonraki tramvayı beklerken kendi kaçışını telefonda izliyorsun.', 'tram_kac'],
      [N, 'Kıpırdamıyorsun. Çocuk beklediği tepkiyi alamayınca omuz silkip telefonuna dönüyor. İki durak boyunca bütün vagon sana bakmamaya çalışıyor.', 'tram_don'],
      [N, 'Merter’deki Uykum Yatak binasının muhasebe katına girdiğinde bütün masalar bir an susuyor. Biri ekranındaki videoyu hemen kapatıyor.'],
      [N, 'Müjgan Hanım odasının kapısında duruyor. Kapısını hiç kapatmaz. Elinde “Bakiye” yazan kupası var.'],
      [N, 'Kupanın kenarı çatlak; Müjgan Hanım çatlak tarafı hep kendinden öbür yana çevirip içiyor.'],
      ['mujgan', 'Dünkü mazeretiniz dört milyon kişiye iyi gelmiş, görüyorum.', 'k1_bahane_yalan'],
      [N, 'Masanda bir çiçek sepeti duruyor. Kartta Müjgan Hanım’ın el yazısı: “Babaannenize acil şifalar. Muhasebe Katı.”', 'bahane_babaanne'],
      ['mujgan', 'Dün doğruyu yazmıştınız. Tükenmiş birinin ekmeğe çıkması suç değil. Bunu Necdet Bey’e de söyledim.', 'k1_bahane_durust']],
      next: 'b2a' },

    b2a: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Müjgan Hanım odasına girer girmez yan masadan Serkan sandalyesini sana doğru kaydırıyor. Serkan on yıldır bu katta; her sabah aynı sarı kazağı giyer.'],
      [N, '“Katın grubunun adını değiştirdiler” diye fısıldıyor. “Artık ‘Ucunu da Yedik’. Bir de Tülay senin pijamanın aynısını sipariş etti. Bir fotoğraf çekilebilir miyiz? Kızım inanmıyor.”'],
      [N, 'Arkadaki masalardan iki kişi daha telefonunu hazırlamış bekliyor. Müjgan Hanım’ın kapısı her zamanki gibi açık.'],
      [N, 'Masanın üstünde dünden kalan bordro çıktıları duruyor. Biri en üsttekinin köşesine kurşun kalemle küçük bir ekmek çizmiş.']],
      ipucu: 'Bu katta bugüne kadar kimse seninle fotoğraf için sıraya girmedi.',
      choices: [
        { t: 'Fotoğraf çekin. “Ama ekmeksiz.”', to: 'b2b', set: 'ofis_foto', guven: { mujgan: -1 } },
        { t: '“Serkan, kapanış bitmeden olmaz. Akşam.”', to: 'b2b', set: 'ofis_is', guven: { mujgan: +1 } }] },

    b2b: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Serkan telefonu kaldırıyor, üç kişi omzunun üstünden kadraja giriyor. Flaş patlarken Müjgan Hanım’ın odasından boğazını temizleyen bir ses geliyor; herkes masasına dağılıyor.', 'ofis_foto'],
      [N, 'Serkan “Haklısın” deyip sandalyesini geri kaydırıyor. Müjgan Hanım bunu kapısından duymuş olmalı; odasından çıkıp masana bir kalem bırakıyor.', 'ofis_is'],
      ['mujgan', 'Necdet Bey sizi dokuzda bekliyor. Odasında. Yatağında.'],
      [N, 'Müjgan Hanım kupasından bir yudum alıyor, gözünü senden ayırmıyor.'],
      [N, 'Duvardaki saat dokuza yedi var. Koridorun ucundaki camlı odada patronun ayakkabıları yatağın kenarından sarkıyor.']],
      ipucu: 'Müjgan Hanım bu katta herkesin ne yaptığını bilir. Ona ne dersen kayda geçer.',
      choices: [
        { t: '“Özür dilerim Müjgan Hanım. Yalan söyledim.”', to: 'b3', set: 'mujgan_ozur', if: 'k1_bahane_yalan', guven: { mujgan: +1 } },
        { t: '“Migren gerçekti. Ekmek de gerçekti. İkisi aynı sabaha denk geldi.”', to: 'b3', set: 'mujgan_israr', if: 'k1_bahane_yalan', guven: { mujgan: -1 } },
        { t: '“Teşekkür ederim. Savunduğunuz için.”', to: 'b3', set: 'mujgan_tesekkur', if: 'k1_bahane_durust', guven: { mujgan: +1 } },
        { t: '“Şimdi değil. Yatağa gidiyorum.”', to: 'b3', set: 'mujgan_gec' }] },

    b3: { set: 'ofis', on: ['necdet'], lines: [
      [N, 'Müjgan Hanım başını sallıyor. “Bunu söyleyen ilk kişisiniz” diyor. “Bu katta herkesin bir mazereti olur, kimse özür dilemez.”', 'mujgan_ozur'],
      [N, 'Müjgan Hanım bir şey demiyor. Kupasını masaya bırakıp defterine bir not alıyor.', 'mujgan_israr'],
      [N, 'Necdet Bey’in odası katın en ucunda. Cam duvarın ardında o yatak duruyor; patron yine ayakkabılarıyla uzanmış, tavana bakıyor.'],
      [N, 'Odada lavanta kokusu var. Yatağın başucunda, prizde küçük bir buhar makinesi fokurduyor.'],
      ['necdet', 'Gel çocuğum, otur. Yatağın kenarına otur, ısırmaz.'],
      ['necdet', 'Otuz yıldır uyuyamıyorum biliyor musun? Yatak satıyorum, uyuyamıyorum. Dün gece seni izledim, sabaha kadar. Güldüm. Sonra uyudum. İki saat.'],
      [N, 'Necdet Bey doğrulup oturuyor. Gözlerinin altı mor ama sesi çocuk gibi heyecanlı.'],
      ['necdet', 'Bir reklam çekeceğiz. Sen, pijama, bizim yatak. Slogan: “Uykunu yeme.” Sarıyer’de, sahilde çekeriz. Üstüne iki maaş ikramiye.']],
      next: 'b3b' },

    b3b: { set: 'ofis', on: ['necdet'], lines: [
      [N, 'Necdet Bey yatağın başucundaki çekmeceyi açıyor. İçinde düzinelerce ilaç kutusu, bir uyku maskesi ve sararmış bir fotoğraf var: genç bir adam, bir kamyonetin kasasında yatak taşıyor.'],
      ['necdet', 'Babamla ilk dükkânı açtığımızda kasada uyurdum. Hiç bu kadar iyi uyumadım. Sonra para geldi, uyku gitti.'],
      ['necdet', 'Senin o cümlede bir şey var çocuğum. “Sadece ekmek almaya çıktım.” İnsanlar tek bir işi yapmayı unuttu. Ben de unuttum.'],
      [N, 'Patron çekmeceyi kapatıp sana bakıyor. Bu sefer o bir cevap bekliyor.'],
      [N, 'Camın dışında muhasebe katı yine çalışıyormuş gibi yapıyor. Klavye sesleri, bu odanın kapısı açılınca birden hızlanıyor.']],
      ipucu: 'Necdet Bey bunu kimseye anlatmaz. Sana neden anlattığını düşün.',
      choices: [
        { t: '“Siz de bir sabah ekmeğe çıkın efendim. Kendiniz.”', to: 'b4', set: 'necdet_ekmek', guven: { mujgan: +1 } },
        { t: '“Babanız ne derdi bu reklama?”', to: 'b4', set: 'necdet_baba' }] },

    b4: { set: 'ofis', on: ['necdet'], soru: 'Reklamda oynayacak mısın?', lines: [
      [N, 'Necdet Bey gülüyor, gerçekten gülüyor. “Ekmeğe mi?” diyor. “Şoförüm bayılır.” Sonra yüzü yeniden ciddileşiyor.', 'necdet_ekmek'],
      [N, 'Necdet Bey bir süre fotoğrafa bakıyor. “Babam ‘satılmayan yatak olmaz’ derdi” diyor. “Satılmayan insan da olmaz, derdi. Ben inanmazdım.”', 'necdet_baba'],
      [N, 'Necdet Bey bir süre susuyor, sonra telefonunu gösteriyor. Videonun altında dün Müjgan Hanım’a yazdığın mesajın ekran görüntüsü var; kattan biri paylaşmış.', 'k1_bahane_yalan'],
      ['necdet', 'Bunu da gördüm. Kızmadım. Ama insan yalan söyleyince bir borç doğar, değil mi? Reklamla ödersin.', 'k1_bahane_yalan'],
      ['necdet', 'Müjgan Hanım dün “tükendim” yazdığını söyledi. Haklısın. Ben de tükendim, otuz yıldır. Reklam belki ikimize de iyi gelir.', 'k1_bahane_durust'],
      [N, 'Kapının camından Müjgan Hanım’ın sizi izlediğini görüyorsun. Göz göze gelince başını çeviriyor.'],
      [N, 'Necdet Bey yeniden sırtüstü uzanıyor. “Düşün” diyor. “Ama uzun düşünme. Uzun düşünenler uyuyamaz.”']],
      ipucu: 'Bu teklifi kabul edersen yüzün bir yatak markasının olur. Etmezsen başka biri senin pijamanı giyer.',
      choices: [
        { t: '“Tamam. Çekelim. Ama pijama benim, onu ben giyerim.”', to: 'b4b', set: 'k2_reklam_evet', guven: { anne: +1 },
          buyuk: 'Uykum Yatak’ın reklam yüzü oldun. Necdet Bey bunu unutmayacak.' },
        { t: '“Kusura bakmayın. Ben muhasebeciyim, reklam yüzü değil.”', to: 'b4b', set: 'k2_reklam_hayir', guven: { mujgan: +1 },
          buyuk: 'Necdet Bey’e hayır dedin. Reklamı sensiz çekecek.' }] },

    b4b: { set: 'ofis', on: ['necdet', 'mujgan'], lines: [
      ['necdet', 'Harika! Cuma Sarıyer. Ben de geleceğim. Belki çekim arasında uyurum.', 'k2_reklam_evet'],
      ['necdet', 'Peki. Saygı duyarım. Bir dublör buluruz, ördekli pijama her yerde satılıyor.', 'k2_reklam_hayir'],
      [N, 'Odadan çıkarken Müjgan Hanım kapıda seni bekliyor. Elinde bir not kâğıdı var: “Arşivden şu klasörü getirir misiniz? 2019, KDV.”'],
      [N, 'Kâğıdın altına bir de “Acele yok” yazmış. Bu katta o iki kelimeyi bugüne kadar kimse yazmamıştı.'],
      [N, 'Arşiv bodrum katta, floresanları titreyen dar bir oda. Klasörü ararken rafların arasından bir ses duyuyorsun: biri gülüyor.'],
      [N, 'Raflarda yıllara göre dizilmiş klasörler var. 2019 en altta; sırtına biri “Dokunmayın, Müjgan” diye bir etiket yapıştırmış.'],
      [N, 'Rafın arkasına bakıyorsun. Müjgan Hanım senden önce inmiş; telefonuna eğilmiş, sesini çıkarmamaya çalışarak gülüyor. Ekranda bir sosyal medya sayfasının yönetim paneli açık.']],
      ipucu: 'Müjgan Hanım’ı daha önce hiç gülerken görmedin.',
      choices: [
        { t: 'Ses çıkarma. Klasörü al, sessizce çık.', to: 'b5', set: 'mujgan_gordu' },
        { t: 'Öksür. “Klasörü buldum Müjgan Hanım.”', to: 'b5', set: 'mujgan_oksur', guven: { mujgan: -1 } }] },

    b5: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Klasörü alıp çıkıyorsun. Merdivenden çıkarken ekrandaki sayfa gözünün önüne geliyor: köşesinde bir hesap makinesi simgesi vardı. Hesap Kitap Mizah’ın simgesi de hesap makinesi.', 'mujgan_gordu'],
      [N, 'Müjgan Hanım irkilip telefonu cebine koyuyor. “Teşekkür ederim” diyor, yüzü yine taş gibi. “Bunu kimseye söylemenize gerek yok, değil mi? Gülmeyi.”', 'mujgan_oksur'],
      [N, 'Öğle yemeğinde yemekhanede Nazmiye Abla tabağına iki köfte fazladan koyuyor. “Bir de ekmek ister misin?” diye soruyor ve kendi kendine kahkaha atıyor.'],
      [N, 'Masadakiler telefonlarını gösteriyor. Videon şimdi altı milyonda. Biri “Ucunu Da Yedim” yazan bir tişört reklamı açıyor: kırk dokuz liradan başlayan fiyatlarla, “resmi” bir hesaptan satılıyor.'],
      [N, 'Sen kimseye tişört satmadın. Hesabın adı “@ucunudayedim.resmi”; takipçisi bir günde iki yüz bini bulmuş.'],
      [N, 'Nazmiye Abla tepsini geri alırken fısıldıyor: “Benim kızım da tişörtten almış. Para verdi, yazık.”']],
      ipucu: 'Bu hesap senin yüzünle para kazanıyor. Ona ne yaparsan, sahibi bunu görecek.',
      choices: [
        { t: 'Hesabı şikâyet et: “Bu kişi beni taklit ediyor.”', to: 'b5b', set: 'sahte_bildir' },
        { t: 'Hesaba yaz: “Sen kimsin?”', to: 'b5b', set: 'sahte_yaz' },
        { t: 'Bir tişört sipariş et. Kargo nereden geliyor, görürsün.', to: 'b5b', set: 'sahte_siparis', guven: { anne: +1 } }] },

    b5b: { set: 'ofis', on: ['anne'], lines: [
      [N, 'Şikâyet formunu dolduruyorsun. Otomatik bir cevap geliyor: “Talebiniz inceleniyor. Ortalama süre on dört iş günü.”', 'sahte_bildir'],
      [N, 'Mesajın hemen görülüyor, cevap üç saniyede geliyor: “Merhaba! İş birliği için menajerimizle görüşebilirsiniz.” Altında bir numara yok, yalnızca bir gülen yüz.', 'sahte_yaz'],
      [N, 'Kırk dokuz lira ödüyorsun. Sipariş özeti geliyor: “Kargoya veriliyor. Gönderen: UDY Mağaza.” Adres kısmı boş.', 'sahte_siparis'],
      [N, 'Telefonun çalıyor. Arayan annen; sesi bayram sabahı gibi.'],
      ['anne', 'Takipçim doksan bine çıktı! Doksan! Dün otuzdu. Hepsi senin yüzünden. Yani senin sayende, “yüzünden” olumsuz.'],
      ['anne', 'Yarınki derste senin cümleni inceleyeceğim. “Ucunu da yedim.” Buradaki “da” bağlaç mı, ek mi? Ayrı yazılır tabii. İzin veriyor musun?']],
      ipucu: 'Annen otuz yıl ders anlattı. İlk kez bu kadar çok kişi dinliyor.',
      choices: [
        { t: '“Anlat anne. Cümle senin de.”', to: 'b5c', set: 'anne_ders_evet', guven: { anne: +1 } },
        { t: '“Anne, yapma. Yeterince ortadayım zaten.”', to: 'b5c', set: 'anne_ders_hayir', guven: { anne: -1 } }] },

    b5c: { set: 'ofis', on: ['anne'], lines: [
      ['anne', 'Biliyordum! Tebeşiri hazırladım bile. Bir de pijamayı yıkadım, arkada asılı dursun.', 'anne_ders_evet'],
      [N, 'Annen bir süre susuyor. “Peki” diyor. “Ben de ‘ki’ anlatırım. ‘Ki’ kimsenin değil.” Kapatırken sesi biraz kırık.', 'anne_ders_hayir'],
      [N, 'Mesai bitince Müjgan Hanım masanın önünden geçerken duruyor. “Yarın sekiz buçuk” diyor. “Bu sefer gelin.”'],
      [N, 'Asansörün aynasında Serkan’la göz göze geliyorsun. Serkan sarı kazağının yakasını düzeltiyor, bir şey söylemeden önce iniyor.']],
      next: 'b5d' },

    b5d: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Akşam Kabataş’ta tramvaydan inip Beşiktaş’a yürüyorsun. Çarşının girişinde bir seyyar tezgâh var. Askılarda lacivert tişörtler sallanıyor; üstlerinde sarı harflerle “UCUNU DA YEDİM” yazıyor.'],
      [N, 'Tezgâhın başındaki genç seni ya tanımıyor ya da umursamıyor. “Abi, abla, son on tane” diye sesleniyor. “Orijinal, resmi hesabın malı. Maslak’tan geliyor, koli koli.”'],
      [N, 'Tişörtün etiketine bakıyorsun. Küçük harflerle “UDY” yazıyor, altında yıkama talimatı. Senin cümlen, senin pijamanın renginde, yüz elli liraya satılıyor.'],
      [N, 'Tezgâhın yanında bir bidon dolusu ördek desenli rozet var. Rozetlerin arkasında da aynı üç harf: UDY.']],
      ipucu: 'Bu tezgâh senin cümlenle ekmek yiyor. Ne yapacağın bir sonraki tezgâha da ulaşacak.',
      choices: [
        { t: '“Maslak’ın neresinden geliyor bu koliler?”', to: 'b6', set: 'tezgah_maslak' },
        { t: 'Bir tane al. Annene hediye.', to: 'b6', set: 'tezgah_al', guven: { anne: +1 } },
        { t: '“O cümle benim. Kaldır şunları.”', to: 'b6', set: 'tezgah_kavga', guven: { doruk: +1 } }] },

    b6: { set: 'iskele', mood: 'gece', on: ['tuna'], soru: 'Tuna’nın kartını alacak mısın?', lines: [
      [N, 'Genç omuz silkiyor. “Bir plaza işte, camlı, yüksek” diyor. “On dördüncü kat mı ne. Ben kamyonetten alıyorum.”', 'tezgah_maslak'],
      [N, 'Tişörtü katlayıp poşete koyuyorsun. Annen buna ya çok gülecek ya çok kızacak.', 'tezgah_al'],
      [N, 'Genç gülüyor. “Herkes söylüyor bunu” diyor. “Dün beş kişi geldi, hepsi ‘cümle benim’ dedi.” Tişörtleri kaldırmıyor.', 'tezgah_kavga'],
      [N, 'Oradan iskeleye iniyorsun, videonun çekildiği yere. Bankın yanında beyaz spor ayakkabılı, altın kalemli bir adam seni bekliyormuş gibi gülümsüyor.'],
      ['tuna', 'Sonunda! Tuna Ergin, Viral Medya. Sizi bütün gün aradım. Telefonunuz hep meşgul; normal, bugün herkes sizi arıyor.'],
      ['tuna', 'Bakın, net konuşayım. Şu an çok değerli bir içeriksiniz ama üç hafta sonra kimse adınızı hatırlamayacak. Ben bu üç haftayı bir yıla çeviririm.'],
      [N, 'Tuna kartını uzatıyor. Kalın, mat siyah bir kart; üstünde yalnızca bir telefon numarası ve altın harflerle “Viral Medya” yazıyor.'],
      [N, 'Kartın arkası boş. Tuna kalemini çıkarıp arkasına bir rakam yazıyor, altını iki kez çiziyor ve gülümsüyor.'],
      ['tuna', 'O tişörtçüler mi? Korsan. Biz onları da hallederiz. Siz yeter ki imzayı doğru yere atın.']],
      ipucu: 'Tuna senden önce bu iskeleye gelmiş. Kartı alsan da almasan da seni bulacak.',
      choices: [
        { t: 'Kartı al. “Düşüneceğim.”', to: 'b6b', set: 'k2_kart_al',
          buyuk: 'Tuna’nın kartını aldın. Telefonun artık onun da çalacağı bir telefon.' },
        { t: 'Kartı al ve gözünün önünde ikiye yırt.', to: 'b6b', set: 'k2_kart_yirt', guven: { doruk: +1 },
          buyuk: 'Tuna’nın kartını yırttın. Tuna bunu unutmayacak.' }] },

    b6b: { set: 'iskele', mood: 'gece', on: ['tuna'], lines: [
      ['tuna', 'Harika. Yarın sizi ararım. Bu arada, “ucunu da yedim” çok güçlü bir cümle. Hukuken korunmalı. Bunu konuşuruz.', 'k2_kart_al'],
      [N, 'Tuna yırtık kartın iki parçasını yerden alıp ceketinin cebine koyuyor. Gülümsemesi hiç bozulmuyor. “Kart yırtılır” diyor. “Cümle yırtılmaz.”', 'k2_kart_yirt'],
      [N, 'Tuna rıhtım boyunca uzaklaşıyor. Bankın yanında videoyu yeniden açıyorsun: dik çekilmiş, iskeleye soldan bakıyor, Doruk’un sırtı kadrajda.'],
      [N, 'Doruk’un karşısında durduğun yer tam burası. Peki bu görüntü nereden çekildi?'],
      [N, 'Rıhtımda balık tutan bir amca oltasını sarıyor. “Dün buradaydınız” diyor. “Bir çocuk da şuradaydı, yerde, teknelerin oralarda.”']],
      next: 'g2ara' },

    g2ara: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Telefonu kaldırıp videodaki açıyı yakalamaya çalışıyorsun. İskelenin ışıkları bir yanıp bir sönüyor.']],
      ipucu: 'Video alçaktan, soldan çekilmiş. Doruk yatay çeker.',
      oyun: { tur: 'ara', soru: 'Videonun çekildiği yeri bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'fener', ad: 'Yelken direği', t: 'Direğin dibinden bakınca kadraj tamamen tutuyor: banklar, Doruk’un sırtı, senin yüzün. Video buradan çekilmiş.' },
          { yer: 'mavi_kova', ad: 'Teknelerin arkası', t: 'Teknelerin arkasında bir halata dolanmış, ucu kopmuş beyaz bir kablo. Kablolu bir kulaklığın ucu.' },
          { yer: 'gise', ad: 'Kıyıdaki bina', bos: true, t: 'Binanın kapısındaki görevli seni tanıyor. “Ekmek yok bugün mü?” diye soruyor.' },
          { yer: 'can', ad: 'Beyaz tekne', bos: true, t: 'Beyaz teknenin yan tarafına biri tükenmezle “Ucu için” yazmış.' },
          { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Suyun üstünde bir martı uyuyor, dalgayla inip kalkıyor.' }] },
      choices: [
        { t: 'Açıyı buldun.', to: 'b7', sonuc: 'tamam', set: 'g2_aci_buldu', adim: 'e2_dalga.aci' },
        { t: 'Açıyı bulamadın.', to: 'b7', set: 'g2_aci_yok' }] },

    b7: { set: 'vapur_guverte', mood: 'gece', on: ['doruk', 'berk'], lines: [
      [N, 'Yelken direğinin dibinden, diz hizasından çekilmiş. Teknelerin arkasındaki halattan çözdüğün kablo ucunu cebine koyuyorsun.', 'g2_aci_buldu'],
      [N, 'Videoyu durdurup iskelenin her köşesine bakıyorsun ama açıyı bir türlü tutturamıyorsun.', 'g2_aci_yok'],
      [N, 'Telefonun titriyor. Doruk: “Neredesin? Son vapura bin, konuşmamız lazım.” Beşiktaş vapuru kalkmak üzere; koşup son anda biniyorsun.'],
      [N, 'Doruk güvertede, Pamuk dizlerinin üstünde. Seni görünce ayağa fırlıyor.'],
      [N, 'Pamuk’un tasmasına küçük bir mikrofon kılıfı takılmış. Doruk onu kanalın maskotu yapmış; kediye sorulmamış.'],
      ['doruk', 'Bütün gün beni suçladılar. “Ham görüntüyü sattın” diyorlar. Ben bir şey satmadım, sen hayır dedin, sildim!', 'k1_izin_yok'],
      ['doruk', 'Benim videom üç bin izlendi, öteki altı milyon. Biri benim röportajımı başka bir açıdan, benden önce koymuş. Kanalım gölgede kaldı.', 'k1_izin_ver'],
      [N, 'Berk güvertenin öbür ucunda, korkuluğa yaslanmış. Kulaklığı kulağında, sana bakmıyor. Doruk onu işaret ediyor: “Berk de bütün gün bana destek oldu.”'],
      [N, 'Rüzgâr Pamuk’un tüylerini savuruyor. Doruk mikrofonu iki eliyle tutuyor, bırakırsa uçacakmış gibi.']],
      ipucu: 'Doruk’un sana ihtiyacı var. Ya da sen onun sana ihtiyacı olduğunu sanıyorsun.',
      choices: [
        { t: '“Sana inanıyorum. Kim çektiyse beraber bulacağız.”', to: 'b7b', set: 'doruk_inan', guven: { doruk: +1 } },
        { t: '“Kameran senin elindeydi Doruk. Kim çekecekti?”', to: 'b7b', set: 'doruk_suc', guven: { doruk: -1 } },
        { t: 'Cebinden kablo ucunu çıkar. “Bu kimin?”', to: 'b7b', set: 'doruk_kablo', if: 'g2_aci_buldu', guven: { doruk: +1 } }] },

    b7b: { set: 'vapur_guverte', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Beraber. Tamam. Ben soruyu sorarım, sen cevabı bulursun. Anlaştık.', 'doruk_inan'],
      [N, 'Doruk bir an sana bakıyor, sonra başını denize çeviriyor. “Haklısın” diyor. “Benim elimdeydi. Ama benim değildi.”', 'doruk_suc'],
      [N, 'Doruk kabloyu alıp parmaklarının arasında çeviriyor. “Ben kablosuz kullanırım” diyor yavaşça. “Bizim ekipte kablolu kulaklık kullanan…” Cümlesini bitirmiyor.', 'doruk_kablo'],
      [N, 'Güvertenin öbür ucunda Berk korkuluktan ayrılıp aşağı, salona iniyor.', 'doruk_kablo'],
      [N, 'Vapur Kadıköy’e yanaşırken Doruk sana bir çay uzatıyor. “Babam bu vapurlarda çay satardı” diyor. “İskeleler değişir, çay değişmez.”'],
      [N, 'Çay ince belli bardakta, tabağında iki şeker. Doruk şekerlerin ikisini de Pamuk’un önüne bırakıyor; Pamuk koklayıp geçiyor.'],
      [N, 'Telefonun titriyor. Gamze yazıyor.']],
      next: 'g2gamze' },

    g2gamze: { set: 'vapur_guverte', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Ekranda Gamze’nin adı. Mesajın önizlemesinde yalnızca “Acil” yazıyor.']],
      ipucu: 'Gamze kolay kolay “acil” yazmaz.',
      oyun: { tur: 'sohbet', kim: 'gamze', soru: 'Gamze fırından yazıyor.', akis: [
        ['gamze', 'fırının önünde kuyruk var'],
        ['gamze', 'gece on bir. KUYRUK. herkes senin ekmeğinden istiyor'],
        ['gamze', 'babam “ekmek ekmektir” deyip tezgâhı kapatmadı, hâlâ satıyor'],
        { secenek: [
          { t: 'Geliyorum. Ne lazım?', y: 1, cevap: [['gamze', 'iki el. bir de sabır'], ['gamze', 'sen gelme ama. sana da sıra var diyecekler']] },
          { t: 'Benim suçum değil ki.', y: -1, cevap: [['gamze', 'kimse suç demedi'], ['gamze', 'neyse']] },
          { t: 'Satıyor musunuz bari? Kira için iyi olur.', y: 0, cevap: [['gamze', 'kira dediğin ayda bir. bu kuyruk her gece olursa babam ölür']] }] },
        ['gamze', 'bir de biri geldi. takım elbiseli. “bu fırını konuşalım” dedi'],
        { secenek: [
          { t: 'Kim? Adını söyledi mi?', y: 1, cevap: [['gamze', 'kartını bıraktı. altın kalemi vardı'], ['gamze', 'babam kartı fırına attı']] },
          { t: 'Sakın konuşmayın.', y: 0, cevap: [['gamze', 'babam zaten konuşmadı. un attı adamın ayakkabısına']] }] }],
        sonucMetni: { iyi: 'Gamze bir fotoğraf gönderiyor: kuyruğun en başında Ucu oturuyor, ilk müşteri gibi.', orta: 'Gamze “yarın konuşuruz” yazıp çevrimdışı oluyor.', kotu: 'Gamze mesajı görüyor ama cevap yazmıyor.' } },
      choices: [
        { t: 'Gamze’ye cevap verdin.', to: 'b7c', sonuc: 'iyi', guven: { gamze: +1 }, adim: 'e2_dalga.gamze' },
        { t: 'Gamze’yle kısa yazıştın.', to: 'b7c', set: 'g2_gamze_kisa' }] },

    b7c: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gece yarısına doğru Beşiktaş’a döndüğünde fırının önündeki kuyruk köşeyi dönmüş. İnsanlar telefonlarının ışığında bekliyor; birkaçının üstünde ördekli pijama var.'],
      [N, 'Kalabalık seni görünce bir uğultu kopuyor. Biri “Oo, kendisi geldi!” diye bağırıyor. Gamze tezgâhın arkasından sana eliyle “arkadan gel” işareti yapıyor.'],
      [N, 'Arka kapıdan girince sıcak yüzüne çarpıyor. Hamdi Usta tek tek ekmek veriyor; elleri hiç durmuyor. Gamze sana bir önlük fırlatıyor.'],
      [N, 'Tezgâhta ekmekler üst üste yığılmış. Hamdi Usta saymadan veriyor, Gamze de saymadan para alıyor; kasanın çekmecesi hiç kapanmıyor.'],
      ['gamze', 'Ya poşet tut ya da git. Ortada durma.']],
      ipucu: 'Bu kuyruk senin yüzünden. Ne yapacağını Hamdi Usta da görecek.',
      choices: [
        { t: 'Önlüğü giy, poşet tut.', to: 'b8', set: 'tezgah_yardim', guven: { hamdi: +1, gamze: +1 } },
        { t: 'Kapıya çık, kuyruktakilere konuş: “Arkadaşlar, ekmek herkese yetecek.”', to: 'b8', set: 'tezgah_konus', guven: { hamdi: +1 } },
        { t: '“Benim burada olmam işleri karıştırır.” Eve git.', to: 'b8', set: 'tezgah_git', guven: { gamze: -1 } }] },

    b8: { set: 'kafe', mood: 'gece', son: true, on: ['hamdi'], lines: [
      [N, 'Bir buçuğa kadar poşet tutuyorsun. Son müşteri gidince Hamdi Usta tezgâha iki çay koyuyor. “Ekmek bölünmez” diyor. “Ama yük bölünür.”', 'tezgah_yardim'],
      [N, 'Kapıda kuyruğa konuşuyorsun. Biri alkışlıyor, biri video çekiyor, biri “Ucu nerede?” diye soruyor. Kuyruk yine de biraz yatışıyor. Hamdi Usta içeriden başını sallıyor.', 'tezgah_konus'],
      [N, 'Eve yürürken arkana bakıyorsun. Kuyruk hâlâ köşede. Fırının ışığı belli ki sabaha kadar yanacak.', 'tezgah_git'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara: “İyi geceler. Viral Medya’dan Tuna. Yarın sabah dokuzda Maslak’ta bir kahve? Cümleniz için.”', 'k2_kart_al'],
      [N, 'Telefonun titriyor. Bir bildirim: “@ucunudayedim.resmi seni takip etmeye başladı.” Profil fotoğrafı senin yüzün; bio’sunda “Resmi hesap. İş birlikleri için DM” yazıyor.', 'k2_kart_yirt']],
      gelecek: 'Sabah dörtte fırının önünde çadırlar kurulacak, biri sana bir ekmeğin ucu için fiyat soracak ve bir belediye aracı Ucu’yu almaya gelecek.' }
  }
};
