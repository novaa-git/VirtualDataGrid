# VirtualDataGrid v3.0

A zero-dependency, fixed-row-height, themeable, sticky-column virtual data grid component with conditional styling and custom cell templates.

> 🌐 **[Türkçe Okuyun (README.md)](./README.md)**

---

## 1. Modular Architecture & Load Order

To keep the codebase maintainable, the component is split into 4 independent modules communicating via the global `window.VDGInternal` namespace. Include them in your HTML page in the **exact order** below:

| File | Responsibility | Load Order |
| :--- | :--- | :--- |
| `vdg-styles.js` | Built-in themes (`light`, `dark`, `emerald`, `purple`) and dynamic CSS injection | **1st** (First) |
| `vdg-data.js` | Search filtering, locale-aware sorting, pagination slicing, and CSV export | **2nd** |
| `vdg-renderer.js` | DOM skeleton, drag-and-drop/resizable headers, and virtual row rendering engine | **3rd** |
| `vdg-core.js` | `VirtualDataGrid` main class, state persistence, keyboard navigation, and Public API | **4th** (Last) |

---

## 2. Quick Start

```html
<!-- 1. Grid Container -->
<div id="gridContainer"></div>

<!-- 2. Load Modules in Order -->
<script src="vdg-styles.js"></script>
<script src="vdg-data.js"></script>
<script src="vdg-renderer.js"></script>
<script src="vdg-core.js"></script>

<!-- 3. Initialize Grid -->
<script>
  const grid = new VirtualDataGrid('#gridContainer', {
    height: 460,
    rowHeight: 42,
    theme: 'light',
    storageKey: 'vdg_user_prefs',
    columns: [
      { key: 'id', title: 'ID', width: 80, sticky: true, align: 'center' },
      { key: 'name', title: 'Full Name', width: 200, sticky: true, editable: true },
      { key: 'department', title: 'Department', width: 160 },
      {
        key: 'salary',
        title: 'Salary',
        width: 140,
        align: 'right',
        editable: true,
        render: (val) => '$' + Number(val).toLocaleString('en-US'),
        cellStyle: (val) => val >= 85000 ? { fontWeight: '700', color: '#059669' } : null
      }
    ],
    data: [
      { id: 1, name: 'Jane Doe', department: 'Engineering', salary: 95000 },
      { id: 2, name: 'John Smith', department: 'Finance', salary: 72000 }
    ],
    onCellEdit: ({ row, key, oldValue, newValue }) => {
      console.log('Cell updated:', row.id, key, oldValue, '->', newValue);
    }
  });
</script>
```

---

## 3. Configuration Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `columns` | `Array<Object>` | `[]` | Array of column definition objects. |
| `data` | `Array<Object>` | `[]` | Array of row data objects (auto-assigns `_vdgId` if `id` is omitted). |
| `rowHeight` | `Number` | `42` | Fixed height of each row in pixels (`24` - `120`). |
| `height` | `Number` | `460` | Scrollable viewport height in pixels. |
| `buffer` | `Number` | `6` | Number of extra rows pre-rendered above and below the viewport. |
| `theme` | `String` | `'light'` | Built-in theme name: `'light'`, `'dark'`, `'emerald'`, or `'purple'`. |
| `customTheme` | `Object \| null` | `null` | Custom CSS variable overrides (e.g. `{'--vdg-primary': '#e11d48'}`). |
| `selectable` | `Boolean` | `true` | Enables row selection checkboxes in the leftmost column. |
| `stickySelection` | `Boolean` | `true` | Pins the selection checkbox column to the left on horizontal scroll. |
| `searchable` | `Boolean` | `true` | Displays the live search input in the top toolbar. |
| `exportable` | `Boolean` | `true` | Displays the CSV download button in the top toolbar. |
| `pageSize` | `Number` | `0` | `0` = Full virtual scrolling. `> 0` = Paginated mode with given size. |
| `storageKey` | `String \| null` | `null` | Persists column widths, order, and visibility in `localStorage`. |
| `rowClassName` | `Function \| null` | `null` | `(row, index) => string` — Adds conditional CSS classes to a row. |
| `rowStyle` | `Function \| null` | `null` | `(row, index) => Object \| string` — Applies conditional inline styles to a row. |
| `onCellEdit` | `Function \| null` | `null` | `({ row, key, oldValue, newValue }) => void` — Fired after a cell edit is committed. |
| `onSelectionChange` | `Function \| null` | `null` | `(selectedRows) => void` — Fired when row selection changes. |
| `onRowClick` | `Function \| null` | `null` | `(row, index) => void` — Fired when a row is clicked. |

---

## 4. Column Schema

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `key` | `String` | *(Required)* | Property key in the row data object. |
| `title` | `String` | `key` | Display title in the column header. |
| `width` | `Number` | `150` | Initial column width in pixels (minimum `60`). |
| `visible` | `Boolean` | `true` | Initial visibility state. |
| `sortable` | `Boolean` | `true` | Enables or disables sorting when clicking the header. |
| `editable` | `Boolean` | `false` | Enables inline editing on double-click or `Enter`. |
| `sticky` | `Boolean` | `false` | Pins the column to the left side of the grid. |
| `align` | `String` | `'left'` | Content alignment: `'left'`, `'center'`, or `'right'`. |
| `render` | `Function` | `null` | `(val, row, idx) => HTMLElement \| string` — Custom cell template renderer. |
| `cellStyle` | `Function` | `null` | `(val, row, idx) => Object \| string` — Conditional inline cell styling. |
| `cellClassName` | `Function` | `null` | `(val, row, idx) => string` — Conditional cell CSS class. |

---

## 5. Public API Methods

* `grid.setData(dataArray)` — Replaces grid data, clears selections, and re-applies active filters/sorting.
* `grid.setColumns(columnsArray)` — Dynamically updates column definitions at runtime.
* `grid.setTheme(themeName, customVars)` — Switches theme or applies custom CSS variable overrides.
* `grid.setRowHeight(heightPx)` — Updates row height (`24`–`120`) and recalculates virtual scroll layout.
* `grid.getSelectedRows()` — Returns an array of original data objects for all selected rows.
* `grid.clearSelection()` — Clears all active row selections.
* `grid.exportCSV(filename)` — Downloads visible columns as a UTF-8 BOM CSV file (exports only selected rows if any are selected).
* `grid.destroy()` — Removes global event listeners and cleans up the container DOM.

---

## 6. Keyboard Navigation

* **Arrow Keys (`↑` `↓` `←` `→`):** Navigate across cells and automatically scroll the viewport into view.
* **`Enter`:** Enters edit mode if the focused cell has `editable: true`.
* **`Escape`:** Cancels active inline cell editing.
* **`Space`:** Toggles selection for the focused row when `selectable: true` is enabled.
