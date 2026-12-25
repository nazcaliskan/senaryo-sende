import { N } from '../_ortak.js';

// Telve Yalan Söylemez · 1. sezon · Bölüm 5: "Söylenmeyen Kelime"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: gazinodan dönüş, sahil yolunda Kaan'ın yarım itirafı -> pazartesi okul, Nurhan Hoca'nın dersi ve döküm ->
// öğle bahçe: Ece, Defne ve üç kızlı fotoğraf -> Köpük: Arda, Ece'nin falı, söylenmeyen kelime -> Ece'nin evinde akşam yemeği,
// "yeter" sorusu -> yokuş, Kaan ve Nermin'in penceresi -> gece oda, anneanne.
// Bitiş (son: true): pirinç dileğinin kelimesi kelimesine işleyişi. "Taşınmamız" ertelendi; annesinin taşınması ertelenmedi.
// Ece'nin annesi yarın sabah küçük kardeşi Mert'i alıp İzmir'e tek başına gidiyor. Aile ikiye bölünüyor.
//
// Yeni kurallar (bu bölümde açılır):
// 11. Döküm unutturur, bedelini anıdan alır: dökümde dilek tutan bir kelime değil, bir anı kaybeder.
//     Döküm ailesi Ocak'ın defterini tutar: "Döküm hatırlar ki herkes unutabilsin."
// 12. Pirinç bedelinin kapısı: dilek bitmeden önce söylenen kelime artık "söylenmemiş" sayılmaz. (Arda'nın babaannesinin sözü;
//     finalde Söylenmeyenler sonunun anahtarı.)
//
// YENİ MEKÂN: okul (sınıf, koridor). Mekânlar: sokak (sahil yolu), okul, bahce, kafe, apartman, oda.
// Karakterler (bu bölümün cast'ı): arda, hoca. nermin pencerede görünür, konuşmaz.
// Yeni karakter (sahnede yok, anlatılır): Mert, Ece'nin sekiz yaşındaki kardeşi.
//
// Önceki bölümlerden okunan bayraklar: kaan_yalan_fark, kaan_guven, kart_kaana, suc_bende, defneyi_korudu, defneyi_gosterdi,
//   fincan_defneye, fincan_bende, defne_davet, ece_kizdin, ece_sarildin, ece_ortak, arda_flort, arda_is, ece_icin, kaanla_otur,
//   arda_kalsin, masa_dort, lal_olmaz, lal_sure, sise_gordu, anneye_kart, hepsini_yazdi, dilek_sinav, kahve_sozu, boncuk,
//   tasinma_acik, ece_her_sey, anne_geliyor, gitme_dedi.
// Bu bölümün bayrakları:
//   kaan_bekle / kaan_zorla / alin_alina           sahil yolu
//   hocaya_guven / hoca_siir / hocadan_kac         Nurhan Hoca'nın teklifi
//   eceyle_defne / eceyi_sec / uc_kiz_foto         öğle bahçesi
//   ece_sor / ece_sorma                            Ece'nin falındaki söylenmeyen kelime
//   arda_randevu / arda_dost / ece_arda            Arda'nın teklifi
//   yeter_simdi / yeter_bekle / soylenmeyen        "Yeter diyeyim mi?"
//   nermine_ugra / eve_don / kaanla_yuru           yokuş
//   anneye_ocak / anneyi_koru                      gece, anneanne
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk (yokuşta korkuluk, bir alın bir alına); görev t5_kelime, yan t5_yan.
//   f1 süreli karar (8 sn, varsayılan alin_alina); f1’de 4. bölümün g4_kaan_* sonuçları okunur.
//   f2 bölündü -> g5kanit (kanıt): Nurhan Hoca’ya unutmamaya değer bir şey göster (söyleyemediğin kelime her yolda doğru) -> g5_hoca_dur / g5_hoca_israr (f2b’de) -> f2k (f2’nin kararı)
//   f3b -> g5defne (sohbet): derste Defne kronometreyle yazıyor -> g5_defne_ece / g5_defne_ben / g5_defne_sus (6. bölüm g3’te) -> f4
//   f5 bölündü -> g5ara (ara, apartman plakası): Ece’nin kolileri arasında -> g5_ece_foto / g5_ece_eksik (6. bölüm g1’de) -> f5m; f5m’de 4. bölümün g4_kural_* sonuçları
export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Gümüş Fincan Gazinosu’nda Ocak toplandı. Döküm cezveli temsilci şapkasını çıkardı: Nurhan Hoca. Yedi gün süre.'],
    ['Lâl Hanım anneannenin şişesini gösterdi. Üstünde tek kelime: özür.', 'sise_gordu'],
    ['Ocak’ın önünde ayağa kalktın: “Suç benim.”', 'suc_bende'],
    ['Ocak’ın önünde Defne’nin önüne geçtin.', 'defneyi_korudu'],
    ['Ocak’a doğruyu söyledin: cezveyi Defne aldı.', 'defneyi_gosterdi'],
    ['Pirinç kuralını sırasıyla öğrendin: yeter, bitiş, en son kelime.', 'g4_kural_dogru']],
  gorevler: [
    { id: 't5_kelime', ad: 'Söylenmeyen kelime', alt: 'Yedi günün ilk günü. Döküm unutturur, pirinç bekletir, gümüş saklar. Hangi kelimeyi kimden kurtaracaksın?',
      adimlar: [{ id: 'hoca', ad: 'Nurhan Hoca’ya cevap ver' }, { id: 'foto', ad: 'Üç kızın fotoğrafına bak' }, { id: 'koli', ad: 'Ece’nin kolilerine bak' },
        { id: 'yeter', ad: 'Ece’nin “yeter”ine karar ver' }, { id: 'anne', ad: 'Anneanneye bir şey söyle' }], gerek: 3,
      odul: { set: 't5_kelime', guven: { ece: +1 }, not: 'Ece kolilerden birinin üstüne keçeli kalemle yazdı: “İzmir’e değil. Senin.”' } },
    { id: 't5_yan', ad: 'Yokuşun gecesi', yan: true, alt: 'Bir korkuluk, bir kronometre, bir babaanne. Herkes bir şeyi bekliyor.',
      adimlar: [{ id: 'kaan', ad: 'Korkulukta Kaan’ın yanında dur' }, { id: 'defne', ad: 'Defne’nin mesajına cevap ver' }, { id: 'nermin', ad: 'Nermin Hanım’ın çayına uğra' }], gerek: 2,
      odul: { not: 'Nermin Hanım yeşil kapının önüne iki bardak çay bıraktı. Birinin tabağında bir nane şekeri.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece. Bir yokuşun korkuluğu. Aşağıda deniz, yukarıda yeşil bir kapı.'],
      [N, 'Biri tek kulaklığını çıkarmış, bileğindeki boş ipi çeviriyor. Saat yönünde.'],
      [N, 'Bir teklif yarım kalmış. Söylenmemiş bir kelime havada asılı.'],
      [N, 'Bundan önce bir gazino, bir döküm cezve ve yedi gün var.']],
      next: 'f1' },

    f1: { set: 'sokak', bolum: 'Bölüm 5 · Söylenmeyen Kelime', mood: 'gece', on: ['kaan'], sure: 8, lines: [
      [N, 'Yedi gün. Ocak sana yedi gün verdi: ya borcu kapatırsın ya cezve gümüşe gider. Birinci gün şu an, sahil yolunda bitiyor.'],
      [N, 'Dün akşam Kaan’a “Senin yanında” demiştin. Ocak boyunca yanında oturdu, defterine bir kelime bile yazmadan.', 'g4_kaan_yan'],
      [N, 'Dün akşam anneannenin cezvesinin yanında oturdun. Kaan bir adım arkanda durdu, bütün gece.', 'g4_kaan_cezve'],
      [N, 'Dün akşam kimsenin yanına oturmadın. Kaan karşıdan baktı, boş bileğindeki ipi çevirdi.', 'g4_kaan_yalniz'],
      [N, 'Deniz kapkara. İskelenin ucunda tek lamba. Bir balıkçı oltasını toplayıp gidiyor, sahilde ikiniz kalıyorsunuz.'],
      [N, 'Kaan gazinodan beri tek kelime etmedi. Elleri cepte, omuzları kulaklarında. Rüzgâr soğuk ama sebep rüzgâr değil.'],
      [N, 'Anneannenin yeleği hâlâ üstünde. Son düğme açık, kaçmak gerekirse diye. Kaçmadın.'],
      [N, 'Kafede yalan söylediğini yüzüne vurmuştun ve Kaan bunu unutmadı. Yürürken aranıza tam bir kaldırım taşı kadar mesafe koyuyor. Ne daha az, ne daha çok.', 'kaan_yalan_fark'],
      [N, 'Kafede masanın altında elini tutmuştun. Kaan şimdi elini cebinden çıkarıp senin elinin hemen yanında sallıyor. Tutmuyor, tutulmayı bekliyor gibi.', 'kaan_guven'],
      [N, 'Kartı Kaan’a vermiştin. Kaan elini ceketinin iç cebine götürüp kartı çıkarıyor, geri koyuyor, bir kez, iki kez. Kart her seferinde biraz daha ağırlaşıyor gibi.', 'kart_kaana'],
      [N, 'Gazinoda Defne’yi korumuştun ve Kaan yolda o cümleyi, siz elli yıldır neredeydiniz cümlesini iki kez kendi kendine mırıldandı. Bir kez gülerek, bir kez gülmeden.', 'defneyi_korudu'],
      [N, 'Gazinoda suçu üstlenmiştin. Kaan bir ara durup sana bakıyor: “Cezve benim, suç da benim. Kimse öyle demez. Ben hiç dememişim.”', 'suc_bende'],
      [N, 'Gazinoda Defne’yi göstermiştin ve Kaan bunu anmıyor. Ama bir ara telefonunu çıkarıp Defne’ye bir şey yazıyor, siliyor, yeniden yazıyor. Gönderip göndermediğini göremiyorsun.', 'defneyi_gosterdi'],
      [N, 'İskelenin önünde Kaan durup korkuluğa yaslanıyor ve denize bakıyor. Su korkuluğun altında hafif hafif şapırdıyor. Sonra Kaan denize konuşmaya başlıyor.'],
      ['kaan', 'Lâl Hanım’ı tanıyorum. Bunu biliyorsun zaten. Kötü yalan söylüyorum, babaannem de biliyor, Nurhan Hoca da biliyor, şimdi sen de biliyorsun. Dünyada bilmeyen kalmadı.'],
      ['kaan', 'Geçen kış bizim eve geldi. Ankara’daki eve, annemlerin evine. Kapıyı ben açtım. Kürk yakalı bir palto, bir orkide. Annem tanımadı. Ben tanımadım. O beni tanıdı.'],
      ['kaan', 'Bir teklif yaptı. Ondan sonra ben buraya, babaanneme taşındım. Annemler “Babaannen yalnız” diye bildi. Ben de öyle söyledim. Yarısı doğruydu.'],
      [N, 'Kaan cümlesini bitirmiyor. Korkuluğun pasını tırnağıyla kazıyor ve kopan bir pul suya düşüp kayboluyor.'],
      ['kaan', 'Gerisini anlatırsam bana bakışın değişir. Biliyorum. Bu bakışı biraz daha… tutmak istiyorum. Bencilce. Biliyorum. Bunu da biliyorum.'],
      [N, 'Kaan sana dönüyor. Yüzünün yarısı lambanın ışığında, yarısı denizin karanlığında. Gözlerini kaçırmadan bekliyor, sanki sen ne dersen o olacakmış gibi.']],
      ipucu: 'Kaan’ın sırrının yarısı burada, öbür yarısı kendi zamanını bekliyor. Zorlarsan bugün gelir. Beklersen bir gün kendi gelir. Yaklaşırsan ikisi de biraz ertelenir.',
      choices: [
        { t: 'Korkuluğa onun yanına yaslan: “Hazır olunca anlat. Bekleyebilirim.”', to: 'f1b', set: 'kaan_bekle', adim: 't5_yan.kaan', guven: { kaan: +1 } },
        { t: 'Sert sor: “Teklif neydi Kaan? Şimdi.”', to: 'f1b', set: 'kaan_zorla', adim: 't5_yan.kaan', guven: { kaan: -1, anne: +1 } },
        { t: 'Bir şey söyleme. Alnını onun alnına daya.', to: 'f1b', set: 'alin_alina', adim: 't5_yan.kaan', varsayilan: true, guven: { kaan: +1 }, toast: 'Kaan gözlerini kapattı.' }] },

    f1b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Korkuluğa yaslanıyorsun ve kolların neredeyse değiyor. Deniz önünüzde aynı lambanın yolunu çizmeye devam ediyor ve Kaan uzun uzun nefes veriyor.', 'kaan_bekle'],
      ['kaan', 'Bekleyebilirim dedin. Kimse bana bunu söylememişti. Babaannem elli yıldır bekliyor, ona kimse söylemedi. Bekleyebilirim. Güzel kelime. Hiç fark etmemiştim.', 'kaan_bekle'],
      [N, 'Kaan’ın çenesi bir an kasılıp gevşiyor. Teslim olur gibi değil, yorulmuş gibi.', 'kaan_zorla'],
      ['kaan', 'Teklif şuydu. Bakır cezveyi getirirsem babaannemi bahçeden çıkaracaktı. Gümüş, bir çizgiyi silebilirmiş. Öyle dedi. Ben de… dinledim. O kadar. Gerisini sorma. Gerisi daha kötü.', 'kaan_zorla'],
      [N, 'Kaan yürümeye başlıyor. Üç adım sonra duruyor, dönmüyor, bekliyor ve sen yetişince yine yürüyor. Gerisi daha kötü demişti. Peki gerisi ne?', 'kaan_zorla'],
      [N, 'Alnını alnına dayıyorsun ve Kaan gözlerini kapatıyor. Nefesi nane şekeri ve deniz kokuyor. Bir saniye, iki. Korkuluğun altında bir dalga bir kez şapırdıyor.', 'alin_alina'],
      ['kaan', 'Bu haksızlık. Bunu yaparsan hiçbir şey anlatamam. Hiçbir şey düşünemem. Bunu biliyorsun, değil mi? Biliyorsun.', 'alin_alina'],
      [N, 'Kaan alnı hâlâ alnındayken titrek bir gülüşle gülüyor, sonra çekilip yüzünü denize çeviriyor. Kulakları lambanın altında bile kıpkırmızı. Bu çocuğun kulakları bir trafik lambası gibi çalışıyor.', 'alin_alina'],
      [N, 'Sahil yolunun sonunda bir simitçi tezgâhını topluyor ve son simitleri bir poşete dolduruyor. Sizi görünce poşeti uzatıyor: “Bayat bunlar. Martılara verin. Ya da birbirinize.”'],
      [N, 'Kaan poşeti alıp bir simidi ikiye bölüyor ve büyük yarısını sana uzatıyor. Ece’nin hareketi. Bilmeden yapıyor, sen biliyorsun ve bir şey söylemiyorsun. Simit soğuk ve çok güzel.'],
      [N, 'Yokuşun dibinde ayrılıyorsunuz. Kaan yeşil kapıya, sen yokuşun başına. Bir kez dönüp bakıyorsun ve Kaan da aynı anda dönmüş. İkiniz de yakalanmış gibi gülüyorsunuz.'],
      [N, 'Yokuşun sonunda, bahçenin içinde Nermin Hanım’ın penceresinde ışık yanıyor, perde aralık. Elli yıldır bakan biri yokuşun başına bakıyor.'],
      [N, 'Eve girdiğinde anneannenin kapısı kapalı. Altından ışık sızmıyor, radyo da yok. Bu gece ilk kez nakarat çalmıyor ve bu sessizlik nakarattan daha yüksek.']],
      next: 'f2' },

    f2: { set: 'okul', bolum: 'Pazartesi · Matematik', on: ['hoca'], lines: [
      [N, 'Pazartesi sabahı okul, sanki gösteri hiç olmamış gibi. Koridorda biri basketbol maçını anlatıyor, biri ödevini kopyalıyor, biri telefonu kırıldığı için ağlıyor. Kimse gösteriyi anmıyor.'],
      [N, 'Panoda gösteriden bir fotoğraf asılı: sahnede koro, önlerinde mikrofonun başında Defne. Altında “Başarılı bir akşam için teşekkürler” yazıyor. Başarılı, ama kimse hatırlamıyor ki.'],
      [N, 'Sınıfa girdiğinde Ece arka sırada, her zamanki yerinde oturuyor ve seni görünce elini kaldırıyor. Okula dönmüş, ertelenmiş bir veda gibi. Masasının köşesinde iki simit duruyor.'],
      [N, 'Nurhan Hoca tam zil çalarken, topuk sesleri saat gibi tıkırdayarak içeri giriyor. Elinde katlanmış kâğıtlar, gözlüğü burnunun ucunda. Şapkası yok, mantosu yok. Dün gecenin hiçbir izi yok.'],
      ['hoca', 'Günaydın. Defterler açık, telefonlar kapalı. Bugün limit. Bir şeyin hiç ulaşmadan yaklaştığı değer. Hayat gibi, bilmiş olun.'],
      [N, 'Ders akıp gidiyor. Tahtada okları birbirine doğru giden, ulaşmadan yaklaşan bir çizgi var. Nurhan Hoca bir kez bile sana bakmıyor ve bu yüzden her an sana bakıyor gibi.'],
      [N, 'Sınav kâğıdını, üç yoldan çözülmüş dördüncü soruyu hatırlıyorsun. Bugün tahtada aynı tip soru var ve Nurhan Hoca çözümü yazarken üçüncü yolu, senin yolunu ekliyor. Kimse fark etmiyor.', 'hepsini_yazdi'],
      [N, 'Sınavda bütün salonun cevaplarını duymuştun, bugünse kafan sessiz, yalnızca kendi düşüncelerin var. Bunun bu kadar rahatlatıcı olacağını bilmiyordun. Kendi kafanda yalnız kalmak lüksmüş.', 'dilek_sinav'],
      [N, 'Zil çalıyor ve herkes çıkarken Nurhan Hoca kâğıtlarını toplayıp ağır ağır katlıyor. Sen kalıyorsun. Ece kapıda bir an bekliyor, iki parmağını çapraz yapıp çıkıyor.'],
      ['hoca', 'Kapıyı kapat. Otur. Ön sıraya. Hayır, oraya değil, oraya. Sınavlarda hep oraya oturtuyorum ya, kimse kimsenin kâğıdını göremesin diye.'],
      [N, 'Oturuyorsun. Nurhan Hoca kendini öğretmen masasının kenarına iliştiriyor, gözlüğünü çıkarıp bir mendille siliyor, anneannen gibi. Sonra yeniden takıyor, anneannen gibi değil.'],
      ['hoca', 'Döküm unutturur. Bunu duydun. Bedelini duymadın. Döküm kelime almaz. Anı alır. Dökümde dilek tutan bir şeyi unutturur ve karşılığında kendisi de bir şey unutur.'],
      ['hoca', 'Ben on yedi yaşında bir kere diledim. Unutayım diye. Unuttum. Ne unuttuğumu da unuttum. Elimde yalnızca şiirler kaldı. Hep aynı birine yazılmış. Kime olduğunu bilmiyorum.'],
      [N, 'Nurhan Hoca bunu söylerken sesi değişmiyor, bir teoremi anlatır gibi konuşuyor. Yalnızca elindeki kâğıdın kenarı parmaklarının arasında ince ince kıvrılıyor.'],
      ['hoca', 'Annem Ocak’ın defterini tutardı. Şimdi ben tutuyorum. Döküm hatırlar ki herkes unutabilsin. 1974’ün sayfası da bende. Saniye’nin dileği orada. Bir de… başka bir şey.'],
      ['hoca', 'Bu yüzden sana bir teklif yaptım. Bakır cezveyi bana ver. Dökümün yanında dursun, kimse ondan bir şey dilemesin. İstersen sana bir fincan da veririm. Bütün bu haftayı unutursun.'],
      ['hoca', 'Ama bana bir sebep göster. Unutmamaya değer bir şey. Varsa cezve sende kalsın.']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): Nurhan Hoca’ya unutmamaya değer bir şey göster. Söyleyemediğin kelime her yolda sende.
    g5kanit: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Nurhan Hoca kâğıdını katlıyor. Elinde unuttuğu bir şiir var; kime yazıldığını bilmiyor.']],
      ipucu: 'Unutmak isteyen biri, bir şeyi kaybetmenin ne demek olduğunu bilmez. Sen bir şey kaybettin; onu göster.',
      oyun: { tur: 'kanit', kim: 'hoca', soru: 'Nurhan Hoca’ya ne gösteriyorsun?', esyalar: [
        { id: 'kelime', ad: 'Söyleyemediğin kelime', t: 'Hayır. Bir haftadır ağzına gelmiyor. Yerine “olmaz” diyorsun.', sonuc: 'dogru', tepki: 'Hocaya “olmaz” diyorsun. Hoca kalemini bırakıyor. “Kelimesini kaybetmiş biri unutmak istemez” diyor. “Haklısın.”' },
        { id: 'sise', delil: 'sise_ozur', sonuc: 'dogru', tepki: 'Anneannenin şişesini anlatıyorsun: elli yıldır rafta duran bir özür. Hoca bir an gözlerini kapatıyor. “Döküm bunu silemezdi” diyor.' },
        { id: 'odev', ad: 'Matematik ödevin', t: 'Yarısı boş. Diğer yarısı yanlış.', sonuc: 'yanlis', tepki: 'Hoca ödeve bakıyor. “Bunu unutabilirsin” diyor. “Zaten yapmamışsın.”' },
        { id: 'nane', ad: 'Kaan’ın nane şekeri', t: 'Cebinde unutulmuş, kâğıdı yapışmış.', sonuc: 'komik', tepki: 'Şekeri masaya koyuyorsun. Hoca bakıyor, alıyor, ağzına atıyor. “Bunu da unuturum” diyor. Unutmuyor; gülümsüyor.' }],
        sonucMetni: { dogru: 'Nurhan Hoca döküm fincanı kendine geri çekiyor. Teklif masada ama artık sana doğru değil.', yanlis: 'Nurhan Hoca teklifini masada, sana doğru bırakıyor.', komik: 'Nurhan Hoca şekeri çiğniyor. Teklif hâlâ masada.' } },
      choices: [
        { t: 'Nurhan Hoca unutmamaya değer bir şey gördü.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_hoca_dur', adim: 't5_kelime.hoca' },
        { t: 'Nurhan Hoca teklifinde ısrarlı.', to: 'g5kanit_kotu', set: 'g5_hoca_israr' }] },

    g5kanit_iyi: { set: 'okul', on: ['hoca'], lines: [
      ['hoca', 'Teklifim duruyor. Ama sana değil artık, cezveye. Cezve isterse gelir.']],
      next: 'f2k' },

    g5kanit_kotu: { set: 'okul', on: ['hoca'], lines: [
      ['hoca', 'Düşün. Bir hafta unutmak, elli yıl hatırlamaktan hafiftir. Ben bilirim.']],
      next: 'f2k' },

    f2k: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Bütün bu haftayı unutmak: hayır kelimesini, Ece’nin adını, yokuşu, termosu, Kaan’ın alnını. Bir an çok kolay geliyor, sonra çok korkunç.']],
      ipucu: 'Döküm sana bir unutuş satıyor, ama bir kapı da tutuyor: elli yıl önceki sayfa. Ona güvenirsen kapı açılır, şiirini sorarsan bir sır, kaçarsan özgürlüğün.',
      choices: [
        { t: 'Düşün: “Unutmak istemiyorum. Ama cezveyi saklamanız… belki.”', to: 'f2b', set: 'hocaya_guven', guven: { anne: -1 } },
        { t: 'Kâğıdını göster: “Bu şiir kime yazıldı, hiç merak etmediniz mi?”', to: 'f2b', set: 'hoca_siir', guven: { anne: +1 }, toast: 'Nurhan Hoca kâğıdı katlamayı bıraktı.' },
        { t: 'Çantanı al: “Ders bitti hocam.” Ve çık.', to: 'f2b', set: 'hocadan_kac', guven: { ece: +1 } }] },

    f2b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Nurhan Hoca bir öğrencinin yarım doğru bir cevabına sallar gibi başını sallıyor. Yarım puan.', 'hocaya_guven'],
      [N, 'Nurhan Hoca kapıda sana bir kere daha bakıyor. Bir teklif değil artık, bir merak.', 'g5_hoca_dur'],
      [N, 'Nurhan Hoca kapıda döküm fincanını parmağıyla bir kere çeviriyor. Teklif hâlâ duruyor.', 'g5_hoca_israr'],
      ['hoca', 'Belki. Belki iyi bir kelime. Ocak belkiyle dönmez ama hayat belkiyle döner. Cumartesiye kadar düşün. Cuma sınavın var, onu da düşün.', 'hocaya_guven'],
      [N, 'Nurhan Hoca elindeki kâğıdı katlamayı bırakıp bir süre pencereden bahçeye bakıyor. Çınarın dalında Ece’nin kâğıt uçağı hâlâ asılı.', 'hoca_siir'],
      ['hoca', 'Merak etmek. Döküm merakı da alır, sanıyordum. Almamış. Kırk yıldır her sınav kâğıdına dört dize yazıyorum. Hepsi bir yokuşa, bir kapıya, bir fincana. Kim için bilmiyorum.', 'hoca_siir'],
      ['hoca', 'Bir tek şunu biliyorum: unuttuğum kişi beni hatırlıyor. Bazen sokakta biri bana bakıyor, ben kim olduğunu bilmiyorum, o biliyor. Bu da bir cezadır. Ama başkasının.', 'hoca_siir'],
      [N, 'Çantanı alıp kalkıyorsun ve Nurhan Hoca seni durdurmuyor. Kapıya yürürken arkandan sesleniyor ve sesi sınıfın boşluğunda yankılanıyor.', 'hocadan_kac'],
      ['hoca', 'Kaçmak da bir cevaptır. Yanlış bir cevap değil. Eksik bir cevap. Defterini unuttun, bu arada. Sırada.', 'hocadan_kac'],
      [N, 'Dönüp sıraya bakıyorsun. Senin olmayan kalın, kahverengi, köşeleri aşınmış, kapağında kabartma bir cezve olan bir defter duruyor. Nurhan Hoca omuz silkiyor: “Çarşamba geri getirirsin.”', 'hocadan_kac'],
      [N, 'Nurhan Hoca çantasından kalın, kahverengi, kapağında kabartma bir cezve olan eski bir defter çıkarıyor. Açmıyor, elinin altında tutuyor.', '!hocadan_kac'],
      ['hoca', 'Çarşamba akşamı. Okuldan sonra. Bu defterin 1974 sayfasını sana göstereceğim. Bugün değil. Bugün okulun var, okulun içinde Ocak olmaz.'],
      [N, 'Kapıdan çıkarken tahtaya dönük, alçak sesle bir şey daha söylüyor: “Kaan’ın sana anlatması gereken bir şey var. Ben anlatmam. Unutturmak benim işim, anlatmak değil.”']],
      next: 'f2c' },

    f2c: { set: 'okul', bolum: 'Koridor', on: ['kaan'], lines: [
      [N, 'Koridor kalabalık. Dolapların kapakları açılıp kapanıyor, biri bir topu duvara vuruyor, nöbetçi öğretmen düdüğünü çalıyor ve kimseyi durduramıyor, düdük de bunu biliyor.'],
      [N, 'Kaan dolabına eğilmiş bir şey arıyor. Kapağın içi bomboş: ne fotoğraf, ne çıkartma, ne ders programı. Ya yeni gelmiş birinin dolabı, ya gitmeye hazır birinin.'],
      [N, 'Seni görünce doğruluyor ama kapağı kapatmıyor. En üst rafta kahve lekeli defteri ve yanında krem rengi, kenarları yaldızlı katlanmış bir kâğıt duruyor.'],
      [N, 'Kart. Kaan’a verdiğin kart, dolabında defterinin yanında. Göğsündeki cepten çıkarıp buraya koymuş. Neden, ağır geldiği için mi?', 'kart_kaana'],
      [N, 'Kart. Ama sende olması gereken değil, seninki komodinin üstünde. Bu başka bir kart. Aynı yaldız, aynı harfler. Kaan’ın kendi kartı. Ne zamandan beri?', '!kart_kaana'],
      [N, 'Kaan senin bakışını görüyor ve kapağı yavaşça, ses çıkarmadan kapatıyor. Kilidi takmıyor. Kilit bir süre açık hâliyle elinde kalıyor.'],
      ['kaan', 'Nurhan Hoca seni tuttu. Gördüm. Ne dedi? Hayır, söyleme. Ne dediğini tahmin edebiliyorum. Kaan’ın anlatması gereken bir şey var dedi. Değil mi?'],
      [N, 'Başını sallıyorsun, Kaan da aynı ritimde sallıyor, iki saat aynı anda tıklar gibi. Sonra yorgun bir gülüşle gülüyor.'],
      ['kaan', 'Her şeyi bilen öğretmenlerden nefret ediyorum. Hiçbir şeyi unutmayan öğretmenlerden daha çok. Nurhan Hoca ikisi birden. Üstüne bir de unutturuyor.'],
      [N, 'Yanınızdan geçen iki çocuktan biri ötekine fısıldıyor: “Gösteride elektrik kesildi ya, ben o anda uyuyakalmışım galiba. Hiçbir şey hatırlamıyorum.” Öteki: “Ben de. Ne garip.”'],
      [N, 'Kaan çocukların arkasından, sonra sana bakıyor. Dökümün işi bu. Dört yüz kişinin hafızasında bir boşluk ve kimse boşluğun şeklini merak etmiyor.'],
      ['kaan', 'Bir şey biliyor musun? Ben hatırlıyorum. Her şeyi. Kabinden gördüm. Kahve dağıtılırken kabindeydim. Ben içmedim. Nurhan Hoca bana uzattı, içmedim.'],
      ['kaan', 'Neden içmediğimi sorma. Sorarsan söylerim. Bugün öğle arasında söylemek istemiyorum. Akşama. Belki akşama. Bilmiyorum.'],
      [N, 'Zil çalıyor. Kaan kilidi takıp şifresini çeviriyor, yedi, yedi, yedi, sonra karıştırıyor. Sana göz kırpmıyor ama şifreyi gördüğünü biliyor. Bilerek mi gösterdi?']],
      next: 'f3' },

    f3: { set: 'okul', bolum: 'Öğle teneffüsü · Koridorun penceresi', on: ['ece', 'defne'], lines: [
      [N, 'Öğle teneffüsü, koridorun sonundaki pervaz, sizin yeriniz. Ece tostunu ikiye bölüp büyüğünü uzatıyor. Tost değil aslında, dünden kalma ısıtılmış simit. Annesi bütün mutfağı koliye koymuş.'],
      [N, 'Ece’ye dün kızmıştın. Bugün bunu anmıyor, ama simidin büyük yarısını uzatırken bir an duraksıyor, sonra yine uzatıyor. Ece unutmaz. Affeder ama unutmaz.', 'ece_kizdin'],
      [N, 'Dün merdivende kolunu omzuna atmıştın. Ece bugün omzuna dayanmıyor, ama yanına oturduğunda arada hiç boşluk bırakmıyor.', 'ece_sarildin'],
      [N, 'Dün serçe parmaklarınızı dolamıştınız. Ece bugün pervaza otururken serçe parmağını gizli bir selam gibi sallıyor.', 'ece_ortak'],
      [N, 'Koridorun öbür ucundan Defne geliyor. Saçında yine kurdele yok, elinde termos yok, göğsüne bastırdığı bir kitap var. Kalabalık ona artık yol açmıyor, bugün yolu o istiyor. Pervazın önünde duruyor.'],
      [N, 'Defne dün gece Ocak’ta senin arkanda durup suç benim dediğinde elini omzunun yanına koymuştu. Bugün aynı elle sana bir şey uzatıyor.', 'suc_bende'],
      [N, 'Defne dün gece Ocak’ta kendi adını senin ağzından duydu ve bugün yüzü taş gibi. Ama yine de geliyor ve gelmesi, gelmemesinden daha soğuk.', 'defneyi_gosterdi'],
      [N, 'Defne’yi Ocak’ın önünde korumuştun ve bugün sana bakışında teşekkür değil, borç var. Defne borcunu bilen biri.', 'defneyi_korudu'],
      [N, 'Defne’nin kendi fincanı, kendi telvesiyle çantasında. Çantanın ağzından mineli kenarı görünüyor ve Defne çantasını hiç yere bırakmıyor.', 'fincan_defneye'],
      ['defne', 'Ece. Merhaba. Bu kişi… ben… sana bir şey söylemedim seçmede. Söylemem gerekirdi. İyi söyledin. Gösteride de. Kimse dinlemedi, biliyorum. Ben dinledim. Kuliste.'],
      [N, 'Ece’nin ağzı açık kalıyor, dudağında simidin bir susamı. Önce Defne’ye, sonra sana, sonra yine Defne’ye bakıyor. Teşekkür etmesi gerektiğini biliyor, ama hangi kelimeyle, bilmiyor.'],
      ['ece', 'Sen… bana iltifat mı ettin? Bugün dünyanın sonu mu?'],
      ['defne', 'Dünyanın sonu cumartesi. Ocak öyle dedi. Bu kişi… ben… sadece doğruyu söyledim.'],
      [N, 'Defne göğsüne bastırdığı kitabı açıyor ve içinden siyah beyaz, köşesi yırtık bir fotoğraf çıkarıp pervazın üstüne, aranıza bırakıyor.'],
      [N, 'Üç kız, sahnenin önünde, okul önlükleriyle: ortada elinde cezveyle senin anneannen, solunda elinde fincanla Nermin, sağda fotoğrafın kenarında yarısı kesik üçüncü bir kız.'],
      [N, 'Üçüncü kızın yüzü yok, kadraj onu ikiye bölmüş. Yalnızca bir omuz, bir kol ve bir bilek görünüyor. Bilekte ince bir zincir ve zincirin ucunda minicik, parlak bir şey var: bir cezve.'],
      ['defne', 'Babaannemin dolabından aldım. Sormadan. Bu kişi… ben… soramadım. Bunu bilmen gerektiğini düşündüm. Bilmek, korkmaktan daha az korkunç. Bunu biri söylemişti.'],
      [N, 'Ece’nin yüzü bir an kızarıyor. O cümleyi kulisteki aynanın önünde kendisi söylemişti ve Defne duymuş olmalı.', 'ece_her_sey']],
      ipucu: 'İki kız bir pervazın iki ucunda. Onları buluşturursan bir köprü kurarsın. Ece’yi seçersen bir duvar örersin. Fotoğrafa odaklanırsan bir sırra bir adım daha yaklaşırsın.',
      choices: [
        { t: 'Pervazda yer aç: “Defne, otur. Simit yarım ama üçe de bölünür.”', to: 'f3b', set: 'eceyle_defne', adim: 't5_kelime.foto', guven: { defne: +1, ece: +1 }, toast: 'Defne oturdu. Kitabını dizine koydu.' },
        { t: 'Ece’nin koluna gir: “Biz biraz yalnız kalalım Defne.”', to: 'f3b', set: 'eceyi_sec', adim: 't5_kelime.foto', guven: { ece: +1, defne: -1 } },
        { t: 'Fotoğrafı kaldır, ışığa tut, üçüncü kızın bileğine bak', to: 'f3b', set: 'uc_kiz_foto', adim: 't5_kelime.foto', delil: 'uc_kiz', guven: { defne: +1 } }] },

    f3b: { set: 'okul', on: ['ece', 'defne'], lines: [
      [N, 'Defne pervazın ucuna, kenara oturuyor. Simidi üçe bölüyorsun, Ece’nin yarısını ikiye, kendininkini ikiye. Defne’ye uzatıyorsun. Defne alıyor ama yemiyor, tutuyor.', 'eceyle_defne'],
      ['ece', 'Yüksek yerde nefesi nereden alıyorsun? Ben hep çatlıyorum orada.', 'eceyle_defne'],
      ['defne', 'Bir önceki dizenin sonunda. Herkes yüksek yerden hemen önce alır, geç kalır. Bir önceki dizenin sonunda alırsın, gizli. Babaannem öğretti. O da birinden öğrenmiş.', 'eceyle_defne'],
      [N, 'Ece mırıldanıyor. Dizenin sonunda nefes alıp yüksek yere çıkıyor ve çatlamıyor. İkisi birbirine bakıyor, sonra başka yere. Sen ortada simit yiyorsun, tarafsız hakem.', 'eceyle_defne'],
      [N, 'Ece’nin koluna giriyorsun. Defne bir adım geri çekilip fotoğrafı pervaza bırakıyor ve gidiyor. Kitabı yine göğsünde, kurdelesiz saçı sırtında.', 'eceyi_sec'],
      ['ece', 'Biraz sert oldu. Ama iyi oldu. Yani… bilmiyorum. Yalnız kalalım dedin, kaldık. Şimdi ne yapıyoruz?', 'eceyi_sec'],
      [N, 'Fotoğrafı kaldırıp pencereden giren güneşe tutuyorsun. Üçüncü kızın bileğindeki zincirin ucundaki şey parlıyor: minicik, parlak, gümüş bir cezve.', 'uc_kiz_foto'],
      [N, 'Lâl Hanım’ın boynundaki zincir. Aynı biçim, elli yıl önce bir bilekte, elli yıl sonra bir boyunda. Fotoğrafın arkasını çeviriyorsun ve silik bir kurşun kalemle yazılmış üç harf görüyorsun: S, N, L.', 'uc_kiz_foto'],
      [N, 'L harfinin üstü çizilmiş, sonra çizgi silinmeye çalışılmış. Silgi kâğıdı incelterek bir delik açmış ve delikten güneş geçiyor.', 'uc_kiz_foto'],
      ['defne', 'Bu kişi de aynı şeyi gördü. Babaannem L’yi hiç söylemez. Leyla mı, Leman mı, Lale mi? Hiçbiri. Lâl Hanım kendi adını söylemez. Bunu da biliyor muydun?', 'uc_kiz_foto'],
      [N, 'Koridordan gösteri ekibinden bir çocuk elinde dekor listesiyle Defne’nin adını bağırıyor. Defne dönüp bakıyor, sonra yine size dönüyor. Bugün listeyle ilgilenmiyor, ilk kez.'],
      [N, 'Defne pervazdan kalkarken fotoğrafı almıyor. “Sende kalsın. Bu kişi… ben… her gece ona bakıyordum. Bir gece de sen bak. Belki başka bir şey görürsün.”'],
      [N, 'Zil çalıyor ve Ece kalkarken sana fısıldıyor: “Okuldan sonra Köpük’e gidelim. Arda’ya bir şey sormam lazım. Yalnız gidemem. Gidersem ağlarım. Ağlarsam bir şey dilerim.”'],
      [N, 'Ece bunu şaka gibi söylüyor, ama gözleri şaka yapmıyor.']],
      next: 'g5defne' },

    // Mini oyun (sohbet): son derste Defne arka sıradan yazıyor.
    g5defne: { set: 'okul', on: [], lines: [
      [N, 'Son ders. Telefonun sıranın altında titriyor. Defne. Arka sıradan, kronometreli.']],
      ipucu: 'Defne her şeyi saniyesiyle sayar ama bir şeyi saymaktan korkar. Ona ne dediğin, plan masasında kimin yanında oturacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'defne', soru: 'Defne yazıyor.', akis: [
        ['defne', 'ece bugün üç kere sustu. saydım. ortalama dört saniye'],
        ['defne', 'nakaratın yüksek yerinde susuyor. dileğin tersine'],
        { secenek: [
          { t: 'Saymayı bırak Defne.', y: -1, cevap: [['defne', 'bırakamam. saymazsam korkarım']] },
          { t: 'Dört saniye çok mu?', y: 0, cevap: [['defne', 'bir şarkıda çok. bir hayatta az']] },
          { t: 'Sen de mi korkuyorsun?', y: 1, cevap: [['defne', 'evet. yedi gün. altı kaldı']] }] },
        ['defne', 'cumartesi gösteride ece’nin yanında biri durmalı. sahnenin kenarında. sen mi ben mi'],
        { secenek: [
          { t: 'Sen. Saniyeleri sen sayarsın.', y: 1, sonuc: 'defne', cevap: [['defne', 'ben. tamam. kronometreyi cebime koyarım']] },
          { t: 'Ben. Ece benim.', y: 0, sonuc: 'ben', cevap: [['defne', 'senin. biliyorum. ben arkada sayarım']] },
          { t: 'Kimse. Ece tek başına söyler.', y: -1, sonuc: 'sus', cevap: [['defne', 'tek başına. bu kelimeyi sevmiyorum']] }] }],
        sonucMetni: { defne: 'Defne bir kronometre emojisi atıyor. Sonra durduruyor.', ben: 'Defne bir başparmak atıyor. Sonra bir kalp, sonra kalbi siliyor.', sus: 'Defne çevrimdışı. Son görülme: dört saniye önce.' } },
      choices: [
        { t: 'Gösteride Defne Ece’nin yanında duracak.', to: 'f4', sonuc: 'defne', set: 'g5_defne_ece', guven: { defne: +1 }, adim: 't5_yan.defne' },
        { t: 'Gösteride Ece’nin yanında sen duracaksın.', to: 'f4', sonuc: 'ben', set: 'g5_defne_ben', adim: 't5_yan.defne' },
        { t: 'Ece sahnede yalnız olacak.', to: 'f4', set: 'g5_defne_sus' }] },

    f4: { set: 'kafe', bolum: 'Okul çıkışı · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Köpük’ün camındaki bulutu biri düzeltmiş. Arda tezgâhta, saçı lastikle toplu. Sizi görünce lastiği çekiyor, saç dağılıyor. Dağınık saç da silahlarından biri belli.'],
      [N, 'Arda’yla kafede flört etmiş, fincanında A aramıştın ve Arda bunu hatırlıyor. Seni görünce gülüşü yana kayıyor, sonra Ece’yi görüyor ve gülüşü bir yerde duruyor.', 'arda_flort'],
      [N, 'Arda’dan kural istemiştin ve bugün tezgâhın üstüne kendi el yazısıyla pirincin kurallarını maddeler hâlinde yazdığı bir kâğıt koymuş. “Sana. Kural sever biri için.”', 'arda_is'],
      [N, 'Arda’ya Ece’yi sormuştun ve Arda bugün Ece’yi görünce ilk “Uyuyabildin mi?” diye soruyor. Ece başını sallıyor. Yalan, Arda da biliyor, ama bir şey demiyor.', 'ece_icin'],
      [N, 'Dün Kaan’la pencerenin yanındaki masaya oturmuştun ve Arda bugün o masaya bir “Rezerve” kartı koymuş. Sana göz kırpıyor. Şakası bu, ya da şaka değil.', 'kaanla_otur'],
      [N, 'Dün tezgâhta kalmıştın ve Arda bugün aynı tabureyi senin için çekiyor. Kimse oturmasın diye sabahtan beri üstüne bir bez koymuş.', 'arda_kalsin'],
      [N, 'Dün dördünüz ortadaki masada oturmuştunuz ve Arda bugün o masaya biri boş dört fincan koymuş. Kaan gelmediği hâlde.', 'masa_dort'],
      [N, 'Ece tezgâhın önündeki tabureye oturmuyor. Ayakta, ellerini bir sahnenin kenarına tutunur gibi tezgâhın kenarına koymuş duruyor. Gözü raftaki pirinç cezvede.'],
      [N, 'Arda konuşmadan iki büyüsüz kahve yapıyor ve Ece’ninkine bir kaşık fazla şeker koyuyor. Ece’nin şekeri nasıl içtiğini dün bir kez görüp aklında tutmuş.'],
      [N, 'Kapının yanındaki masada yaşlı bir adam gazete okuyor. Gazetenin üstünden size bakıp yeniden gazeteye dönüyor. Kafenin müdavimi. Arda ona istemeden her yarım saatte bir su götürüyor.'],
      ['ece', 'Arda. Sana bir şey soracağım. Yeter dersem ne olur? Tam olarak ne olur? Kamyonet gelir. Tamam. Ama ben ne kaybederim?'],
      [N, 'Arda bir süre cevap vermiyor. Pirinç cezveyi bugün ilk kez raftan indirip tezgâhın üstüne koyuyor ve sapındaki kırmızı kurdele titriyor.'],
      ['arda', 'Söylemediğin en önemli kelimeyi. Bunu dün de dedim. Hangisi olduğunu ben bilemem. Ama sen bilirsin. Herkes bilir. Herkesin söyleyemediği bir şey vardır.'],
      ['arda', 'Fincanına bakabilirim. Büyüsüz. Bazen büyüsüz fal, insanın kendine söyleyemediğini söyler. Babaannem öyle derdi. Büyülü fal yalan söylemez, büyüsüz fal saklamaz.'],
      [N, 'Ece büyüsüz kahvesini çabucak, ağzını yakarak içip fincanı ters çeviriyor. Arda fincanı kaldırıp içine uzun uzun bakıyor, sonra sana, sonra yeniden fincana bakıyor.'],
      ['arda', 'Burada bir kelime var. Söylenmemiş. Fincanın tam ortasında, büyük. Bir kişiye. Bu masada oturan bir kişiye.'],
      [N, 'Ece’nin yüzü kızarmıyor, bembeyaz oluyor. Fincanı Arda’nın elinden alıp ters çeviriyor ve telve tabağa dökülüyor, kelime dağılıyor. Ece titreyen elleriyle fincanı tabağın üstüne bırakıyor.'],
      ['ece', 'Okuma. Lütfen. Kimse okumasın. Ben bile.']],
      ipucu: 'Bir kelime fincanın ortasında duruyor, sana doğru. Sorarsan Ece’yi köşeye sıkıştırırsın. Sormazsan o kelimeyi Ece’nin kendi zamanına bırakırsın.',
      choices: [
        { t: 'Ece’nin elini tut: “Hangi kelime Ece? Bana söyle.”', to: 'f4b', set: 'ece_sor', guven: { ece: -1 } },
        { t: 'Tabağı kendine çek, telveyi peçeteyle sil: “Kimse okumadı.”', to: 'f4b', set: 'ece_sorma', guven: { ece: +1 }, toast: 'Ece başını omzuna dayadı.' }] },

    f4b: { set: 'kafe', on: ['arda', 'ece'], lines: [
      [N, 'Ece elini çekmiyor ama parmakları elinin içinde kaskatı. Gözünü tabağın içindeki dağılmış telveye dikiyor.', 'ece_sor'],
      ['ece', 'Söylersem söylenmiş olur. O zaman pirinç onu alamaz, başka bir şeyi alır. Biliyorum. Arda anlattı. Ama söyleyemiyorum. Söyleyemediğim için en önemlisi zaten.', 'ece_sor'],
      ['ece', 'Bir de şu var. Sen sordun diye söylersem, o kelime artık benim olmaz. Senin sorduğun bir şeyin cevabı olur. Anladın mı? Anlamadın. Tamam. Ben de anlamıyorum.', 'ece_sor'],
      [N, 'Tabağı kendine çekip telveyi peçeteyle bir, iki kez siliyorsun ve tabak bembeyaz kalıyor. Ece bir süre tabağa bakıp başını omzuna dayıyor.', 'ece_sorma'],
      ['ece', 'Bunu neden yaptın? Bilmek istemedin mi? Bilmek istemediğine inanmıyorum. Ama… teşekkür ederim. Kimse okumadı. Tamam. Kimse okumadı.', 'ece_sorma'],
      [N, 'Arda tezgâhın arkasında fincanı yıkıyor ve suyun sesi uzun sürüyor. Fincanı kurulayıp rafa koyarken kimseye değil, rafa bir şey söylüyor.'],
      ['arda', 'Babaannem bir şey daha derdi. Pirincin bir kapısı vardır. Dilek bitmeden önce söylenen kelime, artık söylenmemiş sayılmaz. Ne kadar çok söylersen, pirinç o kadar az bulur.'],
      [N, 'O kadar az bulur. Bunu kafanın içinde bir yere büyük harflerle yazıyorsun. Ece de duyuyor. Kıpırdamıyor ama duyuyor. Bir kapı, bir anahtar, bir kelime.'],
      [N, 'Gazete okuyan yaşlı adam parasını masaya bırakıp kalkıyor, kapıdan çıkarken durup Ece’ye dönüyor: “Kızım, kırk yıl önce ben de burada bir şey diledim. Hâlâ bekliyorum.” Ve gidiyor.'],
      [N, 'Ece de Arda da adamın arkasından bakıyor ve Arda’nın yüzü bembeyaz. “Nişanlı amca. Babaannemin anlattığı. Her gün gelir. Her gün aynı masaya oturur. Nişanlısı on yıl önce öldü.”'],
      [N, 'Arda pirinç cezveyi rafa geri koyup tezgâhın üstüne eğiliyor ve sana bakıyor. Ece lavaboya gitmiş. Kafede ikiniz ve duvarda on biri yedi geçe duran saat kalıyorsunuz.'],
      ['arda', 'Bir şey soracağım. Cumartesi Ocak. Ondan önce bir akşam, mesela perşembe, sahil yolunda bir yürüyüş. Büyüsüz. Kural yok, cezve yok, fal yok. Sadece yürüyüş.'],
      [N, 'Arda bunu söylerken gülüşü yana kaymıyor. Düz ve ciddi, bir teklif yapan, bunu ilk kez yapıyormuş gibi görünen birinin yüzü.'],
      [N, 'Lavabonun kapısı açılıyor. Ece’nin gözleri biraz kırmızı ama yüzü yıkanmış. Arda ona bakıyor ve gülüşü bir anlığına değişip yumuşuyor. Bunu yalnızca sen görüyorsun, Arda bile görmüyor.']],
      ipucu: 'Arda sana bir akşam teklif ediyor, ama bakışı bir an başka birine kaydı. Kabul edersen bir kapı aralanır. Dost kalırsan sınır çizersin. O bakışı ona gösterirsen bir başka kapıyı açarsın.',
      choices: [
        { t: 'Gülümse: “Perşembe. Ama ben orta içerim, unutma.”', to: 'f5', set: 'arda_randevu', guven: { arda: +1, kaan: -1 }, toast: 'Arda tezgâha vurdu, bir kere, sevinçle.' },
        { t: 'Nazikçe: “Dost olalım Arda. Bu hafta bir dosta ihtiyacım var.”', to: 'f5', set: 'arda_dost', guven: { arda: +1 } },
        { t: 'Fısılda: “Bu teklifi bana değil, Ece’ye yapmalısın. Az önce ona nasıl baktığını gördüm.”', to: 'f5', set: 'ece_arda', guven: { arda: +1, ece: +1 } }] },

    f5: { set: 'apartman', bolum: 'Akşam · Ece’nin evi', on: ['ece'], lines: [
      [N, 'Arda sevinçle tezgâha bir kez vuruyor, sonra kendinden utanıp bezi alıyor. “Perşembe. Orta. Unutmam. Unutsam bile pirinç beni bekletir.”', 'arda_randevu'],
      [N, 'Arda bir süre sana bakıp başını sallıyor. “Dost. Dost iyi bir kelime. Pirinç onu hiç almadı. Herkes söylüyor çünkü.”', 'arda_dost'],
      [N, 'Arda bir an donup kalıyor, sonra kulakları Kaan’ınkiler gibi kızarıyor ve gözü lavabodan dönen Ece’ye gidiyor. “Saçmalama” diyor. Sesi saçmalamadığını söylüyor.', 'ece_arda'],
      [N, 'Akşam Ece’nin apartmanında kolilerin yarısı kaldırımdan merdiven boşluğuna taşınmış. Merdivenden çıkarken her basamakta bir koli var: Kitap, Kış, Mert oyuncak.']],
      next: 'g5ara' },

    // Mini oyun (ara): Ece’nin kolileri arasında.
    g5ara: { set: 'apartman', on: [], lines: [
      [N, 'Salon koli dolu. Ece mutfakta annesiyle bardakları gazeteye sarıyor. “İzmir’e gitmeyecek bir şey bulursan bana söyle” diye bağırıyor.']],
      ipucu: 'Bir evden ayrılırken en önemli şeyler halının saçaklarında, bir lambanın şapkasında ve kaloriferin arkasında kalır.',
      oyun: { tur: 'ara', soru: 'Ece’nin kolileri arasında İzmir’e gitmemesi gerekenleri bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'hali', ad: 'Halı', t: 'Halının saçaklarında bir çengelli iğne. Lacivert elbisenin iğnesi. Cumartesi lazım.' },
          { yer: 'lambader', ad: 'Lambader', t: 'Lambaderin şapkasına iliştirilmiş bir kâğıt: “İki kısa, bir uzun.” Kapı zilinin şifresi, yedi yaşınızda yazılmış.' },
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin arkasına düşmüş bir fotoğraf: siz ikiniz, yedi yaşında, ellerinizde yarım simit. Büyüğü sende.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Camda bir yapışkan yıldız. Ece’nin annesi onu kazımaya çalışmış, vazgeçmiş.' },
          { yer: 'fincan', ad: 'Yerdeki fincan', bos: true, t: 'Yerde bir fincan, içinde unutulmuş çay. Koliye girmemek için direniyor.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Işık zincirini çekiyorsun. Lamba yanmıyor. Ampul de koliye girmiş.' }],
        sonucMetni: { tamam: 'Bulduklarını avucunda mutfağa götürüyorsun. Ece gazete kâğıdını bırakıyor.', eksik: 'Koliler bant sesiyle kapanıyor. Ne kaldığını bilmiyorsun.' } },
      choices: [
        { t: 'İzmir’e gitmemesi gerekenleri buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_ece_foto', adim: 't5_kelime.koli' },
        { t: 'Koliler kapandı.', to: 'g5ara_kotu', set: 'g5_ece_eksik' }] },

    g5ara_iyi: { set: 'apartman', on: ['ece'], lines: [
      ['ece', 'Bu fotoğraf. Bunu nereden buldun? Ben bunu dokuz yaşımda kaybetmiştim.'],
      [N, 'Ece fotoğrafı koliye koymuyor. Cebine koyuyor. Çengelli iğneyi de yakasına takıyor, şimdiden.']],
      next: 'f5m' },

    g5ara_kotu: { set: 'apartman', on: ['ece'], lines: [
      ['ece', 'Neyse. İzmir’de de çengelli iğne satıyorlardır. Değil mi? Satıyorlardır.'],
      [N, 'Ece son koliyi bantlıyor. Bant sesi bir şeyin kapandığını söylüyor.']],
      next: 'f5m' },

    f5m: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Pirinç kuralı aklında: önce yeter, sonra bitiş, en son kelime. Ece de biliyor. Sana bakıyor.', 'g4_kural_dogru'],
      [N, 'Pirinç kuralı aklında karışık. Kelime önce mi gidiyor, yeterden sonra mı? Ece de bilmiyor.', 'g4_kural_karisik'],
      [N, 'Ece’nin evi yarı boş. Duvarlarda resimlerden kalan açık renk kareler. Mutfakta tek tencere, tek tava. Annesi kolileri kapatmış, sonra yeniden açmış.'],
      [N, 'Ece’nin sekiz yaşındaki kardeşi Mert salonun ortasında, iki kolinin arasında kapısı bir terlik olan bir kale yapmış. Seni görünce kalenin içinden “Parola?” diye bağırıyor.'],
      [N, '“İki kısa bir uzun” diyorsun ve Mert terliği kenara çekiyor. Ece bugün ilk kez sesli gülüyor, Mert de gülüyor. Mutfaktan annesinin sesi geliyor: “Yemek!”'],
      [N, 'Akşam yemeğinde kaldırımdan getirilmiş bir koli masa olmuş. Üstünde dört tabak ve bir tencere makarna var. Babası sessiz, annesi telefonuna bakıyor, Mert makarnaları tek tek sayıyor.'],
      ['ece', 'Babam bugün İzmir’i aradı. İşe başlayamayınca başkasını almışlar. Babam “Olsun” dedi. Babam hiç olsun demez. Olmazsa olmaz der hep.'],
      [N, 'Mert masanın altından sana kaleden bir hediye olarak bir makarna uzatıyor. Alıyorsun ve Mert ciddi bir yüzle başını sallıyor. Anlaşma imzalanmış, uluslararası kale hukuku yürürlükte.'],
      [N, 'Ece’nin annesi telefonu bırakıp sana dönüyor: “Sen iyi misin? Anneannen nasıl?” Cevap veriyorsun ama kadın dinlemiyor. Gözü kocasında, kocasının hiç yemediği makarnada.'],
      [N, 'Ece’nin annesinin yüzünde yeni olmayan, bir haftalık bir yorgunluk var. Bir koliyi açıp kapatmanın, bir evi bir yerden sökmenin ve sökemeyip geri koymanın yorgunluğu.'],
      [N, 'Ece bunu masanın altından fısıldıyor ve babası duymuyor. Çatalını makarnanın içinde döndürüp duruyor ve hiç yemiyor.'],
      [N, 'Ece’nin taşınacağını o ilk gece öğrenmiştin. Şimdi kalıyor ve kalması bu masada gitmesinden daha ağır duruyor.', 'tasinma_acik'],
      [N, 'Kuliste Ece’ye gitmesen olmaz mı diye sormuştun. Ece şimdi sana bakıyor ve bakışında aynı soru ters çevrilmiş duruyor: gitsem olmaz mı?', 'gitme_dedi'],
      [N, 'Yemekten sonra Ece seni artık oda olmayan odasına çekiyor: bir yatak, bir koli, bir lamba. Duvarda tek bir poster, köşesi kalkmış bir konser afişi kalmış.'],
      [N, 'Ece yatağın kenarına oturup dizlerini göğsüne çekiyor. Lacivert elbise yatağın üstünde katlı duruyor, çengelli iğne hâlâ belinde.'],
      ['ece', 'Yeter diyeyim mi? Söyle. Sen söyle. Sen ne dersen. Dersem kamyonet gelir, babam işini geri ister, ben bir kelime kaybederim. Demezsem…'],
      [N, 'Demezse ne olur. Yokuşun sonundaki beyaz çizgi, elli yıl, bir bahçe, bir pencere. Ece bunu biliyor, ya sen anlattın ya kendi gördü. Bir hiç ile bir ertelensin arasındaki fark ne kadar?']],
      ipucu: 'Ece kararı sana bırakıyor. Hemen dersen bir kelime gider. Beklersen zaman gider. Önce söylenmeyenleri söylersen pirince az şey kalır ama her söz bir cesaret ister.',
      choices: [
        { t: '“De. Şimdi. Kelimeyi birlikte buluruz sonra.”', to: 'f5b', set: 'yeter_simdi', adim: 't5_kelime.yeter', guven: { ece: -1, anne: +1 } },
        { t: '“Bekle. Hangi kelime olduğunu bilmeden deme.”', to: 'f5b', set: 'yeter_bekle', adim: 't5_kelime.yeter', guven: { ece: +1 } },
        { t: '“Önce söyle. Söylemediğin ne varsa, bu gece. Pirince bir şey bırakma.”', to: 'f5b', set: 'soylenmeyen', adim: 't5_kelime.yeter', guven: { ece: +1 }, toast: 'Ece derin bir nefes aldı.' }] },

    f5b: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Ece ağzını açıyor: “Ye…” Duruyor ve bir daha deniyor: “Ye…” Dili kelimenin ilk hecesinde, bir fincanın dibine yapışmış telve gibi takılıp kalıyor.', 'yeter_simdi'],
      ['ece', 'Diyemiyorum. Kelime ağzımda ama çıkmıyor. Bu da pirincin bir şeyi mi? Yoksa ben mi istemiyorum? Hangisi? Söyle. Hangisi?', 'yeter_simdi'],
      [N, 'Bilmiyorsun. Belki pirinç, belki Ece, belki ikisi aynı şey. Ece dizlerini daha da sıkı çekiyor.', 'yeter_simdi'],
      [N, 'Ece rahatlamış gibi başını sallıyor, sonra rahatladığından utanmış gibi yüzünü dizlerine gömüyor.', 'yeter_bekle'],
      ['ece', 'Bekle dedin. Tamam. Bekleriz. Bekleriz ama babam bekleyemez. Babamın işi beklemedi. Annem de… Neyse. Bekleriz.', 'yeter_bekle'],
      [N, 'Ece bir önceki dizenin sonunda alınan nefes gibi gizli, derin bir nefes alıyor ve yavaş yavaş, kelime kelime konuşmaya başlıyor.', 'soylenmeyen'],
      ['ece', 'Korkuyorum. Bu bir. Babama hiç söylemedim. İzmir’i sevmiyorum. Bu iki. Anneme hiç söylemedim. Mert’in kalesine her gece girip yanında uyuyorum. Bu üç. Kimseye söylemedim.', 'soylenmeyen'],
      [N, 'Ece saymaya devam ediyor. Dört, beş, altı, her biri küçük, her biri ağır. Ama en büyüğüne geldiğinde duruyor, sana bakıyor, ağzını açıp kapatıyor ve yedinciyi söylemiyor.', 'soylenmeyen'],
      ['ece', 'Altı tane. Kalanı… kalanı bir gün. Söz.', 'soylenmeyen'],
      [N, 'Salondan Ece’nin annesiyle babasının sesi geliyor. Önce alçak, sonra yükselen, sonra birden kesilen. Bir kapı kapanıyor ve Mert’in kalesinden bir terlik düşüyor.'],
      [N, 'Ece kıpırdamıyor, gözleri kapıda. Bu sesleri tanıyor. Son bir haftadır her akşam aynı saatte geliyorlar. Sana bakmıyor, çünkü bakarsa ağlayacak.'],
      ['ece', 'Sen git artık. Geç oldu. Annem kızar. Yani senin annen. Benimki şu an kimseye kızamayacak kadar yorgun.']],
      next: 'f6' },

    f6: { set: 'sokak', bolum: 'Gece · Yokuş', mood: 'gece', on: ['kaan', 'nermin'], lines: [
      [N, 'Ece’nin apartmanından anneannenin evine kadar yokuşta on dört lamba var ve bir yerden sonra saymayı bırakıyorsun. Lambalardan biri yanıp sönüyor. Elli yıldır mı, bu hafta mı, bilmiyorsun.'],
      [N, 'Yokuşun ortasında, bakkalın kepenginin önündeki basamakta biri oturmuş, telefonunun ışığında dizindeki deftere bir şey çiziyor: Kaan.'],
      [N, 'Seni görünce defteri kapatıyor ama kalkmıyor, basamağın boş yanına bakıyor. Otur demek. Oturuyorsun ve taş soğuk.'],
      [N, 'Defterin kapağının arasından bir sayfanın ucu taşmış: bir fincan ve bir yüz çizimi. Yüzün kime ait olduğunu görmek için eğilmen gerekmiyor.'],
      [N, 'Dün gece iskelenin önünde bekleyebilirim demiştin ve Kaan bunu hatırlıyor. Basamağa oturduğunda dizini dizine değdirmeden bir parmak yakına koyuyor. Beklemenin bir parmaklık mesafesi.', 'kaan_bekle'],
      [N, 'Dün gece iskelenin önünde teklifi sormuştun ve Kaan bugün de sorulacağını bekliyor gibi, omuzları hazır. Soru gelmeyince şaşırıyor.', 'kaan_zorla'],
      [N, 'Dün gece alnını alnına dayamıştın. Kaan bugün sana bakarken gözleri bir an alnına kayıp kaçıyor. Yanakları lambanın altında bile belli oluyor.', 'alin_alina'],
      [N, 'Kaan’ın bileğinde senin bağladığın bağcık, Ece’nin bağcığının yarısı duruyor. Kirlenmiş, ucu biraz açılmış, ama orada.', 'boncuk'],
      [N, 'Kaan defterini dizinin üstünde açıp bir sayfayı sana çeviriyor: gazinonun çizimi, yedi masa, yarım daire ve ortada bir sandalye. Sandalyede oturanın yeleğinin son düğmesi açık.'],
      ['kaan', 'Ocak’ı çizdim. Unutmamak için. Nurhan Hoca’nın kahvesini içmeyince insan her şeyi hatırlıyor ama hatırladığına inanamıyor. Çizince inanıyorum.'],
      [N, 'Sayfanın kenarında Kaan’ın eğri el yazısıyla küçük bir not var, altı iki kez çizili: Yedinci masa boştu. Neden? Altında silinmiş, okunmayan bir soru daha var.'],
      ['kaan', 'Babaannem bugün bir şey yaptı. Elli yıldır yapmadığı bir şey. Radyoyu açtı. Şarkıyı dinledi. Sonuna kadar. Yüksek yerde ağladı. Ben ilk defa gördüm.'],
      ['kaan', 'Sonra bana dedi ki: “Saniye’nin torununu çağır. Yarın değil. Bu gece. Çaya.” Sonra dedi ki: “Ya da çağırma. Ben kimim ki bu saatte birini çağırayım.” Babaannem böyle.'],
      [N, 'Yokuşun sonunda, yeşil kapının arkasında Nermin Hanım’ın penceresi. Perde aralık, bir gölge, bir el ve ışıkta parlayan bir çay bardağının kenarı. Bekliyor. Belki seni, belki bir şeyi.'],
      [N, 'Kaan önce sana, sonra yokuşun başına, anneannenin karanlık penceresine bakıyor. Radyo da yok. Kaan bunu fark ediyor ve kaşları birbirine yaklaşıyor.'],
      ['kaan', 'Gelirsen babaannem sevinir. Gelmezsen anlar. Ben de… sevinirim. Ya da anlarım. İkisini de yapabilirim, ama birini daha çok isterim.']],
      ipucu: 'Nermin Hanım’ın penceresinde bir çay bekliyor, anneannenin penceresi karanlık. Kaan’la deniz kenarı da bir seçenek. Hangi pencereye gidersen, o gece orada bir şey öğrenirsin.',
      choices: [
        { t: 'Kalk: “Hadi. Babaannen çayı soğutmasın.”', to: 'f6b', set: 'nermine_ugra', adim: 't5_yan.nermin', guven: { kaan: +1 }, toast: 'Kaan defterini koltuğunun altına sıkıştırdı.' },
        { t: 'Anneannenin karanlık penceresine bak: “Bu gece eve gitmem lazım.”', to: 'f6b', set: 'eve_don', guven: { anne: +1 } },
        { t: 'Elini uzat: “Önce biraz yürüyelim. Deniz tarafına. Sonra çay.”', to: 'f6b', set: 'kaanla_yuru', guven: { kaan: +1, arda: -1 } }] },

    f6b: { set: 'sokak', mood: 'gece', on: ['kaan', 'nermin?nermine_ugra'], lines: [
      [N, 'Yeşil kapıyı Kaan açıyor, ilk kez içeri giriyorsun. Toprak yumuşak, limon ağacı sana eğilmiş. Beyaz çizgiden geçiyorsun. Hiçbir şey olmuyor. Senin için sadece bir çizgi.', 'nermine_ugra'],
      [N, 'Nermin Hanım hasır sandalyede, iki çay bardağıyla oturuyor ve birini sana uzatıyor. Çay tavşan kanı, şekeri yanında, ince belli bardak tabakta, kaşık tabağın içinde değil yanında. Eski usul.', 'nermine_ugra'],
      ['nermin', 'Saniye radyoyu kapattı, değil mi? Bu gece. Bildim. Elli yıldır her akşam aynı saatte iki radyo aynı şarkıyı çalar bu yokuşta. Bu akşam bir tanesi çaldı. Benimki.', 'nermine_ugra'],
      ['nermin', 'Ben de onunkini dinlerdim. O da benimkini. Hiç söylemedik. Şimdi o susunca ben duydum ki elli yıl boyunca aslında konuşuyormuşuz.', 'nermine_ugra'],
      [N, 'Nermin Hanım çayını üflüyor. Kaan babaannesinin arkasında, ağaca yaslanmış sana bakıyor. Bakışında bir teşekkür ve bir özür var, ikisi aynı yüzde.', 'nermine_ugra'],
      [N, 'Kaan anlayışla başını sallıyor, ama defterini kapatırken bir an duraksayıp yine kapatıyor. “Babaanneme söylerim. Söyleyeceği şey kaçmaz. Elli yıldır bekliyor.”', 'eve_don'],
      [N, 'Yokuşu tek başına çıkıyorsun. Dönüp bakınca Kaan hâlâ basamakta, yeşil kapının penceresindeki gölge de yerinde. İki kişi sana bakıyor.', 'eve_don'],
      [N, 'Kaan elini tutuyor ve yokuştan değil, yan sokaktaki merdivenlerden aşağı iniyorsunuz. Deniz önünüzde birden açılıyor. Kapkara, ışıklı ve geniş.', 'kaanla_yuru'],
      [N, 'İskeleye kadar konuşmadan, ellerin birbirinin içinde yürüyorsunuz. Oltasının başındaki yalnız balıkçı size bakmıyor. Kaan iskelenin ucunda durup önce denize, sonra sana bakıyor.', 'kaanla_yuru'],
      ['kaan', 'Bir şey söyleyeceğim. Söylemeyeceğim. Söylersem bu yürüyüş biter. Bitmesin istiyorum. Pirinç olsaydı ertelerdim. Pirinç değilim. Sadece… biraz daha.', 'kaanla_yuru'],
      [N, 'Kaan’ın parmakları seninkilerin arasında bir kez sıkılıp gevşiyor. Bir şey diyecek gibi. Demiyor, denize bakıyor. Bir martı direkte kafasını yana yatırmış, sahneyi puanlıyor.', 'kaanla_yuru'],
      [N, 'Martıya bayat simidin son parçasını atıyorsun ve martı havada kapıyor. Kaan gülüyor: “Bu hafta yaptığın en büyüsüz şey bu. En güzeli de.”', 'kaanla_yuru'],
      [N, 'Ece’nin dileği geliyor aklına, ertelensin, ve Kaan’ın biraz daha’sı. Bu hafta herkes bir şeyi biraz daha tutmak istiyor.', 'kaanla_yuru'],
      [N, 'Kapıdan ayrılırken Nermin Hanım sana elli yıl önceki yarım örgünün bitmemiş kolundan sökülmüş mavi bir yün parçası uzatıyor. “Saniye’ye ver. Bir şey söylemesin. Anlar.”', 'nermine_ugra'],
      [N, 'Yokuşun başına yaklaşırken bir şey fark ediyorsun: sonda yeşil kapının penceresi aydınlık, başta anneanneninki karanlık. Ama karanlık pencerenin önünde, kaldırımda bir gölge var.'],
      [N, 'Eve vardığında kapının önündeki basamakta bir gölge görüyorsun: mor hırka, terlikler, ayakları basamağın ucunda, kaldırıma dönük. Sanki gitmeye hazırlanmış da vazgeçmiş gibi.']],
      next: 'f7' },

    f7: { set: 'sokak', bolum: 'Gece yarısı · Evin önü', mood: 'gece', on: ['anne'], lines: [
      [N, 'Evin kapısı aralık. Anneannen karanlıkta, mor hırkasına sarılmış, dış kapının önündeki basamakta oturuyor. Kucağında kapalı bir radyo var.'],
      [N, 'Elli yıldır bu basamaktan aşağı inmedi. Basamağın kendisine bile oturduğunu hiç görmedin. Yokuşa bu kadar yakın. Bir adım daha atsa kaldırımda olacak.'],
      ['anne', 'Gel kuzum. Kapının ışığını yakma. Karanlıkta daha iyi söylenir bazı şeyler. Ya da daha iyi söylenmez. Göreceğiz.'],
      [N, 'Yanına, soğuk taşa oturuyorsun. Anneannen radyoyu iki eliyle bir kedi gibi tutuyor ve antenini parmaklarıyla çeviriyor. Bir dalga arıyor gibi, ama radyo kapalı.'],
      [N, 'Sabah kartı masaya koymuştun. Anneannen karanlıkta kartın arkasındaki çizik kalbi parmağıyla havaya çiziyor. Ezberlemiş.', 'anneye_kart'],
      [N, 'Anneannen gazinoya gittiğini de, yeleği geri getirdiğini de biliyor. Karanlıkta bile gümüş düğmeleri seçiyor. Yeleğin son düğmesi hâlâ açık.'],
      [N, 'Lâl Hanım’a olmaz demiştin ve anneannen bunu kimdendir bilinmez duymuş olmalı. Karanlıkta gülüyor: “Olmaz demişsin. Annem de öyle derdi. Bir kere hayır dediğini duymadım.”', 'lal_olmaz'],
      [N, 'Lâl Hanım’a düşüneceğim demiştin ve anneannen bunu duymuş olmalı. “Düşün. Düşünmek iyidir. Ama onun önünde düşünme. O kadın düşünceleri de toplar.”', 'lal_sure'],
      [N, 'Özür şişesini görmüştün. Anneannen çok alçak bir sesle soruyor: “Nasıl görünüyordu? Benim kelimem. Rengi neydi?” Koyu, elli yıllık diyorsun ve anneannen başını sallıyor.', 'sise_gordu'],
      [N, 'Nermin Hanım’ın mavi yününü cebinden çıkarıp anneannenin avucuna koyuyorsun. Anneannen karanlıkta yünü parmaklarının arasında yokluyor ve tanıyor. Bir şey söylemiyor, anlıyor.', 'nermine_ugra'],
      ['anne', 'Bu akşam radyoyu açmadım. Elli yılda ilk defa. Sebebini sorma. Ben de bilmiyorum. Belki dinlemekten yoruldum. Belki birinin beni dinlediğini fark ettim.'],
      [N, 'Anneannen bir süre yokuşa bakıyor. Lambalar sırayla aşağı iniyor ve en sonda yeşil kapının lambası hâlâ yanıyor. İki kadın iki uçta aynı karanlığa bakıyor.'],
      ['anne', 'Bu basamağa annem otururdu. Ben küçükken. Akşamları komşularla. Ben sonra hiç oturmadım. Buradan yokuş daha kısa görünüyor. Bu gece bunu öğrendim. Elli yıl sonra.'],
      ['anne', 'Ocak sana ne dedi? Yedi gün mü? Hep yedi gündür. Annemin zamanında da yedi gündü. Yedi gün yetmez. Hiç yetmedi.'],
      [N, 'Anneannen bunu, Ocak’ın kararını, yedi günü biliyor. Peki borcu biliyor mu? Elli yıllık bir hiç, bir gösteri, bir bahçe kapısı. Borcun adı kendisi.'],
      ['anne', 'Her şeyi söyle bana. Ya da söyleme. Ben sana elli yıl bir şeyi söylemedim. Hakkım yok. Ama soruyorum. Yaşlı bir kadının hakkı olmayan şeyleri sorma hakkı var.']],
      ipucu: 'Anneannen her şeyi bilmek istiyor ama bilmenin bedelini de biliyor. Söylersen yükü paylaşırsın. Korursan yükü sen taşırsın, o da seni seyreder.',
      choices: [
        { t: 'Her şeyi anlat: Ocak’ı, yedi günü, borcu, Kaan’ın yarım sırrını', to: 'f8', set: 'anneye_ocak', adim: 't5_kelime.anne', guven: { anne: +1 } },
        { t: 'Elini tut, yalnızca “Hallederim anneanne” de', to: 'f8', set: 'anneyi_koru', adim: 't5_kelime.anne', guven: { anne: -1, ece: +1 } }] },

    f8: { set: 'sokak', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Anlatıyorsun: gazinoyu, yedi masayı, şişeleri, Nurhan Hoca’yı, yedi günü ve Kaan’ın sahil yolunda yarım bıraktığı cümleyi. Anneannen karanlıkta kıpırdamadan dinliyor.', 'anneye_ocak'],
      ['anne', 'Nurhan. Döküm. Annesini tanırdım. Ocak’ta yanımda otururdu, hep örgü örerdi. Kızı demek. Kızı da bir şey dilemiş demek. Herkes bir şey diler kuzum. Herkes.', 'anneye_ocak'],
      ['anne', 'Kaan’ın sırrı. Ona kızma. Bir çocuğu bir kadının bahçesinden çıkarmak için ne yaptığına göre yargılarsan, bana kimse bir şey diyemez artık.', 'anneye_ocak'],
      [N, 'Hallederim diyorsun ve anneannen elini sıkıyor. “Biliyorum” diyor, ama sesi biliyorum demiyor. Ben de öyle demiştim diyor.', 'anneyi_koru'],
      [N, 'Anneannen bir süre elini bırakmıyor, sonra bırakıp radyoyu en kısık sesle açıyor. Şarkı değil, haber çıkıyor: hava durumu, yarın yağmur. Elli yılda ilk kez nakaratı değil, hava durumunu dinliyor.', 'anneyi_koru'],
      [N, 'Gece yarısını bir geçe cebindeki telefon titriyor: Ece.'],
      [N, 'Mesajı açıyorsun ve uzun. Ece hiç uzun yazmaz. Üç kez başlamış, iki kez silmiş olmalı. İlk kelimeler büyük harfle, sonra küçülüyor.'],
      [N, '“Annem yarın sabah gidiyor. İzmir’e. Mert’i de alıyor. Teyzemin yanına. Babamla konuştular. Az önce. Kapı kapandı ya. O.”'],
      [N, '“Ben babamla kalıyorum. Okulum var diye. Annem siz gelirsiniz sonra dedi. Sonra. Ertelensin. Bunu ben dedim.”'],
      [N, '“Taşınmamız ertelendi. Bizim. Ama annemin taşınması ertelenmedi. Kelimesi kelimesine. Anladın mı? Pirinç bizi bekletmiyor. Bizi ikiye bölüyor.”'],
      [N, 'Ece’nin yazdıklarını okurken yokuşun dibinden, Ece’nin apartmanının olduğu yerden bir arabanın bagajının kapandığını duyuyorsun. Gece yarısı ve biri şimdiden bavul yüklüyor.'],
      [N, 'Ekrana bakıyorsun. Kelimesi kelimesine. Bir dilek bir kelimenin etrafından dolaşmanın yolunu bulmuş ve Ece’nin ailesi dileğin etrafından dolaşırken dağılıyor.'],
      [N, 'Tek satırlık son bir mesaj geliyor: “Sabah yedide yokuşun dibinde olur musun? Mert seni görmek istiyor. Parolayı söyleyecekmiş.”'],
      [N, 'Anneannen karanlıkta yüzüne bakıyor. Telefonun ışığı ikinizin yüzünü maviye boyuyor. Gözleriyle bir şey soruyor ve cevap veremiyorsun. Ağzında bir kelime var ve o kelime hayır değil.'],
      [N, 'Yokuşun dibinde bir arabanın farları yanıp sönüyor, yeniden yanıyor. Bütün mahalle uyurken birileri bir karar veriyor, birileri bir karardan dönmeye çalışıyor.'],
      [N, 'Yedi günün ikincisi bitiyor ve pirinç sabırla bir sonraki kelimeyi bekliyor.'],
      [N, 'Ve yokuş, farların arasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: Elli Yıllık Sayfa. Sabah yedide bir veda, bir öğretmenin elli yıllık sayfası ve Kaan’ın anlatmadığı yarım.' }
  }
};
