// Oyunun paylaşılan anlık durumu. Sahne, motor ve arayüz aynı nesneyi okur.
export const S = {
  playing: false,   // bir hikâye oynanıyor mu
  world: null,      // oynanan hikâye
  node: null,       // şu anki düğüm
  creating: false,  // avatar yaratma ekranı açık mı
  speaker: null,    // konuşan karakterin anahtarı (anlatıcıda null)
  lookX: 0          // kameranın konuşana dönüşü
};
