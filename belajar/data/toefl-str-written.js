BELAJAR_TOPIK('toefl', 'STR', [
  // ───────────────────────────── 1. SUBJECT–VERB AGREEMENT ─────────────────────────────
  {
    id: 'subject-verb-agreement',
    judul: 'Subject–Verb Agreement',
    ringkas: 'Mencocokkan kata kerja dengan subjek inti, termasuk subjek tunggal berakhiran -s, frasa penyela, dan konstruksi neither … nor.',
    materi: [
      {
        judul: 'Prinsip dasar',
        blok: [
          { p: 'Kata kerja harus cocok dengan **subjek inti**, bukan dengan kata benda yang paling dekat. Sisipan seperti **of …**, **along with …**, **together with …**, **as well as …**, dan **including …** tidak mengubah jumlah subjek.' },
          {
            tabel: {
              kolom: ['Subjek inti', 'Kata kerja', 'Contoh benar'],
              baris: [
                ['Tunggal', 'is / was / has / verb + -s', 'The **report** on the new turbines **is** ready.'],
                ['Plural', 'are / were / have / verb dasar', 'The **turbines** in the new plant **are** efficient.'],
                ['Tunggal berakhiran -s (news, mathematics, economics)', 'kata kerja tunggal', 'The **news** about the merger **has** surprised everyone.'],
                ['Frasa of… setelah subjek', 'mengikuti subjek inti', 'The **collection** of rare manuscripts **was** damaged.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Pola lanjutan yang sering diuji',
        blok: [
          { ul: [
            '**There is / There are**: kata kerja mengikuti benda setelahnya. There **is** a reason vs There **are** several reasons.',
            '**Neither … nor / Either … or**: kata kerja mengikuti subjek terdekat. Neither the supervisor nor the technicians **were** aware…',
            '**A number of + plural** = banyak → kata kerja plural. **The number of + plural** = jumlah → kata kerja tunggal.',
            '**One of the + plural noun**: subjek intinya "One" → kata kerja tunggal. One of the reasons **is** the weather.',
            '**Each / every / everyone** → tunggal: Each of the pilots **has** passed.'
          ] },
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['The list of candidates have been posted.', 'The list of candidates has been posted.', 'Subjek inti "list" tunggal.'],
                ['There is several reasons.', 'There are several reasons.', '"several reasons" plural.'],
                ['A number of factors has forced…', 'A number of factors have forced…', '"a number of" = banyak → plural.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Temukan subjek inti tiap klausa lebih dulu (buang frasa of…, along with…, including…), lalu cocokkan dengan kata kerja. Subjek dan kata kerja sering dipisah frasa panjang.' },
          { awas: 'Jangan terkecoh kata benda yang menempel pada kata kerja. Pada "The quality of the materials depends on…", penentunya adalah "quality" (tunggal), bukan "materials". Sebaliknya "The results of the test show…" memakai "results" (plural).' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-sva-01',
        level: 'mudah',
        tanya: 'The [[collection]] [[were]] [[damaged]] by floodwater that entered the [[library]] last year.',
        opsi: ['collection', 'were', 'damaged', 'library'],
        kunci: 1,
        bahas: [
          'Subjek inti adalah "The collection" (tunggal), sehingga kata kerja bantu harus "was", bukan "were".',
          '"collection" adalah noun tunggal yang benar; "damaged" adalah past participle pada kalimat pasif "was damaged"; "library" adalah noun setelah "the" dan pelengkap "entered".'
        ],
        trik: 'Subjek tunggal → was, bukan were.'
      },
      {
        id: 'toefl-str-sva-02',
        level: 'mudah',
        tanya: '[[There is]] several [[reasons]] why the [[committee]] postponed [[its]] final decision.',
        opsi: ['There is', 'reasons', 'committee', 'its'],
        kunci: 0,
        bahas: [
          '"several reasons" adalah subjek plural, jadi konstruksi yang benar adalah "There are", bukan "There is".',
          '"reasons" plural sudah tepat setelah "several"; "committee" tunggal sebagai subjek klausa "why"; "its" cocok dengan "committee" yang tunggal.'
        ],
        trik: 'There is/are mengikuti noun setelahnya.'
      },
      {
        id: 'toefl-str-sva-03',
        level: 'sedang',
        tanya: '[[Neither the supervisor nor the technicians]] [[was]] aware of the [[safety]] violation during the [[inspection]].',
        opsi: ['Neither the supervisor nor the technicians', 'was', 'safety', 'inspection'],
        kunci: 1,
        bahas: [
          'Pada "neither … nor", kata kerja mengikuti subjek yang paling dekat, yaitu "the technicians" (plural), sehingga harus "were".',
          'Frasa subjek gabungan sudah benar; "safety" adalah noun penjelas "violation"; "inspection" adalah noun setelah "during".'
        ],
        trik: 'Neither…nor → cocokkan dengan subjek kedua.'
      },
      {
        id: 'toefl-str-sva-04',
        level: 'sedang',
        tanya: 'The list of [[candidates]] who [[passed]] the written test [[for the position]] [[have been]] posted on the bulletin board.',
        opsi: ['candidates', 'passed', 'for the position', 'have been'],
        kunci: 3,
        bahas: [
          'Subjek inti adalah "The list" (tunggal), sehingga bentuk yang benar adalah "has been posted", bukan "have been".',
          '"candidates" plural benar setelah "of"; "passed" adalah kata kerja past untuk "who" yang merujuk pada "candidates"; "for the position" adalah frasa preposisi yang benar.'
        ],
        trik: 'The list of … → has, bukan have.'
      },
      {
        id: 'toefl-str-sva-05',
        level: 'sedang',
        tanya: 'The news about the merger [[of the two shipping companies]] [[have]] surprised [[everyone]] in the [[industry]].',
        opsi: ['of the two shipping companies', 'have', 'everyone', 'industry'],
        kunci: 1,
        bahas: [
          '"news" adalah noun tunggal meskipun berakhiran -s, sehingga kata kerja yang benar adalah "has".',
          '"of the two shipping companies" hanya frasa preposisi penyela; "everyone" adalah objek tunggal yang tepat; "industry" adalah noun setelah "the".'
        ],
        trik: 'News, mathematics, economics → tunggal.'
      },
      {
        id: 'toefl-str-sva-06',
        level: 'sulit',
        tanya: 'A [[number]] of [[factors]], including the weather and the availability of cranes, [[has]] forced the contractor [[to revise]] the schedule.',
        opsi: ['number', 'factors', 'has', 'to revise'],
        kunci: 2,
        bahas: [
          '"A number of" berarti "banyak" dan diikuti subjek plural "factors", sehingga kata kerja yang benar adalah "have", bukan "has".',
          '"number" adalah bagian idiom yang benar; "factors" plural sesuai; "to revise" adalah infinitive setelah "forced the contractor".',
          'Bandingkan dengan "The number of factors has…" yang berarti "jumlah faktor" dan memakai kata kerja tunggal.'
        ],
        trik: 'A number of = banyak (plural); the number of = jumlah (tunggal).'
      }
    ]
  },

  // ───────────────────────────── 2. PARALLEL STRUCTURE ─────────────────────────────
  {
    id: 'parallel-structure',
    judul: 'Parallel Structure',
    ringkas: 'Menyusun unsur-unsur sejajar dalam daftar, pasangan korelatif, dan perbandingan.',
    materi: [
      {
        judul: 'Kesetaraan bentuk',
        blok: [
          { p: 'Unsur yang dihubungkan **and, or, but, rather than** harus berbentuk sama: sama-sama noun, sama-sama gerund, sama-sama infinitive, atau sama-sama adjective.' },
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Catatan'],
              baris: [
                ['to interpret, operating, and write', 'to interpret, operate, and write', 'Semua bentuk dasar setelah "to" yang sama.'],
                ['spent the afternoon paint', 'spent the afternoon painting', 'spend + waktu + V-ing.'],
                ['clear, concise, and they give details', 'clear, concise, and detailed', 'Sama-sama adjective.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Pasangan korelatif',
        blok: [
          { ul: [
            '**both … and**, **not only … but also**, **either … or**, **neither … nor** diikuti unsur dengan jenis yang sama.',
            '**Choose to do rather than (to) do** — kedua sisi berbentuk infinitive.',
            'Setelah **how to**, bentuk dasar bisa dibagi: how to check … and repair ….'
          ] },
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['not only describes … and also suggests', 'not only describes … but also suggests', 'Pasangan korelatif not only … but also.'],
                ['chose expanding … rather than to build', 'chose to expand … rather than to build', 'Kedua sisi infinitive.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Cari kata penghubung (and, or, but, rather than, both…and, not only…but also). Bandingkan bentuk kata tepat sebelum dan sesudahnya; jika berbeda, salah satunya kemungkinan kunci.' },
          { awas: 'Pada daftar tiga unsur, bandingkan unsur kedua dan ketiga dengan unsur pertama. Setelah "to" bersama, kata kerja kedua dan ketiga tidak perlu mengulang "to", tetapi bentuknya tetap harus dasar.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-paralel-01',
        level: 'mudah',
        tanya: 'The workshop [[teaches]] students to [[interpret]] technical drawings, [[operating]] surveying instruments, and [[write]] clear inspection reports.',
        opsi: ['teaches', 'interpret', 'operating', 'write'],
        kunci: 2,
        bahas: [
          '"operating" harus diubah menjadi "operate" agar sejajar dengan "interpret" dan "write" setelah "to".',
          '"teaches" cocok dengan subjek tunggal "The workshop"; "interpret" dan "write" sudah berbentuk dasar yang sejajar.'
        ],
        trik: 'Daftar setelah "to": V1, V1, V1.'
      },
      {
        id: 'toefl-str-paralel-02',
        level: 'mudah',
        tanya: '[[To lowering]] maintenance costs and [[to reduce]] fuel consumption [[are]] the main [[goals]] of the redesign.',
        opsi: ['To lowering', 'to reduce', 'are', 'goals'],
        kunci: 0,
        bahas: [
          '"To lowering" harus menjadi "To lower" agar sejajar dengan "to reduce" sebagai subjek kalimat.',
          '"to reduce" sudah benar berbentuk infinitive; "are" cocok dengan subjek gabungan plural; "goals" adalah noun plural yang tepat.'
        ],
        trik: 'Dua subjek yang dihubungkan "and" harus sama bentuk.'
      },
      {
        id: 'toefl-str-paralel-03',
        level: 'sedang',
        tanya: 'The safety manual [[advises]] workers [[to wear]] protective gloves, [[check]] the pressure regularly, and [[reporting]] any unusual noise immediately.',
        opsi: ['advises', 'to wear', 'check', 'reporting'],
        kunci: 3,
        bahas: [
          '"reporting" harus diubah menjadi "report" agar sejajar dengan "wear" dan "check" setelah "to".',
          '"advises" cocok dengan subjek tunggal "The safety manual"; "to wear" memulai rangkaian infinitive; "check" sudah berbentuk dasar yang sejajar.'
        ],
        trik: 'Unsur terakhir daftar sering menjadi kunci nonparalel.'
      },
      {
        id: 'toefl-str-paralel-04',
        level: 'sedang',
        tanya: 'The crew [[spent]] the afternoon [[paint]] the deck, [[checking]] the cables, and [[replacing]] the ropes.',
        opsi: ['spent', 'paint', 'checking', 'replacing'],
        kunci: 1,
        bahas: [
          '"paint" harus diubah menjadi "painting" karena pola "spend + waktu + V-ing" dan harus sejajar dengan "checking" serta "replacing".',
          '"spent" adalah past tense yang benar; "checking" dan "replacing" adalah gerund yang sejajar.'
        ],
        trik: 'spend + time + V-ing.'
      },
      {
        id: 'toefl-str-paralel-05',
        level: 'sedang',
        tanya: 'The instructor [[showed]] the trainees [[how to check]] the pressure gauge and [[repairing]] minor leaks [[safely]].',
        opsi: ['showed', 'how to check', 'repairing', 'safely'],
        kunci: 2,
        bahas: [
          '"repairing" harus diubah menjadi "repair" agar sejajar dengan "check" dalam frasa "how to check … and repair …".',
          '"showed" adalah past tense yang benar; "how to check" sudah tepat; "safely" adalah adverb yang menerangkan "repair".'
        ],
        trik: 'how to V1 … and V1.'
      },
      {
        id: 'toefl-str-paralel-06',
        level: 'sulit',
        tanya: 'The board [[chose]] [[expanding]] the dock rather than [[to build]] a new warehouse in the [[southern]] district.',
        opsi: ['chose', 'expanding', 'to build', 'southern'],
        kunci: 1,
        bahas: [
          '"expanding" harus diubah menjadi "to expand" agar sejajar dengan "to build" pada pasangan "choose to do X rather than to do Y".',
          '"chose" adalah past tense yang benar; "to build" sudah infinitive; "southern" adalah adjective yang tepat sebelum "district".'
        ],
        trik: 'choose to … rather than (to) …'
      }
    ]
  },

  // ───────────────────────────── 3. VERB TENSE & FORM ─────────────────────────────
  {
    id: 'verb-tense-form',
    judul: 'Verb Tense & Form',
    ringkas: 'Kesesuaian waktu kata kerja, bentuk past participle, dan bentuk dasar setelah modal.',
    materi: [
      {
        judul: 'Tenses inti',
        blok: [
          {
            tabel: {
              kolom: ['Pola', 'Fungsi', 'Contoh'],
              baris: [
                ['present perfect: has/have + V3', 'aksi selesai yang masih relevan', 'has chosen'],
                ['past perfect: had + V3', 'aksi selesai sebelum aksi past lain', 'had finished sebelum inspector arrived'],
                ['past continuous: was/were + V-ing', 'sedang berlangsung di masa lalu', 'were repairing'],
                ['future: will + V1', 'rencana masa depan', 'will inform'],
                ['if + past perfect, would have + V3', 'kondisi tidak nyata di masa lalu', 'had arrived → would have been repaired']
              ]
            }
          }
        ]
      },
      {
        judul: 'Jebakan bentuk',
        blok: [
          { ul: [
            '**Modal** (can, must, will, should, might) selalu diikuti **bentuk dasar**: must report, bukan must reports.',
            '**Present perfect** memakai past participle, bukan past tense: has chosen, bukan has chose; has written, bukan has wrote.',
            '**Klausa waktu** (when, after, as soon as, until) memakai present simple untuk makna masa depan: as soon as the manager returns, bukan will return.',
            '**Passive** memakai be + V3: was damaged, is expected, would have been repaired.'
          ] },
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['must reports', 'must report', 'modal + V1.'],
                ['has chose', 'has chosen', 'have/has + V3.'],
                ['as soon as he will return', 'as soon as he returns', 'present simple di klausa waktu.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Periksa pasangan auxiliary + verb: has/have + V3, modal + V1, was/were + V-ing. Lalu cek penanda waktu (by the time, after, when, as soon as) untuk menentukan tense.' },
          { awas: 'Frasa "by the time" atau "after" menuntut past perfect untuk aksi yang lebih dulu selesai, sedangkan "as soon as" menuntut present simple untuk masa depan. Jangan terkecoh kata berakhiran -ed yang berfungsi sebagai adjective atau participle.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-tense-01',
        level: 'mudah',
        tanya: 'The safety officer [[must]] [[reports]] any leakage to the supervisor [[immediately]] after [[discovering]] it.',
        opsi: ['must', 'reports', 'immediately', 'discovering'],
        kunci: 1,
        bahas: [
          '"reports" harus diubah menjadi "report" karena modal "must" selalu diikuti bentuk dasar.',
          '"must" adalah modal yang benar; "immediately" adalah adverb yang tepat; "discovering" adalah gerund setelah preposisi "after".'
        ],
        trik: 'Modal + V1, tanpa -s.'
      },
      {
        id: 'toefl-str-tense-02',
        level: 'mudah',
        tanya: 'By the time the inspector arrived, the crew [[has]] already [[finished]] [[repairing]] the [[leak]].',
        opsi: ['has', 'finished', 'repairing', 'leak'],
        kunci: 0,
        bahas: [
          '"has" harus diubah menjadi "had" karena aksi selesai sebelum aksi past lain ("arrived") → past perfect.',
          '"finished" adalah past participle yang benar untuk "had"; "repairing" adalah gerund setelah "finished"; "leak" adalah noun yang tepat.'
        ],
        trik: 'By the time + past → had + V3.'
      },
      {
        id: 'toefl-str-tense-03',
        level: 'sedang',
        tanya: 'The committee [[has]] [[chose]] the site for the new [[pier]] after [[visiting]] three neighboring ports.',
        opsi: ['has', 'chose', 'pier', 'visiting'],
        kunci: 1,
        bahas: [
          '"chose" harus diubah menjadi "chosen" karena present perfect memakai past participle: has chosen.',
          '"has" adalah auxiliary yang benar; "pier" adalah noun setelah "the"; "visiting" adalah gerund setelah "after".'
        ],
        trik: 'has/have + V3 (chosen, bukan chose).'
      },
      {
        id: 'toefl-str-tense-04',
        level: 'sedang',
        tanya: 'When the alarm [[rang]], the workers [[were]] [[repair]] the main generator, so they quickly [[shut]] it down.',
        opsi: ['rang', 'were', 'repair', 'shut'],
        kunci: 2,
        bahas: [
          '"repair" harus diubah menjadi "repairing" karena past continuous memakai were + V-ing untuk aksi yang sedang berlangsung.',
          '"rang" adalah past tense yang benar; "were" adalah auxiliary past continuous; "shut" adalah bentuk past tense yang tepat (shut–shut–shut).'
        ],
        trik: 'was/were + V-ing.'
      },
      {
        id: 'toefl-str-tense-05',
        level: 'sedang',
        tanya: 'The supervisor [[will]] [[inform]] the crew about the new schedule as soon as the manager [[will return]] from [[Jakarta]].',
        opsi: ['will', 'inform', 'will return', 'Jakarta'],
        kunci: 2,
        bahas: [
          '"will return" harus diubah menjadi "returns" karena klausa waktu setelah "as soon as" memakai present simple untuk makna masa depan.',
          '"will inform" adalah main clause yang benar; "inform" berbentuk dasar setelah "will"; "Jakarta" adalah nama tempat yang tepat.'
        ],
        trik: 'as soon as / when + present simple, bukan will.'
      },
      {
        id: 'toefl-str-tense-06',
        level: 'sulit',
        tanya: 'The main engine [[would have]] [[been]] [[repaired]] by now if the spare parts [[arrived]] on time.',
        opsi: ['would have', 'been', 'repaired', 'arrived'],
        kunci: 3,
        bahas: [
          '"arrived" harus diubah menjadi "had arrived" karena ini conditional tipe ketiga: if + past perfect, would have + V3.',
          '"would have been repaired" adalah bentuk passive perfect yang benar; "been" dan "repaired" membentuk passive; "on time" adalah frasa yang tepat.'
        ],
        trik: 'If + had + V3, would have + V3.'
      }
    ]
  },

  // ───────────────────────────── 4. WORD FORM ─────────────────────────────
  {
    id: 'word-form',
    judul: 'Word Form',
    ringkas: 'Memilih bentuk kata yang tepat — noun, verb, adjective, atau adverb — sesuai posisinya dalam kalimat.',
    materi: [
      {
        judul: 'Posisi dan bentuk',
        blok: [
          {
            tabel: {
              kolom: ['Posisi', 'Bentuk', 'Contoh'],
              baris: [
                ['Sebelum noun', 'adjective', 'an economical engine; a successful program'],
                ['Setelah be / linking verb', 'adjective', 'was accurate; is efficient'],
                ['Menerangkan kata kerja', 'adverb', 'checked carefully; considerably more efficient'],
                ['Setelah possessive / article', 'noun', 'his satisfaction; the development'],
                ['Setelah preposisi', 'noun / gerund', 'after visiting; lack of accuracy']
              ]
            }
          }
        ]
      },
      {
        judul: 'Kata yang sering tertukar',
        blok: [
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['checked careful', 'checked carefully', 'Menerangkan kata kerja → adverb.'],
                ['his satisfied', 'his satisfaction', 'Setelah possessive → noun.'],
                ['not accuracy enough', 'not accurate enough', 'Setelah be → adjective.'],
                ['construction purposefully', 'construction purposes', 'Frasa for … purposes = untuk keperluan.'],
                ['considerable more efficient', 'considerably more efficient', 'Adverb menerangkan comparative.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Lihat kata di kiri dan kanan segmen. Setelah be atau sebelum noun → curigai adjective; menerangkan verb → curigai adverb; setelah possessive → curigai noun.' },
          { awas: 'Bentuk -ly belum tentu adverb yang tepat (friendly, costly). Sebaliknya, adjective tidak boleh menerangkan verb. Pada kalimat pasif, past participle (damaged, appointed) sudah benar dan tidak perlu diubah.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-wform-01',
        level: 'mudah',
        tanya: 'The technician [[careful]] [[checked]] the welds before [[signing]] the [[inspection]] report.',
        opsi: ['careful', 'checked', 'signing', 'inspection'],
        kunci: 0,
        bahas: [
          '"careful" harus diubah menjadi "carefully" karena menerangkan kata kerja "checked".',
          '"checked" adalah past tense yang benar; "signing" adalah gerund setelah "before"; "inspection" adalah noun penjelas yang tepat.'
        ],
        trik: 'Verb + adverb (-ly).'
      },
      {
        id: 'toefl-str-wform-02',
        level: 'mudah',
        tanya: 'The chief engineer [[expressed]] his [[satisfied]] with the performance of the [[new]] propulsion [[system]].',
        opsi: ['expressed', 'satisfied', 'new', 'system'],
        kunci: 1,
        bahas: [
          '"satisfied" harus diubah menjadi "satisfaction" karena setelah possessive "his" diperlukan noun.',
          '"expressed" adalah verb yang benar; "new" adalah adjective sebelum "propulsion"; "system" adalah noun yang tepat.'
        ],
        trik: 'his + noun, bukan adjective.'
      },
      {
        id: 'toefl-str-wform-03',
        level: 'sedang',
        tanya: 'The company [[voted]] to [[adopt]] a [[success]] training program for new [[employees]].',
        opsi: ['voted', 'adopt', 'success', 'employees'],
        kunci: 2,
        bahas: [
          '"success" harus diubah menjadi "successful" karena menerangkan noun "training program".',
          '"voted" adalah past tense yang benar; "adopt" adalah bentuk dasar setelah "to"; "employees" adalah noun plural yang tepat.'
        ],
        trik: 'Sebelum noun → adjective (successful).'
      },
      {
        id: 'toefl-str-wform-04',
        level: 'sedang',
        tanya: 'The proposal [[was]] [[rejected]] because the cost estimate was not [[accuracy]] [[enough]].',
        opsi: ['was', 'rejected', 'accuracy', 'enough'],
        kunci: 2,
        bahas: [
          '"accuracy" harus diubah menjadi "accurate" karena setelah "was" diperlukan adjective (not accurate enough).',
          '"was rejected" adalah passive yang benar; "enough" menempati posisi yang tepat setelah adjective.'
        ],
        trik: 'be + adjective + enough.'
      },
      {
        id: 'toefl-str-wform-05',
        level: 'sedang',
        tanya: 'The factory [[produces]] a wide [[range]] of steel plates for shipbuilding and [[construction]] [[purposefully]].',
        opsi: ['produces', 'range', 'construction', 'purposefully'],
        kunci: 3,
        bahas: [
          '"purposefully" harus diubah menjadi "purposes" agar menjadi frasa noun "for shipbuilding and construction purposes".',
          '"produces" cocok dengan subjek tunggal "The factory"; "range" adalah noun dalam "a wide range of"; "construction" adalah noun penjelas yang tepat.'
        ],
        trik: 'for … purposes = untuk keperluan.'
      },
      {
        id: 'toefl-str-wform-06',
        level: 'sulit',
        tanya: 'The engineers found the new software [[considerable]] [[more efficient]] than the previous version, which [[saved]] the company a [[significant]] amount of time.',
        opsi: ['considerable', 'more efficient', 'saved', 'significant'],
        kunci: 0,
        bahas: [
          '"considerable" harus diubah menjadi "considerably" karena menerangkan comparative "more efficient".',
          '"more efficient" adalah comparative adjective yang benar; "saved" adalah verb untuk klausa relatif "which"; "significant" adalah adjective sebelum "amount".'
        ],
        trik: 'Adverb + comparative (considerably more efficient).'
      }
    ]
  },

  // ───────────────────────────── 5. PRONOUN ─────────────────────────────
  {
    id: 'pronoun',
    judul: 'Pronoun',
    ringkas: 'Memilih pronoun yang benar berdasarkan fungsi (subjek/objek), kesesuaian dengan antecedent, dan referensi yang jelas.',
    materi: [
      {
        judul: 'Case pronoun',
        blok: [
          {
            tabel: {
              kolom: ['Fungsi', 'Pronoun', 'Contoh'],
              baris: [
                ['Subjek', 'I, he, she, we, they', 'She and I reviewed the report.'],
                ['Objek kata kerja', 'me, him, her, us, them', 'The dean asked my colleague and me.'],
                ['Objek preposisi', 'me, him, her, us, them', 'between you and me; prepared by the interns and me'],
                ['Possessive', 'my, his, her, its, their, whose', 'the pump whose seal cracked']
              ]
            }
          }
        ]
      },
      {
        judul: 'Agreement dan referensi',
        blok: [
          { ul: [
            'Pronoun harus cocok dengan antecedent dalam jumlah: "The company renewed its contract … because it offered…" (bukan they).',
            '**Who** = subjek; **whom** = objek. The candidate whom the committee selected (committee selected him/her).',
            '**Which** untuk benda, **who** untuk orang; **whose** menunjukkan kepemilikan.',
            'Hindari pronoun refleksif (myself) sebagai subjek atau objek biasa; gunakan hanya jika subjek dan objek sama.'
          ] },
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['between you and I', 'between you and me', 'Objek preposisi → me.'],
                ['asked my colleague and I', 'asked my colleague and me', 'Objek kata kerja → me.'],
                ['the pump which seal had cracked', 'the pump whose seal had cracked', 'Kepemilikan → whose.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Tentukan fungsi tiap pronoun: subjek, objek verba, objek preposisi, atau penunjuk milik. Lalu cocokkan dengan antecedent yang logis.' },
          { awas: 'Jangan cocokkan pronoun dengan kata benda terdekat saja; cari antecedent yang benar-benar dirujuk. Perhatikan pula "you and I" sebagai subjek vs "between you and me" sebagai objek.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-pronoun-01',
        level: 'mudah',
        tanya: 'The dispute between [[you and I]] [[is]] [[not]] about the budget but about [[responsibility]] itself.',
        opsi: ['you and I', 'is', 'not', 'responsibility'],
        kunci: 0,
        bahas: [
          '"you and I" harus diubah menjadi "you and me" karena merupakan objek preposisi "between".',
          '"is" cocok dengan subjek tunggal "The dispute"; "not" adalah negasi yang benar; "responsibility" adalah noun yang tepat.'
        ],
        trik: 'Preposisi + object pronoun (between you and me).'
      },
      {
        id: 'toefl-str-pronoun-02',
        level: 'mudah',
        tanya: 'The company [[renewed]] [[its]] contract with the supplier [[because]] [[they offered]] a lower price.',
        opsi: ['renewed', 'its', 'because', 'they offered'],
        kunci: 3,
        bahas: [
          '"they offered" harus diubah menjadi "it offered" karena antecedent-nya adalah "the supplier" (tunggal) atau "the company" (tunggal).',
          '"renewed" adalah past tense yang benar; "its" cocok dengan "The company"; "because" adalah konjungsi yang tepat.'
        ],
        trik: 'Antecedent tunggal → it, bukan they.'
      },
      {
        id: 'toefl-str-pronoun-03',
        level: 'sedang',
        tanya: 'The dean [[asked]] [[my colleague]] and [[I]] to represent the faculty at the [[conference]].',
        opsi: ['asked', 'my colleague', 'I', 'conference'],
        kunci: 2,
        bahas: [
          '"I" harus diubah menjadi "me" karena merupakan objek kata kerja "asked".',
          '"asked" adalah past tense yang benar; "my colleague" adalah objek yang sejajar; "conference" adalah noun setelah "the".'
        ],
        trik: 'asked + object pronoun.'
      },
      {
        id: 'toefl-str-pronoun-04',
        level: 'sedang',
        tanya: 'The final report [[was]] [[prepared]] by the interns and [[myself]] before the [[deadline]].',
        opsi: ['was', 'prepared', 'myself', 'deadline'],
        kunci: 2,
        bahas: [
          '"myself" harus diubah menjadi "me" karena merupakan objek preposisi "by", bukan refleksif.',
          '"was prepared" adalah passive yang benar; "deadline" adalah noun setelah "the".'
        ],
        trik: 'by + object pronoun, bukan refleksif.'
      },
      {
        id: 'toefl-str-pronoun-05',
        level: 'sedang',
        tanya: 'The company [[replaced]] the pump [[which]] seal had cracked and [[installed]] a backup unit [[nearby]].',
        opsi: ['replaced', 'which', 'installed', 'nearby'],
        kunci: 1,
        bahas: [
          '"which" harus diubah menjadi "whose" karena menunjukkan kepemilikan ("seal" milik pump).',
          '"replaced" dan "installed" adalah past tense yang sejajar; "nearby" adalah adverb yang tepat.'
        ],
        trik: 'Benda + noun milik → whose.'
      },
      {
        id: 'toefl-str-pronoun-06',
        level: 'sulit',
        tanya: 'The candidate [[who]] the committee [[selected]] for the position [[has]] more experience than [[anyone]] else.',
        opsi: ['who', 'selected', 'has', 'anyone'],
        kunci: 0,
        bahas: [
          '"who" harus diubah menjadi "whom" karena merupakan objek kata kerja "selected" (the committee selected him/her).',
          '"selected" adalah past tense yang benar; "has" cocok dengan subjek tunggal "The candidate"; "anyone" adalah pronoun yang tepat.'
        ],
        trik: 'selected + whom (objek).'
      }
    ]
  },

  // ───────────────────────────── 6. NOUN & QUANTIFIER ─────────────────────────────
  {
    id: 'noun-quantifier',
    judul: 'Noun & Quantifier',
    ringkas: 'Menggunakan kata jumlah untuk countable vs uncountable, bentuk tunggal/plural, serta penentu each, every, number, dan amount.',
    materi: [
      {
        judul: 'Countable vs uncountable',
        blok: [
          {
            tabel: {
              kolom: ['Kategori', 'Countable', 'Uncountable'],
              baris: [
                ['Pertanyaan jumlah', 'How many?', 'How much?'],
                ['Banyak', 'many, a number of, several, few', 'much, a great deal of, a little'],
                ['Jumlah total', 'the number of + plural', 'the amount of + uncountable'],
                ['Contoh benda', 'cracks, valves, steps, students', 'equipment, information, water, maintenance']
              ]
            }
          }
        ]
      },
      {
        judul: 'Penentu dan bentuk noun',
        blok: [
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['too much cracks', 'too many cracks', 'Cracks countable plural.'],
                ['less steps', 'fewer steps', 'Countable plural → fewer.'],
                ['the amount of students', 'the number of students', 'Students countable → number.'],
                ['one of the valve', 'one of the valves', 'One of the + plural noun.'],
                ['each/every … + plural verb', 'each/every … + singular verb', 'Each/every selalu tunggal.']
              ]
            }
          },
          { ul: [
            '**A number of** + plural noun → kata kerja plural; **the number of** + plural noun → kata kerja tunggal.',
            '**Equipment, information, machinery, research** uncountable: tidak memakai -s dan memakai kata kerja tunggal (the equipment is…).'
          ] }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Setiap melihat quantifier, tanyakan: bendanya countable atau uncountable, tunggal atau plural? Lalu cocokkan bentuk noun dan kata kerjanya. Periksa juga "one of the + plural" dan "each/every + singular".' },
          { awas: 'Benda berakhiran -s belum tentu plural (news, physics), sedangkan uncountable seperti equipment tidak pernah ditambah -s. Jangan menukar less dan fewer: less untuk uncountable, fewer untuk countable plural.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-quant-01',
        level: 'mudah',
        tanya: 'The inspector found [[too much]] cracks in the [[concrete]] wall and [[ordered]] the workers [[to repair]] them.',
        opsi: ['too much', 'concrete', 'ordered', 'to repair'],
        kunci: 0,
        bahas: [
          '"too much" harus diubah menjadi "too many" karena "cracks" adalah noun countable plural.',
          '"concrete" adalah noun penjelas yang tepat; "ordered" adalah past tense yang benar; "to repair" adalah infinitive setelah "ordered the workers".'
        ],
        trik: 'many + countable plural; much + uncountable.'
      },
      {
        id: 'toefl-str-quant-02',
        level: 'mudah',
        tanya: 'The new procedure [[takes]] [[less]] steps and [[allows]] the technicians to finish the inspection [[faster]].',
        opsi: ['takes', 'less', 'allows', 'faster'],
        kunci: 1,
        bahas: [
          '"less" harus diubah menjadi "fewer" karena "steps" adalah countable plural.',
          '"takes" cocok dengan subjek tunggal "The new procedure"; "allows" adalah verb yang sejajar; "faster" adalah adverb comparative yang benar.'
        ],
        trik: 'fewer + countable plural; less + uncountable.'
      },
      {
        id: 'toefl-str-quant-03',
        level: 'sedang',
        tanya: 'The [[amount]] of students [[enrolled]] in the welding course [[has]] increased significantly this [[semester]].',
        opsi: ['amount', 'enrolled', 'has', 'semester'],
        kunci: 0,
        bahas: [
          '"amount" harus diubah menjadi "number" karena "students" adalah countable plural ("the number of students").',
          '"enrolled" adalah past participle yang menerangkan "students"; "has" cocok dengan subjek tunggal "The number"; "semester" adalah noun yang tepat.'
        ],
        trik: 'the number of + countable plural.'
      },
      {
        id: 'toefl-str-quant-04',
        level: 'sedang',
        tanya: 'The manager [[found]] that one of the [[valve]] was leaking and [[ordered]] an immediate [[replacement]].',
        opsi: ['found', 'valve', 'ordered', 'replacement'],
        kunci: 1,
        bahas: [
          '"valve" harus diubah menjadi "valves" karena pola "one of the + plural noun".',
          '"found" dan "ordered" adalah past tense yang sejajar; "replacement" adalah noun setelah "an immediate".'
        ],
        trik: 'one of the + plural.'
      },
      {
        id: 'toefl-str-quant-05',
        level: 'sedang',
        tanya: 'One of the [[technicians]] [[who]] repair the [[cranes]] [[have]] received a promotion.',
        opsi: ['technicians', 'who', 'cranes', 'have'],
        kunci: 3,
        bahas: [
          '"have" harus diubah menjadi "has" karena subjek inti kalimat adalah "One" (tunggal).',
          '"technicians" plural benar setelah "of the"; "who" merujuk pada technicians sehingga "repair" plural benar; "cranes" plural benar sebagai objek.'
        ],
        trik: 'One of the … → verb tunggal.'
      },
      {
        id: 'toefl-str-quant-06',
        level: 'sulit',
        tanya: 'The new [[equipment]] [[ordered]] from Germany [[are]] expected to arrive [[next week]].',
        opsi: ['equipment', 'ordered', 'are', 'next week'],
        kunci: 2,
        bahas: [
          '"are" harus diubah menjadi "is" karena "equipment" adalah noun uncountable yang selalu tunggal.',
          '"equipment" sudah benar tanpa -s; "ordered" adalah past participle yang menerangkan equipment; "next week" adalah frasa waktu yang tepat.'
        ],
        trik: 'Equipment uncountable → is.'
      }
    ]
  },

  // ───────────────────────────── 7. WORD CHOICE ─────────────────────────────
  {
    id: 'word-choice',
    judul: 'Word Choice',
    ringkas: 'Memilih artikel, preposisi, kolokasi (make/do), pembeda like/alike/other/another, dan menghapus kata yang mubazir.',
    materi: [
      {
        judul: 'Artikel dan preposisi',
        blok: [
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['a emergency generator', 'an emergency generator', 'Bunyi vokal → an.'],
                ['discuss about the policy', 'discuss the policy', 'Discuss transitive, tanpa about.'],
                ['depends in the cooperation', 'depends on the cooperation', 'Kolokasi depend on.'],
                ['applies for all employees', 'applies to all employees', 'Apply to = berlaku bagi.'],
                ['an information', 'information (tanpa an)', 'Uncountable.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Kolokasi dan pembeda',
        blok: [
          {
            tabel: {
              kolom: ['Salah', 'Benar', 'Alasan'],
              baris: [
                ['do preparations', 'make preparations', 'Kolokasi make preparations.'],
                ['works alike a lift', 'works like a lift', 'Like = preposisi; alike = adjective setelah be.'],
                ['two others offices', 'two other offices', 'Other + noun; others berdiri sendiri.'],
                ['one another branch', 'another branch', 'Another + noun tunggal.'],
                ['merge … together', 'merge …', 'Merge sudah berarti bergabung → together mubazir.']
              ]
            }
          }
        ]
      },
      {
        judul: 'Urutan scan cepat',
        blok: [
          { tip: 'Curigai artikel sebelum noun (a/an/the), preposisi setelah verb/adjective, kolokasi make/do, pasangan like/alike dan other/another, serta kata yang artinya berulang.' },
          { awas: 'Kata mubazir sering terdengar wajar dalam percakapan (return back, merge together, repeat again). Di Written Expression, kata seperti itu adalah segmen yang harus dihapus. Ingat juga: "another" untuk singular, "other" bisa untuk plural.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-wchoice-01',
        level: 'mudah',
        tanya: 'The chief engineer [[spent]] an [[hour]] inspecting [[a]] emergency generator in the [[basement]].',
        opsi: ['spent', 'hour', 'a', 'basement'],
        kunci: 2,
        bahas: [
          '"a" harus diubah menjadi "an" karena "emergency" dimulai dengan bunyi vokal.',
          '"spent" adalah past tense yang benar; "hour" adalah noun yang tepat (dan "an hour" sudah benar); "basement" adalah noun setelah "the".'
        ],
        trik: 'an + bunyi vokal.'
      },
      {
        id: 'toefl-str-wchoice-02',
        level: 'mudah',
        tanya: 'The crew [[must]] [[do]] all the necessary [[preparations]] before the vessel [[leaves]] the port.',
        opsi: ['must', 'do', 'preparations', 'leaves'],
        kunci: 1,
        bahas: [
          '"do" harus diubah menjadi "make" karena kolokasi yang benar adalah "make preparations".',
          '"must" diikuti bentuk dasar yang benar; "preparations" plural sesuai; "leaves" cocok dengan subjek tunggal "the vessel".'
        ],
        trik: 'make preparations, make a decision, make progress.'
      },
      {
        id: 'toefl-str-wchoice-03',
        level: 'sedang',
        tanya: 'The new engine, [[alike]] the one in the previous model, [[uses]] [[similar]] fuel and [[produces]] less noise.',
        opsi: ['alike', 'uses', 'similar', 'produces'],
        kunci: 0,
        bahas: [
          '"alike" harus diubah menjadi "like" karena berfungsi sebagai preposisi yang diikuti objek "the one in the previous model".',
          '"uses" dan "produces" cocok dengan subjek tunggal "The new engine"; "similar" adalah adjective yang tepat sebelum "fuel".'
        ],
        trik: 'like + noun; alike berdiri sendiri setelah be.'
      },
      {
        id: 'toefl-str-wchoice-04',
        level: 'sedang',
        tanya: 'The company [[plans]] to open [[another]] branch in Surabaya and [[two]] [[others]] offices in East Java.',
        opsi: ['plans', 'another', 'two', 'others'],
        kunci: 3,
        bahas: [
          '"others" harus diubah menjadi "other" karena diikuti noun "offices" (two other offices).',
          '"plans" cocok dengan subjek tunggal "The company"; "another" tepat untuk singular "branch"; "two" adalah angka yang benar sebelum "other offices".'
        ],
        trik: 'other + noun; others = pronoun.'
      },
      {
        id: 'toefl-str-wchoice-05',
        level: 'sedang',
        tanya: 'The committee [[will]] [[discuss]] [[about]] the new safety policy at the meeting [[tomorrow]].',
        opsi: ['will', 'discuss', 'about', 'tomorrow'],
        kunci: 2,
        bahas: [
          '"about" harus dihapus karena "discuss" adalah verb transitive yang langsung diikuti objek.',
          '"will discuss" adalah bentuk future yang benar; "tomorrow" adalah adverb waktu yang tepat.'
        ],
        trik: 'discuss + objek (tanpa about).'
      },
      {
        id: 'toefl-str-wchoice-06',
        level: 'sulit',
        tanya: 'The two departments [[will]] [[merge]] their resources [[into]] a single unit [[together]] next year.',
        opsi: ['will', 'merge', 'into', 'together'],
        kunci: 3,
        bahas: [
          '"together" harus dihapus karena mubazir: "merge … into a single unit" sudah bermakna bergabung.',
          '"will merge" adalah future yang benar; "into" adalah preposisi yang tepat untuk menunjukkan hasil penggabungan.'
        ],
        trik: 'merge together → redundant.'
      }
    ]
  }
]);
