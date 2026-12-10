# PROMPT STUDIO v3.4.0

**Create. Design. Generate. Produce.**

Platform untuk membuat, mengedit, dan menghasilkan prompt AI profesional dengan format terstruktur (7 elemen: Role, Task, Context, Constraints, Negative, Output, Delimiter).

## Yang Baru di v3.4.0

### 1. Rename: PROMPTTOOLS STUDIO → PROMPT STUDIO
Semua branding diubah menjadi "PROMPT STUDIO" — lebih singkat dan mudah diingat.

### 2. Tombol Hapus Prompt (🗑)
Setiap kartu prompt sekarang punya tombol 🗑 (di sebelah tombol favorit ❤️):
- Klik 🗑 → muncul konfirmasi "Yakin hapus prompt?"
- Konfirmasi → prompt dihilangkan dari katalog
- Prompt yang dihapus tersimpan di localStorage (bisa dipulihkan)
- **Tombol "Lihat Dihapus"** di sidebar menampilkan daftar prompt yang dihapus
  - Bisa pulihkan per prompt (tombol ↺)
  - Bisa pulihkan semua sekaligus
  - Bisa hapus permanen

### 3. Export dengan Deletion Filter
Saat klik tombol **Export** di header, file `prompt-catalog.js` baru sekarang juga berisi filter untuk menghilangkan prompt yang sudah dihapus:
- Saved prompts → di-inject sebelum `return promptList;`
- Deletion filter → di-inject setelah ID assignment, filter berdasarkan `title|subcat|source`
- Hasil: file baru tidak akan berisi prompt yang sudah dihapus

---

## Header Layout (v3.4.0)

```
[P] PROMPT STUDIO   [☰ Tools ▾]   [🔍 Cari prompt...]   [↶][↷][⟲]  |  [⚙ Code Gen] [🐙 GitHub] [💾 Simpan] [📤 Export] [❤]
```

### Tombol di Header
- **Tools**: 10 kategori flat (Video, Gambar, Pendidikan, Sosial Media, Bisnis, Penulisan, Kreatif, Teknologi, Prompt Builder, Semua)
- **Search**: cari prompt di semua kategori
- **Undo/Redo/Reset**: kontrol tool aktif
- **Code Gen**: buka Code Generator
- **GitHub**: publish aplikasi ke GitHub Pages
- **Simpan**: lihat prompt tersimpan (badge counter)
- **Export**: download prompt-catalog.js baru (original + saved - deleted)
- **❤**: donasi

---

## Fitur Lengkap

### Katalog Prompt
- **670 prompt siap pakai** dalam 10 kategori
- Input placeholder `[...]` interaktif di modal prompt
- Filter sub-kategori berfungsi
- Search di header (otomatis switch ke "Semua Prompt")

### Favorit (❤️)
- Klik ❤️ pada kartu → simpan ke favorit
- Klik "Lihat Favorit" di sidebar → lihat koleksi favorit
- Favorit tersimpan di browser (localStorage)

### Hapus Prompt (🗑)
- Klik 🗑 pada kartu → hapus prompt dari katalog
- Klik "Lihat Dihapus" di sidebar → lihat & pulihkan prompt yang dihapus
- Prompt dihapus juga difilter saat Export

### Code Generator (⚙)
- Mode Simple: 1 teks prompt dengan `[placeholder]`
- Mode Structured: 7 elemen (Role/Task/Context/Constraints/Negative/Output/Delimiter)
- Generate kode JS siap tempel

### Save & Export
1. Buat prompt di Code Generator → klik "Simpan Prompt"
2. Ulangi untuk prompt lain (kumpulkan beberapa)
3. Klik "Export" di header → download `prompt-catalog.js` baru
4. File baru berisi: original + saved - deleted
5. Replace file lama → refresh → selesai!

### Publish ke GitHub Pages
1. Klik "🐙 GitHub" di header
2. Buat Personal Access Token (scope: `repo`, `workflow`)
3. Isi form: Token, Nama Repo, Branch (default: main)
4. Pilih **Public** (gratis untuk GitHub Pages)
5. Centang "Aktifkan GitHub Pages otomatis"
6. Klik "Publish Sekarang"
7. Aplikasi online di `https://[username].github.io/[repo]/`

### Donasi (❤)
- 4 platform: Saweria, Trakteer, Ko-fi, PayPal
- Edit link di `assets/js/core/saved-prompts.js` → `WTS.Donate.LINKS`

---

## Cara Menjalankan

```bash
cd webtools-studio
python3 -m http.server 3000
```
Buka `http://localhost:3000`.

**Catatan:** Aplikasi harus dijalankan via HTTP server (bukan `file://`) agar fitur Export berfungsi.

---

## Struktur File

```
webtools-studio/
├── index.html                          # Entry point (PROMPT STUDIO)
├── assets/
│   ├── css/
│   │   ├── main.css                    # Theme, layout, footer, search header
│   │   └── tools.css                   # Tool-specific styles
│   ├── js/
│   │   ├── core/
│   │   │   ├── storage.js              # State, Storage, Notify, History, Modal
│   │   │   ├── saved-prompts.js        # SavedPrompts manager + Donate module
│   │   │   ├── catalog-exporter.js     # Export prompt-catalog.js (saved + deletion filter)
│   │   │   ├── registry.js             # 10 kategori flat + Code Generator (header)
│   │   │   ├── app.js                  # App bootstrap, header bindings
│   │   │   └── github.js               # GitHub Publisher (token upload + ZIP)
│   │   └── tools/
│   │       ├── bank-prompt.js          # Sumber data: 303 prompt
│   │       ├── prompt-guru.js          # Sumber data: 42 prompt guru
│   │       ├── prompt-viral.js         # Sumber data: 100 prompt video+gambar
│   │       ├── prompt-browser.js       # Sumber data: 60+ prompt multi-kategori
│   │       ├── prompt-catalog.js       # Unified catalog (10 kategori + 200 prompt baru + delete/restore)
│   │       ├── prompt-builder.js       # Structured Prompt Builder (7 elemen)
│   │       └── code-generator.js       # Code Generator (simple + structured)
└── scripts/
    └── server.js                       # Node.js static server (port 3000)
```

---

## Keyboard Shortcuts

- `Ctrl+Z` — Undo
- `Ctrl+Y` — Redo
- `Ctrl+G` — Buka GitHub publisher

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browser modern

---

## Lisensi

Bebas digunakan untuk keperluan personal maupun komersial.
