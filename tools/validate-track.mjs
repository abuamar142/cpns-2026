#!/usr/bin/env node
// Validasi data jalur TOEFL/LPDP (belajar/data/toefl-*.js, lpdp-*.js).
// Pakai: node tools/validate-track.mjs [file.js ...]  (tanpa argumen = semua file toefl-*/lpdp-*)
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'belajar', 'data');
const args = process.argv.slice(2);
const files = args.length
  ? args.map((f) => path.resolve(f))
  : readdirSync(dataDir).filter((f) => /^(toefl|lpdp)-.*\.js$/.test(f)).sort().map((f) => path.join(dataDir, f));
const fullRun = !args.length;

const TRACK = {
  toefl: { bagian: ['LIS', 'STR', 'RDG'], opsi: 4, paket: { LIS: 50, STR: 40, RDG: 50 } },
  lpdp: { bagian: ['VER', 'KUA', 'PM'], opsi: 5, paket: { VER: 23, KUA: 25, PM: 12 } },
};
const LEVEL = new Set(['mudah', 'sedang', 'sulit']);
const SPEAKER = new Set(['M', 'W', 'M2', 'W2', 'N']);
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const htmlTag = /<\/?[a-z!][^>]*>/i;

const errors = [];
const warns = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warns.push(`${where}: ${msg}`);
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;

function checkText(where, v) {
  if (!isStr(v)) return err(where, 'teks kosong');
  if (htmlTag.test(v)) err(where, 'mengandung tag HTML (pakai **tebal** saja)');
  if ((v.match(/\*\*/g) || []).length % 2) err(where, 'penanda ** tidak berpasangan');
}

function checkBlok(where, b) {
  if (!b || typeof b !== 'object') return err(where, 'blok bukan objek');
  const keys = Object.keys(b);
  if (keys.length !== 1) return err(where, `blok harus punya tepat 1 kunci, dapat ${keys.join(',')}`);
  const [k] = keys;
  const v = b[k];
  if (['p', 'tip', 'awas'].includes(k)) checkText(`${where}.${k}`, v);
  else if (k === 'ul' || k === 'ol') {
    if (!Array.isArray(v) || !v.length) return err(where, `${k} kosong`);
    v.forEach((t, i) => checkText(`${where}.${k}[${i}]`, t));
  } else if (k === 'tabel') {
    if (!Array.isArray(v?.kolom) || !Array.isArray(v?.baris) || !v.baris.length) return err(where, 'tabel butuh kolom & baris');
    v.kolom.forEach((t, i) => checkText(`${where}.kolom[${i}]`, t));
    v.baris.forEach((r, i) => {
      if (!Array.isArray(r) || r.length !== v.kolom.length) err(`${where}.baris[${i}]`, 'jumlah sel ≠ jumlah kolom');
      else r.forEach((t, j) => checkText(`${where}.baris[${i}][${j}]`, t));
    });
  } else err(where, `jenis blok tidak dikenal: ${k}`);
}

const ids = new Map(); // id -> where
function claimId(id, where) {
  if (!isStr(id) || !KEBAB.test(id)) return err(where, `id tidak valid: ${JSON.stringify(id)}`);
  if (ids.has(id)) err(where, `id duplikat "${id}" (sudah dipakai di ${ids.get(id)})`);
  else ids.set(id, where);
}

function checkStimulus(where, st, track) {
  claimId(st?.id, where);
  if (st.jenis === 'bacaan') {
    if (!Array.isArray(st.teks) || !st.teks.length) err(where, 'bacaan butuh teks[]');
    else st.teks.forEach((t, i) => checkText(`${where}.teks[${i}]`, t));
    if (st.judul !== undefined) checkText(`${where}.judul`, st.judul);
  } else if (st.jenis === 'audio') {
    if (track !== 'toefl') err(where, 'audio hanya untuk toefl');
    if (!Array.isArray(st.skrip) || !st.skrip.length) return err(where, 'audio butuh skrip[]');
    st.skrip.forEach((l, i) => {
      if (!SPEAKER.has(l?.s)) err(`${where}.skrip[${i}]`, `speaker tidak dikenal: ${l?.s}`);
      checkText(`${where}.skrip[${i}].t`, l?.t);
      if (/\*\*/.test(l?.t || '')) err(`${where}.skrip[${i}]`, 'skrip audio tidak boleh memakai **');
    });
  } else err(where, `jenis stimulus harus bacaan|audio, dapat ${st?.jenis}`);
}

