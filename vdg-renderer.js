/**
 * VirtualDataGrid v3.0 - DOM & Virtual Row Renderer Module
 */
(function (global) {
  'use strict';

  const Renderer = {
    buildDOM(grid) {
      grid.container.innerHTML = '';
      grid.root = document.createElement('div');
      grid.root.className = 'vdg-root';

      grid.toolbar = document.createElement('div');
      grid.toolbar.className = 'vdg-toolbar';
      grid.toolbar.innerHTML = `
        <div class="vdg-toolbar-group">
          ${grid.options.searchable ? '<input type="text" class="vdg-input" data-role="search" placeholder="Tabloda ara...">' : ''}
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
          ${grid.options.exportable ? '<button type="button" class="vdg-btn vdg-btn-primary" data-role="export">⬇ CSV İndir</button>' : ''}
        </div>
      `;
      grid.root.appendChild(grid.toolbar);

      grid.scrollContainer = document.createElement('div');
      grid.scrollContainer.className = 'vdg-scroll-container';
      grid.scrollContainer.style.height = `${grid.options.height}px`;
      grid.scrollContainer.tabIndex = 0;

      grid.innerCanvas = document.createElement('div');
      grid.innerCanvas.className = 'vdg-inner-canvas';

      grid.headerEl = document.createElement('div');
      grid.headerEl.className = 'vdg-header';

      grid.bodySpacer = document.createElement('div');
      grid.bodySpacer.className = 'vdg-body-spacer';

      grid.rowsLayer = document.createElement('div');
      grid.rowsLayer.className = 'vdg-rows-layer';

      grid.bodySpacer.appendChild(grid.rowsLayer);
      grid.innerCanvas.appendChild(grid.headerEl);
      grid.innerCanvas.appendChild(grid.bodySpacer);
      grid.scrollContainer.appendChild(grid.innerCanvas);
      grid.root.appendChild(grid.scrollContainer);

      grid.footer = document.createElement('div');
      grid.footer.className = 'vdg-footer';
      grid.footer.innerHTML = `
        <div data-role="status">0 kayıt</div>
        <div class="vdg-toolbar-group" data-role="pagination"></div>
      `;
      grid.root.appendChild(grid.footer);
      grid.container.appendChild(grid.root);
    },

    renderColumnMenu(grid) {
      const menu = grid.toolbar.querySelector('[data-role="col-menu"]');
      menu.innerHTML = '';

      grid.columns.forEach(col => {
        const label = document.createElement('label');
        label.className = 'vdg-col-item';
        label.innerHTML = `
          <input type="checkbox" ${col.visible ? 'checked' : ''}>
          <span style="flex:1">${col.title}</span>
          ${col.sticky ? '<span title="Sabit Sütun" style="font-size:11px;opacity:.7">📌</span>' : ''}
        `;
        label.querySelector('input').addEventListener('change', (e) => {
          const visibleCount = grid._getVisibleColumns().length;
          if (!e.target.checked && visibleCount <= 1) {
            e.target.checked = true;
            return;
          }
          col.visible = e.target.checked;
          grid._saveState();
          this.renderHeader(grid);
          this.renderVisibleRows(grid);
        });
        menu.appendChild(label);
      });

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'vdg-btn';
      resetBtn.style.cssText = 'width:100%;margin-top:6px;justify-content:center;';
      resetBtn.textContent = 'Varsayılana Sıfırla';
      resetBtn.addEventListener('click', () => {
        if (grid.options.storageKey) localStorage.removeItem(grid.options.storageKey);
        grid.setColumns(grid.initialColumnsSnapshot);
      });
      menu.appendChild(resetBtn);
    },

    renderHeader(grid) {
      const visibleCols = grid._getVisibleColumns();
      const stickyInfo = grid._computeStickyOffsets();
      grid.innerCanvas.style.width = `${stickyInfo.totalWidth}px`;
      grid.headerEl.innerHTML = '';

      if (grid.options.selectable) {
        const selCell = document.createElement('div');
        selCell.className = 'vdg-header-cell';
        selCell.style.width = '42px';
        selCell.style.justifyContent = 'center';
        if (grid.options.stickySelection) {
          selCell.classList.add('vdg-sticky');
          selCell.style.left = '0px';
          if (stickyInfo.lastStickyKey === '__selection__') selCell.classList.add('vdg-sticky-edge');
        }
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = grid.filteredData.length > 0 && grid.selectedIds.size === grid.filteredData.length;
        cb.addEventListener('change', (e) => {
          if (e.target.checked) grid.filteredData.forEach(r => grid.selectedIds.add(r._vdgId));
          else grid.selectedIds.clear();
          this.renderVisibleRows(grid);
          this.updateFooter(grid);
          if (grid.options.onSelectionChange) grid.options.onSelectionChange(grid.getSelectedRows());
        });
        selCell.appendChild(cb);
        grid.headerEl.appendChild(selCell);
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
          if (stickyInfo.lastStickyKey === col.key) cell.classList.add('vdg-sticky-edge');
        }

        const sortArrow = grid.sortConfig.key === col.key
          ? (grid.sortConfig.direction === 'asc' ? '▲' : '▼')
          : '';

        cell.innerHTML = `
          <span class="vdg-drag-handle" title="Sürükleyerek sırala">⋮⋮</span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${col.title}</span>
          ${sortArrow ? `<span class="vdg-sort-icon">${sortArrow}</span>` : ''}
          <div class="vdg-resizer"></div>
        `;

        cell.addEventListener('click', (e) => {
          if (e.target.classList.contains('vdg-resizer') || !col.sortable) return;
          grid.sortConfig = grid.sortConfig.key === col.key
            ? { key: col.key, direction: grid.sortConfig.direction === 'asc' ? 'desc' : 'asc' }
            : { key: col.key, direction: 'asc' };
          grid._applyFilterAndSort();
        });

        const resizer = cell.querySelector('.vdg-resizer');
        resizer.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          e.preventDefault();
          const startX = e.clientX;
          const startWidth = col.width;
          const onMove = (ev) => {
            col.width = Math.max(60, startWidth + (ev.clientX - startX));
            this.renderHeader(grid);
            this.renderVisibleRows(grid);
          };
          const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            grid._saveState();
          };
          document.addEventListener('mousemove', onMove);
          document.addEventListener('mouseup', onUp);
        });

        cell.addEventListener('dragstart', (e) => {
          grid._draggedColKey = col.key;
          e.dataTransfer.effectAllowed = 'move';
        });
        cell.addEventListener('dragover', (e) => {
          e.preventDefault();
          const draggedCol = grid.columns.find(c => c.key === grid._draggedColKey);
          if (!draggedCol || draggedCol.key === col.key || draggedCol.sticky !== col.sticky) return;
          const rect = cell.getBoundingClientRect();
          const isLeft = (e.clientX - rect.left) < rect.width / 2;
          cell.classList.toggle('drag-over-left', isLeft);
          cell.classList.toggle('drag-over-right', !isLeft);
        });
        cell.addEventListener('dragleave', () => cell.classList.remove('drag-over-left', 'drag-over-right'));
        cell.addEventListener('drop', (e) => {
          e.preventDefault();
          cell.classList.remove('drag-over-left', 'drag-over-right');
          const draggedCol = grid.columns.find(c => c.key === grid._draggedColKey);
          if (!draggedCol || draggedCol.key === col.key || draggedCol.sticky !== col.sticky) return;

          const fromIdx = grid.columns.indexOf(draggedCol);
          grid.columns.splice(fromIdx, 1);
          let toIdx = grid.columns.indexOf(col);
          const rect = cell.getBoundingClientRect();
          if ((e.clientX - rect.left) >= rect.width / 2) toIdx++;
          grid.columns.splice(toIdx, 0, draggedCol);

          grid._saveState();
          this.renderColumnMenu(grid);
          this.renderHeader(grid);
          this.renderVisibleRows(grid);
        });

        grid.headerEl.appendChild(cell);
      });
    },

    renderVisibleRows(grid) {
      const activeData = grid._getActiveSlice();
      const total = activeData.length;

      if (total === 0) {
        grid.rowsLayer.style.transform = 'translateY(0px)';
        grid.rowsLayer.innerHTML = '<div class="vdg-empty">Gösterilecek kayıt bulunamadı.</div>';
        return;
      }

      const rowH = grid.options.rowHeight;
      const headerH = grid.headerEl.offsetHeight || 40;
      const scrollTop = Math.max(0, grid.scrollContainer.scrollTop - headerH);
      const viewportH = grid.scrollContainer.clientHeight;

      const visibleCount = Math.ceil(viewportH / rowH);
      const startIdx = Math.max(0, Math.floor(scrollTop / rowH) - grid.options.buffer);
      const endIdx = Math.min(total, startIdx + visibleCount + grid.options.buffer * 2);

      grid.rowsLayer.style.transform = `translateY(${startIdx * rowH}px)`;

      const visibleCols = grid._getVisibleColumns();
      const stickyInfo = grid._computeStickyOffsets();
      const fragment = document.createDocumentFragment();

      for (let i = startIdx; i < endIdx; i++) {
        const row = activeData[i];
        const rowEl = document.createElement('div');
        rowEl.className = 'vdg-row';
        rowEl.style.height = `${rowH}px`;

        if (grid.selectedIds.has(row._vdgId)) rowEl.classList.add('selected');

        if (typeof grid.options.rowClassName === 'function') {
          const extraClass = grid.options.rowClassName(row, i);
          if (extraClass) rowEl.classList.add(...extraClass.split(' ').filter(Boolean));
        }
        if (typeof grid.options.rowStyle === 'function') {
          const rStyle = grid.options.rowStyle(row, i);
          if (typeof rStyle === 'string') rowEl.style.cssText += ';' + rStyle;
          else if (rStyle && typeof rStyle === 'object') Object.assign(rowEl.style, rStyle);
        }

        rowEl.addEventListener('click', (e) => {
          if (e.target.type === 'checkbox' || e.target.closest('button, a, input, select')) return;
          if (grid.options.onRowClick) grid.options.onRowClick(row, i);
        });

        if (grid.options.selectable) {
          const selCell = document.createElement('div');
          selCell.className = 'vdg-cell';
          selCell.style.width = '42px';
          selCell.style.justifyContent = 'center';
          if (grid.options.stickySelection) {
            selCell.classList.add('vdg-sticky');
            selCell.style.left = '0px';
            if (stickyInfo.lastStickyKey === '__selection__') selCell.classList.add('vdg-sticky-edge');
          }
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = grid.selectedIds.has(row._vdgId);
          cb.addEventListener('change', (e) => {
            if (e.target.checked) grid.selectedIds.add(row._vdgId);
            else grid.selectedIds.delete(row._vdgId);
            rowEl.classList.toggle('selected', e.target.checked);
            this.updateFooter(grid);
            if (grid.options.onSelectionChange) grid.options.onSelectionChange(grid.getSelectedRows());
          });
          selCell.appendChild(cb);
          rowEl.appendChild(selCell);
        }

        visibleCols.forEach((col, colIdx) => {
          const cell = document.createElement('div');
          cell.className = 'vdg-cell';
          cell.style.width = `${col.width}px`;
          cell.style.justifyContent = col.align === 'right' ? 'flex-end' : (col.align === 'center' ? 'center' : 'flex-start');

          if (col.sticky) {
            cell.classList.add('vdg-sticky');
            cell.style.left = `${stickyInfo.cols.get(col.key)}px`;
            if (stickyInfo.lastStickyKey === col.key) cell.classList.add('vdg-sticky-edge');
          }

          if (grid.focusedCell.rowIdx === i && grid.focusedCell.colIdx === colIdx) cell.classList.add('focused');

          if (col.cellClassName) {
            const cClass = col.cellClassName(row[col.key], row, i);
            if (cClass) cell.classList.add(...cClass.split(' ').filter(Boolean));
          }
          if (col.cellStyle) {
            const cStyle = col.cellStyle(row[col.key], row, i);
            if (typeof cStyle === 'string') cell.style.cssText += ';' + cStyle;
            else if (cStyle && typeof cStyle === 'object') Object.assign(cell.style, cStyle);
          }

          cell.addEventListener('click', () => {
            grid.focusedCell = { rowIdx: i, colIdx };
            this.renderVisibleRows(grid);
          });

          const isEditing = grid.editingCell &&
            grid.editingCell.rowId === row._vdgId &&
            grid.editingCell.key === col.key;

          if (isEditing && col.editable) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'vdg-cell-input';
            input.value = row[col.key] !== undefined && row[col.key] !== null ? row[col.key] : '';
            const commit = () => {
              const oldVal = row[col.key];
              const newVal = typeof oldVal === 'number' && !isNaN(Number(input.value)) ? Number(input.value) : input.value;
              row[col.key] = newVal;
              grid.editingCell = null;
              this.renderVisibleRows(grid);
              if (grid.options.onCellEdit && oldVal !== newVal) {
                grid.options.onCellEdit({ row, key: col.key, oldValue: oldVal, newValue: newVal });
              }
            };
            input.addEventListener('keydown', (ev) => {
              ev.stopPropagation();
              if (ev.key === 'Enter') commit();
              if (ev.key === 'Escape') {
                grid.editingCell = null;
                this.renderVisibleRows(grid);
              }
            });
            input.addEventListener('blur', commit);
            cell.appendChild(input);
            setTimeout(() => input.focus(), 0);
          } else {
            if (col.render) {
              const rendered = col.render(row[col.key], row, i);
              if (rendered instanceof HTMLElement) cell.appendChild(rendered);
              else if (rendered !== undefined && rendered !== null) cell.innerHTML = String(rendered);
            } else {
              const val = row[col.key];
              cell.textContent = val !== undefined && val !== null ? String(val) : '';
            }

            if (col.editable) {
              cell.addEventListener('dblclick', () => {
                grid.editingCell = { rowId: row._vdgId, key: col.key };
                this.renderVisibleRows(grid);
              });
            }
          }

          rowEl.appendChild(cell);
        });

        fragment.appendChild(rowEl);
      }

      grid.rowsLayer.innerHTML = '';
      grid.rowsLayer.appendChild(fragment);
    },

    updateFooter(grid) {
      const statusEl = grid.footer.querySelector('[data-role="status"]');
      const pagEl = grid.footer.querySelector('[data-role="pagination"]');
      const total = grid.filteredData.length;
      const selCount = grid.selectedIds.size;

      statusEl.textContent = `Toplam ${total.toLocaleString('tr-TR')} kayıt` +
        (selCount > 0 ? ` • ${selCount.toLocaleString('tr-TR')} seçili` : '');

      pagEl.innerHTML = '';
      const ps = grid.options.pageSize;
      if (ps > 0 && total > ps) {
        const totalPages = Math.ceil(total / ps);
        const prevBtn = document.createElement('button');
        prevBtn.className = 'vdg-btn';
        prevBtn.textContent = '‹ Önceki';
        prevBtn.disabled = grid.currentPage <= 1;
        prevBtn.addEventListener('click', () => {
          grid.currentPage--;
          grid.scrollContainer.scrollTop = 0;
          grid._updateLayout();
        });

        const info = document.createElement('span');
        info.textContent = `Sayfa ${grid.currentPage} / ${totalPages}`;

        const nextBtn = document.createElement('button');
        nextBtn.className = 'vdg-btn';
        nextBtn.textContent = 'Sonraki ›';
        nextBtn.disabled = grid.currentPage >= totalPages;
        nextBtn.addEventListener('click', () => {
          grid.currentPage++;
          grid.scrollContainer.scrollTop = 0;
          grid._updateLayout();
        });

        pagEl.append(prevBtn, info, nextBtn);
      }
    }
  };

  global.VDGInternal = global.VDGInternal || {};
  global.VDGInternal.Renderer = Renderer;
})(window);
