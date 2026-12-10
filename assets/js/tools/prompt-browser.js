/* ============================================
   PROMPT STUDIO - Unified Prompt Browser
   Semua kategori prompt dalam 1 pattern
   Modal edit interaktif untuk [placeholder]
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.PromptBrowser = {
  // State per kategori
  states: {},

  init(category) {
    if (!this.states[category]) {
      this.states[category] = { cat: 'all', q: '' };
    }
  },

  mount(category) {
    this.init(category);
    this.currentCategory = category;
    this.renderSidebar(category);
    this.renderCanvas(category);
  },

  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
    this.closeModal();
  },

  captureState(category) {
    return JSON.parse(JSON.stringify(this.states[category] || {}));
  },

  restoreState(category, s) {
    if (s) {
      this.states[category] = s;
      if (this.currentCategory === category) {
        this.renderSidebar(category);
        this.renderCanvas(category);
      }
    }
  },

  reset(category) {
    this.states[category] = { cat: 'all', q: '' };
    this.renderSidebar(category);
    this.renderCanvas(category);
  },

  showExport() {
    WTS.Notify.info('Gunakan tombol Salin pada setiap prompt');
  },

  _esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  _phAll: /\[([^\]\n]+)\]/g,
  _phTest: /\[[^\]\n]+\]/,

  /* ============================================
     DATA - Diisi dari registry config (CACHED)
     ============================================ */
  _configCache: {},

  getCategoryConfig(category) {
    if (this._configCache[category]) return this._configCache[category];
    const configs = {
      'social': {
        title: 'Social Media Prompts',
        icon: '📱',
        description: '14 prompt generator untuk konten media sosial lintas platform.',
        source: 'Native generator dengan input interaktif',
        prompts: this._getSocialPrompts(),
      },
      'content': {
        title: 'Content Generators',
        icon: '✍️',
        description: '10 prompt untuk email, surat, pengumuman, ucapan, dan konten tulisan.',
        source: 'Native generator dengan input interaktif',
        prompts: this._getContentPrompts(),
      },
      'ai': {
        title: 'AI Prompt Studio',
        icon: '🤖',
        description: '7 kumpulan prompt untuk AI image/video/writing/code/marketing generator.',
        source: 'Bank Prompt + Social Media Prompt Studio + Native generators',
        prompts: this._getAIPrompts(),
      },
      'business': {
        title: 'Business Prompts',
        icon: '💼',
        description: '8 prompt untuk bisnis: plan, USP, pitch, sales letter, ad copy, proposal.',
        source: 'Native generator dengan input interaktif',
        prompts: this._getBusinessPrompts(),
      },
      'edu': {
        title: 'Education Prompts',
        icon: '🎓',
        description: '6 prompt untuk pendidikan: RPP, modul ajar, soal, flashcard.',
        source: 'Native generator dengan input interaktif',
        prompts: this._getEduPrompts(),
      },
      'creative': {
        title: 'Creative Prompts',
        icon: '🎨',
        description: '6 prompt kreatif: quote, cerita, puisi, jingle, sketsa, narasi.',
        source: 'Native generator dengan input interaktif',
        prompts: this._getCreativePrompts(),
      },
    };
    const cfg = configs[category];
    if (cfg) this._configCache[category] = cfg;
    return cfg;
  },

  /* ============================================
     PROMPT DATA - Social Media
     ============================================ */
  _getSocialPrompts() {
    return [
      { cat:'Caption', t:'Caption Instagram Jualan', p:`Buatkan 5 variasi caption Instagram untuk menjual [nama produk]. Target pembeli: [target pembeli, misal: ibu muda, mahasiswa, pekerja kantoran]. Setiap caption harus punya kalimat pembuka yang menarik perhatian, 2-3 manfaat utama produk, dan ajakan bertindak seperti DM atau klik link di bio. Gunakan bahasa santai yang akrab dan tutup dengan 5-10 hashtag relevan. Balas dalam Bahasa Indonesia.` },
      { cat:'Caption', t:'Caption Instagram Personal', p:`Buatkan 3 caption Instagram untuk foto [jenis foto, misal: makan siang bersama keluarga] dengan suasana [suasana yang diinginkan, misal: hangat dan sederhana]. Gunakan gaya bahasa seolah bercerita ke teman dekat, 2-4 kalimat saja, dan akhiri dengan pertanyaan ringan supaya teman-teman mau berkomentar. Sertakan 3-5 hashtag yang natural.` },
      { cat:'Caption', t:'Caption Giveaway', p:`Buatkan caption giveaway Instagram untuk hadiah [nama hadiah]. Sertakan: cara ikut (misal: follow, like, tag teman di komentar), keterangan pemenang akan dihubungi lewat DM, tanggal penentuan pemenang [tanggal], dan hashtag giveaway. Buat 2 versi: versi santai untuk audiens muda dan versi sopan untuk audiens umum. Tambahkan ajakan tag teman yang seru.` },
      { cat:'Caption', t:'Caption Kuliner', p:`Buatkan 3 caption Instagram untuk foto makanan [nama makanan/minuman] dari [nama tempat atau brand]. Versi pertama menggugah selera dengan deskripsi rasa dan tekstur, versi kedua santai jenaka, dan versi ketiga seolah merekomendasikan ke teman. Tiap caption 2-4 kalimat plus 5 hashtag kuliner yang populer.` },
      { cat:'Script', t:'Script TikTok 30 Detik', p:`Buatkan script video TikTok berdurasi 30 detik tentang [topik/produk]. Struktur: 3 detik pertama berisi hook yang bikin orang berhenti scroll, lalu masalah yang sering dialami penonton, solusi yang saya tawarkan, dan penutup yang mengajak follow atau beli. Tulis dalam format naskah siap baca lengkap dengan petunjuk ekspresi dan gerakan di dalam kurung. Balas dalam Bahasa Indonesia.` },
      { cat:'Script', t:'Script TikTok Storytelling', p:`Buat script video TikTok 45 detik bergaya cerita (storytelling) tentang [pengalaman atau cerita kamu]. Struktur: kalimat pembuka yang bikin penasaran, masalah atau konfliknya, cara saya mengatasinya, dan pelajaran atau pesan di akhir. Tulis sebagai naskah siap dibaca dengan penanda suasana atau ekspresi di dalam kurung, menggunakan bahasa seolah-ngobrol.` },
      { cat:'Script', t:'Reels Script Generator', p:`Buatkan script Reels/TikTok edukasi 60 detik tentang [topik]. Struktur: hook 3 detik, janji apa yang penonton dapatkan, 3-5 poin isi yang disampaikan cepat dan jelas, lalu penutup ajakan simpan dan bagikan. Tulis naskah siap baca dengan pembagian waktu per bagian dan saran visual sederhana di setiap bagian (misal: teks di layar, gestur tangan).` },
      { cat:'Hashtag', t:'Hashtag Generator', p:`Buatkan [jumlah hashtag, misal: 20] hashtag relevan untuk konten tentang [topik]. Campur hashtag: branded ([nama brand]), niche-specific ([industri/kategori]), lokasi ([kota/negara] jika relevan), dan hashtag populer yang masih terjangkau. Pisahkan: 5 hashtag besar (>1M), 10 hashtag menengah (100K-1M), 5 hashtag kecil (<100K) untuk strategi reach optimal.` },
      { cat:'Hashtag', t:'Hashtag Instagram per Niche', p:`Buatkan 30 hashtag Instagram untuk akun [jenis akun/niche, misal: jualan skincare rumahan]. Bagi jadi 3 kelompok: 10 hashtag niche spesifik, 10 hashtag komunitas, 10 hashtag inspirasi/trending. Untuk tiap hashtag, beri keterangan singkat kenapa dipilih dan estimasi reach-nya.` },
      { cat:'Planning', t:'Content Calendar 30 Hari', p:`Buatkan 30 ide konten untuk akun [jenis akun, misal: jualan skincare rumahan] di [platform, misal: Instagram] selama 30 hari. Bagi jadi 3 jenis: konten edukasi, konten hiburan/relatable, dan konten jualan halus. Untuk tiap ide tulis judul atau tema dan 1 kalimat gambaran singkat. Susun dalam tabel berisi: hari, jenis konten, judul, dan gambaran isinya.` },
      { cat:'Planning', t:'Kalender Posting Mingguan', p:`Buatkan jadwal posting 1 minggu (7 hari) untuk akun [jenis akun] di [platform]. Untuk tiap hari tentukan: jenis konten (edukasi/hiburan/jualan/interaksi), tema spesifik, format (foto, reels, carousel, story), dan tujuan hari itu. Seimbangkan supaya tidak terasa terlalu jualan. Sajikan dalam tabel: hari, jenis, tema, format, dan tujuan.` },
      { cat:'Planning', t:'IG Carousel Planner', p:`Buatkan rencana carousel Instagram [jumlah slide] slide tentang [topik]. Tiap slide: nomor, judul slide, isi singkat (1-2 kalimat), saran visual. Slide 1 harus hook kuat. Slide terakhir harus CTA. Pertahankan satu tema visual konsisten.` },
      { cat:'Planning', t:'Social Campaign Planner', p:`Buatkan rencana kampanye media sosial 14 hari untuk [produk/topik] di [platform yang dipilih]. Sertakan: tujuan kampanye, target audiens, tema harian (Day 1-14), jenis konten per hari, hashtag kampanye, dan KPI yang akan diukur. Format tabel.` },
      { cat:'Platform', t:'Post LinkedIn Profesional', p:`Buatkan postingan LinkedIn tentang [pengalaman/pencapaian/topik] untuk [profesi kamu]. Struktur: pembuka yang menyentuh atau menginspirasi, isi cerita atau insight nyata, dan penutup berupa pelajaran yang bisa diambil pembaca. Gunakan bahasa profesional tapi tetap manusiawi, panjang 150-250 kata, dan tambahkan pertanyaan di akhir untuk memancing diskusi.` },
      { cat:'Platform', t:'Facebook Post Generator', p:`Buatkan post Facebook tentang [topik] dengan nada [santai/profesional]. Panjang 100-200 kata. Sertakan: hook pembuka, 3 poin utama, pertanyaan interaksi di akhir, dan 5-8 hashtag relevan. Format dengan paragraf pendek dan emoji secukupnya.` },
      { cat:'Platform', t:'WhatsApp Promo', p:`Buatkan pesan broadcast WhatsApp untuk promo [produk/penawaran] kepada pelanggan lama. Aturan: maksimal 8 baris agar tidak di-scroll, kalimat pembuka personal dengan menyapa, penawaran yang jelas beserta batas waktunya, dan ajakan yang mudah seperti balas MAU. Buat 3 versi nada: akrab seperti teman, profesional to the point, dan versi dengan sedikit humor.` },
      { cat:'Platform', t:'Threads Post Generator', p:`Buatkan post Threads tentang [topik] dengan gaya conversational. Maksimal 100 kata. Buka dengan hook yang relate, lanjut dengan insight/take, tutup dengan pertanyaan untuk memancing reply. Nada: seperti ngobrol sama teman dekat.` },
      { cat:'Platform', t:'YT Description Generator', p:`Buatkan deskripsi YouTube SEO-friendly untuk video berjudul [judul video] tentang [topik]. Sertakan: paragraf pembuka dengan kata kunci utama, timestamp (0:00 Intro, dll), link relevan, 3 hashtag, dan 10-15 tag. Maksimal 300 kata.` },
      { cat:'Platform', t:'YT Thumbnail Brief', p:`Buatkan brief thumbnail YouTube untuk video [judul video]. Sertakan: teks thumbnail (max 4 kata), komposisi visual, warna teks vs background, ekspresi wajah jika ada, elemen pendukung, dan 3 alternatif konsep. Output: siap diberikan ke designer atau dipakai di Canva.` },
    ];
  },

  /* ============================================
     PROMPT DATA - Content
     ============================================ */
  _getContentPrompts() {
    return [
      { cat:'Email', t:'Email Penawaran Kerja Sama', p:`Tulis email penawaran kerja sama kepada [nama perusahaan/klien] untuk [bentuk kerja sama]. Isi: perkenalan singkat 2 kalimat, mengapa email ini relevan untuk mereka (sebutkan manfaat untuk pihak mereka, bukan untuk saya), bentuk kerja sama yang ditawarkan secara ringkas, dan ajakan bertemu atau call singkat. Panjang maksimal 200 kata, sertakan subjek email yang jelas, nada profesional yang tidak kaku.` },
      { cat:'Email', t:'Follow-up Email Sopan', p:`Saya sudah mengirim email ke [nama penerima] pada [tanggal] tentang [perihal] tapi belum ada balasan. Buatkan follow-up email yang sopan, singkat, dan tidak menyalahkan. Isinya: mengingatkan konteks email sebelumnya, mengulang poin utama dalam 1-2 kalimat, menawarkan fleksibilitas waktu, dan memudahkan mereka membalas. Beri 2 versi: versi pertama yang santai dan versi kedua yang lebih tegas namun tetap hormat.` },
      { cat:'Email', t:'Email Terima Kasih', p:`Tulis email ucapan terima kasih kepada [nama penerima] karena [alasan, misal: membantu proyek, jadi narasumber, kerja sama yang menyenangkan]. Isi 3-4 kalimat: sebutkan konkret apa yang mereka bantu dan dampaknya, ungkapkan apresiasi yang tulus, dan tutup dengan harapan menjaga hubungan baik ke depan. Nada hangat dan personal, bukan template kaku. Sertakan pilihan subjek email yang hangat.` },
      { cat:'Email', t:'Email Permohonan Izin/Cuti', p:`Tulis email permohonan izin tidak masuk kerja pada [tanggal] karena [alasan]. Isi: permohonan maaf atas pemberitahuan mendadak bila mendadak, jangka waktu ketidakhadiran yang jelas, rencana serah terima tugas ke [nama rekan] supaya pekerjaan tetap jalan, dan kesediaan dihubungi untuk hal mendesak. Nada profesional dan bertanggung jawab. Beri juga versi singkat untuk chat WhatsApp ke atasan.` },
      { cat:'Email', t:'Email Komplain', p:`Tulis email komplain tentang [masalah yang dialami] kepada [nama perusahaan]. Isi: kronologi singkat dan jelas, nomor pesanan atau bukti [isi detail], dampak yang saya alami, solusi yang saya harapkan (sebutkan pilihan solusi yang wajar), dan batas waktu respons yang masuk akal. Nada tegas, tenang, dan berdasarkan fakta tanpa nada marah berlebihan.` },
      { cat:'Surat', t:'Surat Resmi Generator', p:`Buatkan surat resmi dengan format: KOP SURAT [NAMA ORGANISASI], Nomor: [nomor], Lampiran: [sebutkan], Perihal: [perihal]. Kepada Yth. [penerima] di [alamat]. Isi surat: [detail konten]. Ditutup dengan hormat kami, [nama], [jabatan]. Format standar surat resmi Indonesia.` },
      { cat:'Surat', t:'Pengumuman Generator', p:`Buatkan pengumuman resmi tentang [judul/topik pengumuman]. Struktur: judul besar "PENGUMUMUMAN", isi: [detail pengumuman], rincian (tanggal, waktu, tempat, peserta), hal yang perlu diperhatikan, kontak untuk pertanyaan. Ditandatangani [nama], [jabatan], [instansi].` },
      { cat:'Konten', t:'Pengumuman Event', p:`Buatkan pengumuman untuk event [nama event] yang akan diadakan pada [tanggal] di [tempat]. Sertakan: deskripsi event, target peserta, agenda singkat, biaya pendaftaran [biaya], cara daftar, deadline [deadline]. Format: menarik, jelas, dan actionable.` },
      { cat:'Konten', t:'Ucapan Generator', p:`Buatkan 3 versi ucapan untuk [momen: ulang tahun/pernikahan/kelahiran/wisuda/hari raya] untuk [nama penerima]. Versi 1: hangat emosional. Versi 2: ringan jenaka. Versi 3: formal sopan. Tiap versi 3-5 kalimat, personal, dan tidak klise.` },
      { cat:'Konten', t:'Text to HTML', p:`Konversi teks berikut menjadi HTML semantik. Teks: [tempel teks]. Pertahankan paragraf, heading (#, ##, ###), bold (**text**), italic (*text*), list (- item), link ([text](url)). Output: HTML siap pakai dengan struktur <body> rapi.` },
      { cat:'Konten', t:'Markdown Editor', p:`Buatkan template markdown untuk [jenis dokumen: artikel/laporan/catatan]. Struktur: # Judul Utama, ## Subjudul, paragraf, **bold**, *italic*, - list, [link](url), \`inline code\`, \`\`\`code block\`\`\`. Siap diisi konten.` },
      { cat:'Konten', t:'Lorem Ipsum Generator', p:`Generate [jumlah] paragraf lorem ipsum. Variasi: [paragraf/kalimat/kata]. Bahasa: [Indonesia/English/Latin]. Format: siap tempel ke dokumen.` },
      { cat:'Konten', t:'Text Formatter', p:`Format teks berikut: [tempel teks]. Opsi: trim whitespace, hapus baris kosong berlebih, kapitalisasi judul, normalisasi spasi, hitung jumlah kata/karakter. Output: teks rapi + statistik.` },
    ];
  },

  /* ============================================
     PROMPT DATA - AI Studio
     ============================================ */
  _getAIPrompts() {
    return [
      { cat:'Bank Prompt', t:'Akses Bank Prompt 303+', p:`Buka tool "Bank Prompt" untuk 303+ prompt siap pakai dalam 16 kategori: Sosial Media, Penulisan, Bisnis, Email, Belajar, Coding, Keuangan, Kuliner, Travel, Kesehatan, Gambar AI, Video, Karir, Jualan, Produktivitas, Acara. Semua bisa diisi placeholder interaktif dan disalin.` },
      { cat:'Image', t:'Image Prompt - Realistic Photo', p:`Buat gambar berkualitas tinggi tentang [subjek]. STYLE: ultra-realistic photography, 8K, sharp focus, natural lighting, professional photo. DETAIL: [detail tambahan: warna, mood, elemen]. COMPOSITION: Rule of thirds, balanced. NEGATIVE PROMPT: blurry, low quality, distorted, watermark, text. ASPECT RATIO: [1:1/16:9/9:16/4:5]. Paste ke: Midjourney, DALL-E 3, Stable Diffusion, Bing Image Creator.` },
      { cat:'Image', t:'Image Prompt - Cinematic', p:`Buat gambar cinematic tentang [subjek]. STYLE: cinematic shot, dramatic lighting, film grain, shallow depth of field, color graded teal-orange. MOOD: [dramatic/moody/epic]. CAMERA: [close-up/wide/medium]. NEGATIVE: blurry, low quality, watermark, text. RATIO: [16:9/9:16].` },
      { cat:'Image', t:'Image Prompt - Luxury/Product', p:`Buat foto produk premium [nama produk]. STYLE: luxury aesthetic, gold accents, elegant, premium, high-end product photography. BACKGROUND: [black marble/clean white/gradient]. LIGHTING: dramatic spotlight. NEGATIVE: cheap lighting, blur, watermark, text. RATIO: 4:5 atau 1:1.` },
      { cat:'Image', t:'Image Prompt - Illustration', p:`Buat ilustrasi [jenis: flat/3D/watercolor/anime] tentang [subjek]. Gaya: [detail style]. Warna: [palet warna]. NEGATIVE: realistic photo, blur, watermark, text. RATIO: [1:1/4:5]. Cocok untuk: [artikel/poster/presentasi].` },
      { cat:'Video', t:'Video Prompt - Cinematic 30s', p:`Buat video cinematic 30 detik tentang [subjek]. STYLE: [cinematic/documentary/energetic/calm]. SHOT LIST: 0-3s establishing, 3-15s detail, 15-25s climax, 25-30s CTA. CAMERA: smooth gimbal, 24fps. LIGHTING: [golden hour/natural/studio]. AUDIO: ambient + music bed. RATIO: 16:9 atau 9:16. Paste ke: Sora, Runway, Pika Labs.` },
      { cat:'Video', t:'Video Prompt - Product Demo', p:`Buat video demo produk [nama produk] 15-20 detik. STRUKTUR: hook 3s, problem 5s, solution+demo 7s, CTA 3s. STYLE: clean commercial, premium lighting. FEATURE: [fitur utama yang ditampilkan]. RATIO: 9:16 untuk Reels/TikTok.` },
      { cat:'Writing', t:'Writing Prompt - Artikel SEO', p:`Tulis artikel blog SEO-friendly tentang [topik]. Kata kunci utama: [keyword]. Panjang: [jumlah] kata. STRUKTUR: H1 dengan keyword, pembuka hook, 3-5 H2 subjudul, kesimpulan + CTA. TONE: [formal/casual/academic]. AUDIENCE: [target pembaca]. Hindari: klise, jargon tanpa penjelasan.` },
      { cat:'Writing', t:'Writing Prompt - Cerita Pendek', p:`Tulis cerita pendek [jumlah] kata dengan premis: [premis]. KARAKTER: [deskripsi tokoh utama]. SETTING: [tempat/waktu]. MOOD: [hangat/sedih/ceria/misterius]. STRUKTUR: pembuka 20%, pemicu 10%, perkembangan 40%, klimaks 15%, resolusi 15. Dialog natural, deskripsi sensorik.` },
      { cat:'Code', t:'Code Prompt - Fungsi/Script', p:`Tulis kode [bahasa pemrograman] untuk: [deskripsi fungsi]. SYARAT: input [jenis], output [jenis]. STYLE: [clean/optimized/beginner-friendly]. INCLUDE: komentar [Bahasa Indonesia/English], error handling, input validation, usage example. HINDARI: hardcoded values, security vulnerabilities.` },
      { cat:'Code', t:'Code Prompt - Debug/Error', p:`Kode saya error. Pesan error: [tempel error]. Kode: [tempel kode]. Bahasa: [sebutkan]. Berikan: penjelasan arti error, penyebab umum, cara perbaiki (tandai bagian yang berubah), cara verifikasi error hilang, tips mencegah serupa.` },
      { cat:'Marketing', t:'Marketing Prompt - Ad Copy', p:`Buat ad copy untuk [produk] di [platform: Facebook/Instagram/Google]. TARGET: [audiens]. PENAWARAN: [diskon/bonus/gratis]. Buat 3 set: Set 1 EMOSIONAL (awareness), Set 2 FUNCTIONAL (consideration), Set 3 URGENCY (conversion). Tiap set: 3 headline, primary text, CTA.` },
      { cat:'Marketing', t:'Marketing Prompt - Sales Letter', p:`Tulis sales letter untuk [produk] yang memecahkan [masalah pelanggan]. STRUKTUR: judul janji besar, cerita pembuka, penggalian masalah, perkenalan solusi, 5 manfaat, bukti+garansi, penawaran+bonus, urgensi etis, CTA. TARGET: [audiens]. Harga: [harga]. Garansi: [jangka waktu].` },
    ];
  },

  /* ============================================
     PROMPT DATA - Business
     ============================================ */
  _getBusinessPrompts() {
    return [
      { cat:'Planning', t:'Business Plan Generator', p:`Buatkan business plan 1 halaman untuk [nama bisnis/produk]. PRODUK: [deskripsi singkat]. TARGET PASAR: [target]. KEUNGGULAN: [USP]. Sertakan: Ringkasan Ide, Masalah & Solusi, Target Pasar, Model Penghasilan (harga [Rp X]), Strategi Pemasaran 3 kanal, Perkiraan Biaya Bulanan, Target 6 Bulan, Risiko & Mitigasi.` },
      { cat:'Strategy', t:'USP Generator', p:`Bantu rumuskan USP untuk [produk/bisnis]. Produk: [deskripsi]. Keunggulan: [sebutkan]. Target: [audiens]. Pesaing: [sebutkan jika ada]. Buat 5 rumusan USP dalam 1-2 kalimat yang langsung menjawab: kenapa pelanggan harus memilih saya. Test: bisa diucapkan 10 detik? Spesifik? Sulit ditiru?` },
      { cat:'Strategy', t:'Elevator Pitch 30 Detik', p:`Buatkan elevator pitch 30 detik untuk [bisnis/produk]. Deskripsi: [deskripsi singkat]. Keunggulan: [USP]. Buat 3 versi: V1 FORMAL (untuk investor), V2 SANTAI (networking), V3 CHAT (WhatsApp/LinkedIn). Tiap versi: masalah, solusi, bukti, ajakan. Tips penyampaian: tempo, body language.` },
      { cat:'Copy', t:'Sales Letter', p:`Tulis sales letter untuk [produk]. Masalah pelanggan: [masalah]. Manfaat utama: [manfaat]. Harga: [harga normal] → [harga promo]. Bonus: [sebutkan]. Garansi: [jangka]. Testimoni: [contoh]. STRUKTUR: judul janji, cerita, masalah, solusi, 5 manfaat, bukti, penawaran, urgensi, CTA.` },
      { cat:'Copy', t:'Landing Page Copy', p:`Buat naskah landing page untuk [produk]. HERO: headline [janji 8 kata], subheadline [deskripsi], CTA. SECTION: Masalah (3 pain points), Solusi, 6 Manfaat, Cara Kerja 3 langkah, Testimoni 3, FAQ 5, Final CTA. Target: [audiens]. Nada: [profesional/santai].` },
      { cat:'Copy', t:'Ad Copy Generator', p:`Buat ad copy untuk [produk] di [platform]. Target: [audiens]. Penawaran: [diskon/bonus]. Buat 3 set: Set 1 EMOSIONAL (3 headline + primary text + CTA), Set 2 FUNCTIONAL, Set 3 URGENCY. Rekomendasi target audience per set.` },
      { cat:'Email', t:'Email Marketing Series', p:`Buat rangkaian 5 email marketing untuk [produk] ke calon pelanggan baru. Email 1: Sambutan + hadiah. Email 2: Masalah. Email 3: Bukti/testimoni. Email 4: Penawaran + deadline. Email 5: Last call. Tiap email: subjek, isi 100-180 kata, 1 CTA.` },
      { cat:'Proposal', t:'Proposal Bisnis', p:`Buat draft proposal kerja sama untuk [nama mitra/perusahaan]. Produk saya: [deskripsi]. Bentuk kerja sama: [reseller/sponsor/kolaborasi]. Sertakan: Latar Belakang, Bentuk Kerja Sama, Manfaat untuk Mitra, Skema Sederhana, Tentang Kami, Langkah Berikutnya. Nada: profesional, percaya diri.` },
    ];
  },

  /* ============================================
     PROMPT DATA - Education
     ============================================ */
  _getEduPrompts() {
    return [
      { cat:'RPP', t:'RPP / Rencana Mengajar', p:`Buatkan RPP Kurikulum Merdeka untuk mata pelajaran [mapel] kelas [kelas/fase], topik [topik], alokasi [X × 45 menit]. Model: [PBL/Inquiry/Direct]. Sertakan: Capaian Pembelajaran, Tujuan Pembelajaran (HOTS, format ABCD), Pemahaman Bermakna, Pertanyaan Pemantik (3), Alur Kegiatan (Pendahuluan-Inti-Penutup), Asesmen Formatif.` },
      { cat:'Modul', t:'Modul Ajar', p:`Buatkan modul ajar Kurikulum Merdeka untuk [mapel] kelas [kelas], topik [topik], durasi [X JP]. Sertakan: Identitas, Kompetensi Awal, Profil Pelajar Pancasila, Sarana, Model Pembelajaran, Tujuan Pembelajaran, Pemahaman Bermakna, Pertanyaan Pemantik, Kegiatan (Pendahuluan-Inti-Penutup), Asesmen, Pengayaan/Remedial, Refleksi.` },
      { cat:'Soal', t:'Soal Evaluasi HOTS', p:`Buatkan [jumlah] soal pilihan ganda HOTS (C4-C6) untuk [mapel] kelas [kelas], topik [topik]. Konteks: skenario nyata kehidupan siswa Indonesia. Tiap soal: 4 pilihan (A-D), 1 jawaban benar, pembahasan singkat (MENGAPA benar). Format tabel. Hindari soal hafalan.` },
      { cat:'Soal', t:'Soal Uraian Berjenjang', p:`Buatkan 6 soal uraian berjenjang untuk [topik] kelas [kelas]: 1 soal C2 (pemahaman), 1 soal C3 (aplikasi), 2 soal C4 (analisis), 1 soal C5 (evaluasi), 1 soal C6 (kreasi). Tiap soal: indikator, skor maks, kunci jawaban, rubrik 3 level (penuh/sebagian/tidak).` },
      { cat:'Materi', t:'Media Pembelajaran', p:`Buatkan media pembelajaran interaktif untuk [mapel] kelas [kelas], topik [topik]. Sertakan: konsep media (video/infografis/kuis interaktif), storyboard/langkah pembuatan, naskah singkat, saran tools (Canva/CapCut/Quizizz), cara integrasi di kelas.` },
      { cat:'Materi', t:'Flashcard Generator', p:`Buatkan [jumlah] flashcard untuk menghafal [topik] mata pelajaran [mapel]. Format: depan (pertanyaan/istilah), belakang (jawaban/definisi singkat). Berjenjang dari dasar ke lanjut. Sertakan: cara pakai spaced repetition (Box 1-5), tips hafalan.` },
    ];
  },

  /* ============================================
     PROMPT DATA - Creative
     ============================================ */
  _getCreativePrompts() {
    return [
      { cat:'Quote', t:'Quote Instagram', p:`Buatkan 3 quote inspiratif untuk Instagram tentang tema [tema]. Mood: [inspiratif/hangat/sedih/ceria]. Tiap quote 1-2 kalimat, tidak klise, menggunakan imaji konkret. Sertakan: tips design (font, background, warna), 5 hashtag.` },
      { cat:'Fiksi', t:'Cerita Pendek', p:`Tulis cerita pendek [jumlah] kata dengan premis: [premis]. Mood: [hangat/sedih/ceria/misterius]. KARAKTER: [deskripsi]. SETTING: [tempat/waktu]. STRUKTUR: pembuka 20%, pemicu 10%, perkembangan 40%, klimaks 15%, resolusi 15%. Dialog natural, deskripsi sensorik.` },
      { cat:'Puisi', t:'Puisi Generator', p:`Tulis puisi [jumlah bait] bait tentang [tema]. Mood: [hangat/sedih/ceria/inspiratif]. Gaya: [rima tradisional/puisi bebas]. Hindari klise ("bayang", "intan", "permata"). Gunakan imaji konkret dari pengalaman Indonesia. Tiap bait 4 baris.` },
      { cat:'Audio', t:'Jingle / Slogan', p:`Buatkan jingle 15 detik untuk [nama brand/produk]. Tema: [tema]. Buat 3 versi: V1 CERIA anak-anak (120 BPM), V2 SANTAI hangat (90 BPM), V3 ENERGIK muda (128 BPM). Tiap versi: lirik + saran musik. Sertakan 3 slogan alternatif 1 baris.` },
      { cat:'Humor', t:'Sketsa Komedi', p:`Buatkan naskah sketsa komedi 3-5 menit tentang situasi [situasi]. Karakter: [Karakter A: sifat], [Karakter B: sifat]. STRUKTUR: Adegan 1 (normal), Adegan 2 (pemicu), Adegan 3 (eskalasi), Adegan 4 (puncak), Adegan 5 (punchline). Format: nama karakter, dialog, aksi [dalam kurung].` },
      { cat:'Video', t:'Narasi Video', p:`Tulis narasi video sinematik 2-3 menit tentang [tema]. Mood: [inspiratif/sedih/hangat]. STRUKTUR: Segmen 1 (pembuka 20s), Segmen 2 (konteks 40s), Segmen 3 (konflik 40s), Segmen 4 (insight 40s), Segmen 5 (resolusi 40s). Tiap segmen: visual + narasi + musik. Color grading sesuai mood.` },
    ];
  },

  /* ============================================
     SIDEBAR
     ============================================ */
  renderSidebar(category) {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const config = this.getCategoryConfig(category);
    const state = this.states[category];
    if (!config) return;

    const cats = new Map();
    config.prompts.forEach(p => {
      if (!cats.has(p.cat)) cats.set(p.cat, []);
      cats.get(p.cat).push(p);
    });

    sidebar.innerHTML = `
      <div class="section-divider">${config.icon} ${config.title}</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        <strong style="color:var(--accent)">${config.prompts.length} prompt</strong> ${config.description}
      </div>

      <div class="text-stats" style="grid-template-columns:1fr 1fr;margin-top:12px">
        <div class="stat-card"><div class="label">Total Prompt</div><div class="value">${config.prompts.length}</div></div>
        <div class="stat-card"><div class="label">Sub-kategori</div><div class="value">${cats.size}</div></div>
      </div>

      <div class="section-divider">Filter Sub-kategori</div>
      <div id="pb-cat-list" style="display:flex;flex-direction:column;gap:4px;max-height:300px;overflow-y:auto">
        <div class="element-list-item ${state.cat === 'all' ? 'selected' : ''}" data-cat="all" style="cursor:pointer">
          <span class="name">📋 Semua</span>
          <span class="tool-badge">${config.prompts.length}</span>
        </div>
        ${Array.from(cats.entries()).map(([name, items]) => `
          <div class="element-list-item ${state.cat === name ? 'selected' : ''}" data-cat="${this._esc(name)}" style="cursor:pointer">
            <span class="name">${this._esc(name)}</span>
            <span class="tool-badge">${items.length}</span>
          </div>
        `).join('')}
      </div>

      <div class="section-divider">Tips</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px">• Klik kartu untuk <strong style="color:var(--accent)">Edit & Salin</strong>.</p>
        <p style="margin-bottom:6px">• Ganti tulisan dalam <strong style="color:var(--accent)">[kurung siku]</strong> di modal.</p>
        <p style="margin-bottom:6px">• Preview update real-time saat Anda mengetik.</p>
        <p style="margin-bottom:6px">• Salin prompt yang sudah diisi, atau salin versi original.</p>
        <p>• Tempel ke ChatGPT, Gemini, Claude, atau AI lainnya.</p>
      </div>
    `;

    sidebar.querySelectorAll('[data-cat]').forEach(el => {
      el.onclick = () => {
        state.cat = el.dataset.cat;
        this.renderSidebar(category);
        this.renderCanvas(category);
      };
    });
  },

  visibleItems(category) {
    const config = this.getCategoryConfig(category);
    const state = this.states[category];
    const q = state.q.trim().toLowerCase();
    let items = config.prompts;
    if (state.cat !== 'all') items = items.filter(p => p.cat === state.cat);
    if (q) items = items.filter(p => (p.t + ' ' + p.p + ' ' + p.cat).toLowerCase().includes(q));
    return items;
  },

  /* ============================================
     CANVAS
     ============================================ */
  renderCanvas(category) {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    const config = this.getCategoryConfig(category);
    const state = this.states[category];
    if (!config) return;

    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    // Inject styles once
    if (!document.getElementById('pb-styles')) {
      const style = document.createElement('style');
      style.id = 'pb-styles';
      style.textContent = `
        .pb-root { max-width: 1200px; margin: 0 auto; padding: 20px; width: 100%; }
        .pb-search-wrap { position: relative; margin-bottom: 16px; }
        .pb-search { width: 100%; padding: 12px 16px 12px 42px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--bg-input); color: var(--text-primary); font-size: 14px; outline: none; font-family: inherit; }
        .pb-search:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
        .pb-search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); opacity: 0.6; font-size: 16px; pointer-events: none; }
        .pb-section { margin-bottom: 24px; }
        .pb-sec-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .pb-sec-head h2 { font-size: 16px; font-weight: 700; }
        .pb-sec-count { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; }
        .pb-sec-line { flex: 1; height: 1px; background: var(--border); }
        .pb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
        .pb-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
        .pb-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); }
        .pb-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
        .pb-cat-badge { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
        .pb-edit-badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .pb-card-title { font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 6px; color: var(--text-primary); }
        .pb-card-text { font-size: 12px; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 10px; line-height: 1.5; flex: 1; white-space: pre-wrap; }
        .pb-card-actions { display: flex; gap: 6px; }
        .pb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pb-btn-primary { background: var(--accent); color: #fff; flex: 1; }
        .pb-btn-primary:hover { background: var(--accent-hover); }
        .pb-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .pb-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
        .pb-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .pb-empty .icon { font-size: 48px; opacity: 0.3; margin-bottom: 12px; }
        .pb-empty h3 { font-size: 16px; color: var(--text-secondary); margin-bottom: 6px; }
        .pb-empty p { font-size: 13px; }
        .pb-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; }
        .pb-modal-overlay.open { display: flex; }
        .pb-modal { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; max-width: 720px; width: 100%; max-height: 88vh; overflow-y: auto; padding: 24px; position: relative; box-shadow: var(--shadow-lg); }
        .pb-modal-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-primary); cursor: pointer; font-size: 16px; }
        .pb-modal h3 { font-size: 18px; font-weight: 700; margin: 8px 0 6px; padding-right: 40px; }
        .pb-modal-hint { font-size: 12px; color: var(--text-muted); margin-bottom: 14px; }
        .pb-modal-hint b { color: var(--accent); }
        .pb-inputs { display: grid; gap: 10px; margin-bottom: 14px; }
        .pb-inputs > div { background: var(--bg-input); padding: 10px; border-radius: 8px; border: 1px solid var(--border); }
        .pb-inputs label { display: block; font-size: 11px; font-weight: 700; margin-bottom: 4px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; }
        .pb-inputs input, .pb-inputs textarea { width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-base); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none; }
        .pb-inputs input:focus, .pb-inputs textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
        .pb-inputs textarea { min-height: 60px; resize: vertical; }
        .pb-preview-label { font-size: 11px; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-secondary); display: flex; justify-content: space-between; align-items: center; }
        .pb-preview-label small { font-weight: 400; color: var(--text-muted); text-transform: none; letter-spacing: 0; }
        .pb-preview { white-space: pre-wrap; font-size: 13px; line-height: 1.6; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 14px; max-height: 280px; overflow-y: auto; color: var(--text-primary); font-family: var(--font-mono); }
        .pb-preview mark { background: var(--accent-soft); color: var(--accent); font-weight: 700; padding: 0 2px; border-radius: 2px; }
        .pb-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        @media (max-width: 768px) { .pb-grid { grid-template-columns: 1fr; } .pb-root { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const items = this.visibleItems(category);
    let html = `<div class="pb-root">
      <div class="pb-search-wrap">
        <span class="pb-search-icon">🔍</span>
        <input class="pb-search" type="search" placeholder="Cari prompt ${config.title.toLowerCase()}..." value="${this._esc(state.q)}" id="pb-search-input">
      </div>
    `;

    if (items.length === 0) {
      html += `<div class="pb-empty">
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
        html += `<div class="pb-section">
          <div class="pb-sec-head">
            <h2>${this._esc(cat)}</h2>
            <span class="pb-sec-count">${arr.length} prompt</span>
            <span class="pb-sec-line"></span>
          </div>
          <div class="pb-grid">
            ${arr.map((p, idx) => this.cardHtml(p, idx, config.prompts)).join('')}
          </div>
        </div>`;
      });
    }

    html += `</div>
    <div class="pb-modal-overlay" id="pb-modal-overlay">
      <div class="pb-modal">
        <button class="pb-modal-close" id="pb-modal-close">✕</button>
        <span class="pb-cat-badge" id="pb-m-cat"></span>
        <h3 id="pb-m-title"></h3>
        <p class="pb-modal-hint">Ganti tulisan dalam <b>[kurung siku]</b> dengan data Anda di kolom input di bawah. Preview update otomatis. Boleh dikosongkan — placeholder akan tetap utuh.</p>
        <div id="pb-m-inputs-wrap"><div class="pb-inputs" id="pb-m-inputs"></div></div>
        <div style="margin-top:16px">
          <div class="pb-preview-label">
            <span>Preview Prompt</span>
            <small id="pb-m-status">Original</small>
          </div>
          <div class="pb-preview" id="pb-m-preview"></div>
        </div>
        <div class="pb-modal-actions">
          <button class="pb-btn pb-btn-primary" id="pb-m-copy-filled">📋 Salin Prompt (Terisi)</button>
          <button class="pb-btn pb-btn-ghost" id="pb-m-copy-raw">Salin Original</button>
          <button class="pb-btn pb-btn-ghost" id="pb-m-reset">↺ Reset</button>
        </div>
      </div>
    </div>`;

    container.innerHTML = html;
    this.bindCanvasEvents(category);
  },

  cardHtml(p, idx, allPrompts) {
    const hasPh = this._phTest.test(p.p);
    const editBadge = hasPh ? '<span class="pb-edit-badge">✏️ Editable</span>' : '';
    const preview = p.p.substring(0, 150).replace(/\n/g, ' ');
    const realIdx = allPrompts.indexOf(p);
    return `<div class="pb-card" data-idx="${realIdx}">
      <div class="pb-card-head">
        <span class="pb-cat-badge">${this._esc(p.cat)}</span>
        ${editBadge}
      </div>
      <h3 class="pb-card-title">${this._esc(p.t)}</h3>
      <p class="pb-card-text">${this._esc(preview)}...</p>
      <div class="pb-card-actions">
        <button class="pb-btn pb-btn-primary" data-act="open">${hasPh ? '✏️ Edit & Salin' : '👁️ Lihat & Salin'}</button>
      </div>
    </div>`;
  },

  bindCanvasEvents(category) {
    const root = document.querySelector('.pb-root');
    if (!root) return;
    const config = this.getCategoryConfig(category);

    const search = document.getElementById('pb-search-input');
    if (search) {
      let deb = null;
      search.addEventListener('input', e => {
        clearTimeout(deb);
        deb = setTimeout(() => {
          this.states[category].q = e.target.value;
          this.renderCanvas(category);
          const ns = document.getElementById('pb-search-input');
          if (ns) { ns.focus(); ns.setSelectionRange(ns.value.length, ns.value.length); }
        }, 150);
      });
    }

    root.querySelectorAll('.pb-card').forEach(card => {
      const idx = parseInt(card.dataset.idx);
      card.querySelector('[data-act="open"]').onclick = () => {
        const p = config.prompts[idx];
        if (p) this.openModal(p, category);
      };
    });

    document.getElementById('pb-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('pb-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'pb-modal-overlay') this.closeModal();
    });
    document.getElementById('pb-m-copy-filled')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current._filled || this.current.p);
    });
    document.getElementById('pb-m-copy-raw')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current.p, 'Prompt original disalin!');
    });
    document.getElementById('pb-m-reset')?.addEventListener('click', () => {
      if (this.current) {
        document.querySelectorAll('#pb-m-inputs input, #pb-m-inputs textarea').forEach(inp => { inp.value = ''; });
        this.updatePreview();
        WTS.Notify.info('Input direset');
      }
    });
  },

  openModal(p, category) {
    this.current = JSON.parse(JSON.stringify(p));
    this.current._original = p.p;
    this.current._filled = p.p;
    this.current._category = category;

    document.getElementById('pb-m-cat').textContent = p.cat;
    document.getElementById('pb-m-title').textContent = p.t;

    // Extract placeholders
    const phs = [];
    const seen = new Set();
    (p.p.match(this._phAll) || []).forEach(tok => {
      const name = tok.slice(1, -1);
      if (!seen.has(name)) { seen.add(name); phs.push(name); }
    });

    const inputsWrap = document.getElementById('pb-m-inputs-wrap');
    const inputsEl = document.getElementById('pb-m-inputs');

    if (phs.length === 0) {
      inputsWrap.style.display = 'none';
      document.querySelector('.pb-modal-hint').style.display = 'none';
    } else {
      inputsWrap.style.display = 'block';
      document.querySelector('.pb-modal-hint').style.display = 'block';
      inputsEl.innerHTML = phs.map((ph, i) => {
        const isLong = ph.length > 30 || ph.includes(',');
        const inputHtml = isLong
          ? `<textarea id="pb-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik ${this._esc(ph.substring(0, 40))}..." autocomplete="off"></textarea>`
          : `<input id="pb-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik di sini..." autocomplete="off">`;
        return `<div><label for="pb-ph-${i}">${this._esc(ph)}</label>${inputHtml}</div>`;
      }).join('');
    }

    this.updatePreview();
    document.getElementById('pb-modal-overlay').classList.add('open');

    // Bind input events
    document.querySelectorAll('#pb-m-inputs input, #pb-m-inputs textarea').forEach(inp => {
      inp.addEventListener('input', () => this.updatePreview());
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
          e.preventDefault();
          if (this.current) this.copyText(this.current._filled || this.current.p);
        }
      });
    });

    const first = document.querySelector('#pb-m-inputs input, #pb-m-inputs textarea');
    if (first) setTimeout(() => first.focus(), 60);
  },

  updatePreview() {
    if (!this.current) return;
    let t = this.current._original;
    let filledCount = 0;
    let totalPh = 0;

    document.querySelectorAll('#pb-m-inputs input, #pb-m-inputs textarea').forEach(inp => {
      const v = inp.value.trim();
      const token = '[' + inp.dataset.ph + ']';
      totalPh++;
      if (v) {
        t = t.split(token).join(v);
        filledCount++;
      }
    });

    this.current._filled = t;

    // Update status
    const status = document.getElementById('pb-m-status');
    if (status) {
      if (totalPh === 0) {
        status.textContent = 'Original (no placeholders)';
      } else if (filledCount === 0) {
        status.textContent = 'Original';
      } else if (filledCount === totalPh) {
        status.textContent = `✓ Semua terisi (${filledCount}/${totalPh})`;
      } else {
        status.textContent = `Terisi ${filledCount}/${totalPh}`;
      }
    }

    // Render preview with highlighted remaining placeholders
    const escaped = this._esc(t);
    const highlighted = escaped.replace(this._phAll, '<mark>[$1]</mark>');
    document.getElementById('pb-m-preview').innerHTML = highlighted;
  },

  closeModal() {
    document.getElementById('pb-modal-overlay')?.classList.remove('open');
    this.current = null;
  },

  copyText(text, msg) {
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
        WTS.Notify.success(msg || 'Prompt disalin!');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg || 'Prompt disalin!')).catch(fallback);
    } else { fallback(); }
  },
};

console.log('PromptBrowser loaded');
