// Data Pelajar: Rancangan 15 Minggu, Aktiviti, Soalan, Kesilapan Biasa
// Kursus: DUM10122 / DUM10222 – Engineering Mathematics 1 / Mathematics

const frac = (num, den) =>
  `<span class="frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;

window.APP_DATA = {
  course: {
    clos: [
      "<strong>CLO1 (C3):</strong> Menyelesaikan konsep Algebra, Geometri, Trigonometri, Indeks &amp; Logaritma, dan Nombor Kompleks menggunakan formula yang sesuai.",
      "<strong>CLO2 (C5):</strong> Menentukan konsep dan kaedah analisis yang sesuai untuk menyelesaikan masalah harian atau perdagangan.",
      "<strong>CLO3 (A4):</strong> Menunjukkan minda ingin tahu dalam menyelesaikan tugasan."
    ],
    assessments: [
      { name: "Theory Test 1", units: "Unit 1 dan Unit 3", weight: "30% (bersama CLO1)" },
      { name: "Theory Test 2", units: "Unit 4 dan Unit 5", weight: "(sebahagian daripada 30%)" },
      { name: "Theory Assignment 1 (individu)", units: "Unit 1, 3, 4, 5", weight: "20% (CLO2)" },
      { name: "Theory Assignment 2 (kumpulan)", units: "Unit 2", weight: "(sebahagian daripada 20%)" },
      { name: "Report Writing", units: "CLO3", weight: "10%" },
      { name: "Final Examination", units: "Semua unit", weight: "40%" }
    ],
    supportStrategies: [
      { strategy: "Retrieval (Kahoot/Quizizz)", when: "Setiap minggu", purpose: "Ingatan jangka panjang" },
      { strategy: "Kesilapan biasa dipaparkan", when: "Setiap minggu", purpose: "Mencegah kesilapan berulang" },
      { strategy: "Kerja kumpulan dengan peranan", when: "Minggu 10, 12", purpose: "Semakan rakan sebaya" },
      { strategy: "Sesi pemulihan 30 minit", when: "Minggu 6, 10, 14", purpose: "Pelajar yang belum mencapai 3/3" },
      { strategy: "Maklum balas dengan langkah seterusnya", when: "Selepas setiap penilaian", purpose: "Tunjuk apa yang salah dan petunjuk seterusnya, bukan jawapan" },
      { strategy: "Kriteria kuasai", when: "Setiap unit", purpose: "3/3 item baharu, penjelasan betul, semakan penggantian" }
    ],
    tools: [
      { type: "Soalan latihan dan kunci", tool: "Claude, ChatGPT, atau sejenisnya", how: "Minta AI jana soalan mengikut subtopik dan tahap kesukaran, dengan jawapan" },
      { type: "Semakan jawapan", tool: "Wolfram Alpha", how: "Masukkan ungkapan ke dalam penyelesai algebra untuk menyemak jawapan", url: "https://www.wolframalpha.com" },
      { type: "Kuiz dalam talian", tool: "Kahoot! / Quizizz", how: "Muat naik soalan dan jawapan; pelajar jawab di telefon", url: "https://kahoot.com" },
      { type: "Kuiz kendiri", tool: "Google Forms", how: "Borang dengan markah automatik dan maklum balas", url: "https://forms.google.com" },
      { type: "Lembaran kerja", tool: "Google Docs / Word / Canva", how: "Susun soalan dalam templat bercetak" },
      { type: "Graf dan geometri", tool: "Desmos / GeoGebra", how: "Lukis graf dan plot Argand; simpan sebagai gambar untuk slaid", url: "https://www.desmos.com/calculator" },
      { type: "Slaid", tool: "Canva, Google Slides", how: "Jana kerangka slaid dan contoh, kemudian sunting" },
      { type: "Video pendek", tool: "YouTube", how: "Cari video sedia ada; jangan rakam sendiri melainkan perlu" }
    ],
    aiPromptTemplate: `Anda ialah pensyarah Engineering Mathematics 1 untuk diploma kejuruteraan. Hasilkan 6 soalan untuk topik [topik] pada tahap [mudah / sederhana / sukar]. Gunakan bahasa Melayu. Untuk setiap soalan, berikan jawapan akhir dan langkah penyelesaian ringkas. Jangan gunakan notasi yang tidak ada dalam silibus: [salin subtopik daripada silibus]. Tandakan setiap soalan dengan kesilapan biasa yang mungkin pelajar lakukan.`,
    resources: [
      { source: "Bahagian Kemahiran dan Teknikal (2016). <em>Mathematics for Engineers 1</em>", use: "Buku teks utama" },
      { source: "Bahagian Kemahiran dan Teknikal (2015). <em>Engineering Mathematics 1</em>", use: "Buku rujukan tambahan" },
      { source: "Lan Foo Huat &amp; Yong Kien Cheng (2012). <em>Longman Essential Additional Mathematics SPM</em>", use: "Latihan algebra dan trigonometri" },
      { source: "Ong Beng Sim et al. (2013). <em>Mathematics for Matriculation Semester 1</em>", use: "Latihan nombor kompleks dan indeks" },
      { source: "Paul Calter &amp; Michael Calter (2011). <em>Technical Mathematics with Calculus</em>", use: "Rujukan aplikasi kejuruteraan" },
      { source: "GeoGebra Classic", use: "Graf, Argand, segitiga", url: "https://www.geogebra.org/classic" },
      { source: "Desmos Calculator", use: "Graf trigonometri dan kuadratik", url: "https://www.desmos.com/calculator" },
      { source: "Geometryx (Aplikasi Telefon)", use: "Penyelesaian segitiga dan geometri" },
      { source: "Kahoot! / Quizizz / ProProfs / Google Forms", use: "Kuiz retrieval dan drill" },
      { source: "OpenStax Precalculus &amp; College Algebra (percuma)", use: "Latihan tambahan" },
      { source: "Khan Academy", use: "Video pengukuhan (Algebra, Logarithms, Trigonometry, Complex numbers)" }
    ],
    preDistributionChecklist: [
      "Setiap jawapan disemak dengan penggantian nilai atau kalkulator.",
      "Notasi sepadan dengan silibus (contoh: sudut dalam darjah atau radian mengikut unit yang diajar).",
      "Tiada soalan di luar subtopik minggu tersebut.",
      "Pautan dibuka dan berfungsi."
    ],
  },

  weeks: [
    {
      week: 1,
      unit: "U1",
      subtopic: "1.1",
      title: "Operasi Algebra",
      assessment: "Diagnostik",
      outcome: "Mengendalikan ungkapan algebra dengan sebutan serupa, peraturan BODMAS, dan buang kurungan. Mengenal pasti sebutan, pekali, pemalar, dan pembolehubah.",
      materials: [
        "Kad rujukan istilah (sebutan, pekali, pemalar, pembolehubah) — <em>terbina di bawah, klik Cetak Lembaran.</em>",
        "Set kad susun sebutan (12 kad) — <em>terbina di bawah untuk dicetak &amp; dipotong.</em>",
        "Kuiz Diagnostik 5 Soalan Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Diagnostik Terbina (10 minit):</strong> Pelajar jawab <em>Kuiz Kelas Interaktif (5 Soalan)</em> dalam aplikasi ini tanpa nota.",
        "<strong>Kaitkan dengan bidang pelajar (15 minit, berpasangan):</strong> Setiap pasangan menulis satu ungkapan daripada bidang mereka (cth: jumlah kos bahan).",
        "<strong>Kosa kata dengan kad rujukan (10 minit):</strong> Pelajar baca <em>Kad Rujukan Istilah</em> terbina dan tulis contoh sendiri.",
        "<strong>Susun kad (15 minit, kumpulan 3–4):</strong> Guna <em>Set Kad Susun Sebutan</em> terbina; kumpulkan sebutan serupa dan terangkan mengapa 4<em>ab</em> dan 4<em>a</em> berbeza.",
        "<strong>Perlumbaan BODMAS (10 minit):</strong> Pelajar selesaikan pada kertas kecil, kemudian bandingkan.",
        "<strong>Pecahan dan perpuluhan (10 minit):</strong> Pensyarah tunjuk, pelajar cuba sendiri.",
        "<strong>Buang kurungan &amp; Exit Ticket (10 minit):</strong> Bincang kesalahan tanda negatif, kemudian jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Permudahkan: 5<em>a</em> − 2<em>b</em> + 3<em>a</em> + 7<em>b</em>",
          "Permudahkan: 3<em>a</em> + 2<em>b</em> − <em>a</em> + 5<em>b</em>",
          "Permudahkan 6<em>x</em> − 4<em>y</em> + <em>x</em>, nyatakan pekali bagi <em>x</em>"
        ],
        B: [
          "Kira: 4(2<em>x</em> − 3) − (<em>x</em> + 5)",
          "Kira: −(2<em>x</em> − 3) + 4",
          "Kira: 8 − 2(3 + 1)"
        ],
        C: [
          `Pecahan: ${frac("1", "2")}<em>x</em> + ${frac("1", "3")}<em>x</em>`,
          "Perpuluhan: 0.5<em>a</em> + 1.25<em>a</em>"
        ],
        app: [
          "Jumlah kos sebuah kerja ialah 4<em>p</em> + 3<em>p</em> − <em>p</em> + 10, dengan <em>p</em> ialah harga satu unit (RM). Permudahkan ungkapan ini.",
          "Panjang wayar yang diperlukan ialah 2<em>L</em> + 3<em>L</em> − <em>L</em>, dengan <em>L</em> ialah panjang satu bahagian (m). Nyatakan ungkapan yang paling ringkas."
        ]
      },
      exitTicket: [
        { q: "Permudahkan: 3a + 2b − a + 5b", answer: "2a + 7b", hint: "Kumpulkan sebutan a bersama (3a − a) dan sebutan b bersama (2b + 5b)." },
        { q: "Nyatakan pekali bagi x dalam 6x − 4y + x", answer: "7", hint: "Permudahkan 6x + x dahulu, kemudian ambil nombor di hadapan x." },
        { q: "Kira: 8 − 2(3 + 1)", answer: "0", hint: "Selesaikan kurungan (3 + 1) dahulu, darab dengan 2, barulah tolak daripada 8." }
      ],
      commonMistake: "Gabung sebutan tidak serupa (cth: <em>x</em>² + <em>x</em> menjadi 2<em>x</em>²); abaikan keutamaan operasi (BODMAS); tidak mengubah tanda dalam kurungan apabila ada tanda negatif di luar.",
      homework: "Soalan 1–8 daripada senarai di atas, ditambah lima soalan dari buku teks <em>Mathematics for Engineers 1</em> (bahagian Algebra)."
    },
    {
      week: 2,
      unit: "U1",
      subtopic: "1.2",
      title: "Kembangan",
      assessment: "Kuiz ringkas",
      outcome: "Kembangkan <em>a</em>(<em>b</em> ± <em>c</em>), (<em>a</em> ± <em>b</em>)(<em>c</em> ± <em>d</em>), (<em>a</em> + <em>b</em>)(<em>a</em> − <em>b</em>), dan (<em>a</em> ± <em>b</em>)².",
      materials: [
        "Lembaran kerja kumpulan dengan jadual 2×2 — <em>terbina di bawah untuk dicetak.</em>",
        "Kad Semakan Salah vs Betul (<em>a</em> + <em>b</em>)² — <em>terbina di bawah.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Soalan 1 dan 4 dari Minggu 1.",
        "<strong>Kaedah taburan (15 minit):</strong> Tunjuk <em>a</em>(<em>b</em> + <em>c</em>) = <em>ab</em> + <em>ac</em> dengan 3(<em>x</em> + 4) = 3<em>x</em> + 12. Tanya: apa jadi jika <em>a</em> = −3?",
        "<strong>Jadual 2×2 Terbina (20 minit):</strong> Tunjuk contoh terpimpin (2<em>x</em> − 1)(<em>x</em> + 4) dalam <em>Lembaran Jadual 2×2</em> di bawah, kemudian kumpulan isi latihan (3<em>x</em> + 2)(<em>x</em> − 5).",
        "<strong>Salah vs betul (15 minit):</strong> Papar <em>Kad Semakan</em> terbina: mengapa (<em>a</em> + <em>b</em>)² ≠ <em>a</em>² + <em>b</em>² (uji <em>a</em> = <em>b</em> = 1: 4 ≠ 2).",
        "<strong>Semakan Penggantian &amp; Exit Ticket (15 minit):</strong> Pelajar kembangkan soalan C, semak dengan penggantian <em>x</em> = 1, dan lengkapkan <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Kembangkan: (<em>x</em> + 3)²",
          "Kembangkan: (2<em>y</em> − 3)(2<em>y</em> + 3)",
          "Kembangkan: (3<em>x</em> + 2)(<em>x</em> − 5)"
        ],
        B: [
          "Kembangkan: (2<em>x</em> − 1)(<em>x</em> + 4)",
          "Kembangkan: (<em>a</em> − 4)²",
          "Kembangkan &amp; permudahkan: 2(3<em>p</em> + <em>q</em>) − (<em>p</em> − 5)"
        ],
        C: [
          "Kembangkan, kemudian semak dengan penggantian <em>x</em> = 1: (<em>x</em> + 2)(<em>x</em> + 6)",
          "Kembangkan, kemudian semak dengan penggantian <em>m</em> = 1: (4<em>m</em> − 1)(<em>m</em> + 3)"
        ],
        app: [
          "Luas segi empat sama bersisi (<em>x</em> + 3) cm ialah <em>A</em> = (<em>x</em> + 3)². Nyatakan <em>A</em> dalam bentuk kembangan.",
          "Kawasan papan iklan berbentuk segi empat tepat berukuran (2<em>x</em> + 1) m oleh (<em>x</em> + 4) m. Nyatakan luasnya dalam bentuk paling ringkas."
        ]
      },
      exitTicket: [
        { q: "Kembangkan (2x − 1)(x + 4)", answer: "2x^2 + 7x − 4", hint: "Darabkan 2x dengan (x + 4), kemudian −1 dengan (x + 4), dan gabungkan sebutan x." }
      ],
      commonMistake: "(<em>a</em> + <em>b</em>)² = <em>a</em>² + <em>b</em>² (lupa sebutan silang 2<em>ab</em>); tanda negatif dalam (<em>a</em> − <em>b</em>)².",
      homework: "Soalan 1–8 ditambah dua soalan buku teks."
    },
    {
      week: 3,
      unit: "U1",
      subtopic: "1.2",
      title: "Pemfaktoran dan Persamaan Linear",
      assessment: "Kuiz ringkas",
      outcome: "Faktorkan <em>ab</em> ± <em>ac</em>, <em>a</em>² − <em>b</em>², <em>a</em>² ± 2<em>ab</em> + <em>b</em>². Selesaikan persamaan linear dengan peraturan tanda.",
      materials: [
        "Set kad pemfaktoran (6 pasang ungkapan ↔ faktor) — <em>terbina di bawah untuk dicetak &amp; dipotong.</em>",
        "Visual Timbangan Persamaan 3<em>y</em> − 7 = 14 — <em>terbina di bawah.</em>",
        "Kuiz Pemfaktoran 5 Soalan Interaktif — <em>terbina terus dalam aplikasi ini.</em>"
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kembangkan (<em>x</em> − 2)(<em>x</em> + 5) dan hitung 2 + 3 × 4.",
        "<strong>Faktor sepunya (15 minit):</strong> Tunjuk 6<em>x</em>² − 9<em>x</em> = 3<em>x</em>(2<em>x</em> − 3).",
        "<strong>Kad pemfaktoran (20 minit, kumpulan):</strong> Potong <em>Set Kad Pemfaktoran</em> terbina dan pasangkan ungkapan dengan faktornya.",
        "<strong>Perbandingan &amp; Timbangan (20 minit):</strong> Guna <em>Visual Timbangan Persamaan</em> terbina untuk bandingkan 3<em>y</em> − 7 = 14 salah vs betul.",
        "<strong>Kuiz Terbina &amp; Exit Ticket (15 minit):</strong> Pelajar jawab <em>Kuiz Kelas Interaktif (5 Soalan)</em> dan <em>Exit Ticket</em> terus dalam aplikasi."
      ],
      practice: {
        A: [
          "Faktorkan: 5<em>x</em> + 15",
          "Faktorkan: <em>x</em>² − 9",
          "Faktorkan: <em>x</em>² + 7<em>x</em> + 12"
        ],
        B: [
          "Selesaikan: 3(<em>x</em> − 2) = 12",
          "Selesaikan: 5<em>x</em> − 7 = 2<em>x</em> + 8",
          "Selesaikan: 4(<em>y</em> + 1) = 2<em>y</em> + 10"
        ],
        C: [
          "Faktorkan sepenuhnya: 6<em>x</em>² − 9<em>x</em>",
          "Faktorkan sepenuhnya: 4<em>y</em>² − 25"
        ],
        app: [
          "Sebuah kotak berukuran 3(<em>x</em> − 2) cm mempunyai panjang 12 cm. Cari <em>x</em>.",
          "Harga <em>y</em> komponen ialah RM (3<em>y</em> − 7). Jika harga itu RM14, cari <em>y</em>."
        ]
      },
      exitTicket: [
        { q: "Faktorkan 6x² − 9x", answer: "3x(2x − 3)", hint: "Cari faktor sepunya terbesar bagi 6x² dan 9x, iaitu 3x." },
        { q: "Selesaikan 3(x − 2) = 12", answer: "6", hint: "Bahagikan kedua-dua sisi dengan 3 dahulu untuk mendapat x − 2 = 4." }
      ],
      commonMistake: "Tidak menukar tanda apabila memindahkan sebutan (cth: 3<em>y</em> − 7 = 14 ⇒ 3<em>y</em> = 14 − 7); faktorkan sebahagian sahaja.",
      homework: "Soalan 1–8."
    },
    {
      week: 4,
      unit: "U1",
      subtopic: "1.2",
      title: "Persamaan Kuadratik",
      assessment: "Kuiz ringkas",
      outcome: `Selesaikan <em>ax</em>² + <em>bx</em> + <em>c</em> = 0 dengan pemfaktoran dan formula <em>x</em> = ${frac("−<em>b</em> ± √(<em>b</em>² − 4<em>ac</em>)", "2<em>a</em>")}.`,
      materials: [
        "Jadual kerja <em>a</em>, <em>b</em>, <em>c</em> — <em>terbina di bawah untuk dicetak.</em>",
        "Plotter Paksi-x Kuadratik Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Faktorkan <em>x</em>² − 16.",
        "<strong>Kenal pasti <em>a</em>, <em>b</em>, <em>c</em> (10 minit):</strong> Isi <em>Jadual Kerja a, b, c</em> terbina (peringatan: nombor sahaja, jangan masukkan <em>x</em>).",
        "<strong>Pemfaktoran (15 minit):</strong> Tanya: mengapa hasil darab sifar bermaksud salah satu faktor mesti sifar?",
        "<strong>Formula (20 minit):</strong> Tunjuk langkah demi langkah.",
        "<strong>Paksi-x dalam Plotter Terbina (15 minit):</strong> Pilih persamaan dalam <em>Plotter Paksi-x Kuadratik</em> di bawah dan bandingkan titik persilangan dengan jawapan formula."
      ],
      practice: {
        A: [
          "Selesaikan dengan pemfaktoran: <em>x</em>² − 5<em>x</em> + 6 = 0",
          "Selesaikan dengan pemfaktoran: <em>x</em>² − 4 = 0"
        ],
        B: [
          "Selesaikan dengan pemfaktoran: 2<em>x</em>² − 3<em>x</em> − 2 = 0"
        ],
        C: [
          "Selesaikan dengan formula (betulkan kepada 2 tempat perpuluhan): <em>x</em>² + 2<em>x</em> − 4 = 0",
          "Selesaikan dengan formula (betulkan kepada 2 tempat perpuluhan): <em>x</em>² + 3<em>x</em> − 2 = 0"
        ],
        app: [
          "Dua nombor berbeza mempunyai hasil tambah 5 dan hasil darab 6. Cari kedua-dua nombor itu, dengan menggunakan <em>x</em>² − 5<em>x</em> + 6 = 0 dengan <em>x</em> ialah salah satu nombor.",
          "Lontaran bola: <em>h</em> = −<em>x</em>² + 4<em>x</em>. Bilakah <em>h</em> = 0?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan x² − 5x + 6 = 0", answer: "2, 3", hint: "Cari dua nombor yang hasil darabnya +6 dan hasil tambahnya −5: (x − 2)(x − 3) = 0." }
      ],
      commonMistake: "Gantikan <em>x</em> ke tempat <em>a</em>, <em>b</em>, atau <em>c</em>; lupa ±; salah tanda <em>b</em>.",
      homework: "Soalan 1–5 dan soalan 7."
    },
    {
      week: 5,
      unit: "U1",
      subtopic: "1.3, 1.4",
      title: "Transposisi dan Persamaan Serentak",
      assessment: "Latihan bertulis",
      outcome: "Tukar subjek formula. Selesaikan dua persamaan serentak dengan penghapusan dan penggantian.",
      materials: [
        "Kad formula kejuruteraan (Kinematik, Geometri, Hukum Ohm, Garis Lurus) — <em>terbina di bawah untuk dicetak.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Selesaikan 5<em>x</em> − 7 = 2<em>x</em> + 8.",
        "<strong>Formula sebenar (15 minit):</strong> Tunjuk <em>v</em> = <em>u</em> + <em>at</em> dan tukar subjek kepada <em>t</em>.",
        "<strong>Kad transposisi terbina (15 minit, berpasangan):</strong> Guna <em>Kad Formula Kejuruteraan</em> di bawah untuk menukar subjek <em>A</em> = ½<em>bh</em> kepada <em>h</em> dan <em>V</em> = <em>IR</em> kepada <em>I</em>.",
        "<strong>Penghapusan (15 minit):</strong> Selesaikan <em>x</em> + <em>y</em> = 5 dan <em>x</em> − <em>y</em> = 1.",
        "<strong>Penggantian &amp; Exit Ticket (15 minit):</strong> Selesaikan 2<em>x</em> + 3<em>y</em> = 12 dan <em>x</em> − <em>y</em> = 1, kemudian jawab <em>Exit Ticket</em>."
      ],
      practice: {
        A: [
          "Tukar subjek kepada <em>x</em>: <em>y</em> = <em>mx</em> + <em>c</em>",
          "Tukar subjek kepada <em>x</em>: <em>y</em> = 3<em>x</em> − 4"
        ],
        B: [
          "Selesaikan: <em>x</em> + <em>y</em> = 5, <em>x</em> − <em>y</em> = 1",
          "Selesaikan: <em>x</em> + 2<em>y</em> = 7, <em>x</em> − <em>y</em> = 1"
        ],
        C: [
          "Selesaikan: 2<em>x</em> + 3<em>y</em> = 12, <em>x</em> − <em>y</em> = 1",
          "Selesaikan: 3<em>x</em> + <em>y</em> = 10, <em>x</em> + 2<em>y</em> = 5"
        ],
        app: [
          "Tukar subjek <em>v</em> = <em>u</em> + <em>at</em> kepada <em>t</em>.",
          "Tukar subjek <em>A</em> = ½<em>bh</em> kepada <em>h</em>. Kemudian cari <em>h</em> jika <em>A</em> = 6 dan <em>b</em> = 3.",
          "Dua jenis bahan, <em>x</em> dan <em>y</em> (kg). Jumlah ialah 5 kg, dan beza ialah 1 kg. Cari <em>x</em> dan <em>y</em>."
        ]
      },
      exitTicket: [
        { q: "Tukar subjek v = u + at kepada t", answer: "(v − u)/a", hint: "Tolak u dari kedua-dua sisi dahulu (v − u = at), kemudian bahagi dengan a." },
        { q: "Selesaikan x + y = 5 dan x − y = 1 (nyatakan nilai x, y)", answer: "3, 2", hint: "Tambahkan kedua-dua persamaan untuk menghapuskan y: 2x = 6." }
      ],
      commonMistake: "Tidak membahagi semua sebutan; tanda salah apabila memindahkan sebutan.",
      homework: "Soalan 1–6."
    },
    {
      week: 6,
      unit: "U1",
      subtopic: "1.5, 1.6",
      title: "Polinomial dan Pecahan Separa",
      assessment: "Latihan bertulis + Sesi Pemulihan",
      outcome: "Tambah, tolak, darab, dan bahagi polinomial. Nyatakan pecahan algebra sebagai hasil tambah pecahan separa (faktor linear sahaja).",
      materials: [
        "Lembaran jadual pendaraban polinomial — <em>terbina di bawah untuk dicetak.</em>",
        "Templat kerja pecahan separa — <em>terbina di bawah.</em>",
        "Papan putih."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kembangkan (2<em>x</em> − 1)(<em>x</em> + 4).",
        "<strong>Tambah dan tolak (10 minit):</strong> Bincang tanda negatif apabila menolak polinomial.",
        "<strong>Darab dengan jadual terbina (15 minit):</strong> Gunakan <em>Lembaran Jadual Pendaraban</em> di bawah untuk (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2).",
        "<strong>Bahagi (15 minit):</strong> Tunjuk pembahagian polinomial dan semak dengan pendaraban balik.",
        "<strong>Pecahan separa (25 minit):</strong> Ikut <em>Templat Kerja Pecahan Separa</em> terbina (penyatuan dahulu, kemudian kerja songsang)."
      ],
      practice: {
        A: [
          "Permudahkan: (<em>x</em>² + 3<em>x</em>) + (2<em>x</em> − 5)",
          "Permudahkan: (3<em>x</em> − 1) − (<em>x</em>² − 2<em>x</em> + 4)"
        ],
        B: [
          "Darab: (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2)",
          "Darab: (<em>x</em> + 1)(<em>x</em> + 4)"
        ],
        C: [
          "Bahagi: (<em>x</em>² + 5<em>x</em> + 6) ÷ (<em>x</em> + 2)"
        ],
        app: [
          `Nyatakan ${frac("<em>x</em> + 5", "(<em>x</em> + 1)(<em>x</em> + 2)")} sebagai pecahan separa.`,
          `Nyatakan ${frac("2<em>x</em>", "(<em>x</em> − 3)(<em>x</em> − 5)")} sebagai pecahan separa.`,
          "Luas segi empat tepat ialah (<em>x</em>² + 3<em>x</em>) dan lebarnya (<em>x</em> − 2). Nyatakan luas dalam polinomial."
        ]
      },
      exitTicket: [
        { q: "Nyatakan (x + 5)/((x + 1)(x + 2)) sebagai pecahan separa", answer: "4/(x+1) - 3/(x+2)", hint: "Tulis A/(x+1) + B/(x+2). Ganti x = −1 untuk dapat A = 4, dan ganti x = −2 untuk dapat B = −3." }
      ],
      commonMistake: "Pekali tidak didarab silang; penyebut tidak dinyahkan dengan betul; tanda salah apabila menolak polinomial.",
      homework: "Soalan 1–8."
    },
    {
      week: 7,
      unit: "U2",
      subtopic: "2.1, 2.2",
      title: "Teorem Pythagoras dan Perimeter–Luas Satah",
      assessment: "Kuiz ringkas",
      outcome: "Gunakan Pythagoras pada segitiga bersudut tegak. Kira perimeter dan luas satah biasa dan gabungan.",
      materials: [
        "Rajah Segitiga 3-4-5 Pythagoras — <em>terbina di bawah untuk dicetak.</em>",
        "Kertas grid, pembaris, pita ukur, dan objek sebenar (buku, kotak)."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Selesaikan 2<em>x</em>² − 3<em>x</em> − 2 = 0.",
        "<strong>Bukti visual terbina (15 minit):</strong> Rujuk <em>Rajah Segitiga 3-4-5</em> di bawah dan lukis pada kertas grid.",
        "<strong>Ukur objek (25 minit, kumpulan):</strong> Ukur buku/kotak sebenar dan kira perimeter serta luas (bezakan jumlah sisi vs hasil darab).",
        "<strong>Gabungan &amp; Exit Ticket (20 minit):</strong> Selesaikan soalan gabungan dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Cari sisi yang hilang: Hipotenus 13 cm, kaki 5 cm.",
          "Cari sisi yang hilang: Hipotenus 10 cm, kaki 6 cm."
        ],
        B: [
          "Kira perimeter dan luas: Segi empat tepat 8 × 3 cm.",
          "Kira perimeter dan luas: Segi empat sama bersisi 6 cm."
        ],
        C: [
          "Gabungan: Segitiga bersudut tegak berkaki 3 cm dan 4 cm. Cari hipotenus dan perimeter segitiga."
        ],
        app: [
          "Tangga 5 m bersandar pada dinding, dengan kakinya 3 m dari dinding. Cari tinggi hujung tangga.",
          "Taman berbentuk trapezium: sisi selari 4 m dan 8 m, tinggi 3 m. Cari luasnya."
        ]
      },
      exitTicket: [
        { q: "Hipotenus 13 cm, satu kaki 5 cm. Cari kaki yang satu lagi (cm).", answer: "12", hint: "Gunakan c² = a² + b² → b = √(13² − 5²)." },
        { q: "Kira perimeter segi empat tepat 8 × 3 cm (cm).", answer: "22", hint: "Perimeter = 2(8) + 2(3)." },
        { q: "Kira luas segi empat tepat 8 × 3 cm (cm²).", answer: "24", hint: "Luas = panjang × lebar = 8 × 3." }
      ],
      commonMistake: "Keliru perimeter (jumlah sisi) dengan luas (hasil darab); guna Pythagoras untuk segitiga bukan bersudut tegak.",
      homework: "Soalan 1–4 dan 6–7."
    },
    {
      week: 8,
      unit: "U3",
      subtopic: "3.1, 3.2",
      title: "Pengenalan Trigonometri dan Nisbah",
      assessment: "Kuiz ringkas",
      outcome: "Tukar darjah kepada radian dan sebaliknya. Bentuk enam nisbah trigonometri. Gunakan kalkulator untuk fungsi songsang.",
      materials: [
        "Rajah Label Sisi SOH-CAH-TOA &amp; Panduan Kalkulator Mod DEG — <em>terbina di bawah.</em>",
        "Protraktor dan kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kira Pythagoras untuk 13 dan 5.",
        "<strong>Darjah dan radian (15 minit):</strong> Tunjuk 180° = π rad.",
        "<strong>Label sisi (15 minit):</strong> Guna <em>Rajah SOH-CAH-TOA</em> terbina untuk melabel hipotenus, bertentangan, dan bersebelahan.",
        "<strong>Kalkulator Mod DEG &amp; sin vs sin⁻¹ (25 minit):</strong> Ikut <em>Panduan Kalkulator</em> terbina — pastikan mod DEG dan bezakan <code>sin(30)</code> dengan <code>sin⁻¹(0.7354)</code>."
      ],
      practice: {
        A: [
          "Tukar kepada radian (dalam bentuk π): 60°",
          "Tukar kepada radian (dalam bentuk π): 90°"
        ],
        B: [
          "Hipotenus 10 cm, sudut 30°. Cari sisi bertentangan.",
          "Hipotenus 13 cm, sisi bersebelahan 12 cm. Cari θ."
        ],
        C: [
          "Kalkulator (DEG): sin 30°",
          "Kalkulator (DEG): sin⁻¹(0.5)"
        ],
        app: [
          "Tangga 10 m membentuk sudut 60° dengan tanah. Cari ketinggian hujungnya di dinding."
        ]
      },
      exitTicket: [
        { q: "Tukar 60° kepada radian (tulis sebagai pi/3)", answer: "pi/3", hint: "Darab dengan π/180°: 60 × π/180." },
        { q: "Hipotenus 10 cm, sudut 30°: cari sisi bertentangan (cm)", answer: "5", hint: "sin 30° = bertentangan / 10 → bertentangan = 10 × sin 30°." }
      ],
      commonMistake: "Kalkulator dalam mod RAD; keliru sin dengan sin⁻¹; mengira sin(0.7354°) dan bukan sin⁻¹(0.7354).",
      homework: "Soalan 1–7."
    },
    {
      week: 9,
      unit: "U3",
      subtopic: "3.3, 3.4",
      title: "Graf dan Persamaan Trigonometri",
      assessment: "Latihan bertulis",
      outcome: "Lukis graf <em>y</em> = sin θ, <em>y</em> = <em>k</em> sin θ, <em>y</em> = sin <em>k</em>θ untuk 0° ≤ θ ≤ 360°. Tentukan tanda nisbah mengikut kuadran dan selesaikan persamaan.",
      materials: [
        "Carta kuadran \"ALL-SIN-TAN-COS\" — <em>terbina di bawah untuk dicetak.</em>",
        "Plotter Graf Trigonometri Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kertas grid dan kalkulator."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Tukar 90° kepada radian.",
        "<strong>Graf asas, Amplitud &amp; Kekerapan (30 minit):</strong> Pilih fungsi <em>y</em> = sin θ, <em>y</em> = 2 sin θ, dan <em>y</em> = sin 2θ dalam <em>Plotter Graf Trigonometri Terbina</em> di bawah dan bandingkan amplitud serta tempoh.",
        "<strong>Carta kuadran terbina (15 minit):</strong> Rujuk <em>Carta Kuadran ALL-SIN-TAN-COS</em> di bawah untuk menentukan tanda positif/negatif.",
        "<strong>Persamaan &amp; Exit Ticket (25 minit):</strong> Selesaikan semua sudut dalam julat 0° ≤ θ ≤ 360° (pastikan dapat 2 penyelesaian) dan jawab <em>Exit Ticket</em>."
      ],
      practice: {
        A: [
          "Nyatakan amplitud dan tempoh: <em>y</em> = 2 sin θ",
          "Nyatakan amplitud dan tempoh: <em>y</em> = sin 2θ"
        ],
        B: [
          "Selesaikan untuk 0° ≤ θ ≤ 360°: cos θ = −0.5",
          "Selesaikan untuk 0° ≤ θ ≤ 360°: sin θ = −0.5"
        ],
        C: [
          "Selesaikan untuk 0° ≤ θ ≤ 360°: cos θ = 0.5",
          "Selesaikan untuk 0° ≤ θ ≤ 360°: tan θ = 1"
        ],
        app: [
          "Arus elektrik <em>I</em> = 10 sin θ. Bilakah <em>I</em> = 5 untuk 0° ≤ θ ≤ 360°?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan sin θ = −0.5 untuk 0° ≤ θ ≤ 360° (senaraikan kedua-dua sudut)", answer: "210, 330", hint: "Sudut rujukan ialah sin⁻¹(0.5) = 30°. Nilai sin negatif berada dalam Kuadran III (180° + 30°) dan Kuadran IV (360° − 30°)." }
      ],
      commonMistake: "Hanya memberi satu penyelesaian (cth: cos θ = 0.5 hanya 60° tanpa 300°); salah tanda kuadran.",
      homework: "Soalan 1–7."
    },
    {
      week: 10,
      unit: "U1",
      subtopic: "Unit 1 &amp; 3 (3.1–3.4)",
      title: "Semakan dan Theory Test 1",
      assessment: "Theory Test 1 + Sesi Pemulihan",
      outcome: "Menilai Unit 1 dan Unit 3 (3.1–3.4).",
      materials: [
        "Kad soalan semakan 4 kumpulan — <em>terbina di bawah untuk dicetak.</em>",
        "Slip Refleksi Selepas Test 1 — <em>terbina di bawah untuk dicetak.</em>",
        "Kertas Test 1 dengan skema markah."
      ],
      activities: [
        "<strong>Semakan berkumpulan (30 minit):</strong> Agihkan 4 <em>Kad Soalan Semakan Kumpulan</em> terbina; setiap kumpulan bentangkan langkah di papan putih.",
        "<strong>Test 1 (60 minit, individu).</strong>",
        "<strong>Maklum balas (20 minit):</strong> Rujuk tab <em>Laporan Kesilapan Pelajar</em> untuk lihat corak kesilapan berulang.",
        "<strong>Refleksi &amp; Tindakan (10 minit):</strong> Isi <em>Slip Refleksi</em> terbina dan buka tab <em>Tindakan &amp; Latihan Pelajar</em> untuk mulakan pelan pemulihan."
      ],
      practice: {
        A: [
          "Soalan Semakan 1: (<em>x</em> + 2<em>y</em>) + (6<em>x</em> − 5<em>y</em>)",
          "Soalan Semakan 2: <em>x</em>² + 3<em>x</em> − 2 = 0"
        ],
        B: [
          "Soalan Semakan 3: (5<em>x</em>⁴ + 3<em>x</em>³ + <em>x</em>² + 1)(<em>x</em>³ + 7<em>x</em>)"
        ],
        C: [
          "Soalan Semakan 4: sin θ = 0.7354, θ ialah sudut dalam darjah"
        ],
        app: []
      },
      exitTicket: [
        { q: "Semakan pantas: sin θ = 0.7354, cari θ dalam darjah (2 t.p.)", answer: "47.34", hint: "Gunakan sin⁻¹(0.7354) dalam mod DEG, BUKAN sin(0.7354)." }
      ],
      commonMistake: "Lihat Laporan Kesilapan Test 1: menggantikan x dalam formula kuadratik, menjumlahkan pekali polinomial, dan menekan sin(0.7354) bukannya sin⁻¹(0.7354).",
      homework: "Semak kesilapan sendiri daripada Test 1 dan selesaikan sesi pemulihan 30 minit."
    },
    {
      week: 11,
      unit: "U3",
      subtopic: "3.5",
      title: "Penyelesaian Segitiga",
      assessment: "Theory Assignment 1 (bermula)",
      outcome: "Selesaikan segitiga oblik dengan Petua Sinus dan Kosinus. Kira luas dengan ½<em>ab</em> sin <em>C</em>.",
      materials: [
        "Carta Keputusan Petua Sinus vs Petua Kosinus — <em>terbina di bawah untuk dicetak.</em>",
        "Kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Semak perbezaan sin dan sin⁻¹.",
        "<strong>Bila guna yang mana (15 minit):</strong> Bincang <em>Carta Keputusan</em> terbina (Sinus: 2 sudut + 1 sisi; Kosinus: 2 sisi + sudut terangkum).",
        "<strong>Petua Kosinus (20 minit):</strong> Tekankan bahawa sudut dimasukkan dalam cos <em>C</em>, bukan sebagai sisi <em>a</em> atau <em>b</em>.",
        "<strong>Petua Sinus (20 minit).</strong>",
        "<strong>Luas &amp; Exit Ticket (15 minit):</strong> Kira luas dengan ½<em>ab</em> sin <em>C</em> dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Petua Kosinus: <em>a</em> = 5, <em>b</em> = 6, <em>C</em> = 90°. Cari <em>c</em>.",
          "Petua Kosinus: <em>a</em> = 7, <em>b</em> = 8, <em>C</em> = 60°. Cari <em>c</em>."
        ],
        B: [
          "Petua Sinus: <em>a</em> = 10, <em>A</em> = 30°, <em>B</em> = 45°. Cari <em>b</em>."
        ],
        C: [
          "Luas: <em>a</em> = 7, <em>b</em> = 8, <em>C</em> = 60°. Cari luas."
        ],
        app: [
          "Dua kapal bergerak dari pelabuhan yang sama. Kapal A bergerak 7 km, kapal B 8 km, dengan sudut 60° di antara laluan. Cari jarak antara kedua-dua kapal."
        ]
      },
      exitTicket: [
        { q: "a = 7, b = 8, C = 60°. Cari panjang sisi c (2 t.p.)", answer: "7.55", hint: "c² = 7² + 8² − 2(7)(8)cos 60° = 49 + 64 − 56 = 57, kemudian √57." },
        { q: "a = 7, b = 8, C = 60°. Cari luas segitiga (2 t.p.)", answer: "24.25", hint: "Luas = ½ × 7 × 8 × sin 60°." }
      ],
      commonMistake: "Menggunakan nilai sudut sebagai sisi; menggunakan sisi yang salah dalam Petua Kosinus.",
      homework: "Soalan 1–5."
    },
    {
      week: 12,
      unit: "U2",
      subtopic: "2.3, 2.4",
      title: "Luas Permukaan, Isipadu, dan Ukuran Membulat",
      assessment: "Theory Assignment 2 (kumpulan)",
      outcome: "Kira luas permukaan dan isipadu pepejal biasa. Tukar darjah kepada radian. Kira panjang lengkok dan luas sektor.",
      materials: [
        "Kad Formula Geometri &amp; Ukuran Membulat (Silinder, Sfera, Lengkok, Sektor) — <em>terbina di bawah untuk dicetak.</em>",
        "Tin atau silinder sebenar dan pita ukur."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Tukar 60° kepada radian.",
        "<strong>Ukur silinder (20 minit, kumpulan):</strong> Ukur diameter tin sebenar dan tekankan <em>r</em> = <em>d</em> ÷ 2 sebelum mengira.",
        "<strong>Isipadu dan luas permukaan (20 minit):</strong> Rujuk <em>Kad Formula Geometri</em> terbina.",
        "<strong>Radian dan lengkok (20 minit):</strong> Bezakan panjang lengkok <em>s</em> = <em>r</em>θ dengan luas sektor ½<em>r</em>²θ.",
        "<strong>Exit Ticket (10 minit):</strong> Lengkapkan <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Tukar kepada radian: 150°"
        ],
        B: [
          `Silinder (π = ${frac("22", "7")}): <em>r</em> = 7 cm, <em>h</em> = 10 cm. Cari isipadu.`,
          `Silinder (π = ${frac("22", "7")}): <em>r</em> = 10 cm, <em>h</em> = 30 cm. Cari luas permukaan.`
        ],
        C: [
          "Sektor: Jejari 10 cm, sudut 0.5 rad. Cari panjang lengkok.",
          "Sektor: Jejari 10 cm, sudut 0.5 rad. Cari luas sektor."
        ],
        app: [
          "Tin berdiameter 14 cm dan tinggi 10 cm. Cari isipadu."
        ]
      },
      exitTicket: [
        { q: "Isipadu silinder r = 7 cm, h = 10 cm (π = 22/7)", answer: "1540", hint: "V = πr²h = (22/7) × 7² × 10." },
        { q: "Panjang lengkok jejari 10 cm, sudut 0.5 rad (cm)", answer: "5", hint: "s = rθ = 10 × 0.5." }
      ],
      commonMistake: "Menggunakan diameter terus sebagai jejari; lupa faktor 2 dalam formula luas permukaan.",
      homework: "Latihan Theory Assignment 2 (kumpulan)."
    },
    {
      week: 13,
      unit: "U4",
      subtopic: "4.1, 4.2",
      title: "Indeks dan Logaritma",
      assessment: "Kuiz ringkas",
      outcome: "Gunakan hukum indeks dan hukum logaritma untuk memudahkan dan menilai ungkapan.",
      materials: [
        "Kad Imbasan Hukum Indeks &amp; Hukum Logaritma — <em>terbina di bawah untuk dicetak.</em>",
        "Kalkulator saintifik (butang log dan ln)."
      ],
      activities: [
        "<strong>Retrieval (10 minit).</strong>",
        "<strong>Beza <em>x</em>², 2ˣ, 2<em>x</em> (10 minit):</strong> Tunjuk <em>x</em> = 3: 9, 8, 6.",
        "<strong>Hukum indeks (20 minit):</strong> Rujuk <em>Kad Hukum Indeks</em> terbina.",
        "<strong>Hukum logaritma (20 minit):</strong> Rujuk <em>Kad Hukum Logaritma</em> terbina; bincang mengapa <em>a</em>ᵐ + <em>a</em>ⁿ ≠ <em>a</em>ᵐ⁺ⁿ dan log(<em>MN</em>) ≠ log <em>M</em> × log <em>N</em>.",
        "<strong>Kalkulator &amp; Exit Ticket (20 minit):</strong> Latih log biasa/asli dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Permudahkan: 2⁴ⁿ × 2⁻ⁿ",
          `Permudahkan: ${frac("2³ⁿ", "2ⁿ")}`
        ],
        B: [
          "Permudahkan: log₂ 8 + log₂ 4",
          "Permudahkan: log₃ 9 + log₃ 3"
        ],
        C: [
          "Selesaikan: 4ˣ = 32",
          "Selesaikan: 9ˣ = 27"
        ],
        app: [
          `Bunyi <em>L</em> = 10 log₁₀(${frac("<em>I</em>", "<em>I</em>₀")}). Jika <em>I</em> = 1000<em>I</em>₀, cari <em>L</em>.`
        ]
      },
      exitTicket: [
        { q: "Permudahkan log₂ 8 + log₂ 4", answer: "5", hint: "log₂ 8 = 3 dan log₂ 4 = 2 (atau log₂(8 × 4) = log₂ 32 = 5)." },
        { q: "Permudahkan 2^(4n) × 2^(-n)", answer: "2^(3n)", hint: "Asas sama dan darab: tambahkan eksponen 4n + (−n) = 3n." }
      ],
      commonMistake: "Jumlah eksponen pada pemalar; hasil tambah log dijadikan hasil darab log (log <em>A</em> + log <em>B</em> ≠ log <em>A</em> × log <em>B</em>).",
      homework: "Soalan 1–7."
    },
    {
      week: 14,
      unit: "U4",
      subtopic: "4.3, 4.4, 4.5, 5.1",
      title: "Penukaran Bentuk, Persamaan Indeks/Log &amp; Nombor Khayalan",
      assessment: "Latihan bertulis + Sesi Pemulihan",
      outcome: "Tukar <em>y</em> = <em>a</em>ˣ ⇔ <em>x</em> = logₐ <em>y</em>. Selesaikan persamaan indeks dan logaritma. Kenal pasti <em>i</em> = √−1 dan kuasa <em>i</em>.",
      materials: [
        "Kad Penukaran Bentuk (<em>y</em> = <em>a</em>ˣ ⇔ <em>x</em> = logₐ <em>y</em>) — <em>terbina di bawah.</em>",
        "Jadual Kitaran Kuasa <em>i</em> (baki bahagi 4) — <em>terbina di bawah.</em>"
      ],
      activities: [
        "<strong>Retrieval (10 minit).</strong>",
        "<strong>Penukaran bentuk (15 minit):</strong> Guna <em>Kad Penukaran Bentuk</em> terbina (pastikan asas kekal sama).",
        "<strong>Tiga kaedah persamaan (25 minit):</strong> Samakan asas, gunakan hukum, tukar ke bentuk lain.",
        "<strong>Kuasa <em>i</em> (15 minit):</strong> Guna <em>Jadual Kitaran Kuasa i</em> terbina (bahagi kuasa dengan 4 dan ambil baki).",
        "<strong>Latihan &amp; Exit Ticket (15 minit):</strong> Jawab <em>Exit Ticket Interaktif</em> dalam aplikasi."
      ],
      practice: {
        A: [
          "Tukar bentuk: 3⁵ = <em>y</em>, nyatakan dalam bentuk logaritma.",
          "Tukar bentuk: log₂ <em>x</em> = 4, nyatakan dalam bentuk indeks."
        ],
        B: [
          "Selesaikan persamaan indeks: 2ˣ⁺¹ = 8ˣ⁻¹",
          "Selesaikan persamaan indeks: 2ˣ = 16"
        ],
        C: [
          "Selesaikan persamaan logaritma: log₃(<em>x</em> + 1) − log₃ <em>x</em> = 1",
          "Selesaikan persamaan logaritma: log₅ <em>x</em> + log₅ 5 = log₅(<em>x</em> + 4)",
          "Kuasa <em>i</em>: <em>i</em>⁷",
          "Kuasa <em>i</em>: <em>i</em>²²"
        ],
        app: [
          "Pertumbuhan bakteria <em>N</em> = 2ᵗ. Bilakah <em>N</em> = 32?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan 2^(x+1) = 8^(x−1)", answer: "2", hint: "Tukar 8 kepada 2³: 2^(x+1) = 2^(3x−3), samakan kuasa x + 1 = 3x − 3." },
        { q: "Selesaikan log₃(x + 1) − log₃ x = 1", answer: "0.5", hint: "Gabung log: log₃((x+1)/x) = 1 → (x+1)/x = 3¹ = 3." },
        { q: "Hitung i⁷", answer: "-i", hint: "7 ÷ 4 berbaki 3, jadi i⁷ = i³ = −i." }
      ],
      commonMistake: "Tukar bentuk terbalik; tidak menyemak hujah logaritma mesti positif; <em>i</em>² tidak ditukar kepada −1.",
      homework: "Soalan 1–9."
    },
    {
      week: 15,
      unit: "U5",
      subtopic: "5.2, 5.3, 5.4",
      title: "Nombor Kompleks &amp; Theory Test 2",
      assessment: "Theory Test 2 (sahkan tarikh)",
      outcome: "Operasi nombor kompleks dalam bentuk rectangular. Plot dalam Argand. Tukar kepada bentuk polar. Gunakan De Moivre.",
      materials: [
        "Plotter Satah Argand Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kad Bentuk Polar &amp; De Moivre (dengan pembetulan rasmi silibus) — <em>terbina di bawah.</em>",
        "Kalkulator dalam mod DEG."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Semak kitaran kuasa <em>i</em>.",
        "<strong>Operasi asas &amp; Konjugat (25 minit):</strong> Tambah, tolak, darab (tukar <em>i</em>² = −1), dan bahagi dengan konjugat.",
        "<strong>Argand Terbina (20 minit):</strong> Plot titik <em>z</em>₁ = 2 + 3<em>i</em>, <em>z</em>₂ = −5 − 4<em>i</em>, dan nilai lain menggunakan <em>Plotter Satah Argand Interaktif</em> di bawah; semak kuadran, <em>r</em>, dan θ.",
        "<strong>Bentuk Polar &amp; De Moivre (25 minit):</strong> Rujuk <em>Kad Bentuk Polar</em> terbina (<em>r</em>(cos θ + <em>i</em> sin θ)) dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Operasi: (2 + 3<em>i</em>) + (1 − 5<em>i</em>)",
          "Operasi: (2 + 3<em>i</em>)(2 − 3<em>i</em>)"
        ],
        B: [
          `Pembahagian: ${frac("1 + <em>i</em>", "1 − <em>i</em>")}`
        ],
        C: [
          "Polar: Tukar 1 + <em>i</em> kepada bentuk polar.",
          "Polar: Tukar 3 + 4<em>i</em> kepada bentuk polar (sudut dalam darjah, 2 tempat perpuluhan)."
        ],
        app: [
          "De Moivre: Cari (1 + <em>i</em>)² menggunakan De Moivre.",
          "Plot <em>z</em>₁ = 2 + 3<em>i</em> dan <em>z</em>₂ = −5 − 4<em>i</em> dalam Argand. Nyatakan kuadran setiap satu."
        ]
      },
      exitTicket: [
        { q: "Kira (2 + 3i)(2 − 3i)", answer: "13", hint: "4 − 9i², ganti i² = −1 → 4 − 9(−1) = 4 + 9." },
        { q: "Kira (1 + i)/(1 − i)", answer: "i", hint: "Darab pengangka dan penyebut dengan konjugat (1 + i)." },
        { q: "Tukar 1 + i kepada bentuk polar (cth: sqrt(2)<45)", answer: "sqrt(2)<45", hint: "r = √(1² + 1²) = √2, θ = tan⁻¹(1/1) = 45°." }
      ],
      commonMistake: "Lupa <em>i</em>² = −1 dalam pendaraban; salah tanda konjugat; menggunakan √(<em>a</em>² + <em>b</em>²) tanpa menyemak kuadran. Peringatan: betulkan kesilapan cetakan pada lampiran formula peperiksaan.",
      homework: "Sediakan sesi semakan 30 minit sebelum Theory Test 2."
    }
  ],

  errorPatterns: [
    { topic: "Operasi + dan ×", mistake: "+ dikembangkan sebagai darab; luas dijumlah", students: ["Pelajar B (T1)", "Pelajar A (Final Q4)"], weeks: "Minggu 1, 2, 7" },
    { topic: "Fungsi sin⁻¹", mistake: "sin 0.7354 dikira sebagai 0.0128 (sin 0.7354°)", students: ["Pelajar A (T1)", "Pelajar C (T1)"], weeks: "Minggu 8, 10" },
    { topic: "Formula kuadratik", mistake: "a, b, c digantikan dengan x", students: ["Pelajar A", "Pelajar B"], weeks: "Minggu 4, 10" },
    { topic: "Nombor kompleks", mistake: "i² tidak ditukar kepada −1; i⁷ dan i²² salah", students: ["Pelajar A", "Pelajar B", "Pelajar C"], weeks: "Minggu 14, 15" },
    { topic: "Hukum logaritma", mistake: "Hasil tambah log disamakan dengan darab", students: ["Pelajar A", "Pelajar B", "Pelajar C"], weeks: "Minggu 13" },
    { topic: "Indeks ↔ logaritma", mistake: "Arah penukaran terbalik dalam Final Q5", students: ["Pelajar A", "Pelajar B"], weeks: "Minggu 14" },
    { topic: "Cosine rule", mistake: "Sisi salah atau sudut (30 atau 80) dijadikan sisi", students: ["Pelajar B", "Pelajar C", "Pelajar A"], weeks: "Minggu 11" },
    { topic: "Punca kuasa", mistake: "√ digunakan untuk kuasa tiga (∛)", students: ["Pelajar C (T1 2b)"], weeks: "Minggu 12" },
    { topic: "Darab polinomial", mistake: "Pekali dijumlahkan dan bukan didarab", students: ["Pelajar B", "Pelajar A"], weeks: "Minggu 6" }
  ],

};
