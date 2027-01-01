// Jalur TOEFL ITP dan LPDP: materi, latihan, tryout per bagian berwaktu, peta belajar, esai, wawancara.
(() => {
  'use strict';

  const {
    nf, pct, dateFmt, dateTimeFmt, LETTERS, LEVEL,
    h, rich, icon, announce, confirmBox, confirmDialog, bar, pageHead, crumbs, actionLink, emptyState, renderBlok, shuffle, fmtClock, createStore, seenRank, REVIEW_NOTE, nextReview, reviewDue, scheduleSection, download, backupSection,
  } = window.BelajarCore;

  /* ---------------------------------------------------------------- config */

  const TRACKS = {
    toefl: {
      nama: 'TOEFL ITP',
      brand: 'TOEFL ITP',
      brandSub: '· Persiapan',
      storeKey: 'toefl-belajar-v1',
      opsi: 4,
      bagian: [
        { kode: 'LIS', nama: 'Listening Comprehension', pendek: 'Listening', soal: 50, menit: 35, skala: [31, 68] },
        { kode: 'STR', nama: 'Structure & Written Expression', pendek: 'Structure', soal: 40, menit: 25, skala: [31, 68] },
        { kode: 'RDG', nama: 'Reading Comprehension', pendek: 'Reading', soal: 50, menit: 55, skala: [31, 67] },
      ],
      petaUrut: ['STR', 'LIS', 'RDG'],
      mini: { LIS: [12, 8], STR: [10, 6], RDG: [10, 12] },
      target: 500,
      files: [
        'toefl-str-structure.js', 'toefl-str-written.js', 'toefl-lis.js', 'toefl-rdg.js',
        'toefl-paket-str.js', 'toefl-paket-lis-1.js', 'toefl-paket-lis-2.js', 'toefl-paket-rdg-1.js', 'toefl-paket-rdg-2.js',
      ],
      lain: { href: '/lpdp', label: 'LPDP' },
    },
    lpdp: {
      nama: 'LPDP',
      brand: 'LPDP',
      brandSub: '· Persiapan beasiswa',
      storeKey: 'lpdp-belajar-v1',
      opsi: 5,
      bagian: [
        { kode: 'VER', nama: 'Penalaran Verbal', pendek: 'Verbal', soal: 23, menit: 30 },
        { kode: 'KUA', nama: 'Penalaran Kuantitatif', pendek: 'Kuantitatif', soal: 25, menit: 40 },
        { kode: 'PM', nama: 'Pemecahan Masalah', pendek: 'Pemecahan masalah', soal: 12, menit: 20 },
      ],
      petaUrut: ['VER', 'KUA', 'PM'],
      mini: { VER: [8, 10], KUA: [8, 13], PM: [4, 7] },
      target: 0.7,
      files: [
        'lpdp-ver.js', 'lpdp-kua.js', 'lpdp-pm.js', 'lpdp-paket-ver-pm.js', 'lpdp-paket-kua.js',
        'lpdp-esai.js', 'lpdp-wawancara.js', 'lpdp-dokumen.js',
      ],
      lain: { href: '/toefl', label: 'TOEFL' },
    },
  };
  const TRACK = document.documentElement.dataset.track;
  const T = TRACKS[TRACK];
  const BAGIAN = Object.fromEntries(T.bagian.map((b) => [b.kode, b]));
  const KODES = T.bagian.map((b) => b.kode);
  const isToefl = TRACK === 'toefl';

  // Tabel konversi perkiraan TOEFL ITP (jumlah benar → skor bagian). Bukan tabel resmi ETS.
  const KONVERSI = {
    LIS: [[0, 31], [10, 35], [20, 45], [30, 51], [40, 57], [45, 62], [50, 68]],
    STR: [[0, 31], [10, 38], [20, 46], [30, 53], [35, 58], [40, 68]],
    RDG: [[0, 31], [10, 35], [20, 43], [30, 50], [40, 56], [45, 60], [50, 67]],
  };
  function skala(kode, benar) {
    const pts = KONVERSI[kode];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      if (benar <= x1) return Math.round(y0 + ((benar - x0) / (x1 - x0)) * (y1 - y0));
    }
    return pts[pts.length - 1][1];
  }
  const totalToefl = (skor) => Math.round((KODES.reduce((a, k) => a + skor[k], 0) * 10) / 3);

  /* ---------------------------------------------------------------- data registry */

  const DATA = { topik: Object.fromEntries(KODES.map((k) => [k, []])), paket: { 1: {}, 2: {} }, konten: {} };
  window.BELAJAR_TOPIK = (track, kode, list) => { if (track === TRACK && DATA.topik[kode]) DATA.topik[kode].push(...list); };
  window.BELAJAR_PAKET = (track, no, kode, data) => { if (track === TRACK && DATA.paket[no]) DATA.paket[no][kode] = data; };
  window.BELAJAR_KONTEN = (track, key, value) => { if (track === TRACK) DATA.konten[key] = value; };

  function loadFiles() {
    return Promise.all(T.files.map((f) => new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = `belajar/data/${f}`;
      s.async = false;
      s.onload = () => resolve(true);
      s.onerror = () => { console.warn(`Data belum tersedia: ${f}`); resolve(false); };
      document.body.append(s);
    })));
  }

  const soalById = new Map(); // id -> { kode, topik|null, paket|null, soal, stim|null }
  const topikByKey = new Map();
  function buildIndex() {
    for (const kode of KODES) {
      for (const topik of DATA.topik[kode]) {
        topikByKey.set(`${kode}/${topik.id}`, { kode, topik });
        const stims = new Map((topik.stimulus || []).map((s) => [s.id, s]));
        for (const soal of topik.soal) soalById.set(soal.id, { kode, topik, paket: null, soal, stim: stims.get(soal.stimulus) || null });
      }
    }
    for (const no of [1, 2]) {
      for (const kode of KODES) {
        const p = DATA.paket[no][kode];
        if (!p) continue;
        const stims = new Map((p.stimulus || []).map((s) => [s.id, s]));
        for (const soal of p.soal) soalById.set(soal.id, { kode, topik: null, paket: no, soal, stim: stims.get(soal.stimulus) || null });
      }
    }
  }
  const topikIds = (kode) => DATA.topik[kode].flatMap((t) => t.soal.map((s) => s.id));
  const paketIds = (no, kode) => (DATA.paket[no][kode]?.soal || []).map((s) => s.id);
  const hasPaket = (no) => KODES.every((k) => DATA.paket[no][k]?.soal?.length);

  /* ---------------------------------------------------------------- store */

  const { data: store, save } = createStore(T.storeKey, {
    answers: {}, tryouts: [], active: null, peta: {}, baca: {}, cek: {}, esai: {}, wawancara: {}, bidang: null,
  }, () => currentView?.onSync?.());

  /**
   * Hasil jawaban pertama; undefined bila tidak diketahui: soal sudah diulang sebelum hasil ini
   * dicatat, atau pertama kali muncul kosong di tryout sehingga kuncinya mungkin sudah terlihat.
   */
  const firstOk = (a) => a.ok1 ?? (a.n === 1 ? a.ok : undefined);

  function recordAnswer(id, p, src) {
    const e = soalById.get(id);
    if (!e || p === null || p === undefined) return;
    const prev = store.answers[id];
    const ok = p === e.soal.kunci;
    const u = nextReview(prev, !!prev && !prev.ok, !ok);
    store.answers[id] = { p, ok, ok1: prev ? firstOk(prev) : ok, n: (prev?.n || 0) + 1, at: Date.now(), src, u };
  }

  /** Soal tryout yang dikosongkan: masuk Catatan, tetapi tidak dihitung sebagai dikerjakan. */
  function recordBlank(id) {
    if (!soalById.has(id)) return;
    const prev = store.answers[id];
    store.answers[id] = prev ? { ...prev, u: { n: 0, due: 0 } } : { p: null, ok: false, n: 0, at: Date.now(), src: 'tryout' };
  }

  const answeredCount = () => Object.entries(store.answers).filter(([id, a]) => a.p !== null && soalById.has(id)).length;

  function statsFor(ids) {
    let done = 0;
    let benar = 0;
    let firstN = 0;
    let firstBenar = 0;
    for (const id of ids) {
      const a = store.answers[id];
      if (!a || a.p === null || !soalById.has(id)) continue;
      done++;
      if (a.ok) benar++;
      const first = firstOk(a);
      if (first === undefined) continue;
      firstN++;
      if (first) firstBenar++;
    }
    return { total: ids.length, done, benar, rate: done ? benar / done : null, firstRate: firstN ? firstBenar / firstN : null };
  }

  /* ---------------------------------------------------------------- chrome */

  const app = document.getElementById('app');
  const NAV = [
    ['#/', 'beranda', 'Beranda'],
    ['#/peta', 'peta', 'Peta belajar'],
    ['#/materi', 'materi', 'Materi'],
    ['#/tryout', 'tryout', 'Tryout'],
    ['#/catatan', 'catatan', 'Catatan'],
    ...(isToefl ? [] : [['#/esai', 'esai', 'Esai'], ['#/wawancara', 'wawancara', 'Wawancara'], ['#/dokumen', 'dokumen', 'Dokumen']]),
  ];
  function setupChrome() {
    const brand = document.querySelector('.brand');
    brand.replaceChildren(
      h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')),
      h('span', null, T.brand),
      h('span', { class: 'brand-sub' }, T.brandSub));
    document.querySelector('.site-nav').replaceChildren(
      ...NAV.map(([href, key, label]) => h('a', { href, dataset: { nav: key } }, label)),
      h('a', { href: T.lain.href, class: 'nav-switch' }, T.lain.label, icon('arrow', 13)));
    const col = document.querySelector('.colophon-grid');
    col.replaceChildren(
      h('div', null,
        h('p', { class: 'colophon-title' }, `Persiapan ${T.nama}`),
        h('p', null, 'Ruang latihan pribadi. Progres tersimpan di peramban ini saja. Bukan situs resmi ', isToefl ? 'ETS atau ITC.' : 'LPDP.')),
      h('div', null,
        h('p', { class: 'colophon-label' }, isToefl ? 'Format TOEFL ITP' : 'Seleksi Bakat Skolastik'),
        h('p', null, isToefl
          ? '140 soal · 115 menit · skor 310–677. Syarat LPDP S2 dalam negeri: ITP ≥ 500, berlaku 2 tahun.'
          : '60 soal · 90 menit: Verbal 23 (30 menit), Kuantitatif 25 (40 menit), Pemecahan Masalah 12 (20 menit).')),
      h('div', null,
        h('p', { class: 'colophon-label' }, 'Tautan resmi'),
        h('ul', { class: 'colophon-links' },
          isToefl
            ? [h('li', null, h('a', { href: 'https://www.ets.org/toefl/itp.html', target: '_blank', rel: 'noopener noreferrer' }, 'TOEFL ITP (ETS)')),
              h('li', null, h('a', { href: 'https://www.itc-indonesia.com/', target: '_blank', rel: 'noopener noreferrer' }, 'ITC Indonesia'))]
            : [h('li', null, h('a', { href: 'https://lpdp.kemenkeu.go.id/', target: '_blank', rel: 'noopener noreferrer' }, 'LPDP Kemenkeu')),
              h('li', null, h('a', { href: 'https://beasiswalpdp-terintegrasi.kemenkeu.go.id/', target: '_blank', rel: 'noopener noreferrer' }, 'Pendaftaran LPDP'))],
          h('li', null, h('a', { href: T.lain.href }, `Persiapan ${T.lain.label}`)))));
    document.querySelector('.colophon-bottom p').textContent = isToefl
      ? 'Semua soal disusun sendiri untuk latihan, bukan soal resmi ETS. Tabel konversi skor adalah perkiraan.'
      : 'Soal latihan disusun sendiri, bukan bocoran soal LPDP. Aturan dan jadwal resmi mengikuti pengumuman LPDP.';
  }

  /* ---------------------------------------------------------------- soal renderer */

  /** Batang soal: [[segmen]] → garis bawah berlabel, ____ → kotak isian, sisanya rich(). */
  function stemNode(text) {
    const frag = document.createDocumentFragment();
    let n = 0;
    String(text).split(/(\[\[.+?\]\]|_{4,})/).forEach((part) => {
      const seg = part.match(/^\[\[(.+)\]\]$/);
      if (seg) {
        frag.append(h('span', { class: 'we-seg' }, h('span', { class: 'we-text' }, seg[1]), h('span', { class: 'we-label', 'aria-hidden': 'true' }, LETTERS[n])));
        n++;
      } else if (/^_{4,}$/.test(part)) frag.append(h('span', { class: 'blank', 'aria-label': 'bagian rumpang' }, ' '));
      else if (part) frag.append(rich(part));
    });
    return frag;
  }

  const audioSrc = (stim) => `belajar/audio/${stim.id}.mp3`;
  const SPEAKER = { M: 'Pria', W: 'Wanita', M2: 'Pria 2', W2: 'Wanita 2', N: 'Narator' };
  function transcript(stim, open) {
    return h('details', { class: 'transcript', open: open ? true : null },
      h('summary', null, 'Transkrip audio'),
      h('dl', null, stim.skrip.map((l) => h('div', { class: 'tr-line', dataset: { s: l.s } }, h('dt', null, SPEAKER[l.s] || l.s), h('dd', null, l.t)))));
  }

  function passage(stim) {
    return h('section', { class: 'stim stim-bacaan', 'aria-label': 'Bacaan' },
      stim.judul ? h('h3', { class: 'stim-title' }, stim.judul) : null,
      stim.teks.map((t, i) => h('p', null, h('span', { class: 'para-no mono', 'aria-hidden': 'true' }, String(i + 1)), rich(t))));
  }

  /**
   * opts: { chosen, reveal, onChoose, numberLabel, headingId, lockOnReveal, audio, ujian }
   * ujian: sembunyikan topik dan tingkat kesulitan, seperti tes sebenarnya
   * audio: 'bebas' (controls, latihan) | { once: true, played, onPlay } (tryout) | null
   */
  function renderSoal(entry, opts) {
    const { soal, kode, topik, paket, stim } = entry;
    const { chosen = null, reveal = false, onChoose, numberLabel, headingId = `q-${soal.id}` } = opts;
    const b = BAGIAN[kode];
    const head = h('div', { class: 'q-meta' },
      numberLabel ? h('span', { class: 'q-no' }, numberLabel) : null,
      opts.ujian ? null : [
        h('span', null, `${b.pendek} · ${topik ? topik.judul : `Paket ${paket}`}`),
        h('span', { class: `q-level q-level-${soal.level}` }, LEVEL[soal.level] || soal.level),
      ]);

    let stimEl = null;
    if (stim?.jenis === 'bacaan') stimEl = passage(stim);
    else if (stim?.jenis === 'audio') stimEl = audioBlock(stim, opts.audio, reveal);

    const stem = h('div', { class: 'q-stem', id: headingId, tabindex: '-1' }, stemNode(soal.tanya));
    const list = h('div', { class: 'q-options', role: 'group', 'aria-labelledby': headingId });
    soal.opsi.forEach((o, i) => {
      let state = '';
      if (reveal) {
        if (i === soal.kunci) state = 'correct';
        else if (i === chosen) state = 'wrong';
      } else if (i === chosen) state = 'selected';
      const mark = reveal && (state === 'correct' || state === 'wrong')
        ? h('span', { class: 'opt-mark' }, icon(state === 'correct' ? 'check' : 'x', 16), h('span', { class: 'visually-hidden' }, state === 'correct' ? 'Jawaban benar' : 'Jawabanmu'))
        : null;
      list.append(h('button', {
        type: 'button',
        class: 'opt',
        'data-state': state || null,
        'aria-pressed': i === chosen ? 'true' : 'false',
        disabled: reveal && opts.lockOnReveal ? true : null,
        dataset: { index: String(i) },
        onclick: onChoose ? () => onChoose(i) : null,
      }, h('span', { class: 'opt-letter', 'aria-hidden': 'true' }, LETTERS[i]), h('span', { class: 'visually-hidden' }, `Opsi ${LETTERS[i]}: `), h('span', { class: 'opt-text' }, o), mark));
    });

    const qBody = h('div', { class: 'q-body' }, stem, list);
    const root = h('article', { class: `q${stim?.jenis === 'bacaan' ? ' q-with-bacaan' : ''}`, dataset: { kode } },
      head, stim?.jenis === 'bacaan' ? h('div', { class: 'q-split' }, stimEl, qBody) : [stimEl, qBody]);

    if (reveal) {
      let verdict;
      if (chosen === null || chosen === undefined) verdict = h('p', { class: 'verdict verdict-empty' }, `Tidak dijawab · jawaban benar ${LETTERS[soal.kunci]}`);
      else {
        const ok = chosen === soal.kunci;
        verdict = h('p', { class: `verdict ${ok ? 'verdict-ok' : 'verdict-bad'}` }, icon(ok ? 'check' : 'x', 18), ok ? ' Benar' : ` Kurang tepat · jawaban benar ${LETTERS[soal.kunci]}`);
      }
      root.append(h('section', { class: 'bahas', 'aria-label': 'Pembahasan' },
        verdict,
        h('h3', { class: 'bahas-title' }, 'Cara menjawab'),
        h('ol', { class: 'bahas-steps' }, soal.bahas.map((x) => h('li', null, rich(x)))),
        soal.trik ? h('p', { class: 'callout callout-tip' }, icon('bulb', 16), h('span', null, h('strong', null, 'Trik cepat. '), rich(soal.trik))) : null,
        soal.arti?.length ? h('div', { class: 'arti' }, h('p', { class: 'side-label' }, 'Kosakata'),
          h('dl', null, soal.arti.map(([w, m]) => h('div', null, h('dt', null, w), h('dd', null, m))))) : null));
    }
    return root;
  }

  // Satu pemutar untuk mode tryout: audio boleh diputar sekali, tetap berbunyi saat pindah soal dalam grup yang sama.
  const player = { audio: null, stimId: null };
  function stopPlayer() {
    if (player.audio) { player.audio.pause(); player.audio = null; player.stimId = null; }
  }

  function audioBlock(stim, mode, reveal) {
    const wrap = h('section', { class: 'stim stim-audio', 'aria-label': 'Audio' });
    const missing = () => {
      wrap.querySelector('.audio-missing')?.remove();
      wrap.append(h('p', { class: 'callout callout-warn audio-missing' }, icon('alert', 16), h('span', null, 'File audio belum tersedia. Baca transkrip sebagai gantinya.')));
      if (!wrap.querySelector('.transcript')) wrap.append(transcript(stim, true));
    };
    if (mode && mode.once) {
      const status = h('span', { class: 'audio-status mono' });
      const btn = h('button', { type: 'button', class: 'btn btn-outline btn-audio' }, icon('play', 16), 'Putar audio');
      const paintBtn = (state) => {
        btn.disabled = state !== 'siap';
        status.textContent = { siap: 'Audio hanya bisa diputar sekali.', main: 'Sedang diputar…', selesai: 'Audio sudah diputar.' }[state];
      };
      const playing = player.stimId === stim.id && player.audio && !player.audio.ended;
      paintBtn(playing ? 'main' : mode.played ? 'selesai' : 'siap');
      if (playing) player.audio.addEventListener('ended', () => paintBtn('selesai'), { once: true });
      btn.addEventListener('click', () => {
        stopPlayer();
        const audio = new Audio(audioSrc(stim));
        player.audio = audio;
        player.stimId = stim.id;
        mode.onPlay();
        paintBtn('main');
        audio.addEventListener('ended', () => paintBtn('selesai'), { once: true });
        audio.addEventListener('error', () => { paintBtn('selesai'); missing(); }, { once: true });
        audio.play().catch(() => { paintBtn('selesai'); missing(); });
      });
      wrap.append(h('div', { class: 'audio-row' }, icon('headphones', 18), btn, status));
    } else {
      const audio = h('audio', { controls: true, preload: 'none', src: audioSrc(stim) });
      audio.addEventListener('error', missing, { once: true });
      wrap.append(h('div', { class: 'audio-row' }, icon('headphones', 18), audio));
    }
    if (reveal) wrap.append(transcript(stim, false));
    return wrap;
  }

  /* ---------------------------------------------------------------- practice runner */

  /** fresh: mulai tanpa memperlihatkan jawaban dari sesi lama. */
  function practiceRunner({ title, ids, crumbsItems, backHref, lead, fresh = false }) {
    const container = h('div', { class: 'page runner' });
    const entries = ids.map((id) => soalById.get(id)).filter(Boolean);
    if (!entries.length) {
      container.append(crumbs(crumbsItems), pageHead(title), emptyState('Belum ada soal di sini.', 'Bank soal untuk bagian ini belum tersedia.', actionLink(backHref, 'Kembali')));
      return container;
    }
    const session = new Map(fresh ? entries.map((e) => [e.soal.id, null]) : []);
    const answerOf = (e) => (session.has(e.soal.id) ? session.get(e.soal.id) : store.answers[e.soal.id]?.p ?? null);
    // Tanpa nomor di alamat: lanjut dari soal pertama yang belum dijawab.
    const no = Number(new URLSearchParams(location.hash.split('?')[1] || '').get('no'));
    let idx = no ? Math.min(entries.length, Math.max(1, no)) - 1 : Math.max(0, entries.findIndex((e) => answerOf(e) === null));

    const progressText = h('p', { class: 'runner-progress mono' });
    const dots = h('ol', { class: 'dots', 'aria-label': 'Daftar soal' });
    const stage = h('div', { class: 'runner-stage' });
    const prev = h('button', { type: 'button', class: 'btn btn-outline' }, icon('left'), 'Sebelumnya');
    const next = h('button', { type: 'button', class: 'btn btn-primary' }, 'Berikutnya', icon('right'));
    const retry = h('button', { type: 'button', class: 'btn btn-ghost' }, icon('rotate'), 'Ulangi soal');
    const side = h('div', { class: 'side-score' });
    const lastKey = LETTERS[T.opsi - 1];

    container.append(
      crumbs(crumbsItems),
      pageHead(title, lead, progressText),
      h('div', { class: 'runner-grid' },
        h('div', { class: 'runner-main' }, stage,
          h('div', { class: 'runner-nav' }, prev, retry, next),
          h('p', { class: 'kbd-hint' }, 'Pintasan: ', h('kbd', null, 'A'), '–', h('kbd', null, lastKey), ' memilih, ', h('kbd', null, '←'), ' ', h('kbd', null, '→'), ' pindah soal.')),
        h('aside', { class: 'runner-side', 'aria-label': 'Navigasi soal' }, h('p', { class: 'side-label' }, 'Soal'), dots, side)));

    function paintDots() {
      dots.replaceChildren(...entries.map((e, i) => {
        const p = answerOf(e);
        const state = p === null ? 'todo' : p === e.soal.kunci ? 'ok' : 'bad';
        return h('li', null, h('button', {
          type: 'button', class: 'dot', 'data-state': state, 'aria-current': i === idx ? 'step' : null,
          'aria-label': `Soal ${i + 1}${state === 'ok' ? ', benar' : state === 'bad' ? ', perlu diulang' : ', belum dijawab'}`,
          onclick: () => go(i),
        }, String(i + 1)));
      }));
      const done = entries.filter((e) => answerOf(e) !== null);
      const benar = done.filter((e) => answerOf(e) === e.soal.kunci).length;
      side.replaceChildren(h('p', { class: 'side-label' }, 'Ringkasan'),
        h('dl', { class: 'mini-stats' },
          h('div', null, h('dt', null, 'Dikerjakan'), h('dd', { class: 'mono' }, `${done.length}/${entries.length}`)),
          h('div', null, h('dt', null, 'Akurasi'), h('dd', { class: 'mono' }, done.length ? pct.format(benar / done.length) : '—'))));
    }

    function paint(focusStem) {
      const entry = entries[idx];
      const chosen = answerOf(entry);
      progressText.textContent = `Soal ${idx + 1} dari ${entries.length}`;
      stage.replaceChildren(renderSoal(entry, { chosen, reveal: chosen !== null, lockOnReveal: true, numberLabel: String(idx + 1).padStart(2, '0'), onChoose: choose, audio: 'bebas' }));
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
      announce(i === entry.soal.kunci ? 'Benar.' : `Kurang tepat. Jawaban benar ${LETTERS[entry.soal.kunci]}.`);
      stage.querySelector('.bahas')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }

    function go(i) {
      if (i < 0 || i >= entries.length) return;
      idx = i;
      paint(true);
      const grid = container.querySelector('.runner-grid');
      if (grid.getBoundingClientRect().top < 0) grid.scrollIntoView({ block: 'start' });
    }

    prev.addEventListener('click', () => go(idx - 1));
    next.addEventListener('click', () => go(idx + 1));
    retry.addEventListener('click', () => { session.set(entries[idx].soal.id, null); paint(true); });

    container.onKey = (e) => {
      const n = 'abcde'.slice(0, T.opsi).indexOf(e.key.toLowerCase());
      if (n >= 0 && answerOf(entries[idx]) === null) { choose(n); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
    };
    paint(false);
    return container;
  }

  /* ---------------------------------------------------------------- peta belajar */

  const lastTryout = (pred) => store.tryouts.filter(pred).slice(-1)[0] || null;

  function modules() {
    const list = [];
    const tryoutModule = (no, judul, ringkas) => ({
      id: `tryout-paket-${no}`,
      judul,
      ringkas,
      jenis: 'Tryout',
      href: '#/tryout',
      status: () => {
        const t = lastTryout((x) => x.mode === `paket-${no}`);
        return { done: !!t, teks: t ? `Selesai ${dateFmt.format(t.selesai)}` : 'Belum' };
      },
    });
    if (!isToefl) {
      list.push({
        id: 'pahami-seleksi', judul: 'Pahami alur seleksi dan dokumen', ringkas: 'Tahapan Administrasi → SBS → Substansi, syarat, dan dokumen yang perlu disiapkan.',
        jenis: 'Bacaan', href: '#/dokumen',
        status: () => {
          const docs = DATA.konten.dokumen?.dokumen || [];
          const n = docs.filter((d) => store.cek[`dok-${d.id}`]).length;
          return { done: false, teks: docs.length ? `${n}/${docs.length} dokumen siap` : '' };
        },
      });
    }
    list.push(tryoutModule(1, 'Tryout diagnostik (Paket 1)', isToefl
      ? 'Kerjakan 140 soal tanpa persiapan untuk tahu posisi awal per bagian.'
      : 'Kerjakan 60 soal tanpa persiapan untuk tahu posisi awal per bagian.'));
    for (const kode of T.petaUrut) {
      for (const topik of DATA.topik[kode]) {
        const ids = topik.soal.map((s) => s.id);
        list.push({
          id: `topik-${kode}-${topik.id}`, judul: topik.judul, ringkas: topik.ringkas, jenis: BAGIAN[kode].pendek,
          href: `#/materi/${kode.toLowerCase()}/${topik.id}`,
          status: () => {
            const st = statsFor(ids);
            const baca = !!store.baca[`${kode}/${topik.id}`];
            return { done: baca && st.done === st.total, teks: `${baca ? 'Materi dibaca' : 'Materi belum dibaca'} · latihan ${st.done}/${st.total}` };
          },
        });
      }
    }
    list.push(tryoutModule(2, 'Ukur kemajuan (Paket 2)', 'Tryout penuh dengan soal yang belum pernah kamu lihat. Bandingkan dengan Paket 1.'));
    if (!isToefl) {
      list.push({
        id: 'esai', judul: 'Tulis esai komitmen dan kontribusi', ringkas: 'Susun draf 1.500–2.000 kata per bagian, lalu periksa dengan checklist.', jenis: 'Esai', href: '#/esai',
        status: () => {
          const n = esaiWords();
          return { done: n >= (DATA.konten.esai?.batasKata?.[0] || 1500), teks: `${nf.format(n)} kata` };
        },
      });
      list.push({
        id: 'wawancara', judul: 'Latihan wawancara substansi', ringkas: 'Jawab pertanyaan umum dan pertanyaan bidangmu dengan kerangka STAR.', jenis: 'Wawancara', href: '#/wawancara',
        status: () => {
          const n = Object.values(store.wawancara).filter((w) => w?.teks?.trim()).length;
          return { done: n >= 20, teks: `${n} jawaban ditulis` };
        },
      });
    }
    return list.map((m) => {
      const s = m.status();
      return { ...m, ...s, done: s.done || !!store.peta[m.id] };
    });
  }

  function viewPeta() {
    const page = h('div', { class: 'page' });
    const mods = modules();
    const doneN = mods.filter((m) => m.done).length;
    const nextIdx = mods.findIndex((m) => !m.done);
    page.append(pageHead('Peta belajar', 'Urutan yang disarankan dari dasar ke lanjut. Tidak ada jadwal: buka modul mana saja kapan pun. Modul selesai otomatis saat materi dibaca dan latihannya tuntas, atau centang sendiri.',
      h('p', { class: 'block-note mono' }, `${doneN}/${mods.length} modul selesai`)));
    page.append(h('ol', { class: 'peta' }, mods.map((m, i) => {
      const box = h('input', { type: 'checkbox', id: `peta-${m.id}`, checked: m.done ? true : null, 'aria-label': `Tandai selesai: ${m.judul}` });
      box.addEventListener('change', () => {
        if (box.checked) store.peta[m.id] = true;
        else delete store.peta[m.id];
        save();
        render();
      });
      return h('li', { class: 'peta-item', dataset: { done: m.done ? 'true' : 'false' }, 'aria-current': i === nextIdx ? 'step' : null },
        h('span', { class: 'peta-no mono' }, String(i + 1).padStart(2, '0')),
        box,
        h('div', { class: 'peta-body' },
          h('p', { class: 'peta-kind' }, m.jenis, i === nextIdx ? h('span', { class: 'now-chip' }, 'Lanjutkan dari sini') : null),
          h('a', { class: 'peta-title', href: m.href }, m.judul),
          h('p', { class: 'peta-sum' }, m.ringkas),
          m.teks ? h('p', { class: 'block-note mono' }, m.teks) : null));
    })));
    return page;
  }

  /* ---------------------------------------------------------------- beranda */

  function estimasi(kode) {
    const { firstRate } = statsFor(topikIds(kode));
    if (firstRate === null) return null;
    return isToefl ? skala(kode, Math.round(firstRate * BAGIAN[kode].soal)) : firstRate;
  }

  function viewBeranda() {
    const page = h('div', { class: 'page' });
    const mods = modules();
    const next = mods.find((m) => !m.done);
    const best = store.tryouts.filter((t) => t.mode.startsWith('paket')).map((t) => tryoutScores(t)).sort((a, b) => b.total - a.total)[0];
    const answered = answeredCount();
    const fmtTotal = (r) => (isToefl ? String(r.total) : pct.format(r.total));
    const ulang = dueIds().length;

    const panel = h('aside', { class: 'status-panel', 'aria-label': 'Status persiapan' },
      h('dl', { class: 'ladder' },
        h('div', { class: 'ladder-key' }, h('dt', null, 'Target'), h('dd', null, h('span', { class: 'mono' }, isToefl ? `≥ ${T.target}` : `≥ ${pct.format(T.target)} benar`),
          h('span', { class: 'ladder-sub' }, isToefl ? 'Syarat LPDP S2 dalam negeri' : 'Patokan latihan, bukan aturan resmi LPDP'))),
        h('div', null, h('dt', null, 'Tryout terbaik'), h('dd', { class: 'mono' }, best ? fmtTotal(best) : '—')),
        h('div', null, h('dt', null, 'Soal dikerjakan'), h('dd', { class: 'mono' }, `${nf.format(answered)} / ${nf.format(soalById.size)}`)),
        h('div', null, h('dt', null, 'Perlu diulang'), h('dd', { class: 'mono' }, ulang ? h('a', { href: '#/catatan' }, `${nf.format(ulang)} soal`) : '0 soal')),
        h('div', null, h('dt', null, 'Peta belajar'), h('dd', { class: 'mono' }, `${mods.filter((m) => m.done).length}/${mods.length} modul`))),
      h('p', { class: 'status-note' }, isToefl
        ? 'Skor tryout memakai tabel konversi perkiraan, bukan tabel resmi ETS.'
        : 'Jadwal LPDP 2027 belum diumumkan. Pola beberapa tahun terakhir: Tahap 1 dibuka Januari.'));

    page.append(h('section', { class: 'home-top' },
      h('div', { class: 'home-copy' },
        h('h1', { class: 'home-title', tabindex: '-1' }, isToefl ? 'TOEFL ITP, satu pola satu alasan.' : 'LPDP, disiapkan dari soal sampai esai.'),
        h('p', { class: 'page-lead' }, isToefl
          ? 'Materi Structure, Written Expression, Listening, dan Reading berbahasa Indonesia, latihan dengan pembahasan, dan tryout 140 soal 115 menit dengan audio. Belajar kapan saja; progres tersimpan di peramban ini.'
          : 'Tes bakat skolastik (Verbal, Kuantitatif, Pemecahan Masalah) dengan tryout berwaktu, editor esai, latihan wawancara, dan checklist dokumen. Belajar kapan saja; progres tersimpan di peramban ini.'),
        h('div', { class: 'home-actions' },
          next ? h('a', { class: 'btn btn-primary', href: next.href }, store.active ? 'Lanjutkan tryout' : `Lanjut: ${next.judul}`) : h('a', { class: 'btn btn-primary', href: '#/tryout' }, 'Tryout lagi'),
          h('a', { class: 'btn btn-outline', href: '#/peta' }, 'Lihat peta belajar'))),
      panel));

    if (store.active) page.querySelector('.home-actions .btn-primary').setAttribute('href', '#/tryout/jalan');

    if (!isToefl) {
      const pilihan = [['sipil', 'S1 Teknik Sipil'], ['kapal', 'D4 Teknik Perancangan & Konstruksi Kapal']];
      page.append(h('section', { class: 'block', 'aria-labelledby': 'h-bidang' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-bidang' }, 'Jurusanmu'),
          h('p', { class: 'block-note' }, 'Dipakai untuk contoh esai dan pertanyaan wawancara bidang.')),
        h('div', { class: 'chips', role: 'group', 'aria-label': 'Pilih jurusan' }, pilihan.map(([k, label]) => h('button', {
          type: 'button', class: 'chip', 'aria-pressed': store.bidang === k ? 'true' : 'false',
          onclick: () => { store.bidang = k; save(); render(); announce(`Jurusan: ${label}.`); },
        }, label)))));
    }

    const rows = KODES.map((kode) => {
      const b = BAGIAN[kode];
      const st = statsFor(topikIds(kode));
      const est = estimasi(kode);
      const [lo, hi] = b.skala || [0, 1];
      return h('a', { class: 'tes-row', href: `#/materi/${kode.toLowerCase()}` },
        h('span', { class: 'tes-code mono' }, kode),
        h('span', { class: 'tes-name' }, b.nama, h('span', { class: 'tes-sub' }, `${b.soal} soal · ${b.menit} menit di ujian`)),
        h('span', { class: 'tes-stat' }, h('span', { class: 'tes-stat-label' }, 'Dikerjakan'), h('span', { class: 'mono' }, `${st.done}/${st.total}`)),
        h('span', { class: 'tes-stat tes-est' },
          h('span', { class: 'tes-stat-label' }, 'Estimasi'),
          h('span', { class: 'mono' }, est === null ? '—' : isToefl ? `${est} / ${hi}` : pct.format(est)),
          isToefl ? bar((est || lo) - lo, hi - lo, 50 - lo) : bar(est || 0, 1, T.target)),
        icon('arrow', 16));
    });
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-progres' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-progres' }, 'Progres per bagian'),
        h('p', { class: 'block-note' }, isToefl ? 'Estimasi = akurasi jawaban pertama di tiap soal, dikonversi ke skala bagian. Garis tegak = skor 50 (setara total 500).' : 'Estimasi = akurasi jawaban pertama di tiap soal. Garis tegak = patokan 70%.')),
      h('div', { class: 'tes-list' }, rows)));

    const recent = store.tryouts.slice(-5).reverse();
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-tryout' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-tryout' }, 'Tryout terakhir')),
      recent.length ? tryoutTable(recent) : emptyState('Belum ada tryout.', 'Mulai dengan tryout diagnostik Paket 1 supaya tahu bagian yang paling perlu dilatih.', h('a', { class: 'btn btn-primary', href: '#/tryout' }, 'Buka tryout'))));
    return page;
  }

  /* ---------------------------------------------------------------- materi */

  function viewMateri() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Materi', 'Pilih topik untuk membaca materi lalu langsung berlatih. Angka di kanan menunjukkan soal latihan yang sudah kamu kerjakan.'));
    const cols = h('div', { class: 'materi-cols' });
    for (const kode of T.petaUrut) {
      const b = BAGIAN[kode];
      const topik = DATA.topik[kode];
      cols.append(h('section', { class: 'materi-col', 'aria-labelledby': `h-${kode}` },
        h('div', { class: 'materi-col-head' },
          h('h2', { id: `h-${kode}` }, h('span', { class: 'mono tes-code' }, kode), ' ', b.nama),
          h('p', { class: 'block-note mono' }, `${b.soal} soal · ${b.menit} menit di ujian · ${topikIds(kode).length} soal latihan`)),
        topik.length
          ? h('ol', { class: 'topic-list' }, topik.map((t) => {
            const st = statsFor(t.soal.map((s) => s.id));
            return h('li', null, h('a', { class: 'topic-row', href: `#/materi/${kode.toLowerCase()}/${t.id}` },
              h('span', { class: 'topic-name' }, t.judul, h('span', { class: 'topic-sum' }, t.ringkas)),
              h('span', { class: 'topic-stat mono' }, `${st.done}/${st.total}`),
              h('span', { class: 'topic-bar' }, bar(st.done, st.total))));
          }))
          : emptyState('Materi sedang disiapkan.', 'Bagian ini belum memiliki topik.'),
        topik.length ? actionLink(`#/latihan/campuran/${kode.toLowerCase()}`, `Latihan campuran ${b.pendek} · 20 soal`) : null));
    }
    page.append(cols);
    return page;
  }

  function topicNav(kode, activeId) {
    return h('nav', { class: 'topic-nav', 'aria-label': `Topik ${BAGIAN[kode].nama}` },
      h('p', { class: 'side-label' }, `${kode} · ${BAGIAN[kode].nama}`),
      h('ol', null, DATA.topik[kode].map((t) => h('li', null, h('a', { href: `#/materi/${kode.toLowerCase()}/${t.id}`, 'aria-current': t.id === activeId ? 'page' : null }, t.judul)))));
  }

  function viewBagian(kodeLower) {
    const kode = kodeLower.toUpperCase();
    const first = DATA.topik[kode]?.[0];
    if (!first) return viewNotFound();
    location.replace(`#/materi/${kodeLower}/${first.id}`);
    return null;
  }

  function viewTopik(kodeLower, topikId) {
    const kode = kodeLower.toUpperCase();
    const found = topikByKey.get(`${kode}/${topikId}`);
    if (!found) return viewNotFound();
    const { topik } = found;
    const list = DATA.topik[kode];
    const nextTopik = list[list.indexOf(topik) + 1];
    const st = statsFor(topik.soal.map((s) => s.id));
    const bacaKey = `${kode}/${topik.id}`;
    const page = h('div', { class: 'page' });
    const toc = h('ol', { class: 'toc' }, topik.materi.map((m, i) => h('li', null, h('a', { href: `#/materi/${kodeLower}/${topikId}?bagian=${i + 1}` }, m.judul))));
    toc.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      document.getElementById(`bagian-${new URL(a.href).hash.split('bagian=')[1]}`)?.scrollIntoView({ block: 'start' });
    });
    const bacaBtn = h('button', { type: 'button', class: 'btn btn-outline', 'aria-pressed': store.baca[bacaKey] ? 'true' : 'false' });
    const paintBaca = () => {
      const on = !!store.baca[bacaKey];
      bacaBtn.replaceChildren(icon('check', 16), on ? 'Materi sudah dibaca' : 'Tandai materi sudah dibaca');
      bacaBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    bacaBtn.addEventListener('click', () => {
      if (store.baca[bacaKey]) delete store.baca[bacaKey];
      else store.baca[bacaKey] = Date.now();
      save();
      paintBaca();
      announce(store.baca[bacaKey] ? 'Materi ditandai sudah dibaca.' : 'Tanda dibaca dihapus.');
    });
    paintBaca();

    page.append(
      crumbs([['Materi', '#/materi'], [BAGIAN[kode].pendek, `#/materi/${kodeLower}`], [topik.judul]]),
      h('div', { class: 'topic-grid' },
        h('aside', { class: 'topic-side' }, topicNav(kode, topik.id)),
        h('div', { class: 'topic-main' },
          pageHead(topik.judul, topik.ringkas),
          h('div', { class: 'topic-start' },
            h('a', { class: 'btn btn-primary', href: `#/latihan/${kodeLower}/${topik.id}` }, `Latihan ${topik.soal.length} soal`),
            h('p', { class: 'block-note mono' }, st.done ? `${st.done}/${st.total} dikerjakan · akurasi ${pct.format(st.rate)}` : 'Belum dikerjakan')),
          topik.materi.length > 2 ? h('nav', { class: 'toc-wrap', 'aria-label': 'Isi materi' }, h('p', { class: 'side-label' }, 'Isi'), toc) : null,
          h('div', { class: 'prose' }, topik.materi.map((m, i) => h('section', { id: `bagian-${i + 1}`, class: 'materi-sec' }, h('h2', null, m.judul), m.blok.map(renderBlok)))),
          h('div', { class: 'topic-end' },
            bacaBtn,
            h('a', { class: 'btn btn-primary', href: `#/latihan/${kodeLower}/${topik.id}` }, `Latihan ${topik.soal.length} soal topik ini`),
            nextTopik ? actionLink(`#/materi/${kodeLower}/${nextTopik.id}`, `Topik berikutnya: ${nextTopik.judul}`) : null))));
    return page;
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
      crumbsItems: [['Materi', '#/materi'], [BAGIAN[kode].pendek, `#/materi/${kodeLower}`], [topik.judul, `#/materi/${kodeLower}/${topikId}`], ['Latihan']],
    });
  }

  /** Ambil n soal dari topik-topik satu bagian; soal sebacaan/serekaman tetap berurutan. */
  function draw(kode, n, prefer) {
    const pools = shuffle(DATA.topik[kode]).map((t) => {
      const ids = t.soal.map((s) => s.id);
      const out = t.stimulus?.length ? ids : shuffle(ids);
      return prefer ? out.slice().sort((a, b) => prefer(b) - prefer(a)) : out;
    });
    const out = [];
    while (out.length < n && pools.some((p) => p.length)) {
      for (const p of pools) if (p.length && out.length < n) out.push(p.shift());
    }
    // Kelompokkan soal yang berbagi stimulus supaya bacaan/audio tidak berselang-seling.
    const order = new Map();
    out.forEach((id, i) => {
      const key = soalById.get(id).soal.stimulus || id;
      if (!order.has(key)) order.set(key, i);
    });
    return out.sort((a, b) => order.get(soalById.get(a).soal.stimulus || a) - order.get(soalById.get(b).soal.stimulus || b));
  }

  const campuranCache = new Map();
  function viewLatihanCampuran(kodeLower) {
    const kode = kodeLower.toUpperCase();
    if (!DATA.topik[kode]?.length) return viewNotFound();
    if (!campuranCache.has(kode)) campuranCache.set(kode, draw(kode, 20, (id) => ((store.answers[id]?.p ?? null) === null ? 1 : 0)));
    const label = `Latihan campuran ${BAGIAN[kode].pendek}`;
    return practiceRunner({
      title: label,
      lead: 'Soal diambil merata dari semua topik, mendahulukan yang belum pernah kamu kerjakan.',
      ids: campuranCache.get(kode),
      backHref: '#/materi',
      crumbsItems: [['Materi', '#/materi'], [label]],
    });
  }

  /** Soal yang perlu diulang hari ini: jawaban terakhirnya salah atau jadwal ulangannya sudah tiba. */
  const dueIds = (kode) => Object.entries(store.answers)
    .filter(([id, a]) => soalById.has(id) && (!a.ok || reviewDue(a)) && (!kode || soalById.get(id).kode === kode))
    .sort((a, b) => b[1].at - a[1].at)
    .map(([id]) => id);

  let ulangIds = null;
  function viewLatihanUlang() {
    if (!ulangIds) ulangIds = dueIds();
    return practiceRunner({
      title: 'Latih ulang soal di Catatan',
      lead: `Jawaban lama disembunyikan supaya kamu menjawab dari awal. ${REVIEW_NOTE}`,
      ids: ulangIds,
      fresh: true,
      backHref: '#/catatan',
      crumbsItems: [['Catatan', '#/catatan'], ['Latih ulang']],
    });
  }

  /* ---------------------------------------------------------------- tryout */

  function modeInfo(mode) {
    if (mode === 'paket-1' || mode === 'paket-2') {
      const no = Number(mode.slice(-1));
      return { label: `Simulasi penuh · Paket ${no}`, penuh: true, sections: KODES.map((k) => ({ kode: k, menit: BAGIAN[k].menit, ids: paketIds(no, k) })) };
    }
    const m = mode.match(/^bagian-([A-Z]+)-(\d)$/);
    if (m) {
      const [, k, no] = m;
      return { label: `${BAGIAN[k]?.pendek || k} saja · Paket ${no}`, penuh: false, sections: [{ kode: k, menit: BAGIAN[k]?.menit, ids: paketIds(Number(no), k) }] };
    }
    if (mode === 'mini') {
      return { label: 'Tryout mini', penuh: false, sections: KODES.map((k) => ({ kode: k, menit: T.mini[k][1], n: T.mini[k][0] })) };
    }
    return { label: mode, penuh: false, sections: [] };
  }

  function startTryout(mode) {
    const info = modeInfo(mode);
    const rank = seenRank(store.answers, store.tryouts, (t) => t.sections.flatMap((s) => s.items));
    const now = Date.now();
    store.active = {
      id: now.toString(36), mode, label: info.label, mulai: now, sec: 0, played: {},
      sections: info.sections.map((s) => ({
        kode: s.kode, menit: s.menit, endAt: null, idx: 0,
        items: (s.ids || draw(s.kode, s.n, rank)).map((id) => ({ id, p: null, ragu: false })),
      })),
    };
    save();
    location.hash = '#/tryout/jalan';
  }

  function tryoutScores(t) {
    const per = {};
    let benar = 0;
    let n = 0;
    for (const s of t.sections) {
      const b = s.items.filter((it) => it.p !== null && soalById.get(it.id)?.soal.kunci === it.p).length;
      const cnt = s.items.length;
      per[s.kode] = { benar: b, n: cnt, skor: isToefl ? skala(s.kode, Math.round((b / Math.max(cnt, 1)) * BAGIAN[s.kode].soal)) : b / Math.max(cnt, 1) };
      benar += b;
      n += cnt;
    }
    let total;
    if (isToefl) {
      // Bagian yang tidak dikerjakan dihitung dengan skor minimum supaya total tidak menggelembung.
      const skor = Object.fromEntries(KODES.map((k) => [k, per[k]?.skor ?? BAGIAN[k].skala[0]]));
      total = t.sections.length === KODES.length ? totalToefl(skor) : null;
    } else total = n ? benar / n : 0;
    const lulus = isToefl ? total !== null && total >= T.target : total >= T.target;
    return { per, benar, n, total, lulus };
  }

  function tryoutTable(list) {
    return h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Tanggal'), h('th', { scope: 'col' }, 'Mode'),
        KODES.map((k) => h('th', { scope: 'col', class: 'num' }, BAGIAN[k].pendek)), h('th', { scope: 'col', class: 'num' }, 'Total'),
        h('th', { scope: 'col' }, h('span', { class: 'visually-hidden' }, 'Aksi')))),
      h('tbody', null, list.map((t) => {
        const r = tryoutScores(t);
        return h('tr', null,
          h('td', { class: 'mono' }, dateTimeFmt.format(t.mulai)),
          h('td', null, t.label),
          KODES.map((k) => h('td', { class: 'num mono' }, r.per[k] ? (isToefl ? String(r.per[k].skor) : pct.format(r.per[k].skor)) : '—')),
          h('td', { class: `num mono strong ${r.lulus ? '' : 'below'}` }, r.total === null ? '—' : isToefl ? String(r.total) : pct.format(r.total)),
          h('td', null, actionLink(`#/tryout/hasil/${t.id}`, 'Tinjau')));
      }))));
  }

  function viewTryoutSetup() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Tryout', isToefl
      ? 'Simulasi TOEFL ITP: bagian dikerjakan berurutan dengan waktu masing-masing, audio Listening hanya diputar sekali, dan pembahasan muncul setelah selesai.'
      : 'Simulasi Seleksi Bakat Skolastik: tiga bagian berurutan dengan waktu masing-masing. Bagian yang sudah lewat tidak bisa dibuka lagi.'));

    if (store.active) {
      const a = store.active;
      const answered = a.sections.reduce((x, s) => x + s.items.filter((it) => it.p !== null).length, 0);
      const total = a.sections.reduce((x, s) => x + s.items.length, 0);
      page.append(h('section', { class: 'resume-box' },
        h('div', null,
          h('h2', null, `${a.label} sedang berjalan`),
          h('p', { class: 'block-note mono' }, `Bagian ${a.sec + 1}/${a.sections.length} · ${answered}/${total} terjawab`)),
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

    const totalSoal = T.bagian.reduce((a, b) => a + b.soal, 0);
    const totalMenit = T.bagian.reduce((a, b) => a + b.menit, 0);
    const miniSoal = KODES.reduce((a, k) => a + T.mini[k][0], 0);
    const miniMenit = KODES.reduce((a, k) => a + T.mini[k][1], 0);
    const card = (key, title, big, split, note, primary) => {
      const ready = key === 'mini' ? KODES.every((k) => DATA.topik[k].length) : hasPaket(Number(key.slice(-1)));
      return h('section', { class: 'mode', 'aria-labelledby': `mode-${key}` },
        h('h2', { id: `mode-${key}` }, title),
        h('p', { class: 'mode-big mono' }, big),
        h('dl', { class: 'mode-split' }, split.map(([k, n, m]) => h('div', null, h('dt', null, k), h('dd', { class: 'mono' }, String(n), h('span', { class: 'mode-sub' }, `${m} menit`))))),
        h('p', { class: 'mode-note' }, ready ? note : 'Soal untuk mode ini belum tersedia.'),
        h('button', { type: 'button', class: primary ? 'btn btn-primary' : 'btn btn-outline', disabled: store.active || !ready ? true : null, onclick: () => startTryout(key) }, `Mulai ${title.toLowerCase()}`));
    };
    page.append(h('div', { class: 'mode-grid mode-grid-3' },
      card('paket-1', 'Paket 1', `${totalSoal} soal · ${totalMenit} menit`, T.bagian.map((b) => [b.pendek, b.soal, b.menit]), 'Pakai sebagai tryout diagnostik sebelum belajar.', true),
      card('paket-2', 'Paket 2', `${totalSoal} soal · ${totalMenit} menit`, T.bagian.map((b) => [b.pendek, b.soal, b.menit]), 'Soal baru untuk mengukur kemajuan setelah belajar.', false),
      card('mini', 'Tryout mini', `${miniSoal} soal · ${miniMenit} menit`, KODES.map((k) => [BAGIAN[k].pendek, T.mini[k][0], T.mini[k][1]]), isToefl ? 'Pemanasan singkat dari bank latihan. Skor dikonversi ke skala penuh.' : 'Pemanasan singkat dari bank latihan.', false)));

    // Per bagian
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-perbagian' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-perbagian' }, 'Latih satu bagian saja'),
        h('p', { class: 'block-note' }, 'Satu bagian dari paket penuh dengan waktu aslinya.')),
      h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Bagian'), h('th', { scope: 'col', class: 'num' }, 'Soal'), h('th', { scope: 'col', class: 'num' }, 'Menit'), h('th', { scope: 'col' }, 'Paket 1'), h('th', { scope: 'col' }, 'Paket 2'))),
        h('tbody', null, T.bagian.map((b) => h('tr', null,
          h('th', { scope: 'row' }, b.nama),
          h('td', { class: 'num mono' }, String(b.soal)),
          h('td', { class: 'num mono' }, String(b.menit)),
          [1, 2].map((no) => h('td', null, h('button', {
            type: 'button', class: 'btn btn-ghost btn-sm', disabled: store.active || !DATA.paket[no][b.kode] ? true : null,
            onclick: () => startTryout(`bagian-${b.kode}-${no}`),
          }, 'Mulai'))))))))));

    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-aturan' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-aturan' }, 'Aturan')),
      h('ul', { class: 'rules' }, isToefl
        ? [h('li', null, 'Urutan seperti tes asli: Listening 35 menit → Structure & Written Expression 25 menit → Reading 55 menit.'),
          h('li', null, 'Waktu tiap bagian mulai saat kamu menekan “Mulai bagian”. Waktu habis = bagian ditutup dan tidak bisa dibuka lagi.'),
          h('li', null, 'Audio Listening hanya bisa diputar sekali, dan pindah ke soal dengan audio lain menghentikannya. Saat pembahasan, audio dan transkrip bisa diputar ulang.'),
          h('li', null, 'Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan kosongkan soal.'),
          h('li', null, 'Skor bagian (31–68) dan total (310–677) memakai tabel konversi perkiraan; total = jumlah skor bagian × 10 ÷ 3.')]
        : [h('li', null, 'Urutan: Penalaran Verbal 30 menit → Penalaran Kuantitatif 40 menit → Pemecahan Masalah 20 menit.'),
          h('li', null, 'Waktu tiap bagian mulai saat kamu menekan “Mulai bagian”. Bagian yang sudah ditutup tidak bisa dibuka lagi.'),
          h('li', null, 'LPDP tidak mengumumkan batas lulus SBS. Hasil ditampilkan sebagai persentase benar dengan patokan latihan 70%.'),
          h('li', null, 'Menutup tab tidak menghentikan waktu.')])));

    if (store.tryouts.length) {
      page.append(h('section', { class: 'block', 'aria-labelledby': 'h-riwayat' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-riwayat' }, 'Riwayat')),
        tryoutTable(store.tryouts.slice().reverse())));
    }
    return page;
  }

  function finishTryout() {
    const a = store.active;
    if (!a) return;
    stopPlayer();
    const result = {
      id: a.id, mode: a.mode, label: a.label, mulai: a.mulai, selesai: Date.now(),
      sections: a.sections.map((s) => ({ kode: s.kode, items: s.items.map(({ id, p, ragu }) => ({ id, p, ragu })) })),
    };
    for (const s of a.sections) for (const it of s.items) it.p === null ? recordBlank(it.id) : recordAnswer(it.id, it.p, 'tryout');
    store.tryouts.push(result);
    if (store.tryouts.length > 30) store.tryouts.splice(0, store.tryouts.length - 30);
    store.active = null;
    save();
    location.hash = `#/tryout/hasil/${result.id}`;
  }

  /** Tutup bagian yang waktunya habis. true = tryout selesai. */
  function advanceExpired(a) {
    let changed = false;
    while (a.sec < a.sections.length && a.sections[a.sec].endAt && Date.now() >= a.sections[a.sec].endAt) {
      a.sec++;
      changed = true;
    }
    if (changed) { stopPlayer(); save(); }
    return a.sec >= a.sections.length;
  }

  let clockTimer = 0;
  function viewTryoutRun() {
    const a = store.active;
    if (!a) { location.replace('#/tryout'); return null; }
    if (advanceExpired(a)) { finishTryout(); return null; }
    const sec = a.sections[a.sec];
    const b = BAGIAN[sec.kode];
    const page = h('div', { class: 'page runner tryout' });

    const steps = h('ol', { class: 'sec-steps', 'aria-label': 'Bagian tryout' }, a.sections.map((s, i) => h('li', {
      dataset: { state: i < a.sec ? 'done' : i === a.sec ? 'now' : 'todo' }, 'aria-current': i === a.sec ? 'step' : null,
    }, h('span', { class: 'mono' }, String(i + 1)), BAGIAN[s.kode].pendek, h('span', { class: 'mono sec-time' }, `${s.menit}′`))));

    // Layar jeda sebelum bagian dimulai.
    if (!sec.endAt) {
      page.append(h('div', { class: 'tryout-bar' }, h('div', null, h('h1', { class: 'page-title tryout-title', tabindex: '-1' }, a.label), steps)),
        h('section', { class: 'sec-intro' },
          h('p', { class: 'side-label' }, `Bagian ${a.sec + 1} dari ${a.sections.length}`),
          h('h2', null, b.nama),
          h('p', { class: 'mode-big mono' }, `${sec.items.length} soal · ${sec.menit} menit`),
          h('p', { class: 'block-lead' }, sec.kode === 'LIS'
            ? 'Siapkan earphone. Setiap audio hanya bisa diputar sekali. Baca pilihan jawaban sambil menunggu audio.'
            : 'Waktu mulai berjalan saat kamu menekan tombol di bawah. Setelah bagian ditutup, kamu tidak bisa kembali.'),
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => {
            sec.endAt = Date.now() + sec.menit * 60000;
            save();
            render();
          } }, `Mulai bagian ${a.sec + 1}`)));
      page.onLeave = () => clearInterval(clockTimer);
      page.onSync = render;
      return page;
    }

    if (sec.items.some((it) => !soalById.has(it.id))) {
      // Bank soal berubah sejak tryout dimulai.
      sec.items = sec.items.filter((it) => soalById.has(it.id));
      sec.idx = Math.max(0, Math.min(sec.idx, sec.items.length - 1));
      if (!sec.items.length) a.sec++;
      save();
      return viewTryoutRun();
    }
    const entries = sec.items.map((it) => soalById.get(it.id));
    const clock = h('p', { class: 'clock mono', role: 'timer', 'aria-label': 'Sisa waktu bagian ini' });
    const stage = h('div', { class: 'runner-stage' });
    const grid = h('ol', { class: 'qgrid-cells' });
    const answered = h('p', { class: 'block-note mono' });
    const prev = h('button', { type: 'button', class: 'btn btn-outline' }, icon('left'), 'Sebelumnya');
    const next = h('button', { type: 'button', class: 'btn btn-primary' }, 'Berikutnya', icon('right'));
    const ragu = h('button', { type: 'button', class: 'btn btn-ghost btn-ragu', 'aria-pressed': 'false' }, icon('flag'), 'Ragu-ragu');
    const last = a.sec === a.sections.length - 1;
    const finish = h('button', { type: 'button', class: 'btn btn-outline btn-finish' }, last ? 'Selesai & kumpulkan' : 'Tutup bagian ini');
    const lastKey = LETTERS[T.opsi - 1];

    page.append(
      h('div', { class: 'tryout-bar' },
        h('div', null, h('h1', { class: 'page-title tryout-title', tabindex: '-1' }, a.sections.length > 1 ? `${b.pendek} · ${a.label}` : a.label), answered),
        h('div', { class: 'tryout-bar-right' }, h('span', { class: 'clock-wrap' }, icon('clock', 18), clock), finish)),
      steps,
      h('div', { class: 'runner-grid' },
        h('div', { class: 'runner-main' }, stage, h('div', { class: 'runner-nav' }, prev, ragu, next),
          h('p', { class: 'kbd-hint' }, 'Pintasan: ', h('kbd', null, 'A'), '–', h('kbd', null, lastKey), ' memilih, ', h('kbd', null, 'R'), ' ragu-ragu, ', h('kbd', null, '←'), ' ', h('kbd', null, '→'), ' pindah soal.')),
        h('aside', { class: 'runner-side', 'aria-label': 'Daftar soal bagian ini' },
          h('details', { class: 'grid-details', open: matchMedia('(min-width: 1000px)').matches ? true : null },
            h('summary', null, 'Daftar soal'),
            h('div', { class: 'qgrid' }, h('div', { class: 'qgrid-group' }, h('p', { class: 'side-label' }, b.pendek), grid)),
            h('ul', { class: 'legend' },
              h('li', null, h('span', { class: 'cell-swatch', 'data-state': 'answered' }), 'Terjawab'),
              h('li', null, h('span', { class: 'cell-swatch', 'data-state': 'ragu' }), 'Ragu-ragu'),
              h('li', null, h('span', { class: 'cell-swatch' }), 'Belum'))))));

    function paintGrid() {
      grid.replaceChildren(...sec.items.map((it, i) => {
        const state = it.ragu ? 'ragu' : it.p !== null ? 'answered' : '';
        return h('li', null, h('button', {
          type: 'button', class: 'cell', 'data-state': state || null, 'aria-current': i === sec.idx ? 'step' : null,
          'aria-label': `Soal ${i + 1}${it.ragu ? ', ragu-ragu' : it.p !== null ? ', terjawab' : ', belum dijawab'}`,
          onclick: () => go(i),
        }, String(i + 1)));
      }));
      answered.textContent = `Bagian ${a.sec + 1}/${a.sections.length} · ${sec.items.filter((it) => it.p !== null).length}/${sec.items.length} terjawab · ${sec.items.filter((it) => it.ragu).length} ragu-ragu`;
    }

    function paint(focus) {
      const it = sec.items[sec.idx];
      const e = entries[sec.idx];
      if (player.stimId && player.stimId !== e.soal.stimulus) stopPlayer();
      const stimId = e.soal.stimulus;
      stage.replaceChildren(renderSoal(e, {
        chosen: it.p,
        reveal: false,
        ujian: true,
        numberLabel: String(sec.idx + 1).padStart(2, '0'),
        onChoose: choose,
        audio: stimId ? { once: true, played: !!a.played[stimId], onPlay: () => { a.played[stimId] = true; save(); } } : null,
      }));
      prev.disabled = sec.idx === 0;
      next.disabled = sec.idx === sec.items.length - 1;
      ragu.setAttribute('aria-pressed', it.ragu ? 'true' : 'false');
      paintGrid();
      if (focus) stage.querySelector('.q-stem')?.focus({ preventScroll: true });
    }

    function choose(i) {
      const it = sec.items[sec.idx];
      if (it.p === i) return;
      it.p = i;
      save();
      paint(false);
      announce(`Jawaban ${LETTERS[i]} dipilih.`);
    }

    function go(i) {
      if (i < 0 || i >= sec.items.length) return;
      sec.idx = i;
      save();
      paint(true);
      const g = page.querySelector('.runner-grid');
      if (g.getBoundingClientRect().top < 0) g.scrollIntoView({ block: 'start' });
    }

    function closeSection() {
      a.sec++;
      stopPlayer();
      save();
      if (a.sec >= a.sections.length) finishTryout();
      else render();
    }

    prev.addEventListener('click', () => go(sec.idx - 1));
    next.addEventListener('click', () => go(sec.idx + 1));
    ragu.addEventListener('click', () => { sec.items[sec.idx].ragu = !sec.items[sec.idx].ragu; save(); paint(false); });
    finish.addEventListener('click', async () => {
      const empty = sec.items.filter((it) => it.p === null).length;
      const flagged = sec.items.filter((it) => it.ragu).length;
      const body = [empty ? `${empty} soal di bagian ini belum dijawab.` : 'Semua soal bagian ini sudah dijawab.', flagged ? `${flagged} soal masih ditandai ragu-ragu.` : '',
        last ? 'Setelah dikumpulkan, jawaban tidak bisa diubah.' : 'Setelah ditutup, kamu tidak bisa kembali ke bagian ini.'].filter(Boolean).join(' ');
      if (await confirmBox(last ? 'Kumpulkan tryout?' : 'Tutup bagian ini?', body, last ? 'Kumpulkan' : 'Tutup bagian')) closeSection();
    });

    const warned = new Set();
    function tick() {
      if (!store.active || store.active.id !== a.id || store.active.sec !== a.sec) return;
      const left = sec.endAt - Date.now();
      if (left <= 0) {
        announce('Waktu bagian ini habis.');
        clearInterval(clockTimer);
        if (confirmDialog.open) confirmDialog.close('cancel');
        closeSection();
        return;
      }
      clock.textContent = fmtClock(left);
      clock.dataset.state = left < 180000 ? 'low' : '';
      for (const m of [5, 1]) {
        if (left <= m * 60000 && !warned.has(m)) {
          warned.add(m);
          if (left > (m - 1) * 60000 + 1000) announce(`Sisa waktu bagian ini ${m} menit.`);
        }
      }
    }
    clearInterval(clockTimer);
    clockTimer = setInterval(tick, 1000);
    tick();

    page.onKey = (e) => {
      const k = e.key.toLowerCase();
      const n = 'abcde'.slice(0, T.opsi).indexOf(k);
      if (n >= 0) { choose(n); e.preventDefault(); }
      else if (k === 'r') { ragu.click(); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(sec.idx + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(sec.idx - 1); e.preventDefault(); }
    };
    page.onLeave = () => { clearInterval(clockTimer); stopPlayer(); };
    // Tab lain bisa menjawab, menutup bagian, atau membatalkan tryout yang sama.
    page.onSync = () => (store.active === a && a.sections[a.sec] === sec ? paint(false) : render());
    paint(false);
    return page;
  }

  function viewTryoutHasil(id) {
    const t = store.tryouts.find((x) => x.id === id);
    if (!t) return viewNotFound();
    const r = tryoutScores(t);
    const penuh = t.mode.startsWith('paket');
    const page = h('div', { class: 'page' });
    const dur = Math.round((t.selesai - t.mulai) / 60000);
    const items = t.sections.flatMap((s) => s.items);
    page.append(
      crumbs([['Tryout', '#/tryout'], ['Hasil']]),
      pageHead(`Hasil: ${t.label}`, `${dateTimeFmt.format(t.mulai)} · ${dur} menit · ${items.filter((x) => x.p !== null).length}/${items.length} terjawab · ${r.benar} benar`));

    const totalText = r.total === null ? null : isToefl ? String(r.total) : pct.format(r.total);
    page.append(h('section', { class: `verdict-box ${r.lulus ? 'is-ok' : 'is-bad'}` },
      totalText !== null
        ? h('p', { class: 'verdict-total mono' }, totalText, h('span', null, isToefl ? ' / 677' : ' benar'))
        : h('p', { class: 'verdict-total mono' }, String(r.per[t.sections[0].kode].skor), h('span', null, ` / ${BAGIAN[t.sections[0].kode].skala[1]}`)),
      h('p', { class: 'verdict-text' }, isToefl
        ? (r.total === null ? 'Skor satu bagian. Total hanya dihitung untuk tryout dengan ketiga bagian.' : r.lulus ? `Di atas target ${T.target} untuk syarat LPDP S2 dalam negeri.` : `Masih di bawah target ${T.target}. Fokuskan latihan pada bagian dengan skor terendah.`)
        : (r.lulus ? 'Di atas patokan latihan 70%.' : 'Masih di bawah patokan latihan 70%. Fokuskan latihan pada bagian yang merah.')),
      penuh ? null : h('p', { class: 'block-note' }, isToefl ? 'Skor dikonversi seolah jumlah soalnya sama dengan bagian penuh, jadi hanya perkiraan.' : 'Persentase dari soal tryout ini saja.')));

    page.append(h('div', { class: 'score-rows' }, t.sections.map((s) => {
      const p = r.per[s.kode];
      const b = BAGIAN[s.kode];
      const ok = isToefl ? p.skor >= 50 : p.skor >= T.target;
      return h('div', { class: 'score-row' },
        h('span', { class: 'tes-code mono' }, s.kode),
        h('span', { class: 'score-val mono' }, isToefl ? String(p.skor) : pct.format(p.skor), h('span', null, isToefl ? ` / ${b.skala[1]}` : '')),
        h('span', { class: 'score-meter' }, isToefl ? bar(p.skor - b.skala[0], b.skala[1] - b.skala[0], 50 - b.skala[0]) : bar(p.skor, 1, T.target)),
        h('span', { class: `status ${ok ? 'status-ok' : 'status-bad'}` }, isToefl ? (ok ? 'Setara ≥ 500' : 'Di bawah 50') : (ok ? 'Di atas 70%' : 'Di bawah 70%')),
        h('span', { class: 'block-note mono' }, `${p.benar}/${p.n} benar`));
    })));

    // Per topik (untuk soal dari bank latihan) atau per bagian (untuk paket).
    const perTopik = new Map();
    for (const it of items) {
      const e = soalById.get(it.id);
      if (!e?.topik) continue;
      const key = `${e.kode}/${e.topik.id}`;
      const cur = perTopik.get(key) || { e, n: 0, b: 0 };
      cur.n++;
      if (it.p === e.soal.kunci) cur.b++;
      perTopik.set(key, cur);
    }
    if (perTopik.size) {
      const rows = [...perTopik.values()].sort((x, y) => x.b / x.n - y.b / y.n);
      page.append(h('section', { class: 'block', 'aria-labelledby': 'h-pertopik' },
        h('div', { class: 'block-head' }, h('h2', { id: 'h-pertopik' }, 'Per topik'), h('p', { class: 'block-note' }, 'Diurutkan dari yang paling lemah.')),
        h('div', { class: 'table-wrap' }, h('table', { class: 'data-table' },
          h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Topik'), h('th', { scope: 'col', class: 'num' }, 'Soal'), h('th', { scope: 'col', class: 'num' }, 'Benar'), h('th', { scope: 'col' }, h('span', { class: 'visually-hidden' }, 'Aksi')))),
          h('tbody', null, rows.map(({ e, n, b }) => h('tr', null,
            h('th', { scope: 'row' }, `${BAGIAN[e.kode].pendek} · ${e.topik.judul}`),
            h('td', { class: 'num mono' }, String(n)),
            h('td', { class: 'num mono' }, pct.format(b / n)),
            h('td', null, actionLink(`#/materi/${e.kode.toLowerCase()}/${e.topik.id}`, 'Pelajari')))))))));
    } else {
      const weakest = t.sections.slice().sort((x, y) => r.per[x.kode].benar / r.per[x.kode].n - r.per[y.kode].benar / r.per[y.kode].n)[0];
      page.append(h('section', { class: 'block' },
        h('div', { class: 'block-head' }, h('h2', null, 'Langkah berikutnya')),
        h('p', { class: 'block-lead' }, `Bagian terlemah: ${BAGIAN[weakest.kode].nama}. Mulai dari materinya, lalu tinjau soal yang salah di bawah.`),
        actionLink(`#/materi/${weakest.kode.toLowerCase()}`, `Buka materi ${BAGIAN[weakest.kode].pendek}`)));
    }

    // Tinjauan
    const filters = [['salah', 'Salah'], ['ragu', 'Ragu-ragu'], ['kosong', 'Kosong'], ['semua', 'Semua']];
    let filter = 'salah';
    let secFilter = 'semua';
    const listEl = h('div', { class: 'review-list' });
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Saring tinjauan' }, filters.map(([k, label]) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': k === filter ? 'true' : 'false', dataset: { f: k },
      onclick: () => { filter = k; chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.f === k ? 'true' : 'false')); paintReview(); },
    }, label)));
    const secChips = t.sections.length > 1 ? h('div', { class: 'chips', role: 'group', 'aria-label': 'Saring bagian' }, [['semua', 'Semua bagian'], ...t.sections.map((s) => [s.kode, BAGIAN[s.kode].pendek])].map(([k, label]) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': k === secFilter ? 'true' : 'false', dataset: { s: k },
      onclick: () => { secFilter = k; secChips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.s === k ? 'true' : 'false')); paintReview(); },
    }, label))) : null;
    function paintReview() {
      const rows = t.sections.flatMap((s) => s.items.map((it, i) => ({ it, i, s, e: soalById.get(it.id) }))).filter(({ it, s, e }) => {
        if (!e || (secFilter !== 'semua' && s.kode !== secFilter)) return false;
        if (filter === 'salah') return it.p !== null && it.p !== e.soal.kunci;
        if (filter === 'ragu') return it.ragu;
        if (filter === 'kosong') return it.p === null;
        return true;
      });
      listEl.replaceChildren(...(rows.length ? rows.map(({ it, i, s, e }) => {
        const status = it.p === null ? 'kosong' : it.p === e.soal.kunci ? 'benar' : 'salah';
        const det = h('details', { class: 'review' },
          h('summary', null,
            h('span', { class: 'mono review-no' }, `${s.kode} ${String(i + 1).padStart(2, '0')}`),
            h('span', { class: 'review-q' }, e.topik ? `${BAGIAN[e.kode].pendek} · ${e.topik.judul}` : `${BAGIAN[e.kode].pendek} · Paket ${e.paket}`),
            h('span', { class: `review-status review-${status}` }, status)));
        // Render isi saat dibuka supaya ratusan soal (dan audio) tidak dibangun sekaligus.
        det.addEventListener('toggle', () => {
          if (det.open && det.children.length === 1) det.append(renderSoal(e, { chosen: it.p, reveal: true, lockOnReveal: true, headingId: `rv-${t.id}-${s.kode}-${i}`, audio: 'bebas' }));
        });
        return det;
      }) : [emptyState('Tidak ada soal di saringan ini.', 'Pilih saringan lain di atas.')]));
    }
    paintReview();
    page.append(h('section', { class: 'block', 'aria-labelledby': 'h-tinjau' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-tinjau' }, 'Tinjauan soal')),
      chips, secChips, listEl));
    page.append(h('div', { class: 'topic-end' },
      h('a', { class: 'btn btn-primary', href: '#/tryout' }, 'Tryout lagi'),
      actionLink('#/catatan', 'Buka catatan kesalahan')));
    return page;
  }

  /* ---------------------------------------------------------------- catatan */

  function viewCatatan() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Catatan kesalahan', `Terkumpul otomatis dari latihan dan tryout: soal yang jawabannya salah dan soal tryout yang kosong. ${REVIEW_NOTE}`));
    const all = dueIds();
    const jadwal = scheduleSection(Object.values(store.answers));
    page.append(h('div', { class: 'catatan-top' },
      h('dl', { class: 'mini-stats wide' },
        h('div', null, h('dt', null, 'Perlu diulang'), h('dd', { class: 'mono' }, String(all.length))),
        KODES.map((k) => h('div', null, h('dt', null, BAGIAN[k].pendek), h('dd', { class: 'mono' }, String(dueIds(k).length))))),
      all.length ? h('a', { class: 'btn btn-primary', href: '#/latihan/ulang', onclick: () => { ulangIds = null; } }, `Latih ulang ${all.length} soal`) : null));

    if (!all.length) {
      const answered = answeredCount();
      page.append(emptyState(answered ? 'Tidak ada soal yang perlu diulang hari ini.' : 'Catatan masih kosong.',
        jadwal ? 'Soal yang pernah salah muncul lagi sesuai jadwal di bawah.' : answered ? 'Semua soal yang pernah kamu kerjakan sudah benar.' : 'Kerjakan latihan atau tryout; soal yang salah akan muncul di sini beserta pembahasannya.',
        h('a', { class: 'btn btn-outline', href: '#/materi' }, 'Mulai latihan')));
    } else {
      const groups = new Map();
      for (const id of all) {
        const e = soalById.get(id);
        const key = e.topik ? `${e.kode}/${e.topik.id}` : `${e.kode}/paket-${e.paket}`;
        if (!groups.has(key)) groups.set(key, { e, ids: [] });
        groups.get(key).ids.push(id);
      }
      page.append(h('div', { class: 'catatan-list' }, [...groups.values()].map(({ e, ids }) => h('section', { class: 'catatan-group', 'aria-label': `${BAGIAN[e.kode].pendek} ${e.topik ? e.topik.judul : `Paket ${e.paket}`}` },
        h('div', { class: 'block-head' },
          h('h2', null, h('span', { class: 'mono tes-code' }, e.kode), ' ', e.topik ? e.topik.judul : `Tryout Paket ${e.paket}`),
          e.topik ? actionLink(`#/materi/${e.kode.toLowerCase()}/${e.topik.id}`, 'Baca materi') : null),
        ids.map((id) => {
          const entry = soalById.get(id);
          const a = store.answers[id];
          const kosong = a.p === null || a.u?.n === 0;
          const plain = entry.soal.tanya.replace(/\[\[(.+?)\]\]/g, '$1').replace(/_{4,}/g, '___').split('\n')[0];
          const det = h('details', { class: 'review' },
            h('summary', null,
              h('span', { class: 'review-q' }, rich(plain.slice(0, 140) + (plain.length > 140 ? '…' : ''))),
              h('span', { class: `review-status ${a.ok && !kosong ? 'review-benar' : 'review-salah'} mono` }, kosong ? 'kosong' : a.ok ? `benar ${a.u.n}×` : `jawab ${LETTERS[a.p]}`),
              h('span', { class: 'block-note mono' }, dateFmt.format(a.at))));
          det.addEventListener('toggle', () => {
            if (det.open && det.children.length === 1) det.append(renderSoal(entry, { chosen: a.p, reveal: true, lockOnReveal: true, headingId: `ct-${id}`, audio: 'bebas' }));
          });
          return det;
        })))));
    }

    if (jadwal) page.append(jadwal);
    page.append(backupSection(), h('section', { class: 'block danger-zone', 'aria-labelledby': 'h-reset' },
      h('div', { class: 'block-head' }, h('h2', { id: 'h-reset' }, 'Atur ulang progres')),
      h('p', { class: 'block-lead' }, `Menghapus ${answeredCount()} jawaban, ${store.tryouts.length} riwayat tryout, dan tanda peta belajar dari peramban ini.${isToefl ? '' : ' Draf esai dan catatan wawancara tidak ikut terhapus.'}`),
      h('button', { type: 'button', class: 'btn btn-outline btn-danger', onclick: async () => {
        if (await confirmBox('Hapus progres latihan?', 'Jawaban latihan, riwayat tryout, dan tanda peta belajar akan hilang permanen dari peramban ini.', 'Hapus')) {
          Object.assign(store, { answers: {}, tryouts: [], active: null, peta: {}, baca: {} });
          save();
          announce('Progres latihan dihapus.');
          render();
        }
      } }, 'Hapus progres latihan')));
    return page;
  }

  /* ---------------------------------------------------------------- LPDP: esai */

  const countWords = (s) => (String(s || '').trim().match(/\S+/g) || []).length;
  const esaiWords = () => (DATA.konten.esai?.bagian || []).reduce((n, b) => n + countWords(store.esai[b.id]), 0);

  function bidangChips(current, onPick) {
    const pilihan = [['sipil', 'Teknik Sipil'], ['kapal', 'Perancangan & Konstruksi Kapal']];
    const group = h('div', { class: 'chips', role: 'group', 'aria-label': 'Pilih jurusan' }, pilihan.map(([k, label]) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': current === k ? 'true' : 'false', dataset: { k },
      onclick: () => {
        group.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.k === k ? 'true' : 'false'));
        onPick(k);
      },
    }, label)));
    return group;
  }

  function viewEsai() {
    const E = DATA.konten.esai;
    const page = h('div', { class: 'page' });
    if (!E) {
      page.append(pageHead('Esai'), emptyState('Panduan esai sedang disiapkan.', 'Konten esai belum termuat.'));
      return page;
    }
    const [minW, maxW] = E.batasKata;
    const totalEl = h('span', { class: 'mono' });
    const totalBar = h('span', { class: 'esai-meter' });
    const savedEl = h('span', { class: 'block-note mono' });
    const paintTotal = () => {
      const n = esaiWords();
      totalEl.textContent = `${nf.format(n)} / ${nf.format(minW)}–${nf.format(maxW)} kata`;
      totalEl.dataset.state = n > maxW ? 'over' : n >= minW ? 'ok' : '';
      totalBar.replaceChildren(bar(Math.min(n, maxW), maxW, minW));
    };
    let saveTimer = 0;
    const queueSave = () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        save();
        savedEl.textContent = `Tersimpan ${new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(Date.now())}`;
      }, 400);
    };

    const toMarkdown = () => [`# ${E.judul}`, ...E.bagian.flatMap((b) => [`## ${b.judul}`, (store.esai[b.id] || '').trim()])].join('\n\n') + '\n';
    const toPlain = () => E.bagian.map((b) => (store.esai[b.id] || '').trim()).filter(Boolean).join('\n\n');

    page.append(pageHead('Esai LPDP', E.judul,
      h('div', { class: 'esai-tools' },
        h('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: () => { download('esai-lpdp.md', toMarkdown(), 'text/markdown'); announce('File .md diunduh.'); } }, icon('download', 15), 'Unduh .md'),
        h('button', { type: 'button', class: 'btn btn-outline btn-sm', onclick: () => { download('esai-lpdp.txt', toPlain(), 'text/plain'); announce('File .txt diunduh.'); } }, icon('download', 15), 'Unduh .txt'),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: async () => {
          try { await navigator.clipboard.writeText(toPlain()); announce('Teks esai disalin.'); } catch { announce('Gagal menyalin; pakai tombol unduh.'); }
        } }, icon('copy', 15), 'Salin teks'))));

    page.append(h('div', { class: 'esai-total' }, h('p', { class: 'side-label' }, 'Total'), totalEl, totalBar, savedEl));
    page.append(h('p', { class: 'callout callout-warn' }, icon('alert', 16), h('span', null, 'Draf hanya tersimpan di peramban ini. Unduh salinannya secara berkala, dan jangan menyalin contoh: LPDP menilai keaslian esai.')));

    const intro = h('details', { class: 'guide' }, h('summary', null, 'Apa yang dinilai dari esai ini'), h('div', { class: 'prose' }, E.pengantar.map(renderBlok)));
    page.append(intro);

    let bidang = store.bidang || 'sipil';
    const contohFor = (bagianId) => {
      const c = (E.contoh || []).find((x) => x.id === bidang);
      const part = c?.bagian.find((x) => x.bagian === bagianId);
      if (!part) return null;
      return h('details', { class: 'contoh' },
        h('summary', null, `Contoh analisis · ${c.judul.replace(/^Contoh:\s*/, '')}`),
        h('blockquote', null, rich(part.kutipan)),
        h('p', { class: 'contoh-note' }, h('strong', null, 'Kenapa berhasil. '), rich(part.catatan)));
    };

    const sections = h('div', { class: 'esai-sections' });
    const paintSections = () => sections.replaceChildren(...E.bagian.map((b, i) => {
      const [tmin, tmax] = b.target;
      const count = h('span', { class: 'mono esai-count' });
      const ta = h('textarea', { id: `esai-${b.id}`, class: 'esai-input', rows: '10', spellcheck: 'true', lang: 'id' });
      ta.value = store.esai[b.id] || '';
      const paintCount = () => {
        const n = countWords(ta.value);
        count.textContent = `${nf.format(n)} / ${tmin}–${tmax} kata`;
        count.dataset.state = n > tmax ? 'over' : n >= tmin ? 'ok' : '';
      };
      ta.addEventListener('input', () => {
        store.esai[b.id] = ta.value;
        paintCount();
        paintTotal();
        queueSave();
      });
      paintCount();
      return h('section', { class: 'esai-sec', 'aria-labelledby': `h-esai-${b.id}` },
        h('div', { class: 'esai-sec-head' },
          h('p', { class: 'mono peta-no' }, String(i + 1).padStart(2, '0')),
          h('div', null, h('h2', { id: `h-esai-${b.id}` }, b.judul), h('p', { class: 'block-note' }, b.tujuan))),
        h('details', { class: 'guide' }, h('summary', null, 'Panduan dan pertanyaan pemandu'),
          h('div', { class: 'prose' }, b.panduan.map(renderBlok), b.pemandu?.length ? h('ul', { class: 'pemandu' }, b.pemandu.map((q) => h('li', null, rich(q)))) : null)),
        contohFor(b.id),
        h('label', { class: 'visually-hidden', for: `esai-${b.id}` }, `Draf ${b.judul}`),
        ta,
        h('div', { class: 'esai-foot' }, count));
    }));
    paintSections();

    const cek = h('ul', { class: 'plan-list' }, E.checklist.map((c) => {
      const id = `cek-esai-${c.id}`;
      const box = h('input', { type: 'checkbox', id, checked: store.cek[`esai-${c.id}`] ? true : null });
      box.addEventListener('change', () => {
        if (box.checked) store.cek[`esai-${c.id}`] = true;
        else delete store.cek[`esai-${c.id}`];
        save();
        box.closest('li').dataset.done = box.checked ? 'true' : 'false';
      });
      return h('li', { class: 'plan-item', dataset: { done: store.cek[`esai-${c.id}`] ? 'true' : 'false' } }, box, h('label', { for: id }, c.teks));
    }));

    page.append(h('div', { class: 'block-head' }, h('h2', null, 'Draf per bagian'),
      h('div', null, h('p', { class: 'side-label' }, 'Contoh untuk jurusan'), bidangChips(bidang, (k) => { bidang = k; store.bidang = k; save(); paintSections(); }))));
    page.append(h('div', { class: 'esai-grid' }, sections,
      h('aside', { class: 'esai-side', 'aria-label': 'Checklist dan kesalahan umum' },
        h('section', { class: 'block' }, h('div', { class: 'block-head' }, h('h2', null, 'Checklist penilaian mandiri')), cek),
        h('section', { class: 'block' }, h('div', { class: 'block-head' }, h('h2', null, 'Kesalahan umum')), h('ul', { class: 'rules' }, E.kesalahan.map((k) => h('li', null, rich(k))))))));
    paintTotal();
    page.onLeave = () => { clearTimeout(saveTimer); save(); };
    return page;
  }

  /* ---------------------------------------------------------------- LPDP: wawancara */

  const qById = () => new Map((DATA.konten.wawancara?.kelompok || []).flatMap((g) => g.pertanyaan.map((q) => [q.id, { g, q }])));

  function answerBox(q) {
    const id = `ww-${q.id}`;
    const ta = h('textarea', { id, class: 'esai-input ww-input', rows: '5', lang: 'id' });
    ta.value = store.wawancara[q.id]?.teks || '';
    let timer = 0;
    ta.addEventListener('input', () => {
      store.wawancara[q.id] = { teks: ta.value, at: Date.now() };
      clearTimeout(timer);
      timer = setTimeout(save, 400);
    });
    ta.addEventListener('blur', save);
    return [h('label', { class: 'side-label', for: id }, 'Poin jawabanku'), ta];
  }

  function wwDetail(q) {
    return h('div', { class: 'ww-detail' },
      h('p', null, h('strong', null, 'Yang sebenarnya dinilai. '), rich(q.maksud)),
      h('p', { class: 'side-label' }, 'Kerangka jawaban'),
      h('ol', { class: 'bahas-steps' }, q.kerangka.map((k) => h('li', null, rich(k)))),
      h('div', { class: 'ww-contoh' },
        h('div', { class: 'ww-baik' }, h('p', { class: 'side-label' }, 'Contoh jawaban kuat'), h('blockquote', null, rich(q.baik))),
        h('div', { class: 'ww-lemah' }, h('p', { class: 'side-label' }, 'Contoh jawaban lemah'), h('blockquote', null, rich(q.lemah)), h('p', { class: 'block-note' }, rich(q.kenapaLemah)))));
  }

  const defaultGroups = (W) => W.kelompok.map((g) => g.id).filter((id) => !id.startsWith('bidang-') || id === `bidang-${store.bidang || 'sipil'}`);

  function viewWawancara() {
    const W = DATA.konten.wawancara;
    const page = h('div', { class: 'page' });
    if (!W) {
      page.append(pageHead('Wawancara'), emptyState('Bank pertanyaan sedang disiapkan.', 'Konten wawancara belum termuat.'));
      return page;
    }
    const total = W.kelompok.reduce((n, g) => n + g.pertanyaan.length, 0);
    const written = Object.values(store.wawancara).filter((w) => w?.teks?.trim()).length;
    page.append(pageHead('Wawancara substansi', `${total} pertanyaan dalam ${W.kelompok.length} kelompok. Tulis poin jawabanmu sendiri, lalu bandingkan dengan kerangka dan contoh.`,
      h('div', { class: 'home-actions' },
        h('a', { class: 'btn btn-primary', href: '#/wawancara/latihan' }, 'Mode latihan acak'),
        h('p', { class: 'block-note mono' }, `${written}/${total} jawaban ditulis`))));
    page.append(h('details', { class: 'guide' }, h('summary', null, 'Tentang wawancara LPDP'), h('div', { class: 'prose' }, W.pengantar.map(renderBlok))));
    page.append(h('details', { class: 'guide' }, h('summary', null, 'Cara menjawab: STAR'), h('div', { class: 'prose' }, W.star.map(renderBlok))));

    let group = defaultGroups(W)[0];
    const listEl = h('div', { class: 'review-list' });
    const chips = h('div', { class: 'chips ww-groups', role: 'group', 'aria-label': 'Kelompok pertanyaan' }, W.kelompok.map((g) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': g.id === group ? 'true' : 'false', dataset: { g: g.id },
      onclick: () => { group = g.id; chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.g === group ? 'true' : 'false')); paint(); },
    }, g.judul, h('span', { class: 'mono chip-count' }, String(g.pertanyaan.length)))));
    const lead = h('p', { class: 'block-lead' });
    function paint() {
      const g = W.kelompok.find((x) => x.id === group);
      lead.textContent = g.ringkas;
      listEl.replaceChildren(...g.pertanyaan.map((q, i) => {
        const done = !!store.wawancara[q.id]?.teks?.trim();
        const det = h('details', { class: 'review' },
          h('summary', null,
            h('span', { class: 'mono review-no' }, String(i + 1).padStart(2, '0')),
            h('span', { class: 'review-q' }, q.tanya),
            done ? h('span', { class: 'review-status review-benar' }, 'ditulis') : null));
        det.addEventListener('toggle', () => {
          if (det.open && det.children.length === 1) det.append(h('div', { class: 'ww-body' }, answerBox(q), wwDetail(q)));
        });
        return det;
      }));
    }
    paint();
    page.append(h('section', { class: 'block' }, chips, lead, listEl));
    return page;
  }

  let wwState = null;
  function viewWawancaraLatihan() {
    const W = DATA.konten.wawancara;
    if (!W) return viewWawancara();
    const map = qById();
    if (!wwState) wwState = { groups: new Set(defaultGroups(W)), current: null, reveal: false, seen: new Set() };
    const page = h('div', { class: 'page' });
    page.append(crumbs([['Wawancara', '#/wawancara'], ['Latihan acak']]),
      pageHead('Latihan wawancara', 'Pertanyaan muncul acak. Jawab dalam 2 menit seolah di depan panel, tulis poinnya, lalu buka kerangka dan contoh.'));

    const pickers = h('div', { class: 'chips', role: 'group', 'aria-label': 'Kelompok yang diikutkan' }, W.kelompok.map((g) => h('button', {
      type: 'button', class: 'chip', 'aria-pressed': wwState.groups.has(g.id) ? 'true' : 'false',
      onclick: (e) => {
        if (wwState.groups.has(g.id) && wwState.groups.size > 1) wwState.groups.delete(g.id);
        else wwState.groups.add(g.id);
        e.currentTarget.setAttribute('aria-pressed', wwState.groups.has(g.id) ? 'true' : 'false');
      },
    }, g.judul)));
    page.append(h('details', { class: 'guide' }, h('summary', null, 'Pilih kelompok pertanyaan'), pickers));

    const stage = h('section', { class: 'ww-stage' });
    page.append(stage);
    let timer = 0;
    function pick() {
      const pool = [...map.values()].filter(({ g, q }) => wwState.groups.has(g.id) && !wwState.seen.has(q.id));
      const src = pool.length ? pool : [...map.values()].filter(({ g }) => wwState.groups.has(g.id));
      if (!pool.length) wwState.seen.clear();
      const choice = src[Math.floor(Math.random() * src.length)];
      wwState.current = choice.q.id;
      wwState.seen.add(choice.q.id);
      wwState.reveal = false;
      paint();
    }
    function paint() {
      clearInterval(timer);
      if (!wwState.current) { pick(); return; }
      const { g, q } = map.get(wwState.current);
      const clock = h('p', { class: 'clock mono', role: 'timer' }, '02:00');
      const startBtn = h('button', { type: 'button', class: 'btn btn-outline' }, icon('clock', 16), 'Mulai 2 menit');
      startBtn.addEventListener('click', () => {
        const end = Date.now() + 120000;
        startBtn.disabled = true;
        clearInterval(timer);
        const tick = () => {
          const left = end - Date.now();
          if (left <= 0) { clock.textContent = '00:00'; clock.dataset.state = 'low'; clearInterval(timer); announce('Dua menit habis.'); return; }
          clock.textContent = fmtClock(left);
          clock.dataset.state = left < 20000 ? 'low' : '';
        };
        tick();
        timer = setInterval(tick, 250);
      });
      stage.replaceChildren(
        h('p', { class: 'side-label' }, g.judul),
        h('h2', { class: 'ww-question', tabindex: '-1' }, q.tanya),
        h('div', { class: 'ww-timer' }, h('span', { class: 'clock-wrap' }, icon('clock', 18), clock), startBtn),
        ...answerBox(q),
        wwState.reveal ? wwDetail(q) : null,
        h('div', { class: 'runner-nav' },
          wwState.reveal ? null : h('button', { type: 'button', class: 'btn btn-outline', onclick: () => { wwState.reveal = true; save(); paint(); } }, 'Lihat kerangka & contoh'),
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => { save(); pick(); stage.querySelector('.ww-question')?.focus(); } }, icon('shuffle', 16), 'Pertanyaan berikutnya')));
    }
    paint();
    page.onLeave = () => { clearInterval(timer); save(); };
    return page;
  }

  /* ---------------------------------------------------------------- LPDP: dokumen */

  function viewDokumen() {
    const D = DATA.konten.dokumen;
    const page = h('div', { class: 'page' });
    if (!D) {
      page.append(pageHead('Dokumen'), emptyState('Panduan dokumen sedang disiapkan.', 'Konten dokumen belum termuat.'));
      return page;
    }
    const ready = D.dokumen.filter((d) => store.cek[`dok-${d.id}`]).length;
    const note = h('p', { class: 'block-note mono' }, `${ready}/${D.dokumen.length} dokumen siap`);
    page.append(pageHead('Seleksi dan dokumen', 'Alur seleksi, syarat, syarat bahasa Inggris, dan checklist dokumen. Centang dokumen yang sudah siap.', note));
    const sec = (id, title, ...body) => h('section', { class: 'block', 'aria-labelledby': id }, h('div', { class: 'block-head' }, h('h2', { id }, title)), ...body);
    page.append(h('div', { class: 'two-col' },
      sec('h-alur', 'Alur seleksi', h('div', { class: 'prose' }, D.ringkas.map(renderBlok))),
      sec('h-syarat', 'Syarat umum', h('div', { class: 'prose' }, D.syarat.map(renderBlok)))));
    page.append(sec('h-bahasa', 'Syarat bahasa Inggris', renderBlok({ tabel: D.bahasa })));
    const list = h('ul', { class: 'plan-list doc-list' }, D.dokumen.map((d) => {
      const id = `dok-${d.id}`;
      const box = h('input', { type: 'checkbox', id, checked: store.cek[id] ? true : null });
      box.addEventListener('change', () => {
        if (box.checked) store.cek[id] = true;
        else delete store.cek[id];
        save();
        box.closest('li').dataset.done = box.checked ? 'true' : 'false';
        note.textContent = `${D.dokumen.filter((x) => store.cek[`dok-${x.id}`]).length}/${D.dokumen.length} dokumen siap`;
      });
      return h('li', { class: 'plan-item', dataset: { done: store.cek[id] ? 'true' : 'false' } },
        box,
        h('label', { for: id }, h('span', { class: 'doc-name' }, d.nama, d.wajib ? null : h('span', { class: 'q-level' }, 'Bila ada')), h('span', { class: 'doc-note' }, rich(d.keterangan))));
    }));
    page.append(sec('h-dok', 'Checklist dokumen', list));
    page.append(sec('h-jadwal', 'Jadwal', h('p', { class: 'block-lead' }, rich(D.jadwal.catatan)), renderBlok({ tabel: { kolom: D.jadwal.kolom, baris: D.jadwal.baris } })));
    if (D.tips?.length) page.append(sec('h-tips', 'Tips', h('div', { class: 'prose' }, D.tips.map(renderBlok))));
    page.append(sec('h-sumber', 'Sumber resmi', h('ul', { class: 'rules' }, D.sumber.map((s) => h('li', null, h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.judul))))));
    return page;
  }

  function viewNotFound() {
    const page = h('div', { class: 'page' });
    page.append(pageHead('Halaman tidak ditemukan', 'Tautan ini tidak cocok dengan materi atau tryout mana pun.'), actionLink('#/', 'Kembali ke beranda'));
    return page;
  }

  /* ---------------------------------------------------------------- router */

  const K = KODES.map((k) => k.toLowerCase()).join('|');
  const ROUTES = [
    [/^\/?$/, viewBeranda, 'beranda', 'Beranda'],
    [/^\/peta$/, viewPeta, 'peta', 'Peta belajar'],
    [/^\/materi$/, viewMateri, 'materi', 'Materi'],
    [new RegExp(`^/materi/(${K})$`), viewBagian, 'materi', 'Materi'],
    [new RegExp(`^/materi/(${K})/([a-z0-9-]+)$`), viewTopik, 'materi', null],
    [new RegExp(`^/latihan/campuran/(${K})$`), viewLatihanCampuran, 'materi', 'Latihan campuran'],
    [new RegExp(`^/latihan/(${K})/([a-z0-9-]+)$`), viewLatihanTopik, 'materi', null],
    [/^\/latihan\/ulang$/, viewLatihanUlang, 'catatan', 'Latih ulang'],
    [/^\/tryout$/, viewTryoutSetup, 'tryout', 'Tryout'],
    [/^\/tryout\/jalan$/, viewTryoutRun, 'tryout', 'Tryout berjalan'],
    [/^\/tryout\/hasil\/([a-z0-9]+)$/, viewTryoutHasil, 'tryout', 'Hasil tryout'],
    [/^\/catatan$/, viewCatatan, 'catatan', 'Catatan'],
    ...(isToefl ? [] : [
      [/^\/esai$/, viewEsai, 'esai', 'Esai'],
      [/^\/wawancara$/, viewWawancara, 'wawancara', 'Wawancara'],
      [/^\/wawancara\/latihan$/, viewWawancaraLatihan, 'wawancara', 'Latihan wawancara'],
      [/^\/dokumen$/, viewDokumen, 'dokumen', 'Dokumen'],
    ]),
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
    if (path !== '/wawancara/latihan') wwState = null;
    if (path !== '/tryout/jalan') stopPlayer();
    const view = match.fn(...match.args);
    if (!view) return;
    currentView = view;

    app.replaceChildren(h('div', { class: 'wrap' }, view));
    document.querySelectorAll('.site-nav a[data-nav]').forEach((a) => {
      if (a.dataset.nav === match.nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const h1 = view.querySelector('h1');
    document.title = `${match.title || h1?.textContent || 'Belajar'} · Persiapan ${T.nama}`;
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

  setupChrome();
  loadFiles().then(() => {
    buildIndex();
    if (!soalById.size && !Object.keys(DATA.konten).length) {
      app.replaceChildren(h('div', { class: 'wrap page' }, pageHead('Bank soal belum termuat', 'File data materi tidak ditemukan.')));
      return;
    }
    render();
  });
})();
