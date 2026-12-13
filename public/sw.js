// Çevrimdışı çalışma: uygulama kabuğu önbelleğe alınır; oynanırken yüklenen her dosya (kod, modeller,
// mekân dokuları, HDRI'lar, yazı tipleri) ilk kullanımda saklanır. Böylece internet koparsa daha önce
// oynanmış bölümler ve görülmüş mekânlar çalışmaya devam eder.
// Güncelleme: sayfa (HTML), manifest ve sw.js her zaman önce ağdan alınır; adları derlemede değişen kod/stil dosyaları
// önbellekten gelir. Böylece yeni sürüm yayımlanınca kullanıcı eski HTML ile yeni (ya da yeni HTML ile eski) kod
// karışımında kalmaz. Yeni sürüm etkinleşince eski önbellekler silinir.
const SURUM = 'senaryo-v9';
// Fotogerçekçi görüntüler (foto/plaka, foto/kisi): önceden saklanmaz; görüldükçe ayrı bir önbelleğe girer ve en çok
// FOTO_SINIR dosya tutulur (en eskiler silinir). Bildirimler (foto/*.json) her zaman önce ağdan alınır.
const FOTO = 'senaryo-foto', FOTO_SINIR = 160, FOTO_RE = /\/foto\/(plaka|kisi)\//;
const KABUK = ['./', './index.html', './manifest.webmanifest', './ikon/ikon-192.png', './ikon/ikon-512.png'];

// Kurulumda kabuk (ağdan, tarayıcı önbelleğini atlayarak), index.html'in yüklediği JS/CSS dosyaları ve önceden yüklenen
// yazı tipleri saklanır.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(async c => {
    await c.addAll(KABUK.map(u => new Request(u, { cache: 'reload' })));
    const html = await (await c.match('./index.html')).text();
    const dosyalar = [...html.matchAll(/(?:src|href)="(\.\/(?:assets|fonts)\/[^"]+)"/g)].map(m => m[1]);
    await c.addAll(dosyalar);
  }).then(() => self.skipWaiting()));
});
// Sayfa, service worker etkinleşmeden önce yüklediği dosyaların listesini gönderir; onlar da saklanır.
self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') { self.skipWaiting(); return; }
  const liste = ((e.data && e.data.onbellek) || []).filter(u => !SESLENDIRME.test(u) && !FOTO_RE.test(u));
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(liste.map(u => c.match(u, { ignoreVary: true }).then(h => h || c.add(u).catch(() => {}))))));
});
// Etkinleşince eski sürüm önbellekleri (senaryo-v1 … v5) silinir; uygulamanın kendi önbellekleri (ör. kapaklar) kalır.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^senaryo-v\d+$/.test(k) && k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Önce ağdan alınacaklar: sayfa gezintisi, HTML, manifest ve service worker'ın kendisi.
const SESLENDIRME = /\/ses\/[^/]+\/[^/]+\.(?:mp3|json)(?:$|\?)/;
const agdanOnce = (r, url) => r.mode === 'navigate' || r.destination === 'document' ||
  /(\/|\.html|\.webmanifest|\/sw\.js|\/foto\/[a-z]+\.json)$/.test(url.pathname) || (r.headers.get('accept') || '').includes('text/html');

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url), ayniKaynak = url.origin === self.location.origin, yaziTipi = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ayniKaynak && !yaziTipi) return;
  // Seslendirme dosyaları (ses/<hikâye>/*.mp3, manifest.json) önbelleğe alınmaz: çok sayıda ve büyük; tarayıcının
  // kendi HTTP önbelleği yeter. Kayıtlı efektler (efekt/*.webm, ~320 KB) ve müzik önbelleğe girer.
  if (ayniKaynak && SESLENDIRME.test(url.pathname)) return;
  if (ayniKaynak && agdanOnce(r, url)) {
    const sayfa = r.mode === 'navigate' || r.destination === 'document';
    e.respondWith(fetch(sayfa ? r : new Request(r, { cache: 'no-cache' })).then(res => {   // gezinti isteğine RequestInit verilemez
      if (res.ok) { const k = res.clone(); caches.open(SURUM).then(c => c.put(sayfa ? './index.html' : r, k)); }
      return res;
    }).catch(() => caches.match(sayfa ? './index.html' : r, { ignoreVary: true }).then(h => h || Response.error())));
    return;
  }
  // fotogerçekçi görüntüler: önce kendi önbelleği, yoksa ağdan alınıp saklanır (sınırlı sayıda)
  if (ayniKaynak && FOTO_RE.test(url.pathname)) {
    e.respondWith(caches.open(FOTO).then(c => c.match(r, { ignoreVary: true }).then(h => h || fetch(r).then(res => {
      if (res.ok) { const k = res.clone(); c.put(r, k).then(() => c.keys()).then(ks => Promise.all(ks.slice(0, Math.max(0, ks.length - FOTO_SINIR)).map(x => c.delete(x)))).catch(() => {}); }
      return res;
    }))));
    return;
  }
  // diğer her şey: önce önbellek, yoksa ağdan alıp sakla
  e.respondWith(caches.match(r, { ignoreVary: true, ignoreSearch: false }).then(h => h || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const k = res.clone(); caches.open(SURUM).then(c => c.put(r, k)); }
    return res;
  })));
});
