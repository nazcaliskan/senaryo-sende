import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 9: "Kavanozun Dibi"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k9_tolga_sans / k9_tolga_selma / k9_tolga_birlikte (if k7_tolga_kabul)   Tolga itiraf edince
//   k9_cem_ret / k9_cem_kayit / k9_cem_kabul                                  Cem Parlak'ın "pazartesi sus" teklifi
// Ayrıca 10. bölümde okunan küçük kararlar: kose_evet / kose_belki / kose_hayir (Arda'nın stüdyosu),
//   sunum_sen / sunum_defne / sunum_birlikte, kapanis_kus / kapanis_kum / kapanis_bardak.
// Önceki bölümlerden okunanlar: delil_kanarya, k8_gercek_ver, k8_gece_*, k7_tolga_*, k6_kupa_tolga, k7_mektup_*, k1_anne_dogru.
// Delil: cem_kaydi (yalnızca k9_cem_kayit).
// Mini oyunlar: g9ara annenin ofis teftişi (ara) · h6 süreli karar.
// Genişletme (2026-12, yalnızca bayrak, güven değişmez): h1d Defne'nin eczane kararı (g9_defne_kendin / _baba -> h6) ·
//   h3e babanın kuşları, 7. bölümün mektup kararına göre (g9_baba_imza / _isimsiz -> h6) · h4c Parlak'tan çiçek
//   (g9_cicek_cop / _nurten -> h5: Cem öğlen olanı biliyor) · h3f yazıcı misafirden basıyor (g9_yazici_bak / _iptal -> h4b).

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Kanarya tuzağını kurdun. Parlak’ın son karesi C çıktı: yalnızca Tolga’ya verilen kare.', 'k8_tuzak_kur'],
    ['Tuzak kurmadın. Parlak sizin gerçek son karenizi gösterdi; nereden gittiği belli değil.', 'k8_tuzak_yok'],
    ['Gerçek son kareyi Tolga’ya sen verdin.', 'k8_gercek_ver'],
    ['Yirmi beşinci yıl gecesini Kaan’la geçirdin.', 'k8_gece_kaan'],
    ['Yirmi beşinci yıl gecesini Arda’yla, afişin altında geçirdin.', 'k8_gece_arda'],
    ['Yirmi beşinci yıl gecesini Defne ve Nurten Abla’yla, ekiple geçirdin.', 'k8_gece_ekip']],
  gorevler: [
    { id: 'i9_dip', ad: 'Kavanozun dibi', alt: 'Final pazartesi saat on birde. Bu hafta herkes bir şey söyleyecek.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’nın kâğıdını dinle' }, { id: 'teftis', ad: 'Annenin teftişini geç' }, { id: 'tolga', ad: 'Tolga’yı dinle' }, { id: 'cem', ad: 'Cem Parlak’a cevap ver' }], gerek: 3,
      odul: { not: 'Herkes bir şey söyledi. Pazartesi sıra sende.' } }],
  nodes: {
    g9soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Kavanozun en dibinden, bir kolun dirseğe kadar girdiği yerden sararmış bir kâğıt çıkıyor. Üstünde eski bir çay halkası var.'],
      [N, 'Kâğıtta üç kelime yazıyor. Ofisteki herkes bu üç kelimeyi tanıyor.']],
      next: 'h0' },

    h0: { set: 'ofis', bolum: 'Bölüm 9 · Kavanozun Dibi', on: ['selma', 'nurten', 'tolga'], lines: [
      [N, 'Salı sabahı kavanoz okuması. Selma Hanım bu sefer kâğıtları üstten almıyor; kolunu dirseğe kadar sokup en dipten bir tane çekiyor.'],
      [N, 'Kâğıdı açıp okuyor: “Bir bardak yeter.” Tolga’nın plaketindeki, on bir yıl önce ödül alan cümle.'],
      [N, 'El yazısı Tolga’nın değil. Yuvarlak, eğik, her “r”nin ucu kıvrık. Nurten Abla’nın el yazısı. Altında bir tarih: 2015.'],
      ['nurten', 'Ben atmıştım. Kimse okumadı sandım. Kimse okumayacak yazıyordu ya.'],
      [N, 'Herkes Tolga’ya bakıyor. Tolga kupasını ilk kez kulpundan tutuyor; yapıştırılmış kulp, sanki kopacakmış gibi.'],
      [N, 'Selma Hanım kâğıdı katlayıp Nurten Abla’ya veriyor. “Bu senin” diyor. Başka bir şey demiyor.']],
      ipucu: 'Nurten Abla on bir yıl sonra bir şeyi geri aldı. Onun yanında nasıl durduğun, pazartesi yanında kimin duracağını da belirler.',
      choices: [
        { t: 'Nurten Abla’nın yanına git, omzuna dokun.', to: 'h0b', set: 'nurten_teselli', adim: 'i9_dip.nurten' },
        { t: '“Tolga Abi, bu cümleyi nereden buldun?”', to: 'h0b', set: 'nurten_ortaya' },
        { t: 'Bir şey deme. Tolga’nın yüzüne bak.', to: 'h0b', set: 'nurten_sus', adim: 'i9_dip.nurten' }] },

    h0b: { set: 'ofis', on: ['nurten', 'tolga', 'selma'], lines: [
      [N, 'Nurten Abla elini elinin üstüne koyuyor. “Ben bir şey demiyorum” diyor. Sonra ilk kez gerçekten bir şey demiyor.', 'nurten_teselli'],
      [N, 'Tolga sana bakıyor. “Kavanozdan” diyor. “Herkes kavanozdan alır çırak. Kural bu değil mi?” Kimse cevap vermiyor.', 'nurten_ortaya'],
      [N, 'Tolga senin baktığını görüyor. Gözlerini kaçırmıyor; on yıldır bu bakışı bekliyormuş gibi.', 'nurten_sus'],
      [N, 'Selma Hanım odasına dönerken seni, Defne’yi ve Nurten Abla’yı başıyla çağırıyor.']],
      next: 'h1' },

    h1: { set: 'ofis', on: ['selma', 'defne', 'nurten'], lines: [
      [N, 'Selma Hanım’ın odasında kapı kapalı. Masada Defne’nin telefonu duruyor, ekranında Ozan’ın yolladığı fotoğraf.'],
      ['selma', 'C. Yalnızca Tolga’ya verildi. Bunu Nurten de biliyor, Defne de, sen de. Ben de artık biliyorum.', 'delil_kanarya'],
      ['selma', 'Parlak bizim gerçek son karemizi göstermiş. Kimden çıktı, bilmiyoruz. Elimizde bir kupa, bir saat, bir yazıcı var. Yeterli mi, bilmiyorum.', '!delil_kanarya'],
      [N, 'Selma Hanım bir an sana bakıyor. Son karenin Parlak’a nasıl gittiğini o bilmiyor. Sen biliyorsun.', 'k8_gercek_ver'],
      ['selma', 'Pazartesi saat on birde Feride Hanım burada olacak. Cem Parlak da gelecek; iki ajansı aynı masada görmek istiyor. Sunumu kim yapacak?'],
      [N, 'Defne sana bakıyor. Bir sunumu iki kişi yapabilir, ama bir cümleyle başlar.']],
      ipucu: 'Pazartesi kimin ağzından ilk cümle çıkacak? Bu, kadronun kime gideceğini de etkileyebilir.',
      choices: [
        { t: '“Ben yaparım.”', to: 'h1b', set: 'sunum_sen' },
        { t: '“Defne yapsın. Kanaryayı o buldu.”', to: 'h1b', set: 'sunum_defne', guven: { defne: +1 } },
        { t: '“Birlikte yaparız.”', to: 'h1b', set: 'sunum_birlikte', guven: { defne: +1 } }] },

    h1b: { set: 'ofis', on: ['selma', 'defne'], lines: [
      [N, 'Selma Hanım başını sallıyor. Defne bir şey demiyor, yalnızca bir yapışkan notu alıp sana veriyor. Üstünde “İlk cümleni yaz” yazıyor.', 'sunum_sen'],
      [N, 'Defne şaşırıyor. “Ben mi?” diyor. Sonra kendini toparlıyor. “Tamam. Ama sen yanımda dur.”', 'sunum_defne'],
      [N, 'Selma Hanım gülümsüyor. “Kavanoz iki kişiyle kurulmuştu” diyor. “Nurten’le ben.” Nurten Abla burnunu çekiyor.', 'sunum_birlikte'],
      [N, 'Selma Hanım masasındaki kalemlikten Kaan’ın kırmızı kalemini alıp bir an çeviriyor, sonra geri koyuyor.'],
      [N, 'Telefonun titriyor. Arda: “Dükkânın boyası kurudu. Gelir misin?”']],
      next: 'h1d' },

    // Ek sahne (yan karakter): Defne'nin eczane kararı. Karşılığı h6'da, cumartesi gecesi.
    h1d: { set: 'ofis', on: ['defne'], soru: 'Defne’ye ne diyeceksin?', lines: [
      [N, 'Çay ocağında Defne termosunu dolduruyor. Elinde telefon; ekranda babasından bir mesaj: “Pazartesi akşamı eczaneye gel. Konuşalım.”'],
      ['defne', 'Babam devir kâğıtlarını hazırlatmış. Pazartesi finalden sonra imzalarsam eczane benim. İmzalamazsam başkasına satacak. Otuz yıllık eczane.'],
      ['defne', 'Kadroyu alırsam eczane gider. Kadroyu sen alırsan… o zaman kolay olur, değil mi? Bir şey seçmek zorunda kalmam.'],
      [N, 'Defne termosun kapağını sıkıyor, gevşetiyor, yine sıkıyor. Arkadaki çay ocağının kırık kapağı tıkırdıyor; kimse kalkıp kısmıyor.']],
      ipucu: 'Defne sana bir karar sormuyor. Ama ne dediğin, onun pazartesiye nasıl gireceğini değiştirir.',
      choices: [
        { t: '“Pazartesiye benim yüzümden değil, kendi isteğinle gir. Eczaneyi sonra düşün.”', to: 'h2', set: 'g9_defne_kendin' },
        { t: '“Babanı bu akşam ara. Finali o da bilsin; kâğıtlar bir hafta bekleyebilir.”', to: 'h2', set: 'g9_defne_baba' }] },

    h2: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve’nin arka kapısından geçince eski terzi dükkânına giriyorsun. Camında hâlâ silik bir yazı var: “Dikiş ve Tadilat.”'],
      [N, 'Duvarlar turuncu. Bir köşede kahve makinesi, öbür köşede çizim masası. Pencerenin önünde küçük, turuncu bir masa daha var. Boş.'],
      ['arda', 'Köşe Stüdyo. Kahve ve çizim. Kafe sahibi kirayı yarıya indirdi, Parlak’a inat.'],
      ['arda', 'O masa senin. Bir ortak lazım. Bir cümle yazan, ben çizerken.'],
      [N, 'Arda kalemini kemirmiyor. Kulağının arkasında duruyor.'],
      [N, 'Yirmi beşinci yıl gecesi Arda bu masadan söz etmişti. Şimdi gerçek.', 'k8_gece_arda']],
      ipucu: 'Bu masa bir kapı. Pazartesi hangi kapının açık olacağını bugün sezdirir.',
      choices: [
        { t: '“Evet. O masa benim.”', to: 'h2b', set: 'kose_evet', guven: { arda: +1 } },
        { t: '“Pazartesiden sonra konuşalım.”', to: 'h2b', set: 'kose_belki' },
        { t: '“Arda, ben Kavanoz’da kalmak istiyorum.”', to: 'h2b', set: 'kose_hayir', guven: { arda: -1 } }] },

    h2b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda masaya bir bardak koyuyor. Üstüne iki tilki çizmiş. “İkinci tilki sensin” diyor. “Kulakları senin gibi.”', 'kose_evet'],
      [N, 'Arda başını sallıyor. “Masa bekler” diyor. “Ben beklemeyi öğrendim.”', 'kose_belki'],
      [N, 'Arda bir süre bir şey demiyor. Sonra masanın üstündeki tozu eliyle siliyor. “Yine de dursun” diyor. “Bir müşteri oturur.”', 'kose_hayir'],
      [N, 'Ofise dönerken merdivenlerde annenin sesini duyuyorsun. Yukarıdan. Dördüncü kattan.']],
      next: 'h3' },

    h3: { set: 'ofis', on: ['anne', 'nurten', 'tolga'], lines: [
      [N, 'Annen ofiste. Seksen altı basamağı çıkmış, elinde iki saklama kabıyla. Kapakların üstünde sarı notlar: “Ekibe.”'],
      ['anne', 'Bu merdiven insanı öldürür. Asansör yok mu sizin burada?'],
      ['nurten', 'Var hanımefendi. Mart 2019’dan beri bakımda.'],
      [N, 'Annen Nurten Abla’ya bakıyor, Nurten Abla annene. İki saniye içinde dost oluyorlar.'],
      [N, 'Annen Selma Hanım’ın kapısının önünde, kimse söylemeden, ayakkabılarını çıkarıyor. Selma Hanım’ın terliklerini görünce durmuyor bile.'],
      ['anne', 'Bir bakayım bakalım burası nasıl bir yer.']],
      next: 'g9ara' },

    g9ara: { set: 'ofis', on: ['anne'], lines: [
      [N, 'Annen ofisi teftişe başlıyor. Gözü her şeye bakıyor; tozu, saksıyı, camı. Annenin teftişinden kimse geçemez.']],
      ipucu: 'Annen bir evi nasıl tanırsa, ofisi de öyle tanır.',
      oyun: { tur: 'ara', soru: 'Annen bakmadan ofisi toparla.', gerek: 3, hak: 4,
        noktalar: [
          { yer: 'saksi', ad: 'Lambanın altındaki kaktüs', t: 'Sarkıt lambanın altındaki kaktüsün toprağı kurumuş. Biraz su veriyorsun. Annen saksıya bakıp başını sallıyor.' },
          { yer: 'hali', ad: 'Fayans zemin', t: 'Fayanstaki kedi tüylerini topluyorsun. Annen yere bakıp “Fena değil” diyor.' },
          { yer: 'pencere', ad: 'Koridorun ucundaki cam', t: 'Koridorun ucundaki camda Brif’in burun izleri var. Siliyorsun. Annen camdan köprüye bakıyor.' },
          { yer: 'kolon', ad: 'Kolon', bos: true, t: 'Kolondaki çay listesine biri “Anne: demli” yazmış. Tolga, tabii.' },
          { yer: 'cam_oda', ad: 'Mutfak tezgâhı', bos: true, t: 'Tezgâhın yanındaki Demlik’in kapısında yeni bir not: “Pazartesi 11.00. Telefonlar sepete.”' },
          { yer: 'buyuk_saksi', ad: 'Siyah sepet', bos: true, t: 'Siyah sepetteki “Satmaz” yığını orada. Annen onu görmesin, görürse hepsini okur.' }],
        sonucMetni: { tamam: 'Annen ofisi beğendi. “Temiz” dedi. Bu ondan duyabileceğin en büyük övgü.', eksik: 'Annen camdaki burun izini görüyor. Peçetesini çıkarıp kendisi siliyor.' } },
      choices: [
        { t: 'Teftişi geçtin.', to: 'h3b', sonuc: 'tamam', set: 'g9_teftis_tam', guven: { anne: +1 }, adim: 'i9_dip.teftis' },
        { t: 'Annen kendisi sildi.', to: 'h3b', set: 'g9_teftis_kaldi' }] },

    h3b: { set: 'ofis', on: ['anne', 'tolga', 'nurten'], lines: [
      [N, 'Öğle vakti dolmalar Demlik’in masasında. Herkes yiyor. Tolga bir tane alıp uzun uzun çiğniyor.'],
      ['tolga', 'Annemin dolmasına benziyor. O da böyle ince sarardı.'],
      ['anne', 'Afiyet olsun oğlum. Al bir tane daha.'],
      [N, 'Annen Tolga’nın tabağına iki dolma daha koyuyor. Tolga’nın gözleri bir an doluyor; kupasının arkasına saklanıyor.'],
      [N, 'Giderken annen kapıda seni kenara çekiyor, sesini alçaltıyor.'],
      ['anne', 'Bu ofiste biri çok üzgün. Bıyıklı olan. Kimse sormuyor mu ona ne olduğunu?'],
      ['anne', 'Ben artık anladım bu işi. Kadro değil, onu biliyorum. Ama senin işin, onu da biliyorum.', 'k1_anne_dogru'],
      ['anne', 'Kadro diye bana söyledin. Nurten Hanım söyledi, deneme süresiymiş. Kızmadım. Ama bir dahakine bana söyle.', 'k1_anne_sakla']],
      next: 'h3c' },

    h3c: { set: 'kafe', on: ['kaan'], lines: [
      [N, 'Çarşamba akşamı Köşe Kahve’de Kaan oturuyor. İzninin son haftası. Önünde bir espresso, yanında çizgili bir defter.'],
      ['kaan', 'Selma Hanım beni pazartesi çağırdı. Finale. Ama sunumda konuşmayacağım; dosya benim değil artık.'],
      ['kaan', 'Bir şey söyleyeceğim. Sunumu sen yap. Defne de yanında olsun. Ben köşede dururum.'],
      [N, 'Kaan defterini açıyor. İlk sayfada senin ilk gün yazdığın cümle var, kendi el yazısıyla kopyalanmış. Altına siyah kalemle bir not düşmüş: “Satar.”'],
      [N, 'Cebindeki kırmızı kalem ağırlaşıyor. Selma Hanım’ın sana verdiği, finalden sonra vermen gereken kalem.', 'kalem_al']],
      ipucu: 'Kaan sana bir sayfa gösterdi. Ona ne söylediğin, pazartesi köşede nasıl duracağını değiştirir.',
      choices: [
        { t: '“Satar mı? Bunu ilk günden yazsaydın.”', to: 'h3d', set: 'kaan_satar', guven: { kaan: +1 } },
        { t: '“Pazartesi köşede durma. Masaya otur.”', to: 'h3d', set: 'kaan_masa', guven: { kaan: +1 } },
        { t: '“Sağ ol Kaan.” Defteri kapat.', to: 'h3d', set: 'kaan_kapat' }] },

    h3d: { set: 'kafe', on: ['kaan'], lines: [
      ['kaan', 'Yazsaydım üçüncüsünü getirmezdin.', 'kaan_satar'],
      [N, 'Kaan bir süre düşünüyor. “Selma Hanım’a sorarım” diyor. Bu, Kaan’ın evet deme şekli.', 'kaan_masa'],
      [N, 'Kaan defteri çantasına koyuyor, espressosunu bitiriyor. Kalkarken “Pazartesi” diyor, yalnızca.', 'kaan_kapat'],
      [N, 'Kafenin camından Arda’nın dükkânı görünüyor. Turuncu ışık yanıyor. Kaan da bakıyor, bir şey demiyor.']],
      next: 'h3e' },

    // Ek sahne: babanın kuşları. 7. bölümdeki mektup kararının karşılığı; imza h6'da görünür.
    h3e: { set: 'ev', mood: 'gece', on: ['baba', 'anne?k7_mektup_soyle'], soru: 'Babana ne diyeceksin?', lines: [
      [N, 'Çarşamba gecesi eve döndüğünde baban mutfak masasında, gözlüğü burnunun ucunda. Önünde bir kâğıt: ince belli bir bardaktan havalanan üç kuş. Kanatları tek çizgi.'],
      [N, 'Annen karşısında oturmuş, çay demliyor. Kırk bir yıl sonra ikisi aynı masada, biri çiziyor, biri bakıyor. Annen arada bir kuşlardan birinin kanadını düzeltmesini istiyor.', 'k7_mektup_soyle'],
      [N, 'Annen uyumuş. Baban lambanın altında yalnız; silgisi bitmiş, kalemin arkasıyla siliyor. Kutu hâlâ dolabın dibinde; mektup hâlâ kutuda.', 'k7_mektup_sakla'],
      ['baba', 'Sunumunuz için. Kuş istiyormuşsunuz, Defne telefonda söyledi. Beğenmezseniz kullanmayın.'],
      [N, 'Kâğıdın köşesi boş. Baban kalemi elinde tutuyor; imza atacak mı, atmayacak mı, sana bakıyor. Kırk bir yıldır hiçbir çizimine adını yazmadı.']],
      ipucu: 'Kırk bir yıl önce bir dergiye imzasız bir çizim gitmişti. Bu sefer ne olacak?',
      choices: [
        { t: '“İmzala baba. Adınla.”', to: 'h3f', set: 'g9_baba_imza' },
        { t: '“Böyle kalsın baba. Kimin çizdiğini ben bilirim.”', to: 'h3f', set: 'g9_baba_isimsiz' }] },

    // Ek sahne (gündelik, komik): yazıcı kendi kendine basıyor. Karşılığı h4b'de, Tolga'nın itirafından sonra.
    h3f: { set: 'ofis', on: ['nurten'], soru: 'Yazıcıyı ne yapacaksın?', lines: [
      [N, 'Perşembe öğleden sonra yazıcı kendi kendine çalışmaya başlıyor. Üstünde uyuyan Brif ısınınca kalkıp geriniyor, yere atlıyor.'],
      [N, 'Ekranda: “Misafir · 14.02 · 12 sayfa.” Misafir girişi bir şekilde yine çalışıyor; dosyanın adı görünmüyor. Ofis boş gibi; Tolga dışarıda, Defne Demlik’te.', '!k4_kayit_selma'],
      [N, 'Ekranda: “Kullanıcı: nurten · 14.02 · 12 sayfa.” Misafir girişi kapalı olduğundan iş Nurten Abla’nın hesabından gelmiş; dosyanın adı görünmüyor. Ofis boş gibi; Tolga dışarıda, Defne Demlik’te.', 'k4_kayit_selma'],
      [N, 'İlk sayfa yavaş yavaş çıkıyor. Üstünde ne olduğunu göremiyorsun; kâğıt ters düşüyor. Brif yerden kâğıda bakıyor, kuyruğunu sallıyor.'],
      [N, 'Final pazartesi. Bu hafta bu yazıcıdan çıkan her sayfa bir soru.']],
      ipucu: 'Yazıcı yine kimse başında yokken basıyor. Ya kimin geleceğini beklersin ya da işi durdurursun.',
      choices: [
        { t: 'Yazıcının başında bekle, sayfaları kimin alacağını gör', to: 'h3g', set: 'g9_yazici_bak' },
        { t: 'İşi iptal et, çıkan sayfayı çekmeceye kilitle', to: 'h3g', set: 'g9_yazici_iptal' }] },

    h3g: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'On iki sayfa çıkıyor. Nurten Abla örgü şişleriyle geliyor, sayfaları topluyor: hepsi örgü deseni. Bir yelek; ön yüzünde küçük bir kavanoz.', 'g9_yazici_bak'],
      ['nurten', 'Misafirden bastım evladım. Benim şifrem yirmi altı yıldır aynı. Bin dokuz yüz yedi. Bütün ofis bilir.', 'g9_yazici_bak&!k4_kayit_selma'],
      ['nurten', 'Kendi hesabımdan bastım evladım. Misafiri kapattılar ya, Selma bana hesap açtı. Şifreyi yine bin dokuz yüz yedi yaptım. Bütün ofis bilir.', 'g9_yazici_bak&k4_kayit_selma'],
      [N, 'Çıkan tek sayfayı çekmeceye kilitliyorsun. Beş dakika sonra Nurten Abla kapıda: “Benim örgü desenimi kim kilitledi?”', 'g9_yazici_iptal'],
      ['nurten', 'Tamam, anladım. Şifreyi değiştiriyorum. Yirmi altı yıl sonra. Bir kere de ben değiştireyim. Yenisini yalnızca Selma bilecek.', 'g9_yazici_iptal']],
      next: 'h4' },

    h4: { set: 'ofis', mood: 'gece', on: ['tolga'], adim: 'i9_dip.tolga', lines: [
      [N, 'Perşembe gecesi. Ofiste yalnızca sen ve Tolga kaldınız. Tolga Kaan’ın masasından kalkıp seninkinin karşısına oturuyor.'],
      ['tolga', 'Annen salı günü bana sordu, neyim olduğunu. Yirmi yıldır kimse sormamıştı.'],
      ['tolga', 'Kavanozdan Nurten’in kâğıdını ben aldım. Ödülü aldım. Parlak’a gittim, tutunamadım. Giderken Selma’nın bir fikrini de götürdüm. Cem bunu biliyor. On yıldır.'],
      [N, 'Tolga kupasını masaya koyuyor, kulpu sana dönük.'],
      ['tolga', 'Bu kupayı Elif almıştı. Kızım. Herkese yeğenim derim. Annesi gidince ikimiz kaldık. Birlikte yapıştırdık bunu.'],
      ['tolga', 'Okulu pahalı. Cem ödüyor. Kavanoza Kaan’ın fotoğrafını ben attım. Mavi dosyayı Defne’nin çekmecesine ben koydum. Yazıcıda beşinciyi ben bastım.'],
      [N, 'Tolga bunları sana daha önce söylemek istemiş gibi. O fotoğrafı ona gösterdiğin günden beri.', 'k6_kupa_tolga'],
      [N, 'Kartvizit hâlâ cebinde. Tolga bunu biliyor; bu yüzden sana anlatıyor.', 'k7_tolga_kabul'],
      ['tolga', 'Pazartesi kim önce söylerse, çırak. Ben mi, sen mi.']],
      ipucu: 'Tolga sana her şeyi söyledi. Bunu ne yaptığın, pazartesi Demlik’te kimin ağzından çıkacağını belirler.',
      choices: [
        { t: '“Pazartesiye kadar zamanın var abi. Kendin söyle.”', to: 'h4b', set: 'k9_tolga_sans',
          buyuk: 'Tolga’ya pazartesiye kadar zaman verdin. Söyleyecek mi, bilmiyorsun.' },
        { t: '“Selma Hanım’a şimdi gidiyoruz. Birlikte.”', to: 'h4b', set: 'k9_tolga_selma',
          buyuk: 'Tolga’yı o gece Selma Hanım’ın kapısına götürdün.' },
        { t: '“Söyleme abi. Birlikte gideriz Parlak’a.”', to: 'h4b', set: 'k9_tolga_birlikte', if: 'k7_tolga_kabul',
          buyuk: 'Tolga’nın sırrını tuttun. Pazartesiden sonra ikiniz Levent’e gideceksiniz.' }] },

    h4b: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Tolga başını sallıyor. Kupasını alıp kulpundan tutuyor. “Pazartesi” diyor. “Saat on bir.”', 'k9_tolga_sans'],
      [N, 'Selma Hanım’ı arıyorsun. Gece yarısı ofise geliyor; terlikleri yok, ayakkabıyla. Tolga’yla odasına giriyorlar. Sen kapının önünde bekliyorsun.', 'k9_tolga_selma'],
      [N, 'İki saat sonra kapı açılıyor. Selma Hanım sana bakmadan “Pazartesi” diyor. Tolga arkasından çıkıyor; ağlamış.', 'k9_tolga_selma'],
      [N, 'Tolga gülüyor, rahatlamış. “Sen benim gibisin” diyor. Bunu daha önce de söylemişti. Bu sefer kulağına iltifat gibi gelmiyor.', 'k9_tolga_birlikte'],
      [N, 'Bin dokuz yüz yedi. Bütün ofisin bildiği şifre. Beşinci kopyanın nasıl basıldığı artık bir soru değil.', 'g9_yazici_bak'],
      [N, 'Nurten Abla’nın şifreyi değiştirdiğini söyleyince Tolga bir an susmuştu. Sonra “Geç bile kaldı” demişti.', 'g9_yazici_iptal'],
      [N, 'Ofisten çıkarken merdivenin başında duruyorsun. Seksen altı basamak bu gece hiç bu kadar uzun gelmemişti.']],
      next: 'h4c' },

    // Ek sahne (komplikasyon, küçük gizem): Parlak'tan çiçek. Cem h5'te ne yapıldığını biliyor: ofisten biri ona anlatıyor.
    h4c: { set: 'ofis', on: ['nurten', 'defne'], soru: 'Çiçekleri ne yapacaksın?', lines: [
      [N, 'Cuma sabahı ofise bir kurye geliyor; seksen altı basamağı çıkmış, nefes nefese. Kucağında kocaman bir buket beyaz gül, kartın üstünde senin adın.'],
      [N, 'Kartın arkasında: “Bu akşam yedide Köşe Kahve. Konuşalım. C.” Bütün ofis kartı okuyor, kimse okumamış gibi yapıyor; Brif bile yazıcının üstünden başını kaldırıyor.'],
      ['nurten', 'Ben bir şey demiyorum ama bu ofise yirmi altı yılda bir kere çiçek geldi. O da cenazeydi. Çelengi kapıdan sokamadık.'],
      ['defne', 'Parlak’ın çiçekçisi. Kuzenim Ozan da her ay bir tane alıyor. Kime gönderdiğini hiç söylemez.'],
      [N, 'Tolga masasından başını kaldırıp güllere bakıyor, sonra sana. Bir şey demiyor; simit poşetini çekmecesine koyuyor.']],
      ipucu: 'Bir buket gül ve bütün ofisin gözü. Ne yaparsan yap, akşama Cem’in kulağına gidecek.',
      choices: [
        { t: 'Kartı yırt, gülleri çöpe at', to: 'h5', set: 'g9_cicek_cop' },
        { t: 'Gülleri Nurten Abla’nın masasına koy: “Cenaze değil Nurten Abla. Size.”', to: 'h5', set: 'g9_cicek_nurten' }] },

    h5: { set: 'kafe', mood: 'gece', on: ['cem'], adim: 'i9_dip.cem', lines: [
      [N, 'Cem Parlak, gri takım elbise, beyaz gömlek, kravatsız. Köşe Kahve’nin en arkasındaki masada. Önünde dokunulmamış bir espresso.'],
      ['cem', 'Otur canım. Seni çok duydum. Tolga’dan, Kaan’dan. Kimse kimseyi bu kadar övmez.'],
      [N, 'Cem gülümsüyor. “Güllerim çöpe gitmiş, duydum” diyor. Sabah olanı akşam yedide biliyor. Ofisten biri ona anlatıyor.', 'g9_cicek_cop'],
      [N, 'Cem gülümsüyor. “Güllerim muhasebeye gitmiş, duydum. Nurten Hanım’a selamlar.” Sabah olanı akşam yedide biliyor. Ofisten biri ona anlatıyor.', 'g9_cicek_nurten'],
      ['cem', 'Pazartesi Demlik’te bir isim söylenecek. Sen söylemezsen kimse söyleyemez, elinde ne var biliyorum.'],
      ['cem', 'Pazartesi sus. Salı sabahı Parlak’ta kadron hazır. Deneme süresi yok, iki kat maaş. Tolga’nın masasının yanında.'],
      [N, 'Telefonun cebinde. Kayıt düğmesi bir dokunuş uzakta.'],
      ['cem', 'Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik. Sen ucuz değilsin. Ben de bunu biliyorum.']],
      ipucu: 'Cem Parlak sana bir fiyat koydu. Cevabın, pazartesi hangi masada oturacağını belirler.',
      choices: [
        { t: '“Hayır.” Kalk, çık.', to: 'h5b', set: 'k9_cem_ret', guven: { kaan: +1 },
          buyuk: 'Cem Parlak’a hayır dedin. Pazartesi bunu bilecek.' },
        { t: 'Masanın altında kaydı aç. “Bir daha söyler misiniz? Tolga için ne dediniz?”', to: 'h5b', set: 'k9_cem_kayit', delil: 'cem_kaydi',
          buyuk: 'Cem Parlak’ın sesini kaydettin. Pazartesi bu ses Demlik’te çalabilir.' },
        { t: 'Espressosunu ona doğru it. “Salı sabahı görüşürüz.”', to: 'h5b', set: 'k9_cem_kabul',
          buyuk: 'Cem Parlak’ın teklifini kabul ettin. Pazartesi susacaksın.' }] },

    h5b: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Cem Parlak gülümsüyor, avukat gülümsemesi. “Pazartesi görürüz” diyor. Sen kapıya yürürken espressosunu içiyor.', 'k9_cem_ret'],
      [N, 'Cem cümlesini kelimesi kelimesine tekrarlıyor, biraz daha yavaş: “Bir okul taksiti, bir bilet, on yıllık bir sessizlik.” Telefonun cebinde ısınıyor.', 'k9_cem_kayit'],
      [N, 'Cem kalkıp elini uzatıyor. Sıkıyorsun. Eli soğuk. “Salı sabahı dokuz” diyor. “Levent. Yirminci kat.”', 'k9_cem_kabul'],
      [N, 'Dışarı çıktığında Arda dükkânın camının arkasından sana bakıyor. Cem’i gördü. Seni de.']],
      next: 'h5c' },

    h5c: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Arda dükkânın kapısını açıp seni içeri çağırıyor. Turuncu duvarlar gece lambasında daha koyu. Fermuar köşede uyuyor.'],
      ['arda', 'O adamı tanıyorum. Cem Parlak. Benim çizimlerimi beğenmediğini söyleyen adam. Seninle ne konuşuyordu?'],
      [N, 'Arda sorusunu sorup elindeki fırçayı bırakıyor. Cevabı beklerken kalemini kulağının arkasından alıyor, kemirmiyor.']],
      ipucu: 'Arda bir şey gördü. Ona ne anlattığın, aranızdaki dürüstlüğü belirler.',
      choices: [
        { t: 'Her şeyi anlat. Teklifi de, cevabını da.', to: 'h5d', set: 'arda_her_sey', guven: { arda: +1 } },
        { t: '“İş konuşuyorduk. Önemli değil.”', to: 'h5d', set: 'arda_onemsiz', guven: { arda: -1 } },
        { t: '“Pazartesiden sonra anlatırım. Söz.”', to: 'h5d', set: 'arda_sonra' }] },

    h5d: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Arda dinliyor. Sonunda bir şey söylemiyor; yalnızca turuncu masanın sandalyesini çekip sana oturmanı işaret ediyor.', 'arda_her_sey'],
      ['arda', 'Kayıt mı aldın? Sen eskiden de sınavlara kopya değil, not götürürdün. Yine aynısın.', 'k9_cem_kayit'],
      ['arda', 'Kabul mü ettin? Peki. Ama bu masa yine burada.', 'k9_cem_kabul'],
      [N, 'Arda başını sallıyor. “Önemli değil” diyor. Sesi önemliymiş gibi. Fırçasını alıp duvara dönüyor.', 'arda_onemsiz'],
      [N, 'Arda gülümsüyor. “Sen sözünü tutarsın” diyor. “O otobüse binen de sendin zaten.”', 'arda_sonra'],
      [N, 'Eve dönerken telefonun titriyor. Feride Hanım. İlk kez seni doğrudan arıyor.']],
      next: 'h5e' },

    h5e: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Feride Hanım’ın sesi yorgun. Bugün Parlak sunmuş. Cem Parlak sunumun sonunda “Ekibimize katılacak eski bir dostumuz hazırladı” demiş.'],
      [N, '“Sizin fikriniz” diyor Feride Hanım. “Ben bunu biliyorum. Ama pazartesi bir isim duymak istiyorum. Sizin ağzınızdan değilse Selma’nın ağzından.”'],
      [N, '“Bir şey sormak istiyorum” diyor sonra. “Benim bardaklarımdan biri sizde. Ona bakınca ne görüyorsunuz?”'],
      [N, 'Annen mutfaktan çıkmış, kapının pervazına yaslanmış dinliyor.']],
      ipucu: 'Feride Hanım bir fikrin değil, bir insanın cevabını istiyor.',
      choices: [
        { t: '“Bekleyen birini görüyorum.”', to: 'h5f', set: 'feride_bekleyen' },
        { t: '“Açık bir pencere görüyorum.”', to: 'h5f', set: 'feride_pencere' },
        { t: '“Bir başlangıç görüyorum. Siz öyle demiştiniz.”', to: 'h5f', set: 'feride_bas' }] },

    h5f: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Feride Hanım bir süre susuyor. “Pazartesi on bir” diyor ve telefonu kapatıyor. Teşekkür etmiyor, ama sesi değişmiş.'],
      [N, 'Annen pervazdan ayrılmıyor. “Kimdi?” diye sormuyor. “Bardak mı?” diyor yalnızca. Başını sallıyorsun.'],
      ['anne', 'Bir bardak için bu kadar insan telaşlanıyorsa o bardak kıymetlidir. Sakla.']],
      next: 'h6' },

    h6: { set: 'ofis', mood: 'gece', on: ['defne'], lines: [
      [N, 'Cumartesi gecesi. Defne’yle ofiste son karenin son hâlini seçiyorsunuz. Dosyanın adı: Final_Gercek_v10.'],
      ['defne', 'Üç seçenek. Babanın kuşları: bardaktan kuşlar uçuyor, “Bekleyen kuşlarını salar.” Ters kum saati: “Beklediğin zaman senindir.” Bir de boş bardak: “Bir bardak yeter.” Nurten Abla’nın adıyla.'],
      [N, 'Parlak bir kareyi çaldı ya da aldı. Bu sefer kimse görmeden seçeceksiniz.'],
      [N, 'Kuşların çiziminin köşesinde küçük, titrek bir imza: babanın adı ve bugünün tarihi. Defne parmağıyla üstünden geçiyor.', 'g9_baba_imza'],
      [N, 'Kuşların çiziminin köşesi boş. Defne “Kim çizdi?” diye soruyor. “Biri” diyorsun. Defne üstelemiyor.', 'g9_baba_isimsiz'],
      ['defne', 'Kendi isteğimle buradayım. Eczaneyi pazartesi akşamı düşüneceğim. Bunu sana borçluyum.', 'g9_defne_kendin'],
      ['defne', 'Babamı aradım. “Kâğıtlar bekler, sen git sunumunu yap” dedi. Hiç böyle konuşmamıştı. Sonunda bir de “Kızım” dedi.', 'g9_defne_baba']],
      sure: 12,
      ipucu: 'Son kare, sunumun son cümlesi. Kimin cümlesi olacağını seç.',
      choices: [
        { t: 'Babanın kuşları.', to: 'h7', set: 'kapanis_kus' },
        { t: 'Ters kum saati.', to: 'h7', set: 'kapanis_kum' },
        { t: 'Boş bardak. Nurten Abla’nın cümlesi.', to: 'h7', set: 'kapanis_bardak', varsayilan: true }] },

    h7: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Pazar akşamı sofrada baban bir şey söylemeden herkese çay koyuyor. Annen tabağına bir dolma fazla koyuyor. Kimse yarından söz etmiyor; herkes yarını düşünüyor.'],
      [N, 'Pazar gecesi. Yarın sabah saat onda tapuda mülakat var, on birde Demlik’te final. Annen kapının önüne iki çift ayakkabı koymuş: biri resmi, biri rahat.', 'k2_kpss_basvur'],
      [N, 'Pazar gecesi. Yarın saat on birde Demlik’te final. Annen kapının önüne ayakkabılarını boyayıp koymuş.', 'k2_kpss_basvurma'],
      [N, 'Gece yarısı Tolga’dan bir mesaj geliyor.'],
      [N, '“Cem’in biletiyle Milano’ya gittim. Elif’i gördüm. Sergisi küçük ama güzel. Saat on birde Demlik’te olacağım. Bir şey söyleyeceğim. Sen de söyle. Kim önce söylerse. T.”', '!k9_tolga_birlikte'],
      [N, '“Yarın sus çırak. Salıdan sonra Elif’e birlikte gideriz. T.”', 'k9_tolga_birlikte'],
      [N, 'Feride Hanım’ın bardağı komodinin üstünde. Babanın çizimi çantanda. Annenin bir kabı buzdolabında, üstünde sarı not: “Sabah. Hepsini ye.”']],
      gelecek: 'Final: Saat on bir, Demlik. Feride Hanım, Selma Hanım, Cem Parlak ve bir isim. Ya da saat on, tapu, Hayati Bey’in kapısı.' }
  }
};
