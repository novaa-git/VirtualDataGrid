/**
 * VirtualDataGrid v3.0 - Data Processing & Export Module
 */
(function (global) {
  'use strict';

  const DataManager = {
    filterAndSort(rawData, visibleKeys, searchQuery, sortConfig) {
      let list = rawData;

      if (searchQuery) {
        list = list.filter(row =>
          visibleKeys.some(k => {
            const val = row[k];
            return val !== null && val !== undefined && String(val).toLowerCase().includes(searchQuery);
          })
        );
      }

      if (sortConfig.key) {
        const { key, direction } = sortConfig;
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

      return list;
    },

    getActiveSlice(filteredData, pageSize, currentPage) {
      if (!pageSize || pageSize <= 0) return filteredData;
      const start = (currentPage - 1) * pageSize;
      return filteredData.slice(start, start + pageSize);
    },

    exportCSV(visibleCols, sourceRows, filename = 'tablo-verisi.csv') {
      const escapeCSV = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [
        visibleCols.map(c => escapeCSV(c.title)).join(';'),
        ...sourceRows.map(row => visibleCols.map(c => escapeCSV(row[c.key])).join(';'))
      ];

      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  global.VDGInternal = global.VDGInternal || {};
  global.VDGInternal.DataManager = DataManager;
})(window);
