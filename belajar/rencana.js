// Rencana belajar SKD 6 minggu (21 Des 2026 – 1 Feb 2027).
// `ke` pada item: tujuan tautan di dalam aplikasi (hash route), opsional.
// `tryout: true`: dicentang otomatis setelah simulasi penuh selesai.
window.SKD = window.SKD || { tes: {} };
window.SKD.rencana = {
  skdMulai: '2027-02-02',
  skdSelesai: '2027-02-21',
  target: [
    { tes: 'TWK', soal: 30, maks: 150, pg: 65, aman: 100, bersaing: 115 },
    { tes: 'TIU', soal: 35, maks: 175, pg: 80, aman: 125, bersaing: 140 },
    { tes: 'TKP', soal: 45, maks: 225, pg: 166, aman: 190, bersaing: 200 }
  ],
  minggu: [
    {
      no: 1, mulai: '2026-12-21', selesai: '2026-12-27',
      fokus: 'Diagnostik dan fondasi',
      ringkas: 'Ukur posisi awal tanpa persiapan, lalu bangun dasar hitung cepat, Pancasila, dan cara berpikir TKP.',
      item: [
        { id: 'm1-to1', tryout: true, teks: 'Tryout #1 diagnostik di hari pertama, tanpa persiapan', ke: '#/tryout' },
        { id: 'm1-berhitung', teks: 'TIU · Berhitung cepat', ke: '#/materi/tiu/berhitung' },
        { id: 'm1-deret', teks: 'TIU · Deret angka dan huruf', ke: '#/materi/tiu/deret' },
        { id: 'm1-pancasila', teks: 'TWK · Pancasila', ke: '#/materi/twk/pancasila' },
        { id: 'm1-tkp', teks: 'TKP · Kenali enam aspek yang dinilai', ke: '#/materi' },
        { id: 'm1-catatan', teks: 'Biasakan meninjau Catatan kesalahan setiap Minggu', ke: '#/catatan' }
      ]
    },
    {
      no: 2, mulai: '2026-12-28', selesai: '2027-01-03',
      fokus: 'UUD 1945 dan penalaran verbal',
      ringkas: 'Hafalan konstitusi dan lembaga negara, ditemani latihan silogisme, penalaran induktif, dan soal analitis.',
      item: [
        { id: 'm2-uud', teks: 'TWK · UUD 1945 dan lembaga negara', ke: '#/materi/twk/uud-1945' },
        { id: 'm2-analogi', teks: 'TIU · Analogi verbal', ke: '#/materi/tiu/analogi-verbal' },
        { id: 'm2-silogisme', teks: 'TIU · Silogisme', ke: '#/materi/tiu/silogisme' },
        { id: 'm2-analitis', teks: 'TIU · Penalaran analitis', ke: '#/materi/tiu/analitis' },
        { id: 'm2-induktif', teks: 'TIU · Penalaran induktif', ke: '#/materi/tiu/penalaran-induktif' },
        { id: 'm2-pelayanan', teks: 'TKP · Pelayanan publik', ke: '#/materi/tkp/pelayanan-publik' },
        { id: 'm2-jejaring', teks: 'TKP · Jejaring kerja', ke: '#/materi/tkp/jejaring-kerja' },
        { id: 'm2-to2', tryout: true, teks: 'Tryout #2 (Sabtu, 2 Januari)', ke: '#/tryout' }
      ]
    },
    {
      no: 3, mulai: '2027-01-04', selesai: '2027-01-10',
      fokus: 'Topik terlemah dan figural',
      ringkas: 'Kerjakan ulang yang salah, tutup celah materi TWK, dan latih pola gambar.',
      item: [
        { id: 'm3-ulang', teks: 'Latih ulang soal di Catatan kesalahan', ke: '#/catatan' },
        { id: 'm3-figural', teks: 'TIU · Figural', ke: '#/materi/tiu/figural' },
        { id: 'm3-nkri', teks: 'TWK · NKRI dan Bhinneka Tunggal Ika', ke: '#/materi/twk/nkri-bhinneka' },
        { id: 'm3-bela', teks: 'TWK · Nasionalisme dan bela negara', ke: '#/materi/twk/nasionalisme-bela-negara' },
        { id: 'm3-bahasa', teks: 'TWK · Bahasa Indonesia', ke: '#/materi/twk/bahasa-indonesia' },
        { id: 'm3-sosbud', teks: 'TKP · Sosial budaya', ke: '#/materi/tkp/sosial-budaya' },
        { id: 'm3-radikal', teks: 'TKP · Anti-radikalisme', ke: '#/materi/tkp/anti-radikalisme' },
        { id: 'm3-admin', teks: 'Cek hasil seleksi administrasi di SSCASN (5–8 Januari)' },
        { id: 'm3-to3', tryout: true, teks: 'Tryout #3 (Sabtu, 9 Januari)', ke: '#/tryout' }
      ]
    },
    {
      no: 4, mulai: '2027-01-11', selesai: '2027-01-17',
      fokus: 'Kecepatan',
      ringkas: 'Semua latihan memakai timer, ±55 detik per soal. Tuntaskan topik TIU hitungan dan aspek TKP yang tersisa.',
      item: [
        { id: 'm4-pk', teks: 'TIU · Perbandingan kuantitatif', ke: '#/materi/tiu/perbandingan-kuantitatif' },
        { id: 'm4-cerita', teks: 'TIU · Soal cerita', ke: '#/materi/tiu/soal-cerita' },
        { id: 'm4-kecukupan', teks: 'TIU · Kecukupan data', ke: '#/materi/tiu/kecukupan-data' },
        { id: 'm4-integritas', teks: 'TWK · Integritas', ke: '#/materi/twk/integritas' },
        { id: 'm4-prof', teks: 'TKP · Profesionalisme', ke: '#/materi/tkp/profesionalisme' },
        { id: 'm4-tik', teks: 'TKP · Teknologi informasi', ke: '#/materi/tkp/teknologi-informasi' },
        { id: 'm4-to4', tryout: true, teks: 'Tryout #4 (Rabu, 13 Januari)', ke: '#/tryout' },
        { id: 'm4-to5', tryout: true, teks: 'Tryout #5 (Sabtu, 16 Januari)', ke: '#/tryout' }
      ]
    },
    {
      no: 5, mulai: '2027-01-18', selesai: '2027-01-24',
      fokus: 'Simulasi penuh',
      ringkas: 'Tiga simulasi 100 menit dengan urutan pengerjaan yang sama, lalu tinjau semua kesalahan.',
      item: [
        { id: 'm5-to6', tryout: true, teks: 'Tryout #6 penuh (Senin, 18 Januari)', ke: '#/tryout' },
        { id: 'm5-to7', tryout: true, teks: 'Tryout #7 penuh (Rabu, 20 Januari)', ke: '#/tryout' },
        { id: 'm5-to8', tryout: true, teks: 'Tryout #8 penuh (Sabtu, 23 Januari)', ke: '#/tryout' },
        { id: 'm5-ulang', teks: 'Kosongkan Catatan kesalahan: latih ulang sampai benar', ke: '#/catatan' },
        { id: 'm5-hafalan', teks: 'Hafalan TWK: tabel amandemen dan lembaga negara', ke: '#/materi/twk/uud-1945' }
      ]
    },
    {
      no: 6, mulai: '2027-01-25', selesai: '2027-02-01',
      fokus: 'Pemantapan',
      ringkas: 'Jaga stamina. Tryout ringan, tinjau catatan, simulasikan di jam yang sama dengan sesi ujianmu.',
      item: [
        { id: 'm6-to9', tryout: true, teks: 'Tryout #9 (Senin, 25 Januari)', ke: '#/tryout' },
        { id: 'm6-to10', tryout: true, teks: 'Tryout #10 (Kamis, 28 Januari)', ke: '#/tryout' },
        { id: 'm6-kartu', teks: 'Cek jadwal dan lokasi SKD, cetak Kartu Peserta Ujian (27 Jan – 1 Feb)' },
        { id: 'm6-rute', teks: 'Cek rute dan waktu tempuh ke lokasi ujian' },
        { id: 'm6-istirahat', teks: 'H-1: istirahat, tidak belajar materi baru' }
      ]
    }
  ],
  harian: [
    { blok: 'Materi', menit: 60, isi: 'Satu topik dari minggu berjalan, TWK dan TIU bergantian.' },
    { blok: 'Latihan soal', menit: 60, isi: '30–40 soal topik yang sama dengan timer, ±55 detik per soal.' },
    { blok: 'TKP', menit: 20, isi: '15–20 soal TKP, baca pembahasan opsi berskor 5.' },
    { blok: 'Catatan kesalahan', menit: 30, isi: 'Tinjau soal salah: topik, penyebab, aturan yang benar.' },
    { blok: 'Hafalan', menit: 10, isi: 'Tanggal, pasal, dan wewenang lembaga negara.' }
  ],
  strategi: [
    'TKP dulu (±30 menit): tidak ada jawaban salah dan butuh kepala segar.',
    'TWK (±25 menit): jawab yang langsung tahu, tandai yang ragu.',
    'TIU (±40 menit): mulai dari deret, figural, dan hitung sederhana; soal cerita, kecukupan data, dan analitis belakangan.',
    'Sisa ±5 menit untuk soal bertanda. Jawaban salah tidak mengurangi nilai, jadi isi semua soal.'
  ],
  patokan: [
    { setelah: 'Tryout #2', target: 'Semua subtes di atas passing grade' },
    { setelah: 'Tryout #5', target: 'Total ≥ 400' },
    { setelah: 'Tryout #8', target: 'Total ≥ 430, TKP stabil ≥ 190' },
    { setelah: 'Tryout #10', target: 'Total ≥ 450, selesai ≤ 95 menit' }
  ],
  tanggal: [
    { tgl: '5–8 Jan 2027', isi: 'Pengumuman hasil seleksi administrasi' },
    { tgl: '9–11 Jan 2027', isi: 'Masa sanggah (bila hasil TMS)' },
    { tgl: '27 Jan – 1 Feb 2027', isi: 'Jadwal dan tempat SKD; cetak Kartu Peserta Ujian' },
    { tgl: '2–21 Feb 2027', isi: 'Pelaksanaan SKD' },
    { tgl: '30 Mar – 6 Apr 2027', isi: 'SKB CAT' }
  ]
};
