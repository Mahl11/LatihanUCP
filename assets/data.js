window.UCP_DATA = {
  schedule: {
    course: "TI507 — English for Academic Reading",
    date: "Tuesday, 22 December 2026",
    room: "Mr. Harris's Room (in front of Department Office)",
    group: "Group 4 • 08:15 WIB (Arrive 08:00 WIB)",
    members: [
      "Zaki Anis Fauzan",
      "Ilham Saputra",
      "Dwi Setiawati",
      "Hafiz Kurniawan",
      "Isna Habibah Ramadhani"
    ],
    topic: "Differentiate the arguments or opinions and facts",
    rubric: ["Content", "Clarity", "Vocabulary"],
    rules: [
      "One representative draws a paper scroll to choose 1 article (from Article 1, 2, 5, 7, or 9).",
      "Each member receives 1 random question about the displayed article (~10 minutes total per group).",
      "You have 4 minutes to think and note the main points.",
      "Stand up and explain your answer clearly in simple English."
    ]
  },

  nav: [
    { id: "home", href: "index.html", label: "🏠 Home", theme: "slate" },
    { id: "brief", href: "aturan-ujian.html", label: "📋 Rules", theme: "slate" },
    { id: "meth", href: "metode-dan-istilah.html", label: "📖 Methods", theme: "teal" },
    { id: "art1", href: "artikel-1.html", label: "🔵 Art 1", theme: "blue" },
    { id: "art2", href: "artikel-2.html", label: "🩵 Art 2", theme: "cyan" },
    { id: "art5", href: "artikel-5.html", label: "🟢 Art 5", theme: "green" },
    { id: "art7", href: "artikel-7.html", label: "🟣 Art 7", theme: "purple" },
    { id: "art9", href: "artikel-9.html", label: "🟠 Art 9", theme: "orange" },
    { id: "interview", href: "wawancara-penguji.html", label: "🎲 All Quiz", theme: "slate" }
  ],

  articles: {
    art1: {
      num: 1,
      pageNum: "Page 1",
      color: "#1d4ed8",
      theme: "blue",
      title: "Recommendation System for Prospective Bride and Groom Using Cosine Similarity Algorithm",
      authors: "Apriliya Kurnianti, Pascal Pahlevi, Inayah Mufidah (UMY, 2023)",
      place: "Forum Ta'aruf Padi Melati Muhammadiyah Bantul",
      shortHook: "Ta'aruf Matchmaking Web ('Syari'ah Mate')",
      problem: "Forum Ta'aruf Padi Melati still collects biodata and partner criteria via WhatsApp, forcing manual matching which is slow.",
      problemId: "Panitia masih menerima biodata via WhatsApp dan mencocokkan secara manual (lambat).",
      mainIdea: "Build the 'Syari'ah Mate' website (PHP + MySQL) using Cosine Similarity across 18 keywords to recommend compatible partners fast.",
      mainIdeaId: "Membuat web 'Syari'ah Mate' (PHP + MySQL) dengan Cosine Similarity (18 kata kunci) untuk rekomendasikan jodoh cepat.",
      method: "System Development (PHP + MySQL) + 4 text preprocessing steps + Cosine Similarity math + Black Box testing.",
      methodId: "Bangun Sistem (bukan eksperimen kuasi): 4 tahap pembersihan teks + Cosine Similarity + tes Black Box.",
      result: "Male A vs B1–B6: Female B2 scored highest at 90% (0.897085). Only Admin sees DATA COCOK; Black Box tests valid.",
      resultId: "Wanita B2 skor tertinggi 90% (0.897). Khusus Admin yang lihat halaman DATA COCOK; tes Black Box valid.",
      visuals: [
        {
          img: "assets/papers/art1_p1.jpg",
          label: "Page 1/8 — Title, Problem, Main Idea & Cosine Intro",
          callouts: [
            {
              num: 1, tag: "TITLE", color: "#dc2626",
              en: "Main topic: a matchmaking recommendation website for brides and grooms using Cosine Similarity.",
              id: "Ini Judul & Topik utama: sistem rekomendasi calon pasangan pengantin (ta'aruf) memakai algoritma Cosine Similarity.",
              say: "This article is about a matchmaking recommendation website for prospective brides and grooms using Cosine Similarity."
            },
            {
              num: 2, tag: "AUTHORS", color: "#b91c1c",
              en: "Written by Apriliya Kurnianti, Pascal Pahlevi, and Inayah Mufidah from UMY (2023).",
              id: "Ini daftar Penulisnya dari UMY tahun 2023.",
              say: "This paper was written by Apriliya Kurnianti and colleagues from UMY in 2023."
            },
            {
              num: 3, tag: "PROBLEM", color: "#ea580c",
              en: "Forum Ta'aruf Padi Melati still uses WhatsApp to share biodata and criteria manually.",
              id: "Ini bagian Problem (Masalah): pengurus masih pakai WhatsApp sehingga mencocokkan biodata manual itu lambat.",
              say: "Here is the problem. Forum Padi Melati still uses WhatsApp manually to share biodata and partner criteria."
            },
            {
              num: 4, tag: "MAIN IDEA", color: "#2563eb",
              en: "Main idea: build a website model so leaders calculate candidate matches via cosine proximity.",
              id: "Ini Ide Pokok (Main Idea): membuat website agar pengurus bisa mencocokkan kandidat otomatis memakai Cosine Similarity.",
              say: "This sentence shows the main idea. The goal is to build a website model so leaders can match candidates using cosine calculation."
            },
            {
              num: 5, tag: "METHOD", color: "#16a34a",
              en: "Core algorithm explanation: measures similarity between two keyword vectors.",
              id: "Ini penjelasan Metode Intinya: Cosine Similarity menghitung kemiripan dua teks kriteria sebagai dua vektor angka.",
              say: "This is the core algorithm explanation. They used Cosine Similarity to measure similarity between two text vectors."
            }
          ]
        },
        {
          img: "assets/papers/art1_p2.jpg",
          label: "Page 2/8 — Method Section & Editorial Note",
          callouts: [
            {
              num: 1, tag: "NOTE", color: "#d97706",
              en: "Text error: Section 1 wrongly writes '0 = similar', opposite of Section 2 below it.",
              id: "Catatan jeli (jika ditanya): di paragraf ini penulis sempat salah ketik '0 = similar', padahal yang benar mendekati 1 = mirip.",
              say: "Note here on page 2: Section 1 has a typo saying 0 means similar, which contradicts Section 2 below it."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "Section 2. Method: System development using mathematical cosine score from 0 to 1 (near 1 = more similar).",
              id: "Ini bagian '2. Method'! Bukan wawancara kualitatif atau eksperimen kelas, tapi hitungan matematis rentang 0–1 (makin dekat 1 = makin cocok).",
              say: "This is the Method section. It is a system development paper using Cosine Similarity scores from 0 to 1, where nearer to 1 means more similar."
            }
          ]
        },
        {
          img: "assets/papers/art1_p5.jpg",
          label: "Page 5/8 — Table 3 Result (90%) & PHP/MySQL",
          callouts: [
            {
              num: 1, tag: "RESULT", color: "#0891b2",
              en: "Table 3 proves Female B2 scored highest at 0.897085 (90%) against Male A (tables list 6 women B1–B6).",
              id: "Ini bukti Hasil Utama (Table 3): setelah menghitung 18 kata kunci Pria A vs 6 wanita, kandidat B2 paling cocok = 90% (0.897).",
              say: "Look at Table 3 here. After comparing 18 keywords, Female B2 got the highest similarity score of 90 percent."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "Section 3.2 Implementation: built in VS Code with PHP and MySQL.",
              id: "Ini teknologi pembuatannya: website dikoding di VS Code memakai bahasa PHP dan database MySQL.",
              say: "Section 3.2 explains how the website was built. They used VS Code, PHP, and a MySQL database."
            }
          ]
        },
        {
          img: "assets/papers/art1_p7.jpg",
          label: "Page 7/8 — Conclusion (Syari'ah Mate & Black Box) + Refs",
          callouts: [
            {
              num: 1, tag: "CONCLUSION", color: "#7c3aed",
              en: "Concludes 'Syari'ah Mate' helps ta'aruf accurately, DATA COCOK is Admin-only, and Black Box testing passed.",
              id: "Ini Kesimpulan (4. Conclusion): nama webnya Syari'ah Mate, hanya Admin yang melihat hasil cocok, dan fitur lulus uji Black Box.",
              say: "In Conclusion, the Syari'ah Mate website helps ta'aruf matching faster, keeps results Admin-only, and passed Black Box testing."
            },
            {
              num: 2, tag: "REFS", color: "#334155",
              en: "References list Indonesian studies on ta'aruf systems and Cosine Similarity.",
              id: "Ini bagian References (Daftar Pustaka): merujuk jurnal Indonesia sebelumnya tentang ta'aruf dan Cosine Similarity.",
              say: "Here is the References section citing earlier Indonesian research on ta'aruf and Cosine Similarity."
            }
          ]
        }
      ]
    },

    art2: {
      num: 2,
      pageNum: "Page 2",
      color: "#0e7490",
      theme: "cyan",
      title: "Applicability of a Single Depth Sensor in Real-Time 3D Virtual Dressing Room Using Kinect Sensor",
      authors: "Sasadara B. Adikari, Naleen C. Ganegoda, Ravinda G. N. Meegama, Indika L. Wanniarachchi (Sri Lanka, 2020)",
      place: "University of Sri Jayewardenepura, Sri Lanka",
      shortHook: "3D AR Virtual Dressing Room (1 Kinect V2)",
      problem: "Online stores only show 2D photos (cannot guarantee fit), and older 1-camera studies failed to measure 3D body perimeters.",
      problemId: "Toko online cuma tampilkan foto 2D, dan studi 1-kamera lama belum mengukur 5 keliling tubuh 3D.",
      mainIdea: "Use 1 Kinect V2 sensor + C# WPF + Unity3D to measure 25 joints & 5 3D perimeters, auto-pick XXS–XXL sizes, and try 3D clothes.",
      mainIdeaId: "Pakai 1 kamera Kinect V2 + C# WPF + Unity3D untuk ukur 25 sendi & 5 keliling 3D, pilih ukuran XXS–XXL, & simulasi baju 3D.",
      method: "System Engineering (C# WPF + Unity3D + Azure Face API + 3D Max) + Quantitative % Error test on 11 males.",
      methodId: "Rekayasa Sistem 3D AR + Uji Akurasi Kuantitatif (% selisih error Kinect vs pita meteran pada 11 pria).",
      result: "All average errors across 11 males stayed under 10% (2.86% shoulder to 8.22% knee). Baggy clothes, bad T-pose & black belts raise errors.",
      resultId: "Uji 11 pria: semua rata-rata error < 10% (2.86%–8.22%). Error membesar karena baju longgar, T-pose salah, & sabuk hitam.",
      visuals: [
        {
          img: "assets/papers/art2_p1.jpg",
          label: "Page 1/10 — Title, 2D Problem, 3D Idea & < 10% Result",
          callouts: [
            {
              num: 1, tag: "TITLE", color: "#dc2626",
              en: "Evaluates using a single Kinect depth sensor for a real-time 3D Virtual Dressing Room.",
              id: "Ini Judulnya: menguji kemampuan 1 sensor Kinect untuk ruang ganti baju virtual 3D secara real-time.",
              say: "Article 2 is about using a single Kinect depth sensor for a real-time 3D Virtual Dressing Room."
            },
            {
              num: 2, tag: "AUTHORS", color: "#b91c1c",
              en: "Researchers from University of Sri Jayewardenepura, Sri Lanka (2020).",
              id: "Ini Penulisnya dari Sri Lanka terbit tahun 2020.",
              say: "It was written by Sasadara B. Adikari and colleagues from Sri Lanka in 2020."
            },
            {
              num: 3, tag: "PROBLEM", color: "#ea580c",
              en: "Online clothes shopping only shows 2D images, so buyers cannot tell if clothes fit properly.",
              id: "Ini Problem (Masalah): belanja baju online cuma kasih foto 2D sehingga pembeli ragu ukurannya pas atau tidak.",
              say: "Here is the problem. Online shops only provide 2D images, so buyers cannot ensure a good fit."
            },
            {
              num: 4, tag: "MAIN IDEA", color: "#2563eb",
              en: "Main idea: 1 Kinect V2 measures 5 3D perimeters + Unity3D overlays 3D clothes with gender & gesture control.",
              id: "Ini Ide Pokok: memakai 1 Kinect V2 mengukur 5 keliling tubuh 3D lalu menempelkan baju 3D di Unity3D.",
              say: "This shows the main idea: one Kinect V2 measures 3D body perimeters and Unity3D overlays 3D clothes in real time."
            },
            {
              num: 5, tag: "RESULT", color: "#0891b2",
              en: "Abstract result summary: average measurement error stayed under 10%.",
              id: "Ini Ringkasan Hasil di Abstrak: rata-rata kesalahan ukur di bawah 10%.",
              say: "Here is the summary result: average measurement error is less than 10 percent."
            }
          ]
        },
        {
          img: "assets/papers/art2_p3.jpg",
          label: "Page 3/10 — C# WPF, 25 Joints & 5+5s T-Pose",
          callouts: [
            {
              num: 1, tag: "METHOD", color: "#16a34a",
              en: "Section 3 Implementation: C# WPF reads 25 skeleton joints to calculate shoulder, arm, and leg lengths.",
              id: "Ini bagian Method / Cara Kerja (3. Implementation): aplikasi C# WPF melacak 25 sendi tulang untuk hitung panjang tubuh.",
              say: "This is Section 3 Implementation. A C# WPF app tracks 25 skeleton joints to calculate linear body lengths."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "Scan step: hold a T-pose 5s facing the camera + 5s facing away to get 5 3D perimeters.",
              id: "Ini cara scan badannya: pengguna wajib T-pose 5 detik menghadap depan + 5 detik membelakangi sensor.",
              say: "Here it explains how the user stands: hold a T-pose for 5 seconds front and 5 seconds facing away."
            }
          ]
        },
        {
          img: "assets/papers/art2_p8.jpg",
          label: "Page 8/10 — Table 2 Accuracy (< 10%) & Baggy Error",
          callouts: [
            {
              num: 1, tag: "RESULT", color: "#0891b2",
              en: "Table 2 Quantitative Evaluation (11 males M1–M11 vs tape measure): all averages < 10% (2.86%–8.22%).",
              id: "Ini Tabel Evaluasi Kuantitatif (Table 2): tes pada 11 pria dibanding meteran pita. Lihat baris paling bawah: semua rata-rata error < 10%!",
              say: "Table 2 shows the quantitative accuracy test on 11 males against a tape measure. All average errors are below 10 percent, from 2.86 to 8.22 percent."
            },
            {
              num: 2, tag: "NOTE", color: "#d97706",
              en: "Error cause #1: wearing baggy or wrinkled clothes widens the scanned silhouette.",
              id: "Ini penyebab error pertama: baju terlalu longgar atau berkerut (baggy) bikin batas badan melebar.",
              say: "This paragraph explains the first error cause: wearing baggy or wrinkled clothes expands the detected body edge."
            }
          ]
        },
        {
          img: "assets/papers/art2_p9.jpg",
          label: "Page 9/10 — T-Pose/Black Belt Errors, Conclusions & Refs",
          callouts: [
            {
              num: 1, tag: "NOTE", color: "#d97706",
              en: "Error causes #2 & #3: improper T-pose & shiny black items (black belt) invisible to infrared.",
              id: "Ini penyebab error lain: posisi T-pose tidak rapi dan benda hitam mengilap (sabuk) tidak terbaca inframerah.",
              say: "Other errors happen from an improper T-pose or shiny black items like a black belt that infrared light cannot see."
            },
            {
              num: 2, tag: "CONCLUSION", color: "#7c3aed",
              en: "Section 5 Conclusions: single depth sensor works for 3D cloth simulation under 10% average error.",
              id: "Ini Kesimpulan (5. Conclusions): 1 sensor depth terbukti layak untuk simulasi baju 3D dengan error rata-rata < 10%.",
              say: "In Conclusions, the authors confirm a single depth sensor is applicable for 3D cloth simulation with under 10 percent error."
            },
            {
              num: 3, tag: "REFS", color: "#334155",
              en: "30 prior references on virtual fitting rooms and Kinect sensing.",
              id: "Ini Daftar Pustaka (30 rujukan) seputar virtual fitting room dan Kinect.",
              say: "The References section lists 30 prior works on virtual fitting rooms and Kinect sensing."
            }
          ]
        }
      ]
    },

    art5: {
      num: 5,
      pageNum: "Page 3",
      color: "#15803d",
      theme: "green",
      title: "Implementation of Computer-Assisted Instruction with Concrete-Pictorial-Abstract Approach for Elementary School Fraction",
      authors: "Arif Ahmad Fadlil, Dwijoko Purbohadi, Slamet Riyadi (UMY, 2023)",
      place: "SDN 1 Sukerejo, Boyolali (Grades 4–6)",
      shortHook: "Elementary Fraction App (CAI + CPA)",
      problem: "During pandemic online classes, surveys with grades 4–6 pupils & teachers at SDN 1 Sukerejo showed fractions were hardest without visuals.",
      problemId: "Survei saat pandemi di SDN 1 Sukerejo Boyolali membuktikan pecahan paling sulit tanpa media visual.",
      mainIdea: "Test a CAI fraction-learning app using Concrete-Pictorial-Abstract (CPA) and Paivio's Dual Coding Theory.",
      mainIdeaId: "Menguji aplikasi belajar pecahan (CAI) berbasis pendekatan CPA (benda nyata→gambar→angka) & teori Paivio.",
      method: "QUANTITATIVE QUASI-EXPERIMENTAL METHOD: 30 students without CAI vs 30 with CAI (df = 29), tested via SPSS t-test.",
      methodId: "METODE KUANTITATIF KUASI-EKSPERIMEN (satu-satunya di 5 artikel!): bandingkan 30 siswa tanpa app vs 30 pakai app di SPSS.",
      result: "Cronbach's Alpha = 0.870. Pre-test 76.33 vs 76.00; Post-test 85.67 vs 87.00 (CAI). Note: Table 2 Sig. = 0.103 (> 0.05).",
      resultId: "Alpha = 0.870; Pre-test ~76; Post-test 87.00 (CAI) vs 85.67 (tanpa CAI). Catatan data: Tabel 2 Sig. = 0.103 (> 0.05).",
      visuals: [
        {
          img: "assets/papers/art5_p1.jpg",
          label: "Page 1/5 — Title, SDN 1 Sukerejo Problem, Main Idea & Sample",
          callouts: [
            {
              num: 1, tag: "TITLE", color: "#dc2626",
              en: "Developing and testing a fraction-learning math app for elementary school.",
              id: "Ini Judulnya: pengembangan & pengujian aplikasi belajar matematika (materi pecahan SD).",
              say: "Article 5 is about developing and testing a fraction-learning mathematics application."
            },
            {
              num: 2, tag: "AUTHORS", color: "#b91c1c",
              en: "UMY authors (2023): Arif Ahmad Fadlil, Dwijoko Purbohadi, Slamet Riyadi.",
              id: "Ini Penulisnya dari UMY tahun 2023.",
              say: "It was written by Arif Ahmad Fadlil, Dwijoko Purbohadi, and Slamet Riyadi from UMY."
            },
            {
              num: 3, tag: "PROBLEM", color: "#ea580c",
              en: "Surveys at SDN 1 Sukerejo Boyolali showed students struggled most with fractions.",
              id: "Ini Masalah & Lokasi Uji: survei di SDN 1 Sukerejo Boyolali membuktikan siswa paling susah di bab pecahan.",
              say: "Here is the problem: surveys at SDN 1 Sukerejo Boyolali showed elementary students had the most trouble with fractions."
            },
            {
              num: 4, tag: "MAIN IDEA", color: "#2563eb",
              en: "Main idea: develop a CAI learning app to teach fractions visually.",
              id: "Ini Ide Pokok: membuat aplikasi media belajar komputer (CAI) untuk materi pecahan.",
              say: "The main idea is to develop a CAI media-based learning app to teach fractions."
            },
            {
              num: 5, tag: "RESULT", color: "#0891b2",
              en: "Pre-test & post-test across 30 students per group compared CAI vs traditional class.",
              id: "Ini Ringkasan Sampel & Hasil: tes 30 anak per kelompok menunjukkan CAI lebih membantu daripada cara tradisional.",
              say: "Pre-test and post-test scores from 30 students showed the app was easier than traditional methods."
            }
          ]
        },
        {
          img: "assets/papers/art5_p2.jpg",
          label: "Page 2/5 — Quantitative Quasi-Experimental Proof & CPA",
          callouts: [
            {
              num: 1, tag: "MAIN IDEA", color: "#2563eb",
              en: "Paivio Dual Coding Theory: combining visual and verbal inputs boosts learning.",
              id: "Ini dasar teorinya (Dual Coding Paivio): menggabungkan kata dan gambar membuat otak anak lebih paham.",
              say: "Based on Paivio's Dual Coding Theory, combining visual and verbal sensory inputs helps students learn better."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "EXPLICIT PROOF ON PAPER: 'quantitative quasi-experimental method' because real school students cannot be strictly controlled.",
              id: "INI BUKTI UTAMA METODE KUANTITATIF! Tertulis jelas 'quantitative quasi-experimental method' karena anak sekolah tidak bisa dikontrol penuh 100% seperti lab.",
              say: "Here in Section 2 Method, it explicitly states this is a quantitative quasi-experimental study because real school classes cannot be strictly controlled."
            },
            {
              num: 3, tag: "METHOD", color: "#16a34a",
              en: "CPA approach: Concrete (real items) -> Pictorial (images) -> Abstract (fraction notation).",
              id: "Ini pendekatan belajar CPA (3 tahap): benda nyata → gambar → angka pecahan.",
              say: "They also applied the Concrete-Pictorial-Abstract (CPA) approach across three learning phases."
            }
          ]
        },
        {
          img: "assets/papers/art5_p3.jpg",
          label: "Page 3/5 — SPSS Tables 1–3 (Alpha 0.870 & Sig. = .103)",
          callouts: [
            {
              num: 1, tag: "NOTE", color: "#d97706",
              en: "Table 2 SPSS paired t-test shows Sig. = .103 (> 0.05 = not statistically significant at 5%).",
              id: "Lihat ujung kanan Tabel 2: Sig. = .103 (> 0.05). Artinya secara statistik selisih post-test belum signifikan.",
              say: "Table 2 shows the paired sample t-test for post-test scores, where Sig. is 0.103 (above 0.05)."
            },
            {
              num: 2, tag: "NOTE", color: "#d97706",
              en: "Section 2.1 text lists p = 0.030, 0.083, 0.013, 0.055—different from Tables 1 & 2.",
              id: "Di subbab 2.1, angka p-value teks (0.030, 0.083, dll.) berbeda dengan angka di tabel SPSS di atasnya.",
              say: "Also notice Section 2.1 mentions p-values like 0.030 and 0.083, which differ from Tables 1 and 2."
            },
            {
              num: 3, tag: "RESULT", color: "#0891b2",
              en: "Table 3 Cronbach's Alpha = 0.870 (4 items), proving survey reliability.",
              id: "Ini Tabel 3 Uji Reliabilitas: Cronbach's Alpha = 0.870 (4 item pertanyaan), membuktikan kuesioner layak/reliabel.",
              say: "In Table 3, Cronbach's Alpha reached 0.870 across 4 items, confirming the test instrument is reliable."
            }
          ]
        },
        {
          img: "assets/papers/art5_p4.jpg",
          label: "Page 4/5 — Tables 4 & 5 Scores (76 -> 87) & Conclusion",
          callouts: [
            {
              num: 1, tag: "RESULT", color: "#0891b2",
              en: "Table 4 Pre-test baseline: 76.33 vs 76.00 (30 students per group).",
              id: "Ini Tabel 4 nilai awal (Pre-test): kedua kelompok mulai seimbang di 76.33 dan 76.00.",
              say: "Table 4 shows both 30-student groups started evenly in the pre-test around 76."
            },
            {
              num: 2, tag: "RESULT", color: "#0891b2",
              en: "Table 5 Post-test: 85.67 (without CAI) vs 87.00 (with CAI).",
              id: "Ini Tabel 5 nilai akhir (Post-test): kelompok aplikasi naik lebih tinggi ke 87.00 vs 85.67 tanpa aplikasi.",
              say: "Table 5 shows post-test averages rose to 87.00 with the CAI app versus 85.67 without it."
            },
            {
              num: 3, tag: "CONCLUSION", color: "#7c3aed",
              en: "Conclusion: authors report a 2% advantage for fraction learning using CAI.",
              id: "Ini Kesimpulan (4. Conclusion): penulis menyebut siswa pengguna CAI unggul 2% dalam belajar pecahan.",
              say: "In Conclusion, the authors state CAI media gave a 2 percent advantage for learning fractions."
            },
            {
              num: 4, tag: "REFS", color: "#334155",
              en: "References include Paivio (1971) and quantitative research books.",
              id: "Ini Daftar Pustaka (merujuk teori Paivio dan metode kuantitatif).",
              say: "The References cite Paivio's dual coding book and quantitative research methods."
            }
          ]
        }
      ]
    },

    art7: {
      num: 7,
      pageNum: "Page 4",
      color: "#6d28d9",
      theme: "purple",
      title: "Development of Desktop-Based Employee Payroll: A Case Study on PT. Bio Pilar Utama",
      authors: "Bayu Dwiki Alfia, Asroni, Slamet Riyadi, Mosiur Rahaman (UMY & Asia Univ., 2023)",
      place: "PT. Bio Pilar Utama (Wastewater Treatment Supplier)",
      shortHook: "Offline Desktop Payroll App (VB + SQL Server)",
      problem: "Using books & Excel caused 4 problems: formula errors, file size limits, incomplete employee data, and tough PPh 21 tax math.",
      problemId: "Catat di buku & hitung di Excel memicu 4 masalah: salah rumus, batas file, data belum lengkap, & susah hitung PPh 21.",
      mainIdea: "Design and build an offline desktop payroll system with Visual Basic + SQL Server matching PT. Bio Pilar Utama's SOP.",
      mainIdeaId: "Merancang & membangun aplikasi gaji desktop offline pakai Visual Basic + SQL Server sesuai SOP PT. Bio Pilar Utama.",
      method: "Case Study & System Development (non-statistical) modeled with 3 Use Case actors & 7 Class Diagram tables.",
      methodId: "Studi Kasus & Bangun Sistem (non-statistik) pakai desain UML: 3 aktor Use Case & 7 tabel database SQL Server.",
      result: "Automates PPh 21 income tax math, keeps employee data complete, and prints pay slips & monthly reports (UI screenshots shown).",
      resultId: "Hitung pajak PPh 21 otomatis, simpan data lengkap, & cetak slip gaji serta laporan bulanan (tampilkan screenshot layar).",
      visuals: [
        {
          img: "assets/papers/art7_p1.jpg",
          label: "Page 1/6 — Title, Book/Excel Problems & SOP Goal",
          callouts: [
            {
              num: 1, tag: "TITLE", color: "#dc2626",
              en: "Desktop employee payroll information system case study at PT. Bio Pilar Utama.",
              id: "Ini Judulnya: sistem penggajian karyawan berbasis desktop di PT. Bio Pilar Utama.",
              say: "Article 7 is a case study on building a desktop employee payroll system for PT. Bio Pilar Utama."
            },
            {
              num: 2, tag: "AUTHORS", color: "#b91c1c",
              en: "Written by Bayu Dwiki Alfia et al. (UMY Indonesia & Asia University Taiwan, 2023).",
              id: "Ini Penulisnya dari UMY Indonesia & Asia University Taiwan (2023).",
              say: "It was written by Bayu Dwiki Alfia and colleagues from UMY and Asia University Taiwan."
            },
            {
              num: 3, tag: "PROBLEM", color: "#ea580c",
              en: "Abstract problem: frequent employee data mistakes and delayed payroll reports.",
              id: "Ini Problem di Abstrak: admin & keuangan sering salah input data gaji & laporan telat.",
              say: "The problem here is frequent data entry errors and late payroll reports."
            },
            {
              num: 4, tag: "MAIN IDEA", color: "#2563eb",
              en: "Main idea: build an app matching SOP to compute pay, save data, and generate reports.",
              id: "Ini Ide Pokok: bikin aplikasi penggajian sesuai SOP perusahaan untuk hitung gaji & cetak laporan.",
              say: "The main idea is to build a customized payroll app following company SOP to automate salary calculation and reports."
            },
            {
              num: 5, tag: "PROBLEM", color: "#ea580c",
              en: "Old workflow: employee data kept in paper books and salaries calculated manually in Excel.",
              id: "Ini Kondisi Lama di Intro: data masih di buku tulis dan perhitungan pakai Microsoft Excel.",
              say: "Here in the Introduction, it explains records were stored in books and salaries were computed manually in Microsoft Excel."
            }
          ]
        },
        {
          img: "assets/papers/art7_p2.jpg",
          label: "Page 2/6 — Section 2 Method (4 Excel Issues) & UML Use Case",
          callouts: [
            {
              num: 1, tag: "METHOD", color: "#16a34a",
              en: "Section 2. Method (non-statistical case study): lists 4 Excel issues—formulas, file limits, missing data, income tax.",
              id: "Ini bagian '2. Method'! Sifatnya studi kasus bangun sistem (bukan statistik). Merinci 4 kendala Excel termasuk PPh 21.",
              say: "This is the Method section. It is a non-statistical case study listing four Excel problems: formula errors, file size limits, incomplete data, and income tax."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "Figure 1 Use Case Diagram (3 actors: Admin, Administration, Finance admin) built in VB + SQL Server.",
              id: "Ini desain Use Case UML-nya: membagi akses untuk 3 aktor memakai Visual Basic dan SQL Server.",
              say: "Figure 1 shows the Use Case diagram with 3 actors designed for Visual Basic and SQL Server."
            }
          ]
        },
        {
          img: "assets/papers/art7_p6.jpg",
          label: "Page 6/6 — Auto Tax Conclusion & References",
          callouts: [
            {
              num: 1, tag: "CONCLUSION", color: "#7c3aed",
              en: "Conclusion: removes manual income tax math and keeps complete employee records (pages 3–5 show UI screenshots).",
              id: "Ini Kesimpulan (lanjutan dari bawah hal. 5): menghapus hitung pajak manual & data karyawan jadi lengkap.",
              say: "In conclusion, the desktop system eliminates manual income tax calculation and stores full employee records."
            },
            {
              num: 2, tag: "REFS", color: "#334155",
              en: "References cite 6 Indonesian textbooks on Information Systems, SQL Server 2014, & UML.",
              id: "Ini Daftar Pustaka (6 buku sistem informasi, SQL Server, dan UML).",
              say: "The References section lists six textbooks on information systems, SQL Server 2014, and UML."
            }
          ]
        }
      ]
    },

    art9: {
      num: 9,
      pageNum: "Page 5",
      color: "#c2410c",
      theme: "orange",
      title: "Laravel Framework-Based Information System of Information Technology Department, UMY",
      authors: "Musyary, Aprilia Kurniati, Cahya Damarjati (UMY, 2023)",
      place: "Information Technology Department, UMY",
      shortHook: "UMY IT Department Web (Laravel MVC)",
      problem: "WhatsApp & Telegram had 2 problems: excessive message stacking (posts buried under chats) and absence of recipient filtering.",
      problemId: "WA & Telegram bikin pengumuman ketumpuk chat lain (excessive stacking) & tidak ada filter penerima.",
      mainIdea: "Build a department announcement website using PHP Laravel (MVC) and MySQL so Admins target dosen, staff, or students cleanly.",
      mainIdeaId: "Buat web pengumuman Prodi TI UMY memakai Laravel (MVC) & MySQL agar Admin bisa menyaring penerima dengan rapi.",
      method: "7-stage SDLC Prototyping model + Laravel MVC + 12-table MySQL ('info_proditi') + 22 functional tests.",
      methodId: "SDLC Prototyping (7 tahap) + Laravel MVC + MySQL 12 tabel (info_proditi) + 22 skenario uji fitur.",
      result: "Table 1 tested 22 Admin functional workflows (login, CRUD, search, download, add recipient) — all 22 scored 'Succeed' (100%).",
      resultId: "Tabel 1 menguji 22 skenario fitur Admin dan semuanya (22/22) berstatus 'Succeed' (100% berhasil).",
      visuals: [
        {
          img: "assets/papers/art9_p1.jpg",
          label: "Page 1/10 — Title, Stacking/Filtering Problems & Laravel Idea",
          callouts: [
            {
              num: 1, tag: "TITLE", color: "#dc2626",
              en: "Laravel framework web information system for UMY's Information Technology Department.",
              id: "Ini Judulnya: website sistem informasi Prodi TI UMY memakai framework Laravel.",
              say: "Article 9 is about a Laravel-based web information system for UMY's Information Technology Department."
            },
            {
              num: 2, tag: "AUTHORS", color: "#b91c1c",
              en: "Musyary, Aprilia Kurniati, and Cahya Damarjati from UMY (2023).",
              id: "Ini Penulisnya dari UMY tahun 2023.",
              say: "It was written by Musyary, Aprilia Kurniati, and Cahya Damarjati from UMY."
            },
            {
              num: 3, tag: "PROBLEM", color: "#ea580c",
              en: "Problem #1: announcements via WhatsApp & Telegram suffer from excessive stacking under chats.",
              id: "Ini Masalah #1: pengumuman lewat WhatsApp & Telegram tertimbun pesan lain (excessive stacking).",
              say: "The first problem is that messages via WhatsApp and Telegram get buried due to excessive stacking."
            },
            {
              num: 4, tag: "MAIN IDEA", color: "#2563eb",
              en: "Main idea: build a PHP Laravel web system + MySQL database to replace messy chat posts.",
              id: "Ini Ide Pokok: membangun sistem web PHP framework Laravel dan database MySQL.",
              say: "The main idea is to build a PHP Laravel web information system backed by a MySQL database."
            },
            {
              num: 5, tag: "PROBLEM", color: "#ea580c",
              en: "Problem #2: absence of recipient filtering sends department news to unintended people.",
              id: "Ini Masalah #2: tidak ada penyaring penerima (absence of filtering), jadi semua orang ikut dapat info yang bukan untuknya.",
              say: "The second problem is the absence of recipient filtering, sending posts to unintended people."
            }
          ]
        },
        {
          img: "assets/papers/art9_p3.jpg",
          label: "Page 3/10 — 7-Stage SDLC Prototyping & Admin Use Case",
          callouts: [
            {
              num: 1, tag: "METHOD", color: "#16a34a",
              en: "Section 2. Method: 7-stage SDLC Prototyping model (Fig. 1) using XAMPP, VS Code, MySQL, HeidiSQL.",
              id: "Ini bagian '2. Method'! Bukan kuanti statistik, melainkan SDLC model Prototyping (7 tahapan di Gambar 1).",
              say: "This is Section 2 Method. Instead of statistical testing, they used the 7-stage SDLC Prototyping model."
            },
            {
              num: 2, tag: "METHOD", color: "#16a34a",
              en: "Use Case (Section 3): 1 Admin actor manages posts & filters targets (lecturers, staff, students).",
              id: "Ini peran user di Use Case: hanya ada 1 aktor yaitu Admin prodi yang kelola semua pengumuman.",
              say: "In Section 3 Use Case, one Admin actor has full access to publish and filter announcements."
            }
          ]
        },
        {
          img: "assets/papers/art9_p10.jpg",
          label: "Page 10/10 — 22/22 'Succeed' Results, Conclusion & Refs",
          callouts: [
            {
              num: 1, tag: "RESULT", color: "#0891b2",
              en: "End of Table 1 (pp. 6–10): all 22 Admin functional test cases succeeded (Succeed = 100%).",
              id: "Ini ujung Tabel 1 Functional Test Results: total ada 22 skenario uji tombol Admin, semuanya berstatus Succeed!",
              say: "Look at Table 1 here: all 22 out of 22 functional test scenarios for the admin succeeded."
            },
            {
              num: 2, tag: "CONCLUSION", color: "#7c3aed",
              en: "Conclusion: web application is functional and meets UMY IT Dept info management needs.",
              id: "Ini Kesimpulan (4. Conclusion): aplikasi web Laravel berfungsi 100% sesuai kebutuhan pengelolaan info Prodi TI.",
              say: "In Conclusion, the Laravel web application works functionally and meets UMY IT Department's needs."
            },
            {
              num: 3, tag: "REFS", color: "#334155",
              en: "9 sources on web information systems, PHP, MySQL, and Laravel.",
              id: "Ini Daftar Pustaka (9 rujukan soal PHP, MySQL, dan Laravel).",
              say: "The References section lists nine sources on web systems, PHP, MySQL, and Laravel."
            }
          ]
        }
      ]
    }
  },

  // 95 EXAM-HIGH-PROBABILITY MULTIPLE-CHOICE QUESTIONS (10 Methods + 17 per Article, incl. 25 real PDF images)
  quizzes: {
    meth: [
      {
        q: "What is the clearest difference between Quantitative and Qualitative research?",
        opts: [
          "Quantitative uses interviews only; Qualitative uses SPSS formulas",
          "Quantitative uses numbers and statistics; Qualitative uses words, interviews, and observations",
          "Quantitative has no participants; Qualitative needs 1,000 people",
          "Both methods are identical"
        ],
        ans: 1,
        right: "Quantitative = measurable numbers & statistics (test scores, % errors). Qualitative = non-numeric words, interviews, observations, or rules.",
        wrong: ["Swapped! Interviews are qualitative; SPSS is quantitative.", "", "Quantitative uses samples (like 30 vs 30 pupils).", "They use completely different data types."],
        indoTip: "Kuantitatif = angka & statistik. Kualitatif = cerita, wawancara, observasi."
      },
      {
        q: "If the examiner points to '2. Method' in Article 5, WHY is it called 'Quasi-Experimental'?",
        opts: [
          "Because it compares two real school classes where students cannot be 100% controlled like in a science lab",
          "Because there are no pre-tests or post-tests",
          "Because only 1 student was tested",
          "Because it measures body angles with Kinect"
        ],
        ans: 0,
        right: "Real classroom students cannot be locked or randomized like lab objects, so comparing two school groups is called a quasi-experiment.",
        wrong: ["", "Article 5 runs both pre-tests and post-tests.", "It tests 30 vs 30 students.", "Kinect is Article 2."],
        indoTip: "Kuasi (semu) = adu 2 kelas di sekolah asli yang siswanya tak bisa dikontrol kaku seperti lab."
      },
      {
        q: "Which ONE of the 5 articles explicitly uses a Quantitative Quasi-Experimental method?",
        opts: ["Articles 1 and 7", "Article 9 only", "Article 5 only", "Article 2 only"],
        ans: 2,
        right: "Only Article 5 explicitly writes 'quantitative quasi-experimental method' with SPSS t-tests in Section 2.",
        wrong: ["Articles 1 and 7 build software (System Development).", "Article 9 uses 7-stage SDLC Prototyping.", "", "Article 2 checks 3D sensor error %, not two classroom groups."],
        indoTip: "Hanya Artikel 5 yang tertulis jelas memakai kuasi-eksperimen kuantitatif."
      },
      {
        q: "Which articles mainly focus on System Development (building software) rather than classroom experiments?",
        opts: ["Articles 1, 7, and 9", "Only Article 5", "Only Article 2", "None of them"],
        ans: 0,
        right: "Articles 1 (PHP ta'aruf site), 7 (VB desktop payroll), and 9 (Laravel campus site) focus on designing and building apps.",
        wrong: ["", "Article 5 runs a school experiment.", "Article 2 builds 3D AR too, while 1, 7, 9 are pure info systems.", "Most papers in this set build software!"],
        indoTip: "Artikel 1, 7, dan 9 fokus utamanya membangun aplikasi/website."
      },
      {
        q: "How should you explain 'Black Box testing' (Articles 1 & 9) if Mr. Harris asks?",
        opts: [
          "'It tests buttons, inputs, and outputs as a user without opening the source code.'",
          "'It puts hardware inside a black cardboard box.'",
          "'It computes Cronbach's Alpha in SPSS.'",
          "'It scans black leather belts with infrared light.'"
        ],
        ans: 0,
        right: "Black Box testing verifies features (login, save, search) work from the outside user view without reading the code.",
        wrong: ["", "Literal trap—not a physical box!", "Alpha is Article 5.", "IR belts are Article 2."],
        indoTip: "Black Box = tes tombol/fitur dari luar tanpa membongkar kode program."
      },
      {
        q: "Where do qualitative activities appear across Articles 1, 5, and 7?",
        opts: [
          "Early meetings, interviews, or SOP observation to discover the problem before building or testing",
          "Cosine Similarity math across 18 keywords",
          "SPSS Sig. = 0.103",
          "Measuring shoulder length in inches"
        ],
        ans: 0,
        right: "Meeting forum leaders (Art. 1), interviewing teachers/pupils (Art. 5), or reading SOPs (Art. 7) are early qualitative fact-finding.",
        wrong: ["", "Vector math is numerical.", "SPSS is quantitative.", "Inches are numeric measurements."],
        indoTip: "Unsur kualitatif muncul di tahap awal (wawancara/observasi masalah)."
      },
      {
        q: "If the screen highlights Section 'Abstract / Introduction', what TWO parts usually sit right next to each other there?",
        opts: [
          "The Problem (what went wrong before) and the Main Idea / Goal (what the authors built to fix it)",
          "Only the References list",
          "Only SPSS Reliability Table 3",
          "Only the author's home address"
        ],
        ans: 0,
        right: "In all 5 papers, the Abstract and Introduction introduce the current Problem first, then state the Main Idea / Goal of the proposed app.",
        wrong: ["", "References sit at the very last page.", "SPSS tables sit in Results (Section 3).", "Addresses sit under author names only."],
        indoTip: "Di Abstrak/Intro hampir selalu bersebelahan: Masalah dulu lalu Ide Pokok!"
      },
      {
        q: "How do you explain a 'Quantitative' section when shown numbers on the screen?",
        opts: [
          "'This is quantitative data because it proves results with measurable numbers/tables (scores or % error), not just opinions.'",
          "'This is qualitative because it uses numbers.'",
          "'This is only a diagram with no numbers.'",
          "'This is the bibliography list.'"
        ],
        ans: 0,
        right: "Point straight to the table numbers (like 90%, <10% error, or 87.00 vs 85.67) and state it uses measurable numbers.",
        wrong: ["", "Qualitative uses words/interviews, NOT numbers.", "Tables contain numbers, not diagrams alone.", "References list sources, not results."],
        indoTip: "Kalau menunjuk tabel angka/skor, jelaskan ini data terukur (kuantitatif), bukan sekadar opini."
      },
      {
        q: "Group 4 Topic (Fact vs. Opinion): which statement is a verifiable FACT?",
        opts: [
          "Direct teaching is 'excessively dull'",
          "Manual WhatsApp matching feels stressful",
          "Every staff member loves Article 7's app",
          "Female candidate B2 scored 0.897085 (90%) in Table 3 of Article 1"
        ],
        ans: 3,
        right: "90% (0.897085) sits right inside Table 3 of Article 1 as verified data.",
        wrong: ["'Dull' is subjective opinion.", "'Feels stressful' is unmeasured.", "No staff survey exists in Art. 7.", ""],
        indoTip: "Fakta = ada angka atau data nyata di tabel/diagram artikel."
      },
      {
        q: "Which statement is an AUTHOR OPINION rather than a verified fact?",
        opts: [
          "Table 2 of Article 5 shows Sig. = 0.103",
          "All 22 Admin test cases in Article 9 passed ('Succeed')",
          "Article 9 solved students' info problems even though no students were surveyed",
          "Article 7's Class Diagram has 7 tables"
        ],
        ans: 2,
        right: "Table 1 only tested Admin buttons; claiming students are helped without a student survey is an author opinion.",
        wrong: ["Fact in Table 2.", "Fact in Table 1.", "", "Fact in UML Class Diagram."],
        indoTip: "Klaim mahasiswa terbantu tanpa menyurvei mahasiswa = Opini penulis."
      }
    ],

    art1: [
      {
        q: "How should you explain what Article 1 is about in one clear sentence?",
        opts: [
          "'Article 1 builds an offline desktop salary program for a factory.'",
          "'Article 1 builds Syari'ah Mate, a ta'aruf matchmaking website using Cosine Similarity.'",
          "'Article 1 tests a 3D Kinect virtual clothes mirror.'",
          "'Article 1 tests a fraction learning game for kids.'"
        ],
        ans: 1,
        right: "Direct, accurate, simple: Article 1 builds the Syari'ah Mate website for ta'aruf matchmaking.",
        wrong: ["Article 7.", "", "Article 2.", "Article 5."],
        indoTip: "Cara jawab simpel: 'Article 1 builds Syari'ah Mate, a ta'aruf matchmaking website...'"
      },
      {
        q: "What specific problem existed at Forum Ta'aruf Padi Melati before Syari'ah Mate?",
        opts: [
          "Their Laravel server crashed every week",
          "Applicants sent biodata via WhatsApp, forcing committee leaders to match candidates manually and slowly",
          "Excel exceeded its file size limit",
          "Black leather belts blocked infrared sensors"
        ],
        ans: 1,
        right: "Biodata and criteria arrived via WhatsApp, so matching partners by hand was slow and hard for leaders.",
        wrong: ["Article 9.", "", "Article 7.", "Article 2."],
        indoTip: "Masalah: biodata dikirim lewat WhatsApp lalu dicocokkan manual oleh pengurus."
      },
      {
        q: "What is the Main Idea of Article 1?",
        opts: [
          "Compare two elementary school math classes",
          "Create a PHP and MySQL website model that calculates partner compatibility automatically with Cosine Similarity",
          "Measure 25 human skeleton joints in Unity3D",
          "Print factory pay slips and calculate PPh 21 tax"
        ],
        ans: 1,
        right: "The goal is building a web model using Cosine Similarity so admins match candidates fast.",
        wrong: ["Article 5.", "", "Article 2.", "Article 7."],
        indoTip: "Ide pokok: bikin model web (PHP+MySQL) untuk hitung kecocokan otomatis pakai Cosine."
      },
      {
        q: "If the screen shows '2. Method' in Article 1, how should you explain what kind of study it is?",
        opts: [
          "'It is a system development paper using Cosine Similarity math (scores 0 to 1), not a classroom quasi-experiment.'",
          "'It is a quantitative quasi-experiment on 30 school pupils.'",
          "'It is purely qualitative interviews with zero math.'",
          "'It uses 7-stage SDLC Prototyping with Laravel.'"
        ],
        ans: 0,
        right: "It builds a PHP web app using mathematical text similarity (0 to 1, nearer 1 = closer match).",
        wrong: ["", "Article 5.", "It computes exact cosine formulas (math/system dev).", "Article 9."],
        indoTip: "Ini studi bangun sistem + hitungan matematis Cosine (0–1), bukan kuasi-eksperimen."
      },
      {
        q: "Which 4 text preprocessing steps clean partner criteria before calculating Cosine Similarity?",
        opts: [
          "Case folding, Tokenizing/Parsing, Stop word removal, and Stemming",
          "Login, CRUD, Search, and Print Slip",
          "Concrete, Pictorial, Abstract, and Pre-test",
          "T-pose front, T-pose back, Face API, and Hand-swipe"
        ],
        ans: 0,
        right: "The 4 exact text cleaning steps are Case folding -> Tokenizing/Parsing -> Stop word removal -> Stemming.",
        wrong: ["", "Article 7.", "Article 5.", "Article 2."],
        indoTip: "4 preprocessing: huruf kecil, pecah kata, buang kata sambung, kata dasar."
      },
      {
        q: "How many keywords were compared in Table 2, and what tech stack powers the site?",
        opts: ["5 keywords; Visual Basic + SQL Server", "18 keywords; PHP + MySQL", "22 keywords; Laravel MVC", "25 joints; Unity3D"],
        ans: 1,
        right: "Table 2 compares 18 keywords using a PHP website built in VS Code with a MySQL database.",
        wrong: ["Article 7.", "", "Article 9.", "Article 2."],
        indoTip: "Memakai 18 kata kunci pada PHP + MySQL."
      },
      {
        q: "Look at Table 3 on Page 5: when matching Male A against Females B1–B6, who got the highest score?",
        opts: ["Female B6 at 64%", "Female B1 at 89%", "Female B2 at 90% (0.897085)", "Female B3 at 80%"],
        ans: 2,
        right: "Female B2 topped Table 3 at 0.897085 (90%), ahead of B1 (89%) and B3 (80%).",
        wrong: ["B6 was lowest (64%).", "B1 came second (89%).", "", "B3 came third (80%)."],
        indoTip: "Tabel 3 membuktikan Wanita B2 skor tertinggi = 90% (0.897085)."
      },
      {
        q: "Who is allowed to view the 'DATA COCOK' matching page in Figure 3, and why?",
        opts: [
          "Every internet visitor",
          "Only the Admin, so ta'aruf rules are kept—candidates register while the Admin views matches and contacts them",
          "Only university lecturers",
          "Nobody can log in"
        ],
        ans: 1,
        right: "To respect Islamic ta'aruf rules, applicants only register while only the Admin accesses DATA COCOK.",
        wrong: ["Public view breaks ta'aruf rules.", "", "Not a university site.", "Admin logs in and manages matches."],
        indoTip: "Khusus Admin yang boleh melihat halaman DATA COCOK sesuai aturan ta'aruf."
      },
      {
        q: "How does Conclusion confirm the website features actually work?",
        opts: ["SPSS t-test (p=0.103)", "Tape measure on 11 males", "Black Box functional testing returned valid results", "No test was run"],
        ans: 2,
        right: "Section 4 states the website passed Black Box functional testing with valid results.",
        wrong: ["Article 5.", "Article 2.", "", "Article 7 lacked test tables—Article 1 used Black Box."],
        indoTip: "Di Kesimpulan tertulis aplikasi lulus uji fungsional Black Box."
      },
      {
        q: "If asked for an editorial mistake in Article 1, what contradiction sits on Page 2 vs Section 2?",
        opts: [
          "Page 2 wrongly says '0 = similar', while Section 2 states values nearer 1 mean more similar",
          "Table 2 Sig. = 0.103",
          "Figure 5 says 'Database details'",
          "Kinect cannot see black belts"
        ],
        ans: 0,
        right: "Section 1 flips 0 and 1 ('0 = similar'), contradicting Section 2 ('nearer to one').",
        wrong: ["", "Article 5.", "Article 9.", "Article 2."],
        indoTip: "Typo hal. 2 kebalik nulis '0 = similar', padahal yang benar dekat 1 = mirip."
      },
      {
        q: "What number inconsistency appears in the text right under Table 3 of Article 1?",
        opts: [
          "It writes 'five women' / 'Fifth woman' even though Tables 1–3 list 6 candidates (B1–B6)",
          "It lists 12 MySQL tables",
          "It writes 30 students",
          "It writes 11 males"
        ],
        ans: 0,
        right: "The paragraph mentions 5 women even though B1, B2, B3, B4, B5, B6 are clearly 6 female candidates.",
        wrong: ["", "Article 9.", "Article 5.", "Article 2."],
        indoTip: "Teks bilang 5 wanita padahal di Tabel 1–3 jelas ada 6 kandidat (B1–B6)."
      },
      {
        q: "Which item in Article 1 is a FACT rather than an author OPINION?",
        opts: [
          "Manual WhatsApp matching is terribly exhausting",
          "Female B2 achieved a Cosine Similarity score of 0.897085 (90%) in Table 3",
          "The green design looks super pretty",
          "Forum leaders must prefer this site"
        ],
        ans: 1,
        right: "0.897085 (90%) is directly verified in Table 3 (Fact).",
        wrong: ["Subjective feeling.", "", "Subjective opinion.", "Subjective claim."],
        indoTip: "Skor 90% di Tabel 3 adalah Fakta terukur."
      },
      {
        img: "assets/papers/quiz/q_art1_1.jpg",
        q: "Look at this real Abstract from Article 1: what do Box [A] and Box [B] represent?",
        opts: [
          "Box [A] is the Problem (manual WhatsApp bios & matching); Box [B] is the Main Idea / Goal (site model using cosine proximity)",
          "Box [A] is Conclusion; Box [B] is References",
          "Box [A] is Method test results; Box [B] is Black Box validation",
          "Box [A] is Quantitative SPSS; Box [B] is T-pose scan"
        ],
        ans: 0,
        right: "Say it: 'Box [A] shows the WhatsApp problem, and Box [B] states the main goal to build a Cosine Similarity matching website.'",
        wrong: ["", "Abstract opens the paper; Conclusion & References sit on Page 7.", "Results sit on Pages 5–7, not Abstract.", "SPSS is Art. 5; T-pose is Art. 2."],
        indoTip: "Kotak [A] = Masalah (masih pakai WhatsApp manual), Kotak [B] = Ide Pokok/Tujuan (desain website model Cosine Similarity)."
      },
      {
        img: "assets/papers/quiz/q_art1_2.jpg",
        q: "Look closely at Page 2 (Box [A] vs Box [B]): what should you explain if the examiner points here?",
        opts: [
          "Box [A] contradicts Box [B] ('2. Method') because Box [A] wrongly flips '0 = similar, 1 = not similar', whereas Box [B] correctly says nearer 1 = more comparable",
          "Both Box [A] and Box [B] test elementary students with SPSS",
          "Box [A] shows 22 Black Box test scenarios",
          "Box [A] lists 7 SQL Server database tables"
        ],
        ans: 0,
        right: "Say it: 'This section defines Cosine Similarity from 0 to 1, and there is a small contradiction: Box [A] flips 0 as similar while 2. Method in Box [B] rightly says nearer to 1 means closer match.'",
        wrong: ["", "SPSS is Art. 5.", "22 scenarios belong to Art. 9.", "7 tables belong to Art. 7."],
        indoTip: "Kotak [A] terbalik nulis 0 = mirip, bertentangan dengan Kotak [B] (2. Method) yang benar: mendekati 1 = lebih mirip."
      },
      {
        img: "assets/papers/quiz/q_art1_3.jpg",
        q: "Pointing at [ ? ] on Page 5: what proof sits inside this box, and what subtle count error is printed right under it?",
        opts: [
          "Table 3 proves Male A's top match is Female B2 at 0.897085 (90%), while the paragraph wrongly says 'five women' despite listing 6 candidates (B1–B6)",
          "Table 3 proves control vs experimental post-test p = .103",
          "Table 3 proves Kinect error is 8.22%",
          "Table 3 lists all References in Indonesian"
        ],
        ans: 0,
        right: "Say it: 'Table 3 proves Female B2 gets the highest match score of 90% (0.897085), even though the text calls them five women instead of six.'",
        wrong: ["", "Sig. = .103 belongs to Art. 5.", "8.22% is Art. 2.", "References are on Page 7."],
        indoTip: "Tabel 3 membuktikan B2 skor tertinggi 90% (0.897085), plus teks salah tulis 'five women' padahal B1–B6 ada 6."
      },
      {
        img: "assets/papers/quiz/q_art1_4.jpg",
        q: "Look at this real screen screenshot (Figure 3) from Article 1: who can access this DATA COCOK view and why?",
        opts: [
          "Only the Admin can view DATA COCOK; participants can only register so Islamic ta'aruf rules are protected",
          "Every unregistered visitor can browse candidate photos freely",
          "Only PT. Bio Pilar Utama finance officers can print it",
          "Only elementary school teachers can view it"
        ],
        ans: 0,
        right: "Say it: 'This Data Matching page is Admin-only. Candidates only register, and then the Admin contacts matched pairs to follow Islamic ta'aruf rules.'",
        wrong: ["", "Text explicitly states visible to admins only.", "Article 7 is PT. Bio Pilar Utama.", "Article 5 is elementary math."],
        indoTip: "Halaman DATA COCOK hanya boleh dibuka Admin agar peserta tidak melihat bebas (sesuai konsep ta'aruf)."
      },
      {
        img: "assets/papers/quiz/q_art1_5.jpg",
        q: "On Page 7 (Box [A] vs Box [B]): if asked what Box [A] (4. Conclusion) says verified the website, what test name must you answer?",
        opts: [
          "Black Box functional testing returned valid results for Syari'ah Mate (while Box [B] lists the 5 References)",
          "Paired-sample t-test in SPSS",
          "Measuring tape across 11 male users",
          "7-stage SDLC Prototyping only without testing"
        ],
        ans: 0,
        right: "Say it: 'Box [A] is Section 4 Conclusion, confirming Syari'ah Mate passed Black Box functional testing with valid results; Box [B] is the References section.'",
        wrong: ["", "SPSS is Art. 5.", "Tape measure is Art. 2.", "Article 1 Conclusion explicitly names Black Box testing."],
        indoTip: "Kotak [A] adalah Kesimpulan yang menegaskan uji fungsional Black Box valid; Kotak [B] adalah daftar Referensi."
      }
    ],

    art2: [
      {
        q: "How should you introduce Article 2 in simple English if it appears on screen?",
        opts: [
          "'Article 2 builds a Laravel web portal for announcements.'",
          "'Article 2 builds a real-time 3D Virtual Dressing Room using a single Kinect V2 depth sensor.'",
          "'Article 2 builds an offline payroll system for a factory.'",
          "'Article 2 tests a fraction math game in elementary school.'"
        ],
        ans: 1,
        right: "Article 2 proves 1 Microsoft Kinect V2 sensor can power a real-time 3D AR Virtual Dressing Room.",
        wrong: ["Article 9.", "", "Article 7.", "Article 5."],
        indoTip: "Artikel 2 = Ruang Ganti Virtual 3D AR memakai 1 sensor Kinect V2."
      },
      {
        q: "What TWO gaps (problem + research gap) does Article 2 solve?",
        opts: [
          "Online stores only show 2D images, and prior 1-camera studies did not measure 5 3D body perimeters",
          "WhatsApp matchmaking was manual",
          "Elementary students struggled with fractions",
          "Telegram chats buried announcements"
        ],
        ans: 0,
        right: "2D product pictures don't guarantee fit, and earlier 1-sensor papers missed 5 3D perimeters (chest, waist, hip, thigh, knee).",
        wrong: ["", "Article 1.", "Article 5.", "Article 9."],
        indoTip: "Toko online cuma foto 2D, & studi 1-kamera lama tak ukur keliling tubuh 3D."
      },
      {
        q: "What is the Main Idea of Article 2?",
        opts: [
          "Use 1 Kinect V2 camera to scan body lengths & 5 3D perimeters, recommend XXS–XXL size, and overlay 3D clothes in Unity3D",
          "Rank 6 marriage candidates with 18 keywords",
          "Teach 30 kids using CPA",
          "Automate PPh 21 tax in Excel"
        ],
        ans: 0,
        right: "It automates sizing (XXS–XXL) and real-time 3D garment simulation from a single depth sensor.",
        wrong: ["", "Article 1.", "Article 5.", "Article 7."],
        indoTip: "Ide pokok: ukur 3D otomatis pakai 1 Kinect + pilih ukuran + tampilkan baju 3D di Unity3D."
      },
      {
        q: "If the screen highlights Section 3 'Implementation' (T-pose), how do you explain the scanning process?",
        opts: [
          "'Users hold a T-pose facing the Kinect for 5 seconds, then facing away for 5 seconds.'",
          "'Users sit in a chair for 1 minute.'",
          "'Users type 18 personality keywords.'",
          "'Users take an SPSS paper quiz.'"
        ],
        ans: 0,
        right: "A 5s front + 5s back T-pose lets the depth sensor capture both front and rear body contours.",
        wrong: ["", "Sitting blocks leg and hip scans.", "Article 1.", "Article 5."],
        indoTip: "Cara scan: pose huruf T menghadap kamera 5 detik, lalu membelakangi 5 detik."
      },
      {
        q: "How many skeleton joints and 3D perimeters does the C# WPF application track?",
        opts: [
          "10 joints and 2 perimeters",
          "25 skeleton joints (for linear lengths) and 5 3D body perimeters (chest, waist, hip, thigh, knee)",
          "3 actors and 7 tables",
          "12 MySQL tables"
        ],
        ans: 1,
        right: "Kinect V2 tracks 25 skeleton joints for bone lengths plus 5 body perimeters.",
        wrong: ["Wrong counts.", "", "Article 7.", "Article 9."],
        indoTip: "25 sendi kerangka & 5 keliling tubuh (dada, pinggang, pinggul, paha, lutut)."
      },
      {
        q: "Why does the measuring app take the 'median' value when calculating 3D body perimeters?",
        opts: [
          "To eliminate noisy outlier pixels along body edges",
          "To alphabetize the 30 references",
          "To calculate Cronbach's Alpha",
          "To prevent WhatsApp stacking"
        ],
        ans: 0,
        right: "Depth sensor edges flicker slightly; taking the median strips out extreme pixel spikes cleanly.",
        wrong: ["", "Not related.", "Article 5.", "Article 9."],
        indoTip: "Nilai median membuang piksel error/noise di tepi gambar kamera."
      },
      {
        q: "How do Unity3D, Azure Face API, and user controls work in the virtual dressing room?",
        opts: [
          "Azure Face API detects gender, largest torso perimeter chooses unisex XXS–XXL size, and left/right hand-swipes switch 3D clothes (10s auto-exit)",
          "Admin filters lecturers and students",
          "Visual Basic prints salary slips",
          "Black Box tests 22 CRUD flows"
        ],
        ans: 0,
        right: "Azure checks gender; torso perimeter picks XXS–XXL; 3D Max Bone IK .fbx clothes follow motion; hand-swipes switch outfits.",
        wrong: ["", "Article 9.", "Article 7.", "Article 9."],
        indoTip: "Azure cek gender, ukuran XXS–XXL otomatis, usap tangan ganti baju, auto-exit 10 detik."
      },
      {
        q: "Pointing to Table 2 on Page 8: what type of evaluation is it, and what were the results?",
        opts: [
          "Quantitative accuracy evaluation on 11 males vs. tape measure: ALL average errors were under 10% (2.86%–8.22%)",
          "Qualitative interviews with 5 forum leaders",
          "22 Admin functional tests Succeeded",
          "Post-test score rose to 87.00"
        ],
        ans: 0,
        right: "Table 2 quantitatively compares Kinect vs. tape measure on M1–M11: every average error stayed below 10%.",
        wrong: ["", "No—Table 2 is numeric measurement data!", "Article 9.", "Article 5."],
        indoTip: "Tabel 2 adalah uji kuantitatif pada 11 pria vs meteran: seluruh rata-rata error < 10%."
      },
      {
        q: "Which measurement in Table 2 was most accurate, and which had the highest average error?",
        opts: [
          "Shoulder was best (2.86% error) and Knee was highest (8.22% error)—both still below 10%",
          "Hip was 90% and Waist was 0.103",
          "Chest was 50% and Arm was 76%",
          "No numbers exist in Table 2"
        ],
        ans: 0,
        right: "The bottom row ('Average error (%)') lists Shoulder = 2.86% (lowest) up to Knee = 8.22% (highest average).",
        wrong: ["", "Wrong papers.", "Fake numbers.", "Table 2 is packed with exact inch & % readings."],
        indoTip: "Error rata-rata terendah di Bahu (2.86%) dan tertinggi di Lutut (8.22%), semua < 10%."
      },
      {
        q: "Why did some scans produce large spikes (like M6 knee = 34.07%)?",
        opts: [
          "Three physical issues: baggy/wrinkled clothes, improper T-pose, and shiny black objects (belts) invisible to IR",
          "Slow campus Wi-Fi",
          "Excel workbook size limits",
          "Section 2.1 p-value mismatches"
        ],
        ans: 0,
        right: "Figures 12–14 clearly illustrate baggy clothes, wrong T-pose, and shiny black items failing IR reflection.",
        wrong: ["", "Local Kinect USB sensor.", "Article 7.", "Article 5."],
        indoTip: "3 biang error: baju kedodoran (baggy), T-pose salah, & sabuk hitam mengilap tak terbaca IR."
      },
      {
        q: "What sample limitation can you notice in Table 2's quantitative evaluation?",
        opts: [
          "Table 2 only evaluated 11 male subjects (no female measurement table shown)",
          "Only tested on elementary school kids",
          "Tested only Admin login buttons",
          "No software was built"
        ],
        ans: 0,
        right: "Users M1–M11 in Table 2 are all 11 male subjects.",
        wrong: ["", "Article 5.", "Article 9.", "Both C# WPF & Unity3D apps were built."],
        indoTip: "Tabel 2 baru menguji 11 subjek pria (M1–M11)."
      },
      {
        q: "Which statement in Article 2 is a FACT vs an AUTHOR OPINION?",
        opts: [
          "Fact: average waist error on 11 males was 6.46% (Table 2). Opinion: claiming shoppers will enjoy online clothes buying without a customer survey.",
          "Fact: Kinect looks cool. Opinion: 2.86% shoulder error.",
          "Fact: PPh 21 is hard. Opinion: 1 camera is used.",
          "Errors < 10% is an opinion."
        ],
        ans: 0,
        right: "6.46% is directly measured in Table 2 (Fact), while buyer enjoyment claims without a customer survey are Opinions.",
        wrong: ["", "Swapped.", "PPh 21 is Art. 7; 1 camera is Fact.", "Table 2 proves < 10% is a Fact."],
        indoTip: "6.46% di Tabel 2 = Fakta; klaim pembeli bakal senang tanpa survei pembeli = Opini."
      },
      {
        img: "assets/papers/quiz/q_art2_1.jpg",
        q: "Look at this Abstract crop from Article 2: what do Box [A] and Box [B] show?",
        opts: [
          "Box [A] states the Problem (online stores show only 2D cloth photos); Box [B] states the Main Idea (real-time AR virtual dressing room via Kinect V2 + Unity3D)",
          "Box [A] states the References; Box [B] shows Table 2 errors",
          "Box [A] explains PHP Laravel; Box [B] explains SQL Server",
          "Box [A] is the Conclusion; Box [B] is a quasi-experiment"
        ],
        ans: 0,
        right: "Say it: 'Box [A] explains the problem with flat 2D online photos, and Box [B] is the main idea—building a 3D virtual dressing room with one Kinect V2 and Unity3D.'",
        wrong: ["", "This is the Page 1 Abstract before 1. Introduction.", "Laravel is Art. 9; SQL Server is Art. 7.", "Conclusion sits on Page 9; Art. 5 is quasi-experimental."],
        indoTip: "Kotak [A] = Masalah (toko online cuma foto 2D), Kotak [B] = Ide Pokok (Virtual Dressing Room 3D real-time pakai 1 Kinect V2 + Unity3D)."
      },
      {
        img: "assets/papers/quiz/q_art2_2.jpg",
        q: "Pointing at [ ? ] under 3. Implementation on Page 3: what scan rule must you explain out loud?",
        opts: [
          "Users hold a T-pose for 5 seconds facing the Kinect sensor, then 5 seconds facing away (front + rear depth scan)",
          "Admins answer 22 Black Box test cases in Laravel",
          "Students do 30 fraction exercises on Android",
          "Candidates type 18 ta'aruf keywords"
        ],
        ans: 0,
        right: "Say it: 'Box [?] explains the 2-step scan procedure: stand in a T-pose facing Kinect for 5 seconds, then turn around for 5 seconds.'",
        wrong: ["", "Article 9.", "Article 5.", "Article 1."],
        indoTip: "Kotak [?] menjelaskan cara scan: pose T-pose 5 detik menghadap sensor + 5 detik membelakangi sensor."
      },
      {
        img: "assets/papers/quiz/q_art2_3.jpg",
        q: "Look at [ ? ] at the bottom of Table 2 (Average error (%)): what verified numerical fact does it prove?",
        opts: [
          "Across all 9 body measurements on 11 males (M1–M11), every average error stayed under 10% (2.86% shoulder to 8.22% knee)",
          "Only User M6 exceeded 90% similarity",
          "Cronbach's Alpha reached 0.870",
          "Income tax PPh 21 dropped by 10%"
        ],
        ans: 0,
        right: "Say it: 'The highlighted bottom row of Table 2 proves all nine average errors stayed under 10 percent—from 2.86% to 8.22%.'",
        wrong: ["", "90% is Art. 1; M6 had high outliers (like 34.07% knee) yet overall averages stayed <10%.", "Art. 5.", "Art. 7."],
        indoTip: "Baris paling bawah Tabel 2 membuktikan rata-rata error 11 pria semuanya di bawah 10% (2.86%–8.22%)."
      },
      {
        img: "assets/papers/quiz/q_art2_4.jpg",
        q: "Look at real paper images Box [A] (Fig. 12), Box [B] (Fig. 13), and Box [C] (Fig. 14): what do all three illustrate?",
        opts: [
          "Three practical causes of Kinect measurement error: baggy clothes ([A]), bad T-pose arms near torso ([B]), and black belts invisible to IR ([C])",
          "Three database menus in Visual Basic",
          "Three Laravel Admin CRUD screens",
          "Three steps of Cosine text preprocessing"
        ],
        ans: 0,
        right: "Say it: 'Figures 12 to 14 show why Kinect measurements can deviate: baggy shirts in [A], an improper T-pose in [B], and shiny black items like belts in [C].'",
        wrong: ["", "Visual Basic is Art. 7.", "Laravel is Art. 9.", "Preprocessing is Art. 1."],
        indoTip: "Gambar [A], [B], [C] adalah 3 penyebab error Kinect: baju kebesaran, T-pose salah (tangan terlalu turun), & ikat pinggang hitam."
      },
      {
        img: "assets/papers/quiz/q_art2_5.jpg",
        q: "On Page 9 (Box [A] = Conclusions vs Box [B] = References): what should Group 4 say IS proven in [A] vs what is NOT proven?",
        opts: [
          "Proven Fact: single RGB-D Kinect achieves <10% average error on 11 males. Missing/Opinion: no customer satisfaction survey was conducted with shoppers.",
          "Proven Fact: 30 students loved shopping. Missing: sensor model name.",
          "Proven Fact: SPSS p = 0.013. Missing: Unity3D.",
          "Box [A] is the Title and Box [B] is the Abstract."
        ],
        ans: 0,
        right: "Say it: 'Box [A] concludes technical accuracy under 10% error with one sensor, while Box [B] cites shopper studies—yet this paper itself never surveyed buyers.'",
        wrong: ["", "Authors tested 11 males and explicitly named Microsoft Kinect V2.", "Art. 5 used SPSS; Unity3D is stated in Art. 2.", "Box [A] is 5. Conclusions; Box [B] is References."],
        indoTip: "Kotak [A] (Kesimpulan) membuktikan error teknis <10% dengan 1 sensor, namun belum ada survei kepuasan pembeli; Kotak [B] = Referensi."
      }
    ],

    art5: [
      {
        q: "How do you explain what Article 5 is about in one simple sentence?",
        opts: [
          "'Article 5 tests a computer-assisted learning app for elementary math fractions at SDN 1 Sukerejo Boyolali.'",
          "'Article 5 builds a desktop salary app for PT. Bio Pilar Utama.'",
          "'Article 5 builds a ta'aruf matching site.'",
          "'Article 5 simulates 3D clothes with Kinect.'"
        ],
        ans: 0,
        right: "Clear, direct, and names both the topic (elementary fractions) and school site.",
        wrong: ["", "Article 7.", "Article 1.", "Article 2."],
        indoTip: "Cara jawab: 'Article 5 tests a math fraction learning app at SDN 1 Sukerejo Boyolali.'"
      },
      {
        q: "What problem led the authors to create this math application?",
        opts: [
          "Surveys & interviews with teachers and grades 4–6 pupils showed fractions were hardest during pandemic online classes without visuals",
          "2D shirt photos looked flat online",
          "Telegram messages buried news",
          "Excel hit file size limits"
        ],
        ans: 0,
        right: "Preliminary surveys/interviews showed students struggled most with fractions under direct teaching alone.",
        wrong: ["", "Article 2.", "Article 9.", "Article 7."],
        indoTip: "Survei saat pandemi membuktikan pecahan paling susah tanpa visual."
      },
      {
        q: "What is the Main Idea of Article 5 (including CPA and Paivio's Dual Coding)?",
        opts: [
          "Test if a CAI app combining CPA (Concrete-Pictorial-Abstract) and visual+verbal Dual Coding improves fraction scores",
          "Calculate Cosine Similarity on 18 words",
          "Build a 12-table Laravel portal",
          "Print pay slips in Visual Basic"
        ],
        ans: 0,
        right: "It tests whether a visual+verbal CPA app helps elementary pupils learn fractions better than traditional methods.",
        wrong: ["", "Article 1.", "Article 9.", "Article 7."],
        indoTip: "Ide pokok: menguji apakah app CAI berbasis CPA (benda nyata→gambar→angka) meningkatkan pemahaman pecahan."
      },
      {
        q: "If the screen highlights '2. Method' in Article 5, what exact method should you state?",
        opts: [
          "'This is a quantitative quasi-experimental method comparing 30 control students and 30 CAI students.'",
          "'This is qualitative interviews only with no statistics.'",
          "'This is 7-stage SDLC Prototyping.'",
          "'This is Black Box testing only.'"
        ],
        ans: 0,
        right: "Section 2 literally states 'quantitative quasi-experimental method' with random sampling of 30 vs 30 pupils (df=29).",
        wrong: ["", "It runs SPSS t-tests on 60 pupils.", "Article 9.", "Article 1 / 9."],
        indoTip: "Tertulis eksplisit di Method: 'quantitative quasi-experimental method' (30 vs 30 siswa)."
      },
      {
        q: "Why did the authors call this research 'quasi-experimental' instead of a pure lab experiment?",
        opts: [
          "Because human students in real classrooms cannot be 100% controlled or isolated like lab objects",
          "Because no scores were measured",
          "Because only 1 student took the test",
          "Because they used Visual Basic"
        ],
        ans: 0,
        right: "Section 2 explains classrooms involve humans who cannot be strictly manipulated like laboratory subjects.",
        wrong: ["", "Tables 1–5 measure all test scores.", "30 students per group.", "No Visual Basic."],
        indoTip: "Disebut kuasi karena murid kelas sekolah nyata tak bisa diatur mutlak seperti di lab."
      },
      {
        q: "What did Table 3's Cronbach's Alpha equal (0.870), and what does it mean?",
        opts: [
          "It means the 4-item questionnaire/test data is reliable",
          "It means 87% of students failed",
          "It means female candidate B2 matched 87%",
          "It means Kinect error was 0.87%"
        ],
        ans: 0,
        right: "Cronbach's Alpha = 0.870 confirms internal reliability of the instrument.",
        wrong: ["", "Higher alpha means better reliability, not failures.", "Article 1 B2 was 90%.", "Article 2."],
        indoTip: "Cronbach's Alpha 0.870 membuktikan instrumen tes reliabel."
      },
      {
        q: "Looking at Tables 4 & 5 on Page 4, what were the Pre-test and Post-test average scores?",
        opts: [
          "Pre-test: 76.33 vs 76.00; Post-test: 85.67 (without CAI) vs 87.00 (with CAI)",
          "Pre-test: 10 vs 20; Post-test: 90 vs 95",
          "Pre-test: 89%; Post-test: 22 Succeed",
          "No tables appear on Page 4"
        ],
        ans: 0,
        right: "Both groups began evenly near 76, then rose to 85.67 (control) and 87.00 (CAI).",
        wrong: ["", "Made-up numbers.", "Articles 1 & 9.", "Tables 4 & 5 sit clearly on Page 4."],
        indoTip: "Pre-test ~76 lalu Post-test jadi 87.00 (pakai app) vs 85.67 (tanpa app)."
      },
      {
        q: "What did the authors claim in Conclusion about the CAI app's performance?",
        opts: [
          "They claimed a 20% pre-to-post gain and a 2% advantage over non-CAI learning",
          "They claimed all 22 buttons failed",
          "They claimed error stayed under 10%",
          "They claimed PPh 21 tax was automated"
        ],
        ans: 0,
        right: "Page 4 claims 20% improvement from pre to post and 2% higher scores than traditional teaching.",
        wrong: ["", "Article 9.", "Article 2.", "Article 7."],
        indoTip: "Penulis mengklaim kenaikan 20% dan keunggulan 2% bagi pengguna CAI."
      },
      {
        q: "When looking closely at Table 2 (Page 3), why is Sig. = .103 a critical warning?",
        opts: [
          "Because Sig. = 0.103 is greater than 0.05, meaning the post-test difference (87.00 vs 85.67) is NOT statistically significant",
          "Because 0.103 proves 100% significance",
          "Because 0.103 means 103 students failed",
          "Because it measures inches"
        ],
        ans: 0,
        right: "In SPSS statistics, significance requires Sig. < 0.05; 0.103 > 0.05 is not statistically significant.",
        wrong: ["", "Statistical rule reversed—p must be BELOW 0.05!", "Wrong meaning.", "Table 2 is SPSS t-test, not inches."],
        indoTip: "Sig. = .103 (> 0.05) artinya secara statistik perbedaannya belum signifikan!"
      },
      {
        q: "What mismatch appears between Section 2.1 text and Tables 1–2 on Page 3?",
        opts: [
          "Section 2.1 writes p-values 0.030, 0.083, 0.013, 0.055 which do not match Tables 1 & 2 (.813 and .103)",
          "It writes 5 women instead of 6",
          "Figure 5 says 'Database details'",
          "It writes '0 = similar'"
        ],
        ans: 0,
        right: "The text paragraph p-values contradict the actual SPSS table outputs printed right above it.",
        wrong: ["", "Article 1.", "Article 9.", "Article 1."],
        indoTip: "Angka p-value di teks 2.1 (0.030, 0.083...) tidak cocok dengan output tabel SPSS (.813 & .103)."
      },
      {
        q: "What visual element is noticeably MISSING from Article 5 compared to Articles 1, 2, 7, and 9?",
        opts: [
          "Screenshots or pictures of the learning application UI itself",
          "SPSS statistical tables",
          "A references section",
          "An abstract"
        ],
        ans: 0,
        right: "While the other 4 papers show app screenshots, Article 5 shows only SPSS tables and never depicts the CAI app screens.",
        wrong: ["", "It has 5 SPSS tables.", "It has 5 references.", "It has an abstract."],
        indoTip: "Artikel 5 tidak menampilkan satu pun screenshot antarmuka aplikasinya."
      },
      {
        q: "For Group 4 (Fact vs. Opinion): which statement in Article 5 is an OPINION rather than a FACT?",
        opts: [
          "Calling direct teaching 'excessively dull' (too boring) without measuring student boredom",
          "Pre-test baseline average was 76.33 vs 76.00 (Table 4)",
          "Cronbach's Alpha was 0.870 (Table 3)",
          "Sample size N = 30 per group (df = 29)"
        ],
        ans: 0,
        right: "'Excessively dull' is subjective author language (Opinion), while N=30, 76.33, and 0.870 sit in tables (Facts).",
        wrong: ["", "Fact in Table 4.", "Fact in Table 3.", "Fact in Tables 1–5."],
        indoTip: "Menyebut ceramah guru 'excessively dull' (membosankan) = Opini penulis."
      },
      {
        img: "assets/papers/quiz/q_art5_1.jpg",
        q: "Look at this Abstract excerpt from Article 5: distinguish Box [A] and Box [B].",
        opts: [
          "Box [A] gives the Survey Problem (students at SDN 1 Sukerejo had the most trouble with fractions); Box [B] gives the Main Idea (develop a CAI fraction app)",
          "Box [A] is the References list; Box [B] is the Title",
          "Box [A] is a Visual Basic menu; Box [B] is Kinect",
          "Box [A] is Cronbach's Alpha; Box [B] is Conclusion"
        ],
        ans: 0,
        right: "Say it: 'Box [A] shows the survey finding—fractions were hardest for students—so Box [B] states the goal to build a CAI math application.'",
        wrong: ["", "Both sit inside the Page 1 Abstract.", "Art. 7 uses VB; Art. 2 uses Kinect.", "Cronbach's Alpha & Conclusion sit on Pages 3–4."],
        indoTip: "Kotak [A] = Masalah hasil survei siswa sulit belajar pecahan; Kotak [B] = Ide Pokok mengembangkan aplikasi belajar CAI."
      },
      {
        img: "assets/papers/quiz/q_art5_2.jpg",
        q: "Pointed at Box [A] and Box [B] on Page 2 (2. Method): how do you explain this paper's research method?",
        opts: [
          "Box [A] identifies a Quantitative Quasi-Experimental study (comparing 2 real school classes), and Box [B] adds the Concrete-Pictorial-Abstract (CPA) learning steps",
          "It is a purely qualitative WhatsApp chat analysis",
          "It uses 7-stage SDLC Prototyping with Laravel",
          "It uses Cosine Similarity on 18 words"
        ],
        ans: 0,
        right: "Say it: 'Box [A] explicitly states it uses a quantitative quasi-experimental method, and Box [B] uses the CPA stages: concrete objects, pictures, then fraction notation.'",
        wrong: ["", "Art. 5 is explicitly quantitative quasi-experimental.", "Art. 9.", "Art. 1."],
        indoTip: "Kotak [A] = metode kuanti kuasi-eksperimen (2 kelas nyata); Kotak [B] = pendekatan bertahap CPA (konkret -> gambar -> simbol)."
      },
      {
        img: "assets/papers/quiz/q_art5_3.jpg",
        q: "KEY EXAM TRAP! Compare Table 2 (Box [A]) against 2.1 Hypothesis Testing (Box [B]) right below it:",
        opts: [
          "Table 2 (Box [A]) literally prints Sig. (2-tailed) = .103 (not < 0.05), contradicting Section 2.1 (Box [B]) claiming 0.013/0.055 significance",
          "Table 2 (Box [A]) shows 90% match for Female B2",
          "Box [B] accurately copies every number from Table 2",
          "Table 2 (Box [A]) shows 22 Succeed cases"
        ],
        ans: 0,
        right: "Say it: 'For Fact vs. Opinion: Table 2 in Box [A] actually shows Sig. = .103, which is above 0.05 and contradicts the text claims of 0.013 and 0.055 in Box [B].'",
        wrong: ["", "Article 1.", "The printed values (.103 vs 0.013/0.055) do not match!", "Article 9."],
        indoTip: "Jebakan Fakta vs Klaim! Tabel 2 ([A]) mencetak Sig. = .103 (> 0.05), berbeda dengan tulisan di bagian 2.1 ([B]) yang menulis 0.013 dan 0.055."
      },
      {
        img: "assets/papers/quiz/q_art5_4.jpg",
        q: "Look at [ ? ] (Table 3. Static Reliability Validation) on Page 3: what does Cronbach's Alpha = .870 prove?",
        opts: [
          "Because 0.870 exceeds 0.70, the test questions/instrument data are statistically reliable",
          "Only 87% of students passed the post-test",
          "The app error rate is 8.70%",
          "There are 870 references"
        ],
        ans: 0,
        right: "Say it: 'Table 3 reports Cronbach's Alpha at 0.870, which proves the student test data is reliable.'",
        wrong: ["", "0.870 is Cronbach's Alpha reliability, not a student pass percentage.", "Error rates belong to Art. 2.", "Article 5 has only 6 references."],
        indoTip: "Tabel 3 menunjukkan Cronbach's Alpha = 0.870 (> 0.70), membuktikan instrumen soal tes valid dan reliabel."
      },
      {
        img: "assets/papers/quiz/q_art5_5.jpg",
        q: "Compare Tables 4 & 5 (Box [A] & Box [B]) with 4. Conclusion (Box [C]): what is the real difference vs the exaggerated text?",
        opts: [
          "Post-test means rose from 85.67 (control) to 87.00 (experimental) — roughly 1.33 points (~2% in [C]), NOT the '20% improvement' claimed under Table 5",
          "Students dropped 20% after using CAI media",
          "Both groups scored 100.00",
          "N = 11 males in both tables"
        ],
        ans: 0,
        right: "Say it: 'Tables 4 and 5 show post-test scores of 85.67 versus 87.00—about a 2 percent edge as noted in Box [C], making the 20% jump under Table 5 exaggerated.'",
        wrong: ["", "Mean rose slightly from 76.00 to 87.00 (and 87.00 vs 85.67).", "Means are 85.67 and 87.00.", "N = 30 per class in Tables 4–5."],
        indoTip: "Tabel 4–5 ([A]/[B]) membandingkan 85.67 vs 87.00 (selisih tipis sekitar 2% di Kesimpulan [C], sedangkan klaim '20%' di bawah Tabel 5 berlebihan)."
      }
    ],

    art7: [
      {
        q: "How should you summarize Article 7 in one clear English sentence?",
        opts: [
          "'Article 7 is a case study building an offline desktop payroll system for PT. Bio Pilar Utama using Visual Basic and SQL Server.'",
          "'Article 7 builds a Laravel department website for UMY.'",
          "'Article 7 tests a fraction app at an elementary school.'",
          "'Article 7 uses Kinect V2 for 3D clothes.'"
        ],
        ans: 0,
        right: "Directly names the system type (offline desktop payroll), the company, and the tech stack.",
        wrong: ["", "Article 9.", "Article 5.", "Article 2."],
        indoTip: "Artikel 7 = aplikasi penggajian desktop offline (VB + SQL Server) di PT. Bio Pilar Utama."
      },
      {
        q: "How did PT. Bio Pilar Utama handle employee records and pay before this app?",
        opts: [
          "Using paper books for data and manual Microsoft Excel spreadsheets for salary calculations",
          "Using PHP Laravel and 12 MySQL tables",
          "Using Kinect V2 depth scans",
          "Using WhatsApp matching groups"
        ],
        ans: 0,
        right: "Page 1 Introduction states records were still in books and salary math used Excel.",
        wrong: ["", "Article 9.", "Article 2.", "Article 1."],
        indoTip: "Sebelumnya data dicatat di buku tulis & gaji dihitung manual di Excel."
      },
      {
        q: "Which 4 exact problems with Excel are listed under '2. Method' on Page 2?",
        opts: [
          "Formula calculations, file size limits, incomplete employee data, and income tax (PPh 21) calculation",
          "Excessive stacking, no filtering, baggy clothes, bad T-pose",
          "Case folding, tokenizing, stop words, stemming",
          "Concrete, pictorial, abstract, Cronbach's Alpha"
        ],
        ans: 0,
        right: "Section 2 Method lists those exact 4 inefficiencies causing errors and late reports.",
        wrong: ["", "Articles 9 & 2.", "Article 1.", "Article 5."],
        indoTip: "4 masalah Excel di Method: rumus, batas file, data belum lengkap, & pajak PPh 21."
      },
      {
        q: "What is the Main Idea of Article 7?",
        opts: [
          "Build a customized desktop payroll app aligned with company SOP to automate salary/tax calculation and print pay slips & reports",
          "Calculate Cosine Similarity on 18 words",
          "Run SPSS t-tests on 60 pupils",
          "Filter department news to students"
        ],
        ans: 0,
        right: "Goal is matching company SOP to enter employee data cleanly, automate salaries/tax, and generate reports.",
        wrong: ["", "Article 1.", "Article 5.", "Article 9."],
        indoTip: "Ide pokok: bikin app gaji sesuai SOP pabrik agar hitung gaji/pajak & cetak slip otomatis."
      },
      {
        q: "If the screen highlights '2. Method' of Article 7, how do you describe its research approach?",
        opts: [
          "'It is a non-statistical case study and desktop system development modeled with UML diagrams (not a survey or SPSS experiment).'",
          "'It is a quantitative quasi-experiment in SPSS.'",
          "'It uses 7-stage SDLC Prototyping with Laravel.'",
          "'It evaluates 11 males with a depth camera.'"
        ],
        ans: 0,
        right: "No quantitative experiment is done; it studies company SOP problems and builds a VB + SQL Server app with UML.",
        wrong: ["", "Article 5.", "Article 9.", "Article 2."],
        indoTip: "Pendekatannya studi kasus & bangun sistem (non-statistik) dengan diagram UML."
      },
      {
        q: "Which development tools power Article 7's application?",
        opts: ["Visual Basic (offline desktop) + SQL Server (RDMS)", "PHP Laravel + MySQL", "Unity3D + C# WPF", "PHP + Cosine Similarity"],
        ans: 0,
        right: "Built with Microsoft Visual Basic for Windows desktop UI and Microsoft SQL Server database.",
        wrong: ["", "Article 9.", "Article 2.", "Article 1."],
        indoTip: "Dibangun dengan Visual Basic (desktop offline) + SQL Server."
      },
      {
        q: "Look at Figure 1 Use Case Diagram on Page 2: how many actors appear, and who are they?",
        opts: [
          "3 actors: Admin, Administration, and Finance admin",
          "1 actor: Admin only",
          "6 female actors B1–B6",
          "30 pupils"
        ],
        ans: 0,
        right: "Figure 1 clearly draws 3 stick-figure actors: Admin, Administration, and Finance admin.",
        wrong: ["", "1 actor is Article 9.", "Article 1.", "Article 5."],
        indoTip: "Use Case Diagram punya 3 aktor: Admin, Administration, & Finance admin."
      },
      {
        q: "How many database tables are in Article 7's Class Diagram?",
        opts: [
          "7 tables (user, karyawan, jabatan, departemen, gaji, pendapatan, potongan)",
          "12 MySQL tables (info_proditi)",
          "4 tables only",
          "25 skeleton joints"
        ],
        ans: 0,
        right: "Class Diagram designs 7 SQL Server tables covering users, employees, roles, departments, salaries, income, and deductions.",
        wrong: ["", "12 tables is Article 9.", "Count is 7.", "Article 2."],
        indoTip: "Class Diagram memuat 7 tabel database."
      },
      {
        q: "What key benefit does the Conclusion highlight on Page 6?",
        opts: [
          "It eliminates manual income tax (PPh 21) calculation and stores comprehensive employee data for fast slips & reports",
          "It stops WhatsApp messages from stacking",
          "It measures 5 body perimeters under 10% error",
          "It helps kids learn fractions"
        ],
        ans: 0,
        right: "Page 6 explicitly emphasizes removing manual income tax calculations and keeping complete employee data.",
        wrong: ["", "Article 9.", "Article 2.", "Article 5."],
        indoTip: "Kesimpulan: menghapus hitung pajak PPh 21 manual & simpan data karyawan lengkap."
      },
      {
        q: "What kind of evidence fills Sections 3 (Results) of Article 7?",
        opts: [
          "UI screenshots only (login, employee form, salary form, print slip), with no testing table",
          "22 Black Box test rows marked 'Succeed'",
          "SPSS Cronbach's Alpha 0.870 tables",
          "Table 2 relative errors for 11 males"
        ],
        ans: 0,
        right: "Unlike the other 4 papers, Article 7 shows interface screenshots without an empirical or Black Box testing table.",
        wrong: ["", "Article 9.", "Article 5.", "Article 2."],
        indoTip: "Bagian hasil hanya menampilkan screenshot layar menu (tanpa tabel uji)."
      },
      {
        q: "What deployment limit should you know about Article 7's application?",
        opts: [
          "It is an offline desktop application running on local Windows PCs (not web-based)",
          "It requires a Kinect V2 USB camera",
          "It runs only inside Laravel Blade templates",
          "It crashes on more than 5 women"
        ],
        ans: 0,
        right: "Visual Basic for desktop works offline as a work-area application on an independent PC.",
        wrong: ["", "Article 2.", "Article 9.", "Article 1."],
        indoTip: "Bersifat aplikasi desktop offline di PC lokal, bukan web."
      },
      {
        q: "Which statement in Article 7 is a verifiable FACT vs an author OPINION?",
        opts: [
          "Fact: UML shows 3 actors and 7 SQL Server tables. Opinion: claiming the app satisfies speed & accuracy needs without a test table or staff survey.",
          "Fact: Excel is awful. Opinion: SQL Server is used.",
          "Fact: Sig. = 0.103. Opinion: B2 = 90%.",
          "Zero facts exist in Article 7."
        ],
        ans: 0,
        right: "UML diagrams and software tools are documented Facts; unmeasured satisfaction claims without testing are Opinions.",
        wrong: ["", "Swapped.", "Articles 5 & 1.", "Facts exist in its tech stack, SOP, and UML."],
        indoTip: "3 aktor & 7 tabel = Fakta UML; klaim cepat/memuaskan tanpa tabel uji = Opini."
      },
      {
        img: "assets/papers/quiz/q_art7_1.jpg",
        q: "Look at this Abstract crop from Article 7: identify Box [A] and Box [B].",
        opts: [
          "Box [A] is the Problem (manual payroll entry errors & no payroll system); Box [B] is the Main Idea (new system to input data, calculate pay, & print reports)",
          "Box [A] is References; Box [B] is Use Case",
          "Box [A] is quasi-experimental test; Box [B] is Black Box",
          "Box [A] is Laravel MVC; Box [B] is Cosine"
        ],
        ans: 0,
        right: "Say it: 'Box [A] describes payroll data entry errors and late reports, and Box [B] is the goal to build PT. Bio Pilar Utama's payroll information system.'",
        wrong: ["", "Both sit inside the Page 1 Abstract.", "Art. 7 uses neither quasi-experimental SPSS nor Black Box tables.", "Laravel = Art. 9; Cosine = Art. 1."],
        indoTip: "Kotak [A] = Masalah sering salah input data gaji; Kotak [B] = Ide Pokok mempermudah input, hitung gaji, & buat laporan."
      },
      {
        img: "assets/papers/quiz/q_art7_2.jpg",
        q: "Pointing at [ ? ] inside 2. Method on Page 2: what 4 causes of payroll frustration did the authors find?",
        opts: [
          "Formula errors in Excel, file size limits, incomplete employee data, and manual income tax (PPh 21) calculation",
          "Baggy shirts, bad T-pose, black belts, and low light",
          "Excessive WhatsApp stacking and no student filtering",
          "Case folding, tokenizing, stop words, and stemming"
        ],
        ans: 0,
        right: "Say it: 'Box [?] lists the four exact Excel problems: formula mistakes, file size limits, missing employee data, and calculating income tax.'",
        wrong: ["", "Art. 2.", "Art. 9.", "Art. 1."],
        indoTip: "Kotak [?] merinci 4 masalah Excel: rumus gaji, batas ukuran file, data kurang lengkap, dan hitung pajak PPh."
      },
      {
        img: "assets/papers/quiz/q_art7_3.jpg",
        q: "Look closely at this UML diagram (Figure 1) in Article 7: which 3 actors use the desktop payroll app?",
        opts: [
          "Admin, Administration, and Finance admin",
          "Only 1 actor (Department Admin)",
          "Male A and Females B1–B6",
          "30 Control and 30 Experimental pupils"
        ],
        ans: 0,
        right: "Say it: 'This Use Case Diagram shows three user roles—Admin, Administration, and Finance admin—handling master data, payroll transactions, pay slips, and monthly reports.'",
        wrong: ["", "1 actor belongs to Art. 9.", "Art. 1.", "Art. 5."],
        indoTip: "Diagram Use Case ini menunjukkan 3 aktor: Admin, Administration, dan Finance admin."
      },
      {
        img: "assets/papers/quiz/q_art7_4.jpg",
        q: "Look at Figure 2 Class Diagram on Page 3 ([ ? ]): how many SQL Server database tables/classes does it model, and what minor typo sits above it?",
        opts: [
          "7 classes (user, karyawan, jabatan, departemen, gaji, potongan, pendapatan), while the sentence above mistakenly calls it 'Figure 1'",
          "12 MySQL tables named info_proditi",
          "5 Laravel controller classes",
          "2 SPSS test tables"
        ],
        ans: 0,
        right: "Say it: 'Box [?] is the Class Diagram showing all 7 database entities for PT. Bio Pilar Utama's SQL Server backend—and the paragraph mistakenly refers to it as Figure 1.'",
        wrong: ["", "12 tables is Art. 9.", "5 classes is Art. 9.", "SPSS is Art. 5."],
        indoTip: "Kotak [?] = Class Diagram berisi 7 tabel SQL Server (ada salah tulis 'Figure 1' di paragraf atasnya)."
      },
      {
        img: "assets/papers/quiz/q_art7_5.jpg",
        q: "Compare UI screenshots (Box [A]: Figures 11–15) and 4. Conclusion (Box [B]): what proof is shown vs MISSING?",
        opts: [
          "Shown: working Visual Basic salary screens & Slip Gaji printouts ([A]). Missing: NO Black Box test table, NO accuracy numbers, and NO staff survey.",
          "Shown: 22 Succeed rows; Missing: Visual Basic UI.",
          "Shown: SPSS t-test; Missing: Use Case.",
          "Shown: PHP MySQL web app; Missing: SQL Server."
        ],
        ans: 0,
        right: "Say it: 'Box [A] proves the Visual Basic screens and printed pay slips exist, and Box [B] claims automatic income tax works—but unlike Articles 1, 2, 5, and 9, there is no test table or user survey.'",
        wrong: ["", "22 Succeed rows belong to Art. 9.", "Art. 5 uses SPSS.", "Art. 7 is desktop VB + SQL Server, not PHP."],
        indoTip: "Kotak [A] membuktikan UI VB & cetakan Slip Gaji ada, tapi TIDAK ada tabel uji Black Box ataupun survei kepuasan staf."
      }
    ],

    art9: [
      {
        q: "How should you introduce Article 9 if it pops up on the screen?",
        opts: [
          "'Article 9 builds a web information system for UMY's Information Technology Department using Laravel.'",
          "'Article 9 builds an offline payroll app for PT. Bio Pilar Utama.'",
          "'Article 9 builds a ta'aruf matching site.'",
          "'Article 9 builds a 3D Kinect fitting room.'"
        ],
        ans: 0,
        right: "Clean 1-sentence answer covering purpose, department (UMY IT), and framework (Laravel).",
        wrong: ["", "Article 7.", "Article 1.", "Article 2."],
        indoTip: "Artikel 9 = web sistem informasi pengumuman Prodi TI UMY memakai Laravel."
      },
      {
        q: "What TWO problems of WhatsApp and Telegram does Article 9 fix?",
        opts: [
          "Excessive message stacking (important posts get buried) and absence of recipient filtering",
          "Excel file size limits and PPh 21 income tax",
          "Slow manual Cosine Similarity math",
          "Baggy clothes and black belts"
        ],
        ans: 0,
        right: "Page 1 names both 'excessive stacking' and 'absence of filtering' causing messages to reach unintended recipients.",
        wrong: ["", "Article 7.", "Article 1.", "Article 2."],
        indoTip: "2 masalah WA/Telegram: pesan ketumpuk (excessive stacking) & tanpa filter penerima."
      },
      {
        q: "What is the Main Idea of Article 9?",
        opts: [
          "Develop a PHP Laravel (MVC) + MySQL web system so Admins publish organized announcements filtered to exact recipients",
          "Test 30 students using CPA fraction games",
          "Track 25 human joints via C# WPF",
          "Match 6 female candidates with 18 keywords"
        ],
        ans: 0,
        right: "Goal is replacing messy group chats with a targeted Laravel MVC announcement portal.",
        wrong: ["", "Article 5.", "Article 2.", "Article 1."],
        indoTip: "Ide pokok: bangun web Laravel + MySQL agar Admin bisa atur dan saring penerima pengumuman."
      },
      {
        q: "When pointing to '2. Method' on Page 3, which SDLC model should you name?",
        opts: [
          "'They used the 7-stage SDLC Prototyping model (shown in Figure 1), not quantitative statistics.'",
          "'They used quantitative quasi-experimental t-tests.'",
          "'They used Cosine Similarity across 18 keywords.'",
          "'They used Visual Basic offline.'"
        ],
        ans: 0,
        right: "Section 2 explicitly states the Prototyping model (7 stages in Figure 1).",
        wrong: ["", "Article 5.", "Article 1.", "Article 7."],
        indoTip: "Metode di Hal. 3: SDLC model Prototyping (7 tahap di Figure 1)."
      },
      {
        q: "Which architecture pattern and MySQL database power Article 9's website?",
        opts: [
          "Laravel MVC (Model-View-Controller) + 12-table MySQL database named 'info_proditi'",
          "Visual Basic + 7 SQL Server tables",
          "Unity3D + Azure Face API",
          "Static HTML with no database"
        ],
        ans: 0,
        right: "Uses Laravel MVC plus MySQL ('info_proditi') with 12 tables built via XAMPP, VS Code, HeidiSQL, and jQuery.",
        wrong: ["", "Article 7.", "Article 2.", "Uses 12 MySQL tables."],
        indoTip: "Arsitektur Laravel MVC + database MySQL info_proditi (12 tabel)."
      },
      {
        q: "Look at Use Case & Class Diagram in Section 3: how many actors and classes exist?",
        opts: ["1 actor (Admin) and 5 classes", "3 actors and 7 tables", "6 female actors and 18 keywords", "30 pupils"],
        ans: 0,
        right: "Figure 2 Use Case has only 1 actor (Admin), and the Class Diagram contains 5 classes.",
        wrong: ["", "Article 7.", "Article 1.", "Article 5."],
        indoTip: "Use Case punya 1 aktor (Admin) dan Class Diagram punya 5 class."
      },
      {
        q: "Which 3 target groups can the Admin filter announcements to?",
        opts: [
          "Dosen (lecturers), karyawan (staff), and mahasiswa (students)",
          "Brides and grooms",
          "Grades 4–6 elementary pupils",
          "Factory finance officers only"
        ],
        ans: 0,
        right: "Admins select whether posts target dosen, karyawan, or mahasiswa.",
        wrong: ["", "Article 1.", "Article 5.", "Article 7."],
        indoTip: "Penerima bisa difilter ke: dosen, karyawan, atau mahasiswa."
      },
      {
        q: "Look at Table 1 (ending on Page 10): what did functional testing prove?",
        opts: [
          "All 22 out of 22 Admin test scenarios passed with status 'Succeed' (100%)",
          "Only 10 of 22 passed",
          "Average error was under 10%",
          "Post-test score rose to 87.00"
        ],
        ans: 0,
        right: "Table 1 tests 22 Admin actions (login, CRUD posts, search, file download, recipient filter) and every single one reads 'Succeed'.",
        wrong: ["", "Zero failed cases.", "Article 2.", "Article 5."],
        indoTip: "Tabel 1: seluruh 22 dari 22 uji fitur berstatus 'Succeed' (100% berhasil)."
      },
      {
        q: "Whose actions were tested in all 22 rows of Table 1?",
        opts: [
          "Only the Admin / department administrator—students and lecturers were not surveyed",
          "30 elementary pupils",
          "11 male subjects in a T-pose",
          "6 female ta'aruf applicants"
        ],
        ans: 0,
        right: "All 22 test cases verify Admin panel operations; end-user satisfaction from students/lecturers wasn't tested.",
        wrong: ["", "Article 5.", "Article 2.", "Article 1."],
        indoTip: "Ke-22 skenario di Tabel 1 hanya mengetes fitur Admin (belum survei mahasiswa/dosen)."
      },
      {
        q: "What minor figure labeling mistake appears in Article 9?",
        opts: [
          "Figure 5 is mislabeled 'Database details' even though the text states it depicts the Admin login page (AdminInfoTI)",
          "Page 2 says '0 = similar'",
          "Section 2.1 mismatches Table 2 Sig.",
          "Figure 12 shows baggy trousers"
        ],
        ans: 0,
        right: "Page 5 text says Figure 5 shows where users initiate the login procedure (AdminInfoTI), yet its caption was copy-pasted as 'Database details'.",
        wrong: ["", "Article 1.", "Article 5.", "Article 2."],
        indoTip: "Salah caption di Figure 5 tertulis 'Database details', padahal gambar dan teksnya membahas halaman Login AdminInfoTI."
      },
      {
        q: "How does Article 9's testing evidence differ from Article 7?",
        opts: [
          "Article 9 backs up its build with a 22-row functional test table ('Succeed'), whereas Article 7 shows UI screenshots only",
          "Article 9 has zero screenshots",
          "Article 9 uses SPSS t-tests",
          "They are completely identical"
        ],
        ans: 0,
        right: "Both build information systems, yet Article 9 includes formal Table 1 test scenarios while Article 7 only shows screen captures.",
        wrong: ["", "Article 9 shows UI screenshots + Table 1.", "Article 5 uses SPSS.", "Article 9 has Table 1; Article 7 lacks a test table."],
        indoTip: "Beda Art. 9 vs Art. 7: Art. 9 punya tabel uji 22 skenario, Art. 7 cuma screenshot menu."
      },
      {
        q: "Group 4 (Fact vs. Opinion): separate a FACT from an OPINION in Article 9:",
        opts: [
          "Fact: 22/22 Admin functional tests passed in Table 1 and MySQL has 12 tables. Opinion: claiming students' communication issue is solved without a student survey.",
          "Fact: Telegram is terrible. Opinion: 22 tests passed.",
          "Fact: Sig. = 0.103. Opinion: Laravel was used.",
          "12 tables is an author opinion."
        ],
        ans: 0,
        right: "Table 1 rows and 12 DB tables are Facts; claiming students benefit without asking students is an Opinion.",
        wrong: ["", "Swapped.", "Sig. 0.103 is Article 5.", "12 DB tables are a verifiable Fact."],
        indoTip: "22 tes Succeed & 12 tabel MySQL = Fakta; klaim masalah mahasiswa beres tanpa survei = Opini."
      },
      {
        img: "assets/papers/quiz/q_art9_1.jpg",
        q: "Look at this Abstract crop from Article 9: identify Box [A] and Box [B].",
        opts: [
          "Box [A] gives the Problem (WhatsApp/Telegram excessive stacking hides info); Box [B] gives the Main Idea (PHP Laravel web system + MySQL)",
          "Box [A] gives the Conclusion; Box [B] gives References",
          "Box [A] is Black Box testing; Box [B] is Visual Basic",
          "Box [A] is Quasi-experimental; Box [B] is Kinect"
        ],
        ans: 0,
        right: "Say it: 'Box [A] explains that WhatsApp and Telegram caused excessive message stacking, and Box [B] states the main solution—building a Laravel and MySQL web portal.'",
        wrong: ["", "Both sit inside the Page 1 Abstract.", "Visual Basic is Art. 7.", "Quasi is Art. 5; Kinect is Art. 2."],
        indoTip: "Kotak [A] = Masalah pesan menumpuk di WA/Telegram; Kotak [B] = Ide Pokok membangun sistem web Laravel + MySQL."
      },
      {
        img: "assets/papers/quiz/q_art9_2.jpg",
        q: "Pointing at [ ? ] (Figure 1 Prototype Concept under 2. Method): what SDLC model must you name and describe?",
        opts: [
          "The 7-stage SDLC Prototyping model (looping from gathering needs & prototyping evaluation through coding, testing, and system use)",
          "Quasi-experimental pre-test and post-test design",
          "Cosine Similarity TF/vector angle calculation",
          "Visual Basic desktop flowchart"
        ],
        ans: 0,
        right: "Say it: 'Section 2 uses a 7-stage SDLC Prototyping model—you gather needs, build and evaluate a prototype, write Laravel code, test it, and deploy.'",
        wrong: ["", "Art. 5.", "Art. 1.", "Art. 7."],
        indoTip: "Kotak [?] = diagram 7 tahap SDLC model Prototyping di Bagian 2 (Method)."
      },
      {
        img: "assets/papers/quiz/q_art9_3.jpg",
        q: "Compare Box [A] (Use Case Diagram) and Box [B] (Class Diagram) on Page 4: what architecture details do they prove?",
        opts: [
          "Box [A] shows 1 actor (Admin) filtering posts for dosen, karyawan, and mahasiswa; Box [B] models 5 Laravel MVC controller classes",
          "Box [A] shows 3 payroll actors and Box [B] shows 7 SQL Server tables",
          "Box [A] shows 6 women and Box [B] shows 18 keywords",
          "Box [A] shows 25 Kinect joints and Box [B] shows Table 2"
        ],
        ans: 0,
        right: "Say it: 'Box [A] is the Use Case with only the Admin actor targeting lecturers, staff, and students; Box [B] is the 5-class diagram guiding Laravel controllers.'",
        wrong: ["", "3 actors + 7 tables is Article 7.", "Article 1.", "Article 2."],
        indoTip: "Kotak [A] = Use Case (1 aktor Admin saring dosen/karyawan/mahasiswa); Kotak [B] = Class Diagram (5 class controller Laravel)."
      },
      {
        img: "assets/papers/quiz/q_art9_4.jpg",
        q: "Look closely at this real Page 5 snippet ([ ? ]): what copy-paste editing error should a critical reader spot immediately?",
        opts: [
          "The screenshot shows the AdminInfoTI Login page (as described above), yet the caption wrongly repeats 'Figure 5 Database details'",
          "The text tests 30 fourth-grade students",
          "The screenshot uses Microsoft Excel",
          "It flips 0 = similar and 1 = not similar"
        ],
        ans: 0,
        right: "Say it: 'If we critique Figure 5, the picture and text clearly show the AdminInfoTI login page, but its caption accidentally still says Database details.'",
        wrong: ["", "Art. 5.", "Art. 7.", "Art. 1."],
        indoTip: "Temuan kritis Gambar 5: gambar & paragraf jelas menunjukkan halaman Login AdminInfoTI, tapi caption-nya salah ketik masih 'Database details'."
      },
      {
        img: "assets/papers/quiz/q_art9_5.jpg",
        q: "On Page 10 (last page), distinguish Box [A], Box [B], and Box [C], plus one Group 4 limit of Box [A]:",
        opts: [
          "[A] is Functional Test Row 22 ('Succeed' on 22/22 Admin actions, but no student survey); [B] is 4. Conclusion; [C] is References",
          "[A] is Abstract; [B] is Method; [C] is Title",
          "[A] proves p < 0.05; [B] proves <10% error; [C] is Excel",
          "[A], [B], and [C] are all part of 1. Introduction"
        ],
        ans: 0,
        right: "Say it: 'Box [A] proves all 22 Admin test cases succeeded, Box [B] is the Conclusion, and Box [C] is References—just remember students were never surveyed.'",
        wrong: ["", "Abstract, Title, and Method are on Pages 1–3.", "Mixes Articles 5, 2, and 7.", "These sit at the very end of the paper (Page 10)."],
        indoTip: "[A] = akhir Tabel 1 (semua 22 skenario Admin 'Succeed', tapi belum survei mahasiswa); [B] = Kesimpulan; [C] = Daftar Referensi."
      }
    ]
  }
};
