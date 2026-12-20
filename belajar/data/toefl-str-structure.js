// TOEFL ITP Section 2 — Structure (bagian rumpang ____)
// 8 topik latihan, masing-masing 6 soal (2 mudah, 3 sedang, 1 sulit).

BELAJAR_TOPIK('toefl', 'STR', [

  // ───────────────────────────── 1. KALIMAT INTI ─────────────────────────────
  {
    id: 'kalimat-inti',
    judul: 'Kalimat Inti: Subject dan Verb',
    ringkas: 'Mengenali subject dan verb utama, melengkapi bagian yang hilang, dan menjaga satu verb utama per klausa.',
    materi: [
      {
        judul: 'Pola dasar: subject + verb',
        blok: [
          { p: 'Setiap kalimat bahasa Inggris yang utuh membutuhkan **subject** (pelaku atau topik) dan **verb** (predikat). Subject dapat berupa noun, pronoun, noun phrase panjang, atau noun clause. Verb utama harus berupa **finite verb**: bentuk yang berubah mengikuti subject dan tense.' },
          {
            tabel: {
              kolom: ['Pola', 'Contoh'],
              baris: [
                ['S + V', 'The engine **works**.'],
                ['S + V + O', 'The technician **repaired** the pump.'],
                ['S + V + C', 'The results **were** surprising.'],
                ['S + V + O + O', 'The director **gave** the team an award.'],
                ['S + V + O + C', 'The committee **appointed** her chairperson.']
              ]
            }
          },
          { p: 'Inti subject bisa terpisah jauh dari verb. Tentukan dulu **head noun**-nya, abaikan frasa preposisi yang menempel, lalu cocokkan verb dengan head noun tersebut. Contoh: *The manager of the two branches prepares ...* — head noun-nya **manager** (tunggal), bukan *branches*.' }
        ]
      },
      {
        judul: 'Satu klausa, satu verb utama',
        blok: [
          { p: 'Satu klausa independen hanya boleh memiliki **satu finite verb**. Bila ada verb lain, harus ada penghubung (and, but, because, that, who, dsb.) atau verb itu diubah menjadi bentuk **non-finite** (to V, V-ing, V3).' },
          {
            ul: [
              '**Benar:** The report **that** the interns wrote **was** submitted late. (dua klausa dihubungkan *that*)',
              '**Salah:** The report the interns wrote **it** was submitted late. (pronoun *it* menggandakan objek relative clause)',
              '**Benar:** **Hoping** to finish early, the team worked through lunch. (frasa partisip)',
              '**Salah:** **Hope** to finish early, the team worked through lunch. (finite verb tanpa subject)'
            ]
          },
          {
            tabel: {
              kolom: ['Posisi blank', 'Yang harus dipilih', 'Contoh'],
              baris: [
                ['setelah subject panjang', 'finite verb sesuai head noun', 'The list of items **is** on the desk.'],
                ['di awal kalimat sebelum V + O', 'subject', '**The engineer** designed the bridge.'],
                ['setelah conjunction + S', 'finite verb', '... because the lab **was** closed.'],
                ['setelah modal / auxiliary', 'bare verb atau V3', '... will **submit** / has **submitted**']
              ]
            }
          },
          { tip: 'Saat subject tampak panjang, coret frasa preposisi (*of ..., in ..., with ...*) untuk menemukan head noun, lalu tentukan apakah blank butuh subject atau verb.' }
        ]
      },
      {
        judul: 'Trik menjawab soal rumpang',
        blok: [
          {
            ol: [
              'Tentukan apakah blank membutuhkan **subject**, **verb**, atau pelengkap.',
              'Bila butuh verb, cari subject inti dan tentukan singular/plural serta tense-nya.',
              'Buang opsi non-finite (V-ing, to V, V3 tanpa be/have) bila kalimat belum punya verb utama.',
              'Bila kalimat sudah punya verb lain, pastikan opsi menyediakan penghubung atau relative pronoun.'
            ]
          },
          { awas: 'Dua finite verb tanpa penghubung bukan kalimat majemuk, melainkan run-on. Pilihan berupa V-ing atau to V tidak dapat menggantikan verb utama kecuali didahului auxiliary (*is working*, *has to work*, *was to lead*).' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-inti-01',
        level: 'mudah',
        tanya: 'The manager of the two branches ____ the annual report every January.',
        opsi: ['prepares', 'prepare', 'preparing', 'to prepare'],
        kunci: 0,
        bahas: [
          'Head noun subject adalah **manager** (tunggal); frasa *of the two branches* hanya keterangan, jadi verb harus tunggal.',
          '**prepares** adalah simple present tunggal yang tepat untuk kebiasaan (*every January*).',
          '*prepare* salah karena plural; *preparing* dan *to prepare* non-finite sehingga kalimat tidak punya verb utama.'
        ],
        trik: 'Coret frasa preposisi setelah subject, lalu cocokkan verb dengan head noun.'
      },
      {
        id: 'toefl-str-inti-02',
        level: 'mudah',
        tanya: '____ the lights in the warehouse before leaving the building.',
        opsi: ['Checks', 'Check', 'Checking', 'To check'],
        kunci: 1,
        bahas: [
          'Kalimat ini adalah **imperative** (perintah) sehingga subject *you* tidak ditulis dan verb memakai bentuk dasar.',
          '**Check** adalah bare verb yang tepat untuk kalimat perintah.',
          '*Checks* finite verb yang menuntut subject; *Checking* dan *To check* adalah frasa non-finite yang membuat kalimat tidak lengkap.'
        ],
        trik: 'Kalimat perintah tanpa subject selalu dimulai dengan bare verb.'
      },
      {
        id: 'toefl-str-inti-03',
        level: 'sedang',
        tanya: 'The committee members discussed the proposal for three hours and eventually ____ to postpone the decision.',
        opsi: ['agreeing', 'agrees', 'agreed', 'agree'],
        kunci: 2,
        bahas: [
          'Subject *The committee members* plural, dan verb pertama *discussed* berbentuk past; verb setelah *and* harus sejajar.',
          '**agreed** adalah simple past yang sejajar dengan *discussed* dan melanjutkan waktu lampau (*for three hours*).',
          '*agreeing* non-finite; *agrees* tunggal; *agree* present tidak sejajar dengan *discussed*.'
        ]
      },
      {
        id: 'toefl-str-inti-04',
        level: 'sedang',
        tanya: 'Each of the technicians who ____ the new machine has received special training.',
        opsi: ['operates', 'operating', 'to operate', 'operate'],
        kunci: 3,
        bahas: [
          'Klausa relative *who ____ the new machine* menerangkan **technicians** (plural), sehingga verb di dalamnya harus plural.',
          '**operate** adalah simple present plural yang tepat untuk relative pronoun *who* yang mengacu ke *technicians*.',
          '*operates* salah karena mengira subject-nya *Each*; *operating* dan *to operate* non-finite sehingga klausa relative tidak punya verb.'
        ],
        trik: 'Relative pronoun mengambil jumlah antecedent-nya, bukan subject utama kalimat.'
      },
      {
        id: 'toefl-str-inti-05',
        level: 'sedang',
        tanya: '____ created the mural on the north wall of the library won a national award.',
        opsi: ['The artist who', 'The artist', 'Who the artist', 'Because the artist'],
        kunci: 0,
        bahas: [
          'Kalimat butuh satu subject untuk verb utama **won**: *The artist who created the mural ... won ...*',
          '**The artist who** menyediakan subject *The artist* sekaligus relative pronoun *who* untuk klausa *created the mural*.',
          '*The artist* saja membuat dua finite verb (*created* dan *won*) tanpa penghubung; *Who the artist* salah urutan; *Because the artist* menciptakan adverb clause tanpa main clause.'
        ]
      },
      {
        id: 'toefl-str-inti-06',
        level: 'sulit',
        tanya: 'The theory that the universe began with a sudden expansion ____ by many observations.',
        opsi: ['support', 'is supported', 'supporting', 'has supported'],
        kunci: 1,
        bahas: [
          'Subject utama adalah **The theory** (tunggal), sedangkan klausa *that the universe began ...* hanya menerangkan *theory*.',
          'Frasa *by many observations* menuntut **passive voice**, sehingga jawabannya **is supported** (be + V3).',
          '*support* plural dan aktif; *supporting* non-finite; *has supported* aktif dan berarti teori mendukung observasi.'
        ],
        trik: 'Jika ada *by + pelaku*, curigai passive; lalu cocokkan *be* dengan head noun subject.'
      }
    ]
  },

  // ───────────────────────────── 2. APPOSITIVE & REDUCED CLAUSE ─────────────────────────────
  {
    id: 'appositive-reduced',
    judul: 'Appositive dan Reduced Clause',
    ringkas: 'Mengisi appositive noun phrase dan mereduksi adjective/adverb clause menjadi frasa partisip.',
    materi: [
      {
        judul: 'Appositive: penjelas di samping noun',
        blok: [
          { p: '**Appositive** adalah noun phrase yang menjelaskan noun lain tepat di sebelahnya. Appositive biasanya diapit koma (non-restrictive) dan **tidak memiliki verb**.' },
          {
            tabel: {
              kolom: ['Pola', 'Contoh'],
              baris: [
                ['S, appositive, V ...', '**Marie Curie**, a Polish-born physicist, **won** two Nobel Prizes.'],
                ['Appositive, S V ...', '**A keen observer of nature**, Darwin **kept** detailed notes.'],
                ['S appositive V ... (restrictive)', 'My friend **Dina** **lives** in Surabaya.']
              ]
            }
          },
          { p: 'Karena appositive harus berupa noun phrase, jangan menambahkan verb atau pronoun baru. *Marie Curie, she was a physicist, ...* salah karena *she* menggandakan subject.' }
        ]
      },
      {
        judul: 'Reduced clause: klausa yang diperpendek',
        blok: [
          { p: 'Adjective clause dapat dipendekkan menjadi frasa partisip: **aktif → V-ing**, **pasif → V3 (past participle)**. Frasa ini langsung menempel pada noun yang diterangkan, tanpa relative pronoun dan tanpa *be*.' },
          {
            tabel: {
              kolom: ['Klausa penuh', 'Bentuk ringkas', 'Makna'],
              baris: [
                ['The river **which flows** through the city', 'The river **flowing** through the city', 'aktif'],
                ['The bridge **which was built** in 1990', 'The bridge **built** in 1990', 'pasif'],
                ['The students **who were chosen** for the team', 'The students **chosen** for the team', 'pasif'],
                ['**Because it was located** near the port', '**Located** near the port, ...', 'pasif (adverbial)']
              ]
            }
          },
          { p: 'Contoh dalam kalimat: **Conducted carefully**, the experiment produced reliable data. (= Because it was conducted carefully). **Flowing through several countries**, the river supplies water to millions.' },
          { tip: 'Tanya diri sendiri: apakah noun yang diterangkan **melakukan** aksi (pakai V-ing) atau **mengalami** aksi (pakai V3)?' }
        ]
      },
      {
        judul: 'Jebakan khas ITP',
        blok: [
          {
            ul: [
              'Opsi berupa finite verb (*was designed*, *is located*) setelah koma dan sebelum subject utama menciptakan dua verb → salah.',
              'Opsi V-ing untuk makna pasif → salah. Gunakan V3 (*written*, *designed*, *located*).',
              'Opsi dengan pronoun (*it*, *them*) setelah participle menggandakan subject atau object.',
              'Appositive yang benar-benar noun phrase tidak diawali *who/which* dan tidak memuat verb.'
            ]
          },
          { awas: 'Jangan tertipu koma. Jika subject utama sudah muncul setelah koma, blank sebelum subject hanya boleh berupa frasa (appositive atau participle), bukan klausa lengkap dengan verb.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-appos-01',
        level: 'mudah',
        tanya: 'Marie Curie, ____, was the first person to win Nobel Prizes in two different sciences.',
        opsi: ['a Polish-born physicist', 'who a Polish-born physicist', 'was a Polish-born physicist', 'she a Polish-born physicist'],
        kunci: 0,
        bahas: [
          'Di antara dua koma setelah subject *Marie Curie* dibutuhkan **appositive** berupa noun phrase.',
          '**a Polish-born physicist** adalah noun phrase yang tepat menjelaskan Marie Curie.',
          '*who a Polish-born physicist* tidak punya verb; *was a Polish-born physicist* dan *she a Polish-born physicist* menggandakan subject/verb utama.'
        ]
      },
      {
        id: 'toefl-str-appos-02',
        level: 'mudah',
        tanya: 'The Amazon River, ____ through several South American countries, carries more water than any other river in the world.',
        opsi: ['flows', 'flowing', 'flowed', 'to flow'],
        kunci: 1,
        bahas: [
          'Klausa *which flows through ...* dapat diringkas menjadi frasa partisip aktif.',
          '**flowing** adalah V-ing yang menerangkan *The Amazon River* tanpa menambah finite verb.',
          '*flows* membuat dua finite verb (*flows* dan *carries*); *flowed* adalah V3 pasif padahal *flow* intransitif; *to flow* bukan frasa partisip.'
        ]
      },
      {
        id: 'toefl-str-appos-03',
        level: 'sedang',
        tanya: '____, the Great Barrier Reef is the largest structure built by living organisms.',
        opsi: ['Locating off the coast of Australia', 'It is located off the coast of Australia', 'Located off the coast of Australia', 'Because it located off the coast of Australia'],
        kunci: 2,
        bahas: [
          'Frasa di awal kalimat harus berupa reduced clause yang menerangkan *the Great Barrier Reef* (pasif: *which is located*).',
          '**Located off the coast of Australia** adalah past participle yang tepat untuk makna pasif.',
          '*Locating* aktif dan mengira reef melakukan aksi; *It is located ...* menciptakan dua klausa tanpa penghubung; *Because it located ...* salah karena butuh *was located*.'
        ]
      },
      {
        id: 'toefl-str-appos-04',
        level: 'sedang',
        tanya: 'The volunteers, ____, spent the entire week distributing supplies.',
        opsi: ['recruited locally and trained them', 'who recruited locally and trained', 'recruiting locally and training', 'recruited locally and trained in first aid'],
        kunci: 3,
        bahas: [
          'Blank di antara koma menerangkan *The volunteers* dan bermakna pasif: *who were recruited ... and trained ...*.',
          '**recruited locally and trained in first aid** adalah dua past participle yang sejajar dan tidak menambah verb utama.',
          '*recruited ... them* menggandakan object; *who recruited ...* aktif; *recruiting ... and training* aktif sehingga relawan seolah pelaku.'
        ]
      },
      {
        id: 'toefl-str-appos-05',
        level: 'sedang',
        tanya: '____, the experiment produced results that surprised the entire research team.',
        opsi: ['Conducting carefully', 'Conducted it carefully', 'Conducted carefully', 'It was conducted carefully'],
        kunci: 2,
        bahas: [
          'Frasa pembuka harus menerangkan *the experiment* secara pasif: *Because it was conducted carefully*.',
          '**Conducted carefully** adalah past participle yang tepat dan tidak menambah subject/verb.',
          '*Conducting* aktif; *Conducted it* menyisipkan pronoun yang menggandakan object; *It was conducted ...* membuat dua klausa penuh tanpa penghubung.'
        ]
      },
      {
        id: 'toefl-str-appos-06',
        level: 'sulit',
        tanya: 'The new bridge, ____ to withstand earthquakes of magnitude seven, will open to traffic next spring.',
        opsi: ['designing and testing', 'was designed and tested', 'which designed and tested', 'designed and tested'],
        kunci: 3,
        bahas: [
          'Appositive setelah *The new bridge* bermakna pasif: *which was designed and tested to withstand ...*.',
          '**designed and tested** adalah past participle sejajar yang merangkai dua aksi pasif dengan benar.',
          '*designing and testing* aktif; *was designed and tested* menambah finite verb; *which designed and tested* aktif sehingga *which* seolah melakukan desain.'
        ]
      }
    ]
  },

  // ───────────────────────────── 3. ADJECTIVE CLAUSE ─────────────────────────────
  {
    id: 'adjective-clause',
    judul: 'Adjective (Relative) Clause',
    ringkas: 'Memilih relative pronoun yang tepat dan mengenali bentuk ringkas adjective clause dalam soal Structure.',
    materi: [
      {
        judul: 'Relative pronoun dan perannya',
        blok: [
          { p: '**Adjective clause** (relative clause) menerangkan noun dan dimulai dengan relative pronoun. Klausa ini tidak bisa berdiri sendiri. Relative pronoun menggantikan noun di depan, jadi jangan mengulang noun atau pronoun itu di dalam klausa.' },
          {
            tabel: {
              kolom: ['Peran di klausa', 'Untuk orang', 'Untuk benda', 'Contoh'],
              baris: [
                ['Subject', 'who / that', 'which / that', 'The technician **who** repaired the pump'],
                ['Object', 'whom / who / that', 'which / that', 'The report **which** she wrote'],
                ['Possessive', 'whose', 'whose / of which', 'The professor **whose** book won an award'],
                ['Tempat / waktu', 'where / when', 'where / when', 'The town **where** I grew up']
              ]
            }
          },
          { p: 'Contoh: *The student **who** won the contest will represent the school.* Klausa *who won the contest* adalah subject clause yang menerangkan *The student*.' }
        ]
      },
      {
        judul: 'Bentuk ringkas adjective clause',
        blok: [
          { p: 'Bila relative pronoun berperan sebagai **subject** dan klausa tidak memuat modal, klausa dapat diringkas: aktif memakai **V-ing**, pasif memakai **V3**.' },
          {
            tabel: {
              kolom: ['Klausa penuh', 'Bentuk ringkas', 'Syarat'],
              baris: [
                ['The book **that was written** by him', 'The book **written** by him', 'pasif: hapus relative pronoun + be'],
                ['The students **who study** abroad', 'The students **studying** abroad', 'aktif: ganti relative pronoun + V dengan V-ing'],
                ['The person **who can solve** it', 'tidak dapat diringkas', 'ada modal']
              ]
            }
          },
          { tip: 'Cari antecedent (noun yang diterangkan) dulu, lalu tentukan peran relative pronoun: subject, object, possessive, atau keterangan tempat/waktu.' }
        ]
      },
      {
        judul: 'Jebakan khas ITP',
        blok: [
          {
            ul: [
              'Dua subject: *The book which it was written* → hapus *it*.',
              'Relative pronoun salah jenis: *the town which I grew up* → butuh **where** atau *in which*.',
              'Klausa tanpa verb: *the student who in the library* → salah.',
              'Setelah koma (non-restrictive), **that** tidak dipakai; gunakan **which** untuk benda atau **who** untuk orang.'
            ]
          },
          { awas: 'Pada kalimat seperti *The plan, ____ opponents argued would create traffic*, relative pronoun berfungsi sebagai subject dari *would create*, sedangkan *opponents argued* hanya sisipan. Karena ada koma, pilihan **that** gugur dan **which** yang tepat.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-adjcl-01',
        level: 'mudah',
        tanya: 'The student ____ won the essay contest will represent the school at the national competition.',
        opsi: ['who', 'which', 'whom', 'whose'],
        kunci: 0,
        bahas: [
          'Antecedent *The student* adalah orang, dan relative pronoun menjadi **subject** dari *won*.',
          '**who** adalah relative pronoun subject untuk orang.',
          '*which* untuk benda; *whom* hanya untuk object; *whose* menandai kepemilikan dan butuh noun setelahnya.'
        ]
      },
      {
        id: 'toefl-str-adjcl-02',
        level: 'mudah',
        tanya: 'The town ____ I grew up has changed dramatically over the past twenty years.',
        opsi: ['which', 'where', 'that', 'who'],
        kunci: 1,
        bahas: [
          'Klausa *____ I grew up* membutuhkan keterangan tempat menggantikan *in the town*.',
          '**where** (= *in which*) tepat karena *grew up* adalah verb intransitif yang butuh preposisi tempat.',
          '*which* dan *that* tidak bisa langsung menggantikan *in which*; *who* hanya untuk orang.'
        ]
      },
      {
        id: 'toefl-str-adjcl-03',
        level: 'sedang',
        tanya: 'The professor ____ research focuses on marine biology received a prestigious grant.',
        opsi: ['who', 'whom', 'whose', 'which'],
        kunci: 2,
        bahas: [
          'Yang dijelaskan adalah kepemilikan: *the professor’s research*.',
          '**whose** adalah possessive relative pronoun yang langsung diikuti noun (*research*).',
          '*who* dan *whom* tidak dapat menandai kepemilikan; *which* untuk benda dan tetap tidak menyatakan kepemilikan orang.'
        ]
      },
      {
        id: 'toefl-str-adjcl-04',
        level: 'sedang',
        tanya: 'The novel ____ by the young author has already been translated into twelve languages.',
        opsi: ['writing', 'which wrote', 'was written', 'written'],
        kunci: 3,
        bahas: [
          'Maknanya pasif: *which was written by the young author*; bentuk ringkasnya memakai V3.',
          '**written** adalah past participle yang tepat menerangkan *The novel*.',
          '*writing* aktif; *which wrote* aktif sehingga novel seolah menulis; *was written* menambah finite verb tanpa penghubung.'
        ]
      },
      {
        id: 'toefl-str-adjcl-05',
        level: 'sedang',
        tanya: 'Anyone ____ the security procedures must sign the logbook before entering the laboratory.',
        opsi: ['who violates', 'which violates', 'violates', 'whom violates'],
        kunci: 0,
        bahas: [
          'Antecedent *Anyone* adalah orang dan klausa relative membutuhkan subject + verb.',
          '**who violates** menyediakan relative pronoun subject untuk orang sekaligus verb yang sesuai.',
          '*which* untuk benda; *violates* tanpa relative pronoun membuat kalimat punya dua verb tanpa penghubung; *whom* adalah object pronoun dan tidak dapat menjadi subject.'
        ]
      },
      {
        id: 'toefl-str-adjcl-06',
        level: 'sulit',
        tanya: 'The city council approved the plan, ____ opponents argued would create too much traffic.',
        opsi: ['that', 'which', 'who', 'what'],
        kunci: 1,
        bahas: [
          'Relative pronoun harus menjadi subject dari *would create* dan mengacu ke *the plan* (benda).',
          'Karena klausa diawali koma (non-restrictive), relative pronoun yang tepat adalah **which**.',
          '*that* tidak dipakai dalam non-restrictive clause setelah koma; *who* untuk orang; *what* tidak menggantikan antecedent benda dalam relative clause.'
        ],
        trik: 'Sisipan *opponents argued* abaikan dulu; lihat hubungan *plan* dengan *would create*.'
      }
    ]
  },

  // ───────────────────────────── 4. NOUN CLAUSE ─────────────────────────────
  {
    id: 'noun-clause',
    judul: 'Noun Clause',
    ringkas: 'Menggunakan noun clause sebagai subject, object, dan objek preposisi dengan connector serta urutan kata yang benar.',
    materi: [
      {
        judul: 'Fungsi dan connector noun clause',
        blok: [
          { p: '**Noun clause** adalah klausa yang berfungsi sebagai noun: subject, object of verb, object of preposition, atau appositive. Klausa ini dimulai oleh connector dan memakai **urutan statement** (S + V), bukan urutan pertanyaan.' },
          {
            tabel: {
              kolom: ['Fungsi', 'Connector umum', 'Contoh'],
              baris: [
                ['Subject', 'what, that, whether', '**What she said** surprised everyone.'],
                ['Object of verb', 'that, what, whether, how, why, when', 'I know **that he is right**.'],
                ['Object of preposition', 'what, whether, how, why', 'The decision depends on **whether we have enough funds**.'],
                ['Appositive', 'that, whether', 'The fact **that the earth is round** is well known.']
              ]
            }
          },
          { p: 'Connector **that** tidak memiliki arti dan dapat dihilangkan setelah verb tertentu (*think, believe, say*), tetapi tidak dapat dihilangkan setelah preposition atau di awal kalimat.' }
        ]
      },
      {
        judul: 'Urutan kata: statement, bukan question',
        blok: [
          { p: 'Di dalam noun clause, subject tetap mendahului verb. Jangan membawa inversi pertanyaan (*did, was, is*) ke dalam klausa.' },
          {
            tabel: {
              kolom: ['Benar (noun clause)', 'Salah (question order)', 'Posisi'],
              baris: [
                ['I don’t know **where he lives**.', 'I don’t know where does he live.', 'object of verb'],
                ['Nobody knows **why she left**.', 'Nobody knows why did she leave.', 'object of verb'],
                ['We discussed **whether the plan would work**.', 'We discussed whether would the plan work.', 'object of verb']
              ]
            }
          },
          { p: 'Bila connector diikuti subject + auxiliary + verb (*why the shipment had been delayed*), urutannya tetap seperti kalimat berita.' }
        ]
      },
      {
        judul: 'Memilih connector yang tepat',
        blok: [
          {
            tabel: {
              kolom: ['Connector', 'Makna / pemakaian', 'Contoh'],
              baris: [
                ['that', 'fakta; klausa lengkap', 'He said **that** the lab was closed.'],
                ['what', 'hal/benda yang (= the thing that)', '**What** he found surprised us.'],
                ['whether', 'apakah; setelah preposition, subject, atau verb ragu', 'It depends on **whether** he agrees.'],
                ['if', 'apakah; hanya object of verb, tidak setelah preposition', 'I asked **if** he was ready.'],
                ['how / why / when / where', 'cara / sebab / waktu / tempat', 'She explained **how** the machine works.']
              ]
            }
          },
          { tip: 'Jika blank terletak setelah **preposition** (*of, on, about, in*), pilih **whether/what/how**; *if* dan *that* tidak boleh di sana.' },
          { awas: 'Jangan memakai urutan tanya (*did, was, is*) di dalam noun clause, dan jangan menumpuk dua connector (*that why*, *that when*).' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-nouncl-01',
        level: 'mudah',
        tanya: 'The teacher explained ____ the exam would cover only the first five chapters.',
        opsi: ['that', 'what', 'which', 'whether'],
        kunci: 0,
        bahas: [
          'Klausa setelah *explained* sudah lengkap (*the exam would cover only the first five chapters*), jadi dibutuhkan connector fakta.',
          '**that** adalah noun clause connector yang tepat untuk klausa lengkap sebagai object of verb.',
          '*what* membutuhkan klausa yang kekurangan object; *which* untuk pilihan/relative; *whether* menyiratkan keraguan yang tidak sesuai pernyataan guru.'
        ]
      },
      {
        id: 'toefl-str-nouncl-02',
        level: 'mudah',
        tanya: 'No one knows exactly ____ the ancient settlement was abandoned.',
        opsi: ['when did', 'when', 'that when', 'what'],
        kunci: 1,
        bahas: [
          'Blank berada di posisi object of verb *knows*, jadi dibutuhkan noun clause dengan urutan statement.',
          '**when** + subject *the ancient settlement* + verb *was abandoned* sudah benar.',
          '*when did* memakai inversi pertanyaan; *that when* menumpuk dua connector; *what* tidak cocok dengan klausa pasif yang sudah lengkap.'
        ],
        trik: 'Dalam noun clause, connector langsung diikuti subject, bukan auxiliary.'
      },
      {
        id: 'toefl-str-nouncl-03',
        level: 'sedang',
        tanya: 'The committee is still debating ____ the new policy should be implemented this year.',
        opsi: ['that', 'what', 'whether', 'which'],
        kunci: 2,
        bahas: [
          'Verb *debating* menyiratkan pilihan ya/tidak, dan klausa setelahnya sudah lengkap (*the new policy should be implemented this year*).',
          '**whether** adalah connector noun clause yang tepat untuk makna “apakah”.',
          '*that* tidak menyatakan pilihan; *what* dan *which* membutuhkan klausa yang tidak lengkap atau makna relatif.'
        ]
      },
      {
        id: 'toefl-str-nouncl-04',
        level: 'sedang',
        tanya: '____ surprised the researchers was the speed with which the bacteria adapted to the antibiotic.',
        opsi: ['Because', 'It', 'That', 'What'],
        kunci: 3,
        bahas: [
          'Kalimat membutuhkan noun clause sebagai subject untuk verb *was*: *____ surprised the researchers*.',
          '**What** (= the thing that) membentuk noun clause subject yang lengkap.',
          '*Because* membuat adverb clause tanpa main clause; *It* membuat kalimat kelebihan verb (*surprised ... was*); *That* sebagai demonstrative butuh noun, bukan langsung verb.'
        ]
      },
      {
        id: 'toefl-str-nouncl-05',
        level: 'sedang',
        tanya: 'The manager was not aware of ____ the shipment had been delayed.',
        opsi: ['why did', 'that why', 'why', 'why was'],
        kunci: 2,
        bahas: [
          'Setelah preposition *of* dibutuhkan noun clause dengan urutan statement.',
          '**why** + *the shipment had been delayed* sudah benar dan tidak memakai inversi.',
          '*why did* dan *why was* memakai urutan pertanyaan; *that why* menumpuk dua connector.'
        ]
      },
      {
        id: 'toefl-str-nouncl-06',
        level: 'sulit',
        tanya: 'The question of ____ the company should expand into overseas markets remains unresolved.',
        opsi: ['that', 'if', 'what', 'whether'],
        kunci: 3,
        bahas: [
          'Blank mengikuti preposition *of* dan diikuti klausa lengkap yang menyatakan pilihan ya/tidak.',
          '**whether** satu-satunya connector yang menyatakan “apakah” dan boleh dipakai setelah preposition.',
          '*if* tidak boleh mengikuti preposition dalam noun clause; *that* tidak menyiratkan pilihan; *what* membutuhkan klausa yang kekurangan unsur.'
        ],
        trik: 'Setelah preposition, pilih *whether*, bukan *if*.'
      }
    ]
  },

  // ───────────────────────────── 5. ADVERB CLAUSE ─────────────────────────────
  {
    id: 'adverb-clause',
    judul: 'Adverb Clause dan Connector',
    ringkas: 'Membedakan conjunction untuk klausa dan preposition untuk frasa, serta memilih connector sesuai hubungan makna.',
    materi: [
      {
        judul: 'Klausa vs frasa',
        blok: [
          { p: '**Adverb clause** terdiri dari conjunction + subject + verb. **Prepositional phrase** hanya preposition + noun phrase, tanpa verb. Pilihan connector bergantung pada apakah yang mengikuti blank berupa klausa atau frasa.' },
          {
            tabel: {
              kolom: ['Hubungan', 'Conjunction + klausa', 'Preposition + noun phrase'],
              baris: [
                ['Pertentangan', 'although, even though, though, while', 'despite, in spite of'],
                ['Sebab', 'because, since, as', 'because of, due to, owing to'],
                ['Tujuan', 'so that, in order that', 'to, in order to, so as to (+ V)'],
                ['Akibat', 'so + S + V', 'therefore, as a result (+ clause)'],
                ['Syarat', 'if, unless, provided that', 'in case of (+ NP)']
              ]
            }
          },
          { p: 'Contoh: **Although** the weather was cold, ... vs **Despite** the cold weather, .... Perhatikan bahwa *despite* dan *although* tidak dapat ditukar.' }
        ]
      },
      {
        judul: 'Pola umum dalam kalimat',
        blok: [
          {
            tabel: {
              kolom: ['Pola', 'Contoh'],
              baris: [
                ['Adverb clause + koma + main clause', '**Because the lab was closed**, we postponed the test.'],
                ['Main clause + adverb clause', 'We postponed the test **because the lab was closed**.'],
                ['Prepositional phrase + koma + main clause', '**Despite the rain**, the match continued.'],
                ['so that + S + modal + V', 'She spoke slowly **so that everyone could understand**.']
              ]
            }
          },
          { tip: 'Lihat yang tepat setelah blank: jika ada subject + verb, pakai conjunction (*although, because, so that*); jika hanya noun phrase, pakai preposition (*despite, because of, due to*).' }
        ]
      },
      {
        judul: 'Pasangan connector yang sering diuji',
        blok: [
          {
            ul: [
              '**even though / although / though** + klausa; **despite / in spite of** + noun phrase atau V-ing.',
              '**so that** + S + V (tujuan); **so + adjective/adverb + that** (akibat: *so cold that ...*).',
              '**because** + klausa; **because of / due to** + noun phrase.',
              '**while** + klausa (waktu/pertentangan); **during** + noun phrase.'
            ]
          },
          { awas: '**Although the cold weather** salah karena tidak ada verb; **despite the weather was cold** salah karena *despite* tidak boleh diikuti klausa. Demikian pula **so that** harus diikuti klausa, sedangkan **so as to / in order to** diikuti bare verb.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-advcl-01',
        level: 'mudah',
        tanya: '____ the weather was unusually cold, the outdoor concert continued as planned.',
        opsi: ['Although', 'Despite', 'Because of', 'However'],
        kunci: 0,
        bahas: [
          'Setelah blank ada klausa lengkap *the weather was unusually cold*, jadi dibutuhkan conjunction.',
          '**Although** adalah conjunction pertentangan yang tepat untuk klausa.',
          '*Despite* dan *Because of* hanya diikuti noun phrase; *However* adalah adverb yang tidak menghubungkan dua klausa.'
        ]
      },
      {
        id: 'toefl-str-advcl-02',
        level: 'mudah',
        tanya: 'The company reduced its production costs ____ its new automated assembly line.',
        opsi: ['although', 'because of', 'even though', 'so that'],
        kunci: 1,
        bahas: [
          'Setelah blank hanya ada noun phrase *its new automated assembly line*, bukan klausa.',
          '**because of** adalah preposition yang tepat untuk menyatakan sebab + noun phrase.',
          '*although* dan *even though* butuh klausa; *so that* menyatakan tujuan dan juga butuh klausa.'
        ]
      },
      {
        id: 'toefl-str-advcl-03',
        level: 'sedang',
        tanya: 'The engineers tested the bridge design repeatedly ____ they could identify any weak points before construction began.',
        opsi: ['so', 'in order to', 'so that', 'because of'],
        kunci: 2,
        bahas: [
          'Klausa setelah blank memuat subject *they* dan modal *could*, sehingga dibutuhkan conjunction.',
          '**so that** menyatakan tujuan dan diikuti klausa lengkap.',
          '*so* tidak dapat langsung menghubungkan tujuan dengan pola ini; *in order to* diikuti bare verb; *because of* diikuti noun phrase.'
        ]
      },
      {
        id: 'toefl-str-advcl-04',
        level: 'sedang',
        tanya: '____ the heavy traffic, the delegates arrived at the conference hall on time.',
        opsi: ['Although', 'Even though', 'Because', 'Despite'],
        kunci: 3,
        bahas: [
          'Setelah blank hanya ada noun phrase *the heavy traffic*, jadi dibutuhkan preposition.',
          '**Despite** tepat untuk hubungan pertentangan + noun phrase.',
          '*Although* dan *Even though* butuh klausa; *Because* juga butuh klausa sehingga *Because the heavy traffic* tidak gramatikal.'
        ]
      },
      {
        id: 'toefl-str-advcl-05',
        level: 'sedang',
        tanya: 'The lecture was canceled ____ the professor had been called away on an emergency.',
        opsi: ['because', 'because of', 'despite', 'due to'],
        kunci: 0,
        bahas: [
          'Setelah blank ada klausa lengkap *the professor had been called away on an emergency*.',
          '**because** adalah conjunction sebab yang diikuti klausa.',
          '*because of* dan *due to* hanya diikuti noun phrase; *despite* menyatakan pertentangan dan juga butuh noun phrase.'
        ]
      },
      {
        id: 'toefl-str-advcl-06',
        level: 'sulit',
        tanya: '____ the two countries had signed the agreement, they continued to negotiate several unresolved issues.',
        opsi: ['Despite', 'Even though', 'In spite of', 'Because of'],
        kunci: 1,
        bahas: [
          'Hubungan antarklausa adalah pertentangan (sudah menandatangani, tetapi masih bernegosiasi), dan setelah blank ada klausa lengkap.',
          '**Even though** adalah conjunction pertentangan yang diikuti subject + verb.',
          '*Despite*, *In spite of*, dan *Because of* semuanya preposition yang hanya boleh diikuti noun phrase atau V-ing.'
        ]
      }
    ]
  },

  // ───────────────────────────── 6. INVERSION ─────────────────────────────
  {
    id: 'inversion',
    judul: 'Inverted Subject–Verb',
    ringkas: 'Mengenali pemicu inversi: kata keterangan negatif, only, conditional tanpa if, dan frasa tempat di awal kalimat.',
    materi: [
      {
        judul: 'Kapan subject dan verb bertukar?',
        blok: [
          { p: 'Dalam bahasa Inggris, subject biasanya mendahului verb. Namun setelah **kata keterangan negatif** di awal kalimat, auxiliary/modal/be mendahului subject (partial inversion). Jika tidak ada auxiliary, gunakan **do/does/did**.' },
          {
            tabel: {
              kolom: ['Pemicu di awal kalimat', 'Pola', 'Contoh'],
              baris: [
                ['Never, rarely, seldom, hardly, scarcely', 'Aux + S + V', '**Never have** the researchers observed ...'],
                ['Not only ... (but also)', 'Aux + S + V', '**Not only did she pass**, but she also ...'],
                ['No sooner ... than', 'Had + S + V3', '**No sooner had** he left **than** ...'],
                ['Hardly ... when', 'Had + S + V3', '**Hardly had** she sat down **when** ...'],
                ['Not until ...', 'Aux + S + V', '**Not until 1990 did** the law change.'],
                ['Only after / Only when / Only by', 'Aux + S + V', '**Only then did** we realize ...']
              ]
            }
          },
          { p: 'Bila kata keterangan negatif tidak di awal kalimat (*The researchers have never observed ...*), tidak ada inversi.' }
        ]
      },
      {
        judul: 'Conditional tanpa if',
        blok: [
          { p: 'Conditional tipe 2 dan 3 dapat ditulis tanpa **if** dengan memindahkan *were/had/should* ke depan subject. Pola ini formal dan sering muncul di Structure.' },
          {
            tabel: {
              kolom: ['Dengan if', 'Tanpa if', 'Tipe'],
              baris: [
                ['If I **were** the manager, ...', '**Were** I the manager, ...', 'Tipe 2 (unreal present)'],
                ['If the committee **had known**, ...', '**Had** the committee known, ...', 'Tipe 3 (unreal past)'],
                ['If you **should** need help, ...', '**Should** you need help, ...', 'formal']
              ]
            }
          },
          { tip: 'Jika setelah blank muncul subject lalu V3 dan klausa utama memakai *would have*, blank butuh **Had**. Jika setelah blank muncul subject + adjective/V-ing dan klausa utama memakai *would*, blank butuh **Were**.' }
        ]
      },
      {
        judul: 'Inversi setelah ekspresi tempat',
        blok: [
          { p: 'Frasa preposisi tempat di awal kalimat dapat diikuti verb lalu subject (full inversion): *Along the coast lie hundreds of villages.* Verb menyesuaikan subject yang datang **sesudahnya**.' },
          {
            tabel: {
              kolom: ['Pola', 'Contoh'],
              baris: [
                ['Prepositional phrase + V + S', '**At the top of the hill stand** the remains of a tower.'],
                ['Prepositional phrase + V + S', '**In the corner sits** a small wooden desk.']
              ]
            }
          },
          { awas: 'Jangan terkecoh urutan: tentukan subject (yang ada setelah verb), lalu cocokkan singular/plural-nya. Pada *the remains*, subject plural sehingga verb harus *stand*, bukan *stands*.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-inv-01',
        level: 'mudah',
        tanya: '____ have the researchers observed such a rapid change in ocean temperature.',
        opsi: ['Never', 'Always', 'Often', 'Sometimes'],
        kunci: 0,
        bahas: [
          'Kalimat memakai inversi *have + subject + V3*, yang dipicu oleh adverb negatif di awal kalimat.',
          '**Never** adalah adverb negatif sehingga inversi menjadi benar.',
          '*Always*, *Often*, dan *Sometimes* tidak memicu inversi; seharusnya *The researchers have always/often observed ...*.'
        ]
      },
      {
        id: 'toefl-str-inv-02',
        level: 'mudah',
        tanya: 'Not only ____ the examination, but she also received the highest score in her class.',
        opsi: ['she passed', 'did she pass', 'she did pass', 'passed she'],
        kunci: 1,
        bahas: [
          'Frasa **Not only** di awal kalimat menuntut partial inversion: auxiliary + subject + bare verb.',
          '**did she pass** adalah bentuk yang benar (past tense memakai *did* + bare verb).',
          '*she passed* dan *she did pass* tanpa inversi; *passed she* tidak memakai auxiliary sehingga bukan inversi baku.'
        ]
      },
      {
        id: 'toefl-str-inv-03',
        level: 'sedang',
        tanya: 'Rarely ____ a proposal that satisfied all the departments.',
        opsi: ['the director approved', 'did approve the director', 'did the director approve', 'the director did approve'],
        kunci: 2,
        bahas: [
          'Adverb negatif **Rarely** di awal kalimat memicu inversi auxiliary + subject + bare verb.',
          '**did the director approve** menempatkan auxiliary *did* sebelum subject dan bare verb sesudahnya.',
          '*the director approved* dan *the director did approve* tidak terinversi; *did approve the director* salah urutan subject dan verb.'
        ]
      },
      {
        id: 'toefl-str-inv-04',
        level: 'sedang',
        tanya: '____ had the meeting begun when the fire alarm went off.',
        opsi: ['No sooner', 'Not until', 'Only after', 'Hardly'],
        kunci: 3,
        bahas: [
          'Pola kalimat memakai pasangan **Hardly ... when ...**, sehingga blank harus berupa *Hardly* diikuti *had + S + V3*.',
          '**Hardly** tepat dipasangkan dengan *when* pada kalimat ini.',
          '*No sooner* harus dipasangkan dengan *than*, bukan *when*; *Not until* dan *Only after* menuntut *did/was* + S + V atau klausa lain, bukan *had* + *when*.'
        ],
        trik: 'Hafalkan pasangan: *No sooner ... than* dan *Hardly ... when*.'
      },
      {
        id: 'toefl-str-inv-05',
        level: 'sedang',
        tanya: '____ the committee known about the budget shortfall, it would have postponed the project.',
        opsi: ['If had', 'Has', 'Had', 'Was'],
        kunci: 2,
        bahas: [
          'Klausa utama memakai *would have postponed* (tipe 3), dan blank diikuti subject + V3 (*the committee known*).',
          '**Had** membentuk conditional tanpa *if*: *Had the committee known ..., it would have ...*.',
          '*If had* menggabungkan dua penanda; *Has* dan *Was* salah auxiliary untuk pola ini.'
        ]
      },
      {
        id: 'toefl-str-inv-06',
        level: 'sulit',
        tanya: 'At the top of the hill ____ the remains of an ancient watchtower.',
        opsi: ['stands', 'standing', 'do stand', 'stand'],
        kunci: 3,
        bahas: [
          'Frasa preposisi tempat di awal kalimat diikuti full inversion: verb + subject.',
          'Subject sesudah verb adalah **the remains** (plural), sehingga verb yang benar adalah **stand**.',
          '*stands* tunggal dan tidak cocok dengan *remains*; *standing* non-finite; *do stand* memakai auxiliary yang tidak sesuai untuk inversi tempat.'
        ],
        trik: 'Pada inversi tempat, verb muncul sebelum subject; cocokkan dulu dengan subject di belakang.'
      }
    ]
  },

  // ───────────────────────────── 7. COMPARISON ─────────────────────────────
  {
    id: 'comparison',
    judul: 'Comparatives dan Superlatives',
    ringkas: 'Membentuk comparative dan superlative yang benar serta memakai pola as ... as dan the -er ... the -er.',
    materi: [
      {
        judul: 'Comparative dan superlative',
        blok: [
          { p: '**Comparative** membandingkan dua hal dan biasanya diikuti **than**. **Superlative** membandingkan satu hal dengan semua yang lain dan memakai **the**.' },
          {
            tabel: {
              kolom: ['Jenis', 'Pola', 'Contoh'],
              baris: [
                ['Satu suku kata', '-er / the -est', '**larger** / **the largest**'],
                ['Dua suku kata atau lebih', 'more / the most + adjective', '**more careful** / **the most careful**'],
                ['Berakhiran -y', '-ier / the -iest', '**easier** / **the easiest**'],
                ['Irregular', 'berubah bentuk', 'good → **better** → **the best**; bad → **worse** → **the worst**'],
                ['Setara', 'as + adjective + as', '**as heavy as**']
              ]
            }
          },
          { p: 'Jangan menggabungkan dua penanda comparative (*more larger* salah) atau memakai *than* setelah *as ... as*.' }
        ]
      },
      {
        judul: 'Pola “makin ... makin ...”',
        blok: [
          { p: 'Pola **the + comparative, the + comparative** menyatakan hubungan sebab-akibat: *The higher the price, the lower the demand.*' },
          {
            tabel: {
              kolom: ['Pola', 'Contoh'],
              baris: [
                ['The -er ..., the -er ...', '**The lower** the temperature, **the more** energy the heater uses.'],
                ['The more + adj/noun ..., the more ...', '**The more carefully** the data are analyzed, **the more reliable** the results.']
              ]
            }
          },
          { p: 'Subject dan verb tetap mengikuti pola normal di belakang masing-masing comparative; jangan hilangkan subject.' }
        ]
      },
      {
        judul: 'Jebakan khas',
        blok: [
          {
            ul: [
              '**More + adjective-er** ganda: *more bigger* salah.',
              '**As ... than** campur: *as tall than* salah → *as tall as* atau *taller than*.',
              '**Superlative tanpa the**: gunakan *the* sebelum superlative yang menerangkan noun.',
              '**Of all / in + kelompok** adalah penanda superlative, bukan comparative.'
            ]
          },
          { tip: 'Jika melihat *than*, cari bentuk comparative (*-er / more*). Jika melihat *as ... as*, pastikan di tengahnya adjective/adverb bentuk dasar, bukan comparative.' },
          { awas: 'Dalam pola *the more carefully the data are analyzed*, verb tetap harus sesuai subject (*data* plural → *are analyzed*). Jangan mengira comparative mengubah aturan subject-verb agreement.' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-comp-01',
        level: 'mudah',
        tanya: 'The new library is much ____ than the old one.',
        opsi: ['larger', 'large', 'largest', 'more larger'],
        kunci: 0,
        bahas: [
          'Kata *than* menandakan comparative, dan *larger* adalah bentuk comparative satu suku kata.',
          '**larger** tepat karena *much* dapat memperkuat comparative.',
          '*large* bentuk dasar; *largest* superlative; *more larger* menggandakan penanda comparative.'
        ]
      },
      {
        id: 'toefl-str-comp-02',
        level: 'mudah',
        tanya: 'This year’s monsoon rains were not as heavy ____ last year’s.',
        opsi: ['than', 'as', 'so', 'that'],
        kunci: 1,
        bahas: [
          'Pola perbandingan setara adalah **as + adjective + as**.',
          '**as** melengkapi pasangan *as heavy ... as*.',
          '*than* dipakai untuk comparative, bukan *as ...*; *so* dan *that* tidak melengkapi pola ini.'
        ]
      },
      {
        id: 'toefl-str-comp-03',
        level: 'sedang',
        tanya: '____ the temperature, the more energy the heating system consumes.',
        opsi: ['Lower', 'The lowest', 'The lower', 'As lower'],
        kunci: 2,
        bahas: [
          'Kalimat memakai pola **the + comparative, the + comparative**: *The lower ..., the more ...*.',
          '**The lower** adalah comparative dengan *the* yang sejajar dengan *the more* di klausa kedua.',
          '*Lower* tanpa *the* tidak lengkap untuk pola ini; *The lowest* superlative; *As lower* salah bentuk.'
        ]
      },
      {
        id: 'toefl-str-comp-04',
        level: 'sedang',
        tanya: 'Mount Everest is ____ mountain in the world.',
        opsi: ['the higher', 'higher than', 'more high', 'the highest'],
        kunci: 3,
        bahas: [
          'Frasa *in the world* membandingkan satu gunung dengan semua gunung lain, sehingga dibutuhkan superlative.',
          '**the highest** adalah superlative yang tepat dan memakai *the*.',
          '*the higher* comparative; *higher than* butuh pembanding langsung; *more high* salah bentuk (seharusnya *higher*).'
        ]
      },
      {
        id: 'toefl-str-comp-05',
        level: 'sedang',
        tanya: 'Of all the proposals submitted, the one from the consulting firm was ____.',
        opsi: ['the most expensive', 'more expensive', 'most expensive than', 'as expensive'],
        kunci: 0,
        bahas: [
          'Penanda *Of all the proposals* menuntut superlative.',
          '**the most expensive** adalah superlative dua suku kata dengan *the* yang tepat.',
          '*more expensive* comparative; *most expensive than* mencampur superlative dengan *than*; *as expensive* butuh pasangan *as*.'
        ]
      },
      {
        id: 'toefl-str-comp-06',
        level: 'sulit',
        tanya: 'The more carefully the data ____, the more reliable the conclusions will be.',
        opsi: ['is analyzed', 'are analyzed', 'analyzing', 'analyzed'],
        kunci: 1,
        bahas: [
          'Klausa pertama berpola *the more + adverb + subject + verb*, dengan subject **the data** (plural).',
          'Data harus dipasifkan (*the data are analyzed*) dan verb plural, sehingga **are analyzed** yang tepat.',
          '*is analyzed* salah agreement; *analyzing* non-finite; *analyzed* tanpa auxiliary membuat klausa tidak lengkap.'
        ]
      }
    ]
  },

  // ───────────────────────────── 8. VERB FORM & STRUCTURE ─────────────────────────────
  {
    id: 'verb-form-structure',
    judul: 'Passive, Causative, dan To-Infinitive vs Gerund',
    ringkas: 'Memilih bentuk verb yang tepat dalam kalimat pasif, causative, serta pola to-infinitive dan gerund.',
    materi: [
      {
        judul: 'Passive voice',
        blok: [
          { p: 'Kalimat pasif dibentuk dengan **be + past participle (V3)**. Bentuk *be* menyesuaikan tense dan jumlah subject, bukan pelaku di belakang *by*.' },
          {
            tabel: {
              kolom: ['Tense', 'Active', 'Passive'],
              baris: [
                ['Simple present', 'The interns write the report.', 'The report **is written** by the interns.'],
                ['Simple past', 'The interns wrote the report.', 'The report **was written** by the interns.'],
                ['Present perfect', 'They have completed the report.', 'The report **has been completed**.'],
                ['Modal', 'They must sign the form.', 'The form **must be signed**.'],
                ['Passive infinitive', 'People believe the samples were damaged.', 'The samples **are believed to have been damaged**.']
              ]
            }
          },
          { p: 'Hanya verb transitif yang dapat dipasifkan. *Happen, occur, appear, arrive* tidak punya bentuk pasif.' }
        ]
      },
      {
        judul: 'Causative verbs',
        blok: [
          { p: '**Causative** menyatakan bahwa subject membuat atau menyuruh orang lain melakukan sesuatu.' },
          {
            tabel: {
              kolom: ['Pola', 'Contoh', 'Arti'],
              baris: [
                ['make / let / have + object + bare verb', 'The supervisor **made** the employees **read** the manual.', 'menyuruh/membuat'],
                ['get + object + to-infinitive', 'She **got** the technician **to check** the wiring.', 'membujuk/menyuruh'],
                ['have / get + object + V3', 'The director **had** the contract **signed** by legal.', 'menyuruh sesuatu dikerjakan'],
                ['help + object + (to) verb', 'He **helped** them **(to) finish** the work.', 'membantu']
              ]
            }
          },
          { p: 'Perhatikan: *make* dan *let* tidak memakai *to*, sedangkan *get* selalu memakai *to*. Bila objek dikenai aksi (bukan melakukan), gunakan **V3**.' }
        ]
      },
      {
        judul: 'To-infinitive vs gerund',
        blok: [
          {
            tabel: {
              kolom: ['Pola', 'Verb contoh', 'Contoh'],
              baris: [
                ['Verb + to-infinitive', 'decide, hope, plan, refuse, promise, agree, require', 'The museum **requires** visitors **to leave** their bags.'],
                ['Verb + gerund (V-ing)', 'suggest, avoid, consider, enjoy, finish, mind, postpone', 'The technician **suggested testing** the sensor.'],
                ['Preposition + gerund', 'aware of, interested in, before, after, without', 'They insisted **on testing** the sample.'],
                ['Adjective + to-infinitive', 'easy, difficult, important, ready', 'The data are **easy to analyze**.'],
                ['Verb + object + to-infinitive', 'advise, allow, require, remind, tell, encourage', 'The guide **reminded** us **to bring** a jacket.']
              ]
            }
          },
          { tip: 'Pertanyaan cepat: apakah blank mengikuti verb yang butuh *to V* (decide, require, promise) atau gerund (suggest, avoid, enjoy, preposisi)?' },
          { awas: 'Verb seperti *suggest* tidak boleh diikuti to-infinitive; setelah *suggest* gunakan **V-ing** atau *that + S + should + V*. Jangan juga menambah pronoun pada pola *have + object + V3* (*had the contract signed it* salah).' }
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-str-vform-01',
        level: 'mudah',
        tanya: 'The final report ____ by the interns before the deadline.',
        opsi: ['was completed', 'completed', 'was completing', 'has completed'],
        kunci: 0,
        bahas: [
          'Frasa *by the interns* menuntut passive voice dengan subject *The final report* (tunggal).',
          '**was completed** adalah simple past passive yang tepat (be + V3).',
          '*completed* aktif; *was completing* past continuous aktif; *has completed* aktif dan tidak cocok dengan *by the interns*.'
        ]
      },
      {
        id: 'toefl-str-vform-02',
        level: 'mudah',
        tanya: 'The supervisor made the new employees ____ the safety manual before starting work.',
        opsi: ['to read', 'read', 'reading', 'reads'],
        kunci: 1,
        bahas: [
          'Pola causative **make + object + bare verb** tidak memakai *to*.',
          '**read** adalah bare verb yang tepat setelah *made the new employees*.',
          '*to read* salah karena *make* tidak diikuti to-infinitive; *reading* dan *reads* tidak sesuai pola causative.'
        ]
      },
      {
        id: 'toefl-str-vform-03',
        level: 'sedang',
        tanya: 'The museum requires all visitors ____ their bags at the security desk.',
        opsi: ['leaving', 'leave', 'to leave', 'left'],
        kunci: 2,
        bahas: [
          'Pola **require + object + to-infinitive** membutuhkan *to* sebelum verb.',
          '**to leave** adalah bentuk yang tepat setelah *requires all visitors*.',
          '*leaving* salah karena *require* bukan verb pola gerund; *leave* bare verb tanpa *to*; *left* V3 tanpa auxiliary.'
        ]
      },
      {
        id: 'toefl-str-vform-04',
        level: 'sedang',
        tanya: 'The technician suggested ____ the faulty sensor before replacing the entire circuit board.',
        opsi: ['to test', 'test', 'that test', 'testing'],
        kunci: 3,
        bahas: [
          'Verb **suggest** diikuti gerund (V-ing) atau klausa *that + S + should + V*, bukan to-infinitive.',
          '**testing** adalah gerund yang tepat sebagai object of *suggested*.',
          '*to test* salah pola; *test* bare verb; *that test* klausa tanpa subject dan verb yang lengkap.'
        ]
      },
      {
        id: 'toefl-str-vform-05',
        level: 'sedang',
        tanya: 'The director had the revised contract ____ by the legal department before the meeting.',
        opsi: ['sign', 'to sign', 'signed', 'signing'],
        kunci: 2,
        bahas: [
          'Di sini kontrak **mengalami** aksi (ditandatangani), sehingga pola causative yang tepat adalah **have + object + V3**.',
          '**signed** adalah past participle yang tepat setelah *had the revised contract*.',
          '*sign* dan *to sign* berarti kontrak yang menandatangani; *signing* salah bentuk pada pola causative.'
        ]
      },
      {
        id: 'toefl-str-vform-06',
        level: 'sulit',
        tanya: 'The samples are believed ____ during the transport from the field station.',
        opsi: ['damaging', 'to damage', 'to have damaged', 'to have been damaged'],
        kunci: 3,
        bahas: [
          'Pola pasif **be believed + to-infinitive** membutuhkan infinitive pasif karena *the samples* mengalami aksi.',
          'Karena kerusakan terjadi sebelum kepercayaan itu, dipakai perfect passive infinitive **to have been damaged**.',
          '*damaging* salah bentuk; *to damage* dan *to have damaged* aktif sehingga sampel seolah merusak sesuatu.'
        ],
        trik: 'Subject pasif + verb kepercayaan (*is believed/is said*) → *to have been + V3* untuk aksi yang sudah terjadi.'
      }
    ]
  }

]);
