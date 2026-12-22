import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 10 (final): "Evet mi, Hayır mı?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (nikâh sabahı), hastane (sağlık ocağı), sokak (meydan), bahce (Kocazeytin), sonlar (bahce, iskele, vapur, resmi_daire).
// KARAKTERLER: nebahat, husnu, baris, haluk, doktor, nehir, baba, gonul, efe, turan, memur.
// Okunan önceki bayraklar: yuz_vekalet / yuz_kayit / yuz_banka / yuz_baba, rusvet_kabul, rapor_temiz / rapor_supheli, haluk_anla / haluk_kars,
//   kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, sahit_baba / sahit_gonul / sahit_sen, an_baris / an_nehir / an_aile, pasa_kacir,
//   tepsi_gonul, efe_baba_yaz, sir_sahiplen, delil_epikriz.
// Bu bölümün bayrakları: rapor_haluk / rapor_sinan / rapor_kendi (Hüsnü'nün raporu), son_* (ana karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Evet mi, Hayır mı?', on: ['husnu', 'baris', 'haluk'], lines: [
      [N, 'Nikâh sabahı. Saat yedi. Babaannenin evinde herkes uyanık, kimse uyumadı. Annen mutfakta, bir tencere dolma, bir tepsi börek. Nikâha dolma götürülür mü? Bu ailede götürülür.'],
      [N, 'Babaannen odasında. Gönül Hala ile annen gelinliği ütülüyor. Kapı kapalı. İçeriden babaannenin sesi geliyor: “Yakaya dikkat edin. Papatyaları ezmeyin. Elli dokuz yıllık o yaka.”'],
      [N, 'Avluda Hüsnü Kaptan. Takım elbisesini giymiş, lacivert, kaptan düğmeli. Kasketi elinde. Kınalı avucuna bakıyor. Gece boyunca kuyunun başında oturmuş, belli.'],
      [N, 'Ve kapının önünde iki adam. Haluk Bey ile Barış. Konuşmuyorlar. Birbirlerine bakmıyorlar. Haluk Bey’in elinde bir kâğıt. Dilekçe. Geri çekme dilekçesi mi, yoksa hâlâ aynı dilekçe mi, belli değil.'],
      [N, 'Fikret Bey saat on birde gelecek. İki rapor isteyecek. Babaanneninki var. Hüsnü’nünki yok. Haluk Bey’in dilekçesi masada durdukça, Hüsnü’nün raporu olmadan nikâh kıyılamaz.'],
      [N, 'Barış sana bakıyor. Gece avluda bir şey söyledin ya da söylemedin. Ama şu an sana bakıyor ve bir şey istiyor. “Yardım et” diyor gözleri.'],
      [N, 'Üç yol var. Haluk Bey’le konuşmak. Doktor Sinan’ı çağırmak. Ya da Hüsnü Kaptan’ı alıp sağlık ocağına götürmek, bayram üçüncü günü, nöbetçi doktora.']],
      ipucu: 'Hüsnü’nün raporu bu sabah bir şekilde masaya gelecek. Hangi yoldan geleceği, bir babayla oğlun ve bir doktorla köyün arasındaki şeyi belirler.',
      choices: [
        { t: 'Haluk Bey’in yanına git. “Dilekçeyi çekin. Babanız için değil, Barış için.”', to: 'j0b', set: 'rapor_haluk', guven: { baris: +1 } },
        { t: 'Doktor Sinan’ı ara. “Hüsnü Kaptan’a da saat çizdirin.”', to: 'j0b', set: 'rapor_sinan' },
        { t: 'Hüsnü’nün koluna gir. “Kaptan, sağlık ocağına gidiyoruz. Siz de bir saat çizin.”', to: 'j0b', set: 'rapor_kendi', guven: { nebahat: +1 } }] },

    j0b: { set: 'ev', mood: 'safak', on: ['haluk', 'baris', 'husnu', 'doktor'], lines: [
      [N, 'Haluk Bey’in karşısında duruyorsun. Söylüyorsun. Haluk Bey dilekçeye bakıyor. Sonra oğluna.', 'rapor_haluk'],
      [N, 'Haluk Bey bir süre bir şey söylemiyor. Sonra dilekçeyi ikiye yırtıyor. Dörde. Sekize. Parçaları cebine koyuyor. “Fikret Bey’i ben ararım” diyor. “Geri çekiyorum diye.” Cunda’daki kahvede ona “battım baba demek zor” demişti. Şimdi diyor.', 'haluk_anla'],
      [N, 'Haluk Bey önce sert bakıyor. Kahvede ona söylediklerin hâlâ aklında. Ama Barış babasının yanına geliyor, elini koluna koyuyor. Haluk Bey dilekçeye bakıyor, oğluna bakıyor. Sonra yırtıyor. Yavaşça. “Senin için değil” diyor sana. “Onun için.”', '!haluk_anla'],
      ['haluk', 'Baba. Özür dilerim. Evi satmayacağım. Borcu başka yerden öderim. Sen evlen. Ben de... ben de nikâhta ön sırada otururum, eğer beni istersen.', 'rapor_haluk'],
      [N, 'Hüsnü Kaptan oğluna bakıyor. Kasketini başına geçiriyor. “Ön sırada otur” diyor. “Ama kravatını gevşet. Nikâhta kravat sıkılmaz.”', 'rapor_haluk'],
      [N, 'Doktor Sinan yirmi dakikada geliyor. Elinde çantası, gözleri bu sefer yerinde. Hüsnü’ye bir kâğıt, bir kalem veriyor. “Saat çizin Kaptan. On biri on geçe.”', 'rapor_sinan'],
      [N, 'Doktor Sinan geliyor ama yüzü gergin. Telefonu iki kere çalıyor, açmıyor. Turan Amca. Sonra telefonu kapatıp cebine koyuyor. Hüsnü’ye bir kâğıt uzatıyor. “Saat çizin Kaptan.”', 'rapor_supheli'],
      [N, 'Hüsnü saati çiziyor. Bir pusula gibi. Rakamların yerine kerteriz noktaları koyuyor: kuzey, güney, doğu, batı. Akrep ve yelkovan doğru yerde. Altına bir halat çiziyor. Doktor gülüyor. Raporu yazıyor. “Bilişsel olarak tam. Ayrıca yön bulma yeteneği hekimden iyi.”', 'rapor_sinan'],
      [N, 'Hüsnü’yle sağlık ocağına yürüyorsunuz. Köy yolu, bayram sabahı, çocuklar şeker toplamaya çıkmış. Nöbetçi doktor genç, ilk görev yeri, Hüsnü’yü görünce telaşlanıyor.', 'rapor_kendi'],
      [N, 'Hüsnü saati çiziyor. Bir vapur saati, bir pusula, bir de rakamların arasına küçük bir papatya. Genç doktor raporu yazıyor. Sonra “Bu papatya ne?” diye soruyor. Hüsnü “Elli dokuz yıllık bir randevu” diyor. Doktor anlamıyor ama imzalıyor.', 'rapor_kendi'],
      [N, 'Saat dokuz buçuk. İki rapor. İkisi de temiz. Ya da biri temiz, öbürü “uzman görüşü önerilir” diyor, ama artık iki rapor da masada olacak. Fikret Bey ne der, bilinmez.'],
      [N, 'Sonra sıra kimliğe geliyor.']],
      route: [['kimlik_al', 'j1a'], ['baba_verdi', 'j1a'], ['yuz_vekalet', 'j1b'], ['yuz_kayit', 'j1b'], ['', 'j1c']] },

    j1a: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Kimlik Nehir’de. Muhtarlığın çekmecesinde, bir zarfın içinde, kilitli. Nehir zarfı çıkarıyor, babaannenin kimliğini masanın üstüne koyuyor.'],
      [N, 'Baban kimliğe bakıyor. Torpidodan çıkan, senin cebine giren, Nehir’in çekmecesinde iki gün bekleyen kimlik. Sana dönüyor.', 'kimlik_al'],
      ['baba', 'Torpidodan aldın. Biliyordum. Abim sorduğunda yüzüne baktım, anladım. Kızdım. Ama bak, şimdi burada. Abimde değil. Burada.', 'kimlik_al'],
      [N, 'Baban omzuna vuruyor. Bir kere. Sert değil. Bu sefer bir onay değil, bir affetme.', 'kimlik_al'],
      [N, 'Baban kimliğe bakıyor. Benzinlikte kendi eliyle sana verdiği kimlik. Abisine ilk “hayır”ını dediği kimlik. Gülümsüyor. “İyi ki vermişim” diyor.', 'baba_verdi'],
      [N, 'Nehir kimliği nikâh dosyasına koyuyor. Dosyayı kapatıyor. Meydana bakıyor. Kocazeytin’in altında köylüler sandalye diziyor. Turan Amca’nın adamları yok. Sandalyeleri kimse toplamıyor bu sefer.'],
      [N, 'Kırk sandalye değil. Yüz sandalye. Köyün her evi bir sandalye getirmiş. Hiçbiri aynı değil. Hasır, plastik, ahşap, bir tane de bir berber koltuğu.']],
      next: 'j1d' },

    j1b: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Kimlik babanda. Dün gece zeytinlikte abisinin titreyen elinden aldığı kimlik. Baban gece boyunca onu cebinde taşımış, yastığın altına bile koymuş.'],
      [N, 'Baban kimliği Nehir’e uzatıyor. Nehir alıyor, nikâh dosyasına koyuyor. Baban bir şey söylüyor, sesi kısık.'],
      ['baba', 'Abim sabah evden çıkmadı. Kapıyı çaldım, açmadı. Pencereden baktım. Oturuyordu, elinde annemin bir fotoğrafı. Gençlik fotoğrafı. Bakıyordu.'],
      ['nehir', 'Gelir mi nikâha?'],
      ['baba', 'Bilmiyorum. Gelirse bir sandalye ayır. Ön sırada. Gelmezse de ayır. Annem öyle ister.'],
      [N, 'Meydanda köylüler sandalye diziyor. Yüz sandalye. Köyün her evi bir sandalye getirmiş. Nehir ön sıraya bir sandalye koyuyor, üstüne bir kâğıt: “Turan.” Kâğıt rüzgârda kıpırdıyor.']],
      next: 'j1d' },

    j1c: { set: 'sokak', on: ['nehir', 'efe'], lines: [
      [N, 'Kimlik Turan Amca’da. Dün gece zeytinlikte vermedi. “Masada olacak” dedi, ya da hiçbir şey demeden gitti. Sabah evinden çıkmadı. Kapısı kilitli.'],
      [N, 'Saat on. Nehir muhtarlığın önünde, telefonla Fikret Bey’i arıyor. Kimlik olmadan nikâh kıyılamaz. Nüfus müdürlüğü bayramda kapalı. Geçici kimlik belgesi çıkarılamaz.'],
      [N, 'Sonra Efe koşarak geliyor. Elinde bir zarf. Kahverengi, buruşuk. “Muhtarlığın kapısının altındaydı” diyor nefes nefese. “Biri bırakmış. Gece.”'],
      [N, 'Zarfı açıyorsun. İçinde babaannenin kimliği. Bir de bir kâğıt parçası, kurşun kalemle, titrek bir el yazısıyla: “Anne, affet. T.”'],
      [N, 'Başka bir şey yok. Bir açıklama yok, bir itiraf yok, bir imza yok. Sadece bir kimlik ve dört kelime.'],
      [N, 'Nehir kimliği nikâh dosyasına koyuyor. Meydanda köylüler sandalye diziyor. Yüz sandalye. Nehir ön sıraya bir sandalye koyuyor, üstüne bir kâğıt: “Turan.” Kâğıt rüzgârda kıpırdıyor. Bu sandalyenin dolacağına kimse inanmıyor. Ama kimse kaldırmıyor da.']],
      next: 'j1d' },

    j1d: { set: 'sokak', on: ['efe', 'gonul', 'haluk'], lines: [
      [N, 'Saat on buçuk. Meydan bir düğün alanına dönüşmüş. Çeşmenin başında kadınlar şerbet dağıtıyor. Kahvehanenin önünde amcalar takım elbiselerini giymiş, otuz yıllık ceketler, naftalin kokulu.'],
      [N, 'Efe yayında. Telefonu bir sopaya bağlamış, yüksekten çekiyor. Yayında üç yüz bin kişi. Bir haber sitesi canlı bağlantı istemiş, Efe reddetmiş. “Bu bizim düğünümüz” demiş. Sonra yüzüne bakıp “bizim” dediğine şaşırmış.'],
      ['efe', 'Millet, düğün başlamak üzere. Babaanne gelinliğini kendisi dikti. Kaptan dede gece kuyunun başında oturdu. Kuzenim üç gündür uyumadı. Ben de. Hepimiz zombiyiz ama mutluyuz.'],
      [N, 'Kalabalığın arasından bir meleme. Uzun, tanıdık. Herkes dönüp bakıyor. Paşa. Boynunda kırmızı kurdele, zeytinlikten çıkıp gelmiş. Kocazeytin’in altına kadar yürüyor, bir sandalyenin yanına yatıyor. Kimse onu kovmuyor.', 'pasa_kacir'],
      [N, 'Kalabalığın arasından bir meleme. Paşa. Turan Amca’nın bahçesinde bağlı, kurdelesi hâlâ boynunda. Bayramın üçüncü günü, hâlâ kesilmemiş. Bıçakçı “bu koç uğursuz, internet onu seviyor” deyip gitmiş.', '!pasa_kacir'],
      [N, 'Gönül Hala ile Haluk Bey çeşmenin yanında. Haluk Bey’in kravatı gevşek. Gönül Hala onun yakasını düzeltiyor. Haluk Bey kıpırdamadan duruyor. Kına gecesindeki mum, belli, bir şey yakmış.', 'tepsi_gonul'],
      [N, 'Gönül Hala çeşmenin yanında, aynasına bakıp rimelini düzeltiyor. Haluk Bey iki metre ötede, kravatıyla uğraşıyor. İkisi göz göze geliyor. Haluk Bey “Gönül Hanım, kravatım düz mü?” diye soruyor. Gönül Hala bakıyor. “Değil” diyor. Düzeltiyor.', '!tepsi_gonul'],
      [N, 'Annen dolma tenceresini masanın kenarına koyuyor. Nikâh masasının kenarına. Fikret Bey gelince ilk işi bir dolma yemek olacak, annen bundan emin.'],
      [N, 'Baban evden çıkıyor. Kahverengi bir ceket giymiş. Eski, biraz büyük, omuzları düşük. Naftalin kokusu iki metreden geliyor. Dedenin ceketi. Babaannenin sandığından. Baban ceketin cebine elini sokuyor, bir şey çıkarıyor. Eski bir sigara paketi. Boş. Elli yıllık.'],
      [N, 'Baban paketi bir süre elinde tutuyor. Sonra geri koyuyor. Sana bakıyor. “Babam da gelsin dedi annem” diyor. “Ceketiyle.”']],
      next: 'j2' },

    j2: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], lines: [
      [N, 'Saat on bire on var. Kocazeytin’in altı. Yüz sandalye, iki yüz kişi. Ayakta kalanlar ağacın dallarına tırmanmış çocuklar, kahvehanenin önünde dikilen amcalar, pencerelerden bakan kadınlar.'],
      [N, 'Ağacın gövdesinin önünde bir masa. Üstünde beyaz bir örtü, Nehir’in annesinin çeyizinden. Masanın üstünde nikâh defteri, iki kalem, bir de bir kavanoz papatya.'],
      [N, 'Fikret Bey geliyor. Altmışlarında, gri takım elbiseli, gözlüklü. Elinde siyah bir dosya. Masaya oturuyor, dosyayı açıyor. Raporlara bakıyor. Uzun uzun. Kalabalık nefesini tutuyor.'],
      [N, 'Fikret Bey babaannenin raporunu okuyor, gülümsüyor. “Hekimine vapur çizmiş.” Hüsnü’nün raporuna bakıyor, gülümsemesi genişliyor. Dilekçelere bakıyor. Biri geri çekilmiş, Haluk Bey’in imzasıyla. Öteki de.', 'rapor_temiz'],
      [N, 'Fikret Bey babaannenin raporunu okuyor. “Uzman görüşü önerilir.” Kaşlarını kaldırıyor. Sonra Hüsnü’nün raporuna bakıyor. Sonra kalabalığa. Sonra babaanneye. Uzun uzun. “Hanımefendi” diyor. “Bugün günlerden ne?” Babaannen “Cuma” diyor. “Hüsnü namaza gidecek. Nikâhı çabuk kıyın.” Fikret Bey gülüyor. Dosyayı kapatıyor.', 'rapor_supheli'],
      [N, 'Ve gelin geliyor.'],
      [N, 'Babaannen evden çıkıyor. Kolunda baban. Beyaz değil, krem rengi bir gelinlik. Kendi dikmiş. Yakasında küçük, işlemeli papatyalar. Elli dokuz yıl önceki yakanın aynısı. Başında kırmızı duvak, kına gecesinden kalma. Elinde bir demet papatya.'],
      [N, 'Köy ayağa kalkıyor. Kimse alkışlamıyor ilk anda. Sadece bakıyorlar. Yetmiş dokuz yaşında bir gelin. Toprak yolda, bir oğlun kolunda, altı yüz yaşında bir ağaca doğru yürüyor.'],
      [N, 'Hüsnü masanın yanında duruyor. Babaannen yaklaştıkça kasketini çıkarıyor, göğsüne bastırıyor. Gözleri yaşlı. Seksen bir yaşında bir kaptan, ağlamaktan utanmıyor.'],
      [N, 'Baban annesinin elini Hüsnü’nün eline koyuyor. Bir şey söylemiyor. Sadece başını sallıyor. Hüsnü de başını sallıyor. İki adam, bir anlaşma.'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta baban oturuyor, şahit sandalyesinde.', 'sahit_baba'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta Gönül Hala, rimeli yine akmış, ama bu sefer mutluluktan.', 'sahit_gonul'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta sen. Facebook’u açan, kimliği taşıyan, bilmeceleri çözen. Babaannen sana bakıp göz kırpıyor.', 'sahit_sen'],
      [N, 'Ve ön sıranın en ucunda, üstünde “Turan” yazan sandalye. Rüzgâr kâğıdı kıpırdatıyor.']],
      route: [['yuz_vekalet', 'j3t'], ['yuz_kayit', 'j3t'], ['', 'j3']] },

    j3t: { set: 'bahce', on: ['nebahat', 'husnu', 'turan', 'memur'], lines: [
      [N, 'Fikret Bey defteri açarken kalabalığın arkasından bir hareket. İnsanlar kenara çekiliyor. Biri geliyor. Ağır adımlarla, başı önde.'],
      [N, 'Turan Amca. Takım elbisesi yok. Bir gömlek, bir pantolon. Bıyığı düzeltilmemiş. Gözleri kırmızı. Elinde bir şey yok. Ne zeytinyağı, ne gülümseme.'],
      [N, 'Köy susuyor. Herkes biliyor artık. Köyde haber çabuk yayılır. Turan Amca ön sıranın ucundaki sandalyeye bakıyor. Adının yazdığı kâğıda. Sonra annesine.'],
      [N, 'Babaannen Turan Amca’ya bakıyor. Uzun uzun. Sonra başıyla sandalyeyi gösteriyor. “Otur” diyor. Sadece bu. Turan Amca oturuyor. Başını ellerinin arasına alıyor.'],
      [N, 'Fikret Bey boğazını temizliyor. Defteri açıyor. Gözlüğünü burnunun ucuna indiriyor.'],
      [N, 'Bir an. Kalabalık nefesini tutmuş. Babaannen Hüsnü’nün elini tutuyor. Sonra sana bakıyor. Bir şey bekliyor. Bu son sahnede senin nerede duracağını.']],
      ipucu: 'Elli dokuz yıllık bir hikâye bitiyor. Senin hikâyen ise şimdi başlıyor. Kimin yanında duracağına, nereye gideceğine sen karar ver.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'e_zeytin', set: 'son_zeytin' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'e_kaptan', set: 'son_kaptan', if: 'baris>=4' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'e_muhur', set: 'son_muhur', if: 'nehir>=4' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'e_midilli', set: 'son_midilli', if: 'nebahat>=4' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir. Bütün Türkiye görsün.', to: 'e_canli', set: 'son_canli', if: 'efe>=4' }] },

    j3: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], lines: [
      [N, 'Fikret Bey defteri açıyor. Turan Amca gelmiyor. Sandalye boş. Kâğıt rüzgârda kıpırdıyor. Babaannen bir kere o tarafa bakıyor. Sonra bakmıyor.'],
      [N, 'Zeytinliğin kâğıtları hâlâ karışık. Vekâletname hâlâ geçerli görünüyor. Bir hastane kaydı, bir kâtibin hafızası, bir banka zarfı var. Ama bir itiraf yok. Bir dava gerekecek. Belki yıllar.'],
      [N, 'Ama bunlar bugünün işi değil. Bugün bir nikâh var. Babaannen Hüsnü’nün elini tutuyor. Sonra sana bakıyor. Bir şey bekliyor. Bu son sahnede senin nerede duracağını.'],
      [N, 'Telefonun cebinde titriyor. Turan Amca’dan bir mesaj: “Noterdeyim. On birde. Kâğıtlar hazır. Gelmezsen anlaşma bozulur.”', 'rusvet_kabul']],
      ipucu: 'Elli dokuz yıllık bir hikâye bitiyor. Senin hikâyen ise şimdi başlıyor. Kimin yanında duracağına, nereye gideceğine sen karar ver.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'e_bos_sandalye', set: 'son_bos' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'e_kaptan', set: 'son_kaptan', if: 'baris>=4' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'e_muhur', set: 'son_muhur', if: 'nehir>=4' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'e_midilli', set: 'son_midilli', if: 'nebahat>=4' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir. Bütün Türkiye görsün.', to: 'e_canli', set: 'son_canli', if: 'efe>=4' },
        { t: 'Sessizce kalabalıktan çık. Pikaba bin. Edremit’e, nöbetçi notere.', to: 'e_bayram_bitti', set: 'son_bitti', if: 'rusvet_kabul' }] },

    ...sonlar
  }
};
