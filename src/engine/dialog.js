import { S, azHareket } from './state.js';
import { flags, guven, cond, saves, putSaves, resetState } from './progress.js';
import { normChoice } from './graph.js';
import { applyChoice, applyNode } from './rules.js';
import { episodesOf, isSeason, endKey } from './episodes.js';
import { beginEpisode, saveAt, completeEpisode, finishSeason } from './sezon.js';
import { fadeThrough, clearFade } from './transition.js';
import { kararAgirligi, ONEM_ESIK } from './onem.js';
import { N } from '../stories/_ortak.js';
import { fmt } from '../avatar/profil.js';
import { els, $, toast } from '../ui/dom.js';
import { loadSet, setMood, stageCast, loadCast, currentSet, setHazirla, satirGoster, kameraKay } from '../scene/stage.js';
import { showEnd } from '../ui/end.js';
import { showAcilis, acilisKapat, showBolumSonu } from '../ui/bolum.js';
import { defterGoster } from '../ui/defter.js';
import { telDugum, telAnlati, telSatir, telBitir, telMesgul, telKapat, mesajSecimi, telGonder } from '../ui/telefon.js';
import { anlaticiHazirla, anlaticiOku, anlaticiDur } from '../audio/anlatici.js';
import { sesTur, sesMekan, sesSatir, sesKarar, sesDelil, sesGuven } from '../audio/ses.js';

// Diyalog motoru: düğümler arasında gezinir, satırları daktilo efektiyle yazar, kararları gösterir.
// S.world oynanan hikâye, S.ep oynanan bölüm (kısa hikâyelerde tek bölüm), S.k bu bölümdeki kararlar.
let gecis = 0;

// Delil defteri ve ilişki göstergesi (hikâye `deliller` ve `iliskiler` tanımlıyorsa).
function delilBildir(d) {
  const w = S.world; if (!d || !w || !w.deliller) return;
  for (const k of [].concat(d)) if (!flags.has('delil_' + k) && w.deliller[k]) { toast('Deftere eklendi: ' + w.deliller[k].ad); sesDelil(); }
}
function iliskiBildir(once) {
  const w = S.world; if (!once || !w || !w.iliskiler) return;
  for (const k in w.iliskiler) { const a = once[k] !== undefined ? once[k] : 2, b = guven[k] !== undefined ? guven[k] : 2;
    const ad = w.iliskiler[k].ad || k, guvenTuru = w.iliskiler[k].tur === 'guven';
    if (b > a) { toast(guvenTuru ? ad + ' sana daha çok güveniyor' : ad + ' bunu beğendi ♥'); sesGuven(1); return; } if (b < a) { toast(ad + ' bunu unutmayacak'); sesGuven(-1); return; } }
}
let lines = [], lineI = 0, full = '', shown = 0, typing = false, waitingChoice = false, busy = false;

