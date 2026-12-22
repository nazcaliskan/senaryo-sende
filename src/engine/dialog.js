import { S, azHareket } from './state.js';
import { flags, guven, cond, saves, putSaves, resetState, ayar } from './progress.js';
import { okumaSuresi, yazmaHizi, konusmaHizi, altyaziParcalari, parcaZamanlari } from './altyazi.js';
import { cekimSec, zamanYazisi, karakterAdlari } from './yonetmen.js';
import { tepkiSec, yazarTepkisi, tepkiEtkisi, TEPKI_SURE } from './tepki.js';
import { tepkiGoster, tepkiKapat } from '../ui/tepki.js';
import { normChoice } from './graph.js';
import { applyChoice, applyNode } from './rules.js';
import { episodesOf, isSeason, endKey } from './episodes.js';
import { beginEpisode, saveAt, completeEpisode, finishSeason } from './sezon.js';
import { fadeThrough, clearFade } from './transition.js';
import { kararAgirligi, ONEM_ESIK } from './onem.js';
import { N } from '../stories/_ortak.js';
import { fmt } from '../avatar/profil.js';
import { els, $, toast } from '../ui/dom.js';
import { loadSet, setMood, stageCast, loadCast, currentSet, setHazirla, satirGoster, kameraKay, visibleCast, cekim, kurulus, kurulusHazirla, sinemaBitir, tepkiIfade } from '../scene/stage.js';
import { showEnd } from '../ui/end.js';
import { showAcilis, acilisKapat, showBolumSonu } from '../ui/bolum.js';
import { defterGoster } from '../ui/defter.js';
import { telDugum, telAnlati, telSatir, telBitir, telMesgul, telKapat, mesajSecimi, telGonder } from '../ui/telefon.js';
import { anlaticiHazirla, anlaticiOku, anlaticiDur, anlaticiKonusuyor, karakterOku, seslendirmeOnYukle, sureTahmini, okumaKonumu } from '../audio/anlatici.js';
import { olayEfekti } from '../audio/efekt.js';
import { gorselSatir } from '../gorsel/index.js';   // GÖRSEL ANLATIM KANCASI (src/gorsel/) — tek çağrı showLine'da
import { sesTur, sesMekan, sesSatir, sesKarar, sesDelil, sesGuven, sesOlay, sesAcilis } from '../audio/ses.js';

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
// Altyazı parçaları: uzun satır gerçek altyazı gibi parça parça belirir (altyazi.js). parca: ekrandaki parça metni.
let parcalar = [], pZaman = [], pI = 0, parca = '';
// Sinema ve araya girme: önceki çekim, art arda anlatıcı satırı sayacı, kuruluş planı beklemesi, tepki sayaçları
let cekimOnceki = null, anlatiSayac = 0, kurulusOldu = false, kurulusBitir = null, kurT = 0, adlarKucuk = {};
let tepkiAralik = 99, tepkiDugumde = 0, tepkiPuan = {}, tepkiEtkilenen = new Set();
const akiciMi = () => ayar.anlatim !== 'tam';

// Altyazı akışı: satır hızla belirir, okunma süresi kadar (altyazi.js) ekranda kalır ve kendiliğinden ilerler.
// Dokunmak/boşluk hızlandırır (yazıyı tamamla -> sonraki satır). Anlatıcı sesi açıksa okuma bitene kadar beklenir;
// telefon ekranında mesajlar düşene kadar beklenir. Ayarlar > Otomatik oynat kapalıysa ya da duraklatılmışsa dokunuşla ilerler.
let kalan = 0, satirSure = 1, agiz = 0, agizHiz = 14, agizVar = false, sesSus = 0, duraklat = false, cubukV = -1;
// sesli: satırın ses dosyası çalınıyor; sesDuyuldu: konuşma başladı (bitince satır kısa bir nefes payıyla ilerler)
let sesli = false, sesDuyuldu = false, satirGecen = 0, telBekle = 0;
const otoAcik = () => ayar.oto !== false && !duraklat;
const ORTU = '#defter.on, #ayarlar.on, #kurallar.on, #acilis.on, #bolumSonu.on, #end.on, #menu.on';
const cubuk = typeof document !== 'undefined' ? document.getElementById('otoCubuk') : null;
function cubukYaz(v) { if (!cubuk || Math.abs(v - cubukV) < 0.004) return; cubukV = v; cubuk.style.transform = 'scaleX(' + v.toFixed(3) + ')'; }
function ipucuYaz() {
  if (waitingChoice) return;
  els.hint.textContent = otoAcik() ? '' : duraklat ? 'duraklatıldı · devam için dokun' : 'devam etmek için dokun';
  els.play.classList.toggle('oto', otoAcik());
}
// Duraklat düğmesi (üst çubuk) ve P tuşu.
export function otoDuraklat(v) {
  duraklat = v === undefined ? !duraklat : !!v;
  const b = typeof document !== 'undefined' && document.getElementById('otoBtn');
  if (b) { b.classList.toggle('dur', duraklat || ayar.oto === false); b.setAttribute('aria-pressed', duraklat ? 'true' : 'false');
    b.setAttribute('aria-label', duraklat || ayar.oto === false ? 'Otomatik akışı başlat' : 'Otomatik akışı duraklat'); b.title = b.getAttribute('aria-label'); }
  ipucuYaz(); return duraklat;
}
export const otoDurum = () => ({ acik: otoAcik(), duraklat, kalan, satirSure, oto: ayar.oto !== false });

