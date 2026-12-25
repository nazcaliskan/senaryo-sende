import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 7: "Piyanodaki Zarf" (ocak)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman/apartman, apartman/gece, kafe/kafe (Telve), sokak/bahce (karlı yokuş), iskele/gece (gece vapuru), sokak/gece.
// KARAKTERLER: nermin, anne, husnu, bayram, defne, aras, ege, deniz, lale (telefonda değil, sahnede).
// Büyük kararlar: k7_zarf_nermin / k7_zarf_muammer / k7_zarf_acik (h4: piyanodaki zarf), k7_deniz_dur / k7_deniz_git / k7_deniz_vapur (h7: gece vapuru).
// Okunan önceki bayraklar: k6_nermin_sorgu, k6_vekalet_sakla, k6_yb_aras, k6_yb_deniz, k6_yb_ege, k5_deniz_git, k5_deniz_kal.
// Mini oyunlar: g7sira (piyanoyu yokuştan indir), g7sohbet (Deniz yazıyor).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] },
  lale: { ad: 'Lale', renk: 0x8a2a4a, sac: 0xb0502a, ek: ['uzun', 'ceket'] }
};

export const bolum7 = {
  start: 'h0',
  gorevler: [
    { id: 'p7_kar', ad: 'Kar', alt: 'Bina yöneticisiz, yokuş buz. Bir piyano yokuştan inecek.',
      adimlar: [{ id: 'liste', ad: 'Defne’nin listesine bak' }, { id: 'piyano', ad: 'Piyanoyu indir' }, { id: 'deniz', ad: 'Deniz’le yazış' }], gerek: 2,
      odul: { guven: { aras: +1 }, not: 'Aras sana biraz daha yakın.' } }],
  onceki: [
    ['Nermin Hanım’ın vekâletini herkesin önünde sordun.', 'k6_nermin_sorgu'],
    ['Nermin Hanım’ın vekâletini sakladın.', 'k6_vekalet_sakla'],
    ['Yılbaşı gece yarısını Aras’ın yanında karşıladın.', 'k6_yb_aras'],
    ['Yılbaşı gece yarısını Deniz’in yanında karşıladın.', 'k6_yb_deniz'],
    ['Yılbaşı gece yarısını Ege’nin yanında karşıladın.', 'k6_yb_ege'],
    ['Nermin Hanım başvuruyu kendisinin yaptığını söyledi ve istifa etti.']],
  nodes: {
    h0: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Bodrumun kapısının önünde karda bir adam yatıyor.'],
      [N, 'Şapkası bir adım ötede. Sırma bir çapa karın içinde parlıyor.'],
      [N, '“Kolona bakmaya geldim” diyor adam, gözlerini açmadan. “Kar ağırlık yapar.”'],
      [N, 'On iki saat önce bir piyano bu yokuştan iniyordu.']],
      next: 'h1' },

    h1: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 7 · Piyanodaki Zarf', on: ['husnu', 'bayram'], lines: [
      [N, 'Ocak. Gerçek kar yağıyor; yokuş buz tutmuş. Bina yöneticisiz bir hafta geçirdi. Merdiven ampulü yanık, kimse değiştirmedi. Posta kutularının üstünde okunmamış ilanlar birikiyor.'],
      [N, 'Annen karanlık basamakta bileğini burkmuş; bir bezle sarıp çay demliyor, şikâyet etmiyor.'],
      ['husnu', 'Bir yönetici lazım. Aidat defteri bende kaldı. Nermin Hanım son sayfaya bir şey yazmış, açamadım.'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defteri uzatıyor. Son sayfada Nermin Hanım’ın dik yazısı: “Bu binada son yalanım.”'],
      ['bayram', 'Ben olmam. Ellerim bu deftere layık değil.'],
      [N, 'Nermin Hanım yılbaşı gecesinden beri yalnızca bir kere dışarı çıkmış: bakımevine, Muammer Bey’in yanına. Dönüşte kimseyle konuşmamış.', 'p6_kart_elden']],
      ipucu: 'Bir binanın yöneticisi, bir sonraki toplantıda kimin sesinin duyulacağını belirler.',
      choices: [
        { t: 'Defteri al. “Geçici olarak ben bakarım.”', to: 'h1b', set: 'yonetici_sen', guven: { nermin: +1 } },
        { t: '“Bayram Bey, siz kaptansınız. Siz bakın.”', to: 'h1b', set: 'yonetici_bayram' },
        { t: '“Nermin Hanım’a geri götürelim.”', to: 'h1b', set: 'yonetici_nermin', guven: { nermin: +1 } }] },

    h1b: { set: 'apartman', mood: 'apartman', on: ['husnu', 'anne'], lines: [
      [N, 'Önce merdiven ampulü. Hüsnü Efendi’nin merdiveni bodrumda, bodrumun kapısı buz tutmuş; kilit dönmüyor.'],
      ['husnu', 'Yöneticinin ilk işi ampuldür. Nermin Hanım kırk bir yıl her ocakta kendisi değiştirdi.', 'yonetici_sen'],
      ['anne', 'Ben tutarım sandalyeyi. Bileğim burkuk ama ellerim sağlam.'],
      [N, 'Annen yeni ampulü Hüsnü Efendi’nin elinden alıp mendiliyle siliyor. “Tozlu ampul az yanar” diyor, kimse sormadan.'],
      [N, 'Annen ampulü Hüsnü Efendi’ye geri veriyor. Hüsnü Efendi tavana bakıp duruyor; boyu yetmiyor.']],
      ipucu: 'Karanlık bir merdiven herkesin derdi. Nasıl çözdüğün, bu binada kimin kimi taşıdığını gösterir.',
      choices: [
        { t: 'Telve’nin uzun taburesini getir, ampulü kendin tak.', to: 'h1c', set: 'p7_ampul_sen', guven: { deniz: +1 } },
        { t: 'Hüsnü Efendi’yi omzuna al, o taksın.', to: 'h1c', set: 'p7_ampul_omuz', guven: { nermin: +1 } },
        { t: 'Annene otur de. Ampulü Ege’ye bırak, boyu uzun.', to: 'h1c', set: 'p7_ampul_ege', guven: { ege: +1 } }] },

    h1c: { set: 'apartman', mood: 'safak', lines: [
      [N, 'Tabure sallanıyor ama ampul yanıyor. Annen aşağıdan alkışlıyor; Hüsnü Efendi “Yönetici ampulü takar” diyor.', 'p7_ampul_sen'],
      [N, 'Hüsnü Efendi omzunda, ampulü vidalarken bir yandan türkü söylüyor. Işık yandığında ikiniz de gülmekten merdivene oturuyorsunuz.', 'p7_ampul_omuz'],
      [N, 'Ege elini uzatıp ampulü takıyor, merdivenden bile çıkmadan. Annen ona bakıp “Hâlâ aynı boy” diyor.', 'p7_ampul_ege'],
      [N, 'Annen sarılı bileğiyle merdivenin başında, yeni ışığın altında bir süre duruyor. “Saniye bu merdivenin ışığını hiç söndürmezdi” diyor.'],
      [N, 'Sabah pencerende yılbaşı gecesinden kalan bir şey var. Mandala yeni, sarı bir ahşap mandal daha takılmış; artık ipte iki mandal yan yana.', 'k6_yb_aras'],
      [N, 'Sabah Telve’nin tahtasında yeni bir yazı var: “Yılın ilk kahvesi: Yine senin.” Deniz camın arkasından sana bakmıyor gibi yapıyor.', 'k6_yb_deniz'],
      [N, 'Sabah kapının altından bir kâğıt kayıyor: yılbaşı çiziminin küçük bir kopyası. Köşesine Ege bir şey yazmış: “Buradan başladık.”', 'k6_yb_ege']],
      ipucu: 'Gece yarısının cevabı sabah geldi. Ne yaptığın, o kişinin bu kışı nasıl geçireceğini belirler.',
      choices: [
        { t: 'Hemen cevap ver: bir not, bir işaret, bir kahve.', to: 'h2', set: 'p7_yb_cevap' },
        { t: 'Bir süre bekle. Gece yarısında olan şey sabah kaçmaz.', to: 'h2', set: 'p7_yb_bekle' }] },

    h2: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Bayram Bey başını iki yana sallıyor. “Kaptan gemiyi yönetir” diyor. “Bina gemi değil. Keşke olsaydı.”', 'yonetici_bayram'],
      [N, 'Nermin Hanım’ın kapısını çalıyorsun. Açılmıyor. İçeriden yedi saatin tıkırtısı ve Paşa’nın miyavlaması geliyor.'],
      [N, 'Kapının altından bir kâğıt kayıyor: “Defteri sen tut. Ben yokum.”', 'yonetici_nermin'],
      ['nermin', 'Herkesin önünde sorulan bir soruya herkesin önünde cevap verdim. Şimdi kapımı açmıyorum.', 'k6_nermin_sorgu'],
      ['nermin', 'Dosyayı kimseye göstermedin. Teşekkür ederim. Ama kapımı yine de açmayacağım.', 'k6_vekalet_sakla'],
      ['nermin', 'Paşa’yı bodrumda sen buldun. Bodruma kim iniyor, onu da sen bulacaksın. Ben bulmak istemiyorum.', 'p6_pasa_bodrum']],
      ipucu: 'Nermin Hanım kapıyı açmıyor. Ne yaptığın, ona bu binada hâlâ yeri olduğunu gösterir ya da göstermez.',
      choices: [
        { t: 'Kapının önüne bir tabak ayva tatlısı bırak.', to: 'h2b', set: 'kapi_yemek', guven: { nermin: +1 } },
        { t: 'Kapının önüne otur, bekle.', to: 'h2b', set: 'kapi_bekle' },
        { t: '“Kimi koruyorsunuz, Nermin Hanım?”', to: 'h2b', set: 'kapi_koru' }] },

    h2b: { set: 'apartman', mood: 'apartman', on: ['husnu'], lines: [
      [N, 'Nermin Hanım’ın kapısının önündeyken kaloriferin borusu üç kere tık ediyor ve susuyor. Beş dakika sonra radyatörler soğumaya başlıyor.'],
      ['husnu', 'Kazan. Bodrumda. Ocakta hep böyle yapar. Nermin Hanım ustayı bir telefonla getirirdi, numara onda.'],
      [N, 'Merdivenden ikizler battaniyelere sarılmış iniyor. Annen mutfakta fırını açmış, kapağını aralık bırakmış.'],
      [N, 'Bayram Bey kapısının önünde, paltosunun yakası kalkık. “Kazan bodrumda” diyor. “Bodruma bugün kimse inmesin, buz var.”'],
      [N, 'Aidat defterinin son sayfasında bir usta adı var, ama numara yok. Nermin Hanım’ın kapısının ardından bir saatin tıkırtısı geliyor.', 'yonetici_sen']],
      ipucu: 'Bina soğuyor. Kime başvurduğun, bu binada sözünün nereye kadar geçtiğini gösterir.',
      choices: [
        { t: 'Kapıyı bir kere daha çal: “Ustanın numarası lazım, Nermin Hanım.”', to: 'h3', set: 'p7_kazan_nermin', guven: { nermin: +1 } },
        { t: 'Ege’yi ara. Kazanı bir mimar da anlar.', to: 'h3', set: 'p7_kazan_ege', guven: { ege: +1 } },
        { t: 'Herkesi Telve’ye topla. Bülent’in buharı sıcak tutar.', to: 'h3', set: 'p7_kazan_telve', guven: { deniz: +1 } }] },

    h3: { set: 'kafe', mood: 'kafe', on: ['defne'], lines: [
      [N, 'Bir saat sonra tabak kapının önünde yok. Kapı aralanmış ve kapanmış; tabak içeride.', 'kapi_yemek'],
      [N, 'Bir saat bekliyorsun. Kapı açılmıyor ama içeride bir saat susuyor; Nermin Hanım onu durdurmuş, dinliyor.', 'kapi_bekle'],
      [N, 'Kapının ardından Nermin Hanım’ın sesi geliyor: “Bir kere daha suçlanmayı kaldıramayacak birini koruyorum. Git şimdi.”', 'kapi_koru'],
      [N, 'Kapının altından bir kâğıt kayıyor; üstünde bir telefon numarası ve “Ali Usta. Salıdan sonra arama” yazıyor. Kazan bir saat sonra yeniden tıkırdıyor.', 'p7_kazan_nermin'],
      [N, 'Ege telefonda seni kazanın başına kadar yürütüyor. Bir vana, bir düğme; radyatörler ısınınca Ege “Lizbon’a gitmeden bir iş yaptım” diyor.', 'p7_kazan_ege'],
      [N, 'Bütün bina iki saat Telve’de oturuyor. Bülent ilk kez kimseyi yakmadan çalışıyor; kazan akşama Hüsnü Efendi’nin tekmesiyle düzeliyor.', 'p7_kazan_telve'],
      [N, 'Öğleye doğru Telve’de Defne oturuyor. Karda yokuşu yürüyerek çıkmış; çizmeleri ıslak, topuzu dağılmış. Önünde bir sütlü kahve ve bir dosya.'],
      ['defne', 'Ege benden ültimatom istedi; ya proje ya ortaklık. Ben de ona bunu getirdim. Sen de bak.'],
      [N, 'Dosyada fiyat listesi ve bir e-posta zinciri var. İlk e-posta mührün asıldığı akşam, gece on birde gönderilmiş.']],
      ipucu: 'Defne bir dosya uzatıyor. Bakmak bir ismi aklar, bakmamak bir şüpheyi korur.',
      choices: [
        { t: 'Dosyayı oku, tarihlerini not al.', to: 'h3b', set: 'liste_bak', delil: 'defne_listesi', adim: 'p7_kar.liste' },
        { t: '“Bunu Ege’ye göster, bana değil.”', to: 'h3b', set: 'liste_ege', guven: { ege: +1 } },
        { t: 'Dosyayı kapat: “Sana inanıyorum.”', to: 'h3b', set: 'liste_yok' }] },

    h3b: { set: 'kafe', mood: 'kafe', on: ['defne'], lines: [
      [N, 'Tarihler açık: şirket haberi herkesle aynı anda, kapıdaki mühürden öğrenmiş. Fiyat listesi ertesi gün hazırlanmış.', 'liste_bak'],
      ['defne', 'Gösterdim. İnanmadı. Bana değil, kendine inanmıyor. Bir pencere çiziyor ve pencerenin öbür ucunda biri var.', 'liste_ege'],
      ['defne', 'İnanıyorsun. İlginç. Ben kendime bu kadar inanmazdım.', 'liste_yok'],
      ['defne', 'Ege bir haftalığına Lizbon’a dönecek, babası için. Belki dönmeyecek.']],
      next: 'h3c' },

    h3c: { set: 'apartman', mood: 'apartman', on: ['bayram'], lines: [
      [N, 'Telve’den dönerken bir numaranın kapısı aralık. Bayram Bey masasının başında oturuyor; önünde deri kaplı, kararmış küçük bir defter açık.'],
      [N, 'Seni görünce defteri kapatıp elini üstüne koyuyor. Masada bir bardak soğumuş çay ve yarım bir simit var; sabahtan beri yememiş. Duvarda çerçeveli eski bir vapur fotoğrafı asılı; camının köşesinde parmak izleri var.'],
      ['bayram', 'Kapı rüzgârdan açıldı, tayfa. Kapat giderken.'],
      [N, 'İkizlerin pusulası masanın kenarında. Kızlar ona geri getirmiş; yanına bir kâğıt koymuşlar: “Kuzey sizde kalsın.”', 'p6_pusula_kendi'],
      [N, 'Defterin kapanmadan önceki sayfasında bir tarih okuyabiliyorsun: fırtına gecesi. Altındaki satırları Bayram Bey’in eli örtüyor.'],
      [N, 'Pervazda bir dürbün, bir şişe limon kolonyası ve açılmış bir tebeşir kutusu duruyor.']],
      ipucu: 'Kaptan bir şey okuyordu. Ne yaptığın, o defterin bir gün kimin eline geçeceğini değiştirebilir.',
      choices: [
        { t: 'Kapıyı kapatma. İçeri gir, çayını tazele.', to: 'h4', set: 'p7_bayram_cay', guven: { nermin: +1 } },
        { t: '“O defterde ne yazıyor, kaptanım?”', to: 'h4', set: 'p7_bayram_defter' },
        { t: 'Kapıyı kapat, yoluna devam et.', to: 'h4', set: 'p7_bayram_kapat' }] },

    h4: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Karşı binada büyük bir taşıma var. Aras dedesinin 1931 yapımı piyanosunu Kadıköy’de, denizi gören yeni bir bakımevine götürüyor.'],
      [N, 'İki hamal piyanoyu duvardan ayırırken arka kapağı açılıyor ve içinden sararmış bir zarf düşüyor. Üstünde mürekkeple, eski bir el yazısı: “Nermin’e. Tam.”'],
      ['aras', 'Dedemin yazısı. Eylül 1965. Bu piyanonun içinde altmış yıl durmuş.'],
      [N, 'Zarfın içinde iki sayfa nota var. Şarkının tamamı; başından sonuna. Senin dört notan son satırda, Muammer Bey’in eliyle yazılmış.'],
      ['lale', 'Bu kaydı yaparsak reklamdan iyi olur. Viyana’dan bir teklif var bu arada, Aras. Film müziği. Bir yıl. Mayıs başı.'],
      [N, 'Aras zarfı sana uzatıyor. “Ben karar veremem” diyor. “Bu zarf ne dedemin ne benim.”']],
      soru: 'Piyanodaki zarf kime gidecek?',
      ipucu: 'Zarf altmış yıldır bekliyor. Kime götürdüğün, iki yaşlı insanın son yıllarını değiştirebilir.',
      choices: [
        { t: 'Zarfı Nermin Hanım’ın kapısına götür.', to: 'h4a', set: 'k7_zarf_nermin', guven: { nermin: +1 },
          buyuk: 'Piyanodaki zarfı Nermin Hanım’a götürdün.' },
        { t: '“Dedene ver, Aras. Kendisi versin.”', to: 'h4b', set: 'k7_zarf_muammer', guven: { aras: +1 },
          buyuk: 'Zarfın Muammer Bey’e gitmesini istedin.' },
        { t: 'Zarfı aç ve notaları Aras’a uzat: “Çal.”', to: 'h4c', set: 'k7_zarf_acik', guven: { aras: +1 },
          buyuk: 'Zarfı açıp şarkının tamamını çaldırdın.' }] },

    h4a: { set: 'apartman', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Nermin Hanım’ın kapısını çalıyorsun. “Muammer’den” diyorsun yalnızca. Kapı açılıyor.'],
      [N, 'Nermin Hanım zarfın üstündeki adını görünce bir eliyle kapının pervazına tutunuyor. Zarfı açmıyor; göğsüne bastırıyor.'],
      ['nermin', 'Altmış bir yıl. Ben de ona bir mektup yazdım, göndermedim. O da yazmış, piyanosunun içine koymuş. İkimiz de korkakmışız.']],
      next: 'h4z' },

    h4b: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Aras zarfı ceketinin iç cebine koyuyor. “Bakımevinde veririm” diyor. “Dedem piyanosunun başına oturduğunda.”'],
      ['aras', 'Dedem her gece “İyi geceler, Nermin” der. Altmış yıldır. Belki bu sefer bir cevap gelir.']],
      next: 'h4z' },

    h4c: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Aras notaları piyanonun üstüne koyuyor ve hamalların önünde, yarı sökülmüş bir piyanoda şarkıyı baştan sona çalıyor.'],
      [N, 'Son satırda bir soru işareti var. Şarkı bir soruyla bitiyor; Muammer Bey öyle yazmış. Lale kaydı telefonuna alıyor ve hiçbir şey söylemiyor.']],
      next: 'h4z' },

    h4z: { set: 'sokak', mood: 'bahce', on: ['lale'], lines: [
      [N, 'Hamallar piyanoyu kapıya kadar sürürken Lale seni merdivenin başında kenara çekiyor. Paltosunun yakasını kaldırmış, sesini alçaltıyor.'],
      ['lale', 'Viyana’daki iş gerçek. Mayıs başı. Aras’a bir kere söyledim, bir daha söylemeyeceğim.'],
      ['lale', 'Sana söylersem sen ona söylersin diye düşündüm. Ya da söylemezsin. Senin kararın.'],
      [N, 'Lale telefonunda teklif mektubunu gösteriyor. İmza yeri boş; son cevap tarihi mart başı.'],
      [N, 'Aşağıda Aras hamallara piyanonun ayaklarını gösteriyor. Bir an yukarı, size bakıyor; Lale telefonu hemen cebine koyuyor.']],
      ipucu: 'Lale bir şeyi sana yükledi. Ne yaptığın, Aras’ın bu teklifi kimden ve nasıl duyacağını belirler.',
      choices: [
        { t: '“Ona ben söylerim. Ama senin yerine değil, yanında.”', to: 'g7sira', set: 'p7_lale_birlikte', guven: { aras: +1 } },
        { t: '“Bu senin işin, Lale. Beni karıştırma.”', to: 'g7sira', set: 'p7_lale_ret' },
        { t: '“Söylemeyeceğim. Kendi duysun, kendi karar versin.”', to: 'g7sira', set: 'p7_lale_sus' }] },

    g7sira: { set: 'sokak', mood: 'bahce', on: ['husnu', 'aras', 'ege'], lines: [
      [N, 'Piyano buzlu yokuştan nasıl inecek? Kamyon aşağıda, yokuşun dibinde. Hüsnü Efendi bodrumdan katranlı, kalın bir gemi halatı çıkarıyor.'],
      ['husnu', 'Bu halat Bayram Bey’in. Bir gemiden kalma. Sırasıyla yaparsak piyano da kimse de düşmez.'],
      [N, 'Bayram Bey bir numaranın penceresinden halatına bakıyor. Aşağı inmiyor; yalnızca bir kere başını sallıyor, izin verir gibi.']],
      ipucu: 'Önce bağla, sonra sar, en son yavaş yavaş.',
      oyun: { tur: 'sira', soru: 'Piyanoyu buzlu yokuştan indir.', hata: 3,
        kartlar: ['Halatı apartmanın kapı demirine bağla', 'Piyanoyu battaniyeye sar', 'İki kişi önden, iki kişi arkadan tut', 'Halatı yavaş yavaş sal', 'Kamyonun rampasına yanaştır'],
        sonucMetni: { dogru: 'Piyano yokuşun dibine kazasız iniyor. Hüsnü Efendi halatı kendi kollarına sarıyor, mutlu.', yanlis: 'Piyano bir an kayıyor, Ege ve Aras aynı anda omuz veriyor. İniyor ama kalbiniz ağzınızda.' } },
      choices: [
        { t: 'Piyanoyu sırayla indirdin.', to: 'h5', sonuc: 'dogru', set: 'halat_herkes', adim: 'p7_kar.piyano' },
        { t: 'Piyano bir an kaydı.', to: 'h5', set: 'halat_ege', guven: { ege: +1 } }] },

    h5: { set: 'sokak', mood: 'bahce', on: ['aras', 'ege'], lines: [
      [N, 'Kamyon gidiyor. Yokuşun dibinde kar yağmaya devam ediyor; biri bir kartopu atıyor. Ege. Aras’ın sırtına.'],
      ['aras', 'Lizbon’dan gelen mimar bana kartopu atıyor. Bu sokak tuhaflaşıyor.'],
      [N, 'Aras yerden kar alıyor. Birkaç dakika içinde ikizler, Hüsnü Efendi ve sen iki takıma ayrılıyorsunuz. Ege bir takımda, Aras öbüründe.'],
      [N, 'Sabah verdiğin cevap bütün sokağa yayılmış. İkizler kartopu atarken birbirlerine kaş göz yapıyor.', 'p7_yb_cevap'],
      ['ege', 'Babam dün “Ege” dedi. Dört yıldır ilk kez. Lizbon’a bir haftalığına gidiyorum. Belki dönmem. Belki dönerim. Önce bu kartopu.'],
      [N, 'Aras durup sana bakıyor. Elindeki kartopunu kimseye atmıyor.'],
      ['aras', 'Viyana. Bir yıl. Mayıs başı. Sen ne dersin? Gitmeli miyim?'],
      [N, 'Lale’yle merdivende konuştuğunuzu biliyor. Gözü Lale’nin taksisinin gittiği yokuşta.', 'p7_lale_birlikte']],
      ipucu: 'Aras sana soruyor. Cevabın, mayısta karşı pencerenin ışığının yanıp yanmayacağını belirler.',
      choices: [
        { t: '“Git. Bir yıl. Ben buradayım.”', to: 'h5b', set: 'viyana_git' },
        { t: '“Gitme.”', to: 'h5b', set: 'viyana_kal', guven: { aras: +1 } },
        { t: '“Önce sen ne istiyorsun, onu söyle.”', to: 'h5b', set: 'viyana_konus', guven: { aras: +1 } }] },

    h5b: { set: 'sokak', mood: 'gece', on: ['ege'], lines: [
      [N, 'Aras bir şey demiyor. Kartopunu avucunda eritiyor, sonra arkasını dönüp karşı binaya yürüyor.', 'viyana_git'],
      [N, 'Aras sana uzun uzun bakıyor. “Gitme dedin” diyor. “Bunu bir yere yazacağım.”', 'viyana_kal'],
      [N, 'Aras gülüyor. “Ne istediğimi bilseydim on yedi yıl aynı şarkıyı çalar mıydım?” diyor.', 'viyana_konus'],
      [N, 'Akşam iki numaranın kapısında bir bavul duruyor. Ege ceketini giymiş, elinde bir zarf.'],
      ['ege', 'Lizbon’a gidiyorum. Bir hafta. Babam bir kelime daha söyleyebilsin diye. Dönersem projeyi bitireceğim.'],
      ['ege', 'Mektuplarımı okudun. Hiçbir şey sormadın. Bu bana dört yıldan daha uzun geldi.', 'k4_mektup_ac'],
      ['ege', 'Mektuplarımı bana geri verdin. Hâlâ duruyorlar. Belki bir gün birini sen açarsın.', 'k4_mektup_ege'],
      ['ege', 'Yılbaşı gecesi çizimi göğsüne bastırmıştın. Onu yanıma alıyorum. Kopyası sende kalsın.', 'k6_yb_ege'],
      [N, 'Ege zarfı uzatıyor. İçinde iki numaranın yedek anahtarı var.']],
      ipucu: 'Ege bir anahtar bırakıyor. Almak, dönmesini beklemek demek olabilir.',
      choices: [
        { t: 'Anahtarı al. “Bir hafta.”', to: 'h5c', set: 'p7_ege_anahtar', guven: { ege: +1 } },
        { t: '“Anahtarı Hüsnü Efendi’ye bırak.”', to: 'h5c', set: 'p7_ege_husnu' }] },

    h5c: { set: 'sokak', mood: 'bahce', on: ['husnu'], lines: [
      [N, 'Ege’nin taksisi yokuşun dibinde kayboluyor. Apartmanın önünde ikizler bir kardan adam yapmış; burnu havuç, kolları Hüsnü Efendi’nin eski süpürgesi.'],
      [N, 'Kardan adamın boynu çıplak, başı açık. İkizler sana bakıyor; kendi atkılarını çoktan valize koymuşlar.'],
      [N, 'İkizlerden biri kardan adamın göğsüne düğme yerine üç kestane dizmiş. Öbürü kardan adama “Kaptan” adını koymuş.'],
      ['husnu', 'Bodrumun önünde duruyor bu adam. Bekçi gibi. Bir atkısı olsa fena olmaz.'],
      [N, 'Rüzgâr yokuştan karı savuruyor. Kendi atkın boynunda; yünlü, uzun, babaanneninkiydi.']],
      ipucu: 'Bir kardan adam ne işe yarar? Bazen bir gece sonra anlaşılır.',
      choices: [
        { t: 'Atkını çöz, kardan adamın boynuna sar.', to: 'g7sohbet', set: 'p7_kardan_atki' },
        { t: 'Hüsnü Efendi’nin bir şapkasını getir, kardan adama tak.', to: 'g7sohbet', set: 'p7_kardan_sapka', guven: { nermin: +1 } },
        { t: 'Kardan adamın havucunu çek, ikizlerin arkasından at.', to: 'g7sohbet', set: 'p7_kardan_havuc' }] },

    g7sohbet: { set: 'apartman', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece telefonun titriyor. Deniz yazıyor.']],
      ipucu: 'Deniz bu gece bir karar vermiş. Ne yazdığın, onun kararını değiştirmeyebilir; ama ona nasıl gideceğini değiştirir.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'kerem bir ay bedava verdi dükkânı. yarın sabah taşınıyorum. deneme'],
        ['deniz', 'babaannemin cezvesini götürüyorum. bülent kalıyor. bülenti sen besle'],
        { secenek: [
          { t: 'Bülent’i ben beslerim. Ama sen de dön.', y: 1, cevap: [['deniz', 'bakarız'], ['deniz', 'yamuk R yazmayı unutma tahtaya']] },
          { t: 'Neden bu gece?', y: 0, cevap: [['deniz', 'yarın gidersem kalırım. bu gece gitmem lazım']] },
          { t: 'Git o zaman.', y: -1, cevap: [['deniz', 'gidiyorum zaten']] }] },
        ['deniz', 'son vapur on bir buçukta. moda iskelesi'],
        { secenek: [
          { t: 'Geliyorum.', y: 1, cevap: [['deniz', 'gelme. ya da gel. bilmiyorum']] },
          { t: 'İyi yolculuklar.', y: 0 }] }],
        sonucMetni: { iyi: 'Deniz’in son mesajı: “bilmiyorum.” Saat on bir.', orta: 'Deniz çevrimdışı oluyor. Saat on bir.', kotu: 'Deniz mesajı okuyor, cevap yazmıyor.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'h6b', sonuc: 'iyi', set: 'g7_deniz_yazdi', adim: 'p7_kar.deniz', guven: { deniz: +1 } },
        { t: 'Deniz’le kısa yazıştın.', to: 'h6b', set: 'g7_deniz_kisa' }] },

    h6b: { set: 'kafe', mood: 'gece', lines: [
      [N, 'İskeleye inerken Telve’nin önünden geçiyorsun. Kepenk yarıya kadar inik; içeriden Bülent’in uzun, öfkeli tıslaması geliyor.'],
      [N, 'Kepengin altından eğilip giriyorsun. Tezgâhta Deniz’in bir notu: “Bülent’in suyu her akşam değişir. Değişmezse kızar. Kızınca tıslar. D.”'],
      [N, 'Tezgâhta Deniz’in bıraktığı anahtarlar da var: Telve’nin yedek anahtarı ve yanında küçük bir kâğıt, “Kepengi sen kapat.”'],
      [N, 'Bülent’in buhar borusundan bir damla düşüyor, bir damla daha. Saat on bir buçuğa yirmi beş var.']],
      ipucu: 'Deniz bir şeyi sana bıraktı. Ne yaptığın, iskelede ona ilk ne söyleyeceğini belirler.',
      choices: [
        { t: 'Suyu değiştir, Bülent’i sustur. Sonra koş.', to: 'h7', set: 'p7_bulent_su', guven: { deniz: +1 } },
        { t: 'Fişini çek. Bülent bu gece dinlensin, yarın Deniz’le birlikte barışırsınız.', to: 'h7', set: 'p7_bulent_fis' },
        { t: 'Bülent’in tıslamasını telefonuna kaydet, Deniz’e gönder. Bırakıp gittiği şeyi duysun.', to: 'h7', set: 'p7_bulent_kayit' }] },

    h7: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Moda iskelesi. Son vapur kalkmak üzere. Deniz bankta oturuyor; kucağında bir bez çanta, çantanın ağzından çentikli bakır cezvenin kulpu görünüyor.'],
      ['deniz', 'Geldin. Gelmemeni istemiştim. Ya da istememiştim.'],
      ['deniz', 'Bülent’in suyunu değiştirmişsin. Kokusundan anladım, ellerin kireç kokuyor.', 'p7_bulent_su'],
      ['deniz', 'Bülent’in sesini gönderdin. Vapurda dinleyip ağlayacaktım. Sonra sen geldin.', 'p7_bulent_kayit'],
      [N, 'Kasımda ona “kal” demiştin. Anahtarlığı kahve çekirdeklerinin arkasına saklamıştı. Şimdi o anahtarlık parmağında.', 'k5_deniz_kal'],
      ['deniz', 'On bir yıl bu sokakta kaldım. Herkes gitti, ben kaldım. Aras kaldı ama hep gitmek istedi. Ege gitti, geri geldi. Bir kere ben gideyim.'],
      [N, 'Vapurun düdüğü çalıyor. Kaptan kalası çekmek için işaret veriyor. Deniz ayağa kalkıp çantasını omzuna alıyor.'],
      ['deniz', 'Bir şey söyleyeceksen şimdi.']],
      soru: 'Deniz’e ne diyorsun?',
      ipucu: 'Durdurursan kalır ama belki kırgın. Bırakırsan gider ama belki döner. Birlikte gidersen başka bir şey olur.',
      choices: [
        { t: '“Gitme. Kal.”', to: 'h7a', set: 'k7_deniz_dur', guven: { deniz: +1 },
          buyuk: 'Deniz’i vapura binmekten alıkoydun.' },
        { t: '“Git. Kokla. Sonra anlat.”', to: 'h7b', set: 'k7_deniz_git',
          buyuk: 'Deniz’in gitmesine izin verdin.' },
        { t: 'Kalası onunla birlikte geç.', to: 'h7c', set: 'k7_deniz_vapur', guven: { deniz: +1 },
          buyuk: 'Son vapura Deniz’le birlikte bindin.' }] },

    h7a: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz kalasın başında duruyor. Vapur bekliyor; kaptan sabırsızca düdüğü bir kez daha çalıyor.'],
      [N, 'Deniz çantayı omzundan indiriyor. “Bir kere” diyor. “Bir kere biri bana kal dedi.” Vapur onsuz kalkıyor.']],
      next: 'h7d' },

    h7b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz kalası geçip vapura biniyor. Güvertenin korkuluğundan sana el sallıyor; bir eliyle cezveyi tutuyor.'],
      [N, 'Telefonun titriyor. “Kokladım” yazıyor. “Deniz kokuyor. Ama Telve değil.”']],
      next: 'h7d' },

    h7c: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Kalası onunla geçiyorsun. Deniz şaşırıyor, sonra gülüyor. Vapur Karaköy’e giderken güvertede omuz omuza duruyorsunuz.'],
      [N, 'Karaköy’de Kerem’in dükkânının önüne kadar yürüyorsunuz. Deniz anahtarı kilide sokuyor, çeviriyor ve kapıyı açmıyor.'],
      ['deniz', 'Taksi çağır. Dönüyoruz. Bir dükkânın kapısını açabilirim; ama bu gece değil.']],
      next: 'h7d' },

    h7d: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Yokuşu çıkarken telefonun çalıyor. Nermin Hanım. Bir haftadır kimseyle konuşmayan Nermin Hanım.'],
      ['nermin', 'Penceredeyim. Bir saattir bakıyorum. Kaptan bodruma indi, çıkmadı. Bodrumun ışığı da söndü.'],
      ['nermin', 'Ben inemem. Merdivende bir kere daha düşersem kimse kaldırmaz beni. Sen neredesin?'],
      [N, 'İkinci katın penceresinde Nermin Hanım’ın silueti görünüyor; Paşa kucağında. Bodrumun penceresi karanlık.'],
      [N, 'Nermin Hanım kapısını yine açmış. Pencereden bakarken sesi bir hafta öncesinden yumuşak.', 'kapi_yemek']],
      ipucu: 'Nermin Hanım kimseyi aramazdı. Ne yaptığın, bu gecenin nasıl biteceğini değiştirmez; ama kimin yanında biteceğini değiştirir.',
      choices: [
        { t: 'Telefonu kapatmadan koş.', to: 'h8', set: 'p7_kos', guven: { nermin: +1 } },
        { t: 'Hüsnü Efendi’yi ara, onu da uykusundan kaldır; feneri onda.', to: 'h8', set: 'p7_husnu_kaldir' },
        { t: '“Neden bir saattir bakıyorsunuz, Nermin Hanım?”', to: 'h8', set: 'p7_nermin_neden' }] },

    h8: { set: 'sokak', mood: 'gece', son: true, on: ['bayram', 'husnu'], lines: [
      [N, 'Gece yarısı apartmanın önüne vardığında bodrumun kapısı açık. Kapının önünde karda bir adam yatıyor.'],
      [N, 'Telefon hâlâ kulağında. Nermin Hanım’ın nefesini duyuyorsun; “Gördün mü?” diyor yalnızca.', 'p7_kos'],
      [N, 'Hüsnü Efendi pijamasının üstüne paltosunu geçirip senden önce kapıya varmış. Elinde fener, eli titriyor.', 'p7_husnu_kaldir'],
      [N, 'Nermin Hanım cevap vermemişti. “Çünkü bu binada kaptana benden başka bakan yok” demiş, telefonu kapatmıştı.', 'p7_nermin_neden'],
      [N, 'Bayram Bey. Şapkası bir adım ötede, sırma çapası karın içinde parlıyor. Nefesi var ama yüzü buz gibi.'],
      ['bayram', 'Kolona bakmaya geldim. Kar ağırlık yapar.'],
      ['husnu', 'Ambulans! Kaptanım, gözünü açık tut!'],
      [N, 'Kardan adamın boynundaki atkıyı çekip Bayram Bey’in boynuna sarıyorsun. Babaannenin atkısı karla ıslanmış ama hâlâ sıcak.', 'p7_kardan_atki'],
      [N, 'Kardan adamın şapkasını hiç düşünmeden çekip Bayram Bey’in başına geçiriyorsun. Hüsnü Efendi’nin şapkası kaptanın kulaklarına kadar iniyor.', 'p7_kardan_sapka'],
      [N, 'Merdiven ampulü yanıyor; ambulansın sedyesi karanlıkta tökezlemeden iniyor.', 'p7_ampul_sen'],
      [N, 'Hüsnü Efendi’nin omzunda taktığınız ampul yanıyor; ambulansın sedyesi karanlıkta tökezlemeden iniyor.', 'p7_ampul_omuz'],
      [N, 'Telve’nin kepengi yarıya kadar inik; içeriden Bülent’in alçak, sakin uğultusu geliyor. Suyunu değiştirdiğin için susmuş.', 'p7_bulent_su'],
      [N, 'Kazan bodrumda tıkırdıyor. Bina sıcak; Bayram Bey’i o sıcaklığa, içeri taşıyorsunuz.', 'p7_kazan_nermin'],
      [N, 'Öğleden sonra çayını tazelediğin adam bu. Pervazındaki tebeşir kutusu aklına geliyor.', 'p7_bayram_cay'],
      [N, 'Yılbaşı gecesinin cevabını hâlâ vermedin. Bekleyen biri bu gece de bekledi.', 'p7_yb_bekle'],
      [N, 'Defteri sormuştun. Bayram Bey cevap vermemişti; şimdi defter karın içinde, elinin yanında.', 'p7_bayram_defter'],
      [N, 'Bayram Bey’i kaldırırken iç cebinden bir şey düşüyor: tuzlu suyla kararmış, deri kaplı küçük bir defter. Kapağında bir vapur adı ve bir yıl: 1983.']],
      gelecek: 'Şubat. Bir hastane koridoru, açılmamış bir seyir defteri, on dört şubat için üç davet ve bir bilirkişi raporu.' }
  }
};
