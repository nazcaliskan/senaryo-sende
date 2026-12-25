import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 6: "Kayıttaki Ses"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Selin'in eski odasında kutu açılacakken baban fırında elini yakar. Hastanede bütün aile; senin sesli mesajın yanlış gruba düşer.
// Mekânlar: oda (Selin'in eski odası), sokak, hastane (gün, gece, şafak).
// KARAKTERLER: selin, kemal, anne, baba, arda, defne, anneanne, sevim, ege, alaz, onur.
// Okunan önceki bayraklar: k5_mektup_sor / k5_mektup_bekle, k5_iskele_git / k5_iskele_sevim, k4_kemal_soyle, oy_kemal, k1_foto_alaz, g1_hamur, k3_mesaj_ustlen, d7c_okuma_soyle, k4_dayi_soyle.
// Büyük kararlar: k6_firin_sen / k6_firin_arda / k6_firin_kapat (f5), k6_ses_ege / k6_ses_alaz / k6_ses_selin (f6).
// Sonraki bölümlerin okuduğu küçük bayraklar: kutu_yanimda, ameliyat_simdi, f8_acik.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'a6_acil', ad: 'Acil servis', alt: 'Baban elini yaktı. Bütün aile bir koridorda. Bu gece kimse yalnız kalmasın.',
      adimlar: [{ id: 'esya', ad: 'Babanın eşyalarını topla' }, { id: 'baba', ad: 'Babanın yanında otur' }, { id: 'sabah', ad: 'Şafakta anneannenin mesajına cevap ver' }], gerek: 2,
      odul: { guven: { aile: +1 }, not: 'Ailen sana daha çok güveniyor · ipucu: kutu hâlâ açılmadı.' } }],
  onceki: [
    ['Gece yarısı Ege’nin yanına gittin.', 'k5_iskele_git'],
    ['Ege’nin yerini annesine söyledin.', 'k5_iskele_sevim'],
    ['Mektubu Selin’e gazinoda sordun.', 'k5_mektup_sor'],
    ['Mektubu sormadın. Selin’e zaman verdin.', 'k5_mektup_bekle'],
    ['Düğün salonu iflas etti. Kapora gitti.']],
  nodes: {
    g6soguk: { set: 'hastane', mood: 'gece', soguk: true, lines: [
      [N, 'Bir acil servis koridoru. Duvardaki çay makinesinin üstüne bir kâğıt yapıştırılmış: “Çalışıyor. Vurun.”'],
      [N, 'Makinenin önünde on bir kişi sıraya girmiş. Hepsi aynı ailedenmiş gibi duruyor; çünkü öyle.'],
      [N, 'Telefonların hepsi aynı anda titriyor. Bir sesli mesaj. Gönderen sensin.']],
      next: 'f0' },

    f0: { set: 'oda', bolum: 'Bölüm 6 · Kayıttaki Ses', on: ['selin'], lines: [
      [N, 'Pazar sabahı onu çeyrek geçe. Selin’in eski odası artık depo: koliler, kullanılmayan bir koşu bandı, kurumuş bir kaktüs.'],
      [N, 'Kapının pervazında boy çizgileri var. En üstteki Selin’in on yedi yaşı; ondan sonra kimse çizmemiş.'],
      [N, 'Selin dolabın üstünden bir ayakkabı kutusu indiriyor. Kapağında kendi yazısıyla: “Üniversite. Notlar. Dokunma.”'],
      ['selin', 'Gazinoda sordun. Haklıydın. Ben hazır olmayı bekliyordum, hazır olmayacaktım.', 'k5_mektup_sor'],
      ['selin', 'Sormadın. Bir hafta boyunca sormadın. O yüzden bugün açıyorum.', 'k5_mektup_bekle'],
      [N, 'Selin kutuyu yatağın üstüne koyuyor. Kapağın kenarını tutuyor ve kaldırmadan önce bir an duruyor.'],
      [N, 'Telefonun çalıyor. Ekranda “Rıza Usta” yazıyor. Rıza Usta hiç aramaz.']],
      next: 'f1' },

    f1: { set: 'oda', on: ['selin'], lines: [
      [N, 'Rıza Usta’nın sesi titriyor: “Baban elini yaktı. Fırın kapağı. Menteşe gıcırdıyordu, ben yağlayacaktım…”'],
      [N, 'Selin kutunun kapağını bırakıyor. İkiniz aynı anda ayağa kalkıyorsunuz.'],
      [N, 'Kutu yatağın üstünde duruyor. Açılmamış. Selin bir an ona bakıyor.']],
      ipucu: 'Yedi yıl bekleyen bir kutu birkaç saat daha bekler mi?',
      choices: [
        { t: 'Kutuyu koltuğunun altına al. Bırakmak olmaz.', to: 'f1b', set: 'kutu_yanimda', guven: { ege: +1 } },
        { t: 'Kutuyu bırak. Önce baban.', to: 'f1b', set: 'kutu_birak', guven: { aile: +1 } },
        { t: 'Kutuyu Selin’in eline ver: “Senin. Sen getir.”', to: 'f1b', set: 'kutu_selin', guven: { selin: +1 } }] },

    f1b: { set: 'sokak', on: ['kemal', 'selin'], lines: [
      [N, 'Apartmanın önüne indiğinizde gri, eski bir araba kapının önünde duruyor. Kemal Bey pijamasının üstüne ceketini giymiş.'],
      ['kemal', 'Binin. Ambulans beklenmez. Nihat’ı ben götürürüm.', 'k4_kemal_soyle'],
      ['kemal', 'Binin. Ambulans beklenmez. Defne söyledi.', '!k4_kemal_soyle'],
      [N, 'Fırına uğruyorsunuz. Baban kaldırımda, sağ elini bir bez havluya sarmış. Rıza Usta yanında, beyaz önlüğü una ve kana bulanmış.'],
      [N, 'Kemal Bey babanı arka koltuğa oturtuyor ve hiçbir şey demeden kemerini takıyor. On iki yıldır konuşmayan iki adam.'],
      ['kemal', 'Tut. Sıkma. Kırmızı ışıkta geçeceğim, kimse bir şey demesin.']],
      next: 'f2' },

    f2: { set: 'hastane', on: ['anne', 'baba', 'arda', 'defne'], lines: [
      [N, 'Acil serviste doktor Nesrin Hanım babanın elini açıyor. İkinci derece yanık. “Bir ay fırın yok” diyor. “Hamur da yok, un da yok.”'],
      [N, 'Annen koridorda bir yandan babanın ceketini katlıyor, bir yandan telefonla Selin’in kaynanasını arıyor. İkisini birden yapıyor.'],
      ['anne', 'Nihat. Bir ay. Sen bir ay evde oturamazsın, ben biliyorum.'],
      ['baba', 'Otururum Gülten. Kızım evleniyor. Otururum.'],
      [N, 'Arda babanın sağlam eline kendi kulaklığını takıyor. Telefonunda dünkü maçın özetini açıyor. Baban maç izlemez ama izliyor.'],
      [N, 'Koridorun ucundan bir kız elinde iki simitle geliyor. Defne. Kimseye bakmadan simitleri Arda’ya veriyor.'],
      ['anne', 'Bu kim?'],
      [N, 'Arda bir saniye duruyor. Sonra “Kayalar’ın kızı” diyor. “Defne.” Annen Defne’ye bakıyor, simitlere bakıyor ve bir simit alıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Oturur anne.', y: 1, cevap: 'Göreceğiz.' }, { t: '(babana bak)', y: 0 }] }],
      next: 'g6ara' },

    g6ara: { set: 'hastane', lines: [
      [N, 'Babanı serum odasına alıyorlar. Annen sana bir poşet uzatıyor: “Babanın eşyaları fırında dağılmış, Rıza Usta getirmiş. Eksik var mı bak.”'],
      [N, 'Poşet koridorda yere devriliyor. İçindekiler parlak zemine saçılıyor.']],
      ipucu: 'Baban üç şeyi hiç yanından ayırmaz: gözlüğü, yüzüğü ve bir şey daha.',
      oyun: { tur: 'ara', soru: 'Babanın saçılan eşyalarını topla.', gerek: 3, hak: 5,
        noktalar: [
          { yer: 'islak', ad: 'Islak zemin levhası', t: 'Levhanın dibinde babanın gözlüğü. Sağ camı unlu.' },
          { yer: 'saat', ad: 'Duvar saati', t: 'Saatin altındaki sıranın üstünde babanın alyansı. Yanmadan önce çıkarıp tezgâha koymuş olmalı.' },
          { yer: 'serit', ad: 'Yerdeki şeritler', t: 'Sarı şeridin üstünde katlanmış bir kâğıt. Dedenin fırının ilk ruhsatının fotokopisi: “Zafer Karaca, 1958.”' },
          { yer: 'ilan', ad: 'Duvardaki ilan', bos: true, t: 'İlanda “Refakatçi kartı olmayanlar giremez” yazıyor. On bir kişinin hiçbirinde kart yok.' },
          
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zeminde Arda’nın simidinden düşmüş susamlar.' }],
        sonucMetni: { tamam: 'Gözlük, alyans ve dedenin ruhsatı. Babanın üç şeyi.', eksik: 'Bir hemşire poşeti senin yerine topluyor. Bir şey eksik mi, bilemiyorsun.' } },
      choices: [
        { t: 'Babanın eşyalarını topladın.', to: 'f3', sonuc: 'tamam', adim: 'a6_acil.esya', set: 'g6_ruhsat' },
        { t: 'Eşyaların bir kısmı eksik.', to: 'f3', set: 'g6_eksik' }] },

    f3: { set: 'hastane', on: ['anneanne', 'sevim', 'anne'], lines: [
      [N, 'Öğlene doğru koridor doluyor. Sevim Hanım geliyor; bu sefer elinde telefon değil, bir termos çorba var. Annene sarılıyor.'],
      [N, 'Anneannen Turgut Dayı’nın koluna girerek geliyor. Koridorda bir sandalyeye çarpıyor, sonra bir sedyeye.', 'k4_dayi_sakla'],
      [N, 'Anneannen bastonuyla, tek başına geliyor; Turgut Dayı birkaç adım arkasında, ona yaklaşmaya cesaret edemiyor. Koridorda bir sandalyeye çarpıyor.', 'k4_dayi_soyle'],
      [N, 'Doktor Nesrin Hanım geçerken duruyor, anneannenin gözlerine bakıyor. “Siz bir göz doktoruna görünün” diyor. “İki gözde de ilerlemiş katarakt var.”'],
      ['anneanne', 'Benim gözüm bir şeyi görmüyorsa o şey bakmaya değmiyordur.'],
      [N, 'Ama sesi o kadar emin değil. Elini koridorun duvarında gezdiriyor, bir tutamak arıyor.']],
      ipucu: 'Anneannenin kararını ona sen vermeyeceksin. Ama bir şey söylersen onu dinler.',
      choices: [
        { t: '“Düğünden önce ameliyat ol anneanne. Selin’i net gör.”', to: 'f3b', set: 'ameliyat_simdi', guven: { aile: +1 } },
        { t: '“Düğünden sonra. Şimdi bir şey olmasın.”', to: 'f3b', set: 'ameliyat_sonra' },
        { t: '“Sen karar ver. Ben gelirim, hangisi olursa.”', to: 'f3b', set: 'ameliyat_kendi', guven: { aile: +1 } }] },

    f3b: { set: 'hastane', on: ['anneanne', 'anne', 'alaz', 'ege'], lines: [
      [N, 'Anneannen başını sallıyor. “Perşembe” diyor. “Kurs çarşamba. Perşembe gözüme baksınlar, cuma okula giderim.”', 'ameliyat_simdi'],
      [N, 'Anneannen “Düğünden sonra” diye tekrarlıyor ve elini senin koluna koyuyor. Koridorun sonuna kadar kolunu bırakmıyor.', 'ameliyat_sonra'],
      [N, 'Anneannen bir süre düşünüyor. “Ben bir yıl okula gittim” diyor. “Bir ameliyata da giderim. Ama kendi günümde.”', 'ameliyat_kendi'],
      [N, 'Annen annesinin yanına oturuyor. Bir şey söylemek istiyor, söyleyemiyor. Sonunda çantasından bir kalem çıkarıp anneannenin avucuna koyuyor.'],
      ['anne', 'Kursun ne zaman, anne? Seni ben götüreyim.'],
      [N, 'Anneannen kaleme bakıyor. Sonra kızına bakıyor. İlk kez kimseden saklamadığı bir şeyi kızının elinde görüyor.'],
      [N, 'Koridorun ucunda Alaz beliriyor. Elinde bir anlık fotoğraf var: fırının önünde babanın unlu elleri, bir sabah gizlice çekmiş.', 'k1_foto_alaz'],
      [N, 'Koridorun ucunda Ege beliriyor. Kulaklığını uzatıyor: “Babana. Uyuyamazsa. Dedenin çaldığı şarkıyı buldum, anneannen mırıldanmıştı.”', '!k1_foto_alaz']],
      ipucu: 'Bir hediye geldi. Kimin elinden alacağını herkes görüyor.',
      choices: [
        { t: 'Hediyeyi al ve babanın odasına götür.', to: 'f4', set: 'f3_hediye', guven: { alaz: +1, ege: +1 } },
        { t: '“Sen götür. Kendin ver.”', to: 'f4', set: 'f3_kendin_ver', guven: { aile: +1 } }] },

    f4: { set: 'hastane', mood: 'gece', on: ['baba'], lines: [
      [N, 'Akşam herkes yemeğe inince serum odasında babanla yalnız kalıyorsun. Elindeki sargı beyaz bir eldiven gibi.'],
      [N, 'Komodinin üstünde öğlen getirdiğin hediye duruyor. Baban arada bir sağlam eliyle ona dokunuyor.', 'f3_hediye'],
      ['baba', 'Babam fırında öldü. Sabah dörtte. Hamurun başında. Kalp. Ben on iki yaşındaydım.'],
      [N, 'Pencereden otoparkın sarı ışıkları vuruyor. Baban sargılı elini yorganın üstünde bir yerden bir yere koyuyor, rahat edemiyor.'],
      ['baba', 'Emekli olduğum gün kepengin üstünde kiralık yazısını gördüm. Durdum. Sonra içeri girdim. Annene söylemeden.'],
      ['baba', 'Hata mı yaptım?']],
      ipucu: 'Babana ne söylersen, o fırın bir ay sonra yeniden açılırsa onunla açılacak.',
      choices: [
        { t: '“Hata değil baba. Kırk yıl beklemişsin.”', to: 'f4b', set: 'baba_hata_yok', adim: 'a6_acil.baba', guven: { aile: +1 } },
        { t: '“Hataydı. Ama güzel bir hata.”', to: 'f4b', set: 'baba_guzel_hata', adim: 'a6_acil.baba' },
        { t: '“Bunu bana değil, anneme sor.”', to: 'f4b', set: 'baba_anneyle', guven: { aile: +1 } }] },

    f4b: { set: 'hastane', mood: 'gece', on: ['baba', 'anne'], lines: [
      [N, 'Baban gözlerini kapatıyor. Bıyığının altında bir şey kıpırdıyor; gülüyor mu ağlıyor mu anlaşılmıyor.', 'baba_hata_yok'],
      [N, 'Baban gülüyor. “Annen de öyle derdi” diyor. “Ben ona hep güzel hatalar yaptım.”', 'baba_guzel_hata'],
      [N, 'Kapı açılıyor ve annen giriyor. Kapıda duymuş; babanın yatağının kenarına oturuyor.', 'baba_anneyle'],
      [N, 'Annen kapıda duruyor, elinde iki çay. Bir tanesini babanın sağlam eline tutuşturuyor.'],
      ['anne', 'Otuz iki yıl önce ben de sana bir mektup yazdım. Yanlışlıkla annene verdim. Annen okudu. Sonra bana “Bu kızı bırakma” dedi oğluna.'],
      ['anne', 'Bu ailede her şey yanlış yere gider, Nihat. Sonra doğru yere varır.'],
      [N, 'Baban annenin elini tutuyor. Sargılı elle değil; öbürüyle. Annen elini çekmiyor.']],
      next: 'f5' },

    f5: { set: 'hastane', mood: 'gece', on: ['anne', 'baba', 'arda', 'defne'], soru: 'Bir ay boyunca fırını kim açacak?', lines: [
      [N, 'Gece on bir. Rıza Usta telefon ediyor: “Hamur bekler mi bilmem. Ben tek başıma kaldıramam. Kapatayım mı?”'],
      [N, 'Baban yataktan doğrulmaya çalışıyor. Annen omzuna bastırıp geri yatırıyor.'],
      [N, 'Arda ile Defne koridorda, kapının önünde duruyor. Defne’nin elinde Kayalar Un’un bir faturası var.'],
      ['arda', 'Biz yaparız. Defne’yle. Gece zaten uyumuyoruz.'],
      [N, 'Annen sana bakıyor. Senin bir işin var; bir ay boyunca her sabah dörtte kalkmak işinden olmak demek.'],
      [N, 'Baban da sana bakıyor ve hiçbir şey istemiyor. Bu, her şeyi istemekten daha ağır.']],
      ipucu: 'Fırın babanın sırrıydı. Bir ay boyunca kimin sırrı olacak?',
      choices: [
        { t: '“Ben açarım. Her sabah dörtte. Rıza Usta’yla.”', to: 'f5b', set: 'k6_firin_sen', guven: { aile: +1 },
          buyuk: 'Bir ay boyunca fırını sen açacaksın. Sabah dörtte.' },
        { t: '“Arda’yla Defne açsın. Ben her sabah uğrarım.”', to: 'f5b', set: 'k6_firin_arda', guven: { aile: +1 },
          buyuk: 'Fırını Arda’yla Defne’ye bıraktın. İki küs ailenin çocukları bir tezgâhta.' },
        { t: '“Kapatalım. Baban iyileşsin. Hamur bekler.”', to: 'f5b', set: 'k6_firin_kapat',
          buyuk: 'Fırının kepengi bir ay inik kalacak.' }] },

    f5b: { set: 'hastane', mood: 'gece', on: ['baba', 'arda', 'defne'], lines: [
      [N, 'Baban sargılı elini kaldırıp sana uzatıyor. Sen de eline değil, sargının ucuna dokunuyorsun. Bu, bir el sıkışma.', 'k6_firin_sen'],
      ['baba', 'Dedenin önlüğü duvarda. Beline büyük gelir. Bağla, olur.', 'k6_firin_sen'],
      [N, 'Defne faturayı katlayıp cebine koyuyor. “Babam sabah üç buçukta unu kapıya bırakır” diyor. “Kimseye söylemeden. Bilirsin.”', 'k6_firin_arda'],
      [N, 'Arda babasının yatağının ucunda dikiliyor. “Kızma hamura, değil mi?” diyor. Baban gülüyor.', 'k6_firin_arda'],
      [N, 'Annen bir kâğıda büyük harflerle yazıyor: “Bir ay kapalıyız. Ustamız iyileşiyor.” Rıza Usta onu sabaha kepenge asacak.', 'k6_firin_kapat'],
      [N, 'Baban kâğıda bakıyor. Bir şey demiyor. Başını yastığa koyup tavana bakıyor.', 'k6_firin_kapat'],
      [N, 'Herkes çıkınca hastane bahçesine iniyorsun. Bir bank, bir lamba, bir sigara içen hemşire. Telefonunu çıkarıyorsun.']],
      next: 'f6' },

    f6: { set: 'hastane', mood: 'gece', on: [], soru: 'Kime sesli mesaj kaydediyorsun?', lines: [
      [N, 'Bugün bir babanın eli yandı, bir anneannenin gözü görmedi, bir abla kutusunu açamadı. Bir şeyi söylemenin vakti geldi.'],
      [N, 'Mikrofon düğmesine basılı tutuyorsun. Kimin adını açtığını ekranda görüyorsun ama elin titriyor.'],
      [N, 'Ege’nin adı en üstte. Altında Alaz. Onun altında Selin.']],
      ipucu: 'Bu gece söyleyeceğin şey yalnızca bir kişiye gidecek. En azından öyle sanıyorsun.',
      choices: [
        { t: 'Ege’ye: “Yarım kaldım. Yedi yıldır. Korkmak bir şeyi beklemek için iyi bir sebep değil.”', to: 'f6b', set: 'k6_ses_ege', guven: { ege: +2 },
          buyuk: 'Ege’ye yedi yıllık cevabını kaydettin.' },
        { t: 'Alaz’a: “Hep fotoğraf veriyorsun, hiç almıyorsun. Bir kere bir şey al. Benden.”', to: 'f6b', set: 'k6_ses_alaz', guven: { alaz: +2 },
          buyuk: 'Alaz’a “bir kere bir şey al, benden” dedin.' },
        { t: 'Selin’e: “Aç kutuyu abla. Benimle. Ne yazıyorsa yazsın. Ege de bilsin.”', to: 'f6b', set: 'k6_ses_selin', guven: { selin: +2 },
          buyuk: 'Selin’e kutuyu beraber açalım dedin.' }] },

    f6b: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, 'Mesajı gönderiyorsun. Ekrana bakıyorsun. Gönderdiğin yer bir kişi değil: Karacalar Resmi. On dokuz kişi.'],
      [N, 'Grupta iki dakikada on dokuz “dinlendi” işareti beliriyor. Kimse bir şey yazmıyor.'],
      [N, 'Sonra Nurten Teyze mesajı Karaca ve Aydın Düğün grubuna iletiyor. Yirmi iki kişi daha. Alaz da o grupta; Selin eklemişti.'],
      [N, 'Turgut Dayı gruptan çıkıyor. Bir dakika sonra annen onu geri ekliyor ve yazıyor: “Kimse bu gruptan ayrılmaz.”'],
      [N, 'Annen bahçeye iniyor. Yanına oturuyor ve uzun süre hiçbir şey demiyor.'],
      ['anne', 'Hepsi yanlış gruba gitti. Ama hepsi doğru kişiye ulaştı. Bu ailede hep böyle.']],
      next: 'f7' },

    f7: { set: 'hastane', mood: 'gece', on: ['ege?k6_ses_ege', 'alaz?k6_ses_alaz', 'selin?k6_ses_selin'], lines: [
      [N, 'Yarım saat sonra bankın öbür ucuna biri oturuyor. Ege. Kulaklığı elinde; mesajını kulaklıkla dinlemiş, üç kez.', 'k6_ses_ege'],
      ['ege', 'Annem de dinledi. Bana bir şey söyledi: “Bu çocuğu bırakma.”', 'k6_ses_ege'],
      [N, 'Yarım saat sonra bankın öbür ucuna Alaz oturuyor. Cebinden yedi anlık fotoğraf çıkarıyor. Yedisinde de sen varsın.', 'k6_ses_alaz'],
      ['alaz', 'Kendime hiç saklamam dedim ya. Yalan. Bunları sakladım. Almak bu mu?', 'k6_ses_alaz'],
      [N, 'Yarım saat sonra Selin bankın öbür ucuna oturuyor. Kucağında kutu var. Ağlamış; burnu kıpkırmızı.', 'k6_ses_selin'],
      ['selin', 'Ege de duydu. Herkes duydu. Peki. Yarın. Ama Ege de orada olacak.', 'k6_ses_selin']],
      ipucu: 'Söylediğin şey herkesin kulağında. Şimdi yüz yüzesiniz.',
      choices: [
        { t: 'Sözünün arkasında dur: “Ne dediysem doğru.”', to: 'f8', set: 'f8_acik', guven: { ege: +1, alaz: +1, selin: +1 } },
        { t: 'Gül: “On dokuz kişi dinledi. Kırk bir kişi. Artık geri dönüş yok.”', to: 'f8', set: 'f8_saka' },
        { t: '“Bu gece değil. Babam içeride. Yarın konuşalım.”', to: 'f8', set: 'f8_bekle' }] },

    f8: { set: 'hastane', mood: 'safak', on: ['anneanne'], lines: [
      [N, 'Kimse bankı terk etmiyor. Sabaha kadar oturuyorsunuz; konuşarak, susarak. Şafakta ilk vapurun düdüğü uzaktan duyuluyor.', 'f8_acik'],
      [N, 'Gülüyor. Sonra sen de gülüyorsun. Gerginlik dağılıyor ama söylediğin şeyin ağırlığı bankta kalıyor.', 'f8_saka'],
      [N, 'Başını sallıyor. “Yarın” diyor ve kalkıyor. Arkasından bakıyorsun.', 'f8_bekle'],
      [N, 'Hastanenin girişinde anneannen bir sandalyede uyuyakalmış. Elinde mavi bir defter var, kucağına düşmüş.'],
      [N, 'Telefonun titriyor. Karacalar Resmi. Anneannenden bir mesaj. Sesli değil; yazılı.']],
      next: 'g6sohbet' },

    g6sohbet: { set: 'hastane', mood: 'safak', lines: [
      [N, 'Grupta herkes çevrim içi. Anneannen yazıyor; harfler tek tek, uzun aralıklarla geliyor.']],
      ipucu: 'Anneannen hayatında ilk kez bir şey yazdı. İlk cevabı kim verecek?',
      oyun: { tur: 'sohbet', kim: 'anneanne', soru: 'Anneannen gruba ilk kez yazıyor.', akis: [
        ['anneanne', 'İYİ Kİ VARSINIZ'],
        ['anneanne', 'Turgut: Anne sen yazı mı yazdın?'],
        ['anneanne', 'EVET. ÖĞRENDİM. SUS TURGUT'],
        { secenek: [
          { t: 'Anneanne! Biz de iyi ki seni var!', y: 1, cevap: [['anneanne', 'SENİ VAR DEĞİL. SEN VARSIN']] },
          { t: 'Hepimiz biliyorduk anneanne.', y: 0, cevap: [['anneanne', 'BİLMİYORDUNUZ. ŞİMDİ BİLİYORSUNUZ']] },
          { t: 'Kim yazdı bunu?', y: -1, cevap: [['anneanne', 'BEN']] }] },
        { secenek: [
          { t: 'Bir kalp at.', y: 1 },
          { t: 'Hiçbir şey yazma, gülümse.', y: 0 }] },
        ['ben', 'İyi ki varsın anneanne.']] },
      choices: [
        { t: 'Anneannene ilk cevabı sen verdin.', to: 'f9', sonuc: 'iyi', adim: 'a6_acil.sabah', guven: { aile: +1 } },
        { t: 'Anneannene cevap verdin.', to: 'f9', adim: 'a6_acil.sabah', set: 'g6_cevap' }] },

    f9: { set: 'sokak', mood: 'safak', on: [], son: true, lines: [
      [N, 'Sabah dördü on geçe Moda’da fırının kepengini kaldırıyorsun. Dedenin önlüğü beline büyük geliyor; iki kez dolayıp bağlıyorsun.', 'k6_firin_sen'],
      [N, 'Rıza Usta tezgâhın başında seni bekliyor. Önce menteşeyi yağlatıyor, sonra hamuru önüne itiyor. “Kızma” diyor. “Bilirsin.”', 'k6_firin_sen'],
      [N, 'Sabah dörtte fırının önünden geçiyorsun. Işık yanıyor; içeride Arda ile Defne hamurun başında, aynı unla, aynı tezgâhta.', 'k6_firin_arda'],
      [N, 'Kapının önünde bir çuval un duruyor. Üstünde bir not var: “K.” Kemal Bey sabah üç buçukta bırakmış.', 'k6_firin_arda'],
      [N, 'Sabah dörtte fırının önünden geçiyorsun. Kepenk inik; annenin yazısı rüzgârda hafif hafif kalkıyor.', 'k6_firin_kapat'],
      [N, 'Mahallede birileri kepengin önüne bir saksı sardunya bırakmış. Yanında bir not: “Nihat Usta’ya geçmiş olsun.”', 'k6_firin_kapat'],
      [N, 'Mahalle artık babana “Nihat Usta” diyor. Baban bunu duyduğunda bıyığını sıvazlayıp başka tarafa bakacak.']],
      gelecek: 'Kutu nihayet açılacak. İçinde yedi yıllık bir zarf, bir kaset ve Selin’in sesi olacak.' }
  }
};
