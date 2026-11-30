import './style.css';
import { S } from './engine/state.js';
import { flags } from './engine/progress.js';
import { tickText, advance, goNode, startWorld, startEpisode, restartCurrent, isWaitingChoice, debugState } from './engine/dialog.js';
import { WORLDS } from './stories/index.js';
import { profil, profilVar } from './avatar/profil.js';
import { openProfil, initCreator } from './avatar/creator.js';
import { init3d, resize, loadSet, setMood, buildMe, renderFrame, visibleCast } from './scene/stage.js';
import { els, $ } from './ui/dom.js';
import { showMenu, renderWorlds } from './ui/menu.js';
import { initKurallar } from './ui/kurallar.js';
import { initKoleksiyon } from './ui/koleksiyon.js';
import { initBolum, openBolumler } from './ui/bolum.js';
import { initAyarlar } from './ui/ayarlar.js';

// Giriş noktası: olayları bağlar, sahneyi kurar, döngüyü başlatır.
initCreator(); initKurallar(); initKoleksiyon(); initBolum(); initAyarlar();
els.dlg.addEventListener('click', advance); $('stage').addEventListener('click', advance);
els.toMenu.addEventListener('click', showMenu); els.endMenu.addEventListener('click', showMenu);
els.again.addEventListener('click', restartCurrent);
$('restart').addEventListener('click', restartCurrent);
window.addEventListener('keydown', e => {
  if (!S.playing) return;
  if (isWaitingChoice() && (e.key === '1' || e.key === '2' || e.key === '3')) { const b = els.choices.querySelectorAll('button:not(#ipucu)')[+e.key - 1]; if (b) b.click(); }
  else if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
});
window.addEventListener('resize', resize);

if (init3d()) { loadSet('yali'); setMood(); } else $('stage').style.background = 'linear-gradient(#23335a, #0b0a0f)';
buildMe(); renderWorlds();
if (profilVar()) showMenu(); else openProfil();

let t0 = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000, dt = Math.min(0.05, t - t0); t0 = t;
  tickText(dt);
  renderFrame(t, dt);
}
requestAnimationFrame(frame);

// Testler ve hata ayıklama için.
window.__senaryo = { get profil() { return profil; }, openProfil, buildMe, WORLDS, startWorld, startEpisode, openBolumler, goNode, advance, showMenu, flags, state: debugState, visibleCast };
