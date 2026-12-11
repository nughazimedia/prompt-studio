/* ============================================
   PROMPT STUDIO - Tool Registry (v3.6)
   Default categories only (custom categories disabled).
   ============================================ */

WTS.Registry = {
  tools: {},
  // Default categories (tidak ada kategori custom lagi)
  _defaultCategories: [
    { id: 'video',      name: 'Video',      icon: '🎬' },
    { id: 'gambar',     name: 'Gambar',     icon: '🖼️' },
    { id: 'pendidikan', name: 'Pendidikan', icon: '🎓' },
    { id: 'sosmed',     name: 'Sosial Media', icon: '📱' },
    { id: 'bisnis',     name: 'Bisnis',     icon: '💼' },
    { id: 'penulisan',  name: 'Penulisan',  icon: '✍️' },
    { id: 'kreatif',    name: 'Kreatif',    icon: '🎨' },
    { id: 'teknologi',  name: 'Teknologi',  icon: '💻' },
    { id: 'builder',    name: 'Prompt Builder', icon: '🧠' },
    { id: 'semua',      name: 'Semua Prompt', icon: '📚' },
  ],
  categories: [],

  register(tool) {
    if (!tool.id) throw new Error('Tool wajib punya id');
    this.tools[tool.id] = tool;
  },
  get(id) { return this.tools[id]; },
  list() { return Object.values(this.tools); },
  byCategory(catId) { return this.list().filter(t => t.category === catId); },
  getCategory(id) { return this.categories.find(c => c.id === id); },

  /* ============================================
     Refresh categories: default only (custom disabled)
     ============================================ */
  refreshCategories() {
    this.categories = [...this._defaultCategories];
  },
};

/* ============================================
   HELPER: Register category tool using PromptCatalog
   ============================================ */
WTS.Registry.registerCatalogTool = function(id, category, name, icon) {
  // Skip if already registered
  if (WTS.Registry.tools[id]) return;
  WTS.Registry.register({
    id, category, name, icon, ready: true,
    init: () => WTS.Tools.PromptCatalog.init(),
    mount: () => {
      // Reset subcat & search saat pindah kategori agar semua prompt tampil
      WTS.Tools.PromptCatalog.state.cat = category;
      WTS.Tools.PromptCatalog.state.subcat = 'all';
      WTS.Tools.PromptCatalog.state.q = '';
      // Clear search input di header juga
      const searchInput = document.getElementById('header-search-input');
      if (searchInput) searchInput.value = '';
      WTS.Tools.PromptCatalog.mount();
    },
    unmount: () => WTS.Tools.PromptCatalog.unmount(),
    captureState: () => WTS.Tools.PromptCatalog.captureState(),
    restoreState: (s) => WTS.Tools.PromptCatalog.restoreState(s),
    onReset: () => WTS.Tools.PromptCatalog.reset(),
    onUndo: () => {},
    onRedo: () => {},
    showExport: () => WTS.Tools.PromptCatalog.showExport(),
  });
};

/* ============================================
   DEFAULT KATEGORI FLAT
   ============================================ */
WTS.Registry.registerCatalogTool('cat-video',      'video',      'Video',      '🎬');
WTS.Registry.registerCatalogTool('cat-gambar',     'gambar',     'Gambar',     '🖼️');
WTS.Registry.registerCatalogTool('cat-pendidikan', 'pendidikan', 'Pendidikan', '🎓');
WTS.Registry.registerCatalogTool('cat-sosmed',     'sosmed',     'Sosial Media', '📱');
WTS.Registry.registerCatalogTool('cat-bisnis',     'bisnis',     'Bisnis',     '💼');
WTS.Registry.registerCatalogTool('cat-penulisan',  'penulisan',  'Penulisan',  '✍️');
WTS.Registry.registerCatalogTool('cat-kreatif',    'kreatif',    'Kreatif',    '🎨');
WTS.Registry.registerCatalogTool('cat-teknologi',  'teknologi',  'Teknologi',  '💻');

/* ============================================
   PROMPT BUILDER - Structured 7-element tool
   ============================================ */
WTS.Registry.register({
  id: 'prompt-builder', category: 'builder', name: 'Prompt Builder (Struktur Lengkap)', icon: '🧠', ready: true,
  init: () => WTS.Tools.PromptBuilder.init(),
  mount: () => WTS.Tools.PromptBuilder.mount(),
  unmount: () => WTS.Tools.PromptBuilder.unmount(),
  captureState: () => WTS.Tools.PromptBuilder.captureState(),
  restoreState: (s) => WTS.Tools.PromptBuilder.restoreState(s),
  onReset: () => WTS.Tools.PromptBuilder.reset(),
  onUndo: () => {},
  onRedo: () => {},
  showExport: () => WTS.Tools.PromptBuilder.showExport(),
});

/* ============================================
   CODE GENERATOR - Simple mode only
   Diakses lewat tombol header (bukan menu Tools)
   ============================================ */
WTS.Registry.register({
  id: 'code-generator', category: 'header', name: 'Code Generator', icon: '⚙️', ready: true,
  init: () => WTS.Tools.CodeGenerator.init(),
  mount: () => WTS.Tools.CodeGenerator.mount(),
  unmount: () => WTS.Tools.CodeGenerator.unmount(),
  captureState: () => WTS.Tools.CodeGenerator.captureState(),
  restoreState: (s) => WTS.Tools.CodeGenerator.restoreState(s),
  onReset: () => WTS.Tools.CodeGenerator.reset(),
  onUndo: () => {},
  onRedo: () => {},
  showExport: () => WTS.Tools.CodeGenerator.showExport(),
});

/* ============================================
   SEMUA PROMPT - Catalog semua kategori
   ============================================ */
WTS.Registry.registerCatalogTool('cat-semua', 'semua', 'Semua Prompt', '📚');

// Initial refresh (default categories)
WTS.Registry.refreshCategories();

console.log('WTS Registry v3.6 loaded:', Object.keys(WTS.Registry.tools).length, 'tools in', WTS.Registry.categories.length, 'categories');
