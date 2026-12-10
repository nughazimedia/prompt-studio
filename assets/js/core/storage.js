/* ============================================
   PROMPT STUDIO - Core
   ============================================ */

// Global namespace
window.WTS = window.WTS || {};

WTS.version = '3.4.0';
WTS.state = {};
WTS.tools = {};
WTS.currentTool = null;
WTS.currentProject = null;
WTS.elements = {};

/* ============================================
   STATE MANAGER
   ============================================ */
WTS.State = {
  data: {
    projectName: 'Proyek Tanpa Judul',
    toolId: null,
    toolState: {},
    saved: true,
  },

  listeners: {},

  get(key) {
    return this.data[key];
  },

  set(key, value) {
    const old = this.data[key];
    this.data[key] = value;
    if (old !== value) {
      this.data.saved = false;
      this.notify('change', { key, value, old });
      WTS.ProjectManager.updateSaveStatus();
    }
  },

  setToolState(toolId, partial) {
    if (!this.data.toolState[toolId]) this.data.toolState[toolId] = {};
    Object.assign(this.data.toolState[toolId], partial);
    this.data.saved = false;
    WTS.ProjectManager.updateSaveStatus();
  },

  getToolState(toolId) {
    return this.data.toolState[toolId] || {};
  },

  reset() {
    this.data = {
      projectName: 'Proyek Tanpa Judul',
      toolId: null,
      toolState: {},
      saved: true,
    };
    this.notify('reset');
  },

  on(event, cb) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(cb);
  },

  notify(event, payload) {
    (this.listeners[event] || []).forEach(cb => cb(payload));
  },

  serialize() {
    return JSON.parse(JSON.stringify(this.data));
  },

  deserialize(data) {
    this.data = Object.assign(this.data, data);
    this.notify('restore');
  },
};

/* ============================================
   STORAGE - localStorage wrapper
   ============================================ */
WTS.Storage = {
  KEY_PREFIX: 'wts:',
  PROJECTS_KEY: 'wts:projects',
  PREFS_KEY: 'wts:prefs',
  HISTORY_KEY: 'wts:history',
  TEMPLATES_KEY: 'wts:templates',

  quotaWarningThreshold: 0.85,

  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(this.KEY_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Storage.get failed:', e);
      return fallback;
    }
  },

  set(key, value) {
    try {
      const json = JSON.stringify(value);
      localStorage.setItem(this.KEY_PREFIX + key, json);
      this.checkQuota();
      return true;
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        WTS.Notify.error('Penyimpanan penuh. Hapus proyek lama atau export sebagai backup.');
      } else {
        WTS.Notify.error('Gagal menyimpan: ' + e.message);
      }
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(this.KEY_PREFIX + key);
  },

  listProjects() {
    return this.get('projects', []);
  },

  saveProject(project) {
    const projects = this.listProjects();
    const idx = projects.findIndex(p => p.id === project.id);
    if (idx >= 0) projects[idx] = project;
    else projects.unshift(project);
    try {
      localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
      this.checkQuota();
      return true;
    } catch (e) {
      WTS.Notify.error('Penyimpanan penuh. Hapus proyek lain.');
      return false;
    }
  },

  deleteProject(id) {
    const projects = this.listProjects().filter(p => p.id !== id);
    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
  },

  getProject(id) {
    return this.listProjects().find(p => p.id === id);
  },

  getPrefs() {
    return this.get('prefs', {
      lastTool: null,
      theme: 'dark',
      sidebarWidth: 340,
    });
  },

  savePrefs(prefs) {
    const cur = this.getPrefs();
    Object.assign(cur, prefs);
    localStorage.setItem(this.PREFS_KEY, JSON.stringify(cur));
  },

  getHistory() {
    return this.get('history', []);
  },

  saveHistoryItem(item) {
    const h = this.getHistory();
    h.unshift(item);
    if (h.length > 50) h.length = 50;
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(h));
  },

  clearHistory() {
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify([]));
  },

  getTemplates() {
    return this.get('templates', []);
  },

  saveTemplate(tpl) {
    const t = this.getTemplates();
    t.unshift(tpl);
    localStorage.setItem(this.TEMPLATES_KEY, JSON.stringify(t));
  },

  deleteTemplate(id) {
    const t = this.getTemplates().filter(x => x.id !== id);
    localStorage.setItem(this.TEMPLATES_KEY, JSON.stringify(t));
  },

  checkQuota() {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key) && key.startsWith('wts:')) {
        total += (localStorage[key] || '').length;
      }
    }
    // Estimate quota (5MB typical)
    const quota = 5 * 1024 * 1024;
    const ratio = total / quota;
    if (ratio > this.quotaWarningThreshold) {
      WTS.Notify.warning(`Penyimpanan ${Math.round(ratio*100)}% penuh. Backup segera.`);
    }
    return ratio;
  },

  exportAll() {
    const data = {
      version: WTS.version,
      exported: new Date().toISOString(),
      projects: this.listProjects(),
      prefs: this.getPrefs(),
      history: this.getHistory(),
      templates: this.getTemplates(),
    };
    return data;
  },

  importAll(data) {
    if (!data || !data.version) throw new Error('Format backup tidak valid');
    if (data.projects) localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(data.projects));
    if (data.prefs) localStorage.setItem(this.PREFS_KEY, JSON.stringify(data.prefs));
    if (data.history) localStorage.setItem(this.HISTORY_KEY, JSON.stringify(data.history));
    if (data.templates) localStorage.setItem(this.TEMPLATES_KEY, JSON.stringify(data.templates));
  },
};

