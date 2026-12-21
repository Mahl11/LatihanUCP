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
      "One group member draws a paper scroll to select 1 article (from Article 1, 2, 5, 7, or 9).",
      "Mr. Harris asks EACH student a different random question about that article (~10 minutes total per group).",
      "You get 4 minutes to organize your main points (do not memorize word-for-word—think in key ideas!).",
      "When 4 minutes end, stand up and explain your answer clearly in simple, natural English."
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
    { id: "interview", href: "wawancara-penguji.html", label: "👨‍🏫 Examiner", theme: "slate" }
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
      plainEnglish: "Think of it like a smart helper for Islamic matchmaking (ta'aruf). Instead of reading WhatsApp messages by hand, this website compares profile keywords automatically and gives a percentage score so admins spot the best match fast.",
      indoHint: "Intinya: web PHP+MySQL pengganti pencocokan WhatsApp manual untuk panitia ta'aruf Bantul. Pakai Cosine Similarity 18 kata kunci; B2 tertinggi 90%; khusus Admin yang boleh lihat kecocokan.",
      problem: "Forum Ta'aruf Padi Melati still uses WhatsApp to receive biodata and partner preferences, so matching candidates by hand is slow and messy.",
      mainIdea: "Build the 'Syari'ah Mate' website (PHP + MySQL) using Cosine Similarity to calculate partner match scores quickly.",
      method: "System Development (building a web app) + mathematical text matching (Cosine Similarity across 18 keywords). NOT a classroom experiment.",
      steps: [
        "1. Case folding: turn all text into lowercase letters.",
        "2. Tokenizing / Parsing: break sentences into single words.",
        "3. Stop word removal: delete common filler words.",
        "4. Stemming: cut words back to their root form."
      ],
      results: [
        "Tested Male A against 6 female candidates (B1–B6) using 18 keywords.",
        "Top match: Female B2 scored 0.897085 (90%), ahead of B1 (89%), B3 (80%), B4 (76%), B5 (74%), and B6 (64%).",
        "Privacy rule: candidates only register; ONLY the Admin can view DATA COCOK and contact matches.",
        "Features passed Black Box functional testing."
      ],
      flaws: [
        "Page 2 contradiction/typo: Section 1 wrongly writes '0 = similar, 1 = not similar', while Section 2 correctly explains values near 1 mean closer similarity.",
        "Count mismatch: text says '5 women' / '6. Fifth woman', even though Tables 1–3 list 6 candidates (B1–B6)."
      ],
      factVsOpinion: {
        fact: "Female B2 scored 0.897085 (90%) in Table 3 across 18 keywords.",
        opinion: "Claiming manual WhatsApp matching is slow and hard without measuring actual minutes spent."
      },
      explainBlueprint: [
        { cue: "1. What & Why", say: "Start with: 'Article 1 builds Syari'ah Mate, a matchmaking site. The problem was slow manual WhatsApp matching.'" },
        { cue: "2. How It Works", say: "Explain: 'It cleans text in 4 steps, compares 18 keywords with Cosine Similarity, and runs on PHP and MySQL.'" },
        { cue: "3. Proof & Privacy", say: "Prove it: 'Female B2 got the top score of 90 percent, and only the Admin sees DATA COCOK to protect ta'aruf rules.'" },
        { cue: "4. Smart Critique", say: "Close strong: 'One typo on page 2 flips 0 and 1, and the text writes 5 women instead of 6.'" }
      ],
      vocab: [
        ["Prospective spouse", "future husband or wife"],
        ["Manual matching", "comparing profiles by hand"],
        ["Text preprocessing", "cleaning words before math"],
        ["Black Box testing", "checking inputs & outputs only"]
      ],
      sayQ1: "Article 1 is about a ta'aruf matchmaking website called Syari'ah Mate. Before this app, the committee matched WhatsApp biodata by hand, which was slow. So, the authors built a PHP and MySQL website to help the admin find suitable partners faster.",
      sayQ2: "They used 4 text cleaning steps and Cosine Similarity across 18 keywords. Female B2 got the highest match score at 90 percent (0.897), and the site passed Black Box testing. One flaw is a typo on page 2 saying 0 means similar, plus counting 5 women instead of 6.",
      visuals: [
        {
          img: "assets/papers/art1_p1.jpg",
          label: "Page 1/8 — Title, Problem, Goal & Cosine Intro",
          callouts: [
            { num: 1, tag: "TITLE", color: "#dc2626", text: "Topic: Recommendation system for brides & grooms using Cosine Similarity." },
            { num: 2, tag: "AUTHORS", color: "#b91c1c", text: "Apriliya Kurnianti et al. from UMY (2023)." },
            { num: 3, tag: "PROBLEM", color: "#ea580c", text: "Forum Padi Melati still uses WhatsApp to share biodata and criteria." },
            { num: 4, tag: "MAIN IDEA", color: "#2563eb", text: "Goal: Build a website model for cosine matching." },
            { num: 5, tag: "METHOD", color: "#16a34a", text: "Explains Cosine Similarity: compares two text vectors." }
          ]
        },
        {
          img: "assets/papers/art1_p2.jpg",
          label: "Page 2/8 — Author Typo & Section 2 Method",
          callouts: [
            { num: 1, tag: "FLAW", color: "#d97706", text: "Contradiction/typo! Writes '0 = similar', opposite of Section 2." },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "Section 2 correctly states values nearer to 1 mean more similar." }
          ]
        },
        {
          img: "assets/papers/art1_p5.jpg",
          label: "Page 5/8 — Table 3 Result (90%) & Tech Stack",
          callouts: [
            { num: 1, tag: "RESULT", color: "#0891b2", text: "Table 3 proves Female B2 scored highest at 0.897085 (90%). Note text still says 'five women' below it!" },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "Implementation: built in VS Code with PHP and MySQL." }
          ]
        },
        {
          img: "assets/papers/art1_p7.jpg",
          label: "Page 7/8 — Conclusion (Syari'ah Mate & Black Box) + Refs",
          callouts: [
            { num: 1, tag: "CONCLUSION", color: "#7c3aed", text: "Names 'Syari'ah Mate', notes Admin-only DATA COCOK, and confirms Black Box validity." },
            { num: 2, tag: "REFS", color: "#334155", text: "References cite Indonesian ta'aruf & Cosine Similarity papers." }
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
      plainEnglish: "Think of it like a smart 3D mirror for online clothes shopping. You hold a T-pose in front of one Kinect camera for 10 seconds total, it measures your body size automatically (XXS–XXL), and puts 3D clothes on you in real time as you wave your hand.",
      indoHint: "Intinya: ruang ganti virtual 3D pakai 1 sensor Kinect V2 (T-pose 5 dtk depan + 5 dtk belakang), ukur 25 sendi & 5 keliling 3D. Uji 11 pria: semua rata-rata error < 10%. Error muncul karena baju longgar, T-pose salah, & sabuk hitam mengilap.",
      problem: "Online stores only show flat 2D photos so buyers cannot check real fit, and older 1-camera studies did not measure 3D body perimeters (chest, waist, hip, thigh, knee).",
      mainIdea: "Use just ONE Microsoft Kinect V2 depth sensor to measure bone lengths and 5 3D body perimeters, pick clothing sizes (XXS–XXL), and overlay 3D clothes in Unity3D.",
      method: "System Engineering (C# WPF + Unity3D + 3D Max + Azure Face API) + Quantitative Accuracy Evaluation (% error vs. manual tape measure on 11 males).",
      steps: [
        "1. Stand in a T-pose for 5 seconds facing the Kinect sensor and 5 seconds facing away (C# WPF).",
        "2. System tracks 25 skeleton joints for lengths and takes the median of 5 3D perimeters to remove pixel noise.",
        "3. Azure Face API checks gender; 3D Max rigged .fbx models (Bone IK Chain) track body posture in Unity3D.",
        "4. Picks unisex tops (XXS–XXL) from the largest torso perimeter; left/right hand-swipe changes clothes; 10s auto-exit resets."
      ],
      results: [
        "Tested on 11 male subjects (M1–M11) against a manual tape measure (Table 2).",
        "ALL average errors stayed below 10%: Shoulder 2.86%, Arm 3.05%, Inseam 3.63%, Hip 4.22%, Neck-hip 4.39%, Chest 4.76%, Thigh 6.3%, Waist 6.46%, Knee 8.22%."
      ],
      flaws: [
        "3 physical error causes (Figs. 12–14): (1) baggy/wrinkled clothes widen the outline, (2) improper T-pose merges arms into the torso, (3) shiny black items like belts fail to reflect infrared (IR) light.",
        "Quantitative accuracy table (Table 2) only evaluated 11 male subjects (no female quantitative table shown)."
      ],
      factVsOpinion: {
        fact: "All average errors across 11 males were below 10% in Table 2 (2.86% shoulder to 8.22% knee).",
        opinion: "Claiming a single sensor is affordable and boosts online buyer satisfaction without a customer survey."
      },
      explainBlueprint: [
        { cue: "1. What & Gap", say: "Start with: 'Article 2 builds a 3D Virtual Dressing Room with one Kinect V2. Online shops only show 2D photos, and old 1-camera studies missed 3D body perimeters.'" },
        { cue: "2. How Scan Works", say: "Explain: 'You hold a T-pose for 5s front and 5s back. C# WPF reads 25 joints and 5 perimeters, while Unity3D picks sizes XXS–XXL and switches outfits via hand-swipe.'" },
        { cue: "3. Numeric Proof", say: "Prove it: 'Tested on 11 males against a tape measure, all average errors stayed under 10 percent (from 2.86% to 8.22%).'" },
        { cue: "4. Practical Limits", say: "Close strong: 'Errors rise with baggy clothes, wrong T-pose, or shiny black belts invisible to IR.'" }
      ],
      vocab: [
        ["Depth sensor", "camera measuring 3D distance"],
        ["Body perimeter", "size around chest, waist, hip, thigh, knee"],
        ["Relative error", "% difference vs. tape measure"],
        ["Baggy clothes", "loose clothes distorting silhouette"]
      ],
      sayQ1: "Article 2 builds a real-time 3D Virtual Dressing Room using one Kinect V2 sensor. It solves 2D shopping photos and measures 5 3D body perimeters. The user stands in a T-pose for 5 seconds front and 5 seconds back, and changes clothes with hand-swipe gestures.",
      sayQ2: "Across 11 males compared against a tape measure, all average errors were under 10 percent, from 2.86% shoulder to 8.22% knee. However, errors happen due to baggy clothes, bad T-poses, or shiny black belts invisible to infrared.",
      visuals: [
        {
          img: "assets/papers/art2_p1.jpg",
          label: "Page 1/10 — Title, 2D Problem, 3D Idea & < 10% Result",
          callouts: [
            { num: 1, tag: "TITLE", color: "#dc2626", text: "Single Kinect depth sensor for real-time 3D virtual dressing." },
            { num: 2, tag: "AUTHORS", color: "#b91c1c", text: "Adikari et al. from University of Sri Jayewardenepura (2020)." },
            { num: 3, tag: "PROBLEM", color: "#ea580c", text: "Online stores only show 2D pictures that do not prove clothing fit." },
            { num: 4, tag: "MAIN IDEA", color: "#2563eb", text: "Use 1 Kinect V2 for 3D body perimeters + Unity3D real-time try-on." },
            { num: 5, tag: "RESULT", color: "#0891b2", text: "Key abstract summary: average measurement error < 10%." }
          ]
        },
        {
          img: "assets/papers/art2_p3.jpg",
          label: "Page 3/10 — C# WPF, 25 Joints & 5+5s T-Pose Scan",
          callouts: [
            { num: 1, tag: "METHOD", color: "#16a34a", text: "Section 3: C# WPF reads 25 skeleton joints for body segment lengths." },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "User holds T-pose 5s facing sensor + 5s facing away for 3D perimeters." }
          ]
        },
        {
          img: "assets/papers/art2_p8.jpg",
          label: "Page 8/10 — Table 2 Quantitative Errors (11 Males) & Flaw #1",
          callouts: [
            { num: 1, tag: "RESULT", color: "#0891b2", text: "Table 2: M1–M11 vs tape. Bottom average errors all < 10% (2.86%–8.22%)." },
            { num: 2, tag: "FLAW", color: "#d97706", text: "Error cause #1: wearing baggy or wrinkled clothes widens scanned outline." }
          ]
        },
        {
          img: "assets/papers/art2_p9.jpg",
          label: "Page 9/10 — Error Causes #2/#3, Conclusions & Refs",
          callouts: [
            { num: 1, tag: "FLAW", color: "#d97706", text: "Improper T-pose & pure shiny black items (belt) fail IR reflection." },
            { num: 2, tag: "CONCLUSION", color: "#7c3aed", text: "Confirms 1 depth sensor works for 3D simulation under 10% error." },
            { num: 3, tag: "REFS", color: "#334155", text: "30 references covering virtual dressing rooms and Kinect modeling." }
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
      plainEnglish: "Think of an educational math experiment comparing two real elementary classes. One class learns fractions (like 1/2 or 3/4) with an interactive visual app (CAI + CPA), while the control class learns normally—then SPSS checks if the app group truly improved more.",
      indoHint: "Intinya: eksperimen semu (kuasi) bandingkan 30 siswa tanpa app vs 30 siswa pakai app pecahan di SDN 1 Sukerejo. Nilai Alpha 0.870; Post-test 87.00 vs 85.67. Kelemahan tajam: Tabel 2 Sig. = 0.103 (> 0.05 = belum signifikan statistik!).",
      problem: "During pandemic online learning, surveys and interviews at SDN 1 Sukerejo Boyolali showed math fractions were the hardest topic when taught directly without visual tools.",
      mainIdea: "Test whether a Computer-Assisted Instruction (CAI) app using CPA (Concrete-Pictorial-Abstract) and Paivio's Dual Coding Theory helps elementary students understand fractions better.",
      method: "QUANTITATIVE QUASI-EXPERIMENTAL METHOD (the ONLY paper explicitly using 'quantitative quasi-experimental method'): random sampling of 30 control vs 30 CAI students (df = 29), analyzed with SPSS t-tests.",
      steps: [
        "1. Preliminary surveys & interviews with teachers and grades 4–6 pupils spotted fractions as hardest.",
        "2. CPA learning stages: Concrete (real objects) -> Pictorial (pictures) -> Abstract (fraction numbers).",
        "3. Questionnaire reliability check (Table 3): Cronbach's Alpha = 0.870 (4 items, reliable).",
        "4. Pre-test then Post-test comparison between non-CAI (30) and CAI (30) classes."
      ],
      results: [
        "Pre-test (Tables 1 & 4): 76.33 (control) vs 76.00 (CAI), Sig. = .813 (groups started equally).",
        "Post-test (Tables 2 & 5): 85.67 (without CAI) vs 87.00 (with CAI). Authors claim a 20% gain and 2% lead."
      ],
      flaws: [
        "CRITICAL STATISTICAL FLAW: Table 2 reports Sig. = 0.103 (> 0.05)! Statistically, 87.00 vs 85.67 is NOT statistically significant at the 5% level.",
        "Text mismatch: Section 2.1 reports p-values (0.030, 0.083, 0.013, 0.055) that contradict SPSS Tables 1 & 2 (.813 and .103).",
        "No screenshots of the application interface are shown in the paper."
      ],
      factVsOpinion: {
        fact: "Post-test mean was 87.00 (CAI) vs 85.67 (non-CAI), Cronbach's Alpha = 0.870, and Table 2 Sig. = 0.103.",
        opinion: "Calling direct teaching 'excessively dull' and claiming strong CAI effectiveness even though Sig. > 0.05."
      },
      explainBlueprint: [
        { cue: "1. What & Why", say: "Start with: 'Article 5 tests a fraction learning app at SDN 1 Sukerejo Boyolali because pandemic surveys showed fractions were hardest without visuals.'" },
        { cue: "2. Research Method", say: "Explain: 'It is a quantitative quasi-experimental study comparing 30 students without the app and 30 with the app, using CPA and Paivio Dual Coding.'" },
        { cue: "3. Exact SPSS Data", say: "Prove it: 'Alpha was 0.870. Pre-test started near 76, and post-test hit 87.00 vs 85.67.'" },
        { cue: "4. High-Score Critique", say: "Close strong: 'However, Table 2 shows Sig. = 0.103 (> 0.05), so the gain is not statistically significant, and Section 2.1 text mismatches the tables.'" }
      ],
      vocab: [
        ["Quasi-experimental", "comparing 2 real school classes (not a strict lab)"],
        ["Statistically significant", "proven real difference (Sig. < 0.05)"],
        ["Pre-test / Post-test", "tests before & after using the app"],
        ["Excessively dull", "overly boring (author's subjective opinion)"]
      ],
      sayQ1: "Article 5 tests a computer-assisted learning app for elementary fractions at SDN 1 Sukerejo Boyolali. It uses a quantitative quasi-experimental method with CPA, comparing 30 students without the app and 30 students with the app.",
      sayQ2: "Cronbach's Alpha was 0.870, pre-test averaged around 76, and post-test reached 87.00 with the app versus 85.67 without it. However, Table 2 shows Sig. = 0.103 (> 0.05), meaning the difference is not statistically significant.",
      visuals: [
        {
          img: "assets/papers/art5_p1.jpg",
          label: "Page 1/5 — Title, SDN 1 Sukerejo Problem, Goal & 30 Sample",
          callouts: [
            { num: 1, tag: "TITLE", color: "#dc2626", text: "Developing and testing an elementary mathematics learning application." },
            { num: 2, tag: "AUTHORS", color: "#b91c1c", text: "Fadlil, Purbohadi, and Riyadi from UMY (2023)." },
            { num: 3, tag: "PROBLEM", color: "#ea580c", text: "Survey at SDN 1 Sukerejo Boyolali: fractions gave students the most trouble." },
            { num: 4, tag: "MAIN IDEA", color: "#2563eb", text: "Develop a CAI media-based app to teach fractions." },
            { num: 5, tag: "RESULT", color: "#0891b2", text: "30-student pre-test & post-test compared CAI against traditional class." }
          ]
        },
        {
          img: "assets/papers/art5_p2.jpg",
          label: "Page 2/5 — Quantitative Quasi-Experimental Proof, Paivio & CPA",
          callouts: [
            { num: 1, tag: "MAIN IDEA", color: "#2563eb", text: "Paivio's Dual Coding Theory: visual + sensory cues boost memory." },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "Explicitly calls itself 'quantitative quasi-experimental method'!" },
            { num: 3, tag: "METHOD", color: "#16a34a", text: "Concrete-Pictorial-Abstract (CPA) 3-phase math learning model." }
          ]
        },
        {
          img: "assets/papers/art5_p3.jpg",
          label: "Page 3/5 — Critical Flaw: Table 2 Sig. = .103 & Text Mismatch",
          callouts: [
            { num: 1, tag: "FLAW", color: "#d97706", text: "LOOK CLOSELY AT TABLE 2: Sig. = .103 (> 0.05) = NOT statistically significant!" },
            { num: 2, tag: "FLAW", color: "#d97706", text: "Section 2.1 writes p = 0.030, 0.083, 0.013, 0.055—contradicting Tables 1 & 2!" },
            { num: 3, tag: "RESULT", color: "#0891b2", text: "Table 3 Cronbach's Alpha = 0.870 (4 items) proves questionnaire reliability." }
          ]
        },
        {
          img: "assets/papers/art5_p4.jpg",
          label: "Page 4/5 — Tables 4 & 5 Scores (76 -> 87) & Conclusion",
          callouts: [
            { num: 1, tag: "RESULT", color: "#0891b2", text: "Table 4 Pre-test: 76.33 vs 76.00 (equal baseline)." },
            { num: 2, tag: "RESULT", color: "#0891b2", text: "Table 5 Post-test: 85.67 (without CAI) vs 87.00 (with CAI)." },
            { num: 3, tag: "CONCLUSION", color: "#7c3aed", text: "Claims a 2% advantage despite Sig. = 0.103 in Table 2 & no app screenshots." },
            { num: 4, tag: "REFS", color: "#334155", text: "Cites Paivio (1971) and quantitative research methodology." }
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
      plainEnglish: "Think of an office salary machine built for one factory. Previously, staff wrote logs in paper books and fought with buggy Excel sheets and PPh 21 tax math. Now an offline Visual Basic app stores employee records in SQL Server and prints pay slips fast.",
      indoHint: "Intinya: bangun aplikasi gaji desktop offline (VB + SQL Server) di PT. Bio Pilar Utama mengganti buku & Excel yang picu 4 masalah termasuk PPh 21. Desain: 3 aktor Use Case & 7 tabel. Kelemahan: cuma screenshot menu, tanpa tabel tes!",
      problem: "Recording data in books and computing salaries in Microsoft Excel caused 4 issues: formula errors, file size limits, incomplete employee data, and tough PPh 21 income tax math.",
      mainIdea: "Design and build an offline desktop payroll application using Microsoft Visual Basic and SQL Server matching PT. Bio Pilar Utama's SOP.",
      method: "Case Study & Desktop System Development (non-statistical) modeled with UML diagrams from company SOP.",
      steps: [
        "1. Identified 4 payroll headaches caused by manual books and Excel spreadsheets.",
        "2. Designed Use Case Diagram with 3 actors: Admin, Administration, and Finance admin.",
        "3. Designed Class Diagram with 7 SQL Server tables: user, karyawan, jabatan, departemen, gaji, pendapatan, potongan.",
        "4. Implemented local desktop GUI screens in Visual Basic + SQL Server."
      ],
      results: [
        "Eliminates manual income tax (PPh 21) calculation.",
        "Centralizes employee master records, attendance, positions, allowances, and deductions.",
        "Automatically prints pay slips and monthly payroll reports."
      ],
      flaws: [
        "NO TESTING TABLE: unlike Articles 1, 2, 5, and 9, this paper only displays menu screenshots—no Black Box table, tax verification, or user evaluation.",
        "Restricted to an offline desktop setup (no web/remote access)."
      ],
      factVsOpinion: {
        fact: "Built with Visual Basic + SQL Server, designed with 3 Use Case actors and 7 Class Diagram tables.",
        opinion: "Claiming fast, satisfying payroll accuracy without presenting a test table or staff survey."
      },
      explainBlueprint: [
        { cue: "1. What & 4 Problems", say: "Start with: 'Article 7 builds a desktop payroll app for PT. Bio Pilar Utama. Books and Excel caused 4 issues: formula errors, file limits, missing data, and hard PPh 21 tax.'" },
        { cue: "2. Method & UML", say: "Explain: 'It is a non-statistical case study built with Visual Basic and SQL Server, using 3 Use Case actors and 7 database tables.'" },
        { cue: "3. Outcomes", say: "Prove it: 'It removes manual tax calculation and prints pay slips and monthly reports automatically.'" },
        { cue: "4. Key Critique", say: "Close strong: 'A major flaw is that it only shows UI screenshots with zero testing table or user survey, and runs offline only.'" }
      ],
      vocab: [
        ["Payroll system", "software to compute staff salaries"],
        ["Income tax (PPh 21)", "salary tax deducted from pay"],
        ["File size limits", "Excel workbook storage limit"],
        ["Pay slip", "printed monthly salary statement"]
      ],
      sayQ1: "Article 7 is a case study building an employee payroll system for PT. Bio Pilar Utama. Before this app, books and Excel caused four problems: formula mistakes, file size limits, incomplete data, and hard PPh 21 tax math.",
      sayQ2: "It is an offline desktop app built with Visual Basic and SQL Server, featuring 3 Use Case actors and 7 database tables. It automates income tax and prints pay slips, but a weakness is showing only screenshots without any testing table.",
      visuals: [
        {
          img: "assets/papers/art7_p1.jpg",
          label: "Page 1/6 — Title, Difficulty with Books/Excel & SOP Goal",
          callouts: [
            { num: 1, tag: "TITLE", color: "#dc2626", text: "Desktop employee payroll case study at PT. Bio Pilar Utama." },
            { num: 2, tag: "AUTHORS", color: "#b91c1c", text: "Alfia et al. (UMY & Asia University Taiwan, 2023)." },
            { num: 3, tag: "PROBLEM", color: "#ea580c", text: "Frequent data entry mistakes and delayed payroll reports." },
            { num: 4, tag: "MAIN IDEA", color: "#2563eb", text: "Build a customized payroll app matching company SOP." },
            { num: 5, tag: "PROBLEM", color: "#ea580c", text: "Old workflow: paper books + manual Microsoft Excel." }
          ]
        },
        {
          img: "assets/papers/art7_p2.jpg",
          label: "Page 2/6 — 4 Excel Issues & 3-Actor Use Case UML",
          callouts: [
            { num: 1, tag: "METHOD", color: "#16a34a", text: "Lists 4 exact issues: formulas, file size, incomplete data, income tax." },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "Figure 1 Use Case Diagram showing 3 actors: Admin, Administration, Finance admin." }
          ]
        },
        {
          img: "assets/papers/art7_p6.jpg",
          label: "Page 6/6 — Auto Tax Conclusion & References (No Test Table!)",
          callouts: [
            { num: 1, tag: "CONCLUSION", color: "#7c3aed", text: "Eliminates manual tax math; note pages 3–5 only had UI screenshots, zero test table." },
            { num: 2, tag: "REFS", color: "#334155", text: "6 Indonesian textbooks on Information Systems, SQL Server 2014, & UML." }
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
      plainEnglish: "Think of an official smart campus bulletin board. In WhatsApp or Telegram groups, important news gets buried by chat replies and goes to everyone indiscriminately. This Laravel website lets admins post cleanly and filter recipients to lecturers, staff, or students.",
      indoHint: "Intinya: web pengumuman Prodi TI UMY pakai Laravel MVC & MySQL 12 tabel (info_proditi), selesaikan pesan ketumpuk (excessive stacking) & tanpa filter penerima di WA/Telegram. Tabel 1: 22/22 tes Admin Succeed, tapi belum survei mahasiswa/dosen.",
      problem: "Sending announcements via WhatsApp & Telegram had 2 problems: excessive message stacking (news gets buried under random chats) and absence of recipient filtering.",
      mainIdea: "Build a web information system using the PHP Laravel framework (MVC architecture) and MySQL so Admins can publish and target announcements cleanly.",
      method: "System Development using 7-stage SDLC Prototyping, MVC architecture, and 22 functional test scenarios.",
      steps: [
        "1. Followed 7-stage SDLC Prototyping from gathering requirements to testing.",
        "2. Built Use Case with 1 actor (Admin) and Class Diagram with 5 classes.",
        "3. Set up MySQL database 'info_proditi' with 12 tables in Laravel MVC.",
        "4. Enabled recipient filtering for dosen (lecturers), karyawan (staff), and mahasiswa (students)."
      ],
      results: [
        "Table 1 tested 22 Admin functional workflows (login, CRUD posts, search, download files, add recipients).",
        "All 22 out of 22 scenarios passed with status 'Succeed' (100%)."
      ],
      flaws: [
        "Missing end-user evaluation: all 22 tests only checked Admin buttons—the authors never surveyed students or lecturers to see if communication truly improved.",
        "Caption error: Figure 5 is mislabeled 'Database details' even though it shows the announcement details view."
      ],
      factVsOpinion: {
        fact: "Built with Laravel MVC + 12 MySQL tables (info_proditi), and 22/22 Admin test cases in Table 1 passed ('Succeed').",
        opinion: "Claiming student/lecturer communication problems are fully resolved without surveying students or lecturers."
      },
      explainBlueprint: [
        { cue: "1. What & 2 Problems", say: "Start with: 'Article 9 builds an announcement site for UMY's IT Department. It solves WhatsApp excessive stacking and lack of recipient filtering.'" },
        { cue: "2. Method & Tech", say: "Explain: 'They used 7-stage SDLC Prototyping with Laravel MVC, a 12-table MySQL database (info_proditi), and 1 Admin actor.'" },
        { cue: "3. Proof & Filtering", say: "Prove it: 'Admins filter posts for lecturers, staff, or students, and all 22 functional tests in Table 1 succeeded.'" },
        { cue: "4. Smart Critique", say: "Close strong: 'However, they only tested Admin features without surveying students or lecturers, and Figure 5 has a wrong label.'" }
      ],
      vocab: [
        ["Excessive stacking", "important posts buried by replies"],
        ["Recipient filtering", "picking exact target readers"],
        ["Prototyping model", "building & refining across 7 stages"],
        ["Functional testing", "checking each button/feature succeeds"]
      ],
      sayQ1: "Article 9 builds a website information system for the IT Department at UMY. It solves two problems of WhatsApp and Telegram: messages pile up under other chats, and admins cannot filter specific recipients like lecturers, staff, or students.",
      sayQ2: "They used 7-stage SDLC Prototyping, PHP Laravel MVC, and a 12-table MySQL database called info_proditi. In Table 1, all 22 Admin functional tests succeeded. However, they did not survey student or lecturer satisfaction.",
      visuals: [
        {
          img: "assets/papers/art9_p1.jpg",
          label: "Page 1/10 — Title, Stacking/Filtering Problems & Laravel Idea",
          callouts: [
            { num: 1, tag: "TITLE", color: "#dc2626", text: "Laravel-based web information system for UMY IT Department." },
            { num: 2, tag: "AUTHORS", color: "#b91c1c", text: "Musyary, Aprilia Kurniati, & Cahya Damarjati (2023)." },
            { num: 3, tag: "PROBLEM", color: "#ea580c", text: "WhatsApp/Telegram cause excessive stacking of announcements." },
            { num: 4, tag: "MAIN IDEA", color: "#2563eb", text: "Build PHP Laravel web + MySQL database to solve stacking." },
            { num: 5, tag: "PROBLEM", color: "#ea580c", text: "No filtering lets unintended users receive department posts." }
          ]
        },
        {
          img: "assets/papers/art9_p3.jpg",
          label: "Page 3/10 — 7-Stage SDLC Prototyping & 1 Admin Actor",
          callouts: [
            { num: 1, tag: "METHOD", color: "#16a34a", text: "Section 2: 7-stage SDLC Prototyping diagram + XAMPP/MySQL tools." },
            { num: 2, tag: "METHOD", color: "#16a34a", text: "Use Case: 1 Admin actor logs in with full privileges." }
          ]
        },
        {
          img: "assets/papers/art9_p10.jpg",
          label: "Page 10/10 — 22/22 'Succeed' Results & Conclusion",
          callouts: [
            { num: 1, tag: "RESULT", color: "#0891b2", text: "Table 1 ends at test #22 with status 'Succeed' (22/22 = 100%)." },
            { num: 2, tag: "CONCLUSION", color: "#7c3aed", text: "Declares app functional for IT Dept; misses end-user survey." },
            { num: 3, tag: "REFS", color: "#334155", text: "9 sources on web systems, PHP, MySQL, and Laravel." }
          ]
        }
      ]
    }
  },

  quizzes: {
    meth: [
      {
        q: "What is the clearest difference between Quantitative and Qualitative research?",
        opts: [
          "Quantitative uses interviews only; Qualitative uses SPSS formulas",
          "Quantitative uses numbers and statistics; Qualitative uses words, interviews, and observations",
          "Quantitative has no sample; Qualitative needs 1,000 participants",
          "Both methods are completely the same"
        ],
        ans: 1,
        right: "Quantitative works with measurable numbers and statistics (test scores, % errors). Qualitative works with words, interviews, observations, or SOP documents.",
        wrong: [
          "Swapped! Interviews are qualitative; SPSS formulas are quantitative.",
          "",
          "Quantitative definitely uses samples (like 30 vs 30 students), while qualitative can interview just a few leaders.",
          "Incorrect—their data types are fundamentally different (numbers vs words)."
        ],
        indoTip: "Kuantitatif = angka & statistik. Kualitatif = cerita, wawancara, observasi."
      },
      {
        q: "Why is Article 5 called a 'Quasi-Experimental' study?",
        opts: [
          "Because it compares two real school classes where students cannot be 100% strictly controlled like in a lab",
          "Because it does not include any tests",
          "Because it only tests 1 student",
          "Because it measures body angles with a 3D sensor"
        ],
        ans: 0,
        right: "Real classroom students cannot be strictly controlled or randomized like lab chemicals, so comparing two intact school groups is a quasi-experiment.",
        wrong: [
          "",
          "Incorrect—Article 5 runs both pre-tests and post-tests.",
          "Incorrect—it compares 30 students vs 30 students.",
          "The 3D Kinect sensor belongs to Article 2."
        ],
        indoTip: "Kuasi (semu) = bandingkan 2 kelas sekolah asli yang siswanya tak bisa dikontrol mutlak seperti di lab."
      },
      {
        q: "Which of the 5 exam articles explicitly uses a Quantitative Quasi-Experimental method?",
        opts: [
          "Articles 1 and 7",
          "Article 9 only",
          "Article 5 only",
          "Article 2 only"
        ],
        ans: 2,
        right: "Only Article 5 explicitly writes 'quantitative quasi-experimental method' with SPSS t-tests in Section 2.",
        wrong: [
          "Articles 1 and 7 focus on building software (System Development).",
          "Article 9 uses 7-stage SDLC Prototyping, not classroom testing.",
          "",
          "Article 2 evaluates 3D engineering accuracy on 11 males, not two classroom groups."
        ],
        indoTip: "Hanya Artikel 5 yang tertulis jelas memakai kuasi-eksperimen kuantitatif."
      },
      {
        q: "Which articles mainly focus on System Development (building software) rather than classroom experiments?",
        opts: [
          "Articles 1, 7, and 9",
          "Only Article 5",
          "Only Article 2",
          "None of them build software"
        ],
        ans: 0,
        right: "Articles 1 (PHP ta'aruf site), 7 (VB desktop payroll), and 9 (Laravel announcement web) all focus on designing and building information systems.",
        wrong: [
          "",
          "Article 5 tests an app in an elementary school experiment rather than UML/system design.",
          "Article 2 builds a 3D AR app, yet Articles 1, 7, and 9 are pure information system builds.",
          "Incorrect—most papers in this set build software apps!"
        ],
        indoTip: "Artikel 1, 7, dan 9 fokus utamanya merakit aplikasi/website."
      },
      {
        q: "What is 'Black Box testing' in Articles 1 and 9?",
        opts: [
          "Testing buttons, inputs, and outputs as a user without inspecting internal source code",
          "Putting hardware inside a dark wooden box",
          "Computing Cronbach's Alpha in SPSS",
          "Wearing a black leather belt in front of Kinect"
        ],
        ans: 0,
        right: "Black Box testing checks whether features (login, search, save) give expected outputs from the outside without opening the program code.",
        wrong: [
          "",
          "Literal trap! It's a software testing term, not a physical box.",
          "Cronbach's Alpha is statistical reliability in Article 5.",
          "Black belts causing IR tracking errors appear in Article 2."
        ],
        indoTip: "Black Box = tes klik fitur dari luar tanpa membongkar kode program."
      },
      {
        q: "Where do qualitative activities appear across Articles 1, 5, and 7?",
        opts: [
          "Early meetings, interviews, or SOP observation to discover the user problem",
          "Computing Cosine Similarity scores across 18 keywords",
          "Calculating Sig. = 0.103 in SPSS",
          "Measuring shoulder lengths in inches"
        ],
        ans: 0,
        right: "Before building systems, authors met ta'aruf leaders (Art. 1), interviewed teachers/pupils (Art. 5), or checked factory SOPs (Art. 7)—early qualitative fact-finding.",
        wrong: [
          "",
          "Vector similarity math is numerical, not qualitative.",
          "SPSS p-values belong to quantitative statistics.",
          "Tape measurements in inches are quantitative numbers."
        ],
        indoTip: "Unsur kualitatif hanya muncul di tahap awal (wawancara/observasi masalah)."
      },
      {
        q: "Group 4 Topic (Fact vs. Opinion): which statement is a verifiable FACT?",
        opts: [
          "Direct teaching is 'excessively dull'",
          "Manual WhatsApp matching is terribly stressful",
          "PT. Bio Pilar Utama staff love the payroll app",
          "Female candidate B2 scored 0.897085 (90%) in Table 3 of Article 1"
        ],
        ans: 3,
        right: "90% (0.897085) is a directly verifiable number printed inside Table 3 of Article 1.",
        wrong: [
          "'Excessively dull' (too boring) is the author's subjective feeling (Opinion).",
          "'Terribly stressful' has no measurement table backing it (Opinion).",
          "Article 7 contains no staff survey to prove satisfaction (Opinion).",
          ""
        ],
        indoTip: "Fakta = ada angka atau data nyata di tabel/diagram artikel."
      },
      {
        q: "Which statement is an AUTHOR OPINION rather than a verified fact?",
        opts: [
          "Table 2 of Article 5 reports Sig. = 0.103",
          "All 22 Admin test cases in Article 9 succeeded",
          "Article 9's website solved communication problems for students even though no students were surveyed",
          "Article 7's Class Diagram has 7 database tables"
        ],
        ans: 2,
        right: "Because Table 1 only tested Admin buttons and never surveyed students or lecturers, claiming students are helped is an unproven author opinion.",
        wrong: [
          "Sig. = 0.103 is printed directly in SPSS Table 2 (Fact).",
          "22 'Succeed' rows appear directly in Table 1 (Fact).",
          "",
          "The 7 tables are drawn explicitly in Article 7's Class Diagram (Fact)."
        ],
        indoTip: "Klaim mahasiswa terbantu tanpa survei mahasiswa = Opini penulis."
      }
    ],

    art1: [
      {
        q: "What is the main system built in Article 1?",
        opts: [
          "A desktop payroll application for a factory",
          "An Islamic matchmaking (ta'aruf) website named Syari'ah Mate",
          "A Kinect 3D virtual dressing room",
          "A fraction-learning app for elementary kids"
        ],
        ans: 1,
        right: "Article 1 creates the Syari'ah Mate web recommendation system for Forum Ta'aruf Padi Melati.",
        wrong: ["That is Article 7.", "", "That is Article 2.", "That is Article 5."],
        indoTip: "Artikel 1 = Web pencocok jodoh ta'aruf Syari'ah Mate."
      },
      {
        q: "What problem did Forum Ta'aruf Padi Melati face before this website?",
        opts: [
          "Their Laravel website crashed",
          "Applicants sent biodata via WhatsApp, forcing slow manual matching by leaders",
          "Excel exceeded its file size limit",
          "Shiny black belts blocked the IR sensor"
        ],
        ans: 1,
        right: "Before Syari'ah Mate, biodata and criteria came through WhatsApp and had to be matched manually one by one.",
        wrong: ["Laravel is Article 9.", "", "Excel size limits are Article 7.", "IR belts are Article 2."],
        indoTip: "Masalah awal: biodata ta'aruf dikirim via WhatsApp lalu dicocokkan manual."
      },
      {
        q: "Which 4 text preprocessing steps clean partner criteria before calculation?",
        opts: [
          "Case folding, Tokenizing/Parsing, Stop word removal, and Stemming",
          "Login, CRUD, Print Slip, and Tax Math",
          "Concrete, Pictorial, Abstract, and Pre-test",
          "T-pose front, T-pose back, Face API, and Hand-swipe"
        ],
        ans: 0,
        right: "The 4 exact steps are Case folding -> Tokenizing/Parsing -> Stop word removal -> Stemming.",
        wrong: ["", "Those are payroll tasks (Art. 7).", "Those belong to Article 5.", "Those belong to Article 2."],
        indoTip: "4 preprocessing teks: huruf kecil, pecah kata, hapus kata sambung, kata dasar."
      },
      {
        q: "How many keywords were compared in Table 2, and which stack powers the site?",
        opts: [
          "5 keywords; Visual Basic + SQL Server",
          "18 keywords; PHP + MySQL",
          "22 keywords; Laravel MVC",
          "25 joints; Unity3D + C#"
        ],
        ans: 1,
        right: "Table 2 evaluates 18 personality/criteria keywords in a PHP website backed by MySQL.",
        wrong: ["Visual Basic + SQL Server is Article 7.", "", "Laravel is Article 9.", "Unity3D + 25 joints is Article 2."],
        indoTip: "Memakai 18 kata kunci di PHP dan database MySQL."
      },
      {
        q: "In Table 3 (Male A vs Females B1–B6), who scored the highest match?",
        opts: [
          "Female B6 at 64%",
          "Female B1 at 89%",
          "Female B2 at 90% (0.897085)",
          "Female B3 at 80%"
        ],
        ans: 2,
        right: "Female candidate B2 ranked #1 at 0.897085 (90%), followed by B1 (89%) and B3 (80%).",
        wrong: ["B6 was lowest at 64%.", "B1 came second at 89%.", "", "B3 was third at 80%."],
        indoTip: "Skor tertinggi diraih wanita B2 sebesar 90% (0.897085)."
      },
      {
        q: "Who is allowed to view the 'DATA COCOK' match page, and why?",
        opts: [
          "Any internet visitor, for public transparency",
          "Only the Admin, because ta'aruf rules let users register while Admins contact matches",
          "Only UMY students",
          "Nobody can open it"
        ],
        ans: 1,
        right: "Under Islamic ta'aruf privacy, candidates only register while only the Admin views DATA COCOK and reaches out.",
        wrong: ["Public browsing violates ta'aruf privacy rules.", "", "This serves Muhammadiyah Bantul's ta'aruf forum, not UMY IT students.", "Admins log in and open it."],
        indoTip: "Khusus Admin yang melihat DATA COCOK demi aturan privasi ta'aruf."
      },
      {
        q: "How were the web features validated at the end of Article 1?",
        opts: [
          "Paired t-test in SPSS",
          "Tape measure on 11 males",
          "Black Box functional testing (valid)",
          "Not tested at all"
        ],
        ans: 2,
        right: "Section 4 (Conclusion) states functional features were tested via Black Box testing with valid results.",
        wrong: ["SPSS t-test is Article 5.", "Tape measure is Article 2.", "", "Article 7 lacked test tables—Article 1 ran Black Box."],
        indoTip: "Diuji fungsi tombolnya dengan Black Box testing (hasil valid)."
      },
      {
        q: "Which TWO editorial flaws/contradictions can you point out in Article 1?",
        opts: [
          "Sig. = 0.103 is > 0.05, and Fig. 5 has the wrong label",
          "Page 2 wrongly says '0 = similar', and the text says '5 women' even though Tables 1–3 list 6 women (B1–B6)",
          "No database was used",
          "Black belts vanished from infrared"
        ],
        ans: 1,
        right: "Section 1 contradicts Section 2 by saying 0 = similar, and the text writes '5 women' while Tables 1–3 compare B1–B6 (6 women).",
        wrong: ["Those flaws belong to Articles 5 and 9.", "", "MySQL is used.", "IR belt issue is Article 2."],
        indoTip: "Typo hal. 2 (0=similar) & salah tulis 5 wanita padahal tabelnya 6 (B1–B6)."
      }
    ],

    art2: [
      {
        q: "What does Article 2 build and which hardware sensor does it rely on?",
        opts: [
          "An Android math fraction game",
          "A real-time 3D AR Virtual Dressing Room powered by 1 Microsoft Kinect V2 depth sensor",
          "A Laravel announcement portal",
          "An offline payroll desktop app"
        ],
        ans: 1,
        right: "Article 2 evaluates a single Microsoft Kinect V2 depth sensor for a 3D Augmented Reality virtual dressing room.",
        wrong: ["Math game is Article 5.", "", "Laravel portal is Article 9.", "Desktop payroll is Article 7."],
        indoTip: "Ruang ganti virtual 3D AR memakai 1 sensor Kinect V2."
      },
      {
        q: "What shopping problem and research gap does Article 2 address?",
        opts: [
          "Online clothes shops only show 2D photos, and older 1-camera studies did not measure 3D body perimeters",
          "Ta'aruf biodata matching on WhatsApp was slow",
          "Online elementary school math felt boring",
          "Telegram messages piled up"
        ],
        ans: 0,
        right: "2D product photos fail to guarantee fit, and earlier single-sensor works skipped 5 critical 3D perimeters (chest, waist, hip, thigh, knee).",
        wrong: ["", "That's Article 1.", "That's Article 5.", "That's Article 9."],
        indoTip: "Foto toko online masih 2D, dan riset 1-kamera lama belum ukur 5 keliling tubuh 3D."
      },
      {
        q: "How must a user stand so Kinect V2 captures full front & back body measurements?",
        opts: [
          "Sit still for 1 minute",
          "Hold a T-pose facing the sensor for 5s, then facing away for 5s",
          "Jump up and down for 30s",
          "Upload 2 photos into SQL Server"
        ],
        ans: 1,
        right: "Users hold a T-pose for 5 seconds facing the camera and 5 seconds facing away so depth pixels capture full 3D contours.",
        wrong: ["Sitting hides leg and hip measurements.", "", "Jumping breaks skeleton joint tracking.", "No photo uploads or SQL Server exist here."],
        indoTip: "Wajib T-pose 5 detik menghadap sensor + 5 detik membelakangi sensor."
      },
      {
        q: "How many skeleton joints and 3D perimeters does C# WPF track?",
        opts: [
          "10 joints and 2 perimeters",
          "25 skeleton joints (for lengths) and 5 3D body perimeters (chest, waist, hip, thigh, knee)",
          "3 actors and 7 tables",
          "18 keywords and 4 cleaning steps"
        ],
        ans: 1,
        right: "Kinect V2 tracks 25 skeleton joints for linear lengths and computes 5 3D perimeters filtered via median.",
        wrong: ["Wrong counts.", "", "That's Article 7 UML.", "That's Article 1."],
        indoTip: "Mengukur 25 sendi kerangka dan 5 keliling tubuh 3D."
      },
      {
        q: "How do Unity3D, Azure Face API, and hand gestures work together?",
        opts: [
          "Admin filters target users and prints pay slips",
          "Azure Face API detects gender, torso perimeter picks unisex XXS–XXL size, and left/right hand-swipe changes 3D clothes (10s auto-exit)",
          "Random sampling splits 30 students",
          "Cosine Similarity ranks 6 candidates"
        ],
        ans: 1,
        right: "Azure Face API detects gender; largest torso perimeter chooses XXS–XXL; 3D Max .fbx rigs move in Unity3D; hand-swipes switch clothes.",
        wrong: ["Those are Articles 9 & 7.", "", "That's Article 5.", "That's Article 1."],
        indoTip: "Azure Face API cek gender, ukuran XXS–XXL otomatis, usap tangan ganti baju."
      },
      {
        q: "What accuracy did Table 2 find when testing 11 male subjects against a tape measure?",
        opts: [
          "Average error exceeded 50%",
          "All average errors stayed below 10% (2.86% shoulder up to 8.22% knee)",
          "Post-test average reached 87.00",
          "22 test scenarios passed"
        ],
        ans: 1,
        right: "All 9 body measurements across M1–M11 averaged under 10% relative error (from 2.86% shoulder to 8.22% knee).",
        wrong: ["Only 1 single reading (M6 knee) spiked, while the overall averages stayed < 10%.", "", "87.00 is Article 5.", "22 tests are Article 9."],
        indoTip: "Uji 11 pria vs meteran: seluruh rata-rata error di bawah 10% (2.86%–8.22%)."
      },
      {
        q: "What are the 3 real-world causes of large measurement errors in Article 2?",
        opts: [
          "Excel limits, wrong formulas, and PPh 21 tax",
          "Baggy/wrinkled clothes, improper T-pose, and shiny black items (like a belt) invisible to IR",
          "Message stacking and missing filters",
          "Sig. = 0.103 and text mismatch"
        ],
        ans: 1,
        right: "Figures 12–14 show loose/baggy clothes, wrong T-pose posture, and shiny black surfaces absorbing IR light cause deviations.",
        wrong: ["Those are Article 7 issues.", "", "Those are Article 9 issues.", "That is Article 5's flaw."],
        indoTip: "3 biang error: baju longgar (baggy), T-pose salah, & benda hitam mengilap tak pantulkan IR."
      },
      {
        q: "Why does the measuring app use the 'median' value when finding body perimeters?",
        opts: [
          "To eliminate noisy outlier depth pixels from edges",
          "To sort the 30 references",
          "To calculate Cronbach's Alpha",
          "To prevent WhatsApp chats from piling up"
        ],
        ans: 0,
        right: "Raw depth camera pixels flicker at clothing edges, so taking the median suppresses single-pixel outliers cleanly.",
        wrong: ["", "Unrelated to references.", "Cronbach's Alpha is Article 5.", "Chat stacking is Article 9."],
        indoTip: "Median dipakai untuk membuang piksel error/noise di tepi kamera depth."
      }
    ],

    art5: [
      {
        q: "What math topic does Article 5 teach, and at which school?",
        opts: [
          "Employee tax at PT. Bio Pilar Utama",
          "Elementary school math fractions at SDN 1 Sukerejo, Boyolali",
          "Ta'aruf compatibility at Padi Melati",
          "Laravel development at UMY"
        ],
        ans: 1,
        right: "Article 5 develops and tests a Computer-Assisted Instruction app for fractions at SDN 1 Sukerejo, Boyolali.",
        wrong: ["Article 7.", "", "Article 1.", "Article 9."],
        indoTip: "Materi pecahan anak SD di SDN 1 Sukerejo Boyolali."
      },
      {
        q: "Why did the authors focus on fractions?",
        opts: [
          "Surveys & interviews with grades 4–6 students and teachers showed fractions were hardest during pandemic online classes",
          "2D online clothing photos looked flat",
          "Telegram chats had no recipient filter",
          "Excel hit file size limits"
        ],
        ans: 0,
        right: "Preliminary questionnaires and interviews revealed fractions were the toughest math topic without visual media.",
        wrong: ["", "Article 2.", "Article 9.", "Article 7."],
        indoTip: "Survei awal guru & kelas 4–6 membuktikan pecahan paling susah saat online."
      },
      {
        q: "What do 'CAI', 'CPA', and 'Paivio's Dual Coding Theory' mean here?",
        opts: [
          "CAI = computer learning media; CPA = Concrete-Pictorial-Abstract; Paivio = combining visual + verbal memory",
          "Cosine vectors and MySQL tables",
          "Visual Basic and SQL Server",
          "3D Max Bone IK Chain rigging"
        ],
        ans: 0,
        right: "Students progress from concrete objects -> pictures -> fraction symbols (CPA) using visual + verbal cues (Dual Coding) in a CAI app.",
        wrong: ["", "Article 1.", "Article 7.", "Article 2."],
        indoTip: "CAI = media komputer; CPA = benda nyata→gambar→simbol; Paivio = gabung kata & visual."
      },
      {
        q: "What exact research method and sample design appear in Section 2?",
        opts: [
          "7-stage SDLC Prototyping with 1 Admin",
          "Quantitative quasi-experimental method comparing 30 students without CAI vs 30 with CAI (df = 29)",
          "Case study testing 11 adult males",
          "Black Box testing across 6 female candidates"
        ],
        ans: 1,
        right: "Section 2 explicitly states 'quantitative quasi-experimental method' with random sampling of N=30 per group (df=29).",
        wrong: ["Article 9.", "", "Article 2.", "Article 1."],
        indoTip: "Metode: Kuantitatif Kuasi-Eksperimen (30 tanpa app vs 30 pakai app)."
      },
      {
        q: "What did Table 3's Cronbach's Alpha equal, and what does it prove?",
        opts: [
          "0.103 — statistically significant gain",
          "0.870 across 4 items — confirming the survey instrument is reliable",
          "0.897 — top ta'aruf match score",
          "2.86% — Kinect shoulder accuracy"
        ],
        ans: 1,
        right: "Cronbach's Alpha reached 0.870 across 4 items, verifying strong questionnaire reliability.",
        wrong: ["0.103 is Table 2 post-test Sig. (> 0.05 = NOT significant).", "", "0.897 is Article 1.", "2.86% is Article 2."],
        indoTip: "Cronbach's Alpha = 0.870 membuktikan instrumen tes reliabel."
      },
      {
        q: "What were the Pre-test and Post-test average scores (Tables 4 & 5)?",
        opts: [
          "Pre-test: 76.33 vs 76.00; Post-test: 85.67 (without CAI) vs 87.00 (with CAI)",
          "Pre-test: 10 vs 20; Post-test: 90 vs 95",
          "Pre-test: 89%; Post-test: 22 Succeed",
          "No score tables appear in Article 5"
        ],
        ans: 0,
        right: "Groups began evenly at 76.33 vs 76.00, then reached 85.67 (non-CAI) vs 87.00 (with CAI).",
        wrong: ["", "Made-up figures.", "Articles 1 & 9.", "Tables 1–5 are all included."],
        indoTip: "Pre-test ~76 lalu Post-test jadi 87.00 (CAI) vs 85.67 (tanpa CAI)."
      },
      {
        q: "Why is Table 2's statistical claim critically weak?",
        opts: [
          "Table 2 reports Sig. = 0.103 (> 0.05), so the post-test gain is NOT statistically significant, plus Section 2.1 p-values mismatch the tables",
          "Only 3 girls participated",
          "Kinect missed black shoes",
          "SQL Server lacked a web UI"
        ],
        ans: 0,
        right: "Significance requires Sig. < 0.05; Table 2 is 0.103 (> 0.05), Section 2.1 lists mismatched p-values (0.030, 0.083...), and no app UI screenshots exist.",
        wrong: ["", "Sample size is 30 per group.", "Kinect is Article 2.", "SQL Server is Article 7."],
        indoTip: "Kelemahan fatal: Sig. = 0.103 (> 0.05 = belum signifikan) & angka teks tak cocok tabel!"
      },
      {
        q: "Which phrase in Article 5 is a subjective AUTHOR OPINION rather than a numerical fact?",
        opts: [
          "Sample size N = 30 per group (df = 29)",
          "Calling direct teaching 'excessively dull' (too boring) without measuring boredom",
          "Pre-test mean = 76.33 in Table 4",
          "Cronbach's Alpha = 0.870 in Table 3"
        ],
        ans: 1,
        right: "'Excessively dull' is a subjective opinion adjective, unlike N=30, 76.33, and 0.870 which sit in SPSS tables.",
        wrong: ["Table fact.", "", "Table fact.", "Table fact."],
        indoTip: "Menyebut ceramah guru 'excessively dull' = Opini subjektif penulis."
      }
    ],

    art7: [
      {
        q: "What application is built in Article 7, and for which company?",
        opts: [
          "A Laravel portal for UMY",
          "An offline desktop employee payroll system for PT. Bio Pilar Utama",
          "A ta'aruf site for Padi Melati",
          "A 3D Kinect dressing mirror"
        ],
        ans: 1,
        right: "Article 7 builds a desktop payroll information system for PT. Bio Pilar Utama (wastewater treatment supplier).",
        wrong: ["Article 9.", "", "Article 1.", "Article 2."],
        indoTip: "Aplikasi payroll desktop PT. Bio Pilar Utama."
      },
      {
        q: "How did PT. Bio Pilar Utama store employee records and compute pay previously?",
        opts: [
          "Laravel MVC and 12 MySQL tables",
          "Paper books for records and manual Microsoft Excel sheets for salary calculations",
          "Kinect V2 sensor scans",
          "WhatsApp and Telegram groups"
        ],
        ans: 1,
        right: "Records stayed in physical books and pay was computed manually in Excel, causing frequent mistakes.",
        wrong: ["Article 9.", "", "Article 2.", "Article 9 / 1."],
        indoTip: "Sebelumnya catat di buku dan hitung gaji manual di Microsoft Excel."
      },
      {
        q: "Which 4 exact Excel inefficiencies are listed in Section 2 (Method) of Article 7?",
        opts: [
          "Message stacking, no filtering, baggy clothes, bad T-pose",
          "Formula mistakes, file size limits, incomplete employee data, and tough income tax (PPh 21) math",
          "Case folding, tokenizing, stop words, stemming",
          "Concrete, pictorial, abstract, Cronbach's Alpha"
        ],
        ans: 1,
        right: "Section 2 names: (1) formula calculations, (2) file size limitations, (3) incomplete employee data, (4) income tax (PPh 21).",
        wrong: ["Articles 9 & 2.", "", "Article 1.", "Article 5."],
        indoTip: "4 masalah Excel: salah rumus, batas file, data tak lengkap, & hitung pajak PPh 21."
      },
      {
        q: "Which tools power Article 7's desktop payroll system?",
        opts: [
          "PHP Laravel + MySQL",
          "Unity3D + Azure Face API",
          "Microsoft Visual Basic (desktop GUI) + SQL Server (RDMS)",
          "PHP + Cosine Similarity"
        ],
        ans: 2,
        right: "It runs offline on Windows using Visual Basic paired with SQL Server.",
        wrong: ["Article 9.", "Article 2.", "", "Article 1."],
        indoTip: "Teknologinya: Visual Basic (desktop offline) + SQL Server."
      },
      {
        q: "How many actors appear in Article 7's Use Case Diagram?",
        opts: [
          "1 actor: Admin only",
          "3 actors: Admin, Administration, and Finance admin",
          "6 female actors B1–B6",
          "30 elementary pupils"
        ],
        ans: 1,
        right: "Figure 1 shows 3 actors: Admin, Administration, and Finance admin.",
        wrong: ["1 actor is Article 9.", "", "B1–B6 is Article 1.", "30 pupils is Article 5."],
        indoTip: "Ada 3 aktor Use Case: Admin, Administration, & Finance admin."
      },
      {
        q: "How many database tables are in Article 7's Class Diagram?",
        opts: [
          "12 MySQL tables (info_proditi)",
          "7 tables (user, karyawan, jabatan, departemen, gaji, pendapatan, potongan)",
          "4 tables only",
          "25 skeleton joints"
        ],
        ans: 1,
        right: "The Class Diagram designs 7 relational tables: user, karyawan, jabatan, departemen, gaji, pendapatan, potongan.",
        wrong: ["12 tables belong to Article 9.", "", "Incorrect count—there are 7.", "25 joints belong to Article 2."],
        indoTip: "Class Diagram punya 7 tabel SQL Server."
      },
      {
        q: "What key manual task does Conclusion say the payroll app eliminates?",
        opts: [
          "It removes manual income tax (PPh 21) calculation and prints pay slips & monthly reports",
          "It removes baggy clothes scanning errors",
          "It prevents WhatsApp message stacking",
          "It teaches fraction math visually"
        ],
        ans: 0,
        right: "Conclusion confirms it eliminates manual tax math, stores full records, and prints pay slips and reports.",
        wrong: ["", "Article 2.", "Article 9.", "Article 5."],
        indoTip: "Menghapus hitung pajak manual & mencetak slip gaji otomatis."
      },
      {
        q: "What is Article 7's biggest weakness compared to Articles 1, 2, 5, and 9?",
        opts: [
          "It only shows UI screenshots with NO formal testing table (no Black Box or accuracy table), and runs offline only",
          "Sig. = 0.103 > 0.05",
          "Confuses 5 women with 6 women",
          "Figure 5 is mislabeled 'Database details'"
        ],
        ans: 0,
        right: "Unlike the other 4 papers, Article 7 provides zero empirical or functional test tables—only screen captures.",
        wrong: ["", "Article 5 flaw.", "Article 1 flaw.", "Article 9 flaw."],
        indoTip: "Kelemahan terbesar: hanya tampilkan screenshot layar, tanpa tabel uji coba sama sekali!"
      }
    ],

    art9: [
      {
        q: "What is Article 9 about?",
        opts: [
          "A Kinect 3D dressing room",
          "A factory payroll desktop app",
          "A web information system for UMY's IT Department built with Laravel",
          "An elementary fraction app"
        ],
        ans: 2,
        right: "Article 9 builds a department announcement website for UMY's Information Technology Department.",
        wrong: ["Article 2.", "Article 7.", "", "Article 5."],
        indoTip: "Web sistem informasi pengumuman Prodi TI UMY."
      },
      {
        q: "Which TWO WhatsApp and Telegram problems does Article 9 fix?",
        opts: [
          "Excel size limits and PPh 21 tax",
          "Excessive message stacking (posts get buried) and absence of recipient filtering",
          "Cosine typos and slow manual matching",
          "Baggy clothes and shiny black belts"
        ],
        ans: 1,
        right: "Important posts piled up under chats ('excessive stacking') and couldn't be filtered to specific readers.",
        wrong: ["Article 7.", "", "Article 1.", "Article 2."],
        indoTip: "2 masalah WA/Telegram: pesan ketumpuk (excessive stacking) & tanpa filter penerima."
      },
      {
        q: "Which SDLC method did Musyary and colleagues apply in Section 2?",
        opts: [
          "Quantitative quasi-experiment",
          "7-stage SDLC Prototyping model",
          "Strict Waterfall without iteration",
          "Cosine Similarity vectors"
        ],
        ans: 1,
        right: "Section 2 and Figure 1 follow the 7-stage SDLC Prototyping model.",
        wrong: ["Article 5.", "", "Explicitly uses Prototyping, not Waterfall.", "Article 1."],
        indoTip: "Metode: SDLC Prototyping 7 tahap."
      },
      {
        q: "What architecture and database power Article 9's website?",
        opts: [
          "PHP Laravel (MVC pattern) + MySQL database 'info_proditi' (12 tables)",
          "Visual Basic + SQL Server (7 tables)",
          "C# WPF + Unity3D",
          "Static HTML with zero database"
        ],
        ans: 0,
        right: "Built with PHP Laravel (MVC) and a 12-table MySQL database named info_proditi.",
        wrong: ["", "Article 7.", "Article 2.", "Uses a 12-table MySQL DB via XAMPP/HeidiSQL."],
        indoTip: "Pakai Laravel MVC & database MySQL info_proditi (12 tabel)."
      },
      {
        q: "Who is in the Use Case Diagram, and how many classes sit in the Class Diagram?",
        opts: [
          "3 actors (Admin, Administration, Finance) and 7 classes",
          "1 actor (Admin) and 5 classes",
          "6 female candidates and 18 keywords",
          "30 students"
        ],
        ans: 1,
        right: "Only 1 actor (Admin) manages posts, backed by 5 classes in the Class Diagram.",
        wrong: ["3 actors + 7 tables belong to Article 7.", "", "Article 1.", "Article 5."],
        indoTip: "Use Case cuma 1 aktor (Admin) + 5 class di Class Diagram."
      },
      {
        q: "Which recipient groups can the Admin filter announcements to?",
        opts: [
          "Brides and grooms",
          "Dosen (lecturers), karyawan (staff), and mahasiswa (students)",
          "Grades 4–6 elementary pupils",
          "Factory finance officers only"
        ],
        ans: 1,
        right: "Admins target posts specifically to dosen, karyawan, or mahasiswa.",
        wrong: ["Article 1.", "", "Article 5.", "Article 7."],
        indoTip: "Admin bisa filter penerima: dosen, karyawan, atau mahasiswa."
      },
      {
        q: "What were the functional testing results in Table 1?",
        opts: [
          "Only 10 of 22 cases passed",
          "All 22 out of 22 Admin test cases passed with 'Succeed' (100%)",
          "Average error was 4.76%",
          "Post-test score reached 87.00"
        ],
        ans: 1,
        right: "Every single one of the 22 Admin test scenarios in Table 1 (login, CRUD, search, download, add recipient) succeeded.",
        wrong: ["None failed—22/22 passed.", "", "Article 2.", "Article 5."],
        indoTip: "Tabel 1: seluruh 22 dari 22 uji fungsional berstatus Succeed!"
      },
      {
        q: "What key limitation and caption mistake exist in Article 9?",
        opts: [
          "Table 1 only tested Admin workflows (no student/lecturer survey), and Figure 5 is mislabeled 'Database details'",
          "Page 2 says 0 = similar",
          "No test table appears at all",
          "Baggy clothes caused IR errors"
        ],
        ans: 0,
        right: "22 tests only prove Admin workflows run—students/lecturers were never surveyed—and Fig. 5 has a wrong caption.",
        wrong: ["", "Article 1.", "Article 7.", "Article 2."],
        indoTip: "Belum survei kepuasan mahasiswa/dosen & salah caption Figure 5."
      }
    ]
  },

  interviews: {
    art1: [
      {
        stage: "Topic & Problem",
        prompt: "Okay Ilham, you got Article 1. Explain clearly: what is this site about and what real problem did it solve?",
        opts: [
          "It is a desktop payroll app because Excel formulas caused errors at PT. Bio Pilar Utama.",
          "It is Syari'ah Mate, a ta'aruf matchmaking site. Forum Padi Melati used WhatsApp manually, which made matching biodata slow and hard.",
          "It builds a 3D virtual dressing room because online shops only show 2D photos.",
          "It builds a Laravel web portal because Telegram group chats bury department news."
        ],
        ans: 1,
        praise: "Clear and exact! You stated what it is and why it was needed.",
        scold: "Wrong article! Don't mix up Syari'ah Mate with payroll or 3D cameras.",
        expRight: "Article 1 builds Syari'ah Mate for Forum Ta'aruf Padi Melati Bantul to replace slow manual WhatsApp matching.",
        expWrong: ["That is Article 7.", "", "That is Article 2.", "That is Article 9."],
        indoTip: "Artikel 1 = web ta'aruf Syari'ah Mate pengganti cocokkan biodata WhatsApp manual."
      },
      {
        stage: "Method & Process",
        prompt: "What method or algorithm do they use? Is this a quantitative quasi-experiment?",
        opts: [
          "No. It is a system development study (PHP & MySQL) using 4 text preprocessing steps and Cosine Similarity across 18 keywords, validated with Black Box testing.",
          "Yes, it compares 30 students in SPSS.",
          "It uses 7-stage SDLC Prototyping with Laravel MVC.",
          "It tracks 25 skeleton joints with Kinect V2."
        ],
        ans: 0,
        praise: "Spot on! Clean distinction—not a classroom quasi-experiment.",
        scold: "Watch out! Quasi-experiments belong only to Article 5.",
        expRight: "Built with PHP + MySQL; uses case folding, tokenizing, stop words, stemming -> Cosine Similarity (18 keywords) -> Black Box test.",
        expWrong: ["", "Article 5 only.", "Article 9.", "Article 2."],
        indoTip: "Bukan kuasi-eksperimen! Ini bangun sistem PHP+MySQL + Cosine Similarity 18 kata kunci."
      },
      {
        stage: "Results & Privacy Rule",
        prompt: "Give me the exact matching result from Table 3, and explain who can view DATA COCOK.",
        opts: [
          "Female B6 scored highest at 90%, and all members browse matches freely.",
          "Female B2 scored highest at 90% (0.897085) against Male A. Only the Admin can see DATA COCOK and contact candidates to preserve ta'aruf rules.",
          "All 22 functional tests passed under 10% error.",
          "Post-test score rose from 76.00 to 87.00."
        ],
        ans: 1,
        praise: "Strong! Exact score plus the ta'aruf privacy rule.",
        scold: "Check Table 3 and Figure 3 again—B6 was lowest and users cannot browse matches.",
        expRight: "Female B2 scored 0.897085 (90%). Users only register; Admin controls DATA COCOK.",
        expWrong: ["B6 scored 64%, and DATA COCOK is Admin-only.", "", "Articles 9 and 2.", "Article 5."],
        indoTip: "B2 tertinggi 90% (0.897), dan halaman DATA COCOK khusus Admin."
      },
      {
        stage: "Critical Flaws",
        prompt: "Criticize the paper as an academic reader. What contradictions or typos did you catch?",
        opts: [
          "Table 2 shows Sig. = 0.103 (> 0.05).",
          "Page 2 wrongly says '0 = similar' contradicting Section 2 ('nearer to 1'), and the text says '5 women' while Tables 1–3 compare 6 women (B1–B6).",
          "There is zero testing table, only screenshots.",
          "There are no errors at all."
        ],
        ans: 1,
        praise: "Sharp reading! Spotting text-vs-table mismatches earns top Content points.",
        scold: "That flaw belongs to a different paper—look at page 2 and Table 3 of Article 1.",
        expRight: "Two real editorial flaws: 0 vs 1 contradiction on p.2, and 5 women written in text vs 6 candidates (B1–B6) in tables.",
        expWrong: ["Article 5.", "", "Article 7.", "Both errors clearly exist in the PDF."],
        indoTip: "Ada 2 salah tulis: 0=similar di hal. 2 & tulis '5 women' padahal tabelnya B1–B6."
      },
      {
        stage: "Fact vs. Opinion (Group 4)",
        prompt: "For Group 4's topic: give one verifiable FACT and one AUTHOR OPINION in Article 1.",
        opts: [
          "Fact: Female B2 scored 0.897085 (90%) in Table 3. Opinion: claiming manual WhatsApp matching was slow/hard without reporting timed durations.",
          "Fact: Excel is annoying. Opinion: 18 keywords exist.",
          "Fact: direct teaching is dull. Opinion: B2 scored 90%.",
          "Everything in a published journal is automatically a fact."
        ],
        ans: 0,
        praise: "Excellent! Clear separation of table evidence vs unproven claims.",
        scold: "Remember: Facts have table/measurement proof; Opinions do not.",
        expRight: "90% in Table 3 is verifiable data (Fact); unmeasured speed complaints about WhatsApp are an Opinion.",
        expWrong: ["", "Swapped—and Excel is Article 7.", "Swapped—'dull' is Article 5 Opinion.", "Papers always contain author arguments/opinions too."],
        indoTip: "90% di Tabel 3 = Fakta; keluhan WA lambat tanpa hitungan menit = Opini."
      }
    ],

    art2: [
      {
        stage: "Topic & Gap",
        prompt: "You drew Article 2. Explain what system it builds and what gap in online shopping/research it solves.",
        opts: [
          "A Laravel announcement portal for UMY students.",
          "A real-time 3D AR Virtual Dressing Room using one Kinect V2 sensor; online shops only show 2D photos, and older 1-camera studies skipped 3D body perimeters.",
          "A Visual Basic payroll desktop app.",
          "A fraction-learning app for Boyolali."
        ],
        ans: 1,
        praise: "Clear explanation of both the 2D shopping limit and the 3D perimeter gap.",
        scold: "Wrong paper! Focus on Article 2's 3D clothes simulation.",
        expRight: "Solves flat 2D shopping photos and measures 5 missing 3D body perimeters (chest, waist, hip, thigh, knee) with 1 Kinect V2.",
        expWrong: ["Article 9.", "", "Article 7.", "Article 5."],
        indoTip: "Ruang ganti 3D Kinect V2: atasi foto 2D & studi 1-kamera lama yang tak ukur keliling tubuh 3D."
      },
      {
        stage: "Workflow & Tech Stack",
        prompt: "Explain HOW the system scans the user and switches 3D clothes.",
        opts: [
          "Type 18 keywords in PHP and click DATA COCOK.",
          "Sit still for 1 minute while SQL Server prints a slip.",
          "Hold a T-pose 5s front + 5s back; C# WPF reads 25 skeleton joints & 5 median perimeters; Unity3D (+ Azure Face API & 3D Max .fbx) selects XXS–XXL size and switches outfits via hand-swipe gestures.",
          "30 students take an SPSS pre-test and post-test."
        ],
        ans: 2,
        praise: "Great step-by-step explanation of how both WPF and Unity3D work!",
        scold: "Check the 5+5s T-pose, 25 joints, and hand-swipe pipeline in Section 3.",
        expRight: "5s front + 5s back T-pose -> C# WPF (25 joints, 5 perimeters) -> Unity3D + Azure Face API (gender) + 3D Max (.fbx) -> hand-swipe + 10s auto-exit.",
        expWrong: ["Article 1.", "Article 7.", "", "Article 5."],
        indoTip: "T-pose 5 dtk depan + 5 dtk belakang → 25 sendi & 5 keliling → Unity3D pilih XXS–XXL & ganti baju via usap tangan."
      },
      {
        stage: "Quantitative Evidence",
        prompt: "Prove it works: how many subjects were tested in Table 2, and what were the error numbers?",
        opts: [
          "11 male subjects (M1–M11) vs. manual tape measure: ALL average errors stayed below 10% (2.86% shoulder up to 8.22% knee).",
          "30 students with Cronbach's Alpha 0.870.",
          "6 female candidates up to 90% match.",
          "No test table was included."
        ],
        ans: 0,
        praise: "Exact figures! Under 10% average error across 11 males.",
        scold: "Those numbers come from another article—check Table 2 on page 8.",
        expRight: "Table 2 tests M1–M11 against a tape measure: average relative errors ranged from 2.86% (shoulder) to 8.22% (knee)—all under 10%.",
        expWrong: ["", "Article 5.", "Article 1.", "Article 7."],
        indoTip: "Uji 11 pria vs meteran: seluruh rata-rata error < 10% (2.86% bahu sampai 8.22% lutut)."
      },
      {
        stage: "Error Causes",
        prompt: "Some individual readings still had spikes (like M6). Explain WHY measurement errors happened.",
        opts: [
          "WhatsApp messages piled up too fast.",
          "Three physical causes: wearing baggy/wrinkled clothes, holding an improper T-pose, and wearing shiny black items (like a belt) invisible to infrared.",
          "Table 2 Sig. was 0.103.",
          "Excel hit a file limit."
        ],
        ans: 1,
        praise: "Accurate! Naming all 3 infrared & pose issues shows deep mastery.",
        scold: "Think about Figures 12–14 in Article 2—physical clothing and IR limits!",
        expRight: "Baggy clothes widen body width, bad T-pose merges arms into chest, and shiny black objects do not reflect Kinect IR.",
        expWrong: ["Article 9.", "", "Article 5.", "Article 7."],
        indoTip: "3 sebab error: baju longgar (baggy), T-pose salah, & sabuk hitam mengilap tak pantulkan IR."
      },
      {
        stage: "Fact vs. Opinion (Group 4)",
        prompt: "For Group 4, separate one pure FACT from one AUTHOR OPINION in Article 2.",
        opts: [
          "Fact: Kinect looks futuristic. Opinion: knee error was 8.22%.",
          "Fact: average waist error on 11 males was 6.46% in Table 2. Opinion: claiming online shoppers will love and buy more clothes without any buyer survey.",
          "Fact: PPh 21 is tough. Opinion: 1 camera was used.",
          "All errors under 10% is an opinion."
        ],
        ans: 1,
        praise: "Passed! Data tables = Facts; unmeasured buyer feelings = Opinions.",
        scold: "Check which item is actually measured in Table 2!",
        expRight: "6.46% waist error in Table 2 is a Fact; claiming online customers will enjoy it without surveying shoppers is an Opinion.",
        expWrong: ["Swapped.", "", "PPh 21 is Article 7; 1 camera is a Fact.", "Table 2 proves < 10% is a Fact."],
        indoTip: "6.46% di Tabel 2 = Fakta; klaim pembeli online bakal suka tanpa survei pembeli = Opini."
      }
    ],

    art5: [
      {
        stage: "Topic & Problem",
        prompt: "You picked Article 5. Explain what it teaches, where it happened, and why it was built.",
        opts: [
          "Payroll software for PT. Bio Pilar Utama.",
          "A math fraction-learning app tested at SDN 1 Sukerejo Boyolali; surveys during pandemic online school showed fractions were hardest with direct teaching alone.",
          "A ta'aruf site for Forum Padi Melati.",
          "A 3D Kinect clothes try-on system."
        ],
        ans: 1,
        praise: "Clear summary of the topic, school, and survey motivation.",
        scold: "Wrong paper! Article 5 is an elementary school math app.",
        expRight: "Tests a CAI fraction app at SDN 1 Sukerejo Boyolali because surveys with teachers and grades 4–6 pupils showed fractions need visual aids.",
        expWrong: ["Article 7.", "", "Article 1.", "Article 2."],
        indoTip: "Aplikasi pecahan SD di SDN 1 Sukerejo Boyolali karena survei tunjukkan pecahan paling sulit."
      },
      {
        stage: "Research Method",
        prompt: "Explain what research method Article 5 uses, and WHY it is called 'quasi-experimental'.",
        opts: [
          "It uses 7-stage SDLC Prototyping with Laravel.",
          "It uses a quantitative quasi-experimental method (30 non-CAI vs 30 CAI students) with CPA & Paivio theory—called 'quasi' because real school classes cannot be 100% controlled like lab subjects.",
          "It uses qualitative interviews with zero statistics.",
          "It uses Black Box testing with 18 keywords."
        ],
        ans: 1,
        praise: "Best possible answer! You explained BOTH the method name and WHY 'quasi' fits.",
        scold: "Be careful: Article 5 is the ONLY pure quantitative quasi-experimental paper here!",
        expRight: "Compares two intact real classes (30 vs 30) using Concrete-Pictorial-Abstract + Dual Coding Theory and SPSS t-tests.",
        expWrong: ["Article 9.", "", "Interviews were only early prep; core test is SPSS.", "Article 1."],
        indoTip: "Kuantitatif kuasi-eksperimen (30 vs 30 anak); disebut kuasi karena siswa sekolah nyata tak bisa dikontrol kaku 100%."
      },
      {
        stage: "SPSS Numbers",
        prompt: "Give me the exact numbers: what were Cronbach's Alpha, Pre-test, and Post-test means?",
        opts: [
          "Cronbach's Alpha = 0.870 (reliable). Pre-test started near 76 (76.33 vs 76.00), and Post-test rose to 87.00 (with CAI) vs 85.67 (without CAI).",
          "Female B2 scored 90%.",
          "Average error was 2.86% on 11 males.",
          "All 22 functional tests succeeded."
        ],
        ans: 0,
        praise: "Sharp numerical recall!",
        scold: "Wrong article numbers—check Tables 3, 4, and 5 of Article 5.",
        expRight: "Alpha = 0.870 (4 items); Pre-test 76.33 vs 76.00; Post-test 85.67 vs 87.00.",
        expWrong: ["", "Article 1.", "Article 2.", "Article 9."],
        indoTip: "Alpha 0.870; Pre-test ~76; Post-test 87.00 (CAI) vs 85.67 (tanpa CAI)."
      },
      {
        stage: "Critical Weakness (The Trap!)",
        prompt: "The authors claim CAI beat traditional learning by 2%. Look closely at Table 2—why is that claim statistically weak?",
        opts: [
          "Table 2 shows Sig. = 0.103 (> 0.05), so the post-test difference is NOT statistically significant; plus Section 2.1 p-values mismatch the SPSS tables, and no UI screenshots exist.",
          "Yes, 0.103 is great because bigger than 0.05 means strong.",
          "Because a black leather belt ruined infrared scans.",
          "Because SQL Server only ran offline."
        ],
        ans: 0,
        praise: "Top-level critical reading! Spotting Sig. = 0.103 > 0.05 impresses examiners.",
        scold: "Statistics check! Significant means Sig. < 0.05, NEVER > 0.05!",
        expRight: "In SPSS, statistical significance requires p < 0.05. Here Sig. = 0.103 (> 0.05), text p-values mismatch Tables 1–2, and UI screenshots are missing.",
        expWrong: ["", "Flipped rule! p must be BELOW 0.05.", "Article 2.", "Article 7."],
        indoTip: "Sig. 0.103 (> 0.05) = belum signifikan statistik! Plus angka teks 2.1 tak cocok dengan tabel SPSS."
      },
      {
        stage: "Fact vs. Opinion (Group 4)",
        prompt: "Pick one solid FACT and one AUTHOR OPINION from Article 5.",
        opts: [
          "Fact: direct teaching is 'excessively dull'. Opinion: 30 students were sampled.",
          "Fact: Table 5 post-test score is 87.00 vs 85.67 (with Table 2 Sig. = 0.103). Opinion: calling direct teaching 'excessively dull' and claiming strong effectiveness despite Sig. > 0.05.",
          "Fact: Laravel uses 12 tables. Opinion: Excel has size limits.",
          "87.00 is an author opinion."
        ],
        ans: 1,
        praise: "Clean separation! 'Excessively dull' is clearly an opinion.",
        scold: "Look at words expressing personal feeling ('dull') vs SPSS table numbers ('87.00').",
        expRight: "87.00 vs 85.67 and Sig. = 0.103 are SPSS Facts; 'excessively dull' and effectiveness claims above p = 0.05 are Opinions.",
        expWrong: ["Swapped.", "", "Articles 9 & 7.", "87.00 is a measured test Fact."],
        indoTip: "87.00 & Sig. 0.103 = Fakta SPSS; 'excessively dull' = Opini subjektif."
      }
    ],

    art7: [
      {
        stage: "Topic & 4 Problems",
        prompt: "You got Article 7. Explain what it builds and what 4 Excel problems PT. Bio Pilar Utama suffered from.",
        opts: [
          "It builds an offline desktop payroll app for PT. Bio Pilar Utama. Paper books and Excel caused 4 problems: formula mistakes, file size limits, incomplete data, and hard PPh 21 tax math.",
          "It builds a Laravel web portal fixing Telegram message stacking.",
          "It builds a ta'aruf matching site using PHP.",
          "It tests a 3D Kinect virtual fitting mirror."
        ],
        ans: 0,
        praise: "All 4 Excel payroll problems explained clearly!",
        scold: "Wrong article—focus on PT. Bio Pilar Utama's payroll headaches.",
        expRight: "Replaces paper books and manual Excel (wrong formulas, file limits, missing data, tough PPh 21 tax).",
        expWrong: ["", "Article 9.", "Article 1.", "Article 2."],
        indoTip: "Payroll desktop PT. Bio Pilar Utama atasi 4 masalah Excel: rumus, batas file, data tak lengkap, PPh 21."
      },
      {
        stage: "Method, Tech & UML",
        prompt: "How was it designed and built? Mention the tools, Use Case actors, and database tables.",
        opts: [
          "A quantitative quasi-experiment in SPSS with 30 students.",
          "A non-statistical case study built with offline Visual Basic + SQL Server per company SOP, using 3 Use Case actors (Admin, Administration, Finance admin) and 7 Class Diagram tables.",
          "7-stage SDLC Prototyping with Laravel MVC and 12 MySQL tables.",
          "PHP + Cosine Similarity across 18 keywords."
        ],
        ans: 1,
        praise: "Accurate tech stack and UML numbers!",
        scold: "Don't mix up Visual Basic + SQL Server (7 tables) with Laravel (12 tables)!",
        expRight: "Visual Basic desktop GUI + SQL Server DB, 3 actors in Use Case, and 7 database tables in Class Diagram.",
        expWrong: ["Article 5.", "", "Article 9.", "Article 1."],
        indoTip: "Visual Basic + SQL Server offline; 3 aktor Use Case & 7 tabel Class Diagram."
      },
      {
        stage: "Outcomes",
        prompt: "Explain what the new payroll system fixes once implemented.",
        opts: [
          "It eliminates manual income tax (PPh 21) math, keeps employee master data complete, and prints pay slips & monthly reports fast.",
          "It cuts 3D body scanning errors under 10%.",
          "It pushes math fraction scores from 76 to 87.",
          "It matches 6 brides automatically."
        ],
        ans: 0,
        praise: "Direct and exact outcomes!",
        scold: "Focus on PT. Bio Pilar Utama's payroll output.",
        expRight: "Automates PPh 21 tax math, saves full employee data, and prints pay slips and monthly reports cleanly.",
        expWrong: ["", "Article 2.", "Article 5.", "Article 1."],
        indoTip: "Hapus hitung pajak manual & cetak slip gaji serta laporan bulanan cepat."
      },
      {
        stage: "Critical Weakness",
        prompt: "Compare how Article 7 proves its software works versus Articles 1 and 9. What big piece is missing?",
        opts: [
          "Article 7 only displays menu screenshots without ANY testing table (no Black Box table or tax accuracy test), and runs offline only.",
          "Table 2 reports Sig. = 0.103.",
          "It omitted both Use Case and Class Diagrams.",
          "All 22 functional tests failed."
        ],
        ans: 0,
        right: "",
        praise: "Sharp critique! Catching the missing test table proves deep critical reading.",
        scold: "Check Sections 2 & 3 again: Article 7 DOES have UML—what is missing is the testing table!",
        expRight: "Has UML diagrams and UI screenshots, yet zero formal test tables (unlike Art. 1 Black Box or Art. 9 Table 1) and no online web access.",
        expWrong: ["", "Article 5.", "It actually includes Use Case (Fig. 1) & Class Diagram (7 tables).", "Article 9 passed 22/22 tests."],
        indoTip: "Kelemahan fatal: cuma ada screenshot menu, tanpa tabel uji coba apa pun!"
      },
      {
        stage: "Fact vs. Opinion (Group 4)",
        prompt: "Separate one FACT from one AUTHOR OPINION in Article 7.",
        opts: [
          "Fact: Excel is terrible everywhere. Opinion: SQL Server is used.",
          "Fact: the database design contains 7 tables in SQL Server with 3 Use Case actors. Opinion: claiming staff satisfaction and accuracy without any test table or user survey.",
          "Fact: Sig. = 0.103. Opinion: B2 = 90%.",
          "No facts exist in Article 7."
        ],
        ans: 1,
        praise: "Logical and clear! System design facts vs untested satisfaction claims.",
        scold: "Schema designs in diagrams are Facts; praising untested performance is an Opinion.",
        expRight: "3 UML actors and 7 SQL Server tables are verifiable Facts; claiming efficiency without a test table or staff survey is an Opinion.",
        expWrong: ["Swapped.", "", "Articles 5 & 1.", "Plenty of technical facts exist in UML & SOP."],
        indoTip: "3 aktor & 7 tabel = Fakta tertulis; klaim akurat/memuaskan tanpa tabel uji = Opini."
      }
    ],

    art9: [
      {
        stage: "Topic & 2 Chat Problems",
        prompt: "You got Article 9. Explain what the system does and name the 2 problems of WhatsApp & Telegram it fixes.",
        opts: [
          "It is an announcement website for UMY's IT Department fixing excessive message stacking (posts get buried) and absence of recipient filtering.",
          "It is a desktop payroll app fixing Excel file limits and PPh 21 tax.",
          "It is an elementary fraction math app.",
          "It is a ta'aruf matchmaking site."
        ],
        ans: 0,
        praise: "High Vocabulary score for using 'excessive stacking' and 'absence of filtering'!",
        scold: "Wrong paper! Article 9 fixes campus announcements at UMY.",
        expRight: "Fixes WhatsApp/Telegram messages getting buried under chats and inability to filter exact target readers.",
        expWrong: ["", "Article 7.", "Article 5.", "Article 1."],
        indoTip: "Web Prodi TI UMY atasi 'excessive stacking' & 'absence of filtering' di WA/Telegram."
      },
      {
        stage: "Method & Architecture",
        prompt: "Explain WHICH development model, framework, and database structure they used.",
        opts: [
          "Quantitative quasi-experiment in SPSS.",
          "7-stage SDLC Prototyping using PHP Laravel (MVC pattern) and a 12-table MySQL database ('info_proditi'), with 1 Admin Use Case actor & 5 classes.",
          "Visual Basic and 7 SQL Server tables.",
          "Unity3D and 1 Kinect V2 camera."
        ],
        ans: 1,
        praise: "Complete technical answer! Method, MVC, DB name, and actor all nailed.",
        scold: "Wrong tech stack—check Section 2 of Article 9.",
        expRight: "7-stage SDLC Prototyping + Laravel MVC + 12-table MySQL ('info_proditi'), 1 Admin actor, 5 classes.",
        expWrong: ["Article 5.", "", "Article 7.", "Article 2."],
        indoTip: "SDLC Prototyping 7 tahap + Laravel MVC + 12 tabel MySQL (info_proditi) + 1 aktor Admin."
      },
      {
        stage: "Filtering & Test Proof",
        prompt: "Who can the Admin filter messages to, and what did Table 1 prove?",
        opts: [
          "Female candidates B1–B6; 90% score.",
          "Lecturers (dosen), staff (karyawan), or students (mahasiswa). Table 1 tested 22 Admin functional workflows and all 22 passed ('Succeed').",
          "11 males under 10% error.",
          "No testing table exists."
        ],
        ans: 1,
        praise: "Exact target roles and 22/22 'Succeed' result!",
        scold: "Check Table 1 (pages 6–10) of Article 9.",
        expRight: "Filters recipients to dosen, karyawan, or mahasiswa; all 22 Admin functional scenarios passed ('Succeed').",
        expWrong: ["Article 1.", "", "Article 2.", "Article 7 lacked test tables—Article 9 ran 22 tests."],
        indoTip: "Filter ke dosen/karyawan/mahasiswa; seluruh 22/22 skenario Tabel 1 Succeed."
      },
      {
        stage: "Critical Weaknesses",
        prompt: "All 22 tests passed—so is Article 9 completely flawless? What critical gap did you find?",
        opts: [
          "All 22 tests only checked Admin buttons—students and lecturers were NEVER surveyed to verify real communication improvement; also Figure 5 is mislabeled 'Database details'.",
          "Page 2 says 0 = similar.",
          "Table 2 Sig. = 0.103 (> 0.05).",
          "Baggy clothes distorts scanning."
        ],
        ans: 0,
        praise: "Smart critique! Always check WHO was tested—here, only the Admin.",
        scold: "Look closer at Table 1 of Article 9: did any student evaluate it?",
        expRight: "Only Admin CRUD/login features were tested; zero end-user survey exists for students/lecturers, and Fig. 5 has a wrong caption.",
        expWrong: ["", "Article 1.", "Article 5.", "Article 2."],
        indoTip: "22 tes cuma sisi Admin (belum survei mahasiswa/dosen), plus Figure 5 salah label."
      },
      {
        stage: "Fact vs. Opinion (Group 4)",
        prompt: "Give one verifiable FACT and one AUTHOR OPINION from Article 9.",
        opts: [
          "Fact: all 22 Admin test cases in Table 1 passed ('Succeed'), and MySQL has 12 tables. Opinion: concluding student communication is fully solved without any student survey.",
          "Fact: Telegram is terrible. Opinion: 22 tests passed.",
          "Fact: Sig. = 0.103. Opinion: Laravel was used.",
          "12 tables is just an author opinion."
        ],
        ans: 0,
        praise: "Exam-ready! Strong finish.",
        scold: "Separate verifiable Table 1 test rows from unsupported user claims.",
        expRight: "22/22 'Succeed' rows and 12 MySQL tables are Facts; claiming students are helped without surveying students is an Opinion.",
        expWrong: ["", "Swapped.", "Sig. 0.103 is Article 5.", "12 tables are physically listed in the DB schema (Fact)."],
        indoTip: "22/22 Succeed & 12 tabel = Fakta; klaim mahasiswa terbantu tanpa survei = Opini."
      }
    ]
  }
};
