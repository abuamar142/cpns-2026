// Helper UI bersama untuk semua jalur belajar (CPNS, TOEFL, LPDP).
(() => {
  'use strict';

  const nf = new Intl.NumberFormat('id-ID');
  const pct = new Intl.NumberFormat('id-ID', { style: 'percent', maximumFractionDigits: 0 });
  const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const dateTimeFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const longDate = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const LEVEL = { mudah: 'Mudah', sedang: 'Sedang', sulit: 'Sulit' };

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'dataset') Object.assign(el.dataset, v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      }
    }
    for (const c of children.flat(Infinity)) {
      if (c === null || c === undefined || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  /** Teks data: baris baru → <br>, **tebal** → <strong>. Tanpa HTML lain. */
  function rich(text) {
    const frag = document.createDocumentFragment();
    String(text).split('\n').forEach((line, i) => {
      if (i) frag.append(h('br'));
      line.split(/(\*\*[^*]+\*\*)/).forEach((part) => {
        if (/^\*\*[^*]+\*\*$/.test(part)) frag.append(h('strong', null, part.slice(2, -2)));
        else if (part) frag.append(part);
      });
    });
    return frag;
  }

  const svgParser = new DOMParser();
  function svgNode(markup, label) {
    // Tanpa xmlns, parser XML menaruh elemen di namespace null sehingga tidak dirender.
    const src = /^<svg[^>]*\sxmlns=/.test(markup) ? markup : markup.replace(/^<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
    const doc = svgParser.parseFromString(src, 'image/svg+xml');
    const root = doc.documentElement;
    if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) {
      return h('span', { class: 'svg-missing' }, 'Gambar tidak dapat ditampilkan');
    }
    root.querySelectorAll('script, foreignObject, image').forEach((n) => n.remove());
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', label);
    root.removeAttribute('width');
    root.removeAttribute('height');
    return document.importNode(root, true);
  }

  const ICONS = {
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5"/><path d="M20 19v3H6.5"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
    play: '<path d="M7 4v16l13-8Z"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3ZM3 19a2 2 0 0 0 2 2h1v-6H3Z"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="1"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  };
  function icon(name, size = 16) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICONS[name];
    return svg;
  }

  let liveTimer = 0;
  function announce(msg) {
    const live = document.getElementById('live');
    clearTimeout(liveTimer);
    live.textContent = '';
    liveTimer = setTimeout(() => (live.textContent = msg), 60);
  }

  const confirmDialog = document.getElementById('confirm');
  function confirmBox(title, body, okLabel = 'Lanjutkan') {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-body').textContent = body;
    document.getElementById('confirm-ok').textContent = okLabel;
    confirmDialog.returnValue = '';
    confirmDialog.showModal();
    return new Promise((resolve) => {
      confirmDialog.addEventListener('close', () => resolve(confirmDialog.returnValue === 'ok'), { once: true });
    });
  }
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    confirmDialog.addEventListener('click', (e) => {
      if (e.target === confirmDialog) confirmDialog.close('cancel');
    });
  }

  function bar(value, max, marker) {
    const wrap = h('span', { class: 'meter', 'aria-hidden': 'true' });
    const fill = h('span', { class: 'meter-fill' });
    fill.style.inlineSize = `${Math.max(0, Math.min(1, value / max)) * 100}%`;
    wrap.append(fill);
    if (marker !== undefined) {
      const m = h('span', { class: 'meter-mark' });
      m.style.insetInlineStart = `${(marker / max) * 100}%`;
      wrap.append(m);
    }
    return wrap;
  }

  function pageHead(title, lead, extra) {
    return h('header', { class: 'page-head' },
      h('h1', { class: 'page-title', tabindex: '-1' }, title),
      lead ? h('p', { class: 'page-lead' }, lead) : null,
      extra || null);
  }

  function crumbs(items) {
    return h('nav', { class: 'crumbs', 'aria-label': 'Jejak halaman' },
      h('ol', null, items.map(([label, href]) => h('li', null, href ? h('a', { href }, label) : h('span', { 'aria-current': 'page' }, label)))));
  }

  function actionLink(href, label) {
    return h('a', { class: 'action-link', href }, label, icon('arrow', 15));
  }

  function emptyState(title, body, cta) {
    return h('div', { class: 'empty' }, h('p', { class: 'empty-title' }, title), h('p', { class: 'empty-body' }, body), cta || null);
  }

  function renderBlok(b) {
    if (b.p) return h('p', null, rich(b.p));
    if (b.ul) return h('ul', null, b.ul.map((t) => h('li', null, rich(t))));
    if (b.ol) return h('ol', null, b.ol.map((t) => h('li', null, rich(t))));
    if (b.tip) return h('p', { class: 'callout callout-tip' }, icon('bulb', 16), h('span', null, rich(b.tip)));
    if (b.awas) return h('p', { class: 'callout callout-warn' }, icon('alert', 16), h('span', null, rich(b.awas)));
    if (b.tabel) {
      return h('div', { class: 'table-wrap' }, h('table', { class: 'data-table materi-table' },
        h('thead', null, h('tr', null, b.tabel.kolom.map((c) => h('th', { scope: 'col' }, rich(c))))),
        h('tbody', null, b.tabel.baris.map((r) => h('tr', null, r.map((c, i) => (i === 0 ? h('th', { scope: 'row' }, rich(c)) : h('td', null, rich(c)))))))));
    }
    return null;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmtClock(ms) {
    const s = Math.ceil(ms / 1000);
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return `${hh ? `${hh}:` : ''}${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  }

  const isObj = (v) => v !== null && typeof v === 'object';

  /**
   * Samakan isi target dengan source tanpa mengganti objeknya: halaman yang terbuka
   * memegang rujukan ke tryout, bagian, dan soal di dalamnya. Objek ber-id lain diganti.
   */
  function syncInto(target, source) {
    for (const k of Object.keys(target)) if (!(k in source)) delete target[k];
    if (Array.isArray(target)) target.length = source.length;
    for (const [k, v] of Object.entries(source)) {
      const t = target[k];
      if (isObj(t) && isObj(v) && Array.isArray(t) === Array.isArray(v) && t.id === v.id) syncInto(t, v);
      else target[k] = v;
    }
  }

  /** Simpanan localStorage per jalur. onSync dipanggil setelah tab lain mengubah isinya. */
  function createStore(key, blank, onSync) {
    const read = () => {
      try {
        const raw = localStorage.getItem(key);
        const value = JSON.parse(raw || 'null');
        return isObj(value) ? { raw, value: { ...blank, ...value } } : null;
      } catch {
        return null;
      }
    };
    const first = read();
    const data = first?.value || { ...blank };
    let last = first?.raw ?? null;
    const save = () => {
      const raw = JSON.stringify(data);
      try {
        localStorage.setItem(key, raw);
        last = raw;
      } catch {
        announce('Progres tidak bisa disimpan: penyimpanan peramban penuh atau diblokir.');
      }
    };
    const sync = () => {
      const now = read();
      if (!now || now.raw === last) return;
      last = now.raw;
      syncInto(data, now.value);
      onSync();
    };
    window.addEventListener('storage', (e) => { if (e.key === key) sync(); });
    // Tab yang dibekukan peramban tidak menerima event storage.
    window.addEventListener('pageshow', (e) => { if (e.persisted) sync(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
    return { data, save };
  }

  /**
   * Urutan pengambilan soal: yang belum pernah terlihat dulu (0), lalu yang paling lama
   * tidak muncul. Riwayat ikut dihitung karena soal kosong tidak tercatat di answers.
   */
  function seenRank(answers, tryouts, itemsOf) {
    const at = new Map(Object.entries(answers).map(([id, a]) => [id, a.at]));
    for (const t of tryouts) for (const it of itemsOf(t)) at.set(it.id, Math.max(at.get(it.id) || 0, t.selesai));
    return (id) => -(at.get(id) || 0);
  }

  /* ---------------------------------------------------------------- ulangan berjarak */

  // Jeda hari sebelum soal yang pernah salah ditanyakan lagi; setelah itu sekali benar lagi = selesai.
  const REVIEW_DAYS = [2, 6];
  const REVIEW_NOTE = 'Soal yang kamu jawab benar muncul lagi 2 hari kemudian, lalu 6 hari sesudahnya. Setelah tiga kali benar, soal itu keluar dari Catatan.';

  /**
   * Jadwal ulangan {n: berapa kali sudah benar, due} setelah sebuah jawaban; undefined = tidak dijadwalkan.
   * Jawaban salah tidak perlu jadwal: soalnya langsung perlu diulang. Benar sebelum waktunya
   * tidak memajukan jadwal.
   */
  function nextReview(prev, prevWrong, wrong) {
    if (wrong || !prev || (!prevWrong && !prev.u)) return undefined;
    if (!prevWrong && Date.now() < prev.u.due) return prev.u;
    const n = prevWrong ? 0 : prev.u.n;
    if (n >= REVIEW_DAYS.length) return undefined;
    const due = new Date();
    due.setHours(0, 0, 0, 0);
    due.setDate(due.getDate() + REVIEW_DAYS[n]);
    return { n: n + 1, due: due.getTime() };
  }
  const reviewDue = (a) => a.u !== undefined && Date.now() >= a.u.due;

  /** Ringkasan jumlah soal per tanggal ulangan; null bila belum ada yang terjadwal. */
  function scheduleSection(answers) {
    const perHari = new Map();
    for (const a of answers) if (a.u && !reviewDue(a)) perHari.set(a.u.due, (perHari.get(a.u.due) || 0) + 1);
    if (!perHari.size) return null;
    return h('section', { class: 'block', 'aria-labelledby': 'h-terjadwal' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-terjadwal' }, 'Ulangan terjadwal')),
      h('p', { class: 'block-lead' }, REVIEW_NOTE),
      h('dl', { class: 'ladder' }, [...perHari].sort((a, b) => a[0] - b[0]).map(([due, n]) => h('div', null, h('dt', null, dateFmt.format(due)), h('dd', { class: 'mono' }, `${nf.format(n)} soal`)))));
  }

  /* ---------------------------------------------------------------- cadangan */

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = h('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const BACKUP_APP = 'belajar-cpns-2026';
  const BACKUP_KEYS = { 'skd-belajar-v1': 'CPNS', 'toefl-belajar-v1': 'TOEFL', 'lpdp-belajar-v1': 'LPDP' };

  /** Bentuk minimum yang dipakai halaman; berkas rusak tidak boleh menimpa progres. */
  function validProgress(d) {
    const plain = (v) => isObj(v) && !Array.isArray(v);
    const items = (list) => Array.isArray(list) && list.every((it) => plain(it) && typeof it.id === 'string');
    const tryout = (t) => plain(t) && typeof t.id === 'string'
      && (Array.isArray(t.sections) ? t.sections.every((s) => plain(s) && items(s.items)) : items(t.items));
    return plain(d)
      && plain(d.answers) && Object.values(d.answers).every((a) => plain(a) && Number.isInteger(a.p))
      && Array.isArray(d.tryouts) && d.tryouts.every(tryout)
      && (d.active === null || d.active === undefined || tryout(d.active))
      && ['plan', 'peta', 'baca', 'cek', 'esai', 'wawancara'].every((k) => d[k] === undefined || plain(d[k]));
  }

  function readBackup(text) {
    try {
      const b = JSON.parse(text);
      if (b?.app !== BACKUP_APP || Number.isNaN(Date.parse(b.dibuat)) || !isObj(b.data)) return null;
      const entries = Object.entries(b.data);
      return entries.length && entries.every(([k, d]) => k in BACKUP_KEYS && validProgress(d)) ? b : null;
    } catch {
      return null;
    }
  }

  function backupSection() {
    const status = h('p', { class: 'block-note', role: 'status' });
    const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true });
    file.addEventListener('change', async () => {
      const [picked] = file.files;
      file.value = '';
      if (!picked) return;
      const backup = readBackup(await picked.text());
      if (!backup) {
        status.textContent = 'Berkas ini bukan cadangan yang valid. Progresmu tidak diubah.';
        return;
      }
      const isi = Object.entries(backup.data)
        .map(([k, d]) => `${BACKUP_KEYS[k]}: ${nf.format(Object.keys(d.answers).length)} jawaban, ${d.tryouts.length} tryout`).join('; ');
      const ok = await confirmBox('Pulihkan cadangan?', `Cadangan ${dateTimeFmt.format(new Date(backup.dibuat))} berisi ${isi}. Progres jalur tersebut di peramban ini akan diganti.`, 'Pulihkan');
      if (!ok) return;
      const before = Object.keys(backup.data).map((k) => [k, localStorage.getItem(k)]);
      try {
        for (const [k, d] of Object.entries(backup.data)) localStorage.setItem(k, JSON.stringify(d));
      } catch {
        for (const [k, raw] of before) raw === null ? localStorage.removeItem(k) : localStorage.setItem(k, raw);
        status.textContent = 'Cadangan tidak muat di penyimpanan peramban. Progresmu tidak diubah.';
        return;
      }
      location.reload();
    });

    return h('section', { class: 'block', 'aria-labelledby': 'h-cadangan' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-cadangan' }, 'Cadangan progres')),
      h('p', { class: 'block-lead' }, 'Progres hanya ada di peramban ini dan hilang kalau datanya dibersihkan. Unduh cadangan secara berkala, atau pakai berkasnya untuk pindah perangkat. Isinya mencakup CPNS, TOEFL, dan LPDP.'),
      h('div', { class: 'backup-actions' },
        h('button', { type: 'button', class: 'btn btn-outline', onclick: () => {
          const data = {};
          for (const k of Object.keys(BACKUP_KEYS)) {
            const raw = localStorage.getItem(k);
            if (raw) data[k] = JSON.parse(raw);
          }
          if (!Object.keys(data).length) {
            status.textContent = 'Belum ada progres untuk dicadangkan.';
            return;
          }
          const now = new Date();
          const day = new Intl.DateTimeFormat('en-CA').format(now);
          download(`cadangan-belajar-${day}.json`, JSON.stringify({ app: BACKUP_APP, dibuat: now.toISOString(), data }), 'application/json');
          status.textContent = 'Cadangan diunduh.';
        } }, icon('download', 15), 'Unduh cadangan'),
        h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => file.click() }, icon('rotate', 15), 'Pulihkan dari berkas'),
        file),
      status);
  }

  /* ---------------------------------------------------------------- theme */

  const themeBtn = document.getElementById('theme-toggle');
  const themeMeta = document.getElementById('meta-theme-color');
  function syncTheme() {
    const dark = document.documentElement.getAttribute('data-theme') === 'portfolio-dark';
    themeBtn.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
    themeMeta?.setAttribute('content', dark ? '#14161a' : '#f3f4ef');
  }
  themeBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.getAttribute('data-theme') === 'portfolio-dark';
    if (dark) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', 'portfolio-dark');
    try { localStorage.setItem('cpns-theme', dark ? 'light' : 'dark'); } catch { /* abaikan */ }
    syncTheme();
  });
  syncTheme();

  window.BelajarCore = {
    nf, pct, dateFmt, dateTimeFmt, longDate, LETTERS, LEVEL,
    h, rich, svgNode, icon, announce, confirmBox, confirmDialog, bar, pageHead, crumbs, actionLink, emptyState, renderBlok, shuffle, fmtClock, createStore, seenRank, REVIEW_NOTE, nextReview, reviewDue, scheduleSection, download, backupSection,
  };
})();
