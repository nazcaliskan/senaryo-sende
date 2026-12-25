import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 7: "İki Kilit, İki Anahtar"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: iskele, hastane, resmi_daire, sokak, gazino. KARAKTERLER: kadir, sahin, leyla, rustem, halit, saniye.
// Gün 4. Okunan önceki bayraklar: k6_rustem_kurtar / k6_police_al, k6_kart_*, k5_kadir_bastir, k5_halit_ver / _sakla.
// Büyük kararlar: k7_kasa_birlikte / k7_kasa_sen (h4), k7_yusuf_soz / k7_yusuf_tehdit (h8).
// Küçük bayraklar (sonra okunur): halit_davet.
// Çarkçı Yusuf, karısı Nesrin ve motorcu oğlu anlatıcı ağzından.

export const cast = {};

export const bolum7 = {
  start: 'h0',
  gorevler: [
    { id: 'r7_kasa', ad: 'İki anahtar', alt: 'Hüsnü Reis’in kasası iki anahtarla açılır. Aç, sonra yangının şahidini bul.',
      adimlar: [{ id: 'gece', ad: 'Yirmi yıl önceki geceyi dinle' }, { id: 'kasa', ad: 'Kasayı aç' }, { id: 'rustem', ad: 'Rüstem’in ifadesini al' },
        { id: 'komiser', ad: 'Komiser’in dosyasına bak' }, { id: 'yusuf', ad: 'Çarkçıyı bul' }], gerek: 3,
      odul: { guven: { kadir: +1 }, not: 'Kadir Baba sana daha çok güveniyor · ipucu: mektubun sonundaki ada, haritada en küçük nokta.' } }],
  onceki: [
    ['Ferit’in vapurunda bir sigorta poliçesi ve bağlı bir Rüstem buldun.'],
    ['Poliçeyi bırakıp Rüstem’i filikaya indirdin.', 'k6_rustem_kurtar'],
    ['Poliçeyi aldın, Rüstem’i vapurda bıraktın.', 'k6_police_al'],
    ['Maça kızını Ferit’e verdin.', 'k6_kart_ferit'],
    ['Ferit’e sahte bir maça kızı verdin.', 'k6_kart_blof'],
    ['Maça kızını Ferit’e vermedin.', 'k6_kart_sakla']],
  nodes: {
    h0: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Yanmış ambarın taş zemininde iki anahtar deliği var. İki anahtar aynı anda dönüyor.'],
      [N, 'Demir kapak gıcırdayarak kalkıyor. İçeriden kül ve eski kâğıt kokusu yükseliyor.'],
      [N, 'Kasa boş. Ama dibinde bir şey duruyor.'],
      [N, 'Oraya gelmeden önce iki reisin bir hikâyesi var.']],
      next: 'h1' },

    h1: { set: 'iskele', mood: 'gece', bolum: 'Bölüm 7 · İki Kilit, İki Anahtar', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Gece yarısı, yanmış iskele. Ferit’in vapuru öfkeyle düdük çalıp uzaklaşıyor. İki reis sana bakıyor.'],
      [N, 'Vapurda gördüğün her şey ya cebinde ya aklında: sofradaki boş sandalye, kamara, aşağıdaki Rüstem, güvertedeki teklif.'],
      ['leyla', 'Ben anlatabilirim. Ben de oradaydım.'],
      ['sahin', 'Sen sus kızım. {Kh} anlatsın.']],
      ipucu: 'Ne anlattığın, iki reisin sana ne anlatacağını belirler. Ferit’in teklifini söylersen Kadir Baba duyar.',
      choices: [
        { t: 'Her şeyi anlat; Ferit’in maça kızı teklifi dahil.', to: 'h1b', set: 'hepsini_anlatti', adim: 'r7_kasa.gece', guven: { sahin: +1, kadir: +1 } },
        { t: 'Yalnızca Rüstem’i ve poliçeyi anlat.', to: 'h1b', set: 'rustemi_anlatti', adim: 'r7_kasa.gece' },
        { t: 'Leyla’ya dön: “Sen anlat. Sen benden iyi gördün.”', to: 'h1b', set: 'leyla_anlatsin', adim: 'r7_kasa.gece', guven: { leyla: +1 } }] },

    h1b: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla?leyla_anlatsin'], lines: [
      [N, 'Ferit’in teklifini anlatırken Kadir Baba yüzünü denize çeviriyor. Kartı Ferit’e verdiğini söyleyince cevizler duruyor.', 'k6_kart_ferit'],
      [N, 'Ferit’in teklifini anlatıyorsun. Kadir Baba kartın hâlâ sende olduğunu duyunca bir kez başını sallıyor.', '!k6_kart_ferit'],
      ['leyla', 'Babasının yeri boştu. Kendi sofrasında babasına yer açmış. Bir de beni küpelerimden tanıdı. Mualla Hanım’ın küpeleriymiş.', 'leyla_anlatsin'],
      [N, 'Şahin Reis Leyla’nın küpelerine uzun uzun bakıyor; babasının bu küpeleri kendi karısına taktığı günü hatırlıyor olmalı.'],
      ['sahin', 'Yirmi yıl önce o çocuk, Ferit, o kartı bana getirdi. Babam hastaydı. “Baban hileyle kazandı, ortağı da Kadir” dedi.'],
      ['sahin', 'O gece hayatımda ilk ve son kez içtim. Yakamoz’a geldim, Kadir’in önüne bir kupa ikilisi fırlattım. Sordum: “Hile yaptın mı?”']],
      next: 'h2' },

    h2: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      ['kadir', '“Yaptım” dedim. Başka bir şey demedim.'],
      ['sahin', 'Masayı devirdim. Yumruk attım. Çenesinin solundaki iz benden. Karşılık vermedi. Hiç vermedi.'],
      [N, 'Kadir Baba elini çenesinin soluna götürüyor. Yirmi yıllık bir iz parmaklarının altında.'],
      ['sahin', 'Ertesi sabah babam ikimizi çağırdı. Ambara iki kilit taktırdı, bir anahtarı bana, birini Kadir’e verdi. “Açtığınız gün birbirinizi affetmiş olursunuz” dedi.'],
      ['sahin', 'Bir ay sonra öldü. Kasayı da hiç açmadık.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Neden vurmadın Baba?', y: 1, cevap: 'Haklıydı çünkü. Yarım haklı.' }, { t: '(sus)', y: 0 }, { t: 'İkiniz de inatçısınız.', y: -1, cevap: 'İnat bu semtin harcı evladım.' }] }],
      next: 'h3' },

    h3: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      ['kadir', 'Sen sordun, ben de söylüyorum artık. Bu iki adamın önünde söyleyeceğim.', 'k5_kadir_bastir'],
      [N, 'Kadir Baba cevizlerini cebine koyuyor. Bunu hiç yapmaz.'],
      ['kadir', 'O gece Cemil, Mualla’nın sözleşmesini başka bir şehre satacaktı. Kadını bir mal gibi. Hüsnü bunu duyunca masaya oturdu.'],
      ['kadir', 'Cemil’in destesi zaten işaretliydi. Ben onun işaretinin üstüne kendi işaretimi koydum. Hileyi hileyle yendim Şahin.'],
      [N, 'Şahin Reis bir adım geri çekiliyor. Yüzüğünü çevirmeye çalışıyor ama parmakları dinlemiyor.'],
      ['sahin', 'Yirmi yıl. Bunu bana yirmi yıl söylemedin.'],
      ['kadir', 'Babana yemin etmiştim. Mualla’nın nereye gittiğini kimse bilmeyecekti. Gerisini söylersem onu da söylemiş olurdum.']],
      next: 'h4' },

    h4: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin'], soru: 'Kasayı kim açacak?', tepki: [{ satir: 3, secenekler: [{ t: 'Bence hazırsınız.', y: 1, cevap: 'Sen bizden cesursun.' }, { t: '(anahtarlara bak)', y: 0 }, { t: 'Yirmi yıl yetmedi mi?', y: -1, cevap: 'Yetmedi. Yetseydi açardık.' }] }], lines: [
      [N, 'Kadir Baba cebinden bir anahtar çıkarıyor. Barış gecesi kaybolan anahtar; Rüstem’in yastığının altından çıkmış.'],
      [N, 'Şahin Reis de paltosunun cebinden öbür anahtarı çıkarıyor. İki anahtar da avuçlarda duruyor; kimse ilk adımı atmıyor.'],
      ['sahin', 'Babamın sözü belli. Açtığımız gün birbirimizi affetmiş olacağız. Ben hazır mıyım, bilmiyorum.'],
      ['kadir', 'Ben de bilmiyorum.']],
      ipucu: 'İki reisi aynı kasanın başına diz çöktürürsen yirmi yıllık bir yemini bozarlar. Anahtarları kendin alırsan kasayı ilk sen görürsün.',
      choices: [
        { t: '“Sabah ezanında, ikiniz birlikte. Ben yanınızda dururum.”', to: 'h5', set: 'k7_kasa_birlikte', adim: 'r7_kasa.kasa', guven: { kadir: +1, sahin: +1 },
          buyuk: 'İki reis yirmi yıl sonra aynı kasanın başına diz çöktü. Bunu ikisi de unutmayacak.' },
        { t: '“Anahtarları bana verin. Kasayı ben açarım.”', to: 'h5', set: 'k7_kasa_sen', adim: 'r7_kasa.kasa',
          buyuk: 'Kasayı iki reis yerine sen açtın. İçinde ne varsa önce sen gördün.' }] },

    h5: { set: 'iskele', mood: 'safak', on: ['kadir?k7_kasa_birlikte', 'sahin?k7_kasa_birlikte', 'leyla'], lines: [
      [N, 'Ezanla birlikte iki reis yanmış ambarın taş zeminine diz çöküyor. Anahtarları aynı anda çeviriyorlar ve elleri bir an birbirine değiyor.', 'k7_kasa_birlikte'],
      [N, 'İkisi de elini çekmiyor. Şahin Reis gözlerini kapatıyor; Kadir Baba başını önüne eğiyor.', 'k7_kasa_birlikte'],
      [N, 'İki anahtarı avucunda tutarak ambara tek başına giriyorsun. İki reis kapıda kalıyor; biri sağda, biri solda.', 'k7_kasa_sen'],
      [N, 'İki anahtarı aynı anda çeviriyorsun. Kapak yerinden kalkınca arkandan Leyla’nın nefesini duyuyorsun; o da gelmiş.', 'k7_kasa_sen'],
      [N, 'Kasa boş. Biri kâğıtları yangından önce almış. Dipte kenarları yanmış bir mektup parçası kalmış.'],
      [N, '“...adada, Hüsnü Bey. Kimse bilmesin. Saniye bilir. M.” Kâğıdın arkasında kurşun kalemle tek bir kelime var: “Kumru.”'],
      ['leyla', 'Kumru. Adaların en küçüğü. İskelesi bile yok, yalnızca motorla gidilir. Çocukken dedem beni oraya balığa götürürdü.'],
      [N, 'Ambarın köşesindeki masada gaz lambası yangından sağ çıkmış. Camı çatlamamış, fitili sonuna kadar kısılmış. Yangın bu lambadan başlamamış.']],
      delil: 'mualla_mektubu', next: 'h5b' },

    h5b: { set: 'iskele', mood: 'safak', on: ['leyla', 'kadir'], tepki: [{ satir: 1, secenekler: [{ t: 'Saniye Hanım’a soralım.', y: 1, cevap: 'Sorarız. Ama o anlatmak isteyince.' }, { t: '(mektuba bak)', y: 0 }, { t: 'Vestiyerci mi bilecek?', y: -1, cevap: 'Kırk bir yıldır her şeyi o asıyor evladım.' }] }], lines: [
      ['leyla', 'O lamba barış gecesi yanıyordu. Ambara en son benim girdiğimi düşünürler, yangını o lamba çıkardı sanırlar diye korktum.'],
      ['kadir', 'Saniye bilir, diyor. Kırk bir yıldır vestiyerde duran Saniye.'],
      [N, 'Kadir Baba mektubu Leyla’nın elinden alıyor, sonra geri veriyor. “Sende dursun kızım. Deden senin.”'],
      [N, 'Yerde üç erimiş şişe dibi var; üçü de ambarın üç ayrı köşesinde. Taşlar yanmamış, yalnızca kararmış.']],
      ipucu: 'Lamba bir delil. Onu nerede bıraktığın, Leyla’nın adının yangından nasıl çıkacağını belirler.',
      choices: [
        { t: 'Lambayı Komiser’e götürmek için bir beze sar.', to: 'h5c', set: 'lamba_polise', delil: 'lamba_fitili', guven: { leyla: +1 } },
        { t: 'Lambayı yerinde bırak; Leyla’ya “Kimse senin lambanı sormayacak” de.', to: 'h5c', set: 'lamba_yerinde', delil: 'lamba_fitili', guven: { leyla: +1 } }] },

    h5c: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'leyla'], lines: [
      [N, 'Ambarın kapısında iki ailenin adamları toplanmış. Kasanın açıldığını duymuşlar, ne çıktığını bekliyorlar.'],
      ['sahin', 'Mektupta ne yazıyor? Adamlarım soruyor. Ben de soruyorum.'],
      [N, 'Kadir Baba bir şey demiyor. Kırk bir yıllık yemin hâlâ dilinin ucunda duruyor.'],
      [N, 'Yanık kâğıt Leyla’nın elinde. Kalabalık bir adım daha yaklaşıyor.']],
      ipucu: 'Mektubu okursan bir adın yeri herkesin ağzına düşer. Okumazsan iki aile birbirinden şüphelenir.',
      choices: [
        { t: 'Mektubu yüksek sesle oku.', to: 'h5d', set: 'mektup_okundu', guven: { sahin: +1, kadir: -1 } },
        { t: '“Bir ad yazıyor. O adı yedinci gün söyleyeceğim.”', to: 'h5d', set: 'mektup_sakli', guven: { kadir: +1 } },
        { t: 'Leyla’ya bak: “Dedesinin mektubu. O bilir.”', to: 'h5d', set: 'mektup_leyla', guven: { leyla: +1 } }] },

    h5d: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'leyla'], lines: [
      [N, '“Adada, Hüsnü Bey. Kimse bilmesin. Saniye bilir.” Kalabalık bir an susuyor, sonra fısıltılar başlıyor.', 'mektup_okundu'],
      [N, 'Kadir Baba gözlerini kapatıyor. Şahin Reis ise ilk kez bir şeyin ucunu yakaladığını anlıyor.', 'mektup_okundu'],
      [N, 'Adamlar homurdanıyor ama dağılıyor. Şahin Reis yüzüğünü çevirerek sana bakıyor: “Yedinci gün.”', 'mektup_sakli'],
      [N, 'Leyla kâğıdı göğsüne bastırıyor. “Dedemin mektubu” diyor. “Kimse okumayacak.” Kimse itiraz etmiyor.', 'mektup_leyla'],
      [N, 'Öğleye doğru hastaneden bir haber geliyor: Rüstem konuşmak istiyor.']],
      next: 'h5e' },

    h5e: { set: 'hastane', mood: 'gergin', on: ['kadir'], lines: [
      [N, 'Hastanenin asansörü ikinci katla üçüncü katın arasında sarsılıp duruyor. Işık bir kez yanıp sönüyor. İçeride sen, Kadir Baba ve elinde pasta kutusuyla yaşlı bir kadın varsınız.'],
      [N, 'Kadir Baba cevizlerini çevirmeyi bırakmış. Alnında ter var; duvara yaslanmış, gözü kapının aralığında.'],
      [N, 'Yaşlı kadın pasta kutusunu göğsüne bastırıyor. “Torunumun doğum günü” diyor. “Mumları da aldım.”']],
      ipucu: 'Kadir Baba’yı ilk kez korkmuş görüyorsun. Dar yerleri sevmiyormuş.',
      choices: [
        { t: 'Kadir Baba’ya Hüsnü Reis’i sor: “İlk tanıştığınız gece ne içtiniz?”', to: 'h5f', set: 'asansor_husnu' },
        { t: 'Alarm düğmesine bas, kapıyı yumrukla.', to: 'h5f', set: 'asansor_alarm' },
        { t: 'Kadına dön: “Teyze, mumları yakalım mı? Karanlıkta iyi gider.”', to: 'h5f', set: 'asansor_mum' }] },

    h5f: { set: 'hastane', mood: 'gergin', on: ['kadir'], lines: [
      ['kadir', 'Çay. İkimiz de çay. O gece gazinoda kimse çay içmezdi, bir biz içtik. Garson güldü, Hüsnü garsona bahşiş verdi.', 'asansor_husnu'],
      [N, 'Kadir Baba anlatırken nefesi düzeliyor. Asansör bir sarsıntıyla yeniden kalkıyor; Kadir Baba cümlesini bitirmeden susuyor.', 'asansor_husnu'],
      [N, 'Kapıyı yumrukladıkça asansör daha çok sallanıyor. Yaşlı kadın “Evladım, yapma” diyor. On dakika sonra bir görevli dışarıdan kapıyı açıyor.', 'asansor_alarm'],
      [N, 'Kadir Baba dışarı çıkınca merdiven boşluğunun penceresini açıp derin derin nefes alıyor. Sana bakmıyor; bakarsa ne gördüğünü bileceksin.', 'asansor_alarm'],
      [N, 'Kadın kutuyu açıyor; çantasından çıkan kibritle bir mumu yakıyorsun. Küçük alev üçünüzün yüzünü aydınlatıyor. Kadir Baba ilk kez gülüyor: “Kimin doğum günü?”', 'asansor_mum'],
      [N, 'Asansör yeniden kalkıyor. Kadın üçüncü katta inerken Kadir Baba’ya bir dilim pasta uzatıyor; Kadir Baba almıyor ama teşekkür ediyor.', 'asansor_mum']],
      next: 'h6' },

    h6: { set: 'hastane', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Öğlen. Devlet hastanesinin üçüncü katında Rüstem bir yatağa uzanmış. Sol bileği alçıda; filikaya inerken halata takılmış.', 'k6_rustem_kurtar'],
      [N, 'Öğlen. Devlet hastanesinin üçüncü katında Rüstem bir yatağa uzanmış. Yüzü sargılı, sol bileği alçıda; sabaha karşı Ferit’in adamları onu iskeleye bırakıp gitmiş.', 'k6_police_al'],
      ['rustem', 'Kuzum. Gel otur. Hayatımı sana borçluyum. Ne istersen söyleyeceğim.', 'k6_rustem_kurtar'],
      ['rustem', 'Beni o ambarın dibinde bıraktın. Bir kâğıt için. Ama söyleyeceğim, çünkü dayım istedi.', 'k6_police_al'],
      ['rustem', 'Beş buçukta vapur ambarın iskelesine yanaştı. İki adam indi, ellerinde üç şişe. Biri topallıyordu; çarkçı Yusuf, eski şehir hatlarından.'],
      ['rustem', 'Ferit güvertedeydi, sigara içiyordu. Ferit sigara içmez. O sabah içti.']],
      ipucu: 'Rüstem’in sözü masada bir şey ifade eder mi? Ona ne verdiğine bağlı.',
      choices: [
        { t: '“Bunu ezanda masada da söyleyecek misin?”', to: 'h6b', set: 'rustem_ifade', adim: 'r7_kasa.rustem' },
        { t: '“Ezana kadar kimse sana dokunmayacak. Söz.”', to: 'h6b', set: 'rustem_koru', adim: 'r7_kasa.rustem', guven: { kadir: +1 } },
        { t: 'Alçının üstüne kalemle bir şey yaz: “Affettim.”', to: 'h6b', set: 'rustem_af', adim: 'r7_kasa.rustem', if: 'k6_police_al' },
        { t: 'Alçının üstüne kalemle bir şey yaz: “Ödeştik.”', to: 'h6b', set: 'rustem_af', adim: 'r7_kasa.rustem', if: 'k6_rustem_kurtar' }] },

    h6b: { set: 'hastane', mood: 'gergin', on: ['rustem', 'kadir'], lines: [
      ['rustem', 'Söylerim. Dayımın yüzüne bakarak söylerim.', 'rustem_ifade'],
      [N, 'Rüstem başını yastığa bırakıyor ve ilk kez gözlerini kapatıp uyuyor.', 'rustem_koru'],
      [N, 'Rüstem yazıya bakıp gülüyor, sonra gülüşü bir öksürüğe dönüşüyor.', 'rustem_af'],
      [N, 'Koridorda Kadir Baba bekliyor. Yeğeninin odasına girmiyor, kapının camından bakıyor.'],
      ['kadir', 'Kırık el yine benim elim. Ne yaparsa yapsın.'],
      [N, 'Kadir Baba bir an asansöre bakıyor. “Merdivenden ineriz” diyor. “Asansör bana yirmi yıl önceki karakolu hatırlatıyor.”', 'asansor_alarm'],
      [N, 'Kadir Baba’nın paltosunun cebinden yarım bir doğum günü mumu sarkıyor. Fark edince cebine itiyor.', 'asansor_mum'],
      [N, 'Koridorun ucundaki asansörden lacivert takımlı, çantalı bir adam çıkıyor. Ferit’in avukatı; elinde bir demet çiçek var.']],
      next: 'h6c' },

    h6c: { set: 'hastane', mood: 'gergin', on: ['kadir'], sure: 10, lines: [
      [N, 'Avukat Rüstem’in odasının numarasını hemşireye soruyor. Çiçeklerin arasından beyaz bir zarfın köşesi görünüyor.'],
      ['kadir', 'Ferit yeğenime çiçek mi yolluyor? Yoksa bir imza mı istiyor?'],
      [N, 'Avukat kapıya iki adım uzakta. Rüstem içeride uyuyor.']],
      ipucu: 'Avukatı içeri sokarsan ne istediğini öğrenirsin. Sokmazsan Rüstem’i korursun.',
      choices: [
        { t: 'Kapının önüne geç: “Hasta ziyaret kabul etmiyor.”', to: 'h6d', set: 'avukat_kovuldu', guven: { kadir: +1 } },
        { t: 'Kenara çekil, kapıyı aralık bırak ve dinle.', to: 'h6d', set: 'avukat_dinlendi', varsayilan: true }] },

    h6d: { set: 'hastane', mood: 'gergin', on: ['kadir'], lines: [
      [N, 'Avukat çiçekleri hemşirenin masasına bırakıp gidiyor. Zarfı da götürüyor.', 'avukat_kovuldu'],
      [N, 'Hemşire çiçeklerin arasından küçük bir kart çıkarıp sana uzatıyor. Kartta mavi bir dümen ve tek satır var: “Geçmiş olsun. F.”', 'avukat_kovuldu'],
      [N, 'Avukat Rüstem’i uyandırıp zarfı açıyor: “Ferit Bey yaşadıklarınızdan dolayı üzgün. Bu kâğıdı imzalarsanız tazminat ödenecek. Gece hiçbir şey görmediniz.”', 'avukat_dinlendi'],
      [N, 'Rüstem kâğıda bakıp başını çeviriyor. “Gördüm” diyor. Avukat çantasını kapatıp çıkıyor.', 'avukat_dinlendi'],
      [N, 'Kadir Baba arkasından bakıp cevizlerini çeviriyor. “Korkan adam çiçek yollar” diyor.'],
      [N, 'Hemşire çiçekleri bir vazoya koyup koridorun ucuna, kimsenin oturmadığı bir sandalyenin yanına bırakıyor.']],
      next: 'h6k' },

    h6k: { set: 'resmi_daire', on: ['nejat'], lines: [
      [N, 'Karakolun bekleme bankında Nejat oturuyor. Kucağında Ferit’in adamlarının tezgâha çivilediği ihbarname, eline bir dilekçe tutuşturulmuş.'],
      ['nejat', 'Şikâyet edecektim. Bir saattir bekliyorum. Kalemi kâğıda değdirince elim duruyor.'],
      [N, 'Dilekçenin altında tek bir boş satır var: “Şikâyetçi.” Nejat sana bakıyor, kalemi uzatmadan.']],
      ipucu: 'Nejat kırk yıl başkasının imzasıyla yaşadı. Bir kez kendi imzasını atabilir.',
      choices: [
        { t: '“İmzala Nejat. Ben yanındayım.”', to: 'h6m', set: 'nejat_imza' },
        { t: '“Bekle. Yedinci gün masada söylersin, daha çok ses çıkar.”', to: 'h6m', set: 'nejat_bekle' }] },

    h6m: { set: 'resmi_daire', on: ['nejat'], lines: [
      [N, 'Nejat imzalıyor. İmzası titrek, harfleri birbirine giriyor, ama satıra sığıyor. Kalemi geri verirken “Halam görse” diyor, sonrasını getirmiyor.', 'nejat_imza'],
      [N, 'Nejat dilekçeyi dörde katlayıp yeleğinin cebine koyuyor. “Yedinci gün” diyor. Bunu kendine söylüyor.', 'nejat_bekle'],
      [N, 'Komiser’in odasının kapısı açılıyor. Halit başını uzatıp bekleme bankına bakıyor; Nejat’ı görünce bir şey demeden seni içeri çağırıyor.']],
      next: 'h7' },

    h7: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Karakolda Komiser Halit’in odası küçük; masasında bir termos, bir daktilo ve tozlu dosyalar var.'],
      ['halit', 'Nejat bir saat bankımda oturdu, sonra dilekçeyi cebine koyup gitti. Onu da yazdım. Korkmak suç değil.', 'nejat_bekle'],
      ['halit', 'Nejat’ın şikâyeti masama geldi. Rehin ihbarnamesi, Mavi Körfez’in mührü. Yazdım. Ferit’in adı artık bu karakolda iki dosyada.', 'nejat_imza'],
      ['halit', 'İtfaiye raporu geldi. Kundaklama. Mavi Körfez sigortaya yangından üç gün sonra başvurmuş. Avukatları seyir defterinin tadilatta olduğunu söylüyor.'],
      ['halit', 'Sigortacıdan istediğim suret geldi. Al. Poliçe, Ferit’in imzası, yangından altı gün önce. Bunu sen bana söyledin, ben de buldum.', 'k5_halit_ver'],
      ['halit', 'Racona kalsın demiştin. Ben de raconu bekliyorum. Elimde bir rapor var, başka bir şey yok.', 'k5_halit_sakla'],
      [N, 'Komiser yirmi yıl önceki tutanağın sararmış bir sayfasını masaya koyuyor. Hüsnü Reis’in ifadesi tek satır: “Çocuklarım kavga etti.”'],
      ['halit', 'Yedi günün sonunda bir masa kurulacakmış. Ben o masaya davetli miyim?']],
      ipucu: 'Komiser kapıda durursa masada biri kaçamaz. Ama racon polisi masaya almaz.',
      choices: [
        { t: '“Ezanda kapıda dur Komiserim. İçeri girme, ama kapıda dur.”', to: 'h7b', set: 'halit_davet', adim: 'r7_kasa.komiser', guven: { sahin: +1 } },
        { t: '“Bu masa racon masası. Sizi çağıramam.”', to: 'h7b', set: 'halit_yok', adim: 'r7_kasa.komiser', guven: { kadir: +1 } }] },

    h7b: { set: 'resmi_daire', on: ['halit'], lines: [
      ['halit', 'Kapıda dururum. Termosumla. Yirmi yıl önce de kapıdaydım, içeri girmeye geç kalmıştım.', 'halit_davet'],
      ['halit', 'Peki. Ben de emekli olurum, bu dosyayı da başkası kapatır.', 'halit_yok'],
      [N, 'Kalemini kulağının arkasına sıkıştırıyor ve pencereden balıkçı mahallesinin damlarına bakıyor.'],
      ['halit', 'Çarkçı Yusuf’u arıyorsan, mahallenin en dibindeki yeşil kapı. Karısı Nesrin iyi kadındır. Oğlu da motorcu. Bir de kazı var, dikkat et.']],
      next: 'h7r' },

    h7r: { route: [['k5_halit_ver', 'h7f'], ['', 'h7k']] },

    h7f: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Zarfın içindeki suretin altında sigorta şirketinin mührü ve Ferit’in imzası var. Masaya bu kâğıt konursa kimse “tadilat” diyemez.'],
      ['halit', 'Aslı sigortacıda. Bu da benim imzamla suret. Kaybetme.']],
      delil: 'sigorta_policesi', next: 'h7k' },

    h7k: { set: 'sokak', on: [], lines: [
      [N, 'Balıkçı mahallesinin dar sokağında yeşil bir kapı. Avluda ağlar kuruyor, bir motorun pervanesi duvara dayanmış.'],
      [N, 'Kapıyı itince avlunun köşesinden kocaman beyaz bir kaz fırlıyor. Boynunu uzatıp tıslayarak üstüne geliyor; içeriden bir kadın kahkaha atıyor.']],
      ipucu: 'Bu avluda ilk sınav kapıda.',
      choices: [
        { t: 'Kıpırdama. Kaza gözlerinin içine bak.', to: 'h7m', set: 'kaz_dur' },
        { t: 'Cebindeki simidin yarısını kaza at.', to: 'h7m', set: 'kaz_simit' },
        { t: 'Geri geri kapıya kaç.', to: 'h7m', set: 'kaz_kac' }] },

    h7m: { set: 'sokak', on: [], lines: [
      [N, 'Kaz bir adım ötede duruyor, kafasını yana eğip sana bakıyor. Sonra sıkılıp ağların altına dönüyor. Kadın içeriden “Geçti” diye sesleniyor.', 'kaz_dur'],
      [N, 'Kaz simidi kapıp avlunun öbür ucuna götürüyor. Kapı aralığından bir kadın başını uzatıyor: “Onu bir sen kandırdın, bir de kocam.”', 'kaz_simit'],
      [N, 'Kapıya kadar geri kaçıyorsun; kaz paçana yapışıyor, pantolonun yırtılıyor. Kadın gülmekten kapı pervazına tutunuyor.', 'kaz_kac']],
      next: 'h8' },

    h8: { set: 'sokak', on: [], soru: 'Yusuf’u nasıl konuşturacaksın?', lines: [
      [N, 'Kazın sahibi Nesrin. Elleri hamurlu, başörtüsünün ucunu dişlerinin arasına almış. Arkasında Yusuf’un aksak adımları duyuluyor.'],
      [N, 'Yusuf altmışlarında, sol bacağı aksak. Seni görünce kapıyı kapatmak istiyor; Nesrin “Bırak gelsin” deyip önüne bir tabure çekiyor.'],
      [N, 'Yusuf avludaki tabureye çöküyor. Barış sabahı vapurdaymış: kaptan emir almış, vapur yanaşmış, kendisiyle bir tayfa üç şişeyi ambara taşımış.'],
      [N, '“Bana lamba yağı dediler” diyor. “Sonra ateş gördüm. Seyir defterinin o sayfasını gece kopyaladım. Bir gün lazım olur diye.”'],
      [N, 'Kopyalanmış sayfa cebinde. “05.35 Eski Ambar İskelesi, armatör emri. 05.48 ayrılış.” Ama eli titriyor; oğlu Ferit’in vapurlarında çalışıyor.'],
      [N, 'Avlunun köşesinde kaz simidini bitirmiş, Yusuf’un ayağının dibine gelip oturuyor. Yusuf kazın başını okşarken eli biraz duruluyor.', 'kaz_simit'],
      [N, 'Yusuf yırtık paçana bakıp bir an gülümsüyor. “Bizim kaz” diyor. “Ferit’in adamlarını bile kovaladı.”', 'kaz_kac']],
      ipucu: 'Yusuf korkuyor. Korkuyu ya bir sözle ya bir tehditle yenersin. Sonuçları aynı olmaz.',
      choices: [
        { t: '“Oğluna kimse dokunmayacak. Kadir Baba’nın sözü bu, benim de.”', to: 'h8b', set: 'k7_yusuf_soz', adim: 'r7_kasa.yusuf', delil: 'seyir_defteri', guven: { kadir: +1 },
          buyuk: 'Yusuf’a Kadir Baba’nın adıyla söz verdin. Yusuf ezanda bunu hatırlayacak.' },
        { t: '“O kâğıdı vermezsen ateşi senin taşıdığını herkes öğrenir.”', to: 'h8b', set: 'k7_yusuf_tehdit', adim: 'r7_kasa.yusuf', delil: 'seyir_defteri',
          buyuk: 'Yusuf’u tehditle konuşturdun. O kâğıt artık zorla alınmış bir kâğıt.' }] },

    h8b: { set: 'sokak', on: [], lines: [
      [N, 'Yusuf bir süre sana bakıyor, sonra kâğıdı uzatıyor. Nesrin kapının eşiğinde sessizce ağlıyor.', 'k7_yusuf_soz'],
      [N, '“Ezanda gelirim” diyor Yusuf. “Bacağım ağrısa da gelirim. Ama oğluma bir şey olursa seni bulurum.”', 'k7_yusuf_soz'],
      [N, 'Yusuf kâğıdı yere atıyor. Eğilip alıyorsun. Nesrin kapıyı yüzüne kapatıyor.', 'k7_yusuf_tehdit'],
      [N, 'Kapının arkasından Yusuf’un sesi geliyor: “Ben bu kâğıdı görmedim. Kimse de görmedi. Hâkim sorsa öyle derim.”', 'k7_yusuf_tehdit'],
      [N, 'Akşam oluyor. Yokuşu çıkarken konağın önünden geçiyorsun. Kapının önünde Leyla bekliyor.']],
      next: 'h9' },

    h9: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla yırtık paçana bakıyor. “Kaz” diyorsun. Leyla bir an neden kızgın olduğunu unutuyor, sonra hatırlıyor.', 'kaz_kac'],
      ['leyla', 'Hep en son. Her şeyi en son ben öğreniyorum. Babamın kavgasını, dedemin kasasını, şimdi de Saniye Hanım’ı.'],
      ['leyla', 'Annem öldüğünde babam bana “Gelme” diye yazdı. Cenazeye bile. Bu aile kırık bir şey, onu yapıştırmaya çalışan da hep en son öğreniyor.'],
      [N, 'Elinde dedesinin mektubundan kalan yanık parça var. Kenarını parmağıyla düzeltiyor.']],
      ipucu: 'Leyla’nın kapısı açık ama sonsuza kadar açık kalmaz.',
      choices: [
        { t: '“Haklısın. Özür dilerim. Bundan sonra ilk sen öğreneceksin.”', to: 'h10', set: 'leyla_ozur', guven: { leyla: +1 } },
        { t: '“Yarın Kumru’ya gidiyorum. Saniye Hanım’ın sırrı orada.”', to: 'h10', set: 'leyla_saniye', guven: { leyla: +1 } },
        { t: '“Sana söylemek benim işim değil Leyla.”', to: 'h10', set: 'leyla_ters', guven: { leyla: -1 } }] },

    h10: { set: 'gazino', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Leyla başını omzuna dayıyor. Kapı arkanızda aralık kalıyor.', 'leyla_ozur'],
      [N, 'Leyla gözlerini kırpmadan bakıyor. “Ben de geliyorum” diyor ve içeri giriyor.', 'leyla_saniye'],
      [N, 'Leyla bir şey demeden kapıyı kapatıyor. Kilidin döndüğünü duyuyorsun.', 'leyla_ters'],
      [N, 'Gece yarısı gazinoya döndüğünde vestiyerin ışığı yanıyor. Saniye Hanım on bir numaralı kürkü bir bohçaya sarıyor; yanında küçük, eski bir valiz.'],
      [N, 'Seni görünce elleri duruyor. Kaçmıyor, saklamıyor da. Bohçanın düğümünü bir kez daha sıkıyor.'],
      ['saniye', 'Sorma evladım. Sorarsan söylerim, söylersem bir daha bu kapıdan giremem.']],
      ipucu: 'Saniye Hanım gidiyor. Nereye gittiğini biliyorsun; nasıl gideceği sana kalmış.',
      choices: [
        { t: '“Sormuyorum. Valizini ben taşıyayım, iskeleye kadar.”', to: 'h10b', set: 'saniye_tasi' },
        { t: '“Kumru’ya mı gidiyorsun Saniye Hanım?”', to: 'h10b', set: 'saniye_sor' },
        { t: 'Bir şey deme. Işığı söndürmesine yardım et ve çık.', to: 'h10b', set: 'saniye_git' }] },

    h10b: { set: 'gazino', mood: 'safak', on: ['kadir'], son: true, lines: [
      [N, 'Valizi iskeleye kadar taşıyorsun. Saniye Hanım bir motorcuya işaret ediyor, sonra valizi elinden alıyor. “Buradan sonrası benim” diyor. Motor karanlığa karışıyor.', 'saniye_tasi'],
      [N, 'Saniye Hanım sana uzun uzun bakıyor. “Akıllı çocuksun” diyor. “Ama bazı yerlere insan yalnız gider.” Işığı söndürüyor ve seni kapıya kadar geçiriyor.', 'saniye_sor'],
      [N, 'Işığı birlikte söndürüyorsunuz. Karanlıkta Saniye Hanım’ın “Sağ ol” dediğini duyuyorsun, sonra kapının çıt sesini.', 'saniye_git'],
      [N, 'Ertesi sabah dokuz. Saniye Hanım kırk bir yıldır her sabah dokuzda vestiyerde olur; bugün yok.'],
      [N, 'Tezgâhın üstünde anahtarları duruyor. On bir numaralı askı boş; kürk gitmiş.', '!k4_tespih_saniye'],
      [N, 'Tezgâhın üstünde anahtarları duruyor. On bir numaralı askıda yalnızca Hüsnü Reis’in tespihi kalmış; kürk gitmiş.', 'k4_tespih_saniye'],
      [N, 'Defterin ilk sayfası açık: “11. Mualla Hanım’ın kürkü. Emanet. Sahibi dönene kadar.” Altında bugünün tarihi ve yeni bir satır: “11. Kürk. Sahibine götürüldü.”'],
      [N, 'Şekerin kâğıdının arkasına iki kelime yazılmış: “Affet beni.” Kadir Baba arkandan bakıyor ve “Kumru” diyor.'],
      [N, 'Kâğıdın en altında küçük harflerle bir satır daha var: “Valizi taşıdın. Yetti.”', 'saniye_tasi']],
      gelecek: 'Kürk sahibine gidiyor. Kumru Ada’ya bir motor kalkacak ve Kadir Baba binemeyecek.' }
  }
};
