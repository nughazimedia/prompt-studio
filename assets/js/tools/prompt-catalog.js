/* ============================================
   PROMPT STUDIO - Unified Prompt Catalog
   Mengklasifikasikan SEMUA prompt dari semua tool
   menjadi 10 kategori flat baru:
   - Video
   - Gambar
   - Pendidikan
   - Sosial Media
   - Bisnis
   - Penulisan
   - Kreatif
   - Teknologi
   - Prompt Builder
   - Semua
   ============================================ */

WTS.Tools = WTS.Tools || {};
WTS.Tools.PromptCatalog = {
  // 10 kategori flat baru
  CATEGORIES: [
    { id: 'video',      icon: '🎬', name: 'Video' },
    { id: 'gambar',     icon: '🖼️', name: 'Gambar' },
    { id: 'pendidikan', icon: '🎓', name: 'Pendidikan' },
    { id: 'sosmed',     icon: '📱', name: 'Sosial Media' },
    { id: 'bisnis',     icon: '💼', name: 'Bisnis' },
    { id: 'penulisan',  icon: '✍️', name: 'Penulisan' },
    { id: 'kreatif',    icon: '🎨', name: 'Kreatif' },
    { id: 'teknologi',  icon: '💻', name: 'Teknologi' },
    { id: 'builder',    icon: '🧠', name: 'Prompt Builder' },
    { id: 'semua',      icon: '📚', name: 'Semua Prompt' },
  ],

  // Cache untuk semua prompt yang sudah diklasifikasi
  _cache: null,
  state: { cat: 'semua', q: '', favs: new Set() },
  deleted: new Set(), // prompt IDs yang dihapus user

  init() {
    this.favs = new Set(this._load('cat_favs', []));
    this.deleted = new Set(this._load('cat_deleted', []));
  },
  mount() {
    this.init();
    this.renderSidebar();
    this.renderCanvas();
  },
  unmount() {
    const c = document.querySelector('.canvas-container');
    if (c) { c.style.alignItems=''; c.style.justifyContent=''; c.style.padding=''; c.style.overflowY=''; c.style.display=''; }
    // Reset sidebar styles yang di-set oleh renderSidebar (Bug fix: aksi sidebar statis)
    const s = document.querySelector('.sidebar-content');
    if (s) { s.style.padding=''; s.style.overflow=''; }
    this.closeModal();
  },
  captureState() {
    return { cat: this.state.cat, subcat: this.state.subcat, q: this.state.q };
  },
  restoreState(s) {
    if (s) {
      this.state = Object.assign(this.state, s);
      this.renderSidebar();
      this.renderCanvas();
    }
  },
  reset() {
    this.state.cat = 'semua';
    this.state.subcat = 'all';
    this.state.q = '';
    this.renderSidebar();
    this.renderCanvas();
  },
  showExport() {
    WTS.Notify.info('Gunakan tombol Salin pada setiap prompt untuk menyalin');
  },

  _load(k, d) {
    try { const v = localStorage.getItem('wts:' + k); return v === null ? d : JSON.parse(v); }
    catch(e) { return d; }
  },
  _save(k, v) {
    try { localStorage.setItem('wts:' + k, JSON.stringify(v)); } catch(e) {}
  },

  _esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  _phAll: /\[([^\]\n]+)\]/g,
  _phTest: /\[[^\]\n]+\]/,

  // Build catalog: gabungkan SEMUA prompt dari semua tool + tambah prompt baru
  build() {
    if (this._cache) return this._cache;
    let all = [];

    // === DARI prompt-viral.js (Video & Gambar) ===
    if (WTS.Tools.PromptViral) {
      WTS.Tools.PromptViral.DATA_VIDEO.forEach(p => {
        all.push({
          cat: 'video', subcat: p.cat,
          t: p.t, p: p.p, neg: p.neg,
          hook: p.hook, niche: p.niche, level: p.level, viral: p.viral, spec: p.spec,
          source: 'Prompt Viral',
        });
      });
      WTS.Tools.PromptViral.DATA_GAMBAR.forEach(p => {
        all.push({
          cat: 'gambar', subcat: p.cat,
          t: p.t, p: p.p, neg: p.neg,
          hook: p.hook, niche: p.niche, level: p.level, viral: p.viral, spec: p.spec,
          source: 'Prompt Viral',
        });
      });
    }

    // === DARI prompt-guru.js (Pendidikan) ===
    if (WTS.Tools.PromptGuru) {
      WTS.Tools.PromptGuru.DATA.forEach(item => {
        all.push({
          cat: 'pendidikan', subcat: item.cat,
          t: item.t, p: item.p,
          source: 'Prompt Guru',
        });
      });
    }

    // === DARI prompt-browser.js (semua kategori lama → klasifikasi ulang) ===
    if (WTS.Tools.PromptBrowser) {
      // Social Media
      WTS.Tools.PromptBrowser._getSocialPrompts().forEach(p => {
        // Caption & Hashtag & Platform → sosmed; Script → video; Planning → sosmed
        const cat = p.cat === 'Script' ? 'video' : 'sosmed';
        all.push({ cat, subcat: p.cat, t: p.t, p: p.p, source: 'Social Media Prompts' });
      });
      // Content
      WTS.Tools.PromptBrowser._getContentPrompts().forEach(p => {
        all.push({ cat: 'penulisan', subcat: p.cat, t: p.t, p: p.p, source: 'Content Generators' });
      });
      // AI Studio (Image → gambar; Video → video; Writing → penulisan; Code → teknologi; Marketing → bisnis)
      WTS.Tools.PromptBrowser._getAIPrompts().forEach(p => {
        let cat = 'semua';
        if (p.cat === 'Image') cat = 'gambar';
        else if (p.cat === 'Video') cat = 'video';
        else if (p.cat === 'Writing') cat = 'penulisan';
        else if (p.cat === 'Code') cat = 'teknologi';
        else if (p.cat === 'Marketing') cat = 'bisnis';
        else cat = 'kreatif';
        all.push({ cat, subcat: p.cat, t: p.t, p: p.p, source: 'AI Prompt Studio' });
      });
      // Business
      WTS.Tools.PromptBrowser._getBusinessPrompts().forEach(p => {
        all.push({ cat: 'bisnis', subcat: p.cat, t: p.t, p: p.p, source: 'Business Prompts' });
      });
      // Education
      WTS.Tools.PromptBrowser._getEduPrompts().forEach(p => {
        all.push({ cat: 'pendidikan', subcat: p.cat, t: p.t, p: p.p, source: 'Education Prompts' });
      });
      // Creative
      WTS.Tools.PromptBrowser._getCreativePrompts().forEach(p => {
        let cat = 'kreatif';
        if (p.cat === 'Video') cat = 'video';
        all.push({ cat, subcat: p.cat, t: p.t, p: p.p, source: 'Creative Prompts' });
      });
    }

    // === DARI bank-prompt.js (16 kategori → klasifikasi ulang) ===
    if (WTS.Tools.BankPrompt) {
      const catMap = {
        'sosmed': 'sosmed', 'tulis': 'penulisan', 'bisnis': 'bisnis', 'email': 'penulisan',
        'belajar': 'pendidikan', 'kode': 'teknologi', 'duit': 'bisnis', 'masak': 'kreatif',
        'jalan': 'kreatif', 'sehat': 'kreatif', 'gambar': 'gambar', 'video': 'video',
        'karir': 'bisnis', 'jualan': 'bisnis', 'rutin': 'kreatif', 'acara': 'kreatif',
      };
      WTS.Tools.BankPrompt.DATA.forEach(c => {
        const targetCat = catMap[c.id] || 'semua';
        c.prompts.forEach(p => {
          all.push({
            cat: targetCat, subcat: c.name,
            t: p.t, p: p.p,
            source: 'Bank Prompt',
          });
        });
      });
    }

    // === PROMPT BARU (format 7-elemen structured) ===
    this._newPrompts().forEach(p => all.push(p));

    // Assign unique IDs
    all.forEach((p, i) => { p.id = 'p' + i; });

    // Filter out deleted prompts (user-deleted via delete button)
    if (this.deleted && this.deleted.size > 0) {
      all = all.filter(p => !this.deleted.has(p.id));
    }

    this._cache = all;
    return all;
  },

  // Tambahan prompt baru dalam format 7-elemen (Role/Task/Context/Constraints/Negative/Output/Delimiter)
  _newPrompts() {
    const structured = (role, task, context, constraints, negative, output, source, reference) => {
      const d = '"""';
      const parts = [
        '=== PERAN (ROLE) ===',
        role,
        '',
        '=== TUGAS UTAMA (TASK) ===',
        task,
        '',
        '=== KONTEKS & TARGET AUDIENS ===',
        context,
        '',
        '=== BATASAN & STANDAR BAHASA ===',
        constraints,
        '',
        '=== NEGATIVE PROMPT (hindari) ===',
        negative,
        '',
        '=== FORMAT KELUARAN (OUTPUT) ===',
        output,
      ];
      if (source && source.trim()) {
        parts.push('', '=== PEMBATAS & CONTOH (DELIMITER & REFERENCE) ===');
        parts.push('Gunakan ' + d + ' untuk memisahkan teks sumber dari instruksi:');
        parts.push(d);
        parts.push(source);
        parts.push(d);
        if (reference && reference.trim()) {
          parts.push('', 'Contoh gaya penulisan referensi:');
          parts.push(d);
          parts.push(reference);
          parts.push(d);
        }
      }
      return parts.join('\n');
    };

    const promptList = [];

    // ====== VIDEO (20 prompt baru) ======
    const vidPrompts = [
      { subcat:'Tutorial', t:'Tutorial Masak 60 Detik', role:'Sutradara video kuliner viral di TikTok/Reels', task:'Buat naskah + prompt AI video untuk resep [nama resep] 60 detik', context:'Content creator kuliner Indonesia, audiens 18-35, mobile-first', constraints:'Bahasa Indonesia, durasi 60 detik, 6-8 scene, musik upbeat', negative:'Klise, jump cut kasar, teks terlalu banyak, durasi melebihi 60s', output:'Naskah scene-by-scene + prompt AI video (Sora/Runway) per scene' },
      { subcat:'Tutorial', t:'Tutorial Skincare 45 Detik', role:'Beauty content creator berpengalaman', task:'Buat naskah tutorial skincare [jenis skincare] 45 detik', context:'Audiens wanita 20-40 thn, familiar dengan skincare routine', constraints:'Bahasa Indonesia, 5 scene, fokus edukasi, bukan hard selling', negative:'Bahas medis, klaim berlebihan, suara robot, monotone', output:'Naskah siap baca + saran visual + caption + 10 hashtag' },
      { subcat:'Tutorial', t:'Video Belajar Bahasa 30 Detik', role:'Language teacher yang menyenangkan', task:'Buat video edukasi [bahasa] 30 detik mengajarkan [frasa/konsep]', context:'Pemula bahasa, butuh motivasi, audiens Indonesia', constraints:'Bahasa Indonesia + bahasa target, 3 scene, repetition 1x', negative:'Aksen dibuat-buat, terlalu akademis, jargon linguistik', output:'Naskah bilingual + saran visual + kuis singkat di caption' },
      { subcat:'Storytelling', t:'Storytelling Brand 90 Detik', role:'Brand storyteller dengan kepekaan emosional', task:'Buat video storytelling brand [nama brand] 90 detik', context:'Brand lokal fase growth, audiens loyal + calon customer', constraints:'Bahasa Indonesia, 4 babak (origin-conflict-resolution-vision), musik cinematic', negative:'Hard selling, klise "kisah sukses", dramatis berlebihan, text-heavy', output:'Naskah lengkap + storyboard + mood board musik' },
      { subcat:'Storytelling', t:'Behind The Scene Produksi', role:'Content strategist UMKM Indonesia', task:'Buat naskah BTS produksi [produk] 60 detik yang menunjukkan proses', context:'UMKM ingin build trust, audiens skeptis dengan kualitas', constraints:'Bahasa Indonesia, 5 scene, fokus proses manual, no filter berlebihan', negative:'Setinggan dipaksakan, akting kaku, lighting jelek, over-edit', output:'Naskah + shot list + caption dengan CTA "DM untuk pesan"' },
      { subcat:'Product Demo', t:'Demo Produk Tech 30 Detik', role:'Tech reviewer dengan gaya conversational', task:'Buat video demo [nama produk tech] 30 detik fokus 1 fitur unggulan', context:'Audience gadget lover, attention rendah, butuh proof', constraints:'Bahasa Indonesia, 4 scene, 1 fitur fokus, b-roll detail', negative:'Spec dump, jargon teknis tanpa penjelasan, lighting studio overdone', output:'Naskah + shot list + caption dengan hashtag tech Indonesia' },
      { subcat:'Product Demo', t:'Demo App Mobile 45 Detik', role:'App demo creator dengan UX sensitivity', task:'Buat video demo [nama app] 45 detik menunjukkan user flow utama', context:'Audiens calon user, butuh lihat app in action, mobile-first', constraints:'Bahasa Indonesia, 6 scene, screen recording + face cam, highlight 3 fitur', negative:'Klik terlalu cepat, blur sensitive info, voice over robot, monotone', output:'Naskah + screen recording guide + caption CTA download' },
      { subcat:'UGC', t:'UGC Review Produk 60 Detik', role:'UGC creator gaya authentic', task:'Buat naskah review [produk] 60 detik gaya UGC (authentic, tidak terlalu polished)', context:'Target affiliate marketing, audiens Gen Z yang skeptis dengan iklan', constraints:'Bahasa santai Indonesia, 5 scene, no script kaku, b-roll alami', negative:'Over-acting, setinggan terlalu rapi, hard sell, suara iklan', output:'Naskah flexible + saran shot + caption honest review' },
      { subcat:'Viral Hook', t:'Video Hook 3 Detik Scroll-Stop', role:'Viral content strategist TikTok/Reels', task:'Buat 5 variasi hook 3 detik untuk topik [topik]', context:'Audience scroll-addict, butuh shock/curiosity/intrigue di 3 detik pertama', constraints:'Bahasa Indonesia, 5 hook berbeda approach (shock/curiosity/controversy/relatable/contrarian)', negative:'Klise "halo gaes", clickbait menipu, hook tidak relevan dengan konten', output:'5 hook dengan visual saran + tone pengucapan' },
      { subcat:'Viral Hook', t:'Video Trending Sound 15 Detik', role:'TikTok trend specialist', task:'Buat konsep video 15 detik memanfaatkan trending sound [sound name]', context:'Audience TikTok Indonesia, want to ride wave trending', constraints:'Bahasa Indonesia, 3 scene, sync sound, konten sesuai niche [niche]', negative:'Forced trend, sound tidak match konten, durasi lebih 15s', output:'Konsep visual + caption + hashtag trending' },
      { subcat:'Edukasi', t:'Video Edukasi Sejarah 60 Detik', role:'Sejarawan populer dengan gaya storytelling', task:'Buat video edukasi sejarah [peristiwa] 60 detik', context:'Audiens muda Indonesia, butuh sejarah engaging bukan hafalan', constraints:'Bahasa Indonesia, 4 scene, akurat, balance fakta & cerita', negative:'Bias politik, dramatisasi berlebihan, sumber tidak jelas, klise nasionalis', output:'Naskah + saran visual + referensi sumber di caption' },
      { subcat:'Edukasi', t:'Video Sains Anak 45 Detik', role:'Science communicator untuk anak', task:'Buat video sains [konsep] 45 detik untuk anak [usia]', context:'Anak SD-SMP Indonesia, butuh visual menarik & bahasa simpel', constraints:'Bahasa Indonesia simpel, 4 scene, analogi sehari-hari, eksperimen visual', negative:'Jargon ilmiah, animasi membosankan, tone menggurui, durasi lebih 45s', output:'Naskah + saran eksperimen + caption untuk orang tua' },
      { subcat:'Travel', t:'Travel Vlog 90 Detik City Tour', role:'Travel vlogger dengan kepekaan lokal', task:'Buat naskah vlog [kota] 90 detik city tour', context:'Audience traveler Indonesia, want authentic experience, bukan promosi', constraints:'Bahasa Indonesia, 6 scene, fokus 3 spot, include local tips', negative:'Promosi berlebihan, drone shot berlebihan, voice over robot, klise "hidden gem"', output:'Naskah + shot list + caption + hashtag travel Indonesia' },
      { subcat:'Travel', t:'Food Travel 60 Detik Street Food', role:'Food travel creator dengan authentic taste', task:'Buat video street food [kota] 60 detik featuring [3 vendor]', context:'Foodie audience, want real local experience, anti-mainstream', constraints:'Bahasa Indonesia, 5 scene, fokus texture/sound/reaction, no over-editing', negative:'Mukbang berlebihan, filter warna tidak natural, voice acting, klise', output:'Naskah + shot guide + caption dengan lokasi GPS' },
      { subcat:'Fitness', t:'Workout Demo 45 Detik Form Check', role:'Personal trainer certified dengan attention to form', task:'Buat video demo [nama exercise] 45 detik fokus form yang benar', context:'Pemula fitness, butuh perhatian ke form untuk hindari cedera', constraints:'Bahasa Indonesia, 4 scene (intro-form-mistake-tip), 1 exercise fokus', negative:'Hard selling supplement, form salah, jargon gym berlebihan, music keras', output:'Naskah + cue verbal + caption dengan repetition & set recommendation' },
      { subcat:'Fitness', t:'Stretching Routine 90 Detik', role:'Yoga/pilates instructor dengan vibe calming', task:'Buat video stretching 90 detik untuk [target: pekerja kantoran/lansia/atlet]', context:'Audiens dengan postur kaku, butuh routine singat harian', constraints:'Bahasa Indonesia, 5 pose, 15s per pose, instruksikan napas, musik ambient', negative:'Pose advanced tanpa modifikasi, tempo cepat, jargon anatomi, voice robot', output:'Naskah urutan pose + caption dengan tips harian' },
      { subcat:'Animasi', t:'Animasi 2D Explainer 30 Detik', role:'Animator 2D dengan style modern', task:'Buat prompt AI animation 2D untuk explain [konsep] 30 detik', context:'Audiens umum, butuh visual penjelasan, tidak suka baca panjang', constraints:'Style flat illustration, 4 scene, color palette [palette], 24fps', negative:'3D realistic, text-heavy, character design creepy, motion jittery', output:'Prompt per scene + saran style reference + color palette' },
      { subcat:'Animasi', t:'Stop Motion 15 Detik Produk', role:'Stop motion animator dengan kreativitas tinggi', task:'Buat konsep stop motion [produk] 15 detik yang Instagrammable', context:'Brand produk konsumsi, want unique visual untuk Instagram Reels', constraints:'15 detik, 8-12 frame per second, props sehari-hari, no CGI', negative:'Motion blur, lighting inconsistent, props berantakan, durasi lebih 15s', output:'Storyboard + shot list + props needed' },
      { subcat:'Motivasi', t:'Video Motivasi 30 Detik Quotes', role:'Content creator motivasi dengan voice tenang', task:'Buat video motivasi 30 detik dengan quote [tema] untuk Reels', context:'Audience butuh boost motivasi pagi/malam, scroll scroll reels', constraints:'Bahasa Indonesia, 1 quote, background visual cinematic, voice over kalma', negative:'Toxic positivity, klise "kamu bisa", suara keras, music dramatis berlebihan', output:'Naskah voice over + saran visual + caption dengan hashtag motivasi' },
      { subcat:'Motivasi', t:'Refleksi Diri 60 Detik Journaling', role:'Mindfulness coach dengan approach gentle', task:'Buat video refleksi diri 60 detik dengan 3 pertanyaan journaling [tema]', context:'Audiens young adult butuh self-reflection, stress dengan daily life', constraints:'Bahasa Indonesia, 3 pertanyaan, 20s per question, ambient music, visual calming', negative:'Menggurui, terlalu spiritual, voice over robot, music terlalu sedih', output:'Naskah + visual guide + caption dengan template journaling' },
    ];
    vidPrompts.forEach(p => {
      promptList.push({
        cat: 'video', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== GAMBAR (20 prompt baru) ======
    const gamPrompts = [
      { subcat:'Potret', t:'Potret Profesional LinkedIn', role:'Fotografer potret profesional dengan sense modern', task:'Buat prompt AI image untuk potret profesional [subjek] LinkedIn', context:'Profesional muda butuh foto profile LinkedIn berkualitas', constraints:'Style: corporate modern, soft lighting, neutral background, business casual, headshot 4:5', negative:'Casual outfit, busy background, harsh shadow, oversaturated, fake plastic skin', output:'Prompt Midjourney/DALL-E + saran wardrobe + 3 variasi background' },
      { subcat:'Potret', t:'Potret Keluarga Outdoor', role:'Family photographer dengan vibe natural', task:'Buat prompt AI potret keluarga [anggota keluarga] outdoor [lokasi]', context:'Keluarga muda Indonesia, ingin foto natural bukan stiff studio', constraints:'Style: candid natural, golden hour, outdoor [taman/pantai/sawah], outfits color-coordinated', negative:'Pose stiff studio, formal berlebihan, harsh flash, oversaturated, fake smile', output:'Prompt AI + 3 konsep pose + saran wardrobe' },
      { subcat:'Produk', t:'Produk Skincare Hero Shot', role:'Product photographer beauty premium', task:'Buat prompt AI hero shot [nama produk skincare] dengan vibe [mood]', context:'Brand skincare lokal fase growth, want premium look tanpa studio mahal', constraints:'Style: minimal aesthetic, soft natural light, white/cream background, focus texture, 4:5 ratio', negative:'Busy background, harsh reflection, cheap plastic look, watermark, text overlay', output:'Prompt + 3 angle alternatif + saran props minimalis' },
      { subcat:'Produk', t:'Produk Fashion Flat Lay', role:'Fashion stylist dengan eye for detail', task:'Buat prompt AI flat lay [outfit/produk fashion] dengan style [estetika]', context:'Brand fashion lokal, want flat lay Instagrammable untuk feed', constraints:'Style: flat lay aerial, neutral background, props complementary, color harmony, 1:1 ratio', negative:'Wrinkle fabric, props clutter, color clash, harsh shadow, oversaturated', output:'Prompt + saran props + color palette' },
      { subcat:'Produk', t:'Produk Makanan Top Shot', role:'Food photographer dengan sense appetizing', task:'Buat prompt AI top shot [nama makanan] dengan plating [style]', context:'Resto/UMKM kuliner, want foto menu yang bikin laper', constraints:'Style: top shot 90°, natural light, rustic wood/ceramic plate, garnish fresh, 4:5 ratio', negative:'Steam berlebihan, plastic looking food, busy props, harsh light, watermark', output:'Prompt + saran plating + garnish ideas' },
      { subcat:'Desain', t:'Poster Event Musik', role:'Graphic designer dengan style experimental', task:'Buat prompt AI poster event musik [genre] dengan vibe [mood]', context:'Event organizer musik indie, want poster striking untuk Instagram', constraints:'Style: [brutalist/y2k/minimal/collage], typography bold, color [palette], 4:5 ratio', negative:'Generic stock, clipart, 3D render cheap, watermark, low contrast', output:'Prompt + typography suggestion + 3 color palette alternatif' },
      { subcat:'Desain', t:'Cover Album Musik', role:'Album cover designer dengan aesthetic music-scene', task:'Buat prompt AI cover album [judul] genre [genre] mood [mood]', context:'Musisi indie Indonesia, want cover untuk Spotify/Apple Music', constraints:'Style: [minimal/dreamy/lo-fi/retro], 1:1 ratio, no text (text akan ditambah manual)', negative:'Stock photo generic, 3D render cheap, clipart, watermark, text auto', output:'Prompt + 3 konsep visual + saran typography' },
      { subcat:'Desain', t:'Pattern Textile Batik Modern', role:'Textile designer dengan sense heritage', task:'Buat prompt AI pattern batik modern [theme] untuk [produk textile]', context:'Brand fashion heritage, want pattern batik tapi modern untuk Gen Z', constraints:'Style: batik pattern modernized, color [palette], seamless pattern, 1:1 ratio', negative:'Batik tradisional kaku, pattern tidak seamless, color clash, watermark', output:'Prompt + saran color palette + aplikasi (scarf/tshirt/totebag)' },
      { subcat:'Ilustrasi', t:'Ilustrasi Karakter Mascot Brand', role:'Character designer dengan style approachable', task:'Buat prompt AI mascot karakter [nama brand] dengan personality [trait]', context:'Brand butuh mascot friendly untuk konten medsos, mascot akan digunakan ricmoccurring', constraints:'Style: 2D vector modern, color [palette], simple shape, expressive face, 1:1 ratio', negative:'3D render, creepy mascot, complex shading, watermark, text overlay', output:'Prompt + 3 pose ekspresi + saran color palette' },
      { subcat:'Ilustrasi', t:'Ilustrasi Buku Anak', role:'Children book illustrator dengan warmth', task:'Buat prompt AI ilustrasi buku anak [scene] style [watercolor/cut-paper/digital]', context:'Penulis buku anak Indonesia, want ilustrasi untuk self-publish', constraints:'Style: [watercolor/cut-paper/digital soft], warm palette, child-friendly, 4:3 ratio', negative:'Scary style, dark palette, 3D render, photorealistic, watermark', output:'Prompt + saran color palette + 3 scene alternatif' },
      { subcat:'Ilustrasi', t:'Infografis Edukasi', role:'Infographic designer dengan clarity', task:'Buat prompt AI infografis [topik] dengan 3-5 data point', context:'Educontent creator, want infographic shareable di Instagram', constraints:'Style: flat modern, color [palette], 4:5 ratio, icons + text (text akan di-overlay manual)', negative:'3D render, realistic, busy background, low contrast, watermark', output:'Prompt base + saran layout + icon set suggestion' },
      { subcat:'Landscape', t:'Landscape Sunrise Gunung', role:'Landscape photographer dengan patience', task:'Buat prompt AI landscape sunrise [nama gunung/lokasi] dengan mood [mood]', context:'Travel/wallpaper content, want epic landscape untuk desktop/prints', constraints:'Style: ultra-realistic photo, golden hour, dramatic sky, 16:9 ratio, 8K detail', negative:'Cartoon style, oversaturated, fake HDR, watermark, low resolution', output:'Prompt Midjourney/DALL-E + saran composition rule of thirds' },
      { subcat:'Landscape', t:'Cityscape Cyberpunk Jakarta', role:'Digital artist dengan sense cyberpunk', task:'Buat prompt AI cityscape Jakarta cyberpunk 2050 dengan mood [mood]', context:'Wallpaper/concept art, want futuristic vision of Jakarta', constraints:'Style: cyberpunk concept art, neon palette, futuristic Jakarta landmarks (Monas/GBK), 16:9 ratio', negative:'Generic cyberpunk (no Jakarta element), watermark, low detail, blur', output:'Prompt + 3 mood alternatif (rainy/neon day/dystopian)' },
      { subcat:'Interior', t:'Interior Ruang Kerja Minimalis', role:'Interior designer dengan vibe cozy', task:'Buat prompt AI interior ruang kerja [style] dengan mood [mood]', context:'Freelancer/WFH, want inspiration ruang kerja minimalis', constraints:'Style: [Japandi/minimalist/Scandinavian], natural light, wood+white palette, plants, 4:5 ratio', negative:'Clutter, harsh lighting, fake 3D render, watermark, busy background', output:'Prompt + saran furniture + plant suggestions' },
      { subcat:'Interior', t:'Kafe Instagrammable Boho', role:'Interior designer cafe with Instagram sensibility', task:'Buat prompt AI interior kafe [nama/concept] dengan vibe boho', context:'Owner kafe baru, want interior yang Instagrammable untuk Gen Z', constraints:'Style: boho eclectic, rattan+wood+plants, warm lighting, vintage rug, 4:5 ratio', negative:'Modern minimalis (terlalu kaku), fluorescent light, clutter, watermark', output:'Prompt + saran props + spot foto Instagrammable' },
      { subcat:'Fashion', t:'Fashion Editorial Magazine', role:'Fashion editor photographer dengan sense avant-garde', task:'Buat prompt AI fashion editorial [tema] dengan style [style]', context:'Fashion magazine indie, want editorial striking untuk cover/spread', constraints:'Style: [avant-garde/minimal/dark editorial], high fashion, 4:5 ratio, dramatic lighting', negative:'Casual style, generic stock, watermark, low contrast, commercial boring', output:'Prompt + 3 konsep alternatif + saran styling' },
      { subcat:'Fashion', t:'Streetwear Urban Jakarta', role:'Streetwear photographer dengan eye culture', task:'Buat prompt AI streetwear [outfit concept] di lokasi urban Jakarta', context:'Streetwear brand lokal, want campaign urban authentic', constraints:'Style: street photography, candid, urban Jakarta backdrop (gang/stasiun/market), 4:5 ratio', negative:'Studio shot, over-edit, watermark, fake background, generic stock', output:'Prompt + 3 lokasi alternatif + saran styling' },
      { subcat:'Food', t:'Food Photography Moody Fine Dining', role:'Food photographer dengan sense fine dining', task:'Buat prompt AI moody food photography [nama dish] dengan style fine dining', context:'Resto fine dining, want photo untuk press kit/menu premium', constraints:'Style: moody dark, dramatic side light, dark ceramic plate, garnish microherbs, 4:5 ratio', negative:'Bright casual lighting, plastic food, generic stock, watermark, busy props', output:'Prompt + saran plating + 3 angle alternatif' },
      { subcat:'Food', t:'Food Photography Bright Cafe Breakfast', role:'Food photographer dengan vibe lifestyle', task:'Buat prompt AI bright breakfast spread [menu items] di kafe setting', context:'Cafe breakfast content, want lifestyle photo untuk Instagram feed', constraints:'Style: bright natural light, wood table, props (coffee book plant), 4:5 ratio, lifestyle candid', negative:'Moody dark, plastic food, generic stock, watermark, busy props', output:'Prompt + saran layout + props needed' },
      { subcat:'AI Art', t:'Surreal Dreamlike Concept Art', role:'Digital artist dengan sense Magritte-esque', task:'Buat prompt AI art surreal [konsep] dengan mood [mood]', context:'AI artist portfolio, want striking surreal image untuk showcase', constraints:'Style: surreal dreamlike, [magritte/dali/magical realism], 4:5 ratio, ultra detail', negative:'Generic fantasy, stock photo, watermark, low detail, cartoon style', output:'Prompt + 3 konsep alternatif + saran mood' },
    ];
    gamPrompts.forEach(p => {
      promptList.push({
        cat: 'gambar', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== PENDIDIKAN (20 prompt baru) ======
    const eduPrompts = [
      { subcat:'RPP', t:'RPP Tematik SD Kelas Rendah', role:'Guru SD berpengalaman dengan pendekatan tematik integratif', task:'Buat RPP tematik SD kelas [kelas] tema [tema] subtema [subtema] 3 JP', context:'Guru SD kelas rendah, siswa heterogen, sarana terbatas, Kurikulum Merdeka', constraints:'Bahasa Indonesia, format Kurikulum Merdeka, integrasi minimal 2 mapel, aktivitas konkret', negative:'Soal hafalan, aktivitas abstrak, jargon berlebihan, durasi tidak realistis', output:'RPP lengkap (CP, TP, pemahaman bermakna, pertanyaan pemantik, kegiatan, asesmen)' },
      { subcat:'RPP', t:'RPP Matematika Kurikulum Merdeka', role:'Guru matematika dengan pendekatan CPA (Concrete-Pictorial-Abstract)', task:'Buat RPP matematika kelas [kelas] topik [topik] dengan pendekatan CPA', context:'Siswa SD/SMP dengan berbagai kemampuan, butuh manipulasi konkret sebelum abstrak', constraints:'Bahasa Indonesia, 2 JP, alat peraga sehari-hari, 3 tahap CPA, asesmen formatif', negative:'Langsung ke simbol abstrak, jargon, contoh kontekstual asing, soal prosedural murni', output:'RPP lengkap dengan lembar aktivitas siswa dan rubrik asesmen' },
      { subcat:'Modul', t:'Modul Ajar IPA Terpadu Project', role:'Pengembang kurikulum IPA terpadu', task:'Buat modul ajar IPA terpadu [tema] kelas [kelas] berbasis proyek 4 JP', context:'Siswa SMP, want integrate 3 bidang IPA (bio/fisika/kimia) dalam 1 project', constraints:'Bahasa Indonesia, 4 JP, PjBL, produk akhir jelas, integrasi 3 bidang IPA, konteks lokal', negative:'Pemisahan bidang IPA kaku, project tidak realistis, jargon, durasi melebihi 4 JP', output:'Modul lengkap dengan project brief, rubrik, dan lembar siswa' },
      { subcat:'Modul', t:'Modul Ajar Bahasa Indonesia Berbasis Teks', task:'Buat modul ajar Bahasa Indonesia [jenis teks] kelas [kelas]', role:'Guru Bahasa Indonesia dengan pendekatan genre-based', context:'Siswa SMA, butuh produksi teks konkret (tidak teori saja)', constraints:'Bahasa Indonesia, 2 JP, genre-based approach, siklus build knowledge-model-independent', negative:'Fokus teori sastra murni, contoh teks asing, jargon linguistik, siklus dilewati', output:'Modul dengan 3 teks model + lembar analisis + tugas produksi' },
      { subcat:'Soal', t:'Soal AKM Numerasi Level 1-6', role:'Tim AKM Kemendikbud dengan expertise numerasi', task:'Buat 5 soal AKM numerasi level [1-6] topik [topik] dengan konteks Indonesia', context:'Siswa kelas 5-9, asesmen kompetensi minimum, butuh konteks nyata', constraints:'Bahasa Indonesia, 5 soal berjenjang, konteks nyata Indonesia, stimulation teks/visual', negative:'Soal hafalan, konteks asing, formula langsung, jargon, level tidak konsisten', output:'5 soal + kunci + rubrik + stimulation' },
      { subcat:'Soal', t:'Soal AKM Literasi Teks Informasi', role:'Tim AKM literasi dengan expertise text comprehension', task:'Buat 5 soal AKM literasi [teks informasi/naratif/eksposisi] level [1-6]', context:'Siswa kelas 5-9, asesmen literasi, butuh teks autentik Indonesia', constraints:'Bahasa Indonesia, 5 soal berjenjang, teks autentik 200-400 kata, level kognitif beragam', negative:'Teks pendek sehari-hari, soal hafalan, konteks asing, level tidak konsisten', output:'Teks + 5 soal + kunci + justifikasi level' },
      { subcat:'Asesmen', t:'Rubrik Holistik Esai Bahasa', role:'Asesmen expert dengan pendekatan holistik', task:'Buat rubrik holistik 4 level untuk esai [jenis] kelas [kelas]', context:'Guru butuh rubrik efisien untuk esai, tidak detail per kriteria', constraints:'Bahasa Indonesia, 4 level (1-4), deskripsi per level, fokus keseluruhan esai', negative:'Rubrik analitik, level tidak berjenjang, deskripsi ambigu, jargon', output:'Rubrik tabel 4 level + panduan pemberian skor' },
      { subcat:'Asesmen', t:'Asesmen Diri Siswa Self-Assessment', role:'Educational psychologist dengan approach student agency', task:'Buat instrumen self-assessment [kompetensi] untuk siswa kelas [kelas]', context:'Siswa butuh refleksi diri, guru ingin data perkembangan soft skill', constraints:'Bahasa Indonesia simpel, 8-10 pernyataan, skala Likert 1-4, bahasa siswa', negative:'Bahasa formal, pernyataan double-barreled, skala rumit, jargon psikologi', output:'Instrumen + panduan interpretasi + template feedback guru' },
      { subcat:'Materi', t:'Mind Map Konsep IPA', role:'Pengajar IPA dengan visual thinking approach', task:'Buat panduan mind map [topik IPA] untuk siswa kelas [kelas] menggambar sendiri', context:'Siswa visual learner, butuh mind map bukan catatan linear', constraints:'Bahasa Indonesia, 1 halaman panduan, 5-7 cabang utama, contoh visual', negative:'Mind map siap pakai (siswa harus gambar sendiri), terlalu banyak teks, cabang > 10', output:'Panduan struktur + contoh partial + tips siswa' },
      { subcat:'Materi', t:'Analogi Konsep Matematika Sulit', role:'Guru matematika dengan sense analogi sehari-hari', task:'Buat 3 analogi [konsep matematika sulit] dengan konteks Indonesia siswa kelas [kelas]', context:'Siswa stuck di konsep abstrak, butuh analogi konkret Indonesia', constraints:'Bahasa Indonesia, 3 analogi berbeda, konteks sehari-hari Indonesia (warung/transjakarta/sepeda)', negative:'Analogi asing (pizza/dollar), jargon, analogi forced, konsep dilenyapkan', output:'3 analogi + cara penyampaian + kesalahpahaman umum' },
      { subcat:'LKPD', t:'LKPD Eksperimen Sains Sederhana', role:'Science teacher dengan approach inquiry-based', task:'Buat LKPD eksperimen [konsep sains] dengan alat sehari-hari kelas [kelas]', context:'Siswa SD/SMP, sarana lab terbatas, butuh eksperimen dengan alat dapur/rumah', constraints:'Bahasa Indonesia, 1 lembar, alat sehari-hari, 3 tahap (prediksi-eksperimen-kesimpulan)', negative:'Alat lab mahal, prosedur abstrak, jargon, durasi tidak realistis', output:'LKPD siap print + panduan guru + safety note' },
      { subcat:'LKPD', t:'LKPD Diskusi Kelompok Sejarah', role:'Sejarah teacher dengan approach multiple perspectives', task:'Buat LKPD diskusi [peristiwa sejarah] dengan 3 sumber perspektif berbeda', context:'Siswa SMA, butuh critical thinking terhadap sejarah, bukan satu narasi', constraints:'Bahasa Indonesia, 1 lembar, 3 sumber berbeda, 5 pertanyaan analisis, ruang kesimpulan', negative:'Narasi tunggal, pertanyaan hafalan, sumber ambigu, jargon akademik', output:'LKPD + 3 sumber (ringkasan) + kunci jawaban' },
      { subcat:'P5', t:'Projek P5 Tema Gaya Hidup Berkelanjutan', role:'P5 facilitator dengan expertise sustainability', task:'Buat modul P5 tema Gaya Hidup Berkelanjutan fase [E/F] 4 minggu', context:'Siswa SMA, butuh projek konkret sustainability di sekolah/rumah', constraints:'Bahasa Indonesia, 4 minggu, produk akhir actionable, integrasi 3 mapel, refleksi mingguan', negative:'Projek abstrak, fokus teori, jargon environmental, durasi lebih 4 minggu', output:'Modul P5 lengkap + jadwal mingguan + rubrik projek' },
      { subcat:'P5', t:'Projek P5 Tema Bhinneka Tunggal Ika', role:'P5 facilitator dengan expertise multicultural education', task:'Buat modul P5 tema Bhinneka Tunggal Ika fase [D/E] 3 minggu', context:'Siswa SD/SMP, butuh projek yang celebrate diversity Indonesia', constraints:'Bahasa Indonesia, 3 minggu, produk akhir (video/poster/event), integrasi 2 mapel', negative:'Stereotip suku, fokus teori, jargon, durasi lebih 3 minggu', output:'Modul P5 + produk akhir brief + rubrik' },
      { subcat:'Kelas', t:'Ice Breaker 5 Menit Kelas SD', role:'Guru SD dengan energy playful', task:'Buat 5 ide ice breaker 5 menit untuk kelas [kelas] tema [tema]', context:'Guru butuh ice breaker singkat untuk refocus siswa SD', constraints:'Bahasa Indonesia, 5 ide berbeda, alat minimal, durasi 5 menit, energi sedang', negative:'Permainan kompetitif berlebihan, alat kompleks, durasi lebih 5 menit, jargon', output:'5 ide dengan instruksi + timing + variation' },
      { subcat:'Kelas', t:'Grouping Strategi Heterogen', role:'Pengajar dengan expertise cooperative learning', task:'Buat strategi grouping heterogen untuk kelas [kelas] dengan [jumlah] siswa', context:'Guru ingin grouping yang efektif untuk diskusi/proyek, siswa heterogen kemampuan', constraints:'Bahasa Indonesia, 3 strategi grouping, kriteria jelas, rotasi antar pertemuan', negative:'Grouping random, grouping berdasarkan favorit, jargon, strategi rumit', output:'3 strategi + template kartu grouping + refleksi guru' },
      { subcat:'Refleksi', t:'Refleksi Siswa Akhir Pelajaran', role:'Educational coach dengan approach reflective practice', task:'Buat 5 pertanyaan refleksi siswa akhir pelajaran [mapel] topik [topik]', context:'Siswa butuh refleksi untuk metakognisi, guru ingin data perkembangan', constraints:'Bahasa Indonesia simpel, 5 pertanyaan, 1 menit per pertanyaan, mix of cognitive & affective', negative:'Pertanyaan ya/tidak, jargon akademik, terlalu personal, durasi lebih 5 menit', output:'5 pertanyaan + template jawaban siswa + tips untuk guru' },
      { subcat:'Refleksi', t:'Refleksi Guru Pasca Mengajar', role:'Educational mentor dengan approach reflective practitioner', task:'Buat template refleksi guru pasca mengajar pelajaran [mapel]', context:'Guru ingin improve, butuh struktur refleksi yang actionable', constraints:'Bahasa Indonesia, 4 bagian (what worked/what didn\'t/why/next action), 10 menit max', negative:'Refleksi surface, terlalu panjang, jargon, fokus menyalahkan siswa', output:'Template refleksi + 3 contoh isi + tips improvement' },
      { subcat:'Komunikasi', t:'Pesan Wali Murid Progress Bulanan', role:'Guru BK dengan empathy communication', task:'Buat template pesan WhatsApp ke wali murid progress [nama siswa] bulanan', context:'Guru ingin update wali murid tanpa terkesan mengadu, want build partnership', constraints:'Bahasa Indonesia hangat, 3 bagian (positif-areas to improve-rencana), 100-150 kata', negative:'Tone mengadu, fokus negatif, jargon sekolah, terlalu panjang, generic template', output:'Template + 2 contoh (siswa kuat vs siswa butuh dukungan)' },
      { subcat:'Komunikasi', t:'Undangan Parent-Teacher Meeting', role:'Guru wali kelas dengan approach partnership', task:'Buat undangan parent-teacher meeting untuk kelas [kelas] via WhatsApp', context:'Guru ingin undangan yang bukan formal stuffy, want engagement', constraints:'Bahasa Indonesia hangat-profesional, 80-120 kata, jelas agenda, RSVP mudah', negative:'Tone formal kaku, jargon sekolah, undangan panjang, agenda ambigu', output:'Undangan + agenda + template RSVP' },
    ];
    eduPrompts.forEach(p => {
      promptList.push({
        cat: 'pendidikan', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== SOSMED (20 prompt baru) ======
    const sosPrompts = [
      { subcat:'Caption', t:'Caption Reels Edukasi 100 Kata', role:'Social media strategist dengan approach value-first', task:'Buat caption Reels edukasi [topik] 100 kata dengan CTA save', context:'Audiens Instagram 25-35, want value bukan hard sell', constraints:'Bahasa Indonesia, 80-120 kata, hook 1 baris, 3 value point, CTA save', negative:'Hard sell, hashtag spam, emoji berlebihan, jargon, generic', output:'Caption + 10 hashtag + 3 alt hook' },
      { subcat:'Caption', t:'Caption Story Sale FOMO', role:'Copywriter social dengan expertise FOMO etis', task:'Buat caption Story Instagram untuk flash sale [produk] 24 jam', context:'Follower instagram yang sudah warm, butuh urgency tanpa manipulative', constraints:'Bahasa Indonesia, 50-80 kata, urgency etis (no fake scarcity), CTA swipe up/link bio', negative:'Fake scarcity (padahal stok banyak), hard sell agresif, clickbait, emoji spam', output:'Caption + 3 alt hook + sticker suggestion (countdown/link)' },
      { subcat:'Caption', t:'Caption Postingan Komentar', role:'Community manager dengan approach engagement-first', task:'Buat caption postingan yang trigger 50+ komentar [topik relatable]', context:'Follower aktif, want boost engagement algorithm', constraints:'Bahasa Indonesia, 30-60 kata, pertanyaan terbuka menarik, relatable experience', negative:'Pertanyaan ya/tidak, jargon, hard sell, generic, konten controversial untuk engagement', output:'Caption + 3 pertanyaan alternatif + 5 hashtag komunitas' },
      { subcat:'Script', t:'Script TikTok Edu 3 Bagian', role:'TikTok strategist dengan approach value dense', task:'Buat script TikTok edukasi [topik] 45 detik 3 bagian (hook-isi-CTA)', context:'Audience TikTok Indonesia, want dense value bukan filler', constraints:'Bahasa Indonesia, 45 detik, 3 bagian jelas, 1 ide utama, CTA save/follow', negative:'Hook lemah, filler, hard sell, jargon, durasi lebih 60s', output:'Script detik-per-detik + saran visual + caption' },
      { subcat:'Script', t:'Script Reels Storytelling Brand', role:'Brand storyteller untuk short form video', task:'Buat script Reels storytelling brand [nama brand] 60 detik', context:'Brand lokal want build emotional connection, bukan hard sell', constraints:'Bahasa Indonesia, 60 detik, 4 babak (problem-insight-solution-vision), no hard sell', negative:'Hard sell, klise, voice robot, jargon, durasi lebih 60s', output:'Script + storyboard + musik saran' },
      { subcat:'Script', t:'Script YouTube Shorts Edukasi 55 Detik', role:'YouTube Shorts creator dengan approach retention', task:'Buat script YouTube Shorts edukasi [topik] 55 detik dengan retention high', context:'Audience YouTube Shorts Indonesia, want retention > 80%', constraints:'Bahasa Indonesia, 55 detik, hook 3 detik, 3 value point padat, CTA subscribe', negative:'Hook lambat, filler, jargon, hard sell, durasi lebih 60s', output:'Script + visual cue + retention tips' },
      { subcat:'Hashtag', t:'Hashtag Strategi Niche Instagram', role:'Instagram growth strategist dengan expertise hashtag SEO', task:'Buat strategi 30 hashtag untuk akun [niche] dengan 3 tier', context:'Akun Instagram [niche] dengan [jumlah] follower, want reach optimal', constraints:'3 tier: 10 niche-specific (50K-500K), 10 community (10K-100K), 10 trending (> 1M)', negative:'Hashtag spam generic, hashtag tidak relevan, banned hashtag, hashtag > 30', output:'30 hashtag dengan estimasi reach + saran mix untuk feed vs Reels' },
      { subcat:'Hashtag', t:'Hashtag Branded Campaign', role:'Brand strategist dengan expertise hashtag campaign', task:'Buat 5 hashtag branded untuk campaign [nama campaign] brand [brand]', context:'Brand want hashtag yang viral-ready, easy to remember, unique', negative:'Hashtag generic, hard to spell, conflict with existing hashtag, too long', output:'5 hashtag + reasoning + saran usage guideline', output:'5 hashtag branded + reasoning + usage guideline' },
      { subcat:'Kalender', t:'Kalender Konten 30 Hari Theme Bulanan', role:'Content strategist dengan approach theme-based', task:'Buat kalender konten 30 hari untuk akun [niche] tema bulan [tema]', context:'Creator butuh struktur bulanan, 1 tema utama + sub-tema mingguan', constraints:'Bahasa Indonesia, 30 hari, 4 minggu sub-tema, mix format (Reels/Feed/Story), 1 CTA per minggu', negative:'Konten random, hard sell setiap hari, format monoton, jargon', output:'Tabel 30 hari + tema mingguan + saran visual theme' },
      { subcat:'Kalender', t:'Kalender Konten Lebaran 14 Hari', role:'Ramadan/Lebaran content strategist dengan sense cultural', task:'Buat kalender konten 14 hari H-7 sampai H+7 Lebaran untuk brand [brand]', context:'Brand want ride momentum Lebaran, want authentic bukan hard sell', constraints:'Bahasa Indonesia, 14 hari, mix (edu/story/promo), tone hangat, respect tradisi', negative:'Hard sell, tone formal, generic, disrespect tradisi, jargon marketing', output:'Tabel 14 hari + saran content per hari + caption sample' },
      { subcat:'Carousel', t:'Carousel Edukasi 7 Slide Hook', role:'Carousel content designer dengan approach save-worthy', task:'Buat konsep carousel edukasi [topik] 7 slide dengan hook kuat', context:'Audience Instagram want dense value, save for later', constraints:'Bahasa Indonesia, 7 slide, slide 1 hook, slide 2-6 value, slide 7 CTA, 1 ide utama', negative:'Slide teks dense, hook lemah, hard sell, > 7 slide, generic', output:'Outline 7 slide + saran visual + caption template' },
      { subcat:'Carousel', t:'Carousel Storytelling Brand 10 Slide', role:'Brand storyteller dengan approach carousel narrative', task:'Buat carousel storytelling brand [nama brand] 10 slide perjalanan', context:'Brand want share journey, build trust, bukan hard sell', constraints:'Bahasa Indonesia, 10 slide, 5 babak (origin-conflict-learning-present-future), visual consistency', negative:'Hard sell, klise "kisah sukses", slide teks dense, > 10 slide, generic', output:'Outline 10 slide + saran visual + caption' },
      { subcat:'Platform', t:'LinkedIn Post Thought Leadership', role:'LinkedIn strategist dengan approach thought leadership', task:'Buat postingan LinkedIn thought leadership [topik industri] 250 kata', context:'Profesional ingin build personal brand, want engagement bukan like-bait', constraints:'Bahasa Indonesia formal-profesional, 200-300 kata, hook kuat, 3 insight, CTA diskusi', negative:'Like-bait, humble brag, jargon, generic, hard sell', output:'Post + 3 alt hook + saran commenting strategy' },
      { subcat:'Platform', t:'Twitter Thread Edukasi 10 Tweet', role:'Twitter/X thread strategist dengan approach dense value', task:'Buat Twitter thread edukasi [topik] 10 tweet dengan hook kuat', context:'Audience Twitter Indonesia want dense info, anti-filler', constraints:'Bahasa Indonesia, 10 tweet, tweet 1 hook, tweet 2-9 value, tweet 10 CTA, 280 char max per tweet', negative:'Filler, jargon, hard sell, thread > 15 tweet, generic', output:'10 tweet + saran visual + CTA follow' },
      { subcat:'Platform', t:'Pinterest Pin Description SEO', role:'Pinterest SEO strategist dengan expertise keyword research', task:'Buat deskripsi pin Pinterest [topik] 200 kata SEO-friendly', context:'Pinterest creator want reach via search, not just feed', constraints:'Bahasa Indonesia + English mix, 150-250 kata, keyword natural, 5 hashtag', negative:'Keyword stuffing, deskripsi generic, hard sell, hashtag spam, no keyword', output:'Deskripsi + 5 keyword target + 3 alt title' },
      { subcat:'Engagement', t:'Reply Template Komen Negatif', role:'Community manager dengan expertise crisis communication', task:'Buat template reply komentar negatif [jenis keluhan] untuk brand [brand]', context:'Brand facing negative feedback, want de-escalate professional', constraints:'Bahasa Indonesia, 50-80 kata, acknowledge-empathize-action, no defensive', negative:'Defensive, gaslighting, generic copy-paste, jargon PR, hard sell di reply', output:'3 template (keluhan produk/pelayanan/misunderstanding) + escalation guideline' },
      { subcat:'Engagement', t:'DM Template Customer Service', role:'Customer service social media dengan empathy', task:'Buat template DM customer service [jenis inquiry] untuk brand [brand]', context:'Brand butuh respons cepat & professional via DM, want consistency', constraints:'Bahasa Indonesia hangat-profesional, 80-120 kata, struktur (greet-acknowledge-resolve-follow up)', negative:'Generic copy-paste, robotic, defensive, jargon, terlalu panjang', output:'5 template (inquiry/complaint/refund/feedback/escalation) + tips personalisasi' },
      { subcat:'Ads', t:'Facebook Ad Copy 3 Set Funnel', role:'Facebook ads specialist dengan approach full funnel', task:'Buat 3 set ad copy Facebook untuk [produk] target [audiens] full funnel', context:'Brand want TOF-MOF-BOF strategy, want qualified leads bukan click-bait', constraints:'Bahasa Indonesia, 3 set (TOF awareness/MOF consideration/BOF conversion), 3 headline+primary text+CTA per set', negative:'Click-bait, hard sell di TOF, generic, jargon, single set untuk semua funnel', output:'3 set ad copy + audience suggestion per set + KPI per set' },
      { subcat:'Ads', t:'Instagram Story Ad 3 Frame Swipe', role:'Instagram ads strategist dengan approach Story-native', task:'Buat script 3 frame Story Ad [produk] dengan swipe up CTA', context:'Brand want Story Ad yang tidak skip-able, want native feel', constraints:'Bahasa Indonesia, 3 frame 5 detik each, frame 1 hook, frame 2 value, frame 3 CTA, vertical 9:16', negative:'Hard sell frame 1, generic, jargon, > 3 frame, swipe up tanpa urgency', output:'Script 3 frame + visual guide + CTA copy' },
      { subcat:'Influencer', t:'Brief Kolaborasi Influencer Micro', role:'Influencer marketing strategist dengan approach micro-KOL', task:'Buat brief kolaborasi untuk [jumlah] micro-influencer niche [niche]', context:'Brand want amplify via micro-KOL (10K-100K), want authentic content', constraints:'Brief 1 halaman, deliverable jelas (1 Reels + 1 Story + 1 feed), DO & DON\'T, timeline, payment terms', negative:'Brief generic, deliverable ambigu, control berlebihan, jargon, no timeline', output:'Brief lengkap + template contract + KPI measure' },
    ];
    sosPrompts.forEach(p => {
      promptList.push({
        cat: 'sosmed', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== BISNIS (20 prompt baru) ======
    const bizPrompts = [
      { subcat:'Strategy', t:'Business Model Canvas UMKM', role:'Business consultant dengan expertise UMKM Indonesia', task:'Buat Business Model Canvas untuk UMKM [jenis bisnis] [nama]', context:'UMKM fase validate, butuh clarity business model, 1-3 bulan operation', constraints:'Bahasa Indonesia, 9 elemen BMC, realistis untuk UMKM, fokus actionable', negative:'BMC enterprise kompleks, jargon, asumsi tidak realistis, fokus teori', output:'BMC 1 halaman + asumsi key + next action 30 hari' },
      { subcat:'Strategy', t:'SWOT Realistis UMKM', role:'Business analyst dengan approach practical', task:'Buat SWOT analysis realistis untuk UMKM [nama] bidang [bidang]', context:'UMKM butuh SWOT untuk strategi 6 bulan, not academic exercise', constraints:'Bahasa Indonesia, 4 quadrant 3-5 poin each, internal-external jelas, fokus actionable', negative:'SWOT generic, poin ambigu, jargon, fokus teori, no implication', output:'SWOT + 3 strategi dari matriks SO/WO/ST/WT' },
      { subcat:'Marketing', t:'Persona Buyer Detail 3 Persona', role:'Marketing researcher dengan empathy', task:'Buat 3 buyer persona detail untuk [produk/jasa] dengan demografi Indonesia', context:'Brand butuh persona untuk targeting, not generic "anak muda"', constraints:'Bahasa Indonesia, 3 persona, demografi konkret Indonesia, pains-goals-barriers, jobs to be done', negative:'Persona generic, demografi asing, jargon, fokus demografi tanpa behavior', output:'3 persona + mapping persona ke messaging + channel' },
      { subcat:'Marketing', t:'Positioning Statement 5 Alternatif', role:'Brand strategist dengan expertise positioning', task:'Buat 5 positioning statement untuk [brand] di kategori [kategori]', context:'Brand butuh clarity positioning vs competitor, 1 statement 1-2 kalimat', constraints:'Bahasa Indonesia, 5 alternatif, format "For [target], [brand] is [category] that [differentiation]"', negative:'Generic "kualitas terbaik", jargon, positioning lemah, lebih 2 kalimat, no differentiation', output:'5 positioning + reasoning + 1 rekomendasi' },
      { subcat:'Sales', t:'Sales Script WhatsApp Consultative', role:'Sales trainer dengan approach consultative selling', task:'Buat sales script WhatsApp consultative untuk [produk] target [target]', context:'Sales via WhatsApp, want consultative bukan pushy', constraints:'Bahasa Indonesia, 5 tahap (open-probe-present-handle-CTA), 8-12 message, tone helpful', negative:'Pushy, hard sell di awal, generic template, jargon, manipulative', output:'Script 5 tahap + 3 alt opening + handling objection' },
      { subcat:'Sales', t:'Sales Demo Presentation 15 Slide', role:'Sales presenter dengan approach benefit-driven', task:'Buat outline sales demo presentation 15 slide untuk [produk B2B]', context:'Sales B2B presentasi ke decision maker, want close deal', constraints:'Bahasa Indonesia, 15 slide, struktur (problem-solution-benefit-proof-pricing-CTA), 20 menit', negative:'Slide teks dense, fokus fitur bukan benefit, jargon, durasi lebih 30 menit, no CTA', output:'Outline 15 slide + speaker notes + Q&A prep' },
      { subcat:'Finance', t:'Proyeksi Cash Flow 6 Bulan UMKM', role:'Finance consultant UMKM dengan approach simple', task:'Buat template proyeksi cash flow 6 bulan untuk UMKM [jenis bisnis]', context:'UMKM butuh cash flow planning, not accounting jargon', constraints:'Bahasa Indonesia, 6 bulan, kategori simple (inflow-outflow-balance), formula Excel jelas', negative:'Akunting kompleks, jargon, asumsi tidak realistis, lebih 12 bulan, format tidak Excel-friendly', output:'Template Excel-ready + asumsi + 3 skenario (optimistic/realistic/pessimistic)' },
      { subcat:'Finance', t:'Break Even Analysis Produk', role:'Finance analyst dengan approach practical', task:'Buat break even analysis untuk [produk] dengan harga [harga] dan biaya [biaya]', context:'UMKM butuh clarity berapa unit harus terjual untuk break even', constraints:'Bahasa Indonesia, formula jelas, asumsi terpisah, visualisasi chart, sensitivity analysis', negative:'Akunting jargon, asumsi tersembunyi, no sensitivity, formula ambigu', output:'Break even unit + chart + 3 skenario harga' },
      { subcat:'Pitching', t:'Pitch Deck 10 Slide Investor', role:'Pitch deck designer dengan expertise startup funding', task:'Buat outline pitch deck 10 slide untuk startup [nama] fase [fase]', context:'Startup raising seed/Series A, want investor-ready deck', constraints:'Bahasa Indonesia + English mix, 10 slide, struktur (problem-solution-market-traction-team-financial-ask), 5 menit pitch', negative:'Slide teks dense, klise, jargon berlebihan, traction tidak konkret, no clear ask', output:'Outline 10 slide + speaker notes + tips pitch' },
      { subcat:'Pitching', t:'Elevator Pitch 30 Detik 3 Versi', role:'Pitch coach dengan approach memorable', task:'Buat elevator pitch 30 detik untuk [bisnis] 3 versi (formal/casual/social media)', context:'Founder butuh pitch siap pakai untuk berbagai context', constraints:'Bahasa Indonesia, 3 versi, 60-80 kata each, struktur (hook-problem-solution-CTA)', negative:'Klise, jargon, lebih 100 kata, no CTA, generic', output:'3 elevator pitch + tips delivery + adaptasi per context' },
      { subcat:'Operasional', t:'SOP Operasional UMKM Simple', role:'Operations consultant dengan approach simple SOP', task:'Buat SOP operasional [proses] untuk UMKM [jenis bisnis] 1 halaman', context:'UMKM butuh SOP simple, not corporate complex', constraints:'Bahasa Indonesia, 1 halaman, 5-7 langkah, jelas who-what-when, visual if needed', negative:'SOP enterprise complex, jargon, lebih 1 halaman, ambigu, no accountability', output:'SOP 1 halaman + checklist + training note' },
      { subcat:'Operasional', t:'Checklist Harian Staff Operasional', role:'Operations manager dengan approach checklist-driven', task:'Buat checklist harian staff operasional [role] untuk [jenis bisnis]', context:'Bisnis butuh consistency operasional, want reduce human error', constraints:'Bahasa Indonesia, 1 halaman, 15-20 item, kategori (opening/operating/closing), checkbox format', negative:'Checklist terlalu panjang, jargon, ambigu, no accountability, > 1 halaman', output:'Checklist + signature block + escalation note' },
      { subcat:'Customer', t:'Survey NPS Pasca Pembelian', role:'Customer experience researcher dengan approach lean', task:'Buat survey NPS pasca pembelian [produk] 5 pertanyaan', context:'Brand butuh data loyalty, not 20-question survey', constraints:'Bahasa Indonesia, 5 pertanyaan max, 1 NPS + 2 qual + 2 follow up, mobile-friendly', negative:'Survey panjang, jargon, pertanyaan double-barreled, no NPS, > 5 pertanyaan', output:'Survey + interpretasi NPS + action plan template' },
      { subcat:'Customer', t:'Onboarding Email 5 Series', role:'Email marketing strategist dengan approach customer success', task:'Buat 5 email onboarding series untuk [produk SaaS/service]', context:'Customer baru butuh onboarding, want reduce churn', constraints:'Bahasa Indonesia, 5 email (welcome-setup-first win-tips-feedback), 100-200 kata each, 1 CTA', negative:'Email panjang, jargon, hard sell, generic, no CTA', output:'5 email + subject line + timing schedule' },
      { subcat:'Partnership', t:'Proposal Kerjasama Sponsor Event', role:'Partnership manager dengan approach value-driven', task:'Buat proposal sponsor event [nama event] untuk [target sponsor]', context:'Event organizer seeking sponsor, want value-driven proposal', constraints:'Bahasa Indonesia, 5-7 halaman, struktur (event-audience-sponsor benefit-tiers-CTA), clear ROI', negative:'Proposal generic, hard sell, no audience data, no ROI, > 10 halaman', output:'Proposal + 3 tier sponsor + follow up email template' },
      { subcat:'Partnership', t:'MoU Kerjasama Bisnis Outline', role:'Legal drafter dengan approach practical', task:'Buat outline MoU kerjasama bisnis [jenis kerjasama] untuk [pilihan pihak]', context:'Bisnis butuh MoU yang clear, not 50-page complex', constraints:'Bahasa Indonesia formal, 3-5 halaman, 7 elemen (parties-purpose-scope-rights-obligations-term-termination)', negative:'MoU enterprise complex, jargon legal berlebihan, ambigu, > 10 halaman', output:'Outline MoU + 3 klausa kunci + tips signing' },
      { subcat:'E-commerce', t:'Produk Deskripsi Marketplace SEO', role:'E-commerce copywriter dengan expertise marketplace SEO', task:'Buat deskripsi produk [nama produk] untuk Tokopedia/Shopee SEO-friendly', context:'UMKM butuh deskripsi yang laku + SEO, not generic copy', constraints:'Bahasa Indonesia, 200-300 kata, keyword natural, 5 manfaat + spec + FAQ, scannable', negative:'Generic, keyword stuffing, hard sell, > 500 kata, jargon', output:'Deskripsi + 5 keyword target + 3 alt title' },
      { subcat:'E-commerce', t:'Live Streaming Script Selling 30 Menit', role:'Live commerce strategist dengan approach engagement-first', task:'Buat script live streaming selling [produk] 30 menit dengan 4 segment', context:'UMKM want masuk live TikTok/Shopee, want close deal bukan showcase', constraints:'Bahasa Indonesia hangat, 30 menit, 4 segment (warm-up-product demo-testimoni-CTA), interaction points', negative:'Hard sell monoton, jargon, no interaction, > 30 menit, no urgency', output:'Script 4 segment + interaction tips + CTA timing' },
      { subcat:'Negosiasi', t:'Negosiasi Harga Supplier Win-Win', role:'Negotiation coach dengan approach principled negotiation', task:'Buat script negosiasi harga supplier [jenis bahan] untuk [target harga]', context:'UMKM butuh negosiasi tanpa merusak relationship', constraints:'Bahasa Indonesia, 5 tahap (prepare-build rapport-explore-propose-close), win-win mindset', negative:'Adversarial, hard ball, manipulative, jargon, merusak relationship', output:'Script + BATNA + ZOPA analysis + 3 angle negosiasi' },
      { subcat:'Negosiasi', t:'Negosiasi Gaji Job Offer Baru', role:'Career coach dengan approach evidence-based', task:'Buat script negosiasi gaji untuk job offer [posisi] [target gaji]', context:'Professional job switch, want negotiate tanpa looks bad', constraints:'Bahasa Indonesia formal-profesional, 3 tahap (thank-research-backed counter-close), evidence-based', negative:'Entitled, emotional, generic, no evidence, aggressive', output:'Script + market research backing + 3 angle counter' },
    ];
    bizPrompts.forEach(p => {
      promptList.push({
        cat: 'bisnis', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== PENULISAN (20 prompt baru) ======
    const penPrompts = [
      { subcat:'Email', t:'Email Pitching Media Coverage', role:'PR specialist dengan approach journalist-friendly', task:'Buat email pitching media coverage untuk [produk/event] ke [jenis media]', context:'Brand want media coverage, journalist receive 50+ pitch per day', constraints:'Bahasa Indonesia formal-profesional, 150-200 kata, hook value untuk pembaca media, no attachment spam', negative:'Generic pitch, hard sell, attachment besar, jargon PR, lebih 300 kata', output:'Email + 3 alt subject + follow up sequence' },
      { subcat:'Email', t:'Email Newsletter Mingguan Value', role:'Email newsletter writer dengan approach value-first', task:'Buat email newsletter mingguan [topik] untuk subscriber [niche audience]', context:'Creator butuh newsletter yang dibuka, not deleted', constraints:'Bahasa Indonesia, 300-400 kata, hook personal, 3 value point, soft CTA, P.S.', negative:'Hard sell, generic, jargon, lebih 500 kata, no personal touch', output:'Email + subject line + preview text + 3 alt hook' },
      { subcat:'Email', t:'Email Apologi Krisis Pelanggan', role:'Crisis communication specialist dengan approach sincere', task:'Buat email apologi krisis [jenis masalah] ke pelanggan brand [brand]', context:'Brand facing crisis (data breach/product defect/service outage), want sincere not defensive', constraints:'Bahasa Indonesia, 200-300 kata, 5 elemen (acknowledge-empathize-explain-action-prevent), no defensive', negative:'Defensive, gaslighting, jargon legal, generic, no action plan', output:'Email + subject line + FAQ for customer service' },
      { subcat:'Surat', t:'Surat Lamaran Kerja Modern', role:'Career coach dengan approach modern cover letter', task:'Buat surat lamaran kerja [posisi] di [perusahaan] dengan style modern', context:'Job seeker ingin stand out, not generic cover letter', constraints:'Bahasa Indonesia formal-modern, 200-300 kata, hook personal, 3 value alignment, no rehash CV', negative:'Generic, rehash CV, formal kaku, jargon, lebih 400 kata', output:'Surat + 3 alt opening + tips customization' },
      { subcat:'Surat', t:'Surat Pengunduran Diri Profesional', role:'Career advisor dengan approach graceful exit', task:'Buat surat pengunduran diri profesional dengan tone graceful', context:'Professional resigning, want maintain good relationship', constraints:'Bahasa Indonesia formal, 150-200 kata, grateful-tidak burn bridge-transition plan-jelas', negative:'Negative tone, jargon, generic, lebih 300 kata, accuse company', output:'Surat + 2 alt + tips conversation dengan supervisor' },
      { subcat:'Artikel', t:'Artikel Blog SEO 1500 Kata', role:'SEO content writer dengan expertise search intent', task:'Buat outline artikel blog SEO 1500 kata topik [topik] keyword [keyword]', context:'Blog butuh SEO traffic, want rank page 1, not generic content', constraints:'Bahasa Indonesia, outline detail, 5-7 H2, search intent informational, internal link suggestion, meta description', negative:'Outline generic, jargon, no search intent, no internal link, > 2000 kata', output:'Outline + meta description + 5 keyword variation + internal link suggestion' },
      { subcat:'Artikel', t:'Artikel Opini Media Nasional', role:'Op-ed writer dengan expertise thought leadership', task:'Buat outline artikel opini [topik] 800 kata untuk media nasional [media]', context:'Professional want publish opini di Kompas/Tempo, want strong angle', constraints:'Bahasa Indonesia formal-jurnalistik, 600-800 kata, angle strong, 3 argument dengan data, no hard sell', negative:'Generic, hard sell, jargon akademik, > 1000 kata, no data', output:'Outline + 3 alt angle + saran data source' },
      { subcat:'Artikel', t:'Artikel Evergreen How-To', role:'Content writer dengan approach step-by-step clarity', task:'Buat outline artikel how-to [topik] evergreen 1200 kata', context:'Blog butuh evergreen content yang tetap relevant 2+ tahun', constraints:'Bahasa Indonesia, 1200 kata, 5-7 step jelas, visual suggestion, FAQ, troubleshooting', negative:'Time-sensitive content, jargon, langkah ambigu, no visual, > 2000 kata', output:'Outline + 5 FAQ + visual suggestion + troubleshooting section' },
      { subcat:'Copywriting', t:'Landing Page Hero Section', role:'Conversion copywriter dengan approach clarity-first', task:'Buat hero section landing page [produk] dengan headline-value prop-CTA', context:'SaaS/product want landing page convert, not pretty only', constraints:'Bahasa Indonesia, headline 8-12 kata, subheadline 15-25 kata, 1 CTA, social proof', negative:'Clever headline (low clarity), generic, jargon, multiple CTA, no social proof', output:'Hero section + 3 alt headline + 2 alt CTA' },
      { subcat:'Copywriting', t:'About Us Page Story Brand', role:'Brand storyteller dengan approach authentic', task:'Buat halaman About Us [brand] dengan storytelling authentic', context:'Brand want build trust via About page, not generic "kami adalah"', constraints:'Bahasa Indonesia, 300-400 kata, 3 bagian (origin-mission-vision), authentic voice, no jargon', negative:'Generic "perusahaan terpercaya", jargon, lebih 500 kata, hard sell, no story', output:'About page + 3 alt hook + visual suggestion' },
      { subcat:'Copywriting', t:'Thank You Page Upsell', role:'Conversion optimizer dengan approach post-purchase upsell', task:'Buat thank you page post-purchase [produk] dengan upsell relevant', context:'E-commerce want increase AOV via thank you page upsell', constraints:'Bahasa Indonesia, 200-300 kata, confirmation-upsell (relevant, not pushy)-social proof-next step', negative:'Pushy upsell, generic, jargon, no confirmation, multiple upsell', output:'Thank you page + 1 upsell offer + 3 alt copy' },
      { subcat:'Sosial', t:'Caption Instagram Personal Branding', role:'Personal branding strategist dengan approach authentic', task:'Buat 5 caption Instagram untuk personal branding [profession] [niche]', context:'Professional want build personal brand, not corporate stiff', constraints:'Bahasa Indonesia, 5 caption berbeda angle (story/insight/behind scene/CTA/personal), 80-150 kata each', negative:'Hard sell, generic, formal stiff, jargon, > 200 kata', output:'5 caption + hashtag suggestion + posting schedule' },
      { subcat:'Sosial', t:'Caption LinkedIn Reflection Career', role:'LinkedIn strategist dengan approach reflection-style', task:'Buat caption LinkedIn reflection career [moment] 200 kata', context:'Professional want share career milestone/learning, not humble brag', constraints:'Bahasa Indonesia formal-profesional, 200-250 kata, hook reflection, 3 insight, CTA diskusi', negative:'Humble brag, generic, jargon, hard sell, > 300 kata', output:'Caption + 3 alt hook + commenting strategy' },
      { subcat:'Naskah', t:'Naskah Video YouTube 10 Menit', role:'YouTube scriptwriter dengan approach retention', task:'Buat outline naskah YouTube 10 menit topik [topik] dengan retention high', context:'YouTuber want retention > 50%, not just click bait title', constraints:'Bahasa Indonesia, 10 menit, 5 segment (hook-intro-3 main points-CTA), retention tips per segment', negative:'Click bait title, filler, jargon, > 15 menit, no hook', output:'Outline + retention tips + thumbnail suggestion' },
      { subcat:'Naskah', t:'Naskah Podcast 30 Menit Interview', role:'Podcast producer dengan approach conversational', task:'Buat outline naskah podcast interview 30 menit dengan guest [tipe guest]', context:'Podcaster want structured interview, not random chat', constraints:'Bahasa Indonesia, 30 menit, 5 segment (warm-up-deep dive-stories-reflection-CTA), 10-12 pertanyaan', negative:'Pertanyaan ya/tidak, jargon, no flow, > 40 menit, no deep dive', output:'Outline + 12 pertanyaan + flow tips' },
      { subcat:'Buku', t:'Outline Buku Non-Fiksi 12 Bab', role:'Book editor dengan approach reader-focused', task:'Buat outline buku non-fiksi [topik] 12 bab dengan flow logis', context:'Author want outline strong, not random chapter', constraints:'Bahasa Indonesia, 12 bab, flow (foundation-deepening-application), 3000-5000 kata per bab, real-world example', negative:'Outline random, jargon, no example, > 15 bab, no flow', output:'Outline 12 bab + 1 bab sample outline + preface suggestion' },
      { subcat:'Buku', t:'Proposal Buku ke Penerbit', role:'Publishing strategist dengan approach pitch-ready', task:'Buat proposal buku [judul] ke penerbit [tipe penerbit] dengan 5 elemen', context:'Author want pitch to publisher, not generic synopsis', constraints:'Bahasa Indonesia formal-profesional, 5 elemen (synopsis-audience-author platform-competitive analysis-sample chapter)', negative:'Generic synopsis, no audience data, no competitive analysis, jargon, no author platform', output:'Proposal + sample chapter outline + 3 alt title' },
      { subcat:'Akademik', t:'Abstrak Jurnal Ilmiah 250 Kata', role:'Academic editor dengan approach IMRAD', task:'Buat abstrak jurnal ilmiah [topik] 250 kata struktur IMRAD', context:'Researcher want submit journal, abstrak butuh strong', constraints:'Bahasa Indonesia formal-akademik, 250 kata, 4 bagian (background-method-result-conclusion), no jargon overload', negative:'Abstrak panjang, jargon berlebihan, no result, no conclusion, generic', output:'Abstrak + 3 alt opening + keyword suggestion' },
      { subcat:'Akademik', t:'Essay Beasiswa 500 Kata', role:'Scholarship essay coach dengan approach personal narrative', task:'Buat essay beasiswa [nama beasiswa] 500 kata dengan personal narrative', context:'Applicant want stand out, not generic essay', constraints:'Bahasa Indonesia/English (sesuai beasiswa), 500 kata, hook personal, 3 value, future vision, no cliches', negative:'Generic, cliche "since I was young", hard sell, jargon, > 600 kata', output:'Essay + 3 alt hook + tips customization' },
      { subcat:'Lainnya', t:'Speech Pidato Acara Formal 7 Menit', role:'Speechwriter dengan approach audience-focused', task:'Buat pidato [kesempatan] 7 menit untuk audiens [tipe audiens]', context:'Speaker want pidato memorable, not boring formal', constraints:'Bahasa Indonesia formal-modern, 7 menit (~900 kata), 3 bagian (hook-3 main points-CTA), 1 story per main point', negative:'Pidato formal kaku, jargon, generic, > 10 menit, no story', output:'Pidato lengkap + delivery tips + 3 alt hook' },
    ];
    penPrompts.forEach(p => {
      promptList.push({
        cat: 'penulisan', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== KREATIF (20 prompt baru) ======
    const krePrompts = [
      { subcat:'Fiksi', t:'Cerita Pendek 1000 Kata Lokal', role:'Penulis fiksi dengan kepekaan lokal Indonesia', task:'Buat cerita pendek 1000 kata premis [premis] setting [lokasi Indonesia]', context:'Pembaca Indonesia butuh cerita relatable, not generic', constraints:'Bahasa Indonesia, 1000 kata, 1 protagonist, struktur 3 babak, dialog natural, ending tdk klise', negative:'Klise, generic, dialog kaku, setting asing, ending deus ex machina', output:'Cerita lengkap + logline + theme statement' },
      { subcat:'Fiksi', t:'Naskah Teater Pendek 10 Menit', role:'Playwright dengan approach dramatic structure', task:'Buat naskah teater pendek 10 menit [tema] dengan 3 karakter', context:'Teater komunitas, want naskah yang bisa dipentaskan minimal prop', constraints:'Bahasa Indonesia, 10 menit, 3 karakter, 1 setting, 2 scene, stage direction jelas', negative:'Karakter flat, setting kompleks, dialog exposisi, jargon, > 15 menit', output:'Naskah lengkap + staging note + character breakdown' },
      { subcat:'Puisi', t:'Puisi Bebas 3 Bait Tema Modern', role:'Penulis puisi dengan approach modern imagery', task:'Buat puisi bebas 3 bait tema [tema] dengan imaji konkret Indonesia', context:'Pembaca puisi modern, want fresh imagery bukan klise', constraints:'Bahasa Indonesia, 3 bait 4-6 baris each, imaji konkret sehari-hari Indonesia, no rima paksa', negative:'Klise ("bayang/intan/permata"), rima paksa, generic, abstrak, > 5 bait', output:'Puisi + 2 alt + analysis singkat' },
      { subcat:'Puisi', t:'Puisi Haiku 5-7-5 Indonesia', role:'Haiku poet dengan approach kigo (seasonal word)', task:'Buat 5 haiku 5-7-5 struktur tema [tema] dengan kigo Indonesia', context:'Penulis want explore haiku, butuh kigo lokal bukan Jepang', constraints:'Bahasa Indonesia, 5 haiku, struktur 5-7-5, kigo Indonesia (musim/cuaca/alam), no forced rhyme', negative:'Syllable count salah, kigo Jepang, rima paksa, generic, > 7 haiku', output:'5 haiku + kigo list Indonesia + tips' },
      { subcat:'Sketsa', t:'Sketsa Komik Strip 4 Panel', role:'Comic artist dengan approach 4-panel narrative', task:'Buat konsep komik strip 4 panel [tema/joke] dengan punchline', context:'Comic creator Instagram, want 4-panel yang funny + relatable', constraints:'4 panel, setup-buildup-twist-punchline, visual character consistent, no text-heavy', negative:'Punchline lemah, panel text-heavy, karakter inconsistent, > 4 panel, generic', output:'Konsep 4 panel + dialog + visual description' },
      { subcat:'Sketsa', t:'Storyboard Video Iklan 30 Detik', role:'Storyboard artist dengan approach commercial', task:'Buat storyboard video iklan [produk] 30 detik 6 frame', context:'Production house need storyboard for client approval', constraints:'6 frame, 5 detik each, visual description detail, audio cue, camera angle', negative:'Frame ambigu, no audio cue, > 8 frame, no camera angle, generic', output:'Storyboard + shot list + audio cue' },
      { subcat:'Musik', t:'Lirik Lagu Pop 2 Bait chorus', role:'Songwriter dengan approach pop hook', task:'Buat lirik lagu pop [tema] 2 verse + 1 chorus dengan hook catchy', context:'Indie musician want song relatable Indonesia, not generic', constraints:'Bahasa Indonesia, 2 verse 4 baris + 1 chorus 4 baris, hook catchy, rhyming natural', negative:'Klise, generic, rhyme paksa, > 3 verse, abstrak', output:'Lirik + chord progression suggestion + tempo' },
      { subcat:'Musik', t:'Jingle Brand 15 Detik', role:'Jingle writer dengan approach memorable', task:'Buat jingle [brand] 15 detik dengan melody hook', context:'Brand want jingle for radio/TV ad, want memorable 15 detik', constraints:'Bahasa Indonesia, 15 detik, 4 baris, hook 1 line, melody suggestion, genre match brand', negative:'Jingle generic, > 30 detik, no hook, genre mismatch, klise', output:'Lirik + melody notation + chord + genre suggestion' },
      { subcat:'Kuliner', t:'Resep Fusion Indonesia Modern', role:'Chef dengan approach fusion Indonesia-modern', task:'Buat resep fusion [bahan Indonesia] + [teknik modern] untuk home cook', context:'Home cook want explore fusion, not restaurant complex', constraints:'Bahasa Indonesia, alat dapur standar, 8-12 bahan, 30 menit max, step-by-step', negative:'Alat profesional, bahan asing, > 1 jam, jargon chef, ambiguous step', output:'Resep lengkap + plating suggestion + pairing' },
      { subcat:'Kuliner', t:'Resep Tradisional Region Spesifik', role:'Culinary historian dengan approach authentic', task:'Buat resep [nama masakan] region [daerah Indonesia] authentic', context:'Home cook want masak traditional, not modified version', constraints:'Bahasa Indonesia, bahan authentic region, teknik traditional, 60 menit max, step-by-step', negative:'Modified version, bahan substitusi modern, jargon chef, > 90 menit, ambiguous step', output:'Resep lengkap + history singkat + tips authentic' },
      { subcat:'Travel', t:'Itinerary Solo Travel 3 Hari', role:'Travel planner dengan approach slow travel', task:'Buat itinerary solo travel [kota] 3 hari dengan slow travel approach', context:'Solo traveler want authentic experience, not tourist trap checklist', constraints:'Bahasa Indonesia, 3 hari 2 malam, budget [budget], 3 spot per day max, local tips', negative:'Tourist trap, > 5 spot per day, generic, no budget, jargon', output:'Itinerary + budget breakdown + local tips + safety note' },
      { subcat:'Travel', t:'Itinerary Keluarga 5 Hari Anak', role:'Family travel planner dengan approach kid-friendly', task:'Buat itinerary keluarga [destinasi] 5 hari dengan anak [usia]', context:'Family with kids, want stress-free itinerary with kid-friendly spots', constraints:'Bahasa Indonesia, 5 hari, 2-3 spot per day max, kid-friendly, nap time consideration, budget', negative:'> 4 spot per day, no nap time, generic, kid-unfriendly spot, jargon', output:'Itinerary + packing list kid + budget + emergency info' },
      { subcat:'Dekorasi', t:'Dekorasi Ulang Tahun Anak Budget', role:'DIY decorator dengan approach budget-friendly', task:'Buat konsep dekorasi ulang tahun anak [tema] [usia] budget [budget]', context:'Parent want DIY dekorasi, not expensive event organizer', constraints:'Bahasa Indonesia, budget [budget], DIY 80%, bahan mudah cari, 1 hari setup', negative:'Mahal, bahan asing, > 1 hari setup, jargon, generic', output:'Konsep + bahan list + setup timeline + photo spot' },
      { subcat:'Dekorasi', t:'Dekorasi Meja Work From Home', role:'Interior stylist dengan approach ergonomic+aesthetic', task:'Buat konsep dekorasi meja WFH [style] dengan budget [budget]', context:'WFH worker want meja aesthetic + productive, not Pinterest-only', constraints:'Bahasa Indonesia, budget [budget], ergonomic + aesthetic, 5-7 item, lighting', negative:'Mahal, no ergonomic, > 10 item, generic, jargon', output:'Konsep + item list + arrangement tips + lighting guide' },
      { subcat:'Acara', t:'Rundown Acara Ulang Tahun Anak 2 Jam', role:'Event planner dengan approach kid-engaging', task:'Buat rundown acara ulang tahun anak [usia] 2 jam dengan games', context:'Parent hosting birthday party, want rundown engaging not boring', constraints:'Bahasa Indonesia, 2 jam, 5-7 segment, 3 games age-appropriate, cake cutting timing', negative:'Rundown padat, games tidak sesuai usia, > 2.5 jam, generic, jargon', output:'Rundown + games instruction + MC script singkat' },
      { subcat:'Acara', t:'Rundown Webinar 90 Menit Profesional', role:'Webinar producer dengan approach engagement', task:'Buat rundown webinar [topik] 90 menit dengan engagement points', context:'Webinar organizer want engagement, not monologue', constraints:'Bahasa Indonesia, 90 menit, 5 segment (opening-keynote-panel-Q&A-closing), engagement points, 2 speaker', negative:'> 120 menit, monologue, no engagement, generic, jargon', output:'Rundown + speaker brief + MC script + Q&A handling' },
      { subcat:'Game', t:'Game Indoor 10 Peserta Dewasa', role:'Facilitator dengan approach engaging-not-cringe', task:'Buat 5 ide game indoor 10 peserta dewasa [jenis acara] tanpa alat', context:'Corporate gathering want ice breaker, not cringe games', constraints:'Bahasa Indonesia, 5 game, 5-10 menit each, no alat, not cringe, dewasa-friendly', negative:'Cringe games (e.g., apple of discord), > 15 menit, perlu alat, generic, childish', output:'5 game + instruction + variation + tips MC' },
      { subcat:'Game', t:'Game Outdoor 20 Peserta Tim', role:'Team building facilitator dengan approach collaboration', task:'Buat 5 game outdoor 20 peserta [lokasi] dengan approach collaboration', context:'Company outing want team building, not just fun', constraints:'Bahasa Indonesia, 5 game, 10-15 menit each, alat sehari-hari, fokus collaboration, safety note', negative:' kompetitif berlebihan, alat kompleks, > 20 menit, no safety, generic', output:'5 game + instruction + debrief question + safety note' },
      { subcat:'Humor', t:'Stand Up Comedy Material 5 Menit', role:'Stand up comedian dengan approach observational', task:'Buat material stand up comedy 5 menit tema [tema observasi sehari-hari]', context:'Comedian want material relatable Indonesia, not offensive', constraints:'Bahasa Indonesia, 5 menit, 3 bit, observational, setup-punchline, no offensive', negative:'Offensive, generic, jargon, > 7 menit, no setup-punchline', output:'Material 5 menit + 3 bit + delivery tips' },
      { subcat:'Humor', t:'Meme Concept Relatable Indonesia', role:'Meme creator dengan approach relatable humor', task:'Buat 5 konsep meme [tema] yang relatable untuk audience Indonesia', context:'Social media admin want meme relatable, not cringe', constraints:'Bahasa Indonesia, 5 meme, format familiar (distracted boyfriend/drake/etc.), relatable Indonesia, no offensive', negative:'Offensive, format asing, generic, jargon, cringe', output:'5 konsep + caption suggestion + format recommendation' },
    ];
    krePrompts.forEach(p => {
      promptList.push({
        cat: 'kreatif', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    // ====== TEKNOLOGI (20 prompt baru) ======
    const tekPrompts = [
      { subcat:'Code', t:'Fungsi JavaScript Clean Code', role:'Senior JS developer dengan approach clean code', task:'Buat fungsi JavaScript [deskripsi fungsi] dengan clean code practices', context:'Developer intermediate, want maintainable code bukan spaghetti', constraints:'Bahasa Indonesia komentar, ES6+, error handling, no hardcoded, JSDoc', negative:'Hardcoded values, no error handling, var, spaghetti, no JSDoc', output:'Fungsi lengkap + JSDoc + 3 test case' },
      { subcat:'Code', t:'Komponen React Reusable', role:'React developer dengan approach composition', task:'Buat komponen React [nama komponen] reusable dengan props', context:'Frontend team want reusable component, not one-off', constraints:'Bahasa Indonesia komentar, React functional + hooks, props typed (TS optional), Tailwind styling, a11y', negative:'Class component, inline style, no a11y, hardcoded text, > 200 baris', output:'Komponen + usage example + prop documentation' },
      { subcat:'Code', t:'API Endpoint Express.js', role:'Backend developer dengan approach RESTful', task:'Buat API endpoint Express.js [endpoint] dengan validasi + error handling', context:'Backend team want consistent API, not ad-hoc', constraints:'Bahasa Indonesia komentar, Express + Joi validation, error handling middleware, JSDoc, async/await', negative:'No validation, callback hell, no error handling, hardcoded, jargon', output:'Endpoint + middleware + error response format' },
      { subcat:'Code', t:'SQL Query Optimized', role:'DBA dengan approach query optimization', task:'Buat SQL query optimized [deskripsi] dengan index suggestion', context:'Backend team facing slow query, want optimize', constraints:'SQL standard, index suggestion, EXPLAIN plan, no N+1, 1 query preferred', negative:'N+1 query, no index suggestion, subquery unnecessary, jargon, > 5 JOIN', output:'Query + index suggestion + EXPLAIN plan' },
      { subcat:'Code', t:'Python Script Data Processing', role:'Data engineer dengan approach pandas efficient', task:'Buat Python script data processing [deskripsi] dengan pandas efficient', context:'Data team want script that scale, not break on big data', constraints:'Bahasa Indonesia komentar, pandas + numpy, vectorized operation, memory efficient, type hint', negative:'Iterrows, no type hint, memory inefficient, jargon, no docstring', output:'Script + docstring + example input/output' },
      { subcat:'Debug', t:'Debug Strategy Error Stack Trace', role:'Senior developer dengan approach systematic debugging', task:'Buat strategi debug error [jenis error] dengan stack trace analysis', context:'Developer stuck dengan error, want systematic approach', constraints:'Bahasa Indonesia, 5 step (read-reproduce-isolate-fix-verify), common pitfalls, no jargon', negative:'Random fix, jargon, generic, no systematic, > 7 step', output:'Strategi + common pitfall + example fix' },
      { subcat:'Debug', t:'Code Review Checklist', role:'Tech lead dengan approach constructive review', task:'Buat code review checklist [bahasa/framework] untuk team review', context:'Team want consistent code review, not ad-hoc', constraints:'Bahasa Indonesia, 10-15 item, kategori (functionality/security/performance/readability), actionable', negative:'Checklist ambigu, > 20 item, jargon, generic, no actionable', output:'Checklist + example comment per kategori' },
      { subcat:'DevOps', t:'Docker Compose Setup', role:'DevOps engineer dengan approach simple dev environment', task:'Buat docker-compose.yml [services] untuk development environment', context:'Team want consistent dev environment, not "works on my machine"', constraints:'YAML, 2-3 services, volume for data, env file, healthcheck, no production config', negative:'Production config, > 5 services, no healthcheck, jargon, no env file', output:'docker-compose.yml + .env.example + README dev setup' },
      { subcat:'DevOps', t:'GitHub Actions CI Pipeline', role:'DevOps dengan approach practical CI', task:'Buat GitHub Actions CI pipeline [stack] dengan testing + lint', context:'Team want CI run on PR, not manual test', constraints:'YAML, 1 workflow, 3 jobs (lint-test-build), matrix if needed, cache dependency', negative:'Complex pipeline, > 5 jobs, no cache, jargon, no artifact', output:'Workflow YAML + README explanation + badge suggestion' },
      { subcat:'Database', t:'Skema Database Relasional', role:'Database designer dengan approach normalized', task:'Buat skema database relasional [aplikasi] dengan 5-7 tabel', context:'Backend team want solid schema, not ad-hoc', constraints:'Bahasa Indonesia, 5-7 tabel, 3NF, foreign key + index, ERD description', negative:'Denormalized without reason, > 10 tabel, no index, jargon, no relation', output:'Skema (CREATE TABLE) + ERD description + index suggestion' },
      { subcat:'Database', t:'Migration Script PostgreSQL', role:'DBA dengan approach safe migration', task:'Buat migration script PostgreSQL [deskripsi perubahan] dengan rollback', context:'Team want safe migration, not breaking production', constraints:'SQL, up + down migration, data preservation, index suggestion, transaction', negative:'No rollback, data loss, no transaction, jargon, no test plan', output:'Migration up + down + test plan + rollback strategy' },
      { subcat:'Architecture', t:'System Design Diagram 3 Layer', role:'System architect dengan approach scalable', task:'Buat system design [aplikasi] 3 layer (presentation-business-data) dengan diagram', context:'Team want architecture clarity, not monolith spaghetti', constraints:'Bahasa Indonesia, 3 layer + service, scaling consideration, tech stack rationale, ASCII diagram', negative:'Monolith without layer, no scaling consideration, jargon, > 5 layer, no diagram', output:'Diagram + layer description + tech stack + scaling plan' },
      { subcat:'Architecture', t:'API Design RESTful Best Practice', role:'API designer dengan approach REST maturity', task:'Buat design REST API [resource] dengan endpoint + method + status code', context:'Team want consistent API design, not ad-hoc', constraints:'Bahasa Indonesia, REST level 2-3, endpoint + method + status code + versioning, OpenAPI hint', negative:'SOAP style, no versioning, jargon, > 10 endpoint, no status code', output:'API spec + OpenAPI snippet + error response format' },
      { subcat:'Testing', t:'Unit Test Jest Coverage 80%', role:'Test engineer dengan approach behavior-driven', task:'Buat unit test Jest [fungsi] dengan coverage 80%+', context:'Team want test that catch bugs, not just coverage', constraints:'Bahasa Indonesia, Jest, AAA pattern (arrange-act-assert), edge case, mock dependency, 80%+ coverage', negative:'Coverage only, no edge case, no mock, jargon, integration test (not unit)', output:'Test file + coverage report + edge case list' },
      { subcat:'Testing', t:'E2E Test Cypress Flow', role:'E2E test engineer dengan approach user flow', task:'Buat E2E test Cypress [user flow] dengan 5-7 step', context:'Team want test critical user flow, not every button', constraints:'Bahasa Indonesia, Cypress, 5-7 step, page object pattern, data-testid, screenshot on fail', negative:'> 10 step, no page object, no screenshot, jargon, unit test (not E2E)', output:'Test file + page object + data-testid suggestion' },
      { subcat:'Security', t:'Security Audit Checklist Web App', role:'Security engineer dengan approach OWASP Top 10', task:'Buat security audit checklist web app [stack] dengan OWASP Top 10', context:'Team want security audit, not after breach', constraints:'Bahasa Indonesia, OWASP Top 10, 15-20 item, severity + fix suggestion, actionable', negative:'Checklist ambigu, > 25 item, jargon, generic, no fix suggestion', output:'Checklist + fix suggestion per item + priority matrix' },
      { subcat:'Security', t:'Password Policy Modern', role:'Security consultant dengan approach NIST modern', task:'Buat password policy [aplikasi] dengan NIST modern guideline', context:'Team want modern password policy, not outdated 8 char + symbol', constraints:'Bahasa Indonesia, NIST 800-63B, min 12 char, no强制 symbol, MFA recommendation, breach check', negative:'Outdated policy (forced symbol, max length), jargon, generic, no MFA, no breach check', output:'Policy + implementation hint + user communication template' },
      { subcat:'Performance', t:'Lighthouse Optimization Plan', role:'Performance engineer dengan approach Core Web Vitals', task:'Buat optimization plan website [URL] dengan Core Web Vitals focus', context:'Site want score 90+ Lighthouse, not just pretty', constraints:'Bahasa Indonesia, 3 metrics (LCP/FID/CLS), 10-15 optimization item, priority + impact estimate', negative:'Generic, no metric, jargon, > 20 item, no priority', output:'Plan + 10-15 item + priority + expected impact' },
      { subcat:'Performance', t:'Bundle Size Reduction Strategy', role:'Frontend performance specialist dengan approach bundle analyzer', task:'Buat strategy reduce bundle size [framework] dari [size] to [target]', context:'Frontend team facing slow load, want reduce bundle', constraints:'Bahasa Indonesia, 5-7 strategy (code split/tree shake/lazy load), impact estimate, before/after', negative:'Generic, no impact estimate, jargon, > 10 strategy, no before/after', output:'Strategy + impact estimate + measurement guide' },
      { subcat:'Documentation', t:'README Project Professional', role:'Tech writer dengan approach README-first', task:'Buat README [project] dengan 8 section professional', context:'Open source / internal project want README clear, not lazy', constraints:'Bahasa Indonesia + English mix, 8 section (title/badge/description/installation/usage/contributing/license/contact), example code, screenshot if relevant', negative:'README lazy, no example, jargon, > 12 section, no installation', output:'README complete + 3 alt title + badge suggestion' },
    ];
    tekPrompts.forEach(p => {
      promptList.push({
        cat: 'teknologi', subcat: p.subcat, t: p.t,
        p: structured(p.role, p.task, p.context, p.constraints, p.negative, p.output, '', ''),
        source: 'Prompt Builder Catalog',
      });
    });

    return promptList;
  },

  // Get prompts by category
  byCategory(catId) {
    const all = this.build();
    if (catId === 'semua') return all;
    return all.filter(p => p.cat === catId);
  },

  // Visible items (after filter + search)
  visibleItems() {
    // Special case: 'fav' view — use ALL prompts then filter by favs set
    let items;
    if (this.state.cat === 'fav') {
      items = this.build().filter(p => this.favs.has(p.id));
    } else {
      items = this.byCategory(this.state.cat);
    }
    // Filter sub-kategori
    if (this.state.subcat && this.state.subcat !== 'all') {
      items = items.filter(p => p.subcat === this.state.subcat);
    }
    const q = this.state.q.trim().toLowerCase();
    if (q) {
      items = items.filter(p => (p.t + ' ' + p.p + ' ' + p.subcat + ' ' + p.cat).toLowerCase().includes(q));
    }
    return items;
  },

  // Get subcategories for current category
  getSubcats(catId) {
    // For 'fav', use favorited prompts across all categories
    let items;
    if (catId === 'fav') {
      items = this.build().filter(p => this.favs.has(p.id));
    } else {
      items = this.byCategory(catId);
    }
    const map = new Map();
    items.forEach(p => {
      if (!map.has(p.subcat)) map.set(p.subcat, []);
      map.get(p.subcat).push(p);
    });
    return Array.from(map.entries()).map(([name, items]) => ({ name, count: items.length }));
  },

  /* ============================================
     SIDEBAR
     ============================================ */
  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const curCat = this.state.cat;
    const subcats = this.getSubcats(curCat);
    const totalInCat = curCat === 'fav'
      ? this.build().filter(p => this.favs.has(p.id)).length
      : this.byCategory(curCat).length;

    // Bug fix: pisahkan area scroll (list sub-kategori) dari area statis (Aksi).
    // .sidebar-content jadi flex column penuh; di dalamnya ada:
    //   .pc-sidebar-scroll  → flex:1, overflow-y:auto (list sub-kategori)
    //   .pc-sidebar-actions → flex-shrink:0 (tombol Aksi, tetap diam)
    sidebar.style.padding = '0';
    sidebar.style.overflow = 'hidden';
    sidebar.innerHTML = `
      <div class="pc-sidebar-scroll">
        <div class="section-divider" style="margin:0;padding:14px 16px 8px">Filter Sub-kategori</div>
        <div id="pc-cat-list" style="display:flex;flex-direction:column;gap:4px;padding:0 16px 12px">
          <div class="element-list-item ${this.state.subcat === 'all' || !this.state.subcat ? 'selected' : ''}" data-subcat="all" style="cursor:pointer">
            <span class="name">📋 Semua Sub-kategori</span>
            <span class="tool-badge">${totalInCat}</span>
          </div>
          ${subcats.map(s => `
            <div class="element-list-item ${this.state.subcat === s.name ? 'selected' : ''}" data-subcat="${this._esc(s.name)}" style="cursor:pointer">
              <span class="name">${this._esc(s.name)}</span>
              <span class="tool-badge">${s.count}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="pc-sidebar-actions">
        <div class="section-divider" style="margin:0;padding:6px 16px 8px">Aksi</div>
        <div style="padding:0 16px 16px;display:flex;flex-direction:column;gap:8px">
          <button class="btn-block btn-secondary" data-action="random">🎲 Prompt Acak</button>
          <button class="btn-block btn-secondary" data-action="show-fav">❤️ Lihat Favorit (${this.favs.size})</button>
          <button class="btn-block btn-secondary" data-action="show-deleted" style="${this.deleted.size > 0 ? 'color:var(--danger);border-color:var(--danger)' : ''}">🗑 Lihat Dihapus (${this.deleted.size})</button>
          <button class="btn-block btn-secondary" data-action="show-all">📋 Tampilkan Semua</button>
        </div>
      </div>
    `;

    sidebar.querySelectorAll('[data-subcat]').forEach(el => {
      el.onclick = () => {
        this.state.subcat = el.dataset.subcat;
        this.renderSidebar();
        this.renderCanvas();
      };
    });
    sidebar.querySelectorAll('[data-action]').forEach(el => {
      el.onclick = () => {
        const a = el.dataset.action;
        if (a === 'random') {
          const items = this.visibleItems();
          if (items.length) this.openModal(items[Math.floor(Math.random() * items.length)]);
        } else if (a === 'show-fav') {
          this.state.cat = 'fav';
          this.renderSidebar();
          this.renderCanvas();
        } else if (a === 'show-deleted') {
          this.showDeleted();
        } else if (a === 'show-all') {
          this.state.cat = 'semua';
          this.state.subcat = 'all';
          this.state.q = '';
          this.renderSidebar();
          this.renderCanvas();
        }
      };
    });
  },

  /* ============================================
     CANVAS
     ============================================ */
  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    // Update canvas toolbar name to reflect current category (esp. for 'fav' view)
    const toolNameEl = document.querySelector('.canvas-toolbar .tool-name');
    if (toolNameEl) {
      const cat = this.state.cat;
      const catInfo = cat === 'fav'
        ? { icon: '❤️', name: 'Favorit' }
        : this.CATEGORIES.find(c => c.id === cat);
      if (catInfo) {
        toolNameEl.innerHTML = `<span class="tool-icon">${catInfo.icon}</span> ${catInfo.name}`;
      }
    }

    if (!document.getElementById('pc-styles')) {
      const style = document.createElement('style');
      style.id = 'pc-styles';
      style.textContent = `
        .pc-root { max-width: 100%; margin: 0 auto; padding: 20px; width: 100%; box-sizing: border-box; overflow-x: hidden; }
        .pc-section { margin-bottom: 24px; min-width: 0; }
        .pc-sec-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; min-width: 0; }
        .pc-sec-head h2 { font-size: 16px; font-weight: 700; white-space: nowrap; }
        .pc-sec-count { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
        .pc-sec-line { flex: 1; height: 1px; background: var(--border); min-width: 0; }
        .pc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); gap: 12px; min-width: 0; }
        .pc-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; min-width: 0; overflow: hidden; }
        .pc-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); }
        .pc-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
        .pc-cat-badge { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
        .pc-source-badge { font-size: 9px; font-weight: 600; padding: 2px 6px; border-radius: 999px; background: var(--bg-input); color: var(--text-muted); white-space: nowrap; }
        .pc-edit-badge { font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 999px; background: rgba(245,158,11,0.15); color: #f59e0b; white-space: nowrap; }
        .pc-fav-btn { background: none; border: none; font-size: 14px; cursor: pointer; padding: 2px; transition: transform 0.15s; }
        .pc-fav-btn:hover { transform: scale(1.25); }
        .pc-card-title { font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 6px; color: var(--text-primary); }
        .pc-card-text { font-size: 12px; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 10px; line-height: 1.5; flex: 1; white-space: pre-wrap; }
        .pc-card-actions { display: flex; gap: 6px; }
        .pc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pc-btn-primary { background: var(--accent); color: #fff; flex: 1; }
        .pc-btn-primary:hover { background: var(--accent-hover); }
        .pc-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .pc-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
        .pc-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .pc-empty .icon { font-size: 48px; opacity: 0.3; margin-bottom: 12px; }
        .pc-empty h3 { font-size: 16px; color: var(--text-secondary); margin-bottom: 6px; }
        .pc-empty p { font-size: 13px; }
        .pc-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; }
        .pc-modal-overlay.open { display: flex; }
        .pc-modal { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; max-width: 780px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 24px; position: relative; box-shadow: var(--shadow-lg); }
        .pc-modal-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-primary); cursor: pointer; font-size: 16px; }
        .pc-modal h3 { font-size: 18px; font-weight: 700; margin: 8px 0 6px; padding-right: 40px; }
        .pc-modal-meta { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
        .pc-modal-meta span { font-size: 11px; background: var(--bg-input); padding: 4px 8px; border-radius: 4px; color: var(--text-secondary); }
        .pc-modal-hint { font-size: 12px; color: var(--text-muted); margin-bottom: 14px; line-height: 1.6; }
        .pc-modal-hint b { color: var(--accent); }
        .pc-inputs { display: grid; gap: 10px; margin-bottom: 14px; }
        .pc-inputs > div { background: var(--bg-input); padding: 10px; border-radius: 8px; border: 1px solid var(--border); }
        .pc-inputs label { display: block; font-size: 11px; font-weight: 700; margin-bottom: 4px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; }
        .pc-inputs input, .pc-inputs textarea { width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-base); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none; }
        .pc-inputs input:focus, .pc-inputs textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
        .pc-inputs textarea { min-height: 60px; resize: vertical; }
        .pc-preview-label { font-size: 11px; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-secondary); display: flex; justify-content: space-between; align-items: center; }
        .pc-preview-label small { font-weight: 400; color: var(--text-muted); text-transform: none; letter-spacing: 0; }
        .pc-preview { white-space: pre-wrap; font-size: 12px; line-height: 1.6; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 14px; max-height: 280px; overflow-y: auto; color: var(--text-primary); font-family: var(--font-mono); }
        .pc-preview mark { background: var(--accent-soft); color: var(--accent); font-weight: 700; padding: 0 2px; border-radius: 2px; }
        .pc-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        @media (max-width: 768px) { .pc-grid { grid-template-columns: 1fr; } .pc-root { padding: 12px; } }
        @media (max-width: 600px) {
          .pc-root { padding: 8px; }
          .pc-grid { gap: 8px; }
          .pc-card { padding: 12px; }
          .pc-card-title { font-size: 13px; }
          .pc-card-text { font-size: 11px; }
          .pc-sec-head h2 { font-size: 14px; }
          /* Prompt modal: full-bleed edge-to-edge */
          .pc-modal-overlay { padding: 0; }
          .pc-modal { max-width: 100%; max-height: 100vh; border-radius: 0; padding: 16px; }
          .pc-modal h3 { font-size: 15px; padding-right: 36px; }
          .pc-inputs input, .pc-inputs textarea { font-size: 12px; }
          .pc-preview { font-size: 11px; padding: 10px; }
        }
        @media (max-width: 380px) {
          .pc-card { padding: 10px; }
          .pc-card-actions { flex-wrap: wrap; }
          .pc-modal { padding: 12px; }
          .pc-modal-actions { flex-direction: column; }
          .pc-modal-actions .pc-btn { width: 100%; }
        }
        /* Sidebar: list scroll, Aksi statis (Bug fix: aksi sidebar tidak ikut scroll) */
        .pc-sidebar-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; }
        .pc-sidebar-actions { flex: 0 0 auto; border-top: 1px solid var(--border); background: var(--bg-panel); }
      `;
      document.head.appendChild(style);
    }

    const items = this.visibleItems();
    let html = `<div class="pc-root">`;

    if (items.length === 0) {
      // Tentukan pesan empty state berdasarkan konteks
      const isSearching = this.state.q && this.state.q.trim().length > 0;
      const isFav = this.state.cat === 'fav';
      let emptyTitle, emptyMsg, emptyIcon;
      if (isFav) {
        emptyIcon = '🤍';
        emptyTitle = 'Belum ada favorit';
        emptyMsg = 'Tekan ❤️ pada kartu prompt untuk menyimpannya di sini.';
      } else if (isSearching) {
        emptyIcon = '🔎';
        emptyTitle = 'Belum ada prompt yang cocok';
        emptyMsg = 'Coba kata kunci lain di kolom search di header, atau pilih kategori lain dari menu Tools.';
      } else {
        // Kategori tidak punya prompt (seharusnya tidak terjadi karena reset subcat)
        emptyIcon = '📭';
        emptyTitle = 'Belum ada prompt di kategori ini';
        emptyMsg = 'Pilih kategori lain dari menu Tools.';
      }
      html += `<div class="pc-empty">
        <div class="icon">${emptyIcon}</div>
        <h3>${emptyTitle}</h3>
        <p>${emptyMsg}</p>
      </div>`;
    } else {
      // Group by subcat
      const groups = new Map();
      items.forEach(p => {
        if (!groups.has(p.subcat)) groups.set(p.subcat, []);
        groups.get(p.subcat).push(p);
      });
      groups.forEach((arr, subcat) => {
        html += `<div class="pc-section">
          <div class="pc-sec-head">
            <h2>${this._esc(subcat)}</h2>
            <span class="pc-sec-count">${arr.length} prompt</span>
            <span class="pc-sec-line"></span>
          </div>
          <div class="pc-grid">
            ${arr.map(p => this.cardHtml(p)).join('')}
          </div>
        </div>`;
      });
    }

    html += `</div>
    <div class="pc-modal-overlay" id="pc-modal-overlay">
      <div class="pc-modal">
        <button class="pc-modal-close" id="pc-modal-close">✕</button>
        <span class="pc-cat-badge" id="pc-m-cat"></span>
        <h3 id="pc-m-title"></h3>
        <div class="pc-modal-meta" id="pc-m-meta"></div>
        <p class="pc-modal-hint" id="pc-m-hint">Ganti tulisan dalam <b>[kurung siku]</b> dengan data Anda di kolom input di bawah. Preview update otomatis. Boleh dikosongkan — placeholder akan tetap utuh.</p>
        <div id="pc-m-inputs-wrap"><div class="pc-inputs" id="pc-m-inputs"></div></div>
        <div style="margin-top:8px">
          <div class="pc-preview-label">
            <span>Preview Prompt</span>
            <small id="pc-m-status">Original</small>
          </div>
          <div class="pc-preview" id="pc-m-preview"></div>
        </div>
        <div class="pc-modal-actions">
          <button class="pc-btn pc-btn-primary" id="pc-m-copy">📋 Salin Prompt (Terisi)</button>
          <button class="pc-btn pc-btn-ghost" id="pc-m-copy-raw">Salin Original</button>
          <button class="pc-btn pc-btn-ghost" id="pc-m-reset">↺ Reset</button>
          <button class="pc-btn pc-btn-ghost" id="pc-m-fav">❤️ Favorit</button>
        </div>
      </div>
    </div>`;

    container.innerHTML = html;
    this.bindCanvasEvents();
  },

  cardHtml(p) {
    const isFav = this.favs.has(p.id);
    const hasPh = this._phTest.test(p.p);
    const preview = p.p.substring(0, 200).replace(/\n/g, ' ');
    const editBadge = hasPh ? '<span class="pc-edit-badge">✏️ Editable</span>' : '';
    return `<div class="pc-card" data-id="${this._esc(p.id)}">
      <div class="pc-card-head">
        <span class="pc-cat-badge">${this._esc(p.subcat)}</span>
        <div style="display:flex;gap:6px;align-items:center">
          ${editBadge}
          <span class="pc-source-badge">${this._esc(p.source || '')}</span>
          <button class="pc-fav-btn" data-act="fav" title="Simpan favorit">${isFav ? '❤️' : '🤍'}</button>
          <button class="pc-fav-btn" data-act="delete" title="Hapus prompt" style="color:var(--danger)">🗑</button>
        </div>
      </div>
      <h3 class="pc-card-title">${this._esc(p.t)}</h3>
      <p class="pc-card-text">${this._esc(preview)}...</p>
      <div class="pc-card-actions">
        <button class="pc-btn pc-btn-primary" data-act="open">${hasPh ? '✏️ Edit & Salin' : '👁️ Lihat & Salin'}</button>
        <button class="pc-btn pc-btn-ghost" data-act="copy">📋</button>
      </div>
    </div>`;
  },

  bindCanvasEvents() {
    const root = document.querySelector('.pc-root');
    if (!root) return;

    // Card actions
    root.querySelectorAll('.pc-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelectorAll('[data-act]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const act = btn.dataset.act;
          const item = this.build().find(x => x.id === id);
          if (!item) return;
          if (act === 'fav') {
            if (this.favs.has(id)) {
              this.favs.delete(id);
              WTS.Notify.info('Dihapus dari favorit');
            } else {
              this.favs.add(id);
              WTS.Notify.success('Disimpan ke favorit');
            }
            this._save('cat_favs', Array.from(this.favs));
            this.renderSidebar();
            this.renderCanvas();
          } else if (act === 'delete') {
            this.deletePrompt(id, item.t);
          } else if (act === 'copy') {
            this.copyText(item.p);
          } else if (act === 'open') {
            this.openModal(item);
          }
        };
      });
    });

    document.getElementById('pc-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('pc-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'pc-modal-overlay') this.closeModal();
    });
    document.getElementById('pc-m-copy')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current._filled || this.current.p);
    });
    document.getElementById('pc-m-copy-raw')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current.p, 'Prompt original disalin!');
    });
    document.getElementById('pc-m-reset')?.addEventListener('click', () => {
      if (this.current) {
        document.querySelectorAll('#pc-m-inputs input, #pc-m-inputs textarea').forEach(inp => { inp.value = ''; });
        this.updatePreview();
        WTS.Notify.info('Input direset');
      }
    });
    document.getElementById('pc-m-fav')?.addEventListener('click', () => {
      if (this.current) {
        const id = this.current.id;
        if (this.favs.has(id)) {
          this.favs.delete(id);
          WTS.Notify.info('Dihapus dari favorit');
        } else {
          this.favs.add(id);
          WTS.Notify.success('Disimpan ke favorit');
        }
        this._save('cat_favs', Array.from(this.favs));
        this.renderSidebar();
        this.renderCanvas();
      }
    });
  },

  openModal(item) {
    // Clone item, keep original prompt for reset
    this.current = JSON.parse(JSON.stringify(item));
    this.current._original = item.p;
    this.current._filled = item.p;

    document.getElementById('pc-m-cat').textContent = item.subcat;
    document.getElementById('pc-m-title').textContent = item.t;
    const meta = document.getElementById('pc-m-meta');
    if (meta) {
      const parts = [`📂 ${this._esc(item.cat)}`];
      if (item.source) parts.push(`📚 ${this._esc(item.source)}`);
      if (item.niche) parts.push(`📍 ${this._esc(item.niche)}`);
      if (item.level) parts.push(`📊 ${this._esc(item.level)}`);
      if (item.viral) parts.push(`🔥 ${this._esc(item.viral)}`);
      meta.innerHTML = parts.map(p => `<span>${p}</span>`).join('');
    }

    // Extract placeholders [like this]
    const phs = [];
    const seen = new Set();
    (item.p.match(this._phAll) || []).forEach(tok => {
      const name = tok.slice(1, -1);
      if (!seen.has(name)) { seen.add(name); phs.push(name); }
    });

    const inputsWrap = document.getElementById('pc-m-inputs-wrap');
    const inputsEl = document.getElementById('pc-m-inputs');
    const hintEl = document.getElementById('pc-m-hint');

    if (phs.length === 0) {
      // No placeholders — hide input section
      if (inputsWrap) inputsWrap.style.display = 'none';
      if (hintEl) hintEl.style.display = 'none';
    } else {
      if (inputsWrap) inputsWrap.style.display = 'block';
      if (hintEl) hintEl.style.display = 'block';
      inputsEl.innerHTML = phs.map((ph, i) => {
        const isLong = ph.length > 30 || ph.includes(',');
        const inputHtml = isLong
          ? `<textarea id="pc-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik ${this._esc(ph.substring(0, 40))}..." autocomplete="off"></textarea>`
          : `<input id="pc-ph-${i}" data-ph="${this._esc(ph)}" placeholder="Ketik di sini..." autocomplete="off">`;
        return `<div><label for="pc-ph-${i}">${this._esc(ph)}</label>${inputHtml}</div>`;
      }).join('');
    }

    this.updatePreview();
    document.getElementById('pc-modal-overlay').classList.add('open');

    // Bind input events
    document.querySelectorAll('#pc-m-inputs input, #pc-m-inputs textarea').forEach(inp => {
      inp.addEventListener('input', () => this.updatePreview());
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
          e.preventDefault();
          if (this.current) this.copyText(this.current._filled || this.current.p);
        }
      });
    });

    const first = document.querySelector('#pc-m-inputs input, #pc-m-inputs textarea');
    if (first) setTimeout(() => first.focus(), 60);
  },

  updatePreview() {
    if (!this.current) return;
    let t = this.current._original;
    let filledCount = 0;
    let totalPh = 0;

    document.querySelectorAll('#pc-m-inputs input, #pc-m-inputs textarea').forEach(inp => {
      const v = inp.value.trim();
      const token = '[' + inp.dataset.ph + ']';
      totalPh++;
      if (v) {
        t = t.split(token).join(v);
        filledCount++;
      }
    });

    this.current._filled = t;

    // Update status badge
    const status = document.getElementById('pc-m-status');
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

    // Render preview with highlighted remaining placeholders + structured tags
    const escaped = this._esc(t);
    let html = escaped;
    // Highlight structured section headers
    html = html.replace(/(=== .* ===)/g, '<span style="color:var(--accent);font-weight:700">$1</span>');
    // Highlight delimiters
    html = html.replace(/("""|'''|~~~)/g, '<span style="color:var(--warning);font-weight:700">$1</span>');
    // Highlight remaining placeholders
    html = html.replace(this._phAll, '<mark>[$1]</mark>');
    const preview = document.getElementById('pc-m-preview');
    if (preview) preview.innerHTML = html;
  },

  closeModal() {
    document.getElementById('pc-modal-overlay')?.classList.remove('open');
    this.current = null;
  },

  /* ============================================
     DELETE PROMPT
     ============================================ */
  deletePrompt(id, title) {
    WTS.Modal.confirm({
      title: '🗑 Hapus Prompt',
      message: `Yakin hapus prompt "${title}"?\n\nPrompt akan dihilangkan dari katalog. Anda bisa memulihkannya kapan saja lewat menu "Lihat Dihapus" di sidebar.\n\nCatatan: prompt yang dihapus juga akan difilter saat Export, sehingga file prompt-catalog.js baru tidak akan berisi prompt ini.`,
      confirmText: 'Hapus',
      danger: true,
      onConfirm: () => {
        this.deleted.add(id);
        this._save('cat_deleted', Array.from(this.deleted));
        // Invalidate cache so build() re-filters
        this._cache = null;
        this.renderSidebar();
        this.renderCanvas();
        WTS.Notify.success(`"${title}" dihapus. Bisa dipulihkan via "Lihat Dihapus" di sidebar.`);
      }
    });
  },

  /* ============================================
     RESTORE DELETED PROMPT
     ============================================ */
  restorePrompt(id) {
    this.deleted.delete(id);
    this._save('cat_deleted', Array.from(this.deleted));
    this._cache = null;
    this.renderSidebar();
    this.renderCanvas();
    WTS.Notify.success('Prompt dipulihkan');
  },

  /* ============================================
     SHOW DELETED PROMPTS MODAL
     ============================================ */
  showDeleted() {
    // Build full catalog (without filter) to get deleted items
    const originalBuild = this._cache;
    this._cache = null;
    const tempDeleted = this.deleted;
    this.deleted = new Set();
    const allPrompts = this.build();
    this.deleted = tempDeleted;
    this._cache = originalBuild;

    const deletedItems = allPrompts.filter(p => tempDeleted.has(p.id));

    const body = document.createElement('div');
    if (deletedItems.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:40px 20px;color:var(--text-muted)">
          <div style="font-size:48px;opacity:0.3;margin-bottom:12px">📭</div>
          <h3 style="font-size:16px;color:var(--text-secondary);margin-bottom:6px">Tidak ada prompt dihapus</h3>
          <p style="font-size:13px">Prompt yang Anda hapus akan muncul di sini. Bisa dipulihkan kapan saja.</p>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div style="margin-bottom:12px;padding:10px 12px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);border-radius:var(--radius);font-size:12px;color:#fca5a5;line-height:1.6">
          <strong>${deletedItems.length} prompt dihapus.</strong> Klik "Pulihkan" untuk mengembalikan prompt ke katalog. Prompt yang dihapus akan tetap dihilangkan saat Export (file prompt-catalog.js baru tidak akan berisi prompt ini).
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow-y:auto">
          ${deletedItems.map(p => `
            <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px">
                <div style="flex:1;min-width:0">
                  <div style="font-size:11px;color:var(--danger);font-weight:700;text-transform:uppercase;letter-spacing:0.04em">${this._esc(p.cat)} / ${this._esc(p.subcat || 'Umum')}</div>
                  <div style="font-size:13px;font-weight:600;color:var(--text-primary);margin-top:2px">${this._esc(p.t)}</div>
                </div>
                <button class="icon-btn" data-restore="${p.id}" title="Pulihkan" style="color:var(--accent);width:24px;height:24px">↺</button>
              </div>
              <div style="font-size:11px;color:var(--text-muted);font-family:var(--font-mono);max-height:60px;overflow-y:auto;white-space:pre-wrap;background:var(--bg-base);padding:6px 8px;border-radius:4px">${this._esc(p.p.substring(0, 200))}${p.p.length > 200 ? '...' : ''}</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;justify-content:flex-end">
          <button class="ghost-btn" id="dp-restore-all" style="color:var(--accent);border-color:var(--accent)">↺ Pulihkan Semua</button>
          <button class="ghost-btn" id="dp-clear-all" style="color:var(--danger);border-color:var(--danger)">🗑 Hapus Permanen</button>
        </div>
      `;
    }
    WTS.Modal.open({
      title: '🗑 Prompt Dihapus (' + deletedItems.length + ')',
      body,
      size: 'large',
    });
    // Bind restore buttons
    body.querySelectorAll('[data-restore]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.restore;
        this.restorePrompt(id);
        WTS.Modal.close();
        this.showDeleted(); // re-render
      };
    });
    const restoreAllBtn = body.querySelector('#dp-restore-all');
    if (restoreAllBtn) {
      restoreAllBtn.onclick = () => {
        WTS.Modal.confirm({
          title: 'Pulihkan Semua',
          message: 'Pulihkan SEMUA ' + deletedItems.length + ' prompt yang dihapus?',
          confirmText: 'Pulihkan Semua',
          onConfirm: () => {
            this.deleted.clear();
            this._save('cat_deleted', []);
            this._cache = null;
            this.renderSidebar();
            this.renderCanvas();
            WTS.Notify.success('Semua prompt dipulihkan');
            WTS.Modal.close();
          }
        });
      };
    }
    const clearAllBtn = body.querySelector('#dp-clear-all');
    if (clearAllBtn) {
      clearAllBtn.onclick = () => {
        WTS.Modal.confirm({
          title: 'Hapus Permanen',
          message: 'Hapus PERMANEN ' + deletedItems.length + ' prompt dari daftar? Prompt tetap ada di file original (bisa di-restore dengan reset localStorage), tapi tidak bisa dipulihkan lewat UI.',
          confirmText: 'Hapus Permanen',
          danger: true,
          onConfirm: () => {
            // Just clear the deleted tracking — prompts will stay "deleted" because next build() will re-add them
            // Actually, we want to KEEP them deleted permanently. So we keep the deleted set but clear the restore UI.
            WTS.Notify.info(deletedItems.length + ' prompt tetap dihapus permanen dari katalog.');
            WTS.Modal.close();
          }
        });
      };
    }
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
        WTS.Notify.success(msg || 'Prompt tersalin! Tempel ke ChatGPT/Gemini/Claude.');
      } catch(e) { WTS.Notify.error('Gagal menyalin'); }
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg || 'Prompt tersalin! Tempel ke ChatGPT/Gemini/Claude.')).catch(fallback);
    } else { fallback(); }
  },

  /* ============================================
     GLOBAL SEARCH (dipanggil dari header)
     ============================================ */
  setGlobalSearch(q) {
    this.state.q = q || '';
    // If current tool is catalog, re-render canvas (keep modal closed)
    if (WTS.currentTool && WTS.currentTool.category !== 'builder') {
      this.renderCanvas();
    }
  },
};

console.log('PromptCatalog loaded');
