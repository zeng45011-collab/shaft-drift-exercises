/* ==========================================================================
   《井巷工程（第3版）》课后习题复习工作台 - 主交互脚本
   无 fetch()，直接读取 window.JX_META 与 window.JX_CHAPTERS
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'jx_exercises_state_v1';
  const defaultState = {
    theme: 'light',
    route: 'overview', // 'overview' | 'ch01'..'ch10'
    statuses: {}, // { '1-1': 'mastered' | 'fuzzy' | 'weak' }
    openIds: []
  };

  let state = loadState();
  let chapters = [];
  let allQuestions = [];
  let filters = { q: '', status: 'all', tag: 'all' };

  const el = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        route: typeof parsed.route === 'string' ? parsed.route : 'overview',
        statuses: parsed.statuses && typeof parsed.statuses === 'object' ? parsed.statuses : {},
        openIds: Array.isArray(parsed.openIds) ? parsed.openIds : []
      };
    } catch (_) {
      return clone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore quota error */ }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escAttr(str) {
    return escHtml(str).replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').trim();
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  function initData() {
    chapters = (window.JX_CHAPTERS || []).slice().sort((a, b) => a.id.localeCompare(b.id));
    allQuestions = [];
    chapters.forEach(ch => {
      (ch.questions || []).forEach(q => {
        const searchBlob = [
          q.id, q.question, q.source, q.derivedNote || '',
          stripHtml(q.textbookAnswer), stripHtml(q.plainExplanation), stripHtml(q.examAnswer)
        ].join(' ').toLowerCase();
        allQuestions.push({
          ...q,
          chapterId: ch.id,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          _searchBlob: searchBlob
        });
      });
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const isDark = state.theme === 'dark';
    if (el.themeToggleBtn) el.themeToggleBtn.textContent = isDark ? '☀ 浅色' : '🌙 深色';
    if (el.mobileThemeBtn) el.mobileThemeBtn.textContent = isDark ? '☀' : '🌙';
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  function getStats() {
    const total = allQuestions.length;
    let mastered = 0, fuzzy = 0, weak = 0, derived = 0, formula = 0;
    allQuestions.forEach(q => {
      const s = state.statuses[q.id];
      if (s === 'mastered') mastered++;
      else if (s === 'fuzzy') fuzzy++;
      else if (s === 'weak') weak++;
      if (q.isDerived) derived++;
      if (q.hasFormula) formula++;
    });
    return { total, mastered, fuzzy, weak, unmarked: total - mastered - fuzzy - weak, derived, formula };
  }

  function getChapterStats(chId) {
    const list = allQuestions.filter(q => q.chapterId === chId);
    let mastered = 0, fuzzy = 0, weak = 0;
    list.forEach(q => {
      const s = state.statuses[q.id];
      if (s === 'mastered') mastered++;
      else if (s === 'fuzzy') fuzzy++;
      else if (s === 'weak') weak++;
    });
    return { total: list.length, mastered, fuzzy, weak };
  }

  function renderSidebar() {
    const st = getStats();
    let html = `
      <div class="nav-group-label">复习总览</div>
      <button class="nav-item ${state.route === 'overview' && !isFiltering() ? 'active' : ''}" data-route="overview" type="button">
        <span class="nav-num">◎</span>
        <span class="nav-label">全书总览与清单</span>
        <span class="nav-meta">${chapters.length}章/${st.total}题</span>
      </button>
      <div class="nav-group-label">按章浏览（课后习题）</div>
    `;

    chapters.forEach(ch => {
      const cs = getChapterStats(ch.id);
      const isComplete = cs.total > 0 && cs.mastered === cs.total;
      const isActive = state.route === ch.id && !isFiltering();
      html += `
        <button class="nav-item ${isActive ? 'active' : ''}" data-route="${escAttr(ch.id)}" type="button" title="${escAttr(ch.title)}">
          <span class="nav-num">${escHtml(ch.number)}</span>
          <span class="nav-label">${escHtml(ch.title)}</span>
          <span class="nav-meta ${isComplete ? 'complete' : ''}">${cs.mastered}/${cs.total}</span>
        </button>
      `;
    });

    el.sidebarNav.innerHTML = html;
    el.sidebarNav.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const route = btn.getAttribute('data-route');
        filters.q = '';
        filters.status = 'all';
        filters.tag = 'all';
        el.searchInput.value = '';
        el.statusFilter.value = 'all';
        el.tagFilter.value = 'all';
        el.clearSearchBtn.hidden = true;
        navigate(route);
        closeDrawer();
      });
    });

    const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
    el.sidebarProgressText.textContent = `${st.mastered} / ${st.total} (${pct}%)`;
    el.sidebarProgressFill.style.width = `${pct}%`;
    el.topbarStatPill.textContent = `${st.mastered} / ${st.total} 已掌握`;
  }

  function isFiltering() {
    return filters.q.trim() !== '' || filters.status !== 'all' || filters.tag !== 'all';
  }

  function matchQuestion(q) {
    const kw = filters.q.trim().toLowerCase();
    if (kw) {
      const parts = kw.split(/\s+/).filter(Boolean);
      for (const p of parts) {
        if (!q._searchBlob.includes(p)) return false;
      }
    }
    if (filters.status !== 'all') {
      const s = state.statuses[q.id] || 'unmarked';
      if (s !== filters.status) return false;
    }
    if (filters.tag === 'formula' && !q.hasFormula) return false;
    if (filters.tag === 'derived' && !q.isDerived) return false;
    return true;
  }

  function highlightText(plain, kw) {
    const safe = escHtml(plain);
    const trimmed = (kw || '').trim();
    if (!trimmed) return safe;
    const tokens = trimmed.split(/\s+/).filter(t => t.length >= 1).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!tokens.length) return safe;
    try {
      const re = new RegExp(`(${tokens.join('|')})`, 'gi');
      return safe.replace(re, '<mark class="hl">$1</mark>');
    } catch (_) {
      return safe;
    }
  }

  function renderMath(container) {
    if (!container || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (_) { /* graceful fallback */ }
  }

  function renderQuestionCard(q) {
    const status = state.statuses[q.id] || '';
    const isOpen = state.openIds.includes(q.id);
    const statusClass = status ? `status-${status}` : '';
    const openClass = isOpen ? 'is-open' : '';

    const derivedBadge = q.isDerived ? `<span class="meta-tag derived">原文推导</span>` : '';
    const formulaBadge = q.hasFormula ? `<span class="meta-tag formula">公式/计算</span>` : '';

    const derivedAlert = q.isDerived
      ? `<div class="derived-alert">⚠️ ${escHtml(q.derivedNote || '书中未直接给出，以下为根据本章原文推导。')}</div>`
      : '';

    return `
      <article class="exercise-card ${statusClass} ${openClass}" id="q-${escAttr(q.id)}" data-qid="${escAttr(q.id)}">
        <div class="exercise-head">
          <div class="exercise-title-row" data-toggle="${escAttr(q.id)}">
            <span class="q-id-badge">${escHtml(q.id)}</span>
            <h3 class="q-text">${highlightText(q.question, filters.q)}</h3>
          </div>
          <div class="exercise-meta-row">
            <div class="badge-group">
              <span class="meta-tag source">出处：${escHtml(q.source)}</span>
              ${formulaBadge}
              ${derivedBadge}
            </div>
            <div class="card-actions">
              <div class="status-pills" role="group" aria-label="掌握程度">
                <button class="status-btn ${status === 'mastered' ? 'active' : ''}" data-qid="${escAttr(q.id)}" data-status="mastered" type="button">已掌握</button>
                <button class="status-btn ${status === 'fuzzy' ? 'active' : ''}" data-qid="${escAttr(q.id)}" data-status="fuzzy" type="button">模糊</button>
                <button class="status-btn ${status === 'weak' ? 'active' : ''}" data-qid="${escAttr(q.id)}" data-status="weak" type="button">待攻克</button>
              </div>
              <button class="toggle-answer-btn" data-toggle="${escAttr(q.id)}" type="button" aria-expanded="${isOpen ? 'true' : 'false'}">
                ${isOpen ? '收起答案 ▲' : '查看答案 ▼'}
              </button>
            </div>
          </div>
        </div>
        <div class="exercise-body" ${isOpen ? '' : 'hidden'}>
          ${derivedAlert}
          <div class="compare-grid">
            <section class="answer-panel textbook">
              <div class="panel-head">
                <span class="panel-title">① 课本原话答案</span>
                <span class="panel-source">${escHtml(q.source)}</span>
              </div>
              <div class="panel-content">${q.textbookAnswer}</div>
            </section>
            <section class="answer-panel plain">
              <div class="panel-head">
                <span class="panel-title">② 大白话解释</span>
              </div>
              <div class="panel-content">${q.plainExplanation}</div>
            </section>
          </div>
          <section class="answer-panel exam">
            <div class="panel-head">
              <span class="panel-title">③ 考场精简版（考场直写）</span>
              <button class="copy-btn" data-copy="${escAttr(q.id)}" type="button">复制考场版</button>
            </div>
            <div class="panel-content">${q.examAnswer}</div>
          </section>
        </div>
      </article>
    `;
  }

  function renderOverview() {
    const meta = window.JX_META || {};
    const st = getStats();
    const derivedQs = allQuestions.filter(q => q.isDerived);
    const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;

    el.topbarEyebrow.textContent = meta.title || '《井巷工程（第3版）》课后习题';
    el.topbarTitle.textContent = '全书总览与章节清单';

    const outlineRows = (meta.chapterOutline || []).map(row => {
      const ch = chapters.find(c => c.id === row.id);
      if (!ch) {
        return `
        <tr class="ch-row-disabled">
          <td><strong>${escHtml(row.number)}</strong></td>
          <td>${escHtml(row.title)}</td>
          <td>${escHtml(row.pageRange)}</td>
          <td>${escHtml(row.exercisePage)}</td>
          <td>0 题</td>
          <td><span style="color:var(--text-faint)">无课后习题</span></td>
        </tr>
      `;
      }
      const cs = getChapterStats(ch.id);
      const cpct = cs.total ? Math.round((cs.mastered / cs.total) * 100) : 0;
      return `
        <tr class="ch-row-clickable" data-jump-ch="${escAttr(ch.id)}" tabindex="0" role="link" aria-label="进入第${escAttr(ch.number)}章 ${escAttr(ch.title)}">
          <td><strong>第${escHtml(ch.number)}章</strong></td>
          <td><span class="ch-link-text">${escHtml(ch.title)}</span></td>
          <td>${escHtml(row.pageRange)}</td>
          <td>${escHtml(row.exercisePage)}</td>
          <td><strong>${cs.total}</strong> 题</td>
          <td>
            <span class="inline-bar"><span style="width:${cpct}%"></span></span>
            <span style="font-family:var(--font-mono);font-size:12px">${cs.mastered}/${cs.total}</span>
          </td>
        </tr>
      `;
    }).join('');

    const derivedBlock = derivedQs.length
      ? `
        <div class="derived-banner-card">
          <strong>⚠️ 原文推导题透明清单（共 ${derivedQs.length} 题，均已在题内显著标注）</strong>
          <div>以下题目在教材原文中无逐字对应的直接条目，已严格注明“书中未直接给出，以下为根据第X章原文推导”，绝不编造冒充原文。</div>
          <div class="derived-chip-list">
            ${derivedQs.map(q => `<button class="derived-jump" data-jump-q="${escAttr(q.id)}" data-jump-ch="${escAttr(q.chapterId)}" type="button">${escHtml(q.id)} · ${escHtml(q.chapterTitle)}</button>`).join('')}
          </div>
        </div>
      `
      : `
        <div class="derived-banner-card" style="background:var(--green-bg);border-color:var(--green-border);color:var(--green-text)">
          <strong>✅ 所有题目均已在教材中找到直接原文依据</strong>
          <div>每道题的①课本原话答案均紧贴教材表述并标注精确章节与页码。</div>
        </div>
      `;

    el.contentRoot.innerHTML = `
      <section class="hero-card">
        <div class="hero-badge-row">
          <span class="hero-badge">只做每章课后习题</span>
          <span class="hero-badge">三段式：原话 · 大白话 · 考场精简</span>
          <span class="hero-badge">默认折叠 · 先自测再看答案</span>
          <span class="hero-badge">本地自动存进度</span>
        </div>
        <h2>《井巷工程（第3版）》课后习题全解复习站</h2>
        <p class="hero-meta">
          教材：${escHtml(meta.authors || '')}，${escHtml(meta.publisher || '')}，${escHtml(meta.editionDate || '')}，ISBN ${escHtml(meta.isbn || '')}。<br />
          页码说明：全部出处页码均为<strong>书本印刷页码</strong>（对应电子书 PDF 页码 = 书本页码 + ${meta.pdfOffset || 21}）。
        </p>
      </section>

      <section class="stat-grid">
        <div class="stat-card">
          <div class="stat-label">收录章节 / 习题总数</div>
          <div class="stat-value">${chapters.length} 章 · ${st.total} 题</div>
          <div class="stat-sub">绪论无课后习题，不漏章不漏题</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已掌握进度</div>
          <div class="stat-value">${pct}%</div>
          <div class="stat-sub">已掌握 ${st.mastered} · 模糊 ${st.fuzzy} · 待攻克 ${st.weak}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">含公式 / 计算步骤题</div>
          <div class="stat-value">${st.formula} 题</div>
          <div class="stat-sub">KaTeX 渲染公式与变量单位说明</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">书中无直接答案（推导）</div>
          <div class="stat-value">${st.derived} 题</div>
          <div class="stat-sub">全部显式标注推导来源章节页码</div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-card-head">
          <h3>全书章节与课后习题自检清单</h3>
          <span style="font-size:12.5px;color:var(--text-muted)">点击任意含习题的章节行直达刷题</span>
        </div>
        <div class="table-scroll">
          <table class="overview-table">
            <thead>
              <tr>
                <th>章节</th>
                <th>章节名称</th>
                <th>正文页码</th>
                <th>习题页码</th>
                <th>题数</th>
                <th>掌握进度</th>
              </tr>
            </thead>
            <tbody>${outlineRows}</tbody>
          </table>
        </div>
      </section>

      ${derivedBlock}
    `;

    el.contentRoot.querySelectorAll('[data-jump-ch]').forEach(node => {
      const triggerJump = () => {
        const chId = node.getAttribute('data-jump-ch');
        const qId = node.getAttribute('data-jump-q');
        if (qId && !state.openIds.includes(qId)) {
          state.openIds.push(qId);
          saveState();
        }
        navigate(chId, qId);
      };
      node.addEventListener('click', triggerJump);
      if (node.tagName === 'TR') {
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerJump();
          }
        });
      }
    });
  }

  function renderChapter(chId) {
    const idx = chapters.findIndex(c => c.id === chId);
    if (idx === -1) {
      renderOverview();
      return;
    }
    const ch = chapters[idx];
    const cs = getChapterStats(ch.id);
    const list = allQuestions.filter(q => q.chapterId === ch.id);

    el.topbarEyebrow.textContent = `第${ch.number}章 · 习题页 ${ch.exercisePage}`;
    el.topbarTitle.textContent = ch.title;

    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    el.contentRoot.innerHTML = `
      <div class="chapter-header">
        <div>
          <h2>第${escHtml(ch.number)}章 · ${escHtml(ch.title)}</h2>
          <div class="chapter-header-meta">
            正文页码：${escHtml(ch.pageRange)} · 习题页码：${escHtml(ch.exercisePage)} · 共 ${cs.total} 题 · 已掌握 ${cs.mastered} / ${cs.total}
          </div>
        </div>
        <button class="step-nav-btn" id="backToOverviewBtn" type="button">← 返回总览</button>
      </div>
      <div class="exercise-list">
        ${list.map(renderQuestionCard).join('')}
      </div>
      <div class="chapter-nav-strip">
        ${prevCh ? `<button class="step-nav-btn" data-nav="${escAttr(prevCh.id)}" type="button">← 第${escHtml(prevCh.number)}章 ${escHtml(prevCh.title)}</button>` : '<span></span>'}
        ${nextCh ? `<button class="step-nav-btn" data-nav="${escAttr(nextCh.id)}" type="button">第${escHtml(nextCh.number)}章 ${escHtml(nextCh.title)} →</button>` : '<span></span>'}
      </div>
    `;

    const backBtn = document.getElementById('backToOverviewBtn');
    if (backBtn) backBtn.addEventListener('click', () => navigate('overview'));
    el.contentRoot.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-nav')));
    });

    bindCardEvents();
    renderMath(el.contentRoot);
  }

  function renderFiltered() {
    const matched = allQuestions.filter(matchQuestion);
    el.topbarEyebrow.textContent = '全书实时筛选与搜索';
    el.topbarTitle.textContent = `匹配 ${matched.length} / ${allQuestions.length} 题`;

    const descParts = [];
    if (filters.q.trim()) descParts.push(`关键词「${filters.q.trim()}」`);
    if (filters.status !== 'all') {
      const m = { unmarked: '未标记', mastered: '已掌握', fuzzy: '有点模糊', weak: '重点攻克' };
      descParts.push(`进度：${m[filters.status]}`);
    }
    if (filters.tag === 'formula') descParts.push('含公式/计算');
    if (filters.tag === 'derived') descParts.push('原文推导题');

    if (!matched.length) {
      el.contentRoot.innerHTML = `
        <div class="search-summary">
          <span>筛选条件：${escHtml(descParts.join(' · '))} → 未找到匹配题目</span>
          <button class="chip-btn" id="clearFiltersBtn" type="button">清空筛选</button>
        </div>
        <div class="empty-state">换个关键词（例如：光面爆破、交岔点、马头门、水灰比、锚杆、竖井）试试。</div>
      `;
    } else {
      el.contentRoot.innerHTML = `
        <div class="search-summary">
          <span>筛选条件：${escHtml(descParts.join(' · '))} → 共命中 <strong>${matched.length}</strong> 题</span>
          <button class="chip-btn" id="clearFiltersBtn" type="button">清空筛选</button>
        </div>
        <div class="exercise-list">
          ${matched.map(renderQuestionCard).join('')}
        </div>
      `;
    }

    const cfBtn = document.getElementById('clearFiltersBtn');
    if (cfBtn) {
      cfBtn.addEventListener('click', () => {
        filters.q = '';
        filters.status = 'all';
        filters.tag = 'all';
        el.searchInput.value = '';
        el.statusFilter.value = 'all';
        el.tagFilter.value = 'all';
        el.clearSearchBtn.hidden = true;
        render();
      });
    }

    bindCardEvents();
    renderMath(el.contentRoot);
  }

  function bindCardEvents() {
    el.contentRoot.querySelectorAll('[data-toggle]').forEach(node => {
      node.addEventListener('click', () => {
        const qid = node.getAttribute('data-toggle');
        toggleQuestion(qid);
      });
    });

    el.contentRoot.querySelectorAll('.status-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-qid');
        const nextStatus = btn.getAttribute('data-status');
        setStatus(qid, nextStatus);
      });
    });

    el.contentRoot.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-copy');
        const q = allQuestions.find(item => item.id === qid);
        if (!q) return;
        const text = `${q.id} ${q.question}\n\n【考场精简版】\n${stripHtml(q.examAnswer)}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(`已复制 ${q.id} 考场精简版`), () => fallbackCopy(text, q.id));
        } else {
          fallbackCopy(text, q.id);
        }
      });
    });
  }

  function fallbackCopy(text, qid) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`已复制 ${qid} 考场精简版`);
    } catch (_) {
      showToast('复制失败，请手动选择文本');
    }
    document.body.removeChild(ta);
  }

  function toggleQuestion(qid) {
    const card = el.contentRoot.querySelector(`.exercise-card[data-qid="${CSS.escape(qid)}"]`);
    if (!card) return;
    const body = card.querySelector('.exercise-body');
    const btn = card.querySelector('.toggle-answer-btn');
    const idx = state.openIds.indexOf(qid);
    const willOpen = idx === -1;
    if (willOpen) {
      state.openIds.push(qid);
      card.classList.add('is-open');
      body.hidden = false;
      if (btn) { btn.textContent = '收起答案 ▲'; btn.setAttribute('aria-expanded', 'true'); }
      renderMath(body);
    } else {
      state.openIds.splice(idx, 1);
      card.classList.remove('is-open');
      body.hidden = true;
      if (btn) { btn.textContent = '查看答案 ▼'; btn.setAttribute('aria-expanded', 'false'); }
    }
    saveState();
  }

  function setStatus(qid, nextStatus) {
    if (state.statuses[qid] === nextStatus) {
      delete state.statuses[qid];
    } else {
      state.statuses[qid] = nextStatus;
    }
    saveState();

    const card = el.contentRoot.querySelector(`.exercise-card[data-qid="${CSS.escape(qid)}"]`);
    if (card) {
      card.classList.remove('status-mastered', 'status-fuzzy', 'status-weak');
      const cur = state.statuses[qid];
      if (cur) card.classList.add(`status-${cur}`);
      card.querySelectorAll('.status-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-status') === cur);
      });
    }
    if (state.route !== 'overview' && !isFiltering()) {
      const metaEl = el.contentRoot.querySelector('.chapter-header-meta');
      const ch = chapters.find(c => c.id === state.route);
      if (metaEl && ch) {
        const cs = getChapterStats(ch.id);
        metaEl.textContent = `正文页码：${ch.pageRange} · 习题页码：${ch.exercisePage} · 共 ${cs.total} 题 · 已掌握 ${cs.mastered} / ${cs.total}`;
      }
    }
    renderSidebar();
  }

  function getVisibleQuestionIds() {
    if (isFiltering()) return allQuestions.filter(matchQuestion).map(q => q.id);
    if (state.route !== 'overview') return allQuestions.filter(q => q.chapterId === state.route).map(q => q.id);
    return [];
  }

  function expandVisible() {
    const ids = getVisibleQuestionIds();
    if (!ids.length) {
      showToast('请先进入某一章或搜索后再批量展开');
      return;
    }
    ids.forEach(id => { if (!state.openIds.includes(id)) state.openIds.push(id); });
    saveState();
    render();
    showToast(`已展开 ${ids.length} 题`);
  }

  function collapseVisible() {
    const ids = new Set(getVisibleQuestionIds());
    if (!ids.size) {
      state.openIds = [];
    } else {
      state.openIds = state.openIds.filter(id => !ids.has(id));
    }
    saveState();
    render();
    showToast('已折叠答案');
  }

  function buildHash(route, qid) {
    if (!route || route === 'overview') return '#/overview';
    return qid ? `#/${route}/${qid}` : `#/${route}`;
  }

  function parseHash(rawHash) {
    const cleaned = String(rawHash || '').replace(/^#\/?/, '').trim();
    if (!cleaned || cleaned === 'overview') {
      return { route: 'overview', qid: null };
    }
    const parts = cleaned.split('/').filter(Boolean);
    const chId = parts[0];
    const validCh = chapters.some(c => c.id === chId);
    if (!validCh) return { route: 'overview', qid: null };
    const qid = parts[1] || null;
    return { route: chId, qid };
  }

  function syncHash(nextHash, replace) {
    if (window.location.hash === nextHash) return;
    if (replace && typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', nextHash);
    } else {
      window.location.hash = nextHash;
    }
  }

  function applyHashRoute(rawHash) {
    const { route, qid } = parseHash(rawHash);
    // 浏览器前进/后退时退出临时搜索筛选，确保切回目标视图
    if (isFiltering()) {
      filters.q = '';
      filters.status = 'all';
      filters.tag = 'all';
      if (el.searchInput) el.searchInput.value = '';
      if (el.statusFilter) el.statusFilter.value = 'all';
      if (el.tagFilter) el.tagFilter.value = 'all';
      if (el.clearSearchBtn) el.clearSearchBtn.hidden = true;
    }
    if (qid && allQuestions.some(q => q.id === qid) && !state.openIds.includes(qid)) {
      state.openIds.push(qid);
    }
    navigate(route, qid, { fromHash: true });
  }

  function navigate(route, scrollToQid, opts = {}) {
    state.route = route;
    saveState();
    if (!opts.fromHash) {
      syncHash(buildHash(route, scrollToQid), Boolean(opts.replace));
    }
    render();
    if (scrollToQid) {
      requestAnimationFrame(() => {
        const target = document.getElementById(`q-${scrollToQid}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function render() {
    renderSidebar();
    if (isFiltering()) renderFiltered();
    else if (state.route === 'overview') renderOverview();
    else renderChapter(state.route);
  }

  function openDrawer() {
    el.sidebar.classList.add('open');
    el.sidebarOverlay.classList.add('open');
  }

  function closeDrawer() {
    el.sidebar.classList.remove('open');
    el.sidebarOverlay.classList.remove('open');
  }

  function exportProgress() {
    const payload = {
      app: 'shaft-drift-exercises',
      exportedAt: new Date().toISOString(),
      statuses: state.statuses
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `井巷工程习题进度_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('已导出学习进度 JSON');
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed && parsed.statuses && typeof parsed.statuses === 'object') {
          state.statuses = parsed.statuses;
          saveState();
          render();
          showToast('已导入学习进度');
        } else {
          showToast('文件格式不正确');
        }
      } catch (_) {
        showToast('解析 JSON 失败');
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!window.confirm('确定清空本地所有题目的掌握度标记和展开记录吗？此操作不可撤销。')) return;
    state.statuses = {};
    state.openIds = [];
    saveState();
    render();
    showToast('已重置全部本地进度');
  }

  function bindGlobalEvents() {
    el.openSidebarBtn.addEventListener('click', openDrawer);
    el.closeSidebarBtn.addEventListener('click', closeDrawer);
    el.sidebarOverlay.addEventListener('click', closeDrawer);
    el.themeToggleBtn.addEventListener('click', toggleTheme);
    el.mobileThemeBtn.addEventListener('click', toggleTheme);
    el.exportBtn.addEventListener('click', exportProgress);
    el.importBtn.addEventListener('click', () => el.importFileInput.click());
    el.importFileInput.addEventListener('change', e => {
      importProgress(e.target.files[0]);
      e.target.value = '';
    });
    el.resetBtn.addEventListener('click', resetProgress);
    el.focusSearchBtn.addEventListener('click', () => {
      closeDrawer();
      el.searchInput.focus();
      el.searchInput.select();
    });

    el.searchInput.addEventListener('input', () => {
      filters.q = el.searchInput.value;
      el.clearSearchBtn.hidden = !filters.q;
      render();
    });
    el.clearSearchBtn.addEventListener('click', () => {
      filters.q = '';
      el.searchInput.value = '';
      el.clearSearchBtn.hidden = true;
      render();
      el.searchInput.focus();
    });
    el.statusFilter.addEventListener('change', () => {
      filters.status = el.statusFilter.value;
      render();
    });
    el.tagFilter.addEventListener('change', () => {
      filters.tag = el.tagFilter.value;
      render();
    });
    el.expandAllBtn.addEventListener('click', expandVisible);
    el.collapseAllBtn.addEventListener('click', collapseVisible);

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        el.searchInput.focus();
        el.searchInput.select();
      } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === 'Escape') {
        closeDrawer();
      }
    });

    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      el.readingProgressFill.style.width = `${pct}%`;
    }, { passive: true });

    window.addEventListener('hashchange', () => {
      applyHashRoute(window.location.hash);
    });

    // Re-render math after deferred KaTeX loads
    window.addEventListener('load', () => {
      renderMath(el.contentRoot);
    });
  }

  function cacheElements() {
    [
      'sidebar', 'sidebarOverlay', 'sidebarNav', 'openSidebarBtn', 'closeSidebarBtn',
      'focusSearchBtn', 'sidebarProgressText', 'sidebarProgressFill', 'themeToggleBtn',
      'mobileThemeBtn', 'exportBtn', 'importBtn', 'importFileInput', 'resetBtn',
      'topbarEyebrow', 'topbarTitle', 'topbarStatPill', 'searchInput', 'clearSearchBtn',
      'statusFilter', 'tagFilter', 'expandAllBtn', 'collapseAllBtn', 'contentRoot',
      'toast', 'readingProgressFill'
    ].forEach(id => { el[id] = document.getElementById(id); });
  }

  function boot() {
    cacheElements();
    initData();
    applyTheme();
    bindGlobalEvents();
    const rawHash = window.location.hash;
    if (rawHash && rawHash !== '#') {
      applyHashRoute(rawHash);
    } else {
      state.route = 'overview';
      saveState();
      syncHash('#/overview', true);
      render();
    }
  }

  // 所有 DOM 与本地数据脚本均在 app.js 之前加载，立即启动以免被外部 KaTeX CDN 阻塞首屏
  boot();
})();