/* ============================================
   NOTIFICATIONS
   ============================================ */
WTS.Notify = {
  container: null,

  init() {
    this.container = document.querySelector('.notifications');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'notifications';
      document.body.appendChild(this.container);
    }
  },

  show(message, type = 'success', duration = 3500) {
    if (!this.container) this.init();
    const icons = { success: '✓', error: '✕', warning: '!', info: 'i' };
    const notif = document.createElement('div');
    notif.className = 'notif ' + type;
    notif.innerHTML = `
      <span class="icon">${icons[type] || '✓'}</span>
      <span class="msg"></span>
      <span class="close">×</span>
    `;
    notif.querySelector('.msg').textContent = message;
    this.container.appendChild(notif);
    const close = () => {
      notif.classList.add('removing');
      setTimeout(() => notif.remove(), 200);
    };
    notif.querySelector('.close').onclick = close;
    if (duration) setTimeout(close, duration);
    return notif;
  },

  success(msg, dur) { return this.show(msg, 'success', dur); },
  error(msg, dur) { return this.show(msg, 'error', dur || 5000); },
  warning(msg, dur) { return this.show(msg, 'warning', dur); },
  info(msg, dur) { return this.show(msg, 'info', dur); },
};

/* ============================================
   HISTORY MANAGER (Undo/Redo)
   ============================================ */
WTS.History = {
  stack: [],
  pointer: -1,
  maxStack: 50,

  push(label, state) {
    // Truncate any redo states
    this.stack = this.stack.slice(0, this.pointer + 1);
    this.stack.push({ label, state: JSON.parse(JSON.stringify(state)), ts: Date.now() });
    if (this.stack.length > this.maxStack) this.stack.shift();
    else this.pointer++;
    WTS.App.updateHistoryButtons();
  },

  undo() {
    if (this.pointer <= 0) {
      WTS.Notify.info('Tidak ada lagi yang bisa di-undo');
      return;
    }
    this.pointer--;
    const item = this.stack[this.pointer];
    if (item && WTS.currentTool && WTS.currentTool.onUndo) {
      WTS.currentTool.onUndo(item.state);
    }
    WTS.App.updateHistoryButtons();
    WTS.Notify.info('Undo: ' + (item ? item.label : ''));
  },

  redo() {
    if (this.pointer >= this.stack.length - 1) {
      WTS.Notify.info('Tidak ada lagi yang bisa di-redo');
      return;
    }
    this.pointer++;
    const item = this.stack[this.pointer];
    if (item && WTS.currentTool && WTS.currentTool.onRedo) {
      WTS.currentTool.onRedo(item.state);
    }
    WTS.App.updateHistoryButtons();
    WTS.Notify.info('Redo: ' + (item ? item.label : ''));
  },

  canUndo() { return this.pointer > 0; },
  canRedo() { return this.pointer < this.stack.length - 1; },

  clear() {
    this.stack = [];
    this.pointer = -1;
    WTS.App.updateHistoryButtons();
  },
};

/* ============================================
   MODAL
   ============================================ */
