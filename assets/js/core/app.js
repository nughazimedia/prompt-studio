/* ============================================
   PROMPT STUDIO - Router & App Bootstrap (v3.1)
   Flat single-line tools menu + footer + GitHub publish
   ============================================ */

WTS.Router = {
  switchTool(toolId, restoreState = false) {
    const tool = WTS.Registry.get(toolId);
    if (!tool) {
      WTS.Notify.error('Tool tidak ditemukan: ' + toolId);
      return;
    }
    if (!tool.ready) {
      WTS.ShowComingSoon(tool);
      return;
    }

    // Unmount previous
    if (WTS.currentTool && WTS.currentTool.unmount) {
      WTS.currentTool.unmount();
    }

    WTS.currentTool = tool;
    WTS.State.set('toolId', toolId);

    // Update canvas toolbar name
    const toolNameEl = document.querySelector('.canvas-toolbar .tool-name');
    if (toolNameEl) {
      toolNameEl.innerHTML = `<span class="tool-icon">${tool.icon}</span> ${tool.name}`;
    }

    // Mount tool
    if (tool.mount) tool.mount();

    // Restore state if needed
    if (restoreState) {
      const saved = WTS.State.getToolState(toolId);
      if (Object.keys(saved).length > 0 && tool.restoreState) {
        tool.restoreState(saved);
      }
    }

    // Save pref
    WTS.Storage.savePrefs({ lastTool: toolId });

    // Close dropdown
    document.querySelector('.tools-dropdown')?.classList.remove('open');

    WTS.History.clear();

    // Update footer counts
    WTS.App.updateFooterCounts();

    // Re-render dropdown to update active state
    WTS.App.buildToolsDropdown();
  },
};

