// 2D/3D karakter seçimi. Varsayılan 3D (gerçekçi insanlar, src/insan/); Ayarlar'dan ya da adres satırından (?k3d / ?k2d)
// değiştirilir. WebGL yoksa 2D çizim karakterler kullanılır.
import { ayar } from '../engine/progress.js';
let sabit = null;
export function k2Aktif() {
  if (sabit !== null) return sabit;
  try { const q = new URLSearchParams(location.search); if (q.has('k3d')) return (sabit = false); if (q.has('k2d')) return (sabit = true); } catch (e) {}
  if (ayar.karakter === '2d' && ayar.karakterSecim) return (sabit = true);
  return (sabit = !webglVar());
}

// Çalışırken 3D karakterler çizilemez olursa (yedek mod: bağlam kaybı, siyah ekran) 2D'ye geçilir.
export function k2Zorla() { sabit = true; }

// three.js (r163+) yalnızca WebGL2 ile çalışır: WebGL1 olan cihaz (eski iOS, kapalı WebGL2) 3D'yi çizemez.
function webglVar() {
  try {
    const c = document.createElement('canvas'), gl = c.getContext('webgl2');
    if (gl) { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }   // yalnızca sınama: bağlam hemen bırakılır
    return !!gl;
  } catch (e) { return false; }
}