WTS.Modal = {
  overlay: null,

  init() {
    this.overlay = document.querySelector('.modal-overlay');
    if (!this.overlay) {
      this.overlay = document.createElement('div');
      this.overlay.className = 'modal-overlay';
      document.body.appendChild(this.overlay);
    }
    this.overlay.addEventListener('click', e => {
      if (e.target === this.overlay) this.close();
    });
  },

  open({ title, body, footer, size }) {
    if (!this.overlay) this.init();
    const maxWidth = size === 'large' ? '900px' : (size === 'small' ? '380px' : '560px');
    this.overlay.innerHTML = `
      <div class="modal" style="max-width:${maxWidth}">
        <div class="modal-header">
          <h3></h3>
          <button class="icon-btn modal-close">×</button>
        </div>
        <div class="modal-body"></div>
        ${footer ? '<div class="modal-footer"></div>' : ''}
      </div>
    `;
    this.overlay.querySelector('h3').textContent = title;
    const bodyEl = this.overlay.querySelector('.modal-body');
    if (typeof body === 'string') bodyEl.innerHTML = body;
    else if (body instanceof Node) bodyEl.appendChild(body);
    if (footer) {
      const f = this.overlay.querySelector('.modal-footer');
      if (typeof footer === 'string') f.innerHTML = footer;
      else if (footer instanceof Node) f.appendChild(footer);
    }
    this.overlay.querySelector('.modal-close').onclick = () => this.close();
    this.overlay.classList.add('open');
    // Dispatch open event for any handlers
    document.dispatchEvent(new CustomEvent('modal:open', { detail: { title } }));
  },

  close() {
    if (this.overlay) {
      this.overlay.classList.remove('open');
      this.overlay.innerHTML = '';
    }
    document.dispatchEvent(new CustomEvent('modal:close'));
  },

  confirm({ title, message, confirmText = 'Konfirmasi', cancelText = 'Batal', danger = false, onConfirm }) {
    const body = document.createElement('div');
    body.innerHTML = `<p style="font-size:14px;line-height:1.6;">${message}</p>`;
    const footer = document.createElement('div');
    footer.innerHTML = `
      <button class="ghost-btn cancel-btn">${cancelText}</button>
      <button class="${danger ? 'btn-danger' : 'primary-btn'} confirm-btn">${confirmText}</button>
    `;
    this.open({ title, body, footer, size: 'small' });
    this.overlay.querySelector('.cancel-btn').onclick = () => this.close();
    this.overlay.querySelector('.confirm-btn').onclick = () => {
      this.close();
      if (onConfirm) onConfirm();
    };
  },
};

/* ============================================
   LOADING
   ============================================ */
WTS.Loading = {
  overlay: null,
  init() {
    if (this.overlay) return;
    this.overlay = document.createElement('div');
    this.overlay.className = 'loading-overlay';
    this.overlay.innerHTML = `
      <div class="spinner"></div>
      <div class="text">Memproses...</div>
    `;
    document.body.appendChild(this.overlay);
  },
  show(text) {
    this.init();
    if (text) this.overlay.querySelector('.text').textContent = text;
    else this.overlay.querySelector('.text').textContent = 'Memproses...';
    this.overlay.classList.add('open');
  },
  hide() {
    if (this.overlay) this.overlay.classList.remove('open');
  },
};

/* ============================================
   EXPORT MANAGER
   ============================================ */
WTS.Exporter = {
  async downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  },

  async downloadDataURL(dataURL, filename) {
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  },

  async downloadText(text, filename, mime = 'text/plain') {
    const blob = new Blob([text], { type: mime });
    return this.downloadBlob(blob, filename);
  },

  async canvasToImage(canvas, format, quality = 0.92) {
    const mime = format === 'jpg' ? 'image/jpeg'
      : format === 'webp' ? 'image/webp'
      : 'image/png';
    return canvas.toDataURL(mime, quality);
  },

  async canvasToBlob(canvas, format, quality = 0.92) {
    return new Promise((resolve) => {
      const mime = format === 'jpg' ? 'image/jpeg'
        : format === 'webp' ? 'image/webp'
        : 'image/png';
      canvas.toBlob(resolve, mime, quality);
    });
  },

  sanitizeFilename(name) {
    return (name || 'wts-export').replace(/[^\w\d\-_\. ]/g, '_').substring(0, 80);
  },
};

/* ============================================
   PROJECT MANAGER
   ============================================ */
