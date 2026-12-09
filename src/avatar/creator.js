import { ac, kur } from '../karakter2d/duzenleyici.js';

// Avatar yaratma ekranı ("Başrol kim?"). 2D ve 3D karakterlerde aynı düzenleyici kullanılır (karakter2d/duzenleyici.js):
// seçimler profil.k2'de saklanır; 3D'de önizleme sahnedeki 3D avatardır (stage.js buildMe, insan/esle3d.js), büyük ve
// parmakla döndürülebilir. Böylece düzenleyicide görülen avatar oyundakiyle birebir aynıdır.
export function openProfil() { return ac(); }
export function initCreator() { return kur(); }
