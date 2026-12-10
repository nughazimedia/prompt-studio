/* ============================================
   PROMPT STUDIO - Code Generator
   Generate kode JavaScript siap tempel ke file
   prompt-catalog.js (atau file baru) untuk
   menambahkan prompt baru secara manual.
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.CodeGenerator = {
  state: {
    // Simple mode
    title: '',
    cat: 'video',
    subcat: '',
    prompt: '',
    source: 'Custom',
    // Structured mode (optional)
    useStructured: true,
    role: '',
    task: '',
    context: '',
    constraints: 'Bahasa Indonesia yang jelas dan profesional. Hindari jargon tanpa penjelasan. Maksimal 500 kata untuk body utama.',
    negative: 'Hindari: klise, basa-basi berlebihan, informasi tidak akurat, saran tanpa landasan, format yang berantakan.',
    output: 'Format markdown dengan heading, bullet points, dan paragraf pendek. Sertakan contoh konkret bila perlu.',
    delimiter: '"""',
    sourceText: '',
    reference: '',
    mode: 'simple', // 'simple' or 'structured'
  },

  init() {},
  mount() {
    this.renderSidebar();
    this.renderCanvas();
  },
  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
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
    this.state = {
      title: '', cat: 'video', subcat: '', prompt: '',
      source: 'Custom',
      useStructured: true,
      role: '', task: '', context: '',
      constraints: 'Bahasa Indonesia yang jelas dan profesional. Hindari jargon tanpa penjelasan. Maksimal 500 kata untuk body utama.',
      negative: 'Hindari: klise, basa-basi berlebihan, informasi tidak akurat, saran tanpa landasan, format yang berantakan.',
      output: 'Format markdown dengan heading, bullet points, dan paragraf pendek. Sertakan contoh konkret bila perlu.',
      delimiter: '"""',
      sourceText: '', reference: '',
      mode: 'simple',
    };
    this.renderSidebar();
    this.renderCanvas();
  },
  showExport() {
    const code = this.generateCode();
    WTS.Exporter.downloadText(code, 'new-prompt.js', 'text/javascript');
    WTS.Notify.success('Kode diunduh sebagai file .js');
  },

  _esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  // Escape string for safe inclusion in JS template literal
  _escJsStr(s) {
    if (s == null) return '';
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${');
  },

  // Build the structured prompt (same as PromptBuilder)
  buildStructuredPrompt() {
    const s = this.state;
    const d = s.delimiter || '"""';
    const parts = [];
    parts.push('=== PERAN (ROLE) ===');
    parts.push(s.role || '[Belum diisi]');
    parts.push('');
    parts.push('=== TUGAS UTAMA (TASK) ===');
    parts.push(s.task || '[Belum diisi]');
    parts.push('');
    parts.push('=== KONTEKS & TARGET AUDIENS ===');
    parts.push(s.context || '[Belum diisi]');
    parts.push('');
    parts.push('=== BATASAN & STANDAR BAHASA ===');
    parts.push(s.constraints || '[Belum diisi]');
    parts.push('');
    parts.push('=== NEGATIVE PROMPT (hindari) ===');
    parts.push(s.negative || '[Belum diisi]');
    parts.push('');
    parts.push('=== FORMAT KELUARAN (OUTPUT) ===');
    parts.push(s.output || '[Belum diisi]');
    if (s.sourceText && s.sourceText.trim()) {
      parts.push('');
      parts.push('=== PEMBATAS & CONTOH (DELIMITER & REFERENCE) ===');
      parts.push('Gunakan tanda kutip tiga (' + d + ') untuk memisahkan teks sumber dari instruksi:');
      parts.push(d);
      parts.push(s.sourceText);
      parts.push(d);
      if (s.reference && s.reference.trim()) {
        parts.push('');
        parts.push('Contoh gaya penulisan referensi:');
        parts.push(d);
        parts.push(s.reference);
        parts.push(d);
      }
    }
    return parts.join('\n');
  },

  // Generate the JavaScript code for adding prompt to catalog
  generateCode() {
    const s = this.state;
    const promptText = s.mode === 'structured' ? this.buildStructuredPrompt() : s.prompt;
    const title = s.title || 'Prompt Tanpa Judul';
    const cat = s.cat || 'video';
    const subcat = s.subcat || 'Umum';
    const source = s.source || 'Custom';

    if (s.mode === 'structured') {
      // Generate code that uses structured() helper
      return `/* ============================================
   PROMPT BARU — ditambahkan ke katalog
   Sumber: ${this._escJsStr(source)}
   Kategori: ${cat} | Sub-kategori: ${subcat}
   ============================================ */

