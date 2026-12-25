import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 2: "Takım Elbiseyle Kahvaltı" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: ev, apartman (Cevdet Bey), sokak (metrobüs, Maslak), kafe (Sıfırıncı Kat).
// Okunan: k1_deniz_soyle / k1_deniz_sakla, k1_dosya_mail, kafe_ilk, makro_sifre, pazarlik, persembe_gel.
// Büyük kararlar: k2_kumbara_bozdur / k2_kumbara_dokunma · k2_iptal_sakla / k2_iptal_sil / k2_sarp_kapat
// Öteki bayraklar: deniz_bilir (itiraf), cevdet_bilir, yusuf_bilir, takim_giy.
// Mini oyunlar: b1 (süreli), g2anne (sohbet). Görev m2_gun.

export const cast = {};

export const bolum2 = {
  start: 'c0',
  onceki: [
    ['Pazartesi sabahı İK’yla on beş dakikalık bir toplantı, altı yılı bitirdi.'],
    ['Eylül mailini ve iptal listesini kişisel adresine yolladın. Sistem bunu gördü.', 'k1_dosya_mail'],
    ['Eylül mailinin ve iptal listesinin fotoğrafını çektin. Kimse bilmiyor.', 'k1_dosya_foto'],
    ['Hiçbir belgeye dokunmadan çıktın.', 'k1_dosya_yok'],
    ['Deniz’e akşam her şeyi anlattın.', 'k1_deniz_soyle'],
    ['Deniz’e “masaları değiştirdiler” dedin. Alarm altı kırk beşte.', 'k1_deniz_sakla']],
  gorevler: [
    { id: 'm2_gun', ad: 'İşsizliğin ilk günü', alt: 'Kart ekstresi, annen, bir kafe. Günü ayakta bitir.',
      adimlar: [{ id: 'kart', ad: 'Ekstreye bir karar ver' }, { id: 'yusuf', ad: 'Yusuf’la konuş' }, { id: 'anne', ad: 'Annene cevap yaz' }], gerek: 2,
      odul: { not: 'İlk günü ayakta bitirdin.' } }],
  nodes: {
    c0: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam altı buçuk. Kristal Kule’nin otopark çıkışında bembeyaz, yepyeni bir araba bariyerin açılmasını bekliyor.'],
      [N, 'Arabanın camı yavaşça iniyor. Direksiyondaki adam sana el sallıyor, sanki dün hiçbir şey olmamış gibi.'],
      [N, 'Hakan Bey bu arabayı ekimde almıştı. Ekim, prim ayıydı.']],
      next: 'b0' },

    b0: { set: 'ev', bolum: 'Bölüm 2 · Takım Elbiseyle Kahvaltı', on: ['deniz'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Salı, sabah altı kırk beş. Alarm çalıyor ve sen yine altı yıldır olduğu gibi tek hamlede kalkıyorsun. Gidecek bir yerin olmadığını ancak ayaktayken hatırlıyorsun.'],
      [N, 'Takım elbise dolabın kapağında asılı duruyor. Giyiyorsun. Deniz yorganın altından tek gözünü açıyor.', 'k1_deniz_sakla'],
      ['deniz', 'Bu saatte mi çıkıyorsun? Kahvaltı etmeden?', 'k1_deniz_sakla'],
      [N, 'Ceketinin düğmelerini iliklerken ellerin titriyor. Deniz yataktan kalkıp yakanı düzeltiyor.', 'k1_deniz_sakla'],
      [N, 'Mutfaktan tereyağı kokusu geliyor. Deniz senden önce kalkmış, menemen yapmış; ekmeği de dilimlemiş.', 'k1_deniz_soyle'],
      ['deniz', 'Bugün ne yapacaksın? Plan lazım. Evde oturup tavana bakmak yok.', 'k1_deniz_soyle'],
      [N, 'Deniz çatalı sana uzatıyor, bir yandan da telefonundan iş ilanlarına bakıyor.', 'k1_deniz_soyle']],
      ipucu: 'Bir yalanı ikinci gün sürdürmek, ilk gün söylemekten daha zor.',
      choices: [
        { t: 'Ceketi çıkar. “Deniz, otur. Dün yalan söyledim.”', to: 'b0b', set: ['itiraf2', 'deniz_bilir'], if: 'k1_deniz_sakla' },
        { t: '“Erken toplantım var.” Öp ve çık.', to: 'b1', set: 'takim_giy', guven: { deniz: -1 }, if: 'k1_deniz_sakla' },
        { t: '“Önce avukat bulacağım. Sonra ilanlara bakarım.”', to: 'b1', set: 'plan_avukat', guven: { deniz: +1 }, if: 'k1_deniz_soyle' },
        { t: '“Bilmiyorum. Bugün sadece Maslak’a gidip bir kahve içeceğim.”', to: 'b1', set: 'plan_yok', if: 'k1_deniz_soyle' }] },

    b0b: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Deniz yatağın kenarına oturuyor. Sen anlatırken bir kez bile sözünü kesmiyor.'],
      ['deniz', 'Dün akşam neden söylemedin?'],
      [N, '“Salonu öyle anlatıyordun ki,” diyorsun. “Bozmak istemedim.”'],
      ['deniz', 'Bozulan salon değil ki. Bir daha böyle bir şeyi benden saklama, tamam mı?'],
      [N, 'Ceket sandalyenin arkasında kalıyor. Deniz onu sana geri uzatıp “Madem giydin, bari bir yere git,” diyor ve ilk kez gülüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Söz.', y: 1, cevap: 'Tutacaksın ama.' }, { t: '(başını salla)', y: 0 }] }],
      next: 'b1' },

    b1: { set: 'apartman', on: ['cevdet'], sure: 10, soru: 'Cevdet Bey’e ne diyorsun?', lines: [
      [N, 'Merdivende ev sahibin Cevdet Bey, on dört saksısını tek tek suluyor. Emekli fizik öğretmeni; her sabah yedide başlar, yedi buçukta biter.'],
      [N, 'Seni görünce ibriği yere bırakıyor. Takım elbiseni süzüyor.', 'takim_giy'],
      ['cevdet', 'Oğlum Murat baharda evleniyor. Ev arıyorlar. Neyse, o sonraki iş. Ocakta kira artışını konuşuruz, haberin olsun.'],
      [N, 'Sonra gözlüğünün üstünden bakıyor.'],
      ['cevdet', 'Sen iyi misin? Bu saatte hep koşarak inerdin.']],
      ipucu: 'Ev sahibine söylemek kirayı değiştirmez. Ama bir gün kimin kapısını çalacağını değiştirir.',
      choices: [
        { t: '“İşten çıkarıldım Cevdet Bey. Kirayı aksatmam ama bilin istedim.”', to: 'b2', set: 'cevdet_bilir' },
        { t: '“Ocakta konuşalım Cevdet Bey, olur mu?”', to: 'b2', set: 'cevdet_erteleme' },
        { t: 'Gülümse, bir şey deme.', to: 'b2', set: 'cevdet_bilmez', varsayilan: true }] },

    b2: { set: 'sokak', soru: 'Ekstreye ne yapıyorsun?', lines: [
      [N, 'Cevdet Bey sırtını sıvazlıyor. “Bu da geçer,” diyor. “Su yolunu bulur.”', 'cevdet_bilir'],
      [N, 'Uzunçayır’da metrobüse biniyorsun. Telefonuna bankadan bir mesaj geliyor: kart ekstren kesilmiş.'],
      [N, 'Dönem borcu seksen yedi bin dört yüz on iki lira elli kuruş. Asgari ödeme otuz dört bin dokuz yüz altmış beş. Son ödeme tarihi on iki Kasım.'],
      [N, 'Borcun altmış bini salonun kaporası. Kalanı her ayın olağan masrafları: market, fatura, Deniz’in doğum günü hediyesi.'],
      [N, 'Ortak hesabınızda yüz otuz yedi bin lira var. Deniz ona “düğün kumbarası” diyor; iki yıldır her ay biriktiriyorsunuz.'],
      [N, 'Kıdem tazminatının ne zaman yatacağını bilmiyorsun. Asgariyi ödersen kalanı her ay faiz yer. Tamamını ödersen kumbaranın üçte ikisi gider.']],
      ipucu: 'Kumbaraya dokunursan Deniz bir gün sorar. Dokunmazsan banka her gün sorar.',
      choices: [
        { t: 'Deniz’e yaz, kumbaradan borcun tamamını öde.', to: 'b2b', set: 'k2_kumbara_bozdur', adim: 'm2_gun.kart', if: 'deniz_bilir',
          buyuk: 'Düğün kumbarası eridi, ama kartın temiz.' },
        { t: 'Kumbaradan borcun tamamını öde. Deniz’e sonra söylersin.', to: 'b2b', set: ['k2_kumbara_bozdur', 'kumbara_gizli'], guven: { deniz: -1 }, adim: 'm2_gun.kart', if: '!deniz_bilir',
          buyuk: 'Düğün kumbarasından Deniz’e sormadan para çektin.' },
        { t: 'Asgariyi öde, kumbaraya dokunma.', to: 'b2b', set: 'k2_kumbara_dokunma', adim: 'm2_gun.kart',
          buyuk: 'Kumbara duruyor, ama kartın faizi her gün biraz daha büyüyor.' }] },

    b2b: { set: 'sokak', lines: [
      [N, 'Deniz hemen cevap yazıyor: “Tamam. Düğün kaçmıyor. Sen kaçma yeter.”', 'deniz_bilir'],
      [N, 'Ödeme onaylanıyor. Kumbara elli bine düşüyor; ekranda rakam küçüldükçe midende bir şey sıkışıyor.', 'k2_kumbara_bozdur'],
      [N, 'Ödeme onaylanıyor. Banka sana kibar bir mesajla teşekkür ediyor ve kalan borcun faiz oranını hatırlatıyor.', 'k2_kumbara_dokunma'],
      [N, 'Zincirlikuyu’da aktarma yaparken alışkanlıkla M2’ye yürüyorsun. Durmuyorsun. Ayakların seni yine Maslak’a götürüyor.']],
      next: 'b2c' },

    b3: { set: 'kafe', on: ['yusuf'], soru: 'Yusuf’a ne diyorsun?', lines: [
      [N, 'Sıfırıncı Kat’a girdiğinde saat sekizi yirmi geçiyor. Duvardaki saat, her zamanki gibi yedi dakika geride.'],
      ['yusuf', 'Kaktüslü hocam! Hoş geldiniz. Kaktüs nasıl, kurumadı değil mi?', 'kafe_ilk'],
      ['yusuf', 'Hoş geldiniz hocam. Kahve mi çay mı? Burada kahve mesai içindir, çay mesaiden sonra.', '!kafe_ilk'],
      [N, 'Tezgâhın üstünde köşeleri kıvrılmış bir defter açık duruyor. Yusuf önce takım elbisene bakıyor, sonra deftere.', 'takim_giy'],
      [N, 'Köşedeki masada lacivert takım elbiseli, altmışına yakın bir adam gazetesini düzgünce katlıyor.'],
      ['yusuf', 'O Nevzat Bey. Bankada bölge müdürüymüş. Dört aydır her sabah takım elbiseyle buraya geliyor. Eşi hâlâ işe gittiğini sanıyor.'],
      ['yusuf', 'Siz ne iş yapıyorsunuz hocam? Yani ne iş yapıyordunuz?']],
      ipucu: 'Yusuf sorusunu bir kez sorar. Cevabın, bu kafede kim olacağını belirler.',
      choices: [
        { t: '“Dün çıkarıldım. Karşıdaki binadan.”', to: 'b3b', set: 'yusuf_bilir', guven: { yusuf: +1 }, adim: 'm2_gun.yusuf' },
        { t: '“Bir toplantı bekliyorum.”', to: 'b3b', set: 'yusuf_yalan', adim: 'm2_gun.yusuf' }] },

    b3b: { set: 'kafe', on: ['yusuf'], lines: [
      ['yusuf', 'Biliyordum aslında. Dün kutuyla çıktınız ya. Kutuyla çıkan herkes ertesi gün buraya gelir.', 'yusuf_bilir'],
      [N, 'Yusuf kalemi alıp deftere bir satır yazıyor. Sonra sayfayı sana çeviriyor: senin adın, sekizinci sırada.', 'takim_giy'],
      [N, 'Yusuf başını sallıyor, ama çayını kahve fincanında getiriyor. Bir şey söylemiyor.', 'yusuf_yalan'],
      [N, 'Nevzat Bey kalkarken masanın yanından geçiyor ve durup sana bakıyor.'],
      [N, '“Bunu alışkanlık yapma,” diyor alçak sesle. “Ben dört aydır her sabah buradayım. Dört ay, bir yalanı taşımak için çok uzun.”'],
      [N, 'Kapıya kadar gidiyor, sonra dönüp karşındaki sandalyeye oturuyor. Gazetesini masaya koyuyor ve kalemini çıkarıyor.']],
      next: 'b3c' },

    b3c: { set: 'kafe', soru: 'Nevzat Bey’in tavsiyesini dinliyor musun?', lines: [
      [N, '“Çıkış kodun kaç?” diye soruyor Nevzat Bey. Sen “Daha bakmadım,” deyince gazetenin kenarına iki rakam yazıyor: 04.'],
      [N, '“Dörtse işveren haklı bir sebep göstermeden çıkarmış demektir,” diyor. “İŞKUR’a otuz gün içinde başvurursan işsizlik maaşı alırsın. Ben ilk ay utandım, başvurmadım. Sonra pişman oldum.”'],
      [N, '“Bir de avukat,” diye ekliyor. “Otuzdan fazla çalışanı olan bir yerde altı aydan fazla çalıştıysan işe iade davası açabilirsin. Önce arabulucuya gidersin; süren bir ay.”'],
      [N, 'Bunları bir bankacının titizliğiyle, maddeler hâlinde sayıyor. Gazetenin kenarı küçük bir dilekçeye dönüyor.'],
      [N, '“Benim sana tek bir sorum var,” diyor sonunda. “Bana bunları dört ay önce kim söyledi biliyor musun? Hiç kimse.”'],
      [N, 'Gazeteyi katlayıp kalkıyor. Takım elbisesi sırtında hafifçe bol duruyor.']],
      ipucu: 'Bazı haklar sen istemezsen kendiliğinden gelmez.',
      choices: [
        { t: 'Telefonu aç, İŞKUR başvurusunu şimdi yap.', to: 'b3d', set: 'iskur' },
        { t: 'Gazetenin kenarını yırtıp cüzdanına koy. Sonra bakarsın.', to: 'b3d', set: 'iskur_yok' }] },

    b3e: { set: 'kafe', on: ['eda', 'yusuf'], soru: 'Eda’dan ne istiyorsun?', lines: [
      [N, 'Başvuru on dakika sürüyor. Ekranda “Talebiniz alınmıştır” yazınca garip bir şekilde rahatlıyorsun.', 'iskur'],
      [N, 'Öğle arasında kapı açılıyor ve Eda giriyor. Kristal Kule’den karşıya geçmek için kırmızı ışıkta koşmuş; nefes nefese.'],
      ['eda', 'Her öğle burada mı oturacaksın? Güzel, ben de geleceğim. Yukarıdaki kahve zaten berbat.'],
      ['eda', 'Dinle. Hakan bu sabah ekibe seni anlattı. “Performans meselesi,” dedi. Herkesin önünde.'],
      [N, 'Altı yıl boyunca performans değerlendirmelerinde bir kez bile “beklentinin altında” almadın. Eda da biliyor; o rakamlar onun masasından geçiyor.'],
      ['eda', 'Bordroda geçmiş değerlendirmelerin duruyor. İstersen bakarım. Ama çaktırmadan bakmam lazım.'],
      [N, 'Yusuf tezgâhtan Eda’ya bakıyor, sonra sana. İkinize birer çay koyup uzaklaşıyor.']],
      ipucu: 'Eda yardım etmek istiyor. Onu ne kadar içeri alırsan, o kadar açıkta kalır.',
      choices: [
        { t: '“Bak. Ama dikkat et, senin de başın yanmasın.”', to: 'g2anne', set: 'eda_arastir', guven: { eda: +1 } },
        { t: '“Sen bu işe karışma Eda. Benim yüzümden işini kaybetme.”', to: 'g2anne', set: 'eda_disarida' }] },

    g2anne: { set: 'kafe', lines: [
      [N, 'Telefonun titriyor. Annen yazıyor; her sabah olduğu gibi önce çiçekli bir günaydın resmi, ardından asıl mesaj.']],
      ipucu: 'Annen sana bir soru sorar, ama aslında başka bir şeyi merak eder.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor.', akis: [
        ['anne', 'Günaydın kuzum. Dün akşam sesin tuhaftı. Uyudun mu?'],
        ['anne', 'Teyzen Selin’in odasının fotoğrafını attı gruba. Kendi odası varmış, kapısında adı yazıyor'],
        { secenek: [
          { t: 'Ne güzel, tebrik ederim.', y: 0, cevap: [['anne', 'Sen de bir gün müdür olursun inşallah']] },
          { t: 'Anne, ben iyiyim. Merak etme.', y: 1, cevap: [['anne', 'Merak ederim. Annenim ben']] },
          { t: 'Grubu sessize aldım zaten.', y: -1, cevap: [['anne', 'Teyzen görmesin bunu']] }] },
        ['anne', 'Akşam sekizde ararım. Bu sefer uzun konuşuruz'],
        { secenek: [{ t: 'Tamam anne.', y: 1 }, { t: 'Bakarız anne.', y: 0 }] }] },
      choices: [
        { t: 'Annen biraz rahatladı.', to: 'b4', sonuc: 'iyi', set: 'anne_rahat', guven: { anne: +1 }, adim: 'm2_gun.anne' },
        { t: 'Annen hâlâ meraklı.', to: 'b4', set: 'anne_merak', adim: 'm2_gun.anne' }] },

    b4: { set: 'kafe', soru: 'LinkedIn profiline ne yapıyorsun?', lines: [
      [N, 'LinkedIn’i açınca karşına ilk Sarp çıkıyor: “Yeni rolüm! Bugün öğrendiğim beş şey.” İki yüz on dört beğeni.'],
      [N, 'Fotoğrafta Sarp senin ergonomik sandalyende oturuyor. Sandalyeyi sen bel fıtığı raporuyla almıştın.'],
      [N, 'Ardından Burcu Hanım’dan bir mail geliyor. İkale teklifinin on altı Kasım’a kadar geçerli olduğunu hatırlatıyor.'],
      [N, 'Mailin sonunda bir paragraf daha var: “Ek ödemenin üç brüt maaşa kadar değerlendirilebileceğini bildiririz.”', 'pazarlik'],
      [N, 'Bir paragraf daha: “Kurumsal belgeleri kişisel e-posta adresinize ilettiğiniz tespit edilmiştir. Bu konudaki haklarımız saklıdır.”', 'k1_dosya_mail'],
      [N, 'En alta bir satır eklenmiş: “Yaka kartınızı güvenlik birimine teslim ettiğiniz kayıt altına alınmıştır.” Şükrü Abi kartı yukarı çıkarmakta hiç gecikmemiş.', 'kart_iade'],
      [N, 'e-Devlet’e girip işten çıkış kodunu kontrol ediyorsun: 04. Nevzat Bey’in gazete kenarına yazdığı rakam, bu kez resmî bir ekranda.'],
      [N, 'Profil fotoğrafının etrafına yeşil bir “iş arıyorum” çerçevesi koyabilirsin. Herkes görür. Ya da durumunu yalnızca işe alımcıların göreceği şekilde işaretlersin.']],
      ipucu: 'Görünmek kapı açar. Görünmemek de seni korur.',
      choices: [
        { t: 'Yeşil çerçeveyi koy. Herkes görsün.', to: 'b4e', set: 'yesil_cerceve' },
        { t: 'Gizli işaretle. Yalnızca işe alımcılar görsün.', to: 'b4e', set: 'gizli_cerceve' }] },

    b4b: { set: 'kafe', on: ['yusuf'], soru: 'Yusuf’a yardım ediyor musun?', lines: [
      [N, 'Öğleden sonra kafe boşalıyor. Yusuf tezgâhın arkasında bir kâğıda rakamlar yazıp siliyor, kalemin arkasını dişliyor.'],
      ['yusuf', 'Hocam siz Excel’ciydiniz değil mi? Eda Hanım öyle dedi. Dayım her ay hesap istiyor, ben hep el yazısıyla yolluyorum.'],
      ['yusuf', 'Dayım Edremit’te. Dükkân onun, ben işletiyorum. Son zamanlarda telefonda “satsak mı” diye bir laf ediyor. Rakamlar iyi görünsün istiyorum.'],
      [N, 'Kâğıtta süt, kahve çekirdeği, kira, elektrik var. Toplamların ikisi yanlış. Bir de en altta, küçük harflerle: “Askıda çay: 41.”'],
      ['yusuf', 'Onu sormayın. Bazı müşteriler bir çay fazla ödüyor, parası olmayan gelince içiyor. Kâr getirmez ama dayım da bilmesin.']],
      ipucu: 'Yusuf’un hesabı küçük. Ama bu dükkânda kalmak için bir sebep arıyorsan, burada başlıyor.',
      choices: [
        { t: 'Bilgisayarını aç. “Gel, sana bir tablo yapalım.”', to: 'b4c', set: 'yusuf_hesap', guven: { yusuf: +1 } },
        { t: '“Bugün kafam başka yerde Yusuf. Başka gün.”', to: 'b4c', set: 'yusuf_hesap_yok' }] },

    b5: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Cüzdanındaki kartın köşesi parmağına batıyor. Perşembe saat ikide o adam yine gelecek ve Yusuf hâlâ bilmiyor.', 'degerleme_sakla'],
      [N, 'Bir saatte Yusuf’un bütün yılını tek bir sayfaya döküyorsun. Kâr küçük ama var. Yusuf ekrana uzun uzun bakıyor ve “Bunu dayıma göstereceğim,” diyor.', 'yusuf_hesap'],
      [N, 'Akşama kadar CV’ni düzeltiyorsun. Altı buçukta çıkarken Kristal Kule’nin otopark çıkışından geçiyorsun.'],
      [N, 'Güvenlik kulübesinden Şükrü Abi el kaldırıyor, sonra iki parmağıyla otopark çıkışını gösteriyor. “Geliyor,” demek istiyor.', 'sukru_dost'],
      [N, 'Güvenlik kulübesinin önünden başını eğip geçiyorsun. Şükrü Abi seni görmüyor, ya da görmemiş gibi yapıyor.', 'sukru_yok'],
      [N, 'Beyaz araba bariyerde duruyor. Camı iniyor ve Hakan Bey sana el sallıyor.'],
      ['hakan', '{ad}! Geçmiş olsun, gerçekten. Bir ihtiyacın olursa ara, tamam mı? Kapım açık.'],
      [N, 'Bariyer kalkıyor ve araba Büyükdere’ye karışıyor. Arkasındaki plakada hâlâ bayi folyosu duruyor.'],
      [N, 'Yeşil çerçeveyi gören eski bir müşterin yazmış: “Senin gibisini bırakmışlar, ayıp etmişler.”', 'yesil_cerceve']],
      next: 'b5b' },

    b5b: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Eve vardığında Deniz mutfak masasına bilgisayarını açmış. Ekranda renkli bir tablo var: “Düğün bütçesi v3.”', 'deniz_bilir'],
      ['deniz', 'Bak, hesapladım. Kıdemin yatınca salonun kalanı çıkar. Davetiyeyi ucuzundan seçeriz, avizeden de vazgeçmem.', 'deniz_bilir'],
      [N, 'Deniz salonu aramış, menüyü konuşmuş. Masada üç ayrı davetiye örneği duruyor; birinin köşesinde küçük bir avize çizilmiş.', '!deniz_bilir'],
      ['deniz', 'Hangisi? Bence bu, avizeli olan. Toplantın nasıl geçti bu arada?', '!deniz_bilir'],
      [N, 'Kumbaranın elli bine düştüğünü Deniz henüz görmedi. Telefonu ekranı aşağı dönük, masanın üstünde duruyor.', 'kumbara_gizli'],
      [N, 'Nevzat Bey’in sesi aklına geliyor: “Ben bir kafedeyim.” O kadar kısa bir cümleydi ki.', 'nevzat_soyle'],
      [N, 'Kendi sesin kulağında çınlıyor: “Sunuma geçiyoruz!” Bugün bir başkasının yalanına da ortak oldun.', 'nevzat_yalan'],
      [N, 'Fırında patates var. Deniz yemek yaparken müzik açar; bu akşam açmamış.', 'deniz_bilir']],
      ipucu: 'Düğün planı bir tabloda durur. Ama kimin elini tuttuğun, tablonun dışındadır.',
      choices: [
        { t: 'Yanına otur. “Tabloyu beraber bitirelim.”', to: 'b5c', set: 'butce_plan', guven: { deniz: +1 }, if: 'deniz_bilir' },
        { t: '“Bu akşam rakam konuşmasak olur mu?”', to: 'b5c', set: 'butce_erte', if: 'deniz_bilir' },
        { t: '“Avizeli olan.” Toplantıyı sorunca konuyu değiştir.', to: 'b5c', set: 'davetiye_sec', if: '!deniz_bilir' },
        { t: '“Toplantı uzun sürdü. Yarın anlatırım.”', to: 'b5c', set: 'davetiye_erte', guven: { deniz: -1 }, if: '!deniz_bilir' }] },

    b6: { set: 'ev', mood: 'gece', soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Saat dokuzda telefonun çalıyor. Ekranda Sarp’ın adı var. Açıyorsun; sesi fısıltı gibi.'],
      ['sarp', 'Rahatsız etmiyorum değil mi? Ya, bir şey soracağım. Hakan Bey makrodaki İptaller sayfasını silmemi istedi. “Gereksiz, kafa karıştırıyor,” dedi.'],
      ['sarp', 'Makro zaten açılmıyor, şifre sende. Hakan Bey sinirden telefonu masaya vurdu bugün.', 'makro_sifre'],
      [N, 'İptaller sayfasını sen eylülde eklemiştin. Her iptal tarihiyle, bayisiyle, satış temsilcisiyle orada duruyor.'],
      ['sarp', 'Bir de... Hakan Bey bugün bana senin eylül maillerini sordu. “Ona bir şey yazdı mı, sana bir şey anlattı mı,” dedi.'],
      [N, 'Arkada bir televizyon sesi geliyor, sonra bir balkon kapısı kapanıyor. Annesi duymasın diye dışarı çıkmış.'],
      ['sarp', 'Sen olsan ne yapardın? Gerçekten soruyorum.']],
      ipucu: 'Sarp’a ne söylersen yapar. Sorun, bunun ona neye mal olacağı.',
      choices: [
        { t: '“Silme. Bir kopyasını al, kimseye söyleme.”', to: 'b7', set: 'k2_iptal_sakla', guven: { sarp: +1 },
          buyuk: 'İptaller sayfasının bir kopyası artık Sarp’ta.' },
        { t: '“Sil. Senin başın yanmasın.”', to: 'b7', set: 'k2_iptal_sil',
          buyuk: 'Sarp’a sayfayı silmesini söyledin. Bir kanıt daha eksildi.' },
        { t: '“Beni bir daha bu işler için arama Sarp.”', to: 'b7', set: 'k2_sarp_kapat', guven: { sarp: -1 },
          buyuk: 'Sarp’la arandaki kapıyı kapattın.' }] },

    b7: { set: 'ev', mood: 'gece', lines: [
      ['sarp', 'Tamam. Alırım. Bir yerde dursun.', 'k2_iptal_sakla'],
      ['sarp', 'Peki. Haklısın galiba.', 'k2_iptal_sil'],
      [N, 'Sarp bir şey diyecek gibi oluyor, sonra “Peki,” deyip kapatıyor.', 'k2_sarp_kapat'],
      [N, 'Deniz salonun kapısında duruyor, elinde iki fincan ıhlamur. “Kimdi?” diye soruyor. “Sarp,” diyorsun.', 'deniz_bilir'],
      [N, 'Deniz salonun kapısında duruyor. “Kimdi o saatte?” diye soruyor. “İşten,” diyorsun. Artık bir işin yok ama.', '!deniz_bilir'],
      [N, 'Beyan formu “imzalandı” diye yeşile dönüyor. Tuna Bey on dakika sonra tek kelimeyle cevap yazıyor: “Teşekkürler.”', 'beyan_imza'],
      [N, 'Tuna Bey cevap yazmıyor. Yalnızca okundu bilgisi geliyor, saat dokuz kırkta.', 'beyan_yok'],
      [N, 'Gece yarısına doğru Eda yazıyor: “Uyuma. Netra ilan açacakmış. Senin pozisyonuna. Yarın göreceksin.”'],
      [N, 'Pozisyonunuz kaldırılmıştır, demişlerdi. Kaldırılan bir pozisyona ilan açılmaz.'],
      [N, 'Deniz yatak odasından sesleniyor: “Perşembe Maslak’ta öğle yemeği, unutma!” Perşembe o binanın önünde ne söyleyeceğini hâlâ bilmiyorsun.', 'persembe_gel'],
      [N, 'Deniz yanına gelip telefonunu elinden alıyor. “Yarın da bir gün,” diyor ve ışığı kapatıyor.', 'deniz_bilir']],
      son: true, gelecek: 'Yarın sabah Netra, kaldırdığı pozisyon için ilan açacak.' },

    // ---- genişletme (2026-12): turnike, Nevzat Bey'in telefonu, değerleme kartı, IT beyanı
    b2c: { set: 'sokak', soru: 'Şükrü Abi’ye ne diyorsun?', lines: [
      [N, 'Kristal Kule’nin döner kapısından giriyorsun. Elin kendiliğinden cebine gidiyor ve yaka kartını turnikeye okutuyorsun.'],
      [N, 'Turnike kırmızı yanıyor, kısa ve tiz bir ses çıkarıyor. Arkandaki iki kişi duraksıyor, biri iç çekip yan turnikeye geçiyor.'],
      [N, 'Güvenlik masasından gündüz görevlisi Şükrü Abi kalkıp yanına geliyor. Altı yıldır her sabah sana “Hayırlı mesailer” der.'],
      [N, '“Kart iptal görünüyor,” diyor alçak sesle. Masadaki ekranı gösteriyor: senin fotoğrafın, altında kırmızı harflerle “Binaya alınmayacak.”'],
      [N, '“Hakan Bey dün akşam kendisi getirdi bunu,” diyor. “Valla ben de anlamadım. Altı yılda bir kere sesini yükselttiğini görmedim senin.”']],
      ipucu: 'Kapıdaki adam kimseye bir şey borçlu değil. Ama binaya kimin girip çıktığını hep o görür.',
      choices: [
        { t: 'Numaranı bir kâğıda yaz. “Bir şey görürsen ararsın, değil mi abi?”', to: 'b3', set: 'sukru_dost' },
        { t: 'Kartı kordonuyla uzat. “Sen al abi. Bende dursa ne olacak?”', to: 'b3', set: 'kart_iade' },
        { t: 'Bir şey deme. Döner kapıdan geri çık.', to: 'b3', set: 'sukru_yok' }] },

    b3d: { set: 'kafe', soru: 'Nevzat Bey için yalan söylüyor musun?', lines: [
      [N, 'Nevzat Bey kapıya varmadan telefonu çalıyor. Ekrana bakınca yüzü bir anda değişiyor.'],
      [N, '“Eşim,” diyor ve telefonu sana doğru tutuyor. “Bugün bölge toplantısı var dedim. Arkada fincan sesi duyarsa anlar.”'],
      [N, '“Bir şey anlatman gerekmiyor. Ben açınca ‘Nevzat Bey, sunuma geçiyoruz’ de, yeter.”'],
      [N, 'Telefon çalmaya devam ediyor. Yusuf tezgâhta bardak kurulamayı bırakmış, ikinize bakıyor.']],
      ipucu: 'Başkasının yalanına ortak olmak kolaydır. Zor olan, akşam kendi evine dönünce aynı şeyi yapmamaktır.',
      choices: [
        { t: '“Nevzat Bey, sunuma geçiyoruz!” Yüksek sesle söyle.', to: 'b3d2', set: 'nevzat_yalan' },
        { t: '“Ben söylemem Nevzat Bey. Ama siz bugün söyleyin.”', to: 'b3d2', set: 'nevzat_soyle' },
        { t: 'Kalk, tezgâha Yusuf’un yanına git. Bu senin işin değil.', to: 'b3d2', set: 'nevzat_uzak' }] },

    b3d2: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Telefonun öbür ucunda bir an sessizlik oluyor. Sonra Nevzat Bey “Tamam hanım, akşam konuşuruz,” deyip kapatıyor. Teşekkür etmiyor, yalnızca başını eğiyor.', 'nevzat_yalan'],
      [N, 'Nevzat Bey telefona uzun uzun bakıyor. Sonra açıyor ve “Ben bir kafedeyim,” diyor. Sesi titremiyor. Kapıdan çıkarken hâlâ konuşuyor.', 'nevzat_soyle'],
      [N, 'Tezgâhın arkasından Nevzat Bey’in telefonu açmadan cebine koyduğunu görüyorsun. Çay soğuyor.', 'nevzat_uzak'],
      ['yusuf', 'Dört aydır her sabah aynı saatte çalar o telefon hocam. Bugün ilk defa açtı.', 'nevzat_soyle'],
      ['yusuf', 'Hocam siz de mi evde bir şey saklıyorsunuz? Yok, sormadım say.', 'k1_deniz_sakla'],
      [N, 'Yusuf deftere bir şey not ediyor ve önüne yeni bir çay bırakıyor. Hesaba yazmıyor.']],
      next: 'b3e' },

    b4c: { set: 'kafe', on: ['yusuf'], soru: 'Kartı ne yapıyorsun?', lines: [
      [N, 'Yusuf depoya süt almaya iniyor. O sırada kapıdan bej trençkotlu bir adam giriyor, elinde küçük bir lazer metre var.'],
      [N, 'Kimseye bir şey sormadan duvardan duvara ölçüyor, tavanın yüksekliğine bakıyor, tezgâhın fotoğrafını çekiyor.'],
      [N, 'Çıkarken masana bir kartvizit bırakıyor. “Rıza Bey’e iletirsiniz,” diyor. Kartta “Gayrimenkul Değerleme Uzmanı” yazıyor.'],
      [N, 'Kartın arkasına tükenmez kalemle yazılmış: “Perşembe 14.00, ekspertiz. Kiracı bilgilendirilmedi.”'],
      [N, 'Depodan Yusuf’un ayak sesleri geliyor. Elinde iki koli süt, ıslık çalıyor.']],
      ipucu: 'Yusuf bu kafeyi kendi evi gibi işletiyor. Kâğıtta yazan, evin satılık olabileceği.',
      choices: [
        { t: 'Kartı Yusuf’a göster. “Bunu bilmen lazım.”', to: 'b4d', set: 'degerleme_soyle', guven: { yusuf: +1 } },
        { t: 'Kartı cüzdanına koy. Önce dayısının ne düşündüğünü anla.', to: 'b4d', set: 'degerleme_sakla' },
        { t: 'Kartı masada bırak. Yusuf kendisi bulsun.', to: 'b4d', set: 'degerleme_birak' }] },

    b4d: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Yusuf kartı iki kere okuyor. Koliler hâlâ kucağında. Sonra kolileri yere bırakıp telefonunu çıkarıyor, ama kimseyi aramıyor.', 'degerleme_soyle'],
      ['yusuf', 'Dayım bana “satsak mı” diyordu. Sormuyormuş yani. Haber veriyormuş.', 'degerleme_soyle'],
      ['yusuf', 'Sağ olun hocam. Biri söylemese perşembe adamı kapıda bulacaktım.', 'degerleme_soyle'],
      [N, 'Kartı cüzdanının arka gözüne sokuyorsun. Yusuf kolileri yerleştirirken ıslığını sürdürüyor.', 'degerleme_sakla'],
      [N, 'Yusuf masayı silerken kartı görüyor, okuyor, sonra sessizce önlüğünün cebine koyuyor. Islık kesiliyor.', 'degerleme_birak'],
      ['yusuf', 'Bunu kim bıraktı hocam? Siz mi gördünüz?', 'degerleme_birak'],
      [N, '“Bir adam,” diyorsun. Yusuf başka bir şey sormuyor, ama o öğleden sonra müziği de açmıyor.', 'degerleme_birak']],
      next: 'b5' },

    b5c: { set: 'ev', mood: 'gece', soru: 'Beyanı imzalıyor musun?', lines: [
      [N, 'Deniz duşa girdiğinde telefonuna IT’den Tuna Bey’in maili düşüyor. Konu satırı: “Kişisel cihaz beyanı, acil.”'],
      [N, 'Ekteki formda tek bir cümle var: “Kişisel cihazlarımda Netra’ya ait hiçbir belge, ekran görüntüsü ya da veri bulunmamaktadır.” Altında e-imza kutusu.'],
      [N, 'Mailin son satırı: “Yarın 12.00’ye kadar imzalanmayan beyanlar hukuk birimine iletilecektir.”'],
      [N, 'Telefonunun galerisinde eylül mailinin ve iptal listesinin fotoğrafları duruyor. Formu imzalarsan bunlar yalan olur.', 'k1_dosya_foto'],
      [N, 'Kişisel adresine yolladığın mailleri zaten gördüler. Bu form senden bir itiraf istiyor, ya da bir yalan.', 'k1_dosya_mail'],
      [N, 'Telefonunda Netra’ya ait tek bir belge yok. İmzalamak doğru; yine de bu kadar acele etmeleri tuhaf.', 'k1_dosya_yok']],
      ipucu: 'Bir imza bu gece işini kolaylaştırır. Ama altına attığın her cümle bir gün masaya konur.',
      choices: [
        { t: 'İmzala. Tartışacak gücün yok.', to: 'b6', set: 'beyan_imza' },
        { t: 'Cevap yaz: “Avukatımla görüşmeden hiçbir belge imzalamayacağım.”', to: 'b6', set: 'beyan_yok' }] },

    b4e: { set: 'kafe', soru: 'Ne yapıyorsun?', lines: [
      [N, 'Saat üçte kapının çanı çalıyor. Yirmi üçüncü kattan dört kişi kahve molasına inmiş; en önde pazarlamadan Ayla Hanım.'],
      [N, 'Seni bir kafenin köşesinde, önünde dizüstü bilgisayarınla görünce adımı yarıda kalıyor.'],
      [N, 'Arkasındakiler henüz fark etmedi. Masadaki menü tam yüzünü kapatacak büyüklükte.']],
      ipucu: 'Yukarıda seni konuşacaklar. Ne konuşacaklarını sen seçiyorsun.',
      choices: [
        { t: 'Kalk, selam ver. “Hoş geldiniz, kahvesi iyidir.”', to: 'b4f', set: 'selam_ver' },
        { t: 'Menüyü kaldır, arkasına saklan.', to: 'b4f', set: 'menu_saklan' }] },

    b4f: { set: 'kafe', lines: [
      [N, 'Ayla Hanım önce şaşırıyor, sonra gelip elini sıkıyor. “Biz de bir şey anlamadık,” diyor. Arkadakiler başını sallıyor; ikisi gözlerini kaçırıyor.', 'selam_ver'],
      [N, 'Giderken Ayla Hanım kulağına eğiliyor: “Senin masanı daha boşaltmadılar. Sandalyeyi aldılar sadece.”', 'selam_ver'],
      [N, 'Menünün arkasında on dakika bekliyorsun. Ayla Hanım çıkarken Yusuf’a “Bu menü niye ters?” diye soruyor. Yusuf “Yeni tasarım,” diyor.', 'menu_saklan'],
      [N, 'Kapı kapanınca Yusuf menüyü elinden alıp düzeltiyor. Hiçbir şey söylemiyor ama dudağının kenarı kıpırdıyor.', 'menu_saklan']],
      next: 'b4b' }
  }
};
