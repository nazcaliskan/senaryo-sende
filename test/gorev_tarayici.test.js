// Görevler ve mini oyunlar (tarayıcı testi): her mini oyun türü telefon (iPhone 13 kadrajı, dokunmatik) ve masaüstünde
// açılır, takılma bekçisinin dokunuşlarıyla (data-bot) oynanır ve hikâye sürer; "Geç" her oyundan çıkarır; süreli karar
// süre dolunca kendiliğinden seçilir; görev kartı, görev çipi ve bölüm sonu görev özeti görünür.
// GOREV_EKRAN=docs/ekran/gorev ile ekran görüntüleri o klasöre yazılır. Playwright/chromium yoksa atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tarayiciAc, sunucuAc, sayfaAc, KOK } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

const EKRAN = process.env.GOREV_EKRAN ? join(KOK, process.env.GOREV_EKRAN) : null;
if (EKRAN) mkdirSync(EKRAN, { recursive: true });
const ISLER = [
  { wid: 'maslak', ei: 0, id: 'g1ara', tur: 'ara' },
  { wid: 'maslak', ei: 0, id: 'g1eda', tur: 'sohbet' },
  { wid: 'kurye', ei: 1, id: 'g2kanit', tur: 'kanit' },
  { wid: 'ekmek', ei: 0, id: 'g1sira', tur: 'sira' },
  { wid: 'maslak', ei: 0, id: 'a3', tur: 'sure' }
].filter(x => !process.env.GOREV_SADECE || x.wid === process.env.GOREV_SADECE);

const durum = () => { const s = window.__senaryo, S = s.S, st = s.state(); const nodeId = S.ep && S.node ? Object.keys(S.ep.nodes).find(k => S.ep.nodes[k] === S.node) : null;
  return { nodeId, oyun: st.oyun, waiting: st.waitingChoice, busy: st.busy, playing: S.playing, flags: st.flags, bolumSonu: document.getElementById('bolumSonu').classList.contains('on') }; };

// Düğüme atla ve oyun/karar anına kadar ilerlet
async function oyunaGit(sayfa, id) {
  await sayfa.evaluate(id => window.__senaryo.goNode(id), id);
  for (let i = 0; i < 160; i++) {
    const d = await sayfa.evaluate(durum);
    if (d.nodeId === id && (d.oyun || d.waiting)) return d;
    if (!d.busy) await sayfa.evaluate(() => window.__senaryo.advance());
    await sayfa.waitForTimeout(120);
  }
  throw new Error(id + ': oyun açılmadı ' + JSON.stringify(await sayfa.evaluate(durum)));
}
async function dokun(sayfa, sec, dokunmatik) {
  const b = await sayfa.$(sec); if (!b) return false;
  const r = await b.boundingBox(); if (!r) return false;
  const x = r.x + r.width / 2, y = r.y + r.height / 2;
  if (dokunmatik) await sayfa.touchscreen.tap(x, y); else await sayfa.mouse.click(x, y);
  return true;
}
const ilkBot = '#oyun.on [data-bot]:not(:disabled)';
async function gorunurMu(sayfa, sec) { return sayfa.evaluate(sec => { const e = document.querySelector(sec); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; }, sec); }

