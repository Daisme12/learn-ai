import { MODULES, ALL_LESSONS, getAllRepos } from './data/index.js';

const STORAGE_KEY = 'ai_mentor_30_progress_v1';
const NOTES_KEY = 'ai_mentor_30_notes_v1';
const SIDEBAR_KEY = 'ai_mentor_sidebar_collapsed';

const state = {
  view: 'dashboard', // 'dashboard' | 'lesson' | 'plan' | 'github'
  lessonId: 1,
  search: '',
  typeFilter: 'all',
  repoModuleFilter: 'all',
  noteTab: 'current',
  progress: loadProgress(),
  notes: loadNotes(),
};

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {};
}

function saveNotes() {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(state.notes));
  } catch (_) {}
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { completedLessons: {}, checklist: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (_) {}
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatRich(str = '') {
  return escapeHtml(str)
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderLatexBox(latex, fallbackText) {
  if (latex && window.katex) {
    try {
      return window.katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
      });
    } catch (_) {}
  }
  if (latex) {
    return `<span class="katex-pending" data-latex="${escapeHtml(latex)}"><span class="algo-formula-fallback">${escapeHtml(fallbackText || latex)}</span></span>`;
  }
  return `<span class="algo-formula-fallback">${escapeHtml(fallbackText || '')}</span>`;
}

function hydrateMath(container) {
  if (!container) return;
  if (window.katex) {
    container.querySelectorAll('.katex-pending').forEach((el) => {
      const tex = el.dataset.latex;
      if (tex) {
        try {
          el.innerHTML = window.katex.renderToString(tex, {
            displayMode: true,
            throwOnError: false,
          });
          el.classList.remove('katex-pending');
        } catch (_) {}
      }
    });
  }
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        throwOnError: false,
      });
    } catch (_) {}
  }
}

function updateProgressUI() {
  const doneCount = Object.values(state.progress.completedLessons).filter(Boolean).length;
  const pct = Math.round((doneCount / ALL_LESSONS.length) * 100);
  document.getElementById('progressText').textContent = `${doneCount} / ${ALL_LESSONS.length} buổi (${pct}%)`;
  document.getElementById('progressBar').style.width = `${pct}%`;
}

