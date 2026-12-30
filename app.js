(() => {
  const DATA = window.APP_DATA;
  const STORAGE_KEY = "dum10122_app_state_v1";

  const defaultState = {
    theme: "light",
    activeTab: "weeks",
    selectedWeek: 1,
    unitFilter: "all",
    searchQuery: "",
    completedWeeks: [],
    checkedPreDistrib: [],
    completedActions: []
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return { ...defaultState, ...(saved || {}) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Normalize math answers for forgiving comparison
  function normalizeAnswer(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/−/g, "-")
      .replace(/\s+/g, "")
      .replace(/°/g, "")
      .replace(/cm²|cm³|cm|m²|m|rad|%/g, "");
  }

  function init() {
    applyTheme();
    bindGlobalEvents();
    renderWeeksSidebar();
    renderWeekDetail();
    renderErrorReport();
    renderCourseOverview();
    switchTab(state.activeTab);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const isActive = panel.id === `panel-${tabId}`;
      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });
  }

  function bindGlobalEvents() {
    document.getElementById("btn-theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("week-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderWeeksSidebar();
    });

    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.unitFilter = chip.dataset.unit;
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderWeeksSidebar();
      });
    });


    document.getElementById("btn-copy-prompt").addEventListener("click", () => {
      const text = DATA.course.aiPromptTemplate;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          const btn = document.getElementById("btn-copy-prompt");
          btn.textContent = "Disalin ✓";
          setTimeout(() => { btn.textContent = "Salin Arahan AI"; }, 1800);
        });
      }
    });
  }

  // ==================== TAB 1: 15 WEEKS ====================
  function renderWeeksSidebar() {
    const listEl = document.getElementById("weeks-list");
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = DATA.weeks.filter((w) => {
      const matchesUnit = state.unitFilter === "all" || w.unit === state.unitFilter;
      const hay = `${w.week} ${w.title} ${w.subtopic} ${w.outcome} ${w.commonMistake}`.toLowerCase();
      const matchesSearch = !q || hay.includes(q);
      return matchesUnit && matchesSearch;
    });

    listEl.innerHTML = filtered
      .map((w) => {
        const isActive = w.week === state.selectedWeek;
        const isDone = state.completedWeeks.includes(w.week);
        return `
          <li>
            <button type="button" class="week-nav-btn ${isActive ? "active" : ""}" data-week="${w.week}">
              <div>
                <span class="week-nav-title">Minggu ${w.week}: ${w.title}</span>
                <span class="week-nav-sub">${w.unit} · Subtopik ${w.subtopic} · ${w.assessment}</span>
              </div>
              ${isDone ? `<span class="badge badge-done">Selesai ✓</span>` : `<span class="badge">${w.unit}</span>`}
            </button>
          </li>
        `;
      })
      .join("");

    if (filtered.length === 0) {
      listEl.innerHTML = `<li class="muted" style="padding: 0.75rem;">Tiada minggu sepadan dengan carian.</li>`;
    }

    listEl.querySelectorAll(".week-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedWeek = Number(btn.dataset.week);
        saveState();
        renderWeeksSidebar();
        renderWeekDetail();
      });
    });

    const doneCount = state.completedWeeks.length;
    document.getElementById("weeks-progress-text").textContent = `${doneCount} / 15 minggu selesai`;
    document.getElementById("weeks-progress-fill").style.width = `${Math.round((doneCount / 15) * 100)}%`;
  }

  function renderWeekDetail() {
    const w = DATA.weeks.find((item) => item.week === state.selectedWeek) || DATA.weeks[0];
    const container = document.getElementById("week-detail-container");
    const isDone = state.completedWeeks.includes(w.week);

    const practiceList = (items) =>
      items && items.length
        ? `<ol class="ordered-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`
        : `<p class="muted">Tiada item khusus bahagian ini.</p>`;

    container.innerHTML = `
      <div class="card">
        <div class="week-hero">
          <div>
            <span class="badge">${w.unit} · Subtopik ${w.subtopic}</span>
            <span class="badge badge-warning">${w.assessment}</span>
            <h2>Minggu ${w.week}: ${w.title}</h2>
            <p class="muted">Anggaran masa: 3 jam FTF · Pola: Pembukaan (10m) → Pengajaran (60–75m) → Exit Ticket (10m)</p>
          </div>
          <div class="week-actions">
            <button type="button" id="btn-toggle-week-done" class="btn ${isDone ? "btn-success" : "btn-secondary"}">
              ${isDone ? "✓ Minggu Selesai" : "Tandakan Selesai"}
            </button>
            <button type="button" id="btn-print-week" class="btn btn-primary">
              🖨️ Cetak Lembaran
            </button>
          </div>
        </div>

        <div class="callout">
          <strong>Hasil Pembelajaran:</strong> ${w.outcome}
        </div>

        <div class="callout callout-danger">
          <strong>Kesilapan Biasa Pelajar (Papar di Papan Putih):</strong> ${w.commonMistake}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Bahan yang Diperlukan</h3>
          <ul class="bullet-list">
            ${w.materials.map((m) => `<li>${m}</li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <h3>Aktiviti Kelas (Langkah demi Langkah)</h3>
          <ol class="ordered-list">
            ${w.activities.map((a) => `<li>${a}</li>`).join("")}
          </ol>
        </div>
      </div>

      ${renderBuiltInMaterialsHtml(w.week)}

      <div class="card">
        <h3>Soalan Latihan &amp; Aplikasi (Untuk Dicetak / Latihan Kelas)</h3>
        <div class="grid-2">
          <div>
            <h4>Bahagian A (Asas)</h4>
            ${practiceList(w.practice.A)}
            <h4>Bahagian B (Pertengahan)</h4>
            ${practiceList(w.practice.B)}
          </div>
          <div>
            <h4>Bahagian C (Pengukuhan)</h4>
            ${practiceList(w.practice.C)}
            ${w.practice.app && w.practice.app.length ? `<h4>Soalan Aplikasi</h4>${practiceList(w.practice.app)}` : ""}
          </div>
        </div>
        <p class="note-text"><strong>Kerja Rumah:</strong> ${w.homework}</p>
      </div>

      <div class="card">
        <h3>Exit Ticket Interaktif (Semakan Pantas Pelajar)</h3>
        <p class="muted" style="margin-bottom: 0.75rem;">Kriteria kejayaan: selesaikan 3/3 item baharu, terangkan langkah, dan semak jawapan dengan penggantian nilai.</p>
        ${w.exitTicket
          .map(
            (item, idx) => `
          <div class="drill-item" data-answer="${escapeAttr(item.answer)}">
            <div class="drill-q">${idx + 1}. ${item.q}</div>
            <div class="drill-controls">
              <input type="text" class="text-input drill-input" placeholder="Taip jawapan anda..." aria-label="Jawapan soalan ${idx + 1}">
              <button type="button" class="btn btn-sm btn-primary btn-check-drill">Semak</button>
              <button type="button" class="btn btn-sm btn-secondary btn-hint-drill">Petunjuk</button>
            </div>
            <div class="drill-hint" hidden>${item.hint}</div>
            <div class="drill-feedback" aria-live="polite"></div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("btn-toggle-week-done").addEventListener("click", () => {
      if (state.completedWeeks.includes(w.week)) {
        state.completedWeeks = state.completedWeeks.filter((id) => id !== w.week);
      } else {
        state.completedWeeks.push(w.week);
      }
      saveState();
      renderWeeksSidebar();
      renderWeekDetail();
    });

    document.getElementById("btn-print-week").addEventListener("click", () => {
      window.print();
    });

    bindDrillEvents(container);
    bindBuiltInMaterials(container, w.week);
  }

  function renderBuiltInMaterialsHtml(weekNum) {
    const mat = window.WEEK_MATERIALS && window.WEEK_MATERIALS[weekNum];
    if (!mat) return "";

    const quizHtml = mat.quiz
      ? `
      <div class="mat-section">
        <h4>Kuiz Kelas Interaktif (${mat.quiz.length} Soalan — Terbina)</h4>
        ${mat.quiz
          .map(
            (qItem, qIdx) => `
          <div class="quiz-box" data-correct="${qItem.correct}">
            <div class="drill-q">${qIdx + 1}. ${qItem.q}</div>
            <div class="quiz-options">
              ${qItem.options
                .map(
                  (opt, oIdx) =>
                    `<button type="button" class="quiz-opt-btn" data-opt="${oIdx}">${opt}</button>`
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>`
      : "";

    let widgetHtml = "";
    if (mat.interactiveWidget === "quadratic-plotter") {
      widgetHtml = `
      <div class="mat-section">
        <h4>2. Plotter Paksi-x Kuadratik Interaktif (Terbina)</h4>
        <div class="plotter-controls">
          <label for="quad-select">Pilih Persamaan:</label>
          <select id="quad-select" class="select-input">
            <option value="1,-5,6">x² − 5x + 6 = 0 (Punca: 2, 3)</option>
            <option value="2,-3,-2">2x² − 3x − 2 = 0 (Punca: −0.5, 2)</option>
            <option value="1,2,-4">x² + 2x − 4 = 0 (Punca: −3.24, 1.24)</option>
            <option value="1,3,-2">x² + 3x − 2 = 0 (Punca: −3.56, 0.56)</option>
          </select>
        </div>
        <div class="svg-wrap" id="quad-svg-wrap"></div>
      </div>`;
    } else if (mat.interactiveWidget === "trig-plotter") {
      widgetHtml = `
      <div class="mat-section">
        <h4>2. Plotter Graf Trigonometri Interaktif (0° ≤ θ ≤ 360°)</h4>
        <div class="plotter-controls">
          <label for="trig-select">Pilih Fungsi:</label>
          <select id="trig-select" class="select-input">
            <option value="1,1">y = sin θ (Amplitud 1, Tempoh 360°)</option>
            <option value="2,1">y = 2 sin θ (Amplitud 2, Tempoh 360°)</option>
            <option value="1,2">y = sin 2θ (Amplitud 1, Tempoh 180°)</option>
          </select>
        </div>
        <div class="svg-wrap" id="trig-svg-wrap"></div>
      </div>`;
    } else if (mat.interactiveWidget === "argand-plotter") {
      widgetHtml = `
      <div class="mat-section">
        <h4>Plotter Satah Argand Interaktif (Terbina)</h4>
        <div class="plotter-controls">
          <label>Nyata (a): <input type="number" id="argand-a" class="text-input" style="width:80px;" value="2" step="1"></label>
          <label>Khayalan (b): <input type="number" id="argand-b" class="text-input" style="width:80px;" value="3" step="1"></label>
          <button type="button" id="btn-argand-plot" class="btn btn-sm btn-primary">Plot Titik</button>
          <button type="button" class="btn btn-sm btn-secondary argand-preset" data-a="1" data-b="1">1 + i</button>
          <button type="button" class="btn btn-sm btn-secondary argand-preset" data-a="-5" data-b="-4">−5 − 4i</button>
          <button type="button" class="btn btn-sm btn-secondary argand-preset" data-a="3" data-b="4">3 + 4i</button>
        </div>
        <p class="note-text" id="argand-info" style="margin-bottom:0.5rem;"></p>
        <div class="svg-wrap" id="argand-svg-wrap"></div>
      </div>`;
    }

    return `
      <div class="card">
        <div class="card-header-row">
          <h3>📦 Bahan Pengajaran Sedia Guna: ${mat.title}</h3>
          <span class="badge badge-success">Terbina Dalam Aplikasi</span>
        </div>
        ${mat.printableHtml || ""}
        ${quizHtml}
        ${widgetHtml}
      </div>
    `;
  }

  function bindBuiltInMaterials(container, weekNum) {
    container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".quiz-box");
        const correctIdx = Number(box.dataset.correct);
        const chosenIdx = Number(btn.dataset.opt);
        box.querySelectorAll(".quiz-opt-btn").forEach((b) => {
          b.classList.remove("is-correct", "is-wrong");
        });
        if (chosenIdx === correctIdx) {
          btn.classList.add("is-correct");
        } else {
          btn.classList.add("is-wrong");
          box.querySelectorAll(".quiz-opt-btn")[correctIdx].classList.add("is-correct");
        }
      });
    });

    if (weekNum === 4) {
      const sel = document.getElementById("quad-select");
      const drawQuad = () => {
        const [a, b, c] = sel.value.split(",").map(Number);
        const w = 360, h = 220, cx = 180, cy = 120, sx = 30, sy = 12;
        let pts = [];
        for (let x = -5; x <= 5; x += 0.2) {
          const y = a * x * x + b * x + c;
          const px = cx + x * sx;
          const py = cy - y * sy;
          if (py >= 5 && py <= h - 5) pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        const disc = b * b - 4 * a * c;
        let rootsSvg = "";
        if (disc >= 0) {
          const r1 = (-b - Math.sqrt(disc)) / (2 * a);
          const r2 = (-b + Math.sqrt(disc)) / (2 * a);
          [r1, r2].forEach((r) => {
            const rx = cx + r * sx;
            rootsSvg += `<circle cx="${rx}" cy="${cy}" r="5" fill="var(--danger)"/><text x="${rx - 10}" y="${cy - 10}" font-size="11" fill="var(--danger)" font-weight="bold">${r.toFixed(2)}</text>`;
          });
        }
        document.getElementById("quad-svg-wrap").innerHTML = `
          <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
            <line x1="10" y1="${cy}" x2="${w - 10}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1"/>
            <line x1="${cx}" y1="10" x2="${cx}" y2="${h - 10}" stroke="var(--text-muted)" stroke-width="1"/>
            <polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${pts.join(" ")}"/>
            ${rootsSvg}
          </svg>`;
      };
      sel.addEventListener("change", drawQuad);
      drawQuad();
    }

    if (weekNum === 9) {
      const sel = document.getElementById("trig-select");
      const drawTrig = () => {
        const [amp, freq] = sel.value.split(",").map(Number);
        const w = 400, h = 200, cy = 100, sx = (w - 40) / 360, sy = 38;
        let pts = [];
        for (let deg = 0; deg <= 360; deg += 5) {
          const y = amp * Math.sin((freq * deg * Math.PI) / 180);
          pts.push(`${(20 + deg * sx).toFixed(1)},${(cy - y * sy).toFixed(1)}`);
        }
        document.getElementById("trig-svg-wrap").innerHTML = `
          <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
            <line x1="20" y1="${cy}" x2="${w - 20}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1"/>
            <line x1="20" y1="15" x2="20" y2="${h - 15}" stroke="var(--text-muted)" stroke-width="1"/>
            <text x="15" y="${cy + 14}" font-size="10" fill="currentColor">0°</text>
            <text x="${20 + 180 * sx - 10}" y="${cy + 14}" font-size="10" fill="currentColor">180°</text>
            <text x="${20 + 360 * sx - 15}" y="${cy + 14}" font-size="10" fill="currentColor">360°</text>
            <polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${pts.join(" ")}"/>
          </svg>`;
      };
      sel.addEventListener("change", drawTrig);
      drawTrig();
    }

    if (weekNum === 15) {
      const inA = document.getElementById("argand-a");
      const inB = document.getElementById("argand-b");
      const drawArgand = () => {
        const a = Number(inA.value) || 0;
        const b = Number(inB.value) || 0;
        const r = Math.sqrt(a * a + b * b);
        const theta = (Math.atan2(b, a) * 180) / Math.PI;
        const quad = a >= 0 && b >= 0 ? "Kuadran I" : a < 0 && b >= 0 ? "Kuadran II" : a < 0 && b < 0 ? "Kuadran III" : "Kuadran IV";
        document.getElementById("argand-info").innerHTML =
          `Titik: <strong>z = ${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i</strong> · <strong>${quad}</strong> · Modulus <em>r</em> = <strong>${r.toFixed(2)}</strong> · Sudut θ = <strong>${theta.toFixed(2)}°</strong>`;

        const w = 280, h = 240, cx = 140, cy = 120, scale = 18;
        const px = Math.max(15, Math.min(w - 15, cx + a * scale));
        const py = Math.max(15, Math.min(h - 15, cy - b * scale));
        document.getElementById("argand-svg-wrap").innerHTML = `
          <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
            <line x1="10" y1="${cy}" x2="${w - 10}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1"/>
            <line x1="${cx}" y1="10" x2="${cx}" y2="${h - 10}" stroke="var(--text-muted)" stroke-width="1"/>
            <text x="${w - 30}" y="${cy - 6}" font-size="11" fill="currentColor">Re</text>
            <text x="${cx + 6}" y="20" font-size="11" fill="currentColor">Im</text>
            <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--primary)" stroke-width="2"/>
            <circle cx="${px}" cy="${py}" r="5.5" fill="var(--danger)"/>
            <text x="${px + 7}" y="${py - 6}" font-size="11" font-weight="bold" fill="var(--danger)">(${a}, ${b})</text>
          </svg>`;
      };
      document.getElementById("btn-argand-plot").addEventListener("click", drawArgand);
      container.querySelectorAll(".argand-preset").forEach((btn) => {
        btn.addEventListener("click", () => {
          inA.value = btn.dataset.a;
          inB.value = btn.dataset.b;
          drawArgand();
        });
      });
      drawArgand();
    }
  }

  function bindDrillEvents(root) {
    root.querySelectorAll(".btn-check-drill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".drill-item");
        const input = item.querySelector(".drill-input");
        const feedback = item.querySelector(".drill-feedback");
        const expected = normalizeAnswer(item.dataset.answer);
        const actual = normalizeAnswer(input.value);

        if (!actual) {
          feedback.textContent = "Sila masukkan jawapan terlebih dahulu.";
          feedback.style.color = "var(--warning)";
          return;
        }

        if (actual === expected) {
          feedback.textContent = "✓ Betul! Bagus, teruskan dengan semakan langkah.";
          feedback.style.color = "var(--success)";
        } else {
          feedback.textContent = "✗ Belum tepat. Cuba guna butang Petunjuk dan semak semula tanda atau kaedah.";
          feedback.style.color = "var(--danger)";
        }
      });
    });

    root.querySelectorAll(".btn-hint-drill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".drill-item");
        const hint = item.querySelector(".drill-hint");
        hint.hidden = !hint.hidden;
      });
    });
  }

  function escapeAttr(val) {
    return String(val).replace(/"/g, "&quot;");
  }

  // ==================== TAB 2: ERROR REPORT ====================
  function renderErrorReport() {
    renderErrorPatterns();
  }

  function renderErrorPatterns() {
    const tbody = document.getElementById("patterns-table-body");
    tbody.innerHTML = DATA.errorPatterns
      .map(
        (p) => `
      <tr>
        <td><strong>${p.topic}</strong></td>
        <td>${p.mistake}</td>
        <td>${p.students.map((st) => `<span class="badge badge-warning">${st}</span>`).join(" ")}</td>
        <td>${p.weeks}</td>
      </tr>
    `
      )
      .join("");
  }


  // ==================== TAB 4: COURSE OVERVIEW ====================
  function renderCourseOverview() {
    document.getElementById("clo-list").innerHTML = DATA.course.clos.map((c) => `<li>${c}</li>`).join("");

    document.getElementById("assessment-table-body").innerHTML = DATA.course.assessments
      .map((a) => `<tr><td><strong>${a.name}</strong></td><td>${a.units}</td><td>${a.weight}</td></tr>`)
      .join("");

    document.getElementById("support-table-body").innerHTML = DATA.course.supportStrategies
      .map((s) => `<tr><td><strong>${s.strategy}</strong></td><td>${s.when}</td><td>${s.purpose}</td></tr>`)
      .join("");

    document.getElementById("tools-table-body").innerHTML = DATA.course.tools
      .map(
        (t) =>
          `<tr><td><strong>${t.type}</strong></td><td>${
            t.url ? `<a href="${t.url}" target="_blank" rel="noopener">${t.tool}</a>` : t.tool
          }</td><td>${t.how}</td></tr>`
      )
      .join("");

    document.getElementById("ai-prompt-template").textContent = DATA.course.aiPromptTemplate;

    document.getElementById("resources-table-body").innerHTML = DATA.course.resources
      .map(
        (r) =>
          `<tr><td>${
            r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.source}</a>` : r.source
          }</td><td>${r.use}</td></tr>`
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
