// Oyunun paylaşılan anlık durumu. Sahne, motor ve arayüz aynı nesneyi okur.
export const S = {
  playing: false,   // bir hikâye oynanıyor mu
  world: null,      // oynanan hikâye
  ep: null,         // oynanan bölüm (kısa hikâyelerde tek bölüm)
  ei: 0,            // bölümün sırası
  k: [],            // bu bölümde verilen kararlar [{ t, not }]
  node: null,       // şu anki düğüm
  creating: false,  // avatar yaratma ekranı açık mı
  speaker: null,    // konuşan karakterin anahtarı (anlatıcıda null)
  lookX: 0,         // kameranın konuşana dönüşü
  kararAni: false,  // karar seçenekleri ekranda (kamera hafifçe yaklaşır)
  yaziyor: false,   // satır daktiloyla yazılıyor (2D karakterin ağzı oynar)
  kalite: 'yuksek', // görüntü kalitesi ('yuksek' | 'dusuk'; scene/stage.js belirler)
  debugCam: null    // testler için sabit kamera [[x,y,z],[hedef]]
};

// Hareket azaltma (işletim sistemi ayarı): açıksa kamera kayması, başlık ve seçim animasyonları kısılır.
export const azHareket = () => { try { return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