function renderSidebar() {
  const nav = document.getElementById('moduleNav');
  const q = state.search.trim().toLowerCase();

  let html = '';
  for (const mod of MODULES) {
    const matchedLessons = mod.lessons.filter((l) => {
      if (state.typeFilter !== 'all' && l.type !== state.typeFilter) return false;
      if (!q) return true;
      const hay = `${l.id} ${l.title} ${l.summary} ${(l.tags || []).join(' ')} ${(l.repos || []).map(r => r.name).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (matchedLessons.length === 0) continue;

    const doneInMod = mod.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
    html += `
      <div class="module-group">
        <div class="module-group-title">
          <span>Module ${mod.id}: ${escapeHtml(mod.shortTitle)}</span>
          <span>${doneInMod}/${mod.lessons.length}</span>
        </div>
        ${matchedLessons
          .map((l) => {
            const isActive = state.view === 'lesson' && state.lessonId === l.id;
            const isDone = !!state.progress.completedLessons[l.id];
            const badgeClass = l.type === 'Lý thuyết' ? 'badge-theory' : 'badge-practice';
            return `
              <div class="lesson-nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-lesson-id="${l.id}">
                <div class="lesson-status-dot">${isDone ? '✓' : l.id}</div>
                <div class="lesson-nav-info">
                  <div class="lesson-nav-title">Buổi ${l.id}: ${escapeHtml(l.title)}</div>
                  <div class="lesson-nav-meta">
                    <span class="badge ${badgeClass}">${l.type}</span>
                    <span style="font-size:0.7rem;color:var(--text-muted)">${(l.repos || []).length} repos</span>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  nav.innerHTML = html || `<div style="padding:16px;color:var(--text-muted);font-size:0.85rem;">Không tìm thấy buổi học phù hợp.</div>`;

  nav.querySelectorAll('.lesson-nav-item').forEach((el) => {
    el.addEventListener('click', () => {
      const id = Number(el.dataset.lessonId);
      openLesson(id);
      closeMobileSidebar();
    });
  });

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === state.view);
  });
}

function renderDashboard() {
  const doneCount = Object.values(state.progress.completedLessons).filter(Boolean).length;
  const totalRepos = getAllRepos().length;
  const root = document.getElementById('contentRoot');

  root.innerHTML = `
    <div class="hero-card">
      <div class="lesson-badges" style="margin-bottom:10px;">
        <span class="badge badge-module">Principal AI Engineer Curriculum</span>
        <span class="badge badge-practice">100% Thực Chiến 1-1</span>
      </div>
      <h1>Mentor Thực Chiến AI Engineer 1-1 — 30 Buổi</h1>
      <p>
        Giáo trình đầy đủ từ nền tảng Python/Toán/FastAPI/Docker, Deep Learning từ con số 0, Computer Vision, Transformer &amp; LLM, RAG &amp; AI Agents, Fine-tuning &amp; LLMOps đến Capstone Production &amp; Mock Interview. Mỗi buổi tích hợp sẵn <strong>6 phần chuẩn mực</strong> cùng <strong>kho GitHub tham khảo thực chiến</strong>.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-primary" id="startFirstBtn">Bắt đầu từ Buổi 1 →</button>
        <button class="btn" id="openPlanBtn">Xem Kế Hoạch 7 Modules</button>
        <button class="btn" id="openGitHubHubBtn">Mở Kho GitHub (${totalRepos} repos)</button>
        <button class="btn" id="resetProgressBtn">Đặt lại tiến độ</button>
      </div>
      <div class="hero-stats">
        <div class="stat-box">
          <div class="stat-val">30</div>
          <div class="stat-lbl">Buổi học chuẩn 6 phần</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">7</div>
          <div class="stat-lbl">Modules từ Foundation → Prod</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${totalRepos}+</div>
          <div class="stat-lbl">GitHub Repos chọn lọc</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${doneCount}/30</div>
          <div class="stat-lbl">Buổi đã hoàn thành</div>
        </div>
      </div>
    </div>

    <h2 style="font-size:1.2rem;font-weight:800;margin-bottom:4px;">Bản đồ 7 Modules &amp; 30 Buổi Học</h2>
    <p style="color:var(--text-muted);font-size:0.88rem;margin-bottom:14px;">Chọn bất kỳ buổi nào để học ngay, chấm checklist mentor hoặc xem repo GitHub tham khảo.</p>

    <div class="module-grid">
      ${MODULES.map((m) => `
        <div class="module-card">
          <span class="badge badge-module" style="width:fit-content;">Module ${m.id}</span>
          <h3>${escapeHtml(m.title)}</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(m.description)}</p>
          <ul class="module-card-list">
            ${m.lessons
              .map((l) => {
                const done = !!state.progress.completedLessons[l.id];
                return `
                  <li>
                    <button data-jump-lesson="${l.id}">
                      <span>${done ? '✅ ' : ''}Buổi ${l.id}: ${escapeHtml(l.title)}</span>
                      <span class="badge ${l.type === 'Lý thuyết' ? 'badge-theory' : 'badge-practice'}">${l.type === 'Lý thuyết' ? 'LT' : 'TH'}</span>
                    </button>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('startFirstBtn').addEventListener('click', () => openLesson(1));
  document.getElementById('openPlanBtn').addEventListener('click', () => {
    state.view = 'plan';
    render();
  });
  document.getElementById('openGitHubHubBtn').addEventListener('click', () => {
    state.view = 'github';
    render();
  });
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học và checklist đã đánh dấu?')) {
      state.progress = { completedLessons: {}, checklist: {} };
      saveProgress();
      render();
    }
  });
  root.querySelectorAll('[data-jump-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => openLesson(Number(btn.dataset.jumpLesson)));
  });
}

function renderRepoCard(r, showSessions = false) {
  return `
    <div class="repo-card-rich">
      <div>
        <div class="repo-link-head">
          <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(r.name)}</a>
          <span class="badge badge-module">${escapeHtml(r.tag || 'GitHub')}</span>
        </div>
        <p class="repo-desc" style="margin-top:6px;">${escapeHtml(r.desc)}</p>
      </div>
      <div class="repo-usage">
        <strong>Cách học &amp; dùng trong bài:</strong> ${formatRich(r.howToUse)}
      </div>
      ${
        r.cmd
          ? `<div class="repo-cmd-row">
               <code>${escapeHtml(r.cmd)}</code>
               <button class="copy-btn repo-copy-btn" data-copy="${escapeHtml(r.cmd)}">Copy</button>
             </div>`
          : ''
      }
      <div class="repo-meta">
        <span>${showSessions && r.sessions ? `Dùng ở Buổi ${r.sessions.join(', ')}` : 'Mở repo để xem mã nguồn & docs'}</span>
        <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:none;font-weight:600;">Mở GitHub →</a>
      </div>
    </div>
  `;
}

function bindRepoCopyButtons(container) {
  container.querySelectorAll('.repo-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = 'Đã copy ✓';
        setTimeout(() => (btn.textContent = 'Copy'), 1400);
      } catch (_) {}
    });
  });
}

