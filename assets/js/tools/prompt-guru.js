/* ============================================
   PROMPT STUDIO - Prompt Guru (Native)
   30+ Prompt AI untuk Guru - RPP, Soal, Modul, Feedback
   Sumber: Dea Learning Center + Pengajarpedia
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.PromptGuru = {
  DATA: [
    { id:"rpp-modul", cat:"Perencanaan", t:"RPP / Modul Ajar Kurikulum Merdeka Lengkap", p:`Bertindaklah sebagai ahli kurikulum yang berpengalaman dalam Kurikulum Merdeka dan pembelajaran mendalam (deep learning).
Buatkan Modul Ajar lengkap dengan informasi berikut:
- Mata pelajaran: [nama mapel]
- Kelas/Fase: [contoh: Kelas 5 / Fase C]
- Topik: [nama topik]
- Alokasi waktu: [contoh: 2 × 35 menit]
- Model pembelajaran: [contoh: Problem-Based Learning]
- Profil Pelajar Pancasila yang disasar: [contoh: Bernalar Kritis, Kreatif]
Modul harus mencakup: Tujuan Pembelajaran (HOTS, format ABCD), Pemahaman Bermakna, Pertanyaan Pemantik (3 pertanyaan kontekstual), Alur Kegiatan (Pendahuluan–Inti–Penutup dengan prinsip Memahami–Mengaplikasikan–Merefleksikan), dan Asesmen Formatif sederhana.
Tulis dalam bahasa Indonesia yang jelas dan profesional.` },
    { id:"tujuan-pembelajaran", cat:"Perencanaan", t:"Tujuan Pembelajaran Berbasis CP yang Terukur", p:`Saya adalah guru [mata pelajaran] kelas [kelas].
Capaian Pembelajaran (CP) yang berlaku adalah:
"[tempelkan teks CP dari dokumen Kemendikbud]"
Turunkan CP ini menjadi 4–5 Tujuan Pembelajaran yang:
- Menggunakan kata kerja operasional Bloom's Revisi (minimal C4–C6 untuk 2 TP)
- Mencakup dimensi kognitif, afektif, dan psikomotor
- Menggunakan format: "Melalui [kegiatan], peserta didik mampu [kata kerja] [kompetensi] sehingga [manfaat bermakna]"
- Realistis dicapai dalam [jumlah] pertemuan` },
    { id:"atp-semester", cat:"Perencanaan", t:"Alur Tujuan Pembelajaran (ATP) Satu Semester", p:`Bantu saya menyusun Alur Tujuan Pembelajaran (ATP) untuk:
- Mata pelajaran: [nama mapel]
- Kelas/Fase: [kelas dan fase]
- Semester: [1 atau 2]
- Jumlah pertemuan tersedia: [jumlah] JP
Buat ATP dalam format tabel dengan kolom:
No | Tujuan Pembelajaran | Topik/Materi | Alokasi Waktu | Keterangan (model/metode yang disarankan)
Pastikan urutan TP logis — dari konsep dasar ke aplikasi, dari konkret ke abstrak.` },
    { id:"modul-deep-learning", cat:"Perencanaan", t:"Modul Ajar Deep Learning dengan 3 Tahap Inti", p:`Buatkan kegiatan inti modul ajar dengan pendekatan Deep Learning untuk:
- Topik: [nama topik]
- Kelas: [kelas]
- Model: [nama model pembelajaran]
- Durasi kegiatan inti: [menit]
Susun kegiatan dalam 3 tahap wajib Deep Learning:
1. MEMAHAMI ([X] menit): siswa membangun pemahaman konseptual melalui eksplorasi/diskusi/studi kasus
2. MENGAPLIKASIKAN ([X] menit): siswa menerapkan pemahaman dalam konteks nyata atau simulasi
3. MEREFLEKSIKAN ([X] menit): siswa memaknai pembelajaran dan menghubungkan dengan kehidupan/karier
Setiap tahap harus mindful (berkesadaran), meaningful (bermakna), dan joyful (menggembirakan). Sertakan instruksi guru yang detail untuk memfasilitasi setiap tahap.` },
    { id:"pertanyaan-pemantik", cat:"Perencanaan", t:"Pertanyaan Pemantik yang Memicu Rasa Ingin Tahu", p:`Saya akan mengajar topik [nama topik] kepada siswa [jenjang/kelas] di [daerah/konteks sekolah].
Buatkan 5 pertanyaan pemantik yang:
- Bisa dijawab dari pengalaman sehari-hari siswa (tidak butuh pengetahuan teknis)
- Menghubungkan topik dengan kehidupan nyata di lingkungan siswa Indonesia
- Bersifat terbuka (tidak ada jawaban benar/salah)
- Memancing rasa penasaran dan diskusi
- Tidak mengulang materi yang sudah diketahui
Untuk setiap pertanyaan, tambahkan 1 catatan guru: "Tujuan pertanyaan ini adalah..."` },
    { id:"pembelajaran-diferensiasi", cat:"Perencanaan", t:"Rancangan Pembelajaran Berdiferensiasi", p:`Saya mengajar [mata pelajaran] kelas [kelas]. Topik: [topik].
Di kelas saya ada 3 kelompok siswa berdasarkan hasil asesmen diagnostik:
- Kelompok A: sudah memahami konsep dasar dan siap tantangan lebih tinggi ([X] siswa)
- Kelompok B: pemahaman rata-rata, butuh variasi pendekatan ([X] siswa)
- Kelompok C: masih perlu scaffolding lebih banyak ([X] siswa)
Buatkan rancangan diferensiasi untuk:
1. KONTEN: materi apa yang diberikan kepada masing-masing kelompok
2. PROSES: cara belajar yang berbeda untuk tiap kelompok
3. PRODUK: hasil akhir/asesmen yang berbeda namun menuju tujuan pembelajaran yang sama
Pastikan tidak ada kelompok yang merasa "dicap lebih rendah".` },
    { id:"pjbl", cat:"Perencanaan", t:"Skenario Pembelajaran Berbasis Proyek (PjBL)", p:`Bantu saya merancang Project-Based Learning (PjBL) untuk:
- Mata pelajaran: [nama mapel]
- Kelas: [kelas]
- Topik: [topik]
- Durasi proyek: [contoh: 2 minggu / 4 pertemuan]
Sertakan:
1. Pertanyaan esensial / driving question yang menantang dan kontekstual
2. Deskripsi produk akhir yang akan dibuat siswa (nyata dan bermakna)
3. Tahapan proyek minggu per minggu
4. Cara siswa mempresentasikan/memamerkan hasilnya
5. Kriteria penilaian produk (rubrik sederhana 3 aspek)
6. Peran guru di setiap tahapan
Konteks lokal: [sebutkan kondisi / potensi daerah yang bisa diintegrasikan]` },
    { id:"soal-hots", cat:"Asesmen", t:"Soal HOTS Pilihan Ganda dengan Kunci dan Pembahasan", p:`Buatkan 10 soal pilihan ganda HOTS (minimal level C4–C6 Bloom's Revisi) untuk:
- Mata pelajaran: [nama mapel]
- Kelas: [kelas]
- Topik: [nama topik]
- Konteks soal: gunakan skenario/fenomena nyata dari kehidupan siswa Indonesia
Ketentuan:
- Setiap soal memiliki 4 pilihan (A–D), dengan 1 jawaban benar
- Hindari soal hafalan — setiap soal harus meminta analisis, evaluasi, atau kreasi
- Sertakan: kunci jawaban + pembahasan singkat yang menjelaskan MENGAPA jawaban itu benar
Format output: tabel (No | Soal | A | B | C | D | Jawaban | Pembahasan)` },
    { id:"soal-uraian", cat:"Asesmen", t:"Soal Uraian Berjenjang (C1 hingga C6)", p:`Buatkan 6 soal uraian berjenjang untuk topik [nama topik], kelas [kelas]:
- 1 soal level C2 (pemahaman): jelaskan konsep dengan kata-kata sendiri
- 1 soal level C3 (aplikasi): terapkan konsep dalam situasi baru
- 2 soal level C4 (analisis): bandingkan, identifikasi pola, atau uraikan komponen
- 1 soal level C5 (evaluasi): nilai, tentukan pilihan terbaik, atau kritisi
- 1 soal level C6 (kreasi): rancang, buat, atau ciptakan sesuatu baru
Untuk setiap soal, sertakan:
- Indikator yang diukur
- Skor maksimal
- Kunci jawaban / contoh jawaban ideal
- Rubrik penilaian sederhana (3 level: penuh / sebagian / tidak)` },
    { id:"kisi-kisi", cat:"Asesmen", t:"Kisi-Kisi Soal Ulangan Harian", p:`Buatkan kisi-kisi soal ulangan harian untuk:
- Mata pelajaran: [nama mapel]
- Kelas: [kelas]
- Topik/Materi yang diujikan: [daftar topik]
- Komposisi soal: [X] PG + [Y] uraian
Format tabel dengan kolom:
No | Tujuan Pembelajaran | Materi | Indikator Soal | Level Kognitif (C1–C6) | Bentuk Soal | Nomor Soal | Bobot Nilai
Pastikan distribusi level kognitif seimbang — minimal 30% soal HOTS (C4–C6).` },
    { id:"bank-soal", cat:"Asesmen", t:"Bank Soal dengan Variasi Tingkat Kesulitan", p:`Buatkan bank soal untuk topik [nama topik], mata pelajaran [nama mapel], kelas [kelas].
Buat dalam 3 kategori:
- MUDAH (6 soal): untuk siswa yang masih dalam tahap pemahaman dasar
- SEDANG (6 soal): untuk siswa dengan pemahaman rata-rata
- SULIT (6 soal): untuk siswa yang sudah mahir dan butuh tantangan
Semua soal dalam format pilihan ganda (4 pilihan). Sertakan kunci jawaban.
Tandai setiap soal dengan kode: [M-1], [S-1], [T-1], dst.` },
    { id:"asesmen-diagnostik", cat:"Asesmen", t:"Asesmen Diagnostik Kognitif Awal Topik", p:`Saya akan mulai mengajar topik [nama topik] untuk siswa kelas [kelas].
Buatkan instrumen asesmen diagnostik kognitif yang terdiri dari:
1. 5 soal cek pengetahuan prasyarat (materi yang seharusnya sudah dikuasai dari kelas sebelumnya)
2. 3 soal untuk mengidentifikasi miskonsepsi umum yang sering terjadi pada topik ini
3. 2 soal untuk mengetahui siswa yang sudah lebih siap dari rata-rata
Format: pertanyaan singkat (bisa PG atau isian pendek), bisa diselesaikan dalam 10–15 menit.
Sertakan: kunci jawaban + panduan interpretasi hasil untuk guru.` },
    { id:"rubrik-autentik", cat:"Asesmen", t:"Rubrik Penilaian Autentik", p:`Buatkan rubrik penilaian untuk [jenis produk/asesmen: presentasi / esai / proyek / portofolio / unjuk kerja] pada mata pelajaran [nama mapel] kelas [kelas].
Aspek yang dinilai: [sebutkan 4–5 aspek, contoh: isi/konten, struktur, bahasa, kreativitas, kerja sama]
Format tabel dengan 4 level:
- Sangat Baik (4): [deskriptor spesifik per aspek]
- Baik (3): [deskriptor spesifik per aspek]
- Cukup (2): [deskriptor spesifik per aspek]
- Perlu Bimbingan (1): [deskriptor spesifik per aspek]
Setiap deskriptor harus konkret dan dapat diamati — hindari kata-kata ambigu seperti "cukup bagus".` },
    { id:"asesmen-formatif", cat:"Asesmen", t:"Soal Asesmen Formatif Cepat (5 Menit)", p:`Saya perlu mengecek pemahaman siswa kelas [kelas] tentang [topik yang baru diajarkan] dalam 5 menit terakhir pelajaran.
Buatkan instrumen asesmen formatif singkat berupa:
- 3 pertanyaan terbuka pendek yang bisa dijawab dalam 1–2 kalimat
- 1 tantangan mikro: "Terapkan konsep ini pada situasi berikut: [skenario singkat]"
- 1 pertanyaan refleksi: "Satu hal yang masih membingungkanmu tentang topik ini adalah..."
Format respons: siswa menulis di selembar kertas kecil atau sticky note, dikumpulkan sebelum keluar kelas.` },
    { id:"soal-p5", cat:"Asesmen", t:"Soal P5 (Projek Penguatan Profil Pelajar Pancasila)", p:`Saya merancang projek P5 dengan tema [nama tema P5] untuk kelas [kelas].
Buatkan instrumen penilaian P5 yang mencakup:
1. Rubrik penilaian dimensi Profil Pelajar Pancasila yang relevan: [sebutkan 2–3 dimensi, contoh: Gotong Royong, Bernalar Kritis, Kreatif]
2. Lembar observasi proses untuk guru (bukan penilaian hasil akhir)
3. Lembar refleksi diri untuk siswa (5 pertanyaan sederhana)
4. Panduan penilaian antar teman (peer assessment) yang adil dan tidak bias
Format: siap cetak, bahasa sederhana yang dipahami siswa.` },
    { id:"analogi-lokal", cat:"Materi", t:"Penjelasan Konsep Sulit dengan Analogi Lokal", p:`Konsep [nama konsep] dari mata pelajaran [nama mapel] sering sulit dipahami siswa kelas [kelas].
Bantu saya menjelaskan konsep ini dengan:
1. Satu analogi dari kehidupan sehari-hari siswa Indonesia (konteks yang familiar: sawah, pasar, angkot, warung, dll.)
2. Satu contoh nyata yang bisa dilihat atau dirasakan langsung di lingkungan sekolah
3. Ilustrasi langkah demi langkah yang bisa saya gambar di papan tulis
4. Satu kalimat "inti" yang mudah diingat (seperti jingle atau mnemonic)
5. Tiga pertanyaan yang membimbing siswa menemukan sendiri konsep tersebut (guided discovery)` },
    { id:"rangkuman", cat:"Materi", t:"Rangkuman Materi Satu Halaman", p:`Buatkan rangkuman materi [nama topik] untuk mata pelajaran [nama mapel] kelas [kelas] dalam format satu halaman siap cetak.
Struktur:
- Judul besar dan subjudul yang jelas
- Poin utama (maksimal 7 poin, setiap poin 1–2 kalimat)
- Kotak "Istilah Penting": 5–8 kata kunci + definisi singkat
- Kotak "Jangan Tertukar": 2–3 miskonsepsi umum + klarifikasinya
- Kotak "Contoh Cepat": 2 contoh aplikasi nyata
- Di bagian bawah: 3 pertanyaan latihan mandiri
Gunakan bahasa yang jelas dan mudah dipahami siswa [kelas/usia].` },
    { id:"lkpd", cat:"Materi", t:"LKPD (Lembar Kerja Peserta Didik) Berbasis Aktivitas", p:`Buatkan LKPD untuk topik [nama topik], mata pelajaran [nama mapel], kelas [kelas].
LKPD harus:
- Berbasis aktivitas nyata (bukan sekadar pertanyaan teoritis)
- Memiliki alur yang jelas: orientasi masalah → eksplorasi → refleksi
- Menyertakan instruksi langkah demi langkah yang bisa diikuti mandiri
- Berisi 3–4 pertanyaan analisis (bukan hafalan)
- Diakhiri dengan kotak refleksi: "Apa yang aku pelajari hari ini?"
Konteks aktivitas: [sebutkan apakah eksperimen, wawancara, observasi lapangan, membaca teks, atau lainnya]
Format: siap cetak, maksimal 2 halaman A4.` },
    { id:"modifikasi-lokal", cat:"Materi", t:"Modifikasi Materi Sesuai Konteks Lokal", p:`Saya memiliki materi standar tentang [topik] untuk kelas [kelas].
Berikut isi materi yang ingin saya modifikasi:
"[tempelkan teks atau poin-poin materi asli]"
Modifikasi materi ini agar lebih relevan dengan konteks daerah [nama daerah/kota/provinsi]:
1. Ganti semua contoh umum dengan contoh lokal yang familiar bagi siswa setempat
2. Tambahkan koneksi dengan kearifan lokal atau tradisi daerah yang relevan
3. Sesuaikan skenario/tokoh dengan nama dan konteks Indonesia/daerah setempat
4. Pertahankan akurasi konten — hanya konteks dan contoh yang diubah, bukan substansinya` },
    { id:"cerita-edukatif", cat:"Materi", t:"Cerita Edukatif untuk Mengajarkan Konsep Abstrak", p:`Buatkan cerita pendek (300–400 kata) yang mengajarkan konsep [nama konsep] secara alami — konsep muncul dalam alur cerita, bukan dijelaskan langsung.
Ketentuan:
- Tokoh: anak-anak usia [usia] tahun di Indonesia
- Setting: [pilih: desa/kota/pesisir/pegunungan/atau konteks spesifik]
- Gaya: menarik, ringan, ada konflik kecil yang diselesaikan dengan menerapkan konsep
- Di akhir cerita: 3 pertanyaan diskusi untuk siswa
- Sisipkan paling tidak 1 nilai Profil Pelajar Pancasila secara alami dalam perilaku tokoh` },
    { id:"pengayaan", cat:"Materi", t:"Materi Pengayaan untuk Siswa Cepat Belajar", p:`Siswa-siswa tertentu di kelas [kelas] saya sudah menguasai [topik] lebih cepat dari rata-rata kelas.
Buatkan materi pengayaan yang:
- Menantang tanpa terasa seperti "hukuman karena lebih pintar"
- Mendalami topik ke tingkat yang lebih kompleks atau ke koneksi antar mata pelajaran
- Berupa aktivitas mandiri yang bisa dikerjakan sendiri tanpa butuh banyak arahan guru
- Menghasilkan produk yang bisa dipresentasikan ke kelas atau dipajang sebagai contoh
- Selesai dalam 1–2 pertemuan
Topik: [nama topik]
Kelas: [kelas]` },
    { id:"narasi-rapor", cat:"Feedback", t:"Narasi Rapor Kurikulum Merdeka", p:`Bantu saya menulis narasi deskripsi capaian belajar untuk rapor Kurikulum Merdeka.
Data siswa:
- Nama: [nama siswa]
- Mata pelajaran: [nama mapel]
- Kelas: [kelas]
- Yang sudah dikuasai dengan baik: [tuliskan 2–3 poin]
- Yang sedang berkembang: [tuliskan 1–2 poin]
- Karakter/sikap yang menonjol: [tuliskan]
- Catatan khusus (jika ada): [tuliskan atau kosongkan]
Tulis narasi dalam:
- 4–5 kalimat, bahasa positif dan berfokus pada pertumbuhan
- Gunakan kata-kata spesifik (bukan "cukup baik" tapi "mampu menjelaskan...")
- Hindari kalimat yang terasa seperti kritik — ubah ke bahasa "sedang berkembang dalam..."
- Akhiri dengan satu kalimat harapan ke depan` },
    { id:"feedback-tugas", cat:"Feedback", t:"Feedback Tertulis untuk Tugas Siswa", p:`Saya perlu memberikan feedback tertulis untuk tugas [jenis tugas] yang dikumpulkan oleh [nama siswa], kelas [kelas].
Hal positif yang ada dalam tugas ini: [tuliskan 2–3 poin]
Area yang perlu diperbaiki: [tuliskan 1–2 poin]
Tingkat kemampuan saat ini: [pemula / berkembang / mahir]
Tulis feedback yang:
1. Dibuka dengan apresiasi tulus dan spesifik (bukan "bagus sekali!")
2. Menyebut 1 kekuatan konkret dengan contoh dari tugasnya
3. Menyampaikan 1 area perbaikan secara membangun (bukan menyalahkan)
4. Diakhiri dengan 1 langkah konkret yang bisa langsung dikerjakan siswa
5. Panjang: maksimal 5 kalimat
Gunakan bahasa yang hangat, tidak menggurui, dan mendorong mencoba lagi.` },
    { id:"komentar-rapor", cat:"Feedback", t:"Komentar Rapor untuk Banyak Siswa Sekaligus", p:`Saya perlu membuat komentar rapor untuk [X] siswa. Berikut data mereka:
[Siswa 1] - [nama] — kelebihan: [poin]. Area berkembang: [poin]. Karakter menonjol: [poin]
[Siswa 2] - [nama] — kelebihan: [poin]. Area berkembang: [poin]. Karakter menonjol: [poin]
[Siswa 3] - ...
(lanjutkan hingga semua siswa)
Untuk setiap siswa, tulis komentar rapor 3–4 kalimat yang:
- Personal dan tidak terdengar seperti template yang dipakai semua siswa
- Positif dan membangun
- Menyebut setidaknya 1 hal spesifik yang berbeda per siswa
- Cocok dibaca orang tua` },
    { id:"pesan-wali", cat:"Feedback", t:"Pesan WhatsApp kepada Orang Tua tentang Perkembangan Siswa", p:`Bantu saya menyusun pesan WhatsApp kepada orang tua/wali siswa bernama [nama siswa] tentang:
[Jelaskan situasinya: misalnya — siswa menunjukkan kemajuan luar biasa / ada kekhawatiran yang ingin disampaikan / ajakan diskusi tentang kondisi belajar]
Pesan harus:
- Diawali dengan hal positif yang nyata tentang siswa
- Menyampaikan inti pesan dengan jelas, tidak berputar-putar
- Tidak menghakimi orang tua atau siswa
- Mengundang respons / kerja sama, bukan sekadar laporan
- Singkat: maksimal 5–6 kalimat
- Gunakan bahasa yang ramah dan sopan, sesuai budaya Indonesia` },
    { id:"catatan-observasi", cat:"Feedback", t:"Catatan Perkembangan Siswa Berbasis Observasi", p:`Bantu saya merangkum catatan observasi perkembangan siswa menjadi catatan yang terstruktur.
Berikut catatan kasar saya selama [periode] untuk siswa [nama]:
"[tempelkan catatan kasar, bisa tidak beraturan, dalam bahasa apapun]"
Susun menjadi catatan perkembangan dengan aspek:
1. Perkembangan akademik (capaian, kemajuan, tantangan yang dihadapi)
2. Perkembangan sosial-emosional (interaksi, motivasi, kepercayaan diri)
3. Catatan khusus yang perlu tindak lanjut (jika ada)
Gunakan bahasa yang profesional, empatik, dan tidak menghakimi.
Panjang: 1 paragraf per aspek, total maksimal setengah halaman A4.` },
    { id:"refleksi-mengajar", cat:"Pengembangan Diri", t:"Refleksi Pasca Mengajar yang Mendalam", p:`Bantu saya merefleksikan pelajaran yang baru saja saya lakukan.
Konteks:
- Topik yang diajarkan: [nama topik]
- Kelas: [kelas]
- Yang terjadi di kelas hari ini: [ceritakan secara singkat apa yang berjalan baik dan apa yang tidak]
Berikan saya:
1. 3 pertanyaan refleksi mendalam yang membantu saya melihat situasi dari sudut berbeda
2. 1 pola yang mungkin saya tidak sadari berdasarkan cerita saya
3. 2 pilihan strategi konkret untuk pertemuan berikutnya
4. 1 hal positif yang layak saya pertahankan dan perkuat
Gunakan pendekatan coaching — bukan menghakimi, tapi membantu saya berpikir lebih dalam.` },
    { id:"pd-plan", cat:"Pengembangan Diri", t:"Rencana Pengembangan Profesional (PD) Pribadi", p:`Saya adalah guru [mata pelajaran] di jenjang [jenjang], sudah mengajar [X] tahun.
Tantangan terbesar saya saat ini: [deskripsikan secara jujur]
Keterampilan yang paling ingin saya tingkatkan: [sebutkan 2–3 hal]
Waktu yang bisa saya investasikan: [X jam per minggu]
Sumber daya yang tersedia: [contoh: internet, komunitas guru, pelatihan daring gratis]
Buatkan Rencana Pengembangan Profesional (PD) personal untuk 3 bulan ke depan yang:
- Realistis untuk dilakukan sambil mengajar penuh
- Memiliki target terukur per bulan
- Mencakup sumber belajar konkret (platform, komunitas, buku)
- Punya sistem sederhana untuk evaluasi diri di akhir setiap bulan` },
    { id:"proposal-sekolah", cat:"Pengembangan Diri", t:"Proposal Program / Kegiatan Sekolah", p:`Bantu saya menyusun kerangka proposal untuk kegiatan berikut:
- Nama kegiatan: [nama kegiatan]
- Jenis: [pelatihan guru / kegiatan siswa / program literasi / kunjungan industri / dll.]
- Sasaran: [guru / siswa kelas tertentu / seluruh sekolah]
- Durasi yang direncanakan: [waktu]
- Tujuan utama: [tuliskan]
Sertakan:
1. Latar belakang dan urgensi (2–3 paragraf)
2. Tujuan kegiatan (poin-poin)
3. Susunan acara / agenda kegiatan
4. Kebutuhan sumber daya (sarana, narasumber, anggaran garis besar)
5. Rencana evaluasi keberhasilan
Format: rapi dan siap dipresentasikan kepada kepala sekolah atau komite.` },
    { id:"ringkasan-jurnal", cat:"Pengembangan Diri", t:"Rangkuman Artikel Jurnal untuk Pengembangan Kompetensi", p:`Berikut adalah judul dan abstrak artikel jurnal yang ingin saya pelajari:
Judul: [tuliskan judul]
Abstrak: "[tempelkan teks abstrak artikel]"
Bantu saya memahami artikel ini dengan:
1. Ringkasan dalam bahasa Indonesia yang mudah dipahami (maksimal 200 kata)
2. 3 temuan utama yang paling relevan dengan praktik mengajar
3. 1 kritik atau keterbatasan yang perlu diperhatikan
4. 2 cara konkret saya bisa menerapkan temuan ini di kelas
5. 1 pertanyaan lanjutan yang layak saya eksplorasi lebih jauh
Gunakan bahasa yang sederhana — seolah Anda menjelaskan kepada guru yang tidak terbiasa membaca jurnal akademik.` },

    // === Dari PDF Pengajarpedia - Pembelajaran Mendalam ===
    { id:"cp-tp", cat:"Pembelajaran Mendalam", t:"Menurunkan Capaian Pembelajaran menjadi Tujuan Pembelajaran", p:`Pada capaian pembelajaran di bawah ini, buatlah menjadi tujuan-tujuan pembelajaran (1 kalimat) diawali kata kerja kompetensi.

[Tempelkan Capaian Pembelajaran dari dokumen Kemendikbud]

Catatan: ketika sudah mendapatkan capaian pembelajaran, peran guru tetap diperlukan untuk melihat kesesuaian dengan kesiapan belajar murid. Jika dirasa terlalu tinggi, guru bisa menyesuaikan.` },
    { id:"alur-tp", cat:"Pembelajaran Mendalam", t:"Membuat Alur Tujuan Pembelajaran", p:`Jika tujuan-tujuan pembelajaran tersebut akan diajarkan dalam [dua tahun] yang terdiri dari 4 semester, dan masing-masing semester ada dua term. Buatlah alur tujuan pembelajarannya berdasarkan [Pilih alur yang diinginkan]

Dengan catatan [Kondisi, karakteristik murid]

*ganti sesuai FASE yang Anda Ampu.` },
    { id:"kerangka-pembelajaran", cat:"Pembelajaran Mendalam", t:"Menentukan Kerangka Pembelajaran (4 Isian)", p:`Dalam Pembelajaran Mendalam ada yang dinamakan Kerangka Pembelajaran:
- Praktik Pedagogis: Model/Strategi/Metode yang ditentukan oleh guru
- Kemitraan Pembelajaran: Mitra kerjasama untuk berkolaborasi
- Lingkungan Pembelajaran: Integrasi ruang fisik, virtual, dan budaya belajar
- Pemanfaatan Digital: Teknologi digital untuk pembelajaran interaktif

Saya sedang menentukan 4 isian untuk kerangka tersebut untuk TP berikut: [tujuan pembelajaran] [Kelas].
Data lainnya adalah [Profil murid]

Bantu rekomendasikan masing-masing kerangka sesuai dengan kondisi murid saya.` },
    { id:"pengalaman-belajar", cat:"Pembelajaran Mendalam", t:"Menentukan Pengalaman Belajar (3 Tahap)", p:`Berikutnya adalah tahapan pembelajaran yang terdiri atas 3 tahap:
- Memahami
- Mengaplikasikan
- Merefleksikan

Buatlah tahapan pembelajaran dengan 3 tahapan tersebut, dan di dalam aktivitas minimal terkandung 1 prinsip berikut (Mindful, Meaningful, Joyful).

Selain itu rancang aktivitas agar murid juga meningkat kompetensi globalnya: kreativitas, kolaborasi, bernalar kritis.

Topik: [nama topik]
Kelas: [kelas]` },
    { id:"asesmen-mendalam", cat:"Pembelajaran Mendalam", t:"Menentukan Asesmen (Awal, Proses, Akhir)", p:`Sekarang ke asesmen, saya akan mengisi 3 asesmen: awal, proses, dan akhir.
Tuliskan teknik dan instrumen penilaian yang digunakan pada awal, proses, dan akhir pembelajaran. Asesmen dalam pembelajaran mendalam dilaksanakan melalui:
- Assessment as Learning (penilaian diri dan sejawat)
- Assessment for Learning (umpan balik)
- Assessment of Learning (pencapaian dan tindak lanjut)

Contoh teknik: Penilaian Sejawat, Penilaian Diri, Penilaian Proyek, Penilaian Produk, Observasi, Portofolio, Penilaian Berbasis Kelas, Penilaian Kinerja, Tes tertulis, Tes lisan.

Berikan ide sesuai data-data sebelumnya masing-masing asesmen!

Topik: [nama topik]
Kelas: [kelas]` },
    { id:"rubrik-mendalam", cat:"Pembelajaran Mendalam", t:"Menentukan Rubrik Penilaian (4 Level)", p:`Buatlah rubrik penilaian dari elemen kriteria berikut dengan karakteristik rubrik yang baik:
- Rubrik menilai pembelajaran mendasar dan mendalam
- Tingkat penilaian 4 level: Baru Memulai, Berkembang, Cakap, Sangat Berkembang
- Bahasa deskriptif dan bisa diukur
- Semua tingkatan menggambarkan kinerja positif
- Fokus pada kualitas daripada kuantitas

Topik: [nama topik]
Kelas: [kelas]
Tujuan Pembelajaran: [TP]

Dalam bentuk tabel!` },
    { id:"asesmen-awal-nonkog", cat:"Pembelajaran Mendalam", t:"Asesmen Awal Non Kognitif", p:`Buatlah asesmen awal non kognitif, untuk mengetahui minat, latar belakang keluarga, gaya belajar, lingkungan dan sarana prasarana yang dimiliki murid. Buatlah masing-masing 3 soal pilihan ganda, untuk murid kelas [kelas] ([usia] tahun).

Aspek yang ingin diketahui: [minat / latar belakang keluarga / gaya belajar / lingkungan / sarana prasarana]` },
    { id:"asesmen-awal-kog-materi", cat:"Pembelajaran Mendalam", t:"Asesmen Awal Kognitif - Materi", p:`Buatlah asesmen awal untuk mengetahui kondisi awal murid sebelum belajar:
- Jenis soal: [pilihan ganda / isian / uraian]
- Tujuan pembelajaran: [TP]
- Kelas: [kelas]
- 3 indikator yang ingin dibuatkan soalnya: [sebutkan]

Buatlah [jumlah] soal sesuai indikator di atas.` },
    { id:"asesmen-awal-kog-komp", cat:"Pembelajaran Mendalam", t:"Asesmen Awal Kognitif - Kompetensi", p:`Buatlah asesmen awal berupa soal pilihan ganda untuk mengetahui kompetensi awal murid kelas [kelas] sebelum belajar tentang tujuan pembelajaran berikut:

[Tujuan Pembelajaran]

Buatlah masing-masing 3 soal pilihan ganda sesuai skala:
- Dibawah tingkatan 2 kali: [deskripsi kondisi murid]
- Di bawah tingkatan 1 kali: [deskripsi kondisi murid]
- Sesuai tingkatan: [deskripsi kondisi murid]

Soal mewakili tingkatan kompetensi: mengingat, memahami, mengaplikasikan, menganalisis, mengevaluasi, menciptakan.` },
    { id:"diferensiasi-mendalam", cat:"Pembelajaran Mendalam", t:"Pembelajaran Diferensiasi", p:`Buatlah rencana pembelajaran diferensiasi dengan tujuan [TP] untuk murid kelas [kelas].

Dengan kondisi murid di awal sebelum mengikuti pembelajaran:
Kognitif:
- Rendah: [deskripsi]
- Sedang: [deskripsi]
- Tinggi: [deskripsi]

Buat diferensiasi: konten, proses, produk, dan lingkungan belajar.` },
    { id:"asesmen-formatif-mendalam", cat:"Pembelajaran Mendalam", t:"Asesmen Formatif (10 Ide)", p:`Berikan 10 ide Asesmen formatif untuk tujuan pembelajaran [TP] untuk murid kelas [kelas]!

Asesmen formatif bertujuan untuk memantau dan memperbaiki proses pembelajaran. Tidak berisiko tinggi (high stake). Bisa menggunakan metode sederhana sehingga umpan balik cepat diperoleh.` },
    { id:"asesmen-sumatif-mendalam", cat:"Pembelajaran Mendalam", t:"Asesmen Sumatif Berbasis Kinerja (10 Ide)", p:`Berikan 10 ide Asesmen sumatif berbasis kinerja untuk tujuan pembelajaran [TP] untuk murid kelas [kelas]!

Asesmen sumatif dilakukan setelah pembelajaran berakhir. Asesmen Kinerja (Performance assessment) menunjukkan kemampuan melalui aksi langsung atau membuat produk (Berkarya).` },
  ],

  state: { cat: 'all', q: '' },
  current: null,

  init() {},
  mount() { this.renderSidebar(); this.renderCanvas(); },
  unmount() { WTS.State.setToolState('prompt-guru', { cat: this.state.cat, q: this.state.q }); },
  captureState() { return { cat: this.state.cat, q: this.state.q }; },
  restoreState(s) { if (s) { this.state = s; this.renderSidebar(); this.renderCanvas(); } },
  reset() { this.state = { cat: 'all', q: '' }; this.renderSidebar(); this.renderCanvas(); },
  showExport() { WTS.Notify.info('Gunakan tombol Salin pada setiap prompt'); },

  _esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },

  get ALL() {
    if (!this._all) {
      this._all = [];
      this.DATA.forEach(p => this._all.push(p));
    }
    return this._all;
  },

  getCategories() {
    const cats = new Map();
    this.DATA.forEach(p => {
      if (!cats.has(p.cat)) cats.set(p.cat, []);
      cats.get(p.cat).push(p);
    });
    return Array.from(cats.entries()).map(([name, items]) => ({ name, count: items.length }));
  },

  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const total = this.ALL.length;
    const cats = this.getCategories();
    sidebar.innerHTML = `
      <div class="section-divider">Prompt Guru</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        <strong style="color:var(--accent)">${total} prompt AI untuk guru</strong> — RPP, Soal HOTS, Modul Ajar, Asesmen, Feedback, Pembelajaran Mendalam. Semua siap pakai untuk ChatGPT, Gemini, Claude.
      </div>
      <div class="text-stats" style="grid-template-columns:1fr 1fr;margin-top:12px">
        <div class="stat-card"><div class="label">Total Prompt</div><div class="value">${total}</div></div>
        <div class="stat-card"><div class="label">Kategori</div><div class="value">${cats.length}</div></div>
      </div>
      <div class="section-divider">Filter Kategori</div>
      <div id="pg-cat-list" style="display:flex;flex-direction:column;gap:4px">
        <div class="element-list-item ${this.state.cat === 'all' ? 'selected' : ''}" data-cat="all" style="cursor:pointer">
          <span class="name">📋 Semua Kategori</span>
          <span class="tool-badge">${total}</span>
        </div>
        ${cats.map(c => `
          <div class="element-list-item ${this.state.cat === c.name ? 'selected' : ''}" data-cat="${c.name}" style="cursor:pointer">
            <span class="name">${c.name}</span>
            <span class="tool-badge">${c.count}</span>
          </div>
        `).join('')}
      </div>
      <div class="section-divider">Tips</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px">• Ganti <strong style="color:var(--accent)">[tanda kurung]</strong> dengan data Anda.</p>
        <p style="margin-bottom:6px">• Berikan peran ke AI: "Bertindaklah sebagai..."</p>
        <p style="margin-bottom:6px">• Minta format spesifik: tabel, poin, dll.</p>
        <p>• Iterasi jika hasil belum pas — tambah instruksi di chat yang sama.</p>
      </div>
    `;
    sidebar.querySelectorAll('[data-cat]').forEach(el => {
      el.onclick = () => {
        this.state.cat = el.dataset.cat;
        this.renderSidebar();
        this.renderCanvas();
      };
    });
  },

  visibleItems() {
    const q = this.state.q.trim().toLowerCase();
    let items = this.ALL;
    if (this.state.cat !== 'all') items = items.filter(p => p.cat === this.state.cat);
    if (q) items = items.filter(p => (p.t + ' ' + p.p + ' ' + p.cat).toLowerCase().includes(q));
    return items;
  },

  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    if (!document.getElementById('pg-styles')) {
      const style = document.createElement('style');
      style.id = 'pg-styles';
      style.textContent = `
        .pg-root { max-width: 1200px; margin: 0 auto; padding: 20px; width: 100%; }
        .pg-search-wrap { position: relative; margin-bottom: 16px; }
        .pg-search { width: 100%; padding: 12px 16px 12px 42px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--bg-input); color: var(--text-primary); font-size: 14px; outline: none; font-family: inherit; }
        .pg-search:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
        .pg-search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); opacity: 0.6; font-size: 16px; pointer-events: none; }
        .pg-section { margin-bottom: 24px; }
        .pg-sec-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .pg-sec-head h2 { font-size: 16px; font-weight: 700; }
        .pg-sec-count { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; }
        .pg-sec-line { flex: 1; height: 1px; background: var(--border); }
        .pg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
        .pg-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
        .pg-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); }
        .pg-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
        .pg-cat-badge { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
        .pg-card-title { font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 6px; color: var(--text-primary); }
        .pg-card-text { font-size: 12px; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 10px; line-height: 1.5; flex: 1; white-space: pre-wrap; }
        .pg-card-actions { display: flex; gap: 6px; }
        .pg-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pg-btn-primary { background: var(--accent); color: #fff; flex: 1; }
        .pg-btn-primary:hover { background: var(--accent-hover); }
        .pg-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .pg-empty .icon { font-size: 48px; opacity: 0.3; margin-bottom: 12px; }
        .pg-empty h3 { font-size: 16px; color: var(--text-secondary); margin-bottom: 6px; }
        .pg-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; }
        .pg-modal-overlay.open { display: flex; }
        .pg-modal { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; max-width: 680px; width: 100%; max-height: 85vh; overflow-y: auto; padding: 24px; position: relative; box-shadow: var(--shadow-lg); }
        .pg-modal-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-primary); cursor: pointer; font-size: 16px; }
        .pg-modal h3 { font-size: 18px; font-weight: 700; margin: 8px 0 6px; padding-right: 40px; }
        .pg-modal-hint { font-size: 12px; color: var(--text-muted); margin-bottom: 14px; }
        .pg-modal-hint b { color: var(--accent); }
        .pg-preview-label { font-size: 11px; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-secondary); }
        .pg-preview { white-space: pre-wrap; font-size: 13px; line-height: 1.6; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 14px; max-height: 360px; overflow-y: auto; color: var(--text-primary); font-family: var(--font-mono); }
        .pg-preview mark { background: var(--accent-soft); color: var(--accent); font-weight: 700; padding: 0 2px; border-radius: 2px; }
        .pg-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        .pg-inputs { display: grid; gap: 10px; margin-bottom: 14px; }
        .pg-inputs > div { background: var(--bg-input); padding: 10px; border-radius: 8px; border: 1px solid var(--border); }
        .pg-inputs label { display: block; font-size: 11px; font-weight: 700; margin-bottom: 4px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; }
        .pg-inputs input, .pg-inputs textarea { width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-base); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none; }
        .pg-inputs input:focus, .pg-inputs textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
        .pg-inputs textarea { min-height: 60px; resize: vertical; }
        .pg-edit-badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        @media (max-width: 768px) { .pg-grid { grid-template-columns: 1fr; } .pg-root { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const items = this.visibleItems();
    let html = `<div class="pg-root">
      <div class="pg-search-wrap">
        <span class="pg-search-icon">🔍</span>
        <input class="pg-search" type="search" placeholder="Cari prompt guru... mis. RPP, soal HOTS, modul ajar, feedback" value="${this._esc(this.state.q)}" id="pg-search-input">
      </div>
    `;

    if (items.length === 0) {
      html += `<div class="pg-empty">
        <div class="icon">🔎</div>
        <h3>Belum ada prompt yang cocok</h3>
        <p>Coba kata kunci lain atau lihat semua kategori.</p>
      </div>`;
    } else {
      const groups = new Map();
      items.forEach(p => {
        if (!groups.has(p.cat)) groups.set(p.cat, []);
        groups.get(p.cat).push(p);
      });
      groups.forEach((arr, cat) => {
        html += `<div class="pg-section">
          <div class="pg-sec-head">
            <h2>${this._esc(cat)}</h2>
            <span class="pg-sec-count">${arr.length} prompt</span>
            <span class="pg-sec-line"></span>
          </div>
          <div class="pg-grid">
            ${arr.map(p => this.cardHtml(p)).join('')}
          </div>
        </div>`;
      });
    }

    html += `</div>
    <div class="pg-modal-overlay" id="pg-modal-overlay">
      <div class="pg-modal">
        <button class="pg-modal-close" id="pg-modal-close">✕</button>
        <span class="pg-cat-badge" id="pg-m-cat"></span>
        <h3 id="pg-m-title"></h3>
        <p class="pg-modal-hint">Ganti tulisan dalam <b>[kurung siku]</b> dengan data Anda di kolom input di bawah. Preview update otomatis. Boleh dikosongkan.</p>
        <div id="pg-m-inputs-wrap"><div class="pg-inputs" id="pg-m-inputs"></div></div>
        <div style="margin-top:16px">
          <div class="pg-preview-label">
            <span>Preview Prompt</span>
            <small id="pg-m-status">Original</small>
          </div>
          <div class="pg-preview" id="pg-m-preview"></div>
        </div>
        <div class="pg-modal-actions">
          <button class="pg-btn pg-btn-primary" id="pg-m-copy-filled">📋 Salin Prompt (Terisi)</button>
          <button class="pg-btn pg-btn-primary" id="pg-m-copy-raw" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">Salin Original</button>
          <button class="pg-btn pg-btn-primary" id="pg-m-reset" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">↺ Reset</button>
        </div>
      </div>
    </div>`;

    container.innerHTML = html;
    this.bindCanvasEvents();
  },

  cardHtml(p) {
    const hasPh = /\[[^\]\n]+\]/.test(p.p);
    const editBadge = hasPh ? '<span class="pg-edit-badge">✏️ Editable</span>' : '';
    const preview = p.p.substring(0, 150).replace(/\n/g, ' ');
    return `<div class="pg-card" data-id="${p.id}">
      <div class="pg-card-head">
        <span class="pg-cat-badge">${this._esc(p.cat)}</span>
        ${editBadge}
      </div>
      <h3 class="pg-card-title">${this._esc(p.t)}</h3>
      <p class="pg-card-text">${this._esc(preview)}...</p>
      <div class="pg-card-actions">
        <button class="pg-btn pg-btn-primary" data-act="open">${hasPh ? '✏️ Edit & Salin' : '👁️ Lihat & Salin'}</button>
      </div>
    </div>`;
  },

  bindCanvasEvents() {
    const root = document.querySelector('.pg-root');
    if (!root) return;
    const search = document.getElementById('pg-search-input');
    if (search) {
      let deb = null;
      search.addEventListener('input', e => {
        clearTimeout(deb);
        deb = setTimeout(() => {
          this.state.q = e.target.value;
          this.renderCanvas();
          const ns = document.getElementById('pg-search-input');
          if (ns) { ns.focus(); ns.setSelectionRange(ns.value.length, ns.value.length); }
        }, 150);
      });
    }
    root.querySelectorAll('.pg-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelector('[data-act="open"]').onclick = () => this.openModal(id);
    });
    document.getElementById('pg-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('pg-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'pg-modal-overlay') this.closeModal();
    });
    document.getElementById('pg-m-copy-filled')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current._filled || this.current.p);
    });
    document.getElementById('pg-m-copy-raw')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current.p, 'Prompt original disalin!');
    });
    document.getElementById('pg-m-reset')?.addEventListener('click', () => {
      if (this.current) {
        document.querySelectorAll('#pg-m-inputs input, #pg-m-inputs textarea').forEach(inp => { inp.value = ''; });
        this.updatePreview();
        WTS.Notify.info('Input direset');
      }
    });
  },

  openModal(id) {
    const p = this.ALL.find(x => x.id === id);
    if (!p) return;
    this.current = JSON.parse(JSON.stringify(p));
    this.current._original = p.p;
    this.current._filled = p.p;

    document.getElementById('pg-m-cat').textContent = p.cat;
    document.getElementById('pg-m-title').textContent = p.t;

    // Extract placeholders
    const phs = [];
    const seen = new Set();
    (p.p.match(/\[([^\]\n]+)\]/g) || []).forEach(tok => {
      const name = tok.slice(1, -1);
      if (!seen.has(name)) { seen.add(name); phs.push(name); }
    });

    const inputsWrap = document.getElementById('pg-m-inputs-wrap');
    const inputsEl = document.getElementById('pg-m-inputs');

    if (phs.length === 0) {
      inputsWrap.style.display = 'none';
      document.querySelector('.pg-modal-hint').style.display = 'none';
    } else {
      inputsWrap.style.display = 'block';
      document.querySelector('.pg-modal-hint').style.display = 'block';
      inputsEl.innerHTML = phs.map((ph, i) => {
        const isLong = ph.length > 30 || ph.includes(',');
        const inputHtml = isLong
          ? `<textarea id="pg-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik..." autocomplete="off"></textarea>`
          : `<input id="pg-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik di sini..." autocomplete="off">`;
        return `<div><label for="pg-ph-${i}">${this._esc(ph)}</label>${inputHtml}</div>`;
      }).join('');
    }

    this.updatePreview();
    document.getElementById('pg-modal-overlay').classList.add('open');

    // Bind input events
    document.querySelectorAll('#pg-m-inputs input, #pg-m-inputs textarea').forEach(inp => {
      inp.addEventListener('input', () => this.updatePreview());
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
          e.preventDefault();
          if (this.current) this.copyText(this.current._filled || this.current.p);
        }
      });
    });

    const first = document.querySelector('#pg-m-inputs input, #pg-m-inputs textarea');
    if (first) setTimeout(() => first.focus(), 60);
  },

  updatePreview() {
    if (!this.current) return;
    let t = this.current._original;
    let filledCount = 0;
    let totalPh = 0;

    document.querySelectorAll('#pg-m-inputs input, #pg-m-inputs textarea').forEach(inp => {
      const v = inp.value.trim();
      const token = '[' + inp.dataset.ph + ']';
      totalPh++;
      if (v) {
        t = t.split(token).join(v);
        filledCount++;
      }
    });

    this.current._filled = t;

    const status = document.getElementById('pg-m-status');
    if (status) {
      if (totalPh === 0) status.textContent = 'Original (no placeholders)';
      else if (filledCount === 0) status.textContent = 'Original';
      else if (filledCount === totalPh) status.textContent = `✓ Semua terisi (${filledCount}/${totalPh})`;
      else status.textContent = `Terisi ${filledCount}/${totalPh}`;
    }

    const escaped = this._esc(t);
    const highlighted = escaped.replace(/\[([^\]\n]+)\]/g, '<mark>[$1]</mark>');
    document.getElementById('pg-m-preview').innerHTML = highlighted;
  },

  closeModal() {
    document.getElementById('pg-modal-overlay')?.classList.remove('open');
    this.current = null;
  },

  copyText(text) {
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
        WTS.Notify.success('Prompt disalin!');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success('Prompt disalin!')).catch(fallback);
    } else { fallback(); }
  },

  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
    this.closeModal();
    WTS.State.setToolState('prompt-guru', { cat: this.state.cat, q: this.state.q });
  },
};

console.log('Prompt Guru loaded -', WTS.Tools.PromptGuru.DATA.length, 'prompts');
