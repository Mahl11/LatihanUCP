(function () {
  const STORAGE_KEY = "ucp2_final_v1";
  const D = window.UCP_DATA;
  const PAGE = document.body.dataset.page || "home";
  const LETTERS = ["A", "B", "C", "D"];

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
          <a class="btn" href="index.html">🏠 Home</a>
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

  // ==================== QUIZ ENGINE (CALM STEPPER OR LIST) ====================
  let quizPos = 0;
  let quizShowAll = false;

  window.setQuizPos = function (p, cat, mountId) {
    const len = (D.quizzes[cat] || []).length;
    quizPos = ((p % len) + len) % len;
    renderQuizMount(cat, mountId);
  };
  window.toggleQuizAll = function (cat, mountId) {
    quizShowAll = !quizShowAll;
    renderQuizMount(cat, mountId);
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
    quizPos = 0;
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

  function buildQuizCard(cat, idx, item, mountId, showNextBtn) {
    const key = `${cat}:${idx}`;
    const chosen = state.quiz[key];
    const done = chosen !== undefined;
    const isCorrect = done && chosen === item.ans;
    const total = (D.quizzes[cat] || []).length;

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
        ? `<div class="fb-detail"><strong>Kenapa ${LETTERS[chosen]} salah:</strong> ${esc(item.wrong[chosen])}</div>`
        : "";
      const trapSummary = isCorrect
        ? item.wrong.map((w, wi) => w ? `<strong>${LETTERS[wi]}:</strong> ${esc(w)}` : "").filter(Boolean).join(" • ")
        : "";
      const trapBlock = trapSummary
        ? `<div class="fb-detail" style="font-size:12px;color:#475569;"><strong>Jebakan lain:</strong> ${trapSummary}</div>`
        : "";
      const nextBtn = (showNextBtn && idx < total - 1)
        ? `<div style="margin-top:9px;"><button class="btn btn-primary" onclick="setQuizPos(${idx + 1},'${cat}','${mountId}')">Soal Berikutnya (#${idx + 2}) →</button></div>`
        : "";

      fbHtml = `
        <div class="fb-box ${isCorrect ? "ok" : "bad"}">
          <div><strong>${isCorrect ? "✓ BENAR!" : `✕ SALAH! (Kunci: ${LETTERS[item.ans]})`}</strong></div>
          ${wrongReason}
          <div class="fb-detail"><strong>Kenapa ${LETTERS[item.ans]} benar:</strong> ${esc(item.right)}</div>
          ${trapBlock}
          ${nextBtn}
        </div>
      `;
    }

    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill">${cat === "meth" ? "Metode & Fakta" : "Artikel " + D.articles[cat].num}</span>
          <span style="color:var(--muted);font-weight:700;">Soal ${idx + 1} / ${total}</span>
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
    if (quizPos >= arr.length) quizPos = 0;

    const dots = arr.map((_, i) => {
      const ch = state.quiz[`${cat}:${i}`];
      let style = "";
      if (ch !== undefined) {
        style = ch === arr[i].ans
          ? "border-color:var(--ok);background:#dcfce7;color:#14532d;"
          : "border-color:var(--bad);background:#fee2e2;color:#7f1d1d;";
      }
      const activeCls = (!quizShowAll && i === quizPos) ? "btn-primary" : "";
      const activeStyle = (!quizShowAll && i === quizPos) ? "" : style;
      return `<button class="btn ${activeCls}" style="min-height:34px;padding:4px 10px;font-size:12px;${activeStyle}" onclick="setQuizPos(${i},'${cat}','${mountId}')">${i + 1}</button>`;
    }).join("");

    const bodyHtml = quizShowAll
      ? arr.map((item, idx) => buildQuizCard(cat, idx, item, mountId, false)).join("")
      : `
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:11px;">${dots}</div>
        ${buildQuizCard(cat, quizPos, arr[quizPos], mountId, true)}
        <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
          <button class="btn" onclick="setQuizPos(${quizPos - 1},'${cat}','${mountId}')">← Sebelumnya</button>
          <button class="btn" onclick="setQuizPos(${quizPos + 1},'${cat}','${mountId}')">Selanjutnya →</button>
        </div>
      `;

    const ctaNext = (st.answered === st.total && D.articles[cat])
      ? `<div class="box box-accent" style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
           <div><b>Kuis Artikel ${D.articles[cat].num} selesai (${st.correct}/${st.total})!</b> Siap dites langsung oleh Mr. Harris?</div>
           <a class="btn btn-primary" href="wawancara-penguji.html?art=${cat}">👨‍🏫 Uji Wawancara Artikel ${D.articles[cat].num} →</a>
         </div>`
      : "";

    el.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>📝 Latihan Soal (${st.correct}/${st.total} Benar)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="toggleQuizAll('${cat}','${mountId}')">${quizShowAll ? "Mode 1 Soal" : `Lihat Semua (${arr.length})`}</button>
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="resetCatQuiz('${cat}','${mountId}')">🔄 Ulangi</button>
          </div>
        </div>
        ${bodyHtml}
        ${ctaNext}
      </div>
    `;
  }

  // ==================== HOME PAGE (MINIMALIST CHOOSER) ====================
  function renderHome() {
    const app = document.getElementById("page-mount");
    const st = totalQuizStats();
    const ivDoneCount = Object.keys(state.iv).filter(k => state.iv[k] && state.iv[k].completed).length;
    const methSt = catStats("meth");

    const artTiles = [
      { key: "art1", href: "artikel-1.html", col: "#1d4ed8", tag: "Artikel 1", title: "Web Jodoh Ta'aruf", hook: "Syari'ah Mate • Skor B2 = 90%" },
      { key: "art2", href: "artikel-2.html", col: "#0e7490", tag: "Artikel 2", title: "Ruang Ganti 3D AR", hook: "1 Kinect V2 • Error < 10%" },
      { key: "art5", href: "artikel-5.html", col: "#15803d", tag: "Artikel 5", title: "Pecahan Anak SD", hook: "Kuasi 30 vs 30 • Sig. 0.103" },
      { key: "art7", href: "artikel-7.html", col: "#6d28d9", tag: "Artikel 7", title: "Payroll Desktop Pabrik", hook: "VB + SQL Server • PPh 21" },
      { key: "art9", href: "artikel-9.html", col: "#c2410c", tag: "Artikel 9", title: "Web Prodi TI UMY", hook: "Laravel MVC • 22/22 Succeed" }
    ].map(t => {
      const cs = catStats(t.key);
      return `
        <a class="tile-card" style="--tile-c:${t.col};" href="${t.href}">
          <div class="tile-top">
            <span class="tile-badge">${t.tag}</span>
            <span class="tile-score">${cs.correct}/${cs.total}</span>
          </div>
          <div>
            <h3 class="tile-title">${t.title}</h3>
            <p class="tile-hint">${t.hook}</p>
          </div>
          <div class="tile-cta"><span>Pelajari &amp; Kuis</span><span>→</span></div>
        </a>
      `;
    }).join("");

    app.innerHTML = `
      <section class="home-welcome">
        <span class="home-eyebrow">UCP2 • Group 4 • Selasa 08:15 WIB</span>
        <h1>Mau belajar bagian mana dulu?</h1>
        <p class="home-sub">Semua materi diringkas santai per halaman supaya gampang dicerna. Mulai dari pengenalan, pilih artikel, lalu tes wawancara.</p>
        <div class="home-actions">
          <div class="stat-row">
            <span class="stat-chip">📝 Kuis: ${st.correct}/${st.total}</span>
            <span class="stat-chip">🎙️ Wawancara: ${ivDoneCount}/5</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="aturan-ujian.html">📋 Baca Aturan Main →</a>
            <button class="btn" onclick="resetAllProgress()" title="Reset progres">↺ Reset</button>
          </div>
        </div>
      </section>

      <div class="section-kicker">Langkah 1 • Pemanasan &amp; Pondasi</div>
      <div class="tile-grid">
        <a class="tile-card" style="--tile-c:#0f172a;" href="aturan-ujian.html">
          <div class="tile-top">
            <span class="tile-badge">Pengenalan</span>
            <span class="tile-score">3 Menit</span>
          </div>
          <div>
            <h3 class="tile-title">Alur Ujian &amp; Rumus 4 Menit</h3>
            <p class="tile-hint">Jadwal Group 4, topik wajib, &amp; trik A-R-E-C</p>
          </div>
          <div class="tile-cta"><span>Buka Briefing</span><span>→</span></div>
        </a>

        <a class="tile-card" style="--tile-c:#0f766e;" href="metode-dan-istilah.html">
          <div class="tile-top">
            <span class="tile-badge">Pondasi</span>
            <span class="tile-score">${methSt.correct}/${methSt.total}</span>
          </div>
          <div>
            <h3 class="tile-title">Kamus Metode &amp; Fakta vs Opini</h3>
            <p class="tile-hint">Versi gampang Kuanti, Kuali, Kuasi, Black Box</p>
          </div>
          <div class="tile-cta"><span>Pelajari &amp; Kuis</span><span>→</span></div>
        </a>
      </div>

      <div class="section-kicker">Langkah 2 • Pilih Artikel Ujianmu (5 Artikel)</div>
      <div class="tile-grid">${artTiles}</div>

      <a class="boss-banner" href="wawancara-penguji.html">
        <div>
          <span class="pill" style="background:#f59e0b;color:#0f172a;">LANGKAH 3 • SIMULASI AKHIR</span>
          <h2 style="margin:8px 0 3px;font-size:18px;">👨‍🏫 Simulasi Wawancara Mr. Harris</h2>
          <p style="margin:0;color:#cbd5e1;font-size:13px;">Cabut gulungan acak, nyalakan timer 4 menit, dan jawab pertanyaan dosen (25 ronde + 48 soal).</p>
        </div>
        <span class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;">Mulai Wawancara →</span>
      </a>
    `;
  }

  // ==================== BRIEFING / PENGENALAN PAGE ====================
  function renderBriefingPage() {
    const app = document.getElementById("page-mount");
    const sc = D.schedule;
    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Pengenalan • Briefing Sebelum Masuk Ruangan</div>
        <h1>Aturan Main UCP2 &amp; Trik Jawab 4 Menit</h1>
        <div class="hero-meta">${sc.course} • ${sc.date} • ${sc.group} • ${sc.room}</div>
      </div>

      <div class="card">
        <div class="card-title"><span>1️⃣ Urutan Kejadian di Ruangan Mr. Harris (±10 Menit)</span></div>
        ${sc.rules.map((r, i) => `
          <div class="step-item">
            <div class="step-num">${i + 1}</div>
            <div style="font-size:14px;">${esc(r)}</div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <div class="card-title"><span>2️⃣ Profil Group 4 &amp; Penilaian Dosen</span></div>
        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Anggota &amp; Topik Wajib Group 4</div>
            <p style="margin:4px 0 0;font-size:13.5px;">
              <b>Anggota:</b> ${sc.members.join(", ")}.<br /><br />
              <b>Topik Presentasi Group 4:</b> <i>${sc.topic}</i> (siap bedakan fakta angka vs opini penulis!).
            </p>
          </div>
          <div class="box">
            <div class="box-label">3 Aspek yang Dinilai (Rubric)</div>
            <ul style="margin:4px 0 0 18px;padding:0;font-size:13.5px;">
              <li><b>Content:</b> Jawaban benar sesuai isi artikel &amp; ada angka bukti.</li>
              <li><b>Clarity:</b> Penjelasan runtut, tidak muter-muter.</li>
              <li><b>Vocabulary:</b> Pakai kata kunci tepat (e.g., <i>quasi-experimental, Cosine Similarity, Black Box</i>).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>3️⃣ Rumus Berdiri 4 Menit: Pola A – R – E – C</span></div>
        <div class="grid-2">
          <div class="box" style="border-left:5px solid #1d4ed8;"><b>A — Answer:</b> Langsung jawab inti di kalimat ke-1. <br><i>"Article [X] is about..."</i></div>
          <div class="box" style="border-left:5px solid #0e7490;"><b>R — Reason:</b> Jelaskan masalah &amp; metodenya. <br><i>"The problem was... They used..."</i></div>
          <div class="box" style="border-left:5px solid #15803d;"><b>E — Evidence:</b> Sebut 1–2 angka nyata. <br><i>"The result shows 90% / under 10%."</i></div>
          <div class="box" style="border-left:5px solid #6d28d9;"><b>C — Critique:</b> Tutup dengan 1 kritik tajam. <br><i>"However, a weakness is..."</i></div>
        </div>
        <div style="margin-top:14px;display:flex;justify-content:flex-end;">
          <a class="btn btn-primary" href="metode-dan-istilah.html">Lanjut: Kamus Metode &amp; Fakta vs Opini →</a>
        </div>
      </div>
    `;
  }

  // ==================== PAGE 0: METHODS (3-TAB CALM FLOW) ====================
  let methTab = "guide"; // "guide" | "table" | "quiz"
  window.setMethTab = function (t) { methTab = t; renderMethodsPage(); };

  function renderMethodsPage() {
    const app = document.getElementById("page-mount");
    const st = catStats("meth");

    let panel = "";
    if (methTab === "guide") {
      panel = `
        <div class="card">
          <div class="card-title"><span>🧒 Versi Gampang (Analogi SD–SMP)</span></div>
          <div class="grid-2">
            <div class="box" style="border-left:5px solid #15803d;background:#f0fdf4;">
              <div class="box-label" style="color:#15803d;">1. Kuantitatif = Main Angka &amp; Hitungan</div>
              <p style="margin:0;font-size:13.5px;">Ada <b>skor tes, persentase (%), rata-rata, atau hitung SPSS</b>.<br>• <b>Artikel 5</b> paling jelas: tulis <i>"quantitative quasi-experimental method"</i>.<br>• <b>Artikel 2</b> juga menguji angka akurasi (% error 11 pria).</p>
            </div>
            <div class="box" style="border-left:5px solid #c2410c;background:#fff7ed;">
              <div class="box-label" style="color:#c2410c;">2. Kualitatif = Main Cerita &amp; Wawancara</div>
              <p style="margin:0;font-size:13.5px;">Data berupa <b>wawancara, observasi, atau buku SOP</b> (non-statistik).<br>• Di 5 artikel kita, dipakai hanya di <b>awal mencari masalah</b> (panitia Art. 1, guru/murid Art. 5, SOP Art. 7).</p>
            </div>
            <div class="box" style="border-left:5px solid #0e7490;background:#ecfeff;">
              <div class="box-label" style="color:#0e7490;">3. Kuasi-Eksperimen = Lomba 2 Kelas Asli</div>
              <p style="margin:0;font-size:13.5px;">Mengadu 2 kelas murid sungguhan (Kelas A pakai app vs Kelas B biasa). Murid sekolah <b>tidak bisa dikontrol 100% seperti bahan lab</b>! (Hanya <b>Artikel 5</b>).</p>
            </div>
            <div class="box" style="border-left:5px solid #1d4ed8;background:#eff6ff;">
              <div class="box-label" style="color:#1d4ed8;">4. System Dev / Prototyping / Black Box</div>
              <p style="margin:0;font-size:13.5px;">Fokusnya <b>merakit aplikasi</b>.<br>• <b>Prototyping (Art. 9):</b> buat rancangan 7 tahap.<br>• <b>Black Box (Art. 1 &amp; 9):</b> tes pencet tombol/fitur dari luar tanpa buka kodingan.</p>
            </div>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" onclick="setMethTab('table')">Lanjut: Tabel Fakta vs Opini →</button>
          </div>
        </div>
      `;
    } else if (methTab === "table") {
      panel = `
        <div class="card">
          <div class="card-title"><span>📊 Posisi Metode &amp; Fakta vs Opini (Bekal Group 4)</span></div>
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
                <td>Menyebut cocokkan WhatsApp manual lambat tanpa mengukur durasi menitnya.</td>
              </tr>
              <tr>
                <td><b>Art. 2</b></td>
                <td>3D System Engineering + Uji % Error<br><i>"Single Kinect V2 tested quantitatively on 11 males."</i></td>
                <td>Semua rata-rata error pada 11 pria <b>&lt; 10%</b> (2.86% bahu hingga 8.22% lutut).</td>
                <td>Menilai 1 sensor sudah praktis bagi pembeli online tanpa survei pembeli toko.</td>
              </tr>
              <tr>
                <td><b>Art. 5</b></td>
                <td><b>Kuantitatif Kuasi-Eksperimen</b><br><i>"Quantitative quasi-experimental method in SPSS."</i></td>
                <td>Post-test <b>87.00 vs 85.67</b>, Alpha <b>0.870</b>, dan Tabel 2 <b>Sig. = 0.103</b>.</td>
                <td>Menyebut ajaran langsung membosankan (<i>excessively dull</i>) &amp; klaim unggul meski Sig. &gt; 0.05.</td>
              </tr>
              <tr>
                <td><b>Art. 7</b></td>
                <td>Case Study &amp; Desktop System Dev<br><i>"Desktop app modeled with UML diagrams."</i></td>
                <td>Pakai VB + SQL Server, <b>3 aktor Use Case</b>, dan <b>7 tabel Class Diagram</b>.</td>
                <td>Mengklaim sistem memuaskan user tanpa melampirkan tabel uji atau survei karyawan.</td>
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
          <div style="margin-top:12px;display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" onclick="setMethTab('guide')">← Kamus SD–SMP</button>
            <button class="btn btn-primary" onclick="setMethTab('quiz')">Siap? Lanjut Kuis 8 Soal →</button>
          </div>
        </div>
      `;
    } else {
      panel = `<div id="quiz-mount"></div>`;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Pondasi • Metode Penelitian &amp; Fakta vs Opini</div>
        <h1>Kamus Santai: Kuanti vs Kuali &amp; Topik Group 4</h1>
        <div class="hero-meta">Ikuti 3 tab berurutan biar tidak bingung: Kamus → Tabel Perbandingan → Kuis.</div>
      </div>

      <div class="seg-tabs">
        <button class="seg-btn ${methTab === "guide" ? "active" : ""}" onclick="setMethTab('guide')">1. Kamus SD–SMP</button>
        <button class="seg-btn ${methTab === "table" ? "active" : ""}" onclick="setMethTab('table')">2. Tabel 5 Artikel</button>
        <button class="seg-btn ${methTab === "quiz" ? "active" : ""}" onclick="setMethTab('quiz')">3. Kuis (${st.correct}/${st.total})</button>
      </div>

      ${panel}
    `;
    if (methTab === "quiz") renderQuizMount("meth", "quiz-mount");
  }

  // ==================== ARTICLE PAGE (CALM 3-TAB FLOW) ====================
  let artTab = "quick"; // "quick" | "detail" | "quiz"
  window.setArtTab = function (t, artKey) {
    artTab = t;
    quizPos = 0;
    renderArticlePage(artKey);
  };

  function renderArticlePage(artKey) {
    const a = D.articles[artKey];
    const st = catStats(artKey);
    const app = document.getElementById("page-mount");

    let panel = "";
    if (artTab === "quick") {
      panel = `
        <div class="card box-kid">
          <div class="box-label" style="color:#a16207;">🧒 Paham dalam 10 Detik (Analogi SD–SMP)</div>
          <p style="margin:2px 0 0;font-size:14.5px;font-weight:600;color:#1e293b;">${esc(a.kidAnalogy)}</p>
        </div>

        <div class="card">
          <div class="grid-2">
            <div class="box" style="border-left:5px solid #dc2626;background:#fef2f2;">
              <div class="box-label" style="color:#dc2626;">Masalah Sebelum Sistem Ada</div>
              <div>${esc(a.problem)}</div>
            </div>
            <div class="box box-accent">
              <div class="box-label">Ide Pokok / Solusi Utama</div>
              <div>${esc(a.mainIdea)}</div>
            </div>
          </div>

          <div class="say-box" style="margin-top:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <strong style="font-size:13px;color:var(--accent);">🗣️ Cara Jawab Singkat Q1 (Tentang Apa &amp; Masalah):</strong>
              <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ1)">🔊 Suara</button>
            </div>
            <div class="say-en">"${esc(a.sayQ1)}"</div>
            <div class="say-id">Arti: ${esc(a.sayQ1Id)}</div>
          </div>

          <div style="margin-top:12px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" onclick="setArtTab('detail','${artKey}')">Lanjut: Angka, Metode &amp; Kritik →</button>
          </div>
        </div>
      `;
    } else if (artTab === "detail") {
      panel = `
        <div class="card">
          <div class="box">
            <div class="box-label">Metode &amp; Alur Kerja (Method)</div>
            <p style="margin:2px 0 6px;font-weight:700;">${esc(a.method)}</p>
            <ul style="margin:0 0 0 18px;padding:0;font-size:13.5px;">
              ${a.steps.map(s => `<li>${esc(s)}</li>`).join("")}
            </ul>
          </div>

          <div class="grid-2" style="margin-top:10px;">
            <div class="box" style="border-left:5px solid #0891b2;background:#ecfeff;">
              <div class="box-label" style="color:#0891b2;">Hasil &amp; Angka Kunci</div>
              <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
                ${a.results.map(r => `<li>${esc(r)}</li>`).join("")}
              </ul>
            </div>
            <div class="box box-warn">
              <div class="box-label" style="color:#b45309;">Kelemahan / Kritik Tajam</div>
              <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
                ${a.flaws.map(f => `<li>${esc(f)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="box" style="margin-top:10px;border-left:5px solid #0f172a;">
            <div class="box-label" style="color:#0f172a;">Khusus Group 4: Fakta vs Opini</div>
            <div style="font-size:13.5px;">
              <b>✓ Fakta:</b> ${esc(a.factVsOpinion.fact)}<br />
              <b>⚠ Opini:</b> ${esc(a.factVsOpinion.opinion)}
            </div>
          </div>

          <div style="margin-top:10px;">
            <div class="box-label">Kosakata Wajib (Vocabulary)</div>
            <div class="vocab-list">
              ${a.vocab.map(([en, id]) => `<span class="vocab-chip"><b>${esc(en)}:</b> ${esc(id)}</span>`).join("")}
            </div>
          </div>

          <div class="say-box" style="margin-top:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <strong style="font-size:13px;color:var(--accent);">🗣️ Cara Jawab Q2 (Metode, Hasil &amp; Kelemahan):</strong>
              <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ2)">🔊 Suara</button>
            </div>
            <div class="say-en">"${esc(a.sayQ2)}"</div>
            <div class="say-id">Arti: ${esc(a.sayQ2Id)}</div>
          </div>

          <div style="margin-top:12px;display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" onclick="setArtTab('quick','${artKey}')">← Paham Cepat</button>
            <button class="btn btn-primary" onclick="setArtTab('quiz','${artKey}')">Lanjut: Kuis 8 Soal →</button>
          </div>
        </div>
      `;
    } else {
      panel = `<div id="quiz-mount"></div>`;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">${a.pageNum} • Artikel ${a.num} • ${esc(a.shortHook)}</div>
        <h1>${esc(a.title)}</h1>
        <div class="hero-meta">${esc(a.authors)} • ${esc(a.place)}</div>
      </div>

      <div class="seg-tabs">
        <button class="seg-btn ${artTab === "quick" ? "active" : ""}" onclick="setArtTab('quick','${artKey}')">💡 1. Paham Cepat</button>
        <button class="seg-btn ${artTab === "detail" ? "active" : ""}" onclick="setArtTab('detail','${artKey}')">🔍 2. Angka &amp; Kritik</button>
        <button class="seg-btn ${artTab === "quiz" ? "active" : ""}" onclick="setArtTab('quiz','${artKey}')">📝 3. Kuis (${st.correct}/${st.total})</button>
      </div>

      ${panel}
    `;
    if (artTab === "quiz") renderQuizMount(artKey, "quiz-mount");
  }

  // ==================== PAGE 6: MR. HARRIS INTERVIEW SIMULATOR ====================
  const params = new URLSearchParams(window.location.search);
  const reqArt = params.get("art");
  let ivMode = "interview"; // "interview" | "master"
  let ivArt = (reqArt && D.interviews[reqArt]) ? reqArt : "art1";
  let ivRound = 0;
  let ivAnswers = {};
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
      ["all", "Semua (48)"],
      ["meth", "Metode (8)"],
      ["art1", "Art 1 (8)"],
      ["art2", "Art 2 (8)"],
      ["art5", "Art 5 (8)"],
      ["art7", "Art 7 (8)"],
      ["art9", "Art 9 (8)"]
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
          <span>📝 Master Bank 48 Soal Pilihan Ganda</span>
          <span style="font-family:monospace;font-weight:800;color:var(--primary);">Benar: ${st.correct}/${st.total}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${cats.map(([k, lbl]) => `<button class="btn ${masterFilter === k ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12.5px;" onclick="setMasterFilter('${k}')">${lbl}</button>`).join("")}
        </div>
        ${items.map(x => buildQuizCard(x.cat, x.idx, x.item, "master", false)).join("")}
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
        <div class="hero-kicker">Simulasi Akhir • Ujian Lisan UCP2</div>
        <h1>👨‍🏫 Wawancara Mr. Harris &amp; Bank 48 Soal</h1>
        <div class="hero-meta">Cabut gulungan artikel, nyalakan timer 4 menit, dan hadapi 5 pertanyaan beruntun dari penguji.</div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <button class="btn ${ivMode === "interview" ? "btn-primary" : ""}" onclick="setIvMode('interview')">🎙️ Mode Wawancara Mr. Harris</button>
        <button class="btn ${ivMode === "master" ? "btn-primary" : ""}" onclick="setIvMode('master')">📝 Bank Gabungan 48 Soal</button>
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
      return `<button class="btn ${ivArt === k ? "btn-primary" : ""}" style="${ivArt === k ? `background:${art.color};border-color:${art.color};` : ""}" onclick="selectIvArt('${k}')">Art ${art.num}${badge}</button>`;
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
          <div class="fb-detail"><strong>Penjelasan Lengkap (${LETTERS[cur.ans]} Benar):</strong> ${esc(cur.expRight)}</div>
          <div class="rubric-row">
            <span class="rubric-chip">Content: ${ok ? "Tepat ✓" : "Salah ✕"}</span>
            <span class="rubric-chip">Clarity: ${ok ? "Jelas ✓" : "Kurang Fokus ✕"}</span>
            <span class="rubric-chip">Vocabulary: ${ok ? "Tepat ✓" : "Perbaiki Istilah"}</span>
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${ivRound < rounds.length - 1 ? `<button class="btn btn-primary" onclick="setIvRound(${ivRound + 1})">Lanjut Ronde #${ivRound + 2} →</button>` : ""}
            <button class="btn" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].opts[${cur.ans}])">🔊 Dengar Jawaban Benar</button>
          </div>
        </div>
      `;
    }

    const summaryCard = allFinished ? `
      <div class="card" style="border:2px solid ${rightCount >= 4 ? "var(--ok)" : "var(--bad)"};background:${rightCount >= 4 ? "#f0fdf4" : "#fef2f2"};">
        <div class="card-title">
          <span>🏁 Hasil Wawancara Artikel ${a.num}: ${rightCount} / ${rounds.length}</span>
          <span>${rightCount >= 4 ? "✅ SIAP TAMPIL!" : "⚠️ ULANGI LAGI!"}</span>
        </div>
        <p style="margin:0 0 10px;font-size:13.5px;">
          ${rightCount >= 4
            ? `Mantap! Kamu menguasai topik, metode, angka kunci, kelemahan, dan Fakta vs Opini untuk Artikel ${a.num}.`
            : `Skormu masih ${rightCount}/5. Baca tab Angka & Kritik sebentar lalu ulangi artikel ini!`}
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Cabut Gulungan Lain</button>
          <button class="btn" onclick="restartIv()">🔄 Ulangi Art ${a.num}</button>
          <a class="btn" href="${D.nav.find(n => n.id === ivArt).href}">📖 Buka Ringkasan</a>
        </div>
      </div>
    ` : "";

    stage.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>1️⃣ Cabut Gulungan &amp; Timer 4 Menit</span>
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Cabut Acak!</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${artBtns}</div>

        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Terpilih: Artikel ${a.num}</div>
            <div style="font-weight:800;font-size:15px;">${esc(a.shortHook)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">${esc(a.title)}</div>
            <textarea class="prep-pad" rows="2" placeholder="Catatan cepat 4 menitmu (A-R-E-C)..."></textarea>
            <button class="btn" style="margin-top:6px;font-size:12px;" onclick="toggleHint()">${showHint ? "🙈 Tutup Contekan" : "💡 Intip Kata Kunci"}</button>
            ${showHint ? `<div style="margin-top:6px;font-size:12.5px;background:#fff;padding:8px;border-radius:7px;border:1px solid var(--border);"><b>Problem:</b> ${esc(a.problem)}<br><b>Method:</b> ${esc(a.method)}<br><b>Results:</b> ${esc(a.results.join(" | "))}</div>` : ""}
          </div>

          <div class="box" style="text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <div class="box-label">Timer Berpikir (4 Menit)</div>
            <div id="timer-face" class="timer-face" style="color:${timer.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtTime(timer.sec)}</div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-primary" onclick="toggleTimer()">${timer.running ? "⏸ Pause" : "▶ Mulai"}</button>
              <button class="btn" onclick="resetIvTimer()">↺ Reset</button>
            </div>
          </div>
        </div>
      </div>

      ${summaryCard}

      <div class="card">
        <div class="card-title">
          <span>2️⃣ Tanya-Jawab Penguji (${rightCount}/${answeredCount})</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${rounds.map((_, r) => {
              const ansd = ivAnswers[r] !== undefined;
              const ok = ansd && ivAnswers[r] === rounds[r].ans;
              const tag = ansd ? (ok ? "✓" : "✕") : (r + 1);
              return `<button class="btn ${ivRound === r ? "btn-primary" : ""}" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="setIvRound(${r})">R${tag}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="examiner-bubble">
          <div class="avatar">MH</div>
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;font-weight:800;color:#fbbf24;text-transform:uppercase;">Mr. Harris • ${esc(cur.stage)} (${ivRound + 1}/5)</span>
              <button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].prompt)">🔊 Bacakan</button>
            </div>
            <div style="font-size:15.5px;font-weight:700;margin-top:4px;line-height:1.4;">"${esc(cur.prompt)}"</div>
          </div>
        </div>

        <div style="font-size:13px;font-weight:700;color:var(--muted);margin-bottom:7px;">Pilih jawaban bahasa Inggrismu:</div>
        <div class="opts-grid">${optsHtml}</div>
        ${reactionHtml}
      </div>
    `;
  }

  function renderPage() {
    renderHeaderFooter();
    if (PAGE === "home") renderHome();
    else if (PAGE === "brief") renderBriefingPage();
    else if (PAGE === "meth") renderMethodsPage();
    else if (PAGE === "interview") renderInterviewPage();
    else if (D.articles[PAGE]) renderArticlePage(PAGE);
  }

  renderPage();
})();
