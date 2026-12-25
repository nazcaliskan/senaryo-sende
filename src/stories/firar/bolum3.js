import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 3: "Oda Yedide Biri Horluyor"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Gece yarısı Zeytin Dalı Motel'in bahçesi: tavla, Hüsnü Kaptan, 1965 mektubu, yirmi dört saat pazarlığı.
// Sabah kahvaltı, Gönül Hala'nın "rapor aldıralım" fikri; iz Cunda'yı gösteriyor.
// Mekânlar: oda (gece), bahce (gece), kafe (safak), sokak.
// Büyük kararlar: k3_pazarlik_saat / k3_pazarlik_ara / k3_soz_imza (c3), k3_vasi_karsi / k3_vasi_destek / k3_vasi_uyar (c6).
// Sonraki bölümlerin okuduğu küçük bayraklar: gece_baba, mektup_okuma, tavla_yen, sabah_itiraf, sabah_yalan, g3_kaptan_fikra.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Barış dedesini jandarmaya şikâyet etti; plaka kameraya takıldı.', 'k2_sikayet_et'],
    ['Barış’ı dedesini şikâyet etmekten vazgeçirdin.', 'k2_sikayet_etme'],
    ['Babaannenin bilmecesini bütün aileye gösterdin. Babaannen bunu duydu.', 'k2_bilmece_aile'],
    ['Babaannenin bilmecesini kimseye göstermedin.', 'k2_bilmece_sakla'],
    ['Babaannenin bilmecesini yalnızca Barış’la paylaştın.', 'k2_bilmece_baris'],
    ['Gece biri on dörtte babaannenin konumu bir anlığına açıldı: yüz kırk metre ötede.']],
  gorevler: [
    { id: 'f3_gece', ad: 'Gece yarısı pazarlığı', alt: 'Babaannen yüz kırk metre ötede. Aileyi uyandırmadan onunla anlaş, sabah da yüzüne bakabil.',
      adimlar: [{ id: 'mektup', ad: 'Mektubun hikâyesini doğru anlat' }, { id: 'pazarlik', ad: 'Babaannenle anlaş' }, { id: 'rapor', ad: 'Sabah babaannene rapor ver' }], gerek: 2,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · ipucu: mektubu saklayan, “Verilmeyecek” yazan el.' } }],
  nodes: {
    g3soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üçte bir motel bahçesinde, incir ağacının altındaki sarı ampulün ışığında bir semaver kaynıyor.'],
      [N, 'İki el sıkışıyor ve üç kez sallanıyor, Kapalıçarşı usulü. Ellerden biri yetmiş dokuz yaşında, öbürü senin.'],
      [N, 'Uzaktan, oda yediden düzenli bir horlama geliyor. Horlayan kişinin bu pazarlıktan haberi yok.']],
      next: 'c0' },

    c0: { set: 'oda', mood: 'gece', bolum: 'Bölüm 3 · Oda Yedide Biri Horluyor', on: ['baris'], soru: 'Yüz kırk metreyi kiminle yürüyeceksin?', lines: [
      [N, 'Ayakkabılarını karanlıkta buluyorsun. Barış yerde doğrulmuş, telefonunun ışığını avucuyla kapatıyor.', 'oda_baris'],
      [N, 'Efe yatakta, kulaklığı takılı, ağzı açık uyuyor. Barış yer yatağında oturmuş, seni bekliyor.', 'oda_efe'],
      [N, 'Bozkurt’un kapısını yavaşça açıyorsun. Barış motelin koridorundan çıkıp yanına geliyor, ceketini omzuna almış.', 'oda_araba'],
      [N, 'Motelin arkasında bahçeye açılan bir kapı var. Resepsiyondaki televizyon hâlâ aynı yarışmanın tekrarını oynatıyor; sesi koridora kadar geliyor.'],
      [N, 'Koridorun sonundaki odada babanla annen yatıyor. Kapının altından ışık sızmıyor.'],
      ['baris', 'Gidiyor muyuz, yoksa babanı mı uyandırıyoruz?'],
      [N, 'Bahçeden bir tavla zarının tahtaya düşme sesi geliyor. Sonra bir kadın kahkahası. O kahkahayı tanıyorsun.']],
      ipucu: 'Bu gece yanına aldığın kişi, sabah kimin sana kızacağını da belirler.',
      choices: [
        { t: 'Babanın kapısını çal: “Baba, kalk. Babaannem burada.”', to: 'c0b', set: 'gece_baba', guven: { baba: +2, nebahat: -1, vasi: +1 } },
        { t: '“Sen kal Barış.” Tek başına git. Bu senin babaannen.', to: 'c0b', set: 'gece_yalniz', guven: { nebahat: +1 } },
        { t: '“Hadi. İkimiz.” Barış’la birlikte sessizce çık.', to: 'c0b', set: 'gece_baris', guven: { baris: +1 } }] },

    c0b: { set: 'oda', mood: 'gece', on: ['baba', 'baris'], lines: [
      [N, 'Baban kapıyı pijamasıyla açıyor, gözlüğünü takmadan sana bakıyor. “Burada mı?” diyor. “Bu motelde mi?”', 'gece_baba'],
      ['baba', 'Annene söyleme. Sabah söyleriz. Önce ben bir göreyim.', 'gece_baba'],
      [N, 'Baban terliklerini bile giymeden önüne geçiyor. Koridorda yürürken bir eli duvarda.', 'gece_baba'],
      [N, 'Barış omuz silkiyor ve yatağa geri oturuyor. “Dedeme selam söyle” diyor. “Fıkra anlatırsa gülme, alışır.”', 'gece_yalniz'],
      [N, 'Barış önden yürüyor, kapıyı senin için tutuyor. Koridorda halı yok; ikiniz de ayakkabılarınızı elinizde taşıyorsunuz.', 'gece_baris'],
      ['baris', 'Dedemi görünce ne diyeceğimi bilmiyorum. Kızmalı mıyım, sarılmalı mıyım?', 'gece_baris'],
      [N, 'Bahçe kapısı gıcırdıyor. İncir ağacının altında iki kişi tavla oynuyor ve ikisi de aynı anda başını kaldırıp sana bakıyor.']],
      next: 'c1' },

    c1: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannen pijamasının üstüne lila hırkasını giymiş, saçlarını topuz yapmış. Karşısında beyaz bıyıklı, lacivert ceketli bir adam oturuyor.'],
      [N, 'Adamın başında bir kaptan kasketi var. Zarları avucunda sallarken gözlerini senden ayırmıyor.'],
      [N, 'Masanın kenarında yarısı yenmiş iki tost duruyor. Susurluk’tan paket yaptırmışlar belli.', 'k2_bilmece_sakla'],
      ['nebahat', 'Geldin mi? Ben de diyorum, bu çocuk bulur. Otur. Çay koy kendine.'],
      ['husnu', 'Hüsnü. Emekli kaptan. Ayvalık–Midilli hattı, otuz iki yıl. Torunun mu bu, Nebo?'],
      [N, 'Babaannene Nebo diyor. Elli dokuz yıldır kimsenin kullanmadığı bir isim olmalı bu; babaannen duyunca kızarıyor.'],
      [N, 'Baban bahçe kapısında donup kalmış. Annesinin karşısındaki adama bakıyor, adam da ona.', 'gece_baba'],
      ['nebahat', 'Necati, gel otur, ayakta durma. Adam seni yemeyecek. Tavlada yer ama.', 'gece_baba'],
      ['husnu', 'Bir el oynayalım. Kazanırsan sorularını sorarsın. Kaybedersen ben bir fıkra anlatırım.']],
      ipucu: 'Bir kaptanla tavla oynamak, onunla konuşmanın en kısa yolu. Ama nasıl oynadığın da bir cevap.',
      choices: [
        { t: 'Otur ve yenmek için oyna. Mahalle kahvesinde öğrendiğin her şeyi kullan.', to: 'c1b', set: 'tavla_yen', guven: { nebahat: +1 } },
        { t: 'Otur ve yavaşça yenil. Bir kaptanın gururu kırılmaz.', to: 'c1b', set: 'tavla_yenil' },
        { t: '“Oyun yok kaptan. Anlatın, neler oluyor?”', to: 'c1b', set: 'tavla_yok', guven: { nebahat: -1, baba: +1 } }] },

    c1b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Üç el oynuyorsunuz. Üçüncüsünde düşeş atıp kaptanın son iki pulunu kapatıyorsun. Hüsnü bıyığının altından gülüyor.', 'tavla_yen'],
      ['husnu', 'Pes. Bu çocuk sana çekmiş Nebo. Sen de beni böyle yenerdin, Cunda’daki kahvede.', 'tavla_yen'],
      [N, 'Zarı bilerek kötü atıyorsun. Kaptan anlıyor ama belli etmiyor; pulları toplarken sana bir kez göz kırpıyor.', 'tavla_yenil'],
      ['husnu', 'Kaybettin. Kural kural. Temel bir gün vapura binmiş...', 'tavla_yenil'],
      [N, 'Fıkranın sonu hiç komik değil. Ama babaannen eliyle ağzını kapatıp gülüyor; elli dokuz yıllık bir gülüş bu.', 'tavla_yenil'],
      [N, 'Hüsnü tavlayı yavaşça kapatıyor. Babaannen semaverin musluğunu çevirip senin için bir bardak dolduruyor ama yüzüne bakmıyor.', 'tavla_yok'],
      ['nebahat', 'Sorgu mu bu? Otur önce. Sorgu oturarak yapılır.', 'tavla_yok'],
      [N, 'Hüsnü ceketinin iç cebinden sararmış bir zarf çıkarıp masaya koyuyor. Zarfın üstünde bir kadının el yazısıyla tek bir kelime var: “Verilmeyecek.”']],
      next: 'c2' },

    c2: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], soru: 'Mektubu ne yapacaksın?', lines: [
      ['husnu', 'Bu mektubu 1965’te yazdım. On dört Mart’ta. Kurşunlu’daki postaneden gönderdim.'],
      ['nebahat', 'Bana hiç gelmedi. Annem almış, üstüne bunu yazmış, sandığına kaldırmış. Annem ölünce sandık bana kaldı. Üç hafta önce açtım.'],
      [N, 'Üç hafta önce. Facebook hesabını açtığın hafta. Babaannen mektubu bulunca Hüsnü’yü aramış.'],
      ['husnu', 'Ben de cevap gelmeyince başka biriyle evlendim. O da başkasıyla. Elli dokuz yıl böyle geçti.'],
      [N, 'Babaannen zarfı sana doğru itiyor. Kâğıt ince, kenarları yırtılmış; içinden üç sayfa çıkıyor.'],
      ['nebahat', 'Oku istersen. Ben yüz kere okudum. Bir kere de başkası okusun, gerçek olduğunu anlayayım.']],
      ipucu: 'Bir mektubu okumak onu tanıklığa çevirir. Okumamak da bir saygı.',
      choices: [
        { t: 'Zarfı aç ve sessizce oku.', to: 'c2b', set: 'mektup_oku', guven: { nebahat: +1 }, delil: 'mektup' },
        { t: '“Bu sizin mektubunuz. Ben okumam.” Zarfı geri ver.', to: 'c2b', set: 'mektup_okuma', guven: { nebahat: +1, baris: +1 } },
        { t: 'Mektubun fotoğrafını çek. Babana lazım olacak.', to: 'c2b', set: 'mektup_foto', guven: { baba: +1, vasi: +1 }, delil: 'mektup' }] },

    c2b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Mektup el yazısıyla, mavi mürekkeple yazılmış. “Nebahat, Midilli vapurunun ikinci seferinde seni iskelede bekleyeceğim. Bilet ikimize de alındı.”', 'mektup_oku'],
      [N, 'Son satır şöyle: “Gelmezsen her on dört Mart’ta orada olacağım. Hep.”', 'mektup_oku'],
      [N, 'Başını kaldırıyorsun. Hüsnü başını sallıyor. Elli dokuz kez gitmiş.', 'mektup_oku'],
      [N, 'Zarfı katlamadan babaannene uzatıyorsun. Babaannen alıp göğsüne bastırıyor; Hüsnü önce sana, sonra yere bakıyor.', 'mektup_okuma'],
      ['husnu', 'Saygılı torun. Bizim zamanımızda böyle olsaydı kimse kimseyi bekletmezdi.', 'mektup_okuma'],
      [N, 'Telefonunun flaşı patlıyor. Babaannen gözünü kısıyor. “Kanıt mı topluyorsun?” diyor. “Mahkeme mi kuruyoruz?”', 'mektup_foto'],
      [N, 'Hüsnü bir şey demiyor, sadece zarfı alıp cebine geri koyuyor.', 'mektup_foto'],
      [N, 'Baban zarfa bakıyor, ama dokunmuyor. Gözlüğünü çıkarıp siliyor. “Soğan kokuyor burası” diyor.', 'gece_baba'],
      ['nebahat', 'Ben bunu babana anlatamam. Ağlar, sonra soğan der. Sen anlatırsın. Doğru sırayla.']],
      next: 'g3sira' },

    g3sira: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Hüsnü ceketinin cebinden kalem çıkarıp bir peçeteye ok çiziyor. “Önce halat” diyor.']],
      ipucu: 'Önce iskele, sonra ayrılık. Mektup yazıldı ama gelmedi. Gerisi elli dokuz yıl.',
      oyun: { tur: 'sira', soru: 'Babaannenle Hüsnü Kaptan’ın hikâyesini sırayla anlat.', hata: 3,
        kartlar: ['Ayvalık iskelesinde bir halat, bir kız', 'Eylülde İstanbul’a dönüş', 'Kurşunlu’dan üç sayfalık bir mektup', 'Mektubun üstüne kırmızı kalemle “Verilmeyecek”', 'Her on dört Mart’ta iskelede bir saat', 'Facebook’ta bir arkadaşlık isteği'],
        sonucMetni: { dogru: 'Babaannen başını sallıyor. “Tamam. Sen anlatırsın. Ama soğan deme.”', yanlis: 'Hüsnü Kaptan düzeltiyor: “Önce halat, {evlat}. Her şey halatla başladı.”' } },
      choices: [
        { t: 'Hikâyeyi doğru sırayla anlattın.', to: 'g3kaptan', sonuc: 'dogru', adim: 'f3_gece.mektup', set: 'g3_hikaye_tam' },
        { t: 'Hikâyeyi biraz karıştırdın.', to: 'g3kaptan', set: 'g3_hikaye_karisik' }] },

    g3kaptan: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat'], lines: [
      [N, 'Babaannen semaver için su almaya içeri giriyor. Hüsnü’yle incir ağacının altında yalnız kalıyorsunuz.'],
      [N, 'Kaptan ceketini çıkarıp sandalyenin arkasına asıyor. Altında lacivert bir yelek var, düğmeleri pırıl pırıl.'],
      ['husnu', 'Bu yeleği Nebo dikti. Üç hafta önce kargoyla geldi. Ölçümü de sormadı, gözüyle almış.'],
      ['husnu', 'Elli dokuz yıldır görmemişti beni. Bedenim değişti ama yelek tam oldu. Terzi gözü işte.'],
      [N, 'Kaptan yeleğin cebinden bir şey çıkarıp avucunda tutuyor. Lila bir düğme; babaannenin hırkasındakilerden.'],
      ['husnu', 'Bunu da iskelede, halatı tuttuğu gün koparmıştı. Ben sakladım. Barış bilir, hep sorardı.'],
      ['husnu', 'Sana bir şey soracağım. Senin babaannen bir gün bana kızarsa ne yapmam lazım?']],
      ipucu: 'Kaptan seni bir yol arkadaşı gibi görüyor. Ona ne öğütleyeceğin, babaannenin de kulağına gidecek.',
      choices: [
        { t: '“Hiçbir şey deme. Bir sarma ye, geçer.”', to: 'g3kaptan2', set: 'kaptan_sarma', guven: { nebahat: +1 } },
        { t: '“Özür dile. Hemen. Beklersen elli dokuz yıl daha sürer.”', to: 'g3kaptan2', set: 'kaptan_ozur', guven: { baris: +1 } },
        { t: '“Bana fıkra anlatma, ona da anlatma. Yeter.”', to: 'g3kaptan2', set: 'kaptan_fikra_yok' }] },

    g3kaptan2: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat'], lines: [
      ['husnu', 'Sarma. Not ettim. Bir kaptan her zaman erzak taşır.', 'kaptan_sarma'],
      ['husnu', 'Hemen özür. Haklısın. Ben bir kere geç kaldım, bir daha kalmam.', 'kaptan_ozur'],
      [N, 'Kaptan yüzünü buruşturuyor, sonra kahkahayı basıyor. “Fıkrasız kaptan, dümensiz vapur” diyor ve yine bir fıkraya başlıyor.', 'kaptan_fikra_yok'],
      [N, 'Babaannen elinde su ibriğiyle geri dönüyor. Son cümleyi duymuş; kaptana kaş göz ediyor.'],
      ['nebahat', 'Ne konuşuyorsunuz siz? Kaptan, torunumu da mı kandırıyorsun?'],
      ['husnu', 'Ben değil Nebo. Bu torun beni kandırıyor.']],
      next: 'c3' },

    c3: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], soru: 'Babaannenle neye el sıkışacaksın?', lines: [
      [N, 'Babaannen semaverin altını kısıyor. Sonra ellerini dizlerine koyup sana dönüyor; pazarlığa oturan bir esnaf gibi.'],
      ['nebahat', 'Bayramın üçüncü günü Kozluca’da, Kocazeytin’in altında evleniyoruz. Nehir ayarladı, köyün muhtarı. Her şey hazır.'],
      ['nebahat', 'Bana yirmi dört saat ver. Babana söyleme. Yarın akşama kadar ben kendim söyleyeceğim.', '!gece_baba'],
      ['nebahat', 'Necati, sen de duydun. Bana yirmi dört saat verin. Bir gün. Sonra ne derseniz dinlerim.', 'gece_baba'],
      [N, 'Baban bir şey diyecek oluyor, sonra sana bakıyor. Karar senin elinde kalmış.', 'gece_baba'],
      ['husnu', 'Ben gelini kaçırmadım, gelin beni kaçırdı. Bunu da bil.'],
      [N, 'Babaannen elini uzatıyor. Avucu açık, sıkılmayı bekliyor.']],
      ipucu: 'Bu el sıkışma bir söz. Bu sözü kim tutacak, kim bozacak, köye varınca anlaşılacak.',
      choices: [
        { t: '“Tamam. Yirmi dört saat. Ama her gece bana bir mesaj atacaksın.”', to: 'c3b', set: 'k3_pazarlik_saat', guven: { nebahat: +1, kacis: +1 }, adim: 'f3_gece.pazarlik',
          buyuk: 'Babaannene yirmi dört saat verdin. Sırrını bir gün daha taşıyacaksın.' },
        { t: '“Olmaz. Şimdi babamı ara. Sesini duysun.”', to: 'c3b', set: 'k3_pazarlik_ara', guven: { baba: +1, nebahat: -1, vasi: +1 },
          buyuk: 'Babaannenin istediği yirmi dört saati vermedin.' },
        { t: '“Bir şartım var: Turan Amca’nın hiçbir kâğıdına imza atmayacaksın.”', to: 'c3b', set: 'k3_soz_imza', guven: { nebahat: +1 }, adim: 'f3_gece.pazarlik',
          buyuk: 'Babaannene Turan Amca’nın hiçbir kâğıdını imzalamayacağına söz verdirdin.' }] },

    c3b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu'], lines: [
      [N, 'Babaannen elini sıkıyor ve üç kez sallıyor. Sonra eline bir şey bırakıyor: lila bir düğme.', 'k3_pazarlik_saat'],
      ['nebahat', 'Her gece mesaj. Söz. Ben unutmam.', 'k3_pazarlik_saat'],
      [N, 'Babaannen elini geri çekiyor. Bir an hiçbir şey demiyor. Sonra telefonunu çıkarıp babanın numarasını tuşluyor.', 'k3_pazarlik_ara'],
      [N, 'Telefon iki kez çalıyor. Babaannen hoparlöre konuşuyor: “Necati, benim. İyiyim. Önce sesimi duy, sonra kız.”', 'k3_pazarlik_ara'],
      [N, 'Hattın öbür ucunda uzun bir sessizlik oluyor. Sonra babanın kısık sesi geliyor: “Anne?”', 'k3_pazarlik_ara'],
      [N, 'Babaannen kaşlarını kaldırıyor, sonra gülüyor. “Turan’ın kâğıdı mı?” diyor. “Torunum avukat olmuş.”', 'k3_soz_imza'],
      ['nebahat', 'Söz. Turan’a imza yok. Elim kırılsın.', 'k3_soz_imza'],
      [N, 'Hüsnü kasketini çıkarıp masaya koyuyor. İçinden kurumuş bir papatya düşüyor; sapına “14 Mart” yazılı bir etiket bağlı.']],
      route: [['gece_baba', 'c4a'], ['', 'c4b']] },

    c4a: { set: 'bahce', mood: 'gece', on: ['baba', 'nebahat', 'husnu'], lines: [
      [N, 'Baban sonunda bir sandalye çekip oturuyor. Annesinin karşısında, Hüsnü’nün yanında.'],
      ['baba', 'Neden bana söylemedin anne?'],
      ['nebahat', 'Sen hayır derdin, Necati. Kırk yıldır her şeye hayır diyorsun. Ben de bu sefer sormadım.'],
      [N, 'Baban cevap vermiyor. Hüsnü tavlanın pullarını teker teker kutusuna diziyor; bu sessizliği bozmak istemiyor.'],
      ['husnu', 'Oğlum, ben de babamdan izin istemiştim. Vermedi. Elli dokuz yıl ödedim.'],
      [N, 'Baban önce Hüsnü’ye bakıyor, sonra annesine. Sonra semaverden kendine bir çay dolduruyor.'],
      ['baba', 'Şeker var mı?'],
      [N, 'Babaannen şekerliği ona doğru itiyor. Baban iki şeker atıp karıştırıyor; kaşık bardağa her çarptığında babaannen gözlerini kapatıyor.'],
      [N, 'Saat dördü geçerken baban kalkıyor. “Annem yirmi dört saat istiyor” diyor sana. “Ben vermem. Ama sen verdiysen, sen bilirsin.”', 'k3_pazarlik_saat'],
      [N, 'Saat dördü geçerken baban kalkıyor. Annesinin omzuna elini koyuyor, bir an bekliyor, sonra odasına dönüyor.', '!k3_pazarlik_saat']],
      next: 'c5' },

    c4b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'husnu', 'baris'], lines: [
      [N, 'Saat dördü geçiyor. Babaannen hırkasını ilikliyor, Hüsnü kasketini başına geçiriyor.'],
      [N, 'Barış bahçe kapısında beliriyor. Dedesine bakıyor, dedesi de ona.', 'gece_baris'],
      [N, 'Barış dayanamayıp bahçeye iniyor. Uykusuz, saçı darmadağın; dedesini görünce olduğu yerde duruyor.', 'gece_yalniz'],
      ['husnu', 'Barış. Arabanı aldım. Kusura bakma. Benzinini de ben koydum.'],
      ['baris', 'Dede, seksen bir yaşındasın. Ehliyetin bile yenilenmedi.'],
      ['husnu', 'Kalbim yenilendi. O yeter.'],
      ['husnu', 'Bir de duydum ki beni jandarmaya vermişsin. Doğru mu?', 'k2_sikayet_et'],
      [N, 'Barış yutkunuyor. “Bulunca geri alacaktım” diyor. Kaptan başını sallıyor ama gülümsemesi biraz eksik kalıyor.', 'k2_sikayet_et'],
      ['husnu', 'Beni aratmamışsın. Aferin. Bir kaptan kendi limanını kendi bulur.', 'k2_sikayet_etme'],
      [N, 'Barış bir şey söyleyemiyor. Dedesine sarılıyor; dede de onun sırtına iki kez vuruyor, kaptan usulü.'],
      [N, 'Sonra beyaz araba motelin arka kapısından sessizce çıkıyor. Barış kendi arabasının gidişini el sallayarak izliyor.']],
      next: 'c5' },

    c5: { set: 'kafe', mood: 'safak', on: ['gonul', 'efe', 'baba', 'anne'], lines: [
      [N, 'Sabah yedide motelin lokantasında kahvaltı var. Domates, peynir, haşlanmış yumurta, bir de annenin dolmaları.'],
      [N, 'Gönül Hala telefonunu masaya bırakıyor. Ekranda Efe’nin yayınından bir kare var: gece yarısı bahçede, sarı ampulün altında birkaç gölge.'],
      ['gonul', 'Efe dün gece pencereden çekmiş. Bu sensin. Ortadaki de annem. Gece neredeydin?'],
      ['efe', 'Ben yayın açmadım. Sadece kaydettim. Fark var.'],
      [N, 'Baban yumurtasını soymayı bırakıyor. Sabahtan beri hiç konuşmadı; şimdi de konuşmuyor, ama dinliyor.', 'gece_baba'],
      [N, 'Annen çay demliğini masaya bırakıp oturuyor. Herkes sana bakıyor.']],
      ipucu: 'Dün gecenin hikâyesini bu masada ilk sen anlatacaksın. Nasıl anlattığın kimin sana güveneceğini belirler.',
      choices: [
        { t: '“Evet. Konuştum. Babaannem iyi. Bayramda evlenecek.”', to: 'c5b', set: 'sabah_itiraf', guven: { baba: +1 } },
        { t: '“O ben değilim. Gece hiç çıkmadım.”', to: 'c5b', set: 'sabah_yalan', guven: { baba: -1 } },
        { t: '“Efe, bütün gece bizi mi çektin? Biraz mahremiyet!”', to: 'c5b', set: 'sabah_efe', guven: { efe: -2 } }] },

    c5baba: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Kahvaltıdan sonra baban seni Bozkurt’un yanına çağırıyor. Kaputu açmış, yağ çubuğunu çekip bakıyor; sana bakmamak için.'],
      ['baba', 'Annem bir şey dedi mi bana dair? Bir şey sordu mu?', '!gece_baba'],
      ['baba', 'Dün gece annemin yanında, o adamın karşısında, on yaşına döndüm sanki.', 'gece_baba'],
      [N, 'Yağ çubuğunu bir bezle siliyor, yerine takıyor, sonra yine çekiyor. Üçüncü kez bakıyor.'],
      ['baba', 'Babam öldüğünde annem bir hafta konuşmadı. Sonra makinesinin başına oturdu, kırk yıl kalkmadı. Ben onu hep öyle bildim.'],
      ['baba', 'Bir kaptan. Bir vapur. Ben bunu hiç bilmedim. Sen biliyordun, değil mi?']],
      ipucu: 'Baban sana ilk kez bir şey soruyor. Cevabın ikinizin arasındaki mesafeyi ölçecek.',
      choices: [
        { t: '“Sezmiştim baba. Sana söylemeye korktum.”', to: 'c5baba2', set: 'baba_bildim', guven: { baba: +1 } },
        { t: '“Ben de yeni öğreniyorum baba. Hepimiz gibi.”', to: 'c5baba2', set: 'baba_bilmedim' },
        { t: '“Sormadın ki baba. Kırk yıldır hiç sormadın.”', to: 'c5baba2', set: 'baba_sormadin', guven: { baba: -1, nebahat: +1 } }] },

    c5baba2: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban kaputu kapatıyor. Elini kaputun üstünde tutuyor; metal güneşte ısınmış.', 'baba_bildim'],
      ['baba', 'Korkma benden. Ben kimseye bir şey yapamam. Ehliyetim bile yok.', 'baba_bildim'],
      ['baba', 'Peki. O zaman hepimiz aynı yerdeyiz. Kimse kimseden akıllı değil.', 'baba_bilmedim'],
      [N, 'Baban bir şey söyleyecek gibi oluyor, sonra vazgeçiyor. Yağ çubuğunu bir kez daha çekip bakıyor.', 'baba_sormadin'],
      ['baba', 'Haklısın. Sormadım. Sorsam ne diyecekti, onu da bilmiyorum.', 'baba_sormadin'],
      [N, 'Gönül Hala lokantanın kapısından sana el ediyor. Yüzünde bir şeyi çoktan kafasında bitirmiş birinin ifadesi var.']],
      next: 'c6' },

    c5b: { set: 'kafe', mood: 'safak', on: ['baba', 'gonul', 'efe'], lines: [
      [N, 'Masada kimse kıpırdamıyor. Annen elini ağzına götürüyor. Gönül Hala bağırmak için nefes alıyor ama baban elini kaldırıyor.', 'sabah_itiraf'],
      ['baba', 'Kiminle?', 'sabah_itiraf'],
      [N, '“Hüsnü Bey’le” diyorsun. “Kaptan. 1965’ten beri bekliyormuş.” Baban yumurtasını tabağa bırakıyor.', 'sabah_itiraf'],
      [N, 'Gönül Hala telefonu sana uzatıp fotoğrafı büyütüyor. Gölgelerden birinin elinde senin telefon kılıfın var.', 'sabah_yalan'],
      ['gonul', 'Kılıfın da mı sen değilsin?', 'sabah_yalan'],
      [N, 'Efe kıpkırmızı kesiliyor. Telefonunu cebine koyup çayına dönüyor, bir daha başını kaldırmıyor.', 'sabah_efe'],
      ['gonul', 'Konuyu değiştirme. Sen neredeydin?', 'sabah_efe'],
      [N, 'Baban sana bakıyor, sonra annesinin boş sandalyesine. Sandalyenin üstünde lila bir tülbent unutulmuş.', 'gece_baba']],
      next: 'g3sabah' },

    g3sabah: { set: 'kafe', mood: 'safak', on: ['baris'], lines: [
      [N, 'Kahvaltı masasından kalkarken telefonun titriyor. Babaannen; sabah yedi buçukta.']],
      ipucu: 'Babaannen ne olduğunu biliyor. Senden duymak istiyor. Bir de birinin dolmaları ısıtmamasını.',
      oyun: { tur: 'sohbet', kim: 'nebahat', soru: 'Babaannen sabah raporunu istiyor.', akis: [
        ['nebahat', 'Günaydın. Baban ne dedi?'],
        { secenek: [
          { t: 'Söyledim babaanne. Bağırmadı. Sadece yumurtasını bıraktı.', y: 1, if: 'sabah_itiraf', cevap: [['nebahat', 'Yumurtasını bırakıyorsa ciddi. Ama bağırmadıysa iyi.']] },
          { t: 'Babam bahçeye geldi zaten. Şeker istedi.', y: 1, if: 'gece_baba', cevap: [['nebahat', 'Şeker istediyse barıştık sayılır.']] },
          { t: 'Hiçbir şey söylemedim. Biraz kızgınım.', y: -1, cevap: [['nebahat', 'Kız. Kızmak serbest. Yüzün söylemiştir zaten. Yüzün hep söyler.']] }] },
        ['nebahat', 'Gönül’e söyle, dolmaları ısıtmasın. Zeytinyağlı dolma soğuk yenir.'],
        ['nebahat', 'Bir de Gönül bir şey kuruyor. Telefonla çok konuşuyor. Yüzünden belli.'],
        { secenek: [
          { t: 'Gözüm üstünde babaanne.', y: 1, cevap: [['nebahat', 'Aferin. Ama belli etme.']] },
          { t: 'Halam seni seviyor, korkuyor sadece.', y: 1, cevap: [['nebahat', 'Biliyorum. Korkan insan en çok sevdiğini kırar. Sen kırma.']] },
          { t: 'Bunu kendisine söyle.', y: -1, cevap: [['nebahat', 'Söylersem ağlar. Ağlarsa Saniye’yi arar. Saniye’yi ararsa bayram biter.']] }] },
        ['nebahat', 'Cunda’ya gidiyoruz. Hüsnü’nün evine. Sen yine de gelme.']],
        sonucMetni: { iyi: 'Babaannen bir kalp gönderiyor. Sonra yanlışlıkla bir patlıcan. Sonra bir kalp daha.', orta: 'Babaannen “Görüldü” bırakıyor. Onu da öğrenmiş.', kotu: 'Babaannen dört saniyelik bir sesli mesaj atıyor. Sadece bir iç çekiş.' } },
      choices: [
        { t: 'Babaannene sabah raporunu verdin.', to: 'c5baba', sonuc: 'iyi', adim: 'f3_gece.rapor', set: 'g3_rapor' },
        { t: 'Babaannenle sabah yazıştın.', to: 'c5baba', set: 'g3_rapor_yarim' }] },

    c6: { set: 'sokak', on: ['gonul', 'baris', 'baba'], soru: 'Gönül Hala’nın rapor fikrine ne diyeceksin?', lines: [
      [N, 'Motelin otoparkında Bozkurt’a eşyalar yükleniyor. Gönül Hala kolunu tutup seni bir kenara çekiyor; sesi her zamankinden alçak.'],
      ['gonul', 'Turan Abim aradı. Bir fikri var. Annem bir doktora görünsün, bir rapor alalım. Vasi diye bir şey var, biliyor musun?'],
      ['gonul', 'Annem kendi kararını veremiyorsa biz veririz. Kötülük için değil. Bu yaşta biri bir kaptana kaçarsa ne olur?'],
      ['gonul', 'Sen de dün öyle dedin ya, “biraz bunamış olabilir” diye. Abim de o yüzden hızlandı.', 'g2_hala_rapor'],
      [N, 'Baban birkaç metre ötede, Bozkurt’un lastiklerine bakıyor; bu konuşmayı duymuyormuş gibi yapıyor.'],
      [N, 'Barış da duymuş. Valizini bagaja koyarken elleri yavaşlıyor ve sana dönüp bakıyor.']],
      ipucu: 'Bir rapor kâğıt üstünde bir şey. Ama babaannenin yüzüne nasıl bakacağın o kâğıtta yazmıyor.',
      choices: [
        { t: '“Hala, babaanneme rapor mu aldıracaksın? Ciddi misin?”', to: 'c6b', set: 'k3_vasi_karsi', guven: { nebahat: +1 },
          buyuk: 'Gönül Hala’nın rapor fikrine karşı çıktın.' },
        { t: '“Belki haklısın hala. Bir bakılsın, içimiz rahatlar.”', to: 'c6b', set: 'k3_vasi_destek', guven: { nebahat: -1, vasi: +2 },
          buyuk: 'Gönül Hala’ya babaannenin muayene edilmesi gerektiğini söyledin.' },
        { t: 'Bir şey deme. Sessizce babaannene yaz: “Halam rapor diyor. Dikkat et.”', to: 'c6b', set: 'k3_vasi_uyar', guven: { nebahat: +1, efe: +1 },
          buyuk: 'Gönül Hala’nın planını sessizce babaannene haber verdin.' }] },

    c6b: { set: 'sokak', on: ['gonul', 'baris', 'efe'], lines: [
      [N, 'Gönül Hala tokat yemiş gibi geri çekiliyor. Sonra kollarını kavuşturuyor.', 'k3_vasi_karsi'],
      ['gonul', 'Ciddiyim. Biri ciddi olacak bu ailede. Annem bir kaptanla dağ bayır geziyor, siz gülüyorsunuz!', 'k3_vasi_karsi'],
      [N, 'Gönül Hala’nın yüzü yumuşuyor. Telefonunu açıp Turan Amca’ya yazıyor: “Yeğen de destek. Sinan’a söyle.”', 'k3_vasi_destek'],
      [N, 'Barış bagajı kapatıyor. Sana bakmadan Bozkurt’un yan kapısını açıyor ve içeri giriyor.', 'k3_vasi_destek'],
      [N, 'Halana başınla hak veriyormuş gibi yapıp telefonuna yazıyorsun. Babaannenin cevabı on saniyede geliyor: “Biliyordum. Gönül’ün yüzünden.”', 'k3_vasi_uyar'],
      [N, 'Efe omzunun üstünden ekranı görüyor. Bir şey demiyor ama kolunu hafifçe senin koluna çarpıyor.', 'k3_vasi_uyar'],
      [N, 'Baban lastiklere bakmayı bırakıp doğruluyor. Kimseye bir şey sormadan bagajdaki halıyı düzeltiyor; düzeltilecek bir şey yok.'],
      [N, 'Barış telefonunu çıkarıyor. Arabasının konum uygulaması açılmış; mavi nokta Ayvalık’ın karşısında, adada duruyor.']],
      next: 'c6c' },

    c6c: { set: 'sokak', on: ['baris', 'efe', 'baba'], lines: [
      ['baris', 'Cunda. Dedemin evi orada. Mavi panjurlu ev. Anahtar babamda ama dedem pencereden girmeyi bilir.'],
      ['efe', 'Pencereden mi? Seksen bir yaşında?'],
      [N, 'Annen Saniye Teyze’yle konuşmayı bırakıp başını uzatıyor. “Cunda’da balık iyi olur” diyor. “Bari öğlen balık yeriz.”'],
      ['baris', 'Seksen bir yaşında arabamı da çaldı. Pencere kolay.'],
      [N, 'Baban Bozkurt’un kapısını açıp direksiyonun başına geçmek istiyor, sonra ehliyetini hatırlayıp yolcu koltuğuna oturuyor.'],
      ['baba', 'Cunda’ya. Kimse bir şey söylemesin. Ben söylerim ne zaman ne söyleneceğini.', 'sabah_itiraf'],
      ['baba', 'Cunda’ya mı? Peki. Ama bu sefer bana her şeyi söyleyeceksiniz.', '!sabah_itiraf'],
      [N, 'Kontağı çeviriyorsun. Motor ışığı yanıp sönüyor; Bozkurt sanki ne olacağını biliyormuş gibi öksürüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Haklı aslında.', y: 1, cevap: 'Değil mi? Dedemi küçümseme.' }, { t: '(gül)', y: 0 }] }],
      next: 'c7' },

    c7: { set: 'sokak', on: ['baris', 'baba', 'efe'], son: true, lines: [
      [N, 'Ayvalık yolunda zeytinlikler başlıyor. Ağaçların gümüşü rüzgârda bir koyulaşıp bir açılıyor.'],
      [N, 'Babaannenden bir mesaj geliyor: “Yirmi dört saatin ilk saati doldu. Hâlâ söz.”', 'k3_pazarlik_saat'],
      [N, 'Mesajı kimseye göstermiyorsun. Ama Barış dikiz aynasından yüzüne bakıp gülümsüyor; ne olduğunu anlamış.', 'k3_pazarlik_saat'],
      [N, 'Babaannenden mesaj gelmiyor. Son görülme dün gece dört on iki. Babanın telefonuna da yazmamış.', 'k3_pazarlik_ara'],
      [N, 'Baban telefonunu dizine koymuş, ekranı her dakika yanıp sönüyor ama gelen hep Saniye Teyze.', 'k3_pazarlik_ara'],
      [N, 'Babaannenden bir fotoğraf geliyor: masada bir kâğıt, üstünde bir kalem, kalemin üstünde babaannenin eli. Altına “Bu kâğıt değil” yazmış.', 'k3_soz_imza'],
      [N, 'Gönül Hala’nın telefonu yine çalıyor. Saniye Teyze değil; Turan Amca. Halan bu sefer hoparlörü açmıyor.'],
      [N, 'Telefonu kulağına bastırıp “Evet abi, Cunda” diyor. “Evet, o da yanımızda. Hayır, daha konuşmadım.”'],
      [N, 'Kapatınca sana bakıyor ve bakışını hemen kaçırıyor. Sen de dikiz aynasından onu izliyorsun.'],
      ['baris', 'Babam da Cunda’ya geliyormuş. Anahtarla. Evi kilitleyecekmiş.'],
      [N, 'Barış bunu söyleyip telefonunu ters çeviriyor. Cunda köprüsü uzakta görünmeye başlıyor.'],
      [N, 'Efe yayının başlığını değiştiriyor: “Cunda’ya Giriyoruz.” Sonra telefonu indirip yalnızca camdan dışarı bakıyor.']],
      gelecek: 'Cunda’da mavi panjurlu evin önünde iki aile karşı karşıya geliyor, Haluk Bey’in kilidi ile Gönül Hala’nın sesi çarpışıyor ve bir telefon seni köyün muhtarına bağlıyor.' }
  }
};
