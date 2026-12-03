// Gerçek kayıtlar: müzik temaları ve bazı ortam sesleri için kaydedilmiş, lisansı serbest dosyalar (public/muzik/).
// Dosyalar `scripts/build-muzik.mjs` ile indirilip -18 LUFS'a eşitlenir, uçlarına kısa fade eklenir ve Opus/WebM'e çevrilir.
// Lisanslar ve kaynaklar ASSETS.md'de; CC-BY olanların atfı Ayarlar ekranında gösterilir (muzikAtiflari).
// Çalma mantığı src/audio/ses.js içinde: dosya yüklenemezse eski sentez temaya / sentez ortama düşülür.

const FREEPD = 'CC0 1.0 (FreePD.com)', CCBY = 'CC BY 4.0';
const wb = ad => 'https://web.archive.org/web/2024id_/https://freepd.com/music/' + encodeURIComponent(ad) + '.mp3';
const km = ad => 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/' + encodeURIComponent(ad) + '.mp3';

// tema -> parçalar (sırayla, aralarında çapraz geçişle çalınır). en: kesme süresi (sn; sona fade eklenir).
export const MUZIK_KAYITLARI = {
  menu: [{ dosya: 'menu_shining_stars', ad: 'Shining Stars', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/romantic.php', indir: wb('Shining Stars'), en: 120 }],
  romantik: [
    { dosya: 'romantik_romantic_inspiration', ad: 'Romantic Inspiration', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/romantic.php', indir: wb('Romantic Inspiration'), en: 120 },
    { dosya: 'romantik_lovely_piano_song', ad: 'Lovely Piano Song', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/romantic.php', indir: wb('Lovely Piano Song') }
  ],
  dram: [
    { dosya: 'dram_nostalgic_piano', ad: 'Nostalgic Piano', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/romantic.php', indir: wb('Nostalgic Piano'), en: 120 },
    { dosya: 'dram_hidden_truth', ad: 'Hidden Truth', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/horror.php', indir: wb('Hidden Truth') }
  ],
  safak: [{ dosya: 'safak_motions', ad: 'Motions', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/upbeat.php', indir: wb('Motions') }],
  gizem: [{ dosya: 'gizem_ice_and_snow', ad: 'Ice and Snow', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/scoring.php', indir: wb('Ice and Snow'), en: 120 }],
  fantastik: [{ dosya: 'fantastik_magic_in_the_garden', ad: 'Magic in the Garden', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/scoring.php', indir: wb('Magic in the Garden'), en: 120 }],
  polisiye: [
    { dosya: 'polisiye_satin_danger', ad: 'Satin Danger', sanatci: 'Kevin MacLeod', lisans: FREEPD, sayfa: 'https://freepd.com/horror.php', indir: wb('Satin Danger'), en: 120 },
    { dosya: 'polisiye_night_on_the_docks_sax', ad: 'Night on the Docks - Sax', sanatci: 'Kevin MacLeod', lisans: CCBY, sayfa: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100137', indir: km('Night on the Docks - Sax'), en: 120 }
  ],
  mafya: [{ dosya: 'mafya_tango_de_manzana', ad: 'Tango de Manzana', sanatci: 'Kevin MacLeod', lisans: CCBY, sayfa: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100404', indir: km('Tango de Manzana'), en: 120 }],
  komedi: [
    { dosya: 'komedi_hopeful', ad: 'Hopeful', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/comedy.php', indir: wb('Hopeful') },
    { dosya: 'komedi_vintage_party', ad: 'Vintage Party', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/comedy.php', indir: wb('Vintage Party') }
  ],
  lofi: [{ dosya: 'lofi_study_and_relax', ad: 'Study and Relax', sanatci: 'Kevin MacLeod', lisans: FREEPD, sayfa: 'https://freepd.com/misc.php', indir: wb('Study and Relax'), en: 120 }],
  lofi_sakin: [{ dosya: 'lofi_sakin_wisdom_in_the_sun', ad: 'Wisdom in the Sun', sanatci: 'Kevin MacLeod', lisans: FREEPD, sayfa: 'https://freepd.com/misc.php', indir: wb('Wisdom in the Sun'), en: 120 }],
  gerilim: [
    { dosya: 'gerilim_horror_suspense', ad: 'Horror Suspense', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/horror.php', indir: wb('Horror Suspense'), en: 120 },
    { dosya: 'gerilim_horror_mystery', ad: 'Horror Mytery', sanatci: 'Rafael Krux', lisans: FREEPD, sayfa: 'https://freepd.com/horror.php', indir: wb('Horror Mytery') }
  ]
};
MUZIK_KAYITLARI.romkom = MUZIK_KAYITLARI.komedi;

// Ortam kayıtları (Freesound, yalnızca CC0). bas/uzun: kaynaktan alınan bölüm; dongu: sonu başına çapraz geçişle eklenen,
// dikişsiz döngü (dosya uzunluğu = uzun). kazanc: sentez ortamın düzeyine oturtan çarpan.
const fs = (id, kul) => `https://freesound.org/people/${kul}/sounds/${id}/`;
const on = (id, uid) => `https://cdn.freesound.org/previews/${Math.floor(id / 1000)}/${id}_${uid}-hq.mp3`;
export const ORTAM_KAYITLARI = {
  deniz: { dosya: 'ortam_deniz', ad: 'Seawash (calm)', sanatci: 'craiggroshek', lisans: 'CC0 1.0', sayfa: fs(176617, 'craiggroshek'), indir: on(176617, 3278970), bas: 20, uzun: 40, kazanc: 0.75 },
  sokak: { dosya: 'ortam_sokak', ad: 'citystreet3.wav', sanatci: 'moxobna', lisans: 'CC0 1.0', sayfa: fs(36734, 'moxobna'), indir: on(36734, 43834), bas: 10, uzun: 45, kazanc: 0.45 },
  kafe: { dosya: 'ortam_kafe', ad: 'Bustling Cafe Ambience', sanatci: 'Talitha5', lisans: 'CC0 1.0', sayfa: fs(509950, 'Talitha5'), indir: on(509950, 4458028), bas: 0, uzun: 28, kazanc: 0.35 },
  yagmur: { dosya: 'ortam_yagmur', ad: 'rain_near_smooth.aif', sanatci: 'loopbasedmusic', lisans: 'CC0 1.0', sayfa: fs(157487, 'loopbasedmusic'), indir: on(157487, 2366774), bas: 0, uzun: 30, kazanc: 0.3 }
};

export const MUZIK_KLASOR = 'muzik/';
export const UZANTI = '.webm';

// Ayarlar / Hakkında için atıf satırları: CC-BY olanlar zorunlu; CC0 olanlar nezaketen ayrı listelenir.
export function muzikAtiflari() {
  const gorulen = new Set(), ccby = [], cc0 = [];
  for (const l of Object.values(MUZIK_KAYITLARI)) for (const p of l) {
    if (gorulen.has(p.dosya)) continue; gorulen.add(p.dosya);
    (p.lisans === CCBY ? ccby : cc0).push(p);
  }
  return {
    ccby: ccby.map(p => `"${p.ad}" ${p.sanatci} (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/`),
    cc0: cc0.map(p => `"${p.ad}" — ${p.sanatci}`)
  };
}
