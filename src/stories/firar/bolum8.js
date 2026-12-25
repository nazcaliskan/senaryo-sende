import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 8: "Saat Kaç Babaanne?"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Sağlık ocağında saat çizme testi, Dr. Sinan'ın vicdanı, Edremit'te nöbetçi noter (14.00'te kapanıyor, kâtip Melek Abla):
// 14 Mart 2021 tarihli vekâletname ve koyu gözlüklü kadın. Noterin önünde Turan'ın teklifi.
// Mekânlar: hastane (sağlık ocağı), sokak (köy, yol, Edremit), resmi_daire (noter), kafe (Edremit).
// Büyük kararlar: k8_refakat_sen / k8_refakat_gonul / k8_refakat_husnu (h0), k8_rusvet_red / k8_rusvet_oyun / k8_rusvet_kabul (h5).
// Sonraki bölümlerin okuduğu küçük bayraklar: rapor_temiz, rapor_supheli, katip_kanit, g8_deniz_var.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['İpotek ihtarnamesini hemen babaannene götürdün. Babaannen okudu.', 'k7_zarf_ver'],
    ['İhtarnameyi cebinde saklıyorsun. Turan Amca bilmiyor.', 'k7_zarf_sakla'],
    ['Zarfı babaanneye götürmeyi Gönül Hala’ya bıraktın; götürdü.', 'k7_zarf_gonul'],
    ['Paşa’ya kapıyı açtın; Turan Amca’nın koçu zeytinlikte.', 'k7_pasa_kacir'],
    ['Paşa’yı yakalayıp Turan Amca’ya teslim ettin.', 'k7_pasa_yakala'],
    ['Babana Turan Amca’nın yaptıklarını anlattın.', 'baba_bilir'],
    ['Babaannen bugün sağlık ocağında saat çizecek.']],
  gorevler: [
    { id: 'r8_saat', ad: 'Saat kaç babaanne?', alt: 'Babaannen bir saat çizecek. Sen de vekâletnamenin saatini bulacaksın.',
      adimlar: [{ id: 'refakat', ad: 'Babaannenin yanında kim olacak, seç' }, { id: 'kalem', ad: 'Babaannenin eşyalarını bul' }, { id: 'deniz', ad: 'Barış’a denizi göster' }, { id: 'noter', ad: 'Vekâletnameyi gör' }], gerek: 3,
      odul: { set: 'r8_saat_tam', not: 'Saat de vekâletname de ortada · ipucu: aynı gün iki şehirde birden olunmaz.' } }],
  nodes: {
    g8soguk: { set: 'hastane', soguk: true, lines: [
      [N, 'Boş bir kâğıdın üstünde bir kalem, iki parmak arasında terzi kalemi gibi tutuluyor.'],
      [N, 'Kâğıtta bir saat beliriyor; rakamlar yerli yerinde. Saatin altında kimsenin istemediği bir vapur var.'],
      [N, 'Doktor kâğıda uzun uzun bakıyor. Kapının arkasında bütün bir köy nefesini tutuyor.']],
      next: 'h0' },

    h0: { set: 'hastane', bolum: 'Bölüm 8 · Saat Kaç Babaanne?', on: ['nebahat', 'doktor', 'turan'], soru: 'Muayeneye babaannenin yanında kim girecek?', lines: [
      [N, 'Bayramın ikinci günü saat dokuz. Köyün sağlık ocağında bekleme salonu dolu; bayram diye tansiyonunu ölçtüren herkes burada.'],
      [N, 'Babaannen kapıda dimdik duruyor. Lila hırkası ilikli, saçları yeni toplanmış. Bu sabah aynada uzun durmuş belli.'],
      ['nebahat', 'Sinan, sen bana saat çizdireceksin. Ben de sana bir gömlek dikeceğim. Kim daha iyi iş çıkaracak, görürüz.', 'k6_muayene_destek'],
      ['nebahat', 'Gerek olmadığını söyledin. Ben de biliyorum. Ama girip çıkacağım ki kimse bir daha sormasın.', 'k6_muayene_karsi'],
      ['nebahat', 'Sofrada kimse bir şey demedi. Ben de girerim o zaman. Ne olacaksa olsun.', 'k6_muayene_sus'],
      ['doktor', 'Yanına bir refakatçi alabilirsin Nebahat Teyze. Usul böyle.'],
      ['turan', 'Ben girerim. Oğluyum. Vekiliyim de.'],
      [N, 'Babaannen Turan’a bakmıyor. Sana bakıyor; kararı sana bırakmış.']],
      ipucu: 'O odaya kim girerse, raporun ne yazdığını da o anlatacak.',
      choices: [
        { t: '“Ben girerim.”', to: 'h0b', set: 'k8_refakat_sen', guven: { nebahat: +1 }, adim: 'r8_saat.refakat',
          buyuk: 'Muayeneye babaannenin yanında sen girdin.' },
        { t: '“Gönül Hala girsin. Vasi diyen raporu da görsün.”', to: 'h0b', set: 'k8_refakat_gonul', adim: 'r8_saat.refakat',
          buyuk: 'Muayeneye Gönül Hala’yı soktun.' },
        { t: '“Hüsnü Kaptan girsin. Nikâh onun da nikâhı.”', to: 'h0b', set: 'k8_refakat_husnu', guven: { baris: +1, kacis: +1 }, adim: 'r8_saat.refakat',
          buyuk: 'Muayeneye babaannenin yanında Hüsnü Kaptan girdi.' }] },

    h0b: { set: 'hastane', on: ['nebahat', 'doktor', 'gonul', 'husnu'], lines: [
      [N, 'Babaannenin koluna giriyorsun. Turan Amca bir adım öne çıkıyor, sonra geri çekiliyor.', 'k8_refakat_sen'],
      [N, 'Gönül Hala yerinden kalkıyor; elindeki çizik hâlâ kırmızı. Annesinin koluna giriyor ve kapıda bir an duruyor.', 'k8_refakat_gonul'],
      ['gonul', 'Anne, ben bunu istemiştim. Şimdi ben girip göreceğim. Ne çıkarsa.', 'k8_refakat_gonul'],
      [N, 'Hüsnü kasketini çıkarıp koltuğunun altına sıkıştırıyor. “Ben vapurda da refakatçiydim” diyor. “Yolcu korkmasın diye.”', 'k8_refakat_husnu'],
      [N, 'Kapı kapanmadan babaannen başını uzatıyor.'],
      ['nebahat', 'Gözlüğüm, kalemim, mendilim. Salonda bir yerde bıraktım. Getir.'],
      [N, 'Babaannen kendi kalemi olmadan saat çizmez. Elli yıl terzilik yapmış.']],
      next: 'g8ara' },

    g8ara: { set: 'hastane', lines: [
      [N, 'Bekleme salonunda herkes sana bakıyor; kimse yardım etmiyor ama herkes bir şey biliyormuş gibi.']],
      ipucu: 'Babaannen oturduğu yerin çevresine bırakır: duvardaki şeride, turuncu desenli zemine, bir de duvardaki yazılara iğneyle.',
      oyun: { tur: 'ara', soru: 'Babaannenin üç eşyasını bekleme salonunda bul.', gerek: 3, hak: 3, noktalar: [
        { yer: 'serit', ad: 'Mavi şerit', t: 'Duvardaki mavi şeridin üstünde babaannenin gözlüğü duruyor. Camında bir parmak izi var, kaptanınki olsa gerek.' },
        { yer: 'islak', ad: 'Turuncu desenli zemin', t: 'Yerdeki turuncu desenin üstünde ucu yassı bir terzi kalemi var. Elli yıldır aynı marka.' },
        { yer: 'ilan', ad: 'Duvardaki yazılar', t: 'Duvardaki yazıların arasına toplu iğneyle lila bir mendil tutturulmuş. Babaannen her yere iğne taşır.' },
        { yer: 'saat', ad: 'Duvar paneli', bos: true, t: 'Paneldeki saat dokuzu geçiyor. Babaannen birazdan bunu çizecek.' },
        { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zeminde Hasan Amca’nın bastonunun izleri var, bir de eski bir drahmi.' }],
        sonucMetni: { tamam: 'Gözlük, kalem, mendil. Babaannen üçünü kapının aralığından alıp göz kırpıyor.', eksik: 'Bir şey eksik. Babaannen “Olsun” diyor ama dudaklarını büzüyor.' } },
      choices: [
        { t: 'Babaannenin eşyaları bulundu.', to: 'h0c', sonuc: 'tamam', set: 'g8_kalem_tam', adim: 'r8_saat.kalem' },
        { t: 'Terzi kalemi bulunamadı.', to: 'h0c', set: 'g8_kalem_yok' }] },

    h0c: { set: 'hastane', on: ['turan', 'efe'], lines: [
      [N, 'Eşyaları kapıdan uzatıp döndüğünde Turan Amca yanındaki boş sandalyeye oturmuş. Eline bir bayram şekeri tutuşturuyor.'],
      ['turan', 'Bak yeğenim, bu doktor işi senin için de iyi. Rapor çıkarsa annem kimseye bir şey imzalayamaz. Ne kaptana, ne bankaya.'],
      ['turan', 'Ben annemi korumaya çalışıyorum. Sen de bunu anlarsın, akıllısın.'],
      [N, 'Turan Amca bunu söylerken gözünü muayene odasının kapısından ayırmıyor. Telefonu dizinin üstünde, ekranı açık.'],
      [N, 'Efe karşı sırada oturmuş, telefonunu ikinize çevirmiş. Kayıtta mı, değil mi, anlaşılmıyor.']],
      ipucu: 'Turan Amca seni yanına çekmeye çalışıyor. Cevabın, odanın içindeki doktora da ulaşabilir.',
      choices: [
        { t: '“Amca, annenin korunmaya ihtiyacı yok. Bak, kendi eliyle çiziyor.”', to: 'h1', set: 'turan_koru_red', guven: { nebahat: +1 } },
        { t: 'Şekeri al, gülümse, bir şey deme.', to: 'h1', set: 'turan_koru_sus' },
        { t: 'Efe’ye işaret et: “Çekiyor musun?” Efe başını sallasın.', to: 'h1', set: 'turan_koru_kayit', guven: { efe: +1 } }] },

    h1: { set: 'hastane', on: ['nebahat', 'doktor'], lines: [
      [N, 'Muayene odası küçük: bir masa, bir sedye, duvarda bir göz tablosu. Doktor Sinan babaannenin önüne boş bir kâğıt koyuyor.', 'k8_refakat_sen'],
      [N, 'Kapı aralık. Salondan içerisi görünüyor: Doktor Sinan babaannenin önüne boş bir kâğıt koyuyor.', '!k8_refakat_sen'],
      ['doktor', 'Bir saat çiz Nebahat Teyze. Bütün rakamlarıyla. Akrep ve yelkovan on biri on geçeyi göstersin.'],
      [N, 'Babaannen kendi terzi kalemini alıyor ve çizmeye başlıyor; daire tek hamlede kapanıyor.', 'g8_kalem_tam'],
      [N, 'Babaannen masadaki tükenmez kalemi alıyor, bir an tartıyor, sonra çizmeye başlıyor. Daire biraz eğri ama kapanıyor.', 'g8_kalem_yok'],
      [N, 'Turan Amca dışarıda, yanındaki sandalyede şekerin ambalajını kıvırıp duruyor; az önce ona söylediğin cümleden beri susuyor.', 'turan_koru_red'],
      [N, 'Efe’nin telefonu hâlâ Turan Amca’ya dönük. Turan Amca bunu fark edince telefonunu cebine koyuyor ama mesajı çoktan yollamış.', 'turan_koru_kayit'],
      [N, 'Doktor Sinan’ın telefonu masada titriyor. Ekranda “Turan” yazıyor; mesajın ilk satırı görünüyor: “Unutma, iki soru yeter.”'],
      [N, 'Doktor Sinan telefonu ters çeviriyor ama yüzü kızarıyor. Elini sol kulağına, eski dikiş izine götürüyor.']],
      ipucu: 'Doktorun vicdanı bir yerde. Ona hangi yoldan ulaştığın raporun ne yazacağını belirler.',
      sure: 14,
      choices: [
        { t: 'İçeri gir: “Doktor Bey, babaannem kulağınızı dikmişti. Siz ona ne dikeceksiniz?”', to: 'h1b', set: 'sinan_vicdan' },
        { t: 'Gir. Telefonunu masaya koy: “Turan Amca’nın sesi kayıtlı. ‘Saat çizdir, raporu yaz’ diyor.”', to: 'h1b', set: 'sinan_kayit', guven: { nehir: +1 }, if: 'k6_kayit_al' },
        { t: 'Girme. Doktor kendi kararını versin.', to: 'h1b', set: 'sinan_sus', varsayilan: true }] },

    h1b: { set: 'hastane', on: ['doktor'], lines: [
      [N, 'Doktor Sinan kalemini bırakıyor ve kulağındaki izi okşuyor. “Yedi yaşındaydım” diyor. “Kimse elimi tutmadı, Nebahat Teyze tuttu.”', 'sinan_vicdan'],
      [N, 'Kayıttan Turan Amca’nın sesi geliyor: “Sinan, bayramın ikinci günü sabah. Saat çizdir, iki soru sor, raporu yaz.” Doktor kaydı kapatıyor ve yüzünü ellerine gömüyor.', 'sinan_kayit'],
      [N, 'Kapının dışında bekliyorsun. Duvar saatinin tıkırtısından ve Turan Amca’nın şeker ambalajını kıvırmasından başka ses yok.', 'sinan_sus'],
      [N, 'Babaannen çizimini bitirmiş. Saat doğru, rakamlar yerli yerinde. Saatin altında küçük bir vapur var; dumanı bile.'],
      ['nebahat', 'Vapuru sen istemedin, biliyorum. Ben istedim. Saat yalnız durmasın.'],
      [N, 'Doktor Sinan kâğıda bakıyor, sonra rapor formuna. Kalemi formun üstünde duruyor.']],
      ipucu: 'Doktor yazmak üzere. Son bir hamle onu doğru tarafa itebilir; ya da hiç itmeyebilir.',
      choices: [
        { t: 'Doktora başınla hafifçe işaret et: doğruyu yaz.', to: 'h2', set: 'rapor_temiz', if: 'sinan_vicdan' },
        { t: 'Telefonu cebinden yarım çıkar. Doktor görsün, yeter.', to: 'h2', set: 'rapor_temiz', if: 'sinan_kayit' },
        { t: 'Babaannenin elini tut. Doktor ikinizi birlikte görsün.', to: 'h2', set: 'rapor_temiz', if: 'nebahat>=4' },
        { t: 'Turan Amca’ya bak. Bakalım o ne yapacak.', to: 'h2', set: 'rapor_supheli', guven: { vasi: +1 } }] },

    h2: { set: 'hastane', on: ['doktor', 'turan', 'nebahat', 'nehir'], lines: [
      [N, 'Doktor Sinan raporu yazıp imzalıyor ve kapıyı açıyor. Bekleme salonu bir anda susuyor.'],
      ['doktor', 'Nebahat Hanım’ın bilişsel durumu yaşına göre çok iyi. Hukuki işlemlere ehildir. Hayırlı olsun.', 'rapor_temiz'],
      [N, 'Salon alkışlıyor. Hasan Amca bastonunu yere vuruyor. Babaannen başını dik tutup Turan Amca’nın önünden geçiyor.', 'rapor_temiz'],
      ['doktor', 'Raporu bayramdan sonra yazacağım. Bazı testleri Balıkesir’de tekrarlamak lazım.', 'rapor_supheli'],
      [N, 'Salonda bir uğultu kopuyor. Babaannen bir şey demiyor; saatin çizili olduğu kâğıdı katlayıp çantasına koyuyor. Turan Amca gülümsüyor.', 'rapor_supheli'],
      ['nebahat', 'Testi tekrarlasınlar. Ben de saati tekrar çizerim. Vapuru da.', 'rapor_supheli'],
      [N, 'Kapıda Nehir beliriyor, nefes nefese, elinde telefonu. Doğrudan sana yürüyor.'],
      ['nehir', 'Edremit’te nöbetçi noter var. Saat ikiye kadar açık. Vekâletname oradaysa bugün görürüz.']],
      next: 'h2b' },

    h2b: { set: 'hastane', on: ['nebahat', 'gonul', 'husnu'], lines: [
      [N, 'Bekleme salonunun köşesinde Gönül Hala annesinin önünde duruyor. Muayeneyi baştan sona izlemiş; yüzü ağlamaktan şişmiş.', 'k8_refakat_gonul'],
      ['gonul', 'Anne, saatin rakamlarını benden düzgün yazdın. Ben on ikiyi hep yamuk yazarım.', 'k8_refakat_gonul'],
      [N, 'Hüsnü çizimin fotoğrafını telefonuna çekmiş; ekranı herkese gösteriyor. “Vapur benim vapurum” diyor. “Bacası bile doğru.”', 'k8_refakat_husnu'],
      [N, 'Babaannen çizdiği kâğıdın bir kopyasını sana veriyor. “Al” diyor. “Bir gün sen de bir saat çizersin. Altına ne koyacağına sen karar ver.”', 'k8_refakat_sen'],
      [N, 'Gönül Hala salonun ortasında annesinin elini tutuyor. Herkes bakarken, sesli sesli konuşuyor.'],
      ['gonul', 'Anne, ben bir şey yaptım. Sana bir şey söylemem lazım.'],
      ['nebahat', 'Biliyorum Gönül. Çizik elinde. Sonra konuşuruz. Şimdi torunum Edremit’e gidecek.'],
      [N, 'Babaannen sana dönüyor. Gözlerinde bir soru var: noterde ne arayacağını biliyor gibi.']],
      ipucu: 'Babaannen nereye gittiğini biliyor. Ona ne kadarını söyleyeceğin, akşam Turan’la nasıl konuşacağını belirler.',
      choices: [
        { t: '“Vekâletnameye bakacağım babaanne. Döndüğümde her şeyi anlatırım.”', to: 'h2c', set: 'noter_soyle', guven: { nebahat: +1 } },
        { t: '“Bir işim var babaanne. Akşama dönerim.”', to: 'h2c', set: 'noter_sakla' },
        { t: '“Sen de gel babaanne. Kendi kâğıdını kendin gör.”', to: 'h2c', set: 'noter_davet', guven: { nebahat: +1, kacis: +1 } }] },

    h2c: { set: 'sokak', on: ['nebahat', 'turan'], lines: [
      [N, 'Babaannen başını sallıyor. “Anlat” diyor. “Ama önce ye bir şey. Aç karnına kâğıt okunmaz.”', 'noter_soyle'],
      [N, 'Babaannen gözlerini kısıyor. “İş” diyor. “Bayramda iş. Peki.” Bir şey anlamış ama sormuyor.', 'noter_sakla'],
      [N, 'Babaannen gülüyor. “Ben geldim mi Turan da gelir” diyor. “Sen git. Ben buradan bakarım. Telefonu açık tut.”', 'noter_davet'],
      [N, 'Sağlık ocağının önünde Turan Amca annesinin kolunu tutup bir kenara çekiyor. Babaannen kolunu kurtarıyor.'],
      ['turan', 'Anne, bu nikâh işi aceleye geldi. Bayramdan sonra oturur konuşuruz. Ben de bir imza işi için Edremit’e gidiyorum.'],
      ['nebahat', 'Senin imzaların hiç bitmiyor Turan. Babanın bir tek imzası vardı, nüfus kâğıdında. Senin yüz tane.'],
      ['nebahat', 'Torunuma söz verdim. Senin kâğıtlarına imza yok.', 'k3_soz_imza'],
      [N, 'Turan Amca başını sallıyor ama sana bakıyor. Sonra cipine binip Edremit yoluna çıkıyor.'],
      [N, 'Gönül Hala kapının önünde abisine bakıyor. Dün zarfı annesine o götürmüştü; bugün abisinin yanından geçerken başını çeviriyor.', 'k7_zarf_gonul'],
      [N, 'Baban sağlık ocağının basamağında duruyor. Abisinin cipine binişini izliyor; elini kaldırmıyor.', 'baba_bilir'],
      [N, 'Nehir’in pikabı kapının önünde, motoru çalışıyor. Barış da yanında; ikisi de sana bakıyor.']],
      next: 'h3' },

    h3: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Pikabın ön koltuğunda iki kişilik yer var, kasada ise samanlar. Nehir direksiyona geçmiş, Barış kapıyı tutuyor.'],
      ['nehir', 'Ben sürerim. Yolu bilirim. Ama kim geliyor, siz karar verin.'],
      ['baris', 'Ben gelebilirim. Ya da babaannenin yanında kalırım. Dedem bugün çok heyecanlı, ilacını unutabilir.'],
      [N, 'Saat on bir. Noter ikide kapanıyor. Turan Amca on dakika önden gitti; cipinin kaldırdığı toz yolda hâlâ dağılmadı.'],
      [N, 'Nehir saman balyalarından birini kasaya geri itiyor. “Bu pikap Nebahat Hanım’ı da taşıdı” diyor. “Dört yıl önce, ilk geldiğim gün.”']],
      ipucu: 'Pikabın ön koltuğu dar. Kimin yanında oturduğun, yol boyunca kiminle konuşacağını belirler.',
      choices: [
        { t: '“Nehir, sen sür, ben yanında. Barış, sen babaanneme bak.”', to: 'h3b', set: 'noter_nehir', guven: { nehir: +1, baris: -1 } },
        { t: '“Barış, sen de gel. Ön koltukta, yanımda.”', to: 'h3b', set: 'noter_baris', guven: { baris: +1, nehir: -1 } },
        { t: '“Siz önde oturun. Ben kasaya, samanların üstüne geçerim.”', to: 'h3b', set: 'noter_ikisi' }] },

    h3b: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Yol zeytinliklerin arasından iniyor. Nehir hızlı sürüyor, virajlarda bile vites küçültmüyor.', 'noter_nehir'],
      ['nehir', 'Ben bu köye dört yıl önce geldim. Ziraat müdürlüğü gönderdi, kalmayacaktım. Sonra kaldım. Nebahat Hanım yüzünden.', 'noter_nehir'],
      ['nehir', 'Bana ilk günden bir tabak dolma getirdi. “Muhtar kız açtır” dedi. Haklıydı.', 'noter_nehir'],
      [N, 'Pikabın ön koltuğunda üç kişisiniz. Her viraj bir dirsek, her tümsek bir kahkaha. Barış’ın omzu omzuna yaslanıyor.', 'noter_baris'],
      ['nehir', 'Kabin memuru bey, kolunuz vites kolumun üstünde.', 'noter_baris'],
      ['baris', 'Özür dilerim muhtar hanım. Uçakta vites yok.', 'noter_baris'],
      [N, 'Kasada samanların üstünde oturuyorsun. Rüzgâr saçını darmadağın ediyor; arka camdan Nehir ile Barış’ın konuştuğunu görüyorsun ama duymuyorsun.', 'noter_ikisi'],
      [N, 'Bir ara Barış arka camı açıp başını uzatıyor. “Yaşıyor musun?” diye bağırıyor. Nehir gülüyor.', 'noter_ikisi'],
      [N, 'Edremit yaklaşınca Barış camdan dışarı bakıp susuyor. Aşağıda körfez bir an görünüp kayboluyor.', '!noter_nehir'],
      [N, 'Edremit yaklaşınca Nehir sana dönüyor. “Bir şey soracağım” diyor. “Bu bitince İstanbul’a mı döneceksiniz?”', 'noter_nehir']],
      route: [['noter_nehir', 'h3n'], ['', 'g8kanit']] },

    h3n: { set: 'sokak', on: ['nehir'], lines: [
      [N, 'Nehir yola bakmaya devam ediyor; cevabı bekliyor ama bakmadan.'],
      [N, 'İş, ev, istifa mektubu. İstanbul bir yerde duruyor; ama şu an bu pikabın camından çok uzak.']],
      ipucu: 'Nehir sana bir soru sordu. Cevabın bayramdan sonrasını da değiştirebilir.',
      choices: [
        { t: '“Bilmiyorum. Belki dönmem.”', to: 'h4', set: 'nehir_donmem', guven: { nehir: +1, kacis: +1 } },
        { t: '“Dönmem lazım. İşim var.”', to: 'h4', set: 'nehir_donerim' },
        { t: '“Neden sordun?”', to: 'h4', set: 'nehir_neden', guven: { nehir: +1 } }] },

    g8kanit: { set: 'sokak', on: ['baris'], lines: [
      ['baris', 'Dedem bütün hayatını denizde geçirdi. Şimdi bir dağ köyünde evlenecek. Denizsiz kalırsa ne olur?'],
      ['baris', 'Bana bir şey göster. Dedem orada boğulmayacak, desin.']],
      ipucu: 'Kozluca bir yamaçta. Yamaçtan bakan körfezi görür. Bir de babaannen saatin altına neden vapur çizdi?',
      oyun: { tur: 'kanit', kim: 'baris', soru: 'Barış’a ne gösteriyorsun?', esyalar: [
        { id: 'foto', ad: 'Zeytinlikten bir fotoğraf', t: 'Gönül Hala’yla yamaçtayken çektiğin: ağaçların arasından körfezin mavisi.', sonuc: 'dogru', tepki: 'Barış fotoğrafı büyütüyor. Ağaçların arasında bir şerit mavi var. “Deniz” diyor. “Uzak ama deniz.”' },
        { id: 'vapur', ad: 'Saatin altındaki vapur', t: 'Muayene odasında, doktor dosyaya koymadan önce çektiğin fotoğraf.', if: 'k8_refakat_sen', sonuc: 'dogru', tepki: 'Barış uzun uzun bakıyor. “Saatin altına vapur. Babaannen denizi yanında taşıyor.”' },
        { id: 'drahmi', ad: 'Eski bir drahmi', t: 'Bekleme salonunun zemininde bulduğun para.', sonuc: 'komik', tepki: 'Barış gülüyor. “Bununla Midilli’ye bilet alınmaz. Ama dedem alırdı.”' },
        { id: 'anahtar', ad: 'Pikabın anahtarı', t: 'Nehir’in. Kontakta değilse cebinde.', sonuc: 'yanlis', tepki: 'Barış anahtara bakıyor. “Bu bir pikap. Deniz değil.”' }] },
      choices: [
        { t: 'Barış denizi gördü.', to: 'g8kanit2', sonuc: 'dogru', set: 'g8_deniz_var', adim: 'r8_saat.deniz', guven: { baris: +1 } },
        { t: 'Barış hâlâ denizi arıyor.', to: 'g8kanit2', set: 'g8_deniz_yok' }] },

    g8kanit2: { set: 'sokak', on: ['baris'], lines: [
      [N, 'Barış telefonu sana geri veriyor ama elini bir an fazla tutuyor. “Tamam” diyor. “Dedem boğulmaz.”', 'g8_deniz_var'],
      [N, 'Barış omuz silkip camdan dışarı bakıyor. “Bilmiyorum” diyor. “Belki alışır. Ben alışamadım ama.”', 'g8_deniz_yok'],
      [N, 'Edremit’in ara sokaklarında nöbetçi noterin tabelası beliriyor. Saat on ikiye yirmi var.']],
      next: 'h4' },

    h4: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Noterliğin içi serin. Bekleme sırasında iki kişi var; gişenin arkasında hırkalı, gözlüklü bir kadın bulmaca çözüyor.', '!nehir_donmem'],
      [N, 'Nehir pikabı park edip sana dönüyor. “Belki dönmem” cümlesini kafasında tartıyor belli. Bir şey demeden içeri giriyor.', 'nehir_donmem'],
      [N, 'Kâtibin masasının üstündeki isimlikte “Melek” yazıyor. Duvarda eski bir vapur fotoğrafı asılı.'],
      ['nehir', 'Melek Abla, iyi bayramlar. Bir vekâletnameye bakmamız lazım. Nebahat Hanım adına, Turan Bey vekil.'],
      [N, 'Melek Abla gözlüğünün üstünden bakıyor. “Vekâletname sahibinden başkasına gösterilmez” diyor. “Usul.”'],
      [N, 'Nehir çantasından kooperatif defterinin mühürlü kopyasını çıkarıp masaya koyuyor. Melek Abla kopyaya bakıyor, mühre bakıyor.', 'defter_kopya'],
      [N, 'Nehir muhtarlık mührünü çantasından çıkarıp masaya koyuyor. Melek Abla mühre bakıyor, sonra Nehir’e. Bir şey demiyor.'],
      [N, 'Bulmacanın bir kutusu boş kalmış: altı harf, “denizci”. Kalemi kutunun üstünde bekliyor.']],
      ipucu: 'Bir kâtibin kapısı usulle açılmaz. Ama bazen bir kelimeyle, bir kanıtla ya da bir yüzle açılır.',
      choices: [
        { t: 'Bulmacaya eğil: “Altı harf, denizci. Gemici olabilir mi?”', to: 'h4b', set: 'katip_nazik', delil: 'vekalet', adim: 'r8_saat.noter' },
        { t: 'Telefonu çıkar, hastane kaydını göster: “O gün babaannemin iki gözü bantlıydı.”', to: 'h4b', set: 'katip_kanit', if: 'delil_epikriz', delil: 'vekalet', adim: 'r8_saat.noter' },
        { t: 'Babaanneni görüntülü ara, telefonu Melek Abla’ya uzat.', to: 'h4b', set: 'katip_nebahat', guven: { nebahat: +1 }, delil: 'vekalet', adim: 'r8_saat.noter' }] },

    h4b: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Melek Abla kutuya “gemici” yazıyor. Tutuyor. Gülümseyip duvardaki fotoğrafı gösteriyor: “Babam o vapurda tayfaydı. Hüsnü Kaptan’ın vapurunda.”', 'katip_nazik'],
      [N, 'Melek Abla ekrana bakıyor: 14 Mart 2021, Balıkesir, iki gözden katarakt, akşam altıya kadar bantlı. Gözlüğünü düzeltiyor.', 'katip_kanit'],
      [N, 'Babaannen ilk çalışta açıyor. “Kızım, ben Nebahat” diyor. “Vekâletnamemi bana okur musun? Benim kâğıdım, hakkım değil mi?”', 'katip_nebahat'],
      [N, 'Melek Abla arka odaya gidip bir dosyayla dönüyor. “Size veremem” diyor. “Ama okuyabilirim.”'],
      [N, 'On dört Mart 2021, saat on altı kırk, Edremit. Genel vekâletname. Vekil eden Nebahat Hanım, vekil Turan. Her türlü tapu, ipotek ve satış yetkisi.'],
      [N, 'Saat on altı kırk. Babaannen o saatte Balıkesir’de, hastanede, iki gözü kapalı yatıyordu. Balıkesir ile Edremit arası bir buçuk saat.'],
      [N, 'Melek Abla dosyanın kenarındaki kendi notunu okuyor: “Vekil eden koyu gözlüklü, başörtülü, konuşmadı. Oğlu konuştu. İmza titrek.”'],
      ['nehir', 'Nebahat Hanım’ın kimliği o gün de Turan Bey’in elindeymiş. Eski bir vesikalık, koyu bir gözlük. Yeter.']],
      next: 'h4c' },

    h4c: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Melek Abla dosyayı kapatıp avucunu üstüne koyuyor. Bir süre konuşmuyor.'],
      [N, 'Sonra bir kâğıda bir şey yazıp sana uzatıyor: dosya numarası, tarih, saat ve kendi adı.'],
      [N, 'Melek Abla “Mahkeme sorarsa ben anlatırım” diyor. “Ben o kadını hatırlıyorum. Elleri titremiyordu. Yaşlı kadınların elleri titrer.”'],
      ['nehir', 'Bu bir sahtecilik. Savcılığa gider.'],
      [N, 'Telefonunda Turan Amca’nın kahvehanenin avlusundaki sesi duruyor: “Vekâletname geçerli ama yenilemek lazım.” Şimdi neden yenilemek istediği belli.', 'k6_kayit_al'],
      [N, 'Cebindeki ihtarname kâğıdı ile Melek Abla’nın notu aynı hikâyeyi anlatıyor: önce sahte bir imza, sonra bir ipotek.', 'k7_zarf_sakla'],
      [N, 'Nehir kâğıdı katlayıp cebine koyuyor. Saat ikiye beş var; Melek Abla kepenk düğmesine uzanıyor.'],
      [N, 'Kapıdan çıkarken Nehir seni durduruyor. Telefonu elinde; savcılığın numarasını bulmuş ama aramamış.']],
      next: 'h4d' },

    h4d: { set: 'sokak', on: ['nehir', 'baris?!noter_nehir'], lines: [
      ['nehir', 'Şimdi ne yapacağız? Savcılık bayramdan sonra açılır. Nikâh yarın saat on birde.'],
      ['nehir', 'Bunu bu gece Turan Bey’in yüzüne vurabiliriz. Ya da sessiz kalırız, nikâh kıyılır, sonra savcılığa gideriz.'],
      [N, 'Nehir haklı: iki yolun da bedeli var. Turan Amca’yla bu gece yüzleşirsen nikâh gerilir. Beklersen Turan Amca bir şey daha kurabilir.'],
      ['baris', 'Ben babaanneni düşünüyorum. Yarın nikâhında oğlunun yüzüne nasıl bakacak?', 'noter_baris'],
      ['baris', 'Ben babaanneni düşünüyorum. Yarın nikâhında oğlunun yüzüne nasıl bakacak?', 'noter_ikisi'],
      [N, 'Telefonundaki kayıtlar, cebindeki kâğıtlar ve babanın abisine bakışı. Hepsi yarın aynı ağacın altında olacak.']],
      ipucu: 'Bir sırrı ne zaman açacağın, kimin onu duyacağını değiştirir.',
      choices: [
        { t: '“Bu gece. Kına gecesinde. Babamın önünde.”', to: 'h4e', set: 'yuzles_bu_gece', guven: { baba: +1 } },
        { t: '“Önce babaanneme söyleyeceğim. Kararı o versin.”', to: 'h4e', set: 'yuzles_babaanne', guven: { nebahat: +1 } },
        { t: '“Nikâhtan sonra. Babaannemin günü bozulmasın.”', to: 'h4e', set: 'yuzles_sonra' }] },

    h4e: { set: 'sokak', on: ['nehir'], lines: [
      ['nehir', 'Bu gece. Tamam. O zaman kınayı ben yakarım, sen de konuşursun. İkimiz birlikte.', 'yuzles_bu_gece'],
      ['nehir', 'Doğru. Bu onun zeytinliği, onun oğlu. Karar da onun.', 'yuzles_babaanne'],
      ['nehir', 'Nikâhtan sonra. Peki. Ama Turan Bey o zamana kadar boş durmaz, bilin.', 'yuzles_sonra'],
      [N, 'Nehir pikabın kapısını açıyor. Tam binerken sokağın köşesinde tanıdık bir cip görüyorsun.']],
      next: 'h5' },

    h5: { set: 'sokak', mood: 'gergin', on: ['turan'], soru: 'Turan Amca’nın elini sıkacak mısın?', lines: [
      [N, 'Noterliğin önünde sokak boş, güneş tepede. Nehir pikaba gidip telefonla birini arıyor; sırtı dönük.'],
      ['turan', 'Yeğenim. Burada mıydın? Ben de bir arkadaşı ziyarete gelmiştim. Bayram.'],
      [N, 'Turan Amca terli, takım elbiseli ve gülümsüyor. Kolunu omzuna atıp sesini alçaltıyor.'],
      ['turan', 'Akıllı insanlar anlaşır. Zeytinliğin yarısı senin. Yetmiş ağaç. Her yıl iki ton zeytin. Bu noter işini unut, ipoteği ben kapatırım.'],
      ['turan', 'İşsiz kalacaksın diye duydum. Bu ağaçlar seni geçindirir.', 'k5_is_itiraf'],
      ['turan', 'Unutmazsan ben de bir şey unutmam. Facebook’u kim açtı? Annemi kim kaçırdı? Vasi davasında ilk soru bu olur.'],
      [N, 'Turan Amca elini uzatıyor. Kalın, yüzüklü, zeytinyağı kokan bir el.']],
      ipucu: 'Turan Amca bir kapı açıyor, bir kapı kapatıyor. Hangisinden geçeceğin bu hikâyenin nasıl biteceğini belki de en çok belirleyecek karar.',
      choices: [
        { t: 'Elini sıkma: “Zeytinlik babaannemin amca. Yarısı değil, hepsi.”', to: 'h5b', set: 'k8_rusvet_red', guven: { nebahat: +1, baba: +1 },
          buyuk: 'Turan Amca’nın teklifini reddettin.' },
        { t: 'Elini sık ve gülümse. Cebindeki telefon kayıtta.', to: 'h5b', set: 'k8_rusvet_oyun',
          buyuk: 'Turan Amca’nın elini sıktın; telefonun her şeyi kaydetti.' },
        { t: 'Elini sık. Gerçekten. Yetmiş ağaç, iki ton zeytin.', to: 'h5b', set: 'k8_rusvet_kabul', guven: { nebahat: -2, baba: -1 },
          buyuk: 'Turan Amca’yla anlaştın. Yetmiş ağaç senin olacak.' }] },

    h5b: { set: 'sokak', mood: 'gergin', on: ['turan', 'nehir'], son: true, lines: [
      [N, 'Elin yanında duruyor. Turan Amca’nın eli bir süre havada kalıyor, sonra cebine giriyor.', 'k8_rusvet_red'],
      ['turan', 'Peki. Ben teklif ettim. Unutma, ben teklif ettim.', 'k8_rusvet_red'],
      [N, 'Turan Amca’nın elini sıkıyorsun. Sıcak ve terli. Cebindeki telefonun ekranında kırmızı bir nokta yanıyor; bütün teklif kayıtta.', 'k8_rusvet_oyun'],
      ['turan', 'Aferin. Yarın sabah onda nöbetçi notere gel. Kâğıtları hazırlatırım.', 'k8_rusvet_oyun'],
      [N, 'Turan Amca’nın elini sıkıyorsun. Turan Amca seni kendine çekip sırtına üç kez vuruyor.', 'k8_rusvet_kabul'],
      ['turan', 'Yarın saat on birde nöbetçi noter. Annemin nikâhıyla aynı saatte. Kimse fark etmez.', 'k8_rusvet_kabul'],
      [N, 'Turan Amca cipine binip gidiyor. Nehir telefonu kapatıp sana dönüyor; yüzünden bir şey görmüş mü, anlayamıyorsun.'],
      ['nehir', 'Savcılıkla konuştum. Bayramdan sonra başvuru alırlar. Ama yarın nikâh var. O kadar beklemeyiz.'],
      [N, 'Bu gece kına gecesinde konuşacaksın. Nehir yanında olacak, baban da.', 'yuzles_bu_gece'],
      [N, 'Akşam babaannene her şeyi anlatacaksın. Ne yapacağına o karar verecek.', 'yuzles_babaanne'],
      [N, 'Nikâhtan sonraya kadar susacaksın. Turan Amca’nın o zamana kadar ne yapacağını bilmiyorsun.', 'yuzles_sonra'],
      [N, 'Yarın saat on birde nikâh var. Aynı saatte nöbetçi noterde bir masa seni bekliyor.', 'k8_rusvet_kabul'],
      [N, 'Telefonun titriyor. Efe yazmış: “Bu gece kına var. Babaannem seni bekliyor. Bir de babam geliyor galiba.”', 'g7_efe_aradi']],
      gelecek: 'Kına gecesinde köyün bütün kadınları türkü söylüyor, Hüsnü’nün avucuna kına yakılıyor ve kırk yıllık iki kardeş zeytinlikte karşı karşıya geliyor.' }
  }
};
