(function () {
  const STORAGE_KEY = "ucp3_mp_v1";
  const M = window.MP_UCP3_DATA;
  const PAGE = document.body.dataset.page || "mp-home";
  const LETTERS = ["A", "B", "C", "D"];

  // Balance A/B/C/D options per case study
  function balancePool(list, offset) {
    list.forEach((item, idx) => {
      const target = (idx + offset) % 4;
      const shift = (target - item.ans + 4) % 4;
      if (shift === 0) return;
      const nOpts = new Array(4);
      const wrongArr = item.wrong || ["", "", "", ""];
      const nWrong = new Array(4);
      for (let i = 0; i < 4; i++) {
        const dest = (i + shift) % 4;
        nOpts[dest] = item.opts[i];
        nWrong[dest] = wrongArr[i] || "";
      }
      item.opts = nOpts;
      item.wrong = nWrong;
      item.ans = target;
    });
  }
  M.cases.forEach((cs, i) => balancePool(cs.quizzes, i + 1));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { checks: {}, quiz: {}, intDone: {} };
    } catch (_) {
      return { checks: {}, quiz: {}, intDone: {} };
    }
  }
  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  let state = loadState();
  if (!state.checks) state.checks = {};
  if (!state.quiz) state.quiz = {};
  if (!state.intDone) state.intDone = {};

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statsAll() {
    let checkTot = 0, checkDone = 0;
    M.roadmap.forEach(b => {
      b.items.forEach(it => {
        checkTot++;
        if (state.checks[it.id]) checkDone++;
      });
    });
    let qTot = 0, qOk = 0;
    M.cases.forEach(cs => {
      cs.quizzes.forEach((q, idx) => {
        qTot++;
        if (state.quiz[`${cs.id}:${idx}`] === q.ans) qOk++;
      });
    });
    let intOk = M.interviews.filter((_, i) => state.intDone[i] === "ok").length;
    return { checkTot, checkDone, qTot, qOk, intTot: M.interviews.length, intOk };
  }

  function caseQuizStats(cs) {
    let ok = 0;
    cs.quizzes.forEach((q, idx) => {
      if (state.quiz[`${cs.id}:${idx}`] === q.ans) ok++;
    });
    return { ok, total: cs.quizzes.length };
  }

  function speakId(text) {
    if (!("speechSynthesis" in window)) {
      alert("Browser tidak mendukung text-to-speech. Baca pertanyaannya langsung dengan suara keras!");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "id-ID";
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
  }
  window.mpSpeak = speakId;

  window.mpCopyCode = function (btnId, rawId) {
    const el = document.getElementById(rawId);
    const btn = document.getElementById(btnId);
    if (!el) return;
    navigator.clipboard.writeText(el.textContent).then(() => {
      if (btn) {
        const old = btn.textContent;
        btn.textContent = "✓ Copied!";
        setTimeout(() => { btn.textContent = old; }, 1200);
      }
    }).catch(() => {});
  };

  window.mpToggleNav = function () {
    const el = document.getElementById("nav-strip");
    if (el) el.classList.toggle("open");
  };

  function renderHeaderFooter() {
    const st = statsAll();
    const navHtml = M.nav.map(n =>
      `<a class="nav-link ${n.id === PAGE ? "active" : ""}" href="${n.href}">${n.label}</a>`
    ).join("");

    const topEl = document.getElementById("topbar-mount");
    if (topEl) {
      topEl.innerHTML = `
        <header class="topbar">
          <div class="topbar-inner">
            <a class="brand" href="multiplatform.html">
              <span>💻 UCP 3 MULTIPLATFORM</span>
              <span class="brand-badge">FLASK + SQLITE • 90 MNT</span>
            </a>
            <div class="topbar-right">
              <div class="progress-pill">Quiz ${st.qOk}/${st.qTot} • Interview ${st.intOk}/${st.intTot}</div>
              <button type="button" class="menu-toggle" onclick="mpToggleNav()">☰ Menu</button>
            </div>
          </div>
          <nav id="nav-strip" class="nav-strip">${navHtml}</nav>
        </header>
      `;
    }

    const pagerEl = document.getElementById("pager-mount");
    if (pagerEl) {
      const idx = M.nav.findIndex(n => n.id === PAGE);
      const prev = idx > 0 ? M.nav[idx - 1] : null;
      const next = idx >= 0 && idx < M.nav.length - 1 ? M.nav[idx + 1] : null;
      pagerEl.innerHTML = `
        <div class="pager">
          ${prev ? `<a class="btn" href="${prev.href}">← ${prev.label}</a>` : `<span></span>`}
          <a class="btn" href="multiplatform.html">🏠 Hub UCP 3</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">${next.label} →</a>` : `<span></span>`}
        </div>
        <div class="mobile-dock">
          ${prev ? `<a class="btn" href="${prev.href}">← Back</a>` : `<a class="btn" href="multiplatform.html">🏠 Hub</a>`}
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;" href="multiplatform-interview.html">🎤 Interview</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">Next →</a>` : `<a class="btn btn-primary" href="multiplatform.html">🏠 Hub</a>`}
        </div>
      `;
    }
  }

  // ==================== 1. HUB & KEBUT SEMALAM ====================
  window.mpToggleCheck = function (id) {
    state.checks[id] = !state.checks[id];
    saveState(state);
    renderPage();
  };

  window.mpResetAll = function () {
    if (!confirm("Reset semua checklist, quiz, dan status interview UCP 3?")) return;
    state = { checks: {}, quiz: {}, intDone: {} };
    saveState(state);
    renderPage();
  };

  function renderHome() {
    const app = document.getElementById("page-mount");
    const st = statsAll();
    const pct = st.checkTot ? Math.round((st.checkDone / st.checkTot) * 100) : 0;

    const tiles = M.cases.map(cs => {
      const qs = caseQuizStats(cs);
      return `
        <a class="tile-card" style="--tile-c:${cs.color};" href="multiplatform-kasus.html?case=${cs.id}">
          <div class="tile-top">
            <span class="tile-badge">${cs.badge}</span>
            <span class="tile-score">Quiz ${qs.ok}/${qs.total}</span>
          </div>
          <div>
            <h3 class="tile-title">${cs.title}</h3>
            <p class="tile-hint">Sumber: ${cs.source} • Target ${cs.targetMin} mnt</p>
          </div>
          <div class="tile-cta"><span>Buka Soal &amp; Quiz</span><span>→</span></div>
        </a>
      `;
    }).join("");

    const roadHtml = M.roadmap.map(blk => {
      const doneInBlk = blk.items.filter(i => state.checks[i.id]).length;
      return `
        <div class="box" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <span class="pill">${blk.time}</span>
              <strong style="margin-left:6px;font-size:14.5px;">${blk.title}</strong>
            </div>
            <span style="font-size:12px;font-weight:800;color:var(--ok);">${doneInBlk}/${blk.items.length} selesai</span>
          </div>
          ${blk.items.map(it => {
            const done = !!state.checks[it.id];
            return `
              <div class="mp-check-item ${done ? "done" : ""}" onclick="mpToggleCheck('${it.id}')">
                <div class="mp-check-box">${done ? "✓" : ""}</div>
                <div style="font-size:13.5px;${done ? "text-decoration:line-through;color:#15803d;" : ""}">${esc(it.text)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }).join("");

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Pemrograman Multiplatform • UCP 3 Pemrograman Web Flask Praktikum</div>
        <h1>🚀 Program Belajar Efektif Kebut Semalam (Flask + SQLite)</h1>
        <div class="hero-meta">Fokus 90 Menit Coding Laptop + Cheatsheet Print 1 Lembar Bolak-Balik + Sesi Interview Penguji.</div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>⚠️ Rules Wajib UCP 3 Besok (Jangan Kena Diskualifikasi!)</span>
          <span class="pill" style="background:#dc2626;">Pagi 09:10 • Siang 13:30 • 90 Menit</span>
        </div>
        <div class="grid-2">
          <div class="box box-warn">
            <div class="box-label" style="color:#b45309;">Batas Cheatsheet (Rule 4 — Kritis!)</div>
            <p style="margin:2px 0 0;font-size:13.5px;">
              • <b>Jika PRINT:</b> maksimal <b>1 LEMBAR BOLAK-BALIK</b> (2 halaman saja — file <code>CHEATSHEET_UCP3_SIAP_PRINT.pdf</code> sudah pas 2 halaman!).<br>
              • <b>Jika TULIS TANGAN Folio:</b> maksimal 2 lembar bolak-balik.<br>
              • Lebih dari batas akan <b>diambil pengawas</b>! Di meja HANYA boleh ada <b>Laptop + Cheatsheet</b>.
            </p>
          </div>
          <div class="box box-accent">
            <div class="box-label">HP &amp; Interview (Rule 3 &amp; 5)</div>
            <p style="margin:2px 0 0;font-size:13.5px;">
              • <b>Semua HP</b> diletakkan di meja dosen/depan (ditunggu 10 menit jika jumlah tidak sesuai hadir).<br>
              • <b>Ada Sesi Interview:</b> wajib demo CRUD + jelaskan kode (<code>row_factory</code>, <code>commit()</code>, <code>GET/POST</code>, <code>redirect(url_for())</code>, aturan <code>if-elif</code>).
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📅 Progress Kebut Semalam Kamu (${st.checkDone}/${st.checkTot} • ${pct}%)</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="multiplatform-kasus.html">💻 Latihan Kasus + Quiz (${st.qOk}/${st.qTot})</a>
            <a class="btn" href="multiplatform-interview.html">🎤 Simulasi Interview (${st.intOk}/${st.intTot})</a>
            <button class="btn" onclick="mpResetAll()">↺ Reset</button>
          </div>
        </div>
        <div class="mp-bar-track"><div class="mp-bar-fill" style="width:${pct}%"></div></div>
        ${roadHtml}
      </div>

      <div class="section-kicker">Peta ${M.cases.length} Studi Kasus dari Praktikum &amp; Bekas UCP (Pilih untuk Latihan &amp; Quiz)</div>
      <div class="tile-grid">${tiles}</div>
    `;
  }

  // ==================== 2. STUDI KASUS & QUIZ ====================
  let curCaseId = new URLSearchParams(window.location.search).get("case") || "klinik";
  if (curCaseId !== "mix" && !M.cases.some(c => c.id === curCaseId)) curCaseId = "klinik";
  let caseTab = "soal"; // 'soal' | 'quiz' | 'kunci'

  // 90-Min Exam Simulator Clock
  let clock = { sec: 5400, running: false, timer: null };
  function fmtClock(s) {
    const m = Math.floor(s / 60), r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  window.mpToggleClock = function () {
    if (clock.running) {
      clearInterval(clock.timer);
      clock.running = false;
    } else {
      clock.running = true;
      clock.timer = setInterval(() => {
        clock.sec--;
        const el = document.getElementById("mp-clock");
        if (el) el.textContent = fmtClock(clock.sec);
        if (clock.sec <= 0) { clearInterval(clock.timer); clock.running = false; }
      }, 1000);
    }
    renderKasusPage();
  };
  window.mpResetClock = function (mins) {
    clearInterval(clock.timer);
    clock.running = false;
    clock.sec = (mins || 90) * 60;
    renderKasusPage();
  };

  window.mpSelectCase = function (id) {
    curCaseId = id;
    renderKasusPage();
  };
  window.mpSetCaseTab = function (t) {
    caseTab = t;
    renderKasusPage();
  };
  window.mpPickQuiz = function (cid, idx, oi) {
    const key = `${cid}:${idx}`;
    if (state.quiz[key] !== undefined) return;
    state.quiz[key] = oi;
    saveState(state);
    renderHeaderFooter();
    renderKasusPage();
  };
  window.mpResetCaseQuiz = function (cid) {
    if (cid === "mix") {
      state.quiz = {};
    } else {
      const cs = M.cases.find(c => c.id === cid);
      if (cs) cs.quizzes.forEach((_, i) => { delete state.quiz[`${cid}:${i}`]; });
    }
    saveState(state);
    renderHeaderFooter();
    renderKasusPage();
  };

  function buildMcqHtml(cid, idx, item, prefixTag) {
    const key = `${cid}:${idx}`;
    const chosen = state.quiz[key];
    const done = chosen !== undefined;
    const ok = done && chosen === item.ans;

    const opts = item.opts.map((o, oi) => {
      let cls = "opt-btn", mark = "";
      if (done) {
        if (oi === item.ans) { cls += " right"; mark = " ✓"; }
        else if (oi === chosen) { cls += " wrong"; mark = " ✕"; }
        else cls += " dim";
      }
      return `<button class="${cls}" ${done ? "disabled" : ""} onclick="mpPickQuiz('${cid}',${idx},${oi})"><strong>${LETTERS[oi]}.</strong> ${esc(o)}${mark}</button>`;
    }).join("");

    let fb = "";
    if (done) {
      const wWhy = (!ok && item.wrong && item.wrong[chosen])
        ? `<div class="fb-detail"><b>Kenapa ${LETTERS[chosen]} salah:</b> ${esc(item.wrong[chosen])}</div>` : "";
      fb = `
        <div class="fb-box ${ok ? "ok" : "bad"}">
          <div><b>${ok ? "✓ BENAR!" : `✕ SALAH (Jawaban: ${LETTERS[item.ans]})`}</b></div>
          ${wWhy}
          <div class="fb-detail"><b>Kenapa ${LETTERS[item.ans]} benar:</b> ${esc(item.right)}</div>
        </div>
      `;
    }

    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill" style="background:${ok ? "#16a34a" : done ? "#dc2626" : "var(--accent)"};">${prefixTag} • Soal ${idx + 1}</span>
        </div>
        <div class="q-text">${esc(item.q)}</div>
        <div class="opts-grid">${opts}</div>
        ${fb}
      </div>
    `;
  }

  function renderKasusPage() {
    const app = document.getElementById("page-mount");
    const st = statsAll();

    const pillsHtml = M.cases.map(cs => {
      const qs = caseQuizStats(cs);
      const act = curCaseId === cs.id;
      return `<button class="btn ${act ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12px;" onclick="mpSelectCase('${cs.id}')">${cs.title.split(" ")[0]} ${cs.title.split(" ")[1] || ""} (${qs.ok}/${qs.total})</button>`;
    }).join("") + `<button class="btn ${curCaseId === "mix" ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12px;border-color:#f59e0b;" onclick="mpSelectCase('mix')">🎲 Semua Quiz (${st.qOk}/${st.qTot})</button>`;

    let mainBlock = "";
    if (curCaseId === "mix") {
      const cards = [];
      M.cases.forEach(cs => {
        cs.quizzes.forEach((q, idx) => {
          cards.push(buildMcqHtml(cs.id, idx, q, cs.title.split(" ")[0]));
        });
      });
      mainBlock = `
        <div class="card">
          <div class="card-title">
            <span>🎲 Bank Lengkap ${st.qTot} Soal Jebakan &amp; Logika UCP 3 (${st.qOk}/${st.qTot} Benar)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetCaseQuiz('mix')">↺ Reset Semua Quiz</button>
          </div>
          ${cards.join("")}
        </div>
      `;
    } else {
      const cs = M.cases.find(c => c.id === curCaseId) || M.cases[0];
      const qs = caseQuizStats(cs);
      let tabContent = "";
      if (caseTab === "soal") {
        tabContent = `
          <div class="box box-accent" style="margin-bottom:10px;">
            <div class="box-label">Skenario Soal (${cs.source})</div>
            <p style="margin:4px 0 0;font-size:14px;">${esc(cs.story)}</p>
          </div>
          <div class="grid-2">
            <div class="box">
              <div class="box-label">Target Skema SQLite</div>
              <pre class="mp-code">${esc(cs.schema)}</pre>
            </div>
            <div class="box">
              <div class="box-label">Checklist Syarat Wajib</div>
              <ul style="margin:4px 0 0 18px;padding:0;font-size:13.5px;">
                ${cs.reqs.map(r => `<li style="margin-bottom:6px;">${esc(r)}</li>`).join("")}
              </ul>
            </div>
          </div>
        `;
      } else if (caseTab === "quiz") {
        tabContent = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13.5px;">Skor Kasus Ini: ${qs.ok}/${qs.total}</strong>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetCaseQuiz('${cs.id}')">↺ Reset Kasus Ini</button>
          </div>
          ${cs.quizzes.map((q, idx) => buildMcqHtml(cs.id, idx, q, cs.title.split(" ")[0])).join("")}
        `;
      } else {
        tabContent = `
          <div class="box box-warn" style="margin-bottom:10px;">
            <b>Tips Belajar Efektif:</b> Usahakan coba ketik sendiri dulu 20-40 menit sambil melihat Cheatsheet cetak, baru cocokkan dengan kunci di bawah!
          </div>
          <div class="box" style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="box-label">Kunci app.py (${cs.title})</div>
              <button id="btn-copy-py" class="btn" style="min-height:30px;padding:3px 10px;font-size:11.5px;" onclick="mpCopyCode('btn-copy-py','code-py')">📋 Copy app.py</button>
            </div>
            <pre id="code-py" class="mp-code">${esc(cs.appPy)}</pre>
          </div>
          <div class="box">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="box-label">Potongan Kunci HTML Jinja2</div>
              <button id="btn-copy-html" class="btn" style="min-height:30px;padding:3px 10px;font-size:11.5px;" onclick="mpCopyCode('btn-copy-html','code-html')">📋 Copy HTML</button>
            </div>
            <pre id="code-html" class="mp-code">${esc(cs.htmlCode)}</pre>
          </div>
        `;
      }

      mainBlock = `
        <div class="card">
          <div class="card-title">
            <span>${cs.title} <span class="pill" style="background:${cs.color};margin-left:6px;">${cs.badge}</span></span>
            <span style="font-size:12px;color:var(--muted);">Target ketik solo: ~${cs.targetMin} menit</span>
          </div>
          <div class="seg-tabs">
            <button class="seg-btn ${caseTab === "soal" ? "active" : ""}" onclick="mpSetCaseTab('soal')">📋 Soal &amp; Skema</button>
            <button class="seg-btn ${caseTab === "quiz" ? "active" : ""}" onclick="mpSetCaseTab('quiz')">🧩 Quiz (${qs.ok}/${qs.total})</button>
            <button class="seg-btn ${caseTab === "kunci" ? "active" : ""}" onclick="mpSetCaseTab('kunci')">💻 Kunci Kode</button>
          </div>
          ${tabContent}
        </div>
      `;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Workbench Praktik • Dari Bekas UCP &amp; Modul Praktikum</div>
        <h1>💻 ${M.cases.length} Studi Kasus Flask + SQLite &amp; Quiz Jebakan</h1>
        <div class="hero-meta">Pilih salah satu kasus, nyalakan timer latihan, kerjakan di VS Code berbekal Cheatsheet 1 lembar, lalu uji pemahaman di Quiz.</div>
      </div>

      <div class="card">
        <div class="grid-2" style="align-items:center;">
          <div>
            <div class="box-label" style="margin-bottom:6px;">Pilih Topik Studi Kasus</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${pillsHtml}</div>
          </div>
          <div class="box" style="text-align:center;">
            <div class="box-label">Timer Simulasi Ujian</div>
            <div id="mp-clock" class="timer-face" style="color:${clock.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtClock(clock.sec)}</div>
            <div style="display:flex;justify-content:center;gap:6px;margin-top:4px;flex-wrap:wrap;">
              <button class="btn btn-primary" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpToggleClock()">${clock.running ? "⏸ Pause" : "▶ Mulai"}</button>
              <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetClock(90)">90 mnt</button>
              <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetClock(45)">45 mnt</button>
            </div>
          </div>
        </div>
      </div>

      ${mainBlock}
    `;
  }

  // ==================== 3. SIMULATOR SESI INTERVIEW ====================
  let intFilter = "Semua";
  let intList = M.interviews.map((_, i) => i);
  let intPos = 0;
  let intReveal = false;
  let intShowAll = false;
  let intSec = 60, intTimer = null, intRun = false;

  window.mpIntFilter = function (cat) {
    intFilter = cat;
    intList = M.interviews.map((x, i) => (cat === "Semua" || x.cat === cat ? i : -1)).filter(i => i >= 0);
    intPos = 0; intReveal = false;
    renderInterviewPage();
  };
  window.mpIntShuffle = function () {
    for (let i = intList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [intList[i], intList[j]] = [intList[j], intList[i]];
    }
    intPos = 0; intReveal = false;
    renderInterviewPage();
  };
  window.mpIntNav = function (delta) {
    if (!intList.length) return;
    intPos = (intPos + delta + intList.length) % intList.length;
    intReveal = false;
    renderInterviewPage();
  };
  window.mpIntReveal = function () {
    intReveal = !intReveal;
    renderInterviewPage();
  };
  window.mpIntMark = function (idx, status) {
    state.intDone[idx] = status;
    saveState(state);
    renderHeaderFooter();
    renderInterviewPage();
  };
  window.mpIntToggleAll = function () {
    intShowAll = !intShowAll;
    renderInterviewPage();
  };
  window.mpIntTimerToggle = function () {
    if (intRun) { clearInterval(intTimer); intRun = false; }
    else {
      intRun = true;
      intTimer = setInterval(() => {
        intSec--;
        const el = document.getElementById("int-sec");
        if (el) el.textContent = `${intSec}s`;
        if (intSec <= 0) { clearInterval(intTimer); intRun = false; renderInterviewPage(); }
      }, 1000);
    }
    renderInterviewPage();
  };
  window.mpIntTimerReset = function () {
    clearInterval(intTimer); intRun = false; intSec = 60;
    renderInterviewPage();
  };

  function renderInterviewPage() {
    const app = document.getElementById("page-mount");
    const st = statsAll();
    const cats = ["Semua", "Flask & Routing", "GET/POST & Validasi", "SQLite & CRUD", "Jinja2 & CSS", "Live-Edit Ujian"];
    const curIdx = intList[intPos] ?? 0;
    const item = M.interviews[curIdx];
    const mark = state.intDone[curIdx];

    const stageHtml = intShowAll
      ? M.interviews.map((it, idx) => {
          const mk = state.intDone[idx];
          return `
            <div class="box" style="margin-bottom:10px;border-left:5px solid ${mk === "ok" ? "#16a34a" : mk === "retry" ? "#f59e0b" : "var(--accent)"};">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                <span class="pill">${it.cat} • #${idx + 1}</span>
                <div style="display:flex;gap:6px;">
                  <button class="btn" style="min-height:30px;padding:3px 9px;font-size:11.5px;" onclick="mpSpeak('${esc(it.q).replace(/'/g, "\\'")}')">🔊 Tanya</button>
                  <button class="btn" style="min-height:30px;padding:3px 9px;font-size:11.5px;" onclick="mpIntMark(${idx},'ok')">✓ Lancar</button>
                  <button class="btn" style="min-height:30px;padding:3px 9px;font-size:11.5px;" onclick="mpIntMark(${idx},'retry')">🔁 Ulang</button>
                </div>
              </div>
              <div style="font-weight:800;font-size:14.5px;margin-bottom:6px;">${esc(it.q)}</div>
              <div style="font-size:13.5px;color:#1e293b;background:#ffffff;padding:8px 10px;border-radius:8px;border:1px solid var(--border);">${esc(it.a)}</div>
              <div class="rubric-row">${it.pts.map(p => `<span class="rubric-chip">✓ ${esc(p)}</span>`).join("")}</div>
            </div>
          `;
        }).join("")
      : `
        <div class="examiner-bubble">
          <div class="avatar">P</div>
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="pill" style="background:#f59e0b;color:#0f172a;">Penguji • ${item.cat} (${intPos + 1}/${intList.length})</span>
              <span style="font-size:12px;color:#cbd5e1;">Status: ${mark === "ok" ? "✅ Lancar" : mark === "retry" ? "🔁 Perlu Ulang" : "Belum Ditandai"}</span>
            </div>
            <div style="font-size:16px;font-weight:700;line-height:1.45;">"${esc(item.q)}"</div>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <button class="btn" onclick="mpSpeak('${esc(item.q).replace(/'/g, "\\'")}')">🔊 Bacakan Soal</button>
          <button class="btn btn-primary" onclick="mpIntReveal()">${intReveal ? "🙈 Tutup Kunci" : "👁 Lihat Jawaban Ideal"}</button>
          <button class="btn" style="border-color:#16a34a;color:#15803d;" onclick="mpIntMark(${curIdx},'ok')">✓ Saya Sudah Lancar</button>
          <button class="btn" style="border-color:#d97706;color:#b45309;" onclick="mpIntMark(${curIdx},'retry')">🔁 Tandai Ulang</button>
          <span style="margin-left:auto;font-family:monospace;font-weight:800;font-size:14px;">Timer Jawab: <span id="int-sec" style="color:${intSec === 0 ? "var(--bad)" : "var(--accent)"};">${intSec}s</span></span>
          <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntTimerToggle()">${intRun ? "⏸" : "▶ 60s"}</button>
          <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntTimerReset()">↺</button>
        </div>

        <textarea class="prep-pad" rows="2" placeholder="Latihan ketik/ucapkan jawabanmu sebelum klik Lihat Jawaban Ideal..."></textarea>

        ${intReveal ? `
          <div class="say-box" style="margin-top:10px;">
            <div class="box-label">Jawaban Ideal (Ringkas &amp; Tepat Sasaran)</div>
            <div style="font-size:14.5px;font-weight:600;color:#0f172a;margin-top:4px;">${esc(item.a)}</div>
            <div class="rubric-row">${item.pts.map(p => `<span class="rubric-chip">✓ Poin wajib sebut: ${esc(p)}</span>`).join("")}</div>
          </div>
        ` : ""}

        <div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px;">
          <button class="btn" onclick="mpIntNav(-1)">← Soal Sebelumnya</button>
          <button class="btn btn-primary" onclick="mpIntNav(1)">Soal Berikutnya →</button>
        </div>
      `;

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Rule 3 UCP 3 • Persiapan Sesi Interview</div>
        <h1>🎤 Simulator Sesi Interview Flask &amp; SQLite (${st.intOk}/${st.intTot} Lancar)</h1>
        <div class="hero-meta">Jawab dengan suaramu dalam 30-60 detik, lalu cocokkan poin wajib sebut dengan kunci jawaban!</div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Filter Kategori Pertanyaan</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-primary" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntShuffle()">🎲 Acak Urutan</button>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntToggleAll()">${intShowAll ? "Mode 1-per-1" : "Lihat Semua (20)"}</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${cats.map(c => `<button class="btn ${intFilter === c ? "btn-primary" : ""}" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntFilter('${c}')">${c}</button>`).join("")}
        </div>
        ${stageHtml}
      </div>
    `;
  }

  function renderPage() {
    renderHeaderFooter();
    if (PAGE === "mp-home") renderHome();
    else if (PAGE === "mp-kasus") renderKasusPage();
    else if (PAGE === "mp-interview") renderInterviewPage();
  }

  renderPage();
})();
