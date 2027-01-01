#!/usr/bin/env node
// Daftar FILES di sw.js harus sama dengan berkas yang dimuat situs; berkas yang terlewat
// membuat situs rusak saat dibuka tanpa internet.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const list = (dir, pattern) => readdirSync(new URL(dir, root)).filter((f) => pattern.test(f)).map((f) => `/${dir}${f}`);

const expected = [
  '/', '/toefl', '/lpdp', '/formasi.html',
  ...list('', /\.(css|js)$/).filter((f) => f !== '/sw.js'),
  ...list('belajar/', /\.(css|js|svg)$/),
  ...list('belajar/data/', /\.js$/),
];
const context = { self: { addEventListener() {} } };
const files = vm.runInNewContext(`${readFileSync(new URL('sw.js', root), 'utf8')}\nFILES;`, context);

const missing = expected.filter((f) => !files.includes(f));
const extra = files.filter((f) => !expected.includes(f));
if (missing.length || extra.length) {
  if (missing.length) console.error(`sw.js belum memuat: ${missing.join(', ')}`);
  if (extra.length) console.error(`sw.js memuat berkas yang tidak ada: ${extra.join(', ')}`);
  process.exit(1);
}
