(function () {
  const STORAGE_KEY = "ucp2_final_v2";
  const D = window.UCP_DATA;
  const PAGE = document.body.dataset.page || "home";
  const LETTERS = ["A", "B", "C", "D"];

  // Deterministically balance A/B/C/D options while keeping wrong[] aligned
  function balancePool(list, seedOffset) {
    list.forEach((item, idx) => {
      const target = (idx + seedOffset) % 4;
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
  Object.keys(D.quizzes).forEach((k, i) => balancePool(D.quizzes[k], i + 1));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { quiz: {} };
    } catch (_) {
      return { quiz: {} };
    }
  }
  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  let state = loadState();
  if (!state.quiz) state.quiz = {};

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speakEn(text) {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser. Read the English line out loud directly!");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  window.ucpSpeak = speakEn;

  window.ucpSpeakQuiz = function (cat, idx) {
    const item = (D.quizzes[cat] || [])[idx];
    if (!item) return;
    let txt = item.right && item.right.startsWith("Say it:")
      ? item.right.replace(/^Say it:\s*['"]?|['"]$/g, "")
      : item.opts[item.ans];
    speakEn(txt);
  };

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
    const topEl = document.getElementById("topbar-mount");
    if (PAGE === "portal") {
      if (topEl) {
        topEl.innerHTML = `
          <header class="topbar">
            <div class="topbar-inner">
              <a class="brand" href="index.html">
                <span>🎓 LATIHAN UCP • ILHAM SAPUTRA</span>
                <span class="brand-badge">PORTAL UJIAN</span>
              </a>
              <div class="topbar-right">
                <div class="progress-pill">2 Mata Kuliah Aktif</div>
              </div>
            </div>
          </header>
        `;
      }
      return;
    }

    const stats = totalQuizStats();
    const navHtml = D.nav.map(n =>
      `<a class="nav-link ${n.id === PAGE ? "active" : ""}" href="${n.href}">${n.label}</a>`
    ).join("");

    if (topEl) {
      topEl.innerHTML = `
        <header class="topbar">
          <div class="topbar-inner">
            <a class="brand" href="reading.html">
              <span>🎓 UCP2 HUB</span>
              <span class="brand-badge">GROUP 4 • 08:15 WIB</span>
            </a>
            <div class="topbar-right">
              <div class="progress-pill">Score: ${stats.correct}/${stats.total}</div>
              <a class="nav-link" style="background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.35);color:#ffffff;" href="index.html">⇄ Pilih Matkul</a>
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
          <a class="btn" href="reading.html">🏠 Home</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">${next.label} →</a>` : `<span></span>`}
        </div>
        <div class="mobile-dock">
          ${prev ? `<a class="btn" href="${prev.href}">← Back</a>` : `<a class="btn" href="reading.html">🏠 Home</a>`}
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;" href="wawancara-penguji.html">🎲 All Quiz</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">Next →</a>` : `<a class="btn btn-primary" href="reading.html">🏠 Home</a>`}
        </div>
      `;
    }
  }

  window.toggleMobileNav = function () {
    const el = document.getElementById("nav-strip");
    if (el) el.classList.toggle("open");
  };

  // ==================== LIGHTBOX ====================
  window.openPaperZoom = function (src, title) {
    let lb = document.getElementById("paper-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "paper-lightbox";
      lb.className = "lightbox";
      document.body.appendChild(lb);
    }
    lb.style.display = "flex";
    lb.innerHTML = `
      <div class="lightbox-bar">
        <strong style="font-size:13px;">${esc(title)} (Pinch / scroll to zoom)</strong>
        <button class="btn" style="min-height:34px;padding:4px 12px;" onclick="closePaperZoom()">✕ Close</button>
      </div>
      <div class="lightbox-scroll" onclick="if(event.target===this) closePaperZoom()">
        <img src="${src}" alt="${esc(title)}" />
      </div>
    `;
  };
  window.closePaperZoom = function () {
    const lb = document.getElementById("paper-lightbox");
    if (lb) lb.style.display = "none";
  };

  // ==================== QUIZ ENGINE ====================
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
    if (mountId === "all-quiz") renderAllQuizDeck();
    else renderQuizMount(cat, mountId);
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
    if (!confirm("Reset all quiz answers across every page?")) return;
    state = { quiz: {} };
    saveState(state);
    renderPage();
  };

  function buildQuizCard(cat, idx, item, mountId, nextHandler) {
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
        ? `<div class="fb-detail"><strong>Why ${LETTERS[chosen]} is wrong:</strong> ${esc(item.wrong[chosen])}</div>`
        : "";
      const indoLine = item.indoTip
        ? `<div class="fb-detail" style="font-size:12.5px;color:#334155;"><strong>Penjelasan Indo:</strong> ${esc(item.indoTip)}</div>`
        : "";
      const nextBtn = nextHandler
        ? `<button class="btn btn-primary" style="min-height:34px;padding:4px 12px;font-size:12.5px;" onclick="${nextHandler}">Next Question →</button>`
        : "";
      const actionBar = `
        <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn" style="min-height:34px;padding:4px 12px;font-size:12.5px;" onclick="ucpSpeakQuiz('${cat}',${idx})">🔊 Listen Answer</button>
          ${nextBtn}
        </div>
      `;

      fbHtml = `
        <div class="fb-box ${isCorrect ? "ok" : "bad"}">
          <div><strong>${isCorrect ? "✓ CORRECT!" : `✕ WRONG (Answer: ${LETTERS[item.ans]})`}</strong></div>
          ${wrongReason}
          <div class="fb-detail"><strong>Why ${LETTERS[item.ans]} is right:</strong> ${esc(item.right)}</div>
          ${indoLine}
          ${actionBar}
        </div>
      `;
    }

    const catTag = cat === "meth" ? "Methods" : `Article ${D.articles[cat].num}`;
    const imgHtml = item.img ? `
      <div class="q-visual-wrap">
        <div class="q-visual-bar">
          <span>📷 Real Paper Spot-Check (Bagian Asli Paper)</span>
          <span>Tap image to zoom 🔍</span>
        </div>
        <img class="q-visual-img" src="${item.img}" loading="lazy" alt="${esc(catTag)} question #${idx + 1}" onclick="openPaperZoom('${item.img}','${esc(catTag)} • Question #${idx + 1}')" />
      </div>
    ` : "";
    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill" style="background:${cat === "meth" ? "#0f766e" : D.articles[cat].color};">${catTag}${item.img ? " • 📷 Visual" : ""}</span>
          <span style="color:var(--muted);font-weight:700;">#${idx + 1} / ${total}</span>
        </div>
        <div class="q-text">${esc(item.q)}</div>
        ${imgHtml}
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

    const nextHandler = (quizPos < arr.length - 1) ? `setQuizPos(${quizPos + 1},'${cat}','${mountId}')` : "";
    const bodyHtml = quizShowAll
      ? arr.map((item, idx) => buildQuizCard(cat, idx, item, mountId, "")).join("")
      : `
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:11px;">${dots}</div>
        ${buildQuizCard(cat, quizPos, arr[quizPos], mountId, nextHandler)}
        <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
          <button class="btn" onclick="setQuizPos(${quizPos - 1},'${cat}','${mountId}')">← Prev</button>
          <button class="btn" onclick="setQuizPos(${quizPos + 1},'${cat}','${mountId}')">Next →</button>
        </div>
      `;

    el.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>📝 Practice Quiz (${st.correct}/${st.total} Correct)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="toggleQuizAll('${cat}','${mountId}')">${quizShowAll ? "1-by-1 View" : `Show All (${arr.length})`}</button>
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="resetCatQuiz('${cat}','${mountId}')">🔄 Reset</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  // ==================== HOME PAGE ====================
  function renderHome() {
    const app = document.getElementById("page-mount");
    const st = totalQuizStats();
    const methSt = catStats("meth");

    const artTiles = [
      { key: "art1", href: "artikel-1.html", col: "#1d4ed8", tag: "Article 1", title: "Ta'aruf Matchmaking Web", hook: "Syari'ah Mate • B2 = 90%" },
      { key: "art2", href: "artikel-2.html", col: "#0e7490", tag: "Article 2", title: "3D Virtual Dressing Room", hook: "1 Kinect V2 • Error < 10%" },
      { key: "art5", href: "artikel-5.html", col: "#15803d", tag: "Article 5", title: "Elementary Fraction App", hook: "Quasi 30 vs 30 • Sig. 0.103" },
      { key: "art7", href: "artikel-7.html", col: "#6d28d9", tag: "Article 7", title: "Desktop Factory Payroll", hook: "VB + SQL Server • PPh 21" },
      { key: "art9", href: "artikel-9.html", col: "#c2410c", tag: "Article 9", title: "UMY IT Announcement Web", hook: "Laravel MVC • 22/22 Succeed" }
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
          <div class="tile-cta"><span>Paper Visuals + Quiz</span><span>→</span></div>
        </a>
      `;
    }).join("");

    const allQuizTile = `
      <a class="tile-card" style="--tile-c:#0f172a;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;" href="wawancara-penguji.html">
        <div class="tile-top">
          <span class="tile-badge" style="background:#f59e0b;color:#0f172a;">FINAL MIX</span>
          <span class="tile-score" style="color:#fbbf24;">${st.correct}/${st.total}</span>
        </div>
        <div>
          <h3 class="tile-title" style="color:#fff;">Shuffled All-Articles Quiz</h3>
          <p class="tile-hint" style="color:#cbd5e1;">All ${st.total} exam questions + picture spot-checks randomized</p>
        </div>
        <div class="tile-cta" style="color:#fbbf24;border-top-color:rgba(255,255,255,0.16);"><span>Start Random Quiz</span><span>🎲</span></div>
      </a>
    `;

    app.innerHTML = `
      <section class="home-welcome">
        <span class="home-eyebrow">UCP2 • Group 4 • Tue 08:15 WIB</span>
        <h1>What do you want to study now?</h1>
        <p class="home-sub">Learn where each section sits on the real paper, how to explain it out loud in simple English, and drill ${st.total} exam questions (including 25 real paper images).</p>
        <div class="home-actions">
          <div class="stat-row">
            <span class="stat-chip">📝 Total Quiz Score: ${st.correct}/${st.total}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="wawancara-penguji.html">🎲 Start Shuffled Quiz</a>
            <a class="btn" href="wawancara-penguji.html?filter=visual">📷 25 Picture Quiz</a>
            <button class="btn" onclick="resetAllProgress()">↺ Reset</button>
          </div>
        </div>
      </section>

      <div class="section-kicker">Step 1 • Briefing &amp; Methods</div>
      <div class="tile-grid">
        <a class="tile-card" style="--tile-c:#0f172a;" href="aturan-ujian.html">
          <div class="tile-top">
            <span class="tile-badge">Briefing</span>
            <span class="tile-score">Rules</span>
          </div>
          <div>
            <h3 class="tile-title">Exam Rules &amp; Group 4 Info</h3>
            <p class="tile-hint">4-minute format, rubric, &amp; A-R-E-C pattern</p>
          </div>
          <div class="tile-cta"><span>Open Rules</span><span>→</span></div>
        </a>

        <a class="tile-card" style="--tile-c:#0f766e;" href="metode-dan-istilah.html">
          <div class="tile-top">
            <span class="tile-badge">Foundations</span>
            <span class="tile-score">${methSt.correct}/${methSt.total}</span>
          </div>
          <div>
            <h3 class="tile-title">Methods &amp; Facts vs Opinions</h3>
            <p class="tile-hint">Quantitative vs Qualitative, Quasi, &amp; 10 Qs</p>
          </div>
          <div class="tile-cta"><span>Learn &amp; Quiz</span><span>→</span></div>
        </a>
      </div>

      <div class="section-kicker">Step 2 • 5 Articles &amp; Combined Random Quiz</div>
      <div class="tile-grid">${artTiles}${allQuizTile}</div>
    `;
  }

  // ==================== BRIEFING / RULES PAGE ====================
  function renderBriefingPage() {
    const app = document.getElementById("page-mount");
    const sc = D.schedule;
    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Briefing • Before Entering Mr. Harris's Room</div>
        <h1>UCP2 Oral Exam Rules &amp; 4-Minute Format</h1>
        <div class="hero-meta">${sc.course} • ${sc.date} • ${sc.group} • ${sc.room}</div>
      </div>

      <div class="card">
        <div class="card-title"><span>1️⃣ What Happens Inside (~10 Minutes)</span></div>
        ${sc.rules.map((r, i) => `
          <div class="step-item">
            <div class="step-num">${i + 1}</div>
            <div style="font-size:14px;">${esc(r)}</div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <div class="card-title"><span>2️⃣ Group 4 Team &amp; Grading Rubric</span></div>
        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Members &amp; Group 4 Topic</div>
            <p style="margin:4px 0 0;font-size:13.5px;">
              <b>Members:</b> ${sc.members.join(", ")}.<br /><br />
              <b>Group 4 Topic:</b> <i>${sc.topic}</i> (separate proven table numbers from author opinions).
            </p>
          </div>
          <div class="box">
            <div class="box-label">3 Grading Criteria</div>
            <ul style="margin:4px 0 0 18px;padding:0;font-size:13.5px;">
              <li><b>Content:</b> Accurate Problem, Main Idea, Method, and Results.</li>
              <li><b>Clarity:</b> Clear, simple spoken sentences.</li>
              <li><b>Vocabulary:</b> Right terms (e.g., <i>quasi-experimental, Cosine Similarity, Black Box</i>).</li>
            </ul>
          </div>
        </div>
        <div style="margin-top:14px;display:flex;justify-content:flex-end;">
          <a class="btn btn-primary" href="metode-dan-istilah.html">Next: Methods &amp; Facts vs Opinions →</a>
        </div>
      </div>
    `;
  }

  // ==================== PAGE 0: METHODS ====================
  let methTab = "guide";
  window.setMethTab = function (t) { methTab = t; quizPos = 0; renderMethodsPage(); };

  function renderMethodsPage() {
    const app = document.getElementById("page-mount");
    const st = catStats("meth");

    let panel = "";
    if (methTab === "guide") {
      panel = `
        <div class="card">
          <div class="card-title"><span>💡 How to Explain Each Research Method</span></div>
          <div class="grid-2">
            <div class="box" style="border-left:5px solid #15803d;background:#f0fdf4;">
              <div class="box-label" style="color:#15803d;">1. Quantitative (Numbers &amp; Statistics)</div>
              <p style="margin:0;font-size:13.5px;">Uses <b>scores, percentages, or SPSS tests</b>.<br>• <b>Article 5:</b> explicitly <i>"quantitative quasi-experimental method"</i>.<br>• <b>Article 2:</b> quantitative accuracy test (% error on 11 males).<br><span style="color:var(--muted);font-size:12.5px;"><b>Indo:</b> Pakai angka, skor, persen, atau statistik SPSS.</span></p>
            </div>
            <div class="box" style="border-left:5px solid #c2410c;background:#fff7ed;">
              <div class="box-label" style="color:#c2410c;">2. Qualitative (Interviews &amp; Observations)</div>
              <p style="margin:0;font-size:13.5px;">Uses <b>interviews, open feedback, or SOP observation</b> without statistics.<br>• Appears only at the <b>early problem-finding stage</b> (Art. 1 meeting, Art. 5 survey/interview, Art. 7 SOP check).<br><span style="color:var(--muted);font-size:12.5px;"><b>Indo:</b> Pakai wawancara/observasi tanpa rumus statistik.</span></p>
            </div>
            <div class="box" style="border-left:5px solid #0e7490;background:#ecfeff;">
              <div class="box-label" style="color:#0e7490;">3. Quasi-Experimental (2 Real Classes)</div>
              <p style="margin:0;font-size:13.5px;">Compares <b>two real school classes</b> (with app vs without app). Called <i>quasi</i> because real students cannot be strictly controlled like lab objects (<b>Article 5 only</b>).<br><span style="color:var(--muted);font-size:12.5px;"><b>Indo:</b> Uji banding 2 kelas di sekolah asli.</span></p>
            </div>
            <div class="box" style="border-left:5px solid #1d4ed8;background:#eff6ff;">
              <div class="box-label" style="color:#1d4ed8;">4. System Dev / Prototyping / Black Box</div>
              <p style="margin:0;font-size:13.5px;">Focuses on <b>building software</b> (<b>Articles 1, 7, 9</b>).<br>• <b>Prototyping (Art. 9):</b> 7 iterative stages.<br>• <b>Black Box (Art. 1 &amp; 9):</b> test buttons/inputs from outside without reading code.<br><span style="color:var(--muted);font-size:12.5px;"><b>Indo:</b> Bangun web/aplikasi lalu tes fiturnya.</span></p>
            </div>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" onclick="setMethTab('table')">Next: Fact vs Opinion Table →</button>
          </div>
        </div>
      `;
    } else if (methTab === "table") {
      panel = `
        <div class="card">
          <div class="card-title"><span>📊 5 Articles: Method, Verifiable Facts &amp; Author Opinions</span></div>
          <div class="table-hint">← Swipe table sideways →</div>
          <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Article</th>
                <th>Method (Say It Simply)</th>
                <th>FACT (Proven in Tables / Design)</th>
                <th>OPINION (Unproven Author Claim)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Art. 1</b></td>
                <td>System Dev + Cosine Similarity</td>
                <td>Female B2 scored <b>0.897085 (90%)</b> across 18 keywords in Table 3.</td>
                <td>Calling WhatsApp matching slow without reporting timed minutes.</td>
              </tr>
              <tr>
                <td><b>Art. 2</b></td>
                <td>3D Engineering + % Error Test</td>
                <td>All average errors across 11 males stayed <b>&lt; 10%</b> (2.86%–8.22%).</td>
                <td>Claiming buyers love 1-sensor shopping without surveying shoppers.</td>
              </tr>
              <tr>
                <td><b>Art. 5</b></td>
                <td><b>Quantitative Quasi-Experimental</b></td>
                <td>Post-test <b>87.00 vs 85.67</b>, Alpha <b>0.870</b>, Table 2 <b>Sig. = 0.103</b>.</td>
                <td>Calling direct teaching <i>"excessively dull"</i> &amp; claiming gain above p=0.05.</td>
              </tr>
              <tr>
                <td><b>Art. 7</b></td>
                <td>Case Study &amp; Desktop System Dev</td>
                <td>Uses VB + SQL Server, <b>3 Use Case actors</b>, &amp; <b>7 tables</b>.</td>
                <td>Claiming staff satisfaction without a test table or staff survey.</td>
              </tr>
              <tr>
                <td><b>Art. 9</b></td>
                <td>7-Stage SDLC Prototyping + Laravel</td>
                <td>12 MySQL tables (<code>info_proditi</code>) &amp; <b>22/22 Admin tests = Succeed</b>.</td>
                <td>Claiming students benefit without surveying students/lecturers.</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" onclick="setMethTab('guide')">← Methods</button>
            <button class="btn btn-primary" onclick="setMethTab('quiz')">Take 10-Q Quiz →</button>
          </div>
        </div>
      `;
    } else {
      panel = `<div id="quiz-mount"></div>`;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Foundations • Research Methods &amp; Fact vs. Opinion</div>
        <h1>Methods Guide &amp; Group 4 Evidence</h1>
        <div class="hero-meta">Understand how to explain methods on screen and separate Facts from Opinions.</div>
      </div>

      <div class="seg-tabs">
        <button class="seg-btn ${methTab === "guide" ? "active" : ""}" onclick="setMethTab('guide')">1. Methods</button>
        <button class="seg-btn ${methTab === "table" ? "active" : ""}" onclick="setMethTab('table')">2. Fact vs Opinion</button>
        <button class="seg-btn ${methTab === "quiz" ? "active" : ""}" onclick="setMethTab('quiz')">3. Quiz (${st.correct}/${st.total})</button>
      </div>

      ${panel}
    `;
    if (methTab === "quiz") renderQuizMount("meth", "quiz-mount");
  }

  // ==================== ARTICLE PAGE (CLEAN 2-TAB: VISUAL PAPER + QUIZ) ====================
  const URL_P = new URLSearchParams(window.location.search);
  let artTab = URL_P.get("tab") === "quiz" ? "quiz" : "visuals"; // "visuals" | "quiz"
  let artVisIdx = 0;
  if (URL_P.get("q")) {
    const qReq = parseInt(URL_P.get("q"), 10);
    if (!isNaN(qReq) && qReq >= 1) quizPos = qReq - 1;
  }

  window.setArtTab = function (t, artKey) {
    artTab = t;
    quizPos = 0;
    renderArticlePage(artKey);
  };
  window.setVisPage = function (idx, artKey) {
    artVisIdx = idx;
    renderArticlePage(artKey);
  };

  function renderArticlePage(artKey) {
    const a = D.articles[artKey];
    const st = catStats(artKey);
    const app = document.getElementById("page-mount");

    let panel = "";
    if (artTab === "visuals") {
      const visuals = a.visuals || [];
      if (artVisIdx >= visuals.length) artVisIdx = 0;
      const v = visuals[artVisIdx];
      const pageBtns = visuals.map((vp, idx) =>
        `<button class="btn ${idx === artVisIdx ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12px;" onclick="setVisPage(${idx},'${artKey}')">${esc(vp.label.split("—")[0].trim())}</button>`
      ).join("");

      panel = `
        <div class="card">
          <div class="grid-2">
            <div class="box" style="border-left:5px solid #dc2626;background:#fef2f2;">
              <div class="box-label" style="color:#dc2626;">Problem</div>
              <div style="font-size:13.5px;">${esc(a.problem)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;"><b>Indo:</b> ${esc(a.problemId)}</div>
            </div>
            <div class="box box-accent">
              <div class="box-label">Main Idea / Solution</div>
              <div style="font-size:13.5px;">${esc(a.mainIdea)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;"><b>Indo:</b> ${esc(a.mainIdeaId)}</div>
            </div>
            <div class="box" style="border-left:5px solid #16a34a;background:#f0fdf4;">
              <div class="box-label" style="color:#15803d;">Method</div>
              <div style="font-size:13.5px;">${esc(a.method)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;"><b>Indo:</b> ${esc(a.methodId)}</div>
            </div>
            <div class="box" style="border-left:5px solid #0891b2;background:#ecfeff;">
              <div class="box-label" style="color:#0891b2;">Key Result</div>
              <div style="font-size:13.5px;">${esc(a.result)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;"><b>Indo:</b> ${esc(a.resultId)}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>📄 Real Paper Breakdown (Point &amp; Explain on Screen)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="openPaperZoom('${v.img}', '${esc(v.label)}')">🔍 Full-Screen Zoom</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${pageBtns}</div>
          <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:var(--accent);">${esc(v.label)}</p>

          <div class="paper-grid">
            <div class="paper-frame">
              <img class="paper-img" src="${v.img}" alt="${esc(v.label)}" onclick="openPaperZoom('${v.img}', '${esc(v.label)}')" />
            </div>
            <div>
              <div class="box-label" style="margin-bottom:6px;">Explanation &amp; How to Say It ([1]–[${v.callouts.length}])</div>
              <div class="callout-list">
                ${v.callouts.map((c, ci) => `
                  <div class="callout-item" style="--c:${c.color};">
                    <span class="callout-tag">[${c.num}] ${esc(c.tag)}</span>
                    <div style="font-weight:600;">${esc(c.en)}</div>
                    <div class="callout-id"><b>Indo:</b> ${esc(c.id)}</div>
                    <div class="callout-say">
                      <span><b>Say it:</b> "${esc(c.say)}"</span>
                      <button class="btn" style="min-height:30px;padding:2px 8px;font-size:11.5px;flex-shrink:0;" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].visuals[${artVisIdx}].callouts[${ci}].say)">🔊</button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div style="margin-top:14px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" onclick="setArtTab('quiz','${artKey}')">Next: Take Article ${a.num} Quiz (${st.total} Qs) →</button>
          </div>
        </div>
      `;
    } else {
      panel = `<div id="quiz-mount"></div>`;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">${a.pageNum} • Article ${a.num} • ${esc(a.shortHook)}</div>
        <h1>${esc(a.title)}</h1>
        <div class="hero-meta">${esc(a.authors)} • ${esc(a.place)}</div>
      </div>

      <div class="seg-tabs two-col">
        <button class="seg-btn ${artTab === "visuals" ? "active" : ""}" onclick="setArtTab('visuals','${artKey}')">📄 1. Paper Visual &amp; Explain</button>
        <button class="seg-btn ${artTab === "quiz" ? "active" : ""}" onclick="setArtTab('quiz','${artKey}')">📝 2. Article Quiz (${st.correct}/${st.total})</button>
      </div>

      ${panel}
    `;
    if (artTab === "quiz") renderQuizMount(artKey, "quiz-mount");
  }

  // ==================== COMBINED SHUFFLED EXAM QUIZ (ALL Qs) ====================
  const initDeckFilter = URL_P.get("filter") || "all";
  let deckFilter = ["all", "visual", "articles", "meth", "art1", "art2", "art5", "art7", "art9"].includes(initDeckFilter) ? initDeckFilter : "all";
  let deckOrder = [];
  let deckPos = 0;
  let deckShowAll = false;
  let timer = { sec: 240, running: false, id: null };

  function buildDeck(filterVal) {
    const raw = [];
    Object.entries(D.quizzes).forEach(([cat, arr]) => {
      arr.forEach((item, idx) => {
        const ok =
          filterVal === "all" ||
          (filterVal === "visual" && Boolean(item.img)) ||
          (filterVal === "articles" && cat !== "meth") ||
          filterVal === cat;
        if (ok) raw.push({ cat, idx });
      });
    });
    // Fisher-Yates shuffle
    for (let i = raw.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [raw[i], raw[j]] = [raw[j], raw[i]];
    }
    deckOrder = raw;
    deckPos = 0;
  }
  buildDeck(deckFilter);

  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  window.setDeckFilter = function (f) { deckFilter = f; buildDeck(f); renderAllQuizDeck(); };
  window.reshuffleDeck = function () { buildDeck(deckFilter); renderAllQuizDeck(); };
  window.setDeckPos = function (p) {
    if (!deckOrder.length) return;
    deckPos = ((p % deckOrder.length) + deckOrder.length) % deckOrder.length;
    renderAllQuizDeck();
  };
  window.toggleDeckAll = function () { deckShowAll = !deckShowAll; renderAllQuizDeck(); };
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
          renderAllQuizDeck();
        }
      }, 1000);
    }
    renderAllQuizDeck();
  };
  window.resetClock = function () { clearInterval(timer.id); timer.running = false; timer.sec = 240; renderAllQuizDeck(); };

  function renderAllQuizDeck() {
    const app = document.getElementById("page-mount");
    const st = totalQuizStats();
    const qLen = k => (D.quizzes[k] || []).length;
    const artTotal = ["art1", "art2", "art5", "art7", "art9"].reduce((s, k) => s + qLen(k), 0);
    const visTotal = Object.values(D.quizzes).reduce((s, arr) => s + arr.filter(x => x.img).length, 0);
    const cats = [
      ["all", `All (${st.total})`],
      ["visual", `📷 Paper Images (${visTotal})`],
      ["articles", `5 Articles (${artTotal})`],
      ["meth", `Methods (${qLen("meth")})`],
      ["art1", `Art 1 (${qLen("art1")})`],
      ["art2", `Art 2 (${qLen("art2")})`],
      ["art5", `Art 5 (${qLen("art5")})`],
      ["art7", `Art 7 (${qLen("art7")})`],
      ["art9", `Art 9 (${qLen("art9")})`]
    ];

    const curRef = deckOrder[deckPos];
    const curItem = curRef ? D.quizzes[curRef.cat][curRef.idx] : null;

    const bodyHtml = deckShowAll
      ? deckOrder.map(ref => buildQuizCard(ref.cat, ref.idx, D.quizzes[ref.cat][ref.idx], "all-quiz", "")).join("")
      : (curItem ? `
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 10px;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:8px;">
            <span>Random Question ${deckPos + 1} of ${deckOrder.length}</span>
            <span>Say the answer out loud before clicking!</span>
          </div>
          ${buildQuizCard(curRef.cat, curRef.idx, curItem, "all-quiz", deckOrder.length > 1 ? `setDeckPos(${deckPos + 1})` : "")}
          <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
            <button class="btn" onclick="setDeckPos(${deckPos - 1})">← Prev</button>
            <button class="btn btn-primary" onclick="setDeckPos(${deckPos + 1})">Next Random Question →</button>
          </div>
        ` : `<div class="box">No questions in filter.</div>`);

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Final Drill • Combined &amp; Randomized Exam Questions</div>
        <h1>🎲 Shuffled Exam Quiz (All 5 Articles + Methods)</h1>
        <div class="hero-meta">All ${st.total} real exam-style questions shuffled randomly—covering Topic, Problem, Main Idea, Method, Numbers, &amp; Facts vs Opinions.</div>
      </div>

      <div class="card">
        <div class="grid-2" style="align-items:center;">
          <div>
            <div class="card-title" style="margin-bottom:6px;">
              <span>Filter &amp; Shuffle (${st.correct}/${st.total} Total Correct)</span>
              <button class="btn btn-primary" onclick="reshuffleDeck()">🎲 Reshuffle</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${cats.map(([k, lbl]) => `<button class="btn ${deckFilter === k ? "btn-primary" : ""}" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="setDeckFilter('${k}')">${lbl}</button>`).join("")}
            </div>
          </div>
          <div class="box" style="text-align:center;">
            <div class="box-label">Optional 4-Min Exam Clock</div>
            <div id="timer-face" class="timer-face" style="color:${timer.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtTime(timer.sec)}</div>
            <div style="display:flex;justify-content:center;gap:8px;margin-top:4px;">
              <button class="btn btn-primary" style="min-height:34px;padding:4px 12px;" onclick="toggleTimer()">${timer.running ? "⏸ Pause" : "▶ Start 4:00"}</button>
              <button class="btn" style="min-height:34px;padding:4px 12px;" onclick="resetClock()">↺ Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📝 Active Deck (${deckOrder.length} Shuffled Questions)</span>
          <div style="display:flex;gap:6px;">
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="toggleDeckAll()">${deckShowAll ? "1-by-1 View" : "Show All List"}</button>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="resetAllProgress()">🗑️ Reset All</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderPortal() {
    const app = document.getElementById("page-mount");
    const enSt = totalQuizStats();
    let mpDoneChecks = 0, mpAnsweredQuiz = 0, mpIntOk = 0;
    try {
      const rawMp = JSON.parse(localStorage.getItem("ucp3_mp_v1") || "{}");
      mpDoneChecks = Object.values(rawMp.checks || {}).filter(Boolean).length;
      mpAnsweredQuiz = Object.keys(rawMp.quiz || {}).length;
      mpIntOk = Object.values(rawMp.intDone || {}).filter(v => v === "ok").length;
    } catch (_) {}

    app.innerHTML = `
      <section class="home-welcome">
        <span class="home-eyebrow">LatihanUCP • Shortcut Akses Cepat</span>
        <h1>Pilih Mata Kuliah UCP yang Mau Dipelajari</h1>
        <p class="home-sub">Halaman depan ringkas tanpa ribet—tinggal pilih langsung fokus mata kuliah UCP aktif (otomatis siap ditambah ke 3+ opsi ke depannya).</p>
      </section>

      <div class="portal-grid">
        <a class="portal-card" style="--tile-c:#0f766e;" href="reading.html">
          <div>
            <div class="tile-top" style="margin-bottom:10px;">
              <span class="tile-badge" style="background:#0f766e;">UCP 2 • TI507</span>
              <span class="tile-score" style="color:#0f766e;">Quiz ${enSt.correct}/${enSt.total}</span>
            </div>
            <h2 style="margin:0 0 6px;font-size:20px;color:#0f172a;">📚 English for Academic Reading</h2>
            <p class="tile-hint" style="font-size:13.5px;line-height:1.5;">Briefing Group 4, Methods &amp; Facts vs Opinions, 5 Articles, 25 real paper images, &amp; Mr. Harris Oral Quiz Simulator.</p>
          </div>
          <div class="portal-meta">
            <span class="stat-chip">📄 5 Articles + 25 Images</span>
            <span class="stat-chip">🎲 ${enSt.total} Soal</span>
          </div>
          <div class="tile-cta" style="color:#0f766e;font-size:14px;"><span>Masuk Belajar Bahasa Inggris</span><span>→</span></div>
        </a>

        <a class="portal-card" style="--tile-c:#1d4ed8;" href="multiplatform.html">
          <div>
            <div class="tile-top" style="margin-bottom:10px;">
              <span class="tile-badge" style="background:#1d4ed8;">UCP 3 • BESOK UJIAN</span>
              <span class="tile-score" style="color:#1d4ed8;">Checklist ${mpDoneChecks} • Quiz ${mpAnsweredQuiz} • Interview ${mpIntOk}/21</span>
            </div>
            <h2 style="margin:0 0 6px;font-size:20px;color:#0f172a;">💻 Pemrograman Multiplatform</h2>
            <p class="tile-hint" style="font-size:13.5px;line-height:1.5;">Kebut Semalam Flask + SQLite + Jinja2: Refresh Dasar UCP 1–3 pakai Analogi Simpel, Visualisasi Alur Kode VS Code, 8 Studi Kasus (10 Soal/Kasus), &amp; 21 Simulator Interview.</p>
          </div>
          <div class="portal-meta">
            <span class="stat-chip">🎨 Visual Alur &amp; Analogi</span>
            <span class="stat-chip">🧩 95 Soal Kode Real</span>
            <span class="stat-chip">🎤 21 Interview</span>
          </div>
          <div class="tile-cta" style="color:#1d4ed8;font-size:14px;"><span>Masuk Belajar Multiplatform UCP 3</span><span>→</span></div>
        </a>
      </div>
    `;
  }

  function renderPage() {
    renderHeaderFooter();
    if (PAGE === "portal") renderPortal();
    else if (PAGE === "home") renderHome();
    else if (PAGE === "brief") renderBriefingPage();
    else if (PAGE === "meth") renderMethodsPage();
    else if (PAGE === "interview") renderAllQuizDeck();
    else if (D.articles[PAGE]) renderArticlePage(PAGE);
  }

  renderPage();
})();
