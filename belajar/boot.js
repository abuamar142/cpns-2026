// Pemilih jalur: / = CPNS, /toefl = TOEFL ITP, /lpdp = LPDP. Memuat skrip sesuai jalur, berurutan.
(() => {
  'use strict';
  const path = location.pathname.replace(/\/+$/, '');
  const track = /\/toefl$/.test(path) ? 'toefl' : /\/lpdp$/.test(path) ? 'lpdp' : 'cpns';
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
})();
