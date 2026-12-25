import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 1: "Yeni Anahtar"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// {ad} Kadıköy Yeldeğirmeni'nde Lale Apartmanı'nın üçüncü katına, Ece'nin yanına taşınır. Yan dairede Umut, ev sahibi
// Nevzat Bey, kafede Ege, telefonda annen, ikinci katta Saniye Teyze. Annenin vişne reçeli dolaptan kaybolur; gece dörtte
// mutfakta biri vardır.
// Mekânlar: apartman (merdiven, sahanlık), ev (ev içi), kafe (Fincan, Moda), sokak (çarşı, gündüz 'bahce' ışığı).
// Seslendirilmiş eski satırların cümleleri olduğu gibi korundu (ses arşivi cümle cümle çalar).
// Büyük kararlar (sonraki bölümler okur):
//   k1_ege_ortak / k1_ege_ret             bitirme projesi: Ege'yle ortak mısın (a4b)
//   k1_gece_ac / k1_gece_umut / k1_gece_kayit   gece dörtteki ses (a8, süreli)
// Küçük bayraklar yalnızca bu bölümde okunur.
// Mini oyunlar: g1ara ilk gece salonda tur (ara) · g1ece Ece'yle yazışma (sohbet) · a8 süreli karar.

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'e1_ev', ad: 'Yeni evin ilk gecesi', alt: 'Yeni ev, yeni ev arkadaşı, buzdolabında kurallar. Bu evde bir şey senden önce yerleşmiş.',
      adimlar: [{ id: 'anahtar', ad: 'Anahtarın kimlerde olduğunu sor' }, { id: 'salon', ad: 'Mutfakta bir tur at' }, { id: 'ece', ad: 'Ece’yle yazış' },
        { id: 'recel', ad: 'Reçel meselesini aç' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor · ipucu: bu evde bir kural silinmiş.' } },
    { id: 'e1_yan', ad: 'Kural 5', yan: true, alt: 'Buzdolabındaki listede silinmiş bir satır var.',
      adimlar: [{ id: 'cati', ad: 'Silinmiş kuralı oku' }],
      odul: { not: 'Bu binanın bir çatı arası var. Kimse bundan söz etmiyor.' } }],
  nodes: {
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dördü yedi geçiyor. Karanlık bir mutfakta buzdolabının kapağı açılıyor, parkeye sarı bir ışık düşüyor.'],
      [N, 'Bir kavanoz kapağı dönüyor. Bir kaşık cama değiyor. Sonra musluk.'],
      [N, 'Gece dörtte, senin mutfağında, biri bulaşık yıkıyor.']],
      next: 'a00' },

    a00: { set: 'apartman', mood: G, bolum: 'Bölüm 1 · Yeni Anahtar', on: [], soru: 'Bakkalın çayını içecek misin?', lines: [
      [N, '{ad}, İzmir’den geldin. İletişim tasarımında son sınıftasın, Moda’da bir kafede yarı zamanlı çalışıyorsun ve bugün Kadıköy’de ilk evine taşınıyorsun.'],
      [N, 'Yani tam kendi evin değil. Kirası ayda on sekiz bin, yarısı sende, yarısı Ece diye bir kızda. İlandan buldun, yüzünü bile görmedin.'],
      [N, 'Planın basit: bitirme projesini ver, kirayı denkleştir, bu evde bir yıl sorunsuz yaşa.'],
      [N, 'Kamyonet Yeldeğirmeni’nde, dar bir sokakta duruyor. Şoför “Beş dakika abi, arkadan otobüs gelir” diyor, kutuları kaldırıma atıp basıyor gaza.'],
      [N, 'Kapının üstündeki mermerde “Lale Apartmanı, 1958” yazıyor. Lalelerden biri kırık, biri de kırık yere tükenmezle yeni bir lale çizmiş.'],
      [N, 'Basıyorsun, ses yok. Ece sabah yazmıştı zaten: “Ben uyuyorum, zil bozuk. Anahtarı ev sahibi Nevzat Bey getirecek, üçte.”'],
      [N, 'Üçüncü katın penceresinde perde kıpırdıyor. Ece uyumuyor muydu? Gölge sana bakıyor, perde kapanıyor.'],
      [N, 'Bakkal bir tabure, bir çay uzatıyor: “Otur. Nevzat Bey hep geç gelir ama simitle gelir.”']],
      ipucu: 'Bu sokakta herkes herkesi tanıyor. Sen de tanınacaksın.',
      choices: [
        { t: 'Tabureye otur, çayı iç.', to: 'a0_r', set: 'bakkal_cay' },
        { t: '“Sağ olun, ben kutuları çıkarayım.”', to: 'a0_r', set: 'bakkal_yok' }] },

    a0_r: { set: 'apartman', on: ['umut'], lines: [
      [N, 'Bakkal tavlayı toplarken “Ece kızın ev arkadaşı sensin demek” diyor. Daha adını söylemedin, sokak seni çoktan öğrenmiş.', 'bakkal_cay']],
      next: 'a0' },

    a0: { set: 'apartman', on: ['umut'], lines: [
      [N, 'Üçü on geçiyor, Nevzat Bey yok. Apartman kapısı katlanmış bir kâğıtla aralık tutulmuş. Bir kutu kapıyorsun, giriyorsun.'],
      [N, 'Merdiven tam kırk iki basamak. Bunu üçüncü kutuda öğreniyorsun, çünkü kutunun dibi otuz dokuzuncu basamakta pes ediyor.'],
      [N, 'Bir tava, iki kitap, çoraplara sarılmış altı kavanoz. Hepsi sırayla basamaklardan aşağı.'],
      [N, 'Kavanozlarda annenin el yazısı: vişne, ayva, salça, yine vişne. Birinde iki kez altı çizili: “Bunu tek başına yeme.”'],
      [N, 'Kaçan kavanozu bağcığı çözük bir spor ayakkabı durduruyor. Boynunda kocaman kulaklık, elinde ekmek ve bir yumak kablo.'],
      ['umut', 'Vişne. Tek başına yeme diyor. Kural koyan bir kavanoz. Saygı duydum.'],
      ['umut', 'Altı numaraya mı taşınıyorsun? Ben beşteyim. Aramızda tek bir duvar var, o da ince. Bunu baştan söyleyeyim, sonra ayıp oluyor.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Kavanozlar duyar.' }, { t: '(kavanozu al)', y: 0 }, { t: 'Ver onu.', y: -1, cevap: 'Tabii. Senin kavanozun.' }] }],
      next: 'a0b' },

    a0b: { set: 'apartman', on: ['umut'], soru: 'Umut’a ne diyeceksin?', lines: [
      [N, 'Sahanlıkta beş ve altı karşı karşıya. Aradaki duvar dibinde sahipsiz bir saksı: içinde toprak ve bir dondurma çubuğu.'],
      ['umut', 'O saksı kimsenin değil. Ben geldiğimde de buradaydı. Bir kere içine fesleğen ektim, biri kopardı. Bir kere nane ektim, biri kopardı. Şimdi dondurma çubuğu ektim. Bakalım.'],
      [N, 'Çubukta minicik harfler: “Lütfen koparmayın. Bu bir deney.” Gülüyorsun, o da gülüyor.'],
      ['umut', 'Ben ses işi yapıyorum. Podcast kurgusu. İnsanlar konuşur, ben öksürüklerini keserim. Evde çalışıyorum. Yani gündüzleri ne yaptığını duyabilirim. Gece de.'],
      [N, 'Bandı dişiyle yırtıp kutunun dibine yapıştırıyor, başını kaldırıyor. Senden bir cümle bekliyor.'],
      ['umut', 'Bi de, merdiven ışığı otuz saniye. Otuz birinci saniyede karanlıkta kalırsın. Benden söylemesi.']],
      ipucu: 'Duvarın öbür yanında yaşayacağın biri bu. İlk cümlen duvara yazılır.',
      choices: [
        { t: '“O zaman şarkı söylediğimde alkışlamanı bekliyorum.”', to: 'a1_r', set: 'umut_saka', guven: { umut: +1 } },
        { t: '“Teşekkür ederim. Sessiz olmaya çalışırım.”', to: 'a1_r', set: 'umut_tesekkur' },
        { t: '“Ne kadar ince? Bir fısıltı geçer mi?”', to: 'a1_r', set: 'duvar_sor' }] },

    a1_r: { set: 'ev', mood: G, on: ['nevzat'], lines: [
      ['umut', 'Alkışlarım. Ama notaya göre. Yanlış notada duvara vururum.', 'umut_saka'],
      ['umut', 'Rica ederim. Ama sessiz olma. Sessiz evler tuhaf olur. İnsan kendi kalbini duyar.', 'umut_tesekkur'],
      ['umut', 'Fısıltı geçer. Kahkaha geçer. Telefonda yalan söylerken sesinin incelmesi bile geçer. Hoş geldin.', 'duvar_sor']],
      next: 'a1' },

    a1: { set: 'ev', mood: G, on: ['nevzat'], lines: [
      [N, 'Altı numaranın kapısında Nevzat Bey: gri yelek, cebinde şişko bir anahtarlık, elinde simit torbası. Nevzat Bey seni görünce şapkasını hafifçe kaldırıyor.'],
      [N, 'Balkonda dört saksı sardunya. Toprakları kuru, yaprakları sararmış ama hâlâ çiçek açıyorlar.'],
      ['nevzat', 'Bunlar Melahat’in. Rahmetli eşim. Otuz bir yıl bu evde oturduk. Sonra ben kızımın yanına, Kozyatağı’na taşındım. Sardunyaları götüremedim. Bu balkonu seviyorlar.'],
      [N, 'Parmağını bir saksının toprağına sokuyor, sonra yeleğine siliyor. Pencerelerde mavi kadife perdeler var; eteklerine minicik laleler işlenmiş.'],
      [N, 'Koridorun sonunda iki kapı. Biri senin odan, boş ve güneşli. Öbürü kapalı, kolunun üstüne havlu asılmış.'],
      ['nevzat', 'Ece kızımın odası. Gündüz uyur. Bir buçuk yıldır burada, kirasını hiç geciktirmedi. Ama hiç misafiri de olmadı. Tuhaf.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Tuhaf mı?', y: 0, cevap: 'Genç kız. Misafiri olur insanın.' }, { t: '(kapıya bak)', y: 0 }, { t: 'İyi ya, sessiz.', y: 1, cevap: 'Sessiz. Evet. Çok sessiz.' }] }],
      next: 'a1b' },

    a1b: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Nevzat Bey’e ne diyeceksin?', lines: [
      ['nevzat', 'Kira ayın beşinde. Elden. Ben bankaya inanmam, evladım. Gümrükte otuz yıl çalıştım; kâğıda inanırım, ele inanırım, ekrana inanmam.'],
      [N, 'Telefonu titriyor. Ekranda “Tolga.” Bakıp suratını buruşturuyor, kapatıyor. Telefon yine titriyor.'],
      ['nevzat', 'Yeğenim. Emlakçı. Sözleşme yıl sonunda bitiyormuş, o zaman konuşurmuşuz, yeni rakamlar varmış. Rakamları o konuşur, ben konuşmam. Ben simit getiririm.'],
      [N, 'Anahtarlıktan iki anahtar çıkarıp sana veriyor. Anahtarlıkta bir orkestra kadar anahtar daha var. Biri kırmızı bir ipe bağlı.'],
      [N, 'Tezgâh çekmecesinde Melahat Hanım’ın el yazısıyla bir “Ev Defteri”: faturalar, börek tarifi, eski telefonlar.'],
      ['nevzat', 'Bunu da Melahat tutardı. Ben atamadım. Siz de atmayın. Tarifler iyidir. İrmik helvasını deneyin. Ben deneyemedim. Yalnız insan helva yapmaz.'],
      ['nevzat', 'Bir de, evladım. Bu evi seviyorum. Kimse onu otel yapmasın. Neyse. Hayırlı olsun.'],
      [N, '“Otel” lafı nereden çıktı şimdi? Sormaya kalmadan bastonunu alıyor.']],
      ipucu: 'Bu adam az konuşur ama söylediğini unutmaz. Sen de ona bir şey söyleyeceksin.',
      choices: [
        { t: '“Sardunyaları ben sularım, Nevzat Bey. Söz.”', to: 'a2_r', set: 'sardunya', guven: { nevzat: +1 } },
        { t: '“Yeni rakamları yazılı alabilir miyim? Ben de kâğıda inanırım.”', to: 'a2_r', set: 'yazili' },
        { t: '“Bu evin başka kimde anahtarı var?”', to: 'a2_r', set: 'anahtar_sor', adim: 'e1_ev.anahtar' }] },

    a2_r: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      ['nevzat', 'Sabah suyu sever. Akşam değil. Melahat sabah sulardı, kahvesini içerken. Sen de öyle yap.', 'sardunya'],
      ['nevzat', 'Yazılı. Tabii. Tolga’ya söylerim. Tolga her şeyi yazar zaten. Bazen ben söylemeden yazar.', 'yazili'],
      ['nevzat', 'Bende bir takım var. Ece kızımda bir takım. Şimdi sende bir takım. Başka kimse yok. Olmaması lazım.', 'anahtar_sor'],
      [N, 'Başparmağı kırmızı ipin üstünde duruyor. “Olmaması lazım” derken neden duraksadı ki? Sormana kalmadan kapı kapanıyor.', 'anahtar_sor']],
      next: 'a2' },

    a2: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Akşam yedi. Kutuların yarısı açık. Ev arkadaşını hâlâ görmedin, sadece mesajlarını.'],
      [N, 'Saat beşte onun kapısının önünden geçerken içeriden bir öksürük duymuştun. Ama Ece altıda dışarıdan geliyor. O zaman öksüren kim?'],
      [N, 'Anahtar bir değil iki kez dönüyor. İçeri girince kapıyı yine iki kez kilitliyor. Ayakkabılarını cetvelle ölçmüş gibi diziyor.'],
      [N, 'Uzun boylu, saçlar sımsıkı toplanmış, hardal rengi mont. Üstünden sıcak bir koku geliyor. Ekmek mi bu?'],
      ['ece', 'Merhaba. Ben Ece. Hoş geldin. Kutuların için üzgünüm, yardım edemedim. Vardiya.'],
      ['ece', 'Çağrı merkezi. Gece vardiyası. Bir bankanın kayıp kart hattı. İnsanlar gece üçte kartlarını kaybeder, bilmezsin. Ben de gündüz uyurum.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Memnun oldum.', y: 1, cevap: 'Ben de. Yani... evet. Ben de.' }, { t: '(elini uzat)', y: 0 }] }],
      next: 'a2b' },

    a2b: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Listenin altına ne yazıyorsun?', lines: [
      [N, 'Bir kutuda fakülteden kalma bir apartman maketin var. Ece eğilip bakıyor, minicik balkona minicik bir saksı yapıştırmışsın.'],
      ['ece', 'Bunu sen mi yaptın? Saksısı bile var. Ben de bir şey yapardım eskiden. Elimle. Neyse. Önemli değil.'],
      [N, '“Elinle ne yapardın?” diye soruyorsun. “Hiç” diyor. “Eskiden. Boş ver.”'],
      [N, 'Buzdolabına kendi listesini yapıştırıyor. Listede şöyle yazıyor: “Kural 1: Dolabın üst rafı benim, alt rafı senin. Kural 2: Kapım kapalıysa çalma. Kural 3: Gece dörtte gelirsem bir şey sorma. Kural 4: Bulaşık aynı gün.”'],
      ['ece', 'Bir şey eklemek istersen, listenin altında yer var. Kalem buzdolabının üstünde. Bir de... kusura bakma, ben kapıyı kilitlerim. Alışkanlık. Seninle ilgili değil.'],
      ['ece', 'Bir de... gece bir ses duyarsan korkma. Bina eski. Kendi kendine konuşur.'],
      [N, 'Bunu neden şimdi söyledi? Hem de gözünü kaçırarak.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Evet, ben yaptım.', y: 1, cevap: 'Güzel olmuş. Gerçekten.' }, { t: '(maketi kutuya koy)', y: 0 }] }],
      ipucu: 'Bu liste Ece’nin evdeki duvarı. Ona bir taş ekleyebilir ya da bir kapı açabilirsin.',
      choices: [
        { t: 'Altına yaz: “Kural 5: Pazar kahvaltısı ortak.”', to: 'a3', set: 'kural_ekle', guven: { ece: +1 } },
        { t: 'Hiçbir şey yazma. “Tamam, anlaştık” de.', to: 'a3', set: 'kural_kabul' },
        { t: '“Kural 3 neden var? Dörtte ne oluyor?”', to: 'a3', set: 'kural_soru', guven: { ece: -1 } }] },

    a3: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Duvara ne cevap vereceksin?', lines: [
      ['ece', 'Pazar kahvaltısı. Ben pazar sabahı altıda gelirim. Yedide uyurum. Kahvaltıyı sekizde yaparsak... uyumam. Olur. Bir kere olur.', 'kural_ekle'],
      [N, 'Kalemi alıp cümlenin yanına küçük bir yıldız çiziyor.', 'kural_ekle'],
      ['ece', 'Teşekkür ederim. Kurallar bitince insanlar rahat eder. Ben rahat insanları severim.', 'kural_kabul'],
      ['ece', 'Dörtte vardiya biter. Eve gelirim. Yorgunumdur. Konuşmak istemem. Bu kadar. Başka bir şey yok.', 'kural_soru'],
      [N, 'Gözü bir an kendi kapısına kayıyor. Gülümsüyor ama gülümseme bir saniye rötarlı geliyor.', 'kural_soru'],
      ['ece', 'Buzdolabında ne varsa ye. Alt raf senin ama üst raftan da alabilirsin. Yalnızca söyle. Söylersen sorun olmaz. Söylemezsen... kimse bilmez zaten. Neyse. İyi geceler.'],
      [N, 'Gece on bir. Ece çıktı, kapıyı dışarıdan iki kez kilitledi. Ev bu gece senin.'],
      [N, 'Telefondan müzik açıp nakarata katılıyorsun. Nasılsa kimse yok, di mi?'],
      [N, 'Duvara bir kez vuruluyor. Müziği kısınca vuruş kesiliyor, açınca yine geliyor.'],
      [N, 'Öbür taraf Umut’un odası. Sabırlı bir ses geliyor: “Bölüm on iki. Baştan alıyorum.”'],
      [N, 'Duvar susuyor. Sonra çok hafif bir tık. Soru gibi. Cevap bekliyor.']],
      ipucu: 'Duvarın öbür tarafında biri çalışıyor. Bu gece aranızdaki dil kurulacak.',
      choices: [
        { t: 'Duvara bir kez tıkla. Özür gibi.', to: 'g1ara', set: 'duvar_tik', guven: { umut: +1 } },
        { t: 'Müziği biraz daha aç. Burası senin evin de.', to: 'g1ara', set: 'duvar_inat', guven: { umut: -1 } },
        { t: 'Bir kâğıda “Pardon. Saat kaça kadar kayıt?” yaz, kapısının altından at.', to: 'g1ara', set: 'duvar_not' }] },

    // Mini oyun (ara): ilk gece, mutfakta tur.
    g1ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Duvarın öbür yanı susuyor. Ece’nin kapısı kapalı, altında ışık yok. Su içmek için mutfağa geçiyorsun; ev ilk kez tamamen senin.']],
      ipucu: 'Bu evde senden önce yaşayanlar bir iz bırakmış olmalı. Toprağa, tezgâha, ocağın üstüne bak.',
      oyun: { tur: 'ara', soru: 'Mutfağı tanı. Bu ev senden önce kimi tanıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'saksi', ad: 'Tezgâhtaki saksı', t: 'Saksının toprağı ıslak, tabağında su birikmiş. Bugün biri sulamış. Sen değilsin, Ece de çiçek sulayacak birine benzemiyor.' },
          { yer: 'perde', ad: 'Tuğla duvarın dibi', t: 'Tuğla duvarın dibinde, tezgâhın kenarında bir avuç ekmek kırıntısı var. Bu evde ekmek yok.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', t: 'Davlumbazın çeliğinde yağlı bir avuç izi var, senin boyundan yüksekte. Mutfak penceresi balkona açılıyor; bir karış ötede Umut’un balkonu.' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın tahtasında eski bir çay bardağı halkası. Melahat Hanım’dan kalma olmalı.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencere boş ve soğuk. Ece bu ocakta yemek pişirmiyor besbelli.' }],
        sonucMetni: { tamam: 'Islak toprak, tezgâhta kırıntı, çelikte bir el izi. Bu ev senden önce de birini besliyor.', eksik: 'Yorgunluk bastırıyor. Gerisine sabah bakarsın.' } },
      choices: [
        { t: 'Mutfağı baştan sona taradın.', to: 'a3b', sonuc: 'tamam', set: 'g1_iz', adim: 'e1_ev.salon' },
        { t: 'Mutfağa bir göz attın.', to: 'a3b', set: 'g1_yarim', adim: 'e1_ev.salon' }] },

    a3b: { set: 'ev', mood: 'gece', on: [], soru: 'Pencereye bir daha bakacak mısın?', lines: [
      [N, 'Kırıntıyı avucuna alıp çöpe atıyorsun. Saksıyı kimin suladığını ise hâlâ bilmiyorsun.', 'g1_iz'],
      [N, 'Tezgâha yaslanıp esniyorsun. Gerisine sabah bakarsın.', 'g1_yarim'],
      [N, 'Buzdolabında Ece’nin listesinin altında silinmiş bir satır izi var. Işığa tutunca okunuyor: “Kural 5: Çatı kapısını aç”'],
      [N, 'Gerisini silgi yemiş. Hangi çatı kapısı? Bu binanın çatısı mı var?'],
      [N, 'Balkona çıkıyorsun. Bir karış ötede Umut’un balkonu. İki balkonun arası bir karış, altı üç katlık karanlık.'],
      [N, 'Yan taraftan klavye sesi ve mırıltı: “Adam her cümlede öksürüyor ya.”'],
      [N, 'Gülüp başını kaldırıyorsun. Saçağın hemen altında küçük, karanlık bir çatı arası penceresi.'],
      [N, 'Bir saniye camda küçük bir ışık kıpırdıyor, telefon ekranı gibi. Sonra sönüyor.']],
      ipucu: 'Yukarıda bir pencere var. Bazen bakmak, görmekten çok şey söyler.',
      choices: [
        { t: 'Bekle. Işık bir daha yanacak mı?', to: 'a4_r', set: 'cati_bekle', adim: 'e1_yan.cati' },
        { t: 'Göz yanılması. İçeri gir, balkon kapısını kilitle.', to: 'a4_r', set: 'cati_yat', adim: 'e1_yan.cati' }] },

    a4_r: { set: 'kafe', on: ['ege'], lines: [
      [N, 'On dakika bekliyorsun. Işık yanmıyor. Ama içeri girerken yukarıdan tek bir öksürük duyuyorsun.', 'cati_bekle'],
      [N, 'İçeri girip balkon kapısını kilitliyorsun. İki kez.', 'cati_yat'],
      [N, 'Sabah balkon camına bantlanmış bir kâğıt buluyorsun: “İki tık: tamam. Üç tık: kayıttayım. Bir tık: iyi geceler.”', 'duvar_tik'],
      [N, 'Sabah kapının altında cevap: “Kayıt gece birde biter, sabah onda başlar. Aradaki saatler senin. U.”', 'duvar_not'],
      [N, 'Sabah merdivende Umut’la karşılaşıyorsun. Başıyla selam verip geçiyor.', 'duvar_inat']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['ege'], lines: [
      [N, 'Fincan: Moda’da, yokuşun ortasında altı masalı bir kafe. Sahibi Sevim Abla kahve makinesine “dede” diyor, çünkü her sabah homurdanarak uyanıyor.'],
      [N, 'Saat dokuz, vardiya Ege’yle. Ege yok tabii. Ege hayatında hiçbir vardiyaya zamanında gelmedi.'],
      [N, 'Dokuzu on yedi geçe Ege koşarak giriyor, elinde kask ve yarım poğaça. Önlüğü ters bağlıyor, fark ediyor, boş veriyor.'],
      ['ege', 'Vapur! Vapur kaçtı, sonra bir martı poğaçamı istedi, sonra bisikletin zinciri... Neyse. Sen buradasın. Sen her zaman buradasın. Seni seviyorum. Kahve yapar mısın?']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, martı hâlâ dışarıda.' }, { t: '(göz devir)', y: 0, cevap: 'Biliyorum. Biliyorum.' }, { t: 'On yedi dakika, Ege.', y: -1, cevap: 'On altı. Saatim ileri.' }] }],
      next: 'a4b' },

    a4b: { set: 'kafe', on: ['ege'], soru: 'Ege’nin teklifine ne diyorsun?', lines: [
      [N, 'İlk müşteri latte istiyor. Ege köpüğe kalp çiziyor. Ortaya çıkan şey düpedüz patates. Gururla servis ediyor.'],
      [N, 'Takım elbiseli bir adam giriyor, telefonda bağırıyor: “Moda’ya beş dakika diyeceğiz. Yüksek tavan. Günlüğü iki bin beş yüzden açarız.”'],
      [N, 'Gülüyor: “Kiracı mı? Kiracı gider abi. Amca yaşlı, ben hallederim.” Çıkıyor. Arkasında keskin bir nane sakızı kokusu.'],
      ['ege', 'Bir şey soracağım. Bitirme projesi. Grup arkadaşım Erasmus’a gitti. Portekiz. Beni bir mesajla bıraktı. “Bol şans.” Bol şans! Benim bir ortağa ihtiyacım var. Düzenli birine.'],
      [N, 'Proje konusu bir defterin arkasına karalanmış: “Bir semtin sesleri: kulakla çizilmiş Kadıköy haritası.”'],
      ['ege', 'Sesleri kaydedeceğiz, sonra onları çizeceğiz. Vapurun düdüğü, çarşıdaki balıkçı, eski apartmanların merdivenleri. Sen düzenlersin, ben çizerim. Mükemmel bir evlilik.'],
      [N, 'Sevim Abla mutfaktan başını uzatıp “Evlilik mi?” diye soruyor. Ege “Akademik” diye cevap veriyor.'],
      [N, 'Ortak olursan bütün dönem her akşam Ege’yle aynı masada oturacaksın. Notun da onun dağınıklığına bağlanacak.']],
      ipucu: 'Bitirme projesi bütün yılın. Kiminle yapacağın, kiminle vakit geçireceğini de belirler.',
      choices: [
        { t: '“Tamam, ortağız. Ama kayıtları ben saklarım.”', to: 'a5_r', set: 'k1_ege_ortak', guven: { ege: +1 },
          buyuk: 'Ege’yle bitirme projesine ortak oldun. Bütün dönem aynı masadasınız.' },
        { t: '“Bir şartla: bir hafta boyunca vardiyaya zamanında gel.”', to: 'a5_r', set: ['k1_ege_ortak', 'ege_sart'],
          buyuk: 'Ege’ye ortaklığı bir şartla verdin. Bir hafta boyunca saati sende.' },
        { t: '“Kusura bakma. Bu dönem kendi projemi yapacağım.”', to: 'a5_r', set: 'k1_ege_ret', guven: { ege: -1 },
          buyuk: 'Ege’nin teklifini geri çevirdin. Projeni tek başına yapacaksın.' }] },

    a5_r: { set: 'sokak', mood: G, on: ['anne'], lines: [
      ['ege', 'Kayıtlar senin, çizimler benim, kahve Sevim Abla’nın. Anlaştık. Bunu bir peçeteye yazalım mı? Yok, yazmayalım. Peçeteler kaybolur.', 'k1_ege_ortak'],
      ['ege', 'Bir hafta mı? Bir hafta! Bu bir hapis cezası. Kabul. Yarın sekiz elli dokuzda buradayım. Dokuzda değil. Sekiz elli dokuzda.', 'ege_sart'],
      ['ege', 'Anlıyorum. Gerçekten. Düzenli insanlar düzenli projeler yapar. Ben Portekiz’e bir kartpostal yazarım. “Bol şans” yazarım.', 'k1_ege_ret'],
      [N, 'Gülüyor ama süt sürahisini biraz sert bırakıyor. Sonraki lattelere kalp bile çizmiyor.', 'k1_ege_ret']],
      next: 'a5' },

    a5: { set: 'sokak', mood: G, on: ['anne'], lines: [
      [N, 'Öğle arası, Kadıköy çarşısı. Balıkçı bir kova su döküyor, su kibarca ayakkabına kadar geliyor.'],
      [N, 'Telefon çalıyor: “Annem.” Derin nefes.'],
      ['anne', 'Yerleştin mi? Ev temiz mi? Kız mı erkek mi o ev arkadaşı, söylemedin. Ne iş yapıyor? Ailesi kim? Annesinin telefonunu al bana.'],
      ['anne', 'Bak, kuzenin Burak bankaya girdi. Kadrolu. Teyzen dün aradı, iki saat anlattı. Sen hâlâ kafede kahve yapıyorsun. Dört yıl okudun, kahve yapıyorsun.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anne...', y: 0, cevap: 'Ne anne? Doğru değil mi?' }, { t: 'Burak’a selam söyle.', y: 1, cevap: 'Sen ara, sen söyle.' }, { t: '(iç çek)', y: -1 }] }],
      next: 'a5b' },

    a5b: { set: 'sokak', mood: G, on: ['anne'], soru: 'Annene Ece’yi nasıl anlatacaksın?', lines: [
      [N, 'Sesi bir an yumuşuyor: “Baban da soruyor. Söylemiyor ama soruyor. Akşam yemeğinde senin sandalyene bakıyor.”'],
      ['anne', 'Reçelleri yedin mi? Vişneyi kendim topladım. Tek başına yeme dedim. Paylaş, insanlar reçelden tanır birbirini. Ev arkadaşına ver.'],
      [N, 'Ece hakkında ne biliyorsun ki? Yirmi yedi yaşında, gece çalışıyor, kapısını kilitliyor ve ekmek kokuyor. Annen bekliyor.'],
      ['anne', 'Ee? Sustun. Kim bu kız? Bir şey sakladığın belli, sesin inceldi.']],
      ipucu: 'Annen her cevabı bir yere yazar. İzmir’den bakınca bu ev ya güvenli ya tehlikeli görünecek.',
      choices: [
        { t: '“Adı Ece. Gece çalışıyor. Kapısını kilitliyor ama iyi biri galiba.”', to: 'a6', set: 'anne_durust' },
        { t: '“Anne, tek başıma yaşıyorum aslında. Ev arkadaşı sonra gelecek.”', to: 'a6', set: 'anne_yalan' },
        { t: '“Anne, Burak’a tebrikler. Hattım çekmiyor, sonra ararım.”', to: 'a6', set: 'anne_kacir' }] },

    a6: { set: 'sokak', mood: 'gece', on: [], lines: [
      ['anne', 'Gece mi? Gece çalışan kızdan hayır gelmez. Kapı kilitleyen kızdan hiç gelmez. Ben ona bir börek yaparım, anlarım kim olduğunu.', 'anne_durust'],
      ['anne', 'Tek başına mı? İstanbul’da tek başına? Aman. Kapını iki kez kilitle. Yoğurdu açık bırakma. Bana her akşam mesaj at.', 'anne_yalan'],
      [N, 'Kapatıyorsun. On saniye sonra mesaj: “Hat çekiyordu. Balıkçıyı duydum. Burak’ı sen ara.” Annen hattı değil, seni dinliyor.', 'anne_kacir'],
      [N, 'Vardiyadan sonra Yeldeğirmeni’ne yürüyorsun. Köşede bir fırın: Gece Fırını. Vitrin buğulu, kasalarda sıcak ekmekler buhar çıkarıyor.'],
      [N, 'Arka kapısı açık. İçeride sırtı dönük biri hamur yoğuruyor. Saçlar bonenin altında, kollar omzuna kadar un.'],
      [N, 'Radyodaki şarkıya alçak, biraz kısık bir sesle eşlik ediyor.'],
      [N, 'İçeriden bir adam: “Kızım, ekmekler yanıyor!” Hamurcu dönmeden: “Yanmıyor Cemal Abi, kızarıyor.” Gülüyorlar. Sen yürüyorsun.']],
      next: 'g1ece' },

    // Mini oyun (sohbet): Ece'den ilk mesaj.
    g1ece: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eve yürürken telefonun titriyor. Ekranda Ece’nin adı var; ev arkadaşından gelen ilk mesaj bu.']],
      ipucu: 'Ece kısa yazar, nokta koymaz. Ne sorarsan sor, cevabın yarısı gelir.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Ece yazıyor. Vardiyası erken başlamış.', akis: [
        ['ece', 'selam. erken çağırdılar, çıktım'],
        ['ece', 'geç gelirim. bekleme'],
        { secenek: [
          { t: 'Tamam. Bir şey lazım mı?', y: 1, cevap: [['ece', 'yok. sağ ol'], ['ece', 'yani aslında'], ['ece', 'yok yok. sağ ol']] },
          { t: 'Çağrı merkezi gece dokuzda mı başlıyor?', y: -1, cevap: [['ece', 'bazen'], ['ece', 'müşteri uyumuyor']] },
          { t: 'Kapıyı kaç kez kilitleyeyim?', y: 0, cevap: [['ece', 'iki'], ['ece', 'her zaman iki']] }] },
        ['ece', 'buzdolabındaki listeye bak bu arada'],
        ['ece', 'kural 4 önemli'],
        { secenek: [
          { t: 'Bulaşık aynı gün. Ezberledim.', y: 1, cevap: [['ece', 'iyi. aferin'], ['ece', 'bu “aferin” şaka değil bu arada']] },
          { t: 'Kural 5 de var mıydı?', y: 0, cevap: [['ece', 'hayır'], ['ece', 'dört kural var']] },
          { t: 'Kuralları kim koydu ya?', y: -1, cevap: [['ece', 'ben. ilk ben geldim']] }] },
        ['ece', 'iyi geceler'],
        { secenek: [
          { t: 'İyi geceler. Kolay gelsin.', y: 1, cevap: [['ece', 'sana da']] },
          { t: 'Sen de iyi çalış.', y: 0 }] }],
        sonucMetni: { iyi: 'Ece bir ekmek emojisi atıyor. Sonra hemen siliyor. “Yanlış oldu.”', orta: 'Ece çevrimdışı. Son görülme: şimdi.', kotu: 'Ece mesajını görüyor. Cevap yok.' } },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'a6r', sonuc: 'iyi', set: 'g1_ece_iyi', adim: 'e1_ev.ece' },
        { t: 'Ece’yle kısa yazıştın.', to: 'a6r', set: 'g1_ece_kisa', adim: 'e1_ev.ece' }] },

    a6r: { set: 'ev', mood: 'gece', on: [], soru: 'Kayıp reçel için ne yapacaksın?', lines: [
      [N, 'Ekmek emojisi aklında kalıyor. Çağrı merkezinde ekmek mi var?', 'g1_ece_iyi'],
      [N, 'Apartman kapısı yine kâğıtla aralık tutulmuş. Kâğıdı çekiyorsun, kapı kilitleniyor.'],
      [N, 'Merdivende, senin katının da üstünden bir ses. Kapı mı, adım mı? Tam o an ışık sönüyor. Düğmeyi bulduğunda ses bitmiş.'],
      [N, 'Eve giriyorsun. Ev sessiz. Ece yok.'],
      [N, 'Buzdolabını açıyorsun. Alt raf senin. Peynir yerinde, yoğurt yerinde, beş kavanoz yerinde. Vişne reçeli yok.'],
      [N, 'Hem de “Bunu tek başına yeme” yazan. Sabah buradaydı, ilk akşam yemeğine saklamıştın.'],
      [N, 'Tezgâhta yıkanmış ama yerine konmamış bir kaşık. Yanında taze ekmek kırıntısı.'],
      [N, 'Bu evde ekmek yok ki. Sen bakkalı unuttun, Ece’nin rafında da yok. Bu kırıntı nereden düştü?']],
      ipucu: 'İlk günün ilk sorunu. Nasıl sorduğun, bu evde nasıl konuşulacağını belirler.',
      choices: [
        { t: 'Ece’ye yaz: “Vişne reçelimi gördün mü?”', to: 'a7_r', set: 'recel_mesaj', adim: 'e1_ev.recel' },
        { t: 'Buzdolabına bir post-it: “Reçel nerede? Kendisi çok üzgün.”', to: 'a7_r', set: 'recel_postit', guven: { ece: +1 }, adim: 'e1_ev.recel' },
        { t: 'Hiçbir şey söyleme. Kalan kavanozlarına kâğıt bant yapıştır, üstüne tarih yaz.', to: 'a7_r', set: 'etiket' }] },

    a7_r: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Okundu, iki mavi tik. Üç nokta beliriyor, kayboluyor, yine beliriyor. Sonra hiçbir şey.', 'recel_mesaj'],
      [N, 'Post-it’in altına gözyaşı döken bir kavanoz çiziyorsun. Çizim kötü ama kavanoz gerçekten çok üzgün görünüyor.', 'recel_postit'],
      [N, 'Kalan beş kavanoza tarihli bant yapıştırıyorsun. Kendini dedektif gibi hissedecektin. Annen gibi hissediyorsun.', 'etiket']],
      next: 'a7' },

    a7: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Çöpü indiriyorsun. Merdiven ışığı otuz saniye yanıp ikinci katta sönüyor. Karanlıkta bir çift göz.'],
      [N, 'Kocaman, gri, tombul bir kedi. İki numaranın kapısı aralanıyor. Beyaz topuzlu yaşlı bir kadın, gözlüğünün üstünden bakıyor.'],
      ['saniye', 'Işığı yak. Düğmesi orada, kedinin kafasının hizasında. Paşa karanlığı sever, ben sevmem. Sen altı numarasın, değil mi?'],
      [N, 'Işığı yakınca içerisi görünüyor: dikiş makinesi, yarım bir perde, duvarlarda kırk yılın gelinleri.'],
      ['saniye', 'Kırk yıl terzilik yaptım. Bu apartmanın bütün perdelerini ben diktim. Melahat’inkiler dahil.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Mavi kadifeler mi?', y: 1, cevap: 'Onlar. Hâlâ duruyor mu? Dursun.' }, { t: '(Paşa’yı sev)', y: 0, cevap: 'Elini kokluyor. Sevdi seni.' }] }],
      next: 'a7b' },

    a7b: { set: 'apartman', mood: 'gece', on: ['saniye'], soru: 'Saniye Teyze’ye ne soracaksın?', lines: [
      [N, 'Topuzundaki tığı çekiyor. Tığ değil, kalemmiş. Kareli küçük bir deftere bugünün tarihini yazıyor.'],
      [N, 'Sayfalar saatlerle dolu: “N. üç vuruş, 14.10.” “Ü. sürüyor, 23.40.” “E. hızlı, 04.15.” Apartmanın nabzı kayıt altında.'],
      ['saniye', 'Ne bakıyorsun öyle? Herkesin bir hobisi var. Benimki merdiven.'],
      [N, 'Merdivenin yukarısına bakıyor. Senin katın da üstünde, paslı asma kilitli demir bir kapı.'],
      ['saniye', 'Orası çatı arası. Eskiden çamaşır asardık. Sonra Nevzat kilitledi; çocuklar çıkıp sigara içiyormuş. Anahtarı Nevzat’ta. Bir de... neyse. Kimse çıkmaz oraya artık.'],
      ['saniye', 'Dün gece de biri çıktı yukarı, dörde doğru. Hafif adımlarla. Ece’nin adımı değildi ama... belki de oydu, yorgundu.'],
      [N, 'Paşa çöp torbanı müfettiş gibi kokluyor. Saniye Teyze de sana bakıyor. Sorulacak çok şey var.']],
      ipucu: 'Bu kadının defteri apartmanın hafızası. Hangi sayfayı açtırdığın önemli.',
      choices: [
        { t: '“Benden önce bu evde kim oturuyordu?”', to: 'a8', set: 'saniye_eski' },
        { t: '“Ece’yi tanıyor musunuz? Nasıl biri?”', to: 'a8', set: 'saniye_ece' },
        { t: '“Pazara gidiyorsanız çantanızı ben taşıyayım.”', to: 'a8', set: 'saniye_canta' }] },

    a8: { set: 'ev', mood: 'gece', on: [], soru: 'Mutfakta biri var. Ne yapacaksın?', lines: [
      [N, 'Saniye Teyze anlatıyor: Melahat’ten sonra ev iki yıl boş kalmış, sonra bir çift gelmiş, altı ay durmuş. Bu ev kimseyi tutmazmış.', 'saniye_eski'],
      [N, 'Saniye Teyze anlatıyor: Ece sabahları ona sıcak ekmek getirirmiş. Hangi çağrı merkezi sıcak ekmek dağıtır, bilmiyormuş. Sormamış, deftere yazmış.', 'saniye_ece'],
      [N, 'Saniye Teyze gözlüğünü çıkarıyor. “Pazartesi sekizde” diyor. “Gelirsen sana apartmanın bir sırrını söylerim.”', 'saniye_canta'],
      [N, 'Bir ses uyandırıyor seni. 04.07. Mutfaktan buzdolabının o emme sesi. Kapak açılıyor.'],
      [N, 'Kapının altından sarı bir ışık şeridi. Biri dolabın önünde. Bir kavanoz kapağı dönüyor.'],
      [N, 'Bir kaşık cama değiyor. Sonra musluk. Biri bir şey yıkıyor.'],
      [N, 'Ece mi? Ama kapı sesi duymadın. Ece’nin iki kez dönen anahtarını duymadın.'],
      [N, 'Titreyen parmaklarla yazıyorsun: “Evde misin?” Cevap hemen: “Hayır, işteyim. Neden?”'],
      [N, 'Ayağını yere koyuyorsun. Parke, ilk gün öğrendiğin gibi, ihanet ediyor. Mutfakta ses kesiliyor, ışık sönüyor.']],
      sure: 10,
      ipucu: 'Gece dörtte verdiğin karar, bu evdeki misafirin seni nasıl tanıyacağını belirler.',
      choices: [
        { t: 'Kapıyı aç ve mutfağa yürü.', to: 'a9', set: 'k1_gece_ac',
          buyuk: 'Gece dörtte kapını açıp mutfağa yürüdün. Biri seni gördü.' },
        { t: 'Duvara üç kez vur. Umut’u uyandır.', to: 'a9', set: 'k1_gece_umut', guven: { umut: +1 },
          buyuk: 'Gece dörtte Umut’u çağırdın. Bu evde artık yalnız değilsin.' },
        { t: 'Telefonun ses kaydını aç, kapına dayan ve dinle.', to: 'a9', set: 'k1_gece_kayit', varsayilan: true,
          buyuk: 'Gece dörtte kapıyı açmadın, dinledin. Elinde bir kayıt var.' }] },

    a9: { set: 'ev', mood: 'gece', son: true, delil: 'kavanoz', on: ['umut?k1_gece_umut'], lines: [
      [N, 'Kapıyı açıp mutfağa dalıyorsun, ışığı yakıyorsun. Kimse yok. Tam o sırada dış kapının kilidinden tek bir klik geliyor. Biri çıktı ve kapıyı dışarıdan bir kez kilitledi.', 'k1_gece_ac'],
      [N, 'Duvara üç kez vuruyorsun. Öbür taraftan üç vuruş. Bir dakika sonra kapında pijamalı, el fenerli Umut.', 'k1_gece_umut'],
      ['umut', 'Bi dakka. Tek klik duydum az önce. Senin kapının kilidi. Biri çıktı.', 'k1_gece_umut'],
      [N, 'Kaydı açıp kapına yaslanıyorsun. Dört dakika ses yok. Sonra çok hafif bir kapı sesi ve tek bir kilit kliği. Kayıt her şeyi sakladı.', 'k1_gece_kayit'],
      [N, 'Mutfağa giriyorsun. Tezgâh boş. Bulaşıklığın ortasında ters çevrilmiş bir şey damlıyor.'],
      [N, 'Annenin vişne reçelinin kavanozu. Boş, yıkanmış. Etiketi duruyor: “Bunu tek başına yeme.”'],
      [N, 'Kavanozu ışığa tutuyorsun. Dibinin ortasında küçük bir parmak izi: beyaz, ince, un.'],
      [N, 'Bir de kapağın içinde, sabah olmayan iki kelime, kurşun kalemle: “Teşekkür ederim.”'],
      [N, 'Dış kapının kilidi tek tur çevrilmiş. Oysa Ece hep iki kez kilitler. İlk akşam gördün.'],
      [N, 'Ece mi yalan söylüyor, yoksa bu evin senin bilmediğin bir kiracısı daha mı var?']],
      gelecek: 'Ertesi sabah buzdolabında bir post-it var. Ece’nin yazısı değil. Ve aynı sabah on bir sularında, sen okuldayken, Umut’un mikrofonu duvarın öbür tarafında bir erkek sesi kaydediyor.' }
  }
};
