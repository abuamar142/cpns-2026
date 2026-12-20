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
        },
        {
          id: 'tiu-analogi-verbal-10',
          level: 'mudah',
          tanya: 'PETANI : PADI = ...',
          opsi: ['guru : buku', 'dokter : obat', 'nelayan : ikan', 'penulis : pena', 'pedagang : pasar'],
          kunci: 2,
          bahas: [
            'Kalimat penghubung: “petani menghasilkan padi”.',
            'Nelayan menghasilkan ikan, cocok dan arahnya sama.',
            'Guru : buku adalah pelaku : alat/sumber belajar, dokter : obat adalah pelaku : obat yang diberikan, penulis : pena adalah pelaku : alat tulis, dan pedagang : pasar adalah pelaku : tempat kerja.'
          ],
          trik: 'Uji kalimat “X menghasilkan Y”; opsi yang hubungannya alat atau tempat langsung gugur.'
        },
        {
          id: 'tiu-analogi-verbal-11',
          level: 'mudah',
          tanya: 'Sinonim kata KENDALA adalah ...',
          opsi: ['peluang', 'hambatan', 'tujuan', 'dukungan', 'cara'],
          kunci: 1,
          bahas: [
            'Kendala berarti hal yang menghalangi tercapainya suatu tujuan, yaitu **hambatan**.',
            'Peluang berarti kesempatan, tujuan berarti sasaran, dukungan berarti bantuan, dan cara berarti langkah; tidak ada yang bermakna penghalang.'
          ],
          trik: 'Ingat kalimat “terkendala” = tertahan, sehingga kendala dekat dengan hambatan.'
        },
        {
          id: 'tiu-analogi-verbal-12',
          level: 'sedang',
          tanya: 'Antonim kata SPESIFIK adalah ...',
          opsi: ['rinci', 'khusus', 'tegas', 'umum', 'terperinci'],
          kunci: 3,
          bahas: [
            'Spesifik berarti khusus atau terperinci, bukan bersifat menyeluruh. Lawannya adalah **umum**.',
            'Rinci, khusus, tegas, dan terperinci justru bersinonim atau mendukung makna spesifik, jadi keempatnya pengecoh.'
          ],
          trik: 'Pasangan lawan yang sering keluar: spesifik–umum, konkret–abstrak, eksplisit–implisit.'
        },
        {
          id: 'tiu-analogi-verbal-13',
          level: 'sedang',
          tanya: 'PERPUSTAKAAN : BUKU = ...',
          opsi: ['galeri : lukisan', 'sekolah : guru', 'rumah sakit : dokter', 'kebun : petani', 'jalan : kendaraan'],
          kunci: 0,
          bahas: [
            'Kalimat penghubung: “perpustakaan adalah tempat yang menyimpan dan mengelola koleksi buku”.',
            'Galeri adalah tempat yang menyimpan dan memamerkan koleksi lukisan, cocok.',
            'Sekolah : guru, rumah sakit : dokter, dan kebun : petani adalah tempat : orang yang bekerja di dalamnya, bukan tempat : koleksi. Jalan : kendaraan adalah tempat : benda yang melintas, bukan koleksi yang dikelola.'
          ]
        },
        {
          id: 'tiu-analogi-verbal-14',
          level: 'sedang',
          tanya: 'SISWA : BELAJAR : UJIAN = ...',
          opsi: [
            'guru : mengajar : ruang kelas',
            'petani : menanam : memanen',
            'dokter : obat : pasien',
            'pelari : stadion : cepat',
            'penulis : pena : buku'
          ],
          kunci: 1,
          bahas: [
            'Kalimat penghubung: “siswa melakukan kegiatan belajar, lalu menghadapi ujian untuk mengukur hasilnya”.',
            'Petani melakukan kegiatan menanam, lalu memanen untuk memperoleh hasilnya, cocok.',
            'Guru : mengajar : ruang kelas adalah pelaku : kegiatan : tempat, dokter : obat : pasien adalah pelaku : alat : orang yang dilayani, pelari : stadion : cepat adalah pelaku : tempat : sifat, dan penulis : pena : buku adalah pelaku : alat : hasil.'
          ],
          trik: 'Pada analogi tiga kata, cek urutan peran tiap kata: pelaku – kegiatan – tahap berikutnya.'
        },
        {
          id: 'tiu-analogi-verbal-15',
          level: 'mudah',
          tanya: 'Sinonim kata ANDAL adalah ...',
          opsi: ['lemah', 'ragu', 'ceroboh', 'tangguh', 'lambat'],
          kunci: 3,
          bahas: [
            'Andal berarti dapat dipercaya atau memiliki kemampuan yang bisa dipegang, yaitu **tangguh**.',
            'Lemah dan ceroboh adalah sifat yang berlawanan, ragu berarti tidak yakin, dan lambat berarti kurang cepat; semuanya bukan padanan andal.'
          ]
        },
        {
          id: 'tiu-analogi-verbal-16',
          level: 'sedang',
          tanya: 'Antonim kata SEKULER adalah ...',
          opsi: ['duniawi', 'profan', 'umum', 'keduniaan', 'rohani'],
          kunci: 4,
          bahas: [
            'Sekuler berarti bersifat duniawi atau tidak berkaitan dengan agama. Lawannya adalah **rohani**, yaitu berkaitan dengan kehidupan keagamaan atau batin.',
            'Duniawi, profan, dan keduniaan justru bersinonim dengan sekuler. Umum tidak berlawanan makna secara langsung; ia antonim dari khusus.'
          ],
          trik: 'Kata serapan seperti sekuler sering diuji lewat lawan “duniawi” vs “ukhrawi/rohani”.'
        },
        {
          id: 'tiu-analogi-verbal-17',
          level: 'sulit',
          tanya: 'PADI : GABAH : BERAS = ...',
          opsi: [
            'kapas : benang : kain',
            'tebu : gula : air',
            'beras : nasi : piring',
            'kopi : biji : cangkir',
            'jagung : daun : batang'
          ],
          kunci: 0,
          bahas: [
            'Hubungannya adalah bahan mentah → hasil olahan antara → produk siap pakai: padi diolah menjadi gabah, gabah diolah menjadi beras.',
            'Kapas dipintal menjadi benang, lalu benang ditenun menjadi kain, cocok dengan urutan dan tingkat pengolahan yang sama.',
            'Tebu : gula : air salah karena air bukan hasil olahan lanjutan dari gula; beras : nasi : piring salah karena piring adalah wadah, bukan produk olahan; kopi : biji : cangkir salah karena biji bukan hasil olahan kopi dan cangkir adalah wadah; jagung : daun : batang adalah bagian-bagian tumbuhan, bukan urutan pengolahan.'
          ],
          trik: 'Pastikan urutannya benar: bahan mentah, setengah jadi, produk akhir.'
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
        },
        {
          id: 'tiu-silogisme-11',
          level: 'mudah',
          tanya: 'Semua peserta studi wisata menyerahkan surat izin.\nSebagian siswa kelas XI mengikuti studi wisata.\nKesimpulan yang tepat adalah ...',
          opsi: [
            'Semua siswa kelas XI menyerahkan surat izin.',
            'Sebagian siswa kelas XI tidak menyerahkan surat izin.',
            'Sebagian siswa kelas XI menyerahkan surat izin.',
            'Semua yang menyerahkan surat izin adalah peserta studi wisata.',
            'Tidak ada siswa kelas XI yang menyerahkan surat izin.'
          ],
          kunci: 2,
          bahas: [
            'Pola: Semua A adalah B; sebagian C adalah A; maka sebagian C adalah B.',
            'A = peserta studi wisata, B = menyerahkan surat izin, C = siswa kelas XI. Siswa kelas XI yang ikut studi wisata pasti menyerahkan surat izin, jadi sebagian siswa kelas XI menyerahkan surat izin.',
            '“Semua siswa kelas XI menyerahkan surat izin” terlalu luas; “Sebagian siswa kelas XI tidak menyerahkan surat izin” tidak pasti; “Semua yang menyerahkan surat izin adalah peserta studi wisata” adalah konvers premis; “Tidak ada siswa kelas XI yang menyerahkan surat izin” bertentangan dengan premis.'
          ],
          trik: 'Premis “sebagian” hanya menghasilkan kesimpulan “sebagian”.'
        },
        {
          id: 'tiu-silogisme-12',
          level: 'sedang',
          tanya: 'Tidak ada dokumen resmi yang boleh diubah isinya.\nSebagian laporan keuangan adalah dokumen resmi.\nKesimpulan yang tepat adalah ...',
          opsi: [
            'Semua laporan keuangan boleh diubah isinya.',
            'Sebagian laporan keuangan tidak boleh diubah isinya.',
            'Semua laporan keuangan adalah dokumen resmi.',
            'Sebagian dokumen resmi boleh diubah isinya.',
            'Tidak ada laporan keuangan yang merupakan dokumen resmi.'
          ],
          kunci: 1,
          bahas: [
            'Pola: Tidak ada A yang B; sebagian C adalah A; maka sebagian C bukan B.',
            'A = dokumen resmi, B = boleh diubah isinya, C = laporan keuangan. Laporan keuangan yang merupakan dokumen resmi pasti tidak boleh diubah isinya, jadi sebagian laporan keuangan tidak boleh diubah isinya.',
            '“Semua laporan keuangan boleh diubah isinya” dan “Sebagian dokumen resmi boleh diubah isinya” bertentangan dengan premis pertama. “Semua laporan keuangan adalah dokumen resmi” terlalu luas karena hanya sebagian laporan yang dokumen resmi. “Tidak ada laporan keuangan yang merupakan dokumen resmi” bertentangan dengan premis kedua.'
          ]
        },
        {
          id: 'tiu-silogisme-13',
          level: 'sedang',
          tanya: 'Jika proposal lolos verifikasi, kegiatan didanai.\nJika kegiatan didanai, laporan akhir wajib dibuat.\nKesimpulan yang sah adalah ...',
          opsi: [
            'Jika laporan akhir wajib dibuat, proposal lolos verifikasi.',
            'Jika proposal lolos verifikasi, laporan akhir tidak wajib dibuat.',
            'Jika kegiatan didanai, proposal lolos verifikasi.',
            'Jika proposal tidak lolos verifikasi, laporan akhir tidak wajib dibuat.',
            'Jika laporan akhir tidak wajib dibuat, proposal tidak lolos verifikasi.'
          ],
          kunci: 4,
          bahas: [
            'Simbolkan: p = proposal lolos verifikasi, q = kegiatan didanai, r = laporan akhir wajib dibuat. Premis: p → q dan q → r.',
            'Silogisme hipotetis menghasilkan p → r: “jika proposal lolos verifikasi, laporan akhir wajib dibuat”. Karena tidak ada di opsi, cari bentuk setaranya.',
            'Kontraposisi p → r adalah bukan r → bukan p: “jika laporan akhir tidak wajib dibuat, proposal tidak lolos verifikasi”, sah.',
            '“Jika laporan akhir wajib dibuat, proposal lolos verifikasi” adalah konvers p → r, “Jika proposal lolos verifikasi, laporan akhir tidak wajib dibuat” bertentangan dengan p → r karena menyangkal akibatnya, “Jika kegiatan didanai, proposal lolos verifikasi” adalah konvers premis pertama, dan “Jika proposal tidak lolos verifikasi, laporan akhir tidak wajib dibuat” adalah invers p → r. Semuanya tidak sah.'
          ],
          trik: 'Rantai p → q → r menghasilkan p → r; jika tidak ada, pakai kontraposisinya.'
        },
        {
          id: 'tiu-silogisme-14',
          level: 'sedang',
          tanya: 'Ingkaran dari pernyataan “Jika semua peserta hadir, acara dimulai tepat waktu” adalah ...',
          opsi: [
            'Acara tidak dimulai tepat waktu.',
            'Tidak ada peserta yang hadir.',
            'Semua peserta hadir dan acara tidak dimulai tepat waktu.',
            'Jika acara dimulai tepat waktu, maka semua peserta hadir.',
            'Semua peserta hadir atau acara tersebut dimulai tepat waktu.'
          ],
          kunci: 2,
          bahas: [
            'Bentuk pernyataan adalah p → q dengan p = semua peserta hadir dan q = acara dimulai tepat waktu.',
            'Ingkaran “jika p maka q” adalah “p dan bukan q”, yaitu semua peserta hadir **dan** acara tidak dimulai tepat waktu.',
            '“Acara tidak dimulai tepat waktu” hanya menyebut akibat tanpa sebab; “Tidak ada peserta yang hadir” hanya mengingkari syarat; “Jika acara dimulai tepat waktu, maka semua peserta hadir” adalah konvers; “Semua peserta hadir atau acara tersebut dimulai tepat waktu” bukan ingkaran melainkan disjungsi.'
          ],
          trik: 'Ingkaran implikasi: sebab tetap terjadi, akibatnya tidak terjadi.'
        },
        {
          id: 'tiu-silogisme-15',
          level: 'sulit',
          tanya: 'Semua peserta yang lulus seleksi masuk daftar akhir.\nSemua yang masuk daftar akhir sudah menyerahkan berkas.\nSebagian pelamar dari luar kota belum menyerahkan berkas.\nKesimpulan yang pasti benar adalah ...',
          opsi: [
            'Semua pelamar dari luar kota belum menyerahkan berkas.',
            'Sebagian pelamar dari luar kota tidak lulus seleksi.',
            'Sebagian pelamar dari luar kota masuk daftar akhir.',
            'Semua peserta yang lulus seleksi berasal dari luar kota.',
            'Tidak ada pelamar dari luar kota yang menyerahkan berkas.'
          ],
          kunci: 1,
          bahas: [
            'Gabungkan premis 1 dan 2: semua yang lulus seleksi masuk daftar akhir, dan semua yang masuk daftar akhir sudah menyerahkan berkas, maka semua yang lulus seleksi sudah menyerahkan berkas.',
            'Kontraposisinya: siapa pun yang belum menyerahkan berkas tidak lulus seleksi.',
            'Premis 3 menyatakan sebagian pelamar dari luar kota belum menyerahkan berkas. Mereka pasti tidak lulus seleksi, jadi sebagian pelamar dari luar kota tidak lulus seleksi.',
            '“Semua pelamar dari luar kota belum menyerahkan berkas” dan “tidak ada yang menyerahkan berkas” terlalu luas; “sebagian masuk daftar akhir” tidak dapat dipastikan karena pelamar yang belum menyerahkan berkas pasti tidak masuk daftar akhir; “semua yang lulus berasal dari luar kota” tidak didukung premis.'
          ],
          trik: 'Rantai “lulus → daftar akhir → berkas” dapat dibalik menjadi kontraposisi “belum berkas → tidak lulus”.'
        },
        {
          id: 'tiu-silogisme-16',
          level: 'sedang',
          tanya: 'Semua penerima beasiswa ber-IPK di atas 3.\nTidak ada mahasiswa ber-IPK di atas 3 yang pernah cuti akademik.\nSebagian penerima beasiswa adalah mahasiswa tingkat akhir.\nKesimpulan yang pasti benar adalah ...',
          opsi: [
            'Semua mahasiswa tingkat akhir pernah cuti akademik.',
            'Tidak ada mahasiswa tingkat akhir yang tidak pernah cuti akademik.',
            'Sebagian penerima beasiswa pernah cuti akademik.',
            'Sebagian mahasiswa tingkat akhir tidak pernah cuti akademik.',
            'Semua penerima beasiswa adalah mahasiswa tingkat akhir.'
          ],
          kunci: 3,
          bahas: [
            'Gabungkan premis 1 dan 2: semua penerima beasiswa ber-IPK di atas 3, dan tidak ada mahasiswa ber-IPK di atas 3 yang pernah cuti akademik, maka tidak ada penerima beasiswa yang pernah cuti akademik.',
            'Premis 3: sebagian penerima beasiswa adalah mahasiswa tingkat akhir. Mahasiswa tingkat akhir yang menjadi penerima beasiswa itu pasti tidak pernah cuti akademik.',
            'Jadi sebagian mahasiswa tingkat akhir tidak pernah cuti akademik.',
            '“Semua mahasiswa tingkat akhir pernah cuti akademik” dan “Tidak ada mahasiswa tingkat akhir yang tidak pernah cuti akademik” bertentangan dengan hasil itu; “Sebagian penerima beasiswa pernah cuti akademik” bertentangan dengan premis 1–2; “Semua penerima beasiswa adalah mahasiswa tingkat akhir” tidak dapat dipastikan karena premis hanya menyatakan sebagian penerima beasiswa adalah mahasiswa tingkat akhir.'
          ]
        },
        {
          id: 'tiu-silogisme-17',
          level: 'sulit',
          tanya: 'Tidak ada siswa yang mengikuti remedial sekaligus mengikuti lomba.\nSemua anggota klub debat mengikuti lomba.\nSebagian siswa yang mengikuti remedial adalah anggota klub bahasa.\nKesimpulan yang pasti benar adalah ...',
          opsi: [
            'Sebagian anggota klub bahasa tidak mengikuti lomba.',
            'Semua anggota klub bahasa mengikuti lomba.',
            'Sebagian anggota klub debat mengikuti remedial.',
            'Tidak ada anggota klub bahasa yang mengikuti lomba.',
            'Semua siswa yang mengikuti remedial adalah anggota klub bahasa.'
          ],
          kunci: 0,
          bahas: [
            'Dari premis 1 dan 2: anggota klub debat mengikuti lomba, sedangkan siswa remedial tidak mengikuti lomba, maka tidak ada anggota klub debat yang mengikuti remedial (kontraposisi).',
            'Premis 3: sebagian siswa remedial adalah anggota klub bahasa. Anggota klub bahasa yang juga siswa remedial itu pasti tidak mengikuti lomba.',
            'Jadi sebagian anggota klub bahasa tidak mengikuti lomba.',
            '“Semua anggota klub bahasa mengikuti lomba” bertentangan dengan hasil; “Tidak ada anggota klub bahasa yang mengikuti lomba” terlalu luas karena hanya sebagian yang dipastikan tidak mengikuti lomba; “Sebagian anggota klub debat mengikuti remedial” bertentangan dengan hasil penggabungan premis 1–2; “Semua siswa yang mengikuti remedial adalah anggota klub bahasa” membalik premis 3.'
          ]
        },
        {
          id: 'tiu-silogisme-18',
          level: 'mudah',
          tanya: 'Semua anggota klub catur adalah siswa kelas XI atau XII.\nTidak ada siswa kelas XII yang menjadi anggota klub catur.\nKesimpulan yang tepat adalah ...',
          opsi: [
            'Sebagian anggota klub catur adalah siswa kelas XII.',
            'Semua siswa kelas XI menjadi anggota klub catur.',
            'Tidak ada siswa kelas XI yang menjadi anggota klub catur.',
            'Semua siswa kelas XII adalah anggota klub catur.',
            'Semua anggota klub catur adalah siswa kelas XI.'
          ],
          kunci: 4,
          bahas: [
            'Setiap anggota klub catur pasti siswa kelas XI atau XII (premis 1).',
            'Tidak ada siswa kelas XII yang menjadi anggota (premis 2), sehingga pilihan “kelas XII” gugur untuk semua anggota.',
            'Yang tersisa hanya kelas XI: semua anggota klub catur adalah siswa kelas XI.',
            '“Sebagian anggota klub catur adalah siswa kelas XII” dan “Semua siswa kelas XII adalah anggota klub catur” bertentangan dengan premis 2; “Semua siswa kelas XI menjadi anggota klub catur” membalik arah (semua anggota kelas XI tidak berarti semua siswa kelas XI anggota); “Tidak ada siswa kelas XI yang menjadi anggota klub catur” tidak didukung karena kelas XI justru masih bisa menjadi anggota.'
          ],
          trik: 'Bila dua kemungkinan dipersempit oleh premis negatif, yang tersisa menjadi kepastian.'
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
        },
        {
          id: 'tiu-analitis-08',
          level: 'mudah',
          tanya: 'Lima pelari, yaitu Andi, Beni, Coki, Dedi, dan Eko, finis dengan urutan berbeda (tidak ada yang bersamaan).\n• Andi finis paling awal.\n• Coki finis keempat.\n• Dedi finis tepat sebelum Coki.\n• Beni finis sebelum Eko.\nPelari yang finis kedua adalah ...',
          opsi: ['Beni', 'Andi', 'Coki', 'Dedi', 'Eko'],
          kunci: 0,
          bahas: [
            'Andi pasti urutan 1 dan Coki urutan 4. Dedi tepat sebelum Coki, jadi Dedi urutan 3.',
            'Sisa urutan 2 dan 5 untuk Beni dan Eko. Beni sebelum Eko, maka Beni urutan 2 dan Eko urutan 5.',
            'Urutan lengkap: Andi – Beni – Dedi – Coki – Eko, sehingga finis kedua adalah Beni.'
          ]
        },
        {
          id: 'tiu-analitis-09',
          level: 'sedang',
          tanya: 'Enam petugas, yaitu Adit, Bayu, Cita, Dina, Eka, dan Fajar, mendapat jadwal piket Senin sampai Sabtu, masing-masing satu hari.\n• Cita piket hari Rabu.\n• Bayu piket sehari sebelum Cita.\n• Adit piket sebelum Dina, dan Dina piket sebelum Eka.\n• Fajar tidak piket hari Senin maupun Sabtu.\n• Dina tidak piket hari Jumat.\nPetugas yang piket hari Sabtu adalah ...',
          opsi: ['Adit', 'Bayu', 'Dina', 'Eka', 'Fajar'],
          kunci: 3,
          bahas: [
            'Cita Rabu (hari ke-3), sehingga Bayu Selasa (hari ke-2). Sisa hari Senin, Kamis, Jumat, Sabtu untuk Adit, Dina, Eka, Fajar.',
            'Adit harus sebelum Dina dan Eka, sedangkan Fajar tidak boleh Senin maupun Sabtu. Jika Adit bukan Senin, hari Senin hanya bisa diisi Fajar (dilarang) atau Dina/Eka (padahal keduanya harus setelah Adit), sehingga Adit pasti mengisi Senin.',
            'Sisa Kamis, Jumat, Sabtu untuk Dina, Eka, Fajar. Karena Dina < Eka dan Dina tidak boleh Jumat, Dina tidak mungkin Jumat atau Sabtu, sehingga Dina Kamis dan Eka harus setelahnya.',
            'Fajar tidak boleh Sabtu, maka Fajar Jumat dan Eka Sabtu. Susunan: Adit, Bayu, Cita, Dina, Fajar, Eka.'
          ],
          trik: 'Rantai A < B < C ditambah satu orang yang tidak boleh di ujung sering mengunci posisi awal dan akhir.'
        },
        {
          id: 'tiu-analitis-10',
          level: 'sedang',
          tanya: 'Enam orang, yaitu Arif, Bayu, Citra, Dedi, Erni, dan Fikri, duduk berjajar di enam kursi bernomor 1 sampai 6 dari kiri.\n• Citra duduk di kursi nomor 1.\n• Dedi duduk di kursi nomor 6.\n• Arif duduk di kursi nomor 4.\n• Bayu duduk tepat di sebelah kanan Erni.\n• Fikri tidak duduk bersebelahan dengan Citra.\nOrang yang duduk di kursi nomor 3 adalah ...',
          opsi: ['Arif', 'Citra', 'Bayu', 'Erni', 'Fikri'],
          kunci: 2,
          bahas: [
            'Kursi 1 Citra, kursi 4 Arif, kursi 6 Dedi. Sisa kursi 2, 3, 5 untuk Bayu, Erni, Fikri.',
            'Bayu tepat di kanan Erni, sehingga pasangan (Erni, Bayu) hanya bisa menempati kursi (2, 3) atau (5, 6). Kursi 6 sudah Dedi, jadi (5, 6) mustahil.',
            'Maka Erni kursi 2 dan Bayu kursi 3. Fikri di kursi 5, yang juga memenuhi syarat tidak bersebelahan dengan Citra (kursi 1).',
            'Jadi yang duduk di kursi nomor 3 adalah Bayu.'
          ],
          trik: 'Pasangan yang berdempetan diperlakukan sebagai satu blok, lalu coret posisi yang bertabrakan dengan kursi tetap.'
        },
        {
          id: 'tiu-analitis-11',
          level: 'sedang',
          tanya: 'Enam siswa, yaitu A, B, C, D, E, dan F, akan mengikuti lomba. Tim terdiri atas empat siswa dengan syarat:\n• A dan D tidak boleh terpilih bersama.\n• Jika B terpilih, C harus terpilih.\n• Jika E terpilih, F harus terpilih.\n• A atau F harus terpilih.\nAnggota yang pasti terpilih dalam tim mana pun adalah ...',
          opsi: ['B dan C', 'A dan F', 'D dan E', 'C dan E', 'C dan F'],
          kunci: 4,
          bahas: [
            'Uji kemungkinan pasangan (C, F). Dari syarat A atau F, tim tanpa F harus memuat A.',
            'Enumerasi semua tim empat orang yang sah: ABCF, ACEF, BCDF, BCEF, CDEF. Semuanya memuat C dan F.',
            'Pasangan lain tidak pasti: B tidak ada di ACEF dan CDEF, A tidak ada di BCDF, BCEF, CDEF, D tidak ada di ABCF, ACEF, BCEF, E tidak ada di ABCF.',
            'Jadi C dan F adalah satu-satunya anggota yang selalu ada.'
          ],
          trik: 'Untuk “pasti terpilih”, cari anggota yang tidak muncul di tim sah mana pun ketika dihilangkan; cukup satu tim kontra untuk mencoret opsi.'
        },
        {
          id: 'tiu-analitis-12',
          level: 'sulit',
          tanya: 'Enam orang, yaitu Ayu, Bima, Citra, Dimas, Eka, dan Fajar, duduk mengelilingi meja bundar dengan enam kursi berjarak sama; arah putaran searah jarum jam berpatokan pada posisi Ayu.\n• Ayu duduk berhadapan dengan Dimas.\n• Bima duduk dua kursi searah jarum jam dari Ayu.\n• Eka duduk bersebelahan dengan Bima.\n• Citra tidak duduk bersebelahan dengan Dimas.\nOrang yang duduk berhadapan dengan Bima adalah ...',
          opsi: ['Ayu', 'Dimas', 'Eka', 'Citra', 'Fajar'],
          kunci: 3,
          bahas: [
            'Beri nomor kursi 1–6 searah jarum jam; tetapkan Ayu di kursi 1, maka Dimas (berhadapan) di kursi 4.',
            'Bima dua kursi searah jarum jam dari Ayu, jadi Bima di kursi 3.',
            'Eka bersebelahan dengan Bima: kursi 2 atau 4. Kursi 4 sudah Dimas, maka Eka di kursi 2.',
            'Sisa kursi 5 dan 6 untuk Citra dan Fajar. Citra tidak boleh bersebelahan dengan Dimas (kursi 3 dan 5), maka Citra di kursi 6 dan Fajar di kursi 5. Kursi 3 (Bima) berhadapan dengan kursi 6 (Citra).'
          ],
          trik: 'Tetapkan satu orang di kursi 1 dan hitung arah putaran; jangan lupa kursi berhadapan berselisih tiga.'
        },
        {
          id: 'tiu-analitis-13',
          level: 'mudah',
          tanya: 'Rani, Sinta, Tono, Umar, dan Vera piket kebersihan pada hari Senin sampai Jumat, masing-masing satu hari.\n• Sinta piket hari Rabu.\n• Vera piket sebelum Tono, dan Tono sebelum Umar.\n• Rani tidak piket hari Senin maupun Jumat.\n• Tono tidak piket hari Selasa.\nPetugas yang piket hari Jumat adalah ...',
          opsi: ['Rani', 'Sinta', 'Umar', 'Tono', 'Vera'],
          kunci: 2,
          bahas: [
            'Sinta Rabu (hari ke-3). Sisa Senin, Selasa, Kamis, Jumat untuk Rani, Tono, Umar, Vera.',
            'Urutan Vera < Tono < Umar. Karena Tono tidak boleh Selasa, kemungkinan Tono hanya Kamis (Tono tidak mungkin Senin karena harus didahului Vera, dan tidak mungkin Jumat karena harus diikuti Umar).',
            'Maka Umar pasti Jumat. Vera harus sebelum Kamis dan bukan Rabu (sudah diisi Sinta), sehingga Vera Senin atau Selasa.',
            'Rani tidak boleh Senin maupun Jumat, dan Kamis sudah diisi Tono, maka Rani Selasa dan Vera Senin. Susunan: Vera, Rani, Sinta, Tono, Umar. Hari Jumat diisi Umar.'
          ],
          trik: 'Rantai tiga orang dengan satu hari terlarang biasanya menempatkan anggota terakhir rantai di ujung.'
        },
        {
          id: 'tiu-analitis-14',
          level: 'sulit',
          tanya: 'Dari tujuh siswa, yaitu A, B, C, D, E, F, dan G, akan dipilih lima orang untuk tim olimpiade dengan syarat:\n• A terpilih jika dan hanya jika B terpilih.\n• C dan D tidak boleh terpilih bersama.\n• Jika F terpilih, E harus terpilih.\n• Tepat dua di antara C, D, dan E terpilih.\n• Jika G terpilih, A tidak boleh terpilih.\nPernyataan yang pasti benar adalah ...',
          opsi: [
            'A dan B terpilih.',
            'C terpilih dan D tidak terpilih.',
            'D terpilih dan C tidak terpilih.',
            'G terpilih.',
            'E tidak terpilih.'
          ],
          kunci: 0,
          bahas: [
            'Karena C dan D tidak boleh bersama, sedangkan tepat dua di antara C, D, E terpilih, maka E pasti terpilih dan tepat satu dari C, D terpilih.',
            'Tersisa tiga kursi untuk A, B, F, G. Karena A dan B harus terpilih bersama atau tidak sama sekali (jika dan hanya jika), keduanya pasti mengisi dua kursi; jika tidak, hanya F dan G yang tersedia dan kursi ketiga tidak terisi.',
            'Karena A terpilih, syarat “jika G terpilih, A tidak boleh terpilih” membuat G pasti tidak terpilih. Kursi terakhir diisi F, sehingga tim yang mungkin hanya A, B, C, E, F dan A, B, D, E, F.',
            'Pada kedua tim, C dan D tidak pasti (bergantian), G tidak terpilih, E terpilih, dan A serta B selalu terpilih. Jadi pernyataan yang pasti benar adalah “A dan B terpilih”.'
          ],
          trik: 'Syarat “jika dan hanya jika” memaksa dua orang masuk atau keluar bersama, sehingga cepat memenuhi kuota tim.'
        },
        {
          id: 'tiu-analitis-15',
          level: 'sedang',
          tanya: 'Nia, Oki, Putri, dan Rian bertugas di empat loket berbeda: Pendaftaran, Informasi, Kasir, dan Pengaduan.\n• Nia bertugas di Pengaduan.\n• Oki tidak bertugas di Informasi.\n• Putri tidak bertugas di Kasir.\n• Rian bertugas di Kasir atau Oki bertugas di Pendaftaran.\nSiapa yang bertugas di loket Kasir?',
          opsi: ['Nia', 'Rian', 'Oki', 'Putri', 'Tidak dapat ditentukan'],
          kunci: 1,
          bahas: [
            'Nia di Pengaduan. Sisa loket Pendaftaran, Informasi, Kasir untuk Oki, Putri, Rian.',
            'Andaikan Oki di Kasir. Karena Putri tidak boleh di Kasir, Putri dan Rian mengisi Pendaftaran dan Informasi. Akibatnya Rian tidak di Kasir dan Oki tidak di Pendaftaran, sehingga syarat “Rian di Kasir atau Oki di Pendaftaran” gagal. Jadi Oki tidak di Kasir.',
            'Oki juga bukan Informasi, maka Oki di Pendaftaran. Syarat “Rian di Kasir atau Oki di Pendaftaran” terpenuhi; sisa loket Informasi dan Kasir untuk Putri dan Rian. Putri tidak boleh di Kasir, maka Putri di Informasi dan Rian di Kasir.',
            'Jadi yang bertugas di loket Kasir adalah Rian, bukan “tidak dapat ditentukan”.'
          ],
          trik: 'Pada syarat “P atau Q”, uji negasi salah satu cabang; jika cabang itu membuat syarat gagal, cabang lain harus benar.'
        }
      ]
    },
    // ───────────────────────────── PENALARAN INDUKTIF ─────────────────────────────
    {
      id: 'penalaran-induktif',
      judul: 'Penalaran Induktif',
      ringkas: 'Menarik simpulan umum atau sebab-akibat dari sejumlah fakta, lalu menilai apakah simpulannya didukung, berlebihan, atau tidak relevan.',
      materi: [
        {
          judul: 'Generalisasi dari beberapa kasus',
          blok: [
            { p: 'Penalaran induktif bergerak dari **fakta khusus menuju simpulan umum**. Berbeda dari deduksi yang pasti, simpulan induktif hanya **mungkin benar** sekuat bukti yang mendasarinya.' },
            {
              ol: [
                'Periksa berapa banyak kasus yang diamati dan apakah mereka mewakili kelompok yang dibicarakan.',
                'Perhatikan apakah ada kasus yang tidak ikut diamati atau justru bertentangan.',
                'Batasi simpulan sesuai cakupan data: sebut kelompok, tempat, dan waktu yang benar-benar diamati.',
                'Waspadai kata **semua, pasti, satu-satunya, selalu** yang melampaui bukti.'
              ]
            },
            { tip: 'Data dari tiga kedai di satu kawasan hanya mendukung simpulan tentang kedai-kedai itu, bukan tentang “semua kedai di Indonesia”.' },
            { awas: 'Sampel yang dipilih tidak acak (misalnya hanya pengunjung yang masih ada pada jam tertentu) dapat membuat simpulan umum keliru.' }
          ]
        },
        {
          judul: 'Analogi induktif',
          blok: [
            { p: 'Analogi induktif menyimpulkan bahwa suatu hal juga berlaku bagi kasus lain karena kedua kasus **mirip pada sifat-sifat yang relevan**, misalnya mesin sejenis dengan gejala kerusakan sama atau cabang usaha dengan pola pembeli serupa.' },
            {
              ul: [
                'Semakin banyak kemiripan yang relevan, semakin kuat analoginya.',
                'Perbedaan penting yang memengaruhi hasil membuat analogi lemah.',
                'Kesamaan yang tidak relevan (warna gedung, nama pemilik) tidak memperkuat analogi.'
              ]
            },
            { awas: 'Opsi yang menyimpulkan “pasti sama” dari analogi biasanya berlebihan; pilihan yang tepat memakai kata “mungkin” atau “berpotensi”.' }
          ]
        },
        {
          judul: 'Hubungan sebab-akibat',
          blok: [
            { p: 'Dua hal yang berubah bersamaan atau berkorelasi belum tentu yang satu **menyebabkan** yang lain. Penyebab bisa terbalik, atau ada **faktor lain** yang memengaruhi keduanya.' },
            {
              tabel: {
                kolom: ['Pola', 'Contoh', 'Kekuatan simpulan'],
                baris: [
                  ['Korelasi biasa', 'Kedai kopi banyak, gangguan tidur tinggi', 'Belum membuktikan sebab'],
                  ['Ada faktor lain', 'Keduanya tinggi karena banyak pekerja shift malam', 'Simpulan sebab melemah'],
                  ['Urutan waktu jelas', 'Kebijakan diterapkan, lalu angka berubah', 'Mendukung, belum pasti'],
                  [
                    'Kelompok pembanding setara',
                    'Dua kelompok setara, satu diberi perlakuan',
                    'Bukti sebab paling kuat'
                  ]
                ]
              }
            },
            { tip: 'Untuk **memperkuat** sebab: cari pembanding setara atau penjelasan alternatif yang disingkirkan. Untuk **memperlemah**: tunjukkan faktor lain yang ikut berubah.' }
          ]
        },
        {
          judul: 'Simpulan didukung, berlebihan, atau tidak relevan',
          blok: [
            {
              tabel: {
                kolom: ['Jenis', 'Ciri', 'Contoh sikap'],
                baris: [
                  ['Didukung', 'Sesuai cakupan data, memakai kata hati-hati', '“Berpotensi”, “sebagian”, “cenderung”'],
                  [
                    'Berlebihan',
                    'Melampaui data: semua, pasti, satu-satunya',
                    'Dari tiga kasus menjadi “seluruh dunia”'
                  ],
                  [
                    'Tidak relevan',
                    'Membahas hal lain yang tidak diuji',
                    'Menyebut harga tiket saat data tentang kepuasan'
                  ]
                ]
              }
            },
            { tip: 'Saat diminta “paling memperlemah” atau “paling memperkuat”, cari opsi yang langsung menyentuh kelemahan atau kekuatan bukti, bukan opsi yang hanya menambah informasi netral.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-penalaran-induktif-01',
          level: 'mudah',
          tanya: 'Tiga kedai roti di kawasan yang sama mencatat penjualan roti manis meningkat setelah menambah pilihan rasa baru, sedangkan penjualan roti tawar mereka tetap. Simpulan yang paling didukung data tersebut adalah ....',
          opsi: [
            'Semua kedai roti di seluruh kota pasti untung jika menambah pilihan rasa baru.',
            'Pelanggan di kawasan tersebut sama sekali tidak menyukai roti tawar yang dijual kedai.',
            'Pilihan rasa baru merupakan satu-satunya penyebab kenaikan penjualan ketiga kedai.',
            'Kedai roti lain di luar kawasan pasti tetap sepi meski menambah pilihan rasa.',
            'Penjualan roti manis di ketiga kedai itu berpotensi naik jika varian rasa ditambah.'
          ],
          kunci: 4,
          bahas: [
            'Data hanya berasal dari tiga kedai di satu kawasan dan hanya menunjukkan kenaikan penjualan roti manis. Simpulan yang hati-hati adalah kenaikan itu berpotensi terjadi jika varian rasa ditambah.',
            'Opsi “semua kedai di seluruh kota” dan “kedai lain pasti sepi” melampaui cakupan data. Penjualan roti tawar yang tetap tidak berarti pelanggan tidak menyukainya. Menyebut varian rasa sebagai satu-satunya penyebab terlalu kuat karena tidak ada pembanding yang menyingkirkan faktor lain.'
          ],
          trik: 'Batasi simpulan pada tempat dan kelompok yang benar-benar diamati.'
        },
        {
          id: 'tiu-penalaran-induktif-02',
          level: 'mudah',
          tanya: 'Tiga kali mesin pemindai sidik jari di kantor A gagal membaca jari pegawai ketika layar sentuhnya kotor, lalu berhasil setelah layar dibersihkan. Mesin sejenis di kantor B mengalami kegagalan yang sama saat layar sentuhnya kotor. Simpulan analogi induktif yang paling masuk akal adalah ....',
          opsi: [
            'Membersihkan layar sentuh mungkin mengatasi kegagalan serupa di kantor B.',
            'Semua mesin pemindai di dunia harus dibersihkan setiap jam agar berfungsi.',
            'Kerusakan mesin di kantor B pasti disebabkan oleh listrik yang tidak stabil.',
            'Mesin pemindai di kantor A lebih bagus daripada mesin di kantor B.',
            'Pegawai kantor B sebaiknya berhenti memakai mesin pemindai tersebut.'
          ],
          kunci: 0,
          bahas: [
            'Kedua kasus mirip pada hal yang relevan: mesin sejenis gagal saat layar kotor dan berhasil setelah dibersihkan. Analogi mendukung dugaan bahwa membersihkan layar mungkin juga membantu di kantor B.',
            'Pernyataan “semua mesin pemindai di dunia harus dibersihkan setiap jam” berlebihan karena menggeneralisasi ke semua mesin di dunia. Kejadian listrik tidak stabil dikarang tanpa data. Perbandingan kualitas mesin dan saran berhenti memakai tidak mengikuti pola kegagalan yang sama.'
          ],
          trik: 'Analogi kuat bila kemiripannya relevan dengan masalah; pilih simpulan yang tidak berlebihan.'
        },
        {
          id: 'tiu-penalaran-induktif-03',
          level: 'mudah',
          tanya: 'Sejak gang di dekat pasar dipasangi lampu penerangan, jumlah kejahatan malam di gang itu menurun. Pada periode yang sama, akses masuk gang ditutup sehingga hanya warga yang memiliki kunci yang bisa lewat. Simpulan yang paling tepat adalah ....',
          opsi: [
            'Lampu penerangan pasti menjadi penyebab tunggal menurunnya kejahatan di gang.',
            'Penutupan akses gang tidak berpengaruh sama sekali terhadap keamanan.',
            'Kejahatan malam di gang itu pasti berpindah ke gang lain di sekitar pasar.',
            'Penurunan kejahatan bisa disebabkan oleh lampu maupun pembatasan akses gang.',
            'Lampu penerangan tidak berhubungan dengan keamanan warga di gang.'
          ],
          kunci: 3,
          bahas: [
            'Dua perubahan terjadi pada periode yang sama: pemasangan lampu dan penutupan akses. Data tidak memisahkan pengaruh keduanya, sehingga simpulan paling tepat adalah keduanya mungkin berperan.',
            'Opsi “pasti penyebab tunggal” dan “tidak berpengaruh sama sekali” terlalu yakin. Perpindahan kejahatan ke gang lain tidak diteliti. Menyatakan lampu tidak berhubungan juga bertentangan dengan kemungkinan yang ada.'
          ],
          trik: 'Jika dua faktor berubah bersamaan, jangan langsung menetapkan salah satunya sebagai sebab tunggal.'
        },
        {
          id: 'tiu-penalaran-induktif-04',
          level: 'mudah',
          tanya: 'Panitia festival musik mewawancarai 200 pengunjung yang sedang keluar melalui gerbang utama pukul 21.00 dan mendapati 85% di antaranya puas. Panitia lalu menyimpulkan bahwa hampir semua pengunjung festival puas. Pernyataan yang paling memperlemah simpulan tersebut adalah ....',
          opsi: [
            'Sebagian pengunjung yang diwawancarai datang dari luar kota.',
            'Jumlah pengunjung festival tahun ini lebih banyak daripada tahun lalu.',
            'Harga tiket festival dibedakan menurut hari dan jenis akses.',
            'Sebagian pengunjung mengaku datang bersama teman-temannya.',
            'Pengunjung yang kecewa cenderung pulang sebelum pukul 21.00.'
          ],
          kunci: 4,
          bahas: [
            'Survei hanya mencakup pengunjung yang masih berada di gerbang pada pukul 21.00. Jika pengunjung yang kecewa cenderung sudah pulang lebih awal, mereka tidak terwakili, sehingga 85% puas tidak menggambarkan seluruh pengunjung.',
            'Asal kota, jumlah pengunjung tahun lalu, harga tiket, dan teman yang diajak datang tidak menjelaskan bias sampel tersebut dan tidak melemahkan simpulan secara langsung.'
          ],
          trik: 'Periksa siapa yang tidak masuk sampel; kelompok yang terlewat sering membatalkan generalisasi.'
        },
        {
          id: 'tiu-penalaran-induktif-05',
          level: 'sedang',
          tanya: 'Di dua cabang minimarket, penurunan harga air minum kemasan sebesar Rp1.000 diikuti kenaikan jumlah pembeli susu UHT di rak sebelahnya. Manajer ingin menerapkan kebijakan yang sama di cabang ketiga. Asumsi paling penting agar analogi tersebut kuat adalah ....',
          opsi: [
            'Ketiga cabang dimiliki oleh perusahaan yang sama.',
            'Harga susu UHT di cabang ketiga lebih mahal daripada di dua cabang lain.',
            'Pola pembelian susu UHT di cabang ketiga mirip dengan dua cabang lain.',
            'Cabang ketiga terletak di kota yang berbeda dari dua cabang lain.',
            'Penurunan harga air minum berlaku untuk semua merek yang dijual.'
          ],
          kunci: 2,
          bahas: [
            'Analogi ingin memindahkan hubungan “harga air turun → pembeli susu naik” ke cabang ketiga. Agar kuat, kondisi yang relevan—terutama pola pembelian konsumen—harus mirip dengan dua cabang sebelumnya.',
            'Kepemilikan perusahaan yang sama tidak menjamin perilaku pembeli sama. Harga susu UHT yang lebih mahal justru bisa membuat hasil berbeda. Lokasi berbeda tidak otomatis melemahkan atau menguatkan, dan cakupan merek tidak menjamin reaksi pembeli.'
          ],
          trik: 'Dalam analogi, cari asumsi tentang kemiripan sifat yang relevan dengan hubungan yang ingin dipindahkan.'
        },
        {
          id: 'tiu-penalaran-induktif-06',
          level: 'sedang',
          tanya: 'Hasil pengamatan kebersihan empat kelas:\n• Kelas A: menerapkan piket harian, sampah kelas berkurang.\n• Kelas B: menerapkan piket harian, sampah kelas berkurang.\n• Kelas C: tidak menerapkan piket harian, sampah kelas tetap banyak.\n• Kelas D: menerapkan piket harian, sampah kelas berkurang.\nSimpulan yang paling didukung data tersebut adalah ....',
          opsi: [
            'Piket harian berhubungan dengan berkurangnya sampah kelas di kelas yang diamati.',
            'Piket harian adalah satu-satunya cara mengurangi sampah di sekolah.',
            'Semua kelas yang sampahnya sedikit pasti menerapkan piket harian.',
            'Kelas yang tidak menerapkan piket harian pasti menghasilkan sampah paling banyak.',
            'Tidak ada kelas lain yang perlu menerapkan piket harian.'
          ],
          kunci: 0,
          bahas: [
            'Tiga kelas yang menerapkan piket harian sampahnya berkurang, sedangkan kelas yang tidak menerapkan piket sampahnya tetap banyak. Data mendukung hubungan antara piket harian dan berkurangnya sampah pada kelas yang diamati.',
            'Pernyataan “satu-satunya cara” dan “pasti” melampaui data empat kelas, sedangkan “semua kelas yang sampahnya sedikit pasti menerapkan piket harian” membalik arah hubungan. Pernyataan tentang kelas lain juga tidak didukung karena pengamatan hanya mencakup empat kelas tersebut.'
          ],
          trik: 'Simpulan yang baik menyebut cakupan data dan tidak mengubah hubungan menjadi kepastian mutlak.'
        },
        {
          id: 'tiu-penalaran-induktif-07',
          level: 'sedang',
          tanya: 'Sebuah klinik mendapati pasien yang rutin berjalan kaki 30 menit setiap hari melaporkan kualitas tidur lebih baik daripada pasien yang tidak rutin berjalan kaki. Namun, banyak pasien yang rutin berjalan kaki juga sudah lebih dahulu menjaga pola makan. Pernyataan yang paling memperkuat dugaan bahwa jalan kaki meningkatkan kualitas tidur adalah ....',
          opsi: [
            'Pasien yang tidurnya lebih baik cenderung lebih bersemangat berjalan kaki setiap hari.',
            'Semua pasien yang rutin berjalan kaki setiap hari dipastikan memiliki kualitas tidur sangat baik.',
            'Semua pasien yang menjaga pola makan pasti memiliki kualitas tidur yang lebih baik.',
            'Jalan kaki adalah satu-satunya olahraga yang memengaruhi kualitas tidur.',
            'Pasien berpola makan setara yang dijadwalkan jalan kaki tidurnya lebih baik daripada yang tidak.'
          ],
          kunci: 4,
          bahas: [
            'Kelemahan data awal adalah pola makan ikut berbeda. Pernyataan bahwa pasien dengan pola makan setara yang dijadwalkan berjalan kaki tidurnya lebih baik menyingkirkan faktor pola makan dan mendukung jalan kaki sebagai penyebab.',
            'Opsi “pasien yang tidurnya lebih baik lebih bersemangat berjalan” justru membalik arah sebab-akibat. Opsi “semua pasien” dan “satu-satunya olahraga” berlebihan. Pernyataan tentang pola makan tidak menguji jalan kaki.'
          ],
          trik: 'Untuk memperkuat sebab, cari bukti yang menyamakan faktor lain atau mengontrolnya.'
        },
        {
          id: 'tiu-penalaran-induktif-08',
          level: 'sedang',
          tanya: 'Sebuah artikel menyebutkan bahwa tiga dari lima koperasi di desa P berhasil menaikkan omzet setelah memakai pencatatan digital. Artikel itu lalu menulis, “Pencatatan digital menjamin keberhasilan semua koperasi di Indonesia.” Pernyataan yang paling tepat menilai simpulan artikel tersebut adalah ....',
          opsi: [
            'Simpulan artikel didukung penuh karena tiga koperasi sudah berhasil.',
            'Simpulan artikel berlebihan karena buktinya hanya lima koperasi di satu desa.',
            'Simpulan artikel benar karena pencatatan digital selalu meningkatkan omzet.',
            'Simpulan artikel salah karena koperasi tidak boleh memakai pencatatan digital.',
            'Simpulan artikel relevan karena sama-sama membahas koperasi di Indonesia.'
          ],
          kunci: 1,
          bahas: [
            'Bukti hanya mencakup lima koperasi di satu desa, dan tiga di antaranya berhasil. Klaim “menjamin keberhasilan semua koperasi di Indonesia” jauh melampaui bukti tersebut, sehingga simpulannya berlebihan.',
            'Tiga keberhasilan tidak mendukung jaminan universal. “Selalu meningkatkan omzet” juga tidak terbukti dari lima kasus. Larangan memakai pencatatan digital tidak ada dasarnya, dan kesamaan topik tidak membuat simpulan didukung.'
          ],
          trik: 'Bandingkan cakupan bukti dengan cakupan klaim: desa vs Indonesia, lima vs semua.'
        },
        {
          id: 'tiu-penalaran-induktif-09',
          level: 'sulit',
          tanya: 'Data di 30 kecamatan menunjukkan kecamatan yang memiliki lebih banyak kedai kopi melaporkan jumlah warga dengan gangguan tidur lebih tinggi. Sebuah laporan menyimpulkan bahwa banyaknya kedai kopi menyebabkan gangguan tidur warga. Pernyataan yang paling memperlemah simpulan tersebut adalah ....',
          opsi: [
            'Sebagian warga di kecamatan tersebut tidak pernah membeli kopi.',
            'Jumlah kedai kopi di setiap kecamatan dihitung pada tahun yang berbeda.',
            'Gangguan tidur dapat disebabkan oleh banyak faktor selain kopi.',
            'Kecamatan dengan banyak kedai kopi juga banyak pekerja shift malam.',
            'Harga kopi di kedai-kedai tersebut relatif terjangkau bagi warga.'
          ],
          kunci: 3,
          bahas: [
            'Jika kecamatan dengan banyak kedai kopi juga memiliki banyak pekerja shift malam, pekerja shift malam itulah yang dapat menjelaskan tingginya gangguan tidur. Hubungan kedai kopi dan gangguan tidur bisa palsu karena ada faktor lain yang berkaitan dengan keduanya.',
            '“Banyak faktor selain kopi” masih terlalu umum dan belum menunjukkan faktor itu benar-benar hadir. Sebagian warga yang tidak membeli kopi tidak menghapus kemungkinan warga lain terpengaruh. Perbedaan tahun pendataan dan harga kopi terjangkau tidak langsung menjelaskan tingginya gangguan tidur.'
          ],
          trik: 'Pelemah terkuat menyebut faktor lain yang konkret dan ikut menjelaskan kedua variabel.'
        },
        {
          id: 'tiu-penalaran-induktif-10',
          level: 'sulit',
          tanya: 'Argumen: “Siswa yang mengikuti klub debat memiliki nilai bahasa Indonesia lebih tinggi daripada siswa yang tidak mengikuti klub debat. Jadi, klub debat meningkatkan kemampuan bahasa Indonesia siswa.” Pernyataan yang paling memperkuat argumen tersebut adalah ....',
          opsi: [
            'Siswa yang nilai bahasa Indonesianya tinggi lebih tertarik mendaftar ke klub debat di sekolah tersebut.',
            'Siswa yang tidak mengikuti klub debat juga berlatih pidato di rumah.',
            'Anggota klub debat rutin membaca tiga artikel setiap pertemuan.',
            'Klub debat di sekolah tersebut dibimbing oleh pelatih yang sudah berpengalaman bertahun-tahun.',
            'Siswa bernilai awal setara dibagi acak ke klub debat dan kontrol; setahun kemudian debat unggul.'
          ],
          kunci: 4,
          bahas: [
            'Argumen awal hanya membandingkan siswa yang sudah berbeda minat, sehingga sulit memastikan klub penyebabnya. Pembagian acak siswa dengan nilai awal setara lalu membandingkan hasil setahun kemudian menyingkirkan perbedaan awal dan paling kuat mendukung sebab-akibat.',
            'Pernyataan bahwa siswa bernilai tinggi lebih tertarik mendaftar ke klub debat justru memperlemah karena menunjukkan sebab terbalik (nilai tinggi mendorong ikut debat). Latihan pidato di rumah dan pelatih berpengalaman tidak menguji efek klub secara langsung. Rutinitas membaca artikel hanya menunjukkan kegiatan, bukan hasil peningkatan.'
          ],
          trik: 'Bukti sebab paling kuat datang dari kelompok pembanding setara dan pembagian acak.'
        },
        {
          id: 'tiu-penalaran-induktif-11',
          level: 'sulit',
          tanya: 'Pemerintah daerah K berhasil menurunkan kemacetan dengan menambah jalur sepeda di pusat kota. Seorang pejabat mengusulkan kebijakan yang sama untuk daerah L karena penduduknya juga banyak. Pernyataan yang paling memperlemah usulan tersebut adalah ....',
          opsi: [
            'Jalur sepeda di daerah K dibangun dengan dana bantuan pemerintah pusat.',
            'Pejabat daerah L belum pernah berkunjung langsung ke daerah K.',
            'Pekerja di L bergantung pada kendaraan pribadi karena angkutan umum minim.',
            'Daerah K memiliki lebih banyak sekolah daripada daerah L.',
            'Pembangunan jalur sepeda di daerah K sempat menuai protes sebagian warga setempat.'
          ],
          kunci: 2,
          bahas: [
            'Usulan itu mengandalkan analogi: penduduk banyak menjadi alasan kebijakan K cocok untuk L. Namun, di L pekerja bergantung pada kendaraan pribadi karena angkutan umum minim, sehingga kondisi relevannya berbeda dan jalur sepeda belum tentu menurunkan kemacetan.',
            'Sumber dana tidak menentukan berhasil atau tidaknya kebijakan. Kunjungan pejabat, jumlah sekolah, dan protes warga setempat saat pembangunan di K tidak menunjukkan bahwa kebijakan itu akan gagal di L.'
          ],
          trik: 'Pelemah analogi menyoroti perbedaan kondisi penting yang membuat resep tidak cocok dipindahkan.'
        },
        {
          id: 'tiu-penalaran-induktif-12',
          level: 'sedang',
          tanya: 'Petugas kebersihan mencatat temuan sampah di tiga titik pantai selama tiga akhir pekan:\n• Pantai A: 12 kg, 15 kg, 11 kg.\n• Pantai B: 3 kg, 4 kg, 2 kg.\n• Pantai C: 8 kg, 9 kg, 7 kg.\nSimpulan yang paling didukung catatan tersebut adalah ....',
          opsi: [
            'Sampah di Pantai A selalu menjadi yang paling banyak di seluruh wilayah setiap hari.',
            'Pada akhir pekan yang diamati, sampah Pantai A lebih banyak daripada Pantai B dan C.',
            'Ketiga pantai tersebut tidak pernah dibersihkan oleh petugas kebersihan setempat.',
            'Jumlah sampah di Pantai B dipastikan akan meningkat tajam pada tahun depan.',
            'Pantai A dan Pantai C mengalami kenaikan jumlah sampah yang sama besar tiap akhir pekan.'
          ],
          kunci: 1,
          bahas: [
            'Total sampah selama tiga akhir pekan: Pantai A = 12 + 15 + 11 = 38 kg, Pantai B = 3 + 4 + 2 = 9 kg, Pantai C = 8 + 9 + 7 = 24 kg. Pada setiap akhir pekan pun sampah Pantai A lebih banyak daripada B dan C, jadi simpulan “sampah Pantai A lebih banyak daripada Pantai B dan C pada akhir pekan yang diamati” didukung data.',
            'Klaim “selalu paling banyak di seluruh wilayah” melampaui tiga titik pantai. Catatan tidak menyebut kebersihan petugas, ramalan tahun depan tidak didukung, dan kenaikan sampah A (12→15→11) tidak sama dengan C (8→9→7), bahkan keduanya tidak selalu naik.'
          ],
          trik: 'Hitung total atau bandingkan antarbaris sebelum memilih simpulan; waspadai kata “selalu” dan ramalan.'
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
        },
        {
          id: 'tiu-berhitung-10',
          level: 'mudah',
          tanya: 'Hasil dari 3/5 + 1/4 − 1/2 adalah ....',
          opsi: ['3/10', '9/20', '2/5', '7/20', '1/2'],
          kunci: 3,
          bahas: ['KPK dari 5, 4, dan 2 adalah 20.', '3/5 = 12/20; 1/4 = 5/20; 1/2 = 10/20.', '12/20 + 5/20 − 10/20 = 7/20.'],
          trik: 'Ubah semua pecahan ke penyebut 20 sejak awal agar tidak salah tanda saat mengurangkan.'
        },
        {
          id: 'tiu-berhitung-11',
          level: 'mudah',
          tanya: 'Nilai dari 12,5% × 640 adalah ....',
          opsi: ['80', '64', '72', '85', '96'],
          kunci: 0,
          bahas: ['12,5% = 12,5/100 = 1/8.', '640 ÷ 8 = 80.', 'Opsi 64 muncul bila 10% dari 640 dihitung, bukan 12,5%.'],
          trik: '12,5% = 1/8, jadi cukup membagi 8.'
        },
        {
          id: 'tiu-berhitung-12',
          level: 'sedang',
          tanya: 'Nilai dari (√144 + ∛512)² adalah ....',
          opsi: ['20', '40', '144', '200', '400'],
          kunci: 4,
          bahas: [
            '√144 = 12 karena 12² = 144.',
            '∛512 = 8 karena 8³ = 512.',
            '(12 + 8)² = 20² = 400.',
            'Opsi 20 adalah hasil sebelum dikuadratkan, sedangkan 40 muncul bila 20 dikali 2.'
          ]
        },
        {
          id: 'tiu-berhitung-13',
          level: 'sedang',
          tanya: 'Hasil dari (2/5 ÷ 4/15) × 3/2 + 1/4 adalah ....',
          opsi: ['2', '5/2', '9/4', '3', '11/4'],
          kunci: 1,
          bahas: [
            'Bagi pecahan = kali kebalikannya: 2/5 ÷ 4/15 = 2/5 × 15/4 = 3/2.',
            'Kalikan: 3/2 × 3/2 = 9/4.',
            'Tambahkan 1/4: 9/4 + 1/4 = 10/4 = 5/2.',
            'Opsi 9/4 muncul bila langkah penambahan 1/4 terlewat.'
          ]
        },
        {
          id: 'tiu-berhitung-14',
          level: 'mudah',
          tanya: 'Hasil dari 38 × 42 adalah ....',
          opsi: ['1.496', '1.586', '1.596', '1.606', '1.696'],
          kunci: 2,
          bahas: [
            '38 dan 42 sama-sama berjarak 4 dari 40, sehingga 38 × 42 = (40 − 2)(40 + 2).',
            '= 40² − 2² = 1.600 − 4 = 1.596.',
            'Opsi 1.606 keliru menambahkan 6, bukan mengurangi 4.'
          ],
          trik: 'Gunakan (a − b)(a + b) = a² − b² bila kedua faktor berjarak sama dari bilangan bulat.'
        },
        {
          id: 'tiu-berhitung-15',
          level: 'sedang',
          tanya: 'Nilai dari (3²)² × 3³ ÷ 3⁵ adalah ....',
          opsi: ['9', '3', '27', '1', '81'],
          kunci: 0,
          bahas: [
            '(3²)² = 3⁴.',
            '3⁴ × 3³ ÷ 3⁵ = 3^(4 + 3 − 5) = 3².',
            '3² = 9.',
            'Opsi 3 muncul bila pangkat dianggap 4 + 3 − 5 = 1, dan 27 bila pangkatnya 3.'
          ],
          trik: 'Untuk basis sama, jumlahkan pangkat saat dikali dan kurangkan saat dibagi.'
        },
        {
          id: 'tiu-berhitung-16',
          level: 'sulit',
          tanya: 'Nilai dari √0,0049 + 0,5 × √1,44 adalah ....',
          opsi: ['0,067', '0,37', '0,7', '0,77', '0,67'],
          kunci: 4,
          bahas: [
            '√0,0049 = 0,07 karena 0,07² = 0,0049.',
            '√1,44 = 1,2 karena 1,2² = 1,44.',
            '0,07 + 0,5 × 1,2 = 0,07 + 0,6 = 0,67.',
            'Opsi 0,7 muncul bila akar 0,0049 dianggap 0,1, sedangkan 0,067 keliru menempatkan koma.'
          ],
          trik: 'Banyak angka di belakang koma pada akar kuadrat adalah separuh banyak angka di belakang koma bilangan aslinya.'
        },
        {
          id: 'tiu-berhitung-17',
          level: 'sulit',
          tanya: 'Nilai dari 1/(1 × 2) + 1/(2 × 3) + 1/(3 × 4) + 1/(4 × 5) adalah ....',
          opsi: ['3/4', '4/5', '1/2', '5/6', '1'],
          kunci: 1,
          bahas: [
            'Gunakan 1/(n(n + 1)) = 1/n − 1/(n + 1).',
            'Deretnya menjadi (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5).',
            'Suku tengah saling meniadakan, tersisa 1 − 1/5 = 4/5.',
            'Opsi 3/4 muncul bila hanya tiga suku pertama yang dijumlahkan.'
          ],
          trik: 'Pola teleskopik: tulis setiap suku sebagai selisih dua pecahan berurutan.'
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
        },
        {
          id: 'tiu-deret-11',
          level: 'mudah',
          tanya: 'Perhatikan tabel berikut. Pada setiap baris, bilangan kolom ketiga mengikuti aturan yang sama. Bilangan yang tepat menggantikan tanda tanya adalah ....',
          gambar: '<svg viewBox="0 0 290 164" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="10" width="90" height="48"/><text x="55" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">6</text><rect x="100" y="10" width="90" height="48"/><text x="145" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">7</text><rect x="190" y="10" width="90" height="48"/><text x="235" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">13</text><rect x="10" y="58" width="90" height="48"/><text x="55" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">8</text><rect x="100" y="58" width="90" height="48"/><text x="145" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">9</text><rect x="190" y="58" width="90" height="48"/><text x="235" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">17</text><rect x="10" y="106" width="90" height="48"/><text x="55" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">11</text><rect x="100" y="106" width="90" height="48"/><text x="145" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">8</text><rect x="190" y="106" width="90" height="48"/><text x="235" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">?</text></svg>',
          opsi: ['17', '18', '19', '20', '22'],
          kunci: 2,
          bahas: [
            'Isi tabel: baris 1 (6, 7, 13); baris 2 (8, 9, 17); baris 3 (11, 8, ?).',
            'Tiap baris berlaku kolom 1 + kolom 2 = kolom 3: 6 + 7 = 13 dan 8 + 9 = 17.',
            'Maka ? = 11 + 8 = 19.',
            'Opsi 20 muncul bila salah menjumlahkan 11 + 9, sedangkan 22 bila baris ketiga dikira 11 + 11.'
          ],
          trik: 'Uji aturan penjumlahan pada baris yang lengkap sebelum memakainya di baris bertanda tanya.'
        },
        {
          id: 'tiu-deret-12',
          level: 'mudah',
          tanya: '3, 6, 12, 24, 48, ...',
          opsi: ['84', '88', '90', '92', '96'],
          kunci: 4,
          bahas: [
            'Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan 2: 3 × 2 = 6; 6 × 2 = 12; 12 × 2 = 24; 24 × 2 = 48.',
            'Suku berikutnya 48 × 2 = 96.',
            'Opsi 92 muncul bila 48 ditambah 44, padahal pola yang berlaku adalah perkalian dengan 2.'
          ]
        },
        {
          id: 'tiu-deret-13',
          level: 'mudah',
          tanya: '1, 3, 6, 10, 15, ...',
          opsi: ['21', '24', '20', '18', '16'],
          kunci: 0,
          bahas: [
            'Selisih antarsuku: 2, 3, 4, 5 (bertambah 1 setiap langkah).',
            'Selisih berikutnya 6, sehingga suku berikutnya 15 + 6 = 21.',
            'Barisan ini adalah bilangan segitiga: n(n + 1)/2, dan suku ke-6 = 6 × 7/2 = 21.',
            'Opsi 18 muncul bila suku berikutnya keliru ditambah 3 dari 15, bukan ditambah 6.'
          ]
        },
        {
          id: 'tiu-deret-14',
          level: 'sedang',
          tanya: '26, 23, 19, 14, 8, ...',
          opsi: ['0', '1', '2', '3', '5'],
          kunci: 1,
          bahas: [
            'Selisih antarsuku: −3, −4, −5, −6 (semakin besar satu satuan).',
            'Selisih berikutnya −7, sehingga suku berikutnya 8 − 7 = 1.',
            'Opsi 0 muncul bila selisih berikutnya dikira −8.'
          ]
        },
        {
          id: 'tiu-deret-15',
          level: 'sedang',
          tanya: '1, 3, 8, 19, 42, ...',
          opsi: ['75', '84', '89', '94', '96'],
          kunci: 2,
          bahas: [
            'Perhatikan pola kali lalu tambah: 1 × 2 + 1 = 3; 3 × 2 + 2 = 8; 8 × 2 + 3 = 19; 19 × 2 + 4 = 42.',
            'Penambahnya naik 1 setiap langkah, jadi suku berikutnya 42 × 2 + 5 = 89.',
            'Opsi 84 muncul bila 42 dikali 2 tanpa penambah.'
          ],
          trik: 'Bila selisih (2, 5, 11, 23) hampir berlipat dua, coba pola × 2 + bilangan yang naik.'
        },
        {
          id: 'tiu-deret-16',
          level: 'sedang',
          tanya: '1, 10, 4, 20, 7, 30, ..., ...',
          opsi: ['10, 35', '9, 40', '10, 45', '11, 40', '10, 40'],
          kunci: 4,
          bahas: [
            'Pisahkan suku ganjil dan genap. Suku ganjil: 1, 4, 7 (selalu +3), berikutnya 10.',
            'Suku genap: 10, 20, 30 (selalu +10), berikutnya 40.',
            'Jadi dua suku berikutnya adalah 10, 40.',
            'Opsi 11, 40 keliru menambah +4 pada kelompok ganjil.'
          ]
        },
        {
          id: 'tiu-deret-17',
          level: 'sulit',
          tanya: '1, 2, 5, 14, 41, ...',
          opsi: ['122', '120', '124', '125', '81'],
          kunci: 0,
          bahas: [
            'Pola tiap suku: kalikan 3 lalu kurangi 1. 1 × 3 − 1 = 2; 2 × 3 − 1 = 5; 5 × 3 − 1 = 14; 14 × 3 − 1 = 41.',
            'Suku berikutnya 41 × 3 − 1 = 122.',
            'Opsi 120 muncul bila dikira 41 × 3 − 3, sedangkan 81 muncul bila selisih berikutnya langsung diambil sebagai suku berikutnya.'
          ],
          trik: 'Selisih 1, 3, 9, 27 berlipat tiga menandakan pola × 3 ditambah atau dikurangi konstanta.'
        },
        {
          id: 'tiu-deret-18',
          level: 'sedang',
          tanya: 'Tabel berikut disusun dengan aturan antar-kolom yang sama pada setiap baris. Bilangan yang tepat untuk tanda tanya adalah ....',
          gambar: '<svg viewBox="0 0 290 164" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="10" width="90" height="48"/><text x="55" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">12</text><rect x="100" y="10" width="90" height="48"/><text x="145" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">8</text><rect x="190" y="10" width="90" height="48"/><text x="235" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">40</text><rect x="10" y="58" width="90" height="48"/><text x="55" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">9</text><rect x="100" y="58" width="90" height="48"/><text x="145" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">7</text><rect x="190" y="58" width="90" height="48"/><text x="235" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">32</text><rect x="10" y="106" width="90" height="48"/><text x="55" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">15</text><rect x="100" y="106" width="90" height="48"/><text x="145" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">?</text><rect x="190" y="106" width="90" height="48"/><text x="235" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">54</text></svg>',
          opsi: ['8', '9', '11', '12', '14'],
          kunci: 3,
          bahas: [
            'Isi tabel: baris 1 (12, 8, 40); baris 2 (9, 7, 32); baris 3 (15, ?, 54).',
            'Aturannya: kolom 3 = 2 × (kolom 1 + kolom 2). Cek: 12 + 8 = 20 → 2 × 20 = 40; 9 + 7 = 16 → 2 × 16 = 32.',
            'Untuk baris 3: 2 × (15 + ?) = 54, maka 15 + ? = 27 dan ? = 12.',
            'Substitusi opsi lain: 2 × (15 + 8) = 46; 2 × (15 + 9) = 48; 2 × (15 + 11) = 52; 2 × (15 + 14) = 58, semuanya bukan 54.'
          ]
        },
        {
          id: 'tiu-deret-19',
          level: 'sulit',
          tanya: 'Setiap baris pada tabel berikut memiliki pola antar-kolom yang sama. Angka pengganti tanda tanya adalah ....',
          gambar: '<svg viewBox="0 0 290 164" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="10" width="90" height="48"/><text x="55" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">5</text><rect x="100" y="10" width="90" height="48"/><text x="145" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">9</text><rect x="190" y="10" width="90" height="48"/><text x="235" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">16</text><rect x="10" y="58" width="90" height="48"/><text x="55" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">7</text><rect x="100" y="58" width="90" height="48"/><text x="145" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">13</text><rect x="190" y="58" width="90" height="48"/><text x="235" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">36</text><rect x="10" y="106" width="90" height="48"/><text x="55" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">?</text><rect x="100" y="106" width="90" height="48"/><text x="145" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">20</text><rect x="190" y="106" width="90" height="48"/><text x="235" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">44</text></svg>',
          opsi: ['6', '8', '9', '10', '12'],
          kunci: 1,
          bahas: [
            'Isi tabel: baris 1 (5, 9, 16); baris 2 (7, 13, 36); baris 3 (?, 20, 44).',
            'Aturannya: (kolom 1)² − kolom 2 = kolom 3. Cek: 5² − 9 = 16 dan 7² − 13 = 36.',
            'Baris 3: ?² − 20 = 44, maka ?² = 64 sehingga ? = 8.',
            'Opsi 9 muncul bila 9² keliru dianggap 64; sebenarnya 8² = 64 dan 9² = 81.'
          ]
        },
        {
          id: 'tiu-deret-20',
          level: 'sedang',
          tanya: 'Tabel berikut mengikuti aturan yang sama untuk setiap barisnya. Nilai yang tepat untuk menggantikan tanda tanya adalah ....',
          gambar: '<svg viewBox="0 0 290 164" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="10" width="90" height="48"/><text x="55" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">9</text><rect x="100" y="10" width="90" height="48"/><text x="145" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">4</text><rect x="190" y="10" width="90" height="48"/><text x="235" y="41" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">20</text><rect x="10" y="58" width="90" height="48"/><text x="55" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">11</text><rect x="100" y="58" width="90" height="48"/><text x="145" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">5</text><rect x="190" y="58" width="90" height="48"/><text x="235" y="89" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">24</text><rect x="10" y="106" width="90" height="48"/><text x="55" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">13</text><rect x="100" y="106" width="90" height="48"/><text x="145" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">?</text><rect x="190" y="106" width="90" height="48"/><text x="235" y="137" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">28</text></svg>',
          opsi: ['3', '4', '5', '6', '7'],
          kunci: 3,
          bahas: [
            'Isi tabel: baris 1 (9, 4, 20); baris 2 (11, 5, 24); baris 3 (13, ?, 28).',
            'Aturannya: kolom 3 = 4 × (kolom 1 − kolom 2). Cek: (9 − 4) × 4 = 20 dan (11 − 5) × 4 = 24.',
            'Baris 3: (13 − ?) × 4 = 28, maka 13 − ? = 7 sehingga ? = 6.',
            'Opsi 7 muncul bila 28 ÷ 4 = 7 langsung diambil sebagai jawaban tanpa mengurangkan dari 13.'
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
        },
        {
          id: 'tiu-perbandingan-kuantitatif-09',
          level: 'mudah',
          tanya: 'x = 2/3 dari 90\ny = 65% dari 100\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 1,
          bahas: [
            'x = 2/3 × 90 = 60.',
            'y = 65% × 100 = 65.',
            'Karena 60 < 65, maka x < y.',
            'Opsi x = 2y salah karena 60 bukan dua kali 65, dan opsi tidak dapat ditentukan salah karena hubungan keduanya pasti.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-10',
          level: 'mudah',
          tanya: 'x = 37,5% dari 160\ny = 2/5 dari 140\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 0,
          bahas: [
            '37,5% = 3/8, sehingga x = 3/8 × 160 = 60.',
            'y = 2/5 × 140 = 56.',
            'Karena 60 > 56, maka x > y.',
            'Opsi x = 2y salah karena 60 bukan 2 × 56; 60 hanya lebih besar 4 dari 56.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-11',
          level: 'sedang',
          tanya: 'Diketahui P = 25% dari 120, Q = 20% dari 180, dan R = 35% dari 80. Urutan P, Q, dan R dari yang terkecil sampai terbesar adalah ....',
          opsi: ['P < Q < R', 'P < R < Q', 'Q < P < R', 'R < Q < P', 'R < P < Q'],
          kunci: 4,
          bahas: [
            'P = 25% × 120 = 30.',
            'Q = 20% × 180 = 36.',
            'R = 35% × 80 = 28.',
            'Urut dari terkecil: 28 < 30 < 36, yaitu R < P < Q.',
            'Opsi R < Q < P salah karena 36 > 30, bukan lebih kecil dari P.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-12',
          level: 'sulit',
          tanya: 'Diketahui P = 2/5 ÷ 8%, Q = 1,25 × 4, dan R = 2,4 ÷ 0,4. Hubungan P, Q, dan R yang benar adalah ....',
          opsi: ['P < Q < R', 'P = Q < R', 'Q < P < R', 'P < R = Q', 'R < P = Q'],
          kunci: 1,
          bahas: [
            'P = 2/5 ÷ 8% = 0,4 ÷ 0,08 = 5.',
            'Q = 1,25 × 4 = 5.',
            'R = 2,4 ÷ 0,4 = 6.',
            'Jadi P = Q = 5 dan R = 6, sehingga P = Q < R.',
            'Opsi P < Q < R salah karena P dan Q sama, bukan kurang dari; opsi R < P = Q salah karena 6 > 5.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-13',
          level: 'sedang',
          tanya: 'Diketahui P = 2³ + 3², Q = 1,2 × √225, dan R = 1/4 dari 80. Hubungan P, Q, dan R yang tepat adalah ....',
          opsi: ['Q < P < R', 'P < R < Q', 'P < Q < R', 'R < Q < P', 'Q < R < P'],
          kunci: 2,
          bahas: [
            'P = 2³ + 3² = 8 + 9 = 17.',
            '√225 = 15, sehingga Q = 1,2 × 15 = 18.',
            'R = 1/4 × 80 = 20.',
            'Karena 17 < 18 < 20, maka P < Q < R.',
            'Opsi Q < P < R salah karena 18 tidak lebih kecil dari 17.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-14',
          level: 'sulit',
          tanya: 'Diketahui P = 2⁵ ÷ 4, Q = 3³ − 2⁴, dan R = 60% dari 15. Urutan P, Q, dan R dari yang terkecil sampai terbesar adalah ....',
          opsi: ['P < Q < R', 'Q < P < R', 'R < P < Q', 'P < R < Q', 'Q < R < P'],
          kunci: 3,
          bahas: [
            'P = 2⁵ ÷ 4 = 32 ÷ 4 = 8.',
            'Q = 3³ − 2⁴ = 27 − 16 = 11.',
            'R = 60% × 15 = 9.',
            'Urut dari terkecil: 8 < 9 < 11, yaitu P < R < Q.',
            'Opsi P < Q < R salah karena Q = 11 lebih besar daripada R = 9.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-15',
          level: 'mudah',
          tanya: 'x = 3/4 dari 120\ny = 80% dari 110\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 0,
          bahas: [
            'x = 3/4 × 120 = 90.',
            'y = 80% × 110 = 88.',
            'Karena 90 > 88, maka x > y.',
            'Opsi x = 2y salah karena 90 bukan dua kali 88.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-16',
          level: 'sedang',
          tanya: 'x = √1.296 + 15\ny = ∛1.728 × 7\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x = y', 'x = 2y', 'x < y', 'Hubungan x dan y tidak dapat ditentukan'],
          kunci: 3,
          bahas: [
            '√1.296 = 36 karena 36² = 1.296, maka x = 36 + 15 = 51.',
            '∛1.728 = 12 karena 12³ = 1.728, maka y = 12 × 7 = 84.',
            'Karena 51 < 84, maka x < y.',
            'Opsi x = 2y salah karena 51 bukan 2 × 84, dan hubungannya pasti sehingga bukan tidak dapat ditentukan.'
          ],
          trik: 'Kenali kuadrat 30–40 dan kubik 10–20 untuk mempercepat akar.'
        },
        {
          id: 'tiu-perbandingan-kuantitatif-17',
          level: 'sulit',
          tanya: 'a dan b adalah bilangan positif.\nx = 4ab\ny = (a + b)² − (a − b)²\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x < y', 'x = y', 'Hubungan x dan y tidak dapat ditentukan', 'x = 2y'],
          kunci: 2,
          bahas: [
            'Uraikan: (a + b)² = a² + 2ab + b² dan (a − b)² = a² − 2ab + b².',
            'Selisihnya: (a² + 2ab + b²) − (a² − 2ab + b²) = 4ab, sehingga y = 4ab = x.',
            'Jadi x = y untuk semua a dan b positif. Uji a = 3, b = 1: x = 12 dan y = 16 − 4 = 12.',
            'Opsi x > y dan x < y salah karena hasilnya selalu sama, bukan hanya sesekali.'
          ]
        },
        {
          id: 'tiu-perbandingan-kuantitatif-18',
          level: 'mudah',
          tanya: 'a adalah bilangan positif dan a > 2.\nx = a/2\ny = 2/a\nHubungan x dan y yang tepat adalah ....',
          opsi: ['x > y', 'x < y', 'Hubungan x dan y tidak dapat ditentukan', 'x = y', 'x = 2y'],
          kunci: 0,
          bahas: [
            'Karena a > 2, kedua ruas positif; kalikan silang: bandingkan a × a dengan 2 × 2 = 4.',
            'a > 2 berarti a² > 4, sehingga a/2 > 2/a.',
            'Uji a = 4: x = 2 dan y = 0,5, jadi x > y.',
            'Opsi x < y dan x = y salah; opsi tidak dapat ditentukan salah karena a > 2 menjamin x > y.'
          ],
          trik: 'Untuk membandingkan pecahan positif, kalikan silang: bandingkan a² dengan 4.'
        }
      ]
    },
    // ───────────────────────────── KECUKUPAN DATA ─────────────────────────────
    {
      id: 'kecukupan-data',
      judul: 'Kecukupan Data',
      ringkas: 'Menilai apakah pernyataan (1), (2), atau keduanya cukup untuk menjawab pertanyaan, dengan lima opsi baku A–E.',
      materi: [
        {
          judul: 'Lima opsi baku',
          blok: [
            { p: 'Setiap soal kecukupan data memberi sebuah pertanyaan dan dua pernyataan, (1) dan (2). Tugasmu menilai apakah pernyataan itu **cukup** untuk menjawab pertanyaan, bukan sekadar bisa dipakai menghitung.' },
            { p: '"Cukup" berarti jawaban pertanyaan menjadi tunggal dan pasti. "Tidak cukup" berarti masih ada lebih dari satu kemungkinan jawaban yang berbeda.' },
            {
              tabel: {
                kolom: ['Opsi', 'Dipilih bila'],
                baris: [
                  ['A', '(1) saja cukup, (2) saja tidak cukup'],
                  ['B', '(2) saja cukup, (1) saja tidak cukup'],
                  ['C', 'Keduanya bersama cukup, satu saja tidak cukup'],
                  ['D', 'Masing-masing saja sudah cukup'],
                  ['E', 'Keduanya bersama pun tidak cukup']
                ]
              }
            },
            { tip: 'Urutan opsi A–E selalu sama. Hafalkan polanya: A hanya (1), B hanya (2), C harus digabung, D dua-duanya cukup sendiri, E tetap kurang.' }
          ]
        },
        {
          judul: 'Langkah menguji pernyataan',
          blok: [
            {
              ol: [
                'Baca pertanyaan sampai jelas: besaran apa yang dicari dan apa batasannya (bilangan bulat positif, bilangan real, dan sebagainya).',
                'Uji pernyataan (1) saja, abaikan (2). Jika jawabannya sudah tunggal, tandai (1) cukup. Jika masih ada dua kemungkinan berbeda, (1) tidak cukup.',
                'Uji pernyataan (2) saja, abaikan (1). Lakukan dengan cara yang sama.',
                'Jika salah satu saja sudah cukup, berhenti: pilih A (hanya 1), B (hanya 2), atau D (keduanya cukup sendiri).',
                'Jika keduanya tidak cukup, gabungkan (1) dan (2). Jika menjadi tunggal, pilih C; jika tetap banyak kemungkinan, pilih E.'
              ]
            },
            { p: 'Contoh singkat: pertanyaan "Berapakah nilai x?" dengan (1) 3x + 1 = 22 dan (2) x² = 36. Pernyataan (1) memberi x = 7 saja, jadi cukup. Pernyataan (2) memberi x = 6 atau x = −6, jadi tidak cukup. Jawabannya A.' },
            { awas: 'Begitu tahu sebuah pernyataan cukup, jangan lanjut menghitung nilai akhir. Waktu ujian habis karena menyelesaikan perhitungan yang tidak ditanyakan.' }
          ]
        },
        {
          judul: 'Jebakan umum',
          blok: [
            {
              ul: [
                '**Menghitung sampai habis.** Untuk menentukan cukup atau tidak, cukup tunjukkan jawabannya tunggal atau ada dua kemungkinan. Nilai akhir tidak perlu dicari.',
                '**Nilai tunggal vs banyak kemungkinan.** Satu persamaan untuk dua variabel, misalnya x + y = 10, tidak menentukan x. Dua pernyataan yang merupakan kelipatan satu sama lain, misalnya b + 2p = 9 dan 3b + 6p = 27, juga tidak menambah informasi.',
                '**Kuadrat dan tanda ±.** Dari x² = 25 diperoleh x = 5 atau x = −5. Pernyataan itu baru cukup untuk nilai x jika ada syarat tambahan seperti x > 0 atau x bilangan positif.',
                '**Kuadrat dua variabel.** Dari x² + y² = 13 dan xy = 6 diperoleh (x + y)² = 25, sehingga x + y = 5 atau x + y = −5. Perhatikan tanda saat menarik akar.',
                '**Domain bilangan.** Selalu periksa apakah yang ditanya bilangan real, bulat, atau positif. Panjang sisi persegi panjang hanya diambil yang positif, sedangkan x² = 81 pada bilangan real menghasilkan dua nilai.'
              ]
            },
            { tip: 'Jika dua pernyataan digabung justru menghasilkan lebih dari satu kemungkinan, pilihan yang benar adalah E, bukan C.' }
          ]
        }
      ],
      soal: [
        {
          id: 'tiu-kecukupan-data-01',
          level: 'mudah',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai x?\n(1) 4x + 3 = 23\n(2) x² − 8x + 15 = 0\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 0,
          bahas: [
            'Uji (1) saja: 4x + 3 = 23 → 4x = 20 → x = 5. Jawabannya tunggal, jadi (1) cukup.',
            'Uji (2) saja: x² − 8x + 15 = 0 → (x − 3)(x − 5) = 0 → x = 3 atau x = 5. Ada dua kemungkinan, jadi (2) tidak cukup.',
            'Karena hanya (1) yang cukup, pilihan yang benar adalah A.'
          ],
          trik: 'Persamaan kuadrat tanpa syarat tambahan bisa punya dua akar berbeda; keduanya harus diperiksa.'
        },
        {
          id: 'tiu-kecukupan-data-02',
          level: 'mudah',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai a?\n(1) a² = 64\n(2) a adalah bilangan positif dan 2a = 16\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 1,
          bahas: [
            'Uji (1) saja: a² = 64 → a = 8 atau a = −8, jadi (1) tidak cukup.',
            'Uji (2) saja: a positif dan 2a = 16 → a = 8, tunggal, jadi (2) cukup.',
            'Karena hanya (2) yang cukup, pilihan yang benar adalah B.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-03',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah harga 1 kg jeruk?\n(1) Harga 5 kg jeruk dan 2 kg apel adalah Rp76.000.\n(2) Harga 3 kg jeruk dan 1 kg apel adalah Rp42.000.\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 2,
          bahas: [
            'Uji (1) saja: 5j + 2a = 76.000 masih punya banyak pasangan, misalnya j = 8.000 dengan a = 18.000 atau j = 12.000 dengan a = 8.000. Jadi (1) tidak cukup.',
            'Uji (2) saja: 3j + a = 42.000 juga punya banyak pasangan, misalnya j = 8.000 dengan a = 18.000 atau j = 10.000 dengan a = 12.000. Jadi (2) tidak cukup.',
            'Gabungkan: dari (2), a = 42.000 − 3j. Substitusi ke (1): 5j + 2(42.000 − 3j) = 76.000 → 84.000 − j = 76.000 → j = 8.000. Jawabannya tunggal, jadi keduanya bersama cukup.',
            'Pilihan yang benar adalah C.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-04',
          level: 'sulit',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai x + y?\n(1) x − y = 3\n(2) x² − y² = 15\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 2,
          bahas: [
            'Uji (1) saja: x − y = 3 punya banyak pasangan. Contoh (x, y) = (3, 0) memberi x + y = 3, sedangkan (6, 3) memberi x + y = 9. Jadi (1) tidak cukup.',
            'Uji (2) saja: x² − y² = 15 juga punya banyak pasangan. Contoh (8, 7) memberi x + y = 15, sedangkan (4, 1) memberi x + y = 5. Jadi (2) tidak cukup.',
            'Gabungkan: x² − y² = (x − y)(x + y) = 15. Dengan x − y = 3, x + y = 15 ÷ 3 = 5. Nilainya tunggal, jadi keduanya bersama cukup.',
            'Nilai x dan y tidak perlu dicari satu per satu; yang ditanya hanya x + y. Pilihan yang benar adalah C.'
          ],
          trik: 'Selisih kuadrat langsung memuat (x − y)(x + y), jadi jumlah yang dicari bisa didapat tanpa mencari x dan y sendiri.'
        },
        {
          id: 'tiu-kecukupan-data-05',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah umur Rina sekarang?\n(1) Jumlah umur Rina dan Dika 24 tahun, dan Rina 4 tahun lebih tua daripada Dika.\n(2) Umur Dika 10 tahun dan ia 4 tahun lebih muda daripada Rina.\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 3,
          bahas: [
            'Uji (1) saja: R + D = 24 dan R − D = 4. Jumlahkan: 2R = 28 → R = 14 tahun (D = 10 tahun). Jadi (1) cukup.',
            'Uji (2) saja: D = 10 tahun dan R = D + 4 = 14 tahun. Jadi (2) cukup.',
            'Kedua pernyataan masing-masing sudah cukup untuk menentukan umur Rina, sehingga pilihan yang benar adalah D.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-06',
          level: 'sulit',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai x + y?\n(1) x² + y² = 20\n(2) xy = 8\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 4,
          bahas: [
            'Uji (1) saja: x² + y² = 20 punya banyak pasangan. Contoh (2, 4) memberi x + y = 6, sedangkan (2, −4) memberi x + y = −2. Jadi (1) tidak cukup.',
            'Uji (2) saja: xy = 8 juga punya banyak pasangan. Contoh (2, 4) memberi x + y = 6, sedangkan (1, 8) memberi x + y = 9. Jadi (2) tidak cukup.',
            'Gabungkan: (x + y)² = x² + y² + 2xy = 20 + 16 = 36, sehingga x + y = 6 atau x + y = −6. Ada dua kemungkinan: (2, 4) memberi 6, sedangkan (−2, −4) memberi −6; keduanya memenuhi (1) dan (2).',
            'Karena tetap belum tunggal meski digabung, pilihan yang benar adalah E.'
          ],
          trik: 'Jangan lupa akar dari 36 ada dua: 6 dan −6.'
        },
        {
          id: 'tiu-kecukupan-data-07',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan. b dan p adalah bilangan bulat positif.\n**Pertanyaan:** Berapakah nilai b?\n(1) 3b + 2p = 17\n(2) 9b + 6p = 51\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 4,
          bahas: [
            'Uji (1) saja: 3b + 2p = 17 dengan b, p bulat positif menghasilkan b = 1, 3, atau 5 (dengan p = 7, 4, 1). Jadi (1) tidak cukup.',
            'Uji (2) saja: 9b + 6p = 51 dapat dibagi 3 menjadi 3b + 2p = 17, sama dengan (1). Nilai b tetap tiga kemungkinan, jadi (2) tidak cukup.',
            'Gabungkan: (2) hanyalah tiga kali (1), sehingga tidak menambah informasi baru. Nilai b tetap bisa 1, 3, atau 5.',
            'Karena keduanya bersama pun belum cukup, pilihan yang benar adalah E.'
          ],
          trik: 'Periksa apakah dua persamaan saling berkelipatan sebelum menganggapnya dua informasi berbeda.'
        },
        {
          id: 'tiu-kecukupan-data-08',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah luas segitiga siku-siku yang panjang sisi miringnya 10 cm?\n(1) Panjang salah satu sisi tegaknya 6 cm.\n(2) Keliling segitiga itu 24 cm.\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 3,
          bahas: [
            'Uji (1) saja: sisi tegak lainnya = √(10² − 6²) = √64 = 8 cm, sehingga luas = 6 × 8 ÷ 2 = 24 cm². Jadi (1) cukup.',
            'Uji (2) saja: misalkan sisi tegaknya a dan b. Keliling 24 memberi a + b = 24 − 10 = 14, sedangkan sisi miring memberi a² + b² = 100. Dari (a + b)² = a² + b² + 2ab: 196 = 100 + 2ab → ab = 48, sehingga luas = ab ÷ 2 = 24 cm². Jadi (2) cukup.',
            'Kedua pernyataan masing-masing sudah cukup, sehingga pilihan yang benar adalah D.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-09',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah keliling sebuah persegi panjang?\n(1) Panjangnya dua kali lebarnya dan luasnya 72 cm².\n(2) Panjangnya 12 cm.\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 0,
          bahas: [
            'Uji (1) saja: misalkan lebar w, maka panjang 2w. Luas 2w² = 72 → w² = 36 → w = 6 cm (panjang sisi harus positif), panjang 12 cm, keliling = 2(12 + 6) = 36 cm. Jadi (1) cukup.',
            'Uji (2) saja: panjang 12 cm tanpa lebar belum menentukan keliling. Lebar 6 cm memberi keliling 36 cm, sedangkan lebar 4 cm memberi 32 cm. Jadi (2) tidak cukup.',
            'Karena hanya (1) yang cukup, pilihan yang benar adalah A.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-10',
          level: 'mudah',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai x?\n(1) 2x − 1 = 5x − 16\n(2) x² = 3x + 10\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 0,
          bahas: [
            'Uji (1) saja: 2x − 1 = 5x − 16 → 15 = 3x → x = 5. Tunggal, jadi (1) cukup.',
            'Uji (2) saja: x² − 3x − 10 = 0 → (x − 5)(x + 2) = 0 → x = 5 atau x = −2. Tidak tunggal, jadi (2) tidak cukup.',
            'Karena hanya (1) yang cukup, pilihan yang benar adalah A.'
          ],
          trik: 'Persamaan kuadrat hampir selalu punya dua akar; periksa apakah keduanya mungkin.'
        },
        {
          id: 'tiu-kecukupan-data-11',
          level: 'mudah',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah nilai m?\n(1) m² = 16\n(2) |m| = 4 dan m < 0\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 1,
          bahas: [
            'Uji (1) saja: m² = 16 → m = 4 atau m = −4, jadi (1) tidak cukup.',
            'Uji (2) saja: |m| = 4 memberi m = 4 atau m = −4, lalu syarat m < 0 memilih m = −4. Tunggal, jadi (2) cukup.',
            'Karena hanya (2) yang cukup, pilihan yang benar adalah B.'
          ]
        },
        {
          id: 'tiu-kecukupan-data-12',
          level: 'sedang',
          tanya: 'Perhatikan dua pernyataan berikut untuk menjawab pertanyaan.\n**Pertanyaan:** Berapakah harga 1 buku tulis?\n(1) Harga 2 buku tulis dan 1 pulpen adalah Rp23.000.\n(2) Harga setengah lusin buku tulis adalah Rp54.000.\nPilihan yang tepat adalah ....',
          opsi: [
            '(1) saja cukup, (2) saja tidak cukup',
            '(2) saja cukup, (1) saja tidak cukup',
            'Keduanya bersama cukup, satu saja tidak cukup',
            'Masing-masing saja sudah cukup',
            'Keduanya bersama pun tidak cukup'
          ],
          kunci: 1,
          bahas: [
            'Uji (1) saja: 2b + p = 23.000 punya banyak pasangan, misalnya b = 9.000 dengan p = 5.000 atau b = 8.000 dengan p = 7.000. Jadi (1) tidak cukup.',
            'Uji (2) saja: setengah lusin sama dengan 6 buku, sehingga 6b = 54.000 → b = 9.000. Tunggal, jadi (2) cukup.',
            'Karena hanya (2) yang cukup, pilihan yang benar adalah B.'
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
        },
        {
          id: 'tiu-soal-cerita-11',
          level: 'sedang',
          tanya: 'Sebuah proyek dapat diselesaikan Rina sendirian dalam 6 hari, Sari sendirian dalam 12 hari, dan Tono sendirian dalam 24 hari. Jika mereka bertiga bekerja bersama sejak awal, proyek itu selesai dalam ...',
          opsi: ['4 hari', '24/5 hari', '21/4 hari', '24/7 hari', '10/3 hari'],
          kunci: 3,
          bahas: [
            'Kecepatan kerja per hari: Rina 1/6, Sari 1/12, Tono 1/24.',
            'Bersama: 1/6 + 1/12 + 1/24 = 4/24 + 2/24 + 1/24 = 7/24 pekerjaan per hari.',
            'Waktu = 1 ÷ (7/24) = 24/7 hari ≈ 3,43 hari.',
            'Pengecoh 4 hari muncul jika Tono tidak diikutsertakan (1/6 + 1/12 = 1/4), sedangkan 24/5 dan 21/4 berasal dari penjumlahan pecahan yang salah.',
            'Cek: dalam 24/7 hari, Rina menyelesaikan 4/7, Sari 2/7, dan Tono 1/7; totalnya 7/7 = 1 pekerjaan.'
          ],
          trik: 'Ambil KPK 6, 12, 24, yaitu 24 unit pekerjaan; kecepatan mereka 4, 2, dan 1 unit per hari.'
        },
        {
          id: 'tiu-soal-cerita-12',
          level: 'mudah',
          tanya: 'Sebuah sepeda motor menempuh jarak 18 km dalam waktu 12 menit. Kecepatan rata-rata sepeda motor itu adalah ...',
          opsi: ['72 km/jam', '80 km/jam', '90 km/jam', '96 km/jam', '108 km/jam'],
          kunci: 2,
          bahas: [
            'Ubah waktu ke jam: 12 menit = 12/60 jam = 1/5 jam.',
            'Kecepatan = jarak ÷ waktu = 18 ÷ (1/5) = 90 km/jam.',
            'Pengecoh 72 km/jam muncul jika 12 menit dianggap 1/4 jam, sedangkan 108 km/jam muncul jika dikalikan 6, bukan 5.'
          ],
          trik: 'Menit ke jam: bagi 60. Jarak 18 km dalam 12 menit berarti 6 km per 4 menit = 90 km per 60 menit.'
        },
        {
          id: 'tiu-soal-cerita-13',
          level: 'sedang',
          tanya: 'Rian bersepeda dengan kecepatan 50 km/jam dan melewati sebuah halte pukul 07.00. Pukul 09.00, Dito berangkat dari halte yang sama menyusuri jalan yang sama dengan kecepatan 70 km/jam. Dito menyusul Rian pukul ...',
          opsi: ['13.30', '14.00', '14.15', '14.30', '15.00'],
          kunci: 1,
          bahas: [
            'Saat Dito berangkat pukul 09.00, Rian sudah menempuh 2 jam × 50 km/jam = 100 km.',
            'Karena bergerak searah, selisih kecepatan = 70 − 50 = 20 km/jam.',
            'Waktu menyusul = 100 ÷ 20 = 5 jam setelah pukul 09.00, yaitu pukul 14.00.',
            'Cek: Rian bersepeda 7 jam × 50 = 350 km; Dito 5 jam × 70 = 350 km.',
            'Pengecoh 13.30 muncul jika jarak awal keliru dihitung 90 km (selisih waktu 1,8 jam), dan 15.00 jika jarak awal keliru 120 km.'
          ],
          trik: 'Saat menyusul, jarak tempuh keduanya sama: 50t = 70(t − 2), dengan t diukur dari pukul 07.00.'
        },
        {
          id: 'tiu-soal-cerita-14',
          level: 'mudah',
          tanya: 'Seorang apoteker mencampur 60 mL larutan alkohol berkadar 25% dengan 40 mL larutan alkohol berkadar 50%. Kadar alkohol dalam campuran tersebut adalah ...',
          opsi: ['30%', '32,5%', '35%', '37,5%', '40%'],
          kunci: 2,
          bahas: [
            'Alkohol pada larutan pertama: 25% × 60 = 15 mL.',
            'Alkohol pada larutan kedua: 50% × 40 = 20 mL.',
            'Total alkohol 15 + 20 = 35 mL dalam total volume 60 + 40 = 100 mL.',
            'Kadar campuran = 35 ÷ 100 × 100% = 35%.',
            'Pengecoh 37,5% adalah rata-rata biasa kedua kadar, sedangkan 40% muncul jika volume kedua larutan tertukar (60 mL untuk kadar 50% dan 40 mL untuk kadar 25%).'
          ],
          trik: 'Kadar campuran selalu di antara 25% dan 50% dan lebih dekat ke 25% karena volume larutan pertama lebih banyak.'
        },
        {
          id: 'tiu-soal-cerita-15',
          level: 'sedang',
          tanya: 'Seorang pedagang membeli 40 kotak kue dengan harga Rp8.000 per kotak. Sebanyak 36 kotak terjual habis dengan harga Rp12.000 per kotak, sedangkan 4 kotak rusak tidak terjual. Persentase keuntungan pedagang itu adalah ...',
          opsi: ['25%', '28%', '30%', '32%', '35%'],
          kunci: 4,
          bahas: [
            'Modal = 40 × 8.000 = Rp320.000.',
            'Penjualan = 36 × 12.000 = Rp432.000.',
            'Untung = 432.000 − 320.000 = Rp112.000.',
            'Persen untung = 112.000 ÷ 320.000 × 100% = 35% (dihitung dari modal).',
            'Persen untung selalu dihitung dari modal Rp320.000, bukan dari harga jual; opsi lain tidak sama dengan 112.000 ÷ 320.000 × 100%.'
          ],
          trik: 'Keuntungan 4 kotak rusak harus tetap dihitung sebagai bagian modal, bukan diabaikan.'
        },
        {
          id: 'tiu-soal-cerita-16',
          level: 'sedang',
          tanya: 'Enam tahun lalu, umur seorang ayah tiga kali umur anaknya. Jika jumlah umur ayah dan anak sekarang 56 tahun, umur anak sekarang adalah ...',
          opsi: ['14 tahun', '15 tahun', '16 tahun', '17 tahun', '18 tahun'],
          kunci: 3,
          bahas: [
            'Misalkan umur anak sekarang a dan umur ayah sekarang y, dengan y = 56 − a.',
            'Enam tahun lalu: y − 6 = 3(a − 6), sehingga y = 3a − 12.',
            'Samakan: 56 − a = 3a − 12 → 68 = 4a → a = 17.',
            'Umur ayah 39 tahun dan anak 17 tahun. Enam tahun lalu 33 dan 11, dan 33 = 3 × 11.',
            'Pengecoh 14, 15, 16, dan 18 tidak memenuhi syarat tiga kali lipat enam tahun lalu.'
          ],
          trik: 'Selalu kurangi kedua umur dengan 6; jangan hanya mengurangi umur anak.'
        },
        {
          id: 'tiu-soal-cerita-17',
          level: 'sulit',
          tanya: 'Sebuah kotak berisi 5 bola merah dan 7 bola biru. Dua bola diambil sekaligus secara acak. Peluang kedua bola yang terambil berwarna merah adalah ...',
          opsi: ['5/66', '5/22', '10/33', '5/12', '5/33'],
          kunci: 4,
          bahas: [
            'Banyak cara memilih 2 bola dari 12 bola: C(12, 2) = 12 × 11 ÷ 2 = 66.',
            'Banyak cara memilih 2 bola merah dari 5 bola merah: C(5, 2) = 5 × 4 ÷ 2 = 10.',
            'Peluang = 10/66 = 5/33.',
            'Pengecoh 5/66 muncul jika pembilang keliru memakai 5, 5/12 adalah peluang satu bola merah pada pengambilan pertama, dan 10/33 muncul jika pembilang 10/66 dikali 2.'
          ],
          trik: 'Pengambilan sekaligus memakai kombinasi (urutan tidak penting), bukan permutasi.'
        },
        {
          id: 'tiu-soal-cerita-18',
          level: 'sulit',
          tanya: 'Sebuah bak dapat diisi penuh oleh pipa A dalam 12 menit atau oleh pipa B dalam 20 menit. Pipa C yang berada di dasar bak dapat mengosongkan bak penuh dalam 30 menit. Jika bak kosong dan ketiga pipa dibuka bersamaan, bak akan penuh dalam ...',
          opsi: ['10 menit', '12 menit', '15 menit', '18 menit', '20 menit'],
          kunci: 0,
          bahas: [
            'Kecepatan pipa A = 1/12 bak per menit, pipa B = 1/20 bak per menit, dan pipa C menguras 1/30 bak per menit.',
            'Laju bersih = 1/12 + 1/20 − 1/30 = 5/60 + 3/60 − 2/60 = 6/60 = 1/10 bak per menit.',
            'Waktu mengisi penuh = 1 ÷ (1/10) = 10 menit.',
            'Pengecoh 12 menit adalah waktu pipa A saja; jika laju C keliru ditambahkan hasilnya 6 menit, jadi tanda laju pipa penguras harus dikurangkan.'
          ],
          trik: 'Pipa penguras selalu berbanding terbalik: tanda lajunya dikurangkan.'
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
        },
        {
          id: 'tiu-figural-08',
          level: 'mudah',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><g transform="rotate(0 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(80 0)"><g transform="rotate(45 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(160 0)"><g transform="rotate(90 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(270 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(135 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(45 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' }
          ],
          kunci: 3,
          bahas: [
            'Bendera pada tiang berputar 45° searah jarum jam setiap langkah: 0° → 45° → 90°.',
            'Langkah berikutnya adalah 90° + 45° = 135° searah jarum jam, sehingga tiang miring diagonal kiri atas–kanan bawah dengan ujung bendera di kanan bawah.',
            'Opsi D (bendera diputar 135°) memenuhi aturan. Pengecoh: A (bendera diputar 90°): sama dengan gambar ketiga (tidak melanjutkan deret). B (bendera diputar 180°): terlalu jauh 45°, seharusnya 135°. C (bendera diputar 270°): bukan 135°; tiang menjadi mendatar dengan ujung atas mengarah ke kiri. E (bendera diputar 45°): mundur satu langkah, sama dengan gambar kedua.'
          ],
          trik: 'Perhatikan arah tiang dan bendera: keduanya berputar bersama 45° searah jarum jam tiap langkah.'
        },
        {
          id: 'tiu-figural-09',
          level: 'mudah',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><rect x="8" y="8" width="48" height="48"/></g><g transform="translate(80 0)"><polygon points="32.0,8.0 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></g><g transform="translate(160 0)"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 47.4,13.6 55.6,27.8 52.8,44.0 40.2,54.6 23.8,54.6 11.2,44.0 8.4,27.8 16.6,13.6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 50.8,17.0 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17.0"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 49.0,15.0 56.0,32.0 49.0,49.0 32.0,56.0 15.0,49.0 8.0,32.0 15.0,15.0"/></svg>' }
          ],
          kunci: 2,
          bahas: [
            'Hitung sisi tiap gambar: persegi 4 sisi, segi lima 5 sisi, segi enam 6 sisi. Jumlah sisi bertambah 1.',
            'Gambar berikutnya harus bersisi 6 + 1 = 7, yaitu segi tujuh.',
            'Opsi C (segi tujuh) memenuhi aturan. Pengecoh: A (segi sembilan): terlalu banyak dua sisi (9). B (segi lima): mundur ke 5 sisi, sama dengan gambar kedua. D (segi enam): sama dengan gambar ketiga (mengulang 6 sisi). E (segi delapan): terlalu banyak satu sisi (8).'
          ],
          trik: 'Tandai satu titik sudut sebagai awal hitungan agar sisi tidak terhitung dua kali.'
        },
        {
          id: 'tiu-figural-10',
          level: 'mudah',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><circle cx="32" cy="32" r="24"/><circle cx="32.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></g><g transform="translate(80 0)"><circle cx="32" cy="32" r="24"/><circle cx="28.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="36.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></g><g transform="translate(160 0)"><circle cx="32" cy="32" r="24"/><circle cx="24.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="32.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="40.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="24.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="32.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="40.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="16.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="24.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="32.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="40.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="48.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="20.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="28.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="36.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="44.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="28.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="36.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="12.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="20.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="28.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="36.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="44.0" cy="32" r="3.2" fill="currentColor" stroke="none"/><circle cx="52.0" cy="32" r="3.2" fill="currentColor" stroke="none"/></svg>' }
          ],
          kunci: 2,
          bahas: [
            'Hitung titik hitam di dalam lingkaran: 1 → 2 → 3. Setiap langkah bertambah 1 titik.',
            'Gambar berikutnya memuat 3 + 1 = 4 titik.',
            'Opsi C (4 titik) memenuhi aturan. Pengecoh: A (3 titik): sama dengan gambar ketiga (tidak bertambah). B (5 titik): terlalu banyak satu titik dari 4. D (2 titik): mundur ke 2 titik, sama dengan gambar kedua. E (6 titik): terlalu banyak dua titik dari 4.'
          ],
          trik: 'Baris titik makin panjang; fokus pada jumlah, bukan jarak antartitik.'
        },
        {
          id: 'tiu-figural-11',
          level: 'sedang',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><rect x="8" y="8" width="48" height="48"/><polygon points="20,15 25,20 20,25 15,20" fill="currentColor" stroke="none"/></g><g transform="translate(80 0)"><rect x="8" y="8" width="48" height="48"/><polygon points="44,15 49,20 44,25 39,20" fill="currentColor" stroke="none"/></g><g transform="translate(160 0)"><rect x="8" y="8" width="48" height="48"/><polygon points="44,39 49,44 44,49 39,44" fill="currentColor" stroke="none"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="20,39 25,44 20,49 15,44" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="44,15 49,20 44,25 39,20" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="20,15 25,20 20,25 15,20" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><circle cx="20" cy="44" r="5" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="44,39 49,44 44,49 39,44" fill="currentColor" stroke="none"/></svg>' }
          ],
          kunci: 0,
          bahas: [
            'Penanda berpindah dari satu sudut ke sudut berikutnya searah jarum jam: kiri atas → kanan atas → kanan bawah → kiri bawah.',
            'Bentuk penanda tetap belah ketupat hitam, sehingga jawabannya adalah belah ketupat di sudut kiri bawah.',
            'Opsi A (penanda di sudut kiri bawah) memenuhi aturan. Pengecoh: B (penanda di sudut kanan atas): mundur satu langkah, sama dengan gambar kedua. C (penanda di sudut kiri atas): melompati sudut kiri bawah dan kembali ke posisi gambar pertama. D (lingkaran di sudut kiri bawah): posisi sudah benar tetapi bentuk penanda berubah dari belah ketupat menjadi lingkaran. E (penanda di sudut kanan bawah): sama dengan gambar ketiga (tidak berpindah).'
          ]
        },
        {
          id: 'tiu-figural-12',
          level: 'sedang',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0" fill="currentColor"/><circle cx="32" cy="34" r="8"/><rect x="44" y="26" width="16" height="16" fill="currentColor"/></g><g transform="translate(80 0)"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0"/><circle cx="32" cy="34" r="8" fill="currentColor"/><rect x="44" y="26" width="16" height="16"/></g><g transform="translate(160 0)"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0" fill="currentColor"/><circle cx="32" cy="34" r="8"/><rect x="44" y="26" width="16" height="16" fill="currentColor"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0" fill="currentColor"/><circle cx="32" cy="34" r="8"/><rect x="44" y="26" width="16" height="16" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0"/><circle cx="32" cy="34" r="8" fill="currentColor"/><rect x="44" y="26" width="16" height="16"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0" fill="currentColor"/><circle cx="32" cy="34" r="8" fill="currentColor"/><rect x="44" y="26" width="16" height="16" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0"/><circle cx="32" cy="34" r="8"/><rect x="44" y="26" width="16" height="16"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.0 18.9,38.0 5.1,38.0" fill="currentColor"/><circle cx="32" cy="34" r="8"/><rect x="44" y="26" width="16" height="16"/></svg>' }
          ],
          kunci: 1,
          bahas: [
            'Arsiran berselang-seling: gambar ke-1 dan ke-3 berpola segitiga dan persegi terisi, lingkaran kosong.',
            'Gambar ke-2 berpola hanya lingkaran yang terisi, sehingga gambar ke-4 (selang-seling genap) juga hanya lingkaran terisi.',
            'Opsi B (hanya lingkaran terisi) memenuhi aturan. Pengecoh: A (segitiga dan persegi terisi): sama dengan gambar pertama dan ketiga (pola ganjil). C (ketiga bentuk terisi): semua terisi, tidak sesuai pola bergantian. D (ketiga bentuk kosong): semua kosong, tidak sesuai pola bergantian. E (hanya segitiga terisi): hanya satu bentuk terisi dan bukan lingkaran.'
          ]
        },
        {
          id: 'tiu-figural-13',
          level: 'sulit',
          tanya: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 304 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><rect x="8" y="8" width="48" height="48"/><circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/></g><g transform="translate(80 0)"><polygon points="32.0,8.0 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/><circle cx="32" cy="32" r="5"/></g><g transform="translate(160 0)"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/><circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/></g><g transform="translate(240 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 49.0,15.0 56.0,32.0 49.0,49.0 32.0,56.0 15.0,49.0 8.0,32.0 15.0,15.0"/><circle cx="32" cy="32" r="5"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/><circle cx="32" cy="32" r="5"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 50.8,17.0 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17.0"/><circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 50.8,17.0 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17.0"/><circle cx="32" cy="32" r="5"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/><circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/></svg>' }
          ],
          kunci: 3,
          bahas: [
            'Aturan bentuk luar: sisi poligon 4 → 5 → 6, bertambah 1 tiap langkah, jadi berikutnya segi tujuh (7 sisi).',
            'Aturan isi: lingkaran di tengah bergantian hitam → putih → hitam, jadi berikutnya putih (hanya garis lingkarannya).',
            'Gabungan keduanya: segi tujuh dengan lingkaran putih di tengah.',
            'Opsi D (segi tujuh dengan lingkaran putih) memenuhi aturan. Pengecoh: A (segi delapan dengan lingkaran putih): isi benar, tetapi sisi melompati 7 (terlalu banyak satu). B (segi enam dengan lingkaran putih): isi benar, tetapi sisi mengulang 6 seperti gambar ketiga. C (segi tujuh dengan lingkaran hitam): jumlah sisi benar, tetapi isi lingkaran salah (seharusnya putih). E (segi enam dengan lingkaran hitam): sisi maupun isi salah (mengulang gambar ketiga).'
          ]
        },
        {
          id: 'tiu-figural-14',
          level: 'mudah',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><path d="M18 54V10"/><polygon points="18,12 46,22 18,32" fill="currentColor"/><circle cx="38" cy="46" r="4" fill="currentColor" stroke="none"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><g transform="matrix(1 0 0 -1 0 64)"><path d="M18 54V10"/><polygon points="18,12 46,22 18,32" fill="currentColor"/><circle cx="38" cy="46" r="4" fill="currentColor" stroke="none"/></g></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(-1 0 0 1 64 0)"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(1 0 0 -1 0 64)"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 32 32)"><path d="M16 54V10H46M16 28H38"/><circle cx="42" cy="42" r="5" fill="currentColor" stroke="none"/></g></svg>' }
          ],
          kunci: 3,
          bahas: [
            'Perhatikan gambar pertama ke gambar kedua: tiang tetap di kiri, tetapi bendera yang semula di atas pindah ke bawah dan titik yang semula di bawah pindah ke atas. Ini pencerminan atas-bawah (vertikal): kiri-kanan tetap, atas-bawah bertukar.',
            'Terapkan pada gambar ketiga: huruf F yang semula lengan atasnya panjang sekarang lengan bawahnya yang panjang, dan titik di kanan bawah pindah ke kanan atas.',
            'Opsi D (huruf F terbalik atas-bawah, titik di kanan atas) memenuhi aturan. Pengecoh: A (huruf F menghadap kiri, titik di kiri bawah): itu cermin kiri-kanan (kiri-kanan tertukar), bukan cermin atas-bawah. B (huruf F menghadap kiri, titik di kiri atas): itu rotasi 180°; posisi kiri-kanan ikut berubah. C (huruf F, titik di kanan bawah): tidak berubah dari gambar ketiga. E (huruf F terputar 90°): rotasi mengubah arah garis, bukan pencerminan.'
          ],
          trik: 'Pada cermin atas-bawah, benda di kiri tetap di kiri.'
        },
        {
          id: 'tiu-figural-15',
          level: 'sedang',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><path d="M16 48V16H44M16 32H34"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><g transform="rotate(90 32 32)"><path d="M16 48V16H44M16 32H34"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(45 32 32)"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(270 32 32)"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 32 32)"><polygon points="32,8 54,50 10,50"/><circle cx="32" cy="41" r="3" fill="currentColor" stroke="none"/></g></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Gambar pertama adalah bentuk seperti huruf F: batang tegak di kiri dengan lengan ke kanan. Pada gambar kedua bentuk itu diputar 90° searah jarum jam: batang menjadi mendatar di atas dan lengan mengarah ke bawah.',
            'Terapkan pada gambar ketiga: segitiga yang semula menghadap ke atas diputar 90° searah jarum jam sehingga menghadap ke kanan; titik yang semula dekat alas (bawah) berpindah ke sisi kiri segitiga.',
            'Opsi E (segitiga menghadap kanan, titik di kiri) memenuhi aturan. Pengecoh: A (segitiga miring ke kanan atas): hanya diputar 45°, bukan 90°. B (segitiga menghadap kiri, titik di kanan): ini rotasi 90° berlawanan arah jarum jam (270° searah). C (segitiga menghadap atas, titik di bawah): gambar tidak berubah. D (segitiga menghadap bawah, titik di atas): ini rotasi 180°, terlalu jauh.'
          ]
        },
        {
          id: 'tiu-figural-16',
          level: 'sedang',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><circle cx="32" cy="32" r="24"/><polygon points="32.0,20.0 44.1,41.0 19.9,41.0" fill="currentColor"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><circle cx="32" cy="32" r="24"/><polygon points="32.0,20.0 44.1,41.0 19.9,41.0"/></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><rect x="8" y="8" width="48" height="48"/><polygon points="32,14 50,32 32,50 14,32"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="32,14 50,32 32,50 14,32" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><polygon points="32.0,20.0 44.1,41.0 19.9,41.0" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="32,24 42,42 22,42" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="32,14 50,32 32,50 14,32"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/><polygon points="32,24 42,42 22,42"/></svg>' }
          ],
          kunci: 0,
          bahas: [
            'Dari gambar pertama ke gambar kedua, bentuk luar (lingkaran) dan bentuk dalam (segitiga) tidak berubah. Yang berubah hanya isinya: segitiga hitam menjadi segitiga kosong (tidak diarsir).',
            'Gambar ketiga adalah persegi berisi belah ketupat kosong. Dengan menukar isi, belah ketupat menjadi terisi hitam sedangkan persegi tetap sebagai garis luarnya.',
            'Opsi A (persegi dengan belah ketupat hitam) memenuhi aturan. Pengecoh: B (lingkaran dengan segitiga hitam): bentuk luar dan dalam salah, sama dengan gambar pertama. C (persegi dengan segitiga hitam): bentuk dalam salah (segitiga, bukan belah ketupat). D (persegi dengan belah ketupat kosong): tidak berubah dari gambar ketiga. E (persegi dengan segitiga kosong): bentuk dalam salah dan isinya tetap kosong.'
          ]
        },
        {
          id: 'tiu-figural-17',
          level: 'mudah',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><circle cx="32" cy="32" r="12"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><rect x="20.0" y="20.0" width="24" height="24"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8.0" y="8.0" width="48" height="48"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8.0" y="8.0" width="48" height="48"/><circle cx="32" cy="32" r="8" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="20.0" y="20.0" width="24" height="24"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8.0" y="8.0" width="48" height="48"/></svg>' }
          ],
          kunci: 1,
          bahas: [
            'Gambar pertama memiliki lingkaran kecil (r = 12) dan titik hitam kecil (r = 4). Gambar kedua memiliki lingkaran besar (r = 24, dua kali lipat) dengan titik hitam yang tetap kecil (r = 4). Aturannya: ukuran bentuk luar diperbesar, titik tengah tidak berubah.',
            'Gambar ketiga adalah persegi kecil 24 × 24 dengan titik r = 4. Hasilnya persegi besar 48 × 48 (dua kali lipat) dengan titik r = 4 di tengah.',
            'Opsi B (persegi besar dengan titik kecil) memenuhi aturan. Pengecoh: A (lingkaran besar dengan titik kecil): bentuk luar berubah menjadi lingkaran (seharusnya tetap persegi). C (persegi besar dengan titik besar): titik ikut membesar, padahal pada contoh titik tetap. D (persegi kecil dengan titik kecil): ukuran tidak berubah dari gambar ketiga. E (persegi besar tanpa titik): titik di tengah hilang, padahal pada contoh tetap ada.'
          ]
        },
        {
          id: 'tiu-figural-18',
          level: 'sedang',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><polygon points="32.0,8.0 52.8,44.0 11.2,44.0"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><rect x="8" y="8" width="48" height="48"/></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><polygon points="32.0,8.0 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 49.0,15.0 56.0,32.0 49.0,49.0 32.0,56.0 15.0,49.0 8.0,32.0 15.0,15.0"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 50.8,17.0 55.4,37.3 42.4,53.6 21.6,53.6 8.6,37.3 13.2,17.0"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 54.8,24.6 46.1,51.4 17.9,51.4 9.2,24.6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="48" height="48"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,20.0 52.8,44.0 32.0,56.0 11.2,44.0 11.2,20.0"/></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Gambar pertama (segitiga, 3 sisi) berubah menjadi gambar kedua (persegi, 4 sisi): jumlah sisi bertambah 1, tanpa perubahan lain.',
            'Gambar ketiga adalah segi lima (5 sisi). Dengan menambah 1 sisi, hasilnya segi enam (6 sisi).',
            'Opsi E (segi enam) memenuhi aturan. Pengecoh: A (segi delapan): menambah 3 sisi, bukan 1. B (segi tujuh): menambah 2 sisi, bukan 1. C (segi lima): sama dengan gambar ketiga (tidak ditambah). D (persegi): mengulang gambar kedua (4 sisi) dan bentuknya bukan kelanjutan segi lima.'
          ],
          trik: 'Hitung sisi secara berurutan: 3 → 4, maka 5 → 6.'
        },
        {
          id: 'tiu-figural-19',
          level: 'sulit',
          tanya: 'Gambar pertama berhubungan dengan gambar kedua. Dengan hubungan yang sama, gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 344 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g><path d="M16 12V48H44"/><rect x="26" y="14" width="14" height="14" fill="currentColor"/><circle cx="47" cy="20" r="6" fill="currentColor"/></g><text x="74" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(84 0)"><g transform="matrix(-1 0 0 1 64 0)"><path d="M16 12V48H44"/><rect x="26" y="14" width="14" height="14"/><circle cx="47" cy="20" r="6"/></g></g><text x="172" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">=</text><g transform="translate(196 0)"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14" fill="currentColor"/><circle cx="22" cy="50" r="5" fill="currentColor"/></g><text x="270" y="42" text-anchor="middle" font-size="28" font-family="sans-serif" fill="currentColor" stroke="none">:</text><g transform="translate(280 0)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14"/><circle cx="22" cy="50" r="5"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14"/><circle cx="22" cy="50" r="5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(1 0 0 -1 0 64)"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14"/><circle cx="22" cy="50" r="5"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(-1 0 0 1 64 0)"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14" fill="currentColor"/><circle cx="22" cy="50" r="5" fill="currentColor"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="matrix(-1 0 0 1 64 0)"><path d="M12 32H50M38 20L50 32L38 44"/><rect x="12" y="12" width="14" height="14"/><circle cx="22" cy="50" r="5"/></g></svg>' }
          ],
          kunci: 4,
          bahas: [
            'Bandingkan gambar pertama dan kedua. Garis L dan bidang di dalamnya tercermin kiri-kanan (sisi kiri dan kanan bertukar), dan bidang yang semula terisi hitam menjadi kosong (hanya garis). Jadi ada dua aturan sekaligus: cermin kiri-kanan dan tukar isi terisi ↔ kosong.',
            'Gambar ketiga adalah panah ke kanan dengan persegi dan lingkaran terisi. Cermin kiri-kanan membuat panah mengarah ke kiri dan memindahkan persegi ke kanan atas serta lingkaran ke kanan bawah; tukar isi membuat persegi dan lingkaran menjadi kosong.',
            'Opsi E (panah ke kiri, persegi dan lingkaran kosong) memenuhi aturan. Pengecoh: A (panah ke kanan, persegi dan lingkaran kosong): hanya arsiran ditukar; arah panah tidak dicerminkan. B (panah ke kiri, persegi dan lingkaran kosong di posisi tertukar): rotasi 180° membalik atas-bawah juga, sehingga posisi bidang tertukar. C (panah ke kanan, bidang kosong di posisi atas-bawah tertukar): cermin atas-bawah tidak membalik arah panah. D (panah ke kiri, persegi dan lingkaran terisi): hanya dicerminkan; arsirannya tidak ditukar.'
          ]
        },
        {
          id: 'tiu-figural-20',
          level: 'mudah',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><circle cx="32" cy="32" r="6"/></g><g transform="translate(88 8)"><circle cx="23" cy="32" r="6"/><circle cx="41" cy="32" r="6"/></g><g transform="translate(168 8)"><circle cx="15" cy="32" r="6"/><circle cx="32" cy="32" r="6"/><circle cx="49" cy="32" r="6"/></g><g transform="translate(8 88)"><rect x="26.0" y="26" width="12" height="12"/></g><g transform="translate(88 88)"><rect x="17.0" y="26" width="12" height="12"/><rect x="35.0" y="26" width="12" height="12"/></g><g transform="translate(168 88)"><rect x="9.0" y="26" width="12" height="12"/><rect x="26.0" y="26" width="12" height="12"/><rect x="43.0" y="26" width="12" height="12"/></g><g transform="translate(8 168)"><polygon points="32.0,26.2 37.9,36.4 26.1,36.4"/></g><g transform="translate(88 168)"><polygon points="23.0,26.2 28.9,36.4 17.1,36.4"/><polygon points="41.0,26.2 46.9,36.4 35.1,36.4"/></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="9.0" y="26" width="12" height="12"/><rect x="26.0" y="26" width="12" height="12"/><rect x="43.0" y="26" width="12" height="12"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="15.0,26.2 20.9,36.4 9.1,36.4"/><polygon points="32.0,26.2 37.9,36.4 26.1,36.4"/><polygon points="49.0,26.2 54.9,36.4 43.1,36.4"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="32" r="6"/><circle cx="32" cy="32" r="6"/><circle cx="49" cy="32" r="6"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12.0,26.2 17.9,36.4 6.1,36.4"/><polygon points="25.3,26.2 31.2,36.4 19.4,36.4"/><polygon points="38.7,26.2 44.6,36.4 32.8,36.4"/><polygon points="52.0,26.2 57.9,36.4 46.1,36.4"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="23.0,26.2 28.9,36.4 17.1,36.4"/><polygon points="41.0,26.2 46.9,36.4 35.1,36.4"/></svg>' }
          ],
          kunci: 1,
          bahas: [
            'Perhatikan baris: baris 1 berisi lingkaran, baris 2 berisi persegi, baris 3 berisi segitiga. Jadi baris menentukan bentuk.',
            'Perhatikan kolom: kolom 1 memuat 1 bentuk, kolom 2 memuat 2 bentuk, kolom 3 memuat 3 bentuk. Jadi kolom menentukan jumlah.',
            'Sel kanan bawah berada di baris 3 (segitiga) dan kolom 3 (3 bentuk), sehingga isinya 3 segitiga.',
            'Opsi B (3 segitiga) memenuhi aturan. Pengecoh: A (3 persegi): bentuk salah; baris 3 berisi segitiga, bukan persegi. C (3 lingkaran): bentuk salah; baris 3 berisi segitiga, bukan lingkaran. D (4 segitiga): lebih satu; kolom 3 seharusnya 3 bentuk. E (2 segitiga): kurang satu; kolom 3 seharusnya 3 bentuk.'
          ]
        },
        {
          id: 'tiu-figural-21',
          level: 'sedang',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><g transform="rotate(0 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(88 8)"><g transform="rotate(45 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(168 8)"><g transform="rotate(90 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(8 88)"><g transform="rotate(90 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(88 88)"><g transform="rotate(135 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(168 88)"><g transform="rotate(180 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(8 168)"><g transform="rotate(180 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(88 168)"><g transform="rotate(225 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(315 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(270 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(0 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(225 32 32)"><path d="M16 46V18H44"/><circle cx="44" cy="44" r="5" fill="currentColor" stroke="none"/></g></svg>' }
          ],
          kunci: 2,
          bahas: [
            'Menurut kolom (kiri ke kanan), bentuk diputar 45° searah jarum jam tiap sel: baris 1 = 0°, 45°, 90°; baris 2 = 90°, 135°, 180°.',
            'Menurut baris (atas ke bawah), bentuk diputar 90° searah jarum jam tiap sel: kolom 3 = 90°, 180°, 270°; baris 3 = 180°, 225°, 270°.',
            'Dari sel kiri (225°) ditambah 45° ke kanan, atau dari sel atas (180°) ditambah 90° ke bawah, hasilnya rotasi 270° searah jarum jam.',
            'Opsi C (bentuk diputar 270°) memenuhi aturan. Pengecoh: A (bentuk diputar 180°): sama dengan sel paling kiri baris ketiga. B (bentuk diputar 315°): menambah 90° dari sel kiri (seharusnya 45°). D (bentuk diputar 0°): sama dengan sel pojok kiri atas. E (bentuk diputar 225°): sama dengan sel di sebelah kiri (tidak bertambah).'
          ]
        },
        {
          id: 'tiu-figural-22',
          level: 'sedang',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><circle cx="32" cy="32" r="22" fill="currentColor"/></g><g transform="translate(88 8)"><circle cx="32" cy="32" r="22"/></g><g transform="translate(168 8)"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 1 32 54 Z" fill="currentColor" stroke="none"/></g><g transform="translate(8 88)"><circle cx="32" cy="32" r="22"/></g><g transform="translate(88 88)"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 1 32 54 Z" fill="currentColor" stroke="none"/></g><g transform="translate(168 88)"><circle cx="32" cy="32" r="22" fill="currentColor"/></g><g transform="translate(8 168)"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 1 32 54 Z" fill="currentColor" stroke="none"/></g><g transform="translate(88 168)"><circle cx="32" cy="32" r="22" fill="currentColor"/></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><path d="M32 32 L32 10 A22 22 0 0 1 54 32 Z" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 0 32 54 Z" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 1 32 54 Z" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22" fill="currentColor"/></svg>' }
          ],
          kunci: 1,
          bahas: [
            'Setiap baris dan setiap kolom memuat tepat satu lingkaran penuh, satu lingkaran setengah terisi (sisi kanan), dan satu lingkaran kosong.',
            'Baris ketiga sudah memuat setengah (kolom 1) dan penuh (kolom 2), jadi sel kosong harus lingkaran kosong. Kolom ketiga juga sudah memuat setengah (baris 1) dan penuh (baris 2), yang melengkapi jenis yang sama.',
            'Opsi B (lingkaran kosong) memenuhi aturan. Pengecoh: A (lingkaran seperempat): jenis arsiran seperempat tidak muncul di matriks. C (lingkaran setengah kiri): jenis arsiran setengah kiri tidak muncul di matriks; yang dipakai adalah setengah kanan. D (lingkaran setengah kanan): arsiran setengah sudah ada di baris 3 (kolom 1) dan di kolom 3 (baris 1). E (lingkaran penuh): arsiran penuh sudah ada di baris 3 (kolom 2) dan di kolom 3 (baris 2).'
          ]
        },
        {
          id: 'tiu-figural-23',
          level: 'sulit',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><path d="M16 16L48 16M16 16L16 48"/></g><g transform="translate(88 8)"><path d="M16 16L48 16M48 16L48 48"/></g><g transform="translate(168 8)"><path d="M16 16L16 48M48 16L48 48"/></g><g transform="translate(8 88)"><path d="M16 48L48 48M16 16L48 48"/></g><g transform="translate(88 88)"><path d="M48 16L48 48M16 16L48 48"/></g><g transform="translate(168 88)"><path d="M16 48L48 48M48 16L48 48"/></g><g transform="translate(8 168)"><path d="M16 16L48 16M48 16L16 48"/></g><g transform="translate(88 168)"><path d="M16 48L48 48M48 16L16 48"/></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16L48 16"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16L48 16M16 48L48 48M48 16L16 48"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16L48 16M16 48L48 48"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16L48 16M48 16L16 48"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 48L48 48"/></svg>' }
          ],
          kunci: 2,
          bahas: [
            'Aturan tiap baris: sel ketiga adalah gabungan garis yang hanya muncul di salah satu dari dua sel pertama. Garis yang muncul di kedua sel pertama dihapus (XOR).',
            'Baris 1: sel 1 berisi garis atas + kiri, sel 2 berisi garis atas + kanan; garis atas dihapus, hasilnya garis kiri + kanan.',
            'Baris 2: sel 1 berisi garis bawah + diagonal ↘, sel 2 berisi diagonal ↘ + kanan; diagonal dihapus, hasilnya garis bawah + kanan.',
            'Baris 3: sel 1 berisi garis atas + diagonal ↙, sel 2 berisi diagonal ↙ + bawah; diagonal dihapus, hasilnya garis atas + bawah.',
            'Opsi C (garis atas dan bawah) memenuhi aturan. Pengecoh: A (garis atas saja): garis bawah hilang, padahal hanya ada di sel kedua (tidak di kedua sel). B (garis atas, bawah, dan diagonal): ini gabungan biasa (union); garis yang sama seharusnya dihapus. D (garis atas dan diagonal): hanya menyalin sel pertama baris ketiga. E (garis bawah saja): garis atas hilang, padahal hanya ada di sel pertama (tidak di kedua sel).'
          ]
        },
        {
          id: 'tiu-figural-24',
          level: 'sedang',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><circle cx="32" cy="32" r="22" fill="currentColor"/></g><g transform="translate(88 8)"><circle cx="32" cy="32" r="22"/><path d="M32 10 A22 22 0 0 0 32 54 Z" fill="currentColor" stroke="none"/></g><g transform="translate(168 8)"><circle cx="32" cy="32" r="22"/></g><g transform="translate(8 88)"><rect x="10" y="10" width="44" height="44" fill="currentColor"/></g><g transform="translate(88 88)"><rect x="10" y="10" width="44" height="44"/><rect x="10" y="10" width="22" height="44" fill="currentColor" stroke="none"/></g><g transform="translate(168 88)"><rect x="10" y="10" width="44" height="44"/></g><g transform="translate(8 168)"><polygon points="32.0,8.0 52.8,44.0 11.2,44.0" fill="currentColor"/></g><g transform="translate(88 168)"><polygon points="32.0,8.0 52.8,44.0 11.2,44.0"/><polygon points="32,8 11.2,44 32,44" fill="currentColor" stroke="none"/></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,44.0 11.2,44.0"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,44.0 11.2,44.0"/><polygon points="32,8 11.2,44 32,44" fill="currentColor" stroke="none"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="32.0,8.0 52.8,44.0 11.2,44.0" fill="currentColor"/></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="44" height="44"/></svg>' }
          ],
          kunci: 0,
          bahas: [
            'Setiap baris memakai bentuk yang sama: baris 1 lingkaran, baris 2 persegi, baris 3 segitiga.',
            'Setiap kolom memakai isi yang sama: kolom 1 penuh (hitam), kolom 2 setengah terisi (sisi kiri), kolom 3 kosong.',
            'Sel kanan bawah berada di baris 3 (segitiga) dan kolom 3 (kosong), jadi jawabannya segitiga kosong.',
            'Opsi A (segitiga kosong) memenuhi aturan. Pengecoh: B (segitiga setengah terisi): isi salah; setengah terisi adalah isi kolom 2. C (lingkaran kosong): bentuk salah; lingkaran adalah bentuk baris 1. D (segitiga penuh): isi salah; penuh adalah isi kolom 1. E (persegi kosong): bentuk salah; persegi adalah bentuk baris 2.'
          ]
        },
        {
          id: 'tiu-figural-25',
          level: 'sulit',
          tanya: 'Perhatikan matriks gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
          gambar: '<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke-width="1" stroke-dasharray="4 4" stroke-opacity="0.35"/><g transform="translate(8 8)"><g transform="rotate(0 32 32)"><path d="M12 32H50M38 20L50 32L38 44"/></g></g><g transform="translate(88 8)"><g transform="rotate(90 32 32)"><path d="M12 32H50M38 20L50 32L38 44"/></g></g><g transform="translate(168 8)"><g transform="rotate(180 32 32)"><path d="M12 32H50M38 20L50 32L38 44"/></g></g><g transform="translate(8 88)"><g transform="rotate(0 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(88 88)"><g transform="rotate(90 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(168 88)"><g transform="rotate(180 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></g><g transform="translate(8 168)"><g transform="rotate(0 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></g><g transform="translate(88 168)"><g transform="rotate(90 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></g><g transform="translate(168 168)"><rect x="4" y="4" width="56" height="56" rx="6" stroke-width="1.5" stroke-dasharray="4 4"/><text x="32" y="43" text-anchor="middle" font-size="30" font-family="sans-serif" fill="currentColor" stroke="none">?</text></g></svg>',
          opsi: [
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(180 32 32)"><path d="M32 54V12"/><polygon points="32,12 50,22 32,32" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(0 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(270 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></svg>' },
            { svg: '<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 32 32)"><path d="M16 48V16H44"/><circle cx="46" cy="46" r="4" fill="currentColor" stroke="none"/></g></svg>' }
          ],
          kunci: 0,
          bahas: [
            'Perhatikan baris: baris 1 berisi panah, baris 2 berisi bendera, baris 3 berisi bentuk L bertitik. Baris menentukan jenis bentuk.',
            'Perhatikan kolom: kolom 1 tidak diputar (0°), kolom 2 diputar 90° searah jarum jam, kolom 3 diputar 180° searah jarum jam. Kolom menentukan rotasi.',
            'Sel kanan bawah berada di baris 3 (bentuk L bertitik) dan kolom 3 (putar 180°), sehingga sudut L kini di kanan bawah dengan titik di kiri atas.',
            'Opsi A (bentuk L bertitik diputar 180°) memenuhi aturan. Pengecoh: B (bendera diputar 180°): rotasi benar, tetapi bentuknya dari baris 2 (bendera), bukan baris 3. C (bentuk L bertitik tanpa rotasi): rotasi salah; 0° adalah kolom 1. D (bentuk L bertitik diputar 270°): rotasi salah; 270° berlawanan dengan 90° dan tidak ada di matriks. E (bentuk L bertitik diputar 90°): rotasi salah; 90° adalah kolom 2.'
          ]
        }
      ]
    }
  ]
};
