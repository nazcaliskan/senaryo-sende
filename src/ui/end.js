import { S } from '../engine/state.js';
import { found, saveFound, realEnds, saves } from '../engine/progress.js';
import { sonEkrani, hikayeKararlari } from '../engine/karar.js';
import { endKey, isSeason } from '../engine/episodes.js';
import { replayLosesProgress } from '../engine/sezon.js';
import { startEpisode, startWorld } from '../engine/dialog.js';
import { fmt } from '../avatar/profil.js';
import { els, $ } from './dom.js';
import { sesOdul } from '../audio/ses.js';

// Son ekranı: son türü, adı, metni, ödülü; "Senin hikâyen" (büyük kararlar); bu hikâyenin bütün sonları (bulunmayanlar
// kilitli silüet ve ipucu) ve bulunan sonların yüzdesi;
// "Başka son ara" (son bölümü yeniden oynar) ve "Baştan oyna".
export const TIP = { klasik: 'Klasik son', karanlik: 'Karanlık son', sapma: 'Raydan çıktı', komik: 'Komik son', buruk: 'Buruk son' };

// Sonlar: bulunanlar adıyla, kilitliler silüet ve ipucuyla (son düğümündeki `ipucu`, yoksa türüne göre; engine/karar.js).
function sonlarCiz(v) {
  const box = $('endSonlar'); box.textContent = '';
  for (const e of v.sonlar) {
    const d = document.createElement('div');
    d.className = 'son' + (e.bulundu ? '' : ' kilit') + (e.bu ? ' bu' : '');
    if (e.bulundu) {
      d.dataset.t = e.end;
      const t = document.createElement('small'); t.textContent = e.bu ? 'Bu son' : (TIP[e.end] || 'Son');
      const b = document.createElement('b'); b.textContent = e.ad;
      d.append(t, b);
      if (e.odul) { const o = document.createElement('span'); o.className = 'od'; o.textContent = e.odul.ad; d.appendChild(o); }
    } else {
      const sil = document.createElement('i'); sil.className = 'silu'; sil.setAttribute('aria-hidden', 'true');
      const b = document.createElement('b'); b.textContent = 'Kilitli son';
      const ip = document.createElement('span'); ip.className = 'ip'; ip.textContent = fmt(e.ipucu);
      d.append(sil, b, ip); d.setAttribute('aria-label', 'Henüz bulunmamış son. İpucu: ' + fmt(e.ipucu));
    }
    box.appendChild(d);
  }
}

// "Senin hikâyen": bu oyunda verilen büyük kararlar, bölüm sırasıyla (hiç yoksa bölüm gizlenir: eski kayıtlar, büyük kararı
// olmayan hikâyeler).
function hikayeCiz(world) {
  const sezonlu = isSeason(world), kayit = saves[world.id] || null;
  const list = hikayeKararlari(world, kayit, S.k, S.ei), ol = $('endKararlar'); ol.textContent = '';
  $('endHikaye').style.display = list.length ? '' : 'none';
  let son = -1;
  list.forEach((k, i) => {
    const li = document.createElement('li'); li.style.setProperty('--i', i);
    if (sezonlu && k.ei !== son) { const e = document.createElement('small'); e.className = 'sh-bolum'; e.textContent = k.no + '. Bölüm' + (k.bolum ? ' · ' + k.bolum : ''); li.appendChild(e); son = k.ei; }
    if (k.soru) { const q = document.createElement('span'); q.className = 'sh-soru'; q.textContent = k.soru; li.appendChild(q); }
    const b = document.createElement('b'); b.textContent = k.t;
    const c = document.createElement('i'); c.textContent = k.buyuk;
    li.append(b, c); ol.appendChild(li);
  });
  return list.length;
}

export function showEnd(id) {
  const world = S.world, key = endKey(S.ei, id, S.world);
  if (!S.playing || S.node !== S.ep.nodes[id]) return;
  const n = S.ep.nodes[id], list = found[world.id] = found[world.id] || [], yeni = !list.includes(key); if (yeni) { list.push(key); saveFound(); }
  $('endOdul').style.display = n.odul ? '' : 'none';
  if (n.odul) { $('endOdulAd').textContent = n.odul.ad; $('endOdulNot').textContent = (yeni ? 'Koleksiyonuna eklendi' : 'Koleksiyonunda zaten var') + (n.odul.aks ? ' · Avatarına takabilirsin' : ''); }
  els.endTip.textContent = TIP[n.end] || 'Son'; els.endTip.dataset.t = n.end; els.endAd.textContent = n.ad; els.endText.textContent = fmt(n.t);
  $('endDizi').textContent = world.ad;
  const v = sonEkrani(world, realEnds(world), key), total = v.toplam, got = v.bulunan;
  els.endCount.textContent = got < total ? 'Başka kararlar başka sonlara çıkıyor. Kilitli sonların altındaki ipuçlarına bak.' : 'Bu hikâyenin bütün sonlarını buldun!';
  $('endYuzdeS').innerHTML = ''; const ys = document.createElement('span'); ys.textContent = 'Bulduğun sonlar'; const yn = document.createElement('em'); yn.textContent = '%' + v.yuzde + ' · ' + got + ' / ' + total; $('endYuzdeS').append(ys, yn);
  $('endYuzdeBar').style.width = v.yuzde + '%';
  $('endYuzde').setAttribute('aria-label', 'Bulduğun sonlar: ' + got + ' / ' + total + ', yüzde ' + v.yuzde);
  sonlarCiz(v); hikayeCiz(world);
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
