(function () {
  const STORAGE_KEY = "ucp2_final_v1";
  const D = window.UCP_DATA;
  const PAGE = document.body.dataset.page || "home";
  const LETTERS = ["A", "B", "C", "D"];

  // Deterministically balance A/B/C/D correct positions across all quizzes & interviews
  // while keeping opts[] and expWrong/wrong[] perfectly synchronized.
  function balancePool(list, seedOffset) {
    list.forEach((item, idx) => {
      const target = (idx + seedOffset) % 4;
      const shift = (target - item.ans + 4) % 4;
      if (shift === 0) return;
      const nOpts = new Array(4);
      const wrongArr = item.wrong || item.expWrong || ["", "", "", ""];
      const nWrong = new Array(4);
      for (let i = 0; i < 4; i++) {
        const dest = (i + shift) % 4;
        nOpts[dest] = item.opts[i];
        nWrong[dest] = wrongArr[i] || "";
      }
      item.opts = nOpts;
      if (item.wrong) item.wrong = nWrong;
      if (item.expWrong) item.expWrong = nWrong;
      item.ans = target;
    });
  }

  Object.keys(D.quizzes).forEach((k, i) => balancePool(D.quizzes[k], i + 1));
  Object.keys(D.interviews).forEach((k, i) => balancePool(D.interviews[k], i + 2));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { quiz: {}, iv: {} };
    } catch (_) {
      return { quiz: {}, iv: {} };
    }
  }
  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  let state = loadState();
  if (!state.quiz) state.quiz = {};
  if (!state.iv) state.iv = {};

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speakEn(text) {
    if (!("speechSynthesis" in window)) {
      alert("Browser kamu tidak mendukung fitur suara otomatis (TTS). Baca langsung teks bahasa Inggrisnya ya!");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  window.ucpSpeak = speakEn;

  function totalQuizStats() {
    let total = 0, answered = 0, correct = 0;
    Object.entries(D.quizzes).forEach(([cat, arr]) => {
      total += arr.length;
      arr.forEach((item, idx) => {
        const key = `${cat}:${idx}`;
        if (state.quiz[key] !== undefined) {
          answered++;
          if (state.quiz[key] === item.ans) correct++;
        }
      });
    });
    return { total, answered, correct };
  }

  function catStats(cat) {
    const arr = D.quizzes[cat] || [];
    let answered = 0, correct = 0;
    arr.forEach((item, idx) => {
      const key = `${cat}:${idx}`;
      if (state.quiz[key] !== undefined) {
        answered++;
        if (state.quiz[key] === item.ans) correct++;
      }
    });
    return { total: arr.length, answered, correct };
  }

  function renderHeaderFooter() {
    const stats = totalQuizStats();
    const navHtml = D.nav.map(n =>
      `<a class="nav-link ${n.id === PAGE ? "active" : ""}" href="${n.href}">${n.label}</a>`
    ).join("");

    const topEl = document.getElementById("topbar-mount");
    if (topEl) {
      topEl.innerHTML = `
        <header class="topbar">
          <div class="topbar-inner">
            <a class="brand" href="index.html">
              <span>🎓 UCP2 HUB</span>
              <span class="brand-badge">GROUP 4 • 08:15 WIB</span>
            </a>
            <div class="topbar-right">
              <div class="progress-pill">Skor: ${stats.correct}/${stats.total}</div>
              <button type="button" class="menu-toggle" onclick="toggleMobileNav()">☰ Menu</button>
            </div>
          </div>
          <nav id="nav-strip" class="nav-strip">${navHtml}</nav>
        </header>
      `;
    }

    const pagerEl = document.getElementById("pager-mount");
    if (pagerEl) {
      const idx = D.nav.findIndex(n => n.id === PAGE);
      const prev = idx > 0 ? D.nav[idx - 1] : null;
      const next = idx >= 0 && idx < D.nav.length - 1 ? D.nav[idx + 1] : null;
      pagerEl.innerHTML = `
        <div class="pager">
          ${prev ? `<a class="btn" href="${prev.href}">← ${prev.label}</a>` : `<span></span>`}
          <a class="btn" href="index.html">🏠 Kembali ke Home</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">${next.label} →</a>` : `<span></span>`}
        </div>
        <div class="mobile-dock">
          ${prev ? `<a class="btn" href="${prev.href}">← Sebelumnya</a>` : `<a class="btn" href="index.html">🏠 Home</a>`}
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;" href="wawancara-penguji.html">👨‍🏫 Uji</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">Lanjut →</a>` : `<a class="btn btn-primary" href="index.html">🏠 Home</a>`}
        </div>
      `;
    }
  }

  window.toggleMobileNav = function () {
    const el = document.getElementById("nav-strip");
    if (el) el.classList.toggle("open");
  };

  window.pickQuizOpt = function (cat, idx, oi, mountId) {
    const key = `${cat}:${idx}`;
    if (state.quiz[key] !== undefined) return;
    state.quiz[key] = oi;
    saveState(state);
    renderHeaderFooter();
    if (mountId === "master") {
      renderMasterQuiz();
    } else {
      renderQuizMount(cat, mountId);
    }
  };

  window.resetCatQuiz = function (cat, mountId) {
    const arr = D.quizzes[cat] || [];
    arr.forEach((_, idx) => { delete state.quiz[`${cat}:${idx}`]; });
    saveState(state);
    renderHeaderFooter();
    renderQuizMount(cat, mountId);
  };

  window.resetAllProgress = function () {
    if (!confirm("Reset semua jawaban kuis & riwayat wawancara dari awal?")) return;
    state = { quiz: {}, iv: {} };
    saveState(state);
    renderPage();
  };

  function buildQuizCard(cat, idx, item, mountId) {
    const key = `${cat}:${idx}`;
    const chosen = state.quiz[key];
    const done = chosen !== undefined;
    const isCorrect = done && chosen === item.ans;

    const optsHtml = item.opts.map((opt, oi) => {
      let cls = "opt-btn";
      let mark = "";
      if (done) {
        if (oi === item.ans) { cls += " right"; mark = " ✓"; }
        else if (oi === chosen) { cls += " wrong"; mark = " ✕"; }
        else { cls += " dim"; }
      }
      return `<button class="${cls}" ${done ? "disabled" : ""} onclick="pickQuizOpt('${cat}',${idx},${oi},'${mountId}')"><strong>${LETTERS[oi]}.</strong> ${esc(opt)}${mark}</button>`;
    }).join("");

    let fbHtml = "";
    if (done) {
      const wrongReason = (!isCorrect && item.wrong && item.wrong[chosen])
        ? `<div class="fb-detail"><strong>Kenapa pilihan ${LETTERS[chosen]} salah:</strong> ${esc(item.wrong[chosen])}</div>`
        : "";
      const trapSummary = isCorrect
        ? item.wrong.map((w, wi) => w ? `<strong>${LETTERS[wi]}:</strong> ${esc(w)}` : "").filter(Boolean).join(" • ")
        : "";
      const trapBlock = trapSummary
        ? `<div class="fb-detail" style="font-size:12px;color:#475569;"><strong>Jebakan pilihan lain:</strong> ${trapSummary}</div>`
        : "";

      fbHtml = `
        <div class="fb-box ${isCorrect ? "ok" : "bad"}">
          <div><strong>${isCorrect ? "✓ BENAR!" : `✕ SALAH! (Kunci: ${LETTERS[item.ans]})`}</strong></div>
          ${wrongReason}
          <div class="fb-detail"><strong>Kenapa jawaban ${LETTERS[item.ans]} benar:</strong> ${esc(item.right)}</div>
          ${trapBlock}
        </div>
      `;
    }

    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill">${cat === "meth" ? "Metode & Fakta" : "Artikel " + D.articles[cat].num}</span>
          <span style="color:var(--muted);font-weight:700;">Soal #${idx + 1}</span>
        </div>
        <div class="q-text">${esc(item.q)}</div>
        <div class="opts-grid">${optsHtml}</div>
        ${fbHtml}
      </div>
    `;
  }

  function renderQuizMount(cat, mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;
    const arr = D.quizzes[cat] || [];
    const st = catStats(cat);
    el.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>📝 Kuis Penguasaan 100% — Klik Langsung Jawabannya (${st.correct}/${st.total} Benar)</span>
          <button class="btn" onclick="resetCatQuiz('${cat}','${mountId}')">🔄 Ulangi Kuis Bab Ini</button>
        </div>
        <p style="margin:0 0 12px;font-size:13px;color:var(--muted);">
          Soal memakai <strong>bahasa Inggris</strong> biar terbiasa dengar pertanyaan penguji. Setelah diklik, langsung keluar penjelasan <strong>Kenapa Benar &amp; Kenapa Salah</strong> dalam campuran Indo-Inggris yang gampang!
        </p>
        ${arr.map((item, idx) => buildQuizCard(cat, idx, item, mountId)).join("")}
      </div>
    `;
  }

  // ==================== HOME PAGE ====================
  function renderHome() {
    const app = document.getElementById("page-mount");
    const sc = D.schedule;
    const st = totalQuizStats();

    const cards = [
      { key: "meth", href: "metode-dan-istilah.html", col: "#0f766e", badge: "Page 0 • Pondasi", title: "Kamus SD–SMP Metode & Fakta vs Opini", desc: "Bedakan Kuantitatif, Kualitatif, Kuasi-Eksperimen, Black Box, plus topik wajib Group 4 (Facts vs Opinions)." },
      { key: "art1", href: "artikel-1.html", col: "#1d4ed8", badge: "Page 1 • Artikel 1", title: D.articles.art1.shortHook, desc: "Cosine Similarity 18 keyword, B2 = 90%, DATA COCOK khusus Admin, Black Box + typo hal. 2." },
      { key: "art2", href: "artikel-2.html", col: "#0e7490", badge: "Page 2 • Artikel 2", title: D.articles.art2.shortHook, desc: "1 Kinect V2, T-pose 5+5 dtk, 25 sendi, 5 keliling 3D, error < 10% (11 pria) + 3 sebab error." },
      { key: "art5", href: "artikel-5.html", col: "#15803d", badge: "Page 3 • Artikel 5", title: D.articles.art5.shortHook, desc: "Kuasi-Eksperimen 30 vs 30 anak SD, Alpha 0.870, Post-test 87.00 vs 85.67, jebakan Sig. 0.103." },
      { key: "art7", href: "artikel-7.html", col: "#6d28d9", badge: "Page 4 • Artikel 7", title: D.articles.art7.shortHook, desc: "VB + SQL Server offline, 4 masalah Excel/PPh 21, 3 aktor Use Case, 7 tabel, tanpa tabel tes." },
      { key: "art9", href: "artikel-9.html", col: "#c2410c", badge: "Page 5 • Artikel 9", title: D.articles.art9.shortHook, desc: "SDLC Prototyping 7 tahap, Laravel MVC, 12 tabel MySQL, 22/22 tes Succeed, tanpa survei user." }
    ].map(c => {
      const cs = catStats(c.key);
      const pct = Math.round((cs.correct / cs.total) * 100);
      return `
        <div class="box" style="border-top:5px solid ${c.col};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="pill" style="background:${c.col};">${c.badge}</span>
              <span style="font-family:monospace;font-size:12px;font-weight:800;color:${c.col};">${cs.correct}/${cs.total} (${pct}%)</span>
            </div>
            <h3 style="margin:8px 0 4px;font-size:15px;">${c.title}</h3>
            <p style="margin:0;font-size:12.5px;color:var(--muted);">${c.desc}</p>
          </div>
          <a class="btn btn-primary" style="background:${c.col};border-color:${c.col};justify-content:center;" href="${c.href}">Buka ${c.badge.split("•")[0].trim()} &amp; Kuis →</a>
        </div>
      `;
    }).join("");

    const ivDoneCount = Object.keys(state.iv).filter(k => state.iv[k] && state.iv[k].completed).length;

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">${sc.course} • ${sc.date}</div>
        <h1>Portal Belajar &amp; Simulasi Wawancara UCP2 — Khusus Ilham Saputra</h1>
        <div class="hero-meta">
          <b>${sc.group}</b> • Lokasi: ${sc.room} • Nilai: <b>${sc.rubric.join(", ")}</b>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🎯 Cara Kerja Ujian Besok (Simpel Banget!)</span>
          <button class="btn" onclick="resetAllProgress()">🗑️ Reset Semua Progres</button>
        </div>
        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Alur di Ruang Mr. Harris (±10 Menit)</div>
            <ol style="margin:4px 0 0 18px;padding:0;font-size:13.5px;">
              ${sc.rules.map(r => `<li>${esc(r)}</li>`).join("")}
            </ol>
          </div>
          <div class="box box-kid">
            <div class="box-label">Bekal Wajib Group 4 &amp; Pola Jawab 4 Menit</div>
            <p style="margin:4px 0;font-size:13.5px;">
              <b>Anggota Group 4:</b> ${sc.members.join(", ")}.<br />
              <b>Topik Group 4:</b> <i>${sc.topic}</i> (bedakan angka fakta vs opini penulis!).<br />
              <b>Rumus Berdiri 4 Menit (A–R–E–C):</b><br />
              <b>A</b>nswer (jawab langsung) → <b>R</b>eason (masalah &amp; metode) → <b>E</b>vidence (sebut 1–2 angka nyata) → <b>C</b>ritique (1 kelemahan kertas).
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📚 Urutan Belajar Terstruktur (Dari Page 0 s/d Page 6)</span>
          <span style="font-size:13px;color:var(--primary);font-weight:800;">Kuis Tuntas: ${st.correct}/${st.total} • Wawancara Lulus: ${ivDoneCount}/5 Artikel</span>
        </div>
        <div class="grid-3">${cards}</div>
      </div>

      <div class="card" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#ffffff;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <div>
            <span class="pill" style="background:#f59e0b;color:#0f172a;">PAGE 6 • FINAL BOSS SIMULATOR</span>
            <h2 style="margin:8px 0 4px;font-size:19px;">👨‍🏫 Simulasi Wawancara Dosen Penguji (Mode Mr. Harris)</h2>
            <p style="margin:0;color:#cbd5e1;font-size:13.5px;">
              Cabut gulungan acak seperti besok pagi, nyalakan timer 4 menit, dengarkan pertanyaan Mr. Harris (bisa keluar suara!), lalu pilih jawaban Inggris A/B/C/D lengkap dengan koreksi dosen.
            </p>
          </div>
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;font-size:14px;padding:11px 18px;" href="wawancara-penguji.html">Masuk Ruang Wawancara →</a>
        </div>
      </div>
    `;
  }

  // ==================== PAGE 0: METHODS ====================
  function renderMethodsPage() {
    const app = document.getElementById("page-mount");
    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Page 0 • Pondasi Awal (Bahasa Gampang Anak SD–SMP)</div>
        <h1>Bedakan Metode Penelitian &amp; Fakta vs Opini di 5 Artikel</h1>
        <div class="hero-meta">Kuasai halaman ini dulu supaya kamu tidak pernah terjebak pertanyaan jebakan penguji soal "Kuanti atau Kuali?"</div>
      </div>

      <div class="card">
        <div class="card-title"><span>🧒 Versi Super Gampang (Bayangkan Anak SD/SMP Memahaminya)</span></div>
        <div class="grid-2">
          <div class="box" style="border-left:5px solid #15803d;background:#f0fdf4;">
            <div class="box-label" style="color:#15803d;">1. Kuantitatif = Main Angka &amp; Hitungan</div>
            <p style="margin:0;font-size:13.5px;">
              Ciri gampang: ada <b>skor tes, persentase (%), rata-rata, atau hitung statistik SPSS</b>.<br />
              • <b>Artikel 5</b> paling jelas: tulis <i>"quantitative quasi-experimental method"</i> (nilai 76 → 87, Alpha 0.870).<br />
              • <b>Artikel 2</b> juga menguji angka akurasi (% error 11 pria).
            </p>
          </div>
          <div class="box" style="border-left:5px solid #c2410c;background:#fff7ed;">
            <div class="box-label" style="color:#c2410c;">2. Kualitatif = Main Cerita, Tanya-Tanya, &amp; Aturan</div>
            <p style="margin:0;font-size:13.5px;">
              Ciri gampang: data berupa <b>wawancara, curhat masalah, observasi, atau buku aturan SOP</b> (bukan statistik).<br />
              • Di 5 artikel kita, TIDAK ADA yang murni Kualitatif penuh — hanya dipakai di <b>tahap awal mencari masalah</b> (rapat panitia Art. 1, wawancara guru/murid Art. 5, cek SOP pabrik Art. 7).
            </p>
          </div>
          <div class="box" style="border-left:5px solid #0e7490;background:#ecfeff;">
            <div class="box-label" style="color:#0e7490;">3. Kuasi-Eksperimen = Lomba 2 Kelas di Sekolah Asli</div>
            <p style="margin:0;font-size:13.5px;">
              Kenapa disebut <b>Kuasi (Semu)</b>? Karena mengadu 2 kelas murid SD sungguhan (Kelas A pakai aplikasi, Kelas B belajar biasa). Murid sekolah <b>tidak bisa dikontrol 100% kaku seperti tikus di lab</b>! (Hanya <b>Artikel 5</b>).
            </p>
          </div>
          <div class="box" style="border-left:5px solid #1d4ed8;background:#eff6ff;">
            <div class="box-label" style="color:#1d4ed8;">4. System Development / Prototyping / Black Box</div>
            <p style="margin:0;font-size:13.5px;">
              Fokusnya <b>merakit software/aplikasi</b> lalu mengetes apakah fiturnya jalan.<br />
              • <b>Prototyping (Art. 9):</b> buat model cepat lalu perbaiki 7 tahap.<br />
              • <b>Black Box (Art. 1 &amp; 9):</b> tes pencet tombol login/simpan dari luar tanpa bongkar kodingan.
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>📊 Posisi Metode &amp; Fakta vs Opini (Bekal Topik Group 4)</span></div>
        <div class="table-hint">← Geser tabel ke samping untuk membaca penuh →</div>
        <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Artikel</th>
              <th>Metode Utama (Cara Bilang Inggris)</th>
              <th>FAKTA (Ada Bukti Angka / Data)</th>
              <th>OPINI / ARGUMEN PENULIS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Art. 1</b></td>
              <td>System Dev + Cosine Similarity<br><i>"PHP &amp; MySQL with Cosine Similarity &amp; Black Box testing."</i></td>
              <td>B2 meraih skor tertinggi <b>0.897085 (90%)</b> dibanding B1–B6; ada 18 keyword.</td>
              <td>Menyebut cocokkan WhatsApp manual lambat &amp; susah tanpa mengukur durasi menitnya.</td>
            </tr>
            <tr>
              <td><b>Art. 2</b></td>
              <td>3D System Engineering + Uji % Error<br><i>"Single Kinect V2 tested quantitatively on 11 males."</i></td>
              <td>Semua rata-rata error pada 11 pria <b>&lt; 10%</b> (2.86% bahu hingga 8.22% lutut).</td>
              <td>Menilai 1 sensor sudah paling praktis untuk pembeli online tanpa survei pembeli toko.</td>
            </tr>
            <tr>
              <td><b>Art. 5</b></td>
              <td><b>Kuantitatif Kuasi-Eksperimen</b><br><i>"Quantitative quasi-experimental method in SPSS."</i></td>
              <td>Post-test <b>87.00 vs 85.67</b>, Alpha <b>0.870</b>, dan Tabel 2 <b>Sig. = 0.103</b>.</td>
              <td>Menyebut guru mengajar langsung terlalu membosankan (<i>excessively dull</i>) &amp; klaim unggul meski Sig. &gt; 0.05.</td>
            </tr>
            <tr>
              <td><b>Art. 7</b></td>
              <td>Case Study &amp; Desktop System Dev<br><i>"Desktop app modeled with UML diagrams."</i></td>
              <td>Pakai VB + SQL Server, <b>3 aktor Use Case</b>, dan <b>7 tabel Class Diagram</b>.</td>
              <td>Mengklaim sistem memuaskan user tanpa melampirkan tabel pengujian maupun survei karyawan.</td>
            </tr>
            <tr>
              <td><b>Art. 9</b></td>
              <td>SDLC Prototyping (7 tahap) + Laravel<br><i>"SDLC Prototyping with 22 functional tests."</i></td>
              <td>MySQL 12 tabel (<code>info_proditi</code>) &amp; <b>22 dari 22 uji fitur = Succeed</b>.</td>
              <td>Mengklaim masalah info mahasiswa sudah tuntas tanpa menyurvei mahasiswa/dosen.</td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>

      <div id="quiz-mount"></div>
    `;
    renderQuizMount("meth", "quiz-mount");
  }

  // ==================== ARTICLE PAGE (1, 2, 5, 7, 9) ====================
  function renderArticlePage(artKey) {
    const a = D.articles[artKey];
    const app = document.getElementById("page-mount");
    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">${a.pageNum} • Artikel ${a.num} • ${esc(a.shortHook)}</div>
        <h1>${esc(a.title)}</h1>
        <div class="hero-meta">${esc(a.authors)} • ${esc(a.place)}</div>
      </div>

      <div class="card box-kid">
        <div class="box-label" style="color:#a16207;">🧒 Paham dalam 10 Detik (Analogi Anak SD–SMP)</div>
        <p style="margin:2px 0 0;font-size:14.5px;font-weight:600;color:#1e293b;">${esc(a.kidAnalogy)}</p>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📌 Inti Wajib Hafal (Jangan Hilangkan Esensi Ini Saat Menjawab!)</span>
          <a class="btn btn-primary" href="wawancara-penguji.html?art=${artKey}">👨‍🏫 Tes Wawancara Artikel ${a.num} →</a>
        </div>
        <div class="grid-2">
          <div class="box" style="border-left:5px solid #dc2626;background:#fef2f2;">
            <div class="box-label" style="color:#dc2626;">1. Masalah Sebelum Sistem Dibuat (Problem)</div>
            <div>${esc(a.problem)}</div>
          </div>
          <div class="box box-accent">
            <div class="box-label">2. Ide Pokok &amp; Tujuan (Main Idea)</div>
            <div>${esc(a.mainIdea)}</div>
          </div>
        </div>

        <div class="box" style="margin-top:10px;">
          <div class="box-label">3. Metode &amp; Alur Kerja (Method &amp; Process)</div>
          <p style="margin:2px 0 6px;font-weight:700;">${esc(a.method)}</p>
          <ul style="margin:0 0 0 18px;padding:0;font-size:13.5px;">
            ${a.steps.map(s => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </div>

        <div class="grid-2" style="margin-top:10px;">
          <div class="box" style="border-left:5px solid #0891b2;background:#ecfeff;">
            <div class="box-label" style="color:#0891b2;">4. Hasil &amp; Angka Kunci (Results &amp; Proof)</div>
            <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
              ${a.results.map(r => `<li>${esc(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="box box-warn">
            <div class="box-label" style="color:#b45309;">5. Kelemahan / Kritik Tajam (Nilai Plus Saat Diuji!)</div>
            <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
              ${a.flaws.map(f => `<li>${esc(f)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="box" style="margin-top:10px;border-left:5px solid #0f172a;">
          <div class="box-label" style="color:#0f172a;">6. Khusus Group 4: Fakta vs Opini di Artikel ${a.num}</div>
          <div style="font-size:13.5px;">
            <b>✓ Fakta Terbukti:</b> ${esc(a.factVsOpinion.fact)}<br />
            <b>⚠ Opini / Argumen Penulis:</b> ${esc(a.factVsOpinion.opinion)}
          </div>
        </div>

        <div style="margin-top:10px;">
          <div class="box-label">7. Kosakata Inggris Wajib (Vocabulary Rubric)</div>
          <div class="vocab-list">
            ${a.vocab.map(([en, id]) => `<span class="vocab-chip"><b>${esc(en)}:</b> ${esc(id)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>🗣️ Contoh Jawaban Lisan Bahasa Inggris Simpel (Siap Ucap!)</span></div>
        <div class="say-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="font-size:13px;color:var(--accent);">Q1: What is Article ${a.num} about and what problem does it solve?</strong>
            <button class="btn" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ1)">🔊 Dengar Suara</button>
          </div>
          <div class="say-en">"${esc(a.sayQ1)}"</div>
          <div class="say-id">Arti gampang: ${esc(a.sayQ1Id)}</div>
        </div>

        <div class="say-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="font-size:13px;color:var(--accent);">Q2: What method and results appear, and do you see any flaw?</strong>
            <button class="btn" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ2)">🔊 Dengar Suara</button>
          </div>
          <div class="say-en">"${esc(a.sayQ2)}"</div>
          <div class="say-id">Arti gampang: ${esc(a.sayQ2Id)}</div>
        </div>
      </div>

      <div id="quiz-mount"></div>
    `;
    renderQuizMount(artKey, "quiz-mount");
  }

  // ==================== PAGE 6: MR. HARRIS INTERVIEW SIMULATOR ====================
  const params = new URLSearchParams(window.location.search);
  const reqArt = params.get("art");
  let ivMode = "interview"; // "interview" | "master"
  let ivArt = (reqArt && D.interviews[reqArt]) ? reqArt : "art1";
  let ivRound = 0;
  let ivAnswers = {}; // round -> optIdx
  let showHint = false;
  let timer = { sec: 240, running: false, id: null };
  let masterFilter = "all";

  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  window.setIvMode = function (m) { ivMode = m; renderInterviewPage(); };
  window.selectIvArt = function (k) {
    ivArt = k;
    ivRound = 0;
    ivAnswers = {};
    showHint = false;
    resetTimer();
    renderInterviewPage();
  };
  window.drawRandomScroll = function () {
    const keys = Object.keys(D.interviews);
    const pick = keys[Math.floor(Math.random() * keys.length)];
    window.selectIvArt(pick);
  };
  window.toggleTimer = function () {
    if (timer.running) {
      clearInterval(timer.id);
      timer.running = false;
    } else {
      if (timer.sec <= 0) timer.sec = 240;
      timer.running = true;
      timer.id = setInterval(() => {
        timer.sec--;
        const face = document.getElementById("timer-face");
        if (face) face.textContent = fmtTime(timer.sec);
        if (timer.sec <= 0) {
          clearInterval(timer.id);
          timer.running = false;
          renderInterviewPage();
        }
      }, 1000);
    }
    renderInterviewPage();
  };
  function resetTimer() {
    clearInterval(timer.id);
    timer.running = false;
    timer.sec = 240;
  }
  window.resetIvTimer = function () { resetTimer(); renderInterviewPage(); };
  window.toggleHint = function () { showHint = !showHint; renderInterviewPage(); };

  window.answerInterview = function (oi) {
    if (ivAnswers[ivRound] !== undefined) return;
    ivAnswers[ivRound] = oi;
    const rounds = D.interviews[ivArt];
    const doneAll = Object.keys(ivAnswers).length === rounds.length;
    if (doneAll) {
      let score = 0;
      rounds.forEach((r, idx) => { if (ivAnswers[idx] === r.ans) score++; });
      state.iv[ivArt] = { score, total: rounds.length, completed: score >= 4 };
      saveState(state);
      renderHeaderFooter();
    }
    renderInterviewPage();
  };
  window.setIvRound = function (r) { ivRound = r; renderInterviewPage(); };
  window.restartIv = function () { ivRound = 0; ivAnswers = {}; renderInterviewPage(); };

  window.setMasterFilter = function (f) { masterFilter = f; renderMasterQuiz(); };

  function renderMasterQuiz() {
    const mount = document.getElementById("iv-stage");
    if (!mount) return;
    const cats = [
      ["all", "Semua (48 Soal)"],
      ["meth", "Metode & Fakta (8)"],
      ["art1", "Artikel 1 (8)"],
      ["art2", "Artikel 2 (8)"],
      ["art5", "Artikel 5 (8)"],
      ["art7", "Artikel 7 (8)"],
      ["art9", "Artikel 9 (8)"]
    ];
    let items = [];
    Object.entries(D.quizzes).forEach(([cat, arr]) => {
      if (masterFilter === "all" || masterFilter === cat) {
        arr.forEach((item, idx) => items.push({ cat, idx, item }));
      }
    });
    const st = totalQuizStats();
    mount.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>📝 Master Bank 48 Soal Pilihan Ganda (Lengkap Semua Bab)</span>
          <span style="font-family:monospace;font-weight:800;color:var(--primary);">Total Benar: ${st.correct}/${st.total}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${cats.map(([k, lbl]) => `<button class="btn ${masterFilter === k ? "btn-primary" : ""}" onclick="setMasterFilter('${k}')">${lbl}</button>`).join("")}
        </div>
        ${items.map(x => buildQuizCard(x.cat, x.idx, x.item, "master")).join("")}
      </div>
    `;
  }

  function renderInterviewPage() {
    const app = document.getElementById("page-mount");
    const a = D.articles[ivArt];
    const rounds = D.interviews[ivArt];
    const cur = rounds[ivRound];
    const chosen = ivAnswers[ivRound];
    const answeredCount = Object.keys(ivAnswers).length;
    const rightCount = Object.entries(ivAnswers).filter(([r, o]) => rounds[r].ans === o).length;
    const allFinished = answeredCount === rounds.length;

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Page 6 • Simulasi Ujian Lisan UCP2 (Mode Penguji Galak &amp; Kritis)</div>
        <h1>👨‍🏫 Wawancara Dosen Penguji (Mr. Harris) &amp; Bank 48 Soal</h1>
        <div class="hero-meta">Bayangkan kamu duduk di depan Mr. Harris jam 08:15 WIB. Cabut gulungan artikel, nyalakan timer 4 menit, dan jawab 5 pertanyaan bertubi-tubi!</div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <button class="btn ${ivMode === "interview" ? "btn-primary" : ""}" onclick="setIvMode('interview')">🎙️ Mode Wawancara Mr. Harris (5 Ronde/Artikel)</button>
        <button class="btn ${ivMode === "master" ? "btn-primary" : ""}" onclick="setIvMode('master')">📝 Bank Lengkap 48 Soal Pilihan Ganda</button>
      </div>

      <div id="iv-stage"></div>
    `;

    if (ivMode === "master") {
      renderMasterQuiz();
      return;
    }

    const stage = document.getElementById("iv-stage");
    const artBtns = Object.keys(D.interviews).map(k => {
      const art = D.articles[k];
      const badge = state.iv[k] ? ` (${state.iv[k].score}/5)` : "";
      return `<button class="btn ${ivArt === k ? "btn-primary" : ""}" style="${ivArt === k ? `background:${art.color};border-color:${art.color};` : ""}" onclick="selectIvArt('${k}')">Artikel ${art.num}${badge}</button>`;
    }).join("");

    const optsHtml = cur.opts.map((opt, oi) => {
      let cls = "opt-btn";
      let mark = "";
      if (chosen !== undefined) {
        if (oi === cur.ans) { cls += " right"; mark = " ✓"; }
        else if (oi === chosen) { cls += " wrong"; mark = " ✕"; }
        else { cls += " dim"; }
      }
      return `<button class="${cls}" ${chosen !== undefined ? "disabled" : ""} onclick="answerInterview(${oi})"><strong>${LETTERS[oi]}.</strong> ${esc(opt)}${mark}</button>`;
    }).join("");

    let reactionHtml = "";
    if (chosen !== undefined) {
      const ok = chosen === cur.ans;
      const wrongWhy = !ok && cur.expWrong[chosen]
        ? `<div class="fb-detail"><strong>Kenapa jawabanmu (${LETTERS[chosen]}) salah:</strong> ${esc(cur.expWrong[chosen])}</div>`
        : "";
      reactionHtml = `
        <div class="fb-box ${ok ? "ok" : "bad"}">
          <div><strong>👨‍🏫 Mr. Harris says:</strong> "${esc(ok ? cur.praise : cur.scold)}"</div>
          ${wrongWhy}
          <div class="fb-detail"><strong>Penjelasan Lengkap (Kenapa ${LETTERS[cur.ans]} Benar):</strong> ${esc(cur.expRight)}</div>
          <div class="rubric-row">
            <span class="rubric-chip">Content: ${ok ? "Tepat &amp; Terbukti ✓" : "Melenceng / Salah Artikel ✕"}</span>
            <span class="rubric-chip">Clarity: ${ok ? "Langsung ke Inti ✓" : "Kurang Fokus ✕"}</span>
            <span class="rubric-chip">Vocabulary: ${ok ? "Istilah Tepat ✓" : "Perbaiki Kata Kunci"}</span>
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${ivRound < rounds.length - 1 ? `<button class="btn btn-primary" onclick="setIvRound(${ivRound + 1})">Lanjut Pertanyaan Penguji #${ivRound + 2} →</button>` : ""}
            <button class="btn" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].opts[${cur.ans}])">🔊 Dengar Contoh Pengucapan Benar</button>
          </div>
        </div>
      `;
    }

    const summaryCard = allFinished ? `
      <div class="card" style="border:2px solid ${rightCount >= 4 ? "var(--ok)" : "var(--bad)"};background:${rightCount >= 4 ? "#f0fdf4" : "#fef2f2"};">
        <div class="card-title">
          <span>🏁 Hasil Akhir Wawancara Artikel ${a.num}: Skor ${rightCount} / ${rounds.length}</span>
          <span>${rightCount >= 4 ? "✅ SIAP TAMPIL DI DEPAN MR. HARRIS!" : "⚠️ BELUM AMAN — ULANGI ARTIKEL INI!"}</span>
        </div>
        <p style="margin:0 0 10px;font-size:13.5px;">
          ${rightCount >= 4
            ? `Bagus! Kamu menguasai topik, metode, angka kunci, kelemahan, dan Fakta vs Opini untuk Artikel ${a.num}. Sekarang cabut gulungan artikel lain sampai kelima artikel dapat minimal 4/5!`
            : `Skor kamu masih ${rightCount}/5. Kalau dapat gulungan Artikel ${a.num} besok, kamu masih rawan tertukar angka/kelemahan. Baca ulang sebentar halamannya lalu tes ulang!`}
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Cabut Gulungan Artikel Lain</button>
          <button class="btn" onclick="restartIv()">🔄 Ulangi Wawancara Artikel ${a.num}</button>
          <a class="btn" href="${D.nav.find(n => n.id === ivArt).href}">📖 Buka Ringkasan Artikel ${a.num}</a>
        </div>
      </div>
    ` : "";

    stage.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>1️⃣ Cabut Gulungan Kertas &amp; Timer 4 Menit</span>
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Cabut Gulungan Acak!</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${artBtns}</div>

        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Gulungan Terpilih: Artikel ${a.num}</div>
            <div style="font-weight:800;font-size:15px;">${esc(a.shortHook)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">${esc(a.title)}</div>
            <textarea class="prep-pad" rows="2" placeholder="Catatan cepat 4 menitmu (A-R-E-C): tulis poin singkat sebelum berdiri menjawab..."></textarea>
            <button class="btn" style="margin-top:6px;font-size:12px;" onclick="toggleHint()">${showHint ? "🙈 Tutup Contekan Poin" : "💡 Intip Contekan Kata Kunci"}</button>
            ${showHint ? `<div style="margin-top:6px;font-size:12.5px;background:#fff;padding:8px;border-radius:7px;border:1px solid var(--border);"><b>Problem:</b> ${esc(a.problem)}<br><b>Method:</b> ${esc(a.method)}<br><b>Key Numbers:</b> ${esc(a.results.join(" | "))}</div>` : ""}
          </div>

          <div class="box" style="text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <div class="box-label">Timer Berpikir UCP2 (4 Menit)</div>
            <div id="timer-face" class="timer-face" style="color:${timer.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtTime(timer.sec)}</div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-primary" onclick="toggleTimer()">${timer.running ? "⏸ Pause" : "▶ Mulai 4 Menit"}</button>
              <button class="btn" onclick="resetIvTimer()">↺ Reset</button>
            </div>
          </div>
        </div>
      </div>

      ${summaryCard}

      <div class="card">
        <div class="card-title">
          <span>2️⃣ Tanya-Jawab Langsung dengan Penguji (Skor: ${rightCount}/${answeredCount})</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${rounds.map((_, r) => {
              const ansd = ivAnswers[r] !== undefined;
              const ok = ansd && ivAnswers[r] === rounds[r].ans;
              const tag = ansd ? (ok ? "✓" : "✕") : (r + 1);
              return `<button class="btn ${ivRound === r ? "btn-primary" : ""}" style="padding:4px 10px;font-size:12px;" onclick="setIvRound(${r})">Ronde ${tag}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="examiner-bubble">
          <div class="avatar">MH</div>
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;font-weight:800;color:#fbbf24;text-transform:uppercase;">Mr. Harris • ${esc(cur.stage)} (${ivRound + 1}/5)</span>
              <button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].prompt)">🔊 Bacakan Pertanyaan</button>
            </div>
            <div style="font-size:15.5px;font-weight:700;margin-top:4px;line-height:1.4;">"${esc(cur.prompt)}"</div>
          </div>
        </div>

        <div style="font-size:13px;font-weight:700;color:var(--muted);margin-bottom:7px;">Pilih jawaban bahasa Inggrismu di depan penguji:</div>
        <div class="opts-grid">${optsHtml}</div>
        ${reactionHtml}
      </div>
    `;
  }

  function renderPage() {
    renderHeaderFooter();
    if (PAGE === "home") renderHome();
    else if (PAGE === "meth") renderMethodsPage();
    else if (PAGE === "interview") renderInterviewPage();
    else if (D.articles[PAGE]) renderArticlePage(PAGE);
  }

  renderPage();
})();
