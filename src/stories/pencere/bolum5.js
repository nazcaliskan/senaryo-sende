import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 5: "Kasım Ayazı" (kasım)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman/safak (yedi numara), mahzen/mahzen (bodrum), kafe/kafe (Telve), apartman/apartman (Aras’ın dairesi),
//   sokak/gece, bahce/safak ve bahce/gece (çatı), kafe/gece.
// KARAKTERLER: ege, husnu, deniz, kerem, aras, lale, defne, anne, bayram.
// Büyük kararlar: k5_deniz_git / k5_deniz_kal (e3: Kerem’in Karaköy teklifi), k5_sarki_sat / k5_sarki_tut (e4: şarkı reklama).
// Okunan önceki bayraklar: k4_itiraz, k4_itiraz_yok, k4_mektup_ac, k4_mektup_ege, k4_mektup_kapali, ip_aras, ip_husnu, ip_kopuk.
// Mini oyunlar: g5ara (bodrum), g5kanit (Kerem’e Telve’yi göster).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] },
  kerem: { ad: 'Kerem', renk: 0x6a3a1a, sac: 0x1a120c, ek: ['onluk', 'pantolon'] },
  lale: { ad: 'Lale', renk: 0x8a2a4a, sac: 0xb0502a, ek: ['uzun', 'ceket'] }
};