function renderModulePlanView() {
  const root = document.getElementById('contentRoot');
  root.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-badges" style="margin-bottom:10px;">
        <span class="badge badge-module">Master Study Plan</span>
        <span class="badge badge-practice">7 Modules • 30 Buổi • ~14 Tuần</span>
      </div>
      <h1>Kế Hoạch Chi Tiết Từng Module (30 Buổi)</h1>
      <p class="lesson-summary">
        Phân bổ thời gian, mục tiêu đầu ra (Deliverable), lịch trình từng buổi, thuật toán trọng tâm và tiêu chuẩn nghiệm thu (Mentor Gate) cho cả 7 Modules.
      </p>
    </div>

    ${MODULES.map((m) => {
      const p = m.plan || {};
      const doneInMod = m.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
      return `
        <div class="plan-card">
          <div class="plan-card-head">
            <div>
              <span class="badge badge-module">Module ${m.id}</span>
              <span class="badge badge-practice" style="margin-left:6px;">${escapeHtml(p.duration || '')}</span>
            </div>
            <span style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Tiến độ: ${doneInMod}/${m.lessons.length} buổi</span>
          </div>
          <h2 style="font-size:1.2rem;font-weight:800;margin-bottom:6px;">${escapeHtml(m.title)}</h2>
          <p style="font-size:0.88rem;color:var(--text-soft);">${escapeHtml(p.focus || m.description)}</p>
          ${p.note ? `<div class="prod-note" style="margin-top:10px;">${escapeHtml(p.note)}</div>` : ''}

          <div class="plan-meta-grid">
            <div class="plan-meta-box">
              <strong>Sản phẩm đầu ra (Deliverable)</strong>
              ${escapeHtml(p.deliverable || '')}
            </div>
            <div class="plan-meta-box">
              <strong>Tỷ trọng thời gian học</strong>
              ${escapeHtml(p.studySplit || '')}
            </div>
          </div>

          <div style="margin-top:12px;">
            <strong style="font-size:0.88rem;display:block;margin-bottom:8px;">Chi tiết từng buổi trong Module ${m.id} (bấm để vào học):</strong>
            <ul class="module-card-list">
              ${m.lessons
                .map((l) => {
                  const done = !!state.progress.completedLessons[l.id];
                  return `
                    <li>
                      <button data-plan-jump="${l.id}">
                        <span>
                          <strong>${done ? '✅ ' : ''}Buổi ${l.id}: ${escapeHtml(l.title)}</strong>
                          <span style="display:block;font-size:0.76rem;color:var(--text-muted);margin-top:2px;">Mục tiêu: ${escapeHtml(l.syllabusGoal)}</span>
                        </span>
                        <span class="badge ${l.type === 'Lý thuyết' ? 'badge-theory' : 'badge-practice'}">${l.type}</span>
                      </button>
                    </li>
                  `;
                })
                .join('')}
            </ul>
          </div>

          <div style="margin-top:14px;">
            <strong style="font-size:0.88rem;display:block;margin-bottom:6px;">Cột mốc nghiệm thu (Mentor Gate):</strong>
            <ul class="rich-list">
              ${(p.mentorGate || []).map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }).join('')}
  `;

  root.querySelectorAll('[data-plan-jump]').forEach((btn) => {
    btn.addEventListener('click', () => openLesson(Number(btn.dataset.planJump)));
  });
}

function renderGitHubHub() {
  const allRepos = getAllRepos();
  const filtered =
    state.repoModuleFilter === 'all'
      ? allRepos
      : allRepos.filter((r) => String(r.moduleId) === String(state.repoModuleFilter));

  const root = document.getElementById('contentRoot');
  root.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-badges" style="margin-bottom:10px;">
        <span class="badge badge-module">Curated Open-Source Hub</span>
        <span class="badge badge-practice">${allRepos.length} Repositories</span>
      </div>
      <h1>Kho Link GitHub Tham Khảo &amp; Hướng Dẫn Cách Dùng</h1>
      <p class="lesson-summary">
        Tổng hợp ${allRepos.length} repository chuẩn công nghiệp kèm mô tả, cách học trực tiếp trong từng buổi và lệnh cài đặt/clone để áp dụng ngay.
      </p>
    </div>

    <div class="github-filter-bar">
      <button class="btn ${state.repoModuleFilter === 'all' ? 'btn-primary' : ''}" data-repo-mod="all">Tất cả (${allRepos.length})</button>
      ${MODULES.map(
        (m) => `
          <button class="btn ${String(state.repoModuleFilter) === String(m.id) ? 'btn-primary' : ''}" data-repo-mod="${m.id}">
            M${m.id}: ${escapeHtml(m.shortTitle)}
          </button>
        `
      ).join('')}
    </div>

    <div class="repo-grid">
      ${filtered.map((r) => renderRepoCard(r, true)).join('')}
    </div>
  `;

  root.querySelectorAll('[data-repo-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.repoModuleFilter = btn.dataset.repoMod;
      renderGitHubHub();
    });
  });
  bindRepoCopyButtons(root);
}

function renderTable(table) {
  if (!table) return '';
  return `
    ${table.caption ? `<div style="font-weight:700;font-size:0.9rem;margin:14px 0 6px;">${escapeHtml(table.caption)}</div>` : ''}
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${table.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${formatRich(cell)}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderLesson(lessonId) {
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId) || ALL_LESSONS[0];
  const isDone = !!state.progress.completedLessons[lesson.id];
  const badgeClass = lesson.type === 'Lý thuyết' ? 'badge-theory' : 'badge-practice';
  const root = document.getElementById('contentRoot');

  root.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-header-top">
        <div class="lesson-badges">
          <span class="badge badge-module">Module ${lesson.moduleId}: ${escapeHtml(lesson.moduleTitle)}</span>
          <span class="badge ${badgeClass}">${escapeHtml(lesson.type)}</span>
          <span class="badge" style="background:var(--bg);border:1px solid var(--border);color:var(--text-muted);">Buổi ${lesson.id} / 30</span>
        </div>
        <button id="toggleDoneBtn" class="btn ${isDone ? 'btn-done' : ''}">
          ${isDone ? '✅ Đã hoàn thành buổi này' : '○ Đánh dấu hoàn thành'}
        </button>
      </div>
      <h1>Buổi ${lesson.id}: ${escapeHtml(lesson.title)}</h1>
      <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
      <div class="goal-banner">
        <strong>🎯 Mục tiêu buổi học (Chuẩn lộ trình):</strong> ${escapeHtml(lesson.syllabusGoal)}
      </div>
      <div class="toc-bar">
        <a class="toc-link" href="#sec-1">1. Tư duy &amp; Analogy</a>
        <a class="toc-link" href="#sec-2">2. Chuyên sâu &amp; Sơ đồ</a>
        <a class="toc-link" href="#sec-3">3. Code Lab</a>
        <a class="toc-link" href="#sec-4">4. Top 3 lỗi &amp; Prod</a>
        <a class="toc-link" href="#sec-5">5. BTVN &amp; Checklist</a>
        <a class="toc-link" href="#sec-6">6. Phỏng vấn</a>
        <a class="toc-link" href="#sec-7">7. GitHub Repos</a>
      </div>
    </div>

    <!-- Section 1 -->
    <section id="sec-1" class="section-card">
      <h2 class="section-title"><span class="section-num">1</span>Tư duy cốt lõi &amp; Analogy đời thực</h2>
      <p style="color:var(--text-soft);">${escapeHtml(lesson.mindset.core)}</p>
      <div class="analogy-box">
        <strong>Analogy đời thực:</strong> ${escapeHtml(lesson.mindset.analogy)}
      </div>
    </section>

    <!-- Section 2 -->
    <section id="sec-2" class="section-card">
      <h2 class="section-title"><span class="section-num">2</span>Kiến thức chuyên sâu + Sơ đồ + Bảng so sánh</h2>
      <ul class="rich-list">
        ${lesson.deepDive.points
          .map((p) => `<li><strong>${escapeHtml(p.label)}:</strong> ${formatRich(p.detail)}</li>`)
          .join('')}
      </ul>
      ${
        lesson.algorithms && lesson.algorithms.length
          ? `<div class="algo-section">
               <div class="algo-heading">Thuật toán chi tiết: Công thức chuẩn → Ví dụ số → Code → Tác dụng &amp; So sánh tốc độ</div>
               <div class="algo-grid">
                 ${lesson.algorithms
                   .map((a) => {
                     if (a.formula) {
                       return `
                         <div class="algo-card">
                           <div class="algo-name">⚡ ${escapeHtml(a.name)}</div>
                           <div class="algo-formula">${renderLatexBox(a.formulaLatex, a.formula)}</div>
                           ${
                             a.steps?.length
                               ? `<ol class="algo-steps">${a.steps.map((s) => `<li>${formatRich(s)}</li>`).join('')}</ol>`
                               : ''
                           }
                           <div class="algo-example"><strong>Ví dụ tính số cụ thể:</strong>\n${formatRich(a.workedExample)}</div>
                           <div class="algo-mini-code">
                             <div class="code-header">
                               <span>Từ công thức → Code Python</span>
                               <button class="copy-btn repo-copy-btn" data-copy="${escapeHtml(a.miniCode)}">Copy</button>
                             </div>
                             <pre><code>${escapeHtml(a.miniCode)}</code></pre>
                           </div>
                           <div class="algo-row"><strong>Tác dụng khi áp dụng:</strong> ${formatRich(a.impact)}</div>
                           <div class="algo-benchmark"><strong>🚀 So sánh cách dùng &amp; Độ nhanh hơn:</strong> ${formatRich(a.benchmarkCompare)}</div>
                         </div>
                       `;
                     }
                     return `
                       <div class="algo-card">
                         <div class="algo-name">⚡ ${escapeHtml(a.name)}</div>
                         <div class="algo-row"><strong>Cơ chế / Nguyên lý:</strong> ${formatRich(a.mechanism)}</div>
                         <div class="algo-row"><strong>Cách áp dụng thực tế:</strong> ${formatRich(a.application)}</div>
                       </div>
                     `;
                   })
                   .join('')}
               </div>
             </div>`
          : ''
      }
      ${
        lesson.deepDive.diagram
          ? `<span class="diagram-label">Sơ đồ kiến trúc / luồng dữ liệu (ASCII)</span>
             <pre class="diagram-box">${escapeHtml(lesson.deepDive.diagram)}</pre>`
          : ''
      }
      ${renderTable(lesson.deepDive.table)}
      ${
        lesson.deepDive.extraBlock
          ? `<div class="prod-note" style="background:var(--accent-glow);border-color:var(--accent);margin-top:14px;">
               <strong>${escapeHtml(lesson.deepDive.extraBlock.title)}</strong>
               <ul class="rich-list" style="margin-top:6px;">
                 ${lesson.deepDive.extraBlock.items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}
               </ul>
             </div>`
          : ''
      }
    </section>

    <!-- Section 3 -->
    <section id="sec-3" class="section-card">
      <h2 class="section-title"><span class="section-num">3</span>Code Lab / Thực hành từng bước</h2>
      <p style="color:var(--text-soft);margin-bottom:10px;">${escapeHtml(lesson.codeLab.goal)}</p>
      <div class="code-block-wrap">
        <div class="code-header">
          <span>${escapeHtml(lesson.codeLab.filename || 'lab.py')}</span>
          <button class="copy-btn" id="copyCodeBtn">Copy code</button>
        </div>
        <pre class="code-pre"><code id="codeContent">${escapeHtml(lesson.codeLab.code)}</code></pre>
      </div>
      <div style="margin-top:12px;">
        <strong style="font-size:0.88rem;">Giải thích dòng quan trọng:</strong>
        <ul class="rich-list">
          ${lesson.codeLab.explanations.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
        </ul>
      </div>
      <div style="margin-top:12px;">
        <strong style="font-size:0.88rem;">Expected Output:</strong>
        <pre class="output-box">${escapeHtml(lesson.codeLab.expectedOutput)}</pre>
      </div>
    </section>

    <!-- Section 4 -->
    <section id="sec-4" class="section-card">
      <h2 class="section-title"><span class="section-num">4</span>Top 3 lỗi thường gặp &amp; lưu ý Production</h2>
      <div class="pitfall-grid">
        ${lesson.pitfalls
          .map(
            (p, idx) => `
              <div class="pitfall-item">
                <div class="pitfall-title">Lỗi #${idx + 1}: ${formatRich(p.mistake)}</div>
                <div class="pitfall-fix"><strong>Cách khắc phục:</strong> ${formatRich(p.fix)}</div>
              </div>
            `
          )
          .join('')}
      </div>
      <div class="prod-note">
        <strong>Lưu ý Production:</strong> ${formatRich(lesson.productionNote)}
      </div>
    </section>

    <!-- Section 5 -->
    <section id="sec-5" class="section-card">
      <h2 class="section-title"><span class="section-num">5</span>Bài tập về nhà (Core + Bonus) &amp; Checklist chấm điểm Mentor</h2>
      <div class="hw-grid">
        <div class="hw-box">
          <h4>Core (Bắt buộc)</h4>
          <p style="font-size:0.87rem;color:var(--text-soft);">${formatRich(lesson.homework.core)}</p>
        </div>
        <div class="hw-box">
          <h4>Bonus (Nâng cao)</h4>
          <p style="font-size:0.87rem;color:var(--text-soft);">${formatRich(lesson.homework.bonus)}</p>
        </div>
      </div>
      <strong style="display:block;font-size:0.88rem;margin-bottom:8px;">Checklist chấm điểm cho Mentor (click để đánh dấu):</strong>
      <div class="checklist">
        ${(lesson.checklist || lesson.homework.checklist || [])
          .map((item, idx) => {
            const key = `${lesson.id}_${idx}`;
            const checked = !!state.progress.checklist[key];
            return `
              <label class="check-row ${checked ? 'checked' : ''}">
                <input type="checkbox" data-check-key="${key}" ${checked ? 'checked' : ''} />
                <span>${escapeHtml(item)}</span>
              </label>
            `;
          })
          .join('')}
      </div>
    </section>

    <!-- Section 6 -->
    <section id="sec-6" class="section-card">
      <h2 class="section-title"><span class="section-num">6</span>3 câu hỏi phỏng vấn thực tế kèm đáp án ăn điểm</h2>
      <div class="qa-list">
        ${lesson.interview
          .map(
            (qa, idx) => `
              <div class="qa-card">
                <button class="qa-question">
                  <span>Q${idx + 1}: ${escapeHtml(qa.q)}</span>
                  <span style="color:var(--accent);font-size:0.8rem;">Xem đáp án ▾</span>
                </button>
                <div class="qa-answer">
                  <strong>Đáp án ăn điểm:</strong> ${formatRich(qa.a)}
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    </section>

    <!-- Section 7: GitHub Repos -->
    <section id="sec-7" class="section-card">
      <h2 class="section-title"><span class="section-num">7</span>GitHub Repos tham khảo &amp; Cách dùng trong buổi học</h2>
      <div class="repo-grid">
        ${(lesson.repos || []).map((r) => renderRepoCard(r, false)).join('')}
      </div>
    </section>

    <div class="lesson-footer-nav">
      <button class="btn" id="prevLessonBtn" ${lesson.id <= 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>← Buổi ${lesson.id - 1}</button>
      <button class="btn" id="backDashboardBtn">Về trang tổng quan</button>
      <button class="btn btn-primary" id="nextLessonBtn" ${lesson.id >= ALL_LESSONS.length ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>Buổi ${lesson.id + 1} →</button>
    </div>
  `;

  document.getElementById('toggleDoneBtn').addEventListener('click', () => {
    state.progress.completedLessons[lesson.id] = !state.progress.completedLessons[lesson.id];
    saveProgress();
    render();
  });

  document.getElementById('copyCodeBtn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(lesson.codeLab.code);
      btn.textContent = 'Đã copy ✓';
      setTimeout(() => (btn.textContent = 'Copy code'), 1600);
    } catch (_) {
      btn.textContent = 'Copy thủ công';
    }
  });

  root.querySelectorAll('[data-check-key]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const k = cb.dataset.checkKey;
      state.progress.checklist[k] = cb.checked;
      cb.closest('.check-row').classList.toggle('checked', cb.checked);
      saveProgress();
    });
  });

  root.querySelectorAll('.qa-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.qa-card').classList.toggle('open');
    });
  });

  bindRepoCopyButtons(root);

  if (lesson.id > 1) {
    document.getElementById('prevLessonBtn').addEventListener('click', () => openLesson(lesson.id - 1));
  }
  if (lesson.id < ALL_LESSONS.length) {
    document.getElementById('nextLessonBtn').addEventListener('click', () => openLesson(lesson.id + 1));
  }
  document.getElementById('backDashboardBtn').addEventListener('click', () => {
    state.view = 'dashboard';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function openLesson(id) {
  state.view = 'lesson';
  state.lessonId = id;
  history.replaceState(null, '', `#buoi-${id}`);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  updateProgressUI();
  renderSidebar();
  if (state.view === 'dashboard') {
    renderDashboard();
  } else if (state.view === 'plan') {
    renderModulePlanView();
  } else if (state.view === 'github') {
    renderGitHubHub();
  } else {
    renderLesson(state.lessonId);
  }
  renderNoteUI();
  hydrateMath(document.getElementById('contentRoot'));
}

function getCurrentNoteKey() {
  return state.view === 'lesson' ? `buoi-${state.lessonId}` : 'general';
}

function getNoteLabel(key) {
  if (key === 'general') return 'Ghi chú chung (Tổng quan)';
  const num = Number(key.replace('buoi-', ''));
  const lesson = ALL_LESSONS.find((l) => l.id === num);
  return lesson ? `Buổi ${lesson.id}: ${lesson.title}` : key;
}

function renderNoteUI() {
  const nonEmptyCount = Object.values(state.notes).filter((v) => v && v.trim()).length;
  const badge = document.getElementById('noteBadge');
  if (badge) {
    badge.style.display = nonEmptyCount > 0 ? 'inline-block' : 'none';
    badge.textContent = String(nonEmptyCount);
  }

  const key = getCurrentNoteKey();
  const labelEl = document.getElementById('noteSessionLabel');
  const textarea = document.getElementById('noteTextarea');
  if (labelEl) labelEl.textContent = getNoteLabel(key);
  if (textarea && document.activeElement !== textarea) {
    textarea.value = state.notes[key] || '';
  }

  const allList = document.getElementById('noteAllList');
  if (allList) {
    const entries = Object.entries(state.notes).filter(([, v]) => v && v.trim());
    if (!entries.length) {
      allList.innerHTML = `<div style="color:var(--text-muted);font-size:0.84rem;">Chưa có ghi chú nào. Hãy viết ghi chú ở tab "Buổi hiện tại" — dữ liệu tự động lưu cục bộ trên trình duyệt của bạn!</div>`;
    } else {
      allList.innerHTML = entries
        .map(
          ([k, val]) => `
            <div class="note-summary-item" data-open-note-key="${escapeHtml(k)}">
              <div class="note-summary-title">${escapeHtml(getNoteLabel(k))}</div>
              <div class="note-summary-preview">${escapeHtml(val)}</div>
            </div>
          `
        )
        .join('');
      allList.querySelectorAll('[data-open-note-key]').forEach((el) => {
        el.addEventListener('click', () => {
          const k = el.dataset.openNoteKey;
          if (k.startsWith('buoi-')) {
            openLesson(Number(k.replace('buoi-', '')));
          } else {
            state.view = 'dashboard';
            render();
          }
          switchNoteTab('current');
        });
      });
    }
  }
}

function switchNoteTab(tab) {
  state.noteTab = tab;
  document.querySelectorAll('.note-tab').forEach((b) => b.classList.toggle('active', b.dataset.noteTab === tab));
  document.getElementById('noteCurrentPane').style.display = tab === 'current' ? 'flex' : 'none';
  document.getElementById('noteAllPane').style.display = tab === 'all' ? 'flex' : 'none';
  renderNoteUI();
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportNotesMarkdown() {
  const entries = Object.entries(state.notes).filter(([, v]) => v && v.trim());
  if (!entries.length) {
    alert('Bạn chưa có ghi chú nào để xuất Markdown.');
    return;
  }
  const md = [
    '# Ghi Chú Học Tập — AI Engineer 1-1 (30 Buổi)',
    `> Xuất lúc: ${new Date().toLocaleString('vi-VN')}`,
    '',
    ...entries.flatMap(([k, val]) => [`## ${getNoteLabel(k)}`, '', val.trim(), '']),
  ].join('\n');
  downloadFile('ai-engineer-30-notes.md', md, 'text/markdown;charset=utf-8');
}

function exportAllBackupJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    progress: state.progress,
    notes: state.notes,
  };
  downloadFile('ai-engineer-30-backup.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
}

function setSidebarCollapsed(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  try {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0');
  } catch (_) {}
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  try {
    localStorage.setItem('ai_mentor_theme', next);
  } catch (_) {}
}

function init() {
  try {
    const savedTheme = localStorage.getItem('ai_mentor_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    if (localStorage.getItem(SIDEBAR_KEY) === '1') {
      document.body.classList.add('sidebar-collapsed');
    }
  } catch (_) {}

  // Parse hash
  const match = window.location.hash.match(/^#buoi-(\d+)$/);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= ALL_LESSONS.length) {
      state.view = 'lesson';
      state.lessonId = num;
    }
  }

  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('mobileThemeBtn').addEventListener('click', toggleTheme);

  document.getElementById('goHomeBtn').addEventListener('click', () => {
    state.view = 'dashboard';
    history.replaceState(null, '', '#');
    render();
    closeMobileSidebar();
  });

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      render();
      closeMobileSidebar();
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderSidebar();
  });

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.typeFilter = btn.dataset.filter;
      renderSidebar();
    });
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('open');
  });

  document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

  // Desktop Sidebar Collapse / Expand
  document.getElementById('collapseSidebarBtn').addEventListener('click', () => setSidebarCollapsed(true));
  document.getElementById('expandSidebarBtn').addEventListener('click', () => setSidebarCollapsed(false));

  // Local Notes Drawer controls
  const drawer = document.getElementById('noteDrawer');
  document.getElementById('openNoteBtn').addEventListener('click', () => {
    drawer.classList.toggle('open');
    renderNoteUI();
  });
  document.getElementById('closeNoteBtn').addEventListener('click', () => drawer.classList.remove('open'));
  document.querySelectorAll('.note-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchNoteTab(btn.dataset.noteTab));
  });

  const noteTextarea = document.getElementById('noteTextarea');
  const saveStatus = document.getElementById('noteSaveStatus');
  noteTextarea.addEventListener('input', () => {
    const key = getCurrentNoteKey();
    state.notes[key] = noteTextarea.value;
    saveNotes();
    saveStatus.textContent = 'Đang lưu...';
    setTimeout(() => {
      saveStatus.textContent = 'Đã lưu cục bộ ✓';
      renderNoteUI();
    }, 250);
  });

  document.querySelectorAll('.quick-tag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prefix = noteTextarea.value && !noteTextarea.value.endsWith('\n') ? '\n' : '';
      noteTextarea.value += prefix + btn.dataset.insert;
      noteTextarea.dispatchEvent(new Event('input'));
      noteTextarea.focus();
    });
  });

  document.getElementById('exportMdBtn').addEventListener('click', exportNotesMarkdown);
  document.getElementById('exportJsonBtn').addEventListener('click', exportAllBackupJson);
  document.getElementById('importJsonInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.notes && typeof parsed.notes === 'object') {
        state.notes = { ...state.notes, ...parsed.notes };
        saveNotes();
      }
      if (parsed.progress && typeof parsed.progress === 'object') {
        state.progress = parsed.progress;
        saveProgress();
      }
      render();
      alert('Đã khôi phục ghi chú & tiến độ thành công!');
    } catch (_) {
      alert('File JSON không hợp lệ.');
    }
    e.target.value = '';
  });

  render();
  window.addEventListener('load', () => hydrateMath(document.getElementById('contentRoot')));
}

init();
