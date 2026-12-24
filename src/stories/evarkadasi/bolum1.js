import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 1: "Yeni Anahtar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// {ad} Kadıköy Yeldeğirmeni'nde Lale Apartmanı'nın üçüncü katına, Ece'nin yanına taşınır. Yan dairede Umut, ev sahibi Nevzat Bey,
// kafede Ege, telefonda annen. Annenin vişne reçeli dolaptan kaybolur; gece dörtte mutfakta biri vardır.
//
// Mekânlar: apartman (merdiven, sahanlık), ev (ev içi), kafe (Fincan, Moda), sokak (Kadıköy çarşı, gündüz 'bahce' ışığı).
// Ölçerler: ece (güven), umut, ege (kalp), nevzat (güven).
// Bu bölümün bayrakları (sonraki bölümler okur):
//   umut_saka / umut_tesekkur / duvar_sor     Umut'la ilk karşılaşma
//   sardunya / yazili / anahtar_sor           Nevzat Bey'e söz ya da soru (anahtar_sor: yedek anahtarlar)
//   kural_ekle / kural_kabul / kural_soru     Ece'nin buzdolabı kuralları
//   duvar_tik / duvar_inat / duvar_not        duvara vuran Umut'a cevap
//   ege_ortak / ege_ret / ege_sart            bitirme projesi ortaklığı
//   anne_durust / anne_yalan / anne_kacir     annene ev arkadaşını anlatış
//   recel_mesaj / recel_postit / etiket       reçel kaybolunca
//   saniye_eski / saniye_ece / saniye_canta   Saniye Teyze'ye soru
//   kapi_ac / umut_cagir / kayit              gece dörtteki ses (kayit: telefon kaydı açık)
// Delil: kavanoz (son düğümde).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