test('görevler ve mini oyunlar: telefon ve masaüstünde oynanır, geçilir, kilitlenmez', { skip: process.env.GOREV_TARAYICI === '0' }, async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc(), hatalar = [], notlar = [];
  try {
    for (const cihaz of ['telefon', 'masaustu']) {
      const dokunmatik = cihaz === 'telefon';
      for (const is of ISLER) {
        const ad = `${is.wid} ${is.id} (${is.tur}) ${cihaz}`;
        const sayfa = await sayfaAc(tarayici, cihaz, { ayar: { muzik: 0, efekt: 0, kalite: 'dusuk', seslendirme: false } });
        try {
          await sayfa.goto(sv.adres);
          await bolumBaslat(sayfa, is.wid, is.ei);
          await sayfa.waitForFunction(() => window.__senaryo.S.playing && !window.__senaryo.state().busy, null, { timeout: 30000 });
          await sayfa.waitForTimeout(500);
          if (is.tur === 'sure') {
            await oyunaGit(sayfa, is.id);
            await sayfa.waitForTimeout(2500);
            if (EKRAN) await sayfa.screenshot({ path: join(EKRAN, `sure_${cihaz}.png`) });
            await sayfa.waitForFunction(id => { const s = window.__senaryo, S = s.S; return S.ep.nodes[id] !== S.node; }, is.id, { timeout: 20000 });
            const d = await sayfa.evaluate(durum);
            assert.ok(d.flags.includes('sakin'), ad + ': süre dolunca varsayılan (sakin) seçilmedi');
            notlar.push(ad + ': süre doldu, varsayılan seçildi');
            continue;
          }
          // 1) oyna: bekçi gibi ilk data-bot düğmesine dokun
          await oyunaGit(sayfa, is.id);
          await sayfa.waitForTimeout(1200);
          assert.ok(await gorunurMu(sayfa, '#oyun .oy-gec'), ad + ': Geç düğmesi ekranda değil');
          let adim = 0, cekildi = false; const bas = Date.now();
          while (true) {
            const d = await sayfa.evaluate(durum);
            if (d.nodeId !== is.id) break;
            if (Date.now() - bas > 45000) throw new Error('45 sn içinde oyun bitmedi: ' + JSON.stringify(d));
            if (EKRAN && await sayfa.$('#oyun .oy-sonuc')) await sayfa.screenshot({ path: join(EKRAN, `${is.tur}_${cihaz}_sonuc.png`) });
            const var_ = await sayfa.$(ilkBot);
            if (var_) {
              if (!(await gorunurMu(sayfa, ilkBot))) throw new Error('oyun düğmesi ekran dışında');
              await dokun(sayfa, ilkBot, dokunmatik); adim++;
              await sayfa.waitForTimeout(450);
              if (EKRAN && !cekildi && adim === (is.tur === 'sohbet' ? 1 : 2)) { cekildi = true; await sayfa.screenshot({ path: join(EKRAN, `${is.tur}_${cihaz}.png`) }); }
            } else {
              // sohbette mesajlar düşerken ekrana dokun (hızlandırır)
              if (dokunmatik) await sayfa.touchscreen.tap(195, 500); else await sayfa.mouse.click(640, 420);
              await sayfa.waitForTimeout(350);
            }
          }
          notlar.push(`${ad}: ${adim} dokunuşla bitti, ${Math.round((Date.now() - bas) / 1000)} sn`);
          // 2) geç: oyunu yeniden aç, Geç'e dokun, hikâye sürsün
          await oyunaGit(sayfa, is.id);
          await sayfa.waitForTimeout(400);
          await dokun(sayfa, '#oyun .oy-gec', dokunmatik);
          await sayfa.waitForFunction(id => { const S = window.__senaryo.S; return S.ep.nodes[id] !== S.node; }, is.id, { timeout: 8000 });
          if (sayfa.hatalar.length) hatalar.push(ad + ': sayfa hatası: ' + sayfa.hatalar.slice(0, 3).join(' | '));
        } catch (e) { hatalar.push(ad + ': ' + e.message.slice(0, 1500)); if (EKRAN) await sayfa.screenshot({ path: join(EKRAN, `HATA_${is.tur}_${cihaz}.png`) }).catch(() => {}); }
        finally { await sayfa.context().close().catch(() => {}); }
      }
      // görev kartı, çip ve bölüm sonu özeti (maslak 1. bölüm)
      const sayfa = await sayfaAc(tarayici, cihaz, { ayar: { muzik: 0, efekt: 0, kalite: 'dusuk', seslendirme: false } });
      try {
        await sayfa.goto(sv.adres);
        await bolumBaslat(sayfa, 'maslak', 0);
        // soğuk açılış: bantlar; sonra görev kartı
        await sayfa.waitForFunction(() => document.body.classList.contains('soguk'), null, { timeout: 20000 });
        if (EKRAN) { await sayfa.waitForTimeout(1500); await sayfa.screenshot({ path: join(EKRAN, `soguk_acilis_${cihaz}.png`) }); }
        for (let i = 0; i < 8; i++) { await sayfa.evaluate(() => window.__senaryo.advance()); await sayfa.waitForTimeout(250); }
        await sayfa.waitForFunction(() => document.querySelector('#gorevKart.on'), null, { timeout: 25000 });
        await sayfa.waitForTimeout(700);
        if (EKRAN) await sayfa.screenshot({ path: join(EKRAN, `gorev_karti_${cihaz}.png`) });
        assert.ok(await gorunurMu(sayfa, '#gorevHud.on'), cihaz + ': görev çipi görünmüyor');
        await dokun(sayfa, '#gorevHud', dokunmatik); await sayfa.waitForTimeout(400);
        assert.ok(await sayfa.$('#gorevPanel.on'), cihaz + ': görev paneli açılmadı');
        if (EKRAN) await sayfa.screenshot({ path: join(EKRAN, `gorev_paneli_${cihaz}.png`) });
        await dokun(sayfa, '#gorevPanel .gp-kapat', dokunmatik);
        // görevi bitir (iki adım) ve bölüm sonuna git
        await sayfa.evaluate(() => { const s = window.__senaryo; s.flags.add('gorev_m1_iz_mail'); s.flags.add('gorev_m1_iz_masa'); s.flags.add('gorev_m1_iz'); s.flags.add('gorev_m1_yan_sarp'); s.goNode('a9b'); });
        for (let i = 0; i < 80 && !(await sayfa.evaluate(durum)).bolumSonu; i++) { await sayfa.evaluate(() => window.__senaryo.advance()); await sayfa.waitForTimeout(80); }
        await sayfa.waitForFunction(() => document.getElementById('bolumSonu').classList.contains('on'), null, { timeout: 10000 });
        await sayfa.click('#bsCliff'); await sayfa.waitForTimeout(900);
        assert.ok(await sayfa.$('#bsGorev .gp-gorev'), cihaz + ': bölüm sonunda görev özeti yok');
        if (EKRAN) { await sayfa.evaluate(() => { const b = document.getElementById('bsGorev'); b && b.scrollIntoView({ block: 'center' }); }); await sayfa.waitForTimeout(300); await sayfa.screenshot({ path: join(EKRAN, `bolum_sonu_gorevler_${cihaz}.png`) }); }
        if (sayfa.hatalar.length) hatalar.push(cihaz + ' görev ekranları: sayfa hatası: ' + sayfa.hatalar.slice(0, 3).join(' | '));
      } catch (e) { hatalar.push(cihaz + ' görev ekranları: ' + e.message.slice(0, 1500)); if (EKRAN) await sayfa.screenshot({ path: join(EKRAN, `HATA_gorev_${cihaz}.png`) }).catch(() => {}); }
      finally { await sayfa.context().close().catch(() => {}); }
    }
  } finally { await tarayici.close(); await sv.kapat(); }
  t.diagnostic(notlar.join('\n'));
  assert.deepEqual(hatalar, []);
});
