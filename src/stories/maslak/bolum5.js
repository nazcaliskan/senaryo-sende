import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 5: "Mülakatta Kırk Dakika"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: ev (annen geldi), sokak (metrobüs, Maslak), ofis (Fırat Ödeme, Maslak), kafe (Sıfırıncı Kat; Nermin telefonda).
// KARAKTERLER: anne, deniz, pinar, yusuf, nermin.
// Okunan önceki bayraklar: anne_bilir / anne_yarim, yesil_cerceve, hakan_ret / hakan_dusun / hakan_pazar, delil_kayit, delil_ilan,
//   makro_sifre, ilan_basvur, ilan_alinti, kafe_fikir, yusuf_bilir, dugun_ertele / dugun_ayni / dugun_kucuk, deniz_bilir, dosya_mail,
//   strateji_iade / strateji_alacak / strateji_pazarlik, tam_ode, asgari, taksit, kira_cikis, foodtruck (yok; burada set edilir).
// Bu bölümün bayrakları:
//   nazar_tak / nazar_cep                      (annen biliyorsa) nazar boncuğu
//   anne_bilir (yeniden set) / anne_yalan5     (annen bilmiyorsa) sabah
//   mulakat_durust / mulakat_klise / mulakat_kotule   "Neden ayrıldınız?"
//   vaka_cesur / vaka_sessiz / vaka_soru       vaka çalışması
//   maas_yuksek / maas_orta / maas_dusuk       maaş beklentisi
//   ref_eda / ref_hakan / ilan_foto5           referans (ilan_foto5: Pınar'ın ekranındaki ilanı fotoğrafladın, delil ilan)
//   kafe_ilgi / kafe_gec / foodtruck           Yusuf'un ortaklık teklifi
//   para_iste / geri_don / ortaya_cikar        arabulucuya ne istiyorsun
//   bilezik_al / bilezik_ret / bilezik_borc    annenin bilezikleri

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev m5_is, yan m5_yan.
//   g5sohbet (sohbet): asansörde Deniz Pınar Hanım’ı oynuyor -> g5_prova / g5_prova_kotu (e2'de anılır)
//   g5ara (ara): boş bekleme salonu -> g5_tablo (e3'te vakayı tanırsın) / g5_kurabiye (e2'de Pınar Hanım anar)
//   e4 süreli karar (varsayılan maas_dusuk). g5masa: Eda telefonunu almaya döner, peçeteyi görür -> g5_eda_finans / g5_pecete_sir / g5_konu
//   e7'de Nermin 4. bölümün notunu (g4_not_tam / g4_not_karisik) ve "H." sayfasını (m4_vapur) anar.
export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Vapurda Hakan Bey üç maaş teklif etti. Sonra: “Büyütürsen ben de büyütürüm.”'],
    ['Yirmi dört dakikalık konuşma telefonunda kayıtlı.', 'delil_kayit'],
    ['Deniz’e tehdidi de anlattın. Deniz avizesine laf edilmesini affetmedi.', 'hakan_anlat'],
    ['Deniz’e tehdidi anlatmadın. Gece o cümleyi yalnız taşıdın.', 'hakan_gizle'],
    ['Annen çarşamba geliyor. Fırat Ödeme’nin mülakatı da çarşamba.'],
    ['Gece kayıtsız bir numaradan mesaj: “Kot pantolon sana da yakışır. H.”']],
  gorevler: [
    { id: 'm5_is', ad: 'Kırk dakikayı kazan', alt: 'Fırat Ödeme, on dokuzuncu kat. Ece’ye göre sorular zor, kurabiyeler güzel.',
      adimlar: [{ id: 'prova', ad: 'Asansörde prova yap' }, { id: 'salon', ad: 'Bekleme salonunu kolaçan et' }, { id: 'vaka', ad: 'Vakadaki hatayı söyle' }, { id: 'ref', ad: 'Referansı sağlam seç' }], gerek: 3,
      odul: { set: 'm5_is', not: 'Selim Bey’in defterinde adının yanına küçük bir yıldız düştü.' } },
    { id: 'm5_yan', ad: 'Peçetedeki ortaklık', yan: true, alt: 'Yusuf bir peçeteye rakam yazdı. Eda da gördü.',
      adimlar: [{ id: 'pecete', ad: 'Peçeteyi ciddiye al' }, { id: 'eda', ad: 'Eda’yı işin içine kat' }],
      odul: { guven: { yusuf: +1 }, not: 'Yusuf peçeteyi buzdolabına astı. Deniz’in eskizinin yanına.' } }],
  nodes: {
    g5soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Bin iki yüz satır. Masanın üstünde bir kronometre tıkırdıyor. Kel bir adam ekrana değil, sana bakıyor.'],
      [N, 'Aynı müşteri numarası üç kez. Üç ayrı tarih. Parmağın farenin üstünde duruyor.'],
      [N, 'Bunu söylersen bu odada biri olursun. Söylemezsen başka biri.'],
      [N, 'Bu tabloyu görmeden önce annen bir gömleği iki kere ütüleyecek. Çarşamba, sabah altı buçuk.']],
      next: 'e0' },

    e0: { set: 'ev', bolum: 'Bölüm 5 · Mülakatta Kırk Dakika', on: ['anne', 'deniz'], lines: [
      [N, 'Çarşamba, sabah altı buçuk. Annen mutfakta. Saat altı buçukta, senin mutfağında, ütü masası kurmuş, gömleğini ütülüyor. Mülakat saat onda.'],
      [N, 'Annen dün akşam Harem’de otobüsten indi. Bir valiz, iki poşet, bir de kucağında sarılı bir kavanoz tarhana. Kavanozu otobüs boyunca kucağında taşımış. Bagaja güvenmez.'],
      [N, 'Teyzen de yanındaydı. Teyzen şimdi salonda, yer yatağında uyuyor, horluyor. Göz kontrolü saat onda Çapa’da. Senin mülakatın da saat onda. Evren bu sabah senaryoyu bir kat daha karıştırdı.', '!anne_bilir'],
      [N, 'Annen tek başına geldi. Baban gelmedi, diziyi bırakmadı. Ama bir zarf gönderdi, içinde kurşun kalemle yazılmış tek satır: “Kendine iyi bak. Kötü yerden kurtuldun.”', 'anne_bilir'],
      [N, 'Deniz mutfak kapısında, pijamasıyla, kahve bardağını iki eliyle tutuyor. Kayınvalidesinin sabah altıda ütü yaptığını görmek, bir iç mimarın en derin travması.'],
      ['anne', 'Bu gömleğin yakası yamuk ütülenmiş. Deniz kızım sen mi ütüledin? Yok, sen yorgunsun, işten geliyorsun. {ad} ütülemiş. Belli.'],
      [N, 'Deniz bir şey demiyor. Kahvesinden bir yudum alıyor. Çok büyük bir yudum. Bir yudumla söylenebilecek her şeyi söylüyor.'],
      ['anne', 'Mülakat saat kaçta? On mu? Sen dokuzda orada ol. Erken gidenin işi olur. Bir de şunu tak. Yakana. Kimse görmez.', 'anne_bilir'],
      [N, 'Annen avucunu açıyor. Küçücük bir nazar boncuğu, bir çengelli iğneye takılmış. Mavi. Avucunun ortasında bir göz gibi sana bakıyor.', 'anne_bilir'],
      ['anne', 'Bugün işe mi gidiyorsun? Takım elbise gibi bir şey giy. Bu gömlek iyi oldu. Teyzen kalkınca seni görsün, maşallah desin. Bir de... şu yeşil çerçeve ne, sorayım dedim yine.', '!anne_bilir'],
      [N, 'Teyzen salonda horlarken annen sana yeşil çerçeveyi soruyor. Mülakata üç buçuk saat var. Bir yalan söylesen gün kurtulur. Bir doğru söylesen sabah kahvaltısı uzar.', '!anne_bilir'],
      [N, 'Ocakta tarhana kaynıyor. Saat altı buçuk ve mutfak bir Bursa mutfağı gibi kokuyor. Annen her gittiği yeri yarım saatte Bursa’ya çevirir. Deniz’in iç mimarlığı annenin tarhanası karşısında yenik.'],
      ['anne', 'Kahvaltı yapmadan çıkma. Mülakatta karnın guruldarsa ayıp olur. Bir kase tarhana iç, mideyi tutar. Hem de sınavda tarhana iyidir, beyni açar.', 'anne_bilir'],
      [N, 'Tarhananın beyni açtığına dair hiçbir bilimsel kanıt yok. Ama annen otuz yıldır her sınavdan önce içirdi. Liseye girişte, üniversitede, ehliyette. Hepsini geçtin. Belki vardır bir kanıt.', 'anne_bilir'],
      [N, 'Annen gömleği askıya asıyor, yakasını son bir kez düzeltiyor. Sonra sana bakıyor. Annenin bakışı otuz yıldır aynı: “ben bir şey demiyorum ama her şeyi biliyorum.”']],
      ipucu: 'Bir annenin sabah verdiği şey, akşamki sofrada geri sorulur.',
      choices: [
        { t: 'Nazar boncuğunu yakanın içine tak.', to: 'e1', set: 'nazar_tak', guven: { anne: +1 }, if: 'anne_bilir' },
        { t: 'Boncuğu cebine koy. “Yakaya olmaz anne, cebimde dursun.”', to: 'e1', set: 'nazar_cep', if: 'anne_bilir' },
        { t: '“Anne. İşe değil. Mülakata gidiyorum. İki hafta önce çıkardılar.”', to: 'e1', set: ['anne_bilir', 'anne_itiraf5'], guven: { anne: +1 }, if: '!anne_bilir' },
        { t: '“İşe anne. Yeşil şey de şirketin kampanyası.” Gömleği al, çık.', to: 'e1', set: 'anne_yalan5', guven: { anne: -1 }, if: '!anne_bilir' }] },

    e1: { set: 'sokak', lines: [
      [N, 'Boncuğu yakanın içine takıyorsun. Annen parmağıyla bir kere dokunuyor ona. Sonra yanağına bir öpücük. Sonra kapıya kadar geliyor. Ayakkabının bağcığını yeniden bağlıyor. Otuz yaşındasın.', 'nazar_tak'],
      [N, 'Boncuğu cebine koyuyorsun. Annen “olsun” diyor, “cep de olur.” Ama sesi biraz kırık. Annen nazarın cebe sığdığına inanmıyor.', 'nazar_cep'],
      [N, 'Annen ütüyü bırakıyor. Ütü masanın üstünde tıslıyor. Annen bir şey söylemiyor, sadece sandalyeye oturuyor. Sonra kalkıp sana sarılıyor. “Gömleği ben ütüledim” diyor. “Kimse yamuk demesin.”', 'anne_itiraf5'],
      [N, 'Annen “iki hafta önce mi” diyor. Sonra “Kasım, Kasım” diye babanı arıyor telefonda, sonra vazgeçiyor. Sana dönüyor. “Git” diyor. “Git. Akşam konuşacağız. Teyzen duymasın.”', 'anne_itiraf5'],
      [N, 'Annen ikna oluyor. Ya da ikna olmuş gibi yapıyor. “Kampanya” diyor. “Teyzene söylerim.” Kapıdan çıkarken annen arkandan bakıyor. Annenin gözü bir kampanyaya inanmaz.', 'anne_yalan5'],
      [N, 'Uzunçayır. Metrobüs. Bugün takım elbise bir kostüm değil. Bugün gerçekten bir yere gidiyorsun. İki haftadır ilk defa takım elbisen haklı.'],
      [N, 'Telefonda Ece’den mesaj: “Bol şans 🍀 Pınar Hanım çok tatlıdır ama sorular zor! Neden ayrıldınız sorusuna hazırlıklı olun 🙈” Maymun yine gözlerini kapatıyor.'],
      [N, 'Zincirlikuyu. M2. İTÜ-Ayazağa. Bacakların yolu biliyor. Ama bu sefer Kristal Kule’nin önünden geçip iki plaza öteye yürüyorsun. Altı yıl boyunca hiç geçmediğin bir kaldırım.'],
      [N, 'Sıfırıncı Kat’ın önünden geçiyorsun. Yusuf camdan el sallıyor, sonra iki başparmağını kaldırıyor. Ona söylemişsin demek. Ya da Yusuf her şeyi biliyor.', 'yusuf_bilir'],
      [N, 'Fırat Ödeme’nin binası. Yirmi kat, cam, ama Kristal Kule’den bir kat eksik. Netra’dakiler bununla dalga geçerdi. “Fırat hep bir kat altta.” Bugün o bir kat sana yukarı görünüyor.'],
      [N, 'Resepsiyon. Kimliğini bırakıyorsun. Görevli bir kart veriyor. Beyaz. ZİYARETÇİ. Bu ay üçüncü ziyaretçi kartın. Bir koleksiyon başlatabilirsin.'],
      [N, 'Asansörde aynaya bakıyorsun. Takım elbise, yaka, saç. Yakanın içinde bir nazar boncuğu var, kimse görmüyor ama sen biliyorsun. Bu yeter.', 'nazar_tak'],
      [N, 'Asansörde aynaya bakıyorsun. Takım elbise, yaka, saç. Dün geceden kalma bir uykusuzluk gözlerinin altında. Kapatıcı yok. Bugün olduğun gibi gideceksin.', '!nazar_tak']],
      next: 'g5sohbet' },

    e1b: { set: 'ofis', lines: [
      [N, 'On dokuzuncu kat. Bekleme salonu. Beyaz koltuklar, bir saksıda plastik bir zeytin ağacı, bir de duvarda Fırat’ın sloganı: “Her işlem bir güven.” Netra’nınki “Geleceği birlikte inşa edelim”di. Hepsi aynı ajanstan.'],
      [N, 'Koltuklarda iki kişi daha var. Biri yirmi dört yaşlarında, beyaz gömlek, kolunda akıllı saat, dizinde bir tablet. Tablette bir sunum açık. Kendi kendine fısıldıyor. Prova yapıyor.'],
      [N, 'Öbürü kırk beş yaşlarında bir kadın. Gri takım, elinde bir dosya. Dosyanın köşesinde bir logo görüyorsun. Netra. Eski bir Netra dosyası. Kadın seni görüyor, logoyu görüyor, dosyayı hemen çevirip kucağına bastırıyor.'],
      [N, 'Tanıyorsun onu. Muhasebeden. Tülin Hanım. Dört yıl önce ayrılmıştı. “İstifa” denmişti. Bir veda pastası bile olmamıştı. Şimdi buradasın ikiniz, aynı bekleme salonunda.'],
      [N, 'Tülin Hanım sana bakıyor. Bir şey diyecek gibi oluyor. Sonra “Hakan hâlâ orada mı?” diye fısıldıyor. Başını sallıyorsun. Tülin Hanım gözlerini kapatıyor. “Hâlâ orada” diyor, kendine. Sanki bir hastalık haberi.'],
      [N, 'Genç olan tabletini kapatıp sana dönüyor. “Siz de satış operasyon için mi?” diyor. “Ben LinkedIn’de bir yazı okudum, mülakatta ilk beş saniye her şeymiş. Ben gülümsemeyi çalışıyorum.” Gülümsüyor. Prova gülümsemesi. Sarp’ın gülümsemesi.'],
      [N, 'Bir kapı açılıyor, biri genci çağırıyor. Genç kalkıyor, ceketini düzeltiyor, beş saniye kuralını uygulamaya gidiyor. Tülin Hanım’la yalnız kalıyorsunuz.'],
      [N, 'Tülin Hanım dosyasını açıp bir şey çıkarıyor. Bir kartvizit. Eski, köşesi kıvrık. “Benim eşimin” diyor. “Mali müşavir. Bir gün lazım olursa. Netra’dan çıkanlar birbirini bulur.” Kartviziti alıyorsun.'],
      [N, 'Sonra senin adın okunuyor. Kalkıyorsun. Tülin Hanım “bol şans” diyor, ama sadece dudaklarıyla, sessizce. Netra’dan çıkanlar sesli şans dilemez. Sesli şans, birilerinin duyması demek.']],
      next: 'e2' },

    e2: { set: 'ofis', on: ['pinar'], lines: [
      [N, 'Toplantı odasının adı “Fırat.” Duvarında gerçekten bir nehir fotoğrafı var. Netra’nın Boğaziçi’nden daha dürüst bir oda.'],
      [N, 'Pınar Hanım. Kırk yaşlarında, kısa kâküllü, gözlüğü kırmızı çerçeveli. Önünde bir laptop, bir not defteri, bir de su şişesi. Seni görünce kalkıyor, elini sıkıyor. Tek elle. İyi işaret.'],
      ['pinar', 'Resepsiyondan duydum, kurabiyelerimi koklamışsınız. Fındıklı. Kokusu iyi, değil mi?', 'g5_kurabiye'],
      ['pinar', 'Hoş geldiniz {ad}. Selim Bey biraz gecikecek, operasyon direktörümüz. Ben başlayayım. Kahve? Çay? Su? Bizim kahve kötüdür, söyleyeyim, sonra beni suçlamayın.'],
      [N, 'İK’dan biri kahvenin kötü olduğunu söylüyor. Burcu Hanım altı yıl boyunca Netra kahvesinin “İtalyan çekirdeği” olduğunu söyledi. Pınar Hanım bir puan aldı.'],
      [N, 'Masada bir tabak kurabiye var. Pınar Hanım tabağı sana itiyor. “Bunu ben yaptım” diyor. “Bu ofiste yenebilecek tek şey.” Kurabiye kuru ama bir İK uzmanının ev yapımı kurabiyesi, bir mülakatta umulmadık bir sıcaklık.'],
      [N, 'Pınar Hanım özgeçmişine bakıyor. Sayfayı çeviriyor. Netra. Altı yıl dört ay. Sonra gözlüğünün üstünden sana bakıyor.'],
      ['pinar', 'Çok güzel bir kariyer. Raporlama, makro, satış operasyon. Tam aradığımız şey. Şimdi standart soruyu soracağım, kusura bakmayın, sormak zorundayım.'],
      [N, 'Pınar Hanım bir kere daha özgeçmişine bakıyor. “Excel makroları, VBA” diyor. “Bunu çok az kişi yazıyor artık. Herkes yapay zekâya soruyor. Siz kendiniz mi yazdınız?” “Kendim” diyorsun. “Gece.”'],
      [N, 'Pınar Hanım gülüyor. Gerçekten gülüyor. “Gece yazılan kod iyi koddur” diyor. “Gündüz toplantı var.”'],
      ['pinar', 'Netra’dan neden ayrıldınız?'],
      [N, 'Asansörde Deniz’e yazdığın cevap dilinin ucunda. Kısa, temiz. Deniz onu iki kere okumuştu.', 'g5_prova'],
      [N, '“Kriz masasından ayrıldım, kriz benden ayrılmadı.” Asansörde yazdığın cümle kafanda yanıp sönüyor. Sakın.', 'g5_prova_kotu'],
      [N, 'İşte o soru. Ece’nin maymunu gözlerini kapattı. Hakan Bey vapurda “Fırat’ın genel müdürü benim arkadaşım” dedi. Pınar Hanım’ın arkasında, pencerede, Kristal Kule görünüyor. Yirmi üçüncü kat.'],
      [N, 'Hakan Bey’e “hayır” dedin. Şimdi bu odada ne söylersen, belki bir telefonla Hakan Bey’e ulaşır.', 'hakan_ret'],
      [N, 'Hakan Bey’e “düşüneceğim” dedin. Teklif hâlâ masada. Bu odada ne söylersen, o teklifi etkileyebilir.', 'hakan_dusun'],
      [N, 'Hakan Bey’le pazarlık ettin. Pazarlık açık. Bu odada ne söylersen, bir sonraki pazarlıkta kullanılabilir.', 'hakan_pazar'],
      [N, 'Pınar Hanım bekliyor. Kalemi elinde. Not defterinde senin adın, altında bir boşluk. O boşluğa ne yazılacak?']],
      ipucu: 'İK insanları yalanı değil, yalanın provasını yakalar. Ama doğrunun da bir dozu var.',
      choices: [
        { t: '“Çıkarıldım. Yeniden yapılanma dendi. Kendi yorumumu yapmayayım.”', to: 'e3', set: 'mulakat_durust' },
        { t: '“Yeni bir meydan okuma arıyordum. Büyümek istedim.”', to: 'e3', set: 'mulakat_klise' },
        { t: '“Yönetimle etik konularda ayrı düştük.”', to: 'e3', set: 'mulakat_kotule' }] },

    e3: { set: 'ofis', on: ['pinar'], lines: [
      [N, 'Pınar Hanım yazıyor. Bir kelime. Sonra kalemini bırakıyor. “Teşekkürler” diyor. “Çoğu kişi bunu söylemiyor. Bir saat dolanıyorlar, sonra ben bir telefonla öğreniyorum.”', 'mulakat_durust'],
      ['pinar', 'Yeniden yapılanma. Hmm. Netra son bir ayda dört ilan açtı bu arada. Yeniden yapılanma çok verimli geçiyor galiba.', 'mulakat_durust'],
      [N, 'Pınar Hanım gülümsüyor. Kibar bir gülümseme. Arkasında başka bir şey yok. Ama kalemi bir kere not defterinin üstünde tıklatıyor. Tık. Klişe sayacı.', 'mulakat_klise'],
      ['pinar', 'Büyümek. Güzel. Altı yıl sonra büyümek. Netra sizi büyütmedi mi? Neden şimdi?', 'mulakat_klise'],
      [N, 'Sorunun cevabını bilmiyorsun. Çünkü cevap yalan. Kekeliyorsun. “Yani... fırsatlar...” Pınar Hanım tekrar yazıyor. Bu sefer iki kelime.', 'mulakat_klise'],
      [N, 'Pınar Hanım’ın kalemi duruyor. Gözlüğünü çıkarıyor. Etik. Bir mülakatta bu kelime bir bomba. Ya patlar ya da sessizce bir dosyaya girer.', 'mulakat_kotule'],
      ['pinar', 'Etik. Büyük kelime. Detay vermek ister misiniz? İstemeyebilirsiniz de. Ama şunu bilin: biz Netra’yla aynı bankalarla çalışıyoruz. Bu sektörde herkes herkesi tanır.', 'mulakat_kotule'],
      [N, 'Kapı açılıyor. Selim Bey. Elli yaşlarında, kel, gözlüklü, kolunun altında bir laptop. Elini sıkıyor, oturuyor, hiç vakit kaybetmeden laptopu açıp sana çeviriyor.'],
      [N, 'Selim Bey operasyon direktörü. Konuşmaz. Bir Excel açar. Ece demişti: “Selim Bey’in vakası meşhurdur, kimse bitiremez.”'],
      [N, 'Ekranda bir tablo. Üç ayın satış verisi. Bin iki yüz satır. Başlıklar karışık, tarihler bir yerde gün-ay, bir yerde ay-gün. Selim Bey kronometreyi açıyor. On beş dakika.'],
      [N, 'Parmakların klavyeye gidiyor. Altı yıl. Pazartesi.xlsm. Pamuk. Bunlar senin parmaklarında. Pivot tablo, düşey ara, koşullu biçim. Ekran akmaya başlıyor.'],
      [N, 'Bu tabloyu tanıyorsun. Bekleme salonunda camın arkasında kaydırılan sarı satırlar. Gözün kendiliğinden müşteri numarası sütununa kayıyor.', 'g5_tablo'],
      [N, 'Sekizinci dakikada bir şey görüyorsun. Aynı müşteri numarası üç kez, üç farklı tarihle. Satış olarak sayılmış. Ama aynı esnaf. Aynı POS cihazı. Üç kere satılmış gibi.'],
      [N, 'Kalbin hızlanıyor. Burada da mı? Netra’nın hikâyesi burada da mı? Hayır. Tarihlere bakıyorsun. Bu bir sistem hatası. Kayıt üç kere düşmüş. Bir kopya hatası. Kötü niyet değil. Ama kimse fark etmemiş.'],
      [N, 'Selim Bey ekrana bakmıyor. Sana bakıyor. Neyi gördüğünü görmüş gibi.']],
      ipucu: 'Bir hatayı bulmak beceri ister. Onu nasıl söylediğin ise, seni o odada kim olarak gösterir.',
      choices: [
        { t: '“Bu tabloda bir mükerrer kayıt sorunu var. Satışlarınız yüzde dört şişik.”', to: 'e4', set: 'vaka_cesur', adim: 'm5_is.vaka' },
        { t: 'Hatayı sessizce düzelt, raporun altına küçük bir not düş.', to: 'e4', set: 'vaka_sessiz' },
        { t: '“Bu kayıtlar sistemden mi geliyor, elle mi giriliyor? Bir şey sormak istiyorum.”', to: 'e4', set: 'vaka_soru', adim: 'm5_is.vaka' }] },

    e4: { set: 'ofis', on: ['pinar'], lines: [
      [N, 'Selim Bey kaşlarını kaldırıyor. Laptopu kendine çeviriyor. Bakıyor. Bir dakika. İki. Sonra telefonunu çıkarıp birine mesaj atıyor. Sonra sana dönüyor.', 'vaka_cesur'],
      [N, '“Bu tablo gerçek veri” diyor Selim Bey. Pınar Hanım’ın ağzı açılıyor. “Geçen çeyreğin. Kimse fark etmedi. Üç yıldır bu vakayı soruyorum, kimse fark etmedi.”', 'vaka_cesur'],
      [N, 'Selim Bey laptopa bakıyor. Raporu okuyor. En alttaki küçük notu okuyor: “Not: 37 kayıt mükerrer, çıkarıldı.” Bir an duruyor. Sonra bir kere başını sallıyor. Selim Bey için bu bir alkış.', 'vaka_sessiz'],
      [N, 'Selim Bey ilk defa konuşuyor. “Elle” diyor. “Bölge ofisleri giriyor.” Sonra duruyor. “Neden sordunuz?” Hatayı gösteriyorsun. Selim Bey uzun bir süre ekrana bakıyor. “Kimse sormamıştı” diyor.', 'vaka_soru'],
      [N, 'Pınar Hanım ikinizin arasında bir bakıp bir duruyor. Selim Bey’in konuştuğunu ilk kez duyuyor gibi. Belki gerçekten ilk kez duyuyor.'],
      [N, 'Kronometre on dördüncü dakikada duruyor. Bitirdin. Pınar Hanım not defterine bir şey yazıp altını iki kere çiziyor.'],
      ['pinar', 'Tamam. Ben artık rahatım. Selim Bey de rahat görünüyor, ki bu çok nadir. Şimdi biraz pratik konular. Maaş beklentiniz nedir?'],
      [N, 'Maaş beklentisi. Netra’da ne alıyordun? Biliyorsun. Pınar Hanım da biliyor, büyük ihtimalle. Bu sektörde maaşlar bir sır değil, bir dedikodu.'],
      [N, 'Kart borcunu bu soruya bağlayan bir ip var. Kira. Kapora. Cevdet Bey’in kâğıdı. Hepsi bu cevabın içinde bir yerde.'],
      [N, 'Kartın ödendi ama birikim bitti. Sıfırdan başlıyorsun. Bu rakam önümüzdeki yılı belirleyecek.', 'tam_ode'],
      [N, 'Kartın asgarisi ödendi, kalan borç faizle büyüyor. Bu rakam o büyümeyi ne zaman durduracağını belirleyecek.', 'asgari'],
      [N, 'Kartın altı taksit. Her ay on beş bin. Bu rakam, o on beş binin ne kadar acıtacağını belirleyecek.', 'taksit'],
      [N, 'Düğün haziranda. Aynı tarih. Ne olursa olsun dedin. Bu rakam o sözün altına imza atacak.', 'dugun_ayni'],
      [N, 'Selim Bey laptopunu kapatıyor ve sana bakıyor. Pınar Hanım kalemini kaldırmış, bekliyor.']],
      sure: 10,
      ipucu: 'Yüksek söylersen kapı kapanabilir. Düşük söylersen içeride bir yıl yanlış koltukta oturursun.',
      choices: [
        { t: 'Netra’dakinin yüzde yirmi fazlası. Net söyle.', to: 'e5', set: 'maas_yuksek' },
        { t: 'Netra’dakiyle aynı. “Adil olsun yeter.”', to: 'e5', set: 'maas_orta' },
        { t: '“Siz ne uygun görürseniz. Esneğim.”', to: 'e5', set: 'maas_dusuk', varsayilan: true }] },

    e5: { set: 'ofis', on: ['pinar'], lines: [
      [N, 'Pınar Hanım yazıyor. Kaşları kalkmıyor. “Not ettim” diyor. Selim Bey bir şey demiyor ama bir kere, tek bir kere, gülümsüyor. Vaka çalışmasının fiyatı bu demek.', 'maas_yuksek'],
      [N, 'Pınar Hanım yazıyor. “Adil” diyor, “güzel kelime.” Selim Bey omuz silkiyor. Adil, bir operasyon direktörü için heyecan verici bir kelime değil.', 'maas_orta'],
      [N, 'Pınar Hanım kalemi bırakıyor. Sana bakıyor. “Esnek” diyor. “Bunu söyleyenler genelde ya çok iyi ya da çok çaresiz olur. Siz çok iyisiniz. O zaman neden çaresiz gibi konuşuyorsunuz?”', 'maas_dusuk'],
      [N, 'Selim Bey kalkıyor. Elini sıkıyor. “Teşekkürler” diyor, kapıdan çıkıyor. Kapıda duruyor, dönüyor. “Makro. Pazartesi raporu diye bir şey mi vardı Netra’da? Bütün sektör konuşuyor. Açamıyorlarmış.”', 'makro_sifre'],
      [N, 'Bütün sektör. Pazartesi.xlsm bütün sektörde konuşuluyor. Pamuk on dört yıl yaşadı, şimdi bir efsane oldu. Selim Bey cevap beklemeden gidiyor.', 'makro_sifre'],
      [N, 'Pınar Hanım laptopunu açıyor, bir şey yazıyor. Sonra bir sekme açıyor. Ekranı sana dönük değil ama camda yansıyor. LinkedIn. Netra’nın ilanı.'],
      ['pinar', 'Bu arada, bunu görmüşsünüzdür. Netra’nın ilanı. Satış Operasyon Uzmanı. Yeniden yapılanma demiştiniz, değil mi? Bu ilan... sizin pozisyonunuz mu?'],
      [N, 'Pınar Hanım ekranı sana çeviriyor. İlan. Bu sefer yeni bir tarihle. “Yeniden yayınlandı.” İki yüz on başvuru. Görev tanımı aynı. VBA makro, kelimesi kelimesine.'],
      [N, 'İlanı zaten telefonunda saklıyorsun. Ama bu ekranda bir şey daha var: “Yeniden yayınlandı.” Yani ilk ilan dolmamış. Yani gerçekten birini arıyorlar. Yani pozisyon gerçekten var.', 'delil_ilan'],
      [N, 'Sen ilanı hiç kaydetmedin. Kapatmıştın. Şimdi bir yabancının ekranında, tarihli, ekranda duruyor.', '!delil_ilan'],
      ['pinar', 'Bir de referans konusu. Biz genelde bir önceki yöneticiyi ararız. Hakan Akın, değil mi? Genel müdürümüz kendisini tanıyor. Ama siz isterseniz başka birini de verebilirsiniz.'],
      [N, 'Hakan Bey. Vapur. “Fırat’ın genel müdürü benim arkadaşım.” Ve şimdi Pınar Hanım soruyor. Hakan Bey aradı mı? Aramadı mı? Pınar Hanım’ın yüzünden bir şey okunmuyor. İK yüzü. Burcu Hanım’dan daha iyi bir İK yüzü.']],
      ipucu: 'Bir referans, bir kapının anahtarıdır. Ama bazı anahtarlar kapıyı kilitlemek için de kullanılır.',
      choices: [
        { t: '“Eda Karaca’yı arayın. Finanstan, altı yıl beraber çalıştık.”', to: 'e6', set: 'ref_eda', guven: { eda: +1 }, adim: 'm5_is.ref' },
        { t: '“Hakan Bey’i arayın. Ne diyecekse desin.”', to: 'e6', set: 'ref_hakan' },
        { t: '“Bir dakika. Ekranınızın fotoğrafını alabilir miyim?”', to: 'e6', set: 'ilan_foto5', delil: 'ilan', if: '!delil_ilan', adim: 'm5_is.ref' }] },

    e6: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Pınar Hanım “Eda Karaca” yazıyor. “Finans mı? İlginç” diyor. “Genelde yöneticiyi verirler. Siz arkadaşınızı veriyorsunuz.” Sonra gülümsüyor. “Bunu da not ettim.”', 'ref_eda'],
      [N, 'Pınar Hanım bir saniye duruyor. “Peki” diyor. “Cesur.” Hakan Bey’in adını yazıyor. Altını çizmiyor. Bir soru işareti koyuyor. Kırmızı kalemle. Gözlüğüyle aynı renk.', 'ref_hakan'],
      [N, 'Pınar Hanım bir an şaşırıyor. Sonra ekranı biraz daha sana çeviriyor. “Ben görmedim” diyor. Telefonunla fotoğraf çekiyorsun. Tarih, saat, “yeniden yayınlandı.” Pınar Hanım bir şey yazmıyor. Ama gülümsüyor.', 'ilan_foto5'],
      [N, 'Fırat’tan çıkıyorsun. Ziyaretçi kartını teslim ediyorsun. Koleksiyon büyümedi. Dışarıda güneş var. Kasım güneşi, sıcak değil ama parlak. Büyükdere bile bir an güzel görünüyor.'],
      [N, 'Kaldırımda bir dakika duruyorsun. Kristal Kule karşıda. Yirmi üçüncü kat. Bir pencerede bir siluet. Sarp mı? Hakan Bey mi? Eda mı? Buradan herkes aynı büyüklükte. Bir parmak boyu.'],
      [N, 'İki haftadır o pencereye kafeden baktın. Bugün ilk defa başka bir binadan çıkıp baktın. Aynı pencere. Ama bugün o pencere daha küçük görünüyor. Belki sen büyüdün. Belki sadece yürüdün.'],
      [N, 'Telefonda annenden bir mesaj: “Nasıl geçti? Tarhana işe yaradı mı?” Bir de bir fotoğraf: annen Hasanpaşa pazarında, elinde bir demet maydanoz, kendi kendini çekmeye çalışmış. Fotoğrafın yarısı annenin kulağı. Altına bir kalp koymuş. Annen pazara gitmiş. Senin semtinde. Senin pazarına. Bir günde mahalleli olmuş.'],
      [N, 'Sıfırıncı Kat. Kapının çanı. Yusuf tezgâhta, önünde bir peçete, bir kalem. Seni görünce kalemi kulağının arkasına sıkıştırıyor.'],
      ['yusuf', 'Hocam! Nasıl geçti? Anlat. Dur, önce otur. Çay. Bugün kutlama çayı. Kutlama çayının farkı yok, ama adı kutlama.'],
      [N, 'Anlatıyorsun. Pınar Hanım, Selim Bey, mükerrer kayıt. Yusuf dinliyor, her detaya “vay” diyor. Vaka kısmında masaya vuruyor. Yusuf bir futbol maçı dinler gibi mülakat dinliyor.'],
      [N, 'Sonra Yusuf susup peçeteyi sana uzatıyor. Peçetenin üstünde el yazısıyla rakamlar. Devir: 450. Kira: 60. Makine: var. Borç: yok. Altında kocaman harflerle: “ORTAK?”'],
      ['yusuf', 'Dayım satıyor, biliyorsun. Kimse almıyor. Ben de alamıyorum, param yok. Ama sende bir şey var. Kıdem diyorsunuz ya. Tazminat. Bir de... sende akıl var. Bende el var. Kahve eli.'],
      ['yusuf', 'Deniz Abla da çizmişti ya. O duvarı yıkıp tezgâhı çevirince... Ben o resmi buzdolabına astım. Her sabah bakıyorum.', 'kafe_fikir'],
      [N, 'Yusuf buzdolabının kapağını gösteriyor. Deniz’in eskizi orada, mıknatısla tutturulmuş, kenarı kahve lekeli. “Sadece hayal” yazısının üstüne Yusuf kalemle bir şey eklemiş: “Belki.”', 'kafe_fikir'],
      [N, 'Dört yüz elli bin. Kıdemin bunun yarısı bile değil. Ama arabuluculukta bir şey çıkarsa? Fırat’tan iş gelmezse? Ya da gelse ve sen yine de bir şey istersen, başka bir şey?'],
      [N, 'Kafenin saati yedi dakika geri. Yusuf hiçbir zaman düzeltmedi. “Burada kimse acele etmesin” diye. Şu an sana acele etme diyor gibi.']],
      ipucu: 'Bir peçeteye yazılan rakam bir sözleşme değil. Ama bir hayalin ilk taslağı olabilir.',
      choices: [
        { t: '“Ciddi misin? Rakamlara bakalım. Gerçekten bakalım.”', to: 'e6b', set: 'kafe_ilgi', guven: { yusuf: +1 }, adim: 'm5_yan.pecete' },
        { t: 'Gül. “Yusuf, ben Excel’ci biriyim, kahveci değil.”', to: 'e6b', set: 'kafe_gec', guven: { yusuf: -1 } },
        { t: '“Kafe değil. Food truck. Kira yok, tekerlek var.”', to: 'e6b', set: 'foodtruck', guven: { yusuf: +1 }, adim: 'm5_yan.pecete' }] },

    e6b: { set: 'kafe', on: ['eda', 'yusuf'], lines: [
      ['yusuf', 'Ciddiyim hocam. Bak, şimdi değil. Ama düşün. Ben bekliyorum. Dayım da bekliyor. İkisi farklı bekleme ama.', 'kafe_ilgi'],
      [N, 'Yusuf peçeteyi katlayıp cebine koyuyor. Sonra çıkarıp sana veriyor. “Sende dursun” diyor. Peçete artık bir belge.', 'kafe_ilgi'],
      [N, 'Yusuf gülüyor ama gözü peçetede. Peçeteyi çöpe atmıyor. Önlüğünün cebine koyuyor. “Excel’ci de kahve içer” diyor. “Ben yine de bekliyorum.”', 'kafe_gec'],
      ['yusuf', 'Food truck mı? Hocam! Kira yok. Tekerlek var. Plazaların önüne... Herkes karton bardakla kahve içiyor. Biz ince belli bardak veririz. Ters köşe!', 'foodtruck'],
      [N, 'Yusuf peçetenin arkasına bir kamyon çiziyor. Tekerlekleri yamuk. Ama üstünde kocaman harflerle bir isim: “SIFIRINCI KAT. Şimdi tekerlekli.”', 'foodtruck'],
      [N, 'Kapının çanı. Vanilya. Eda. Güneş gözlüğü yok bugün. Saçları dağınık, elinde iki telefon. Eda’nın iki telefonu var: biri iş, biri dedikodu.'],
      ['eda', 'Öğle arasında kaçtım. On beş dakikam var. Fırat’tan beni aradılar! Pınar diye biri. Senin için. Ben de... abarttım biraz. “Netra’nın en iyisi” dedim. “Makroyu o yazdı” dedim. Doğru ama.', 'ref_eda'],
      ['eda', 'Bir şey söyleyeceğim, kızma. Bugün Hakan’ın telefonu çaldı, hoparlörde değil ama kapısı açıktı. “Fırat” dedi. “Pınar Hanım, tabii” dedi. Sonra kapıyı kapattı. Sesi tatlıydı. Tatlıysa kötüdür.', 'ref_hakan'],
      ['eda', 'Ofis karışık. Sarp üç gündür sabah yedide geliyor. Hakan’la her gün kapalı kapı. Dün Sarp çıkarken ağlamıyordu ama ağlamış gibiydi. Bir şey var.'],
      ['eda', 'Bir de sana bir şey getirdim. Bordrodan. Q3 prim dökümü. Hayır, getirmedim. Gördüm sadece. Telefonla çekemedim, Burcu arkamdaydı. Ama gördüm. Hakan’ın primi senin yıllık maaşından fazla.', 'eda_bilir'],
      [N, 'Eda bunu tostunu bölmeden söylüyor. Eda ciddi bir şeyi tost bölmeden söylüyorsa, gerçekten ciddi.', 'eda_bilir'],
      [N, 'Eda Yusuf’a bakıyor, Yusuf Eda’ya. Bir an. İki kahve tutkunu arasında bir şey. Eda “bu çocuk kim” der gibi sana bakıyor. Yusuf da “bu abla kim” der gibi. İkisi de hiçbir şey söylemiyor.'],
      [N, 'Eda on beş dakikasını on iki dakikada bitirip kalkıyor. Kapıda dönüyor. “Bu arada” diyor. “Burcu’nun asistanı diyor ki hukuk senin için bir dosya açmış. Adı da “{ad}” değil, “Risk.” Hakan hiç gülmedi bugün.”'],
      [N, 'Risk. Altı yıl sonra bir dosya adı oldun. Eda gidiyor. Kapının çanı. Eda’nın vanilyası bir süre daha kafede kalıyor.']],
      next: 'g5masa' },

    // Mini oyun (sohbet): asansörde on dokuz kat; Deniz Pınar Hanım’ı oynuyor.
    g5sohbet: { set: 'sokak', lines: [
      [N, 'Asansörün kapısı kapanıyor. On dokuz kat. Telefonun titriyor. Deniz, özelden.']],
      ipucu: 'Deniz rol yapıyor ama soru gerçek. Asansörde verdiğin cevap, odada ağzından çıkacak olan.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz asansörde seni sınıyor. Cevap ver.', akis: [
        ['deniz', 'asansördesin di mi'],
        ['deniz', 'son prova. ben pınar hanımım. kırmızı gözlüğüm var'],
        ['deniz', 'hoş geldiniz. kahvemiz kötü. netra’dan neden ayrıldınız'],
        { secenek: [
          { t: 'Çıkarıldım. Yeniden yapılanma dendi. Yorum yapmam.', y: 1, cevap: [['deniz', 'kısa. temiz. pınar hanım olarak etkilendim'], ['deniz', 'nişanlın olarak da']] },
          { t: 'Yeni bir meydan okuma arıyordum.', y: 0, cevap: [['deniz', 'altı yıl sonra mı? pınar hanım kaşını kaldırdı'], ['deniz', 'ben de kaldırdım']] },
          { t: 'Kriz masasından ayrıldım, kriz benden ayrılmadı.', y: -1, cevap: [['deniz', 'bu ne ya'], ['deniz', 'bunu linkedin’e yaz. odada söyleme']] }] },
        ['deniz', 'ikinci soru. maaş beklentiniz nedir'],
        { secenek: [
          { t: 'Rakamı biliyorum. Söyleyeceğim.', y: 1, cevap: [['deniz', 'söyle. titreme. rakam titrerse adam düşürür']] },
          { t: 'Bilmiyorum. Orada karar veririm.', y: 0, cevap: [['deniz', 'orada karar verilmez. orada kalem oynar']] },
          { t: 'Kaç kat kaldı?', y: -1, cevap: [['deniz', 'kaçamak. pınar hanım bunu da not etti']] }] },
        ['deniz', 'kapı açılınca önce sağ ayak'],
        ['deniz', 'annen öyle dedi. ben demedim. ama bas']],
        sonucMetni: { iyi: 'Asansör on dokuzda duruyor. Cümle hazır, dilinin ucunda.', orta: 'Asansör duruyor. Cevapların yarısı cebinde, yarısı Deniz’in ekranında.', kotu: 'Asansör duruyor. Deniz üç ünlem atıyor. Kapı açılıyor.' } },
      choices: [
        { t: 'Deniz’le prova yaptın. Cümle hazır.', to: 'g5ara', sonuc: 'iyi', set: 'g5_prova', guven: { deniz: +1 }, adim: 'm5_is.prova' },
        { t: 'Prova kötü gitti. O cümle hâlâ kafanda.', to: 'g5ara', sonuc: 'kotu', set: 'g5_prova_kotu' },
        { t: 'Prova yarım kaldı.', to: 'g5ara' }] },

    // Mini oyun (ara): bekleme salonu boş; kırk dakika erken.
    g5ara: { set: 'ofis', lines: [
      [N, 'Asansör duruyor. Kapı açılıyor. Bekleme salonu bomboş. Kırk dakika erkencisin. Annenin “erken giden işi olur” lafı bacaklarına işlemiş.'],
      [N, 'Resepsiyondaki kız “birazdan” deyip kayboluyor. Beyaz koltuklar, camlı bir oda, saksılar. Kimse yok. Altı yıllık refleks: önce mekânı oku.']],
      ipucu: 'Bir şirketi broşürü değil, bekleme salonu anlatır. Camın arkasına da bak.',
      oyun: { tur: 'ara', soru: 'Salon boş. Kimse gelmeden etrafı oku.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Camın arkasında kel bir adam bir tabloyu kaydırıyor. Sarıyla boyanmış satırlar, aynı numara üst üste. Sonra ekranı kapatıyor.' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', t: 'Saksının yanında bir tabak kurabiye. Altında el yazısıyla bir not: “Adaylar için. Selim’e verme. P.”' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Plastik bir zeytin ağacı. Yaprağında toz var. Fırat da Netra kadar sulamıyor.' },
          { yer: 'kolon', ad: 'Beton kolon', bos: true, t: 'Kolonda bir afiş: “Hata yapmaktan korkma!” Altında küçücük harflerle: “Raporda değil ama.”' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karşıda Kristal Kule. Yirmi üçüncü kat. Buradan bakınca o kadar da yüksek değilmiş.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir kurabiye kırıntısı. Biri tabağa senden önce ulaşmış.' }],
        sonucMetni: { tamam: 'Koridordan topuk sesleri geliyor. Koltuğa oturup bacak bacak üstüne atıyorsun. Hiçbir şeye bakmamış biri gibi.', eksik: 'Bir kapı açılıyor. Sen saksının başında, eğilmiş, bir şey kokluyorsun.' } },
      choices: [
        { t: 'Salonu okudun. Camın arkasındaki tabloyu gördün.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_tablo', adim: 'm5_is.salon' },
        { t: 'Resepsiyondaki kız seni saksının başında yakaladı.', to: 'g5ara_kotu', set: 'g5_kurabiye' }] },

    g5ara_iyi: { set: 'ofis', lines: [
      [N, 'Aynı numara üst üste. Sarı satırlar. Kel adamın ekranı aklına takılıyor, bir şarkının nakaratı gibi.'],
      [N, 'Bir kurabiye alıyorsun. Notu okuduktan sonra bir tane daha. Selim’e kalmasın diye.']],
      next: 'e1b' },

    g5ara_kotu: { set: 'ofis', lines: [
      [N, 'Resepsiyondaki kız kapıda duruyor. Sen saksının başında, eğilmiş, bir tabak kurabiyeyi kokluyorsun.'],
      [N, '“Onlar adaylar için” diyor. “Siz adaysınız. Alın.” Bir tane alıyorsun. Kız gülerek içeri giriyor. Birine anlatacağı belli.']],
      next: 'e1b' },

    // Eda telefonunu almaya geri döner; tezgâhtaki ikinci peçeteyi görür. Üç kişilik, karışık konuşma.
    g5masa: { set: 'kafe', on: ['eda', 'yusuf'], lines: [
      [N, 'Kapının çanı. Yine. Eda geri gelmiş, nefes nefese. “Telefon” diyor. “Mavi kılıflı. İş telefonu. Gerçek hayatım ötekinde.”'],
      ['yusuf', 'Tezgâhtaydı abla. Al. Bir de vanilya şurubu bitiyordu, size bir şişe ayırdım. Arkada duruyor.'],
      ['eda', 'Abla mı? Ben otuz bir yaşındayım. Bana mı ayırdın? Bir şişe? Benim için?'],
      ['yusuf', 'Vanilyalı içen tek müşterisiniz. Başkası içse ayırmazdım.'],
      [N, 'Eda telefonu alıyor ama gitmiyor. Gözü tezgâhta. Yusuf rakamları ikinci bir peçeteye temize çekmiş, başına kocaman yazmış: “ORTAK?”'],
      ['eda', 'Bu ne? Ortak mı? Siz ikiniz? Kafe mi açıyorsunuz? Bana söylemeden?'],
      ['yusuf', 'Daha peçete aşamasındayız abla. Pardon. Eda Hanım.'],
      ['eda', 'Eda yeter. Peçete aşaması en tehlikeli aşamadır. Kuzenim bir peçeteyle dönerci açtı, iki yılda üç kere battı.'],
      [N, 'Yusuf’un kulakları kızarıyor. Eda peçeteyi alıp okuyor. Finansçı bakışı. Dudakları kıpırdıyor, kafasından bölme yapıyor.'],
      ['eda', 'Kira altmış bin? Aylık mı? Aylık. Yusuf, bu kira değil, fidye.'],
      ['yusuf', 'Dayım öyle yazdı. Dayım her şeyi biraz büyük yazar. Bıyığını da öyle bırakır.'],
      [N, 'Eda telefonuna bakıyor. On beş dakikası çoktan bitti. Ama ayakları kapıya gitmiyor. Peçeteye gidiyor.']],
      tepki: [
        { satir: 2, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Otuz bir yaş genç sayılır.' }, { t: '(kaş kaldır)', y: 0 }, { t: 'Abla işte.', y: -1, ifade: 'kizgin', cevap: 'Sen de mi? Sen de mi?' }] },
        { satir: 9, secenekler: [{ t: 'Fidye, aynen.', y: 1, ifade: 'gulumse', cevap: 'Bak, o da diyor. Altı yıl rakama baktı bu.' }, { t: '(peçeteye bak)', y: 0 }, { t: 'Abartma.', y: -1, cevap: 'Abartmıyorum. Bölüyorum.' }] }],
      ipucu: 'Eda’yı bir işin içine katmak onu sana bağlar. Dışında tutmak onu korur. Konuyu değiştirmek ise Eda’da hiç işlemez.',
      choices: [
        { t: '“Eda, finans senden. Dört yüz elli bini bir böl bakalım.”', to: 'g5masa2', set: 'g5_eda_finans', guven: { eda: +1 }, adim: 'm5_yan.eda' },
        { t: '“Daha peçete, Eda. Kimseye söyleme. Ofiste hiç.”', to: 'g5masa2', set: 'g5_pecete_sir' },
        { t: '“Telefonun çalıyor bu arada.” Çalmıyor.', to: 'g5masa2', set: 'g5_konu' }] },

    g5masa2: { set: 'kafe', on: ['eda', 'yusuf'], lines: [
      ['eda', 'Bölüyorum. Dört yüz elli bölü üç. Ben de varmışım gibi bölüyorum, yanlış anlama. Yüz elli. Benim kıdemim tutmaz. Ama tutabilir.', 'g5_eda_finans'],
      ['yusuf', 'Siz de mi? Abla, pardon, Eda. Üç kişi olursak dayım bayılır.', 'g5_eda_finans'],
      ['eda', 'Söylemem. Ofiste kimseye. Ama Seda’ya söylerim. Seda ofis sayılmaz, Seda bir haber ajansı.', 'g5_pecete_sir'],
      ['yusuf', 'Seda kim?', 'g5_pecete_sir'],
      ['eda', 'Çalmıyor. Bana bunu yapma. Altı yıl toplantılarda bunu yaptın.', 'g5_konu'],
      ['yusuf', 'Hocam, yakalandın.', 'g5_konu'],
      [N, 'Eda bu sefer gerçekten gidiyor. Kapıda dönüp önce Yusuf’a, sonra sana bakıyor. “Vanilya şişesi” diyor. “Bekliyor, değil mi?” Yusuf başını sallıyor.'],
      [N, 'Kapının çanı. Yusuf peçeteyi katlayıp önlüğünün cebine koyuyor. Sonra cebinin üstüne bir kere vuruyor. Yerinde mi diye.']],
      next: 'e7' },

    e7: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Öğleden sonra üç. Telefon çalıyor. Nermin Hanım. Arkada bir daktilo sesi gibi bir şey, aslında eski bir klavye. Nane şekerinin çatırtısı telefondan bile duyuluyor.'],
      [N, 'Kafenin arka köşesine geçiyorsun. Yusuf radyonun sesini kısıyor. Bu kafede biri avukatla konuşunca radyo kısılır. Yusuf bunu kimseden öğrenmedi.'],
      ['nermin', 'Arabulucuya başvurdum. Bugün. Son gün 2 Aralık’tı, erken davrandık. Netra’ya tebligat gidecek. İlk toplantı muhtemelen iki hafta sonra. Çağlayan’da.'],
      [N, 'Çağlayan. Adliye. Arabulucu. Kelimeler artık gerçek. İki hafta önce Boğaziçi odasında bir peçete vardı. Şimdi bir dosya var.'],
      ['nermin', 'Kaydı dinledim. Yirmi dört dakika. Adamın sesi radyocu gibi, hoş. Ama söylediği şey hoş değil. “Büyütürsen ben de büyütürüm.” Bunu arabulucu masasında oynatmayız. Ama karşı tarafın avukatı bunun var olduğunu bilirse...', 'delil_kayit'],
      [N, 'Nermin Hanım nane şekerini dişlerinin arasında çatırdatıyor. Cümleyi bitirmiyor. Bitirmeye gerek yok.', 'delil_kayit'],
      ['nermin', 'Elimizde fesih yazısı var. İlan var. Bu ikisi yeter mi? İşe iade için belki. Ama karşı taraf sert gelecek. Daha fazlası lazım. Neden seni? Bunun cevabı lazım.', 'delil_ilan'],
      ['nermin', 'Elimizde fesih yazısı var. Bir de senin sözün. Söz, kâğıdın yanında hafif kalır. İlanı bulmalıyız. Silinmeden.', '!delil_ilan'],
      [N, 'Nermin Hanım bir an susuyor. Telefonda bir çakmak sesi. Sonra bir küfür, yumuşak, kendine. “Yedi yıl” diyor. “Hâlâ çakmak taşıyorum. Yakmıyorum ama taşıyorum.” Avukatlar da bazı şeyleri bırakamaz.'],
      ['nermin', 'Bir de cumartesi notunu okudum. Saat saat. Arabulucuya onu okuyacağım, kendi ağzımdan.', 'g4_not_tam'],
      ['nermin', 'Bir de “VAPUR soru işareti” başlıklı notunu okudum. Üç kere. Üçüncüde anladım. Bir daha sırasıyla yaz.', 'g4_not_karisik'],
      ['nermin', 'Dosyaya “H.” diye bir sayfa açtım. Kayıtsız numara. Kimin olduğunu biliyoruz. Bilmemiz yetmiyor, göstermemiz lazım.', 'm4_vapur'],
      ['nermin', 'Bir de şunu bil. Arabuluculukta karşı taraf genelde önce düşük bir teklif yapar. Sonra yükseltir. Sonra “son teklif” der. Son teklif hiçbir zaman son değildir. Ta ki gerçekten son olana kadar.'],
      ['nermin', 'Şimdi sana bir şey soracağım ve dürüst cevap ver. Arabulucu masasına oturduğumuzda, ne istiyorsun? Ben masada senin ne istediğini bilmezsem, karşı taraf bilir. Onlar sana ne istediğini söyler.'],
      [N, 'Pencerenin kenarındaki sardunya. Geçen hafta kurumuştu. Bugün bir yaprak çıkarmış. Yeşil, minicik. Nermin Hanım sulamış demek.']],
      ipucu: 'Masada ne istediğini söylemek, masadan ne alacağını belirlemez. Ama masadan nasıl kalkacağını belirler.',
      choices: [
        { t: '“Para. Kıdem, ihbar, işe iade tazminatı. Hepsi. Kuruşu kuruşuna.”', to: 'e8', set: 'para_iste' },
        { t: '“Geri dönmek. İnadına. O masaya oturmak.”', to: 'e8', set: 'geri_don' },
        { t: '“Hakan’ın yaptığının ortaya çıkması. Parayı sonra konuşuruz.”', to: 'e8', set: 'ortaya_cikar' }] },

    e8: { set: 'ev', on: ['anne', 'deniz'], lines: [
      ['nermin', 'Para. Güzel. Net. Para istediğini bilen müvekkili severim. Masada en çok onlar kazanır, çünkü neyi bırakacaklarını bilirler.', 'para_iste'],
      ['nermin', 'Geri dönmek mi? O adamın yanına? Hmm. İşe iade kararı çıkarsa dönebilirsin. Ama dönersen her gün o koridorda yürüyeceksin. İnat, uzun bir koridor.', 'geri_don'],
      ['nermin', 'Ortaya çıkması. İşte bu tehlikeli. Arabulucu bir mahkeme değil. Bir usulsüzlüğü ortaya çıkarmaz. Ama şirketin içinde bir yer bunu duymak isteyebilir. Ana şirket mesela. Hollandalılar çok sevmez böyle şeyleri.', 'ortaya_cikar'],
      [N, 'Akşam. Ev. Annen mutfakta. Bu sefer sarma. Sarma sarmak annenin düşünme biçimi. Bir sarma, bir düşünce. Masada altmış sarma var.'],
      [N, 'Teyzen göz kontrolünden dönmüş. Gözleri iyiymiş. Doktor “kırk yaş gözü” demiş, teyzen hâlâ gülümsüyor. Salonda televizyonu açmış, sesini yükseltmiş. Annen ona hiçbir şey söylememiş. Annen sırları sarma gibi sarar.', 'anne_itiraf5'],
      [N, 'Teyzen göz kontrolünden dönmüş. Gözleri iyiymiş. Yemekte sana üç kere “şirket nasıl” diye soruyor. Üçünde de “iyi” diyorsun. Teyzenin gözleri kırk yaş gözü ama yalanı yirmi yaş gözüyle görür.', 'anne_yalan5'],
      [N, 'Deniz annenin yanında, sarma sarmayı öğrenmeye çalışıyor. Deniz’in sarmaları yamuk. Annen her birini açıp yeniden sarıyor ama Deniz’e “çok güzel” diyor. Annenin sevgisi de bir sarma gibi: içi düzeltilmiş, dışı övülmüş.'],
      [N, 'Annen sofrada Deniz’e düğünü soruyor. Deniz bir an sana bakıyor. Sonra “Haziran on dört” diyor, gülümseyerek. “Değişmedi.” Annen ellerini çırpıyor. Teyzen olsa zılgıt çekerdi.', 'dugun_ayni'],
      [N, 'Annen sofrada Deniz’e düğünü soruyor. Deniz “bir yıl erteledik” diyor, yumuşak. Annen çatalını bırakıyor. “Hayırlısı” diyor. Sonra bir sarma daha koyuyor Deniz’in tabağına. Erteleme, bir sarma fazlasına mal oldu.', 'dugun_ertele'],
      [N, 'Annen sofrada Deniz’e düğünü soruyor. Deniz “balkonda” diyor. “Küçük. Bizim balkonda.” Annen önce anlamıyor. Sonra anlıyor. Sonra “balkon da güzel” diyor. Annen balkonları sever. Çamaşır asmak için.', 'dugun_kucuk'],
      [N, 'Deniz annenin elindeki sarmaya bakıyor ve bir an kendi annesini düşünüyor. Gönül Hanım’ın kırk bini. Annelerin bütçe tablosunda bir satırı hep çocuklarına ayrılır. O satır hiç kırmızıya boyanmaz.'],
      [N, 'Yemekten sonra annen seni yatak odasına çağırıyor. Kapıyı kapatıyor. Valizinin içinden kırmızı kadife bir kese çıkarıyor. İçinde iki bilezik. Altın. Ağır. Burgu.'],
      ['anne', 'Bunları al. Düğünümde takılmıştı. Otuz beş yıl kolumda durdu. Bir kere bozdurmadım. Baban fabrikadan çıkarken bile bozdurmadım.'],
      ['anne', 'Şimdi bozdur. Kart borcunu kapat. Kirayı öde. Ne lazımsa. Ben bir şey demiyorum, sadece söylüyorum. Annenin bileziği evladının zor gününde bozulur. Bunun için takılır zaten.'],
      [N, 'Annen bilezikleri avucuna koyuyor. Ağırlar. Soğuklar. Otuz beş yılın ağırlığı. Bir fabrika işçisinin, bir öğretmenin değil, bir annenin otuz beş yıllık ağırlığı.'],
      [N, 'Annen hâlâ sabahki “işe gidiyorum” yalanını düşünüyor. Ama bilezikleri yine de getirmiş. Annen bir şey bilmeden de bilir. Annenin bilgisi kayıt dışıdır.', 'anne_yalan5'],
      [N, 'Kart borcu. Kira. Cevdet Bey’in kâğıdı. Bir de Yusuf’un peçetesi. Bu iki bilezik hepsinin bir kısmını kapatır. Ya da hiçbirini. Bilezik bir para değil. Bir söz.']],
      ipucu: 'Bir annenin bileziğini almak bir borçtur. Almamak da bir borç. İkisi farklı yerde ödenir.',
      choices: [
        { t: 'Al. Sarıl. “Sağ ol anne. Geri vereceğim.”', to: 'e9', set: 'bilezik_al', guven: { anne: +1 } },
        { t: '“Anne, olmaz. Bunlar senin. Ben hallederim.”', to: 'e9', set: 'bilezik_ret', guven: { anne: -1 } },
        { t: '“Borç olarak alıyorum. Yazalım. Faiziyle geri vereceğim.”', to: 'e9', set: 'bilezik_borc' }] },

    e9: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annene sarılıyorsun. Annen sırtını sıvazlıyor. Üç kere. Çocukken uyuturken yaptığı gibi. “Geri verme” diyor. “Torununa takarsın.”', 'bilezik_al'],
      [N, 'Annen bilezikleri geri alıyor. Keseye koyuyor. Bir şey demiyor. Ama keseyi valize koyarken eli bir an keseyi bırakmıyor. Annen kırılmadı. Annen gururlandı ve kırıldı. Aynı anda.', 'bilezik_ret'],
      [N, 'Annen gülüyor. “Faiziyle” diyor. “Bankacı mısın?” Sonra bir kâğıda yazıyor: “İki bilezik. Borç. {ad}.” Altına bir tarih atıyor. Kâğıdı keseye koyuyor. Annen bu kâğıdı hiçbir zaman açmayacak.', 'bilezik_borc'],
      [N, 'Deniz mutfağa geliyor, kapıda duruyor. Annenin sesinden her şeyi duymuş, belli. Bir şey demiyor. Sadece sana bir bardak su veriyor ve omzuna bir kere dokunup yatmaya gidiyor. Bazen bir bardak su, bu evde bütün bir uzun konuşmadır aslında.'],
      [N, 'Gece. Annen salonda yer yatağında. Deniz yatak odasında uyuyor. Sen mutfakta, buzdolabının ışığında, kalan sarmalardan birini yiyorsun. Soğuk sarma, gece yarısının en dürüst ve en sessiz yemeği.'],
      [N, 'Annenin valizinin fermuarı açık. İçinde bir kavanoz daha var. Tarhana değil. Biber salçası. Annen bir valize üç kavanoz sığdırır, iki kıyafet. Öncelikleri bellidir.'],
      [N, 'Telefonda e-Devlet. İŞKUR. Başvurun onaylanmış. İlk ödeme önümüzdeki hafta. Ekranda bir rakam. Kira değil. Ama bir sarmanın, bir tarhananın, bir metrobüs kartının parası.', 'iskur'],
      [N, 'Telefonda banka. Asgari ödenmiş ama faiz işliyor. Ekranda bir rakam. Her gün biraz daha büyük. Bilezikler bu rakamın karşısında, valizde, kırmızı kadife bir kesenin içinde uyuyor.', 'asgari'],
      [N, 'Telefon titriyor. Pınar Hanım’dan bir mail. “Görüşmemiz için teşekkür ederiz. Süreci önümüzdeki hafta değerlendireceğiz.” Standart. Ama altında el yazısı gibi bir satır: “Vaka çalışması için ayrıca tebrikler. P.”'],
      [N, 'Bir bildirim daha. Ece: “Pınar Hanım çok memnun kalmış!! Ama referans süreci biraz uzayabilir 🙈” Maymun. Gözleri kapalı. Referans süreci. Hakan Bey.'],
      [N, 'Bir mesaj daha. WhatsApp. Bu sefer kayıtlı numara. Sarp.'],
      [N, '“{ad}, kusura bakma bu saatte. Konuşabilir miyiz? Yüz yüze. Ofiste değil. Hakan Bey beni de sıkıştırıyor. Kasım kapanışında bir şey istiyor. Ben yapamam. Ne yapacağımı bilmiyorum.”'],
      [N, 'Kasım kapanışı. Mali yıl otuz Kasım’da kapanır. Yıllık prim o rakamdan hesaplanır. Hakan Bey yılın son kapanışında bir şey istiyor. Sarp yapamıyor. Sarp sana yazıyor.'],
      [N, 'Altında bir mesaj daha: “Sana olanlar için özür dilerim. Biliyordum. Bir hafta önceden. Söylemedim. Kusura bakma.” Sarp bu mesajı yazmak için kaç gece bekledi? İki hafta.'],
      [N, 'Sarp. Kravatlı Sarp. Ergonomik sandalyeli Sarp. Tuvalette ağlayan Sarp. Şimdi saat on biri on dört geçe sana yazıyor. Yine o saat. 22.14’ü bir dakika geçmiş gibi. Bu şehirde herkesin itirafı gece on bire yakın gelir.'],
      [N, 'Buzdolabının ışığı sönüyor. Kapıyı açık unutmuşsun. Bip bip bip. Annen salondan sesleniyor: “Kapat şunu, elektrik!” Annenin uykusu bile tasarruf yapar.']],
      son: true,
      gelecek: 'Gelecek bölüm: Sarp’ın İtirafı. Sarp Sıfırıncı Kat’a geliyor, kravatsız. Telefonunda bir tablo var. Eda’nın dedikodusu Sarp’tan önce geliyor. Vapurda Deniz’le bir akşam. Ve Cevdet Bey kapıda, elinde noterden bir zarf.' }
  }
};
