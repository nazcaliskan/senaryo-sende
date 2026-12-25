import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 9: "Eşikteki Misafir" (2026-12 yeniden yazım)
// Yanmış yalının eşiğinde Nevzat (Müzeyyen'in imzalı anlaşması) -> senedin satırı (kanıt) -> 22.10 Kenan döner -> iskelede Kenan:
// BİLGİ KIRILMASI: Bekir'in senedinde menkullerin yangın sigortası alacaklıya devredilmişti; yangın Bekir'in alacağını herkesten önce
// öder ("Evi benim imzam yaktı"). Kenan Bekir'in çekmecesinden babaannenin mühürlü vasiyet zarfını getirdi (Şahin sandıktan almıştı).
// BÜYÜK: Kenan teslim olup ifade verecek mi -> sabah hastane -> Selim yazıyor (sohbet) -> Perihan (BÜYÜK) -> sofra kurulur.
//
// Büyük kararlar (sonraki bölüm okur):
//   k9_kenan_teslim / k9_kenan_sakla              Kenan şafakta karakola gidip ifade verdi mi / kulübede saklandı mı
//   k9_perihan_ihbar / k9_perihan_anlas / k9_perihan_kov   Perihan'a ne yapıldı
// Ayrıca: j_zarf_hatice / j_zarf_kenan / j_zarf_sen (vasiyet zarfını sofraya kim taşıdı), j_satir (Nevzat satırı kabul etti).
// Yalnızca bu bölümde: j_esik / j_tabure / j_kagit, j_yer_sag / j_yer_karsi / j_yer_kendi.
// Okunanlar: k2_nevzat_*, k4_borc_*, k5_perihan_*, k5_tapu_perihan, k6_selim_dinle, k6_kasa_*, k7_suphe_*, h_kanit, delil_sumen,
//   delil_dekont, delil_vekalet, e_itiraz.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] }
};

