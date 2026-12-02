// Anlatıcı ses profilleri: hikâyenin türüne göre anlatıcı kimin sesiyle konuşur.
// Hem oyun (tarayıcı TTS yedeği) hem scripts/seslendir.mjs (ElevenLabs üretimi) bu dosyayı kullanır.
//  - elevenlabs: hazır ses dosyası üretilirken kullanılan voice_id (eleven_multilingual_v2 ile Türkçe okur)
//  - tts: tarayıcı Web Speech API yedeği için cinsiyet tercihi, perde (pitch) ve hız (rate)
export const PROFILLER = {
  korku: {
    ad: 'Ürkütücü anlatıcı',
    elevenlabs: { id: 'N2lVS1w4EtoT3dr4eOWO', ad: 'Callum - Husky Trickster', ayar: { stability: 0.4, similarity_boost: 0.8, style: 0.45 } },
    tts: { cinsiyet: 'erkek', pitch: 0.55, rate: 0.82 }
  },
  erkek: {
    ad: 'Olgun erkek anlatıcı',
    elevenlabs: { id: 'onwK4e9ZLuTAKqWW03F9', ad: 'Daniel - Steady Broadcaster', ayar: { stability: 0.6, similarity_boost: 0.75, style: 0.2 } },
    tts: { cinsiyet: 'erkek', pitch: 0.9, rate: 0.95 }
  },
  kadin: {
    ad: 'Genç kadın anlatıcı',
    elevenlabs: { id: 'aEJD8mYP0nuof1XHShVY', ad: 'GÖZDE ARIKAN', ayar: { stability: 0.5, similarity_boost: 0.75, style: 0.3 } },
    tts: { cinsiyet: 'kadin', pitch: 1.2, rate: 1.0 }
  }
};

// Bilinen hikâyeler için açık eşleme. Burada olmayan hikâye türünden tahmin edilir.
export const HIKAYE_PROFIL = {
  gece: 'korku',    // Gerilim
  vapur: 'korku',   // Cinayet: fırtınada mahsur kalmış gemide katil
  ekip: 'erkek',    // Polisiye
  racon: 'erkek',   // Mafya draması
  yali: 'kadin',    // Yalı draması
  pencere: 'kadin', // Romantik dram
  masa: 'kadin',    // Romantik komedi
  fal: 'kadin'      // Fantastik gençlik
};

// Tür adından profil tahmini (yeni hikâyeler için). Sıra önemli: ilk eşleşen kazanır.
const KURALLAR = [
  [/korku|gerilim|gizem|dehşet|paranormal|hayalet|lanet|cinayet|psikolojik|karanlık/, 'korku'],
  [/polisiye|dedektif|mafya|suç|racon|aksiyon|savaş|tarih|western|casus|soygun/, 'erkek'],
  [/romant|aşk|komedi|dram|gençlik|fantastik|masal|okul|yalı|aile/, 'kadin']
];
const kucuk = s => String(s || '').toLocaleLowerCase('tr-TR');
export function turdenProfil(tur) {
  const t = kucuk(tur);
  for (const [re, p] of KURALLAR) if (re.test(t)) return p;
  return 'kadin';
}

// Hikâye nesnesi ({ id, tur }) ya da yalnızca id alır; profil anahtarını döndürür.
export function profilAnahtari(w) {
  const id = typeof w === 'string' ? w : w && w.id;
  if (id && HIKAYE_PROFIL[id]) return HIKAYE_PROFIL[id];
  return turdenProfil(w && typeof w === 'object' ? w.tur : '');
}
export const profilOf = w => PROFILLER[profilAnahtari(w)];

// Tarayıcı TTS ayarı: profilin sesi, hız türe göre ince ayarlı (korku/gerilim yavaş, komedi biraz hızlı).
// ElevenLabs üretimini (scripts/seslendir.mjs) etkilemez.
export function ttsAyari(w) {
  const p = Object.assign({ cinsiyet: 'kadin', pitch: 1, rate: 1 }, (profilOf(w) || {}).tts);
  const tur = kucuk(w && typeof w === 'object' ? w.tur : '');
  if (/komedi|komik|eğlence/.test(tur)) p.rate = Math.round(p.rate * 1.08 * 100) / 100;
  else if (/korku|gerilim|dehşet|paranormal/.test(tur) && profilAnahtari(w) !== 'korku') p.rate = Math.round(p.rate * 0.9 * 100) / 100;
  return p;
}
