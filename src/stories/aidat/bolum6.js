import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 6: "İkinci Toplantı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: sokak (Moda Camii, Karacaahmet), ev (7 numara), apartman (lobi, merdiven).
// KARAKTERLER: lal, ferruh, gulseren, remzi, nalan (telefonda), kaya, burak, ezgi, hulusi.
// Okunan önceki bayraklar: cenaze_konus / cenaze_gulseren / cenaze_arka, k5_lal_yakin / k5_lal_is / k5_lal_ani, k5_teklif_kabul / _red / _kayit,
//   k4_burak_savun / k4_burak_teslim / k4_burak_sus, k1_kayit_ac, kasa_nalan, supheli_ferruh.
// Büyük kararlar: k6_mektup_lal / k6_mektup_sen / k6_mektup_bekle (f2), k6_oy_ferruh / k6_oy_lal / k6_oy_sen (f3).
// Küçük bayraklar: pazar_soz / pazar_yok, mik_saksi / mik_yaka / mik_kaya, g6_ferruh_baklava / g6_ferruh_gordu,
//   burak_kalk / burak_otur / burak_ferruh, g6_kayit_isaret / g6_kayit_karisik, zil_hulusi / zil_birak.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'a6_toplanti', ad: 'İkinci toplantı', alt: 'Necdet Bey’in koltuğu boş. Ferruh Bey oturmak istiyor. Bu kez bütün toplantıyı kaydet.',
      adimlar: [{ id: 'mik', ad: 'Mikrofonu yerleştir' }, { id: 'gizle', ad: 'Mikrofonu Ferruh Bey’den gizle' }, { id: 'sira', ad: 'Kaydı işaretle' }], gerek: 2,
      odul: { guven: { kaya: +1 }, not: 'Kaya sana daha çok güveniyor · sezon ipucu: Ferruh Bey bastonunu her vuruşunda iki kez duyuruyor.' } }],
  onceki: [
    ['Lal’in elini tuttun. Üç gündür ona ilk dokunan sen oldun.', 'k5_lal_yakin'],
    ['Lal’e “onun işini bitirelim” dedin.', 'k5_lal_is'],
    ['Lal’e dedesini anlattırdın. Simitçiye bile fiş kesermiş.', 'k5_lal_ani'],
    ['Ferruh Bey’in ikinci anahtarını aldın.', 'k5_teklif_kabul'],
    ['Ferruh Bey’in anahtarını almadın.', 'k5_teklif_red'],
    ['Ferruh Bey’i gizlice kaydettin.', 'k5_teklif_kayit'],
    ['Yükselen Asansör’ün tek ortağı Selim Aksoy: Ferruh Bey’in damadı.']],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Bir masanın üstünde eski, pirinç bir zil duruyor. Bir parmak ona dokunuyor: ding.'],
      [N, 'Lobinin köşesindeki saksının yapraklarının arasında küçük, kırmızı bir ışık yanıyor. Kimse fark etmiyor. Bir kişi hariç.'],
      [N, 'Bu gece Necdet Bey’in koltuğuna biri oturacak. Kimin oturacağına üç oy, bir mektup ve bir mikrofon karar verecek.']],
      next: 'f00' },

    f00: { set: 'sokak', bolum: 'Bölüm 6 · İkinci Toplantı', on: ['lal', 'ferruh'], lines: [
      [N, 'Pazar öğlen, Moda Camii’nin avlusu. Bütün apartman burada: siyah paltolar, beyaz mendiller, bir de Gülseren Hanım’ın tek başına getirdiği koca bir karanfil çelengi.'],
      [N, 'Ferruh Bey tabutun başında, bastonuna dayanmış duruyor. Yanında kızı Defne var, siyah gözlüklü, bir adım geride. Damadı Selim gelmemiş.'],
      ['ferruh', 'Kırk yıllık komşum. Kırk yıl aynı merdiveni çıktık. Allah rahmet eylesin.'],
      [N, 'Namazdan sonra imam “Merhumu nasıl bilirdiniz?” diye soruyor. Lal sana bakıyor. Bir adım öne çıkıp “İyi bilirdik” diyorsun, sonra bir cümle daha: “Kuruşu kuruşuna ve dürüst.”', 'cenaze_konus'],
      [N, 'İmam “Merhumu nasıl bilirdiniz?” diye soruyor. Gülseren Hanım öne çıkıyor; sesi titremiyor. “Kediye kızar, kedi beslerdi. Dürüsttü” diyor.', 'cenaze_gulseren'],
      [N, 'İmam “Merhumu nasıl bilirdiniz?” diye soruyor. Avlu bir ağızdan “İyi bilirdik” diyor. Sen arkada, Lal’in omzunun hizasında duruyorsun.', 'cenaze_arka'],
      [N, 'Ferruh Bey’in sesi “kırk yıllık komşum” derken bir an yükselmişti. Kulağın o farkı hâlâ hatırlıyor: tam bir buçuk ton.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Amin.', y: 0 }, { t: '(sesini dinle)', y: 0 }, { t: '(Lal’in koluna gir)', y: 1, guven: { lal: +1 } }] }],
      next: 'f00b' },

    f00b: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Karacaahmet’te herkes gittikten sonra mezarın başında Lal kalıyor. Sen de kalıyorsun. Toprak yeni ve nemli, tahta bir levhada yalnızca bir isim yazıyor.'],
      [N, 'Lal başını omzuna yaslıyor. Ağırlığının hepsini bırakıyor; günlerdir ayakta duruyormuş gibi.', 'k5_lal_yakin'],
      [N, 'Lal mezar taşına bakıp “Bu akşam bitireceğiz dede” diyor. Sesi sert, ama elleri ceplerinde titriyor.', 'k5_lal_is'],
      [N, 'Lal cebinden eski bir simit fişi çıkarıp toprağın üstüne koyuyor. “Bunu sakla” diyor dedesine. Sonra gülüyor ve ağlıyor, aynı anda.', 'k5_lal_ani'],
      [N, 'Mezarlığın kapısında Remzi Efendi bekliyor, şapkası elinde. İçeri girmiyor; “Ben buradan dua ederim,” diyor.'],
      ['lal', 'Dedem her sabah Moda’daki kahvecide kahvaltı ederdi. Ben de bazen giderdim. Artık kimse gitmeyecek o masaya.'],
      ['lal', 'Biri gitmeli bence. Masa boş kalmasın.']],
      ipucu: 'Bir sabah kahvaltısı için söz vermek küçük bir şey gibi görünür. Ama Lal sözleri saklar.',
      choices: [
        { t: '“Bir sabah o masada oluruz. İkimiz.”', to: 'f00c', set: 'pazar_soz', guven: { lal: +1 } },
        { t: '“Gülseren Hanım’ı da çağıralım. Bütün apartmanı.”', to: 'f00c', set: 'pazar_herkes', guven: { gulseren: +1 } },
        { t: 'Bir şey söyleme. Lal’in yanında dur.', to: 'f00c', set: 'pazar_yok' }] },

    f00c: { set: 'ev', on: ['nalan'], lines: [
      [N, 'Akşam yedi. Komiser arıyor; sesinin arkasında bir motor ve bir radyo var.'],
      ['nalan', 'Toplantıya gelemiyorum. Resmî olarak gelemem; amirim duyarsa dosyayı bugün kapatır. Ama kulağın orada olacak, değil mi?'],
      ['nalan', 'Düğün fotoğrafına baktım. Selim Aksoy. Yarın Kartal’daki adrese ekip gidecek. Sen bu akşam Ferruh Bey’i dinle.', 'kasa_nalan'],
      ['nalan', 'Bir hâkim. Hâlâ aklımda. Bu akşam konuşurken sesi nerede yükselirse bana söyle.', 'supheli_ferruh'],
      ['nalan', 'Toplantıyı kaydetme diyeceğim. Yasal değil. Demedim say. Ben bir şey demedim.'],
      [N, 'Komiser kapatıyor. Banyoda mikrofonunu test ediyorsun; fayans ve ayna en iyi akustiği veriyor. Mikrofon küçük, siyah ve bir saksı yaprağının arkasına sığacak kadar.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Orada olacak.', y: 1, cevap: 'İyi. Ben de telefonun başında olacağım.' }, { t: '(iç çek)', y: 0 }, { t: 'Neden ben?', y: -1, cevap: 'Ben bir şey yaptırmıyorum. Sen yapıyorsun.' }] }],
      next: 'f0e' },

    f0: { set: 'apartman', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Saat sekiz buçuk. Lobi boş. Plastik sandalyeler iki sıra dizilmiş, masanın üstünde Necdet Bey’in zili. Kaya kapıda nöbet tutuyor.'],
      [N, 'Geçen salı bu lobide Necdet Bey’in sesini telefonuna kaydetmiştin. Bu akşam başka bir ses kaydedeceksin.', 'k1_kayit_ac'],
      ['kaya', 'Çabuk ol. Ferruh Bey merdivende. Bastonunu duymadan duyuyorum artık, rüyamda bile.'],
      [N, 'Saksının dibinde Gülseren Hanım’ın kedilerinden biri uyuyor; mikrofonu görürse oynar.'],
      [N, 'Mikrofonu nereye koyacağına karar vermen gerek. Merdivendeki saksı sesi en temiz alır ama uzak. Yaka yakın ama görünebilir.']],
      ipucu: 'Bir mikrofon ya en iyi sesi alır ya en güvenli yerde durur. İkisi nadiren aynı yerdir.',
      choices: [
        { t: 'Saksıya, yaprakların arkasına. En temiz ses oradan.', to: 'f0b', set: 'mik_saksi', adim: 'a6_toplanti.mik' },
        { t: 'Yakana, ceketin altına. Seninle olsun.', to: 'f0b', set: 'mik_yaka', adim: 'a6_toplanti.mik' },
        { t: '“Kaya, kapı zilin bütün gece kaydetsin. Mikrofon gerekmez.”', to: 'f0b', set: 'mik_kaya', adim: 'a6_toplanti.mik', guven: { kaya: +1 } }] },

    f0b: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Lobi doluyor. Gülseren Hanım bir tepsi baklavayla geliyor; “kırk kat, kendi ellerimle” diyor herkese. Remzi Efendi çay dağıtıyor, Burak ve Ezgi en arkada oturuyor.'],
      [N, 'Duvarda “Hulusi Emlak · Moda’nın Anahtarı” afişi asılı. Gülseren Hanım ona bakıp yüksek sesle “Tövbe” diyor.', 'afis_as'],
      [N, 'Masanın altında ters çevrilmiş bir afiş, ucundan kırmızı bir “Hulusi” görünüyor.', 'afis_ters'],
      [N, 'Ferruh Bey masanın başına geçiyor, Necdet Bey’in koltuğuna değil, yanındakine. Zili önüne çekiyor ama basmadan önce sıraların arasından senin önüne yürüyor.'],
      ['ferruh', 'Yedi numara, telefonunuz açık mı? Bu toplantı yalnızca kat maliklerine aittir. Kayıt alınamaz, biliyorsunuz.'],
      [N, 'Ferruh Bey’in gözü telefonunda, cebinde, yakanda. Saygı duruşuna bir dakika var. Onun dikkatini başka yere çekmen lazım.']],
      next: 'g6kanit' },

    g6kanit: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Cebinde, elinde ve masada ne varsa ona göre bir hamle yapman gerek.']],
      ipucu: 'Bir hâkimin gözünü bir telefondan uzaklaştırmanın en iyi yolu, gözünü bir tatlıya çevirmektir.',
      oyun: { tur: 'kanit', kim: 'ferruh', soru: 'Ferruh Bey’in dikkatini neyle dağıtıyorsun?', esyalar: [
        { id: 'baklava', ad: 'Gülseren’in baklavası', t: 'Kırk kat, kendi elleriyle.', sonuc: 'dogru', tepki: 'Baklava tepsisini Ferruh Bey’e uzatıyorsun. Gülseren Hanım “Ferruh Bey en çok cevizlisini sever” diyor. Ferruh Bey bir dilim alırken gözü telefondan kayıyor.' },
        { id: 'telefon', ad: 'Telefonun', t: 'Ekranı açık.', sonuc: 'yanlis', tepki: 'Telefonunu çıkarıp “bakın, kapalı” diyorsun. Ekran yanıyor, kayıt uygulaması açık. Ferruh Bey gülümsüyor.' },
        { id: 'tutanak', delil: 'tutanak', sonuc: 'komik', tepki: 'Geçen salıdan Necdet Bey’in sesi bir anlığına telefonundan yükseliyor: “Denetim kurulu da…” Hemen kapatıyorsun. Ferruh Bey sana uzun uzun bakıyor ama bir şey demiyor.' }] },
      choices: [
        { t: 'Ferruh Bey’in gözünü baklavaya çektin.', to: 'f1', sonuc: 'dogru', set: 'g6_ferruh_baklava', adim: 'a6_toplanti.gizle', guven: { gulseren: +1 } },
        { t: 'Ferruh Bey telefonu gördü.', to: 'f1', set: 'g6_ferruh_gordu' }] },

    f1: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], sure: 10, lines: [
      [N, 'Saygı duruşundan sonra Ferruh Bey zile basıyor. Sesi sakin, cümleleri kürsüden okunur gibi düzgün.', 'g6_ferruh_baklava'],
      [N, 'Ferruh Bey zile basmadan önce sana dönüyor. “Yedi numara, telefonunuzu masaya koyun lütfen” diyor. Koyuyorsun. Mikrofon hâlâ yerinde.', 'g6_ferruh_gordu'],
      ['ferruh', 'Komşularım. Necdet’in ölümü hepimizi sarstı. Ama gerçeği bilin: o gece sığınakta bir kiracımız apartmanın elektriğini çalıyordu. Polise kendisi de söyledi.'],
      ['ferruh', 'Necdet bunu öğrenmiş olabilir. Aşağı inmiş, karanlıkta düşmüş. Kaza. Ama sorumlusu bu apartmanın içinde.'],
      [N, 'Bütün başlar en arkaya, Burak’a dönüyor. Burak beyaza dönmüş, Ezgi’nin eli onun kolunda.'],
      [N, 'Arka sırada Burak’ın dizi titriyor. Elini onun omzuna koyuyorsun; titreme durmuyor, ama Burak başını kaldırıyor.', 'burak_yan'],
      [N, 'Ön sıradan Ferruh Bey’in yüzünü görüyorsun: “kiracı” derken dudağının kenarı bir an kıpırdıyor.', 'burak_yan_yok'],
      [N, 'Burak’ın ifadesini yalnızca polis biliyordu. Ferruh Bey bunu nereden biliyor?']],
      ipucu: 'Ferruh Bey bir şeyi bilmemesi gereken bir yerden biliyor. Bunu herkesin önünde sormanın da bir bedeli var.',
      choices: [
        { t: 'Ayağa kalk: “Burak o gece oradaydı, evet. Ve orada başka biri de vardı.”', to: 'f1b', set: 'burak_kalk', guven: { nalan: -1, gulseren: +1 } },
        { t: 'Otur. Bir şey söyleme. Ferruh Bey konuştukça kayıt sürüyor.', to: 'f1b', set: 'burak_otur', varsayilan: true },
        { t: '“Ferruh Bey, bir polis ifadesinin içeriğini nereden biliyorsunuz?”', to: 'f1b', set: 'burak_ferruh', guven: { nalan: +1 } }] },

    f1b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], lines: [
      [N, 'Lobi sana dönüyor. Biri “Başka biri mi?” diye fısıldıyor. Ferruh Bey kaşlarını kaldırıp “Kimmiş o?” diye soruyor. Bir isim söylemiyorsun. Henüz.', 'burak_kalk'],
      [N, 'Oturuyorsun. Ferruh Bey bir süre daha Burak’ı anlatıyor; her cümlede sesi biraz daha yumuşuyor. Mikrofon her kelimeyi alıyor.', 'burak_otur'],
      ['ferruh', 'Ben bir hâkimim, efendim. Emekli de olsam bazı şeyler kulağıma gelir. Usulen.', 'burak_ferruh'],
      [N, 'Ezgi hemen “Usulen gelmez Ferruh Bey, bu suçtur” diyor. Ferruh Bey sana bakıyor, gözlerinde bir şey ilk kez çatlıyor.', 'burak_ferruh'],
      ['burak', 'Ben bir şey yapmadım. Ben o gece bir ses duydum. Bir baston. “Necdet, ver şunu” dedi biri.', 'k4_burak_savun'],
      [N, 'Burak başını önüne eğiyor. Teslim edildiği geceden beri bu lobide kimseyle göz göze gelmiyor.', 'k4_burak_teslim'],
      [N, 'Lobide bir uğultu kopuyor. Lal ayağa kalkıyor; elinde dedesinin yarım mektubu var.']],
      next: 'f2' },

    f2: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh'], lines: [
      ['lal', 'Dedemin son mektubu. Bu akşam okunmak üzere yazılmış. Ferruh Bey, izin verirseniz.'],
      ['ferruh', 'Lal Hanım, acınız büyük. Ama bu bir duygusal an değil, bir toplantı. Gündemde mektup yok.'],
      [N, 'Lal’in elleri titriyor. Mektubu açıp ilk satırı okuyor, sonra duruyor. Sesi boğazında kalmış.'],
      [N, 'Lobide herkes bekliyor. Ferruh Bey zile uzanıyor; bir kez daha basarsa toplantı gündeme dönecek ve mektup bir daha açılmayacak.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bırakın okusun.', y: 0, cevap: 'Usule aykırı, efendim.' }, { t: '(Lal’in yanına geç)', y: 0, guven: { lal: +1 } }, { t: 'Gündem önemli.', y: 0, guven: { lal: -1 } }] }],
      ipucu: 'Necdet Bey’in mektubunu kimin sesiyle duyduklarını komşular hep hatırlar. Ya da hiç duymadıklarını.',
      choices: [
        { t: 'Başınla onayla: “Oku Lal. Dedenin sesi bu lobide son kez duyulsun.”', to: 'f2b', set: 'k6_mektup_lal', guven: { lal: +1, gulseren: +1 },
          buyuk: 'Lal dedesinin mektubunu senin cesaretinle okudu.' },
        { t: 'Mektubu nazikçe Lal’in elinden al: “Ben okuyayım.”', to: 'f2b', set: 'k6_mektup_sen', guven: { lal: +1, kaya: +1 },
          buyuk: 'Necdet Bey’in mektubunu lobiye sen okudun.' },
        { t: 'Lal’in kulağına eğil: “Şimdi değil. Bir hâkimin önünde son kozu harcama.”', to: 'f2b', set: 'k6_mektup_bekle', guven: { nalan: +1, lal: -1 },
          buyuk: 'Mektubu okutmadın. Sona sakladın.' }] },

    f2b: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh', 'gulseren'], lines: [
      [N, 'Lal derin bir nefes alıp okuyor. Sesi önce titrek, sonra sağlam.', 'k6_mektup_lal'],
      [N, 'Mektubu alıp okumaya başlıyorsun. Ses kurgusu yaparken öğrendiğin gibi: yavaş, her cümlenin sonunda bir nefes.', 'k6_mektup_sen'],
      [N, '“Sayın komşularım. Yedek akçemizden dört yüz bin lira, altı yıl boyunca hiç yapılmamış asansör bakımlarına ödendi. Faturaları kesen şirketin sahibi, denetim kurulu başkanımızın damadıdır.”', '!k6_mektup_bekle'],
      [N, '“Kimin imzası varsa, ben dahil, hesap vereceğiz.” Lobi buz kesiyor. Gülseren Hanım “Allah’ım” diyor. Ferruh Bey’in eli zilin üstünde kalıyor.', '!k6_mektup_bekle'],
      [N, 'Kayıt telefonunda hâlâ duruyor. Mektubun ardından Necdet Bey’in kendi sesini lobiye veriyorsun: “Denetim kurulu da dahil.”', 'k1_kayit_ac'],
      [N, 'Lal mektubu katlayıp cebine koyuyor ve oturuyor. Ferruh Bey zile basıyor. “Gündeme dönüyoruz” diyor. Mektup cebinde, kimsenin bilmediği bir koz olarak bekliyor.', 'k6_mektup_bekle'],
      ['ferruh', 'Damadımın işleri beni bağlamaz. Faturaları denetledim, evet, kâğıt üstünde. Yanılmış olabilirim. Bunun hesabını veririm. Ama bir cinayetin değil.'],
      [N, 'Ferruh Bey oturuyor. Sesi son cümlede bir buçuk ton yükselmişti. Kayıt bunu da aldı.']],
      next: 'f3' },

    f3: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'kaya'], lines: [
      [N, 'Oylama. On iki daire. Necdet Bey’in oyu varis olarak Lal’de. Ferruh Bey kendini aday gösteriyor; kimse karşı çıkmıyor, kimse de el kaldırmıyor.'],
      ['kaya', 'Başka aday yok mu? Bir tane daha olsa güzel olurdu. Demokrasi falan.'],
      ['ferruh', 'Yedi numara benim yanımda, denetim kurulunda olacak. Anahtarı da kendisine verdim.', 'k5_teklif_kabul'],
      [N, 'Lobide birkaç baş sana dönüyor. Lal’in bakışı bir an sertleşiyor.', 'k5_teklif_kabul'],
      [N, 'Gülseren Hanım sana bakıyor, Remzi Efendi kapının yanında tepsisini sıkıyor. Lal hiç kıpırdamıyor.'],
      [N, 'Elini kaldırırsan bu apartmanın bir sonraki yılı senin elinde olabilir. Ya da başka birinin.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Demokrasi falan, evet.', y: 1, cevap: 'Bak, biri katılıyor.' }, { t: '(Lal’e bak)', y: 0 }, { t: 'Sus Kaya.', y: -1, cevap: 'Susuyorum. Tarihe not düşün.' }] }],
      ipucu: 'Necdet Bey’in koltuğuna kimin oturacağı, o merdivenin anahtarının kimde olacağı demek.',
      choices: [
        { t: 'Ferruh Bey’e oy ver. Yakın dursun, gözünün önünde olsun.', to: 'f3b', set: 'k6_oy_ferruh', guven: { lal: -2, gulseren: -1 },
          buyuk: 'Ferruh Bey’i yönetici seçtin.' },
        { t: '“Lal’i aday gösteriyorum. Necdet Bey’in torunu. Oyum onun.”', to: 'f3b', set: 'k6_oy_lal', guven: { lal: +2, gulseren: +1 },
          buyuk: 'Lal’i yönetici seçtirdin.' },
        { t: 'Elini kaldır: “Ben adayım. Bir haftalık kiracıyım ama kulağım iyidir.”', to: 'f3b', set: 'k6_oy_sen', guven: { kaya: +1, remzi: +1 },
          buyuk: 'Kendini aday gösterdin ve yönetici seçildin.' }] },

    f3b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'gulseren'], lines: [
      [N, 'Elini Ferruh Bey için kaldırıyorsun. Lal sana inanamaz gözlerle bakıyor. Ferruh Bey yedi oyla seçiliyor ve zili kendine çekiyor.', 'k6_oy_ferruh'],
      ['lal', 'Gözünün önünde olsun diye mi? Dedemin koltuğu onun gözünün önünde artık.', 'k6_oy_ferruh'],
      [N, 'Lal’in adını söylüyorsun. Gülseren Hanım hemen el kaldırıyor, ardından Remzi Efendi, Kaya, Burak ve Ezgi. Lal yedi oyla seçiliyor.', 'k6_oy_lal'],
      ['lal', 'Ben mi? Ben kedileri kısırlaştırırım, apartman yönetmem. Ama dedemin zilini kimseye vermem.', 'k6_oy_lal'],
      [N, 'Kaya hemen elini kaldırıyor, ardından Gülseren Hanım, Remzi Efendi ve Lal. Burak bir an bekleyip o da kaldırıyor. Altıya beş; kazanıyorsun.', 'k6_oy_sen'],
      ['gulseren', 'Bir haftalık kiracı yönetici oldu. Halit duysa vapuru karaya oturturdu. Hayırlı olsun evladım.', 'k6_oy_sen'],
      [N, 'Ferruh Bey bastonunu alıp ayağa kalkıyor. Merdivene yürüyor ve her basamakta o ikiz tıkırtı lobiye kadar iniyor.']],
      next: 'f3l' },

    f3l: { set: 'apartman', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lobi dağılırken Lal seni posta kutularının önünde durduruyor. Gözleri hâlâ kızarık ama sesi sakin.'],
      ['lal', 'Gözünün önünde olsun diye mi seçtin onu? Dedemin zili onun elinde şimdi. Bunu nasıl yaptın?', 'k6_oy_ferruh'],
      ['lal', 'Beni seçtirdin. Korkuyorum. Ama dedemin koltuğuna başkası oturmadı. Bunu sana borçluyum.', 'k6_oy_lal'],
      ['lal', 'Kendini seçtirdin. Bir haftalık kiracı. Dedem duysa gülerdi, sonra sana bir defter verirdi.', 'k6_oy_sen'],
      [N, 'Posta kutularının üstünde mama yasağı kâğıdını kimse yeniden asmamış.'],
      [N, 'Lal anahtarlığını parmaklarının arasında çeviriyor. Anahtarlıkta küçük bir pirinç zil asılı; dedesinin zilinin minyatürü.'],
      [N, 'Sonra iyi geceler deyip merdivene yürüyor. Üçüncü kata geldiğinde durup aşağı bakıyor, ama bir şey demiyor.']],
      next: 'f3c' },

    f3c: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Toplantıdan sonra Remzi Efendi sandalyeleri tek tek katlayıp duvara diziyor. Necdet Bey’in koltuğunu en son kaldırıyor, iki eliyle, bir tabut taşır gibi.'],
      ['remzi', 'Ferruh Bey dün gece beni aradı. Gece birde. “Remzi, sığınağın anahtarı polise mi verildi?” dedi. “Verildi” dedim. Bir şey demeden kapattı.'],
      ['remzi', 'Kırk yıldır gece birde kimseyi aramaz o adam. Ben söyledim, sen de bil.'],
      [N, 'Remzi Efendi koltuğu duvara yaslıyor ve bir süre ona bakıyor. Sonra ışığı söndürmeden bodruma iniyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bunu komisere de söyle.', y: 1, cevap: 'Söylerim. Sen yanımda olursan.' }, { t: '(sandalye katla)', y: 0 }, { t: 'Belki uyuyamamıştır.', y: -1, cevap: 'Uyuyamayan adam anahtar sormaz.' }] }],
      next: 'f3y' },

    g6sira: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Merdivende, ikinci katla üçüncü kat arasında Lal ve Kaya’yla oturuyorsunuz. Mikrofonu çıkarmışsın; iki saatlik kayıt telefonunda.'],
      ['lal', 'Dedem de toplantıları böyle yazardı. Saat, olay, kim. En altta da “çay içildi.” İki saati baştan dinleme; nereye bakacağını bil.']],
      ipucu: 'Önce saygı duruşu, en son oylama. Ferruh Bey’in Burak konuşması mektuptan önceydi.',
      oyun: { tur: 'sira', soru: 'Kaydı Lal’in defterine sırayla işaretle.', hata: 3, kartlar: [
        'Saygı duruşu.',
        'Ferruh Bey Burak’ın ifadesini anlatır.',
        'Lal dedesinin mektubunu çıkarır.',
        'Oylama başlar.',
        'Ferruh Bey merdivenden çıkar: tık, tık.'] },
      choices: [
        { t: 'Kaydı sırayla işaretledin.', to: 'g6sira2', sonuc: 'dogru', set: 'g6_kayit_isaret', adim: 'a6_toplanti.sira', guven: { lal: +1 } },
        { t: 'Lal’in defterinde saatler birbirine girdi.', to: 'g6sira2', set: 'g6_kayit_karisik' }] },

    g6sira2: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      ['lal', 'Bak, dokuz kırk ikide Ferruh Bey sesini yükseltmiş. Buraya bir işaret koyuyorum.', 'g6_kayit_isaret'],
      ['kaya', 'Mektup oylamadan önce miydi sonra mı? Ben oy verirken Lal ağlıyordu ama. Neyse, sen bulursun.', 'g6_kayit_karisik'],
      [N, 'Kaya bir basamak aşağıda, dizini senin dizine dayamış oturuyor. Lal bir basamak yukarıda, kalemini dişliyor.'],
      ['kaya', 'Bu apartmanda ilk kez bir toplantıdan sonra kimse kavga etmeden oturuyoruz. Necdet Bey görse şaşırırdı.']],
      next: 'f4' },

    f4: { set: 'apartman', mood: 'gece', on: ['kaya', 'hulusi'], lines: [
      [N, 'Saat on bir. Lobiye su almaya iniyorsun. Masa boş; Necdet Bey’in zili yerinde değil.'],
      [N, 'Kaya telefonundan kapı zili kaydını açıyor. On buçukta lobiye biri giriyor, zili alıp paltosunun cebine sokuyor ve sokağa çıkıyor. Hulusi.'],
      [N, 'Tam o sırada lobinin kapısı açılıyor. Hulusi elinde zille giriyor; zilin fotoğrafını çektiği telefonu seni görünce hemen cebine sokuyor.'],
      ['hulusi', 'Komşu! Ben aldım, evet, korkma. Yeni yöneticiye teslim edecektim. Değerli bir zil, antika. Kaybolmasın dedim.'],
      [N, 'Kaya kaydı geri sarıp gösteriyor: Hulusi zili paltosuna sokarken bir an etrafına bakıyor, sonra gülümsüyor.'],
      ['hulusi', 'Bir de bir antikacı arkadaş fiyat soruyordu, sordum sadece. Satmadım! Sadece sordum.']],
      ipucu: 'Hulusi her şeyin fiyatını sorar. Ona neyin satılık olmadığını sen söyleyeceksin.',
      choices: [
        { t: 'Zili Hulusi’nin elinden al, yerine koy: “Bu zil satılmaz.”', to: 'f4z', set: 'zil_al', guven: { lal: +1, remzi: +1 } },
        { t: 'Gül. “Hulusi, yarın sabah yöneticiye kendin ver.”', to: 'f4z', set: 'zil_birak', guven: { kaya: +1 } }] },

    f5: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece yarısı. Kulaklığında toplantının kaydı. Ferruh Bey merdivenden çıkarken bastonunun sesini büyütüyorsun.'],
      [N, 'Her vuruşta iki tıkırtı. İlkinden on bir milisaniye sonra ikincisi. Kapı zili kaydındaki salı gecesini yan yana açıyorsun.'],
      [N, 'İki dalga formu üst üste biniyor. Aynı ritim, aynı sekme, aynı on bir milisaniye.'],
      [N, 'Dokuzuncu dakikada, kaydın ortasında, Kaya’nın dediği yerde: Ferruh Bey “Necdet” derken sesi kırılıyor, sonra hemen toparlanıyor.', 'kaya_gece'],
      [N, 'Kulaklıkta Hulusi’nin afişinin bir kez hışırdadığını bile duyuyorsun.', 'afis_as'],
      [N, 'Bunu bir komiserin, bir savcının ve bir avukatın önünde ispatlaman gerekecek. Kulağın emin. Ama bir mahkeme kulak istemez.']],
      gelecek: 'Ses aynı. Ama bunu bir mahkemeye kanıtlamak için bastonun kendisine ihtiyacın var. Ve Ferruh Bey bastonunu kimseye vermez.' },

    // ---- genişletme (2026-12): Ezgi'nin ricası, Hulusi'nin sandalyeleri, bodrumdan gelen yanık kokusu
    f0e: { set: 'apartman', mood: 'gece', on: ['ezgi'], soru: 'Ezgi’ye ne diyorsun?', lines: [
      [N, 'Merdivende Ezgi seni bekliyor, ceketinin düğmelerini ilikleyip açıyor. Burak yukarıda, kapının arkasında.'],
      ['ezgi', 'Burak bu akşam gelmek istemiyor. Herkes ona bakacak. Ben de istemiyorum gelmesini, ama gelmezse daha kötü olur.'],
      ['ezgi', 'Yanına oturur musun? Arka sırada. Bir şey demene gerek yok. Sadece yalnız oturmasın.'],
      [N, 'Ön sırada oturursan Ferruh Bey’in yüzünü görürsün. Arka sırada oturursan yalnızca sesini duyarsın.']],
      ipucu: 'Nerede oturduğun kimseyi kurtarmaz. Ama kimin yanında oturduğun herkesin gözüne çarpar.',
      choices: [
        { t: '“Otururum. Arka sıra benim.”', to: 'f0h', set: 'burak_yan' },
        { t: '“Ön sırada olmam lazım Ezgi. Ferruh Bey’i görmeliyim.”', to: 'f0h', set: 'burak_yan_yok' }] },

    f0h: { set: 'apartman', mood: 'gece', on: ['hulusi', 'kaya'], soru: 'Hulusi’ye ne diyorsun?', lines: [
      [N, 'Lobinin kapısından Hulusi elinde üç katlanır sandalyeyle giriyor. Sandalyelerin arkasında kırmızı harfler: “Hulusi Emlak · Moda’nın Anahtarı.”'],
      [N, '“Sandalye eksikmiş, getirdim,” diyor. Koltuğunun altında rulo yapılmış bir afiş daha var. “Bunu da şuraya asarız, kimse fark etmez.”'],
      [N, 'Kaya kapıdan kıkırdıyor. Necdet Bey’in koltuğu masanın başında boş duruyor.']],
      ipucu: 'Hulusi her yerde reklam yapar. Bu akşam lobide kimin adının asılı duracağı ise başka bir mesele.',
      choices: [
        { t: '“Sandalyeler kalsın, afiş kalmaz.”', to: 'f0', set: 'afis_yok' },
        { t: 'Afişi al, ters çevirip masanın altına koy.', to: 'f0', set: 'afis_ters' },
        { t: 'Omuz silk. “As Hulusi Bey. Necdet Bey olsa güler miydi?”', to: 'f0', set: 'afis_as' }] },

    f3y: { set: 'apartman', mood: 'gece', on: ['remzi'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Remzi Efendi bodrum merdiveninin başında duruyor ve burnunu çekiyor. Sen de duyuyorsun: aşağıdan, kazan dairesinin tarafından taze bir vişneli tütün kokusu geliyor.'],
      ['remzi', 'Aşağıda kimse olmaz bu saatte. Kazan dairesinin kapısı kilitli. Anahtarı bende, bir de yönetimde.'],
      [N, 'Merdivenin aşağısı karanlık. Kazan dairesinin kapısının önündeki paspas yerinden oynamış; biri kapının önünde durmuş.'],
      [N, 'Telefonunda iki saatlik kayıt duruyor; şarjı azalmış.']],
      ipucu: 'Bir koku bir şey kanıtlamaz. Ama o kokunun saatini kimin bildiği önemli.',
      choices: [
        { t: 'Saati not et, kokuyu tarif eden bir mesajı komisere yolla.', to: 'f3y2', set: 'koku_nalan', guven: { nalan: +1 } },
        { t: '“Remzi Efendi, kazan dairesinin anahtarını bu hafta kimseye verme.”', to: 'f3y2', set: 'koku_remzi', guven: { remzi: +1 } },
        { t: '“Biri sigara içmeye inmiştir.” Yukarı çık.', to: 'f3y2', set: 'koku_gec' }] },

    f3y2: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Komiser bir dakika içinde cevap veriyor: “saat 23.06 pipo kokusu bodrum. yazdım.”', 'koku_nalan'],
      [N, 'Remzi Efendi anahtarlığını avucunda sıkıyor. “Kimseye,” diyor. Sonra bir an duraksıyor: “Yönetim isterse ne derim?”', 'koku_remzi'],
      [N, 'Merdiven ışığı sönüyor. Yukarı çıkarken koku bir kat daha peşinden geliyor, sonra kayboluyor.', 'koku_gec'],
      [N, 'Merdivenin altındaki saksının yaprakları kıpırdıyor; bir kedi geçmiş olmalı.'],
      [N, 'Remzi Efendi bodrumun ışığını söndürmüyor.'],
      [N, 'Yukarıda, Lal’in kapısının altından ışık sızıyor. Kaya’nın sesi geliyor: “Merdivende oturalım mı? Kayıt sende.”']],
      next: 'g6sira' },

    f4z: { set: 'apartman', mood: 'gece', on: ['kaya'], soru: 'Kaya’ya ne diyorsun?', lines: [
      [N, 'Kaya seni üçüncü kata kadar geçiriyor. Kapının önünde duruyor, elleri ceplerinde.'],
      ['kaya', 'O kaydı bu gece dinleyeceksin, biliyorum. İki saat Ferruh Bey’in sesi. Kulaklıkla. Tek başına.'],
      ['kaya', 'Ben de geleyim mi? Bir şey anlamam ses dalgasından. Ama ara sıra “dur, geri al” derim. İnsan sesi lazım bu gece.'],
      [N, 'Merdivenin yukarısından Lal’in kapısının kapandığını duyuyorsunuz.']],
      ipucu: 'Bu gece yalnız kalmak işini kolaylaştırır. Ama Kaya bu soruyu bir kez sorar.',
      choices: [
        { t: '“Gel. Ama sessiz ol, nefesini bile kaydeder.”', to: 'f4z2', set: 'kaya_gece', guven: { kaya: +1 } },
        { t: '“Bu gece tek başıma dinlemem lazım Kaya. Yarın anlatırım.”', to: 'f4z2', set: 'kaya_gece_yok' }] },

    f4z2: { set: 'ev', mood: 'gece', on: ['kaya?kaya_gece'], lines: [
      [N, 'Kaya kolilerin birinin üstüne bağdaş kurup oturuyor. Kulaklığın bir tekini o takıyor. İlk yarım saatte üç kez “dur” diyor; üçünde de bir şey yok, ama dördüncüsünde var.', 'kaya_gece'],
      [N, 'Kaya başını sallıyor. “Yarın kahvaltıda,” diyor ve merdivenden iniyor. Dört numaranın kapı zilinin kırmızı ışığı bir kez yanıp sönüyor.', 'kaya_gece_yok'],
      [N, 'Kulaklığı takıyorsun. Lobinin uğultusu, çay kaşıkları, Gülseren Hanım’ın “Tövbe”si, sonra merdivende bir baston.']],
      next: 'f5' }
  }
};