export const bolum9 = {
  // GÖREVLER VE MİNİ OYUNLAR: j0 soğuk açılış · j2k Nevzat'a senedin satırı (kanıt; defter her yolda var) · j6s Selim yazıyor (sohbet)
  //   j4 iskelede süreli karar (varsayılan: sakla).
  start: 'j0',
  onceki: [
    ['Babaannen itiraf etti: masayı o kurdurmuştu.'],
    ['Dört papaza o izin verdi.', 'k8_kapi_izin'],
    ['Son anda vazgeçti ama Nevzat yine oynattı.', 'k8_kapi_red'],
    ['Kenan’ın borcuna kefil olmuştun.', 'k4_borc_ustlen'],
    ['Komisere Bekir’i ve Şahin’i söylemiştin.', 'k7_suphe_bekir'],
    ['Yanmış yalının eşiğinde Nevzat Arslan duruyordu, elinde babaannenin imzalı kâğıdı.']],
  gorevler: [
    { id: 'y9_sofra', ad: 'Sofra kurulacak', alt: 'Babaannen yarın öğlen bahçede bir sofra istiyor. Kim gelecek, kim gerçeği söyleyecek?',
      adimlar: [{ id: 'satir', ad: 'Senedin satırını Nevzat’a kabul ettir' }, { id: 'kenan', ad: 'Kenan’ı dinle' }, { id: 'selim', ad: 'Selim’den haber al' }],
      gerek: 2, odul: { guven: { kenan: +1 }, not: 'Kenan sofraya senin yanında oturacak.' } }],
  nodes: {
    j0: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Eşik kül içinde. Nevzat Arslan’ın parlak ayakkabıları külün kenarında duruyor, içeri girmiyor.'],
      [N, 'Elindeki kâğıt kırk yıl katlı kalmış; katlama yerleri neredeyse yırtılmış.'],
      [N, 'Bastonunu eşiğe dayıyor. Kapının içi karanlık.']],
      next: 'j1' },

    j1: { set: 'yali', bolum: 'Bölüm 9 · Eşikteki Misafir', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Selim bir adım arkanda duruyor. Babası onu görünce bir an susuyor.', 'i_selim_yanimda'],
      [N, 'Yokuşun başında Selim’in arabası farlarını söndürmüş bekliyor.', 'i_selim_git'],
      [N, 'Selim arabada kalmış. Dikiz aynasından babasının sırtına bakıyor.', 'i_selim_araba'],
      ['nevzat', 'Kâğıdımı yırtmıştın hastanede. Bu kâğıdı yırtamazsın. Bu Müzeyyen’in.', 'k2_nevzat_red'],
      ['nevzat', 'Hastanede “babaannem gözünü açmadan imzalamam” demiştin. Açtı. Ben de geldim.', 'k2_nevzat_oyala'],
      ['nevzat', 'Hastanede bana 1984’ü sormuştun. Cevabın yarısı bu kâğıtta.', 'k2_nevzat_sor'],
      ['nevzat', 'İçeri girmem. Bu evin ön kapısından bir kere girmek istemiştim, yanmış hâlinden değil.'],
      [N, 'Yetmişini geçmiş bir adam karşında; elleri hafif titriyor. Hastanede gördüğün kendinden emin adam değil bu.'],
      [N, 'Bahçede çekirgeler ötüyor. Yanmış evin içinden ara ara bir kiriş çatırdıyor.']],
      ipucu: 'Nevzat’ı nerede ağırlarsan o kadar konuşur.',
      choices: [
        { t: 'Eşikte tut: “Burada konuşalım.”', to: 'j2', set: 'j_esik', guven: { muzeyyen: +1 } },
        { t: 'Mutfağa al, Rıfat’ın taburesine oturt.', to: 'j2', set: 'j_tabure', guven: { selim: +1 }, toast: 'Nevzat taburenin kenarına ilişti.' },
        { t: 'Elini uzat: “Kâğıdı bana verin.”', to: 'j2', set: 'j_kagit', guven: { kenan: +1 }, toast: 'Nevzat kâğıdı göğsüne bastırdı.' }] },

    j2: { set: 'yali', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Mutfağın yarısı ayakta. Nevzat Rıfat’ın taburesinde, bastonu dizlerinin arasında oturuyor.', 'j_tabure'],
      ['nevzat', 'Kırk iki yıl her 22 Eylül’de bir mektup geldi. İmzasız. “Kâğıdımı geri ver.” Bu eylül gelmedi.'],
      ['nevzat', 'Yangın gecesi yokuşta, arabamda oturdum. Perihan öğleden sonra “Yarın sabah ilacı kesiyorlar” demişti. Müzeyyen uyanacak diye bekledim.'],
      ['nevzat', 'Yarın öğlen bahçede bir sofra kurun. Müzeyyen bu kâğıdı herkesin önünde benden geri alsın. Masayı kimin kurdurduğunu onun ağzından duyun.'],
      [N, 'Nevzat kâğıdı katlayıp yeniden göğsüne bastırıyor. Kırk yıl kasasında tuttuğu kâğıdı bir gece bile elinden bırakmak istemiyor.'],
      ['nevzat', 'Bunu size vermem. Müzeyyen’in elinden alınmıştı, Müzeyyen’in eline dönecek.'],
      [N, 'Senedin satırı aklına geliyor. Bu adam kırk yıl sonra bir boşluğa bir cümle yazdırdı.']], next: 'j2k' },

    j2k: { set: 'yali', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Nevzat senin bir şey söylemeni bekliyor.']],
      ipucu: 'Satırı yazan el belli. Ona bunu kanıtlayan bir şey göster.',
      oyun: { tur: 'kanit', kim: 'nevzat', soru: 'Nevzat’a senedin satırı için ne gösteriyorsun?', esyalar: [
        { id: 'sumen', delil: 'sumen', ad: 'Kurutma kâğıdı', sonuc: 'dogru', tepki: 'Nevzat kâğıdı ışığa tutuyor, aynada okur gibi gözlerini kısıyor. “Vahap yazdı. Üç hafta önce, salı. Ben söyledim.”' },
        { id: 'defter', ad: 'Dedenin defteri', t: '“İkinci nüshada imzanın altında tuhaf bir boşluk vardı.”', sonuc: 'dogru', tepki: 'Nevzat satırı okuyup gözlerini kapatıyor. “Cevdet her şeyi yazardı. Ben de bilirdim.”' },
        { id: 'satir', delil: 'senet_satir', ad: 'Senedin fotokopisi', sonuc: 'yanlis', tepki: 'Nevzat fotokopiye bakmıyor bile. “Bir satır bir satırdır. Kimin yazdığını söylemez.”' },
        { id: 'mektup', delil: 'mor_mektup', ad: 'Mor mektuplar', sonuc: 'komik', tepki: 'Nevzat desteyi görünce elini uzatıyor, sonra geri çekiyor. “Onları bana vermeyin. Siz verin, Müzeyyen’e.”' }],
        sonucMetni: { dogru: 'Nevzat satırı kabul etti.', yanlis: 'Nevzat omuz silkti.', komik: 'Nevzat bir süre konuşamadı.' } },
      choices: [
        { t: 'Nevzat satırı kabul etti.', to: 'j2m', sonuc: 'dogru', set: 'j_satir', adim: 'y9_sofra.satir', guven: { selim: +1 } },
        { t: 'Satırı sofraya bıraktın.', to: 'j2m', set: 'j_satir_yok', guven: { muzeyyen: +1 } }] },

    j2m: { set: 'yali', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Nevzat bastonunu eşikten alıyor. Gitmeden önce bahçeye, yanmış çatıya, kırk yıl önce simit sepetiyle girdiği arka kapıya bir kez daha bakıyor.'],
      [N, 'Bahçenin ucunda geçen hafta çakılmış ince kazıklar hâlâ duruyor; üstlerinde turuncu kurdeleler. Vapurdaki teyze doğru söylemiş.', 'd_vapur_sor'],
      [N, 'Yokuşun başında arabası bekliyor. Direksiyonda uzun parmaklı yaşlı bir adam: Vahap.', 'f_krupiye_sor']],
      ipucu: 'Nevzat bu eve kırk yıl bekleyerek geldi. Giderken ona ne soracağın, yarın sofrada ne söyleyeceğini değiştirir.',
      choices: [
        { t: '“Bahçeyi neden ölçtürdünüz Nevzat Bey?”', to: 'j2n', if: 'd_vapur_sor', set: 'j_nevzat_olcu' },
        { t: '“O satırı Vahap’a siz mi yazdırdınız?”', to: 'j2n', if: 'f_krupiye_sor', set: 'j_nevzat_vahap', guven: { selim: +1 } },
        { t: '“Yarın sofraya oturun. Bahçeden gelin.”', to: 'j2n', set: 'j_nevzat_davet', guven: { selim: +1 } },
        { t: '“İyi geceler Nevzat Bey.”', to: 'j2n', set: 'j_nevzat_iyi', guven: { muzeyyen: +1 } }] },

    j2n: { set: 'yali', mood: 'gece', on: ['nevzat'], lines: [
      ['nevzat', 'Otel için değil. Müzeyyen’in bahçesinin kaç adım olduğunu bilmek istedim. Çocukken saymıştım. Değişmiş.', 'j_nevzat_olcu'],
      ['nevzat', 'Yazdırdım. Kırk yıl beklediğim kâğıdı alamazsam bari bir satır alayım dedim. Yanlıştı. Bunu oğluma da söyleyin.', 'j_nevzat_vahap'],
      [N, 'Nevzat bir an duraksıyor. “Bahçeden” diye tekrarlıyor, kelimeyi ağzında tartarak. Sonra başını sallıyor.', 'j_nevzat_davet'],
      [N, 'Nevzat başını eğip yokuşa yürüyor. Bastonunun sesi taşlarda uzaklaşıyor.', 'j_nevzat_iyi'],
      [N, 'Bahçe kapısının demiri gıcırdıyor. Nevzat çıkarken biri giriyor; adımları hızlı, ıslak.']], next: 'j3' },

    j3: { set: 'bahce', bolum: '22.10', mood: 'gece', on: ['nevzat', 'kenan'], lines: [
      [N, 'Nevzat yokuşa doğru yürürken bahçe kapısında biri beliriyor. Başkasının paltosu, mazot ve balık kokusu, iki günlük sakal.'],
      [N, 'Kenan. Yaşar’ın teknesinde saklanmış olmalı.'],
      [N, 'Gömleğinin sol kolunda kol düğmesi yok. O düğme senin cebinde, Sarıyer’in kumundan.', 'e_dugme_cep'],
      ['kenan', 'Nevzat Bey. Perihan Sayar sizin avukatınız mı?'],
      ['nevzat', 'Benim parama çalışan bir avukat, Kenan Bey. Ama benim avukatım değil.'],
      [N, 'Nevzat yokuştan iniyor. Kenan sana dönüyor, kollarını açıp duruyor; ne yapacağını bilmiyor.'],
      ['kenan', 'Sen kefil oldun, ben kaçtım. Sana bunu nasıl ödeyeceğim?', 'k4_borc_ustlen'],
      ['kenan', 'Beni Bekir’le yalnız bırakmıştın. İyi ki bırakmışsın. Kaçmayı öğrendim.', 'k4_borc_kenan'],
      [N, 'Paltonun cebinden ıslak bir sigara paketi çıkarıp bakıyor, sonra geri koyuyor. Yanmış yalıya ilk kez bakıyor.'],
      ['kenan', 'Ev. Babaannemin evi. Ben yaptım bunu.']], next: 'j3b' },

    j3b: { set: 'bahce', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Kulübeye yürürken Kenan duruyor. “Bekir’den aldığım para nereye gitti, biliyor musun?” diye soruyor.'],
      ['kenan', 'Şişeyi buldun mu? Yazdığıma inandın mı?', 'h_not_cep'],
      ['kenan', 'Şirketin kırk iki işçisi vardı. Üç ay maaş alamadılar. Bankaya yatacak parayı onlara dağıttım.'],
      ['kenan', 'Babaannem bilseydi “Karahanlı kimsenin ekmeğini kesmez” derdi. Ben de kesmedim. Evi kestim.'],
      [N, 'Sesinde gurur yok, yorgunluk var. Ne kadarının doğru olduğunu bilmiyorsun.']],
      ipucu: 'Kenan’a inanırsan ona bir yük daha bindirmezsin. İnanmazsan kanıt ister.',
      choices: [
        { t: '“İnanıyorum ağabey.”', to: 'j3h', set: 'j_kenan_inan', guven: { kenan: +1 } },
        { t: '“Maaş bordrolarını görmek istiyorum.”', to: 'j3h', set: 'j_kenan_kanit', guven: { kenan: -1, muzeyyen: +1 }, toast: 'Kenan telefonundan bir tablo açıp gösterdi.' }] },

    j3h: { set: 'bahce', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Kulübede Kenan’ın dişleri birbirine vuruyor. Paltosu ıslak, gömleği tuzdan kaskatı, saçlarında yosun var.'],
      [N, 'Kapının arkasındaki çivide Rıfat’ın eski yün hırkası asılı; yirmi yıldır orada. Senin ceketin kuru, ama Kenan’a dar gelir.'],
      [N, 'Kenan ellerini sobanın soğuk demirine dayamış, bir şey istemiyor.']],
      ipucu: 'Kenan’ı sabah babaannen görecek. Üstünde ne olduğu, ona ilk ne söyleyeceğini belirleyebilir.',
      choices: [
        { t: 'Rıfat’ın hırkasını çividen al, Kenan’ın omzuna koy.', to: 'j3i', set: 'j_hirka_rifat', guven: { hatice: +1 } },
        { t: 'Kendi ceketini çıkarıp ver.', to: 'j3i', set: 'j_hirka_sen', guven: { kenan: +1 } },
        { t: '“Islak paltoyla babaanneme git. Ne yaptığını görsün.”', to: 'j3i', set: 'j_hirka_yok', guven: { kenan: -1, muzeyyen: +1 } }] },

    j3i: { set: 'bahce', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Kenan hırkayı giyince bir süre kımıldamıyor. “Toprak kokuyor” diyor. “Bir de ıhlamur.”', 'j_hirka_rifat'],
      [N, 'Ceketin Kenan’ın omuzlarında geriliyor, kolları bileğinde bitiyor. Kenan gülmeye başlıyor, sonra öksürüyor.', 'j_hirka_sen'],
      [N, 'Kenan başını sallıyor. Paltosunu çıkarmıyor; ıslaklığı kendi cezası gibi taşıyor.', 'j_hirka_yok'],
      [N, 'İskeleden suyun tahtalara vuruşu duyuluyor. Kenan kalkıp oraya yürüyor; ayakkabılarından hâlâ su damlıyor.']], next: 'j4' },

    j4: { set: 'iskele', bolum: 'İskele', mood: 'gece', on: ['kenan'], tepki: [
      { satir: 2, secenekler: [{ t: 'Senin suçun değil.', y: 1, cevap: 'Benim imzam ama.' }, { t: '(sus)', y: 0 }, { t: 'Nasıl okumadın?', y: -1, cevap: 'Okudum. Anlamadım. Aynı şey değil mi?' }] }],
      lines: [
      [N, 'İskelede yan yana oturuyorsunuz. Kenan ayaklarını suya sallıyor, çocukken yaptığı gibi.'],
      ['kenan', 'Bekir’in senedini sonunda okudum. Teminat evin eşyaları. Eşyaların yangın sigortası da alacaklıya devredilmiş.'],
      ['kenan', 'Ev yanarsa sigorta önce Bekir’e öder. Bankadan da bizden de önce. Ev yanmasa Bekir alacağını yıllarca kovalardı. Evi benim imzam yaktı.'],
      [N, 'Kenan paltonun iç cebinden mühürlü bir zarf çıkarıyor. Üstünde babaannenin yazısı: “Vasiyetimdir. Ben yaşarken bir sofrada açılsın. M.K.”'],
      ['kenan', 'Bekir’in çekmecesinden aldım. Şahin yangından önce sandıktan almış, ona götürmüş. Zarfın kenarı kesik ama içi duruyor.'],
      [N, 'Şahin bu sabah beşi on geçe teknesinde yakalanmış. Komiser az önce yazdı.', 'h_kanit'],
      ['kenan', 'Sabah karakola gidersem her şeyi anlatırım. Bekir düşer. Ama ben de düşerim. Saklanırsam sofraya kadar dayanırım.']],
      ipucu: 'Kenan teslim olursa sofraya yorgun ama temiz gelir. Saklanırsa sofrada yanında oturur ama Bekir dışarıda kalır.',
      sure: 12,
      choices: [
        { t: '“Sabah birlikte gidiyoruz. Ben de seninle ifade vereceğim.”', to: 'j4b', set: 'k9_kenan_teslim', adim: 'y9_sofra.kenan', guven: { kenan: +1, muzeyyen: +1 },
          buyuk: 'Kenan’la şafakta karakola gittin. Her şeyi anlattı, Bekir’le birlikte o da hesap verdi.' },
        { t: '“Kulübede kal. Sofradan sonra düşünürüz.”', to: 'j4b', set: 'k9_kenan_sakla', varsayilan: true, adim: 'y9_sofra.kenan', guven: { kenan: +1, hatice: -1 },
          buyuk: 'Kenan’ı Rıfat’ın kulübesinde sakladın. Bekir dışarıda, Kenan sofrada.' }] },

    j4b: { set: 'iskele', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Kenan iskelenin paslı halkasına bir ip dolayıp bir düğüm atıyor. Önce bir kere, sonra altından, sonra kendi içinden.'],
      ['kenan', 'Rıfat Efendi’nin düğümü. Seni sudan çıkardığı gün bana öğretti. “Bu düğüm kendi kendine çözülmez” demişti.'],
      [N, 'Kenan ipi senin ellerine veriyor. Parmakların soğuktan uyuşmuş.'],
      [N, 'Şafakta karakola gideceksiniz. Kenan bunu söylerken sesi titremiyor; yıllardır ilk kez bir şeyden kaçmıyor.', 'k9_kenan_teslim'],
      [N, 'Kenan bu gece kulübede kalacak. Rıfat’ın divanı ona kısa gelecek ama sesini çıkarmayacak.', 'k9_kenan_sakla']],
      ipucu: 'Rıfat’ın düğümünü öğrenirsen bir şeyi ağabeyinle paylaşırsın.',
      choices: [
        { t: 'Düğümü kendin at. Bir kere, iki kere, üç kere.', to: 'j4c', set: 'j_dugum', guven: { kenan: +1 }, toast: 'Kenan güldü. “Rıfat Efendi beğenirdi.”' },
        { t: 'İpi bırak, Kenan’a battaniye getir.', to: 'j4c', set: 'j_battaniye', guven: { hatice: +1 }, toast: 'Battaniye Hatice’nin dolabındandı.' }] },

    j4c: { set: 'bahce', mood: 'safak', on: ['hatice', 'kenan'], lines: [
      [N, 'Şafakta kulübenin kapısı vuruluyor. Hatice; elinde bir termos çorba, kolunda katlanmış bir havlu.'],
      [N, 'Kenan karakola gitmek için ayakkabılarını bağlıyor. Hatice onu görünce termosu bırakmıyor, iki eliyle sıkıyor.', 'k9_kenan_teslim'],
      [N, 'Kenan battaniyenin altında uyuyor. Hatice onu görünce sesini alçaltıyor: “Bütün gece burada mıydı?”', 'k9_kenan_sakla'],
      [N, 'Hatice sana dün verdiği taksi fişini soracakmış gibi bakıyor, sonra vazgeçiyor.', 'i_hatice_sor'],
      ['hatice', 'Kırk yıl bu çocuğu ben büyüttüm {kh}. Bana söyleyin, ne yaptı?']],
      ipucu: 'Hatice Kenan’ı herkesten önce tanır. Gerçeği kimden duyacağı ona çok şey söyler.',
      choices: [
        { t: '“Her şeyi anlatacak Hatice. Önce sana.”', to: 'j4d', set: 'j_hatice_once', guven: { hatice: +1 } },
        { t: '“Sorma Hatice. Sofrada öğreneceksin.”', to: 'j4d', set: 'j_hatice_sofra', guven: { muzeyyen: +1, hatice: -1 } },
        { t: 'Kenan’a dön: “Ağabey, Hatice’ye sen söyle.”', to: 'j4d', set: 'j_hatice_kenan', guven: { kenan: +1 } }] },

    j4d: { set: 'bahce', mood: 'safak', on: ['hatice', 'kenan'], lines: [
      [N, 'Kenan anlatıyor: Bekir, işçiler, sigorta, Şahin’in elindeki zarf. Hatice termosun kapağını açıp çorbayı bardağa döküyor, bir kere bile sözünü kesmeden.', 'j_hatice_once'],
      [N, 'Hatice başını sallıyor. Termosu kapının önüne bırakıp havluyu Kenan’ın omzuna atıyor ve gidiyor.', 'j_hatice_sofra'],
      ['kenan', 'Hatice, evi ben yaktırmadım. Ama yanmasına ben sebep oldum. Babaanneme senin önünde söyleyeceğim.', 'j_hatice_kenan'],
      [N, 'Hatice çorbayı Kenan’ın önüne koyuyor. “İç” diyor. “Hastanede seni bekliyor. Saçını da tara.”']], next: 'j5' },

    j5: { set: 'hastane', bolum: 'Hastane · 08.20 · Tahliyeye 5 gün', mood: 'safak', on: ['muzeyyen', 'kenan'], lines: [
      [N, 'Kenan karakoldan çıkıp hastaneye geliyor. İfadesi dört saat sürmüş. Bekir öğlene kadar gözaltında.', 'k9_kenan_teslim'],
      [N, 'Kenan kulübeden gizlice çıkıp hastaneye geliyor. Başına bir şapka geçirmiş, kimseyle göz göze gelmiyor.', 'k9_kenan_sakla'],
      [N, 'Babaannen Kenan’ı görünce elini uzatıyor. Kenan yatağın yanına diz çöküyor.'],
      [N, 'Babaannen hırkaya dokunuyor. “Bunu Rıfat giyerdi” diyor. “Seni sudan o çıkarmıştı, şimdi yine onun hırkası.”', 'j_hirka_rifat'],
      [N, 'Babaannen Kenan’ın ıslak paltosuna bakıyor. Bir şey demiyor; parmaklarını yalnızca yakasında gezdiriyor.', 'j_hirka_yok'],
      ['muzeyyen', 'Saçın kül değil, deniz kokuyor. İyi. Bugün öğlen bahçede bir sofra kurulacak. Sen de oturacaksın.'],
      ['kenan', 'Babaanne, ben...'],
      ['muzeyyen', 'Biliyorum. Sofrada konuşuruz. Sofra bu evde her şeyin konuşulduğu yerdir.'],
      [N, 'Koridorda Komiser Tuncay bekliyor. Kenan’ı görünce elini cebine sokuyor ama bir şey çıkarmıyor.']], next: 'j5b' },

    j5b: { set: 'hastane', mood: 'safak', on: ['komiser', 'kenan'], lines: [
      ['komiser', 'Gönderdiğiniz numara işe yaradı. Kartlı hattın sinyali Yaşar Reis’in teknesinden çıkıyordu.', 'i_komiser_numara'],
      ['komiser', 'Şişedeki kâğıdı da okudum. Denizden yazan adam ya çok korkar ya da çok utanır. Siz hangisi olduğunu biliyorsunuz.', 'h_not_komiser'],
      ['komiser', 'Şahin konuşmaya başladı. Bekir’in emriyle yaptığını söylüyor. Vasiyet zarfını da o almış.', 'h_kanit'],
      ['komiser', 'Kumkapı’da bir kahvede Bekir’in adamı Şahin’i arıyoruz. Elimde bir isim var, bir delil yok.', '!h_kanit'],
      ['komiser', 'Kenan Bey, ifadeniz için teşekkürler. Bekir öğlene kadar bende. Ama sizin senet işiniz de dosyada.', 'k9_kenan_teslim'],
      ['komiser', 'Kenan Bey. Sizi aradık, bulamadık. Bugün değilse yarın gelin, yoksa ben gelirim.', 'k9_kenan_sakla'],
      [N, 'Kenan başını eğiyor. Komiser sana dönüyor.'],
      ['komiser', 'Öğlen sofranız varmış. Ben de bahçede olacağım. Sofraya değil, duvarın dibine.']],
      ipucu: 'Komisere Bekir’i sorabilirsin ya da öğlen sofrasını.',
      choices: [
        { t: '“Bekir’in senedi ne olacak?”', to: 'j5d', set: 'j_bekir_sor', guven: { kenan: +1 }, toast: 'Komiser “Sahte değil ama faizi suç” dedi.' },
        { t: '“Sofraya oturun komiserim. Babaannem ısrar eder.”', to: 'j5d', set: 'j_komiser_sofra', guven: { muzeyyen: +1 }, toast: 'Komiser güldü.' }] },

    j5d: { set: 'hastane', mood: 'safak', on: ['doktor'], lines: [
      [N, 'Dr. Aylin bir kâğıt uzatıyor: bir saatlik izin, sorumluluk sizde. Altında üç imza yeri var.'],
      ['doktor', 'Tekerlekli sandalyeyi biri itecek. Yokuşta bırakmasın, sarsmasın. Ve bir saat, tek dakika fazla değil.'],
      [N, 'Kenan saat onda ifadesini imzalamak için komiserle bir kez daha karakola uğrayacak.', 'k9_kenan_teslim'],
      [N, 'Kenan kâğıda bakıyor, sonra sana. Hatice’nin numarası telefonunda açık, parmağın ekranın üstünde.']],
      ipucu: 'Sofraya babaanneni kimin getirdiği, sofrada herkesin gördüğü ilk şey olacak.',
      choices: [
        { t: '“Kenan iter.”', to: 'j6s', set: 'j_iten_kenan', guven: { kenan: +1 } },
        { t: 'Hatice’yi ara: “Hanımını sen getir.”', to: 'j6s', set: 'j_iten_hatice', guven: { hatice: +1 } },
        { t: '“Ben iterim.” Kâğıdı imzala.', to: 'j6s', set: 'j_iten_sen', guven: { muzeyyen: +1 } }] },

    j6s: { set: 'hastane', mood: 'safak', lines: [
      [N, 'Telefonun titriyor. Selim.']],
      ipucu: 'Selim bu sabah Kadıköy’deydi. Ne bulduğunu sor.',
      oyun: { tur: 'sohbet', kim: 'selim', soru: 'Selim yazıyor.', akis: [
        ['selim', 'bilirkişi baktı. satır imzadan kırk yıl sonra yazılmış', 'k6_selim_dinle'],
        ['selim', 'öğlen savcılığa gidiyorum. babam biliyor', 'k6_selim_dinle'],
        ['selim', 'kapıyı kapattığın gece senedin aslını tek başıma aldım', 'k6_selim_sil'],
        ['selim', 'bilirkişi satırın sonradan yazıldığını söyledi. sana söylemem lazımdı', 'k6_selim_sil'],
        { secenek: [
          { t: 'Teşekkür ederim.', y: 1, cevap: [['selim', 'bana teşekkür etme. babam beni bir daha aramayacak']] },
          { t: 'Neden yapıyorsun bunu?', y: 0, cevap: [['selim', 'üç yıl önce bir şey yapmadan gitmiştim']] },
          { t: 'Geç kaldın.', y: -1, cevap: [['selim', 'biliyorum']] }] },
        ['selim', 'öğlen sofrası varmış. babam söyledi. gelebilir miyim'],
        { secenek: [
          { t: 'Gel.', y: 1, cevap: [['selim', 'geliyorum']] },
          { t: 'Bilmiyorum.', y: 0, cevap: [['selim', 'kapıda beklerim o zaman']] }] }],
        sonucMetni: { iyi: 'Selim öğlen sofrada olacak.', orta: 'Selim kapıda bekleyecek.', kotu: 'Selim gelmeyecek.' } },
      choices: [
        { t: 'Selim’i sofraya çağırdın.', to: 'j5f', sonuc: 'iyi', adim: 'y9_sofra.selim', guven: { selim: +1 }, set: 'j_selim_gelir' },
        { t: 'Selim’le kısa yazıştın.', to: 'j5f', set: 'j_selim_kapida' }] },

    j5f: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Saat onda yalının bahçesinde masa yok. Salonun yemek masası kömür olmuş, sandalyelerin yarısı yanmış.'],
      [N, 'Ferit Bey kendi bahçe kapısından iki uzun masayı oğluyla birlikte sürükleyerek getiriyor. Arkasından karısı bir sepet ekmekle geliyor.', 'h_komsu_soz'],
      [N, 'Ferit Bey’in bahçe kapısı kapalı. Duvarın üstünden bakan yok; sabah sigorta şirketiyle telefonda bağırdığını duydun.', 'h_komsu_police'],
      [N, 'Ferit Bey’in yardımcısı bir tepsi poğaçayı duvarın üstüne bırakıp gidiyor. Ferit Bey görünmüyor.', 'h_komsu_avukat'],
      [N, 'Masa için ya komşunun kapısını çalacaksın ya da yanmış yalıdan bir şey çıkaracaksın.', '!h_komsu_soz']],
      ipucu: 'Bu sofra kimin masasında kurulursa, o da o sofranın bir parçası olur.',
      choices: [
        { t: 'Ferit Bey’i sofraya davet et: “Masanız sizsiz kurulmaz.”', to: 'j5g', set: 'j_ferit_davet', guven: { muzeyyen: +1 } },
        { t: 'Mahzenin kapısını aç; oradaki eski düğün masasını çıkar.', to: 'j5g', set: 'j_masa_mahzen', guven: { kenan: +1 } },
        { t: 'Mutfağın sağlam kalan tezgâhını bahçeye taşı, üstüne çarşaf ser.', to: 'j5g', set: 'j_masa_tezgah', guven: { hatice: +1 } }] },

    j5g: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Ferit Bey bir an duraksıyor, sonra kravatını düzeltip “Gelirim” diyor. “Müzeyyen Hanım’ın sofrasına kırk yıl çağrılmadım.”', 'j_ferit_davet'],
      [N, 'Mahzenin on dokuz basamağını Kenan’la birlikte iniyorsunuz; üçüncü basamak hâlâ oynuyor. Düğün şaraplarının yanındaki katlanır masa kırk yıllık tozla geliyor; ayakları sağlam.', 'j_masa_mahzen'],
      [N, 'Tezgâhın mermeri isli ama sağlam. Hatice üstüne en temiz çarşafı seriyor, köşelerini kendi elleriyle düzeltiyor.', 'j_masa_tezgah'],
      [N, 'Saat on biri geçiyor. Bahçe kapısında acele, sivri topuk sesleri duyuluyor.']], next: 'j6' },

    j6: { set: 'bahce', bolum: 'Yalının bahçesi · 11.00', mood: 'normal', on: ['perihan', 'komiser'], lines: [
      [N, 'Bahçede Hatice komşulardan topladığı çarşafları çimene seriyor; masa kurulmayı bekliyor.'],
      [N, 'Perihan bahçe kapısından giriyor, elinde kalın bir dosya. Komiser Tuncay da yalının duvarına yaslanmış, sigara içiyor.'],
      [N, 'Perihan’ın gözleri uykusuz. Yangın gecesi yokuşun dibinde, arabasında bekleyen kadın.', 'f_perihan_cam'],
      ['perihan', 'Beni sofraya çağırmadınız ama dosyanız bende. Yalnız kalmanızı istemedim.', 'k5_perihan_sus'],
      ['perihan', 'Beni herkesin önünde yaktınız. Ama bu dosyayı en iyi ben biliyorum. Bir şans istiyorum.', 'k5_perihan_ifsa'],
      ['perihan', 'Tapunuz da bende. Vereceğim.', 'k5_tapu_perihan'],
      [N, 'Ceketinin iç cebinde P.S. Danışmanlık dekontları duruyor.', 'delil_dekont'],
      [N, 'Hatice çarşafları sermeyi bırakıp Perihan’a bakıyor. Tanımıyor ama sevmiyor; yüzünden belli.'],
      [N, 'Komiser yanınıza geliyor: “Bir şey söyleyecekseniz şimdi söyleyin. Öğlen başka işim var.”']],
      ipucu: 'Perihan’ı ihbar edersen dosyadaki kirli imza resmîleşir. Anlaşırsan bildiklerini senin için kullanır. Kovarsan ikisi de olmaz.',
      choices: [
        { t: 'Komisere dön: “Perihan Hanım ölü bir adamın vekâletini kullandı. Arslan’dan da para aldı.”', to: 'j7', set: 'k9_perihan_ihbar', guven: { kenan: +1, hatice: +1 }, toast: 'Komiser defterini açtı.',
          buyuk: 'Perihan Sayar’ı polise ihbar ettin. İpoteğin kirli imzası artık bir tutanakta.' },
        { t: 'Perihan’a dön: “Tedbir dilekçesini bu gece yazacaksınız. Sonra bu dosyadan çekileceksiniz.”', to: 'j7', set: 'k9_perihan_anlas', guven: { kenan: +1, hatice: -1 }, toast: 'Perihan başını salladı.',
          buyuk: 'Perihan’la anlaştın. Sustuğun sürece senin için çalışacak.' },
        { t: '“Gidin Perihan Hanım. Bu sofrada yeriniz yok.”', to: 'j7', set: 'k9_perihan_kov', guven: { muzeyyen: +1 }, toast: 'Perihan dosyayı masaya bırakıp gitti.',
          buyuk: 'Perihan’ı sofradan gönderdin. Ne polis ne anlaşma; yalnızca kapı.' }] },

    j7: { set: 'bahce', mood: 'normal', on: ['hatice', 'kenan', 'perihan?k9_perihan_ihbar'], lines: [
      ['perihan', 'On ay önce bir ölünün imzasını kullandım. Avukatımı arayacağım.', 'k9_perihan_ihbar'],
      [N, 'Komiser Perihan’ı bahçe kapısına kadar götürüyor. Kimse arkasından bakmıyor.', 'k9_perihan_ihbar'],
      [N, 'Perihan dosyasını açıp ilk sayfaya bir şey yazmaya başlıyor. Yüzü bembeyaz ama eli titremiyor.', 'k9_perihan_anlas'],
      [N, 'Perihan dosyayı masaya bırakıp gidiyor. Topuklarının sesi yokuşta uzun süre duyuluyor.', 'k9_perihan_kov'],
      [N, 'Hatice Kenan’a bakıyor. Kulübede saklandığını biliyor; ekmek götürdü.', 'k9_kenan_sakla'],
      [N, 'Babaannenin mühürlü zarfı elinde. Sofraya kimin taşıyacağına sen karar vereceksin.']],
      ipucu: 'Zarfı kim taşırsa sofrada ilk o konuşur.',
      choices: [
        { t: 'Zarfı Hatice’ye ver.', to: 'j7p', set: 'j_zarf_hatice', guven: { hatice: +1 } },
        { t: 'Zarfı Kenan’a ver. Getiren o.', to: 'j7p', set: 'j_zarf_kenan', guven: { kenan: +1 } },
        { t: 'Zarfı sen taşı.', to: 'j7p', set: 'j_zarf_sen', guven: { muzeyyen: +1 } }] },

    j7p: { set: 'bahce', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Bahçe kapısında Perihan komiserin yanında duruyor. Dönüp seni çağırıyor; komiser bir dakika izin veriyor.', 'k9_perihan_ihbar'],
      [N, 'Perihan mutfağın sağlam kalan köşesinde dilekçeyi yazıyor. Kalemi duruyor; seni yanına çağırıyor.', 'k9_perihan_anlas'],
      [N, 'Perihan bahçe kapısında duruyor. Gitmeden önce dosyasından tek bir kâğıt çıkarıp sana uzatıyor.', 'k9_perihan_kov'],
      [N, 'Kâğıt Kenan’ın sekiz ay önce Bekir’e imzaladığı senedin sureti. Kenarında Perihan’ın el yazısı: “Sigorta poliçesinin devri bundan iki gün sonra. Bekir’e.”'],
      ['perihan', 'Bunu kimin göreceğine siz karar verin. Ben kırk yıllık bir aileye bir kere yanlış imza attım, ikincisini atmam.']],
      ipucu: 'Bu kâğıt Kenan’ın borcunu da Bekir’in planını da gösteriyor. Kimin elinde duracağı yarın her şeyi değiştirebilir.',
      choices: [
        { t: 'Kâğıdı Kenan’a göster: “Bunu biliyor muydun?”', to: 'j7q', set: 'j_devir_kenan', guven: { kenan: +1 } },
        { t: 'Kâğıdı komisere ver.', to: 'j7q', set: 'j_devir_komiser', guven: { kenan: -1, muzeyyen: +1 } },
        { t: '“Bunu neden şimdi veriyorsunuz?”', to: 'j7q', set: 'j_devir_neden', guven: { hatice: +1 } }] },

    j7q: { set: 'bahce', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Kenan kâğıdı okurken yüzünün rengi gidiyor. “Bilmiyordum” diyor. “Bekir ‘formalite’ demişti.” Kâğıdı katlayıp cebine koyuyor.', 'j_devir_kenan'],
      [N, 'Komiser kâğıdı okuyup bir poşete koyuyor. “Sigortanın devri” diyor. “Yangından iki gün önce değil, sekiz ay önce. Bekir sabırlı adam.”', 'j_devir_komiser'],
      ['perihan', 'Çünkü yangın gecesi yokuşta Bekir’in adamını gördüm ve hiçbir şey yapmadım. Bu kâğıt o gecenin borcu.', 'j_devir_neden'],
      [N, 'Hatice masanın başından sesleniyor: tabaklar dizilmiş, çatlak olanlar yine onun önünde; sofra bekliyor.']], next: 'j8' },

    j8: { set: 'bahce', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Hatice masaya tabakları diziyor. Çatlak olanları yine kendi tarafına çeviriyor.'],
      [N, 'Komisere adını verdiğin günden beri seninle göz göze gelmiyor. Ama bir tabağı senin önüne koyuyor.', 'k7_suphe_hatice'],
      [N, 'Masanın başında babaannenin sandalyesi var. Hatice kendi tabağını hangi sandalyenin önüne koyacağını bilmiyor.'],
      [N, 'Kenan mutfaktan Rıfat’ın hasır taburesini getiriyor. Selim bahçe kapısından iki tepsi börek uzatıyor; komşular yapmış.'],
      [N, 'Masanın köşesine Hatice kimseye sormadan bir sandalye ve bir tabak daha koyuyor. Kimin için olduğunu söylemiyor.'],
      ['hatice', 'Ben nereye oturacağım {kh}? Kırk yıl ayakta servis yaptım bu masaya.']],
      ipucu: 'Hatice’nin oturduğu yer sofrada herkese bir şey söyleyecek.',
      choices: [
        { t: '“Babaannemin sağına.”', to: 'j8p', set: 'j_yer_sag', guven: { hatice: +1 } },
        { t: '“Tam karşısına. Gözünün içine bak.”', to: 'j8p', set: 'j_yer_karsi', guven: { muzeyyen: +1 } },
        { t: '“Sen seç.”', to: 'j8p', set: 'j_yer_kendi', guven: { hatice: +1, muzeyyen: -1 }, toast: 'Hatice Rıfat’ın taburesini köşeye, kapıya yakın koydu.' }] },

    j8p: { set: 'bahce', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Tabaklar dizilirken manolyanın dibindeki çalıların arasından bir kedi fırlayıp masanın üstüne çıkıyor. Tüyleri hâlâ biraz isli, kuyruğu dimdik: Pamuk.'],
      [N, 'Pamuk yan yalının çocuğunun kucağından kaçmış; çocuk bahçe kapısında nefes nefese duruyor.', 'h_kedi_komsu'],
      [N, 'Pamuk tabakların arasında yürüyüp babaannenin boş sandalyesinin önündeki tabağı kokluyor. Hatice ellerini beline koyuyor.']],
      ipucu: 'Pamuk bu evin kırk yıllık kedisinin torunu. Sofrada ona yer olup olmadığına sen karar ver.',
      choices: [
        { t: 'Pamuk’u kucakla, çimene bırak: “Sofra insanların.”', to: 'j9', set: 'j_kedi_cim' },
        { t: '“Ona da bir tabak koy Hatice. O da bu evden.”', to: 'j9', set: 'j_kedi_tabak', guven: { hatice: +1 } },
        { t: 'Pamuk’u fazladan sandalyenin üstüne koy.', to: 'j9', set: 'j_kedi_sandalye', guven: { muzeyyen: +1 } }] },

    j9: { set: 'bahce', bolum: 'Öğlen', mood: 'normal', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat'], son: true, lines: [
      [N, 'Öğlen olurken babaanneni tekerlekli sandalyeyle bahçeye getiriyorlar. Dr. Aylin bir saat izin vermiş.'],
      [N, 'Sandalyeyi Kenan itiyor, Rıfat’ın hırkası hâlâ üstünde. Yokuşta iki kere duruyor, babaannen ikisinde de elini onun eline koyuyor.', 'j_iten_kenan'],
      [N, 'Sandalyeyi Hatice itiyor. Kırk yıl önce bu bahçede ayakta durduğu yere bugün Hanımını getiriyor.', 'j_iten_hatice'],
      [N, 'Sandalyeyi sen itiyorsun. Babaannen yokuşun her taşını sana tek tek söylüyor: “Burada çocukken düştün. Burada Kenan.”', 'j_iten_sen'],
      [N, 'Nevzat masanın ucunda, kâğıdı önünde duruyor. Selim de gelmiş, babasından iki sandalye ötede.', 'j_selim_gelir'],
      [N, 'Selim bahçe kapısında bekliyor, içeri girmiyor.', 'j_selim_kapida'],
      [N, 'Hatice zarfı iki eliyle masaya koyuyor.', 'j_zarf_hatice'],
      [N, 'Kenan zarfı masaya koyup bir adım geri çekiliyor.', 'j_zarf_kenan'],
      [N, 'Zarfı masaya sen koyuyorsun.', 'j_zarf_sen'],
      [N, 'Hatice babaannenin sağında oturuyor. Kırk yılda ilk kez çay bardağını kendisi için dolduruyor.', 'j_yer_sag'],
      [N, 'Hatice babaannenin tam karşısında oturuyor. İkisi bir süre birbirinin gözüne bakıyor; kimse araya girmiyor.', 'j_yer_karsi'],
      [N, 'Hatice köşedeki Rıfat’ın taburesine oturmuş, kapıya yakın. Babaannen bir şey demiyor ama tabağını ona doğru itiyor.', 'j_yer_kendi'],
      [N, 'Masanın köşesinde fazladan bir sandalye ve önünde bir tabak var. Kimse oraya oturmuyor.'],
      [N, 'Masa, mahzenden çıkardığınız katlanır düğün masası. Ayağının altında silik bir tarih okunuyor: Haziran 1964.', 'j_masa_mahzen'],
      [N, 'Ferit Bey masanın ucunda, kravatlı, karısı yanında. Kırk yıllık komşu, ilk kez bu sofrada oturuyor.', 'j_ferit_davet'],
      [N, 'Nevzat bahçe kapısından giriyor, ön kapıdan değil. Babaannen bunu görüyor ve bir şey demiyor.', 'j_nevzat_davet'],
      [N, 'Babaannen Hatice’nin boynuna bakıyor; kırk yıl önce verdiği ince zinciri arıyor gibi. Sonra gözlerini kapatıp açıyor.', 'i_kiz_zincir'],
      [N, 'Fazladan sandalyede Pamuk kıvrılmış uyuyor. Babaannen kediye bakıp gülümsüyor: “Bu sandalye boş kalmayacaktı zaten.”', 'j_kedi_sandalye'],
      [N, 'Pamuk’un önündeki tabakta bir parça peynir var. Hatice kimseye bakmadan bir parça daha koyuyor.', 'j_kedi_tabak'],
      [N, 'Pamuk masanın altına sokulmuş, kuyruğunu ayaklarına dolamış; arada bir babaannenin terliğine sürtünüyor.', 'j_kedi_cim'],
      [N, 'Hatice Kenan’ın tabağına ilk çorbayı koyuyor. Kimse bir şey demiyor; herkes gördü.', 'j_hatice_once'],
      ['muzeyyen', 'Açın şu mührü.']],
      gelecek: 'Sezon finali: Mühür Kalkınca. Yalı kimin?' }
  }
};
