import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 5: "Söylenmeyen Kelime"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Pazar gecesi iskelede Kaan: Lâl geçen kış Ankara'ya geldi. Pazartesi okulda kimse gösteriyi hatırlamıyor; Nurhan Hoca döküm
// ailesinden, Ocak'ın defterini tutuyor, 1974 sayfasını çarşamba gösterecek. Defne üç kızlı fotoğrafı getirir. Köpük'te
// nişanlı amca, Ece'nin büyüsüz falı ve pirincin kapısı (kural 12); Arda'nın perşembe teklifi. Ece altı söylenmemiş kelimeyi
// söyler, yedinciyi söylemez. Nermin'in bahçesinde çizgi; anneanne evin önündeki basamakta.
// Bitiş: Ece'nin annesi Mert'i alıp İzmir'e gidiyor.
// Mekânlar: sokak (iskele, yokuş), okul, kafe (Köpük), apartman (Ece'nin evi), bahce (Nermin'in bahçesi).
// Okunan önceki bayraklar: k1_ece_*, k2_ece_*, k3_ece_*, k3_defne_*, k4_kaan_*, k4_lal_*.
// Büyük kararlar:
//   k5_hoca_guven / k5_hoca_kac      Nurhan Hoca'ya her şeyi anlat ya da ondan uzak dur (f2c)
//   k5_arda_evet / k5_arda_ece       Arda'nın perşembe yürüyüşü: kabul ya da "Ece'yi çağır" (f4b)
// Mini oyunlar: g5kanit Hoca'ya ne gösterirsin (kanıt) · g5ara Ece'nin kolileri (ara) · f1 süreli karar.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] }
};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Ece pirinç cezveden “Taşınmamız ertelensin” dedi. Süre söylemedi.'],
    ['Kaan’ın yalanını yüzüne söyledin.', 'k4_kaan_yuzles'],
    ['Kaan’ın yalanını gördün ve sustun.', 'k4_kaan_izle'],
    ['Lâl Hanım’ın teklifini geri çevirdin.', 'k4_lal_ret'],
    ['Lâl Hanım’a “Düşüneceğim” dedin.', 'k4_lal_dusun'],
    ['Bakır cezve ocaktan düştü. Yedi gün.']],
  gorevler: [
    { id: 't5_kelime', ad: 'Söylenmeyen kelime', alt: 'Ocak yedi gün verdi. İlk gün: kimin neyi bildiğini öğren.',
      adimlar: [{ id: 'hoca', ad: 'Nurhan Hoca’yı ikna et' }, { id: 'foto', ad: 'Üç kızlı fotoğrafa bak' }, { id: 'koli', ad: 'Ece’nin kolilerine bak' },
        { id: 'yeter', ad: 'Pirincin kapısını öğren' }, { id: 'anne', ad: 'Anneannenle basamakta otur' }],
      gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor · ipucu: söylenen kelime söylenmemiş sayılmaz.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah yedi. Yokuşun dibinde beyaz bir araba. Bagajı açık.'],
      [N, 'Arka camın arkasında küçük bir el cama vuruyor: iki kısa, bir uzun.'],
      [N, 'Korkuluğa yaslanmış bir kız ağlamamaya çalışıyor.']],
      next: 'f1' },

    f1: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · Söylenmeyen Kelime', on: ['kaan'], sure: 10, soru: 'Kaan’a ne yapacaksın?', lines: [
      [N, 'Pazar gecesi. Gazinodan dönerken iskelenin tek lambasının altında Kaan oturuyor. Bir balıkçı oltasını topluyor.'],
      [N, 'Kaan palmiyelerin altında seni gördüğünü biliyor. Sen de onun gördüğünü biliyorsun.', 'k4_kaan_izle'],
      ['kaan', 'Geçen kış Ankara’daki evimize geldi. Gümüş saçlı, siyah arabalı. Babaannemi tanıdığını söyledi.', 'k4_kaan_izle'],
      ['kaan', 'Ankara’yı sana anlatmıştım. Yarım anlattım. Gümüş saçlı kadın babaannemi tanıdığını söyledi.', 'k4_kaan_yuzles'],
      ['kaan', 'Bir teklif yaptı. Ondan sonra annemler beni babaanneme yolladı. “Ona iyi gelirsin” dediler.'],
      ['kaan', 'Bakır cezveyi getirirsem babaannemi bahçeden çıkaracaktı. Gümüş bir çizgiyi silebilirmiş.', 'k4_kaan_yuzles'],
      ['kaan', 'Gerisi daha kötü. Gerisini anlatamam. Henüz.', 'k4_kaan_yuzles'],
      [N, 'Simitçi tezgâhını kapatırken size bayat bir simit uzatıyor. “Bedava” diyor. Kaan simidi ikiye bölüyor, büyük yarısını sana veriyor.']],
      ipucu: 'Kaan bir yerde duruyor. Onu itebilirsin, bekleyebilirsin ya da yanına oturabilirsin.',
      choices: [
        { t: '“Gerisini şimdi anlat.”', to: 'f1b', guven: { kaan: -1 }, set: 'kaan_zorla' },
        { t: 'Bekle. Simidini ye.', to: 'f1b', guven: { kaan: +1 }, varsayilan: true },
        { t: 'Alnını onun alnına daya.', to: 'f1b', guven: { kaan: +2 }, set: 'alin_alina' }] },

    f1b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan yüzünü denize çeviriyor. “Çarşamba” diyor. “Çarşambaya kadar bekle. Söz.”', 'kaan_zorla'],
      [N, 'Kaan’ın alnı soğuk. Bir süre öyle duruyorsunuz. Balıkçı ıslık çalarak yanınızdan geçiyor.', 'alin_alina'],
      [N, 'Kaan simidinin susamlarını denize atıyor. Bir martı iniyor, kalkıyor.'],
      ['kaan', 'Bir şey söyleyeceğim. Bu sefer doğru. Seni o kadın için tanımak istemedim. Sonra istedim. Kendim için.'],
      [N, 'Kulakları kızarıyor. Bunu söylediğine pişman ama geri almıyor.']],
      next: 'f1c' },

    f1c: { set: 'oda', mood: 'safak', on: ['anne'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'Pazartesi sabahı mutfakta üç kuşak. Annen ayakta çay içiyor, anneannen çekirdekleri diziyor, sen ekmeğine peynir sürüyorsun.'],
      [N, 'Annen bir anneannene bir sana bakıyor. “Siz ikiniz bir şey saklıyorsunuz” diyor. “Günlerdir.”'],
      ['anne', 'Saklamıyoruz. Söylemiyoruz. Ayrı şeyler.'],
      [N, 'Annen gülmüyor. Çantasını omzuna atıp kapıda duruyor. “Ben bu evde hep dışarıda kaldım” diyor. “Bari bu sefer söyleyin.”'],
      [N, 'Anneannen sana bakıyor. Karar senin, der gibi.'],
      [N, 'Yedi gün. Bakır. Gümüşün kutusundaki şişeler. Annen hiçbirini bilmiyor.']],
      ipucu: 'Bu evin sırrını taşıyan iki kişi var. Üçüncüsü kapıda bekliyor.',
      choices: [
        { t: '“Akşam anlatacağım anne. Hepsini.”', to: 'f1d', guven: { anne: -1 }, set: 'anneye_aksam' },
        { t: '“Bir şey yok anne. Geç kalıyorsun.”', to: 'f1d', guven: { anne: +1 } }] },

    f1d: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen başını sallıyor. “Akşam” diyor. Kapı kapanınca anneannen bir çekirdeği tabağın kenarından itiyor. “Akşam ben anlatırım” diyor. “O benim borcum.”', 'anneye_aksam'],
      [N, 'Annen bir şey demeden çıkıyor. Kapı her zamankinden biraz sert kapanıyor. Anneannen “Kızma ona” diyor. “Ben de kendi anneme hiç sormadım.”', '!anneye_aksam'],
      [N, 'Radyoda nakarat başlıyor. Anneannen sesi kısmıyor, açmıyor da. Yalnızca dinliyor.']],
      next: 'f2' },

    f2: { set: 'okul', on: ['ece', 'hoca'], lines: [
      [N, 'Pazartesi. Okul panosunda büyük harflerle: “Bahar Gösterisi: Başarılı bir akşam.”'],
      [N, 'Kimse gösteriyi hatırlamıyor. Ne Defne’nin sesini ne alarmı ne Ece’nin şarkısını. Sınıfta biri “Gösteri miydi o?” diye soruyor.'],
      ['ece', 'Ben hatırlıyorum. Sen de hatırlıyorsun. Başka kimse.'],
      [N, 'Matematik dersi. Nurhan Hoca sınav kâğıtlarını dağıtıyor. Seninkini masana bırakırken kenarında dört dize var.'],
      ['hoca', 'Teneffüste öğretmenler odasına gel. Yalnız.'],
      [N, 'Kâğıdın kenarındaki dizeler: “Bir fincan unutur, bir fincan saklar; bir fincan bekler bizi yokuşun başında.”']],
      next: 'f5not' },

    // Eklenen sahne (1. bölümün dileği): sınav notu.
    f5not: { set: 'okul', on: ['ece'], soru: 'Notunu ne yapacaksın?', lines: [
      [N, 'Kâğıdın sağ üst köşesinde kırmızı kalemle notun yazıyor.'],
      [N, 'Yüz. Tek bir hata yok. Oysa o sabah türevin ne olduğunu bile hatırlamıyordun. Fincana böyle dilemiştin.', 'k1_dilek_sinav'],
      [N, 'Kırk sekiz. Dileğin sesine gitti, kâğıda bir şey kalmadı.', 'k1_dilek_ses'],
      [N, 'Yüz. Kendi kâğıdındaki on iki soru, ne bir fazla ne bir eksik. Kenarında Hoca’nın küçük bir notu var: “Dikkatli olan geç kalır, ama varır.”', 'k1_dilek_dikkatli'],
      [N, 'Arka sıradaki çocuk boynunu uzatıp notunu görmeye çalışıyor. Ece dirseğiyle onu geri itiyor.']],
      ipucu: 'Bir not bazen bir dileğin makbuzudur.',
      choices: [
        { t: 'Teneffüste kâğıdı Hoca’ya geri ver: “Bunu ben hak etmedim.”', to: 'f2b', if: 'k1_dilek_sinav', set: 'f5_durust' },
        { t: 'Kâğıdı Ece’ye göster, onunkine bak.', to: 'f2b', guven: { ece: +1 } },
        { t: 'Kâğıdı katlayıp çantana sok.', to: 'f2b', set: 'f5_katla' }] },

    f2b: { set: 'okul', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Öğretmenler odası boş. Nurhan Hoca cebinden küçük, siyah bir döküm cezve çıkarıyor.'],
      ['hoca', 'Gösteri gecesi kulisteki çay ocağında herkese bundan kahve verdim. Veliler, öğretmenler. Döküm unutturur.'],
      ['hoca', 'Unutturur ama bedeli vardır. Dileyen bir anı kaybeder. Ben on yedi yaşında “unutayım” dedim. Neyi unuttuğumu da unuttum.'],
      ['hoca', 'Kırk yıldır her sınav kâğıdına dört dize yazıyorum. Aynı birine. Kime, bilmiyorum.'],
      [N, 'Pencereden bahçedeki çınara bakıyor. Gözlüğünü çıkarıp siliyor.'],
      ['hoca', 'Annem Ocak’ın defterini tutardı. Şimdi ben tutuyorum. Döküm hatırlar ki herkes unutabilsin.'],
      [N, 'Masada, getirdiğin sınav kâğıdı duruyor. Hoca kâğıdı katlayıp defterinin arasına koyuyor.', 'f5_durust'],
      ['hoca', 'Notunu geri getiren ikinci öğrencisin. Birincisini hatırlamıyorum. Ama getirdiğini hatırlıyorum.', 'f5_durust']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Herkese mi?', y: 0, cevap: 'Herkese. Bir tek kabindeki çocuğa değil.' }, { t: '(cezveye bak)', y: 0 }, { t: 'Hocam!', y: 1, cevap: 'Evet. Ben de bir aileyim.' }] }],
      next: 'g5kanit' },

    // Mini oyun (kanıt): Hoca'ya neden güvensin?
    g5kanit: { set: 'okul', mood: 'gergin', on: ['hoca'], lines: [
      ['hoca', 'Defterde 1974 sayfası var. Göstermem için bana bir sebep ver. Neden bakır bunu bilmeli?']],
      ipucu: 'Hoca bir bedel görmek istiyor. Ya da bir sorumluluk.',
      oyun: { tur: 'kanit', kim: 'hoca', soru: 'Nurhan Hoca’ya ne gösteriyorsun?', esyalar: [
        { id: 'cezve', ad: 'Bakır cezve', t: 'Ocaktan düşen cezve. Sapında çizik bir kalp.', sonuc: 'dogru', tepki: 'Hoca cezvenin sapına uzun uzun bakıyor. “Yedi gün” diyor. “Biliyorum.”' },
        { id: 'kart', delil: 'kartvizit', sonuc: 'dogru', tepki: 'Kartın arkasındaki kalbe bakınca Hoca’nın yüzü değişiyor. “Gümüş mürekkep” diyor.' },
        { id: 'odev', ad: 'Matematik ödevi', t: 'Türev. Yarısı boş.', sonuc: 'yanlis', tepki: '“Bunu da konuşacağız” diyor Hoca. “Ama bugün değil.”' },
        { id: 'nane', ad: 'Kaan’ın nane şekeri', t: 'Cebinde unutulmuş, kâğıdı yapışmış.', sonuc: 'komik', tepki: 'Hoca bir an gülümsüyor. “Nane. Rıza da...” Cümle yarıda kalıyor.' }] },
      choices: [
        { t: 'Hoca’ya bakırın yükünü gösterdin.', to: 'f2c', sonuc: 'dogru', adim: 't5_kelime.hoca', guven: { anne: +1 } },
        { t: 'Hoca bir an gülümsedi.', to: 'f2c', sonuc: 'komik', set: 'hoca_gulumsedi' },
        { t: 'Hoca ikna olmadı.', to: 'f2c', guven: { anne: -1 } }] },

    f2c: { set: 'okul', mood: 'gergin', on: ['hoca'], soru: 'Nurhan Hoca’ya güvenecek misin?', lines: [
      [N, '“Rıza” adını kendi ağzından duyunca Hoca susuyor. Kim olduğunu hatırlamıyor; adını hatırladığına şaşırıyor.', 'hoca_gulumsedi'],
      ['hoca', 'Çarşamba okuldan sonra. Defteri getireceğim. Ama bir şartla. Bana her şeyi anlatacaksın. Dileklerini, bedellerini, o kadının ne istediğini.'],
      [N, 'Ocak’ta döküm masasında oturan da oydu. Herkesin borcunu unutturmayı teklif eden de.'],
      [N, 'Bir öğretmene, bir Ocak üyesine, döküm cezvenin sahibine her şeyi anlatmak. Ya da çarşambaya kadar sessiz kalmak.']],
      ipucu: 'Döküm hatırlar ki herkes unutabilsin. Ona güvenirsen o da sana güvenebilir. Güvenmezsen defter yine gelir, ama yalnız.',
      choices: [
        { t: 'Anlat. Doğum günü gecesinden gazinoya kadar, hepsini.', to: 'f2d', set: 'k5_hoca_guven', guven: { anne: +1 },
          buyuk: 'Nurhan Hoca’ya her şeyi anlattın. Döküm artık senin tarafında.' },
        { t: '“Defteri getirin. Gerisini sonra konuşuruz.”', to: 'f2d', set: 'k5_hoca_kac',
          buyuk: 'Nurhan Hoca’dan uzak durdun. Defteri istedin, sırrını vermedin.' }] },

    f2d: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Anlatıyorsun. Hoca bir kere bile sözünü kesmiyor. Hayırın gidişini anlatırken başını sallıyor; bilir gibi.', 'k5_hoca_guven'],
      ['hoca', 'Peki. Çarşamba. Ben de sana bir şey anlatacağım. Yazarsam unuturum diye kendime yazdığım bir şey.', 'k5_hoca_guven'],
      ['hoca', 'Peki. Herkesin bir zamanı var. Defter çarşamba sırana gelecek.', 'k5_hoca_kac'],
      [N, 'Hoca döküm cezveyi cebine koyuyor. Kapıda bir an duruyor.', 'k5_hoca_kac'],
      ['hoca', 'Bir şey daha. Bu okulda gösteriyi hatırlayan üç kişi var. Sen, Ece ve Kaan. Kaan döküm içmedi. Kabindeydi.'],
      [N, 'Kaan neden içmedi? Neden hatırlamak istedi?']],
      next: 'f5araba' },

    // Eklenen sahne (gizem): okul kapısında siyah araba, bir flaş.
    f5araba: { set: 'okul', on: [], soru: 'Arabaya ne yapacaksın?', lines: [
      [N, 'Öğretmenler odasının penceresinden okul kapısı görünüyor. Karşı kaldırımda siyah, eski bir araba duruyor.'],
      [N, 'Arabanın camından bir flaş patlıyor. Biri bu pencereyi, seni çekti.', '!k4_lal_ret'],
      [N, 'Arabanın camından bir flaş patlıyor. Teklifini geri çevirdiğin kadın seni unutmamış.', 'k4_lal_ret'],
      [N, 'Zil çalmak üzere. Koridor birazdan dolacak.']],
      ipucu: 'Biri seni kadraja aldı. Sen de onu alabilirsin.',
      choices: [
        { t: 'Merdivenlerden in, arabaya koş.', to: 'f5araba2', set: 'f5_kostu' },
        { t: 'Telefonunu çıkar, sen de onu çek.', to: 'f5araba2', set: 'f5_foto' }] },

    f5araba2: { set: 'okul', on: [], lines: [
      [N, 'Kapıya vardığında araba çoktan köşeyi dönmüş. Kaldırımda yanmış, minicik bir flaş ampulü kalmış. Hâlâ sıcak.', 'f5_kostu'],
      [N, 'Fotoğraf bulanık çıkıyor. Ama direksiyonun üstündeki el net: bilekte ince bir zincir, ucunda minicik gümüş bir cezve.', 'f5_foto'],
      [N, 'Kimin kimi izlediğini bilmiyorsun artık. Belki de bir haftadır her adımın bir kadrajın içinde.'],
      [N, 'Zil çalıyor. Koridor bir anda kalabalığa boğuluyor.']],
      next: 'f3' },

    f3: { set: 'okul', on: ['defne', 'kaan'], soru: 'Kaan’ın dolabını açacak mısın?', lines: [
      [N, 'Koridorda Kaan’ın dolabının kapağı aralık. İçi bomboş. En üst rafta yalnızca kahve lekeli defteri ve bir kart.'],
      [N, 'Siyah, kenarları gümüş. Gümüş Fincan. Senin kartın sende. Bu onun kendi kartı.'],
      [N, 'Kaan arkandan geliyor. Dolabına bakıyorsun, o da senin yüzüne.'],
      ['kaan', 'Şifresi yedi yüz yetmiş yedi. Bilerek gösteriyorum.'],
      [N, 'Defterin kapağında “KELİMESİ KELİMESİNE NE DEMEK?” yazıyor. Altında, kurşun kalemle yeni bir satır: “Bir kelimenin içindeki her şeyi kabul etmek.”'],
      ['kaan', 'İstersen oku. İstersen okuma. Ama bugün değil, lütfen.']],
      ipucu: 'Kaan sana dolabını açtı. Defterini okumak, ona bir şey borçlanmak demek.',
      choices: [
        { t: 'Defteri kapat. “Çarşamba. Sen anlatırsın.”', to: 'f3b', guven: { kaan: +1 } },
        { t: 'Defterin ilk sayfasını aç.', to: 'f3b', guven: { kaan: -1 }, set: 'defteri_acti' }] },

    f3b: { set: 'okul', on: ['defne', 'kaan'], adim: 't5_kelime.foto', lines: [
      [N, 'İlk sayfada tarihli satırlar: “Ankara, ocak. Gümüş saçlı kadın. Teklif. Bakır, Saniye, torun, on altı.” Altında senin adın ve doğum günün.', 'defteri_acti'],
      [N, 'Kaan defteri elinden yavaşça alıyor. Bir şey demiyor. Bileği dönmüyor; donmuş.', 'defteri_acti'],
      [N, 'Defne koridorun öbür ucundan geliyor. Elinde katlanmış bir fotoğraf.'],
      ['defne', 'Babaannemin dolabından aldım. Söylemeden. Bu kişi bunu sana borçlu.', 'k3_defne_ortak'],
      ['defne', 'Babaannemin dolabından aldım. Senin için değil. Babaannem için.', 'k3_defne_zorla'],
      [N, 'Fotoğrafta üç kız. Anneannen, Nermin Hanım ve kenarda yarısı kesilmiş üçüncü bir kız. Bileğinde zincir, zincirin ucunda minicik gümüş bir cezve.'],
      [N, 'Telefonundaki bulanık fotoğraf aklına geliyor. Direksiyondaki bilekte de aynı zincir vardı.', 'f5_foto'],
      [N, 'Cebindeki flaş ampulü aklına geliyor. Fotoğrafı çeken kız elli yıldır hâlâ çekiyor.', 'f5_kostu'],
      [N, 'Arkasında üç harf: S, N, L. L’nin üstü çizilip silinmeye çalışılmış.'],
      ['defne', 'Bir de, Ece’ye söyle: yüksek yerden bir önceki dizenin sonunda gizli bir nefes var. Babaannem öğretmiş bana. Kimse bilmez.']],
      next: 'f3c' },

    f3c: { set: 'okul', on: ['defne', 'ece'], soru: 'Defne’yle Ece’nin arasında ne yapacaksın?', lines: [
      [N, 'Öğle teneffüsü, koridorun sonundaki pencere pervazı. Senin ve Ece’nin yeri. İlkokuldan beri.'],
      [N, 'Ece pervazda oturuyor. Defne birkaç adım ötede duruyor; gelip gelmemekte kararsız.'],
      ['defne', 'Gösteride şarkını bu kişi aldı. Kimse duymadı. Bunu biliyorum.'],
      ['ece', 'Sonra geri verdin. Mikrofonu. Dört dakika değil, ne kadar istersem.'],
      [N, 'Defne pervaza yaklaşıyor ama oturmuyor. Pervaz ikiniz için yapılmış gibi dar.'],
      ['defne', 'Gizli nefes. Yüksek yerden bir önceki dizenin sonunda. Denersen çatlamaz.'],
      [N, 'Ece bir süre Defne’ye bakıyor. Sonra sana bakıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Duymadılar.', y: 0, cevap: 'Duymadılar.' }, { t: '(Ece’ye bak)', y: 1 }] }],
      ipucu: 'Pervaz ikinizin yeri. Üçüncü biri sığar mı?',
      choices: [
        { t: 'Kay. Pervazda Defne’ye yer aç.', to: 'f3d', guven: { defne: +1, ece: +1 }, set: 'pervaz_uc' },
        { t: 'Kıpırdama. “Teşekkürler Defne.”', to: 'f3d', guven: { ece: +1, defne: -1 } }] },

    f3d: { set: 'okul', on: ['defne', 'ece'], lines: [
      [N, 'Kayıyorsun. Ece de kayıyor. Defne pervazın ucuna, yarım oturuyor. Kurdelesinin ucu Ece’nin omzuna değiyor.', 'pervaz_uc'],
      ['ece', 'Sıkıştık. İyi. Sıkışınca kimse düşmez.', 'pervaz_uc'],
      [N, 'Defne başını sallıyor ve koridordan uzaklaşıyor. Kronometresi cebinde tıkırdıyor.', '!pervaz_uc'],
      [N, 'Ece nakaratın son dizesini mırıldanıyor. Yüksek yerden önce küçük bir nefes alıyor. Çatlamıyor.']],
      next: 'f5tost' },

    // Eklenen sahne (gündelik): kantinde tostun büyük yarısı.
    f5tost: { set: 'okul', on: ['ece', 'kaan'], soru: 'Tostun büyük yarısını kime vereceksin?', lines: [
      [N, 'Kantinde Ece tostu her zamanki gibi ikiye bölüyor ve büyüğünü sana uzatıyor.'],
      [N, 'Notunu sormuyor. Çantandaki katlanmış kâğıdı gördü ama görmemiş gibi yapıyor.', 'f5_katla'],
      [N, 'Kaan elinde boş bir tepsiyle geliyor. Kantinci son tostu az önce satmış.'],
      ['kaan', 'Sorun değil. Aç değilim zaten.'],
      [N, 'Midesi tam o anda guruldıyor. Ece gülmemek için kaşlarını kaldırıyor.']],
      ipucu: 'Bir tost bir tosttur. Ama bu masada kimin kime ne verdiği sayılır.',
      choices: [
        { t: 'Büyük yarıyı Kaan’a uzat.', to: 'f5tost2', set: 'f5_tost', guven: { kaan: +1 } },
        { t: 'Büyük yarıyı ısır. Küçüğü Kaan’a ver.', to: 'f5tost2', guven: { ece: +1 } }] },

    f5tost2: { set: 'okul', on: ['ece', 'kaan'], lines: [
      [N, 'Kaan tostu iki eliyle alıyor, bir lokmada yarısını bitiriyor. Ece sana bakıp başını iki yana sallıyor: on yıldır o yarı senindi.', 'f5_tost'],
      ['ece', 'Tamam. Yarından sonra üçe bölerim. Kimse ağlamasın.', 'f5_tost'],
      [N, 'Kaan ağzı dolu dolu “Borçluyum” diyor. Kırıntılar defterinin üstüne dökülüyor.', 'f5_tost'],
      [N, 'Ece küçük yarıyı Kaan’a itiyor, kendine hiçbir şey bırakmıyor. Kaan itiraz edemeden kalkıp çay almaya gidiyor.', '!f5_tost'],
      ['kaan', 'Ece hep böyle mi? Her şeyi bölüyor, kendine bir şey kalmıyor.', '!f5_tost']],
      next: 'f4' },

    f4: { set: 'kafe', on: ['arda', 'ece'], lines: [
      [N, 'Okuldan sonra Köpük. Kapının yanındaki masada yaşlı bir adam oturuyor; ceketinin cebinde solmuş bir çiçek. Kırk yıldır nişanlı olan adam.'],
      ['arda', 'Her gün aynı masada. Kırk yıl önce babaannemin cezvesinden “Düğünüm ertelensin” dedi. Nişanlısı on yıl önce öldü. Hâlâ yeter demedi.'],
      [N, 'Adam gazetesini katlıyor, sana bakıp başını eğiyor.'],
      ['ece', 'Arda, benim falıma bak. Büyüsüz. Merak ettim.'],
      [N, 'Arda Ece’nin fincanını çevirip bekliyor. Sonra tabağın üstünden içine bakıyor. Gülüşü yana kaymıyor bu sefer.'],
      ['arda', 'Ortada söylenmemiş bir kelime var. Bu masadaki bir kişiye.'],
      [N, 'Ece sana bakmıyor. Ama elini masanın altında elinin yanına koyuyor.'],
      [N, 'Kapının yanındaki adamın cebindeki çiçek bugün solmuş değil. Dün taktığın sarı kasımpatı, suya konmuş gibi taze.', 'f4_cicek']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Bana mı?', y: 1, cevap: 'Telve öyle diyor.' }, { t: '(Ece’ye bak)', y: 1 }, { t: 'Saçmalık.', y: -1, cevap: 'Büyüsüz falda saçmalık olmaz.' }] }],
      next: 'f4a' },

    f4a: { set: 'kafe', on: ['arda', 'ece'], adim: 't5_kelime.yeter', lines: [
      ['arda', 'Bir kural daha var, pirincin kapısı. Dilek bitmeden söylediğin kelime artık söylenmemiş sayılmaz. Pirinç onu alamaz.'],
      ['arda', 'Ne kadar çok söylersen, pirinç o kadar az bulur. Yeter dediğin gün eli boş kalır.'],
      ['ece', 'Yani söylenmeyen ne varsa söylersem, yeter dediğimde bir şey kaybetmem.'],
      ['arda', 'Kaybetmezsin. Ama hepsini söylemek kolay değil. Amcaya sor.'],
      [N, 'Ece fincanını tabağa bırakıyor. Bir şey hesaplıyor gibi. Parmaklarıyla masaya vuruyor: bir, iki, üç...']],
      next: 'f4b' },

    f4b: { set: 'kafe', on: ['arda'], soru: 'Arda’ya ne diyeceksin?', lines: [
      [N, 'Ece lavaboya gidince Arda tezgâhın üstünden eğiliyor. Bileğindeki kahve lekesi bir harita gibi.'],
      ['arda', 'Perşembe akşam sahil yolunda yürüyeceğim. Büyüsüz. Fincansız. Benimle gelir misin?'],
      [N, 'Gülüşü yana kayıyor. Ama gözleri bir an lavabonun kapısına gidiyor. Ece’nin gittiği kapıya.'],
      [N, 'Arda Ece’ye bakıyor. Sana teklif ederken bile.'],
      ['arda', 'Düşünmen gerekiyorsa düşün. Ben pirinç ailesindenim. Beklemeyi bilirim.']],
      ipucu: 'Arda bir kapı açıyor. Ama bakışı başka bir kapıda.',
      choices: [
        { t: '“Gelirim. Perşembe.”', to: 'f4c', set: 'k5_arda_evet', guven: { arda: +2 },
          buyuk: 'Arda’nın perşembe yürüyüşüne evet dedin.' },
        { t: '“Ece’yi çağır. Bence onunla yürümek istiyorsun.”', to: 'f4c', set: 'k5_arda_ece', guven: { arda: +1, ece: +1 },
          buyuk: 'Arda’yı Ece’ye yönlendirdin. Arda’nın bakışını gördün.' }] },

    f4c: { set: 'kafe', on: ['arda', 'ece'], lines: [
      ['arda', 'Perşembe. Saat altıda iskelede. Kahve benden, yürüyüş senden.', 'k5_arda_evet'],
      [N, 'Ece lavabodan dönüyor, ikinizin yüzüne bakıyor. Bir şey anlamış gibi gülümsüyor ama gülüşü bir saniye geç geliyor.', 'k5_arda_evet'],
      [N, 'Arda’nın kulakları kızarıyor. Bir şey diyecek, vazgeçiyor. “Belli oluyor mu?” diye fısıldıyor.', 'k5_arda_ece'],
      ['arda', 'O zaman perşembe iskelede ateş yakarız. Herkes gelir. Ece de.', 'k5_arda_ece'],
      [N, 'Köşedeki nişanlı amca kalkıyor. Kapıda duruyor, gözünü duvardaki durmuş saate dikiyor.']],
      next: 'f4d' },

    f4d: { set: 'kafe', on: ['arda'], soru: 'Amcaya ne diyeceksin?', lines: [
      [N, 'Amca kapının eşiğinde sana dönüyor. Gözleri sulu, sesi kısık.'],
      [N, '“Bakırın torunu musun?” diyor. “Bakır bir şeyi yapar, sonra biter. Pirinç bitmez. Ben kırk yıldır bekliyorum.”'],
      [N, '“Yeter desem bir kelime kaybedecektim. Hayriye’ye söylemediğim kelimeyi. Korktum. Şimdi Hayriye yok, kelime hâlâ bende.”'],
      ['arda', 'Amca, otur. Bir kahve daha yapayım.'],
      [N, 'Amca başını sallıyor ama oturmuyor. Cebindeki solmuş çiçeğe dokunuyor.']],
      ipucu: 'Kırk yıllık bir korkuya ne denir?',
      choices: [
        { t: '“Kelimeyi bana söyleyin. Söylenen kelime pirince kalmaz.”', to: 'g5ara', guven: { arda: +1 } },
        { t: 'Bir şey deme. Kapıyı onun için aç.', to: 'g5ara', guven: { anne: +1 } }] },

    // Mini oyun (ara): Ece'nin kolileri.
    g5ara: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Akşam Ece’nin evi. Babası telefonda bağırıyor, annesi mutfakta ağlıyor. Mert kalesinde. Ece seni salonda bırakıp çay koymaya gidiyor.']],
      ipucu: 'Ece bu evden çok şey götürecek. Ama bazılarını bırakıyor. Bırakılanlara bak.',
      oyun: { tur: 'ara', soru: 'Ece’nin kolilerinde ne kalmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'hali', ad: 'Post halı', t: 'Post halının içinde lacivert elbisenin çengelli iğnesi. Ece gösteriden beri takmıyor.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', t: 'Şamdanın altında katlanmış bir kâğıt: ikinizin boy çizelgesi. İki kısa, bir uzun çizgi; yıllar boyu, boy boy.' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin kenarına yaslanmış bir fotoğraf: yedi yaşınız, yokuşun başında, ikiniz bir simidi ikiye bölüyorsunuz.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervaza yokuşun bir kartpostalı sıkıştırılmış. Yokuşun başında senin evin.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Süslemeye dolanmış ışık zincirinin yarısı yanmıyor. Ece hiç değiştirmedi.' }],
        sonucMetni: { tamam: 'Bir iğne, bir çentik, bir fotoğraf. Ece bu evde her yere seni bırakmış.', eksik: 'Ece elinde iki çay bardağıyla dönüyor.' } },
      choices: [
        { t: 'Ece’nin bıraktıklarını buldun.', to: 'f5', sonuc: 'tamam', adim: 't5_kelime.koli', set: 'ece_foto' },
        { t: 'Kolilere bakamadın.', to: 'f5', guven: { ece: -1 } }] },

    f5: { set: 'apartman', on: ['ece'], soru: 'Yedinci kelimeyi soracak mısın?', lines: [
      [N, 'Şöminenin kenarındaki fotoğrafı Ece’ye uzatıyorsun. Ece gülüyor. “Simidin büyüğünü sen almıştın” diyor.', 'ece_foto'],
      ['ece', 'Pirincin kapısı. Söylemediklerimi söyleyeceğim. Yeter dediğimde pirinç bir şey bulamasın.'],
      ['ece', 'Bir: korkuyorum. İki: İzmir’i sevmiyorum. Üç: her gece Mert’in kalesinde uyuyorum. Dört: annemin ağladığını duyuyorum.'],
      ['ece', 'Beş: gösteride sana bakmasaydım söyleyemezdim. Altı: annemin elbisesi bana büyük.'],
      [N, 'Ece susuyor. Ağzı bir kelimeye açılıyor ve kapanıyor. Yedinci.'],
      ['ece', 'Yedincisi sana. Ama şimdi değil. Bir gün. Söz.'],
      [N, 'Ece’nin yüzü kızarıyor. Bir kelime, sana, söylenmemiş. Sorsan söyleyebilir. Ya da hiç söyleyemez.']],
      ipucu: 'Söylenen kelime pirince kalmaz. Ama zorla söylenen kelime de bir şey kaybeder.',
      choices: [
        { t: '“Şimdi söyle. Ne olursa olsun.”', to: 'f5b', guven: { ece: -1 }, set: 'ece_sor' },
        { t: '“Bir gün. Bekliyorum.”', to: 'f5b', guven: { ece: +1 } }] },

    f5b: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Ece ağzını açıyor. “Ye...” diyor ve duruyor. Yeter değil, başka bir şey. Kelime boğazında takılıyor; korkuyor.', 'ece_sor'],
      ['ece', 'Yapamıyorum. Bugün yapamıyorum. Kızma.', 'ece_sor'],
      [N, 'Ece başını sallıyor. Çengelli iğneyi halıdan alıp kazağının yakasına takıyor.', '!ece_sor'],
      [N, 'Mert kalesinin kapısından başını uzatıyor. “Abla, annem çağırıyor” diyor. Ece kalkıyor.'],
      [N, 'Kapıda Ece’nin babası sana bakıyor. “Bu evde bir şey var” diyor. “Eşyalar gitmek istemiyor.”']],
      next: 'f5mert' },

    // Eklenen sahne (yan karakter): Mert'in kalesindeki anahtar.
    f5mert: { set: 'apartman', on: [], soru: 'Mert’in sırrını ne yapacaksın?', lines: [
      [N, 'Ayakkabılarını giyerken Mert kalesinin kapısından seni çağırıyor. Fısıldıyor.'],
      [N, 'Avucunu açıyor. Küçük, pirinç bir anahtar. Annesinin bavulunun anahtarı.'],
      [N, 'Annesi yarın onu da götürecekmiş. Anahtar kalede olursa bavul açılmazmış, kimse gidemezmiş.'],
      [N, 'Mutfakta Ece’nin annesi çekmeceleri üçüncü kez açıp kapatıyor. Bir şey arıyor ve bulamadıkça sesi yükseliyor.'],
      [N, 'Mert’in gözleri kocaman. Seni suç ortağı seçmiş.']],
      ipucu: 'Bir çocuğun sırrını tutmak kolaydır. Sonucunu tutmak zor.',
      choices: [
        { t: '“Bunu annene sen ver, Mert. Ağlamadan.”', to: 'f6', set: 'f5_anahtar', guven: { ece: +1 } },
        { t: 'Parmağını dudağına götür. “Kimseye söylemem.”', to: 'f6', set: 'f5_sir' }] },

    f6: { set: 'bahce', mood: 'gece', on: ['nermin'], soru: 'Çizgiyi geçecek misin?', lines: [
      [N, 'Eve dönerken yeşil kapının önünde duruyorsun. Nermin Hanım bahçede, hasır sandalyede. Radyosu kapalı.'],
      ['nermin', 'Elli yıldır her akşam iki radyo aynı şarkıyı çalar. Benimki ve Saniye’ninki. Bu gece Saniye açmadı.'],
      [N, 'Beyaz çizgi ay ışığında parlıyor. Kapının önünde, bir adım ötende.'],
      ['nermin', 'Ben geçemem. Sen geçebilirsin. Hiç denedin mi?']],
      ipucu: 'Çizgi senin için değil. Ama bir adım bir şey öğretebilir.',
      choices: [
        { t: 'Çizgiyi geç.', to: 'f6b', guven: { kaan: +1 }, set: 'cizgi_gecti' },
        { t: 'Çizginin bu yanında kal. “Siz geçemiyorsanız ben de geçmem.”', to: 'f6b', guven: { anne: +1 } }] },

    f6b: { set: 'bahce', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Çizginin üstünden geçiyorsun. Hiçbir şey olmuyor. Ayakkabının altında kuru toprak.', 'cizgi_gecti'],
      ['nermin', 'Gördün mü? Senin için bir çizgi değil. Benim için bir duvar.', 'cizgi_gecti'],
      ['nermin', 'İnatçısın. Saniye’nin torunu. İyi.', '!cizgi_gecti'],
      [N, 'Nermin Hanım yarım örgüsünden bir parça mavi yün söküp sana uzatıyor.'],
      ['nermin', 'Saniye’ye ver. Anlar.'],
      [N, 'Yün avucunda sıcak. Örgünün ilmekleri hâlâ yünün içinde, kıvrım kıvrım.']],
      next: 'f6c' },

    f6c: { set: 'bahce', mood: 'gece', on: ['kaan', 'nermin'], lines: [
      [N, 'Kapının içinde Kaan duruyor. Elinde bir bardak su, babaannesinin ilacı.'],
      ['kaan', 'Yarın sabah yedide Ece’nin annesi gidiyormuş. Ece bana yazdı; sana da yazacakmış.'],
      ['kaan', 'Gelirim. Ama arkada dururum. Bu senin ve onun vedası.'],
      [N, 'Nermin Hanım ilacını içip bardağı torununa uzatıyor. “Vedasız gidilmez” diyor, kendi kendine. Kaan anlamıyor. Sen de anlamıyorsun.'],
      [N, 'Kaan kapıyı kapatırken çizginin üstünde bir an duruyor. Geçiyor; ona da bir şey olmuyor.']],
      next: 'f7' },

    f7: { set: 'sokak', mood: 'gece', on: ['anne'], soru: 'Anneannene Ocak’ı anlatacak mısın?', lines: [
      [N, 'Evin önüne geldiğinde anneannen kapının önündeki basamakta oturuyor. Elli yıldır ilk kez.'],
      ['anne', 'Annem otururdu buraya. Akşamları. Buradan yokuş daha kısa görünüyor.'],
      [N, 'Mavi yünü avucuna koyuyorsun. Anneannen yüne bakıyor, parmaklarıyla ilmekleri tek tek açıyor.'],
      ['anne', 'Kaldığı yerden sökmüş. Benim ördüğüm yerden. Elli yıl önce bu örgüye birlikte başlamıştık.'],
      [N, 'Ocak’ta olanları ona anlatmadın. Yedi gün. Bakırın borcu. Onun dileği.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Annen mi?', y: 0, cevap: 'Annem. Her akşam.' }, { t: '(yanına otur)', y: 1 }] }],
      ipucu: 'Anneannenin dileği Ocak’ın borcu. Bilirse belki taşır. Belki taşıyamaz.',
      choices: [
        { t: 'Anlat: “Yedi gün var anneanne. Senin dileğin borç sayılıyor.”', to: 'f8', guven: { anne: +1 }, adim: 't5_kelime.anne', set: 'anneye_ocak' },
        { t: 'Anlatma. Yanına otur, başını omzuna koy.', to: 'f8', adim: 't5_kelime.anne', guven: { anne: +1 } }] },

    f8: { set: 'sokak', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Anneannen uzun süre susuyor. Sonra yünü cebine koyuyor. “Bu sefer ben ödeyeceğim” diyor. Kime söylediği belli değil.', 'anneye_ocak'],
      [N, 'Anneannen başını senin başına yaslıyor. Radyo içeride kapalı. Bu gece ilk defa nakarat yok.', '!anneye_ocak'],
      [N, 'Yokuşun sonunda yeşil kapının önündeki radyo da susuyor.'],
      [N, 'Telefonun titriyor. Ece: “Annem yarın sabah Mert’i alıp İzmir’e gidiyor. Teyzemin yanına. Babamla ben kalıyoruz.”'],
      [N, 'Bir mesaj daha: “Mert bavulun anahtarını anneme kendi verdi. Ağlamadı. Ben ağladım.”', 'f5_anahtar'],
      [N, 'Bir mesaj daha: “Bavulun anahtarı yok. Annem kilidi tornavidayla kırdı. Mert kalesinden çıkmıyor.”', '!f5_anahtar'],
      [N, 'Bir mesaj daha: “Taşınmamız ertelendi. Annemin taşınması ertelenmedi.”'],
      [N, 'Bir mesaj daha: “Sabah yedide yokuşun dibinde. Gelir misin?”']],
      gelecek: 'Gelecek bölümde: Elli Yıllık Sayfa. Ocak’ın defterinde bir sayfa yırtılmış. Kaan’ın anlatmadığı “gerisi” ise çok daha kötü.' }
  }
};
