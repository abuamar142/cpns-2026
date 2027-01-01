#!/usr/bin/env node
// Bangun toefl.html dan lpdp.html dari index.html. Isinya sama, hanya judul dan deskripsinya
// yang lain: pratinjau tautan dan mesin pencari membaca HTML sebelum JavaScript jalan.
// Pakai: node tools/build-pages.mjs [--check]  (--check = gagal bila hasilnya belum diperbarui)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const SITE = 'https://cpns.abuamar.online/';
const PAGES = {
  toefl: {
    title: 'Persiapan TOEFL ITP',
    description: 'Persiapan TOEFL ITP: materi Structure, Written Expression, Listening, Reading, latihan dengan pembahasan, dan tryout 140 soal 115 menit.',
  },
  lpdp: {
    title: 'Persiapan LPDP',
    description: 'Persiapan beasiswa LPDP: tes bakat skolastik, esai komitmen dan kontribusi, latihan wawancara, dan checklist dokumen.',
  },
};

const index = readFileSync(new URL('index.html', root), 'utf8');
const check = process.argv.includes('--check');

for (const [name, { title, description }] of Object.entries(PAGES)) {
  const replacements = [
    [/(<title>)[^<]*/, title],
    [/(<meta name="description" content=")[^"]*/, description],
    [/(<link rel="canonical" href=")[^"]*/, SITE + name],
    [/(<meta property="og:title" content=")[^"]*/, title],
    [/(<meta property="og:description" content=")[^"]*/, description],
    [/(<meta property="og:url" content=")[^"]*/, SITE + name],
  ];
  const html = replacements.reduce((text, [pattern, value]) => {
    if (!pattern.test(text)) throw new Error(`index.html tidak memuat ${pattern}`);
    return text.replace(pattern, (_, before) => before + value);
  }, index);

  const file = new URL(`${name}.html`, root);
  if (!check) writeFileSync(file, html);
  else if (!existsSync(file) || readFileSync(file, 'utf8') !== html) {
    console.error(`${name}.html tidak sama dengan index.html. Jalankan: node tools/build-pages.mjs`);
    process.exitCode = 1;
  }
}
