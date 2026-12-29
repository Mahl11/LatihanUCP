(function () {
  const STORAGE_KEY = "ucp3_mp_v1";
  const M = window.MP_UCP3_DATA;
  const PAGE = document.body.dataset.page || "mp-home";
  const LETTERS = ["A", "B", "C", "D"];

  // Balance A/B/C/D options cleanly while preserving wrong[] explanations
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
  balancePool(M.basicQuizzes, 0);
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
    let basicOk = 0;
    M.basicQuizzes.forEach((q, idx) => {
      if (state.quiz[`basic:${idx}`] === q.ans) basicOk++;
    });
    let caseQTot = 0, caseQOk = 0;
    M.cases.forEach(cs => {
      cs.quizzes.forEach((q, idx) => {
        caseQTot++;
        if (state.quiz[`${cs.id}:${idx}`] === q.ans) caseQOk++;
      });
    });
    const qTot = M.basicQuizzes.length + caseQTot;
    const qOk = basicOk + caseQOk;
    const intOk = M.interviews.filter((_, i) => state.intDone[i] === "ok").length;
    return { checkTot, checkDone, basicTot: M.basicQuizzes.length, basicOk, caseQTot, caseQOk, qTot, qOk, intTot: M.interviews.length, intOk };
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

  window.mpOpenZoom = function (src, title) {
    let lb = document.getElementById("mp-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "mp-lightbox";
      lb.className = "lightbox";
      document.body.appendChild(lb);
    }
    lb.style.display = "flex";
    lb.innerHTML = `
      <div class="lightbox-bar">
        <strong style="font-size:13px;">${esc(title)} (Scroll / cubit untuk zoom)</strong>
        <button class="btn" style="min-height:34px;padding:4px 12px;" onclick="mpCloseZoom()">✕ Tutup</button>
      </div>
      <div class="lightbox-scroll" onclick="if(event.target===this) mpCloseZoom()">
        <img src="${src}" alt="${esc(title)}" />
      </div>
    `;
  };
  window.mpCloseZoom = function () {
    const lb = document.getElementById("mp-lightbox");
    if (lb) lb.style.display = "none";
  };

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

  function buildVscBlock(codeObj) {
    if (!codeObj || !codeObj.lines) return "";
    const start = codeObj.start || 1;
    const hlSet = new Set(codeObj.hl || []);
    const linesHtml = codeObj.lines.map((ln, i) => {
      const num = i + 1;
      const isHl = hlSet.has(num);
      return `<div class="mp-vsc-line ${isHl ? "hl" : ""}"><span class="mp-vsc-ln">${start + i}</span><span>${esc(ln)}</span></div>`;
    }).join("");
    return `
      <div class="mp-vsc-box">
        <div class="mp-vsc-bar">
          <span>VS Code • ${esc(codeObj.file || "app.py")}</span>
          <span>${hlSet.size ? "★ Baris Disorot Kuning" : "Kode Real"}</span>
        </div>
        <div class="mp-vsc-lines">${linesHtml}</div>
      </div>
    `;
  }

  function buildMcqHtml(cid, idx, item, prefixTag, rerenderFn) {
    const key = `${cid}:${idx}`;
    const chosen = state.quiz[key];
    const done = chosen !== undefined;
    const ok = done && chosen === item.ans;

    const mediaHtml = item.img
      ? `
        <div class="q-visual-wrap">
          <div class="q-visual-bar">
            <span>📷 Screenshot Asli VS Code / Browser (Klik gambar untuk zoom)</span>
            <button type="button" class="btn" style="min-height:28px;padding:2px 8px;font-size:11px;" onclick="mpOpenZoom('${item.img}','${esc(prefixTag)} • Soal ${idx + 1}')">🔍 Perbesar</button>
          </div>
          <img class="q-visual-img" src="${item.img}" alt="Screenshot kode VS Code" onclick="mpOpenZoom('${item.img}','${esc(prefixTag)} • Soal ${idx + 1}')" />
        </div>
      `
      : "";

    const codeHtml = item.code ? buildVscBlock(item.code) : "";

    const opts = item.opts.map((o, oi) => {
      let cls = "opt-btn", mark = "";
      if (done) {
        if (oi === item.ans) { cls += " right"; mark = " ✓"; }
        else if (oi === chosen) { cls += " wrong"; mark = " ✕"; }
        else cls += " dim";
      }
      return `<button class="${cls}" ${done ? "disabled" : ""} onclick="${rerenderFn}('${cid}',${idx},${oi})"><strong>${LETTERS[oi]}.</strong> ${esc(o)}${mark}</button>`;
    }).join("");

    let fb = "";
    if (done) {
      const wWhy = (!ok && item.wrong && item.wrong[chosen])
        ? `<div class="fb-detail"><b>Kenapa ${LETTERS[chosen]} salah:</b> ${esc(item.wrong[chosen])}</div>` : "";
      fb = `
        <div class="fb-box ${ok ? "ok" : "bad"}">
          <div><b>${ok ? "✓ BENAR!" : `✕ SALAH (Jawaban: ${LETTERS[item.ans]})`}</b></div>
          ${wWhy}
          <div class="fb-detail"><b>Penjelasan:</b> ${esc(item.right)}</div>
        </div>
      `;
    }

    const stagePill = item.stage ? `<span style="font-size:11.5px;font-weight:700;color:var(--muted);">${esc(item.stage)}</span>` : "";

    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="pill" style="background:${ok ? "#16a34a" : done ? "#dc2626" : "var(--accent)"};">${prefixTag} • Soal ${idx + 1}</span>
          ${stagePill}
        </div>
        ${mediaHtml}
        ${codeHtml}
        <div class="q-text">${esc(item.q)}</div>
        <div class="opts-grid">${opts}</div>
        ${fb}
      </div>
    `;
  }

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
          <a class="btn" style="background:#f59e0b;border-color:#f59e0b;color:#0f172a;" href="multiplatform-visual.html">🎨 Visual</a>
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
    if (!confirm("Reset semua checklist, 95 quiz, dan status interview UCP 3?")) return;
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
            <p class="tile-hint">${cs.source} • Target ${cs.targetMin} mnt</p>
          </div>
          <div class="tile-cta"><span>Tahapan + 10 Quiz Kode</span><span>→</span></div>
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
        <h1>🚀 Program Kebut Semalam (Malam 21:45 + Pagi Besok)</h1>
        <div class="hero-meta">Alur realistis anti-begadang: Refresh Analogi + Visual Kode VS Code → Coding Nyata → ${st.qTot} Quiz → ${M.interviews.length} Simulator Interview.</div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>⚠️ Rules Wajib UCP 3 Besok</span>
          <span class="pill" style="background:#dc2626;">Pagi 09:10 • Siang 13:30 • 90 Menit</span>
        </div>
        <div class="grid-2">
          <div class="box box-warn">
            <div class="box-label" style="color:#b45309;">Batas Cheatsheet (Rule 4 — Kritis!)</div>
            <p style="margin:2px 0 0;font-size:13.5px;">
              • <b>Jika PRINT:</b> maksimal <b>1 LEMBAR BOLAK-BALIK</b> (2 halaman saja — file <code>Cheatsheet UCP 3 Siap Print.pdf</code> sudah pas 2 halaman!).<br>
              • <b>Jika TULIS TANGAN Folio:</b> maksimal 2 lembar bolak-balik.<br>
              • Di meja HANYA ada <b>Laptop + Cheatsheet</b>. Lebih dari batas diambil pengawas!
            </p>
          </div>
          <div class="box box-accent">
            <div class="box-label">HP &amp; Sesi Interview (Rule 3 &amp; 5)</div>
            <p style="margin:2px 0 0;font-size:13.5px;">
              • <b>Semua HP</b> dikumpulkan ke meja dosen/depan sebelum ujian dimulai.<br>
              • <b>Ada Sesi Interview:</b> demo CRUD + jelaskan fungsi kode (<code>row_factory</code>, <code>commit()</code>, <code>GET/POST</code>, <code>redirect(url_for())</code>, aturan <code>if-elif</code>).
            </p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📅 Progress Kebut Semalam (${st.checkDone}/${st.checkTot} • ${pct}%)</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn" style="border-color:#c2410c;color:#c2410c;" href="multiplatform-visual.html">🎨 Visual &amp; Refresh (${st.basicOk}/${st.basicTot})</a>
            <a class="btn btn-primary" href="multiplatform-kasus.html">💻 8 Kasus + Quiz (${st.caseQOk}/${st.caseQTot})</a>
            <a class="btn" href="multiplatform-interview.html">🎤 Interview (${st.intOk}/${st.intTot})</a>
            <button class="btn" onclick="mpResetAll()">↺ Reset</button>
          </div>
        </div>
        <div class="mp-bar-track"><div class="mp-bar-fill" style="width:${pct}%"></div></div>
        ${roadHtml}
      </div>

      <div class="section-kicker">Peta ${M.cases.length} Studi Kasus (Sinkron dengan Folder Latihan VS Code)</div>
      <div class="tile-grid">${tiles}</div>
    `;
  }

  // ==================== 2. VISUALISASI & REFRESH KONSEP DASAR ====================
  let visTab = "refresh"; // 'refresh' | 'flow' | 'quiz'
  let flowStepIdx = 0;

  window.mpSetVisTab = function (t) { visTab = t; renderVisualPage(); };
  window.mpSetFlowStep = function (i) { flowStepIdx = i; renderVisualPage(); };
  window.mpPickBasicQuiz = function (cid, idx, oi) {
    const key = `${cid}:${idx}`;
    if (state.quiz[key] !== undefined) return;
    state.quiz[key] = oi;
    saveState(state);
    renderHeaderFooter();
    renderVisualPage();
  };
  window.mpResetBasicQuiz = function () {
    M.basicQuizzes.forEach((_, i) => { delete state.quiz[`basic:${i}`]; });
    saveState(state);
    renderHeaderFooter();
    renderVisualPage();
  };

  function renderVisualPage() {
    const app = document.getElementById("page-mount");
    const st = statsAll();
    let body = "";

    if (visTab === "refresh") {
      body = `
        <div class="grid-2">
          ${M.refreshCards.map(rc => `
            <div class="box" style="border-top:5px solid ${rc.color};background:#ffffff;">
              <span class="pill" style="background:${rc.color};margin-bottom:6px;">${rc.tag}</span>
              <h3 style="margin:4px 0 6px;font-size:16px;">${rc.title}</h3>
              <p style="margin:0 0 8px;font-size:13.5px;color:#334155;">${rc.summary}</p>
              ${rc.analogy ? `<div class="box-kid" style="margin:0 0 9px;padding:8px 11px;font-size:13px;"><b>💡 Analogi Gampang:</b> ${esc(rc.analogy)}</div>` : ""}
              <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;">
                ${rc.points.map(p => `<li style="margin-bottom:4px;">${esc(p)}</li>`).join("")}
              </ul>
              ${buildVscBlock({ file: rc.codeFile, start: 1, hl: rc.codeHl, lines: rc.code })}
            </div>
          `).join("")}
        </div>
      `;
    } else if (visTab === "flow") {
      const f = M.visualFlow[flowStepIdx] || M.visualFlow[0];
      body = `
        <div class="card">
          <div class="card-title"><span>🔄 Klik 5 Tahap Alur Kerja Nyata Flask + SQLite + Jinja2</span></div>
          <div class="mp-flow-row">
            ${M.visualFlow.map((fl, i) => `
              <button class="mp-flow-btn ${i === flowStepIdx ? "active" : ""}" onclick="mpSetFlowStep(${i})">
                <div class="mp-flow-num">${fl.step}</div>
                <div style="font-weight:800;font-size:13px;color:#0f172a;">${fl.title}</div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${fl.who}</div>
              </button>
            `).join("")}
          </div>
          <div class="box box-accent" style="margin-bottom:10px;">
            <div class="box-label">${f.step}: ${f.title} (${f.who})</div>
            <p style="margin:4px 0 0;font-size:14px;">${esc(f.desc)}</p>
          </div>
          ${buildVscBlock({ file: "Alur Kode Aktif", start: 1, hl: f.codeHl, lines: f.code })}
          <div class="say-box">
            <div class="box-label">Inti &amp; Analogi</div>
            <div style="font-size:13.5px;">${esc(f.explain)}</div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span>📷 Galeri Screenshot Asli VS Code &amp; Browser Kamu (Klik untuk Zoom)</span></div>
          <div class="grid-2">
            ${M.visualGallery.map(vg => `
              <div class="box">
                <strong style="font-size:13.5px;display:block;margin-bottom:6px;">${esc(vg.title)}</strong>
                <img class="q-visual-img" style="max-height:240px;margin-bottom:8px;" src="${vg.img}" alt="${esc(vg.title)}" onclick="mpOpenZoom('${vg.img}','${esc(vg.title)}')" />
                <div style="font-size:12.5px;color:var(--muted);">${esc(vg.caption)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="card">
          <div class="card-title">
            <span>🧩 15 Soal Refresh Konsep Dasar + Screenshot VS Code (${st.basicOk}/${st.basicTot} Benar)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetBasicQuiz()">↺ Reset Quiz Dasar</button>
          </div>
          ${M.basicQuizzes.map((q, idx) => buildMcqHtml("basic", idx, q, "Dasar", "mpPickBasicQuiz")).join("")}
        </div>
      `;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Refresh Ringkas &amp; Analogi (UCP 1 &rarr; UCP 2 &rarr; UCP 3)</div>
        <h1>🎨 Pahami Konsep Pakai Analogi + Foto VS Code (${st.basicOk}/${st.basicTot})</h1>
        <div class="hero-meta">Penjelasan langsung ke inti tanpa basa-basi: Python si Satpam, SQLite = Harddisk vs RAM, Flask = Pelayan Resto, Jinja2 = Cetakan HTML.</div>
      </div>

      <div class="seg-tabs">
        <button class="seg-btn ${visTab === "refresh" ? "active" : ""}" onclick="mpSetVisTab('refresh')">📖 Refresh Materi UCP 1-3</button>
        <button class="seg-btn ${visTab === "flow" ? "active" : ""}" onclick="mpSetVisTab('flow')">🔄 Visual Alur &amp; Foto VS Code</button>
        <button class="seg-btn ${visTab === "quiz" ? "active" : ""}" onclick="mpSetVisTab('quiz')">🧩 Quiz Dasar (${st.basicOk}/${st.basicTot})</button>
      </div>

      ${body}
    `;
  }

  // ==================== 3. 8 STUDI KASUS & 80+15 QUIZ ====================
  let curCaseId = new URLSearchParams(window.location.search).get("case") || "klinik";
  if (curCaseId !== "mix" && !M.cases.some(c => c.id === curCaseId)) curCaseId = "klinik";
  let caseTab = "soal"; // 'soal' | 'tahapan' | 'quiz' | 'kunci'

  let clock = { sec: 5400, running: false, timer: null };
  function fmtClock(s) {
    const m = Math.floor(s / 60), r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  window.mpToggleClock = function () {
    if (clock.running) { clearInterval(clock.timer); clock.running = false; }
    else {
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
    clearInterval(clock.timer); clock.running = false; clock.sec = (mins || 90) * 60;
    renderKasusPage();
  };
  window.mpSelectCase = function (id) { curCaseId = id; renderKasusPage(); };
  window.mpSetCaseTab = function (t) { caseTab = t; renderKasusPage(); };
  window.mpPickQuiz = function (cid, idx, oi) {
    const key = `${cid}:${idx}`;
    if (state.quiz[key] !== undefined) return;
    state.quiz[key] = oi;
    saveState(state);
    renderHeaderFooter();
    renderKasusPage();
  };
  window.mpResetCaseQuiz = function (cid) {
    if (cid === "mix") state.quiz = {};
    else {
      const cs = M.cases.find(c => c.id === cid);
      if (cs) cs.quizzes.forEach((_, i) => { delete state.quiz[`${cid}:${i}`]; });
    }
    saveState(state);
    renderHeaderFooter();
    renderKasusPage();
  };

  function renderKasusPage() {
    const app = document.getElementById("page-mount");
    const st = statsAll();

    const pillsHtml = M.cases.map((cs, num) => {
      const qs = caseQuizStats(cs);
      const act = curCaseId === cs.id;
      return `<button class="btn ${act ? "btn-primary" : ""}" style="min-height:36px;padding:5px 10px;font-size:12px;" onclick="mpSelectCase('${cs.id}')">#${num + 1} ${cs.title.split(" ")[0]} (${qs.ok}/${qs.total})</button>`;
    }).join("") + `<button class="btn ${curCaseId === "mix" ? "btn-primary" : ""}" style="min-height:36px;padding:5px 11px;font-size:12px;border-color:#f59e0b;" onclick="mpSelectCase('mix')">🎲 Semua Quiz (${st.qOk}/${st.qTot})</button>`;

    let mainBlock = "";
    if (curCaseId === "mix") {
      const cards = [];
      M.basicQuizzes.forEach((q, idx) => cards.push(buildMcqHtml("basic", idx, q, "Dasar", "mpPickQuiz")));
      M.cases.forEach((cs, n) => {
        cs.quizzes.forEach((q, idx) => cards.push(buildMcqHtml(cs.id, idx, q, `Kasus #${n + 1}`, "mpPickQuiz")));
      });
      mainBlock = `
        <div class="card">
          <div class="card-title">
            <span>🎲 Bank Lengkap ${st.qTot} Soal (15 Konsep Dasar + 80 Soal Kode Real Kasus • ${st.qOk}/${st.qTot} Benar)</span>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetCaseQuiz('mix')">↺ Reset Semua Quiz</button>
          </div>
          ${cards.join("")}
        </div>
      `;
    } else {
      const csIdx = M.cases.findIndex(c => c.id === curCaseId);
      const cs = M.cases[csIdx >= 0 ? csIdx : 0];
      const qs = caseQuizStats(cs);
      let tabContent = "";

      if (caseTab === "soal") {
        tabContent = `
          <div class="box box-accent" style="margin-bottom:10px;">
            <div class="box-label">Skenario Soal • Folder Latihan: ${esc(cs.folderHint)}</div>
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
      } else if (caseTab === "tahapan") {
        tabContent = `
          <div class="box box-warn" style="margin-bottom:10px;">
            <b>Panduan Eksekusi Bertahap (${cs.targetMin} Menit):</b> Ikuti 5 tahap urut di bawah ini saat mengetik di VS Code agar tidak bingung harus mulai dari mana.
          </div>
          ${(cs.steps || []).map((stp, i) => `
            <div class="step-item">
              <div class="step-num">${i + 1}</div>
              <div style="font-size:14px;">${esc(stp)}</div>
            </div>
          `).join("")}
          <div style="margin-top:10px;">
            <button class="btn btn-primary" onclick="mpSetCaseTab('quiz')">Lanjut Tes 10 Soal Quiz Kasus Ini →</button>
          </div>
        `;
      } else if (caseTab === "quiz") {
        tabContent = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13.5px;">Skor Kasus #${csIdx + 1}: ${qs.ok}/${qs.total} (Setiap soal memakai potongan kode real / screenshot VS Code!)</strong>
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpResetCaseQuiz('${cs.id}')">↺ Reset Kasus Ini</button>
          </div>
          ${cs.quizzes.map((q, idx) => buildMcqHtml(cs.id, idx, q, `Kasus #${csIdx + 1}`, "mpPickQuiz")).join("")}
        `;
      } else {
        tabContent = `
          <div class="box box-warn" style="margin-bottom:10px;">
            <b>Aturan Emas Latihan:</b> Usahakan ketik sendiri dulu sesuai 5 Tahapan sebelum mencocokkan dengan kunci di bawah!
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
            <span>#${csIdx + 1}. ${cs.title} <span class="pill" style="background:${cs.color};margin-left:6px;">${cs.badge}</span></span>
            <span style="font-size:12px;color:var(--muted);">Target ketik solo: ~${cs.targetMin} menit</span>
          </div>
          <div class="seg-tabs" style="grid-template-columns:repeat(4,1fr);">
            <button class="seg-btn ${caseTab === "soal" ? "active" : ""}" onclick="mpSetCaseTab('soal')">📋 Soal &amp; Skema</button>
            <button class="seg-btn ${caseTab === "tahapan" ? "active" : ""}" onclick="mpSetCaseTab('tahapan')">🪜 5 Tahapan</button>
            <button class="seg-btn ${caseTab === "quiz" ? "active" : ""}" onclick="mpSetCaseTab('quiz')">🧩 10 Quiz (${qs.ok}/${qs.total})</button>
            <button class="seg-btn ${caseTab === "kunci" ? "active" : ""}" onclick="mpSetCaseTab('kunci')">💻 Kunci Kode</button>
          </div>
          ${tabContent}
        </div>
      `;
    }

    app.innerHTML = `
      <div class="hero-banner">
        <div class="hero-kicker">Workbench Praktik • Dari 15 Folder Latihan &amp; Modul Praktikum</div>
        <h1>💻 ${M.cases.length} Studi Kasus + ${st.qTot} Quiz Kode Real</h1>
        <div class="hero-meta">Baca Soal &rarr; Ikuti 5 Tahapan Pengerjaan di VS Code &rarr; Uji 10 Quiz per Kasus &rarr; Cek Kunci Kode.</div>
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

  // ==================== 4. SIMULATOR SESI INTERVIEW ====================
  let intFilter = "Semua";
  let intList = M.interviews.map((_, i) => i);
  let intPos = 0, intReveal = false, intShowAll = false;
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
  window.mpIntReveal = function () { intReveal = !intReveal; renderInterviewPage(); };
  window.mpIntMark = function (idx, status) {
    state.intDone[idx] = status;
    saveState(state);
    renderHeaderFooter();
    renderInterviewPage();
  };
  window.mpIntToggleAll = function () { intShowAll = !intShowAll; renderInterviewPage(); };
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
  window.mpIntTimerReset = function () { clearInterval(intTimer); intRun = false; intSec = 60; renderInterviewPage(); };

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
            <button class="btn" style="min-height:34px;padding:4px 10px;font-size:12px;" onclick="mpIntToggleAll()">${intShowAll ? "Mode 1-per-1" : `Lihat Semua (${M.interviews.length})`}</button>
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
    else if (PAGE === "mp-visual") renderVisualPage();
    else if (PAGE === "mp-kasus") renderKasusPage();
    else if (PAGE === "mp-interview") renderInterviewPage();
  }

  renderPage();
})();
