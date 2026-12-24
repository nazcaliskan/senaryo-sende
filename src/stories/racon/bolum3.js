import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 3: "Kırk Dakika"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Sezon 10 bölüme uzatıldı: bu bölüm artık `son: true` (c7) ile biter.
// Yapı: iskele, ezana kırk dakika (iki ailenin farları arasında adım) -> Rüstem silah çeker, Kadir Baba alır ->
//   iskeleden gazinoya dönüş (kimin arabası) -> mahzen (Nejat: Tahsin'in notu) -> salon, sahne: Cevdet'in perde karnişindeki
//   yuvası (tespih ve Leyla'nın küpesi) -> üst kat (Tahsin'in teklifi) -> salonun penceresi (Leyla) -> masa, ezan.
// Bölüm sonu (c7, son: true): tespih masada, Şahin "kim aldı?" derken Cevdet "Yangın!" diye bağırır; Eski Ambar yanıyor,
//   Tahsin "ben yakmadım" der, tarifede olmayan beyaz bir vapur iskeleden ayrılır. Hesap ertelenir.
// Eski final kararı (hesap / eksik / blof_yon) ve sonlar (e1-e6) 10. bölüme ("Tespih Masada") taşındı; sonlar artık sonlar.js'te.
//
// Mekânlar: iskele, mahzen, gazino, gazino_ust. YENİ MEKÂN YOK. YENİ KARAKTER YOK (saniye 2. bölümden).
// Önceki bölümlerden okunan bayraklar: blofcu, cevdet_dost, cakmak_leylada, leyla_yakin1, imame_sende, golge_takip,
//   kefil_leyla / rustem_yaninda / yalniz, rustem_teklif / rustem_ret / rustem_oyun, kadire_rustem / yemin / leyla_savundu,
//   sozlesme_sende / sozlesme_leylada / sozlesme_yerinde, leyla_sarki / leyla_biliyor / leyla_geri, makas_acik / makas_leyla,
//   nejat_acti / nejat_blof / nejat_korundu, saniye_para; deliller: vestiyer_defteri, puro_makasi, ambar_sozlesmesi, nejat_borc.
// Ölçerler: kadir, sahin, leyla ('sahin>=3', 'leyla>=4', 'leyla>=3').
// Uzatma (bölüm içi bayraklar, sonraki bölümler kullanmaz): saniye_korudu / saniye_masaya (c3s, vestiyerde Saniye’nin
//   defteri), rustem_kendisi / rustem_sustu (c5m, merdivende Rüstem). Etkileri c4, c6 ve c7’de.

export const cast = {
  saniye: { ad: 'Vestiyerci Saniye', renk: 0x5a2a36, sac: 0xa8a29a, ek: ['topuz'] }
};


