import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// İK Seni Çağırıyor · Bölüm 10: "Arabulucu Masası" (2026-12 yeniden yazım, final). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: ev, sokak (metrobüs), resmi_daire (Çağlayan, oda dört). Sonlar: sonlar.js (s_* sonsöz düğümleri burada, e_* sonlar orada).
// Büyük kararlar: k10_eda_cagir / k10_eda_disarda · k10_cay_ismarla / k10_cay_yok · son seçim (yalnızca açılmış sonlar).
// Masanın gücü: iptal, prim, kayit, liste, kasim, bordro delillerinden en az ikisi varsa güçlü masa (j5g), yoksa zayıf masa (j5z).
// Sonların koşulları (10 bölümün kararları ve ölçerler):
//   e_hak    güçlü masa + kabul, deniz>=2, Eda masada değil        e_eda    güçlü masa + kabul, deniz>=2, Eda tanık (k10_eda_cagir)
//   e_dugun  güçlü masa + deniz>=4                                  e_makro  güçlü masa + Hakan’a çay (k10_cay_ismarla) + makro_sifre (1. bölüm)
//   e_kafe   yusuf>=4 (ortaklık, kapora, kafeyi seçmek)             e_icra   acik_savas (3. bölümde ilanı paylaşmak ya da 9. bölümde ifşa)
//   e_imza   imza, deniz>=2                                         e_yalniz kabul ya da imza, deniz<=1
// Mini oyunlar: g10sohbet (sohbet), g10sira (sıra). Görev m10_masa.

export const cast = {};