export function tickText(dt) {
  S.yaziyor = typing;
  if (!typing) return; shown += dt * 52;
  if (shown >= full.length) { shown = full.length; typing = false; els.hint.textContent = 'devam etmek için dokun'; }
  els.text.textContent = full.slice(0, Math.floor(shown));
  S.yaziKonum = shown;   // 2D karakterlerin ağız hareketi (karakter2d/sahne2d.js) yazılan konumu izler
}
const lum = c => ((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11;
// Önceki iki anlatıcı satırı (telefon ekranı için bağlam).
const oncekiAnlati = () => lines.slice(Math.max(0, lineI - 2), lineI).filter(l => l[0] === N).map(l => fmt(l[1])).join(' ');
function showLine() {
  const [k, t] = lines[lineI];
  // Telefon açıkken karakter satırı mesaj balonu olur; anlatı kutusu yalnızca "devam" ipucunu gösterir.
  if (k !== N && telSatir(k, fmt(t), oncekiAnlati())) {
    anlaticiDur(); els.dlg.classList.add('telk'); S.speaker = null;
    full = fmt(t); shown = full.length; typing = false; els.text.textContent = ''; els.hint.textContent = 'devam etmek için dokun';
    satirGoster(null, full, S.node && S.node.mood); return;
  }
  els.dlg.classList.remove('telk');
  if (k === N) telAnlati(fmt(t), oncekiAnlati());
  if (k === N) { els.who.textContent = 'Anlatıcı'; els.who.className = 'narr'; els.who.style.background = ''; els.who.style.color = ''; S.speaker = null; anlaticiOku(S.world, t, fmt(t)); }
  else anlaticiDur();
  if (k !== N) {
    const c = S.ep.cast[k]; els.who.textContent = c.ad; els.who.className = ''; els.who.style.background = '#' + c.renk.toString(16).padStart(6, '0'); els.who.style.color = lum(c.renk) > 150 ? '#1a1405' : '#fff'; S.speaker = k; }
  full = fmt(t); shown = 0; typing = true; els.text.textContent = ''; els.hint.textContent = '';
  satirGoster(k === N ? null : k, full, S.node && S.node.mood);
}

const routeOf = n => n.route.find(r => cond(r[0]))[1];

function saveNode(id) {
  const w = S.world;
  if (isSeason(w)) saveAt(w, S.ei, id, flags, guven, S.k);
  else { saves[w.id] = { n: id, f: [...flags] }; putSaves(); }
}

// acilis: verilirse (bölüm açılış kartı) kart kapanana kadar ekran karanlık kalır ve düğümün kendi kartı gösterilmez.
export function goNode(id, acilis) {
  const world = S.world, ep = S.ep, nodes = ep.nodes;
  let n = nodes[id];
  // Satırı olmayan route düğümü hemen yönlendirir; satırı olan, satırlar bitince yönlendirir.
  while (n.route && !n.lines) { id = routeOf(n); n = nodes[id]; }
  const set = n.set || ep.set, change = set !== currentSet() || !!n.bolum || !!acilis, ep0 = ep, onceki = S.node;
  const benim = ++gecis;          // daha yeni bir geçiş başlarsa bu iptal olur
  els.choices.classList.remove('on'); els.choices.textContent = ''; waitingChoice = false; S.kararAni = false; S.speaker = null;
  const enter = () => {
    S.node = n; loadSet(set); setMood(n.mood); sesMekan(set, n.mood);
    stageCast((n.on || []).map(k => k.split('?')).filter(p => cond(p[1])).map(p => p[0]));
    telDugum(n, ep.cast);
    if (n.toast) toast(n.toast);
    delilBildir(n.delil); applyNode(n, flags); iliskiBildir(null);
    if (n.end) {
      if (isSeason(world)) finishSeason(world, S.ei, S.k); else { delete saves[world.id]; putSaves(); }
      els.play.classList.remove('on'); setTimeout(() => showEnd(id), 1200); return;
    }
    if (n.son) completeEpisode(world, S.ei, flags, guven, S.k); else saveNode(id);
    lines = (n.lines || []).filter(l => cond(l[2])); lineI = 0;
    if (!lines.length) { els.play.classList.remove('on'); if (n.son) setTimeout(() => showBolumSonu(), 600); return; }
    if (!busy) { els.play.classList.add('on'); showLine(); }
  };
  // Aynı mekânda yeni sahne: karartma yok, kamera hafifçe kayar.
  if (!change) { if (onceki && onceki !== n) kameraKay(); enter(); return; }
  busy = true; els.play.classList.remove('on');
  const hazir = setHazirla(set);
  fadeThrough(acilis ? '' : n.bolum, () => {
    if (benim !== gecis) return null;
    if (!S.playing || S.ep !== ep0) return false;
    enter();
  }, acilis ? 900 : n.bolum ? 1600 : 260, ok => {
    busy = false;
    if (ok && S.playing && S.node === n && !n.end && lines.length) { els.play.classList.add('on'); showLine(); }
  }, acilis ? Promise.all([hazir, acilis]) : hazir);
}

export function advance() {
  const node = S.node;
  if (!S.playing || waitingChoice || busy || !node || node.end) return;
  if (typing) { shown = full.length; telBitir(); return; }
  if (telMesgul()) { telBitir(); return; }
  if (lineI < lines.length - 1) { lineI++; sesSatir(); showLine(); return; }
  if (node.son) { els.play.classList.remove('on'); S.speaker = null; showBolumSonu(); return; }
  if (!node.choices) { sesSatir(); goNode(node.next || routeOf(node)); return; }
  waitingChoice = true; S.kararAni = true; els.hint.textContent = 'kararın?'; S.speaker = null;
  els.dlg.classList.remove('telk'); telBitir();
  let secildi = false;
  node.choices.map(normChoice).filter(c => cond(c.if)).forEach((c, i) => {
    const metin = fmt(c.t), mesaj = mesajSecimi(metin), agirlik = kararAgirligi(S.world, c);
    const b = document.createElement('button'), s = document.createElement('small'); s.textContent = mesaj ? 'Mesaj yaz · ' + (i + 1) : 'Seçim ' + (i + 1); b.append(s, document.createTextNode(metin));
    // Büyük etkili karar: küçük, sessiz bir işaret (yolu ya da ilişkileri belirgin biçimde değiştirir).
    if (agirlik >= ONEM_ESIK) { const o = document.createElement('i'); o.className = 'onem'; o.title = 'Bu seçim hikâyeyi değiştirecek'; o.setAttribute('aria-label', 'Bu seçim hikâyeyi değiştirecek'); s.appendChild(o); b.classList.add('agir'); }
    if (mesaj) b.classList.add('mesaj');
    b.style.setProperty('--i', i);
    b.addEventListener('click', e => { e.stopPropagation(); if (secildi) return; secildi = true; sesKarar(!!(c.toast || c.delil || c.guven)); const once = { ...guven }; applyChoice(c, flags, guven); delilBildir(c.delil); if (c.toast) toast(c.toast); else iliskiBildir(once); S.k.push({ t: metin, not: c.toast || '', o: agirlik });
      const n0 = S.node, ep0 = S.ep, sonra = (ms, f) => setTimeout(() => { if (S.playing && S.node === n0 && S.ep === ep0) f(); }, ms);
      // Mesaj seçiminde balon telefona düşsün, sonra hikâye ilerlesin (yalnızca görsel gecikme).
      if (mesaj) { telGonder(mesaj); els.choices.classList.remove('on'); sonra(750, () => goNode(c.to)); return; }
      // Seçilen seçenek kısa bir an vurgulanır, ötekiler söner; sonra hikâye ilerler.
      b.classList.add('secildi'); els.choices.classList.add('secim');
      sonra(azHareket() ? 160 : 460, () => goNode(c.to)); }); els.choices.appendChild(b); });
  if (node.ipucu) { const hb = document.createElement('button'); hb.id = 'ipucu'; hb.textContent = 'İpucu göster'; const tip = node.ipucu;
    hb.addEventListener('click', e => { e.stopPropagation(); const d = document.createElement('div'); d.id = 'ipucuT'; d.textContent = 'İpucu: ' + tip; hb.replaceWith(d); }); els.choices.appendChild(hb); }
  els.choices.classList.remove('secim'); els.choices.classList.add('on');
}

function enterPlay(w, ei) {
  const ep = episodesOf(w)[ei];
  S.world = w; S.ep = ep; S.ei = ei; S.playing = true; busy = false; S.node = null; loadCast(ep.cast); S.lookX = 0; telKapat(); acilisKapat();
  for (const id of ['menu', 'end', 'bolumler', 'bolumSonu']) $(id).classList.remove('on');
  els.toMenu.style.display = ''; $('restart').style.display = ''; defterGoster(w); anlaticiHazirla(w);
  els.topAd.textContent = w.ad; els.topTur.textContent = isSeason(w) ? w.tur + ' · Bölüm ' + ep.no : w.tur;
  sesTur(w.tur);
  return ep;
}

// Sezonlu hikâyede bir bölümü başlatır. mode: 'devam' ya da 'yeni'.
export function startEpisode(w, ei, mode) {
  const ep = enterPlay(w, ei), b = beginEpisode(w, ei, mode);
  resetState(b.f, b.g); S.k = b.k.slice();
  if (b.n && ep.nodes[b.n]) goNode(b.n);
  else goNode(ep.start, showAcilis(w, ep, b.oncekiTum));
}

// Kısa hikâyeyi başlatır (sezonlu hikâyede sıradaki bölümü).
export function startWorld(w, fresh) {
  if (isSeason(w)) { const s = saves[w.id]; const ei = s && typeof s.b === 'number' ? s.b : 0; startEpisode(w, ei, fresh ? 'yeni' : 'devam'); return; }
  const ep = enterPlay(w, 0); S.k = [];
  const sv = !fresh && saves[w.id];
  resetState();
  if (sv && ep.nodes[sv.n] && !ep.nodes[sv.n].end) { resetState(sv.f || []); goNode(sv.n); } else goNode(ep.start, showAcilis(w, ep, null));
}

// Oynanan bölümü baştan başlatır ("Baştan" ve "Başka bir yol dene").
export function restartCurrent() {
  if (!S.world) return; clearFade(); acilisKapat();
  if (isSeason(S.world)) startEpisode(S.world, S.ei, 'yeni'); else startWorld(S.world, true);
}

// Menüye dönerken motoru durdurur.
export function stopPlay() { telKapat(); anlaticiDur(); acilisKapat(); S.playing = false; S.speaker = null; S.node = null; busy = false; clearFade(); }

export const isWaitingChoice = () => waitingChoice;
export const currentEndKey = id => endKey(S.ei, id, S.world);
export const debugState = () => ({ node: S.node, busy, waitingChoice, typing, lineI, n: lines.length, ei: S.ei, flags: [...flags], guven: { ...guven }, k: S.k });
