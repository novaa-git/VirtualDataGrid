/**
 * VirtualDataGrid v3.0 - Core Controller & Public API Module
 */
(function (global) {
  'use strict';

  const { THEMES, injectStyles, DataManager, Renderer } = global.VDGInternal || {};

  class VirtualDataGrid {
    constructor(selector, options = {}) {
      if (!THEMES || !DataManager || !Renderer) {
        throw new Error('VirtualDataGrid: Gerekli modüller (vdg-styles.js, vdg-data.js, vdg-renderer.js) yüklenmemiş.');
      }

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
        pageSize: 0,
        storageKey: null,
        rowClassName: null,
        rowStyle: null,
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
      Renderer.buildDOM(this);
      this._bindEvents();
      this.setTheme(this.options.theme, this.options.customTheme);
      this.setData(this.options.data);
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

      this.columns = [...prepared.filter(c => c.sticky), ...prepared.filter(c => !c.sticky)];
      this.initialColumnsSnapshot = JSON.parse(JSON.stringify(cols));
    }

    _saveState() {
      if (!this.options.storageKey) return;
      try {
        const state = this.columns.map(c => ({ key: c.key, width: c.width, visible: c.visible, sticky: c.sticky }));
        localStorage.setItem(this.options.storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    _bindEvents() {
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
      if (exportBtn) exportBtn.addEventListener('click', () => this.exportCSV());

      this.scrollContainer.addEventListener('scroll', () => {
        if (!this.ticking) {
          requestAnimationFrame(() => {
            Renderer.renderVisibleRows(this);
            this.ticking = false;
          });
          this.ticking = true;
        }
      });

      this.scrollContainer.addEventListener('keydown', (e) => this._handleKeyDown(e));

      this._docClickHandler = (e) => {
        const menu = this.toolbar.querySelector('[data-role="col-menu"]');
        if (menu && !menu.contains(e.target)) menu.classList.remove('open');
      };
      document.addEventListener('click', this._docClickHandler);
    }

    _getVisibleColumns() {
      return this.columns.filter(c => c.visible);
    }

    _computeStickyOffsets() {
      const visibleCols = this._getVisibleColumns();
      let leftOffset = 0;
      const offsets = { selectionLeft: 0, cols: new Map(), lastStickyKey: null };

      if (this.options.selectable && this.options.stickySelection) {
        leftOffset += 42;
        offsets.lastStickyKey = '__selection__';
      }

      visibleCols.forEach(col => {
        if (col.sticky) {
          offsets.cols.set(col.key, leftOffset);
          leftOffset += col.width;
          offsets.lastStickyKey = col.key;
        }
      });

      offsets.totalWidth = (this.options.selectable ? 42 : 0) + visibleCols.reduce((sum, c) => sum + c.width, 0);
      return offsets;
    }

    _applyFilterAndSort() {
      const visibleKeys = this._getVisibleColumns().map(c => c.key);
      this.filteredData = DataManager.filterAndSort(this.rawData, visibleKeys, this.searchQuery, this.sortConfig);
      Renderer.renderColumnMenu(this);
      Renderer.renderHeader(this);
      this._updateLayout();
    }

    _getActiveSlice() {
      return DataManager.getActiveSlice(this.filteredData, this.options.pageSize, this.currentPage);
    }

    _updateLayout() {
      const activeData = this._getActiveSlice();
      this.bodySpacer.style.height = `${activeData.length * this.options.rowHeight}px`;
      Renderer.renderVisibleRows(this);
      Renderer.updateFooter(this);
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
          Renderer.renderVisibleRows(this);
        }
        return;
      } else if (e.key === ' ' && this.options.selectable) {
        e.preventDefault();
        const id = activeData[rowIdx]._vdgId;
        if (this.selectedIds.has(id)) this.selectedIds.delete(id);
        else this.selectedIds.add(id);
        Renderer.renderVisibleRows(this);
        Renderer.updateFooter(this);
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

      Renderer.renderVisibleRows(this);
    }

    destroy() {
      document.removeEventListener('click', this._docClickHandler);
      this.container.innerHTML = '';
    }

    setTheme(themeName = 'light', customVars = null) {
      const merged = Object.assign({}, THEMES[themeName] || THEMES.light, customVars || {});
      Object.entries(merged).forEach(([k, v]) => this.root.style.setProperty(k, v));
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
      Renderer.renderColumnMenu(this);
      Renderer.renderHeader(this);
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

    getSelectedRows() {
      return this.rawData.filter(r => this.selectedIds.has(r._vdgId));
    }

    clearSelection() {
      this.selectedIds.clear();
      Renderer.renderVisibleRows(this);
      Renderer.updateFooter(this);
    }

    exportCSV(filename = 'tablo-verisi.csv') {
      const visibleCols = this._getVisibleColumns();
      const source = this.selectedIds.size > 0 ? this.getSelectedRows() : this.filteredData;
      DataManager.exportCSV(visibleCols, source, filename);
    }
  }

  global.VirtualDataGrid = VirtualDataGrid;
})(window);
