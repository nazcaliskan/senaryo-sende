// Karakter sesleri: hikâyelerdeki konuşan karakterlerin ElevenLabs sesleri.
// Yalnızca üretim betiği (scripts/seslendir.mjs) ve testler kullanır; oyun hazır ses dosyalarını manifestten okur.
// Sesler ElevenLabs ses kütüphanesindeki ana dili Türkçe olan seslerden seçildi (cinsiyet / yaş etiketlerine göre).
// Aynı karakter (hikâye + kadro anahtarı) her bölümde aynı sesle konuşur; aynı hikâyede iki karakter aynı sesi paylaşmaz
// (havuz yetmezse paylaşım en az kullanılan sesle olur). Eşleme ESLEME'de açıkça yazılıdır: değiştirmek için oradaki
// kimliği değiştirin (yeni sesle yeniden üretmek için o karakterin dosyalarını manifestten silin).
// Oyuncunun kendi repliği yoktur (seçimler metin olarak kalır), bu yüzden oyuncu seslendirilmez.

// Ses havuzu: kimlik -> [ad, cinsiyet ('k'|'e'), yaş ('genc'|'orta'|'yasli')]
export const SESLER = {
  // kadın · genç
  Rnbz9MZgX4nkmTzXgezp: ['Duygu C - Clear, Warm', 'k', 'genc'],
  XjxV2uE0ZjxxzwMtx4Zx: ['Ezgi - Cute', 'k', 'genc'],
  mBUB5zYuPwfVE6DTcEjf: ['Eda Atlas - Smooth, Clear and Balanced', 'k', 'genc'],
  '9PGcPEh9s69tuqMoqRUn': ['Gamze - Excited, friendly, serious', 'k', 'genc'],
  '3svfamWEHSN9U9bBYWGK': ['Ece - Soft and Soulful', 'k', 'genc'],
  KoM2EFiEu596V7Ox5ddt: ['Elif E. - Clear & Warm Turkish', 'k', 'genc'],
  ZhrIHPNLdQmOQi3cbKBI: ['Esra - Turkish, Warm & Energetic', 'k', 'genc'],
  cWMhk6QNJcc3Wl95qwmf: ['Nazlı - sosyal medya Türkçe ses', 'k', 'genc'],
  Nrelr6S9zIOMdQDRRk7Z: ['Miren - Engaging & Friendly & Charming', 'k', 'genc'],
  i0MwGlmJMVRT2teAFS3N: ['Su - Gentle & Expressive Storytelling', 'k', 'genc'],
  NKmxBPYT73SlbIHxGqRK: ['Tuğçe', 'k', 'genc'],
  MzfWWOj9g3sIKex1YFMV: ['Duygu Eris - Warm, Encouraging and Soft', 'k', 'genc'],
  // kadın · orta yaş
  xyqF3vGMQlPk3e7yA4DI: ['Ahu - Cheerful, Encouraging and Inviting', 'k', 'orta'],
  NWc9YnQGIYYS3jEBQKN5: ['Zeynep - Graceful and Warm', 'k', 'orta'],
  '5NSKPdyhYtKjejoW8FWP': ['Birgül', 'k', 'orta'],
  EaGhLW8G52a4yYz9ESds: ['Saadet - Warm & Sophisticated', 'k', 'orta'],
  D2dHiTSPRx6l2bhKGmyJ: ['Dilara - Warm, Natural, Conversational', 'k', 'orta'],
  '3RAS6p8aLYWjnDrLwCBG': ['Sinem Ferda', 'k', 'orta'],
  cbqdgvVi3C6sgxIWpqIh: ['Füsun Tuncer', 'k', 'orta'],
  cSgwHdHiwjH5Fxuore77: ['Cansu', 'k', 'orta'],
  // kadın · yaşlı (Türkçe kütüphanede az: olgun/anaç sesler)
  '5Sv4oz4UmgctrUXTqWne': ['Ayla - Warm & Reassuring Storyteller', 'k', 'yasli'],
  EVZ9Mv5NEajeG0B2GSD5: ['Perihan - Warm & Calm Mature Narrator', 'k', 'yasli'],
  qLdPxFtPuffoxx5gieBJ: ['Sibel Malkoc', 'k', 'yasli'],
  // erkek · genç
  nhdKQlPtAiGaPMemdVVb: ['Efe - Energetic and Friendly', 'e', 'genc'],
  wUrOaPFTi2R6OmN70H5b: ['Doğucan - Calm Turkish Storyteller', 'e', 'genc'],
  '32QWzFeRNc1We22vaf76': ['Barış - Warm Turkish Narrator', 'e', 'genc'],
  fgjjA5EtOKs7MMYyrIQK: ['emir', 'e', 'genc'],
  fyvkhIY9OHTjyWG2hoTK: ['Zeki - Calm & Friendly', 'e', 'genc'],
  '0ihNFH9CLA2jdpJLovFF': ['Bahadır - Podcast Host', 'e', 'genc'],
  YrlrmEiliSdbYAzQjOWi: ['Aras', 'e', 'genc'],
  IrRn6Ceg2caNToORiB2q: ['Gökhan - Warm Turkish Narrator', 'e', 'genc'],
  PVSdP0LUUCfZ4NzOELnn: ['Eray.voice', 'e', 'genc'],
  RJsYZtf4IKkIJdJJ1QR4: ['Boğaçhan', 'e', 'genc'],
  L098oQztnLnKS7veod0C: ['EmirGasim Emiqa - Energetic Turkish Male', 'e', 'genc'],
  // erkek · orta yaş
  c5tto6xUVjDFIgUHBmVF: ['Mert - Calm and Articulate', 'e', 'orta'],
  SY5qCVBxHoskX3NQ9Avo: ['Kerem - Deep and Commanding', 'e', 'orta'],
  '9gyXklhtgaK8Skthkhs0': ['Ahmet Karagulle', 'e', 'orta'],
  KYsh8S7c7ErpEjskLHAc: ['Erdo - Natural & Excited', 'e', 'orta'],
  JAVZZYOJHsb1P8jIHzsg: ['Serhat Topcu', 'e', 'orta'],
  cPlDLyczZI3DeWQCtdoq: ['Emir Berat - Dynamic Podcast Host', 'e', 'orta'],
  XBmP9E1ehBTJtTcc3NUL: ['Aslan - Natural Turkish Male Narrator', 'e', 'orta'],
  WjjxxySL0rCvplS16w8S: ['Ufuk C.', 'e', 'orta'],
  xOytnVsmOr2RlF3JmQkL: ['Ali Ayvaz - Turkish Male, Warm & Confident', 'e', 'orta'],
  DiI1HGz0OtLfDH3aM4tZ: ['Ümit - Mature, Reassuring, Confident', 'e', 'orta'],
  wmrNHrMYqaw87bEKol5t: ['Mustafa Hüseyin Keser', 'e', 'orta'],
  cnssGWqE7kJax1MvsjA8: ['Erman - Professional Storyteller', 'e', 'orta'],
  // erkek · yaşlı
  mF7tIc9VLrznhGooGjaT: ['Seyfullah Kartal', 'e', 'yasli'],
  '0DihkedLJYKoWg7H1u4d': ['Ergun Kalbak', 'e', 'yasli'],
  MuOq11XzQTthwLhmGZ2V: ['Nihat - The Timeless Voice', 'e', 'yasli'],
  oafr6pIDZj0XlLA4eHub: ['Arif Yaşaroğlu - Dublaj Sanatçısı', 'e', 'yasli'],
  hl7naHI8cIii9UUkxCK4: ['Sadık Açıkgöz', 'e', 'yasli'],
  R33QX39HljtS2BtCyIMA: ['SABİR RASİM', 'e', 'yasli'],
  // özel
  fX2E2RN5ErvSbyB10f04: ['Ladin Şahin - Sıcak ve Gizemli Anlatıcı', 'k', 'orta']
};

