// Fotogerçekçi karakter görüntüleri (scripts/foto) ve sinematik kapağı (scripts/kapak) henüz üretilmemiş hikâyeler.
// Görüntüler üretilene kadar bu hikâyelerin karakterleri kendi avatarlarının oyuncu görüntüsüyle (özgün renkleriyle)
// görünür (src/scene/fotograf/bildirim.js kisiBul), kapakları da 2D yedek kapakla çizilir (src/ui/kapak.js).
// Testler bu yedeklerin gerçekten var olduğunu denetler. Görüntüler üretilince hikâye bu listeden çıkarılır; o zaman
// testler tam görüntüyü ister. Üretilecek karakterlerin listesi: docs/YENI_HIKAYELER_RENDER.md
export const RENDER_BEKLEYEN = ['firar', 'aidat', 'dukkan', 'kombi', 'sandik', 'kedi', 'canta', 'ekmek'];
