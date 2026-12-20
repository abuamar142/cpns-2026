// LPDP — Penalaran Kuantitatif, Paket 1 & 2
// Semua soal orisinal. Kunci diverifikasi dengan perhitungan skrip.

BELAJAR_PAKET('lpdp', 1, 'KUA', {
  stimulus: [
    {
      id: 'lpdp-kua-p1-tabel-produksi',
      jenis: 'bacaan',
      judul: 'Produksi dua produk (unit) selama lima bulan',
      teks: [
        'Bulan | Produk A | Produk B',
        'Januari | 40 | 30',
        'Februari | 50 | 35',
        'Maret | 45 | 40',
        'April | 60 | 30',
        'Mei | 55 | 45'
      ]
    }
  ],
  soal: [
    // ── Aritmetika & persen (1–5) ──
    {
      id: 'lpdp-p1-kua-01',
      level: 'mudah',
      tanya: 'Hasil dari (1/2 + 1/3) × (3/4 − 1/2) adalah ...',
      opsi: ['1/24', '1/12', '5/24', '5/12', '1/4'],
      kunci: 2,
      bahas: [
        'Hitung kurung pertama: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.',
        'Hitung kurung kedua: 3/4 − 1/2 = 3/4 − 2/4 = 1/4.',
        'Kalikan: 5/6 × 1/4 = 5/24.',
        'Opsi 5/12 muncul bila kurung kedua dikira 1/2 (5/6 × 1/2 = 5/12); 1/24 muncul bila 1/2 + 1/3 dikira 1/6 (1/6 × 1/4 = 1/24); 1/4 hanyalah nilai kurung kedua, dan 1/12 tidak sesuai hitungan.'
      ],
      trik: 'Selesaikan tiap kurung dulu, baru kalikan pembilang dan penyebut.'
    },
    {
      id: 'lpdp-p1-kua-02',
      level: 'mudah',
      tanya: 'Sebuah laptop berharga Rp240.000 mendapat diskon 25%, lalu dikenai PPN 10% dari harga setelah diskon. Harga akhir laptop adalah ...',
      opsi: ['Rp198.000', 'Rp180.000', 'Rp192.000', 'Rp204.000', 'Rp210.000'],
      kunci: 0,
      bahas: [
        'Harga setelah diskon 25%: 75% × Rp240.000 = Rp180.000.',
        'PPN 10% dihitung dari harga setelah diskon: 10% × Rp180.000 = Rp18.000.',
        'Harga akhir: Rp180.000 + Rp18.000 = Rp198.000.',
        'Rp180.000 adalah jebakan jika lupa menambahkan PPN; Rp204.000 muncul bila PPN dihitung dari harga awal (10% × 240.000 = 24.000, lalu 180.000 + 24.000); Rp192.000 dan Rp210.000 tidak sesuai perhitungan (192.000 setara diskon 20% tanpa PPN).'
      ],
      trik: 'Diskon dan pajak berurutan berarti mengalikan faktor: 0,75 × 1,10.'
    },
    {
      id: 'lpdp-p1-kua-03',
      level: 'mudah',
      tanya: 'Harga sebuah barang turun 20%, kemudian naik 15% dari harga setelah penurunan. Dibandingkan harga awal, harga akhir barang tersebut ...',
      opsi: ['turun 5%', 'turun 8%', 'tetap', 'naik 5%', 'naik 8%'],
      kunci: 1,
      bahas: [
        'Misalkan harga awal 100. Setelah turun 20%, harganya 80.',
        'Kenaikan 15% dihitung dari 80: 15% × 80 = 12, sehingga harga akhir 92.',
        'Perubahan dari 100 ke 92 adalah turun 8%.',
        'Naik 5% dan turun 5% muncul jika persentase dijumlahkan langsung (−20% + 15% = −5%), padahal basis persentasenya berbeda.'
      ],
      trik: 'Gunakan harga awal 100; kalikan 0,8 × 1,15 = 0,92.'
    },
    {
      id: 'lpdp-p1-kua-04',
      level: 'sedang',
      tanya: 'Setelah mendapat diskon 30%, harga sebuah sepatu menjadi Rp175.000. Harga sepatu sebelum diskon adalah ...',
      opsi: ['Rp122.500', 'Rp227.500', 'Rp245.000', 'Rp250.000', 'Rp262.500'],
      kunci: 3,
      bahas: [
        'Harga setelah diskon 30% berarti 70% dari harga awal.',
        'Maka harga awal = Rp175.000 ÷ 0,7 = Rp250.000.',
        'Periksa: diskon 30% × Rp250.000 = Rp75.000, sehingga Rp250.000 − Rp75.000 = Rp175.000.',
        'Rp122.500 adalah jebakan mengalikan 175.000 dengan 0,7 (bukan membagi), sedangkan Rp227.500 berasal dari menambah 30% langsung ke 175.000.'
      ],
      trik: 'Jika yang diketahui harga setelah diskon, bagi dengan (1 − persen diskon).'
    },
    {
      id: 'lpdp-p1-kua-05',
      level: 'sulit',
      tanya: 'Sebuah larutan gula 400 gram memiliki kadar gula 15%. Agar kadar gulanya menjadi 10%, berapa gram air yang harus ditambahkan?',
      opsi: ['100 gram', '120 gram', '150 gram', '180 gram', '200 gram'],
      kunci: 4,
      bahas: [
        'Massa gula dalam larutan: 15% × 400 = 60 gram. Massa gula tidak berubah saat air ditambahkan.',
        'Misalkan air yang ditambahkan x gram. Massa larutan baru = 400 + x, dan kadar gula 10%: 60/(400 + x) = 0,10.',
        'Maka 400 + x = 60/0,10 = 600, sehingga x = 200 gram.',
        'Periksa: 60/(400 + 200) = 60/600 = 10%. Opsi 150 gram memberi kadar 60/550 ≈ 10,9%, belum mencapai 10%.'
      ],
      trik: 'Gula tetap, total larutan berubah: total baru = massa gula ÷ kadar baru.'
    },

    // ── Aljabar (6–10) ──
    {
      id: 'lpdp-p1-kua-06',
      level: 'mudah',
      tanya: 'Nilai x yang memenuhi persamaan 3(x − 2) = 2x + 5 adalah ...',
      opsi: ['11', '-1', '5', '7', '9'],
      kunci: 0,
      bahas: [
        'Uraikan ruas kiri: 3x − 6 = 2x + 5.',
        'Kumpulkan x di satu ruas: 3x − 2x = 5 + 6, sehingga x = 11.',
        'Periksa: 3(11 − 2) = 27 dan 2(11) + 5 = 27, jadi memenuhi.',
        'Opsi −1 muncul jika tanda −6 dipindah tanpa diubah tanda; opsi 9 muncul jika 3x − 2x dihitung salah.'
      ],
      trik: 'Uraikan kurung dulu, lalu pindahkan suku dengan mengubah tanda.'
    },
    {
      id: 'lpdp-p1-kua-07',
      level: 'sedang',
      tanya: 'Diketahui sistem persamaan 2x + y = 11 dan x − y = 1. Nilai x + 2y adalah ...',
      opsi: ['7', '10', '8', '9', '11'],
      kunci: 1,
      bahas: [
        'Jumlahkan kedua persamaan untuk mengeliminasi y: (2x + y) + (x − y) = 11 + 1, sehingga 3x = 12 dan x = 4.',
        'Substitusi x = 4 ke x − y = 1: 4 − y = 1, maka y = 3.',
        'Nilai x + 2y = 4 + 2(3) = 10.',
        'Periksa: 2(4) + 3 = 11 dan 4 − 3 = 1. Opsi 7 adalah nilai x + y, bukan x + 2y.'
      ],
      trik: 'Jika koefisien y berlawanan tanda, jumlahkan persamaan untuk eliminasi.'
    },
    {
      id: 'lpdp-p1-kua-08',
      level: 'sedang',
      tanya: 'Jika x = −2, nilai dari 2x² − 3x + 1 adalah ...',
      opsi: ['-1', '3', '11', '13', '15'],
      kunci: 4,
      bahas: [
        'Substitusi x = −2: 2(−2)² − 3(−2) + 1.',
        '(−2)² = 4, sehingga 2(4) = 8; lalu −3(−2) = +6.',
        'Jumlahkan: 8 + 6 + 1 = 15.',
        'Opsi 3 muncul jika −3(−2) keliru dihitung menjadi −6 (8 − 6 + 1 = 3), sedangkan 11 dan 13 berasal dari salah tanda pada suku kuadrat atau konstanta.'
      ],
      trik: 'Kuadrat bilangan negatif selalu positif, dan negatif dikali negatif menjadi positif.'
    },
    {
      id: 'lpdp-p1-kua-09',
      level: 'sedang',
      tanya: 'Diketahui x + y = 5 dan xy = 6. Nilai x² + y² adalah ...',
      opsi: ['13', '11', '12', '17', '19'],
      kunci: 0,
      bahas: [
        'Gunakan identitas (x + y)² = x² + y² + 2xy.',
        'Substitusi: 5² = x² + y² + 2(6), sehingga 25 = x² + y² + 12.',
        'Maka x² + y² = 25 − 12 = 13.',
        'Opsi 19 muncul bila lupa mengalikan 2 pada xy (25 − 6 = 19); opsi 12 adalah nilai 2xy saja; opsi 11 muncul bila (x + y) + xy dijumlahkan (5 + 6 = 11); opsi 17 tidak sesuai hasil 13.'
      ],
      trik: 'Hafalkan: x² + y² = (x + y)² − 2xy.'
    },
    {
      id: 'lpdp-p1-kua-10',
      level: 'sulit',
      tanya: 'Harga 2 pensil dan 3 buku adalah Rp62.000, sedangkan harga 4 pensil dan 2 buku adalah Rp68.000. Harga 2 buku dan 1 pensil adalah ...',
      opsi: ['Rp30.000', 'Rp32.000', 'Rp34.000', 'Rp36.000', 'Rp38.000'],
      kunci: 4,
      bahas: [
        'Misalkan harga pensil = p dan buku = b, maka 2p + 3b = 62.000 dan 4p + 2b = 68.000.',
        'Kalikan persamaan pertama dengan 2: 4p + 6b = 124.000. Kurangi dengan persamaan kedua: 4b = 56.000, sehingga b = 14.000.',
        'Substitusi ke 2p + 3b = 62.000: 2p + 42.000 = 62.000, maka p = 10.000.',
        'Harga 2 buku + 1 pensil = 2(14.000) + 10.000 = Rp38.000. Periksa: 2(10.000) + 3(14.000) = 62.000 dan 4(10.000) + 2(14.000) = 68.000.'
      ],
      trik: 'Samakan koefisien salah satu variabel sebelum mengeliminasi.'
    },

    // ── Deret (11–15) ──
    {
      id: 'lpdp-p1-kua-11',
      level: 'mudah',
      tanya: 'Barisan aritmetika memiliki suku pertama 7 dan beda 4. Suku ke-10 barisan tersebut adalah ...',
      opsi: ['39', '40', '43', '47', '51'],
      kunci: 2,
      bahas: [
        'Rumus suku ke-n barisan aritmetika: Un = a + (n − 1)b.',
        'Dengan a = 7, b = 4, dan n = 10: U10 = 7 + 9 × 4.',
        'U10 = 7 + 36 = 43.',
        'Opsi 39 muncul bila memakai (n − 2) = 8 langkah (7 + 8 × 4 = 39); opsi 40 muncul bila suku awal dikira 8 dengan 8 langkah (8 + 8 × 4 = 40); 47 berasal dari 7 + 10 × 4 (mengira n bukan n − 1); 51 dari 7 + 11 × 4.'
      ],
      trik: 'Dari suku pertama ke suku ke-10 ada 9 kali penambahan beda.'
    },
    {
      id: 'lpdp-p1-kua-12',
      level: 'sedang',
      tanya: 'Jumlah enam suku pertama dari deret geometri 3 + 6 + 12 + ... adalah ...',
      opsi: ['93', '189', '186', '192', '381'],
      kunci: 1,
      bahas: [
        'Deret geometri dengan a = 3 dan rasio r = 6/3 = 2.',
        'Rumus jumlah n suku pertama: Sn = a(rⁿ − 1)/(r − 1).',
        'S6 = 3(2⁶ − 1)/(2 − 1) = 3(64 − 1) = 3 × 63 = 189.',
        'Periksa dengan menjumlahkan: 3 + 6 + 12 + 24 + 48 + 96 = 189. Opsi 93 adalah jumlah lima suku pertama, dan 192 adalah suku ke-7 (3 × 2⁶).'
      ],
      trik: 'Untuk r = 2, Sn = a(2ⁿ − 1).'
    },
    {
      id: 'lpdp-p1-kua-13',
      level: 'sedang',
      tanya: 'Jumlah semua suku barisan aritmetika 5, 9, 13, ..., 49 adalah ...',
      opsi: ['312', '324', '330', '348', '360'],
      kunci: 1,
      bahas: [
        'Beda barisan b = 9 − 5 = 4. Banyak suku: 49 = 5 + (n − 1)4, sehingga 44 = 4(n − 1) dan n = 12.',
        'Jumlah deret aritmetika: Sn = n(a + Un)/2.',
        'S12 = 12(5 + 49)/2 = 12 × 54/2 = 12 × 27 = 324.',
        'Opsi 312 muncul bila suku terakhir dibaca 47 (12 × (5 + 47)/2); 330 bila suku terakhir dibaca 50 (12 × (5 + 50)/2); 348 dan 360 tidak sesuai hasil 324.'
      ],
      trik: 'Cari n dulu dari Un, lalu pakai Sn = n × rata-rata suku pertama dan terakhir.'
    },
    {
      id: 'lpdp-p1-kua-14',
      level: 'sedang',
      tanya: 'Perhatikan barisan 2, 6, 12, 20, 30, ... Suku ke-8 barisan tersebut adalah ...',
      opsi: ['42', '48', '56', '64', '72'],
      kunci: 4,
      bahas: [
        'Selisih antarsuku: 4, 6, 8, 10, ... sehingga selisih bertambah 2 setiap langkah.',
        'Pola suku ke-n adalah n(n + 1): 1×2 = 2, 2×3 = 6, 3×4 = 12, 4×5 = 20, 5×6 = 30.',
        'Maka U8 = 8 × 9 = 72.',
        'Periksa lanjutan: U6 = 42, U7 = 56, U8 = 72. Opsi 56 adalah suku ke-7 dan 42 adalah suku ke-6.'
      ],
      trik: 'Kenali pola n(n + 1) dari bilangan pronik: 2, 6, 12, 20, 30, ...'
    },
    {
      id: 'lpdp-p1-kua-15',
      level: 'sulit',
      tanya: 'Suku ke-n suatu barisan dirumuskan Un = n² + 3n. Selisih U8 − U7 adalah ...',
      opsi: ['14', '15', '16', '18', '20'],
      kunci: 3,
      bahas: [
        'Hitung U8 = 8² + 3(8) = 64 + 24 = 88.',
        'Hitung U7 = 7² + 3(7) = 49 + 21 = 70.',
        'Selisih U8 − U7 = 88 − 70 = 18.',
        'Cara lain: U8 − U7 = (8² − 7²) + 3(8 − 7) = 15 + 3 = 18. Opsi 15 hanya menghitung selisih kuadrat dan lupa suku 3n.'
      ],
      trik: 'Selisih suku berurutan dapat dihitung dari (n² − (n−1)²) + 3.'
    },

    // ── Perbandingan, kecepatan, pekerjaan (16–19) ──
    {
      id: 'lpdp-p1-kua-16',
      level: 'mudah',
      tanya: 'Uang Andi dan Budi berbanding 3 : 5. Jika selisih uang mereka Rp40.000, jumlah uang mereka adalah ...',
      opsi: ['Rp160.000', 'Rp60.000', 'Rp100.000', 'Rp200.000', 'Rp240.000'],
      kunci: 0,
      bahas: [
        'Selisih perbandingan = 5 − 3 = 2 bagian, dan 2 bagian ini bernilai Rp40.000.',
        'Nilai 1 bagian = Rp40.000 ÷ 2 = Rp20.000.',
        'Jumlah perbandingan = 3 + 5 = 8 bagian, sehingga jumlah uang = 8 × Rp20.000 = Rp160.000.',
        'Periksa: Andi = 3 × 20.000 = Rp60.000, Budi = 5 × 20.000 = Rp100.000, selisih Rp40.000 dan jumlah Rp160.000. Opsi Rp60.000 hanya uang Andi.'
      ],
      trik: 'Cari nilai satu bagian dari selisih perbandingan, lalu kalikan jumlah bagian.'
    },
    {
      id: 'lpdp-p1-kua-17',
      level: 'sedang',
      tanya: 'Sebuah mobil menempuh 150 km dalam 2 jam, lalu 90 km dalam 1 jam berikutnya. Kecepatan rata-rata mobil selama perjalanan itu adalah ...',
      opsi: ['75 km/jam', '78 km/jam', '80 km/jam', '85 km/jam', '90 km/jam'],
      kunci: 2,
      bahas: [
        'Total jarak = 150 + 90 = 240 km.',
        'Total waktu = 2 + 1 = 3 jam.',
        'Kecepatan rata-rata = total jarak ÷ total waktu = 240 ÷ 3 = 80 km/jam.',
        'Opsi 75 km/jam adalah kecepatan segmen pertama, bukan kecepatan rata-rata; rata-rata kecepatan tiap segmen (75 dan 90) juga tidak boleh dirata-ratakan langsung karena waktunya berbeda. Kecepatan rata-rata selalu total jarak dibagi total waktu.'
      ],
      trik: 'Kecepatan rata-rata = total jarak ÷ total waktu, bukan rata-rata kecepatan tiap segmen.'
    },
    {
      id: 'lpdp-p1-kua-18',
      level: 'sedang',
      tanya: 'Pipa A dapat mengisi penuh sebuah bak dalam 12 jam, sedangkan pipa B dalam 18 jam. Jika kedua pipa dibuka bersamaan, bak akan penuh dalam waktu ...',
      opsi: ['6 jam', '7 jam', '7,2 jam', '7,5 jam', '8 jam'],
      kunci: 2,
      bahas: [
        'Laju pipa A = 1/12 bak per jam dan pipa B = 1/18 bak per jam.',
        'Laju bersama = 1/12 + 1/18 = 3/36 + 2/36 = 5/36 bak per jam.',
        'Waktu bersama = 1 ÷ (5/36) = 36/5 = 7,2 jam.',
        'Opsi 7,5 jam muncul jika memakai 1/12 + 1/18 = 2/15 (salah samakan penyebut); opsi 8 jam berasal dari perkiraan 1/(1/12 + 1/24).'
      ],
      trik: 'Untuk dua pekerja: waktu bersama = (a × b)/(a + b) = (12 × 18)/30 = 7,2 jam.'
    },
    {
      id: 'lpdp-p1-kua-19',
      level: 'sulit',
      tanya: 'Ayu dapat menyelesaikan sebuah pekerjaan dalam 6 hari, sedangkan Budi dalam 4 hari. Mereka bekerja bersama selama 2 hari, lalu sisanya dikerjakan Budi sendiri. Total hari yang dibutuhkan untuk menyelesaikan pekerjaan itu adalah ...',
      opsi: ['2 hari', '2 1/4 hari', '2 1/2 hari', '2 3/4 hari', '2 2/3 hari'],
      kunci: 4,
      bahas: [
        'Laju Ayu = 1/6 pekerjaan per hari dan laju Budi = 1/4 pekerjaan per hari.',
        'Laju bersama = 1/6 + 1/4 = 2/12 + 3/12 = 5/12 pekerjaan per hari. Dalam 2 hari, selesai 2 × 5/12 = 5/6 pekerjaan.',
        'Sisa pekerjaan = 1 − 5/6 = 1/6. Budi mengerjakannya sendiri: (1/6) ÷ (1/4) = 4/6 = 2/3 hari.',
        'Total = 2 + 2/3 = 2 2/3 hari. Opsi 2 1/2 hari muncul bila laju Budi keliru dipakai 1/3 ((1/6) ÷ (1/3) = 1/2 hari tambahan); opsi 2 3/4 hari muncul bila sisa dikira 1/4 dan laju Budi 1/3 ((1/4) ÷ (1/3) = 3/4 hari tambahan); opsi 2 hari dan 2 1/4 hari tidak sesuai hitungan.'
      ],
      trik: 'Hitung bagian pekerjaan yang selesai bersama, lalu bagi sisanya dengan laju pekerja yang melanjutkan.'
    },

    // ── Statistika & peluang (20–22) ──
    {
      id: 'lpdp-p1-kua-20',
      level: 'mudah',
      tanya: 'Median dari data 12, 7, 9, 15, 8, 11, 13 adalah ...',
      opsi: ['8', '9', '10', '11', '13'],
      kunci: 3,
      bahas: [
        'Urutkan data dari terkecil: 7, 8, 9, 11, 12, 13, 15.',
        'Banyak data = 7 (ganjil), sehingga median adalah data ke-(7 + 1)/2 = data ke-4.',
        'Data ke-4 adalah 11.',
        'Opsi 12 adalah data setelah median pada urutan, sedangkan 9 adalah data ke-3; median harus diambil dari data terurut, bukan urutan asli.'
      ],
      trik: 'Untuk n ganjil, median = data ke-(n + 1)/2 setelah diurutkan.'
    },
    {
      id: 'lpdp-p1-kua-21',
      level: 'sedang',
      tanya: 'Rata-rata nilai 20 siswa adalah 75. Setelah 5 siswa baru ikut bergabung, rata-rata nilai seluruh siswa menjadi 77. Rata-rata nilai 5 siswa baru tersebut adalah ...',
      opsi: ['80', '85', '87', '88', '90'],
      kunci: 1,
      bahas: [
        'Jumlah nilai 20 siswa awal = 20 × 75 = 1.500.',
        'Jumlah nilai seluruh 25 siswa = 25 × 77 = 1.925.',
        'Jumlah nilai 5 siswa baru = 1.925 − 1.500 = 425, sehingga rata-ratanya = 425 ÷ 5 = 85.',
        'Opsi 80 muncul bila rata-rata kedua kelompok dikira (75 + 77)/2 = 76, lalu total 25 × 76 = 1.900 sehingga (1.900 − 1.500) ÷ 5 = 80; opsi 87 berasal dari 77 + (77 − 75) × 5 yang salah konsep; 88 dan 90 tidak sesuai total 425.'
      ],
      trik: 'Gunakan total nilai: total baru − total lama = jumlah nilai kelompok baru.'
    },
    {
      id: 'lpdp-p1-kua-22',
      level: 'sulit',
      tanya: 'Sebuah kotak berisi 5 bola merah dan 7 bola biru. Jika diambil 2 bola sekaligus secara acak, peluang kedua bola yang terambil berwarna merah adalah ...',
      opsi: ['5/33', '5/36', '1/6', '10/33', '25/144'],
      kunci: 0,
      bahas: [
        'Banyak cara mengambil 2 bola dari 12 bola: C(12, 2) = (12 × 11)/2 = 66.',
        'Banyak cara mengambil 2 bola merah dari 5 bola merah: C(5, 2) = (5 × 4)/2 = 10.',
        'Peluang = 10/66 = 5/33.',
        'Opsi 25/144 muncul jika pengambilan dianggap dengan pengembalian (5/12 × 5/12), sedangkan 10/33 lupa membagi 10 dan 66 dengan 2; 5/36 berasal dari mengira total cara 72.'
      ],
      trik: 'Pengambilan sekaligus = tanpa pengembalian; gunakan kombinasi C(n, r).'
    },

    // ── Interpretasi data (23–25, memakai tabel stimulus) ──
    {
      id: 'lpdp-p1-kua-23',
      level: 'mudah',
      tanya: 'Berdasarkan tabel produksi dua produk selama lima bulan, total produksi Produk A adalah ... unit.',
      opsi: ['230', '240', '250', '260', '270'],
      kunci: 2,
      stimulus: 'lpdp-kua-p1-tabel-produksi',
      bahas: [
        'Ambil kolom Produk A: Januari 40, Februari 50, Maret 45, April 60, Mei 55.',
        'Jumlahkan: 40 + 50 = 90; 90 + 45 = 135; 135 + 60 = 195; 195 + 55 = 250.',
        'Jadi total produksi Produk A = 250 unit.',
        'Opsi 240 muncul jika salah menjumlahkan satu bulan (misalnya April dibaca 50), dan 270 jika angka Mei dianggap 75.'
      ],
      trik: 'Jumlahkan kolom satu per satu dan cek ulang dengan mengelompokkan pasangan.'
    },
    {
      id: 'lpdp-p1-kua-24',
      level: 'sedang',
      tanya: 'Berdasarkan tabel produksi dua produk selama lima bulan, selisih total produksi Produk A dan Produk B adalah ... unit.',
      opsi: ['50', '55', '60', '65', '70'],
      kunci: 4,
      stimulus: 'lpdp-kua-p1-tabel-produksi',
      bahas: [
        'Total Produk A = 40 + 50 + 45 + 60 + 55 = 250 unit.',
        'Total Produk B = 30 + 35 + 40 + 30 + 45 = 180 unit.',
        'Selisih = 250 − 180 = 70 unit.',
        'Opsi 60 muncul jika total B salah dihitung 190 (misalnya Februari dibaca 45), sedangkan 65 berasal dari total A yang dikurangi 5 secara keliru.'
      ],
      trik: 'Hitung total tiap kolom lebih dulu, baru kurangkan.'
    },
    {
      id: 'lpdp-p1-kua-25',
      level: 'sulit',
      tanya: 'Berdasarkan tabel produksi dua produk selama lima bulan, persentase kenaikan produksi Produk B dari April ke Mei adalah ...',
      opsi: ['20%', '30%', '40%', '50%', '60%'],
      kunci: 3,
      stimulus: 'lpdp-kua-p1-tabel-produksi',
      bahas: [
        'Produk B bulan April = 30 unit dan bulan Mei = 45 unit.',
        'Kenaikan = 45 − 30 = 15 unit.',
        'Persentase kenaikan = (kenaikan ÷ nilai April) × 100% = (15/30) × 100% = 50%.',
        'Opsi 30% muncul jika membagi kenaikan dengan nilai Mei (15/45 ≈ 33%) lalu dibulatkan keliru atau salah menempatkan desimal. Pembagi yang benar adalah nilai awal (April), yaitu 30.'
      ],
      trik: 'Persentase perubahan = (nilai baru − nilai lama) ÷ nilai lama × 100%.'
    }
  ]
});

