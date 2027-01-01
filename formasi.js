(() => {
  'use strict';

  const DATA = window.CPNS_DATA;
  if (!DATA || !Array.isArray(DATA.rows)) return;

  const LOCALE = 'id-ID';
  const nf = new Intl.NumberFormat(LOCALE);
  const rp = new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  const ratioFmt = new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const collator = new Intl.Collator(LOCALE, { numeric: true, sensitivity: 'base' });

  const MAJORS = DATA.meta.jurusanList;
  const MAJOR_SHORT = {
    'S-1 INFORMATIKA': 'Informatika',
    'S-1 BAHASA ARAB': 'Bahasa Arab',
    'S-1 STATISTIKA': 'Statistika',
    'S-1 TEKNIK SIPIL': 'Teknik Sipil',
    'S-1 TEKNIK PERKAPALAN': 'Teknik Perkapalan',
  };
  const MAJOR_LABEL = {
    ...Object.fromEntries(Object.entries(MAJOR_SHORT).map(([key, short]) => [key, `S-1 ${short}`])),
    __all: `${MAJORS.length} Prodi S-1`,
  };
  const NEAR = new Set(['Jawa Timur', 'DI Yogyakarta', 'Jawa Tengah']);
  const PAGE_SIZE = 20;
  const TOTAL_FORMATIONS = DATA.meta.totalFormasi;
  const statsByName = DATA.meta.instansiStats || {};

  const $ = (id) => document.getElementById(id);
  const fmt = (n) => nf.format(n);
  const fmtRp = (n) => rp.format(n).replace(/\u00a0/g, ' ');
  const fmtRatio = (n) => ratioFmt.format(n);
  const normalize = (value) => String(value || '').toLocaleLowerCase(LOCALE);

  const rows = DATA.rows.map((row) => {
    const maj = (row.j || []).map((index) => MAJORS[index]).filter(Boolean);
    const stats = statsByName[row.instansi] || null;
    const kursiInstansi = stats && stats.kursi ? stats.kursi : 0;
    const pelamarInstansi = stats && stats.pelamar != null ? stats.pelamar : 0;
    const submitInstansi = stats && stats.submit != null ? stats.submit : 0;
    const instansiRatio = kursiInstansi ? pelamarInstansi / kursiInstansi : 0;
    const instansiSubmitRatio = kursiInstansi ? submitInstansi / kursiInstansi : 0;
    return {
      ...row,
      maj,
      majorShort: maj.map((major) => MAJOR_SHORT[major] || major),
      extraReqs: (row.extra || []).map((index) => DATA.extraReqs[index]).filter(Boolean),
      jobdesc: DATA.jobdesc[row.job] || '',
      pendidikan: DATA.pendidikan[row.pend] || [],
      instansiStats: stats,
      instansiRatio,
      instansiSubmitRatio,
      estPelamar: instansiRatio * row.jumlah,
      estSubmit: instansiSubmitRatio * row.jumlah,
    };
  });

  for (const row of rows) {
    row.searchText = normalize(
      [
        row.instansi,
        row.jabatan,
        row.bidang,
        row.syarat,
        row.lokasi,
        ...row.extraReqs,
        ...row.maj,
      ].join(' '),
    );
  }

  const rowById = new Map(rows.map((row) => [String(row.id), row]));

  const state = {
    jurusan: 'S-1 INFORMATIKA',
    q: '',
    instansi: '',
    bidang: '',
    syarat: '',
    wilayah: '',
    minKursi: 0,
    quickMin: 50,
    page: 1,
    sortCol: 'jumlah',
    sortDir: 'descending',
    instansiMetric: 'kursi',
  };

  const tbody = $('results-body');
  const table = $('results-table');
  const tableOuter = document.querySelector('.table-outer');
  const dialog = $('detail-dialog');
  const themeMeta = $('meta-theme-color');

  let liveTimer = null;
  let pendingLiveMessage = '';
  let totalPages = 1;
  let currentMatched = [];
  let subset = [];

  function svgIcon(paths, size = 14) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (const [tag, attrs] of paths) {
      const node = document.createElementNS(ns, tag);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      svg.appendChild(node);
    }
    return svg;
  }

  function announce(message) {
    pendingLiveMessage = message;
    window.clearTimeout(liveTimer);
    liveTimer = window.setTimeout(() => {
      const live = $('live-status');
      if (live) live.textContent = pendingLiveMessage;
    }, 300);
  }

  function getSubset() {
    return state.jurusan === '__all'
      ? rows
      : rows.filter((row) => row.maj.includes(state.jurusan));
  }

  function getQuickMin(source) {
    for (const threshold of [50, 10, 5, 2]) {
      if (source.some((row) => row.jumlah >= threshold)) return threshold;
    }
    return 1;
  }

  function aggregate(key, source = subset) {
    const map = new Map();
    for (const row of source) {
      map.set(row[key], (map.get(row[key]) || 0) + row.jumlah);
    }
    return [...map.entries()]
      .map(([value, seats]) => ({ value, seats }))
      .sort((a, b) => b.seats - a.seats || collator.compare(a.value, b.value));
  }

  function fillSelect(id, key, allLabel) {
    const select = $(id);
    if (!select) return;
    select.replaceChildren();
    const all = document.createElement('option');
    all.value = '';
    all.textContent = allLabel;
    select.appendChild(all);
    for (const item of aggregate(key, subset)) {
      const option = document.createElement('option');
      option.value = item.value;
      option.textContent = `${item.value} (${fmt(item.seats)})`;
      select.appendChild(option);
    }
  }

  function buildSelectOptions() {
    fillSelect('f-instansi', 'instansi', 'Semua instansi');
    fillSelect('f-bidang', 'bidang', 'Semua bidang');
    fillSelect('f-syarat', 'syarat', 'Semua syarat');
  }

  function syncJurusanButtons() {
    for (const button of document.querySelectorAll('.seg-btn')) {
      button.setAttribute(
        'aria-pressed',
        button.dataset.jurusan === state.jurusan ? 'true' : 'false',
      );
    }
  }

  function updateStats() {
    const seats = subset.reduce((sum, row) => sum + row.jumlah, 0);
    const instansiCount = new Set(subset.map((row) => row.instansi)).size;
    const nearSeats = subset
      .filter((row) => NEAR.has(row.wilayah))
      .reduce((sum, row) => sum + row.jumlah, 0);
    const estPelamar = subset.reduce((sum, row) => sum + row.estPelamar, 0);
    const ratio = seats ? estPelamar / seats : 0;

    $('stat-formasi').textContent = fmt(subset.length);
    $('stat-kursi').textContent = fmt(seats);
    $('stat-instansi').textContent = fmt(instansiCount);
    $('stat-est').textContent = `≈ ${fmt(Math.round(estPelamar))}`;
    $('stat-rasio').textContent = seats ? `${fmtRatio(ratio)} : 1` : '—';
    $('stat-lokal').textContent = fmt(nearSeats);

    for (const el of document.querySelectorAll('.chart-panel figcaption .mono')) {
      el.textContent = `${fmt(seats)} kursi`;
    }

    state.quickMin = getQuickMin(subset);
    const nearChip = document.querySelector('.chip-btn[data-quick="dekat"]');
    if (nearChip) nearChip.textContent = `Dekat rumah · ${fmt(nearSeats)}`;
    const besarChip = document.querySelector('.chip-btn[data-quick="besar"]');
    if (besarChip) besarChip.textContent = `Kursi ≥ ${fmt(state.quickMin)}`;
  }

  function updateHero() {
    const label = MAJOR_LABEL[state.jurusan] || state.jurusan;
    $('hero-major').textContent = label;

    const lead = $('hero-lead');
    lead.replaceChildren(
      `Dari ${fmt(TOTAL_FORMATIONS)} formasi dalam event Seleksi CASN Nasional 2026, tersisa `,
    );
    const count = document.createElement('strong');
    count.textContent = `${fmt(subset.length)} formasi`;
    lead.appendChild(count);

    if (state.jurusan === '__all') {
      lead.append(` yang mencantumkan salah satu dari ${MAJORS.length} kualifikasi `);
      MAJORS.forEach((major, index) => {
        if (index > 0) lead.append(index === MAJORS.length - 1 ? ', atau ' : ', ');
        const token = document.createElement('span');
        token.className = 'mono-inline';
        token.textContent = major;
        lead.appendChild(token);
      });
      lead.append(' untuk formasi UMUM.');
    } else {
      lead.append(' yang mencantumkan kualifikasi pendidikan persis ');
      const token = document.createElement('span');
      token.className = 'mono-inline';
      token.textContent = state.jurusan;
      lead.appendChild(token);
      lead.append(' untuk formasi UMUM.');
    }

    document.title = `Formasi CPNS 2026 · ${label} — Visualisasi Data`;
    syncJurusanButtons();
  }

  function renderBarGroup(containerId, kind, items, options = {}) {
    const container = $(containerId);
    if (!container) return;
    container.replaceChildren();
    const valueKey = options.valueKey || 'seats';
    const useRatio = valueKey === 'ratio';
    const max = Math.max(
      ...items.map((item) => (useRatio ? item.ratio : item.seats) || 0),
      1,
    );
    const kindLabel = { instansi: 'instansi', bidang: 'bidang', syarat: 'syarat' }[kind] || kind;

    for (const item of items) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'bar-row';
      button.dataset.kind = kind;
      button.dataset.value = item.value;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute(
        'aria-label',
        useRatio
          ? `Filter ${kindLabel} ${item.value} — rasio ${fmtRatio(item.ratio)} pelamar per kursi`
          : `Filter ${kindLabel} ${item.value} — ${fmt(item.seats)} kursi`,
      );

      const label = document.createElement('span');
      label.className = 'bar-label';
      label.textContent = item.value;

      const value = document.createElement('span');
      value.className = 'bar-value';
      value.textContent = useRatio ? `${fmtRatio(item.ratio)} : 1` : fmt(item.seats);

      const track = document.createElement('span');
      track.className = 'bar-track';
      track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.className = 'bar-fill';
      const widthValue = useRatio ? item.ratio : item.seats;
      fill.style.width = `${Math.max(0, (widthValue / max) * 100)}%`;
      track.appendChild(fill);

      button.append(label, value, track);
      container.appendChild(button);
    }
  }

  function updateChartsPressed() {
    for (const button of document.querySelectorAll('.bar-row')) {
      const key = button.dataset.kind;
      const active = state[key] === button.dataset.value;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderInstansiChart() {
    const items = aggregate('instansi', subset).map((item) => {
      const stats = statsByName[item.value];
      const ratio = stats && stats.kursi ? stats.pelamar / stats.kursi : 0;
      return { ...item, ratio };
    });

    if (state.instansiMetric === 'rasio') {
      items.sort(
        (a, b) =>
          b.ratio - a.ratio ||
          b.seats - a.seats ||
          collator.compare(a.value, b.value),
      );
    }

    renderBarGroup('chart-instansi', 'instansi', items, {
      valueKey: state.instansiMetric === 'rasio' ? 'ratio' : 'seats',
    });

    for (const button of document.querySelectorAll('.chart-mode')) {
      button.setAttribute(
        'aria-pressed',
        button.dataset.metric === state.instansiMetric ? 'true' : 'false',
      );
    }
    updateChartsPressed();
  }

  function renderCharts() {
    renderInstansiChart();
    renderBarGroup('chart-bidang', 'bidang', aggregate('bidang', subset));
    renderBarGroup('chart-syarat', 'syarat', aggregate('syarat', subset));
  }

  function cell(className, text) {
    const td = document.createElement('td');
    td.className = className;
    const span = document.createElement('span');
    span.className = 'cell-val';
    span.textContent = text;
    td.appendChild(span);
    return td;
  }

  function buildRows() {
    const fragment = document.createDocumentFragment();

    for (const row of rows) {
      const tr = document.createElement('tr');
      tr.dataset.id = String(row.id);
      tr.dataset.instansi = row.instansi;
      tr.dataset.jabatan = row.jabatan;
      tr.dataset.bidang = row.bidang;
      tr.dataset.jumlah = String(row.jumlah);
      tr.dataset.est = row.estPelamar.toFixed(4);
      tr.dataset.wilayah = row.wilayah;
      tr.dataset.syarat = row.syarat;
      if (row.maj.length > 1) tr.classList.add('is-multi');

      const th = document.createElement('th');
      th.scope = 'row';
      const instansi = document.createElement('span');
      instansi.className = 'cell-instansi';
      instansi.textContent = row.instansi;
      const jabatan = document.createElement('span');
      jabatan.className = 'cell-jabatan';
      jabatan.textContent = row.jabatan;
      const jurusan = document.createElement('span');
      jurusan.className = 'cell-jurusan';
      jurusan.textContent = row.majorShort.join(' · ');
      th.append(instansi, jabatan, jurusan);
      tr.appendChild(th);

      tr.appendChild(cell('c-bidang', row.bidang));
      tr.appendChild(cell('c-kursi', fmt(row.jumlah)));

      const estTd = document.createElement('td');
      estTd.className = 'c-est';
      const estVal = document.createElement('span');
      estVal.className = 'cell-val';
      const estNum = document.createElement('span');
      estNum.className = 'est-num';
      estNum.textContent =
        row.instansiStats && row.instansiStats.pelamar != null
          ? `≈ ${fmt(Math.round(row.estPelamar))}`
          : '—';
      const estRatio = document.createElement('span');
      estRatio.className = 'est-ratio';
      estRatio.textContent = row.instansiRatio
        ? `${fmtRatio(row.instansiRatio)} : 1`
        : '';
      estVal.append(estNum, estRatio);
      estTd.appendChild(estVal);
      tr.appendChild(estTd);

      const wilayahTd = document.createElement('td');
      wilayahTd.className = 'c-wilayah';
      const wilayahVal = document.createElement('span');
      wilayahVal.className = 'cell-val';
      const wilayahLabel = document.createElement('span');
      wilayahLabel.className = 'wilayah-label';
      wilayahLabel.textContent = row.wilayah;
      const lokasi = document.createElement('span');
      lokasi.className = 'cell-lokasi';
      lokasi.textContent = row.lokasi;
      wilayahVal.append(wilayahLabel, lokasi);
      wilayahTd.appendChild(wilayahVal);
      tr.appendChild(wilayahTd);

      const syaratTd = document.createElement('td');
      syaratTd.className = 'c-syarat';
      const syaratVal = document.createElement('span');
      syaratVal.className = 'cell-val';
      const tag = document.createElement('span');
      tag.className = row.syarat === 'Standar' ? 'tag' : 'tag tag-warn';
      tag.textContent = row.syarat;
      syaratVal.appendChild(tag);
      syaratTd.appendChild(syaratVal);
      tr.appendChild(syaratTd);

      const aksiTd = document.createElement('td');
      aksiTd.className = 'c-aksi';
      const detailButton = document.createElement('button');
      detailButton.type = 'button';
      detailButton.className = 'detail-btn';
      detailButton.dataset.rowId = String(row.id);
      detailButton.setAttribute(
        'aria-label',
        `Buka detail ${row.jabatan} di ${row.instansi}`,
      );
      detailButton.append('Detail');
      detailButton.appendChild(svgIcon([['path', { d: 'M5 12h14' }], ['path', { d: 'm13 6 6 6-6 6' }]]));
      aksiTd.appendChild(detailButton);
      tr.appendChild(aksiTd);

      fragment.appendChild(tr);
    }

    tbody.replaceChildren(fragment);
  }

  function compareRows(a, b, column, direction) {
    let result;
    if (column === 'jumlah' || column === 'est') {
      result = Number(a.dataset[column]) - Number(b.dataset[column]);
    } else {
      const left = a.dataset[column] || '';
      const right = b.dataset[column] || '';
      result = collator.compare(left, right);
      if (result === 0 && column === 'instansi') {
        result = collator.compare(a.dataset.jabatan || '', b.dataset.jabatan || '');
      }
    }
    if (result === 0) {
      result = Number(b.dataset.jumlah) - Number(a.dataset.jumlah);
    }
    if (result === 0) {
      result = collator.compare(a.dataset.instansi || '', b.dataset.instansi || '');
    }
    return direction === 'ascending' ? result : -result;
  }

  function sortRows(column, direction) {
    state.sortCol = column;
    state.sortDir = direction;

    const headers = table.tHead ? table.tHead.rows[0].cells : [];
    for (const th of headers) th.removeAttribute('aria-sort');
    const activeHeader = table.querySelector(`thead th[data-col="${column}"]`);
    if (activeHeader) activeHeader.setAttribute('aria-sort', direction);

    const ordered = [...tbody.rows].sort((a, b) => compareRows(a, b, column, direction));
    const canMoveBefore = typeof tbody.moveBefore === 'function';
    for (const row of ordered) {
      if (canMoveBefore) tbody.moveBefore(row, null);
      else tbody.appendChild(row);
    }
  }

  function handleSort(button) {
    const header = button.closest('th');
    if (!header) return;
    const column = button.dataset.sort;
    const direction =
      header.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
    sortRows(column, direction);
    state.page = 1;
    applyFilters();
    announce(
      `Diurutkan berdasarkan ${button.textContent.trim()}, ${
        direction === 'ascending' ? 'naik' : 'turun'
      }.`,
    );
  }

  function syncControls() {
    $('f-instansi').value = state.instansi;
    $('f-bidang').value = state.bidang;
    $('f-syarat').value = state.syarat;
    $('f-wilayah').value = state.wilayah;
    table.dataset.jurusan = state.jurusan;
    syncJurusanButtons();

    const quickState = {
      dekat: state.wilayah === '__dekat',
      ti: state.bidang === 'TI & Siber',
      standar: state.syarat === 'Standar',
      besar: state.minKursi >= state.quickMin && state.minKursi > 0,
    };
    for (const button of document.querySelectorAll('.chip-btn[data-quick]')) {
      button.setAttribute(
        'aria-pressed',
        quickState[button.dataset.quick] ? 'true' : 'false',
      );
    }

    updateChartsPressed();
    $('clear-search').hidden = state.q.length === 0;
  }

  function rowMatches(row, tokens) {
    if (state.jurusan !== '__all' && !row.maj.includes(state.jurusan)) return false;
    if (state.instansi && row.instansi !== state.instansi) return false;
    if (state.bidang && row.bidang !== state.bidang) return false;
    if (state.syarat && row.syarat !== state.syarat) return false;
    if (state.wilayah) {
      if (state.wilayah === '__dekat') {
        if (!NEAR.has(row.wilayah)) return false;
      } else if (row.wilayah !== state.wilayah) {
        return false;
      }
    }
    if (state.minKursi && row.jumlah < state.minKursi) return false;
    for (const token of tokens) {
      if (!row.searchText.includes(token)) return false;
    }
    return true;
  }

  function strongText(text) {
    const strong = document.createElement('strong');
    strong.textContent = text;
    return strong;
  }

  function updateResultMeta(count, seats) {
    $('result-count').replaceChildren(
      'Hasil filter: ',
      strongText(fmt(count)),
      ' formasi · ',
      strongText(fmt(seats)),
      ' kursi',
    );
  }

  function updateActiveFilters() {
    const wrap = $('active-filters');
    if (!wrap) return;

    const active = [];
    if (state.instansi) active.push({ key: 'instansi', label: `Instansi: ${state.instansi}` });
    if (state.bidang) active.push({ key: 'bidang', label: `Bidang: ${state.bidang}` });
    if (state.syarat) active.push({ key: 'syarat', label: `Syarat: ${state.syarat}` });
    if (state.wilayah) {
      const value = state.wilayah === '__dekat' ? 'Jatim · DIY · Jateng' : state.wilayah;
      active.push({ key: 'wilayah', label: `Wilayah: ${value}` });
    }
    if (state.minKursi) active.push({ key: 'minKursi', label: `Kursi ≥ ${fmt(state.minKursi)}` });

    wrap.hidden = active.length === 0;
    wrap.replaceChildren(
      ...active.map((item) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'active-chip';
        button.dataset.clear = item.key;
        button.setAttribute('aria-label', `Hapus filter ${item.label}`);
        button.append(item.label);
        button.appendChild(svgIcon([['path', { d: 'M18 6 6 18M6 6l12 12' }]], 13));
        return button;
      }),
    );
  }

  function updateChartStatus(count) {
    const el = $('chart-status');
    if (!el) return;
    const active = [];
    if (state.instansi) active.push(`Instansi: ${state.instansi}`);
    if (state.bidang) active.push(`Bidang: ${state.bidang}`);
    if (state.syarat) active.push(`Syarat: ${state.syarat}`);

    if (active.length === 0) {
      el.hidden = true;
      el.replaceChildren();
      return;
    }

    const label = document.createElement('strong');
    label.textContent = active.join(' · ');
    const link = document.createElement('a');
    link.href = '#ledger';
    link.append(
      `Lihat ${fmt(count)} formasi`,
      svgIcon([['path', { d: 'M12 5v14' }], ['path', { d: 'm6 13 6 6 6-6' }]], 14),
    );
    el.hidden = false;
    el.replaceChildren('Filter grafik aktif: ', label, ' — ', link);
  }

  function updatePagination(total, count) {
    const nav = $('pagination');
    if (!nav) return;
    if (totalPages <= 1 || count === 0) {
      nav.hidden = true;
      return;
    }
    const start = (state.page - 1) * PAGE_SIZE + 1;
    const end = Math.min(state.page * PAGE_SIZE, count);
    nav.hidden = false;
    $('pagination-status').textContent =
      `Halaman ${fmt(state.page)} dari ${fmt(totalPages)} · formasi ${fmt(start)}–${fmt(end)} dari ${fmt(count)}`;
    $('page-prev').disabled = state.page <= 1;
    $('page-next').disabled = state.page >= totalPages;
  }

  function applyFilters() {
    const tokens = normalize(state.q).trim().split(/\s+/).filter(Boolean);
    const matched = [];
    let seats = 0;

    for (const tr of tbody.rows) {
      const row = rowById.get(tr.dataset.id);
      if (row && rowMatches(row, tokens)) {
        matched.push(row);
        seats += row.jumlah;
      }
    }

    const count = matched.length;
    currentMatched = matched;
    totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    const startIndex = (state.page - 1) * PAGE_SIZE;
    const pageIds = new Set(
      matched.slice(startIndex, startIndex + PAGE_SIZE).map((row) => String(row.id)),
    );
    for (const tr of tbody.rows) {
      tr.hidden = !pageIds.has(tr.dataset.id);
    }

    updateResultMeta(count, seats);
    updateActiveFilters();
    updateChartStatus(count);
    updatePagination(totalPages, count);

    const empty = count === 0;
    $('empty-state').hidden = !empty;
    tableOuter.hidden = empty;
    $('export-csv').disabled = empty;
    $('clear-search').hidden = state.q.length === 0;

    announce(
      `Menampilkan ${fmt(count)} formasi, ${fmt(seats)} kursi.${
        totalPages > 1 ? ` Halaman ${fmt(state.page)} dari ${fmt(totalPages)}.` : ''
      }`,
    );
  }

  function setJurusan(value) {
    if (state.jurusan === value) return;
    state.jurusan = value;
    subset = getSubset();

    state.q = '';
    state.instansi = '';
    state.bidang = '';
    state.syarat = '';
    state.wilayah = '';
    state.minKursi = 0;
    state.page = 1;
    $('q').value = '';

    buildSelectOptions();
    sortRows('jumlah', 'descending');
    updateStats();
    updateHero();
    renderCharts();
    syncControls();
    applyFilters();

    announce(
      `Jurusan ${MAJOR_LABEL[value] || value} dipilih. ${fmt(subset.length)} formasi ditemukan.`,
    );
  }

  function resetFilters() {
    state.q = '';
    state.instansi = '';
    state.bidang = '';
    state.syarat = '';
    state.wilayah = '';
    state.minKursi = 0;
    state.page = 1;
    $('q').value = '';
    sortRows('jumlah', 'descending');
    syncControls();
    applyFilters();
    announce('Filter direset.');
  }

  function csvCell(value) {
    const text = String(value ?? '');
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function exportCsv() {
    if (currentMatched.length === 0) return;

    const header = [
      'Instansi',
      'Jabatan',
      'Jurusan cocok',
      'Bidang',
      'Kursi',
      'Estimasi pelamar',
      'Estimasi submit',
      'Rasio pelamar per kursi (instansi)',
      'Wilayah',
      'Lokasi',
      'Syarat tambahan',
      'Syarat khusus',
      'Deskripsi tugas',
      'Gaji min',
      'Gaji max',
      'Pendidikan diterima',
    ];

    const lines = [header.map(csvCell).join(',')];
    for (const row of currentMatched) {
      lines.push(
        [
          row.instansi,
          row.jabatan,
          row.maj.join(' | '),
          row.bidang,
          row.jumlah,
          Math.round(row.estPelamar),
          Math.round(row.estSubmit),
          row.instansiRatio.toFixed(2),
          row.wilayah,
          row.lokasi,
          row.syarat,
          row.extraReqs.join(' | '),
          row.jobdesc,
          row.gajiMin ?? '',
          row.gajiMax ?? '',
          row.pendidikan.join(' | '),
        ]
          .map(csvCell)
          .join(','),
      );
    }

    const slug =
      state.jurusan === '__all'
        ? 'semua-prodi'
        : state.jurusan.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const blob = new Blob([`\uFEFF${lines.join('\r\n')}\r\n`], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cpns-2026-${slug}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    announce(`CSV berisi ${fmt(currentMatched.length)} formasi diunduh.`);
  }

  function openDetail(row) {
    $('detail-instansi').textContent = row.instansi;
    $('detail-title').textContent = row.jabatan;

    const meta = $('detail-meta');
    meta.replaceChildren();
    const gaji =
      row.gajiMin && row.gajiMax
        ? `${fmtRp(row.gajiMin)} – ${fmtRp(row.gajiMax)}`
        : row.gajiMin
          ? fmtRp(row.gajiMin)
          : '—';
    const stats = row.instansiStats;
    const metaItems = [
      ['Kuota formasi', `${fmt(row.jumlah)} kursi`],
      ['Est. pelamar', stats ? `≈ ${fmt(Math.round(row.estPelamar))}` : '—'],
      ['Est. submit', stats ? `≈ ${fmt(Math.round(row.estSubmit))}` : '—'],
      ['Rasio est.', row.instansiRatio ? `${fmtRatio(row.instansiRatio)} : 1` : '—'],
      ['Bidang', row.bidang],
      ['Wilayah', row.wilayah],
      ['Gaji', gaji],
      ['Usia', `${row.usiaMin}–${row.usiaMax} tahun`],
      ['Syarat tambahan', row.syarat],
      ['Jurusan cocok', row.maj.map((major) => MAJOR_LABEL[major] || major).join(', ')],
    ];
    for (const [label, value] of metaItems) {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      wrap.append(dt, dd);
      meta.appendChild(wrap);
    }

    const note = $('detail-estimate-note');
    if (stats) {
      note.textContent =
        `Estimasi = pelamar instansi × (kuota formasi ÷ total kuota instansi). ` +
        `Data BKN per ${DATA.meta.pelamarDiambil}: ${fmt(stats.pelamar)} pelamar, ` +
        `${fmt(stats.submit)} submit, dari ${fmt(stats.kursi)} kursi instansi. ` +
        `Bukan angka resmi per formasi.`;
    } else {
      note.textContent = 'Data pelamar instansi tidak tersedia untuk formasi ini.';
    }

    $('detail-lokasi').textContent = row.lokasi || '—';

    const extra = $('detail-extra');
    extra.replaceChildren();
    if (row.extraReqs.length) {
      const list = document.createElement('ul');
      list.className = 'dialog-list';
      for (const requirement of row.extraReqs) {
        const li = document.createElement('li');
        li.textContent = requirement;
        list.appendChild(li);
      }
      extra.appendChild(list);
    } else {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Tidak ada syarat tambahan di luar syarat standar.';
      extra.appendChild(p);
    }

    const standard = $('detail-standar');
    standard.replaceChildren();
    for (const requirement of DATA.meta.standarReqs || []) {
      const li = document.createElement('li');
      li.textContent = requirement;
      standard.appendChild(li);
    }

    const jobSection = $('detail-job-section');
    if (row.jobdesc) {
      jobSection.hidden = false;
      $('detail-job').textContent = row.jobdesc;
    } else {
      jobSection.hidden = true;
      $('detail-job').textContent = '';
    }

    const education = $('detail-pendidikan');
    education.replaceChildren();
    for (const item of row.pendidikan) {
      const li = document.createElement('li');
      li.textContent = item;
      education.appendChild(li);
    }

    if (dialog.open) dialog.close();
    dialog.showModal();
  }

  function updateThemeButton() {
    const button = $('theme-toggle');
    if (!button) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'portfolio-dark';
    button.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#14161a' : '#f3f4ef');
  }

  function scrollAfterPageChange() {
    const target = document.querySelector('.results-meta');
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function bindEvents() {
    $('filter-form').addEventListener('submit', (event) => event.preventDefault());

    $('q').addEventListener('input', (event) => {
      state.q = event.target.value;
      state.page = 1;
      applyFilters();
    });

    $('clear-search').addEventListener('click', () => {
      state.q = '';
      state.page = 1;
      $('q').value = '';
      applyFilters();
      $('q').focus();
    });

    const selects = [
      ['f-instansi', 'instansi'],
      ['f-bidang', 'bidang'],
      ['f-syarat', 'syarat'],
      ['f-wilayah', 'wilayah'],
    ];
    for (const [id, key] of selects) {
      $(id).addEventListener('change', (event) => {
        state[key] = event.target.value;
        state.page = 1;
        syncControls();
        applyFilters();
      });
    }

    for (const button of document.querySelectorAll('.seg-btn')) {
      button.addEventListener('click', () => setJurusan(button.dataset.jurusan));
    }

    for (const button of document.querySelectorAll('.chart-mode')) {
      button.addEventListener('click', () => {
        if (state.instansiMetric === button.dataset.metric) return;
        state.instansiMetric = button.dataset.metric;
        renderInstansiChart();
        announce(
          state.instansiMetric === 'rasio'
            ? 'Grafik instansi menampilkan rasio pelamar per kursi.'
            : 'Grafik instansi menampilkan jumlah kursi.',
        );
      });
    }

    for (const button of document.querySelectorAll('.chip-btn[data-quick]')) {
      button.addEventListener('click', () => {
        const kind = button.dataset.quick;
        if (kind === 'dekat') {
          state.wilayah = state.wilayah === '__dekat' ? '' : '__dekat';
        } else if (kind === 'ti') {
          state.bidang = state.bidang === 'TI & Siber' ? '' : 'TI & Siber';
        } else if (kind === 'standar') {
          state.syarat = state.syarat === 'Standar' ? '' : 'Standar';
        } else if (kind === 'besar') {
          state.minKursi = state.minKursi >= state.quickMin ? 0 : state.quickMin;
        }
        state.page = 1;
        syncControls();
        applyFilters();
      });
    }

    document.querySelector('.charts').addEventListener('click', (event) => {
      const button = event.target.closest('.bar-row');
      if (!button) return;
      const key = button.dataset.kind;
      if (!['instansi', 'bidang', 'syarat'].includes(key)) return;
      state[key] = state[key] === button.dataset.value ? '' : button.dataset.value;
      state.page = 1;
      syncControls();
      applyFilters();
    });

    $('active-filters').addEventListener('click', (event) => {
      const button = event.target.closest('.active-chip');
      if (!button) return;
      const key = button.dataset.clear;
      if (key === 'minKursi') state.minKursi = 0;
      else if (key === 'instansi' || key === 'bidang' || key === 'syarat' || key === 'wilayah') {
        state[key] = '';
      }
      state.page = 1;
      syncControls();
      applyFilters();
      const focusTarget =
        key === 'minKursi'
          ? document.querySelector('.chip-btn[data-quick="besar"]')
          : key === 'instansi' || key === 'bidang' || key === 'syarat' || key === 'wilayah'
            ? $(`f-${key}`)
            : null;
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    });

    $('reset-filters').addEventListener('click', resetFilters);
    $('empty-reset').addEventListener('click', () => {
      resetFilters();
      $('q').focus();
    });

    $('page-prev').addEventListener('click', () => {
      if (state.page <= 1) return;
      state.page -= 1;
      applyFilters();
      scrollAfterPageChange();
      announce(`Halaman ${fmt(state.page)} dari ${fmt(totalPages)}.`);
    });

    $('page-next').addEventListener('click', () => {
      if (state.page >= totalPages) return;
      state.page += 1;
      applyFilters();
      scrollAfterPageChange();
      announce(`Halaman ${fmt(state.page)} dari ${fmt(totalPages)}.`);
    });

    $('export-csv').addEventListener('click', exportCsv);

    tbody.addEventListener('click', (event) => {
      const button = event.target.closest('.detail-btn');
      if (!button) return;
      const row = rowById.get(button.dataset.rowId);
      if (row) openDetail(row);
    });

    table.addEventListener('command', (event) => {
      if (event.command === '--sort' && event.source instanceof HTMLElement) {
        handleSort(event.source);
      }
    });
    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      for (const button of table.querySelectorAll('thead button[command="--sort"]')) {
        button.addEventListener('click', () => handleSort(button));
      }
    }

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (event, element) => {
        const rect = element.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = outside(event, dialog);
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && outside(event, dialog)) dialog.close();
      });
    }

    const themeButton = $('theme-toggle');
    if (themeButton) {
      themeButton.addEventListener('click', () => {
        const root = document.documentElement;
        const isDark = root.getAttribute('data-theme') === 'portfolio-dark';
        if (isDark) root.removeAttribute('data-theme');
        else root.setAttribute('data-theme', 'portfolio-dark');
        try {
          localStorage.setItem('cpns-theme', isDark ? 'light' : 'dark');
        } catch { /* abaikan */ }
        updateThemeButton();
      });
    }
  }

  function init() {
    subset = getSubset();
    buildSelectOptions();
    buildRows();
    updateStats();
    updateHero();
    renderCharts();
    bindEvents();
    sortRows('jumlah', 'descending');
    syncControls();
    applyFilters();
    updateThemeButton();
  }

  init();
})();
