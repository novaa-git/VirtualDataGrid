(function (global) {
  'use strict';

  const STYLE_ID = 'vdg-component-styles';

  const THEMES = {
    light: {
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#f8fafc',
      '--vdg-surface-hover': '#f1f5f9',
      '--vdg-border': '#e2e8f0',
      '--vdg-border-strong': '#cbd5e1',
      '--vdg-text': '#0f172a',
      '--vdg-text-muted': '#64748b',
      '--vdg-header-bg': '#1e293b',
      '--vdg-header-text': '#f8fafc',
      '--vdg-header-hover': '#334155',
      '--vdg-primary': '#2563eb',
      '--vdg-primary-hover': '#1d4ed8',
      '--vdg-primary-soft': '#eff6ff',
      '--vdg-selected-bg': '#dbeafe',
      '--vdg-focus-ring': '#3b82f6',
      '--vdg-badge-bg': '#e2e8f0',
      '--vdg-badge-text': '#334155',
      '--vdg-shadow': '0 4px 16px rgba(15, 23, 42, 0.06)'
    },
    dark: {
      '--vdg-bg': '#0f172a',
      '--vdg-surface': '#1e293b',
      '--vdg-surface-hover': '#334155',
      '--vdg-border': '#334155',
      '--vdg-border-strong': '#475569',
      '--vdg-text': '#f1f5f9',
      '--vdg-text-muted': '#94a3b8',
      '--vdg-header-bg': '#020617',
      '--vdg-header-text': '#f8fafc',
      '--vdg-header-hover': '#1e293b',
      '--vdg-primary': '#3b82f6',
      '--vdg-primary-hover': '#60a5fa',
      '--vdg-primary-soft': 'rgba(59, 130, 246, 0.16)',
      '--vdg-selected-bg': 'rgba(59, 130, 246, 0.25)',
      '--vdg-focus-ring': '#60a5fa',
      '--vdg-badge-bg': '#334155',
      '--vdg-badge-text': '#e2e8f0',
      '--vdg-shadow': '0 6px 20px rgba(0, 0, 0, 0.35)'
    },
    emerald: {
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#f0fdf4',
      '--vdg-surface-hover': '#dcfce7',
      '--vdg-border': '#bbf7d0',
      '--vdg-border-strong': '#86efac',
      '--vdg-text': '#064e3b',
      '--vdg-text-muted': '#047857',
      '--vdg-header-bg': '#065f46',
      '--vdg-header-text': '#ecfdf5',
      '--vdg-header-hover': '#047857',
      '--vdg-primary': '#059669',
      '--vdg-primary-hover': '#047857',
      '--vdg-primary-soft': '#ecfdf5',
      '--vdg-selected-bg': '#d1fae5',
      '--vdg-focus-ring': '#10b981',
      '--vdg-badge-bg': '#d1fae5',
      '--vdg-badge-text': '#065f46',
      '--vdg-shadow': '0 4px 16px rgba(6, 78, 59, 0.08)'
    },
    purple: {
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#faf5ff',
      '--vdg-surface-hover': '#f3e8ff',
      '--vdg-border': '#e9d5ff',
      '--vdg-border-strong': '#d8b4fe',
      '--vdg-text': '#3b0764',
      '--vdg-text-muted': '#6b21a8',
      '--vdg-header-bg': '#4c1d95',
      '--vdg-header-text': '#faf5ff',
      '--vdg-header-hover': '#5b21b6',
      '--vdg-primary': '#7c3aed',
      '--vdg-primary-hover': '#6d28d9',
      '--vdg-primary-soft': '#f5f3ff',
      '--vdg-selected-bg': '#ede9fe',
      '--vdg-focus-ring': '#8b5cf6',
      '--vdg-badge-bg': '#ede9fe',
      '--vdg-badge-text': '#5b21b6',
      '--vdg-shadow': '0 4px 16px rgba(76, 29, 149, 0.08)'
    }
  };

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .vdg-root {
        --vdg-bg: #ffffff;
        --vdg-surface: #f8fafc;
        --vdg-surface-hover: #f1f5f9;
        --vdg-border: #e2e8f0;
        --vdg-border-strong: #cbd5e1;
        --vdg-text: #0f172a;
        --vdg-text-muted: #64748b;
        --vdg-header-bg: #1e293b;
        --vdg-header-text: #f8fafc;
        --vdg-header-hover: #334155;
        --vdg-primary: #2563eb;
        --vdg-primary-hover: #1d4ed8;
        --vdg-primary-soft: #eff6ff;
        --vdg-selected-bg: #dbeafe;
        --vdg-focus-ring: #3b82f6;
        --vdg-badge-bg: #e2e8f0;
        --vdg-badge-text: #334155;
        --vdg-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);

        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        border: 1px solid var(--vdg-border);
        border-radius: 10px;
        box-shadow: var(--vdg-shadow);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        user-select: none;
        box-sizing: border-box;
      }
      .vdg-root *, .vdg-root *::before, .vdg-root *::after {
        box-sizing: border-box;
      }

      /* Toolbar */
      .vdg-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        justify-content: space-between;
        padding: 12px 14px;
        background: var(--vdg-surface);
        border-bottom: 1px solid var(--vdg-border);
      }
      .vdg-toolbar-group {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .vdg-input, .vdg-select {
        height: 34px;
        padding: 0 10px;
        border: 1px solid var(--vdg-border-strong);
        border-radius: 6px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13px;
        outline: none;
      }
      .vdg-input:focus, .vdg-select:focus {
        border-color: var(--vdg-primary);
        box-shadow: 0 0 0 2px var(--vdg-primary-soft);
      }
      .vdg-btn {
        height: 34px;
        padding: 0 12px;
        border: 1px solid var(--vdg-border-strong);
        border-radius: 6px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: all 0.15s;
      }
      .vdg-btn:hover {
        background: var(--vdg-surface-hover);
      }
      .vdg-btn-primary {
        background: var(--vdg-primary);
        border-color: var(--vdg-primary);
        color: #ffffff;
      }
      .vdg-btn-primary:hover {
        background: var(--vdg-primary-hover);
      }

      /* Column Manager Dropdown */
      .vdg-col-menu-wrap {
        position: relative;
      }
      .vdg-col-dropdown {
        position: absolute;
        top: 38px;
        right: 0;
        min-width: 220px;
        background: var(--vdg-bg);
        border: 1px solid var(--vdg-border-strong);
        border-radius: 8px;
        box-shadow: var(--vdg-shadow);
        padding: 8px;
        z-index: 50;
        display: none;
        flex-direction: column;
        gap: 6px;
      }
      .vdg-col-dropdown.open {
        display: flex;
      }
      .vdg-col-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        padding: 4px 6px;
        border-radius: 4px;
        cursor: pointer;
      }
      .vdg-col-item:hover {
        background: var(--vdg-surface-hover);
      }

      /* Scroll Container */
      .vdg-scroll-x {
        overflow-x: auto;
        display: flex;
        flex-direction: column;
      }

      /* Header */
      .vdg-header {
        display: flex;
        background: var(--vdg-header-bg);
        color: var(--vdg-header-text);
        font-weight: 600;
        font-size: 13px;
        border-bottom: 1px solid var(--vdg-border-strong);
        min-width: max-content;
      }
      .vdg-hcell {
        position: relative;
        display: flex;
        align-items: center;
        padding: 0 12px;
        height: 42px;
        flex-shrink: 0;
        border-right: 1px solid rgba(255,255,255,0.1);
        cursor: pointer;
        transition: background 0.15s;
      }
      .vdg-hcell:hover {
        background: var(--vdg-header-hover);
      }
      .vdg-hcell.drag-over-left {
        box-shadow: inset 3px 0 0 var(--vdg-focus-ring);
      }
      .vdg-hcell.drag-over-right {
        box-shadow: inset -3px 0 0 var(--vdg-focus-ring);
      }
      .vdg-drag-handle {
        cursor: grab;
        opacity: 0.6;
        margin-right: 6px;
        font-size: 14px;
      }
      .vdg-drag-handle:hover {
        opacity: 1;
      }
      .vdg-htitle {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .vdg-sort-icon {
        margin-left: 6px;
        font-size: 11px;
        opacity: 0.85;
      }
      .vdg-resizer {
        position: absolute;
        right: 0;
        top: 0;
        width: 6px;
        height: 100%;
        cursor: col-resize;
        z-index: 5;
      }
      .vdg-resizer:hover {
        background: var(--vdg-focus-ring);
      }

      /* Viewport & Fixed Row Height Virtual Scroll */
      .vdg-viewport {
        overflow-y: auto;
        position: relative;
        min-width: max-content;
        outline: none;
      }
      .vdg-phantom {
        position: relative;
        width: 100%;
      }
      .vdg-content {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        will-change: transform;
      }
      .vdg-row {
        display: flex;
        align-items: center;
        border-bottom: 1px solid var(--vdg-border);
        background: var(--vdg-bg);
        font-size: 13.5px;
        transition: background 0.1s;
      }
      .vdg-row:hover {
        background: var(--vdg-surface-hover);
      }
      .vdg-row.selected {
        background: var(--vdg-selected-bg);
      }
      .vdg-cell {
        display: flex;
        align-items: center;
        height: 100%;
        padding: 0 12px;
        flex-shrink: 0;
        border-right: 1px solid var(--vdg-border);
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .vdg-cell-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        width: 100%;
      }
      .vdg-cell.focused {
        outline: 2px solid var(--vdg-focus-ring);
        outline-offset: -2px;
        background: var(--vdg-primary-soft);
      }
      .vdg-edit-input {
        width: 100%;
        height: 28px;
        padding: 0 6px;
        border: 1px solid var(--vdg-primary);
        border-radius: 4px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13.5px;
        outline: none;
      }

      /* Footer / Statusbar */
      .vdg-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        background: var(--vdg-surface);
        border-top: 1px solid var(--vdg-border);
        font-size: 12.5px;
        color: var(--vdg-text-muted);
      }
      .vdg-badge {
        background: var(--vdg-badge-bg);
        color: var(--vdg-badge-text);
        padding: 2px 8px;
        border-radius: 999px;
        font-weight: 600;
        font-size: 12px;
      }
      .vdg-page-controls {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .vdg-empty {
        padding: 40px;
        text-align: center;
        color: var(--vdg-text-muted);
        font-size: 14px;
      }
    `;
    document.head.appendChild(style);
  }

  class VirtualDataGrid {
    constructor(selector, options = {}) {
      injectStyles();

      this.container = typeof selector === 'string'
        ? document.querySelector(selector)
        : selector;

      if (!this.container) {
        throw new Error('VirtualDataGrid: Hedef container bulunamadı.');
      }

      this.options = Object.assign({
        columns: [],
        data: [],
        rowHeight: 40,          // Sabit satır yüksekliği (px)
        viewportHeight: 440,    // Görünür tablo alanı yüksekliği (px)
        bufferRows: 6,          // Kaydırma tampon satır sayısı
        selectable: true,
        searchable: true,
        exportable: true,
        importable: true,
        pagination: false,
        pageSize: 500,
        theme: 'light',         // 'light' | 'dark' | 'emerald' | 'purple'
        customTheme: null,      // Özel CSS değişkenleri objesi
        storageKey: null,
        onCellEdit: null,
        onSelectionChange: null,
        onRowClick: null
      }, options);

      this.rowHeight = Number(this.options.rowHeight) || 40;
      this.rawData = Array.isArray(this.options.data) ? [...this.options.data] : [];
      this.filteredData = [...this.rawData];
      this.selectedIds = new Set();

      this.sortKey = null;
      this.sortDir = 'asc';
      this.searchQuery = '';
      this.pageSize = this.options.pagination ? this.options.pageSize : 0;
      this.currentPage = 1;

      this.focusedRow = -1;
      this.focusedCol = -1;
      this.editingCell = null;

      this._initColumns(this.options.columns);
      this._buildDOM();
      this.setTheme(this.options.theme, this.options.customTheme);
      this._bindEvents();
      this._applyFilterAndSort();
    }

    _initColumns(cols) {
      let prepared = cols.map((c, idx) => ({
        key: c.key,
        title: c.title || c.key,
        width: parseInt(c.width, 10) || 150,
        sortable: c.sortable !== false,
        editable: Boolean(c.editable),
        visible: c.visible !== false,
        align: c.align || 'left',
        formatter: typeof c.formatter === 'function' ? c.formatter : null,
        _order: idx
      }));

      if (this.options.storageKey) {
        try {
          const saved = JSON.parse(localStorage.getItem(this.options.storageKey));
          if (saved && Array.isArray(saved)) {
            const map = new Map(prepared.map(c => [c.key, c]));
            const ordered = [];
            saved.forEach(s => {
              if (map.has(s.key)) {
                const col = map.get(s.key);
                col.width = s.width || col.width;
                col.visible = s.visible !== undefined ? s.visible : col.visible;
                ordered.push(col);
                map.delete(s.key);
              }
            });
            map.forEach(col => ordered.push(col));
            prepared = ordered;
          }
        } catch (e) {}
      }

      this.initialColumns = JSON.parse(JSON.stringify(cols));
      this.columns = prepared;
    }

    _saveState() {
      if (!this.options.storageKey) return;
      try {
        const state = this.columns.map(c => ({
          key: c.key,
          width: c.width,
          visible: c.visible
        }));
        localStorage.setItem(this.options.storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    setTheme(themeName = 'light', customVars = null) {
      const base = THEMES[themeName] || THEMES.light;
      const merged = Object.assign({}, base, customVars || {});
      Object.entries(merged).forEach(([prop, val]) => {
        this.root.style.setProperty(prop, val);
      });
      this.options.theme = themeName;
      if (customVars) this.options.customTheme = customVars;
    }

    setRowHeight(height) {
      const h = parseInt(height, 10);
      if (!h || h < 24) return;
      this.rowHeight = h;
      this._updateVirtualMetrics();
      this._renderVisibleRows();
    }

    _buildDOM() {
      this.container.innerHTML = '';
      this.root = document.createElement('div');
      this.root.className = 'vdg-root';

      // Toolbar
      const toolbar = document.createElement('div');
      toolbar.className = 'vdg-toolbar';

      const leftGroup = document.createElement('div');
      leftGroup.className = 'vdg-toolbar-group';

      if (this.options.searchable) {
        this.searchInput = document.createElement('input');
        this.searchInput.type = 'text';
        this.searchInput.className = 'vdg-input';
        this.searchInput.placeholder = 'Kayıtlarda ara...';
        leftGroup.appendChild(this.searchInput);
      }

      this.modeSelect = document.createElement('select');
      this.modeSelect.className = 'vdg-select';
      this.modeSelect.innerHTML = `
        <option value="0">Sanal Kaydırma (Tümü)</option>
        <option value="250">Sayfa: 250 Kayıt</option>
        <option value="500">Sayfa: 500 Kayıt</option>
        <option value="1000">Sayfa: 1000 Kayıt</option>
      `;
      this.modeSelect.value = String(this.pageSize || 0);
      leftGroup.appendChild(this.modeSelect);

      const rightGroup = document.createElement('div');
      rightGroup.className = 'vdg-toolbar-group';

      // Column Manager
      const colWrap = document.createElement('div');
      colWrap.className = 'vdg-col-menu-wrap';
      this.colBtn = document.createElement('button');
      this.colBtn.type = 'button';
      this.colBtn.className = 'vdg-btn';
      this.colBtn.textContent = 'Sütunlar ▾';
      this.colDropdown = document.createElement('div');
      this.colDropdown.className = 'vdg-col-dropdown';
      colWrap.appendChild(this.colBtn);
      colWrap.appendChild(this.colDropdown);
      rightGroup.appendChild(colWrap);

      if (this.options.importable) {
        this.fileInput = document.createElement('input');
        this.fileInput.type = 'file';
        this.fileInput.accept = '.json';
        this.fileInput.style.display = 'none';
        this.importBtn = document.createElement('button');
        this.importBtn.type = 'button';
        this.importBtn.className = 'vdg-btn';
        this.importBtn.textContent = 'JSON Yükle';
        rightGroup.appendChild(this.fileInput);
        rightGroup.appendChild(this.importBtn);
      }

      if (this.options.exportable) {
        this.exportBtn = document.createElement('button');
        this.exportBtn.type = 'button';
        this.exportBtn.className = 'vdg-btn vdg-btn-primary';
        this.exportBtn.textContent = 'CSV İndir';
        rightGroup.appendChild(this.exportBtn);
      }

      toolbar.appendChild(leftGroup);
      toolbar.appendChild(rightGroup);
      this.root.appendChild(toolbar);

      // Table Scroll X
      this.scrollX = document.createElement('div');
      this.scrollX.className = 'vdg-scroll-x';

      this.headerEl = document.createElement('div');
      this.headerEl.className = 'vdg-header';

      this.viewportEl = document.createElement('div');
      this.viewportEl.className = 'vdg-viewport';
      this.viewportEl.tabIndex = 0;
      this.viewportEl.style.height = `${this.options.viewportHeight}px`;

      this.phantomEl = document.createElement('div');
      this.phantomEl.className = 'vdg-phantom';

      this.contentEl = document.createElement('div');
      this.contentEl.className = 'vdg-content';

      this.phantomEl.appendChild(this.contentEl);
      this.viewportEl.appendChild(this.phantomEl);
      this.scrollX.appendChild(this.headerEl);
      this.scrollX.appendChild(this.viewportEl);
      this.root.appendChild(this.scrollX);

      // Footer
      this.footerEl = document.createElement('div');
      this.footerEl.className = 'vdg-footer';
      this.statsEl = document.createElement('div');
      this.pageControlsEl = document.createElement('div');
      this.pageControlsEl.className = 'vdg-page-controls';
      this.footerEl.appendChild(this.statsEl);
      this.footerEl.appendChild(this.pageControlsEl);
      this.root.appendChild(this.footerEl);

      this.container.appendChild(this.root);
      this._renderColumnMenu();
      this._renderHeader();
    }

    _getVisibleColumns() {
      return this.columns.filter(c => c.visible);
    }

    _renderColumnMenu() {
      this.colDropdown.innerHTML = '';
      this.columns.forEach(col => {
        const label = document.createElement('label');
        label.className = 'vdg-col-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = col.visible;
        cb.addEventListener('change', () => {
          const visibleCount = this._getVisibleColumns().length;
          if (!cb.checked && visibleCount <= 1) {
            cb.checked = true;
            return;
          }
          col.visible = cb.checked;
          this._saveState();
          this._renderHeader();
          this._renderVisibleRows();
        });
        label.appendChild(cb);
        label.appendChild(document.createTextNode(col.title));
        this.colDropdown.appendChild(label);
      });

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'vdg-btn';
      resetBtn.style.marginTop = '4px';
      resetBtn.style.justifyContent = 'center';
      resetBtn.textContent = 'Varsayılana Sıfırla';
      resetBtn.addEventListener('click', () => {
        if (this.options.storageKey) localStorage.removeItem(this.options.storageKey);
        this._initColumns(this.initialColumns);
        this._renderColumnMenu();
        this._renderHeader();
        this._renderVisibleRows();
      });
      this.colDropdown.appendChild(resetBtn);
    }

    _renderHeader() {
      this.headerEl.innerHTML = '';
      const visibleCols = this._getVisibleColumns();

      if (this.options.selectable) {
        const checkCell = document.createElement('div');
        checkCell.className = 'vdg-hcell';
        checkCell.style.width = '44px';
        checkCell.style.justifyContent = 'center';

        this.selectAllCb = document.createElement('input');
        this.selectAllCb.type = 'checkbox';
        this.selectAllCb.addEventListener('change', () => {
          const pageRows = this._getCurrentSlice();
          if (this.selectAllCb.checked) {
            pageRows.forEach((r, idx) => this.selectedIds.add(this._getRowId(r, idx)));
          } else {
            pageRows.forEach((r, idx) => this.selectedIds.delete(this._getRowId(r, idx)));
          }
          this._renderVisibleRows();
          this._updateStats();
          if (typeof this.options.onSelectionChange === 'function') {
            this.options.onSelectionChange(this.getSelectedRows());
          }
        });
        checkCell.appendChild(this.selectAllCb);
        this.headerEl.appendChild(checkCell);
      }

      visibleCols.forEach(col => {
        const hcell = document.createElement('div');
        hcell.className = 'vdg-hcell';
        hcell.style.width = `${col.width}px`;
        hcell.draggable = true;
        hcell.dataset.key = col.key;

        const handle = document.createElement('span');
        handle.className = 'vdg-drag-handle';
        handle.textContent = '⋮⋮';
        hcell.appendChild(handle);

        const title = document.createElement('span');
        title.className = 'vdg-htitle';
        title.textContent = col.title;
        hcell.appendChild(title);

        if (col.sortable) {
          const sortIcon = document.createElement('span');
          sortIcon.className = 'vdg-sort-icon';
          if (this.sortKey === col.key) {
            sortIcon.textContent = this.sortDir === 'asc' ? '▲' : '▼';
          } else {
            sortIcon.textContent = '⇅';
            sortIcon.style.opacity = '0.35';
          }
          hcell.appendChild(sortIcon);

          hcell.addEventListener('click', (e) => {
            if (e.target.classList.contains('vdg-resizer')) return;
            if (this.sortKey === col.key) {
              this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
            } else {
              this.sortKey = col.key;
              this.sortDir = 'asc';
            }
            this._renderHeader();
            this._applyFilterAndSort();
          });
        }

        // Column Drag & Drop Reorder
        hcell.addEventListener('dragstart', (e) => {
          this.draggedColKey = col.key;
          e.dataTransfer.effectAllowed = 'move';
        });

        hcell.addEventListener('dragover', (e) => {
          e.preventDefault();
          if (!this.draggedColKey || this.draggedColKey === col.key) return;
          const rect = hcell.getBoundingClientRect();
          const mid = rect.left + rect.width / 2;
          hcell.classList.remove('drag-over-left', 'drag-over-right');
          if (e.clientX < mid) {
            hcell.classList.add('drag-over-left');
          } else {
            hcell.classList.add('drag-over-right');
          }
        });

        hcell.addEventListener('dragleave', () => {
          hcell.classList.remove('drag-over-left', 'drag-over-right');
        });

        hcell.addEventListener('drop', (e) => {
          e.preventDefault();
          const insertAfter = hcell.classList.contains('drag-over-right');
          hcell.classList.remove('drag-over-left', 'drag-over-right');
          if (!this.draggedColKey || this.draggedColKey === col.key) return;

          const fromIdx = this.columns.findIndex(c => c.key === this.draggedColKey);
          const [moved] = this.columns.splice(fromIdx, 1);
          let toIdx = this.columns.findIndex(c => c.key === col.key);
          if (insertAfter) toIdx += 1;
          this.columns.splice(toIdx, 0, moved);

          this.draggedColKey = null;
          this._saveState();
          this._renderColumnMenu();
          this._renderHeader();
          this._renderVisibleRows();
        });

        // Column Resizer
        const resizer = document.createElement('div');
        resizer.className = 'vdg-resizer';
        resizer.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          e.preventDefault();
          const startX = e.clientX;
          const startWidth = col.width;

          const onMouseMove = (moveEvt) => {
            const newWidth = Math.max(60, startWidth + (moveEvt.clientX - startX));
            col.width = newWidth;
            hcell.style.width = `${newWidth}px`;
            this._renderVisibleRows();
          };

          const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            this._saveState();
          };

          document.addEventListener('mousemove', onMouseMove);
          document.addEventListener('mouseup', onMouseUp);
        });
        hcell.appendChild(resizer);

        this.headerEl.appendChild(hcell);
      });
    }

    _getRowId(row, fallbackIdx) {
      return row.id !== undefined && row.id !== null ? row.id : fallbackIdx;
    }

    _getCurrentSlice() {
      if (!this.pageSize || this.pageSize <= 0) {
        return this.filteredData;
      }
      const start = (this.currentPage - 1) * this.pageSize;
      return this.filteredData.slice(start, start + this.pageSize);
    }

    _applyFilterAndSort() {
      const q = this.searchQuery.trim().toLowerCase();
      if (!q) {
        this.filteredData = [...this.rawData];
      } else {
        this.filteredData = this.rawData.filter(row => {
          return this.columns.some(col => {
            const val = row[col.key];
            return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
          });
        });
      }

      if (this.sortKey) {
        const key = this.sortKey;
        const dir = this.sortDir === 'asc' ? 1 : -1;
        this.filteredData.sort((a, b) => {
          const va = a[key];
          const vb = b[key];
          if (va === vb) return 0;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          if (typeof va === 'number' && typeof vb === 'number') {
            return (va - vb) * dir;
          }
          return String(va).localeCompare(String(vb), 'tr', { numeric: true }) * dir;
        });
      }

      this.currentPage = 1;
      this.viewportEl.scrollTop = 0;
      this._updateVirtualMetrics();
      this._renderVisibleRows();
      this._updateStats();
    }

    _updateVirtualMetrics() {
      const slice = this._getCurrentSlice();
      const totalHeight = slice.length * this.rowHeight;
      this.phantomEl.style.height = `${totalHeight}px`;
    }

    _renderVisibleRows() {
      const slice = this._getCurrentSlice();
      const totalRows = slice.length;

      if (totalRows === 0) {
        this.contentEl.style.transform = 'translateY(0px)';
        this.contentEl.innerHTML = '<div class="vdg-empty">Görüntülenecek kayıt bulunamadı.</div>';
        return;
      }

      const scrollTop = this.viewportEl.scrollTop;
      const viewportHeight = this.viewportEl.clientHeight || this.options.viewportHeight;

      const visibleCount = Math.ceil(viewportHeight / this.rowHeight);
      const startIndex = Math.max(0, Math.floor(scrollTop / this.rowHeight) - this.options.bufferRows);
      const endIndex = Math.min(totalRows, startIndex + visibleCount + this.options.bufferRows * 2);

      const offsetY = startIndex * this.rowHeight;
      this.contentEl.style.transform = `translateY(${offsetY}px)`;

      const visibleCols = this._getVisibleColumns();
      const fragment = document.createDocumentFragment();

      for (let i = startIndex; i < endIndex; i++) {
        const row = slice[i];
        const rowId = this._getRowId(row, i);
        const isSelected = this.selectedIds.has(rowId);

        const rowEl = document.createElement('div');
        rowEl.className = 'vdg-row' + (isSelected ? ' selected' : '');
        rowEl.style.height = `${this.rowHeight}px`;

        if (this.options.selectable) {
          const checkCell = document.createElement('div');
          checkCell.className = 'vdg-cell';
          checkCell.style.width = '44px';
          checkCell.style.justifyContent = 'center';

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = isSelected;
          cb.addEventListener('change', (e) => {
            e.stopPropagation();
            this._toggleRowSelection(rowId);
          });
          checkCell.appendChild(cb);
          rowEl.appendChild(checkCell);
        }

        visibleCols.forEach((col, cIdx) => {
          const cell = document.createElement('div');
          cell.className = 'vdg-cell';
          if (this.focusedRow === i && this.focusedCol === cIdx) {
            cell.classList.add('focused');
          }
          cell.style.width = `${col.width}px`;
          cell.style.justifyContent = col.align === 'right' ? 'flex-end' : (col.align === 'center' ? 'center' : 'flex-start');

          const isEditing = this.editingCell && this.editingCell.rowIndex === i && this.editingCell.colKey === col.key;

          if (isEditing && col.editable) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'vdg-edit-input';
            input.value = row[col.key] ?? '';

            const commit = () => {
              const oldVal = row[col.key];
              const newVal = typeof oldVal === 'number' && !isNaN(Number(input.value)) && input.value.trim() !== ''
                ? Number(input.value)
                : input.value;
              row[col.key] = newVal;
              this.editingCell = null;
              this._renderVisibleRows();
              if (typeof this.options.onCellEdit === 'function') {
                this.options.onCellEdit({ row, key: col.key, oldValue: oldVal, newValue: newVal });
              }
            };

            input.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commit();
              } else if (e.key === 'Escape') {
                this.editingCell = null;
                this._renderVisibleRows();
              }
            });
            input.addEventListener('blur', commit);
            cell.appendChild(input);
            setTimeout(() => input.focus(), 0);
          } else {
            const span = document.createElement('span');
            span.className = 'vdg-cell-text';
            span.style.textAlign = col.align;
            const rawVal = row[col.key];
            span.textContent = col.formatter ? col.formatter(rawVal, row) : (rawVal ?? '');
            cell.appendChild(span);

            cell.addEventListener('click', () => {
              this.focusedRow = i;
              this.focusedCol = cIdx;
              this._renderVisibleRows();
              if (typeof this.options.onRowClick === 'function') {
                this.options.onRowClick(row, i);
              }
            });

            if (col.editable) {
              cell.addEventListener('dblclick', () => {
                this.editingCell = { rowIndex: i, colKey: col.key };
                this._renderVisibleRows();
              });
            }
          }

          rowEl.appendChild(cell);
        });

        fragment.appendChild(rowEl);
      }

      this.contentEl.innerHTML = '';
      this.contentEl.appendChild(fragment);
    }

    _toggleRowSelection(rowId) {
      if (this.selectedIds.has(rowId)) {
        this.selectedIds.delete(rowId);
      } else {
        this.selectedIds.add(rowId);
      }
      this._renderVisibleRows();
      this._updateStats();
      if (typeof this.options.onSelectionChange === 'function') {
        this.options.onSelectionChange(this.getSelectedRows());
      }
    }

    _updateStats() {
      const total = this.rawData.length;
      const filtered = this.filteredData.length;
      const selected = this.selectedIds.size;

      this.statsEl.innerHTML = `
        Toplam: <span class="vdg-badge">${total.toLocaleString('tr-TR')}</span>
        &nbsp;|&nbsp; Gösterilen: <span class="vdg-badge">${filtered.toLocaleString('tr-TR')}</span>
        &nbsp;|&nbsp; Seçili: <span class="vdg-badge">${selected.toLocaleString('tr-TR')}</span>
        &nbsp;|&nbsp; Satır Yüksekliği: <span class="vdg-badge">${this.rowHeight}px</span>
      `;

      this.pageControlsEl.innerHTML = '';
      if (this.pageSize && this.pageSize > 0) {
        const totalPages = Math.max(1, Math.ceil(filtered / this.pageSize));
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'vdg-btn';
        prevBtn.textContent = '‹ Önceki';
        prevBtn.disabled = this.currentPage <= 1;
        prevBtn.addEventListener('click', () => {
          if (this.currentPage > 1) {
            this.currentPage--;
            this.viewportEl.scrollTop = 0;
            this._updateVirtualMetrics();
            this._renderVisibleRows();
            this._updateStats();
          }
        });

        const pageInfo = document.createElement('span');
        pageInfo.textContent = `Sayfa ${this.currentPage} / ${totalPages}`;

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'vdg-btn';
        nextBtn.textContent = 'Sonraki ›';
        nextBtn.disabled = this.currentPage >= totalPages;
        nextBtn.addEventListener('click', () => {
          if (this.currentPage < totalPages) {
            this.currentPage++;
            this.viewportEl.scrollTop = 0;
            this._updateVirtualMetrics();
            this._renderVisibleRows();
            this._updateStats();
          }
        });

        this.pageControlsEl.appendChild(prevBtn);
        this.pageControlsEl.appendChild(pageInfo);
        this.pageControlsEl.appendChild(nextBtn);
      }
    }

    _bindEvents() {
      let ticking = false;
      this.viewportEl.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            this._renderVisibleRows();
            ticking = false;
          });
          ticking = true;
        }
      });

      if (this.searchInput) {
        let timer = null;
        this.searchInput.addEventListener('input', () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            this.searchQuery = this.searchInput.value;
            this._applyFilterAndSort();
          }, 150);
        });
      }

      this.modeSelect.addEventListener('change', () => {
        this.pageSize = parseInt(this.modeSelect.value, 10) || 0;
        this.currentPage = 1;
        this.viewportEl.scrollTop = 0;
        this._updateVirtualMetrics();
        this._renderVisibleRows();
        this._updateStats();
      });

      this.colBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.colDropdown.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!this.colDropdown.contains(e.target) && e.target !== this.colBtn) {
          this.colDropdown.classList.remove('open');
        }
      });

      if (this.importBtn && this.fileInput) {
        this.importBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (evt) => {
            try {
              const parsed = JSON.parse(evt.target.result);
              if (Array.isArray(parsed)) {
                this.setData(parsed);
              } else if (parsed && Array.isArray(parsed.data)) {
                if (Array.isArray(parsed.columns)) {
                  this.setColumns(parsed.columns);
                }
                this.setData(parsed.data);
              }
            } catch (err) {
              alert('Geçersiz JSON dosyası.');
            }
          };
          reader.readAsText(file);
          this.fileInput.value = '';
        });
      }

      if (this.exportBtn) {
        this.exportBtn.addEventListener('click', () => this.exportCSV());
      }

      // Keyboard Navigation
      this.viewportEl.addEventListener('keydown', (e) => {
        if (this.editingCell) return;
        const slice = this._getCurrentSlice();
        const visibleCols = this._getVisibleColumns();
        if (!slice.length || !visibleCols.length) return;

        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(e.key)) {
          e.preventDefault();
        } else {
          return;
        }

        if (this.focusedRow < 0) this.focusedRow = 0;
        if (this.focusedCol < 0) this.focusedCol = 0;

        if (e.key === 'ArrowDown') {
          this.focusedRow = Math.min(slice.length - 1, this.focusedRow + 1);
        } else if (e.key === 'ArrowUp') {
          this.focusedRow = Math.max(0, this.focusedRow - 1);
        } else if (e.key === 'ArrowRight') {
          this.focusedCol = Math.min(visibleCols.length - 1, this.focusedCol + 1);
        } else if (e.key === 'ArrowLeft') {
          this.focusedCol = Math.max(0, this.focusedCol - 1);
        } else if (e.key === 'Enter') {
          const col = visibleCols[this.focusedCol];
          if (col && col.editable) {
            this.editingCell = { rowIndex: this.focusedRow, colKey: col.key };
          }
        } else if (e.key === ' ') {
          const row = slice[this.focusedRow];
          if (row) {
            this._toggleRowSelection(this._getRowId(row, this.focusedRow));
            return;
          }
        }

        // Keep focused row in view
        const rowTop = this.focusedRow * this.rowHeight;
        const rowBottom = rowTop + this.rowHeight;
        const viewTop = this.viewportEl.scrollTop;
        const viewBottom = viewTop + this.viewportEl.clientHeight;

        if (rowTop < viewTop) {
          this.viewportEl.scrollTop = rowTop;
        } else if (rowBottom > viewBottom) {
          this.viewportEl.scrollTop = rowBottom - this.viewportEl.clientHeight;
        }

        this._renderVisibleRows();
      });
    }

    // Public API Methods
    setData(newData) {
      this.rawData = Array.isArray(newData) ? [...newData] : [];
      this.selectedIds.clear();
      this._applyFilterAndSort();
    }

    setColumns(newCols) {
      this._initColumns(newCols);
      this._renderColumnMenu();
      this._renderHeader();
      this._renderVisibleRows();
    }

    getSelectedRows() {
      return this.rawData.filter((r, idx) => this.selectedIds.has(this._getRowId(r, idx)));
    }

    clearSelection() {
      this.selectedIds.clear();
      this._renderVisibleRows();
      this._updateStats();
    }

    exportCSV(filename = 'tablo-verisi.csv') {
      const visibleCols = this._getVisibleColumns();
      const rowsToExport = this.selectedIds.size > 0 ? this.getSelectedRows() : this.filteredData;

      const escapeCSV = (val) => {
        const str = val === null || val === undefined ? '' : String(val);
        return `"${str.replace(/"/g, '""')}"`;
      };

      const headerLine = visibleCols.map(c => escapeCSV(c.title)).join(';');
      const dataLines = rowsToExport.map(row =>
        visibleCols.map(c => escapeCSV(row[c.key])).join(';')
      );

      const csvContent = '\uFEFF' + [headerLine, ...dataLines].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  VirtualDataGrid.THEMES = THEMES;
  global.VirtualDataGrid = VirtualDataGrid;
})(window);
