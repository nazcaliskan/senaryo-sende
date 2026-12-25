import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Oda 214’te Biri Eksik · Bölüm 10: "Herkesin Önünde" (sezon finali)
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Cuma. Dekanlık koridorunda Su; anonim_1903'ün kim olduğu. Komisyon (Gülay Hoca), tanıklık. Cengiz Bey ve yatak. Sabah Fırını'nda
// Haydar Bey ile Remzi Usta. Sarp'ın gece yayını, Ilgaz'ın kutusu, kantinde grup. Gece 214'te Ekin ve son seçim.
// Mekânlar: okul (dekanlık koridoru, komisyon, radyo), kafe (fırın, kantin), bahce, oda.
// Okunan önceki bayraklar: bütün k<n>_ büyük kararları, delil_su_firin, delil_dm_dil, i1e_* (Haydar Bey'e öğüt), ölçerler.
// Büyük kararlar: k10_su_kendisi / k10_su_ifsa / k10_su_koru (j0), k10_tanik_konus / k10_tanik_defter / k10_tanik_sus (j1),
//   k10_son_* (j6; yalnızca açılmış sonlar arasından).
// Son kapıları (sonlar.js'in başındaki tablo): kapı bayrakları sahnelerdeki seçeneklerle konur; düğüm koşulu tutuyorsa
//   seçenekleri kapıyı da koyan "g" kopyasına yönlenir: kapi_su (j0g), kapi_firin (j3g), kapi_sarp (j4g), kapi_ilgaz (j5g),
//   kapi_fisilti (j5bg), herkes_acik (j0 ifşa seçeneği, k6_su_gruba ise).

const J0_SATIR = [
  [N, 'Saat dokuzu elli beş geçe koridorun ucundaki asansör açılıyor. Su. Siyah bir ceket, topuz, elinde pembe kılıflı telefonu. Kılıfın eksik taşının yerinde beyaz bir çıkartma var.'],
  [N, 'Su yürüyor, yavaş. Ekin’in tam önünde duruyor. Haydar Bey kravatını düzeltiyor; kızın kim olduğunu bilmiyor.'],
  ['su', 'Ekin. Ben... bir şey söylemem lazım. Herkesin önünde.'],
  [N, 'Ekin’in yüzünde şaşkınlık yok. Bekliyormuş gibi bakıyor.'],
  [N, 'Elinde mavi defter, telefonunda Su’nun öne çıkanlardaki “Moda 05:02” hikâyesi ve 22:04’teki ihbar mesajının ekran görüntüsü var. Su’nun ağzından çıkacak cümle senin ağzından da çıkabilir.']];

const J3_SATIR = [
  [N, 'Öğleden sonra Sabah Fırını. Haydar Bey dekanlıktan çıktığı gibi buraya gelmiş, kravatı gevşek. Remzi Usta’yla tezgâhın iki yanında duruyorlar.'],
  ['remzi', 'Taş fırın mı? Hangi köy? Cemal Usta mı? Ben Cemal Usta’nın oğlunu tanırım.'],
  [N, 'Haydar Bey bir top hamuru alıp yoğuruyor. Elleri hatırlıyor; yirmi beş yıldır hamura dokunmamış eller.'],
  [N, 'İki somun çıkıyor fırından. Haydar Bey birinin üstüne bıçakla “Baba”, öbürüne “Doktor” yazıyor. Ekin gülerken ağlıyor, ya da tersi.'],
  ['remzi', 'Bak. Ekin ocakta okula dönüyor. Gece vardiyası boş kalacak. Bir kişi lazım. Hamuru dinlemeyi bilen biri.'],
  [N, 'Remzi Usta sana bakıyor. Ekin de.']];

const J4_SATIR = [
  [N, 'Akşam altıda Radyo Kuzey’in bodrumu. Sarp masada, önünde iki kupa. Kırmızı lamba henüz sönük.'],
  ['sarp', 'Finale girdim. İkide. İlk soruyu okuyunca Ekin’in çan eğrisini gördüm, kâğıdın kenarında. Sonuç bir hafta sonra.', 'k8_sarp_gir'],
  ['sarp', 'Pazartesi şirkette başlıyorum. Finale girmedim. Bilmiyorum doğru mu yaptım.', 'k8_sarp_birak'],
  ['sarp', 'Bu gece yarısı canlı yayındayım. Son yayın değil. Ama bir isteğim var: ilk kez stüdyoda biri olsun.'],
  [N, 'Sarp kupalardan birini sana doğru itiyor. Üstüne keçeli kalemle 214 yazmış.']];

const J5_SATIR = [
  [N, 'Akşam yediye doğru çimlerdesin. Ilgaz grubun ağacının altında, dizlerinin üstünde bir ayakkabı kutusu.'],
  [N, 'Kutunun bantları yerinde. Kapağında hâlâ “Açma. Ciddiyim.” yazıyor. Ama en üstte, bandın altına sıkıştırılmış yeni bir zarf var. Bu sabahın tarihi.'],
  ['ilgaz', 'Bu sabah bir tane daha yazdım. Dekanlıkta, koridorda. Sen Ekin’e bakarken.'],
  ['ilgaz', 'Sekiz yıldır hiçbirini göndermedim. Bugün gönderebilir miyim, onu soracaktım.'],
  [N, 'Ilgaz kutuyu iki eliyle tutuyor, sana uzatmıyor; sadece tutuyor.']];

