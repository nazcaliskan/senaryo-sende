// Seslendirilmiş (ElevenLabs) bölümler: menüde ve bölüm listesinde "🎧 Sesli" rozeti için.
import { SESLI } from './sesli_dizin.js';

const idOf = w => (typeof w === 'string' ? w : w && w.id);
export const sesliMi = (w, ei) => !!(SESLI[idOf(w)] && SESLI[idOf(w)][ei] !== undefined);
export const sesliBolumVar = w => !!SESLI[idOf(w)];
// Rozet öğesi (küçük, sessiz): <span class="sesli" title="…">🎧 Sesli</span>
export function sesliRozet(metin = '🎧 Sesli') {
  const s = document.createElement('span'); s.className = 'sesli'; s.textContent = metin;
  s.title = 'Bu bölüm gerçek seslendirmeyle oynanır'; s.setAttribute('aria-label', 'Seslendirilmiş bölüm');
  return s;
}
