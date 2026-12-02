// 2D/3D karakter seçimi. Varsayılan 2D; Ayarlar'dan ya da adres satırından (?k3d / ?k2d) değiştirilir.
import { ayar } from '../engine/progress.js';
let sabit = null;
export function k2Aktif() {
  if (sabit !== null) return sabit;
  try { const q = new URLSearchParams(location.search); if (q.has('k3d')) return (sabit = false); if (q.has('k2d')) return (sabit = true); } catch (e) {}
  return (sabit = ayar.karakter !== '3d');
}
