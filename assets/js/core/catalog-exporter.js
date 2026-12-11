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
        WTS.Notify.info('Tidak ada perubahan. File original diunduh apa adanya.');
      } else {
        newContent = original;
        // Step 1: Inject saved prompts before "return promptList;" in _newPrompts()
        if (saved.length > 0) {
          const savedCode = this._buildSavedPromptsCode(saved);
          newContent = this._injectBeforeReturn(newContent, savedCode);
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
        if (saved.length > 0) parts.push(`${saved.length} prompt baru`);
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

     IMPORTANT (Bug fix untuk "Buka file original untuk UI lengkap"):
     Fallback ini sekarang men-serialisasi SELURUH method UI
     (renderSidebar, renderCanvas, openModal, showDeleted, dll.)
     dari module PromptCatalog yang sedang aktif lewat
     Function.prototype.toString(). Hasilnya: file export
     yang berfungsi penuh, BUKAN stub yang hanya menampilkan
     "xx prompt / Buka file original".

     Guard: jika module aktif sendiri adalah stub (mis. hasil
     export sebelumnya yang menggantikan file asli), kita tolak
     export agar tidak membuat file yang semakin buruk.
     ============================================ */
  async _exportFromMemory() {
    const saved = WTS.SavedPrompts.list();
    WTS.Loading.show('Generate dari memory...');

    try {
      // Guard: cek apakah module aktif adalah stub hasil export lama.
      // Stub ditandai dengan renderCanvas yang body-nya hanya menulis
      // "Buka file original untuk UI lengkap."
      const cur = WTS.Tools.PromptCatalog;
      const renderCanvasSrc = cur && cur.renderCanvas ? cur.renderCanvas.toString() : '';
      const isStub = /Buka file original untuk UI lengkap/.test(renderCanvasSrc);
      if (isStub) {
        WTS.Loading.hide();
        WTS.Modal.open({
          title: '⚠️ Tidak bisa Export dari Memory',
          body: (() => {
            const d = document.createElement('div');
            d.style.fontSize = '13px';
            d.style.lineHeight = '1.6';
            d.style.color = 'var(--text-secondary)';
            d.innerHTML = `
              <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:12px 14px;margin-bottom:14px;color:#fca5a5">
                <strong>File prompt-catalog.js yang aktif sudah versi stub.</strong><br>
                Ini biasanya terjadi karena file asli sudah diganti dengan hasil Export dari memory sebelumnya. Export lagi dari memory hanya akan menghasilkan file yang sama (UI minimal). Jangan lanjutkan.
              </div>
              <p style="margin-bottom:10px"><strong style="color:var(--accent)">Solusi:</strong></p>
              <ol style="padding-left:20px;margin-bottom:12px">
                <li style="margin-bottom:6px"><strong>Restore file original</strong> prompt-catalog.js dari paket distribusi (webtools-studio-v3.x), lalu reload aplikasi.</li>
                <li style="margin-bottom:6px"><strong>Jalankan via HTTP server</strong> (mis. <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;color:var(--accent)">python3 -m http.server 3000</code>) dan buka <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;color:var(--accent)">http://localhost:3000</code>, lalu klik Export lagi. Dengan HTTP, file asli bisa di-fetch sehingga export mempertahankan UI lengkap.</li>
              </ol>
            `;
            return d;
          })(),
          size: 'large',
        });
        return;
      }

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

      // Build kode JS lengkap (UI penuh, kategori default only)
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
     ============================================
     Bug fix: dulu method UI (renderSidebar, renderCanvas,
     openModal, showDeleted, dll.) diisi stub yang menampilkan
     "Buka file original untuk UI lengkap." sehingga file export
     tidak berfungsi penuh (Bug "kategori custom tampil kosong"
     & "96 prompt / Buka file original").

     Sekarang kita men-serialisasi method UI dari module
     PromptCatalog yang sedang aktif lewat Function.prototype.toString(),
     sehingga file export mempertahankan UI lengkap.
  */
  _buildFullCatalogFile(prompts, newCount) {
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

    // === Serialisasi method UI dari module aktif ===
    // Ambil setiap method lewat .toString() agar kode asli (lengkap) ikut ke file export.
    const P = WTS.Tools.PromptCatalog;
    // 'init' & 'build' ditulis manual di bawah (init memulihkan favs/deleted; build
    // return data serialized) — jadi tidak ikut diserialisasi di sini.
    // '_phAll' & '_phTest' adalah RegExp (ditulis manual di bawah juga).
    const methodNames = [
      'mount','unmount','captureState','restoreState','reset','showExport',
      '_load','_save','_esc',
      'byCategory','visibleItems','getSubcats',
      'renderSidebar','renderCanvas','cardHtml','bindCanvasEvents','openModal',
      'updatePreview','closeModal','deletePrompt','restorePrompt','showDeleted',
      'copyText','setGlobalSearch'
    ];
    const methodParts = [];
    methodNames.forEach(name => {
      const fn = P[name];
      if (typeof fn !== 'function') return;
      const src = fn.toString();
      // fn.toString() bisa berbentuk:
      //   "name(params) { body }"     (method shorthand — sudah ada nama, PAKAI APA ADANYA)
      //   "function [name](p) { b }"  (function expression — strip prefix "function[ name]")
      //   "(params) => { body }"      (anonymous arrow)
      //   "name(params) => { body }"  (named arrow — jarang di method shorthand)
      let out = null;
      // 1) Method shorthand: "name(params) { body }"  (dengan nama yang cocok)
      let m = src.match(/^[A-Za-z_$][\w$]*\s*\(([^)]*)\)\s*\{([\s\S]*)\}$/);
      if (m && src.indexOf(name + '(') === 0) {
        out = src; // sudah bentuk method literal yang valid
      }
      if (!out) {
        // 2) Function expression: "function [name](params) { body }"
        m = src.match(/^function\s*(?:[A-Za-z_$][\w$]*)?\s*\(([^)]*)\)\s*\{([\s\S]*)\}$/);
        if (m) out = `  ${name}(${m[1].trim()}) {${m[2]}}`;
      }
      if (!out) {
        // 3) Arrow anonymous: "(params) => { body }"
        m = src.match(/^\(([^)]*)\)\s*=>\s*\{([\s\S]*)\}$/);
        if (m) out = `  ${name}(${m[1].trim()}) {${m[2]}}`;
      }
      if (!out) {
        // 4) Arrow named: "name(params) => { body }"
        m = src.match(/^[A-Za-z_$][\w$]*\s*\(([^)]*)\)\s*=>\s*\{([\s\S]*)\}$/);
        if (m) out = `  ${name}(${m[1].trim()}) {${m[2]}}`;
      }
      if (!out) {
        // 5) Fallback terakhir: assign function expression ke key.
        out = `  ${name}: ${src}`;
      }
      methodParts.push(out);
    });

    // RegExp properties ditulis manual (toString RegExp menghasilkan /.../ yang valid di literal object)
    const phAllSrc = P._phAll ? P._phAll.toString() : '/\\[([^\\]\\n]+)\\]/g';
    const phTestSrc = P._phTest ? P._phTest.toString() : '/\\[[^\\]\\n]+\\]/';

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
  // 10 kategori flat + kategori custom user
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

  // Cache & state (dipulihkan ke default; user data di localStorage di-load saat init)
  _cache: null,
  state: { cat: 'semua', subcat: 'all', q: '', favs: new Set() },
  deleted: new Set(),

  // RegExp placeholders
  _phAll: ${phAllSrc},
  _phTest: ${phTestSrc},

${methodParts.join(',\n\n')},

  /* ============================================
     INIT — pulihkan favs & deleted dari localStorage
     ============================================ */
  init() {
    this.favs = new Set(this._load('cat_favs', []));
    this.deleted = new Set(this._load('cat_deleted', []));
  },

  /* ============================================
     BUILD OVERRIDE — return prompts ter-serialisasi
     (menggantikan build() asli yang membaca file2 lain)
     ============================================ */
  build() {
    if (this._cache) return this._cache;
    this._cache = [
${promptEntries}
    ];
    // Filter out deleted prompts (dipulihkan dari localStorage saat init)
    if (this.deleted && this.deleted.size > 0) {
      this._cache = this._cache.filter(p => !this.deleted.has(p.id));
    }
    return this._cache;
  },

  /* ============================================
     _newPrompts — tidak diperlukan lagi di file
     hasil export karena build() sudah return data
     final. Pertahankan stub kosong agar method lain
     yang memanggilnya tidak error.
     ============================================ */
  _newPrompts() { return []; },
};

console.log('PromptCatalog (generated) loaded -', WTS.Tools.PromptCatalog.build().length, 'prompts');
`;
  },

  _escJsComment(s) {
    return String(s == null ? '' : s).replace(/[\r\n*/]/g, ' ').substring(0, 80);
  },
};

console.log('CatalogExporter loaded');
