BELAJAR_TOPIK('toefl', 'RDG', [
  {
    id: 'main-idea',
    judul: 'Main Idea',
    ringkas: 'Menemukan gagasan utama bacaan, inti paragraf, judul terbaik, dan tujuan utama penulis.',
    materi: [
      {
        judul: 'Bentuk pertanyaan main idea',
        blok: [
          { p: 'Soal **main idea** menanyakan gagasan utama seluruh bacaan atau inti satu paragraf. Pertanyaan semacam ini biasanya muncul lebih dulu pada satu set soal bacaan.' },
          { ul: [
            '**What does the passage mainly discuss?** — gagasan utama seluruh bacaan.',
            '**What is the main idea of paragraph 2?** — inti satu paragraf.',
            '**Which of the following would be the best title?** — judul yang mewakili isi bacaan.',
            '**What is the author\'s main purpose?** — tujuan penulis menulis teks atau paragraf.'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Baca kalimat pertama dan terakhir setiap paragraf lebih dulu. Kalimat topik paling sering berada di awal paragraf.',
            'Tentukan **topik**: satu kata atau frasa benda yang dibahas di hampir semua paragraf.',
            'Tentukan **gagasan utama**: apa yang penulis katakan tentang topik itu. Jawaban yang benar memuat topik dan klaim penulis sekaligus.',
            'Coret pilihan yang hanya membahas satu detail, satu contoh, atau satu paragraf.',
            'Untuk soal judul, pilih yang mencakup seluruh bacaan tetapi tetap spesifik: jangan terlalu sempit dan jangan terlalu luas.'
          ] }
        ]
      },
      {
        judul: 'Menemukan kalimat topik',
        blok: [
          { p: 'Kalimat topik biasanya berupa pernyataan umum, lalu diikuti contoh, data, atau penjelasan. Jika kalimat pertama berupa anekdot atau contoh, kalimat topik bisa ada di kalimat kedua atau di akhir paragraf.' },
          { tip: 'Jika sebuah istilah diulang dengan sinonimnya di beberapa paragraf, istilah itulah topik bacaan. Gagasan utama = topik + hal yang dikatakan penulis tentang topik tersebut.' }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Terlalu sempit**: benar-benar disebut di teks, tetapi hanya satu detail atau satu contoh.',
            '**Terlalu luas**: mencakup topik yang jauh lebih besar daripada isi bacaan.',
            '**Benar tetapi bukan utama**: informasinya ada di teks, tetapi bukan yang dibahas penulis secara keseluruhan.',
            '**Salah fokus**: memakai istilah dari teks, tetapi digabung dengan klaim yang tidak dibahas.'
          ] },
          { awas: 'Jangan memilih jawaban hanya karena kalimatnya terdengar paling akademis atau memuat kata yang sama dengan teks. Jawaban utama harus mewakili semua paragraf.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-main-bacaan',
        jenis: 'bacaan',
        judul: 'Reading the Signs of an Unquiet Mountain',
        teks: [
          'Volcanoes are hard to study because their most important part—the magma chamber—lies kilometers underground and cannot be observed directly. Instead, volcanologists work like physicians examining a patient through instruments. They place seismometers on the slopes, measure tiny changes in ground shape with satellites and ground devices, and sample gases escaping from vents. Each signal is indirect and noisy. Rain can trigger small rockfalls that resemble volcanic tremor, and a change in air temperature can make the ground swell slightly. A single unusual reading therefore tells a researcher little.',
          'The solution is to combine many kinds of evidence over time. Before most eruptions, rising magma cracks the surrounding rock, producing swarms of small earthquakes. As magma moves upward, the summit may inflate like a slowly rising loaf of bread. New or changing gases, especially sulfur dioxide, often appear because magma releases dissolved gases as pressure drops. When all three signals rise together, scientists become concerned; when an earthquake swarm is accompanied by inflation and a sharp increase in gas output, an eruption is considered possible within days or weeks.',
          'Even so, prediction remains uncertain. Some volcanoes give clear warnings weeks in advance, while others erupt with almost no measurable signal. Mount Ontake in Japan erupted in 2014 with little recognized warning and killed more than sixty people. Volcanologists therefore rarely speak of certainty. They describe probabilities, define danger zones, and work with officials to decide when evacuation is necessary. Their most valuable product is not a single forecast but a continuous picture of how a mountain is changing.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-main-01',
        level: 'mudah',
        tanya: 'What does the passage mainly discuss?',
        opsi: [
          'The history of the deadliest volcanic eruptions in Japan',
          'The reasons why people choose to live near active volcanoes',
          'How volcanologists monitor volcanoes and why forecasting eruptions is difficult',
          'The differences between magma chambers and underground rock formations'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Bacaan membahas cara volcanologist memantau gunung api (paragraf 1–2) dan mengapa ramalan letusan tetap tidak pasti (paragraf 3). Pilihan C merangkum kedua hal itu.',
          'Pilihan A hanya menyebut satu contoh, yaitu letusan Ontake di Jepang, sehingga terlalu sempit.',
          'Pilihan B tidak dibahas sama sekali; bacaan tidak membahas alasan orang tinggal di dekat gunung api.',
          'Pilihan D juga tidak dibahas; magma chamber hanya disebut singkat sebagai bagian yang tidak dapat diamati langsung.'
        ],
        trik: 'Topik + klaim penulis: "pemantauan gunung api" + "ramalan tetap sulit".',
        arti: [['magma chamber', 'ruang magma'], ['seismometer', 'alat pengukur getaran tanah'], ['tremor', 'getaran kecil'], ['evacuation', 'pengungsian']]
      },
      {
        id: 'toefl-rdg-main-02',
        level: 'mudah',
        tanya: 'Which of the following would be the best title for the passage?',
        opsi: [
          'The Physics of Underground Magma Chambers',
          'A History of Volcanology in Japan',
          'How Earthquakes Reshape Mountain Landscapes',
          'Reading the Warning Signs of a Volcano'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Judul harus mewakili seluruh isi: membaca tanda-tanda perubahan gunung api untuk memperkirakan letusan. Pilihan D paling tepat karena mencakup pemantauan sekaligus peringatan dini.',
          'Pilihan A terlalu sempit: magma chamber hanya disebut di paragraf 1 sebagai bagian yang tidak terlihat.',
          'Pilihan B salah karena Jepang hanya muncul sebagai contoh letusan Ontake di paragraf 3.',
          'Pilihan C terlalu sempit dan menyesatkan: gempa hanya satu dari tiga sinyal yang dipantau.'
        ],
        trik: 'Judul yang baik = cakupan seluruh bacaan, bukan judul satu paragraf.',
        arti: [['magma chamber', 'ruang magma'], ['warning signs', 'tanda-tanda peringatan']]
      },
      {
        id: 'toefl-rdg-main-03',
        level: 'sedang',
        tanya: 'What is the main idea of paragraph 2?',
        opsi: [
          'Combining several signals over time gives a clearer warning than any single reading.',
          'Earthquake swarms are the most reliable single sign of an eruption.',
          'Magma usually rises slowly enough for scientists to measure it.',
          'Sulfur dioxide appears only after an eruption has already begun.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Paragraf 2 dibuka dengan "The solution is to combine many kinds of evidence over time" lalu menjelaskan tiga sinyal: gempa, inflasi, dan gas. Intinya, kombinasi sinyal lebih informatif daripada satu bacaan saja.',
          'Pilihan B salah karena gempa hanya salah satu dari tiga sinyal dan teks tidak menyebutnya paling andal.',
          'Pilihan C tidak dibahas; teks hanya mengatakan magma yang naik memecahkan batuan di sekitarnya.',
          'Pilihan D bertentangan dengan teks: gas muncul di permukaan justru sebelum letusan karena tekanan turun.'
        ],
        trik: 'Kalimat pertama paragraf 2 memuat inti: "combine many kinds of evidence over time".',
        arti: [['swarm', 'kawanan; rangkaian banyak'], ['inflate', 'menggembung'], ['dissolved', 'terlarut'], ['output', 'keluaran']]
      },
      {
        id: 'toefl-rdg-main-04',
        level: 'sedang',
        tanya: 'What is the author\'s main purpose in paragraph 3?',
        opsi: [
          'To argue that volcanic prediction should be abandoned',
          'To describe the geology of Mount Ontake',
          'To compare Japanese and American volcanoes',
          'To explain why eruption forecasts remain uncertain despite monitoring'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Paragraf 3 dibuka dengan "Even so, prediction remains uncertain", memberi contoh Ontake, lalu menjelaskan volcanologist berbicara dalam probabilitas. Tujuannya menjelaskan ketidakpastian ramalan meskipun sudah ada pemantauan.',
          'Pilihan A salah karena penulis tidak menyerukan penghentian prediksi; penulis justru menjelaskan cara kerja peringatan dini.',
          'Pilihan B salah karena Ontake hanya contoh singkat, bukan fokus paragraf.',
          'Pilihan C salah karena tidak ada perbandingan gunung api Jepang dan Amerika.'
        ],
        trik: 'Tujuan paragraf biasanya terlihat dari kalimat pembuka dan kalimat penutup paragraf itu.',
        arti: [['forecast', 'ramalan'], ['uncertain', 'tidak pasti'], ['probabilities', 'kemungkinan-kemungkinan'], ['recognized', 'yang dikenali']]
      },
      {
        id: 'toefl-rdg-main-05',
        level: 'sulit',
        tanya: 'What is the main topic of paragraph 1?',
        opsi: [
          'Why volcanic monitoring signals are indirect and open to misinterpretation',
          'The equipment used to measure volcanic earthquakes',
          'The chemical composition of volcanic gases',
          'The geological structure of a magma chamber'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Paragraf 1 menekankan bahwa magma chamber tidak terlihat, semua sinyal bersifat "indirect" dan "noisy", lalu memberi contoh rockfall dan perubahan suhu. Topiknya adalah sifat sinyal yang tidak langsung dan mudah disalahartikan.',
          'Pilihan B salah karena seismometer hanya satu contoh alat yang disebut sepintas.',
          'Pilihan C salah karena gas hanya disebut sekilas, tanpa komposisi kimianya.',
          'Pilihan D salah karena struktur magma chamber tidak dijelaskan sama sekali.'
        ],
        trik: 'Cari kata kunci yang diulang di paragraf: "indirect" dan "noisy".',
        arti: [['indirect', 'tidak langsung'], ['noisy', 'banyak gangguan; bising'], ['rockfall', 'runtuhan batu'], ['resemble', 'menyerupai']]
      },
      {
        id: 'toefl-rdg-main-06',
        level: 'sedang',
        tanya: 'According to paragraph 2, why do gases such as sulfur dioxide appear at the surface before an eruption?',
        opsi: [
          'Because rain washes them out of the surrounding rock',
          'Because magma releases dissolved gases as pressure drops',
          'Because the summit inflates like a slowly rising loaf of bread',
          'Because small earthquakes crack the gas vents open'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Paragraf 2 menyatakan "...magma releases dissolved gases as pressure drops". Jadi tekanan yang turun membuat gas terlarut lepas ke permukaan.',
          'Pilihan A salah; hujan disebut di paragraf 1 sebagai sumber noise, bukan penyebab munculnya gas.',
          'Pilihan C salah; inflasi adalah sinyal lain yang terjadi bersamaan, bukan penyebab munculnya gas.',
          'Pilihan D salah; gempa disebut memecahkan batuan di sekitar magma, bukan membuka vent gas.'
        ],
        arti: [['dissolved', 'terlarut'], ['pressure drops', 'tekanan turun'], ['summit', 'puncak'], ['vents', 'lubang keluarnya gas']]
      },
      {
        id: 'toefl-rdg-main-07',
        level: 'mudah',
        tanya: 'The word "swell" in paragraph 1 is closest in meaning to',
        opsi: [
          'expand',
          'sink',
          'harden',
          'darken'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-main-bacaan',
        bahas: [
          'Frasa "the ground swell slightly" berarti permukaan tanah sedikit menggembung atau membesar. "Expand" paling dekat maknanya.',
          'Pilihan B berlawanan: "sink" berarti tenggelam atau menyusut.',
          'Pilihan C tidak sesuai konteks; tanah tidak mengeras karena perubahan suhu.',
          'Pilihan D tidak berhubungan dengan perubahan bentuk tanah.'
        ],
        trik: 'Substitusi ke kalimat: "make the ground expand slightly" tetap logis.',
        arti: [['swell', 'menggembung'], ['slightly', 'sedikit'], ['sink', 'tenggelam']]
      }
    ]
  },
  {
    id: 'stated-detail',
    judul: 'Stated Detail',
    ringkas: 'Menjawab pertanyaan tentang informasi yang dinyatakan langsung dan eksplisit dalam bacaan.',
    materi: [
      {
        judul: 'Bentuk pertanyaan stated detail',
        blok: [
          { p: 'Pertanyaan **stated detail** meminta informasi yang tertulis jelas di bacaan. Kuncinya adalah menemukan kalimat yang memuat informasi itu, bukan mengandalkan ingatan atau pengetahuan umum.' },
          { ul: [
            '**According to paragraph 1, why...?**',
            '**According to the passage, what happened when...?**',
            '**The passage states that...**',
            '**Which of the following is mentioned in paragraph 2?**'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Tandai kata kunci pada pertanyaan: nama, angka, tahun, tempat, atau istilah teknis.',
            'Scan paragraf yang disebut untuk menemukan kata kunci itu atau sinonimnya. Teks sering memakai parafrase, bukan kata yang sama.',
            'Baca kalimat lengkap di sekitar kata kunci sampai kamu menemukan pernyataan yang menjawab pertanyaan.',
            'Cocokkan setiap kata pada opsi dengan kalimat tersebut: siapa, melakukan apa, kapan, di mana, dan mengapa.',
            'Pilih opsi yang seluruh unsurnya didukung kalimat, lalu buang opsi yang meleset di satu unsur saja.'
          ] }
        ]
      },
      {
        judul: 'Cara menemukan lokasi jawaban',
        blok: [
          { p: 'Urutan pertanyaan biasanya mengikuti urutan paragraf. Jika pertanyaan menyebut paragraf tertentu, jawabannya pasti di paragraf itu. Jika tidak menyebut paragraf, gunakan kata kunci untuk scan cepat, lalu periksa kalimat di sekitarnya.' },
          { tip: 'Parafrase adalah hal biasa: "received land and money" di teks bisa muncul sebagai "were paid for each mile" di opsi.' }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Benar tetapi salah tempat**: informasi itu ada di teks, tetapi di paragraf lain atau untuk hal lain.',
            '**Setengah benar**: sebagian opsi sesuai teks, tetapi ada satu kata yang ditukar atau ditambah.',
            '**Tukar sebab-akibat**: pelaku dan akibat dibalik.',
            '**Kata ekstrem**: *only*, *always*, *never*, *all* — periksa apakah teks benar-benar menyatakannya.',
            '**Angka atau nama tertukar**: tahun, jumlah, atau nama kelompok ditukar dengan yang lain.'
          ] },
          { awas: 'Jangan menjawab dari pengetahuan umum tentang topik bacaan. Jawaban harus ada di teks.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-stated-bacaan',
        jenis: 'bacaan',
        judul: 'The First Transcontinental Railroad',
        teks: [
          'In 1862, while the Civil War was underway, Congress passed the Pacific Railroad Act, authorizing two companies to build a rail line from the Missouri River to the Pacific coast. The Central Pacific would build eastward from Sacramento, California, the Union Pacific westward from Omaha, Nebraska. The government granted each company land along the route and lent it money for every mile of track laid, so both had strong incentives to build quickly. The lines met at Promontory, Utah, in May 1869, where a golden spike marked the completion of the first transcontinental railroad.',
          'Construction demanded enormous labor. The Central Pacific, facing a shortage of workers, hired thousands of Chinese immigrants, who at times made up four-fifths of its workforce. They blasted tunnels through Sierra Nevada granite, often working in deep snow. The Union Pacific relied largely on Irish immigrants and Civil War veterans, along with formerly enslaved people. Crews laid track across the Great Plains at remarkable speed, sometimes ten miles in a single day, but the work was dangerous, and many died from accidents, avalanches, and disease.',
          'The railroad transformed the country. A coast-to-coast journey that had taken months by wagon or ship now took about a week. Mail, manufactured goods, and farm products moved in both directions, and encouraged settlement of the West. At the same time, the companies received millions of acres that had belonged to Native American nations, and the tracks helped bring hunters who decimated the bison herds. For many Native communities, the railroad became a symbol of loss rather than progress.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-stated-01',
        level: 'mudah',
        tanya: 'According to paragraph 1, why did the two railroad companies have strong incentives to build quickly?',
        opsi: [
          'They were required to finish before the Civil War ended.',
          'They received land and money for each mile of track they laid.',
          'They competed for the same route through Promontory, Utah.',
          'They wanted to be the first to hire Chinese immigrant labor.'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 1 menyatakan "The government granted each company land along the route and lent it money for every mile of track laid, so both had strong incentives to build quickly." Pilihan B menyatakan hal yang sama.',
          'Pilihan A salah: Perang Saudara hanya menjadi latar waktu, tidak disebut sebagai tenggat.',
          'Pilihan C salah: Promontory disebut sebagai tempat pertemuan kedua jalur, bukan jalur yang diperebutkan.',
          'Pilihan D salah: tenaga kerja Tionghoa dibahas di paragraf 2 dan hanya untuk Central Pacific.'
        ],
        arti: [['incentives', 'dorongan; insentif'], ['granted', 'memberikan'], ['rail line', 'jalur kereta api'], ['golden spike', 'paku emas penanda selesainya rel']]
      },
      {
        id: 'toefl-rdg-stated-02',
        level: 'mudah',
        tanya: 'According to paragraph 1, where did the Central Pacific and Union Pacific lines meet?',
        opsi: [
          'Sacramento, California',
          'Omaha, Nebraska',
          'Promontory, Utah',
          'Along the Missouri River'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 1 menyebut "The two lines met at Promontory, Utah, in May 1869". Jadi jawabannya Promontory, Utah.',
          'Pilihan A salah: Sacramento adalah titik awal Central Pacific di California.',
          'Pilihan B salah: Omaha adalah titik awal Union Pacific di Nebraska.',
          'Pilihan D salah: Missouri River adalah batas timur yang disebut di awal paragraf, bukan tempat pertemuan.'
        ],
        trik: 'Tiga opsi pengecoh adalah nama tempat lain yang juga disebut di paragraf 1; pastikan perannya masing-masing.',
        arti: [['eastward', 'ke arah timur'], ['westward', 'ke arah barat'], ['underway', 'sedang berlangsung']]
      },
      {
        id: 'toefl-rdg-stated-03',
        level: 'sedang',
        tanya: 'According to paragraph 2, which group made up as much as four-fifths of the Central Pacific workforce?',
        opsi: [
          'Irish immigrants',
          'Chinese immigrants',
          'Civil War veterans',
          'Formerly enslaved people'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 2 menyebut Central Pacific "hired thousands of Chinese immigrants, who at times made up four-fifths of its workforce". Jadi jawabannya imigran Tionghoa.',
          'Pilihan A salah: imigran Irlandia terutama dipekerjakan Union Pacific.',
          'Pilihan C salah: veteran Perang Saudara juga disebut untuk Union Pacific.',
          'Pilihan D salah: orang yang sebelumnya diperbudak juga disebut dalam daftar pekerja Union Pacific.'
        ],
        trik: 'Perhatikan pasangan perusahaan–kelompok pekerja: Central Pacific = Tionghoa, Union Pacific = Irlandia dan veteran.',
        arti: [['workforce', 'tenaga kerja'], ['shortage', 'kekurangan'], ['blasted', 'meledakkan'], ['granite', 'batu granit']]
      },
      {
        id: 'toefl-rdg-stated-04',
        level: 'sedang',
        tanya: 'According to paragraph 2, what does the passage say about work on the Great Plains?',
        opsi: [
          'Crews sometimes laid ten miles of track in a single day.',
          'Laborers faced frequent avalanches in the mountains.',
          'Track laying was slower there than in the Sierra Nevada.',
          'Most of the work was done by Chinese immigrants.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 2 menyatakan "Crews laid track across the Great Plains at remarkable speed, sometimes ten miles in a single day". Pilihan A sesuai.',
          'Pilihan B salah: longsoran salju disebut untuk pekerjaan di Sierra Nevada, bukan Great Plains.',
          'Pilihan C salah: teks justru menyebut kecepatan luar biasa di Great Plains dan tidak membandingkannya sebagai lebih lambat.',
          'Pilihan D salah: pekerja Tionghoa terutama dibahas untuk Central Pacific di Sierra Nevada.'
        ],
        arti: [['Great Plains', 'dataran luas di Amerika bagian tengah'], ['remarkable', 'luar biasa'], ['avalanches', 'longsoran salju'], ['enslaved', 'diperbudak']]
      },
      {
        id: 'toefl-rdg-stated-05',
        level: 'sedang',
        tanya: 'According to paragraph 3, one negative consequence of the railroad was that',
        opsi: [
          'it reduced the amount of mail carried across the country',
          'it made coast-to-coast travel take longer than by ship',
          'it discouraged settlement of the western territories',
          'it helped hunters destroy large numbers of bison'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 3 menyatakan "the tracks helped bring hunters who decimated the bison herds". Jadi rel kereta membantu pemburu menghabisi kawanan bison.',
          'Pilihan A salah: surat disebut sebagai salah satu barang yang justru bergerak dua arah berkat kereta.',
          'Pilihan B salah: teks menyebut perjalanan lintas benua turun dari berbulan-bulan menjadi sekitar satu minggu, bukan lebih lama.',
          'Pilihan C salah: teks menyatakan kereta justru mendorong pemukiman di Barat.'
        ],
        arti: [['decimated', 'menghabisi sebagian besar'], ['bison herds', 'kawanan bison'], ['wagon', 'kereta pedati'], ['settlement', 'pemukiman']]
      },
      {
        id: 'toefl-rdg-stated-06',
        level: 'mudah',
        tanya: 'What does the passage mainly discuss?',
        opsi: [
          'The causes of the American Civil War',
          'The construction of the first transcontinental railroad and its effects',
          'The daily life of Chinese railroad workers in California',
          'The decline of Native American agriculture in the West'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Paragraf 1 membahas izin dan pembangunan jalur, paragraf 2 membahas tenaga kerja dan risikonya, paragraf 3 membahas dampaknya. Pilihan B merangkum semuanya.',
          'Pilihan A salah: Perang Saudara hanya disebut sebagai latar waktu pada 1862.',
          'Pilihan C salah: pekerja Tionghoa hanya dibahas di paragraf 2, itu pun bukan kehidupan sehari-hari mereka.',
          'Pilihan D salah: pertanian penduduk asli tidak dibahas; yang dibahas adalah hilangnya tanah dan bison.'
        ],
        trik: 'Pertanyaan main idea bisa muncul di antara soal detail; jawab dengan cakupan semua paragraf.',
        arti: [['transcontinental', 'lintas benua'], ['railroad', 'jalur kereta api']]
      },
      {
        id: 'toefl-rdg-stated-07',
        level: 'sulit',
        tanya: 'The word "decimated" in paragraph 3 is closest in meaning to',
        opsi: [
          'protected',
          'counted',
          'moved',
          'greatly reduced'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-stated-bacaan',
        bahas: [
          'Konteks "hunters who decimated the bison herds" berarti para pemburu menghabisi sebagian besar kawanan bison. "Greatly reduced" paling dekat.',
          'Pilihan A berlawanan dengan makna kalimat.',
          'Pilihan B hanya mirip secara bunyi dengan kata "decimal" (persepuluhan), tidak cocok dengan konteks perburuan.',
          'Pilihan C tidak sesuai: bison tidak dipindahkan, melainkan dibunuh dalam jumlah besar.'
        ],
        trik: 'Ganti dengan opsi: "hunters who greatly reduced the bison herds" memberi makna yang logis.',
        arti: [['decimate', 'menghabisi sebagian besar'], ['herds', 'kawanan']]
      }
    ]
  },
  {
    id: 'unstated-detail',
    judul: 'Unstated Detail (NOT / EXCEPT)',
    ringkas: 'Menjawab pertanyaan NOT, EXCEPT, dan TRUE dengan memeriksa setiap opsi terhadap teks.',
    materi: [
      {
        judul: 'Bentuk pertanyaan unstated detail',
        blok: [
          { p: 'Pertanyaan **unstated detail** meminta kita menemukan opsi yang **tidak disebut** atau **tidak benar** menurut bacaan. Tiga opsi lain didukung teks, satu opsi tidak.' },
          { ul: [
            '**According to the passage, all of the following are true EXCEPT...**',
            '**Which of the following is NOT mentioned in paragraph 2?**',
            '**The passage does NOT support which of the following statements?**',
            '**Which of the following statements is TRUE according to the passage?** — kebalikannya: cari satu opsi yang didukung teks.'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Tentukan kata kunci pada pertanyaan, misalnya nama tokoh, benda, atau paragraf yang dirujuk.',
            'Temukan bagian teks yang membahas kata kunci itu.',
            'Periksa opsi satu per satu. Beri tanda **B** jika didukung teks, **S** jika bertentangan, dan **T** jika tidak disebut sama sekali.',
            'Untuk soal NOT/EXCEPT, pilih opsi yang bertanda S atau T. Untuk soal TRUE, pilih opsi yang bertanda B.',
            'Waspadai opsi yang terdengar masuk akal secara umum tetapi tidak ada di teks: itulah jawaban NOT/EXCEPT yang dicari.'
          ] }
        ]
      },
      {
        judul: 'Membaca opsi dengan teliti',
        blok: [
          { p: 'Pengecoh sering dibuat dengan mengubah sedikit unsur: pelaku ditukar, waktu digeser, sebab dan akibat dibalik, atau cakupan diperluas dengan kata *all*, *only*, *never*. Satu kata yang salah sudah cukup untuk membuat opsi tidak didukung teks.' },
          { tip: 'Jika ragu antara dua opsi, kembali ke kalimat teks yang paling dekat dengan kata kunci dan bandingkan kata per kata.' }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Informasi logis tapi tidak disebut**: terdengar benar di dunia nyata, tetapi tidak ada di teks.',
            '**Tukar pelaku**: tindakan disebut, tetapi dilakukan oleh pihak lain.',
            '**Campur paragraf**: informasi ada di teks, tetapi bukan di bagian yang dimaksud.',
            '**Berlawanan**: opsi menyangkal apa yang dinyatakan teks.',
            '**Terlalu mutlak**: menambahkan *always*, *never*, atau *only* yang tidak ada di teks.'
          ] },
          { awas: 'Jangan memilih opsi hanya karena kalimatnya panjang atau memakai istilah dari bacaan.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-unstated-bacaan',
        jenis: 'bacaan',
        judul: 'The Waggle Dance of the Honeybee',
        teks: [
          'Honeybees communicate the location of food through movements known as the waggle dance. When a forager returns to the hive after finding a rich source of nectar, she may perform a figure-eight pattern on the comb. The straight middle run, the waggle, carries the most information. Its angle relative to vertical matches the angle of the food source relative to the sun, and the duration of the waggle indicates distance: a longer waggle signals a more distant source. Because the dance is performed in darkness, other bees cannot see it; instead, they follow the dancer closely and detect her movements through touch and the vibrations she produces.',
          'The dance does not convey only direction and distance. When researchers scented sugar water with particular flower odors, returning foragers carried the smell on their bodies, and bees that followed the dance later preferred that scent. Dancers also bring tiny samples of nectar, which followers taste. Thus a single dance combines spatial information with a chemical label of what to look for.',
          'The Austrian biologist Karl von Frisch first decoded the waggle dance in the 1940s and 1950s, work that earned him a Nobel Prize in 1973. His interpretation was later refined: the angle and duration are approximate, and followers do not simply copy the route. They use the dance as a guide and then search around the indicated area, relying on odor and memory. Because bees adjust their dance as the sun moves across the sky, the system is flexible rather than mechanical.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-unstated-01',
        level: 'mudah',
        tanya: 'According to paragraph 1, all of the following are part of the waggle dance EXCEPT',
        opsi: [
          'a figure-eight pattern performed on the comb',
          'a straight run whose angle relates to the sun',
          'buzzing sounds made during flight outside the hive',
          'a run whose duration indicates distance'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 1 menyebut pola angka delapan di comb, lari lurus dengan sudut terhadap matahari, dan durasi yang menunjukkan jarak. Bunyi berdengung saat terbang di luar hive tidak disebut sama sekali. Jadi C jawabannya.',
          'Pilihan A didukung teks: "she may perform a figure-eight pattern on the comb".',
          'Pilihan B didukung teks: "Its angle relative to vertical matches the angle of the food source relative to the sun".',
          'Pilihan D didukung teks: "the duration of the waggle indicates distance".'
        ],
        trik: 'Tiga opsi adalah kutipan teks; satu opsi menambah informasi yang tidak ada di bacaan.',
        arti: [['forager', 'lebah pencari makan'], ['nectar', 'nektar'], ['comb', 'sarang lebah berlapis lilin'], ['vibrations', 'getaran']]
      },
      {
        id: 'toefl-rdg-unstated-02',
        level: 'sedang',
        tanya: 'According to paragraph 2, the dance conveys all of the following EXCEPT',
        opsi: [
          'the direction of the food source',
          'the scent of the flowers',
          'a sample of nectar to taste',
          'the number of bees already feeding at the source'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 2 membahas arah, jarak, bau bunga yang menempel di tubuh lebah, dan sampel nektar yang bisa dicicipi. Jumlah lebah yang sudah makan di sumber makanan tidak pernah disebut, jadi D jawabannya.',
          'Pilihan A didukung paragraf 1 dan 2: paragraf 2 dibuka "does not convey only direction and distance", artinya keduanya disampaikan.',
          'Pilihan B didukung paragraf 2: lebah membawa bau bunga di tubuhnya dan pengikut memilih bau itu.',
          'Pilihan C didukung paragraf 2: "Dancers also bring tiny samples of nectar, which followers taste."'
        ],
        trik: 'Perhatikan kata "only" di kalimat pertama paragraf 2: arah dan jarak tetap disampaikan.',
        arti: [['convey', 'menyampaikan'], ['scented', 'diberi aroma'], ['taste', 'mencicipi'], ['spatial', 'berkaitan dengan ruang/tempat']]
      },
      {
        id: 'toefl-rdg-unstated-03',
        level: 'mudah',
        tanya: 'Which of the following is TRUE according to paragraph 1?',
        opsi: [
          'Bees following the dancer watch her movements from a distance.',
          'Followers detect the dancer\'s movements through touch and vibration.',
          'The angle of the waggle is measured relative to the hive entrance.',
          'Shorter waggles indicate more distant food sources.'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 1 menyatakan "they follow the dancer closely and detect her movements through touch and the vibrations she produces". Pilihan B sesuai.',
          'Pilihan A salah: suasananya gelap dan lebah tidak bisa melihat tarian, jadi mereka mengikuti dari dekat dengan sentuhan.',
          'Pilihan C salah: sudut diukur relatif terhadap vertikal dan posisi matahari, bukan pintu sarang.',
          'Pilihan D salah: teks menyatakan "a longer waggle signals a more distant source", jadi justru berlawanan.'
        ],
        arti: [['detect', 'mendeteksi; merasakan'], ['vertical', 'arah tegak lurus'], ['distant', 'jauh']]
      },
      {
        id: 'toefl-rdg-unstated-04',
        level: 'sedang',
        tanya: 'According to paragraph 3, all of the following are true of Karl von Frisch EXCEPT',
        opsi: [
          'He decoded the waggle dance in the 1940s and 1950s.',
          'He received a Nobel Prize in 1973.',
          'He studied the dance using modern video cameras.',
          'His interpretation was later refined.'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 3 menyebut von Frisch menguraikan tarian pada 1940-an dan 1950-an, mendapat Nobel 1973, dan tafsirannya kemudian disempurnakan. Kamera video modern tidak pernah disebut; bahkan tarian terjadi dalam gelap. Jadi C jawabannya.',
          'Pilihan A didukung teks: "first decoded the waggle dance in the 1940s and 1950s".',
          'Pilihan B didukung teks: "work that earned him a Nobel Prize in 1973".',
          'Pilihan D didukung teks: "His interpretation was later refined".'
        ],
        arti: [['decoded', 'menguraikan; memecahkan makna'], ['refined', 'disempurnakan'], ['approximate', 'perkiraan; tidak persis']]
      },
      {
        id: 'toefl-rdg-unstated-05',
        level: 'sulit',
        tanya: 'According to paragraph 3, which of the following is NOT true of follower bees?',
        opsi: [
          'They copy the dancer\'s exact route without searching.',
          'They search around the area indicated by the dance.',
          'They rely on odor and memory to find flowers.',
          'They can follow a dance that the dancer has adjusted to the sun\'s movement.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 3 justru menyatakan "followers do not simply copy the route" dan "search around the indicated area". Jadi pernyataan bahwa mereka meniru rute persis tanpa mencari adalah yang tidak benar.',
          'Pilihan B didukung teks: "then search around the indicated area".',
          'Pilihan C didukung teks: "relying on odor and memory to locate the flowers".',
          'Pilihan D didukung teks: "bees can adjust their dance as the sun moves across the sky", sehingga pengikut mengikuti tarian yang disesuaikan.'
        ],
        trik: 'Kalimat "do not simply copy" langsung membatalkan opsi A.',
        arti: [['copy', 'meniru'], ['route', 'rute; jalur'], ['adjust', 'menyesuaikan'], ['relying on', 'mengandalkan']]
      },
      {
        id: 'toefl-rdg-unstated-06',
        level: 'mudah',
        tanya: 'What does the duration of the waggle indicate?',
        opsi: [
          'The angle of the food source relative to the sun',
          'The type of flower the forager visited',
          'The distance to the food source',
          'The number of foragers in the hive'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Paragraf 1 menyatakan "the duration of the waggle indicates distance". Jadi durasi menunjukkan jarak ke sumber makanan.',
          'Pilihan A salah: sudut menunjukkan arah relatif terhadap matahari, bukan durasi.',
          'Pilihan B salah: jenis bunga dikaitkan dengan bau yang dibawa, bukan durasi tarian.',
          'Pilihan D salah: jumlah lebah tidak dibahas dalam bacaan.'
        ],
        arti: [['duration', 'lama berlangsungnya'], ['indicate', 'menunjukkan']]
      },
      {
        id: 'toefl-rdg-unstated-07',
        level: 'sedang',
        tanya: 'The word "refined" in paragraph 3 is closest in meaning to',
        opsi: [
          'improved',
          'rejected',
          'simplified',
          'translated'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-unstated-bacaan',
        bahas: [
          'Kalimat "His interpretation was later refined" diikuti penjelasan bahwa sudut dan durasi ternyata perkiraan, bukan tepat. Artinya tafsiran itu disempurnakan atau diperbaiki, sejalan dengan "improved".',
          'Pilihan B berlawanan: tafsiran von Frisch tidak ditolak, hanya diperbaiki.',
          'Pilihan C tidak tepat: penjelasan berikutnya justru menambah nuansa, bukan menyederhanakan.',
          'Pilihan D tidak sesuai konteks; tidak ada penerjemahan dalam kalimat tersebut.'
        ],
        arti: [['interpretation', 'tafsiran'], ['refined', 'disempurnakan'], ['mechanical', 'mekanis; kaku']]
      }
    ]
  },
  {
    id: 'vocabulary',
    judul: 'Vocabulary in Context',
    ringkas: 'Menentukan arti kata dalam konteks bacaan melalui petunjuk kalimat dan substitusi.',
    materi: [
      {
        judul: 'Bentuk pertanyaan vocabulary',
        blok: [
          { p: 'Pertanyaan **vocabulary in context** meminta arti sebuah kata atau frasa **di dalam bacaan**, bukan arti kamus yang paling umum. Kata yang ditanyakan biasanya kata kerja, kata sifat, atau kata benda yang cukup sukar.' },
          { ul: [
            '**The word "X" in paragraph 2 is closest in meaning to...**',
            '**In stating that..., the author means that...**',
            '**The phrase "X" in paragraph 3 could best be replaced by...**'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Temukan kata yang ditanyakan di paragraf yang disebut, lalu baca kalimat lengkapnya dan satu kalimat sebelum serta sesudahnya.',
            'Tentukan kelas kata dan perannya dalam kalimat: apakah kata kerja, kata sifat, atau kata benda.',
            'Cari petunjuk konteks: contoh, kontras (*but*, *however*), sebab-akibat, definisi, atau daftar yang menjelaskan kata itu.',
            'Substitusikan setiap opsi ke kalimat asli. Pilih opsi yang membuat kalimat tetap logis dan sesuai topik bacaan.',
            'Buang opsi yang hanya mirip bunyinya, merupakan antonim, atau memakai arti kamus yang tidak cocok dengan konteks.'
          ] }
        ]
      },
      {
        judul: 'Memanfaatkan petunjuk konteks',
        blok: [
          { p: 'Jika kata asing, lihat kata di sekitarnya. Contoh setelah kata bisa menjelaskan artinya; kalimat dengan *but* atau *although* sering memberi lawan kata; kalimat sebab-akibat menunjukkan arah makna. Kata yang sama juga bisa muncul lagi di paragraf lain dengan arti yang menguatkan.' },
          { tip: 'Jangan tergoda memilih sinonim yang paling umum jika tidak cocok dengan kalimat. Uji selalu dengan substitusi.' }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Antonim**: opsi yang maknanya berlawanan dengan kata di teks.',
            '**Arti umum yang salah konteks**: kata punya beberapa arti; hanya satu yang cocok di kalimat itu.',
            '**Kata mirip**: mirip ejaan atau bunyi dengan kata lain, tetapi tidak berhubungan.',
            '**Terlalu kuat atau terlalu lemah**: sinonim dekat tetapi nuansanya berlebihan.',
            '**Makna harfiah di konteks kiasan**: kata dipakai kiasan sehingga perlu makna kiasnya.'
          ] },
          { awas: 'Kata yang ditanyakan bisa tampil dalam bentuk berimbuhan (*-ed*, *-ing*, *-s*); sesuaikan bentuknya saat menguji opsi.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-vocab-bacaan',
        jenis: 'bacaan',
        judul: 'From Receipts to Paper Money',
        teks: [
          'Before paper money, merchants in many societies used coins of gold, silver, or copper. Carrying large sums of metal was risky and heavy, especially along trade routes. In Tang-era China, around the eighth century, merchants began leaving coins with trusted agents and receiving written receipts in return. These receipts could be used to reclaim the metal later, and by the Song dynasty the government had taken over the practice, issuing standardized notes accepted for taxes and in markets. The first true government-issued paper currency was thus born from a practical problem: how to move value without moving weight.',
          'Paper money spread slowly. In Europe it appeared much later, helped by Marco Polo, who described Chinese notes with astonishment in the late thirteenth century. Early European banknotes were issued by private banks and goldsmiths, and their value depended on public confidence in the promise of the issuer to exchange them for coin. When that confidence faltered, because of war, excessive printing, or rumors of insolvency, holders rushed to redeem their notes, and their value collapsed.',
          'The history of paper currency carries a persistent lesson. A note is worth only what people believe it can buy, whether that belief rests on a promise to pay gold or on the authority of a government. Governments have frequently overissued notes, particularly to fund wars, and each episode of overissue has been followed by inflation and a loss of trust. Modern central banks manage money largely to preserve that trust, because once confidence in a currency erodes, restoring it is slow and costly.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-vocab-01',
        level: 'mudah',
        tanya: 'The word "reclaim" in paragraph 1 is closest in meaning to',
        opsi: [
          'give away',
          'count out',
          'lock up',
          'get back'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Konteks: pedagang meninggalkan koin mereka pada agen tepercaya dan menerima tanda terima; tanda terima itu dipakai untuk "reclaim the metal later". Artinya mengambil kembali logam tersebut. "Get back" paling tepat.',
          'Pilihan A berlawanan: "give away" berarti memberikan, padahal koin dititipkan lalu diambil kembali.',
          'Pilihan B tidak sesuai: menghitung koin bukan fungsi tanda terima.',
          'Pilihan C tidak sesuai: mengunci koin tidak menjelaskan hubungan tanda terima dengan pengambilan kembali.'
        ],
        trik: 'Substitusi: receipts could be used to get back the metal later.',
        arti: [['reclaim', 'mengambil kembali'], ['receipts', 'tanda terima'], ['trusted agents', 'agen yang dipercaya']]
      },
      {
        id: 'toefl-rdg-vocab-02',
        level: 'sedang',
        tanya: 'The word "astonishment" in paragraph 2 is closest in meaning to',
        opsi: [
          'strong disapproval',
          'great surprise',
          'careful study',
          'quiet relief'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Marco Polo menggambarkan uang kertas Tiongkok dengan "astonishment" karena hal itu sangat baru bagi orang Eropa. Maknanya keheranan besar, sejalan dengan "great surprise".',
          'Pilihan A salah: tidak ada nada tidak setuju dalam kalimat itu.',
          'Pilihan C salah: "astonishment" adalah perasaan, bukan kegiatan meneliti.',
          'Pilihan D salah: tidak ada petunjuk kelegaan dalam konteks tersebut.'
        ],
        arti: [['astonishment', 'keheranan'], ['goldsmiths', 'pandai emas'], ['issuer', 'penerbit uang']]
      },
      {
        id: 'toefl-rdg-vocab-03',
        level: 'sedang',
        tanya: 'The word "falter" in paragraph 2 is closest in meaning to',
        opsi: [
          'grew quickly',
          'became weaker',
          'became official',
          'spread widely'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Kalimat: "When that confidence faltered, because of war, excessive printing, or rumors of insolvency, holders rushed to redeem their notes". Kepercayaan yang melemah memicu penukaran massal, jadi "falter" berarti melemah atau goyah.',
          'Pilihan A berlawanan: kepercayaan tidak tumbuh cepat ketika perang dan pencetakan berlebihan terjadi.',
          'Pilihan C tidak masuk akal: kepercayaan tidak menjadi resmi.',
          'Pilihan D tidak sesuai: yang menyebar adalah uang kertas, bukan kepercayaan yang melemah.'
        ],
        arti: [['falter', 'melemah; goyah'], ['excessive', 'berlebihan'], ['redeem', 'menukarkan kembali'], ['collapsed', 'runtuh; jatuh drastis']]
      },
      {
        id: 'toefl-rdg-vocab-04',
        level: 'sulit',
        tanya: 'The word "insolvency" in paragraph 2 is closest in meaning to',
        opsi: [
          'a shortage of gold coins',
          'a sudden rise in prices',
          'an inability to pay debts',
          'a new law on banking'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          '"Rumors of insolvency" adalah kabar bahwa penerbit uang tidak mampu membayar kewajibannya. Itu sebabnya pemegang uang bergegas menukarkan catatan mereka. "Inability to pay debts" paling dekat.',
          'Pilihan A terlalu sempit: kekurangan koin bisa menjadi penyebab, tetapi bukan makna istilahnya.',
          'Pilihan B adalah inflasi, yang justru muncul setelah kepercayaan runtuh, bukan makna insolvency.',
          'Pilihan D tidak berhubungan dengan makna kata tersebut.'
        ],
        trik: 'Petunjuk konteks: setelah "rumors of insolvency", orang bergegas menukar uang → penerbit diragukan mampu membayar.',
        arti: [['insolvency', 'ketidakmampuan membayar utang'], ['rumors', 'kabar burung; desas-desus'], ['holders', 'pemegang']]
      },
      {
        id: 'toefl-rdg-vocab-05',
        level: 'sedang',
        tanya: 'The word "persistent" in paragraph 3 is closest in meaning to',
        opsi: [
          'painful',
          'hidden',
          'simple',
          'lasting'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Paragraf 3 menyebut "a persistent lesson" yang berlaku dari uang kertas masa lalu sampai bank sentral modern: pelajaran yang terus bertahan. "Lasting" paling dekat.',
          'Pilihan A tidak didukung konteks; pelajaran itu tidak digambarkan menyakitkan.',
          'Pilihan B berlawanan: pelajaran itu justru dijelaskan berulang dalam sejarah.',
          'Pilihan C tidak sesuai: pelajaran tentang kepercayaan bukan pelajaran yang sederhana, melainkan yang berlanjut.'
        ],
        arti: [['persistent', 'bertahan lama'], ['overissue', 'mencetak uang secara berlebihan'], ['erodes', 'terkikis; melemah']]
      },
      {
        id: 'toefl-rdg-vocab-06',
        level: 'mudah',
        tanya: 'What does the passage mainly discuss?',
        opsi: [
          'The reasons why merchants preferred gold and silver coins',
          'The travels of Marco Polo in thirteenth-century China',
          'The history of paper money and the role of public trust in its value',
          'How modern central banks print banknotes'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Bacaan menelusuri asal uang kertas di Tiongkok, penyebarannya ke Eropa, dan pelajaran bahwa nilainya bergantung pada kepercayaan. Pilihan C mencakup ketiganya.',
          'Pilihan A salah: kelemahan koin logam hanya menjadi latar di paragraf 1, bukan topik utama.',
          'Pilihan B salah: Marco Polo hanya disebut satu kali sebagai contoh perantara.',
          'Pilihan D salah: bank sentral hanya disebut sekilas di akhir paragraf 3.'
        ],
        arti: [['public trust', 'kepercayaan publik'], ['banknotes', 'uang kertas']]
      },
      {
        id: 'toefl-rdg-vocab-07',
        level: 'sedang',
        tanya: 'According to paragraph 1, what problem did written receipts solve for Chinese merchants?',
        opsi: [
          'They made it possible to move value without carrying heavy metal.',
          'They made coins easier to manufacture.',
          'They allowed merchants to pay taxes without using metal.',
          'They helped the Song government win control of trade routes.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-vocab-bacaan',
        bahas: [
          'Paragraf 1 menyebut membawa logam dalam jumlah besar "risky and heavy" dan menutup dengan "how to move value without moving weight". Tanda terima mengatasi masalah itu.',
          'Pilihan B salah: tanda terima tidak membahas pembuatan koin.',
          'Pilihan C menyesatkan: uang kertas Song diterima untuk pajak, tetapi masalah yang dipecahkan tanda terima adalah berat dan risiko membawa logam.',
          'Pilihan D salah: jalur dagang hanya disebut sebagai tempat membawa koin, bukan sasaran politik.'
        ],
        arti: [['receipts', 'tanda terima'], ['risky', 'berisiko'], ['trade routes', 'jalur perdagangan']]
      }
    ]
  },
  {
    id: 'reference',
    judul: 'Reference (Pronoun Referents)',
    ringkas: 'Menentukan kata yang dirujuk oleh pronoun atau kata penunjuk seperti it, they, this, dan those.',
    materi: [
      {
        judul: 'Bentuk pertanyaan reference',
        blok: [
          { p: 'Pertanyaan **reference** menanyakan kata atau frasa yang dirujuk oleh sebuah pronoun atau kata penunjuk di bacaan.' },
          { ul: [
            '**The word "it" in paragraph 2 refers to...**',
            '**What does "these" in paragraph 1 refer to?**',
            '**The word "this" in paragraph 3 refers to which of the following?**',
            '**In line/paragraph..., "their" refers to...** — di TOEFL ITP, rujukan selalu ke paragraf, bukan nomor baris.'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Temukan pronoun di kalimat yang disebut, lalu baca kalimat itu dan kalimat sebelumnya.',
            'Periksa jenis dan jumlah: *it* menunjuk benda atau gagasan tunggal, *they/them/their* menunjuk benda jamak atau orang, *this/these* bisa menunjuk kata benda atau seluruh gagasan sebelumnya.',
            'Cari noun yang cocok secara makna dan peran: siapa yang melakukan tindakan atau sedang dibicarakan.',
            'Substitusikan kandidat ke kalimat. Jika kalimat tetap logis dan alami, kandidat itu jawabannya.',
            'Buang opsi yang hanya noun terdekat tetapi tidak cocok secara makna, jumlah, atau logika kalimat.'
          ] }
        ]
      },
      {
        judul: 'Jenis pronoun yang sering diuji',
        blok: [
          { tabel: { kolom: ['Pronoun', 'Petunjuk rujukan'], baris: [
            ['it / its', 'benda atau gagasan tunggal yang baru disebut; *its* menandai kepemilikan'],
            ['they / them / their', 'benda jamak atau sekelompok orang yang disebut sebelumnya'],
            ['this / these', 'benda atau seluruh gagasan dalam klausa/kalimat sebelumnya'],
            ['those / that', 'benda jamak/tunggal yang sudah disebut, sering dalam perbandingan'],
            ['such', 'jenis benda atau situasi yang baru saja dijelaskan']
          ] } }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Noun terdekat**: jarak belum tentu menentukan; yang penting kecocokan makna dan peran.',
            '**Gagasan vs kata**: *this* kadang merujuk seluruh klausa, bukan satu noun sesudahnya.',
            '**Tunggal vs jamak**: opsi jamak salah untuk *it*, atau sebaliknya.',
            '**Pelaku vs pihak lain**: pronoun bisa merujuk pihak yang mengalami, bukan yang bertindak.'
          ] },
          { awas: 'Selalu uji dengan mengganti pronoun memakai opsi. Jika hasil kalimatnya janggal, opsi itu salah.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-ref-bacaan',
        jenis: 'bacaan',
        judul: 'The Living Architecture of Coral Reefs',
        teks: [
          'Coral reefs are built by tiny animals called polyps that live in colonies. Each polyp secretes a hard cup of calcium carbonate, and as generations of polyps grow on the skeletons of those before them, the reef slowly accumulates. Reef-building corals have a partnership with single-celled algae called zooxanthellae, which live inside their tissues. The algae use sunlight to make food and pass much of it to their host; in return, the coral gives the algae shelter and nutrients. This relationship explains why most reef-building corals live in clear, shallow water, where sunlight reaches easily.',
          'A coral reef supports an extraordinary variety of life. Although reefs cover less than one percent of the ocean floor, they provide habitat for roughly a quarter of all marine species at some point in their lives. Fish hide in the branching structures, sponges and worms bore into the rock, and sharks and sea turtles hunt along the edges. Many of these animals also help the reef: grazing fish remove seaweed that would block sunlight, and sea urchins do a similar service where fish are scarce.',
          'Reefs, however, are under stress. When water becomes unusually warm, the corals expel their algae, losing both their color and a major source of food; this is called bleaching. A bleached coral is not dead and can recover if the heat passes quickly, but prolonged stress often kills it. Pollution, excess sediment from coastal construction, and destructive fishing add to the damage. Scientists therefore regard reefs as sensitive indicators of ocean health: their condition reveals pressures harder to detect elsewhere.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-ref-01',
        level: 'mudah',
        tanya: 'The word "those" in paragraph 1 refers to',
        opsi: [
          'earlier polyps',
          'hard cups of calcium carbonate',
          'single-celled algae',
          'other coral reefs'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Kalimatnya: "as generations of polyps grow on the skeletons of those before them". *Those* menggantikan *polyps*: generasi polip tumbuh di atas kerangka polip generasi sebelumnya.',
          'Pilihan B salah: kerangka berasal dari polip, bukan dari cangkir kalsium karbonat itu sendiri.',
          'Pilihan C salah: alga baru disebut di kalimat berikutnya.',
          'Pilihan D salah: terumbu belum menjadi topik rujukan di kalimat itu.'
        ],
        trik: 'Ganti "those" dengan opsi: "skeletons of earlier polyps before them" logis.',
        arti: [['polyps', 'polip (hewan kecil pembentuk karang)'], ['secretes', 'mengeluarkan'], ['skeletons', 'kerangka'], ['accumulates', 'menumpuk']]
      },
      {
        id: 'toefl-rdg-ref-02',
        level: 'sedang',
        tanya: 'The word "it" in paragraph 1 ("they pass much of it to their host") refers to',
        opsi: [
          'the sunlight',
          'the food made by the algae',
          'the shelter provided by the coral',
          'the partnership between coral and algae'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Kalimat sebelumnya: "The algae use sunlight to make food, and they pass much of it to their host". *It* merujuk pada makanan yang dibuat alga.',
          'Pilihan A salah: sinar matahari dipakai untuk membuat makanan, bukan yang diberikan ke koral.',
          'Pilihan C salah: perlindungan justru diberikan koral kepada alga, bukan sebaliknya.',
          'Pilihan D salah: kemitraan adalah hubungannya, bukan sesuatu yang bisa "diberikan".'
        ],
        arti: [['algae', 'ganggang'], ['host', 'inang'], ['shelter', 'tempat berlindung'], ['nutrients', 'zat gizi']]
      },
      {
        id: 'toefl-rdg-ref-03',
        level: 'sedang',
        tanya: 'The word "these animals" in paragraph 2 refers to',
        opsi: [
          'fish and sea urchins only',
          'scientists who study the reef',
          'sponges and worms that bore into rock',
          'the marine animals living on the reef mentioned just before'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Kalimat sebelumnya menyebut fish, sponges and worms, sharks and sea turtles. "Many of these animals also help the reef" merujuk pada hewan-hewan laut yang tinggal di terumbu itu.',
          'Pilihan A salah: ikan dan bulu babi laut tidak disebut dalam kalimat sebelumnya; bulu babi baru muncul sesudahnya.',
          'Pilihan B salah: tidak ada ilmuwan di kalimat sebelumnya.',
          'Pilihan C salah: hanya sebagian dari hewan yang disebut, sehingga tidak lengkap.'
        ],
        arti: [['sponges', 'spons laut'], ['bore into', 'menggali ke dalam'], ['grazing fish', 'ikan pemakan tumbuhan/alga'], ['seaweed', 'rumput laut']]
      },
      {
        id: 'toefl-rdg-ref-04',
        level: 'sulit',
        tanya: 'The word "this" in paragraph 3 refers to',
        opsi: [
          'the death of a coral',
          'the warming of the water',
          'the loss of algae and color by corals',
          'the recovery of a bleached coral'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Kalimat: "the corals expel their algae, losing both their color and a major source of food; this is called bleaching". *This* merujuk pada peristiwa koral mengeluarkan alga sehingga kehilangan warna dan sumber makanannya.',
          'Pilihan A salah: koral yang memutih belum tentu mati, malah disebut "not dead" di kalimat berikutnya.',
          'Pilihan B salah: air menghangat adalah pemicu, bukan yang disebut bleaching.',
          'Pilihan D salah: pemulihan dibahas sesudahnya dan bukan yang dinamai bleaching.'
        ],
        trik: '*This* sering merujuk seluruh klausa sebelumnya, bukan satu noun.',
        arti: [['expel', 'mengeluarkan'], ['bleaching', 'pemutihan karang'], ['prolonged', 'berkepanjangan'], ['sediment', 'endapan lumpur']]
      },
      {
        id: 'toefl-rdg-ref-05',
        level: 'sedang',
        tanya: 'The word "their" in paragraph 3 ("their condition reveals") refers to',
        opsi: [
          'scientists',
          'pressures',
          'ocean waters',
          'reefs'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Kalimat: "Scientists therefore regard reefs as sensitive indicators of ocean health: their condition reveals pressures...". *Their* merujuk pada reefs: kondisi terumbu menunjukkan tekanan lingkungan.',
          'Pilihan A salah: ilmuwan adalah subjek kalimat, bukan pemilik kondisi yang dibahas.',
          'Pilihan B salah: tekanan adalah yang diungkap, bukan yang memiliki kondisi.',
          'Pilihan C salah: kesehatan laut adalah konteks, tetapi kata *their* merujuk benda jamak yang menjadi indikator, yaitu terumbu.'
        ],
        trik: 'Substitusi: "reefs... their condition reveals" → "kondisi terumbu menunjukkan".',
        arti: [['indicators', 'petunjuk; indikator'], ['reveals', 'mengungkap'], ['condition', 'kondisi']]
      },
      {
        id: 'toefl-rdg-ref-06',
        level: 'mudah',
        tanya: 'According to paragraph 1, why do most reef-building corals live in clear, shallow water?',
        opsi: [
          'They need sunlight to reach the algae that live in their tissues.',
          'They cannot survive in water that contains salt.',
          'They must stay close to sharks and sea turtles.',
          'They need cold water to secrete calcium carbonate.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Paragraf 1 menyatakan alga memakai sinar matahari untuk membuat makanan, lalu "This relationship explains why most reef-building corals live in clear, shallow water, where sunlight reaches easily." Jadi cahaya matahari harus mencapai alga.',
          'Pilihan B salah: air laut justru mengandung garam; tidak dibahas sebagai masalah.',
          'Pilihan C salah: hiu dan penyu disebut di paragraf 2, bukan alasan koral hidup di air dangkal.',
          'Pilihan D salah: tidak ada syarat air dingin; yang disebut justru air jernih dan dangkal agar cahaya masuk.'
        ],
        arti: [['shallow', 'dangkal'], ['tissues', 'jaringan'], ['partnership', 'kemitraan']]
      },
      {
        id: 'toefl-rdg-ref-07',
        level: 'sedang',
        tanya: 'The word "scarce" in paragraph 2 is closest in meaning to',
        opsi: [
          'abundant',
          'not plentiful',
          'dangerous',
          'hidden'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-ref-bacaan',
        bahas: [
          'Konteks: bulu babi laut melakukan layanan serupa "where fish are scarce", yaitu di tempat ikan sedikit atau tidak banyak. "Not plentiful" paling tepat.',
          'Pilihan A adalah antonimnya: "abundant" berarti berlimpah.',
          'Pilihan C tidak sesuai: kelangkaan ikan bukan soal bahaya.',
          'Pilihan D tidak sesuai: ikan yang tersembunyi tidak berkaitan dengan makna kata.'
        ],
        arti: [['scarce', 'langka; sedikit'], ['sea urchins', 'bulu babi laut'], ['branching', 'bercabang']]
      }
    ]
  },
  {
    id: 'inference',
    judul: 'Inference',
    ringkas: 'Menarik kesimpulan logis satu langkah dari petunjuk yang tersirat dalam bacaan.',
    materi: [
      {
        judul: 'Bentuk pertanyaan inference',
        blok: [
          { p: 'Pertanyaan **inference** meminta kesimpulan yang tidak ditulis langsung, tetapi didukung petunjuk dalam teks. Jawaban yang benar selalu bisa dibuktikan dari kalimat tertentu.' },
          { ul: [
            '**It can be inferred from the passage that...**',
            '**The passage suggests that...**',
            '**What can be concluded about...?**',
            '**The author implies that...**'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Temukan kata kunci pertanyaan dan bagian teks yang membahasnya.',
            'Cari petunjuk: hubungan sebab-akibat, kontras, urutan waktu, pilihan kata, atau perbandingan.',
            'Rumuskan kesimpulan sekecil mungkin: satu langkah logis dari petunjuk, bukan lompatan besar.',
            'Uji setiap opsi: jika opsi membutuhkan informasi dari luar teks atau terlalu mutlak, buang.',
            'Buang opsi yang hanya mengulang detail tertulis; inferensi harus berupa kesimpulan turunan.'
          ] }
        ]
      },
      {
        judul: 'Jenis petunjuk yang sering dipakai',
        blok: [
          { ul: [
            '**Sebab-akibat**: jika teks menyebut A terjadi lalu B terjadi, kita bisa menyimpulkan hubungannya bila didukung kalimat.',
            '**Kontras**: kata *but*, *however*, *rather than* menunjukkan perbedaan yang bisa disimpulkan.',
            '**Keterbatasan data**: pernyataan seperti "few were recorded" memungkinkan kita menyimpulkan catatan itu langka.',
            '**Konsekuensi**: pernyataan tentang penutupan tempat hiburan memungkinkan kesimpulan tentang kehilangan pekerjaan.'
          ] },
          { tip: 'Kesimpulan yang benar terasa "terjepit" oleh teks: tanpa kalimat pendukungnya, kesimpulan itu tidak akan muncul.' }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Terlalu jauh**: kesimpulan masuk akal tetapi butuh beberapa asumsi tambahan.',
            '**Detail tersurat**: opsi hanya menyalin informasi teks, bukan inferensi.',
            '**Sebab-akibat dibalik**: hubungan A dan B ditukar.',
            '**Benar di luar konteks**: pernyataan umum yang benar tetapi tidak dibahas teks.',
            '**Kata mutlak**: *all*, *never*, *must* membuat kesimpulan berlebihan.'
          ] },
          { awas: 'Jangan menambah pengetahuan pribadi tentang topik. Semua bukti harus ada di bacaan.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-infer-bacaan',
        jenis: 'bacaan',
        judul: 'The Early Voices of New Orleans Jazz',
        teks: [
          'Jazz is often described as having been born in New Orleans around the beginning of the twentieth century, though its roots were far from simple. The city was a busy port where African, Caribbean, French, Spanish, and American traditions met. Brass bands played for parades and funerals, while pianists entertained in bars and dance halls. From these overlapping musical worlds, musicians drew blues phrasing, ragtime rhythm, and the call-and-response patterns of church and work songs. No single composer invented jazz; it emerged gradually from the daily musical life of a diverse city.',
          'The first jazz musicians were largely self-taught and learned by playing alongside older performers. Because few of their performances were recorded before 1917, historians must reconstruct the early style from later recordings, interviews, and written accounts. One striking feature described by listeners was collective improvisation: several players, on instruments such as cornet, clarinet, and trombone, each embellished the tune at the same time rather than one soloist performing over a quiet background. This required the players to listen closely and gave the music its lively, conversational quality.',
          'Early jazz soon traveled. When the city closed much of its entertainment district during the First World War, many musicians left for Chicago and New York, where they found audiences and recording studios. Their music changed as it moved: bands grew larger, written arrangements became more common, and solo improvisation gained prominence. Yet the New Orleans style never disappeared; later musicians returned to it, and it remains a recognized foundation of the jazz tradition.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-infer-01',
        level: 'mudah',
        tanya: 'What can be inferred about how the first jazz musicians learned to play?',
        opsi: [
          'They studied at formal music academies.',
          'They learned by listening to early recordings.',
          'They were taught by composers who wrote detailed scores.',
          'They learned mainly by playing with older musicians.'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 2 menyatakan "The first jazz musicians were largely self-taught and learned by playing alongside older performers." Karena itu, belajar sambil bermain dengan musisi senior adalah kesimpulan yang tepat.',
          'Pilihan A berlawanan: teks menyebut mereka "largely self-taught", artinya sebagian besar belajar sendiri.',
          'Pilihan B salah: rekaman awal jumlahnya sedikit ("few of their performances were recorded before 1917"), jadi tidak mungkin menjadi sumber belajar utama.',
          'Pilihan C salah: tidak ada komposer dengan partitur rinci yang mengajar mereka; musik justru muncul tanpa pencipta tunggal.'
        ],
        arti: [['self-taught', 'belajar sendiri'], ['alongside', 'bersama; berdampingan dengan'], ['accounts', 'catatan; laporan']]
      },
      {
        id: 'toefl-rdg-infer-02',
        level: 'sedang',
        tanya: 'What can be inferred about recordings of early New Orleans jazz made before 1917?',
        opsi: [
          'They were made in large numbers.',
          'They are the main source historians use today.',
          'They are few in number.',
          'They were recorded in Chicago and New York.'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 2 menyebut "few of their performances were recorded before 1917", sehingga para sejarawan harus memakai rekaman yang lebih baru, wawancara, dan catatan tertulis. Dari "few" kita menyimpulkan rekaman sebelum 1917 sangat sedikit.',
          'Pilihan A berlawanan dengan "few".',
          'Pilihan B salah: teks menyebut sejarawan memakai rekaman yang lebih baru (*later recordings*), bukan yang sebelum 1917.',
          'Pilihan D salah: Chicago dan New York baru muncul di paragraf 3 sebagai tempat musisi pindah pada Perang Dunia I, bukan lokasi rekaman sebelum 1917.'
        ],
        trik: 'Kata "few" + "reconstruct from later recordings" = rekaman periode awal langka.',
        arti: [['reconstruct', 'merekonstruksi; menyusun kembali'], ['striking', 'menonjol; mencolok'], ['prominence', 'keunggulan; menonjol']]
      },
      {
        id: 'toefl-rdg-infer-03',
        level: 'sedang',
        tanya: 'It can be inferred that many musicians left New Orleans during the First World War because',
        opsi: [
          'the entertainment district of the city was largely closed.',
          'audiences in New Orleans had stopped listening to jazz.',
          'the war had destroyed the recording studios of the city.',
          'brass bands could no longer be formed in the city.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 3 menyatakan "When the city closed much of its entertainment district during the First World War, many musicians left for Chicago and New York". Penutupan pusat hiburan jelas mengurangi tempat kerja para musisi, sehingga mereka pindah.',
          'Pilihan B salah: tidak ada informasi bahwa penonton berhenti mendengarkan jazz.',
          'Pilihan C salah: perang tidak disebut menghancurkan studio rekaman; musisi justru mencari studio di kota lain.',
          'Pilihan D salah: teks tidak menyebut brass band tidak bisa dibentuk lagi.'
        ],
        arti: [['entertainment district', 'kawasan hiburan'], ['audiences', 'penonton'], ['brass bands', 'band alat musik tiup kuningan']]
      },
      {
        id: 'toefl-rdg-infer-04',
        level: 'sedang',
        tanya: 'What can be inferred about collective improvisation from paragraph 2?',
        opsi: [
          'It was easier to perform than solo improvisation.',
          'It required musicians to coordinate closely with one another.',
          'It was usually planned in advance by a composer.',
          'It disappeared when bands grew larger.'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 2 menjelaskan beberapa pemain memperindah melodi pada saat yang sama dan "This required the players to listen closely". Mendengarkan dengan saksama agar tetap selaras menunjukkan koordinasi yang erat.',
          'Pilihan A salah: tidak ada perbandingan tingkat kesulitan; teks justru menyebutnya menuntut perhatian besar.',
          'Pilihan C salah: improvisasi berarti spontan, bukan direncanakan komposer; teks juga menegaskan tidak ada komposer tunggal.',
          'Pilihan D salah: teks hanya mengatakan solo improvisasi makin menonjol kemudian, bukan bahwa improvisasi kolektif hilang.'
        ],
        arti: [['collective improvisation', 'improvisasi bersama'], ['cornet', 'kornet (alat musik tiup)'], ['clarinet', 'klarinet'], ['trombone', 'trombon']]
      },
      {
        id: 'toefl-rdg-infer-05',
        level: 'sulit',
        tanya: 'According to the passage, what can be inferred about jazz after it moved to Chicago and New York?',
        opsi: [
          'It became more organized in written form and gave more emphasis to soloists.',
          'It lost all connection to the New Orleans style.',
          'It was performed mostly by brass bands at funerals.',
          'It was no longer recorded by studios.'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 3 menyatakan setelah pindah, "written arrangements became more common, and solo improvisation gained prominence". Dari sini tersimpul jazz menjadi lebih terorganisasi secara tertulis dan lebih menekankan solois.',
          'Pilihan B berlawanan: paragraf 3 justru menyatakan gaya New Orleans tidak pernah hilang.',
          'Pilihan C salah: brass band di pemakaman adalah gambaran New Orleans di paragraf 1, bukan ciri jazz setelah pindah.',
          'Pilihan D salah: musisi pindah justru karena menemukan studio rekaman di Chicago dan New York.'
        ],
        arti: [['written arrangements', 'aransemen tertulis'], ['gained prominence', 'semakin menonjol'], ['foundation', 'fondasi; dasar']]
      },
      {
        id: 'toefl-rdg-infer-06',
        level: 'mudah',
        tanya: 'According to paragraph 1, which of the following contributed to the development of jazz in New Orleans?',
        opsi: [
          'The invention of the phonograph record',
          'Training programs run by European conservatories',
          'Blues phrasing, ragtime rhythm, and work-song call-and-response',
          'The closing of the entertainment district during the war'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Paragraf 1 menyebut musisi mengambil "blues phrasing, ragtime rhythm, and the call-and-response patterns of church and work songs". Pilihan C sesuai langsung.',
          'Pilihan A salah: rekaman justru dibahas di paragraf 2 sebagai keterbatasan sumber sejarah, bukan penyebab lahirnya jazz.',
          'Pilihan B salah: konservatori Eropa tidak disebut; teks malah menyebut musisi awal belajar sendiri.',
          'Pilihan D salah: penutupan kawasan hiburan terjadi kemudian (paragraf 3) dan mendorong musisi pindah, bukan membentuk gaya awal.'
        ],
        arti: [['phrasing', 'frasa; gaya membentuk kalimat musik'], ['ragtime', 'ragtime (gaya musik piano)'], ['call-and-response', 'sahut-menyahut']]
      },
      {
        id: 'toefl-rdg-infer-07',
        level: 'sulit',
        tanya: 'The word "embellished" in paragraph 2 is closest in meaning to',
        opsi: [
          'repeated',
          'ornamented',
          'slowed down',
          'rejected'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-infer-bacaan',
        bahas: [
          'Konteks: beberapa pemain "each embellished the tune at the same time". Mereka memperindah atau menghiasi melodi dengan variasi. "Ornamented" paling dekat.',
          'Pilihan A salah: mengulang melodi tidak menangkap gagasan menambah hiasan.',
          'Pilihan C salah: tempo tidak dibahas dalam kalimat itu.',
          'Pilihan D salah: berlawanan dengan nada positif kalimat tentang musik yang hidup.'
        ],
        arti: [['embellished', 'memperindah; menghiasi'], ['tune', 'lagu; melodi'], ['lively', 'hidup; semarak']]
      }
    ]
  },
  {
    id: 'purpose-organization',
    judul: 'Purpose, Tone & Organization',
    ringkas: 'Menjawab pertanyaan tentang tujuan penulis, cara paragraf disusun, nada tulisan, dan letak informasi.',
    materi: [
      {
        judul: 'Bentuk pertanyaan purpose & organization',
        blok: [
          { p: 'Kelompok pertanyaan ini menanyakan **fungsi** dan **susunan** bacaan, bukan sekadar isinya. Perhatikan kata khas pada pertanyaan.' },
          { ul: [
            '**What is the main purpose of paragraph 2?** — tujuan penulis menulis paragraf itu.',
            '**Why does the author mention X in paragraph 3?** — fungsi detail X.',
            '**How is paragraph 2 organized?** — pola susunan: umum–khusus, sebab–akibat, masalah–solusi, perbandingan, kronologis.',
            '**Which of the following best describes the author\'s attitude/tone?** — nada penulis.',
            '**Where in the passage is information about X most likely found?** — letak informasi di bacaan.'
          ] }
        ]
      },
      {
        judul: 'Strategi langkah demi langkah',
        blok: [
          { ol: [
            'Untuk pertanyaan **purpose**, baca kalimat pertama dan terakhir paragraf, lalu lihat kalimat tepat sebelum dan sesudah bagian yang ditanyakan.',
            'Untuk pertanyaan **why does the author mention X**, tanyakan: detail ini mendukung klaim apa? Jangan hanya membaca isi X.',
            'Untuk pertanyaan **organization**, perhatikan kata penghubung (*first*, *however*, *therefore*, *for example*) dan alur antarkalimat.',
            'Untuk pertanyaan **tone**, cari kata sifat dan kata kerja yang menilai (*caution*, *remarkable*, *unfortunately*). Hindari nada yang terlalu ekstrem.',
            'Untuk pertanyaan **where**, scan kata kunci informasi yang ditanyakan, lalu tentukan paragrafnya.'
          ] }
        ]
      },
      {
        judul: 'Pola organisasi yang umum',
        blok: [
          { tabel: { kolom: ['Pola', 'Ciri dalam paragraf'], baris: [
            ['Umum → khusus', 'pernyataan umum lalu contoh, data, atau rincian'],
            ['Sebab → akibat', 'faktor penyebab lalu konsekuensinya'],
            ['Masalah → solusi', 'uraian masalah lalu langkah penanganan'],
            ['Kronologis', 'peristiwa disusun menurut urutan waktu'],
            ['Perbandingan', 'kesamaan atau perbedaan dua hal disandingkan']
          ] } }
        ]
      },
      {
        judul: 'Jebakan pilihan pengecoh',
        blok: [
          { ul: [
            '**Isi vs fungsi**: opsi menjelaskan isi detail, bukan fungsinya dalam paragraf.',
            '**Pola salah**: opsi menyebut sebab–akibat padahal paragraf berstruktur umum–khusus.',
            '**Nada berlebihan**: opsi seperti *angry* atau *completely opposed* terlalu kuat untuk teks yang seimbang.',
            '**Paragraf tertukar**: informasi memang ada, tetapi di paragraf lain.',
            '**Tujuan salah**: opsi menyebut tujuan bacaan secara keseluruhan saat pertanyaan hanya tentang satu paragraf.'
          ] },
          { awas: 'Selalu kaitkan jawaban dengan paragraf yang ditanyakan, bukan dengan kesan umum seluruh bacaan.' }
        ]
      }
    ],
    stimulus: [
      {
        id: 'toefl-rdg-purp-bacaan',
        jenis: 'bacaan',
        judul: 'Hot Nights in the City',
        teks: [
          'Cities are often several degrees warmer than the countryside around them, especially at night. This phenomenon, the urban heat island effect, results from replacing vegetation with buildings, roads, and parking lots. Dark surfaces such as asphalt absorb solar energy during the day and release it slowly after sunset, while concrete and brick store heat. At the same time, cities have fewer trees to shade surfaces and cool the air through evaporation. The resulting temperature difference can reach several degrees Celsius and affects energy use and public health.',
          'The problem is not evenly distributed within a city. Neighborhoods with dense tree cover and parks stay noticeably cooler than neighborhoods dominated by pavement, and studies in several countries have found that low-income districts often have fewer trees and hotter summers. Heat waves therefore place unequal burdens on residents. During a severe heat wave, the elderly, outdoor workers, and people without air conditioning are at greatest risk, and hospitals in heat island cities record more heat-related emergencies.',
          'Cities have begun to respond. Planting street trees and creating parks, painting roofs white or installing living roofs covered with plants, and using lighter pavement all reduce heat absorption. Some cities have also opened cooling centers during heat waves and mapped their hottest neighborhoods so limited funds go where most needed. Researchers caution, however, that no single measure is sufficient. Trees take years to mature, white roofs reflect sunlight only while clean, and cooling centers help people cope without lowering temperatures. Effective policy, they conclude, combines long-term physical changes with short-term protection for vulnerable residents.'
        ]
      }
    ],
    soal: [
      {
        id: 'toefl-rdg-purp-01',
        level: 'mudah',
        tanya: 'What is the main purpose of paragraph 1?',
        opsi: [
          'To explain what causes the urban heat island effect',
          'To argue that cities should plant more trees',
          'To describe how hospitals treat heat-related illness',
          'To compare the climates of several cities'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Paragraf 1 menjelaskan definisi urban heat island effect lalu menguraikan penyebabnya: permukaan gelap yang menyerap panas, beton yang menyimpan panas, dan berkurangnya pohon. Tujuannya menjelaskan sebab-sebabnya.',
          'Pilihan B adalah solusi yang baru dibahas di paragraf 3, bukan tujuan paragraf 1.',
          'Pilihan C salah: rumah sakit disebut di paragraf 2 sebagai salah satu dampak.',
          'Pilihan D salah: tidak ada perbandingan iklim beberapa kota.'
        ],
        arti: [['urban heat island', 'pulau panas perkotaan'], ['vegetation', 'tumbuhan'], ['asphalt', 'aspal'], ['evaporation', 'penguapan']]
      },
      {
        id: 'toefl-rdg-purp-02',
        level: 'sedang',
        tanya: 'How is paragraph 2 organized?',
        opsi: [
          'It lists the causes of a problem in order of importance.',
          'It compares conditions in two different countries.',
          'It describes a historical change over several decades.',
          'It makes a general claim and then gives examples of unequal effects.'
        ],
        kunci: 3,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Paragraf 2 dibuka dengan pernyataan umum "The problem is not evenly distributed within a city", lalu memberi contoh: perbandingan tetangga rindang vs beraspal, studi di beberapa negara, dan risiko kelompok tertentu. Polanya umum lalu contoh dampak yang tidak merata.',
          'Pilihan A salah: paragraf 2 membahas dampak yang tidak merata, bukan daftar sebab masalah.',
          'Pilihan B salah: beberapa negara disebut sekilas, tetapi tidak ada perbandingan dua negara tertentu.',
          'Pilihan C salah: tidak ada urutan waktu atau perubahan historis di paragraf 2.'
        ],
        trik: 'Lihat kalimat pertama sebagai klaim umum, lalu perhatikan kata "for example" atau contoh sesudahnya.',
        arti: [['evenly distributed', 'tersebar merata'], ['dense', 'rapat; lebat'], ['pavement', 'permukaan beraspal'], ['burdens', 'beban']]
      },
      {
        id: 'toefl-rdg-purp-03',
        level: 'sedang',
        tanya: 'Why does the author mention cooling centers in paragraph 3?',
        opsi: [
          'To show that cities have solved the heat island problem',
          'To give an example of a short-term measure that helps people cope without cooling the city',
          'To explain how air conditioning contributes to climate change',
          'To argue that behavioral measures are more important than physical changes'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Paragraf 3 menyebut cooling center sebagai salah satu langkah kota, lalu di akhir menegaskan "cooling centers help people cope without lowering temperatures". Fungsinya memberi contoh langkah jangka pendek yang membantu warga tanpa menurunkan suhu kota.',
          'Pilihan A salah: penulis justru menegaskan "no single measure is sufficient".',
          'Pilihan B benar sesuai kalimat penilaian di akhir paragraf.',
          'Pilihan C salah: pendingin udara hanya disebut sebagai latar kelompok berisiko di paragraf 2, bukan topik cooling center.',
          'Pilihan D salah: penulis menyimpulkan kebijakan efektif harus menggabungkan perubahan fisik jangka panjang dan perlindungan jangka pendek, bukan mengutamakan salah satu.'
        ],
        arti: [['cooling centers', 'pusat pendingin untuk warga saat gelombang panas'], ['cope', 'mengatasi; bertahan'], ['measure', 'langkah; tindakan'], ['sufficient', 'cukup']]
      },
      {
        id: 'toefl-rdg-purp-04',
        level: 'sulit',
        tanya: 'Which of the following best describes the author\'s attitude toward the cities\' responses in paragraph 3?',
        opsi: [
          'Doubtful that cities can do anything useful',
          'Strongly opposed to painting roofs white',
          'Cautiously supportive while noting the limits of individual measures',
          'Confident that one measure is enough if applied widely'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Penulis menyebut berbagai langkah kota secara netral-positif, lalu memakai "Researchers caution, however, that no single measure is sufficient" dan menyebut keterbatasan tiap langkah. Nada yang tepat adalah mendukung dengan hati-hati sambil menunjukkan batas tiap langkah.',
          'Pilihan A terlalu pesimistis: penulis tidak meragukan manfaat langkah-langkah itu.',
          'Pilihan B terlalu menentang: atap putih hanya disebut memiliki keterbatasan, bukan ditolak.',
          'Pilihan D berlawanan dengan "no single measure is sufficient".'
        ],
        trik: 'Tone biasanya seimbang: cari kata seperti "caution" dan "however", lalu hindari opsi yang ekstrem.',
        arti: [['cautiously', 'dengan hati-hati'], ['supportive', 'mendukung'], ['limits', 'keterbatasan']]
      },
      {
        id: 'toefl-rdg-purp-05',
        level: 'mudah',
        tanya: 'Where in the passage is information about the effects of heat waves on hospitals and vulnerable residents most likely found?',
        opsi: [
          'Paragraph 1',
          'Paragraph 2',
          'Paragraph 3',
          'Nowhere in the passage'
        ],
        kunci: 1,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Paragraf 2 menyebut "the elderly, outdoor workers, and people without air conditioning are at greatest risk, and hospitals... record higher numbers of heat-related emergencies". Jadi informasinya ada di paragraf 2.',
          'Pilihan A salah: paragraf 1 membahas penyebab panas kota, bukan dampak pada kelompok rentan.',
          'Pilihan C salah: paragraf 3 membahas solusi dan keterbatasannya.',
          'Pilihan D salah karena informasinya benar-benar ada di paragraf 2.'
        ],
        arti: [['vulnerable', 'rentan'], ['heat waves', 'gelombang panas'], ['emergencies', 'keadaan darurat']]
      },
      {
        id: 'toefl-rdg-purp-06',
        level: 'sedang',
        tanya: 'According to paragraph 1, why do cities stay warmer at night than the surrounding countryside?',
        opsi: [
          'Because cars and factories release heat after dark',
          'Because buildings block the wind that would cool the city',
          'Because dark surfaces release stored heat slowly and there are fewer trees to cool the air',
          'Because cities have more parks than rural areas'
        ],
        kunci: 2,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Paragraf 1 menyebut permukaan gelap "release it slowly after sunset", beton dan bata menyimpan panas, dan kota "have fewer trees to shade surfaces and cool the air through evaporation". Pilihan C merangkum sebab-sebab itu.',
          'Pilihan A salah: mobil dan pabrik tidak disebut di paragraf 1.',
          'Pilihan B salah: angin tidak dibahas dalam bacaan.',
          'Pilihan D salah: kota justru punya lebih sedikit pohon dan ruang hijau dibanding pedesaan.'
        ],
        arti: [['surrounding', 'di sekitarnya'], ['absorb', 'menyerap'], ['shade', 'menaungi']]
      },
      {
        id: 'toefl-rdg-purp-07',
        level: 'sedang',
        tanya: 'The word "vulnerable" in paragraph 3 is closest in meaning to',
        opsi: [
          'easily harmed',
          'well protected',
          'difficult to reach',
          'quick to recover'
        ],
        kunci: 0,
        stimulus: 'toefl-rdg-purp-bacaan',
        bahas: [
          'Frasa "short-term protection for vulnerable residents" merujuk warga yang paling mudah terkena dampak buruk panas, seperti lansia dan pekerja luar ruangan. "Easily harmed" paling dekat.',
          'Pilihan B adalah antonimnya.',
          'Pilihan C tidak berkaitan dengan kerentanan terhadap panas.',
          'Pilihan D tidak sesuai: warga rentan justru paling sulit pulih, bukan cepat pulih.'
        ],
        arti: [['vulnerable', 'rentan; mudah terkena dampak'], ['long-term', 'jangka panjang'], ['short-term', 'jangka pendek']]
      }
    ]
  }
]);