// Salin blok kode di bawah ini dan tempel ke:
// assets/js/tools/prompt-catalog.js
// di dalam method _newPrompts(), pada array promptList
// (tambahkan sebelum "return promptList;" di bagian akhir)

promptList.push({
  cat: '${cat}',
  subcat: ${JSON.stringify(subcat)},
  t: ${JSON.stringify(title)},
  p: structured(
    ${JSON.stringify(s.role || '[Belum diisi]')},           // role
    ${JSON.stringify(s.task || '[Belum diisi]')},           // task
    ${JSON.stringify(s.context || '[Belum diisi]')},        // context
    ${JSON.stringify(s.constraints || '')},                 // constraints
    ${JSON.stringify(s.negative || '')},                    // negative
    ${JSON.stringify(s.output || '')},                      // output
    ${JSON.stringify(s.sourceText || '')},                  // source (delimiter-wrapped)
    ${JSON.stringify(s.reference || '')}                    // reference
  ),
  source: ${JSON.stringify(source)},
});

/* === ATAU, jika ingin file terpisah, gunakan format ini === */
/*
WTS.Tools.PromptCatalog._cache = null; // invalidate cache
WTS.Tools.PromptCatalog.build = (function() {
  const original = WTS.Tools.PromptCatalog.build;
  return function() {
    const all = original.call(this);
    all.push({
      id: 'p' + all.length,
      cat: '${cat}',
      subcat: ${JSON.stringify(subcat)},
      t: ${JSON.stringify(title)},
      p: ${JSON.stringify(promptText)},
      source: ${JSON.stringify(source)},
    });
    return all;
  };
})();
*/
`;
    } else {
      // Simple mode - just a single prompt string
      return `/* ============================================
   PROMPT BARU — ditambahkan ke katalog
   Sumber: ${this._escJsStr(source)}
   Kategori: ${cat} | Sub-kategori: ${subcat}
   ============================================ */

// Salin blok kode di bawah ini dan tempel ke:
// assets/js/tools/prompt-catalog.js
// di dalam method _newPrompts(), pada array promptList
// (tambahkan sebelum "return promptList;" di bagian akhir)

promptList.push({
  cat: '${cat}',
  subcat: ${JSON.stringify(subcat)},
  t: ${JSON.stringify(title)},
  p: ${JSON.stringify(promptText)},
  source: ${JSON.stringify(source)},
});

/* === ATAU, jika ingin file terpisah, gunakan format ini === */
/*
WTS.Tools.PromptCatalog._cache = null;
WTS.Tools.PromptCatalog.build = (function() {
  const original = WTS.Tools.PromptCatalog.build;
  return function() {
    const all = original.call(this);
    all.push({
      id: 'p' + all.length,
      cat: '${cat}',
      subcat: ${JSON.stringify(subcat)},
      t: ${JSON.stringify(title)},
      p: ${JSON.stringify(promptText)},
      source: ${JSON.stringify(source)},
    });
    return all;
  };
})();
*/
`;
    }
  },

  // Generate the JavaScript code for adding prompt to catalog
  generateCode() {
    const s = this.state;
    const promptText = s.mode === 'structured' ? this.buildStructuredPrompt() : s.prompt;
    const title = s.title || 'Prompt Tanpa Judul';
    const cat = s.cat || 'video';
    const subcat = s.subcat || 'Umum';
    const source = s.source || 'Custom';

    if (s.mode === 'structured') {
      // Generate code that uses structured() helper
      return `/* ============================================
   PROMPT BARU — ditambahkan ke katalog
   Sumber: ${this._escJsStr(source)}
   Kategori: ${cat} | Sub-kategori: ${subcat}
   ============================================ */

// Salin blok kode di bawah ini dan tempel ke:
// assets/js/tools/prompt-catalog.js
// di dalam method _newPrompts(), pada array promptList
// (tambahkan sebelum "return promptList;" di bagian akhir)

