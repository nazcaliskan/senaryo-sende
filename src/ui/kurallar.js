import { $ } from './dom.js';

// Kurallar ekranı. İlk oyundan önce bir kez gösterilir (senaryo_kural).
let afterKur = null;
export const openKur = cb => { afterKur = cb || null; $('kurallar').classList.add('on'); };
export const kuralGoruldu = () => { try { return !!localStorage.getItem('senaryo_kural'); } catch (e) { return false; } };
export function initKurallar() {
  $('openKur').addEventListener('click', () => openKur());
  $('kurKapat').addEventListener('click', () => { $('kurallar').classList.remove('on'); try { localStorage.setItem('senaryo_kural', '1'); } catch (e) {} const cb = afterKur; afterKur = null; if (cb) cb(); });
}
