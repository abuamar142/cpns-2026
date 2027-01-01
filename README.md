# Belajar SKD CPNS 2026

Ruang belajar pribadi di [cpns.abuamar.online](https://cpns.abuamar.online): materi, latihan soal dengan
pembahasan, tryout berwaktu, rencana belajar, dan catatan kesalahan. Situs statis tanpa build dan tanpa
dependensi.

| Alamat | Isi |
|---|---|
| `/` | SKD CPNS (TWK, TIU, TKP) |
| `/toefl` | TOEFL ITP |
| `/lpdp` | Beasiswa LPDP |
| `/formasi.html` | Visualisasi formasi CPNS 2026 |

## Menjalankan

```bash
python3 -m http.server 8000
```

Buka `http://localhost:8000`, `/toefl.html`, atau `/lpdp.html`.

## Susunan

- `belajar/boot.js` memilih jalur dari alamat, lalu memuat skripnya.
- `belajar/core.js` berisi komponen bersama, penyimpanan progres, dan cadangan.
- `belajar/app.js` untuk CPNS, `belajar/prep.js` untuk TOEFL dan LPDP.
- `belajar/data/` bank soal dan materi, `belajar/audio/` audio Listening.
- `toefl.html` dan `lpdp.html` dibuat dari `index.html`; jangan diedit langsung.
- `sw.js` membuat situs bisa dibuka tanpa internet setelah kunjungan pertama, kecuali audio Listening.
  Berkas baru yang dimuat situs harus ditambahkan ke daftar `FILES` di dalamnya.

Progres hanya tersimpan di `localStorage` peramban. Id soal dipakai sebagai kunci progres, jadi jangan
mengganti id soal yang sudah tayang.

## Mengubah isi

```bash
tools/check.sh                    # wajib lulus sebelum push
node tools/build-pages.mjs        # setelah mengubah index.html
uv run --with edge-tts python3 tools/build-audio.py   # setelah mengubah skrip Listening
```

Cara memperbarui data formasi ada di awal `tools/build-formasi.py`.

## Deploy

Push ke `main` tayang dalam sekitar 5 menit. Server menjalankan `tools/check.sh` lebih dulu; kalau gagal,
versi lama tetap tayang.
