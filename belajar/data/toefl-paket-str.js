// TOEFL ITP — Structure & Written Expression, Paket 1 & 2
// 40 soal per paket: 1–15 Structure (rumpang), 16–40 Written Expression (4 segmen [[...]]).

BELAJAR_PAKET('toefl', 1, 'STR', {
  stimulus: [],
  soal: [
    // ===================== STRUCTURE (1–15) =====================
    {
      id: 'toefl-p1-str-01',
      level: 'mudah',
      tanya: 'The first successful vaccine against smallpox ____ developed by Edward Jenner in 1796.',
      opsi: ['was', 'were', 'have been', 'being'],
      kunci: 0,
      bahas: [
        'Kalimat membutuhkan kata kerja finite untuk melengkapi subjek tunggal "The first successful vaccine" dan menyatakan makna pasif (vaksin dikembangkan).',
        '"was developed" adalah pasif simple past yang cocok dengan keterangan waktu "in 1796" dan subjek tunggal.',
        '"were" dan "have been" salah karena bentuk plural; "being" bukan kata kerja finite sehingga kalimat tidak lengkap.'
      ],
      trik: 'Subjek tunggal + peristiwa lampau (1796) → was + V3.'
    },
    {
      id: 'toefl-p1-str-02',
      level: 'mudah',
      tanya: 'Gregor Mendel, ____, laid the foundation of modern genetics through his experiments with pea plants.',
      opsi: ['he was an Augustinian friar in Moravia', 'an Augustinian friar in Moravia', 'who an Augustinian friar in Moravia', 'being that an Augustinian friar in Moravia'],
      kunci: 1,
      bahas: [
        'Di antara subjek "Gregor Mendel" dan kata kerja "laid" yang diapit koma, dibutuhkan appositive: frasa nomina yang menjelaskan subjek.',
        '"an Augustinian friar in Moravia" adalah frasa nomina lengkap (artikel + noun + keterangan), jadi tepat sebagai appositive.',
        '"he was ..." menambah klausa tanpa konjungsi; "who ..." adalah adjective clause tanpa kata kerja; "being that ..." bukan bentuk baku dan juga tidak punya kata kerja.'
      ]
    },
    {
      id: 'toefl-p1-str-03',
      level: 'mudah',
      tanya: 'The researchers analyzed the data ____ before publishing their findings.',
      opsi: ['careful', 'carefully', 'carefulness', 'care'],
      kunci: 1,
      bahas: [
        'Kata yang dirumpangkan menerangkan kata kerja "analyzed", sehingga harus berupa adverb of manner.',
        '"carefully" adalah adverb yang tepat; "careful" adjective, "carefulness" dan "care" noun.'
      ]
    },
    {
      id: 'toefl-p1-str-04',
      level: 'mudah',
      tanya: 'Each of the students ____ required to submit a laboratory report by Friday.',
      opsi: ['are', 'were', 'have been', 'is'],
      kunci: 3,
      bahas: [
        'Subjek inti kalimat adalah "Each" (tunggal); frasa preposisi "of the students" tidak mengubah agreement.',
        'Maka kata kerja yang tepat adalah "is" (present tense pasif "is required").',
        '"are", "were", dan "have been" semuanya plural dan tidak cocok dengan subjek tunggal "Each".'
      ],
      trik: 'Each / every / one of ... + V tunggal.'
    },
    {
      id: 'toefl-p1-str-05',
      level: 'sedang',
      tanya: "The bridge ____ in 1883 remains one of the city's most recognizable landmarks.",
      opsi: ['completing', 'was completed', 'completed', 'which completed'],
      kunci: 2,
      bahas: [
        'Kalimat sudah memiliki kata kerja utama "remains", jadi bagian rumpang harus berupa reduced adjective clause yang menerangkan "The bridge".',
        'Karena jembatan dibangun (pasif), bentuk yang benar adalah past participle "completed" (= which was completed in 1883).',
        '"was completed" memberi dua kata kerja finite; "which completed" bermakna aktif; "completing" juga aktif dan tidak cocok.'
      ]
    },
    {
      id: 'toefl-p1-str-06',
      level: 'sedang',
      tanya: '____ the expedition discovered in the cave changed the history of the region.',
      opsi: ['What', 'That', 'Which', 'How'],
      kunci: 0,
      bahas: [
        'Rumpang di awal kalimat adalah subjek kalimat, sehingga dibutuhkan noun clause.',
        '"What" membentuk fused relative clause "What the expedition discovered in the cave" (= benda yang ditemukan) yang berfungsi sebagai subjek; "discovered" sudah punya objek berupa "what".',
        '"That" akan membuat "discovered" tanpa objek; "Which" dan "How" tidak membentuk klausa yang lengkap di sini.'
      ]
    },
    {
      id: 'toefl-p1-str-07',
      level: 'sedang',
      tanya: 'The scientist ____ discovery revolutionized genetics received the prize in 1962.',
      opsi: ['who', 'whose', 'which', 'whom'],
      kunci: 1,
      bahas: [
        'Bagian rumpang menerangkan kepemilikan: discovery milik scientist, sehingga butuh possessive relative pronoun.',
        '"whose discovery" berarti "penemuan ilmuwan itu".',
        '"who" dan "whom" merujuk orang tetapi tidak menyatakan milik; "which" untuk benda dan juga tidak menyatakan milik.'
      ]
    },
    {
      id: 'toefl-p1-str-08',
      level: 'sedang',
      tanya: 'Only after the invention of the telescope ____ the moons of Jupiter in detail.',
      opsi: ['astronomers could observe', 'astronomers observe could', 'could observe astronomers', 'could astronomers observe'],
      kunci: 3,
      bahas: [
        'Frasa depan "Only after ..." adalah negative/restrictive adverbial, sehingga klausa utama harus mengalami inversion: auxiliary + subject + verb.',
        'Urutan yang benar adalah "could astronomers observe"; setelah modal "could", kata kerja memakai bentuk dasar "observe".',
        '"astronomers could observe" dan "astronomers observe could" tidak mengalami inversion; "could observe astronomers" menempatkan objek sebelum subjek sehingga kacau.'
      ]
    },
    {
      id: 'toefl-p1-str-09',
      level: 'sedang',
      tanya: 'Many of the earliest maps ____ by hand on animal skins before paper became common.',
      opsi: ['drew', 'were drawing', 'were drawn', 'have drawn'],
      kunci: 2,
      bahas: [
        'Subjek "Many of the earliest maps" adalah penerima aksi (peta digambar), sehingga kalimat membutuhkan passive voice.',
        '"were drawn" adalah pasif simple past untuk subjek plural "maps", sesuai konteks masa lalu sebelum kertas umum.',
        '"drew" dan "have drawn" aktif; "were drawing" past continuous aktif dan tidak logis.'
      ]
    },
    {
      id: 'toefl-p1-str-10',
      level: 'sedang',
      tanya: 'Modern wind turbines are far more efficient ____ those built a century ago.',
      opsi: ['than', 'as', 'from', 'to'],
      kunci: 0,
      bahas: [
        'Kata "more efficient" adalah comparative, sehingga pasangannya adalah "than".',
        '"as" memerlukan pola "as + adjective + as", bukan "more ... as"; "from" dan "to" bukan penanda perbandingan ini.'
      ]
    },
    {
      id: 'toefl-p1-str-11',
      level: 'sulit',
      tanya: 'The internship teaches students how to analyze data, write clear reports, and ____.',
      opsi: ['presenting their findings', 'to present findings', 'presentation of findings', 'present their findings'],
      kunci: 3,
      bahas: [
        'Struktur "how to analyze ..., write ..., and ..." menuntut parallelism: tiga kata kerja bentuk dasar.',
        'Maka bagian rumpang harus "present their findings", sejajar dengan "analyze data" dan "write clear reports".',
        '"presenting", "to present", dan "presentation" memutus kesejajaran bentuk.'
      ]
    },
    {
      id: 'toefl-p1-str-12',
      level: 'sulit',
      tanya: '____ from a distance, the two galaxies appear almost identical in shape.',
      opsi: ['Seeing', 'Seen', 'To see', 'Having seen'],
      kunci: 1,
      bahas: [
        'Bagian awal adalah reduced adverb clause yang menerangkan subjek "the two galaxies".',
        'Galaksi dilihat (pasif), sehingga butuh past participle "Seen" (= When they are seen from a distance).',
        '"Seeing" dan "Having seen" menyiratkan galaksi yang melihat (aktif); "To see" menyatakan tujuan dan tidak logis.'
      ]
    },
    {
      id: 'toefl-p1-str-13',
      level: 'sulit',
      tanya: 'Some desert plants open their flowers only at night, ____ the temperature drops and moisture is less likely to evaporate.',
      opsi: ['during', 'despite', 'when', 'whereas'],
      kunci: 2,
      bahas: [
        'Bagian setelah rumpang adalah klausa lengkap ("the temperature drops and ..."), sehingga dibutuhkan conjunction.',
        '"when" adalah adverb clause of time yang sesuai: tanaman mekar pada malam hari ketika suhu turun.',
        '"during" dan "despite" adalah preposisi yang harus diikuti frasa nomina; "whereas" menyatakan pertentangan, bukan waktu.'
      ]
    },
    {
      id: 'toefl-p1-str-14',
      level: 'sulit',
      tanya: 'One of the few mammals that ____ eggs is the platypus.',
      opsi: ['lay', 'lays', 'laying', 'to lay'],
      kunci: 0,
      bahas: [
        'Relative pronoun "that" merujuk pada "mammals" (plural), bukan pada "One", sehingga kata kerja klausa relatif harus plural.',
        'Bentuk plural yang tepat adalah "lay" (bentuk dasar untuk present tense).',
        '"lays" adalah singular; "laying" dan "to lay" bukan kata kerja finite.'
      ],
      trik: 'One of the + plural nouns + that + V plural.'
    },
    {
      id: 'toefl-p1-str-15',
      level: 'sulit',
      tanya: 'The more precisely the instrument is calibrated, ____ reliable the measurements become.',
      opsi: ['so', 'much', 'as', 'the more'],
      kunci: 3,
      bahas: [
        'Kalimat memakai pola double comparative "the more ..., the more ...".',
        'Klausa pertama diawali "The more precisely", sehingga klausa kedua harus "the more reliable the measurements become".',
        '"so", "much", dan "as" tidak membentuk pasangan korelatif dengan "the more" di awal kalimat.'
      ]
    },

    // ===================== WRITTEN EXPRESSION (16–40) =====================
    {
      id: 'toefl-p1-str-16',
      level: 'mudah',
      tanya: 'The [[number]] of visitors [[have]] [[increased]] steadily [[since]] the new wing opened.',
      opsi: ['number', 'have', 'increased', 'since'],
      kunci: 1,
      bahas: [
        'Subjek inti adalah "The number" (tunggal), sehingga kata kerja bantu harus "has".',
        'Frasa "of visitors" hanya menerangkan "number" dan tidak mengubah subject-verb agreement.',
        '"increased" sudah past participle untuk present perfect; "since" tepat menandai titik awal.'
      ]
    },
    {
      id: 'toefl-p1-str-17',
      level: 'mudah',
      tanya: 'The [[rapidly]] [[growth]] of the city [[surprised]] many [[historians]].',
      opsi: ['rapidly', 'growth', 'surprised', 'historians'],
      kunci: 0,
      bahas: [
        '"growth" adalah noun, sehingga membutuhkan adjective "rapid", bukan adverb "rapidly".',
        '"surprised" sesuai subjek tunggal "The rapid growth" dan konteks lampau; "many historians" sudah benar.'
      ]
    },
    {
      id: 'toefl-p1-str-18',
      level: 'mudah',
      tanya: "When the [[volcano]] [[erupted]] in 1883, it [[destroy]] [[most]] of the island's vegetation.",
      opsi: ['volcano', 'erupted', 'destroy', 'most'],
      kunci: 2,
      bahas: [
        'Klausa utama merujuk peristiwa lampau (1883), jadi "destroy" harus berubah menjadi simple past "destroyed".',
        '"erupted" sudah simple past; "most of" tepat untuk quantifier sebelum "the island\'s vegetation".'
      ]
    },
    {
      id: 'toefl-p1-str-19',
      level: 'mudah',
      tanya: 'The [[committee]] [[praised]] the researchers [[to]] [[who]] the award was given.',
      opsi: ['committee', 'praised', 'to', 'who'],
      kunci: 3,
      bahas: [
        'Relative pronoun setelah preposisi "to" berfungsi sebagai objek preposisi, sehingga harus bentuk object case "whom".',
        'Bentuk yang benar: "to whom the award was given"; "who" adalah subject case.',
        '"committee", "praised", dan "to" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-20',
      level: 'mudah',
      tanya: 'The [[researcher]] used [[a]] [[unusual]] method [[to]] measure the salinity of the lake.',
      opsi: ['researcher', 'a', 'unusual', 'to'],
      kunci: 1,
      bahas: [
        '"unusual" diawali bunyi vokal /ʌ/, sehingga artikel indefinit yang tepat adalah "an".',
        'Bentuk yang benar: "an unusual method". "to measure" sebagai infinitive of purpose sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-21',
      level: 'mudah',
      tanya: 'The [[library]] [[has]] [[much]] [[books]] about the history of navigation.',
      opsi: ['library', 'has', 'much', 'books'],
      kunci: 2,
      bahas: [
        '"books" adalah noun countable plural, sehingga quantifier yang tepat adalah "many", bukan "much".',
        '"much" hanya untuk uncountable nouns; "has" sudah cocok dengan subjek tunggal "The library".'
      ]
    },
    {
      id: 'toefl-p1-str-22',
      level: 'mudah',
      tanya: '[[Despite of]] [[the]] heavy rain, the excavation [[continued]] [[until]] midnight.',
      opsi: ['Despite of', 'the', 'continued', 'until'],
      kunci: 0,
      bahas: [
        '"Despite" tidak memerlukan "of"; bentuk yang benar adalah "Despite the heavy rain" atau "In spite of the heavy rain".',
        '"continued" dan "until midnight" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-23',
      level: 'mudah',
      tanya: 'The [[two]] [[scientists]] [[worked]] [[independent]] on the project.',
      opsi: ['two', 'scientists', 'worked', 'independent'],
      kunci: 3,
      bahas: [
        'Kata yang menerangkan kata kerja "worked" harus berupa adverb, yaitu "independently".',
        '"independent" adalah adjective; "two scientists" sudah benar.'
      ]
    },
    {
      id: 'toefl-p1-str-24',
      level: 'sedang',
      tanya: 'The [[report]] [[describe]] [[the causes of the drought]], evaluates the damage, and [[proposes]] solutions.',
      opsi: ['report', 'describe', 'the causes of the drought', 'proposes'],
      kunci: 1,
      bahas: [
        'Subjek tunggal "The report" menuntut kata kerja singular "describes"; selain itu sejajar dengan "evaluates" dan "proposes".',
        '"the causes of the drought" adalah objek pertama yang sejajar dengan "the damage" dan "solutions", jadi sudah benar.'
      ]
    },
    {
      id: 'toefl-p1-str-25',
      level: 'sedang',
      tanya: 'Many [[species]] of birds [[migrate]] thousands of [[mile]] each year [[to]] reach warmer regions.',
      opsi: ['species', 'migrate', 'mile', 'to'],
      kunci: 2,
      bahas: [
        'Frasa "thousands of" diikuti noun countable plural, sehingga harus "miles".',
        '"species" bentuknya sama untuk tunggal/plural dan tetap plural setelah "Many"; "migrate" sudah sesuai.'
      ]
    },
    {
      id: 'toefl-p1-str-26',
      level: 'sedang',
      tanya: '[[Because of]] [[the]] experiment failed twice, the team [[continued]] [[testing]] the new material.',
      opsi: ['Because of', 'the', 'continued', 'testing'],
      kunci: 0,
      bahas: [
        'Setelah rumpang ada klausa lengkap "the experiment failed twice", sehingga dibutuhkan conjunction "Although", bukan preposisi "Because of".',
        'Secara makna, tim tetap melanjutkan pengujian meskipun eksperimen gagal dua kali → "Although".',
        '"continued testing" sudah tepat (continue + gerund).'
      ]
    },
    {
      id: 'toefl-p1-str-27',
      level: 'sedang',
      tanya: 'The [[book]] [[that]] [[I]] read [[it]] last week was about the history of medicine.',
      opsi: ['book', 'that', 'I', 'it'],
      kunci: 3,
      bahas: [
        'Relative pronoun "that" sudah berfungsi sebagai objek dari "read", sehingga pronoun "it" menjadi mubazir.',
        'Bentuk yang benar: "The book that I read last week ..."; "book", "that", dan "I" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-28',
      level: 'sedang',
      tanya: 'The museum [[houses]] [[a collection impressive]] [[of]] [[ancient coins]].',
      opsi: ['houses', 'a collection impressive', 'of', 'ancient coins'],
      kunci: 1,
      bahas: [
        'Urutan noun phrase yang benar menempatkan adjective sebelum noun: "an impressive collection".',
        '"houses" (menyimpan/memiliki) sesuai subjek tunggal "The museum"; "of ancient coins" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-29',
      level: 'sedang',
      tanya: '[[Few]] [[information]] about the early settlement [[remains]] [[available]] to historians.',
      opsi: ['Few', 'information', 'remains', 'available'],
      kunci: 0,
      bahas: [
        '"information" adalah uncountable noun, sehingga quantifier yang benar adalah "Little", bukan "Few".',
        '"remains" sudah sesuai karena "information" tunggal; "available" tepat sebagai adjective.'
      ]
    },
    {
      id: 'toefl-p1-str-30',
      level: 'sedang',
      tanya: 'The [[paleontologists]] [[have]] [[discover]] a new species of dinosaur [[in]] the desert.',
      opsi: ['paleontologists', 'have', 'discover', 'in'],
      kunci: 2,
      bahas: [
        'Present perfect membutuhkan past participle: "have discovered", bukan "have discover".',
        '"paleontologists" plural cocok dengan "have"; "in the desert" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-31',
      level: 'sedang',
      tanya: '[[The]] [[new]] bridge [[was]] [[build]] across the river last year.',
      opsi: ['The', 'new', 'was', 'build'],
      kunci: 3,
      bahas: [
        'Kalimat pasif simple past membutuhkan "was + past participle", sehingga "build" harus "built".',
        '"last year" menegaskan simple past; "The new" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-32',
      level: 'sedang',
      tanya: 'The second trial was [[not as successful]] [[than]] [[the first]] one, [[according to]] the report.',
      opsi: ['not as successful', 'than', 'the first', 'according to'],
      kunci: 1,
      bahas: [
        'Pola perbandingan setara adalah "as + adjective + as", sehingga "not as successful ... as".',
        '"than" hanya dipakai bersama comparative (more/less ... than); "the first one" dan "according to" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-33',
      level: 'sedang',
      tanya: 'The [[development]] of irrigation [[has]] [[allow]] farmers [[to]] grow crops in dry regions.',
      opsi: ['development', 'has', 'allow', 'to'],
      kunci: 2,
      bahas: [
        'Present perfect "has" harus diikuti past participle, sehingga "allow" berubah menjadi "allowed".',
        'Pola "allow + object + to + verb" sudah tepat: "allow farmers to grow".'
      ]
    },
    {
      id: 'toefl-p1-str-34',
      level: 'sedang',
      tanya: '[[Successfully]] [[completion]] of the project [[required]] months of planning [[by]] the team.',
      opsi: ['Successfully', 'completion', 'required', 'by'],
      kunci: 0,
      bahas: [
        '"completion" adalah noun, sehingga dimodifikasi adjective "Successful", bukan adverb "Successfully".',
        '"required" sesuai subjek tunggal "completion" dan konteks lampau; "by the team" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-35',
      level: 'sulit',
      tanya: '[[Only]] [[in]] the last decade [[scientists have]] [[begun]] to understand the phenomenon.',
      opsi: ['Only', 'in', 'scientists have', 'begun'],
      kunci: 2,
      bahas: [
        'Frasa depan "Only in the last decade" memicu inversion pada klausa utama: auxiliary sebelum subjek.',
        'Urutan yang benar: "have scientists begun"; "begun" adalah past participle yang tepat setelah "have".',
        'Jadi segmen "scientists have" harus ditukar menjadi "have scientists".'
      ]
    },
    {
      id: 'toefl-p1-str-36',
      level: 'sulit',
      tanya: '[[Although]] [[it written]] in the twelfth century, the manuscript [[remains]] [[surprisingly]] legible.',
      opsi: ['Although', 'it written', 'remains', 'surprisingly'],
      kunci: 1,
      bahas: [
        'Klausa setelah "Although" membutuhkan kata kerja finite: "it was written" (atau hilangkan "it" untuk reduced clause "Although written").',
        'Bentuk "it written" tidak memiliki auxiliary sehingga klausa tidak lengkap.',
        '"remains" dan "surprisingly legible" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-37',
      level: 'sulit',
      tanya: 'The [[findings]] [[presented]] at the conference [[was]] [[consistent]] with earlier studies.',
      opsi: ['findings', 'presented', 'was', 'consistent'],
      kunci: 2,
      bahas: [
        'Subjek inti adalah "The findings" (plural), sehingga kata kerja yang tepat adalah "were".',
        '"presented at the conference" adalah reduced passive clause yang benar menerangkan findings.',
        '"consistent with" adalah collocation yang tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-38',
      level: 'sulit',
      tanya: '[[Every]] [[of]] the participants [[was]] given a questionnaire [[before]] the interview.',
      opsi: ['Every', 'of', 'was', 'before'],
      kunci: 0,
      bahas: [
        '"Every" tidak dapat langsung diikuti "of"; bentuk yang benar adalah "Each of the participants" atau "Every one of the participants".',
        '"was given" sudah sesuai subjek tunggal "Each" dan konstruksi passive; "before the interview" tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-39',
      level: 'sulit',
      tanya: '[[Neither]] [[the]] [[professor]] nor her students [[was]] able to explain the discrepancy.',
      opsi: ['Neither', 'the', 'professor', 'was'],
      kunci: 3,
      bahas: [
        'Dengan korelatif "neither ... nor", kata kerja mengikuti subjek yang lebih dekat, yaitu "her students" (plural).',
        'Sehingga harus "were", bukan "was".',
        '"Neither", "the", dan "professor" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p1-str-40',
      level: 'sulit',
      tanya: 'The [[articles]] [[writing]] by the historian [[discuss]] [[the causes]] of the revolution.',
      opsi: ['articles', 'writing', 'discuss', 'the causes'],
      kunci: 1,
      bahas: [
        'Reduced passive relative clause membutuhkan past participle "written" karena artikel ditulis oleh sejarawan.',
        '"writing" adalah present participle aktif; "discuss" sudah sesuai subjek plural "articles"; "the causes" adalah objek yang tepat.'
      ]
    }
  ]
});

BELAJAR_PAKET('toefl', 2, 'STR', {
  stimulus: [],
  soal: [
    // ===================== STRUCTURE (1–15) =====================
    {
      id: 'toefl-p2-str-01',
      level: 'mudah',
      tanya: 'Mount Kilimanjaro, ____, rises nearly 5,900 meters above sea level.',
      opsi: ['it is the highest peak in Africa', 'which the highest peak in Africa', 'the highest peak in Africa', 'is the highest peak in Africa'],
      kunci: 2,
      bahas: [
        'Rumpang diapit koma di antara subjek "Mount Kilimanjaro" dan kata kerja "rises", jadi yang dibutuhkan adalah appositive berupa frasa nomina.',
        '"the highest peak in Africa" adalah frasa nomina lengkap; superlative memakai "the".',
        '"it is ..." dan "is ..." menambah kata kerja kedua tanpa konjungsi; "which ..." adalah adjective clause yang tidak punya kata kerja.'
      ]
    },
    {
      id: 'toefl-p2-str-02',
      level: 'mudah',
      tanya: 'Neither the students nor the teacher ____ aware of the change in the schedule.',
      opsi: ['were', 'have been', 'being', 'was'],
      kunci: 3,
      bahas: [
        'Pada "neither ... nor", kata kerja mengikuti subjek terdekat, yaitu "the teacher" (tunggal).',
        'Maka kata kerja yang tepat adalah "was".',
        '"were" dan "have been" plural; "being" bukan kata kerja finite.'
      ]
    },
    {
      id: 'toefl-p2-str-03',
      level: 'mudah',
      tanya: 'The lecture was so ____ that many students stayed after class to ask questions.',
      opsi: ['interesting', 'interested', 'interest', 'interestingly'],
      kunci: 0,
      bahas: [
        'Kata yang menjelaskan sifat "The lecture" (benda/hal) memakai participle adjective "-ing": "interesting".',
        '"interested" menjelaskan perasaan orang; "interest" noun; "interestingly" adverb.'
      ]
    },
    {
      id: 'toefl-p2-str-04',
      level: 'mudah',
      tanya: 'There are only ____ students in the advanced class this semester.',
      opsi: ['little', 'a little', 'a few', 'much'],
      kunci: 2,
      bahas: [
        '"students" adalah countable plural, sehingga quantifier yang tepat adalah "a few".',
        '"little" dan "a little" untuk uncountable; "much" juga untuk uncountable.'
      ]
    },
    {
      id: 'toefl-p2-str-05',
      level: 'sedang',
      tanya: 'The instruments ____ in the eighteenth century were often made by hand.',
      opsi: ['used by astronomers', 'were used by astronomers', 'which using by astronomers', 'using by astronomers'],
      kunci: 0,
      bahas: [
        'Kalimat sudah memiliki kata kerja utama "were made", sehingga rumpang butuh reduced adjective clause.',
        'Instrumen digunakan (pasif), jadi bentuk yang tepat adalah past participle "used by astronomers" (= which were used by astronomers).',
        '"were used" menambah kata kerja finite; "which using" dan "using" memakai participle aktif yang salah.'
      ]
    },
    {
      id: 'toefl-p2-str-06',
      level: 'sedang',
      tanya: 'The city ____ name appears in the oldest surviving records was once a major trading center.',
      opsi: ['which', 'whose', 'who', 'where'],
      kunci: 1,
      bahas: [
        'Rumpang menunjukkan kepemilikan: nama milik kota, sehingga butuh possessive relative pronoun "whose".',
        '"whose name" = nama kota itu; "which", "who", dan "where" tidak menyatakan kepemilikan.'
      ]
    },
    {
      id: 'toefl-p2-str-07',
      level: 'sedang',
      tanya: 'Not until the twentieth century ____ the role of vitamins in preventing disease.',
      opsi: ['scientists understood', 'scientists did understand', 'did scientists understood', 'did scientists understand'],
      kunci: 3,
      bahas: [
        'Frasa negatif "Not until ..." di awal kalimat memicu inversion pada klausa utama: auxiliary + subject + base verb.',
        'Bentuk yang benar: "did scientists understand".',
        '"did scientists understood" memakai double past; "scientists understood" tanpa inversion; "scientists did understand" tetap tanpa inversion.'
      ]
    },
    {
      id: 'toefl-p2-str-08',
      level: 'sedang',
      tanya: 'The manuscript ____ carefully before it was sent to the publisher.',
      opsi: ['edited', 'was editing', 'was edited', 'has edited'],
      kunci: 2,
      bahas: [
        'Manuskrip diedit (pasif), dan konteks "before it was sent" adalah masa lalu, sehingga butuh pasif simple past "was edited".',
        '"edited" tidak memiliki auxiliary; "was editing" aktif; "has edited" aktif dan tense-nya tidak cocok dengan kejadian lampau.'
      ]
    },
    {
      id: 'toefl-p2-str-09',
      level: 'sedang',
      tanya: '____ surprised the archaeologists was the condition of the wooden tools.',
      opsi: ['That', 'What', 'Which', 'Whether'],
      kunci: 1,
      bahas: [
        'Rumpang adalah subjek kalimat dan membutuhkan noun clause yang berfungsi sebagai fused relative.',
        '"What surprised the archaeologists" berarti "hal yang mengejutkan para arkeolog"; "what" sekaligus menjadi subjek dari "surprised".',
        '"That" membutuhkan klausa lengkap setelahnya; "Which" dan "Whether" tidak cocok di sini.'
      ]
    },
    {
      id: 'toefl-p2-str-10',
      level: 'sedang',
      tanya: "____ the temperature falls below freezing, the pond's surface gradually hardens.",
      opsi: ['When', 'During', 'Despite', 'Because of'],
      kunci: 0,
      bahas: [
        'Setelah rumpang ada klausa lengkap "the temperature falls below freezing", sehingga butuh conjunction.',
        '"When" adalah adverb clause of time yang tepat.',
        '"During", "Despite", dan "Because of" adalah preposisi yang harus diikuti frasa nomina.'
      ]
    },
    {
      id: 'toefl-p2-str-11',
      level: 'sulit',
      tanya: 'The workshop taught participants to identify local plants, prepare specimens, and ____.',
      opsi: ['the recording of observations', 'to record observations', 'record their observations', 'observation records'],
      kunci: 2,
      bahas: [
        'Struktur "taught participants to identify ..., prepare ..., and ..." menuntut parallelism: tiga kata kerja bentuk dasar.',
        'Maka bentuk yang tepat adalah "record their observations".',
        '"the recording ..." dan "observation records" adalah frasa nomina; "to record" mengulang "to" dan memutus pola sejajar.'
      ]
    },
    {
      id: 'toefl-p2-str-12',
      level: 'sulit',
      tanya: 'The soil in the valley is significantly ____ than that on the hillside.',
      opsi: ['most rich', 'richest', 'more rich', 'richer'],
      kunci: 3,
      bahas: [
        'Kata "than" menandakan comparative, dan "rich" adalah adjective satu suku kata sehingga comparative-nya "richer".',
        '"more rich" bukan bentuk comparative standar; "most rich" dan "richest" adalah superlative dan tidak cocok dengan "than".'
      ]
    },
    {
      id: 'toefl-p2-str-13',
      level: 'sulit',
      tanya: 'Each of the paintings that ____ exhibited in the gallery dates from the nineteenth century.',
      opsi: ['are', 'is', 'was', 'has been'],
      kunci: 0,
      bahas: [
        'Relative pronoun "that" merujuk pada "paintings" (plural), sehingga kata kerjanya harus plural "are".',
        'Kata kerja utama "dates" tetap tunggal karena subjek intinya "Each".',
        '"is", "was", dan "has been" semuanya singular dan tidak cocok dengan anteseden plural "paintings".'
      ]
    },
    {
      id: 'toefl-p2-str-14',
      level: 'sulit',
      tanya: '____ in the 1930s, the dam still supplies water to the region.',
      opsi: ['Building', 'Built', 'To build', 'Having built'],
      kunci: 1,
      bahas: [
        'Bagian awal adalah reduced adverb clause yang menerangkan subjek "the dam".',
        'Bendungan dibangun (pasif), sehingga harus memakai past participle "Built in the 1930s" (= When it was built).',
        '"Building" dan "Having built" aktif; "To build" menyatakan tujuan dan tidak logis.'
      ]
    },
    {
      id: 'toefl-p2-str-15',
      level: 'sulit',
      tanya: 'Scholars disagree about ____ the collapse of the Bronze Age civilizations was caused by drought or by invasion.',
      opsi: ['that', 'which', 'whether', 'what'],
      kunci: 2,
      bahas: [
        'Setelah preposisi "about" dibutuhkan noun clause, dan adanya pasangan "or" menunjukkan pilihan → "whether ... or ...".',
        '"whether" adalah conjunction yang tepat untuk klausa pertanyaan tidak langsung/alternatif.',
        '"that", "which", dan "what" tidak membentuk pola pilihan dengan "or" pada klausa yang sudah lengkap ini.'
      ]
    },

    // ===================== WRITTEN EXPRESSION (16–40) =====================
    {
      id: 'toefl-p2-str-16',
      level: 'mudah',
      tanya: '[[A]] [[hour]] spent in the library can [[yield]] more information than a day [[online]].',
      opsi: ['A', 'hour', 'yield', 'online'],
      kunci: 0,
      bahas: [
        '"hour" diawali bunyi vokal /aʊ/, sehingga artikel yang benar adalah "An".',
        '"yield" (menghasilkan) sudah tepat setelah modal "can"; "online" tepat sebagai pembanding "a day online".'
      ]
    },
    {
      id: 'toefl-p2-str-17',
      level: 'mudah',
      tanya: 'The [[geologists]] [[have]] [[find]] [[several]] fossils in the canyon this summer.',
      opsi: ['geologists', 'have', 'find', 'several'],
      kunci: 2,
      bahas: [
        'Present perfect "have" membutuhkan past participle, sehingga "find" harus "found".',
        '"geologists" plural cocok dengan "have"; "several" tepat untuk countable plural "fossils".'
      ]
    },
    {
      id: 'toefl-p2-str-18',
      level: 'mudah',
      tanya: 'The [[committee]] [[they]] [[decided]] to postpone the [[meeting]].',
      opsi: ['committee', 'they', 'decided', 'meeting'],
      kunci: 1,
      bahas: [
        'Subjek kalimat sudah ada, yaitu "The committee", sehingga pronoun "they" membuat subjek ganda (redundant).',
        '"decided to postpone" sudah tepat; "meeting" adalah objek yang tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-19',
      level: 'mudah',
      tanya: '[[The]] [[results]] of the study were [[consistent]] [[in]] the predictions of the model.',
      opsi: ['The', 'results', 'consistent', 'in'],
      kunci: 3,
      bahas: [
        'Collocation yang benar adalah "consistent with", bukan "consistent in".',
        '"results" plural cocok dengan "were"; "consistent" adalah adjective yang tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-20',
      level: 'mudah',
      tanya: 'The museum [[is]] [[exhibiting]] [[a]] [[unusual]] collection of masks.',
      opsi: ['is', 'exhibiting', 'a', 'unusual'],
      kunci: 2,
      bahas: [
        '"unusual" diawali bunyi vokal /ʌ/, sehingga artikel indefinit yang benar adalah "an".',
        '"is exhibiting" present continuous sudah tepat; "unusual" adjective yang tepat menerangkan "collection".'
      ]
    },
    {
      id: 'toefl-p2-str-21',
      level: 'mudah',
      tanya: '[[Many]] [[equipment]] [[was]] damaged [[during]] the storm.',
      opsi: ['Many', 'equipment', 'was', 'during'],
      kunci: 0,
      bahas: [
        '"equipment" adalah uncountable noun, sehingga quantifier yang tepat adalah "Much", bukan "Many".',
        '"was" sesuai karena "equipment" tunggal; "during the storm" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-22',
      level: 'mudah',
      tanya: 'The [[engineers]] [[worked]] [[together]] to design a [[success]] prototype.',
      opsi: ['engineers', 'worked', 'together', 'success'],
      kunci: 3,
      bahas: [
        '"prototype" adalah noun, sehingga membutuhkan adjective "successful", bukan noun "success".',
        '"worked together" dan "to design" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-23',
      level: 'mudah',
      tanya: 'The [[exhibit]] [[attract]] [[hundreds]] of visitors [[every]] weekend.',
      opsi: ['exhibit', 'attract', 'hundreds', 'every'],
      kunci: 1,
      bahas: [
        'Subjek "The exhibit" tunggal dan kebiasaan ditandai "every weekend", sehingga kata kerja harus "attracts".',
        '"hundreds of visitors" sudah tepat untuk countable plural.'
      ]
    },
    {
      id: 'toefl-p2-str-24',
      level: 'sedang',
      tanya: '[[Affect]] [[by]] the drought, farmers in the region [[lost]] [[most]] of their crops.',
      opsi: ['Affect', 'by', 'lost', 'most'],
      kunci: 0,
      bahas: [
        'Reduced clause pasif membutuhkan past participle "Affected" (= Because they were affected by the drought).',
        '"Affect" adalah bentuk dasar/aktif dan membuat hubungan dengan subjek "farmers" salah.',
        '"lost" simple past sudah tepat; "most of their crops" juga benar.'
      ]
    },
    {
      id: 'toefl-p2-str-25',
      level: 'sedang',
      tanya: 'The workshop [[offers]] [[training]] in [[to design]] websites, [[writing]] code, and managing databases.',
      opsi: ['offers', 'training', 'to design', 'writing'],
      kunci: 2,
      bahas: [
        'Setelah preposisi "in", daftar kegiatan harus sejajar dalam bentuk gerund: "designing", "writing", "managing".',
        'Maka "to design" harus menjadi "designing".',
        '"offers training" dan "writing code" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-26',
      level: 'sedang',
      tanya: 'The [[scientist]] [[which]] [[developed]] the vaccine [[received]] an award.',
      opsi: ['scientist', 'which', 'developed', 'received'],
      kunci: 1,
      bahas: [
        'Anteseden "the scientist" adalah orang, sehingga relative pronoun yang tepat adalah "who", bukan "which".',
        '"developed" dan "received" sudah simple past yang sesuai.'
      ]
    },
    {
      id: 'toefl-p2-str-27',
      level: 'sedang',
      tanya: 'The [[instruments]] [[used]] in the experiment [[were]] [[calibrate]] carefully.',
      opsi: ['instruments', 'used', 'were', 'calibrate'],
      kunci: 3,
      bahas: [
        'Kalimat pasif "were + past participle" membutuhkan "calibrated", bukan "calibrate".',
        '"used in the experiment" adalah reduced passive clause yang benar; "were" cocok dengan plural "instruments".'
      ]
    },
    {
      id: 'toefl-p2-str-28',
      level: 'sedang',
      tanya: 'The [[engineers]] [[have]] [[complete]] the [[design]] of the new bridge.',
      opsi: ['engineers', 'have', 'complete', 'design'],
      kunci: 2,
      bahas: [
        'Present perfect "have" harus diikuti past participle, sehingga "complete" harus "completed".',
        '"engineers" plural cocok dengan "have"; "the design" adalah objek yang tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-29',
      level: 'sedang',
      tanya: '[[Danger]] [[chemicals]] [[were]] found in the [[river]] near the factory.',
      opsi: ['Danger', 'chemicals', 'were', 'river'],
      kunci: 0,
      bahas: [
        '"chemicals" adalah noun, sehingga membutuhkan adjective "Dangerous", bukan noun "Danger".',
        '"were found" pasif plural sudah tepat; "in the river" juga benar.'
      ]
    },
    {
      id: 'toefl-p2-str-30',
      level: 'sedang',
      tanya: 'The [[results]] [[was]] [[published]] in a leading [[journal]] last month.',
      opsi: ['results', 'was', 'published', 'journal'],
      kunci: 1,
      bahas: [
        'Subjek "The results" plural, sehingga kata kerja bantu harus "were".',
        '"published" past participle untuk pasif sudah tepat; "last month" menandakan simple past.'
      ]
    },
    {
      id: 'toefl-p2-str-31',
      level: 'sedang',
      tanya: 'The [[scientists]] [[were]] [[surprised]] by the [[interest]] results of the experiment.',
      opsi: ['scientists', 'were', 'surprised', 'interest'],
      kunci: 3,
      bahas: [
        '"results" adalah noun, sehingga membutuhkan adjective "interesting", bukan noun "interest".',
        '"were surprised" sudah tepat untuk perasaan orang; "by the ... results" adalah konstruksi pasif yang benar.'
      ]
    },
    {
      id: 'toefl-p2-str-32',
      level: 'sedang',
      tanya: 'The [[report]] [[contains]] [[many]] information [[about]] the trade routes of the region.',
      opsi: ['report', 'contains', 'many', 'about'],
      kunci: 2,
      bahas: [
        '"information" adalah uncountable noun, sehingga quantifier yang tepat adalah "much", bukan "many".',
        '"contains" sudah sesuai subjek tunggal "The report"; "about the trade routes" juga tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-33',
      level: 'sedang',
      tanya: '[[Beside]] [[the]] main library, the university [[has]] [[several]] smaller branch libraries.',
      opsi: ['Beside', 'the', 'has', 'several'],
      kunci: 0,
      bahas: [
        '"Beside" berarti "di samping"; makna "selain/di samping itu" membutuhkan "Besides".',
        '"has" sesuai subjek tunggal "the university"; "several smaller branch libraries" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-34',
      level: 'sedang',
      tanya: 'The [[instrument]] [[accurate]] measures the [[temperature]] of the water [[continuously]].',
      opsi: ['instrument', 'accurate', 'temperature', 'continuously'],
      kunci: 1,
      bahas: [
        'Kata yang menerangkan kata kerja "measures" harus adverb "accurately", bukan adjective "accurate".',
        '"instrument" tunggal cocok dengan "measures"; "continuously" sudah adverb yang tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-35',
      level: 'sulit',
      tanya: '[[Only after]] [[the results]] [[were published]] [[the public learned]] the truth.',
      opsi: ['Only after', 'the results', 'were published', 'the public learned'],
      kunci: 3,
      bahas: [
        'Frasa depan "Only after ..." memicu inversion pada klausa utama: auxiliary + subject + base verb.',
        'Bentuk yang benar adalah "did the public learn", bukan "the public learned".',
        '"the results" dan "were published" (pasif plural) sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-36',
      level: 'sulit',
      tanya: '[[Comparing]] [[with]] earlier models, the new engine [[is]] much [[more efficient]].',
      opsi: ['Comparing', 'with', 'is', 'more efficient'],
      kunci: 0,
      bahas: [
        'Partisip awal yang menerangkan "the new engine" harus pasif: "Compared with earlier models" (= When it is compared).',
        '"Comparing" aktif menyiratkan mesinlah yang membandingkan (dangling modifier).',
        '"is much more efficient" adalah comparative yang tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-37',
      level: 'sulit',
      tanya: '[[The]] [[director]] [[insisted]] that every scene [[is]] filmed in a single take.',
      opsi: ['The', 'director', 'insisted', 'is'],
      kunci: 3,
      bahas: [
        'Setelah kata kerja "insisted that", klausa bahwa memakai mandative subjunctive: "be", bukan "is".',
        'Bentuk yang benar: "insisted that every scene be filmed".',
        '"The director" dan "insisted" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-38',
      level: 'sulit',
      tanya: '[[Neither the mayor nor the council members]] [[was]] [[able to agree]] [[on the budget]].',
      opsi: ['Neither the mayor nor the council members', 'was', 'able to agree', 'on the budget'],
      kunci: 1,
      bahas: [
        'Pada "neither ... nor", kata kerja mengikuti subjek terdekat, yaitu "the council members" (plural).',
        'Maka harus "were", bukan "was".',
        '"able to agree" dan "on the budget" sudah tepat.'
      ]
    },
    {
      id: 'toefl-p2-str-39',
      level: 'sulit',
      tanya: 'The [[scientists]] [[who]] [[they]] discovered the new species [[received]] a prize.',
      opsi: ['scientists', 'who', 'they', 'received'],
      kunci: 2,
      bahas: [
        'Relative pronoun "who" sudah berfungsi sebagai subjek dari "discovered", sehingga pronoun "they" redundant.',
        'Bentuk yang benar: "The scientists who discovered the new species ...".',
        '"scientists" plural cocok dengan "received" (simple past).'
      ]
    },
    {
      id: 'toefl-p2-str-40',
      level: 'sulit',
      tanya: 'The [[professor]] [[required]] that each student [[submit]] the paper [[direct]] to the department office.',
      opsi: ['professor', 'required', 'submit', 'direct'],
      kunci: 3,
      bahas: [
        'Kata yang menerangkan "submit" harus adverb "directly", bukan adjective "direct".',
        '"submit" sudah tepat sebagai subjunctive setelah "required that"; "professor" dan "required" juga benar.'
      ]
    }
  ]
});
