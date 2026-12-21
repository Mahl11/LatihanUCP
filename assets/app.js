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
      alert("Text-to-speech is not supported in this browser. Read the English answer out loud directly!");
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
              <div class="progress-pill">Score: ${stats.correct}/${stats.total}</div>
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
          ${prev ? `<a class="btn" href="${prev.href}">← Back</a>` : `<a class="btn" href="index.html">🏠 Home</a>`}
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;" href="wawancara-penguji.html?mode=random">🎲 Random</a>
          ${next ? `<a class="btn btn-primary" href="${next.href}">Next →</a>` : `<a class="btn btn-primary" href="index.html">🏠 Home</a>`}
        </div>
      `;
    }
  }

  window.toggleMobileNav = function () {
    const el = document.getElementById("nav-strip");
    if (el) el.classList.toggle("open");
  };

  // ==================== LIGHTBOX FOR PAPER VISUALS ====================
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
  let quizIndoMap = {};

  window.setQuizPos = function (p, cat, mountId) {
    const len = (D.quizzes[cat] || []).length;
    quizPos = ((p % len) + len) % len;
    renderQuizMount(cat, mountId);
  };
  window.toggleQuizAll = function (cat, mountId) {
    quizShowAll = !quizShowAll;
    renderQuizMount(cat, mountId);
  };
  window.toggleQuizIndo = function (key, cat, mountId) {
    quizIndoMap[key] = !quizIndoMap[key];
    if (mountId === "master") renderMasterQuiz();
    else renderQuizMount(cat, mountId);
  };

  window.pickQuizOpt = function (cat, idx, oi, mountId) {
    const key = `${cat}:${idx}`;
    if (state.quiz[key] !== undefined) return;
    state.quiz[key] = oi;
    saveState(state);
    renderHeaderFooter();
    if (mountId === "master") renderMasterQuiz();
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
    if (!confirm("Reset all quiz answers and interview progress?")) return;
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
    const showIndo = !!quizIndoMap[key];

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
      const trapSummary = isCorrect
        ? item.wrong.map((w, wi) => w ? `<strong>${LETTERS[wi]}:</strong> ${esc(w)}` : "").filter(Boolean).join(" • ")
        : "";
      const trapBlock = trapSummary
        ? `<div class="fb-detail" style="font-size:12px;color:#475569;"><strong>Other traps:</strong> ${trapSummary}</div>`
        : "";
      const indoBtn = item.indoTip
        ? `<button class="btn" style="min-height:32px;padding:3px 9px;font-size:11.5px;" onclick="toggleQuizIndo('${key}','${cat}','${mountId}')">${showIndo ? "Hide Indo Tip" : "🇮🇩 Quick Indo Clue"}</button>`
        : "";
      const nextBtn = (showNextBtn && idx < total - 1)
        ? `<button class="btn btn-primary" style="min-height:34px;padding:4px 12px;font-size:12.5px;" onclick="setQuizPos(${idx + 1},'${cat}','${mountId}')">Next Question (#${idx + 2}) →</button>`
        : "";

      fbHtml = `
        <div class="fb-box ${isCorrect ? "ok" : "bad"}">
          <div><strong>${isCorrect ? "✓ CORRECT!" : `✕ WRONG (Answer: ${LETTERS[item.ans]})`}</strong></div>
          ${wrongReason}
          <div class="fb-detail"><strong>Why ${LETTERS[item.ans]} is right:</strong> ${esc(item.right)}</div>
          ${trapBlock}
          ${showIndo ? `<div class="fb-detail" style="font-size:12px;background:#fff;padding:5px 8px;border-radius:6px;margin-top:6px;"><b>Indo:</b> ${esc(item.indoTip)}</div>` : ""}
          <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">${nextBtn}${indoBtn}</div>
        </div>
      `;
    }

    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill">${cat === "meth" ? "Methods" : "Article " + D.articles[cat].num}</span>
          <span style="color:var(--muted);font-weight:700;">Question ${idx + 1} / ${total}</span>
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
          <button class="btn" onclick="setQuizPos(${quizPos - 1},'${cat}','${mountId}')">← Prev</button>
          <button class="btn" onclick="setQuizPos(${quizPos + 1},'${cat}','${mountId}')">Next →</button>
        </div>
      `;

    const ctaNext = (st.answered === st.total && D.articles[cat])
      ? `<div class="box box-accent" style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
           <div><b>Article ${D.articles[cat].num} Quiz complete (${st.correct}/${st.total})!</b> Ready for Mr. Harris?</div>
           <a class="btn btn-primary" href="wawancara-penguji.html?art=${cat}">👨‍🏫 Test Article ${D.articles[cat].num} Oral Exam →</a>
         </div>`
      : "";

    el.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>📝 Practice Check (${st.correct}/${st.total} Correct)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="toggleQuizAll('${cat}','${mountId}')">${quizShowAll ? "1-by-1 View" : `Show All (${arr.length})`}</button>
            <button class="btn" style="font-size:12px;min-height:34px;padding:4px 10px;" onclick="resetCatQuiz('${cat}','${mountId}')">🔄 Reset</button>
          </div>
        </div>
        ${bodyHtml}
        ${ctaNext}
      </div>
    `;
  }

  // ==================== HOME PAGE (MINIMALIST ENGLISH LAUNCHER) ====================
  function renderHome() {
    const app = document.getElementById("page-mount");
    const st = totalQuizStats();
    const ivDoneCount = Object.keys(state.iv).filter(k => state.iv[k] && state.iv[k].completed).length;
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
          <div class="tile-cta"><span>Explain + Visuals + Quiz</span><span>→</span></div>
        </a>
      `;
    }).join("");

    // 6th balanced tile in the grid: Random Topic Roulette!
    const randomTile = `
      <a class="tile-card" style="--tile-c:#0f172a;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;" href="wawancara-penguji.html?mode=random">
        <div class="tile-top">
          <span class="tile-badge" style="background:#f59e0b;color:#0f172a;">LIVE DRILL</span>
          <span class="tile-score" style="color:#fbbf24;">25 Prompts</span>
        </div>
        <div>
          <h3 class="tile-title" style="color:#fff;">Random Topic Roulette</h3>
          <p class="tile-hint" style="color:#cbd5e1;">Any article + any random examiner angle</p>
        </div>
        <div class="tile-cta" style="color:#fbbf24;border-top-color:rgba(255,255,255,0.16);"><span>Test Yourself Now</span><span>🎲</span></div>
      </a>
    `;

    app.innerHTML = `
      <section class="home-welcome">
        <span class="home-eyebrow">UCP2 • Group 4 • Tue 08:15 WIB</span>
        <h1>What do you want to master first?</h1>
        <p class="home-sub">Focus on <strong>explaining in simple English</strong>—each page gives you real paper visuals, key proof, and an examiner drill.</p>
        <div class="home-actions">
          <div class="stat-row">
            <span class="stat-chip">📝 Quiz: ${st.correct}/${st.total}</span>
            <span class="stat-chip">🎙️ Mock Exam: ${ivDoneCount}/5</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="wawancara-penguji.html?mode=random">🎲 Random Topic Drill</a>
            <button class="btn" onclick="resetAllProgress()">↺ Reset</button>
          </div>
        </div>
      </section>

      <div class="section-kicker">Step 1 • Briefing &amp; Core Concepts</div>
      <div class="tile-grid">
        <a class="tile-card" style="--tile-c:#0f172a;" href="aturan-ujian.html">
          <div class="tile-top">
            <span class="tile-badge">Briefing</span>
            <span class="tile-score">3 Min</span>
          </div>
          <div>
            <h3 class="tile-title">Exam Rules &amp; 4-Min Pattern</h3>
            <p class="tile-hint">Group 4 flow, rubric, &amp; A-R-E-C speaking steps</p>
          </div>
          <div class="tile-cta"><span>Open Briefing</span><span>→</span></div>
        </a>

        <a class="tile-card" style="--tile-c:#0f766e;" href="metode-dan-istilah.html">
          <div class="tile-top">
            <span class="tile-badge">Foundations</span>
            <span class="tile-score">${methSt.correct}/${methSt.total}</span>
          </div>
          <div>
            <h3 class="tile-title">Research Methods &amp; Facts vs Opinions</h3>
            <p class="tile-hint">Quantitative vs Qualitative, Quasi, &amp; Group 4 table</p>
          </div>
          <div class="tile-cta"><span>Learn &amp; Quiz</span><span>→</span></div>
        </a>
      </div>

      <div class="section-kicker">Step 2 • Pick Any Article (or Draw a Random Question)</div>
      <div class="tile-grid">${artTiles}${randomTile}</div>
    `;
  }

  // ==================== BRIEFING / RULES PAGE ====================
  function renderBriefingPage() {
    const app = document.getElementById("page-mount");
    const sc = D.schedule;
    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Briefing • Before Entering Mr. Harris's Room</div>
        <h1>UCP2 Oral Exam Rules &amp; 4-Minute Speaking Formula</h1>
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
            <div class="box-label">Members &amp; Group 4 Focus Skill</div>
            <p style="margin:4px 0 0;font-size:13.5px;">
              <b>Members:</b> ${sc.members.join(", ")}.<br /><br />
              <b>Group 4 Skill:</b> <i>${sc.topic}</i> (separate proven table numbers from author opinions!).
            </p>
          </div>
          <div class="box">
            <div class="box-label">3 Grading Criteria</div>
            <ul style="margin:4px 0 0 18px;padding:0;font-size:13.5px;">
              <li><b>Content:</b> Accurate facts, method, and real numbers from the paper.</li>
              <li><b>Clarity:</b> Structured, easy-to-follow spoken explanation.</li>
              <li><b>Vocabulary:</b> Right keywords (e.g., <i>quasi-experimental, Cosine Similarity, Black Box</i>).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>3️⃣ 4-Minute Explaining Formula: A – R – E – C</span></div>
        <div class="grid-2">
          <div class="box" style="border-left:5px solid #1d4ed8;"><b>A — Answer First:</b> Name the topic directly. <br><i>"Article [X] is about..."</i></div>
          <div class="box" style="border-left:5px solid #0e7490;"><b>R — Reason / Method:</b> State the problem &amp; how they built/tested it. <br><i>"The problem was... They used..."</i></div>
          <div class="box" style="border-left:5px solid #15803d;"><b>E — Evidence:</b> Give 1–2 exact numbers or test outcomes. <br><i>"Table 2 shows... / 22 cases succeeded."</i></div>
          <div class="box" style="border-left:5px solid #6d28d9;"><b>C — Critique:</b> Close with 1 flaw or Fact vs. Opinion point. <br><i>"However, a weakness is..."</i></div>
        </div>
        <div style="margin-top:14px;display:flex;justify-content:flex-end;">
          <a class="btn btn-primary" href="metode-dan-istilah.html">Next: Research Methods &amp; Facts vs Opinions →</a>
        </div>
      </div>
    `;
  }

  // ==================== PAGE 0: METHODS (ENGLISH 3-TAB FLOW) ====================
  let methTab = "guide";
  window.setMethTab = function (t) { methTab = t; renderMethodsPage(); };

  function renderMethodsPage() {
    const app = document.getElementById("page-mount");
    const st = catStats("meth");

    let panel = "";
    if (methTab === "guide") {
      panel = `
        <div class="card">
          <div class="card-title"><span>💡 How to Explain Each Research Method Clearly</span></div>
          <div class="grid-2">
            <div class="box" style="border-left:5px solid #15803d;background:#f0fdf4;">
              <div class="box-label" style="color:#15803d;">1. Quantitative (Numbers &amp; Statistics)</div>
              <p style="margin:0;font-size:13.5px;">Uses <b>scores, percentages, or SPSS tests</b>.<br>• <b>Article 5:</b> explicitly uses a <i>"quantitative quasi-experimental method"</i>.<br>• <b>Article 2:</b> includes quantitative accuracy checks (% error on 11 males).</p>
            </div>
            <div class="box" style="border-left:5px solid #c2410c;background:#fff7ed;">
              <div class="box-label" style="color:#c2410c;">2. Qualitative (Interviews &amp; Observations)</div>
              <p style="margin:0;font-size:13.5px;">Uses <b>interviews, open feedback, or SOP observation</b> without statistics.<br>• Appears only at the <b>early planning stage</b> (committee meeting Art. 1, school interviews Art. 5, SOP check Art. 7).</p>
            </div>
            <div class="box" style="border-left:5px solid #0e7490;background:#ecfeff;">
              <div class="box-label" style="color:#0e7490;">3. Quasi-Experimental (2 Real Classes)</div>
              <p style="margin:0;font-size:13.5px;">Compares <b>two real school classes</b> (with app vs without app). Called <i>quasi</i> because real students cannot be strictly controlled like lab objects (<b>Article 5 only</b>).</p>
            </div>
            <div class="box" style="border-left:5px solid #1d4ed8;background:#eff6ff;">
              <div class="box-label" style="color:#1d4ed8;">4. System Dev / Prototyping / Black Box</div>
              <p style="margin:0;font-size:13.5px;">Focuses on <b>building software</b>.<br>• <b>Prototyping (Art. 9):</b> 7 iterative stages.<br>• <b>Black Box (Art. 1 &amp; 9):</b> testing inputs and buttons from the outside without reading code.</p>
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
                <th>How to State the Method</th>
                <th>FACT (Proven in Tables / Design)</th>
                <th>OPINION (Unproven Author Claim)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Art. 1</b></td>
                <td>System Dev + Cosine Similarity<br><i>"PHP &amp; MySQL with Cosine Similarity &amp; Black Box testing."</i></td>
                <td>Female B2 scored <b>0.897085 (90%)</b> across 18 keywords in Table 3.</td>
                <td>Calling manual WhatsApp matching slow without measuring actual minutes.</td>
              </tr>
              <tr>
                <td><b>Art. 2</b></td>
                <td>3D Engineering + % Error Test<br><i>"Single Kinect V2 tested quantitatively on 11 males."</i></td>
                <td>All average errors across 11 males stayed <b>&lt; 10%</b> (2.86%–8.22%).</td>
                <td>Claiming online shoppers will love it without surveying buyers.</td>
              </tr>
              <tr>
                <td><b>Art. 5</b></td>
                <td><b>Quantitative Quasi-Experimental</b><br><i>"Quantitative quasi-experimental method in SPSS."</i></td>
                <td>Post-test <b>87.00 vs 85.67</b>, Alpha <b>0.870</b>, Table 2 <b>Sig. = 0.103</b>.</td>
                <td>Calling direct teaching <i>"excessively dull"</i> &amp; claiming significance above 0.05.</td>
              </tr>
              <tr>
                <td><b>Art. 7</b></td>
                <td>Case Study &amp; Desktop System Dev<br><i>"Offline Visual Basic + SQL Server with UML."</i></td>
                <td>Contains <b>3 Use Case actors</b> and <b>7 database tables</b>.</td>
                <td>Claiming staff satisfaction and accuracy with zero test table or survey.</td>
              </tr>
              <tr>
                <td><b>Art. 9</b></td>
                <td>7-Stage SDLC Prototyping + Laravel<br><i>"Laravel MVC with 22 functional tests."</i></td>
                <td>12 MySQL tables (<code>info_proditi</code>) &amp; <b>22/22 Admin tests = Succeed</b>.</td>
                <td>Claiming students are helped without surveying students or lecturers.</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" onclick="setMethTab('guide')">← Methods</button>
            <button class="btn btn-primary" onclick="setMethTab('quiz')">Test Methods Quiz →</button>
          </div>
        </div>
      `;
    } else {
      panel = `<div id="quiz-mount"></div>`;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Foundations • Research Methods &amp; Fact vs. Opinion</div>
        <h1>Methods Guide &amp; Group 4 Evidence Table</h1>
        <div class="hero-meta">Learn in simple English so you can explain the method and separate facts from opinions automatically.</div>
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

  // ==================== ARTICLE PAGE (EXPLAIN FOCUS + REAL PAPER VISUALS + QUIZ) ====================
  let artTab = "explain"; // "explain" | "visuals" | "quiz"
  let artVisIdx = 0;
  let showIndoSummary = false;
  let showSpeakModel = false;

  window.setArtTab = function (t, artKey) {
    artTab = t;
    quizPos = 0;
    artVisIdx = 0;
    renderArticlePage(artKey);
  };
  window.setVisPage = function (idx, artKey) {
    artVisIdx = idx;
    renderArticlePage(artKey);
  };
  window.toggleArtIndo = function (artKey) { showIndoSummary = !showIndoSummary; renderArticlePage(artKey); };
  window.toggleSpeakModel = function (artKey) { showSpeakModel = !showSpeakModel; renderArticlePage(artKey); };

  function renderArticlePage(artKey) {
    const a = D.articles[artKey];
    const st = catStats(artKey);
    const app = document.getElementById("page-mount");

    let panel = "";
    if (artTab === "explain") {
      panel = `
        <div class="card box-kid">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="box-label" style="color:#a16207;margin:0;">💡 Big Picture (In Plain English)</div>
            <button class="btn" style="min-height:30px;padding:2px 9px;font-size:11.5px;" onclick="toggleArtIndo('${artKey}')">${showIndoSummary ? "Hide Indo Clue" : "🇮🇩 Indo Clue"}</button>
          </div>
          <p style="margin:6px 0 0;font-size:14.5px;font-weight:600;color:#1e293b;">${esc(a.plainEnglish)}</p>
          ${showIndoSummary ? `<p style="margin:6px 0 0;font-size:12.5px;color:#475569;border-top:1px dashed #eab308;padding-top:6px;"><b>Indo Clue:</b> ${esc(a.indoHint)}</p>` : ""}
        </div>

        <div class="card">
          <div class="card-title"><span>🎯 4-Step Guide to EXPLAIN This Paper Out Loud</span></div>
          <div class="bp-grid">
            ${a.explainBlueprint.map(b => `
              <div class="bp-card">
                <div class="bp-cue">${esc(b.cue)}</div>
                <div style="font-size:13px;">${esc(b.say)}</div>
              </div>
            `).join("")}
          </div>

          <div class="grid-2" style="margin-top:12px;">
            <div class="box" style="border-left:5px solid #dc2626;background:#fef2f2;">
              <div class="box-label" style="color:#dc2626;">Problem</div>
              <div>${esc(a.problem)}</div>
            </div>
            <div class="box box-accent">
              <div class="box-label">Main Idea / Solution</div>
              <div>${esc(a.mainIdea)}</div>
            </div>
          </div>

          <div class="box" style="margin-top:10px;">
            <div class="box-label">Method &amp; Workflow</div>
            <p style="margin:2px 0 6px;font-weight:700;">${esc(a.method)}</p>
            <ul style="margin:0 0 0 18px;padding:0;font-size:13.5px;">
              ${a.steps.map(s => `<li>${esc(s)}</li>`).join("")}
            </ul>
          </div>

          <div class="grid-2" style="margin-top:10px;">
            <div class="box" style="border-left:5px solid #0891b2;background:#ecfeff;">
              <div class="box-label" style="color:#0891b2;">Key Numbers &amp; Results</div>
              <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
                ${a.results.map(r => `<li>${esc(r)}</li>`).join("")}
              </ul>
            </div>
            <div class="box box-warn">
              <div class="box-label" style="color:#b45309;">Weaknesses &amp; Critique</div>
              <ul style="margin:2px 0 0 18px;padding:0;font-size:13.5px;">
                ${a.flaws.map(f => `<li>${esc(f)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="box" style="margin-top:10px;border-left:5px solid #0f172a;">
            <div class="box-label" style="color:#0f172a;">Group 4 Special: Fact vs. Opinion</div>
            <div style="font-size:13.5px;">
              <b>✓ Fact:</b> ${esc(a.factVsOpinion.fact)}<br />
              <b>⚠ Opinion:</b> ${esc(a.factVsOpinion.opinion)}
            </div>
          </div>

          <div style="margin-top:10px;">
            <div class="box-label">Key Vocabulary</div>
            <div class="vocab-list">
              ${a.vocab.map(([en, mean]) => `<span class="vocab-chip"><b>${esc(en)}:</b> ${esc(mean)}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>🗣️ Practice Explaining (No Memorizing Scripts!)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="toggleSpeakModel('${artKey}')">${showSpeakModel ? "Hide Sample Answers" : "👁️ Compare Sample Answers"}</button>
          </div>
          <p style="margin:0 0 6px;font-size:13px;color:var(--muted);">Try writing or saying your own 3-sentence English explanation using the 4 cues above, then compare with the sample:</p>
          <textarea class="prep-pad" rows="3" placeholder="Practice explaining Article ${a.num} in your own words: What is it? Problem? Method + Number? Weakness?"></textarea>
          ${showSpeakModel ? `
            <div class="say-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:12.5px;color:var(--accent);">Sample 1 (Topic &amp; Problem):</strong>
                <button class="btn" style="min-height:32px;padding:3px 9px;font-size:11.5px;" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ1)">🔊 Listen</button>
              </div>
              <div class="say-en">"${esc(a.sayQ1)}"</div>
            </div>
            <div class="say-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:12.5px;color:var(--accent);">Sample 2 (Method, Numbers &amp; Flaw):</strong>
                <button class="btn" style="min-height:32px;padding:3px 9px;font-size:11.5px;" onclick="ucpSpeak(UCP_DATA.articles['${artKey}'].sayQ2)">🔊 Listen</button>
              </div>
              <div class="say-en">"${esc(a.sayQ2)}"</div>
            </div>
          ` : ""}
          <div style="margin-top:12px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" onclick="setArtTab('visuals','${artKey}')">Next: Real Paper Visuals →</button>
          </div>
        </div>
      `;
    } else if (artTab === "visuals") {
      const visuals = a.visuals || [];
      if (artVisIdx >= visuals.length) artVisIdx = 0;
      const v = visuals[artVisIdx];
      const pageBtns = visuals.map((vp, idx) =>
        `<button class="btn ${idx === artVisIdx ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12px;" onclick="setVisPage(${idx},'${artKey}')">${esc(vp.label.split("—")[0].trim())}</button>`
      ).join("");

      panel = `
        <div class="card">
          <div class="card-title">
            <span>📄 Real Paper Breakdown (Exact PDF Proof)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="openPaperZoom('${v.img}', '${esc(v.label)}')">🔍 Full-Screen Zoom</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${pageBtns}</div>
          <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:var(--accent);">${esc(v.label)}</p>

          <div class="paper-grid">
            <div class="paper-frame">
              <img class="paper-img" src="${v.img}" alt="${esc(v.label)}" onclick="openPaperZoom('${v.img}', '${esc(v.label)}')" />
            </div>
            <div>
              <div class="box-label" style="margin-bottom:6px;">What Each Highlighted Box Means (Match [1]–[${v.callouts.length}])</div>
              <div class="callout-list">
                ${v.callouts.map(c => `
                  <div class="callout-item" style="--c:${c.color};">
                    <span class="callout-tag">[${c.num}] ${esc(c.tag)}</span>
                    <div>${esc(c.text)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div style="margin-top:14px;display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" onclick="setArtTab('explain','${artKey}')">← Core &amp; Explain</button>
            <button class="btn btn-primary" onclick="setArtTab('quiz','${artKey}')">Next: Take 8-Q Quiz →</button>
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

      <div class="seg-tabs">
        <button class="seg-btn ${artTab === "explain" ? "active" : ""}" onclick="setArtTab('explain','${artKey}')">🎯 1. Explain</button>
        <button class="seg-btn ${artTab === "visuals" ? "active" : ""}" onclick="setArtTab('visuals','${artKey}')">📄 2. Paper Visuals</button>
        <button class="seg-btn ${artTab === "quiz" ? "active" : ""}" onclick="setArtTab('quiz','${artKey}')">📝 3. Quiz (${st.correct}/${st.total})</button>
      </div>

      ${panel}
    `;
    if (artTab === "quiz") renderQuizMount(artKey, "quiz-mount");
  }

  // ==================== EXAMINER INTERVIEW + RANDOM TOPIC ROULETTE ====================
  const params = new URLSearchParams(window.location.search);
  const reqArt = params.get("art");
  const reqMode = params.get("mode");

  // Build flat pool of all 25 random topics across 5 articles
  const ALL_RANDOM = [];
  Object.entries(D.interviews).forEach(([artKey, rounds]) => {
    rounds.forEach((r, rIndex) => {
      ALL_RANDOM.push({ artKey, rIndex, artNum: D.articles[artKey].num, hook: D.articles[artKey].shortHook, color: D.articles[artKey].color, item: r });
    });
  });

  let ivMode = (reqMode === "random" || reqMode === "master") ? reqMode : (reqArt ? "interview" : "random");
  let rndIdx = Math.floor(Math.random() * ALL_RANDOM.length);
  let rndChoice = undefined;
  let rndHint = false;
  let rndIndo = false;
  let rndStats = { done: 0, ok: 0 };

  let ivArt = (reqArt && D.interviews[reqArt]) ? reqArt : "art1";
  let ivRound = 0;
  let ivAnswers = {};
  let ivIndo = false;
  let showHint = false;
  let timer = { sec: 240, running: false, id: null };
  let masterFilter = "all";

  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  window.setIvMode = function (m) { ivMode = m; renderInterviewPage(); };

  // Random Topic Roulette handlers
  window.nextRandomTopic = function () {
    let next = Math.floor(Math.random() * ALL_RANDOM.length);
    if (ALL_RANDOM.length > 1 && next === rndIdx) next = (next + 1) % ALL_RANDOM.length;
    rndIdx = next;
    rndChoice = undefined;
    rndHint = false;
    rndIndo = false;
    resetTimer();
    renderInterviewPage();
  };
  window.pickRandomOpt = function (oi) {
    if (rndChoice !== undefined) return;
    rndChoice = oi;
    rndStats.done++;
    if (oi === ALL_RANDOM[rndIdx].item.ans) rndStats.ok++;
    renderInterviewPage();
  };
  window.toggleRndHint = function () { rndHint = !rndHint; renderInterviewPage(); };
  window.toggleRndIndo = function () { rndIndo = !rndIndo; renderInterviewPage(); };

  // Full 5-round per-article interview handlers
  window.selectIvArt = function (k) {
    ivArt = k;
    ivRound = 0;
    ivAnswers = {};
    ivIndo = false;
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
  window.toggleIvIndo = function () { ivIndo = !ivIndo; renderInterviewPage(); };

  window.answerInterview = function (oi) {
    if (ivAnswers[ivRound] !== undefined) return;
    ivAnswers[ivRound] = oi;
    const rounds = D.interviews[ivArt];
    if (Object.keys(ivAnswers).length === rounds.length) {
      let score = 0;
      rounds.forEach((r, idx) => { if (ivAnswers[idx] === r.ans) score++; });
      state.iv[ivArt] = { score, total: rounds.length, completed: score >= 4 };
      saveState(state);
      renderHeaderFooter();
    }
    renderInterviewPage();
  };
  window.setIvRound = function (r) { ivRound = r; ivIndo = false; renderInterviewPage(); };
  window.restartIv = function () { ivRound = 0; ivAnswers = {}; ivIndo = false; renderInterviewPage(); };
  window.setMasterFilter = function (f) { masterFilter = f; renderMasterQuiz(); };

  function renderRandomMode(stage) {
    const pick = ALL_RANDOM[rndIdx];
    const cur = pick.item;
    const art = D.articles[pick.artKey];

    const optsHtml = cur.opts.map((opt, oi) => {
      let cls = "opt-btn";
      let mark = "";
      if (rndChoice !== undefined) {
        if (oi === cur.ans) { cls += " right"; mark = " ✓"; }
        else if (oi === rndChoice) { cls += " wrong"; mark = " ✕"; }
        else { cls += " dim"; }
      }
      return `<button class="${cls}" ${rndChoice !== undefined ? "disabled" : ""} onclick="pickRandomOpt(${oi})"><strong>${LETTERS[oi]}.</strong> ${esc(opt)}${mark}</button>`;
    }).join("");

    let fbHtml = "";
    if (rndChoice !== undefined) {
      const ok = rndChoice === cur.ans;
      const wrongWhy = !ok && cur.expWrong[rndChoice]
        ? `<div class="fb-detail"><strong>Why ${LETTERS[rndChoice]} is wrong:</strong> ${esc(cur.expWrong[rndChoice])}</div>`
        : "";
      fbHtml = `
        <div class="fb-box ${ok ? "ok" : "bad"}">
          <div><strong>👨‍🏫 Mr. Harris:</strong> "${esc(ok ? cur.praise : cur.scold)}"</div>
          ${wrongWhy}
          <div class="fb-detail"><strong>Key Explanation (${LETTERS[cur.ans]}):</strong> ${esc(cur.expRight)}</div>
          ${rndIndo ? `<div class="fb-detail" style="font-size:12px;background:#fff;padding:5px 8px;border-radius:6px;margin-top:6px;"><b>Indo:</b> ${esc(cur.indoTip)}</div>` : ""}
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="nextRandomTopic()">🎲 Next Random Question →</button>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.interviews['${pick.artKey}'][${pick.rIndex}].opts[${cur.ans}])">🔊 Listen Model</button>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="toggleRndIndo()">${rndIndo ? "Hide Indo" : "🇮🇩 Indo Clue"}</button>
            <a class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" href="${D.nav.find(n => n.id === pick.artKey).href}">📄 See Paper Visuals</a>
          </div>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>🎲 Random Topic Roulette (Score: ${rndStats.ok}/${rndStats.done})</span>
          <button class="btn btn-primary" onclick="nextRandomTopic()">🎲 Draw New Random Topic</button>
        </div>

        <div class="grid-2" style="margin-bottom:12px;">
          <div class="box" style="border-left:5px solid ${pick.color};background:#f8fafc;">
            <span class="pill" style="background:${pick.color};">Drawn: Article ${pick.artNum} • ${esc(cur.stage)}</span>
            <div style="font-weight:800;font-size:15px;margin-top:6px;">${esc(art.shortHook)}</div>
            <textarea class="prep-pad" rows="2" placeholder="Practice outlining your spoken explanation (A-R-E-C)..."></textarea>
            <button class="btn" style="margin-top:6px;min-height:34px;padding:4px 10px;font-size:12px;" onclick="toggleRndHint()">${rndHint ? "🙈 Hide Cue" : "💡 Need Keywords?"}</button>
            ${rndHint ? `<div style="margin-top:6px;font-size:12.5px;background:#fff;padding:7px;border-radius:7px;border:1px solid var(--border);">${art.explainBlueprint.map(b => `<b>${esc(b.cue)}:</b> ${esc(b.say)}`).join("<br>")}</div>` : ""}
          </div>

          <div class="box" style="text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <div class="box-label">Optional 4-Min Exam Clock</div>
            <div id="timer-face" class="timer-face" style="color:${timer.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtTime(timer.sec)}</div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-primary" onclick="toggleTimer()">${timer.running ? "⏸ Pause" : "▶ Start 4:00"}</button>
              <button class="btn" onclick="resetIvTimer()">↺ Reset</button>
            </div>
          </div>
        </div>

        <div class="examiner-bubble">
          <div class="avatar">MH</div>
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;font-weight:800;color:#fbbf24;text-transform:uppercase;">Mr. Harris • Random Topic (${esc(cur.stage)})</span>
              <button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.interviews['${pick.artKey}'][${pick.rIndex}].prompt)">🔊 Read Aloud</button>
            </div>
            <div style="font-size:15.5px;font-weight:700;margin-top:4px;line-height:1.4;">"${esc(cur.prompt)}"</div>
          </div>
        </div>

        <div style="font-size:13px;font-weight:700;color:var(--muted);margin-bottom:7px;">Choose the best English explanation:</div>
        <div class="opts-grid">${optsHtml}</div>
        ${fbHtml}
      </div>
    `;
  }

  function renderMasterQuiz() {
    const mount = document.getElementById("iv-stage");
    if (!mount) return;
    const cats = [
      ["all", "All (48)"],
      ["meth", "Methods (8)"],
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
          <span>📝 Master Question Bank (48 MCQs)</span>
          <span style="font-family:monospace;font-weight:800;color:var(--primary);">Score: ${st.correct}/${st.total}</span>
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
        <div class="hero-kicker">Final Drill • UCP2 Oral Exam Simulator</div>
        <h1>👨‍🏫 Mr. Harris Examiner &amp; Random Topic Roulette</h1>
        <div class="hero-meta">Practice random topics just like tomorrow morning—focus on clear spoken explanations, never memorized translation.</div>
      </div>

      <div class="seg-tabs">
        <button class="seg-btn ${ivMode === "random" ? "active" : ""}" onclick="setIvMode('random')">🎲 Random Topic</button>
        <button class="seg-btn ${ivMode === "interview" ? "active" : ""}" onclick="setIvMode('interview')">🎙️ Full 5-Round/Art</button>
        <button class="seg-btn ${ivMode === "master" ? "active" : ""}" onclick="setIvMode('master')">📝 All 48 MCQs</button>
      </div>

      <div id="iv-stage"></div>
    `;

    const stage = document.getElementById("iv-stage");
    if (ivMode === "random") {
      renderRandomMode(stage);
      return;
    }
    if (ivMode === "master") {
      renderMasterQuiz();
      return;
    }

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
        ? `<div class="fb-detail"><strong>Why ${LETTERS[chosen]} is wrong:</strong> ${esc(cur.expWrong[chosen])}</div>`
        : "";
      reactionHtml = `
        <div class="fb-box ${ok ? "ok" : "bad"}">
          <div><strong>👨‍🏫 Mr. Harris:</strong> "${esc(ok ? cur.praise : cur.scold)}"</div>
          ${wrongWhy}
          <div class="fb-detail"><strong>Explanation (${LETTERS[cur.ans]}):</strong> ${esc(cur.expRight)}</div>
          ${ivIndo ? `<div class="fb-detail" style="font-size:12px;background:#fff;padding:5px 8px;border-radius:6px;margin-top:6px;"><b>Indo:</b> ${esc(cur.indoTip)}</div>` : ""}
          <div class="rubric-row">
            <span class="rubric-chip">Content: ${ok ? "Accurate ✓" : "Missed ✕"}</span>
            <span class="rubric-chip">Clarity: ${ok ? "Clear ✓" : "Confused ✕"}</span>
            <span class="rubric-chip">Vocabulary: ${ok ? "Strong ✓" : "Review Terms"}</span>
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${ivRound < rounds.length - 1 ? `<button class="btn btn-primary" onclick="setIvRound(${ivRound + 1})">Next Round #${ivRound + 2} →</button>` : ""}
            <button class="btn" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].opts[${cur.ans}])">🔊 Listen Answer</button>
            <button class="btn" onclick="toggleIvIndo()">${ivIndo ? "Hide Indo" : "🇮🇩 Indo Clue"}</button>
          </div>
        </div>
      `;
    }

    const summaryCard = allFinished ? `
      <div class="card" style="border:2px solid ${rightCount >= 4 ? "var(--ok)" : "var(--bad)"};background:${rightCount >= 4 ? "#f0fdf4" : "#fef2f2"};">
        <div class="card-title">
          <span>🏁 Article ${a.num} Result: ${rightCount} / ${rounds.length}</span>
          <span>${rightCount >= 4 ? "✅ EXAM READY!" : "⚠️ REVIEW & RETRY"}</span>
        </div>
        <p style="margin:0 0 10px;font-size:13.5px;">
          ${rightCount >= 4
            ? `Solid job! You explained Article ${a.num}'s topic, method, proof, flaws, and Fact vs. Opinion clearly.`
            : `Score is ${rightCount}/5. Review Article ${a.num}'s paper visuals and key numbers, then retry.`}
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Draw Another Scroll</button>
          <button class="btn" onclick="restartIv()">🔄 Retry Art ${a.num}</button>
          <a class="btn" href="${D.nav.find(n => n.id === ivArt).href}">📄 Paper Visuals</a>
        </div>
      </div>
    ` : "";

    stage.innerHTML = `
      <div class="card">
        <div class="card-title">
          <span>1️⃣ Draw Scroll &amp; 4-Minute Timer</span>
          <button class="btn btn-primary" onclick="drawRandomScroll()">🎲 Draw Random Scroll</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${artBtns}</div>

        <div class="grid-2">
          <div class="box box-accent">
            <div class="box-label">Selected: Article ${a.num}</div>
            <div style="font-weight:800;font-size:15px;">${esc(a.shortHook)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">${esc(a.title)}</div>
            <textarea class="prep-pad" rows="2" placeholder="4-minute speaking notes (A-R-E-C)..."></textarea>
            <button class="btn" style="margin-top:6px;font-size:12px;" onclick="toggleHint()">${showHint ? "🙈 Hide Cue" : "💡 Keyword Cues"}</button>
            ${showHint ? `<div style="margin-top:6px;font-size:12.5px;background:#fff;padding:8px;border-radius:7px;border:1px solid var(--border);">${a.explainBlueprint.map(b => `<b>${esc(b.cue)}:</b> ${esc(b.say)}`).join("<br>")}</div>` : ""}
          </div>

          <div class="box" style="text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <div class="box-label">4-Minute Exam Clock</div>
            <div id="timer-face" class="timer-face" style="color:${timer.sec === 0 ? "var(--bad)" : "var(--accent)"};">${fmtTime(timer.sec)}</div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-primary" onclick="toggleTimer()">${timer.running ? "⏸ Pause" : "▶ Start"}</button>
              <button class="btn" onclick="resetIvTimer()">↺ Reset</button>
            </div>
          </div>
        </div>
      </div>

      ${summaryCard}

      <div class="card">
        <div class="card-title">
          <span>2️⃣ Examiner Interview (${rightCount}/${answeredCount})</span>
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
              <button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.25);min-height:34px;padding:4px 10px;font-size:12px;" onclick="ucpSpeak(UCP_DATA.interviews['${ivArt}'][${ivRound}].prompt)">🔊 Read</button>
            </div>
            <div style="font-size:15.5px;font-weight:700;margin-top:4px;line-height:1.4;">"${esc(cur.prompt)}"</div>
          </div>
        </div>

        <div style="font-size:13px;font-weight:700;color:var(--muted);margin-bottom:7px;">Choose the best English response:</div>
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
