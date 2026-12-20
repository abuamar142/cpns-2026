BELAJAR_TOPIK('lpdp', 'KUA', [
  {
    id: 'aritmetika-persen',
    judul: 'Aritmetika: Pecahan, Persen, Untung–Rugi, dan Bunga',
    ringkas: 'Operasi pecahan, diskon beruntun, persentase untung–rugi, serta bunga tunggal dalam soal cerita.',
    materi: [
      {
        judul: 'Pecahan: operasi dan penyederhanaan',
        blok: [
          { p: 'Pecahan dapat dijumlahkan, dikurangkan, dikalikan, dan dibagi dengan aturan tetap. Menyamakan penyebut dan menyederhanakan hasil lebih dulu membuat hitungan jauh lebih ringan.' },
          {
            tabel: {
              kolom: ['Operasi', 'Aturan', 'Contoh'],
              baris: [
                ['Penjumlahan/pengurangan', 'Samakan penyebut, lalu jumlahkan atau kurangkan pembilangnya', '3/4 + 1/6 = 9/12 + 2/12 = 11/12'],
                ['Perkalian', 'Pembilang × pembilang, penyebut × penyebut', '2/3 × 9/10 = 18/30 = 3/5'],
                ['Pembagian', 'Kalikan dengan kebalikan pecahan kedua', '3/5 ÷ 2/7 = 3/5 × 7/2 = 21/10'],
                ['Pecahan campuran', 'Ubah ke pecahan tidak murni lebih dulu', '2 1/3 = 7/3'],
                ['Membandingkan pecahan', 'Silang-kalikan pembilang dengan penyebut lawannya', '3/4 vs 5/7: 3×7 = 21 > 5×4 = 20, jadi 3/4 lebih besar']
              ]
            }
          },
          { tip: 'Sebelum menghitung, sederhanakan atau coret faktor yang sama. Pada 18/30, membagi keduanya dengan 6 langsung memberi 3/5 tanpa perkalian besar.' },
          { awas: 'Penyebut tidak boleh dijumlahkan saat menambah pecahan: 1/2 + 1/3 bukan 2/5, melainkan 3/6 + 2/6 = 5/6.' }
        ]
      },
      {
        judul: 'Persen, diskon beruntun, untung–rugi, dan bunga tunggal',
        blok: [
          {
            tabel: {
              kolom: ['Konsep', 'Rumus', 'Catatan'],
              baris: [
                ['Persen dari nilai', 'bagian = persen × nilai', '20% dari 150 = 0,2 × 150 = 30'],
                ['Diskon beruntun', 'harga akhir = H × (1 − d₁) × (1 − d₂)', 'Diskon 20% lalu 10% setara 0,8 × 0,9 = 72% harga awal'],
                ['Untung/rugi', '% = (harga jual − harga beli) ÷ harga beli × 100%', 'Rugi 10% berarti harga jual 90% harga beli'],
                ['Bunga tunggal per tahun', 'bunga = pokok × persen × (bulan ÷ 12)', 'Bunga 6% per tahun selama 4 bulan = 2% dari pokok'],
                ['Nilai sebelum potongan', 'nilai awal = nilai akhir ÷ faktor pengali', 'Harga setelah diskon 25% adalah 75% harga awal']
              ]
            }
          },
          { tip: 'Ubah persen menjadi pecahan atau desimal yang akrab: 25% = 1/4, 12,5% = 1/8, 75% = 3/4, 80% = 4/5. Hitungan berubah menjadi pembagian sederhana.' },
          { awas: 'Diskon 20% lalu 20% tidak sama dengan diskon 40%: hasilnya 0,8 × 0,8 = 64%, sehingga diskon totalnya 36%.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-arit-01',
        level: 'mudah',
        tanya: 'Nilai dari 3/4 + 2/5 − 1/2 adalah ....',
        opsi: ['1/4', '7/20', '13/20', '23/20', '33/20'],
        kunci: 2,
        bahas: [
          'Samakan penyebut dengan KPK 4, 5, dan 2, yaitu 20: 3/4 = 15/20, 2/5 = 8/20, dan 1/2 = 10/20.',
          'Hitung pembilangnya: 15 + 8 − 10 = 13, sehingga hasilnya 13/20 atau 0,65.',
          'Opsi 7/20 salah tanda karena 2/5 dikurangkan (15 − 8); opsi 23/20 lupa mengurangi 1/2; opsi 33/20 menjumlahkan ketiganya; opsi 1/4 hanya menghitung 3/4 − 1/2.'
        ],
        trik: 'Ubah ke desimal bila ragu: 0,75 + 0,4 − 0,5 = 0,65 = 13/20.'
      },
      {
        id: 'lpdp-kua-arit-02',
        level: 'sedang',
        tanya: 'Sebuah tas berharga Rp250.000 mendapat diskon 20%, kemudian mendapat diskon tambahan 10% dari harga setelah diskon pertama. Harga akhir tas tersebut adalah ....',
        opsi: ['Rp175.000', 'Rp180.000', 'Rp185.000', 'Rp190.000', 'Rp200.000'],
        kunci: 1,
        bahas: [
          'Diskon pertama: Rp250.000 × (1 − 0,2) = Rp250.000 × 0,8 = Rp200.000.',
          'Diskon kedua dihitung dari harga baru: Rp200.000 × 0,9 = Rp180.000.',
          'Cara cepat: Rp250.000 × 0,8 × 0,9 = Rp250.000 × 0,72 = Rp180.000.',
          'Opsi Rp175.000 menjumlahkan diskon menjadi 30% (250.000 × 0,7), padahal diskon beruntun tidak dijumlahkan; opsi Rp200.000 berhenti setelah diskon pertama.'
        ],
        trik: 'Diskon beruntun dikalikan faktornya: 0,8 × 0,9 = 0,72, bukan 0,7.'
      },
      {
        id: 'lpdp-kua-arit-03',
        level: 'sulit',
        tanya: 'Seorang pedagang membeli 40 kg beras dengan harga Rp12.000 per kg. Ia menjual 30 kg dengan harga Rp15.000 per kg dan sisanya dengan harga Rp10.000 per kg. Persentase keuntungan atau kerugian pedagang tersebut adalah ....',
        opsi: ['Rugi 14,58%', 'Untung 12,73%', 'Untung 18,75%', 'Untung 25%', 'Untung 14,58%'],
        kunci: 4,
        bahas: [
          'Modal = 40 × Rp12.000 = Rp480.000.',
          'Pendapatan = 30 × Rp15.000 + 10 × Rp10.000 = Rp450.000 + Rp100.000 = Rp550.000.',
          'Karena pendapatan lebih besar daripada modal, pedagang untung Rp70.000. Persentase untung = Rp70.000 ÷ Rp480.000 × 100% ≈ 14,58%.',
          'Opsi 12,73% membagi untung dengan omzet Rp550.000, padahal persentase untung selalu dibagi harga beli. Opsi 18,75% muncul bila sisa 10 kg dianggap terjual Rp12.000 (untung Rp90.000), sedangkan 25% hanya menghitung untung beras yang dijual Rp15.000 per kg.'
        ],
        trik: 'Persentase untung/rugi = untung atau rugi ÷ harga beli × 100%, bukan ÷ harga jual.'
      },
      {
        id: 'lpdp-kua-arit-04',
        level: 'sedang',
        tanya: 'Uang sebesar Rp8.000.000 disimpan di bank dengan bunga tunggal 6% per tahun. Setelah berapa bulan uang itu menghasilkan bunga Rp320.000?',
        opsi: ['4 bulan', '8 bulan', '12 bulan', '16 bulan', '18 bulan'],
        kunci: 1,
        bahas: [
          'Bunga setahun = 6% × Rp8.000.000 = Rp480.000.',
          'Bunga sebulan = Rp480.000 ÷ 12 = Rp40.000.',
          'Lama menabung = Rp320.000 ÷ Rp40.000 = 8 bulan. Cek: 8.000.000 × 6% × 8/12 = Rp320.000.',
          'Opsi 4 bulan muncul bila 320.000 ÷ 8.000.000 = 4% lalu langsung dianggap 4 bulan (lupa bunga 6% per tahun). Opsi 18 bulan muncul bila 320.000 dianggap bunga setahun sehingga 480.000 ÷ 320.000 = 1,5 tahun.'
        ],
        trik: 'Ubah persen tahunan menjadi bunga per bulan lebih dulu: 6% ÷ 12 = 0,5% per bulan = Rp40.000.'
      },
      {
        id: 'lpdp-kua-arit-05',
        level: 'sedang',
        tanya: 'Harga sebuah jaket setelah diskon 25% adalah Rp360.000. Berapa harga awal jaket tersebut sebelum diskon?',
        opsi: ['Rp270.000', 'Rp288.000', 'Rp450.000', 'Rp480.000', 'Rp540.000'],
        kunci: 3,
        bahas: [
          'Harga Rp360.000 adalah harga setelah diskon 25%, artinya Rp360.000 = 75% × harga awal.',
          'Harga awal = Rp360.000 ÷ 0,75 = Rp360.000 × 4/3 = Rp480.000.',
          'Cek: diskon = 25% × Rp480.000 = Rp120.000, sehingga Rp480.000 − Rp120.000 = Rp360.000.',
          'Opsi Rp270.000 berasal dari 360.000 × 0,75; Rp288.000 dari 360.000 × 0,8 (diskon 20%); Rp450.000 dari 360.000 ÷ 0,8; Rp540.000 dari menganggap 360.000 adalah 2/3 harga awal.'
        ],
        trik: 'Harga akhir = (100% − persen diskon) × harga awal, jadi harga awal = harga akhir ÷ (1 − diskon).'
      },
      {
        id: 'lpdp-kua-arit-06',
        level: 'sulit',
        tanya: 'Setelah 15 bulan, tabungan Arini berkembang menjadi Rp11.000.000 karena mendapat bunga tunggal 8% per tahun. Berapa tabungan awal Arini?',
        opsi: ['Rp9.680.000', 'Rp9.900.000', 'Rp10.000.000', 'Rp10.185.000', 'Rp10.500.000'],
        kunci: 2,
        bahas: [
          'Lama menabung 15 bulan = 15/12 = 1,25 tahun, sehingga bunga = 8% × 1,25 = 10% dari tabungan awal.',
          'Tabungan akhir = 110% tabungan awal = Rp11.000.000.',
          'Tabungan awal = Rp11.000.000 ÷ 1,1 = Rp10.000.000. Cek: bunga 10% × 10.000.000 = Rp1.000.000, total Rp11.000.000.',
          'Opsi Rp9.900.000 berasal dari mengurangi 10% × 11.000.000 (persen dihitung dari nilai akhir); Rp9.680.000 dari mengurangi 12% nilai akhir; Rp10.185.000 dari 11.000.000 ÷ 1,08 karena lupa mengubah 15 bulan menjadi 1,25 tahun.'
        ],
        trik: 'Cari dulu total persen bunga selama periode: 8% × (bulan ÷ 12), lalu bagi nilai akhir dengan (1 + persen bunga).'
      }
    ]
  },
  {
    id: 'aljabar',
    judul: 'Aljabar: Persamaan Linear, Sistem Persamaan, dan Kuadrat',
    ringkas: 'Menyelesaikan persamaan linear, sistem dua variabel, dan persamaan kuadrat dengan teknik cepat.',
    materi: [
      {
        judul: 'Persamaan dan pertidaksamaan linear',
        blok: [
          { p: 'Persamaan linear satu variabel diselesaikan dengan mengumpulkan variabel di satu ruas dan konstanta di ruas lain. Setiap operasi harus dikenakan pada kedua ruas.' },
          {
            ul: [
              'Sifat kesetaraan: menambah, mengurangi, mengalikan, atau membagi kedua ruas dengan bilangan tak nol tidak mengubah solusi.',
              'Bila kedua ruas dikali atau dibagi bilangan negatif pada pertidaksamaan, arah tanda harus berbalik.',
              'Buka kurung dengan cermat: a(x + b) = ax + ab, jadi tanda minus di depan kurung mengubah semua suku di dalamnya.',
              'Periksa dengan substitusi: masukkan nilai x ke persamaan awal, kedua ruas harus sama.'
            ]
          },
          {
            tabel: {
              kolom: ['Bentuk', 'Langkah', 'Contoh'],
              baris: [
                ['ax + b = c', 'x = (c − b) ÷ a', '3x + 7 = 22 → x = 5'],
                ['a(x + b) = c', 'Buka kurung lalu selesaikan', '2(x − 3) = 14 → x = 10'],
                ['x/a + b = c', 'Kalikan seluruh ruas dengan a', 'x/4 + 3 = 8 → x = 20'],
                ['−2x < 6', 'Bagi −2, arah tanda berbalik', 'x > −3']
              ]
            }
          }
        ]
      },
      {
        judul: 'Sistem persamaan linear dua variabel',
        blok: [
          { p: 'Sistem dua persamaan linear dua variabel dapat diselesaikan dengan eliminasi atau substitusi. Pilih metode yang membuat koefisien mudah dihilangkan.' },
          {
            ol: [
              'Eliminasi: samakan koefisien satu variabel dengan mengalikan salah satu atau kedua persamaan, lalu kurangkan atau jumlahkan.',
              'Substitusi: nyatakan satu variabel dari satu persamaan, lalu masukkan ke persamaan lainnya.',
              'Jika koefisien sebanding tetapi konstanta tidak sebanding, sistem tidak punya solusi; jika semuanya sebanding, solusinya tak hingga.',
              'Selalu periksa pasangan nilai ke kedua persamaan awal.'
            ]
          },
          { tip: 'Cari koefisien yang sudah berlawanan tanda atau mudah disamakan. Pada 2x + 3y = 16 dan 5x − y = 3, mengalikan persamaan kedua dengan 3 langsung menghilangkan y.' }
        ]
      },
      {
        judul: 'Persamaan kuadrat',
        blok: [
          {
            tabel: {
              kolom: ['Kebutuhan', 'Rumus', 'Contoh'],
              baris: [
                ['Bentuk umum', 'ax² + bx + c = 0', 'x² − 7x + 12 = 0'],
                ['Pemfaktoran', 'cari p dan q dengan p + q = b dan p × q = c', '(x − 3)(x − 4) = 0 → x = 3 atau 4'],
                ['Rumus kuadrat', 'x = (−b ± √(b² − 4ac)) ÷ 2a', 'Dipakai saat pemfaktoran sulit'],
                ['Jumlah akar', 'x₁ + x₂ = −b/a', 'x² − 7x + 12: jumlah = 7'],
                ['Hasil kali akar', 'x₁ × x₂ = c/a', 'x² − 7x + 12: hasil kali = 12']
              ]
            }
          },
          { tip: 'Identitas penting: (x + y)² = x² + 2xy + y² dan x² + y² = (x + y)² − 2xy. Identitas ini sering lebih cepat daripada mencari x dan y satu per satu.' },
          { awas: 'Perhatikan tanda minus pada rumus kuadrat: untuk x² + 3x − 10 = 0, b = 3 sehingga −b = −3, dan akarnya 2 dan −5.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-alj-01',
        level: 'mudah',
        tanya: 'Jika 3(x + 4) = 2x + 19, maka nilai x adalah ....',
        opsi: ['3', '7', '9', '12', '15'],
        kunci: 1,
        bahas: [
          'Buka kurung: 3x + 12 = 2x + 19.',
          'Kumpulkan x di ruas kiri dan konstanta di ruas kanan: 3x − 2x = 19 − 12, sehingga x = 7.',
          'Cek: ruas kiri 3(7 + 4) = 33; ruas kanan 2(7) + 19 = 33.',
          'Opsi 15 muncul bila 19 − 4 = 15 (angka 4 tidak dikalikan 3); opsi 12 adalah konstanta 3 × 4; opsi 3 dan 9 tidak memenuhi persamaan (3(3+4) = 21 ≠ 25 dan 3(9+4) = 39 ≠ 37).'
        ]
      },
      {
        id: 'lpdp-kua-alj-02',
        level: 'sedang',
        tanya: 'Jika 3x + 2y = 19 dan x − y = 3, maka nilai 2x + y adalah ....',
        opsi: ['8', '9', '10', '12', '14'],
        kunci: 3,
        bahas: [
          'Dari x − y = 3 diperoleh x = y + 3.',
          'Substitusi ke 3x + 2y = 19: 3(y + 3) + 2y = 19 → 5y + 9 = 19 → y = 2, lalu x = 5.',
          'Jadi 2x + y = 2(5) + 2 = 12.',
          'Opsi 8 adalah 2x − y (tanda salah), 9 adalah x + 2y (koefisien tertukar), 10 adalah 2x (lupa menambah y), dan 14 adalah 2(x + y).'
        ],
        trik: 'Tulis ulang bentuk yang diminta (2x + y) sebelum menghitung agar tidak tertukar dengan x + 2y.'
      },
      {
        id: 'lpdp-kua-alj-03',
        level: 'sedang',
        tanya: 'Persamaan x² − 7x + 12 = 0 memiliki akar-akar p dan q. Nilai p² + q² adalah ....',
        opsi: ['7', '12', '25', '37', '49'],
        kunci: 2,
        bahas: [
          'Faktorkan: (x − 3)(x − 4) = 0, sehingga p = 3 dan q = 4.',
          'p² + q² = 3² + 4² = 9 + 16 = 25.',
          'Cara lain: p + q = 7 dan pq = 12, maka p² + q² = (p + q)² − 2pq = 49 − 24 = 25.',
          'Opsi 7 adalah p + q, 12 adalah pq, 49 adalah (p + q)² tanpa mengurangi 2pq, dan 37 adalah 49 − 12 (mengurangi pq sekali).'
        ],
        trik: 'p² + q² = (p + q)² − 2pq, tanpa perlu mencari p dan q satu per satu.'
      },
      {
        id: 'lpdp-kua-alj-04',
        level: 'sedang',
        tanya: 'Harga 3 buku dan 2 pulpen adalah Rp26.000, sedangkan harga 1 buku dan 1 pulpen adalah Rp10.000. Selisih harga sebuah buku dan sebuah pulpen adalah ....',
        opsi: ['Rp2.000', 'Rp4.000', 'Rp6.000', 'Rp8.000', 'Rp10.000'],
        kunci: 0,
        bahas: [
          'Misalkan harga buku = b dan harga pulpen = p. Diketahui 3b + 2p = 26.000 dan b + p = 10.000.',
          'Kalikan persamaan kedua dengan 2: 2b + 2p = 20.000.',
          'Kurangkan dari persamaan pertama: b = 26.000 − 20.000 = 6.000, lalu p = 10.000 − 6.000 = 4.000.',
          'Selisih = 6.000 − 4.000 = Rp2.000. Opsi Rp4.000 adalah harga pulpen, Rp6.000 harga buku, Rp10.000 harga buku + pulpen, dan Rp8.000 adalah 2 kali harga pulpen.'
        ],
        trik: 'Eliminasi lebih cepat bila koefisien salah satu variabel mudah disamakan: kalikan b + p = 10.000 dengan 2.'
      },
      {
        id: 'lpdp-kua-alj-05',
        level: 'sulit',
        tanya: 'Diketahui x + y = 10 dan xy = 21. Nilai x² + y² adalah ....',
        opsi: ['16', '21', '42', '50', '58'],
        kunci: 4,
        bahas: [
          'Gunakan identitas (x + y)² = x² + 2xy + y².',
          'x² + y² = (x + y)² − 2xy = 10² − 2(21) = 100 − 42 = 58.',
          'Bilangan yang berjumlah 10 dan hasil kalinya 21 adalah 7 dan 3, sehingga 7² + 3² = 49 + 9 = 58.',
          'Opsi 16 adalah (x − y)² = 100 − 84; 21 adalah xy; 42 adalah 2xy; 50 adalah 100 ÷ 2.'
        ],
        trik: 'x² + y² = (x + y)² − 2xy; hafalkan agar tidak perlu mencari x dan y.'
      },
      {
        id: 'lpdp-kua-alj-06',
        level: 'mudah',
        tanya: 'Salah satu akar persamaan x² − 17x + 60 = 0 adalah 12. Akar yang lain adalah ....',
        opsi: ['3', '4', '5', '7', '8'],
        kunci: 2,
        bahas: [
          'Cari dua bilangan yang hasil kalinya 60 dan jumlahnya 17, yaitu 12 dan 5.',
          'Faktorkan: x² − 17x + 60 = (x − 12)(x − 5), sehingga akar-akarnya 12 dan 5.',
          'Akar yang lain adalah 5. Cara cepat: hasil kali akar = c/a = 60, jadi 60 ÷ 12 = 5; atau jumlah akar = 17, jadi 17 − 12 = 5.',
          'Opsi 3 dan 4 adalah faktor 60 yang lain (60 = 20 × 3 = 15 × 4) tetapi jumlahnya tidak 17; opsi 7 dan 8 tidak memenuhi hasil kali 60.'
        ],
        trik: 'Untuk ax² + bx + c = 0: jumlah akar = −b/a dan hasil kali akar = c/a.'
      }
    ]
  },
  {
    id: 'deret',
    judul: 'Deret: Aritmetika, Geometri, dan Pola Bertingkat',
    ringkas: 'Suku ke-n dan jumlah n suku pertama barisan aritmetika dan geometri, serta pola bertingkat dan campuran.',
    materi: [
      {
        judul: 'Barisan dan deret aritmetika',
        blok: [
          {
            tabel: {
              kolom: ['Konsep', 'Rumus', 'Contoh'],
              baris: [
                ['Suku ke-n', 'Un = a + (n − 1)b', '3, 7, 11, ...: U7 = 3 + 6×4 = 27'],
                ['Jumlah n suku', 'Sn = n/2 × (2a + (n − 1)b)', 'S10 dari 3, 7, 11, ... = 5 × (6 + 36) = 210'],
                ['Beda', 'b = U(n+1) − Un', 'Selisih tetap antarsuku berurutan'],
                ['Bentuk lain Sn', 'Sn = n/2 × (a + Un)', 'Praktis jika Un sudah diketahui']
              ]
            }
          },
          { tip: 'Pada barisan aritmetika, U3 + U8 = U4 + U7 = U5 + U6. Jumlah pasangan yang berjarak sama selalu sama, sehingga jumlah 10 suku pertama dapat dihitung dari 5 × (U5 + U6).' },
          { awas: 'Rumus Un memakai (n − 1)b, bukan nb. Untuk U10 dari barisan 5, 8, 11, ... hasilnya 5 + 9 × 3 = 32, bukan 5 + 10 × 3 = 35.' }
        ]
      },
      {
        judul: 'Barisan dan deret geometri',
        blok: [
          {
            tabel: {
              kolom: ['Konsep', 'Rumus', 'Contoh'],
              baris: [
                ['Suku ke-n', 'Un = a × r^(n−1)', '2, 6, 18, ...: U6 = 2 × 3^5 = 486'],
                ['Rasio', 'r = U(n+1) ÷ Un', '6 ÷ 2 = 3'],
                ['Jumlah n suku (r ≠ 1)', 'Sn = a(r^n − 1) ÷ (r − 1)', 'S5 dari 2, 6, 18, ... = 2(3^5 − 1) ÷ 2 = 242'],
                ['Jumlah tak hingga (|r| < 1)', 'S∞ = a ÷ (1 − r)', '1 + 1/2 + 1/4 + ... = 2']
              ]
            }
          },
          { awas: 'Jangan tertukar a dan r: a adalah suku pertama, r adalah hasil bagi suku kedua dengan suku pertama. Pada 8, 4, 2, 1, ... r = 1/2, bukan 2.' }
        ]
      },
      {
        judul: 'Pola bertingkat dan deret campuran',
        blok: [
          { p: 'Pola bertingkat terjadi bila selisih antarsuku belum tetap. Hitung selisih tingkat pertama; jika belum tetap, hitung selisih tingkat kedua. Jika selisih tingkat kedua tetap, suku ke-n berbentuk an² + bn + c.' },
          {
            ul: [
              'Pola campuran: dua barisan berselang-seling, misalnya suku ganjil aritmetika dan suku genap geometri.',
              'Pola operasi: kalikan lalu tambah, atau tambah lalu kalikan, dengan aturan yang sama setiap langkah.',
              'Strategi cepat: tulis selisih di bawah barisan, lalu tentukan langkah pembentuk suku berikutnya.'
            ]
          },
          {
            tabel: {
              kolom: ['Barisan', 'Pola', 'Suku berikutnya'],
              baris: [
                ['2, 5, 10, 17, 26, ...', '+3, +5, +7, +9', '37'],
                ['3, 6, 4, 8, 6, 12, ...', '×2, −2, ×2, −2', '10'],
                ['1, 4, 9, 16, 25, ...', 'bilangan kuadrat', '36']
              ]
            }
          }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-deret-01',
        level: 'mudah',
        tanya: 'Suku ke-12 dari barisan 5, 9, 13, 17, ... adalah ....',
        opsi: ['41', '45', '49', '53', '57'],
        kunci: 2,
        bahas: [
          'Beda barisan b = 9 − 5 = 4.',
          'Un = a + (n − 1)b, sehingga U12 = 5 + 11 × 4 = 5 + 44 = 49.',
          'Opsi 45 adalah U11 (5 + 10 × 4); 53 memakai 12 × 4 tanpa mengurangi 1; 41 adalah U10; dan 57 adalah U14.'
        ],
        trik: 'Un = a + (n − 1)b; hitung (n − 1) lebih dulu agar tidak kelebihan satu suku.'
      },
      {
        id: 'lpdp-kua-deret-02',
        level: 'mudah',
        tanya: 'Suku ke-5 dari barisan geometri 3, 6, 12, 24, ... adalah ....',
        opsi: ['48', '96', '192', '384', '768'],
        kunci: 0,
        bahas: [
          'Rasio r = 6 ÷ 3 = 2.',
          'U5 = a × r^(5−1) = 3 × 2^4 = 3 × 16 = 48.',
          'Opsi 96 adalah U6, 192 adalah U7, 384 adalah U8, dan 768 adalah U9; semuanya muncul bila pangkatnya kelebihan satu dari n − 1.'
        ]
      },
      {
        id: 'lpdp-kua-deret-03',
        level: 'sedang',
        tanya: 'Suku pertama barisan aritmetika adalah 5 dan suku kedua 8. Jumlah 10 suku pertama barisan tersebut adalah ....',
        opsi: ['153', '185', '200', '370', '410'],
        kunci: 1,
        bahas: [
          'Beda b = 8 − 5 = 3.',
          'U10 = 5 + 9 × 3 = 32.',
          'S10 = 10/2 × (a + U10) = 5 × (5 + 32) = 5 × 37 = 185.',
          'Opsi 200 muncul bila U10 dihitung 5 + 10 × 3 = 35 sehingga S = 5 × 40; opsi 370 lupa membagi 2 (10 × 37); opsi 153 adalah S9; opsi 410 muncul bila beda dikira 8 (suku kedua).'
        ],
        trik: 'Sn = n/2 × (a + Un) lebih cepat setelah Un ditemukan.'
      },
      {
        id: 'lpdp-kua-deret-04',
        level: 'sedang',
        tanya: 'Perhatikan barisan 3, 7, 13, 21, 31, .... Suku berikutnya adalah ....',
        opsi: ['39', '41', '42', '43', '45'],
        kunci: 3,
        bahas: [
          'Hitung selisih antarsuku: 7 − 3 = 4, 13 − 7 = 6, 21 − 13 = 8, dan 31 − 21 = 10.',
          'Selisih naik 2 setiap langkah, sehingga selisih berikutnya 12.',
          'Suku berikutnya = 31 + 12 = 43. Pola suku ke-n adalah n² + n + 1: untuk n = 6, 6² + 6 + 1 = 43.',
          'Opsi 41 memakai selisih 10 lagi; 42 adalah 6² + 6 (lupa +1); 39 memakai selisih 8 lagi; 45 melebihi selisih yang seharusnya.'
        ],
        trik: 'Tulis selisih bertingkat di bawah barisan: +4, +6, +8, +10, maka selisih berikutnya +12.'
      },
      {
        id: 'lpdp-kua-deret-05',
        level: 'sedang',
        tanya: 'Barisan geometri memiliki suku pertama 6 dan rasio 2. Jumlah 7 suku pertama barisan tersebut adalah ....',
        opsi: ['186', '192', '378', '384', '762'],
        kunci: 4,
        bahas: [
          'Suku-suku barisan: 6, 12, 24, 48, 96, 192, 384.',
          'Jumlah 7 suku pertama = 6 + 12 + 24 + 48 + 96 + 192 + 384 = 762.',
          'Dengan rumus: S7 = 6(2^7 − 1) ÷ (2 − 1) = 6 × 127 = 762.',
          'Opsi 384 adalah U7 (suku terakhir), 378 adalah S6, 192 adalah U6, dan 186 adalah S5; semuanya bukan jumlah tujuh suku pertama.'
        ],
        trik: 'Sn = a(r^n − 1) ÷ (r − 1); untuk r = 2 penyebutnya 1 sehingga Sn = a(2^n − 1).'
      },
      {
        id: 'lpdp-kua-deret-06',
        level: 'sulit',
        tanya: 'Diketahui barisan aritmetika 5, 8, 11, 14, .... Jumlah semua suku yang berada pada posisi ganjil dari 12 suku pertama barisan tersebut adalah ....',
        opsi: ['120', '129', '138', '258', '276'],
        kunci: 0,
        bahas: [
          'Barisan 5, 8, 11, ... memiliki a = 5 dan b = 3, sehingga U12 = 5 + 11 × 3 = 38.',
          'Posisi ganjil adalah U1, U3, U5, U7, U9, U11, yaitu 5, 11, 17, 23, 29, 35. Ada 6 suku dengan beda 6.',
          'Jumlahnya = 6/2 × (5 + 35) = 3 × 40 = 120.',
          'Opsi 138 adalah jumlah posisi genap (8 + 14 + ... + 38), 258 adalah jumlah seluruh 12 suku, 129 adalah setengah jumlah total, dan 276 adalah dua kali jumlah posisi genap.'
        ],
        trik: 'Suku-suku pada posisi ganjil membentuk barisan aritmetika baru dengan suku pertama U1 dan beda 2b.'
      }
    ]
  },
  {
    id: 'perbandingan',
    judul: 'Perbandingan: Senilai, Berbalik Nilai, Kecepatan, dan Pekerjaan',
    ringkas: 'Membedakan perbandingan senilai dan berbalik nilai, lalu menerapkannya pada kecepatan–jarak–waktu dan pekerjaan bersama.',
    materi: [
      {
        judul: 'Perbandingan senilai dan berbalik nilai',
        blok: [
          {
            tabel: {
              kolom: ['Jenis', 'Ciri', 'Cara menyelesaikan'],
              baris: [
                ['Senilai', 'Satu besaran naik, yang lain naik; perbandingannya tetap', 'a₁/b₁ = a₂/b₂ atau a₁ × b₂ = a₂ × b₁'],
                ['Berbalik nilai', 'Satu besaran naik, yang lain turun; hasil kalinya tetap', 'a₁ × b₁ = a₂ × b₂'],
                ['Perbandingan bagian', 'Total dibagi sesuai rasio', 'nilai 1 bagian = total ÷ jumlah bagian rasio']
              ]
            }
          },
          { p: 'Uji jenisnya dengan pertanyaan: jika jumlah pekerja ditambah, apakah waktu selesai bertambah atau berkurang? Jika berkurang, hubungannya berbalik nilai.' },
          { awas: 'Skala pada peta adalah perbandingan senilai, sedangkan kecepatan dan waktu tempuh pada jarak tetap adalah perbandingan berbalik nilai.' }
        ]
      },
      {
        judul: 'Kecepatan, jarak, dan waktu',
        blok: [
          {
            tabel: {
              kolom: ['Konsep', 'Rumus', 'Catatan'],
              baris: [
                ['Jarak', 's = v × t', 'km = km/jam × jam'],
                ['Kecepatan', 'v = s ÷ t', 'ubah menit ke jam dengan ÷ 60'],
                ['Waktu', 't = s ÷ v', 'jawaban dalam jam atau menit'],
                ['Berpapasan', 't = jarak ÷ (v₁ + v₂)', 'dua objek bergerak saling mendekat'],
                ['Menyusul', 't = selisih jarak ÷ (v₁ − v₂)', 'dua objek bergerak searah'],
                ['Kecepatan rata-rata', 'v = total jarak ÷ total waktu', 'bukan rata-rata dari dua kecepatan']
              ]
            }
          },
          { tip: 'Samakan satuan sebelum menghitung: 30 menit = 0,5 jam; 12 km/jam = 200 m/menit. Kesalahan satuan adalah sumber distractor tersering.' },
          { awas: 'Untuk perjalanan pergi-pulang dengan jarak sama dan kecepatan berbeda, kecepatan rata-rata adalah 2v₁v₂ ÷ (v₁ + v₂), bukan (v₁ + v₂) ÷ 2.' }
        ]
      },
      {
        judul: 'Pekerjaan dan jam kerja bersama',
        blok: [
          { p: 'Bila sebuah pekerjaan selesai dalam t satuan waktu, laju kerjanya 1/t pekerjaan per satuan waktu. Laju pekerjaan yang dilakukan bersama dijumlahkan.' },
          {
            tabel: {
              kolom: ['Situasi', 'Rumus'],
              baris: [
                ['A selesai a hari, B selesai b hari', '1/t = 1/a + 1/b, jadi t = ab ÷ (a + b)'],
                ['A dan B bersama, lalu sisanya oleh B', 'porsi bersama = laju bersama × waktu; sisa waktu = (1 − porsi) ÷ laju B'],
                ['n mesin serupa', 'waktu berbanding balik dengan jumlah mesin: n₁ × t₁ = n₂ × t₂']
              ]
            }
          },
          { tip: 'Pilih angka dasar yang mudah dibagi, misalnya pekerjaan dianggap 24 bagian, sehingga laju tiap pekerja menjadi bilangan bulat.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-banding-01',
        level: 'mudah',
        tanya: 'Jika 4 buku tulis berharga Rp60.000, harga 9 buku tulis yang sama adalah ....',
        opsi: ['Rp120.000', 'Rp125.000', 'Rp130.000', 'Rp135.000', 'Rp150.000'],
        kunci: 3,
        bahas: [
          'Harga satu buku = Rp60.000 ÷ 4 = Rp15.000.',
          'Harga 9 buku = 9 × Rp15.000 = Rp135.000.',
          'Cara proporsi: 9/4 × 60.000 = 135.000. Opsi Rp120.000 adalah harga 8 buku (2 × 60.000), dan Rp150.000 adalah harga 10 buku.'
        ],
        trik: 'Cari harga satu satuan lebih dulu, lalu kalikan dengan banyak satuan yang diminta.'
      },
      {
        id: 'lpdp-kua-banding-02',
        level: 'sedang',
        tanya: 'Sebuah proyek dikerjakan 6 pekerja dalam 12 hari. Jika dikerjakan 8 pekerja dengan kecepatan sama, proyek selesai dalam ... hari.',
        opsi: ['6', '8', '9', '12', '16'],
        kunci: 2,
        bahas: [
          'Total pekerjaan = 6 pekerja × 12 hari = 72 orang-hari.',
          'Dengan 8 pekerja: 72 ÷ 8 = 9 hari.',
          'Cek perbandingan berbalik nilai: 6 × 12 = 8 × t, sehingga t = 72 ÷ 8 = 9.',
          'Opsi 16 muncul bila arah perbandingan dibalik (12 × 8 ÷ 6); opsi 12 mengira waktu tidak berubah; opsi 6 dan 8 tidak memenuhi 8 × t = 72.'
        ],
        trik: 'Pekerja bertambah, waktu berkurang: pakai a₁ × b₁ = a₂ × b₂.'
      },
      {
        id: 'lpdp-kua-banding-03',
        level: 'sedang',
        tanya: 'Sebuah mobil menempuh jarak 150 km dalam 2 jam. Jika kecepatan mobil tetap, jarak yang ditempuh dalam 80 menit adalah ....',
        opsi: ['100 km', '112,5 km', '125 km', '150 km', '187,5 km'],
        kunci: 0,
        bahas: [
          'Kecepatan = 150 km ÷ 2 jam = 75 km/jam.',
          '80 menit = 80/60 jam = 4/3 jam.',
          'Jarak = 75 × 4/3 = 100 km.',
          'Opsi 125 km adalah jarak dalam 100 menit; 187,5 km muncul bila 80 menit dikira 2,5 jam (75 × 2,5); 112,5 km bila dikira 1,5 jam; 150 km bila waktu dikira tetap 2 jam.'
        ],
        trik: 'Ubah menit menjadi jam (÷ 60) sebelum mengalikan dengan kecepatan km/jam.'
      },
      {
        id: 'lpdp-kua-banding-04',
        level: 'sedang',
        tanya: 'Kota A dan kota B berjarak 240 km. Sebuah mobil berangkat dari A menuju B dengan kecepatan 50 km/jam, bersamaan dengan mobil lain yang berangkat dari B menuju A dengan kecepatan 70 km/jam. Saat kedua mobil berpapasan, jarak yang telah ditempuh mobil dari A adalah ....',
        opsi: ['80 km', '100 km', '120 km', '140 km', '160 km'],
        kunci: 1,
        bahas: [
          'Kecepatan saling mendekat = 50 + 70 = 120 km/jam.',
          'Waktu berpapasan = 240 ÷ 120 = 2 jam.',
          'Jarak yang ditempuh mobil dari A = 50 × 2 = 100 km. Cek dari B: 70 × 2 = 140 km, dan 100 + 140 = 240 km.',
          'Opsi 120 km mengira kedua mobil bertemu di tengah; 140 km adalah jarak dari B; 80 km dan 160 km tidak sesuai waktu 2 jam.'
        ],
        trik: 'Berpapasan: t = jarak ÷ (v₁ + v₂), lalu kalikan t dengan kecepatan objek yang ditanyakan.'
      },
      {
        id: 'lpdp-kua-banding-05',
        level: 'sulit',
        tanya: 'Andi dapat menyelesaikan suatu pekerjaan dalam 12 hari, sedangkan Budi dalam 24 hari. Mereka bekerja bersama selama 4 hari, lalu Budi menyelesaikan sisanya sendiri. Berapa hari total waktu penyelesaian pekerjaan itu?',
        opsi: ['8 hari', '12 hari', '14 hari', '16 hari', '18 hari'],
        kunci: 3,
        bahas: [
          'Laju Andi = 1/12 pekerjaan per hari dan laju Budi = 1/24 pekerjaan per hari.',
          'Bekerja bersama: 1/12 + 1/24 = 2/24 + 1/24 = 3/24 = 1/8 pekerjaan per hari.',
          'Dalam 4 hari bersama: 4 × 1/8 = 1/2 pekerjaan, sehingga sisa = 1 − 1/2 = 1/2.',
          'Budi menyelesaikan sisa: (1/2) ÷ (1/24) = 12 hari. Total = 4 + 12 = 16 hari.',
          'Opsi 8 hari adalah waktu bila mereka terus bekerja bersama; 12 hari hanya waktu Budi menyelesaikan sisa; 14 dan 18 tidak sesuai perhitungan.'
        ],
        trik: 'Pecah pekerjaan menjadi tiga bagian: porsi bersama, sisa, lalu waktu penyelesaian sisa.'
      },
      {
        id: 'lpdp-kua-banding-06',
        level: 'sulit',
        tanya: 'Sebuah bus berangkat dari kota P ke kota Q dengan kecepatan 60 km/jam, lalu kembali dari Q ke P dengan kecepatan 40 km/jam melalui jalan yang sama. Kecepatan rata-rata seluruh perjalanan bus tersebut adalah ....',
        opsi: ['45 km/jam', '48 km/jam', '50 km/jam', '52 km/jam', '55 km/jam'],
        kunci: 1,
        bahas: [
          'Misalkan jarak P–Q = s. Waktu pergi = s/60 jam dan waktu pulang = s/40 jam.',
          'Total jarak = 2s. Total waktu = s/60 + s/40 = (2s + 3s)/120 = 5s/120 = s/24 jam.',
          'Kecepatan rata-rata = 2s ÷ (s/24) = 48 km/jam.',
          'Opsi 50 km/jam adalah rata-rata biasa (60 + 40) ÷ 2, padahal waktu tempuh kedua arah berbeda sehingga tidak boleh dirata-ratakan langsung.'
        ],
        trik: 'Untuk dua kecepatan pada jarak sama: v̄ = 2v₁v₂ ÷ (v₁ + v₂) = 2 × 60 × 40 ÷ 100 = 48 km/jam.'
      }
    ]
  },
  {
    id: 'statistika-peluang',
    judul: 'Statistika dan Peluang: Rata-Rata, Median, dan Peluang Sederhana',
    ringkas: 'Rata-rata, rata-rata gabungan, median, dan peluang sederhana pada dadu, koin, serta pengambilan bola.',
    materi: [
      {
        judul: 'Rata-rata dan ukuran data',
        blok: [
          {
            tabel: {
              kolom: ['Ukuran', 'Rumus', 'Catatan'],
              baris: [
                ['Rata-rata', 'jumlah data ÷ banyak data', 'peka terhadap nilai ekstrem'],
                ['Rata-rata gabungan', '(n₁ × x̄₁ + n₂ × x̄₂) ÷ (n₁ + n₂)', 'bobot sesuai banyak data'],
                ['Nilai yang hilang', 'nilai = total baru − total lama', 'total = rata-rata × banyak data'],
                ['Median', 'nilai tengah setelah data diurutkan', 'ganjil: suku tengah; genap: rata-rata dua suku tengah']
              ]
            }
          },
          { tip: 'Gunakan total = rata-rata × banyak data. Hampir semua soal rata-rata gabungan selesai dengan menghitung total sebelum dan sesudah perubahan.' },
          { awas: 'Median harus dicari dari data yang sudah diurutkan, bukan dari urutan asli pada soal.' }
        ]
      },
      {
        judul: 'Peluang sederhana',
        blok: [
          { p: 'Peluang suatu kejadian = banyak hasil yang diharapkan ÷ banyak seluruh hasil yang mungkin, dengan asumsi setiap hasil sama mungkin.' },
          {
            tabel: {
              kolom: ['Konsep', 'Rumus', 'Contoh'],
              baris: [
                ['Peluang kejadian', 'P(A) = n(A) ÷ n(S)', 'Satu dadu, P(bilangan prima) = 3/6 = 1/2'],
                ['Komplemen', 'P(bukan A) = 1 − P(A)', 'P(tidak muncul angka 6) = 5/6'],
                ['Dua dadu', 'n(S) = 36', 'P(jumlah 7) = 6/36 = 1/6'],
                ['Kejadian saling lepas', 'P(A atau B) = P(A) + P(B)', 'Satu kartu: raja atau as = 4/52 + 4/52'],
                ['Kejadian saling bebas', 'P(A dan B) = P(A) × P(B)', 'Dua koin: P(dua gambar) = 1/2 × 1/2 = 1/4'],
                ['Kombinasi', 'C(n,2) = n(n − 1) ÷ 2', 'Dua bola dari 12 bola: 12 × 11 ÷ 2 = 66 cara']
              ]
            }
          },
          { tip: 'Daftar hasil yang diinginkan secara sistematis (pasangan berurutan) agar tidak ada yang terhitung dua kali atau terlewat.' },
          { awas: 'Pada pengambilan dua bola sekaligus, urutan tidak penting sehingga gunakan kombinasi C(n,2), bukan n × (n − 1).' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-stat-01',
        level: 'mudah',
        tanya: 'Nilai ulangan 6 siswa adalah 7, 8, 6, 9, 8, dan 10. Rata-rata nilai ulangan tersebut adalah ....',
        opsi: ['7,2', '7,4', '7,6', '7,8', '8,0'],
        kunci: 4,
        bahas: [
          'Jumlah nilai = 7 + 8 + 6 + 9 + 8 + 10 = 48.',
          'Banyak data = 6, sehingga rata-rata = 48 ÷ 6 = 8,0.',
          'Cek dengan simpangan dari 8: (−1) + 0 + (−2) + 1 + 0 + 2 = 0, jadi 8 benar.',
          'Opsi 7,8 muncul bila salah menjumlahkan menjadi 47; opsi 7,6, 7,4, dan 7,2 berasal dari penjumlahan yang kurang teliti.'
        ]
      },
      {
        id: 'lpdp-kua-stat-02',
        level: 'mudah',
        tanya: 'Data berikut adalah banyak buku yang dipinjam 7 siswa selama sebulan: 4, 7, 5, 9, 6, 8, 7. Median data tersebut adalah ....',
        opsi: ['5', '6', '7', '7,5', '8'],
        kunci: 2,
        bahas: [
          'Urutkan data dari terkecil: 4, 5, 6, 7, 7, 8, 9.',
          'Banyak data 7 (ganjil), sehingga median adalah data ke-4, yaitu 7.',
          'Opsi 5 dan 6 adalah data ke-2 dan ke-3 pada data terurut; 8 adalah data ke-6; 7,5 muncul bila mengira banyak data genap lalu merata-ratakan dua nilai tengah.'
        ]
      },
      {
        id: 'lpdp-kua-stat-03',
        level: 'sedang',
        tanya: 'Rata-rata nilai 8 siswa putra adalah 7,2. Setelah 2 siswa putri bergabung, rata-rata seluruh siswa menjadi 7,0. Rata-rata nilai kedua siswa putri tersebut adalah ....',
        opsi: ['6,2', '6,4', '6,6', '6,8', '7,0'],
        kunci: 0,
        bahas: [
          'Total nilai 8 siswa putra = 8 × 7,2 = 57,6.',
          'Setelah 2 siswa putri bergabung, total nilai 10 siswa = 10 × 7,0 = 70.',
          'Total nilai 2 siswa putri = 70 − 57,6 = 12,4, sehingga rata-ratanya 12,4 ÷ 2 = 6,2.',
          'Opsi 7,0 adalah rata-rata seluruh siswa; 6,4 dan 6,6 muncul bila total putri salah dihitung; 6,8 bila selisih total dikira 13,6.'
        ],
        trik: 'Rata-rata gabungan selalu dihitung lewat total: total baru − total lama, lalu bagi banyak data baru.'
      },
      {
        id: 'lpdp-kua-stat-04',
        level: 'sedang',
        tanya: 'Dua dadu dilempar bersamaan satu kali. Peluang munculnya jumlah mata dadu 8 adalah ....',
        opsi: ['1/9', '5/36', '1/6', '7/36', '1/4'],
        kunci: 1,
        bahas: [
          'Dua dadu memiliki 6 × 6 = 36 hasil yang sama mungkin.',
          'Pasangan mata dadu berjumlah 8: (2,6), (3,5), (4,4), (5,3), dan (6,2), seluruhnya 5 pasangan.',
          'Peluang = 5/36.',
          'Opsi 1/6 = 6/36 adalah peluang jumlah 7; 1/9 = 4/36 adalah peluang jumlah 5 saja (atau jumlah 9 saja), bukan jumlah 5 atau 9 yang berjumlah 8/36; 7/36 dan 1/4 = 9/36 muncul bila salah menghitung banyak pasangan.'
        ],
        trik: 'Untuk dua dadu, tulis pasangan secara berurutan menurut mata dadu pertama agar tidak ada yang terlewat.'
      },
      {
        id: 'lpdp-kua-stat-05',
        level: 'sedang',
        tanya: 'Rata-rata nilai 15 siswa adalah 70. Setelah 5 siswa baru bergabung, rata-rata nilai seluruh siswa menjadi 72. Rata-rata nilai kelima siswa baru tersebut adalah ....',
        opsi: ['70', '72', '74', '76', '78'],
        kunci: 4,
        bahas: [
          'Total nilai 15 siswa = 15 × 70 = 1.050.',
          'Total nilai 20 siswa = 20 × 72 = 1.440.',
          'Total nilai 5 siswa baru = 1.440 − 1.050 = 390, sehingga rata-ratanya 390 ÷ 5 = 78.',
          'Opsi 70 dan 72 adalah rata-rata sebelum dan sesudah; 74 muncul bila selisih 2 langsung ditambahkan ke 72; 76 tidak sesuai total 390.'
        ],
        trik: 'Hitung total sebelum dan total sesudah; selisihnya adalah total nilai kelompok yang baru masuk.'
      },
      {
        id: 'lpdp-kua-stat-06',
        level: 'sulit',
        tanya: 'Sebuah kotak berisi 4 bola merah, 5 bola biru, dan 3 bola kuning. Dua bola diambil sekaligus secara acak. Peluang kedua bola berwarna sama adalah ....',
        opsi: ['1/4', '19/66', '10/33', '1/3', '5/11'],
        kunci: 1,
        bahas: [
          'Total cara mengambil 2 bola dari 12 bola = C(12,2) = 12 × 11 ÷ 2 = 66.',
          'Cara mengambil 2 bola berwarna sama: merah C(4,2) = 6, biru C(5,2) = 10, kuning C(3,2) = 3. Total = 6 + 10 + 3 = 19.',
          'Peluang = 19/66. Karena 19 dan 66 tidak punya faktor persekutuan, pecahan ini sudah paling sederhana.',
          'Opsi 1/3 (22/66) dan 10/33 (20/66) muncul bila salah satu kombinasi warna salah dihitung; 5/11 dan 1/4 tidak sama dengan 19/66.'
        ],
        trik: 'C(n,2) = n(n − 1) ÷ 2; peluang = jumlah cara berwarna sama ÷ total cara mengambil dua bola.'
      }
    ]
  },
  {
    id: 'interpretasi-data',
    judul: 'Interpretasi Data: Tabel, Persentase, dan Perbandingan',
    ringkas: 'Membaca tabel, menghitung total, rata-rata, persentase kenaikan, dan membandingkan laju antarkategori.',
    materi: [
      {
        judul: 'Membaca tabel dan grafik',
        blok: [
          {
            ul: [
              'Kenali judul, satuan, dan periode setiap kolom sebelum menghitung.',
              'Total kolom = jumlah seluruh sel; persentase = nilai sel ÷ total × 100%.',
              'Perubahan naik/turun = (nilai baru − nilai lama) ÷ nilai lama × 100%.',
              'Laju rata-rata per periode = selisih nilai ÷ selisih waktu.',
              'Grafik batang menonjolkan perbandingan antarkategori; grafik garis menonjolkan tren waktu.'
            ]
          },
          { awas: 'Persentase kenaikan dihitung dari nilai awal, bukan nilai akhir. Naik dari 80 menjadi 100 adalah kenaikan 25%, bukan 20%.' },
          { tip: 'Sebelum menjawab, tulis total baris dan total kolom di kertas buram; sebagian besar pertanyaan interpretasi data memakai salah satunya.' }
        ]
      },
      {
        judul: 'Contoh terapan',
        blok: [
          { p: 'Tabel penjualan mingguan sebuah toko (dalam unit):' },
          {
            tabel: {
              kolom: ['Minggu', 'Produk A', 'Produk B'],
              baris: [
                ['1', '40', '30'],
                ['2', '35', '45'],
                ['3', '50', '40'],
                ['4', '45', '50']
              ]
            }
          },
          { p: 'Total A = 170 unit dan total B = 165 unit. Rata-rata A per minggu = 170 ÷ 4 = 42,5 unit. Kontribusi B pada minggu ke-3 = 40 ÷ 90 × 100% ≈ 44,4%.' },
          { tip: 'Untuk membandingkan kategori dengan jumlah berbeda, ubah dulu ke persentase atau laju per satuan; jangan membandingkan angka mentahnya.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-kua-data-01',
        level: 'mudah',
        tanya: 'Tabel berikut menunjukkan banyak kunjungan (dalam orang) ke tiga ruang baca pada pagi dan sore hari.\n\nRuang baca | Pagi | Sore\nA | 60 | 45\nB | 50 | 40\nC | 70 | 55\n\nTotal kunjungan ketiga ruang baca pada pagi dan sore hari adalah ....',
        opsi: ['295', '300', '310', '315', '320'],
        kunci: 4,
        bahas: [
          'Jumlahkan setiap ruang baca: A = 60 + 45 = 105; B = 50 + 40 = 90; C = 70 + 55 = 125.',
          'Total seluruhnya = 105 + 90 + 125 = 320 orang. Bisa juga menjumlahkan per kolom: pagi 60 + 50 + 70 = 180; sore 45 + 40 + 55 = 140; total 180 + 140 = 320.',
          'Opsi 315 muncul bila salah menjumlahkan salah satu sel; 310 dan 300 lebih kecil dari total sebenarnya; 295 muncul bila total ruang baca C dikira 100.'
        ],
        trik: 'Jumlahkan per baris lalu per kolom; bila hasilnya sama, total sudah terverifikasi.'
      },
      {
        id: 'lpdp-kua-data-02',
        level: 'mudah',
        tanya: 'Tabel berikut menunjukkan banyak buku yang terjual di sebuah toko selama lima hari.\n\nHari | Senin | Selasa | Rabu | Kamis | Jumat\nJumlah | 40 | 35 | 50 | 45 | 30\n\nRata-rata banyak buku yang terjual per hari adalah ....',
        opsi: ['35', '38', '40', '42', '45'],
        kunci: 2,
        bahas: [
          'Jumlahkan penjualan lima hari: 40 + 35 + 50 + 45 + 30 = 200.',
          'Rata-rata = 200 ÷ 5 = 40 buku per hari.',
          'Opsi 45 adalah penjualan hari Kamis (nilai terbesar, bukan rata-rata); 42 dan 38 muncul bila salah menjumlahkan; 35 adalah penjualan hari Selasa.'
        ]
      },
      {
        id: 'lpdp-kua-data-03',
        level: 'sedang',
        tanya: 'Tabel berikut menunjukkan jumlah pengunjung pameran dan banyak pengunjung anak-anak pada tiga hari.\n\nHari | Total pengunjung | Pengunjung anak-anak\nSabtu | 200 | 30\nMinggu | 250 | 35\nSenin | 150 | 25\n\nPersentase pengunjung anak-anak selama tiga hari tersebut adalah ....',
        opsi: ['15%', '16%', '18%', '20%', '25%'],
        kunci: 0,
        bahas: [
          'Total pengunjung = 200 + 250 + 150 = 600.',
          'Total pengunjung anak-anak = 30 + 35 + 25 = 90.',
          'Persentase = 90 ÷ 600 × 100% = 15%.',
          'Opsi 16% mendekati persentase hari Senin (25 ÷ 150 ≈ 16,67%) dan bukan persentase gabungan; 20% dan 25% terlalu besar dari 90 ÷ 600.'
        ],
        trik: 'Persentase gabungan = total bagian ÷ total keseluruhan, bukan rata-rata persentase tiap hari.'
      },
      {
        id: 'lpdp-kua-data-04',
        level: 'sedang',
        tanya: 'Tabel berikut menunjukkan jarak tempuh dan biaya operasional sebuah kendaraan pada empat hari.\n\nHari | Jarak (km) | Biaya (ribu rupiah)\nSenin | 50 | 550\nSelasa | 70 | 840\nRabu | 80 | 1.000\nKamis | 100 | 1.210\n\nBiaya rata-rata per km selama empat hari tersebut adalah ....',
        opsi: ['Rp11.900', 'Rp12.000', 'Rp12.500', 'Rp13.000', 'Rp13.500'],
        kunci: 1,
        bahas: [
          'Total jarak = 50 + 70 + 80 + 100 = 300 km.',
          'Total biaya = 550 + 840 + 1.000 + 1.210 = 3.600 ribu rupiah = Rp3.600.000.',
          'Biaya rata-rata per km = 3.600 ÷ 300 = 12 ribu rupiah = Rp12.000 per km.',
          'Opsi Rp11.900 adalah rata-rata biasa dari biaya per km harian (11; 12; 12,5; 12,1), padahal rata-rata yang benar harus membagi total biaya dengan total jarak; Rp12.500 adalah biaya per km hari Rabu.'
        ],
        trik: 'Laju rata-rata = total pembilang ÷ total penyebut, bukan rata-rata dari laju tiap baris.'
      },
      {
        id: 'lpdp-kua-data-05',
        level: 'sedang',
        tanya: 'Tabel berikut menunjukkan banyak pengunjung sebuah perpustakaan pada dua bulan.\n\nBulan | Pengunjung\nOktober | 80\nNovember | 130\n\nPersentase kenaikan jumlah pengunjung dari Oktober ke November adalah ....',
        opsi: ['38,46%', '50%', '60%', '62,5%', '162,5%'],
        kunci: 3,
        bahas: [
          'Kenaikan = 130 − 80 = 50 pengunjung.',
          'Persentase kenaikan = kenaikan ÷ nilai awal × 100% = 50 ÷ 80 × 100% = 62,5%.',
          'Cek: 80 × 1,625 = 130.',
          'Opsi 38,46% membagi 50 dengan 130 (nilai akhir); 162,5% adalah rasio 130 ÷ 80, bukan kenaikan; 50% muncul bila kenaikan 50 orang langsung dianggap 50%.'
        ],
        trik: 'Persentase kenaikan = (baru − lama) ÷ lama × 100%.'
      },
      {
        id: 'lpdp-kua-data-06',
        level: 'sulit',
        tanya: 'Tabel berikut menunjukkan banyak peserta dan banyak peserta yang lulus ujian pada empat kelas.\n\nKelas | Peserta | Lulus\nA | 36 | 33\nB | 40 | 34\nC | 32 | 28\nD | 35 | 28\n\nKelas dengan persentase kelulusan tertinggi adalah ....',
        opsi: ['Kelas A', 'Kelas B', 'Kelas C', 'Kelas D', 'Kelas B dan C'],
        kunci: 0,
        bahas: [
          'Hitung persentase kelulusan tiap kelas: A = 33 ÷ 36 × 100% ≈ 91,67%; B = 34 ÷ 40 × 100% = 85%.',
          'C = 28 ÷ 32 × 100% = 87,5%; D = 28 ÷ 35 × 100% = 80%.',
          'Persentase tertinggi adalah kelas A (91,67%).',
          'Kelas B memiliki jumlah lulus terbanyak (34), tetapi persentasenya lebih rendah karena pesertanya lebih banyak; memilih berdasarkan jumlah lulus mentah adalah jebakan utama.'
        ],
        trik: 'Bandingkan persentase, bukan jumlah lulus mentah, karena jumlah peserta tiap kelas berbeda.'
      }
    ]
  }
]);