// GÖREVLER VE MİNİ OYUNLAR: g1soguk soğuk açılış (gece dört, mutfak) -> a00 · g1ara ilk gece salonda tur (ara; ev plakası)
//   g1ege kafede kapanış, Ege'nin "canlı yayını" (uzun konuşma, tepki çipleri) · g1ece Ece'yle yazışma (sohbet)
//   a8 süreli karar (varsayılan: kaydı aç, dinle).
export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'e1_ev', ad: 'Yeni evin ilk gecesi', alt: 'Yeni ev, yeni ev arkadaşı, buzdolabında kurallar. Bu evde bir şey senden önce yerleşmiş.',
      adimlar: [{ id: 'anahtar', ad: 'Anahtarın kimlerde olduğunu sor' }, { id: 'salon', ad: 'Salonda bir tur at' }, { id: 'ece', ad: 'Ece’yle yazış' },
        { id: 'recel', ad: 'Reçel meselesini aç' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor · ipucu: bu evde bir kural silinmiş.' } },
    { id: 'e1_yan', ad: 'Kural 5', yan: true, alt: 'Buzdolabındaki listede silinmiş bir satır var.',
      adimlar: [{ id: 'cati', ad: 'Silinmiş kuralı oku' }],
      odul: { not: 'Bu binanın bir çatı arası var. Kimse bundan söz etmiyor.' } }],
  nodes: {
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dördü yedi geçiyor. Bir mutfakta buzdolabının kapağı açılıyor, sarı bir ışık şeridi parkeye düşüyor.'],
      [N, 'Bir kavanoz kapağı dönüyor. Bir kaşık cama değiyor. Sonra musluk.'],
      [N, 'Biri senin mutfağında, gece dörtte, bulaşık yıkıyor. Hırsız için fazla kibar.'],
      [N, 'Bu mutfağa daha dün taşındın. Anahtarı sabah aldın.']],
      next: 'a00' },

    // Mini oyun (ara): ilk gece, salonda tur.
    g1ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Duvarın öbür yanı susuyor. Ece’nin kapısı kapalı, altında ışık yok. Ev ilk kez tamamen senin.'],
      [N, 'Yeni bir eve ilk gece böyle alışılır: her köşeye bir kere bakarsın, yoksa köşeler sana bakar.']],
      ipucu: 'Bu evde senden önce yaşayanlar bir iz bırakmış olmalı. Toprağa, cama, pervaza bak.',
      oyun: { tur: 'ara', soru: 'Salonu tanı. Bu ev senden önce kimi tanıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'saksi', ad: 'Sardunya saksısı', t: 'Sardunyanın toprağı ıslak. Bugün biri sulamış. Sen değil; Ece de sardunya sulayacak birine benzemiyor.' },
          { yer: 'perde', ad: 'Mavi kadife perde', t: 'Perdenin kenarında el dikişi. Arkasında, pervazda bir avuç ekmek kırıntısı. Bu evde ekmek yok ki.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', t: 'Camda, dışarıdan, bir avuç izi. Bir karış ötede Umut’un balkonu var. Bir karış, bir adımdır.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının ortasında bir leke. Tavandaki leke İtalya’ya benziyordu, bu Kıbrıs’a benziyor. Ev bir atlas.' },
          { yer: 'gunes', ad: 'Parkedeki ışık', bos: true, t: 'Sokak lambası parkeye bir şerit çiziyor. Koridordaki geveze tahta tam bu şeridin sonunda. Aklına yaz.' }],
        sonucMetni: { tamam: 'Islak toprak, kırıntı, camda bir el. Bu ev senden önce de birini besliyor.', eksik: 'Halıya bakarken uyuyakalacaksın. Ev sırlarını yarına saklıyor.' } },
      choices: [
        { t: 'Salonu baştan sona taradın.', to: 'a3b', sonuc: 'tamam', adim: 'e1_ev.salon' },
        { t: 'Salona bir göz attın.', to: 'a3b' }] },

    // Uzun, karşılıklı konuşma: kafede kapanış, Ege'nin "canlı yayını".
    g1ege0: { set: 'kafe', mood: 'gece', on: ['ege'], lines: [
      ['ege', 'Ortağım! Bak, şimdiden kayıt tuşuna bastım. Sesin tarihe geçiyor.', 'ege_ortak'],
      ['ege', 'Kendi projen olsun. Ben de kendi podcastimi yaparım. Tek kişilik. Konuğum ben.', 'ege_ret'],
      ['ege', 'Zamanında gelecekmişim. Sekiz elli dokuz. Hatta sekiz elli sekiz. Rekor kıracağım.', 'ege_sart'],
      [N, 'Ege tezgâhı silmeye başlıyor. Sildiği yer hep aynı yer.']],
      next: 'g1ege' },

    g1ege: { set: 'kafe', mood: 'gece', on: ['ege'], tepki: [
      { satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, ciddiyim. İlk bölüm bu.' }, { t: '(göz devir)', y: 0 }, { t: 'Telif mi? Benim lafım.', y: -1, ifade: 'saskin', cevap: 'Söyleyen değil, peçeteye yazan sahibidir.' }] },
      { satir: 11, secenekler: [{ t: 'Ece hırsız değil.', y: 1, cevap: 'Tamam tamam. Hırsız değil. Belki kıyafet ödünç alıyordur.' }, { t: '(sus)', y: 0 }, { t: 'Çok komiksin Ege.', y: -1, cevap: 'Biliyorum. Kimse para vermiyor ama.' }] }],
      lines: [
      [N, 'Kapanışa yarım saat. Ege tezgâhın arkasında süt köpürtücüyü mikrofon gibi tutuyor.'],
      ['ege', 'Sayın dinleyiciler, kafeden canlı yayındayız. Bu akşamki konuğumuz yeni taşınmış biri.'],
      [N, '“Kapat şunu, müşteri var” diyorsun. Müşteri yok. Bir tek köşede uyuyan bir amca.'],
      ['ege', 'Amca da dinleyici. Uyuyan dinleyici en sadık dinleyicidir. İlk sorum: ev nasıl?'],
      [N, '“Duvar ince, kira kalın” diyorsun.'],
      ['ege', 'Bu bir podcast adı. Yazıyorum. Telif benim.'],
      [N, 'Ege peçeteye yazıyor. Sonra aynı peçeteyle tezgâhı siliyor. Telif gitti.'],
      ['ege', 'Ev arkadaşı nasıl? Tatlı mı, tuhaf mı, ikisi birden mi?'],
      [N, '“Kuralları var” diyorsun. “Yazılı. Buzdolabında. Dört madde.”'],
      ['ege', 'Kuralı olan insan bir şey saklıyordur. Benim annem bile kural koymaz, sadece bakar.'],
      [N, 'Bir an duruyorsun. Ece’nin kilitli kapısı geliyor aklına. Anahtarın iki kez dönüşü.'],
      ['ege', 'Şaka şaka. Ama iki kez kilitliyorsa ya hırsızdan korkuyordur ya hırsızdır. Üçüncüsü yok.'],
      [N, 'Ege kahkahayı basıyor. Köşedeki amca uyanıp “Hesap” diyor, yine uyuyor. Peki Ege’nin şakası neden aklına takıldı?']],
      next: 'a5' },

    // Mini oyun (sohbet): Ece yazıyor.
    g1ece: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eve yürürken telefon titriyor. Ekranda Ece. Ev arkadaşından ilk mesaj.']],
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
          { t: 'Kural 4: sabah sessizlik. Ezberledim.', y: 1, cevap: [['ece', 'iyi. aferin'], ['ece', 'bu “aferin” şaka değil bu arada']] },
          { t: 'Kural 5 de var mıydı?', y: 0, cevap: [['ece', 'hayır'], ['ece', 'dört kural var']] },
          { t: 'Kuralları kim koydu ya?', y: -1, cevap: [['ece', 'ben. ilk ben geldim']] }] },
        ['ece', 'iyi geceler'],
        { secenek: [
          { t: 'İyi geceler. Kolay gelsin.', y: 1, cevap: [['ece', 'sana da']] },
          { t: 'Sen de iyi çalış.', y: 0 }] }],
        sonucMetni: { iyi: 'Ece bir ekmek emojisi atıyor. Sonra hemen siliyor. “Yanlış oldu.”', orta: 'Ece çevrimdışı. Son görülme: şimdi.', kotu: 'Ece mesajını görüyor. Cevap yok. Mavi tik yeterince cevap.' } },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'a6r', sonuc: 'iyi', adim: 'e1_ev.ece' },
        { t: 'Ece’yle kısa yazıştın.', to: 'a6r' }] },
    a00: { set: 'apartman', mood: G, bolum: 'Bölüm 1 · Yeni Anahtar', on: [], lines: [
      [N, 'Olay şu: {ad}, sen İzmir’densin, iletişim tasarımı son sınıftasın, Moda’da bir kafede yarı zamanlı kahve yapıyorsun. Ve bugün, Kadıköy’de ilk kez kendi evine taşınıyorsun.'],
      [N, 'Yani tam kendi evin değil. Kirası ayda on sekiz bin, yarısı sende, yarısı Ece diye bir kızda. İlandan buldun, yüzünü bile görmedin.'],
      [N, 'Neden burası? Çünkü okul burada, iş burada. Bir de annenin her gün “Dön gel İzmir’e” dediği telefonlardan biraz uzakta, kendi kapını kendin kilitlemek istiyorsun.'],
      [N, 'Planın basit: bitirme projesini ver, kirayı denkleştir, bu evde bir yıl sorunsuz yaşa. Ne olabilir ki?'],
      [N, 'Kamyonet Yeldeğirmeni’nde, dar bir sokakta duruyor. Şoför “Beş dakika abi, arkadan otobüs gelir” diyor, kutuları kaldırıma atıp basıyor gaza.'],
      [N, 'On iki kutu, bir valiz, sarı bir lamba. Dört yılın özeti bu kadar. Karşı bakkalın önünde tavla oynayan iki amca zarı bırakıp seni izliyor.'],
      [N, 'Kapının üstündeki mermerde “Lale Apartmanı, 1958” yazıyor. Lalelerden biri kırık, biri de kırık yere tükenmezle yeni bir lale çizmiş. Hem de taptaze.'],
      [N, 'Altı numaranın zilinde bantla yapıştırılmış bir kâğıt: “Ece.” Bandın altından eski bir ismin harfleri göz kırpıyor ama okuyamıyorsun.'],
      [N, 'Basıyorsun, ses yok. Ece sabah yazmıştı zaten: “Ben uyuyorum, zil bozuk. Anahtarı ev sahibi Nevzat Bey getirecek, üçte.”'],
      [N, 'Bakkal bir tabure, bir çay uzatıyor: “Otur. Nevzat Bey hep geç gelir ama simitle gelir.” Kadıköy’e hoş geldin, yani.'],
      [N, 'Üçüncü katın balkonunda dört saksı sardunya. Yan balkonda bir mikrofon standı ve kurumaya asılmış tek bir çorap. Valla hüzünlü.'],
      [N, 'Üçüncü katın penceresinde perde kıpırdıyor. Ece uyumuyor muydu? Gölge sana bakıyor, perde kapanıyor.'],
      [N, 'Üçü on geçiyor, Nevzat Bey yok. Apartman kapısı katlanmış bir kâğıtla aralık tutulmuş. Bir kutu kapıyorsun, giriyorsun.']],
      next: 'a0' },

    a0: { set: 'apartman', on: ['umut'], lines: [
      [N, 'Merdiven tam kırk iki basamak. Bunu üçüncü kutuda öğreniyorsun, çünkü kutunun dibi otuz dokuzuncu basamakta pes ediyor.'],
      [N, 'Bir tava, iki kitap, çoraplara sarılmış altı kavanoz. Hepsi sırayla basamaklardan aşağı.'],
      [N, 'Kavanozlarda annenin el yazısı: vişne, ayva, salça, yine vişne. Birinde iki kez altı çizili: “Bunu tek başına yeme.”'],
      [N, 'Kaçan kavanozu bağcığı çözük bir spor ayakkabı durduruyor. Sahibi eğilip alıyor, etiketi gizli belge okur gibi okuyor.'],
      [N, 'Boynunda kocaman kulaklık, elinde ekmek ve bir yumak kablo. Saçlar dünden kalma.'],
      [N, 'Bir adım geri çekilip kavanozu sana doğru kaldırıyor. Kavanoz da sen de sağ salim.'],
      ['umut', 'Vişne. Tek başına yeme diyor. Kural koyan bir kavanoz. Saygı duydum.'],
      [N, 'Kavanozu uzatıyor ama bir an bırakmıyor. İkiniz aynı kavanoza tutunup kalıyorsunuz. Sonra bırakıp ötekileri topluyor.'],
      ['umut', 'Altı numaraya mı taşınıyorsun? Ben beşteyim. Yan kapı. Aramızda bir duvar var. İnce bir duvar. Bunu ilk gün söylemem lazım, sonra ayıp oluyor.'],
      [N, 'Kutuyu birlikte çıkarıyorsunuz. Her şıngırtıda ikiniz de donuyorsunuz, bomba imha ekibi gibi.'],
      [N, 'Sahanlıkta beş ve altı karşı karşıya. Aradaki duvar dibinde sahipsiz bir saksı: içinde toprak ve bir dondurma çubuğu.'],
      ['umut', 'O saksı kimsenin değil. Ben geldiğimde de buradaydı. Bir kere içine fesleğen ektim, biri kopardı. Bir kere nane ektim, biri kopardı. Şimdi dondurma çubuğu ektim. Bakalım.'],
      [N, 'Çubukta minicik harfler: “Lütfen koparmayın. Bu bir deney.” Gülüyorsun, o da gülüyor.'],
      [N, 'Kapısında bantlı bir not: “Kayıt var. Zile basmayın, tıklatın.” Zilin zaten çalışmadığı bir binada, ne incelik.'],
      ['umut', 'Ben ses işi yapıyorum. Podcast kurgusu. İnsanlar konuşur, ben öksürüklerini keserim. Evde çalışıyorum. Yani gündüzleri ne yaptığını duyabilirim. Gece de.'],
      [N, 'Yani olay şu: bu binada fısıldasan bile biri duyuyor. Bunu bir kenara yaz.'],
      [N, 'Bandı dişiyle yırtıp kutunun dibine yapıştırıyor, başını kaldırıyor. Senden bir cümle bekliyor. Ve belli ki bu cümle kayda geçecek.'],
      ['umut', 'Bi de, merdiven ışığı otuz saniye. Otuz birinci saniyede karanlıkta kalırsın. Benden söylemesi.']],
      ipucu: 'Bir duvarı paylaşacağın insana ilk cümle, o duvarın ne kadar ince olacağını belirler.',
      choices: [
        { t: '“O zaman şarkı söylediğimde alkışlamanı bekliyorum.”', to: 'a1', set: 'umut_saka', guven: { umut: +1 }, toast: 'Umut güldü. Bandı yanlış yere yapıştırdı.' },
        { t: '“Teşekkür ederim. Sessiz olmaya çalışırım.”', to: 'a1', set: 'umut_tesekkur' },
        { t: '“Ne kadar ince? Bir fısıltı geçer mi?”', to: 'a1', set: 'duvar_sor', guven: { umut: +1 } }] },

    a1: { set: 'ev', on: ['nevzat'], lines: [
      [N, 'Nevzat Bey seni görünce şapkasını hafifçe kaldırıyor. Eski usul selam.'],
      ['umut', 'Alkışlarım. Ama notaya göre. Yanlış notada duvara vururum.', 'umut_saka'],
      ['umut', 'Rica ederim. Ama sessiz olma. Sessiz evler tuhaf olur. İnsan kendi kalbini duyar.', 'umut_tesekkur'],
      ['umut', 'Fısıltı geçer. Kahkaha geçer. Telefonda yalan söylerken sesinin incelmesi bile geçer. Hoş geldin.', 'duvar_sor'],
      [N, 'Altı numaranın kapısında Nevzat Bey: gri yelek, cebinde şişko bir anahtarlık, elinde simit torbası. Bakkal yalan söylememiş.'],
      [N, 'Ev eski ama aydınlık. Tavanlar yüksek, parke her adımda başka nota basıyor.'],
      [N, 'Balkonda dört saksı sardunya. Toprakları kuru, yaprakları sararmış ama hâlâ çiçek açıyorlar. İnatçı şeyler.'],
      ['nevzat', 'Bunlar Melahat’in. Rahmetli eşim. Otuz bir yıl bu evde oturduk. Sonra ben kızımın yanına, Kozyatağı’na taşındım. Sardunyaları götüremedim. Bu balkonu seviyorlar.'],
      [N, 'Parmağını bir saksının toprağına sokuyor, sonra yeleğine siliyor. Tek kelime yok.'],
      [N, 'Pencerelerde mavi kadife perdeler. Eteğine minicik bir lale işlenmiş.'],
      ['nevzat', 'Perdeleri alt kattaki Saniye dikti. Kırk yıl oldu. Hâlâ sağlam. O zamanlar şeyler sağlam yapılırdı. Kiralar da insan gibiydi.'],
      [N, 'Banyoda ayaklı eski bir küvet. Bardakta tek bir sarı diş fırçası. Ece’nin.'],
      [N, 'Koridorun sonunda iki kapı. Biri senin odan, boş ve güneşli. Öbürü kapalı, kolunun üstüne havlu asılmış.'],
      ['nevzat', 'Ece kızımın odası. Gündüz uyur. Bir buçuk yıldır burada, kirasını hiç geciktirmedi. Ama hiç misafiri de olmadı. Tuhaf.'],
      [N, 'Mutfakta krem rengi kocaman bir buzdolabı. Kapağında “Kuşadası 1998” mıknatısı.'],
      ['nevzat', 'Kira ayın beşinde. Elden. Ben bankaya inanmam, evladım. Gümrükte otuz yıl çalıştım; kâğıda inanırım, ele inanırım, ekrana inanmam.'],
      [N, 'Telefonu titriyor. Ekranda “Tolga.” Bakıp suratını buruşturuyor, kapatıyor. Telefon yine titriyor.'],
      ['nevzat', 'Yeğenim. Emlakçı. Sözleşme yıl sonunda bitiyormuş, o zaman konuşurmuşuz, yeni rakamlar varmış. Rakamları o konuşur, ben konuşmam. Ben simit getiririm.'],
      [N, 'Anahtarlıktan iki anahtar çıkarıp sana veriyor. Anahtarlıkta bir orkestra kadar anahtar daha var. Biri kırmızı bir ipe bağlı. Aklında olsun.'],
      [N, 'Tezgâh çekmecesinde Melahat Hanım’ın el yazısıyla bir “Ev Defteri”: faturalar, börek tarifi, eski telefonlar.'],
      ['nevzat', 'Bunu da Melahat tutardı. Ben atamadım. Siz de atmayın. Tarifler iyidir. İrmik helvasını deneyin. Ben deneyemedim. Yalnız insan helva yapmaz.'],
      [N, 'Kapıda durup balkona bir daha bakıyor. Ağzını açıp kapatıyor. Bir şey isteyecek de utanıyor gibi.'],
      ['nevzat', 'Bir de, evladım. Bu evi seviyorum. Kimse onu otel yapmasın. Neyse. Hayırlı olsun.'],
      [N, '“Otel” lafı nereden çıktı şimdi? Sormaya kalmadan bastonunu alıyor.'],
      [N, 'Elindeki iki anahtar hâlâ ılık. Yeni anahtar, yeni ev. Bakalım bu kapı kime açılacak.']],
      ipucu: 'Yaşlı bir adamın gözünün balkonda kalması bir şey ister. Kâğıda inanan birine kâğıt sormak da bir şeydir.',
      choices: [
        { t: '“Sardunyaları ben sularım, Nevzat Bey. Söz.”', to: 'a2', set: 'sardunya', guven: { nevzat: +1 }, toast: 'Nevzat Bey’in bıyığı kıpırdadı.' },
        { t: '“Yeni rakamları yazılı alabilir miyim? Ben de kâğıda inanırım.”', to: 'a2', set: 'yazili' },
        { t: '“Bu evin başka kimde anahtarı var?”', to: 'a2', set: 'anahtar_sor', adim: 'e1_ev.anahtar' }] },

    a2: { set: 'ev', on: ['ece'], lines: [
      ['nevzat', 'Sabah suyu sever. Akşam değil. Melahat sabah sulardı, kahvesini içerken. Sen de öyle yap.', 'sardunya'],
      [N, 'Kapının kolunu bir süre bırakmıyor. Sonra her basamakta bir nefes mola vererek iniyor.', 'sardunya'],
      ['nevzat', 'Yazılı. Tabii. Tolga’ya söylerim. Tolga her şeyi yazar zaten. Bazen ben söylemeden yazar.', 'yazili'],
      ['nevzat', 'Bende bir takım var. Ece kızımda bir takım. Şimdi sende bir takım. Başka kimse yok. Olmaması lazım.', 'anahtar_sor'],
      [N, 'Başparmağı kırmızı ipin üstünde duruyor. “Olmaması lazım” derken neden duraksadı ki? Sormana kalmadan kapı kapanıyor.', 'anahtar_sor'],
      [N, 'Akşam yedi. Kutuların yarısı açık. Ev arkadaşını hâlâ görmedin, sadece mesajlarını.'],
      [N, 'İlanı şöyleydi: “Sessiz, düzenli ev arkadaşı arıyorum. Gece çalışıyorum.” Telefonda on dört dakika konuştunuz, on ikisinde o soru sordu.'],
      [N, 'İlk sorusu da şuydu: “Gece dörtte kapı sesi seni uyandırır mı?” Sen de rahat rahat hayır dedin. Bakalım.'],
      [N, 'Saat beşte onun kapısının önünden geçerken içeriden bir öksürük duymuştun. Sonra uzun bir sessizlik.'],
      [N, 'Ama Ece altıda dışarıdan geliyor. Yani içeride değilmiş. O zaman öksüren kim? Eski ev, borular öksürür. Kendine öyle diyorsun.'],
      [N, 'Anahtar bir değil iki kez dönüyor. İçeri girince kapıyı yine iki kez kilitliyor. Ayakkabılarını cetvelle ölçmüş gibi diziyor.'],
      [N, 'Uzun boylu, saçlar sımsıkı toplanmış, hardal rengi mont. Üstünden sıcak bir koku geliyor. Ekmek mi bu?'],
      ['ece', 'Merhaba. Ben Ece. Hoş geldin. Kutuların için üzgünüm, yardım edemedim. Vardiya.'],
      [N, 'Bu soru gecenin dördünde ne işine yarayacak, onu henüz bilmiyorsun.'],
      [N, 'Elleri kuru, parmak uçları çatlak, tırnaklar kısacık. Tokalaşmayı acil bir iş gibi bitiriyor.'],
      ['ece', 'Çağrı merkezi. Gece vardiyası. Bir bankanın kayıp kart hattı. İnsanlar gece üçte kartlarını kaybeder, bilmezsin. Ben de gündüz uyurum.'],
      [N, 'Su içiyor, bardağı yıkıyor, kuruluyor, yerine koyuyor. On beş saniye. Saatin içinde yaşıyor bu kız.'],
      ['ece', 'Kutuların kaç tane? On iki mi? Ben buraya iki valizle geldim. Bir buçuk yıl oldu, hâlâ iki valiz. Eşyalar insanı bir yere bağlar. Ben bağlanmayı sevmem.'],
      [N, 'Bir kutuda fakülteden kalma bir apartman maketin var. Ece eğilip bakıyor, minicik balkona minicik bir saksı yapıştırmışsın.'],
      ['ece', 'Bunu sen mi yaptın? Saksısı bile var. Ben de bir şey yapardım eskiden. Elimle. Neyse. Önemli değil.'],
      [N, '“Elinle ne yapardın?” diye soruyorsun. “Hiç” diyor. “Eskiden. Boş ver.” Ve konuyu kapatıyor, kapıyı kapatır gibi.'],
      [N, 'Ne yapardı? Soramadan doğruluyor, montunun cebini yokluyor, eli boş çıkıyor.'],
      [N, 'Buzdolabına kendi listesini yapıştırıyor. Çıktısı alınmış, kenarları cetvelle kesilmiş gibi.'],
      [N, 'Listede şöyle yazıyor: “Kural 1: Dolabın üst rafı benim, alt rafı senin. Kural 2: Kapım kapalıysa çalma. Kural 3: Gece dörtte gelirsem bir şey sorma. Kural 4: Bulaşık aynı gün.”'],
      [N, 'Odasına girip kilitliyor. Bir dakika sonra kapı aralanıyor, kafasını uzatıyor.'],
      ['ece', 'Bir şey eklemek istersen, listenin altında yer var. Kalem buzdolabının üstünde. Bir de... kusura bakma, ben kapıyı kilitlerim. Alışkanlık. Seninle ilgili değil.'],
      [N, 'Buzdolabının üstünde ucu açılmış bir kalem. Listenin altında beş satır boşluk. Ne yazıyorsun?'],
      [N, 'Kalemi alıyorsun. Bir ev arkadaşlığının ilk imzası bu, abartmayalım ama öyle.'],
      ['ece', 'Bir de... gece bir ses duyarsan korkma. Bina eski. Kendi kendine konuşur.'],
      [N, 'Bunu neden şimdi söyledi? Hem de gözünü kaçırarak.']],
      ipucu: 'Kuralları yazan kişiye kendi kuralını yazmak bir ortaklıktır. Kural 3’ü sormak ise bir kapıyı zorlamak.',
      choices: [
        { t: 'Altına yaz: “Kural 5: Pazar kahvaltısı ortak.”', to: 'a3', set: 'kural_ekle', guven: { ece: +1 }, toast: 'Ece listeye uzun uzun baktı.' },
        { t: 'Hiçbir şey yazma. “Tamam, anlaştık” de.', to: 'a3', set: 'kural_kabul' },
        { t: '“Kural 3 neden var? Dörtte ne oluyor?”', to: 'a3', set: 'kural_soru', guven: { ece: -1 } }] },

    a3: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece listeye bakıyor. Sonra sana. Sonra yine listeye.'],
      ['ece', 'Pazar kahvaltısı. Ben pazar sabahı altıda gelirim. Yedide uyurum. Kahvaltıyı sekizde yaparsak... uyumam. Olur. Bir kere olur.', 'kural_ekle'],
      [N, 'Kalemi alıp cümlenin yanına küçük bir yıldız çiziyor. Bir ucu uzun kalıyor. Bu sefer bırakıyor.', 'kural_ekle'],
      ['ece', 'Teşekkür ederim. Kurallar bitince insanlar rahat eder. Ben rahat insanları severim.', 'kural_kabul'],
      ['ece', 'Dörtte vardiya biter. Eve gelirim. Yorgunumdur. Konuşmak istemem. Bu kadar. Başka bir şey yok.', 'kural_soru'],
      [N, 'Gözü bir an kendi kapısına kayıyor. Gülümsüyor ama gülümseme bir saniye rötarlı geliyor.', 'kural_soru'],
      [N, 'Biraz sonra çıkıyor: siyah pantolon, siyah tişört. Kulaklığı takıyor ama müzik açmıyor.'],
      ['ece', 'Buzdolabında ne varsa ye. Alt raf senin ama üst raftan da alabilirsin. Yalnızca söyle. Söylersen sorun olmaz. Söylemezsen... kimse bilmez zaten. Neyse. İyi geceler.'],
      [N, '“Söylemezsen kimse bilmez” lafı biraz tuhaf geldi. Ama ilk gün, kim takılır?'],
      [N, 'Gece on bir. Ece çıktı, kapıyı dışarıdan iki kez kilitledi. Ev bu gece senin.'],
      [N, 'Telefondan müzik açıp nakarata katılıyorsun. Nasılsa kimse yok, di mi?'],
      [N, 'Duvar bir kez vuruyor. Müziği kesince susuyor, açınca yine vuruyor. Bu sefer ritimle. Duvarın müzik zevki varmış.'],
      [N, 'Öbür taraf Umut’un odası. Sabırlı bir ses geliyor: “Bölüm on iki. Baştan alıyorum.”'],
      [N, 'Kayıt yapıyormuş. Senin nakarat da tam konuğun cümlesinin ortasına girdi. Tebrikler, ilk gecende podcast’e çıktın.'],
      [N, 'Duvarda tavandan yere inen ince bir çatlak. Öbür tarafında bir mikrofon, bir masa, bir insan.'],
      [N, 'Ece’den mesaj: “Ocağı kapattın mı? Eski ocak.” Bakıyorsun. Kapalı.'],
      [N, 'Duvar susuyor. Sonra çok hafif bir tık. Soru gibi. Cevap bekliyor.'],
      [N, 'Duvarın öbür tarafındaki adam, senin ne yapacağını bekliyor. Sen de ne yapacağını bilmiyorsun.']],
      ipucu: 'Bir duvar bir dil olabilir. İlk kelimeyi kim söylerse o dilin kurallarını da o koyar.',
      choices: [
        { t: 'Duvara bir kez tıkla. Özür gibi.', to: 'g1ara', set: 'duvar_tik', guven: { umut: +1 }, toast: 'Duvar iki kez tıkladı. Sanki “tamam” dedi.' },
        { t: 'Müziği biraz daha aç. Burası senin evin de.', to: 'g1ara', set: 'duvar_inat', guven: { umut: -1 } },
        { t: 'Bir kâğıda “Pardon. Saat kaça kadar kayıt?” yaz, kapısının altından at.', to: 'g1ara', set: 'duvar_not', guven: { umut: +1 } }] },

    a3b: { set: 'ev', mood: 'gece', on: [], adim: 'e1_yan.cati', lines: [
      [N, 'Ece gitti. Ev senin. Ama ev de pek senin gibi davranmıyor, sanki birini bekliyor.'],
      [N, 'Gece yarısı, uyku yok. Tavandaki lekelerden biri İtalya’ya benziyor, çizmenin ucu kırık.'],
      [N, 'Çıplak ayakla evi geziyorsun. Koridorun ortasındaki tahta en geveze olanı. Aklına yaz, gece lazım olur.'],
      [N, 'Buzdolabında Ece’nin listesinin altında silinmiş bir satır izi var. Işığa tutunca okunuyor: “Kural 5: Çatı kapısını aç”'],
      [N, 'Gerisini silgi yemiş. Hangi çatı kapısı? Bu binanın çatısı mı var?'],
      [N, 'Balkona çıkıyorsun. Sardunyalar parmaklarına keskin, yeşil bir koku bırakıyor. Karşıda biri gece yarısı ütü yapıyor. Allah sabır versin.'],
      [N, 'Bir karış ötede Umut’un balkonu. İki balkonun arası bir karış, altı üç katlık karanlık.'],
      [N, 'Yan taraftan klavye sesi ve mırıltı: “Adam her cümlede öksürüyor ya.”'],
      [N, 'Gülüp başını kaldırıyorsun. Saçağın hemen altında küçük, karanlık bir çatı arası penceresi.'],
      [N, 'Bir saniye camda küçük bir ışık kıpırdıyor, telefon ekranı gibi. Sonra sönüyor.'],
      [N, 'Yorgunsun, göz yanılması herhalde. İçeri girip balkon kapısını kilitliyorsun. İki kez.'],
      [N, 'Yatağa girerken aklında tek bir cümle dönüyor: “Kural 5: Çatı kapısını aç.” Kim, kime, neden yazdı bunu?'],
      [N, 'Gözlerini kapatıyorsun. Duvarın öbür tarafında Umut hâlâ birinin öksürüğünü kesiyor.']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['ege'], lines: [
      [N, 'Ertesi sabah. Uyku yarım, kafa yarım.'],
      [N, 'Sabah camında bantlı bir kâğıt. Umut gece balkondan uzanıp yapıştırmış. Komşuluk akrobasiyle başlıyor.', 'duvar_tik'],
      [N, 'Kâğıtta: “İki tık: tamam. Üç tık: kayıttayım. Bir tık: iyi geceler.” Artık resmen bir duvar dilin var.', 'duvar_tik'],
      [N, 'Sabah kapının altında cevap: “Kayıt gece birde biter, sabah onda başlar. Aradaki saatler senin. U.”', 'duvar_not'],
      [N, 'Sabah merdivende Umut’la karşılaşıyorsun. Başıyla selam verip geçiyor. Duvar da ince, komşu da. Ama soğuk.', 'duvar_inat'],
      [N, 'Fincan: Moda’da, yokuşun ortasında altı masalı bir kafe. Sahibi Sevim Abla kahve makinesine “dede” diyor, çünkü her sabah homurdanarak uyanıyor.'],
      [N, 'Saat dokuz, vardiya Ege’yle. Ege yok tabii. Ege hayatında hiçbir vardiyaya zamanında gelmedi.'],
      [N, 'Dokuzu on yedi geçe Ege koşarak giriyor, elinde kask ve yarım poğaça. Önlüğü ters bağlıyor, fark ediyor, boş veriyor.'],
      ['ege', 'Vapur! Vapur kaçtı, sonra bir martı poğaçamı istedi, sonra bisikletin zinciri... Neyse. Sen buradasın. Sen her zaman buradasın. Seni seviyorum. Kahve yapar mısın?'],
      [N, 'İlk müşteri latte istiyor. Ege köpüğe kalp çiziyor. Ortaya çıkan şey düpedüz patates. Gururla servis ediyor.'],
      [N, 'Saat onda ağlayan bir bebekle bir kadın giriyor. Ege bir kaşıkla kavanoz kapağına ritim tutuyor. Bebek susuyor, kadın gülüyor, Ege reverans yapıyor.'],
      ['ege', 'Gördün mü? Her sesin bir işi var. Kapak sesi bebek susturur, vapur düdüğü insanı koşturur. Ben buna ses haritası diyorum.'],
      [N, 'Ege’yle aynı fakültedesiniz. Hep arka sırada çizim yapar. Hocalar adını unutur, çizimlerini unutmaz.'],
      [N, 'Takım elbiseli bir adam giriyor, telefonda bağırıyor: “Moda’ya beş dakika diyeceğiz. Yüksek tavan. Günlüğü iki bin beş yüzden açarız.”'],
      [N, 'Gülüyor: “Kiracı mı? Kiracı gider abi. Amca yaşlı, ben hallederim.” Çıkıyor. Arkasında keskin bir nane sakızı kokusu.'],
      [N, 'Ege arkasından bakıyor: “Emlakçılar. Hepsi aynı parfümü sıkıyor, toptan alıyorlar herhalde.”'],
      ['ege', 'Bir şey soracağım. Bitirme projesi. Grup arkadaşım Erasmus’a gitti. Portekiz. Beni bir mesajla bıraktı. “Bol şans.” Bol şans! Benim bir ortağa ihtiyacım var. Düzenli birine.'],
      [N, 'Proje konusu bir defterin arkasına karalanmış: “Bir semtin sesleri: kulakla çizilmiş Kadıköy haritası.”'],
      ['ege', 'Sesleri kaydedeceğiz, sonra onları çizeceğiz. Vapurun düdüğü, çarşıdaki balıkçı, eski apartmanların merdivenleri. Sen düzenlersin, ben çizerim. Mükemmel bir evlilik.'],
      [N, 'Sevim Abla mutfaktan başını uzatıp “Evlilik mi?” diye soruyor. Ege “Akademik” diye cevap veriyor. Sevim Abla gözlerini tavana dikip geri giriyor.'],
      [N, 'Ege yarım poğaçayla sana bakıyor. Bir şey isteyince gözleri iki beden büyüyor.'],
      ['ege', 'Ha bir de, cevabı hemen verme. Ama hemen ver. Yani... sen bilirsin.'],
      [N, 'Ege bekliyor. Poğaçası da bekliyor. Martı da dışarıda bekliyor.']],
      ipucu: 'Dağınık birine ortak olmak, onun dağınıklığına da ortak olmak demek. Şart koymak da bir ortaklık biçimidir.',
      choices: [
        { t: '“Tamam, ortağız. Ama kayıtları ben saklarım.”', to: 'g1ege0', set: 'ege_ortak', guven: { ege: +1 }, toast: 'Ege poğaçasını sana uzattı. Yarısını.' },
        { t: '“Kusura bakma. Bu dönem kendi projemi yapacağım.”', to: 'g1ege0', set: 'ege_ret', guven: { ege: -1 } },
        { t: '“Bir şartla: bir hafta boyunca vardiyaya zamanında gel.”', to: 'g1ege0', set: 'ege_sart' }] },

    a5: { set: 'sokak', mood: G, on: ['anne?anne_durust'], lines: [
      [N, 'Ege sevinçten tezgâha bir yumruk vuruyor. Sevim Abla’nın dede makinesi korkup bir buhar salıyor.'],
      ['ege', 'Kayıtlar senin, çizimler benim, kahve Sevim Abla’nın. Anlaştık. Bunu bir peçeteye yazalım mı? Yok, yazmayalım. Peçeteler kaybolur.', 'ege_ortak'],
      ['ege', 'Anlıyorum. Gerçekten. Düzenli insanlar düzenli projeler yapar. Ben Portekiz’e bir kartpostal yazarım. “Bol şans” yazarım.', 'ege_ret'],
      [N, 'Gülüyor ama süt sürahisini biraz sert bırakıyor. Sonraki lattelere kalp bile çizmiyor.', 'ege_ret'],
      ['ege', 'Bir hafta mı? Bir hafta! Bu bir hapis cezası. Kabul. Yarın sekiz elli dokuzda buradayım. Dokuzda değil. Sekiz elli dokuzda.', 'ege_sart'],
      [N, 'Öğle arası, Kadıköy çarşısı. Balıkçı bir kova su döküyor, su kibarca ayakkabına kadar geliyor.'],
      [N, 'Telefon çalıyor: “Annem.” Derin nefes. Annenle konuşmak kutu taşımak gibi, nefesi baştan ayarlaman lazım.'],
      ['anne', 'Yerleştin mi? Ev temiz mi? Kız mı erkek mi o ev arkadaşı, söylemedin. Ne iş yapıyor? Ailesi kim? Annesinin telefonunu al bana.'],
      [N, 'Sesi hoparlörden öyle taşıyor ki yandaki balıkçı bile dönüp bakıyor.'],
      ['anne', 'Bak, kuzenin Burak bankaya girdi. Kadrolu. Teyzen dün aradı, iki saat anlattı. Sen hâlâ kafede kahve yapıyorsun. Dört yıl okudun, kahve yapıyorsun.'],
      [N, 'Sesi bir an yumuşuyor: “Baban da soruyor. Söylemiyor ama soruyor. Akşam yemeğinde senin sandalyene bakıyor.”'],
      ['anne', 'Reçelleri yedin mi? Vişneyi kendim topladım. Tek başına yeme dedim. Paylaş, insanlar reçelden tanır birbirini. Ev arkadaşına ver.'],
      [N, 'Annen için reçel bir dildir. Komşuya reçel gider, küsler reçelle barışır. Bir kavanoz reçel, imzalı bir anlaşma.'],
      [N, 'Balıkçı bağırıyor: “Taze, canlı!” Annen anında: “Balık mı alıyorsun? Kadıköy’de pahalı, sakın.”'],
      [N, 'Ece hakkında ne biliyorsun ki? Yirmi yedi yaşında, gece çalışıyor, kapısını kilitliyor ve ekmek kokuyor. Annen bekliyor.'],
      ['anne', 'Ee? Sustun. Kim bu kız? Bir şey sakladığın belli, sesin inceldi.'],
      [N, 'Ne diyeceksin? Doğruyu mu, işine geleni mi?']],
      ipucu: 'Annene anlattığın şey, annenin ilk ziyaretinde kapıdan girecek şeydir.',
      choices: [
        { t: '“Adı Ece. Gece çalışıyor. Kapısını kilitliyor ama iyi biri galiba.”', to: 'a6', set: 'anne_durust', toast: 'Annen “galiba” kelimesini not etti.' },
        { t: '“Anne, tek başıma yaşıyorum aslında. Ev arkadaşı sonra gelecek.”', to: 'a6', set: 'anne_yalan' },
        { t: '“Anne, Burak’a tebrikler. Hattım çekmiyor, sonra ararım.”', to: 'a6', set: 'anne_kacir' }] },

    a6: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Annen kapatınca balıkçının sesi daha da yükseliyor. Kadıköy hiç susmuyor.'],
      ['anne', 'Gece mi? Gece çalışan kızdan hayır gelmez. Kapı kilitleyen kızdan hiç gelmez. Ben ona bir börek yaparım, anlarım kim olduğunu.', 'anne_durust'],
      ['anne', 'Tek başına mı? İstanbul’da tek başına? Aman. Kapını iki kez kilitle. Yoğurdu açık bırakma. Bana her akşam mesaj at.', 'anne_yalan'],
      [N, 'Tam yalanı söylerken balıkçı yine bağırıyor: “Canlı, canlı!” Annen bir an susuyor. Sonra kapatıyor.', 'anne_yalan'],
      [N, 'Kapatıyorsun. On saniye sonra mesaj: “Hat çekiyordu. Balıkçıyı duydum. Burak’ı sen ara.” Annen hattı değil, seni dinliyor.', 'anne_kacir'],
      [N, 'Vardiyadan sonra Yeldeğirmeni’ne yürüyorsun. Sokak lambalarından biri yanıyor, biri yanmıyor, biri karar veremiyor.'],
      [N, 'Duvarlarda grafitiler. Birinde sadece bir cümle: “Burada da biri yaşıyor.”'],
      [N, 'Köşede bir fırın: Gece Fırını. Vitrin buğulu, kasalarda sıcak ekmekler buhar çıkarıyor.'],
      [N, 'Arka kapısı açık. İçeride sırtı dönük biri hamur yoğuruyor. Saçlar bonenin altında, kollar omzuna kadar un.'],
      [N, 'Radyodaki şarkıya alçak, biraz kısık bir sesle eşlik ediyor. Bu ses tanıdık mı? Bugün o kadar çok ses duydun ki karıştı.'],
      [N, 'İçeriden bir adam: “Kızım, ekmekler yanıyor!” Hamurcu dönmeden: “Yanmıyor Cemal Abi, kızarıyor.” Gülüyorlar. Sen yürüyorsun.'],
      [N, 'Apartman kapısı yine kâğıtla aralık tutulmuş. Kim tutuyor bunu açık, neden? Kâğıdı çekiyorsun, kapı kilitleniyor.'],
      [N, 'Merdivende, senin katının da üstünden bir ses. Kapı mı, adım mı? Tam o an ışık sönüyor. Düğmeyi bulduğunda ses bitmiş.'],
      [N, 'Yukarıdan gelen ses neydi? Bu binada senin üstünde kimse oturmuyor ki. Sadece o kilitli çatı arası var.'],
      [N, 'Merdiveni sayarak çıkıyorsun. Otuz dokuzuncu basamak bu sefer de gıcırdıyor. Bu binanın her şeyi konuşuyor valla.']],
      next: 'g1ece' },

    a6r: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Kapıyı iki kez kilitliyorsun. Neden bilmiyorsun. Bu binada herkes öyle yapıyor galiba.'],
      [N, 'Eve giriyorsun. Ev sessiz. Ece yok.'],
      [N, 'Ayakların isyanda. Kafanda tek şey var: ekmek, peynir, annenin vişne reçeli.'],
      [N, 'Buzdolabını açıyorsun. Alt raf senin. Peynir yerinde, yoğurt yerinde, beş kavanoz yerinde. Vişne reçeli yok.'],
      [N, 'Hem de “Bunu tek başına yeme” yazan. Sabah buradaydı, ilk akşam yemeğine saklamıştın.'],
      [N, 'Ece’nin rafında tereyağı, yumurta, bir de üstünde Ece yazan bir kap. Kap boş.'],
      [N, 'Tezgâhta yıkanmış ama yerine konmamış bir kaşık. Yanında taze ekmek kırıntısı.'],
      [N, 'Ece’nin kapısı kilitli. Montu yok, ayakkabıları yok. Çıkmış. Saat dokuz, vardiyası on birde değil miydi?'],
      [N, 'Bu evde ekmek yok ki. Sen bakkalı unuttun, Ece’nin rafında da yok. Bu kırıntı nereden düştü?'],
      [N, 'Kokluyorsun. Aptal gibi hissediyorsun ama kokluyorsun. Fırından yeni çıkmış ekmek kokusu. Aynı Ece’nin üstündeki gibi.'],
      [N, 'Belki başka yere koydun? Dolapları açıyorsun, kutuları açıyorsun. Yok. Kaşık var, kırıntı var, kavanoz yok.'],
      [N, 'Telefon elinde, ekranda Ece. Kural 1: üst raf onun, alt raf senin. Alt raf, kâğıt üstünde, senindi.'],
      [N, 'Ve ilk gün, ilk akşam, ilk kavanoz. Ne yapacaksın bu iş için?']],
      ipucu: 'Bir ev arkadaşına ilk suçlama nasıl söylenirse, sonrakiler de öyle söylenir. Sessizlik de bir yöntemdir.',
      choices: [
        { t: 'Ece’ye yaz: “Vişne reçelimi gördün mü?”', to: 'a7', set: 'recel_mesaj', adim: 'e1_ev.recel', guven: { ece: -1 } },
        { t: 'Buzdolabına bir post-it: “Reçel nerede? Kendisi çok üzgün.”', to: 'a7', set: 'recel_postit', adim: 'e1_ev.recel', guven: { ece: +1 } },
        { t: 'Hiçbir şey söyleme. Kalan kavanozlarına kâğıt bant yapıştır, üstüne tarih yaz.', to: 'a7', set: 'etiket' }] },

    a7: { set: 'apartman', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Bu arada aklında bir şey daha var: Ece kapıyı hep iki kez kilitliyor. Kimden korkuyor bu kız? Yoksa kimi koruyor?'],
      [N, 'Ne yaptıysan yaptın. Ama içindeki ses susmuyor: “Ya bu daha başlangıçsa?”'],
      [N, 'Okundu, iki mavi tik. Üç nokta beliriyor, kayboluyor, yine beliriyor. Sonra hiçbir şey.', 'recel_mesaj'],
      [N, 'Post-it’in altına gözyaşı döken bir kavanoz çiziyorsun. Çizim kötü ama kavanoz gerçekten çok üzgün görünüyor.', 'recel_postit'],
      [N, 'Kalan beş kavanoza tarihli bant yapıştırıyorsun. Kendini dedektif gibi hissedecektin. Annen gibi hissediyorsun. Daha korkunç.', 'etiket'],
      [N, 'Çöpü indiriyorsun. Merdiven ışığı otuz saniye yanıp ikinci katta sönüyor. Karanlıkta bir çift göz.'],
      [N, 'Kocaman, gri, tombul bir kedi. Paspasta “Hoş geldiniz” yazıyor, kedinin suratında hiç öyle yazmıyor.'],
      [N, 'İki numaranın kapısı aralanıyor. Beyaz topuzlu yaşlı bir kadın, gözlüğünün üstünden bakıyor.'],
      ['saniye', 'Işığı yeniden yak, {kh}. Düğmesi orada, duvarda, kedinin kafasının hizasında. Paşa karanlığı sever, ben sevmem. Sen altı numarasın, değil mi? Yeni gelen.'],
      [N, 'Düğmeye basıyorsun. Işık yanıyor. Kedi gözünü bile kırpmıyor.'],
      [N, 'Işığı yakınca içerisi görünüyor: dikiş makinesi, yarım bir perde, duvarlarda kırk yılın gelinleri.'],
      ['saniye', 'Kırk yıl terzilik yaptım. Bu apartmanın bütün perdelerini ben diktim. Melahat’inkiler dahil. Sizin salonda mavi kadife var mı hâlâ? Var mı? Ben diktim.'],
      ['saniye', 'Ben bu merdivende her sesi bilirim, {kh}. Nevzat’ın bastonu üç vuruş. Umut’un ayakkabısı sürür. Ece kızın adımları hızlı, hep hızlı. Senin adımın daha yok bende. Yazacağım.'],
      [N, 'Topuzundaki tığı çekiyor. Tığ değil, kalemmiş. Kareli küçük bir deftere bugünün tarihini yazıyor.'],
      [N, 'Sayfalar saatlerle dolu: “N. üç vuruş, 14.10.” “Ü. sürüyor, 23.40.” “E. hızlı, 04.15.” Apartmanın nabzı kayıt altında.'],
      ['saniye', 'Ne bakıyorsun öyle? Herkesin bir hobisi var. Benimki merdiven.'],
      ['saniye', 'Bunu kimse bilmez. Sen de bilme. Ama bir gün bir şey kaybolursa, bir gün biri bir şey sorarsa, ben bilirim. Otuz yıl önce Paşa’nın annesinin mamasını çalan çocuğu ben buldum.'],
      [N, 'Çöp torbanı gösteriyor: “Kapıya bırakma. Sabah yedide Recep alır. Kapıcı yok artık bu binada. Benim defterim var.”'],
      [N, 'Merdivenin yukarısına bakıyor. Senin katın da üstünde, paslı asma kilitli demir bir kapı.'],
      ['saniye', 'Orası çatı arası. Eskiden çamaşır asardık. Sonra Nevzat kilitledi; çocuklar çıkıp sigara içiyormuş. Anahtarı Nevzat’ta. Bir de... neyse. Kimse çıkmaz oraya artık.'],
      ['saniye', 'Dün gece de biri çıktı yukarı. Dörde doğru. Hafif adım. Ece’nin adımı değildi. Belki de oydu, yorgundu. Yaşlandım. Kulaklarım artık eskisi gibi dikiş tutmuyor.'],
      [N, 'Paşa çöp torbanı müfettiş gibi kokluyor. Saniye Teyze de sana bakıyor. Sorulacak çok şey var.'],
      ['saniye', 'Hadi sor bakalım. Yaşlı kadının dili bu saatte çözülür.'],
      [N, 'Paşa esniyor. O bu hikâyeleri çok dinledi.']],
      ipucu: 'Bir apartmanın hafızası bazen ikinci katta oturur. Neyi sorduğun, onun defterine ne yazacağını belirler.',
      choices: [
        { t: '“Benden önce bu evde kim oturuyordu?”', to: 'a8', set: 'saniye_eski' },
        { t: '“Ece’yi tanıyor musunuz? Nasıl biri?”', to: 'a8', set: 'saniye_ece' },
        { t: '“Yarın pazara gidiyorsanız çantanızı ben taşıyayım.”', to: 'a8', set: 'saniye_canta', toast: 'Saniye Teyze defterine bir yıldız çizdi.' }] },

    a8: { tel: { ad: 'Ece', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Saniye Teyze defterini kapatıyor. “Hadi, iyi geceler” diyor. “Kapını iki kez kilitle. Bu binada herkes öyle yapar. Neden diye sorma.”'],
      ['saniye', 'Melahat öldükten sonra iki yıl boş kaldı. Sonra bir çift geldi, altı ay durdu. Sonra bir öğrenci, üç ay. Sonra Ece. Bu ev kimseyi tutmaz, {kh}. Ya da kimse bu evi tutmaz.', 'saniye_eski'],
      ['saniye', 'Ece kız iyidir. Kibar. Bana ekmek getirir, sabahları. Sıcak ekmek. Hangi çağrı merkezi sıcak ekmek verir, bilmem. Sormam. Ben sormam. Yazarım.', 'saniye_ece'],
      ['saniye', 'Pazartesi pazarı. Sekizde. Çantam tekerlekli ama tekerleği yamuk. Gelirsen sana kurabiye yaparım. Ve sana bir sır söylerim. Küçük bir sır. Apartman sırrı.', 'saniye_canta'],
      [N, 'Gece. Duvar sessiz. Uzaktan bir vapur düdüğü.'],
      [N, 'Annenden mesaj: “Kapıyı iki kez kilitle.” Bir de: “Reçeli ev arkadaşınla paylaştın mı?” Cevap yok. Reçel tam yaraya bastı.'],
      [N, 'Ege’den mesaj: kafenin kapısında sekiz elli sekizi gösteren bir saat fotoğrafı. “Provası. Yarın gerçeği.”', 'ege_sart'],
      [N, 'Ege’den mesaj: kulaklıklı bir vapur bacası çizimi. “Proje logosu. Ortağımın onayına sunulur.”', 'ege_ortak'],
      [N, 'Duvardan tek bir tık. İyi geceler.', 'duvar_tik'],
      [N, 'Bir ses uyandırıyor seni. 04.07. Mutfaktan buzdolabının o emme sesi. Kapak açılıyor.'],
      [N, 'Kapının altından sarı bir ışık şeridi. Biri dolabın önünde. Bir kavanoz kapağı dönüyor.'],
      [N, 'Bir kaşık cama değiyor. Sonra musluk. Biri bir şey yıkıyor.'],
      [N, 'Kalbin kulaklarında. Gece dörtte, senin mutfağında, biri bulaşık yıkıyor. Hırsız için fazla kibar, di mi?'],
      [N, 'Ece mi? Ama kapı sesi duymadın. Ece’nin iki kez dönen anahtarını duymadın.'],
      [N, 'Titreyen parmaklarla yazıyorsun: “Evde misin?” Cevap hemen: “Hayır, işteyim. Neden?”'],
      [N, 'Mutfakta ışık hâlâ yanıyor. Orada biri var ve o biri Ece değil. Ya da Ece yalan söylüyor.'],
      [N, 'Ayağını yere koyuyorsun. Parke, ilk gün öğrendiğin gibi, ihanet ediyor. Mutfakta ses kesiliyor, ışık sönüyor. Napıyorsun?'],
      [N, 'Kafanda üç ihtimal var. Ece yalan söylüyor. Ya da evde senin bilmediğin biri var. Ya da ikisi birden.'],
      [N, 'Telefon elinde, kalp boğazında. Karar ver, çabuk.']],
      sure: 10,
      ipucu: 'Gece dörtte bir kapıyı açmak cesarettir; birini yardıma çağırmak güven, kanıt toplamak ise sabır.',
      choices: [
        { t: 'Kapıyı aç ve mutfağa yürü.', to: 'a9', set: 'kapi_ac' },
        { t: 'Duvara üç kez vur. Umut’u uyandır.', to: 'a9', set: 'umut_cagir', guven: { umut: +1 } },
        { t: 'Telefonun ses kaydını aç, kapına dayan ve dinle.', to: 'a9', set: 'kayit', varsayilan: true }] },

    a9: { set: 'ev', mood: 'gece', son: true, delil: 'kavanoz', on: ['umut?umut_cagir'], lines: [
      [N, 'Ne seçtiysen seçtin. Artık geri dönüş yok, gece dördün tam ortasındasın.'],
      [N, 'Kapıyı açıp mutfağa dalıyorsun, ışığı yakıyorsun. Kimse yok. Tam o sırada dış kapının kilidinden tek bir klik geliyor. Biri çıktı ve kapıyı dışarıdan bir kez kilitledi.', 'kapi_ac'],
      [N, 'Duvara üç kez vuruyorsun. Öbür taraftan üç vuruş. Bir dakika sonra kapında pijamalı, el fenerli Umut.', 'umut_cagir'],
      ['umut', 'Kapının önünden kimse geçmedi. Ben yarım saattir uyanığım; montaj. Merdiven ışığı da yanmadı. Merdivenden kimse inmedi. Ya da karanlıkta indi.', 'umut_cagir'],
      ['umut', 'Bi dakka. Tek klik duydum az önce. Senin kapının kilidi. Biri çıktı.', 'umut_cagir'],
      [N, 'Kaydı açıp kapına yaslanıyorsun. Dört dakika ses yok. Sonra çok hafif bir kapı sesi ve tek bir kilit kliği. Kayıt her şeyi sakladı.', 'kayit'],
      [N, 'Mutfağa giriyorsun. Tezgâh boş. Bulaşıklığın ortasında ters çevrilmiş bir şey damlıyor.'],
      [N, 'Annenin vişne reçelinin kavanozu. Boş, yıkanmış. Etiketi duruyor: “Bunu tek başına yeme.”'],
      [N, 'Biri reçeli aldı, yedi ya da yedirdi, sonra kavanozu yıkayıp gece dörtte geri getirdi. Hangi hırsız bunu yapar ya?'],
      [N, 'Pencereden bakıyorsun. Sokağın ucundan kapüşonlu biri koşar adım geçip köşeyi dönüyor. Fırına mı gidiyor, fırından mı geliyor?'],
      [N, 'Ece’den ikinci mesaj: “Bir şey mi oldu? Yazın bir tuhaf.”'],
      [N, 'Kavanoz hâlâ ılık. Sıcak suyla yıkanmış. Bu evde sıcak su için kombi üç dakika bekletir. Yani acelesi olmayan biri. Ya da bu evi iyi tanıyan.'],
      [N, 'Dış kapının kilidi tek tur çevrilmiş. Oysa Ece hep iki kez kilitler. İlk akşam gördün.'],
      [N, 'Kapı deliğinden bakıyorsun. Yukarıda, senin katının üstünde, ışık bir an yanıp sönüyor.'],
      [N, 'Kavanozu ışığa tutuyorsun. Dibinin ortasında küçük bir parmak izi: beyaz, ince, un.'],
      [N, 'Ama bu evde un yok. Kim gece dörtte parmağında unla senin kavanozunu yıkar?'],
      [N, 'Bir de kapağın içinde, sabah olmayan iki kelime, kurşun kalemle: “Teşekkür ederim.”'],
      [N, 'Ece mi yalan söylüyor, yoksa bu evin senin bilmediğin bir kiracısı daha mı var?'],
      [N, 'Kavanozu kendi rafına koyuyorsun. Kapağı sıkı sıkı kapatıyorsun. Ama uyku artık yok.'],
      [N, 'Bu ev sana ilk gecesinde bir hediye bıraktı: bir soru. Kim?'],
      [N, 'Bir yerde biri un yoğuruyor, bir yerde biri kavanoz yıkıyor. Ve bu iki el aynı el olabilir.']],
      gelecek: 'Ertesi sabah buzdolabında bir post-it var. Ece’nin yazısı değil. Ve aynı sabah on bir sularında, sen okuldayken, Umut’un mikrofonu duvarın öbür tarafında bir erkek sesi kaydediyor.' }
  }
};
