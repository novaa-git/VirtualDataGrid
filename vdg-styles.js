/**
 * VirtualDataGrid v3.0 - Styles & Themes Module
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

  global.VDGInternal = global.VDGInternal || {};
  global.VDGInternal.THEMES = THEMES;
  global.VDGInternal.injectStyles = injectStyles;
})(window);