const sonSecim = (ek = []) => [
  { t: '“Kabul. Sekiz maaş, kod dört, ihtar geri. Bir de tutanağa: yeniden yapılanma değildi.”', to: 'j7', set: 'son_kabul', buyuk: 'Hakkın olanı aldın.' },
  { t: '“Kabul.” Sonra telefonu çıkar ve Deniz’i ara.', to: 's_dugun', set: 'son_dugun', if: 'deniz>=4', buyuk: 'Masadan kalkmadan Deniz’i aradın.' },
  ...ek,
  { t: 'Ayağa kalk. “Benim bir kafem var. Gerisini Nermin Hanım konuşur.”', to: 's_kafe', set: 'son_kafe', if: 'yusuf>=4', buyuk: 'Masayı bırakıp kafene gittin.' },
  { t: '“Gizlilik maddesi kalsın. İmzalayalım, bitsin.”', to: 'j8', set: 'son_imza', buyuk: 'Susmayı seçtin.' },
  { t: '“Bu masada olmasa da herkes duyacak Kerem Bey.”', to: 's_icra', set: 'son_icra', if: 'acik_savas', buyuk: 'Masadan kalkıp her şeyi herkese anlatmayı seçtin.' }];

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Kapanış gecesi tepsiyi yirmi üçüncü kata kendin çıkardın.', 'k9_gece_gir'],
    ['Sarp, Hakan Bey’in önünde “Kendi adımla yalan yazmam” dedi.', 'sarp_red'],
    ['Gece her şeyi LinkedIn’de yayınladın. Ekran görüntüleri kaldı.', 'k9_ifsa_yayinla'],
    ['Gece Netra’nın Hollanda’daki etik hattına kendi adınla yazdın.', 'k9_etik_bildir'],
    ['Gece taslağı sildin ve uyudun.', 'k9_ifsa_sil'],
    ['Bugün Hakan Bey arabulucu masasına bizzat gelecek.']],
  gorevler: [
    { id: 'm10_masa', ad: 'Masaya kendin otur', alt: 'Son toplantı. Kimin yanında oturacağını, ne söyleyeceğini ve hangi kapıdan çıkacağını sen seçiyorsun.',
      adimlar: [{ id: 'eda', ad: 'Eda’yla haberleş' }, { id: 'sira', ad: 'Nermin Hanım’ın kurallarını hatırla' }, { id: 'cay', ad: 'Hakan Bey’le karşılaş' }], gerek: 2,
      odul: { not: 'Masaya hazır oturdun.' } }],
  nodes: {
    g10soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Masanın ortasında Netra logolu mavi bir kalem duruyor. Bir aydır aynı kalem.'],
      [N, 'Bu sabah o kalemi kimin eline alacağı belli olacak.']],
      next: 'j0' },

    j0: { set: 'ev', bolum: 'Bölüm 10 · Arabulucu Masası', mood: 'safak', soru: 'Sabahı kiminle paylaşıyorsun?', lines: [
      [N, 'İki Aralık, çarşamba, sabah altı buçuk. Pencerenin önünde Bütçe çiçek açmış. Altı yılda bir kez bile açmamıştı; tepesinde pembe, küçük bir çiçek.'],
      [N, 'Deniz yatak odasında uyuyor. Bodrum’a gitmesine bir ay var.', 'deniz_bodrum_git'],
      [N, 'Yusuf kafeyi yedi buçukta açacak. Bugün ilk kez kafeye uğramayacaksın.'],
      [N, 'Annenin bıraktığı tarhananın son kaşığı tencerenin dibinde duruyor.'],
      [N, 'Nevzat Bey’in lacivert kravatını çekmeceden çıkarıyorsun. Düğüm bu sefer ilk denemede oluyor.', 'nevzat_kravat']],
      ipucu: 'Bu sabah kimi uyandırdığın, akşam kimin yanında olacağını değiştirir.',
      choices: [
        { t: 'Deniz’i uyandır, çiçeği göster.', to: 'g10sohbet', set: 'son_cicek', guven: { deniz: +1 } },
        { t: 'Çiçeğin fotoğrafını Yusuf’a at: “Bütçe açtı.”', to: 'g10sohbet', set: 'son_yusuf', guven: { yusuf: +1 } },
        { t: 'Kimseyi uyandırma. Tarhanayı iç ve sessizce çık.', to: 'g10sohbet', set: 'son_tarhana', guven: { deniz: -1, anne: +1 } }] },

    g10sohbet: { set: 'sokak', lines: [
      [N, 'Deniz çiçeğe bakıp gülüyor. “Bugün senin günün,” diyor, uykulu sesiyle.', 'son_cicek'],
      [N, 'Yusuf hemen cevap yazıyor: üç ünlem ve bir kaktüs.', 'son_yusuf'],
      [N, 'Metrobüste Eda’dan mesaj geliyor.']],
      ipucu: 'Eda bugün izin almış. Ama dişçiye gitmiyor.',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda metrobüsten yazıyor.', akis: [
        ['eda', 'izin aldım. diş hekimi dedim'],
        ['eda', 'çağlayanda bir diş hekimi var biliyor musun. oda dört'],
        { secenek: [
          { t: 'Gelme Eda. Başın yanar.', y: 0, cevap: [['eda', 'çok geç. metrobüsteyim']] },
          { t: 'Sen bir tanesin.', y: 1, cevap: [['eda', 'biliyorum']] }] },
        ['eda', 'sarp da geliyor. hasta dedi', 'sarp_red']] },
      choices: [
        { t: 'Eda yolda.', to: 'j1', sonuc: 'iyi', set: 'g10_eda_iyi', adim: 'm10_masa.eda' },
        { t: 'Eda yine de geliyor.', to: 'j1', set: 'g10_eda_orta' }] },

    j1: { set: 'resmi_daire', on: ['eda', 'nermin', 'sarp?sarp_gelsin'], soru: 'Eda’yı masaya çağırıyor musun?', lines: [
      [N, 'Çağlayan Adliyesi’nin koridorları elinde dosyayla dolaşan insanlarla dolu. Dört numaralı odanın önünde Eda bekliyor; köşede bir simitçi sesini çıkarmadan duruyor.'],
      [N, 'Hasan Bey seni tanıyor ve tepsisinden bir simit uzatıyor. “Ne istediğini biliyor musun bu sefer?” diye soruyor.', 'simit_hasan'],
      [N, 'Sarp da koridorda, duvara yaslanmış. Gece söz vermişti; gelmiş.', 'sarp_gelsin'],
      [N, 'Sarp’ın elinde folyoya sarılı bir paket var. “Annem gönderdi,” diyor. “Börek. Masada aç kalmasın diye.”', 'hulya_iyi'],
      [N, 'Kapının yanında Gül Hanım oturuyor, kucağında bir file mandalina. Nermin Hanım onu da çağırmış.', 'gul_numara'],
      [N, 'Sarp’ın boynunda kravat yok; gözlerinden bütün gece uyumadığı belli.', 'sarp_red'],
      ['eda', 'Bak, düşündüm. Ben içeri girip konuşurum. Listenin üç hafta önce hazır olduğunu, adının sonradan eklendiğini söylerim. Bordroda tarihi var.'],
      ['eda', 'Hakan zaten biliyor senin yanında olduğumu. Kaybedecek bir şeyim kalmadı.', 'k5_ref_eda'],
      ['eda', 'Fotoğraflar da bende. Hepsini masaya koyarım.', 'eda_kasim'],
      ['nermin', 'Tanık güçlüdür. Ama Eda Hanım’ın adı tutanağa girer. Netra bunu okur.'],
      [N, 'Eda’nın elleri ceplerinde. Ne diyeceğini bekliyor.']],
      ipucu: 'Eda’nın tanıklığı masayı güçlendirir. Ama Eda’nın adı da o masada kalır.',
      choices: [
        { t: '“Gir Eda. Benimle otur.”', to: 'j2', set: 'k10_eda_cagir', delil: 'bordro',
          buyuk: 'Eda’yı masaya çağırdın. Adı tutanakta.' },
        { t: '“Kapıda bekle. Seni bu işe katmayacağım.”', to: 'j2', set: 'k10_eda_disarda', guven: { eda: +1 },
          buyuk: 'Eda’yı kapıda bıraktın. Onu korudun.' }] },

    j2: { set: 'resmi_daire', on: ['hakan'], soru: 'Hakan Bey’e ne yapıyorsun?', lines: [
      [N, 'Koridorun sonunda para yiyen çay makinesinin önünde Hakan Bey duruyor. İki lira atmış, makine yutmuş. Bir daha atıyor.'],
      [N, 'Seni görünce elini cebinden çıkarmıyor. “Bu makine hiç çalışmıyor mu?” diyor.'],
      ['hakan', 'Kızım kabul aldı. Amsterdam. Dün gece haber geldi.'],
      [N, 'Vapurda kızından bahsederken sesi aynı şekilde incelmişti.', 'hakan_kiz_iyi'],
      [N, 'Hakan Bey sana bakmadan ekliyor: “Ocakta ben de yeni bir yere geçiyorum. Duymuşsundur.” Duydun; Orhan Bey’in masasında okudun.', 'hakan_firat_vur'],
      [N, 'Makinenin tam nereye vurulursa çay verdiğini iki haftadır biliyorsun. Levent Bey göstermişti.']],
      ipucu: 'Bir bardak çay kimseyi affettirmez. Ama masanın havasını değiştirir.',
      choices: [
        { t: 'Makinenin yanına vur, bir çay çıkar ve Hakan Bey’e uzat. “Tebrikler.”', to: 'g10sira', set: 'k10_cay_ismarla', adim: 'm10_masa.cay',
          buyuk: 'Hakan Bey’e bir çay ısmarladın.' },
        { t: '“Tebrikler.” Yürü, arkana bakma.', to: 'g10sira', set: 'k10_cay_yok', adim: 'm10_masa.cay',
          buyuk: 'Hakan Bey’i makinenin önünde bıraktın.' }] },

    g10sira: { set: 'resmi_daire', on: ['nermin'], lines: [
      [N, 'Hakan Bey bardağı alıyor. Bir an ne diyeceğini bilemiyor. “Sağ ol,” diyor; bir aydır ilk kez kısa konuşuyor.', 'k10_cay_ismarla'],
      [N, 'Odaya girmeden Nermin Hanım seni kenara çekiyor. Bir nane şekeri uzatıyor.'],
      ['nermin', 'Kuralları hatırlıyor musunuz? Sırayla. Önce hangisi?']],
      ipucu: 'Rakam en son konuşulur.',
      oyun: { tur: 'sira', soru: 'Nermin Hanım’ın masadaki kurallarını sırala.', hata: 3, kartlar: [
        'Önce onların cümlesi: “Yeniden yapılanma”',
        'Sonra o cümleyi yıkan kâğıt: ilan',
        'Sonra neden: iptaller',
        'Sonra kim: Hakan Bey',
        'Rakam en son'] },
      choices: [
        { t: 'Kuralları biliyorsun.', to: 'j3', sonuc: 'dogru', set: 'g10_sira_tam', adim: 'm10_masa.sira' },
        { t: 'Biraz karıştı.', to: 'j3', set: 'g10_sira_yok' }] },

    j3: { route: [['k7_burcu_birak', 'j3b'], ['', 'j4']] },

    j3b: { set: 'resmi_daire', on: ['burcu'], delil: 'liste', lines: [
      [N, 'Burcu Hanım koridordan geçerken yanında bir an duruyor. Elindeki dosyanın arasından bir zarf çıkarıp eline bırakıyor.'],
      [N, 'Zarfın içinde bir fotoğraf var: ekimdeki liste. Üç isim, birinin üstü çizili, altına Hakan Bey’in el yazısıyla senin adın. Kenarda iki kelime: “Bu daha uygun.”'],
      [N, '“Ben size bunu vermedim,” diyor Burcu Hanım. Odaya senden önce giriyor.']],
      next: 'j4' },

    j4: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin', 'eda?k10_eda_cagir'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Dört numaralı oda. Levent Bey herkese Rize çayı koyuyor. Hakan Bey bu kez elini tek elle sıkıyor.'],
      ['kerem', 'Müvekkilimizin nihai teklifi: dört brüt maaş, olumlu referans mektubu, karşılıklı ibra ve gizlilik.'],
      [N, 'Levent Bey bir kâğıdı okuyor: Kerem Sayın’ın kafede, avukatsız yaptığı görüşmenin tutanağı. Kerem Sayın’ın kulakları kızarıyor.', 'kerem_nermin'],
      ['kerem', 'Ayrıca LinkedIn paylaşımınızın ekran görüntüleri elimizde. İmza olmazsa hakaret davası açacağız.', 'k9_ifsa_yayinla'],
      [N, 'Kerem Sayın sayfayı çeviriyor. Hakan Bey pencereden dışarı bakıyor.'],
      ['kerem', 'İhtarnamedeki belgeleri sildiğinizi de biliyoruz. Bu, delil karartmadır.', 'k7_mail_sil'],
      ['kerem', 'Bir de hukuka aykırı bir ses kaydından haberdarız. Onu masaya koyamazsınız.', 'k4_kayit_ac'],
      ['levent', 'Sizi dinliyorum. Acelemiz yok.'],
      [N, 'Levent Bey sana bakıp hafifçe başını sallıyor. Kâğıtla geleceğini söylemiştin.', 'levent_soz'],
      [N, 'Nermin Hanım masaya bir ekran görüntüsü bırakıyor: “Dördü için ne yapman gerektiğini biliyorsun. H.” Hakan Bey’in yüzü bir an kayıyor.', 'h_nermin'],
      [N, 'Mavi kalem masanın ortasında. Nermin Hanım dizine hafifçe vuruyor: sen konuş.']],
      ipucu: 'Kâğıtlarını masaya koyabilirsin. Ya da kalemi alıp bitirebilirsin.',
      choices: [
        { t: 'Kâğıtlarını tek tek masaya koy.', to: 'jg0', set: 'masa_delil' },
        { t: 'Kalemi al. Dört maaş. İmzala ve bitir.', to: 'j8', set: 'son_imza', buyuk: 'Dört maaşa susmayı seçtin.' },
        { t: '“Kerem Bey, bu masada olmasa da herkes duyacak.”', to: 's_icra', set: 'son_icra', if: 'acik_savas', buyuk: 'Masadan kalkıp her şeyi herkese anlatmayı seçtin.' },
        { t: 'Ayağa kalk. “Benim bir kafem var. Gerisini Nermin Hanım konuşur.”', to: 's_kafe', set: 'son_kafe', if: 'yusuf>=4', buyuk: 'Masayı bırakıp kafene gittin.' }] },

    // Masanın gücü: iptal, prim, kayit, liste, kasim, bordro delillerinden en az ikisi
    jg0: { route: [['delil_iptal', 'jh1'], ['', 'jg1']] },
    jg1: { route: [['delil_prim', 'jh2'], ['', 'jg2']] },
    jg2: { route: [['delil_kayit', 'jh3'], ['', 'jg3']] },
    jg3: { route: [['delil_liste', 'jh4'], ['', 'jg4']] },
    jg4: { route: [['delil_kasim', 'jh5'], ['', 'j5z']] },
    jh1: { route: [['delil_prim', 'j5g'], ['delil_kayit', 'j5g'], ['delil_liste', 'j5g'], ['delil_kasim', 'j5g'], ['delil_bordro', 'j5g'], ['', 'j5z']] },
    jh2: { route: [['delil_kayit', 'j5g'], ['delil_liste', 'j5g'], ['delil_kasim', 'j5g'], ['delil_bordro', 'j5g'], ['', 'j5z']] },
    jh3: { route: [['delil_liste', 'j5g'], ['delil_kasim', 'j5g'], ['delil_bordro', 'j5g'], ['', 'j5z']] },
    jh4: { route: [['delil_kasim', 'j5g'], ['delil_bordro', 'j5g'], ['', 'j5z']] },
    jh5: { route: [['delil_bordro', 'j5g'], ['', 'j5z']] },

    j5g: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin', 'eda?k10_eda_cagir'], lines: [
      [N, 'Önce ilanı koyuyorsun: kaldırılan pozisyon, iki gün sonra aynı sözlerle. Levent Bey gözlüğünü takıyor.', 'delil_ilan'],
      [N, 'Sonra iptal listesini: kırk birde otuz sekiz. Kerem Sayın’ın kalemi duruyor.', 'delil_iptal'],
      [N, 'Prim tablosunu koyuyorsun. En üstte Hakan Bey’in adı. Hakan Bey çayını bırakıyor.', 'delil_prim'],
      [N, 'Burcu Hanım’ın zarfından çıkan fotoğrafı koyuyorsun: “Bu daha uygun.” Hakan Bey el yazısını tanıyor; herkes tanıyor.', 'delil_liste'],
      [N, 'Eda’nın fotoğraflarını koyuyorsun: altmış sözleşme ve hepsinin altında aynı satır. Talimat veren: hakan.akin.', 'delil_kasim'],
      [N, 'Eda konuşuyor: listenin tarihi, bordronun tarihi, adının eklendiği gün. Sesi bir kez bile titremiyor.', 'k10_eda_cagir'],
      [N, 'Levent Bey bir süre susuyor, sonra “Yarım saat ara verelim,” diyor. Kerem Sayın Hakan Bey’le koridora çıkıyor.']],
      next: 'j5g2' },

    j5g2: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin'], lines: [
      ['kerem', 'Müvekkilimiz yeni bir öneride bulunuyor. Sekiz brüt maaş. Çıkış kodu dört olarak kalır. İhtarname geri çekilir, gizlilik maddesi kaldırılır.'],
      ['kerem', 'İhtarname konusunu ayrıca değerlendireceğiz. Silinen belgeler ayrı bir dosya.', 'k7_mail_sil'],
      [N, 'Hakan Bey’in telefonu titriyor. Ekrana bakıyor ve yüzü griye dönüyor. Kerem Sayın’a bir şey fısıldıyor.', 'k9_etik_bildir'],
      ['levent', 'Hollanda’dan bir denetim ekibi geliyormuş, duydum. Benim işim değil. Ama tutanağa bir şey yazacaksanız şimdi yazın.', 'k9_etik_bildir'],
      [N, 'Nermin Hanım nane şekerini çatırdatıyor. “Hangi kapıdan çıkacağınızı siz seçiyorsunuz,” diyor.', 'gorev_m10_masa'],
      [N, 'Mavi kalem hâlâ masanın ortasında.']],
      route: [['k10_cay_ismarla', 'j6c'], ['', 'j6']] },

    j6: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin'], soru: 'Masadan nasıl kalkıyorsun?', lines: [
      [N, 'Levent Bey kalemi sana doğru itiyor. “Son söz sizin,” diyor.']],
      ipucu: 'Bu masadan hangi kapıdan çıkacağını on bölümdür sen seçtin.',
      choices: sonSecim() },

    j6c: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin'], soru: 'Masadan nasıl kalkıyorsun?', lines: [
      [N, 'Hakan Bey çay bardağını iki elinin arasında çeviriyor. Sana bakıyor ve alçak sesle konuşuyor.'],
      ['hakan', 'Bir şey soracağım. Hollanda pazartesi raporlarını isteyecek. Makro açılmıyor. Şifre...', 'makro_sifre'],
      [N, 'Levent Bey kalemi sana doğru itiyor. “Son söz sizin,” diyor.']],
      ipucu: 'Bu masadan hangi kapıdan çıkacağını on bölümdür sen seçtin.',
      choices: sonSecim([{ t: '“Şifre mi Hakan Bey? Danışmanlık ücretim günlüktür.”', to: 's_makro', set: 'son_makro', if: 'makro_sifre', buyuk: 'Şifreyi sattın. Pahalıya.' }]) },

    j5z: { set: 'resmi_daire', on: ['levent', 'hakan', 'kerem', 'nermin'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Kâğıtlarını koyuyorsun. İlan var, ama tek başına. Kerem Sayın her birine kısa bir cevap veriyor.'],
      ['kerem', 'Bir ilan, bir yeniden yapılanmayı çürütmez. Şirketler yapılarını değiştirir, ilan açar.'],
      [N, 'Nermin Hanım kulağına eğiliyor: “Elimizde yeterince yok. Dört maaşı alıp çıkabiliriz ya da mahkemede yıllarca uğraşırız.”'],
      [N, 'Hakan Bey bir kez bile konuşmuyor. Sadece akıllı saatine bakıyor.'],
      [N, 'Sonra Kerem Sayın’ın kulağına bir şey söylüyor. Kerem Sayın yüzünü buruşturuyor: “Müvekkilim pazartesi raporlarının makrosunu soruyor.”', 'makro_sifre']],
      ipucu: 'Masa zayıf. Ama son kapı hâlâ senin.',
      choices: [
        { t: 'Hakan Bey’e dön. “Makronun şifresi lazım değil mi? Danışmanlık ücretim günlüktür.”', to: 's_makro', set: 'son_makro', if: 'makro_sifre', buyuk: 'Şifreyi sattın. Pahalıya.' },
        { t: 'Kalemi al. Dört maaş. İmzala.', to: 'j8', set: 'son_imza', buyuk: 'Dört maaşa susmayı seçtin.' },
        { t: '“Herkes duyacak Kerem Bey. Mahkemede değilse ekranda.”', to: 's_icra', set: 'son_icra', if: 'acik_savas', buyuk: 'Masadan kalkıp her şeyi herkese anlatmayı seçtin.' },
        { t: 'Kalk. “Nermin Hanım, gerisini siz konuşun. Benim bir kafem var.”', to: 's_kafe', set: 'son_kafe', if: 'yusuf>=4', buyuk: 'Masayı bırakıp kafene gittin.' }] },

    j7: { route: [['deniz<=1', 's_yalniz'], ['k10_eda_cagir', 's_eda'], ['', 's_hak']] },
    j8: { route: [['deniz<=1', 's_yalniz'], ['', 's_imza']] },

    // ---------------------------------------------------------------- sonsözler (kararlarına göre), sonra son
    s_hak: { set: 'resmi_daire', on: ['nermin', 'levent'], lines: [
      [N, 'Levent Bey tutanağı yüksek sesle okuyor. Nermin Hanım’ın eklettiği cümle de içinde: “İşveren, fesih gerekçesinin yeniden yapılanma olmadığını kabul etmiştir.”'],
      [N, 'İki hafta sonra Hollanda’dan gelen denetçiler yirmi üçüncü katta bir oda istiyor. Etik hattına yazdığın mail dosyanın ilk sayfası.', 'k9_etik_bildir'],
      [N, 'O gün eylül mailinin fotoğrafını çekmeseydin, bu masada ilk kâğıdın olmazdı.', 'k1_dosya_foto'],
      [N, 'O gün maili kendine yollamasaydın, Kerem Sayın’ın da elinde bir şey olmazdı. Ama sen de bu masaya bu kadar dolu gelemezdin.', 'k1_dosya_mail'],
      [N, 'Sarp ekip lideri kalıyor. İlk iş İptaller sayfasını pazartesi raporunun en önüne koyuyor.', 'sarp_red'],
      [N, 'Yedi Aralık’ta Fırat’ın turnikesinden geçiyorsun. Kartın yeşil kordonlu.', 'k8_firat_kabul'],
      [N, 'Fırat’ı reddetmiştin. Ocakta Pınar Hanım bir kez daha arıyor; bu kez Orhan Bey’in notu yok.', 'k8_firat_ret'],
      [N, 'Haziranda düğün var. Deniz avizeyi kendisi seçiyor.', 'k4_dugun_ayni'],
      [N, 'Masa üçte Yusuf oturacak. Hakan Bey’in satırını o gece metrobüste silmiştin.', 'davet_hakan_sil'],
      [N, 'Nevzat Bey’in kravatını ona geri götürüyorsun. Lojistik firmasının kapısında, iş önlüğüyle karşılıyor seni. “Takın,” diyor, “bir dahakine.”', 'nevzat_kravat']],
      next: 'e_hak' },

    s_eda: { set: 'resmi_daire', on: ['eda'], lines: [
      [N, 'Masadan hakkını alarak kalkıyorsun. Sekiz maaş, kod dört, tutanakta o cümle.'],
      [N, 'Ama tutanağın ikinci sayfasında Eda’nın adı yazıyor. Tanık: Eda Kaya, Netra Ödeme Sistemleri, bordro.'],
      [N, 'Eda’yı masaya çağırmasaydın sekiz maaş yine gelir miydi? Bunu hiç öğrenemeyeceksin.'],
      [N, 'Eda’nın fotoğrafları da tutanağa giriyor. Hakan Bey hangi masanın altından çekildiklerini hemen anlıyor.', 'eda_kasim'],
      [N, 'Pınar Hanım’a Eda’nın adını referans olarak vermiştin. Hakan Bey onu o günden beri izliyordu.', 'k5_ref_eda'],
      [N, 'Yedi Aralık’ta Fırat’ta başlıyorsun. Bir ay sonra Eda iş için ilk seni arayacak; Pınar Hanım’a onun adını sen vereceksin.', 'k8_firat_kabul'],
      [N, 'Üç hafta sonra Eda’nın masası boşaltılıyor. Yerine kimse gelmiyor; bordro bir süre elle yapılıyor.'],
      [N, 'Eda senin mesajlarına bir süre cevap vermiyor. Sonra bir gün yalnızca bir fotoğraf yolluyor: mutfaktaki kahve makinesi, fişi çekilmiş.']],
      next: 'e_eda' },

    s_dugun: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'Kabul tutanağının mürekkebi kurumadan telefonu çıkarıyorsun. Deniz ilk çalışta açıyor. “Haziran on dört,” diyorsun.'],
      [N, 'İlk günden ona her şeyi anlatmıştın. Deniz o gece mercimeği soğuttu ama seni bırakmadı.', 'k1_deniz_soyle'],
      [N, 'Ona bir hafta yalan söylemiştin. Deniz bunu unutmadı ama affetti; düğünde bu hikâyeyi bir kez anlatıyor, herkes gülüyor.', 'k1_deniz_sakla'],
      [N, 'Düğünü ertelemiştiniz. Nisanı beklemiyorsunuz; yeni tarih yine on dört Haziran. Kaporanın yarısı yandı, ama avize aynı avize.', 'k4_dugun_ertele'],
      [N, 'Düğünü küçültmüştünüz. Avize yok, ama Deniz kendi çizdiği bir lambayı salonun ortasına astırıyor.', 'k4_dugun_kucuk'],
      [N, 'Kaporayı birlikte vermiştiniz. Düğün pastası Sıfırıncı Kat’tan geliyor.', 'k8_kapora_deniz'],
      [N, 'Bodrum’dan nisanda dönen Deniz, düğünden bir hafta önce saçını kısacık kestiriyor.', 'deniz_bodrum_git'],
      [N, 'Kadıköy iskelesinde, yağmurun altında öpüşüyorsunuz. Bu kez şemsiyeyi ikiniz de bilerek evde bıraktınız.']],
      next: 'e_dugun' },

    s_makro: { set: 'resmi_daire', on: ['hakan', 'kerem', 'levent'], lines: [
      [N, 'Kerem Sayın bir şey diyecek oluyor, Hakan Bey elini kaldırıp susturuyor.'],
      [N, 'Pazartesi makrosunun şifresini o gün vermemiştin. Altı yıllık kodu kimse açamadı.', 'makro_sifre'],
      [N, 'Hakan Bey’e makinenin önünde bir çay ısmarlamıştın. O çay olmasaydı Hakan Bey sana bu soruyu soramazdı.', 'k10_cay_ismarla'],
      [N, 'Hakan Bey’i makinenin önünde bırakmıştın. Soruyu sana değil, avukatına sordurdu; cevabı da avukatına yazdırdın.', 'k10_cay_yok'],
      [N, 'Sekiz maaşa ek olarak üç aylık bir danışmanlık sözleşmesi tutanağa giriyor. Günlük ücretini Nermin Hanım yazıyor; Kerem Sayın okuyunca öksürüyor.'],
      [N, 'Bir hafta sonra Hollandalı denetçilerin önünde makroyu açıyorsun. Şifreyi yazarken herkes ekrana bakıyor: Pamuk2019.', 'k9_etik_bildir'],
      [N, 'Bir hafta sonra yirmi üçüncü katta, Sarp’ın yanında makroyu açıyorsun. Şifreyi yazarken Sarp gülmemek için dudağını ısırıyor: Pamuk2019.', '!k9_etik_bildir'],
      [N, 'Sarp’ı o cuma affetmiştin. Danışmanlığın ilk haftasında yanına oturan o oluyor.', 'k6_sarp_affet'],
      [N, 'Kodun en altındaki satırı Sarp yüksek sesle okuyor: “Bunu okuyan kişi bana bir çay borçlu.”']],
      next: 'e_makro' },

    s_kafe: { set: 'kafe', on: ['yusuf', 'deniz'], lines: [
      [N, 'Masadan kalkıp çıkıyorsun. Nermin Hanım arkandan “Gerisini ben hallederim,” diyor; sesinde ilk kez bir gülümseme var.'],
      [N, 'Yusuf’a o peçetede evet demiştin. Bütün hikâye o peçeteyle başladı.', 'k5_ortak_evet'],
      [N, 'Kaporayı Deniz’e sormadan göndermiştin. Deniz bunu açılışta bir kez söylüyor, bir daha hiç söylemiyor.', 'k8_kapora_ver'],
      [N, 'Kaporayı Deniz’le birlikte göndermiştiniz. Beyaz duvarları Deniz kendi elleriyle boyuyor.', 'k8_kapora_deniz'],
      [N, 'Fırat’ı reddetmiştin. Her sabah yedi buçukta kepengi Yusuf’la birlikte kaldırıyorsun.', 'k8_firat_ret'],
      [N, 'Fırat’ı kabul etmiştin. Bir hafta sonra Pınar Hanım’a istifa mektubunu kendi elinle götürüyorsun; kurabiyesinden bir tane alıyorsun.', 'k8_firat_kabul'],
      [N, 'Rıza Bey Edremit’ten devir için geliyor. Saati yedi dakika geri bırakmanızı şart koşuyor.'],
      [N, 'Askıda çay kavanozunda kırk bir fiş vardı. Devirden sonraki ilk sabah kırk ikinci fişi sen bırakıyorsun.', 'riza_soz']],
      next: 'e_kafe' },

    s_imza: { set: 'iskele', lines: [
      [N, 'Kalemi alıp imzalıyorsun. Netra logolu, mavi bir kalem. İmzanın altına tarih atarken elin hiç titremiyor.'],
      [N, 'Burcu Hanım’ın zarfı cebinde kalıyor. Gizlilik maddesi onu da susturdu.', 'delil_liste'],
      [N, 'Vapurdaki kayıt telefonunda duruyor. Bir gece siliyorsun; dinlemeden.', 'k4_kayit_ac'],
      [N, 'Aralıkta altmış sözleşme “müşteri vazgeçti” diye iptal ediliyor. Şirket bülteninde “rekor kapanış” yazıyor.'],
      [N, 'Sarp ocakta istifa ediyor. Sana bir mesaj atıyor: “Sen sustun, ben yazmadım. Ödeştik.”', 'sarp_red'],
      [N, 'Yusuf’a hayır demiştin. Rıza Bey kafeyi zincirciye satıyor; Yusuf Edremit’e dönüyor ve takım elbise defterini sana bırakıyor.', 'k5_ortak_hayir'],
      [N, 'Kaporayı vermiştin, ama devri tamamlayacak parayı bulamıyorsunuz. Rıza Bey kafeyi zincirciye satıyor ve elli binin yarısını geri yolluyor.', 'k8_kapora_ver']],
      next: 'e_imza' },

    s_icra: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Masadan kalkıp çıkıyorsun. Kerem Sayın arkandan “Görüşeceğiz,” diyor. Bu kez sesi hiç kibar değil.'],
      [N, 'İlanı o gün herkesin önünde paylaşmıştın. Netra o paylaşımı unutmadı.', 'k3_ilan_paylas'],
      [N, 'O gece saat bir on dörtte yayınla tuşuna basmıştın. Ekran görüntüleri dosyanın en kalın kısmı.', 'k9_ifsa_yayinla'],
      [N, 'Fesih günü kişisel mailine yolladığın belgeler de davaya ekleniyor. Kerem Sayın onlara “çalıntı” diyor.', 'k1_dosya_mail'],
      [N, 'Paylaşımın binlerce kişiye ulaşıyor. Gazeteler arıyor. Bir hafta boyunca herkes senin adını biliyor.'],
      [N, 'Sonra Netra hakaret davası açıyor. Mahkeme hesabına ihtiyati tedbir koyuyor; kıdem tazminatın bloke ediliyor.'],
      [N, 'Deniz Bodrum’a gidiyor. “Biraz uzaklaşmam lazım,” diyor. Ocakta gidiyor, nisanda dönmüyor.', 'deniz_bodrum_git'],
      [N, 'Deniz bir sabah salonu arayıp düğünü iptal ediyor. Bunu sana akşam, mercimek çorbası koymadan söylüyor.', '!deniz_bodrum_git']],
      next: 'e_icra' },

    s_yalniz: { set: 'ev', lines: [
      [N, 'Masadan elin dolu kalkıyorsun. Ama eve geldiğinde salon boş: duvardaki yapışkan notlar sökülmüş, ipler katlanıp bir kutuya konmuş.'],
      [N, 'Pazartesi gecesi Deniz’e “masaları değiştirdiler” demiştin. Deniz bunu ilk günden beri taşıyordu.', 'k1_deniz_sakla'],
      [N, 'Kumbaradan ona sormadan para çekmiştin. Deniz o rakamı hiç unutmadı.', 'kumbara_gizli'],
      [N, 'Düğünü ertelemiştiniz. Ertelenen düğünler bazen bir daha konuşulmaz.', 'k4_dugun_ertele'],
      [N, 'Kaporayı ona sormadan vermiştin. “Bir şeye karar vermeden önce bana sor,” demişti, yağmurda.', 'k8_kapora_ver'],
      [N, 'Gece yayınla tuşuna basmıştın. Deniz sabah uyandığında herkesin senin hakkında konuştuğunu görmüştü.', 'k9_ifsa_yayinla'],
      [N, 'Masanın üstünde avizenin tek bir kristali duruyor. Deniz salondan onu almış, sana bırakmış. Yanında bir not yok.']],
      next: 'e_yalniz' },

    ...sonlar
  }
};
