import { S } from '../engine/state.js';
import { found, saveFound, endsOf, realEnds } from '../engine/progress.js';
import { endKey, allEnds, isSeason } from '../engine/episodes.js';
import { replayLosesProgress } from '../engine/sezon.js';
import { startEpisode, startWorld } from '../engine/dialog.js';
import { fmt } from '../avatar/profil.js';
import { els, $ } from './dom.js';
import { sesOdul } from '../audio/ses.js';

// Son ekranı: son türü, adı, metni, ödülü; bu hikâyenin bütün sonları (bulunmayanlar kilitli silüet);
// "Başka son ara" (son bölümü yeniden oynar) ve "Baştan oyna".
export const TIP = { klasik: 'Klasik son', karanlik: 'Karanlık son', sapma: 'Raydan çıktı', komik: 'Komik son', buruk: 'Buruk son' };

function sonlarCiz(world, key) {
  const box = $('endSonlar'); box.textContent = '';
  const mine = new Set(realEnds(world));
  for (const e of allEnds(world)) {
    const has = mine.has(e.key), d = document.createElement('div');
    d.className = 'son' + (has ? '' : ' kilit') + (e.key === key ? ' bu' : '');
    if (has) {
      d.dataset.t = e.node.end || 'klasik';
      const t = document.createElement('small'); t.textContent = e.key === key ? 'Bu son' : (TIP[e.node.end] || 'Son');
      const b = document.createElement('b'); b.textContent = e.node.ad || 'Son';
      d.append(t, b);
      if (e.node.odul) { const o = document.createElement('span'); o.className = 'od'; o.textContent = e.node.odul.ad; d.appendChild(o); }
    } else {
      const sil = document.createElement('i'); sil.className = 'silu'; sil.setAttribute('aria-hidden', 'true');
      const b = document.createElement('b'); b.textContent = 'Kilitli son';
      d.append(sil, b); d.setAttribute('aria-label', 'Henüz bulunmamış son');
    }
    box.appendChild(d);
  }
}

export function showEnd(id) {
  const world = S.world, key = endKey(S.ei, id, S.world);
  if (!S.playing || S.node !== S.ep.nodes[id]) return;
  const n = S.ep.nodes[id], list = found[world.id] = found[world.id] || [], yeni = !list.includes(key); if (yeni) { list.push(key); saveFound(); }
  $('endOdul').style.display = n.odul ? '' : 'none';
  if (n.odul) { $('endOdulAd').textContent = n.odul.ad; $('endOdulNot').textContent = (yeni ? 'Koleksiyonuna eklendi' : 'Koleksiyonunda zaten var') + (n.odul.aks ? ' · Avatarına takabilirsin' : ''); }
  els.endTip.textContent = TIP[n.end] || 'Son'; els.endTip.dataset.t = n.end; els.endAd.textContent = n.ad; els.endText.textContent = fmt(n.t);
  $('endDizi').textContent = world.ad;
  const total = endsOf(world).length, got = realEnds(world).length;
  els.endCount.textContent = 'Bulduğun sonlar: ' + got + ' / ' + total + (got < total ? '. Başka kararlar başka sonlara çıkıyor.' : '. Hepsini buldun!');
  sonlarCiz(world, key);
  const sezonlu = isSeason(world);
  els.again.textContent = sezonlu || got < total ? 'Başka son ara' : 'Baştan oyna';
  $('bastan').style.display = sezonlu ? '' : 'none';
  $('endRow').classList.toggle('uc', sezonlu);
  // Uzun son metni kısaltılır; "Devamını oku" ile açılır (ödül ve sonlar ilk bakışta görünsün).
  els.endText.classList.add('kisa'); $('endDevam').style.display = 'none';
  els.end.scrollTop = 0; els.end.classList.add('on'); sesOdul(!!n.odul);
  requestAnimationFrame(() => { if (els.endText.scrollHeight > els.endText.clientHeight + 4) $('endDevam').style.display = ''; else els.endText.classList.remove('kisa'); });
}

export function initEnd() {
  $('endDevam').addEventListener('click', () => { els.endText.classList.remove('kisa'); $('endDevam').style.display = 'none'; });
  // Sezonlu hikâyede "Baştan oyna" ilk bölümden başlatır (bulunan sonlar ve ödüller kalır).
  $('bastan').addEventListener('click', () => {
    const w = S.world; if (!w) return;
    if (isSeason(w)) {
      if (replayLosesProgress(w, 0) && !window.confirm('Hikâyeyi 1. bölümden yeniden başlatırsan bölüm ilerlemen sıfırlanır; bulduğun sonlar ve ödüller kalır. Devam edilsin mi?')) return;
      startEpisode(w, 0, 'yeni');
    } else startWorld(w, true);
  });
}
