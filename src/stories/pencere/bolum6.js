import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 6: "Susan Pencere" (aralık)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: sokak/sokak, apartman/apartman, sokak/sihir (ışıklar ya da yapay kar), apartman/gece, kafe/kafe, kafe/disko (yılbaşı), kafe/gece.
// KARAKTERLER: aras, deniz, ege, nermin, husnu, bayram, anne, defne.
// Büyük kararlar: k6_nermin_sorgu / k6_vekalet_sakla (f3: Kâmil Bey’in vekâleti), k6_yb_aras / k6_yb_deniz / k6_yb_ege (f6: yılbaşı gece yarısı).
// Okunan önceki bayraklar: k5_sarki_sat, k5_sarki_tut, k5_deniz_git, k5_deniz_kal, p2_zarf_ver, kafe_kampanya, anne_git.
// Mini oyunlar: g6sira (ayva tatlısı), g6ara (Telve gece yarısından önce).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] }
};

export const bolum6 = {
  start: 'f0',
  gorevler: [
    { id: 'p6_aralik', ad: 'Yılbaşı', alt: 'Yılın son gecesi Telve’de. Ama önce bir mavi dosya açılacak.',
      adimlar: [{ id: 'dosya', ad: 'Ege’nin dosyasını gör' }, { id: 'ayva', ad: 'Ayva tatlısına yardım et' }, { id: 'telve', ad: 'Telve’yi gece yarısına hazırla' }], gerek: 2,
      odul: { guven: { aras: +1 }, not: 'Aras sana biraz daha yakın.' } }],
  onceki: [
    ['Deniz’e Karaköy’ü denemesini söyledin.', 'k5_deniz_git'],
    ['Deniz’den kalmasını istedin.', 'k5_deniz_kal'],
    ['Aras’a şarkıyı satmasını söyledin. Reklam her yerde.', 'k5_sarki_sat'],
    ['Aras’a şarkıyı satmamasını söyledin. Penceresinde “Satılık” yazıyor.', 'k5_sarki_tut'],
    ['Bodrumdaki kolonda tebeşirle işaretlenmiş bir çatlak var; yanında bir tarih ve bir çapa.']],
  nodes: {
    f0: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Yılbaşı gecesi, saat on ikiyi beş geçiyor. Telve’de kimse dans etmiyor.'],
      [N, 'Nermin Hanım masanın başında ayakta duruyor. Paşa ayaklarının dibinde.'],
      [N, '“Başvuruyu ben yaptım” diyor. “Benim. Kimse aramasın.”'],
      [N, 'Kapıda bir adam şapkasını çıkarıyor ve yere bakıyor.']],
      next: 'f1' },

    f1: { set: 'sokak', mood: 'sokak', bolum: 'Bölüm 6 · Susan Pencere', on: ['husnu', 'aras'], lines: [
      [N, 'Aralık. Sokağın başındaki fırının radyosunda banka reklamı çalıyor; Remzi’nin bakkalında da, Telve’nin televizyonunda da. Hüsnü Efendi saymış: günde kırk iki kere.', 'k5_sarki_sat'],
      [N, 'Aralık. Karşı pencerede “Satılık” ilanı sararmış. Kimse aramamış; şerhli bir daireyi kimse almaz.', 'k5_sarki_tut'],
      [N, 'Sabah ipte bir zarf sallanıyor. Hüsnü Efendi’nin kalın halatı ipin yerini almış; mandal yine ortada.'],
      [N, 'Aşağıda kapıcı dairesinin camına bir kâğıt yapıştırılmış: “Kapıcı Hüsnü. Burada.” Fenerbahçe’deki siteyi kimse bir daha anmıyor.', 'p5_husnu_kaldi'],
      [N, 'Zarfın içinde Aras’ın eğik yazısı: “Dedemin kalçasına platin taktılar. Yürüteçle iki adım attı. İlk sözü ‘Nermin’e söyleyin’ oldu. Karşıdan.”'],
      [N, '“Ameliyatı bankanın parası ödedi. Şarkım her yerde. Kendi şarkımı fırında duyuyorum, simit alırken.”', 'k5_sarki_sat'],
      [N, '“Ameliyatı bir kavanoz ödedi. Askıda kahve kavanozu. İçinden bir de zarf çıktı, kimin olduğunu biliyorum. Ona teşekkür edemiyorum.”', 'k5_sarki_tut&p2_zarf_ver'],
      [N, '“Ameliyatı bir kavanoz ödedi. Askıda kahve kavanozu. Mahalle bozuk para bozuk para doldurmuş. Kime teşekkür edeceğimi bilmiyorum.”', 'k5_sarki_tut&!p2_zarf_ver'],
      ['aras', 'Yeni bir işaret. Lamba bir, bir, bir yanarsa: özür demek. Dün gece yaktım. Görmedin galiba.']],
      ipucu: 'Aras bir özür diliyor ama neden olduğunu söylemiyor. Ona nasıl cevap verdiğin, aranızdaki sessizliği belirler.',
      choices: [
        { t: 'Lambanı bir, bir, bir yak.', to: 'f2', set: 'aras_affet', guven: { aras: +1 } },
        { t: 'Zarfın arkasına yaz: “Neden özür?”', to: 'f2', set: 'aras_yuz' },
        { t: 'Perdeyi çek.', to: 'f2', set: 'aras_kirgin', guven: { aras: -1 } }] },

    f2: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Karşıda lamba bir kere uzun yanıyor. Bekle. Sonra Aras pencereyi açıp sana el sallıyor; ilk kez gün ışığında.', 'aras_affet'],
      [N, 'Öğleden sonra ipte cevap var: “Lale’yle bir şarkı daha yaptım. Seni sormadan. Bunun için.”', 'aras_yuz'],
      [N, 'Akşamüstü kapında Aras duruyor. Perdeyi çektiğini görmüş. Elinde iki bardak çay var.', 'aras_kirgin'],
      ['aras', 'Lale’yle on yıl önce bir otobüs durağında öpüşmüştük. Bir kere. Ona hiç şarkı yazmadım. Bunu bilmeni istedim, başkasından duymadan.'],
      ['aras', 'Lale sözleri sana dinletmiş. “Bu şarkının sözü yok” demişsin. Lale bana bunu aynen söyledi, kızmadan.', 'p5_lale_sozsuz'],
      ['aras', 'Lale sözleri sana dinletmiş. Önce bana dinletmesini söylemişsin. Dinletti. Sözleri çıkardık.', 'p5_lale_iyi'],
      [N, 'Aras çay bardağını pervaza koyuyor. Buzdolabının kapağındaki kâğıt kuştan söz etmiyor, ama eli bir an oraya gidiyor.']],
      next: 'f2c' },

    f2c: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Öğleden sonra telefonun çalıyor. Bakımevinden; hemşire telefonu Muammer Bey’e veriyor.'],
      ['muammer', 'Saniye’nin torunu. Bir yılbaşı kartı yazdıracağım sana. Elim kalem tutmuyor, platin taktılar ya.'],
      ['muammer', 'Nermin’in mektubu geldi. Altmış iki yıllık. Postacı bana kendi eliyle verdi. Okudum, ağladım, kimseye söylemedim.', 'mektup_posta'],
      ['muammer', 'Altmış yıl önce bir cevap bekledim. Gelmedi. Şimdi ben yazayım bari. Kalemin var mı?', '!mektup_posta'],
      [N, 'Hattın öbür ucunda bir öksürük, sonra uzun bir sessizlik. Muammer Bey kelimeleri seçiyor.'],
      ['muammer', 'Yaz: “Nermin. Altmış yılda bir kere bile iyi geceler demeden uyumadım.” Gerisini sen düzelt.']],
      ipucu: 'Muammer Bey sana bir cümle emanet ediyor. Nasıl taşıdığın, Nermin Hanım’ın yılbaşı gecesini değiştirir.',
      choices: [
        { t: 'Kartı al, dediklerini kelimesi kelimesine yaz.', to: 'f3', set: 'p6_kart_yaz', guven: { nermin: +1 } },
        { t: '“Bunu ona kendi sesinizle söyleyin. Telefonu ben tutarım.”', to: 'f3', set: 'p6_kart_ses', guven: { aras: +1 } },
        { t: '“Kartı yazarım ama siz verin. Yılbaşında getiririz sizi.”', to: 'f3', set: 'p6_kart_elden' }] },

    f3: { set: 'sokak', mood: 'sokak', on: ['ege'], lines: [
      [N, 'Ege merdivende seni bekliyor. Elinde mavi bir dosya var; yüzü ciddi.'],
      ['ege', 'Tapu kayıtlarını inceledim. Yedi numaranın sahibi Kâmil Bey, daireyi aldığı ay Nermin Hanım’a vekâlet vermiş. Altı yıl önce. Bütün işleri için.'],
      ['ege', 'Yani Nermin Hanım yedi numara adına malik gibi imza atabilir. Belediyeye de. Başvuruyu yapan malik dediler, değil mi?'],
      [N, 'Ege dosyayı sana uzatıyor. Vekâletnamenin altında Nermin Hanım’ın dik, düzgün imzası var.'],
      ['ege', 'Bu akşam Telve’de herkesin önünde sormak istiyorum. Ama önce sana söyledim. O senin komşun, benim değil.'],
      [N, 'Nermin Hanım ikinci katta, Paşa’yı pencerede güneşlendiriyor. Bu binayı kırk bir yıldır kimse onun kadar korumadı.']],
      soru: 'Nermin Hanım’a vekâleti nasıl soracaksın?',
      ipucu: 'Herkesin önünde sorarsan cevap gelir, ama bir şey kırılır. Saklarsan Nermin Hanım’ı korursun, belki yanlış nedenle.',
      choices: [
        { t: '“Bu akşam herkesin önünde soralım.”', to: 'f3a', set: 'k6_nermin_sorgu', delil: 'vekalet', guven: { nermin: -2, ege: +1 }, adim: 'p6_aralik.dosya',
          buyuk: 'Nermin Hanım’ın vekâletini herkesin önünde sordun.' },
        { t: 'Dosyayı kapat. “Bunu kimseye söyleme, Ege. Ben ona kendim sorarım.”', to: 'f3b', set: 'k6_vekalet_sakla', delil: 'vekalet', guven: { nermin: +1 }, adim: 'p6_aralik.dosya',
          buyuk: 'Nermin Hanım’ın vekâletini sakladın.' }] },

    f3a: { set: 'kafe', mood: 'kafe', on: ['nermin', 'ege', 'deniz'], lines: [
      [N, 'Akşam Telve’de Ege dosyayı masaya koyuyor. Nermin Hanım vekâletnameye bakıyor, sonra sana. Gözlüğünü çıkarmıyor.'],
      ['nermin', 'Evet. Kâmil Bey bana vekâlet verdi. Almanya’dan gelemiyor; kirayı ben alırım, aidatı ben öderim. Yedi numarayı altı yıldır ben yönetiyorum.'],
      ['nermin', 'Bunu bana herkesin önünde mi soracaktın, {kh}? Bu binada kırk bir yıl geçirdim; kimse bana bir şeyi herkesin önünde sormadı.'],
      [N, 'Deniz cezveyi bırakıyor. Nermin Hanım ayağa kalkıp Paşa’yı kucağına alıyor ve çıkıyor. Kapının zili arkasından bir kere çalıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Haklısınız.', y: 1, cevap: 'Biliyorum.' }, { t: '(sus)', y: 0 }, { t: 'Neden söylemediniz?', y: -1, cevap: 'Kimse sormadı.' }] }],
      next: 'f3c' },

    f3b: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Akşam Nermin Hanım’ın kapısını çalıyorsun. Paspasta yine “Sil” yazıyor. Kapıyı açınca elindeki dosyayı görüyor.'],
      ['nermin', 'Ege mi buldu? Akıllı çocuk. Saniye severdi onu.'],
      ['nermin', 'Evet. Kâmil Bey bana vekâlet verdi. Yedi numarayı altı yıldır ben yönetiyorum. Senin kiranı ben alıyorum, bilmiyordun.'],
      [N, 'Nermin Hanım dosyayı sana geri veriyor. “Kimseye göstermedin” diyor. “Bunu unutmayacağım.” Sonra kapıyı yavaşça kapatıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Akıllıdır.', y: 1, cevap: 'Çok. Fazla.' }, { t: '(sus)', y: 0 }, { t: 'Doğru mu?', y: -1, cevap: 'Doğru. Gir içeri.' }] }],
      next: 'f3c' },

    f3c: { set: 'apartman', mood: 'apartman', on: ['husnu'], lines: [
      [N, 'Ertesi sabah posta kutunda belediyeden bir zarf var. Hüsnü Efendi merdivende, aynı zarfın bir kopyası elinde, bekliyor.'],
      [N, 'İtiraz kabul edilmiş. Bilirkişi baharda gelecek; o güne kadar tahliye durdu. Zarfın içinde bir de ücret makbuzu var, “ödendi” damgalı.', 'k4_itiraz'],
      [N, 'Tahliye hatırlatması. İtiraz edilmediği için süre işliyor; bilirkişi baharda, ama ocak sonunda elektrik ve su kesilebilir.', 'k4_itiraz_yok'],
      ['husnu', 'Makbuzu kim ödedi, yazmıyor. Bilirkişi zarfı öyle tamamlanmış.', 'p5_para_ver'],
      ['husnu', 'Makbuz Ege Bey’in adına kesilmiş. Şirketin değil, kendi adına.', 'p5_para_ege'],
      ['husnu', 'Kermesin parası yetmiş. Deniz kuruşu kuruşuna saymış, iki lira da artmış.', 'p5_para_kermes'],
      ['husnu', 'Bunu bütün bina bilmeli. Ama Nermin Hanım kapısını açmıyor. Kime söyleyeyim, sen söyle.']],
      ipucu: 'Bir haber var ve kimin ağzından duyulacağı önemli. Kime götürdüğün, bu kışı kimin yanında geçireceğini belirler.',
      choices: [
        { t: 'Zarfı Nermin Hanım’ın kapısının altından it. Önce o bilsin.', to: 'f4', set: 'p6_haber_nermin', guven: { nermin: +1 } },
        { t: 'Zarfın fotoğrafını apartmanın grubuna at.', to: 'f4', set: 'p6_haber_grup' },
        { t: '“Yılbaşı gecesi Telve’de herkese birlikte söyleriz.”', to: 'f4', set: 'p6_haber_yilbasi', guven: { deniz: +1 } }] },

    f4: { set: 'sokak', mood: 'sihir', on: ['husnu', 'deniz'], lines: [
      [N, 'Ertesi gün bir banka ekibi sokağa geliyor. Reklamın devam filmini burada, gerçek ipte çekmek istiyorlar. Bir makine bütün sokağa yapay kar yağdırıyor.', 'k5_sarki_sat'],
      [N, 'Ertesi gün Hüsnü Efendi sokağın iki ucuna yılbaşı ışıkları asıyor. Telve’nin camından fırına kadar sarı ampuller, ipin üstünde bile.', 'k5_sarki_tut'],
      [N, 'Telve’nin kapısındaki mühür plastik bir çelengin arkasında kalmış. Hüsnü Efendi bilerek oraya asmış. Çelengin kurdelesi rüzgârda mührün kırmızı köşesini bir açıp bir kapatıyor.'],
      ['husnu', 'Mührü görmeyen yeni yılı görür. Annemin sözü. Ben uydurdum aslında, ama annem de derdi.'],
      ['deniz', 'Karaköy’e her sabah gidip geliyorum. Kerem’in dükkânı denize bakıyor. Bülent burada yalnız kalıyor, kızıyor bana.', 'k5_deniz_git'],
      ['deniz', 'Kerem bana bir şal örmüş. Kırmızı. Ortağım diyor. Ben ortak değil, komşu diyorum.', 'k5_deniz_kal']],
      next: 'f4c' },

    f4c: { set: 'apartman', mood: 'apartman', on: ['husnu'], lines: [
      [N, 'Öğleden sonra Nermin Hanım’ın kapısı ilk kez kendiliğinden açılıyor. Nermin Hanım eşikte, terlikleriyle; saçı topuzsuz.'],
      ['nermin', 'Paşa yok. Sabahtan beri. On dört yaşında, bir kere bile kaybolmadı.'],
      [N, 'Nermin Hanım’ın sesi titremiyor ama eli kapı kolunu bırakmıyor. Hüsnü Efendi elindeki ampulü bırakıp merdivene koşuyor.'],
      [N, 'Festival sabahı Paşa’yı tenteden sen indirmiştin. Nermin Hanım bunu hatırlıyor; gözü bileğindeki soluk izlere kayıyor.', 'p3_pasa_sen'],
      ['husnu', 'Çatıya bakarım. Sen aşağıya bak, ya da Telve’ye.']],
      ipucu: 'Paşa saklanacak yer arar. Nereye baktığın, Nermin Hanım’ın kapısını ne kadar açık tutacağını belirler.',
      choices: [
        { t: 'Bodruma in. Kedi sıcak yer arar; kazan orada.', to: 'f4d', set: ['p6_pasa_bodrum', 'p6_pasa_sen'], guven: { nermin: +1 } },
        { t: 'Telve’ye koş, Deniz’den bir tabak sardalya iste.', to: 'f4d', set: ['p6_pasa_telve', 'p6_pasa_sen'] },
        { t: 'Nermin Hanım’ın yanında kal. “Gelir. Siz oturun.”', to: 'f4d', set: 'p6_pasa_yaninda' }] },

    f4d: { set: 'mahzen', mood: 'mahzen', on: ['husnu'], lines: [
      [N, 'Bodrumun kapısını aralayınca karanlıkta iki göz parlıyor. Paşa kolonun dibine kıvrılmış; çatlağın altındaki tebeşir çizgisinin üstüne yatmış.', 'p6_pasa_bodrum'],
      [N, 'Tabağı Telve’nin önüne koyuyorsun. Sardalya kokusu sokağa yayılınca bodrumun çatlak camının arkasında bir miyavlama duyuluyor.', 'p6_pasa_telve'],
      [N, 'Nermin Hanım’ın yanında oturuyorsun. Yarım saat sonra Hüsnü Efendi Paşa’yı kucağında getiriyor; kedinin tüyleri beyaz tozlu.', 'p6_pasa_yaninda'],
      [N, 'Paşa’nın tüyleri tebeşir tozuyla beyazlamış. Kolonun dibinde, tozun içinde, küçük bir çapa çizimi silinmiş yarım duruyor.', 'p6_pasa_sen'],
      ['husnu', 'Bodrum kapısı kapalıydı. Kedi nasıl girdi? Biri açıp kapatmış.'],
      [N, 'Nermin Hanım Paşa’yı kucağına alıp yüzünü tüylerine gömüyor. Kimseye teşekkür etmiyor, ama o akşam kapısını kapatmıyor.']],
      next: 'f4b' },

    f4b: { set: 'sokak', mood: 'sokak', on: ['husnu'], lines: [
      [N, 'Üç numaranın ikizleri valizlerini merdivenden indiriyor. Biri sana bakıp utanarak gülümsüyor.', 'k4_itiraz_yok'],
      [N, 'Üç numaranın ikizleri yılbaşı süsü asıyor. “İtiraz sürdükçe kalıyoruz” diyor biri. “Siz başlattınız, teşekkürler.”', 'k4_itiraz'],
      ['husnu', 'İkizlerin babası şirkete sattı daireyi. Kızlar yurtta kalacakmış. Ben onları on yaşından beri tanırım.', 'k4_itiraz_yok'],
      ['husnu', 'Bilirkişi baharda gelecek. O zamana kadar bu bina bizim. Tahmin defterine yazdım: “Kış geçer.”', 'k4_itiraz'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defterini açıyor. Senin satırında “Üç ay” yazıyor, üstü çizilmiş. Yanına yeni bir şey yazmış: “Altı.” O da çizilmiş.'],
      ['husnu', 'Kaç ay kalacağınızı tahmin edemiyorum artık. İyi bir şey bu, değil mi?'],
      [N, 'Bayram Bey kapısının önünde durmuş, ikizlere bakıyor. Şapkasını çıkarıp elinde tutuyor, sanki bir cenazede.'],
      [N, 'Apartmanın grubunda belediyenin zarfının fotoğrafının altında on dört mesaj birikmiş. Nermin Hanım hiçbirine cevap vermemiş.', 'p6_haber_grup']],
      ipucu: 'Hüsnü Efendi bir tahmin istiyor. Cevabın, onun defterinde senin için ne yazacağını belirler.',
      choices: [
        { t: '“Yaz bakalım: bir ömür.”', to: 'f5z', set: 'p6_husnu_omur', guven: { nermin: +1 } },
        { t: '“Bina kalırsa ben de kalırım.”', to: 'f5z', set: 'p6_husnu_bina' }] },

    f5z: { set: 'apartman', mood: 'apartman', on: ['bayram'], lines: [
      [N, 'Akşamüstü Bayram Bey seni merdivende durduruyor. Avucunda pirinç kasalı, eski bir gemi pusulası var; camı çizik ama iğnesi hâlâ kuzeyi buluyor.'],
      ['bayram', 'Bunu ikizlere ver. Gidiyorlar ya. Yollarını bulsunlar.', 'k4_itiraz_yok'],
      ['bayram', 'Bunu ikizlere ver. Kalıyorlar ama sınavları var. Yollarını bulsunlar.', 'k4_itiraz'],
      ['bayram', 'Ben veremem. Benden almasınlar.'],
      [N, 'Pusulayı uzatırken elini çabuk çekiyor. Parmaklarında yine beyaz bir toz var.', 'p5_bodrum_foto'],
      [N, 'Bayram Bey’in paltosunun cebinden senin bodrum kapısına bıraktığın kâğıdın köşesi hâlâ görünüyor. Katlanmış, düzgün.', 'p5_bodrum_not']],
      ipucu: 'Kaptan bir şeyi neden kendisi veremiyor? Ne yaptığın, onun bu binaya borcunu nasıl taşıyacağını değiştirir.',
      choices: [
        { t: 'Pusulayı al, ikizlere “Kaptandan” diye ver.', to: 'f5', set: 'p6_pusula_sen' },
        { t: '“Kendiniz verin, kaptanım. Ben yanınızda dururum.”', to: 'f5', set: 'p6_pusula_kendi', guven: { nermin: +1 } },
        { t: '“Neden sizden almasınlar, kaptanım? Siz onlara ne yaptınız?”', to: 'f5', set: 'p6_pusula_neden' }] },

    f5: { set: 'apartman', mood: 'gece', on: ['defne'], lines: [
      [N, 'Gece kapın çalıyor. Defne, elinde iki sütlü kahve, topuzu dağılmış. Bugün tableti yok.'],
      ['defne', 'Başvuruyu benim yaptırdığımı düşünüyorsun. Ege de düşünüyordu bir ara. Bak.'],
      [N, 'Defne telefonunda bir uçuş kartı gösteriyor: Lizbon-İstanbul, fırtınanın ertesi sabahı. Kalkış 1.40, iniş 8.15.'],
      ['defne', 'Yedi kırkta havadaydım. Fiyat listesini mührün ertesi günü hazırladım. Haberi herkesle aynı anda, kapıdaki mühürden öğrendik. Hesap makineleri incinmez, ama ben incindim.'],
      ['defne', 'Ege’yi seviyorum. O bir pencere çiziyor ve pencerenin öbür ucunda sen varsın. Bunu da bil.']],
      ipucu: 'Defne bir şeyi kanıtladı, bir şeyi itiraf etti. Ona nasıl karşılık verdiğin, onun bu binaya nasıl bakacağını belirler.',
      choices: [
        { t: 'Kahveyi al. “İçeri gel.”', to: 'f5b', set: 'defne_kapi', guven: { ege: +1 } },
        { t: '“Bunu bana neden anlatıyorsun?”', to: 'f5b', set: 'defne_dinle' },
        { t: '“Ege’ye söyle. Bana değil.”', to: 'f5b', set: 'defne_cay', guven: { ege: -1 } }] },

    f5b: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Defne gidince merdivende bir hışırtı duyuyorsun. Ege iki numaranın kapısında yere oturmuş; önünde rulo bir kâğıt, bir makas ve dolanmış bir hediye kurdelesi.'],
      ['ege', 'Bunu paketlemem lazım. Yirmi dakikadır uğraşıyorum. Bina çizerim ama kurdele bağlayamam.'],
      [N, 'Kurdele Ege’nin bileğine dolanmış. Kâğıdın köşesi açılınca çizginin bir kısmı görünüyor: bir pencere, kenarında bir makara.'],
      [N, 'Ege’nin yanında Defne’nin bıraktığı bir sütlü kahve soğuyor; dokunulmamış. Kâğıt bardağın üstüne Defne kendi el yazısıyla “Konuşalım” yazmış.'],
      ['ege', 'Kimin için olduğunu sorma. Ya da sor. Bilmiyorum.']],
      ipucu: 'Ege bir şeyi paketlemeye çalışıyor. Ne yaptığın, yılbaşı gecesi o kâğıdın nasıl açılacağını değiştirir.',
      choices: [
        { t: 'Yere otur, kurdeleyi bileğinden çöz, birlikte bağlayın.', to: 'g6sira', set: 'p6_ege_paket', guven: { ege: +1 } },
        { t: '“Paketleme. Rulo hâliyle ver, öyle daha güzel.”', to: 'g6sira', set: 'p6_ege_rulo' },
        { t: '“Kimin için, Ege?”', to: 'g6sira', set: 'p6_ege_kim' }] },

    g6sira: { set: 'apartman', mood: 'apartman', on: ['anne', 'nermin'], lines: [
      [N, 'Ertesi gün annen Eskişehir’den yine geliyor; bu sefer elinde bir file ayva var.', 'anne_git'],
      [N, 'Yılbaşından bir gün önce annen ve Nermin Hanım senin mutfağında ayva tatlısı yapıyor. Nermin Hanım annene “Nuran” diyor, annen ona “Nermin Abla”.'],
      ['nermin', 'Sırası var bu işin. Sırasız tatlı olmaz. Sen de yardım et, dur bakma.'],
      [N, 'Annen ayvaları soyarken telefonundan Nermin Hanım’a bir gül resmi gösteriyor. Nermin Hanım bu kez gülüyor.', 'p5_anne_gul'],
      [N, 'Annen gruptan çıktığından beri her şeyi Nermin Hanım’a yüz yüze anlatıyor. Nermin Hanım şikâyet etmiyor.', 'p5_anne_cik'],
      [N, 'Nermin Hanım tezgâhın köşesinde Paşa’yı okşuyor. “Sen buldun onu” diyor sana. “Bodrumda.”', 'p6_pasa_bodrum']],
      ipucu: 'Önce soyulur, sonra dizilir, en sonda kısık ateş.',
      oyun: { tur: 'sira', soru: 'Ayva tatlısını sırayla yap.', hata: 3,
        kartlar: ['Ayvaları soy, ikiye böl', 'Çekirdekleri tülbente bağla', 'Ayvaları tencereye diz', 'Üstüne şeker serp', 'Kısık ateşte pişir'],
        sonucMetni: { dogru: 'Nermin Hanım başını sallıyor. “Saniye de böyle yapardı” diyor. “Sırayla.”', yanlis: 'Annen bir ayvayı çevirip yerine koyuyor. “Olsun” diyor. “Tatlı affeder.”' } },
      choices: [
        { t: 'Tatlıyı sırayla yaptın.', to: 'f6a', sonuc: 'dogru', set: 'g6_ayva_dogru', adim: 'p6_aralik.ayva', guven: { nermin: +1 } },
        { t: 'Tatlı biraz karıştı.', to: 'f6a', set: 'g6_ayva_karisik' }] },

    f6a: { set: 'apartman', mood: 'apartman', on: ['nermin', 'anne'], lines: [
      ['nermin', 'Düğün gecesi lokum dağıtmıştım ben. Kendi düğünümde değil, Saniye’ninkinde. Paşa’nın ninesi kucağımdaydı.'],
      ['anne', 'Nermin Abla, Saniye’nin vasiyeti diye bir şey var mı? Bana hiç söylemedi.'],
      [N, 'Nermin Hanım tencerenin kapağını kapatıyor ve bir süre hiçbir şey söylemiyor.'],
      ['nermin', 'Var. Ama onu ben söylemem. O senin anlatman gereken bir şey, Nuran.'],
      [N, 'Annen bakışını kaçırıyor. Tatlının kokusu mutfağı dolduruyor; pencerede karşı binanın sarı lambası yanıyor.']],
      next: 'f6x' },

    f6x: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Yılbaşı akşamı saat dokuzda Telve’de ışıklar bir anda sönüyor. Bülent uzun bir tıslamayla susuyor; plak yarım turda duruyor.'],
      [N, 'Hüsnü Efendi’nin sokağa astığı yılbaşı ampulleri de sönmüş. Bütün sokak karanlık; yalnızca fırının tabelası yanıyor.', 'k5_sarki_tut'],
      [N, 'Banka ekibinin kar makinesi kafenin hattına bağlanmış. Makine sustu, sokak da sustu.', 'k5_sarki_sat'],
      ['deniz', 'Sigorta attı. Pano bodrumda. Bodruma ben inmem, biliyorsun.'],
      [N, 'Kapının önünde misafirler birikmeye başlıyor. İkizlerden biri telefonunun fenerini açmış, Bülent’in üstüne tutuyor.']],
      ipucu: 'Gece yarısına üç saat var. Işığı nasıl getirdiğin, gecenin nasıl başlayacağını belirler.',
      choices: [
        { t: 'Bodruma in, panoyu bul.', to: 'g6ara', set: 'p6_sigorta_sen' },
        { t: '“Mum yakalım. Bu gece Telve mumla açılsın.”', to: 'g6ara', set: 'p6_sigorta_mum', guven: { deniz: +1 } },
        { t: 'Ege’yi ara. Binanın elektrik planı onda.', to: 'g6ara', set: 'p6_sigorta_ege', guven: { ege: +1 } }] },

    g6ara: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Bodrumda panonun kapağını açıyorsun. Şalterin yanına biri tebeşirle küçük bir ok çizmiş; çizen, panoyu senden önce de açmış. Işıklar geri geliyor.', 'p6_sigorta_sen'],
      [N, 'Telve mumlarla aydınlanıyor. Deniz her masaya bir tane koyuyor; ışık gelince de söndürmüyor.', 'p6_sigorta_mum'],
      [N, 'Ege telefonla seni şalterin yerine kadar yürütüyor. “Soldan üçüncü” diyor. Işıklar gelince hatta bir an susuyor, sonra gülüyor.', 'p6_sigorta_ege'],
      [N, 'Sonra Deniz bir liste uzatıyor: tirbuşon, mumlar, plak iğnesi. “Bulamadım” diyor. “Sen bul. Ben bu gece bir şeye karar vereceğim.”']],
      ipucu: 'Telve’de her şeyin bir yeri var. Sadece Deniz’in bildiği yerler.',
      oyun: { tur: 'ara', soru: 'Gece yarısından önce Deniz’in listesi.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Gri sandalyenin üstünde bir tirbuşon. Yanında bakır cezveli bir anahtarlık; Kerem’in.' },
          { yer: 'tabure', ad: 'Kanepe', t: 'Kanepenin üstünde bir kutu mum. Hepsi sarı.' },
          { yer: 'fanus', ad: 'Paşa kılıcı saksısı', t: 'Saksının toprağına bir plak iğnesi saplanmış. Neden orada, kimse bilmiyor.' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', bos: true, t: 'Küçük bir fotoğraf: on bir yıl önce Telve’nin açılışı. Deniz on dokuz yaşında, kaşları yine çatık.' },
          { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Beyaz duvarda bir sıra çivi, her birinde bir cezve. Bir çivi boş; en küçüğünün çivisi.' }],
        sonucMetni: { tamam: 'Tirbuşon, mumlar, plak iğnesi. Deniz listeyi buruşturup cebine koyuyor.', eksik: 'Misafirler geliyor. Liste yarım kalıyor.' } },
      choices: [
        { t: 'Listeyi tamamladın.', to: 'f6', sonuc: 'tamam', set: 'g6_telve_hazir', adim: 'p6_aralik.telve', guven: { deniz: +1 } },
        { t: 'Liste yarım kaldı.', to: 'f6', set: 'g6_telve_eksik' }] },

    f6: { set: 'kafe', mood: 'disko', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'Telve’de plak dönüyor. Bütün apartman burada: ikizler, Hüsnü Efendi, Bayram Bey kapının yanında, Nermin Hanım köşede Paşa’yla.'],
      [N, 'İkizlerden birinin boynunda bir iple asılı pirinç pusula sallanıyor. Bayram Bey her baktığında gözünü kaçırıyor.', 'p6_pusula_sen'],
      [N, 'İkizler pusulayı masanın ortasına koymuşlar. Bayram Bey onlara verirken “Kuzey hep orada” demiş; kızlar bunu gece boyunca birbirine tekrarlıyor.', 'p6_pusula_kendi'],
      [N, 'Hediye zamanı. Ege sana rulo hâlinde bir kâğıt veriyor: Leylak’ın güçlendirme çizimi. Çelik kuşaklar, yeni kolonlar; pencerendeki makara ve ip olduğu gibi korunmuş.'],
      [N, 'Kâğıdın üstünde senin bağladığın kurdele var. Ege düğümü çözerken eli titriyor; “Kimin için olduğunu artık biliyorsun” diyor.', 'p6_ege_paket'],
      [N, '“Kimin için olduğunu sormuştun” diyor Ege. “İşte.”', 'p6_ege_kim'],
      [N, 'Aras avucuna küçük, yeni, sarı bir ahşap mandal bırakıyor. “Her ip iki mandal taşır” diyor. “Biri yıllardır yalnızdı.”'],
      [N, 'Deniz hiçbir şey vermiyor. Yalnızca tahtaya yazdığı şeyi gösteriyor: “Yılın son kahvesi: Senin.”'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defteri göğsüne bastırmış, kasım gecesi yazdığın ismi kimseye göstermiyor; ama gözü Aras’ta.', 'p5_defter_aras'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defteri göğsüne bastırmış, kasım gecesi yazdığın ismi kimseye göstermiyor; ama gözü tezgâhta.', 'p5_defter_deniz'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defteri göğsüne bastırmış, kasım gecesi yazdığın ismi kimseye göstermiyor; ama gözü Ege’nin çiziminde.', 'p5_defter_ege'],
      [N, 'Saat on ikiye beş var. Işıklar kısılıyor. Üçü de bir an sana bakıyor; sonra hepsi başka bir yere.']],
      soru: 'Gece yarısında kimin yanında olacaksın?',
      ipucu: 'Yılın son dakikası bir sözdür. Kimin yanında olduğunu bu sokak bütün kış konuşacak.',
      choices: [
        { t: 'Aras’ın yanına git. Mandalı avucunda tut.', to: 'f6b', set: 'k6_yb_aras', guven: { aras: +1 },
          buyuk: 'Yılbaşı gece yarısını Aras’ın yanında karşıladın.' },
        { t: 'Tezgâhın arkasına geç, Deniz’in yanına.', to: 'f6b', set: 'k6_yb_deniz', guven: { deniz: +1 },
          buyuk: 'Yılbaşı gece yarısını Deniz’in yanında karşıladın.' },
        { t: 'Ege’nin yanında dur, çizimi göğsüne bastır.', to: 'f6b', set: 'k6_yb_ege', guven: { ege: +1 },
          buyuk: 'Yılbaşı gece yarısını Ege’nin yanında karşıladın.' }] },

    f6b: { set: 'kafe', mood: 'disko', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'On, dokuz, sekiz. Aras’ın omzu omzuna değiyor. Sıfırda elini tutuyor; parmakları piyanocu parmakları, uzun ve sıcak.', 'k6_yb_aras'],
      [N, 'On, dokuz, sekiz. Deniz tezgâhın arkasında, iki fincan doldurmuş. Sıfırda fincanını seninkine vuruyor ve yanağını yanağına değdiriyor; bir saniye fazla.', 'k6_yb_deniz'],
      [N, 'On, dokuz, sekiz. Ege çizimin bir ucunu tutuyor, sen öbür ucunu. Sıfırda “Bu bina yaşayacak” diyor. “Ben ölmesine izin vermem.”', 'k6_yb_ege'],
      [N, 'Nermin Hanım kucağındaki kartı açıp kapatıyor. Senin el yazın; ama cümleler Muammer Bey’in.', 'p6_kart_yaz'],
      [N, 'Nermin Hanım’ın telefonu çalıyor. Ekranda bakımevinin numarası. Açıp kulağına götürüyor ve bir dakika hiç konuşmuyor; yalnızca dinliyor.', 'p6_kart_ses'],
      [N, 'Kapı açılıyor; Aras dedesinin tekerlekli sandalyesini içeri itiyor. Muammer Bey kartı Nermin Hanım’ın eline kendisi veriyor.', 'p6_kart_elden'],
      [N, 'Kafede alkışlar, ıslıklar. Hüsnü Efendi defterini açıp kasım gecesi yazılan isimleri sesli okumaya başlıyor; ikizler gülüyor.'],
      [N, 'Deniz belediyenin zarfını tezgâha koyup herkese yüksek sesle okuyor. İkizler bir ağızdan “Yeni yıl, yeni dert!” diye bağırıyor.', 'p6_haber_yilbasi'],
      [N, 'Bir kenarda Nermin Hanım ayağa kalkıyor. Elindeki bardağı masaya bırakıyor ve masanın başına yürüyor.']],
      next: 'f7' },

    f7: { set: 'kafe', mood: 'gece', son: true, on: ['nermin', 'bayram'], lines: [
      ['nermin', 'Bir şey söyleyeceğim. Bu gece. Yılın ilk dakikasında yalan olmasın.'],
      ['nermin', 'Belediyeye başvuruyu ben yaptım. Benim. Kâmil Bey’in vekiliyim, malik adına imzaladım. Bina tehlikedeydi, ben gördüm.'],
      ['nermin', 'Yöneticilikten istifa ediyorum. Kırk bir yıl yeter. Kimse beni aramasın.'],
      [N, 'Kafede kimse kıpırdamıyor. Plak dönmeye devam ediyor ama müzik bitmiş.'],
      [N, 'Nermin Hanım kapıya yürürken bir an duruyor ve Bayram Bey’e bakıyor. Sert, uzun bir bakış. Bayram Bey şapkasını çıkarıyor ve yere bakıyor.'],
      [N, 'Merdivende “Neden sizden almasınlar?” diye sormuştun. Bayram Bey cevap vermemişti. Cevap şimdi yüzünde, ama okuyamıyorsun.', 'p6_pusula_neden'],
      [N, 'Bayram Bey’in paltosunun ucunda, şapkasının sırma çapasında bile beyaz bir toz var.', 'p6_pasa_sen'],
      [N, 'Vekâlet dosyasında Nermin Hanım’ın imzası vardı. Ama belediyedeki memur “malik” demişti, “vekil” değil.', 'delil_vekalet']],
      gelecek: 'Ocak. Gerçek kar, yöneticisiz bir bina, bir piyanonun arka kapağından düşen bir zarf ve karda biri.' }
  }
};
