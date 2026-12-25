import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 6: "Dokuzuncu Kat"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: resmi_daire (Vatan, gece), sokak (plazanın önü, üst geçit), ofis (12. kat, 9. kat), kafe (plazanın zemin katı), apartman/gergin (yangın merdiveni), ev.
// KARAKTERLER: rustem, duru, kuzey, serkan, cuneyt.
// Okunan önceki bayraklar: k5_hat_kur / k5_hat_duru / k5_hat_yok, k4_panel_foto, k1_cagri_uzun / k1_cagri_kisa, k3_izin_dogru, muzik_serkan, serkan_evet.
// Büyük kararlar: k6_liste_foto / k6_liste_al / k6_liste_rustem (f3), k6_nevin_sen / k6_nevin_kod / k6_nevin_kotu (f5).
// Küçük bayraklar: g6_savci_ikna / g6_savci_bos, serkan_takip / serkan_kuzey / serkan_masa, g6_rustem_saat / g6_rustem_karisik, duru_saril / duru_kuzey / duru_sus.
// Delil: liste (k6_liste_foto, k6_liste_al; k6_liste_rustem yolunda baskında).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'c6_dokuz', ad: 'Dokuzuncu kat', alt: 'Duru içeride, sen on ikinci katta onun kulağındasın. Saat on dörtte baskın var.',
      adimlar: [{ id: 'savci', ad: 'Savcıyı ikna et' }, { id: 'liste', ad: 'Listeyi bul' }, { id: 'sira', ad: 'Tutanağı yaz' }], gerek: 2,
      odul: { guven: { duru: +1 }, not: 'Duru sana daha çok güveniyor · sezon ipucu: listeyi biri on ikinci kattan dışarı aktarmış.' } }],
  onceki: [
    ['Sabahat Teyze altın gününde doğruyu söyledi. On iki kadın kalktı, ona sarıldı.', 'k5_gun_itiraf'],
    ['Altın gününe sahte altın koydunuz. Mor ışıkta hepsinde bir S var.', 'k5_gun_sahte'],
    ['Kırkıncı yıl altın günü ertelendi. Saadet Hanım musluğu açtı, su akıyordu.', 'k5_gun_ertele'],
    ['Altın Günü Hattı’nın ucuna kendi numaranı yazdın.', 'k5_hat_kur'],
    ['Altın Günü Hattı’nı Duru’ya bıraktın.', 'k5_hat_duru'],
    ['Sahte kargocu yakalandı. Telefonunda “Teslim noktası: Kat 9.”']],
  nodes: {
    g6soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Üç kâğıt öğütücü aynı anda çalışıyor. Ağızlarında mavi bir logonun yarısı görünüyor, sonra o da kayboluyor.'],
      [N, 'Bir masanın üstünde kaktüslü bir yazıcı, yanında bir çıktı yığını. En üstteki sayfada otuz yedinci satır sarıyla çizilmiş.'],
      [N, 'Bir el o sayfayı öğütücüye uzatıyor.']],
      next: 'f0' },

    f0: { set: 'resmi_daire', mood: 'gece', bolum: 'Bölüm 6 · Dokuzuncu Kat', on: ['rustem', 'duru', 'kuzey'], lines: [
      [N, 'Pazar akşamı Vatan. Rüstem’in panosunda kırk ikinci fotoğrafın artık bir yüzü var: sol kaşında yara izi olan sahte kargocu. Altında “Kat 9” yazıyor.'],
      ['rustem', 'Netiş yarın yeni temsilci alıyor. Bir ilan vermişler: “Tecrübeli, sesi güzel.” Duru Hanım başvurmuş, telefonda. Sabah dokuzda içeride.'],
      ['duru', 'Cumartesi “Başvur” dedin. Başvurdum. Bir saatte aradılar; sesimi beğendiler.', 'c5_duru_basvur'],
      ['duru', 'Tehlikeli dedin. Haklıydın. Ama Rüstem’le bir plan yaptık; plansız girmiyorum.', 'c5_duru_tehlike'],
      ['duru', 'Bir sigorta şirketinden geliyormuşum. Adım Derya. Sesim biraz daha kalın, biraz daha yorgun. Derya sigara içer.'],
      ['rustem', 'Sen on ikinci katta, onun kulaklığında olacaksın. Kuzey yangın merdiveninde, ışık çantasıyla. Kimse kahramanlık yapmıyor.'],
      [N, 'Altın Günü Hattı dün gece üç kez çalışmış. Üç teyze, üç sahte savcı; hepsi zincirin ucunda senin numaranda bitmiş.', 'k5_hat_kur'],
      [N, 'Altın Günü Hattı dün gece üç kez çalışmış. Duru üçünü de bir teyze sesiyle oyalamış.', 'k5_hat_duru'],
      ['rustem', 'Arama izni yarın saat on dörtte. Savcıyı öne çekmek için elimde yeni bir şey olması lazım. Bir şey verin.'],
      ['rustem', 'Kargocunun telefonunda “Teslim tamam abi” diyen Duru Hanım’dı, değil mi? Savcı Bey kuryesini hâlâ serbest sanıyor. Bu bize bir gün kazandırdı.', 'c5_tel_duru']],
      next: 'g6kanit' },

    g6kanit: { set: 'resmi_daire', mood: 'gece', on: ['rustem', 'duru', 'kuzey'], lines: [
      [N, 'Masanın üstüne telefonlarınızı ve ceplerinizi boşaltıyorsunuz.']],
      ipucu: 'Bir savcıyı bir hikâye değil, bir kart ya da bir ekran ikna eder.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Savcı için Rüstem’e ne veriyorsun?', esyalar: [
        { id: 'muzik', delil: 'muzik', sonuc: 'dogru', tepki: 'Rüstem videoyu üçüncü kez izliyor. “Kat 9, Netiş, bir hat beklemede” diyor. “Ve müzik. Savcı bunu sever.”' },
        { id: 'kart', delil: 'kart', sonuc: 'dogru', tepki: 'Rüstem kartın dolum kayıtlarını yazdırıyor. “Her sabah dokuzu çeyrek geçe, Mecidiyeköy” diyor. “Asansörde dokuz. Bir de kameralar.”' },
        { id: 'metin', delil: 'script', sonuc: 'yanlis', tepki: 'Rüstem notlarını okuyup başını sallıyor. “Bunu biliyoruz” diyor. “Savcı yeni bir şey istiyor.”' },
        { id: 'pecete', ad: 'Kanaryalı peçete', t: 'Duru’nun çizdiği.', sonuc: 'komik', tepki: 'Rüstem peçetedeki kanarya çizimine bakıyor. “Paşa mı bu?” diyor. Duru “Paşa” diyor. Rüstem peçeteyi panoya iğneliyor.' }] },
      choices: [
        { t: 'Rüstem’e savcı için bir şey verdin.', to: 'g6kanit2', sonuc: 'dogru', set: 'g6_savci_ikna', adim: 'c6_dokuz.savci', guven: { rustem: +1 } },
        { t: 'Rüstem kanaryayı panoya astı.', to: 'g6kanit2', sonuc: 'komik', set: 'g6_savci_pecete', guven: { duru: +1 } },
        { t: 'Rüstem’in elinde yeni bir şey yok.', to: 'g6kanit2', set: 'g6_savci_bos' }] },

    g6kanit2: { set: 'resmi_daire', mood: 'gece', on: ['rustem', 'duru', 'kuzey'], lines: [
      [N, 'Kuzey ışık çantasının fermuarını açıp kapatıyor. Duru bir sigara çıkarıp yakmadan parmaklarının arasında tutuyor; Derya’nın alışkanlığı, bir gecede edinilmiş.'],
      ['duru', 'Ben aslında hiç sigara içmedim. Derya içiyor. Yarın sabah Derya içeri giriyor, ben burada kalıyorum.'],
      ['rustem', 'Savcıyı arıyorum. Belki on üçe çeker. Belki.', 'g6_savci_ikna'],
      ['rustem', 'Peki. On dört. On dörde kadar kimse kahramanlık yapmıyor.', '!g6_savci_ikna']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Derya’yı sevdim.', y: 1, cevap: 'Ben de. Sert kadın.' }, { t: '(sigarayı al)', y: 0 }, { t: 'İstersen gitme.', y: -1, cevap: 'Gidiyorum. Sabahat Teyze için.' }] }],
      next: 'f0b' },

    f0b: { set: 'ev', mood: 'gece', on: ['duru', 'sabahat'], lines: [
      [N, 'Gece on. Sabahat Teyze’nin salonunda Duru ayna karşısında. Sabahat Teyze dolaptan naftalin kokulu, omuz vatkalı, lacivert bir ceket çıkarmış.'],
      ['sabahat', 'Seksen yedide diktim bunu, bir sigortacı hanıma. Almaya gelmedi. Derya’ya olur.'],
      [N, 'Duru ceketi giyiyor. Omuzları iki parmak genişliyor; aynadaki kadın bir an gerçekten kırk yaşında, iki kez boşanmış biri.'],
      ['duru', 'Bilmiyorum. Rüstem gri bir ceket demişti. Dikkat çekmeyecek bir şey.'],
      [N, 'Sabahat Teyze ceketin yakasını düzeltip geri çekiliyor. Sana bakıyor; kararı sana bırakıyor.'],
      [N, 'Kuzey kapının pervazına yaslanmış, ikisine bakıyor. “Işık bu ceketi sever” diyor, yalnızca.'],
      [N, 'Ceketin cebinden neredeyse kırk yıllık bir terzi fişi çıkıyor: “Sigortacı hanım, prova üç.” Sabahat Teyze fişi okuyup gülümsüyor.']],
      ipucu: 'Bir ceket bir yalanı taşır ya da ele verir. Ne seçtiğin, dokuzuncu katta Duru’ya nasıl bakılacağını değiştirebilir.',
      choices: [
        { t: '“Sabahat Teyze’nin ceketi. Derya bunu giyerdi.”', to: 'f1', set: 'c6_ceket_sabahat', guven: { sabahat: +1 } },
        { t: '“Gri ceket. Kimse dönüp bakmasın.”', to: 'f1', set: 'c6_ceket_gri', guven: { rustem: +1 } },
        { t: '“Ceketin içine gizli bir cep dikin teyze. Telefon sığsın.”', to: 'f1', set: 'c6_ceket_cep', guven: { sabahat: +1, duru: +1 } }] },

    f1: { set: 'sokak', on: ['duru', 'kuzey'], lines: [
      [N, 'Pazartesi sabahı sekizi elli geçe plazanın önü. Turnikeler, kahve kuyrukları, sigara içenler. Duru siyah bir pantolon giymiş, saçlarını sıkıca toplamış.'],
      ['duru', 'Derya. Ben Derya. Derya kırk yaşında, iki kez boşanmış, sigortacılığı bırakmış. Derya korkmaz.'],
      [N, 'Kuzey bir ışık çantasıyla “bakım” yeleği giymiş, yangın kapısının önünde duruyor. Sana başıyla selam veriyor.'],
      [N, 'Duru’nun omuzlarında Sabahat Teyze’nin vatkalı ceketi; siyah pantolonla tuhaf ama inandırıcı. Turnikedeki güvenlik görevlisi ona “Buyurun hanımefendi” diyor.', 'c6_ceket_sabahat'],
      [N, 'Duru ceketin iç cebine dokunuyor. Sabahat Teyze gece yarısı bir cep dikmiş; telefon tam sığıyor, düğmesi bile var.', 'c6_ceket_cep'],
      [N, 'Duru sana dönüp kulaklığını takıyor, minicik, saçının altında. “Beni duyuyor musun?” diye fısıldıyor. Sesi kulağının dibinde, kendi düşüncen kadar yakın.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Derya korkmaz.', y: 1, cevap: 'Korkmaz. Ben korkarım, o korkmaz.' }, { t: '(ceketini düzelt)', y: 1 }, { t: 'Duru, emin misin?', y: -1, cevap: 'Duru değil. Derya.' }] }],
      next: 'f2' },

    f2: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'Dokuz, on ikinci kat. Masan, kulaklığın bir kulağında; öbür kulağında Duru’nun hattı. Serkan Bey cam bölmesinde, bugün panjurları inik.'],
      [N, 'Serkan Bey cam bölmeden çıkıp masanın önünden geçiyor. Durmuyor, sana bakmıyor. Tableti ilk kez elinde değil.', 'k3_izin_dogru'],
      [N, 'Serkan Bey cam bölmeden çıkıp masanın önünden geçiyor ve kulaklığına bakıyor. “Kampanya listesi bugün geliyor” diyor. “Hazır ol.”', 'serkan_evet'],
      [N, 'Duru’nun kulaklığından dokuzuncu katın sesleri geliyor: öğütücüler, otuz kişinin aynı anda konuştuğu bir oda, bir kadın sesi: “Derya Hanım, buyurun, masanız burası.”']],
      next: 'f2b' },

    f2b: { set: 'ofis', lines: [
      [N, 'Kulaklığına bir çağrı düşüyor. Yaşlı bir adam, Bakırköy. Kargosunu sormuyor; sesi titriyor.'],
      [N, '“Kızım, oğlum, dün bir savcı aradı. Bugün yine arayacakmış. Sizin şirketinizden bir kargo bekliyordum, onlar nasıl bildi?”'],
      [N, 'Serkan Bey’in panjurları inik. Ekranda sayaç kırk saniyeyi geçiyor; ortalaman kızarıyor. Öbür kulağında Duru dokuzuncu katta bir masaya oturuyor.'],
      [N, 'Amca bir kere daha soruyor: “Onlar nasıl bildi evladım?” Bunun cevabını sen de bilmiyorsun. Henüz.'],
      [N, 'Arkada bir televizyon sesi, bir de çaydanlığın düdüğü. Amca “Dur, çayım taştı” diyor ama kapatmıyor.']],
      ipucu: 'Bir amca, bir sayaç, iki kulaklık. Ne yaptığın, bu adamın bugün kime kapı açacağını değiştirebilir.',
      choices: [
        { t: 'Altın Günü Hattı’nın numarasını ver: “Biri ararsa önce burayı arayın.”', to: 'f3', set: 'c6_amca_hat', guven: { sabahat: +1 } },
        { t: '“Kapatın ve 155’i arayın. Şimdi. Ben de bekliyorum.”', to: 'f3', set: 'c6_amca_155' },
        { t: 'Adamın numarasını Rüstem için not al, çağrıyı metinle kapat.', to: 'f3', set: 'c6_amca_not', guven: { rustem: +1 } }] },

    f3: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Bakırköy’deki amcanın numarası post-it’te, monitörünün kenarında. Rüstem’e atacaksın.', 'c6_amca_not'],
      [N, 'Saat on. Duru’nun kulaklığı senin kulağında, dokuzuncu kat üç kat aşağıda ama kafanın içinde.'],
      ['duru', 'Bir yazıcı var. Kaktüslü. Bir çıktı yığını. “Kargoyol · 65+ · telefonla iletişim tercihli.” Altı yüz isim. Sütun başlıkları bizim sistemin başlıkları.'],
      ['duru', 'Otuz yedinci satır. Sabahat Teyze. Adres, telefon, doğum tarihi. Bir de not: “14 Kasım, görüşme olumlu, sesi yorgun.”'],
      [N, 'On dört Kasım. O gün Sabahat Teyze’yle bir kargo için konuşmuştun, Kargoyol’un hattında. O çağrının notunu sen yazmıştın.'],
      ['duru', 'Ne yapayım? Çabuk. Masa bana dönüyor.']],
      ipucu: 'Bir listeyi bugün kim alırsa, o listenin bir mahkemede kimin elinden çıkacağı da belli olur.',
      choices: [
        { t: '“Telefonunla çek. Sadece ilk sayfayı ve otuz yedinci satırı.”', to: 'f3b', set: 'k6_liste_foto', delil: 'liste', adim: 'c6_dokuz.liste', guven: { rustem: +1 },
          buyuk: 'Duru’ya listenin fotoğrafını çektirdin.' },
        { t: '“Bir sayfasını al. Metninin arasına koy.”', to: 'f3b', set: 'k6_liste_al', delil: 'liste', adim: 'c6_dokuz.liste', guven: { duru: +1, rustem: -1 },
          buyuk: 'Duru’ya listenin bir sayfasını aldırdın.' },
        { t: '“Dokunma. Yerini söyle, Rüstem on dörtte alsın.”', to: 'f3b', set: 'k6_liste_rustem', guven: { duru: +1 },
          buyuk: 'Duru’ya listeye dokunmamasını söyledin.' }] },

    f3b: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Duru telefonunu metin dosyasının arkasına alıyor. Bir klik, iki klik. Yazıcı bir sayfa daha basıyor; sesi klikleri örtüyor.', 'k6_liste_foto'],
      [N, 'Duru sayfayı katlayıp metin dosyasının arasına sıkıştırıyor. Bir masa sandalyesi gıcırdıyor; Duru’nun nefesi kulaklıkta duruyor.', 'k6_liste_al'],
      ['duru', 'Biri arkamda. “Derya Hanım, bu yazıcı sizin değil.” Tamam. Tamam, özür dilerim.', 'k6_liste_al'],
      [N, 'Duru yazıcıdan uzaklaşıp masasına oturuyor. “Kaktüsün yanında, alt rafta” diye fısıldıyor. “On dörde kadar orada durur mu bilmiyorum.”', 'k6_liste_rustem'],
      [N, 'Sabahat Teyze’nin adının bir listede, bir satırda, senin bir zamanlar yazdığın bir notla durduğunu düşünüyorsun. Midene bir şey oturuyor.'],
      [N, 'Duru telefonu Sabahat Teyze’nin diktiği iç cebe kaydırıp düğmeyi ilikliyor. Kulaklıkta düğmenin küçük sesi bile duyuluyor.', 'c6_ceket_cep']],
      next: 'f3c' },

    f3c: { set: 'kafe', on: ['cuneyt'], lines: [
      [N, 'On bir, plazanın zemin katı. Cam vitrinli bir kahveci; kulaklıklı insanlar kuyrukta. Sen de bir kahve almak için iniyorsun, Duru’nun hattı kulağında.'],
      [N, 'Önünde kömür grisi takım, limon kolonyası. Adam dönüp sana gülümsüyor; asansördeki kibar ses.'],
      ['cuneyt', 'Yine karşılaştık. Kargoyol, değil mi? On ikinci kat. Siz yaşlılarla iyi konuşuyorsunuz, öyle duydum.'],
      ['cuneyt', 'Nevin Hanım nasıl? Moda’daki. Kanaryası Paşa. Yedi dakika kırk iki saniye konuşmuşsunuz. Az kişi o kadar sabırlıdır.', 'k1_cagri_uzun'],
      ['cuneyt', 'Bazen bir çağrıyı kısa kesmek en iyisidir. Kimse bağlanmaz. Kimse üzülmez.', 'k1_cagri_kisa'],
      [N, 'Kahvesini alıp gidiyor. Kasiyere “Arkamdakinin kahvesi de benden” diyor, seni göstererek. Sonra asansöre biniyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kim söyledi?', y: 0, cevap: 'Bir kuş. Belki bir kanarya.' }, { t: '(kahveni bırak)', y: 0 }, { t: 'İşim bu.', y: 0, cevap: 'Benim de.' }] }],
      next: 'f4' },

    f4: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'On bir buçuk. On ikinci kat. Serkan Bey cam bölmesinden çıkıyor; elinde tablet yok, avucunda mavi bir USB bellek var. Asansöre değil, yangın kapısına yürüyor.'],
      [N, 'Duru’nun kulaklığında dokuzuncu katta biri “Cüneyt Bey, yukarıdan geliyor” diyor.'],
      [N, 'Kulaklığında bir müşteri bekliyor. Serkan Bey yangın kapısını itiyor. Kuzey merdivenin aşağısında.']],
      ipucu: 'Bir USB’nin kimden kime geçtiğini görmek, bir gün bir mahkemede bir ismi bağlar.',
      choices: [
        { t: 'Müşteriyi beklemeye al. Kalk, merdivenden in, dokuzuncu kata kadar izle.', to: 'f4b', set: 'serkan_takip', guven: { duru: +1 } },
        { t: 'Kuzey’e yaz: “Serkan iniyor. Mavi USB. Yangın kapısı.”', to: 'f4b', set: 'serkan_kuzey', guven: { kuzey: +1, rustem: +1 } },
        { t: 'Kalk. Serkan Bey’in boş masasına bak. Ekranı kilitli mi?', to: 'f4b', set: 'serkan_masa', guven: { rustem: +1 } }] },

    f4b: { set: 'apartman', mood: 'gergin', on: ['kuzey', 'serkan'], lines: [
      [N, 'Yangın merdiveni: gri basamaklar, yeşil bir çıkış işareti, bir sigara izmariti. Üç kat aşağıda Serkan Bey duruyor; karşısında kömür grisi takımlı adam. USB el değiştiriyor.', 'serkan_takip'],
      [N, 'Kuzey bir kat aşağıda, ışık çantasının içindeki kamerayı açıyor. USB el değiştirirken objektif iki adamın yüzünde. “Çektim” diye yazıyor.', 'serkan_kuzey'],
      [N, 'Serkan Bey’in ekranı kilitli değil. Açık bir pencere: “Dışa aktar: 42 kayıt · kullanıcı ssezer · 15 Kasım 08.12.” Kilitlenmeden önce telefonunla fotoğrafını çekiyorsun.', 'serkan_masa'],
      [N, 'Serkan Bey geri dönüyor. Yüzü bembeyaz, elleri boş. Masasına oturup kulaklığını takıyor; bir şey olmamış gibi.'],
      ['serkan', 'Herkes çağrısına dönsün. Bugün ortalama iki buçuk.']],
      next: 'f5' },

    f5: { set: 'ofis', mood: 'gergin', on: ['cuneyt', 'duru'], lines: [
      [N, 'On iki buçuk. Duru’nun kulaklığından Cüneyt Bey’in sesi geliyor. Asansördeki ses, Savcı Bey’in sesi; bu kez kibar değil.'],
      ['cuneyt', 'Arkadaşlar, bugünün listesi. Moda, yetmiş sekiz, Nevin Hanım. Kanaryası var, adı Paşa. Torunu üniversitede. Derya Hanım, ilk çağrıyı siz yapın, sesiniz güzel.'],
      [N, 'Nevin Hanım. Senin son çağrın; o çağrının kaydı Kargoyol’un sisteminde duruyor.'],
      ['duru', 'Ne yapayım? Bana bir metin verdi. “Savcı Bey” metni. Bir dakika içinde aramam lazım.']],
      ipucu: 'Nevin Hanım’ı kimin aradığı, onun bu telefonu ne zaman kapatacağını belirler.',
      choices: [
        { t: 'Kendi telefonunla Nevin Hanım’ı ara. Şimdi, onlardan önce.', to: 'f5r', set: 'k6_nevin_sen', guven: { sabahat: +1 },
          buyuk: 'Nevin Hanım’ı onlardan önce sen aradın.' },
        { t: 'Duru’ya fısılda: “Metni oku ama yanlış oku. ‘Savcı’ yerine ‘kanarya’ de.”', to: 'f5b', set: 'k6_nevin_kod', guven: { duru: +2 },
          buyuk: 'Duru’ya metni şifreli okuttun.' },
        { t: 'Duru’ya fısılda: “Kötü oku. Kekele. Kendini kapattır.”', to: 'f5b', set: 'k6_nevin_kotu', guven: { duru: +1 },
          buyuk: 'Duru’ya çağrıyı bilerek bozdurdun.' }] },

    f5r: { set: 'ofis', lines: [
      [N, 'Kendi telefonundan Kargoyol’un sistemindeki numarayı arıyorsun. Bir çalış, iki çalış. Nevin Hanım açıyor.'],
      [N, '“Sen misin kızım, oğlum? Çorap giydin mi?” Seni tanıyor; o yedi dakika kırk iki saniye boşa gitmemiş.', 'k1_cagri_uzun'],
      [N, '“Kimsin sen? Kargo mu? Kargocular yalan söyler, hep yarın derler.” Hat kapanıyor. İkinci kez arıyorsun, açmıyor.', 'k1_cagri_kisa'],
      [N, '“Nevin Hanım, birazdan biri sizi savcıyım diye arayacak. Kapatın. Kimseye bir şey vermeyin.” Nevin Hanım “Paşa da duydu” diyor. “İkimiz kapatırız.”', 'k1_cagri_uzun'],
      [N, 'Kulağında Duru’nun hattında bir telefon çalıyor, sonra bir ses: “Bu numara şu an meşgul.”']],
      next: 'f6' },

    f5b: { set: 'ofis', mood: 'gergin', on: ['cuneyt', 'duru'], lines: [
      [N, 'Duru okuyor; titrek ama düzgün. “Nevin Hanım, Emniyet Müdürlüğü’nden arıyorum. Ben Kanarya Bey.” Hattın öbür ucunda bir an sessizlik.', 'k6_nevin_kod'],
      [N, 'Nevin Hanım “Kanarya mı?” diyor. “Benim kanaryam var. Sen kimsin? Kapatıyorum.” Hat kapanıyor. Cüneyt Bey’in sesi Duru’nun arkasından: “Derya Hanım?”', 'k6_nevin_kod'],
      [N, 'Duru kekeliyor, numarayı yanlış söylüyor, metni ters okuyor. Nevin Hanım “Yavrum, sen iyi değilsin” deyip kapatıyor.', 'k6_nevin_kotu'],
      ['cuneyt', 'Derya Hanım, ilk gün, olur. Bir dahakine daha yavaş. Sesiniz güzel ama çok dürüst.'],
      ['cuneyt', 'Bir de ceketiniz. Annem böyle ceketler dikerdi, seksenlerde. Omuz vatkası, el dikişi. Nereden buldunuz?', 'c6_ceket_sabahat']],
      next: 'f6' },

    f6: { set: 'apartman', mood: 'gergin', on: ['kuzey'], lines: [
      [N, 'Saat bir on. Duru’nun kulaklığından Cüneyt Bey’in telefonunun çaldığını duyuyorsun. Kısa bir konuşma, tek bir kelime: “Temizlik.”'],
      [N, 'Bir anda öğütücüler, koşan ayaklar ve kapanan dolaplar. Duru fısıldıyor: “Bir şey oldu. Herkes kâğıt yırtıyor. Biri haber vermiş.”'],
      [N, 'Yangın merdiveninden koşuyorsun; on ikiden dokuza, dokuzdan aşağı. Kuzey bir sahanlıkta yerde oturuyor, kolunu tutuyor.'],
      ['kuzey', 'Düştüm. Bir adam itti, kömür grisi takımlı. Elinde bir çanta vardı, aşağı koştu.'],
      [N, 'Aşağıdan bir motor sesi geliyor. Otoparkın rampasından beyaz bir araba çıkıyor ve köşeyi dönüp kayboluyor.'],
      [N, 'Kim haber verdi? Serkan Bey’e “polis” demiştin. O gün Serkan Bey hemen bir numara çevirmişti.', 'k3_izin_dogru'],
      [N, 'Kim haber verdi? Serkan Bey’e bekleme müziğini sormuştun. O gün yüzü bembeyaz olmuştu.', 'muzik_serkan']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Kolun kırık mı?', y: 1, cevap: 'Değil. Gölgesi kırık.' }, { t: '(yanına diz çök)', y: 1 }, { t: 'Neden peşinden gittin?', y: -1, cevap: 'Kahramanlık yok demişti. Unuttum.' }] }],
      next: 'f6b' },

    f6b: { set: 'apartman', mood: 'gergin', on: ['kuzey'], lines: [
      [N, 'Kuzey’in sağ kolu tuhaf bir açıyla duruyor. Yüzü bembeyaz ama gülümsemeye çalışıyor; dişlerini sıkmış.'],
      ['kuzey', 'Kırılmamıştır. Işıkçılar düşmeyi bilir. Ama şu çantayı tutamıyorum.'],
      [N, 'Kuzey’in alnında ince bir çizik var; kan kaşına kadar inmiş. Elinin tersiyle silip gölgeye bakar gibi duvara bakıyor.'],
      [N, 'Işık çantası bir basamak aşağıda, fermuarı açık. İçindeki kamera hâlâ kırmızı ışıkla yanıp sönüyor; kayıt sürüyor.'],
      [N, 'Yukarıdan, dokuzuncu kattan bir kapı çarpıyor. Aşağıdan otoparkın demir kapısı gıcırdıyor.']],
      ipucu: 'Kuzey yaralı, kamera açık. Önce neye uzandığın, sonra neyin elinde kalacağını belirler.',
      choices: [
        { t: 'Kuzey’in kolunu kendi atkınla boynuna as.', to: 'f7', set: 'c6_kuzey_kol', guven: { kuzey: +1 } },
        { t: 'Önce kamerayı al, kaydı durdur.', to: 'f7', set: 'c6_kamera', guven: { rustem: +1 } },
        { t: 'Rüstem’i ara: “Ambulans ve araba. Beyaz, plakasız.”', to: 'f7', set: 'c6_ambulans' }] },

    f7: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], delil: 'liste', lines: [
      [N, 'Kuzey’in kolu senin atkınla boynuna asılı. Merdivende her basamakta yüzünü buruşturuyor ama yürüyor.', 'c6_kuzey_kol'],
      [N, 'Kameranın son dakikası: merdivende bir el, kömür grisi bir kol, düşen bir ışık çantası. Yüz yok, ama ses var: “Çekil.”', 'c6_kamera'],
      [N, 'Rüstem’in ekibi otoparkın çıkışını kapatmış ama beyaz araba çoktan gitmiş. Ambulans Kuzey için geliyor.', 'c6_ambulans'],
      [N, 'Saat bir buçuk. Savcı izni öne çekti; Rüstem erken geliyor. Dokuzuncu katın cam kapısı açık, otuz dört masa, otuz genç ayakta, elleri havada.', 'g6_savci_ikna'],
      [N, 'Saat iki. Rüstem geliyor. Dokuzuncu katın cam kapısı açık, otuz dört masa, otuz genç ayakta, elleri havada.', '!g6_savci_ikna'],
      [N, 'Öğütücülerin ağzında kâğıt şeritleri. Kaktüslü yazıcının alt rafı boş. Cüneyt Bey yok.'],
      [N, 'Duru köşede Derya’nın ceketini çıkarıp yere atıyor. Rüstem ona bir su uzatıyor.'],
      ['rustem', 'Liste öğütülmüş. Ama Duru Hanım’ın getirdiği elimizde. Gerisini bilgisayarlardan çıkarırız.', '!k6_liste_rustem'],
      ['rustem', 'Liste öğütülmüş. Alt rafta tek bir sayfa kalmış, öğütücüye sığmamış. Otuz yedinci satır. Şans.', 'k6_liste_rustem']],
      next: 'g6sira' },

    g6sira: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      ['rustem', 'Tutanak lazım. Saat saat, kim neyi ne zaman gördü. Sen on ikinci kattan her şeyi duydun.']],
      ipucu: 'Önce yazıcı, sonra USB, sonra Nevin Hanım, sonra o üç kelimelik telefon, en son araba.',
      oyun: { tur: 'sira', soru: 'Günü Rüstem’in tutanağına sırayla yaz.', hata: 3, kartlar: [
        'Saat on: Duru yazıcıda, otuz yedinci satır.',
        'On bir buçuk: Serkan Bey’in avucunda mavi USB.',
        'Cüneyt Bey Nevin Hanım’ı aratıyor.',
        'Bir on: tek kelimelik telefon. “Temizlik.”',
        'Yangın merdiveninde Kuzey düşüyor.',
        'Beyaz araba rampadan çıkıyor.'] },
      choices: [
        { t: 'Günü Rüstem’in tutanağına sırayla yazdın.', to: 'g6sira2', sonuc: 'dogru', set: 'g6_rustem_saat', adim: 'c6_dokuz.sira', guven: { rustem: +1 } },
        { t: 'Tutanakta saatler birbirine girdi.', to: 'g6sira2', set: 'g6_rustem_karisik' }] },

    g6sira2: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      ['rustem', 'Bir on. Tek kelime. Bir telefon. O telefonu kim açtı, onu bulacağım. Biri bu adama haber verdi.', 'g6_rustem_saat'],
      ['duru', 'Yazıcı önceydi. Ben yazıcıdayken Serkan Bey daha inmemişti. Ben de karıştırdım ama.', 'g6_rustem_karisik'],
      [N, 'Rüstem tutanağı katlayıp ceketinin iç cebine koyuyor. Sonra Duru’ya dönüyor; sesi ilk kez yumuşak.'],
      ['rustem', 'Kızım, bugün kırk iki teyzeyi kurtardın. Kimse bilmeyecek. Ben bileceğim.'],
      ['rustem', 'Kuzey’in kamerasında bir ses var: “Çekil.” Asansördeki sesle aynı mı, yarın bilirkişi söyler.', 'c6_kamera'],
      ['rustem', 'Bakırköy’deki amcanın numarasını aldım. Kırk üçüncü dosya o; ama bu sefer ortada verilmiş bir altın yok.', 'c6_amca_not']],
      next: 'f8' },

    f8: { set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], sure: 10, lines: [
      [N, 'Akşam yedi, Mecidiyeköy metrobüs durağının üst geçidi. Aşağıda stop lambaları ve bir nehir gibi akan insanlar.'],
      [N, 'Duru korkuluğa yaslanmış, titriyor. Derya gitmiş; geriye yirmi yedi yaşında, bütün gün başkası olmuş bir kadın kalmış. Kuzey bir adım arkada, kolu askıda.'],
      ['duru', 'Bugün altı saat başka biriydim. Şimdi kendim olmam lazım ve kendimi hatırlamıyorum.'],
      [N, 'Kuzey’in kolu hâlâ senin atkınla boynuna asılı. Sağlam eliyle atkının ucunu düzeltiyor.', 'c6_kuzey_kol']],
      ipucu: 'Bazen birine sarılmak, bazen birini başkasına bırakmak, bazen yalnızca yanında durmak gerekir.',
      choices: [
        { t: 'Duru’ya sarıl. Uzun.', to: 'f8b', set: 'duru_saril', guven: { duru: +2 } },
        { t: 'Kuzey’e başınla işaret et: “Sen.”', to: 'f8b', set: 'duru_kuzey', guven: { kuzey: +1, duru: +1 } },
        { t: 'Bir şey yapma. Duru’nun yanında dur, korkuluğa yaslan.', to: 'f8b', set: 'duru_sus', varsayilan: true, guven: { duru: +1 } }] },

    f8b: { set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], lines: [
      [N, 'Duru’ya sarılıyorsun. Bir an kaskatı, sonra bırakıyor. Yüzü omzunda. “Kendi sesimle ağlıyorum” diyor. “İyi bir şey bu, değil mi?”', 'duru_saril'],
      [N, 'Kuzey sağlam koluyla Duru’nun omzuna dokunuyor. Duru ona dönüp alnını göğsüne yaslıyor. Kuzey sana bakıyor; teşekkür eder gibi, ya da soru sorar gibi.', 'duru_kuzey'],
      [N, 'Korkuluğa yaslanıyorsun. Duru bir süre sonra omzunu seninkine dayıyor. Aşağıdan bir metrobüs geçiyor ve üçünüz de sayıyorsunuz: bir, iki, üç vagon.', 'duru_sus'],
      [N, 'Kuzey’in telefonu çalıyor: Sabahat Teyze. “Kolun ne oldu?” diye bağırıyor, Kuzey daha bir şey söylemeden.']],
      next: 'f8c' },

    f8c: { set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], lines: [
      ['sabahat', 'Kolun mu? Kim yaptı? Hemen buraya gelin. Üçünüz. Çorba var, mercimek. Kimse itiraz etmesin.'],
      [N, 'Kuzey telefonu kulağından uzaklaştırıyor; babaannesinin sesi yine de üst geçidin öbür ucuna kadar gidiyor.'],
      [N, 'Duru gözlerini siliyor. Saat yedi buçuk; Yeldeğirmeni’ne bir saat yol.'],
      ['duru', 'Mercimek. Altı saat Derya oldum, şimdi biri bana mercimek diyor. Ağlayacağım galiba.']],
      ipucu: 'Sabahat Teyze bir çorbayla çağırıyor. Ne dediğin, bu gecenin kimin masasında biteceğini belirler.',
      choices: [
        { t: '“Geliyoruz teyze. Üçümüz.”', to: 'f9', set: 'c6_corba', guven: { sabahat: +1 } },
        { t: '“Kuzey’i yolluyorum, biz yarın geliriz.”', to: 'f9', set: 'c6_corba_kuzey' },
        { t: 'Duru’yu kendi evine götür. Bu gece yalnız kalmasın.', to: 'f9', set: 'c6_duru_ev', guven: { duru: +1 } }] },

    f9: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece on bir. Evin. Kombi tıkırdıyor. Mutfak masasında Kuzey’in sana verdiği sahte bir çeyrek duruyor, mor ışıkta S harfi.', 'k5_gun_sahte'],
      [N, 'Gece on bir. Evin. Kombi tıkırdıyor. Mutfak masasında tuşlu telefon, bütün gün susmuş.', '!k5_gun_sahte'],
      [N, 'Telefonuna Serkan Bey’den bir mesaj düşüyor; şirket hesabından değil, kişisel numarasından.'],
      [N, '“Yarın sabah dokuzda odama gel. Kimseye söyleme. Sana bir teklifim var. İkimiz için de iyi olacak.”'],
      [N, 'Telefonu ters çevirip masaya koyuyorsun. Ekran bir süre daha yanıyor, sonra sönüyor.'],
      [N, 'Sabahat Teyze’nin mercimek çorbası hâlâ midende sıcak. Kuzey kolunu masaya dayayıp iki tabak içmişti; Duru üç.', 'c6_corba'],
      [N, 'Duru kanepende uyuyor; Derya’nın ceketi bir sandalyenin arkasında. Uykusunda bir kere “oğlum” diyor.', 'c6_duru_ev'],
      [N, 'Telefona bir mesaj daha geliyor, Altın Günü Hattı’ndan: “Bakırköy’den bir amca aradı. Savcı yine aramış, amca kapatmış. Sizi sordu.”', 'c6_amca_hat'],
      [N, 'Bakırköy’deki amca akşam Kargoyol’un hattına tekrar aramış; “155’e gittim, sağ olsun o kızın” demiş. Duru söyledi.', 'c6_amca_155']],
      gelecek: 'Serkan Bey yarın sabah dokuzda bir teklif yapacak. Ve beyaz araba hâlâ bir yerlerde.' }
  }
};