promptList.push({
  cat: '${cat}',
  subcat: ${JSON.stringify(subcat)},
  t: ${JSON.stringify(title)},
  p: structured(
    ${JSON.stringify(s.role || '[Belum diisi]')},           // role
    ${JSON.stringify(s.task || '[Belum diisi]')},           // task
    ${JSON.stringify(s.context || '[Belum diisi]')},        // context
    ${JSON.stringify(s.constraints || '')},                 // constraints
    ${JSON.stringify(s.negative || '')},                    // negative
    ${JSON.stringify(s.output || '')},                      // output
    ${JSON.stringify(s.sourceText || '')},                  // source (delimiter-wrapped)
    ${JSON.stringify(s.reference || '')}                    // reference
  ),
  source: ${JSON.stringify(source)},
});

/* === ATAU, jika ingin file terpisah, gunakan format ini === */
/*
WTS.Tools.PromptCatalog._cache = null; // invalidate cache
WTS.Tools.PromptCatalog.build = (function() {
  const original = WTS.Tools.PromptCatalog.build;
  return function() {
    const all = original.call(this);
    all.push({
      id: 'p' + all.length,
      cat: '${cat}',
      subcat: ${JSON.stringify(subcat)},
      t: ${JSON.stringify(title)},
      p: ${JSON.stringify(promptText)},
      source: ${JSON.stringify(source)},
    });
    return all;
  };
})();
*/
`;
    } else {
      // Simple mode - just a single prompt string
      return `/* ============================================
   PROMPT BARU — ditambahkan ke katalog
   Sumber: ${this._escJsStr(source)}
   Kategori: ${cat} | Sub-kategori: ${subcat}
   ============================================ */

// Salin blok kode di bawah ini dan tempel ke:
// assets/js/tools/prompt-catalog.js
// di dalam method _newPrompts(), pada array promptList
// (tambahkan sebelum "return promptList;" di bagian akhir)

promptList.push({
  cat: '${cat}',
  subcat: ${JSON.stringify(subcat)},
  t: ${JSON.stringify(title)},
  p: ${JSON.stringify(promptText)},
  source: ${JSON.stringify(source)},
});

