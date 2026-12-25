// Büyük karar bildirimi ve "Senin hikâyen" son ekranının iPhone 13 (dikey) ekran görüntüleri.
// Hikâye dosyalarına dokunmaz: büyük kararı ve kaydı tarayıcıda, bellekteki hikâyeye/kayda ekler.
// Kullanım: node scripts/karar-ekran.mjs [hikâye id] [çıktı klasörü]   (varsayılan: yali, docs/ekran/karar)
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tarayiciAc, sunucuAc, sayfaAc, KOK } from '../test/yardim/tarayici.js';

const WID = process.argv[2] || 'yali', CIKTI = join(KOK, process.argv[3] || 'docs/ekran/karar');
mkdirSync(CIKTI, { recursive: true });
const ayar = { muzik: 0, efekt: 0, anlatici: 0, kalite: 'dusuk', seslendirme: false, tepki: false };

const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
if (!tarayici) { console.error('Playwright/chromium yok'); process.exit(1); }
const sv = await sunucuAc();
try {
  // 1) Bildirim: bir karar düğümünün ilk seçeneğine geçici bir buyuk eklenir, seçilir.
  {
    const sayfa = await sayfaAc(tarayici, 'telefon', { ayar });
    await sayfa.goto(sv.adres);
    await sayfa.waitForFunction(() => !!(window.__senaryo && window.__senaryo.WORLDS), null, { timeout: 60000 });
    const id = await sayfa.evaluate(wid => {
      const s = window.__senaryo, w = s.WORLDS.find(x => x.id === wid);
      if (w.sezonlar) s.startEpisode(w, 0, 'yeni'); else s.startWorld(w, true);
      const nodes = s.S.ep.nodes;
      const id = Object.keys(nodes).find(k => { const n = nodes[k]; return n.choices && n.choices.length > 1 && !n.oyun && !n.sure && !n.tel && n.lines && n.lines.length && !n.choices.some(c => c.if); });
      const c = nodes[id].choices[0];
      Object.assign(c, { set: [].concat(c.set || [], 'k1_deneme'), buyuk: 'Kenan bunu unutmayacak.' });
      return id;
    }, WID);
    await sayfa.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 90000 });
    await sayfa.waitForTimeout(1500);
    await sayfa.evaluate(id => window.__senaryo.goNode(id), id);
    for (let i = 0; i < 300; i++) {
      const d = await sayfa.evaluate(() => { const s = window.__senaryo, st = s.state(); return { w: st.waitingChoice, busy: st.busy }; });
      if (d.w) break;
      if (!d.busy) await sayfa.evaluate(() => window.__senaryo.advance());
      await sayfa.waitForTimeout(150);
    }
    await sayfa.waitForTimeout(900);
    const b = await sayfa.$('#choices.on button:not(#ipucu)'); const r = await b.boundingBox();
    await sayfa.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
    await sayfa.waitForSelector('#buyukNot.on', { timeout: 5000 });
    // Makine yüklüyken tam ekran görüntüsü saniyeler sürebilir: şerit aynı cümleyle uzun süreli yeniden açılır.
    await sayfa.evaluate(async () => { const m = await import('/src/ui/dom.js'); m.buyukBildir(document.querySelector('#buyukNot b').textContent, 60000); });
    await sayfa.waitForTimeout(1200);
    await sayfa.screenshot({ path: join(CIKTI, 'bildirim_iphone13.jpg'), type: 'jpeg', quality: 84 });
    console.log('bildirim:', id);
    await sayfa.context().close();
  }
  // 2) Son ekranı: önceki bölümlerin kararları kayda, son bölümünkiler S.k'ye yazılır; bulunan bir son ve bir sona gidilir.
  {
    const init = ([wid]) => {
      if (sessionStorage.getItem('karar_ekran')) return; sessionStorage.setItem('karar_ekran', '1');
      const cumle = ['Hatice Kalfa bunu unutmayacak.', 'Kenan’a sırtını döndün.', 'Selim artık sana güveniyor.', 'Mektup cebinde kaldı.', 'Babaannen sırrı senden duydu.', 'Kenan borcunu tek başına ödeyecek.', 'Selim babasının karşısına senin yüzünden çıktı.', 'Yalının anahtarı artık sende.'];
      const kararlar = {}; let i = 0;
      const ornek = [
        [0, 'Kenan’ın mektubunu sakla', 'Mektubu kime göstereceksin?'], [0, 'Selim’e kapıyı aç', ''], [1, '“Tapuyu ben imzalamam.”', 'İmzalayacak mısın?'],
        [3, 'Hatice Kalfa’nın sırrını sakla', ''], [5, 'Kenan’ı bankada yalnız bırak', 'Kenan’a yardım edecek misin?'], [7, 'Selim’le savcılığa git', '']];
      for (const [ei, t, soru] of ornek) (kararlar[ei] = kararlar[ei] || []).push({ t, not: '', o: 3, buyuk: cumle[i++ % cumle.length], ei, hikaye: wid, soru });
      const k = JSON.parse(localStorage.getItem('senaryo_kayit') || '{}');
      k[wid] = { b: 9, n: null, f: [], g: {}, k: [], tamam: [0, 1, 2, 3, 4, 5, 6, 7, 8], kararlar, basla: {}, acilir: {} };
      localStorage.setItem('senaryo_kayit', JSON.stringify(k));
      localStorage.setItem('senaryo_sonlar', JSON.stringify({ [wid]: ['s_kalfa'] }));
    };
    const sayfa = await sayfaAc(tarayici, 'telefon', { ayar });
    await sayfa.context().addInitScript(init, [WID]);
    await sayfa.goto(sv.adres);
    await sayfa.waitForFunction(() => !!(window.__senaryo && window.__senaryo.WORLDS), null, { timeout: 60000 });
    const id = await sayfa.evaluate(wid => {
      const s = window.__senaryo, w = s.WORLDS.find(x => x.id === wid), son = w.sezonlar ? 9 : 0;
      if (w.sezonlar) s.startEpisode(w, son, 'yeni'); else s.startWorld(w, true);
      s.S.k.push({ t: 'Tapuyu Hatice Kalfa’ya ver', not: '', o: 3, buyuk: 'Yalı artık onun da evi.', ei: son, hikaye: wid, soru: 'Tapu kimde kalacak?' });
      const nodes = s.S.ep.nodes; return Object.keys(nodes).find(k => nodes[k].end && k === 's_hala') || Object.keys(nodes).find(k => nodes[k].end);
    }, WID);
    await sayfa.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 90000 });
    await sayfa.waitForTimeout(1200);
    await sayfa.evaluate(id => window.__senaryo.goNode(id), id);
    await sayfa.waitForSelector('#end.on', { timeout: 20000 });
    await sayfa.waitForTimeout(3500);
    await sayfa.screenshot({ path: join(CIKTI, 'son_iphone13_ust.jpg'), type: 'jpeg', quality: 84 });
    // "Senin hikâyen" ve sonlar: kartı o bölüme kaydır
    await sayfa.evaluate(() => { const h = document.getElementById('endHikaye'), k = document.querySelector('#end .sonkart'); k.scrollTop = h.offsetTop - 12; });
    await sayfa.waitForTimeout(600);
    await sayfa.screenshot({ path: join(CIKTI, 'son_iphone13_hikayen.jpg'), type: 'jpeg', quality: 84 });
    await sayfa.evaluate(() => { const k = document.querySelector('#end .sonkart'); k.scrollTop = k.scrollHeight; });
    await sayfa.waitForTimeout(600);
    await sayfa.screenshot({ path: join(CIKTI, 'son_iphone13_sonlar.jpg'), type: 'jpeg', quality: 84 });
    console.log('son:', id, 'hatalar:', sayfa.hatalar);
    await sayfa.context().close();
  }
  // 3) Bölüm sonu özeti: bu bölümün büyük kararları ayrı listede.
  {
    const sayfa = await sayfaAc(tarayici, 'telefon', { ayar });
    await sayfa.goto(sv.adres);
    await sayfa.waitForFunction(() => !!(window.__senaryo && window.__senaryo.WORLDS), null, { timeout: 60000 });
    const id = await sayfa.evaluate(wid => {
      const s = window.__senaryo, w = s.WORLDS.find(x => x.id === wid);
      if (!w.sezonlar) return null;
      s.startEpisode(w, 0, 'yeni');
      s.S.k.push({ t: 'Kenan’ın elini tut', not: '', o: 1 }, { t: 'Mektubu Hatice Kalfa’ya göster', not: '', o: 3, buyuk: 'Hatice Kalfa bunu unutmayacak.', ei: 0, hikaye: wid, soru: 'Mektubu kime göstereceksin?' },
        { t: 'Çayı demle', not: 'Babaannen gülümsedi.', o: 0 }, { t: 'Selim’e kapıyı aç', not: '', o: 3, buyuk: 'Kenan’a sırtını döndün.', ei: 0, hikaye: wid });
      const nodes = s.S.ep.nodes; return Object.keys(nodes).find(k => nodes[k].son);
    }, WID);
    if (id) {
      await sayfa.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 90000 });
      await sayfa.waitForTimeout(1200);
      await sayfa.evaluate(id => window.__senaryo.goNode(id), id);
      for (let i = 0; i < 300 && !(await sayfa.$('#bolumSonu.on')); i++) { await sayfa.evaluate(() => { if (!window.__senaryo.state().busy) window.__senaryo.advance(); }); await sayfa.waitForTimeout(150); }
      await sayfa.evaluate(() => document.getElementById('bolumSonu').classList.add('ozetli'));
      await sayfa.waitForTimeout(2500);
      await sayfa.screenshot({ path: join(CIKTI, 'bolum_sonu_iphone13.jpg'), type: 'jpeg', quality: 84 });
      console.log('bölüm sonu:', id, 'hatalar:', sayfa.hatalar);
    }
    await sayfa.context().close();
  }
} finally { await tarayici.close(); await sv.kapat(); }
