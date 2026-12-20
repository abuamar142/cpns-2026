BELAJAR_TOPIK('lpdp', 'PM', [
  {
    id: 'logika-proposisi',
    judul: 'Logika Proposisi',
    ringkas: 'Silogisme, implikasi, kontraposisi, dan negasi untuk menarik simpulan yang sah.',
    materi: [
      {
        judul: 'Implikasi, konvers, invers, dan kontraposisi',
        blok: [
          { p: 'Pernyataan "Jika P maka Q" (P → Q) hanya bernilai salah ketika P benar tetapi Q salah. Dari satu implikasi kita mengenal tiga bentuk turunan.' },
          { tabel: { kolom: ['Bentuk', 'Rumus', 'Setara dengan P → Q?'], baris: [
            ['Konvers', 'Q → P', 'Tidak'],
            ['Invers', '¬P → ¬Q', 'Tidak'],
            ['Kontraposisi', '¬Q → ¬P', 'Ya']
          ] } },
          { tip: 'Kontraposisi selalu setara dengan implikasi asal. Konvers dan invers setara satu sama lain, tetapi tidak setara dengan implikasi asal.' },
          { p: 'Contoh: "Jika berkas lengkap, maka pendaftaran diproses" setara dengan "Jika pendaftaran tidak diproses, maka berkas tidak lengkap".' }
        ]
      },
      {
        judul: 'Modus ponens dan modus tollens',
        blok: [
          { p: 'Dua pola penarikan simpulan yang sah dari implikasi:' },
          { ul: ['Modus ponens: P → Q; P benar; maka Q benar.', 'Modus tollens: P → Q; Q salah; maka P salah.'] },
          { awas: 'Dua kesalahan klasik: mengingkari anteseden (P → Q; ¬P; maka ¬Q) dan membenarkan konsekuen (P → Q; Q; maka P). Keduanya tidak sah.' },
          { p: 'Contoh modus tollens: "Jika mesin dirawat, maka mesin tidak macet. Hari ini mesin macet, jadi mesin tidak dirawat."' }
        ]
      },
      {
        judul: 'Silogisme kategoris',
        blok: [
          { p: 'Silogisme menghubungkan dua premis berkategori "semua", "sebagian", atau "tidak ada". Pola yang sah misalnya: semua A adalah B; tidak ada B yang C; maka tidak ada A yang C.' },
          { p: 'Perhatikan kuantor. Dari "semua A adalah B" dan "sebagian A adalah C" dapat disimpulkan "sebagian B adalah C". Sebaliknya, dari "semua A adalah B" dan "sebagian B adalah C" tidak dapat disimpulkan "sebagian A adalah C" karena anggota C bisa saja berada di luar A.' },
          { awas: 'Jangan membalik premis "semua A adalah B" menjadi "semua B adalah A". Implikasi universal hanya berlaku satu arah.' }
        ]
      },
      {
        judul: 'Negasi dan ekuivalensi',
        blok: [
          { p: 'Ingkaran implikasi P → Q adalah P ∧ ¬Q. Ingkaran konjungsi P ∧ Q adalah ¬P ∨ ¬Q, dan ingkaran disjungsi P ∨ Q adalah ¬P ∧ ¬Q (hukum De Morgan).' },
          { p: 'Disjungsi ¬A ∨ B ekuivalen dengan implikasi A → B. Karena itu "tidak ikut rapat atau laporan ditunda" sama maknanya dengan "jika ikut rapat, laporan ditunda".' },
          { tip: 'Ubah dulu kalimat ke simbol P, Q, R sebelum mengingkari. Ingkaran implikasi tidak pernah berupa implikasi lain.' },
          { p: '"P hanya jika Q" berarti P → Q, sedangkan "P jika Q" berarti Q → P. Perhatikan letak kata "hanya".' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-pm-log-01',
        level: 'mudah',
        tanya: 'Jika hujan turun, maka jalan di depan kampus basah. Pagi ini jalan di depan kampus tidak basah. Simpulan yang paling tepat adalah ...',
        opsi: [
          'Hujan tidak turun pagi ini.',
          'Hujan turun pagi ini.',
          'Jalan di depan kampus basah karena hujan.',
          'Hujan mungkin turun, tetapi jalan tetap kering.',
          'Tidak dapat disimpulkan apa pun.'
        ],
        kunci: 0,
        bahas: [
          'Premis 1 berbentuk P → Q: jika hujan turun (P), jalan basah (Q). Premis 2 menyatakan ¬Q: jalan tidak basah.',
          'Modus tollens menyatakan dari P → Q dan ¬Q dapat ditarik ¬P. Jadi hujan tidak turun pagi ini (opsi A).',
          'Opsi B langsung bertentangan dengan premis 2; opsi C menyiratkan jalan basah; opsi D mengandaikan hujan tetap turun meski premis 2; opsi E salah karena kesimpulan dapat ditarik secara pasti.'
        ],
        trik: 'Jika akibatnya tidak terjadi, sebabnya pasti tidak terjadi (modus tollens).'
      },
      {
        id: 'lpdp-pm-log-02',
        level: 'sedang',
        tanya: 'Semua peserta SBS memakai aplikasi ExamBrowser. Tidak seorang pun pengguna ExamBrowser dapat membuka aplikasi lain selama ujian berlangsung. Simpulan yang pasti benar adalah ...',
        opsi: [
          'Semua pengguna ExamBrowser adalah peserta SBS.',
          'Sebagian peserta SBS dapat membuka aplikasi lain selama ujian.',
          'Tidak ada peserta SBS yang dapat membuka aplikasi lain selama ujian.',
          'Peserta SBS yang tidak memakai ExamBrowser dapat membuka aplikasi lain selama ujian.',
          'Semua pengguna ExamBrowser tidak mengikuti ujian SBS.'
        ],
        kunci: 2,
        bahas: [
          'Misalkan P = peserta SBS, E = pengguna ExamBrowser, M = dapat membuka aplikasi lain. Premisnya: semua P adalah E, dan tidak ada E yang M.',
          'Karena semua P termasuk E dan tidak satu pun E memiliki sifat M, maka tidak ada P yang M. Opsi C benar.',
          'Opsi A membalik premis (semua E adalah P) sehingga tidak pasti; opsi B bertentangan dengan simpulan; opsi D membicarakan kelompok di luar premis; opsi E juga membalik premis dan tidak dapat disimpulkan.'
        ]
      },
      {
        id: 'lpdp-pm-log-03',
        level: 'sedang',
        tanya: 'Jika nilai TOEFL ITP seorang pelamar minimal 500, maka berkas lamarannya lolos verifikasi bahasa. Pernyataan yang setara (kontraposisi) dengan pernyataan tersebut adalah ...',
        opsi: [
          'Jika berkas lamarannya lolos verifikasi bahasa, maka nilai TOEFL ITP pelamar minimal 500.',
          'Jika berkas lamarannya tidak lolos verifikasi bahasa, maka nilai TOEFL ITP pelamar kurang dari 500.',
          'Jika nilai TOEFL ITP pelamar kurang dari 500, maka berkas lamarannya tidak lolos verifikasi bahasa.',
          'Nilai TOEFL ITP pelamar minimal 500 dan berkas lamarannya tidak lolos verifikasi bahasa.',
          'Jika nilai TOEFL ITP pelamar kurang dari 500, maka berkas lamarannya lolos verifikasi bahasa.'
        ],
        kunci: 1,
        bahas: [
          'Pernyataan berbentuk P → Q, dengan P = nilai minimal 500 dan Q = lolos verifikasi bahasa.',
          'Kontraposisi P → Q adalah ¬Q → ¬P: jika tidak lolos verifikasi bahasa, maka nilai kurang dari 500. Itu opsi B.',
          'Opsi A adalah konvers (Q → P); opsi C adalah invers (¬P → ¬Q); keduanya tidak setara dengan P → Q. Opsi D mengingkari pernyataan, sedangkan opsi E berlawanan dengan kontraposisi.'
        ]
      },
      {
        id: 'lpdp-pm-log-04',
        level: 'sulit',
        tanya: 'Jika laporan akhir selesai tepat waktu, maka proyek mendapat bonus dan tim dipromosikan. Ingkaran dari pernyataan tersebut adalah ...',
        opsi: [
          'Laporan akhir selesai tepat waktu dan proyek tidak mendapat bonus serta tim tidak dipromosikan.',
          'Jika laporan akhir tidak selesai tepat waktu, maka proyek tidak mendapat bonus atau tim tidak dipromosikan.',
          'Laporan akhir tidak selesai tepat waktu dan proyek tidak mendapat bonus.',
          'Laporan akhir selesai tepat waktu, tetapi proyek tidak mendapat bonus atau tim tidak dipromosikan.',
          'Proyek tidak mendapat bonus atau tim tidak dipromosikan.'
        ],
        kunci: 3,
        bahas: [
          'Tulis P → (Q ∧ R), dengan P = laporan selesai tepat waktu, Q = proyek mendapat bonus, R = tim dipromosikan.',
          'Ingkaran P → S adalah P ∧ ¬S. Jadi ingkarannya: P ∧ ¬(Q ∧ R).',
          'Menurut hukum De Morgan, ¬(Q ∧ R) ≡ ¬Q ∨ ¬R, sehingga diperoleh P ∧ (¬Q ∨ ¬R): laporan selesai tepat waktu, tetapi bonus tidak didapat atau tim tidak dipromosikan (opsi D).',
          'Opsi A terlalu kuat karena menuntut kedua akibat gagal; opsi B dan C mengingkari anteseden; opsi E menghilangkan P sehingga bukan ingkaran yang utuh.'
        ]
      },
      {
        id: 'lpdp-pm-log-05',
        level: 'sedang',
        tanya: 'Pernyataan "Seorang kandidat lolos seleksi substansi hanya jika rencana kontribusinya dinilai layak" setara dengan ...',
        opsi: [
          'Jika rencana kontribusi dinilai layak, maka kandidat lolos seleksi substansi.',
          'Kandidat lolos seleksi substansi atau rencana kontribusinya dinilai layak.',
          'Jika rencana kontribusi tidak layak, maka kandidat lolos seleksi substansi.',
          'Kandidat tidak lolos seleksi substansi hanya jika rencana kontribusinya tidak layak.',
          'Jika kandidat lolos seleksi substansi, maka rencana kontribusinya dinilai layak.'
        ],
        kunci: 4,
        bahas: [
          'Ungkapan "P hanya jika Q" berarti P menuntut Q, sehingga bentuknya P → Q.',
          'Dengan P = lolos seleksi substansi dan Q = rencana kontribusi layak, pernyataan setara dengan "jika lolos substansi, maka rencana kontribusi layak" (opsi E).',
          'Opsi A adalah konvers (Q → P); opsi C salah arah; opsi D membalik syarat; opsi B adalah disjungsi yang maknanya berbeda.'
        ]
      },
      {
        id: 'lpdp-pm-log-06',
        level: 'mudah',
        tanya: 'Semua penerima beasiswa memiliki KTP Indonesia. Sebagian penerima beasiswa berasal dari luar Pulau Jawa. Simpulan yang pasti benar adalah ...',
        opsi: [
          'Semua orang yang memiliki KTP Indonesia berasal dari luar Pulau Jawa.',
          'Sebagian penerima beasiswa tidak memiliki KTP Indonesia.',
          'Sebagian orang yang memiliki KTP Indonesia berasal dari luar Pulau Jawa.',
          'Semua orang yang berasal dari luar Pulau Jawa adalah penerima beasiswa.',
          'Tidak ada penerima beasiswa yang berasal dari luar Pulau Jawa.'
        ],
        kunci: 2,
        bahas: [
          'Misalkan P = penerima beasiswa, K = memiliki KTP Indonesia, L = berasal dari luar Pulau Jawa. Premis: semua P adalah K; sebagian P adalah L.',
          'Ada anggota P yang sekaligus L. Karena semua P adalah K, anggota tadi juga K. Jadi ada orang K yang L: sebagian pemilik KTP Indonesia berasal dari luar Pulau Jawa (opsi C).',
          'Opsi A dan D membalik kuantor sehingga terlalu luas; opsi B dan E bertentangan dengan premis.'
        ]
      },
      {
        id: 'lpdp-pm-log-07',
        level: 'sulit',
        tanya: 'Pernyataan "Ali tidak mengikuti rapat atau laporan keuangan ditunda" setara dengan ...',
        opsi: [
          'Jika Ali mengikuti rapat, maka laporan keuangan ditunda.',
          'Jika Ali tidak mengikuti rapat, maka laporan keuangan ditunda.',
          'Ali mengikuti rapat dan laporan keuangan ditunda.',
          'Jika laporan keuangan ditunda, maka Ali tidak mengikuti rapat.',
          'Ali mengikuti rapat atau laporan keuangan tidak ditunda.'
        ],
        kunci: 0,
        bahas: [
          'Pernyataan berbentuk ¬A ∨ B, dengan A = Ali mengikuti rapat dan B = laporan keuangan ditunda.',
          'Ekuivalensi implikasi: ¬A ∨ B ≡ A → B. Jadi "jika Ali mengikuti rapat, maka laporan ditunda" (opsi A).',
          'Opsi B memakai ¬A sebagai anteseden sehingga berbeda; opsi C dan E adalah bentuk lain yang tidak setara; opsi D adalah konvers B → ¬A yang tidak setara dengan ¬A ∨ B.'
        ]
      }
    ]
  },
  {
    id: 'penalaran-analitis',
    judul: 'Penalaran Analitis',
    ringkas: 'Menyusun urutan, posisi, dan jadwal dari sekumpulan kondisi dengan tabel kemungkinan.',
    materi: [
      {
        judul: 'Menerjemahkan kondisi menjadi catatan',
        blok: [
          { p: 'Pada soal penalaran analitis, setiap kalimat aturan adalah satu batasan pasti. Terjemahkan menjadi notasi singkat sebelum menggambar, misalnya "Bima tepat setelah Ayu" ditulis B = A + 1 dan "Citra sebelum Dimas" ditulis C < D.' },
          { ul: ['"Tepat setelah", "tepat sebelum", dan "bersebelahan" menunjukkan selisih posisi 1.', '"Sebelum" dan "setelah" hanya menunjukkan arah, tidak harus berurutan.', '"Tidak boleh pertama/terakhir" dan "tidak berurutan" adalah larangan yang sangat membatasi.'] },
          { tip: 'Mulailah dari kondisi yang paling mengikat, misalnya posisi tetap atau pasangan yang harus berdampingan.' }
        ]
      },
      {
        judul: 'Tabel kemungkinan dan diagram posisi',
        blok: [
          { p: 'Gambar slot posisi 1 sampai n, lalu isi setiap peserta yang posisinya sudah pasti. Coret kemungkinan yang melanggar aturan. Jika tersisa sedikit kemungkinan, daftarkan semua susunan yang sah agar pertanyaan bersyarat mudah dijawab.' },
          { tabel: { kolom: ['Kemungkinan', 'Posisi 1', 'Posisi 2', 'Posisi 3'], baris: [
            ['1', 'Rani', 'Sari', 'Tono'],
            ['2', 'Rani', 'Tono', 'Sari']
          ] } },
          { p: 'Contoh: tiga peserta dengan aturan "Tono tidak pertama" dan "Rani sebelum Sari" hanya menyisakan dua susunan di atas. Dari tabel langsung terlihat Rani pasti pertama.' },
          { awas: 'Jangan berhenti pada satu susunan yang terasa cocok. Periksa apakah masih ada susunan lain yang juga memenuhi semua aturan.' }
        ]
      },
      {
        judul: 'Menjawab pertanyaan bersyarat',
        blok: [
          { p: 'Pertanyaan "jika X berada di posisi ..." menambahkan satu kondisi baru. Saring tabel kemungkinan dengan kondisi itu, lalu baca jawabannya dari susunan yang tersisa.' },
          { p: 'Jika setelah ditambah kondisi hanya tersisa satu susunan, semua posisi dapat ditentukan. Jika masih tersisa beberapa susunan, pernyataan yang benar adalah yang berlaku di semua susunan tersebut.' },
          { tip: 'Kata "pasti benar" berarti berlaku untuk seluruh susunan sah; kata "mungkin benar" cukup berlaku untuk setidaknya satu susunan.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'lpdp-pm-ana-stim-a',
        jenis: 'bacaan',
        judul: 'Jadwal presentasi lima mahasiswa',
        teks: [
          'Lima mahasiswa—Ayu, Bima, Citra, Dimas, dan Eka—masing-masing mempresentasikan proposal PKM pada satu hari kerja yang berbeda, dari Senin sampai Jumat. Aturan penjadwalan: (1) Bima presentasi tepat satu hari setelah Ayu; (2) Citra presentasi sebelum Dimas; (3) Eka tidak presentasi pada hari Senin maupun Jumat; (4) Ayu presentasi sebelum Citra.'
        ]
      },
      {
        id: 'lpdp-pm-ana-stim-b',
        jenis: 'bacaan',
        judul: 'Urutan tampil empat divisi',
        teks: [
          'Empat divisi—Alpha, Beta, Gamma, dan Delta—masing-masing menyampaikan laporan kinerja sekali dalam urutan tampil 1 sampai 4. Aturan penjadwalan: (1) Alpha tampil sebelum Beta; (2) Gamma tidak tampil pertama; (3) Delta tidak tampil terakhir; (4) Gamma dan Delta tidak tampil berurutan.'
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-pm-ana-01',
        level: 'mudah',
        tanya: 'Berdasarkan aturan penjadwalan, siapa yang pasti presentasi pada hari Senin?',
        stimulus: 'lpdp-pm-ana-stim-a',
        opsi: ['Bima', 'Ayu', 'Citra', 'Dimas', 'Eka'],
        kunci: 1,
        bahas: [
          'Eka tidak boleh Senin atau Jumat, sehingga Eka menempati Selasa, Rabu, atau Kamis.',
          'Bima tepat setelah Ayu, jadi Ayu tidak mungkin Jumat dan Bima tidak pernah Senin.',
          'Ayu juga harus sebelum Citra, sedangkan Citra sebelum Dimas. Jika Ayu bukan Senin, satu-satunya yang bisa mengisi Senin adalah Citra, tetapi Ayu harus mendahului Citra. Jadi Ayu pasti Senin (opsi B).'
        ]
      },
      {
        id: 'lpdp-pm-ana-02',
        level: 'sedang',
        tanya: 'Berdasarkan aturan penjadwalan, pernyataan yang pasti benar adalah ...',
        stimulus: 'lpdp-pm-ana-stim-a',
        opsi: [
          'Citra presentasi hari Rabu.',
          'Eka presentasi sebelum Bima.',
          'Dimas presentasi hari Kamis.',
          'Bima presentasi sebelum Citra.',
          'Ayu presentasi hari Selasa.'
        ],
        kunci: 3,
        bahas: [
          'Dari kondisi, Ayu Senin dan Bima Selasa (lihat penelusuran pada soal sebelumnya). Sisa hari Rabu, Kamis, Jumat untuk Citra, Dimas, dan Eka.',
          'Karena Citra sebelum Dimas dan Eka menempati Rabu atau Kamis, ada dua susunan: Citra–Eka–Dimas atau Eka–Citra–Dimas.',
          'Pada kedua susunan, Bima (Selasa) selalu sebelum Citra (Rabu atau Kamis), sehingga opsi D pasti benar.',
          'Opsi A salah karena Citra bisa Kamis; opsi B salah karena Eka selalu setelah Bima; opsi C salah karena Dimas selalu Jumat; opsi E salah karena Ayu Senin.'
        ]
      },
      {
        id: 'lpdp-pm-ana-03',
        level: 'sedang',
        tanya: 'Jika Citra presentasi pada hari Kamis, siapakah yang presentasi pada hari Rabu?',
        stimulus: 'lpdp-pm-ana-stim-a',
        opsi: ['Eka', 'Ayu', 'Bima', 'Dimas', 'Tidak dapat ditentukan'],
        kunci: 0,
        bahas: [
          'Citra di Kamis dan Dimas harus setelah Citra, maka Dimas di Jumat. Ayu dan Bima sudah menempati Senin dan Selasa.',
          'Hari Rabu adalah satu-satunya hari yang tersisa untuk Eka. Susunannya: Ayu, Bima, Eka, Citra, Dimas.',
          'Jadi yang presentasi Rabu adalah Eka (opsi A). Opsi E salah karena posisinya dapat ditentukan.'
        ]
      },
      {
        id: 'lpdp-pm-ana-04',
        level: 'sulit',
        tanya: 'Pasangan mahasiswa berikut yang tidak mungkin presentasi pada dua hari yang berurutan adalah ...',
        stimulus: 'lpdp-pm-ana-stim-a',
        opsi: ['Ayu dan Bima', 'Citra dan Eka', 'Ayu dan Citra', 'Eka dan Dimas', 'Bima dan Citra'],
        kunci: 2,
        bahas: [
          'Dua susunan yang mungkin: Ayu, Bima, Citra, Eka, Dimas atau Ayu, Bima, Eka, Citra, Dimas.',
          'Ayu dan Bima selalu berurutan (Senin–Selasa); Citra dan Eka selalu berurutan; Eka dan Dimas berurutan pada susunan pertama; Bima dan Citra berurutan pada susunan pertama.',
          'Ayu selalu Senin dan Citra berada di Rabu atau Kamis, sehingga jaraknya selalu minimal dua hari. Pasangan Ayu dan Citra tidak pernah berurutan (opsi C).'
        ]
      },
      {
        id: 'lpdp-pm-ana-05',
        level: 'mudah',
        tanya: 'Berdasarkan aturan penjadwalan, pernyataan yang pasti benar adalah ...',
        stimulus: 'lpdp-pm-ana-stim-b',
        opsi: [
          'Delta selalu tampil pertama.',
          'Beta selalu tampil sebelum Delta.',
          'Gamma selalu tampil terakhir.',
          'Alpha selalu tampil pertama.',
          'Alpha tampil sebelum Gamma.'
        ],
        kunci: 4,
        bahas: [
          'Daftar semua urutan yang memenuhi aturan: (1) Alpha, Delta, Beta, Gamma; (2) Delta, Alpha, Beta, Gamma; (3) Delta, Alpha, Gamma, Beta.',
          'Pada ketiga urutan, posisi Alpha selalu lebih awal daripada Gamma, sehingga opsi E pasti benar.',
          'Opsi A salah karena Delta kedua pada urutan pertama; opsi B salah karena pada urutan pertama Delta sebelum Beta; opsi C salah karena Gamma ketiga pada urutan ketiga; opsi D salah karena Alpha kedua pada urutan kedua dan ketiga.'
        ]
      },
      {
        id: 'lpdp-pm-ana-06',
        level: 'sedang',
        tanya: 'Jika Beta tampil keempat, urutan tampil dari pertama sampai keempat adalah ...',
        stimulus: 'lpdp-pm-ana-stim-b',
        opsi: [
          'Delta, Gamma, Alpha, Beta.',
          'Delta, Alpha, Gamma, Beta.',
          'Alpha, Delta, Gamma, Beta.',
          'Gamma, Alpha, Delta, Beta.',
          'Delta, Alpha, Beta, Gamma.'
        ],
        kunci: 1,
        bahas: [
          'Beta keempat dan Alpha harus sebelum Beta. Gamma tidak boleh pertama, sedangkan Delta tidak boleh terakhir, jadi Delta harus pertama.',
          'Sisa posisi kedua dan ketiga untuk Alpha dan Gamma. Kondisi Gamma dan Delta tidak berurutan membuat Gamma tidak boleh kedua (karena Delta pertama), sehingga Gamma ketiga dan Alpha kedua.',
          'Urutannya Delta, Alpha, Gamma, Beta (opsi B). Opsi A dan C melanggar larangan Gamma–Delta berurutan; opsi D melanggar larangan Gamma pertama; opsi E menempatkan Beta di posisi ketiga.'
        ]
      },
      {
        id: 'lpdp-pm-ana-07',
        level: 'sedang',
        tanya: 'Jika Gamma tampil ketiga, pernyataan yang benar adalah ...',
        stimulus: 'lpdp-pm-ana-stim-b',
        opsi: [
          'Delta tampil kedua.',
          'Alpha tampil pertama.',
          'Beta tampil sebelum Alpha.',
          'Beta tampil keempat.',
          'Delta tampil terakhir.'
        ],
        kunci: 3,
        bahas: [
          'Gamma ketiga dan Delta tidak boleh berurutan dengan Gamma, maka Delta tidak boleh kedua atau keempat. Delta juga tidak boleh terakhir, sehingga Delta pasti pertama.',
          'Alpha harus sebelum Beta dan tersisa posisi kedua dan keempat, maka Alpha kedua dan Beta keempat.',
          'Urutannya Delta, Alpha, Gamma, Beta. Pernyataan yang benar adalah Beta tampil keempat (opsi D).'
        ]
      },
      {
        id: 'lpdp-pm-ana-08',
        level: 'sulit',
        tanya: 'Berapa banyak susunan urutan tampil yang memenuhi seluruh aturan?',
        stimulus: 'lpdp-pm-ana-stim-b',
        opsi: ['1', '2', '3', '4', '5'],
        kunci: 2,
        bahas: [
          'Kalau Delta pertama, sisa Alpha, Beta, Gamma untuk posisi 2–4. Alpha harus sebelum Beta dan Gamma tidak boleh berurutan dengan Delta (tidak boleh posisi 2).',
          'Susunan yang memenuhi: Delta, Alpha, Beta, Gamma dan Delta, Alpha, Gamma, Beta. Jika Alpha pertama, Delta harus kedua (tidak boleh berurutan dengan Gamma), sehingga terbentuk Alpha, Delta, Beta, Gamma.',
          'Tidak ada susunan lain: Delta tidak boleh terakhir dan Gamma tidak boleh pertama. Total ada 3 susunan (opsi C).'
        ]
      }
    ]
  },
  {
    id: 'analisis-kasus',
    judul: 'Analisis Kasus',
    ringkas: 'Memilih keputusan terbaik dari data, anggaran, jadwal, dan kendala operasional.',
    materi: [
      {
        judul: 'Kerangka keputusan yang konsisten',
        blok: [
          { p: 'Soal analisis kasus meminta keputusan terbaik dari data dan kendala. Langkah pertama adalah memisahkan kendala wajib (harus dipenuhi) dari tujuan (yang hendak dimaksimalkan atau diminimalkan).' },
          { ol: ['Catat semua kendala wajib dan coret pilihan yang melanggarnya.', 'Hitung nilai tujuan untuk setiap pilihan yang masih layak.', 'Bandingkan nilai dan pilih yang terbaik; jangan tergiur angka paling menarik bila melanggar kendala.'] },
          { awas: 'Pilihan dengan harga termurah atau waktu tercepat belum tentu layak jika ada syarat wajib lain yang dilanggar.' }
        ]
      },
      {
        judul: 'Anggaran dan kombinasi program',
        blok: [
          { p: 'Untuk masalah anggaran dengan pilihan diskret, hitung biaya dan manfaat setiap kombinasi yang muat anggaran. Jika banyak pilihan, bandingkan manfaat per satuan biaya sebagai pemandu awal, lalu periksa kombinasinya.' },
          { p: 'Contoh: anggaran 10, program X (biaya 6, manfaat 50) dan Y (biaya 4, manfaat 35). Kombinasi X+Y berbiaya 10 dengan manfaat 85, sehingga lebih baik daripada X saja (50) atau Y saja (35).' },
          { tip: 'Jangan menjumlahkan biaya atau manfaat yang tidak diminta. Tujuan soal menentukan besaran mana yang dibandingkan.' }
        ]
      },
      {
        judul: 'Jadwal, jalur kritis, dan tenggat',
        blok: [
          { p: 'Pada proyek dengan ketergantungan, waktu selesai paling singkat ditentukan oleh jalur terpanjang dari awal ke akhir (jalur kritis). Kegiatan yang tidak saling bergantung dapat berjalan paralel, jadi durasinya tidak dijumlahkan.' },
          { p: 'Untuk pekerjaan berurutan pada satu sumber daya dengan tenggat, urutkan pekerjaan yang tenggatnya paling dekat lebih dulu, lalu periksa apakah setiap pekerjaan selesai sebelum tenggatnya.' },
          { tip: 'Buat garis waktu selesai tiap kegiatan. Kegiatan yang menunggu dua prasyarat baru boleh mulai setelah prasyarat yang paling lambat selesai.' },
          { awas: 'Kesalahan umum adalah menjumlahkan semua durasi kegiatan atau memilih pekerjaan yang paling singkat tanpa memeriksa tenggat.' }
        ]
      },
      {
        judul: 'Risiko dan biaya total',
        blok: [
          { p: 'Keputusan yang melibatkan ketidakpastian dibandingkan dengan nilai harapan: biaya tetap ditambah peluang kejadian buruk dikali kerugiannya.' },
          { p: 'Contoh: rencana P berbiaya 8 dengan peluang gagal 25% dan kerugian 4; nilai harapannya 8 + 0,25 × 4 = 9. Rencana Q berbiaya 10 dengan peluang gagal 10% dan kerugian 4; nilai harapannya 10,4. Rencana P lebih murah secara harapan.' },
          { tip: 'Bila total biaya memiliki beberapa komponen (harga beli, perawatan, garansi), jumlahkan seluruh komponen selama masa pakai sebelum membandingkan.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-pm-kasus-01',
        level: 'sedang',
        tanya: 'Panitia memiliki anggaran Rp12 juta untuk memilih kombinasi program berikut. Setiap program hanya dapat dipilih sekali.\nA: biaya 5, manfaat 40\nB: biaya 3, manfaat 24\nC: biaya 2, manfaat 20\nD: biaya 4, manfaat 35\nKombinasi yang memberikan total manfaat terbesar tanpa melebihi anggaran adalah ...',
        opsi: ['A, B, C', 'A, C, D', 'B, C, D', 'A, D saja', 'A, B, D'],
        kunci: 4,
        bahas: [
          'Hitung kombinasi yang muat anggaran 12: A+B+C = 5+3+2 = 10 dengan manfaat 40+24+20 = 84.',
          'A+B+D = 5+3+4 = 12 dengan manfaat 40+24+35 = 99. A+C+D = 5+2+4 = 11 dengan manfaat 40+20+35 = 95.',
          'B+C+D = 3+2+4 = 9 dengan manfaat 24+20+35 = 79. A+D = 5+4 = 9 dengan manfaat 75.',
          'Manfaat terbesar adalah 99 dari A, B, D (opsi E). Semua kombinasi yang lebih murah memiliki manfaat lebih kecil.'
        ]
      },
      {
        id: 'lpdp-pm-kasus-02',
        level: 'sulit',
        tanya: 'Proyek terdiri atas lima kegiatan dengan durasi dan ketergantungan berikut.\nA: 3 hari, tanpa prasyarat\nB: 2 hari, setelah A\nC: 4 hari, setelah A\nD: 3 hari, setelah B dan C\nE: 2 hari, setelah D\nKegiatan dapat berjalan paralel bila prasyaratnya terpenuhi. Waktu penyelesaian paling singkat proyek adalah ...',
        opsi: ['12 hari', '9 hari', '10 hari', '11 hari', '14 hari'],
        kunci: 0,
        bahas: [
          'A selesai pada hari ke-3. Setelah itu B dan C dapat berjalan paralel: B selesai hari ke-5, C selesai hari ke-7.',
          'D menunggu B dan C, jadi baru dapat mulai pada hari ke-7 dan selesai hari ke-10. E menyusul selama 2 hari, selesai hari ke-12.',
          'Jalur kritisnya A–C–D–E dengan total 3+4+3+2 = 12 hari (opsi A). Opsi B dan C mengabaikan sebagian kegiatan; opsi E menjumlahkan B dan C secara berurutan sehingga terlalu lama.'
        ]
      },
      {
        id: 'lpdp-pm-kasus-03',
        level: 'sulit',
        tanya: 'Manajer operasional harus menyelesaikan pekerjaan berikut pada satu mesin yang sama. Setiap pekerjaan harus selesai paling lambat pada tenggatnya, dikerjakan satu per satu tanpa jeda, dan urutannya boleh diatur.\nP: 2 hari, tenggat 3\nQ: 3 hari, tenggat 4\nR: 1 hari, tenggat 2\nS: 4 hari, tenggat 7\nJika manajer ingin menyelesaikan sebanyak mungkin pekerjaan tanpa ada yang melewati tenggat, kombinasi yang harus dipilih adalah ...',
        opsi: ['P, Q, R', 'R, P, S', 'P, Q, S', 'R, Q, S', 'P, Q, R, S'],
        kunci: 1,
        bahas: [
          'Total durasi keempat pekerjaan 2+3+1+4 = 10 hari, sedangkan tenggat terakhir 7, jadi mustahil menyelesaikan keempatnya (opsi E salah).',
          'Cari kombinasi tiga pekerjaan. R, P, S dapat diurutkan R (selesai 1, tenggat 2), P (selesai 3, tenggat 3), S (selesai 7, tenggat 7): semua tepat waktu.',
          'Kombinasi P, Q, R total 6 hari: Q butuh 3 hari dengan tenggat 4, sehingga Q harus selesai paling lambat hari 4; bila R dan P lebih dulu, Q baru selesai hari 6. Tidak ada urutan yang membuat ketiganya tepat waktu. Hal serupa terjadi pada P, Q, S dan R, Q, S karena tenggat Q dan durasi S saling mendesak.',
          'Jadi kombinasi dengan jumlah terbanyak yang layak adalah R, P, S (opsi B).'
        ]
      },
      {
        id: 'lpdp-pm-kasus-04',
        level: 'mudah',
        tanya: 'Unit pengadaan menetapkan syarat pembelian alat: harga paling tinggi Rp50 juta, waktu pengiriman paling lama 10 hari, dan garansi minimal 2 tahun. Jika lebih dari satu penawaran memenuhi syarat, dipilih harga terendah.\nV1: Rp48 juta, 9 hari, garansi 2 tahun\nV2: Rp45 juta, 8 hari, garansi 1 tahun\nV3: Rp50 juta, 7 hari, garansi 3 tahun\nV4: Rp52 juta, 10 hari, garansi 2 tahun\nV5: Rp46 juta, 11 hari, garansi 3 tahun\nPemasok yang dipilih adalah ...',
        opsi: ['V2', 'V3', 'V5', 'V1', 'V4'],
        kunci: 3,
        bahas: [
          'V2 gugur karena garansi 1 tahun (kurang dari 2 tahun) meski harganya termurah.',
          'V4 gugur karena harga Rp52 juta melebihi batas Rp50 juta; V5 gugur karena pengiriman 11 hari melebihi 10 hari.',
          'Yang memenuhi ketiga syarat adalah V1 (Rp48 juta) dan V3 (Rp50 juta). Karena dipilih harga terendah, V1 dipilih (opsi D).'
        ]
      },
      {
        id: 'lpdp-pm-kasus-05',
        level: 'sedang',
        tanya: 'Tim proyek membandingkan empat rencana mitigasi. Perkiraan biaya total = biaya tetap + peluang gagal × kerugian bila gagal (satuan biaya dalam juta rupiah).\nRencana A: biaya tetap 10, peluang gagal 30%, kerugian 6\nRencana B: biaya tetap 12, peluang gagal 10%, kerugian 6\nRencana C: biaya tetap 9, peluang gagal 50%, kerugian 6\nRencana D: biaya tetap 11, peluang gagal 20%, kerugian 6\nRencana dengan perkiraan biaya total terkecil adalah ...',
        opsi: ['Rencana B', 'Rencana C', 'Rencana D', 'Tidak dapat ditentukan karena peluang gagal belum diketahui.', 'Rencana A'],
        kunci: 4,
        bahas: [
          'Hitung kerugian harapan: A = 0,3 × 6 = 1,8; B = 0,1 × 6 = 0,6; C = 0,5 × 6 = 3; D = 0,2 × 6 = 1,2.',
          'Total: A = 10 + 1,8 = 11,8; B = 12 + 0,6 = 12,6; C = 9 + 3 = 12; D = 11 + 1,2 = 12,2 (juta rupiah).',
          'Nilai terkecil adalah 11,8 dari Rencana A (opsi E). Opsi D salah karena peluang gagal sudah diberikan; rencana C terlihat murah secara biaya tetap tetapi kerugian harapannya besar.'
        ]
      },
      {
        id: 'lpdp-pm-kasus-06',
        level: 'sulit',
        tanya: 'Kantor memiliki anggaran pelatihan Rp15 juta. Setiap program hanya dapat dipilih sekali. Manfaat diukur dari total kenaikan skor = jumlah peserta × kenaikan skor per peserta (satuan biaya dalam juta rupiah).\nP: biaya 5, peserta 20, kenaikan per peserta 8\nQ: biaya 7, peserta 25, kenaikan per peserta 10\nR: biaya 6, peserta 30, kenaikan per peserta 7\nS: biaya 4, peserta 18, kenaikan per peserta 12\nKombinasi dengan total kenaikan skor terbesar adalah ...',
        opsi: ['P, Q', 'Q, S', 'P, R, S', 'Q, R', 'P, Q, S'],
        kunci: 2,
        bahas: [
          'Hitung manfaat tiap program: P = 20 × 8 = 160; Q = 25 × 10 = 250; R = 30 × 7 = 210; S = 18 × 12 = 216.',
          'P, Q, S berbiaya 5+7+4 = 16 sehingga melebihi anggaran dan gugur (opsi E). P, Q berbiaya 12 dengan manfaat 410; Q, R berbiaya 13 dengan manfaat 460; Q, S berbiaya 11 dengan manfaat 466.',
          'P, R, S berbiaya 5+6+4 = 15 dengan manfaat 160+210+216 = 586, terbesar dan masih dalam anggaran (opsi C).'
        ]
      },
      {
        id: 'lpdp-pm-kasus-07',
        level: 'sedang',
        tanya: 'Pabrik membutuhkan mesin berkapasitas minimal 50 unit per hari untuk dipakai selama 3 tahun. Total biaya 3 tahun = harga + 3 × biaya perawatan tahunan (satuan uang dalam juta rupiah).\nM1: harga 120, kapasitas 50, perawatan 8\nM2: harga 90, kapasitas 40, perawatan 5\nM3: harga 150, kapasitas 65, perawatan 6\nM4: harga 100, kapasitas 45, perawatan 12\nM5: harga 110, kapasitas 55, perawatan 10\nMesin yang dipilih adalah ...',
        opsi: ['M5', 'M1', 'M2', 'M3', 'M4'],
        kunci: 0,
        bahas: [
          'M2 (kapasitas 40) dan M4 (kapasitas 45) gugur karena kapasitasnya kurang dari 50 unit per hari.',
          'Hitung total biaya tiga tahun untuk yang memenuhi syarat: M1 = 120 + 3 × 8 = 144; M3 = 150 + 3 × 6 = 168; M5 = 110 + 3 × 10 = 140.',
          'Biaya terkecil adalah M5 sebesar 140 juta rupiah (opsi A). Opsi C (M2) memang paling murah di harga awal, tetapi tidak memenuhi kapasitas.'
        ]
      }
    ]
  },
  {
    id: 'soal-cerita',
    judul: 'Soal Cerita',
    ringkas: 'Soal cerita bertahap: persentase, kerja bersama, kecepatan, campuran, barisan, dan bunga.',
    materi: [
      {
        judul: 'Urutan pengerjaan soal cerita',
        blok: [
          { ol: ['Tuliskan besaran yang diketahui dan yang ditanya dengan satuan yang sama.', 'Pecah soal menjadi langkah kecil; selesaikan satu operasi per langkah.', 'Hitung dengan angka bulat atau pecahan sederhana, lalu periksa kembali kewajaran hasilnya.'] },
          { p: 'Soal cerita LPDP biasanya menggabungkan dua konsep sekaligus, misalnya persentase bertingkat dengan pajak, atau kerja bersama dengan sisa pekerjaan.' }
        ]
      },
      {
        judul: 'Persentase, diskon, dan pajak',
        blok: [
          { p: 'Diskon bertingkat tidak dijumlahkan. Diskon 20% lalu 10% berarti mengalikan harga dengan 0,8 × 0,9 = 0,72, bukan 0,7. Pajak dihitung dari harga setelah diskon terakhir.' },
          { p: 'Jika harga awal H, diskon 20% lalu 10% lalu PPN 11%, harga akhir = H × 0,8 × 0,9 × 1,11.' },
          { awas: 'Jangan menjumlahkan persentase diskon yang berbeda tahap, dan jangan menambahkan PPN ke harga sebelum diskon.' }
        ]
      },
      {
        judul: 'Kerja bersama dan kecepatan',
        blok: [
          { p: 'Laju kerja adalah banyak pekerjaan per hari. Jika A selesai dalam a hari, lajunya 1/a. Bila A dan B bekerja bersama, laju gabungannya 1/a + 1/b, dan waktu bersama = 1 / (1/a + 1/b).' },
          { p: 'Untuk dua kendaraan yang bergerak saling mendekat, kecepatan relatifnya adalah jumlah kecepatan. Jika salah satu berangkat lebih dulu, hitung dulu jarak yang sudah ditempuhnya sebelum dua kendaraan bergerak bersamaan.' },
          { tip: 'Selalu samakan satuan waktu (jam atau menit) dan satuan jarak sebelum menghitung.' }
        ]
      },
      {
        judul: 'Barisan, campuran, dan bunga',
        blok: [
          { p: 'Tabungan yang bertambah tetap setiap bulan membentuk barisan aritmetika. Jumlah n suku pertama: Sn = n/2 × (a + Un), dengan Un = a + (n − 1)b.' },
          { p: 'Pada campuran, jumlah zat terlarut kekal: konsentrasi1 × volume1 + konsentrasi2 × volume2 = konsentrasi akhir × volume total.' },
          { p: 'Bunga majemuk: M = M0 × (1 + i)^n. Bunga tunggal: M = M0 × (1 + i × n). Pastikan memakai rumus yang sesuai dengan kata "majemuk" atau "tunggal".' },
          { awas: 'Perhatikan apakah persentase bunga sudah per tahun atau per bulan, dan pastikan n sesuai satuan waktu tersebut.' }
        ]
      }
    ],
    soal: [
      {
        id: 'lpdp-pm-cerita-01',
        level: 'sedang',
        tanya: 'Harga sebuah barang Rp800.000. Barang mendapat diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Setelah kedua diskon, harga dikenai PPN 11%. Harga yang harus dibayar adalah ...',
        opsi: ['Rp633.600', 'Rp621.600', 'Rp639.360', 'Rp576.000', 'Rp696.960'],
        kunci: 2,
        bahas: [
          'Diskon pertama: 800.000 × (1 − 0,20) = 640.000. Diskon kedua: 640.000 × (1 − 0,10) = 576.000.',
          'Harga setelah kedua diskon adalah 800.000 × 0,8 × 0,9 = 576.000.',
          'PPN 11% dihitung dari harga tersebut: 576.000 × 1,11 = 639.360 (opsi C).',
          'Opsi D lupa menambahkan PPN; opsi A memakai PPN 10%; opsi B menjumlahkan kedua diskon menjadi 30% (800.000 × 0,7 × 1,11); opsi E salah menghitung dasar diskon.'
        ]
      },
      {
        id: 'lpdp-pm-cerita-02',
        level: 'sulit',
        tanya: 'Andi dapat menyelesaikan suatu pekerjaan dalam 12 hari, sedangkan Budi dalam 18 hari. Mereka bekerja bersama selama 4 hari, lalu Andi berhenti dan Budi menyelesaikan sisanya sendiri. Tambahan waktu yang dibutuhkan Budi adalah ...',
        opsi: ['6 hari', '7 hari', '9 hari', '8 hari', '10 hari'],
        kunci: 3,
        bahas: [
          'Laju kerja Andi 1/12 pekerjaan per hari dan Budi 1/18. Bersama-sama: 1/12 + 1/18 = 5/36 pekerjaan per hari.',
          'Dalam 4 hari selesai 4 × 5/36 = 20/36 = 5/9 pekerjaan. Sisa pekerjaan = 4/9.',
          'Budi menyelesaikan 4/9 pekerjaan dengan laju 1/18 per hari: (4/9) × 18 = 8 hari (opsi D).'
        ]
      },
      {
        id: 'lpdp-pm-cerita-03',
        level: 'mudah',
        tanya: 'Jarak Kota P ke Kota Q 330 km. Bus A berangkat dari P pukul 07.00 menuju Q dengan kecepatan 60 km/jam. Bus B berangkat dari Q pukul 08.00 menuju P dengan kecepatan 75 km/jam. Kedua bus berpapasan pada pukul ...',
        opsi: ['09.30', '09.45', '10.15', '10.30', '10.00'],
        kunci: 4,
        bahas: [
          'Pukul 08.00 Bus A sudah menempuh 60 km × 1 jam = 60 km, sehingga jarak yang tersisa 330 − 60 = 270 km.',
          'Setelah pukul 08.00 keduanya bergerak saling mendekat dengan kecepatan relatif 60 + 75 = 135 km/jam.',
          'Waktu bertemu = 270 / 135 = 2 jam setelah pukul 08.00, yaitu pukul 10.00 (opsi E).'
        ]
      },
      {
        id: 'lpdp-pm-cerita-04',
        level: 'sedang',
        tanya: 'Sebanyak 5 liter larutan mengandung 20% asam dicampur dengan sejumlah larutan lain yang mengandung 50% asam. Agar campuran akhir mengandung 35% asam, volume larutan 50% yang harus ditambahkan adalah ...',
        opsi: ['5 liter', '4 liter', '6 liter', '3 liter', '7 liter'],
        kunci: 0,
        bahas: [
          'Misalkan volume larutan 50% adalah x liter. Asam total: 0,20 × 5 + 0,50x = 1 + 0,5x.',
          'Volume total: 5 + x, dan konsentrasi akhir 35%: 1 + 0,5x = 0,35(5 + x) = 1,75 + 0,35x.',
          '0,15x = 0,75 sehingga x = 5 liter (opsi A). Periksa: asam 1 + 2,5 = 3,5 dari 10 liter = 35%.'
        ]
      },
      {
        id: 'lpdp-pm-cerita-05',
        level: 'sulit',
        tanya: 'Modal sebesar Rp12.000.000 diinvestasikan dengan bunga majemuk 8% per tahun selama 3 tahun. Nilai akhir investasi tersebut adalah ...',
        opsi: ['Rp14.880.000', 'Rp15.116.544', 'Rp15.000.000', 'Rp15.360.000', 'Rp15.597.696'],
        kunci: 1,
        bahas: [
          'Rumus bunga majemuk: M = M0 × (1 + i)^n = 12.000.000 × (1,08)^3.',
          '(1,08)^2 = 1,1664, jadi (1,08)^3 = 1,259712. M = 12.000.000 × 1,259712 = 15.116.544.',
          'Jadi nilai akhirnya Rp15.116.544 (opsi B). Opsi A adalah hasil bunga tunggal (12.000.000 + 3 × 8% × 12.000.000 = 14.880.000), sedangkan opsi C, D, dan E tidak sesuai hasil pemangkatan 1,08 selama 3 tahun.'
        ]
      },
      {
        id: 'lpdp-pm-cerita-06',
        level: 'mudah',
        tanya: 'Dari 200 mahasiswa peserta ujian, 40% adalah perempuan. Sebanyak 25% dari mahasiswa perempuan dan 20% dari mahasiswa laki-laki lulus ujian. Persentase mahasiswa yang lulus ujian adalah ...',
        opsi: ['20%', '21%', '22%', '23%', '24%'],
        kunci: 2,
        bahas: [
          'Jumlah perempuan = 40% × 200 = 80; laki-laki = 200 − 80 = 120.',
          'Perempuan yang lulus = 25% × 80 = 20; laki-laki yang lulus = 20% × 120 = 24. Total lulus = 44.',
          'Persentase lulus = 44 / 200 × 100% = 22% (opsi C). Opsi A hanya memakai angka 20% milik laki-laki; opsi B, D, dan E merupakan hasil pembagian yang keliru.'
        ]
      },
      {
        id: 'lpdp-pm-cerita-07',
        level: 'sedang',
        tanya: 'Ani menabung Rp500.000 pada bulan pertama. Setiap bulan berikutnya, jumlah tabungannya bertambah Rp50.000 dari bulan sebelumnya. Setelah 12 bulan, total tabungan Ani adalah ...',
        opsi: ['Rp8.400.000', 'Rp8.700.000', 'Rp9.600.000', 'Rp9.000.000', 'Rp9.300.000'],
        kunci: 4,
        bahas: [
          'Tabungan membentuk barisan aritmetika dengan suku pertama 500.000 dan beda 50.000 selama 12 bulan.',
          'Suku ke-12 = 500.000 + 11 × 50.000 = 1.050.000.',
          'Jumlah 12 suku = 12/2 × (500.000 + 1.050.000) = 6 × 1.550.000 = 9.300.000 (opsi E).',
          'Opsi A, B, C, dan D salah menentukan suku ke-12 atau banyak suku dalam deret.'
        ]
      }
    ]
  }
]);
