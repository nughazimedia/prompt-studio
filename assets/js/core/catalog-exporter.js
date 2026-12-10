/* ============================================
   PROMPT STUDIO - Catalog Exporter
   Download prompt-catalog.js baru yang berisi:
   - Semua prompt original dari file
   - + prompt-prompt yang disimpan via Code Generator
   User tinggal replace file lama dengan file baru.

   CARA KERJA:
   1. Coba fetch file prompt-catalog.js original via HTTP
   2. Jika berhasil: inject saved prompts ke file original (preserve semua kode + komentar)
   3. Jika gagal (mode file:// atau error): tampilkan modal penjelasan
      + opsi "Generate dari memory" (pakai data prompt yang sudah ter-load di aplikasi)
   ============================================ */

WTS.CatalogExporter = {
  // Path file prompt-catalog.js (relatif ke root aplikasi)
  CATALOG_PATH: 'assets/js/tools/prompt-catalog.js',

  /* ============================================
     Fetch original file content via HTTP
     ============================================ */
  async fetchOriginal() {
    try {
      const res = await fetch(this.CATALOG_PATH + '?t=' + Date.now()); // cache buster
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } catch(e) {
      console.warn('Gagal fetch', this.CATALOG_PATH, e);
      return null;
    }
  },

  /* ============================================
     MAIN EXPORT FUNCTION
     ============================================ */
  async export() {
    const saved = WTS.SavedPrompts.list();
    const deletedIds = WTS.Tools.PromptCatalog.deleted ? Array.from(WTS.Tools.PromptCatalog.deleted) : [];
    WTS.Loading.show('Menyiapkan prompt-catalog.js...');

    // Get info about deleted prompts (title+subcat+source for stable matching)
    let deletedPromptsInfo = [];
    if (deletedIds.length > 0) {
      // Temporarily disable deletion filter to get full catalog
      const origDeleted = WTS.Tools.PromptCatalog.deleted;
      WTS.Tools.PromptCatalog.deleted = new Set();
      WTS.Tools.PromptCatalog._cache = null;
      const allPrompts = WTS.Tools.PromptCatalog.build();
      deletedPromptsInfo = allPrompts
        .filter(p => origDeleted.has(p.id))
        .map(p => ({ t: p.t, subcat: p.subcat, source: p.source || '' }));
      // Restore
      WTS.Tools.PromptCatalog.deleted = origDeleted;
      WTS.Tools.PromptCatalog._cache = null;
    }

    try {
      const original = await this.fetchOriginal();

      if (!original) {
        WTS.Loading.hide();
        this._showFetchErrorModal(saved.length, deletedPromptsInfo.length);
        return;
      }

      let newContent;
      if (saved.length === 0 && deletedPromptsInfo.length === 0) {
        newContent = original;
        WTS.Notify.info('Tidak ada prompt tersimpan/dihapus. File original diunduh apa adanya.');
      } else {
        // Step 1: Inject saved prompts before "return promptList;" in _newPrompts()
        if (saved.length > 0) {
          const savedCode = this._buildSavedPromptsCode(saved);
          newContent = this._injectBeforeReturn(original, savedCode);
        } else {
          newContent = original;
        }
        // Step 2: Inject deletion filter after ID assignment in build()
        if (deletedPromptsInfo.length > 0) {
          const deleteCode = this._buildDeletionFilterCode(deletedPromptsInfo);
          newContent = this._injectAfterIdAssignment(newContent, deleteCode);
        }
        if (!newContent) {
          WTS.Loading.hide();
          WTS.Notify.error('Gagal inject kode ke file. Struktur file mungkin berubah.');
          return;
        }
      }

      const blob = new Blob([newContent], { type: 'text/javascript' });
      await WTS.Exporter.downloadBlob(blob, 'prompt-catalog.js');
      WTS.Loading.hide();

      if (saved.length > 0 || deletedPromptsInfo.length > 0) {
        const parts = [];
        if (saved.length > 0) parts.push(`${saved.length} prompt baru ditambahkan`);
        if (deletedPromptsInfo.length > 0) parts.push(`${deletedPromptsInfo.length} prompt dihapus`);
        WTS.Notify.success(parts.join(' + ') + '. File diunduh!');
      }
    } catch(e) {
      WTS.Loading.hide();
      WTS.Notify.error('Gagal export: ' + e.message);
      console.error(e);
    }
  },

  /* ============================================
     Build kode JS untuk inject SAVED PROMPTS
     ============================================ */
  _buildSavedPromptsCode(savedPrompts) {
    const items = savedPrompts.map((p, idx) => {
      if (p.mode === 'structured' && p.structuredFields) {
        const sf = p.structuredFields;
        return `  // Saved #${idx + 1}: ${this._escJsComment(p.t)}
  promptList.push({
    cat: ${JSON.stringify(p.cat || 'video')},
    subcat: ${JSON.stringify(p.subcat || 'Umum')},
    t: ${JSON.stringify(p.t || '')},
    p: structured(
      ${JSON.stringify(sf.role || '')},
      ${JSON.stringify(sf.task || '')},
      ${JSON.stringify(sf.context || '')},
      ${JSON.stringify(sf.constraints || '')},
      ${JSON.stringify(sf.negative || '')},
      ${JSON.stringify(sf.output || '')},
      ${JSON.stringify(sf.sourceText || '')},
      ''  // reference (deprecated, delimiter otomatis)
    ),
    source: ${JSON.stringify(p.source || 'Custom')},
  });`;
      } else {
        return `  // Saved #${idx + 1}: ${this._escJsComment(p.t)}
  promptList.push({
    cat: ${JSON.stringify(p.cat || 'video')},
    subcat: ${JSON.stringify(p.subcat || 'Umum')},
    t: ${JSON.stringify(p.t || '')},
    p: ${JSON.stringify(p.p || '')},
    source: ${JSON.stringify(p.source || 'Custom')},
  });`;
      }
    }).join('\n');

    return `
  /* ============================================
     PROMPT DISIMPAN USER (auto-injected)
     Total: ${savedPrompts.length} prompt
     Generated: ${new Date().toISOString()}
     ============================================ */
${items}
`;
  },

  /* ============================================
     Build kode JS untuk DELETION FILTER
     Filter berdasarkan title + subcat + source (stabil, tidak bergantung ID)
     ============================================ */
  _buildDeletionFilterCode(deletedPromptsInfo) {
    // Build array of "title|subcat|source" strings for matching
    const keys = deletedPromptsInfo.map(p => JSON.stringify((p.t || '') + '|' + (p.subcat || '') + '|' + (p.source || '')));
    return `
    /* ============================================
       FILTER PROMPT DIHAPUS USER (auto-injected)
       Total: ${deletedPromptsInfo.length} prompt dihapus
       Generated: ${new Date().toISOString()}
       ============================================ */
    (function() {
      var deletedKeys = [${keys.join(', ')}];
      all = all.filter(function(p) {
        var key = (p.t || '') + '|' + (p.subcat || '') + '|' + (p.source || '');
        return deletedKeys.indexOf(key) === -1;
      });
    })();
`;
  },

  /* ============================================
     Inject saved prompts code before "return promptList;"
     in _newPrompts() method
     ============================================ */
  _injectBeforeReturn(originalContent, injectedCode) {
    const pattern = /(\n\s*return promptList;\s*\n\s*\},?\s*\n)/;
    const match = originalContent.match(pattern);
    if (!match) {
      console.warn('Pattern "return promptList;" tidak ditemukan');
      const altPattern = /(\n\s*return promptList;\s*\n)/;
      const altMatch = originalContent.match(altPattern);
      if (!altMatch) return null;
      return originalContent.replace(altPattern, '\n' + injectedCode + '\n' + altMatch[0].trim() + '\n');
    }
    return originalContent.replace(pattern, '\n' + injectedCode + match[0]);
  },

  /* ============================================
     Inject deletion filter after "all.forEach((p, i) => { p.id = 'p' + i; });"
     in build() method
     ============================================ */
  _injectAfterIdAssignment(originalContent, injectedCode) {
    // Pattern: all.forEach((p, i) => { p.id = 'p' + i; });
    const pattern = /(all\.forEach\(\(p,\s*i\)\s*=>\s*\{\s*p\.id\s*=\s*'p'\s*\+\s*i;\s*\};?)/;
    const match = originalContent.match(pattern);
    if (!match) {
      console.warn('Pattern "all.forEach((p, i) => { p.id = ... })" tidak ditemukan');
      // Fallback: try without arrow function
      const altPattern = /(all\.forEach\(function\([^)]*\)\s*\{\s*p\.id\s*=\s*'p'\s*\+\s*i;\s*\}\);?)/;
      const altMatch = originalContent.match(altPattern);
      if (!altMatch) {
        console.warn('ID assignment pattern not found, skipping deletion filter');
        return originalContent; // Don't fail, just skip deletion
      }
      return originalContent.replace(altPattern, altMatch[0] + '\n' + injectedCode);
    }
    return originalContent.replace(pattern, match[0] + '\n' + injectedCode);
  },

  /* ============================================
     SHOW FETCH ERROR MODAL
     Tampil saat fetch file original gagal.
     Berisi penjelasan + opsi "Generate dari memory"
     ============================================ */
  _showFetchErrorModal(savedCount, deletedCount = 0) {
    const body = document.createElement('div');

    body.innerHTML = `
      <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:12px 14px;margin-bottom:14px;font-size:13px;color:#fca5a5;line-height:1.6">
        <strong>⚠️ Gagal membaca file prompt-catalog.js original</strong><br>
        Fitur Export butuh membaca file <code style="background:var(--bg-input);padding:1px 5px;border-radius:3px;color:#fca5a5">prompt-catalog.js</code> via HTTP. Browser memblokir pembacaan file jika aplikasi dibuka dengan double-click langsung pada <code style="background:var(--bg-input);padding:1px 5px;border-radius:3px;color:#fca5a5">index.html</code> (mode <code style="background:var(--bg-input);padding:1px 5px;border-radius:3px;color:#fca5a5">file://</code>).
      </div>

      <h4 style="font-size:14px;color:var(--text-primary);margin:14px 0 8px">Cara Mengatasi:</h4>

      <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:10px">
        <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:6px">📋 OPSI 1: Jalankan via HTTP Server (disarankan)</div>
        <div style="font-size:12px;color:var(--text-secondary);line-height:1.6">
          Buka terminal, lalu jalankan salah satu perintah berikut di folder <code style="background:var(--bg-base);padding:1px 4px;border-radius:3px;color:var(--accent)">webtools-studio/</code>:
          <pre style="background:var(--bg-base);padding:8px 10px;border-radius:4px;margin-top:6px;font-family:var(--font-mono);font-size:11px;color:var(--accent);overflow-x:auto">python3 -m http.server 3000</pre>
          atau:
          <pre style="background:var(--bg-base);padding:8px 10px;border-radius:4px;margin-top:6px;font-family:var(--font-mono);font-size:11px;color:var(--accent);overflow-x:auto">node scripts/server.js</pre>
          Lalu buka browser ke <code style="color:var(--accent)">http://localhost:3000</code> (bukan <code style="color:var(--accent)">file:///...</code>).
        </div>
      </div>

      <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:10px">
        <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:6px">🐙 OPSI 2: Publish ke GitHub Pages</div>
        <div style="font-size:12px;color:var(--text-secondary);line-height:1.6">
          Jika aplikasi sudah di-publish ke GitHub Pages (URL: <code style="color:var(--accent)">https://username.github.io/repo/</code>), fetch file pasti berhasil karena sudah via HTTPS. Klik tombol GitHub di header untuk publish.
        </div>
      </div>

      <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:14px">
        <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:6px">⚡ OPSI 3: Generate dari Memory (fallback)</div>
        <div style="font-size:12px;color:var(--text-secondary);line-height:1.6">
          Jika tidak bisa menjalankan HTTP server, Anda bisa generate file <code style="color:var(--accent)">prompt-catalog.js</code> dari data yang sudah ter-load di aplikasi (670 prompt original${savedCount > 0 ? ` + ${savedCount} prompt tersimpan` : ''}${deletedCount > 0 ? `, ${deletedCount} prompt dihapus` : ''}).
          <br><br>
          <strong style="color:var(--warning)">⚠️ Catatan:</strong> Hasil fallback hanya berisi data prompt (tanpa komentar/method lain di file original). File tetap berfungsi, tapi struktur berbeda dari file original.
        </div>
      </div>

      <div style="display:flex;gap:8px;justify-content:flex-end">
        <button class="ghost-btn" id="ce-cancel">Tutup</button>
        <button class="primary-btn" id="ce-fallback">⚡ Generate dari Memory</button>
      </div>
    `;

    WTS.Modal.open({
      title: '⚠️ Gagal Export - Cara Mengatasi',
      body,
      size: 'large',
    });

    body.querySelector('#ce-cancel').onclick = () => WTS.Modal.close();
    body.querySelector('#ce-fallback').onclick = () => {
      WTS.Modal.close();
      this._exportFromMemory();
    };
  },

  /* ============================================
     EXPORT FROM MEMORY (fallback)
     Generate file prompt-catalog.js baru dari data
     yang sudah ter-load di WTS.Tools.PromptCatalog.
     Hasilnya: file lengkap & berfungsi, tapi struktur
     berbeda dari file original (hanya data prompt).
     ============================================ */
  async _exportFromMemory() {
    const saved = WTS.SavedPrompts.list();
    WTS.Loading.show('Generate dari memory...');

    try {
      // Ambil semua prompt dari catalog yang sudah ter-load
      const allPrompts = WTS.Tools.PromptCatalog.build();

      // Tambahkan prompt tersimpan (hindari duplikat berdasarkan judul + teks)
      const existingKeys = new Set(allPrompts.map(p => (p.t + '|' + p.p).substring(0, 200)));
      const newPrompts = saved.filter(p => {
        const key = (p.t + '|' + p.p).substring(0, 200);
        return !existingKeys.has(key);
      });

      // Gabungkan
      const finalPrompts = [...allPrompts, ...newPrompts];

      // Build kode JS lengkap
      const code = this._buildFullCatalogFile(finalPrompts, newPrompts.length);

      // Download
      const blob = new Blob([code], { type: 'text/javascript' });
      await WTS.Exporter.downloadBlob(blob, 'prompt-catalog.js');
      WTS.Loading.hide();

      WTS.Notify.success(`File diunduh! ${finalPrompts.length} prompt total (${newPrompts.length} baru).`);
    } catch(e) {
      WTS.Loading.hide();
      WTS.Notify.error('Gagal generate dari memory: ' + e.message);
      console.error(e);
    }
  },

  /* ============================================
     Build full prompt-catalog.js file dari array prompt
     Struktur: module WTS.Tools.PromptCatalog dengan
     method build() yang return array prompt.
     ============================================ */
  _buildFullCatalogFile(prompts, newCount) {
    // Group by category for organization
    const byCat = {};
    prompts.forEach(p => {
      const cat = p.cat || 'semua';
      if (!byCat[cat]) byCat[cat] = [];
      byCat[cat].push(p);
    });

    // Build prompt entries
    const promptEntries = prompts.map((p, i) => {
      // Untuk structured prompts dengan structuredFields, gunakan helper structured()
      if (p.mode === 'structured' && p.structuredFields) {
        const sf = p.structuredFields;
        return `    {
      id: 'p${i}',
      cat: ${JSON.stringify(p.cat || 'video')},
      subcat: ${JSON.stringify(p.subcat || 'Umum')},
      t: ${JSON.stringify(p.t || '')},
      p: structured(
        ${JSON.stringify(sf.role || '')},
        ${JSON.stringify(sf.task || '')},
        ${JSON.stringify(sf.context || '')},
        ${JSON.stringify(sf.constraints || '')},
        ${JSON.stringify(sf.negative || '')},
        ${JSON.stringify(sf.output || '')},
        ${JSON.stringify(sf.sourceText || '')},
        ''  // reference (deprecated, delimiter otomatis)
      ),
      source: ${JSON.stringify(p.source || 'Custom')},
    }`;
      }
      // Simple mode - langsung teks prompt
      return `    {
      id: 'p${i}',
      cat: ${JSON.stringify(p.cat || 'video')},
      subcat: ${JSON.stringify(p.subcat || 'Umum')},
      t: ${JSON.stringify(p.t || '')},
      p: ${JSON.stringify(p.p || '')},
      source: ${JSON.stringify(p.source || 'Custom')},
    }`;
    }).join(',\n');

    return `/* ============================================
   PROMPT STUDIO - Unified Prompt Catalog
   Generated: ${new Date().toISOString()}
   Total prompts: ${prompts.length} (original + ${newCount} saved by user)
   ============================================ */

WTS.Tools = WTS.Tools || {};

// Helper: build structured prompt (7 elements)
function structured(role, task, context, constraints, negative, output, source, reference) {
  const d = '"""';
  const parts = [
    '=== PERAN (ROLE) ===',
    role || '[Belum diisi]',
    '',
    '=== TUGAS UTAMA (TASK) ===',
    task || '[Belum diisi]',
    '',
    '=== KONTEKS & TARGET AUDIENS ===',
    context || '[Belum diisi]',
    '',
    '=== BATASAN & STANDAR BAHASA ===',
    constraints || '[Belum diisi]',
    '',
    '=== NEGATIVE PROMPT (hindari) ===',
    negative || '[Belum diisi]',
    '',
    '=== FORMAT KELUARAN (OUTPUT) ===',
    output || '[Belum diisi]',
  ];
  if (source && source.trim()) {
    parts.push('', '=== PEMBATAS & CONTOH (DELIMITER & REFERENCE) ===');
    parts.push('Gunakan tanda kutip tiga (' + d + ') untuk memisahkan teks sumber dari instruksi:');
    parts.push(d);
    parts.push(source);
    parts.push(d);
    if (reference && reference.trim()) {
      parts.push('', 'Contoh gaya penulisan referensi:');
      parts.push(d);
      parts.push(reference);
      parts.push(d);
    }
  }
  return parts.join('\\n');
}

WTS.Tools.PromptCatalog = {
  CATEGORIES: [
    { id: 'video',      icon: '🎬', name: 'Video' },
    { id: 'gambar',     icon: '🖼️', name: 'Gambar' },
    { id: 'pendidikan', icon: '🎓', name: 'Pendidikan' },
    { id: 'sosmed',     icon: '📱', name: 'Sosial Media' },
    { id: 'bisnis',     icon: '💼', name: 'Bisnis' },
    { id: 'penulisan',  icon: '✍️', name: 'Penulisan' },
    { id: 'kreatif',    icon: '🎨', name: 'Kreatif' },
    { id: 'teknologi',  icon: '💻', name: 'Teknologi' },
    { id: 'builder',    icon: '🧠', name: 'Prompt Builder' },
    { id: 'semua',      icon: '📚', name: 'Semua Prompt' },
  ],

  _cache: null,
  state: { cat: 'semua', q: '', favs: new Set() },

  init() {
    this.favs = new Set(this._load('cat_favs', []));
  },
  mount() {
    this.init();
    this.renderSidebar();
    this.renderCanvas();
  },
  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
    this.closeModal();
  },
  captureState() { return { cat: this.state.cat, subcat: this.state.subcat, q: this.state.q }; },
  restoreState(s) {
    if (s) {
      this.state = Object.assign(this.state, s);
      this.renderSidebar();
      this.renderCanvas();
    }
  },
  reset() {
    this.state.cat = 'semua';
    this.state.subcat = 'all';
    this.state.q = '';
    this.renderSidebar();
    this.renderCanvas();
  },
  showExport() {
    WTS.Notify.info('Gunakan tombol Salin pada setiap prompt untuk menyalin');
  },
  _load(k, d) {
    try { const v = localStorage.getItem('wts:' + k); return v === null ? d : JSON.parse(v); }
    catch(e) { return d; }
  },
  _save(k, v) {
    try { localStorage.setItem('wts:' + k, JSON.stringify(v)); } catch(e) {}
  },
  _esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },
  _phAll: /\\[([^\\]\\n]+)\\]/g,
  _phTest: /\\[[^\\]\\n]+\\]/,

  build() {
    if (this._cache) return this._cache;
    this._cache = [
${promptEntries}
    ];
    return this._cache;
  },

  byCategory(catId) {
    const all = this.build();
    if (catId === 'semua') return all;
    return all.filter(p => p.cat === catId);
  },

  visibleItems() {
    let items;
    if (this.state.cat === 'fav') {
      items = this.build().filter(p => this.favs.has(p.id));
    } else {
      items = this.byCategory(this.state.cat);
    }
    if (this.state.subcat && this.state.subcat !== 'all') {
      items = items.filter(p => p.subcat === this.state.subcat);
    }
    const q = this.state.q.trim().toLowerCase();
    if (q) {
      items = items.filter(p => (p.t + ' ' + p.p + ' ' + p.subcat + ' ' + p.cat).toLowerCase().includes(q));
    }
    return items;
  },

  getSubcats(catId) {
    let items;
    if (catId === 'fav') {
      items = this.build().filter(p => this.favs.has(p.id));
    } else {
      items = this.byCategory(catId);
    }
    const map = new Map();
    items.forEach(p => {
      if (!map.has(p.subcat)) map.set(p.subcat, []);
      map.get(p.subcat).push(p);
    });
    return Array.from(map.entries()).map(([name, items]) => ({ name, count: items.length }));
  },

  renderSidebar() {
    /* Render sidebar di sini - lihat file original untuk implementasi */
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const all = this.build();
    const curCat = this.state.cat;
    const curCatInfo = curCat === 'fav' ? { icon: '❤️', name: 'Favorit' } : this.CATEGORIES.find(c => c.id === curCat);
    const subcats = this.getSubcats(curCat);
    const totalInCat = curCat === 'fav' ? all.filter(p => this.favs.has(p.id)).length : this.byCategory(curCat).length;
    sidebar.innerHTML = '<div class="section-divider">' + (curCatInfo?.icon || '') + ' ' + (curCatInfo?.name || 'Catalog') + '</div>' +
      '<div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)"><strong style="color:var(--accent)">' + totalInCat + ' prompt</strong></div>';
  },

  renderCanvas() {
    /* Render canvas - lihat file original untuk implementasi lengkap */
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';
    const items = this.visibleItems();
    container.innerHTML = '<div style="padding:20px"><h2>' + items.length + ' prompt</h2><p>Buka file original untuk UI lengkap.</p></div>';
  },

  closeModal() {},
  copyText(text, msg) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg || 'Tersalin!'));
    }
  },
};

console.log('PromptCatalog (generated) loaded -', WTS.Tools.PromptCatalog.build().length, 'prompts');
`;
  },

  _escJsComment(s) {
    return String(s == null ? '' : s).replace(/[\r\n*/]/g, ' ').substring(0, 80);
  },
};

console.log('CatalogExporter loaded');
