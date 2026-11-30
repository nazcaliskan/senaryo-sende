import { S } from '../engine/state.js';
import { episodesOf } from '../engine/episodes.js';
import { status, replayLosesProgress } from '../engine/sezon.js';
import { startEpisode } from '../engine/dialog.js';
import { fmt } from '../avatar/profil.js';
import { $ } from './dom.js';
import { showMenu } from './menu.js';
import { sesBolumSonu } from '../audio/ses.js';

// Sezonlu hikâyelerin ekranları: bölüm listesi, "Önceki bölümde", bölüm sonu.

const DURUM = { oynandi: 'Oynandı', devam: 'Devam et', siradaki: 'Sıradaki', kilitli: 'Kilitli', yakinda: 'Yakında' };
const saat = ts => new Date(ts).toLocaleString('tr-TR', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
function kilitNotu(st, ep, eps) {
  if (st.acilir) return 'Günde bir bölüm: ' + saat(st.acilir) + ' açılır';
  const once = eps[ep.ei - 1];
  return once ? 'Önce ' + once.no + '. bölümü bitir' : '';
}

export function openBolumler(w) {
  const eps = episodesOf(w), list = $('blList'); list.textContent = '';
  $('blAd').textContent = w.ad; $('blNot').textContent = w.tur + ' · ' + eps.length + ' bölüm';
  let lastS = -1;
  for (const ep of eps) {
    if (w.sezonlar.length > 1 && ep.si !== lastS) { const h = document.createElement('div'); h.className = 'sezon'; h.textContent = ep.sezonAd; list.appendChild(h); lastS = ep.si; }
    const st = status(w, ep.ei), b = document.createElement('button'); b.className = 'bolum ' + st.tip;
    const no = document.createElement('span'); no.className = 'no'; no.textContent = st.tip === 'oynandi' ? '✓' : ep.no;
    const ad = document.createElement('span'); ad.className = 'ad'; ad.textContent = ep.no + '. Bölüm · ' + ep.ad;
    const alt = st.tip === 'oynandi' ? 'Yeniden oyna' : st.tip === 'kilitli' ? kilitNotu(st, ep, eps) : st.tip === 'yakinda' ? 'Yazılıyor' : '';
    if (alt) { const sm = document.createElement('small'); sm.textContent = alt; ad.appendChild(sm); }
    const dr = document.createElement('span'); dr.className = 'dr'; dr.textContent = DURUM[st.tip];
    b.append(no, ad, dr);
    if (st.tip === 'kilitli' || st.tip === 'yakinda') b.disabled = true;
    else b.addEventListener('click', () => {
      if (st.tip === 'oynandi' && replayLosesProgress(w, ep.ei) && !window.confirm('Bu bölümü yeniden oynarsan sonraki bölümlerdeki ilerlemen silinir. Devam edilsin mi?')) return;
      $('bolumler').classList.remove('on');
      startEpisode(w, ep.ei, st.tip === 'devam' ? 'devam' : 'yeni');
    });
    list.appendChild(b);
  }
  $('menu').classList.remove('on'); $('bolumler').classList.add('on');
}

// Yeni bölüm açılırken: önceki bölümün son üç kararı.
export function showOnceki(w, ep, kararlar, onStart) {
  ozet($('oncekiList'), kararlar);
  const btn = $('oncekiBasla'); btn.textContent = ep.no + '. Bölüm · ' + ep.ad;
  btn.onclick = e => { e.stopPropagation(); $('onceki').classList.remove('on'); onStart(); };
  $('onceki').classList.add('on');
}

function ozet(box, kararlar) {
  box.textContent = '';
  if (!kararlar.length) { const d = document.createElement('div'); d.className = 'k'; d.textContent = 'Bu bölümde karar vermedin.'; box.appendChild(d); return; }
  for (const k of kararlar) { const d = document.createElement('div'); d.className = 'k'; d.textContent = k.t; if (k.not) { const i = document.createElement('i'); i.textContent = k.not; d.appendChild(i); } box.appendChild(d); }
}

// `son: true` düğümünün satırları bitince: bölümün kararları, "gelecek" cümlesi, sonraki bölüm.
export function showBolumSonu() {
  const w = S.world, ep = S.ep, n = S.node, eps = episodesOf(w), next = eps[ep.ei + 1];
  $('bsEtiket').textContent = ep.no + '. Bölüm bitti'; $('bsAd').textContent = ep.ad;
  ozet($('bsList'), S.k);
  $('bsGelecek').textContent = n.gelecek ? fmt(n.gelecek) : ''; $('bsGelecek').style.display = n.gelecek ? '' : 'none';
  const btn = $('bsSonraki'), st = next ? status(w, next.ei) : { tip: 'yakinda' };
  btn.disabled = !(st.tip === 'siradaki' || st.tip === 'devam');
  btn.textContent = btn.disabled ? (st.acilir ? 'Sonraki bölüm ' + saat(st.acilir) : next ? 'Sonraki bölüm yakında' : 'Sezon bitti') : 'Sonraki bölüm';
  btn.onclick = () => { if (!btn.disabled) startEpisode(w, next.ei, 'yeni'); };
  $('bolumSonu').classList.add('on'); sesBolumSonu();
}

export function initBolum() {
  $('blKapat').addEventListener('click', () => { $('bolumler').classList.remove('on'); showMenu(); });
  $('bsMenu').addEventListener('click', showMenu);
  for (const id of ['bolumler', 'bolumSonu', 'onceki']) $(id).addEventListener('click', e => e.stopPropagation());
}
