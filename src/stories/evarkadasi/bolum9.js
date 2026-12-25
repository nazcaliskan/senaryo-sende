import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 9: "Dolaptaki İmza"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Cuma ve cumartesi. Burak'ın bankasından online mülakat. Kozyatağı'nda hastanede Nevzat Bey (kızı Şule, yalnızca anlatıcı):
// vekâletname ve mavi tükenmezle notu "Bu vekâleti geri alıyorum." Leyla evde: salı sabahının saatleri, Kaan tanık olacak mı.
// Fincan'da Ege'nin ilk gerçek kalbi. Balkonda Umut ve duvarın kayıtları. Gece yarısı kapıda Tolga: bir teklif.
// Mekânlar: ev, hastane, kafe, apartman.
// Önceki bölümlerden okunanlar: k2_kayit_sakla / k2_kayit_sil, k3_kira_imza, k5_avukat_gizle, k5_nevzat_anlat, k6_kaan_inan /
//   k6_kaan_suphe, k6_anne_yalan, k8_tolga_kayit, k8_onluk_gercek, k1_ege_ortak.
// Büyük kararlar: k9_izmir_evet / k9_izmir_hayir (i0), k9_kaan_tanik / k9_kaan_disari (i2b), k9_teklif_ret / k9_teklif_kart /
//   k9_teklif_kayit (i5, süreli).
// Genişletme (2026-12; yalnızca bayrak, güven değişmez): i1s Şule'nin ricası (g9_sule_soz / g9_sule_masa -> i2) · i2h Melahat'in yarım
// helva tarifi (g9_helva_saniye / _nevzat / _uydur -> i2) · i2e Ece'nin iki kâğıdı (g9_ece_form / _pecete / _katla -> i6) · i3k Kaan'ın
// kahonu ve Saniye Teyze (g9_kahon_cati / _bitti / _dinle -> i4) · i0h hastane kapısında Tolga (g9_tolga_takip / g9_tolga_birak -> i1) ·
// i0b kuzen Burak yazıyor (g9_burak_sag / g9_burak_laf -> i0e) · i2f Cemal Abi'nin işveren yazısı (g9_cemal_yaz / g9_cemal_yok -> i6).
// Mini oyunlar: g9sira salı sabahının saatleri (sıra) · g9ara Ege'nin denemeleri (ara).

export const cast = {};

