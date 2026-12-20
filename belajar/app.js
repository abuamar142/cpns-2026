(() => {
  'use strict';

  const SKD = window.SKD || { tes: {} };
  const RENCANA = SKD.rencana;
  const TES = ['TWK', 'TIU', 'TKP'];
  const META = {
    TWK: { nama: 'Tes Wawasan Kebangsaan', soal: 30, maks: 150, pg: 65 },
    TIU: { nama: 'Tes Intelegensia Umum', soal: 35, maks: 175, pg: 80 },
    TKP: { nama: 'Tes Karakteristik Pribadi', soal: 45, maks: 225, pg: 166 },
  };
  const MODE_TRYOUT = {
    penuh: { label: 'Simulasi penuh', n: { TWK: 30, TIU: 35, TKP: 45 }, menit: 100 },
    mini: { label: 'Tryout mini', n: { TWK: 10, TIU: 10, TKP: 10 }, menit: 27 },
  };
  const STORE_KEY = 'skd-belajar-v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const LEVEL = { mudah: 'Mudah', sedang: 'Sedang', sulit: 'Sulit' };
  const nf = new Intl.NumberFormat('id-ID');
  const pct = new Intl.NumberFormat('id-ID', { style: 'percent', maximumFractionDigits: 0 });
  const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const dateTimeFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const longDate = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

  /* ---------------------------------------------------------------- index */

  const soalById = new Map();
  const topikByKey = new Map();
  for (const kode of TES) {
    const tes = SKD.tes[kode];
    if (!tes) continue;
    for (const topik of tes.topik) {
      topikByKey.set(`${kode}/${topik.id}`, { kode, topik });
      for (const soal of topik.soal) soalById.set(soal.id, { kode, topik, soal });
    }
  }
  const tesSoalIds = (kode) => (SKD.tes[kode]?.topik || []).flatMap((t) => t.soal.map((s) => s.id));

  /* ---------------------------------------------------------------- store */

  const store = (() => {
    const blank = { answers: {}, plan: {}, tryouts: [], active: null };
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      return raw && typeof raw === 'object' ? { ...blank, ...raw } : blank;
    } catch {
      return blank;
    }
  })();

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch {
      announce('Progres tidak bisa disimpan: penyimpanan peramban penuh atau diblokir.');
    }
  }

  function scoreOf(entry, p) {
    if (p === null || p === undefined) return 0;
    return entry.kode === 'TKP' ? entry.soal.skor[p] : p === entry.soal.kunci ? 5 : 0;
  }

  const isWeak = (entry, s) => (entry.kode === 'TKP' ? s <= 3 : s < 5);

  function recordAnswer(id, p, src) {
    const entry = soalById.get(id);
    if (!entry || p === null || p === undefined) return;
    const prev = store.answers[id];
    store.answers[id] = { p, s: scoreOf(entry, p), n: (prev?.n || 0) + 1, at: Date.now(), src };
  }

  function statsFor(ids) {
    let done = 0;
    let points = 0;
    let weak = 0;
    for (const id of ids) {
      const a = store.answers[id];
      const entry = soalById.get(id);
      if (!a || !entry) continue;
      done++;
      points += a.s;
      if (isWeak(entry, a.s)) weak++;
    }
    return { total: ids.length, done, points, weak, rate: done ? points / (done * 5) : null };
  }

  /* ---------------------------------------------------------------- dom */

  const app = document.getElementById('app');
  const live = document.getElementById('live');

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

  /* ---------------------------------------------------------------- dates */

  const DAY = 86400000;
  const wibDay = (d = new Date()) => {
    const s = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(d);
    return Date.parse(`${s}T00:00:00+07:00`);
  };
  const isoDay = (iso) => Date.parse(`${iso}T00:00:00+07:00`);
  const shortRange = (a, b) => {
    const f = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' });
    return `${f.format(isoDay(a))} – ${f.format(isoDay(b))}`;
  };
  function currentWeek() {
    const today = wibDay();
    const weeks = RENCANA?.minggu || [];
    return weeks.find((w) => today >= isoDay(w.mulai) && today <= isoDay(w.selesai))
      || (weeks.length && today < isoDay(weeks[0].mulai) ? weeks[0] : null);
  }

  /* ---------------------------------------------------------------- shared bits */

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

  /* ---------------------------------------------------------------- soal renderer */

  /**
   * @param entry {kode, topik, soal}
   * @param opts  {chosen, reveal, onChoose, numberLabel, headingId}
   */
  function renderSoal(entry, opts) {
    const { soal, kode, topik } = entry;
    const { chosen = null, reveal = false, onChoose, numberLabel, headingId = `q-${soal.id}` } = opts;
    const figural = soal.opsi.some((o) => typeof o === 'object');
    const bestIdx = kode === 'TKP' ? soal.skor.indexOf(5) : soal.kunci;

    const head = h('div', { class: 'q-meta' },
      numberLabel ? h('span', { class: 'q-no' }, numberLabel) : null,
      h('span', null, `${kode} · ${topik.judul}`),
      h('span', { class: `q-level q-level-${soal.level}` }, LEVEL[soal.level] || soal.level));

    const stem = h('div', { class: 'q-stem', id: headingId, tabindex: '-1' }, rich(soal.tanya));
    const figure = soal.gambar ? h('figure', { class: 'q-figure' }, svgNode(soal.gambar, 'Gambar soal')) : null;

    const list = h('div', { class: figural ? 'q-options q-options-figural' : 'q-options', role: 'group', 'aria-labelledby': headingId });
    soal.opsi.forEach((o, i) => {
      let state = '';
      if (reveal) {
        if (kode === 'TKP') state = i === chosen ? 'chosen' : '';
        else if (i === soal.kunci) state = 'correct';
        else if (i === chosen) state = 'wrong';
      } else if (i === chosen) state = 'selected';

      const content = typeof o === 'object'
        ? h('span', { class: 'opt-figure' }, svgNode(o.svg, `Opsi ${LETTERS[i]}`))
        : h('span', { class: 'opt-text' }, rich(o));
      const score = reveal && kode === 'TKP'
        ? h('span', { class: `opt-score opt-score-${soal.skor[i]}` }, `Skor ${soal.skor[i]}`)
        : null;
      const mark = reveal && kode !== 'TKP' && (state === 'correct' || state === 'wrong')
        ? h('span', { class: 'opt-mark' }, icon(state === 'correct' ? 'check' : 'x', 16), h('span', { class: 'visually-hidden' }, state === 'correct' ? 'Jawaban benar' : 'Jawabanmu'))
        : null;
      const btn = h('button', {
        type: 'button',
        class: 'opt',
        'data-state': state || null,
        'aria-pressed': i === chosen ? 'true' : 'false',
        disabled: reveal && opts.lockOnReveal ? true : null,
        dataset: { index: String(i) },
        onclick: onChoose ? () => onChoose(i) : null,
      }, h('span', { class: 'opt-letter', 'aria-hidden': 'true' }, LETTERS[i]), h('span', { class: 'visually-hidden' }, `Opsi ${LETTERS[i]}: `), content, score, mark);
      list.append(btn);
    });

    const root = h('article', { class: 'q', dataset: { kode } }, head, stem, figure, list);

    if (reveal) {
      let verdict;
      if (chosen === null || chosen === undefined) {
        verdict = h('p', { class: 'verdict verdict-empty' }, kode === 'TKP' ? `Tidak dijawab · opsi terbaik ${LETTERS[bestIdx]}` : `Tidak dijawab · jawaban benar ${LETTERS[soal.kunci]}`);
      } else if (kode === 'TKP') {
        const s = soal.skor[chosen];
        verdict = h('p', { class: `verdict ${s >= 4 ? 'verdict-ok' : 'verdict-bad'}` },
          h('span', { class: 'verdict-score' }, `Skor ${s}/5`),
          s === 5 ? ' Pilihan terbaik.' : ` Opsi terbaik: ${LETTERS[bestIdx]}.`);
      } else {
        const ok = chosen === soal.kunci;
        verdict = h('p', { class: `verdict ${ok ? 'verdict-ok' : 'verdict-bad'}` },
          icon(ok ? 'check' : 'x', 18),
          ok ? ' Benar · +5' : ` Kurang tepat · jawaban benar ${LETTERS[soal.kunci]}`);
      }
      const bahas = h('section', { class: 'bahas', 'aria-label': 'Pembahasan' },
        verdict,
        h('h3', { class: 'bahas-title' }, 'Cara menjawab'),
        h('ol', { class: 'bahas-steps' }, soal.bahas.map((b) => h('li', null, rich(b)))),
        soal.trik ? h('p', { class: 'callout callout-tip' }, icon('bulb', 16), h('span', null, h('strong', null, 'Trik cepat. '), rich(soal.trik))) : null);
      root.append(bahas);
    }
    return root;
  }

  /* ---------------------------------------------------------------- practice runner */

  function practiceRunner({ title, ids, crumbsItems, backHref, lead }) {
    const container = h('div', { class: 'page runner' });
    const entries = ids.map((id) => soalById.get(id)).filter(Boolean);
    if (!entries.length) {
      container.append(crumbs(crumbsItems), pageHead(title), emptyState('Belum ada soal di sini.', 'Bank soal untuk bagian ini belum tersedia.', actionLink(backHref, 'Kembali')));
      return container;
    }
    const params = new URLSearchParams(location.hash.split('?')[1] || '');
    let idx = Math.min(entries.length - 1, Math.max(0, Number(params.get('no') || 1) - 1));
    // Jawaban sesi ini: soal yang dibuka ulang dari sesi lama tetap memperlihatkan jawaban terakhir.
    const session = new Map();

    const progressText = h('p', { class: 'runner-progress mono' });
    const dots = h('ol', { class: 'dots', 'aria-label': 'Daftar soal' });
    const stage = h('div', { class: 'runner-stage' });
    const prev = h('button', { type: 'button', class: 'btn btn-outline' }, icon('left'), 'Sebelumnya');
    const next = h('button', { type: 'button', class: 'btn btn-primary' }, 'Berikutnya', icon('right'));
    const retry = h('button', { type: 'button', class: 'btn btn-ghost' }, icon('rotate'), 'Ulangi soal');

    container.append(
      crumbs(crumbsItems),
      pageHead(title, lead, progressText),
      h('div', { class: 'runner-grid' },
        h('div', { class: 'runner-main' }, stage,
          h('div', { class: 'runner-nav' }, prev, retry, next),
          h('p', { class: 'kbd-hint' }, 'Pintasan: ', h('kbd', null, 'A'), '–', h('kbd', null, 'E'), ' memilih, ', h('kbd', null, '←'), ' ', h('kbd', null, '→'), ' pindah soal.')),
        h('aside', { class: 'runner-side', 'aria-label': 'Navigasi soal' }, h('p', { class: 'side-label' }, 'Soal'), dots, h('div', { class: 'side-score' }))));

    const answerOf = (entry) => (session.has(entry.soal.id) ? session.get(entry.soal.id) : store.answers[entry.soal.id]?.p ?? null);

    function paintDots() {
      dots.replaceChildren(...entries.map((e, i) => {
        const p = answerOf(e);
        let state = 'todo';
        if (p !== null) state = isWeak(e, scoreOf(e, p)) ? 'bad' : 'ok';
        return h('li', null, h('button', {
          type: 'button',
          class: 'dot',
          'data-state': state,
          'aria-current': i === idx ? 'step' : null,
          'aria-label': `Soal ${i + 1}${state === 'ok' ? ', benar' : state === 'bad' ? ', perlu diulang' : ', belum dijawab'}`,
          onclick: () => go(i),
        }, String(i + 1)));
      }));
      const st = statsFor(entries.map((e) => e.soal.id));
      container.querySelector('.side-score').replaceChildren(
        h('p', { class: 'side-label' }, 'Ringkasan'),
        h('dl', { class: 'mini-stats' },
          h('div', null, h('dt', null, 'Dikerjakan'), h('dd', { class: 'mono' }, `${st.done}/${st.total}`)),
          h('div', null, h('dt', null, entries[0].kode === 'TKP' && entries.every((e) => e.kode === 'TKP') ? 'Rata-rata skor' : 'Akurasi'),
            h('dd', { class: 'mono' }, st.rate === null ? '—' : entries.every((e) => e.kode === 'TKP') ? (st.points / st.done).toFixed(1).replace('.', ',') : pct.format(st.rate)))));
    }

    function paint(focusStem) {
      const entry = entries[idx];
      const chosen = answerOf(entry);
      progressText.textContent = `Soal ${idx + 1} dari ${entries.length}`;
      stage.replaceChildren(renderSoal(entry, {
        chosen,
        reveal: chosen !== null,
        lockOnReveal: true,
        numberLabel: String(idx + 1).padStart(2, '0'),
        onChoose: (i) => choose(i),
      }));
      prev.disabled = idx === 0;
      next.disabled = idx === entries.length - 1;
      retry.hidden = chosen === null;
      paintDots();
      const p = new URLSearchParams(location.hash.split('?')[1] || '');
      p.set('no', String(idx + 1));
      history.replaceState(null, '', `${location.hash.split('?')[0]}?${p}`);
      if (focusStem) stage.querySelector('.q-stem')?.focus({ preventScroll: true });
    }

    function choose(i) {
      const entry = entries[idx];
      if (answerOf(entry) !== null) return;
      session.set(entry.soal.id, i);
      recordAnswer(entry.soal.id, i, 'latihan');
      save();
      paint(false);
      const s = scoreOf(entry, i);
      announce(entry.kode === 'TKP' ? `Skor ${s} dari 5.` : s === 5 ? 'Benar.' : `Kurang tepat. Jawaban benar ${LETTERS[entry.soal.kunci]}.`);
      stage.querySelector('.bahas')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }

    function go(i) {
      if (i < 0 || i >= entries.length) return;
      idx = i;
      paint(true);
      const top = container.querySelector('.runner-grid').getBoundingClientRect().top;
      if (top < 0) container.querySelector('.runner-grid').scrollIntoView({ block: 'start' });
    }

    prev.addEventListener('click', () => go(idx - 1));
    next.addEventListener('click', () => go(idx + 1));
    retry.addEventListener('click', () => {
      session.set(entries[idx].soal.id, null);
      paint(true);
    });

    container.onKey = (e) => {
      const k = e.key.toLowerCase();
      const n = { a: 0, b: 1, c: 2, d: 3, e: 4, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 }[k];
      if (n !== undefined && answerOf(entries[idx]) === null) { choose(n); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
    };

    paint(false);
    return container;
  }

  /* ---------------------------------------------------------------- views */

  function viewBeranda() {
    const page = h('div', { class: 'page' });
    const today = wibDay();
    const start = isoDay(RENCANA.skdMulai);
    const end = isoDay(RENCANA.skdSelesai);
    const days = Math.round((start - today) / DAY);
    const week = currentWeek();

    const sisa = today < start ? `${days} hari lagi` : today <= end ? 'Sedang berlangsung' : 'Sudah berakhir';
    const answeredCount = Object.keys(store.answers).length;
    const countdown = h('aside', { class: 'status-panel', 'aria-label': 'Status persiapan' },
      h('dl', { class: 'ladder' },
        h('div', null, h('dt', null, 'Hari ini'), h('dd', null, longDate.format(today))),
        h('div', { class: 'ladder-key' }, h('dt', null, 'SKD dimulai'), h('dd', null, h('span', { class: 'mono' }, sisa), h('span', { class: 'ladder-sub' }, longDate.format(start)))),
        h('div', null, h('dt', null, 'Minggu rencana'), h('dd', null, week ? `M${week.no} · ${week.fokus}` : 'Di luar jadwal rencana')),
        h('div', null, h('dt', null, 'Soal dikerjakan'), h('dd', { class: 'mono' }, `${nf.format(answeredCount)} / ${nf.format(soalById.size)}`))),
      h('p', { class: 'status-note' }, 'Tanggal dan sesi ujianmu diumumkan 27 Januari – 1 Februari 2027.'));

    page.append(h('section', { class: 'home-top' },
      h('div', { class: 'home-copy' },
        h('h1', { class: 'home-title', tabindex: '-1' }, 'Belajar SKD, satu soal satu alasan.'),
        h('p', { class: 'page-lead' }, 'Materi ringkas, latihan dengan pembahasan langkah demi langkah, dan tryout 110 soal 100 menit. Progres tersimpan di peramban ini.'),
        h('div', { class: 'home-actions' },
          h('a', { class: 'btn btn-primary', href: store.active ? '#/tryout/jalan' : '#/tryout' }, store.active ? 'Lanjutkan tryout' : 'Mulai tryout'),
          h('a', { class: 'btn btn-outline', href: '#/materi' }, 'Buka materi'))),
      countdown));

    // Progres per tes
    const rows = TES.filter((k) => SKD.tes[k]).map((kode) => {
      const st = statsFor(tesSoalIds(kode));
      const m = META[kode];
      const est = st.rate === null ? null : Math.round(st.rate * m.maks);
      return h('a', { class: 'tes-row', href: `#/materi/${kode.toLowerCase()}` },
        h('span', { class: 'tes-code mono' }, kode),
        h('span', { class: 'tes-name' }, m.nama, h('span', { class: 'tes-sub' }, `${m.soal} soal · passing grade ${m.pg}`)),
        h('span', { class: 'tes-stat' },
          h('span', { class: 'tes-stat-label' }, 'Dikerjakan'),
          h('span', { class: 'mono' }, `${st.done}/${st.total}`)),
        h('span', { class: 'tes-stat tes-est' },
          h('span', { class: 'tes-stat-label' }, 'Estimasi'),
          h('span', { class: 'mono' }, est === null ? '—' : `${est} / ${m.maks}`),
          bar(est || 0, m.maks, m.pg)),
        icon('arrow', 16));
    });
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-progres' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-progres' }, 'Progres per tes'),
        h('p', { class: 'block-note' }, 'Estimasi = akurasi latihan × nilai maksimal. Garis tegak = passing grade.')),
      h('div', { class: 'tes-list' }, rows)));

    // Agenda minggu ini
    if (week) {
      const done = week.item.filter((it) => store.plan[it.id]).length;
      page.append(h('section', { class: 'block', 'aria-labelledby': 'h-agenda' },
        h('div', { class: 'block-head' },
          h('h2', { id: 'h-agenda' }, `Minggu ${week.no}: ${week.fokus}`),
          h('p', { class: 'block-note mono' }, `${shortRange(week.mulai, week.selesai)} · ${done}/${week.item.length} selesai`)),
        h('p', { class: 'block-lead' }, week.ringkas),
        planList(week),
        actionLink('#/rencana', 'Lihat rencana 6 minggu')));
    }

    // Tryout terakhir
    const recent = store.tryouts.slice(-5).reverse();
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-tryout' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-tryout' }, 'Tryout terakhir')),
      recent.length ? tryoutTable(recent) : emptyState('Belum ada tryout.', 'Kerjakan tryout diagnostik dulu supaya tahu posisi awalmu.', h('a', { class: 'btn btn-primary', href: '#/tryout' }, 'Mulai tryout'))));
    return page;
  }

  function planList(week) {
    return h('ul', { class: 'plan-list' }, week.item.map((it) => {
      const id = `plan-${it.id}`;
      const box = h('input', { type: 'checkbox', id, checked: store.plan[it.id] ? true : null });
      box.addEventListener('change', () => {
        if (box.checked) store.plan[it.id] = true;
        else delete store.plan[it.id];
        save();
        box.closest('li').dataset.done = box.checked ? 'true' : 'false';
      });
      return h('li', { class: 'plan-item', dataset: { done: store.plan[it.id] ? 'true' : 'false' } },
        box,
        h('label', { for: id }, it.teks),
        it.ke ? h('a', { class: 'plan-go', href: it.ke, 'aria-label': `Buka: ${it.teks}` }, icon('arrow', 15)) : null);
    }));
  }

  function tryoutScores(t) {
    const skor = { TWK: 0, TIU: 0, TKP: 0 };
    const n = { TWK: 0, TIU: 0, TKP: 0 };
    for (const it of t.items) {
      const e = soalById.get(it.id);
      if (!e) continue;
      n[e.kode]++;
      skor[e.kode] += scoreOf(e, it.p);
    }
    // Setara skala penuh untuk tryout mini.
    const full = {};
    for (const k of TES) full[k] = n[k] ? Math.round((skor[k] * META[k].soal) / n[k]) : 0;
    const lulus = TES.every((k) => full[k] >= META[k].pg);
    return { skor, n, full, total: TES.reduce((a, k) => a + full[k], 0), lulus };
  }

  function tryoutTable(list) {
    return h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Tanggal'), h('th', { scope: 'col' }, 'Mode'),
        TES.map((k) => h('th', { scope: 'col', class: 'num' }, k)), h('th', { scope: 'col', class: 'num' }, 'Total'), h('th', { scope: 'col' }, 'Status'), h('th', { scope: 'col' }, h('span', { class: 'visually-hidden' }, 'Aksi')))),
      h('tbody', null, list.map((t) => {
        const r = tryoutScores(t);
        return h('tr', null,
          h('td', { class: 'mono' }, dateTimeFmt.format(t.mulai)),
          h('td', null, MODE_TRYOUT[t.mode]?.label || t.mode),
          TES.map((k) => h('td', { class: `num mono ${r.full[k] >= META[k].pg ? '' : 'below'}` }, String(r.full[k]))),
          h('td', { class: 'num mono strong' }, String(r.total)),
          h('td', null, h('span', { class: `status ${r.lulus ? 'status-ok' : 'status-bad'}` }, r.lulus ? 'Lolos PG' : 'Belum lolos')),
          h('td', null, actionLink(`#/tryout/hasil/${t.id}`, 'Tinjau')));
      }))));
  }

  function viewMateri() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Materi', 'Pilih topik untuk membaca ringkasan lalu langsung berlatih. Angka di kanan menunjukkan soal yang sudah kamu kerjakan.'));
    const cols = h('div', { class: 'materi-cols' });
    for (const kode of TES) {
      const tes = SKD.tes[kode];
      if (!tes) continue;
      const m = META[kode];
      cols.append(h('section', { class: 'materi-col', 'aria-labelledby': `h-${kode}` },
        h('div', { class: 'materi-col-head' },
          h('h2', { id: `h-${kode}` }, h('span', { class: 'mono tes-code' }, kode), ' ', tes.nama),
          h('p', { class: 'block-note mono' }, `${m.soal} soal di ujian · PG ${m.pg} · ${tesSoalIds(kode).length} soal latihan`)),
        h('ol', { class: 'topic-list' }, tes.topik.map((t) => {
          const st = statsFor(t.soal.map((s) => s.id));
          return h('li', null, h('a', { class: 'topic-row', href: `#/materi/${kode.toLowerCase()}/${t.id}` },
            h('span', { class: 'topic-name' }, t.judul, h('span', { class: 'topic-sum' }, t.ringkas)),
            h('span', { class: 'topic-stat mono' }, `${st.done}/${st.total}`),
            h('span', { class: 'topic-bar' }, bar(st.done, st.total))));
        })),
        actionLink(`#/latihan/campuran/${kode.toLowerCase()}`, `Latihan campuran ${kode} · 20 soal`)));
    }
    page.append(cols);
    return page;
  }

  function topicNav(kode, activeId) {
    const tes = SKD.tes[kode];
    return h('nav', { class: 'topic-nav', 'aria-label': `Topik ${kode}` },
      h('p', { class: 'side-label' }, `${kode} · ${tes.nama}`),
      h('ol', null, tes.topik.map((t) => h('li', null, h('a', { href: `#/materi/${kode.toLowerCase()}/${t.id}`, 'aria-current': t.id === activeId ? 'page' : null }, t.judul)))));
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

  function viewTopik(kodeLower, topikId) {
    const kode = kodeLower.toUpperCase();
    const found = topikByKey.get(`${kode}/${topikId}`);
    if (!found) return viewNotFound();
    const { topik } = found;
    const tes = SKD.tes[kode];
    const pos = tes.topik.indexOf(topik);
    const nextTopik = tes.topik[pos + 1];
    const st = statsFor(topik.soal.map((s) => s.id));
    const page = h('div', { class: 'page' });
    const toc = h('ol', { class: 'toc' }, topik.materi.map((m, i) => h('li', null, h('a', { href: `#/materi/${kodeLower}/${topikId}?bagian=${i + 1}` }, m.judul))));
    toc.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      const n = new URL(a.href).hash.split('bagian=')[1];
      document.getElementById(`bagian-${n}`)?.scrollIntoView({ block: 'start' });
    });

    page.append(
      crumbs([['Materi', '#/materi'], [kode, `#/materi/${kodeLower}`], [topik.judul]]),
      h('div', { class: 'topic-grid' },
        h('aside', { class: 'topic-side' }, topicNav(kode, topik.id)),
        h('div', { class: 'topic-main' },
          pageHead(topik.judul, topik.ringkas),
          h('div', { class: 'topic-start' },
            h('a', { class: 'btn btn-primary', href: `#/latihan/${kodeLower}/${topik.id}` }, `Latihan ${topik.soal.length} soal`),
            h('p', { class: 'block-note mono' }, st.done ? `${st.done}/${st.total} dikerjakan · ${kode === 'TKP' ? `rata-rata skor ${(st.points / st.done).toFixed(1).replace('.', ',')}` : `akurasi ${pct.format(st.rate)}`}` : 'Belum dikerjakan')),
          topik.materi.length > 2 ? h('nav', { class: 'toc-wrap', 'aria-label': 'Isi materi' }, h('p', { class: 'side-label' }, 'Isi'), toc) : null,
          h('div', { class: 'prose' }, topik.materi.map((m, i) => h('section', { id: `bagian-${i + 1}`, class: 'materi-sec' }, h('h2', null, m.judul), m.blok.map(renderBlok)))),
          h('div', { class: 'topic-end' },
            h('a', { class: 'btn btn-primary', href: `#/latihan/${kodeLower}/${topik.id}` }, `Latihan ${topik.soal.length} soal topik ini`),
            nextTopik ? actionLink(`#/materi/${kodeLower}/${nextTopik.id}`, `Topik berikutnya: ${nextTopik.judul}`) : null))));
    return page;
  }

  function viewTes(kodeLower) {
    const kode = kodeLower.toUpperCase();
    const tes = SKD.tes[kode];
    if (!tes) return viewNotFound();
    location.replace(`#/materi/${kodeLower}/${tes.topik[0].id}`);
    return null;
  }

  function viewLatihanTopik(kodeLower, topikId) {
    const kode = kodeLower.toUpperCase();
    const found = topikByKey.get(`${kode}/${topikId}`);
    if (!found) return viewNotFound();
    const { topik } = found;
    return practiceRunner({
      title: `Latihan: ${topik.judul}`,
      ids: topik.soal.map((s) => s.id),
      backHref: `#/materi/${kodeLower}/${topikId}`,
      crumbsItems: [['Materi', '#/materi'], [kode, `#/materi/${kodeLower}`], [topik.judul, `#/materi/${kodeLower}/${topikId}`], ['Latihan']],
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** Ambil n soal dari satu tes, merata antar-topik (round robin acak). */
  function draw(kode, n, prefer) {
    const pools = shuffle(SKD.tes[kode].topik).map((t) => {
      const ids = shuffle(t.soal.map((s) => s.id));
      return prefer ? ids.sort((a, b) => prefer(b) - prefer(a)) : ids;
    });
    const out = [];
    while (out.length < n && pools.some((p) => p.length)) {
      for (const p of pools) if (p.length && out.length < n) out.push(p.shift());
    }
    return out;
  }

  const campuranCache = new Map();
  function viewLatihanCampuran(which) {
    const kodes = which === 'semua' ? TES : [which.toUpperCase()];
    if (!kodes.every((k) => SKD.tes[k])) return viewNotFound();
    if (!campuranCache.has(which)) {
      // Utamakan soal yang belum pernah dikerjakan.
      const unseen = (id) => (store.answers[id] ? 0 : 1);
      campuranCache.set(which, which === 'semua'
        ? shuffle(kodes.flatMap((k) => draw(k, 7, unseen)))
        : draw(kodes[0], 20, unseen));
    }
    const label = which === 'semua' ? 'Latihan campuran semua tes' : `Latihan campuran ${which.toUpperCase()}`;
    return practiceRunner({
      title: label,
      lead: 'Soal diacak merata dari semua topik, mendahulukan yang belum pernah kamu kerjakan.',
      ids: campuranCache.get(which),
      backHref: '#/materi',
      crumbsItems: [['Materi', '#/materi'], [label]],
    });
  }

  let ulangIds = null;
  function viewLatihanUlang() {
    if (!ulangIds) ulangIds = weakIds();
    return practiceRunner({
      title: 'Latih ulang soal yang salah',
      lead: 'Jawaban lama disembunyikan supaya kamu menjawab dari awal. Soal yang sudah benar keluar dari Catatan.',
      ids: ulangIds,
      backHref: '#/catatan',
      crumbsItems: [['Catatan', '#/catatan'], ['Latih ulang']],
    });
  }

  function weakIds(kodeFilter) {
    return Object.entries(store.answers)
      .filter(([id, a]) => {
        const e = soalById.get(id);
        return e && (!kodeFilter || e.kode === kodeFilter) && isWeak(e, a.s);
      })
      .sort((a, b) => b[1].at - a[1].at)
      .map(([id]) => id);
  }

  /* ---------------------------------------------------------------- tryout */

  function viewTryoutSetup() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Tryout', 'Simulasi CAT: tanpa pembahasan selama mengerjakan, waktu berjalan terus, dan nilai dihitung seperti SKD.'));

    if (store.active) {
      const a = store.active;
      const left = Math.max(0, a.endAt - Date.now());
      page.append(h('section', { class: 'resume-box' },
        h('div', null,
          h('h2', null, `${MODE_TRYOUT[a.mode].label} sedang berjalan`),
          h('p', { class: 'block-note mono' }, `${a.items.filter((x) => x.p !== null).length}/${a.items.length} terjawab · sisa ${fmtClock(left)}`)),
        h('div', { class: 'resume-actions' },
          h('a', { class: 'btn btn-primary', href: '#/tryout/jalan' }, 'Lanjutkan'),
          h('button', { type: 'button', class: 'btn btn-ghost', onclick: async () => {
            if (await confirmBox('Batalkan tryout?', 'Jawaban tryout ini akan dibuang dan tidak masuk riwayat.', 'Batalkan tryout')) {
              store.active = null;
              save();
              render();
            }
          } }, 'Batalkan'))));
    }

    const cards = h('div', { class: 'mode-grid' }, Object.entries(MODE_TRYOUT).map(([key, m]) => {
      const total = TES.reduce((a, k) => a + m.n[k], 0);
      return h('section', { class: 'mode', 'aria-labelledby': `mode-${key}` },
        h('h2', { id: `mode-${key}` }, m.label),
        h('p', { class: 'mode-big mono' }, `${total} soal · ${m.menit} menit`),
        h('dl', { class: 'mode-split' }, TES.map((k) => h('div', null, h('dt', null, k), h('dd', { class: 'mono' }, m.n[k])))),
        h('p', { class: 'mode-note' }, key === 'penuh'
          ? 'Sama dengan SKD sebenarnya. Pakai untuk tryout terjadwal di Rencana.'
          : 'Sepertiga waktu, cocok untuk pemanasan harian. Nilai ditampilkan juga dalam skala penuh.'),
        h('button', { type: 'button', class: key === 'penuh' ? 'btn btn-primary' : 'btn btn-outline', disabled: store.active ? true : null, onclick: () => startTryout(key) }, `Mulai ${m.label.toLowerCase()}`));
    }));
    page.append(cards);

    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-aturan' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-aturan' }, 'Aturan')),
      h('ul', { class: 'rules' },
        h('li', null, 'TWK dan TIU: benar 5, salah atau kosong 0. TKP: skor 1–5 sesuai kualitas sikap.'),
        h('li', null, 'Passing grade kebutuhan umum: TWK 65, TIU 80, TKP 166. Ketiganya harus terpenuhi.'),
        h('li', null, 'Soal boleh dikerjakan acak dan ditandai ragu-ragu. Waktu habis = jawaban otomatis dikumpulkan.'),
        h('li', null, 'Menutup tab tidak menghentikan waktu, sama seperti ujian sungguhan.'))));

    if (store.tryouts.length) {
      page.append(h('section', { class: 'block', 'aria-labelledby': 'h-riwayat' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-riwayat' }, 'Riwayat')),
        tryoutTable(store.tryouts.slice().reverse())));
    }
    return page;
  }

  function startTryout(mode) {
    const m = MODE_TRYOUT[mode];
    const ids = TES.filter((k) => SKD.tes[k]).flatMap((k) => draw(k, m.n[k]));
    const now = Date.now();
    store.active = { id: now.toString(36), mode, mulai: now, endAt: now + m.menit * 60000, idx: 0, items: ids.map((id) => ({ id, p: null, ragu: false })) };
    save();
    location.hash = '#/tryout/jalan';
  }

  function fmtClock(ms) {
    const s = Math.ceil(ms / 1000);
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return `${hh ? `${hh}:` : ''}${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  }

  function finishTryout() {
    const a = store.active;
    if (!a) return;
    const result = { id: a.id, mode: a.mode, mulai: a.mulai, selesai: Math.min(Date.now(), a.endAt), items: a.items };
    for (const it of a.items) if (it.p !== null) recordAnswer(it.id, it.p, 'tryout');
    store.tryouts.push(result);
    if (store.tryouts.length > 30) store.tryouts.splice(0, store.tryouts.length - 30);
    store.active = null;
    save();
    location.hash = `#/tryout/hasil/${result.id}`;
  }

  let clockTimer = 0;
  function viewTryoutRun() {
    const a = store.active;
    if (!a) {
      location.replace('#/tryout');
      return null;
    }
    if (Date.now() >= a.endAt) {
      finishTryout();
      return null;
    }
    const entries = a.items.map((it) => soalById.get(it.id));
    if (entries.some((e) => !e)) {
      // Bank soal berubah sejak tryout dimulai.
      a.items = a.items.filter((it) => soalById.has(it.id));
      save();
    }
    const page = h('div', { class: 'page runner tryout' });
    const clock = h('p', { class: 'clock mono', role: 'timer', 'aria-label': 'Sisa waktu' });
    const stage = h('div', { class: 'runner-stage' });
    const grid = h('div', { class: 'qgrid' });
    const answered = h('p', { class: 'block-note mono' });
    const prev = h('button', { type: 'button', class: 'btn btn-outline' }, icon('left'), 'Sebelumnya');
    const next = h('button', { type: 'button', class: 'btn btn-primary' }, 'Berikutnya', icon('right'));
    const ragu = h('button', { type: 'button', class: 'btn btn-ghost btn-ragu', 'aria-pressed': 'false' }, icon('flag'), 'Ragu-ragu');
    const finish = h('button', { type: 'button', class: 'btn btn-outline btn-finish' }, 'Selesai & kumpulkan');

    page.append(
      h('div', { class: 'tryout-bar' },
        h('div', null, h('h1', { class: 'page-title tryout-title', tabindex: '-1' }, MODE_TRYOUT[a.mode].label), answered),
        h('div', { class: 'tryout-bar-right' }, h('span', { class: 'clock-wrap' }, icon('clock', 18), clock), finish)),
      h('div', { class: 'runner-grid' },
        h('div', { class: 'runner-main' }, stage, h('div', { class: 'runner-nav' }, prev, ragu, next),
          h('p', { class: 'kbd-hint' }, 'Pintasan: ', h('kbd', null, 'A'), '–', h('kbd', null, 'E'), ' memilih, ', h('kbd', null, 'R'), ' ragu-ragu, ', h('kbd', null, '←'), ' ', h('kbd', null, '→'), ' pindah soal.')),
        h('aside', { class: 'runner-side', 'aria-label': 'Daftar soal tryout' },
          h('details', { class: 'grid-details', open: matchMedia('(min-width: 1000px)').matches ? true : null },
            h('summary', null, 'Daftar soal'),
            grid,
            h('ul', { class: 'legend' },
              h('li', null, h('span', { class: 'cell-swatch', 'data-state': 'answered' }), 'Terjawab'),
              h('li', null, h('span', { class: 'cell-swatch', 'data-state': 'ragu' }), 'Ragu-ragu'),
              h('li', null, h('span', { class: 'cell-swatch' }), 'Belum'))))));

    const labelFor = (i) => {
      const e = entries[i];
      const within = a.items.slice(0, i + 1).filter((it) => soalById.get(it.id)?.kode === e.kode).length;
      return `${e.kode} ${within}`;
    };

    function paintGrid() {
      const groups = TES.map((k) => ({ k, cells: [] }));
      a.items.forEach((it, i) => {
        const e = entries[i];
        const state = it.ragu ? 'ragu' : it.p !== null ? 'answered' : '';
        groups.find((g) => g.k === e.kode).cells.push(h('li', null, h('button', {
          type: 'button',
          class: 'cell',
          'data-state': state || null,
          'aria-current': i === a.idx ? 'step' : null,
          'aria-label': `Soal ${i + 1}, ${labelFor(i)}${it.ragu ? ', ragu-ragu' : it.p !== null ? ', terjawab' : ', belum dijawab'}`,
          onclick: () => go(i),
        }, String(i + 1))));
      });
      grid.replaceChildren(...groups.filter((g) => g.cells.length).map((g) => h('div', { class: 'qgrid-group' }, h('p', { class: 'side-label' }, g.k), h('ol', null, g.cells))));
      const n = a.items.filter((it) => it.p !== null).length;
      answered.textContent = `${n}/${a.items.length} terjawab · ${a.items.filter((it) => it.ragu).length} ragu-ragu`;
    }

    function paint(focus) {
      const it = a.items[a.idx];
      stage.replaceChildren(renderSoal(entries[a.idx], {
        chosen: it.p,
        reveal: false,
        numberLabel: `${String(a.idx + 1).padStart(3, '0')} · ${labelFor(a.idx)}`,
        onChoose: (i) => choose(i),
      }));
      prev.disabled = a.idx === 0;
      next.disabled = a.idx === a.items.length - 1;
      ragu.setAttribute('aria-pressed', it.ragu ? 'true' : 'false');
      paintGrid();
      if (focus) stage.querySelector('.q-stem')?.focus({ preventScroll: true });
    }

    function choose(i) {
      const it = a.items[a.idx];
      it.p = it.p === i ? null : i;
      save();
      paint(false);
      announce(it.p === null ? 'Jawaban dikosongkan.' : `Jawaban ${LETTERS[i]} dipilih.`);
    }

    function go(i) {
      if (i < 0 || i >= a.items.length) return;
      a.idx = i;
      save();
      paint(true);
      const top = page.querySelector('.runner-grid').getBoundingClientRect().top;
      if (top < 0) page.querySelector('.runner-grid').scrollIntoView({ block: 'start' });
    }

    prev.addEventListener('click', () => go(a.idx - 1));
    next.addEventListener('click', () => go(a.idx + 1));
    ragu.addEventListener('click', () => {
      a.items[a.idx].ragu = !a.items[a.idx].ragu;
      save();
      paint(false);
    });
    finish.addEventListener('click', async () => {
      const empty = a.items.filter((it) => it.p === null).length;
      const flagged = a.items.filter((it) => it.ragu).length;
      const body = [empty ? `${empty} soal belum dijawab.` : 'Semua soal sudah dijawab.', flagged ? `${flagged} soal masih ditandai ragu-ragu.` : '', 'Setelah dikumpulkan, jawaban tidak bisa diubah.'].filter(Boolean).join(' ');
      if (await confirmBox('Kumpulkan tryout?', body, 'Kumpulkan')) finishTryout();
    });

    const warned = new Set();
    function tick() {
      if (!store.active || store.active.id !== a.id) return;
      const left = a.endAt - Date.now();
      if (left <= 0) {
        announce('Waktu habis. Jawaban dikumpulkan.');
        finishTryout();
        return;
      }
      clock.textContent = fmtClock(left);
      clock.dataset.state = left < 300000 ? 'low' : '';
      for (const m of [10, 5, 1]) {
        if (left <= m * 60000 && !warned.has(m)) {
          warned.add(m);
          if (left > (m - 1) * 60000 + 1000) announce(`Sisa waktu ${m} menit.`);
        }
      }
    }
    clearInterval(clockTimer);
    clockTimer = setInterval(tick, 1000);
    tick();

    page.onKey = (e) => {
      const k = e.key.toLowerCase();
      const n = { a: 0, b: 1, c: 2, d: 3, e: 4, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 }[k];
      if (n !== undefined) { choose(n); e.preventDefault(); }
      else if (k === 'r') { ragu.click(); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(a.idx + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(a.idx - 1); e.preventDefault(); }
    };
    page.onLeave = () => clearInterval(clockTimer);

    paint(false);
    return page;
  }

  function viewTryoutHasil(id) {
    const t = store.tryouts.find((x) => x.id === id);
    if (!t) return viewNotFound();
    const r = tryoutScores(t);
    const mode = MODE_TRYOUT[t.mode];
    const mini = t.mode !== 'penuh';
    const page = h('div', { class: 'page' });
    const dur = Math.round((t.selesai - t.mulai) / 60000);
    page.append(
      crumbs([['Tryout', '#/tryout'], ['Hasil']]),
      pageHead(`Hasil ${mode?.label.toLowerCase() || 'tryout'}`, `${dateTimeFmt.format(t.mulai)} · ${dur} dari ${mode?.menit} menit · ${t.items.filter((x) => x.p !== null).length}/${t.items.length} terjawab`));

    page.append(h('section', { class: `verdict-box ${r.lulus ? 'is-ok' : 'is-bad'}` },
      h('p', { class: 'verdict-total mono' }, String(r.total), h('span', null, ' / 550')),
      h('p', { class: 'verdict-text' }, r.lulus ? 'Semua subtes di atas passing grade.' : 'Belum lolos passing grade. Fokuskan latihan pada subtes yang merah.'),
      mini ? h('p', { class: 'block-note' }, 'Tryout mini: nilai dikonversi ke skala penuh (30/35/45 soal) supaya bisa dibandingkan dengan passing grade.') : null));

    page.append(h('div', { class: 'score-rows' }, TES.map((k) => {
      const m = META[k];
      const ok = r.full[k] >= m.pg;
      return h('div', { class: 'score-row' },
        h('span', { class: 'tes-code mono' }, k),
        h('span', { class: 'score-val mono' }, String(r.full[k]), h('span', null, ` / ${m.maks}`)),
        h('span', { class: 'score-meter' }, bar(r.full[k], m.maks, m.pg)),
        h('span', { class: `status ${ok ? 'status-ok' : 'status-bad'}` }, ok ? `Lolos (PG ${m.pg})` : `Kurang ${m.pg - r.full[k]} dari PG ${m.pg}`),
        mini ? h('span', { class: 'block-note mono' }, `mentah ${r.skor[k]}/${r.n[k] * 5}`) : null);
    })));

    // Per topik
    const perTopik = new Map();
    t.items.forEach((it) => {
      const e = soalById.get(it.id);
      if (!e) return;
      const key = `${e.kode}/${e.topik.id}`;
      const cur = perTopik.get(key) || { e, n: 0, pts: 0 };
      cur.n++;
      cur.pts += scoreOf(e, it.p);
      perTopik.set(key, cur);
    });
    const topikRows = [...perTopik.values()].sort((x, y) => x.pts / x.n - y.pts / y.n);
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-pertopik' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-pertopik' }, 'Per topik'), h('p', { class: 'block-note' }, 'Diurutkan dari yang paling lemah.')),
      h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Topik'), h('th', { scope: 'col', class: 'num' }, 'Soal'), h('th', { scope: 'col', class: 'num' }, 'Capaian'), h('th', { scope: 'col' }, h('span', { class: 'visually-hidden' }, 'Aksi')))),
        h('tbody', null, topikRows.map(({ e, n, pts }) => h('tr', null,
          h('th', { scope: 'row' }, `${e.kode} · ${e.topik.judul}`),
          h('td', { class: 'num mono' }, String(n)),
          h('td', { class: 'num mono' }, pct.format(pts / (n * 5))),
          h('td', null, actionLink(`#/materi/${e.kode.toLowerCase()}/${e.topik.id}`, 'Pelajari')))))))));

    // Tinjauan soal
    const filters = [['semua', 'Semua'], ['salah', 'Salah atau skor rendah'], ['ragu', 'Ragu-ragu'], ['kosong', 'Kosong']];
    let filter = 'salah';
    const listEl = h('div', { class: 'review-list' });
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Saring tinjauan' }, filters.map(([k, label]) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': k === filter ? 'true' : 'false', dataset: { f: k },
      onclick: () => { filter = k; chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.f === k ? 'true' : 'false')); paintReview(); },
    }, label)));
    function paintReview() {
      const rows = t.items.map((it, i) => ({ it, i, e: soalById.get(it.id) })).filter(({ it, e }) => {
        if (!e) return false;
        if (filter === 'salah') return it.p !== null && isWeak(e, scoreOf(e, it.p));
        if (filter === 'ragu') return it.ragu;
        if (filter === 'kosong') return it.p === null;
        return true;
      });
      listEl.replaceChildren(...(rows.length ? rows.map(({ it, i, e }) => {
        const s = scoreOf(e, it.p);
        const status = it.p === null ? 'kosong' : e.kode === 'TKP' ? `skor ${s}` : s === 5 ? 'benar' : 'salah';
        return h('details', { class: 'review' },
          h('summary', null,
            h('span', { class: 'mono review-no' }, String(i + 1).padStart(3, '0')),
            h('span', { class: 'review-q' }, `${e.kode} · ${e.topik.judul}`),
            h('span', { class: `review-status review-${status.split(' ')[0]}` }, status)),
          renderSoal(e, { chosen: it.p, reveal: true, lockOnReveal: true, headingId: `rv-${t.id}-${i}` }));
      }) : [emptyState('Tidak ada soal di saringan ini.', 'Pilih saringan lain di atas.')]));
    }
    paintReview();
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-tinjau' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-tinjau' }, 'Tinjauan soal')),
      chips, listEl));

    page.append(h('div', { class: 'topic-end' },
      h('a', { class: 'btn btn-primary', href: '#/tryout' }, 'Tryout lagi'),
      actionLink('#/catatan', 'Buka catatan kesalahan')));
    return page;
  }

  /* ---------------------------------------------------------------- rencana */

  function viewRencana() {
    const page = h('div', { class: 'page' });
    const now = currentWeek();
    page.append(pageHead('Rencana 6 minggu', '21 Desember 2026 – 1 Februari 2027. Centang yang sudah selesai; tanda tersimpan di peramban ini.'));

    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-target' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-target' }, 'Target nilai')),
      h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
        h('thead', null, h('tr', null, ['Tes', 'Soal', 'Maks', 'Passing grade', 'Target aman', 'Target bersaing'].map((c, i) => h('th', { scope: 'col', class: i ? 'num' : null }, c)))),
        h('tbody', null, RENCANA.target.map((t) => h('tr', null, h('th', { scope: 'row', class: 'mono' }, t.tes), [t.soal, t.maks, t.pg, t.aman, `${t.bersaing}+`].map((v) => h('td', { class: 'num mono' }, String(v)))))),
        h('tfoot', null, h('tr', null, h('th', { scope: 'row' }, 'Total'), h('td', { class: 'num mono' }, '110'), h('td', { class: 'num mono' }, '550'), h('td', { class: 'num mono' }, '—'), h('td', { class: 'num mono' }, '415'), h('td', { class: 'num mono' }, '455+'))))),
      h('p', { class: 'block-note' }, 'Lolos passing grade belum cukup: peserta SKB paling banyak 3 × kebutuhan formasi, diambil dari peringkat tertinggi. Target bersaing adalah perkiraan, bukan angka resmi.')));

    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-minggu' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-minggu' }, 'Jadwal mingguan')),
      h('ol', { class: 'weeks' }, RENCANA.minggu.map((w) => {
        const done = w.item.filter((it) => store.plan[it.id]).length;
        const isNow = now && now.no === w.no;
        return h('li', { class: 'week', 'aria-current': isNow ? 'date' : null },
          h('div', { class: 'week-head' },
            h('p', { class: 'week-no mono' }, `M${w.no}`),
            h('div', null,
              h('h3', null, w.fokus, isNow ? h('span', { class: 'now-chip' }, 'Minggu ini') : null),
              h('p', { class: 'block-note mono' }, `${shortRange(w.mulai, w.selesai)} · ${done}/${w.item.length} selesai`))),
          h('p', { class: 'week-sum' }, w.ringkas),
          planList(w));
      }))));

    page.append(h('div', { class: 'two-col' },
      h('section', { class: 'block', 'aria-labelledby': 'h-harian' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-harian' }, 'Pola harian ±3 jam')),
        h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
          h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Blok'), h('th', { scope: 'col', class: 'num' }, 'Menit'), h('th', { scope: 'col' }, 'Isi'))),
          h('tbody', null, RENCANA.harian.map((d) => h('tr', null, h('th', { scope: 'row' }, d.blok), h('td', { class: 'num mono' }, String(d.menit)), h('td', null, d.isi))))))),
      h('section', { class: 'block', 'aria-labelledby': 'h-strategi' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-strategi' }, 'Strategi saat ujian')),
        h('ol', { class: 'rules' }, RENCANA.strategi.map((s) => h('li', null, s))))));

    page.append(h('div', { class: 'two-col' },
      h('section', { class: 'block', 'aria-labelledby': 'h-patokan' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-patokan' }, 'Patokan kemajuan')),
        h('dl', { class: 'ladder' }, RENCANA.patokan.map((p) => h('div', null, h('dt', null, p.setelah), h('dd', null, p.target))))),
      h('section', { class: 'block', 'aria-labelledby': 'h-tanggal' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-tanggal' }, 'Tanggal penting')),
        h('dl', { class: 'ladder' }, RENCANA.tanggal.map((p) => h('div', null, h('dt', { class: 'mono' }, p.tgl), h('dd', null, p.isi)))))));
    return page;
  }

  /* ---------------------------------------------------------------- catatan */

  function viewCatatan() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Catatan kesalahan', 'Terkumpul otomatis dari latihan dan tryout: soal TWK/TIU yang salah dan soal TKP berskor 3 ke bawah. Soal keluar dari daftar begitu kamu menjawabnya dengan benar.'));
    const all = weakIds();
    const counts = Object.fromEntries(TES.map((k) => [k, weakIds(k).length]));

    page.append(h('div', { class: 'catatan-top' },
      h('dl', { class: 'mini-stats wide' },
        h('div', null, h('dt', null, 'Total'), h('dd', { class: 'mono' }, String(all.length))),
        TES.map((k) => h('div', null, h('dt', null, k), h('dd', { class: 'mono' }, String(counts[k]))))),
      all.length ? h('a', { class: 'btn btn-primary', href: '#/latihan/ulang', onclick: () => { ulangIds = null; } }, `Latih ulang ${all.length} soal`) : null));

    if (!all.length) {
      const answered = Object.keys(store.answers).length;
      page.append(emptyState(answered ? 'Bersih. Tidak ada soal yang perlu diulang.' : 'Catatan masih kosong.',
        answered ? 'Semua soal yang pernah kamu kerjakan sudah benar atau berskor tinggi.' : 'Kerjakan latihan atau tryout; soal yang salah akan muncul di sini beserta pembahasannya.',
        h('a', { class: 'btn btn-outline', href: '#/materi' }, 'Mulai latihan')));
    } else {
      const groups = new Map();
      for (const id of all) {
        const e = soalById.get(id);
        const key = `${e.kode}/${e.topik.id}`;
        if (!groups.has(key)) groups.set(key, { e, ids: [] });
        groups.get(key).ids.push(id);
      }
      page.append(h('div', { class: 'catatan-list' }, [...groups.values()].map(({ e, ids }) => h('section', { class: 'catatan-group', 'aria-label': `${e.kode} ${e.topik.judul}` },
        h('div', { class: 'block-head' },
          h('h2', null, h('span', { class: 'mono tes-code' }, e.kode), ' ', e.topik.judul),
          actionLink(`#/materi/${e.kode.toLowerCase()}/${e.topik.id}`, 'Baca materi')),
        ids.map((id) => {
          const entry = soalById.get(id);
          const a = store.answers[id];
          return h('details', { class: 'review' },
            h('summary', null,
              h('span', { class: 'review-q' }, rich(entry.soal.tanya.split('\n')[0].slice(0, 140) + (entry.soal.tanya.length > 140 ? '…' : ''))),
              h('span', { class: 'review-status review-salah mono' }, entry.kode === 'TKP' ? `skor ${a.s}` : `jawab ${LETTERS[a.p]}`),
              h('span', { class: 'block-note mono' }, dateFmt.format(a.at))),
            renderSoal(entry, { chosen: a.p, reveal: true, lockOnReveal: true, headingId: `ct-${id}` }));
        })))));
    }

    page.append(h('section', { class: 'block danger-zone', 'aria-labelledby': 'h-reset' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-reset' }, 'Atur ulang progres')),
      h('p', { class: 'block-lead' }, `Menghapus ${Object.keys(store.answers).length} jawaban latihan, ${store.tryouts.length} riwayat tryout, dan centang rencana dari peramban ini.`),
      h('button', { type: 'button', class: 'btn btn-outline btn-danger', onclick: async () => {
        if (await confirmBox('Hapus semua progres?', 'Jawaban latihan, riwayat tryout, dan centang rencana akan hilang permanen dari peramban ini.', 'Hapus semua')) {
          store.answers = {};
          store.tryouts = [];
          store.plan = {};
          store.active = null;
          save();
          announce('Semua progres dihapus.');
          render();
        }
      } }, 'Hapus semua progres')));
    return page;
  }

  function viewNotFound() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Halaman tidak ditemukan', 'Tautan ini tidak cocok dengan materi atau tryout mana pun.'), actionLink('#/', 'Kembali ke beranda'));
    return page;
  }

  /* ---------------------------------------------------------------- router */

  const ROUTES = [
    [/^\/?$/, viewBeranda, 'beranda', 'Beranda'],
    [/^\/materi$/, viewMateri, 'materi', 'Materi'],
    [/^\/materi\/(twk|tiu|tkp)$/, viewTes, 'materi', 'Materi'],
    [/^\/materi\/(twk|tiu|tkp)\/([a-z0-9-]+)$/, viewTopik, 'materi', null],
    [/^\/latihan\/(twk|tiu|tkp)\/([a-z0-9-]+)$/, viewLatihanTopik, 'materi', null],
    [/^\/latihan\/campuran\/(twk|tiu|tkp|semua)$/, viewLatihanCampuran, 'materi', 'Latihan campuran'],
    [/^\/latihan\/ulang$/, viewLatihanUlang, 'catatan', 'Latih ulang'],
    [/^\/tryout$/, viewTryoutSetup, 'tryout', 'Tryout'],
    [/^\/tryout\/jalan$/, viewTryoutRun, 'tryout', 'Tryout berjalan'],
    [/^\/tryout\/hasil\/([a-z0-9]+)$/, viewTryoutHasil, 'tryout', 'Hasil tryout'],
    [/^\/rencana$/, viewRencana, 'rencana', 'Rencana'],
    [/^\/catatan$/, viewCatatan, 'catatan', 'Catatan'],
  ];

  let currentView = null;
  let lastPath = null;
  function render() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const path = raw.split('?')[0];
    let match = null;
    for (const [re, fn, nav, title] of ROUTES) {
      const m = path.match(re);
      if (m) { match = { fn, args: m.slice(1), nav, title }; break; }
    }
    if (!match) match = { fn: viewNotFound, args: [], nav: null, title: 'Tidak ditemukan' };

    currentView?.onLeave?.();
    if (path !== '/latihan/ulang') ulangIds = null;
    if (!path.startsWith('/latihan/campuran')) campuranCache.clear();
    const view = match.fn(...match.args);
    if (!view) return; // view melakukan redirect
    currentView = view;

    const wrap = h('div', { class: 'wrap' }, view);
    app.replaceChildren(wrap);
    document.querySelectorAll('.site-nav a[data-nav]').forEach((a) => {
      if (a.dataset.nav === match.nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const h1 = view.querySelector('h1');
    document.title = `${match.title || h1?.textContent || 'Belajar'} · Belajar SKD CPNS 2026`;
    if (lastPath !== null && lastPath !== path) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      h1?.focus({ preventScroll: true });
    }
    lastPath = path;
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('keydown', (e) => {
    if (!currentView?.onKey || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (confirmDialog.open) return;
    currentView.onKey(e);
  });
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE_KEY) return;
    try {
      Object.assign(store, JSON.parse(e.newValue || '{}'));
    } catch { /* abaikan */ }
  });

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

  if (!TES.some((k) => SKD.tes[k])) {
    app.replaceChildren(h('div', { class: 'wrap page' }, pageHead('Bank soal belum termuat', 'File data materi tidak ditemukan.')));
    return;
  }
  render();
})();