function checkSoal(where, s, ctx) {
  const { track, bagian, stimIds, used, keys } = ctx;
  claimId(s?.id, where);
  if (!LEVEL.has(s.level)) err(where, `level tidak valid: ${s.level}`);
  checkText(`${where}.tanya`, s.tanya);
  const n = TRACK[track].opsi;
  if (!Array.isArray(s.opsi) || s.opsi.length !== n) err(where, `opsi harus tepat ${n}`);
  else {
    s.opsi.forEach((o, i) => checkText(`${where}.opsi[${i}]`, o));
    if (new Set(s.opsi.map((o) => o.trim().toLowerCase())).size !== n && !/\[\[/.test(s.tanya)) err(where, 'ada opsi kembar');
    if (s.opsi.some((o) => /^[A-Ea-e][.)]\s/.test(o))) err(where, 'opsi jangan diawali "A." / "B)"');
  }
  if (!Number.isInteger(s.kunci) || s.kunci < 0 || s.kunci >= n) err(where, `kunci harus 0..${n - 1}`);
  else keys.push(s.kunci);
  if (!Array.isArray(s.bahas) || s.bahas.length < 2) err(where, 'bahas butuh minimal 2 langkah');
  else s.bahas.forEach((b, i) => checkText(`${where}.bahas[${i}]`, b));
  if (s.trik !== undefined) checkText(`${where}.trik`, s.trik);
  if (s.arti !== undefined) {
    if (!Array.isArray(s.arti) || s.arti.some((p) => !Array.isArray(p) || p.length !== 2 || !isStr(p[0]) || !isStr(p[1]))) err(where, 'arti harus [[kata, arti], ...]');
  }
  if (s.stimulus !== undefined) {
    if (!stimIds.has(s.stimulus)) err(where, `stimulus "${s.stimulus}" tidak ada di topik/paket yang sama`);
    else used.add(s.stimulus);
  }
  if (track === 'toefl' && bagian === 'STR' && isStr(s.tanya)) {
    const segs = [...s.tanya.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]);
    const blanks = (s.tanya.match(/_{4,}/g) || []).length;
    if (segs.length) {
      if (segs.length !== 4) err(where, `written expression butuh tepat 4 segmen [[...]], dapat ${segs.length}`);
      else if (Array.isArray(s.opsi) && segs.some((t, i) => t !== s.opsi[i])) err(where, 'opsi harus sama persis dengan segmen [[...]] berurutan');
      if (blanks) err(where, 'jangan campur ____ dan [[...]]');
    } else if (blanks !== 1) err(where, `structure butuh tepat satu ____ (dapat ${blanks})`);
  } else if (/\[\[/.test(s.tanya || '')) err(where, '[[...]] hanya untuk TOEFL Written Expression');
  if (track === 'toefl' && bagian === 'LIS' && !s.stimulus) err(where, 'soal listening wajib punya stimulus audio');
  if (s.stimulus && bagian === 'LIS' && ctx.stimJenis.get(s.stimulus) !== 'audio') err(where, 'stimulus listening harus jenis audio');
  if (bagian === 'RDG' && !s.stimulus) err(where, 'soal reading wajib punya stimulus bacaan');
  const extra = Object.keys(s).filter((k) => !['id', 'level', 'tanya', 'opsi', 'kunci', 'bahas', 'trik', 'stimulus', 'arti'].includes(k));
  if (extra.length) err(where, `field tidak dikenal: ${extra.join(',')}`);
}

function checkGroup(where, group, ctx) {
  const stim = group.stimulus || [];
  if (!Array.isArray(stim)) return err(where, 'stimulus harus array');
  const stimIds = new Set();
  const stimJenis = new Map();
  stim.forEach((st, i) => {
    checkStimulus(`${where}.stimulus[${i}]`, st, ctx.track);
    if (st?.id) { stimIds.add(st.id); stimJenis.set(st.id, st.jenis); }
  });
  const used = new Set();
  if (!Array.isArray(group.soal) || !group.soal.length) return err(where, 'soal kosong');
  group.soal.forEach((s, i) => checkSoal(`${where}.soal[${i}]${s?.id ? `(${s.id})` : ''}`, s, { ...ctx, stimIds, stimJenis, used }));
  for (const id of stimIds) if (!used.has(id)) err(where, `stimulus "${id}" tidak dipakai soal mana pun`);
}

function checkKeys(where, keys, n) {
  if (keys.length < 8) return;
  const counts = Array.from({ length: n }, (_, i) => keys.filter((k) => k === i).length);
  const min = Math.min(...counts);
  if (min / keys.length < 0.12) err(where, `sebaran kunci timpang ${JSON.stringify(counts)} (tiap posisi ≥ 12%)`);
}

const paketSeen = new Map(); // `${track}-${no}-${bagian}` -> file
const topikIds = new Set();
const summary = [];
for (const file of files) {
  const rel = path.relative(root, file);
  const regs = [];
  const ctxVm = {
    BELAJAR_TOPIK: (track, bagian, topik) => regs.push({ kind: 'topik', track, bagian, topik }),
    BELAJAR_PAKET: (track, no, bagian, data) => regs.push({ kind: 'paket', track, no, bagian, data }),
    BELAJAR_KONTEN: (track, key, value) => regs.push({ kind: 'konten', track, key, value }),
  };
  vm.createContext(ctxVm);
  try {
    vm.runInContext(readFileSync(file, 'utf8'), ctxVm, { filename: file });
  } catch (e) {
    err(rel, `gagal dieksekusi: ${e.message}`);
    continue;
  }
  if (!regs.length) err(rel, 'tidak memanggil BELAJAR_TOPIK/BELAJAR_PAKET/BELAJAR_KONTEN');
  const fileKeys = [];
  for (const r of regs) {
    const cfg = TRACK[r.track];
    if (!cfg) { err(rel, `track tidak dikenal: ${r.track}`); continue; }
    if (r.kind === 'konten') {
      if (!isStr(r.key) || r.value == null || typeof r.value !== 'object') err(rel, 'BELAJAR_KONTEN butuh key & objek');
      summary.push(`${rel}: konten ${r.track}/${r.key}`);
      continue;
    }
    if (!cfg.bagian.includes(r.bagian)) { err(rel, `bagian ${r.bagian} tidak dikenal untuk ${r.track}`); continue; }
    if (r.kind === 'topik') {
      if (!Array.isArray(r.topik) || !r.topik.length) { err(rel, 'topik kosong'); continue; }
      let nSoal = 0;
      r.topik.forEach((t, ti) => {
        const w = `${rel}#${r.bagian}.topik[${ti}](${t?.id})`;
        if (!isStr(t?.id) || !KEBAB.test(t.id)) err(w, 'id topik tidak valid');
        else if (topikIds.has(`${r.track}:${t.id}`)) err(w, `id topik duplikat "${t.id}"`);
        else topikIds.add(`${r.track}:${t.id}`);
        checkText(`${w}.judul`, t.judul);
        checkText(`${w}.ringkas`, t.ringkas);
        if (!Array.isArray(t.materi) || !t.materi.length) err(w, 'materi kosong');
        else t.materi.forEach((m, mi) => {
          checkText(`${w}.materi[${mi}].judul`, m?.judul);
          if (!Array.isArray(m?.blok) || !m.blok.length) err(`${w}.materi[${mi}]`, 'blok kosong');
          else m.blok.forEach((b, bi) => checkBlok(`${w}.materi[${mi}].blok[${bi}]`, b));
        });
        const keys = [];
        checkGroup(w, t, { track: r.track, bagian: r.bagian, keys });
        fileKeys.push(...keys);
        if ((t.soal || []).length < 4) err(w, 'minimal 4 soal per topik');
        nSoal += (t.soal || []).length;
      });
      summary.push(`${rel}: ${r.track}/${r.bagian} ${r.topik.length} topik, ${nSoal} soal`);
    } else {
      const w = `${rel}#paket${r.no}.${r.bagian}`;
      if (![1, 2].includes(r.no)) err(w, 'paketNo harus 1 atau 2');
      const k = `${r.track}-${r.no}-${r.bagian}`;
      if (paketSeen.has(k)) err(w, `paket ini sudah didefinisikan di ${paketSeen.get(k)}`);
      paketSeen.set(k, rel);
      const want = cfg.paket[r.bagian];
      const got = r.data?.soal?.length || 0;
      if (got !== want) err(w, `butuh tepat ${want} soal, dapat ${got}`);
      const keys = [];
      checkGroup(w, r.data || {}, { track: r.track, bagian: r.bagian, keys });
      checkKeys(w, keys, cfg.opsi);
      if (r.track === 'toefl' && r.bagian === 'STR') {
        const we = (r.data?.soal || []).map((s) => /\[\[/.test(s.tanya || ''));
        if (we.slice(0, 15).some(Boolean) || we.slice(15).some((x) => !x)) err(w, 'urutan STR: 1–15 structure, 16–40 written expression');
      }
      if (r.track === 'toefl' && r.bagian === 'RDG') {
        const n = (r.data?.stimulus || []).length;
        if (n !== 5) err(w, `reading butuh 5 bacaan, dapat ${n}`);
        (r.data?.stimulus || []).forEach((st) => {
          const words = (st.teks || []).join(' ').split(/\s+/).length;
          if (words < 220 || words > 400) warn(`${w}:${st.id}`, `panjang bacaan ${words} kata (target 250–350)`);
        });
      }
      if (r.track === 'toefl' && r.bagian === 'LIS') {
        const soal = r.data?.soal || [];
        const stimCount = new Map();
        soal.forEach((s) => stimCount.set(s.stimulus, (stimCount.get(s.stimulus) || 0) + 1));
        const partA = soal.slice(0, 30).every((s) => stimCount.get(s.stimulus) === 1);
        if (!partA) err(w, 'Part A (soal 1–30) harus 1 stimulus per soal');
        const rest = new Set(soal.slice(30).map((s) => s.stimulus));
        if (rest.size !== 5) err(w, `Part B+C (soal 31–50) butuh 5 stimulus (2 percakapan + 3 talk), dapat ${rest.size}`);
      }
      const lv = (r.data?.soal || []).map((s) => s.level);
      const pct = (x) => lv.filter((l) => l === x).length / Math.max(lv.length, 1);
      if (lv.length && (pct('sulit') < 0.1 || pct('mudah') < 0.1)) warn(w, `campuran level kurang (mudah ${Math.round(pct('mudah') * 100)}%, sulit ${Math.round(pct('sulit') * 100)}%)`);
      summary.push(`${rel}: ${r.track} paket ${r.no} ${r.bagian} ${got} soal`);
    }
  }
  const n = regs.find((r) => TRACK[r.track])?.track;
  if (n && regs.some((r) => r.kind === 'topik')) checkKeys(rel, fileKeys, TRACK[n].opsi);
}

if (fullRun) {
  for (const t of Object.keys(TRACK)) for (const no of [1, 2]) for (const b of TRACK[t].bagian) {
    if (!paketSeen.has(`${t}-${no}-${b}`)) warn('lengkap', `paket ${t} ${no} ${b} belum ada`);
  }
}

for (const s of summary) console.log(`ok  ${s}`);
for (const w of warns) console.log(`warn ${w}`);
if (errors.length) {
  for (const e of errors) console.log(`ERR ${e}`);
  console.log(`\n${errors.length} error`);
  process.exit(1);
}
console.log(`\nvalid: ${files.length} file, ${ids.size} id`);
