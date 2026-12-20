// TOEFL ITP Section 1 — Listening Comprehension (latihan per part)
// 6 topik: 4 topik Part A (8 soal), 1 topik Part B (2 percakapan x 4 soal), 1 topik Part C (2 talk x 4 soal).

BELAJAR_TOPIK('toefl', 'LIS', [

  // ───────────────────────── 1. PART A: RESTATEMENT ─────────────────────────
  {
    id: 'part-a-restatement',
    judul: 'Part A: Restatement dan Jebakan Bunyi Mirip',
    ringkas: 'Mengenali maksud pembicara saat maknanya diungkapkan ulang dengan kata berbeda, sekaligus menghindari opsi yang hanya meniru bunyi.',
    materi: [
      {
        judul: 'Apa yang diuji Part A',
        blok: [
          { p: 'Part A berisi percakapan pendek dua orang, biasanya satu atau dua pertukaran, lalu satu pertanyaan. Audio hanya diputar satu kali, dan di TOEFL ITP pertanyaan tidak ikut dibacakan di buku soal. Karena itu, membaca opsi dengan cepat sebelum audio dimulai adalah kebiasaan wajib.' },
          {
            ul: [
              '**Restatement:** jawaban benar jarang memakai kata yang sama dengan audio. Anda harus memilih kalimat yang maknanya setara.',
              '**Jebakan bunyi mirip (sound-alike):** opsi memuat kata yang terdengar seperti kata di audio, misalnya "four" diganti "for" atau "late" diganti "light", tetapi maknanya melenceng.',
              '**Fokus utama:** pahami apa yang dimaksud pembicara, bukan sekadar kata yang paling mirip bunyinya.'
            ]
          },
          { tip: 'Saat mendengarkan, ajukan dua pertanyaan: "Apa maksud pembicara sebenarnya?" dan "Kata mana di opsi yang hanya dipinjam bunyinya?"' }
        ]
      },
      {
        judul: 'Restatement: kata beda, makna sama',
        blok: [
          { p: 'Restatement paling sering muncul ketika pembicara memakai bentuk negatif, perbandingan, atau ungkapan sehari-hari. Jawaban benar adalah parafrase; pengecoh sering mengulang kata dari audio secara harfiah.' },
          {
            tabel: {
              kolom: ['Ucapan di audio', 'Makna inti', 'Restatement yang mungkin'],
              baris: [
                ['"The line was much longer than I expected."', 'antrean lebih panjang dari dugaan', 'The speaker waited longer than expected.'],
                ['"I didn\'t finish it until an hour after the deadline."', 'baru selesai satu jam setelah tenggat', 'The speaker handed it in late.'],
                ['"It wasn\'t the cost that worried me."', 'yang dikhawatirkan bukan biaya', 'The speaker was not worried about money.'],
                ['"The printer is out of order again."', 'printer tidak bisa dipakai', 'The printer is not working.'],
                ['"The lecture was boring, but I was wrong."', 'ternyata tidak membosankan', 'The lecture was more interesting than expected.']
              ]
            }
          },
          { awas: 'Opsi yang mengulang kata persis dari audio belum tentu benar. Periksa apakah hubungan antarkata di opsi sama dengan hubungan di kalimat aslinya.' }
        ]
      },
      {
        judul: 'Langkah mengerjakan',
        blok: [
          {
            ol: [
              '**Baca opsi sebelum audio.** Tandai kata kerja, perbandingan (more, less, earlier, later), dan kata negatif (not, never, hardly).',
              '**Prediksi jenis pertanyaan.** Jika opsi berbentuk "He is..." atau "She can...", pertanyaannya tentang pembicara; jika berisi tempat atau benda, pertanyaannya tentang situasi.',
              '**Dengarkan inti pertukaran.** Catat siapa melakukan apa, kapan, dan apakah ada koreksi atau penolakan.',
              '**Coret opsi bunyi mirip.** Kecocokan bunyi tanpa kecocokan makna adalah jebakan.'
            ]
          }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-restate-01', jenis: 'audio', skrip: [
          { s: 'W', t: "I was going to type my essay at the library, but the printers are out of order again." },
          { s: 'M', t: "You can use the machine in the student center. It only costs a quarter a page." },
          { s: 'N', t: "What does the man tell the woman?" }
        ]
      },
      {
        id: 'toefl-lis-restate-02', jenis: 'audio', skrip: [
          { s: 'M', t: "Did you finish the survey report before the deadline?" },
          { s: 'W', t: "I didn't finish it until an hour after the deadline." },
          { s: 'N', t: "What does the woman mean?" }
        ]
      },
      {
        id: 'toefl-lis-restate-03', jenis: 'audio', skrip: [
          { s: 'W', t: "Are you going to the department meeting at four?" },
          { s: 'M', t: "I wasn't planning on it, but I can go for a while." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-restate-04', jenis: 'audio', skrip: [
          { s: 'W', t: "Does Professor Alvi accept late lab reports?" },
          { s: 'M', t: "She does, but she takes ten points off for each day they're late." },
          { s: 'N', t: "What does the man say about Professor Alvi?" }
        ]
      },
      {
        id: 'toefl-lis-restate-05', jenis: 'audio', skrip: [
          { s: 'M', t: "It wasn't the cost that worried me. It was the time." },
          { s: 'W', t: "I understand. The schedule is tight for everyone." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-restate-06', jenis: 'audio', skrip: [
          { s: 'W', t: "The new software is easy to use once you get used to it." },
          { s: 'M', t: "That's not what I heard. People say it crashes a lot." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-restate-07', jenis: 'audio', skrip: [
          { s: 'M', t: "I thought the lecture on bridges would be boring, but I was wrong." },
          { s: 'W', t: "Most of the class said the same thing." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-restate-08', jenis: 'audio', skrip: [
          { s: 'W', t: "How did the presentation go? I heard the projector died halfway through." },
          { s: 'M', t: "It did, but I'd brought printed handouts, so it wasn't a disaster." },
          { s: 'N', t: "What does the man mean?" }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-restate-q01', level: 'sedang', stimulus: 'toefl-lis-restate-01',
        tanya: 'What does the man tell the woman?',
        opsi: [
          'She can print on another machine for a small fee.',
          'The library printers have just been fixed.',
          'The student center charges twenty-five dollars per page.',
          'The library closes earlier than the student center.'
        ],
        kunci: 0,
        bahas: [
          'Pria menawarkan mesin di student center yang "only costs a quarter a page", yaitu dua puluh lima sen per halaman.',
          'Jadi wanita bisa mencetak di mesin lain dengan biaya kecil, sesuai opsi A.',
          'Printer perpustakaan sedang rusak ("out of order again"), bukan baru diperbaiki (B). Biayanya 25 sen, bukan 25 dolar (C). Jam tutup tidak disebut (D).'
        ],
        arti: [['out of order', 'rusak / tidak bisa dipakai'], ['a quarter', 'dua puluh lima sen'], ['student center', 'pusat kegiatan mahasiswa']]
      },
      {
        id: 'toefl-lis-restate-q02', level: 'mudah', stimulus: 'toefl-lis-restate-02',
        tanya: 'What does the woman mean?',
        opsi: [
          'She finished the report an hour before the deadline.',
          'She completed the report an hour late.',
          'She never finished the report.',
          'She handed in the report exactly on time.'
        ],
        kunci: 1,
        bahas: [
          'Wanita berkata "I didn\'t finish it until an hour after the deadline". Pola "not ... until" berarti baru selesai satu jam setelah tenggat.',
          'Opsi B benar: ia menyerahkan laporan satu jam terlambat.',
          'A dan D salah karena waktunya setelah tenggat, bukan sebelum atau tepat waktu. C salah karena laporannya tetap selesai.'
        ],
        arti: [['deadline', 'tenggat waktu'], ['not ... until', 'baru ... setelah']]
      },
      {
        id: 'toefl-lis-restate-q03', level: 'mudah', stimulus: 'toefl-lis-restate-03',
        tanya: 'What does the man mean?',
        opsi: [
          'He plans to stay for the whole meeting.',
          'He has to buy something at four.',
          'He can attend part of the meeting.',
          'He did not know the meeting was at four.'
        ],
        kunci: 2,
        bahas: [
          'Pria berkata "I wasn\'t planning on it, but I can go for a while": ia tidak berencana datang, tetapi bisa ikut sebentar.',
          'Opsi C benar: ia bisa menghadiri sebagian rapat.',
          'A salah karena "for a while" berarti sebentar, bukan sepanjang rapat. B adalah jebakan bunyi "four" yang diartikan "buy". D salah karena ia jelas tahu rapatnya jam empat.'
        ],
        arti: [['for a while', 'sebentar / sementara']]
      },
      {
        id: 'toefl-lis-restate-q04', level: 'sedang', stimulus: 'toefl-lis-restate-04',
        tanya: 'What does the man say about Professor Alvi?',
        opsi: [
          'She rejects every late lab report.',
          'She gives students ten minutes to turn in a report.',
          'She accepts late reports without any penalty.',
          'She deducts points from late reports.'
        ],
        kunci: 3,
        bahas: [
          'Dosen menerima laporan terlambat, tetapi "takes ten points off for each day", yaitu mengurangi sepuluh poin untuk setiap hari keterlambatan.',
          'Opsi D benar: Professor Alvi mengurangi poin dari laporan yang terlambat.',
          'A salah karena laporan terlambat tetap diterima. B menyamarkan "points" menjadi "minutes". C salah karena ada pengurangan poin.'
        ],
        arti: [['take points off', 'mengurangi poin'], ['late', 'terlambat']]
      },
      {
        id: 'toefl-lis-restate-q05', level: 'mudah', stimulus: 'toefl-lis-restate-05',
        tanya: 'What does the man mean?',
        opsi: [
          'He was worried about both the cost and the time.',
          'He was concerned about time, not money.',
          'He had plenty of time to pay.',
          'He thought the cost was too high.'
        ],
        kunci: 1,
        bahas: [
          'Pria menegaskan "It wasn\'t the cost that worried me. It was the time", jadi yang mengkhawatirkannya adalah waktu, bukan biaya.',
          'Opsi B benar: ia cemas soal waktu, bukan uang.',
          'A salah karena ia menyangkal biaya menjadi masalah. C memelintir kata "time" dan "pay". D berlawanan dengan "wasn\'t the cost".'
        ],
        arti: [['cost', 'biaya'], ['worried', 'mengkhawatirkan']]
      },
      {
        id: 'toefl-lis-restate-q06', level: 'sulit', stimulus: 'toefl-lis-restate-06',
        tanya: 'What does the man mean?',
        opsi: [
          'He has used the software and likes it.',
          'He was told the software is hard to learn.',
          'He heard the software has technical problems.',
          'He agrees that the software is easy to use.'
        ],
        kunci: 2,
        bahas: [
          'Pria menjawab "That\'s not what I heard. People say it crashes a lot", artinya ia mendengar perangkat lunak itu sering bermasalah.',
          'Opsi C benar: ia mendengar ada masalah teknis.',
          'A salah karena ia belum tentu memakainya dan ia tidak setuju. B salah karena kesulitan belajar tidak disebut; yang disebut "crashes". D bertentangan dengan "That\'s not what I heard".'
        ],
        arti: [['crash', 'macet / berhenti mendadak (komputer)'], ['get used to', 'terbiasa dengan']]
      },
      {
        id: 'toefl-lis-restate-q07', level: 'sedang', stimulus: 'toefl-lis-restate-07',
        tanya: 'What does the man mean?',
        opsi: [
          'The lecture was less interesting than he expected.',
          'The lecture was as boring as he expected.',
          'The lecture was worth attending twice.',
          'The lecture was more interesting than he expected.'
        ],
        kunci: 3,
        bahas: [
          'Pria mengira kuliah tentang jembatan akan membosankan, tetapi berkata "I was wrong".',
          'Opsi D benar: kuliah itu lebih menarik daripada dugaannya.',
          'A dan C salah karena bertentangan dengan "I was wrong". B salah karena kelas justru sepakat bahwa kuliahnya tidak membosankan, bukan dua kali lebih membosankan.'
        ],
        arti: [['boring', 'membosankan'], ['be wrong', 'keliru / salah sangka']]
      },
      {
        id: 'toefl-lis-restate-q08', level: 'sulit', stimulus: 'toefl-lis-restate-08',
        tanya: 'What does the man mean?',
        opsi: [
          'The printed handouts saved the presentation.',
          'He canceled the presentation after the projector failed.',
          'He forgot to bring the projector.',
          'The audience did not receive the handouts.'
        ],
        kunci: 0,
        bahas: [
          'Pria membenarkan proyektor mati, tetapi ia sudah membawa "printed handouts", sehingga presentasi "wasn\'t a disaster".',
          'Opsi A benar: handout cetak menyelamatkan presentasi.',
          'B salah karena presentasi tidak dibatalkan. C salah karena yang bermasalah adalah proyektor, bukan kelupaan membawanya. D salah karena handout justru dibawa untuk berjaga-jaga.'
        ],
        arti: [['handout', 'materi cetak yang dibagikan'], ['halfway through', 'di tengah-tengah']]
      }
    ]
  },

  // ───────────────────────── 2. PART A: IDIOM ─────────────────────────
  {
    id: 'part-a-idiom',
    judul: 'Part A: Idiom dan Ungkapan Sehari-hari',
    ringkas: 'Menguasai idiom dan ungkapan percakapan yang sering muncul di Part A, serta membedakannya dari arti harfiah.',
    materi: [
      {
        judul: 'Mengapa idiom penting',
        blok: [
          { p: 'Di Part A, pembicara sering memakai ungkapan yang artinya tidak bisa ditebak dari kata per kata. Jika Anda hanya memahami arti harfiah, Anda akan memilih pengecoh yang tampak "masuk akal" tetapi sebenarnya salah.' },
          {
            ul: [
              'Idiom biasanya muncul di jawaban pembicara kedua, lalu pertanyaannya "What does the man/woman mean?"',
              'Jawaban benar adalah padanan makna idiom, bukan pengulangan kata dalam idiom.',
              'Pengecoh sering memakai arti harfiah kata penyusun idiom.'
            ]
          },
          { tip: 'Hafalkan idiom dalam pasangan: ungkapan + satu kalimat konteks. Jangan hanya menghafal arti tanpa contoh.' }
        ]
      },
      {
        judul: 'Tabel idiom umum',
        blok: [
          {
            tabel: {
              kolom: ['Idiom', 'Arti', 'Contoh konteks'],
              baris: [
                ['under the weather', 'kurang sehat, tidak enak badan', '"I\'ve been feeling under the weather since this morning."'],
                ['cost an arm and a leg', 'sangat mahal', '"That tablet costs an arm and a leg."'],
                ['call it a day', 'berhenti bekerja untuk hari itu', '"Let\'s call it a day and finish tomorrow."'],
                ['once in a blue moon', 'sangat jarang', '"She visits the lab once in a blue moon."'],
                ['a piece of cake', 'sangat mudah', '"The quiz was a piece of cake."'],
                ['on the house', 'gratis, ditanggung pemilik', '"The dessert was on the house."'],
                ['in a nutshell', 'singkatnya, secara ringkas', '"In a nutshell, the new system reduced flooding."'],
                ['back to square one', 'kembali ke titik awal', '"We\'re back to square one after the rejection."'],
                ['make up one\'s mind', 'mengambil keputusan', '"I can\'t make up my mind about the elective."'],
                ['sleep on it', 'menunda keputusan sampai besok', '"Why don\'t you sleep on it and answer tomorrow?"'],
                ['up in the air', 'belum diputuskan', '"The trip is still up in the air."'],
                ['come in handy', 'berguna saat dibutuhkan', '"A calculator always comes in handy."'],
                ['get cold feet', 'jadi ragu sebelum bertindak', '"He got cold feet before the interview."'],
                ['go the extra mile', 'berusaha lebih dari yang diminta', '"The tutor went the extra mile for us."'],
                ['a long shot', 'peluang kecil, kemungkinan tipis', '"Winning the contest is a long shot."'],
                ['a blessing in disguise', 'tampak buruk tetapi ternyata menguntungkan', '"Missing the bus was a blessing in disguise."']
              ]
            }
          }
        ]
      },
      {
        judul: 'Strategi menjawab soal idiom',
        blok: [
          {
            ol: [
              '**Dengarkan nada suara.** Idiom bahagia, kecewa, atau terkejut biasanya diikuti intonasi yang jelas.',
              '**Cari padanan makna di opsi.** Opsi benar menjelaskan perasaan, sikap, atau tindakan pembicara.',
              '**Buang opsi arti harfiah.** Misalnya "piece of cake" tidak berhubungan dengan kue; "on the house" tidak berhubungan dengan rumah.',
              '**Perhatikan kalimat pendukung.** Frasa seperti "didn\'t charge us" atau "finished in fifteen minutes" mengonfirmasi arti idiom.'
            ]
          },
          { awas: 'Jangan tertipu kemiripan bunyi. "Call it a day" tidak berarti menelepon, dan "back to square one" tidak berarti pindah ke lapangan berbentuk persegi.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-idiom-01', jenis: 'audio', skrip: [
          { s: 'W', t: "You look pale, Alex. Are you coming to the study group tonight?" },
          { s: 'M', t: "I don't think so. I've been feeling under the weather since this morning." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-02', jenis: 'audio', skrip: [
          { s: 'M', t: "Did you buy the new drafting tablet?" },
          { s: 'W', t: "I wanted to, but it costs an arm and a leg. I'll save for a few more months." },
          { s: 'N', t: "What does the woman mean?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-03', jenis: 'audio', skrip: [
          { s: 'W', t: "We've been working on the bridge model for six hours." },
          { s: 'M', t: "You're right. Let's call it a day and finish tomorrow." },
          { s: 'N', t: "What does the man suggest they do?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-04', jenis: 'audio', skrip: [
          { s: 'M', t: "Do you ever go to the campus concerts?" },
          { s: 'W', t: "Once in a blue moon. I'm usually at the lab on weekends." },
          { s: 'N', t: "What does the woman mean?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-05', jenis: 'audio', skrip: [
          { s: 'W', t: "How was the statistics quiz?" },
          { s: 'M', t: "Honestly, it was a piece of cake. I finished in fifteen minutes." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-06', jenis: 'audio', skrip: [
          { s: 'M', t: "I'm so full. That dinner was great." },
          { s: 'W', t: "And the owner didn't charge us for the dessert. It was on the house." },
          { s: 'N', t: "What does the woman say about the dessert?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-07', jenis: 'audio', skrip: [
          { s: 'W', t: "Could you summarize the article for me? I don't have time to read all ten pages." },
          { s: 'M', t: "In a nutshell, the city's new drainage system has reduced flooding downtown." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-idiom-08', jenis: 'audio', skrip: [
          { s: 'W', t: "Did the committee approve our project proposal?" },
          { s: 'M', t: "No, they want a different location, so we're back to square one." },
          { s: 'N', t: "What does the man mean?" }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-idiom-q01', level: 'mudah', stimulus: 'toefl-lis-idiom-01',
        tanya: 'What does the man mean?',
        opsi: [
          'He is not feeling well.',
          'He is worried about the weather.',
          'He is too busy to study.',
          'He forgot about the study group.'
        ],
        kunci: 0,
        bahas: [
          'Idiom "under the weather" berarti kurang sehat atau tidak enak badan.',
          'Pria juga menyebut wajahnya pucat dan memilih tidak datang, jadi opsi A benar.',
          'B adalah jebakan arti harfiah kata "weather". C dan D tidak didukung kalimat mana pun.'
        ],
        arti: [['under the weather', 'kurang sehat / tidak enak badan'], ['pale', 'pucat']]
      },
      {
        id: 'toefl-lis-idiom-q02', level: 'sedang', stimulus: 'toefl-lis-idiom-02',
        tanya: 'What does the woman mean?',
        opsi: [
          'The tablet is hard to find.',
          'The tablet is too expensive.',
          'The tablet is not worth buying.',
          'She already bought the tablet.'
        ],
        kunci: 1,
        bahas: [
          'Ungkapan "costs an arm and a leg" berarti sangat mahal.',
          'Wanita ingin membeli tablet itu, tetapi menunda karena harganya; opsi B benar.',
          'A dan D tidak disebut. C salah karena ia tetap berencana menabung untuk membelinya, bukan menganggapnya tidak layak.'
        ],
        arti: [['cost an arm and a leg', 'sangat mahal'], ['drafting tablet', 'tablet untuk menggambar teknis']]
      },
      {
        id: 'toefl-lis-idiom-q03', level: 'sedang', stimulus: 'toefl-lis-idiom-03',
        tanya: 'What does the man suggest they do?',
        opsi: [
          'Take a short break and continue.',
          'Finish the model tonight.',
          'Stop working for now.',
          'Call the instructor about the model.'
        ],
        kunci: 2,
        bahas: [
          '"Let\'s call it a day" berarti menghentikan pekerjaan untuk hari itu.',
          'Mereka sudah bekerja enam jam dan akan melanjutkan besok, sehingga opsi C benar.',
          'A salah karena bukan istirahat sebentar. B bertentangan dengan "finish tomorrow". D adalah jebakan arti kata "call" sebagai menelepon.'
        ],
        arti: [['call it a day', 'berhenti bekerja untuk hari itu'], ['model', 'model / maket']]
      },
      {
        id: 'toefl-lis-idiom-q04', level: 'sulit', stimulus: 'toefl-lis-idiom-04',
        tanya: 'What does the woman mean?',
        opsi: [
          'She goes to concerts every weekend.',
          'She has never been to a campus concert.',
          'She prefers concerts to lab work.',
          'She rarely goes to campus concerts.'
        ],
        kunci: 3,
        bahas: [
          '"Once in a blue moon" adalah idiom yang berarti sangat jarang atau hampir tidak pernah.',
          'Wanita biasanya berada di lab pada akhir pekan, jadi ia jarang ke konser kampus; opsi D benar.',
          'A bertentangan dengan "usually at the lab on weekends". B terlalu mutlak karena "once" berarti kadang-kadang, bukan tidak pernah. C tidak dibahas.'
        ],
        arti: [['once in a blue moon', 'sangat jarang'], ['lab', 'laboratorium']]
      },
      {
        id: 'toefl-lis-idiom-q05', level: 'mudah', stimulus: 'toefl-lis-idiom-05',
        tanya: 'What does the man mean?',
        opsi: [
          'The quiz was very easy.',
          'The quiz was about cooking.',
          'The quiz was unfair.',
          'The quiz took a long time.'
        ],
        kunci: 0,
        bahas: [
          '"A piece of cake" berarti sesuatu yang sangat mudah.',
          'Pria selesai dalam lima belas menit, jadi kuis itu mudah; opsi A benar.',
          'B adalah jebakan arti harfiah kata "cake". C tidak disebut, dan D bertentangan dengan "finished in fifteen minutes".'
        ],
        arti: [['a piece of cake', 'sangat mudah'], ['quiz', 'kuis / ulangan singkat']]
      },
      {
        id: 'toefl-lis-idiom-q06', level: 'sedang', stimulus: 'toefl-lis-idiom-06',
        tanya: 'What does the woman say about the dessert?',
        opsi: [
          'It was too expensive.',
          'It was free.',
          'It was ordered for a later time.',
          'It was made by the owner\'s family.'
        ],
        kunci: 1,
        bahas: [
          '"On the house" berarti gratis karena ditanggung pemilik usaha.',
          'Wanita berkata pemilik tidak menagih hidangan penutup, jadi opsi B benar.',
          'A bertentangan dengan "didn\'t charge us". C dan D tidak disebut sama sekali.'
        ],
        arti: [['on the house', 'gratis / ditanggung pemilik'], ['charge', 'menagih']]
      },
      {
        id: 'toefl-lis-idiom-q07', level: 'sulit', stimulus: 'toefl-lis-idiom-07',
        tanya: 'What does the man mean?',
        opsi: [
          'He will summarize the article in writing.',
          'He has not read the article yet.',
          'He is giving a short summary of the article.',
          'The article is too long to summarize.'
        ],
        kunci: 2,
        bahas: [
          '"In a nutshell" berarti singkatnya atau secara ringkas.',
          'Pria langsung merangkum inti artikel dalam satu kalimat, jadi opsi C benar.',
          'A salah karena ia merangkum secara lisan. B salah karena ia jelas sudah membaca artikel. D bertentangan karena ia justru berhasil merangkumnya.'
        ],
        arti: [['in a nutshell', 'singkatnya'], ['summary', 'ringkasan']]
      },
      {
        id: 'toefl-lis-idiom-q08', level: 'sulit', stimulus: 'toefl-lis-idiom-08',
        tanya: 'What does the man mean?',
        opsi: [
          'The committee approved the proposal.',
          'They need to move to a larger square.',
          'They have finished the first step.',
          'They have to start over.'
        ],
        kunci: 3,
        bahas: [
          '"Back to square one" berarti kembali ke titik awal karena rencana harus dimulai ulang.',
          'Komite menolak lokasi yang diusulkan, jadi opsi D benar.',
          'A berlawanan dengan jawaban "No, they want a different location". B adalah jebakan arti harfiah "square". C salah karena mereka justru harus mengulang dari awal.'
        ],
        arti: [['back to square one', 'kembali ke titik awal'], ['proposal', 'usulan / proposal']]
      }
    ]
  },

  // ───────────────────────── 3. PART A: IMPLIKASI ─────────────────────────
  {
    id: 'part-a-implied',
    judul: 'Part A: Negatif, Makna Tersirat, Saran, dan Reaksi',
    ringkas: 'Membaca makna di balik kalimat negatif, saran, persetujuan, dan reaksi terkejut yang sering muncul di Part A.',
    materi: [
      {
        judul: 'Kalimat negatif dan jawaban singkat',
        blok: [
          { p: 'Part A sering memakai pertanyaan negatif atau jawaban singkat yang mudah dibalik maknanya. Dengarkan apakah pembicara menyangkal, mengoreksi, atau hanya memberi informasi tambahan.' },
          {
            tabel: {
              kolom: ['Ucapan di audio', 'Makna', 'Cara memahami'],
              baris: [
                ['"You didn\'t forget the key, did you?" — "No."', 'dia tidak lupa, jadi membawa kunci', 'jawaban "No" menyetujui pernyataan negatif'],
                ['"Not exactly."', 'tidak sepenuhnya benar / bukan itu persisnya', 'sering diikuti koreksi "they just moved it"'],
                ['"I\'m afraid not."', 'tidak, disampaikan dengan sopan', 'penolakan halus'],
                ['"I wish I could."', 'ingin, tetapi tidak bisa', 'bukan janji kesediaan'],
                ['"Not that I know of."', 'setahu saya tidak', 'pengetahuan terbatas, bukan penolakan mutlak']
              ]
            }
          },
          { awas: 'Jangan mengartikan "No" pada pertanyaan negatif sebagai penolakan. "You didn\'t..., did you?" dijawab "No" berarti memang tidak melakukan hal itu.' }
        ]
      },
      {
        judul: 'Saran, persetujuan, dan reaksi',
        blok: [
          {
            tabel: {
              kolom: ['Ungkapan', 'Fungsi', 'Padanan arti'],
              baris: [
                ['"Why not ask the tutor?"', 'saran', 'sebaiknya bertanya kepada tutor'],
                ['"How about joining us?"', 'saran / ajakan', 'ikut bersama kami'],
                ['"You might want to check the website."', 'saran halus', 'sebaiknya memeriksa situs itu'],
                ['"You took the words right out of my mouth."', 'persetujuan kuat', 'saya setuju sekali / sama-sama berpikir begitu'],
                ['"Tell me about it."', 'persetujuan / simpati', 'saya tahu persis bagaimana rasanya'],
                ['"You\'re kidding!"', 'terkejut', 'benarkah? / tidak mungkin!'],
                ['"That\'s news to me."', 'belum tahu sebelumnya', 'saya baru dengar itu'],
                ['"Count me out."', 'menolak ikut', 'saya tidak ikut']
              ]
            }
          },
          { tip: 'Reaksi seperti "You\'re kidding!" atau "That\'s news to me." hanya menandakan sikap pembicara. Jawaban benar menjelaskan sikap itu (terkejut, belum tahu), bukan isi beritanya.' }
        ]
      },
      {
        judul: 'Langkah menjawab',
        blok: [
          {
            ol: [
              '**Tandai jenis respons.** Apakah pembicara kedua menyangkal, mengoreksi, menyarankan, setuju, atau terkejut?',
              '**Dengarkan kata setelah "but", "actually", "just", atau "only".** Bagian itu biasanya memuat inti koreksi.',
              '**Cocokkan fungsi, bukan bunyi.** Opsi dengan kata yang sama seperti audio sering hanya pengecoh.',
              '**Periksa arah negatif.** Pastikan opsi tidak membalik makna "not exactly" menjadi "benar-benar".'
            ]
          }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-implied-01', jenis: 'audio', skrip: [
          { s: 'W', t: "You didn't forget to bring the lab key, did you?" },
          { s: 'M', t: "No, it's right here in my bag." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-implied-02', jenis: 'audio', skrip: [
          { s: 'W', t: "I can't believe we missed the guest lecture." },
          { s: 'M', t: "Tell me about it. I even set my alarm for six." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-implied-03', jenis: 'audio', skrip: [
          { s: 'M', t: "The design review is on Thursday, right?" },
          { s: 'W', t: "Actually, it's been moved to Friday afternoon." },
          { s: 'N', t: "What does the woman imply?" }
        ]
      },
      {
        id: 'toefl-lis-implied-04', jenis: 'audio', skrip: [
          { s: 'W', t: "I'm having trouble with the truss calculations for the assignment." },
          { s: 'M', t: "You might want to ask the tutor at the help desk." },
          { s: 'N', t: "What does the man suggest the woman do?" }
        ]
      },
      {
        id: 'toefl-lis-implied-05', jenis: 'audio', skrip: [
          { s: 'M', t: "Did you hear that the museum is opening a new wing next month?" },
          { s: 'W', t: "You're kidding! I thought the construction would take another year." },
          { s: 'N', t: "What does the woman mean?" }
        ]
      },
      {
        id: 'toefl-lis-implied-06', jenis: 'audio', skrip: [
          { s: 'M', t: "Was the field trip canceled because of the rain?" },
          { s: 'W', t: "Not exactly. They just moved it to next Saturday." },
          { s: 'N', t: "What does the woman mean?" }
        ]
      },
      {
        id: 'toefl-lis-implied-07', jenis: 'audio', skrip: [
          { s: 'W', t: "That new bridge design looks risky to me." },
          { s: 'M', t: "You took the words right out of my mouth. The support beams look too thin." },
          { s: 'N', t: "What does the man mean?" }
        ]
      },
      {
        id: 'toefl-lis-implied-08', jenis: 'audio', skrip: [
          { s: 'W', t: "I don't think I have enough data for my term paper." },
          { s: 'M', t: "Why not check the city's open data website?" },
          { s: 'N', t: "What does the man suggest the woman do?" }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-implied-q01', level: 'sedang', stimulus: 'toefl-lis-implied-01',
        tanya: 'What does the man mean?',
        opsi: [
          'He lost the lab key.',
          'He forgot to lock the lab.',
          'He has brought the key with him.',
          'He needs to borrow the woman\'s key.'
        ],
        kunci: 2,
        bahas: [
          'Pertanyaan "You didn\'t forget to bring the lab key, did you?" adalah pertanyaan negatif. Jawaban "No" berarti ia memang tidak lupa.',
          'Pria menambahkan "it\'s right here in my bag", jadi ia membawa kuncinya; opsi C benar.',
          'A dan B bertentangan dengan "it\'s right here". D salah karena ia sudah punya kunci itu.'
        ],
        arti: [['lab key', 'kunci laboratorium'], ['forget', 'lupa']]
      },
      {
        id: 'toefl-lis-implied-q02', level: 'sedang', stimulus: 'toefl-lis-implied-02',
        tanya: 'What does the man mean?',
        opsi: [
          'He shares the woman\'s disappointment.',
          'He wants the woman to describe the lecture.',
          'He forgot to set his alarm.',
          'He thinks the lecture was not important.'
        ],
        kunci: 0,
        bahas: [
          'Ungkapan "Tell me about it" bukan permintaan bercerita, melainkan tanda setuju dan simpati: "saya tahu persis perasaanmu".',
          'Pria juga berkata ia sudah menyetel alarm, sehingga ia juga menyesal melewatkan kuliah; opsi A benar.',
          'B adalah jebakan arti harfiah "tell me". C bertentangan karena ia justru sempat menyetel alarm. D tidak disebut.'
        ],
        arti: [['guest lecture', 'kuliah tamu'], ['set an alarm', 'menyetel alarm']]
      },
      {
        id: 'toefl-lis-implied-q03', level: 'mudah', stimulus: 'toefl-lis-implied-03',
        tanya: 'What does the woman imply?',
        opsi: [
          'The review has been canceled.',
          'She cannot attend the review.',
          'The review will be shorter than planned.',
          'The review will be held on a different day.'
        ],
        kunci: 3,
        bahas: [
          'Wanita mengoreksi hari dengan "Actually, it\'s been moved to Friday afternoon", jadi jadwalnya pindah hari.',
          'Opsi D benar: review diadakan pada hari yang berbeda.',
          'A salah karena acaranya hanya dipindah, bukan dibatalkan. B dan C tidak disebut.'
        ],
        arti: [['design review', 'tinjauan desain'], ['move to', 'memindahkan ke']]
      },
      {
        id: 'toefl-lis-implied-q04', level: 'mudah', stimulus: 'toefl-lis-implied-04',
        tanya: 'What does the man suggest the woman do?',
        opsi: [
          'Ask the tutor for help.',
          'Drop the assignment.',
          'Recalculate everything by herself.',
          'Ask the professor to change the deadline.'
        ],
        kunci: 0,
        bahas: [
          'Pria menyarankan "ask the tutor at the help desk", yaitu meminta bantuan tutor.',
          'Opsi A sesuai dengan saran tersebut.',
          'B, C, dan D tidak disebut. "You might want to" adalah bentuk saran halus, bukan perintah.'
        ],
        arti: [['truss', 'rangka batang'], ['tutor', 'pengajar pendamping'], ['help desk', 'meja layanan bantuan']]
      },
      {
        id: 'toefl-lis-implied-q05', level: 'sedang', stimulus: 'toefl-lis-implied-05',
        tanya: 'What does the woman mean?',
        opsi: [
          'She has already visited the new wing.',
          'She knew about the opening before.',
          'She is surprised by the news.',
          'She thinks the museum is too small.'
        ],
        kunci: 2,
        bahas: [
          '"You\'re kidding!" adalah reaksi terkejut, diperkuat oleh "I thought the construction would take another year".',
          'Jadi wanita terkejut mendengar sayap baru itu akan dibuka bulan depan; opsi C benar.',
          'A dan D tidak dibahas. B salah karena ia mengira pembangunan masih setahun lagi, tanda belum tahu.'
        ],
        arti: [['wing', 'sayap / bagian gedung'], ['opening', 'pembukaan']]
      },
      {
        id: 'toefl-lis-implied-q06', level: 'sedang', stimulus: 'toefl-lis-implied-06',
        tanya: 'What does the woman mean?',
        opsi: [
          'The field trip was canceled.',
          'The field trip was postponed.',
          'The field trip will be held indoors.',
          'The rain stopped before Saturday.'
        ],
        kunci: 1,
        bahas: [
          'Wanita menjawab "Not exactly", lalu menjelaskan "They just moved it to next Saturday".',
          'Artinya kunjungan lapangan itu tidak dibatalkan, melainkan ditunda; opsi B benar.',
          'A bertentangan dengan "Not exactly" dan "moved". C dan D tidak disebut.'
        ],
        arti: [['field trip', 'kunjungan lapangan'], ['postpone', 'menunda']]
      },
      {
        id: 'toefl-lis-implied-q07', level: 'sulit', stimulus: 'toefl-lis-implied-07',
        tanya: 'What does the man mean?',
        opsi: [
          'He disagrees with the woman.',
          'He wants to change the topic.',
          'He thinks the support beams are fine.',
          'He shares the woman\'s concern.'
        ],
        kunci: 3,
        bahas: [
          'Idiom "You took the words right out of my mouth" berarti "saya sama-sama berpikir begitu".',
          'Pria lalu menyebut balok penyangga tampak terlalu tipis, jadi ia sependapat dengan kekhawatiran wanita; opsi D benar.',
          'A dan C berlawanan dengan persetujuannya. B tidak didukung kalimat mana pun.'
        ],
        arti: [['take the words out of someone\'s mouth', 'mengatakan hal yang sama dengan yang dipikirkan orang lain'], ['support beam', 'balok penyangga']]
      },
      {
        id: 'toefl-lis-implied-q08', level: 'sulit', stimulus: 'toefl-lis-implied-08',
        tanya: 'What does the man suggest the woman do?',
        opsi: [
          'Borrow a book from the library.',
          'Look for information online.',
          'Ask the city office for an extension.',
          'Change her paper topic.'
        ],
        kunci: 1,
        bahas: [
          'Pria menyarankan "Why not check the city\'s open data website?", yaitu mencari data di situs web.',
          'Opsi B benar: mencari informasi secara online.',
          'A, C, dan D tidak disebut. "Why not" di sini adalah saran, bukan pertanyaan yang menunggu jawaban.'
        ],
        arti: [['open data', 'data terbuka untuk umum'], ['term paper', 'makalah akhir mata kuliah']]
      }
    ]
  },

  // ───────────────────────── 4. PART A: INFERENSI ─────────────────────────
  {
    id: 'part-a-inference',
    judul: 'Part A: Siapa, Di Mana, dan Apa yang Terjadi Berikutnya',
    ringkas: 'Menyimpulkan profesi, tempat, dan tindakan berikutnya dari petunjuk kecil dalam percakapan pendek.',
    materi: [
      {
        judul: 'Pertanyaan siapa dan di mana',
        blok: [
          { p: 'Pertanyaan tipe ini tidak menyebut profesi atau tempat secara langsung. Pembicara hanya menyebut benda, tugas, atau dokumen yang biasa ada di situasi tersebut. Simpulkan dari dua petunjuk atau lebih, bukan dari satu kata saja.' },
          {
            tabel: {
              kolom: ['Petunjuk di audio', 'Kemungkinan tempat / profesi'],
              baris: [
                ['ticket, row F, aisle, bring a drink inside', 'teater atau bioskop'],
                ['journal, shelf, bindery, waiting list', 'perpustakaan'],
                ['student card, form, borrow equipment', 'loket peminjaman peralatan kampus'],
                ['client, floor plan, charge extra, rush', 'kantor arsitek atau konsultan desain'],
                ['soil test, foundation, revise the design, piles', 'insinyur sipil / struktural'],
                ['prescription, dosage, pharmacy', 'dokter atau apoteker']
              ]
            }
          },
          { tip: 'Jika opsi berupa tempat, cari kata benda khas tempat itu. Jika opsi berupa profesi, cari tugas utama yang sedang dilakukan pembicara.' }
        ]
      },
      {
        judul: 'Apa yang akan terjadi berikutnya',
        blok: [
          { p: 'Pertanyaan "What will the ... probably do next?" menuntut tindakan yang logis setelah percakapan berakhir. Sinyalnya biasanya berupa kalimat terakhir: ajakan, rencana, atau kesimpulan.' },
          {
            ul: [
              '"Then let\'s move the workshop to the main auditorium." → memindahkan acara ke ruang yang lebih besar.',
              '"I\'ll call the maintenance team." → menghubungi tim perawatan.',
              '"Let\'s inform the city office and reschedule." → menghubungi kantor kota.',
              '"Why not check the website?" → mencari informasi di situs web.'
            ]
          },
          { awas: 'Pilih tindakan yang benar-benar diungkapkan atau disepakati di akhir. Opsi yang terdengar masuk akal tetapi tidak disebut adalah pengecoh.' }
        ]
      },
      {
        judul: 'Langkah menjawab',
        blok: [
          {
            ol: [
              '**Kumpulkan petunjuk.** Catat benda, jabatan, dan tugas yang disebut.',
              '**Simpulkan tempat atau profesi.** Cocokkan petunjuk dengan opsi, lalu buang opsi yang hanya cocok dengan satu petunjuk.',
              '**Untuk pertanyaan "next", dengarkan kalimat terakhir.** Tandai kata "let\'s", "I\'ll", "we\'ll have to", atau "then".',
              '**Pastikan opsi tidak berlebihan.** "Move to a larger room" lebih tepat daripada "cancel the event" bila acara hanya dipindah.'
            ]
          }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-infer-01', jenis: 'audio', skrip: [
          { s: 'W', t: "I'd like to borrow the surveying equipment for Friday's field lab." },
          { s: 'M', t: "Sure. Fill out this form and leave your student card with me." },
          { s: 'N', t: "Where does this conversation probably take place?" }
        ]
      },
      {
        id: 'toefl-lis-infer-02', jenis: 'audio', skrip: [
          { s: 'M', t: "The soil test shows the ground is too soft for the original foundation." },
          { s: 'W', t: "Then I'll revise the design and use deeper piles." },
          { s: 'N', t: "Who is the woman probably?" }
        ]
      },
      {
        id: 'toefl-lis-infer-03', jenis: 'audio', skrip: [
          { s: 'W', t: "The conference hall is too small for three hundred guests." },
          { s: 'M', t: "Then we'll have to move the workshop to the main auditorium." },
          { s: 'N', t: "What will the man probably do next?" }
        ]
      },
      {
        id: 'toefl-lis-infer-04', jenis: 'audio', skrip: [
          { s: 'M', t: "Your ticket, please. Your seat is in row F, near the aisle." },
          { s: 'W', t: "Thank you. Is it okay if I bring my drink inside?" },
          { s: 'N', t: "Where does this conversation probably take place?" }
        ]
      },
      {
        id: 'toefl-lis-infer-05', jenis: 'audio', skrip: [
          { s: 'W', t: "The client wants the floor plan changed before Monday." },
          { s: 'M', t: "We can do it, but we'll need to charge extra for the rush." },
          { s: 'N', t: "Where does this conversation most likely take place?" }
        ]
      },
      {
        id: 'toefl-lis-infer-06', jenis: 'audio', skrip: [
          { s: 'M', t: "I'm afraid the bridge inspection team can't start until the river level drops." },
          { s: 'W', t: "Then let's inform the city office and reschedule for next week." },
          { s: 'N', t: "What will the woman probably do next?" }
        ]
      },
      {
        id: 'toefl-lis-infer-07', jenis: 'audio', skrip: [
          { s: 'W', t: "I'm looking for the journal Structural Safety. The shelf says it should be here." },
          { s: 'M', t: "It's at the bindery until next week. I can put your name on the waiting list." },
          { s: 'N', t: "Where does this conversation probably take place?" }
        ]
      },
      {
        id: 'toefl-lis-infer-08', jenis: 'audio', skrip: [
          { s: 'M', t: "Are we still meeting the supplier at nine tomorrow?" },
          { s: 'W', t: "Didn't you see the email? She pushed it back to eleven." },
          { s: 'N', t: "What does the woman imply?" }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-infer-q01', level: 'mudah', stimulus: 'toefl-lis-infer-01',
        tanya: 'Where does this conversation probably take place?',
        opsi: [
          'At a campus equipment desk',
          'At a library circulation desk',
          'In a professor\'s office',
          'At a construction site'
        ],
        kunci: 0,
        bahas: [
          'Wanita ingin meminjam peralatan survei, dan pria meminta formulir serta kartu mahasiswa.',
          'Kombinasi "borrow equipment" dan "student card" menunjukkan loket peminjaman peralatan kampus; opsi A benar.',
          'B kurang tepat karena tidak ada buku atau rak. C dan D tidak didukung petunjuk apa pun.'
        ],
        arti: [['surveying equipment', 'peralatan survei'], ['fill out a form', 'mengisi formulir']]
      },
      {
        id: 'toefl-lis-infer-q02', level: 'sedang', stimulus: 'toefl-lis-infer-02',
        tanya: 'Who is the woman probably?',
        opsi: [
          'A lab assistant',
          'A construction manager',
          'A structural engineer',
          'A real estate agent'
        ],
        kunci: 2,
        bahas: [
          'Pria melaporkan hasil uji tanah, lalu wanita berkata ia akan merevisi desain dan memakai tiang pancang lebih dalam.',
          'Tugas merevisi desain fondasi adalah pekerjaan insinyur struktural; opsi C benar.',
          'A salah karena ia yang merevisi desain, bukan sekadar menguji sampel. B dan D tidak berhubungan dengan desain fondasi.'
        ],
        arti: [['soil test', 'uji tanah'], ['foundation', 'pondasi'], ['pile', 'tiang pancang'], ['revise', 'merevisi']]
      },
      {
        id: 'toefl-lis-infer-q03', level: 'mudah', stimulus: 'toefl-lis-infer-03',
        tanya: 'What will the man probably do next?',
        opsi: [
          'Cancel the workshop.',
          'Reduce the number of guests.',
          'Move the workshop to a larger room.',
          'Move the workshop to another city.'
        ],
        kunci: 2,
        bahas: [
          'Pria berkata "we\'ll have to move the workshop to the main auditorium" karena ruang konferensi terlalu kecil.',
          'Auditorium utama lebih besar, jadi opsi C benar.',
          'A dan B tidak disebut. D adalah jebakan kata "move" yang diartikan pindah kota.'
        ],
        arti: [['conference hall', 'ruang konferensi'], ['auditorium', 'aula besar'], ['workshop', 'lokakarya / pelatihan']]
      },
      {
        id: 'toefl-lis-infer-q04', level: 'mudah', stimulus: 'toefl-lis-infer-04',
        tanya: 'Where does this conversation probably take place?',
        opsi: [
          'At a train station',
          'At a theater entrance',
          'At a cafeteria',
          'At a hotel front desk'
        ],
        kunci: 1,
        bahas: [
          'Pria meminta tiket dan menyebut kursi "row F, near the aisle", sedangkan wanita bertanya apakah boleh membawa minuman masuk.',
          'Petunjuk tiket, nomor baris, dan larangan/izin minuman khas pintu masuk teater atau bioskop; opsi B benar.',
          'A tidak cocok dengan nomor baris. C dan D tidak didukung petunjuk.'
        ],
        arti: [['aisle', 'lorong antarbaris kursi'], ['row', 'baris']]
      },
      {
        id: 'toefl-lis-infer-q05', level: 'sedang', stimulus: 'toefl-lis-infer-05',
        tanya: 'Where does this conversation most likely take place?',
        opsi: [
          'At an architecture firm',
          'At a bank',
          'At a city planning office',
          'At a furniture store'
        ],
        kunci: 0,
        bahas: [
          'Pembicara membahas permintaan klien untuk mengubah floor plan dan biaya tambahan karena pengerjaan cepat.',
          'Klien, floor plan, dan biaya tambahan menunjukkan kantor jasa desain atau arsitektur; opsi A benar.',
          'C bisa menggoda karena ada "floor plan", tetapi kantor perencanaan kota tidak menarik biaya tambahan dari klien. B dan D tidak cocok.'
        ],
        arti: [['floor plan', 'denah lantai'], ['charge extra', 'mengenakan biaya tambahan'], ['rush', 'pengerjaan cepat']]
      },
      {
        id: 'toefl-lis-infer-q06', level: 'sedang', stimulus: 'toefl-lis-infer-06',
        tanya: 'What will the woman probably do next?',
        opsi: [
          'Inspect the bridge herself.',
          'Ask the team to work in the rain.',
          'Cancel the inspection permanently.',
          'Contact the city office about rescheduling.'
        ],
        kunci: 3,
        bahas: [
          'Wanita berkata "let\'s inform the city office and reschedule for next week".',
          'Tindakan berikutnya adalah menghubungi kantor kota untuk menjadwalkan ulang; opsi D benar.',
          'A, B, dan C bertentangan dengan usulannya untuk menunda sampai air sungai turun.'
        ],
        arti: [['inspection', 'pemeriksaan / inspeksi'], ['reschedule', 'menjadwalkan ulang']]
      },
      {
        id: 'toefl-lis-infer-q07', level: 'sedang', stimulus: 'toefl-lis-infer-07',
        tanya: 'Where does this conversation probably take place?',
        opsi: [
          'At a bookstore',
          'At a library',
          'At a printing shop',
          'At a post office'
        ],
        kunci: 1,
        bahas: [
          'Wanita mencari jurnal di rak, dan pria menyebut jurnal itu sedang di bindery serta menawarkan waiting list.',
          'Rak, penjilidan, dan daftar tunggu adalah layanan perpustakaan; opsi B benar.',
          'C menggoda karena ada "bindery", tetapi daftar tunggu dan pencarian di rak menunjukkan perpustakaan. A dan D tidak cocok.'
        ],
        arti: [['bindery', 'tempat penjilidan'], ['waiting list', 'daftar tunggu']]
      },
      {
        id: 'toefl-lis-infer-q08', level: 'sulit', stimulus: 'toefl-lis-infer-08',
        tanya: 'What does the woman imply?',
        opsi: [
          'The supplier canceled the meeting.',
          'The meeting was moved to an earlier time.',
          'The meeting will start later than planned.',
          'She has not read the email.'
        ],
        kunci: 2,
        bahas: [
          'Wanita bertanya "Didn\'t you see the email?" lalu berkata "She pushed it back to eleven".',
          '"Pushed it back" berarti diundur, sehingga pertemuan dimulai lebih siang dari rencana pukul sembilan; opsi C benar.',
          'A salah karena pertemuan hanya diundur. B berlawanan dengan "pushed back". D salah karena wanita jelas sudah membaca email itu.'
        ],
        arti: [['push back', 'menunda / mengundurkan waktu'], ['supplier', 'pemasok']]
      }
    ]
  },

  // ───────────────────────── 5. PART B: PERCAKAPAN ─────────────────────────
  {
    id: 'part-b-conversation',
    judul: 'Part B: Percakapan Panjang di Kampus',
    ringkas: 'Menyimak percakapan kampus yang lebih panjang, mencatat poin penting, dan menjawab empat pertanyaan yang mengikuti tiap percakapan.',
    materi: [
      {
        judul: 'Apa yang diuji Part B',
        blok: [
          { p: 'Part B berisi percakapan yang lebih panjang, biasanya antara dua mahasiswa atau mahasiswa dan staf/dosen, dengan latar kehidupan kampus. Setelah audio selesai, ada beberapa pertanyaan berurutan yang umumnya mengikuti urutan isi percakapan.' },
          {
            ul: [
              'Pertanyaan pertama sering tentang **topik utama** atau **hubungan peran** pembicara.',
              'Pertanyaan tengah menanyakan **detail**, **alasan**, dan **masalah** yang dibahas.',
              'Pertanyaan terakhir sering menanyakan **sikap**, **saran**, atau **langkah berikutnya**.',
              'Opsi sudah tercetak di buku soal, jadi manfaatkan waktu sebelum audio untuk membaca dan menandai kata kunci.'
            ]
          },
          { tip: 'Sebelum audio, baca pertanyaan pertama dan opsi jawabannya. Dari opsi Anda bisa menebak apakah percakapan terjadi di perpustakaan, kantor dosen, atau kegiatan kampus.' }
        ]
      },
      {
        judul: 'Cara mencatat yang efektif',
        blok: [
          { p: 'Anda tidak perlu menulis setiap kata. Catat kata benda, angka, jabatan, dan hubungan sebab-akibat dengan singkatan. Satu baris untuk satu poin, lalu beri tanda saat pembicara mengoreksi atau menambah informasi.' },
          {
            tabel: {
              kolom: ['Jenis informasi', 'Yang dicatat', 'Contoh catatan'],
              baris: [
                ['Topik / masalah', '3–5 kata kunci', 'rain garden, courtyard floods'],
                ['Alasan', 'kata setelah because, since, so', 'clay → water sits'],
                ['Saran', 'kata setelah why not, how about', 'ask Prof. Hanafi'],
                ['Koreksi', 'kata setelah actually, but', 'letter missing, deadline Friday'],
                ['Langkah berikutnya', 'kata setelah let\'s, I\'ll, we\'ll', 'measure tomorrow noon']
              ]
            }
          },
          { awas: 'Jangan tertulis terlalu lama. Jika ketinggalan satu kalimat, lepaskan dan segera kembali mendengarkan; kejar informasi yang ditanyakan, bukan setiap kata.' }
        ]
      },
      {
        judul: 'Pola pertanyaan dan jebakan',
        blok: [
          {
            tabel: {
              kolom: ['Pertanyaan', 'Yang perlu didengar', 'Jebakan umum'],
              baris: [
                ['Why does the student see the professor?', 'keluhan atau kebutuhan di awal', 'opsi yang menyebut topik yang hanya disinggung'],
                ['What does the professor suggest?', 'why not, how about, should, might want to', 'saran yang ditolak lalu diganti'],
                ['What does the woman imply?', 'nada bicara, penolakan halus, koreksi', 'arti harfiah kata terakhir'],
                ['What will the student do next?', 'kalimat penutup, let\'s, I\'ll', 'rencana yang tidak jadi dilakukan'],
                ['What is the main topic?', 'gambaran keseluruhan awal–akhir', 'detail yang disebut sekali']
              ]
            }
          },
          { tip: 'Jawaban benar selalu didukung lebih dari satu petunjuk atau dinyatakan ulang dengan kata berbeda. Opsi yang hanya mengambil satu kata dari audio hampir selalu pengecoh.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-conv-01', jenis: 'audio', skrip: [
          { s: 'N', t: "Listen to a conversation between two students." },
          { s: 'M', t: "Did you see the email from the sustainability office? They want students to propose a project for the courtyard behind the library." },
          { s: 'W', t: "I did. I was thinking about a rain garden. The courtyard floods every time it rains hard." },
          { s: 'M', t: "That's a great idea. But the soil there is mostly clay, so water just sits on top." },
          { s: 'W', t: "Right. We'd need to dig out some of the clay and add gravel and plants that like wet roots." },
          { s: 'M', t: "Professor Hanafi teaches a course on stormwater management. Maybe she'd let us use her lab to test the soil." },
          { s: 'W', t: "Even better. She mentioned last week that the city gives small grants for campus projects like this." },
          { s: 'M', t: "So we could ask her for a letter of support and apply for the grant." },
          { s: 'W', t: "Let's do that. I'll write the project description, and you can make the planting diagram." },
          { s: 'M', t: "Deal. Can we meet at the courtyard tomorrow at noon to measure it?" },
          { s: 'W', t: "Noon works. I'll bring a tape measure and my camera." }
        ]
      },
      {
        id: 'toefl-lis-conv-02', jenis: 'audio', skrip: [
          { s: 'N', t: "Listen to a conversation between a student and a professor." },
          { s: 'W', t: "Professor Nolan, I'm finalizing my application for the summer internship at the bridge engineering firm, and I noticed something is missing." },
          { s: 'M', t: "Let me pull up your file. Ah, yes. Everything is in except one recommendation letter." },
          { s: 'W', t: "Right. I asked Dr. Sato last month, but she's been traveling and hasn't uploaded it. The deadline is Friday." },
          { s: 'M', t: "I know Dr. Sato. She's usually very reliable. Has she replied to your reminders?" },
          { s: 'W', t: "She did. She said she'd finish it by Wednesday, but she also asked if someone else could write it in case she can't." },
          { s: 'M', t: "I can write one for you. I've had you in two classes, so I know your lab work well." },
          { s: 'W', t: "That would be wonderful. Should I still keep Dr. Sato's letter if it arrives?" },
          { s: 'M', t: "Yes, two letters won't hurt. Just email me the internship details and your resume today, and I'll submit mine by Thursday." },
          { s: 'W', t: "I'll send them as soon as I get back to my dorm. Thank you so much." },
          { s: 'M', t: "You're welcome. Good luck with the application." }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-conv-q01', level: 'mudah', stimulus: 'toefl-lis-conv-01',
        tanya: 'What are the speakers mainly discussing?',
        opsi: [
          'A course on stormwater management',
          'A plan to build a rain garden in a campus courtyard',
          'The repair of the library basement',
          'A city park project'
        ],
        kunci: 1,
        bahas: [
          'Kedua pembicara membahas usulan proyek dari sustainability office, lalu wanita mengusulkan rain garden untuk mengatasi genangan di halaman belakang perpustakaan.',
          'Opsi B benar: rencana membuat rain garden di halaman kampus.',
          'A hanya disebut sebagai mata kuliah Profesor Hanafi. C salah karena yang tergenang adalah halaman, bukan basement perpustakaan. D salah karena hibah kota ditujukan untuk proyek kampus.'
        ],
        arti: [['rain garden', 'taman resapan air hujan'], ['courtyard', 'halaman dalam'], ['flood', 'tergenang / banjir']]
      },
      {
        id: 'toefl-lis-conv-q02', level: 'sedang', stimulus: 'toefl-lis-conv-01',
        tanya: 'Why is the soil in the courtyard a problem?',
        opsi: [
          'It is too rocky to dig.',
          'It contains too much salt.',
          'It does not drain well.',
          'It is full of old tree roots.'
        ],
        kunci: 2,
        bahas: [
          'Pria berkata tanahnya sebagian besar liat ("mostly clay"), sehingga air menggenang di permukaan.',
          'Artinya air sulit meresap; opsi C benar.',
          'A, B, dan D tidak disebut. Wanita memang berencana menggali sebagian liat dan menambah kerikil, tetapi masalah utamanya adalah daya resap tanah.'
        ],
        arti: [['clay', 'tanah liat'], ['drain', 'meresap / mengalirkan air'], ['gravel', 'kerikil']]
      },
      {
        id: 'toefl-lis-conv-q03', level: 'sedang', stimulus: 'toefl-lis-conv-01',
        tanya: 'Why does the man mention Professor Hanafi?',
        opsi: [
          'She sent the email from the sustainability office.',
          'She could help them test the soil and support their grant application.',
          'She is in charge of the city grant program.',
          'She has already built a rain garden on campus.'
        ],
        kunci: 1,
        bahas: [
          'Pria menyebut Profesor Hanafi sebagai pengajar stormwater management yang mungkin mengizinkan mereka memakai lab untuk menguji tanah.',
          'Wanita lalu mengaitkannya dengan surat dukungan untuk hibah kota, jadi opsi B benar.',
          'A salah karena email berasal dari sustainability office. C dan D tidak disebut.'
        ],
        arti: [['stormwater', 'air hujan limpasan'], ['grant', 'hibah'], ['letter of support', 'surat dukungan']]
      },
      {
        id: 'toefl-lis-conv-q04', level: 'mudah', stimulus: 'toefl-lis-conv-01',
        tanya: 'What will the speakers probably do tomorrow at noon?',
        opsi: [
          'Meet Professor Hanafi in her lab',
          'Send the grant application',
          'Plant the rain garden',
          'Measure the courtyard'
        ],
        kunci: 3,
        bahas: [
          'Pria mengajak bertemu di halaman besok siang untuk mengukurnya, dan wanita menyetujui sambil membawa meteran serta kamera.',
          'Opsi D benar: mereka akan mengukur halaman.',
          'A belum dijadwalkan. B baru rencana setelah surat dukungan. C terlalu jauh; besok mereka baru mengukur.'
        ],
        arti: [['tape measure', 'meteran'], ['measure', 'mengukur']]
      },
      {
        id: 'toefl-lis-conv-q05', level: 'mudah', stimulus: 'toefl-lis-conv-02',
        tanya: 'Why does the student visit the professor?',
        opsi: [
          'Her internship application is missing a recommendation letter.',
          'She wants to apply for a job in the bridge engineering firm.',
          'She needs help choosing her summer courses.',
          'Her application was rejected by the internship coordinator.'
        ],
        kunci: 0,
        bahas: [
          'Wanita datang karena sedang merampungkan aplikasi magang dan menyadari ada yang kurang.',
          'Profesor lalu menemukan bahwa satu surat rekomendasi belum masuk; opsi A benar.',
          'B salah karena ia sudah mengajukan aplikasi magang, bukan melamar pekerjaan. C dan D tidak disebut.'
        ],
        arti: [['finalize', 'merampungkan'], ['internship', 'magang'], ['recommendation letter', 'surat rekomendasi']]
      },
      {
        id: 'toefl-lis-conv-q06', level: 'sedang', stimulus: 'toefl-lis-conv-02',
        tanya: 'What does the student say about Dr. Sato?',
        opsi: [
          'She refused to write the letter.',
          'She has already uploaded the letter.',
          'She may not be able to finish the letter on time.',
          'She asked the professor to write the letter for her.'
        ],
        kunci: 2,
        bahas: [
          'Wanita menjelaskan Dr. Sato sedang bepergian dan belum mengunggah suratnya, meski berjanji selesai hari Rabu.',
          'Dr. Sato juga menanyakan kemungkinan orang lain menulis surat itu jika ia tidak sempat, jadi opsi C benar.',
          'A salah karena ia tidak menolak. B bertentangan dengan "hasn\'t uploaded it". D salah karena Dr. Sato hanya menanyakan kemungkinan itu, bukan meminta Profesor Nolan secara langsung.'
        ],
        arti: [['upload', 'mengunggah'], ['reliable', 'dapat diandalkan'], ['reminder', 'pengingat']]
      },
      {
        id: 'toefl-lis-conv-q07', level: 'sedang', stimulus: 'toefl-lis-conv-02',
        tanya: 'What does the professor offer to do?',
        opsi: [
          'Contact Dr. Sato about the deadline',
          'Write a recommendation letter for the student',
          'Extend the internship deadline',
          'Review the student\'s resume'
        ],
        kunci: 1,
        bahas: [
          'Profesor berkata "I can write one for you" karena ia sudah mengajar mahasiswa itu di dua kelas.',
          'Opsi B benar: ia menawarkan menulis surat rekomendasi.',
          'A dan C tidak disebut. D salah karena ia hanya meminta resume dikirim, bukan menawarkan merevisinya.'
        ],
        arti: [['offer', 'menawarkan'], ['resume', 'daftar riwayat hidup']]
      },
      {
        id: 'toefl-lis-conv-q08', level: 'sulit', stimulus: 'toefl-lis-conv-02',
        tanya: 'What will the student do next?',
        opsi: [
          'Ask Dr. Sato to stop writing the letter',
          'Go to the internship office to submit a form',
          'Meet the professor on Thursday',
          'Email the internship details and her resume'
        ],
        kunci: 3,
        bahas: [
          'Profesor meminta mahasiswa mengirim detail magang dan resume hari itu, dan wanita menjawab akan mengirimnya begitu kembali ke asrama.',
          'Opsi D benar: mengirim detail magang dan resume.',
          'A salah karena surat Dr. Sato tetap boleh dipakai. B dan C tidak disebut; Profesor yang akan mengirim surat pada hari Kamis, bukan mahasiswa yang menemuinya.'
        ],
        arti: [['dorm', 'asrama'], ['submit', 'mengirim / menyerahkan']]
      }
    ]
  },

  // ───────────────────────── 6. PART C: TALK / LECTURE ─────────────────────────
  {
    id: 'part-c-talk',
    judul: 'Part C: Ceramah dan Kuliah Akademik',
    ringkas: 'Mencatat struktur ceramah akademik, mengenali kata transisi, dan menjawab pertanyaan tentang ide utama, detail, dan inferensi.',
    materi: [
      {
        judul: 'Apa yang diuji Part C',
        blok: [
          { p: 'Part C berisi ceramah atau talk akademik satu pembicara yang cukup panjang, diikuti beberapa pertanyaan. Isinya bisa berupa kuliah ilmu alam, teknik, sejarah, atau sosial, dan sering memuat istilah khusus yang justru dijelaskan oleh pembicara.' },
          {
            ul: [
              '**Ide utama:** disampaikan di awal atau disimpulkan di akhir.',
              '**Detail penting:** definisi, angka, contoh, perbandingan, dan langkah proses.',
              '**Inferensi:** hubungan sebab-akibat atau kesimpulan yang tidak dinyatakan persis.',
              '**Kosakata:** kata sulit yang maknanya bisa ditebak dari konteks atau penjelasan setelahnya.'
            ]
          },
          { tip: 'Dengarkan kalimat pertama dengan saksama. Pembicara hampir selalu menyebut topik kuliah di kalimat pembuka.' }
        ]
      },
      {
        judul: 'Teknik mencatat ceramah',
        blok: [
          { p: 'Gunakan format kerangka: ide utama di kiri, lalu poin pendukung bernomor di bawahnya. Tulis kata kunci, tanda panah untuk sebab-akibat, dan singkatan yang Anda pahami sendiri.' },
          {
            tabel: {
              kolom: ['Sinyal dalam ceramah', 'Fungsi', 'Contoh catatan'],
              baris: [
                ['Today we\'ll look at ...', 'topik utama', 'cracks in concrete'],
                ['is defined as / refers to', 'definisi', 'thermal cracking = tension tears'],
                ['for example / for instance', 'contoh', 'dams, bridge decks'],
                ['however / but / on the other hand', 'pertentangan', 'catch: only at certain speeds'],
                ['as a result / therefore / so', 'akibat', 'less drag → less fuel'],
                ['in the next week / finally', 'urutan atau penutup', 'review next time']
              ]
            }
          },
          { awas: 'Jangan menulis kalimat lengkap. Jika pembicara memberi contoh panjang, catat hanya kategorinya; pertanyaan biasanya menanyakan fungsi contoh, bukan semua detailnya.' }
        ]
      },
      {
        judul: 'Langkah menjawab',
        blok: [
          {
            ol: [
              '**Baca opsi sebelum audio.** Opsi yang mirip satu sama lain menunjukkan pertanyaan detail; opsi yang berbentuk pernyataan umum menunjukkan pertanyaan ide utama.',
              '**Catat kerangka.** Tulis topik, 2–3 poin utama, dan istilah kunci.',
              '**Kenali fungsi kata transisi.** "However" sering menandai pengecualian yang menjadi kunci jawaban.',
              '**Gunakan urutan pertanyaan.** Pertanyaan biasanya mengikuti alur ceramah dari awal ke akhir.'
            ]
          },
          { tip: 'Jika satu opsi memakai kata yang persis sama dengan audio tetapi tidak sesuai hubungan logisnya, periksa lagi. Jawaban benar sering berupa parafrase.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-lis-talk-01', jenis: 'audio', skrip: [
          { s: 'N', t: "Listen to part of a lecture in a civil engineering class." },
          { s: 'W', t: "Today we're going to talk about a problem that has troubled builders for as long as people have worked with concrete: cracking." },
          { s: 'W', t: "Concrete begins as a mixture of cement, water, sand, and gravel." },
          { s: 'W', t: "When water is added, the cement reacts with it in a process called hydration, and the mixture hardens into a solid." },
          { s: 'W', t: "But something interesting happens during the first few days." },
          { s: 'W', t: "The chemical reaction produces heat, and the concrete expands slightly." },
          { s: 'W', t: "As it cools and dries, it contracts." },
          { s: 'W', t: "If that contraction is held back by the ground or by steel bars inside the concrete, tension builds up, and the concrete can tear." },
          { s: 'W', t: "Engineers call this thermal cracking." },
          { s: 'W', t: "How do they prevent it? One common method is to pour concrete in smaller sections, leaving gaps that are filled in later." },
          { s: 'W', t: "Another method is to keep the surface moist for several days, so it dries slowly and evenly." },
          { s: 'W', t: "On large dams and bridge decks, engineers sometimes run cold water through pipes embedded in the concrete to control the temperature." },
          { s: 'W', t: "And on highways, they cut narrow grooves into the freshly hardened surface, so that any cracking happens in a planned line instead of randomly." },
          { s: 'W', t: "So next time you walk on a sidewalk and see those straight lines, remember: they're not just decoration." },
          { s: 'W', t: "They're part of the plan to keep the pavement from breaking." }
        ]
      },
      {
        id: 'toefl-lis-talk-02', jenis: 'audio', skrip: [
          { s: 'N', t: "Listen to part of a lecture in a naval architecture class." },
          { s: 'M', t: "Have you ever looked at the front of a large cargo ship and noticed a rounded bulge just below the waterline?" },
          { s: 'M', t: "That bulge is called a bulbous bow, and it's one of the most useful ideas in modern ship design." },
          { s: 'M', t: "To understand why, we have to think about the waves ships create as they move through the sea." },
          { s: 'M', t: "Normally, water piles up at the bow and creates a wave that pushes against the ship, and that wave slows the ship down." },
          { s: 'M', t: "A bulbous bow is shaped and positioned so that it creates a second wave of its own." },
          { s: 'M', t: "If the bow is designed correctly, the crest of one wave lines up with the trough of the other, and the two waves cancel each other out." },
          { s: 'M', t: "With less wave drag, the ship needs less fuel to travel at the same speed." },
          { s: 'M', t: "Engineers test different bow shapes using models in a long tank of water called a towing tank." },
          { s: 'M', t: "They measure the resistance of each model at different speeds before choosing a design." },
          { s: 'M', t: "There is a catch, though: a bulbous bow only saves energy at certain speeds." },
          { s: 'M', t: "At very low speeds or in rough seas, it can actually increase drag instead of reducing it." },
          { s: 'M', t: "That's why the shape of the bow is matched carefully to the speed and route the ship is expected to use." },
          { s: 'M', t: "So the next time you see one of those strange round noses, remember that it's doing quiet, invisible work under the water." }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-lis-talk-q01', level: 'mudah', stimulus: 'toefl-lis-talk-01',
        tanya: 'What is the lecture mainly about?',
        opsi: [
          'The history of concrete in bridge construction',
          'How to mix cement, sand, and gravel',
          'Why concrete cracks and how engineers control it',
          'The difference between concrete and steel'
        ],
        kunci: 2,
        bahas: [
          'Kuliah dibuka dengan masalah cracking pada beton, lalu menjelaskan penyebab thermal cracking dan beberapa cara mencegahnya.',
          'Opsi C benar: alasan beton retak dan cara insinyur mengendalikannya.',
          'A hanya sekilas saat menyebut bendungan dan jembatan. B terlalu sempit; campuran hanya pendahuluan. D tidak dibahas.'
        ],
        arti: [['crack', 'retak'], ['concrete', 'beton'], ['pavement', 'perkerasan jalan / trotoar']]
      },
      {
        id: 'toefl-lis-talk-q02', level: 'sedang', stimulus: 'toefl-lis-talk-01',
        tanya: 'According to the speaker, what causes thermal cracking?',
        opsi: [
          'Contraction that is resisted while the concrete cools creates tension.',
          'Steel bars rusting inside the concrete.',
          'Too much water mixing with the cement.',
          'Cold water flowing through pipes in the concrete.'
        ],
        kunci: 0,
        bahas: [
          'Pembicara menjelaskan bahwa reaksi kimia menghasilkan panas, lalu beton menyusut saat mendingin dan mengering.',
          'Jika penyusutan itu ditahan oleh tanah atau tulangan baja, timbul tegangan yang membuat beton sobek; opsi A benar.',
          'B dan C tidak disebut sebagai penyebab. D justru salah satu cara mengendalikan suhu pada bendungan dan jembatan.'
        ],
        arti: [['contraction', 'penyusutan'], ['steel bar', 'batang baja / tulangan'], ['tension', 'tegangan tarik']]
      },
      {
        id: 'toefl-lis-talk-q03', level: 'sedang', stimulus: 'toefl-lis-talk-01',
        tanya: 'Why should concrete surfaces be kept moist for several days?',
        opsi: [
          'So the cement reacts faster.',
          'So the concrete hardens before the steel is placed.',
          'So the surface changes color evenly.',
          'So the concrete dries slowly and evenly.'
        ],
        kunci: 3,
        bahas: [
          'Pembicara menyebut metode menjaga permukaan tetap lembap selama beberapa hari "so it dries slowly and evenly".',
          'Opsi D benar: agar beton mengering perlahan dan merata.',
          'A bertentangan karena yang ditekankan adalah pengeringan perlahan. B dan C tidak disebut.'
        ],
        arti: [['moist', 'lembap'], ['evenly', 'secara merata']]
      },
      {
        id: 'toefl-lis-talk-q04', level: 'sulit', stimulus: 'toefl-lis-talk-01',
        tanya: 'What is the purpose of the grooves cut into highways?',
        opsi: [
          'To hold the concrete sections together',
          'To make any cracking occur in planned lines',
          'To help water drain through the pavement',
          'To mark the lanes for drivers'
        ],
        kunci: 1,
        bahas: [
          'Pembicara berkata alur sempit dipotong pada permukaan agar retakan terjadi "in a planned line instead of randomly".',
          'Opsi B benar: membuat retakan mengikuti garis yang direncanakan.',
          'A salah karena fungsi penyambung bukan tujuan alur. C dan D tidak disebut; garis lurus di trotoar itu bukan hiasan, melainkan pengendali retak.'
        ],
        arti: [['groove', 'alur / takik'], ['harden', 'mengeras'], ['randomly', 'secara acak']]
      },
      {
        id: 'toefl-lis-talk-q05', level: 'mudah', stimulus: 'toefl-lis-talk-02',
        tanya: 'What is the lecture mainly about?',
        opsi: [
          'How cargo ships are loaded at port',
          'The history of shipbuilding in ancient times',
          'How a bulbous bow reduces drag and saves fuel',
          'Why ships travel faster in rough seas'
        ],
        kunci: 2,
        bahas: [
          'Kuliah membahas tonjolan bulat di haluan kapal, cara ia menciptakan gelombang kedua yang meniadakan gelombang pertama, dan pengaruhnya pada konsumsi bahan bakar.',
          'Opsi C benar: cara bulbous bow mengurangi hambatan dan menghemat bahan bakar.',
          'A dan B tidak dibahas. D salah karena justru disebut bahwa kondisi laut bergelombang dapat meningkatkan drag.'
        ],
        arti: [['bulbous bow', 'haluan berbentuk bulat (bulbous bow)'], ['drag', 'hambatan air'], ['cargo ship', 'kapal kargo']]
      },
      {
        id: 'toefl-lis-talk-q06', level: 'sedang', stimulus: 'toefl-lis-talk-02',
        tanya: 'What happens when the two waves cancel each other out?',
        opsi: [
          'The ship creates no waves at all.',
          'The ship needs more fuel to keep its speed.',
          'The ship becomes heavier at the bow.',
          'Wave drag is reduced, so the ship uses less fuel.'
        ],
        kunci: 3,
        bahas: [
          'Pembicara menjelaskan bahwa puncak satu gelombang bertemu lembah gelombang lain sehingga keduanya saling meniadakan.',
          'Akibatnya hambatan gelombang berkurang dan kapal membutuhkan lebih sedikit bahan bakar; opsi D benar.',
          'A terlalu mutlak; yang dihilangkan adalah efek gelombang yang saling meniadakan, bukan semua gelombang. B berlawanan dengan "less fuel". C tidak disebut.'
        ],
        arti: [['crest', 'puncak gelombang'], ['trough', 'lembah gelombang'], ['cancel out', 'saling meniadakan']]
      },
      {
        id: 'toefl-lis-talk-q07', level: 'sulit', stimulus: 'toefl-lis-talk-02',
        tanya: 'Why is a bulbous bow not always beneficial?',
        opsi: [
          'It only saves energy at certain speeds and can increase drag in rough seas.',
          'It is too expensive to build on modern ships.',
          'It only works on ships that travel in cold water.',
          'It makes the ship harder to steer at high speeds.'
        ],
        kunci: 0,
        bahas: [
          'Pembicara menyebut "There is a catch": bulbous bow hanya menghemat energi pada kecepatan tertentu.',
          'Pada kecepatan sangat rendah atau laut bergelombang, bentuk ini justru dapat menambah drag; opsi A benar.',
          'B, C, dan D tidak disebut. Kata "catch" adalah sinyal bahwa ada pengecualian penting.'
        ],
        arti: [['catch', 'syarat / hal yang perlu diwaspadai'], ['beneficial', 'menguntungkan'], ['rough seas', 'laut bergelombang']]
      },
      {
        id: 'toefl-lis-talk-q08', level: 'sedang', stimulus: 'toefl-lis-talk-02',
        tanya: 'How do engineers decide which bow shape to use?',
        opsi: [
          'They copy the bows of older cargo ships.',
          'They test models at different speeds in a towing tank.',
          'They ask captains which shape looks best.',
          'They calculate the weight of the cargo first.'
        ],
        kunci: 1,
        bahas: [
          'Pembicara menjelaskan insinyur menguji berbagai bentuk haluan memakai model di towing tank.',
          'Mereka mengukur hambatan setiap model pada kecepatan berbeda sebelum memilih desain; opsi B benar.',
          'A, C, dan D tidak disebut. Pengujian model justru menjadi dasar pemilihan bentuk haluan.'
        ],
        arti: [['towing tank', 'tangki uji tarik kapal'], ['resistance', 'hambatan'], ['model', 'model / prototipe kecil']]
      }
    ]
  }

]);
