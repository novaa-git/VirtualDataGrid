/**
 * VirtualDataGrid - Sıfır Bağımlılıklı Modüler JavaScript Tablo Kontrolü
 * Versiyon: 1.0.0
 * Kullanım: const grid = new VirtualDataGrid('#container', options);
 */
(function (global) {
  'use strict';

  const DEFAULT_STYLES = `
    .vdg-root {
      --vdg-primary: #2563eb;
      --vdg-primary-hover: #1d4ed8;
      --vdg-bg: #ffffff;
      --vdg-surface: #f8fafc;
      --vdg-border: #e2e8f0;
      --vdg-text: #0f172a;
      --vdg-text-muted: #64748b;
      --vdg-header-bg: #1e293b;
      --vdg-header-text: #f8fafc;
      --vdg-row-hover: #f1f5f9;
      --vdg-row-selected: #eff6ff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: var(--vdg-text);
      background: var(--vdg-bg);
      border: 1px solid var(--vdg-border);
      border-radius: 10px;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
      display: flex;
      flex-direction: column;
      overflow: hidden;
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
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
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
      padding: 0 12px;
      border: 1px solid var(--vdg-border);
      border-radius: 6px;
      font-size: 13px;
      background: #fff;
      color: var(--vdg-text);
      outline: none;
      transition: border-color 0.15s;
    }
    .vdg-input:focus, .vdg-select:focus {
      border-color: var(--vdg-primary);
    }
    .vdg-input {
      min-width: 220px;
    }
    .vdg-btn {
      height: 34px;
      padding: 0 12px;
      border: 1px solid var(--vdg-border);
      border-radius: 6px;
      background: #fff;
      color: var(--vdg-text);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s;
      user-select: none;
    }
    .vdg-btn:hover {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }
    .vdg-btn-primary {
      background: var(--vdg-primary);
      color: #fff;
      border-color: var(--vdg-primary);
    }
    .vdg-btn-primary:hover {
      background: var(--vdg-primary-hover);
      border-color: var(--vdg-primary-hover);
    }
    .vdg-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .vdg-dropdown {
      position: relative;
      display: inline-block;
    }
    .vdg-dropdown-menu {
      position: absolute;
      right: 0;
      top: calc(100% + 4px);
      min-width: 210px;
      background: #fff;
      border: 1px solid var(--vdg-border);
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
      padding: 8px;
      z-index: 50;
      display: none;
      max-height: 280px;
      overflow-y: auto;
    }
    .vdg-dropdown-menu.open {
      display: block;
    }
    .vdg-dropdown-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      font-size: 13px;
      border-radius: 4px;
      cursor: pointer;
    }
    .vdg-dropdown-item:hover {
      background: #f1f5f9;
    }
    .vdg-dropdown-footer {
      border-top: 1px solid var(--vdg-border);
      margin-top: 6px;
      padding-top: 6px;
      display: flex;
      justify-content: flex-end;
    }
    .vdg-scroll-container {
      width: 100%;
      overflow-x: auto;
      position: relative;
    }
    .vdg-table-inner {
      min-width: 100%;
      display: inline-block;
    }
    .vdg-header {
      display: flex;
      background: var(--vdg-header-bg);
      color: var(--vdg-header-text);
      font-size: 13px;
      font-weight: 600;
      user-select: none;
      border-bottom: 2px solid #0f172a;
    }
    .vdg-header-cell {
      position: relative;
      display: flex;
      align-items: center;
      padding: 10px 12px;
      flex-shrink: 0;
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: background 0.15s;
    }
    .vdg-header-cell:hover {
      background: #334155;
    }
    .vdg-header-cell.vdg-drag-over-left {
      box-shadow: inset 3px 0 0 #38bdf8;
    }
    .vdg-header-cell.vdg-drag-over-right {
      box-shadow: inset -3px 0 0 #38bdf8;
    }
    .vdg-drag-handle {
      cursor: grab;
      opacity: 0.5;
      margin-right: 6px;
      font-size: 12px;
      letter-spacing: -1px;
    }
    .vdg-header-cell:hover .vdg-drag-handle {
      opacity: 1;
    }
    .vdg-header-title {
      flex: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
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
      bottom: 0;
      width: 6px;
      cursor: col-resize;
      z-index: 10;
    }
    .vdg-resizer:hover, .vdg-resizer.active {
      background: #38bdf8;
    }
    .vdg-viewport {
      overflow-y: auto;
      position: relative;
      outline: none;
      background: #fff;
    }
    .vdg-phantom {
      position: absolute;
      left: 0;
      top: 0;
      right: 0;
      pointer-events: none;
    }
    .vdg-content {
      position: absolute;
      left: 0;
      top: 0;
      right: 0;
    }
    .vdg-row {
      display: flex;
      border-bottom: 1px solid var(--vdg-border);
      align-items: center;
      font-size: 13.5px;
      transition: background 0.1s;
    }
    .vdg-row:hover {
      background: var(--vdg-row-hover);
    }
    .vdg-row.selected {
      background: var(--vdg-row-selected);
    }
    .vdg-cell {
      padding: 8px 12px;
      flex-shrink: 0;
      border-right: 1px solid #f1f5f9;
      line-height: 1.45;
      word-break: break-word;
      overflow: hidden;
      height: 100%;
      display: flex;
      align-items: center;
    }
    .vdg-cell.focused {
      outline: 2px solid var(--vdg-primary);
      outline-offset: -2px;
      background: rgba(37, 99, 235, 0.04);
    }
    .vdg-cell-checkbox {
      width: 44px;
      justify-content: center;
      padding: 0;
    }
    .vdg-edit-input {
      width: 100%;
      padding: 4px 8px;
      font-size: 13px;
      border: 1px solid var(--vdg-primary);
      border-radius: 4px;
      outline: none;
      font-family: inherit;
    }
    .vdg-footer {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px;
      background: var(--vdg-surface);
      border-top: 1px solid var(--vdg-border);
      font-size: 13px;
      color: var(--vdg-text-muted);
    }
    .vdg-pagination {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .vdg-empty {
      padding: 48px 20px;
      text-align: center;
      color: var(--vdg-text-muted);
      font-size: 14px;
    }
    .vdg-measure-box {
      position: absolute;
      visibility: hidden;
      pointer-events: none;
      top: -9999px;
      left: -9999px;
      font-size: 13.5px;
      line-height: 1.45;
      padding: 8px 12px;
      word-break: break-word;
    }
  `;

  function injectStyles() {
    if (document.getElementById('vdg-core-styles')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'vdg-core-styles';
    styleEl.textContent = DEFAULT_STYLES;
    document.head.appendChild(styleEl);
  }

  class VirtualDataGrid {
    constructor(selector, options = {}) {
      injectStyles();
      this.container = typeof selector === 'string' ? document.querySelector(selector) : selector;
      if (!this.container) {
        throw new Error('VirtualDataGrid: Hedef HTML elementi bulunamadı -> ' + selector);
      }

      this.options = Object.assign({
        columns: [],
        data: [],
        height: 460,
        rowKey: 'id',
        minRowHeight: 42,
        bufferRows: 6,
        selectable: true,
        searchable: true,
        sortable: true,
        editable: true,
        resizableColumns: true,
        reorderableColumns: true,
        columnVisibilityMenu: true,
        exportCsv: true,
        importJson: true,
        pagination: true,
        pageSize: 0, // 0 = Kesintisiz Sanal Kaydırma
        pageSizeOptions: [0, 250, 500, 1000, 2500],
        storageKey: null, // Örn: 'my_grid_prefs' verilirse sütun ayarları localStorage'da saklanır
        onCellEdit: null,
        onSelectionChange: null,
        onRowClick: null
      }, options);

      this.initialColumns = JSON.parse(JSON.stringify(this.options.columns));
      this.columns = this._loadColumnPrefs(JSON.parse(JSON.stringify(this.options.columns)));
      this.rawData = Array.isArray(this.options.data) ? [...this.options.data] : [];
      this.filteredData = [...this.rawData];
      this.pagedData = [];

      this.selectedIds = new Set();
      this.searchQuery = '';
      this.sortState = { key: null, direction: 'asc' };
      this.pageSize = this.options.pageSize;
      this.currentPage = 1;

      this.rowHeights = [];
      this.rowOffsets = [];
      this.totalHeight = 0;

      this.focusedCell = { rowIndex: -1, colIndex: -1 };
      this.editingCell = null;
      this.draggedColKey = null;
      this.ticking = false;

      this._initDOM();
      this._bindEvents();
      this.refresh(true);
    }

    _loadColumnPrefs(cols) {
      if (!this.options.storageKey) return cols.map(c => ({ visible: true, width: 160, ...c }));
      try {
        const saved = JSON.parse(localStorage.getItem(this.options.storageKey));
        if (saved && Array.isArray(saved)) {
          const map = new Map(cols.map(c => [c.key, c]));
          const ordered = [];
          saved.forEach(s => {
            if (map.has(s.key)) {
              ordered.push({ ...map.get(s.key), width: s.width, visible: s.visible !== false });
              map.delete(s.key);
            }
          });
          map.forEach(c => ordered.push({ visible: true, width: 160, ...c }));
          return ordered;
        }
      } catch (e) {}
      return cols.map(c => ({ visible: true, width: 160, ...c }));
    }

    _saveColumnPrefs() {
      if (!this.options.storageKey) return;
      try {
        const prefs = this.columns.map(c => ({ key: c.key, width: c.width, visible: c.visible }));
        localStorage.setItem(this.options.storageKey, JSON.stringify(prefs));
      } catch (e) {}
    }

    _initDOM() {
      this.container.innerHTML = '';
      this.root = document.createElement('div');
      this.root.className = 'vdg-root';

      // Toolbar
      const showToolbar = this.options.searchable || this.options.columnVisibilityMenu || this.options.exportCsv || this.options.importJson || this.options.pagination;
      if (showToolbar) {
        this.toolbar = document.createElement('div');
        this.toolbar.className = 'vdg-toolbar';

        const leftGroup = document.createElement('div');
        leftGroup.className = 'vdg-toolbar-group';

        if (this.options.searchable) {
          this.searchInput = document.createElement('input');
          this.searchInput.type = 'text';
          this.searchInput.className = 'vdg-input';
          this.searchInput.placeholder = 'Tabloda ara...';
          leftGroup.appendChild(this.searchInput);
        }

        if (this.options.pagination) {
          this.pageSizeSelect = document.createElement('select');
          this.pageSizeSelect.className = 'vdg-select';
          this.options.pageSizeOptions.forEach(size => {
            const opt = document.createElement('option');
            opt.value = size;
            opt.textContent = size === 0 ? 'Mod: Kesintisiz Virtual Scroll' : `Sayfalı: ${size} kayıt`;
            if (size === this.pageSize) opt.selected = true;
            this.pageSizeSelect.appendChild(opt);
          });
          leftGroup.appendChild(this.pageSizeSelect);
        }

        const rightGroup = document.createElement('div');
        rightGroup.className = 'vdg-toolbar-group';

        if (this.options.columnVisibilityMenu) {
          const dropdown = document.createElement('div');
          dropdown.className = 'vdg-dropdown';

          this.colMenuBtn = document.createElement('button');
          this.colMenuBtn.type = 'button';
          this.colMenuBtn.className = 'vdg-btn';
          this.colMenuBtn.textContent = 'Sütunlar ▾';

          this.colMenu = document.createElement('div');
          this.colMenu.className = 'vdg-dropdown-menu';

          dropdown.appendChild(this.colMenuBtn);
          dropdown.appendChild(this.colMenu);
          rightGroup.appendChild(dropdown);
        }

        if (this.options.importJson) {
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

        if (this.options.exportCsv) {
          this.exportBtn = document.createElement('button');
          this.exportBtn.type = 'button';
          this.exportBtn.className = 'vdg-btn vdg-btn-primary';
          this.exportBtn.textContent = 'CSV İndir';
          rightGroup.appendChild(this.exportBtn);
        }

        this.toolbar.appendChild(leftGroup);
        this.toolbar.appendChild(rightGroup);
        this.root.appendChild(this.toolbar);
      }

      // Scroll Container
      this.scrollContainer = document.createElement('div');
      this.scrollContainer.className = 'vdg-scroll-container';

      this.tableInner = document.createElement('div');
      this.tableInner.className = 'vdg-table-inner';

      this.headerEl = document.createElement('div');
      this.headerEl.className = 'vdg-header';

      this.viewportEl = document.createElement('div');
      this.viewportEl.className = 'vdg-viewport';
      this.viewportEl.tabIndex = 0;
      this.viewportEl.style.height = typeof this.options.height === 'number' ? `${this.options.height}px` : this.options.height;

      this.phantomEl = document.createElement('div');
      this.phantomEl.className = 'vdg-phantom';

      this.contentEl = document.createElement('div');
      this.contentEl.className = 'vdg-content';

      this.viewportEl.appendChild(this.phantomEl);
      this.viewportEl.appendChild(this.contentEl);

      this.tableInner.appendChild(this.headerEl);
      this.tableInner.appendChild(this.viewportEl);
      this.scrollContainer.appendChild(this.tableInner);
      this.root.appendChild(this.scrollContainer);

      // Footer
      this.footerEl = document.createElement('div');
      this.footerEl.className = 'vdg-footer';
      this.statusEl = document.createElement('div');
      this.paginationEl = document.createElement('div');
      this.paginationEl.className = 'vdg-pagination';
      this.footerEl.appendChild(this.statusEl);
      this.footerEl.appendChild(this.paginationEl);
      this.root.appendChild(this.footerEl);

      // Hidden height measurer
      this.measureBox = document.createElement('div');
      this.measureBox.className = 'vdg-measure-box';
      this.root.appendChild(this.measureBox);

      this.container.appendChild(this.root);
    }

    _bindEvents() {
      if (this.searchInput) {
        let debounceTimer;
        this.searchInput.addEventListener('input', (e) => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            this.searchQuery = e.target.value.trim().toLowerCase();
            this.currentPage = 1;
            this.refresh(true);
          }, 150);
        });
      }

      if (this.pageSizeSelect) {
        this.pageSizeSelect.addEventListener('change', (e) => {
          this.pageSize = Number(e.target.value);
          this.currentPage = 1;
          this.viewportEl.scrollTop = 0;
          this._preparePageData();
          this._calculateRowHeights();
          this._renderVisibleRows();
          this._renderFooter();
        });
      }

      if (this.colMenuBtn) {
        this.colMenuBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._renderColumnMenu();
          this.colMenu.classList.toggle('open');
        });
        document.addEventListener('click', (e) => {
          if (!this.colMenu.contains(e.target) && e.target !== this.colMenuBtn) {
            this.colMenu.classList.remove('open');
          }
        });
      }

      if (this.importBtn && this.fileInput) {
        this.importBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this._handleJsonUpload(e));
      }

      if (this.exportBtn) {
        this.exportBtn.addEventListener('click', () => this.exportCSV());
      }

      this.viewportEl.addEventListener('scroll', () => {
        if (!this.ticking) {
          window.requestAnimationFrame(() => {
            this._renderVisibleRows();
            this.ticking = false;
          });
          this.ticking = true;
        }
      });

      this.viewportEl.addEventListener('keydown', (e) => this._handleKeyDown(e));
    }

    _getVisibleColumns() {
      return this.columns.filter(c => c.visible !== false);
    }

    _renderColumnMenu() {
      if (!this.colMenu) return;
      this.colMenu.innerHTML = '';
      this.columns.forEach(col => {
        const label = document.createElement('label');
        label.className = 'vdg-dropdown-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = col.visible !== false;
        cb.addEventListener('change', () => {
          const visibleCount = this._getVisibleColumns().length;
          if (!cb.checked && visibleCount <= 1) {
            cb.checked = true;
            return;
          }
          col.visible = cb.checked;
          this._saveColumnPrefs();
          this._renderHeader();
          this._calculateRowHeights();
          this._renderVisibleRows();
        });
        const span = document.createElement('span');
        span.textContent = col.title || col.key;
        label.appendChild(cb);
        label.appendChild(span);
        this.colMenu.appendChild(label);
      });

      const footer = document.createElement('div');
      footer.className = 'vdg-dropdown-footer';
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'vdg-btn';
      resetBtn.style.height = '28px';
      resetBtn.textContent = 'Sıfırla';
      resetBtn.addEventListener('click', () => {
        this.columns = JSON.parse(JSON.stringify(this.initialColumns)).map(c => ({ visible: true, width: 160, ...c }));
        if (this.options.storageKey) localStorage.removeItem(this.options.storageKey);
        this._renderColumnMenu();
        this._renderHeader();
        this._calculateRowHeights();
        this._renderVisibleRows();
      });
      footer.appendChild(resetBtn);
      this.colMenu.appendChild(footer);
    }

    _renderHeader() {
      this.headerEl.innerHTML = '';
      const visibleCols = this._getVisibleColumns();

      if (this.options.selectable) {
        const cbCell = document.createElement('div');
        cbCell.className = 'vdg-header-cell vdg-cell-checkbox';
        const masterCb = document.createElement('input');
        masterCb.type = 'checkbox';
        const allSelected = this.filteredData.length > 0 && this.filteredData.every(r => this.selectedIds.has(r[this.options.rowKey]));
        masterCb.checked = allSelected;
        masterCb.addEventListener('change', (e) => {
          if (e.target.checked) {
            this.filteredData.forEach(r => this.selectedIds.add(r[this.options.rowKey]));
          } else {
            this.filteredData.forEach(r => this.selectedIds.delete(r[this.options.rowKey]));
          }
          this._renderVisibleRows();
          this._renderFooter();
          if (typeof this.options.onSelectionChange === 'function') {
            this.options.onSelectionChange(this.getSelectedRows());
          }
        });
        cbCell.appendChild(masterCb);
        this.headerEl.appendChild(cbCell);
      }

      visibleCols.forEach(col => {
        const cell = document.createElement('div');
        cell.className = 'vdg-header-cell';
        const width = parseInt(col.width, 10) || 160;
        cell.style.width = `${width}px`;

        if (this.options.reorderableColumns) {
          cell.draggable = true;
          const handle = document.createElement('span');
          handle.className = 'vdg-drag-handle';
          handle.textContent = '⋮⋮';
          cell.appendChild(handle);

          cell.addEventListener('dragstart', (e) => {
            this.draggedColKey = col.key;
            e.dataTransfer.effectAllowed = 'move';
          });
          cell.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (!this.draggedColKey || this.draggedColKey === col.key) return;
            const rect = cell.getBoundingClientRect();
            const isRight = (e.clientX - rect.left) > rect.width / 2;
            cell.classList.toggle('vdg-drag-over-right', isRight);
            cell.classList.toggle('vdg-drag-over-left', !isRight);
          });
          cell.addEventListener('dragleave', () => {
            cell.classList.remove('vdg-drag-over-left', 'vdg-drag-over-right');
          });
          cell.addEventListener('drop', (e) => {
            e.preventDefault();
            const isRight = cell.classList.contains('vdg-drag-over-right');
            cell.classList.remove('vdg-drag-over-left', 'vdg-drag-over-right');
            if (!this.draggedColKey || this.draggedColKey === col.key) return;

            const fromIdx = this.columns.findIndex(c => c.key === this.draggedColKey);
            const [moved] = this.columns.splice(fromIdx, 1);
            let toIdx = this.columns.findIndex(c => c.key === col.key);
            if (isRight) toIdx += 1;
            this.columns.splice(toIdx, 0, moved);
            this.draggedColKey = null;

            this._saveColumnPrefs();
            this._renderHeader();
            this._renderVisibleRows();
          });
        }

        const titleSpan = document.createElement('span');
        titleSpan.className = 'vdg-header-title';
        titleSpan.textContent = col.title || col.key;
        cell.appendChild(titleSpan);

        if (this.options.sortable && col.sortable !== false) {
          const sortSpan = document.createElement('span');
          sortSpan.className = 'vdg-sort-icon';
          if (this.sortState.key === col.key) {
            sortSpan.textContent = this.sortState.direction === 'asc' ? '▲' : '▼';
          } else {
            sortSpan.textContent = '⇅';
            sortSpan.style.opacity = '0.35';
          }
          cell.appendChild(sortSpan);

          cell.addEventListener('click', (e) => {
            if (e.target.classList.contains('vdg-resizer')) return;
            if (this.sortState.key === col.key) {
              this.sortState.direction = this.sortState.direction === 'asc' ? 'desc' : 'asc';
            } else {
              this.sortState.key = col.key;
              this.sortState.direction = 'asc';
            }
            this.refresh(false);
          });
        }

        if (this.options.resizableColumns) {
          const resizer = document.createElement('div');
          resizer.className = 'vdg-resizer';
          resizer.addEventListener('mousedown', (e) => this._startResize(e, col, cell, resizer));
          cell.appendChild(resizer);
        }

        this.headerEl.appendChild(cell);
      });
    }

    _startResize(e, col, headerCell, resizer) {
      e.stopPropagation();
      e.preventDefault();
      resizer.classList.add('active');
      const startX = e.clientX;
      const startWidth = parseInt(col.width, 10) || headerCell.offsetWidth;

      const onMouseMove = (moveEvent) => {
        const newWidth = Math.max(70, startWidth + (moveEvent.clientX - startX));
        col.width = newWidth;
        headerCell.style.width = `${newWidth}px`;
        this._renderVisibleRows();
      };

      const onMouseUp = () => {
        resizer.classList.remove('active');
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        this._saveColumnPrefs();
        this._calculateRowHeights();
        this._renderVisibleRows();
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    }

    _applyFilterAndSort() {
      const visibleCols = this._getVisibleColumns();
      if (!this.searchQuery) {
        this.filteredData = [...this.rawData];
      } else {
        this.filteredData = this.rawData.filter(row =>
          visibleCols.some(col => {
            const val = row[col.key];
            return val !== null && val !== undefined && String(val).toLowerCase().includes(this.searchQuery);
          })
        );
      }

      if (this.sortState.key) {
        const key = this.sortState.key;
        const dir = this.sortState.direction === 'asc' ? 1 : -1;
        this.filteredData.sort((a, b) => {
          const valA = a[key] ?? '';
          const valB = b[key] ?? '';
          if (typeof valA === 'number' && typeof valB === 'number') {
            return (valA - valB) * dir;
          }
          return String(valA).localeCompare(String(valB), 'tr', { numeric: true }) * dir;
        });
      }
    }

    _preparePageData() {
      if (!this.pageSize || this.pageSize <= 0) {
        this.pagedData = this.filteredData;
        return;
      }
      const totalPages = Math.max(1, Math.ceil(this.filteredData.length / this.pageSize));
      if (this.currentPage > totalPages) this.currentPage = totalPages;
      const start = (this.currentPage - 1) * this.pageSize;
      this.pagedData = this.filteredData.slice(start, start + this.pageSize);
    }

    _calculateRowHeights() {
      const visibleCols = this._getVisibleColumns();
      const dynamicCols = visibleCols.filter(c => c.dynamicHeight);
      const count = this.pagedData.length;

      this.rowHeights = new Array(count);
      this.rowOffsets = new Array(count);
      let currentOffset = 0;

      if (dynamicCols.length === 0) {
        const h = this.options.minRowHeight;
        for (let i = 0; i < count; i++) {
          this.rowHeights[i] = h;
          this.rowOffsets[i] = currentOffset;
          currentOffset += h;
        }
      } else {
        for (let i = 0; i < count; i++) {
          let maxH = this.options.minRowHeight;
          const row = this.pagedData[i];
          for (let j = 0; j < dynamicCols.length; j++) {
            const col = dynamicCols[j];
            const text = String(row[col.key] ?? '');
            const width = parseInt(col.width, 10) || 200;
            // Hızlı karakter tahmini + gerekirse DOM ölçümü
            const approxLines = Math.ceil((text.length * 7.5) / Math.max(40, width - 24));
            if (approxLines > 1) {
              this.measureBox.style.width = `${width}px`;
              this.measureBox.textContent = text;
              const measured = this.measureBox.offsetHeight;
              if (measured > maxH) maxH = measured;
            }
          }
          this.rowHeights[i] = maxH;
          this.rowOffsets[i] = currentOffset;
          currentOffset += maxH;
        }
      }

      this.totalHeight = currentOffset;
      this.phantomEl.style.height = `${this.totalHeight}px`;
    }

    _findStartIndex(scrollTop) {
      let low = 0;
      let high = this.rowOffsets.length - 1;
      while (low <= high) {
        const mid = (low + high) >>> 1;
        if (this.rowOffsets[mid] <= scrollTop) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      return Math.max(0, low - 1);
    }

    _renderVisibleRows() {
      const total = this.pagedData.length;
      if (total === 0) {
        this.contentEl.style.transform = 'translateY(0px)';
        this.contentEl.innerHTML = '<div class="vdg-empty">Gösterilecek kayıt bulunamadı.</div>';
        return;
      }

      const scrollTop = this.viewportEl.scrollTop;
      const viewportHeight = this.viewportEl.clientHeight || 460;

      const rawStart = this._findStartIndex(scrollTop);
      const startIndex = Math.max(0, rawStart - this.options.bufferRows);

      let endIndex = rawStart;
      while (endIndex < total && this.rowOffsets[endIndex] < scrollTop + viewportHeight) {
        endIndex++;
      }
      endIndex = Math.min(total, endIndex + this.options.bufferRows);

      this.contentEl.style.transform = `translateY(${this.rowOffsets[startIndex]}px)`;
      this.contentEl.innerHTML = '';

      const visibleCols = this._getVisibleColumns();
      const fragment = document.createDocumentFragment();

      for (let i = startIndex; i < endIndex; i++) {
        const row = this.pagedData[i];
        const rowKeyVal = row[this.options.rowKey];
        const isSelected = this.selectedIds.has(rowKeyVal);

        const rowEl = document.createElement('div');
        rowEl.className = 'vdg-row' + (isSelected ? ' selected' : '');
        rowEl.style.height = `${this.rowHeights[i]}px`;


        if (this.options.selectable) {
          const cbCell = document.createElement('div');
          cbCell.className = 'vdg-cell vdg-cell-checkbox';
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = isSelected;
          cb.addEventListener('change', (e) => {
            e.stopPropagation();
            this._toggleRowSelection(rowKeyVal);
          });
          cbCell.appendChild(cb);
          rowEl.appendChild(cbCell);
        }

        visibleCols.forEach((col, colIdx) => {
          const cell = document.createElement('div');
          cell.className = 'vdg-cell';
          const width = parseInt(col.width, 10) || 160;
          cell.style.width = `${width}px`;

          if (this.focusedCell.rowIndex === i && this.focusedCell.colIndex === colIdx) {
            cell.classList.add('focused');
          }

          const isEditing = this.editingCell && this.editingCell.rowIndex === i && this.editingCell.colKey === col.key;
          if (isEditing) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'vdg-edit-input';
            input.value = row[col.key] ?? '';
            input.addEventListener('keydown', (e) => {
              e.stopPropagation();
              if (e.key === 'Enter') {
                this._commitEdit(row, col, input.value);
              } else if (e.key === 'Escape') {
                this.editingCell = null;
                this._renderVisibleRows();
              }
            });
            input.addEventListener('blur', () => {
              if (this.editingCell) {
                this._commitEdit(row, col, input.value);
              }
            });
            cell.appendChild(input);
            setTimeout(() => input.focus(), 0);
          } else {
            if (typeof col.formatter === 'function') {
              cell.innerHTML = col.formatter(row[col.key], row);
            } else {
              cell.textContent = row[col.key] ?? '';
            }
          }

          cell.addEventListener('click', () => {
            this.focusedCell = { rowIndex: i, colIndex: colIdx };
            this._renderVisibleRows();
            if (typeof this.options.onRowClick === 'function') {
              this.options.onRowClick(row, i);
            }
          });

          if (this.options.editable && col.editable !== false) {
            cell.addEventListener('dblclick', () => {
              this.editingCell = { rowIndex: i, colKey: col.key };
              this._renderVisibleRows();
            });
          }

          rowEl.appendChild(cell);
        });

        fragment.appendChild(rowEl);
      }

      this.contentEl.appendChild(fragment);
    }

    _commitEdit(row, col, newValue) {
      const oldValue = row[col.key];
      const parsedValue = typeof oldValue === 'number' && !isNaN(Number(newValue)) && newValue.trim() !== ''
        ? Number(newValue)
        : newValue;

      row[col.key] = parsedValue;
      this.editingCell = null;

      if (col.dynamicHeight) {
        this._calculateRowHeights();
      }
      this._renderVisibleRows();

      if (typeof this.options.onCellEdit === 'function') {
        this.options.onCellEdit({ row, key: col.key, oldValue, newValue: parsedValue });
      }
    }

    _toggleRowSelection(rowKeyVal) {
      if (this.selectedIds.has(rowKeyVal)) {
        this.selectedIds.delete(rowKeyVal);
      } else {
        this.selectedIds.add(rowKeyVal);
      }
      this._renderHeader();
      this._renderVisibleRows();
      this._renderFooter();
      if (typeof this.options.onSelectionChange === 'function') {
        this.options.onSelectionChange(this.getSelectedRows());
      }
    }

    _handleKeyDown(e) {
      if (this.editingCell || this.pagedData.length === 0) return;
      const visibleCols = this._getVisibleColumns();
      let { rowIndex, colIndex } = this.focusedCell;

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
      } else {
        return;
      }

      if (rowIndex === -1) rowIndex = 0;
      if (colIndex === -1) colIndex = 0;

      if (e.key === 'ArrowDown') {
        rowIndex = Math.min(this.pagedData.length - 1, rowIndex + 1);
      } else if (e.key === 'ArrowUp') {
        rowIndex = Math.max(0, rowIndex - 1);
      } else if (e.key === 'ArrowRight') {
        colIndex = Math.min(visibleCols.length - 1, colIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        colIndex = Math.max(0, colIndex - 1);
      } else if (e.key === ' ' && this.options.selectable) {
        const row = this.pagedData[rowIndex];
        if (row) this._toggleRowSelection(row[this.options.rowKey]);
        return;
      } else if (e.key === 'Enter' && this.options.editable) {
        const col = visibleCols[colIndex];
        if (col && col.editable !== false) {
          this.editingCell = { rowIndex, colKey: col.key };
          this._renderVisibleRows();
        }
        return;
      }

      this.focusedCell = { rowIndex, colIndex };
      this._ensureRowVisible(rowIndex);
      this._renderVisibleRows();
    }

    _ensureRowVisible(rowIndex) {
      const top = this.rowOffsets[rowIndex];
      const bottom = top + this.rowHeights[rowIndex];
      const viewTop = this.viewportEl.scrollTop;
      const viewBottom = viewTop + this.viewportEl.clientHeight;

      if (top < viewTop) {
        this.viewportEl.scrollTop = top;
      } else if (bottom > viewBottom) {
        this.viewportEl.scrollTop = bottom - this.viewportEl.clientHeight;
      }
    }

    _renderFooter() {
      const total = this.rawData.length;
      const filtered = this.filteredData.length;
      const selected = this.selectedIds.size;

      let info = `Toplam: <strong>${total.toLocaleString('tr-TR')}</strong> kayıt`;
      if (filtered !== total) {
        info += ` | Filtrelenen: <strong>${filtered.toLocaleString('tr-TR')}</strong>`;
      }
      if (selected > 0) {
        info += ` | Seçili: <strong>${selected.toLocaleString('tr-TR')}</strong>`;
      }
      this.statusEl.innerHTML = info;

      this.paginationEl.innerHTML = '';
      if (this.pageSize && this.pageSize > 0 && filtered > 0) {
        const totalPages = Math.ceil(filtered / this.pageSize);
        const prevBtn = document.createElement('button');
        prevBtn.className = 'vdg-btn';
        prevBtn.style.height = '28px';
        prevBtn.textContent = '◀ Önceki';
        prevBtn.disabled = this.currentPage <= 1;
        prevBtn.addEventListener('click', () => {
          this.currentPage--;
          this.viewportEl.scrollTop = 0;
          this._preparePageData();
          this._calculateRowHeights();
          this._renderVisibleRows();
          this._renderFooter();
        });

        const pageLabel = document.createElement('span');
        pageLabel.textContent = `Sayfa ${this.currentPage} / ${totalPages}`;

        const nextBtn = document.createElement('button');
        nextBtn.className = 'vdg-btn';
        nextBtn.style.height = '28px';
        nextBtn.textContent = 'Sonraki ▶';
        nextBtn.disabled = this.currentPage >= totalPages;
        nextBtn.addEventListener('click', () => {
          this.currentPage++;
          this.viewportEl.scrollTop = 0;
          this._preparePageData();
          this._calculateRowHeights();
          this._renderVisibleRows();
          this._renderFooter();
        });

        this.paginationEl.appendChild(prevBtn);
        this.paginationEl.appendChild(pageLabel);
        this.paginationEl.appendChild(nextBtn);
      }
    }

    _handleJsonUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (Array.isArray(parsed)) {
            if (parsed.length > 0) {
              const autoCols = Object.keys(parsed[0]).map(k => ({ key: k, title: k.toUpperCase(), width: 160 }));
              this.setColumns(autoCols);
            }
            this.setData(parsed);
          } else if (parsed && Array.isArray(parsed.data)) {
            if (Array.isArray(parsed.columns)) {
              this.setColumns(parsed.columns);
            }
            this.setData(parsed.data);
          } else {
            alert('Geçersiz JSON formatı. Dizi veya { columns, data } nesnesi bekleniyor.');
          }
        } catch (err) {
          alert('JSON dosyası okunamadı: ' + err.message);
        }
        this.fileInput.value = '';
      };
      reader.readAsText(file);
    }

    // --- Dışa Açık API Metotları (Public API) ---

    setData(newData) {
      this.rawData = Array.isArray(newData) ? [...newData] : [];
      this.selectedIds.clear();
      this.currentPage = 1;
      this.viewportEl.scrollTop = 0;
      this.refresh(true);
    }

    setColumns(newColumns) {
      this.initialColumns = JSON.parse(JSON.stringify(newColumns));
      this.columns = this._loadColumnPrefs(JSON.parse(JSON.stringify(newColumns)));
      this.refresh(true);
    }

    getData() {
      return [...this.rawData];
    }

    getSelectedRows() {
      return this.rawData.filter(r => this.selectedIds.has(r[this.options.rowKey]));
    }

    clearSelection() {
      this.selectedIds.clear();
      this._renderHeader();
      this._renderVisibleRows();
      this._renderFooter();
    }

    refresh(resetScroll = false) {
      if (resetScroll && this.viewportEl) {
        this.viewportEl.scrollTop = 0;
      }
      this._applyFilterAndSort();
      this._preparePageData();
      this._renderHeader();
      this._calculateRowHeights();
      this._renderVisibleRows();
      this._renderFooter();
    }

    exportCSV(filename = 'tablo_verisi.csv') {
      const visibleCols = this._getVisibleColumns();
      const rowsToExport = this.selectedIds.size > 0 ? this.getSelectedRows() : this.filteredData;
      if (rowsToExport.length === 0) return;

      const escapeCsv = (val) => {
        const str = String(val ?? '');
        if (str.includes(';') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };

      const headerLine = visibleCols.map(c => escapeCsv(c.title || c.key)).join(';');
      const dataLines = rowsToExport.map(row =>
        visibleCols.map(c => escapeCsv(row[c.key])).join(';')
      );

      const csvContent = '\uFEFF' + [headerLine, ...dataLines].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }

    destroy() {
      this.container.innerHTML = '';
    }
  }

  global.VirtualDataGrid = VirtualDataGrid;
})(window);