export function tickText(dt) {
  if (typing) {
    shown += dt * yazmaHizi(ayar.hiz);
    if (shown >= parca.length) { shown = parca.length; typing = false; }
    els.text.textContent = parca.slice(0, Math.floor(shown));
  }
  // 2D karakterlerin ağız hareketi (karakter2d/sahne2d.js) doğal konuşma hızında ilerler
  if (agizVar) { agiz += dt * agizHiz; if (agiz >= full.length) agizVar = false; }
  S.yaziyor = agizVar; S.yaziKonum = agiz;
  otoIlerle(dt);
}
function otoIlerle(dt) {
  if (!S.playing || waitingChoice || busy || !lines.length || !S.node || S.node.end) return;
  if (!otoAcik()) return;
  // Telefonda mesajlar düşerken beklenir; kuyruk 8 sn'de boşalmazsa (zamanlayıcı durduysa) hepsi birden düşer.
  if (telMesgul()) { telBekle += dt; if (telBekle > 8) { telBekle = 0; telBitir(); } return; }
  telBekle = 0;
  if (document.hidden || document.querySelector(ORTU) || els.fade.classList.contains('on')) return;
  kalan -= dt; satirGecen += dt;
  // Ses en çok tahmini süresi + yükleme payı + 1,5 sn beklenir (anlatici.js'in kendi güvenlik zaman aşımına ek ikinci
  // emniyet): ses bitti olayı hiç gelmese de satır kendiliğinden ilerler.
  const konusuyor = anlaticiKonusuyor() && satirGecen < Math.max(satirSure, sureTahmini(full) + 6 + 1.5);
  // anlatıcı sesi: okuma bitince kısa bir nefes payı
  if (konusuyor) { sesSus = akiciMi() ? 0.2 : 0.35; sesDuyuldu = true; } else if (sesSus > 0) sesSus -= dt;
  // Seslendirilmiş satır: okuma süresini beklemeden ses bitince ilerle (kısa nefes payı sesSus'ta).
  if (sesli && sesDuyuldu && !konusuyor) kalan = Math.min(kalan, akiciMi() ? 0.25 : 0.6);
  cubukYaz(Math.min(1, Math.max(0, 1 - kalan / satirSure)));
  // sıradaki altyazı parçası: ses çalıyorsa sesin ilerleyişine, yoksa parça zamanlarına göre
  if (pI < parcalar.length - 1 && !typing) {
    let hedef = pI;
    const o = sesli && konusuyor ? okumaKonumu() : null;
    if (o && o.metin === full && o.oran < 1) { const c = o.oran * full.length; while (hedef < parcalar.length - 1 && c >= parcalar[hedef].son - 2) hedef++; }
    else if (!sesli || !konusuyor) while (hedef < parcalar.length - 1 && satirGecen >= pZaman[hedef]) hedef++;
    if (hedef > pI) { parcaYaz(hedef); return; }
  }
  if (!typing && kalan <= 0 && sesSus <= 0) { if (pI < parcalar.length - 1) parcaYaz(parcalar.length - 1); else advance(); }
}
const lum = c => ((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11;
// Önceki iki anlatıcı satırı (telefon ekranı için bağlam).
const oncekiAnlati = () => lines.slice(Math.max(0, lineI - 2), lineI).filter(l => l[0] === N).map(l => fmt(l[1])).join(' ');
function parcaYaz(i) {
  pI = i; parca = parcalar[i] ? parcalar[i].t : full; shown = 0; typing = true; els.text.textContent = '';
  els.dlg.classList.toggle('parcali', parcalar.length > 1);
}
function showLine() {
  const [k, t] = lines[lineI];
  gorselSatir(lines[lineI], fmt(t), S.node);   // GÖRSEL ANLATIM KANCASI: anlatılan nesne/olay ekranda insert olarak belirir (src/gorsel/)
  satirSure = kalan = okumaSuresi(fmt(t), ayar.hiz); satirGecen = 0; sesSus = 0; agizVar = false; agiz = 0; cubukV = -1; cubukYaz(0); sesli = false; sesDuyuldu = false;
  seslendirmeOnYukle(S.world, lines[lineI + 1]);   // sonraki satırın sesi önceden indirilsin
  // Telefon açıkken karakter satırı mesaj balonu olur; altyazı şeridi yalnızca ilerleme çubuğunu gösterir.
  if (k !== N && telSatir(k, fmt(t), oncekiAnlati())) {
    anlaticiDur(); els.dlg.classList.add('telk'); S.speaker = null;
    full = fmt(t); parcalar = [{ t: full, bas: 0, son: full.length }]; pZaman = [satirSure]; pI = 0; parca = full;
    shown = full.length; typing = false; els.text.textContent = ''; ipucuYaz();
    satirGoster(null, full, S.node && S.node.mood); return;
  }
  els.dlg.classList.remove('telk');
  if (k === N) telAnlati(fmt(t), oncekiAnlati());
  if (k === N) { els.who.textContent = 'Anlatıcı'; els.who.className = 'narr'; els.who.style.background = ''; els.who.style.color = ''; els.who.style.removeProperty('--kc'); S.speaker = null; sesli = anlaticiOku(S.world, t, fmt(t)); sesOlay(olayEfekti(t)); }
  else sesli = karakterOku(S.world, k, t, fmt(t));
  if (k !== N) {
    const c = S.ep.cast[k], renk = '#' + c.renk.toString(16).padStart(6, '0');
    els.who.textContent = c.ad; els.who.className = ''; els.who.style.background = ''; els.who.style.color = ''; els.who.style.setProperty('--kc', lum(c.renk) > 60 ? renk : '#c9c1b4'); S.speaker = k; }
  full = fmt(t);
  // altyazı parçaları (akıcı anlatımda): satırın süresi parçalara bölünür
  parcalar = akiciMi() ? altyaziParcalari(full) : [{ t: full, bas: 0, son: full.length }];
  pZaman = parcaZamanlari(parcalar, satirSure); satirSure = kalan = Math.max(satirSure, pZaman[pZaman.length - 1]);
  parcaYaz(0); ipucuYaz();
  // Ağız: ses dosyası çalıyorsa sesin süresi/genliğiyle (anlatici.js okumaKonumu), yoksa daktilo hızıyla.
  if (k !== N && !sesli) { agizVar = true; agizHiz = konusmaHizi(full, ayar.hiz); }
  els.dlg.classList.toggle('anlati', k === N);
  // Yönetmen: bu satırın çekimi (yakın, tepki, geniş, ara plan; konuşan değişince çoğu kez sert kesme)
  const c = cekimSec([k, full], { sahnede: visibleCast(), adlar: adlarKucuk, onceki: cekimOnceki, anlatiSayac, ilk: lineI === 0 && kurulusOldu });
  cekim(c); cekimOnceki = c; anlatiSayac = k === N ? anlatiSayac + 1 : 0;
  satirGoster(k === N ? null : k, full, S.node && S.node.mood);
  tepkiBak(k);
}

// Araya girme: bu satırda tepki çipleri çıksın mı (yazarın koyduğu ya da kurallardan)
function tepkiBak(k) {
  tepkiAralik++;
  if (k === N || ayar.tepki === false) return;
  const n = S.node, kaynakI = lines.kaynak ? lines.kaynak[lineI] : lineI;
  const ts = yazarTepkisi(n, kaynakI, k) || (akiciMi() ? tepkiSec(lines[lineI], { aralik: tepkiAralik, dugumde: tepkiDugumde, i: lineI, n: lines.length, sahnede: visibleCast().includes(k), tel: !!(n && n.tel), mood: n && n.mood }) : null);
  if (!ts) return;
  tepkiAralik = 0; tepkiDugumde++;
  const n0 = S.node, i0 = lineI;
  tepkiGoster(ts, TEPKI_SURE, s => {
    if (!S.playing || S.node !== n0) return;
    sesSatir(); tepkiIfade(k, s.ifade);
    const once = { ...guven };
    if (s.guven) { for (const g in s.guven) if (g in guven) guven[g] = Math.max(0, Math.min(5, guven[g] + s.guven[g])); iliskiBildir(once); }
    else if (tepkiEtkisi(k, s.y, tepkiPuan, tepkiEtkilenen, guven)) iliskiBildir(once);
    S.tepkiler = (S.tepkiler || 0) + 1;
    // yazarın yazdığı kısa karşılık: hemen sonraki satır olur
    if (s.cevap && lineI === i0) { lines.splice(lineI + 1, 0, [k, s.cevap]); if (lines.kaynak) lines.kaynak.splice(lineI + 1, 0, -1); }
  });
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
  els.choices.classList.remove('on'); els.choices.textContent = ''; els.play.classList.remove('karar'); waitingChoice = false; S.kararAni = false; S.speaker = null;
  tepkiKapat(true); if (kurulusBitir) { kurulusBitir = null; clearTimeout(kurT); busy = false; }
  let kurSure = 0;
  const enter = () => {
    S.node = n; loadSet(set); setMood(n.mood); sesMekan(set, n.mood);
    stageCast((n.on || []).map(k => k.split('?')).filter(p => cond(p[1])).map(p => p[0]));
    telDugum(n, ep.cast);
    if (n.toast) toast(n.toast);
    delilBildir(n.delil); applyNode(n, flags); iliskiBildir(null);
    if (n.end) {
      if (isSeason(world)) finishSeason(world, S.ei, S.k); else { delete saves[world.id]; putSaves(); }
      els.play.classList.remove('on'); setTimeout(() => showEnd(id), 700); return;
    }
    if (n.son) completeEpisode(world, S.ei, flags, guven, S.k); else saveNode(id);
    lines = (n.lines || []).filter(l => cond(l[2])); lineI = 0; lines.kaynak = lines.map((_, i) => i);
    tepkiDugumde = 0; anlatiSayac = 0;
    // Mekâna giriş: kuruluş planı (kamera mekânda gezinir, alt yazıda zaman), ilk altyazı biraz sonra gelir
    kurulusOldu = change; kurSure = change && lines.length && akiciMi() ? kurulus(set, n.mood, zamanYazisi(lines)) : 0;
    if (!lines.length) { satirsiz(n); return; }
    if (!busy) { els.play.classList.add('on'); showLine(); }
  };
  // Aynı mekânda yeni sahne: karartma yok, kamera hafifçe kayar.
  if (!change) { if (onceki && onceki !== n) kameraKay(); enter(); return; }
  busy = true; els.play.classList.remove('on');
  // Emniyet: geçiş herhangi bir nedenle (yükleme sözü, zamanlayıcı) bitmezse 12 sn sonra karartma kaldırılır ve
  // hikâye kaldığı yerden sürer; hiçbir geçiş ilerlemeyi kilitleyemez.
  setTimeout(() => {
    if (benim !== gecis || !busy || !S.playing || S.ep !== ep0) return;
    console.warn('Geçiş takıldı, zorla açılıyor:', id);
    busy = false; clearFade(); acilisKapat();
    if (S.node !== n) enter(); else if (lines.length) { els.play.classList.add('on'); showLine(); } else satirsiz(n);
  }, 12000);
  // Mekân en çok ~350 ms beklenir: hazır değilse sahne ruh hâli rengiyle başlar, mekân yüklenince belirir (stage.js).
  const hazir = Promise.race([Promise.all([setHazirla(set, n.mood), akiciMi() ? kurulusHazirla(set, n.mood) : null]), new Promise(r => setTimeout(r, 350))]);
  fadeThrough(acilis ? '' : n.bolum, () => {
    if (benim !== gecis) return null;
    if (!S.playing || S.ep !== ep0) return false;
    enter();
  }, acilis ? 80 : n.bolum ? 1000 : 40, ok => {
    busy = false;
    if (ok && S.playing && S.node === n && !n.end) { if (lines.length) ilkSatir(n, kurSure); else satirsiz(n); }
  }, acilis ? Promise.all([hazir, acilis]) : hazir);
}

// Kuruluş planı sürerken ilk altyazı bekler (son çeyreğinde gelir); dokunuş planı geçer.
function ilkSatir(n, sure) {
  if (!sure) { els.play.classList.add('on'); showLine(); return; }
  busy = true; const benim = gecis;
  kurulusBitir = () => {
    kurulusBitir = null; clearTimeout(kurT); busy = false;
    if (benim !== gecis || !S.playing || S.node !== n) return;
    els.play.classList.add('on'); showLine();
  };
  kurT = setTimeout(() => { if (kurulusBitir) kurulusBitir(); }, sure * 1000 * 0.72);
}
// Düğümün gösterilecek satırı yok (bütün satırları koşullu ve hiçbiri tutmadı): bölüm sonuysa özet, kararı varsa
// karar ekranı, yoksa sonraki düğüm. Önceden oyun burada görünmez bir #play ile dururdu.
function satirsiz(n) {
  if (n.son) { els.play.classList.remove('on'); setTimeout(() => showBolumSonu(), 300); return; }
  if (n.choices) { els.play.classList.add('on'); els.text.textContent = ''; els.who.textContent = ''; lineI = 0; kararGoster(n); return; }
  els.play.classList.remove('on');
  setTimeout(() => { if (S.playing && S.node === n) goNode(n.next || routeOf(n)); }, 0);
}

export function advance() {
  const node = S.node;
  if (kurulusBitir && S.playing) { sinemaBitir(); kurulusBitir(); return; }
  if (!S.playing || waitingChoice || busy || !node || node.end) return;
  if (typing) { shown = parca.length; telBitir(); return; }
  // Telefonda bekleyen mesajlar bir dokunuşla düşer; kuyruk bir nedenle boşalmazsa dokunuş yine de ilerletir.
  if (telMesgul()) { telBitir(); if (!telMesgul()) return; console.warn('Telefon kuyruğu boşalmadı, ilerleniyor'); }
  // sıradaki altyazı parçası (satırın geri kalanı); seslendirilmiş satırda dokunuş eskisi gibi bütün satırı geçer
  // (ses parçayla birlikte kesilemez: iki dokunuş gerekmesin)
  if (pI < parcalar.length - 1 && !(sesli && anlaticiKonusuyor())) { const j = pI + 1; satirGecen = Math.max(satirGecen, pZaman[pI]); kalan = Math.max(0.8, satirSure - satirGecen); parcaYaz(j); return; }
  if (lineI < lines.length - 1) { lineI++; sesSatir(); showLine(); return; }
  if (node.son) { els.play.classList.remove('on'); S.speaker = null; showBolumSonu(); return; }
  if (!node.choices) { sesSatir(); goNode(node.next || routeOf(node)); return; }
  kararGoster(node);
}
function kararGoster(node) {
  waitingChoice = true; S.kararAni = true; els.hint.textContent = ''; S.speaker = null; agizVar = false; cubukYaz(1); tepkiKapat(true);
  els.dlg.classList.remove('telk'); telBitir();
  let secildi = false;
  // Koşulu tutan seçenek yoksa (yazım hatası) ilk seçenek gösterilir: karar ekranı asla boş kalmaz.
  let secenekler = node.choices.map(normChoice).filter(c => cond(c.if));
  if (!secenekler.length) { console.warn('Koşulu tutan seçenek yok:', node); secenekler = node.choices.slice(0, 1).map(normChoice); }
  secenekler.forEach((c, i) => {
    const metin = fmt(c.t), mesaj = mesajSecimi(metin), agirlik = kararAgirligi(S.world, c);
    const b = document.createElement('button'), s = document.createElement('small'); s.textContent = mesaj ? 'Mesaj yaz · ' + (i + 1) : 'Seçim ' + (i + 1); b.append(s, document.createTextNode(metin));
    // Büyük etkili karar: küçük, sessiz bir işaret (yolu ya da ilişkileri belirgin biçimde değiştirir).
    if (agirlik >= ONEM_ESIK) { const o = document.createElement('i'); o.className = 'onem'; o.title = 'Bu seçim hikâyeyi değiştirecek'; o.setAttribute('aria-label', 'Bu seçim hikâyeyi değiştirecek'); s.appendChild(o); b.classList.add('agir'); }
    if (mesaj) b.classList.add('mesaj');
    b.style.setProperty('--i', i);
    b.addEventListener('click', e => { e.stopPropagation(); if (secildi) return; secildi = true; sesKarar(!!(c.toast || c.delil || c.guven)); const once = { ...guven }; applyChoice(c, flags, guven); delilBildir(c.delil); if (c.toast) toast(c.toast); else iliskiBildir(once); S.k.push({ t: metin, not: c.toast || '', o: agirlik });
      const n0 = S.node, ep0 = S.ep, sonra = (ms, f) => setTimeout(() => { if (S.playing && S.node === n0 && S.ep === ep0) f(); }, ms);
      // Mesaj seçiminde balon telefona düşsün, sonra hikâye ilerlesin (yalnızca görsel gecikme).
      if (mesaj) { telGonder(mesaj); els.choices.classList.remove('on'); els.play.classList.remove('karar'); sonra(750, () => goNode(c.to)); return; }
      // Seçilen seçenek kısa bir an vurgulanır, ötekiler söner; sonra hikâye ilerler.
      b.classList.add('secildi'); els.choices.classList.add('secim');
      sonra(azHareket() ? 160 : 460, () => goNode(c.to)); }); els.choices.appendChild(b); });
  if (node.ipucu) { const hb = document.createElement('button'); hb.id = 'ipucu'; hb.textContent = 'İpucu göster'; const tip = node.ipucu;
    hb.addEventListener('click', e => { e.stopPropagation(); const d = document.createElement('div'); d.id = 'ipucuT'; d.textContent = 'İpucu: ' + tip; hb.replaceWith(d); }); els.choices.appendChild(hb); }
  els.choices.classList.remove('secim'); els.choices.classList.add('on'); els.play.classList.add('karar');
}

function enterPlay(w, ei) {
  const ep = episodesOf(w)[ei];
  S.world = w; S.ep = ep; S.ei = ei; S.playing = true; busy = false; S.node = null; loadCast(ep.cast); S.lookX = 0; telKapat(); acilisKapat();
  adlarKucuk = {}; for (const k in ep.cast || {}) { const a = karakterAdlari(k, ep.cast[k].ad); if (a.length) adlarKucuk[k] = a; }
  cekimOnceki = null; tepkiAralik = 99; tepkiPuan = {}; tepkiEtkilenen = new Set(); S.tepkiler = 0; tepkiKapat(true);
  for (const id of ['menu', 'end', 'bolumler', 'bolumSonu']) $(id).classList.remove('on');
  els.toMenu.style.display = ''; $('restart').style.display = ''; $('otoBtn').style.display = ''; otoDuraklat(false); defterGoster(w); anlaticiHazirla(w);
  els.topAd.textContent = w.ad; els.topTur.textContent = isSeason(w) ? w.tur + ' · Bölüm ' + ep.no : w.tur;
  sesTur(w.tur);
  return ep;
}

// Sezonlu hikâyede bir bölümü başlatır. mode: 'devam' ya da 'yeni'.
export function startEpisode(w, ei, mode) {
  const ep = enterPlay(w, ei), b = beginEpisode(w, ei, mode);
  resetState(b.f, b.g); S.k = b.k.slice();
  if (b.n && ep.nodes[b.n]) goNode(b.n);
  else { sesAcilis(); goNode(ep.start, showAcilis(w, ep, b.oncekiTum)); }
}

// Kısa hikâyeyi başlatır (sezonlu hikâyede sıradaki bölümü).
export function startWorld(w, fresh) {
  if (isSeason(w)) { const s = saves[w.id]; const ei = s && typeof s.b === 'number' ? s.b : 0; startEpisode(w, ei, fresh ? 'yeni' : 'devam'); return; }
  const ep = enterPlay(w, 0); S.k = [];
  const sv = !fresh && saves[w.id];
  resetState();
  if (sv && ep.nodes[sv.n] && !ep.nodes[sv.n].end) { resetState(sv.f || []); goNode(sv.n); } else { sesAcilis(); goNode(ep.start, showAcilis(w, ep, null)); }
}

// Oynanan bölümü baştan başlatır ("Baştan" ve "Başka bir yol dene").
export function restartCurrent() {
  if (!S.world) return; clearFade(); acilisKapat();
  if (isSeason(S.world)) startEpisode(S.world, S.ei, 'yeni'); else startWorld(S.world, true);
}

// Menüye dönerken motoru durdurur.
export function stopPlay() { telKapat(); anlaticiDur(); acilisKapat(); tepkiKapat(true); if (kurulusBitir) { kurulusBitir = null; clearTimeout(kurT); } S.playing = false; S.speaker = null; S.node = null; busy = false; clearFade(); }

export const isWaitingChoice = () => waitingChoice;
export const currentEndKey = id => endKey(S.ei, id, S.world);
export const debugState = () => ({ node: S.node, busy, waitingChoice, typing, lineI, n: lines.length, pI, parcaN: parcalar.length, kurulus: !!kurulusBitir, tepkiler: S.tepkiler || 0, ei: S.ei, flags: [...flags], guven: { ...guven }, k: S.k });