// Duygu ayarı (voice_settings): karakterler anlatıcıdan daha oynak (düşük stability, biraz style).
export const KARAKTER_AYAR = { stability: 0.42, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true };
// Tür bazlı ince ayar: gerilim/korku karakterleri daha tutuk, komedi daha canlı.
export function karakterAyari(w, k) {
  const tur = String((w && w.tur) || '').toLocaleLowerCase('tr-TR');
  const a = { ...KARAKTER_AYAR };
  if (/komedi/.test(tur)) { a.stability = 0.36; a.style = 0.45; }
  else if (/gerilim|cinayet|korku/.test(tur)) { a.stability = 0.5; a.style = 0.3; }
  const oz = OZEL_AYAR[(w && w.id) + '.' + k]; if (oz) Object.assign(a, oz);
  return a;
}
const OZEL_AYAR = {
  'gece.ses': { stability: 0.25, similarity_boost: 0.7, style: 0.6, speed: 0.85 }   // duvarın ardındaki ses: fısıltılı, ürkütücü
};

// Açık eşleme: hikâye -> kadro anahtarı -> ses kimliği. scripts/karakter-sesleri.mjs ile üretildi (2D çizimdeki
// cinsiyet/yaş tahmini + elle düzeltme), sonra sabitlendi.
export const ESLEME = {
  yali: {
    kenan: 'fyvkhIY9OHTjyWG2hoTK',         // Zeki - Calm & Friendly
    hatice: 'EVZ9Mv5NEajeG0B2GSD5',        // Perihan - Warm & Calm Mature Narrator
    selim: '0ihNFH9CLA2jdpJLovFF',         // Bahadır - Podcast Host
    nevzat: '0DihkedLJYKoWg7H1u4d',        // Ergun Kalbak
    muzeyyen: 'qLdPxFtPuffoxx5gieBJ',      // Sibel Malkoc
    komiser: 'DiI1HGz0OtLfDH3aM4tZ',       // Ümit - Mature, Reassuring, Confident
    perihan: 'cSgwHdHiwjH5Fxuore77',       // Cansu
    nevzat84: 'YrlrmEiliSdbYAzQjOWi',      // Aras
    rifat: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    balikci: 'wmrNHrMYqaw87bEKol5t',       // Mustafa Hüseyin Keser
    bekir: 'oafr6pIDZj0XlLA4eHub',         // Arif Yaşaroğlu - Dublaj Sanatçısı
    memur: 'xyqF3vGMQlPk3e7yA4DI',         // Ahu - Cheerful, Encouraging and Inviting
    nadide: '5Sv4oz4UmgctrUXTqWne',        // Ayla - Warm & Reassuring Storyteller
    doktor: 'ZhrIHPNLdQmOQi3cbKBI',        // Esra - Turkish, Warm & Energetic
    itfaiyeci: 'cnssGWqE7kJax1MvsjA8',     // Erman - Professional Storyteller
    cevdet: 'IrRn6Ceg2caNToORiB2q',        // Gökhan - Warm Turkish Narrator
    sahin: 'PVSdP0LUUCfZ4NzOELnn',         // Eray.voice
    muzeyyen84: 'cWMhk6QNJcc3Wl95qwmf',    // Nazlı - sosyal medya Türkçe ses
    krupiye: 'c5tto6xUVjDFIgUHBmVF',       // Mert - Calm and Articulate
    hatice_kucuk: 'Nrelr6S9zIOMdQDRRk7Z'  // Miren - Engaging & Friendly & Charming
  },
  firar: {
    nebahat: '5Sv4oz4UmgctrUXTqWne',       // Ayla - Warm & Reassuring Storyteller
    baba: 'XBmP9E1ehBTJtTcc3NUL',          // Aslan - Natural Turkish Male Narrator
    gonul: 'xyqF3vGMQlPk3e7yA4DI',         // Ahu - Cheerful, Encouraging and Inviting
    nehir: 'KoM2EFiEu596V7Ox5ddt',         // Elif E. - Clear & Warm Turkish
    baris: 'RJsYZtf4IKkIJdJJ1QR4',         // Boğaçhan
    turan: 'mF7tIc9VLrznhGooGjaT',         // Seyfullah Kartal
    haluk: 'WjjxxySL0rCvplS16w8S',         // Ufuk C.
    efe: 'L098oQztnLnKS7veod0C',           // EmirGasim Emiqa - Energetic Turkish Male
    husnu: '0DihkedLJYKoWg7H1u4d',         // Ergun Kalbak
    anne: 'NWc9YnQGIYYS3jEBQKN5',          // Zeynep - Graceful and Warm
    doktor: 'nhdKQlPtAiGaPMemdVVb',        // Efe - Energetic and Friendly
    memur: 'MuOq11XzQTthwLhmGZ2V'         // Nihat - The Timeless Voice
  },
  aidat: {
    nalan: 'EaGhLW8G52a4yYz9ESds',         // Saadet - Warm & Sophisticated
    ferruh: 'R33QX39HljtS2BtCyIMA',        // SABİR RASİM
    gulseren: '5Sv4oz4UmgctrUXTqWne',      // Ayla - Warm & Reassuring Storyteller
    kaya: 'IrRn6Ceg2caNToORiB2q',          // Gökhan - Warm Turkish Narrator
    lal: 'NKmxBPYT73SlbIHxGqRK',           // Tuğçe
    burak: 'PVSdP0LUUCfZ4NzOELnn',         // Eray.voice
    necdet: 'mF7tIc9VLrznhGooGjaT',        // Seyfullah Kartal
    remzi: 'cPlDLyczZI3DeWQCtdoq',         // Emir Berat - Dynamic Podcast Host
    hulusi: 'XBmP9E1ehBTJtTcc3NUL',        // Aslan - Natural Turkish Male Narrator
    ezgi: 'MzfWWOj9g3sIKex1YFMV'          // Duygu Eris - Warm, Encouraging and Soft
  },
  dukkan: {
    riza: 'mF7tIc9VLrznhGooGjaT',          // Seyfullah Kartal
    melis: '9PGcPEh9s69tuqMoqRUn',         // Gamze - Excited, friendly, serious
    cansu: '3svfamWEHSN9U9bBYWGK',         // Ece - Soft and Soulful
    hikmet: '0DihkedLJYKoWg7H1u4d',        // Ergun Kalbak
    kerem: 'fyvkhIY9OHTjyWG2hoTK',         // Zeki - Calm & Friendly
    tuncay: 'c5tto6xUVjDFIgUHBmVF',        // Mert - Calm and Articulate
    anne: '5NSKPdyhYtKjejoW8FWP',          // Birgül
    sevgul: '5Sv4oz4UmgctrUXTqWne',        // Ayla - Warm & Reassuring Storyteller
    ozan: '0ihNFH9CLA2jdpJLovFF',          // Bahadır - Podcast Host
    emre: 'YrlrmEiliSdbYAzQjOWi'          // Aras
  },
  kombi: {
    ceren: 'MzfWWOj9g3sIKex1YFMV',         // Duygu Eris - Warm, Encouraging and Soft
    yigit: '32QWzFeRNc1We22vaf76',         // Barış - Warm Turkish Narrator
    kaan: 'JAVZZYOJHsb1P8jIHzsg',          // Serhat Topcu
    arda: 'fgjjA5EtOKs7MMYyrIQK',          // emir
    selin: 'Rnbz9MZgX4nkmTzXgezp',         // Duygu C - Clear, Warm
    nadir: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    anne: '5NSKPdyhYtKjejoW8FWP',          // Birgül
    bulent: 'cPlDLyczZI3DeWQCtdoq'        // Emir Berat - Dynamic Podcast Host
  },
  sandik: {
    tahsin: 'hl7naHI8cIii9UUkxCK4',        // Sadık Açıkgöz
    deniz: '9PGcPEh9s69tuqMoqRUn',         // Gamze - Excited, friendly, serious
    nuran: '5NSKPdyhYtKjejoW8FWP',         // Birgül
    cevdet: 'JAVZZYOJHsb1P8jIHzsg',        // Serhat Topcu
    hayriye: '5Sv4oz4UmgctrUXTqWne',       // Ayla - Warm & Reassuring Storyteller
    oguz: '0ihNFH9CLA2jdpJLovFF',          // Bahadır - Podcast Host
    semih: 'YrlrmEiliSdbYAzQjOWi',         // Aras
    murat: 'cPlDLyczZI3DeWQCtdoq',         // Emir Berat - Dynamic Podcast Host
    aysen: 'EaGhLW8G52a4yYz9ESds'         // Saadet - Warm & Sophisticated
  },
  kedi: {
    nihat: '0DihkedLJYKoWg7H1u4d',         // Ergun Kalbak
    begum: '3RAS6p8aLYWjnDrLwCBG',         // Sinem Ferda
    ali: 'wUrOaPFTi2R6OmN70H5b',           // Doğucan - Calm Turkish Storyteller
    necmi: 'WjjxxySL0rCvplS16w8S',         // Ufuk C.
    lara: 'Nrelr6S9zIOMdQDRRk7Z',          // Miren - Engaging & Friendly & Charming
    tolga: '32QWzFeRNc1We22vaf76',         // Barış - Warm Turkish Narrator
    fikriye: 'EVZ9Mv5NEajeG0B2GSD5',       // Perihan - Warm & Calm Mature Narrator
    can: 'fgjjA5EtOKs7MMYyrIQK'           // emir
  },
  canta: {
    rustem: 'KYsh8S7c7ErpEjskLHAc',        // Erdo - Natural & Excited
    duru: 'Rnbz9MZgX4nkmTzXgezp',          // Duygu C - Clear, Warm
    sabahat: '5Sv4oz4UmgctrUXTqWne',       // Ayla - Warm & Reassuring Storyteller
    kuzey: 'RJsYZtf4IKkIJdJJ1QR4',         // Boğaçhan
    cuneyt: 'JAVZZYOJHsb1P8jIHzsg',        // Serhat Topcu
    serkan: 'L098oQztnLnKS7veod0C',        // EmirGasim Emiqa - Energetic Turkish Male
    fusun: 'EVZ9Mv5NEajeG0B2GSD5',         // Perihan - Warm & Calm Mature Narrator
    tayfun: 'nhdKQlPtAiGaPMemdVVb'        // Efe - Energetic and Friendly
  },
  ekmek: {
    doruk: 'YrlrmEiliSdbYAzQjOWi',         // Aras
    gamze: 'NKmxBPYT73SlbIHxGqRK',         // Tuğçe
    necdet: 'DiI1HGz0OtLfDH3aM4tZ',        // Ümit - Mature, Reassuring, Confident
    anne: 'cSgwHdHiwjH5Fxuore77',          // Cansu
    tuna: 'IrRn6Ceg2caNToORiB2q',          // Gökhan - Warm Turkish Narrator
    hamdi: '0DihkedLJYKoWg7H1u4d',         // Ergun Kalbak
    mujgan: 'xyqF3vGMQlPk3e7yA4DI',        // Ahu - Cheerful, Encouraging and Inviting
    berk: 'PVSdP0LUUCfZ4NzOELnn'          // Eray.voice
  },
  maslak: {
    nermin: 'qLdPxFtPuffoxx5gieBJ',        // Sibel Malkoc
    eda: 'NKmxBPYT73SlbIHxGqRK',           // Tuğçe
    deniz: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    hakan: 'SY5qCVBxHoskX3NQ9Avo',         // Kerem - Deep and Commanding
    sarp: '32QWzFeRNc1We22vaf76',          // Barış - Warm Turkish Narrator
    yusuf: 'fgjjA5EtOKs7MMYyrIQK',         // emir
    anne: 'EaGhLW8G52a4yYz9ESds',          // Saadet - Warm & Sophisticated
    cevdet: 'R33QX39HljtS2BtCyIMA',        // SABİR RASİM
    pinar: 'D2dHiTSPRx6l2bhKGmyJ',         // Dilara - Warm, Natural, Conversational
    kerem: '9gyXklhtgaK8Skthkhs0',         // Ahmet Karagulle
    burcu: '3RAS6p8aLYWjnDrLwCBG',         // Sinem Ferda
    levent: 'mF7tIc9VLrznhGooGjaT'        // Seyfullah Kartal
  },
  kurye: {
    cemo: 'L098oQztnLnKS7veod0C',          // EmirGasim Emiqa - Energetic Turkish Male
    saadet: 'qLdPxFtPuffoxx5gieBJ',        // Sibel Malkoc
    anne: 'cbqdgvVi3C6sgxIWpqIh',          // Füsun Tuncer
    volkan: 'nhdKQlPtAiGaPMemdVVb',        // Efe - Energetic and Friendly
    mert: 'wUrOaPFTi2R6OmN70H5b',          // Doğucan - Calm Turkish Storyteller
    burak: 'JAVZZYOJHsb1P8jIHzsg',         // Serhat Topcu
    selin: 'MzfWWOj9g3sIKex1YFMV',         // Duygu Eris - Warm, Encouraging and Soft
    tuba: 'Rnbz9MZgX4nkmTzXgezp',          // Duygu C - Clear, Warm
    nazmi: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    hulya: 'cSgwHdHiwjH5Fxuore77',         // Cansu
    cengiz: '32QWzFeRNc1We22vaf76',        // Barış - Warm Turkish Narrator
    ali: 'fgjjA5EtOKs7MMYyrIQK'           // emir
  },
  donusum: {
    hayriye: '5Sv4oz4UmgctrUXTqWne',       // Ayla - Warm & Reassuring Storyteller
    tuncay: 'DiI1HGz0OtLfDH3aM4tZ',        // Ümit - Mature, Reassuring, Confident
    baran: 'IrRn6Ceg2caNToORiB2q',         // Gökhan - Warm Turkish Narrator
    tulay: 'mBUB5zYuPwfVE6DTcEjf',         // Eda Atlas - Smooth, Clear and Balanced
    ipek: 'EaGhLW8G52a4yYz9ESds',          // Saadet - Warm & Sophisticated
    necati: 'oafr6pIDZj0XlLA4eHub',        // Arif Yaşaroğlu - Dublaj Sanatçısı
    gulsen: '9PGcPEh9s69tuqMoqRUn',        // Gamze - Excited, friendly, serious
    haldun: 'PVSdP0LUUCfZ4NzOELnn',        // Eray.voice
    dogan: 'hl7naHI8cIii9UUkxCK4',         // Sadık Açıkgöz
    hakan: 'RJsYZtf4IKkIJdJJ1QR4',         // Boğaçhan
    melek: 'D2dHiTSPRx6l2bhKGmyJ'         // Dilara - Warm, Natural, Conversational
  },
  evarkadasi: {
    ece: '3svfamWEHSN9U9bBYWGK',           // Ece - Soft and Soulful
    anne: 'NWc9YnQGIYYS3jEBQKN5',          // Zeynep - Graceful and Warm
    ege: '32QWzFeRNc1We22vaf76',           // Barış - Warm Turkish Narrator
    umut: 'fgjjA5EtOKs7MMYyrIQK',          // emir
    nevzat: 'oafr6pIDZj0XlLA4eHub',        // Arif Yaşaroğlu - Dublaj Sanatçısı
    saniye: 'qLdPxFtPuffoxx5gieBJ',        // Sibel Malkoc
    kaan: 'fyvkhIY9OHTjyWG2hoTK',          // Zeki - Calm & Friendly
    hulya: '5NSKPdyhYtKjejoW8FWP',         // Birgül
    tolga: '0ihNFH9CLA2jdpJLovFF'         // Bahadır - Podcast Host
  },
  ailegrubu: {
    selin: 'KoM2EFiEu596V7Ox5ddt',         // Elif E. - Clear & Warm Turkish
    alaz: 'L098oQztnLnKS7veod0C',          // EmirGasim Emiqa - Energetic Turkish Male
    anneanne: 'EVZ9Mv5NEajeG0B2GSD5',      // Perihan - Warm & Calm Mature Narrator
    baba: 'MuOq11XzQTthwLhmGZ2V',          // Nihat - The Timeless Voice
    ege: 'nhdKQlPtAiGaPMemdVVb',           // Efe - Energetic and Friendly
    anne: 'xyqF3vGMQlPk3e7yA4DI',          // Ahu - Cheerful, Encouraging and Inviting
    sevim: 'NWc9YnQGIYYS3jEBQKN5',         // Zeynep - Graceful and Warm
    arda: 'wUrOaPFTi2R6OmN70H5b',          // Doğucan - Calm Turkish Storyteller
    kemal: 'oafr6pIDZj0XlLA4eHub',         // Arif Yaşaroğlu - Dublaj Sanatçısı
    turgut: '9gyXklhtgaK8Skthkhs0',        // Ahmet Karagulle
    onur: '32QWzFeRNc1We22vaf76',         // Barış - Warm Turkish Narrator
    defne: 'MzfWWOj9g3sIKex1YFMV'         // Duygu Eris - Warm, Encouraging and Soft
  },
  ilkmaas: {
    kaan: 'nhdKQlPtAiGaPMemdVVb',          // Efe - Energetic and Friendly
    tolga: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    defne: 'MzfWWOj9g3sIKex1YFMV',         // Duygu Eris - Warm, Encouraging and Soft
    nurten: 'Rnbz9MZgX4nkmTzXgezp',        // Duygu C - Clear, Warm
    selma: 'EVZ9Mv5NEajeG0B2GSD5',         // Perihan - Warm & Calm Mature Narrator
    arda: '32QWzFeRNc1We22vaf76',          // Barış - Warm Turkish Narrator
    anne: 'cbqdgvVi3C6sgxIWpqIh',          // Füsun Tuncer
    feride: 'cSgwHdHiwjH5Fxuore77',        // Cansu
    baba: 'hl7naHI8cIii9UUkxCK4',          // Sadık Açıkgöz
    cem: 'fgjjA5EtOKs7MMYyrIQK',           // emir
    dayi: 'R33QX39HljtS2BtCyIMA',          // SABİR RASİM
    sevgi: 'XjxV2uE0ZjxxzwMtx4Zx'         // Ezgi - Cute
  },
  oda214: {
    sarp: 'wUrOaPFTi2R6OmN70H5b',          // Doğucan - Calm Turkish Storyteller
    ekin: '32QWzFeRNc1We22vaf76',          // Barış - Warm Turkish Narrator
    haydar: 'oafr6pIDZj0XlLA4eHub',        // Arif Yaşaroğlu - Dublaj Sanatçısı
    su: 'mBUB5zYuPwfVE6DTcEjf',            // Eda Atlas - Smooth, Clear and Balanced
    ilgaz: 'fgjjA5EtOKs7MMYyrIQK',         // emir
    baris: 'fyvkhIY9OHTjyWG2hoTK',         // Zeki - Calm & Friendly
    nurten: '9PGcPEh9s69tuqMoqRUn',        // Gamze - Excited, friendly, serious
    remzi: 'hl7naHI8cIii9UUkxCK4',         // Sadık Açıkgöz
    mudur: 'cPlDLyczZI3DeWQCtdoq',         // Emir Berat - Dynamic Podcast Host
    gulay: 'cSgwHdHiwjH5Fxuore77',         // Cansu
    annen: 'xyqF3vGMQlPk3e7yA4DI'         // Ahu - Cheerful, Encouraging and Inviting
  },
  vapur: {
    komiser: '5NSKPdyhYtKjejoW8FWP',       // Birgül
    nazli: 'MzfWWOj9g3sIKex1YFMV',         // Duygu Eris - Warm, Encouraging and Soft
    metin: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    bora: '32QWzFeRNc1We22vaf76',          // Barış - Warm Turkish Narrator
    sevim: 'Rnbz9MZgX4nkmTzXgezp',         // Duygu C - Clear, Warm
    ece: 'XjxV2uE0ZjxxzwMtx4Zx',           // Ezgi - Cute
    kemal: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    hayri: 'oafr6pIDZj0XlLA4eHub',         // Arif Yaşaroğlu - Dublaj Sanatçısı
    yusuf: 'hl7naHI8cIii9UUkxCK4',         // Sadık Açıkgöz
    lale: 'mBUB5zYuPwfVE6DTcEjf',          // Eda Atlas - Smooth, Clear and Balanced
    fehime: 'EVZ9Mv5NEajeG0B2GSD5',        // Perihan - Warm & Calm Mature Narrator
    suat: 'c5tto6xUVjDFIgUHBmVF',          // Mert - Calm and Articulate
    cemal: 'R33QX39HljtS2BtCyIMA'         // SABİR RASİM
  },
  pencere: {
    nermin: 'EVZ9Mv5NEajeG0B2GSD5',        // Perihan - Warm & Calm Mature Narrator
    deniz: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    ege: '32QWzFeRNc1We22vaf76',           // Barış - Warm Turkish Narrator
    aras: 'fgjjA5EtOKs7MMYyrIQK',          // emir
    husnu: 'wmrNHrMYqaw87bEKol5t',         // Mustafa Hüseyin Keser
    anne: 'xyqF3vGMQlPk3e7yA4DI',          // Ahu - Cheerful, Encouraging and Inviting
    defne: 'KoM2EFiEu596V7Ox5ddt',         // Elif E. - Clear & Warm Turkish
    lale: 'ZhrIHPNLdQmOQi3cbKBI',          // Esra - Turkish, Warm & Energetic
    bayram: 'hl7naHI8cIii9UUkxCK4',        // Sadık Açıkgöz
    kerem: 'fyvkhIY9OHTjyWG2hoTK',         // Zeki - Calm & Friendly
    muammer: 'R33QX39HljtS2BtCyIMA',       // SABİR RASİM
    kamil: 'mF7tIc9VLrznhGooGjaT',         // Seyfullah Kartal
    memur: 'cnssGWqE7kJax1MvsjA8'         // Erman - Professional Storyteller
  },
  ekip: {
    zeynep: 'cSgwHdHiwjH5Fxuore77',        // Cansu
    cemil: 'DiI1HGz0OtLfDH3aM4tZ',         // Ümit - Mature, Reassuring, Confident
    ilgaz: 'nhdKQlPtAiGaPMemdVVb',         // Efe - Energetic and Friendly
    leyla: 'xyqF3vGMQlPk3e7yA4DI',         // Ahu - Cheerful, Encouraging and Inviting
    nuri: '0DihkedLJYKoWg7H1u4d',          // Ergun Kalbak
    sermet: 'wmrNHrMYqaw87bEKol5t',        // Mustafa Hüseyin Keser
    kirkor: 'MuOq11XzQTthwLhmGZ2V',        // Nihat - The Timeless Voice
    tarik: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    mudur: 'oafr6pIDZj0XlLA4eHub',         // Arif Yaşaroğlu - Dublaj Sanatçısı
    sukran: 'qLdPxFtPuffoxx5gieBJ',        // Sibel Malkoc
    selin: 'mBUB5zYuPwfVE6DTcEjf',         // Eda Atlas - Smooth, Clear and Balanced
    husnu: '32QWzFeRNc1We22vaf76',         // Barış - Warm Turkish Narrator
    saffet: 'cnssGWqE7kJax1MvsjA8',        // Erman - Professional Storyteller
    kerem: 'c5tto6xUVjDFIgUHBmVF',         // Mert - Calm and Articulate
    behram: 'SY5qCVBxHoskX3NQ9Avo',        // Kerem - Deep and Commanding
    melahat: '5Sv4oz4UmgctrUXTqWne',       // Ayla - Warm & Reassuring Storyteller
    gani: 'fgjjA5EtOKs7MMYyrIQK',          // emir
    cengiz: 'hl7naHI8cIii9UUkxCK4',        // Sadık Açıkgöz
    vedat: 'fyvkhIY9OHTjyWG2hoTK'         // Zeki - Calm & Friendly
  },
  fal: {
    kaan: 'wUrOaPFTi2R6OmN70H5b',          // Doğucan - Calm Turkish Storyteller
    ece: 'NKmxBPYT73SlbIHxGqRK',           // Tuğçe
    anne: 'EVZ9Mv5NEajeG0B2GSD5',          // Perihan - Warm & Calm Mature Narrator
    lal: 'qLdPxFtPuffoxx5gieBJ',           // Sibel Malkoc
    defne: 'MzfWWOj9g3sIKex1YFMV',         // Duygu Eris - Warm, Encouraging and Soft
    arda: '32QWzFeRNc1We22vaf76',          // Barış - Warm Turkish Narrator
    hoca: 'EaGhLW8G52a4yYz9ESds',          // Saadet - Warm & Sophisticated
    nermin: '5Sv4oz4UmgctrUXTqWne'        // Ayla - Warm & Reassuring Storyteller
  },
  racon: {
    kadir: '0DihkedLJYKoWg7H1u4d',         // Ergun Kalbak
    leyla: 'NKmxBPYT73SlbIHxGqRK',         // Tuğçe
    saniye: 'EVZ9Mv5NEajeG0B2GSD5',        // Perihan - Warm & Calm Mature Narrator
    nejat: 'cPlDLyczZI3DeWQCtdoq',         // Emir Berat - Dynamic Podcast Host
    ferit: 'L098oQztnLnKS7veod0C',         // EmirGasim Emiqa - Energetic Turkish Male
    rustem: 'nhdKQlPtAiGaPMemdVVb',        // Efe - Energetic and Friendly
    sahin: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    tahsin: 'XBmP9E1ehBTJtTcc3NUL',        // Aslan - Natural Turkish Male Narrator
    halit: 'oafr6pIDZj0XlLA4eHub',         // Arif Yaşaroğlu - Dublaj Sanatçısı
    mualla: 'qLdPxFtPuffoxx5gieBJ'        // Sibel Malkoc
  },
  masa: {
    deniz: 'wUrOaPFTi2R6OmN70H5b',         // Doğucan - Calm Turkish Storyteller
    nermin: 'EVZ9Mv5NEajeG0B2GSD5',        // Perihan - Warm & Calm Mature Narrator
    toprak: '32QWzFeRNc1We22vaf76',        // Barış - Warm Turkish Narrator
    ezgi: 'cWMhk6QNJcc3Wl95qwmf',          // Nazlı - sosyal medya Türkçe ses
    sukran: 'cbqdgvVi3C6sgxIWpqIh',        // Füsun Tuncer
    ceren: 'Nrelr6S9zIOMdQDRRk7Z',         // Miren - Engaging & Friendly & Charming
    saadet: 'qLdPxFtPuffoxx5gieBJ',        // Sibel Malkoc
    hilmi: 'MuOq11XzQTthwLhmGZ2V',         // Nihat - The Timeless Voice
    bora: 'fgjjA5EtOKs7MMYyrIQK'          // emir
  },
  gece: {
    feride: 'XjxV2uE0ZjxxzwMtx4Zx',        // Ezgi - Cute
    kerem: 'XBmP9E1ehBTJtTcc3NUL',         // Aslan - Natural Turkish Male Narrator
    salih: 'hl7naHI8cIii9UUkxCK4',         // Sadık Açıkgöz
    nermin: '5Sv4oz4UmgctrUXTqWne',        // Ayla - Warm & Reassuring Storyteller
    tayfun: 'R33QX39HljtS2BtCyIMA',        // SABİR RASİM
    zeynep: 'D2dHiTSPRx6l2bhKGmyJ',        // Dilara - Warm, Natural, Conversational
    nazan: 'EVZ9Mv5NEajeG0B2GSD5',         // Perihan - Warm & Calm Mature Narrator
    orhan: 'fgjjA5EtOKs7MMYyrIQK',         // emir
    hamdi: 'mF7tIc9VLrznhGooGjaT',         // Seyfullah Kartal
    ses: 'fX2E2RN5ErvSbyB10f04'           // Ladin Şahin - Sıcak ve Gizemli Anlatıcı
  }
};

// Karakterin sesi (yoksa null: o karakter seslendirilmez).
export const karakterSesi = (wid, k) => (ESLEME[wid] && ESLEME[wid][k]) || null;
