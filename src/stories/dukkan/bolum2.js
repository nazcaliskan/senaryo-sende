import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 2: "Menüde Avokado Yok"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: apartman (Hikmet Bey'in apartmanı, Bomonti), kafe (dükkân), sokak (dükkân önü).
// KARAKTERLER: ozan, emre, riza, sevgul, melis, tuncay, kerem.
// Okunan önceki bayraklar: tabela_eski / tabela_yeni / tabela_ikisi, emekli_soz / emekli_zam / emekli_saka, tuncay_ziyaret / tuncay_ayran / tuncay_yok,
//   kerem_tost / kerem_ceza / kerem_tartis, melis_fikir / melis_bedava / melis_para, anne_gercek.
// Bu bölümün bayrakları:
//   ozan_not / ozan_soru / ozan_kapi              Hikmet Bey'in kapısında Ozan
//   emre_isci / emre_staj / emre_yok              Emre'yi işe almak
//   menu_avokado / menu_klasik / menu_hibrit      menü
//   kasar_ucuz / kasar_kars / kasar_ortak         kaşar tedarikçisi
//   kerem_mutfak / kerem_resmi / kerem_saka       Kerem'in hijyen kontrolü

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Maslak’taki işini bırakıp Rıza Dayı’nın kırk yıllık büfesini devraldın.'],
    ['Emekli tostunu otuz liradan sattın. Söz söz.', 'emekli_soz'],
    ['Emekli tostuna zam yaptın. Kasketli amca lokumunu geri aldı.', 'emekli_zam'],
    ['Melis öğlen geldi. Tostu senden.', 'melis_bedava'],
    ['Gece kepengin altından ev sahibi Hikmet Bey’in zarfı çıktı: ya kırk beş bin kira ya üç ayda tahliye.']],
  gorevler: [
    { id: 'd2_menu', ad: 'Menü savaşı', alt: 'Kira üç katına çıktı. Ya menü değişecek ya kasa. Mahalleyi kaybetmeden ikisini de kurtar.',
      adimlar: [{ id: 'emre', ad: 'Bir eleman bul' }, { id: 'denetim', ad: 'Zabıta denetiminden alnının akıyla çık' }, { id: 'video', ad: 'Emre’nin videosuna doğru ayarı ver' }], gerek: 2,
      odul: { guven: { kasa: +1 }, not: 'Kasan biraz rahatladı · sezon ipucu: Bomonti’deki kibar yeğen fazla kibar.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, Tuncay'ın gece sesi), Rıza Dayı'yla eleman ilanı (g2riza, uzun
    // konuşma), Kerem'in denetimi (g2kanit), Emre'nin video taslağı (g2emre, sohbet).
    g2soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Bir kepenk iniyor. Gıcırtısı bütün sokağa yayılıyor.'],
      [N, 'Karşı kaldırımdan bir ses: “Avokado ha?” Bir kokoreççi önlüğünü çıkarıyor, kahkahası kepenkten yüksek.'],
      [N, 'Kara tahtada yarım silinmiş bir kelime kalmış: “Lat...” Gerisi tebeşir tozu.'],
      [N, 'Bu gece sesine varmak için önce bir zabıtayı buzdolabının arkasına baktırman gerekecek.']],
      next: 'b0' },

    g2riza: { set: 'kafe', on: ['riza', 'sevgul'], tepki: [
      { satir: 1, secenekler: [{ t: 'Haklısın dayı.', y: 1, cevap: 'Tabii haklıyım. Kırk yıl.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Abartma dayı.', y: -1, cevap: 'Abartmıyorum. Eksik bile söylüyorum.' }] },
      { satir: 9, secenekler: [{ t: 'Çok güzel söz.', y: 1, ifade: 'gulumse', cevap: 'Benim değil. Babamın.' }, { t: 'Not alıyorum.', y: 0 }, { t: 'Bu nasıl ölçü?', y: -1, ifade: 'saskin', cevap: 'En doğru ölçü.' }] }], lines: [
      [N, 'İlanı cama yapıştırıyorsun. Rıza Dayı taburesinden okuyor. Gözlüğünü takıyor, çıkarıyor, yine takıyor.'],
      ['riza', 'Eleman aranıyor. Bu kadar mı? Kırk yılda üç eleman aldım. Üçü de bu yazıyla gelmedi.'],
      [N, '“Nasıl geldiler dayı?” diyorsun.'],
      ['riza', 'Biri yağmurda kapıya sığındı, kaldı. Biri tost çalarken yakalandı, kaldı. Biri Sevgül’ün yeğeniydi, mecburen kaldı.'],
      [N, 'Sevgül Teyze çayını tabağa döküyor, üflüyor. “Yeğenim çok iyi çocuktu” diyor. “Sadece biraz uyurdu.”'],
      ['riza', 'Biraz mı? Tost makinesinin başında uyurdu. Makine yanardı, o uyurdu.'],
      [N, '“Peki nasıl birini arıyorum?” diyorsun. Rıza Dayı bir süre sokağa bakıyor.'],
      ['riza', 'Eli sıcak olacak. Kaşarı ince kesmeyecek. Bir de emekliye “amca” diyecek, “müşteri” demeyecek.'],
      [N, '“CV’sine mi bakayım?” diyorsun. Rıza Dayı gülüyor, öksürüyor, gülüyor.'],
      ['riza', 'CV’ye değil. Çayı nasıl karıştırdığına bak. Kaşıkla bardağa vuran telaşlıdır. Vurmadan karıştıran sabırlı.'],
      [N, 'O sırada kapıda birinin gölgesi beliriyor. Uzun boylu, sırtında bir halka ışık. Rıza Dayı gözlüğünü takıyor.'],
      ['riza', 'Bak. Biri geldi. Bakalım bu hangisi: yağmur mu, hırsız mı, yeğen mi?']],
      next: 'b1' },

    g2kanit: { set: 'kafe', on: ['kerem'], lines: [
      ['kerem', 'Mutfak tamam. Şimdi evrak. Fiyat listesi, ruhsat, hijyen. Yönetmelik ne diyorsa o. Göster bakalım.']],
      ipucu: 'Kerem kuralları sever. En eski belge bile, kurala uyuyorsa, Kerem’in kalbini yumuşatır.',
      oyun: { tur: 'kanit', kim: 'kerem', soru: 'Zabıta Kerem’e hangi belgeyi gösteriyorsun?', esyalar: [
        { id: 'ruhsat', ad: 'Rıza Dayı’nın 1984 ruhsatı', t: 'Sararmış, daktiloyla yazılmış, mühürlü. Köşesinde bir çay lekesi.', sonuc: 'dogru', tepki: 'Kerem ruhsatı ışığa tutuyor. “Daktilo” diyor. “Mühür ıslak. Geçerli.” Sesinde bir saygı var. Belki biraz da hayranlık.' },
        { id: 'tahta', ad: 'Kara tahtadaki fiyatlar', t: 'Tebeşirle yazılmış. Biraz silik. Emekli tostu en altta.', sonuc: 'yanlis', tepki: 'Kerem başını sallıyor. “Görünür yerde, okunaklı, tarihli. Bunun tarihi yok.” Defterine bir şey yazıyor.' },
        { id: 'tost', ad: 'Sıcak bir tost', t: 'Kaşarlı. Yeni çıktı. Kokusu belgeden güçlü.', sonuc: 'komik', tepki: 'Kerem tosta bakıyor. Sonra deftere. Sonra tosta. “Bu bir belge değil” diyor. Ama tostu alıyor.' },
        { id: 'fatura', ad: 'Avokado faturası', t: 'Bir kasa avokado. Bir kasa daha avokado.', if: 'menu_avokado', sonuc: 'komik', tepki: 'Kerem faturayı okuyor. “Avokado gıda maddesi” diyor. “Yasal. Ama neden?”' }],
        sonucMetni: { dogru: 'Kerem defterini kapatıyor. “Denetim tamam” diyor. Çıkarken kapıda bir an duruyor. Tost kokusuna dönüp bakıyor.', yanlis: 'Kerem uyarı yazıyor. Ceza değil, uyarı. Kerem’in dilinde bu bir iltifat.', komik: 'Kerem tostu yedi. Denetim yarın devam edecek. Muhtemelen öğlen.' } },
      choices: [
        { t: 'Zabıta denetiminden alnının akıyla çıktın.', to: 'b4e', sonuc: 'dogru', adim: 'd2_menu.denetim', guven: { kerem: +1 } },
        { t: 'Zabıta denetiminden uyarıyla çıktın.', to: 'b4e' }] },

    g2emre: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Akşama doğru telefonun titriyor. Emre. Aynı dükkânın içinden, üç metre öteden yazıyor. Yüzüne bakmaya utanıyor.']],
      ipucu: 'Emre’nin videosu ya Rıza Dayı’yı güldürecek ya mahalleyi kızdıracak. Ayarı sen ver.',
      oyun: { tur: 'sohbet', kim: 'emre', soru: 'Emre video taslağını onaya gönderdi.', akis: [
        ['emre', 'video taslak hazır. başlık: “40 YILLIK TOSTÇU AVOKADOYU İLK KEZ GÖRÜYOR”'],
        ['emre', 'rıza amcanın yüzü efsane. kaşları böyle bir oldu'],
        { secenek: [
          { t: 'Başlık güzel ama Rıza Dayı’ya sormadan atma.', y: 1, cevap: [['emre', 'haklısın. sorayım. ya hayır derse?'], ['emre', 'hayır demez di mi']] },
          { t: 'At gitsin, ne olacak.', y: 0, cevap: [['emre', 'atıyorum. yani atacağım. parmağım butonda']] },
          { t: 'Rıza Dayı’yla dalga geçme.', y: -1, cevap: [['emre', 'dalga değil saygı. saygı içerikli dalga']] }] },
        ['emre', 'bir de latte art denedim. atatürk yapacaktım'],
        ['emre', 'patates oldu'],
        { secenek: [
          { t: 'Patatesi de at. İnsanlar dürüstlüğü sever.', y: 1, cevap: [['emre', 'dürüst patates. bu bir seri olur']] },
          { t: 'Yarın tekrar dene, kahve bizden.', y: 1, cevap: [['emre', 'süt bitti ama. sevgül teyze sütü içti']] },
          { t: 'Latteyi bırak, tost bas.', y: -1, cevap: [['emre', 'tamam. ama kalbim lattede']] }] }],
        sonucMetni: { iyi: 'Emre bir kalp gönderiyor. Sonra Rıza Dayı’ya gidip telefonu gösteriyor. Rıza Dayı’nın kaşları yine bir oluyor.', orta: 'Emre videoyu taslaklara kaydetti. Ne zaman atacağını kimse bilmiyor. Emre de.', kotu: 'Emre “tamam patron” yazdı. Noktayla. Emre nokta koymaz.' } },
      choices: [
        { t: 'Emre’nin videosuna ayar verdin.', to: 'b4d', sonuc: 'iyi', adim: 'd2_menu.video' },
        { t: 'Emre’nin videosuna göz attın.', to: 'b4d' }] },

    b0: { set: 'apartman', bolum: 'Bölüm 2 · Menüde Avokado Yok', on: ['ozan'], lines: [
      [N, 'Sabah yedi. Bomonti’de yeni bir site. Kapıda güvenlik, lobide şelale, asansörde müzik. Hikmet Bey’in dairesi on dördüncü katta. Bir tost dükkânının kirasıyla yaşayan bir adam on dördüncü katta oturuyor.'],
      [N, 'Kapıyı çalıyorsun. Bir süre ses yok. Sonra ayak sesleri. Kapı açılıyor. Hikmet Bey değil. Yirmi yedi yaşlarında biri. Eşofman takımı, yeni spor ayakkabı, elinde protein shake. Saçı yanlardan kazınmış, üstü jöleli.'],
      ['ozan', 'Buyrun? Dayım yok. Sabah yürüyüşünde. Siz kimsiniz?'],
      [N, 'Kendini tanıtıyorsun. Rıza’nın Yeri. Kiracı. Mektup. Adamın gözleri bir an parlıyor. Sonra gülümsüyor, geniş, satıcı gülümsemesi.'],
      ['ozan', 'Ah! Feriköy’deki köşe dükkân! Ben Ozan. Hikmet Bey’in yeğeni. Dayım bahsetti. Çok güzel lokasyon orası. Köşe parsel, iki cephe, ayak trafiği yüksek, metroya dört dakika. Çok değerli bir nokta.'],
      [N, 'Ayak trafiği. Lokasyon. Köşe parsel. Bu kelimeleri bir yerden tanıyorsun. Maslak’ta, bir perakende zincirinin sunumunda. Bir emlakçı böyle konuşmaz. Bir zincir böyle konuşur.'],
      ['ozan', 'Kira konusunu dayımla konuşun tabii. Ben karışmam. Ama piyasa değişti, biliyorsunuz. O bölgeye büyük markalar giriyor. Kira da ona göre.'],
      [N, 'Ozan protein shake’ini çalkalıyor. Kapının arkasında, portmantoda bir ceket asılı. Turuncu bir yaka kartı sarkıyor cebinden. Bir logo. Bir tost dilimi.'],
      [N, 'Ozan’ın eli kapının kolunda. Aralık daralıyor. Bir şey diyeceksen şimdi.']],
      ipucu: 'Bu kapının arkasında biri ya bilgi saklıyor ya da bilgi topluyor. Ona nasıl davrandığın, onun sana nasıl davranacağını belirler.',
      sure: 9,
      choices: [
        { t: '“Dayınıza bir not bırakayım.” Kibar ol, git.', to: 'b0b', set: 'ozan_not', varsayilan: true },
        { t: '“Ozan Bey, siz nerede çalışıyorsunuz? Ceketinizdeki kart tanıdık geldi.”', to: 'b0b', set: 'ozan_soru' },
        { t: '“Büyük markalar mı? Hangi büyük marka, Ozan Bey?” Kapıya bir adım at.', to: 'b0b', set: 'ozan_kapi', guven: { kasa: -1 } }] },

    b0b: { set: 'apartman', on: ['ozan'], lines: [
      [N, 'Bir kâğıda numaranı yazıyorsun. “Konuşmak istiyorum, Rıza’nın yeğeni.” Ozan kâğıdı alıyor, katlıyor, cebine koyuyor. “İletirim” diyor. Kapıyı kapatırken telefonunu çıkarıyor. Kime yazacak?', 'ozan_not'],
      [N, 'Ozan’ın gülümsemesi bir an donuyor. Portmantoya bakıyor. Yaka kartını ceketin cebine itiyor. “Danışmanlık” diyor. “Perakende danışmanlığı. Serbest.” Sonra kapıyı biraz kapatıyor. “Dayıma söylerim geldiğinizi.”', 'ozan_soru'],
      [N, 'Serbest perakende danışmanı. Bir tost dilimi logolu yaka kartıyla. Dün gece dükkânının fotoğrafını çeken siyah arabanın camında aynı logo vardı.', 'ozan_soru'],
      [N, 'Ozan bir adım geri çekiliyor. Kapıyı kapatmaya başlıyor. “Ben bilmem” diyor. “Dayıma sorun. Ben sadece burada kalıyorum.” Kapı yüzüne kapanıyor. Gülümsemesi son anda yok oluyor.', 'ozan_kapi'],
      [N, 'Kapının öbür tarafından Ozan’ın sesi geliyor, telefonda, fısıltıyla: “Kiracı geldi. Evet, tostçu. Sinirli. Hayır, bir şey söylemedim.” Fısıltı bir apartman koridorunda fısıltı değildir.', 'ozan_kapi'],
      [N, 'Asansörle iniyorsun. Müzik çalıyor, hafif bir caz. Aynada kendine bakıyorsun. Saat yedi buçuk. Dükkân sekizde açılacak. Rıza Dayı taburesinde seni bekliyor. Emekliler kuyrukta.'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara. “Merhaba! Barista ilanınızı gördüm. Ben Emre. Latte art yapabiliyorum. TikTok’ta yirmi bin takipçim var. Bugün gelebilir miyim? 🙏”'],
      [N, 'Barista ilanı. Dün gece Melis’in tablosundaki üçüncü öneri: kahve. Kahve satarsan tost zararını kapatırsın. Ama kahve makinesi yok. Barista yok. Sadece bir semaver.']],
      next: 'b0c' },

    b0c: { set: 'sokak', on: ['riza'], lines: [
      [N, 'Bomonti’den dönerken Rıza Dayı’yı arıyorsun. Hastaneden çıkalı iki hafta oldu, ama her sabah dükkânda. Doktor “dinlen” dedi. Rıza Dayı “dükkân benim dinlenme yerim” dedi.'],
      ['riza', 'Ozan’ı mı gördün? Hikmet’in yeğenini? O çocuk küçükken buraya gelirdi. Tost yerdi, parasını Hikmet öderdi. Ayda bir. Hikmet öderdi ama Ozan her seferinde bir de çikolata isterdi. Bedava.'],
      ['riza', 'Şimdi plaza adamı olmuş. TostLab mı ne. Gurme tost. Tostun gurmesi mi olur? Tost tosttur. Ya iyi tost ya kötü tost.'],
      [N, 'Rıza Dayı telefonda öksürüyor. Uzun. Sonra devam ediyor, sesi biraz kısık.'],
      ['riza', 'Bir de doktora gittim bugün. Gizlice. Teyzene söyleme. Kalp yine yorgunmuş. “Tuz yok, kaşar yok, stres yok” dedi. Kaşar yok! Kırk yıl kaşar sattım, şimdi yiyemeyeceğim. Hayatın cilvesi.'],
      [N, 'Dükkâna varıyorsun. Rıza Dayı taburesinde. Elinde bir tost. Kaşarlı. Seni görünce tostu arkasına saklıyor. Yetmiş yaşında bir adam, bir tostu arkasına saklıyor, yakalanmış bir çocuk gibi.'],
      ['riza', 'Bu benim değil. Sevgül’ün. Tutuyorum ona.'],
      [N, 'Sevgül Teyze taburesinden: “Benim değil Rıza! Yalan söyleme!” Rıza Dayı tostu sana uzatıyor. “Al” diyor. “Sen ye. Ben kokusunu alayım. Doktor koku yasak demedi.”'],
      [N, 'Tostu yiyorsun. Rıza Dayı kokluyor. Gözlerini kapatarak. Kırk yıllık kaşarın kokusu. Sonra gözlerini açıyor. “Avokado yapacaksın değil mi?” diyor. “Biliyorum. Gençler avokado ister. Yap. Ama benim makinemde yapma. Makine küser.”']],
      next: 'b0d' },

    b0d: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Dükkânın camına bir kâğıt yapıştırıyorsun. Kalın keçeli kalemle: “ELEMAN ARANIYOR. Tost bilen, çay demleyen, mahalleyi seven.” Rıza Dayı okuyor. “Mahalleyi seven kısmını sil” diyor. “Kimse sevmez. Herkes alışır.”'],
      [N, 'Birinci aday sekiz buçukta geliyor. Otuz beş yaşında, takım elbiseli, elinde bir dosya. CV’sini uzatıyor. Altı sayfa. “Kurumsal deneyim. Proje yönetimi. Paydaş iletişimi.” Bir plazadan kaçmış. Senin gibi.'],
      [N, 'Ona bir tost yapmasını söylüyorsun. Adam tost makinesine bakıyor. Uzun. Sonra soruyor: “Bunun bir kullanım kılavuzu var mı? Bir süreç dokümanı?” Rıza Dayı taburesinden kahkahayı basıyor. Adam dosyasını alıp gidiyor. Kapıda dönüyor. “Başarılar” diyor. “Gerçekten. Ben yapamadım.”'],
      [N, 'İkinci aday dokuzda. Yetmişlerinde bir amca. Emekli albay. Dimdik. “Tost bilirim” diyor. “Kırk yıl orduda. Sabah altıda bin kişiye tost yaptırdım.” Makinenin başına geçiyor. Bir tost yapıyor. Kusursuz. Askerî düzende kesilmiş, köşeleri doksan derece.'],
      ['sevgul', 'Albayım, tostunuz çok güzel ama maaş az. Emekli maaşınızdan az.'],
      [N, 'Albay maaşı soruyor. Söylüyorsun. Albay bir süre düşünüyor. “Maaş istemem” diyor. “Bir tabure isterim. Sabahları. Bir de bir çay. Kırk yıl emir verdim. Artık emir almak istiyorum. Siz bana emir verin, ben tost yapayım.”'],
      [N, 'Rıza Dayı albaya bakıyor. Albay Rıza Dayı’ya. İki yetmişlik adam. Rıza Dayı bir tabure gösteriyor. Sevgül Teyze’nin yanındaki. “Otur” diyor. “Tost yapma. Otur. Konuşuruz. Bizim burada eleman değil, meclis üyesi lazım.” Albay oturuyor. Çay geliyor. Albay meclise katıldı.'],
      [N, 'Üçüncü aday dokuz buçukta. On altı yaşında bir çocuk, kaykay kolunun altında. “TikTok için mi eleman arıyorsunuz?” diyor. Hayır diyorsun. Çocuk omuz silkiyor. “O zaman size göre değilim” diyor ve gidiyor.'],
      [N, 'Saat dokuz elli. Kâğıt camda. Albay taburede. Rıza Dayı gazete okuyor. Kimse gelmiyor. Sonra kapının önünde bir gölge. Uzun. Çok uzun.']],
      next: 'g2riza' },

    b1: { set: 'kafe', on: ['emre', 'riza', 'sevgul'], lines: [
      [N, 'Saat on. Dükkânın kapısında biri. Yirmi dört yaşında, uzun boylu, sırık gibi. Saçı topuz, kulağında üç küpe, tişörtünde “Coffee Is My Love Language” yazıyor. Elinde bir halka ışık. Halka ışık. Bir iş görüşmesine halka ışıkla gelmiş.'],
      ['emre', 'Merhaba! Emre ben. Mesaj atmıştım. Vay, burası çok otantik! Çok retro! Şu semaver! Şu takvim! Bunu çekebilir miyim? Hiç kimse böyle bir yer çekmedi!'],
      [N, 'Emre telefonunu kaldırıyor, halka ışığını yakıyor, dükkânı çekmeye başlıyor. Sevgül Teyze kameraya bakıyor, saçını düzeltiyor. Rıza Dayı kapıdan bakıyor, kaşlarını çatıyor.'],
      ['riza', 'Bu ne? Bu çocuk kim? Neyi çekiyor?'],
      ['emre', 'Amca, sizi çekiyorum! Siz çok karizmatiksiniz! Bıyık, yelek, tabure! Takipçilerim bayılacak!'],
      [N, 'Rıza Dayı bir an şaşırıyor. Sonra bıyığını sıvazlıyor. Kameraya dönüyor. Ciddi bir poz veriyor. Bir mahalle büyüğünün pozu. Emre bayılıyor.'],
      [N, 'Emre’ye kahve makinesi olmadığını söylüyorsun. Emre omuz silkiyor. “Ben getiririm” diyor. “Benim evde bir tane var. Espresso. İtalyan. Annemden kaldı. Annem İtalya’da yaşıyor. Uzun hikâye.”'],
      [N, 'Bir barista, bir kahve makinesi, yirmi bin takipçi. Ama bir maaş. Asgari ücret kasanın üçte biri. Ya da stajyer gibi, az para, çok deneyim. Ya da hiç almazsın, Emre müşteri olarak gelip gider, yine çeker.'],
      ['sevgul', 'Bu çocuk konuşkan. Konuşkan çocuk müşteri çeker. Rıza da konuşkandı gençken. Bak şimdi ne hale geldi.']],
      ipucu: 'Emre bir fırsat ve bir risk. Onu nasıl işe aldığın, dükkânın internette nasıl görüneceğini ve kasanın nasıl dayanacağını belirler.',
      choices: [
        { t: '“Asgari ücret, sigortalı. Kahve makineni getir, yarın başla.”', to: 'b1b', set: 'emre_isci', adim: 'd2_menu.emre', guven: { kasa: -1, mahalle: +1 } },
        { t: '“Yarı zamanlı stajyer. Az para, çok tost. Satış primi var.”', to: 'b1b', set: 'emre_staj', adim: 'd2_menu.emre', guven: { kasa: +1 } },
        { t: '“Kusura bakma Emre, şimdilik kimseyi alamam. Ama gel, tost ye, çek.”', to: 'b1b', set: 'emre_yok', guven: { kasa: +1 } }] },

    b1b: { set: 'kafe', on: ['emre', 'riza', 'melis'], lines: [
      [N, 'Emre sana sarılıyor. Halka ışık yere düşüyor. “Sigortalı mı? Gerçekten mi? Hayatımda ilk defa sigortalı iş!” Sevgül Teyze alkışlıyor. Rıza Dayı başını sallıyor, “iyi” diyor, “iyi bir şey yaptın.”', 'emre_isci'],
      [N, 'Emre bir an düşünüyor. Sonra gülümsüyor. “Prim” diyor. “Satış primi. Bunu takipçilerime anlatırım. ‘Girişimci barista.’” Elini uzatıyor. Sıkışıyorsunuz. Emre’nin eli ince, kahve kokuyor.', 'emre_staj'],
      [N, 'Emre’nin yüzü düşüyor, bir saniye. Sonra toparlanıyor. “Olsun” diyor. “Ben yine gelirim. Bu yeri çok sevdim. Bir içerik serisi yapacağım: ‘Feriköy’ün Son Tostçusu.’” Halka ışığını topluyor.', 'emre_yok'],
      [N, 'Öğlen Melis geliyor. Yaka kartı boynunda. Bugün daha yorgun. Tezgâha oturuyor, laptopunu açıyor, tabloyu açıyor. Kırmızı satırlar.'],
      ['melis', 'Kira kırk beş bin olursa, emekli tostu otuz lirada kalırsa, kahve satmazsan, üç ay sonra batıyorsun. Bunu söyleyen ben değilim. Excel söylüyor. Excel hiç yalan söylemez. Sadece kalp kırar.'],
      [N, 'Melis bir sayfa daha açıyor. Menü önerileri. Avokadolu tost. Ekşi mayalı ekmekte keçi peyniri. Oat latte. Matcha. Hepsinin yanında fiyat: yüz kırk, yüz altmış, doksan.'],
      ['melis', 'Bu mahalle değişiyor. Bomonti’den, Nişantaşı’ndan genç çalışanlar geliyor. Rezidanslar açılıyor. Onlar avokado yer. Kahveyi bitkisel sütle içer. Yüz kırk lira öder.'],
      [N, 'Rıza Dayı kapıdan dinliyor. “Avokado” kelimesini duyunca taburesinden kalkıyor. İçeri giriyor. Doktorun kuralını çiğneyerek. Tezgâha yaslanıyor. Melis’in ekranına bakıyor.'],
      ['riza', 'Avokado ne lan?']],
      next: 'b2' },

    b2: { set: 'kafe', on: ['riza', 'melis', 'emre'], lines: [
      [N, 'Rıza Dayı’nın sesi bütün dükkânı dolduruyor. Sevgül Teyze çayını tabağa bırakıyor. Emre telefonunu kaldırıyor, kayıtta. Yanında ya da kapıda, nerede olursa olsun, kayıtta.'],
      ['riza', 'Kırk yıl bu dükkânda kaşar, sucuk, yumurta. Ara sıra domates. Bir kere ton balığı denedim, mahalle bir hafta konuşmadı benimle. Avokado? Yeşil bir şey. Sabun gibi. Tosta sabun mu koyacaksınız?'],
      ['melis', 'Rıza Amca, avokado sabun değil. Bir meyve. Çok sağlıklı.'],
      ['riza', 'Meyve mi? Meyve tosta girer mi? Elma tostu yapalım o zaman! Muzlu tost! Karpuzlu!'],
      [N, 'Sevgül Teyze gülmekten kırılıyor. Emre’nin kamerası titriyor, gülmekten. Melis gülmemeye çalışıyor, beceremiyor. Rıza Dayı ciddi. Kırk yıllık bir tost hayatının ciddiyetiyle.'],
      [N, 'Herkes sana bakıyor. Menü. Bu dükkânın kimliği. Avokado mu, kaşar mı? Rezidanslar mı, emekliler mi? Melis’in tablosu mu, Rıza Dayı’nın kırk yılı mı?']],
      ipucu: 'Menü bir dükkânın kim olduğunu söyler. Ne seçersen seç, mahalle de kasa da cevap verecek.',
      choices: [
        { t: '“Avokado giriyor. Latte giriyor. Mahalle değişiyor dayı, biz de değişiyoruz.”', to: 'b2b', set: 'menu_avokado', guven: { kasa: +1, riza: -1, mahalle: -1, melis: +1 } },
        { t: '“Menü aynı kalıyor. Kaşar, sucuk, yumurta. Rıza’nın tostu.”', to: 'b2b', set: 'menu_klasik', guven: { riza: +1, mahalle: +1, kasa: -1 } },
        { t: '“Rıza’nın klasikleri kalıyor. Bir tane yeni ekliyoruz. Ayın tostu. Bu ay: avokado.”', to: 'b2b', set: 'menu_hibrit', guven: { mahalle: +1 } }] },

    b2b: { set: 'kafe', on: ['riza', 'melis', 'sevgul'], lines: [
      [N, 'Rıza Dayı bir süre sana bakıyor. Sonra kapıya yürüyor. Taburesine oturuyor. Sırtı dönük. Bir şey söylemiyor. Bütün gün söylemeyecek, belli.', 'menu_avokado'],
      [N, 'Melis menüyü yazıyor, kara tahtaya, beyaz tebeşirle. “Avokado tost · 140.” “Oat latte · 90.” Sevgül Teyze tahtaya bakıyor, gözlüğünü takıyor, bir daha bakıyor. “Oat ne?” diyor. “Yulaf” diyor Melis. “Yulaf mı? Yulafı atlar yer!” Sevgül Teyze de taburesine dönüyor. Sırtı dönük.', 'menu_avokado'],
      [N, 'Rıza Dayı gülümsüyor. Bıyığının altından. Melis’in omzuna dokunuyor. “Kızım, tablon güzel” diyor. “Ama bu dükkân bir tablo değil.” Melis bir şey diyemiyor. Laptopunu kapatıyor.', 'menu_klasik'],
      [N, 'Sevgül Teyze alkışlıyor. Emekliler tezgâhın başında başlarını sallıyor. Ama Melis’in ekranındaki kırmızı satırlar kırmızı kalıyor. Melis sana bakıyor. “Bu senin kararın” diyor. “Ama Excel’i de unutma.”', 'menu_klasik'],
      [N, 'Rıza Dayı bir an düşünüyor. “Ayın tostu” diye tekrarlıyor. “Bir ay. Bir ay sonra?” “Bir ay sonra başka bir şey” diyorsun. “Belki ton balığı.” Rıza Dayı kahkahayı basıyor. “Ton balığı! Mahalle bu sefer seni asar!”', 'menu_hibrit'],
      [N, 'Melis kara tahtaya yazıyor: “Rıza’nın Klasikleri” büyük harflerle. Altına küçük: “Ayın Tostu · Avokado & Kaşar · 110.” Avokadonun yanına kaşar. Rıza Dayı’nın gönlü olsun diye. Rıza Dayı tahtaya bakıyor. “Kaşar varsa yerim” diyor. “Bir kere.”', 'menu_hibrit'],
      [N, 'Öğleden sonra bir sorun daha geliyor. Telefonda. Kars’tan. Rıza Dayı’nın kırk yıllık kaşarcısı. Bayram Usta. Fiyatı artırıyor. Kilosu iki yüz seksenden üç yüz altmışa.'],
      [N, 'Melis telefonunda bir şey buluyor. Bir toptancı. Trakya kaşarı. Kilosu iki yüz. Ama Rıza Dayı Trakya kaşarını “plastik” diye çağırıyor. Kırk yıldır.'],
      [N, 'Ve karşı kaldırımda Tuncay. Kokoreççi de kaşar kullanır, kaşarlı kokoreç için. Kars’tan mı alıyor, Trakya’dan mı? İki dükkân birlikte alırsa toptan fiyatı düşer. Ama Tuncay’la ortaklık? Bir gün önce bedava ayran savaşı vardı.', 'tuncay_ayran'],
      [N, 'Ve karşı kaldırımda Tuncay. Kokoreççi de kaşar kullanır, kaşarlı kokoreç için. İki dükkân birlikte alırsa toptan fiyatı düşer. Dün sana “komşuya hediye olur” demişti.', 'tuncay_ziyaret'],
      [N, 'Ve karşı kaldırımda Tuncay. Kokoreççi de kaşar kullanır, kaşarlı kokoreç için. İki dükkân birlikte alırsa toptan fiyatı düşer. Dün bütün gün sana baktı, bir şey not etti.', 'tuncay_yok']],
      next: 'b3' },

    b3: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Kaşar. Bir tostun kalbi. Rıza Dayı kırk yıl Kars kaşarıyla tost yaptı. Bayram Usta’nın kaşarı. Erir, uzar, kokusu sokağa taşar. Trakya kaşarı ucuz ama erimez, plastik gibi parlar.'],
      ['riza', 'Bayram’ın babası Kâzım’dan alırdım. Sonra Bayram’dan. Kırk yıl. Bir kere bile kötü kaşar göndermedi. Bir kere bile fatura kesmedi. Telefonda “Rıza, gönderiyorum” derdi, gelirdi.'],
      [N, 'Rıza Dayı bunu söylerken sana bakmıyor. Sokağa bakıyor. Karşıya. Tuncay kepenginin önünde, kaşarlı kokoreç yapıyor. Kaşarı bir kalıptan kesiyor. Sarı, yağlı, Kars kaşarı gibi.'],
      [N, 'Üç yol var. Ucuz kaşar: kasa rahatlar, tost değişir. Kars kaşarı, yeni fiyatıyla: tost aynı kalır, kasa ağlar. Ya da karşıya geçip Tuncay’a teklif: birlikte alalım, toptan.'],
      [N, 'Tuncay seni izliyor. Elinde bıçak, kokoreç tezgâhının başında. Bir şey sezmiş. Kaşar kalıbını havaya kaldırıyor, sana gösteriyor, sırıtarak.']],
      ipucu: 'Bir tostun kalbi kaşarı. Ucuz kaşar kasanı, Kars kaşarı Rıza Dayı’yı, ortak kaşar ise karşı kaldırımı etkiler.',
      choices: [
        { t: 'Trakya kaşarı. Melis’in toptancısı. Kasa nefes alsın.', to: 'b3b', set: 'kasar_ucuz', guven: { kasa: +1, riza: -1 } },
        { t: 'Kars kaşarı. Bayram Usta. Yeni fiyatıyla. Tost tosttur.', to: 'b3b', set: 'kasar_kars', guven: { riza: +1, kasa: -1 } },
        { t: 'Karşıya geç: “Tuncay abi, kaşarı birlikte alalım mı? Kırk kilo. Toptan.”', to: 'b3b', set: 'kasar_ortak', guven: { mahalle: +1, kasa: +1 } }] },

    b3b: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Toptancıyı arıyorsun. Yarın sabah yirmi kilo Trakya kaşarı. Rıza Dayı bir şey söylemiyor. Sadece taburesinde kıpırdanıyor. Sonra Bayram Usta’yı arıyor kendi telefonundan. “Bayram” diyor. “Kusura bakma. Çocuk karar verdi. Ben karışamam.” Sesi titriyor.', 'kasar_ucuz'],
      [N, 'Bayram Usta’yı arıyorsun. Yeni fiyatı kabul ediyorsun. Bayram Usta telefonda bir an susuyor. Sonra “Rıza’nın yeğeni misin?” diyor. “Rıza’ya söyle, ilk sipariş benden. Hoş geldin hediyesi.” Rıza Dayı telefonun yanında gülümsüyor.', 'kasar_kars'],
      [N, 'Karşıya geçiyorsun. Tuncay bıçağını bırakıyor. Teklifi dinliyor. Kaşlarını çatıyor. Sonra bir şey hesaplıyor, parmaklarıyla, dudakları kıpırdayarak.', 'kasar_ortak'],
      ['tuncay', 'Kırk kilo. Ben yirmi, sen yirmi. Kars mı? Kars. Bayram Usta mı? Bayram Usta. Ben de ondan alırım zaten, Rıza’dan öğrendim. Toptan fiyat düşer. Ama bir şartım var.', 'kasar_ortak'],
      ['tuncay', 'Kaşar benim dükkâna gelir. Ben sana taşırım. Her sabah. Kendi elimle. Böylece mahalle görür ki Tuncay ile Rıza’nın yeğeni barışık. Rekabet ayrı, kaşar ayrı.', 'kasar_ortak'],
      [N, 'Tuncay elini uzatıyor. Yağlı, kaşar kokulu. Sıkışıyorsunuz. Rıza Dayı karşı kaldırımdan bunu görüyor. Taburesinden kalkıyor. Alkışlıyor. Tek başına. Sevgül Teyze de alkışlıyor. Sonra bütün emekliler.', 'kasar_ortak'],
      [N, 'Saat dört. Beyaz araba geliyor. Zabıta Kerem. Bugün de geçiyor, güzergâhında. Arabadan iniyor. Bu sefer elinde makbuz koçanı yok. Bir dosya var. “Gıda Hijyen Kontrolü” yazıyor üstünde.'],
      ['kerem', 'İyi günler. Rutin kontrol. Belediye yeni işletmeleri ilk hafta kontrol eder. Mutfağınızı görebilir miyim? Bir de fiyat listesi. Asılı değil. Yönetmelik madde on dört.']],
      next: 'b4' },

    b4: { set: 'kafe', on: ['kerem', 'emre'], lines: [
      [N, 'Fiyat listesi. Asmadın. Kara tahtada yazıyor ama yönetmelik “görünür yerde, basılı, fiyat ve gramaj” diyor. Kerem dosyasını açıyor. Bir form. Kutular. Tik atacak.'],
      [N, 'Mutfak. Tezgâhın arkası. Kırk yıllık tost makinesi, iki semaver, bir buzdolabı, bir lavabo. Temiz. Bu sabah sildin. Ama buzdolabının arkasında kırk yıllık bir şey olabilir. Kimse bakmadı.'],
      [N, 'Kerem’in gözleri yine tost makinesine kayıyor. Dün yediği tostu hatırlıyor, belli. Ya da cezayı, uyarıyı, tartışmayı. Hangisini hatırladığı sana bağlı.', 'kerem_tost'],
      [N, 'Kerem’in gözleri yine tost makinesine kayıyor. Dün masaları birlikte taşıdınız. Bir zabıta ve bir esnaf. Garip bir başlangıç.', 'kerem_ceza'],
      [N, 'Kerem’in gözleri seni tarıyor. Dün itiraz edeceğini söylemiştin. Bugün o itirazın hesabını soracak, belli.', 'kerem_tartis'],
      [N, 'Emre kapıda ya da kapının dışında, telefonu kayıtta. Bir zabıta, bir hijyen kontrolü. Mükemmel içerik.', '!emre_yok'],
      [N, 'Kerem formu doldurmaya başlıyor. Kalemi kutuların üstünde. Bir sonraki kutu: “Mutfak alanı. Hijyen. Gözle kontrol.”']],
      ipucu: 'Kerem kontrol ediyor ama aynı zamanda tanımaya çalışıyor. Ona mutfağını nasıl açtığın, aranızdaki şeyi kuraldan öteye taşıyabilir.',
      choices: [
        { t: '“Buyurun. Mutfak sizin. Buzdolabının arkasına da bakın, ben de merak ediyorum.”', to: 'b4b', set: 'kerem_mutfak', guven: { kerem: +2 } },
        { t: 'Resmi ol. Belgeleri tek tek çıkar, sicil, ruhsat, sağlık raporu.', to: 'b4b', set: 'kerem_resmi', guven: { kerem: +1, kasa: +1 } },
        { t: '“Kerem Bey, her gün gelecekseniz size bir abonelik yapalım. Ayda otuz tost, yüzde on indirim.”', to: 'b4b', set: 'kerem_saka', guven: { kerem: +1, mahalle: +1 } }] },

    b4b: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Kerem mutfağa giriyor. Eldiven takıyor. Buzdolabını kendi eliyle çekiyor. Arkası. Kırk yıllık toz, bir şişe kapağı, bir Galatasaray rozeti, bir de bir fotoğraf. Sararmış. Genç bir Rıza Dayı, bıyıklı, dükkânın önünde, bir kadınla.', 'kerem_mutfak'],
      [N, 'Kerem fotoğrafı tozdan arındırıp sana uzatıyor. Rıza Dayı kapıdan bakıyor. Fotoğrafı görünce yüzü değişiyor. “Gülsüm” diyor. “Rahmetli karım. Seksen dört. Açılış günü.” Kerem formuna bir tik atıyor. “Hijyen: uygun” yazıyor. Sonra altına küçük bir not: “Buzdolabı arkası temizlenmeli.”', 'kerem_mutfak'],
      ['kerem', 'Bu fotoğraf bulunmasaydı kimse bakmazdı oraya. Bazen kontrol bir şey bulmak içindir. Ceza için değil.', 'kerem_mutfak'],
      [N, 'Belgeleri dizdiğin tezgâhta Kerem tek tek inceliyor. Sicil, ruhsat, sağlık raporun, Rıza Dayı’nın devir sözleşmesi. Hepsi tamam. Kerem şaşırıyor. “İlk haftasında belgeleri tam olan esnaf görmedim” diyor. “Plaza alışkanlığı mı?”', 'kerem_resmi'],
      [N, 'Kerem formuna tik atıyor. Bir tane, iki, on. Sonra fiyat listesine geliyor. “Bunu yarına asın” diyor. “Uyarı yazmıyorum. Ama yarın bakarım.” Yarın yine gelecek. Her gün geçiyor zaten.', 'kerem_resmi'],
      [N, 'Kerem kalemi bırakıyor. Sana bakıyor. Bir an gülecek gibi. Dudaklarının kenarı kıpırdıyor. Sonra ciddileşiyor. Sonra yine kıpırdıyor.', 'kerem_saka'],
      ['kerem', 'Zabıtaya abonelik. Bu bir rüşvet sayılır mı, bir kampanya mı? Yönetmelikte yazmıyor. Yazmadığı için yasak değil ama... ben yine de parasını öderim. Tam fiyat. İndirimsiz.', 'kerem_saka'],
      [N, 'Kerem bir tost istiyor. Tam fiyat. Ayakta yiyor. Rıza Dayı kapıdan bakıp gülüyor. “Babası da öyleydi” diyor. “Tam fiyat. Kırk yıl bir kere indirim istemedi. Bir kere de ceza yazmayı unutmadı.”', 'kerem_saka'],
      [N, 'Kerem gidiyor. Arabasına binerken bir an duruyor, camdan sana bakıyor. Bir şey söyleyecek gibi. Söylemiyor. Gidiyor. Yarın yine gelecek.'],
      [N, 'Akşam. Kepenk yarıda. Kasa. Bugün biraz daha iyi. Ya da biraz daha kötü. Kararlarına göre. Ama bir şey değişiyor, hissediyorsun. Mahalle sana bakmaya başladı.']],
      next: 'g2kanit' },

    b4c: { set: 'kafe', on: ['emre', 'riza', 'sevgul'], lines: [
      [N, 'Öğleden sonra. Emre’nin ilk latte art denemesi. Rıza Dayı’nın semaverinin yanında, ikinci el bir espresso makinesi. Melis’in eski şirketinin mutfağından, atılacakmış, Melis kurtarmış.'],
      ['emre', 'Atatürk silueti yapacağım. TikTok’ta biri yapmış, bir milyon izlenme. Bende üç yüz bin takipçi var, yarım milyon yaparım.'],
      [N, 'Emre sütü köpürtüyor. Makine bir kükreme çıkarıyor, bir uçak kalkışı gibi. Sevgül Teyze taburesinden sıçrıyor. Rıza Dayı taburesinden düşüyor neredeyse. Necmettin Bey “deprem mi” diyor.'],
      [N, 'Emre sütü kahveye döküyor. Yavaşça. Dili dışarıda, konsantre. Bir şekil çıkıyor. Emre fincanı kaldırıyor. Herkese gösteriyor. Bir silüet. Ama Atatürk değil. Bir şey. Bir kedi mi, bir bulut mu.'],
      ['sevgul', 'Bu Atatürk mü? Bu bir koyun.'],
      ['emre', 'Teyze, bu Atatürk’ün kalpağı. Profilden. Biraz köpürdü.'],
      ['riza', 'Bu Tuncay. Tuncay’ın bıyığı. Bak, şurası bıyık.'],
      [N, 'Emre fincana bakıyor. Gerçekten Tuncay’a benziyor. Altın zincir bile var, bir köpük ipliği. Emre bir fotoğraf çekiyor. TikTok’a atıyor. Başlık: “Atatürk yapmaya çalıştım, Tuncay çıktı.”'],
      [N, 'İki saat sonra yüz bin izlenme. Tuncay karşıdan bağırıyor: “Beni kahveye mi koydunuz? Telif isterim!” Sonra kendisi geliyor, fincana bakıyor, bir fotoğrafını çekiyor, kendi duvarına asmak için. “Yakışıklı çıkmışım” diyor.'],
      [N, 'Emre o gün on iki latte yapıyor. On iki deneme. Biri bir kalp, biri bir yaprak, biri bir kedi. Hiçbiri Atatürk değil. Rıza Dayı hepsinin parasını kasaya koyuyor. “Kahve satıyoruz” diyor. “Kırk yılda ilk defa. Babam görse.”']],
      next: 'g2emre' },

    b4d: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Akşam. Melis geliyor. İşten çıkmış, yaka kartı hâlâ boynunda. Çantasından laptopunu çıkarıyor. “Bir dakikan var mı?” diyor. “Sana bir şey hazırladım. Bir Excel.”'],
      [N, 'Melis ekranı çeviriyor. Bir tablo. Renkli. Sütunlar: Kaşar, ekmek, tereyağı, çay, şeker, elektrik, kira, Emre’nin maaşı, sigorta, vergi, Tuncay’ın vantilatörü yüzünden kaybedilen müşteriler, tahmini.'],
      ['melis', 'Bir tost sana kaça mal oluyor biliyor musun? Otuz iki lira kırk kuruş. Emekli tostunu otuz liradan satıyorsun. Her emekli tostunda iki lira kırk kuruş zarar.'],
      [N, 'Melis bir hücreye tıklıyor. Bir grafik açılıyor. Kırmızı bir çizgi, aşağı doğru. “Bu senin kasan” diyor. “Bu gidişle üç ayda kepenk iner.”'],
      ['melis', 'Ama bak. Şunu yaparsan...'],
      [N, 'Melis başka bir hücreye tıklıyor. Yeşil bir çizgi. Yukarı. Kahve. Emre’nin latte’leri. Bir kahve sana yedi liraya mal oluyor, kırk beşe satıyorsun. “Kahve tostu sübvanse eder” diyor. “Gençler emeklileri besler. Bu bir sosyal devlet modeli.”'],
      [N, 'Kahkahayı basıyorsun. Melis de. Plazada aynı masada altı yıl oturdunuz. Aynı sunumları yaptınız. Bir kere bile böyle gülmediniz.'],
      ['melis', 'Biliyor musun, bunu yaparken çok eğlendim. Altı yıldır Excel yapıyorum. Hep başkasının parası için. İlk defa birinin hayatı için yaptım. Tuhaf bir his.'],
      [N, 'Melis laptopunu kapatıyor. Saatine bakıyor. Gece dokuz. “Bir tost yer miyim?” diyor. “Emekli tostu. Zararına.” Tostu yapıyorsun. Melis yiyor. Gözlerini kapatıyor. “Bu iki lira kırk kuruşa değer” diyor. “Her kuruşuna.”']],
      next: 'b5' },

    b4e: { set: 'sokak', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'Gece on. Kepengi indirirken karşıdan bir ses. Tuncay. Önlüğünü çıkarmış, altın zinciri parlıyor. Elinde iki bardak çay. Karşıya geçiyor. Birini sana uzatıyor. Savaşın ortasında bir ateşkes çayı.'],
      ['tuncay', 'Dün Rıza abiye bir şey sordum. Kaşar meselesini. Bana “yeğene sor” dedi. Sordum işte. Bayram Usta’nın kaşarı. Kars’tan. Kilosu dört yüz. İkimiz alırsak üç yüz elliye bırakır. Toptan.'],
      [N, 'Tuncay kaldırımın kenarına oturuyor. Sen de. İki esnaf, iki bardak çay, kepenkler yarıda. Feriköy’ün gecesi. Bir kedi geçiyor, ikinize de bakıyor, Tuncay’ın tarafına gidiyor. Tuncay gururlanıyor.'],
      ['tuncay', 'Kaşarlı kokoreç yapacağım. Yeni ürün. Rıza abi kırk yıl kaşarı sattı, ben kırk yıl kokoreç. Kaşarlı kokoreç ikisinin çocuğu. Melez. Ama sen kızarsın diye sormadım. Şimdi soruyorum.'],
      [N, 'Tuncay ciddi. Altın zincirini parmaklarıyla çeviriyor. Gözleri sokakta. Bir esnaf bir başka esnafa bir şey soruyor. Belki yirmi beş yılda ilk defa.'],
      ['tuncay', 'Rıza abiyle yirmi beş yıl konuşmadık biliyor musun? Bir vantilatör yüzünden. 1999. Ben dumanı onun kapısına üfledim, o bana zabıta çağırdı. Sonra ben ona zabıta çağırdım. Sonra her şey.'],
      ['tuncay', 'Ama hastaneye kaldırıldığında ilk ben gittim. Ambulansı ben çağırdım. Kimse bilmiyor. Rıza abi de bilmiyor. Söyleme.'],
      [N, 'Çayını içiyorsun. Tuncay da. Bir süre konuşmuyorsunuz. Sonra Tuncay kalkıyor, bardakları alıyor. “Kaşar işini düşün” diyor. “Bir de vantilatörü yarın çevirmeyeceğim. Bir gün. Deneme. Sen de hoparlörüme şikâyet etme.”'],
      [N, 'Tuncay karşıya geçiyor. Kepengini indiriyor. Hoparlöründen son bir şarkı, kısık: “Seni kimler aldı.” Sonra susuyor. Feriköy uyuyor. Sen kepengin önünde, bir kaşar teklifiyle.']],
      next: 'b4c' },

    b5: { set: 'kafe', mood: 'gece', on: ['emre', 'riza'], son: true, lines: [
      [N, 'Gece on bir. Evdesin, yatakta, ayakların ağrıyor. On iki saat ayakta. Plazada on iki saat oturuyordun. Hangisi daha yorucu, karar veremiyorsun.'],
      [N, 'Telefonun titriyor. Emre. Bir mesaj, bir link. “Abi/abla videoyu attım 😅 biraz patladı.”', '!emre_yok'],
      [N, 'Telefonun titriyor. Emre. İşe almadığın Emre. Bir mesaj, bir link. “Abi/abla videoyu attım, kızmazsın umarım 😅 biraz patladı.”', 'emre_yok'],
      [N, 'Linke tıklıyorsun. Bir video. On beş saniye. Rıza Dayı, tezgâhın başında, kaşları çatık, bıyığı titreyerek: “Avokado ne lan?” Sonra Melis: “Bir meyve.” Sonra Rıza Dayı: “Meyve tosta girer mi? Muzlu tost! Karpuzlu!” Sevgül Teyze arkada gülmekten kırılıyor.'],
      [N, 'Videonun altında başlık: “Feriköy’ün son tostçusu avokadoyla tanışıyor 🥑😂 #RızanınYeri.” İzlenme: dört yüz bin. Bir saat önce yüklenmiş. Dört yüz bin.'],
      [N, 'Yorumlar akıyor. “Amca bir efsane.” “Bu dükkân nerede?” “Yarın gidiyorum.” “Karpuzlu tost yaparsanız gelirim.” “Avokado ne lan yeni sloganım.” “Rıza Amca başkan olsun.”'],
      [N, 'Bir yorum, en çok beğenilen: “Arkadaşlar adres Feriköy, tabelası kırmızı, bir harfi düşük. Yarın sabah yedide oradayım. Kim geliyor?”', 'tabela_yeni'],
      [N, 'Bir yorum, en çok beğenilen: “Arkadaşlar adres Feriköy, kırmızı tabelalı, est. 1984. Yarın sabah yedide oradayım. Kim geliyor?”', '!tabela_yeni'],
      [N, 'Altında üç bin cevap. “Ben.” “Ben de.” “Arkadaşlarımı getiriyorum.” “Okulu ekiyoruz.”'],
      [N, 'Rıza Dayı’yı arıyorsun. Uyuyor olmalı. Ama açıyor, ilk çalışta. Sesi uykulu ama heyecanlı.'],
      ['riza', 'Gördüm. Komşunun torunu gösterdi. Dört yüz bin kişi beni izlemiş. Dört yüz bin. Seksen dörtte bütün Feriköy kırk bin kişiydi. On Feriköy beni izlemiş.'],
      ['riza', 'Ama bak, bir şey söyleyeceğim. Yarın sabah erken git. Çok erken. Ekmeği iki katı al. Kaşarı iki katı. Bir de... bir de dua et. Ben seksen dörtte bir gazetede çıktım, ertesi gün kuyruk oldu. Kaşarım bitti, ekmeğim bitti, sabrım bitti. Kuyruk dükkânı batırır bazen.'],
      [N, 'Sabahın beşinde Feriköy’e geliyorsun. Hava hâlâ karanlık. Sokak lambaları yanıyor. Ve dükkânın önünde, kepenk daha kapalıyken, kaldırımda, insanlar. Bir, iki, on. Yirmi. Kırk.'],
      [N, 'Saat beş. Kepenk kapalı. Kuyrukta kırk kişi. Ve köşeden yenileri geliyor.']],
      gelecek: 'Kuyruk köşeyi dönüyor, kaşar bitiyor, Zabıta Kerem kaldırımı ölçüyor ve kalabalığın içinde siyah takım elbiseli bir kadın kartvizit dağıtıyor.' }
  }
};
