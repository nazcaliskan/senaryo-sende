// Görüntü biçimi: 'foto' (fotogerçekçi: önceden Blender Cycles ile çizilmiş mekân plakaları ve karakter görüntüleri,
// varsayılan), '3d' (gerçek zamanlı three.js sahnesi ve 3D insanlar) ya da '2d' (3D mekân + çizim karakterler).
// Ayarlar'dan (ayar.gorunum) ya da adres satırından (?foto, ?k3d, ?k2d) seçilir. Fotogerçekçi biçim WebGL kullanmaz:
// yalnızca DOM görüntüleri (her cihazda, iPhone'da da güvenle çizilir).
import { ayar } from '../../engine/progress.js';

let sabit = null;
export function gorunum() {
  if (sabit) return sabit;
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('foto')) return (sabit = 'foto');
    if (q.has('k3d')) return (sabit = '3d');
    if (q.has('k2d')) return (sabit = '2d');
  } catch (e) { /* adres yok (node) */ }
  if (ayar.gorunum === '3d' || ayar.gorunum === '2d' || ayar.gorunum === 'foto') return (sabit = ayar.gorunum);
  // eski kayıt: oyuncu çizim karakterleri bilerek seçtiyse onda kalır
  if (ayar.karakter === '2d' && ayar.karakterSecim) return (sabit = '2d');
  return (sabit = 'foto');
}
export const fotoAktif = () => gorunum() === 'foto';