WTS.ShowComingSoon = function(tool) {
  const canvas = document.querySelector('.canvas-container');
  if (canvas) {
    canvas.innerHTML = `
      <div class="coming-soon-screen">
        <div class="icon">${tool.icon}</div>
        <h2>${tool.name}</h2>
        <p>Tool ini sedang dalam pengembangan dan akan tersedia di versi mendatang.</p>
        <p class="text-muted text-sm">Kategori: ${WTS.Registry.getCategory(tool.category)?.name || ''}</p>
        <span class="badge">Coming Soon</span>
      </div>
    `;
  }
  const sidebar = document.querySelector('.sidebar-content');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="coming-soon-screen" style="padding:30px 0">
        <p class="text-muted">Pengaturan akan tersedia saat tool diluncurkan.</p>
      </div>
    `;
  }
  WTS.Notify.info(tool.name + ' - Coming Soon');
};

/* ============================================
   APP Bootstrap
   ============================================ */
WTS.App = {
  zoom: 1,
  gridOn: false,

  init() {
    WTS.Notify.init();
    WTS.Modal.init();
    WTS.Loading.init();
    WTS.GitHubPublisher.init();
    WTS.SavedPrompts.init();

    this.cacheElements();
    this.bindHeader();
    this.bindFooter();
    this.bindCanvas();
    this.buildToolsDropdown();
    this.bindKeyboard();

    // Restore last tool or open default
    const prefs = WTS.Storage.getPrefs();
    const startTool = prefs.lastTool || 'cat-semua';
    WTS.Router.switchTool(startTool, false);

    this.updateFooterCounts();
    WTS.SavedPrompts.updateBadge();

    console.log('PROMPT STUDIO v' + WTS.version + ' ready');
  },

  cacheElements() {
    this.el = {
      undoBtn: document.querySelector('[data-action="undo"]'),
      redoBtn: document.querySelector('[data-action="redo"]'),
      resetBtn: document.querySelector('[data-action="reset"]'),
      zoomInBtn: document.querySelector('[data-canvas="zoom-in"]'),
      zoomOutBtn: document.querySelector('[data-canvas="zoom-out"]'),
      fitBtn: document.querySelector('[data-canvas="fit"]'),
      fullscreenBtn: document.querySelector('[data-canvas="fullscreen"]'),
      gridBtn: document.querySelector('[data-canvas="grid"]'),
      zoomDisplay: document.querySelector('.zoom-display'),
    };
  },

  bindHeader() {
    // Tools menu toggle
    const menuBtn = document.querySelector('.header-tools-menu > button');
    const dropdown = document.querySelector('.tools-dropdown');
    if (menuBtn) {
      menuBtn.onclick = (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
      };
    }
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-tools-menu')) {
        dropdown?.classList.remove('open');
      }
    });

    // === GLOBAL SEARCH (header) ===
    const searchInput = document.getElementById('header-search-input');
    if (searchInput) {
      let deb = null;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(deb);
        deb = setTimeout(() => {
          const q = e.target.value;
          if (!WTS.Tools.PromptCatalog) return;
          // Determine if current tool is catalog-based (category is one of the prompt categories)
          const cur = WTS.currentTool;
          const isCatalogTool = cur && ['video','gambar','pendidikan','sosmed','bisnis','penulisan','kreatif','teknologi','semua','fav'].includes(cur.category);
          if (isCatalogTool) {
            // Just update search state and re-render
            WTS.Tools.PromptCatalog.state.q = q;
            WTS.Tools.PromptCatalog.renderCanvas();
          } else {
            // If user typed something, switch to "Semua Prompt" with search active
            if (q.trim().length > 0) {
              WTS.Tools.PromptCatalog.state.q = q;
              WTS.Router.switchTool('cat-semua', false);
              // switchTool will mount catalog and call renderCanvas (which uses state.q)
              // Re-focus search input (since switchTool re-renders dropdown)
              const ns = document.getElementById('header-search-input');
              if (ns) { ns.focus(); ns.setSelectionRange(ns.value.length, ns.value.length); }
            }
          }
        }, 200);
      });
    }

    // Header actions
    this.el.undoBtn?.addEventListener('click', () => WTS.History.undo());
    this.el.redoBtn?.addEventListener('click', () => WTS.History.redo());
    this.el.resetBtn?.addEventListener('click', () => {
      WTS.Modal.confirm({
        title: 'Reset Tool',
        message: 'Reset semua pengaturan tool saat ini?',
        confirmText: 'Reset',
        danger: true,
        onConfirm: () => {
          if (WTS.currentTool && WTS.currentTool.onReset) WTS.currentTool.onReset();
          WTS.History.clear();
          WTS.Notify.success('Tool direset');
        }
      });
    });

    // Code Generator (header button)
    document.querySelector('[data-action="code-generator"]')?.addEventListener('click', () => {
      WTS.Router.switchTool('code-generator', false);
    });

    // GitHub publish (header)
    document.querySelector('[data-action="github-publish"]')?.addEventListener('click', () => {
      WTS.GitHubPublisher.show();
    });

    // Save prompt (header) - tampilkan list prompt tersimpan
    document.querySelector('[data-action="save-prompt"]')?.addEventListener('click', () => {
      WTS.SavedPrompts.showList();
    });

    // Export catalog (header) - download prompt-catalog.js baru
    document.querySelector('[data-action="export-catalog"]')?.addEventListener('click', () => {
      WTS.CatalogExporter.export();
    });

    // Donate (header)
    document.querySelector('[data-action="donate"]')?.addEventListener('click', () => {
      WTS.Donate.show();
    });

    // Mobile sidebar toggle
    document.querySelector('.mobile-sidebar-toggle')?.addEventListener('click', () => {
      document.querySelector('.app-sidebar').classList.toggle('open');
    });
  },

  bindFooter() {
    // Footer links
    document.querySelectorAll('.app-footer [data-action]').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const action = el.dataset.action;
        if (action === 'github-publish') {
          WTS.GitHubPublisher.show();
        } else if (action === 'download-zip') {
          WTS.GitHubPublisher.downloadZip();
        } else if (action === 'code-generator') {
          WTS.Router.switchTool('code-generator', false);
        } else if (action === 'save-prompt') {
          WTS.SavedPrompts.showList();
        } else if (action === 'export-catalog') {
          WTS.CatalogExporter.export();
        } else if (action === 'donate') {
          WTS.Donate.show();
        }
      };
    });
  },

  bindCanvas() {
    this.el.zoomInBtn?.addEventListener('click', () => this.setZoom(this.zoom + 0.1));
    this.el.zoomOutBtn?.addEventListener('click', () => this.setZoom(this.zoom - 0.1));
    this.el.fitBtn?.addEventListener('click', () => this.fitToScreen());
    this.el.fullscreenBtn?.addEventListener('click', () => this.toggleFullscreen());
    this.el.gridBtn?.addEventListener('click', () => this.toggleGrid());
  },

  bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (['input', 'textarea', 'select'].includes(tag)) return;

      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault(); WTS.History.undo();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault(); WTS.History.redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        WTS.GitHubPublisher.show();
      }
    });
  },

  /* ============================================
     FLAT SINGLE-LINE TOOLS DROPDOWN
     ============================================ */
  buildToolsDropdown() {
    const dropdown = document.querySelector('.tools-dropdown');
    if (!dropdown) return;

    const currentToolId = WTS.State.get('toolId');
    // Get prompt count per category (lazy build catalog)
    let catalog = null;
    try { catalog = WTS.Tools.PromptCatalog?.build(); } catch(e) {}

    const items = WTS.Registry.categories.map(cat => {
      // Find tool for this category (1 tool per category in flat menu)
      const tools = WTS.Registry.byCategory(cat.id);
      const tool = tools[0] || tools.find(t => t.category === cat.id);
      if (!tool) return '';
      // Compute count
      let count = 0;
      if (catalog) {
        if (cat.id === 'semua') count = catalog.length;
        else if (cat.id === 'builder') count = 1;
        else count = catalog.filter(p => p.cat === cat.id).length;
      }
      const isActive = tool.id === currentToolId;
      return `
        <div class="tool-item ${tool.ready ? '' : 'disabled'} ${isActive ? 'active' : ''}" data-tool="${tool.id}" title="${cat.name}">
          <span style="display:flex;align-items:center;gap:6px;flex:1;overflow:hidden">
            <span class="tool-icon">${cat.icon}</span>
            <span class="tool-name-text">${cat.name}</span>
          </span>
          ${count > 0 ? `<span class="tool-count">${count}</span>` : ''}
        </div>
      `;
    }).join('');

    dropdown.innerHTML = `
      <div class="flat-head">
        <span>📋 Pilih Kategori</span>
        <span class="count">${WTS.Registry.categories.length} menu</span>
      </div>
      ${items}
    `;

    dropdown.querySelectorAll('.tool-item[data-tool]').forEach(el => {
      el.onclick = (e) => {
        const id = el.dataset.tool;
        const tool = WTS.Registry.get(id);
        if (!tool) return;
        if (!tool.ready) {
          WTS.ShowComingSoon(tool);
          dropdown.classList.remove('open');
          return;
        }
        WTS.Router.switchTool(id, false);
        dropdown.classList.remove('open');
      };
    });
  },

  /* ============================================
     FOOTER COUNTS
     ============================================ */
  updateFooterCounts() {
    try {
      const catalog = WTS.Tools.PromptCatalog?.build();
      if (catalog) {
        const promptCount = catalog.length;
        const catCount = WTS.Tools.PromptCatalog.CATEGORIES.length;
        const pc = document.getElementById('footer-prompt-count');
        const cc = document.getElementById('footer-cat-count');
        if (pc) pc.textContent = '📋 ' + promptCount + ' prompt';
        if (cc) cc.textContent = '📂 ' + catCount + ' kategori';
      }
    } catch(e) {
      // Catalog not yet loaded
    }
  },

  setZoom(z) {
    this.zoom = Math.max(0.1, Math.min(4, z));
    const stage = document.querySelector('.canvas-stage');
    if (stage) {
      stage.style.transform = `scale(${this.zoom})`;
    }
    if (this.el.zoomDisplay) {
      this.el.zoomDisplay.textContent = Math.round(this.zoom * 100) + '%';
    }
  },

  fitToScreen() {
    const container = document.querySelector('.canvas-container');
    const stage = document.querySelector('.canvas-stage');
    if (!container || !stage) return;
    const cw = container.clientWidth - 48;
    const ch = container.clientHeight - 48;
    const sw = stage.offsetWidth;
    const sh = stage.offsetHeight;
    if (sw === 0 || sh === 0) return;
    const scale = Math.min(cw / sw, ch / sh, 1);
    this.setZoom(scale);
  },

  toggleFullscreen() {
    const canvasArea = document.querySelector('.app-canvas-area');
    if (!document.fullscreenElement) {
      canvasArea.requestFullscreen?.().then(() => {
        WTS.Notify.info('Mode layar penuh (Esc untuk keluar)');
      }).catch(() => WTS.Notify.error('Browser tidak mendukung fullscreen'));
    } else {
      document.exitFullscreen?.();
    }
  },

  toggleGrid() {
    this.gridOn = !this.gridOn;
    document.querySelector('.canvas-stage')?.classList.toggle('grid-on', this.gridOn);
    this.el.gridBtn?.style.setProperty('color', this.gridOn ? 'var(--accent)' : '');
  },

  updateHistoryButtons() {
    if (this.el.undoBtn) this.el.undoBtn.disabled = !WTS.History.canUndo();
    if (this.el.redoBtn) this.el.redoBtn.disabled = !WTS.History.canRedo();
  },

  escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },
};

// Boot when DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => WTS.App.init());
} else {
  WTS.App.init();
}