WTS.ProjectManager = {
  currentId: null,

  newProject() {
    WTS.Modal.confirm({
      title: 'Proyek Baru',
      message: 'Buang perubahan saat ini dan mulai proyek baru?',
      confirmText: 'Buat Baru',
      onConfirm: () => {
        WTS.State.reset();
        WTS.History.clear();
        this.currentId = null;
        WTS.State.set('projectName', 'Proyek Tanpa Judul');
        if (WTS.elements.projectNameInput) WTS.elements.projectNameInput.value = WTS.State.get('projectName');
        if (WTS.currentTool && WTS.currentTool.onReset) WTS.currentTool.onReset();
        WTS.Notify.success('Proyek baru dibuat');
      }
    });
  },

  saveProject() {
    const name = WTS.State.get('projectName');
    const toolState = WTS.State.get('toolState');
    const toolId = WTS.State.get('toolId');

    // Capture live state from current tool
    if (WTS.currentTool && WTS.currentTool.captureState) {
      const live = WTS.currentTool.captureState();
      WTS.State.setToolState(toolId, live);
    }

    const project = {
      id: this.currentId || ('p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
      name: name,
      toolId: toolId,
      toolState: WTS.State.get('toolState'),
      createdAt: this.currentId ? (WTS.Storage.getProject(this.currentId)?.createdAt || new Date().toISOString()) : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const ok = WTS.Storage.saveProject(project);
    if (ok) {
      this.currentId = project.id;
      WTS.State.data.saved = true;
      this.updateSaveStatus();
      WTS.Notify.success('Proyek disimpan: ' + name);
    }
  },

  openProject() {
    const projects = WTS.Storage.listProjects();
    const body = document.createElement('div');
    if (projects.length === 0) {
      body.innerHTML = '<p class="text-muted text-center" style="padding:30px">Belum ada proyek tersimpan.</p>';
    } else {
      body.innerHTML = projects.map(p => `
        <div class="history-item" data-id="${p.id}">
          <div style="flex:1">
            <div style="font-weight:600">${WTS.App.escapeHtml(p.name)}</div>
            <div class="text-muted text-sm">${new Date(p.updatedAt).toLocaleString('id-ID')}</div>
          </div>
          <div class="text-muted text-sm">${p.toolId || ''}</div>
        </div>
      `).join('');
    }
    WTS.Modal.open({
      title: 'Buka Proyek',
      body,
      size: 'large',
    });
    body.querySelectorAll('.history-item').forEach(el => {
      el.onclick = () => {
        const id = el.dataset.id;
        this.loadProject(id);
        WTS.Modal.close();
      };
    });
  },

  loadProject(id) {
    const project = WTS.Storage.getProject(id);
    if (!project) {
      WTS.Notify.error('Proyek tidak ditemukan');
      return;
    }
    this.currentId = project.id;
    WTS.State.data = {
      projectName: project.name,
      toolId: project.toolId,
      toolState: project.toolState || {},
      saved: true,
    };
    if (WTS.elements.projectNameInput) WTS.elements.projectNameInput.value = project.name;
    if (project.toolId) WTS.Router.switchTool(project.toolId, true);
    WTS.Notify.success('Proyek dimuat: ' + project.name);
  },

  duplicateProject() {
    const projects = WTS.Storage.listProjects();
    const cur = projects.find(p => p.id === this.currentId);
    if (!cur) {
      WTS.Notify.info('Tidak ada proyek aktif untuk diduplikasi');
      return;
    }
    const dup = JSON.parse(JSON.stringify(cur));
    dup.id = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    dup.name = cur.name + ' (Salinan)';
    dup.createdAt = new Date().toISOString();
    dup.updatedAt = new Date().toISOString();
    WTS.Storage.saveProject(dup);
    WTS.Notify.success('Proyek diduplikasi');
  },

  deleteProject() {
    if (!this.currentId) {
      WTS.Notify.info('Tidak ada proyek aktif');
      return;
    }
    WTS.Modal.confirm({
      title: 'Hapus Proyek',
      message: 'Yakin menghapus proyek ini? Tindakan tidak dapat dibatalkan.',
      confirmText: 'Hapus',
      danger: true,
      onConfirm: () => {
        WTS.Storage.deleteProject(this.currentId);
        this.currentId = null;
        WTS.Notify.success('Proyek dihapus');
        this.newProject();
      }
    });
  },

  exportProject() {
    const data = WTS.Storage.exportAll();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    WTS.Exporter.downloadBlob(blob, 'webtools-backup-' + Date.now() + '.json');
    WTS.Notify.success('Backup diunduh');
  },

  importProject() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          WTS.Modal.confirm({
            title: 'Import Backup',
            message: `Import ${data.projects?.length || 0} proyek? Ini akan menimpa data lokal saat ini.`,
            confirmText: 'Import',
            danger: true,
            onConfirm: () => {
              WTS.Storage.importAll(data);
              WTS.Notify.success('Backup diimpor');
              this.newProject();
            }
          });
        } catch (err) {
          WTS.Notify.error('File backup tidak valid: ' + err.message);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  },

  updateSaveStatus() {
    const el = document.querySelector('.save-status');
    if (!el) return;
    if (WTS.State.data.saved) {
      el.classList.add('saved');
      el.classList.remove('unsaved');
      el.querySelector('.text').textContent = 'Tersimpan';
    } else {
      el.classList.add('unsaved');
      el.classList.remove('saved');
      el.querySelector('.text').textContent = 'Belum disimpan';
    }
  },
};
