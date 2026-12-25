import './style.css';
import { S } from './engine/state.js';
import { flags, guven } from './engine/progress.js';
import { tickText, advance, goNode, startWorld, startEpisode, restartCurrent, isWaitingChoice, debugState, otoDuraklat, otoDurum } from './engine/dialog.js';
import { WORLDS } from './stories/index.js';
import { profil, profilVar } from './avatar/profil.js';
import { openProfil, initCreator } from './avatar/creator.js';
import { init3d, resize, loadSet, setMood, stageCast, satirGoster, buildMe, renderFrame, visibleCast, rebuildChars, setKalite, avatarDondur, avatarBirak, cihazGucu, ilkMekan, kaliteAdi, cizimSayaci, hatDurumu, insanlar, yedegeGec } from './scene/stage.js';
import { arkaGoster, yedekDurum } from './scene/arka.js';
import { sesIstatistik } from './audio/anlatici.js';
import { bildirimYukle, anizotropiAyarla } from './insan/yukle.js';
import { ayar, putAyar } from './engine/progress.js';
import { els, $, yukleniyorken } from './ui/dom.js';
import { showMenu, renderWorlds } from './ui/menu.js';
import { initKurallar } from './ui/kurallar.js';
import { initKoleksiyon } from './ui/koleksiyon.js';
import { initBolum, openBolumler } from './ui/bolum.js';
import { initAyarlar, onKalite } from './ui/ayarlar.js';
import { initDefter } from './ui/defter.js';
import { initEnd } from './ui/end.js';
import { sesBaslat, sesDurum, sesOrnekle } from './audio/ses.js';
import { k2Aktif } from './karakter2d/ayar2d.js';
import { kadro2dKare } from './karakter2d/sahne2d.js';
import { fotoAktif } from './scene/fotograf/ayar.js';
import { fotoBaslat, fotoKare, fotoDurum } from './scene/fotograf/sahne.js';

// Giriş noktası: olayları bağlar, sahneyi kurar, döngüyü başlatır.
initCreator(); initKurallar(); initKoleksiyon(); initBolum(); initAyarlar(); initDefter(); initEnd();
els.dlg.addEventListener('click', advance); $('stage').addEventListener('click', advance);
// Telefon ekranı açıkken #play bütün ekranı kaplar: telefona ya da boşluğa dokunmak da hikâyeyi ilerletir.
els.play.addEventListener('click', e => { if (!e.target.closest('#dlg')) advance(); });
els.toMenu.addEventListener('click', showMenu); els.endMenu.addEventListener('click', showMenu);
els.again.addEventListener('click', restartCurrent);
$('restart').addEventListener('click', restartCurrent);
// Otomatik akış düğmesi: duraklat / sürdür (Ayarlar'da kapalıysa açar).
$('otoBtn').addEventListener('click', e => { e.stopPropagation(); if (ayar.oto === false) { ayar.oto = true; putAyar(); otoDuraklat(false); } else otoDuraklat(); });
window.addEventListener('keydown', e => {
  if (!S.playing) return;
  if (isWaitingChoice() && (e.key === '1' || e.key === '2' || e.key === '3')) { const b = els.choices.querySelectorAll('button:not(#ipucu)')[+e.key - 1]; if (b) b.click(); }
  else if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
  else if (e.code === 'KeyP' && !e.repeat) otoDuraklat();
});
window.addEventListener('resize', resize);
// Ses: tarayıcılar sesi ancak bir kullanıcı etkileşiminden sonra başlatır. Her dokunuşta askıdaysa sürdürülür
// (eski iOS Safari pointerdown'ı etkileşim saymadığı için touchend ve click de dinlenir).
for (const ev of ['pointerdown', 'keydown', 'touchend', 'click']) window.addEventListener(ev, sesBaslat, { capture: true, passive: true });

// Fotogerçekçi biçim (varsayılan; src/scene/fotograf/): önceden çizilmiş plakalar ve karakter görüntüleri, WebGL kurulmaz.
const FOTO = fotoAktif();
const has3d = FOTO ? false : init3d();
if (FOTO) fotoBaslat();
// WebGL2 yoksa (three.js r163+ WebGL1 desteklemez) güvence katmanı: mekânın önceden alınmış görüntüsü + 2D karakterler.
else if (!has3d) { yedegeGec('WebGL2 kullanılamıyor'); arkaGoster('yali'); }
buildMe(); renderWorlds();
// Menünün arkasındaki mekân, menü ekrana çizildikten sonra yüklenir (açılışı geciktirmesin; bu arada başka bir
// mekân istenirse hiç yüklenmez).
if (has3d || FOTO) requestAnimationFrame(() => setTimeout(() => { if (!S.playing) ilkMekan('yali'); }, 120));

// 3D insanlar (scripts/insan-rb/ ile Microsoft Rocketbox avatarlarından, MIT, üretilir): katalog koda gömülüdür; karakterler kurulur;
// her karakterin ağları ve dokuları yalnızca gerektiğinde iner (ilk açılışta yalnızca oyuncunun avatarı).
// Otomatik: cihazın gücüne göre (stage.js cihazGucu); çalışırken yavaşlık ölçülürse hafife iner (otoSonuc).
export const istenenKalite = () => (ayar.kalite === 'yuksek' || ayar.kalite === 'dusuk') ? ayar.kalite : (ayar.otoSonuc === 'dusuk' || !has3d ? 'dusuk' : cihazGucu());
export function kaliteUygula() {
  if (!has3d) return Promise.resolve(false);
  const k = istenenKalite(); setKalite(k);
  if (k2Aktif()) return Promise.resolve(false);   // 2D karakterlerde insan modelleri yüklenmez
  anizotropiAyarla(k === 'yuksek' ? 8 : 2);
  return yukleniyorken(bildirimYukle().then(() => { rebuildChars(); return true; }, () => false));
}
const modellerHazir = kaliteUygula();
onKalite(kaliteUygula);

