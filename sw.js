// Mode tanpa internet. Selama ada jaringan semua permintaan tetap ke server, jadi situs selalu
// terbaru; salinan hanya dipakai bila jaringan gagal. Audio Listening (13 MB) tidak disimpan.
const CACHE = 'belajar-v1';
const FONT_CACHE = 'font-v1';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

// tools/check-offline.mjs memastikan daftar ini lengkap.
const FILES = [
  '/', '/toefl', '/lpdp', '/formasi.html',
  '/base.css', '/styles.css', '/formasi.js', '/formasi-data.js',
  '/belajar/app.js', '/belajar/belajar.css', '/belajar/boot.js', '/belajar/core.js',
  '/belajar/favicon.svg', '/belajar/prep.js', '/belajar/rencana.js',
  '/belajar/data/lpdp-dokumen.js', '/belajar/data/lpdp-esai.js', '/belajar/data/lpdp-kua.js',
  '/belajar/data/lpdp-paket-kua.js', '/belajar/data/lpdp-paket-ver-pm.js', '/belajar/data/lpdp-pm.js',
  '/belajar/data/lpdp-ver.js', '/belajar/data/lpdp-wawancara.js',
  '/belajar/data/tiu.js', '/belajar/data/tkp.js', '/belajar/data/twk.js',
  '/belajar/data/toefl-lis.js', '/belajar/data/toefl-paket-lis-1.js', '/belajar/data/toefl-paket-lis-2.js',
  '/belajar/data/toefl-paket-rdg-1.js', '/belajar/data/toefl-paket-rdg-2.js', '/belajar/data/toefl-paket-str.js',
  '/belajar/data/toefl-rdg.js', '/belajar/data/toefl-str-structure.js', '/belajar/data/toefl-str-written.js',
];

/** Perbarui seluruh salinan sekaligus: semua isi diunduh dulu supaya versi berkas tidak bercampur. */
async function refresh() {
  const copies = await Promise.all(FILES.map(async (path) => {
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return [path, new Response(await res.arrayBuffer(), { headers: { 'Content-Type': res.headers.get('Content-Type') } })];
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(copies.map(([path, res]) => cache.put(path, res)));
}

async function font(url) {
  const cache = await caches.open(FONT_CACHE);
  const hit = await cache.match(url);
  if (hit) return hit;
  const res = await fetch(url);
  if (res.ok) await cache.put(url, res.clone());
  return res;
}

async function networkFirst(request, path) {
  try {
    return await fetch(request);
  } catch (error) {
    const copy = await caches.match(path, { cacheName: CACHE });
    if (copy) return copy;
    throw error;
  }
}

self.addEventListener('install', (event) => event.waitUntil(refresh().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) => event.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONT_CACHE).map((k) => caches.delete(k))))));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(font(url.href));
    return;
  }
  if (url.origin !== self.location.origin || !FILES.includes(url.pathname)) return;
  // Gagal memperbarui berarti sedang tanpa internet; salinan lama tetap dipakai.
  if (request.mode === 'navigate') event.waitUntil(refresh().catch(() => {}));
  event.respondWith(networkFirst(request, url.pathname));
});
