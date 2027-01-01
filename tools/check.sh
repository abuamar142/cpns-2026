#!/usr/bin/env bash
# Pemeriksaan sebelum live. Skrip deploy di server menjalankannya; bila gagal, situs lama tetap tayang.
set -euo pipefail
cd "$(dirname "$0")/.."

for file in *.js belajar/*.js belajar/data/*.js; do
  node --check "$file"
done
node tools/validate-bank.mjs
node tools/validate-track.mjs
node tools/build-pages.mjs --check
node tools/check-offline.mjs
