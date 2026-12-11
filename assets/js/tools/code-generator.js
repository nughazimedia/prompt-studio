/* ============================================
   PROMPT STUDIO - Code Generator (Simple Mode)
   Buat prompt baru, simpan ke koleksi, export ke
   prompt-catalog.js. Kategori terbatas 8 default.
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.CodeGenerator = {
  state: {
    title: '',
    cat: 'video',
    subcat: '',
    prompt: '',
    source: 'Custom',
  },

  init() {},
  mount() {
    this.renderSidebar();
    this.renderCanvas();
  },
  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.overflowX=''; c.style.display=''; }
  },
  captureState() { return JSON.parse(JSON.stringify(this.state)); },
  restoreState(s) {
    if (s) {
      this.state = Object.assign(this.state, s);
      this.renderSidebar();
      this.renderCanvas();
    }
  },
  reset() {
    this.state = { title: '', cat: 'video', subcat: '', prompt: '', source: 'Custom' };
    this.renderSidebar();
    this.renderCanvas();
  },
  showExport() {
    // Trigger catalog export
    if (WTS.CatalogExporter) WTS.CatalogExporter.export();
  },

  _esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  _escJsStr(s) {
    if (s == null) return '';
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${');
  },

  /* ============================================
     Get all categories (default only — custom categories disabled)
     ============================================ */
  getAllCategories() {
    return [
      { id: 'video',      icon: '🎬', name: 'Video', custom: false },
      { id: 'gambar',     icon: '🖼️', name: 'Gambar', custom: false },
      { id: 'pendidikan', icon: '🎓', name: 'Pendidikan', custom: false },
      { id: 'sosmed',     icon: '📱', name: 'Sosial Media', custom: false },
      { id: 'bisnis',     icon: '💼', name: 'Bisnis', custom: false },
      { id: 'penulisan',  icon: '✍️', name: 'Penulisan', custom: false },
      { id: 'kreatif',    icon: '🎨', name: 'Kreatif', custom: false },
      { id: 'teknologi',  icon: '💻', name: 'Teknologi', custom: false },
    ];
  },

  /* ============================================
     SIDEBAR
     ============================================ */
  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const s = this.state;
    sidebar.innerHTML = `
      <div class="cg-sidebar-scroll">
        <div class="section-divider">⚙ Code Generator</div>
        <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
          Buat prompt baru dan simpan ke koleksi. Klik <strong style="color:var(--accent)">Export</strong> di header untuk download <code style="background:var(--bg-base);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);color:var(--accent)">prompt-catalog.js</code> baru.
        </div>
      </div>

      <div class="cg-sidebar-actions">
        <button class="btn-block btn-primary mb-2" data-action="save">💾 Simpan Prompt</button>
        <button class="btn-block btn-secondary" data-action="reset">↺ Reset Form</button>
      </div>
    `;

    sidebar.querySelector('[data-action="save"]').onclick = () => this.saveCurrentPrompt();
    sidebar.querySelector('[data-action="reset"]').onclick = () => {
      WTS.Modal.confirm({
        title: 'Reset Form', message: 'Kosongkan semua field?', confirmText: 'Reset', danger: true,
        onConfirm: () => { this.reset(); WTS.Notify.success('Form direset'); }
      });
    };
  },

  /* ============================================
     CANVAS
     ============================================ */
  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.overflowX = 'hidden';
    container.style.display = 'block';

    if (!document.getElementById('cg-styles')) {
      const style = document.createElement('style');
      style.id = 'cg-styles';
      style.textContent = `
        .cg-root { max-width: 900px; margin: 0 auto; padding: 20px; width: 100%; box-sizing: border-box; overflow-x: hidden; }
        .cg-grid { display: grid; gap: 16px; min-width: 0; }
        .cg-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 16px; min-width: 0; overflow: hidden; }
        .cg-card-title { font-size: 14px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; color: var(--text-primary); }
        .cg-card-title .icon { color: var(--accent); font-size: 16px; }
        .cg-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; min-width: 0; }
        .cg-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; min-width: 0; }
        .cg-field { margin-bottom: 10px; }
        .cg-field label { display: block; font-size: 11px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px; }
        .cg-field input, .cg-field textarea, .cg-field select {
          width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border);
          background: var(--bg-input); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none;
          box-sizing: border-box;
        }
        .cg-field input:focus, .cg-field textarea:focus, .cg-field select:focus {
          border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft);
        }
        .cg-field textarea { min-height: 60px; resize: vertical; font-family: inherit; }
        .cg-field .hint { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
        .cg-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
        .cg-btn { padding: 9px 16px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; font-family: inherit; display: inline-flex; align-items: center; gap: 6px; }
        .cg-btn-primary { background: var(--accent); color: #fff; }
        .cg-btn-primary:hover { background: var(--accent-hover); }
        .cg-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .cg-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
        /* Sidebar layout: scrollable content + fixed actions */
        .cg-sidebar-scroll { flex: 1; overflow-y: auto; padding: 16px; }
        .cg-sidebar-actions { border-top: 1px solid var(--border); padding: 12px 16px; background: var(--bg-panel); flex-shrink: 0; }
        @media (max-width: 768px) { .cg-row-2, .cg-row-3 { grid-template-columns: 1fr; } .cg-root { padding: 12px; } }
        @media (max-width: 380px) { .cg-root { padding: 8px; } .cg-card { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const s = this.state;
    const allCats = this.getAllCategories();

    container.innerHTML = `
      <div class="cg-root">
        <div class="cg-grid">

          <!-- Metadata prompt -->
          <div class="cg-card">
            <div class="cg-card-title"><span class="icon">📋</span> Metadata Prompt</div>
            <div class="cg-row-2">
              <div class="cg-field">
                <label>Judul Prompt</label>
                <input type="text" id="cg-title" value="${this._esc(s.title)}" placeholder="Contoh: Caption Instagram Jualan">
              </div>
              <div class="cg-field">
                <label>Sumber</label>
                <input type="text" id="cg-source" value="${this._esc(s.source)}" placeholder="Custom / Bank Prompt / dll">
              </div>
            </div>
            <div class="cg-row-2">
              <div class="cg-field">
                <label>Kategori</label>
                <select id="cg-cat">
                  ${allCats.map(c =>
                    `<option value="${c.id}" ${s.cat === c.id ? 'selected' : ''}>${c.icon} ${this._esc(c.name)}</option>`
                  ).join('')}
                </select>
              </div>
              <div class="cg-field">
                <label>Sub-kategori</label>
                <input type="text" id="cg-subcat" value="${this._esc(s.subcat)}" placeholder="Contoh: Caption, Tutorial, RPP">
              </div>
            </div>
          </div>

          <!-- Simple mode: teks prompt -->
          <div class="cg-card">
            <div class="cg-card-title"><span class="icon">📝</span> Isi Prompt</div>
            <div class="cg-field">
              <label>Teks Prompt Lengkap</label>
              <textarea id="cg-prompt" style="min-height:280px;font-family:var(--font-mono);font-size:12px" placeholder="Tulis prompt lengkap di sini. Gunakan [kurung siku] untuk placeholder yang bisa diisi user.&#10;&#10;Contoh:&#10;Buatkan 5 caption Instagram untuk [nama produk]. Target pembeli: [target pembeli]. Setiap caption harus punya hook, 3 manfaat, dan CTA.">${this._esc(s.prompt)}</textarea>
              <div class="hint">💡 Gunakan <code>[kurung siku]</code> untuk placeholder yang bisa diisi user saat pakai prompt.</div>
            </div>
            <div class="cg-actions">
              <button class="cg-btn cg-btn-primary" id="cg-copy">📋 Salin Prompt</button>
              <button class="cg-btn cg-btn-ghost" id="cg-download">💾 Download .txt</button>
            </div>
          </div>

        </div>
      </div>
    `;

    // Bind events
    ['title','source','cat','subcat','prompt'].forEach(id => {
      const el = document.getElementById('cg-' + id);
      if (el) {
        const handler = () => {
          this.state[id] = el.value;
        };
        el.addEventListener('input', handler);
        el.addEventListener('change', handler);
      }
    });
    document.getElementById('cg-copy').onclick = () => this.copyPrompt();
    document.getElementById('cg-download').onclick = () => this.downloadPrompt();
  },

  copyPrompt() {
    const s = this.state;
    if (!s.prompt.trim()) {
      WTS.Notify.warning('Isi teks prompt dulu');
      return;
    }
    this.copyText(s.prompt, 'Prompt tersalin! Tempel ke ChatGPT/Gemini/Claude.');
  },

  downloadPrompt() {
    const s = this.state;
    if (!s.prompt.trim()) {
      WTS.Notify.warning('Isi teks prompt dulu');
      return;
    }
    const title = (s.title || 'prompt').replace(/[^\w\d\-_\. ]/g, '_').substring(0, 60);
    WTS.Exporter.downloadText(s.prompt, title + '.txt', 'text/plain');
    WTS.Notify.success('Prompt diunduh sebagai ' + title + '.txt');
  },

  /* ============================================
     SAVE CURRENT PROMPT to WTS.SavedPrompts
     ============================================ */
  saveCurrentPrompt() {
    const s = this.state;
    if (!s.prompt.trim()) {
      WTS.Notify.warning('Isi teks prompt dulu sebelum simpan');
      return;
    }
    if (!s.title.trim()) {
      WTS.Notify.warning('Isi Judul Prompt dulu');
      return;
    }

    const promptObj = {
      cat: s.cat || 'video',
      subcat: s.subcat || 'Umum',
      t: s.title,
      p: s.prompt,
      source: s.source || 'Custom',
      mode: 'simple',
    };

    WTS.SavedPrompts.add(promptObj);
    WTS.Notify.success(`"${s.title}" disimpan! Total: ${WTS.SavedPrompts.count()} prompt tersimpan.`);
  },

  copyText(text, msg) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        WTS.Notify.success(msg || 'Tersalin!');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg || 'Tersalin!')).catch(fallback);
    } else { fallback(); }
  },
};

console.log('CodeGenerator (simple only) loaded');
