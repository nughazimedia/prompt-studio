/* ============================================
   PROMPT STUDIO - GitHub Publisher
   Upload file aplikasi langsung ke GitHub repo
   via GitHub REST API + enable GitHub Pages
   ============================================ */

WTS.GitHubPublisher = {
  // Files yang akan di-upload (relatif ke root aplikasi)
  APP_FILES: [
    { path: 'index.html', content: null }, // will be filled at runtime
    { path: 'assets/css/main.css', content: null },
    { path: 'assets/css/tools.css', content: null },
    { path: 'assets/js/core/storage.js', content: null },
    { path: 'assets/js/core/saved-prompts.js', content: null },
    { path: 'assets/js/core/catalog-exporter.js', content: null },
    { path: 'assets/js/core/registry.js', content: null },
    { path: 'assets/js/core/app.js', content: null },
    { path: 'assets/js/core/github.js', content: null },
    { path: 'assets/js/tools/bank-prompt.js', content: null },
    { path: 'assets/js/tools/prompt-guru.js', content: null },
    { path: 'assets/js/tools/prompt-viral.js', content: null },
    { path: 'assets/js/tools/prompt-browser.js', content: null },
    { path: 'assets/js/tools/prompt-catalog.js', content: null },
    { path: 'assets/js/tools/prompt-builder.js', content: null },
    { path: 'assets/js/tools/code-generator.js', content: null },
  ],

  state: {
    token: '',
    owner: '',
    repo: 'webtools-studio',
    branch: 'main',
    enablePages: true,
    isPrivate: false,
  },

  init() {},

  _esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  // Load token from localStorage
  loadState() {
    try {
      const s = localStorage.getItem('wts:github');
      if (s) {
        const parsed = JSON.parse(s);
        this.state = Object.assign(this.state, parsed);
      }
    } catch(e) {}
    return this.state;
  },

  // Save token to localStorage (only if user opted in)
  saveState(persist) {
    try {
      if (persist) {
        localStorage.setItem('wts:github', JSON.stringify(this.state));
      } else {
        localStorage.removeItem('wts:github');
      }
    } catch(e) {}
  },

  // Validate GitHub token (returns user info)
  async validateToken(token) {
    const res = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error('Token tidak valid: ' + (err.message || res.status));
    }
    return await res.json();
  },

  // Check if repo exists
  async repoExists(owner, repo, token) {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
      },
    });
    if (res.status === 200) return true;
    if (res.status === 404) return false;
    throw new Error('Gagal cek repo: ' + res.status);
  },

  // Create new repo
  async createRepo(owner, repo, token, isPrivate) {
    // For personal account, use /user/repos; for org, use /orgs/{org}/repos
    const isOrg = this.state.owner && this.state.owner.toLowerCase() !== this.state.loggedInUser?.toLowerCase();
    const url = isOrg
      ? `https://api.github.com/orgs/${owner}/repos`
      : 'https://api.github.com/user/repos';
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
      },
      body: JSON.stringify({
        name: repo,
        description: 'PROMPT STUDIO - Create. Design. Generate. Produce.',
        private: !!isPrivate,
        auto_init: true,
      }),
    });
    if (!res.ok && res.status !== 422) {
      const err = await res.json().catch(() => ({}));
      throw new Error('Gagal buat repo: ' + (err.message || res.status));
    }
    return await res.json();
  },

  // Get current commit SHA of branch
  async getBranchSHA(owner, repo, branch, token) {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/branches/${branch}`, {
      headers: { 'Authorization': 'token ' + token, 'Accept': 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.commit?.sha || null;
  },

  // Get current file SHA (needed for update)
  async getFileSHA(owner, repo, path, branch, token) {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`, {
      headers: { 'Authorization': 'token ' + token, 'Accept': 'application/vnd.github+json' },
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    const data = await res.json();
    return data?.sha || null;
  },

  // Upload single file (create or update)
  async uploadFile(owner, repo, path, content, branch, token, log) {
    const sha = await this.getFileSHA(owner, repo, path, branch, token);
    const body = {
      message: 'chore: update ' + path,
      content: this._base64Encode(content),
      branch: branch,
    };
    if (sha) body.sha = sha;
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
      method: 'PUT',
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error('Gagal upload ' + path + ': ' + (err.message || res.status));
    }
    if (log) log('✓ ' + path + (sha ? ' (updated)' : ' (created)'));
    return await res.json();
  },

  // Enable GitHub Pages
  async enablePages(owner, repo, branch, token, log) {
    // First check if Pages is already enabled
    const checkRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/pages`, {
      headers: { 'Authorization': 'token ' + token, 'Accept': 'application/vnd.github+json' },
    });
    if (checkRes.status === 200) {
      if (log) log('ℹ️ GitHub Pages sudah aktif');
      const data = await checkRes.json();
      return data.html_url;
    }
    // Enable Pages
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/pages`, {
      method: 'POST',
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        source: { branch: branch, path: '/' },
      }),
    });
    if (res.status === 201) {
      if (log) log('✓ GitHub Pages diaktifkan');
      const data = await res.json();
      return data.html_url;
    }
    if (res.status === 409) {
      // Already exists
      if (log) log('ℹ️ GitHub Pages sudah aktif');
      return null;
    }
    const err = await res.json().catch(() => ({}));
    if (log) log('⚠️ Tidak bisa enable Pages: ' + (err.message || res.status), 'err');
    return null;
  },

  // Base64 encode (UTF-8 safe)
  _base64Encode(str) {
    // Convert string to UTF-8 bytes, then to base64
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => bin += String.fromCharCode(b));
    return btoa(bin);
  },

  // Fetch local file content via fetch (works when served over http)
  async fetchLocalFile(path) {
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } catch(e) {
      console.warn('Gagal fetch', path, e);
      return null;
    }
  },

  // Get README content
  getReadmeContent() {
    return `# PROMPT STUDIO

**Create. Design. Generate. Produce.**

Platform untuk membuat, mengedit, dan menghasilkan prompt AI profesional dengan format terstruktur (7 elemen: Role, Task, Context, Constraints, Negative, Output, Delimiter).

## Cara Pakai

Buka file \`index.html\` di browser, atau kunjungi GitHub Pages (link di bagian About repo setelah publishing).

## Fitur

- 10 kategori prompt (Video, Gambar, Pendidikan, Sosial Media, Bisnis, Penulisan, Kreatif, Teknologi, Prompt Builder, Semua)
- 670+ prompt siap pakai dengan format 7-elemen
- Prompt Builder terstruktur untuk membuat prompt AI profesional
- Code Generator untuk tambah prompt baru (simple & structured mode)
- Save & Export: kumpulkan prompt, download prompt-catalog.js baru
- Hapus prompt: hapus prompt yang tidak dibutuhkan dari katalog
- Favorit: simpan prompt favorit untuk akses cepat
- Publish ke GitHub langsung dari aplikasi
- Footer statis non-scrollable
- Tombol donasi

## Lisensi

Bebas digunakan.
`;
  },

  // Main publish flow
  async publish(log, onDone) {
    try {
      log('🚀 Memulai proses publish ke GitHub...', 'info');
      const s = this.state;
      if (!s.token) throw new Error('Token GitHub kosong');
      if (!s.repo) throw new Error('Nama repo kosong');

      // 1. Validate token & get user info
      log('1️⃣ Validasi token GitHub...', 'info');
      const user = await this.validateToken(s.token);
      s.loggedInUser = user.login;
      if (!s.owner) s.owner = user.login;
      log('✓ Token valid. Login: ' + user.login, 'ok');

      // 2. Check / create repo
      log('2️⃣ Cek repo ' + s.owner + '/' + s.repo + '...', 'info');
      let exists = await this.repoExists(s.owner, s.repo, s.token);
      if (!exists) {
        log('📦 Repo belum ada. Membuat repo baru...', 'info');
        await this.createRepo(s.owner, s.repo, s.token, s.isPrivate);
        log('✓ Repo dibuat: ' + s.owner + '/' + s.repo, 'ok');
        // Wait briefly for repo to be ready
        await new Promise(r => setTimeout(r, 1500));
      } else {
        log('✓ Repo sudah ada', 'ok');
      }

      // 3. Check / create branch
      log('3️⃣ Cek branch "' + s.branch + '"...', 'info');
      let branchSHA = await this.getBranchSHA(s.owner, s.repo, s.branch, s.token);
      if (!branchSHA) {
        // Try default branch (main or master)
        const repoInfo = await fetch(`https://api.github.com/repos/${s.owner}/${s.repo}`, {
          headers: { 'Authorization': 'token ' + s.token, 'Accept': 'application/vnd.github+json' },
        }).then(r => r.json()).catch(() => null);
        const defaultBranch = repoInfo?.default_branch || 'main';
        if (defaultBranch !== s.branch) {
          log('ℹ️ Branch ' + s.branch + ' tidak ada, gunakan default: ' + defaultBranch, 'info');
          s.branch = defaultBranch;
          branchSHA = await this.getBranchSHA(s.owner, s.repo, s.branch, s.token);
        }
      }
      if (!branchSHA) throw new Error('Branch ' + s.branch + ' tidak ditemukan');
      log('✓ Branch siap: ' + s.branch, 'ok');

      // 4. Upload README
      log('4️⃣ Upload README.md...', 'info');
      await this.uploadFile(s.owner, s.repo, 'README.md', this.getReadmeContent(), s.branch, s.token);
      log('✓ README.md uploaded', 'ok');

      // 5. Upload all app files
      log('5️⃣ Upload file aplikasi...', 'info');
      let uploaded = 0;
      let failed = 0;
      for (const file of this.APP_FILES) {
        try {
          let content = file.content;
          if (content === null) {
            content = await this.fetchLocalFile(file.path);
          }
          if (content === null) {
            log('⚠️ Skip ' + file.path + ' (tidak bisa dibaca)', 'err');
            failed++;
            continue;
          }
          await this.uploadFile(s.owner, s.repo, file.path, content, s.branch, s.token);
          uploaded++;
        } catch(e) {
          log('⚠️ Gagal upload ' + file.path + ': ' + e.message, 'err');
          failed++;
        }
      }
      log('✓ Upload selesai: ' + uploaded + ' berhasil, ' + failed + ' gagal', 'ok');

      // 6. Enable GitHub Pages (if requested)
      let pagesUrl = null;
      if (s.enablePages) {
        log('6️⃣ Aktifkan GitHub Pages...', 'info');
        try {
          pagesUrl = await this.enablePages(s.owner, s.repo, s.branch, s.token, log);
          if (pagesUrl) {
            log('✓ GitHub Pages: ' + pagesUrl, 'ok');
          } else {
            // Construct expected URL
            pagesUrl = `https://${s.owner}.github.io/${s.repo}/`;
            log('ℹ️ URL Pages (aktif dalam 1-2 menit): ' + pagesUrl, 'info');
          }
        } catch(e) {
          log('⚠️ Pages: ' + e.message + ' (bisa diaktifkan manual di Settings)', 'err');
          pagesUrl = `https://${s.owner}.github.io/${s.repo}/`;
        }
      }

      // 7. Done
      const repoUrl = `https://github.com/${s.owner}/${s.repo}`;
      log('', 'info');
      log('🎉 PUBLISH BERHASIL!', 'ok');
      log('Repo: ' + repoUrl, 'ok');
      if (pagesUrl) log('Pages: ' + pagesUrl + ' (aktif dalam 1-2 menit)', 'ok');

      if (onDone) onDone({ repoUrl, pagesUrl, success: true });

    } catch(e) {
      log('❌ ERROR: ' + e.message, 'err');
      if (onDone) onDone({ success: false, error: e.message });
    }
  },

  // Show modal
  show() {
    this.loadState();
    const body = document.createElement('div');
    body.innerHTML = this._renderModal();
    WTS.Modal.open({
      title: '🐙 Publish ke GitHub',
      body,
      size: 'large',
    });
    this._bindModal(body);
  },

  _renderModal() {
    const s = this.state;
    return `
      <div class="gh-warning">
        ⚠️ Token GitHub disimpan hanya di browser Anda (opsional). Jangan share token dengan siapapun. Token membutuhkan scope <code>repo</code> dan <code>workflow</code>.
      </div>

      <div style="background:var(--accent-soft);border:1px solid var(--accent);border-radius:var(--radius);padding:12px;font-size:12px;color:var(--accent);margin-bottom:14px;line-height:1.6">
        <strong>🌐 Tentang Publish ke GitHub:</strong><br>
        Setelah publish, aplikasi Anda akan <strong>terlihat oleh umum di internet</strong> di URL:<br>
        <code style="background:var(--bg-input);padding:2px 6px;border-radius:3px;color:var(--text-primary)">https://[username].github.io/[repo]/</code><br>
        Siapapun dengan link tersebut bisa membuka aplikasi Anda. Repo harus <strong>Public</strong> untuk GitHub Pages gratis.
      </div>

      <div class="gh-tabs">
        <div class="gh-tab active" data-tab="upload">🚀 Upload ke GitHub</div>
        <div class="gh-tab" data-tab="manual">📦 Download ZIP (Manual)</div>
        <div class="gh-tab" data-tab="help">❓ Bantuan</div>
      </div>

      <!-- Tab 1: Upload langsung -->
      <div class="gh-tab-pane active" data-pane="upload">
        <div class="gh-form-group">
          <label>GitHub Personal Access Token (PAT)</label>
          <input type="password" id="gh-token" value="${this._esc(s.token)}" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" autocomplete="off">
          <div class="gh-hint">
            Buat token di: <a href="https://github.com/settings/tokens/new?scopes=repo,workflow&description=PROMPT%20STUDIO" target="_blank" rel="noopener">github.com/settings/tokens/new</a> — centang scope <code>repo</code> & <code>workflow</code>.
          </div>
        </div>

        <div class="gh-form-group" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div>
            <label>Owner (user/organisasi)</label>
            <input type="text" id="gh-owner" value="${this._esc(s.owner)}" placeholder="username GitHub (kosongkan = dari token)">
          </div>
          <div>
            <label>Nama Repository</label>
            <input type="text" id="gh-repo" value="${this._esc(s.repo)}" placeholder="webtools-studio">
          </div>
        </div>

        <div class="gh-form-group" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div>
            <label>Branch</label>
            <input type="text" id="gh-branch" value="${this._esc(s.branch)}" placeholder="main">
          </div>
          <div>
            <label>Visibilitas Repo (jika baru)</label>
            <select id="gh-private">
              <option value="false" ${!s.isPrivate ? 'selected' : ''}>🌍 Public (gratis untuk Pages, terlihat umum)</option>
              <option value="true" ${s.isPrivate ? 'selected' : ''}>🔒 Private (butuh GitHub Pro untuk Pages)</option>
            </select>
          </div>
        </div>

        <div class="gh-form-group">
          <label style="display:flex;align-items:center;gap:8px;font-weight:600">
            <input type="checkbox" id="gh-pages" ${s.enablePages ? 'checked' : ''} style="width:auto">
            Aktifkan GitHub Pages otomatis (branch: <code id="gh-pages-branch">${this._esc(s.branch)}</code>)
          </label>
          <div class="gh-hint">Setelah upload, Pages akan diaktifkan. URL: <code>https://[owner].github.io/[repo]/</code> — aktif 1-2 menit setelah publish. Aplikasi akan bisa diakses publik di internet.</div>
        </div>

        <div class="gh-form-group">
          <label style="display:flex;align-items:center;gap:8px;font-weight:600">
            <input type="checkbox" id="gh-persist" style="width:auto">
            Simpan token di browser ini (nyaman tapi kurang aman)
          </label>
          <div class="gh-hint">Jika tidak dicentang, token hanya disimpan di memory sesi ini.</div>
        </div>

        <button class="btn-block btn-primary" id="gh-publish-btn" style="margin-top:6px">🚀 Publish Sekarang</button>

        <div class="gh-progress" id="gh-progress"></div>

        <div class="gh-result" id="gh-result"></div>
      </div>

      <!-- Tab 2: Manual ZIP -->
      <div class="gh-tab-pane" data-pane="manual">
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
          Jika tidak ingin menggunakan token, Anda bisa download semua file aplikasi sebagai ZIP lalu upload manual ke GitHub:
        </p>
        <div class="gh-step">
          <div class="gh-step-num">1</div>
          <div class="gh-step-body">
            <strong>Download ZIP</strong> semua file aplikasi lengkap (index.html + assets).
            <button class="btn-block btn-primary" data-action="download-zip" style="margin-top:8px">📦 Download ZIP Aplikasi</button>
          </div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">2</div>
          <div class="gh-step-body">
            Buka <a href="https://github.com/new" target="_blank" rel="noopener" style="color:var(--accent)">github.com/new</a> dan buat repo baru (<strong>Public</strong>, centang "Add a README file").
          </div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">3</div>
          <div class="gh-step-body">
            <strong>Upload files</strong>: klik "uploading an existing file" di repo baru, ekstrak ZIP di komputer Anda, lalu drag semua file ke GitHub.
          </div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">4</div>
          <div class="gh-step-body">
            <strong>Aktifkan GitHub Pages</strong>: Settings → Pages → Source: branch "main" / folder "(root)" → Save. URL akan muncul dalam 1-2 menit.
          </div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">5</div>
          <div class="gh-step-body">
            <strong>Aplikasi online!</strong> URL <code>https://[username].github.io/[repo]/</code> bisa diakses publik di internet oleh siapapun.
          </div>
        </div>
      </div>

      <!-- Tab 3: Help -->
      <div class="gh-tab-pane" data-pane="help">
        <h4 style="font-size:14px;color:var(--text-primary);margin-bottom:10px">Cara membuat GitHub Token</h4>
        <div class="gh-step">
          <div class="gh-step-num">1</div>
          <div class="gh-step-body">Login ke GitHub → klik foto profil kanan atas → <strong>Settings</strong></div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">2</div>
          <div class="gh-step-body">Scroll ke bawah menuju <strong>Developer settings</strong> (kiri bawah)</div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">3</div>
          <div class="gh-step-body">Pilih <strong>Personal access tokens → Tokens (classic)</strong> → klik <strong>Generate new token (classic)</strong></div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">4</div>
          <div class="gh-step-body">Beri nama (mis: "PROMPT STUDIO"), centang scope <code>repo</code> dan <code>workflow</code>, lalu klik <strong>Generate token</strong></div>
        </div>
        <div class="gh-step">
          <div class="gh-step-num">5</div>
          <div class="gh-step-body"><strong>Salin token</strong> (format: <code>ghp_xxxxx...</code>) dan tempel ke kolom Token di tab "Upload ke GitHub". Token tidak bisa dilihat lagi setelah halaman ditutup.</div>
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin-top:14px;line-height:1.6">
          🔒 Token disimpan hanya di browser Anda. Kami tidak mengirim token ke server mana pun selain GitHub. Untuk keamanan, jangan centang "Simpan token" di komputer publik.
        </p>

        <h4 style="font-size:14px;color:var(--text-primary);margin:18px 0 10px">Apakah aplikasi akan terlihat publik?</h4>
        <div style="font-size:12px;color:var(--text-secondary);line-height:1.6;padding:12px;background:var(--bg-input);border-radius:8px;border:1px solid var(--border)">
          <strong style="color:var(--accent)">Ya, 100% publik.</strong> Setelah publish dengan GitHub Pages aktif, aplikasi Anda akan tersedia di URL <code style="color:var(--accent)">https://[username].github.io/[repo]/</code>. Siapapun di internet bisa mengaksesnya tanpa login. Repo harus <strong>Public</strong> untuk GitHub Pages gratis (Private repo butuh GitHub Pro berbayar untuk Pages).
        </div>
      </div>
    `;
  },

  _bindModal(root) {
    // Tabs
    root.querySelectorAll('.gh-tab').forEach(tab => {
      tab.onclick = () => {
        root.querySelectorAll('.gh-tab').forEach(t => t.classList.remove('active'));
        root.querySelectorAll('.gh-tab-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        root.querySelector(`[data-pane="${tab.dataset.tab}"]`)?.classList.add('active');
      };
    });

    // Branch sync
    const branchInput = root.querySelector('#gh-branch');
    const pagesBranchLabel = root.querySelector('#gh-pages-branch');
    if (branchInput) {
      branchInput.addEventListener('input', () => {
        if (pagesBranchLabel) pagesBranchLabel.textContent = branchInput.value;
      });
    }

    // Download ZIP button (in modal)
    root.querySelectorAll('[data-action="download-zip"]').forEach(btn => {
      btn.onclick = () => {
        WTS.GitHubPublisher.downloadZip();
      };
    });

    // Publish button
    const publishBtn = root.querySelector('#gh-publish-btn');
    if (publishBtn) {
      publishBtn.onclick = () => {
        // Collect form
        this.state.token = root.querySelector('#gh-token').value.trim();
        this.state.owner = root.querySelector('#gh-owner').value.trim();
        this.state.repo = root.querySelector('#gh-repo').value.trim() || 'webtools-studio';
        this.state.branch = root.querySelector('#gh-branch').value.trim() || 'main';
        this.state.isPrivate = root.querySelector('#gh-private').value === 'true';
        this.state.enablePages = root.querySelector('#gh-pages').checked;
        const persist = root.querySelector('#gh-persist').checked;
        this.saveState(persist);

        // Validate
        if (!this.state.token) {
          WTS.Notify.error('Token GitHub wajib diisi');
          return;
        }
        if (!this.state.repo) {
          WTS.Notify.error('Nama repo wajib diisi');
          return;
        }

        // Disable button, show progress
        publishBtn.disabled = true;
        publishBtn.textContent = '⏳ Publishing...';
        const progress = root.querySelector('#gh-progress');
        const result = root.querySelector('#gh-result');
        progress.classList.add('open');
        progress.innerHTML = '';
        result.classList.remove('open');

        const log = (msg, type) => {
          const line = document.createElement('div');
          if (type === 'ok') line.className = 'ok';
          else if (type === 'err') line.className = 'err';
          else if (type === 'info') line.className = 'info';
          line.textContent = msg;
          progress.appendChild(line);
          progress.scrollTop = progress.scrollHeight;
        };

        this.publish(log, (res) => {
          publishBtn.disabled = false;
          publishBtn.textContent = '🚀 Publish Sekarang';
          if (res.success) {
            result.classList.add('open');
            result.innerHTML = `
              <div style="font-weight:700;margin-bottom:6px">🎉 Berhasil dipublikasikan!</div>
              <div style="margin-bottom:4px">Repo: <a href="${res.repoUrl}" target="_blank" rel="noopener">${res.repoUrl}</a></div>
              ${res.pagesUrl ? `<div>Pages: <a href="${res.pagesUrl}" target="_blank" rel="noopener">${res.pagesUrl}</a> (aktif 1-2 menit)</div>` : ''}
            `;
          }
        });
      };
    }
  },

  // Download ZIP of all app files
  async downloadZip() {
    if (typeof JSZip === 'undefined') {
      WTS.Notify.error('JSZip tidak terload. Refresh halaman lalu coba lagi.');
      return;
    }
    WTS.Loading.show('Menyiapkan ZIP...');
    try {
      const zip = new JSZip();
      // Add README
      zip.file('README.md', this.getReadmeContent());
      // Add .gitignore
      zip.file('.gitignore', '*.log\nnode_modules/\n.DS_Store\n');
      // Fetch all app files
      let fetched = 0;
      let failed = 0;
      for (const file of this.APP_FILES) {
        try {
          let content = file.content;
          if (content === null) {
            content = await this.fetchLocalFile(file.path);
          }
          if (content !== null) {
            zip.file(file.path, content);
            fetched++;
          } else {
            failed++;
          }
        } catch(e) {
          failed++;
        }
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      await WTS.Exporter.downloadBlob(blob, 'webtools-studio-github.zip');
      WTS.Loading.hide();
      WTS.Notify.success('ZIP siap! (' + fetched + ' file, ' + failed + ' gagal) — upload ke GitHub');
    } catch(e) {
      WTS.Loading.hide();
      WTS.Notify.error('Gagal membuat ZIP: ' + e.message);
    }
  },
};

console.log('GitHubPublisher loaded');
