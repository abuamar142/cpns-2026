// Pemilih jalur: / = CPNS, /toefl = TOEFL ITP, /lpdp = LPDP. Memuat skrip sesuai jalur, berurutan.
// Akhiran .html untuk server lokal yang tidak memetakan /toefl ke toefl.html.
(() => {
  'use strict';
  const path = location.pathname.replace(/\/+$/, '');
  const track = path.match(/\/(toefl|lpdp)(?:\.html)?$/)?.[1] || 'cpns';
  document.documentElement.dataset.track = track;
  const base = 'belajar/';
  const files = track === 'cpns'
    ? ['core.js', 'data/twk.js', 'data/tiu.js', 'data/tkp.js', 'rencana.js', 'app.js']
    : ['core.js', 'prep.js'];
  for (const f of files) {
    const s = document.createElement('script');
    s.src = base + f;
    s.async = false; // eksekusi berurutan
    document.body.append(s);
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
  }
})();
