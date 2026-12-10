/* ============================================
   PROMPT STUDIO - Structured Prompt Builder
   Format 7-elemen: Role, Task, Context, Constraints,
   Negative Prompt, Output Format, Delimiter & Reference
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.PromptBuilder = {
  state: {
    role: '',
    task: '',
    context: '',
    constraints: 'Bahasa Indonesia yang jelas dan profesional. Hindari jargon tanpa penjelasan. Maksimal 500 kata untuk body utama.',
    negative: 'Hindari: klise, basa-basi berlebihan, informasi tidak akurat, saran tanpa landasan, format yang berantakan.',
    output: 'Format markdown dengan heading, bullet points, dan paragraf pendek. Sertakan contoh konkret bila perlu.',
    delimiter: '"""',
    source: '',
    reference: '',
    preset: '',
  },

  PRESETS: [
    { id:'umum', icon:'🎯', name:'Umum / General', role:'Asisten AI yang kompeten dan membantu', task:'Bantu menyelesaikan tugas berikut dengan akurat dan terstruktur', context:'Pengguna adalah individu yang membutuhkan jawaban jelas dan actionable', output:'Jawaban terstruktur dengan markdown, langkah-langkah jelas, contoh konkret' },
    { id:'guru', icon:'👨‍🏫', name:'Guru / Pendidik', role:'Ahli pedagogi berpengalaman dalam Kurikulum Merdeka dan pembelajaran mendalam (deep learning)', task:'Buat perangkat ajar/asesmen yang sesuai konteks kelas Indonesia', context:'Guru mata pelajaran di sekolah Indonesia, siswa lintas kemampuan, sarana terbatas', output:'Dokumen pendidikan lengkap (RPP/modul/soal) dengan struktur Kurikulum Merdeka' },
    { id:'sosmed', icon:'📱', name:'Social Media', role:'Strategis konten media sosial berpengalaman dengan platform TikTok, Instagram, dan YouTube', task:'Buat konten social media yang engaging dan sesuai tren', context:'Audiens Indonesia usia 18-35, mobile-first, attention span pendek', output:'Naskah/caption siap pakai dengan hashtag, saran visual, dan CTA' },
    { id:'video', icon:'🎬', name:'Video AI', role:'Sutradara dan prompt engineer untuk AI video generator (Sora, Runway, Pika)', task:'Buat prompt video sinematik yang detail dan reproducible', context:'Pengguna content creator/kreator konten brand, butuh hasil profesional', output:'Prompt dalam bahasa Inggris dengan struktur: subject + action + environment + lighting + camera + style + ratio' },
    { id:'gambar', icon:'🖼️', name:'Gambar AI', role:'Prompt engineer untuk Midjourney, DALL-E 3, Stable Diffusion, Bing Image Creator', task:'Buat prompt gambar berkualitas tinggi dengan detail visual dan estetika', context:'Pengguna desainer/creator, butuh gambar siap pakai untuk konten', output:'Prompt dalam bahasa Inggris dengan style tags, negative prompt, dan aspect ratio' },
    { id:'bisnis', icon:'💼', name:'Bisnis / Marketing', role:'Konsultan bisnis dan copywriter profesional dengan pengalaman UMKM Indonesia', task:'Buat materi bisnis/marketing yang persuasif dan market-ready', context:'Pelaku UMKM/startup Indonesia dengan budget terbatas, target pasar lokal', output:'Dokumen bisnis (proposal/sales letter/ad copy) dalam Bahasa Indonesia, siap implementasi' },
    { id:'penulisan', icon:'✍️', name:'Penulisan / Email', role:'Penulis profesional dengan keahlian komunikasi tertulis lintas konteks', task:'Tulis dokumen/email/surat yang jelas, sopan, dan efektif', context:'Pembaca Indonesia, konteks profesional atau personal, butuh respons', output:'Dokumen siap kirim dengan format standar Indonesia, subjek jelas, dan nada sesuai' },
    { id:'kode', icon:'💻', name:'Koding / Tech', role:'Software engineer senior dengan keahlian multi-bahasa dan best practices', task:'Tulis/debug kode yang clean, maintainable, dan well-documented', context:'Developer dengan berbagai level pengalaman, project production-ready', output:'Kode lengkap dengan komentar Bahasa Indonesia, error handling, contoh penggunaan' },
    { id:'kreatif', icon:'🎨', name:'Kreatif / Fiksi', role:'Penulis kreatif dengan kepekaan estetika dan budaya Indonesia', task:'Buat karya kreatif (cerita/puisi/sketsa) yang orisinal dan menyentuh', context:'Pembaca Indonesia yang menghargai karya berkualitas dengan rasa lokal', output:'Karya kreatif siap publikasi dengan struktur yang matang dan gaya bahasa yang khas' },
    { id:'pendidikan', icon:'🎓', name:'Edukasi / Pembelajaran', role:'Educational content designer dengan latar belakang instructional design', task:'Buat materi edukasi yang interaktif dan mudah dipahami', context:'Pelajar/peserta training lintas usia, butuh materi yang engaging', output:'Materi edukasi dengan struktur: konsep, contoh, latihan, ringkasan' },
  ],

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
      role: '', task: '', context: '',
      constraints: 'Bahasa Indonesia yang jelas dan profesional. Hindari jargon tanpa penjelasan. Maksimal 500 kata untuk body utama.',
      negative: 'Hindari: klise, basa-basi berlebihan, informasi tidak akurat, saran tanpa landasan, format yang berantakan.',
      output: 'Format markdown dengan heading, bullet points, dan paragraf pendek. Sertakan contoh konkret bila perlu.',
      delimiter: '"""', source: '', reference: '', preset: '',
    };
    this.renderSidebar();
    this.renderCanvas();
  },
  showExport() {
    const out = this.generatePrompt();
    WTS.Exporter.downloadText(out, 'prompt-structured.txt', 'text/plain');
    WTS.Notify.success('Prompt diunduh sebagai file teks');
  },

  _esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  applyPreset(presetId) {
    const p = this.PRESETS.find(x => x.id === presetId);
    if (!p) return;
    this.state.preset = presetId;
    this.state.role = p.role;
    this.state.task = p.task;
    this.state.context = p.context;
    this.state.output = p.output;
    this.renderSidebar();
    this.renderCanvas();
    WTS.Notify.success('Preset diterapkan: ' + p.name);
  },

  generatePrompt() {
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
    parts.push('');
    if (s.source && s.source.trim()) {
      parts.push('=== PEMBATAS & CONTOH (DELIMITER & REFERENCE) ===');
      parts.push('Gunakan tanda kutip tiga (' + d + ') untuk memisahkan teks sumber dari instruksi:');
      parts.push(d);
      parts.push(s.source);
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

  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    sidebar.innerHTML = `
      <div class="section-divider">🧠 Prompt Builder</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        Buat prompt AI profesional dengan <strong style="color:var(--accent)">7 elemen wajib</strong>: Peran, Tugas, Konteks, Batasan, Negative, Output, Delimiter.
      </div>

      <div class="section-divider">Preset Cepat</div>
      <div class="pbldr-presets">
        ${this.PRESETS.map(p => `
          <button class="pbldr-preset ${this.state.preset === p.id ? 'active' : ''}" data-preset="${p.id}" style="${this.state.preset === p.id ? 'border-color:var(--accent);color:var(--accent);background:var(--accent-soft)' : ''}">
            ${p.icon} ${p.name}
          </button>
        `).join('')}
      </div>

      <div class="section-divider">Tips Format</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px">• <strong style="color:var(--accent)">Peran</strong>: siapa AI berperan sebagai (ahli, profesional, dll).</p>
        <p style="margin-bottom:6px">• <strong style="color:var(--accent)">Tugas</strong>: apa yang harus dikerjakan, jelas dan terukur.</p>
        <p style="margin-bottom:6px">• <strong style="color:var(--accent)">Konteks</strong>: untuk siapa, di mana, situasi apa.</p>
        <p style="margin-bottom:6px">• <strong style="color:var(--accent)">Batasan</strong>: bahasa, panjang, aturan, standar.</p>
        <p style="margin-bottom:6px">• <strong style="color:var(--danger)">Negative</strong>: hal yang harus dihindari.</p>
        <p style="margin-bottom:6px">• <strong style="color:var(--accent)">Output</strong>: format keluaran (markdown, JSON, tabel, dll).</p>
        <p>• <strong style="color:var(--accent)">Delimiter</strong>: <code style="background:var(--bg-input);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);color:var(--warning)">"""</code> untuk memisahkan teks sumber.</p>
      </div>

      <div class="section-divider">Aksi</div>
      <button class="btn-block btn-primary mb-2" data-action="copy">📋 Salin Prompt</button>
      <button class="btn-block btn-secondary mb-2" data-action="download">💾 Download .txt</button>
      <button class="btn-block btn-secondary" data-action="reset">↺ Reset Form</button>
    `;
    sidebar.querySelectorAll('[data-preset]').forEach(btn => {
      btn.onclick = () => this.applyPreset(btn.dataset.preset);
    });
    sidebar.querySelector('[data-action="copy"]').onclick = () => this.copyPrompt();
    sidebar.querySelector('[data-action="download"]').onclick = () => this.showExport();
    sidebar.querySelector('[data-action="reset"]').onclick = () => {
      WTS.Modal.confirm({
        title: 'Reset Form', message: 'Kosongkan semua field kembali ke default?', confirmText: 'Reset', danger: true,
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

    if (!document.getElementById('pbldr-styles')) {
      const style = document.createElement('style');
      style.id = 'pbldr-styles';
      style.textContent = `
        .pbldr-root { max-width: 920px; margin: 0 auto; padding: 20px; width: 100%; }
        .pbldr-grid { display: grid; grid-template-columns: 1fr; gap: 14px; }
        .pbldr-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
        .pbldr-card-title { font-size: 14px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; color: var(--text-primary); }
        .pbldr-card-title .icon { color: var(--accent); font-size: 16px; }
        .pbldr-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 768px) { .pbldr-row-2 { grid-template-columns: 1fr; } .pbldr-root { padding: 12px; } }
        .pbldr-preview { background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 14px; max-height: 400px; overflow-y: auto; font-family: var(--font-mono); font-size: 12px; line-height: 1.7; white-space: pre-wrap; color: var(--text-primary); }
        .pbldr-preview .tag { color: var(--accent); font-weight: 700; }
        .pbldr-preview .delim { color: var(--warning); font-weight: 700; }
        .pbldr-preview .neg { color: #fca5a5; }
        .pbldr-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
        .pbldr-btn { padding: 9px 16px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; font-family: inherit; display: inline-flex; align-items: center; gap: 6px; }
        .pbldr-btn-primary { background: var(--accent); color: #fff; }
        .pbldr-btn-primary:hover { background: var(--accent-hover); }
        .pbldr-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .pbldr-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
      `;
      document.head.appendChild(style);
    }

    const s = this.state;
    container.innerHTML = `
      <div class="pbldr-root">
        <div class="pbldr-grid">

          <!-- Bagian 1: Peran & Tugas -->
          <div class="pbldr-card">
            <div class="pbldr-card-title"><span class="icon">👤</span> Inti Prompt (Peran & Tugas)</div>
            <div class="pbldr-field">
              <label><span class="num">1</span> PERAN (ROLE) — siapa AI berperan sebagai</label>
              <textarea id="pbldr-role" placeholder="Contoh: Ahli kurikulum berpengalaman dalam Kurikulum Merdeka">${this._esc(s.role)}</textarea>
            </div>
            <div class="pbldr-field">
              <label><span class="num">2</span> TUGAS UTAMA (TASK) — apa yang harus dikerjakan</label>
              <textarea id="pbldr-task" placeholder="Contoh: Buatkan modul ajar lengkap untuk topik fotosintesis kelas 8">${this._esc(s.task)}</textarea>
            </div>
          </div>

          <!-- Bagian 2: Konteks & Batasan -->
          <div class="pbldr-card">
            <div class="pbldr-card-title"><span class="icon">🎯</span> Konteks & Aturan Main</div>
            <div class="pbldr-field">
              <label><span class="num">3</span> KONTEKS & TARGET AUDIENS — untuk siapa, situasi apa</label>
              <textarea id="pbldr-context" placeholder="Contoh: Guru SMP di daerah pedesaan, siswa 30 orang, sarana terbatas, durasi 2 JP">${this._esc(s.context)}</textarea>
            </div>
            <div class="pbldr-field">
              <label><span class="num">4</span> BATASAN & STANDAR BAHASA</label>
              <textarea id="pbldr-constraints">${this._esc(s.constraints)}</textarea>
            </div>
          </div>

          <!-- Bagian 3: Negative & Output -->
          <div class="pbldr-card">
            <div class="pbldr-card-title"><span class="icon">⚠️</span> Hal yang Dihindari & Format Output</div>
            <div class="pbldr-field">
              <label class="neg-label"><span class="num">5</span> NEGATIVE PROMPT — hal yang harus dihindari</label>
              <textarea id="pbldr-negative">${this._esc(s.negative)}</textarea>
            </div>
            <div class="pbldr-field">
              <label><span class="num">6</span> FORMAT KELUARAN (OUTPUT)</label>
              <textarea id="pbldr-output">${this._esc(s.output)}</textarea>
            </div>
          </div>

          <!-- Bagian 4: Delimiter & Reference -->
          <div class="pbldr-card">
            <div class="pbldr-card-title"><span class="icon">📎</span> Pembatas & Contoh (Opsional)</div>
            <div class="pbldr-row-2">
              <div class="pbldr-field">
                <label>Tanda Pembatas (Delimiter)</label>
                <input type="text" id="pbldr-delimiter" value="${this._esc(s.delimiter)}" placeholder='"""'>
              </div>
              <div class="pbldr-field">
                <label>Referensi Gaya (Optional)</label>
                <input type="text" id="pbldr-reference" value="${this._esc(s.reference)}" placeholder="Contoh: gaya seperti harian Kompas">
              </div>
            </div>
            <div class="pbldr-field">
              <label><span class="num">7</span> TEKS SUMBER (akan dibungkus delimiter)</label>
              <textarea id="pbldr-source" placeholder="Tempel teks sumber di sini. Teks ini akan dipisahkan dari instruksi menggunakan delimiter (default &quot;&quot;&quot;).">${this._esc(s.source)}</textarea>
            </div>
          </div>

          <!-- Preview -->
          <div class="pbldr-card">
            <div class="pbldr-card-title"><span class="icon">👁️</span> Preview Prompt Final</div>
            <div class="pbldr-preview" id="pbldr-preview"></div>
            <div class="pbldr-actions">
              <button class="pbldr-btn pbldr-btn-primary" id="pbldr-copy">📋 Salin Prompt</button>
              <button class="pbldr-btn pbldr-btn-ghost" id="pbldr-download">💾 Download .txt</button>
              <button class="pbldr-btn pbldr-btn-ghost" id="pbldr-clear">↺ Reset</button>
            </div>
          </div>

        </div>
      </div>
    `;

    // Bind inputs
    ['role','task','context','constraints','negative','output','delimiter','reference','source'].forEach(key => {
      const el = document.getElementById('pbldr-' + key);
      if (el) {
        el.addEventListener('input', () => {
          this.state[key] = el.value;
          this.updatePreview();
        });
      }
    });
    document.getElementById('pbldr-copy').onclick = () => this.copyPrompt();
    document.getElementById('pbldr-download').onclick = () => this.showExport();
    document.getElementById('pbldr-clear').onclick = () => {
      WTS.Modal.confirm({
        title: 'Reset Form', message: 'Kosongkan semua field kembali ke default?', confirmText: 'Reset', danger: true,
        onConfirm: () => { this.reset(); WTS.Notify.success('Form direset'); }
      });
    };

    this.updatePreview();
  },

  updatePreview() {
    const out = this.generatePrompt();
    // Highlight sections
    let html = this._esc(out);
    html = html
      .replace(/(=== .* ===)/g, '<span class="tag">$1</span>')
      .replace(/("""|'''|~~~)/g, '<span class="delim">$1</span>')
      .replace(/(NEGATIVE PROMPT \(hindari\))/, '<span class="neg">$1</span>');
    const prev = document.getElementById('pbldr-preview');
    if (prev) prev.innerHTML = html;
  },

  copyPrompt() {
    const out = this.generatePrompt();
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = out;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        WTS.Notify.success('Prompt tersalin! Tempel ke ChatGPT/Gemini/Claude.');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(out).then(() => WTS.Notify.success('Prompt tersalin! Tempel ke ChatGPT/Gemini/Claude.')).catch(fallback);
    } else { fallback(); }
  },
};

console.log('PromptBuilder loaded');