const J5B_SATIR = [
  [N, 'Akşam dokuzda kantinde, grubun masası. Barış kocaman bir tencereyle geliyor; Su yanında. Ilgaz, sen ve masanın ortasında bir tepsi patates.'],
  ['baris', 'Bir fikrim var. Biliyorum, bu benim ağzımdan kötü duruyor. Ama dinleyin.'],
  ['baris', 'Yeni bir hesap. Sarı. Adı: Güzel Fısıltılar. Sadece iyi şeyler. Nurten Abla’nın çayı, Gülay Hoca’nın kaktüsü. Kimse kimsenin sırrını yazmaz; sadece güzel sırlar.'],
  [N, 'Su telefonunu gösteriyor: hesabının adını değiştirmiş, “su.esenyurt.” “Başka bir hesap daha mı?” diyor. “Gerçekten çok kritik bir fikir.” Bu sefer alay etmiyor.'],
  [N, 'Barış sana bakıyor. Ilgaz da. Şifre artık kimdeyse, karar ondan çıkacak.']];
// Genişletme (2026-12): yalnızca j1'e tepki çipi eklendi.

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  gorevler: [
    { id: 'o10_kapi', ad: 'Herkesin önünde', alt: 'Saat onda dekanlık. Bir dilekçe, bir baba, bir defter ve bir isim.',
      adimlar: [{ id: 'su', ad: 'Koridorda Su’yu dinle' }, { id: 'tanik', ad: 'Komisyonda tanık ol' }, { id: 'anne', ad: 'Annene anlat' }],
      gerek: 2,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor.' } }],
  onceki: [
    ['Mutfakta Barış’ı suçladın. Fısıltı Kutusu oydu.', 'k9_suc_baris'],
    ['Mutfakta Ilgaz’ı suçladın. Barış araya girip itiraf etti.', 'k9_suc_ilgaz'],
    ['Mutfakta kimseyi suçlamadın. Barış kendisi anlattı.', 'k9_suc_soru'],
    ['Fısıltı Kutusu’nu sildirdin.', 'k9_hesap_sil'],
    ['Son gönderi Barış’ın kendi adıyla itirafı oldu.', 'k9_hesap_itiraf'],
    ['Fısıltı Kutusu’nun şifresi artık sende.', 'k9_hesap_devral'],
    ['Son gönderiyi sen attın. Herkesin sırrını.', 'k9_hesap_yayinla'],
    ['anonim_1903: “Ben kendim söyleyeceğim. Bugün saat onda. Dekanlığın önünde.”']],
  nodes: {
    g10soguk: { set: 'okul', soguk: true, lines: [
      [N, 'Cuma sabahı, dekanlığın koridoru. Turuncu bekleme sandalyeleri, bir yangın tüpü, bir kapı: “Kayıt Komisyonu.”'],
      [N, 'Sandalyelerin birinde pembe kılıflı bir telefon ekranı aşağı dönük duruyor.'],
      [N, 'Kapının açılmasına beş dakika var.']],
      next: 'j00' },

    j00: { set: 'okul', on: ['ekin', 'haydar'], bolum: 'Bölüm 10 · Herkesin Önünde', soru: 'Ekin titriyor. Ne yapacaksın?', lines: [
      [N, 'Saat dokuz buçukta Ekin ve Haydar Bey koridorun başında beliriyor. Haydar Bey kravat takmış, düğümü kendi bağlamış; yamuk. Ekin’in elinde bir dosya, elleri titriyor.'],
      [N, 'Koridor dün geceki gönderiyle dolu. Herkes telefonuna bakıyor, sonra size. Haydar Bey başını dik tutuyor.', 'k9_hesap_yayinla'],
      [N, 'Ekin seni görünce dosyayı göğsüne bastırıyor. Senin kolunun altında mavi defterin köşesini görünce bir an gözlerini kapatıyor.'],
      ['ekin', 'Getirdin. Defteri. Ben getiremezdim.'],
      ['haydar', 'Evladım, bu kravat düz mü? Hemşire bağlamak istedi, vermedim.'],
      [N, 'Koridorun duvarındaki saat ona yirmi var.']],
      ipucu: 'Bu sabah herkes biraz titriyor. Biri önce sakinleşmeli.',
      choices: [
        { t: 'Haydar Bey’in kravatını düzelt.', to: 'j0pre', set: 'j00_kravat', guven: { ekin: +1 } },
        { t: 'Ekin’in elini tut, dosyayla birlikte.', to: 'j0pre', set: 'j00_el', guven: { ekin: +1 } },
        { t: '“Kravat düz Haydar Bey. Siz düzsünüz.”', to: 'j0pre', set: 'j00_duz' }] },

    j0pre: { set: 'okul', on: ['ekin', 'haydar', 'su'], lines: [
      [N, 'Kravatı çözüp yeniden bağlıyorsun. Haydar Bey çenesini kaldırıp bekliyor, çocuk gibi. “Babam da böyle bağlardı” diyor.', 'j00_kravat'],
      [N, 'Ekin’in eli buz gibi; dosyanın kenarı ikinizin avucunda. Bir süre öyle duruyorsunuz. Titremesi biraz azalıyor.', 'j00_el'],
      [N, 'Haydar Bey gülüyor. “Düzüm” diyor. “Eğri bir kravatla düz bir adam.”', 'j00_duz']],
      route: [['su<=2', 'j0'], ['k6_su_gruba', 'j0'], ['k6_su_sir_tut', 'j0g'], ['', 'j0']] },

    j0: { set: 'okul', on: ['ekin', 'haydar', 'su'], soru: 'Su’nun adını kim söyleyecek?', lines: J0_SATIR,
      ipucu: 'Bir isim söylenecek. Kimin ağzından çıktığı, bu koridordaki herkesi bir yere koyacak.',
      choices: [
        { t: 'Bir şey deme. Su’nun söylemesini bekle.', to: 'j0b', set: 'k10_su_kendisi', guven: { su: +1 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’nun kendi ağzıyla söylemesini bekledin.' },
        { t: 'Telefonunu kaldır: “anonim_1903 sensin, Su. Fırın, pansiyon, ihbar.”', to: 'j0b', if: '!k6_su_gruba', set: 'k10_su_ifsa', guven: { su: -2 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’nun adını herkesin önünde sen koydun.' },
        { t: 'Su’nun önüne geç: “Bugün Ekin’in günü. Kim yazdığı önemli değil.”', to: 'j0b', set: 'k10_su_koru', guven: { su: +1, ekin: -1 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’yu korudun, adını söyletmedin.' },
        { t: 'Telefonunu kaldır: “anonim_1903 sensin, Su. Fırın, pansiyon, ihbar.”', to: 'j0b', if: 'k6_su_gruba', set: ['k10_su_ifsa', 'herkes_acik'], guven: { su: -2 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’nun adını herkesin önünde sen koydun.' }] },

    j0g: { set: 'okul', on: ['ekin', 'haydar', 'su'], soru: 'Su’nun adını kim söyleyecek?', lines: J0_SATIR,
      ipucu: 'Bir isim söylenecek. Kimin ağzından çıktığı, bu koridordaki herkesi bir yere koyacak.',
      choices: [
        { t: 'Telefonunu kaldır: “anonim_1903 sensin, Su. Fırın, pansiyon, ihbar.”', to: 'j0b', set: 'k10_su_ifsa', guven: { su: -2 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’nun adını herkesin önünde sen koydun.' },
        { t: 'Bir şey deme. Su’nun söylemesini bekle.', to: 'j0b', set: ['k10_su_kendisi', 'kapi_su'], guven: { su: +1 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’nun kendi ağzıyla söylemesini bekledin.' },
        { t: 'Su’nun önüne geç: “Bugün Ekin’in günü. Kim yazdığı önemli değil.”', to: 'j0b', set: ['k10_su_koru', 'kapi_su'], guven: { su: +1, ekin: -1 }, adim: 'o10_kapi.su',
          buyuk: 'Dekanlıkta Su’yu korudun, adını söyletmedin.' }] },

    j0b: { set: 'okul', on: ['ekin', 'su'], lines: [
      ['su', 'Anonim_1903 benim. 1903, annemin Almanya’daki apartmanının numarası. Ekin’i ben ihbar ettim. Fırını ben çektim. Pansiyonu ben yazdım. Vakfa da ben yazdım.', 'k10_su_kendisi'],
      [N, 'Sen ekranı kaldırınca Su’nun boynu kızarıyor ama başını eğmiyor. “Evet” diyor. “Benim.” Koridordaki iki öğrenci telefonlarını kaldırıyor; Su onlara dönüp bakmıyor.', 'k10_su_ifsa'],
      [N, 'Su senin omzunun üstünden Ekin’e bakıyor. “Önemli” diyor, alçak sesle. “Bana önemli.” Sonra senin yanından geçip Ekin’in önünde duruyor ve yine de söylüyor.', 'k10_su_koru'],
      ['su', 'Ekin beni bir sabah beşte fırında gördü. Dünden kalan ekmek alıyordum. Nişantaşı yalanım bitecekti. Ben de önce onu bitirmeye çalıştım.'],
      [N, 'Haydar Bey kızın yüzüne bakıyor. Bir şey söyleyecek gibi oluyor; Ekin elini babasının koluna koyuyor.'],
      ['ekin', 'Korkan birini yazmam demiştim. Bugün de yazmayacağım. Ama sen yazdın, ben de bunu bileceğim. İkimiz de bileceğiz.']],
      next: 'j1' },

    j1: { set: 'okul', on: ['gulay', 'ekin', 'haydar'], soru: 'Komisyon sana soruyor. Ne yapacaksın?', lines: [
      [N, 'Kayıt Komisyonu’nun kapısı açılıyor. Uzun bir masa, sekiz kişi. Ortada Gülay Hoca, önünde Ekin’in dosyası; imzasının yanında tükenmezle çizilmiş bir kaktüs.'],
      [N, 'Komisyon başkanı dosyayı karıştırıyor. “Vakıf” diyor. “Bir ihbar, altı ay alınmış burs. Ciddi bir durum.”'],
      ['gulay', 'Ciddi. Bu yüzden bir tanık var. Oda arkadaşı. Eylülden beri aynı odada.'],
      [N, 'Sekiz kişi sana dönüyor. Üçü kararsız; yüzlerinden belli.'],
      ['haydar', 'Ben bir şey diyeceğim. Ben gençken fırında çalıştım. Babam bilmedi. Evladım da çalışmış, ben bilmedim. Kimse kimseye yalan söylememiş aslında; sadece söylememiş.', 'i1e_firin'],
      ['haydar', 'Ben kızmadım. Bunu bilin. Babası kızmadı.', 'i1e_kizmadim'],
      [N, 'Haydar Bey Ekin’in yanında oturuyor, elleri dizlerinde. Bir şey söylemiyor; oturuşu söylüyor.', 'i1e_otur'],
      [N, 'Mavi defter kucağında. Komisyon başkanı kalemini bekliyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hazırım hocam.', y: 1, cevap: 'Göreceğiz. Otur, sıran gelecek.' }, { t: '(defteri tut)', y: 0 }] }],
      ipucu: 'Bir defter, bir cümle ya da sessizlik. Kararsız üç kişi sana bakıyor.',
      choices: [
        { t: 'Ayağa kalk, konuş: “Ekin o paraya hiç dokunmadı. Ben her gece gördüm. Her gece.”', to: 'j1b', set: 'k10_tanik_konus', guven: { ekin: +1 }, adim: 'o10_kapi.tanik',
          buyuk: 'Komisyonda Ekin için ayağa kalkıp konuştun.' },
        { t: 'Bir şey söyleme. Mavi defteri masaya, başkanın önüne koy.', to: 'j1b', set: 'k10_tanik_defter', guven: { ekin: +1 }, adim: 'o10_kapi.tanik',
          buyuk: 'Komisyonda konuşmadın; Ekin’in mavi defterini masaya koydun.' },
        { t: '“Benim söyleyecek bir şeyim yok.”', to: 'j1b', set: 'k10_tanik_sus', guven: { ekin: -2 },
          buyuk: 'Komisyonda sustun.' }] },

    j1b: { set: 'okul', on: ['gulay', 'ekin', 'haydar'], lines: [
      [N, 'Konuşuyorsun. Ekin’in gece yarısı çıkışlarını, altıyı yirmi geçe simitlerini, çaydaki tek şekeri. Kararsızlardan biri kalemini bırakıyor.', 'k10_tanik_konus'],
      [N, 'Defteri masaya koyuyorsun. Başkan açıyor: “Yıldız. Benim değil. Geri ödenecek.” Kırk bir hafta, “Vakfa” sütunu. Başkan uzun süre sayfayı çevirmiyor.', 'k10_tanik_defter'],
      [N, 'Susuyorsun. Ekin sana bakmıyor. Gülay Hoca bir an kalemini sıkıyor, sonra dosyadaki dekontları kendisi okumaya başlıyor.', 'k10_tanik_sus'],
      [N, 'Vakfın yazısı fakülteye bir hafta geç ulaşmış; dilekçe ondan önce girmiş. Başkan bunu okurken Sarp’ın adı geçmiyor ama sen biliyorsun.', 'k5_vakif_geciktir'],
      [N, 'Yarım saat sonra karar okunuyor: bahar yarıyılında yeniden başlama kabul. Vakıfla yazışma fakülte üzerinden; ödeme planı onaylandı.'],
      [N, 'Karar, ocaktaki ikinci toplantıya kadar “şartlı.” Bir tanık daha istenecek.', 'k10_tanik_sus'],
      [N, 'Gülay Hoca kararın altına imzasını atıp yanına bir kaktüs daha çiziyor. Başkan iç çekiyor.']],
      next: 'j2' },

    j2: { set: 'okul', on: ['mudur', 'ekin'], soru: 'Ekin’in yatağı ne olacak?', lines: [
      [N, 'Koridorda Cengiz Bey bekliyor, elinde kırk iki kişilik liste.'],
      ['mudur', 'Denetimde bana yalan söyledin. Biliyordum. İyi bir yalandı. Bir haftayı ben de kendime yalan söyleyerek geçirdim.', 'k3_denetim_ort'],
      ['mudur', 'Denetimde bana doğruyu söyledin. Yatağı on gün bekletmem gerekiyordu, on beş beklettim. Kimse sormadı.', 'k3_denetim_dogru'],
      ['mudur', 'Şimdi soru şu: Ekin bahara kadar okulda değil. Yatak bahara kadar boş mu kalsın, yoksa listedeki ilk çocuğa mı gitsin? Esenyurt’tan iki buçuk saat yol gelen çocuğa.'],
      [N, 'Ekin sana bakıyor. Bu kararı sana bırakıyor.']],
      ipucu: 'Bir yatak, iki kişi, bir kış.',
      choices: [
        { t: '“Bahara kadar listedeki çocuk kalsın. Ekin dönünce bir yol buluruz.”', to: 'j3pre', set: 'j2_liste', guven: { ekin: +1 } },
        { t: '“Yatak Ekin’in. Bekleyebilir.”', to: 'j3pre', set: 'j2_tut' },
        { t: '“Nurten Abla karar versin.”', to: 'j3pre', set: 'j2_nurten', guven: { nurten: +1 } }] },

    j3pre: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], lines: [
      [N, 'Cengiz Bey listenin ilk adının yanına bir tik atıyor. “Ekin döndüğünde 214’e döner” diyor. “Bunu da yazıyorum.”', 'j2_liste'],
      [N, 'Cengiz Bey listeyi katlıyor. “Bahara kadar” diyor. “Çarşafı Nurten değiştirir.”', 'j2_tut'],
      [N, 'Cengiz Bey gülüyor, ilk kez. “Zaten o karar verirdi” diyor.', 'j2_nurten']],
      route: [['ekin<=3', 'j3'], ['k10_tanik_sus', 'j3'], ['k6_zarf_sakla', 'j3g'], ['k7_iskele_birlikte', 'j3g'], ['', 'j3']] },

    j3: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], soru: 'Remzi Usta’nın teklifine ne diyeceksin?', lines: J3_SATIR,
      ipucu: 'Gece vardiyası bir iş, bir yük ve bir ev.',
      choices: [
        { t: '“Gelirim usta. Gece yarısı.”', to: 'j3b', set: 'j3_evet' },
        { t: '“Ben gündüz insanıyım usta. Ama sabahları uğrarım.”', to: 'j3b', set: 'j3_hayir' }] },

    j3g: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], soru: 'Remzi Usta’nın teklifine ne diyeceksin?', lines: J3_SATIR,
      ipucu: 'Gece vardiyası bir iş, bir yük ve bir ev.',
      choices: [
        { t: '“Ben gündüz insanıyım usta. Ama sabahları uğrarım.”', to: 'j3b', set: 'j3_hayir' },
        { t: '“Gelirim usta. Gece yarısı.”', to: 'j3b', set: ['j3_evet', 'kapi_firin'], guven: { ekin: +1 } }] },

    j3b: { set: 'kafe', on: ['remzi'], lines: [
      [N, 'Remzi Usta başını sallıyor. “Önce dinleyeceksin” diyor. “Konuşmak ikinci ay.” Ekin arkadan kıkırdıyor.', 'j3_evet'],
      [N, 'Remzi Usta omuz silkiyor. “Sabah da iyidir” diyor. “Simit sabah içindir.”', 'j3_hayir'],
      [N, 'Fırından çıkarken telefonun titriyor. Annen yazıyor.']],
      ipucu: 'Annen her şeyi yarım duydu. Şimdi bütününü istiyor.',
      oyun: { tur: 'sohbet', kim: 'annen', soru: 'Annen yazıyor.', akis: [
        ['annen', 'bugün ekinin günüydü di mi'],
        ['annen', 'ilk haftadan beri sesin başka. anlat bakayım'],
        { secenek: [
          { t: 'Kabul edildi anne. Baharda dönüyor.', y: 1, cevap: [['annen', 'çok şükür'], ['annen', 'babasına selam söyle. köfte yollayacağım']] },
          { t: 'Uzun hikâye. Bayramda anlatırım.', y: 0, cevap: [['annen', 'bayram uzak'], ['annen', 'ama tamam']] }] },
        ['annen', 'ılgaz da iyi mi'],
        { secenek: [
          { t: 'İyi. Herkes iyi. Bu sefer gerçekten.', y: 1, cevap: [['annen', 'bu sefer inanıyorum']] },
          { t: 'Ilgaz’a kendin sor anne.', y: 0, cevap: [['annen', 'sordum. o da senin iyi olduğunu söyledi']] }] }],
        sonucMetni: { iyi: 'Annen bir kalp, sonra bir tencere fotoğrafı yolluyor. Üstünde “214 için.”', orta: 'Annen “akşam ararım” yazıyor.', kotu: 'Annen çevrimdışı.' } },
      choices: [
        { t: 'Annene anlattın.', to: 'j4pre', sonuc: 'iyi', set: 'j3b_anne', adim: 'o10_kapi.anne' },
        { t: 'Annenle yazıştın.', to: 'j4pre', set: 'j3b_kisa' }] },

    j4pre: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Kadıköy’den kampüse dönüyorsun. Güneş batarken radyo binasının penceresinde tek bir ışık yanıyor.']],
      route: [['sarp<=2', 'j4'], ['k8_sarp_gir', 'j4g'], ['k7_kalp_sarp', 'j4g'], ['', 'j4']] },

    j4: { set: 'okul', mood: 'gece', on: ['sarp'], soru: 'Sarp’ın isteğine ne diyeceksin?', lines: J4_SATIR,
      ipucu: 'Bir radyocu ilk kez stüdyoda birini istiyor.',
      choices: [
        { t: '“Gelirim. Gece yarısı.”', to: 'j5pre', set: 'j4_gel', guven: { sarp: +1 } },
        { t: '“Bu gece olmaz Sarp. Ama dinlerim.”', to: 'j5pre', set: 'j4_dinle' }] },

    j4g: { set: 'okul', mood: 'gece', on: ['sarp'], soru: 'Sarp’ın isteğine ne diyeceksin?', lines: J4_SATIR,
      ipucu: 'Bir radyocu ilk kez stüdyoda birini istiyor.',
      choices: [
        { t: '“Bu gece olmaz Sarp. Ama dinlerim.”', to: 'j5pre', set: 'j4_dinle' },
        { t: '“Gelirim. Gece yarısı.”', to: 'j5pre', set: ['j4_gel', 'kapi_sarp'], guven: { sarp: +1 } }] },

    j5pre: { set: 'bahce', on: ['ilgaz'], lines: [
      [N, 'Sarp kupayı kendi önüne çekip gülümsüyor. “Gece yarısı” diyor. “Sana bir sandalye ayırırım.”', 'j4_gel'],
      [N, 'Sarp başını sallıyor. “Dinle” diyor. “Bu gece ilk istek sana.”', 'j4_dinle']],
      route: [['ilgaz<=3', 'j5'], ['k5_kutu_ac', 'j5'], ['k7_kalp_sarp', 'j5'], ['', 'j5g']] },

    j5: { set: 'bahce', on: ['ilgaz'], soru: 'Ilgaz’ın kutusuna ne diyeceksin?', lines: J5_SATIR,
      ipucu: 'Sekiz yıllık bir kutu. Cevabı yalnızca sen verebilirsin.',
      choices: [
        { t: '“Gönder. Bana gönder. Okuyacağım.”', to: 'j5bpre', set: 'j5_gonder', guven: { ilgaz: +1 } },
        { t: '“Sakla Ilgaz. Bazı mektuplar kutuda güzel.”', to: 'j5bpre', set: 'j5_sakla' }] },

    j5g: { set: 'bahce', on: ['ilgaz'], soru: 'Ilgaz’ın kutusuna ne diyeceksin?', lines: J5_SATIR,
      ipucu: 'Sekiz yıllık bir kutu. Cevabı yalnızca sen verebilirsin.',
      choices: [
        { t: '“Sakla Ilgaz. Bazı mektuplar kutuda güzel.”', to: 'j5bpre', set: 'j5_sakla' },
        { t: '“Gönder. Bana gönder. Okuyacağım.”', to: 'j5bpre', set: ['j5_gonder', 'kapi_ilgaz'], guven: { ilgaz: +1 } }] },

    j5bpre: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ilgaz kutuyu kucağına bastırıyor. “Sabah beşte” diyor. “Burada. Ağacın altında. Sen aç.”', 'j5_gonder'],
      [N, 'Ilgaz başını sallıyor, rahatlamış gibi, kırılmış gibi. “Kutuda güzel” diye tekrarlıyor.', 'j5_sakla']],
      route: [['baris<=2', 'j5b'], ['k9_hesap_devral', 'j5bg'], ['k9_hesap_itiraf', 'j5bg'], ['', 'j5b']] },

    j5b: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], soru: 'Barış’ın fikrine ne diyeceksin?', lines: J5B_SATIR,
      ipucu: 'Bir hesap bir kampüsü kırdı. Bir başkası onarabilir mi?',
      choices: [
        { t: '“Hayır Barış. Bir süre hiç hesap olmasın.”', to: 'j6pre', set: 'j5b_hayir', guven: { ilgaz: +1 } },
        { t: '“Düşünelim. Önce bir dönem geçsin.”', to: 'j6pre', set: 'j5b_sonra', guven: { baris: +1 } }] },

    j5bg: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], soru: 'Barış’ın fikrine ne diyeceksin?', lines: J5B_SATIR,
      ipucu: 'Bir hesap bir kampüsü kırdı. Bir başkası onarabilir mi?',
      choices: [
        { t: '“Hayır Barış. Bir süre hiç hesap olmasın.”', to: 'j6pre', set: 'j5b_hayir', guven: { ilgaz: +1 } },
        { t: '“Açalım. İlk gönderiyi ben yazarım. Sen düzelt.”', to: 'j6pre', set: ['j5b_ac', 'kapi_fisilti'], guven: { baris: +1 } }] },

    j6pre: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Barış tencerenin kapağını kaldırıyor. “Nohutlu” diyor. “Kutlama pilavı.” Su ilk tabağı alıyor.', 'j5b_ac'],
      [N, 'Barış başını sallıyor. Tencerenin kapağını kaldırıp herkese pilav koyuyor; kimse hesap konuşmuyor.', '!j5b_ac'],
      [N, 'Gece on bir. 214’te Ekin. Bir geceliğine; yarın babasını otogara götürecek. Yatağına Saniye Hanım’ın yorganını sermiş.'],
      [N, 'Pervazda Profesör ve yavrusu. Ekin yavrunun saksısına bir etiket yapıştırıyor: “Asistan.”'],
      ['ekin', 'Dördüncü maddeyi bozdum. Sana bir ay yalan söyledim. Ama sen bir ay boyunca beni hiç yalan söylemek zorunda bırakmadın. Bu bir şey.', 'k1_madde_yalan'],
      ['ekin', 'İlk gün anayasayı hiç sormadan imzaladın. Bugün de sormadan geldin.', '!k1_madde_yalan'],
      [N, 'Telefonun titriyor. Bir mesaj, bir başka mesaj. Bu gece birkaç kişi senden bir cevap bekliyor.']],
      route: [['k9_hesap_yayinla', 'j6z'], ['', 'j6']] },

    j6: { set: 'oda', mood: 'gece', on: ['ekin'], soru: 'Bu gece nereye gideceksin?', lines: [
      [N, 'Sarp’tan: “Gece yarısı. Stüdyo. Sandalye ayırdım.”', 'kapi_sarp'],
      [N, 'Ilgaz’dan: “Sabah beşte. Ağacın altında.”', 'kapi_ilgaz'],
      [N, 'Remzi Usta’dan: “Gece yarısı önlüğün asılı. Gelmezsen de asılı kalır.”', 'kapi_firin'],
      [N, 'Barış’tan: “Şifre hazır. İlk iyi sır senden.”', 'kapi_fisilti'],
      [N, 'Su’dan: “Pazartesi sabah beşte Esenyurt’tan ilk otobüs. Yer ayırdım.”', 'kapi_su'],
      [N, 'Grupta eski bir mesaj duruyor, senin mesajın; Su’nun Esenyurt’u. Ve bugün dekanlıkta söylediğin isim. Bütün hikâyeyi bir kerede yazmak için elinde her şey var.', 'herkes_acik'],
      [N, 'Ekin yorganın altından sana bakıyor. “Ne yapacaksın?” diyor. “Ben yarın gidiyorum. Bahara.”']],
      ipucu: 'Bu gece yalnızca açtığın kapılardan birinden geçebilirsin.',
      choices: [
        { t: 'Kalk, montunu al: “Gece yarısı stüdyodayım.”', to: 'ep_sarp', if: 'kapi_sarp', set: 'k10_son_sarp', buyuk: 'Gece yarısı Sarp’ın stüdyosuna gittin.' },
        { t: 'Alarmı dört buçuğa kur: “Sabah beşte ağacın altındayım.”', to: 'ep_ilgaz', if: 'kapi_ilgaz', set: 'k10_son_ilgaz', buyuk: 'Sabah beşte Ilgaz’ın kutusunu açmaya gittin.' },
        { t: 'Ekin’e dön: “Remzi Usta’nın önlüğü bekliyor. Gelir misin?”', to: 'ep_firin', if: 'kapi_firin', set: 'k10_son_firin', buyuk: 'Ekin’le gece vardiyasına girdin.' },
        { t: 'Barış’a yaz: “İlk iyi sır: Nurten Abla’nın çayı.”', to: 'ep_fisilti', if: 'kapi_fisilti', set: 'k10_son_fisilti', buyuk: 'Güzel Fısıltılar’ı açtın.' },
        { t: 'Su’ya yaz: “Pazartesi beşte otobüsteyim.”', to: 'ep_su', if: 'kapi_su', set: 'k10_son_su', buyuk: 'Su’yla Esenyurt’tan ilk otobüse bindin.' },
        { t: 'Telefonunu aç, kendi adınla yaz. Her şeyi.', to: 'ep_herkes', if: 'herkes_acik', set: 'k10_son_herkes', buyuk: 'Her şeyi kendi adınla yazdın.' },
        { t: 'Işığı söndür: “Yarın otogara birlikte gidelim.”', to: 'ep_bos', set: 'k10_son_bos', buyuk: 'Ekin’i otogara uğurlamaya karar verdin.' }] },

    j6z: { set: 'oda', mood: 'gece', on: [], soru: 'Telefonun durmadan titriyor. Ne yapacaksın?', lines: [
      [N, 'Ekin gelmiyor. Saniye Hanım’ın kapısına gazeteci gelmiş; Ekin onun yanında kalıyor.'],
      [N, 'Kimseden mesaj yok. Sadece bildirimler; yüzler, binler.'],
      [N, 'Dün gece attığın gönderinin altında yirmi bin yorum.']],
      ipucu: 'Bazı kapılar bir kez açılınca kimse geri kapatamaz.',
      choices: [
        { t: 'Yorumları okumaya devam et.', to: 'ep_herkes', set: 'k10_son_herkes', buyuk: 'Yorumları sabaha kadar okudun.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_sarp: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Gece yarısı stüdyonun kapısını açıyorsun. Kırmızı lamba yanıyor.'],
      [N, 'Kütüphanede ona “Gir o sınava” demiştin. Girdi.', 'k8_sarp_gir'],
      [N, 'Vakfın yazısını cumaya kadar beklettiğinde işini riske atmıştı; sen istemiştin.', 'k5_vakif_geciktir'],
      [N, 'Vakfın yazısını bekletmesini istememiştin; “işini yakmam” demiştin. Bunu unutmadı.', 'k5_vakif_birak'],
      [N, 'Vapurda Ekin’e onun adını söylemiştin.', 'k7_kalp_sarp'],
      [N, 'İlk gün laptopu ona vermiştin. Her şey o laptopla başladı.', 'k2_laptop_ver']],
      next: 'e_sarp' },

    ep_ilgaz: { set: 'bahce', mood: 'safak', on: ['ilgaz'], lines: [
      [N, 'Sabahın beşi, çimler çiy içinde. Ilgaz ağacın altında, kutu dizlerinde.'],
      [N, 'D Blok’ta yatağının altındaki kutuyu açmamıştın. İki dakikan vardı.', 'k5_kutu_kapali'],
      [N, 'Vapurda Ekin’e onun adını söylemiştin.', 'k7_kalp_ilgaz'],
      [N, 'Fırının fişini ilk ona göstermiştin; Moda’ya birlikte inmiştiniz.', 'k3_fis_ilgaz'],
      [N, 'Fotoğrafın izini ondan istemiştin; bütün gece uyumamıştı.', 'k4_iz_ilgaz'],
      [N, 'Mutfakta onu suçlamamıştın.', '!k9_suc_ilgaz']],
      next: 'e_ilgaz' },

    ep_firin: { set: 'kafe', mood: 'gece', on: ['ekin', 'remzi'], lines: [
      [N, 'Gece yarısı fırının arka kapısından giriyorsunuz. Hamur un çuvalının üstünde.'],
      [N, '“Babama” zarfını günlerce kalbinin üstünde taşımıştın; Ekin hazır olana kadar.', 'k6_zarf_sakla'],
      [N, 'İskelede elini bırakmamıştın. Sekiz adım.', 'k7_iskele_birlikte'],
      [N, 'Haydar Bey’e “kendisi anlatmalı” demiştin.', 'k4_haydar_yarim'],
      [N, 'Komisyonda ayağa kalkıp konuşmuştun.', 'k10_tanik_konus'],
      [N, 'Komisyonda mavi defteri masaya koymuştun.', 'k10_tanik_defter'],
      [N, 'İlk gün dördüncü maddeyi sen yazmıştın.', 'k1_madde_yalan']],
      next: 'e_firin' },

    ep_fisilti: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Barış telefonu masanın ortasına koyuyor. Sarı bir ekran.'],
      [N, 'Mutfakta Barış’ın son gönderisini kendi adıyla yazmasını istemiştin.', 'k9_hesap_itiraf'],
      [N, 'Mutfakta şifreyi sen almıştın.', 'k9_hesap_devral'],
      [N, 'Mutfakta onu suçlamadan önce dinlemiştin.', 'k9_suc_soru'],
      [N, 'İlk gece Fısıltı’ya “bilmediğin şeyi yazma” demiştin. Barış o mesajı hiç silmedi.', 'g2_dm_yaz'],
      [N, 'Durakta, gece, yanına oturmuştun.', 'f11_otur']],
      next: 'e_fisilti' },

    ep_su: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Pazartesi sabahı dört buçukta Esenyurt’ta, durağın ışığı altında Su seni bekliyor.'],
      [N, 'Moda Kahve’de sırrını tutacağına söz vermiştin. Tuttun.', 'k6_su_sir_tut'],
      [N, 'Hastanede ona zaman vermiştin. “Kendin söyle” demiştin.', 'k8_su_bekle'],
      [N, 'Hastanede onunla yüzleşmiştin. Ağlamıştı, sonra anlatmıştı.', 'k8_su_yuzles'],
      [N, 'Dekanlıkta kendi ağzıyla söylemesini beklemiştin.', 'k10_su_kendisi'],
      [N, 'Dekanlıkta onun önüne geçmiştin.', 'k10_su_koru']],
      next: 'e_su' },

    ep_herkes: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Saat 03:17. Ekran yüzünü aydınlatıyor.'],
      [N, 'Mutfakta laptopu kendine çevirmiştin. Barış “Yapma” demişti.', 'k9_hesap_yayinla'],
      [N, 'Moda Kahve’de Su’nun sırrını gruba yazmıştın.', 'k6_su_gruba'],
      [N, 'Dekanlıkta Su’nun adını herkesin önünde sen koymuştun.', 'k10_su_ifsa'],
      [N, 'Haydar Bey’e ilk sabah fırını söylemiştin.', 'k4_haydar_dogru'],
      [N, 'Mutfakta Ilgaz’ı suçlamıştın.', 'k9_suc_ilgaz'],
      [N, 'Hastanede Su’nun fotoğrafını Ekin’e göstermiştin.', 'k8_su_ekin']],
      next: 'e_herkes' },

    ep_bos: { set: 'oda', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Sabah 214’e gri bir ışık düşüyor. Ekin yatağını topluyor.'],
      [N, 'Komisyonda susmuştun. Karar ocağa kaldı.', 'k10_tanik_sus'],
      [N, 'İskelede onu babasına doğru itmiştin. Koşmuştu.', 'k7_iskele_it'],
      [N, 'İskelede onu babasından kaçırmıştın. Kendi yürüyeceğini söylemişti.', 'k7_iskele_kacir'],
      [N, '“Babama” zarfını ilk sabah, fırının kapısında vermiştin.', 'k6_zarf_hemen'],
      [N, 'Gittiği gece kapının önüne geçmiştin.', 'k1_gece_durdur'],
      [N, 'Gittiği gece ona atkını vermiştin. Atkı şimdi çantasında.', 'k1_gece_atki'],
      [N, 'Gittiği gece “Dön ama” demiştin. Dönüyor; ama bahara.', 'k1_gece_birak']],
      next: 'e_bos_yatak' },

    ...sonlar
  }
};
