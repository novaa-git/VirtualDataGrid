/**
 * VirtualDataGrid v3.0
 * Sıfır Bağımlılıklı, Sabit Satır Yükseklikli, Temalı, Sticky Sütunlu,
 * Koşullu Renklendirmeli ve Özel Hücre Şablonlu Sanal Tablo Bileşeni
 */
(function (global) {
  'use strict';

  const THEMES = {
    light: {
      '--vdg-primary': '#2563eb',
      '--vdg-primary-hover': '#1d4ed8',
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#f8fafc',
      '--vdg-border': '#e2e8f0',
      '--vdg-text': '#0f172a',
      '--vdg-text-muted': '#64748b',
      '--vdg-header-bg': '#1e293b',
      '--vdg-header-text': '#ffffff',
      '--vdg-header-border': '#334155',
      '--vdg-row-hover': '#f1f5f9',
      '--vdg-row-selected': '#eff6ff',
      '--vdg-shadow': '0 4px 16px rgba(15, 23, 42, 0.08)'
    },
    dark: {
      '--vdg-primary': '#3b82f6',
      '--vdg-primary-hover': '#60a5fa',
      '--vdg-bg': '#0f172a',
      '--vdg-surface': '#1e293b',
      '--vdg-border': '#334155',
      '--vdg-text': '#f1f5f9',
      '--vdg-text-muted': '#94a3b8',
      '--vdg-header-bg': '#020617',
      '--vdg-header-text': '#f8fafc',
      '--vdg-header-border': '#1e293b',
      '--vdg-row-hover': '#1e293b',
      '--vdg-row-selected': '#172554',
      '--vdg-shadow': '0 6px 20px rgba(0, 0, 0, 0.45)'
    },
    emerald: {
      '--vdg-primary': '#059669',
      '--vdg-primary-hover': '#047857',
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#ecfdf5',
      '--vdg-border': '#d1fae5',
      '--vdg-text': '#064e3b',
      '--vdg-text-muted': '#047857',
      '--vdg-header-bg': '#064e3b',
      '--vdg-header-text': '#ffffff',
      '--vdg-header-border': '#065f46',
      '--vdg-row-hover': '#f0fdf4',
      '--vdg-row-selected': '#d1fae5',
      '--vdg-shadow': '0 4px 16px rgba(6, 78, 59, 0.08)'
    },
    purple: {
      '--vdg-primary': '#7c3aed',
      '--vdg-primary-hover': '#6d28d9',
      '--vdg-bg': '#ffffff',
      '--vdg-surface': '#f5f3ff',
      '--vdg-border': '#ede9fe',
      '--vdg-text': '#2e1065',
      '--vdg-text-muted': '#6d28d9',
      '--vdg-header-bg': '#3b0764',
      '--vdg-header-text': '#ffffff',
      '--vdg-header-border': '#4c1d95',
      '--vdg-row-hover': '#faf5ff',
      '--vdg-row-selected': '#ede9fe',
      '--vdg-shadow': '0 4px 16px rgba(59, 7, 100, 0.08)'
    }
  };

  function injectStyles() {
    if (document.getElementById('vdg-core-styles')) return;
    const style = document.createElement('style');
    style.id = 'vdg-core-styles';
    style.textContent = `
      .vdg-root {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        border: 1px solid var(--vdg-border);
        border-radius: 10px;
        box-shadow: var(--vdg-shadow);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        position: relative;
        box-sizing: border-box;
      }
      .vdg-root *, .vdg-root *::before, .vdg-root *::after {
        box-sizing: border-box;
      }
      .vdg-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        padding: 12px 16px;
        background: var(--vdg-surface);
        border-bottom: 1px solid var(--vdg-border);
        align-items: center;
        justify-content: space-between;
      }
      .vdg-toolbar-group {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .vdg-input, .vdg-select {
        padding: 6px 10px;
        border: 1px solid var(--vdg-border);
        border-radius: 6px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13px;
        outline: none;
      }
      .vdg-input:focus, .vdg-select:focus {
        border-color: var(--vdg-primary);
      }
      .vdg-btn {
        padding: 6px 12px;
        border: 1px solid var(--vdg-border);
        border-radius: 6px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: all 0.15s;
      }
      .vdg-btn:hover:not(:disabled) {
        border-color: var(--vdg-primary);
        color: var(--vdg-primary);
      }
      .vdg-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .vdg-btn-primary {
        background: var(--vdg-primary);
        color: #ffffff;
        border-color: var(--vdg-primary);
      }
      .vdg-btn-primary:hover:not(:disabled) {
        background: var(--vdg-primary-hover);
        color: #ffffff;
      }
      .vdg-dropdown {
        position: relative;
      }
      .vdg-dropdown-menu {
        position: absolute;
        top: calc(100% + 4px);
        right: 0;
        min-width: 210px;
        background: var(--vdg-bg);
        border: 1px solid var(--vdg-border);
        border-radius: 8px;
        box-shadow: var(--vdg-shadow);
        padding: 8px;
        z-index: 60;
        display: none;
      }
      .vdg-dropdown-menu.open {
        display: block;
      }
      .vdg-col-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 5px 6px;
        font-size: 13px;
        cursor: pointer;
        border-radius: 4px;
      }
      .vdg-col-item:hover {
        background: var(--vdg-row-hover);
      }

      /* Yatay & Dikey Ortak Kaydırma Alanı (Sticky Sütunlar İçin) */
      .vdg-scroll-container {
        width: 100%;
        overflow: auto;
        position: relative;
        outline: none;
      }
      .vdg-inner-canvas {
        position: relative;
        min-width: 100%;
      }

      /* Sticky Header */
      .vdg-header {
        position: sticky;
        top: 0;
        z-index: 30;
        display: flex;
        background: var(--vdg-header-bg);
        color: var(--vdg-header-text);
        border-bottom: 2px solid var(--vdg-header-border);
        user-select: none;
      }
      .vdg-header-cell {
        position: relative;
        display: flex;
        align-items: center;
        padding: 10px 12px;
        font-size: 13px;
        font-weight: 600;
        border-right: 1px solid var(--vdg-header-border);
        flex-shrink: 0;
        background: var(--vdg-header-bg);
        cursor: pointer;
      }
      .vdg-header-cell.vdg-sticky {
        position: sticky;
        z-index: 35;
      }
      .vdg-sticky-edge {
        box-shadow: 4px 0 8px -2px rgba(0, 0, 0, 0.18);
      }
      .vdg-drag-handle {
        cursor: grab;
        opacity: 0.55;
        margin-right: 6px;
        font-size: 12px;
      }
      .vdg-header-cell.drag-over-left {
        box-shadow: inset 3px 0 0 0 var(--vdg-primary);
      }
      .vdg-header-cell.drag-over-right {
        box-shadow: inset -3px 0 0 0 var(--vdg-primary);
      }
      .vdg-sort-icon {
        margin-left: auto;
        padding-left: 6px;
        font-size: 11px;
        opacity: 0.85;
      }
      .vdg-resizer {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        cursor: col-resize;
      }
      .vdg-resizer:hover {
        background: var(--vdg-primary);
      }

      /* Sanal Satır Katmanı */
      .vdg-body-spacer {
        position: relative;
        width: 100%;
      }
      .vdg-rows-layer {
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        will-change: transform;
      }
      .vdg-row {
        display: flex;
        border-bottom: 1px solid var(--vdg-border);
        background: var(--vdg-bg);
        transition: background-color 0.1s;
      }
      .vdg-row:hover {
        background: var(--vdg-row-hover) !important;
      }
      .vdg-row.selected {
        background: var(--vdg-row-selected) !important;
      }
      .vdg-cell {
        padding: 0 12px;
        display: flex;
        align-items: center;
        border-right: 1px solid var(--vdg-border);
        font-size: 13.5px;
        flex-shrink: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        background: inherit;
      }
      .vdg-cell.vdg-sticky {
        position: sticky;
        z-index: 15;
      }
      .vdg-cell.focused {
        outline: 2px solid var(--vdg-primary);
        outline-offset: -2px;
      }
      .vdg-cell-input {
        width: 100%;
        height: 75%;
        padding: 2px 6px;
        border: 1px solid var(--vdg-primary);
        border-radius: 4px;
        background: var(--vdg-bg);
        color: var(--vdg-text);
        font-size: 13px;
        outline: none;
      }

      /* Hazır Rozet & İlerleme Çubuğu Yardımcıları */
      .vdg-badge {
        display: inline-flex;
        align-items: center;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1.4;
      }
      .vdg-progress {
        width: 100%;
        height: 8px;
        background: var(--vdg-border);
        border-radius: 999px;
        overflow: hidden;
      }
      .vdg-progress-bar {
        height: 100%;
        border-radius: 999px;
        transition: width 0.2s;
      }

      /* Alt Bilgi & Sayfalama */
      .vdg-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 10px 16px;
        background: var(--vdg-surface);
        border-top: 1px solid var(--vdg-border);
        font-size: 12.5px;
        color: var(--vdg-text-muted);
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
      this.container = typeof selector === 'string' ? document.querySelector(selector) : selector;
      if (!this.container) throw new Error('VirtualDataGrid: Hedef element bulunamadı.');

      this.options = Object.assign({
        columns: [],
        data: [],
        rowHeight: 42,
        height: 460,
        buffer: 6,
        theme: 'light',
        customTheme: null,
        selectable: true,
        stickySelection: true,
        searchable: true,
        exportable: true,
        pageSize: 0, // 0 = Tam Sanal Kaydırma
        storageKey: null,
        rowClassName: null, // (row) => string
        rowStyle: null,     // (row) => object | cssString
        onCellEdit: null,
        onSelectionChange: null,
        onRowClick: null
      }, options);

      this.rawData = [];
      this.filteredData = [];
      this.columns = [];
      this.selectedIds = new Set();
      this.searchQuery = '';
      this.sortConfig = { key: null, direction: 'asc' };
      this.currentPage = 1;
      this.focusedCell = { rowIdx: -1, colIdx: -1 };
      this.editingCell = null;
      this.ticking = false;

      this._initColumns(this.options.columns);
      this._buildDOM();
      this.setTheme(this.options.theme, this.options.customTheme);
      this.setData(this.options.data);
      this._bindGlobalEvents();
    }

    _initColumns(cols) {
      let prepared = cols.map((c, idx) => ({
        key: c.key,
        title: c.title || c.key,
        width: parseInt(c.width, 10) || 150,
        visible: c.visible !== false,
        sortable: c.sortable !== false,
        editable: Boolean(c.editable),
        sticky: Boolean(c.sticky),
        align: c.align || 'left',
        render: typeof c.render === 'function' ? c.render : null,
        cellStyle: typeof c.cellStyle === 'function' ? c.cellStyle : null,
        cellClassName: typeof c.cellClassName === 'function' ? c.cellClassName : null,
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
                col.visible = s.visible !== false;
                if (typeof s.sticky === 'boolean') col.sticky = s.sticky;
                ordered.push(col);
                map.delete(s.key);
              }
            });
            map.forEach(c => ordered.push(c));
            prepared = ordered;
          }
        } catch (e) {}
      }

      // Sticky sütunları her zaman en sola grupla
      const stickyCols = prepared.filter(c => c.sticky);
      const normalCols = prepared.filter(c => !c.sticky);
      this.columns = [...stickyCols, ...normalCols];
      this.initialColumnsSnapshot = JSON.parse(JSON.stringify(cols));
    }

    _saveState() {
      if (!this.options.storageKey) return;
      try {
        const state = this.columns.map(c => ({
          key: c.key,
          width: c.width,
          visible: c.visible,
          sticky: c.sticky
        }));
        localStorage.setItem(this.options.storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    _buildDOM() {
      this.container.innerHTML = '';
      this.root = document.createElement('div');
      this.root.className = 'vdg-root';

      // Toolbar
      this.toolbar = document.createElement('div');
      this.toolbar.className = 'vdg-toolbar';
      this.toolbar.innerHTML = `
        <div class="vdg-toolbar-group">
          ${this.options.searchable ? '<input type="text" class="vdg-input" data-role="search" placeholder="Tabloda ara...">' : ''}
          <select class="vdg-select" data-role="pagesize" title="Görünüm Modu">
            <option value="0">Sanal Kaydırma (Tümü)</option>
            <option value="250">Sayfa: 250</option>
            <option value="1000">Sayfa: 1.000</option>
          </select>
        </div>
        <div class="vdg-toolbar-group">
          <div class="vdg-dropdown">
            <button type="button" class="vdg-btn" data-role="col-menu-btn">⚙ Sütunlar</button>
            <div class="vdg-dropdown-menu" data-role="col-menu"></div>
          </div>
          ${this.options.exportable ? '<button type="button" class="vdg-btn vdg-btn-primary" data-role="export">⬇ CSV İndir</button>' : ''}
        </div>
      `;
      this.root.appendChild(this.toolbar);

      // Scroll Container
      this.scrollContainer = document.createElement('div');
      this.scrollContainer.className = 'vdg-scroll-container';
      this.scrollContainer.style.height = `${this.options.height}px`;
      this.scrollContainer.tabIndex = 0;

      this.innerCanvas = document.createElement('div');
      this.innerCanvas.className = 'vdg-inner-canvas';

      this.headerEl = document.createElement('div');
      this.headerEl.className = 'vdg-header';

      this.bodySpacer = document.createElement('div');
      this.bodySpacer.className = 'vdg-body-spacer';

      this.rowsLayer = document.createElement('div');
      this.rowsLayer.className = 'vdg-rows-layer';

      this.bodySpacer.appendChild(this.rowsLayer);
      this.innerCanvas.appendChild(this.headerEl);
      this.innerCanvas.appendChild(this.bodySpacer);
      this.scrollContainer.appendChild(this.innerCanvas);
      this.root.appendChild(this.scrollContainer);

      // Footer
      this.footer = document.createElement('div');
      this.footer.className = 'vdg-footer';
      this.footer.innerHTML = `
        <div data-role="status">0 kayıt</div>
        <div class="vdg-toolbar-group" data-role="pagination"></div>
      `;
      this.root.appendChild(this.footer);

      this.container.appendChild(this.root);

      // Event Listeners
      const searchInput = this.toolbar.querySelector('[data-role="search"]');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value.trim().toLowerCase();
          this.currentPage = 1;
          this._applyFilterAndSort();
        });
      }

      const pageSelect = this.toolbar.querySelector('[data-role="pagesize"]');
      pageSelect.value = String(this.options.pageSize);
      pageSelect.addEventListener('change', (e) => {
        this.options.pageSize = parseInt(e.target.value, 10);
        this.currentPage = 1;
        this.scrollContainer.scrollTop = 0;
        this._updateLayout();
      });

      const colMenuBtn = this.toolbar.querySelector('[data-role="col-menu-btn"]');
      const colMenu = this.toolbar.querySelector('[data-role="col-menu"]');
      colMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        colMenu.classList.toggle('open');
      });

      const exportBtn = this.toolbar.querySelector('[data-role="export"]');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => this.exportCSV());
      }

      this.scrollContainer.addEventListener('scroll', () => {
        if (!this.ticking) {
          requestAnimationFrame(() => {
            this._renderVisibleRows();
            this.ticking = false;
          });
          this.ticking = true;
        }
      });

      this.scrollContainer.addEventListener('keydown', (e) => this._handleKeyDown(e));
    }

    _bindGlobalEvents() {
      this._docClickHandler = (e) => {
        const menu = this.toolbar.querySelector('[data-role="col-menu"]');
        if (menu && !menu.contains(e.target)) {
          menu.classList.remove('open');
        }
      };
      document.addEventListener('click', this._docClickHandler);
    }

    destroy() {
      document.removeEventListener('click', this._docClickHandler);
      this.container.innerHTML = '';
    }

    setTheme(themeName = 'light', customVars = null) {
      const base = THEMES[themeName] || THEMES.light;
      const merged = Object.assign({}, base, customVars || {});
      Object.entries(merged).forEach(([k, v]) => {
        this.root.style.setProperty(k, v);
      });
    }

    setRowHeight(height) {
      const h = parseInt(height, 10);
      if (h >= 24 && h <= 120) {
        this.options.rowHeight = h;
        this._updateLayout();
      }
    }

    setColumns(cols) {
      this._initColumns(cols);
      this._renderColumnMenu();
      this._renderHeader();
      this._updateLayout();
    }

    setData(data) {
      this.rawData = Array.isArray(data) ? data.map((item, idx) => ({
        _vdgId: item.id !== undefined ? item.id : idx + 1,
        ...item
      })) : [];
      this.selectedIds.clear();
      this.currentPage = 1;
      this._applyFilterAndSort();
    }

    _getVisibleColumns() {
      return this.columns.filter(c => c.visible);
    }

    _computeStickyOffsets() {
      const visibleCols = this._getVisibleColumns();
      let leftOffset = 0;
      const offsets = { selectionLeft: 0, cols: new Map(), lastStickyKey: null };

      if (this.options.selectable) {
        offsets.selectionLeft = 0;
        if (this.options.stickySelection) {
          leftOffset += 42;
          offsets.lastStickyKey = '__selection__';
        }
      }

      visibleCols.forEach(col => {
        if (col.sticky) {
          offsets.cols.set(col.key, leftOffset);
          leftOffset += col.width;
          offsets.lastStickyKey = col.key;
        }
      });

      const totalWidth = (this.options.selectable ? 42 : 0) +
        visibleCols.reduce((sum, c) => sum + c.width, 0);

      offsets.totalWidth = totalWidth;
      return offsets;
    }

    _renderColumnMenu() {
      const menu = this.toolbar.querySelector('[data-role="col-menu"]');
      menu.innerHTML = '';

      this.columns.forEach(col => {
        const label = document.createElement('label');
        label.className = 'vdg-col-item';
        label.innerHTML = `
          <input type="checkbox" ${col.visible ? 'checked' : ''}>
          <span style="flex:1">${col.title}</span>
          ${col.sticky ? '<span title="Sabit Sütun" style="font-size:11px;opacity:.7">📌</span>' : ''}
        `;
        label.querySelector('input').addEventListener('change', (e) => {
          const visibleCount = this._getVisibleColumns().length;
          if (!e.target.checked && visibleCount <= 1) {
            e.target.checked = true;
            return;
          }
          col.visible = e.target.checked;
          this._saveState();
          this._renderHeader();
          this._renderVisibleRows();
        });
        menu.appendChild(label);
      });

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'vdg-btn';
      resetBtn.style.width = '100%';
      resetBtn.style.marginTop = '6px';
      resetBtn.style.justifyContent = 'center';
      resetBtn.textContent = 'Varsayılana Sıfırla';
      resetBtn.addEventListener('click', () => {
        if (this.options.storageKey) localStorage.removeItem(this.options.storageKey);
        this.setColumns(this.initialColumnsSnapshot);
      });
      menu.appendChild(resetBtn);
    }

    _renderHeader() {
      const visibleCols = this._getVisibleColumns();
      const stickyInfo = this._computeStickyOffsets();
      this.innerCanvas.style.width = `${stickyInfo.totalWidth}px`;
      this.headerEl.innerHTML = '';

      if (this.options.selectable) {
        const selCell = document.createElement('div');
        selCell.className = 'vdg-header-cell';
        selCell.style.width = '42px';
        selCell.style.justifyContent = 'center';
        if (this.options.stickySelection) {
          selCell.classList.add('vdg-sticky');
          selCell.style.left = '0px';
          if (stickyInfo.lastStickyKey === '__selection__') {
            selCell.classList.add('vdg-sticky-edge');
          }
        }
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = this.filteredData.length > 0 && this.selectedIds.size === this.filteredData.length;
        cb.addEventListener('change', (e) => {
          if (e.target.checked) {
            this.filteredData.forEach(r => this.selectedIds.add(r._vdgId));
          } else {
            this.selectedIds.clear();
          }
          this._renderVisibleRows();
          this._updateFooter();
          if (this.options.onSelectionChange) this.options.onSelectionChange(this.getSelectedRows());
        });
        selCell.appendChild(cb);
        this.headerEl.appendChild(selCell);
      }

      visibleCols.forEach((col) => {
        const cell = document.createElement('div');
        cell.className = 'vdg-header-cell';
        cell.style.width = `${col.width}px`;
        cell.style.justifyContent = col.align === 'right' ? 'flex-end' : (col.align === 'center' ? 'center' : 'flex-start');
        cell.draggable = true;

        if (col.sticky) {
          cell.classList.add('vdg-sticky');
          cell.style.left = `${stickyInfo.cols.get(col.key)}px`;
          if (stickyInfo.lastStickyKey === col.key) {
            cell.classList.add('vdg-sticky-edge');
          }
        }

        const sortArrow = this.sortConfig.key === col.key
          ? (this.sortConfig.direction === 'asc' ? '▲' : '▼')
          : '';

        cell.innerHTML = `
          <span class="vdg-drag-handle" title="Sürükleyerek sırala">⋮⋮</span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${col.title}</span>
          ${sortArrow ? `<span class="vdg-sort-icon">${sortArrow}</span>` : ''}
          <div class="vdg-resizer"></div>
        `;

        // Sıralama
        cell.addEventListener('click', (e) => {
          if (e.target.classList.contains('vdg-resizer')) return;
          if (!col.sortable) return;
          if (this.sortConfig.key === col.key) {
            this.sortConfig.direction = this.sortConfig.direction === 'asc' ? 'desc' : 'asc';
          } else {
            this.sortConfig = { key: col.key, direction: 'asc' };
          }
          this._applyFilterAndSort();
        });

        // Sütun Genişliği Sürükleme
        const resizer = cell.querySelector('.vdg-resizer');
        resizer.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          e.preventDefault();
          const startX = e.clientX;
          const startWidth = col.width;
          const onMove = (ev) => {
            col.width = Math.max(60, startWidth + (ev.clientX - startX));
            this._renderHeader();
            this._renderVisibleRows();
          };
          const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            this._saveState();
          };
          document.addEventListener('mousemove', onMove);
          document.addEventListener('mouseup', onUp);
        });

        // Drag & Drop Sıralama (Aynı grup içinde: sticky <-> sticky, normal <-> normal)
        cell.addEventListener('dragstart', (e) => {
          this._draggedColKey = col.key;
          e.dataTransfer.effectAllowed = 'move';
        });
        cell.addEventListener('dragover', (e) => {
          e.preventDefault();
          const draggedCol = this.columns.find(c => c.key === this._draggedColKey);
          if (!draggedCol || draggedCol.key === col.key || draggedCol.sticky !== col.sticky) return;
          const rect = cell.getBoundingClientRect();
          const isLeft = (e.clientX - rect.left) < rect.width / 2;
          cell.classList.toggle('drag-over-left', isLeft);
          cell.classList.toggle('drag-over-right', !isLeft);
        });
        cell.addEventListener('dragleave', () => {
          cell.classList.remove('drag-over-left', 'drag-over-right');
        });
        cell.addEventListener('drop', (e) => {
          e.preventDefault();
          cell.classList.remove('drag-over-left', 'drag-over-right');
          const draggedCol = this.columns.find(c => c.key === this._draggedColKey);
          if (!draggedCol || draggedCol.key === col.key || draggedCol.sticky !== col.sticky) return;

          const fromIdx = this.columns.indexOf(draggedCol);
          this.columns.splice(fromIdx, 1);
          let toIdx = this.columns.indexOf(col);
          const rect = cell.getBoundingClientRect();
          if ((e.clientX - rect.left) >= rect.width / 2) toIdx++;
          this.columns.splice(toIdx, 0, draggedCol);

          this._saveState();
          this._renderColumnMenu();
          this._renderHeader();
          this._renderVisibleRows();
        });

        this.headerEl.appendChild(cell);
      });
    }

    _applyFilterAndSort() {
      const q = this.searchQuery;
      const visibleKeys = this._getVisibleColumns().map(c => c.key);

      let list = this.rawData;
      if (q) {
        list = list.filter(row =>
          visibleKeys.some(k => {
            const val = row[k];
            return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
          })
        );
      }

      if (this.sortConfig.key) {
        const { key, direction } = this.sortConfig;
        const mult = direction === 'asc' ? 1 : -1;
        list = [...list].sort((a, b) => {
          const va = a[key];
          const vb = b[key];
          if (va === vb) return 0;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mult;
          return String(va).localeCompare(String(vb), 'tr', { numeric: true }) * mult;
        });
      }

      this.filteredData = list;
      this._renderColumnMenu();
      this._renderHeader();
      this._updateLayout();
    }

    _getActiveSlice() {
      const ps = this.options.pageSize;
      if (!ps || ps <= 0) return this.filteredData;
      const start = (this.currentPage - 1) * ps;
      return this.filteredData.slice(start, start + ps);
    }

    _updateLayout() {
      const activeData = this._getActiveSlice();
      const totalHeight = activeData.length * this.options.rowHeight;
      this.bodySpacer.style.height = `${totalHeight}px`;
      this._renderVisibleRows();
      this._updateFooter();
    }

    _renderVisibleRows() {
      const activeData = this._getActiveSlice();
      const total = activeData.length;

      if (total === 0) {
        this.rowsLayer.style.transform = 'translateY(0px)';
        this.rowsLayer.innerHTML = '<div class="vdg-empty">Gösterilecek kayıt bulunamadı.</div>';
        return;
      }

      const rowH = this.options.rowHeight;
      const headerH = this.headerEl.offsetHeight || 40;
      const scrollTop = Math.max(0, this.scrollContainer.scrollTop - headerH);
      const viewportH = this.scrollContainer.clientHeight;

      const visibleCount = Math.ceil(viewportH / rowH);
      const startIdx = Math.max(0, Math.floor(scrollTop / rowH) - this.options.buffer);
      const endIdx = Math.min(total, startIdx + visibleCount + this.options.buffer * 2);

      this.rowsLayer.style.transform = `translateY(${startIdx * rowH}px)`;

      const visibleCols = this._getVisibleColumns();
      const stickyInfo = this._computeStickyOffsets();
      const fragment = document.createDocumentFragment();

      for (let i = startIdx; i < endIdx; i++) {
        const row = activeData[i];
        const rowEl = document.createElement('div');
        rowEl.className = 'vdg-row';
        rowEl.style.height = `${rowH}px`;

        if (this.selectedIds.has(row._vdgId)) {
          rowEl.classList.add('selected');
        }

        // Satır bazlı koşullu sınıf ve stil
        if (typeof this.options.rowClassName === 'function') {
          const extraClass = this.options.rowClassName(row, i);
          if (extraClass) rowEl.classList.add(...extraClass.split(' ').filter(Boolean));
        }
        if (typeof this.options.rowStyle === 'function') {
          const rStyle = this.options.rowStyle(row, i);
          if (typeof rStyle === 'string') {
            rowEl.style.cssText += ';' + rStyle;
          } else if (rStyle && typeof rStyle === 'object') {
            Object.assign(rowEl.style, rStyle);
          }
        }

        rowEl.addEventListener('click', (e) => {
          if (e.target.type === 'checkbox' || e.target.closest('button, a, input, select')) return;
          if (this.options.onRowClick) this.options.onRowClick(row, i);
        });

        // Seçim Kutusu Hücresi
        if (this.options.selectable) {
          const selCell = document.createElement('div');
          selCell.className = 'vdg-cell';
          selCell.style.width = '42px';
          selCell.style.justifyContent = 'center';
          if (this.options.stickySelection) {
            selCell.classList.add('vdg-sticky');
            selCell.style.left = '0px';
            if (stickyInfo.lastStickyKey === '__selection__') {
              selCell.classList.add('vdg-sticky-edge');
            }
          }
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = this.selectedIds.has(row._vdgId);
          cb.addEventListener('change', (e) => {
            if (e.target.checked) this.selectedIds.add(row._vdgId);
            else this.selectedIds.delete(row._vdgId);
            rowEl.classList.toggle('selected', e.target.checked);
            this._updateFooter();
            if (this.options.onSelectionChange) this.options.onSelectionChange(this.getSelectedRows());
          });
          selCell.appendChild(cb);
          rowEl.appendChild(selCell);
        }

        // Veri Hücreleri
        visibleCols.forEach((col, colIdx) => {
          const cell = document.createElement('div');
          cell.className = 'vdg-cell';
          cell.style.width = `${col.width}px`;
          cell.style.justifyContent = col.align === 'right' ? 'flex-end' : (col.align === 'center' ? 'center' : 'flex-start');

          if (col.sticky) {
            cell.classList.add('vdg-sticky');
            cell.style.left = `${stickyInfo.cols.get(col.key)}px`;
            if (stickyInfo.lastStickyKey === col.key) {
              cell.classList.add('vdg-sticky-edge');
            }
          }

          if (this.focusedCell.rowIdx === i && this.focusedCell.colIdx === colIdx) {
            cell.classList.add('focused');
          }

          // Hücre bazlı koşullu sınıf ve stil
          if (col.cellClassName) {
            const cClass = col.cellClassName(row[col.key], row, i);
            if (cClass) cell.classList.add(...cClass.split(' ').filter(Boolean));
          }
          if (col.cellStyle) {
            const cStyle = col.cellStyle(row[col.key], row, i);
            if (typeof cStyle === 'string') {
              cell.style.cssText += ';' + cStyle;
            } else if (cStyle && typeof cStyle === 'object') {
              Object.assign(cell.style, cStyle);
            }
          }

          cell.addEventListener('click', () => {
            this.focusedCell = { rowIdx: i, colIdx };
            this._renderVisibleRows();
          });

          const isEditing = this.editingCell &&
            this.editingCell.rowId === row._vdgId &&
            this.editingCell.key === col.key;

          if (isEditing && col.editable) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'vdg-cell-input';
            input.value = row[col.key] !== undefined && row[col.key] !== null ? row[col.key] : '';
            const commit = () => {
              const oldVal = row[col.key];
              const newVal = typeof oldVal === 'number' && !isNaN(Number(input.value))
                ? Number(input.value)
                : input.value;
              row[col.key] = newVal;
              this.editingCell = null;
              this._renderVisibleRows();
              if (this.options.onCellEdit && oldVal !== newVal) {
                this.options.onCellEdit({ row, key: col.key, oldValue: oldVal, newValue: newVal });
              }
            };
            input.addEventListener('keydown', (ev) => {
              ev.stopPropagation();
              if (ev.key === 'Enter') commit();
              if (ev.key === 'Escape') {
                this.editingCell = null;
                this._renderVisibleRows();
              }
            });
            input.addEventListener('blur', commit);
            cell.appendChild(input);
            setTimeout(() => input.focus(), 0);
          } else {
            // Özel Hücre Şablonu (render) veya Düz Metin
            if (col.render) {
              const rendered = col.render(row[col.key], row, i);
              if (rendered instanceof HTMLElement) {
                cell.appendChild(rendered);
              } else if (rendered !== undefined && rendered !== null) {
                cell.innerHTML = String(rendered);
              }
            } else {
              const val = row[col.key];
              cell.textContent = val !== undefined && val !== null ? String(val) : '';
            }

            if (col.editable) {
              cell.addEventListener('dblclick', () => {
                this.editingCell = { rowId: row._vdgId, key: col.key };
                this._renderVisibleRows();
              });
            }
          }

          rowEl.appendChild(cell);
        });

        fragment.appendChild(rowEl);
      }

      this.rowsLayer.innerHTML = '';
      this.rowsLayer.appendChild(fragment);
    }

    _updateFooter() {
      const statusEl = this.footer.querySelector('[data-role="status"]');
      const pagEl = this.footer.querySelector('[data-role="pagination"]');
      const total = this.filteredData.length;
      const selCount = this.selectedIds.size;

      statusEl.textContent = `Toplam ${total.toLocaleString('tr-TR')} kayıt` +
        (selCount > 0 ? ` • ${selCount.toLocaleString('tr-TR')} seçili` : '');

      pagEl.innerHTML = '';
      const ps = this.options.pageSize;
      if (ps > 0 && total > ps) {
        const totalPages = Math.ceil(total / ps);
        const prevBtn = document.createElement('button');
        prevBtn.className = 'vdg-btn';
        prevBtn.textContent = '‹ Önceki';
        prevBtn.disabled = this.currentPage <= 1;
        prevBtn.addEventListener('click', () => {
          this.currentPage--;
          this.scrollContainer.scrollTop = 0;
          this._updateLayout();
        });

        const info = document.createElement('span');
        info.textContent = `Sayfa ${this.currentPage} / ${totalPages}`;

        const nextBtn = document.createElement('button');
        nextBtn.className = 'vdg-btn';
        nextBtn.textContent = 'Sonraki ›';
        nextBtn.disabled = this.currentPage >= totalPages;
        nextBtn.addEventListener('click', () => {
          this.currentPage++;
          this.scrollContainer.scrollTop = 0;
          this._updateLayout();
        });

        pagEl.append(prevBtn, info, nextBtn);
      }
    }

    _handleKeyDown(e) {
      if (this.editingCell) return;
      const activeData = this._getActiveSlice();
      const visibleCols = this._getVisibleColumns();
      if (!activeData.length || !visibleCols.length) return;

      let { rowIdx, colIdx } = this.focusedCell;
      if (rowIdx < 0) rowIdx = 0;
      if (colIdx < 0) colIdx = 0;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        rowIdx = Math.min(activeData.length - 1, rowIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        rowIdx = Math.max(0, rowIdx - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        colIdx = Math.min(visibleCols.length - 1, colIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        colIdx = Math.max(0, colIdx - 1);
      } else if (e.key === 'Enter') {
        const col = visibleCols[colIdx];
        if (col && col.editable) {
          e.preventDefault();
          this.editingCell = { rowId: activeData[rowIdx]._vdgId, key: col.key };
          this._renderVisibleRows();
        }
        return;
      } else if (e.key === ' ' && this.options.selectable) {
        e.preventDefault();
        const id = activeData[rowIdx]._vdgId;
        if (this.selectedIds.has(id)) this.selectedIds.delete(id);
        else this.selectedIds.add(id);
        this._renderVisibleRows();
        this._updateFooter();
        return;
      } else {
        return;
      }

      this.focusedCell = { rowIdx, colIdx };
      const targetTop = rowIdx * this.options.rowHeight;
      const viewTop = this.scrollContainer.scrollTop;
      const viewH = this.scrollContainer.clientHeight - 50;
      if (targetTop < viewTop) this.scrollContainer.scrollTop = targetTop;
      else if (targetTop > viewTop + viewH) this.scrollContainer.scrollTop = targetTop - viewH;

      this._renderVisibleRows();
    }

    getSelectedRows() {
      return this.rawData.filter(r => this.selectedIds.has(r._vdgId));
    }

    clearSelection() {
      this.selectedIds.clear();
      this._renderVisibleRows();
      this._updateFooter();
    }

    exportCSV(filename = 'tablo-verisi.csv') {
      const visibleCols = this._getVisibleColumns();
      const source = this.selectedIds.size > 0 ? this.getSelectedRows() : this.filteredData;
      const escapeCSV = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

      const lines = [
        visibleCols.map(c => escapeCSV(c.title)).join(';'),
        ...source.map(row => visibleCols.map(c => escapeCSV(row[c.key])).join(';'))
      ];

      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  global.VirtualDataGrid = VirtualDataGrid;
})(window);
