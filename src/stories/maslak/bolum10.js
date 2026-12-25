import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 10 (final): "Arabulucu Masası"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/MASLAK_KANON.md
// Mekânlar: ev (sabah), resmi_daire (Çağlayan, oda dört), kafe ve iskele (sonlar).
// KARAKTERLER: deniz, nermin, eda, levent, kerem, hakan, burcu.
// Okunan önceki bayraklar: delil_ilan / delil_iptal / delil_prim / delil_kayit / delil_soru_maili, makro_sifre, ifsa / ifsa_taslak / ifsa_sil,
//   etik_bildir, sarp_etik, kapanis_etik, sarp_red / sarp_girdi, teslimat_gir, eda_kasim, kafe_kapora, firat_kabul / firat_ret, pinar_yazi,
//   burcu_insan / burcu_bask / burcu_nermin, mail_sil, mail_teslim, alti_maas, bilezik_al, dugun_ayni / dugun_kucuk / dugun_ertele, nazar_tak.
// Bu bölümün bayrakları: son_tarhana / son_cicek / son_yusuf (sabah), final_para / final_gercek / final_ozgur (Nermin'e son cevap),
//   masa_delil / masa_imza / masa_ifsa / masa_kafe (ana karar), son_hak / son_dugun / son_makro / son_kafe / son_imza / son_icra.

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g10soguk (mavi kalem); görev m10_masa (ödül: j2'de Nermin'in sonlara dair ipucu), yan m10_yan.
//   g10sohbet (sohbet): metrobüste Eda yazıyor; 4. bölümün g4_sarp_kopya'sı akışta -> g10_eda_iyi / g10_eda_orta (j1'de anılır).
//   j1 bölündü (j1n: Nermin'in son sorusu). g10sira (sıra): Nermin'in kurallarıyla kâğıtların masaya çıkış sırası -> g10_sira_tam / g10_sira_yok (j3g, j3z).
//   j1b süreli karar (varsayılan cay_yok); j1b'de 4. bölümün g4_iki_telefon'u anılır. j1c bölündü (j1d: Levent'in sorusu).
//   g10kanit (kanıt): Levent Bey'e seni bu masaya getireni göster -> g10_levent_bilir / g10_levent_yok (j2'de defterde).
//   Hiçbir oyun sonların koşulunu değiştirmez; görev ödülü yalnızca bir satır ve bayrak (m10_masa). j0b'de Cevdet, j1b'de Nermin sahnede.
export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Önlükle yirmi üçüncü kata kahve taşıdın. Ramazan Abi ilk defa sana “iyi akşamlar” dedi.', 'teslimat_gir'],
    ['Kapanış gecesi camdan baktın. Eda yukarıdan el salladı.', 'camdan_bak'],
    ['Nermin Hanım’ı aradın. Binaya girmedin.', 'nermin_gece'],
    ['Sarp herkesin önünde dedi: “Benim adımla yalan ödemem.”', 'sarp_red'],
    ['Gece birde paylaşımı yayınladın. On beş dakika sonra sildin.', 'ifsa'],
    ['Hollanda’ya kendi adınla yazdın. Saat ikiyi dört geçiyordu.', 'etik_bildir'],
    ['Kerem Sayın yazdı: Hakan Bey yarın bizzat geliyor. Yeni bir önerisi var.']],
  gorevler: [
    { id: 'm10_masa', ad: 'Masaya kendin otur', alt: 'Oda dört, sabah on. Bu sefer masada ne istediğini bilerek otur.',
      adimlar: [{ id: 'eda', ad: 'Eda’yı kapıya çağır' }, { id: 'sira', ad: 'Kâğıtların sırasını Nermin Hanım’la kur' }, { id: 'nermin', ad: 'Nermin Hanım’a ne istediğini söyle' }, { id: 'levent', ad: 'Levent Bey’e seni getireni göster' }], gerek: 3,
      odul: { set: 'm10_masa', not: 'Nermin Hanım kulağına eğildi: “Hangi kapıdan çıkacağını sen seçiyorsun. Unutma.”' } },
    { id: 'm10_yan', ad: 'Koridorun insanları', yan: true, alt: 'Simitli adam, para yiyen makine, bir sabah.',
      adimlar: [{ id: 'sabah', ad: 'Sabaha bir iz bırak' }, { id: 'cay', ad: 'Makineden bir çay çıkar' }],
      odul: { not: 'Simitli adam koridorun ucundan el salladı. Davasını kazanmış. Simidin yarısı hâlâ cebinde.' } }],
  nodes: {
    g10soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Yuvarlak bir masada mavi bir kalem duruyor. Netra logolu.'],
      [N, 'Bir el kaleme uzanıyor. Duruyor. Masanın altında biri bir dizine bir kere dokunuyor.'],
      [N, 'Kapının dışında plastik bir sandalye gıcırdıyor. Pencerede bir martı.'],
      [N, 'Kalemi kimin alacağı üç saat sonra belli olacak. Şimdi sabah yedi ve bir kaktüs çiçek açmış.']],
      next: 'j0' },

    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Arabulucu Masası', on: ['deniz'], lines: [
      [N, 'Çarşamba, iki Aralık, sabah yedi. Pencerenin kenarında Bütçe çiçek açmış. Pembe, minicik, tek bir çiçek. Altı yıl hiç açmamıştı. Bugün açtı.'],
      [N, 'Bugün saat onda Çağlayan’dasın. Oda dört. Hakan Bey bizzat geliyor. Kerem Sayın’ın “yeni öneri”si var. Sen de bir aydır bu sabaha yürüyorsun. Altı yıllık alarm saati yine 06.45’te çaldı. Bu sefer gidecek bir yerin var.'],
      [N, 'Deniz mutfakta. Kahve yapıyor. Dün akşam lacivert kazağı ütülemiş, sandalyeye asmış. Kazağın yakasına bir şey iğnelemiş. Küçük, mavi. Annenin nazar boncuğu.', 'nazar_tak'],
      [N, 'Deniz mutfakta. Kahve yapıyor. Dün akşam lacivert kazağı ütülemiş, sandalyeye asmış. Kazağın cebinden bir kâğıt çıkıyor. Deniz’in el yazısı: “Az konuş. Nermin Hanım öyle sever.”', '!nazar_tak'],
      [N, 'Buzdolabında annenin tarhana kavanozu. Son kaşık. Kapağında: “Sınavdan önce.” Bir aydır o son kaşığı bu sabah için saklıyorsun.'],
      [N, 'Telefonda Yusuf’tan bir mesaj: “Hocam, kafe yedide açtı. Senin masan boş. Kimseyi oturtmuyorum. Bir de... saat hâlâ yedi dakika geri. Bugün geç kalırsan saati suçla.”'],
      [N, 'Kapanış gecesi. Yirmi üçüncü kat. Sarp’ın “Benim adımla yalan ödemem” cümlesi hâlâ kulağında. Sarp dün sana tek kelime yazdı: “Bol şans.” Kravatsız bir kelime.', 'sarp_red'],
      [N, 'Kapanış gecesi. Sarp’ın yeşil tikleri. Ama Eda’nın ekranındaki o satır: “Talimat veren: hakan.akin.” Sistem yazdı. Sistem hep yazar. Bunu sen altı yıl önce öğrenmiştin.', 'sarp_girdi'],
      [N, 'Paylaşımı yayınladın, Nermin Hanım’ın telefonuyla sildin. Ama bir yerlerde ekran görüntüsü var. Bunu biliyorsun. Bugün masada o ekran görüntüsü de oturacak.', 'ifsa'],
      [N, 'Taslaklar klasöründe bir paylaşım duruyor. Pimi çekilmemiş. Bugün masada kalırsa taslak kalır.', 'ifsa_taslak'],
      [N, 'Hollanda’ya yazdın. Kendi adınla. Henüz cevap yok. Ama bir yerde, bir masada, bir denetçi okumuş olabilir. Bugün Kerem Sayın bunu biliyor mu?', 'etik_bildir'],
      [N, 'Takım elbise dolapta. Bir aydır sabahları onu giydin, kafeye gittin, sakladın. Bugün giymiyorsun. Bugün annenin ördüğü lacivert kazak. Kolları biraz uzun. Annen “büyürsün” diye örmüştü. Bir ayda biraz büyüdün belki, kimse görmeden, sessizce.'],
      [N, 'Deniz kahveyi masaya koyuyor. Bütçe’ye bakıyor. Sonra sana. “Gördün mü?” diyor. “Çiçek açmış.” Sesi titriyor biraz. Deniz bu sabah her şeyi bir işaret gibi okuyor.']],
      ipucu: 'Bu sabah yaptığın küçük şey, masada kimin sesini kafanda duyacağını belirler.',
      choices: [
        { t: 'Son kaşık tarhanayı iç. Annene bir fotoğraf at.', to: 'j0b', set: 'son_tarhana', guven: { anne: +1 }, adim: 'm10_yan.sabah' },
        { t: 'Deniz’i çiçeğin yanına çek. “Haziranda bu çiçek masada olacak.”', to: 'j0b', set: 'son_cicek', guven: { deniz: +1 }, adim: 'm10_yan.sabah' },
        { t: 'Yusuf’a yaz: “Masamı tut. Çıkınca ilk sana geliyorum.”', to: 'j0b', set: 'son_yusuf', guven: { yusuf: +1 }, adim: 'm10_yan.sabah' }] },

    j0b: { set: 'ev', mood: 'safak', on: ['deniz', 'cevdet'], lines: [
      [N, 'Annen fotoğrafa üç saniyede cevap yazıyor: “Hepsini içtin mi? Aferin. Baban da burada. ‘Hadi’ diyor.” Baban “hadi” diyor. Bir aydır bu evde herkes bir şey söyledi. Baban hep “hadi” dedi.', 'son_tarhana'],
      [N, 'Deniz çiçeğe bakıp gülüyor. “Haziranda” diyor. “Ya da balkonda. Ya da bir kafede. Nerede olursa.” Sonra seni kapıya kadar uğurluyor, kazağının yakasını düzeltiyor. İki kere. Annen gibi.', 'son_cicek'],
      [N, 'Yusuf bir fotoğraf atıyor. Senin masan. Cam kenarı. Üstünde bir çay bardağı, ters çevrilmiş. Altında bir kâğıt: “Rezerve. Ortak.” Yusuf soru işaretini kaldırmış.', 'son_yusuf'],
      [N, 'Kapıda Deniz duruyor. Bir elinde kahve, bir elinde telefonun. Telefonunda Pınar Hanım’ın maili açık. “Teklifimiz hukuki süreçlerinizden bağımsızdır.” Pınar Hanım sözünü tutmuş.', 'pinar_yazi'],
      [N, 'Kapıda Deniz duruyor. Telefonunda Fırat’ın teklif mektubu açık. Yedi Aralık. Altındaki not hâlâ orada: “İki Aralık’tan önce sonuçlandırılması.” Bugün iki Aralık.', '!pinar_yazi'],
      ['deniz', 'Orhan Bey’e “iki Aralık’ta kapatırım” demiştin. Bugün iki Aralık. Bu sözü tutacak mısın? Bir sözü tutmamak da bir cevap.', 'firat_kabul'],
      ['deniz', 'Orhan Bey’e “düşüneyim” demiştin. Bugün iki Aralık. O düşünme bugün bitiyor. Ne diyeceksin ona?', 'firat_dusun'],
      ['deniz', 'Orhan Bey’e “alamam” demiştin. Pınar Hanım yine de teklifi kapatmadı. Bugün bitince belki bir daha ararsın. Ya da aramazsın.', 'firat_ret'],
      [N, 'Merdivende Cevdet Bey. Bu saatte. Sulama kabı yok. Elinde bir şey var. Bir mendil, içinde bir şey. Uzatıyor. Bir nazar boncuğu değil. Bir anahtar. Eski, pirinç.'],
      ['cevdet', 'Murat Ataşehir’de ev tuttu. Deniz Hanım’ın kartı sayesinde. Bu anahtar, apartmanın çatı kapısının. Balkonunuz küçük. Çatı büyük. Haziranda lazım olur belki. Ben bir şey demiyorum.', 'murat_kart'],
      ['cevdet', 'Bugün bir şey varmış, duydum. Merdivende her şey duyulur. Bu anahtar, apartmanın çatı kapısının. Kırk yıl kimseye vermedim. Akşam bir çay içersin orada. Ne olursa olsun.', '!murat_kart'],
      [N, 'Cevdet Bey anahtarı avucuna bırakıp iniyor. Bir basamakta durup dönüyor. “Fizikte” diyor, “her etkiye bir tepki vardır. Ama tepkinin yönünü sen seçersin.” Sonra iniyor. Bir fizik öğretmeninin son dersi.']],
      ipucu: 'Bugünün sonunda kime söz verdiğin, yarının sabahında nerede uyanacağını belirler.',
      choices: [
        { t: 'Deniz’e: “Ne olursa olsun, bugün Orhan Bey’e bir cevap vereceğim. Fırat’a evet.”', to: 'g10sohbet', set: 'firat_son_evet' },
        { t: 'Deniz’e: “Fırat’ı bugün düşünmeyeceğim. Önce masa. Sonra her şey.”', to: 'g10sohbet', set: 'firat_son_bekle', guven: { deniz: +1 } }] },

    // Mini oyun (sohbet): metrobüste Eda yazıyor.
    g10sohbet: { set: 'sokak', lines: [
      [N, 'Metrobüs. Mecidiyeköy’e dört durak. Lacivert kazağın kolları bileğini örtüyor. Telefon titriyor.']],
      ipucu: 'Eda gelmek istiyor ama sorarak geliyor. Ona bir yer açarsan kapıda olur.',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda yazıyor. Adliyeye gelsin mi?', akis: [
        ['eda', 'günaydın. diş hekimine gidiyorum'],
        ['eda', 'çağlayanda bir diş hekimi var. oda dört. çok iyiymiş'],
        ['eda', 'sarp flaş belleği hâlâ çorabında taşıyor bu arada. söylemem lazımdı', 'g4_sarp_kopya'],
        { secenek: [
          { t: 'Gel. Kapıda ol.', y: 1, cevap: [['eda', 'vanilyalı geliyorum. güneş gözlüğüyle']] },
          { t: 'Kerem seni görürse?', y: -1, cevap: [['eda', 'görsün. diş hekimi. dişimi gösteririm']] },
          { t: 'İşin yok mu?', y: 0, cevap: [['eda', 'işim sensin bugün. şaka. yarısı şaka']] }] },
        ['eda', 'bir şey getireyim mi. sipariş al'],
        { secenek: [
          { t: 'Nane şekeri. Nermin Hanım’a.', y: 1, cevap: [['eda', 'yaranmaya çalışıyorsun. aldım']] },
          { t: 'Simit.', y: 0, cevap: [['eda', 'koridorda bir amca dağıtıyormuş. duydum']] },
          { t: 'Hiçbir şey. Gelme.', y: -1, cevap: [['eda', 'tamam. gelmiyorum. kapıda olacağım ama']] }] }],
      sonucMetni: { iyi: 'Eda bir güneş gözlüğü emojisi atıyor. Aralıkta.', orta: 'Eda “tamam” yazıyor. Eda’nın tamam’ı geliyorum demek.', kotu: 'Eda çevrimdışı. Ama Eda çevrimdışıyken de yoldadır.' } },
      choices: [
        { t: 'Eda kapıda olacak.', to: 'g10sohbet_iyi', sonuc: 'iyi', set: 'g10_eda_iyi', adim: 'm10_masa.eda' },
        { t: 'Eda’yla yarım kaldı.', to: 'g10sohbet_kotu', set: 'g10_eda_orta' }] },

    g10sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Yanındaki adam ekranına bakmış, gülümsüyor. Metrobüste herkes herkesin mesajını okur.']],
      next: 'j1' },

    g10sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Ekran kararıyor. Metrobüs Zincirlikuyu’da duruyor. Maslak’a giden kalabalık iniyor. Sen inmiyorsun.']],
      next: 'j1' },

    // Mini oyun (sıra): Nermin Hanım’ın kurallarıyla kâğıtların masaya çıkış sırası.
    g10sira: { set: 'resmi_daire', on: ['nermin', 'eda'], lines: [
      [N, 'Nermin Hanım dosyayı dizine koyuyor. Eda güneş gözlüğünü saçına kaldırıyor.'],
      ['nermin', 'Kâğıtları hangi sırayla koyacağız, sen söyle. Kurallar benden.'],
      ['eda', 'Kural mı var? Ben finansçıyım. Kurala bayılırım.'],
      ['nermin', 'Bir. Önce onların cümlesi. Sonra o cümleyi yıkan kâğıt.'],
      ['eda', 'Yalanı önce okutuyorsunuz, sonra yıkıyorsunuz. Bu çok kötü. Çok güzel.'],
      [N, 'Nermin Hanım Eda’ya gözlüğünün üstünden bakıyor. Eda susuyor. Üç saniye.'],
      ['eda', 'Sonra neden. Neden hep kimden önce gelir. Bordroda da öyle.'],
      ['nermin', 'Doğru. Rakam en sonda. Önce rakam dersen pazarlık olur. Sonra dersen hesap olur.'],
      [N, '“Kim nereye girer?” diyorsun. Nermin Hanım kırmızı kalemi sana uzatıyor. Bu sefer kalem senin.']],
      ipucu: 'Fesih yazısı onların cümlesi. İlan onu yıkar. Mail nedeni söyler, liste kimin yaptığını. Rakam en son.',
      oyun: { tur: 'sira', soru: 'Nermin Hanım’ın kurallarıyla kâğıtları diz.', hata: 2,
        kartlar: ['Fesih yazısı: “Yeniden yapılanma.”', 'İlan: aynı pozisyon, iki gün sonra', 'Eylül maili: “Prime dahil mi?”', 'Listeye sonradan eklenen isim', 'Rakam: sekiz maaş'],
        sonucMetni: { dogru: 'Cümle, yıkım, neden, kim, rakam. Nermin Hanım dosyayı bu sırayla kapatıyor.', yanlis: 'Rakam yukarı kaçtı. Nermin Hanım kâğıdı ters çeviriyor. “Pazarlık değil bu” diyor.' } },
      choices: [
        { t: 'Sırayı Nermin Hanım’la kurdun.', to: 'g10sira_iyi', sonuc: 'dogru', set: 'g10_sira_tam', adim: 'm10_masa.sira' },
        { t: 'Sıra karıştı.', to: 'g10sira_kotu', set: 'g10_sira_yok' }] },

    g10sira_iyi: { set: 'resmi_daire', on: ['nermin', 'eda'], lines: [
      ['eda', 'Ben bunu Excel’e dökerim. Beş satır. Koşullu biçimlendirme. Rakam kırmızı.'],
      [N, 'Nermin Hanım dosyanın kapağını kapatıyor, avucuyla bir kere bastırıyor. Kapak düz duruyor.']],
      next: 'j1n' },

    g10sira_kotu: { set: 'resmi_daire', on: ['nermin', 'eda'], lines: [
      ['eda', 'Rakamı en başa koydun. Altı yıl finans gördüm, böyle bir cesaret görmedim.'],
      [N, 'Nermin Hanım bir şey demiyor. Kâğıtları kendi sırasına diziyor. Seninkini dosyanın arkasına koyuyor, atmadan.']],
      next: 'j1n' },

    // Mini oyun (kanıt): ayrı oturumda Levent Bey’e seni bu masaya getireni göster.
    g10kanit: { set: 'resmi_daire', on: ['levent'], lines: [
      ['levent', 'Dosyaları avukatınız gösterecek. Bana dosya göstermeyin. Sizi bu masaya getiren şeyi gösterin. Bir tane.'],
      [N, 'Levent Bey gözlüğünü masaya koyuyor. Termosun kapağı buhar çıkarıyor. Cebinde telefonun, yarım bir simit.']],
      ipucu: 'Levent Bey bir delil istemiyor. Seni anlatan bir şey istiyor. Bu sabah pencerede ne oldu?',
      oyun: { tur: 'kanit', kim: 'levent', soru: 'Levent Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'butce', ad: 'Bütçe’nin fotoğrafı', t: 'Bu sabah çekildi. Altı yıl masandaki kaktüs, ilk çiçeğini açmış.', sonuc: 'dogru', tepki: 'Levent Bey fotoğrafa uzun bakıyor. “Altı yıl açmamış. Bugün açmış. Anladım.” Gözlüğünü takıyor.' },
        { id: 'simit', ad: 'Yarım simit', t: 'Koridordaki amcadan. Üç yıldır bekleyen adamdan.', sonuc: 'dogru', tepki: 'Levent Bey gülümsüyor. “Hasan Bey’in simidi. Üç yıldır bekliyor. Siz bekleyemezsiniz, değil mi?”' },
        { id: 'fesih', delil: 'fesih', sonuc: 'yanlis', tepki: 'Levent Bey kâğıdı geri itiyor. “Bu masaya ait. Ben size ne olduğunuzu sordum.”' },
        { id: 'kalem', ad: 'Netra logolu kalem', t: 'Mavi. Cebinde. Ne zaman girdiğini bilmiyorsun.', sonuc: 'komik', tepki: 'Levent Bey kaşını kaldırıyor. “Bunu masada görecekseniz, şimdiden cebinizden çıkarın.”' }] },
      choices: [
        { t: 'Levent Bey seni anladı.', to: 'g10kanit_iyi', sonuc: 'dogru', set: 'g10_levent_bilir', adim: 'm10_masa.levent' },
        { t: 'Levent Bey bir şey yazmadı.', to: 'g10kanit_kotu', set: 'g10_levent_yok' }] },

    g10kanit_iyi: { set: 'resmi_daire', on: ['levent'], lines: [
      [N, 'Levent Bey defterinin köşesine bir şey çiziyor. Göstermiyor. Kalemin hareketinden yuvarlak bir şey.']],
      next: 'j1d' },

    g10kanit_kotu: { set: 'resmi_daire', on: ['levent'], lines: [
      [N, 'Levent Bey çayından bir yudum alıyor. Defteri kapalı kalıyor. Bir arabulucunun kapalı defteri, açık bir sorudur.']],
      next: 'j1d' },

    j1: { set: 'resmi_daire', on: ['nermin', 'eda'], lines: [
      [N, 'Çağlayan. X-ray. Kemer, telefon, anahtar. Önündeki adam bu sefer bir dosya değil, bir saksı taşıyor. Bir boşanmadan çıkan bir saksı, belki. Güvenlik görevlisi saksıyı da X-ray’e sokuyor. Adliyede her şey şüpheli. Bir sardunya bile.'],
      [N, 'Koridorda simitli adam yine orada. Fabrikası kapanan, üç yıldır bekleyen adam. Seni tanıyor. “Bebek” diyor, gülerek. “Üç hafta oldu mu? Dört. Büyüyorsun.” Poşetinden bir simit çıkarıyor. Bu sefer taze. Yarısını sana veriyor.'],
      [N, 'Adam bugün kendi davasının sonucunu alacakmış. Üç yıl sonra. “Kazansam da kaybetsem de bu simidi yerim” diyor. “Simit her şeye gelir.” Simidin yarısı cebinde. Kazansan da kaybetsen de.'],
      [N, 'Oda dördün önündeki plastik sandalyelerde Nermin Hanım. Siyah ceket, ince dosya, bir kâse nane şekeri yanında. Kâseyi bürodan getirmiş. Adliyeye nane şekeri getiren bir avukat.'],
      [N, 'Nermin Hanım’ın yanında biri daha var. Vanilya kokusu. Eda. İzin almış. Ofise “diş hekimi” demiş. Güneş gözlüğü takmış, aralıkta.'],
      [N, 'Eda’nın elinde bir kese kâğıdı. “Siparişin” diyor. Metrobüste ne istediysen o. Bir de fazladan bir nane şekeri.', 'g10_eda_iyi'],
      [N, 'Eda’nın elleri boş. “Sipariş vermedin” diyor. “Ben de bir şey almadım. Kendimi getirdim, yeter.”', 'g10_eda_orta'],
      ['eda', 'Kimseye söylemedim. Sadece Nermin Hanım’a. Bir şey getirdim. Pazartesi gecenin fotoğrafları. Onay ekranları. Kullanıcı, saat, talimat veren. Hepsi.', 'eda_kasim'],
      ['eda', 'Kimseye söylemedim. Sadece buradayım. Bir şey getirmedim, sen beni korudun ya. Ama bir şey olursa, Levent Bey’e “gördüm” derim. Tanık olarak. Benim de kiram var ama artık umurumda değil.', '!eda_kasim'],
      [N, 'Koridorun ucunda biri daha beliriyor. Kravatsız, ceketi kolunda. Sarp. Ofise “banka işi” demiş. Gelmiş. Hiçbir şey söylemeden Eda’nın yanına oturuyor. Kulakları kırmızı değil.', 'sarp_red'],
      [N, 'Telefonunda Sarp’tan bir mesaj: “Gelemiyorum. Hakan Bey bugün herkesi ofiste tuttu. Ama aklım orada. Kayıtlar kalır, demiştin. Kalıyor.”', 'sarp_girdi'],
      [N, 'Nermin Hanım Eda’ya bir nane şekeri uzatıyor. Eda alıyor. İki kadın, bir kâse, bir sandalye sırası. Bir ay önce birbirlerini tanımıyorlardı.']],
      next: 'g10sira' },

    j1n: { set: 'resmi_daire', on: ['nermin', 'eda'], lines: [
      ['nermin', 'Kerem’in yeni önerisi ne, bilmiyorum. Ama bir tahminim var. Hollanda bir şey duydu. Bir mail, bir telefon. Kerem bu sabah bana “bir sorun var” diye yazdı. Avukatlar “bir sorun var” diye yazmaz. Korkan avukat yazar.', 'etik_bildir'],
      ['nermin', 'Kerem’in yeni önerisi ne, bilmiyorum. Ama bir tahminim var. Hollanda bir şey duydu. Birisi yazmış. Kerem bu sabah bana “bir sorun var” diye yazdı. Korkan avukat yazar.', 'sarp_etik'],
      ['nermin', 'Kerem’in yeni önerisi ne, bilmiyorum. Hakan geliyor, o kadar. Gelirse bir şey istemek için gelir. Ya da bir şey vermek için. İkisi aynı yüzle gelir.', '!etik_bildir'],
      [N, 'Nermin Hanım ekranı açıyor, bir şey kontrol ediyor. Sonra sana dönüyor. Gözlüğünün üstünden. Anne bakışı.'],
      ['nermin', 'Son kez soruyorum. İçeri girdiğimizde ne istiyorsun? Ben hepsini yapabilirim. Ama aynı anda değil.']],
      ipucu: 'Nermin Hanım’a verdiğin cevap, masada onun hangi kartı önce oynayacağını belirleyecek. Ama son kararı yine sen vereceksin.',
      choices: [
        { t: '“Hakkım. Sekiz maaş, kod dört, ihtar geri. Kuruşu kuruşuna.”', to: 'j1b', set: 'final_para', adim: 'm10_masa.nermin' },
        { t: '“Gerçeğin yazılması. Yeniden yapılanma olmadığını kabul etsinler.”', to: 'j1b', set: 'final_gercek', adim: 'm10_masa.nermin' },
        { t: '“Özgürlüğüm. Bugünden sonra bu adamı düşünmek istemiyorum.”', to: 'j1b', set: 'final_ozgur', adim: 'm10_masa.nermin' }] },

    j1b: { set: 'resmi_daire', on: ['hakan', 'nermin'], lines: [
      ['nermin', 'Para. Güzel. Net. Rakam bildiğim bir dil.', 'final_para'],
      ['nermin', 'Gerçek. Zor ama güzel. Bir tutanağa bir cümle yazdırmak bazen sekiz maaştan pahalıdır.', 'final_gercek'],
      ['nermin', 'Özgürlük. En pahalısı. Ama en kısa süreni de o. Bir imzayla da gelir, bir kalkışla da.', 'final_ozgur'],
      [N, 'Saat dokuz elli. Koridorun ucunda bir çay makinesi. Burcu Hanım’ın para yediren makinesi. Önünde biri duruyor. Lacivert takım. Gümüş saç. Bozuk para atıyor. Makine yutuyor. Bir şey vermiyor.'],
      [N, 'Hakan Bey makineye bakıyor. Sonra bir kere vuruyor. Hafifçe. Sonra bir kere daha. Makine yine vermiyor. Hakan Bey bir an öylece duruyor, elini makinenin camına koymuş. Bir direktör ve bozuk bir çay makinesi.'],
      [N, 'Ceketinin cebinden iki telefon görünüyor. Biri akıllı. Biri tuşlu, ucuz. Vapurdaki montun cebindeki telefon. Hakan Bey ikisini de taşıyor.', 'g4_iki_telefon'],
      [N, 'Seni görüyor. Donuyor. Vapurdaki gibi gülümsemiyor. Boğaziçi odasındaki gibi iki elini uzatmıyor. Sadece bakıyor. Kerem Sayın yok. Burcu Hanım yok. Koridorda ikiniz ve bir makine.'],
      ['hakan', 'Bu makine para yiyor.'],
      [N, 'Burcu Hanım da aynı cümleyi kurmuştu. Aynı makinenin önünde. Netra’dan buraya gelen herkes bu makineye para yediriyor.'],
      ['hakan', 'Biliyor musun, kızım Hollanda’ya başvurdu. Üniversite. Dün kabul geldi. Pahalı. Çok pahalı. Bunu neden sana söylüyorum bilmiyorum.'],
      [N, 'Hakan Bey bilmiyor. Ama sen biliyorsun. Bir aydır herkes bir sebeple bir şey yaptı. Sarp KYK borcu yüzünden. Eda kira yüzünden. Burcu kızının okul taksidi yüzünden. Hakan Bey Hollanda yüzünden. Herkesin bir Hollanda’sı var.'],
      [N, 'Cebinde bozuk para var. Makinenin yan tarafına nereye vurulacağını biliyorsun. Burcu Hanım’a göstermiştin. Bir yumruk, bir çay.']],
      sure: 9,
      ipucu: 'Bir masaya oturmadan önce, masanın karşısındakinin de bir insan olduğunu hatırlamak, masada ne söyleyeceğini değiştirmez. Ama nasıl söyleyeceğini değiştirir.',
      choices: [
        { t: 'Bozuk parayı at. Yan tarafa vur. Çıkan çayı Hakan Bey’e uzat.', to: 'j1c', set: 'cay_ismarla', adim: 'm10_yan.cay' },
        { t: '“Görüşürüz Hakan Bey. İçeride.” Yürü.', to: 'j1c', set: 'cay_yok', varsayilan: true }] },

    j1c: { set: 'resmi_daire', on: ['levent'], lines: [
      [N, 'Atıyorsun. Vuruyorsun. Makine bir plastik bardak düşürüyor. Çay. Hakan Bey’e uzatıyorsun. Hakan Bey bir saniye bakıyor. Sonra alıyor. Bir şey demiyor. Ama elleri titriyor. Bardaktaki çay hafifçe dalgalanıyor.', 'cay_ismarla'],
      [N, 'Hakan Bey bardağı tutup bir an sana bakıyor. “Teşekkürler” diyor. Altı yıl, bir vapur, bir kapanış gecesi. İlk defa sana teşekkür ediyor. Bir plastik bardak için.', 'cay_ismarla'],
      [N, 'Yürüyorsun. Arkanda Hakan Bey makineye bir kere daha vuruyor. Makine bir şey vermiyor. Bazı makineler herkese vermez. Bazı günler kimseye.', 'cay_yok'],
      [N, 'Levent Bey koridorda seni bekliyor. “Toplantıdan önce on dakika” diyor. “Ayrı oturum. Sadece siz ve ben. Avukatınız da gelsin isterseniz.” Nermin Hanım başını sallıyor, kapıda kalıyor. “Sen git” diyor. “Az konuş.”'],
      [N, 'Küçük bir oda. Bir masa, iki sandalye. Levent Bey termosundan iki bardak çay dolduruyor. Kendi çayı. Rize, dağ tarafı. Bıyığını sıvazlıyor. Gözlüğünü çıkarıyor. Gözlüksüz bir arabulucu.'],
      ['levent', 'Ben bu işi on iki yıldır yapıyorum. Avukatlıktan önce de yirmi yıl. Bir şey öğrendim. İnsanlar masaya iki şeyle gelir. Söyledikleri şey ve istedikleri şey. Hep farklıdır.']],
      next: 'g10kanit' },

    j1d: { set: 'resmi_daire', on: ['levent'], lines: [
      ['levent', 'Nermin Hanım’ın ne istediğini biliyorum. Kerem Bey’in ne istediğini biliyorum. Hakan Bey’in ne istediğini... o da biliyor galiba artık. Siz ne istiyorsunuz? Gerçekten?'],
      [N, 'Levent Bey çayından bir yudum alıyor. Bekliyor. Pencereden Çağlayan’ın betonu görünüyor. Bir martı. Adliyede bile martı var.'],
      [N, 'Bir ay önce bu soruyu kimse sormamıştı. Şimdi herkes soruyor. Deniz sordu. Nermin Hanım sordu. Baban sordu, kendi usulünce. Şimdi bir arabulucu soruyor. Belki cevap bir aydır aynı. Belki bugün değişti.']],
      ipucu: 'Bir arabulucuya söylediğin şey masaya gitmez. Ama arabulucunun masada neyi duyacağını değiştirir.',
      choices: [
        { t: '“Bir daha kimsenin adı sonradan bir listeye eklenmesin. Bunu istiyorum.”', to: 'j2', set: 'levent_liste' },
        { t: '“Bir sabah uyanmak istiyorum, Levent Bey. Alarm çalmadan.”', to: 'j2', set: 'levent_sabah', guven: { yusuf: +1 } },
        { t: '“Haklı olduğumun yazılmasını. Sadece bir cümle.”', to: 'j2', set: 'levent_cumle', guven: { deniz: +1 } }] },

    j2: { set: 'resmi_daire', on: ['levent', 'kerem', 'hakan', 'burcu', 'nermin'], lines: [
      [N, 'Oda dört. Yuvarlak masa. Levent Bey’in çayı. Bu sefer dört sandalye değil, altı. Kerem Sayın, Burcu Hanım ve Hakan Bey.'],
      [N, 'Hakan Bey. Takım elbise, lacivert, kravat sıkı. Gümüş saçlar taranmış. Ama gözlerinin altı mor. Akıllı saati kolunda. Nabzını ölçüyor. Ekranda bir rakam yanıp sönüyor. Yüksek.'],
      [N, 'Hakan Bey kalkıp elini sıkıyor. Bu sefer tek elle. İlk defa tek elle. Vapurdaki kot pantolonlu adam değil, Boğaziçi odasındaki iki elli adam değil. Başka biri.'],
      ['levent', 'Hoş geldiniz. Çay taze. Kerem Bey, bir öneriniz varmış. Buyurun.'],
      ['kerem', 'Müvekkil şirket, dört brüt maaş iyi niyet ödemesini korumaktadır. Buna ek olarak çalışana olumlu bir referans mektubu verilecektir. Gizlilik ve karşılıklı ibra hükümleri saklıdır.'],
      [N, 'Kerem Sayın kâğıdı masaya koyuyor. Altında bir kalem. Mavi. Netra logolu. Üç haftada üçüncü kez bu kalem karşına çıkıyor. Bir kalem bu kadar sadık olmamalı.'],
      ['kerem', 'Ayrıca, kayda geçsin. Muhatabın bir sosyal medya paylaşımı ekran görüntüleriyle elimizdedir. Paylaşım silinmiş olsa da içeriği hakaret ve itibar zedeleme niteliğindedir. Müvekkilim bu konuda haklarını saklı tutar.', 'ifsa'],
      [N, 'Kerem Sayın bir çıktı uzatıyor. Paylaşımın ekran görüntüsü. Gece biri on beş geçe. Yanında senin yeşil çerçeveli fotoğrafın. Nermin Hanım bakmıyor bile. Ama çenesi sıkılıyor.', 'ifsa'],
      ['kerem', 'Ayrıca, kayda geçsin. Muhatabın, ayrılış gününde şirket verisini kişisel adresine aktardığı ve sonradan bu veriyi sildiği bilinmektedir.', 'mail_sil'],
      [N, 'Kerem Sayın bunu söylerken Hakan Bey’e bakmıyor. Hakan Bey de ona bakmıyor. İkisi de masaya bakıyor. Masada çay bardakları ve bir kalem.'],
      [N, 'Hakan Bey’in telefonu titriyor. Bakıyor. Yüzü değişiyor. Kerem Sayın’a gösteriyor. Kerem okuyor. Fısıldıyorlar. Levent Bey çayını karıştırıyor, kaşık bardağın kenarına üç kere çarpıyor.', 'etik_bildir'],
      [N, 'Hakan Bey’in telefonu titriyor. Bakıyor. Yüzü değişiyor. Kerem Sayın’a gösteriyor. Fısıldıyorlar. Bir kelime duyuyorsun: “Amsterdam.”', 'sarp_etik'],
      [N, 'Hakan Bey’in telefonu titriyor. Bakmıyor. Sonra bir daha titriyor. Bakıyor. Yüzünde bir sinir. “IT” diyor Kerem’e, fısıltıyla. “Yine rapor. Pazartesi raporu.”', 'makro_sifre'],
      [N, 'Levent Bey defterine bir şey yazıyor. Görebiliyorsun: “Liste.” Altını bir kere çiziyor. Ayrı oturumda söylediğin tek kelime, şimdi bir arabulucunun defterinde.', 'levent_liste'],
      [N, 'Levent Bey defterine bir şey yazıyor. Görebiliyorsun: “Alarm.” Yanına küçük bir saat çiziyor. Ayrı oturumda söylediğin şey, şimdi bir defterin kenarında bir çizim.', 'levent_sabah'],
      [N, 'Levent Bey defterine bir şey yazıyor. Görebiliyorsun: “Bir cümle.” Altına boş bir satır bırakıyor. O satırı kimin dolduracağını bekliyor.', 'levent_cumle'],
      [N, 'Hakan Bey plastik bardağı masaya koymuş. Makinenin çayı. Senin ısmarladığın. İçmemiş. Ama atmamış da. Bardak önünde, Kerem’in kâğıdının yanında.', 'cay_ismarla'],
      [N, 'Levent Bey’in defterinin köşesinde küçük bir kaktüs. Çiçekli. Kimse sormuyor, kimse bilmiyor. Sen biliyorsun.', 'g10_levent_bilir'],
      [N, 'Levent Bey’in defterinde senin adının yanı boş. Ayrı oturumda ona bir şey anlatamadın. Masada anlatırsın belki.', 'g10_levent_yok'],
      [N, 'Nermin Hanım’ın koridordaki sözü kulağında: Hangi kapıdan çıkacağını sen seçiyorsun. Kalem bir kapı. Kalkmak bir kapı. Kâğıtlar bir kapı.', 'm10_masa'],
      [N, 'Nermin Hanım dosyasını açmıyor. Sana bakıyor. Masanın altından dizine bir kere dokunuyor. İlk söz yine senin.'],
      [N, 'Önünde dört maaş, bir kalem ve bir gizlilik maddesi. Nermin Hanım’ın ince dosyasında Deniz’in duvarındaki yapışkan notların hepsi. Cebinde telefon, telefonunda bir aylık hayat.'],
      [N, 'Kerem Sayın kalemi biraz daha sana itiyor. Bir milim. Bir avukatın bir milimi, bir müvekkilin bir kilometresi.'],
      [N, 'Kapının dışında Eda, plastik sandalyede. Maslak’ta bir kafede ters çevrilmiş bir çay bardağı. Bir de Hakan Bey, karşında, tek elle tokalaşan.']],
      ipucu: 'Elindeki deliller yeterliyse masa döner. Yetmiyorsa, ne söylersen söyle masa Kerem’in olur. Bazen en güçlü hamle masadan kalkmaktır.',
      choices: [
        { t: 'Nermin Hanım’a başını salla: “Koyun. Hepsini.”', to: 'j2r', set: 'masa_delil' },
        { t: 'Kalemi al. Dört maaş. İmzala ve bitir.', to: 'e_imza', set: ['masa_imza', 'son_imza'] },
        { t: '“Kerem Bey, bu masada olmasa da herkes duyacak. Basına, her yere.”', to: 'e_icra', set: ['masa_ifsa', 'son_icra'] },
        { t: 'Ayağa kalk. “Benim bir kafem var. Gerisini Nermin Hanım konuşur.”', to: 'e_kafe', set: ['masa_kafe', 'son_kafe'], if: 'yusuf>=4' }] },

    j2r: { set: 'resmi_daire', route: [['!delil_ilan', 'j3z'], ['delil_iptal', 'j3g'], ['delil_prim', 'j3g'], ['delil_kayit', 'j3g'], ['', 'j3z']] },

    j3g: { set: 'resmi_daire', on: ['nermin', 'kerem', 'hakan', 'levent'], lines: [
      [N, 'Nermin Hanım dosyasını açıyor. İnce dosya. Ama içi dolu. Kâğıtları teker teker masaya diziyor. Yavaş. Bir iskambil oyuncusu gibi.'],
      [N, 'Kâğıtlar koridorda kurduğunuz sırayla çıkıyor. Önce onların cümlesi, sonra o cümleyi yıkan kâğıt. Rakam en sonda bekliyor.', 'g10_sira_tam'],
      [N, 'Koridorda kurduğun sırada rakam en üstteydi. Nermin Hanım o kâğıdı alıp en alta koyuyor. Sessizce.', 'g10_sira_yok'],
      ['nermin', 'Fesih yazısı. “Yeniden yapılanma nedeniyle pozisyonunuz kaldırılmıştır.” İki Kasım. Ve ilan. Aynı pozisyon. Dört Kasım. Görev tanımında “VBA makro bilgisi” yazıyor. Müvekkilimin makrosu. Kaldırılan pozisyon, iki gün sonra, aynı kelimelerle.'],
      ['nermin', 'İptal listesi. Eylülün son haftası kırk bir sözleşme. Otuz sekizi ekimin ilk on gününde iptal. Hepsi aynı ekipten.', 'delil_iptal'],
      ['nermin', 'Eylül maili. Müvekkilim on iki Eylül’de soruyor: “Bunlar prime dahil mi?” Cevap: “Yüz yüze konuşalım.” Gülen yüzle. Yedi hafta sonra müvekkilim çıkarılıyor.', 'delil_soru_maili'],
      ['nermin', 'Prim tablosu. Prim matrahı brüt satıştan. İptaller düşülmemiş. En üst satır.', 'delil_prim'],
      [N, 'Nermin Hanım bir isim söylemiyor. Gerek yok. Herkes en üst satırın kim olduğunu biliyor. Hakan Bey çay bardağını parmaklarının arasında çeviriyor.', 'delil_prim'],
      ['nermin', 'Ve bir kayıt. Yirmi dört dakika. Bir vapurda. “Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm.” Oynatmayacağım. Ama var.', 'delil_kayit'],
      [N, 'Hakan Bey’in yüzünden bir şey geçiyor. Vapur. Kot pantolon. Susamlı simit. Kendi sesini hatırlıyor. Akıllı saatin ekranında rakam yükseliyor.', 'delil_kayit'],
      ['nermin', 'Ayrıca, otuz Kasım gecesi finans onay ekranlarında “talimat veren: hakan.akin” satırı. Tanığımız kapıda.', 'eda_kasim'],
      ['nermin', 'Bir de şunu söyleyeyim. Müvekkilimin adı fesih listesine eylül sonunda, sonradan eklendi. Bunu biliyoruz. Kimin eklediğini de biliyoruz. Kanıtlamak zorunda kalırsak mahkemede kanıtlarız. Burada kanıtlamak zorunda değiliz. Değil mi Burcu Hanım?', 'burcu_nermin'],
      [N, 'Burcu Hanım başını kaldırıyor. Bir an sana bakıyor. Sonra Kerem Sayın’a. Bir şey demiyor. Ama başını eğmiyor da. Bu kadarı yeter.', 'burcu_insan'],
      [N, 'Kerem Sayın ayağa kalkıyor. “Kısa bir ara isteyebilir miyiz?” Levent Bey başını sallıyor. Kerem ve Hakan Bey koridora çıkıyor. Kapı kapanıyor. Burcu Hanım kalıyor. Masada.'],
      [N, 'On dakika. Levent Bey çayları tazeliyor. Nermin Hanım bir nane şekeri açıyor. Burcu Hanım pencereden dışarı bakıyor. Sen Bütçe’yi düşünüyorsun. Pembe, minicik, tek bir çiçek.'],
      [N, 'Kapının dışından sesler geliyor. Hakan Bey’in sesi, alçak. Kerem’in sesi, daha alçak. Bir kelime duyuluyor: “Hollanda.” Bir kelime daha: “Basın.” Sonra bir kelime daha: “Kızım.” Sonra sessizlik.'],
      [N, 'Burcu Hanım masada sana bakmadan konuşuyor, çok alçak sesle, sadece senin duyacağın kadar: “Peçete hâlâ Boğaziçi’nde. Kimse kaldırmadı.” Sonra yine pencereye dönüyor.'],
      [N, 'Kapı açılıyor. Kerem Sayın oturuyor. Hakan Bey oturmuyor. Kapının yanında duruyor. Kerem kâğıdına bakmadan konuşuyor.'],
      ['kerem', 'Müvekkil şirket, işe iade talebinin yerine sekiz brüt maaş ek tazminat ödemeyi kabul etmektedir. Çıkış kodu değişmeyecektir. İhtarname geri çekilmektedir. Gizlilik maddesi... kaldırılmıştır.'],
      [N, 'Gizlilik maddesi kaldırıldı. Kerem Sayın bunu söylerken ilk kez gülümsemiyor. Hakan Bey kapının yanında, elleri cebinde. Telefonu titriyor. Bakmıyor.'],
      [N, 'Hakan Bey’in telefonu bir daha titriyor. Bu sefer bakıyor. Sonra sana bakıyor. Uzun. Sonra konuşuyor, ilk defa bu toplantıda.', 'makro_sifre'],
      ['hakan', 'Hollanda pazartesi raporunu istiyor. İki yıllık. İptaller sayfası dahil. Dosya üç haftadır açılmıyor. Şifre... Şifreyi hatırladın mı acaba?', 'makro_sifre'],
      [N, 'Levent Bey bıyığının altından gülümsüyor. Nermin Hanım nane şekerini çatırdatmayı bırakıyor. Sekiz maaş masada. Bir kalem masada. Bir kaktüs evde, pencerede, çiçek açmış.']],
      ipucu: 'Kazandığın şey bir rakam. Onunla ne yapacağın ise hikâyenin sonu. Ama bazı kapılar ancak yeterince yakın olduğun biri için açılır.',
      choices: [
        { t: '“Kabul. Sekiz maaş, kod dört, ihtar geri. Bir de tutanağa: yeniden yapılanma değildi.”', to: 'e_hak', set: 'son_hak' },
        { t: '“Kabul.” Sonra telefonu çıkar, Deniz’i ara: “Haziran on dört.”', to: 'e_dugun', set: 'son_dugun', if: 'deniz>=4' },
        { t: '“Şifre mi Hakan Bey? Danışmanlık ücretim günlüktür.”', to: 'e_makro', set: 'son_makro', if: 'makro_sifre' },
        { t: '“Kabul. Ve Levent Bey, izninizle kalkıyorum. Bir kafe açılışım var.”', to: 'e_kafe', set: 'son_kafe', if: 'yusuf>=4' }] },

    j3z: { set: 'resmi_daire', on: ['nermin', 'kerem', 'hakan', 'levent'], lines: [
      [N, 'Nermin Hanım dosyasını açıyor. İnce dosya. İçi de ince. Fesih yazısı. Bir de senin hikâyen.'],
      [N, 'Sıra doğru. Ama sırayla dizecek kâğıt az. Nermin Hanım boşlukları senin hikâyenle dolduruyor.', 'g10_sira_tam'],
      [N, 'Nermin Hanım koridordaki karışık sırayı unutmuş gibi yapıyor. Fesih yazısını en üste koyuyor. Başka kâğıt yok zaten.', 'g10_sira_yok'],
      ['nermin', 'Fesih yazısı. “Yeniden yapılanma.” Ve bir ilan. Aynı pozisyon, iki gün sonra.', 'delil_ilan'],
      ['nermin', 'Fesih yazısı. “Yeniden yapılanma.” Ve müvekkilimin anlattıkları. İlanın varlığı. Sözle.', '!delil_ilan'],
      [N, 'Nermin Hanım daha fazla kâğıt çıkarmıyor. Çıkaracak kâğıt yok. Kerem Sayın bunu görüyor. Gülümsemesi geri geliyor, yavaş yavaş, bir sabah güneşi gibi.'],
      ['kerem', 'Saygıdeğer meslektaşım, bu bir işe iade görüşmesi. Bir ilan, bir pozisyonun kaldırılmadığını tek başına göstermez. Ama bu konuda tartışmaya girmeyeceğiz. Teklifimiz dört maaş. Bu teklif bugün geçerli. Yarın değil.', 'delil_ilan'],
      ['kerem', 'Saygıdeğer meslektaşım, elinizde bir fesih yazısı ve bir hikâye var. Hikâyeler mahkemede uzun sürer. Teklifimiz dört maaş. Bu teklif bugün geçerli. Yarın değil.', '!delil_ilan'],
      [N, 'Hakan Bey arkasına yaslanıyor. Akıllı saatindeki rakam düşüyor. Normal. Bir ayın en rahat nabzı. Sana bakıyor. Vapurdaki gibi değil. Boğaziçi odasındaki gibi. Kazanmış birinin bakışı.'],
      [N, 'Hakan Bey’in telefonu titriyor. Bakıyor. Yüzünde bir sinir. “IT” diyor Kerem’e, fısıltıyla. “Pazartesi raporu. Hollanda istiyor. Açılmıyor.” Sonra sana bakıyor. Bir şey soracak gibi. Sormuyor. Gururu yüksek. Ama dosya kapalı.', 'makro_sifre'],
      [N, 'Kapının dışında Eda’nın sesi. Bir güvenlik görevlisiyle konuşuyor: “Tanığım ben, tanık.” Görevli onu oturtuyor. Eda oturuyor ama sesi içeriye kadar geliyor. Tanık olmaya hazır bir dedikoducu, her avukatın en korktuğu şey.'],
      [N, 'Levent Bey çayını karıştırıyor. Kaşık bardağın kenarına üç kere çarpıyor. Üç çarpma, söylenmemiş uzun bir nutuk gibi. Ama Levent Bey bir şey söylemiyor.'],
      [N, 'Nermin Hanım sana dönüyor. Sesini alçaltıyor. “Mahkemeye gidebiliriz” diyor. “İki yıl. Belki kazanırız. Belki kazanmayız. Ya da dört maaşı alırız. Ya da...” Durup sana bakıyor. “Sen bilirsin.”'],
      [N, 'Kalem masada. Mavi. Netra logolu. Kapının dışında Eda. Maslak’ta bir kafe, ters çevrilmiş bir bardak. Evde bir kaktüs, çiçek açmış.']],
      ipucu: 'Elin zayıf. Ama zayıf bir el de bir yere gider. Hangi kapının açık olduğuna bak.',
      choices: [
        { t: 'Kalemi al. Dört maaş. İmzala.', to: 'e_imza', set: 'son_imza' },
        { t: '“Herkes duyacak Kerem Bey. Mahkemede değilse ekranda.”', to: 'e_icra', set: 'son_icra' },
        { t: '“Şifre lazım değil mi Hakan Bey? Danışmanlık ücretim günlüktür.”', to: 'e_makro', set: 'son_makro', if: 'makro_sifre' },
        { t: 'Kalk. “Nermin Hanım, gerisini siz konuşun. Benim bir kafem var.”', to: 'e_kafe', set: 'son_kafe', if: 'yusuf>=4' }] },

    ...sonlar
  }
};