BELAJAR_PAKET('lpdp', 2, 'KUA', {
  stimulus: [
    {
      id: 'lpdp-kua-p2-tabel-pengunjung',
      jenis: 'bacaan',
      judul: 'Jumlah pengunjung perpustakaan selama lima hari',
      teks: [
        'Hari | Jumlah pengunjung',
        'Senin | 20',
        'Selasa | 25',
        'Rabu | 30',
        'Kamis | 40',
        'Jumat | 35'
      ]
    }
  ],
  soal: [
    // ── Aritmetika & persen (1–5) ──
    {
      id: 'lpdp-p2-kua-01',
      level: 'mudah',
      tanya: 'Hasil dari 24 + 18 ÷ 3 − 5 × 2 adalah ...',
      opsi: ['20', '4', '16', '28', '40'],
      kunci: 0,
      bahas: [
        'Kerjakan pembagian dan perkalian lebih dulu: 18 ÷ 3 = 6 dan 5 × 2 = 10.',
        'Persamaan menjadi 24 + 6 − 10.',
        'Hitung dari kiri: 30 − 10 = 20.',
        'Opsi 4 muncul jika dihitung (24 + 18) ÷ 3 − 10 = 4 (mengabaikan urutan operasi), dan 40 muncul jika tanda pengurangan dianggap penjumlahan (24 + 6 + 10).'
      ],
      trik: 'Urutan operasi: kali/bagi dulu, lalu tambah/kurang dari kiri ke kanan.'
    },
    {
      id: 'lpdp-p2-kua-02',
      level: 'mudah',
      tanya: 'Setelah diskon 60%, harga sebuah jaket menjadi Rp72.000. Harga jaket sebelum diskon adalah ...',
      opsi: ['Rp108.000', 'Rp120.000', 'Rp150.000', 'Rp180.000', 'Rp200.000'],
      kunci: 3,
      bahas: [
        'Diskon 60% berarti harga akhir adalah 40% dari harga awal.',
        'Harga awal = Rp72.000 ÷ 0,4 = Rp180.000.',
        'Periksa: 60% × Rp180.000 = Rp108.000, sehingga harga setelah diskon = Rp180.000 − Rp108.000 = Rp72.000.',
        'Rp108.000 adalah besar diskonnya, bukan harga awal; Rp120.000 muncul jika membagi dengan 0,6 (mengira diskon 40%).'
      ],
      trik: 'Harga awal = harga setelah diskon ÷ (1 − persen diskon).'
    },
    {
      id: 'lpdp-p2-kua-03',
      level: 'mudah',
      tanya: 'Setelah harga sebuah barang naik 15%, harganya menjadi Rp276.000. Harga barang sebelum kenaikan adalah ...',
      opsi: ['Rp220.000', 'Rp240.000', 'Rp250.000', 'Rp260.000', 'Rp270.000'],
      kunci: 1,
      bahas: [
        'Harga setelah naik 15% berarti 115% dari harga awal.',
        'Harga awal = Rp276.000 ÷ 1,15 = Rp240.000.',
        'Periksa: 15% × Rp240.000 = Rp36.000, sehingga Rp240.000 + Rp36.000 = Rp276.000.',
        'Rp260.000 tidak sesuai perhitungan: 276.000 − 15% × 276.000 = Rp234.600, bukan Rp260.000; persentase kenaikan dihitung dari harga awal, bukan harga akhir.'
      ],
      trik: 'Jika diketahui harga setelah naik, bagi dengan (1 + persen kenaikan).'
    },
    {
      id: 'lpdp-p2-kua-04',
      level: 'sedang',
      tanya: 'Sebuah pabrik memproduksi 1.200 unit. Sebanyak 55% merupakan produk kelas A. Dari produk kelas A, 25% rusak; dari produk bukan kelas A, 10% rusak. Banyak unit yang rusak adalah ...',
      opsi: ['165', '180', '195', '210', '219'],
      kunci: 4,
      bahas: [
        'Produk kelas A = 55% × 1.200 = 660 unit; produk bukan kelas A = 1.200 − 660 = 540 unit.',
        'Yang rusak dari kelas A = 25% × 660 = 165 unit.',
        'Yang rusak dari bukan kelas A = 10% × 540 = 54 unit.',
        'Total rusak = 165 + 54 = 219 unit. Opsi 165 hanya menghitung kerusakan kelas A, sedangkan 180 berasal dari 15% × 1.200 yang mencampur kedua persentase secara keliru.'
      ],
      trik: 'Pecah populasi menjadi dua kelompok, hitung kerusakan tiap kelompok, lalu jumlahkan.'
    },
    {
      id: 'lpdp-p2-kua-05',
      level: 'sulit',
      tanya: 'Sebanyak 30 liter larutan A berkadar 20% dicampur dengan 20 liter larutan B berkadar 5%. Kadar zat terlarut dalam campuran tersebut adalah ...',
      opsi: ['14%', '10%', '12%', '15%', '16%'],
      kunci: 0,
      bahas: [
        'Zat terlarut dari larutan A = 20% × 30 = 6 liter.',
        'Zat terlarut dari larutan B = 5% × 20 = 1 liter.',
        'Total zat terlarut = 6 + 1 = 7 liter; total volume campuran = 30 + 20 = 50 liter.',
        'Kadar campuran = 7/50 × 100% = 14%. Opsi 15% akan membutuhkan 7,5 liter zat terlarut, padahal campuran hanya mengandung 7 liter; opsi 12% muncul bila zat dari larutan B lupa dihitung (6/50 = 12%); opsi 10% dan 16% tidak sesuai hitungan.'
      ],
      trik: 'Kadar campuran = total zat terlarut ÷ total volume, bukan rata-rata kadar.'
    },

    // ── Aljabar (6–10) ──
    {
      id: 'lpdp-p2-kua-06',
      level: 'mudah',
      tanya: 'Bentuk sederhana dari 2(x + 3) + x adalah ...',
      opsi: ['3x + 3', '3x + 6', '2x + 6', '3x - 6', '2x + 3'],
      kunci: 1,
      bahas: [
        'Uraikan 2(x + 3) menjadi 2x + 6.',
        'Tambahkan x: 2x + 6 + x = (2x + x) + 6 = 3x + 6.',
        'Opsi 3x + 3 muncul jika 2 dikalikan hanya pada x (lupa mengalikan 3), sedangkan 2x + 6 muncul jika suku x di luar kurung tidak dijumlahkan.'
      ],
      trik: 'Kalikan setiap suku di dalam kurung, lalu gabungkan suku sejenis.'
    },
    {
      id: 'lpdp-p2-kua-07',
      level: 'sedang',
      tanya: 'Nilai x yang memenuhi persamaan 3x + 4 = 2(x + 6) adalah ...',
      opsi: ['4', '5', '6', '7', '8'],
      kunci: 4,
      bahas: [
        'Uraikan ruas kanan: 3x + 4 = 2x + 12.',
        'Kumpulkan x: 3x − 2x = 12 − 4, sehingga x = 8.',
        'Periksa: 3(8) + 4 = 28 dan 2(8 + 6) = 28, jadi memenuhi.',
        'Opsi 4, 5, 6, dan 7 tidak memenuhi persamaan: 3(4) + 4 = 16 ≠ 20, 3(5) + 4 = 19 ≠ 22, 3(6) + 4 = 22 ≠ 24, dan 3(7) + 4 = 25 ≠ 26 (ruas kanan 2(x + 6)).'
      ],
      trik: 'Uraikan kurung di kedua ruas sebelum memindahkan suku.'
    },
    {
      id: 'lpdp-p2-kua-08',
      level: 'sedang',
      tanya: 'Diketahui sistem persamaan 2a + b = 10 dan a − b = 2. Nilai a + b adalah ...',
      opsi: ['4', '5', '6', '7', '8'],
      kunci: 2,
      bahas: [
        'Jumlahkan kedua persamaan: (2a + b) + (a − b) = 10 + 2, sehingga 3a = 12 dan a = 4.',
        'Substitusi ke a − b = 2: 4 − b = 2, maka b = 2.',
        'Nilai a + b = 4 + 2 = 6.',
        'Opsi 2 hanya nilai b, sedangkan 8 berasal dari a × b = 4 × 2; keduanya bukan a + b.'
      ],
      trik: 'Koefisien b berlawanan tanda, jadi jumlahkan kedua persamaan untuk eliminasi.'
    },
    {
      id: 'lpdp-p2-kua-09',
      level: 'sulit',
      tanya: 'Harga 4 buku dan 2 pulpen adalah Rp240.000, sedangkan harga 2 buku dan 3 pulpen adalah Rp160.000. Harga satu buku adalah ...',
      opsi: ['Rp40.000', 'Rp45.000', 'Rp50.000', 'Rp55.000', 'Rp60.000'],
      kunci: 2,
      bahas: [
        'Misalkan harga buku = b dan pulpen = p, maka 4b + 2p = 240.000 dan 2b + 3p = 160.000.',
        'Kalikan persamaan kedua dengan 2: 4b + 6p = 320.000. Kurangi dengan persamaan pertama: 4p = 80.000, sehingga p = 20.000.',
        'Substitusi ke 2b + 3p = 160.000: 2b + 60.000 = 160.000, maka 2b = 100.000 dan b = 50.000.',
        'Periksa: 4(50.000) + 2(20.000) = 240.000 dan 2(50.000) + 3(20.000) = 160.000. Opsi Rp40.000 adalah harga dua pulpen (2 × Rp20.000), bukan harga satu buku; Rp45.000, Rp55.000, dan Rp60.000 tidak sesuai eliminasi.'
      ],
      trik: 'Eliminasi salah satu variabel dengan menyamakan koefisiennya.'
    },
    {
      id: 'lpdp-p2-kua-10',
      level: 'sedang',
      tanya: 'Jika a = −3 dan b = 2, nilai dari a² + 2ab adalah ...',
      opsi: ['-21', '-9', '-5', '-3', '3'],
      kunci: 3,
      bahas: [
        'Hitung a² = (−3)² = 9.',
        'Hitung 2ab = 2(−3)(2) = −12.',
        'Jumlahkan: 9 + (−12) = −3.',
        'Opsi −21 muncul jika a² dianggap −9 (−9 + (−12) = −21); opsi 3 muncul bila 2ab dikira −6 (9 − 6 = 3); opsi −9 dan −5 tidak sesuai hitungan.'
      ],
      trik: 'Kuadrat bilangan negatif positif; hasil kali bilangan negatif dan positif bertanda negatif.'
    },

    // ── Deret (11–15) ──
    {
      id: 'lpdp-p2-kua-11',
      level: 'mudah',
      tanya: 'Barisan aritmetika memiliki suku pertama 12 dan beda 4. Suku ke-12 barisan tersebut adalah ...',
      opsi: ['56', '48', '52', '60', '64'],
      kunci: 0,
      bahas: [
        'Rumus: Un = a + (n − 1)b.',
        'Dengan a = 12, b = 4, dan n = 12: U12 = 12 + 11 × 4.',
        'U12 = 12 + 44 = 56.',
        'Opsi 60 berasal dari 12 + 12 × 4 (mengira ada 12 langkah), sedangkan 52 berasal dari 12 + 10 × 4.'
      ],
      trik: 'Dari suku ke-1 ke suku ke-12 ada 11 kali penambahan beda.'
    },
    {
      id: 'lpdp-p2-kua-12',
      level: 'sedang',
      tanya: 'Barisan aritmetika memiliki suku pertama 4, beda 3, dan terdiri atas 15 suku. Jumlah seluruh suku barisan tersebut adalah ...',
      opsi: ['350', '360', '375', '390', '400'],
      kunci: 2,
      bahas: [
        'Suku terakhir U15 = 4 + (15 − 1) × 3 = 4 + 42 = 46.',
        'Jumlah deret aritmetika: S15 = 15(4 + 46)/2.',
        'S15 = 15 × 50/2 = 15 × 25 = 375.',
        'Opsi 350 muncul bila banyak suku dikira 14 (14 × (4 + 46)/2 = 350), sedangkan 360 = 15 × 24 dari rata-rata yang salah; 390 dan 400 tidak sesuai hasil 375.'
      ],
      trik: 'Sn = n × (suku pertama + suku terakhir)/2.'
    },
    {
      id: 'lpdp-p2-kua-13',
      level: 'sedang',
      tanya: 'Perhatikan barisan 2, 5, 10, 17, 26, ... Suku ke-10 barisan tersebut adalah ...',
      opsi: ['82', '90', '99', '100', '101'],
      kunci: 4,
      bahas: [
        'Selisih antarsuku: 3, 5, 7, 9, ... sehingga selisihnya bilangan ganjil yang bertambah 2.',
        'Pola suku ke-n adalah n² + 1: 1² + 1 = 2, 2² + 1 = 5, 3² + 1 = 10, dan seterusnya.',
        'Maka U10 = 10² + 1 = 101.',
        'Opsi 100 muncul jika lupa menambah 1 (hanya 10²), dan 99 berasal dari 10² − 1.'
      ],
      trik: 'Bilangan 2, 5, 10, 17, 26 adalah bilangan kuadrat ditambah 1.'
    },
    {
      id: 'lpdp-p2-kua-14',
      level: 'sedang',
      tanya: 'Suatu deret geometri tak hingga memiliki suku pertama 16 dan rasio 2/3. Jumlah tak hingga deret tersebut adalah ...',
      opsi: ['36', '48', '54', '64', '72'],
      kunci: 1,
      bahas: [
        'Syarat deret geometri tak hingga konvergen adalah |r| < 1; di sini r = 2/3 memenuhi.',
        'Rumus jumlah tak hingga: S∞ = a/(1 − r).',
        'S∞ = 16/(1 − 2/3) = 16/(1/3) = 48.',
        'Opsi 36, 54, dan 72 tidak sesuai hitungan (bila penyebutnya keliru 2/3, hasilnya 24, bukan 54); opsi 64 muncul bila r dikira 3/4 (16 ÷ 1/4 = 64).'
      ],
      trik: 'S∞ = a ÷ (1 − r) untuk |r| < 1.'
    },
    {
      id: 'lpdp-p2-kua-15',
      level: 'sulit',
      tanya: 'Sebuah bola dijatuhkan dari ketinggian 12 m. Setelah menyentuh lantai, bola memantul hingga mencapai 1/3 dari ketinggian sebelumnya, dan seterusnya. Panjang seluruh lintasan bola sampai berhenti adalah ...',
      opsi: ['18 m', '20 m', '22 m', '24 m', '30 m'],
      kunci: 3,
      bahas: [
        'Jatuh pertama = 12 m. Pantulan pertama naik 1/3 × 12 = 4 m lalu turun 4 m, pantulan berikutnya 4/3 m naik dan turun, dan seterusnya.',
        'Lintasan pantulan = 2 × (4 + 4/3 + 4/9 + ...). Deret geometri tak hingga dengan a = 4 dan r = 1/3 memiliki jumlah 4/(1 − 1/3) = 4/(2/3) = 6 m.',
        'Total lintasan = 12 + 2 × 6 = 24 m.',
        'Opsi 18 m muncul jika lintasan pantulan dihitung hanya naik (12 + 6), dan 30 m berasal dari menjumlahkan 12 + 2 × 9 (rasio keliru 1/2).'
      ],
      trik: 'Total lintasan = jatuh awal + 2 × jumlah deret tak hingga pantulan.'
    },

    // ── Perbandingan, kecepatan, pekerjaan (16–19) ──
    {
      id: 'lpdp-p2-kua-16',
      level: 'mudah',
      tanya: 'Sebuah sepeda motor menempuh jarak 54 km dengan 6 liter bensin. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 135 km?',
      opsi: ['15 liter', '9 liter', '12 liter', '18 liter', '21 liter'],
      kunci: 0,
      bahas: [
        'Konsumsi bensin = 54 km ÷ 6 liter = 9 km per liter.',
        'Bensin yang dibutuhkan = 135 km ÷ 9 km/liter = 15 liter.',
        'Cara lain: perbandingan 135/54 = 2,5, sehingga bensin = 2,5 × 6 = 15 liter.',
        'Opsi 9 liter adalah konsumsi per liter (9 km/liter), bukan jumlah liter; opsi 12 liter muncul jika 135/54 dibulatkan menjadi 2.'
      ],
      trik: 'Perbandingan senilai: km/liter tetap, jadi liter = jarak ÷ (km per liter).'
    },
    {
      id: 'lpdp-p2-kua-17',
      level: 'sedang',
      tanya: 'Sebuah mobil melaju dengan kecepatan 45 km/jam selama 24 menit. Jarak yang ditempuh mobil tersebut adalah ...',
      opsi: ['12 km', '18 km', '20 km', '24 km', '27 km'],
      kunci: 1,
      bahas: [
        'Ubah waktu ke jam: 24 menit = 24/60 jam = 0,4 jam.',
        'Jarak = kecepatan × waktu = 45 × 0,4 = 18 km.',
        'Periksa: 18 km dalam 0,4 jam setara 18/0,4 = 45 km/jam.',
        'Opsi 20 km muncul jika 24 menit dianggap 0,44 jam, dan 27 km berasal dari memakai setengah jam (45 × 0,6).'
      ],
      trik: 'Samakan satuan waktu ke jam sebelum mengalikan dengan kecepatan km/jam.'
    },
    {
      id: 'lpdp-p2-kua-18',
      level: 'sulit',
      tanya: 'Dua mobil berangkat bersamaan pada pukul 06.00 dari dua kota yang berjarak 180 km dengan arah saling mendekat. Kecepatan mobil pertama 50 km/jam dan mobil kedua 40 km/jam. Kedua mobil bertemu pada pukul ...',
      opsi: ['08.00', '08.15', '08.20', '08.30', '08.45'],
      kunci: 0,
      bahas: [
        'Karena bergerak saling mendekat, kecepatan relatif = 50 + 40 = 90 km/jam.',
        'Waktu bertemu = jarak ÷ kecepatan relatif = 180 ÷ 90 = 2 jam.',
        'Berangkat pukul 06.00, sehingga bertemu pukul 06.00 + 2 jam = 08.00.',
        'Opsi 08.30 dan 08.45 tidak sesuai hitungan: 08.30 berarti 2,5 jam (kecepatan relatif 180 ÷ 2,5 = 72 km/jam), padahal kecepatan relatifnya 90 km/jam; 08.15 dan 08.20 juga tidak sesuai waktu 2 jam.'
      ],
      trik: 'Untuk arah berlawanan, jumlahkan kecepatan; waktu bertemu = jarak ÷ (v1 + v2).'
    },
    {
      id: 'lpdp-p2-kua-19',
      level: 'sulit',
      tanya: 'A dapat menyelesaikan pekerjaan dalam 10 hari, sedangkan B dalam 15 hari. Mereka bekerja bersama selama 3 hari, lalu B berhenti dan A menyelesaikan sisanya. Total hari yang dibutuhkan untuk menyelesaikan pekerjaan itu adalah ...',
      opsi: ['6 hari', '6,5 hari', '7 hari', '7,5 hari', '8 hari'],
      kunci: 4,
      bahas: [
        'Laju A = 1/10 pekerjaan per hari dan laju B = 1/15 pekerjaan per hari.',
        'Laju bersama = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 pekerjaan per hari. Dalam 3 hari, selesai 3 × 1/6 = 1/2 pekerjaan.',
        'Sisa pekerjaan = 1/2, dikerjakan A sendiri: (1/2) ÷ (1/10) = 5 hari.',
        'Total = 3 + 5 = 8 hari. Opsi 6 hari muncul bila sisa 1/2 dikerjakan bersama lagi (3 + 3 = 6); opsi 6,5 hari, 7 hari, dan 7,5 hari tidak sesuai perhitungan (sisa 1/2 oleh A sendiri = 5 hari).'
      ],
      trik: 'Hitung bagian yang selesai bersama, lalu bagi sisa dengan laju pekerja yang melanjutkan.'
    },

    // ── Statistika & peluang (20–22) ──
    {
      id: 'lpdp-p2-kua-20',
      level: 'sedang',
      tanya: 'Rata-rata dari data 10, 12, 14, 15, 16, 18, 13 adalah ...',
      opsi: ['10', '12', '13', '14', '16'],
      kunci: 3,
      bahas: [
        'Jumlahkan semua data: 10 + 12 + 14 + 15 + 16 + 18 + 13 = 98.',
        'Banyak data = 7.',
        'Rata-rata = 98 ÷ 7 = 14.',
        'Opsi 10, 12, 13, dan 16 hanyalah sebagian data, bukan rata-rata; median data terurut (10, 12, 13, 14, 15, 16, 18) juga 14, sehingga tidak ada opsi lain yang sama dengan 98 ÷ 7.'
      ],
      trik: 'Rata-rata = jumlah seluruh data ÷ banyak data.'
    },
    {
      id: 'lpdp-p2-kua-21',
      level: 'mudah',
      tanya: 'Sebuah kantong berisi 6 bola merah dan 9 bola biru. Jika diambil satu bola secara acak, peluang terambilnya bola biru adalah ...',
      opsi: ['1/6', '1/5', '2/5', '1/2', '3/5'],
      kunci: 4,
      bahas: [
        'Total bola = 6 + 9 = 15.',
        'Banyak bola biru = 9.',
        'Peluang bola biru = 9/15 = 3/5.',
        'Opsi 2/5 adalah peluang bola merah (6/15), sedangkan 1/2 muncul jika jumlah bola dianggap 18 atau salah hitung total.'
      ],
      trik: 'Peluang = banyak kejadian yang diinginkan ÷ banyak seluruh kemungkinan; sederhanakan pecahannya.'
    },
    {
      id: 'lpdp-p2-kua-22',
      level: 'sulit',
      tanya: 'Tiga keping koin dilempar bersamaan. Peluang muncul tepat dua sisi gambar adalah ...',
      opsi: ['1/4', '3/8', '1/2', '5/8', '3/4'],
      kunci: 1,
      bahas: [
        'Ruang sampel tiga koin memiliki 2³ = 8 hasil yang sama mungkin.',
        'Kejadian tepat dua gambar: GGA, GAG, AGG, sehingga ada C(3, 2) = 3 hasil.',
        'Peluang = 3/8.',
        'Opsi 1/2 muncul jika mengira ruang sampelnya 4 hasil seperti dua koin, sedangkan 5/8 muncul jika salah menghitung banyak hasil yang memuat gambar. Ruang sampel tiga koin tetap 8 hasil, dan tepat dua gambar hanya 3 hasil.'
      ],
      trik: 'Tepat dua gambar dari tiga koin = C(3, 2)/2³ = 3/8.'
    },

    // ── Interpretasi data (23–25, memakai tabel stimulus) ──
    {
      id: 'lpdp-p2-kua-23',
      level: 'mudah',
      tanya: 'Berdasarkan tabel jumlah pengunjung perpustakaan selama lima hari, jumlah pengunjung dari Senin sampai Rabu adalah ... orang.',
      opsi: ['65', '70', '75', '80', '85'],
      kunci: 2,
      stimulus: 'lpdp-kua-p2-tabel-pengunjung',
      bahas: [
        'Ambil data Senin, Selasa, dan Rabu: 20, 25, dan 30.',
        'Jumlahkan: 20 + 25 + 30 = 75.',
        'Jadi jumlah pengunjung Senin sampai Rabu adalah 75 orang.',
        'Opsi 70 muncul jika Selasa dibaca 20, sedangkan 80 jika Rabu dibaca 35 (tertukar dengan data Jumat).'
      ],
      trik: 'Jumlahkan hanya hari yang diminta, lalu periksa ulang setiap angka dari tabel.'
    },
    {
      id: 'lpdp-p2-kua-24',
      level: 'sedang',
      tanya: 'Berdasarkan tabel jumlah pengunjung perpustakaan selama lima hari, rata-rata pengunjung per hari adalah ... orang.',
      opsi: ['25', '27', '28', '30', '32'],
      kunci: 3,
      stimulus: 'lpdp-kua-p2-tabel-pengunjung',
      bahas: [
        'Jumlahkan seluruh data: 20 + 25 + 30 + 40 + 35 = 150.',
        'Banyak hari = 5.',
        'Rata-rata = 150 ÷ 5 = 30 orang per hari.',
        'Opsi 28 muncul jika total dihitung 140 (misalnya Kamis dibaca 30), sedangkan 32 jika salah membagi 150 dengan 4,7 atau salah menjumlahkan.'
      ],
      trik: 'Rata-rata = jumlah seluruh data ÷ banyak data.'
    },
    {
      id: 'lpdp-p2-kua-25',
      level: 'sedang',
      tanya: 'Berdasarkan tabel jumlah pengunjung perpustakaan selama lima hari, persentase kenaikan jumlah pengunjung dari Senin ke Selasa adalah ...',
      opsi: ['15%', '20%', '25%', '30%', '35%'],
      kunci: 2,
      stimulus: 'lpdp-kua-p2-tabel-pengunjung',
      bahas: [
        'Pengunjung Senin = 20 orang dan Selasa = 25 orang.',
        'Kenaikan = 25 − 20 = 5 orang.',
        'Persentase kenaikan = (5 ÷ 20) × 100% = 25%.',
        'Opsi 20% muncul jika membagi kenaikan dengan nilai Selasa (5/25), sedangkan 5% adalah kenaikan dalam poin persentase jika lupa mengalikan 100 dengan benar.'
      ],
      trik: 'Persentase kenaikan = (nilai baru − nilai lama) ÷ nilai lama × 100%.'
    }
  ]
});
