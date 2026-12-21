window.UCP_DATA = {
  schedule: {
    course: "TI507 — English for Academic Reading",
    date: "Tuesday, 22 December 2026",
    room: "Mr. Harris's Room (in front of Department Office)",
    group: "Group 4 • 08:15 WIB (Standby 08:00 WIB)",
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
      "Group representative draws 1 paper scroll to decide the article (from Article 1, 2, 5, 7, or 9).",
      "Each member receives 1 oral question from the examiner.",
      "You get 4 minutes to prepare your thoughts (roughly 10 minutes total per group).",
      "Stand up after 4 minutes and explain your answer clearly in simple English."
    ]
  },

  nav: [
    { id: "home", href: "index.html", label: "🏠 Home", theme: "slate" },
    { id: "brief", href: "aturan-ujian.html", label: "📋 Aturan", theme: "slate" },
    { id: "meth", href: "metode-dan-istilah.html", label: "📖 Metode", theme: "teal" },
    { id: "art1", href: "artikel-1.html", label: "🔵 Art 1", theme: "blue" },
    { id: "art2", href: "artikel-2.html", label: "🩵 Art 2", theme: "cyan" },
    { id: "art5", href: "artikel-5.html", label: "🟢 Art 5", theme: "green" },
    { id: "art7", href: "artikel-7.html", label: "🟣 Art 7", theme: "purple" },
    { id: "art9", href: "artikel-9.html", label: "🟠 Art 9", theme: "orange" },
    { id: "interview", href: "wawancara-penguji.html", label: "👨‍🏫 Wawancara", theme: "slate" }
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
      shortHook: "Website Cari Jodoh Ta'aruf ('Syari'ah Mate')",
      kidAnalogy: "Ibarat mesin comblang otomatis! Dulu panitia ta'aruf membaca chat WhatsApp satu per satu untuk mencocokkan biodata cowok dan cewek. Sekarang website langsung menghitung kecocokan kata kunci mereka dan memberi skor persenan (paling cocok 90%).",
      problem: "Panitia Forum Ta'aruf Padi Melati masih menerima biodata dan kriteria pasangan lewat WhatsApp. Mencocokkan secara manual memakan waktu lama dan menyulitkan pengurus.",
      mainIdea: "Membangun website bernama 'Syari'ah Mate' memakai PHP + MySQL dan algoritma Cosine Similarity untuk menghitung tingkat kemiripan kriteria pasangan secara cepat.",
      method: "System Development (membuat website) + perhitungan matematis Cosine Similarity pada 18 kata kunci. Bukan eksperimen kuasi kelas!",
      steps: [
        "1. Case folding: mengubah semua huruf menjadi huruf kecil.",
        "2. Tokenizing / Parsing: memecah kalimat menjadi kata-kata terpisah.",
        "3. Stop word removal: membuang kata sambung yang tidak penting.",
        "4. Stemming: mengubah kata berimbuhan menjadi kata dasar."
      ],
      results: [
        "Menguji Pria A melawan 6 kandidat wanita (B1–B6) pada 18 kata kunci.",
        "Skor tertinggi: Wanita B2 = 0.897085 (90%), diikuti B1 (89%), B3 (80%), B4 (76%), B5 (74%), dan B6 (64%).",
        "Aturan Privasi Ta'aruf: Peserta hanya mendaftar; hanya Admin yang boleh melihat halaman DATA COCOK dan menghubungi pasangan.",
        "Pengujian fungsional memakai Black Box testing dan berjalan valid."
      ],
      flaws: [
        "Salah ketik (typo) di halaman 2: menulis '0 = similar, 1 = not similar', padahal rumus Cosine Similarity yang benar berarti nilai mendekati 1 = paling mirip.",
        "Ketidakkonsistenan jumlah kandidat: teks menyebut '5 women' / '6. Fifth woman', padahal Tabel 1–3 menghitung 6 kandidat wanita (B1–B6)."
      ],
      factVsOpinion: {
        fact: "Kandidat wanita B2 meraih skor Cosine Similarity tertinggi 0.897085 (90%) dibandingkan B1–B6.",
        opinion: "Menilai pencocokan lewat WhatsApp sangat lambat dan sulit tanpa menyertakan tabel berapa menit waktu yang habis secara manual."
      },
      vocab: [
        ["Prospective spouse", "Calon suami / istri"],
        ["Compatibility", "Kecocokan"],
        ["Manual matching", "Mencocokkan satu per satu dengan tangan"],
        ["Text preprocessing", "Pembersihan kata sebelum dihitung"],
        ["Black Box testing", "Tes klik tombol & input tanpa buka kode"]
      ],
      sayQ1: "Article 1 is about a ta'aruf matchmaking website called Syari'ah Mate. Before this system, leaders used WhatsApp to match biodata by hand, which was slow. So, the authors built a PHP and MySQL website to help the admin find suitable partners faster.",
      sayQ1Id: "Artikel 1 tentang web jodoh ta'aruf bernama Syari'ah Mate. Dulu pengurus pakai WhatsApp untuk mencocokkan biodata secara manual sehingga lambat. Jadi penulis membangun web PHP dan MySQL agar admin cepat mencari pasangan cocok.",
      sayQ2: "They built a website using 4 text preprocessing steps and Cosine Similarity across 18 keywords. Female candidate B2 got the highest match score at 90 percent (0.897), and the site passed Black Box testing. One weakness is a typo on page 2 saying 0 means similar, plus writing 5 women instead of 6.",
      sayQ2Id: "Mereka membuat web dengan 4 tahap pembersihan teks & Cosine Similarity atas 18 kata kunci. Kandidat B2 meraih skor tertinggi 90% (0.897), dan lulus tes Black Box. Kelemahannya ada typo di hal. 2 tertulis 0 = mirip, serta salah tulis 5 vs 6 wanita."
    },

    art2: {
      num: 2,
      pageNum: "Page 2",
      color: "#0e7490",
      theme: "cyan",
      title: "Applicability of a Single Depth Sensor in Real-Time 3D Virtual Dressing Room Using Kinect Sensor",
      authors: "Sasadara B. Adikari, Naleen C. Ganegoda, Ravinda G. N. Meegama, Indika L. Wanniarachchi (Sri Lanka, Hindawi 2020)",
      place: "University of Sri Jayewardenepura, Sri Lanka",
      shortHook: "Ruang Ganti Baju 3D AR (1 Sensor Kinect V2)",
      kidAnalogy: "Ibarat cermin ajaib di toko baju! Kamu cukup berdiri merentangkan tangan (bentuk huruf T) selama 5 detik menghadap kamera lalu 5 detik membelakangi kamera. Cermin langsung mengukur badanmu, memilihkan ukuran baju (XXS–XXL), dan menempelkan baju 3D di tubuhmu saat kamu mengayunkan tangan!",
      problem: "Toko baju online hanya memajang foto 2D sehingga pembeli tidak tahu pas atau tidak. Selain itu, penelitian lama yang memakai 1 kamera belum mengukur 5 keliling tubuh 3D (dada, pinggang, pinggul, paha, lutut).",
      mainIdea: "Menggunakan hanya 1 sensor kedalaman Microsoft Kinect V2 untuk mengukur panjang tubuh dan 5 keliling tubuh 3D, memilih ukuran otomatis (XXS–XXL), dan menampilkan baju 3D real-time di Unity3D.",
      method: "System Engineering (C# WPF + Unity3D + 3D Max + Azure Face API) + Evaluasi Kuantitatif (% Relative Error membandingkan Kinect vs meteran pita pada 11 pria).",
      steps: [
        "1. Pengguna pose T-pose 5 detik menghadap sensor + 5 detik membelakangi sensor (C# WPF).",
        "2. Sistem melacak 25 titik sendi tulang (skeleton joints) untuk panjang & mengambil median 5 keliling tubuh untuk membuang noise.",
        "3. Azure Face API menebak gender; model baju 3D dari 3D Max (Bone IK Chain .fbx) dipasang di Unity3D.",
        "4. Ukuran baju unisex (XXS–XXL) dipilih dari keliling terbesar; ganti baju pakai usapan tangan kiri/kanan; keluar otomatis setelah 10 detik."
      ],
      results: [
        "Diuji pada 11 subjek pria (M1–M11) dibandingkan dengan pita meteran manual (Tabel 2).",
        "Semua rata-rata error di bawah 10%: Bahu 2.86%, Lengan 3.05%, Inseam 3.63%, Pinggul 4.22%, Leher-pinggul 4.39%, Dada 4.76%, Paha 6.3%, Pinggang 6.46%, dan Lutut 8.22%."
      ],
      flaws: [
        "3 Penyebab Error Besar (Gambar 12–14): (1) Memakai baju terlalu longgar/berkerut (baggy) melebarkan batas badan, (2) T-pose tidak rapi membuat lengan terukur sebagai dada, (3) Benda hitam mengilap seperti sabuk kulit gagal memantulkan sinar inframerah (IR).",
        "Tabel uji akurasi kuantitatif hanya mengetes 11 subjek pria (tidak ada tabel uji subjek wanita)."
      ],
      factVsOpinion: {
        fact: "Rata-rata kesalahan pengukuran pada 11 pria semuanya di bawah 10% (mulai dari 2.86% bahu hingga 8.22% lutut).",
        opinion: "Menyatakan solusi 1 kamera ini sangat praktis dan menarik bagi pembeli online tanpa menyurvei pembeli toko nyata."
      },
      vocab: [
        ["Depth sensor", "Kamera pengukur jarak/kedalaman"],
        ["Body perimeter", "Ukuran keliling dada/pinggang/pinggul/paha/lutut"],
        ["Relative error", "Persentase selisih salah vs meteran"],
        ["Baggy clothes", "Baju kedodoran / terlalu longgar"],
        ["Hand-swipe gesture", "Gerakan usap tangan ke kiri/kanan"]
      ],
      sayQ1: "Article 2 is about a real-time 3D Virtual Dressing Room using one Kinect V2 depth sensor. The user holds a T-pose for 5 seconds front and 5 seconds back so the C# WPF app measures 25 skeleton joints and 5 body perimeters. Then Unity3D selects the size automatically and switches 3D clothes with hand-swipe gestures.",
      sayQ1Id: "Artikel 2 tentang ruang ganti baju 3D real-time pakai 1 sensor Kinect V2. Pengguna berdiri T-pose 5 detik depan & 5 detik belakang sehingga C# WPF mengukur 25 sendi & 5 keliling tubuh. Lalu Unity3D memilih ukuran otomatis dan ganti baju pakai usapan tangan.",
      sayQ2: "They tested the system on 11 male subjects against a tape measure, and all average errors were under 10 percent (2.86% to 8.22%). However, errors happen when users wear baggy clothes, hold an improper T-pose, or wear shiny black belts that infrared light misses.",
      sayQ2Id: "Mereka menguji pada 11 pria dibanding pita meteran, dan semua rata-rata error di bawah 10% (2.86% sampai 8.22%). Namun error muncul saat pakai baju longgar, T-pose salah, atau pakai sabuk hitam mengilap yang tidak terbaca inframerah."
    },

    art5: {
      num: 5,
      pageNum: "Page 3",
      color: "#15803d",
      theme: "green",
      title: "Implementation of Computer-Assisted Instruction with Concrete-Pictorial-Abstract Approach for Elementary School Fraction",
      authors: "Arif Ahmad Fadlil, Dwijoko Purbohadi, Slamet Riyadi (UMY, 2023)",
      place: "SDN 1 Sukerejo, Boyolali (Kelas 4–6 SD)",
      shortHook: "Aplikasi Belajar Pecahan Anak SD (CAI + CPA)",
      kidAnalogy: "Ibarat membandingkan 2 kelas anak SD saat belajar pecahan (seperti 1/2 kue atau 3/4 pizza): Kelas A belajar pakai aplikasi bergambar dan benda nyata (CPA), sedangkan Kelas B hanya mendengarkan guru berceramah. Lalu skor ujian keduanya diadu!",
      problem: "Saat sekolah online masa pandemi, survei dan wawancara guru serta siswa kelas 4–6 di SDN 1 Sukerejo Boyolali menunjukkan materi pecahan paling susah dipahami jika guru hanya mengajar langsung tanpa media visual.",
      mainIdea: "Menguji apakah aplikasi pembelajaran komputer (CAI) berbasis pendekatan CPA (Concrete-Pictorial-Abstract) dan Teori Dual Coding Paivio (menggabungkan kata + gambar) membantu siswa SD memahami pecahan lebih baik.",
      method: "KUANTITATIF KUASI-EKSPERIMEN (satu-satunya artikel yang tertulis eksplisit 'quantitative quasi-experimental method') memakai random sampling: 30 siswa tanpa aplikasi vs 30 siswa pakai aplikasi (df = 29), dihitung dengan uji-t SPSS.",
      steps: [
        "1. Survei & wawancara awal siswa kelas 4–6 serta guru untuk mencari bab tersulit (hasilnya: pecahan).",
        "2. Konsep belajar CPA 3 tahap: Concrete (benda nyata) → Pictorial (gambar) → Abstract (angka/simbol).",
        "3. Uji reliabilitas kuesioner 4 item (Tabel 3): Cronbach's Alpha = 0.870 (reliabel).",
        "4. Uji Pre-test (awal) lalu Post-test (akhir) pada kelompok kontrol (30 anak) vs eksperimen CAI (30 anak)."
      ],
      results: [
        "Pre-test (Tabel 1 & 4): Kontrol = 76.33 vs CAI = 76.00 (Sig. = .813 → kemampuan awal seimbang).",
        "Post-test (Tabel 2 & 5): Tanpa CAI = 85.67 vs Dengan CAI = 87.00.",
        "Penulis mengklaim kenaikan 20% dan keunggulan 2% atas metode tradisional."
      ],
      flaws: [
        "KELEMAHAN STATISTIK KRITIS: Di Tabel 2 SPSS, nilai Sig. = 0.103 (> 0.05)! Artinya secara ilmu statistik, beda antara 87.00 dan 85.67 TIDAK signifikan secara statistik.",
        "Angka tidak konsisten: paragraf Subbab 2.1 menulis p-value 0.030, 0.083, 0.013, 0.055 yang sama sekali berbeda dengan output tabel SPSS (.813 dan .103).",
        "Artikel tidak menampilkan screenshot antarmuka aplikasi matematikanya."
      ],
      factVsOpinion: {
        fact: "Rata-rata Post-test grup CAI 87.00 vs non-CAI 85.67, Cronbach's Alpha = 0.870, dan Tabel 2 mencatat Sig. = 0.103.",
        opinion: "Menyebut cara mengajar langsung terlalu membosankan ('excessively dull') dan mengklaim media CAI pasti efektif meski Sig. > 0.05."
      },
      vocab: [
        ["Quasi-experimental", "Uji banding 2 kelas nyata di sekolah"],
        ["Fractions", "Bilangan pecahan (1/2, 3/4)"],
        ["Pre-test / Post-test", "Tes sebelum & sesudah belajar"],
        ["Statistically significant", "Beda yang terbukti sah secara statistik (p < 0.05)"],
        ["Excessively dull", "Terlalu membosankan (opini penulis)"]
      ],
      sayQ1: "Article 5 is about a computer learning application for elementary school fractions using the CPA approach. It uses a quantitative quasi-experimental method. The authors compared 30 students without the app and 30 students using the app at SDN 1 Sukerejo Boyolali.",
      sayQ1Id: "Artikel 5 tentang aplikasi belajar pecahan SD memakai pendekatan CPA. Metodenya kuantitatif kuasi-eksperimen. Penulis membandingkan 30 siswa tanpa aplikasi dan 30 siswa pakai aplikasi di SDN 1 Sukerejo Boyolali.",
      sayQ2: "Both groups started near 76 in the pre-test. In the post-test, the app group scored 87.00 versus 85.67 without the app, and Cronbach's Alpha was 0.870. However, a big weakness is that Table 2 shows Sig. = 0.103, which is greater than 0.05, so the result is not statistically significant.",
      sayQ2Id: "Kedua grup mulai mirip di sekitar 76 saat pre-test. Di post-test grup aplikasi meraih 87.00 dibanding 85.67 tanpa aplikasi, dengan Alpha 0.870. Namun kelemahan besarnya Tabel 2 mencatat Sig. = 0.103 (> 0.05) sehingga belum signifikan secara statistik."
    },

    art7: {
      num: 7,
      pageNum: "Page 4",
      color: "#6d28d9",
      theme: "purple",
      title: "Development of Desktop-Based Employee Payroll: A Case Study on PT. Bio Pilar Utama",
      authors: "Bayu Dwiki Alfia, Asroni, Slamet Riyadi, Mosiur Rahaman (UMY & Asia University Taiwan, 2023)",
      place: "PT. Bio Pilar Utama (Supplier Pengolahan Air Limbah Industri)",
      shortHook: "Aplikasi Gaji Payroll Desktop (Visual Basic + SQL Server)",
      kidAnalogy: "Ibarat mesin kasir khusus hitung gaji karyawan pabrik! Sebelumnya admin mencatat di buku tulis dan menghitung di Excel yang sering salah rumus dan melebihi batas file. Sekarang tinggal klik di komputer kantor, gaji dan pajak langsung beres dan slip gaji tercetak!",
      problem: "Pencatatan data di buku tulis dan perhitungan gaji memakai Microsoft Excel memicu 4 masalah: (1) kesalahan rumus manual, (2) keterbatasan ukuran file, (3) data karyawan belum lengkap, dan (4) rumitnya menghitung pajak penghasilan (PPh 21).",
      mainIdea: "Merancang dan membangun aplikasi penggajian (payroll) desktop offline memakai Microsoft Visual Basic dan SQL Server sesuai SOP PT. Bio Pilar Utama.",
      method: "Case Study & System Development (non-statistik) berdasarkan observasi SOP perusahaan dan perancangan diagram UML.",
      steps: [
        "1. Mengidentifikasi 4 masalah utama proses penggajian berbasis Excel & buku di bagian Finance/Admin.",
        "2. Mendesain Use Case Diagram dengan 3 aktor: Admin, Administration, dan Finance admin.",
        "3. Mendesain Class Diagram dengan 7 tabel SQL Server: user, karyawan, jabatan, departemen, gaji, pendapatan, potongan.",
        "4. Membuat tampilan aplikasi desktop offline di Microsoft Visual Basic."
      ],
      results: [
        "Menghilangkan perhitungan pajak penghasilan (PPh 21) manual.",
        "Menyimpan data master karyawan, jabatan, departemen, pendapatan, dan potongan secara terpusat.",
        "Mampu mencetak slip gaji dan laporan penggajian bulanan secara cepat."
      ],
      flaws: [
        "TIDAK ADA TABEL PENGUJIAN! Artikel hanya menampilkan screenshot menu layar (login, karyawan, gaji, cetak slip) tanpa uji Black Box atau uji akurasi rumus pajak.",
        "Hanya berjalan sebagai aplikasi desktop offline di komputer lokal (tidak berbasis web/cloud)."
      ],
      factVsOpinion: {
        fact: "Dibangun memakai Visual Basic & SQL Server, dirancang dengan 3 aktor Use Case dan 7 tabel database pada Class Diagram.",
        opinion: "Mengklaim sistem membuat staf puas dan laporan cepat tanpa melampirkan bukti hasil survei pengguna maupun tabel uji coba."
      },
      vocab: [
        ["Payroll system", "Sistem penggajian karyawan"],
        ["Income tax (PPh 21)", "Pajak penghasilan karyawan"],
        ["File size limits", "Batas maksimal ukuran file Excel"],
        ["Pay slip", "Lembar bukti rincian gaji"],
        ["Offline desktop", "Program lokal komputer tanpa internet"]
      ],
      sayQ1: "Article 7 is a case study about building an employee payroll system for PT. Bio Pilar Utama. Before this app, the company used paper books and Excel, which caused four problems: formula mistakes, file size limits, incomplete employee data, and difficult PPh 21 tax calculations.",
      sayQ1Id: "Artikel 7 studi kasus membangun sistem penggajian karyawan di PT. Bio Pilar Utama. Dulu mereka pakai buku & Excel, yang memicu 4 masalah: salah rumus, batas file, data belum lengkap, dan rumit hitung pajak PPh 21.",
      sayQ2: "It is an offline desktop application built with Visual Basic and SQL Server. Its UML design has 3 Use Case actors and 7 database tables. It automates income tax math and prints pay slips, but a weakness is that the paper shows screenshots only with no testing table.",
      sayQ2Id: "Ini aplikasi desktop offline dibuat pakai Visual Basic & SQL Server. Desain UML-nya punya 3 aktor Use Case & 7 tabel database. Sistem mengotomatiskan pajak dan cetak slip gaji, tapi kelemahannya hanya pamer screenshot tanpa tabel pengujian."
    },

    art9: {
      num: 9,
      pageNum: "Page 5",
      color: "#c2410c",
      theme: "orange",
      title: "Laravel Framework-Based Information System of Information Technology Department, UMY",
      authors: "Musyary, Aprilia Kurniati, Cahya Damarjati (UMY, 2023)",
      place: "Prodi Teknologi Informasi (Department of IT), UMY",
      shortHook: "Web Pengumuman Prodi TI UMY (Laravel MVC)",
      kidAnalogy: "Ibarat papan mading digital pintar kampus! Kalau pakai grup WhatsApp/Telegram, pengumuman penting sering ketimbun stiker atau obrolan teman, dan tidak bisa dikirim khusus ke dosen saja atau mahasiswa saja. Dengan web Laravel ini, admin bisa menyaring penerima agar tepat sasaran!",
      problem: "Penyebaran pengumuman Prodi TI UMY lewat WhatsApp dan Telegram mengalami 2 masalah: (1) pesan bertumpuk tenggelam oleh chat lain (excessive stacking), dan (2) tidak ada filter penerima (absence of recipient filtering).",
      mainIdea: "Membangun sistem informasi berbasis website memakai PHP framework Laravel (pola MVC) dan MySQL sehingga Admin dapat mengelola dan menyaring target pengumuman dengan rapi.",
      method: "System Development memakai model SDLC Prototyping (7 tahap berulang), pola arsitektur MVC, dan uji fungsional 22 skenario.",
      steps: [
        "1. Mengikuti 7 tahap SDLC Prototyping (dari komunikasi kebutuhan prodi hingga evaluasi sistem).",
        "2. Merancang Use Case hanya 1 aktor (Admin) dan Class Diagram berisi 5 class.",
        "3. Membangun database MySQL bernama info_proditi berisi 12 tabel di Laravel MVC.",
        "4. Menambahkan fitur filter penerima: dosen, karyawan, atau mahasiswa."
      ],
      results: [
        "Tabel 1 menguji 22 skenario fungsional Admin (login, CRUD informasi, pencarian berita, unduh file, tambah penerima).",
        "Seluruh 22 dari 22 skenario berstatus 'Succeed' (100% berhasil berfungsi)."
      ],
      flaws: [
        "Seluruh 22 tes hanya memeriksa fitur di sisi Admin — belum ada survei kepuasan kepada mahasiswa maupun dosen apakah mereka terbantu.",
        "Kesalahan ketik label gambar: Figure 5 tertukar diberi keterangan 'Database details' padahal menunjukkan detail informasi."
      ],
      factVsOpinion: {
        fact: "Dibangun memakai Laravel MVC dengan 12 tabel MySQL (info_proditi), dan 22 dari 22 skenario uji di Tabel 1 berstatus Succeed.",
        opinion: "Menyimpulkan web jauh lebih efektif menyebarkan informasi ke civitas dibanding WA/Telegram tanpa bukti kuesioner mahasiswa/dosen."
      },
      vocab: [
        ["Excessive stacking", "Pesan penting ketumpuk chat lain"],
        ["Recipient filtering", "Menyaring penerima pesan tertentu"],
        ["Prototyping model", "Membuat rancangan bertahap & disempurnakan"],
        ["Functional testing", "Tes mencoba semua fitur tombol aplikasi"],
        ["Succeed", "Uji skenario berhasil dijalankan"]
      ],
      sayQ1: "Article 9 is about building a website information system for the IT Department at UMY. It solves two problems of WhatsApp and Telegram: messages suffer from excessive stacking under other chats, and admins cannot filter specific recipients like lecturers, staff, or students.",
      sayQ1Id: "Artikel 9 tentang web sistem informasi Prodi TI UMY. Ini mengatasi 2 masalah WA dan Telegram: pesan ketumpuk chat lain, dan tidak ada filter untuk memilih penerima khusus seperti dosen, karyawan, atau mahasiswa.",
      sayQ2: "They used the 7-stage SDLC Prototyping model, PHP Laravel MVC, and a 12-table MySQL database called info_proditi. In Table 1, all 22 functional test cases for the admin succeeded. However, a weakness is that they did not survey students or lecturers.",
      sayQ2Id: "Mereka memakai metode SDLC Prototyping 7 tahap, framework Laravel MVC, dan database MySQL 12 tabel bernama info_proditi. Di Tabel 1 semua 22 tes fitur admin berhasil. Namun kelemahannya mereka belum menyurvei kepuasan mahasiswa atau dosen."
    }
  },

  quizzes: {
    meth: [
      {
        q: "What is the simplest difference between Quantitative and Qualitative research?",
        opts: [
          "Quantitative uses interviews only; Qualitative uses SPSS formulas",
          "Quantitative uses numbers and statistics; Qualitative uses words, interviews, and observations",
          "Quantitative has no participants; Qualitative needs 1,000 people",
          "Both methods are completely identical"
        ],
        ans: 1,
        right: "Quantitative = main angka, skor, persen, & statistik (contoh: nilai 87.00 atau error 2.86%). Qualitative = non-angka berupa wawancara, cerita, atau aturan SOP.",
        wrong: [
          "Terbalik total! Wawancara & cerita itu Kualitatif, sedangkan rumus SPSS itu Kuantitatif.",
          "",
          "Salah, penelitian Kuantitatif justru butuh sampel angka (misal 30 vs 30 siswa), dan Kualitatif bisa hanya beberapa narasumber.",
          "Salah, keduanya berbeda di jenis data utama: angka (kuanti) vs kata/observasi (kuali)."
        ]
      },
      {
        q: "In simple terms, what does 'Quasi-Experimental' mean in Article 5?",
        opts: [
          "Comparing two real school classes where students cannot be 100% strictly controlled like in a lab",
          "A research study without any pre-test or post-test",
          "An experiment using only one single student",
          "Testing clothes inside a 3D depth camera"
        ],
        ans: 0,
        right: "Siswa di sekolah sungguhan tidak bisa dikurung/diacak mutlak seperti bahan kimia di laboratorium, jadi membandingkan 2 kelas (pakai app vs tidak) disebut eksperimen semu (quasi-experimental).",
        wrong: [
          "",
          "Salah, Artikel 5 justru memakai pre-test (76.33 vs 76.00) dan post-test (85.67 vs 87.00).",
          "Salah, Artikel 5 mengetes 30 siswa kelompok kontrol + 30 siswa kelompok eksperimen.",
          "Salah, kamera 3D ada di Artikel 2, bukan kuasi-eksperimen Artikel 5."
        ]
      },
      {
        q: "Among all 5 articles (1, 2, 5, 7, 9), which article is purely labeled a Quantitative Quasi-Experimental study?",
        opts: [
          "Article 1 and Article 7",
          "Article 9 only",
          "Article 5 only",
          "Article 2 only"
        ],
        ans: 2,
        right: "Hanya Artikel 5 (Aplikasi Pecahan SD) yang di bagian Method tertulis eksplisit: 'quantitative quasi-experimental method' dengan SPSS.",
        wrong: [
          "Artikel 1 dan 7 fokus membuat aplikasi (System Development), bukan uji eksperimen dua kelas.",
          "Artikel 9 memakai SDLC Prototyping (membangun website Laravel), bukan eksperimen kelas.",
          "",
          "Artikel 2 membuat sistem 3D AR lalu menghitung % error pada 11 pria (bukan uji banding 2 kelompok quasi-eksperimen)."
        ]
      },
      {
        q: "Which articles mainly focus on building software (System Development) rather than classroom experiments?",
        opts: [
          "Articles 1, 7, and 9",
          "Only Article 5",
          "Only Article 2",
          "None of the 5 articles build software"
        ],
        ans: 0,
        right: "Artikel 1 (web ta'aruf PHP), Artikel 7 (payroll desktop VB), dan Artikel 9 (web Laravel) semuanya fokus merancang & membangun aplikasi sistem informasi.",
        wrong: [
          "",
          "Artikel 5 justru fokus menguji efektivitas aplikasi di kelas SD (kuasi-eksperimen), bukan paparan arsitektur sistem/UML.",
          "Artikel 2 memang membangun ruang ganti 3D, tapi bukan satu-satunya — Artikel 1, 7, 9 adalah inti System Development.",
          "Salah besar, hampir semua artikel kita buatan anak IT yang membangun aplikasi!"
        ]
      },
      {
        q: "What is 'Black Box testing' used in Articles 1 and 9?",
        opts: [
          "Testing buttons, login, and user features to check if outputs work without reading the source code",
          "Putting a smartphone inside a dark black cardboard box",
          "Measuring student math scores with Cronbach's Alpha",
          "Scanning a black leather belt with an infrared camera"
        ],
        ans: 0,
        right: "Black Box testing artinya penguji mencoba fitur aplikasi dari luar (klik login, simpan, cari, cetak) seperti pengguna biasa tanpa membongkar baris kode.",
        wrong: [
          "",
          "Haha jebakan harfiah! 'Black Box' bukan kotak kardus hitam, melainkan istilah IT uji fungsi luar aplikasi.",
          "Itu uji statistik reliabilitas di Artikel 5, bukan pengujian tombol aplikasi.",
          "Itu kendala sensor inframerah Kinect di Artikel 2, bukan Black Box testing."
        ]
      },
      {
        q: "Which role does 'Qualitative' data play inside Articles 1, 5, and 7?",
        opts: [
          "Early interviews, meetings, or SOP observation to understand the problem before building or testing",
          "Calculating Cosine Similarity matrices with 18 keywords",
          "Running SPSS t-tests with Sig. = 0.103",
          "Measuring shoulder and knee errors in inches"
        ],
        ans: 0,
        right: "Di awal penelitian, penulis rapat/wawancara pengurus ta'aruf (Art 1), wawancara guru & murid (Art 5), dan cek SOP pabrik (Art 7) — ini proses kualitatif non-statistik untuk menemukan masalah.",
        wrong: [
          "",
          "Hitungan vektor & skor kemiripan di Artikel 1 bersifat matematis/kuantitatif.",
          "Uji statistik t-test SPSS jelas termasuk metode Kuantitatif.",
          "Pengukuran panjang tubuh dalam inci & % error di Artikel 2 adalah angka kuantitatif."
        ]
      },
      {
        q: "For Group 4's topic (Facts vs. Opinions), which statement below is a verified FACT from the 5 papers?",
        opts: [
          "Direct teaching is 'excessively dull' (too boring)",
          "WhatsApp matching is super stressful without exception",
          "The new payroll app definitely makes every employee happy",
          "Female candidate B2 achieved a 90% (0.897) similarity score in Table 3 of Article 1"
        ],
        ans: 3,
        right: "Skor B2 = 0.897085 (90%) tercantum nyata di Tabel 3 Artikel 1, sehingga itu FAKTA yang bisa dicek ulang.",
        wrong: [
          "'Terlalu membosankan (excessively dull)' adalah penilaian perasaan subjektif penulis (OPINI).",
          "Kata 'super stressful' adalah opini tanpa angka pengukur tingkat stres.",
          "Artikel 7 tidak menyertakan survei kepuasan karyawan, jadi itu hanya klaim/opini.",
          ""
        ]
      },
      {
        q: "Which statement is an AUTHOR OPINION (subjective claim), NOT an empirical fact?",
        opts: [
          "Table 2 of Article 5 reports Sig. = 0.103",
          "All 22 Admin test cases in Article 9 passed with 'Succeed'",
          "Article 9's website fully fixes communication issues for students even though no students were surveyed",
          "Article 7's Class Diagram contains 7 database tables"
        ],
        ans: 2,
        right: "Karena Tabel 1 Artikel 9 hanya menguji fitur Admin dan TIDAK pernah menyurvei mahasiswa/dosen, menyebut web itu sudah mengatasi masalah bagi mahasiswa adalah argumen/opini penulis!",
        wrong: [
          "Sig. = 0.103 tercetak nyata di Tabel 2 SPSS Artikel 5 — itu FAKTA.",
          "22 tes fungsional Admin berstatus Succeed tercatat lengkap di Tabel 1 Artikel 9 — itu FAKTA.",
          "",
          "Keberadaan 7 tabel database pada Class Diagram Artikel 7 dapat dicek langsung di diagram — itu FAKTA."
        ]
      }
    ],

    art1: [
      {
        q: "What is the main product built in Article 1?",
        opts: [
          "A desktop salary calculator for factory staff",
          "An Islamic ta'aruf matchmaking website called Syari'ah Mate",
          "A 3D Kinect virtual clothes fitting mirror",
          "An elementary school fraction math quiz app"
        ],
        ans: 1,
        right: "Artikel 1 membangun website pencocok calon pasangan ta'aruf Islami bernama Syari'ah Mate untuk Forum Ta'aruf Padi Melati.",
        wrong: [
          "Aplikasi gaji pabrik itu Artikel 7 (PT. Bio Pilar Utama).",
          "",
          "Kamera 3D baju itu Artikel 2 (Kinect V2).",
          "Aplikasi pecahan SD itu Artikel 5 (SDN 1 Sukerejo)."
        ]
      },
      {
        q: "What specific problem at Forum Ta'aruf Padi Melati pushed the authors to build Syari'ah Mate?",
        opts: [
          "Their Laravel server crashed every Monday",
          "Applicants used WhatsApp to send bios, forcing leaders to match candidates slowly by hand",
          "Microsoft Excel files hit the maximum file size limit",
          "Shiny black belts broke the infrared camera"
        ],
        ans: 1,
        right: "Pengurus kewalahan karena peserta kirim biodata & kriteria pasangan lewat WhatsApp lalu harus dicocokkan satu per satu secara manual.",
        wrong: [
          "Laravel itu dipakai di Artikel 9, bukan masalah di Artikel 1.",
          "",
          "Masalah batas file Microsoft Excel itu masalah PT. Bio Pilar Utama di Artikel 7.",
          "Masalah sabuk hitam inframerah itu di Artikel 2."
        ]
      },
      {
        q: "Which 4 text preprocessing steps clean the user criteria before calculation?",
        opts: [
          "Case folding, Tokenizing/Parsing, Stop word removal, and Stemming",
          "Login, Update, Delete, and Print Pay Slip",
          "Concrete, Pictorial, Abstract, and Post-test",
          "T-pose front, T-pose back, Azure Face API, and Hand-swipe"
        ],
        ans: 0,
        right: "Keempat langkah pembersihan teks di Artikel 1 adalah: Case folding (huruf kecil), Tokenizing/Parsing (pecah kata), Stop word removal (buang kata sambung), dan Stemming (kata dasar).",
        wrong: [
          "",
          "Itu menu operasional aplikasi payroll Artikel 7.",
          "Itu tahapan pendekatan belajar pecahan CPA di Artikel 5.",
          "Itu langkah pemindaian tubuh 3D di Artikel 2."
        ]
      },
      {
        q: "How many keywords were compared in the Cosine Similarity test, and what tech stack powered the website?",
        opts: [
          "5 keywords; Visual Basic + SQL Server",
          "18 keywords; PHP + MySQL",
          "22 keywords; Python + PostgreSQL",
          "12 keywords; Unity3D + C#"
        ],
        ans: 1,
        right: "Tabel 2 Artikel 1 membandingkan tepat 18 kata kunci (seperti beriman, mapan, ramah, romantis, dll.) di dalam website PHP dan database MySQL.",
        wrong: [
          "Visual Basic + SQL Server dipakai oleh sistem payroll Artikel 7.",
          "",
          "Bukan 22 dan bukan Python — web Artikel 1 pakai PHP + MySQL.",
          "Unity3D + C# adalah mesin game 3D di Artikel 2."
        ]
      },
      {
        q: "In Table 3 (Male A vs Female candidates), who got the highest compatibility score?",
        opts: [
          "Female B6 with 64%",
          "Female B1 with 89%",
          "Female B2 with 90% (0.897085)",
          "Female B3 with 80%"
        ],
        ans: 2,
        right: "Kandidat wanita B2 meraih skor Cosine Similarity tertinggi yaitu 0.897085 atau dibulatkan 90% (mengungguli B1 = 89%, B3 = 80%, B4 = 76%, B5 = 74%, B6 = 64%).",
        wrong: [
          "B6 justru nilai paling rendah di Tabel 3 (64%).",
          "B1 di peringkat kedua (89%), hanya selisih 1% di bawah B2.",
          "",
          "B3 berada di peringkat ketiga dengan skor 80%."
        ]
      },
      {
        q: "Why can ONLY the Admin view the 'DATA COCOK' matching page?",
        opts: [
          "Because the system runs offline without a website",
          "Because Islamic ta'aruf rules only let participants register while the Admin views matches and contacts them",
          "Because students at UMY do not have login accounts",
          "Because Table 1 test cases failed"
        ],
        ans: 1,
        right: "Sesuai konsep ta'aruf Islami, peserta cukup mendaftar & isi profil; hanya Admin yang melihat hasil kecocokan lalu menghubungi pihak terkait untuk lanjut proses ta'aruf.",
        wrong: [
          "Syari'ah Mate adalah website PHP online, bukan desktop offline.",
          "",
          "Syari'ah Mate dipakai organisasi ta'aruf Muhammadiyah Bantul, bukan web prodi UMY (Art 9).",
          "Semua fungsi lulus Black Box testing dengan hasil valid."
        ]
      },
      {
        q: "How did the authors test the functionality of the Syari'ah Mate website?",
        opts: [
          "Using Cronbach's Alpha in SPSS",
          "Using a tape measure on 11 males",
          "Using Black Box testing on system features",
          "They did not test it at all"
        ],
        ans: 2,
        right: "Subbab 4 Conclusion menyatakan website diuji memakai Black Box testing dan menghasilkan status valid.",
        wrong: [
          "Cronbach's Alpha (0.870) ada di Artikel 5.",
          "Pita meteran pada 11 pria ada di Artikel 2.",
          "",
          "Yang tidak memiliki tabel uji adalah Artikel 7, sedangkan Artikel 1 punya uji Black Box & perhitungan Cosine."
        ]
      },
      {
        q: "What two clear mistakes/typos can you point out in Article 1 during the exam?",
        opts: [
          "Sig. = 0.103 is above 0.05, and Fig. 5 is mislabeled",
          "Page 2 wrongly writes '0 = similar', and the text mentions '5 women' even though Tables 1–3 compare 6 women (B1–B6)",
          "No database was created and only 1 table exists",
          "Kinect cannot see shiny black shoes"
        ],
        ans: 1,
        right: "Kritik tajam untuk nilai plus: (1) Halaman 2 kebalik menulis 0=similar padahal Section 2 menulis dekat 1=similar; (2) Teks menulis '5 women' / '6. Fifth woman' padahal di Tabel 1–3 jelas ada 6 wanita (B1–B6)!",
        wrong: [
          "Sig. 0.103 itu kelemahan Artikel 5, dan Fig. 5 salah label itu kelemahan Artikel 9.",
          "",
          "Artikel 1 jelas memakai database MySQL.",
          "Kendala benda hitam mengilap adalah kelemahan sensor inframerah Artikel 2."
        ]
      }
    ],

    art2: [
      {
        q: "What does Article 2 build and which hardware sensor does it rely on?",
        opts: [
          "An elementary math game running on Android phones",
          "A real-time 3D AR Virtual Dressing Room using a single Microsoft Kinect V2 depth sensor",
          "A website for UMY announcements using Laravel",
          "A payroll desktop program using Visual Basic"
        ],
        ans: 1,
        right: "Artikel 2 membuktikan hanya 1 sensor kedalaman Microsoft Kinect V2 cukup untuk mengukur badan dan menempelkan baju 3D AR secara real-time.",
        wrong: [
          "Game anak SD itu Artikel 5.",
          "",
          "Web UMY itu Artikel 9.",
          "Aplikasi payroll VB itu Artikel 7."
        ]
      },
      {
        q: "What shopping problem and research gap does Article 2 solve?",
        opts: [
          "Online stores only show 2D photos, and older 1-camera studies failed to measure 3D body perimeters",
          "Committee members matched ta'aruf bios manually on WhatsApp",
          "Teachers found fractions hard to explain online",
          "Announcements got buried inside Telegram group chats"
        ],
        ans: 0,
        right: "Foto 2D toko online tidak menjamin pas di badan, sedangkan riset 1-sensor terdahulu belum mengukur 5 keliling tubuh 3D (dada, pinggang, pinggul, paha, lutut).",
        wrong: [
          "",
          "Masalah ta'aruf WhatsApp itu Artikel 1.",
          "Masalah guru matematika pecahan itu Artikel 5.",
          "Masalah pengumuman tenggelam di Telegram itu Artikel 9."
        ]
      },
      {
        q: "Exactly how must a user stand so the Kinect V2 scans their full 3D body?",
        opts: [
          "Sit on a chair for 1 minute without moving",
          "Hold a T-pose facing the camera for 5 seconds, then facing away for 5 seconds",
          "Jump up and down for 30 seconds",
          "Upload two passport photos to SQL Server"
        ],
        ans: 1,
        right: "Untuk mengambil data depan dan belakang, pengguna wajib berdiri posisi T-pose (tangan direntangkan) 5 detik menghadap sensor dan 5 detik membelakangi sensor.",
        wrong: [
          "Salah, duduk akan membuat sendi kaki & keliling pinggul/paha tertutup kursi.",
          "",
          "Melompat justru membuat sensor gagal mengunci 25 titik sendi.",
          "Artikel 2 tidak memakai SQL Server maupun upload foto."
        ]
      },
      {
        q: "How many skeleton joints and 3D body perimeters does the C# WPF module measure?",
        opts: [
          "10 joints and 2 perimeters",
          "25 skeleton joints (for lengths) and 5 3D perimeters (chest, waist, hip, thigh, knee)",
          "7 tables and 3 actors",
          "18 keywords and 4 text steps"
        ],
        ans: 1,
        right: "Kinect V2 melacak 25 sendi kerangka untuk panjang (bahu, lengan, inseam, leher-pinggul) serta mengukur 5 keliling 3D (dada, pinggang, pinggul, paha, lutut) memakai nilai median.",
        wrong: [
          "Salah jumlah, sendi Kinect V2 berjumlah 25 dan keliling tubuh berjumlah 5.",
          "",
          "7 tabel dan 3 aktor adalah struktur UML sistem payroll Artikel 7.",
          "18 keyword dan 4 langkah teks adalah milik Artikel 1."
        ]
      },
      {
        q: "How does Unity3D handle gender detection, size selection, and changing outfits?",
        opts: [
          "Admin filters users; prints pay slips",
          "Azure Face API detects gender; largest torso perimeter picks unisex size (XXS–XXL); left/right hand-swipe changes clothes",
          "Random sampling splits 30 students into two groups",
          "Cosine Similarity ranks 6 female candidates"
        ],
        ans: 1,
        right: "Unity3D memakai Azure Face API untuk gender, keliling badan atas terbesar menentukan ukuran atasan XXS–XXL, model 3D dari 3D Max (.fbx Bone IK Chain) mengikuti gerak, gestur usap tangan kiri/kanan ganti baju, dan auto-exit setelah 10 detik.",
        wrong: [
          "Itu fitur aplikasi Artikel 9 dan Artikel 7.",
          "",
          "Random sampling 30 siswa itu di Artikel 5.",
          "Cosine Similarity adalah algoritma Artikel 1."
        ]
      },
      {
        q: "What were the accuracy test results across 11 male subjects in Table 2?",
        opts: [
          "Errors reached 50% on every body part",
          "All average errors stayed below 10% (lowest: shoulder 2.86%; highest: knee 8.22%)",
          "Post-test average increased from 76.00 to 87.00",
          "22 functional test scenarios succeeded"
        ],
        ans: 1,
        right: "Saat 11 pria (M1–M11) diukur dibanding pita meteran, seluruh rata-rata kesalahan berada di bawah 10%: paling akurat di Bahu (2.86%) dan error rata-rata tertinggi di Lutut (8.22%).",
        wrong: [
          "Salah! Memang ada 1 nilai ekstrem M6 di lutut (34.07%), tapi rata-rata kesemua 11 pria tetap di bawah 10% (tepatnya 8.22%).",
          "",
          "Skor 76 ke 87 adalah hasil uji matematika siswa SD di Artikel 5.",
          "22 skenario Succeed adalah hasil uji web Laravel di Artikel 9."
        ]
      },
      {
        q: "What are the 3 main reasons big measurement errors occur in Article 2?",
        opts: [
          "Missing Excel formulas, file size limits, and PPh 21 tax",
          "Baggy/wrinkled clothes, improper T-pose, and shiny black items (like a belt) invisible to IR",
          "Excessive WhatsApp message stacking and no recipient filter",
          "Section 2.1 text mismatch and Sig. = 0.103"
        ],
        ans: 1,
        right: "Gambar 12–14 membuktikan 3 penyebab error: (1) Baju baggy/berkerut melebarkan siluet, (2) T-pose salah menyatukan lengan dengan badan, (3) Benda hitam mengilap (sabuk kulit hitam) menyerap/tidak memantulkan inframerah.",
        wrong: [
          "Itu 4 masalah Excel pabrik di Artikel 7.",
          "",
          "Itu 2 masalah chat pengumuman di Artikel 9.",
          "Itu kritik statistik Artikel 5."
        ]
      },
      {
        q: "Why is 'median' used instead of raw pixel edges when calculating body perimeters?",
        opts: [
          "To eliminate noisy outlier pixels from the depth camera image",
          "To sort Indonesian textbooks in the References section",
          "To compute Cronbach's Alpha reliability",
          "To stop WhatsApp messages from stacking"
        ],
        ans: 0,
        right: "Gambar kedalaman (depth pixel) sering punya titik noise menyimpang di tepi baju, jadi mengambil nilai tengah (median) dari irisan piksel membuat perhitungan keliling stabil.",
        wrong: [
          "",
          "Tidak ada hubungannya dengan daftar pustaka.",
          "Cronbach's Alpha untuk reliabilitas kuesioner Artikel 5.",
          "Stacking chat WhatsApp itu masalah Artikel 9."
        ]
      }
    ],

    art5: [
      {
        q: "What topic does the learning application in Article 5 teach, and at which school was it tested?",
        opts: [
          "Employee PPh 21 taxes at PT. Bio Pilar Utama",
          "Elementary school math fractions at SDN 1 Sukerejo, Boyolali",
          "Ta'aruf marriage compatibility at Forum Padi Melati",
          "Web programming using Laravel at UMY"
        ],
        ans: 1,
        right: "Artikel 5 mengembangkan & menguji aplikasi belajar pecahan (fractions) matematika anak SD di SDN 1 Sukerejo, Boyolali (kelas 4–6).",
        wrong: [
          "PPh 21 di PT. Bio Pilar Utama itu Artikel 7.",
          "",
          "Ta'aruf Bantul itu Artikel 1.",
          "Web Laravel UMY itu Artikel 9."
        ]
      },
      {
        q: "Why did the authors focus specifically on math fractions?",
        opts: [
          "Preliminary surveys and interviews with grades 4–6 students and teachers showed fractions were the hardest topic during pandemic online learning",
          "Because 2D clothing images looked flat on mobile screens",
          "Because Telegram announcements could not filter recipients",
          "Because Excel hit a file size limit"
        ],
        ans: 0,
        right: "Kuesioner kertas dan wawancara tatap muka dengan guru serta murid kelas 4–6 membuktikan pecahan paling sulit bila hanya diajarkan langsung tanpa visual.",
        wrong: [
          "",
          "Foto baju 2D itu latar belakang Artikel 2.",
          "Filter penerima Telegram itu masalah Artikel 9.",
          "Batas file Excel itu masalah Artikel 7."
        ]
      },
      {
        q: "What do 'CAI', 'CPA', and 'Paivio's Dual Coding Theory' mean in Article 5?",
        opts: [
          "CAI = computer learning media; CPA = Concrete-Pictorial-Abstract (3 stages); Paivio = combining visual + verbal memory",
          "CAI = Cosine algorithm; CPA = Class diagram; Paivio = Kinect sensor",
          "CAI = SQL Server; CPA = Visual Basic; Paivio = Laravel MVC",
          "All three are names of Excel formulas"
        ],
        ans: 0,
        right: "CAI = Computer-Assisted Instruction (media belajar berbantuan komputer); CPA = Concrete (benda nyata) → Pictorial (gambar) → Abstract (angka); Teori Paivio = otak belajar paling baik saat kata + gambar digabung.",
        wrong: [
          "",
          "Cosine ada di Artikel 1, Kinect di Artikel 2.",
          "SQL Server & VB di Artikel 7; Laravel MVC di Artikel 9.",
          "Sama sekali bukan rumus Excel."
        ]
      },
      {
        q: "Which exact research method and sample size appear in Section 2 of Article 5?",
        opts: [
          "7-stage SDLC Prototyping with 1 Admin actor",
          "Quantitative quasi-experimental method with random sampling (30 students without CAI vs 30 students with CAI; df = 29)",
          "Case study with 11 adult male subjects vs tape measure",
          "Black Box functional test on 6 female candidates"
        ],
        ans: 1,
        right: "Bagian 2. Method jelas menyebut 'quantitative quasi-experimental method' membandingkan 30 siswa kelas kontrol vs 30 siswa kelas CAI (df = N - 1 = 29).",
        wrong: [
          "SDLC Prototyping 1 aktor itu metode Artikel 9.",
          "",
          "11 pria dibanding meteran itu Artikel 2.",
          "6 kandidat wanita & Black Box itu Artikel 1."
        ]
      },
      {
        q: "What did Cronbach's Alpha (Table 3) equal, and what does it prove?",
        opts: [
          "0.103 — proving the post-test was statistically significant",
          "0.870 across 4 items — proving the survey instrument data is reliable",
          "0.897 — proving Female B2 was the best ta'aruf match",
          "2.86% — proving the Kinect shoulder length was accurate"
        ],
        ans: 1,
        right: "Tabel 3 menunjukkan Cronbach's Alpha = 0.870 dari 4 item (> 0.6/0.7 standar reliabilitas), artinya instrumen pertanyaan/data dinyatakan reliabel.",
        wrong: [
          "0.103 adalah nilai Sig. di Tabel 2 post-test (dan justru > 0.05 artinya tidak signifikan!).",
          "",
          "0.897 adalah skor Cosine Similarity B2 di Artikel 1.",
          "2.86% adalah error bahu Kinect di Artikel 2."
        ]
      },
      {
        q: "Compare the Pre-test and Post-test mean scores reported in Tables 4 & 5:",
        opts: [
          "Pre-test: 76.33 vs 76.00; Post-test: 85.67 (without CAI) vs 87.00 (with CAI)",
          "Pre-test: 10.00 vs 20.00; Post-test: 90.00 vs 95.00",
          "Pre-test: 89% vs 90%; Post-test: 22 Succeed",
          "The paper does not contain any score tables"
        ],
        ans: 0,
        right: "Awalnya kedua grup seimbang di Pre-test (76.33 kontrol vs 76.00 CAI; Sig. = .813). Di Post-test naik menjadi 85.67 (tanpa CAI) vs 87.00 (dengan CAI).",
        wrong: [
          "",
          "Angka fiktif, tidak ada di Tabel 4–5.",
          "89–90% milik Artikel 1 dan 22 Succeed milik Artikel 9.",
          "Justru Artikel 5 punya 5 tabel output SPSS lengkap (Tables 1–5)."
        ]
      },
      {
        q: "What is the biggest statistical flaw when you inspect Table 2 of Article 5 closely?",
        opts: [
          "Table 2 reports Sig. = 0.103 (> 0.05), meaning the 87.00 vs 85.67 difference is NOT statistically significant!",
          "There were only 3 female students tested",
          "The Kinect sensor could not detect fractions",
          "They forgot to include SQL Server tables"
        ],
        ans: 0,
        right: "Di statistika SPSS, hasil dianggap signifikan hanya bila Sig. < 0.05. Di Tabel 2 nilainya Sig. = .103 (> 0.05), ditambah angka teks Subbab 2.1 (0.030, 0.083, 0.013, 0.055) tidak cocok dengan tabel!",
        wrong: [
          "",
          "Sampelnya 30 siswa per kelompok (bukan 3).",
          "Kinect ada di Artikel 2, bukan Artikel 5.",
          "SQL Server dipakai di Artikel 7."
        ]
      },
      {
        q: "In Article 5, which phrase is clearly an AUTHOR OPINION rather than a numerical FACT?",
        opts: [
          "Sample size N = 30 per group with df = 29",
          "Calling direct teaching 'excessively dull' (too boring) without a boredom measurement table",
          "Pre-test mean score = 76.33 in Table 4",
          "Cronbach's Alpha = 0.870 in Table 3"
        ],
        ans: 1,
        right: "Menyebut metode pengajaran langsung sebagai 'excessively dull' (terlalu membosankan) adalah opini subjektif penulis, berbeda dengan N=30, 76.33, dan Alpha 0.870 yang merupakan fakta data.",
        wrong: [
          "N=30 dan df=29 adalah fakta angka tercatat di tabel SPSS.",
          "",
          "Nilai 76.33 adalah fakta skor terukur di Tabel 4.",
          "Alpha 0.870 adalah fakta statistik di Tabel 3."
        ]
      }
    ],

    art7: [
      {
        q: "What kind of software is built in Article 7, and for which company?",
        opts: [
          "A Laravel website for UMY's IT Department",
          "An offline desktop employee payroll information system for PT. Bio Pilar Utama",
          "A matchmaking site for Muhammadiyah Bantul",
          "An AR dressing room for clothing shops"
        ],
        ans: 1,
        right: "Artikel 7 membangun sistem informasi penggajian (payroll) karyawan berbasis desktop untuk PT. Bio Pilar Utama (supplier pengolahan air limbah industri).",
        wrong: [
          "Laravel UMY itu Artikel 9.",
          "",
          "Matchmaking Muhammadiyah itu Artikel 1.",
          "AR dressing room itu Artikel 2."
        ]
      },
      {
        q: "How did PT. Bio Pilar Utama handle employee records and salary math before this system?",
        opts: [
          "With a Laravel MVC web app and 12 MySQL tables",
          "Using paper books for data storage and manual Microsoft Excel sheets for salary calculations",
          "With a Kinect V2 camera",
          "Using WhatsApp and Telegram broadcast groups"
        ],
        ans: 1,
        right: "Sebelumnya data karyawan dicatat di buku tulis dan perhitungan gajinya masih manual menggunakan Microsoft Excel.",
        wrong: [
          "Laravel 12 tabel itu solusi Artikel 9.",
          "",
          "Kinect V2 itu Artikel 2.",
          "WhatsApp & Telegram broadcast itu masalah di Artikel 9 (dan WA biodata di Artikel 1)."
        ]
      },
      {
        q: "What 4 payroll inefficiencies are listed in Section 2 (Method) of Article 7?",
        opts: [
          "Excessive stacking, no filtering, baggy clothes, improper T-pose",
          "Formula mistakes, file size limitations, incomplete employee data, and hard income tax (PPh 21) calculation",
          "Case folding, tokenizing, stop word removal, stemming",
          "Concrete, pictorial, abstract, Cronbach's Alpha"
        ],
        ans: 1,
        right: "Bagian 2. Method merinci tepat 4 masalah: (1) Salary calculations utilizing a formula, (2) File size limitations, (3) Incomplete employee data, (4) Income tax calculation (PPh 21).",
        wrong: [
          "Gabungan masalah Artikel 9 dan Artikel 2.",
          "",
          "Itu 4 langkah pembersihan teks di Artikel 1.",
          "Itu istilah pembelajaran CPA dan statistik Artikel 5."
        ]
      },
      {
        q: "Which development tools power Article 7's desktop payroll system?",
        opts: [
          "PHP Laravel + MySQL",
          "Unity3D + Azure Face API",
          "Microsoft Visual Basic (desktop GUI) + Microsoft SQL Server (database)",
          "PHP + Cosine Similarity"
        ],
        ans: 2,
        right: "Sistem dibangun memakai Microsoft Visual Basic (berjalan offline di komputer Windows) dan SQL Server sebagai RDMS.",
        wrong: [
          "PHP Laravel + MySQL adalah stack Artikel 9.",
          "Unity3D + Azure Face API milik Artikel 2.",
          "",
          "PHP + Cosine Similarity milik Artikel 1."
        ]
      },
      {
        q: "How many actors appear in Article 7's Use Case Diagram, and who are they?",
        opts: [
          "1 actor: Admin only",
          "3 actors: Admin, Administration, and Finance admin",
          "6 actors: B1 through B6",
          "30 students in 2 classrooms"
        ],
        ans: 1,
        right: "Figure 1 Use Case Diagram memperlihatkan tepat 3 aktor: Admin, Administration, dan Finance admin.",
        wrong: [
          "1 aktor (Admin saja) adalah Use Case pada Artikel 9.",
          "",
          "B1–B6 adalah kandidat wanita di Artikel 1.",
          "30 siswa adalah sampel penelitian di Artikel 5."
        ]
      },
      {
        q: "How many database tables are designed in Article 7's Class Diagram?",
        opts: [
          "12 tables (info_proditi)",
          "7 tables (user, karyawan, jabatan, departemen, gaji, pendapatan, potongan)",
          "4 tables only",
          "25 skeleton joints"
        ],
        ans: 1,
        right: "Class Diagram Artikel 7 merancang 7 tabel: user, karyawan, jabatan, departemen, gaji, pendapatan, dan potongan.",
        wrong: [
          "12 tabel info_proditi adalah database MySQL di Artikel 9.",
          "",
          "Kurang tepat, jumlah tabel di Class Diagram-nya 7.",
          "25 sendi kerangka itu di Artikel 2."
        ]
      },
      {
        q: "What major manual headache does Conclusion say the new payroll app eliminates?",
        opts: [
          "It eliminates manual income tax (PPh 21) calculation and produces complete employee records, pay slips, and monthly reports",
          "It eliminates baggy clothes errors",
          "It eliminates WhatsApp message stacking",
          "It teaches math fractions to kids"
        ],
        ans: 0,
        right: "Bagian 4. Conclusion menekankan sistem menghapus kebutuhan menghitung pajak penghasilan manual serta mempercepat pencetakan slip gaji & laporan.",
        wrong: [
          "",
          "Baju longgar itu isu Artikel 2.",
          "Stacking WhatsApp itu Artikel 9.",
          "Pecahan SD itu Artikel 5."
        ]
      },
      {
        q: "What is the biggest scientific weakness of Article 7 as an academic paper?",
        opts: [
          "It only shows interface screenshots without any empirical testing table (like Black Box or tax accuracy proof), and is offline-only",
          "Its Sig. value is 0.103",
          "It confuses 5 women with 6 women",
          "Figure 5 is mislabeled 'Database details'"
        ],
        ans: 0,
        right: "Berbeda dari Artikel 1 (punya skor Cosine & Black Box), Artikel 2 (punya Tabel 2 error), Artikel 5 (punya SPSS), dan Artikel 9 (punya Tabel 1 22 tes), Artikel 7 tidak menyajikan tabel pengujian sama sekali — hanya screenshot menu!",
        wrong: [
          "",
          "Sig. 0.103 adalah kelemahan Artikel 5.",
          "5 vs 6 wanita adalah kelemahan Artikel 1.",
          "Salah caption Figure 5 adalah kelemahan Artikel 9."
        ]
      }
    ],

    art9: [
      {
        q: "What is Article 9 about?",
        opts: [
          "A Kinect 3D virtual dressing room",
          "A desktop payroll application for a wastewater company",
          "A website information system for the Information Technology Department at UMY using Laravel",
          "A fraction-learning mobile app for elementary students"
        ],
        ans: 2,
        right: "Artikel 9 membangun sistem informasi berbasis website menggunakan framework Laravel untuk Program Studi Teknologi Informasi (Prodi TI) UMY.",
        wrong: [
          "Ruang ganti 3D itu Artikel 2.",
          "Payroll perusahaan limbah itu Artikel 7.",
          "",
          "Aplikasi pecahan anak SD itu Artikel 5."
        ]
      },
      {
        q: "What TWO communication problems with WhatsApp and Telegram does Article 9 solve?",
        opts: [
          "File size limits and PPh 21 tax math",
          "Excessive message stacking (important info gets buried) and absence of recipient filtering",
          "Slow cosine vector matching and typo errors",
          "Baggy clothing noise and black belt IR reflection"
        ],
        ans: 1,
        right: "Pendahuluan & Abstrak jelas menyebut dua masalah: pesan bertumpuk ('excessive stacking') membuat info penting tenggelam, dan tidak ada filter penerima ('absence of filtering').",
        wrong: [
          "Batas file & PPh 21 adalah masalah Artikel 7.",
          "",
          "Cosine & typo adalah masalah di Artikel 1.",
          "Baju longgar & sabuk hitam IR adalah kendala Artikel 2."
        ]
      },
      {
        q: "Which software development model did the authors use in Section 2 of Article 9?",
        opts: [
          "Quantitative Quasi-Experimental SPSS model",
          "7-stage SDLC Prototyping model",
          "Pure Waterfall with no user evaluation",
          "Cosine Similarity mathematical modeling"
        ],
        ans: 1,
        right: "Subbab 2. Method dan Figure 1 memakai model SDLC Prototyping yang terdiri atas 7 tahapan proses (dari pengumpulan kebutuhan hingga implementasi & penggunaan sistem).",
        wrong: [
          "Kuantitatif Kuasi-Eksperimen SPSS itu Artikel 5.",
          "",
          "Makalah secara spesifik menyebut Prototyping (bukan Waterfall).",
          "Cosine Similarity adalah algoritma di Artikel 1."
        ]
      },
      {
        q: "Which web architecture pattern and database setup power the Article 9 website?",
        opts: [
          "PHP Laravel (MVC pattern) + MySQL database 'info_proditi' (12 tables)",
          "Visual Basic + SQL Server (7 tables)",
          "C# WPF + Unity3D + 3D Max",
          "Plain HTML without any database"
        ],
        ans: 0,
        right: "Aplikasi dibangun menggunakan framework PHP Laravel berpola MVC (Model-View-Controller) dan database MySQL bernama info_proditi yang memuat 12 tabel.",
        wrong: [
          "",
          "Visual Basic + SQL Server 7 tabel adalah milik Artikel 7.",
          "C# WPF + Unity3D milik Artikel 2.",
          "Website ini memakai database MySQL 12 tabel yang dikelola lewat XAMPP & HeidiSQL."
        ]
      },
      {
        q: "Who are the actors in Article 9's Use Case Diagram, and how many classes are in the Class Diagram?",
        opts: [
          "3 actors (Admin, Administration, Finance) and 7 classes",
          "1 actor (Admin / department administrator) and 5 classes",
          "6 female actors and 18 keywords",
          "30 students and 2 teachers"
        ],
        ans: 1,
        right: "Use Case (Figure 2) hanya memiliki 1 aktor yaitu Admin (pengelola info Prodi TI) yang mengendalikan CRUD & filter target, sedangkan Class Diagram berisi 5 class.",
        wrong: [
          "3 aktor dan 7 tabel adalah desain UML Artikel 7.",
          "",
          "6 wanita dan 18 keyword milik Artikel 1.",
          "30 siswa milik Artikel 5."
        ]
      },
      {
        q: "Into which target groups can the Admin filter announcements on this website?",
        opts: [
          "Brides and grooms",
          "Dosen (lecturers), karyawan (staff), and mahasiswa (students)",
          "Grade 4, 5, and 6 elementary pupils",
          "Only top executives in Taiwan"
        ],
        ans: 1,
        right: "Saat menambah informasi, Admin bisa menentukan penerima agar pengumuman hanya ditujukan ke dosen, karyawan, atau mahasiswa sesuai sasaran.",
        wrong: [
          "Calon pengantin adalah pengguna Artikel 1.",
          "",
          "Murid kelas 4–6 SD adalah peserta Artikel 5.",
          "Asia University Taiwan hanya afiliasi salah satu penulis Artikel 7, bukan target filter Artikel 9."
        ]
      },
      {
        q: "What were the functional test results reported in Table 1 of Article 9?",
        opts: [
          "Only 10 out of 22 tests passed",
          "All 22 out of 22 functional test scenarios passed with status 'Succeed' (100%)",
          "Average relative error was 4.76%",
          "Post-test score rose to 87.00 with Sig. = 0.103"
        ],
        ans: 1,
        right: "Tabel 1 (halaman 6–10) menguji 22 skenario lengkap mulai dari login, buat/edit/hapus info, cari, unduh berkas, hingga tambah penerima — dan seluruh 22 skenario berstatus 'Succeed'.",
        wrong: [
          "Salah, tidak ada skenario yang gagal — semua 22/22 berstatus Succeed.",
          "",
          "4.76% adalah rata-rata error dada Kinect di Artikel 2.",
          "87.00 dan Sig. = 0.103 adalah data Artikel 5."
        ]
      },
      {
        q: "What critical limitation and minor editorial flaw can you point out in Article 9?",
        opts: [
          "Table 1 only tested Admin workflows (no student/lecturer user survey was done), and Figure 5 is mislabeled 'Database details'",
          "Page 2 says 0 = similar instead of 1 = similar",
          "No testing table exists at all, only screenshots",
          "Baggy clothes caused errors over 10%"
        ],
        ans: 0,
        right: "Kelemahan utamanya: seluruh 22 uji coba di Tabel 1 hanya membuktikan tombol Admin bekerja, belum menyurvei mahasiswa/dosen sebagai penerima informasi. Selain itu Figure 5 tertukar labelnya menjadi 'Database details'.",
        wrong: [
          "",
          "Salah ketik 0 = similar adalah cacat di Artikel 1.",
          "Yang tidak punya tabel uji sama sekali adalah Artikel 7 (Artikel 9 punya Tabel 1 berisi 22 uji kasus).",
          "Baju longgar itu kelemahan Artikel 2."
        ]
      }
    ]
  },

  interviews: {
    art1: [
      {
        stage: "Round 1 — Topic & Problem",
        prompt: "Okay Ilham, you picked Article 1. Tell me clearly: what is this article about and what real problem did the committee have before this website?",
        opts: [
          "Article 1 is about a desktop payroll app because Excel formulas made many errors at PT. Bio Pilar Utama.",
          "Article 1 is about a ta'aruf matchmaking website called Syari'ah Mate. The problem was that leaders used WhatsApp to match biodata manually, which was slow and hard.",
          "Article 1 tests a 3D depth camera because online stores only show flat 2D photos.",
          "Article 1 builds an announcement site because Telegram group chats bury department news."
        ],
        ans: 1,
        praise: "Good! Direct answer, clear problem, and accurate site name.",
        scold: "Focus! You mixed up the articles. Look at Article 1 carefully!",
        expRight: "Tepat! Artikel 1 = website ta'aruf Syari'ah Mate untuk Forum Ta'aruf Padi Melati Bantul, menggantikan pencocokan biodata manual lewat WhatsApp.",
        expWrong: [
          "Itu Artikel 7 (Payroll PT. Bio Pilar Utama), bukan Artikel 1!",
          "",
          "Itu Artikel 2 (Kinect 3D Virtual Dressing Room)!",
          "Itu Artikel 9 (Website Prodi TI UMY pakai Laravel)!"
        ]
      },
      {
        stage: "Round 2 — Research Method & Process",
        prompt: "Alright. What method or algorithm did they use here? Is this a quantitative quasi-experiment in a classroom, or something else?",
        opts: [
          "No, Sir. It is a system development study using PHP, MySQL, 4 text preprocessing steps, and Cosine Similarity across 18 keywords, tested with Black Box testing.",
          "Yes, Sir. It is a quantitative quasi-experiment testing 30 students with SPSS t-tests.",
          "They used 7-stage SDLC Prototyping with the Laravel MVC framework and 12 MySQL tables.",
          "They used a Microsoft Kinect V2 sensor to track 25 skeleton joints in C# WPF."
        ],
        ans: 0,
        praise: "Spot on! You avoided the quasi-experimental trap.",
        scold: "Careful! Don't guess the method blindly!",
        expRight: "Benar! Artikel 1 bukan kuasi-eksperimen kelas, melainkan pembuatan sistem web (PHP + MySQL) dengan 4 tahap preprocessing teks + rumus Cosine Similarity (18 keyword) + uji Black Box.",
        expWrong: [
          "",
          "Kuasi-eksperimen 30 siswa SPSS itu HANYA Artikel 5.",
          "7 tahap Prototyping + Laravel 12 tabel itu Artikel 9.",
          "Kinect 25 sendi itu Artikel 2."
        ]
      },
      {
        stage: "Round 3 — Evidence & Numbers",
        prompt: "Now prove you actually read the results. Which candidate scored the highest match, and who is allowed to see the DATA COCOK page?",
        opts: [
          "Female candidate B6 scored highest at 90%, and every participant can freely browse all matches.",
          "Female candidate B2 scored highest at 90% (0.897085) when matched with Male A. Under ta'aruf rules, only the Admin can view DATA COCOK and contact them.",
          "All 22 functional scenarios succeeded with an error rate below 10 percent.",
          "Post-test scores rose from 76.00 to 87.00 with Cronbach's Alpha 0.870."
        ],
        ans: 1,
        praise: "Accurate evidence! Both the 90% score and ta'aruf privacy rule are exact.",
        scold: "Wrong numbers or wrong privacy rule! Check Table 3 and Figure 3 of Article 1.",
        expRight: "Keren! Di Tabel 3, Wanita B2 tertinggi = 0.897085 (90%). Dan peserta hanya daftar; hanya Admin yang boleh membuka halaman DATA COCOK.",
        expWrong: [
          "Terbalik! B6 paling rendah (64%), dan user TIDAK boleh lihat DATA COCOK — khusus Admin!",
          "",
          "22 skenario milik Artikel 9 dan error < 10% milik Artikel 2.",
          "76 ke 87 dan Alpha 0.870 milik Artikel 5."
        ]
      },
      {
        stage: "Round 4 — Critical Critique",
        prompt: "Good. Now criticize the paper like an academic reader. Did you catch any mistake or typo by the authors in Article 1?",
        opts: [
          "Yes, Table 2 shows Sig. = 0.103 which is not statistically significant.",
          "Yes, page 2 wrongly writes '0 = similar, 1 = not similar' even though Section 2 explains values near 1 mean similar; also the text says '5 women' while Tables 1–3 compare 6 candidates (B1–B6).",
          "Yes, they did not include any testing table at all, only menu screenshots.",
          "No, Article 1 has zero typos and no weaknesses."
        ],
        ans: 1,
        praise: "Sharp observation! Examiners love when students spot data/text contradictions.",
        scold: "That flaw belongs to a different paper—or you missed the obvious typo on page 2!",
        expRight: "Mantap! Dua cacat nyata di Artikel 1: typo hal. 2 ('0 = similar') bertentangan dengan Subbab 2 ('nearer to one'), dan menulis '5 women' padahal tabel menghitung 6 wanita (B1–B6).",
        expWrong: [
          "Sig. 0.103 adalah kelemahan Artikel 5.",
          "",
          "Tidak adanya tabel uji adalah kelemahan Artikel 7.",
          "Artikel 1 jelas punya typo kontradiksi 0 vs 1 dan hitungan 5 vs 6 wanita."
        ]
      },
      {
        stage: "Round 5 — Group 4 Skill: Fact vs. Opinion",
        prompt: "Final question for your Group 4 topic: give me one verifiable FACT and one author OPINION from Article 1.",
        opts: [
          "Fact: Female B2 scored 0.897085 (90%) in Table 3. Opinion: claiming manual WhatsApp matching was difficult without reporting any time-duration test.",
          "Fact: Excel is annoying. Opinion: 18 keywords were used.",
          "Fact: Direct teaching is excessively dull. Opinion: Female B2 scored 90%.",
          "Everything written in a published journal article is automatically a fact."
        ],
        ans: 0,
        praise: "Passed! You separated measurable table numbers from unmeasured author claims.",
        scold: "You swapped Fact and Opinion—remember Facts must be proven by table/code evidence!",
        expRight: "Sempurna! Skor 0.897085 (90%) di Tabel 3 = FAKTA. Menyatakan WhatsApp sulit/lambat tanpa tabel pengukuran waktu = OPINI/ARGUMEN.",
        expWrong: [
          "",
          "Terbalik! Perasaan 'annoying' itu Opini; jumlah 18 keyword di tabel itu Fakta.",
          "'Excessively dull' itu Opini (dan ada di Art. 5!), sedangkan 90% di Tabel 3 adalah Fakta.",
          "Salah besar! Jurnal pun tetap memuat opini/argumen subjektif penulis di bagian Intro & Kesimpulan."
        ]
      }
    ],

    art2: [
      {
        stage: "Round 1 — Topic & Problem",
        prompt: "You drew Article 2. Briefly explain what this system is and what problem in online shopping it tries to fix.",
        opts: [
          "It is a Laravel web portal so students do not miss announcements buried in WhatsApp.",
          "It is a 3D Virtual Dressing Room using one Kinect V2 sensor. Online stores only show 2D images so buyers cannot check fit, and older 1-camera studies did not measure 3D body perimeters.",
          "It is a desktop payroll program to replace manual Excel sheets.",
          "It is a fraction-learning game for elementary students in Boyolali."
        ],
        ans: 1,
        praise: "Clear and complete! Both the 2D shopping issue and the 1-camera research gap are covered.",
        scold: "Wrong article! Look closely at what Article 2 measures.",
        expRight: "Benar! Artikel 2 adalah Ruang Ganti Baju Virtual 3D AR pakai 1 sensor Kinect V2 untuk mengatasi foto 2D toko online dan mengisi celah riset karena studi 1-kamera lama belum mengukur 5 keliling tubuh 3D.",
        expWrong: [
          "Web Laravel pengumuman itu Artikel 9.",
          "",
          "Payroll desktop itu Artikel 7.",
          "Pecahan SD Boyolali itu Artikel 5."
        ]
      },
      {
        stage: "Round 2 — How It Works & Tech Stack",
        prompt: "How does a person get scanned, and what software tools work together behind the screen?",
        opts: [
          "The person types 18 keywords into PHP and MySQL using Cosine Similarity.",
          "The person sits down for 10 seconds while Visual Basic prints a SQL Server report.",
          "The person holds a T-pose for 5 seconds front and 5 seconds back; C# WPF reads 25 joints and 5 perimeters, then Unity3D (with Azure Face API & 3D Max .fbx) overlays 3D clothes via hand-swipe gestures.",
          "30 people take a pre-test and post-test graded in SPSS."
        ],
        ans: 2,
        praise: "Excellent technical summary! You named the 5+5s T-pose, 25 joints, WPF, and Unity3D.",
        scold: "Not quite—check the hardware and 3D software pipeline of Article 2.",
        expRight: "Tepat! T-pose 5 dtk depan + 5 dtk belakang → C# WPF melacak 25 sendi & 5 keliling (pakai median) → Unity3D + Azure Face API (gender) + 3D Max (.fbx) → ganti baju pakai usapan tangan (auto-exit 10 dtk).",
        expWrong: [
          "PHP + Cosine 18 keyword itu Artikel 1.",
          "VB + SQL Server itu Artikel 7.",
          "",
          "Pre/post-test 30 orang di SPSS itu Artikel 5."
        ]
      },
      {
        stage: "Round 3 — Quantitative Test Evidence",
        prompt: "Give me the exact testing numbers from Table 2. How many people were tested and how accurate was it?",
        opts: [
          "They tested 11 male subjects against a tape measure, and all average errors were under 10% (2.86% for shoulder up to 8.22% for knee).",
          "They tested 30 children and got Cronbach's Alpha = 0.870.",
          "They tested 6 women and got 90 percent matching score.",
          "They only showed menu screenshots with zero test tables."
        ],
        ans: 0,
        praise: "Right on the numbers! Under 10% average error across 11 males.",
        scold: "Check Table 2 of Article 2 again—those numbers belong to another paper!",
        expRight: "Persis! Tabel 2 membandingkan hasil Kinect vs pita meteran pada 11 pria (M1–M11): semua rata-rata error < 10% (terkecil bahu 2.86%, terbesar lutut 8.22%).",
        expWrong: [
          "",
          "30 anak dan Alpha 0.870 itu Artikel 5.",
          "6 wanita dan 90% itu Artikel 1.",
          "Hanya screenshot tanpa tabel uji itu Artikel 7."
        ]
      },
      {
        stage: "Round 4 — Causes of Error & Limitations",
        prompt: "Wait—even if average error is under 10%, some individual readings had big errors. Why did those errors happen?",
        opts: [
          "Because WhatsApp messages piled up too fast.",
          "Because of three issues: wearing baggy/wrinkled clothes, holding an improper T-pose, and shiny black items (like a belt) that fail to reflect infrared light.",
          "Because Table 2 had Sig. = 0.103.",
          "Because Visual Basic hit a file size limit."
        ],
        ans: 1,
        praise: "Great detail! All three real-world IR depth error causes are spot on.",
        scold: "No, think about physical clothing and infrared camera limits in Figures 12–14!",
        expRight: "Betul! Gambar 12–14 menunjukkan 3 biang error: (1) Baju longgar/berkerut, (2) T-pose tidak benar, (3) Benda hitam mengilap (sabuk kulit) tak terbaca sensor inframerah (IR). Plus uji kuantitatif cuma 11 pria.",
        expWrong: [
          "WhatsApp bertumpuk itu Artikel 9.",
          "",
          "Sig. 0.103 itu statistik Artikel 5.",
          "File size limit itu Excel di Artikel 7."
        ]
      },
      {
        stage: "Round 5 — Fact vs. Author Opinion",
        prompt: "Last check for Group 4: pick the pure FACT versus an AUTHOR OPINION in Article 2.",
        opts: [
          "Fact: Kinect looks cool and modern. Opinion: shoulder error is 2.86%.",
          "Fact: average waist error across 11 males was 6.46% (Table 2). Opinion: stating shoppers will enjoy buying more clothes without surveying online store buyers.",
          "Fact: Excel is hard to use. Opinion: Kinect uses 1 depth sensor.",
          "Opinion: all errors were under 10%."
        ],
        ans: 1,
        praise: "Well argued! You clearly separated Table 2 data from marketing claims.",
        scold: "Watch out: numbers inside Table 2 are Facts, while unmeasured customer feelings are Opinions.",
        expRight: "Tepat! Angka 6.46% pinggang di Tabel 2 adalah FAKTA terukur, sedangkan klaim konsumen pasti lebih suka belanja online dengan VFR ini (tanpa survei pelanggan) masih berupa ARGUMEN/OPINI.",
        expWrong: [
          "Terbalik! 'Cool and modern' itu opini, sedangkan 2.86% di Tabel 2 adalah fakta.",
          "",
          "Excel ada di Artikel 7; 1 sensor Kinect itu fakta, bukan opini.",
          "Rata-rata error < 10% terbukti di Tabel 2 sehingga itu Fakta."
        ]
      }
    ],

    art5: [
      {
        stage: "Round 1 — Topic & Motivation",
        prompt: "You got Article 5. What is this study about, where was it done, and why did students need this app?",
        opts: [
          "It builds a desktop payroll system because PT. Bio Pilar Utama struggled with income tax.",
          "It tests an elementary math fraction-learning app at SDN 1 Sukerejo Boyolali. Surveys during pandemic online classes showed fractions were hardest with direct teaching alone.",
          "It builds a ta'aruf site using PHP and Cosine Similarity.",
          "It tests a 3D clothing simulator using Kinect V2."
        ],
        ans: 1,
        praise: "Clean summary! Location, topic, and pandemic survey motivation are all accurate.",
        scold: "Wrong article! Article 5 is about education at an elementary school.",
        expRight: "Benar! Artikel 5 menguji aplikasi belajar pecahan SD (CAI + CPA) di SDN 1 Sukerejo Boyolali karena saat belajar online pandemi, survei guru & siswa kelas 4–6 menunjukkan pecahan paling susah tanpa visual.",
        expWrong: [
          "PT. Bio Pilar Utama adalah Artikel 7.",
          "",
          "Website ta'aruf adalah Artikel 1.",
          "Kinect V2 adalah Artikel 2."
        ]
      },
      {
        stage: "Round 2 — Research Method & Theories",
        prompt: "Is this qualitative, system development, or quantitative? Explain the exact method and the learning approaches used.",
        opts: [
          "It is a 7-stage SDLC Prototyping model using Laravel MVC.",
          "It explicitly uses a quantitative quasi-experimental method (comparing two real classes of 30 vs 30 students) along with the CPA approach and Paivio's Dual Coding Theory.",
          "It is a qualitative interview-only study with zero statistics.",
          "It is a Black Box software test with 18 keywords."
        ],
        ans: 1,
        praise: "Exact answer! Article 5 is the clearest quantitative quasi-experimental paper in your set.",
        scold: "Careful! Article 5 is literally the ONLY paper explicitly titled quantitative quasi-experimental!",
        expRight: "Sempurna! Tertulis eksplisit 'quantitative quasi-experimental method' (30 kontrol vs 30 eksperimen CAI, df=29), menerapkan tahap CPA (Concrete-Pictorial-Abstract) dan Teori Dual Coding Paivio.",
        expWrong: [
          "SDLC Prototyping Laravel itu Artikel 9.",
          "",
          "Wawancara hanya dilakukan di awal, penelitian utamanya jelas memakai statistik SPSS (Kuantitatif).",
          "Black Box & 18 kata kunci itu Artikel 1."
        ]
      },
      {
        stage: "Round 3 — Test Numbers & Reliability",
        prompt: "Tell me the actual SPSS numbers: what were the pre-test, post-test, and Cronbach's Alpha scores?",
        opts: [
          "Pre-test was around 76 (76.33 vs 76.00). Post-test rose to 87.00 with CAI versus 85.67 without CAI, and Cronbach's Alpha was 0.870.",
          "Post-test reached 90 percent for Female B2.",
          "Average error was 2.86% on 11 male students.",
          "All 22 functional tests scored 'Succeed'."
        ],
        ans: 0,
        praise: "Great memory on all key SPSS figures!",
        scold: "Wrong dataset! Review Tables 1–5 of Article 5.",
        expRight: "Tepat sekali! Cronbach's Alpha = 0.870 (reliabel), Pre-test 76.33 vs 76.00, lalu Post-test menjadi 85.67 (tanpa CAI) vs 87.00 (pakai CAI).",
        expWrong: [
          "",
          "90% B2 milik Artikel 1.",
          "2.86% pada 11 pria milik Artikel 2.",
          "22 tes Succeed milik Artikel 9."
        ]
      },
      {
        stage: "Round 4 — Critical Thinking (The Big Catch!)",
        prompt: "Hold on—the authors claim CAI beat traditional methods by 2%. Look at Table 2 carefully: is that claim statistically strong? What flaw did you notice?",
        opts: [
          "No, Table 2 reports Sig. = 0.103 (> 0.05), so the post-test difference is NOT statistically significant; also Section 2.1 text numbers mismatch the tables, and no app UI screenshots are shown.",
          "Yes, Sig. = 0.103 proves 100% statistical significance because it is bigger than 0.05.",
          "The only weakness is that they used a black belt that blocked infrared light.",
          "The only weakness is using SQL Server offline."
        ],
        ans: 0,
        praise: "Top-tier critical reading! Most students miss Sig. = 0.103 > 0.05.",
        scold: "Careful! In SPSS, significance requires Sig. < 0.05, NOT > 0.05!",
        expRight: "Luar biasa! Di SPSS syarat signifikan adalah Sig. < 0.05. Karena Tabel 2 menunjukkan Sig. = 0.103 (> 0.05), kenaikan 87.00 vs 85.67 belum signifikan secara statistik! Plus angka teks 2.1 tidak cocok dengan tabel & tidak ada screenshot aplikasi.",
        expWrong: [
          "",
          "Hati-hati terbalik! Di statistik, p-value / Sig. HARUS LEBIH KECIL dari 0.05 agar signifikan, bukan lebih besar!",
          "Sabuk hitam & IR itu di Artikel 2.",
          "SQL Server offline itu di Artikel 7."
        ]
      },
      {
        stage: "Round 5 — Fact vs. Author Opinion",
        prompt: "Finally, separate a FACT from an AUTHOR OPINION inside Article 5.",
        opts: [
          "Fact: direct teaching is 'excessively dull'. Opinion: 30 students were sampled.",
          "Fact: Table 5 shows a post-test mean of 87.00 for CAI vs 85.67 without CAI (and Sig. = 0.103). Opinion: calling direct teaching 'excessively dull' and claiming strong effectiveness despite Sig. > 0.05.",
          "Fact: Laravel has 12 tables. Opinion: Excel has size limits.",
          "Both 'excessively dull' and '87.00' are pure opinions."
        ],
        ans: 1,
        praise: "Excellent distinction between SPSS facts and subjective language!",
        scold: "Look at the word 'dull' vs the score '87.00'—which one is a personal adjective?",
        expRight: "Tepat! Nilai 87.00 vs 85.67 dan Sig. 0.103 adalah FAKTA dari output tabel SPSS. Sedangkan menyebut guru mengajar langsung itu 'excessively dull' (terlalu membosankan) dan mengklaim efektif walau Sig. > 0.05 adalah OPINI/ARGUMEN.",
        expWrong: [
          "Terbalik! Kata sifat 'excessively dull' itu Opini, sedangkan jumlah sampel 30 siswa adalah Fakta.",
          "",
          "Laravel & Excel berasal dari Artikel 9 dan Artikel 7.",
          "Salah, 87.00 adalah skor nyata di Tabel 5 (Fakta)."
        ]
      }
    ],

    art7: [
      {
        q_dummy: true,
        stage: "Round 1 — Topic & 4 Problems",
        prompt: "Ilham, your group drew Article 7. What is it about, and what 4 problems happened at PT. Bio Pilar Utama before this app?",
        opts: [
          "It is an offline desktop payroll app for PT. Bio Pilar Utama. Before it, paper books and Excel caused 4 issues: formula mistakes, file size limits, incomplete employee data, and hard PPh 21 tax math.",
          "It is a Laravel web portal to fix WhatsApp message stacking at UMY.",
          "It is a ta'aruf matching site for Forum Padi Melati.",
          "It is a 3D Kinect virtual fitting mirror."
        ],
        ans: 0,
        praise: "Clean and exact! You nailed all 4 Excel payroll problems.",
        scold: "Wrong article! Check PT. Bio Pilar Utama's 4 payroll headaches.",
        expRight: "Benar! Artikel 7 membangun sistem payroll desktop untuk PT. Bio Pilar Utama guna mengatasi 4 masalah buku & Excel: salah rumus, batas ukuran file, data karyawan belum lengkap, dan rumitnya hitung pajak PPh 21.",
        expWrong: [
          "",
          "Laravel UMY itu Artikel 9.",
          "Ta'aruf Bantul itu Artikel 1.",
          "Kinect 3D itu Artikel 2."
        ]
      },
      {
        stage: "Round 2 — Method, Tools & UML Design",
        prompt: "What research approach and software tools did they use? Mention the UML actors and database tables too.",
        opts: [
          "A quantitative quasi-experiment in SPSS with 30 students.",
          "A case study & desktop system development modeled with UML: 3 Use Case actors (Admin, Administration, Finance admin) and 7 Class Diagram tables, built in Visual Basic + SQL Server.",
          "7-stage SDLC Prototyping in Laravel MVC with 12 MySQL tables.",
          "Cosine Similarity across 18 keywords in PHP."
        ],
        ans: 1,
        praise: "Solid answer! Both the Visual Basic + SQL Server stack and UML numbers (3 actors, 7 tables) are exact.",
        scold: "Mix-up alert! Check which tech stack belongs to Article 7.",
        expRight: "Tepat! Pendekatannya Case Study & System Development (non-statistik) per SOP pabrik, memakai Visual Basic + SQL Server dengan 3 aktor Use Case dan 7 tabel database pada Class Diagram.",
        expWrong: [
          "Kuasi-eksperimen 30 siswa itu Artikel 5.",
          "",
          "SDLC Laravel 12 tabel itu Artikel 9.",
          "Cosine Similarity PHP itu Artikel 1."
        ]
      },
      {
        stage: "Round 3 — Benefits & Results",
        prompt: "So what did the finished payroll application actually solve for the company?",
        opts: [
          "It eliminates manual income tax (PPh 21) calculation, keeps employee records complete, and prints pay slips and monthly reports automatically.",
          "It measures 25 skeleton joints with under 10% error.",
          "It improves elementary school fraction post-test scores to 87.00.",
          "It ranks 6 prospective spouses using vector similarity."
        ],
        ans: 0,
        praise: "Accurate! Tax automation, complete records, and pay slip printing are the core outcomes.",
        scold: "Wrong article outcomes! Focus on PT. Bio Pilar Utama's payroll output.",
        expRight: "Benar! Kesimpulan Artikel 7 menegaskan aplikasi menghapus hitungan pajak PPh 21 manual, menyimpan data lengkap, dan mencetak slip gaji serta laporan bulanan otomatis.",
        expWrong: [
          "",
          "25 sendi <10% error itu Artikel 2.",
          "Skor pecahan 87.00 itu Artikel 5.",
          "Ranking 6 pasangan itu Artikel 1."
        ]
      },
      {
        stage: "Round 4 — Critical Weakness",
        prompt: "Look closely at Section 3 and 4 of Article 7 as a critical IT student. Compare how it tests its app versus Articles 1, 2, 5, and 9—what is missing?",
        opts: [
          "The authors only show UI screenshots (login, salary form, pay slip print) without ANY formal testing table (no Black Box table or tax accuracy test), and it is strictly offline desktop.",
          "Table 2 shows Sig. = 0.103 which is not significant.",
          "They forgot to include any Use Case or Class Diagrams.",
          "The 22 test cases all failed."
        ],
        ans: 0,
        praise: "Brilliant critique! Catching the missing test table proves deep reading.",
        scold: "Incorrect—check Section 3 of Article 7 again: it DOES have UML, what is missing is the test proof!",
        expRight: "Kritis sekali! Artikel 7 punya Use Case & Class Diagram, tapi sama sekali TIDAK punya tabel hasil pengujian (tidak ada Black Box maupun uji coba user) — hanya screenshot layar menu + berjalan offline.",
        expWrong: [
          "",
          "Sig. 0.103 itu kelemahan Artikel 5.",
          "Justru Artikel 7 lengkap menyajikan Use Case Diagram (Fig. 1) dan Class Diagram (7 tabel).",
          "Di Artikel 9 malah semua 22 tes berhasil, bukan di Artikel 7."
        ]
      },
      {
        stage: "Round 5 — Fact vs. Author Opinion",
        prompt: "Wrap up with your Group 4 skill: give one FACT and one AUTHOR OPINION from Article 7.",
        opts: [
          "Fact: Excel is definitely terrible for every business. Opinion: SQL Server is used.",
          "Fact: the database design contains 7 tables (user, karyawan, jabatan, departemen, gaji, pendapatan, potongan) in SQL Server. Opinion: claiming the system gives satisfying speed/accuracy without a testing table or employee survey.",
          "Fact: Sig. = 0.103. Opinion: Cosine Similarity = 90%.",
          "Fact: only screenshots exist, so no facts exist in the paper."
        ],
        ans: 1,
        praise: "Clear and logical! Well done.",
        scold: "Think again: a database schema shown in the paper is a Fact; unmeasured praise without a test table is an Opinion.",
        expRight: "Tepat! Adanya 7 tabel SQL Server & 3 aktor UML bisa diverifikasi langsung = FAKTA. Sedangkan mengklaim aplikasi sudah akurat/memuaskan padahal belum ada tabel uji/survei staf = OPINI.",
        expWrong: [
          "Menilai Excel 'terrible' itu Opini; memakai SQL Server adalah Fakta.",
          "",
          "Kedua angka itu berasal dari Artikel 5 dan Artikel 1, dan 90% adalah Fakta.",
          "Paper tetap memuat banyak Fakta teknis (Visual Basic, SQL Server, 3 aktor, 7 tabel, 4 masalah)."
        ]
      }
    ],

    art9: [
      {
        stage: "Round 1 — Topic & Two Problems",
        prompt: "You picked Article 9. Tell me what this website does and the exact 2 problems of WhatsApp and Telegram it fixes.",
        opts: [
          "It is a website information system for UMY's IT Department built to fix two chat problems: excessive message stacking (info gets buried) and absence of recipient filtering.",
          "It is a desktop payroll app fixing Excel file size limits and PPh 21 tax.",
          "It is an elementary fraction app fixing online math struggles.",
          "It is a ta'aruf matchmaking site using Cosine Similarity."
        ],
        ans: 0,
        praise: "Exact terminology! Using 'excessive stacking' and 'absence of filtering' scores high Vocabulary points.",
        scold: "Wrong article! Article 9 is about UMY's IT Department announcements.",
        expRight: "Mantap! Dua kata kunci emas Artikel 9: 'excessive stacking' (pesan ketumpuk chat lain) dan 'absence of recipient filtering' (tidak ada penyaring penerima) di WA/Telegram.",
        expWrong: [
          "",
          "File size & PPh 21 itu Artikel 7.",
          "Pecahan SD itu Artikel 5.",
          "Ta'aruf Cosine itu Artikel 1."
        ]
      },
      {
        stage: "Round 2 — Method & Architecture",
        prompt: "What development method, PHP framework, and database structure did Musyary and team use?",
        opts: [
          "Quantitative quasi-experiment in SPSS with 30 students.",
          "7-stage SDLC Prototyping model using PHP Laravel (MVC) and a 12-table MySQL database named info_proditi (with 1 Use Case actor: Admin, and 5 classes).",
          "Microsoft Visual Basic and 7 SQL Server tables.",
          "Unity3D with one Kinect V2 sensor."
        ],
        ans: 1,
        praise: "Super complete! Method, framework, DB name, table count, and actor are all accurate.",
        scold: "Careful! Those belong to other articles in the set.",
        expRight: "Tepat! SDLC Prototyping (7 tahap) + framework PHP Laravel pola MVC + database MySQL info_proditi berisi 12 tabel, Use Case 1 aktor (Admin), dan 5 class.",
        expWrong: [
          "Quasi-eksperimen SPSS itu Artikel 5.",
          "",
          "Visual Basic & 7 SQL Server tabel itu Artikel 7.",
          "Unity3D & Kinect itu Artikel 2."
        ]
      },
      {
        stage: "Round 3 — Functional Results & Filtering",
        prompt: "Who can the Admin filter announcements to, and what did Table 1's testing prove?",
        opts: [
          "To Female B1–B6; only 90% succeeded.",
          "The Admin can target dosen (lecturers), karyawan (staff), or mahasiswa (students). Table 1 tested 22 Admin scenarios and all 22 passed ('Succeed').",
          "To 11 male subjects; average error was under 10%.",
          "No testing table was included."
        ],
        ans: 1,
        praise: "Exact numbers and exact target roles!",
        scold: "Check Article 9's recipient roles and Table 1 again.",
        expRight: "Benar! Admin bisa memfilter penerima menjadi dosen, karyawan, atau mahasiswa. Tabel 1 menguji 22 skenario fungsional Admin dan seluruhnya (22/22) berstatus 'Succeed'.",
        expWrong: [
          "B1–B6 & 90% milik Artikel 1.",
          "",
          "11 pria & <10% milik Artikel 2.",
          "Yang tidak punya tabel uji adalah Artikel 7 — Artikel 9 justru punya 22 uji kasus di Tabel 1!"
        ]
      },
      {
        stage: "Round 4 — Critical Weaknesses",
        prompt: "Wait—if 22 out of 22 tests succeeded, is Article 9 completely flawless? What critical gap did you find?",
        opts: [
          "All 22 tests only checked Admin buttons—the authors never surveyed students or lecturers to prove communication actually improved; also Figure 5 is mislabeled 'Database details'.",
          "There is a typo saying 0 = similar and 1 = not similar.",
          "Table 2 shows Sig. = 0.103 which is not significant.",
          "It fails whenever users wear baggy clothes."
        ],
        ans: 0,
        praise: "Sharp critical thinking! Checking WHO was tested (only Admin, no students/lecturers) is a high-value exam point.",
        scold: "Wrong paper's flaw! Look closely at WHO is inside Table 1 of Article 9.",
        expRight: "Brilian! 22/22 tes di Tabel 1 hanya menguji sisi Admin (login, tambah berita, unduh file), sama sekali belum menanyakan kepuasan mahasiswa/dosen. Plus ada salah caption pada Figure 5 ('Database details').",
        expWrong: [
          "",
          "Typo 0=similar adalah kelemahan Artikel 1.",
          "Sig. = 0.103 adalah kelemahan Artikel 5.",
          "Baju longgar itu kendala Artikel 2."
        ]
      },
      {
        stage: "Round 5 — Fact vs. Author Opinion",
        prompt: "Last question for Group 4: give one verified FACT and one AUTHOR OPINION from Article 9.",
        opts: [
          "Fact: all 22 functional tests for Admin succeeded in Table 1, and MySQL has 12 tables. Opinion: claiming the web completely solves students' information problems without surveying students.",
          "Fact: WhatsApp is always useless. Opinion: 22 tests passed.",
          "Fact: Sig. = 0.103. Opinion: PHP Laravel was used.",
          "Fact: only 1 student hated Telegram. Opinion: 12 tables exist."
        ],
        ans: 0,
        praise: "Exam ready! You mastered both Article 9 and Group 4's Fact vs. Opinion distinction.",
        scold: "Wait—don't mix up verified Table 1 numbers with unsupported claims!",
        expRight: "Mantap! 22 skenario Succeed di Tabel 1 dan 12 tabel MySQL = FAKTA terukur. Mengklaim masalah komunikasi mahasiswa/dosen pasti beres padahal belum ada survei mahasiswa/dosen = OPINI/ARGUMEN.",
        expWrong: [
          "",
          "Mengatakan WhatsApp selalu tak berguna itu Opini; 22 tes berhasil itu Fakta.",
          "Sig. 0.103 milik Artikel 5; memakai Laravel adalah Fakta.",
          "Paper tidak mensurvei siswa soal Telegram; 12 tabel MySQL adalah Fakta."
        ]
      }
    ]
  }
};