// Avatar ekranında modeli parmakla döndürme.
let surukX = null;
// Düzenleyici açıkken ekranın panel dışındaki boş kısmı (#profil katmanı) ya da tuval sürüklenebilir.
for (const id of ['gl', 'profil']) {
  const el = $(id);
  el.addEventListener('pointerdown', e => { if (S.creating && !k2Aktif() && (e.target === el)) { surukX = e.clientX; el.setPointerCapture(e.pointerId); } });
  el.addEventListener('pointermove', e => { if (surukX !== null) { avatarDondur(e.clientX - surukX); surukX = e.clientX; } });
  for (const ev of ['pointerup', 'pointercancel']) el.addEventListener(ev, () => { surukX = null; avatarBirak(); });
}

// Otomatik kalite: sahnenin çizildiği 3 saniyelik iki ölçümde üst üste kare hızı 30'un altındaysa hafif kaliteye
// (2D ya da 3D karakterlerde aynı) geçer. Sahne çizilmeyen (duran) anlar ölçülmez.
let fpsN = 0, fpsT = 0, fpsCiz = 0, yavas = 0;
function fpsOlc(dt, cizdi) {
  if (ayar.kalite !== 'otomatik' || kaliteAdi() !== 'yuksek' || document.hidden) return;
  fpsN++; fpsT += dt; if (cizdi) fpsCiz++; if (fpsT < 3) return;
  const fps = fpsN / fpsT, olcum = fpsCiz >= 20; fpsN = 0; fpsT = 0; fpsCiz = 0;
  if (!olcum) return;
  yavas = fps < 30 ? yavas + 1 : 0;
  if (yavas >= 2) { yavas = 0; ayar.otoSonuc = 'dusuk'; putAyar(); kaliteUygula(); }
}
if (profilVar()) showMenu(); else openProfil();
try { performance.mark('menu-hazir'); } catch (e) {}

let t0 = 0;
// Altyazı süresi gerçek zamanla akar: kare hızı düşse de (yavaş cihaz, ağır sahne; kareler 0,5 sn'yi aşabilir) satırlar
// zamanında ilerler; eskiden kare başına en çok 0,5 sn sayıldığı için yavaş karelerde akış yarı hıza düşüyordu.
// Sekme gizlenip geri gelince ilk kare saymaz (aradaki süre satırı atlatmasın).
let t0Sifirla = true;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { t0Sifirla = true; });
function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000; if (t0Sifirla) { t0 = t; t0Sifirla = false; }
  const dt = Math.min(0.05, t - t0), gercekDt = Math.min(2, Math.max(0, t - t0)); t0 = t;
  tickText(gercekDt);   // altyazı süresi gerçek zamanla akar (kare hızından bağımsız)
  const cizdi = renderFrame(t, dt);
  kadro2dKare(t, dt);
  if (FOTO) fotoKare(t, dt);
  if (dt > 0 && dt < 0.5) fpsOlc(dt, cizdi);
}
requestAnimationFrame(frame);

// Testler ve hata ayıklama için.
window.__senaryo = { S, fotoDurum, stageCast, satirGoster, hatDurumu, loadSet, otoDurum, otoDuraklat, kaliteAdi, cizimSayaci, setMood, get profil() { return profil; }, openProfil, buildMe, WORLDS, startWorld, startEpisode, openBolumler, goNode, advance, showMenu, flags, guven, state: debugState, visibleCast, insanlar, modellerHazir, yedekDurum, yedegeGec, sesIstatistik, rebuildChars, kaliteUygula, sesDurum, sesOrnekle };

// ---------------------------------------------------------------- telefon ve yayın

// Klavye açılınca görünür alan küçülür: ekranlar görünür yüksekliğe göre boyutlansın (--vvh).
function gorunurAlan() { const v = window.visualViewport; document.documentElement.style.setProperty('--vvh', (v ? v.height : window.innerHeight) + 'px'); }
gorunurAlan();
if (window.visualViewport) window.visualViewport.addEventListener('resize', gorunurAlan);
window.addEventListener('orientationchange', () => setTimeout(() => { gorunurAlan(); resize(); }, 250));
// Ad kutusuna dokununca klavyenin altında kalmasın.
document.addEventListener('focusin', e => { if (e.target && e.target.id === 'pAd') setTimeout(() => e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300); });

// Çevrimdışı uyarısı
let cevrimT = null;
const cevrim = () => { const e = $('cevrimdisi'), off = navigator.onLine === false; e.classList.toggle('on', off); e.classList.remove('gizle'); clearTimeout(cevrimT); if (off) cevrimT = setTimeout(() => e.classList.add('gizle'), 5000); };
window.addEventListener('online', cevrim); window.addEventListener('offline', cevrim); cevrim();

// Çevrimdışı çalışma için service worker (yalnızca derlenmiş sürümde)
if (import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load', () => {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(r => r.update && r.update().catch(() => {})).catch(() => {});   // sw.js HTTP önbelleğinden okunmaz: yeni sürüm hemen fark edilir
  const bildir = () => navigator.serviceWorker.ready.then(r => r.active && r.active.postMessage({ onbellek: performance.getEntriesByType('resource').map(e => e.name).filter(u => u.startsWith(location.origin)) }));
  bildir(); modellerHazir.then(bildir);
});
