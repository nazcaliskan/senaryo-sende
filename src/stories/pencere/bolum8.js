import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 8: "Üç Davet" (şubat)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: hastane/hastane, hastane/safak, hastane/gergin, apartman/apartman, kafe/kafe, apartman/gece, bahce/gece (çatı).
// KARAKTERLER: bayram, nermin, ege, aras, muammer, anne, deniz, husnu.
// Büyük kararlar: k8_defter_ac / k8_defter_nermin / k8_defter_geri (i1: Bayram Bey’in seyir defteri),
//   k8_davet_aras / k8_davet_deniz / k8_davet_ege / k8_davet_yok (i6: on dört şubat).
// Okunan önceki bayraklar: k7_zarf_nermin, k7_zarf_muammer, k7_zarf_acik, k7_deniz_dur, k7_deniz_git, k7_deniz_vapur, viyana_git,
//   viyana_kal, viyana_konus, k6_yb_*.
// Mini oyunlar: g8ara (hastane koridoru), g8sohbet (Deniz yazıyor).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] }
};

export const bolum8 = {
  start: 'i0',
  gorevler: [
    { id: 'p8_davet', ad: 'On dört şubat', alt: 'Kaptan yoğun bakımda, Muammer Bey göğüs servisinde, bilirkişi raporu yolda. Bir de üç davet.',
      adimlar: [{ id: 'koridor', ad: 'Hastane koridorunda bir şey bul' }, { id: 'deniz', ad: 'Deniz’le yazış' }, { id: 'form', ad: 'Başvuru formuna bak' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana biraz daha güveniyor.' } }],
  onceki: [
    ['Piyanodaki zarfı Nermin Hanım’a götürdün.', 'k7_zarf_nermin'],
    ['Zarfın Muammer Bey’e gitmesini istedin.', 'k7_zarf_muammer'],
    ['Zarfı açıp şarkının tamamını çaldırdın.', 'k7_zarf_acik'],
    ['Deniz’i vapura binmekten alıkoydun.', 'k7_deniz_dur'],
    ['Deniz Karaköy’e gitti.', 'k7_deniz_git'],
    ['Son vapura Deniz’le birlikte bindin, sonra döndünüz.', 'k7_deniz_vapur'],
    ['Bayram Bey karda, bodrumun kapısında baygın bulundu.']],
  nodes: {
    i0: { set: 'hastane', mood: 'gergin', soguk: true, lines: [
      [N, 'Yoğun bakımın camının ardında bir monitör tıkırdıyor.'],
      [N, 'Yatakta yaşlı bir kaptan gözlerini açıyor. Dudakları kıpırdıyor.'],
      [N, '“Nermin yalan söyledi” diyor. “Benim için. Başvuruyu…”'],
      [N, 'Monitör uzun, tiz bir ses çıkarıyor.']],
      next: 'i1' },

    i1: { set: 'hastane', mood: 'hastane', bolum: 'Bölüm 8 · Üç Davet', on: ['husnu'], lines: [
      [N, 'Şubat. Bayram Bey bir haftadır yoğun bakımda. Hipotermi, sonra kalp. Yetmiş sekiz yaşında. Hüsnü Efendi her gün gelip camın önünde bir saat duruyor.'],
      ['husnu', 'Kaptan hep “Ben gemiden en son inerim” derdi. Bu sefer de inmedi, bakın. Karda bekledi.'],
      [N, 'Ceketinin cebinde Bayram Bey’in defteri duruyor. Tuzlu suyla kararmış deri kapak, üstünde bir vapur adı ve 1983.'],
      [N, 'Defterin son sayfasının köşesi kıvrık. Biri oraya defalarca bakmış.']],
      soru: 'Bayram Bey’in defterini ne yapacaksın?',
      ipucu: 'Bir seyir defteri bir kaptanın en özel şeyidir. Açarsan bir şey öğrenirsin. Açmazsan onun güvenini korursun.',
      choices: [
        { t: 'Son sayfayı aç.', to: 'i1a', set: 'k8_defter_ac',
          buyuk: 'Bayram Bey’in seyir defterini açtın.' },
        { t: 'Defteri Nermin Hanım’a götür. Onu en iyi o tanır.', to: 'i1b', set: 'k8_defter_nermin', guven: { nermin: +1 },
          buyuk: 'Bayram Bey’in defterini Nermin Hanım’a verdin.' },
        { t: 'Açmadan Bayram Bey’in başucuna bırak.', to: 'i1c', set: 'k8_defter_geri',
          buyuk: 'Bayram Bey’in defterini açmadan sahibine bıraktın.' }] },

    i1a: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Son sayfada titrek, iri harfler: fırtına gecesinin tarihi. Altında üç kelime: “Bodrum. Su. Kolon.”'],
      [N, 'Bir satır daha var, iki kere üstü çizilmiş ama okunuyor: “Çocuklar.” Gerisi tuzlu suyla silinmiş.']],
      next: 'i2' },

    i1b: { set: 'hastane', mood: 'hastane', on: ['nermin'], lines: [
      [N, 'Nermin Hanım yılbaşından beri ilk kez dışarıda. Ege onu arabayla getirmiş; Paşa’yı kucağında bir sepette.'],
      [N, 'Defteri sana geri itiyor. “Ben açmam” diyor. “Kırk yıldır yanındayım, bir kere bile açmadım. Sen de açma. Ya da aç. Sana kalmış.”']],
      next: 'i2' },

    i1c: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Hemşire defteri Bayram Bey’in başucundaki dolaba koyuyor. Camın ardından yaşlı kaptanın eli bir an kıpırdıyor; belki rüyasında dümen tutuyor.']],
      next: 'i2' },

    i2: { set: 'hastane', mood: 'safak', on: ['nermin'], lines: [
      [N, 'Sabah koridorda Nermin Hanım’la yan yana oturuyorsunuz. Makine çayı ikinizin elinde de soğumuş.'],
      ['nermin', '1999’da Gölcük’ten döndüğünde Bayram şapkasını denize atmak istedi. Kadıköy iskelesinde. Ben tuttum kolunu. “Kaptan şapkasını atmaz” dedim.'],
      ['nermin', 'Karısını kurtaramadı. Denizdeydi. Bunu kendine hiç affetmedi. Bir kere daha suçlanırsa kalbi dayanmaz. Bunu sana bir kere söylüyorum.'],
      [N, 'Nermin Hanım çay bardağını iki eliyle tutuyor. Yılbaşı gecesinin yalanı bardağın içinde, aranızda duruyor.']],
      ipucu: 'Nermin Hanım bir şeyi açıkça söylemedi ama söyledi. Ona nasıl karşılık verdiğin, onun yalanını taşıyıp taşımayacağını belirler.',
      choices: [
        { t: '“Siz başvurmadınız, değil mi?”', to: 'g8ara', set: 'nermin_bayram' },
        { t: 'Bir şey sorma. Elini omzuna koy.', to: 'g8ara', set: 'nermin_yalniz', guven: { nermin: +1 } }] },

    g8ara: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Nermin Hanım cevap vermiyor. Muammer Bey’in servisine yürüyorsunuz; uzun, beyaz bir koridor.', 'nermin_bayram'],
      [N, 'Göğüs servisine doğru uzun, beyaz bir koridor. Muammer Bey zatürreyle yatıyor. Aras üç gecedir başında.']],
      ipucu: 'Hastane koridorlarında herkes bir şey unutur.',
      oyun: { tur: 'ara', soru: 'Koridorda Muammer Bey’in odasına giderken.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tabela', ad: 'İlan panosu', t: 'Panoda bir bakımevi ilanı: “Kadıköy, deniz manzaralı.” Biri kenarına kalemle bir nota çizmiş.' },
          { yer: 'kapi', ad: 'Oda kapısı', t: 'Kapının koluna sarı bir kurdele bağlanmış. Muammer Bey’in yürüteçinden çözülmüş olmalı.' },
          { yer: 'zemin', ad: 'Koridor', t: 'Yerde katlanmış bir mendil. Köşesinde iki harf işlenmiş: N ve M.' },
          { yer: 'serit', ad: 'Yer şeridi', bos: true, t: 'Yerde mavi bir şerit. Takip edince yine aynı yere dönüyorsun.' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: '“Dikkat, ıslak zemin.” Hiçbir yer ıslak değil.' }],
        sonucMetni: { tamam: 'Bir kurdele, bir mendil, bir nota. Nermin Hanım mendili görünce elini ağzına götürüyor.', eksik: 'Hemşire “Ziyaret saati” diyor. Odaya giriyorsunuz.' } },
      choices: [
        { t: 'Koridorda mendili buldun.', to: 'i3', sonuc: 'tamam', set: 'g8_mendil', adim: 'p8_davet.koridor' },
        { t: 'Odaya geçtin.', to: 'i3', set: 'g8_koridor' }] },

    i3: { set: 'hastane', mood: 'hastane', on: ['muammer', 'aras', 'nermin'], lines: [
      [N, 'Muammer Bey yastıklara yaslanmış, bıyığı her sabah olduğu gibi taranmış. Aras pencerenin önünde, üç gecelik sakalıyla.'],
      [N, 'Nermin Hanım kapıda duruyor. Mendili elinde. Muammer Bey onu görünce bir süre hiçbir şey söylemiyor.', 'g8_mendil'],
      ['muammer', 'Zarfı okudun. Nermin. Altmış bir yıl sonra. Piyanonun karnına koymuştum. Karıma “İçinde bir şey yok” demiştim.', 'k7_zarf_nermin'],
      ['muammer', 'Zarfı Aras getirdi. Okudum. Kendi yazımı okudum. Altmış bir yıl önceki ben, bugünkü benden cesurmuş.', 'k7_zarf_muammer'],
      ['muammer', 'Şarkıyı Aras çaldı. Soruyla bitiyor. Biliyordum. Cevabını hiç duymadım.', 'k7_zarf_acik'],
      ['muammer', 'Bir isteğim var. Ölmeden önce. Nermin’le evlenmek istiyorum. Gül ağacının altında. Hıdrellez’de.']],
      ipucu: 'Muammer Bey bir şey istiyor ve Nermin Hanım kapıda. Ne yaptığın, bir düğünü ya da bir sessizliği getirir.',
      choices: [
        { t: '“Söz veriyorum, Muammer Bey. Hıdrellez’de.”', to: 'i3b', set: 'soz_muammer', guven: { nermin: +1 } },
        { t: 'Nermin Hanım’a dön: “Cevabınız ne?”', to: 'i3b', set: 'son_sor' },
        { t: 'Aras’a bak. Bu onun kararı.', to: 'i3b', set: 'itiraf_soyle', guven: { aras: +1 } }] },

    i3b: { set: 'hastane', mood: 'hastane', on: ['nermin', 'aras'], lines: [
      [N, 'Nermin Hanım bir şey demiyor. Mendili katlayıp Muammer Bey’in yastığının yanına bırakıyor ve çıkıyor. Kapıda duruyor: “Hıdrellez’e daha üç ay var. İyileş önce.”'],
      [N, 'Aras seni koridora çıkarıyor. Yüzü yorgun ama gözleri parlak.'],
      ['aras', 'Viyana sözleşmesini mart başında imzalamam lazım. Lale bekliyor. Gidersem mayısta gideceğim; Hıdrellez’den beş gün sonra.'],
      ['aras', 'Git dedin. Biliyorum. Ama sen dedin diye mi gideyim, ben istediğim için mi, karar veremedim.', 'viyana_git'],
      ['aras', 'Gitme dedin. Belki gitmem. Ama dedem kalmamı istemiyor; “Ben kaldım, ne oldu?” diyor.', 'viyana_kal'],
      ['aras', 'Ne istediğimi sordun. Dün gece buldum: istediğim şey bir pencere. Viyana’da da pencere var. Ama karşısında sen yoksun.', 'viyana_konus']],
      next: 'i4' },

    i4: { set: 'apartman', mood: 'apartman', on: ['anne'], lines: [
      [N, 'Akşam evde annen seni bekliyor. Masada babaannenin yazısıyla bir zarf var.'],
      ['anne', 'Saniye’nin vasiyeti. Yedi numarayı sana bırakmış. Torununa. Ben vekâletle sattım. Altı yıl önce. Kâmil Bey’e.'],
      ['anne', 'Babanın borçları vardı. Almanya’dan haciz geldi. Ben sattım, sana söylemedim. Şimdi kiracısın; benim yüzümden.'],
      [N, 'Annen zarfı sana itiyor. İçinde tek bir kâğıt: “Bu daire senin. Ama asıl sana bıraktığım daire değil; pencere. O ipi bırakma. S.”']],
      ipucu: 'Annen bir şey itiraf etti. Ne dediğin, onun bu binada hâlâ yerinin olup olmadığını belirler.',
      choices: [
        { t: '“Pencere hâlâ benim, anne. Daireyi boş ver.”', to: 'i5', set: 'vasiyet_affet', guven: { nermin: +1 } },
        { t: '“Altı yıl. Ve hiç söylemedin.”', to: 'i5', set: 'vasiyet_kizgin' },
        { t: 'Kâğıdı bir daha oku. Sesli.', to: 'i5', set: 'vasiyet_oku' }] },

    i5: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Annen kâğıdı katlayıp sana veriyor. “Pencere senin” diyor. “Hep senindi.”', 'vasiyet_affet'],
      [N, 'Ertesi sabah Telve’ye iniyorsun. Tahtada “Bugünün kahvesi: Dönüş” yazıyor; harfler bu sefer yamuk değil.'],
      ['deniz', 'Karaköy’de bir ay kaldım. Kerem iyi adam. Dükkân denize bakıyor. Ama tahtaya yazacak kimse yoktu orada.', 'k7_deniz_git'],
      ['deniz', 'Beni durdurdun. Biliyor musun, o gece vapur kalktığında içimden bir şey de kalktı. Ama ben burada kaldım. Karar mı, korku mu, bilmiyorum.', 'k7_deniz_dur'],
      ['deniz', 'Benimle o vapura bindin. Kerem’in kapısını açmadım. Bunu sana borçluyum, ya da sen bana.', 'k7_deniz_vapur'],
      [N, 'Deniz çentikli cezveyi duvardaki çivisine asıyor. Boş çivi doluyor.'],
      ['deniz', 'Yarın on dört şubat. Bir şey yok. Sadece söylüyorum.']],
      ipucu: 'Deniz bir şey söylemeden söyledi. Nasıl karşılık verdiğin, yarın kapına ne geleceğini değiştirebilir.',
      choices: [
        { t: 'Tahtaya yamuk bir kalp çiz.', to: 'g8sohbet', set: 'p8_deniz_kalp', guven: { deniz: +1 } },
        { t: '“Biliyorum.” Kahveni al, çık.', to: 'g8sohbet', set: 'p8_deniz_bil' }] },

    g8sohbet: { set: 'apartman', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Annen ağlıyor, sessizce, kaşığı çay bardağında saat yönünde çevirerek. Sonra telefonun titriyor.']],
      ipucu: 'Deniz bir şey soracak. Cevabını dikkatli ver; bu sokak her şeyi duyar.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'karaköyden döndüm. kerem iyi adam. ama tahtaya yazacak kimse yoktu orada', 'k7_deniz_git'],
        ['deniz', 'bülent bugün ilk kez tıslamadı. sen mi besledin'],
        { secenek: [
          { t: 'Ben besledim. Her sabah.', y: 1, cevap: [['deniz', 'biliyordum'], ['deniz', 'yamuk R görmüştüm tahtada']] },
          { t: 'Hüsnü Efendi besledi.', y: 0, cevap: [['deniz', 'tabii']] }] },
        ['deniz', 'on dört şubat yarın'],
        ['deniz', 'bir şey yok. sadece söylüyorum'],
        { secenek: [
          { t: 'Biliyorum.', y: 1, cevap: [['deniz', 'iyi']] },
          { t: 'Hangi gün?', y: -1, cevap: [['deniz', 'boş ver']] }] }],
        sonucMetni: { iyi: 'Deniz bir kalp yolluyor, sonra hemen siliyor. Ama sen gördün.', orta: 'Deniz çevrimdışı.', kotu: 'Deniz yazmayı bırakıyor.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'i6', sonuc: 'iyi', set: 'g8_deniz_iyi', adim: 'p8_davet.deniz', guven: { deniz: +1 } },
        { t: 'Deniz’le kısa yazıştın.', to: 'i6', set: 'g8_deniz_kisa' }] },

    i6: { set: 'apartman', mood: 'safak', lines: [
      [N, 'On dört şubat sabahı pencereni açtığında mandalda üç kâğıt var. Üçü de katlanmış, üçü de başka el yazısı.'],
      [N, 'Birincisi eğik bir yazı: “Bu akşam dokuzda bakımevinde, dedemin piyanosunda. Şarkının sonunu çalacağım. Gel. Karşıdan.”'],
      [N, 'İkincisi tebeşir tozlu: “Gece yarısı çatıda. Saçlarım açık olacak. Kimseye söyleme. D.”'],
      [N, 'Üçüncüsü düzgün, mimar harfleri: “İki numarada makarna. Sekizde. Lizbon’u ve iki numaranın anahtarlarını konuşalım. E.”'],
      [N, 'Kapının altından bir dördüncü kâğıt kayıyor. Hüsnü Efendi: “Ben çay demledim. Bir yere gitmezseniz kapıcı dairesi açık.”']],
      soru: 'On dört şubat akşamını kiminle geçireceksin?',
      ipucu: 'Üç davet ve bir çay. Hangisine gittiğin, bu hikâyenin sonunda kimin yanında duracağını belirleyecek.',
      choices: [
        { t: 'Bakımevine, Aras’ın konserine.', to: 'i7a', set: 'k8_davet_aras', guven: { aras: +1 },
          buyuk: 'On dört şubatta Aras’ın davetine gittin.' },
        { t: 'Gece yarısı çatıya, Deniz’e.', to: 'i7b', set: 'k8_davet_deniz', guven: { deniz: +1 },
          buyuk: 'On dört şubatta Deniz’in davetine gittin.' },
        { t: 'İki numaraya, Ege’nin makarnasına.', to: 'i7c', set: 'k8_davet_ege', guven: { ege: +1 },
          buyuk: 'On dört şubatta Ege’nin davetine gittin.' },
        { t: 'Kapıcı dairesine, Hüsnü Efendi’nin çayına.', to: 'i7d', set: 'k8_davet_yok', guven: { nermin: +1 },
          buyuk: 'On dört şubatta hiçbir daveti kabul etmedin.' }] },

    i7a: { set: 'hastane', mood: 'safak', on: ['aras', 'muammer'], lines: [
      [N, 'Bakımevinin salonunda denize bakan büyük bir pencere ve 1931 yapımı bir piyano var. Muammer Bey tekerlekli sandalyesinde, fötrü dizinde.'],
      [N, 'Aras şarkıyı baştan çalıyor. Susması gereken yerde susmuyor; mi, re, do, sonra yine mi. Son notadan sonra elini klavyeden kaldırıp sana bakıyor.'],
      ['aras', 'Bunun sonu yoktu. On yedi yıl. Şimdi var. Sen buradasın diye var.']],
      next: 'i8' },

    i7b: { set: 'bahce', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısı çatıda Deniz bir battaniyenin üstünde oturuyor. Saçları açık, rüzgârda yüzüne savruluyor; bu sefer homurdanmıyor.'],
      ['deniz', 'On bir yıl bu çatıya tek çıktım. Her akşam. Kimse bilmez dedim, sen biliyordun.'],
      [N, 'Deniz bir fincan uzatıyor; çentikli bakır cezveden. Kimseye yapmadığı kahve. Fincanı alırken parmakları bu sefer çekilmiyor.']],
      next: 'i8' },

    i7c: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'İki numarada masa iki kişilik kurulmuş. Ege makarnayı fazla pişirmiş; yine de gülüyor.'],
      ['ege', 'Babam dün beni aradı. Konuşabiliyor artık, biraz. İlk sorusu “Kızı buldun mu?” oldu. Senin adını bilmez; ama sorduğu sendin.'],
      [N, 'Ege masaya iki anahtar koyuyor. Biri Lizbon’daki evin, biri iki numaranın. “Seç demiyorum” diyor. “Yalnızca bil.”']],
      next: 'i8' },

    i7d: { set: 'apartman', mood: 'gece', on: ['husnu'], lines: [
      [N, 'Kapıcı dairesi bodrumun yanında, küçük ve sıcak. Hüsnü Efendi semaveri yakmış, iki bardak koymuş. Pervazda Saniye Hanım’ın yaldızlı bardaklarından biri var.'],
      ['husnu', 'Saniye Hanım verdi bunu, ölmeden önce. “Hüsnü, sen de bu binanın bir yılısın” dedi. Ben de kırmadım.'],
      ['husnu', 'Nermin Hanım sana bir not bıraktı. Açmadım. Kapıcı açmaz.'],
      [N, 'Notta dik harflerle: “Üç kişi seni çağırdı, sen kapıcının çayına geldin. Akıllısın. Ya da korkak. İkisi de bu binada yaşar. N.”']],
      next: 'i8' },

    i8: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Gece eve döndüğünde masada itiraz dosyası açık duruyor. Ege getirmiş; bilirkişi raporu gelmiş.'],
      [N, 'Rapor kesin: bina riskli. Güçlendirme ya da yıkım. Doksan gün içinde malikler karar verecek. Son toplantı 5 Mayıs, Hıdrellez akşamı.'],
      ['ege', 'Şirket iki, üç, beş ve altı numarayı aldı. Dört oy. Geriye Bayram Bey, Nermin Hanım, dükkân ve yedi numara kalıyor. Dörde dört.'],
      [N, 'Dosyanın arkasında başvuru formunun fotokopisi var. Başvuranın adı gri bir bantla kapatılmış ama bant fotokopide hafifçe kaymış.']],
      ipucu: 'Bir bant her şeyi örtmez. Dikkatli bakarsan bir rakam görebilirsin.',
      choices: [
        { t: 'Formu ışığa tut, bandın kenarına bak.', to: 'i9', set: 'form_bak', delil: 'basvuru_no', adim: 'p8_davet.form' },
        { t: 'Formu Nermin Hanım’a götür.', to: 'i9', set: 'form_nermin' },
        { t: 'Dosyayı kapat. Başvuranı bilmek istemiyorsun.', to: 'i9', set: 'form_guven' }] },

    i9: { set: 'hastane', mood: 'gergin', son: true, on: ['bayram', 'nermin'], lines: [
      [N, 'Bandın kenarında, başvuranın adresinde tek bir rakam okunuyor: daire bir.', 'form_bak'],
      [N, 'Nermin Hanım forma bakıyor ve hiçbir şey söylemiyor. Formu katlayıp cebine koyuyor.', 'form_nermin'],
      [N, 'Gece yarısı hastaneden telefon geliyor. Bayram Bey uyanmış. Koşarak gidiyorsun; Nermin Hanım senden önce varmış, camın önünde.'],
      [N, 'Bayram Bey gözlerini açıyor. Seni görünce dudakları kıpırdıyor; Nermin Hanım’a bakıyor, sonra sana.'],
      ['bayram', 'Nermin yalan söyledi. Benim için. Başvuruyu…'],
      [N, 'Monitör uzun, tiz bir ses çıkarıyor. Hemşireler koşuyor. Nermin Hanım camın önünde, elini ağzına bastırmış, kıpırdamıyor.']],
      gelecek: 'Mart. Erguvanlar açıyor. Bir sözleşme, bir kumbara, bir bank ve bir seyir defterinin son sayfası.' }
  }
};
