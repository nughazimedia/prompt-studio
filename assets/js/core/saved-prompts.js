/* ============================================
   PROMPT STUDIO - Saved Prompts Manager
   Menyimpan prompt sementara yang dibuat di Code Generator.
   Tersimpan di localStorage (persisten antar session).
   ============================================ */

WTS.SavedPrompts = {
  KEY: 'wts:saved-prompts',
  prompts: [],

  init() {
    this.load();
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      this.prompts = raw ? JSON.parse(raw) : [];
    } catch(e) {
      this.prompts = [];
    }
    return this.prompts;
  },

  save() {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(this.prompts));
    } catch(e) {
      console.warn('Gagal simpan saved prompts:', e);
    }
  },

  add(promptObj) {
    // promptObj: { cat, subcat, t, p, source, mode, structuredFields? }
    const item = Object.assign({
      id: 'sp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      savedAt: new Date().toISOString(),
    }, promptObj);
    this.prompts.push(item);
    this.save();
    this.updateBadge();
    return item;
  },

  remove(id) {
    this.prompts = this.prompts.filter(p => p.id !== id);
    this.save();
    this.updateBadge();
  },

  clear() {
    this.prompts = [];
    this.save();
    this.updateBadge();
  },

  list() {
    return this.prompts.slice();
  },

  count() {
    return this.prompts.length;
  },

  updateBadge() {
    const badge = document.getElementById('saved-count');
    if (badge) {
      const c = this.count();
      if (c > 0) {
        badge.textContent = c;
        badge.style.display = 'inline-flex';
      } else {
        badge.style.display = 'none';
      }
    }
  },

  /* ============================================
     SHOW SAVED PROMPTS MODAL
     ============================================ */
  showList() {
    const list = this.list();
    const body = document.createElement('div');
    if (list.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:40px 20px;color:var(--text-muted)">
          <div style="font-size:48px;opacity:0.3;margin-bottom:12px">📭</div>
          <h3 style="font-size:16px;color:var(--text-secondary);margin-bottom:6px">Belum ada prompt tersimpan</h3>
          <p style="font-size:13px">Buat prompt di Code Generator lalu klik tombol "Simpan" untuk mengumpulkan prompt di sini.</p>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div style="margin-bottom:12px;padding:10px 12px;background:var(--accent-soft);border:1px solid var(--accent);border-radius:var(--radius);font-size:12px;color:var(--accent)">
          <strong>${list.length} prompt tersimpan.</strong> Klik "Export" di header untuk download prompt-catalog.js baru yang sudah termasuk prompt-prompt ini.
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow-y:auto">
          ${list.map(p => `
            <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px">
                <div style="flex:1;min-width:0">
                  <div style="font-size:11px;color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:0.04em">${this._esc(p.cat)} / ${this._esc(p.subcat || 'Umum')}</div>
                  <div style="font-size:13px;font-weight:600;color:var(--text-primary);margin-top:2px">${this._esc(p.t)}</div>
                </div>
                <button class="icon-btn" data-del="${p.id}" title="Hapus" style="color:var(--danger);width:24px;height:24px">🗑</button>
              </div>
              <div style="font-size:11px;color:var(--text-muted);font-family:var(--font-mono);max-height:80px;overflow-y:auto;white-space:pre-wrap;background:var(--bg-base);padding:6px 8px;border-radius:4px">${this._esc(p.p.substring(0, 300))}${p.p.length > 300 ? '...' : ''}</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;justify-content:flex-end">
          <button class="ghost-btn" id="sp-clear-all" style="color:var(--danger);border-color:var(--danger)">🗑 Hapus Semua</button>
          <button class="primary-btn" id="sp-export-now">📤 Export Sekarang</button>
        </div>
      `;
    }
    WTS.Modal.open({
      title: '💾 Prompt Tersimpan (' + list.length + ')',
      body,
      size: 'large',
    });
    // Bind delete buttons
    body.querySelectorAll('[data-del]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.del;
        WTS.Modal.confirm({
          title: 'Hapus Prompt',
          message: 'Hapus prompt ini dari daftar tersimpan?',
          confirmText: 'Hapus',
          danger: true,
          onConfirm: () => {
            this.remove(id);
            WTS.Notify.success('Prompt dihapus');
            WTS.Modal.close();
            this.showList();
          }
        });
      };
    });
    const clearBtn = body.querySelector('#sp-clear-all');
    if (clearBtn) {
      clearBtn.onclick = () => {
        WTS.Modal.confirm({
          title: 'Hapus Semua',
          message: 'Hapus SEMUA ' + this.count() + ' prompt tersimpan? Tidak bisa dibatalkan.',
          confirmText: 'Hapus Semua',
          danger: true,
          onConfirm: () => {
            this.clear();
            WTS.Notify.success('Semua prompt dihapus');
            WTS.Modal.close();
          }
        });
      };
    }
    const exportBtn = body.querySelector('#sp-export-now');
    if (exportBtn) {
      exportBtn.onclick = () => {
        WTS.Modal.close();
        WTS.CatalogExporter.export();
      };
    }
  },

  _esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },
};

/* ============================================
   DONATE
   ============================================ */
WTS.Donate = {
  // Bisa diubah ke link donasi pilihan user (Saweria/Trakteer/Ko-fi/PayPal)
  LINKS: [
    { name: 'Saweria', url: 'https://saweria.co/', emoji: '🟡' },
    { name: 'Trakteer', url: 'https://trakteer.id/', emoji: '🎁' },
    { name: 'Ko-fi', url: 'https://ko-fi.com/', emoji: '☕' },
    { name: 'PayPal', url: 'https://paypal.me/', emoji: '💳' },
  ],

  show() {
    const body = document.createElement('div');
    body.innerHTML = `
      <div style="text-align:center;padding:10px 0 20px">
        <div style="font-size:48px;margin-bottom:12px">❤️</div>
        <h3 style="font-size:18px;color:var(--text-primary);margin-bottom:8px">Dukung Pengembangan</h3>
        <p style="font-size:13px;color:var(--text-secondary);max-width:420px;margin:0 auto 20px;line-height:1.6">
          PROMPT STUDIO gratis dan open source. Donasi Anda membantu pengembangan fitur baru, perbaikan bug, dan menjaga aplikasi tetap gratis.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:380px;margin:0 auto">
          ${this.LINKS.map(l => `
            <a href="${l.url}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:12px 16px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius);text-decoration:none;color:var(--text-primary);font-weight:600;font-size:13px;transition:all 0.2s" onmouseover="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-primary)'">
              <span style="font-size:18px">${l.emoji}</span>
              <span>${l.name}</span>
            </a>
          `).join('')}
        </div>
        <p style="font-size:11px;color:var(--text-muted);margin-top:16px">
          Terima kasih atas dukungan Anda! 🙏
        </p>
      </div>
    `;
    WTS.Modal.open({
      title: '❤️ Donasi',
      body,
      size: 'small',
    });
  },
};

console.log('SavedPrompts & Donate modules loaded');
