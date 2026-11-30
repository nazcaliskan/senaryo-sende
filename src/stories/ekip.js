import { N } from './_ortak.js';

export default { id: 'ekip', ad: 'Gece Vardiyası', tur: 'Polisiye', sure: 'kısa bölüm · 3 dk', renk: '#5aa0e6', set: 'sokak',
  ozet: 'Ekipteki ilk gecen. Dar bir sokak, kırık bir kuyumcu vitrini ve hırsızın bıraktığı yarım bir simit.',
  cast: { cemil: { ad: 'Cemil Amir', renk: 0x1f2f55, sac: 0x3a3a3a, ek: ['sapka', 'biyik'] }, zeynep: { ad: 'Komiser Zeynep', renk: 0x23232a, sac: 0x5a2d16, ek: ['uzun'] }, husnu: { ad: 'Simitçi Hüsnü', renk: 0xb8443a, sac: 0x2a2a2a, ek: ['onluk', 'biyik'] } },
  start: 'n1', nodes: {
    n1: { on: ['cemil', 'zeynep'], lines: [
      [N, 'Ekipteki ilk gecen. Beyaz ekip minibüsü mahallenin dar sokağına giriyor. Köşedeki kuyumcunun vitrini kırık.'],
      ['cemil', 'Çaylak, ilk vakan hayırlı olsun. Tek bir bilezik çalınmış. Kasadaki paraya dokunulmamış.'],
      ['zeynep', 'Hırsız arkasında tek bir şey bırakmış amirim: yarısı yenmiş bir simit. Hâlâ sıcak.'],
      [N, 'O anda sokağın ucundaki çıkmazda bir gölgenin kıpırdadığını görüyorsun.']],
      ipucu: 'Simit seni bir insana, gölge ise bambaşka bir şeye götürür.',
      choices: [['Simidin izini sür: köşedeki simitçiyle konuş', 'simit'], ['Gölgenin peşinden çıkmaz sokağa koş', 'golge']] },
    simit: { on: ['husnu', 'zeynep'], lines: [
      ['husnu', 'Vallahi komiserim, o simidi yarım saat önce Nuri Amca’ya sattım. Her gece gelir, vitrine bakar bakar gider.'],
      ['zeynep', 'Nuri Amca seksen yaşında. Kuyumcu soyacak adam değil.'],
      [N, 'Sokağın sonundaki bankta yaşlı bir adam oturuyor. Avucunda bir bilezik parlıyor. Seni görünce kaçmıyor.'],
      [N, 'Adam anlatıyor: bilezik rahmetli eşininmiş. Hastane masrafı için rehin bırakmış, geri alacak parayı bir türlü bulamamış.']],
      ipucu: 'Kanun mu, mahalle mi? Amirin birini daha çok sever.',
      choices: [['Kelepçeyi tak: kanun kanundur', 'e1'], ['Kuyumcuyu ara, bir orta yol bul', 'e2']] },
    golge: { on: ['cemil'], mood: 'gergin', lines: [
      [N, 'Çıkmaz sokağa dalıyorsun. Gölge çöp konteynerlerinin arasından süzülüyor, sen peşinde.'],
      ['cemil', 'Çaylak! Telsizini aç! Tek başına nereye gidiyorsun?'],
      [N, 'Gölge duvarın dibinde duruyor. Ağzında bir şey parlıyor. Bu bir insan değil.']],
      ipucu: 'Sakin kalan sürprizle, telaşlanan manşetle karşılaşır.',
      choices: [['Yavaşça yaklaş, elini uzat', 'e3'], ['Telsizle destek iste, sokağı kuşattır', 'e4']] },
    e1: { odul: { ad: 'İmzalı Rapor' }, end: 'karanlik', ad: 'Kural Kuraldır', mood: 'gece', on: ['cemil'], t: 'Nuri Amca’yı ekip minibüsüne bindiriyorsun. Yol boyunca kimse konuşmuyor. Cemil Amir raporu imzalarken yüzüne bakmıyor: “Doğru olanı yaptın çaylak. Ama doğru olan her zaman iyi gelmez.” Jenerik akarken fonda hüzünlü bir bağlama çalıyor.' },
    e2: { odul: { ad: 'Demli Çay Bardağı' }, end: 'klasik', ad: 'Mahalle Usulü', on: ['cemil', 'zeynep', 'husnu'], t: 'Kuyumcu önce bağırıyor, hikâyeyi dinleyince susuyor. Bilezik Nuri Amca’da kalıyor; karşılığında o da her sabah dükkânın camını silecek. Cemil Amir sırtına vuruyor: “Bu mahallede polislik böyle yapılır.” Ekip minibüsünde çaylar tazeleniyor. Bölüm sonu: herkes aynı sofrada.' },
    e3: { odul: { ad: 'Ekip Şapkası', aks: 'polis' }, end: 'sapma', ad: 'Tekir Dosyası', mood: 'sihir', on: ['zeynep'], t: 'Hırsız, mahallenin tekir kedisi. Bileziği yavrularının yattığı karton kutuya taşımış; kutuda üç yüzük, bir kol saati ve Cemil Amir’in iki yıldır kayıp olan düdüğü de var. Ertesi gün kedi ekibe “fahri iz sürücü” olarak atanıyor. Dizi polisiyeden çıkıp belgesele dönüyor: Mahallenin Kedileri, her salı.' },
    e4: { odul: { ad: 'Gazete Manşeti' }, end: 'komik', ad: 'Dev Operasyon', mood: 'disko', on: ['cemil'], t: 'On dakika içinde sokakta altı ekip, bir helikopter ve bir canlı yayın aracı var. Projektörler çıkmaza çevriliyor. Konteynerin arkasından bir tekir kedi çıkıyor; ağzında bilezik, kameraya bakıyor. Ertesi sabahın manşeti: “Dev operasyonla kedi yakalandı.” Cemil Amir seni arşive veriyor. Arşivde en azından çıkmaz sokak yok.' } } };
