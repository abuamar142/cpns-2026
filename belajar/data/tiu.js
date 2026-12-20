window.SKD = window.SKD || { tes: {} };
window.SKD.tes.TIU = {
  kode: 'TIU',
  nama: 'Tes Intelegensia Umum',
  topik: [
    // ───────────────────────────── ANALOGI VERBAL ─────────────────────────────
    {
      id: 'analogi-verbal',
      judul: 'Analogi, Sinonim, dan Antonim',
      ringkas: 'Mencari persamaan makna, lawan makna, dan kesamaan hubungan antarpasangan kata.',
      materi: [
        {
          judul: 'Tiga jenis soal verbal',
          blok: [
            { p: '**Sinonim** = kata dengan makna sama atau mirip. **Antonim** = kata dengan makna berlawanan. **Analogi** = dua pasang kata yang punya **hubungan** sama, bukan makna sama.' },
            {
              tabel: {
                kolom: ['Jenis hubungan analogi', 'Contoh'],
                baris: [
                  ['Sinonim', 'pandai : cerdas'],
                  ['Antonim', 'tinggi : rendah'],
                  ['Alat dan fungsinya', 'gunting : memotong'],
                  ['Pelaku dan alat kerja', 'penjahit : jarum'],
                  ['Pelaku dan tempat kerja', 'guru : sekolah'],
                  ['Bagian dan keseluruhan', 'jari : tangan'],
                  ['Sebab dan akibat', 'hujan deras : banjir'],
                  ['Bahan dan hasil', 'kapas : benang'],
                  ['Jenis dan golongan', 'mawar : bunga'],
                  ['Tingkatan (gradasi)', 'hangat : panas']
                ]
              }
            }
          ]
        },
        {
          judul: 'Langkah menjawab analogi',
          blok: [
            {
              ol: [
                'Buat **kalimat penghubung** yang spesifik untuk pasangan soal, misalnya “jari adalah bagian dari tangan”.',
                'Uji kalimat yang sama pada setiap opsi.',
                'Jika lebih dari satu opsi cocok, pertajam kalimatnya: arah hubungan, urutan, tingkat, atau fungsi khusus.',
                'Pastikan **urutan** kata sama: A : B tidak sama dengan B : A.'
              ]
            },
            { tip: 'Kalimat penghubung yang terlalu umum (“berhubungan dengan”) membuat banyak opsi tampak benar. Semakin spesifik, semakin cepat eliminasi.' },
            { awas: 'Opsi yang katanya “sebidang” dengan soal (sama-sama tentang dokter, sekolah, dsb.) sering hanya pengecoh. Yang dinilai hubungannya, bukan topiknya.' }
          ]
        },
        {
          judul: 'Sinonim dan antonim yang sering muncul',
          blok: [
            {
              tabel: {
                kolom: ['Kata', 'Sinonim', 'Antonim'],
                baris: [
                  ['abstrak', 'tidak berwujud', 'konkret'],
                  ['eksplisit', 'tersurat, gamblang', 'implisit (tersirat)'],
                  ['prolog', 'pendahuluan, pembuka', 'epilog'],
                  ['sporadis', 'kadang-kadang, tersebar', 'terus-menerus'],
                  ['statis', 'tetap, tidak bergerak', 'dinamis'],
                  ['heterogen', 'beragam', 'homogen'],
                  ['mayor', 'utama, besar', 'minor'],
                  ['optimis', 'penuh harapan', 'pesimis'],
                  ['ofensif', 'menyerang', 'defensif'],
                  ['konvergen', 'memusat', 'divergen'],
                  ['nisbi', 'relatif', 'mutlak'],
                  ['fiktif', 'rekaan, khayalan', 'nyata, faktual']
                ]
              }
            },
            { tip: 'Pasangan kata serapan sering berupa awalan berlawanan: eks- / im-, pro- / epi-, homo- / hetero-, kon- / di-.' },
            { awas: 'Pada soal antonim, pembuat soal hampir selalu menaruh **sinonim** kata soal di antara opsi. Baca perintahnya: “sinonim” atau “antonim”.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-analogi-verbal-01',
          level: 'mudah',
          tanya: 'Sinonim kata KONKLUSI adalah ...',
          opsi: ['kesimpulan', 'pendahuluan', 'pertimbangan', 'perbandingan', 'permasalahan'],
          kunci: 0,
          bahas: [
            'Konklusi berarti hasil akhir dari suatu penalaran, yaitu **kesimpulan**.',
            'Pendahuluan justru bagian awal (kebalikan posisi konklusi), sedangkan pertimbangan, perbandingan, dan permasalahan adalah proses atau bahan sebelum kesimpulan diambil.'
          ],
          trik: 'Ingat susunan karangan: pendahuluan – isi – konklusi.'
        },
        {
          id: 'tiu-analogi-verbal-02',
          level: 'sedang',
          tanya: 'Sinonim kata ABSURD adalah ...',
          opsi: ['abstrak', 'samar', 'mustahil', 'nisbi', 'mutlak'],
          kunci: 2,
          bahas: [
            'Absurd berarti tidak masuk akal atau **mustahil**.',
            'Abstrak berarti tidak berwujud, samar berarti tidak jelas, nisbi berarti relatif, dan mutlak berarti absolut; tidak ada yang bermakna “tidak masuk akal”.'
          ],
          trik: 'Kata yang bunyinya mirip (absurd – abstrak) sering sengaja dijadikan pengecoh.'
        },
        {
          id: 'tiu-analogi-verbal-03',
          level: 'sulit',
          tanya: 'Sinonim kata DIKOTOMI adalah ...',
          opsi: ['penyatuan dua kelompok', 'kesepakatan bersama', 'keragaman pandangan', 'penggandaan', 'pembagian atas dua kelompok yang bertentangan'],
          kunci: 4,
          bahas: [
            'Dikotomi (dari unsur di- “dua” dan -tomi “potong”) berarti **pembagian atas dua kelompok yang saling bertentangan**, misalnya dikotomi pusat–daerah.',
            'Penyatuan dan kesepakatan adalah kebalikannya, keragaman berarti banyak (bukan dua), dan penggandaan berarti memperbanyak, bukan membagi.'
          ],
          trik: 'Unsur -tomi (memotong) juga ada pada kata anatomi dan lobotomi.'
        },
        {
          id: 'tiu-analogi-verbal-04',
          level: 'mudah',
          tanya: 'Antonim kata EKSPLISIT adalah ...',
          opsi: ['tersurat', 'implisit', 'gamblang', 'terbuka', 'tegas'],
          kunci: 1,
          bahas: [
            'Eksplisit berarti dinyatakan secara terang-terangan (tersurat). Lawannya adalah **implisit**, yaitu tersirat atau tidak dinyatakan langsung.',
            'Tersurat, gamblang, terbuka, dan tegas justru bersinonim dengan eksplisit, jadi itulah pengecohnya.'
          ],
          trik: 'Eks- (keluar, tampak) berlawanan dengan im- (ke dalam, tersembunyi).'
        },
        {
          id: 'tiu-analogi-verbal-05',
          level: 'sedang',
          tanya: 'Antonim kata PROLOG adalah ...',
          opsi: ['dialog', 'monolog', 'katalog', 'epilog', 'analog'],
          kunci: 3,
          bahas: [
            'Prolog adalah bagian pembuka sebuah cerita atau pidato. Lawannya adalah **epilog**, yaitu bagian penutup.',
            'Dialog (percakapan dua pihak), monolog (berbicara sendiri), katalog (daftar), dan analog (serupa) hanya mirip bunyinya, tidak berlawanan makna.'
          ]
        },
        {
          id: 'tiu-analogi-verbal-06',
          level: 'sedang',
          tanya: 'Antonim kata SPORADIS adalah ...',
          opsi: ['jarang', 'tersebar', 'terus-menerus', 'sesekali', 'acak'],
          kunci: 2,
          bahas: [
            'Sporadis berarti terjadi kadang-kadang, tidak tentu, atau tersebar di sana sini.',
            'Lawannya adalah sesuatu yang terjadi tanpa putus, yaitu **terus-menerus**.',
            'Jarang, tersebar, sesekali, dan acak semuanya menggambarkan sifat sporadis itu sendiri, jadi bukan antonim.'
          ],
          trik: 'Jika empat opsi saling bersinonim, jawaban antonim biasanya opsi yang “sendirian”.'
        },
        {
          id: 'tiu-analogi-verbal-07',
          level: 'mudah',
          tanya: 'DOKTER : STETOSKOP = ...',
          opsi: ['guru : murid', 'nelayan : laut', 'pilot : bandara', 'hakim : terdakwa', 'petani : cangkul'],
          kunci: 4,
          bahas: [
            'Kalimat penghubung: “dokter bekerja menggunakan alat stetoskop” (pelaku : alat kerja).',
            'Uji opsi: petani bekerja menggunakan cangkul, cocok.',
            'Guru : murid dan hakim : terdakwa adalah pelaku : orang yang dilayani; nelayan : laut dan pilot : bandara adalah pelaku : tempat kerja.'
          ]
        },
        {
          id: 'tiu-analogi-verbal-08',
          level: 'sedang',
          tanya: 'AIR : HAUS = ...',
          opsi: ['api : panas', 'makanan : lapar', 'tidur : malam', 'obat : dokter', 'ilmu : sekolah'],
          kunci: 1,
          bahas: [
            'Kalimat penghubung: “air menghilangkan rasa haus”.',
            'Makanan menghilangkan rasa lapar, cocok.',
            'Api justru menimbulkan panas (sebab–akibat), tidur dan malam adalah kegiatan dan waktu, obat dan dokter adalah benda dan pemberinya, ilmu dan sekolah adalah hal yang diperoleh dan tempatnya.'
          ],
          trik: 'Waspadai opsi yang hubungannya terbalik arah, seperti “api : panas” (menimbulkan, bukan menghilangkan).'
        },
        {
          id: 'tiu-analogi-verbal-09',
          level: 'sulit',
          tanya: 'TERSENYUM : TERTAWA : TERBAHAK-BAHAK = ...',
          opsi: ['berlari : berjalan : merangkak', 'duduk : berdiri : berjalan', 'melihat : mendengar : meraba', 'berbisik : berbicara : berteriak', 'tidur : bermimpi : bangun'],
          kunci: 3,
          bahas: [
            'Ketiga kata soal adalah tingkatan ekspresi gembira dari yang paling lemah ke paling kuat (gradasi naik).',
            'Berbisik : berbicara : berteriak adalah tingkatan volume suara dari lemah ke kuat, cocok dan arahnya sama.',
            'Berlari : berjalan : merangkak memang gradasi, tetapi arahnya turun (cepat ke lambat). Opsi lain tidak membentuk gradasi: duduk–berdiri–berjalan adalah urutan gerak, melihat–mendengar–meraba adalah jenis indra, tidur–bermimpi–bangun adalah urutan peristiwa.'
          ],
          trik: 'Pada analogi tiga kata, cek dua hal: jenis hubungannya dan arahnya.'
        }
      ]
    },

    // ───────────────────────────── SILOGISME ─────────────────────────────
    {
      id: 'silogisme',
      judul: 'Silogisme dan Penarikan Kesimpulan',
      ringkas: 'Menarik kesimpulan yang pasti benar dari premis “semua/sebagian/tidak ada” dan “jika–maka”.',
      materi: [
        {
          judul: 'Silogisme kategoris (semua, sebagian, tidak ada)',
          blok: [
            {
              tabel: {
                kolom: ['Premis 1', 'Premis 2', 'Kesimpulan sah'],
                baris: [
                  ['Semua A adalah B', 'Semua B adalah C', 'Semua A adalah C'],
                  ['Semua A adalah B', 'X adalah A', 'X adalah B'],
                  ['Semua A adalah B', 'Sebagian C adalah A', 'Sebagian C adalah B'],
                  ['Tidak ada A yang B', 'Semua C adalah A', 'Tidak ada C yang B'],
                  ['Semua A adalah B', 'Tidak ada B yang C', 'Tidak ada A yang C'],
                  ['Sebagian A adalah B', 'Sebagian B adalah C', 'Tidak ada kesimpulan pasti']
                ]
              }
            },
            { tip: 'Gambar diagram Venn: “semua A adalah B” = lingkaran A di dalam B; “tidak ada A yang B” = dua lingkaran terpisah; “sebagian” = minimal satu anggota di irisan.' },
            { awas: '“Semua A adalah B” **tidak** berarti “semua B adalah A”. Dua premis “sebagian” tidak pernah menghasilkan kesimpulan pasti.' }
          ]
        },
        {
          judul: 'Logika jika–maka',
          blok: [
            {
              tabel: {
                kolom: ['Nama pola', 'Premis', 'Kesimpulan'],
                baris: [
                  ['Modus ponens', 'Jika p maka q; p terjadi', 'q terjadi'],
                  ['Modus tollens', 'Jika p maka q; q tidak terjadi', 'p tidak terjadi'],
                  ['Silogisme hipotetis', 'Jika p maka q; jika q maka r', 'Jika p maka r'],
                  ['Silogisme disjungtif', 'p atau q; bukan p', 'q']
                ]
              }
            },
            { awas: 'Dua kesalahan klasik: (1) **menegaskan akibat**: jika p maka q; q terjadi, lalu menyimpulkan p (tidak sah); (2) **mengingkari sebab**: jika p maka q; p tidak terjadi, lalu menyimpulkan q tidak terjadi (tidak sah).' }
          ]
        },
        {
          judul: 'Pernyataan setara dan ingkaran',
          blok: [
            {
              ul: [
                '“Jika p maka q” setara dengan kontraposisinya “jika bukan q maka bukan p”, dan setara dengan “bukan p atau q”.',
                'Konvers (“jika q maka p”) dan invers (“jika bukan p maka bukan q”) **tidak** setara dengan pernyataan awal.',
                'Ingkaran “semua A adalah B” = “ada (sebagian) A yang bukan B”.',
                'Ingkaran “ada A yang B” = “tidak ada A yang B”.',
                'Ingkaran “p dan q” = “bukan p atau bukan q”; ingkaran “p atau q” = “bukan p dan bukan q”.',
                'Ingkaran “jika p maka q” = “p dan bukan q”.'
              ]
            },
            {
              ol: [
                'Ubah premis menjadi simbol (p, q, A, B).',
                'Cocokkan dengan pola sah di tabel.',
                'Terjemahkan kembali ke kalimat, lalu cari opsi yang maknanya sama (bisa dalam bentuk kontraposisi).'
              ]
            },
            { tip: 'Opsi yang memuat informasi baru di luar premis, atau memakai kata “mungkin”, hampir pasti bukan kesimpulan yang sah.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-silogisme-01',
          level: 'mudah',
          tanya: 'Semua pegawai negeri wajib mengikuti apel pagi.\nRina adalah pegawai negeri.\nKesimpulan yang tepat adalah ...',
          opsi: ['Rina mungkin mengikuti apel pagi.', 'Rina tidak wajib mengikuti apel pagi.', 'Semua yang mengikuti apel pagi adalah pegawai negeri.', 'Rina wajib mengikuti apel pagi.', 'Tidak dapat ditarik kesimpulan.'],
          kunci: 3,
          bahas: [
            'Pola: Semua A adalah B; X adalah A; maka X adalah B.',
            'A = pegawai negeri, B = wajib mengikuti apel pagi, X = Rina. Kesimpulan: Rina wajib mengikuti apel pagi.',
            '“Mungkin” terlalu lemah karena kesimpulannya pasti; “semua yang mengikuti apel adalah pegawai negeri” membalik premis (konvers) sehingga tidak sah.'
          ]
        },
        {
          id: 'tiu-silogisme-02',
          level: 'mudah',
          tanya: 'Jika hujan turun, jalan raya basah.\nPagi ini jalan raya tidak basah.\nKesimpulan yang tepat adalah ...',
          opsi: ['Pagi ini hujan tidak turun.', 'Pagi ini hujan turun.', 'Jalan raya basah karena hal lain.', 'Hujan turun, tetapi jalan raya tidak basah.', 'Tidak dapat ditarik kesimpulan.'],
          kunci: 0,
          bahas: [
            'Simbolkan: p = hujan turun, q = jalan raya basah. Premis: jika p maka q; bukan q.',
            'Ini pola **modus tollens**, kesimpulannya bukan p: pagi ini hujan tidak turun.',
            'Opsi “hujan turun, tetapi jalan tidak basah” bertentangan dengan premis pertama; opsi “basah karena hal lain” bertentangan dengan premis kedua.'
          ]
        },
        {
          id: 'tiu-silogisme-03',
          level: 'sulit',
          tanya: 'Jika Andi rajin berlatih, ia lolos seleksi.\nJika Andi lolos seleksi, ia mewakili sekolah dalam lomba.\nKesimpulan yang sah adalah ...',
          opsi: ['Jika Andi mewakili sekolah, ia rajin berlatih.', 'Jika Andi tidak rajin berlatih, ia tidak mewakili sekolah.', 'Andi rajin berlatih, tetapi tidak mewakili sekolah.', 'Jika Andi tidak lolos seleksi, ia tidak mewakili sekolah.', 'Jika Andi tidak mewakili sekolah, ia tidak rajin berlatih.'],
          kunci: 4,
          bahas: [
            'Simbolkan: p = rajin berlatih, q = lolos seleksi, r = mewakili sekolah. Premis: p → q dan q → r.',
            'Silogisme hipotetis menghasilkan p → r: “jika Andi rajin berlatih, ia mewakili sekolah”. Bentuk ini tidak ada di opsi, jadi cari bentuk yang setara.',
            'Kontraposisi p → r adalah bukan r → bukan p: “jika Andi tidak mewakili sekolah, ia tidak rajin berlatih”.',
            'Pengecoh: “jika mewakili maka rajin” adalah konvers; “jika tidak rajin maka tidak mewakili” adalah invers; “jika tidak lolos maka tidak mewakili” adalah invers premis kedua; “rajin tetapi tidak mewakili” adalah ingkaran p → r. Semuanya tidak sah.'
          ],
          trik: 'Kalau kesimpulan langsung tidak ada di opsi, cari kontraposisinya.'
        },
        {
          id: 'tiu-silogisme-04',
          level: 'sedang',
          tanya: 'Semua atlet nasional menjalani tes kesehatan.\nSebagian mahasiswa adalah atlet nasional.\nKesimpulan yang tepat adalah ...',
          opsi: ['Semua mahasiswa menjalani tes kesehatan.', 'Sebagian mahasiswa menjalani tes kesehatan.', 'Sebagian mahasiswa tidak menjalani tes kesehatan.', 'Semua yang menjalani tes kesehatan adalah atlet nasional.', 'Tidak ada mahasiswa yang menjalani tes kesehatan.'],
          kunci: 1,
          bahas: [
            'Pola: Semua A adalah B; sebagian C adalah A; maka sebagian C adalah B.',
            'Mahasiswa yang menjadi atlet nasional pasti menjalani tes, jadi sebagian mahasiswa menjalani tes kesehatan.',
            '“Semua mahasiswa” terlalu luas. “Sebagian mahasiswa tidak menjalani tes” juga tidak pasti, sebab bisa saja semua mahasiswa kebetulan atlet. Opsi “semua yang menjalani tes adalah atlet” adalah konvers premis.'
          ],
          trik: 'Premis “sebagian” menghasilkan kesimpulan “sebagian”, bukan “semua”.'
        },
        {
          id: 'tiu-silogisme-05',
          level: 'sedang',
          tanya: 'Tidak ada peserta yang terlambat diizinkan masuk ruang ujian.\nSemua anggota kelompok B adalah peserta yang terlambat.\nKesimpulan yang tepat adalah ...',
          opsi: ['Sebagian anggota kelompok B diizinkan masuk ruang ujian.', 'Semua yang tidak diizinkan masuk adalah anggota kelompok B.', 'Tidak ada anggota kelompok B yang diizinkan masuk ruang ujian.', 'Sebagian anggota kelompok B tidak terlambat.', 'Semua anggota kelompok B diizinkan masuk ruang ujian.'],
          kunci: 2,
          bahas: [
            'Pola: Tidak ada A yang B; semua C adalah A; maka tidak ada C yang B.',
            'A = peserta terlambat, B = diizinkan masuk, C = anggota kelompok B. Kesimpulan: tidak ada anggota kelompok B yang diizinkan masuk.',
            '“Semua yang tidak diizinkan masuk adalah anggota kelompok B” tidak sah karena peserta terlambat lain di luar kelompok B juga tidak diizinkan.'
          ]
        },
        {
          id: 'tiu-silogisme-06',
          level: 'mudah',
          tanya: 'Setiap hari Budi berangkat ke kantor naik bus atau kereta.\nHari ini Budi tidak naik bus.\nKesimpulan yang tepat adalah ...',
          opsi: ['Hari ini Budi naik kereta.', 'Hari ini Budi tidak berangkat ke kantor.', 'Hari ini Budi naik bus dan kereta.', 'Besok Budi naik bus.', 'Hari ini Budi tidak naik kereta.'],
          kunci: 0,
          bahas: [
            'Pola silogisme disjungtif: p atau q; bukan p; maka q.',
            'Pilihannya hanya bus atau kereta. Karena bus gugur, hari ini Budi naik kereta.',
            '“Besok Budi naik bus” memuat informasi baru yang tidak ada di premis.'
          ]
        },
        {
          id: 'tiu-silogisme-07',
          level: 'sedang',
          tanya: 'Ingkaran dari pernyataan “Semua peserta lulus ujian” adalah ...',
          opsi: ['Semua peserta tidak lulus ujian.', 'Tidak ada peserta yang lulus ujian.', 'Sebagian peserta lulus ujian.', 'Ada peserta yang tidak lulus ujian.', 'Ada peserta yang lulus ujian.'],
          kunci: 3,
          bahas: [
            'Ingkaran membuat pernyataan awal menjadi salah. “Semua peserta lulus” cukup dibantah dengan satu contoh peserta yang tidak lulus.',
            'Rumus: ingkaran “semua A adalah B” = “ada A yang bukan B”, yaitu ada peserta yang tidak lulus ujian.',
            '“Semua peserta tidak lulus” dan “tidak ada peserta yang lulus” terlalu kuat; keduanya bukan ingkaran, melainkan pernyataan ekstrem yang berlawanan.'
          ],
          trik: 'Ingkaran “semua” = “ada … yang tidak”; ingkaran “ada” = “tidak ada”.'
        },
        {
          id: 'tiu-silogisme-08',
          level: 'sulit',
          tanya: 'Jika seseorang perokok aktif, ia berisiko tinggi terkena penyakit paru.\nPak Dedi berisiko tinggi terkena penyakit paru.\nKesimpulan yang tepat adalah ...',
          opsi: ['Pak Dedi perokok aktif.', 'Pak Dedi bukan perokok aktif.', 'Pak Dedi pasti pernah merokok.', 'Semua orang yang berisiko tinggi terkena penyakit paru adalah perokok aktif.', 'Tidak dapat ditarik kesimpulan yang pasti tentang kebiasaan merokok Pak Dedi.'],
          kunci: 4,
          bahas: [
            'Simbolkan: p = perokok aktif, q = berisiko tinggi. Premis: jika p maka q; q terjadi.',
            'Ini kesalahan **menegaskan akibat**. Risiko tinggi bisa disebabkan hal lain (polusi, keturunan), jadi p tidak bisa dipastikan.',
            'Opsi “perokok aktif” dan “pasti pernah merokok” jatuh ke kesalahan itu; opsi “bukan perokok” juga tidak terbukti; opsi “semua yang berisiko adalah perokok” adalah konvers premis. Yang tersisa: tidak dapat disimpulkan.'
          ],
          trik: 'Jika yang diketahui hanya “akibat”-nya, “sebab”-nya tidak bisa dipastikan.'
        },
        {
          id: 'tiu-silogisme-09',
          level: 'sedang',
          tanya: 'Pernyataan yang setara dengan “Jika anggaran disetujui, proyek dimulai bulan Maret” adalah ...',
          opsi: ['Jika proyek dimulai bulan Maret, anggaran disetujui.', 'Jika proyek tidak dimulai bulan Maret, anggaran tidak disetujui.', 'Jika anggaran tidak disetujui, proyek tidak dimulai bulan Maret.', 'Anggaran disetujui dan proyek tidak dimulai bulan Maret.', 'Anggaran disetujui atau proyek dimulai bulan Maret.'],
          kunci: 1,
          bahas: [
            'Simbolkan: p = anggaran disetujui, q = proyek dimulai Maret. Pernyataan: p → q.',
            'Bentuk setara p → q adalah kontraposisi (bukan q → bukan p) atau “bukan p atau q”.',
            'Kontraposisi: jika proyek tidak dimulai bulan Maret, anggaran tidak disetujui.',
            'Opsi lain: konvers (q → p), invers (bukan p → bukan q), ingkaran (p dan bukan q), dan “p atau q” — tidak ada yang setara.'
          ],
          trik: 'Kontraposisi = tukar posisi + ingkar keduanya.'
        },
        {
          id: 'tiu-silogisme-10',
          level: 'sulit',
          tanya: 'Semua manajer mengikuti rapat pagi.\nTidak ada peserta rapat pagi yang bertugas di lapangan hari ini.\nSebagian staf bertugas di lapangan hari ini.\nKesimpulan yang pasti benar adalah ...',
          opsi: ['Semua staf bukan manajer.', 'Sebagian manajer bertugas di lapangan hari ini.', 'Sebagian staf bukan manajer.', 'Tidak ada staf yang mengikuti rapat pagi.', 'Sebagian staf mengikuti rapat pagi.'],
          kunci: 2,
          bahas: [
            'Gabungkan premis 1 dan 2: semua manajer ikut rapat, dan tidak ada peserta rapat yang di lapangan, maka tidak ada manajer yang bertugas di lapangan.',
            'Premis 3: sebagian staf bertugas di lapangan. Staf yang di lapangan itu pasti bukan manajer, maka sebagian staf bukan manajer.',
            '“Semua staf bukan manajer” terlalu luas, sebab staf yang tidak di lapangan bisa saja manajer. “Tidak ada staf yang ikut rapat” dan “sebagian staf ikut rapat” tidak dapat dipastikan. “Sebagian manajer di lapangan” bertentangan dengan premis.'
          ],
          trik: 'Kerjakan bertahap: satukan dua premis dulu, lalu hubungkan dengan premis ketiga.'
        }
      ]
    },

    // ───────────────────────────── ANALITIS ─────────────────────────────
    {
      id: 'analitis',
      judul: 'Penalaran Analitis',
      ringkas: 'Menyusun urutan, posisi duduk, jadwal, dan pasangan siapa-melakukan-apa dari sejumlah syarat.',
      materi: [
        {
          judul: 'Langkah umum',
          blok: [
            {
              ol: [
                'Baca semua syarat, lalu tulis singkat dalam simbol: A > B, L = K + 1, N ≠ Senin.',
                'Mulai dari syarat yang **pasti** (posisi tetap), lalu syarat yang paling membatasi.',
                'Buat alat bantu: garis urutan, kotak kursi, tabel jadwal, atau matriks.',
                'Jika masih bercabang, uji tiap kemungkinan dan coret yang melanggar syarat.',
                'Jawab tepat sesuai pertanyaan: “pasti benar”, “mungkin benar”, atau “tidak mungkin”.'
              ]
            },
            { awas: '“Di sebelah kiri” bisa berjauhan; “**tepat** di sebelah kiri” berarti bersebelahan langsung. Bedakan juga “pasti benar” dengan “mungkin benar”.' }
          ]
        },
        {
          judul: 'Alat bantu per jenis soal',
          blok: [
            {
              tabel: {
                kolom: ['Jenis soal', 'Alat bantu', 'Catatan'],
                baris: [
                  ['Urutan (tinggi, nilai, kedatangan)', 'Rantai A > B > C', 'Sambungkan rantai lewat nama yang sama'],
                  ['Duduk berjajar', 'Kotak bernomor 1 sampai n', 'Isi kursi tetap lebih dulu'],
                  ['Duduk melingkar', 'Lingkaran; tetapkan satu orang dulu', '“Berhadapan” hanya ada bila jumlah kursi genap'],
                  ['Jadwal', 'Tabel hari × orang', 'Syarat “sehari sebelum/sesudah” = pasangan blok'],
                  ['Siapa-melakukan-apa', 'Matriks centang/silang', 'Setiap baris dan kolom hanya satu centang']
                ]
              }
            },
            { tip: 'Pasangan yang harus berdempetan (misalnya K tepat sebelum L) perlakukan sebagai satu blok. Jumlah posisi yang mungkin langsung berkurang drastis.' },
            { tip: 'Syarat “jika … maka …” sering dipakai dalam bentuk kontraposisinya: kalau akibatnya mustahil, sebabnya juga mustahil.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-analitis-01',
          level: 'mudah',
          tanya: 'Nilai Ani lebih tinggi daripada Budi. Nilai Cici lebih rendah daripada Budi, tetapi lebih tinggi daripada Dodi. Nilai Eka lebih tinggi daripada Ani. Tidak ada dua orang yang nilainya sama.\nSiapa yang nilainya tertinggi ketiga?',
          opsi: ['Ani', 'Budi', 'Cici', 'Dodi', 'Eka'],
          kunci: 1,
          bahas: [
            'Tulis rantai: Ani > Budi; Budi > Cici > Dodi; Eka > Ani.',
            'Sambungkan: Eka > Ani > Budi > Cici > Dodi.',
            'Urutan dari tertinggi: Eka (1), Ani (2), Budi (3). Jadi tertinggi ketiga adalah Budi.'
          ]
        },
        {
          id: 'tiu-analitis-02',
          level: 'sedang',
          tanya: 'Enam pegawai, yaitu F, G, H, J, K, dan L, tiba di kantor satu per satu (tidak ada yang bersamaan).\n• G tiba tepat setelah F.\n• H tiba sebelum F.\n• L tiba setelah G.\n• K tiba paling akhir.\n• J tidak tiba paling awal.\nSiapa yang pasti tiba paling awal?',
          opsi: ['F', 'G', 'H', 'J', 'L'],
          kunci: 2,
          bahas: [
            'K pasti di urutan ke-6. Sisa urutan 1–5 untuk F, G, H, J, L.',
            'Dari syarat: H sebelum F, F langsung diikuti G, dan L setelah G. Jadi H … F G … L.',
            'F, G, dan L tidak bisa paling awal karena ada yang harus mendahului mereka. J dilarang paling awal. Satu-satunya yang mungkin di urutan pertama adalah H.',
            'Cek: susunan H J F G L K memenuhi semua syarat, sehingga H memang pasti paling awal.'
          ],
          trik: 'Untuk “siapa yang pasti pertama”, coret saja yang punya pendahulu wajib atau dilarang di posisi itu.'
        },
        {
          id: 'tiu-analitis-03',
          level: 'sedang',
          tanya: 'Lima orang, yaitu P, Q, R, S, dan T, duduk berjajar di lima kursi bernomor 1 sampai 5 dari kiri.\n• R duduk di kursi nomor 5.\n• P duduk tepat di sebelah kiri T.\n• Q tidak duduk bersebelahan dengan P maupun T.\n• S tidak duduk di kursi nomor 2.\nSiapa yang duduk di kursi nomor 4?',
          opsi: ['P', 'Q', 'R', 'S', 'T'],
          kunci: 1,
          bahas: [
            'R di kursi 5. Blok “P T” bisa di kursi (1,2), (2,3), atau (3,4).',
            'Blok (2,3): Q hanya bisa di kursi 1 atau 4, keduanya bersebelahan dengan P atau T. Gugur.',
            'Blok (3,4): Q harus di kursi 1 (kursi 2 bersebelahan dengan P), sehingga S di kursi 2. Melanggar syarat S. Gugur.',
            'Blok (1,2): Q tidak boleh di kursi 3 (bersebelahan dengan T), jadi Q di kursi 4 dan S di kursi 3. Susunan: P T S Q R.',
            'Kursi nomor 4 ditempati Q.'
          ]
        },
        {
          id: 'tiu-analitis-04',
          level: 'sedang',
          tanya: 'Dani, Eko, dan Fani masing-masing bekerja sebagai guru, perawat, atau programmer (pekerjaan berbeda) dan tinggal di Bandung, Medan, atau Surabaya (kota berbeda).\n• Programmer tinggal di Medan.\n• Dani bukan guru dan tidak tinggal di Medan.\n• Eko tinggal di Surabaya.\nPekerjaan Eko dan kota tempat tinggal perawat berturut-turut adalah ...',
          opsi: ['guru; Bandung', 'perawat; Surabaya', 'guru; Medan', 'programmer; Bandung', 'guru; Surabaya'],
          kunci: 0,
          bahas: [
            'Kota: Eko di Surabaya; Dani tidak di Medan, maka Dani di Bandung; sisanya Fani di Medan.',
            'Programmer tinggal di Medan, maka Fani programmer.',
            'Dani bukan guru dan bukan programmer, maka Dani perawat; Eko guru.',
            'Jadi pekerjaan Eko guru, dan perawat (Dani) tinggal di Bandung.'
          ],
          trik: 'Isi matriks kota dulu karena syaratnya paling pasti, baru pekerjaan.'
        },
        {
          id: 'tiu-analitis-05',
          level: 'mudah',
          tanya: 'Lima pegawai, yaitu K, L, M, N, dan O, mendapat jadwal piket Senin sampai Jumat, masing-masing satu hari.\n• M piket hari Rabu.\n• K piket sehari sebelum L.\n• N tidak piket hari Senin maupun Jumat.\n• O piket setelah L.\nSiapa yang piket hari Kamis?',
          opsi: ['K', 'L', 'M', 'N', 'O'],
          kunci: 3,
          bahas: [
            'M di Rabu. Hari tersisa: Senin, Selasa, Kamis, Jumat.',
            'Blok K–L (berurutan) hanya muat di Senin–Selasa atau Kamis–Jumat.',
            'Jika K–L di Kamis–Jumat, O harus setelah Jumat: mustahil. Jadi K Senin, L Selasa.',
            'Sisa Kamis dan Jumat untuk N dan O. N tidak boleh Jumat, maka N Kamis dan O Jumat.'
          ]
        },
        {
          id: 'tiu-analitis-06',
          level: 'sedang',
          tanya: 'Enam orang, yaitu A, B, C, D, E, dan F, duduk mengelilingi meja bundar dengan enam kursi berjarak sama.\n• A duduk berhadapan dengan D.\n• B duduk bersebelahan dengan A.\n• C tidak duduk bersebelahan dengan A.\n• E duduk berhadapan dengan B.\nSiapa yang duduk berhadapan dengan C?',
          opsi: ['A', 'B', 'D', 'E', 'F'],
          kunci: 4,
          bahas: [
            'Beri nomor kursi 1–6 melingkar; kursi berhadapan berselisih 3. Tetapkan A di kursi 1, maka D di kursi 4.',
            'B bersebelahan dengan A: kursi 2 atau 6. Karena simetris, ambil B di kursi 2, maka E (berhadapan B) di kursi 5.',
            'Sisa kursi 3 dan 6 untuk C dan F. Kursi 6 bersebelahan dengan A, maka C di kursi 3 dan F di kursi 6.',
            'Kursi 3 berhadapan dengan kursi 6, jadi C berhadapan dengan F (hasilnya sama bila B di kursi 6).'
          ],
          trik: 'Pada meja bundar, kunci satu orang di satu kursi untuk menghilangkan kemungkinan rotasi.'
        },
        {
          id: 'tiu-analitis-07',
          level: 'sulit',
          tanya: 'Gita, Hadi, Indra, dan Joko masing-masing ditempatkan di satu bagian berbeda: Keuangan, Umum, Kepegawaian, dan Perencanaan.\n• Gita tidak ditempatkan di Keuangan maupun Umum.\n• Hadi ditempatkan di Perencanaan atau Kepegawaian.\n• Indra tidak ditempatkan di Umum.\n• Jika Gita di Kepegawaian, Joko di Keuangan.\nBagian tempat Hadi dan Joko berturut-turut adalah ...',
          opsi: ['Perencanaan dan Umum', 'Kepegawaian dan Keuangan', 'Kepegawaian dan Umum', 'Perencanaan dan Keuangan', 'Keuangan dan Umum'],
          kunci: 2,
          bahas: [
            'Gita hanya bisa di Kepegawaian atau Perencanaan; Hadi juga hanya di Perencanaan atau Kepegawaian. Jadi dua bagian itu pasti diisi Gita dan Hadi.',
            'Sisa Keuangan dan Umum untuk Indra dan Joko. Indra tidak di Umum, maka Indra di Keuangan dan Joko di Umum.',
            'Syarat terakhir: jika Gita di Kepegawaian, Joko di Keuangan. Joko ternyata di Umum, maka (modus tollens) Gita tidak di Kepegawaian, sehingga Gita di Perencanaan.',
            'Hadi di Kepegawaian, Joko di Umum.'
          ],
          trik: 'Cari dua orang yang pilihannya sama-sama terbatas pada dua bagian yang sama; keduanya pasti “mengunci” bagian itu.'
        }
      ]
    },

    // ───────────────────────────── BERHITUNG ─────────────────────────────
    {
      id: 'berhitung',
      judul: 'Berhitung Cepat',
      ringkas: 'Pecahan, desimal, persen, pangkat, akar, dan trik operasi cepat tanpa kalkulator.',
      materi: [
        {
          judul: 'Pecahan, desimal, dan persen',
          blok: [
            {
              tabel: {
                kolom: ['Pecahan', 'Desimal', 'Persen'],
                baris: [
                  ['1/2', '0,5', '50%'],
                  ['1/3', '0,333…', '33,33…%'],
                  ['1/4', '0,25', '25%'],
                  ['1/5', '0,2', '20%'],
                  ['1/6', '0,1666…', '16,66…%'],
                  ['1/8', '0,125', '12,5%'],
                  ['3/8', '0,375', '37,5%'],
                  ['5/8', '0,625', '62,5%'],
                  ['1/20', '0,05', '5%'],
                  ['1/25', '0,04', '4%']
                ]
              }
            },
            {
              ul: [
                'a% dari b = b% dari a. Contoh: 16% dari 25 = 25% dari 16 = 4.',
                'x% dari y% dari z = x × y × z ÷ 10.000.',
                'Penjumlahan pecahan: samakan penyebut dengan KPK.',
                'Pembagian desimal: geser koma pembagi dan yang dibagi sama banyak.'
              ]
            }
          ]
        },
        {
          judul: 'Pangkat dan akar',
          blok: [
            {
              ul: [
                'a^m × a^n = a^(m+n);  a^m ÷ a^n = a^(m−n);  (a^m)^n = a^(m×n);  a^0 = 1.',
                '√(a × b) = √a × √b; √(a/b) = √a ÷ √b.',
                'Hafalkan kuadrat 11–25 (121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625) dan kubik 1–12 (1, 8, 27, 64, 125, 216, 343, 512, 729, 1.000, 1.331, 1.728).'
              ]
            },
            { tip: 'Menebak akar kuadrat: lihat angka satuan. Kuadrat berakhiran 4 berasal dari bilangan berakhiran 2 atau 8; berakhiran 6 dari 4 atau 6; berakhiran 9 dari 3 atau 7. Contoh √1.764: 40² = 1.600 dan 45² = 2.025, satuan 4 → 42.' },
            { tip: 'Menebak akar pangkat tiga: satuan kubik menentukan satuan akarnya (…7 berasal dari …3, …3 dari …7, …8 dari …2, …2 dari …8; sisanya sama). Contoh ∛2.197: 2.197 di antara 10³ dan 20³, satuan 7 → 13.' }
          ]
        },
        {
          judul: 'Operasi cepat',
          blok: [
            {
              tabel: {
                kolom: ['Trik', 'Contoh'],
                baris: [
                  ['(a + b)(a − b) = a² − b²', '47 × 53 = 50² − 3² = 2.491'],
                  ['a² − b² = (a + b)(a − b)', '2.025² − 2.024² = 4.049 × 1'],
                  ['× 5 = × 10 lalu ÷ 2', '68 × 5 = 680 ÷ 2 = 340'],
                  ['× 25 = × 100 lalu ÷ 4', '36 × 25 = 3.600 ÷ 4 = 900'],
                  ['× 99 = × 100 lalu kurangi sekali', '43 × 99 = 4.300 − 43 = 4.257'],
                  ['Faktorkan suku yang sama', '2^10 − 2^9 = 2^9(2 − 1) = 2^9']
                ]
              }
            },
            { tip: 'Lihat opsi sebelum menghitung. Sering cukup memperkirakan besarnya atau mengecek angka satuan untuk menyingkirkan empat opsi.' },
            { awas: 'Jangan langsung mengurangkan pangkat: 2^10 − 2^9 − 2^8 bukan 2^(10 − 9 − 8). Pangkat hanya dijumlah atau dikurang bila basisnya **dikali** atau **dibagi**.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-berhitung-01',
          level: 'mudah',
          tanya: 'Hasil dari 25% × 480 + 0,75 × 120 adalah ...',
          opsi: ['200', '190', '230', '210', '240'],
          kunci: 3,
          bahas: [
            '25% × 480 = 480 ÷ 4 = 120.',
            '0,75 × 120 = 3/4 × 120 = 90.',
            '120 + 90 = 210.'
          ],
          trik: '25% = 1/4 dan 0,75 = 3/4; ubah ke pecahan agar cukup membagi 4.'
        },
        {
          id: 'tiu-berhitung-02',
          level: 'mudah',
          tanya: '15% dari 40% dari 2.000 adalah ...',
          opsi: ['80', '100', '150', '300', '120'],
          kunci: 4,
          bahas: [
            '40% dari 2.000 = 800.',
            '15% dari 800 = 10% (80) + 5% (40) = 120.',
            'Cara rumus: 15 × 40 × 2.000 ÷ 10.000 = 120.'
          ]
        },
        {
          id: 'tiu-berhitung-03',
          level: 'mudah',
          tanya: 'Hasil dari 47 × 53 adalah ...',
          opsi: ['2.481', '2.491', '2.501', '2.409', '2.591'],
          kunci: 1,
          bahas: [
            '47 dan 53 berjarak sama (3) dari 50, jadi 47 × 53 = (50 − 3)(50 + 3).',
            '= 50² − 3² = 2.500 − 9 = 2.491.'
          ],
          trik: 'Satuan 7 × 3 = 21, jadi hasil pasti berakhiran 1: tinggal 2.481, 2.491, 2.501, atau 2.591.'
        },
        {
          id: 'tiu-berhitung-04',
          level: 'sedang',
          tanya: 'Hasil dari 2/3 + 3/4 − 5/6 adalah ...',
          opsi: ['7/12', '5/12', '2/3', '3/4', '11/12'],
          kunci: 0,
          bahas: [
            'KPK dari 3, 4, dan 6 adalah 12.',
            '2/3 = 8/12; 3/4 = 9/12; 5/6 = 10/12.',
            '8/12 + 9/12 − 10/12 = 7/12.'
          ]
        },
        {
          id: 'tiu-berhitung-05',
          level: 'sedang',
          tanya: 'Nilai dari √1.764 + ∛2.197 adalah ...',
          opsi: ['55', '53', '54', '56', '65'],
          kunci: 0,
          bahas: [
            '√1.764: 40² = 1.600 dan 45² = 2.025, jadi akarnya antara 40 dan 45. Satuan 4 berasal dari 2 atau 8, maka 42 (42² = 1.764).',
            '∛2.197: 10³ = 1.000 dan 20³ = 8.000, jadi antara 10 dan 20. Satuan 7 berasal dari 3, maka 13 (13³ = 2.197).',
            '42 + 13 = 55.'
          ]
        },
        {
          id: 'tiu-berhitung-06',
          level: 'sedang',
          tanya: 'Nilai dari 2^10 − 2^9 − 2^8 adalah ...',
          opsi: ['2^−7', '2^7', '2^9', '2^8', '1'],
          kunci: 3,
          bahas: [
            'Faktorkan suku terkecil: 2^8 × (2^2 − 2^1 − 1).',
            '= 2^8 × (4 − 2 − 1) = 2^8 × 1 = 2^8 = 256.',
            'Pengecoh 2^−7 muncul dari kesalahan mengurangkan pangkat langsung (10 − 9 − 8).'
          ],
          trik: 'Cara lain: 2^10 − 2^9 = 2^9; lalu 2^9 − 2^8 = 2^8.'
        },
        {
          id: 'tiu-berhitung-07',
          level: 'sedang',
          tanya: 'Hasil dari 2.025² − 2.024² adalah ...',
          opsi: ['1', '4.048', '4.050', '2.025', '4.049'],
          kunci: 4,
          bahas: [
            'Gunakan a² − b² = (a + b)(a − b).',
            '= (2.025 + 2.024)(2.025 − 2.024) = 4.049 × 1 = 4.049.'
          ],
          trik: 'Selisih kuadrat dua bilangan berurutan = jumlah kedua bilangan itu.'
        },
        {
          id: 'tiu-berhitung-08',
          level: 'sulit',
          tanya: 'Hasil dari (3,6 × 0,25 + 0,4 × 2,25) ÷ 0,9 adalah ...',
          opsi: ['0,2', '2', '1', '1,8', '20'],
          kunci: 1,
          bahas: [
            '3,6 × 0,25 = 3,6 ÷ 4 = 0,9.',
            '0,4 × 2,25 = 0,9.',
            'Jumlahnya 1,8, lalu 1,8 ÷ 0,9 = 2.'
          ],
          trik: '× 0,25 sama dengan ÷ 4.'
        },
        {
          id: 'tiu-berhitung-09',
          level: 'sulit',
          tanya: 'Jika 1/x = 0,4 dan y = 5/8, nilai x + 1/y adalah ...',
          opsi: ['1,025', '3,1', '4,1', '2,9', '4,0'],
          kunci: 2,
          bahas: [
            '1/x = 0,4 = 2/5, maka x = 5/2 = 2,5.',
            'y = 5/8, maka 1/y = 8/5 = 1,6.',
            'x + 1/y = 2,5 + 1,6 = 4,1.',
            'Pengecoh 1,025 muncul jika langsung menjumlahkan 0,4 + 0,625 tanpa membalik pecahan.'
          ]
        }
      ]
    },

    // ───────────────────────────── DERET ─────────────────────────────
    {
      id: 'deret',
      judul: 'Deret Angka dan Huruf',
      ringkas: 'Menemukan pola deret: aritmetika, geometri, bertingkat, selang-seling, Fibonacci, dan kali-tambah.',
      materi: [
        {
          judul: 'Jenis pola deret',
          blok: [
            {
              tabel: {
                kolom: ['Pola', 'Contoh', 'Ciri'],
                baris: [
                  ['Aritmetika', '3, 7, 11, 15', 'Selisih tetap (+4)'],
                  ['Geometri', '2, 6, 18, 54', 'Rasio tetap (×3)'],
                  ['Bertingkat', '2, 5, 10, 17, 26', 'Selisihnya membentuk deret baru (3, 5, 7, 9)'],
                  ['Selang-seling', '4, 20, 7, 18, 10, 16', 'Suku ganjil dan suku genap punya pola sendiri'],
                  ['Fibonacci', '1, 4, 5, 9, 14', 'Suku = jumlah dua suku sebelumnya'],
                  ['Kali-tambah', '2, 5, 11, 23', '× 2 lalu + 1'],
                  ['Pengali naik', '1, 2, 6, 24', '× 2, × 3, × 4, …'],
                  ['Kuadrat/kubik', '1, 4, 9, 16', 'n², atau selisih berupa bilangan kuadrat']
                ]
              }
            }
          ]
        },
        {
          judul: 'Langkah menemukan pola',
          blok: [
            {
              ol: [
                'Hitung selisih antarsuku yang berdekatan.',
                'Selisih tidak tetap? Hitung selisih tingkat dua, atau coba rasio (bagi).',
                'Deret naik-turun? Pisahkan suku ke-1, 3, 5, … dan suku ke-2, 4, 6, ….',
                'Naik sangat cepat? Coba pola kali atau kali-tambah.',
                'Uji pola pada **semua** suku yang diketahui sebelum menjawab.'
              ]
            },
            { awas: 'Jika soal meminta dua suku berikutnya, perhatikan urutannya. Pada deret selang-seling, suku berikutnya bisa berasal dari kelompok yang berbeda.' }
          ]
        },
        {
          judul: 'Deret huruf',
          blok: [
            { p: 'Ubah huruf menjadi angka urutan alfabet, kerjakan seperti deret angka, lalu ubah kembali.' },
            {
              tabel: {
                kolom: ['1–5', '6–10', '11–15', '16–20', '21–26'],
                baris: [
                  ['A B C D E', 'F G H I J', 'K L M N O', 'P Q R S T', 'U V W X Y Z']
                ]
              }
            },
            { tip: 'Jembatan keledai **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25. Huruf urutan dari belakang: Z = 1, Y = 2, … (posisi = 27 − n).' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-deret-01',
          level: 'mudah',
          tanya: '3, 7, 11, 15, 19, ...',
          opsi: ['21', '22', '24', '25', '23'],
          kunci: 4,
          bahas: [
            'Selisih antarsuku selalu 4 (deret aritmetika).',
            'Suku berikutnya 19 + 4 = 23.'
          ]
        },
        {
          id: 'tiu-deret-02',
          level: 'mudah',
          tanya: '2, 6, 18, 54, ...',
          opsi: ['162', '108', '148', '216', '170'],
          kunci: 0,
          bahas: [
            'Selisihnya 4, 12, 36 (tidak tetap), tetapi rasionya tetap: 6 ÷ 2 = 18 ÷ 6 = 54 ÷ 18 = 3.',
            'Suku berikutnya 54 × 3 = 162.'
          ]
        },
        {
          id: 'tiu-deret-03',
          level: 'sedang',
          tanya: '2, 5, 10, 17, 26, ...',
          opsi: ['37', '35', '36', '39', '33'],
          kunci: 0,
          bahas: [
            'Selisih: 3, 5, 7, 9 (bilangan ganjil berurutan), jadi selisih berikutnya 11.',
            '26 + 11 = 37.',
            'Cara lain: tiap suku = n² + 1 (1+1, 4+1, 9+1, 16+1, 25+1), suku ke-6 = 36 + 1 = 37.'
          ]
        },
        {
          id: 'tiu-deret-04',
          level: 'sedang',
          tanya: '4, 20, 7, 18, 10, 16, 13, ..., ...',
          opsi: ['16, 14', '14, 16', '15, 16', '14, 17', '12, 16'],
          kunci: 1,
          bahas: [
            'Deret naik-turun, pisahkan. Suku ganjil: 4, 7, 10, 13 (+3). Suku genap: 20, 18, 16 (−2).',
            'Suku ke-8 (kelompok genap): 16 − 2 = 14. Suku ke-9 (kelompok ganjil): 13 + 3 = 16.',
            'Urutannya 14, 16. Opsi “16, 14” memuat angka yang sama tetapi urutannya terbalik.'
          ]
        },
        {
          id: 'tiu-deret-05',
          level: 'sedang',
          tanya: '1, 4, 5, 9, 14, 23, ...',
          opsi: ['32', '38', '46', '37', '33'],
          kunci: 3,
          bahas: [
            'Selisih 3, 1, 4, 5, 9 tidak berpola sederhana; coba jumlah dua suku sebelumnya.',
            '1 + 4 = 5; 4 + 5 = 9; 5 + 9 = 14; 9 + 14 = 23. Pola Fibonacci.',
            'Suku berikutnya 14 + 23 = 37.'
          ]
        },
        {
          id: 'tiu-deret-06',
          level: 'sulit',
          tanya: '2, 5, 11, 23, 47, ...',
          opsi: ['94', '96', '95', '93', '71'],
          kunci: 2,
          bahas: [
            'Selisih: 3, 6, 12, 24, berlipat dua. Ini ciri pola kali-tambah.',
            'Uji × 2 + 1: 2 × 2 + 1 = 5; 5 × 2 + 1 = 11; 11 × 2 + 1 = 23; 23 × 2 + 1 = 47.',
            'Suku berikutnya 47 × 2 + 1 = 95 (sama dengan 47 + 48 dari pola selisih).'
          ]
        },
        {
          id: 'tiu-deret-07',
          level: 'sedang',
          tanya: 'A, C, F, J, O, ...',
          opsi: ['T', 'V', 'S', 'U', 'W'],
          kunci: 3,
          bahas: [
            'Ubah ke angka: A = 1, C = 3, F = 6, J = 10, O = 15.',
            'Selisih: 2, 3, 4, 5, jadi berikutnya + 6.',
            '15 + 6 = 21 = U.'
          ],
          trik: 'Ingat EJOTY: O = 15, T = 20, maka 21 tepat setelah T, yaitu U.'
        },
        {
          id: 'tiu-deret-08',
          level: 'sedang',
          tanya: 'B, Z, D, X, F, V, ..., ...',
          opsi: ['G, U', 'H, T', 'H, U', 'T, H', 'G, T'],
          kunci: 1,
          bahas: [
            'Pisahkan dua kelompok. Suku ganjil: B, D, F (2, 4, 6; maju 2), berikutnya H (8).',
            'Suku genap: Z, X, V (26, 24, 22; mundur 2), berikutnya T (20).',
            'Suku ke-7 adalah H dan suku ke-8 adalah T, jadi jawabannya H, T.'
          ]
        },
        {
          id: 'tiu-deret-09',
          level: 'sulit',
          tanya: '3, 4, 8, 17, 33, ...',
          opsi: ['49', '52', '57', '66', '58'],
          kunci: 4,
          bahas: [
            'Selisih: 1, 4, 9, 16, yaitu 1², 2², 3², 4².',
            'Selisih berikutnya 5² = 25.',
            '33 + 25 = 58.',
            'Pengecoh 49 dan 57 muncul jika selisih dianggap bertambah tetap (+16 atau +24).'
          ]
        },
        {
          id: 'tiu-deret-10',
          level: 'mudah',
          tanya: '1, 2, 6, 24, 120, ...',
          opsi: ['720', '240', '600', '840', '144'],
          kunci: 0,
          bahas: [
            'Rasio antarsuku: × 2, × 3, × 4, × 5.',
            'Berikutnya × 6: 120 × 6 = 720.'
          ]
        }
      ]
    },

    // ───────────────────────────── PERBANDINGAN KUANTITATIF ─────────────────────────────
    {
      id: 'perbandingan-kuantitatif',
      judul: 'Perbandingan Kuantitatif',
      ringkas: 'Membandingkan dua besaran x dan y: lebih besar, lebih kecil, sama, atau tidak dapat ditentukan.',
      materi: [
        {
          judul: 'Format dan pilihan jawaban',
          blok: [
            { p: 'Soal memberi dua besaran, x dan y. Tugasmu menentukan hubungan yang **pasti** berlaku untuk semua kemungkinan nilai.' },
            {
              tabel: {
                kolom: ['Pilihan', 'Dipilih bila'],
                baris: [
                  ['x > y', 'x selalu lebih besar daripada y'],
                  ['x < y', 'x selalu lebih kecil daripada y'],
                  ['x = y', 'x selalu sama dengan y'],
                  ['Tidak dapat ditentukan', 'Nilai berbeda bisa menghasilkan hubungan berbeda'],
                  ['x = 2y', 'x selalu tepat dua kali y (cek benar-benar, sering hanya pengecoh)']
                ]
              }
            }
          ]
        },
        {
          judul: 'Langkah dan trik',
          blok: [
            {
              ol: [
                'Jika x dan y berupa angka pasti, hitung atau sederhanakan keduanya ke bentuk yang sama (desimal, pecahan berpenyebut sama).',
                'Jika ada variabel, uji beberapa nilai: positif, negatif, nol, pecahan antara 0 dan 1, dan nilai batas.',
                'Satu contoh yang membalik hubungan sudah cukup untuk menjawab “tidak dapat ditentukan”.'
              ]
            },
            {
              ul: [
                'a% dari b = b% dari a.',
                'Bandingkan pecahan dengan perkalian silang: a/b dan c/d → bandingkan a × d dengan b × c (b, d positif).',
                'Untuk a > 0 berlaku a/(a + 1) < (a + 1)/(a + 2): pecahan berbentuk n/(n + 1) makin besar saat n makin besar.'
              ]
            },
            { awas: 'Persamaan x² = 49 menghasilkan x = 7 **atau** x = −7, sedangkan lambang √49 hanya bernilai 7. Bilangan bulat negatif juga membalik urutan kuadrat: −3 < 1, tetapi (−3)² > 1².' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-perbandingan-kuantitatif-01',
          level: 'mudah',
          tanya: 'x = 35% dari 80\ny = 80% dari 35\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 2,
          bahas: [
            'Sifat a% dari b = b% dari a, sebab keduanya sama dengan a × b ÷ 100.',
            'x = 35 × 80 ÷ 100 = 28; y = 80 × 35 ÷ 100 = 28.',
            'Jadi x = y.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-02',
          level: 'mudah',
          tanya: 'x = 3/8\ny = 0,4\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 1,
          bahas: [
            '3/8 = 0,375.',
            '0,375 < 0,4, jadi x < y.'
          ],
          trik: 'Hafalkan kelipatan 1/8: 0,125; 0,25; 0,375; 0,5; 0,625; 0,75; 0,875.'
        },
        {
          id: 'tiu-perbandingan-kuantitatif-03',
          level: 'sedang',
          tanya: 'x² = 49, dengan x bilangan real\ny = 7\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 3,
          bahas: [
            'x² = 49 memiliki dua penyelesaian: x = 7 atau x = −7.',
            'Jika x = 7, maka x = y. Jika x = −7, maka x < y.',
            'Hubungannya bisa berbeda, jadi tidak dapat ditentukan.'
          ],
          trik: 'Melihat x² di soal? Selalu ingat kemungkinan nilai negatif.'
        },
        {
          id: 'tiu-perbandingan-kuantitatif-04',
          level: 'sedang',
          tanya: 'x = √0,64 + √0,0036\ny = 0,85\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 0,
          bahas: [
            '√0,64 = 0,8 (karena 0,8² = 0,64).',
            '√0,0036 = 0,06 (karena 0,06² = 0,0036). Jumlah angka di belakang koma pada akar = separuh dari bilangan aslinya.',
            'x = 0,8 + 0,06 = 0,86, lebih besar daripada 0,85. Jadi x > y.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-05',
          level: 'sedang',
          tanya: 'Harga 4 pensil Rp10.000 dan harga 3 buku Rp21.000.\nx = harga 6 pensil\ny = harga 2 buku\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 0,
          bahas: [
            'Harga 1 pensil = 10.000 ÷ 4 = Rp2.500, maka x = 6 × 2.500 = Rp15.000.',
            'Harga 1 buku = 21.000 ÷ 3 = Rp7.000, maka y = 2 × 7.000 = Rp14.000.',
            'Rp15.000 > Rp14.000, jadi x > y.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-06',
          level: 'sulit',
          tanya: 'a adalah bilangan positif.\nx = a/(a + 1)\ny = (a + 1)/(a + 2)\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 1,
          bahas: [
            'Kali silang (semua penyebut positif): bandingkan a(a + 2) dengan (a + 1)².',
            'a(a + 2) = a² + 2a, sedangkan (a + 1)² = a² + 2a + 1.',
            'Ruas kanan selalu lebih besar 1, jadi x < y untuk setiap a positif.',
            'Uji cepat a = 1: x = 1/2 = 0,5 dan y = 2/3 ≈ 0,67, konsisten.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-07',
          level: 'sulit',
          tanya: 'p dan q adalah bilangan bulat dengan p > q.\nx = p²\ny = q²\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 3,
          bahas: [
            'Uji nilai positif: p = 2, q = 1, maka x = 4 > y = 1.',
            'Uji nilai negatif: p = 1, q = −3, maka x = 1 < y = 9.',
            'Uji p = 1, q = −1: x = y = 1.',
            'Hubungannya berubah-ubah, jadi tidak dapat ditentukan.'
          ],
          trik: 'Selalu coba bilangan negatif bila soal hanya menyebut “bilangan bulat”.'
        },
        {
          id: 'tiu-perbandingan-kuantitatif-08',
          level: 'sedang',
          tanya: 'x = jumlah besar sudut dalam segi enam\ny = 4 × 180°\nHubungan x dan y yang tepat adalah ...',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 2,
          bahas: [
            'Jumlah sudut dalam segi-n = (n − 2) × 180°.',
            'Segi enam: (6 − 2) × 180° = 720°.',
            'y = 4 × 180° = 720°. Jadi x = y.'
          ]
        }
      ]
    },

    // ───────────────────────────── SOAL CERITA ─────────────────────────────
    {
      id: 'soal-cerita',
      judul: 'Soal Cerita',
      ringkas: 'Kecepatan, kerja bersama, untung-rugi dan diskon, campuran, umur, serta rata-rata.',
      materi: [
        {
          judul: 'Rumus inti',
          blok: [
            {
              tabel: {
                kolom: ['Jenis', 'Rumus', 'Catatan'],
                baris: [
                  ['Jarak–kecepatan–waktu', 'jarak = kecepatan × waktu', 'Samakan satuan; menit ÷ 60 = jam'],
                  ['Berpapasan', 'waktu = jarak tersisa ÷ (v1 + v2)', 'Arah berlawanan: kecepatan dijumlah'],
                  ['Menyusul', 'waktu = selisih jarak ÷ (v2 − v1)', 'Arah sama: kecepatan dikurang'],
                  ['Kecepatan rata-rata', 'total jarak ÷ total waktu', 'Pergi-pulang jarak sama: 2 × v1 × v2 ÷ (v1 + v2)'],
                  ['Kerja bersama', '1/T = 1/A + 1/B', 'Untuk dua orang: T = A × B ÷ (A + B)'],
                  ['Untung/rugi', 'persen untung = untung ÷ modal × 100%', 'Dasar persen adalah harga beli'],
                  ['Diskon bertingkat', 'harga × (1 − d1) × (1 − d2)', 'Diskon 20% + 10% tidak sama dengan 30%'],
                  ['Campuran', 'kadar = jumlah zat ÷ jumlah larutan', 'Zat = kadar × volume'],
                  ['Rata-rata gabungan', 'total nilai semua ÷ banyak data semua', 'Jumlahkan totalnya, bukan rata-ratanya'],
                  ['Umur', 'selisih umur dua orang selalu tetap', 'Nyatakan semua umur dengan umur sekarang']
                ]
              }
            }
          ]
        },
        {
          judul: 'Langkah menjawab',
          blok: [
            {
              ol: [
                'Tulis yang diketahui dan yang ditanya.',
                'Samakan satuan (jam–menit, kg–gram, persen–desimal).',
                'Pilih rumus yang sesuai, lalu hitung.',
                'Cek kewajaran hasil terhadap cerita dan opsi.'
              ]
            },
            { tip: 'Untuk soal umur dan perbandingan, sering lebih cepat **mencoba opsi** (substitusi) daripada menyusun persamaan.' },
            { awas: 'Kecepatan rata-rata pergi-pulang bukan rata-rata biasa kedua kecepatan. Persen untung dihitung dari modal, bukan dari harga jual.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-soal-cerita-01',
          level: 'mudah',
          tanya: 'Sebuah mobil berangkat pukul 07.15 dan menempuh jarak 150 km dengan kecepatan rata-rata 60 km/jam tanpa berhenti. Mobil itu tiba pukul ...',
          opsi: ['09.15', '09.30', '10.15', '10.30', '09.45'],
          kunci: 4,
          bahas: [
            'Waktu = jarak ÷ kecepatan = 150 ÷ 60 = 2,5 jam = 2 jam 30 menit.',
            '07.15 + 2 jam 30 menit = 09.45.'
          ]
        },
        {
          id: 'tiu-soal-cerita-02',
          level: 'sedang',
          tanya: 'Jarak kota A dan kota B 245 km. Andi berangkat dari A menuju B pukul 08.00 dengan kecepatan 40 km/jam. Budi berangkat dari B menuju A pukul 08.30 dengan kecepatan 50 km/jam melalui jalan yang sama. Mereka berpapasan pukul ...',
          opsi: ['10.30', '10.43', '11.00', '11.15', '11.30'],
          kunci: 2,
          bahas: [
            'Sampai pukul 08.30, Andi sudah berjalan 0,5 jam × 40 = 20 km. Sisa jarak 245 − 20 = 225 km.',
            'Mulai 08.30 keduanya bergerak berlawanan arah, kecepatan dijumlah: 40 + 50 = 90 km/jam.',
            'Waktu bertemu = 225 ÷ 90 = 2,5 jam setelah 08.30, yaitu pukul 11.00.',
            'Cek: Andi 3 jam × 40 = 120 km, Budi 2,5 jam × 50 = 125 km, total 245 km.',
            'Pengecoh 10.43 muncul jika selisih waktu berangkat diabaikan (245 ÷ 90 ≈ 2 jam 43 menit dari 08.00).'
          ]
        },
        {
          id: 'tiu-soal-cerita-03',
          level: 'sulit',
          tanya: 'Pekerjaan merenovasi ruang arsip dapat diselesaikan Pak Arif sendirian dalam 10 hari, sedangkan Pak Bayu sendirian dalam 15 hari. Mereka bekerja bersama selama 3 hari, kemudian Pak Arif berhenti dan sisanya diselesaikan Pak Bayu sendirian. Pak Bayu menyelesaikan sisa pekerjaan dalam ...',
          opsi: ['7,5 hari', '6 hari', '7 hari', '9 hari', '12 hari'],
          kunci: 0,
          bahas: [
            'Kecepatan kerja per hari: Arif 1/10, Bayu 1/15. Bersama: 1/10 + 1/15 = 3/30 + 2/30 = 1/6.',
            'Selama 3 hari bersama selesai 3 × 1/6 = 1/2 pekerjaan. Sisa 1/2.',
            'Bayu menyelesaikan 1/2 pekerjaan dalam (1/2) ÷ (1/15) = 7,5 hari.'
          ],
          trik: 'Anggap total pekerjaan = 30 unit (KPK 10 dan 15): Arif 3 unit/hari, Bayu 2 unit/hari.'
        },
        {
          id: 'tiu-soal-cerita-04',
          level: 'sedang',
          tanya: 'Sebuah tas seharga Rp250.000 mendapat diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga yang harus dibayar adalah ...',
          opsi: ['Rp175.000', 'Rp180.000', 'Rp185.000', 'Rp200.000', 'Rp225.000'],
          kunci: 1,
          bahas: [
            'Setelah diskon 20%: 250.000 × 0,8 = Rp200.000.',
            'Setelah diskon tambahan 10%: 200.000 × 0,9 = Rp180.000.',
            'Pengecoh Rp175.000 muncul jika diskon langsung dijumlah menjadi 30%.'
          ]
        },
        {
          id: 'tiu-soal-cerita-05',
          level: 'sedang',
          tanya: 'Seorang pedagang membeli 50 kg beras seharga Rp12.000 per kg. Sebanyak 30 kg dijual Rp15.000 per kg dan sisanya Rp13.500 per kg. Persentase keuntungan pedagang itu adalah ...',
          opsi: ['12%', '15%', '20%', '16,67%', '25%'],
          kunci: 2,
          bahas: [
            'Modal = 50 × 12.000 = Rp600.000.',
            'Penjualan = 30 × 15.000 + 20 × 13.500 = 450.000 + 270.000 = Rp720.000.',
            'Untung = 720.000 − 600.000 = Rp120.000.',
            'Persen untung = 120.000 ÷ 600.000 × 100% = 20%. Pengecoh 16,67% muncul jika dibagi harga jual.'
          ]
        },
        {
          id: 'tiu-soal-cerita-06',
          level: 'sedang',
          tanya: 'Sebanyak 20 liter larutan gula berkadar 15% dicampur dengan 30 liter larutan gula berkadar 25%. Kadar gula dalam campuran adalah ...',
          opsi: ['19%', '20%', '22%', '40%', '21%'],
          kunci: 4,
          bahas: [
            'Gula pada larutan pertama: 15% × 20 = 3 liter.',
            'Gula pada larutan kedua: 25% × 30 = 7,5 liter.',
            'Kadar campuran = (3 + 7,5) ÷ (20 + 30) = 10,5 ÷ 50 = 21%.',
            'Pengecoh 20% adalah rata-rata biasa (tidak memperhitungkan volume berbeda), sedangkan 40% adalah hasil menjumlahkan kadar.'
          ],
          trik: 'Kadar campuran pasti di antara 15% dan 25%, dan lebih dekat ke larutan yang volumenya lebih banyak (25%).'
        },
        {
          id: 'tiu-soal-cerita-07',
          level: 'mudah',
          tanya: 'Umur ayah sekarang tiga kali umur anaknya. Dua belas tahun lagi, umur ayah menjadi dua kali umur anaknya. Jumlah umur ayah dan anak sekarang adalah ...',
          opsi: ['36 tahun', '48 tahun', '44 tahun', '52 tahun', '60 tahun'],
          kunci: 1,
          bahas: [
            'Misalkan umur anak sekarang a, maka umur ayah 3a.',
            '12 tahun lagi: 3a + 12 = 2(a + 12) → 3a + 12 = 2a + 24 → a = 12.',
            'Anak 12 tahun, ayah 36 tahun. Jumlahnya 48 tahun.',
            'Pengecoh 36 tahun adalah umur ayah saja.'
          ]
        },
        {
          id: 'tiu-soal-cerita-08',
          level: 'sulit',
          tanya: 'Rata-rata nilai 30 peserta ujian adalah 72. Setelah nilai 5 peserta ujian susulan digabungkan, rata-ratanya menjadi 73. Rata-rata nilai 5 peserta ujian susulan adalah ...',
          opsi: ['73', '76', '78', '80', '79'],
          kunci: 4,
          bahas: [
            'Total nilai 30 peserta = 30 × 72 = 2.160.',
            'Total nilai 35 peserta = 35 × 73 = 2.555.',
            'Total nilai 5 peserta susulan = 2.555 − 2.160 = 395, rata-ratanya 395 ÷ 5 = 79.'
          ],
          trik: 'Cara cepat: rata-rata naik 1 untuk 35 orang = tambahan 35 poin, dibagi 5 orang = 7 di atas 72, jadi 79.'
        },
        {
          id: 'tiu-soal-cerita-09',
          level: 'sedang',
          tanya: 'Perbandingan uang A dan B adalah 3 : 5, sedangkan perbandingan uang B dan C adalah 2 : 3. Jika jumlah uang mereka bertiga Rp1.240.000, uang C adalah ...',
          opsi: ['Rp400.000', 'Rp480.000', 'Rp540.000', 'Rp600.000', 'Rp720.000'],
          kunci: 3,
          bahas: [
            'Samakan nilai B pada kedua perbandingan. A : B = 3 : 5 = 6 : 10, dan B : C = 2 : 3 = 10 : 15.',
            'A : B : C = 6 : 10 : 15, jumlah bagian 31.',
            'Satu bagian = 1.240.000 ÷ 31 = 40.000, maka C = 15 × 40.000 = Rp600.000.',
            'Pengecoh Rp400.000 adalah uang B.'
          ]
        },
        {
          id: 'tiu-soal-cerita-10',
          level: 'sedang',
          tanya: 'Seorang kurir mengantar paket dari kantor ke gudang dengan kecepatan 60 km/jam dan kembali melalui jalan yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata perjalanan pergi-pulang itu adalah ...',
          opsi: ['45 km/jam', '50 km/jam', '52 km/jam', '48 km/jam', '55 km/jam'],
          kunci: 3,
          bahas: [
            'Kecepatan rata-rata = total jarak ÷ total waktu, bukan (60 + 40) ÷ 2.',
            'Misalkan jarak 120 km (KPK 60 dan 40). Pergi 120 ÷ 60 = 2 jam, pulang 120 ÷ 40 = 3 jam.',
            'Rata-rata = 240 km ÷ 5 jam = 48 km/jam.',
            'Rumus langsung: 2 × 60 × 40 ÷ (60 + 40) = 4.800 ÷ 100 = 48.'
          ],
          trik: 'Rata-rata pergi-pulang selalu sedikit di bawah rata-rata biasa, jadi 50 pasti salah.'
        }
      ]
    },

    // ───────────────────────────── FIGURAL ─────────────────────────────
    {
      id: 'figural',
      judul: 'Penalaran Figural',
      ringkas: 'Membaca pola gambar: rotasi, pencerminan, penambahan elemen, pergerakan posisi, dan selang-seling.',
      materi: [
        {
          judul: 'Pola yang paling sering muncul',
          blok: [
            {
              tabel: {
                kolom: ['Pola', 'Ciri', 'Cara cek'],
                baris: [
                  ['Rotasi', 'Gambar berputar 45°, 90°, atau 180° tiap langkah', 'Ikuti satu ujung yang khas; tentukan searah atau berlawanan jarum jam'],
                  ['Pencerminan', 'Kiri-kanan (atau atas-bawah) tertukar', 'Cermin kiri-kanan menjaga posisi atas-bawah; rotasi 180° membalik keduanya'],
                  ['Penambahan/pengurangan', 'Jumlah sisi, titik, atau garis berubah tetap', 'Hitung elemen tiap gambar, cari selisihnya'],
                  ['Pergerakan posisi', 'Titik atau bentuk berpindah ke sudut berikutnya', 'Tandai posisi tiap langkah, perhatikan arah putaran'],
                  ['Selang-seling (ganjil-genap)', 'Isi hitam/putih atau bentuk bergantian', 'Bandingkan gambar ke-1, 3, 5 dan ke-2, 4'],
                  ['Pertukaran', 'Bentuk luar dan bentuk dalam bertukar', 'Cek bentuk serta isinya (hitam/putih) secara terpisah']
                ]
              }
            },
            { tip: 'Rotasi 90° searah jarum jam: atas → kanan → bawah → kiri. Rotasi 45° menghasilkan arah diagonal di antaranya.' }
          ]
        },
        {
          judul: 'Langkah dan jenis soal',
          blok: [
            {
              ol: [
                'Uraikan gambar menjadi elemen: bentuk, jumlah, posisi, arah, dan isi (hitam/putih).',
                'Periksa perubahan tiap elemen dari satu gambar ke gambar berikutnya secara terpisah.',
                'Gabungkan semua aturan yang ditemukan.',
                'Coret opsi yang melanggar satu aturan pun; jawaban harus memenuhi semuanya.'
              ]
            },
            {
              ul: [
                '**Serial**: lanjutkan urutan gambar.',
                '**Analogi**: A : B = C : ?, terapkan perubahan A → B pada C.',
                '**Ketidaksamaan**: pilih satu gambar yang tidak mengikuti aturan yang sama dengan empat lainnya; sering berupa satu bayangan cermin di antara gambar yang hanya diputar.'
              ]
            },
            { awas: 'Bentuk asimetris (misalnya huruf F) tidak akan pernah sama dengan bayangan cerminnya meskipun diputar ke segala arah. Jangan tertukar antara rotasi 180° dan pencerminan.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-figural-01',
          level: 'mudah',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24"/><g transform="translate(80 0)"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(90 32 32)"/></g><g transform="translate(160 0)"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(180 32 32)"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(90 32 32)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(315 32 32)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(270 32 32)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 54V10M18 24L32 10L46 24" transform="rotate(180 32 32)"/></svg>' }
          ],
          kunci: 3,
          bahas: [
            'Ikuti arah ujung panah: atas → kanan → bawah. Setiap langkah panah berputar 90° searah jarum jam.',
            'Langkah berikutnya: bawah diputar 90° searah jarum jam menjadi menghadap ke kiri.',
            'Panah ke atas, kanan, dan bawah adalah gambar yang sudah muncul; panah diagonal kiri-atas adalah hasil putaran 45°, bukan 90°.'
          ]
        },
        {
          id: 'tiu-figural-02',
          level: 'mudah',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 54.5,45 9.5,45"/><g transform="translate(80 0)"><rect x="12" y="12" width="40" height="40"/></g><g transform="translate(160 0)"><polygon points="32,8 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,8 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,8 50.8,17 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,8 49,15 56,32 49,49 32,56 15,49 8,32 15,15"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,8 52.8,20 52.8,44 32,56 11.2,44 11.2,20"/></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Hitung sisi tiap gambar: segitiga 3, persegi 4, segi lima 5. Jumlah sisi bertambah 1.',
            'Gambar berikutnya harus bersisi 6, yaitu segi enam.',
            'Opsi lain: segi lima (5 sisi, mengulang), segi tujuh (7), segi delapan (8), dan lingkaran (tidak bersisi).'
          ],
          trik: 'Hitung sisi dengan menandai satu titik sudut sebagai awal agar tidak terhitung dua kali.'
        },
        {
          id: 'tiu-figural-03',
          level: 'sedang',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="20" r="6" fill="currentColor"/><g transform="translate(80 0)"><rect x="8" y="8" width="48" height="48"/><circle cx="44" cy="20" r="6"/></g><g transform="translate(160 0)"><rect x="8" y="8" width="48" height="48"/><circle cx="44" cy="44" r="6" fill="currentColor"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="44" r="6" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="20" r="6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="44" r="6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="20" r="6" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="44" cy="44" r="6"/></svg>' }
          ],
          kunci: 2,
          bahas: [
            'Aturan posisi: lingkaran kecil berpindah searah jarum jam dari sudut ke sudut: kiri atas → kanan atas → kanan bawah, jadi berikutnya **kiri bawah**.',
            'Aturan isi: hitam → putih → hitam, berselang-seling, jadi berikutnya **putih**.',
            'Jawaban harus memenuhi keduanya: lingkaran putih di kiri bawah.',
            'Lingkaran hitam di kiri bawah salah isi; lingkaran di kiri atas atau kanan bawah salah posisi.'
          ],
          trik: 'Pisahkan aturan posisi dan aturan isi, lalu cari opsi yang lolos keduanya.'
        },
        {
          id: 'tiu-figural-04',
          level: 'sedang',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><rect x="24" y="24" width="16" height="16" fill="currentColor"/><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><rect x="8" y="8" width="48" height="48"/><circle cx="32" cy="32" r="8" fill="currentColor"/></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><polygon points="32,6 58,54 6,54"/><circle cx="32" cy="40" r="7" fill="currentColor"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 58,54 6,54"/><circle cx="32" cy="40" r="7" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="8" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="32,22 42,40 22,40" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><polygon points="32,22 42,40 22,40"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><polygon points="32,22 42,40 22,40" fill="currentColor"/></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Gambar pertama: lingkaran besar berisi persegi kecil hitam. Gambar kedua: persegi besar berisi lingkaran kecil hitam. Bentuk luar dan bentuk dalam **bertukar**, sedangkan bentuk dalam tetap hitam.',
            'Gambar ketiga: segitiga besar berisi lingkaran kecil hitam. Setelah ditukar: lingkaran besar berisi segitiga kecil hitam.',
            'Pengecoh: segitiga berisi lingkaran (tidak berubah), lingkaran berisi lingkaran (hanya bentuk luar yang berubah), persegi berisi segitiga (bentuk luar salah), lingkaran berisi segitiga putih (isi salah).'
          ]
        },
        {
          id: 'tiu-figural-05',
          level: 'sulit',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 56V8"/><polygon points="18,8 48,18 18,28"/><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><g transform="matrix(-1 0 0 1 64 0)"><path d="M18 56V8"/><polygon points="18,8 48,18 18,28"/></g></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(-1 0 0 1 64 0)"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(1 0 0 -1 0 64)"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 32 32)"><path d="M20 8V52H42"/><circle cx="38" cy="22" r="5" fill="currentColor"/></g></svg>' }
          ],
          kunci: 1,
          bahas: [
            'Bandingkan gambar pertama dan kedua: tiang pindah dari kiri ke kanan, bendera tetap di atas tetapi kini menghadap ke kiri. Atas-bawah tidak berubah, jadi ini **pencerminan kiri-kanan**, bukan rotasi 180° (rotasi 180° akan memindahkan bendera ke bawah).',
            'Cerminkan gambar ketiga secara kiri-kanan: garis tegak pindah ke kanan, kaki bawah mengarah ke kiri, dan titik hitam tetap di atas tetapi berada di sisi kiri.',
            'Pengecoh: putaran 180° (titik pindah ke bawah), cermin atas-bawah (kaki pindah ke atas), gambar asli (tidak berubah), dan putaran 90° (garis panjang menjadi mendatar).'
          ],
          trik: 'Cermin kiri-kanan: yang di atas tetap di atas. Gunakan ciri ini untuk mengeliminasi rotasi.'
        },
        {
          id: 'tiu-figural-06',
          level: 'sedang',
          tanya: 'Empat gambar berikut mengikuti aturan yang sama dan satu tidak. Gambar yang tidak sesuai dengan aturan adalah ...',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 54.5,45 9.5,45"/><g fill="currentColor" stroke="none"><circle cx="32" cy="24" r="2.5"/><circle cx="38.9" cy="36" r="2.5"/><circle cx="25.1" cy="36" r="2.5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 54.5,19 54.5,45 32,58 9.5,45 9.5,19"/><g fill="currentColor" stroke="none"><circle cx="32" cy="22" r="2.5"/><circle cx="40.7" cy="27" r="2.5"/><circle cx="40.7" cy="37" r="2.5"/><circle cx="32" cy="42" r="2.5"/><circle cx="23.3" cy="37" r="2.5"/><circle cx="23.3" cy="27" r="2.5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="44" height="44"/><g fill="currentColor" stroke="none"><circle cx="32" cy="22" r="2.5"/><circle cx="42" cy="32" r="2.5"/><circle cx="32" cy="42" r="2.5"/><circle cx="22" cy="32" r="2.5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 52.3,15.8 57.3,37.8 43.3,55.4 20.7,55.4 6.7,37.8 11.7,15.8"/><g fill="currentColor" stroke="none"><circle cx="32" cy="21" r="2.5"/><circle cx="40.6" cy="25.1" r="2.5"/><circle cx="42.7" cy="34.4" r="2.5"/><circle cx="36.8" cy="41.9" r="2.5"/><circle cx="27.2" cy="41.9" r="2.5"/><circle cx="21.3" cy="34.4" r="2.5"/><circle cx="23.4" cy="25.1" r="2.5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,6 56.7,24 47.3,53 16.7,53 7.3,24"/><g fill="currentColor" stroke="none"><circle cx="32" cy="22" r="2.5"/><circle cx="42" cy="32" r="2.5"/><circle cx="32" cy="42" r="2.5"/><circle cx="22" cy="32" r="2.5"/></g></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Semua bentuknya berbeda, jadi aturannya bukan pada jenis bentuk. Coba hubungkan jumlah sisi dengan jumlah titik di dalamnya.',
            'Segitiga: 3 sisi, 3 titik. Segi enam: 6 sisi, 6 titik. Persegi: 4 sisi, 4 titik. Segi tujuh: 7 sisi, 7 titik.',
            'Segi lima memiliki 5 sisi tetapi hanya 4 titik. Itulah gambar yang tidak sesuai aturan.'
          ],
          trik: 'Jika semua bentuk berbeda, cari hubungan antara dua elemen di dalam setiap gambar (sisi dan titik).'
        },
        {
          id: 'tiu-figural-07',
          level: 'sulit',
          tanya: 'Empat gambar berikut adalah bentuk yang sama yang hanya diputar, sedangkan satu gambar berbeda. Gambar yang berbeda adalah ...',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 54V10H46M22 30H40" transform="rotate(90 32 32)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 54V10H46M22 30H40" transform="rotate(180 32 32)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 54V10H46M22 30H40"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 54V10H46M22 30H40" transform="rotate(270 32 32) matrix(-1 0 0 1 64 0)"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 54V10H46M22 30H40" transform="rotate(270 32 32)"/></svg>' }
          ],
          kunci: 3,
          bahas: [
            'Bentuknya menyerupai huruf F: satu batang panjang, satu lengan panjang di ujung, dan satu lengan pendek di tengah.',
            'Putar setiap opsi dalam pikiran sampai batangnya tegak dengan lengan panjang di atas, lalu lihat arah lengannya.',
            'Empat opsi menghasilkan F biasa dengan lengan mengarah ke kanan. Satu opsi menghasilkan lengan mengarah ke kiri, yaitu bayangan cermin F.',
            'Bayangan cermin tidak bisa diperoleh hanya dengan memutar, jadi gambar itulah yang berbeda.'
          ],
          trik: 'Telusuri dari kaki batang ke ujung lengan panjang: pada F asli belokannya selalu searah jarum jam, berapa pun putarannya; bayangan cermin berbelok berlawanan arah jarum jam.'
        }
      ]
    }
  ]
};
