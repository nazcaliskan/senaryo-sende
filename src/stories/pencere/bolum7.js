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
      [N, 'Ocak. Gerçek kar yağıyor; yokuş buz tutmuş. Bina yöneticisiz bir hafta geçirdi. Merdiven ampulü yanık, kimse değiştirmedi.'],
      [N, 'Annen karanlık basamakta bileğini burkmuş; bir bezle sarıp çay demliyor, şikâyet etmiyor.'],
      ['husnu', 'Bir yönetici lazım. Aidat defteri bende kaldı. Nermin Hanım son sayfaya bir şey yazmış, açamadım.'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defteri uzatıyor. Son sayfada Nermin Hanım’ın dik yazısı: “Bu binada son yalanım.”'],
      ['bayram', 'Ben olmam. Ellerim bu deftere layık değil.']],
      ipucu: 'Bir binanın yöneticisi, bir sonraki toplantıda kimin sesinin duyulacağını belirler.',
      choices: [
        { t: 'Defteri al. “Geçici olarak ben bakarım.”', to: 'h2', set: 'yonetici_sen', guven: { nermin: +1 } },
        { t: '“Bayram Bey, siz kaptansınız. Siz bakın.”', to: 'h2', set: 'yonetici_bayram' },
        { t: '“Nermin Hanım’a geri götürelim.”', to: 'h2', set: 'yonetici_nermin', guven: { nermin: +1 } }] },

    h2: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Bayram Bey başını iki yana sallıyor. “Kaptan gemiyi yönetir” diyor. “Bina gemi değil. Keşke olsaydı.”', 'yonetici_bayram'],
      [N, 'Nermin Hanım’ın kapısını çalıyorsun. Açılmıyor. İçeriden yedi saatin tıkırtısı ve Paşa’nın miyavlaması geliyor.'],
      [N, 'Kapının altından bir kâğıt kayıyor: “Defteri sen tut. Ben yokum.”', 'yonetici_nermin'],
      ['nermin', 'Herkesin önünde sorulan bir soruya herkesin önünde cevap verdim. Şimdi kapımı açmıyorum.', 'k6_nermin_sorgu'],
      ['nermin', 'Dosyayı kimseye göstermedin. Teşekkür ederim. Ama kapımı yine de açmayacağım.', 'k6_vekalet_sakla']],
      ipucu: 'Nermin Hanım kapıyı açmıyor. Ne yaptığın, ona bu binada hâlâ yeri olduğunu gösterir ya da göstermez.',
      choices: [
        { t: 'Kapının önüne bir tabak ayva tatlısı bırak.', to: 'h3', set: 'kapi_yemek', guven: { nermin: +1 } },
        { t: 'Kapının önüne otur, bekle.', to: 'h3', set: 'kapi_bekle' },
        { t: '“Kimi koruyorsunuz, Nermin Hanım?”', to: 'h3', set: 'kapi_koru' }] },

    h3: { set: 'kafe', mood: 'kafe', on: ['defne'], lines: [
      [N, 'Bir saat sonra tabak kapının önünde yok. Kapı aralanmış ve kapanmış; tabak içeride.', 'kapi_yemek'],
      [N, 'Bir saat bekliyorsun. Kapı açılmıyor ama içeride bir saat susuyor; Nermin Hanım onu durdurmuş, dinliyor.', 'kapi_bekle'],
      [N, 'Kapının ardından Nermin Hanım’ın sesi geliyor: “Bir kere daha suçlanmayı kaldıramayacak birini koruyorum. Git şimdi.”', 'kapi_koru'],
      [N, 'Öğleden sonra Telve’de Defne oturuyor. Karda yokuşu yürüyerek çıkmış; çizmeleri ıslak, topuzu dağılmış. Önünde bir sütlü kahve ve bir dosya.'],
      ['defne', 'Ege benden ültimatom istedi; ya proje ya ortaklık. Ben de ona bunu getirdim. Sen de bak.'],
      [N, 'Dosyada fiyat listesi ve bir e-posta zinciri var. Defne haberi emlakçıdan almış; mühürden iki gün sonra, sabah dokuzda.']],
      ipucu: 'Defne bir dosya uzatıyor. Bakmak bir ismi aklar, bakmamak bir şüpheyi korur.',
      choices: [
        { t: 'Dosyayı oku, tarihlerini not al.', to: 'h3b', set: 'liste_bak', delil: 'defne_listesi', adim: 'p7_kar.liste' },
        { t: '“Bunu Ege’ye göster, bana değil.”', to: 'h3b', set: 'liste_ege', guven: { ege: +1 } },
        { t: 'Dosyayı kapat: “Sana inanıyorum.”', to: 'h3b', set: 'liste_yok' }] },

    h3b: { set: 'kafe', mood: 'kafe', on: ['defne'], lines: [
      [N, 'Tarihler açık: fiyat listesi mühürden iki gün sonra hazırlanmış. Şirket haberi herkesle aynı anda, kapıdaki mühürden öğrenmiş.', 'liste_bak'],
      ['defne', 'Gösterdim. İnanmadı. Bana değil, kendine inanmıyor. Bir pencere çiziyor ve pencerenin öbür ucunda biri var.', 'liste_ege'],
      ['defne', 'İnanıyorsun. İlginç. Ben kendime bu kadar inanmazdım.', 'liste_yok'],
      ['defne', 'Babası dün “Ege” dedi. Felçten beri ilk kez. Ege bir haftalığına Lizbon’a dönecek. Belki dönmeyecek.']],
      next: 'h4' },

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
      next: 'g7sira' },

    h4b: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Aras zarfı ceketinin iç cebine koyuyor. “Bakımevinde veririm” diyor. “Dedem piyanosunun başına oturduğunda.”'],
      ['aras', 'Dedem her gece “İyi geceler, Nermin” der. Altmış yıldır. Belki bu sefer bir cevap gelir.']],
      next: 'g7sira' },

    h4c: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Aras notaları piyanonun üstüne koyuyor ve hamalların önünde, yarı sökülmüş bir piyanoda şarkıyı baştan sona çalıyor.'],
      [N, 'Son satırda bir soru işareti var. Şarkı bir soruyla bitiyor; Muammer Bey öyle yazmış. Lale kaydı telefonuna alıyor ve hiçbir şey söylemiyor.']],
      next: 'g7sira' },

    g7sira: { set: 'sokak', mood: 'bahce', on: ['husnu', 'aras', 'ege'], lines: [
      [N, 'Piyano buzlu yokuştan nasıl inecek? Kamyon aşağıda, yokuşun dibinde. Hüsnü Efendi bodrumdan katranlı, kalın bir gemi halatı çıkarıyor.'],
      ['husnu', 'Bu halat Bayram Bey’in. Bir gemiden kalma. Sırasıyla yaparsak piyano da kimse de düşmez.']],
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
      ['ege', 'Babam dün “Ege” dedi. Dört yıldır ilk kez. Lizbon’a bir haftalığına gidiyorum. Belki dönmem. Belki dönerim. Önce bu kartopu.'],
      [N, 'Aras durup sana bakıyor. Elindeki kartopunu kimseye atmıyor.'],
      ['aras', 'Viyana. Bir yıl. Mayıs başı. Sen ne dersin? Gitmeli miyim?']],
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
        { t: 'Anahtarı al. “Bir hafta.”', to: 'g7sohbet', set: 'p7_ege_anahtar', guven: { ege: +1 } },
        { t: '“Anahtarı Hüsnü Efendi’ye bırak.”', to: 'g7sohbet', set: 'p7_ege_husnu' }] },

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
        { t: 'Deniz’le yazıştın.', to: 'h7', sonuc: 'iyi', set: 'g7_deniz_yazdi', adim: 'p7_kar.deniz', guven: { deniz: +1 } },
        { t: 'Deniz’le kısa yazıştın.', to: 'h7', set: 'g7_deniz_kisa' }] },

    h7: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Moda iskelesi. Son vapur kalkmak üzere. Deniz bankta oturuyor; kucağında bir bez çanta, çantanın ağzından çentikli bakır cezvenin kulpu görünüyor.'],
      ['deniz', 'Geldin. Gelmemeni istemiştim. Ya da istememiştim.'],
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
      next: 'h8' },

    h7b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz kalası geçip vapura biniyor. Güvertenin korkuluğundan sana el sallıyor; bir eliyle cezveyi tutuyor.'],
      [N, 'Telefonun titriyor. “Kokladım” yazıyor. “Deniz kokuyor. Ama Telve değil.”']],
      next: 'h8' },

    h7c: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Kalası onunla geçiyorsun. Deniz şaşırıyor, sonra gülüyor. Vapur Karaköy’e giderken güvertede omuz omuza duruyorsunuz.'],
      [N, 'Karaköy’de Kerem’in dükkânının önüne kadar yürüyorsunuz. Deniz anahtarı kilide sokuyor, çeviriyor ve kapıyı açmıyor.'],
      ['deniz', 'Taksi çağır. Dönüyoruz. Bir dükkânın kapısını açabilirim; ama bu gece değil.']],
      next: 'h8' },

    h8: { set: 'sokak', mood: 'gece', son: true, on: ['bayram', 'husnu'], lines: [
      [N, 'Gece yarısı apartmanın önüne vardığında bodrumun kapısı açık. Kapının önünde karda bir adam yatıyor.'],
      [N, 'Bayram Bey. Şapkası bir adım ötede, sırma çapası karın içinde parlıyor. Nefesi var ama yüzü buz gibi.'],
      ['bayram', 'Kolona bakmaya geldim. Kar ağırlık yapar.'],
      ['husnu', 'Ambulans! Kaptanım, gözünü açık tut!'],
      [N, 'Bayram Bey’i kaldırırken iç cebinden bir şey düşüyor: tuzlu suyla kararmış, deri kaplı küçük bir defter. Kapağında bir vapur adı ve bir yıl: 1983.']],
      gelecek: 'Şubat. Bir hastane koridoru, açılmamış bir seyir defteri, on dört şubat için üç davet ve bir bilirkişi raporu.' }
  }
};
