/* ═══════════════════════════════════════════════
   Hermes Vault — Category Sections + Filters
   Inspired by Hermes Atlas layout
   ═══════════════════════════════════════════════ */

;(function () {
  'use strict';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => [...(c || document).querySelectorAll(s)];

  const state = {
    tools: [],
    meta: null,
    categoriesFr: {},
    statuses: {},
    activeStatus: 'all',
  };

  /* ── Category ordering ──────────────────── */
  const CAT_ORDER = [
    'gui-workspaces',
    'plugins-mcp',
    'skills',
    'memory-context',
    'gateway-platforms',
    'dev-tools',
    'templates-stacks',
    'french-ecosystem',
  ];

  /* ── Helpers ────────────────────────────── */
  const fmtStars = n => {
    if (n == null) return '—';
    if (n >= 10000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return String(n);
  };

  const fmtDate = iso => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  const esc = str => {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  };

  const isNew = tool => tool.added && new Date(tool.added) >= new Date(Date.now() - 14 * 86400000);

  /* ── Render ─────────────────────────────── */
  function renderStats() {
    const tools = state.tools;
    const verified = tools.filter(t => t.status === 'verified').length;
    const community = tools.filter(t => t.status === 'community').length;
    const cats = new Set(tools.map(t => t.category)).size;

    $('#stat-verified').textContent = verified;
    $('#stat-total').textContent = tools.length;
    $('#stat-categories').textContent = cats;
    $('#stat-community').textContent = community;
  }

  function renderCounter() {
    const total = state.tools.length;
    const verified = state.tools.filter(t => t.status === 'verified').length;
    const community = state.tools.filter(t => t.status === 'community').length;

    $('#counter').innerHTML = `
      <span class="counter__stat">${total} outils</span>
      <span class="counter__stat">
        <span class="counter__dot counter__dot--verified"></span>${verified} vérifiés
      </span>
      <span class="counter__stat">
        <span class="counter__dot counter__dot--community"></span>${community} communauté
      </span>
    `;
  }

  function renderStatusChips() {
    const container = $('#statusChips');
    const sts = state.statuses;

    /* All */
    const allBtn = document.createElement('button');
    allBtn.className = 'chip' + (state.activeStatus === 'all' ? ' chip--active' : '');
    allBtn.dataset.value = 'all';
    allBtn.textContent = 'tous';
    allBtn.addEventListener('click', () => { state.activeStatus = 'all'; refreshFiltersAndRender(); });
    container.appendChild(allBtn);

    Object.entries(sts).forEach(([key, label]) => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (state.activeStatus === key ? ' chip--active' : '');
      btn.dataset.value = key;
      btn.textContent = label;
      btn.addEventListener('click', () => { state.activeStatus = key; refreshFiltersAndRender(); });
      container.appendChild(btn);
    });
  }

  function refreshFiltersAndRender() {
    /* Update chip active states */
    $$('.chip').forEach(c => {
      c.classList.toggle('chip--active', c.dataset.value === state.activeStatus);
    });
    renderSections();
    updateResultCount();
  }

  function getFilteredTools() {
    return state.tools.filter(t => state.activeStatus === 'all' || t.status === state.activeStatus);
  }

  function buildToolRow(tool) {
    const statusLabel = state.statuses[tool.status] || tool.status;
    const showNew = isNew(tool);

    return `
      <a class="tool-row" href="${esc(tool.url)}" target="_blank" rel="noopener" title="${esc(tool.name)}">
        <div class="tool-row__stars">★ ${fmtStars(tool.stars)}</div>
        <div class="tool-row__body">
          <div class="tool-row__name">${esc(tool.name)}</div>
          <div class="tool-row__desc">${esc(tool.description_fr)}</div>
          <div class="tool-row__flags">
            <span class="flag flag--${esc(tool.status)}">${esc(statusLabel)}</span>
            ${showNew ? '<span class="flag flag--new">new</span>' : ''}
          </div>
          ${tool.notes ? `
            <div class="tool-row__notes">
              <div class="tool-row__notes-text">${esc(tool.notes)}</div>
            </div>
          ` : ''}
        </div>
        <div class="tool-row__right">
          ${tool.added ? `<span class="tool-row__date">${fmtDate(tool.added)}</span>` : ''}
          <span class="tool-row__external" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M10.604 1h4.146a.25.25 0 01.25.25v4.146a.25.25 0 01-.427.177L13.03 4.03 9.28 7.78a.75.75 0 01-1.06-1.06l3.75-3.75-1.543-1.543A.25.25 0 0110.604 1zM3.75 2A1.75 1.75 0 002 3.75v8.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0014 12.25v-3.5a.75.75 0 00-1.5 0v3.5a.25.25 0 01-.25.25h-8.5a.25.25 0 01-.25-.25v-8.5a.25.25 0 01.25-.25h3.5a.75.75 0 000-1.5h-3.5z"/></svg>
          </span>
        </div>
      </a>
    `;
  }

  function renderSections() {
    const container = $('#categoriesContainer');
    const filtered = getFilteredTools();

    /* Hide empty state by default */
    $('#emptyState').hidden = filtered.length > 0;

    /* Group tools by category, preserving order */
    const grouped = {};
    CAT_ORDER.forEach(cat => { grouped[cat] = []; });

    filtered.forEach(tool => {
      if (!grouped[tool.category]) grouped[tool.category] = [];
      grouped[tool.category].push(tool);
    });

    /* Remove empty categories */
    Object.keys(grouped).forEach(cat => {
      if (grouped[cat].length === 0) delete grouped[cat];
    });

    /* Build HTML */
    let html = '';
    let sectionNum = 0;

    Object.entries(grouped).forEach(([catKey, tools]) => {
      sectionNum++;
      const label = state.categoriesFr[catKey] || catKey;

      html += `<section class="cat">`;
      html += `<div class="cat__meta">`;
      html += `<span class="cat__num">§${String(sectionNum).padStart(2, '0')}</span>`;
      html += `<h2 class="cat__title">${esc(label)}</h2>`;
      html += `<span class="cat__count"><span class="cat__count-n">${tools.length}</span> outil${tools.length > 1 ? 's' : ''}</span>`;
      html += `</div>`;
      html += `<div class="cat__list">`;
      tools.forEach(tool => {
        html += buildToolRow(tool);
      });
      html += `</div>`;
      html += `</section>`;
    });

    container.innerHTML = html;
  }

  function updateResultCount() {
    const filtered = getFilteredTools();
    const verified = filtered.filter(t => t.status === 'verified').length;
    $('#resultCount').textContent =
      `${filtered.length} outil${filtered.length !== 1 ? 's' : ''} · ${verified} vérifié${verified !== 1 ? 's' : ''}`;
  }

  /* ── Reset ──────────────────────────────── */
  function setupReset() {
    $('#resetFilters').addEventListener('click', () => {
      state.activeStatus = 'all';
      refreshFiltersAndRender();
    });
  }

  /* ── Theme Toggle ───────────────────────── */
  function setupThemeToggle() {
    const btn = $('#theme-toggle');
    if (!btn) return;

    const stored = localStorage.getItem('hv-theme');
    const osLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    let theme = stored || (osLight ? 'light' : 'dark');

    function applyTheme(t) {
      theme = t;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('hv-theme', theme);
      const bodyStyle = document.body.style;
      if (theme === 'light') {
        bodyStyle.setProperty('--bg-primary', '#ffffff');
        bodyStyle.setProperty('--bg-secondary', '#f6f8fa');
        bodyStyle.setProperty('--bg-tertiary', '#f0f2f5');
        bodyStyle.setProperty('--border-default', '#d0d7de');
        bodyStyle.setProperty('--border-subtle', '#e8ecf0');
        bodyStyle.setProperty('--text-primary', '#1f2328');
        bodyStyle.setProperty('--text-secondary', '#656d76');
        bodyStyle.setProperty('--text-tertiary', '#8b949e');
        bodyStyle.setProperty('--text-muted', '#afb8c1');
        document.querySelector('.header').style.background = 'rgba(255,255,255,0.88)';
      } else {
        bodyStyle.removeProperty('--bg-primary');
        bodyStyle.removeProperty('--bg-secondary');
        bodyStyle.removeProperty('--bg-tertiary');
        bodyStyle.removeProperty('--border-default');
        bodyStyle.removeProperty('--border-subtle');
        bodyStyle.removeProperty('--text-primary');
        bodyStyle.removeProperty('--text-secondary');
        bodyStyle.removeProperty('--text-tertiary');
        bodyStyle.removeProperty('--text-muted');
        document.querySelector('.header').style.background = '';
      }
    }

    applyTheme(theme);
    btn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  }

  /* ── Init ───────────────────────────────── */
  async function init() {
    try {
      const res = await fetch('data/tools.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      state.tools = data.tools || [];
      state.meta = data.meta || {};
      state.categoriesFr = data.categories_fr || {};
      state.statuses = data.statuses || {};

      /* Sort by added date (newest first) */
      state.tools.sort((a, b) => new Date(b.added) - new Date(a.added));

      renderStats();
      renderCounter();
      renderStatusChips();
      renderSections();
      updateResultCount();
      setupReset();
      setupThemeToggle();

    } catch (err) {
      $('#categoriesContainer').innerHTML = `
        <div class="empty-state">
          <p>Impossible de charger les données.</p>
        </div>
      `;
      console.error('Hermes Vault:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
