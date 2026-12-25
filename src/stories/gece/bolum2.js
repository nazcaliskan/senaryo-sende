import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 2: "Duvarın Ardındaki Ses"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// İkinci ve üçüncü gün: kutudaki nota cevap, Feride'nin halısı ve 1996 gecesi, sessiz tuşla biten şarkı, Kerem'in dosyasındaki
// imza ve Salih'in ifadesi, elektrik kesintisinde Kerem, çiydeki çıplak ayak izleri, Salih'in kulübesindeki mektup, tepsiyle
// yazışma, arka duvarın önünde gece yarısı. Bitiş: duvarın ardındaki ses adını söyler (`son: true`).
// Bu bölümün cast'ı: ses ("Duvarın ardındaki ses"; sahneye çıkmaz, 3. bölümde Nermin olur).
// Mekânlar: mahzen, kuzguncuk_oda, yali, bahce, iskele (kayıkhane).
// Büyük kararlar: k2_cevap_ad / k2_cevap_soru / k2_cevap_bos (b1, kutuya ne yazdın),
//   k2_mektup_salih / k2_mektup_kerem / k2_mektup_sakla (b5, Salih'in mektubu).
// 1. bölümden okunanlar: k1_soz_*, k1_basamak_*.

export const cast = {
  ses: { ad: 'Duvarın ardındaki ses', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

export const bolum2 = { start: 'g2soguk',
  onceki: [
    ['Salih’e söz verdin: mahzene inmeyecektin.', 'k1_soz_ver'],
    ['Salih’e kuralın nedenini sordun. Cevap vermedi.', 'k1_soz_sor'],
    ['Salih’in kuralına güldün.', 'k1_soz_alay'],
    ['Gece yarısı üçüncü basamağa bastın ve aşağıda bir zil çaldı.', 'k1_basamak_bas'],
    ['Gece yarısı üçüncü basamağı atlayıp mahzene indin. Arka duvarın taşı ılıktı.', 'k1_basamak_atla'],
    ['Gece yarısı mahzen kapısından geri döndün. Kapının öbür yanında biri nefes alıyordu.', 'k1_basamak_geri'],
    ['Üçüncü basamağın altındaki kutuda biri senin adını soruyordu.']],
  gorevler: [
    { id: 'g2_ses', ad: 'Duvarın ardındaki ses', alt: 'Basamağın altındaki biri adını soruyor. Komşun bir şey biliyor, bekçi bir şey saklıyor.',
      adimlar: [{ id: 'cevap', ad: 'Kutuya cevap yaz' }, { id: 'hali', ad: 'Feride’nin halısına bak' }, { id: 'imza', ad: 'Dosyadaki imzayı sına' },
        { id: 'mektup', ad: 'Salih’in sakladığını bul' }, { id: 'duvar', ad: 'Arka duvarın sırrını çöz' }], gerek: 3,
      odul: { not: 'İpucu: duvarın ardındaki kişi otuz yıldır yalnızca Salih’le yazışıyor. Artık seninle de.' } }],
  nodes: {
  g2soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısına iki dakika var. Mahzenin arka duvarına kulağını dayamışsın.'],
    [N, 'Taşın öbür yanında biri nefes alıyor, senden bir karış ötede.'],
    [N, 'Sonra bir kadın sesi fısıldıyor. Bu kez kelimeleri seçebiliyorsun.']],
    next: 'b1' },

  b1: { set: 'mahzen', mood: 'gergin', bolum: 'Bölüm 2 · Duvarın Ardındaki Ses', on: [], soru: 'Kutuya ne yazacaksın?', lines: [
    [N, 'Sabah yedi. Kutu dizlerinin üstünde, kurşun kalem parmaklarının arasında.'],
    [N, 'Salih altıda tepsiyi indirip çıkmış. Seni görmedi, ya da görmezden geldi.'],
    [N, 'Kutudaki sararmış kâğıtların hepsi Salih’e yazılmış kısa sorular: “Hava nasıl?”, “Gül açtı mı?”, “Deniz dondu mu?”'],
    [N, 'Birinin altında Salih’in kocaman büyük harfleri var: “AÇTI. KIRMIZI.” Bir başkasının altında: “DONMADI. DONMAZ.”'],
    [N, 'Şimdi aşağıdaki kişi senin adını soruyor. Kalemin ucu kâğıda değiyor, kalkıyor.']],
    ipucu: 'Adını verirsen aşağıdaki seni tanır. Vermezsen, o da sana kendini vermez.',
    choices: [
      { t: 'Adını yaz: “{ad}. Bir haftalık bekçi.”', to: 'b1b', set: 'k2_cevap_ad', adim: 'g2_ses.cevap', guven: { nermin: +1 },
        buyuk: 'Aşağıdakine adını verdin.' },
      { t: 'Soru yaz: “Sen kimsin?”', to: 'b1b', set: 'k2_cevap_soru', adim: 'g2_ses.cevap',
        buyuk: 'Aşağıdakine adını vermedin, onun adını sordun.' },
      { t: 'Kâğıdı boş bırak, kutuyu kapat.', to: 'b1b', set: 'k2_cevap_bos', guven: { salih: +1, nermin: -1 },
        buyuk: 'Kutuyu boş bıraktın. Aşağıdaki kişi senin sesini bekleyecek.' }] },

  b1b: { set: 'mahzen', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Tahtayı yerine oturtup doğrulurken kapının ağzında Salih’i görüyorsun.'],
    ['salih', 'Söz vermiştin.', 'k1_soz_ver'],
    ['salih', 'Neden diye sormuştun. Cevabı o kutuda değil.', 'k1_soz_sor'],
    ['salih', 'Hayalet arıyorsan yanlış yerdesin.', 'k1_soz_alay'],
    ['salih', 'Ne yazdın?'],
    [N, '“Adımı” diyorsun. Salih gözlerini kapatıp açıyor, başka bir şey demiyor.', 'k2_cevap_ad'],
    [N, '“Kim olduğunu sordum” diyorsun. Salih başını iki yana sallıyor.', 'k2_cevap_soru'],
    ['salih', 'Otuz yıldır o soruyu soran olmadı. Cevap da gelmez.', 'k2_cevap_soru'],
    [N, '“Hiçbir şey” diyorsun. Salih’in omuzları biraz iniyor.', 'k2_cevap_bos'],
    ['salih', 'Feride Hanım seni kahveye çağırıyor. Git. Ben buradayım.']],
    next: 'b2' },

  b2: { set: 'kuzguncuk_oda', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Gözün hep yalıda.', y: 1, cevap: 'Otuz yıldır. Alışkanlık.' }, { t: '(kahveni al)', y: 0 }, { t: 'Beni mi izliyorsun?', y: -1, cevap: 'Yalıyı izliyorum. Sen de içindesin.' }] }],
    lines: [
    [N, 'Feride’nin evi gündüz de loş. Masada iki fincan kahve, sözlükler, yarım kalmış bir çeviri var.'],
    ['feride', 'Gece mahzenin ışığı yandı. Buradan görünüyor.'],
    ['feride', 'Sana bir şey göstereceğim. Daha önce kimseye göstermedim.'],
    [N, 'Duvarın dibine küçük bir halı serili. Kırmızı, lacivert, ortasında beyaz bir merdiven; üçüncü basamağı yok.'],
    ['feride', 'Kapalıçarşı’dan aldım, beş yıl önce. Halıcı “bunları hep aynı adam getirir” dedi. Yaşlı, bıyıklı, şapkalı biri.'],
    [N, 'Bıyıklı ve şapkalı. Bu sahilde öyle bir tek kişi var.']],
    ipucu: 'Halıya bakarsan bir isim, Salih’i sorarsan bir sır, Feride’yi sorarsan bir gece bulursun.',
    choices: [
      { t: 'Halının köşesine eğil.', to: 'b2a', set: 'haliya_bakti', delil: 'hali', adim: 'g2_ses.hali', guven: { iz: +1 } },
      { t: '“Salih neden halı satsın?”', to: 'b2b', set: 'salihi_sordu' },
      { t: '“O gece ne gördün? Otuz yıl önce.”', to: 'b2c', set: 'gordugunu_sordu', guven: { feride: +1 } }] },

  b2a: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'Köşede küçük bir düğüm var, harf gibi atılmış: N.'],
    ['feride', 'N. Nermin.'],
    [N, 'Feride fincanını bırakıyor. Eli halının saçağında kalıyor.'],
    ['feride', 'Kayıp bir kız yeni halı dokuyor. Ben de bunu bile bile beş yıldır bu halıya basıyorum.'],
    [N, 'Halının arkasını çeviriyorsun. Düğümler sıkı, düzgün, sabırlı. Bir sırayı bitirmek bir gece sürer.']],
    next: 'b2d' },

  b2b: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    ['feride', 'Salih’in maaşını kimse ödemiyor. Otuz yıldır. Ev boş, sahibi yok, bekçi yine de her sabah orada.'],
    ['feride', 'Halı satıyorsa bir yerden geliyordur o halılar. Salih’in eli çapa tutar, kirkit tutmaz.'],
    [N, 'Halıya bakıyorsun. Köşesinde, harf gibi atılmış küçük bir düğüm var.'],
    ['feride', 'Sorma bana kimin dokuduğunu. Ben de sormadım. Sorarsam cevabını bileceğim.']],
    next: 'b2d' },

  b2c: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    ['feride', 'Fırtına vardı. Babası Rüştü Bey bağırıyordu, borçları vardı. Kızından bir imza istiyordu.'],
    ['feride', 'Sonra bir kapı çarptı. Sabah kayıkhanenin kapısı açık bulundu, kız yoktu. Polis Salih’i götürdü.'],
    [N, 'Konuşurken gözü bir kere bile yalıdan ayrılmıyor.'],
    ['feride', 'Mahalle sonra bir hikâye uydurdu: paşanın yalısı her kuşakta bir kızını denize verirmiş. Annem bu hikâyeyi hiç sevmezdi.'],
    ['feride', '“Deniz kimseyi almaz” derdi. “İnsanlar alır.”']],
    next: 'b2d' },

  b2d: { set: 'yali', bolum: 'Öğle', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Hoş geldin.', y: 1, cevap: 'Sağ ol. Garip, ev de bunu söylüyor gibi.' }, { t: '(kapıyı tut)', y: 0 }, { t: 'Neden girmedin?', y: -1, cevap: 'Annem yasaklamıştı. Sonra ben kendime yasakladım.' }] }],
    lines: [
    [N, 'Öğlene doğru Feride seninle yalıya geçiyor. Bahçe kapısında bir an duruyor, sonra içeri adım atıyor.'],
    ['feride', 'Otuz yıldır bu salona hiç girmedim. Toz kokusu bile aynı.'],
    [N, 'Piyanonun başına oturuyor. Parmakları tuşların üstünde bir süre bekliyor.'],
    ['feride', 'Nermin bana tek bir şarkı öğretmişti. Başka hiçbir şey çalamam.'],
    [N, 'Çalmaya başlıyor. Ağır, eski bir şarkı; ninniyle marş arası bir şey. Salon bir anda başka bir eve dönüşüyor.'],
    [N, 'Son notaya gelince parmağı ortadaki tuşa iniyor. Ses vermeyen tuşa. Çıt çıkmıyor.'],
    ['feride', 'Hep böyle biter. Nermin son notayı hiç çalmazdı. “O nota benim değil” derdi.']],
    ipucu: 'Bir şarkının son notası bazen başka biri için yazılır.',
    choices: [
      { t: 'Sessiz tuşa bir kez daha bas.', to: 'b2e', set: 'tusa_basti' },
      { t: 'Feride’nin yanına, taburenin ucuna otur.', to: 'b2e', set: 'yanina_oturdu', guven: { feride: +1 } },
      { t: 'Alkışla.', to: 'b2e', set: 'alkisladi' }] },

  b2e: { set: 'yali', on: ['feride'], lines: [
    [N, 'Tuşa basıyorsun. Ses yok ama aşağıda, çok derinde, bir tel geriliyor. Feride yüzüne bakıyor; o da duydu.', 'tusa_basti'],
    [N, 'Taburenin ucuna oturuyorsun. Feride kaymıyor, yer açmıyor; omuzlarınız değiyor. Bir süre ikiniz de tuşlara bakıyorsunuz.', 'yanina_oturdu'],
    [N, 'Alkışlıyorsun. Feride kızarıyor, gülüyor, sonra gülmesi yarıda kalıyor. Bu salonda en son kim alkışlamıştı?', 'alkisladi'],
    ['feride', 'Akşam Kerem gelecekmiş, dosyalarla. Ben gideyim. Onun yanında bu evden konuşamam.'],
    [N, 'Kapıdan çıkarken piyanonun kapağını kendi eliyle kapatıyor. Yavaşça, ses çıkarmadan.']],
    next: 'b3' },

  // Mini oyun (kanıt): Kerem'in dosyasındaki imza.
  b3: { set: 'yali', bolum: 'Akşamüstü', on: ['kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Sağ ol!', y: 1, cevap: 'Sıcak sıcak. Fırından yeni çıktı.' }, { t: '(simidi al)', y: 0 }, { t: 'Rüşvet mi bu?', y: -1, cevap: 'Simit rüşvet sayılmaz. Hukukta yeri yok.' }] }],
    lines: [
    [N, 'Akşamüstü Kerem geliyor. Kolunun altında kalın bir dosya, elinde iki simit var.'],
    ['kerem', 'Biri senin, biri Salih Usta’nın. Salih Usta yok, ikisi de senin.'],
    ['kerem', 'Salih Usta sabah bana “bu bekçi söz tutar” dedi. Ondan iltifat duymak için otuz yıl beklemek lazım.', 'k1_soz_ver'],
    ['kerem', 'Hayalet şakan Salih Usta’ya dokunmuş. Sabah bana “yeni gelen gülüyor” dedi. Kötü bir şey gibi.', 'k1_soz_alay'],
    ['kerem', 'Tapuya götüreceğim evrak bunlar. Bir göz atar mısın? Benim gözüm kaydı artık.'],
    [N, 'Gaiplik kararı, eski tapu, bir de 1996’dan kalma bir satış sözleşmesi. Altında Nermin Sabuncuzade’nin imzası var.'],
    ['kerem', 'Babası evi satmaya kalkmış, kız da o gece kaybolmuş. Sözleşme yarım kalmış.']],
    ipucu: 'Bu imzayı bir yerde başka bir elden gördün.',
    oyun: { tur: 'kanit', kim: 'kerem', soru: 'İmzayı neyle karşılaştıracaksın?', esyalar: [
      { id: 'not', delil: 'basamak_notu', sonuc: 'dogru', tepki: 'Kutudaki not eğik ve titiz. Sözleşmedeki imza düz ve iri. Aynı el değil.' },
      { id: 'kupur', delil: 'kupur', sonuc: 'dogru', tepki: 'Kupürün arkasındaki “Aramayın” eğik ve titiz. Sözleşmedeki imza düz ve iri. Aynı el değil.' },
      { id: 'kartvizit', ad: 'Kerem’in kartviziti', t: 'Kerem’in parlak kartviziti. Altında kendi imzası var.', sonuc: 'komik', tepki: 'Kerem kartvizitine bakıp gülümsüyor: “İmzam güzeldir ama konu bu değil.”' }],
      sonucMetni: { dogru: 'İki yazı yan yana. Biri bu imzayı taklit etmiş.', komik: 'Kerem kartvizitini geri alıyor.', gec: 'Dosyayı kapatıyorsun.' } },
    choices: [
      { t: 'İmzanın taklit olduğunu gördün.', to: 'b3b', sonuc: 'dogru', set: 'imza_taklit', delil: 'tapu', adim: 'g2_ses.imza', guven: { iz: +1 } },
      { t: 'Kerem’e kartvizitini gösterdin.', to: 'b3b', sonuc: 'komik', set: 'imza_komik', guven: { kerem: +1 } },
      { t: 'Dosyayı kapattın.', to: 'b3b', set: 'imza_bakmadi' }] },

  b3b: { set: 'yali', on: ['kerem'], delil: 'ifade', lines: [
    ['kerem', 'Bu... aynı el değil. Değil mi? Bunu ben görmemiş olayım.', 'imza_taklit'],
    ['kerem', 'Neyse. İmzanın kime ait olduğu tapunun derdi, benim değil.', 'imza_komik'],
    [N, 'Kerem dosyayı kapatıp rahat bir nefes veriyor.', 'imza_bakmadi'],
    [N, 'Dosyanın arkasından ince bir kâğıt kayıyor: 1996’dan bir karakol tutanağı.'],
    [N, 'Salih üç gün gözaltında kalmış. İfadesi tek cümle: “Onu mahzene ben indirdim. Kapıda ben bekledim. Ondan sonrasını kimseye söylemem.”'],
    ['kerem', 'Delil yok diye bırakmışlar. Ama bu cümleyi okuyunca insan bir tuhaf oluyor.']],
    ipucu: 'Salih’i nasıl savunduğun, Kerem’in ona nasıl bakacağını değiştirir.',
    choices: [
      { t: '“Salih kimseye zarar vermez. Gözlerinden belli.”', to: 'b3c', set: 'salihi_savundu', guven: { salih: +1 } },
      { t: '“Haklısın. Bu cümle bir şey saklıyor.”', to: 'b3c', set: 'kereme_hak', guven: { kerem: +1 } },
      { t: 'Bir şey deme. Tutanağı katla, dosyaya koy.', to: 'b3c', set: 'tutanak_sustu' }] },

  b3c: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    ['kerem', 'Salih Usta’yı tanımıyorum ki. Ama sen tanıyorsun galiba.', 'salihi_savundu'],
    ['kerem', 'Değil mi? Ben de öyle düşünüyorum. Ama yüksek sesle söyleyemiyorum.', 'kereme_hak'],
    [N, 'Kerem dosyayı çantasına koyarken bütün ışıklar bir anda sönüyor. Elektrik kesildi.'],
    [N, 'Karanlıkta Kerem’in nefesi hızlanıyor. Bir sandalye devriliyor.'],
    ['kerem', '{ad}? Neredesin?'],
    [N, 'Sesi bir anda küçülmüş. Telefonunun ışığını açmayı bile akıl edemiyor.'],
    ['kerem', 'Kusura bakma. Çocukken bir asansörde kaldım. Üç saat. O gün bugündür...']],
    ipucu: 'Korkan biriyle karanlıkta yalnız kalmak, ona ne kadar yakın durduğunu gösterir.',
    choices: [
      { t: 'Elini bul, tut.', to: 'b3d', set: 'kerem_el', guven: { kerem: +1 } },
      { t: 'Telefonunun ışığını onun yüzüne tut.', to: 'b3d', set: 'kerem_isik' },
      { t: 'Gül: “Bir ev satacaksın, karanlıktan korkuyorsun.”', to: 'b3d', set: 'kerem_alay', guven: { kerem: -1 } }] },

  b3d: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Elini buluyorsun. Avucu buz gibi, ama bırakmıyor. Işıklar gelene kadar ikiniz de kıpırdamıyorsunuz.', 'kerem_el'],
    [N, 'Işığı tutuyorsun. Kerem gözlerini kısıyor, sonra gülmeye çalışıyor. Becerebildiği kadar.', 'kerem_isik'],
    [N, 'Kerem karanlıkta güldüğünü duyuyor, sonra o da gülüyor. Ama sesi titriyor.', 'kerem_alay'],
    [N, 'Işıklar geri geliyor. Kerem ceketini düzeltiyor; ceketin kolları parmaklarına kadar iniyor.'],
    ['kerem', 'Babamın ceketi. Bir beden büyük. Annem “bunu giy, ilk satışını bununla yap” dedi.'],
    ['kerem', 'Annem hasta. Denizi görmek istiyor, evimiz arka sokakta. Bu komisyonla deniz gören bir ev tutacağım.'],
    [N, 'Kapıda dönüp yeşil kapıya bakıyor. Bu sefer korkudan değil; bir şey hesaplıyor gibi.']],
    next: 'b4' },

  b4: { set: 'bahce', mood: 'gece', bolum: 'Gece 03.00', on: [], delil: 'ayak_izi', lines: [
    [N, 'Gece üçte bir kapı sesiyle uyanıyorsun. Ses bahçe tarafından geldi.'],
    [N, 'Çimenlerin üstünde çiy parlıyor. Kayıkhaneden gül ağacına gidip dönen küçük, çıplak ayak izleri var; gülün dibinde bir tutam taze lavanta duruyor.'],
    [N, 'Kayıkhanenin demir kapısı aralık. Salih’in kulübesinde ışık yanıyor.']],
    ipucu: 'İzin peşine düşersen bir kapı bulursun. Salih’e gidersen bir yüz. Feride’ye yazarsan bir tanık.',
    choices: [
      { t: 'İzleri takip et, kayıkhaneye gir.', to: 'b4a', set: 'kayikhaneye_gitti' },
      { t: 'Salih’in kulübesinin kapısını çal.', to: 'b4b', set: 'kulubeye_gitti', guven: { salih: +1 } },
      { t: 'Feride’ye yaz. Uyanık olduğunu biliyorsun.', to: 'g2mesaj', set: 'gece_feride' }] },

  b4a: { set: 'iskele', mood: 'gece', on: [], lines: [
    [N, 'Kayıkhanede eski, beyaz bir kayık suyun üstünde hafifçe sallanıyor. Küreklerin sapı ıslak.'],
    [N, 'Taş duvarda alçak, demir bir kapı var, yalının altına doğru. Kilitli. Anahtar deliğinden lavanta kokusu geliyor.'],
    [N, 'Kayığın oturağında küçük, yün bir çorap teki duruyor. Kırmızı. Elle örülmüş.'],
    [N, 'Arkandan Salih’in sesi geliyor: “Bu saatte kayık mı lazım oldu?” Döndüğünde kimse yok; yalnızca kulübenin kapısı kapanıyor.']],
    next: 'b5' },

  b4b: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Kapıyı Salih açıyor. Üstünde atlet, elinde gözlüğü var. Arkasında, sedirin başında çerçeveli bir kâğıt görüyorsun.'],
    ['salih', 'Uyu {kh}. Gece üçte bahçede gezilmez.'],
    [N, 'Kapıyı kapatmadan önce gül ağacına bakıyor. Lavantayı görüyor, hiçbir şey söylemiyor.'],
    [N, 'Kapı kapanınca içeriden bir öksürük geliyor. Uzun, boğuk, göğüsten.']],
    next: 'b5' },

  // Mini oyun (sohbet): gece üçte Feride.
  g2mesaj: { set: 'bahce', mood: 'gece', lines: [
    [N, 'Mesajın daha gitmeden “yazıyor” beliriyor.']],
    ipucu: 'Feride gece üçte uyanık. Ne gördüğünü ona nasıl anlattığın, onun sana neyi anlatacağını değiştirir.',
    oyun: { tur: 'sohbet', kim: 'feride', soru: 'Feride yazıyor.', akis: [
      ['feride', 'gördüm'],
      ['feride', 'gül ağacına gidip döndü'],
      { secenek: [
        { t: 'Kim?', y: 0, cevap: [['feride', 'bilmiyorum. hep arkasını görürüm']] },
        { t: 'Sen otuz yıldır bunu mu izliyorsun?', y: 1, cevap: [['feride', 'her kasım']] },
        { t: 'Rüya görmüşüzdür.', y: -1, cevap: [['feride', 'ikimiz birden mi']] }] },
      ['feride', 'kayıkhaneye gitme'],
      { secenek: [
        { t: 'Gitmem.', y: 1, cevap: [['feride', 'sabah gel. kahve yaparım']] },
        { t: 'Neden?', y: 0, cevap: [['feride', 'çünkü ben de bir kere gittim. sekiz yaşındaydım']] }] }],
      sonucMetni: { iyi: 'Feride çevrimdışı oluyor. Penceresinin ışığı yanık kalıyor.', orta: 'Feride “iyi geceler” yazıyor.', kotu: 'Feride cevap vermiyor.' } },
    choices: [
      { t: 'Feride’yle yazıştın.', to: 'b5', sonuc: 'iyi', set: 'gece_yazisti', guven: { feride: +1 } },
      { t: 'Telefonu bıraktın.', to: 'b5', set: 'gece_birakti' }] },

  b5: { set: 'bahce', mood: 'safak', bolum: 'Sabah', on: ['salih'], soru: 'Salih’in mektubunu ne yapacaksın?', delil: 'mektup',
    tepki: [{ satir: 2, secenekler: [{ t: 'Hemen getiriyorum.', y: 1, cevap: 'Koşma. Ölmüyorum.' }, { t: '(içeri gir)', y: 0 }, { t: 'Doktor çağırayım.', y: -1, cevap: 'Doktor istemem. İlaç iste.' }] }],
    lines: [
    [N, 'Sabah tepsi gecikiyor. Saat yediyi geçince bahçeye çıkıyorsun.'],
    [N, 'Salih kulübenin önündeki taburede oturmuş, eli göğsünde. Yüzü kireç gibi.'],
    ['salih', 'Bir şey yok. İlacım içeride, sedirin başında.'],
    [N, 'Sedirin başında, ilaç kutusunun yanında çerçeveli, sararmış bir mektup asılı.'],
    [N, '“Babam imzamı taklit etti. Beni bulamazlarsa satamazlar. Bir hafta. Tepsiyi unutma. Üçüncüye basma. N.”'],
    [N, 'Altında, başka bir mürekkeple, kocaman büyük harflerle: “BİR HAFTA DEMİŞTİN.”']],
    ipucu: 'Bu mektubu kime gösterirsen o da bu sırrın bir parçası olur.',
    choices: [
      { t: 'İlacı ve mektubu birlikte götür: “Biliyorum artık.”', to: 'b5b', set: 'k2_mektup_salih', adim: 'g2_ses.mektup', guven: { salih: +1 },
        buyuk: 'Mektubu Salih’in önüne koydun. Artık ikiniz biliyorsunuz.' },
      { t: 'Mektubun fotoğrafını çek, Kerem’e gönder.', to: 'b5b', set: 'k2_mektup_kerem', adim: 'g2_ses.mektup', guven: { kerem: +1, salih: -1 },
        buyuk: 'Mektubu Kerem’e gönderdin. Satışı yapan adam artık bir şey biliyor.' },
      { t: 'Mektuba dokunma. İlacı götür, sus.', to: 'b5b', set: 'k2_mektup_sakla', adim: 'g2_ses.mektup',
        buyuk: 'Mektubu gördüğünü kimseye söylemedin.' }] },

  b5b: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Salih ilacı yutuyor, sonra mektuba bakıyor. Uzun süre.', 'k2_mektup_salih'],
    ['salih', 'Bir hafta dedi. Ben de bir hafta bekledim. Sonra bir hafta daha. Otuz yıl oldu.', 'k2_mektup_salih'],
    ['salih', 'Kimseye söyleme. Benim için değil. Onun için.', 'k2_mektup_salih'],
    [N, 'Fotoğrafı gönderiyorsun. Kerem bir dakika içinde yazıyor: “Bu ne? Kim yazmış? Kimseye gösterme. Ben de göstermem.”', 'k2_mektup_kerem'],
    [N, 'Salih ilacını alırken gözü elindeki telefonda. Bir şey sormuyor ama gözünü de çekmiyor.', 'k2_mektup_kerem'],
    [N, 'İlacı uzatıyorsun. Salih yutarken çerçeveye bakıyor; çerçeve biraz eğri duruyor. Düzeltiyor.', 'k2_mektup_sakla'],
    ['salih', 'Pazartesiye bir hafta var. Sen o güne kadar bekçisin. O kadar.']],
    next: 'b5c' },

  b5d: { set: 'yali', on: ['salih?k2_mektup_salih'], lines: [
    [N, 'Öğlen Kerem arıyor. Sesi fısıltı gibi; arabada, kapılar kapalı konuşuyor.', 'k2_mektup_kerem'],
    ['kerem', 'O mektubu üç kere okudum. İmza taklit edilmişse satış da sakat demek. Ama kız yok. Kız yoksa ne değişir?', 'k2_mektup_kerem'],
    ['kerem', 'Tayfun Bey’e söylemem lazım mı? Söylemezsem işimi kaybedebilirim. Söylersem... bilmiyorum.', 'k2_mektup_kerem'],
    [N, 'Öğlen Salih kulübenin önünde patates soyuyor. Seni görünce bıçağı bırakmıyor ama yanına bir tabure çekiyor.', 'k2_mektup_salih'],
    ['salih', 'Otur. Soyamıyorsan da otur. Bu evde bir kişiye daha söylemek, sırtımdan bir taş indirmek gibi.', 'k2_mektup_salih'],
    [N, 'Öğlen Salih seni bahçede görünce yolunu değiştiriyor. Mektubun durduğu çerçeveyi kulübenin içinde başka bir duvara asmış.', 'k2_mektup_sakla'],
    [N, 'Bunu gördüğünü ona söylemiyorsun. O da sana bir şey sormuyor. İkiniz de aynı şeyi saklıyorsunuz artık.', 'k2_mektup_sakla']],
    ipucu: 'Bir sırrı bilen her yeni kişi, onu taşımanın başka bir yolunu bulur.',
    choices: [
      { t: '“Kimseye söyleme. Pazartesiye kadar bekle.”', to: 'b6a', if: 'k2_mektup_kerem', set: 'kerem_bekle', guven: { kerem: +1 } },
      { t: '“Sen bilirsin. Senin işin.”', to: 'b6a', if: 'k2_mektup_kerem', set: 'kerem_serbest', guven: { kerem: -1 } },
      { t: 'Yanına otur, bir patates de sen soy.', to: 'b6a', if: 'k2_mektup_salih', set: 'salih_patates', guven: { salih: +1 } },
      { t: 'Bir şey sorma, yanında sessizce otur.', to: 'b6a', if: 'k2_mektup_salih', set: 'salih_sessiz' },
      { t: 'Çerçeveyi gördüğünü belli et.', to: 'b6a', if: 'k2_mektup_sakla', set: 'cerceve_soyle', guven: { salih: -1 } },
      { t: 'Görmezden gel, yürü.', to: 'b6a', if: 'k2_mektup_sakla', set: 'cerceve_sus', guven: { salih: +1 } }] },

  b6a: { set: 'bahce', bolum: 'İkindi', on: ['salih?k2_mektup_salih', 'salih?k2_mektup_sakla'], lines: [
    ['kerem', 'Tamam. Pazartesiye kadar. Ama bu mektubu bir daha bana gösterme. Görmemiş olmam lazım.', 'kerem_bekle'],
    ['kerem', 'Benim işim satmak. Doğru. Sağ ol.', 'kerem_serbest'],
    [N, 'Salih soyduğun patatese bakıp başını sallıyor: “Kalın soyuyorsun. Babam görse kızardı.” Ama tencereye atıyor.', 'salih_patates'],
    [N, 'Bir süre yan yana oturuyorsunuz. Salih bıçağı bırakıp denize bakıyor. Bir şey söylemeden kalkıyor.', 'salih_sessiz'],
    [N, '“Çerçeveyi değiştirmişsin” diyorsun. Salih durup sana bakıyor: “Gördüğünü görmemiş ol.”', 'cerceve_soyle'],
    [N, 'Yürüyorsun. Arkandan Salih’in “sağ ol” dediğini duyar gibi oluyorsun.', 'cerceve_sus']],
    next: 'b6o' },

  b6o: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'İkindi vakti Feride seni annesinin odasına götürüyor. Oda serin, perdeler kapalı, yerde kilimler üst üste.'],
    ['feride', 'Annem Sevim. Ben on dokuz yaşındayken öldü. Odasına pek girmem.'],
    [N, 'Kilimin altından tahta bir tarak ucu görünüyor: halı dokurken yünü sıkıştıran ağır bir kirkit.']],
    ipucu: 'Bir ölünün odasında neye dokunduğun, yaşayanın sana neyi anlatacağını değiştirir.',
    choices: [
      { t: 'Kirkiti al, elinde tart.', to: 'b6c', set: 'kirkit_aldi', guven: { iz: +1 } },
      { t: '“Annen halı mı dokurdu?”', to: 'b6c', set: 'anneyi_sordu', guven: { feride: +1 } },
      { t: 'Hiçbir şeye dokunma. Kapıda bekle.', to: 'b6c', set: 'odaya_dokunmadi' }] },

  b6c: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'Kirkit ağır. Sapında üç harf kazınmış, yıllarca tutulmaktan silinmiş: biri L’ye benziyor.', 'kirkit_aldi'],
    ['feride', 'Annemin. Kimseye vermezdi. Nermin’e bile, ona dokumayı annem öğrettiği hâlde.', 'kirkit_aldi'],
    ['feride', 'Dokurdu. Ama hiç satmadı, hiç sergilemedi. Bitirdiğini sarar, dolaba koyardı. Nermin’e de o öğretti.', 'anneyi_sordu'],
    ['feride', 'Annem bu odaya beni bile almazdı. Sen kapıda durdun, o da öyle isterdi.', 'odaya_dokunmadi'],
    ['feride', 'Bir şey diyeyim mi? Annem her on dört kasım gecesi pencerede yirmi bire kadar sayardı. Ben de ondan öğrendim.'],
    [N, 'Feride perdeyi aralıyor. Pencereden yalının mahzen penceresi görünüyor, toprağın hemen üstünde.']],
    next: 'b6' },

  b5c: { set: 'bahce', mood: 'safak', on: ['salih'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Çok güzeller.', y: 1, cevap: 'Babamın elidir.' }, { t: '(güle bak)', y: 0 }, { t: 'Kasımda gül mü olur?', y: -1, cevap: 'Bu ağaçta olur. İnat eder.' }] }],
    lines: [
    [N, 'İlaç işini görüyor. Salih kalkıp gül ağacının yanına yürüyor, lavantayı görüp avucuna alıyor.'],
    ['salih', 'Bu gülü babam dikti. İsmail. Bu evin bahçıvanıydı.'],
    [N, 'Lavantayı gömleğinin cebine koyuyor, kalbinin üstüne.'],
    ['salih', 'Babam ölürken “o kızlar basmaz” dedi. Hangi kızlar, sormadım. Sorsaydım anlatırdı.'],
    ['salih', 'Sen sorarsın. Her şeyi sorarsın. Bu iyi bir şey mi, bilmiyorum.']],
    next: 'b5d' },

  b6: { set: 'yali', bolum: 'Akşamüstü', on: [], lines: [
    [N, 'Akşamüstü yalıya dönüyorsun. Salih kulübesinde uyuyor. Tepsi mutfakta, akşam inecek.'],
    [N, 'Örtüyü kaldırıyorsun: bir tas mercimek çorbası, ekmek, bir bardak, kutuya bırakılacak boş bir kâğıt.'],
    [N, 'Aşağıdaki kişi otuz yıldır her akşam aynı tepsiyi görüyor. Bugün bir farkı olabilir.']],
    ipucu: 'Tepsiye ne koyarsan aşağıdaki kişi onu senin elinden alır.',
    choices: [
      { t: 'Tepsiye ikinci bir bardak koy.', to: 'b6b', set: 'ikinci_bardak', adim: 'g2_ses.duvar', guven: { nermin: +1 } },
      { t: 'Kâğıda yaz: “Gece yarısı arka duvarın önünde olacağım.”', to: 'b6b', set: 'davet_yazdi', adim: 'g2_ses.duvar' },
      { t: 'Örtünün kenarına bir dal lavanta iliştir.', to: 'b6b', set: 'lavanta_koydu' }] },

  b6b: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih akşam tepsiyi indirip getiriyor. İki bardak da dönmüş; birinin dibinde kırmızı bir iz var.', 'ikinci_bardak'],
    [N, 'Salih tepsiyi getiriyor. Kâğıtta tek satır var: “Duvar soğuk. Hırka giy.”', 'davet_yazdi'],
    [N, 'Salih tepsiyi getiriyor. Lavanta geri dönmüş; sapına ince bir kırmızı yün bağlanmış.', 'lavanta_koydu'],
    [N, 'Tepside katlanmış bir not da dönmüş: “{ad}. Güzel ad. Burada kimse bana adını söylemedi.”', 'k2_cevap_ad'],
    [N, 'Tepside katlanmış bir not da dönmüş. Tek cümle: “Önce sen söyle.”', 'k2_cevap_soru'],
    [N, 'Tepside katlanmış bir not da dönmüş. Kâğıt boş; yalnızca köşesine küçük bir soru işareti çizilmiş.', 'k2_cevap_bos'],
    ['salih', 'Tepsime karışıyorsun.'],
    [N, 'Kızgın değil. Tepsiyi yıkarken ıslık çalıyor; Feride’nin öğlen çaldığı şarkı bu. Son notada ıslığı kesiliyor.']],
    next: 'g2corba' },
  // Eklenen sahne (gündelik): Salih'in çorbası.
  g2corba: { set: 'bahce', mood: 'gece', on: ['salih'], soru: 'Salih’e çorbayı nasıl bulduğunu söyleyecek misin?', lines: [
    [N, 'Salih kulübenin önüne bir tabure daha çekiyor. Önüne bir tas mercimek koyuyor; tepsiye giden tencereden.'],
    ['salih', 'İç. Bekçi aç kalmaz. Soğumadan.'],
    [N, 'Kulübenin içinde radyo cızırdıyor; spiker deniz durumunu okuyor. Salih sesini kısmıyor, dinlemiyor da.'],
    [N, 'İlk kaşıkta dilin yanıyor; tuz. Çorbanın yarısı tuz. Salih kendi tasından içiyor, yüzü kıpırdamıyor.'],
    ['salih', 'Nasıl?']],
    ipucu: 'Otuz yıldır aynı çorba aynı tepsiyle aşağı iniyor.',
    choices: [
      { t: '“Tuzlu, usta. Çok tuzlu.”', to: 'g2corba2', set: 'g2_tuz' },
      { t: '“Eline sağlık.” Tası bitir.', to: 'g2corba2', set: 'g2_eline' }] },
  g2corba2: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih kaşığını tasa bırakıyor. Bir süre sana bakıyor, sonra kendi tasına.', 'g2_tuz'],
    ['salih', 'Otuz yıldır kimse söylemedi. Aşağıdaki de söylemedi. Hep bitirip yolladı.', 'g2_tuz'],
    [N, 'Kalkıp tencereye bir bardak su ekliyor. “Yarın az koyarım” diyor, kendi kendine. “Ona da.”', 'g2_tuz'],
    [N, 'Tası bitiriyorsun. Salih memnun, bir kepçe daha koyuyor. Gözlerin sulanıyor.', 'g2_eline'],
    ['salih', 'Aşağıdaki de hep böyle bitirir. Tası boş döner. Otuz yıldır bir kere bile dolu dönmedi.', 'g2_eline']],
    next: 'b7' },

  // Mini oyun (ara): arka duvarın önünde.
  b7: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Gece yarısına yarım saat var. Üçüncüyü atlayıp iniyorsun; mum yakıyorsun.']],
    ipucu: 'Esinti nereden geliyorsa kapı oradadır.',
    oyun: { tur: 'ara', soru: 'Arka duvarda bir geçit var mı?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'kemer_yani', ad: 'Kemerin dibi', t: 'Kemerin dibinde taşların arası harçsız. Avucunu koyunca ince bir esinti hissediyorsun.' },
        { yer: 'zemin', ad: 'Taş zemin', t: 'Zeminde, duvarın dibinde nemli küçük ayak izleri var. Duvarın içine giriyor gibi bitiyorlar.' },
        { yer: 'sandik', ad: 'Taş basamaklar', t: 'Basamağın üstünde katlanmış bir peçete. Üstüne kırmızı yünle tek bir kelime işlenmiş: “Teşekkür.”' },
        { yer: 'sol_raf', ad: 'Korkuluğun dibi', bos: true, t: 'Korkuluğun dibinde tozlu turşu kavanozları. Birinin etiketinde 1995 yazıyor. Açmasan iyi olur.' },
        { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altındaki mumun alevi duvara doğru eğiliyor. Bir şey biliyor ama söylemiyor.' }],
      sonucMetni: { tamam: 'Harçsız taşlar, duvara giren izler. Bu duvar bir kapı.', eksik: 'Mum sönmek üzere. Duvarın önünde bekliyorsun.' } },
    choices: [
      { t: 'Duvarın kapı olduğunu anladın.', to: 'g2izmarit', sonuc: 'tamam', set: 'duvar_kapi', adim: 'g2_ses.duvar' },
      { t: 'Duvarın önüne oturdun.', to: 'g2izmarit', set: 'duvar_bekle' }] },
  // Eklenen sahne (gizem): merdivende yabancı bir izmarit.
  g2izmarit: { set: 'mahzen', mood: 'gece', on: [], soru: 'İzmariti ne yapacaksın?', lines: [
    [N, 'Mumu yeniden yakmak için merdivene dönüyorsun. Dördüncü basamakta bir sigara izmariti var; altın yaldızlı filtreli, yeni söndürülmüş.'],
    [N, 'Filtrenin üstünde küçük, altın harflerle yabancı bir marka yazıyor. Bu sahilde böyle sigara satan bakkal yok.'],
    [N, 'Salih sigara içmez. Kerem de hiç içmez. Kerem gittikten sonra yalıda kimse yoktu.'],
    [N, 'Üçüncü basamağın tozunda iz yok. Biri buraya kadar inmiş ve üçüncüyü bilerek atlamış.'],
    [N, 'Saat gece yarısına beş var. Duvarın ardı sessiz.']],
    ipucu: 'Bir iz alınırsa delil olur. Bırakılırsa bırakan geri gelir.',
    choices: [
      { t: 'İzmariti bir peçeteye sar, cebine koy.', to: 'b8', set: 'g2_izmarit' },
      { t: 'Dokunma. Mumu söndür, duvarın önüne dön.', to: 'b8', set: 'g2_karanlik' }] },

  b8: { set: 'mahzen', mood: 'gece', on: [], soru: 'Duvarın ardındaki sese ne yapacaksın?', lines: [
    [N, 'Gece yarısı. Avucun harçsız taşların üstünde.', 'duvar_kapi'],
    [N, 'Gece yarısı. Sırtın taşa dayalı.', 'duvar_bekle'],
    [N, 'Vuruşlar başlıyor. Bu kez yukarıdan değil, bir karış ötenden geliyor. Bir, iki, üç...'],
    [N, 'Yirmi birinci vuruştan sonra yukarıda nota çalıyor. Taşın öbür yanında biri sırtını duvara veriyor; sesini duyuyorsun.'],
    ['ses', '{ad}. Bir haftalık bekçi.', 'k2_cevap_ad'],
    ['ses', 'Kim olduğumu sordun. Önce sen söyle.', 'k2_cevap_soru'],
    ['ses', 'Boş kâğıt gönderdin. Akıllısın.', 'k2_cevap_bos']],
    sure: 8, ipucu: 'Ne yaparsan yap, duvarın ardındaki kişi seni dinliyor.',
    choices: [
      { t: 'Taşa üç kere vur.', to: 'b8b', set: 'duvara_vurdu' },
      { t: 'Adını fısılda.', to: 'b8b', set: 'adini_soyledi', guven: { nermin: +1 } },
      { t: 'Hiçbir şey deme. Nefesini tut.', to: 'b8b', set: 'bekledi', varsayilan: true }] },

  b8b: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Üç kere vuruyorsun. Öbür yandan üç vuruş geri geliyor, aynı aralıkla.', 'duvara_vurdu'],
    [N, 'Adını fısıldıyorsun. Öbür yanda biri adını tekrarlıyor, tadına bakar gibi.', 'adini_soyledi'],
    [N, 'Nefesini tutuyorsun. Öbür yanda da biri tutuyor. Uzun bir süre ikiniz de nefes almıyorsunuz.', 'bekledi'],
    ['ses', 'Salih yaşlandı. Sesinden anlıyorum. Merdivende artık dinleniyor.'],
    [N, 'Cebindeki peçetede izmaritin kokusu var. Duvarın öbür yanındaki nefes bir an hızlanıyor; o da kokuyu almış.', 'g2_izmarit'],
    [N, 'Karanlıkta merdivenden bir şey duyuyorsun: dördüncü basamağın gıcırtısı. Sonra hiçbir şey.', 'g2_karanlik'],
    ['ses', 'Yan evde hâlâ ışık yanıyor mu? Gece yarısı?']],
    ipucu: 'Duvarın ardındaki kişi dışarıyı otuz yıldır yalnızca sesinden tanıyor.',
    choices: [
      { t: '“Yanıyor. Feride her gece pencerede.”', to: 'b9', set: 'feride_anildi', guven: { feride: +1 } },
      { t: '“Seni buradan çıkarabilirim.”', to: 'b9', set: 'cikarim_dedi', guven: { nermin: -1 } },
      { t: '“Neden saklanıyorsun?”', to: 'b9', set: 'neden_dedi' }] },

  b9: { set: 'mahzen', mood: 'gece', on: [], son: true, lines: [
    ['ses', 'Feride. Küçük Feride. Şarkıyı unutmadı mı?', 'feride_anildi'],
    ['ses', 'Çıkarsam ne olacak? Babam öldü ama imzası yaşıyor.', 'cikarim_dedi'],
    ['ses', 'Saklanmıyorum. Bekliyorum. Fark var.', 'neden_dedi'],
    ['ses', 'Üçüncüye bastın. Korktum. Bir daha basma.', 'k1_basamak_bas'],
    ['ses', 'Üçüncüye basmadın. Teşekkür ederim.', '!k1_basamak_bas'],
    ['ses', 'Pazartesi gelmesinler. Gelirlerse beni bulurlar.'],
    [N, 'Bir süre ses gelmiyor. Sonra taşın dibinden, aralıktan, katlanmış bir kâğıt kayıyor ayağının dibine.'],
    [N, 'Taşın öbür yanından gelen fısıltı bu kez çok net.'],
    ['ses', 'Benim adım Nermin.']],
    gelecek: 'Otuz yıl önce kaybolan kız bir duvar ötede. Pazartesi ev satılacak.' }
} };
