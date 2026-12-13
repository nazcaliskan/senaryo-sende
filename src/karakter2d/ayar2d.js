// 2D/3D karakter seçimi. Varsayılan 3D (gerçekçi insanlar, src/insan/); Ayarlar'dan ya da adres satırından (?k3d / ?k2d)
// değiştirilir. WebGL yoksa 2D çizim karakterler kullanılır.
import { gorunum } from '../scene/fotograf/ayar.js';
let sabit = null;
export function k2Aktif() {
  if (sabit !== null) return sabit;
  const g = gorunum();
  if (g === 'foto') return (sabit = false);           // fotogerçekçi biçim: karakterler foto katmanında
  if (g === '2d') return (sabit = true);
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
