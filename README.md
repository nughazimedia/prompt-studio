# PROMPT STUDIO v3.6.0

**Create. Design. Generate. Produce.**

Platform untuk membuat, mengedit, dan menghasilkan prompt AI profesional.

## Yang Baru di v3.6.0

### 1. Code Generator — Simple Mode Only
- Hapus mode Structured (7 elemen)
- Code Generator sekarang hanya Simple mode (1 teks prompt)
- Lebih simpel: Metadata Prompt + Isi Prompt + tombol Salin/Download

### 2. Sidebar — Aksi Statis di Bawah
- Section "Aksi" (Simpan Prompt, Reset Form) sekarang **statis di bawah sidebar**
- Tidak ikut ter-scroll — selalu terlihat
- Hanya bagian atas (info + kategori custom) yang scroll

### 3. No Horizontal Scroll
- Canvas: `overflow-x: hidden`
- Sidebar: `overflow-x: hidden`
- Grid cards: `minmax(min(320px, 100%), 1fr)` — auto-wrap tanpa overflow
- Semua elements: `min-width: 0`, `max-width: 100%`

### 4. Kategori Custom Otomatis
- Tambah kategori baru lewat Code Generator (tanpa edit kode!)
- Kategori custom otomatis muncul di:
  - Menu Tools dropdown
  - Dropdown Kategori di Code Generator
- Kategori disimpan di localStorage (persisten)
- Bisa hapus kategori custom kapan saja
- Saat Export, kategori custom di-inject ke file `prompt-catalog.js` baru

**Cara tambah kategori:**
1. Buka Code Generator (⚙ di header)
2. Klik "➕ Tambah Kategori Baru" di sidebar
3. Isi: Nama Kategori + Icon (emoji)
4. Klik "Simpan"
5. Kategori baru otomatis muncul di menu Tools!

---

## Header Layout (v3.6.0)

```
[P] PROMPT STUDIO   [☰ Tools ▾]   [🔍 Cari prompt...]   [↶][↷][⟲]  |  [⚙ Code Generator] [💾 Simpan] [📤 Export] [❤]
```

### Canvas Toolbar
```
[tool-name] | [marquee sapaan dinamis berjalan]
```

---

## Fitur Lengkap

### Katalog Prompt
- **670 prompt siap pakai** dalam 10 kategori default + kategori custom
- Input placeholder `[...]` interaktif di modal prompt
- Filter sub-kategori berfungsi
- Search di header (otomatis switch ke "Semua Prompt")
- Pindah kategori otomatis reset filter + show all

### Favorit (❤️)
- Klik ❤️ pada kartu → simpan ke favorit
- Klik "Lihat Favorit" di sidebar → lihat koleksi favorit

### Hapus Prompt (🗑)
- Klik 🗑 pada kartu → hapus prompt dari katalog
- Klik "Lihat Dihapus" di sidebar → lihat & pulihkan prompt yang dihapus

### Code Generator (⚙) — Simple Mode
- Metadata Prompt (Judul, Sumber, Kategori, Sub-kategori)
- Isi Prompt (textarea + tombol Salin/Download)
- Simpan Prompt ke koleksi
- Tambah Kategori Custom otomatis

### Save & Export
1. Buat prompt di Code Generator → klik "Simpan Prompt"
2. Tambah kategori custom jika perlu
3. Klik "Export" di header → download `prompt-catalog.js` baru
4. File baru berisi: original + saved - deleted + custom categories
5. Replace file lama → refresh → selesai!

### Donasi (❤)
- 4 platform: Saweria, Trakteer, Ko-fi, PayPal

---

## Cara Menjalankan

```bash
cd webtools-studio
python3 -m http.server 3000
```
Buka `http://localhost:3000`.

---

## Struktur File

```
webtools-studio/
├── index.html                          # Entry point (PROMPT STUDIO)
├── assets/
│   ├── css/
│   │   ├── main.css                    # Theme, layout, footer, marquee, no-horizontal-scroll
│   │   └── tools.css                   # Tool-specific styles
│   ├── js/
│   │   ├── core/
│   │   │   ├── storage.js              # State, Storage, Notify, History, Modal
│   │   │   ├── saved-prompts.js        # SavedPrompts manager + Donate module
│   │   │   ├── catalog-exporter.js     # Export (saved + deleted + custom categories)
│   │   │   ├── registry.js             # Default + custom categories, refreshCategories()
│   │   │   └── app.js                  # App bootstrap, header, marquee
│   │   └── tools/
│   │       ├── bank-prompt.js          # Sumber data: 303 prompt
│   │       ├── prompt-guru.js          # Sumber data: 42 prompt guru
│   │       ├── prompt-viral.js         # Sumber data: 100 prompt video+gambar
│   │       ├── prompt-browser.js       # Sumber data: 60+ prompt multi-kategori
│   │       ├── prompt-catalog.js       # Unified catalog (no horizontal scroll)
│   │       ├── prompt-builder.js       # Structured Prompt Builder (7 elemen)
│   │       └── code-generator.js       # Code Generator (simple only + custom categories)
└── scripts/
    └── server.js                       # Node.js static server (port 3000)
```

---

## Keyboard Shortcuts

- `Ctrl+Z` — Undo
- `Ctrl+Y` — Redo

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browser modern

---

## Lisensi

Bebas digunakan untuk keperluan personal maupun komersial.