const G = 'bahce';

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Hülya Hanım geldi. Tolga merdivende ona bir kâğıt imzalatmaya çalıştı.'],
    ['Ece annesine gerçeği söyledi: tıp yok, fırın var.', 'k8_onluk_gercek'],
    ['Ece annesine bir gün daha önlüklü bir yalan oynadı. Elleri titredi.', 'k8_onluk_oyun'],
    ['Tolga’nın merdivendeki sözlerini kayda aldın.', 'k8_tolga_kayit'],
    ['Saniye Teyze defteri bütün apartmanın önünde okudu.', 'k8_tolga_yuzles'],
    ['Nevzat Bey Tolga’yla kavga edip hastaneye kaldırıldı. Arabuluculuğa dört gün var.']],
  gorevler: [
    { id: 'e9_dosya', ad: 'Masaya hazırlık', alt: 'Pazartesi arabuluculuk. Leyla’nın dosyasında ne varsa masada o olacak.',
      adimlar: [{ id: 'nevzat', ad: 'Nevzat Bey’i hastanede gör' }, { id: 'zaman', ad: 'Salı sabahının saatlerini diz' }, { id: 'kalp', ad: 'Ege’nin denemelerini bul' },
        { id: 'duvar', ad: 'Umut’un duvarını dinle' }], gerek: 3,
      odul: { guven: { nevzat: +1 }, not: 'Nevzat Bey sana daha çok güveniyor.' } }],
  nodes: {
    g9soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını yirmi geçiyor. Kapının zinciri takılı. Aralıktan bir el uzanıyor; elinde kırmızı ipli bir anahtar.'],
      [N, 'Anahtar anahtar deliğine girmiyor; zincir takılı olduğu için uğraşmıyor bile. Yalnızca gösteriyor.'],
      [N, 'Aralıktan nane sakızı kokusu ve bir ses geliyor: “Konuşalım. Beş dakika.”']],
      next: 'i0' },

    i0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 9 · Dolaptaki İmza', on: [], soru: 'Mülakata girecek misin?', lines: [
      [N, 'Cuma sabahı, saat sekiz. Bilgisayarında bir bağlantı açık: Burak’ın bankası, online mülakat, saat dokuz.'],
      [N, 'Annen sabah altıda mesaj atmış: “Bilet iptal ettim, mülakatı iptal etmedim. Dokuzda bağlan. Burak her şeyi ayarladı. Ben dua ediyorum.”'],
      [N, 'Altına bir satır daha eklemiş; “kuzen” yalanını unutmamış: “Bana yalan söylediğin bir evde neden kalıyorsun, bilmiyorum.”', 'k6_anne_yalan'],
      [N, 'Bir yanda banka maaşı, kirasız bir hayat ve mavi oda. Öbür yanda bir ihtarname, bir arabuluculuk ve kirası belli olmayan bir ev.'],
      [N, 'Ekranın köşesinde saat dokuza yaklaşıyor. Mutfaktan Kaan’ın çay demlediği sesi geliyor.']],
      ipucu: 'Bu mülakat bir kaçış kapısı. Girersen kapı açık kalır. Girmezsen bu evle bağın biraz daha sıkılaşır.',
      choices: [
        { t: 'Bağlan. Mülakata gir. Pazartesiye kadar cevap verirsin.', to: 'i0r', set: 'k9_izmir_evet',
          buyuk: 'İzmir’deki işin mülakatına girdin. Pazartesiye kadar cevap vereceksin.' },
        { t: 'Bağlantıyı kapat. Annene yaz: “Gelmiyorum anne. Burada kalıyorum.”', to: 'i0r', set: 'k9_izmir_hayir', guven: { ece: +1 },
          buyuk: 'İzmir’deki işi geri çevirdin. Bu evde kalıyorsun.' }] },

    i0r: { set: 'ev', mood: 'safak', on: ['kaan'], lines: [
      [N, 'Mülakat yirmi dakika sürüyor. Müdür Burak’ın annesini tanıyor, senin anneni tanıyor, seni de tanıdığını söylüyor. “Pazartesi akşamına kadar cevap bekliyoruz.”', 'k9_izmir_evet'],
      [N, 'Annenin cevabı bir dakikada geliyor: “Pazartesiye kadar düşün. Ben dua ediyorum.” Sonra bir kalp. Sonra bir vişne.', 'k9_izmir_evet'],
      [N, 'Annen uzun süre yazmıyor. Sonra tek bir mesaj: “Peki. Odan mavi kalacak. Ne zaman istersen.” Sonra bir sesli mesaj; dinlemeden ağladığını biliyorsun.', 'k9_izmir_hayir'],
      [N, 'Kaan iki bardak çay getiriyor. Kapının aralığından her şeyi duymuş.'],
      ['kaan', 'Gidiyor musun? Gitme demeyeceğim. Ben gittiğimde herkes bir şey dedi. Sen gidersen ben bir şey derim.', 'k9_izmir_evet'],
      ['kaan', 'Kalıyorsun. İyi. Ablama söylemeyeceğim, kendin söyle. Sevinecek ama sevindiğini göstermeyecek.', 'k9_izmir_hayir']],
      next: 'i0b' },

    // Ek sahne (gündelik): kuzen Burak yazıyor. Karşılığı i0e'nin başında.
    i0b: { set: 'ev', mood: 'safak', on: ['kaan'], soru: 'Burak’a ne yazacaksın?', lines: [
      [N, 'Telefonun titriyor. Kuzenin Burak, ilk kez kendisi yazıyor: “Kuzen, teyzem beni sabah yedide aradı. Müdür yardımcısıyım diye her şeyi ben ayarlıyormuşum.”'],
      [N, 'Bir mesaj daha: “Ayarlamadım. Sen ne istiyorsun, onu söyle. Teyzeme ben bir şey demem.”'],
      [N, 'Kaan omzunun üstünden ekrana bakıyor, sonra hiç bakmamış gibi çayını karıştırıyor.']],
      ipucu: 'Burak bu ailede baskının adı oldu. Ona ne yazdığın, annenle aranda bir kapı daha açar ya da kapatır.',
      choices: [
        { t: '“Sağ ol Burak. Ne istediğimi pazartesi söylerim.”', to: 'i0e', set: 'g9_burak_sag' },
        { t: '“Annemi sen mi gaza getiriyorsun, müdür bey?”', to: 'i0e', set: 'g9_burak_laf' }] },

    i0e: { set: 'ev', mood: 'safak', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Burak bir kalp atıyor, ardından bir mesaj: “Bayramda gel, sana kahve ısmarlayayım. Bankanınkini değil.”', 'g9_burak_sag'],
      [N, 'Burak gülen bir surat atıyor: “Ben gaza getirilen tarafım kuzen. Teyzem bana da her gün sen İstanbul’dasın diyor.”', 'g9_burak_laf'],
      [N, 'Dokuz buçukta anahtar iki kez dönüyor. Ece fırından geliyor, elinde iki sıcak poğaça. Kaan’ın yüzünden bir şey olduğunu anlıyor.'],
      ['ece', 'Ne oldu? Biri mi geldi? Tolga mı?'],
      ['ece', 'İzmir mi? Mülakat mı? Tamam. Anlarım. Burada her şey bu kadar karışıkken kim kalır ki.', 'k9_izmir_evet'],
      ['ece', 'Kaldın mı? Gerçekten mi? Bu evde mi? Biz... bu kadar şeyden sonra?', 'k9_izmir_hayir'],
      [N, 'Ece buzdolabındaki listeye bakıyor. Bir buçuk yıl önce yapıştırdığı kâğıdın köşeleri kıvrılmış.']],
      ipucu: 'Ece senin gidip gitmeyeceğini öğrendi. Ona ne söylediğin, pazartesi o masada ne kadar yanında duracağını gösterir.',
      choices: [
        { t: '“Pazartesiye kadar karar vermedim, Ece. Ama masada yanındayım. Bunu bil.”', to: 'i0h', set: 'ece_soz', guven: { ece: +1 } },
        { t: 'Poğaçanın birini ona uzat: “Pazar kahvaltısı ortak. Kural 5.”', to: 'i0h', set: 'ece_kahvalti', guven: { ece: +1 } }] },

    // Ek sahne (gizem): hastanenin kapısında Tolga. Karşılığı i1'de, Nevzat Bey'in odasında.
    i0h: { set: 'hastane', mood: G, on: ['tolga'], soru: 'Tolga’nın peşinden gidecek misin?', lines: [
      [N, 'Öğlen Kozyatağı. Hastanenin döner kapısından çıkarken biriyle omuz omuza geliyorsun. Nane sakızı.'],
      [N, 'Tolga. Koltuğunun altında bir dosya, yüzü kıpkırmızı. Seni görmüyor bile; telefonla konuşarak otoparka yürüyor.'],
      ['tolga', 'İmzalamadı. Kızı da oradaydı. Pazartesiye kadar hallederim dedim ya, hallederim.']],
      ipucu: 'Tolga az önce amcasının odasındaydı. Peşinden gidersen ne taşıdığını görürsün; gitmezsen Nevzat Bey’i bir dakika erken görürsün.',
      choices: [
        { t: 'Otoparka kadar peşinden yürü.', to: 'i0h_r', set: 'g9_tolga_takip' },
        { t: 'Bırak gitsin. Doğruca Nevzat Bey’in odasına çık.', to: 'i0h_r', set: 'g9_tolga_birak' }] },

    i0h_r: { set: 'hastane', mood: G, on: [], lines: [
      [N, 'Tolga siyah arabasının bagajını açıp dosyayı atıyor. Bagajda paketinden çıkmamış beyaz perdeler, bir tripod, üç tane yeni anahtarlık var. Bagaj kapanıyor, araba gidiyor.', 'g9_tolga_takip'],
      [N, 'Nevzat Bey’in odasına girdiğinde Şule pencerenin önünde, kollarını kavuşturmuş duruyor. “Bir dakika önce gelseydiniz Tolga’yı görürdünüz” diyor. “Kovdum.”', 'g9_tolga_birak']],
      next: 'i1' },

    i1: { set: 'hastane', mood: G, on: ['nevzat'], adim: 'e9_dosya.nevzat', lines: [
      [N, 'Nevzat Bey hastane yatağında oturuyor, burnunda oksijen. Yanında kızı Şule bir dosyayı dizinin üstünde tutuyor.'],
      ['nevzat', 'Geldin mi, Sardunya? Gel. Otur. Sardunyaları suladın mı? Akşamüstü?'],
      [N, 'Şule dosyayı uzatıyor. İçinde noter onaylı bir vekâletname var: Melahat Hanım’ın ölümünden üç ay sonra, “her türlü işlem için” Tolga’ya verilmiş.'],
      [N, 'Kâğıdın altına Nevzat Bey mavi tükenmezle, titrek harflerle yazmış: “Bu vekâleti geri alıyorum. Benim evim, benim kiracılarım. Noterde iptal ettireceğim.” Tarih dün.'],
      ['nevzat', 'Kiraların çoğunu ona veriyormuşum. “Vergi amca.” Vergi değilmiş. Borçları varmış. İnternette bir para, adını bilmiyorum.'],
      [N, 'Şule başını eğiyor. “Kripto” diyor alçak sesle. “Babamın emekli maaşını da almış iki kere. Ben bilmiyordum. Kozyatağı’nda aynı evde oturuyoruz, bilmiyordum.”'],
      ['nevzat', 'Kırmızı ipi sordum, sen söylemiştin. Bağırdı. Ben de bağırdım. Sonra kalbim.', 'k5_nevzat_anlat'],
      ['nevzat', 'İlanı gördüm, Tolga’ya sordum. Bağırdı. Ben de bağırdım. Sonra kalbim.', 'k5_nevzat_sakla']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Suladım. Akşamüstü.', y: 1, cevap: 'Aferin. Melahat gibi.' }, { t: 'Geçmiş olsun.', y: 0, cevap: 'Geçti. Geçecek.' }] }],
      next: 'i1b' },

    i1b: { set: 'hastane', mood: G, on: ['nevzat'], soru: 'Nevzat Bey pazartesi masada olacak mı?', lines: [
      [N, 'Şule sana bakıyor. “Doktor yatsın diyor” diyor. “Ama babam pazartesi gelmek istiyor. Tekerlekli sandalyeyle bile.”'],
      ['nevzat', 'Benim evim. Benim masam. Ben oturmazsam o oturur.']],
      ipucu: 'Nevzat Bey’i masaya getirmek güçlü ama riskli. Noteri hastaneye getirmek vekâleti bugün bitirir. Sağlığını önce koymak bir adamı korur.',
      choices: [
        { t: '“Noteri buraya getirelim. Vekâlet bugün bitsin. Siz dinlenin.”', to: 'i1s', set: 'noter_hastane', guven: { nevzat: +1 } },
        { t: '“Gelin. Ben sandalyenizi iterim.”', to: 'i1s', set: 'nevzat_gel', guven: { nevzat: +1 } },
        { t: '“Sağlığınız önce. Notunuzu biz götürürüz.”', to: 'i1s', set: 'saglik' }] },

    // Ek sahne (yan karakter): Şule asansörün önünde bir şey rica ediyor. Karşılığı i2'de.
    i1s: { set: 'hastane', mood: G, on: [], soru: 'Şule’ye ne diyeceksin?', lines: [
      [N, 'Şule seni asansöre kadar geçiriyor. Düğmeye basmadan duruyor.'],
      [N, '“Bir ricam var” diyor. “Tolga babamın emekli maaşını iki kere çekmiş. Bunu mahalle bilmesin. Saniye Hanım bilmesin. Babam utanır.”'],
      [N, '“Ama bunu masada söylerseniz Tolga’nın borcu da görünür” diye ekliyor. “Ben bilmiyorum. Siz bilirsiniz.” Asansör kapısı açılıp kapanıyor.']],
      ipucu: 'Şule babasını utançtan korumak istiyor. Ama masada her kâğıt bir ağırlık.',
      choices: [
        { t: '“Söz. Maaş bu dosyaya girmeyecek.”', to: 'i2h', set: 'g9_sule_soz' },
        { t: '“Masada söylenmesi lazım. Ama yalnızca masada.”', to: 'i2h', set: 'g9_sule_masa' }] },

    // Ek sahne (gündelik): Hülya Hanım Melahat'in helvasını yapmak istiyor; tarifin yarısı yok. Karşılığı i2'de.
    i2h: { set: 'ev', mood: G, on: ['hulya', 'ece'], soru: 'Tarifin eksik yarısını kime soracaksın?', lines: [
      [N, 'Eve döndüğünde mutfak tereyağı kokuyor. Hülya Hanım tezgâhta Melahat Hanım’ın Ev Defteri’ni açmış, sayfaları çeviriyor.'],
      ['hulya', 'Saniye Hanım “Melahat’in irmik helvası” dedi. Nevzat Bey’e götüreyim diye. Ama sayfa yırtılmış, yarısı yok.'],
      [N, 'Yırtık sayfada “bir su bardağı irmik, yarım paket tereyağı” yazıyor. Şeker yok, süt yok, gerisi yok.']],
      ipucu: 'Bir tarifin eksik yarısı genelde birinin hafızasında durur.',
      choices: [
        { t: '“Saniye Teyze’ye soralım. O bilir.”', to: 'i2', set: 'g9_helva_saniye' },
        { t: '“Nevzat Bey’i arayalım. Hastanede canı sıkılıyordur.”', to: 'i2', set: 'g9_helva_nevzat' },
        { t: '“Kendi tarifinizle yapın. Melahat Hanım da uydururmuş.”', to: 'i2', set: 'g9_helva_uydur' }] },

    i2: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Akşamüstü noter hastaneye geliyor. Vekâlet iptal ediliyor. Şule kâğıdın fotoğrafını sana yolluyor: “Bitti.”', 'noter_hastane'],
      [N, 'Nevzat Bey yatağında doğruluyor, eliyle sandalyeyi itme hareketi yapıyor. Şule gözlerini deviriyor ama gülüyor.', 'nevzat_gel'],
      [N, 'Nevzat Bey notunu sana veriyor. “Sen götür” diyor. “Benim elimden çıksın ama benim sesimle konuşsun.”', 'saglik'],
      [N, 'Şule’den bir mesaj daha: “Teşekkür ederim. Babamın maaşını kimse bilmesin.”', 'g9_sule_soz'],
      [N, 'Şule’den bir mesaj daha: “Haklısınız. Maaş dökümlerini ben getireceğim. Babam bilmesin, ben getireyim.”', 'g9_sule_masa'],
      [N, 'Saniye Teyze telefonda tarifi ezbere söylüyor: “Şekeri sonda, kaşık kaşık. Melahat hiç ölçmezdi.” Helva ilk seferde tutuyor.', 'g9_helva_saniye'],
      [N, 'Nevzat Bey telefonda bir an susuyor, sonra gülüyor: “Şekeri bilmem. Ama sonuna bir tutam tarçın atardı, bana söylemezdi.” Arkadan Şule’nin “Babam güldü” diye fısıldadığını duyuyorsun.', 'g9_helva_nevzat'],
      [N, 'Hülya Hanım şekeri gözüyle atıyor. Helva biraz fazla tatlı oluyor. Kaan üç tabak yiyor, kimse bir şey demiyor.', 'g9_helva_uydur'],
      [N, 'Akşam Leyla eve geliyor, kucağında turuncu kedi. Kedi içeri girer girmez Kaan’ın kucağına yerleşiyor.'],
      [N, 'Leyla Kaan’a, sonra sana bakıyor. “Misafir” diyor. “Bana bir misafir geldi gitti demiştiniz.” Kalemini masaya biraz sert koyuyor.', 'k5_avukat_gizle'],
      [N, 'Leyla, Tolga’nın bagajındaki üç yeni anahtarlığı duyunca kalemini bırakıyor. “Üç daire” diyor. “Bu adam pazartesiden sonrasını çoktan planlamış.”', 'g9_tolga_takip'],
      [N, 'Leyla, Şule’nin Tolga’yı odadan kovduğunu duyunca başını sallıyor. “İmza alamayan adam başka bir kapı çalar” diyor. “Kapınızı zincirleyin.”', 'g9_tolga_birak'],
      [N, 'Leyla salonun ortasına oturup dosyasını açıyor. “Pazartesi masada her şey sırayla olmalı” diyor. “Önce salı sabahı.”']],
      next: 'g9sira' },

    // Mini oyun (sıra): salı sabahının saatleri.
    g9sira: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      ['ece', 'Siz on birde çıktınız. Sen ve annen. Ben odamdaydım. Fırından dönmüştüm, uyuyordum.'],
      ['kaan', 'Ben vapurdaydım. Umut abiyle. Martı sayıyordum.'],
      ['hulya', 'Saniye Hanım’ın defteri de saat yazıyor. İki saat. Öğretmen gibi yazmış, tarihli.'],
      [N, 'Leyla kalemle masaya iki kez vuruyor. “Sırayla” diyor. “Önce kim çıktı, sonra defter ne dedi, fotoğraf ne zaman, akşam ne yok.”']],
      ipucu: 'Sen ve annen on birde çıktınız. Defterde iki saat var. Fotoğraf sizden sonra çekildi, defterin ikinci saatinden önce. Akşam en son.',
      oyun: { tur: 'sira', soru: 'Salı sabahının saatlerini Leyla’nın dosyasına diz.', hata: 2,
        kartlar: ['On bir: sen ve annen çıkarsınız, börek tezgâhta', 'On biri beş: Saniye Teyze’nin defterindeki ilk saat', 'İlan fotoğrafı: tezgâhta börek, köşede zarf', 'On biri otuz sekiz: defterdeki ikinci saat', 'Akşam: zarf yok'],
        sonucMetni: { dogru: 'Beş satır. Leyla sayfayı dosyanın en önüne koyuyor. “Bu bizim saatimiz” diyor.', yanlis: 'Fotoğraf sizden önceye düştü. Öyle olsa sen de fotoğrafta olurdun. Leyla kalemi geri alıyor.' } },
      choices: [
        { t: 'Saatler dosyada.', to: 'i2b', sonuc: 'dogru', set: 'g9_zaman_tam', adim: 'e9_dosya.zaman' },
        { t: 'Saatler karıştı.', to: 'i2b', set: 'g9_zaman_yok' }] },

    i2b: { set: 'ev', mood: G, on: ['kaan', 'hulya', 'ece'], soru: 'Kaan tanık olacak mı?', lines: [
      [N, 'Leyla sayfayı dosyanın en önüne koyuyor. “Bu bizim saatimiz” diyor.', 'g9_zaman_tam'],
      [N, 'Leyla karışan kartları kendisi düzeltiyor. “Pazartesi masada karıştırmayın” diyor.', 'g9_zaman_yok'],
      [N, 'Sonra Kaan’a dönüyor. “Bir tanık lazım” diyor. “Tolga’yı kırmızı ipli anahtarla, kapıda gören biri. Sen gördün.”'],
      ['kaan', 'Gördüm. Yazarım. Söylerim. Sen bana inandın, şimdi ben de söyleyeyim.', 'k6_kaan_inan'],
      ['kaan', 'Gördüm. Ama kim inanır bana? Sen bile inanmadın.', 'k6_kaan_suphe'],
      ['hulya', 'On yedi yaşında. Bir masada, bir adamın karşısında mı? Ben izin verirsem ben de yanında otururum.'],
      [N, 'Ece kardeşinin omzuna elini koyuyor. Kaan sana bakıyor. Son söz sende kalmış gibi.']],
      ipucu: 'Kaan’ın tanıklığı dosyanın en güçlü parçası olabilir. Ama onu o masaya oturtmak, on yedi yaşındaki bir çocuğu Tolga’nın karşısına koymak demek.',
      choices: [
        { t: '“Yazılı versin. Hülya Hanım imzalasın. Masada sadece kâğıdı okunsun.”', to: 'i2r', set: 'k9_kaan_tanik', delil: 'tanik', guven: { kaan: +1 },
          buyuk: 'Kaan’ın tanıklığı yazıya geçti. Annesinin imzasıyla dosyada.' },
        { t: '“Kaan bu işin dışında kalsın. Başka yoldan kanıtlarız.”', to: 'i2r', set: 'k9_kaan_disari', guven: { ece: +1 },
          buyuk: 'Kaan’ı tanıklıktan uzak tuttun. Masada onun adı geçmeyecek.' }] },

    i2r: { set: 'ev', mood: G, on: ['kaan', 'hulya'], lines: [
      [N, 'Kaan bir kâğıda yazıyor: kırmızı ipli anahtar, gümüş yüzük, kapıya tık, Ece’nin kapı kolu, “Kız uyuyor, hiçbir şey duymaz.”', 'k9_kaan_tanik'],
      [N, 'Hülya Hanım kâğıdı alıp kırmızı kalemle iki virgülü düzeltiyor. Sonra imzalıyor. Öğretmen olacaktı; imzası da öğretmen imzası.', 'k9_kaan_tanik'],
      [N, 'Kaan kâğıdı katlayıp cebine koyuyor, sonra çıkarıp Leyla’ya veriyor. Leyla “Teşekkür ederim” diyor ve kâğıdı dosyaya değil, kendi cebine koyuyor.', 'k9_kaan_disari'],
      [N, 'Leyla dosyayı kapatıp çantasına koyuyor. “Pazartesi siz konuşmayın” diyor. “Ben konuşurum. Siz yalnızca doğru anda doğru kâğıdı gösterin.”'],
      [N, 'Leyla gitmeden önce kapıda duruyor. “Bir şey daha” diyor. “Tolga son günlerde çok sakin. Sakin adamdan korkarım. Bir şey önerecek.”']],
      next: 'i2e' },

    // Ek sahne (karışıklık): Ece'nin önünde iki kâğıt, fakülte ve fırın. Karşılığı i6'da.
    i2e: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece bu gece hangisine baksın?', lines: [
      [N, 'Leyla gidince Ece masaya iki kâğıt bırakıyor, yan yana.'],
      [N, 'Biri dekanlığın kayıt yenileme formu; köşesine Selim’in yazısıyla “Son gün 15 Ocak” notu düşülmüş. Öbürü Cemal Abi’nin el yazısıyla bir peçete: “Sabah vardiyası şefi. Maaş iki katı. Gece yok.”'],
      ['ece', 'İkisi de pazartesiden sonra. Pazartesiden önce hiçbir şeye karar veremem. Ama bu gece birine bakarak çalışacağım. Hangisine?']],
      ipucu: 'Ece seçmeni istemiyor, yalnızca bir yön istiyor. Hangi kâğıdı öne ittiğin bir şey söyler.',
      choices: [
        { t: 'Formu öne it: “Buna bak.”', to: 'i2f', set: 'g9_ece_form' },
        { t: 'Peçeteyi öne it: “Buna bak.”', to: 'i2f', set: 'g9_ece_pecete' },
        { t: 'İkisini de katla: “Bu gece hiçbirine bakma.”', to: 'i2f', set: 'g9_ece_katla' }] },

    // Ek sahne (yan karakter): Cemal Abi'nin işveren yazısı. Karşılığı i6'da, Ece'nin elinde.
    i2f: { set: 'sokak', mood: 'safak', on: [], soru: 'Cemal Abi yazıya ne eklesin?', lines: [
      [N, 'Cumartesi sabahı yedi. Fincan’a giderken Gece Fırını’nın önünden geçiyorsun. Cemal Abi kepengi indiriyor.'],
      [N, 'Unlu bir kâğıdı sana uzatıyor. “İşveren yazısı” diyor. “Ece bir buçuk yıldır bende, sigortalı, gece vardiyası. Avukat hanım istemiş.”'],
      [N, '“Bir şey daha yazayım mı?” diyor. “Kiranın her ay bu fırından ödendiğini. Kızın kendi alın teriyle. Belki işe yarar. Belki Ece kızar.”']],
      ipucu: 'Bir işverenin bir cümlesi, masada bir kızın bir buçuk yılını anlatabilir. Ya da onun yerine konuşmuş olur.',
      choices: [
        { t: '“Yazın. Masada herkes bilsin.”', to: 'g9ara', set: 'g9_cemal_yaz' },
        { t: '“Yazmayın. Onu Ece kendisi söylesin.”', to: 'g9ara', set: 'g9_cemal_yok' }] },

    // Mini oyun (ara): Fincan'da Ege'nin denemeleri.
    g9ara: { set: 'kafe', lines: [
      [N, 'Cumartesi sabahı Fincan. Ege arka odada, telefonda jüriyle konuşuyor. Kafe boş. Dede makinesi buhar üflüyor.'],
      [N, 'Ortalıkta yarım kalmış bir uğraşın izleri var. Ege bütün sabah bir şey denemiş, belli.']],
      ipucu: 'Ege başarısız denemelerini atamaz, bir kenara dizer. Aklına geleni de defterine yazar.',
      oyun: { tur: 'ara', soru: 'Ege’nin bütün sabah ne denediğini bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Gri sandalyenin üstüne on iki kâğıt bardak dizilmiş. Her birinde süt köpüğünden bir şekil. Biri bulut, biri armut, biri neredeyse kalp.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada Ege’nin defteri açık: “Süt altmış beş derece. Bilek. Cesaret.” Cesaretin altı iki kez çizili.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıkta Ege’nin yedek önlüğü asılı; bunun da kuşağı ters düğümlenmiş.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepede Sevim Abla’nın gözlüğü. Sevim Abla mutfakta, çok yavaş bulaşık yıkıyor.' },
          { yer: 'tabela', ad: 'Asma kat korkuluğu', bos: true, t: 'Korkuluğa yıkanmış bir süt sürahisi asılmış, kurusun diye. O kadar.' }],
        sonucMetni: { tamam: 'On iki bardak, bir not. Ege bütün gün bir kalp için uğraşmış.', eksik: 'Ege arka odadan çıkıyor. Bir şey bulamadın.' } },
      choices: [
        { t: 'Ege’nin denemelerini buldun.', to: 'i3', sonuc: 'tamam', set: 'g9_kalp_gordu', adim: 'e9_dosya.kalp' },
        { t: 'Bir şey bulamadın.', to: 'i3', set: 'g9_kalp_yok' }] },

    i3: { set: 'kafe', on: ['ege'], soru: 'Ege sana bir fincan uzatıyor. Ne diyeceksin?', lines: [
      [N, 'Sandalyedeki on iki deneme aklında. On üçüncüsünün az sonra senin önüne geleceğini biliyorsun.', 'g9_kalp_gordu'],
      [N, 'Ege arka odadan çıkıyor, elleri sütlü. Neden sütlü olduğunu sormuyorsun.', 'g9_kalp_yok'],
      [N, 'Fincanda bir kalp var. Gerçekten. Patates değil.'],
      ['ege', 'İlk kalbim. Dört yıl sürdü. Sana yapmak istedim. Yani... sana yapmak için dört yıl bekledim değil. Ama sana yaptım.'],
      ['ege', 'Jüri pazartesi, arabuluculuktan dört saat sonra. Projemiz senin apartmanın. Kırk iki basamak. Sen olmasan bu bina hiç konuşmazdı.', 'k1_ege_ortak'],
      ['ege', 'Jüri pazartesi. Ben tek başıma giriyorum, sen de tek başına. Ama paftamın son sayfası senin apartmanın. Kusura bakma, izin almadım.', 'k1_ege_ret'],
      [N, 'Ege’nin elleri tezgâhta, bir parmak ötede. Kahve ve kurşun kalem kokuyor. Köpükteki kalp yavaşça dağılıyor.']],
      ipucu: 'Ege sana dört yılın kalbini yaptı. Ne dediğin, pazartesiden sonra hangi kapının açık kalacağını da belirler.',
      choices: [
        { t: 'Elini onun elinin üstüne koy: “Ben de bekliyordum.”', to: 'i4_r', set: 'ege_ask', guven: { ege: +2 } },
        { t: '“Pazartesiden sonra konuşalım. Söz.”', to: 'i4_r', set: 'ege_bekle', guven: { ege: +1 } },
        { t: '“Sen benim en iyi arkadaşımsın, Ege.”', to: 'i4_r', set: 'ege_dost' }] },

    i4_r: { set: 'ev', mood: 'gece', on: ['umut'], lines: [
      [N, 'Ege kızarıyor, sonra gülüyor. Önlüğünü ilk kez doğru bağlıyor. “Bunu yazmam lazım” diyor. “Peçeteye değil.”', 'ege_ask'],
      [N, 'Ege başını sallıyor. “Pazartesi” diyor. “Dört saat sonra.” Fincanı yıkarken ıslık çalıyor.', 'ege_bekle'],
      [N, 'Ege bir an duruyor. Sonra gülümsüyor; biraz geç ama gerçek. “En iyi arkadaş” diyor. “Bu da bir kalp. Başka türlü.”', 'ege_dost']],
      next: 'i3k' },

    // Ek sahne (yan karakter): Kaan'ın kahonu bütün binayı sallıyor; Saniye Teyze kapıda. Karşılığı i4'te, balkonda.
    i3k: { set: 'ev', mood: 'gece', on: ['kaan', 'saniye'], soru: 'Kahon ne olacak?', lines: [
      [N, 'Akşam yedi. Arka Oda’nın gitaristi bir kahon bırakmış. Kaan salonun ortasında kutunun üstüne oturmuş, avuçlarıyla vuruyor.'],
      [N, 'Ritim duvarlardan, borulardan, kırk iki basamaktan aşağı iniyor. Kapı çalıyor. Saniye Teyze, kucağında Paşa.'],
      ['saniye', 'Paşa masanın altına girdi, çıkmıyor. Ben de girecektim, dizlerim tutmadı. Bu çocuk ne zamana kadar çalacak?'],
      [N, 'Kaan ellerini kutunun üstünde durduruyor ve sana bakıyor.']],
      ipucu: 'Kaan’ın sesi bu binaya yeni geldi. Ona nerede yer açtığın, bu gece bütün binayı değiştirir.',
      choices: [
        { t: '“Saat ona kadar. Ama çatıda, kapıyı kapatarak.”', to: 'i4', set: 'g9_kahon_cati' },
        { t: '“Bu akşamlık bitti Kaan. Saniye Teyze’nin hatırına.”', to: 'i4', set: 'g9_kahon_bitti' },
        { t: '“Saniye Teyze, bir şarkı dinleyin. Sonra siz karar verin.”', to: 'i4', set: 'g9_kahon_dinle' }] },

    i4: { set: 'ev', mood: 'gece', on: ['umut'], adim: 'e9_dosya.duvar', lines: [
      [N, 'Gece. Balkondasın. Bir karış ötede Umut, elinde dizüstüyle. Ekranda yedi dosya: Duvar_1’den Duvar_7’ye.', 'k2_kayit_sakla'],
      ['umut', 'Duvar_5. Salı, on biri yirmi. Dinle. Bir zarfın yırtılma sesi. Sonra ıslık. Sonra kapı.', 'k2_kayit_sakla'],
      [N, 'Gece. Balkondasın. Bir karış ötede Umut, elinde boş bir kupa. Dizüstü kapalı.', 'k2_kayit_sil'],
      ['umut', 'Kaydetmedim. Sen istemedin. Ama salı sabahı duydum. Bir zarfın yırtılması, ıslık, kapı. Masada bunu kendi ağzımla söylerim.', 'k2_kayit_sil'],
      ['umut', 'Babam radyoda ses teknisyeniydi. Derdi ki insan en çok kaydetmediği sesleri hatırlar. Haklıymış.'],
      [N, 'Çatıdan, kapalı bir kapının arkasından boğuk bir ritim geliyor. Umut ayağıyla balkonun demirine vurarak eşlik ediyor.', 'g9_kahon_cati'],
      [N, 'Bina sessiz. Kaan kahonu kanepenin yanına koymuş, üstüne battaniyesini örtmüş. Umut “Bu sessizliğin bile ritmi var” diyor.', 'g9_kahon_bitti'],
      [N, 'Aşağıdan, Saniye Teyze’nin açık kapısından kahon sesi geliyor. Kaan onun salonunda çalıyor; Paşa masanın altından çıkmış, kutunun yanına yatmış.', 'g9_kahon_dinle']],
      next: 'i4b' },

    i4b: { set: 'ev', mood: 'gece', on: ['umut'], soru: 'Umut’a ne diyeceksin?', lines: [
      ['umut', 'Bir şey daha. Altı numaraya taşındığın gün kavanozu tuttum ya. Bırakmadım hani. Bırakmak istemedim.'],
      ['umut', 'O günden beri duvardan senin sesini duyuyorum. Kahkahanı, telefonda annene söylediğin yalanları, gece üçte dolaba gidişini. Kaydetmeden.'],
      [N, 'Kulaklığını çıkarıp balkonun demirine asıyor. İki balkon arasında bir karışlık boşluk var.']],
      ipucu: 'Umut duvarın öbür yanında haftalardır senin sesini dinliyor. Cevabın o duvarı ya inceltir ya kalınlaştırır.',
      choices: [
        { t: 'Elini bir karışın üstünden uzat.', to: 'i5', set: 'umut_ask', guven: { umut: +2 } },
        { t: '“Pazartesiden sonra. Her şey bitince.”', to: 'i5', set: 'umut_bekle', guven: { umut: +1 } },
        { t: '“Sen benim en iyi komşumsun, Umut.”', to: 'i5', set: 'umut_dost' }] },

    i5: { set: 'apartman', mood: 'gece', on: ['tolga'], soru: 'Tolga bir teklif yapıyor. Ne yapacaksın?', lines: [
      [N, 'Umut elini tutuyor. Bir karışın üstünden. Kimse bir şey söylemiyor; söyleyecek bir şey kalmıyor.', 'umut_ask'],
      [N, 'Umut başını sallıyor. “Pazartesi” diyor. Kulaklığını yeniden takıyor ama müzik açmıyor.', 'umut_bekle'],
      [N, 'Umut gülümsüyor. “En iyi komşu” diyor. “Duvar buna seviniyor.” Ama içeri girerken kapıyı biraz yavaş kapatıyor.', 'umut_dost'],
      [N, 'Gece yarısını yirmi geçe kapı çalıyor. Zinciri takıp aralıyorsun. Tolga. Kot, mont, makosen. Elinde kırmızı ipli anahtar.'],
      ['tolga', 'Konuşalım. Beş dakika. Bak, kimseyi çıkarmak istemiyorum. Bir teklifim var. Yalnızca sana.'],
      ['tolga', 'Ocak, şubat, mart bedava. Sonra yirmi iki bin. Ben aynı binada iki daire daha alıyorum. Sen yönet. Anahtar teslimi, misafir, temizlik. Gelirin yüzde on beşi senin.'],
      [N, 'Tolga’nın sesi yumuşak; bir müşteriye ev gösterir gibi konuşuyor. Aralıktan nane sakızı kokusu geliyor.'],
      ['tolga', 'Bir şartım var. Ece ve kardeşi gider. Pazartesi masada sen “anlaştık” dersin, o kadar.'],
      ['tolga', 'Bir kere imzaladın zaten. Ek protokolü. Bir daha imzalamak zor değil.', 'k3_kira_imza'],
      [N, 'Anahtarı ve altın kabartmalı bir kartviziti zincirin aralığından uzatıyor. “Anahtar senin olsun” diyor. “İyi niyetimin göstergesi.”']],
      sure: 15,
      ipucu: 'Bu teklif sana bir ev, bir iş ve para veriyor. Karşılığında Ece’yi ve Kaan’ı istiyor. Kartı alırsan bir kapı açık kalır.',
      choices: [
        { t: 'Kapıyı kapat: “Hayır.”', to: 'i6', set: 'k9_teklif_ret', guven: { ece: +1 }, varsayilan: true,
          buyuk: 'Tolga’nın teklifini kapının önünde reddettin.' },
        { t: 'Kartvizitini al: “Düşüneceğim.”', to: 'i6', set: 'k9_teklif_kart',
          buyuk: 'Tolga’nın kartvizitini aldın. “Düşüneceğim” dedin.' },
        { t: 'Cebinde telefonun kaydı açık: “Bir daha söyler misiniz? Ece ve kardeşi gidecek mi?”', to: 'i6', set: 'k9_teklif_kayit', guven: { umut: +1 },
          buyuk: 'Tolga’nın gece yarısı teklifini kayda aldın.' }] },

    i6: { set: 'ev', mood: 'gece', son: true, on: [], lines: [
      [N, 'Kapıyı kapatıyorsun. Zincir sallanıyor. Dışarıda Tolga bir süre duruyor, sonra makosenleri tık tık aşağı iniyor.', 'k9_teklif_ret'],
      [N, 'Kartviziti alıyorsun. Tolga gülümsüyor: “Pazartesi sabah dokuza kadar. Benim numaram.” Kartvizit cebinde ağırlaşıyor.', 'k9_teklif_kart'],
      [N, 'Tolga her şeyi bir daha söylüyor, daha yavaş, daha açık. “Ece ve kardeşi gider. Yüzde on beş senin.” Telefonunun ekranında kırmızı bir nokta yanıyor.', 'k9_teklif_kayit'],
      [N, 'Ece fırından dönüyor. Kapının önünde Tolga’nın kokusunu alıyor. Sana bakıyor. “Ne istedi?” diyor.'],
      [N, 'Ece’nin çantasının cebinden dekanlığın formu görünüyor. Fırına da götürmüş.', 'g9_ece_form'],
      [N, 'Ece’nin önlüğünün cebinden Cemal Abi’nin peçetesi görünüyor; un içinde, katlanmış.', 'g9_ece_pecete'],
      [N, 'Ece’nin çantasında iki kâğıt da katlı duruyor, ikisi de açılmamış.', 'g9_ece_katla'],
      [N, 'Ece’nin elinde Cemal Abi’nin yazısının fotokopisi var. “Kiramı da yazmış” diyor. “Bir buçuk yılın kirasını.” Kâğıdı katlayıp göğüs cebine koyuyor.', 'g9_cemal_yaz'],
      [N, '“Cemal Abi bir yazı vermiş, kısacık” diyor Ece. “İyi ki uzun yazmamış. Gerisini ben söylerim.”', 'g9_cemal_yok'],
      [N, 'Elindeki ekmek torbası hâlâ sıcak. Bir buçuk yıldır her gece bu saatte bu kapıdan giriyor; bu gece kapının önünde duruyor.'],
      [N, 'Ona her şeyi anlatıyorsun. Ece bir süre susuyor. Sonra “Peki sen ne dedin?” diyor.', '!k9_teklif_kart'],
      [N, 'Cevabını dinleyince ekmek torbasını tezgâha bırakıyor. “Pazartesi” diyor yalnızca. “Pazartesi yanımda otur.”', '!k9_teklif_kart'],
      [N, 'Ona anlatmıyorsun. “Bir şey yok” diyorsun. Ece kapısını iki kez kilitliyor. Bir haftadır ilk kez.', 'k9_teklif_kart'],
      [N, 'Pazartesi sabahı, saat onda. Arabuluculuk Bürosu, dördüncü oda. İki gün var.']],
      gelecek: 'Pazartesi saat on. Bir masa, iki uç. Tolga bir ucunda. Sen öbüründe, elinde bir dosya, cebinde belki bir kartvizit.' }
  }
};
