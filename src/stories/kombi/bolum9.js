import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 9: "Hakem Heyeti"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: resmi_daire (Beyoğlu Tüketici Hakem Heyeti), sokak (heyetin önü), apartman (akşam, Nadir Bey'in gelişi).
// KARAKTERLER: ceren, kaan, yigit, arda, selin, nadir, bulent.
// Okunan önceki bayraklar: maske_cikar / maske_avukat / maske_kapat, kitap_evet, ara_kulis / ara_ceren / ara_cik, anne_soyle,
//   delil_defter, delil_kayit, delil_sikayet, delil_fatura, hatice_cek, dukkan_ozur, sabah_itiraf, defter_once.
// Akış: resmi_daire (koridor, kapı) → resmi_daire (Bülent Abi’nin tanıklığı, kanıt zinciri) → koridor (Kaan’ın fotokopileri)
//   → sokak (İstiklal) → kafe (köşedeki kahveci, zafer çayı) → apartman/gece (Nadir Bey, Arda’nın zarfı).
// Bu bölümün bayrakları:
//   heyet_isim / heyet_tanik / heyet_disari        heyetin kapısında
//   kanit_kayit / kanit_sikayet / kanit_defter / kanit_hatice / kanit_soz   ilk sunulan kanıt
//   kaan_affet / kaan_yuz / kaan_birak             Kaan Bey çökünce
//   nadir_kombi / nadir_gazeteci                   Nadir Bey Antalya'dan gelince

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'resmi_daire', bolum: 'Bölüm 9 · Hakem Heyeti', on: ['ceren', 'yigit'], lines: [
      [N, 'Saat ona on var. Beyoğlu. Eski bir hanın üçüncü katı. Tüketici Hakem Heyeti. Bir koridor, plastik sandalyeler, bir kapı, kapının üstünde bir kâğıt: “Başvuru No: 2026/1147. Davacı: IsıPlus Isıtma Sistemleri A.Ş. Davalı: Usta Kemal Isı, Ceren K.”'],
      [N, 'Koridorda Ceren. İlk defa tulumsuz görüyorsun onu. Lacivert bir pantolon, beyaz bir gömlek, babasının ceketi, büyük, kolları uzun. Saçları taranmış. Elinde deri kapaklı bir defter. Yanında Avukat Nur Hanım, dosyalarla. Yiğit bir köşede, bereli, telefonuyla, ama ekrana bakmıyor.'],
      [N, 'Koridorun öbür ucunda Kaan Bey. Takım elbise, turuncu kravat, beyaz dişler. Yanında iki avukat, deri çantalarla. Kaan Bey Ceren’i görünce gülümsüyor. Sonra seni görüyor. Gülümsemesi bir derece değişiyor. Seni tanıyor. Gaz gecesinden. Karın içinden.'],
      [N, 'Koridorun duvarında bir pano. “Sırada bekleyen dosyalar.” Bir çamaşır makinesi, bir buzdolabı, bir düğün salonu, bir de sizinki. Kombiler yalnız değil.'],
      [N, 'Telefonun titriyor. Annen’den bir mesaj: “Bugün o kızın günü değil mi? Dua ettim. Kombiye de ettim.” Altında bir fesleğen fotoğrafı.'],
      [N, 'Kapı açılıyor. Bir görevli. “2026/1147. Taraflar içeri.” Ceren içeri giriyor, Nur Hanım’la. Yiğit arkasından. Kaan Bey ve avukatları. Kapı aralık kalıyor. Görevli sana bakıyor.'],
      [N, 'Görevli soruyor: tanık mısınız? İzleyici mi? İçeri adınla girebilirsin. KiraciGunlugu olarak. Ya da sadece gaz gecesinin tanığı olarak, kendi adınla, hesaptan hiç bahsetmeden. Ya da koridorda kalırsın, kapı aralık, her şeyi duyarak.', 'maske_cikar'],
      [N, 'Görevli soruyor: tanık mısınız? İzleyici mi? Dün gece bir metin yazdın ya da yazmadın. Maskeyi kaldırmayacaktın. Ama içeride Ceren var. İçeri girersen bir tanık olarak adın kayda geçer. Ya da koridorda kalırsın.', 'maske_avukat'],
      [N, 'Görevli soruyor: tanık mısınız? İzleyici mi? Hesap kapalı artık. Ama Kaan Bey onun sahibini istiyor hâlâ. İçeri girersen, adınla girersin.', 'maske_kapat']],
      ipucu: 'Bir kapı. İçeri nasıl girdiğin, ya da girip girmediğin, bu hikâyenin en ağır kararı olabilir.',
      choices: [
        { t: '“Tanığım. Ve @KiraciGunlugu’nun sahibiyim. Adım bu.” İçeri gir.', to: 'i0b', set: 'heyet_isim', guven: { ceren: +2, yigit: +1, hesap: +1 } },
        { t: '“Gaz gecesinin tanığıyım.” Sadece bu. İçeri gir.', to: 'i0b', set: 'heyet_tanik', guven: { ceren: +1 } },
        { t: '“İzleyiciyim.” Koridorda kal. Kapı aralık.', to: 'i0b', set: 'heyet_disari', guven: { ceren: -2 } }] },

    i0b: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Görevli kâğıda yazıyor. Adını. Sonra duruyor. “KiraciGunlugu mu?” diyor. Gözlerini kaldırıyor. “Ötzi tweet’ini yazan?” Başını sallıyorsun. Görevli kalemi bırakıyor. Gülmemeye çalışıyor. “Buyurun” diyor. Kapıyı tamamen açıyor.', 'heyet_isim'],
      [N, 'İçeri giriyorsun. Kaan Bey’in avukatlarından biri ayağa kalkıyor, sonra oturuyor. Kaan Bey’in gülümsemesi yerinde ama gözleri değil. Ceren sana dönüyor. Bir şey söylemiyor. Sadece başını sallıyor, bir kere. Yiğit köşede, serçe parmağını kaldırıyor.', 'heyet_isim'],
      [N, 'Görevli adını yazıyor. Tanık. İçeri giriyorsun. Ceren seni görünce bir an gözlerini kapatıyor. Rahatlıyor. Kaan Bey seni süzüyor. Tanık. Sadece tanık mı? Bir şey biliyor gibi. Ya da biliyormuş gibi yapıyor.', 'heyet_tanik'],
      [N, 'Koridorda kalıyorsun. Plastik sandalye. Kapı aralık. Ceren içeride, sırtı kapıya dönük. Bir kere dönüp bakıyor, kapıya, seni görüyor. Sonra önüne dönüyor. Bir şey söylemiyor. Yiğit kapıya en yakın sandalyede. Sana bakıyor. Bakmıyor.', 'heyet_disari'],
      [N, 'Masada üç hakem. Ortada bir kadın, ellilerinde, gözlüklü, bir dosya. Heyet başkanı. Okuyor: IsıPlus’ın başvurusu. Gaz kaçağı. Yetkisiz müdahale. Otuz tüketici şikâyeti. Talep: Usta Kemal Isı’nın faaliyetinin durdurulması, tazminat.'],
      [N, 'Kaan Bey’in avukatı konuşuyor. Akıcı, ezberlenmiş. Bağımsız ustalar, sertifikasız işçilik, kamu güvenliği. Bir de: “Bu süreçte bir sosyal medya hesabı müvekkilime karşı karalama kampanyası yürütmüştür.”'],
      [N, 'Sonra söz Nur Hanım’da. Nur Hanım ayağa kalkıyor. Masaya bakıyor. Sonra sana. “Sayın başkan” diyor. “Size bir şey göstermek istiyoruz. Ama önce hangisinden başlayacağımızı tanığımız bilir. O gece oradaydı.”', '!heyet_disari'],
      [N, 'Sonra söz Nur Hanım’da. Nur Hanım ayağa kalkıyor. Masaya bakıyor. Kapıya bakıyor, koridora. Sana. Sonra önündeki dosyaya. Kendisi seçecek, sensiz.', 'heyet_disari']],
      next: 'i0c' },

    i0c: { set: 'resmi_daire', on: ['kaan'], lines: [
      [N, 'Ara. Heyet on dakikalık bir ara veriyor. Koridor. Kaan Bey pencerenin önünde, telefonuyla. Seni görünce telefonu cebine koyuyor. Yanına geliyor. Avukatları yok yanında.'],
      ['kaan', 'Bir dakikanızı alabilir miyim? Kayıt cihazınızı kapatın lütfen. Ben de kapattım. Bakın.'],
      [N, 'Telefonunu gösteriyor. Ekran kapalı. Kaan Bey pencereye dönüyor. Beyoğlu’nun çatıları. Bir süre konuşmuyor. Sonra konuşuyor, alçak, bir satış sunumunun sesi değil.'],
      ['kaan', 'Bu ustanın babası benim ustamdı. Üç yıl. Bunu bilmiyorsunuz belki. Ya da defterden öğrendiniz. Ben o dükkânda boru anahtarı tutmayı öğrendim. Sonra büyük bir şirket bana büyük bir maaş dedi. Gittim.'],
      ['kaan', 'Size bir teklif. Bu dosyadan çekilin. Tanıklığınızı geri alın. Ben de hesabınıza açtığımız davayı geri çekerim. Adınız hiçbir yerde çıkmaz. Kimse bilmez. Herkes kazanır.'],
      [N, 'Kaan Bey sana bakıyor. Beyaz dişler değil bu sefer. Yorgun bir yüz. Kırk beş yaşında bir adam, yirmi yaşındaki bir çırağın gölgesinde.'],
      [N, 'Bir şey söylemiyorsun. Kaan Bey başını sallıyor. “Biliyordum” diyor. “Ustam da hep susardı. Susan insanlardan korkarım ben. Bir şey söylemezler, sonra bir defter çıkar.” Heyetin kapısı açılıyor. Görevli “2026/1147” diye sesleniyor. Kaan Bey içeri yürüyor. Kapıda bir an duruyor, dönmeden: “Ustanın kızı çok benziyor ona. Ellerine baktım. Aynı eller.”']],
      next: 'i0d' },

    i0d: { set: 'resmi_daire', on: ['bulent', 'ceren', 'kaan'], tepki: [{ satir: 3, secenekler: [{ t: 'Anlat Bülent Abi!', y: 1, ifade: 'kahkaha', cevap: 'Anlatıyorum işte!' }, { t: '(yüzünü kapat)', y: 0 }, { t: 'Abi, konuya dön.', y: -1, cevap: 'Konu bu zaten!' }] }], lines: [
      [N, 'Heyet yeniden toplanıyor. Başkan dosyaya bakıyor. “Davalı tarafın bir tanığı daha var. Bülent Bey. Apartman yöneticisi.”'],
      [N, 'Kapı açılıyor. Bülent Abi. Ceketi var, kravatı yok. Kravatın yerine boynunda bir atkı. Elinde bir naylon poşet. Poşetin içinde bir anakart.'],
      [N, 'Bülent Abi tanık sandalyesine oturuyor. Poşeti masaya koyuyor. Mikrofona çok yakın eğiliyor. Mikrofon cızırdıyor.'],
      ['bulent', 'Sayın başkan. O gece gaz kokusunu ilk ben aldım. Bunu da yazın. Kokuyu hep ilk ben alırım. Doğalgaz şirketi...'],
      [N, 'Başkan gözlüğünün üstünden bakıyor. “Bülent Bey, o gece ne gördünüz?”'],
      ['bulent', 'Benim mutfağım. Turuncu tulumlular yeni kombiyi taktı. Ben başlarında durdum. Rakoru yarım tur sıktılar, “tamam” dediler. Contayı unuttular. Gece Ceren Usta geldi, iki tur sıktı, conta taktı. Koku durdu. Ben gördüm. Bir de bu anakart. Eski kombimin. On dört bin dediler, söktüler. Sağlam.'],
      [N, 'Odada bir sessizlik. Kaan Bey’in avukatı not alıyor. Kaan Bey poşete bakıyor. Anakarta.'],
      [N, 'Bülent Abi kalkarken bir şey daha söylüyor, mikrofona, alçak sesle. “Doğalgaz şirketini yazmayın. Onu ayrı bir dosyada anlatırım.” Başkan gülümsemesini dosyanın arkasına saklıyor.']],
      next: 'i1' },
    i1: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Masada her şey olabilir. Ya da bir kısmı. Bir haftada ne topladıysan.'],
      [N, 'Bir ses kaydı. Kar gecesi. Kaan Bey telefonda: “Raporda müşteri müdahalesi yaz.”', 'delil_kayit'],
      [N, 'Otuz şikâyetin yirmi sekizi tek bir IP adresinden: IsıPlus Beyoğlu bayisinin misafir ağı.', 'delil_sikayet'],
      [N, 'Bir defter. Kemal Usta’nın. Yirmi üç adres. “Sağlamdı. Sattılar.”', 'delil_defter'],
      [N, 'Bir anakart, Bülent Abi’nin, sapasağlam. Bir fatura, on dört bin lira.', 'delil_fatura'],
      [N, 'Bir kayıt. Doksan bir yaşında bir teyze: “Kaydet evladım. Kemal için.”', 'hatice_cek'],
      [N, 'Bir de kendi sözün. Oradaydın. Rakoru gördün ya da gördüğünü duydun.'],
      [N, 'Heyet başkanı bekliyor. Kaan Bey bekliyor. Ceren babasının defterini iki eliyle tutuyor.']],
      ipucu: 'Bir hakem heyeti bir zincir ister. İlk halkayı sen seçiyorsun. Hangisi en sağlamsa, öbürleri onun ardından gelir.',
      choices: [
        { t: 'Ses kaydını çal. Kaan Bey’in kendi sesi.', to: 'i1r', set: 'kanit_kayit', if: 'delil_kayit' },
        { t: 'IP raporunu uzat. Otuz şikâyet, bir misafir ağı.', to: 'i1r', set: 'kanit_sikayet', if: 'delil_sikayet' },
        { t: 'Ceren’e dön: “Defteri aç. Babanın sesi.”', to: 'i1r', set: 'kanit_defter', if: 'delil_defter' },
        { t: 'Hatice Teyze’nin kaydını çal.', to: 'i1r', set: 'kanit_hatice', if: 'hatice_cek' },
        { t: 'Ayağa kalk, anlat. Kar gecesini, rakoru, etiketi. Kendi sözünle.', to: 'i1r', set: 'kanit_soz' }] },

    i1r: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Kaydı çalıyorsun. Kırk iki saniye. Heyet odası sessiz. Kaan Bey’in sesi, kar gecesi, telefonda: “Raporda müşteri müdahalesi yaz. Bağımsız usta girmiş, ona yükleriz. Hedefimiz bu ay kırk değişim.” Kaan Bey’in avukatlarından biri gözlerini kapatıyor.', 'kanit_kayit'],
      [N, 'Raporu uzatıyorsun. Heyet başkanı okuyor. IP adresi. Misafir ağı. Bayinin adı. Başkan Kaan Bey’e bakıyor. “Müşterileriniz bayide mi şikâyet yazıyor?” diyor. “Otuz tanesi, bir haftada, aynı ağdan, gece ikide?”', 'kanit_sikayet'],
      [N, 'Ceren defteri açıyor. 2009. Kırmızı kalem. Okuyor, yüksek sesle, sesi titreyerek. “IsıPlus. Kaan. Sıraselviler 42, Hatice Hanım. Kombi sağlam. Anakart bitti dediler.” Sayfaları çeviriyor. Yirmi üç adres. Her birinde aynı not. Heyet dinliyor.', 'kanit_defter'],
      [N, 'Hatice Teyze’nin kaydını çalıyorsun. Doksan bir yaşında bir ses, odayı dolduruyor. “On beş yıl önce bir genç geldi, takım elbiseli. Kombiniz bitti dedi. Kemal’i aradım. Kemal geldi, sağlam dedi.” Kaan Bey kıpırdıyor. Hatice Teyze’nin adını duyunca.', 'kanit_hatice'],
      [N, 'Ayağa kalkıyorsun. Anlatıyorsun. Kar. Gece yarısı. Merdiven. Bir rakor, yarım tur. Bir conta yok. Bir etiket: “Montaj kontrol: Kaan K.” Sesin titremiyor. İki yıldır dört yüz bin kişiye yazdın. İlk defa yüksek sesle, bir odada, birkaç kişiye konuşuyorsun.', 'kanit_soz']],
      route: [['delil_kayit', 'i2g'], ['delil_sikayet', 'i1r2'], ['', 'i2z']] },

    i1r2: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Kaan Bey’in avukatı itiraz ediyor. “Bir IP adresi bir kişiyi göstermez.” Ama başkan bir şey daha istiyor. Bir örüntü. Bir geçmiş. Bir firmanın bunu ilk defa yapmadığını gösteren bir şey.']],
      route: [['delil_defter', 'i2g'], ['delil_fatura', 'i2g'], ['hatice_cek', 'i2g'], ['', 'i2z']] },

    i2g: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Bir şey değişiyor odada. Bir zincir kuruluyor. Bir kayıt ya da bir IP adresi, bir defter, bir anakart, bir teyze. Halka halka. Kaan Bey’in avukatları birbirine bakıyor. Biri notlarını kapatıyor.'],
      [N, 'Ceren defterin arasından bir şey çıkarıyor. Bir fotoğraf. Eski, renkli. Dükkânın önü. Genç bir Kemal Usta. Yanında yirmilerinde bir çırak. Gülümsüyor. Dişleri bembeyaz. Ceren fotoğrafı masaya, Kaan Bey’in önüne koyuyor.'],
      ['ceren', 'Babamın en son sayfası. 2023. Ölmeden bir ay önce. Kırmızı kalem. “Kaan’a: Hâlâ bekliyorum.” Ne bekliyordu biliyor musunuz Kaan Bey? Ben biliyorum artık. Bir cümle bekliyordu. Usta, yanlış yaptım.'],
      [N, 'Kaan Bey fotoğrafa bakıyor. Uzun uzun. Gülümsemesi yavaşça çözülüyor. Beyaz dişler kayboluyor. Bir adam kalıyor. Kırk beş yaşında, yorgun. Yirmi yaşında bir çırak bir fotoğrafta.'],
      [N, 'Kaan Bey bir şey söyleyecek. Avukatı koluna dokunuyor. Kaan Bey kolunu çekiyor.'],
      ['kaan', 'Üç yıl. Üç yıl o dükkânda çıraklık yaptım. Kemal Usta bana boru anahtarı tutmayı öğretti. İlk maaşımı o verdi. Sonra yetkili servis geldi, üç katı maaş dedi. Gittim. Dükkânın müşteri defterini fotokopiledim. Usta gördü. Bir şey demedi.'],
      ['kaan', 'Bir şey demedi. On beş yıl. Ben de bekledim. Kızsın diye. Bağırsın diye. Hiç bağırmadı. Ben de... ben de bağırmasın diye her yıl biraz daha çok sattım. Biraz daha çok “bitti” dedim. Sağlam kombilere.'],
      [N, 'Kaan Bey fotoğrafı eline alıyor. Elleri titriyor. Ceren’e bakıyor. Sonra sana. Bir şey bekliyor. Bir kapı. Bir hüküm. Bir şey.']],
      ipucu: 'Kaan Bey bir cümlenin eşiğinde. Onu nasıl karşıladığın, Kemal Usta’nın beklediği şeyin gelip gelmeyeceğini belirler.',
      choices: [
        { t: 'Bir şey söyleme. Ceren’e bak. Bu Ceren’in anı.', to: 'i2b', set: 'kaan_affet', guven: { ceren: +1 } },
        { t: '“Söyleyin Kaan Bey. Kemal Usta’nın beklediği cümleyi. Kızına söyleyin.”', to: 'i2b', set: 'kaan_yuz', guven: { ceren: +1, yigit: +1 } },
        { t: '“Heyet karar versin. Cümlelerin zamanı geçti.”', to: 'i2b', set: 'kaan_birak' }] },

    i2b: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Ceren’e bakıyorsun. Ceren Kaan Bey’e bakıyor. Uzun bir sessizlik. Sonra Ceren konuşuyor, alçak, bir petekle konuşur gibi.', 'kaan_affet'],
      ['ceren', 'Babam seni beklerken ben de bekledim. Babamı. Her akşam dükkândan gelsin diye. Sen onun akşamlarından birini aldın, Kaan. Bir defter, bir çırak, bir mevsim. Ama babam seni hâlâ bekliyordu. Ben bekleyemem. Ama bir şey söyleyebilirim. Babam seni sevdi.', 'kaan_affet'],
      [N, 'Kaan Bey ağlıyor. Bir hakem heyetinin odasında. Turuncu kravatlı. “Usta” diyor, fotoğrafa. “Usta, yanlış yaptım.” On beş yıl sonra. Bir ay geç. Ama söylüyor.', 'kaan_affet'],
      [N, 'Söylüyorsun. Kaan Bey sana bakıyor. Sonra Ceren’e. Ayağa kalkıyor. Avukatları itiraz ediyor. Kaan Bey dinlemiyor. Ceren’in önüne geliyor. Fotoğrafı masaya geri koyuyor.', 'kaan_yuz'],
      ['kaan', 'Ceren. Kemal Usta’nın kızı. Babana söyleyemedim. Sana söylüyorum. Usta, yanlış yaptım. Senin babanın dükkânına, Hatice Teyze’ye, yirmi üç eve, o gece o binaya. Yanlış yaptım.', 'kaan_yuz'],
      [N, 'Ceren bir şey söylemiyor. Sadece başını sallıyor. Bir kere. Babasının defterini kapatıyor. Yiğit köşede, ağlıyor, saklamaya çalışmadan.', 'kaan_yuz'],
      [N, 'Kaan Bey bir şey söyleyecek gibi oluyor. Sonra oturuyor. Avukatları onu konuşturmuyor. Fotoğraf masada. Kaan Bey ona bakmıyor bir daha. Kemal Usta’nın beklediği cümle odada asılı kalıyor, söylenmeden. Ceren defteri kapatıyor.', 'kaan_birak'],
      [N, 'Heyet çekiliyor. On beş dakika. Sonra dönüyor. Başkan kararı okuyor: IsıPlus’ın başvurusu reddedildi. Usta Kemal Isı’nın faaliyeti devam edecek. Dosya, sahte şikâyetler ve montaj hatası nedeniyle savcılığa bildirilecek. Ayrıca, IsıPlus’ın son beş yılda “değişmeli” raporu verdiği kombiler için inceleme başlatılacak.'],
      [N, 'Ceren masada. Kıpırdamıyor. Nur Hanım koluna dokunuyor. Ceren gözlerini açıyor. Babasının defterine bakıyor. Sonra kalkıyor. Kapıya yürüyor. Sana. Durup bakıyor.'],
      ['ceren', 'Kazandık. Babam kazandı. On beş yıl sonra.']],
      next: 'i2w' },

    i2w: { set: 'resmi_daire', on: ['ceren', 'kaan', 'yigit'], lines: [
      [N, 'Koridor. Plastik sandalyeler boşalmış. Pencereden Beyoğlu’nun çatıları, kar artığı bacalar.'],
      [N, 'Kaan Bey avukatlarından ayrılıyor. Çantasını açıyor. İçinden sararmış bir tomar kâğıt çıkarıyor. Bir lastikle bağlı.', 'kaan_yuz'],
      [N, 'Kaan Bey avukatlarından ayrılıyor. Çantasını açıyor. İçinden sararmış bir tomar kâğıt çıkarıyor. Bir lastikle bağlı.', 'kaan_affet'],
      [N, 'Kemal Usta’nın müşteri defterinin fotokopisi. On beş yıl önce aldığı. Kenarları kıvrılmış, bazı sayfalarda kahve lekesi.', '!kaan_birak'],
      [N, 'Kaan Bey tomarı Ceren’e uzatıyor. “Hiç kullanmadım bunu” diyor. “Yalan. Kullandım. İlk iki yıl. Sonra çekmeceye koydum. Atamadım.”', '!kaan_birak'],
      [N, 'Ceren tomarı alıyor. Lastiği çıkarmıyor. Yiğit’e veriyor. “Dükkâna” diyor. “Babamın defterinin yanına. İkizi gibi dursun.”', '!kaan_birak'],
      [N, 'Kaan Bey asansöre biniyor. Kapı kapanmadan önce turuncu kravatını gevşetiyor. Bir parmak. Sonra iki. Kapı kapanıyor.', '!kaan_birak'],
      [N, 'Kaan Bey asansörün kapısında dönüp bir şey söyleyecek gibi oluyor. Avukatı koluna giriyor. Kapı kapanıyor. Söylenmeyen cümle asansörle iniyor.', 'kaan_birak'],
      [N, 'Yiğit asansörün kapalı kapısına bakıyor. “Ustam” diyor. “Ben bir gün yetkili servise gidersem beni döv.” Ceren Yiğit’in berenini indiriyor gözlerine kadar. “Gitmezsin” diyor. “Maaşın düşük ama çayın bol.”']],
      next: 'i2y' },
    i2z: { set: 'resmi_daire', on: ['ceren', 'kaan'], lines: [
      [N, 'Kaan Bey’in avukatı ayağa kalkıyor. Sakin. Bir tanığın sözü. Bir defter, bir ölünün tanıklığı. Bir teyzenin hatırası. Bir hesap ki bu süreçte iki kere bir şey paylaşıp silmiş. Hiçbiri bir eylemi göstermiyor.'],
      [N, 'Heyet çekiliyor. Yirmi dakika. Dönüyor. Başkan okuyor: IsıPlus’ın faaliyet durdurma talebi reddedildi. Ancak gaz kaçağının sebebi konusunda bilirkişi incelemesi yapılacak. Usta Kemal Isı hakkındaki şikâyetler ayrıca değerlendirilecek. Dosya üç ay sonra yeniden görüşülecek.'],
      [N, 'Üç ay. Ne kazanç ne kayıp. Bir bekleyiş. Kaan Bey gülümsüyor, yerinde. Avukatları çantalarını topluyor. Kaan Bey kapıdan çıkarken masadaki fotoğrafa bir an bakıyor. Bir an. Sonra gidiyor.'],
      [N, 'Ceren masada. Defter elinde. Fotoğraf masada. Ceren fotoğrafı alıyor, defterin içine koyuyor. Kalkıyor. Kapıya yürüyor.'],
      ['ceren', 'Üç ay. Babam on beş yıl bekledi. Ben üç ay beklerim. Dükkân açık kalıyor. Bu da bir şey.', '!heyet_disari'],
      ['ceren', 'Üç ay. Dükkân açık kalıyor. Sen içeri girmedin. Bunu da bekleyeceğim, kapının önünde kalan birinin bir gün içeri girmesini. Babamdan öğrendim. Beklemeyi.', 'heyet_disari'],
      [N, 'Kapıdan çıkıyor. Yiğit arkasından. Yiğit kapıda dönüp sana bakıyor. Bir şey söylemiyor.']],
      next: 'i2y' },

    i2y: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Heyetin önü. İstiklal. Akşamüstü kalabalığı. Ceren babasının defterini çantasına koyuyor, fermuarını çekiyor.'],
      [N, 'Yiğit önden koşuyor. İstiklal’in yan sokağı. Turuncu bir tabela. IsıPlus Beyoğlu Bayisi. Camında misafir Wi-Fi’nin şifresi yazılı bir kâğıt.'],
      [N, 'Yiğit kâğıdın fotoğrafını çekiyor. “Hatıra” diyor.'],
      [N, 'Ceren tabelaya bakmıyor. Yürüyor. Bir simitçi. İki simit alıyor. Birini sana uzatıyor. Konuşmadan.'],
      [N, 'İstiklal’de bir sokak müzisyeni. Akordeon. Yiğit durup dinliyor, cebinden bir bozuk para atıyor. Müzisyen Ceren’in tulumsuz hâline bakıyor, sonra defterine. “Kazandınız mı?” diyor. Nereden bildiğini kimse sormuyor.'],
      [N, 'Tünel. Karaköy. Bir minibüs. Kırmızı harfler. Ceren anahtarı çeviriyor. Motor bir öksürüyor, bir vınlıyor, çalışıyor.'],
      ['ceren', 'Babam gibi gülüyor.'],
      [N, 'Cihangir’in yokuşuna çıkıyorsunuz. Ceren minibüsü köşedeki kahvecinin önünde durduruyor. “Bir çay” diyor. “Babam kazanınca çay içerdi. Kaybedince de.”']],
      next: 'i2x' },

    i2x: { set: 'kafe', on: ['selin', 'yigit', 'arda', 'ceren'], tepki: [{ satir: 3, secenekler: [{ t: 'Yaşa Yiğit!', y: 1, ifade: 'kahkaha', cevap: 'Ustam öder ama!' }, { t: '(çayını kaldır)', y: 0 }, { t: 'Kim ödüyor şimdi?', y: -1, cevap: 'Ustam! Kazandı ya!' }] }], lines: [
      [N, 'Köşedeki kahveci. Kar gününün, salebin, kurabiyenin kahvecisi. Kahveci sizi görünce iki masayı birleştiriyor. Haberi biliyor. Mahallede haber kombiden hızlı.'],
      [N, 'Selin kapıdan giriyor, nefes nefese, telefonu elinde. Arkasından Arda, çello kutusu yok, eli boş, ilk defa.'],
      [N, 'Selin telefonu masanın ortasına koyuyor. Bir haber sitesi. Manşet: “Kombi devine hakem heyetinden ret. Savcılık incelemesi başlıyor.”'],
      ['yigit', 'Herkese salep! Ustamdan! Ustam kazandı!'],
      [N, 'Ceren Yiğit’e bakıyor. “Benden mi?” diyor. Yiğit başını sallıyor, gururla. Ceren cüzdanını çıkarıyor. İçinde iki yüz lira, bir de bir kombi contası. İkisini de masaya koyuyor.'],
      [N, 'Selin ekranı kaydırıyor. Haberin altında bir satır daha. “Davaya konu anonim hesabın sahibi duruşmada kimliğini açıkladı.” Selin sana bakıyor. Gülmeye başlıyor. Ağlayarak.', 'heyet_isim'],
      [N, 'Selin hesabın sayfasını açıyor. Takipçi sayısı. Dört yüz bin. Dört yüz on iki bin. Selin ekranı yeniliyor. Dört yüz on yedi. “Yüzünü gösterince artıyormuş” diyor. “İki yıl boşuna saklamışız.”', 'heyet_isim'],
      [N, 'Selin bir şey soracak, sormuyor. Haberde “tanık” yazıyor. Adın küçük harflerle, dosya numarasının yanında. Selin parmağıyla adına dokunuyor. “Bir tanık” diyor. “O da bir şey.”', 'heyet_tanik'],
      [N, 'Selin bir şey soracak, sormuyor. Haberde tanıkların adı var. Seninki yok. Selin ekranı kapatıyor. Ceren masanın öbür ucunda, çayını karıştırıyor. Sana bakmıyor.', 'heyet_disari'],
      [N, 'Arda masanın altında bir zarfı dizinde tutuyor. Beyaz, uzun, yabancı pullu. Bir şey söyleyecek gibi oluyor. Söylemiyor. Zarfı montunun cebine sokuyor. “Sonra” diyor. “Bugün sizin gününüz.”'],
      [N, 'Ceren çay bardağını kaldırıyor. Bir an kimse anlamıyor. Sonra herkes kaldırıyor. Salep, çay, bir de kahvecinin kendi bardağı.'],
      ['ceren', 'Babama. On beş yıl bekledi. Bir de... bekleten herkese.'],
      [N, 'Bardaklar tıklıyor. Kahveci radyoyu açıyor. Klasik. Arda kulağını kabartıyor. “Bu bizim orkestra” diyor. “Konseri yayınlıyorlar. Tekrar.”'],
      [N, 'Ceren seni apartmanın önünde bırakıyor. Minibüs öksürüyor, gidiyor. Sen kapının önünde kalıyorsun. Apartmanın kapısı aralık. Merdivenden bir bavulun tekerlek sesi geliyor, bir de bir atasözü.']],
      next: 'i3' },
    i3: { set: 'apartman', mood: 'gece', on: ['nadir', 'bulent'], lines: [
      [N, 'Akşam. Apartmana dönüyorsun. Merdivenin başında biri. Yetmişlerinde, güneş yanığı, beyaz bıyık, hasır şapka, ocakta. Bir bavul. Bir de bir Antalya güneşinin hâlâ yüzünde duran kızıllığı.'],
      [N, 'Nadir Bey. Ev sahibin. Antalya’dan gelmiş. Bülent Abi yanında, heyecanlı, elini ovuşturarak. “Nadir Bey geldi!” diyor. “Antalya’dan! Uçakla!”'],
      ['nadir', 'Evladım. Antalya’dan geldim. Bülent anlattı. Gaz kaçmış. Bir usta kız binayı kurtarmış. Benim binamı. Bir de haberlerde okudum. Bir hesap. Kiracı bilmem ne. O hesap bizim binayı yazmış. Benim kombimi. Benim Antalya’mı. “Ev sahibi Antalya’da güneşleniyor.”', 'tweet_at'],
      ['nadir', 'Evladım. Antalya’dan geldim. Bülent anlattı. Gaz kaçmış. Bir usta kız binayı kurtarmış. Benim binamı. Bir de bir hesap varmış, kiracı bilmem ne, bizim binayı yazmış.', '!tweet_at'],
      [N, 'Nadir Bey bir an duruyor. Sana bakıyor. Gözleri kısılıyor. Sesli mesajlarında “dört yüz bin kişi” dediğin günü hatırlıyor.', 'nadir_tehdit'],
      ['nadir', 'Neyse. Ben bir karar verdim. Atalarımız ne demiş? “Kombi kiracıya ait değilmiş.” Avukat oğlumun kızı öyle dedi. Yeni kombi alıyorum. Bu daireye. Ama bir şartla. O usta kız takacak. Yetkili servis değil. O kız.'],
      [N, 'Nadir Bey bir de bir şey soruyor, gözlerini kısarak. “Bir de şunu söyle. Bülent dedi ki o hesap... o hesap senmişsin. Doğru mu? Gazeteci misin sen?”', 'heyet_isim'],
      [N, 'Nadir Bey bavulunun ön cebinden bir broşür çıkarıyor. Bir kombi kataloğu. Sayfaların köşesi kıvrılmış, fiyatların altı çizilmiş. En ucuzunun yanına kurşun kalemle bir not: “Bu yeter.”'],
      ['bulent', 'Nadir Bey, ben söyleyeyim, en pahalısını alın. Ucuz kombiyi doğalgaz şirketi uzaktan kapatabiliyor.'],
      [N, 'Nadir Bey Bülent Abi’ye bakıyor. Uzun uzun. Sonra broşürü kapatıyor. “Bülent” diyor. “Otuz yıldır bu binanın yöneticisisin. Otuz yıldır aynı lafı ediyorsun. Ben de otuz yıldır aynı cevabı veriyorum. Damlaya damlaya göl olur.” Bülent Abi bunun cevap olup olmadığını düşünüyor.'],
      [N, 'Nadir Bey bekliyor. Hasır şapkası elinde. Bülent Abi yanında, kedisi kucağında.']],
      ipucu: 'Ev sahibin Antalya’dan geldi. Ona nasıl karşılık verdiğin, bu dairenin ve bu kışın son sahnesinin tonunu belirler.',
      choices: [
        { t: '“Teşekkürler Nadir Bey. Ceren’i yarın çağırırım. Kombiyi o taksın.”', to: 'i3b', set: 'nadir_kombi', guven: { ceren: +1 } },
        { t: '“Gazeteci değilim Nadir Bey. Kiracıyım. İki yıldır kiracılar için yazıyorum. Sizi de yazdım. Özür dilerim. Biraz.”', to: 'i3b', set: 'nadir_gazeteci', guven: { hesap: +1 } }] },

    i3b: { set: 'apartman', mood: 'gece', on: ['nadir', 'arda'], son: true, lines: [
      [N, 'Nadir Bey başını sallıyor. “Güzel” diyor. “Güzel.” Bavulunu alıyor, merdivenden çıkmaya başlıyor, kendi dairesine değil, senin dairene. “Bu gece burada kalacağım” diyor. “Kendi evimde. Kombi nasıl ısıtıyor, göreyim.” Kanepende uyuyor. Horluyor. Atasözlerle.', 'nadir_kombi'],
      [N, 'Nadir Bey bir an bir şey demiyor. Sonra kahkahayı basıyor. Hasır şapkayı başına geçiriyor. “Biraz mı?” diyor. “Biraz özür! Atalarımız ne demiş? ‘Kiracının biraz özrü ev sahibinin bütün kombisine bedeldir.’ Yok öyle bir söz. Ama olsun.” Sana sarılıyor. Güneş kremi kokuyor.', 'nadir_gazeteci'],
      ['nadir', 'Beni de yaz. Ama iyi yaz. Antalya’da denize girdiğimi yaz. Ocakta. Bir de kombiyi aldığımı. Yaz ki dört yüz bin kişi bilsin, Nadir Bey de adam.', 'nadir_gazeteci'],
      [N, 'Gece. Tavandan çello sesi gelmiyor. Bunun yerine kapı çalıyor. Arda. Elinde bir zarf. Yüzü karışık. Mutlu ve korkmuş.'],
      ['arda', 'Konserden sonra biri geldi kulise. Viyana’dan. Bir orkestra. Bir yıllık bir sözleşme. Solo çello. Dün akşamki parçayı duymuşlar. Sonu olan parçayı. Gitmem lazım. Bir ay sonra.'],
      [N, 'Arda zarfı uzatıyor. İçinde bir mektup, Almanca ve İngilizce. Bir orkestranın logosu. Bir tarih.'],
      ['arda', 'Gitmeli miyim? Sana soruyorum. Neden sana soruyorum, bilmiyorum. Ama soruyorum.'],
      [N, 'Ve telefonunda bir mesaj, Ceren’den, az önce: “Yarın sabah dükkâna gelir misin? Sana bir şey göstereceğim. Babamın defterinin en son sayfasının arkasına bir şey yazmış. Ben yeni gördüm.”'],
      [N, 'Bir zarf, Viyana. Bir mesaj, Tophane. Bir kış bitiyor. Kombi çalışıyor. Ev sıcak.']],
      gelecek: 'Final: bir orkestra teklifi, bir defterin son sayfası, bir yeni kombi ve dört yüz bin kişilik bir hesap; kışın son günü kimin kapısını çalacağına sen karar vereceksin.' }
  }
};
