import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aile Grubundan Çıkılmaz · Bölüm 10 (final): "Yokuştan İnen Gelin"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Mekânlar: kuzguncuk (gün, gece), kuzguncuk_oda, iskele (gece), sokak (şafak).
// KARAKTERLER: selin, anne, baba, anneanne, ege, alaz, onur, sevim, turgut, kemal, arda, defne.
// Okunan önceki bayraklar: k1..k9 büyük kararları, hamile_ifsa, hamile_bilir, turgut_mikrofon, konusma_duzelt / konusma_oyle / konusma_ben, duvar_kal, ölçerler (ege, alaz, aile, koz).
// Büyük kararlar: k10_konusma_kendi / k10_konusma_sen (j3), k10_son_* (j6, son seçim).

export const cast = {};

export const bolum10 = {
  start: 'j_soguk',
  gorevler: [
    { id: 'a10_dugun', ad: 'Yokuştan inen gelin', alt: 'Altıyı on iki geçe. Selin’in tablosu artık sende. Bu düğünü kimse unutmasın.',
      adimlar: [{ id: 'ayakkabi', ad: 'Gelinin ayakkabısını yetiştir' }, { id: 'konusma', ad: 'Anneannenin konuşmasını sahneye çıkar' }, { id: 'mikrofon', ad: 'Mikrofona doğru şeyi götür' }], gerek: 2,
      odul: { not: 'Görev tamam: yokuştaki düğün senin elinden geçti.' } }],
  onceki: [
    ['Bu gece Selin yokuştan inecek.'],
    ['Ege’ye “Kal” dedin.', 'k9_ege_kal'],
    ['Ege’ye git dedin. Uçağı bu gece.', 'k9_ege_git'],
    ['Alaz’a kal dedin.', 'k9_alaz_kal'],
    ['Alaz’a git dedin. Uçağı bu gece.', 'k9_alaz_git'],
    ['Selin’in sırrını masada söyledin.', 'hamile_ifsa']],
  nodes: {
    j_soguk: { set: 'kuzguncuk', soguk: true, lines: [
      [N, 'Kuzguncuk yokuşunun tepesinde beyaz spor ayakkabılı bir gelin duruyor. Arkasında güneş batmak üzere.'],
      [N, 'Yokuşun iki yanında dört yüz kişi var. Hepsinin elinde telefon; hiçbiri kayıtta değil.'],
      [N, 'Saat altıyı on bir geçiyor. Bir dakika sonra gelin yürümeye başlayacak.']],
      next: 'j0' },

    j0: { set: 'kuzguncuk', bolum: 'Bölüm 10 · Yokuştan İnen Gelin', on: ['anne', 'baba', 'selin'], lines: [
      [N, 'Düğün günü, öğleden sonra dört. Buzdolabındaki son kâğıt annenin yazısıyla: “BUGÜN.” Panik yok satırı yok; annen yazmamış.'],
      [N, 'Selin’in tablosu sende. Telefonunda yirmi iki satır, yirmi biri yeşil. En altta “Kardeşim” satırı hâlâ boş duruyor.'],
      [N, 'Baban pazar kravatını takmış. Sağ elinin avucunda pembe bir iz kalmış ama tokalaşırken artık çekmiyor.'],
      [N, 'Annen saçını Melahat Hanım’a yaptırmış. Çantasında cam bezi yok; Selin’in ayakkabısının yedek bağcığı var.'],
      [N, 'Anneannenin evinin önünde koliler yok bugün. Turgut Dayı hepsini arka bahçeye taşımış, üstlerini bayram örtüsüyle örtmüş.', 'k7_ev_sat'],
      [N, 'Parmaklıkta anneannenin kâğıdı hâlâ asılı: “SATILIK DEĞİL.” Turgut Dayı bu sabah üstüne şeffaf bant çekmiş.', 'k7_ev_kal'],
      ['selin', 'Tablo sende. Ben bugün sadece yürüyeceğim. Bir şey ters giderse sen bilirsin.']],
      ipucu: 'İki saat var. Herkese yetişemezsin; ilk kime gideceğini seç.',
      choices: [
        { t: 'Önce anneannene git. Konuşması hazır mı bak.', to: 'j0b', set: 'j0_anneanne', guven: { aile: +1 } },
        { t: 'Önce Arda’yla Defne’nin yanına. Kemal Bey’le baban aynı masada mı?', to: 'j0b', set: 'j0_masa' },
        { t: 'Selin’in yanında kal. Saçını tut.', to: 'j0b', set: 'j0_selin', guven: { selin: +1 } }] },

    j0b: { set: 'kuzguncuk', on: ['anneanne', 'arda', 'defne', 'selin'], lines: [
      [N, 'Anneannen alt katta, sandığın başında konuşmasını bir kez daha okuyor. Dudakları kıpırdıyor; sesini kimse duymuyor. Seni görünce defteri kapatıyor: “Hazır.”', 'j0_anneanne'],
      [N, 'Masa planında Kayalar ile Karacalar karşı karşıya yazılmış. Arda ile Defne isim kartlarını değiştirip iki babayı yan yana oturtuyor.', 'j0_masa'],
      ['arda', 'Kimse bir şey demezse kimse bir şey demez. Bu ailenin kuralı bu.', 'j0_masa'],
      [N, 'Selin’in saçına mavi tarağı sen takıyorsun. Selin aynada sana bakıyor ve uzun süre bir şey demiyor. Sonra “Sağ ol” diyor; yalnızca bu.', 'j0_selin'],
      [N, 'Saat beş. Yokuşta mumlar yakılmaya başlıyor.']],
      next: 'j1' },

    j1: { set: 'kuzguncuk', on: ['ege', 'alaz'], lines: [
      [N, 'Yokuşun tepesinde Ege ses masasını kuruyor. Kulaklığı boynunda, dedenin gitarı yanında.'],
      [N, 'Ses masasının kenarında bir uçak bileti yok. Ege onu dün gece iskelede yırttı.', 'k9_ege_kal'],
      [N, 'Ses masasının kenarına bir kâğıt bantlanmış: “Şarkı listesi. Görüldü sona.” Ege on biri yirmi geçe gidecek.', 'k9_ege_git'],
      [N, 'Ege dün gece hiçbir şey sormadı. Bugün de sormuyor; ama gözü sende.', 'k9_ege_sus'],
      [N, 'Yokuşun ortasında Alaz ışıldağın açısını ayarlıyor. Fethi Bey yanında, eli titrese de direği tutuyor.'],
      [N, 'Alaz’ın sırt çantası yok. Kapadokya bekleyecek.', 'k9_alaz_kal'],
      [N, 'Alaz’ın sırt çantası bir sandalyenin dibinde, ağzı kapalı. On biri kırk geçe uçuyor.', 'k9_alaz_git'],
      [N, 'Alaz’ın çantası hazır ama henüz karar vermemiş. Dün gece karar ona kaldı.', 'k9_alaz_sus']],
      next: 'j2' },

    j2: { set: 'kuzguncuk', on: ['selin', 'anne'], lines: [
      [N, 'Altıyı on geçe Selin yokuşun tepesinde duruyor. Duvağı yok; saçında anneannenin mavi tarağı var.'],
      [N, 'Tam yürümeye hazırlanırken eğiliyor. Sağ ayakkabısının bağcığı kopmuş; boncuklar taşlara saçılmış.'],
      ['selin', 'Yok. Hayır. Bu tabloda yoktu.'],
      [N, 'Annenin çantasında yedek bağcık var ama annen yokuşun dibinde. Güneş batmak üzere; bir dakika sonra ışık gidecek.']],
      ipucu: 'Bir dakika var. Her şeyi kurtarmak için yetmez belki, ama bir şeyi kurtarır.',
      sure: 8,
      choices: [
        { t: 'Kendi ayakkabının bağcığını çıkar ve Selin’in ayakkabısına geçir.', to: 'j2b', set: 'j2_bagcik', adim: 'a10_dugun.ayakkabi', guven: { selin: +1 } },
        { t: 'Annene bağır: “Anne! Bağcık!”', to: 'j2b', set: 'j2_anne', adim: 'a10_dugun.ayakkabi', guven: { aile: +1 } },
        { t: 'Donup kal.', to: 'j2b', set: 'j2_donup', varsayilan: true }] },

    j2b: { set: 'kuzguncuk', on: ['selin', 'anne', 'onur'], lines: [
      [N, 'Diz çöküp bağcığı geçiriyorsun. Senin ayakkabın açılıyor; topallayarak kenara çekiliyorsun. Selin gülüyor: “Tabloya yazıyorum.”', 'j2_bagcik'],
      [N, 'Annen yokuşu koşarak çıkıyor, nefes nefese. Bağcığı kendisi geçiriyor; parmakları titremiyor. Otuz iki yıldır bu an için hazırlanmış gibi.', 'j2_anne'],
      [N, 'Sen olduğun yerde kalakalıyorsun. Onur koşup yanından geçiyor, cebinden bir mendil çıkarıyor ve ayakkabıyı mendille bağlıyor.', 'j2_donup'],
      [N, 'Altıyı on iki geçe. Ege ilk akoru basıyor. Ses yokuştan aşağı akıyor.'],
      [N, 'Selin yürüyor. Güneş tam arkasında. Alaz ışıldağı kapatıyor; bu karede ışığa gerek yok.'],
      [N, 'Yokuşun dibinde Onur bekliyor. Selin yanına varınca durup mikrofonu istiyor.']],
      next: 'j2c' },

    j2c: { set: 'kuzguncuk', on: ['selin', 'onur', 'sevim'], lines: [
      [N, 'Selin mikrofona eğiliyor. Dört yüz kişi susuyor.', '!hamile_ifsa'],
      ['selin', 'Bir şey söyleyeceğim. Onur, sana da. Hamileyim.', '!hamile_ifsa'],
      [N, 'Onur’un dizleri bükülüyor. Sevim Hanım çubuğu havaya kaldırıyor, sonra hatırlıyor ve indiriyor. Bütün yokuş alkışlıyor.', '!hamile_ifsa'],
      [N, 'Selin mikrofona eğiliyor ama ne söyleyeceğini bilemiyor. Söyleyecekti; dün gece söylendi. “Teşekkür ederim” diyor yalnızca.', 'hamile_ifsa'],
      [N, 'Kalabalığın içinde Selin bir an seni arıyor. Buluyor. Gülümsüyor ama gözleri gülmüyor.', 'hamile_ifsa'],
      [N, 'Sonra mikrofonu anneannene uzatıyor. Sıra konuşmada.']],
      next: 'j3' },

    j3: { set: 'kuzguncuk', on: ['anneanne'], soru: 'Anneannenin konuşmasını kim okuyacak?', lines: [
      [N, 'Anneannen mavi defteri açıyor. Kalabalık yine susuyor; bu sefer bir başka türlü.'],
      [N, 'Dün gece harfleri birlikte düzelttiniz. Ters N düz, eksik harf yerinde.', 'konusma_duzelt'],
      [N, 'Harfler dün geceki gibi. Ters N ters, bitişik kelimeler bitişik.', 'konusma_oyle'],
      [N, 'Anneannen sana bakıyor. Dün gece “ben okuyayım” demiştin.', 'konusma_ben'],
      [N, 'Anneannen gözlüğünü takıyor, sonra çıkarıyor. Bantsız gözüyle sayfaya bakıyor.', 'ameliyat_simdi'],
      [N, 'Elleri titriyor. Mikrofonu bir sana, bir deftere bakarak tutuyor.']],
      ipucu: 'Anneannen bir yıldır bu an için okula gitti. Ama sesi titriyor.',
      choices: [
        { t: 'Arkasına geç ve elini omzuna koy. Bir şey deme.', to: 'j3b', set: 'k10_konusma_kendi', adim: 'a10_dugun.konusma', guven: { aile: +1 },
          buyuk: 'Anneannen konuşmasını kendisi okudu.' },
        { t: 'Mikrofonu nazikçe al: “Ben okuyayım anneanne, sen yanımda dur.”', to: 'j3b', set: 'k10_konusma_sen', adim: 'a10_dugun.konusma',
          buyuk: 'Anneannenin konuşmasını sen okudun.' }] },

    j3b: { set: 'kuzguncuk', on: ['anneanne', 'turgut'], lines: [
      [N, 'Anneannen okuyor. Yavaş, harf harf. “BU YOKUŞU HİKMET İLE ÇIKTIM.” Bir yerde takılıyor; kalabalıktan bir çocuk sesi o kelimeyi söylüyor, anneannen gülüp devam ediyor.', 'k10_konusma_kendi'],
      [N, '“BEN OKUMAYI ÖĞRENDİM. SİZ DE BİR ŞEY ÖĞRENİN.” Son cümlede yokuş ayağa kalkıyor. Muhtar Şükrü Bey kasketini havaya atıyor ve kasket bir ışık zincirine takılıyor.', 'k10_konusma_kendi'],
      [N, 'Sen okuyorsun. Anneannen yanında, her kelimede dudakları seninle birlikte kıpırdıyor. Son cümlede mikrofonu bir an ona uzatıyorsun.', 'k10_konusma_sen'],
      ['anneanne', 'SİZ DE BİR ŞEY ÖĞRENİN.', 'k10_konusma_sen'],
      [N, 'Turgut Dayı mikrofonu alıyor. Elleri terli. “Anne” diyor. “Özür dilerim. Evini, borcumu, hepsini.” Mikrofonu bırakıp annesine sarılıyor.', 'turgut_mikrofon'],
      [N, 'Masalarda kırk mum yanıyor. Turgut Dayı bir köşede durup annesine bakıyor; bu gece mikrofona yaklaşmıyor.', '!turgut_mikrofon'],
      [N, 'Necla Abla mikrofon listesini okuyor. Sırada sen varsın.']],
      next: 'g10kanit' },

    g10kanit: { set: 'kuzguncuk', on: ['selin'], lines: [
      [N, 'Mikrofona doğru yürürken elin cebine gidiyor. Bu yaz biriktirdiğin şeyler cebinde.']],
      ipucu: 'Cebinden ne çıkarırsan, bu gece onunla hatırlanacaksın.',
      oyun: { tur: 'kanit', kim: 'selin', soru: 'Mikrofondan önce cebinden ne çıkarıyorsun?', esyalar: [
        { id: 'mektup', ad: 'Ege’nin mektubu', t: 'Yedi yıllık zarf. Kalmak sütunu hâlâ boş.', sonuc: 'dogru', tepki: 'Zarfı havaya kaldırıyorsun. Selin kalabalığın içinde başını öne eğiyor, sonra kaldırıyor. Tablosunda “Mektup” satırı yeşile dönüyor.' },
        { id: 'foto', ad: 'Alaz’ın yedi fotoğrafı', t: 'Arkalarında tek kelimeler; yedincisi boş.', sonuc: 'dogru', tepki: 'Fotoğrafları gösteriyorsun. Yedincinin arkasına kalemle bir kelime yazıp Alaz’a uzatıyorsun.' },
        { id: 'onluk', ad: 'Dedenin önlüğünün ipi', t: 'Fırında bir ay boyunca beline bağladığın ip.', sonuc: 'dogru', tepki: 'İpi çıkarınca baban kalabalığın içinde bıyığını sıvazlıyor. Rıza Usta bir tepsi ekmeği havaya kaldırıyor.' },
        { id: 'telefon', ad: 'Telefonun', t: 'İçinde bu yazın bütün sırları var.', sonuc: 'yanlis', tepki: 'Telefonunu çıkarıyorsun. Ekranda aile grubu açık. Anneannen sana uzaktan bakıyor ve başını iki yana sallıyor.' }] },
      choices: [
        { t: 'Bir hatıra çıkardın.', to: 'j4', sonuc: 'dogru', adim: 'a10_dugun.mikrofon', set: 'g10_hatira' },
        { t: 'Telefonunu çıkardın.', to: 'j4', sonuc: 'yanlis', set: 'g10_telefon' },
        { t: 'Elin cebinde kaldı.', to: 'j4', set: 'g10_bos' }] },

    j4: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Mikrofon elinde. Dört yüz kişi sana bakıyor. Hava kararmış; ışık zincirleri yokuşun iki yanında yanıyor.'],
      [N, 'Selin’e bakıyorsun. Tablosundaki son satır hâlâ boş: “Kardeşim.”'],
      [N, 'Selin yedi yıl önce senin yerine karar verdi. Bugün o satırı sen dolduruyorsun.', 'k7_selin_affet'],
      [N, 'Selin’le aranızdaki boşluk kapanmadı. Ama bugün yokuşun dibinde seni arıyor.', 'k7_selin_kirgin'],
      [N, 'Annen sana bakıyor. Telefonunu iki eliyle tutuyor; bir şey verecekmiş gibi.', 'aile>=4'],
      [N, 'Telefonun cebinde titriyor. Bu yaz öğrendiğin bütün sırlar dilinin ucunda.', 'koz>=5'],
      [N, 'Yokuşun tepesinden Ege sana bakıyor. Arkasında dedenin gitarı.', 'k9_ege_kal'],
      [N, 'Işıldağın altında Alaz makinesini indirmiş, bekliyor.', 'k9_alaz_kal']],
      next: 'j5' },

    j5: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'baba'], lines: [
      [N, 'Bu gece bir şey söyleyeceksin. Ya da hiçbir şey söylemeyeceksin; o da bir şey.'],
      [N, 'Fırında bir ay boyunca sabah dörtte kalktığın aklına geliyor. Rıza Usta’nın elleri, babanın sargısı.', 'k6_firin_sen'],
      [N, 'Anneannenin arka bahçesindeki koliler aklına geliyor. Bu ev bu gece son kez bu kadar kalabalık.', 'k7_ev_sat'],
      [N, 'Mikrofonu ağzına yaklaştırıyorsun. İlk cümle her şeyi belirleyecek.']],
      ipucu: 'İlk cümle bir kapı aralar. Ama kapıyı hangi yöne açacağın sonra belli olacak.',
      choices: [
        { t: '“Bu yaz bu ailede herkes bir yanlış mesaj attı.”', to: 'j5b', set: 'j5_yanlis', guven: { aile: +1 } },
        { t: '“Ablam bana bir mektup borçluydu.”', to: 'j5b', set: 'j5_mektup', guven: { selin: -1, koz: +1 } },
        { t: 'Bir süre hiçbir şey söyleme.', to: 'j5b', set: 'j5_sus' }] },

    j5b: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'baba'], lines: [
      [N, 'Yokuş gülüyor. Annen “Doğru” diye bağırıyor; Sevim Hanım alkışlıyor. Baban bıyığını sıvazlıyor.', 'j5_yanlis'],
      [N, 'Yokuş susuyor. Selin yerinde kıpırdamıyor; sonra başını kaldırıp sana dosdoğru bakıyor.', 'j5_mektup'],
      [N, 'Sessizlik uzuyor. Biri öksürüyor, biri bir bardak bırakıyor. Kimse acele etmiyor.', 'j5_sus']],
      next: 'j6' },

    j6: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'baba', 'anneanne'], soru: 'Bu gece nasıl bitecek?', lines: [
      [N, 'Herkes susuyor. Yokuştan aşağı bir martı süzülüyor; ışık zincirlerinin üstünden geçip denize iniyor.'],
      [N, 'Buraya kadar verdiğin her karar bu yokuşta bir kapı açtı ya da kapattı.']],
      ipucu: 'Bu yaz kimin yanında durduysan, o kapı bu gece açık.',
      choices: [
        { t: '“Kardeşime.” De ve mikrofonu bırak. Sonra iskeleye in, telefonu kapat.', to: 'ep_gorudu', set: 'k10_son_gorudu',
          buyuk: 'Mikrofonu bırakıp iskeleye indin. Kimseye cevap vermedin.' },
        { t: 'Mikrofonu bırak ve yokuşun tepesine, ses masasına çık.', to: 'ep_ege', set: 'k10_son_ege', if: 'k9_ege_kal',
          buyuk: 'Gecenin sonunda Ege’nin yanına çıktın.' },
        { t: 'Mikrofonu bırak ve ışıldağın altına, Alaz’ın yanına git.', to: 'ep_alaz', set: 'k10_son_alaz', if: 'k9_alaz_kal',
          buyuk: 'Gecenin sonunda Alaz’ın yanına gittin.' },
        { t: '“Kırk tepsi ekmek bitti, yarına hamur lazım.” Babana dön.', to: 'ep_firin', set: 'k10_son_firin', if: 'k6_firin_sen',
          buyuk: 'Düğünün ortasında babanla fırına indin.' },
        { t: 'Annenin uzattığı telefonu al.', to: 'ep_grup', set: 'k10_son_grup', if: 'aile>=4',
          buyuk: 'Annen seni aile grubunun yöneticisi yaptı.' },
        { t: 'Mikrofona eğil ve bu yazın bütün sırlarını say.', to: 'ep_sessiz', set: 'k10_son_sessiz', if: 'koz>=5',
          buyuk: 'Bütün sırları mikrofonda söyledin.' },
        { t: 'Mikrofonu anneannene ver: “Bu evin son gecesi. Son sözü sen söyle.”', to: 'ep_satildi', set: 'k10_son_satildi', if: 'k7_ev_sat',
          buyuk: 'Evin son gecesinde son sözü anneannene bıraktın.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler (her son için en az üç koşullu satır)
    ep_gorudu: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'İskeleye inerken yokuştaki müzik arkanda kalıyor.'],
      [N, 'İlk sabah Ege’nin mesajını Görüldü’de bırakmıştın. Bu gece de aynı ekran önünde.', 'g1_gorudu'],
      [N, 'İlk sabah Ege’ye cevap yazmıştın. Ama sonra bir yerde durdun.', 'a8_ege_yaz'],
      [N, 'Ege’ye git dedin. Uçağı on biri yirmi geçe kalkıyor.', 'k9_ege_git'],
      [N, 'Ege’ye dün gece bir şey demedin. Bu gece de demeyeceksin.', 'k9_ege_sus'],
      [N, 'Alaz’a git dedin. Uçağı on biri kırk geçe.', 'k9_alaz_git'],
      [N, 'Alaz’a da bir şey demedin. Karar ona kaldı, o da bilmiyor.', 'k9_alaz_sus'],
      [N, 'Yedi yıl önceki mektubu Selin’e sormadan bekledin. Bu gece de bekliyorsun; ama kime, bilmiyorsun.', 'k5_mektup_bekle'],
      [N, 'Selin’i affetmemiştin. Yokuşta ona “kardeşime” dedin; yetecek mi bilmiyorsun.', 'k7_selin_kirgin']],
      next: 'e_gorudu' },

    ep_ege: { set: 'kuzguncuk', mood: 'gece', on: ['ege'], lines: [
      [N, 'Yokuşun tepesine çıkıyorsun. Ege gitarı bırakıp ayağa kalkıyor.'],
      [N, 'Bayramın ilk gecesi onunla iskeleye inmiştin. Simidin yarısı hâlâ aklında.', 'k2_gece_ege'],
      [N, 'Bayramın ilk gecesi onu kapıda bırakıp vapura binmiştin. Ege bunu bir kez bile anmadı.', 'k2_gece_alaz'],
      [N, 'Gece yarısı iskeleye sen gitmiştin. Ege o gece kimseyi beklemiyordu.', 'k5_iskele_git'],
      [N, 'Hastane bahçesinde ona “yarım kaldım” demiştin. On dokuz kişi duymuştu.', 'k6_ses_ege'],
      [N, 'Yokuşun duvarına “Kal” yazmıştın. Tebeşir hâlâ duruyor.', 'duvar_kal'],
      [N, 'Dün gece iskelede “Kal” dedin. Bileti oracıkta yırttı.', 'k9_ege_kal']],
      next: 'e_ege' },

    ep_alaz: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Işıldağın altına yürüyorsun. Alaz makineyi Fethi Bey’e uzatıyor.'],
      [N, 'İlk gün kafede onun oyunu sen vermiştin. Simidi elinden düşmüştü.', 'k1_foto_alaz'],
      [N, 'İlk gün Fethi Bey’i seçmiştin. Alaz yine de bütün yaz ikinci makine olarak yanındaydı.', 'k1_foto_fethi'],
      [N, 'Bayramın ilk gecesi onunla son vapura koşmuştun.', 'k2_gece_alaz'],
      [N, 'Hastane bahçesinde ona “bir kere bir şey al, benden” demiştin.', 'k6_ses_alaz'],
      [N, 'Nikâh akşamı sahilde limonunu ilk kez sıktı. Sen yanındaydın.', 'k8_aksam_alaz'],
      [N, 'Dün gece sekizinci fotoğrafın arkasını çevirdin.', 'k9_alaz_kal']],
      next: 'e_alaz' },

    ep_firin: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Babanla yokuştan iniyorsunuz. Kravatı cebinde, elinin izi pembe.'],
      [N, 'İlk sabah babanın mesajını sen silmiştin. O sabah ilk kez fırının kapısından girdin.', 'k1_baba_ort'],
      [N, 'İlk sabah babanın mesajını annene göstermiştin. Baban sana bunun için hiç kızmadı.', 'k1_baba_soyle'],
      [N, 'Kemal Bey’in sırrını babana göstermiştin. Un artık yarı fiyatına, ama açıkça.', 'k4_kemal_soyle'],
      [N, 'Kemal Bey’in sırrını saklamıştın. Un hâlâ sabah üç buçukta kapıya bırakılıyor.', 'k4_kemal_sakla'],
      [N, 'Bir ay boyunca sabah dörtte kepengi sen kaldırdın. Menteşe artık gıcırdamıyor.', 'k6_firin_sen'],
      [N, 'Nikâh akşamı Selin’le un çuvallarının arasında oturmuştun.', 'k8_aksam_selin']],
      next: 'e_firin' },

    ep_grup: { set: 'kuzguncuk', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen telefonunu sana uzatıyor. Ekran parmak izleriyle dolu.'],
      [N, 'Annenin sesli mesajını o gün sen üstlenmiştin. Annen bunu hiç unutmadı.', 'k3_mesaj_ustlen'],
      [N, 'Annene o gün özrü kendin dile demiştin. Sevim Hanım ile annen o günden beri aynı tabaktan yiyor.', 'k3_mesaj_ozur'],
      [N, 'Kuzguncuk’taki levhayı herkesin önünde indirmiştin.', 'k2_tabela_sok'],
      [N, 'Levhaya dokunmamış, kararı anneanneye bırakmıştın.', 'k2_tabela_birak'],
      [N, 'Turgut Dayı’nın borcunu kimseye söylememiştin. Bu ailede bir sır, bir kez olsun, iyi saklandı.', 'k4_dayi_sakla'],
      [N, 'Selin’i affetmiştin. Tablosundaki son satır bu gece yeşil.', 'k7_selin_affet']],
      next: 'e_grup' },

    ep_sessiz: { set: 'kuzguncuk', mood: 'gece', on: ['anne', 'selin'], lines: [
      [N, 'Mikrofona eğiliyorsun. Bu yaz biriktirdiğin her şey bir anda geliyor.'],
      [N, 'İlk sabah babanın mesajını annene sen göstermiştin.', 'k1_baba_soyle'],
      [N, 'Arda’nın sırrını bir köşeye yazmıştın. Lazım olur demiştin.', 'arda_koz'],
      [N, 'Turgut Dayı’nın borcunu herkesin önünde söylemiştin.', 'k4_dayi_soyle'],
      [N, 'Mektubu Selin’e gazinoda, hazır olmadan sormuştun.', 'k5_mektup_sor'],
      [N, 'Selin’in sırrını dün gece masada söylemiştin.', 'hamile_ifsa'],
      [N, 'Selin’i affetmemiştin.', 'k7_selin_kirgin']],
      next: 'e_sessiz' },

    ep_satildi: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne', 'turgut'], lines: [
      [N, 'Mikrofonu anneannene veriyorsun. Arkada, örtünün altında kırk iki koli bekliyor.'],
      [N, 'Bayramın ilk günü levhayı indirmiştin. Sonra evin satılmasına sen razı oldun.', 'k2_tabela_sok'],
      [N, 'Bayramın ilk günü levhaya dokunmamıştın. Kararı anneanneye bırakmıştın; o da sana bıraktı.', 'k2_tabela_birak'],
      [N, 'Turgut Dayı’nın borcunu herkesin önünde söylemiştin. Ev o borcu kapattı.', 'k4_dayi_soyle'],
      [N, 'Turgut Dayı’nın borcunu saklamıştın. Ev o sırrı da kapattı.', 'k4_dayi_sakla'],
      [N, 'Anneannene “sat” dedin. Turgut Dayı o gün annesinin elini öpmüştü.', 'k7_ev_sat'],
      [N, 'Anneannen nikâh defterine adını yazmıştı. Bu gece de son sözü o yazacak.', 'k8_sahit_anneanne']],
      next: 'e_satildi' },

    ...sonlar
  }
};