export const bolum3 = {
  start: 't3soguk',
  onceki: [
    ['Ezana kadar süre istedin. Şahin Reis yüzüğünü çevirdi: “Ezana kadar.”', 'mehil'],
    ['Saniye Hanım’ın defterinde yazıyordu: sıfır sıfır yirmi, Rüstem ceketini aldı.', 'delil_vestiyer_defteri'],
    ['Rüstem’in elini sıktın: “Ezanda Nejat.”', 'rustem_teklif'],
    ['Ambardaki sahte sözleşme ceketinin iç cebinde. K’nin içinde nokta yok.', 'sozlesme_sende'],
    ['Ambardaki sahte sözleşmeyi Leyla’ya verdin.', 'sozlesme_leylada'],
    ['İskelede iki farın arasında kaldın. Ezana kırk dakika.']],
  gorevler: [
    { id: 't3_kirk', ad: 'Kırk dakika', alt: 'Ezana kırk dakika. İki aile, bir masa, bir tespih. Tespih yoksa masada sen varsın.',
      adimlar: [{ id: 'rustem', ad: 'Rüstem’i durdur' }, { id: 'nejat', ad: 'Nejat’ın kâğıdını kurtar' }, { id: 'mahzen', ad: 'Mahzende son tur' },
        { id: 'tespih', ad: 'Tespihi bul' }, { id: 'zarf', ad: 'Tahsin’in zarfını geri it' }, { id: 'anlat', ad: 'Masaya anlatacağını sırala' }], gerek: 4,
      odul: { guven: { sahin: +1 }, not: 'Şahin Reis sana daha çok güveniyor · ipucu: tespihi bulan, tespihi alan değildir. Kuş da hesap vermez.' } }],
  nodes: {
    t3soguk: { set: 'gazino', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah ezanı okunuyor. Perdelerin arasından ince, gri bir ışık. Masada lacivert bir mendil.'],
      [N, 'Mendilin üstünde bal rengi bir tespih. Yanında bir ceviz, bir puro, bir yüzük.'],
      [N, 'Herkes nefesini tutuyor. Birazdan bir isim söylenecek.'],
      [N, 'Kırk dakika önce iki farın tam ortasındaydın. Ve tespih hâlâ kayıptı.']],
      next: 'c1' },

    // Mini oyun (ara): vestiyere çıkmadan mahzende son tur.
    t3ara: { set: 'mahzen', mood: 'gergin', lines: [
      [N, 'Merdivene çıkmadan fenerini bir kez daha mahzende gezdiriyorsun. Bu gece buraya kimler indi, ne götürdü?']],
      ipucu: 'Mahzen bu gece iki kere ziyaret edildi. Raflara, sandıklara, toza bak.',
      oyun: { tur: 'ara', soru: 'Mahzen bu gece kimleri gördü?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sag_raf', ad: 'Sağ raf', t: 'Rafın tozunda bir daire. Bir yağ şişesi buradan alınmış. Ambarın zincirindeki taze yağ demek buradan gitmiş.' },
          { yer: 'sandik', ad: 'Sandık', t: 'Mavi harflerin altında kurşun kalemle bir not: “Cumartesi alıcı geliyor. Dolu görünsün.” Yazı eğri, aceleci.' },
          { yer: 'zemin', ad: 'Taş zemin', t: 'Tozda iki çift iz: geniş, ökçesi aşınmış ve ince, sivri burunlu. İkisi de kapıdan sandıklara, sandıklardan geri.' },
          { yer: 'mum', ad: 'Mum', bos: true, t: 'Mumun dibinde Nejat’ın izmaritleri. Bu gece kaç tane? Sayma, üzülürsün.' },
          { yer: 'sol_raf', ad: 'Sol raf', bos: true, t: 'Eski plaklar. Mualla Hanım, her cumartesi. Bir tanesi yok: bu gece pikaptaydı.' },
          { yer: 'kemer_yani', ad: 'Kemerin yanı', bos: true, t: 'Kemerin dibinde kırık kontrbas. Teli bu gece kimse için titremedi.' }],
        sonucMetni: { tamam: 'Bir yağ şişesi, bir not, iki çift ayak izi. Ambarı dolu gösteren eller bu mahzenden geçmiş.', eksik: 'Yukarıdan bir ses: “Ezana yirmi beş dakika!” Merdivene koşuyorsun.' } },
      choices: [
        { t: 'Mahzende son turu attın.', to: 't3kadir', sonuc: 'tamam', adim: 't3_kirk.mahzen' },
        { t: 'Mahzenden çıktın.', to: 't3kadir' }] },

    // Uzun, karşılıklı konuşma: mahzen merdiveninde Kadir Baba.
    t3kadir: { set: 'mahzen', mood: 'gergin', on: ['kadir'], tepki: [
      { satir: 3, secenekler: [{ t: 'Haklısın Baba.', y: 1, cevap: 'Haklıyım. Ama haklı olmak bu gece yetmiyor.' }, { t: '(cevizlere bak)', y: 0 }, { t: 'Yaşlandın Baba.', y: -1, ifade: 'kizgin', cevap: 'Yaşlandım. Sağırlaşmadım ama.' }] },
      { satir: 9, secenekler: [{ t: 'Koyarsın Baba.', y: 1, cevap: 'İnşallah. Kalemi de sen tutarsın, elim titrerse.' }, { t: '(sus)', y: 0 }, { t: 'Bir nokta için mi?', y: -1, cevap: 'Bir nokta için. Benim imzam o noktadır.' }] }],
      lines: [
      [N, 'Merdivenin başında Kadir Baba. Mahzene inecek adam değil. Yine de iniyor, basamak basamak, cevizleri avucunda.'],
      ['kadir', 'Merdiven dikmiş. Yirmi yıl önce bu kadar dik değildi. Ya ben yaşlandım ya merdiven.'],
      [N, '“İkisi birden” diyorsun. Kadir Baba gülmüyor ama cevizleri bir an duruyor.'],
      ['kadir', 'Biri bu gece bana yalan söyledi. Kendi kanımdan biri belki. Ben bunu kokusundan bilirim.'],
      [N, 'Fenerin ışığı yüzüne vuruyor. Gözlerinin altı yorgun, bakışı değil.'],
      ['kadir', 'Senedi imzalarken K’nin içine nokta koyacaktım. Her zaman koyarım. Bu gece koyamadım.'],
      [N, '“Işıklar söndü” diyorsun.'],
      ['kadir', 'Işıklar söndü. Yarım kaldı. Yarım K, yarım barış. Ezanda o noktayı koyacağım. Ya da koyamayacağım.'],
      [N, 'Cevizleri avucunda bir tur çeviriyor. Tık tık. Mahzende ses yankılanıyor.'],
      ['kadir', 'Yirmi yıl önce bir masa devrildi. Kimse kimin devirdiğini söylemedi. Bu sefer biri söyleyecek.'],
      [N, 'Yukarıdan sandalye sesleri. Kadir Baba başını kaldırıp tavana bakıyor, sonra sana.'],
      ['kadir', 'Sen benim sağ kolumsun {evlat}. Ezanda masada kimin adını söyleyeceksin?']],
      ipucu: 'Kadir Baba senden bir isim istemiyor, bir tavır istiyor. Cevabın, ezanda yanında kimin duracağını değiştirebilir.',
      choices: [
        { t: '“Doğrunun adını, Baba. Kimin olursa olsun.”', to: 't3kadir2', set: 't3_kadir_dogru', guven: { kadir: +1 } },
        { t: '“Cevizlerinden birini ver. Ezanda geri veririm.”', to: 't3kadir2', set: 't3_kadir_ceviz' },
        { t: 'Bir şey söyleme. Koluna gir, merdiveni birlikte çıkın.', to: 't3kadir2', set: 't3_kadir_sus', guven: { kadir: +1 } }] },

    t3kadir2: { set: 'mahzen', mood: 'gergin', on: ['kadir'], lines: [
      ['kadir', 'Kimin olursa olsun. Peki. Ben de öyle derdim senin yaşında. Sonra kimin olduğunu görürdüm.', 't3_kadir_dogru'],
      [N, 'Kadir Baba bir cevizi avucuna bırakıyor. Sıcak, parmaklarının şeklini almış.', 't3_kadir_ceviz'],
      ['kadir', 'Yirmi yıldır bu ikisini bırakmadım. Biri sende. Ezanda istemezsem bil ki her şey yolunda.', 't3_kadir_ceviz'],
      [N, 'Merdiveni birlikte çıkıyorsunuz. Her basamakta Kadir Baba biraz daha ağır yaslanıyor, sonra biraz daha az.', 't3_kadir_sus'],
      [N, 'Merdivenin başında vestiyerin ışığı. Kadir Baba salona yürüyor, sen bir an duruyorsun.']],
      next: 'c3s' },

    // Mini oyun (sıra): Rüstem’e inmeden masaya anlatacakların.
    t3sira: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Tahsin’in odasından çıkıyorsun. Merdiven aşağı iniyor, ezan yaklaşıyor. Masada anlatacağın hikâyeyi baştan dizmelisin.']],
      ipucu: 'Önce bir satış, sonra bir karanlık, sonra bir kuş, en son bir ceket. Kim neyi ne zaman yaptı?',
      oyun: { tur: 'sira', soru: 'Masada anlatacağın hikâye. Sırayla.', hata: 3, kartlar: [
        'Üç hafta önce ambar sahte imzayla satılıyor',
        'Tahsin iki kere öksürüyor, ışıklar sönüyor',
        'Makas ipi kesiyor, tespih masadan kayıyor',
        'Cevdet tespihi kapıp karnişe taşıyor',
        'Rüstem vestiyerden ceketini alıyor',
        'Şahin Reis’in adamı ceketten taneyi düşürüyor'],
        sonucMetni: { dogru: 'Satış, karanlık, makas, kuş, ceket, tane. Hikâye tamam. Şimdi masada birinin yüzüne söylemek kaldı.', yanlis: 'Hikâye kafanda bir yerinden kopuyor. Ama elinde tespih var. Gerisini masa toplar.' } },
      choices: [
        { t: 'Hikâyeyi sıraladın.', to: 'c5m', sonuc: 'dogru', adim: 't3_kirk.anlat' },
        { t: 'Hikâyeyi kabaca topladın.', to: 'c5m' }] },

    // ---------- İskele, ezana kırk dakika ----------
    c1: { set: 'iskele', bolum: 'Bölüm 3 · Kırk Dakika', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Ezana kırk dakika var. İki farın tam ortasındasın ve iki aile de sana “yanıma gel” diyor.'],
      [N, 'Arkanda Eski Ambar, içinde sahte imzalı bir satış sözleşmesi. Önünde iki reis. Leyla’nın eli hâlâ elinde.'],
      [N, 'Hatırla, racon şu: ezana kadar hırsızı masaya getiremezsen hırsız sen sayılırsın. Kadir Baba da o zamana kadar karşı tarafın rehini.'],
      [N, 'Elinde şimdilik bir kesik ip, bir sahte imza ve bir sürü soru var. Bir de yarım saat.'],
      [N, 'Işık gözünü yakıyor. İskelenin tahtaları ayağının altında inliyor, havada tuzlu, soğuk bir serpinti.'],
      [N, 'Solda Kadir Baba, paltosunun yakası kalkık. Rüstem bir adım önünde, kolunu dayısının önüne kalkan gibi uzatmış.'],
      [N, 'Sağda Şahin Reis. Tahsin arkasında, gözlüğünün camları farlarda iki beyaz daire.'],
      [N, 'Sözleşmenin köşesi her nefeste göğsüne batıyor.', 'sozlesme_sende'],
      [N, 'Sözleşme Leyla’nın paltosunun içinde. Eli göğsünde; kalbini değil, kâğıdı tutuyor.', 'sozlesme_leylada'],
      [N, 'Sözleşme arkandaki ambarda, gaz lambasının yanında. Tuzak yerinde. Her satırı aklında, bir de o eksik nokta.', 'sozlesme_yerinde'],
      [N, 'Rüstem’le sokakta el sıkışmıştın. Şimdi sana bakıp hafifçe başını sallıyor. Anlaşma onun için yerinde. Senin için?', 'rustem_teklif'],
      [N, 'Rüstem’in elini havada bırakmıştın. Şimdi eli ceketinin içinde bir şey tutuyor. Çıkarmıyor. Henüz.', 'rustem_ret'],
      [N, 'Rüstem’e “düşüneyim” demiştin. Şimdi bekliyor, cevabı yüzünde arıyor.', 'rustem_oyun'],
      [N, 'Kadir Baba’ya Rüstem’in adını vermiştin. Şimdi yeğeninin sırtına terzi gibi, ölçü alır gibi bakıyor.', 'kadire_rustem'],
      [N, 'Kadir Baba’ya yemin etmiştin. Ezan yaklaşıyor, Kadir Baba bekliyor.', 'yemin'],
      [N, 'Kadir Baba’nın önünde Leyla’yı savunmuştun. Şimdi ikinize birden bakıyor.', 'leyla_savundu'],
      [N, 'Kefilin Leyla’ydı. Seni teslim etmedi. Edecek gibi de durmuyor.', 'kefil_leyla'],
      [N, 'Bir saat önce kefilin Rüstem’di. Şimdi seni gösteren parmak onun parmağı.', 'rustem_yaninda'],
      [N, 'Şahin Reis’in seni takip eden adamı arabanın yanında. Gördüğünü reisine anlattı. Peki ne kadarını doğru gördü?', 'yalniz'],
      [N, 'Cebindeki iki ceviz birbirine değiyor, tık. Kadir Baba duyamayacak kadar uzakta ama sanki duymuş gibi elini cebinden çıkarıyor.', 'yemin'],
      ['kadir', '{evlat}. Yanıma gel. Bir kere söyledim. İkinci kere söyletme.'],
      ['sahin', 'Leyla. Yanıma.'],
      ['leyla', 'Hayır baba.'],
      [N, 'İki kelime. Şahin Reis’in yüzünde bir şey kırılıyor, sonra yüz yine taş kesiyor. Leyla’nın eli titriyor ama çekilmiyor.'],
      [N, 'Rüstem dayısının kulağına bir şey fısıldıyor. Kadir Baba başını bile çevirmiyor.'],
      [N, 'Yokuşun başındaki minarede ışık yanıyor. Bir adım atman lazım. Hangi yöne?']],
      sure: 8,
      ipucu: 'Bu adım bir ailenin sana güvenini, öbür ailenin şüphesini artırır. Yerinde kalmak ise ikisini birden beklemeye alır; yanındaki kişi hariç.',
      choices: [
        { t: 'Leyla’nın elini bırak, Kadir Baba’ya yürü', to: 'c2', set: 'kadire_yurudu', guven: { kadir: +1, leyla: -1 } },
        { t: 'Leyla’yı babasına götür: “Kefilim kefaletini tamamladı.”', to: 'c2', set: 'sahine_yurudu', guven: { sahin: +1, kadir: -1 } },
        { t: 'Yerinde kal, Leyla’nın elini sık: “Kimse bir yere yürümüyor. Herkes masaya.”', to: 'c2', set: 'ortada_kaldi', varsayilan: true, guven: { leyla: +1 } }] },

    // ---------- İskele: silah ----------
    c2: { set: 'iskele', mood: 'gergin', on: ['kadir', 'rustem', 'sahin', 'leyla'], lines: [
      [N, 'Leyla’nın parmakları kayıyor, Kadir Baba’nın yanına yürüyorsun. Ağır, sıcak eli omzunda. Arkanda Leyla’nın nefesini artık duymuyorsun.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasına götürüyorsun, Şahin Reis kızının koluna giriyor. Leyla sana dönmüyor. Kadir Baba’nın cevizi bir kere, sert dönüyor.', 'sahine_yurudu'],
      [N, 'Yerinde kalıyorsun, sesin iki farın arasında yankılanıyor. İki reis de kıpırdamıyor. Leyla’nın eli elinde yavaş yavaş ısınıyor.', 'ortada_kaldi'],
      [N, 'Ve Rüstem kıpırdıyor.'],
      [N, 'Ceketinden siyah, küçük bir tabanca çıkıyor. Namlu önce yere bakıyor, sonra yavaşça sana kalkıyor.'],
      ['rustem', 'Kuzum. O kâğıdı ver. Sende olduğunu biliyorum. Ver, herkes evine gitsin.', 'sozlesme_sende'],
      ['rustem', 'Leyla Hanım. Paltonuzun içindekini verin. Kimse incinmesin. Ben kimseyi incitmek istemiyorum.', 'sozlesme_leylada'],
      ['rustem', 'Ambarda ne gördün kuzum? Ne aldın? Kimse kıpırdamasın; önce ben bakacağım.', 'sozlesme_yerinde'],
      [N, 'İki tarafın adamları da ellerini ceketlerine götürüyor. İskelede on iki el, on iki ceket ve tek tabanca. Matematik bu gece hiç iç açıcı değil.'],
      [N, 'Leyla’nın nefesi kesiliyor. Elin ona gidiyor; tutmuyorsun, orada olduğunu bilmek istiyorsun.'],
      [N, 'Tahsin bir adım geri çekilip ağabeyinin arkasına geçiyor, gözlüğünü itiyor.'],
      [N, 'Kadir Baba yürüyor. Yavaş, çarşıda geziniyor gibi. Namluyla senin arana giriyor, göğsünü namlunun ucuna dayıyor.'],
      ['kadir', 'Bana mı doğrultuyorsun Rüstem? Yedi yaşındaydın, annen seni eşiğime bıraktı. Bu eli ben büyüttüm. Bu el bana kalkar mı?'],
      [N, 'Rüstem’in eli titriyor, namlu oynuyor. Gözü dayısında, sende, yine dayısında.'],
      ['rustem', 'Çekil dayı. Çekil. Sen bitmişsin. Herkes biliyor. Bir sen bilmiyorsun.'],
      [N, 'Bir el ateş. Ses suyun üstünde patlıyor, ambarın duvarına çarpıp dönüyor.'],
      [N, 'Kimse düşmüyor. Namlu son anda kaymış, kurşun denize gitmiş. Küçük bir sıçrama, martılar havalanıyor.'],
      [N, 'Leyla’nın tırnakları koluna batıyor. Fark etmiyorsun bile.'],
      [N, 'Kadir Baba tabancayı yeğeninin elinden alıyor, çocuğun elinden oyuncak alır gibi. Rüstem’in parmakları kendiliğinden açılıyor.'],
      ['kadir', 'Bu el benim elim. Benim elim bana kalkmaz. Kalkarsa ben keserim.'],
      [N, 'Kadir Baba tabancayı paltosuna koyuyor. Rüstem geri çekiliyor, gözü kaçacak yer arıyor. Her yer ışık.'],
      [N, 'Şahin Reis boş avucunu adamlarına kaldırıyor: kıpırdamayın. Karşı tarafın önce kendi evini temizlemesini bekliyor.'],
      [N, 'Barut kokusu bir an burnunu dolduruyor, sonra yosun kokusu yutuyor onu. Martılar direklere geri konuyor.'],
      [N, 'Rüstem’in dizlerinin bağı çözülmüş ama hâlâ ayakta. Hâlâ kaçabilir, hâlâ konuşabilir. Ne yapıyorsun?'],
      [N, 'Bi dakka. Rüstem neden şimdi, neden burada? Ambarda bulduğun kâğıtta şahit olarak onun adı var. Sözleşme ortaya çıkarsa ilk yanan o.']],
      ipucu: 'Elinden silahı alınan bir adam ya susar ya her şeyi anlatır ya da bir daha deneyecek bir an bekler. Hangisini yapacağını, ona en yakın duranın sesi belirler.',
      choices: [
        { t: 'Rüstem’in üstüne yürü, bileğini kavra: “Saatin sende kalsın. Gerisini ver.”', to: 'c2b', set: 'rustemi_tuttu', adim: 't3_kirk.rustem', guven: { kadir: +1 } },
        { t: 'Leyla’nın önüne geç, onu arkana al', to: 'c2b', set: 'leylayi_korudu', guven: { leyla: +1 } },
        { t: '“Rüstem. Ezandan önce masaya dönersen hâlâ dayının yeğenisin.”', to: 'c2b', set: 'rustemi_konustu', adim: 't3_kirk.rustem', guven: { sahin: +1 } }] },

    // ---------- İskele: dönüş ----------
    c2b: { set: 'iskele', mood: 'gece', on: ['sahin', 'tahsin', 'kadir'], lines: [
      [N, 'Rüstem’e “düşüneyim” demiştin. Bileğini tuttuğun an ne düşündüğünü anlıyor.', 'rustem_oyun'],
      [N, 'Bileğini kavrıyorsun. Rüstem silkinmiyor, gözünü kaçırıyor. Cebinden paslı, büyük bir anahtar kayıp tahtaya düşüyor: ambarın anahtarı.', 'rustemi_tuttu'],
      [N, 'Kadir Baba anahtarı alıp halkasındaki boşluğa takıyor. Bir şey demiyor. Anahtar yeterince konuştu.', 'rustemi_tuttu'],
      [N, 'Leyla’yı arkana alıyorsun, eli sırtında. Bir dakika önce namlu sana bakıyordu, şimdi sırtında bir el. Hangisi daha çok titretiyor?', 'leylayi_korudu'],
      ['leyla', 'Beni korumana gerek yok. Ama korudun. Bunu unutmayacağım.', 'leylayi_korudu'],
      [N, 'Rüstem sana bakıyor; gözünden çocukluğunuz geçiyor. Sonra başını eğiyor: “Masaya. Masaya döneriz.”', 'rustemi_konustu'],
      [N, 'Şahin Reis kardeşine dönüyor, Tahsin yine gözlüğünü siliyor. Camlar pırıl pırıl zaten. Kirli olan başka bir şey.'],
      ['sahin', 'Burada konuşulmaz. Silah çekilen yerde barış konuşulmaz. Herkes masaya. Ezan masada okunacak. Hesap masada görülecek.'],
      [N, 'Kadir Baba başını sallıyor. Cebindeki tabanca bir yanını aşağı çekiyor. Bu gece ilk kez yaşlı görünüyor.'],
      ['kadir', 'Masaya. Herkes kendi arabasıyla.'],
      ['tahsin', 'Ağabey, Leyla bizim arabayla gelsin. Kadir’in sağ kolu da kendi tarafına binsin. Herkes kendi yerine.'],
      [N, 'Tahsin bunu söylerken gözü bir an ambarın aralık kapısına kayıyor, sonra Leyla’ya.'],
      [N, 'Kadir Baba yeğenine bakmadan: “Sen benim arabama bin. Önüme, göreceğim yere.” Rüstem arabaya yürürken saatini çıkarıp cebine koyuyor.'],
      [N, 'İki arabanın kapısı açık. Bir de yokuş var: yürüyerek on dakika. Ezana otuz beş dakika.'],
      [N, 'Leyla sana bakıyor, Kadir Baba sana bakıyor. Bu semtte hangi arabaya bindiğin kimin olduğunu söyler. Hangisine biniyorsun?'],
      [N, 'Yanlış anlama: araba seçmek burada laf değil. Kadir Baba’nın arabasına binersen ezana kadar onun adamısın. Şahin Reis’inkine binersen kefilin yanındasın. Yürürsen kimsenin değilsin; o da bir cevap.']],
      ipucu: 'Yol kısa ama bir arabanın içi, bir masadan daha çok şey duyar. Kiminle yol aldığın, masada kimin yanına oturacağını belirler.',
      choices: [
        { t: 'Kadir Baba’nın arabasına bin; Rüstem’in yanına otur', to: 'c3', set: 'kadirle_dondu', guven: { kadir: +1 } },
        { t: 'Şahin Reis’in arabasına bin; Tahsin’in tam karşısına', to: 'c3', set: 'sahinle_dondu', guven: { sahin: +1 } },
        { t: 'İkisine de binme; Leyla’yla yokuşu yürüyerek çık', to: 'c3', set: 'yurudu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Mahzen: Nejat ----------
    c3: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Arabada kimse konuşmuyor. Rüstem camdan bakıyor. Kadir Baba bir kere dikiz aynasından sana bakıyor.', 'kadirle_dondu'],
      [N, 'Tahsin karşında puroyu ısırıyor, makas her sarsıntıda tınlıyor. Şahin Reis yola bakarak “Kardeşim, sabah konuşacağız” diyor. Tahsin cevap vermiyor.', 'sahinle_dondu'],
      [N, 'İki araba yanınızdan geçip yokuşta kayboluyor. Geriye iki kişinin ayak sesi kalıyor.', 'yurudu'],
      [N, 'Yokuşun ortasında Leyla ayakkabılarını çıkarıp eline alıyor, çorapla yürüyor. “Hiç böyle yürümemiştim. Gece yarısı, karşı tarafın sağ koluyla.” Gülüyor, sen de gülüyorsun.', 'yurudu'],
      [N, 'Gazinonun kapısında Nejat yok. Arka kapı aralık, mahzenin merdiveninden fener ışığı titriyor.'],
      [N, 'Merdiveni bu gece ikinci kez iniyorsun. Ayakların kaygan basamağı ezberlemiş.'],
      [N, 'Aşağıda Mavi Körfez sandıkları hâlâ köşede. Nejat birinin kapağını levyeyle kaldırmış.'],
      ['nejat', 'Bak. Bak şunlara. Bir gece boyu bunlar için korktum.'],
      [N, 'Sandığın içi boş: talaş, saman ve taş. Denizden toplanmış yuvarlak taşlar. Ağır görünsün diye.'],
      ['nejat', 'Hepsi böyle. Ambara bir şey taşınmıyormuş. Ambar dolu görünsün diye taşınıyormuş. Alıcı gelip baksın, dolu sansın, işlek sansın, parayı bassın.'],
      [N, 'Bir taşı alıyorsun. Pürüzsüz, hâlâ nemli. Bu sabah iskelenin dibinden toplanmış. Bir ambar dolusu taş, valla.'],
      [N, 'Nejat levyeyi bırakıp yeleğinden katlı küçük bir kâğıt çıkarıyor. Versin mi vermesin mi, karar veremiyor.'],
      [N, 'Şalterin üstündeki tozu biri silmiş. El izi gitti. İz silinir, kâğıt kalır.'],
      [N, 'Kafanda toplamaya çalışıyorsun. Işıkları Nejat indirdi ama birinin isteğiyle. İp makasla kesildi. Tane senin ceketinden çıktı, ceketini de biri vestiyerden almış. Sandıklar taş dolu, ambar sahte imzayla satılmış. Parçalar var ama daha bir ad yok.'],
      ['nejat', 'Tahsin Bey bunu bana akşamüstü yolladı. Kendi eliyle yazmış. “İki öksürük. On bir saniye. Plak hazır olsun. Borcundan düşerim.” Ben bunu saklamıştım. Ne olur ne olmaz diye.'],
      ['nejat', 'Senetleri gördün zaten. Bu da onların kardeşi. Al istersen.', 'delil_nejat_borc'],
      ['nejat', 'Sana söylemem gerekirdi. Söylemedim. Korktum. Hâlâ korkuyorum ama artık korkudan yoruldum.', 'nejat_korundu'],
      ['nejat', 'Halam derdi ki: Nejat, sahne ışığı söndüğünde seyirciye bakma, sahneye bak. Asıl oyun karanlıkta oynanır. Ben bu gece seyirciye baktım. Hep seyirciye baktım.'],
      [N, 'Yukarıdan sandalye sesleri: masa yeniden kuruluyor. Ezana yarım saat.'],
      [N, 'Nejat kâğıda, arka kapıya, sana bakıyor. Kâğıdı mı alıyorsun, adamı mı?']],
      ipucu: 'Korkudan yorulmuş bir adam üç şey isteyebilir: affedilmek, dinlenmek ya da kaçmak. Ona hangisini verdiğin, masada kimin konuşacağını değiştirir.',
      choices: [
        { t: 'Kâğıdı al, katlayıp cebine koy', to: 'c3r', set: 'not_alindi', adim: 't3_kirk.nejat', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: '“Kâğıdı sen tut Nejat. Masaya sen getireceksin. Tanık olarak.”', to: 'c3r', set: 'nejat_tanik', adim: 't3_kirk.nejat', guven: { kadir: +1 } },
        { t: 'Arka kapıyı göster: “Git Nejat. Ezandan önce bu semtten çık.”', to: 'c3r', set: 'nejat_kacti', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Salon, sahne: Cevdet'in yuvası ----------
    c3r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt artık cebinde. Nejat ellerini pantolonuna siliyor. Bu gece ilk kez elleri boş.', 'not_alindi'],
      [N, 'Nejat kâğıdı göğsüne bastırıyor. “Tanık. Kırk yıldır bu salonda tanık olmayan kalmadı. Bir ben kalmıştım.”', 'nejat_tanik'],
      [N, 'Nejat bir an bakıyor, sonra levyeyi bırakıp arka kapıdan kaçıyor. Kâğıt da onunla gidiyor.', 'nejat_kacti'],
      [N, 'Nejat gitti, kâğıt da onunla gitti. Ama Nejat’ın yüzünü gördün: şalteri indiren eli, ona emreden başka bir el var.']],
      next: 't3ara' },

    // ---------- Vestiyer: Saniye ----------
    c3s: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, 'Merdivenin başı vestiyere çıkıyor. Saniye Hanım tezgâhın arkasında, kimin çıkacağını biliyormuş gibi bekliyor.'],
      [N, 'Topuzundan tek tel kaçmamış, hırkası boğazına kadar ilikli. Bu gece salonda dağılmayan tek şey o.'],
      [N, 'On bir numarada naftalin kokan bembeyaz bir kürkün yakası karanlıkta parlıyor.'],
      [N, 'Saniye Hanım bir bardak su çıkarıp önüne koyuyor, altına peçete sıkıştırıyor. Bu salonda bardak iz bırakmaz.'],
      ['saniye', 'İç evladım. Mahzenin tozu boğazda kalır. Yarım saattir aşağıdasın, Nejat’ın korkusu da toz gibidir, yapışır.'],
      [N, 'Saniye Hanım’ın saati askılarla işler: kim ne zaman girdi, kim neyi bıraktı.'],
      [N, 'Suyu içiyorsun, boğazındaki düğüm iniyor. Saniye Hanım defterini tezgâha koyup iki eliyle kapağına bastırıyor; kapı tutar gibi.'],
      ['saniye', 'Bu defter bu gece bir kere açıldı. Kırk bir yılda bir kere. Senin için açıldı, çünkü seni hırsız diye çıkarmak istediler ve ben askılarımın karışmasına dayanamam.'],
      ['saniye', 'Bu tezgâhın arkasından her şey görünür evladım. Kim kimin paltosuna bakıp iç çekti, kim kimin şapkasını yanlışlıkla aldı da yanlışlıkla geri getirmedi. Ben hepsini yazdım. Hiçbirini söylemedim.'],
      [N, 'Kırk bir yıllık arşiv, bir defterde ve bir kadının sessizliğinde. Herkesin sırrını bilip kimseye borçlu olmamayı becermiş.'],
      ['saniye', 'Şimdi sorayım: ezanda bu defteri masada isteyecek misin? Herkesin önünde, iki reisin önünde?'],
      [N, 'Sesi titremiyor ama parmağı defterin köşesini durmadan düzeltiyor. Kırk bir yıl görünmez durmuş bir kadın için masanın ortası sahne kadar parlak.'],
      [N, 'Cevdet Saniye Hanım’ın sesini duyunca başını yana yatırıyor, “Hoş geldin” demiyor. Bu sesi kırk yıldır tanıyor.'],
      [N, 'Salondan sandalye, bardak sesleri. Masa kuruluyor.'],
      [N, 'Ezana yarım saat. Saniye Hanım cevabını bekliyor.'],
      [N, 'Defter onun namusu, demişti. Masaya mı koyacaksın, tezgâhın arkasında mı bırakacaksın?'],
      [N, 'Saniye Hanım bekliyor. Defteri bu gecenin en sağlam şahidi: kim, ne zaman, hangi ceketi aldı. Ama defter ortaya çıkarsa Saniye Hanım da ortaya çıkar. Kırk bir yıl görünmez kalmış bir kadın için bu az şey değil.']],
      ipucu: 'Bir tanığı korumak da onu kullanmak da bir bedel ister. Ona verdiğin söz, ezanda bakışlarının sana nasıl döneceğini belirler.',
      choices: [
        { t: '“Defteriniz sizde kalsın. Adınızı masada ben söylemem.”', to: 'c4', set: 'saniye_korudu', guven: { kadir: +1 } },
        { t: '“Masada defter lazım. Siz de yanında olun.”', to: 'c4', set: 'saniye_masaya', guven: { sahin: +1 } }] },

    c4: { set: 'gazino', on: ['leyla'], lines: [
      [N, 'Saniye Hanım defteri çekmeceye koyup kilitliyor, anahtarı göğsündeki zincire takıyor. Kırk bir yıllık sır ilk kez birinin sözüne emanet.', 'saniye_korudu'],
      [N, 'Bardağı alıyor, peçeteyi katlıyor, tezgâhı siliyor. Vestiyerciler iz bırakmaz, yalnızca hatırlar.', 'saniye_korudu'],
      [N, 'Saniye Hanım defteri göğsüne bastırıyor: “Peki evladım. Ama defter konuşursa ben susarım. İkimiz birden konuşmayız.”', 'saniye_masaya'],
      [N, 'Sonra on bir numaradaki kürkün yakasını düzeltiyor. Kimse sormadan.', 'saniye_masaya'],
      [N, 'Merdivenin başında bir an duruyorsun. Bu gece iki kat arasında kaç kere gidip geldin, bilmiyorsun.'],
      [N, 'Salonun kapısında iki tarafın birer adamı. Seni görünce aynı anda başlarıyla selam veriyorlar.'],
      [N, 'Masa yeniden kurulmuş: beyaz örtü, sürahiler, yarım K’li senet. Mendil Şahin Reis’in önünde, içinde imame ve bir tane.'],
      [N, 'Saniye Hanım vestiyerin önünde ayakta, defter göğsünde. Gözü sende, kafeste, yine sende.'],
      [N, 'Herkes oturuyor. Tespih hâlâ yok. Ezanda masada ya tespih olacak ya sen.'],
      [N, 'Bir dakika düşün: tespih makasla kesildi, karanlıkta birinin eline geçti. Salondan kimse çıkmadı, kapılar kilitliydi, herkesin cebi arandı. Demek ki tespih bu salondan hiç çıkmadı. Peki o zaman nerede?'],
      [N, 'Cevdet’in kafesinin örtüsü kaymış. Cevdet kafesin tavanında, eğri telin arasından başını çıkarmaya çalışıyor. Gözü yukarıda.'],
      [N, 'Onun baktığı yere bakıyorsun: sahnenin bordo perdesi, perdenin karnişi. Avizenin ışığının yetişmediği yer.'],
      [N, 'Nejat ilk gece söylemişti: kaybolan nişan yüzüğü perdenin karnişinde, Cevdet’in yuvasında çıkmıştı.', 'cevdet_dost'],
      [N, 'Kafesin mandalı açık, tel eğik. Bir kuş, gagasında ağır, parlak bir şeyle bu telden kaç kere geçer?'],
      [N, 'Rüstem de yukarı bakıyor ve anlıyor. Bir saattir yem kabını kolluyordu. Hesabın nerede şaştığını şimdi görüyor.'],
      [N, 'Leyla yanına gelip yukarı bakıyor, gözleri büyüyor.'],
      ['leyla', 'Geçen hafta ben bu salondaydım. Tespihin ipini sahnenin önündeki masada dizdim. Küpemi o gün kaybettim. Burada. Bu perdenin dibinde.'],
      [N, 'Karniş üç insan boyu yukarıda. Kenarda basamakları yarı çürük eski bir dekor merdiveni. Cevdet destek verir gibi bağırıyor: “Hoş geldin!”'],
      [N, 'Herkes sizi izliyor. Tahsin ayağa kalkıyor, Rüstem bembeyaz. Ezana yirmi beş dakika. Oraya nasıl çıkacaksın?']],
      ipucu: 'Yuvaya giden üç yol var: kuşun yolu, merdivenin yolu, bir başkasının omzunun yolu. Hangisini seçtiğin, yukarıda ne bulursan bul, onu kimin elinin indireceğini belirler.',
      choices: [
        { t: 'Cebinden leblebi çıkar, kafesi aç: “Hadi Cevdet. Göster.”', to: 'c4b', set: 'cevdet_rehber', adim: 't3_kirk.tespih', delil: 'leyla_kupe', guven: { leyla: +1 }, if: 'cevdet_dost' },
        { t: 'Çürük dekor merdivenine kendin tırman', to: 'c4b', set: 'karnise_cikti', adim: 't3_kirk.tespih', delil: 'leyla_kupe', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön, eğil: “Omzuma çık. Senden hafif kimse yok bu salonda.”', to: 'c4b', set: 'leyla_cikti', adim: 't3_kirk.tespih', delil: 'leyla_kupe', guven: { leyla: +2, sahin: -1 }, if: 'leyla>=3' }] },

    // ---------- Üst kat: Tahsin ----------
    // ---------- Salon: tespih bulundu ----------
    c4b: { set: 'gazino', on: ['leyla', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'Kafesin kapısını açıyorsun. Cevdet salonun üstünde bir tur atıp karnişe konuyor, gagasıyla bir şeyi çekiştiriyor.', 'cevdet_rehber'],
      [N, 'Yukarıda bir parıltı. Cevdet bir şeyi aşağı bırakıyor; bal rengi bir dizi havada kıvrılıp avuçlarına düşüyor.', 'cevdet_rehber'],
      [N, 'Üçüncü basamak çatırdıyor, dördüncüsü kırılıyor. Perdeye tutunuyorsun, yüzüne toz yağıyor. Salon nefesini tutuyor.', 'karnise_cikti'],
      [N, 'Karnişin ucunda bir yuva: kibrit çöpleri, sim parçası, şişe kapağı. Ortasında kıvrılmış bal rengi bir dizi kehribar.', 'karnise_cikti'],
      [N, 'Leyla omzuna çıkıyor, çoraplı ayakları omuzlarında. Salonda kimse konuşmuyor, Şahin Reis bile.', 'leyla_cikti'],
      [N, 'Şahin Reis yerinden kalkıp kızına, senin omuzlarına bakıyor. Bir şey diyecek oluyor, vazgeçip seyrediyor.', 'leyla_cikti'],
      [N, 'Leyla karnişten bir şey çıkarıyor, sonra bir şey daha. İnerken gülüyor; korkudan mı sevinçten mi, o da bilmiyor.', 'leyla_cikti'],
      [N, 'Tespih bu: yirmi dokuz tane, bal rengi ipekte. Ucu kesik, Leyla’nın düğümleri yerinde.'],
      [N, 'İlmeğe küçük, gümüş bir küpe takılmış. Leyla’nın kulağındakinin eşi. Bir hafta önce bu salonda kaybolan.'],
      [N, 'Leyla küpeyi avucuna alıyor. Gözleri doluyor, avucunu kapatıyor.'],
      [N, 'Salonda uğultu. Şahin Reis kalkmıyor ama gözü tespihte. Babasının tespihi, bir yabancının avucunda.'],
      [N, 'Rüstem bembeyaz. Yem kabını o boşaltmıştı ve içi boştu. Kuşun yuvası aklına hiç gelmemişti.'],
      [N, 'Kadir Baba cevizini bir kere döndürüp sana bakıyor: şimdi ne yapacaksın?'],
      ['sahin', 'Tespihi bulan, tespihi alan olabilir. Bunu biliyorsun, değil mi? Kuşun yuvasına kim koydu, sen mi, kuş mu?'],
      [N, 'Cevdet karnişten bağırıyor: “Hoş geldin!” Sonra kimse beklemezken “Sus kuzum!” Rüstem’in omuzları bir karış iniyor.'],
      [N, 'Leyla annesinin küpesini parmaklarında çeviriyor. Kırık değil, eğri değil. Bir şeyin kaybolması bozulması demek değilmiş.'],
      [N, 'Tahsin purosunu ağzından alıp makasın yanına koyuyor. Elleri boş kalınca ne yapacağını bilemiyor, dizlerinde birleştiriyor.'],
      [N, 'Tespihi avucunda kapatıyorsun. Ezana kadar masaya koymayacaksın. Şahin Reis anlıyor, başını sallıyor: ezanda.'],
      [N, 'Merdivenin başında Tahsin: “Bir dakika. Yalnızca bir dakika, yukarıda. Şahin ağabey izin verdi.” Şahin Reis başını sallıyor. Bir şey bilmiyor gibi. Ya da bilmek istemiyor.']],
      next: 'c5' },

    c5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst katta lamba sallanıyor. Tahsin kapıyı kapatıp purosunu masaya koyuyor. Bu gece ilk kez ağzı boş.'],
      [N, 'Duvardaki fotoğrafa bir an bakıp sırtını dönüyor.'],
      ['tahsin', 'Babam o gece beni de götürmüştü. On yaşındaydım. Ağabeyim ön masada babamın yanındaydı, ben arkada, garsonların yanında. Hep arkadaydım. Hesap tutan arkada durur.'],
      ['tahsin', 'Evladım. Kısa konuşacağım. Ben kâtibim. Kâtipler uzun konuşmaz, uzun yazar.'],
      [N, 'Destenin en üstteki kâğıdını parmağıyla çeviriyor: maça kızı. Eski bir tanıdığı görmüş gibi gülümsüyor.'],
      ['tahsin', 'Elinde ne olduğunu biliyorum. Tespih elinde. Kâğıt elinde ya da aklında. Benim makasımı gördün. Saniye’nin defterini gördün ya da görmedin, fark etmez; Rüstem gördüğünü sanıyor, o da yeter.'],
      ['tahsin', 'Makasımı herkesin önünde istedin. Ağabeyim bunu sana affetmeyecek. Ben ettim bile. Kâtipler kin tutmaz, kayıt tutar.', 'makas_acik'],
      ['tahsin', 'Yeğenimi kullandın. Tırnağı kırılmış. Leyla’nın tırnağı hiç kırılmaz; onarım yapan eller kırılmaz. Akıllıca. Ağabeyim fark etmedi. Ben ettim.', 'makas_leyla'],
      ['tahsin', 'Makasımı istemedin. Nejat’ı gösterdin. Belki hâlâ öyle düşünüyorsundur. Belki bu odaya bunun için çağırdım seni; düşünmeye devam et diye.', 'nejat_suclandi'],
      ['tahsin', 'Şimdi bana bir şey söyle. Sen bu gece kimi kurtarmak istiyorsun? Kadir’i mi? Şahin’i mi? Yoksa kendini mi?'],
      [N, 'Yeleğinden kalın, ağzı kapalı bir zarf çıkarıp destenin yanına koyuyor. Zarf çuhaya gömülüyor.'],
      ['tahsin', 'Ambarın parası çok. İki aileye kalsa yirmi yıl daha kavga ederlerdi, ambar çürürdü. Biz onu kurtardık. Mavi Körfez ödedi. Bu zarf senin payın. Tespihi bana ver. Ezanda masaya ben koyarım; derim ki karnişte buldum. Herkes barışır. Kimse hırsız olmaz. Sen de, ben de.'],
      [N, 'Sesi hiç yükselmiyor. Kıpırdayan tek şey parmağı, makasın zincirini çeviriyor.'],
      ['tahsin', 'Sözleşme mi? Sözleşme kimsenin görmediği bir kâğıt olarak kalır. Ambar Mavi Körfez’in olur. Barış imzalanır. Kimse ölmez. Rüstem gider, ben kalırım. Hesap ortada.'],
      [N, 'Arkasındaki pencerede Eski Ambar, üstünde gökyüzü ağarıyor. Yirmi yıl çürüyen bina bir gecede herkesin peşine düştüğü hazine olmuş.'],
      [N, 'Zarf masada, tespih avucunda. Aşağıda müezzin mikrofonu deniyor. Ne yapıyorsun?'],
      [N, 'Zarfın içinde ne var, açmadan bile biliyorsun: para. Ezanda ağzını kapalı tutman için para. Tahsin seni hırsız yerine koyan geceyi şimdi parayla kapatmak istiyor.']],
      ipucu: 'Bu adam sana iki şey satıyor: bir zarf ve bir sessizlik. Hangisini aldığın, masada kimin konuşacağını; hangisini reddettiğin, kimin susacağını belirler.',
      choices: [
        { t: 'Zarfı masadan Tahsin’in önüne it: “Hesap ezanda ortada olacak.”', to: 'c5r', set: 'tahsin_ret', adim: 't3_kirk.zarf', guven: { sahin: +1 } },
        { t: 'Zarfı al, cebine koy; tespihi vermeden kapıya yürü', to: 'c5r', set: 'tahsin_oyun', guven: { kadir: +1, sahin: -1 } },
        { t: 'Tespihi havaya kaldır: “Bu benim elimde. Ezanda kimin elinde olacağına ben karar veririm.”', to: 'c5r', set: 'tespih_gosterdi', guven: { kadir: -1 } }] },

    // ---------- Salonun penceresi: Leyla ----------
    c5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin zarfı geri alıyor ama cebine koymuyor. “Yazık” diyor. Rüstem de aynen böyle demişti.', 'tahsin_ret'],
      [N, 'Zarfı cebine koyuyorsun. Tahsin rahatlıyor. Sonra tespihi vermeden kapıya yürüdüğünü görünce rahatlaması donuyor. “Evladım...” Kapıyı arkandan kapatıyorsun.', 'tahsin_oyun'],
      [N, 'Tespih avucunda, lambanın altında sallanıyor. Tahsin uzanmıyor; elini kirletmeyi sevmez. “Peki. Ezanda.”', 'tespih_gosterdi'],
      [N, 'Çıkarken bakıyorsun: Tahsin desteyi topluyor, köşeleri hizalıyor. Son kâğıtta eli bir an duruyor.']],
      next: 't3sira' },

    // ---------- Merdiven: Rüstem ----------
    c5m: { set: 'gazino_ust', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Merdivenin dönemecinde Rüstem bekliyor. Dayısının adamlarından sıyrılmış. Çocukken saklambaçta da en son o bulunurdu.'],
      [N, 'Saati bileğinde değil, cebinde. Gözlerinin altı çökmüş. Bir gecede on yaş yaşlanmış.'],
      [N, 'Ceketinin omzunda tuz lekesi, kravatı kaymış. Dayısının hep iki adım önünde yürüyen adam, şimdi kimsenin görmediği bir köşede.'],
      ['rustem', 'Kuzum. Bir dakika. Tahsin ne dedi, ne verdi, sormuyorum. Bir şey soracağım.'],
      [N, 'Cebinden bir nane şekeri çıkarıp kâğıdını açmadan avucunda çeviriyor. Elleri meşgul olmazsa titreyecek.'],
      ['rustem', 'Masada adımı söyleyecek misin? Dayımın önünde? Kırk adamın önünde?'],
      ['rustem', 'Söyleyeceksen söyle. Ama bil ki dayım beni yedi yaşında eşiğinde buldu. Şimdi eşiğinden kovarsa gidecek bir eşiğim yok.'],
      [N, 'Gözünü kaldırmıyor, basamaktaki paslı bir çiviye bakıyor.'],
      ['rustem', 'Yokuşta ben sana top atardım, hatırlıyor musun? Hep ben kaybederdim, sonra kuralı değiştirirdim, sen de bana kızmazdın. Bir kere daha kızma.'],
      [N, 'Yokuşun tozlu yazları geliyor aklına: iki taştan kale, bir de her kaybedişte kuralı değiştiren çocuk. O çocuğun şimdi kuralı değiştirmeye bir dakikası var.'],
      [N, 'Bir yaz dizini kanatmıştın, Rüstem seni sırtında eve taşımıştı. Sonra herkese senin onu taşıdığını anlatmıştı. İyiliği bile tersinden anlatırdı.'],
      [N, 'Aşağıdan cevizlerin sesi geliyor. Tık, tık.'],
      [N, 'Rüstem’e inanmak için sebebin yok; iskelede namlusunu sana çevirdi. Ama inanmamak için de yetmez: namlu son anda denize döndü. Bunu ne dayısı yaptı ne Şahin Reis.'],
      [N, 'Bir dakikan var. Ne diyorsun?']],
      ipucu: 'Köşeye sıkışmış bir adama ya bir kapı gösterirsin ya bir ayna. Hangisini gösterdiğin, masada onun ağzından ne çıkacağını değiştirir.',
      choices: [
        { t: '“Adını ben söylemem. Masada sen söyleyeceksin, dayına.”', to: 'c6', set: 'rustem_kendisi', guven: { kadir: +1 } },
        { t: 'Nane şekerini avucundan al: “Ezana kadar sus. Gerisini masa bilir.”', to: 'c6', set: 'rustem_sustu', guven: { sahin: +1, kadir: -1 } }] },

    c6: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Rüstem yutkunup başını sallıyor. Nane şekerini açmadan cebine koyuyor.', 'rustem_kendisi'],
      [N, 'Nane şekeri artık senin avucunda. Rüstem boş eline bakıyor. Bu sefer kuralı değiştiren sen oldun.', 'rustem_sustu'],
      [N, 'Şekeri cebine atıyorsun. Ezana kadar bir susuşu satın aldın, karşılığı bir nane şekeri. Bu semtte bundan ucuz pazarlık olmamıştır.', 'rustem_sustu'],
      [N, 'Rüstem merdivenden inip dayısının adamlarının arasına karışıyor, hiç ayrılmamış gibi.', 'rustem_sustu'],
      [N, 'Rüstem senden önce iniyor. Bir kere dönüp bakıyor. Ne teşekkür var yüzünde ne tehdit; sırasını bekleyen bir adamın sabırsızlığı.', 'rustem_kendisi'],
      [N, 'Avucundaki tespih ılık. Kehribar insan elinde ısınır, derdi Kadir Baba. Bu gece kaç elde ısındı kim bilir?'],
      [N, 'Salonun perdesi aralanmış, deniz tarafında gökyüzü morarmaya başlamış.'],
      [N, 'Herkes kendi yerine çekilmiş, kimse konuşmuyor. Şahin Reis kadehini kendisi dolduruyor.'],
      [N, 'Leyla pencerenin önünde, sırtı salona dönük. Küpe takılı değil, avucunda. Camda nefesinin buğusu.'],
      [N, 'Yanına geçiyorsun. Eski Ambar’ın çatısı ağaran göğe karşı simsiyah. İskelede arabaların farları hâlâ yanık.'],
      [N, 'Aşağıda masada iki aile ve bir boş mendil. Avucundaki tespih, ve kafandaki adlar: şalteri indiren, ipi kesen, ceketi alan, sözleşmeyi imzalayan. Bir kısmı aynı kişi. Hangisi?'],
      ['leyla', 'Annemin küpesi bir kuşun yuvasında bir hafta bekledi. Dedemin tespihi bir gece. İkisini de aynı gün geri aldım. Sence bu bir şey mi demek?'],
      [N, 'Leyla senin çakmağını çıkarıp bu gece ilk kez yakıyor. Alev camda iki kere görünüyor; biri içeride, biri denizin üstünde.', 'cakmak_leylada'],
      ['leyla', 'Geri vermeyeceğim dedim. Ama artık bir sebebi kalmadı. Bir daha konuşmamız için bir bahane lazımdı. Bahaneye gerek kalmadı galiba.', 'cakmak_leylada'],
      ['leyla', 'Arka sokakta sordun ya. Bu gece biterse yine düşman mı olacağız diye. Bitiyor. Cevabı hâlâ bilmiyorum. Ama sormanı sevdim.', 'leyla_yakin1'],
      ['leyla', 'Şarkının devamını uydurmuştun. Kimse eğilip almadı, kaldı orada sabaha. Sabah oldu. Biri eğilip aldı.', 'leyla_sarki'],
      ['leyla', 'Rüstem’i bana söylemiştin. Kendi ailene rağmen. Bunu kimseye anlatmadım. Anlatmayacağım da.', 'leyla_biliyor'],
      ['leyla', 'İşin var demiştin. İşin bitiyor. Sonra ne yapacaksın?', 'leyla_geri'],
      [N, 'Leyla sana dönüyor. Mor ışıkta yüzü yorgun ve çok genç. Bu gece kimse kendi yaşında değil.'],
      ['leyla', 'Bir şey söyleyeyim mi? Avrupa’da eski eşya onarmayı öğrendim. Kırık bir şeyi onarırken yeni gibi yapmazsın. Kırığı görünür bırakırsın; bu bir kere kırıldı, ama hâlâ burada, dersin.'],
      ['leyla', 'Dedemin tespihini yeniden dizerken düğümleri babaannemin ipeğiyle attım. Babam görmedi bile. Bu gece belki ailelerimiz de böyle. Kırık ama burada.'],
      [N, 'Masadan Kadir Baba: “{evlat}, vakit.” Aynı anda Şahin Reis: “Leyla.” İki ses, tıpatıp aynı anda.'],
      [N, 'Pervazda Leyla’nın eli ile senin elin arasında bir parmak boşluk. Kimse kapatmıyor, kimse açmıyor.'],
      [N, 'Leyla avucunu açıp küpeyi sana uzatıyor. Takmanı mı istiyor, saklamanı mı? Ezana on beş dakika. Ne yapıyorsun?']],
      ipucu: 'Ezan okunduğunda bu kadın ya senin yanında olacak ya babasının. Şimdi ona söylediğin şey, ezanda kendi ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Küpeyi kulağına tak: “Bir hafta yetti. Bir daha kaybolmasın.”', to: 'c7', set: 'kupe_takti', guven: { leyla: +1 } },
        { t: '“Ezandan sonra, ne olursa olsun, benimle gel.”', to: 'c7', set: 'leyla_davet', guven: { leyla: +1, kadir: -1 } },
        { t: 'Avucunu kapat, elini geri it: “Ezandan sonra yine iki ayrı masadayız Leyla.”', to: 'c7', set: 'leyla_veda', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Masa, ezan ----------
    c7: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla'], son: true, lines: [
      [N, 'Küpeyi kulağına takıyorsun. Parmakların titriyor, kilidi iki kere ıskalıyorsun. Leyla kıpırdamıyor, bekliyor. Üçüncüde oluyor. İki küpe yıllar sonra aynı yüzde.', 'kupe_takti'],
      [N, 'Leyla küpeyi senin avucuna bırakıp avucunu kendi eliyle kapatıyor. “Ezandan sonra geri verirsin. O zaman cevabımı da veririm.”', 'leyla_davet'],
      [N, 'Leyla küpeyi kendi kulağına, tek seferde takıyor. “Haklısın.” Babasının yanına yürüyor, arkasına bakmıyor.', 'leyla_veda'],
      [N, 'Avizenin bütün ampulleri yanıyor. Nejat gece boyunca patlakları değiştirmiş, kimse görmemiş. Yirmi yıl sonra avize ilk kez tam.'],
      [N, 'Son kez masa. Örtüde yarım K, lacivert mendil, imame, bir tane. Senin avucunda yirmi dokuz tane daha.'],
      [N, 'Kadir Baba bir uçta, elinde tek ceviz. Şahin Reis öbür uçta, yüzüğünü çevirmiyor.'],
      [N, 'Tahsin ağabeyinin sağında, purosu makasın yanında. Rüstem bu sefer dayısının arkasında, iki adamın arasında.'],
      [N, 'Saniye Hanım vestiyerin önünde, defter göğsünde. Sana bir kere başını sallıyor.', 'saniye_para'],
      [N, 'Saniye Hanım sana bakmıyor, defterine bakıyor. Defter zaten konuştu.', '!saniye_para'],
      [N, 'Nejat sahnenin kenarında, elinde Tahsin’in notu. Tanık olarak geldi.', 'nejat_tanik'],
      [N, 'Pikabın başı boş. Nejat kaçtı mı, yokuşta mı bekliyor, kimse bilmiyor.', 'nejat_kacti'],
      [N, 'İç cebinde Tahsin’in zarfı, göğsüne çöküyor. Tahsin sana bakmıyor. Gerek yok.', 'tahsin_oyun'],
      [N, 'İskelede Kadir Baba’ya yürümüştün. Şimdi masada, yanındasın. Sandalyeyi kendisi çekti.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasına sen teslim etmiştin. Şahin Reis otururken sana kısa bir selam veriyor. Kadir Baba bunu da görüyor tabii.', 'sahine_yurudu'],
      [N, 'İskelede ortada kalmıştın, masada da öyle. Sandalyen iki reisin tam arasında.', 'ortada_kaldi'],
      [N, 'Kadir Baba’ya Rüstem’in adını vermiştin, kanıt getir demişti. Şimdi yeğenine değil, senin ellerine bakıyor. Getirdin mi?', 'kadire_rustem'],
      [N, 'Leyla için Kadir Baba’ya kafa tutmuştun. Şimdi ikisi de sana bakıp bekliyor.', 'leyla_savundu'],
      [N, 'Cevdet tünekte. Kapısı açık ama çıkmıyor, masayı hakem gibi izliyor.'],
      [N, 'Leyla’nın gözü sende. Ayaklarının hangi tarafa gideceğini bilmiyor, seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Kadir Baba’nın gözü yeğeninde değil, sende.', 'kadir>=4'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuştaki minareden, ince ve uzun. Sonra karşı yakadan, daha kalın. Sonra uzaktan bir üçüncüsü. Sesler salonun tavanında birbirine karışıyor.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıyor, Kadir Baba cevizini bırakıp ellerini dizine koyuyor. İki adam aynı anda aynı şeyi yapıyor.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya tespih var ya sen. Hangisi?'],
      [N, 'Tespihi lacivert mendile bırakıyorsun. Yirmi dokuz tane. Salonda uğultu. Şahin Reis’in eli havada kalıyor, dokunmuyor.'],
      [N, 'Hesap şu: otuz üç tane. Burada yirmi dokuz, mendilde bir, masanın altında üç. Hepsi bu salonda. Hiçbiri dışarı çıkmadı.'],
      ['sahin', 'Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Şimdi söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Saniye Hanım’ın defteri tezgâhta, anahtar zincirinde. Sözünü tutacak mısın? Ezan söyleyecek.', 'saniye_korudu'],
      [N, 'Saniye Hanım masanın üç adım gerisinde, defter iki elinde. Kırk bir yıl sonra ilk kez tezgâhın önünde.', 'saniye_masaya'],
      [N, 'Şahin Reis ona başını eğiyor, Kadir Baba cevizini durduruyor. İki reis kırk bir yıl bu kadına paltolarını bırakıp yüzüne bakmamış. Bu sabah bakıyorlar.', 'saniye_masaya'],
      [N, 'Rüstem dayısının arkasından bir adım öne çıkıyor. Merdivendeki sözü hatırlıyor. Bu sefer kuralı değiştirmeden bitirmek ister gibi.', 'rustem_kendisi'],
      [N, 'Rüstem kıpırdamıyor. Nane şekeri senin cebinde, susması senin sözünde.', 'rustem_sustu'],
      [N, 'Herkes sana bakıyor. Tahsin’in parmağı makasın zincirinde. Ağzını açıyorsun.'],
      [N, 'Kafanda adlar dönüyor: ceketini kim aldı, ipi hangi makas kesti, sahte sözleşmeye kim şahit oldu. Elindekiler yetecek mi? Şimdi göreceksin.'],
      [N, 'Ve Cevdet bağırıyor.'],
      [N, 'Ne “Hoş geldin” ne “Barış”. Kırk yılda kimsenin ondan duymadığı bir kelime: “Yangın! Yangın!”'],
      [N, 'Herkes kafese dönüyor. Cevdet’in başı pencereye dönük. Leyla’nın yüzü camda turuncuya boyanmış.'],
      ['leyla', 'Ambar.'],
      [N, 'Pencereye koşuyorsun. Aşağıda Eski Ambar’ın çatısından alev çıkıyor. Önce bir dil, sonra bir duvar. Kıvılcımlar mor göğe uçuyor.'],
      [N, 'İskelenin tahtaları kıpkızıl. Arabaların farları yangının yanında gülünç kalıyor.'],
      [N, 'Sandalyeler devriliyor. İki tarafın adamları aynı kapıdan, omuz omuza çıkıyor. Yirmi yılda ilk kez.'],
      ['kadir', 'Ambarda kimse var mı? Bizden kimse kaldı mı orada?'],
      ['rustem', 'Ben buradayım dayı! Bütün gece buradaydım, herkes gördü, ben buradayım!'],
      [N, 'Ona kimse bir şey sormamıştı. Rüstem fark edip ağzını kapatıyor. Ama söz çıktı bir kere.'],
      [N, 'Tahsin yerinden kalkmamış, yüzü kâğıt gibi. Gözlüğünü silmeyi unutuyor. Sonra gelip buz gibi parmaklarıyla kolunu tutuyor.'],
      ['tahsin', 'Ben yakmadım. Duyuyor musun evladım? Bu benim hesabımda yoktu. Bu benim defterimde hiç yoktu.'],
      [N, 'Gözünde yalan yok, korku var. Hesabının bir satırı başka bir ele geçmiş bir kâtibin korkusu.'],
      [N, 'Şahin Reis mendili tespihin üstüne düğümleyip iç cebine koyuyor. Sonra sana bakıyor.'],
      ['sahin', 'Ezan bitti. Hesap bitmedi. Kimse bu salondan benim iznim olmadan bir yere kaybolmasın. Sen hele hiç.'],
      [N, 'Denizden tek, uzun bir düdük. Ambarın iskelesinden beyaz bir vapur ayrılıyor. Işıkları yanık. Bu saatte o iskeleye hiçbir vapur uğramaz.'],
      [N, 'Leyla elini cama koyuyor. Vapur yangının ışığında bir an pembeleşip sise giriyor.'],
      [N, 'Cevdet artık bağırmıyor. Kendi kendine, alçak sesle: “Yangın. Yangın.”'],
      [N, 'Eski Ambar yanıyor. Yirmi yıldır kimsenin girmediği, bu gece herkesin girdiği bina. İçinde ne vardı, ve onu tam ezanda kim yaktı?']],
      gelecek: 'Gelecek bölümde: Eski Ambar kül oluyor, Şahin Reis yedi günlük bir mühlet veriyor ve dumanın içinden iskeleye beyaz bir vapur yanaşıyor. Mavi Körfez’in sahibi sonunda yüzünü gösteriyor.' }
  }
};
