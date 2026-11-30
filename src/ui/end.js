import { S } from '../engine/state.js';
import { found, saveFound, endsOf, realEnds } from '../engine/progress.js';
import { endKey } from '../engine/episodes.js';
import { fmt } from '../avatar/profil.js';
import { els, $ } from './dom.js';
import { sesOdul } from '../audio/ses.js';

// Son ekranı: son türü, adı, metni, ödülü ve bu dünyada kaç son bulunduğu.
export const TIP = { klasik: 'Klasik son', karanlik: 'Karanlık son', sapma: 'Raydan çıktı', komik: 'Komik son', buruk: 'Buruk son' };

export function showEnd(id) {
  const world = S.world, key = endKey(S.ei, id, S.world);
  if (!S.playing || S.node !== S.ep.nodes[id]) return;
  const n = S.ep.nodes[id], list = found[world.id] = found[world.id] || []; if (!list.includes(key)) { list.push(key); saveFound(); }
  $('endOdul').style.display = n.odul ? '' : 'none'; if (n.odul) $('endOdul').textContent = 'Ödül: ' + n.odul.ad + (n.odul.aks ? ' · Avatarına takabilirsin' : '');
  els.endTip.textContent = TIP[n.end]; els.endTip.dataset.t = n.end; els.endAd.textContent = n.ad; els.endText.textContent = fmt(n.t);
  const total = endsOf(world).length, got = realEnds(world).length;
  els.endCount.textContent = 'Bu dünyada bulduğun sonlar: ' + got + ' / ' + total + (got < total ? '. Başka kararlar başka sonlara çıkıyor.' : '. Hepsini buldun!');
  els.again.textContent = got < total ? 'Başka bir yol dene' : 'Baştan oyna';
  els.end.classList.add('on'); sesOdul(!!n.odul);
}
