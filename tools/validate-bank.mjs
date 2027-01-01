#!/usr/bin/env node
// Validasi bank materi + soal SKD (belajar/data/*.js).
// Pakai: node tools/validate-bank.mjs [twk|tiu|tkp ...]  (tanpa argumen = semua yang ada)
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const wanted = process.argv.slice(2).map((s) => s.toLowerCase());
const files = (wanted.length ? wanted : ['twk', 'tiu', 'tkp'])
  .map((k) => [k, path.join(root, 'belajar', 'data', `${k}.js`)])
  .filter(([, f]) => existsSync(f));

const MIN = { TWK: { topik: 6, soal: 48 }, TIU: { topik: 7, soal: 50 }, TKP: { topik: 6, soal: 48 } };
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const htmlTag = /<(?!\/?(?:b|strong)\b)[a-z!/]/i;

function checkText(where, v) {
  if (!isStr(v)) return err(where, 'teks kosong');
  if (htmlTag.test(v)) err(where, 'mengandung tag HTML (pakai **tebal** saja)');
}

function checkSvg(where, svg) {
  if (!isStr(svg) || !svg.trim().startsWith('<svg')) return err(where, 'svg tidak valid');
  if (!/viewBox=/.test(svg)) err(where, 'svg tanpa viewBox');
  if (/<script|on\w+=|href=|xlink:|<image|<foreignObject/i.test(svg)) err(where, 'svg memuat elemen/atribut terlarang');
}

function checkBlok(where, b) {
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

const seenIds = new Set();
for (const [key, file] of files) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  try {
    vm.runInContext(readFileSync(file, 'utf8'), ctx, { filename: file });
  } catch (e) {
    err(file, `gagal dieksekusi: ${e.message}`);
    continue;
  }
  const kode = key.toUpperCase();
  const tes = ctx.window.SKD?.tes?.[kode];
  if (!tes) { err(file, `window.SKD.tes.${kode} tidak ditemukan`); continue; }
  if (tes.kode !== kode) err(kode, 'kode tidak cocok');
  checkText(`${kode}.nama`, tes.nama);
  if (!Array.isArray(tes.topik)) { err(kode, 'topik bukan array'); continue; }
  const topikIds = new Set();
  let total = 0;
  const levels = { mudah: 0, sedang: 0, sulit: 0 };
  for (const [ti, t] of tes.topik.entries()) {
    const tw = `${kode}.topik[${ti}:${t.id}]`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t.id || '')) err(tw, 'id topik harus kebab-case');
    if (topikIds.has(t.id)) err(tw, 'id topik duplikat');
    topikIds.add(t.id);
    checkText(`${tw}.judul`, t.judul);
    checkText(`${tw}.ringkas`, t.ringkas);
    if (!Array.isArray(t.materi) || t.materi.length < 2) err(tw, 'materi minimal 2 bagian');
    (t.materi || []).forEach((m, mi) => {
      checkText(`${tw}.materi[${mi}].judul`, m.judul);
      if (!Array.isArray(m.blok) || !m.blok.length) err(`${tw}.materi[${mi}]`, 'blok kosong');
      (m.blok || []).forEach((b, bi) => checkBlok(`${tw}.materi[${mi}].blok[${bi}]`, b));
    });
    if (!Array.isArray(t.soal) || t.soal.length < 6) err(tw, 'soal minimal 6 per topik');
    for (const [si, s] of (t.soal || []).entries()) {
      const sw = `${tw}.soal[${si}:${s.id}]`;
      total++;
      if (!s.id || !s.id.startsWith(`${key}-`)) err(sw, `id harus diawali "${key}-"`);
      if (seenIds.has(s.id)) err(sw, 'id soal duplikat');
      seenIds.add(s.id);
      if (!(s.level in levels)) err(sw, 'level harus mudah|sedang|sulit');
      else levels[s.level]++;
      checkText(`${sw}.tanya`, s.tanya);
      if (s.gambar !== undefined) checkSvg(`${sw}.gambar`, s.gambar);
      if (!Array.isArray(s.opsi) || s.opsi.length !== 5) err(sw, 'opsi harus tepat 5');
      else s.opsi.forEach((o, oi) => {
        if (typeof o === 'string') checkText(`${sw}.opsi[${oi}]`, o);
        else if (o && typeof o === 'object' && 'svg' in o) checkSvg(`${sw}.opsi[${oi}]`, o.svg);
        else err(`${sw}.opsi[${oi}]`, 'opsi harus string atau {svg}');
      });
      if (Array.isArray(s.opsi) && s.opsi.every((o) => typeof o === 'string')) {
        const norm = s.opsi.map((o) => o.trim().toLowerCase());
        if (new Set(norm).size !== norm.length) err(sw, 'ada opsi kembar');
      }
      if (kode === 'TKP') {
        if ('kunci' in s) err(sw, 'TKP memakai skor, bukan kunci');
        const sk = s.skor;
        if (!Array.isArray(sk) || sk.length !== 5 || [...sk].sort().join() !== '1,2,3,4,5') err(sw, 'skor harus permutasi 1..5');
      } else {
        if ('skor' in s) err(sw, `${kode} memakai kunci, bukan skor`);
        if (!Number.isInteger(s.kunci) || s.kunci < 0 || s.kunci > 4) err(sw, 'kunci harus indeks 0..4');
      }
      if (!Array.isArray(s.bahas) || !s.bahas.length) err(sw, 'bahas minimal 1 langkah');
      else s.bahas.forEach((b, bi) => checkText(`${sw}.bahas[${bi}]`, b));
      if (s.trik !== undefined) checkText(`${sw}.trik`, s.trik);
    }
  }
  if (kode === 'TKP') {
    // Panjang opsi tidak boleh membocorkan jawaban; memilih asal rata-rata bernilai 3.
    const soal = tes.topik.flatMap((t) => t.soal || []).filter((s) => Array.isArray(s.opsi) && Array.isArray(s.skor));
    const terpanjang = soal.map((s) => {
      const panjang = s.opsi.map((o) => o.length);
      return s.skor[panjang.indexOf(Math.max(...panjang))];
    });
    const rata = terpanjang.reduce((a, b) => a + b, 0) / Math.max(1, soal.length);
    if (rata > 3.4) err(kode, `selalu memilih opsi terpanjang bernilai ${rata.toFixed(2)} per soal (maksimal 3,4)`);
    console.log(`TKP: nilai bila selalu memilih opsi terpanjang = ${rata.toFixed(2)}`);
  }
  const min = MIN[kode];
  if (tes.topik.length < min.topik) err(kode, `topik ${tes.topik.length} < ${min.topik}`);
  if (total < min.soal) err(kode, `soal ${total} < ${min.soal}`);
  if (kode !== 'TKP') {
    const dist = [0, 0, 0, 0, 0];
    tes.topik.forEach((t) => (t.soal || []).forEach((s) => Number.isInteger(s.kunci) && dist[s.kunci]++));
    const maxShare = Math.max(...dist) / Math.max(1, total);
    if (maxShare > 0.32) err(kode, `sebaran kunci timpang ${dist.join('/')} (A–E)`);
    console.log(`${kode}: sebaran kunci A–E = ${dist.join('/')}`);
  }
  console.log(`${kode}: ${tes.topik.length} topik, ${total} soal, level ${JSON.stringify(levels)}`);
}

if (!files.length) {
  console.error('Tidak ada file bank yang ditemukan.');
  process.exit(1);
}
if (errors.length) {
  console.error(`\n${errors.length} masalah:`);
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('OK');
