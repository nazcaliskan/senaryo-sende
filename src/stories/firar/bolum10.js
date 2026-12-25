import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Babaanne Firarda · Bölüm 10 (final): "Evet mi, Hayır mı?"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Nikâh sabahı: Hüsnü'nün raporu, kimlik, Bozkurt gelin arabası, Kocazeytin'in altında tören.
// Mekânlar: ev (safak), sokak (meydan), bahce (Kocazeytin); sonlar: bahce, iskele, vapur, resmi_daire.
// Büyük kararlar: k10_rapor_haluk / k10_rapor_kendi / k10_rapor_sinan (j0), k10_son_* (j3 / j3t; yalnızca açılmış sonlar).
// Hangi son açılır: e_zeytin (turan_itiraf), e_bos_sandalye (itiraf yok), e_kaptan (k9_an_baris), e_muhur (k9_an_nehir),
//   e_midilli (gizli kacis>=4), e_canli (efe>=4), e_bayram_bitti (k8_rusvet_kabul, itiraf yok), e_hayir (gizli vasi>=4).

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Zeytinlikte Turan Amca her şeyi itiraf etti: kayınvalidesi, koyu gözlük, vekâletname.', 'turan_itiraf'],
    ['Zeytinlikte Turan Amca hiçbir şeyi kabul etmedi ve karanlıkta kayboldu.', '!turan_itiraf'],
    ['Kına gecesinde ceviz ağacının altında Barış’ın yanına oturdun.', 'k9_an_baris'],
    ['Kına gecesinde Nehir’e “Gitme” dedin.', 'k9_an_nehir'],
    ['Kına gecesini babaannenin yanında geçirdin.', 'k9_an_aile'],
    ['Haluk Bey’in unuttuğu dilekçe yüzünden Hüsnü Kaptan’ın da rapora ihtiyacı var.']],
  gorevler: [
    { id: 'r10_nikah', ad: 'Evet mi, hayır mı?', alt: 'Saat on birde Kocazeytin’in altında nikâh var. Rapor, kimlik, gelin arabası: hepsi yetişmeli.',
      adimlar: [{ id: 'rapor', ad: 'Kaptanın raporunu çöz' }, { id: 'cam', ad: 'Gelin arabasını süsle' }, { id: 'toren', ad: 'Tören kâğıdını toparla' }], gerek: 2,
      odul: { set: 'r10_nikah_tam', not: 'Nikâh hazır · kimse senin yerine karar vermedi.' } }],
  nodes: {
    g10soguk: { set: 'bahce', soguk: true, lines: [
      [N, 'Kocazeytin’in altında yüz sandalye var, gelen iki yüz kişi.'],
      [N, 'Gri bir minibüs öksürerek yaklaşıyor. Camında tebeşirle bir yazı, kaputunda kurdeleler.'],
      [N, 'Ön koltukta bir gelin emniyet kemerini çözmüyor. “Bir dakika” diyor. “Elli dokuz yıl bekledim.”']],
      next: 'j0' },

    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Evet mi, Hayır mı?', on: ['husnu', 'baris', 'haluk'], soru: 'Hüsnü Kaptan’ın raporunu nasıl çözeceksin?', lines: [
      [N, 'Nikâh sabahı saat yedi. Babaannenin evinde herkes ayakta; annen dolma sarıyor, Gönül Hala gelinliğin eteğini ütülüyor.'],
      [N, 'Hüsnü sedirde oturmuş, kasketini dizine koymuş. Kınalı avucunu açıp kapatıyor.'],
      ['haluk', 'Dilekçeyi geri çekmek için Fikret Bey’i aradım. “Yazılı olmalı, bayramda kurum kapalı” diyor. Ancak bir rapor çözer.'],
      ['baris', 'Dedem bunu duyunca hiçbir şey demedi. Sadece kasketini taktı.'],
      [N, 'Saat on birde Fikret Bey gelecek. Hüsnü’nün raporu yoksa nikâh kıyılmayacak.'],
      ['husnu', 'Ben o ağacın altında olacağım. Bunu söylemiştim.']],
      ipucu: 'Hüsnü’nün raporu üç yoldan çözülür. Hangisini seçtiğin, ağacın altında kimin yanında kimin oturacağını değiştirir.',
      choices: [
        { t: 'Haluk Bey’e git: “Dilekçeyi kendiniz geri çekin. Babanız için değil, Barış için.”', to: 'j0b', set: 'k10_rapor_haluk', guven: { baris: +1 }, adim: 'r10_nikah.rapor',
          buyuk: 'Haluk Bey’i dilekçesini kendi ağzıyla geri çekmeye ikna ettin.' },
        { t: 'Hüsnü’nün koluna gir: “Kaptan, sağlık ocağına gidiyoruz. Bir saat de siz çizeceksiniz.”', to: 'j0b', set: 'k10_rapor_kendi', guven: { nebahat: +1, kacis: +1 }, adim: 'r10_nikah.rapor',
          buyuk: 'Hüsnü Kaptan’ı nikâh sabahı saat çizmeye götürdün.' },
        { t: 'Doktor Sinan’ı ara: “Buraya gelin, kaptanı evde muayene edin.”', to: 'j0b', set: 'k10_rapor_sinan', guven: { vasi: +1 }, adim: 'r10_nikah.rapor',
          buyuk: 'Doktor Sinan’ı nikâh evine çağırdın.' }] },

    j0b: { set: 'ev', mood: 'safak', on: ['haluk', 'baris', 'husnu', 'doktor'], lines: [
      [N, 'Haluk Bey telefonu açıyor, hoparlöre alıyor. Bütün ev dinlerken Fikret Bey’e konuşuyor; sesi bir kez bile titremiyor.', 'k10_rapor_haluk'],
      ['haluk', 'Fikret Bey, babamın aklı benden yerinde. Dilekçeyi ben verdim, ben çekiyorum. Bu sabah kendi elimle yazıp getireceğim.', 'k10_rapor_haluk'],
      [N, 'Barış babasına bakıyor. Haluk Bey telefonu kapatınca oğlu ona sarılıyor; Haluk Bey ne yapacağını bilemeden ellerini oğlunun sırtına koyuyor.', 'k10_rapor_haluk'],
      [N, 'Sağlık ocağında Hüsnü saati tek hamlede çiziyor. Altına bir de vapur çiziyor; babaanneninkinin aynısı.', 'k10_rapor_kendi'],
      ['husnu', 'Nebo vapur çizdiyse ben de çizerim. Aynı vapur. Bacası iki tane.', 'k10_rapor_kendi'],
      [N, 'Doktor Sinan yarım saatte geliyor, çantasıyla. Hüsnü’yü sedirde muayene ediyor; tansiyon, şeker, iki soru.', 'k10_rapor_sinan'],
      ['doktor', 'Kaptan, bugün günlerden ne?', 'k10_rapor_sinan'],
      ['husnu', 'Bugün elli dokuz yılın son günü doktor.', 'k10_rapor_sinan'],
      [N, 'Doktor Sinan babaannenin raporunu da çantasından çıkarıyor. “Dün yazamadım” diyor. “Bu sabah yazdım. Turan’a sormadan.”', 'rapor_supheli'],
      [N, 'Rapor masada. Şimdi sırada kimlik var.']],
      route: [['k5_kimlik_al', 'j1a'], ['baba_verdi', 'j1a'], ['', 'j1c']] },

    j1a: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Muhtarlıkta Nehir zinciri boynundan çıkarıp çekmeceyi açıyor. Babaannenin kimliği zarfın içinde, olduğu gibi duruyor.'],
      ['nehir', 'Dört gündür bu çekmeceye her saat baktım. Kimse dokunmadı, ben bile.'],
      [N, 'Baban zarfı alıp fotoğrafa bakıyor. Yirmi yıl önceki annesi.', 'k5_kimlik_al'],
      ['baba', 'Torpidodan aldın değil mi? Benzinlikte. Uyuyor sandın.', 'k5_kimlik_al'],
      ['baba', 'Uyumuyordum. Gözüm kapalıydı ama uyumuyordum.', 'k5_kimlik_al'],
      [N, 'Baban zarfı Nehir’e geri veriyor. “Siz verin” diyor. “Ben verdim zaten bir kere.”', 'baba_verdi'],
      [N, 'Meydanda Efe Bozkurt’un etrafında dönüyor; minibüs kurdelelerle sarılmış, camı boş.']],
      next: 'j1g' },

    j1c: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Muhtarlıkta Nehir masanın başında bekliyor. Kimlik yok. Saat dokuzu geçiyor.'],
      ['nehir', 'Kimlik olmadan Fikret Bey defteri açmaz. Otuz yıllık memur, usulden şaşmaz.'],
      [N, 'Kapı açılıyor. Baban içeri giriyor; elinde Bozkurt’un anahtarlığı, anahtarlığın ucunda torpidonun küçük anahtarı.'],
      ['baba', 'Kırk yıldır bütün kimlikleri ben taşıdım. Bugün bunu da ben taşıyacağım.'],
      [N, 'Baban plastik dosyadan annesinin kimliğini çıkarıp masaya koyuyor. Bir an elini üstünde tutuyor, sonra çekiyor.'],
      ['baba', 'Bunu bana kimse sormadı. Kendim getirdim. Yazın bunu bir yere.', 'k5_kimlik_birak'],
      ['baba', 'Benzinlikte bana sordun. Ben “sonra” dedim. Sonra bugünmüş.', 'kimlik_babada'],
      [N, 'Meydanda Efe Bozkurt’un etrafında dönüyor; minibüs kurdelelerle sarılmış, camı boş.']],
      next: 'j1g' },

    j1g: { set: 'sokak', on: ['baba', 'efe', 'anne'], lines: [
      [N, 'Bozkurt meydanın ortasında, kaputunda kırmızı ve beyaz kurdeleler. Halı hâlâ bagajda; annen çıkarmaya kıyamamış.'],
      ['efe', 'Gelin arabası oldu Bozkurt. Kırk bin kişi izliyor. Babam da.', 'g7_efe_aradi'],
      ['efe', 'Gelin arabası oldu Bozkurt. Kırk bin kişi izliyor.', '!g7_efe_aradi'],
      ['anne', 'Necati, motor ışığı yanıyor yine.'],
      ['baba', 'O ışık süs Sevda. İki yıldır süs.'],
      [N, 'Baban arka camın önünde duruyor, ceplerini yokluyor. Cam boş; bir şey asılması gerekiyor.']],
      next: 'g10kanit' },

    g10kanit: { set: 'sokak', on: ['baba'], lines: [
      ['baba', 'Bozkurt hazır. Ama camı boş. Bir şey as. Bir haftadır senin araban.'],
      [N, 'Ceplerinde, cüzdanında bu bayramın bütün kâğıtları duruyor.']],
      ipucu: 'Bu hikâye bir camda başladı. Bir de babaannen bu sabah sana on dokuz yaşındaki hâlini verdi.',
      oyun: { tur: 'kanit', kim: 'baba', soru: 'Gelin arabasının camına ne asıyorsun?', esyalar: [
        { id: 'not', ad: 'Camdaki ilk not', t: 'Bereket Tesisleri’nde camda bulduğun not: “Evleniyorum. Aramayın.” Cüzdanında katlı.', sonuc: 'dogru', tepki: 'Baban notu camın içine yapıştırıyor. “Bu sefer herkes aradı” diyor.' },
        { id: 'foto', ad: 'Babaannenin 1965 fotoğrafı', t: 'Babaannen bu sabah gelinliği giyerken eline tutuşturdu. On dokuz yaşında bir kız, iskelede.', sonuc: 'dogru', tepki: 'Baban fotoğrafı camın köşesine sıkıştırıyor. On dokuz yaşında bir kız, yetmiş dokuzundaki düğününe gidiyor.' },
        { id: 'makbuz', ad: 'Ehliyet cezası makbuzu', t: 'Babanın. Bu yolculuk onun yüzünden senin direksiyonunda başladı.', sonuc: 'komik', tepki: 'Baban makbuzu buruşturup cebine koyuyor. “Bugün değil” diyor.' },
        { id: 'kurdele', ad: 'Bir kurdele daha', t: 'Kırmızı. Paşa’nınkinden artmış.', sonuc: 'yanlis', tepki: 'Bozkurt zaten kurdeleden görünmüyor. Baban “Yeter” diyor.' }] },
      choices: [
        { t: 'Gelin arabasının camı süslendi.', to: 'j1h', sonuc: 'dogru', set: 'g10_cam_tamam', adim: 'r10_nikah.cam' },
        { t: 'Cam tebeşire kaldı.', to: 'j1h', set: 'g10_cam_bos' }] },

    j1h: { set: 'sokak', on: ['efe', 'gonul', 'memur'], lines: [
      [N, 'Baban camın önüne geçip bir adım geri çekiliyor. Bıyığını sıvazlıyor; uzun uzun bakıyor.', 'g10_cam_tamam'],
      [N, 'Camda Efe’nin tebeşirle yazdığı “Gelin geliyor” kalıyor. Yazının “i”si kaymış ama kimse düzeltmiyor.', 'g10_cam_bos'],
      [N, 'Belediyenin beyaz aracı meydana yanaşıyor. İnen adam gri takım elbiseli, elinde siyah bir defter: Fikret Bey.'],
      ['memur', 'Raporlar, kimlikler, şahitler. Bir de gelin. Gelin nerede?'],
      ['gonul', 'Gelin evde. Bozkurt’la gelecek. Torunu getirecek.'],
      [N, 'Herkes sana bakıyor. Bozkurt’un anahtarı avucunda.']],
      next: 'j1i' },

    j1i: { set: 'sokak', on: ['nebahat', 'baba'], soru: 'Bozkurt Kocazeytin’in önünde duruyor. Ne yapacaksın?', lines: [
      [N, 'Babaannen evin kapısından çıkıyor. Fildişi gelinliğin yakası yüksükle dikilmiş, başında kırmızı duvak.', 'g6_yuksuk'],
      [N, 'Babaannen evin kapısından çıkıyor. Fildişi gelinliğin yakası bantlı bir parmakla dikilmiş, başında kırmızı duvak.', 'g6_yuksuksuz'],
      [N, 'Ön koltuğa oturuyor. Kemerini takıyor. Direksiyon sende; meydandan Kocazeytin’e beş yüz metre var.'],
      ['nebahat', 'Feribotta sana bir şey sormuştum. Kızmayacağına söz vermiştin. Kızmadın.', 'k1_soz_asla'],
      ['nebahat', 'Feribotta “önce söyle” demiştin. Söyledim işte. Şimdi görüyorsun.', 'k1_soz_ne'],
      [N, 'Kocazeytin’in önüne varıyorsun. İki yüz kişi ayağa kalkıyor. Babaannen kemerini çözmüyor.'],
      ['nebahat', 'Bir dakika. Elli dokuz yıl bekledim.']],
      ipucu: 'Bu bir dakikayı nasıl geçirdiğin, babaannenin aklında bu yolculuğun son sahnesi olarak kalacak.',
      sure: 10,
      choices: [
        { t: 'Kornaya bas. İki kere, kısa kısa. Köy duysun.', to: 'g10sira', set: 'bozkurt_korna', guven: { efe: +1 } },
        { t: 'Babaannenin elini tut. Bir dakika, birlikte.', to: 'g10sira', set: 'bozkurt_el', guven: { nebahat: +1 } },
        { t: 'Bir şey yapma. Motoru rölantide bırak, bekle.', to: 'g10sira', set: 'bozkurt_bekle', varsayilan: true }] },

    g10sira: { set: 'bahce', on: ['memur'], lines: [
      [N, 'O bir dakikada Kocazeytin’in altında rüzgâr çıkıyor. Fikret Bey’in tören kâğıdı masadan uçup sandalyelerin arasına dağılıyor.'],
      ['memur', 'Sırasını unuttum demeyeyim, otuz yıllık memurum. Ama bir yardım edin.']],
      ipucu: 'Kimliksiz nikâh olmaz. Şahitler yerini almadan soru sorulmaz. “Evet”ten önce imza atılmaz. Aile cüzdanı en son verilir, hep geline.',
      oyun: { tur: 'sira', soru: 'Tören kâğıdını sıraya koy.', hata: 2,
        kartlar: ['Kimlikler kontrol edilir', 'Şahitler yerini alır', 'Gelin ve damada sorulur', 'Gelin, damat ve şahitler imzalar', 'Aile cüzdanı geline verilir'],
        sonucMetni: { dogru: 'Beş satır. Fikret Bey kâğıdı bir kavanozun altına sıkıştırıyor. Rüzgâr bu sefer kaldıramıyor.', yanlis: 'Cüzdanı başa koydun. Fikret Bey gülüyor: “Önce evlensinler, sonra cüzdan.”' } },
      choices: [
        { t: 'Tören kâğıdı sıralandı.', to: 'j2', sonuc: 'dogru', set: 'g10_toren_tam', adim: 'r10_nikah.toren' },
        { t: 'Kâğıt karışık kaldı.', to: 'j2', set: 'g10_toren_karisik' }] },

    j2: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], lines: [
      [N, 'Kornaya iki kez basıyorsun. Bütün köy gülüyor; babaannen kemerini çözüp kapıyı kendisi açıyor.', 'bozkurt_korna'],
      [N, 'Babaannenin elini tutuyorsun. Bir dakika geçiyor. Sonra elini çekip kemerini çözüyor: “Tamam. Gidiyorum.”', 'bozkurt_el'],
      [N, 'Motor rölantide homurdanıyor. Bir dakika sonra babaannen kemerini çözüyor ve sana bakmadan iniyor.', 'bozkurt_bekle'],
      [N, 'Babaannen Bozkurt’tan iniyor. Hüsnü Kocazeytin’in altında, kasketi elinde, onu bekliyor.'],
      [N, 'Ön sırada bir sandalye boş duruyor. Üstünde Nehir’in el yazısıyla bir kâğıt var: “Turan.”'],
      [N, 'Paşa zeytinlikten inmiş, kurdelesiz, sandalyelerin arasında dolaşıyor. Kimse onu kovmuyor.', 'k7_pasa_kacir'],
      [N, 'Babaannen kalabalığa bakıyor; Gönül’e, Turan’ın boş sandalyesine, sana. Yüzünde bir an tereddüt geçiyor.', 'vasi>=4'],
      ['memur', 'Buyurun. Gelin ve damat masaya. Şahitler yerini alsın.']],
      route: [['turan_itiraf', 'j3t'], ['', 'j3']] },

    j3t: { set: 'bahce', on: ['nebahat', 'husnu', 'turan', 'memur'], soru: 'Bu nikâh nasıl bitecek?', lines: [
      [N, 'Turan Amca kalabalığın en arkasında duruyor. Takım elbise yok, kravat yok; yalnızca bir gömlek. Gözleri annesinde.'],
      [N, 'Babaannen onu görüyor. Bir saniye bakıyor, sonra başını Fikret Bey’e çeviriyor.'],
      [N, 'Fikret Bey defteri açıyor. “Nebahat Hanım, Hüsnü Bey’i eş olarak kabul ediyor musunuz?”'],
      [N, 'Buraya kadar verdiğin her karar bu ağacın altında bir kapı açtı ya da kapattı.'],
      [N, 'Kimse senin yerine karar vermedi.', 'r10_nikah_tam']],
      ipucu: 'Bu bayram kimin yanında durduysan, o kapı bugün açık.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'ep_zeytin', set: 'k10_son_zeytin',
          buyuk: 'Babaannenin “evet”ini şahitlerin arkasından dinledin.' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'ep_kaptan', set: 'k10_son_kaptan', if: 'k9_an_baris',
          buyuk: 'Nikâhın ortasında Barış’ın yanına geçtin.' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'ep_muhur', set: 'k10_son_muhur', if: 'k9_an_nehir',
          buyuk: 'Nikâhın ortasında Nehir’in yanına geçtin.' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'ep_midilli', set: 'k10_son_midilli', if: 'kacis>=4',
          buyuk: 'Babaannen sana bir bilet uzattı ve sen aldın.' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir.', to: 'ep_canli', set: 'k10_son_canli', if: 'efe>=4',
          buyuk: 'Nikâhı Efe’yle birlikte bütün Türkiye’ye yayınladın.' },
        { t: 'Babaannenin tereddüdünü gör. Ona bir şey söyle.', to: 'ep_hayir', set: 'k10_son_hayir', if: 'vasi>=4',
          buyuk: 'Babaannenin yüzündeki tereddüdü gördün ve ona bir şey söyledin.' }] },

    j3: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], soru: 'Bu nikâh nasıl bitecek?', lines: [
      [N, 'Turan Amca gelmedi. Ön sıradaki sandalye boş; kâğıt rüzgârda bir kalkıp bir iniyor.'],
      [N, 'Babaannen o sandalyeye bir kez bakıyor, sonra başını Fikret Bey’e çeviriyor.'],
      [N, 'Fikret Bey defteri açıyor. “Nebahat Hanım, Hüsnü Bey’i eş olarak kabul ediyor musunuz?”'],
      [N, 'Buraya kadar verdiğin her karar bu ağacın altında bir kapı açtı ya da kapattı.'],
      [N, 'Kimse senin yerine karar vermedi.', 'r10_nikah_tam']],
      ipucu: 'Bu bayram kimin yanında durduysan, o kapı bugün açık.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'ep_bos_sandalye', set: 'k10_son_bos',
          buyuk: 'Babaannenin “evet”ini boş bir sandalyenin yanından dinledin.' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'ep_kaptan', set: 'k10_son_kaptan', if: 'k9_an_baris',
          buyuk: 'Nikâhın ortasında Barış’ın yanına geçtin.' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'ep_muhur', set: 'k10_son_muhur', if: 'k9_an_nehir',
          buyuk: 'Nikâhın ortasında Nehir’in yanına geçtin.' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'ep_midilli', set: 'k10_son_midilli', if: 'kacis>=4',
          buyuk: 'Babaannen sana bir bilet uzattı ve sen aldın.' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir.', to: 'ep_canli', set: 'k10_son_canli', if: 'efe>=4',
          buyuk: 'Nikâhı Efe’yle birlikte bütün Türkiye’ye yayınladın.' },
        { t: 'Sessizce kalabalıktan çık. Pikaba bin. Edremit’e, nöbetçi notere.', to: 'ep_bayram_bitti', set: 'k10_son_bitti', if: 'k8_rusvet_kabul',
          buyuk: 'Nikâh saatinde Edremit’e, Turan Amca’nın masasına gittin.' },
        { t: 'Babaannenin tereddüdünü gör. Ona bir şey söyle.', to: 'ep_hayir', set: 'k10_son_hayir', if: 'vasi>=4',
          buyuk: 'Babaannenin yüzündeki tereddüdü gördün ve ona bir şey söyledin.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler (her son için en az üç koşullu satır)
    ep_zeytin: { set: 'bahce', on: ['nebahat', 'husnu', 'baba'], lines: [
      [N, 'Babaannen bir saniye bile beklemiyor. “Elli dokuz yıldır ediyorum” diyor.'],
      [N, 'Zeytinlikte Turan Amca’nın karşısına kâtibin notuyla çıkmıştın. O kâğıt bugün bu ağacın altında bir oğlu getirdi.', 'k9_yuz_belge'],
      [N, 'Turan Amca’ya kendi sesini dinletmiştin. Noterin önünde elini sıkarken telefonun kayıttaydı.', 'k9_yuz_kayit'],
      [N, 'Yüzleşmeyi babana bırakmıştın. Baban abisinin yanına toprağa oturmuştu.', 'k9_yuz_baba'],
      [N, 'Noterin önünde Turan Amca’nın elini sıkmamıştın.', 'k8_rusvet_red'],
      [N, 'İhtarnameyi hemen babaannene götürmüştün. Babaannen o zarfı bugün de önlüğünün cebinde taşıyor.', 'k7_zarf_ver'],
      [N, 'Feribotta ona kızmayacağına söz vermiştin. Bugün kızmadığın için buradasın.', 'k1_soz_asla']],
      next: 'e_zeytin' },

    ep_bos_sandalye: { set: 'bahce', on: ['nebahat', 'husnu', 'baba'], lines: [
      [N, 'Babaannen “Evet” diyor. Köy alkışlıyor. Ön sıradaki sandalye boş kalıyor.'],
      [N, 'Zeytinlikte Turan Amca’yla yüzleşmemiştin. Rakı bardağını alıp oturmuştun.', 'k9_yuz_sus'],
      [N, 'Yüzleşmeyi babana bırakmıştın. Baban konuştu ama abisi dinlemedi.', 'k9_yuz_baba'],
      [N, 'İhtarnameyi cebinde saklamıştın. Doğru anı bekledin; o an gelmedi.', 'k7_zarf_sakla'],
      [N, 'Gönül Hala’nın Turan Amca’yı aramasına izin vermiştin. Turan Amca o günden beri hep bir adım öndeydi.', 'k4_turan_birak'],
      [N, 'Muayeneye babaannenin yanında sen girmiştin. Saatin altındaki vapuru ilk sen gördün.', 'k8_refakat_sen']],
      next: 'e_bos_sandalye' },

    ep_kaptan: { set: 'iskele', on: ['baris'], lines: [
      [N, 'Barış’ın yanına geçiyorsun. Kınalı avucunu açıyor; iki halka yine üst üste geliyor.'],
      [N, 'Kına gecesinde ceviz ağacının altına onun yanına oturmuştun.', 'k9_an_baris'],
      [N, 'Tesiste ona “Dedeni hırsız gibi aratma” demiştin. Dedesini o gün kimse aramadı.', 'k2_sikayet_etme'],
      [N, 'Tesiste ona dedesini şikâyet etmesini söylemiştin. Barış o tutanağın kopyasını bu sabah yırttı.', 'k2_sikayet_et'],
      [N, 'Bilmeceyi bir tek onunla paylaşmıştın. Susurluk’ta “tuvalet” deyip sapmıştınız.', 'k2_bilmece_baris'],
      [N, 'Haluk Bey’i dilekçesini geri çekmeye sen ikna etmiştin. Barış babasına ilk kez sarıldı.', 'k10_rapor_haluk'],
      [N, 'Muayeneye dedesini sen sokmuştun. Kaptan ondan beri “torunum” diyor sana.', 'k8_refakat_husnu']],
      next: 'e_kaptan' },

    ep_muhur: { set: 'bahce', on: ['nehir'], lines: [
      [N, 'Nehir’in yanına geçiyorsun. Mührü çantasından çıkarıyor; elleri ilk kez titriyor.'],
      [N, 'Kına gecesinde ona “Gitme” demiştin. Gitmedi.', 'k9_an_nehir'],
      [N, 'Cunda’da ona kimliği getireceğine söz vermiştin.', 'k4_nehir_evet'],
      [N, 'Cunda’da ona kimliği getirmeyeceğini söylemiştin. Nehir yine de bu bayram seni hep yanında istedi.', 'k4_nehir_hayir'],
      [N, 'Kahvehanenin arka kapısında duyduklarını ona yazmıştın. Vekâletnameyi birlikte bulmuştunuz.', 'k6_kayit_nehir'],
      [N, 'Kooperatifin kapısında elini bırakmamıştın.', 'nehir_yakin'],
      [N, 'Pikabın içinde “Belki dönmem” demiştin. Nehir o cümleyi unutmadı.', 'nehir_donmem']],
      next: 'e_muhur' },

    ep_midilli: { set: 'vapur', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannen kulağına eğiliyor. “Üç bilet” diyor. “Biri senin. Bu sefer kaçışın şoförü sen ol.”'],
      [N, 'Feribotta ona ne yaparsa yapsın kızmayacağına söz vermiştin.', 'k1_soz_asla'],
      [N, 'Motelin bahçesinde ona yirmi dört saat vermiştin. O gün bir sırrı bir gün daha taşımıştın.', 'k3_pazarlik_saat'],
      [N, 'Benzinlikte kimliğini babana sormadan almıştın.', 'k5_kimlik_al'],
      [N, 'Babana işten ayrılmak istediğini söylemiştin. Taslaklardaki mektup bugün gidecek.', 'k5_is_itiraf'],
      [N, 'Paşa’ya kapıyı açmıştın. Bu bayramda kaçan tek koç oydu; tek kaçak değil.', 'k7_pasa_kacir'],
      [N, 'Nikâh sabahı kaptanı saat çizmeye götürmüştün. İki vapur aynı kâğıtta.', 'k10_rapor_kendi']],
      next: 'e_midilli' },

    ep_canli: { set: 'bahce', on: ['efe', 'nebahat'], lines: [
      [N, 'Efe’nin telefonunu alıyorsun. Kamera babaannene dönüyor; yayında bir anda iki yüz bin kişi var.'],
      [N, 'İlk sabah sahil yolunda Efe’nin yayınına izin vermiştin.', 'yayin_izin'],
      [N, 'Efe’ye babasına bir gün yazmasını söylemiştin. Bu sabah babası yayında.', 'efe_baba_yaz'],
      [N, 'Efe babasını bayram günü aramıştı. Üç dakika sürmüştü.', 'g7_efe_aradi'],
      [N, 'Paşa önünden geçerken donup kalıp onu kaydetmiştin. O video milyonlarca kez izlendi.', 'k7_pasa_cek'],
      [N, 'Efe’ye “Aşk nasıl bir şey?” sorusunun cevabını göstermiştin.', 'g9_ask_cevap'],
      [N, 'Kornaya iki kez basmıştın. Yayının başlığı o kornadan geliyor.', 'bozkurt_korna']],
      next: 'e_canli' },

    ep_bayram_bitti: { set: 'resmi_daire', on: ['turan'], lines: [
      [N, 'Kalabalıktan sessizce çıkıyorsun. Pikabın anahtarı kontakta.'],
      [N, 'Noterin önünde Turan Amca’nın elini gerçekten sıkmıştın. Yetmiş ağaç, iki ton zeytin.', 'k8_rusvet_kabul'],
      [N, 'Zeytinlikte onunla yüzleşmemiştin.', 'k9_yuz_sus'],
      [N, 'Gönül Hala’nın Turan Amca’yı aramasına izin vermiştin.', 'k4_turan_birak'],
      [N, 'Babaannene ne yaparsa yapsın kızmayacağına söz vermiştin. O sözü bugün başka bir şeyle bozuyorsun.', 'k1_soz_asla'],
      [N, 'Torpidoya dokunmamıştın. Bugün başka bir torpidoya, başka bir kâğıda dokunacaksın.', 'k5_kimlik_birak']],
      next: 'e_bayram_bitti' },

    ep_hayir: { set: 'bahce', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannenin yanına gidiyorsun. Ne diyeceğini bilmeden “Emin misin?” diyorsun. Babaannen sana uzun uzun bakıyor.'],
      [N, 'Gönül Hala’ya babaannenin muayene edilmesi gerektiğini söylemiştin.', 'k3_vasi_destek'],
      [N, 'Babaannenin istediği yirmi dört saati vermemiştin.', 'k3_pazarlik_ara'],
      [N, 'Bilmecesini bütün aileye göstermiştin.', 'k2_bilmece_aile'],
      [N, 'Barış’a dedesini şikâyet etmesini söylemiştin.', 'k2_sikayet_et'],
      [N, 'Sofrada muayene konuşulurken susmuştun.', 'k6_muayene_sus'],
      [N, 'Doktor Sinan’ı nikâh evine sen çağırmıştın.', 'k10_rapor_sinan'],
      [N, 'Feribotta ona “Önce ne yapacağını söyle” demiştin.', 'k1_soz_ne']],
      next: 'e_hayir' },

    ...sonlar
  }
};