export const bolum5 = {
  start: 'e0',
  gorevler: [
    { id: 'p5_ayaz', ad: 'Kasım ayazı', alt: 'İtiraz yolda, bilirkişi baharda. Bu arada herkesin bir hesabı var.',
      adimlar: [{ id: 'bodrum', ad: 'Bodruma in' }, { id: 'telve', ad: 'Kerem’e Telve’yi göster' }, { id: 'bayram', ad: 'Kestane gecesinde Kaptan’ı dinle' }], gerek: 2,
      odul: { guven: { deniz: +1 }, not: 'Deniz sana biraz daha yakın.' } }],
  onceki: [
    ['Ege’nin on iki mektubunu açtın.', 'k4_mektup_ac'],
    ['Mektupları açmadan Ege’ye geri verdin.', 'k4_mektup_ege'],
    ['Ege’nin mektuplarını açmadın.', 'k4_mektup_kapali'],
    ['Mühre itirazı sen başlattın.', 'k4_itiraz'],
    ['İtiraz etmedin. Bilirkişiyi bekliyorsunuz.', 'k4_itiraz_yok'],
    ['Belediyede öğrendin: başvuru fırtınanın ertesi sabahı yedi kırkta, bir malik tarafından yapılmış.']],
  nodes: {
    e0: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Telve’nin duvarındaki küçük televizyonda bir banka reklamı başlıyor.'],
      [N, 'Reklamın müziği bir piyano. Hüzünlü ama inatçı bir ezgi; sanki birini çağırıyor.'],
      [N, 'Kafede herkes susuyor. Deniz elindeki fincanı bırakıyor.'],
      [N, 'Bir ay önce bu şarkının sonu bir teneke kutudaydı.']],
      next: 'e1' },

    e1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 5 · Kasım Ayazı', on: ['ege'], lines: [
      [N, 'Kasım. Sabahları cam buğulanıyor. Kapın çalıyor; Ege, elinde bir havlu, saçları dağınık.'],
      ['ege', 'İki numaranın kombisi bozuk. Bir aydır soğuk suyla yıkanıyorum. Senin banyonu kullanabilir miyim? Beş dakika.'],
      [N, 'Annen mutfaktan başını uzatıyor. Ege onu görünce havluyu omzuna atıp toparlanıyor.'],
      ['ege', 'Nuran Hanım. Günaydın. Eskiden size böyle derdim, hatırlıyor musunuz?'],
      [N, 'Annen bir şey demiyor. Çaydanlığı ocağa koyuyor ve bir bardak daha çıkarıyor.'],
      ['ege', 'Mektupları okumuşsun. Biliyorum. Bir şey sorma. Ben de sormayacağım.', 'k4_mektup_ac']],
      ipucu: 'Ege senin kapında. Onu içeri almak, bu binada onun yerini de değiştirir.',
      choices: [
        { t: 'Havluyu al: “Kahvaltıya kal.”', to: 'e1b', set: 'ege_kahvalti', guven: { ege: +1 } },
        { t: '“Telve’de duş yok ama kahve var. Aşağı in.”', to: 'e1b', set: 'ege_telve' },
        { t: '“Hüsnü Efendi’ye söyle, kombini yaptırsın.”', to: 'e1b', set: 'ege_havlu', guven: { ege: -1 } }] },

    e1b: { set: 'apartman', mood: 'safak', on: ['ege', 'anne'], lines: [
      [N, 'Ege kahvaltıda annenin peynir dilimlemesini izliyor. Annen ona bir dilim fazla koyuyor. Kimse bir şey söylemiyor; kimse de bir şey söylemeye ihtiyaç duymuyor.', 'ege_kahvalti'],
      [N, 'Ege başını sallayıp aşağı iniyor. Birazdan Telve’nin camından Deniz’le tartıştığını görüyorsun; Deniz yine de ona sade bir kahve koyuyor.', 'ege_telve'],
      [N, 'Ege havluyu omzuna atıp merdivenden iniyor. “Hüsnü Efendi’ye üç kere söyledim” diyor arkasını dönmeden.', 'ege_havlu'],
      [N, 'Öğle üzeri Hüsnü Efendi kapını çalıyor; elinde kocaman bir el feneri ve bir tomar anahtar var.'],
      ['husnu', 'Bilirkişi gelmeden bodrumu bir görmek lazım. Siz itirazı başlattınız, sizinle inmek istedim.', 'k4_itiraz'],
      ['husnu', 'Bilirkişi gelmeden bodrumu bir görmek lazım. İtiraz etmediniz ama, bir bakın, sonra karar verin.', 'k4_itiraz_yok']],
      next: 'g5ara' },

    g5ara: { set: 'mahzen', mood: 'mahzen', on: ['husnu'], lines: [
      [N, 'Bodrum soğuk ve nemli. Fenerin ışığı tavandaki borularda, eski kavanozlarda, bir köşedeki kömürlükte geziniyor.']],
      ipucu: 'Bir bodrum bütün binanın sırlarını taşır. Raflara, kemere, zemine bak.',
      oyun: { tur: 'ara', soru: 'Fenerle bodrumu gez. Bina burada neler saklıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_raf', ad: 'Sol raf', t: 'Rafta tozlu kavanozlar. Birinin kapağına kurşun kalemle bir yıl yazılmış: bin dokuz yüz seksen yedi.' },
          { yer: 'kemer_yani', ad: 'Kemerin yanı', t: 'Kemerin dibinde çürümüş bir kömürlük kapısı. İçinde paslı bir çocuk bisikleti. İkizlerin değil, daha eski.' },
          { yer: 'zemin', ad: 'Taş zemin', t: 'Tavandaki borudan bir damla düşüyor, bir kovaya. Hüsnü Efendi’nin kovası. Fırtına gecesinden beri orada.' },
          { yer: 'mum', ad: 'Mum', bos: true, t: 'Yarısına kadar erimiş bir mum. Biri burada elektrik kesilince beklemiş.' },
          { yer: 'sandik', ad: 'Sandık', bos: true, t: 'Sandığın içinde eski gazeteler ve tek bir terlik. Öbürünü bina yemiş.' }],
        sonucMetni: { tamam: 'Kavanoz, bisiklet, kova. Bodrum bu binanın yaşını biliyor.', eksik: 'Fener titriyor. Hüsnü Efendi “Pil bitti” diyor.' } },
      choices: [
        { t: 'Bodrumu gezdin.', to: 'e2', sonuc: 'tamam', set: 'g5_bodrum_tam', adim: 'p5_ayaz.bodrum' },
        { t: 'Bodruma şöyle bir baktın.', to: 'e2', set: 'g5_bodrum_eksik' }] },

    e2: { set: 'mahzen', mood: 'mahzen', on: ['husnu'], lines: [
      [N, 'Merdivenin arkasındaki kolonda fenerin ışığı duruyor. Kolonda çapraz, uzun bir çatlak var. Çatlağın iki ucu beyaz tebeşirle işaretlenmiş.'],
      [N, 'Tebeşirin yanında bir tarih var: fırtına gecesinin tarihi. Altında küçük bir çizim; bir çapa.'],
      ['husnu', 'Bunu ben çizmedim. Ben tebeşir kullanmam, Deniz kullanır. Ama Deniz bodruma inmez, korkar.'],
      [N, 'Çamurlu zeminde bir çizme izi var. Lastik, dalga desenli. Hüsnü Efendi’nin ayağında kumaş terlikler.']],
      ipucu: 'Bodrumda bir iz, bir çizim, bir anahtar sorusu var. Neye eğildiğin, kimden şüpheleneceğini belirler.',
      choices: [
        { t: 'Telefonla çatlağın fotoğrafını çek.', to: 'e2b', set: 'catlak_foto', delil: 'catlak' },
        { t: '“Hüsnü Efendi, bodrumun üçüncü anahtarı nerede şimdi?”', to: 'e2b', set: 'anahtar_sordu' },
        { t: 'Çizme izine eğil, desenine bak.', to: 'e2b', set: 'iz_bakti' }] },

    e2b: { set: 'mahzen', mood: 'mahzen', on: ['husnu'], lines: [
      [N, 'Fotoğraf bulanık çıkıyor, ikincisi net. Tarih, çapa, çatlak. Biri bu çatlağı senden önce görmüş ve kaydetmiş.', 'catlak_foto'],
      ['husnu', 'Bir numarada. Çivisinde. Kaptan anahtarlara dokunmaz derdim. Bu çizimi görünce emin değilim.', 'anahtar_sordu'],
      [N, 'Desen dalga gibi. Bu sokakta lastik çizme giyen tek bir kişi var, o da kasımda bile her sabah beşte iskeleye yürüyor.', 'iz_bakti'],
      [N, 'Yukarıdan bir düdük sesi geliyor. Kısa. Hüsnü Efendi feneri hemen söndürüyor; ikiniz karanlıkta bir an bekliyorsunuz.']],
      next: 'e3' },

    e3: { set: 'kafe', mood: 'kafe', on: ['deniz', 'kerem'], lines: [
      [N, 'Telve’de tanımadığın biri tezgâhın önünde oturuyor; sakallı, kolları dövmeli, önlüğünde Karaköy’ün kahve kokusu. Deniz’le aynı fincandan tadım yapıyorlar.'],
      ['kerem', 'Kerem. Karaköy’de kavurucuyum, Kavruk. Deniz’in kahvesini bir arkadaşım içmiş, bir haftadır uyumuyormuş. Ben de geldim.'],
      ['kerem', 'İlk koku herkesindir. İkinci koku asıl kokudur. Deniz’in ikinci kokusu çok iyi.'],
      [N, 'Deniz kızarmıyor ama cezveyi bir tur fazla sallıyor. Kerem tezgâha bir anahtarlık bırakıyor; ucunda küçük, bakır bir cezve.'],
      ['kerem', 'Karaköy’de bir dükkânım var, ikinci şube için. Ortak arıyorum. Bir ay bedava dene, beğenmezsen dön.'],
      ['deniz', 'Bu bina mühürlü. Belki altmış gün sonra kafem yok. Belki bir yıl sonra. Kerem’in dükkânı denize bakıyor.']],
      next: 'g5kanit' },

    g5kanit: { set: 'kafe', mood: 'kafe', on: ['kerem'], lines: [
      ['kerem', 'Bir şey göster bana. Bu kafeyi bu kafe yapan ne? Taşınırsa ne kaybolur?']],
      ipucu: 'Kerem kahveyi biliyor. Ama Telve’nin kahveden fazlası var.',
      oyun: { tur: 'kanit', kim: 'kerem', soru: 'Kerem’e Telve’yi ne anlatır?', esyalar: [
        { id: 'cezve', ad: 'Çentikli bakır cezve', t: 'Deniz’in babaannesinin. Kimseye yapmaz bununla.', sonuc: 'dogru', tepki: 'Kerem cezveye uzun uzun bakıyor. “Bu taşınmaz” diyor. “Bu bir yere aittir.”' },
        { id: 'tahta', ad: 'Kara tahta', t: 'Deniz’in her sabah altıda tebeşirle yazdığı tahta.', sonuc: 'dogru', tepki: 'Kerem tahtadaki “Bugünün kahvesi: İnat” yazısını okuyor. Gülüyor. “Bunu Karaköy’e götüremem” diyor.' },
        { id: 'bulent', ad: 'Bülent', t: 'Krem rengi, huysuz kahve makinesi.', sonuc: 'komik', tepki: 'Bülent tam o anda tıslıyor. Kerem bir adım geri çekiliyor. “Bu da gelir mi?” diye soruyor.' },
        { id: 'kart', ad: 'Defne’nin kartviziti', t: 'Tezgâhta unutulmuş. “Lobi” yazan bir proje.', sonuc: 'yanlis', tepki: 'Kerem kartı ters çeviriyor. “Bunu bana neden gösterdin?” diyor. “Bu Telve değil.”' }],
        sonucMetni: { dogru: 'Kerem anahtarlığı tezgâhta bırakıyor ama fincanını Deniz’e geri itiyor.', yanlis: 'Kerem omuz silkiyor. “Ben yine de teklifimi yaptım” diyor.', komik: 'Kerem gülerek Bülent’e selam veriyor.' } },
      choices: [
        { t: 'Kerem’e Telve’yi gösterdin.', to: 'e3k', sonuc: 'dogru', set: 'g5_telve_kok', adim: 'p5_ayaz.telve', guven: { deniz: +1 } },
        { t: 'Kerem yine de teklifini yaptı.', to: 'e3k', set: 'g5_telve_tasinir' }] },

    e3k: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Kerem gidiyor. Deniz bakır cezveli anahtarlığı parmağında çeviriyor, sonra tezgâhın altındaki çekmeceye koyuyor ve çekmeceyi kapatmıyor.'],
      ['deniz', 'On bir yıl. Hiç kapatmadım burayı. Ama mühürlü bir binanın altında on iki yıl olur mu, bilmiyorum.'],
      ['deniz', 'Sen ne dersin? Senin fikrin. Sadece bir kere soracağım.']],
      soru: 'Deniz’e ne diyorsun?',
      ipucu: 'Deniz bir kere soruyor. Ona gitmesini söylersen kendi kafesine kavuşabilir; kalmasını söylersen bu sokak onunla kalır.',
      choices: [
        { t: '“Git, dene. Bir ay. Telve kaçmaz.”', to: 'e4', set: 'k5_deniz_git',
          buyuk: 'Deniz’e Karaköy’ü denemesini söyledin.' },
        { t: '“Kal. Bu sokak sensiz bir sokak olmaz.”', to: 'e4', set: 'k5_deniz_kal', guven: { deniz: +1 },
          buyuk: 'Deniz’den kalmasını istedin.' }] },

    e4: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Deniz başını sallıyor. “Bir ay” diyor. “Bir ay sonra dönersem tahtaya ‘Döndüm’ yazarım.” Anahtarlığı cebine koyuyor.', 'k5_deniz_git'],
      [N, 'Deniz uzun süre sana bakıyor. Sonra anahtarlığı çekmeceden alıp tezgâhın en dibine, kahve çekirdeklerinin arkasına itiyor. “Kalırım” diyor. “Ama söz verme bana. Ben söz tutarım.”', 'k5_deniz_kal'],
      [N, 'Akşamüstü karşı binadasın. Aras’ın salonunda bakır saçlı, uzun paltolu bir kadın piyanonun kenarına yaslanmış.'],
      ['lale', 'Lale. Prodüktörüm. Aras’la konservatuvarda düet yapardık. Festival videosunu ikizler internete koymuş, yüz binlerce kişi izledi.'],
      ['lale', 'Bir banka bu şarkıyı reklam için istiyor. İyi para. Aras’ın dedesinin ameliyatını karşılar.'],
      ['aras', 'Dedem dün banyoda düştü. Kalçası kırıldı. Ameliyat, sonra özel bakım. Dairemi satamıyorum; şerh var.'],
      [N, 'Aras sana dönüyor. Şarkının sonu ya teneke kutuda ya onun elinde. Ama şarkının kendisi bir reklam olabilir artık.'],
      ['aras', 'Sen ne dersin? Bu şarkı benim değil sadece. Bir yaz ikimizindi.']],
      soru: 'Aras şarkıyı satsın mı?',
      ipucu: 'Şarkıyı satarsa dedesi kurtulur ama şarkı herkesin olur. Satmazsa şarkı sizin kalır ama bir yolu bulunmalı.',
      choices: [
        { t: '“Sat. Deden şarkıdan önemli.”', to: 'e4a', set: 'k5_sarki_sat',
          buyuk: 'Aras’a şarkıyı satmasını söyledin.' },
        { t: '“Satma. Başka bir yol buluruz. Bu şarkı bizim.”', to: 'e4b', set: 'k5_sarki_tut', guven: { aras: +1 },
          buyuk: 'Aras’a şarkıyı satmamasını söyledin.' }] },

    e4a: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Aras başını eğiyor. Lale sözleşmeyi piyanonun üstüne koyuyor; Aras imzalarken eli bir an duruyor, sonra adını yazıyor.'],
      ['lale', 'Söyleyen ben olacağım. Aras hiç şarkı söylemez zaten. Ben söylerim, o çalar. Eskiden olduğu gibi.'],
      [N, 'Lale Aras’ın omzuna dokunuyor; Aras çekilmiyor. Buzdolabının kapağındaki kâğıt kuş hafifçe sallanıyor.']],
      next: 'e4c' },

    e4b: { set: 'apartman', mood: 'apartman', on: ['aras', 'lale'], lines: [
      [N, 'Aras sözleşmeyi Lale’ye geri uzatıyor. Lale şaşırmıyor; yalnızca bir kaşını kaldırıyor.'],
      ['lale', 'On yıl önce de böyle yapmıştın. Bir şarkıyı birine saklıyordun. Hâlâ aynı şarkı mı?'],
      ['aras', 'Aynı şarkı.'],
      [N, 'Lale gidiyor. Aras pencereye yürüyüp karşıya, senin pencerene bakıyor. “Bir yol bulacağız” diyor. “Bulamazsak ben bulamam, sen bulursun.”']],
      next: 'e4c' },

    e4c: { set: 'bahce', mood: 'gece', on: ['aras'], lines: [
      [N, 'Gece yarısı çatıya çıkıyorsun. Karşı binanın çatısında Aras oturuyor; aranızda yalnızca sokağın boşluğu ve Hüsnü Efendi’nin kalın halatı var.'],
      ['aras', 'O yaz bacağım alçıdaydı. Her gün bir not bekledim. Bir gün gelmedi. Ertesi sabah dokuzda kapındaydım; alçı yeni çıkmıştı, merdivenleri topallayarak çıktım.'],
      ['aras', 'Kapını Saniye Hanım açtı. “Gittiler” dedi. “Eskişehir’e.” Bana bir lokum verdi. O lokumu hâlâ hatırlıyorum, tadını değil, ağırlığını.'],
      [N, 'Aras pantolonunun paçasını hafifçe çekiyor. Sağ ayak bileğinde soluk, uzun bir ameliyat izi var.'],
      ['aras', 'Sinemada şarkıyı bitirdiğinde salonda bir saniye kimse nefes almadı. Ben de. O dört notayı on yedi yıl aradım.', 'k3_nota_ver'],
      ['aras', 'Sinemada şarkı yine sustu. Salonda herkes sana baktı. Ben de baktım. Sonu sendeyse, bir gün verirsin. Beklerim. Ben beklemeyi bilirim.', 'k3_nota_sakla'],
      ['aras', 'Festival akşamı gelmedin. Ege’yle vapura binmişsin. Kimse bana söylemedi; Hüsnü Efendi’nin defterinde gördüm.', 'k3_ege_git']],
      ipucu: 'Aras o yazı anlattı. Ne söylediğin, o yazın bugüne ne kadar taşınacağını belirler.',
      choices: [
        { t: '“O sabah ben de seni bekledim. Annem beni götürdü.”', to: 'e5', set: 'p5_aras_yaz', guven: { aras: +1 } },
        { t: '“On yedi yıl çok uzun, Aras.”', to: 'e5', set: 'p5_aras_uzun' }] },

    e5: { set: 'sokak', mood: 'gece', on: ['defne', 'ege'], lines: [
      [N, 'Gece yokuşu inerken iki numaranın balkonunda iki kişi görüyorsun. Ege ve Defne; Defne’nin elinde bir tablet, Ege’nin elinde bir çakıl taşı.'],
      ['defne', 'Ege, mühür bize yaradı. Fiyatlar yarıya indi. Sen bu binayı istiyordun, ben de seni.'],
      [N, 'Defne bunu yüksek sesle söylüyor; sokakta seni görmüş, bilerek söylüyor. Ege bir şey demiyor, çakıl taşını avucunda çeviriyor.'],
      ['ege', 'Lizbon’da tanıştık. Bütün binalarda bir pencere çizdiğimi ilk o fark etti. Pencerenin kimin olduğunu ilk o anladı.']],
      ipucu: 'Defne bir şey söyledi ki sana söyledi. Ne yaptığın, onun sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Balkona bak: “İyi geceler, Defne Hanım.”', to: 'e6', set: 'defne_ege' },
        { t: 'Hiçbir şey demeden yürü.', to: 'e6', set: 'defne_ask' },
        { t: '“Bodrumdaki çatlağı biliyor musunuz?” diye seslen.', to: 'e6', set: 'defne_bodrum', if: 'delil_catlak' }] },

    e6: { set: 'bahce', mood: 'safak', on: ['anne'], lines: [
      [N, 'Defne gülümsüyor, tabletini kapatıyor. “İyi geceler” diyor. “Siz de iyi uyuyun; bina sağlam olduğu sürece.”', 'defne_ege'],
      [N, 'Defne tabletine eğiliyor. “Çatlak mı?” diyor. “Bilmiyorduk. Ama bu iyi haber. Çatlak, indirim demek.”', 'defne_bodrum'],
      [N, 'Ertesi sabah çatıda annenle çay içiyorsunuz. Kasım güneşi soğuk ama parlak. Annen çantasından sararmış bir zarf çıkarıyor.'],
      ['anne', 'Babanın son mektubu. Tek bir kelime: “Geliyorum.” Hiç gelmedi. Köln’de başka bir aile kurmuş. Ben bunu sana hiç söylemedim.'],
      ['anne', 'Saniye’nin dairesi… o daire benim yüzümden senin değil. Bir gün anlatacağım. Bugün değil.'],
      [N, 'Annen cümlesini bitirmiyor. Zarfı katlayıp çantasına koyuyor.']],
      ipucu: 'Annen bir şeyin ucunu gösterdi. Üstüne gitmek ya da beklemek, ona ne kadar güvendiğini gösterir.',
      choices: [
        { t: '“Anlatırsın. Ben buradayım.”', to: 'e7', set: 'anne_affet', guven: { nermin: +1 } },
        { t: '“Babaannemin dairesine ne oldu, anne?”', to: 'e7', set: 'anne_saniye' },
        { t: '“Eskişehir’e dön, anne. Bu benim derdim.”', to: 'e7', set: 'anne_git' }] },

    e7: { set: 'bahce', mood: 'gece', on: ['bayram', 'husnu'], lines: [
      [N, 'Annen başını sallıyor. “Bugün değil” diyor yeniden. Gözü karşı pencerede.', 'anne_saniye'],
      [N, 'Annen ertesi sabah otobüse biniyor. Yolcu ederken paltosunu yanlış iliklemiş; düzeltmiyorsun.', 'anne_git'],
      [N, 'Kasımın son cuma akşamı çatıda kestane gecesi. Hüsnü Efendi mangalı yakmış, Nermin Hanım battaniyeleri dağıtıyor. Bayram Bey korkuluğun başında, elinde bir dürbün.'],
      ['bayram', '1999’da Yalova seferindeydim. Deprem gecesi. Karım Gölcük’teydi, kız kardeşinde. Ben denizdeydim. Vapur sallandı, ben anlamadım.'],
      ['bayram', 'Sabah limana yanaştığımda Gölcük yoktu. Bir bina ayakta kalmamış. Kaptan en son iner; ben de en son indim. Çok geç.'],
      [N, 'Bayram Bey dürbünü aşağı, bodrumun penceresine çeviriyor. Şapkasındaki sırma çapa mangalın ışığında parlıyor.'],
      ['husnu', 'Kaptanım, kestaneler yanıyor.']],
      ipucu: 'Bayram Bey bir şey anlattı ki kimseye anlatmamıştı. Ona ne dediğin, bir gün başka bir şeyi anlatıp anlatmayacağını belirler.',
      choices: [
        { t: '“Bodruma neden bakıyorsunuz, kaptanım?”', to: 'e7b', set: 'bayram_sordu', adim: 'p5_ayaz.bayram' },
        { t: 'Bir şey deme. Yanında dur, kestaneyi soy.', to: 'e7b', set: 'bayram_sessiz', adim: 'p5_ayaz.bayram', guven: { nermin: +1 } },
        { t: '“Bodrumda çatlağı tebeşirle siz mi işaretlediniz?”', to: 'e7b', set: 'bayram_catlak', if: 'delil_catlak', adim: 'p5_ayaz.bayram' }] },

    e7b: { set: 'bahce', mood: 'gece', on: ['bayram'], lines: [
      ['bayram', 'Bir binaya bakmak suç mu, tayfa? Ben her binaya bakarım. Ayakta mı diye.', 'bayram_sordu'],
      [N, 'Bayram Bey dürbünü indirip sana bir kestane uzatıyor. “Sıcak” diyor. “Dikkat et.”', 'bayram_sessiz'],
      [N, 'Bayram Bey bir an kıpırdamıyor. Sonra dürbünü indirip “Kestaneler yanıyor” diyor ve mangalın başına gidiyor. Cevap vermiyor.', 'bayram_catlak'],
      [N, 'Gece yarısına doğru çatı boşalıyor. Bayram Bey en son iniyor; merdivenin başında durup bir kez daha aşağıya, bodrumun karanlık penceresine bakıyor.']],
      next: 'e8' },

    e8: { set: 'kafe', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Kasımın son gecesi Telve’nin televizyonunda bir banka reklamı başlıyor. Müzik bir piyano. Ekranın altında küçük harfler: “Müzik Aras Yalın, söyleyen Lale.”', 'k5_sarki_sat'],
      [N, 'Kasımın son gecesi karşı binanın penceresinde bir ilan asılı: “Satılık.” Aras şerhe rağmen bir alıcı aramaya başlamış.', 'k5_sarki_tut'],
      [N, 'Deniz bardağı tezgâha bırakıp sana bakıyor. Karşıda Aras’ın lambası bir kere yanıp sönüyor. Bir daha. Bir daha.'],
      [N, 'Üç kere. Bu işareti hiç konuşmadınız. Ama bu sefer bekle demiyor; başka bir şey söylüyor.']],
      gelecek: 'Aralık. Bir banka bütün sokağa yapay kar yağdıracak, bir mavi dosya açılacak ve gece yarısı biri yalan bir itirafta bulunacak.' }
  }
};
