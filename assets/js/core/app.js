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
    WTS.SavedPrompts.init();

    // Refresh categories (load custom dari localStorage)
    WTS.Registry.refreshCategories();

    this.cacheElements();
    this.bindHeader();
    this.bindFooter();
    this.initMarquee();
    this.buildToolsDropdown();
    this.bindKeyboard();

    // Restore last tool or open default
    const prefs = WTS.Storage.getPrefs();
    const startTool = prefs.lastTool || 'cat-semua';
    WTS.Router.switchTool(startTool, false);

    this.updateFooterCounts();
    this.initVisitorStats();
    WTS.SavedPrompts.updateBadge();

    console.log('PROMPT STUDIO v' + WTS.version + ' ready');
  },

  cacheElements() {
    this.el = {
      undoBtn: document.querySelector('[data-action="undo"]'),
      redoBtn: document.querySelector('[data-action="redo"]'),
      resetBtn: document.querySelector('[data-action="reset"]'),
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
      document.getElementById('sidebar-backdrop')?.classList.toggle('show');
    });
    // Tap backdrop to close sidebar
    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
      document.querySelector('.app-sidebar').classList.remove('open');
      document.getElementById('sidebar-backdrop')?.classList.remove('show');
    });
  },

  bindFooter() {
    // Footer links
    document.querySelectorAll('.app-footer [data-action]').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const action = el.dataset.action;
        if (action === 'code-generator') {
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

  /* ============================================
     MARQUEE GREETING (dinamis sesuai waktu)
     ============================================ */
  initMarquee() {
    const el = document.getElementById('marquee-greeting');
    if (!el) return;
    this.renderMarquee();
    // Update every minute
    this._marqueeInterval = setInterval(() => this.renderMarquee(), 60000);
  },

  renderMarquee() {
    const el = document.getElementById('marquee-greeting');
    if (!el) return;
    const now = new Date();
    const h = now.getHours();
    let greeting, icon;
    if (h < 5) { greeting = 'Selamat malam'; icon = '🌙'; }
    else if (h < 11) { greeting = 'Selamat pagi'; icon = '☀️'; }
    else if (h < 15) { greeting = 'Selamat siang'; icon = '🌞'; }
    else if (h < 18) { greeting = 'Selamat sore'; icon = '🌤️'; }
    else if (h < 22) { greeting = 'Selamat malam'; icon = '🌆'; }
    else { greeting = 'Selamat malam'; icon = '🌙'; }
    const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    el.innerHTML = `
      <div class="marquee-track">
        <span class="greeting-icon">${icon}</span> ${greeting}, Selamat datang di PROMPT STUDIO!
        <span class="greeting-icon">•</span> Waktu sekarang: <span class="greeting-time">${time}</span> WIB
        <span class="greeting-icon">•</span> ${date}
        <span class="greeting-icon">•</span> Buat prompt AI profesional dengan format 7-elemen terstruktur
        <span class="greeting-icon">•</span> 670+ prompt siap pakai dalam 10 kategori
        <span class="greeting-icon">•</span> Selamat berkarya!
      </div>
    `;
  },

  bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (['input', 'textarea', 'select'].includes(tag)) return;

      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault(); WTS.History.undo();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault(); WTS.History.redo();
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

  /* ============================================
     VISITOR STATS (footer)
     - Hit counter: Abacus (https://abacus.jasoncameron.dev) gratis,
       tanpa signup, tanpa API key, mendukung CORS. Menggunakan
       namespace unik per-deployment agar tidak bocor antar repo.
     - GitHub stars badge: shields.io, link ke repo.
     ============================================ */
  VISITOR_STATS: {
    // === GANTI dengan repo GitHub Anda setelah publish ===
    // Format: 'username/repo' (mis. 'zai/prompt-studio').
    // Kosongkan ('') untuk menyembunyikan badge bintang.
    githubRepo: 'username/prompt-studio',
    // Namespace unik untuk hit counter (ganti agar count mulai dari 0).
    hitNamespace: 'prompt-studio-v3',
    hitKey: 'visits',
  },

  initVisitorStats() {
    this._initHitCounter();
    this._initGithubStars();
  },

  _initHitCounter() {
    const el = document.getElementById('footer-visitor-count');
    if (!el) return;
    const ns = encodeURIComponent(this.VISITOR_STATS.hitNamespace);
    const key = encodeURIComponent(this.VISITOR_STATS.hitKey);
    const url = `https://abacus.jasoncameron.dev/hit/${ns}/${key}`;
    fetch(url, { method: 'GET' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
      .then(data => {
        const v = (data && typeof data.value === 'number') ? data.value : null;
        el.textContent = v != null ? ('👁 ' + this._formatCount(v)) : '👁 —';
      })
      .catch(() => { el.textContent = '👁 —'; });
    // Tampilkan placeholder sambil menunggu response
    el.textContent = '👁 …';
  },

  _initGithubStars() {
    const a = document.getElementById('footer-github-stars');
    if (!a) return;
    const repo = (this.VISITOR_STATS.githubRepo || '').trim();
    if (!repo || repo === 'username/prompt-studio') {
      // Repo belum dikonfigurasi → sembunyikan badge + separator-nya
      a.style.display = 'none';
      const sep = a.previousElementSibling;
      if (sep && sep.classList && sep.classList.contains('footer-stats-sep')) {
        sep.style.display = 'none';
      }
      return;
    }
    const repoPath = repo.replace(/^https?:\/\/github\.com\//, '').replace(/\/+$/, '');
    a.href = `https://github.com/${repoPath}`;
    const img = a.querySelector('img');
    if (img) {
      // Reset inline display (mungkin 'none' dari konfigurasi sebelumnya)
      a.style.display = '';
      const sep = a.previousElementSibling;
      if (sep && sep.classList && sep.classList.contains('footer-stats-sep')) {
        sep.style.display = '';
      }
      // Label ★ URL-encoded agar konsisten lintas browser
      img.src = `https://img.shields.io/github/stars/${repoPath}?style=flat&logo=github&color=yellow&label=%E2%98%85`;
      // Sembunyikan hanya jika gambar BENAR-BENAR gagal load (naturalWidth 0
      // setelah complete). Sekali event 'error' saat src diganti saat runtime
      // tidak boleh men-trigger hide permanen.
      img.onerror = () => {
        // Beri waktu browser menyelesaikan; cek state final
        setTimeout(() => {
          if (img.complete && img.naturalWidth === 0) {
            a.style.display = 'none';
            const s = a.previousElementSibling;
            if (s && s.classList && s.classList.contains('footer-stats-sep')) s.style.display = 'none';
          }
        }, 500);
      };
    }
  },

  _formatCount(n) {
    // 1.234 format (Indonesia) untuk angka besar
    if (n >= 1000) return n.toLocaleString('id-ID');
    return String(n);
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
