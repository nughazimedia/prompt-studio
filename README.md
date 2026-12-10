# PROMPT STUDIO v3.5.0

**Create. Design. Generate. Produce.**

Platform untuk membuat, mengedit, dan menghasilkan prompt AI profesional dengan format terstruktur (7 elemen: Role, Task, Context, Constraints, Negative, Output, Delimiter).

## Yang Baru di v3.5.0

### 1. Code Generator Lebih Bersih
**Mode Simple:**
- Hanya 2 section: "Metadata Prompt" + "Isi Prompt"
- Bagian "Kode JavaScript Siap Tempel" dihapus

**Mode Structured (7 elemen):**
- 3 section: "Metadata Prompt" + "Isi 7 Elemen Prompt" + "Struktur Isi Prompt"
- "Kode JavaScript Siap Tempel" diganti jadi "Struktur Isi Prompt" yang menampilkan teks prompt final (gabungan 7 elemen)
- Tombol: "📋 Salin Prompt" + "💾 Download .txt" (bukan salin kode JS lagi)

**Sidebar Code Generator:**
- Hapus section "Cara Pakai"
- Hapus tombol "Salin Kode" dan "Download .js"
- Hanya: Mode Generator + Simpan Prompt + Reset Form

### 2. Sidebar Katalog Lebih Ringkas
Sidebar kanan sekarang lebih bersih (no outer scroll):
- Hapus judul kategori (mis: "🎬 Video")
- Hapus keterangan jumlah prompt (mis: "96 prompt di kategori Video. Total 670 prompt...")
- Hapus stat-card (Prompt Kategori / Sub-kategori)
- Hapus section "Tips"
- Hanya: "Filter Sub-kategori" + daftar sub-kategori + "Aksi" section

### 3. Footer Lebih Bersih
Dihapus dari footer:
- ~~🐙 Publish ke GitHub~~
- ~~📦 Download ZIP~~
- ~~🌐 GitHub Pages~~

Footer sekarang hanya: `© 2026 PROMPT STUDIO · v3.5.0 · ❤ Donasi | 📋 670 prompt · 📂 10 kategori`

### 4. Header Le Bersih
- Hapus tombol "🐙 GitHub"
- Ganti teks "Code Gen" → "Code Generator"

Header sekarang: `[↶][↷][⟲] | [⚙ Code Generator] [💾 Simpan] [📤 Export] [❤]`

### 5. Canvas Toolbar: Marquee Sapaan Dinamis
Dihapus dari canvas toolbar:
- ~~− 100% +~~ (zoom controls)
- ~~⤢~~ (fit to screen)
- ~~▦~~ (grid toggle)
- ~~⛶~~ (fullscreen)

Diganti dengan **marquee sapaan dinamis** yang berubah sesuai waktu:
```
🌞 Selamat siang, Selamat datang di PROMPT STUDIO! • Waktu sekarang: 14.53 WIB • Kamis, 10 Desember 2026 • Buat prompt AI profesional dengan format 7-elemen terstruktur • 670+ prompt siap pakai dalam 10 kategori • Selamat berkarya!
```

Sapaan berubah berdasarkan jam:
- 00:00-05:00: "Selamat malam" 🌙
- 05:00-11:00: "Selamat pagi" ☀️
- 11:00-15:00: "Selamat siang" 🌞
- 15:00-18:00: "Selamat sore" 🌤️
- 18:00-22:00: "Selamat malam" 🌆
- 22:00-24:00: "Selamat malam" 🌙

Update otomatis setiap 1 menit.

---

## Header Layout (v3.5.0)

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
- **670 prompt siap pakai** dalam 10 kategori
- Input placeholder `[...]` interaktif di modal prompt
- Filter sub-kategori berfungsi
- Search di header (otomatis switch ke "Semua Prompt")

### Favorit (❤️)
- Klik ❤️ pada kartu → simpan ke favorit
- Klik "Lihat Favorit" di sidebar → lihat koleksi favorit

### Hapus Prompt (🗑)
- Klik 🗑 pada kartu → hapus prompt dari katalog
- Klik "Lihat Dihapus" di sidebar → lihat & pulihkan prompt yang dihapus

### Code Generator (⚙)
- **Mode Simple**: 1 teks prompt dengan `[placeholder]`
- **Mode Structured**: 7 elemen + preview "Struktur Isi Prompt" real-time
- Tombol: Simpan Prompt, Reset Form
- Untuk Structured: Salin Prompt, Download .txt

### Save & Export
1. Buat prompt di Code Generator → klik "Simpan Prompt"
2. Ulangi untuk prompt lain (kumpulkan beberapa)
3. Klik "Export" di header → download `prompt-catalog.js` baru
4. File baru berisi: original + saved - deleted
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
│   │   ├── main.css                    # Theme, layout, footer, marquee greeting
│   │   └── tools.css                   # Tool-specific styles
│   ├── js/
│   │   ├── core/
│   │   │   ├── storage.js              # State, Storage, Notify, History, Modal
│   │   │   ├── saved-prompts.js        # SavedPrompts manager + Donate module
│   │   │   ├── catalog-exporter.js     # Export prompt-catalog.js
│   │   │   ├── registry.js             # 10 kategori flat + Code Generator (header)
│   │   │   └── app.js                  # App bootstrap, header bindings, marquee
│   │   └── tools/
│   │       ├── bank-prompt.js          # Sumber data: 303 prompt
│   │       ├── prompt-guru.js          # Sumber data: 42 prompt guru
│   │       ├── prompt-viral.js         # Sumber data: 100 prompt video+gambar
│   │       ├── prompt-browser.js       # Sumber data: 60+ prompt multi-kategori
│   │       ├── prompt-catalog.js       # Unified catalog (sidebar ringkas)
│   │       ├── prompt-builder.js       # Structured Prompt Builder (7 elemen)
│   │       └── code-generator.js       # Code Generator (simple + structured, no JS code section)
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