/* === ATAU, jika ingin file terpisah, gunakan format ini === */
/*
WTS.Tools.PromptCatalog._cache = null;
WTS.Tools.PromptCatalog.build = (function() {
  const original = WTS.Tools.PromptCatalog.build;
  return function() {
    const all = original.call(this);
    all.push({
      id: 'p' + all.length,
      cat: '${cat}',
      subcat: ${JSON.stringify(subcat)},
      t: ${JSON.stringify(title)},
      p: ${JSON.stringify(promptText)},
      source: ${JSON.stringify(source)},
    });
    return all;
  };
})();
*/
`;
    }
  },

  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const s = this.state;
    sidebar.innerHTML = `
      <div class="section-divider">⚙ Code Generator</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        Generate kode JavaScript siap tempel untuk <strong style="color:var(--accent)">menambah prompt baru</strong> ke katalog secara manual.
      </div>

      <div class="section-divider">Mode Generator</div>
      <div class="btn-row">
        <button class="btn-block ${s.mode === 'simple' ? 'btn-primary' : 'btn-secondary'}" data-mode="simple" style="font-size:12px;padding:8px">📝 Simple</button>
        <button class="btn-block ${s.mode === 'structured' ? 'btn-primary' : 'btn-secondary'}" data-mode="structured" style="font-size:12px;padding:8px">🧠 Structured (7 elemen)</button>
      </div>

      <div class="section-divider">Aksi</div>
      <button class="btn-block btn-primary mb-2" data-action="save">💾 Simpan Prompt</button>
      <button class="btn-block btn-secondary mb-2" data-action="copy">📋 Salin Kode</button>
      <button class="btn-block btn-secondary mb-2" data-action="download">⬇ Download .js</button>
      <button class="btn-block btn-secondary" data-action="reset">↺ Reset Form</button>

      <div class="section-divider">Cara Pakai</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px"><strong style="color:var(--accent)">Cara A (otomatis):</strong></p>
        <p style="margin-bottom:6px">1. Isi form di kanvas.</p>
        <p style="margin-bottom:6px">2. Klik <strong>Simpan Prompt</strong> — prompt masuk ke koleksi.</p>
        <p style="margin-bottom:6px">3. Buat prompt lain, simpan lagi (kumpulkan beberapa).</p>
        <p style="margin-bottom:6px">4. Klik <strong>Export</strong> di header — download <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);color:var(--accent)">prompt-catalog.js</code> baru (original + yang disimpan).</p>
        <p style="margin-bottom:6px">5. Replace file lama dengan file baru. Selesai!</p>
        <p style="margin:10px 0 6px"><strong style="color:var(--accent)">Cara B (manual):</strong></p>
        <p style="margin-bottom:6px">1. Klik <strong>Salin Kode</strong>.</p>
        <p style="margin-bottom:6px">2. Tempel ke <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);color:var(--accent)">prompt-catalog.js</code> sebelum <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);color:var(--accent)">return promptList;</code></p>
        <p style="margin-bottom:6px">3. Refresh aplikasi.</p>
      </div>
    `;
    sidebar.querySelectorAll('[data-mode]').forEach(btn => {
      btn.onclick = () => {
        this.state.mode = btn.dataset.mode;
        this.renderSidebar();
        this.renderCanvas();
      };
    });
    sidebar.querySelector('[data-action="save"]').onclick = () => this.saveCurrentPrompt();
    sidebar.querySelector('[data-action="copy"]').onclick = () => this.copyCode();
    sidebar.querySelector('[data-action="download"]').onclick = () => this.showExport();
    sidebar.querySelector('[data-action="reset"]').onclick = () => {
      WTS.Modal.confirm({
        title: 'Reset Form', message: 'Kosongkan semua field?', confirmText: 'Reset', danger: true,
        onConfirm: () => { this.reset(); WTS.Notify.success('Form direset'); }
      });
    };
  },

  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    if (!document.getElementById('cg-styles')) {
      const style = document.createElement('style');
      style.id = 'cg-styles';
      style.textContent = `
        .cg-root { max-width: 1100px; margin: 0 auto; padding: 20px; width: 100%; }
        .cg-grid { display: grid; gap: 16px; }
        .cg-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
        .cg-card-title { font-size: 14px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; color: var(--text-primary); }
        .cg-card-title .icon { color: var(--accent); font-size: 16px; }
        .cg-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .cg-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
        .cg-field { margin-bottom: 10px; }
        .cg-field label { display: block; font-size: 11px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px; }
        .cg-field input, .cg-field textarea, .cg-field select {
          width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border);
          background: var(--bg-input); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none;
        }
        .cg-field input:focus, .cg-field textarea:focus, .cg-field select:focus {
          border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft);
        }
        .cg-field textarea { min-height: 60px; resize: vertical; font-family: inherit; }
        .cg-field .hint { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
        .cg-output {
          background: var(--bg-base); border: 1px solid var(--border); border-radius: 8px;
          padding: 14px; font-family: var(--font-mono); font-size: 12px; line-height: 1.6;
          color: var(--text-primary); max-height: 450px; overflow-y: auto; white-space: pre-wrap;
          position: relative;
        }
        .cg-output .kw { color: #c084fc; font-weight: 600; }
        .cg-output .str { color: #10b981; }
        .cg-output .com { color: #71717a; font-style: italic; }
        .cg-output .fn { color: #60a5fa; }
        .cg-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
        .cg-btn { padding: 9px 16px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; font-family: inherit; display: inline-flex; align-items: center; gap: 6px; }
        .cg-btn-primary { background: var(--accent); color: #fff; }
        .cg-btn-primary:hover { background: var(--accent-hover); }
        .cg-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .cg-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
        @media (max-width: 768px) { .cg-row-2, .cg-row-3 { grid-template-columns: 1fr; } .cg-root { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const s = this.state;
    const isStructured = s.mode === 'structured';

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
                <input type="text" id="cg-source" value="${this._esc(s.source)}" placeholder="Custom / Bank Prompt / Prompt Viral / dll">
              </div>
            </div>
            <div class="cg-row-3">
              <div class="cg-field">
                <label>Kategori</label>
                <select id="cg-cat">
                  ${WTS.Tools.PromptCatalog.CATEGORIES.filter(c => c.id !== 'semua' && c.id !== 'builder' && c.id !== 'code-gen').map(c => 
                    `<option value="${c.id}" ${s.cat === c.id ? 'selected' : ''}>${c.icon} ${c.name}</option>`
                  ).join('')}
                </select>
              </div>
              <div class="cg-field">
                <label>Sub-kategori</label>
                <input type="text" id="cg-subcat" value="${this._esc(s.subcat)}" placeholder="Contoh: Caption, Tutorial, RPP, dll">
              </div>
              <div class="cg-field">
                <label>Mode</label>
                <select id="cg-mode">
                  <option value="simple" ${s.mode === 'simple' ? 'selected' : ''}>📝 Simple (1 teks)</option>
                  <option value="structured" ${s.mode === 'structured' ? 'selected' : ''}>🧠 Structured (7 elemen)</option>
                </select>
              </div>
            </div>
          </div>

          ${isStructured ? `
            <!-- Structured mode: 7 elemen -->
            <div class="cg-card">
              <div class="cg-card-title"><span class="icon">🧠</span> Isi 7 Elemen Prompt</div>
              <div class="cg-field">
                <label>1. PERAN (ROLE)</label>
                <textarea id="cg-role" placeholder="Contoh: Ahli kurikulum berpengalaman">${this._esc(s.role)}</textarea>
              </div>
              <div class="cg-field">
                <label>2. TUGAS UTAMA (TASK)</label>
                <textarea id="cg-task" placeholder="Contoh: Buat modul ajar untuk topik X">${this._esc(s.task)}</textarea>
              </div>
              <div class="cg-field">
                <label>3. KONTEKS & TARGET AUDIENS</label>
                <textarea id="cg-context" placeholder="Contoh: Guru SMP, siswa heterogen">${this._esc(s.context)}</textarea>
              </div>
              <div class="cg-field">
                <label>4. BATASAN & STANDAR BAHASA</label>
                <textarea id="cg-constraints">${this._esc(s.constraints)}</textarea>
              </div>
              <div class="cg-field">
                <label>5. NEGATIVE PROMPT (yang harus dihindari)</label>
                <textarea id="cg-negative">${this._esc(s.negative)}</textarea>
              </div>
              <div class="cg-field">
                <label>6. FORMAT KELUARAN (OUTPUT)</label>
                <textarea id="cg-output">${this._esc(s.output)}</textarea>
              </div>
              <div class="cg-row-2">
                <div class="cg-field">
                  <label>7. Delimiter</label>
                  <input type="text" id="cg-delimiter" value="${this._esc(s.delimiter)}" placeholder='"""'>
                </div>
                <div class="cg-field">
                  <label>Referensi Gaya (opsional)</label>
                  <input type="text" id="cg-reference" value="${this._esc(s.reference)}" placeholder="Contoh: gaya seperti harian Kompas">
                </div>
              </div>
              <div class="cg-field">
                <label>Teks Sumber (opsional, akan dibungkus delimiter)</label>
                <textarea id="cg-sourceText" placeholder="Tempel teks sumber di sini">${this._esc(s.sourceText)}</textarea>
              </div>
            </div>
          ` : `
            <!-- Simple mode: 1 teks prompt -->
            <div class="cg-card">
              <div class="cg-card-title"><span class="icon">📝</span> Isi Prompt</div>
              <div class="cg-field">
                <label>Teks Prompt Lengkap</label>
                <textarea id="cg-prompt" style="min-height:280px;font-family:var(--font-mono);font-size:12px" placeholder="Tulis prompt lengkap di sini. Gunakan [kurung siku] untuk placeholder yang bisa diisi user.&#10;&#10;Contoh:&#10;Buatkan 5 caption Instagram untuk [nama produk]. Target pembeli: [target pembeli]. Setiap caption harus punya hook, 3 manfaat, dan CTA.">${this._esc(s.prompt)}</textarea>
                <div class="hint">💡 Gunakan <code>[kurung siku]</code> untuk placeholder yang bisa diisi user saat pakai prompt.</div>
              </div>
            </div>
          `}

          <!-- Generated code -->
          <div class="cg-card">
            <div class="cg-card-title"><span class="icon">⚡</span> Kode JavaScript Siap Tempel</div>
            <div class="cg-output" id="cg-output"></div>
            <div class="cg-actions">
              <button class="cg-btn cg-btn-primary" id="cg-copy">📋 Salin Kode</button>
              <button class="cg-btn cg-btn-ghost" id="cg-download">💾 Download .js</button>
              <button class="cg-btn cg-btn-ghost" id="cg-preview-prompt">👁️ Preview Prompt Final</button>
            </div>
          </div>

        </div>
      </div>
    `;

    // Bind events
    const ids = isStructured
      ? ['title','source','cat','subcat','mode','role','task','context','constraints','negative','output','delimiter','reference','sourceText']
      : ['title','source','cat','subcat','mode','prompt'];
    ids.forEach(id => {
      const el = document.getElementById('cg-' + id);
      if (el) {
        const handler = () => {
          const key = id === 'sourceText' ? 'sourceText' : id;
          this.state[key] = el.value;
          if (id === 'mode') {
            this.renderSidebar();
            this.renderCanvas();
          } else {
            this.updateOutput();
          }
        };
        el.addEventListener('input', handler);
        el.addEventListener('change', handler);
      }
    });
    document.getElementById('cg-copy').onclick = () => this.copyCode();
    document.getElementById('cg-download').onclick = () => this.showExport();
    document.getElementById('cg-preview-prompt').onclick = () => this.previewPrompt();

    this.updateOutput();
  },

  updateOutput() {
    const code = this.generateCode();
    let html = this._esc(code);
    // Simple syntax highlight
    html = html
      .replace(/(\/\/[^\n]*)/g, '<span class="com">$1</span>')
      .replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="str">$1</span>')
      .replace(/\b(promptList|push|structured|WTS|Tools|PromptCatalog|return|function|const|var|let)\b/g, '<span class="kw">$1</span>');
    const out = document.getElementById('cg-output');
    if (out) out.innerHTML = html;
  },

  copyCode() {
    const code = this.generateCode();
    this.copyText(code, 'Kode tersalin! Tempel ke prompt-catalog.js');
  },

  /* ============================================
     SAVE CURRENT PROMPT to WTS.SavedPrompts
     ============================================ */
  saveCurrentPrompt() {
    const s = this.state;
    // Validate
    if (s.mode === 'structured') {
      if (!s.role.trim() && !s.task.trim()) {
        WTS.Notify.warning('Isi minimal Role dan Task dulu sebelum simpan');
        return;
      }
    } else {
      if (!s.prompt.trim()) {
        WTS.Notify.warning('Isi teks prompt dulu sebelum simpan');
        return;
      }
    }
    if (!s.title.trim()) {
      WTS.Notify.warning('Isi Judul Prompt dulu');
      return;
    }

    // Build prompt object
    const promptText = s.mode === 'structured' ? this.buildStructuredPrompt() : s.prompt;
    const promptObj = {
      cat: s.cat || 'video',
      subcat: s.subcat || 'Umum',
      t: s.title,
      p: promptText,
      source: s.source || 'Custom',
      mode: s.mode,
    };
    // For structured mode, also save the structured fields (for proper code generation on export)
    if (s.mode === 'structured') {
      promptObj.structuredFields = {
        role: s.role,
        task: s.task,
        context: s.context,
        constraints: s.constraints,
        negative: s.negative,
        output: s.output,
        sourceText: s.sourceText,
        reference: s.reference,
      };
    }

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

  previewPrompt() {
    const s = this.state;
    const promptText = s.mode === 'structured' ? this.buildStructuredPrompt() : s.prompt;
    WTS.Modal.open({
      title: '👁️ Preview Prompt Final',
      body: `<div style="background:var(--bg-input);border:1px solid var(--border);border-radius:8px;padding:14px;font-family:var(--font-mono);font-size:12px;line-height:1.6;color:var(--text-primary);white-space:pre-wrap;max-height:60vh;overflow-y:auto">${this._esc(promptText)}</div>`,
      footer: `<button class="ghost-btn" onclick="WTS.Modal.close()">Tutup</button>`,
      size: 'large',
    });
  },
};

console.log('CodeGenerator loaded');
