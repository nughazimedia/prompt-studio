/* ============================================
   PROMPT STUDIO - Bank Prompt (Native)
   300+ Prompt siap pakai untuk AI
   Render langsung di canvas - tanpa iframe
   ============================================ */

WTS.Tools = WTS.Tools || {};

// === DATA: 300+ Prompt dalam 13 kategori ===
WTS.Tools.BankPrompt = {
  DATA: [
    { id:"sosmed", emoji:"📱", name:"Sosial Media", prompts:[
     {t:"Caption Instagram Jualan", p:"Buatkan 5 variasi caption Instagram untuk menjual [nama produk]. Target pembeli: [target pembeli, misal: ibu muda, mahasiswa, pekerja kantoran]. Setiap caption harus punya kalimat pembuka yang menarik perhatian, 2-3 manfaat utama produk, dan ajakan bertindak seperti DM atau klik link di bio. Gunakan bahasa santai yang akrab dan tutup dengan 5-10 hashtag relevan. Balas dalam Bahasa Indonesia."},
     {t:"Caption Instagram Personal", p:"Buatkan 3 caption Instagram untuk foto [jenis foto, misal: makan siang bersama keluarga] dengan suasana [suasana yang diinginkan, misal: hangat dan sederhana]. Gunakan gaya bahasa seolah bercerita ke teman dekat, 2-4 kalimat saja, dan akhiri dengan pertanyaan ringan supaya teman-teman mau berkomentar. Sertakan 3-5 hashtag yang natural."},
     {t:"Script TikTok 30 Detik", p:"Buatkan script video TikTok berdurasi 30 detik tentang [topik/produk]. Struktur: 3 detik pertama berisi hook yang bikin orang berhenti scroll, lalu masalah yang sering dialami penonton, solusi yang saya tawarkan, dan penutup yang mengajak follow atau beli. Tulis dalam format naskah siap baca lengkap dengan petunjuk ekspresi dan gerakan di dalam kurung. Balas dalam Bahasa Indonesia."},
     {t:"Script TikTok Storytelling", p:"Buat script video TikTok 45 detik bergaya cerita (storytelling) tentang [pengalaman atau cerita kamu]. Struktur: kalimat pembuka yang bikin penasaran, masalah atau konfliknya, cara saya mengatasinya, dan pelajaran atau pesan di akhir. Tulis sebagai naskah siap dibaca dengan penanda suasana atau ekspresi di dalam kurung, menggunakan bahasa seolah-ngobrol."},
     {t:"10 Hook Anti Scroll", p:"Buatkan 10 kalimat pembuka (hook) yang membuat orang berhenti scroll untuk konten tentang [topik]. Campur beberapa gaya: pertanyaan menggugah, fakta mengejutkan, kalimat kontroversial ringan, dan cerita potongan. Tiap hook maksimal 12 kata. Setiap hook diberi keterangan gaya dan contoh jenis konten yang cocok memakainya. Balas dalam Bahasa Indonesia."},
     {t:"Thread X (Twitter)", p:"Buatkan thread untuk X (Twitter) sebanyak [jumlah tweet, misal: 7] tentang [topik]. Tweet pertama harus bikin orang penasaran baca sampai habis, tweet berikutnya isi poin-poin bernilai yang mudah dicerna, dan tweet terakhir berisi kesimpulan plus ajakan retweet atau follow. Gunakan bahasa ringkas, tiap tweet di bawah 280 karakter, dan beri nomor seperti 1/7."},
     {t:"Post LinkedIn Profesional", p:"Buatkan postingan LinkedIn tentang [pengalaman/pencapaian/topik] untuk [profesi kamu]. Struktur: pembuka yang menyentuh atau menginspirasi, isi cerita atau insight nyata, dan penutup berupa pelajaran yang bisa diambil pembaca. Gunakan bahasa profesional tapi tetap manusiawi, panjang 150-250 kata, dan tambahkan pertanyaan di akhir untuk memancing diskusi."},
     {t:"Ide Konten 30 Hari", p:"Buatkan 30 ide konten untuk akun [jenis akun, misal: jualan skincare rumahan] di [platform, misal: Instagram] selama 30 hari. Bagi jadi 3 jenis: konten edukasi, konten hiburan/relatable, dan konten jualan halus. Untuk tiap ide tulis judul atau tema dan 1 kalimat gambaran singkat. Susun dalam tabel berisi: hari, jenis konten, judul, dan gambaran isinya."},
     {t:"Caption Giveaway", p:"Buatkan caption giveaway Instagram untuk hadiah [nama hadiah]. Sertakan: cara ikut (misal: follow, like, tag teman di komentar), keterangan pemenang akan dihubungi lewat DM, tanggal penentuan pemenang [tanggal], dan hashtag giveaway. Buat 2 versi: versi santai untuk audiens muda dan versi sopan untuk audiens umum. Tambahkan ajakan tag teman yang seru."},
     {t:"Balas Komentar Negatif", p:"Saya menerima komentar negatif di sosial media yang isinya: [tulis komentarnya]. Buatkan 3 pilihan balasan yang tetap sopan, tenang, dan menjaga nama baik: versi yang meminta maaf dan menawarkan solusi, versi yang menjelaskan dengan fakta tanpa emosi, dan versi yang mengundang bicara privat via DM. Tiap balasan maksimal 3 kalimat dan tanpa nada menyindir."},
     {t:"Bio Instagram Menjual", p:"Buatkan 5 pilihan bio Instagram untuk akun [jenis usaha/akun]. Format tiap bio: baris pertama menjelaskan apa yang saya tawarkan, baris kedua bukti atau keunggulan, baris ketiga ajakan klik link. Gunakan emoji secukupnya agar enak dibaca, tiap baris singkat dan padat, serta cocok untuk orang yang baru pertama kali mampir ke profil."},
     {t:"Caption Wisata", p:"Buatkan 3 caption Instagram untuk foto liburan di [nama tempat] dengan suasana [suasana, misal: senja yang tenang]. Buat yang satu puitis singkat, satu bercerita soal pengalaman di sana, dan satu berisi tips singkat untuk yang mau ke sana. Tambahkan 5-8 hashtag populer yang relevan dengan lokasinya."},
     {t:"Caption Kuliner", p:"Buatkan 3 caption Instagram untuk foto makanan [nama makanan/minuman] dari [nama tempat atau brand]. Versi pertama menggugah selera dengan deskripsi rasa dan tekstur, versi kedua santai jenaka, dan versi ketiga seolah merekomendasikan ke teman. Tiap caption 2-4 kalimat plus 5 hashtag kuliner yang populer."},
     {t:"Story IG Interaktif", p:"Buatkan ide 5 story Instagram interaktif untuk akun [jenis akun] agar penonton ikut berinteraksi. Gunakan fitur seperti polling, kuis, slider, dan kotak pertanyaan. Untuk tiap story tulis teks yang akan muncul di layar (singkat saja), fitur yang dipakai, dan tujuannya. Urutkan supaya membentuk rangkaian satu hari yang seru."},
     {t:"Caption Hari Besar", p:"Buatkan 3 caption Instagram untuk memperingati [hari besar, misal: Hari Kemerdekaan RI, Idul Fitri, Tahun Baru] dari akun [jenis akun/usaha]. Buat yang hangat dan mengharukan, yang ringan jenaka, dan yang berisi doa atau harapan. Panjang 2-4 kalimat, sertakan hashtag yang relevan, dan hindari kata-kata klise yang terlalu sering dipakai."},
     {t:"Reels Edukasi 60 Detik", p:"Buatkan script Reels/TikTok edukasi 60 detik tentang [topik]. Struktur: hook 3 detik, janji apa yang penonton dapatkan, 3-5 poin isi yang disampaikan cepat dan jelas, lalu penutup ajakan simpan dan bagikan. Tulis naskah siap baca dengan pembagian waktu per bagian dan saran visual sederhana di setiap bagian (misal: teks di layar, gestur tangan)."},
     {t:"Post Kenalan Brand", p:"Buatkan postingan perkenalan untuk akun sosial media baru milik [nama brand] yang menjual [produk/jasa]. Isinya: siapa kami, masalah apa yang kami pahami dari pelanggan, kenapa kami berdiri, dan apa yang pembeli bisa dapatkan. Gunakan gaya bercerita yang hangat dan jujur, 150-250 kata, plus ajakan follow untuk ikut perjalanan kami. Beri 2 pilihan versi."},
     {t:"Caption Behind The Scene", p:"Buatkan 3 caption Instagram bertema behind the scene untuk [jenis usaha/kegiatan, misal: proses pembuatan kue, persiapan event]. Tunjukkan sisi jujur, kerja keras, atau momen lucu di balik layar supaya audiens makin dekat dengan brand. Gaya bahasa santai seperti ngobrol, tiap caption 2-4 kalimat, dan tutup dengan pertanyaan atau ajakan komentar."},
     {t:"Script Podcast Intro", p:"Buatkan naskah intro podcast untuk [nama podcast] bertema [tema podcast]. Panjang 30-45 detik saat dibaca. Isinya: kalimat pembuka yang khas dan mudah diingat, pengenalan singkat podcast dan host, janji manfaat bagi pendengar, dan ajakan subscribe. Buat 2 versi: versi formal rapi dan versi santai kocak. Sertakan petunjuk nada bicara di dalam kurung."},
     {t:"Caption Motivasi Pagi", p:"Buatkan 5 caption motivasi pagi untuk sosial media yang tidak klise dan tidak lebay. Gunakan sudut pandang segar: soal memulai perlahan, gagal lalu coba lagi, atau hal kecil yang sering diremehkan. Tiap caption 1-3 kalimat dengan gaya seperti teman yang mendorong dengan tulus, plus 3 hashtag relevan dan ajakan berbagi cerita di komentar."},
     {t:"Brief Konten Endorse", p:"Buatkan brief konten endorse/kolaborasi yang akan saya kirim ke influencer untuk mempromosikan [nama produk]. Isinya: pesan utama yang harus disampaikan, 3 poin manfaat produk, hal yang boleh dan tidak boleh disebut, gaya bahasa yang diharapkan, durasi konten, dan batas waktu unggah. Susun rapi per bagian supaya mudah dibaca influencer."},
     {t:"Caption Ulasan Jujur (UGC)", p:"Buatkan 3 caption bergaya ulasan jujur ala pengguna biasa (UGC) untuk [nama produk]. Gunakan bahasa sehari-hari seolah bercerita ke teman: alasan awal mencoba, pengalaman pakai, perubahan yang dirasakan, plus sedikit kekurangan kecil biar terasa jujur. Hindari kata-kata iklan yang kaku. Tiap caption 3-5 kalimat dan akhiri dengan rekomendasi personal."},
     {t:"Ubah Konten Antar Platform", p:"Saya punya konten untuk [platform asal, misal: Instagram] berisi: [tempel teks kontennya di sini]. Ubah konten ini jadi 3 versi untuk platform berbeda: versi TikTok/Reels yang lebih cepat dan menggugah, versi X (Twitter) yang ringkas dan tajam, dan versi Facebook yang hangat untuk audiens keluarga. Pertahankan pesan utamanya di tiap versi."},
     {t:"Kalender Posting Mingguan", p:"Buatkan jadwal posting 1 minggu (7 hari) untuk akun [jenis akun] di [platform]. Untuk tiap hari tentukan: jenis konten (edukasi/hiburan/jualan/interaksi), tema spesifik, format (foto, reels, carousel, story), dan tujuan hari itu. Seimbangkan supaya tidak terasa terlalu jualan. Sajikan dalam tabel: hari, jenis, tema, format, dan tujuan."}
    ]},
    { id:"tulis", emoji:"✍️", name:"Penulisan & Blog", prompts:[
     {t:"Artikel Blog SEO", p:"Tulis artikel blog berbahasa Indonesia sepanjang [jumlah kata, misal: 1000] kata dengan kata kunci utama [kata kunci]. Struktur: judul menarik yang memuat kata kunci, pembuka yang menyentuh masalah pembaca, subjudul-subjudul yang rapi, isi yang membahas tuntas dengan contoh nyata, dan kesimpulan dengan ajakan bertindak. Tulis dengan gaya mengalir, mudah dipahami pemula, dan bebas istilah teknis berlebihan."},
     {t:"Kerangka Artikel", p:"Buatkan kerangka (outline) artikel tentang [topik]. Sertakan: judul sementara, tujuan artikel, pembaca target, 5-8 poin utama yang akan dibahas berikut sub-poinnya, data atau contoh apa yang bisa dimasukkan di tiap bagian, dan arah kesimpulannya. Kerangka ini akan saya pakai sebagai peta menulis supaya tidak bingung mulai dari mana."},
     {t:"Paragraf Pembuka Menarik", p:"Buatkan 5 pilihan paragraf pembuka untuk artikel tentang [topik]. Campur gaya: cerita pendek relatable, pertanyaan yang menggelitik, fakta atau angka mengejutkan, skenario masalah yang dialami pembaca, dan pernyataan berani. Tiap pembuka 3-4 kalimat dan langsung membuat pembaca penasaran lanjut ke paragraf berikutnya. Tulis dalam Bahasa Indonesia."},
     {t:"Kesimpulan yang Kuat", p:"Buatkan 3 pilihan paragraf penutup untuk artikel dengan poin-poin berikut: [ringkas poin-poin artikelmu]. Versi pertama merangkum dan mengajak bertindak, versi kedua mengajukan pertanyaan reflektif ke pembaca, dan versi ketiga mengangkat visi atau harapan ke depan. Tiap penutup 3-5 kalimat, tanpa mengulang kalimat yang sama persis dari isi artikel."},
     {t:"10 Judul Menggoda", p:"Buatkan 10 pilihan judul untuk artikel/konten tentang [topik]. Campur berbagai gaya judul: angka atau listicle, pertanyaan, cara (how to), kesalahan umum, panduan pemula, dan sudut pandang unik. Hindari judul clickbait yang menipu, tapi pastikan tiap judul memancing rasa penasaran. Beri keterangan gaya apa di tiap judulnya."},
     {t:"Ringkas Tulisan Panjang", p:"Ringkas tulisan berikut menjadi [panjang hasil, misal: 150 kata] tanpa kehilangan poin penting: [tempel tulisan panjangmu di sini]. Pertahankan ide utama, angka atau data penting, dan nada asli penulisnya. Setelah ringkasan, buat daftar 3-5 poin kunci dalam bentuk bullet agar mudah dibaca sekilas. Tulis dalam Bahasa Indonesia."},
     {t:"Perbaiki Tata Bahasa", p:"Perbaiki tulisan berikut agar ejaan, tanda baca, dan tata bahasanya benar sesuai kaidah Bahasa Indonesia yang baik: [tempel tulisanmu]. Setelah versi perbaikan, buat daftar ringkas kesalahan yang paling sering saya lakukan beserta contoh cara memperbaikinya, supaya ke depan tulisan saya sudah lebih rapi dari awal."},
     {t:"Ubah Gaya Bahasa", p:"Ubah tulisan berikut menjadi [pilih: lebih formal untuk keperluan resmi / lebih santai untuk media sosial]: [tempel tulisanmu]. Pertahankan semua isi dan maksud aslinya, cukup sesuaikan pilihan kata, struktur kalimat, dan nadanya. Beri 1 versi hasil dan 3 saran singkat kapan gaya seperti itu paling cocok dipakai."},
     {t:"Sederhanakan Bahasa", p:"Sederhanakan tulisan berikut supaya bisa dipahami orang yang baru pertama kali mendengar topik ini, tanpa mengurangi keakuratannya: [tempel tulisanmu]. Ganti istilah sulit dengan bahasa sehari-hari, pecah kalimat panjang jadi kalimat pendek, dan gunakan analogi sederhana bila membantu. Target pembaca: [misal: anak SMA, orang awam, orang tua]."},
     {t:"Perpanjang Paragraf", p:"Perpanjang paragraf berikut menjadi sekitar [jumlah kata, misal: 300] kata dengan menambahkan contoh konkret, penjelasan sebab-akibat, dan sudut pandang tambahan: [tempel paragrafmu]. Jangan mengulang isi yang sama dengan kata berbeda, tapi benar-benar tambah materi baru yang relevan. Jaga agar gaya dan nada tulisannya tetap konsisten dengan aslinya."},
     {t:"Artikel Listicle", p:"Tulis artikel listicle dengan judul [judul, misal: 7 Cara Hemat Bulanan yang Benar-Benar Jalan] untuk pembaca [target pembaca]. Isi 7 poin: tiap poin punya subjudul menarik, penjelasan 3-5 kalimat, dan contoh nyata atau langkah praktis. Pembuka 2-3 kalimat dan penutup merangkum plus ajakan mencoba. Total sekitar [jumlah kata] kata dalam Bahasa Indonesia."},
     {t:"Artikel Panduan (How-to)", p:"Tulis artikel panduan langkah demi langkah tentang cara [tugas yang ingin diajarkan] untuk pemula total. Struktur: apa yang pembaca butuhkan sebelum mulai, langkah-langkah bernomor dari awal sampai selesai (tiap langkah ada penjelasan dan tips menghindari kesalahan umum), cara mengecek hasilnya berhasil, dan solusi bila ada langkah yang gagal. Gaya bahasa sabar dan mendampingi."},
     {t:"Artikel Ulas Produk", p:"Tulis artikel ulasan jujur tentang [nama produk] untuk pembaca yang sedang ragu mau beli atau tidak. Struktur: masalah apa yang produk ini mau selesaikan, pengalaman memakai secara umum, kelebihan (minimal 3), kekurangan (jujur minimal 2), cocok untuk siapa dan tidak cocok untuk siapa, lalu kesimpulan rekomendasi. Nada netral dan dapat dipercaya, bukan seperti iklan."},
     {t:"Cerita Brand (Tentang Kami)", p:"Tulis halaman Tentang Kami untuk website [nama usaha] yang menjual [produk/jasa]. Ceritakan: awal mula berdiri (boleh fiksi ringan berdasarkan info ini: [ceritakan asal-usulnya]), masalah pelanggan yang ingin diselesaikan, nilai atau prinsip yang dipegang, dan janji kepada pelanggan. Gaya hangat, jujur, dan manusiawi sepanjang 200-300 kata, diakhiri ajakan mencoba produk."},
     {t:"Siaran Pers", p:"Tulis siaran pers (press release) tentang [berita, misal: peluncuran produk baru, acara, pencapaian perusahaan] untuk [nama organisasi]. Format standar: judul kuat, lead paragraf yang menjawab siapa-apa-kapan-di mana-mengapa, detail penting di paragraf berikutnya, kutipan dari [nama pejabat/jabatan], dan info kontak media di akhir. Bahasa formal, objektif, dan siap kirim ke media."},
     {t:"Newsletter Mingguan", p:"Buatkan draft newsletter mingguan untuk pelanggan [jenis bisnis] dengan isi: sapaan hangat personal, 1 topik utama menarik tentang [topik utama], 2-3 rekomendasi atau info singkat lain, dan penutup dengan ajakan ringan. Suasana seperti email dari teman yang peduli, bukan promosi kaku. Panjang 200-300 kata dan beri pilihan subjek email yang bikin penasaran buka."},
     {t:"Artikel Opini", p:"Tulis artikel opini sepanjang [jumlah kata] kata dengan pendirian bahwa [pendapatmu tentang isu]. Struktur: pembuka yang menarik perhatian, konteks masalah, 3 argumen utama yang didukung logika dan contoh, pengakuan terhadap pandangan berlawanan beserta bantahannya, dan penutup dengan ajakan berpikir. Nada tegas tapi tetap sopan dan tidak menghina pihak lain."},
     {t:"FAQ Produk", p:"Buatkan 12 pertanyaan yang paling sering ditanyakan calon pembeli [produk/jasa] beserta jawabannya. Kelompokkan menjadi: pertanyaan sebelum membeli, pertanyaan cara pakai, dan pertanyaan setelah pembelian (garansi, retur, bantuan). Jawaban singkat 2-4 kalimat, ramah, dan langsung menyelesaikan kekhawatiran. Info produk saya: [jelaskan produkmu]."},
     {t:"Deskripsi Wisata", p:"Tulis deskripsi destinasi wisata [nama tempat] sepanjang 250-350 kata untuk website atau blog perjalanan. Isi: daya tarik utama, suasana yang bisa dirasakan, aktivitas yang bisa dilakukan, waktu terbaik berkunjung, dan tips singkat. Gunakan bahasa yang menggugah imajinasi sehingga pembaca seolah sudah berada di sana, lalu diakhiri ajakan merencanakan kunjungan."},
     {t:"Format Wawancara Q&A", p:"Buatkan format tanya-jawab (Q&A) sepanjang 8 pertanyaan dan jawaban untuk artikel tentang [orang/topik yang diwawancarai]. Pertanyaannya berjenjang dari perkenalan ringan, pengalaman dan keahlian, tantangan yang pernah dihadapi, sampai saran untuk pembaca. Jawaban ditulis seolah dijawab langsung oleh narasumber dengan gaya jujur dan inspiratif."},
     {t:"Parafrase Orisinal", p:"Tulis ulang teks berikut dengan kalimat yang benar-benar baru agar orisinal dan tidak mirip aslinya, namun maksudnya tetap sama: [tempel teksmu]. Ubah struktur kalimat, pilihan kata, dan urutan penyampaian idenya. Setelah hasil parafrase, jelaskan singkat apa saja yang saya ubah supaya saya bisa belajar menulis ulang dengan baik. Tulis dalam Bahasa Indonesia."}
    ]},
    { id:"bisnis", emoji:"💼", name:"Bisnis & Marketing", prompts:[
     {t:"Ide Nama Brand", p:"Buatkan 20 ide nama brand untuk usaha [jenis usaha] dengan karakter [karakter yang diinginkan, misal: modern, hangat, premium, lucu]. Kelompokkan jadi: nama pendek 1 kata, nama gabungan 2 kata, dan nama dengan awalan/akhiran unik. Tiap nama diberi keterangan singkat makna atau filosofinya. Beri juga saran domain .com atau .id yang mungkin cocok untuk kandidat terbaik."},
     {t:"Tagline & Slogan", p:"Buatkan 15 pilihan tagline untuk [nama brand] yang menjual [produk/jasa]. Tagline harus: singkat maksimal 6 kata, mudah diingat, dan menjelaskan keunggulan atau janji utama brand. Campur gaya: emosional, fungsional, dan yang mengajak bertindak. Urutkan dari yang paling kuat menurutmu dan jelaskan alasan 3 teratas dalam 1 kalimat per tagline."},
     {t:"USP Keunggulan Utama", p:"Bantu saya merumuskan unique selling proposition (USP) untuk usaha saya. Data usaha: produk/jasa [jelaskan produk], target pelanggan [jelaskan target], pesaing utama [sebutkan bila ada], dan hal yang paling saya banggakan [jelaskan]. Buatkan 5 alternatif rumusan USP dalam 1-2 kalimat yang langsung menjawab: kenapa pelanggan harus memilih saya dan bukan pesaing."},
     {t:"Customer Persona", p:"Buatkan 2 customer persona yang detail untuk produk [nama produk/jasa]. Untuk tiap persona tulis: nama panggilan fiktif, usia dan pekerjaan, rutinitas harian, masalah atau kebutuhan yang mereka hadapi, kendala yang membuat mereka ragu membeli, media sosial yang mereka pakai, dan kalimat batin yang sering mereka pikirkan. Sajikan rapi per bagian seperti kartu karakter."},
     {t:"Analisis SWOT", p:"Lakukan analisis SWOT untuk usaha saya: [jelaskan usahamu, produknya, dan kondisi saat ini]. Untuk tiap bagian (kekuatan, kelemahan, peluang, ancaman) beri minimal 4 poin yang spesifik dan jujur, bukan umum. Setelah analisis, tulis 5 rekomendasi langkah prioritas 3 bulan ke depan yang memanfaatkan kekuatan dan peluang sekaligus menambal kelemahan."},
     {t:"Riset Ringan Kompetitor", p:"Buatkan kerangka riset kompetitor untuk usaha [jenis usaha] di [lokasi/pasar]. Sertakan: daftar 8-10 jenis informasi yang harus saya kumpulkan dari tiap kompetitor (harga, produk unggulan, promosi, ulasan pelanggan, dan lainnya), cara mengumpulkannya dengan mudah dan gratis, tabel perbandingan siap isi, dan indikator yang menunjukkan celah pasar yang bisa saya ambil."},
     {t:"Elevator Pitch 30 Detik", p:"Buatkan 3 versi elevator pitch 30 detik (sekitar 70-90 kata) untuk memperkenalkan [nama usaha/ide bisnis] ke calon mitra atau investor. Struktur tiap versi: masalah yang nyata, solusi saya, bukti atau keunggulan, dan apa yang saya harapkan dari lawan bicara. Versi 1 untuk konteks formal, versi 2 untuk ngobrol santai, versi 3 untuk pesan singkat WhatsApp."},
     {t:"Iklan Facebook & Instagram", p:"Buatkan iklan Facebook/Instagram untuk [nama produk] dengan penawaran [penawaran, misal: diskon 30%, gratis ongkir]. Buat 3 set iklan, tiap set berisi: 3 pilihan headline maksimal 8 kata, teks utama iklan 3-5 kalimat dengan hook kuat, dan call-to-action yang jelas. Target audiens: [jelaskan target]. Nada iklan: [pilih: hangat, seru, eksklusif, mendesak]."},
     {t:"Iklan Google (Search Ads)", p:"Buatkan 3 set iklan Google Search untuk kata kunci [kata kunci yang dicari orang]. Tiap set berisi: 3 headline maksimal 30 karakter, 2 deskripsi maksimal 90 karakter, dan saran URL tampilan. Highlight keunggulan [keunggulan utama] dan sertakan ajakan yang jelas. Jelaskan juga 1 kalimat per set: jenis pencari seperti apa yang paling cocok melihat iklan itu."},
     {t:"Sales Letter", p:"Tulis sales letter panjang untuk [nama produk] yang memecahkan masalah [masalah pelanggan]. Struktur terbukti: judul dengan janji besar, cerita pembuka yang bikin pembaca merasa dipahami, penggalian masalah, perkenalan solusi, 5 manfaat dengan penjelasan, bukti dan jaminan, penawaran harga dengan membandingkan nilainya, urgensi yang etis, dan penutup ajakan beli. Target pembaca: [jelaskan target]."},
     {t:"Copy Landing Page", p:"Buatkan naskah lengkap landing page untuk [produk/jasa]. Tulis per bagian: hero (headline, subheadline, CTA), bagian masalah, bagian solusi, 6 manfaat, cara kerja 3 langkah, testimoni contoh 3 buah, FAQ 5 pertanyaan, dan bagian penutup CTA. Untuk tiap bagian sertakan catatan singkat tentang tujuan bagian tersebut supaya desainer paham konteksnya."},
     {t:"Email Marketing 5 Email", p:"Buatkan rangkaian 5 email marketing untuk calon pelanggan [produk] yang baru mendaftar tapi belum membeli. Email 1: sambutan dan cerita brand. Email 2: masalah yang dipecahkan produk. Email 3: bukti dan testimoni. Email 4: penawaran dengan batas waktu. Email 5: penawaran terakhir sebelum tutup. Tiap email: subjek menggoda, isi 100-180 kata, dan satu CTA saja."},
     {t:"Ide Promo & Diskon", p:"Buatkan 15 ide promo untuk [jenis usaha] yang tidak selalu soal potongan harga, supaya margin tidak tergerus. Contoh arah: bonus, bundling, program loyalitas, giveaway, diskon berjenjang, dan promo momen khusus. Tiap ide tulis: nama promo, cara kerjanya, syarat sederhana, dan perkiraan efeknya terhadap penjualan. Tandai 3 ide yang paling cocok untuk usaha pemula."},
     {t:"Business Plan Singkat", p:"Buatkan business plan singkat 1 halaman untuk usaha [jelaskan ide usahamu]. Bagian: ringkasan ide, masalah dan solusi, target pasar beserta perkiraan ukurannya, model penghasilan dan harga, strategi pemasaran 3 kanal utama, perkiraan biaya bulanan, target 6 bulan pertama, dan risiko terbesar plus rencana menghadapinya. Sajikan padat, jelas, dan langsung bisa dipakai presentasi."},
     {t:"Ide Bisnis Modal Kecil", p:"Buatkan 10 ide bisnis dengan modal di bawah [jumlah modal, misal: 1 juta rupiah] yang bisa dijalankan dari [lokasi kerja, misal: rumah] dengan skill [skill yang kamu punya]. Tiap ide tulis: gambaran singkat, perkiraan modal rinci, cara mendapat pelanggan pertama, dan potensi penghasilan bulanan realistis. Urutkan dari yang paling cepat menghasilkan uang."},
     {t:"Rencana Peluncuran Produk", p:"Buatkan rencana peluncuran (launching) produk [nama produk] selama 2 minggu. Bagi jadi 3 fase: pemanasan (teaser dan daftar tunggu), hari peluncuran (konten utama, promo pembuka, live), dan pasca-luncur (minta testimoni, jawab pertanyaan, dorong ulasan). Untuk tiap fase tulis: tanggal relatif, aktivitas harian, konten yang dibutuhkan, dan target hasilnya."},
     {t:"Proposal Kerja Sama", p:"Tulis draft proposal kerja sama kepada [nama calon mitra/perusahaan] untuk rencana [bentuk kerja sama, misal: reseller, sponsor acara, kolaborasi konten]. Isi: perkenalan singkat usaha saya, mengapa mereka cocok bekerja sama dengan saya, bentuk kerja sama yang saya tawarkan beserta manfaat untuk mereka, skema sederhana, dan langkah berikutnya. Nada profesional, percaya diri, dan to the point."},
     {t:"Script Iklan Video 30 Detik", p:"Buatkan script iklan video 30 detik untuk [nama produk]. Format: 0-3 detik hook visual dan kalimat pembuka, 3-15 detik masalah lalu perkenalan produk, 15-25 detik demo manfaat dengan bukti, 25-30 detik penawaran dan CTA. Tulis dalam 2 kolom: kolom visual (apa yang tampil di layar) dan kolom narasi/teks. Gaya: [pilih: mengharukan, kocak, cepat, mewah]."},
     {t:"Survei Riset Pelanggan", p:"Buatkan kuesioner survei 10 pertanyaan untuk memahami pelanggan [produk/jasa]. Campuran jenis: pilihan ganda, skala 1-10, dan 2 pertanyaan terbuka. Topik yang harus terjawab: dari mana mereka tahu kami, apa yang membuat mereka membeli, apa keluhan terbesar, dan apa yang bikin mereka merekomendasikan ke teman. Tambahkan tips singkat cara menyebarkan surveinya."},
     {t:"Strategi Harga", p:"Bantu saya menentukan harga untuk [produk/jasa]. Data: biaya bahan/produksi per unit [isi biaya], biaya operasional bulanan [isi], harga pesaing [isi bila tahu], dan target margin [isi, misal: 30 persen]. Jelaskan dengan angka: perhitungan harga pokok, 3 opsi harga dengan kelebihan-kekurangannya, strategi bundling yang menaikkan nilai transaksi, dan kesalahan penetapan harga yang harus dihindari."},
     {t:"Kalender Promosi Bulanan", p:"Buatkan kalender promosi 1 bulan untuk [jenis usaha] di bulan [bulan, misal: Maret]. Cari momen yang relevan (misal: tanggal gajian, hari besar nasional, momen komunitas) lalu rencanakan promo di tanggal-tanggal tersebut. Untuk tiap promo tulis: tanggal, nama promo, mekanisme singkat, konten yang perlu disiapkan, dan target hasil. Sajikan dalam tabel yang rapi."}
    ]},
    { id:"email", emoji:"📧", name:"Email & Surat", prompts:[
     {t:"Email Penawaran Kerja Sama", p:"Tulis email penawaran kerja sama kepada [nama perusahaan/klien] untuk [bentuk kerja sama]. Isi: perkenalan singkat 2 kalimat, mengapa email ini relevan untuk mereka (sebutkan manfaat untuk pihak mereka, bukan untuk saya), bentuk kerja sama yang ditawarkan secara ringkas, dan ajakan bertemu atau call singkat. Panjang maksimal 200 kata, sertakan subjek email yang jelas, nada profesional yang tidak kaku."},
     {t:"Follow-up Email Sopan", p:"Saya sudah mengirim email ke [nama penerima] pada [tanggal] tentang [perihal] tapi belum ada balasan. Buatkan follow-up email yang sopan, singkat, dan tidak menyalahkan. Isinya: mengingatkan konteks email sebelumnya, mengulang poin utama dalam 1-2 kalimat, menawarkan fleksibilitas waktu, dan memudahkan mereka membalas. Beri 2 versi: versi pertama yang santai dan versi kedua yang lebih tegas namun tetap hormat."},
     {t:"Email Permohonan Izin/Cuti", p:"Tulis email permohonan izin tidak masuk kerja pada [tanggal] karena [alasan]. Isi: permohonan maaf atas pemberitahuan mendadak bila mendadak, jangka waktu ketidakhadiran yang jelas, rencana serah terima tugas ke [nama rekan] supaya pekerjaan tetap jalan, dan kesediaan dihubungi untuk hal mendesak. Nada profesional dan bertanggung jawab. Beri juga versi singkat untuk chat WhatsApp ke atasan."},
     {t:"Email Komplain Masalah", p:"Tulis email komplain tentang [masalah yang dialami, misal: barang rusak, layanan lambat] kepada [nama perusahaan]. Isi: kronologi singkat dan jelas, nomor pesanan atau bukti [isi detail], dampak yang saya alami, solusi yang saya harapkan (sebutkan pilihan solusi yang wajar), dan batas waktu respons yang masuk akal. Nada tegas, tenang, dan berdasarkan fakta tanpa nada marah berlebihan."},
     {t:"Balasan Komplain Pelanggan", p:"Saya menerima komplain dari pelanggan bernama [nama] tentang [masalah]. Buatkan balasan email yang: meminta maaf dengan tulus tanpa terkesan formalitas, mengulang masalahnya untuk menunjukkan saya paham, menjelaskan langkah perbaikan yang konkret dengan waktu yang jelas, memberi kompensasi [kompensasi, misal: voucher, penggantian], dan menutup dengan komitmen perbaikan. Nada hangat dan manusiawi."},
     {t:"Email Penagihan Pembayaran", p:"Tulis email penagihan pembayaran invoice nomor [nomor invoice] senilai [jumlah] yang jatuh tempo pada [tanggal]. Buat 3 versi berjenjang: versi pengingat ramah sebelum jatuh tempo, versi setelah lewat 7 hari yang lebih tegas tapi tetap sopan, dan versi final yang menyinggung konsekuensi administratif tanpa mengancam. Tiap versi sertakan cara pembayaran dan kontak bila ada kendala."},
     {t:"Email Terima Kasih", p:"Tulis email ucapan terima kasih kepada [nama penerima] karena [alasan, misal: membantu proyek, jadi narasumber, kerja sama yang menyenangkan]. Isi 3-4 kalimat: sebutkan konkret apa yang mereka bantu dan dampaknya, ungkapkan apresiasi yang tulus, dan tutup dengan harapan menjaga hubungan baik ke depan. Nada hangat dan personal, bukan template kaku. Sertakan pilihan subjek email yang hangat."},
     {t:"Email Pengumuman Internal", p:"Tulis email pengumuman internal ke seluruh tim tentang [pengumuman, misal: jadwal baru, kebijakan, acara kantor]. Struktur: pembuka yang jelas, isi pengumuman dengan poin-poin rapi, tanggal efektif berlakunya, tindakan yang perlu dilakukan karyawan, dan siapa yang bisa dihubungi untuk bertanya. Bahasa jelas tanpa istilah rumit, dan beri 2 pilihan subjek email yang informatif."},
     {t:"Email Minta Testimoni", p:"Tulis email kepada pelanggan [nama] yang baru saja selesai menggunakan [produk/jasa] untuk meminta testimoni. Isi: terima kasih atas kepercayaannya, alasan testimoni mereka sangat berarti bagi usaha kecil seperti kami, panduan mudah tentang apa saja yang bisa ditulis (2-3 pertanyaan pemandu), dan permintaan izin untuk mempublikasikan. Buat terasa seperti pribadi, bukan blast massal, maksimal 150 kata."},
     {t:"Email Perkenalan Klien Baru", p:"Tulis email perkenalan ke klien baru [nama]. Isi: sapaan hangat, perkenalan singkat diri dan perusahaan, ringkasan bagaimana kami bisa membantu kebutuhan mereka tentang [area kebutuhan], 3 poin layanan utama, dan ajakan diskusi awal tanpa memaksa. Tutup dengan data kontak. Panjang 150-200 kata, nada profesional yang ramah, dan subjek email yang tidak terkesan spam."},
     {t:"Email Ubah Jadwal Rapat", p:"Tulis email untuk memindahkan jadwal rapat tentang [agenda] yang semula [tanggal lama] menjadi [tanggal baru, jam baru]. Isi: permintaan maaf singkat atas perubahan, alasan yang jujur namun ringkas, konfirmasi jadwal baru, dan permintaan balasan bila jadwal baru merepotkan mereka. Tawarkan alternatif bila tidak cocok. Singkat, sopan, dan mudah dibaca sambil berjalan."},
     {t:"Email Permohonan Sponsor", p:"Tulis email permohonan sponsor kepada [nama perusahaan] untuk acara [nama acara] pada [tanggal] yang dihadiri [perkiraan jumlah dan jenis audiens]. Isi: pengenalan acara dan demografi audiensnya, mengapa sponsor cocok dengan brand mereka, paket sponsor yang tersedia beserta keuntungan eksposur, dan ajakan diskusi lanjutan. Sertakan angka yang meyakinkan bila ada, nada profesional dan percaya diri."},
     {t:"Surat Resign Profesional", p:"Tulis surat pengunduran diri profesional untuk posisi [posisi] di [nama perusahaan], tanggal terakhir kerja [tanggal, biasanya 30 hari setelah surat]. Isi: pernyataan resign yang jelas, ucapan terima kasih atas kesempatan dan pembelajaran, permintaan maaf bila ada kesalahan selama bekerja, komitmen membantu transisi dan serah terima, serta harapan tetap terhubung. Nada positif tanpa menyalahkan siapa pun."},
     {t:"Balasan Terima/Tolak Tawaran", p:"Buatkan 2 versi balasan atas tawaran [jenis tawaran, misal: pekerjaan, kerja sama, harga]: versi menerima dengan ucapan terima kasih, konfirmasi poin kesepakatan, dan pertanyaan langkah berikutnya; serta versi menolak dengan sopan yang menghargai tawaran, memberi alasan umum tanpa menjelekkan, dan membuka pintu untuk kesempatan lain. Keduanya singkat dan tetap menjaga hubungan baik."},
     {t:"Email Minta Referensi", p:"Tulis email kepada [nama mantan atasan/dosen] meminta surat referensi untuk [keperluan, misal: melamar kerja, beasiswa]. Isi: sapaan hormat, kabar singkat, alasan meminta bantuan mereka dan mengapa pendapat mereka berarti, detail keperluan dan batas waktu, serta penawaran mengirim CV dan info pendukung supaya mereka mudah menulis. Buat mudah untuk bilang ya, dan sopan bila mereka berhalangan."},
     {t:"Newsletter Bisnis Bulanan", p:"Buatkan newsletter bulanan untuk pelanggan [jenis bisnis]. Isi: sapaan pembuka hangat, 1 cerita atau update menarik dari bisnis kami, produk atau layanan unggulan bulan ini dengan alasan kenapa layak dicoba, 1 tips bermanfaat terkait bidang kami, dan info promo [promo]. Suasana seperti kabar dari teman yang punya usaha, 250-350 kata, plus 3 pilihan subjek email."},
     {t:"Surat Undangan Resmi", p:"Tulis surat undangan resmi untuk [jenis acara] yang diselenggarakan [penyelenggara] pada [hari, tanggal, jam] di [tempat/tautan online]. Struktur surat resmi Indonesia: pembuka, nomor dan lampiran bila perlu, perihal, alamat tujuan, salam, isi undangan dengan detail lengkap, penutup permohonan kehadiran, dan tanda tangan. Bahasa baku sesuai kaidah surat resmi, tanpa singkatan tidak resmi."},
     {t:"Email Minta Maaf ke Klien", p:"Tulis email permintaan maaf kepada klien [nama] karena [kesalahan, misal: keterlambatan pengiriman, kesalahan administrasi]. Isi: permintaan maaf langsung tanpa banyak alasan, pengakuan dampak yang mereka alami, solusi atau kompensasi yang konkret dengan tenggat, langkah pencegahan agar tidak terulang, dan ajakan berbicara langsung bila mereka ingin diskusi lebih lanjut. Nada tulus dan bertanggung jawab."},
     {t:"Pesan WhatsApp Bisnis Sopan", p:"Buatkan 6 pesan singkat WhatsApp untuk situasi bisnis: menyapa calon pelanggan baru, menawarkan produk tanpa terkesan memaksa, mengingatkan pembayaran yang belum lunas, menyampaikan keterlambatan pengiriman, mengucapkan terima kasih setelah transaksi, dan menghubungi kembali pelanggan lama. Tiap pesan maksimal 3 kalimat, sopan, hangat, dan cocok untuk UMKM Indonesia."}
    ]},
    { id:"belajar", emoji:"🎓", name:"Belajar & Pendidikan", prompts:[
     {t:"Jelaskan Pakai Analogi", p:"Jelaskan konsep [konsep/materi yang sulit] menggunakan 3 analogi berbeda dari kehidupan sehari-hari orang Indonesia (misal: warung, mengendarai motor, memasak nasi). Untuk tiap analogi: mulai dari pengalaman yang familier, hubungkan ke konsepnya, lalu sebutkan batasan analogi itu (di mana analoginya tidak persis sama). Tutup dengan definisi formal singkat dalam 1 kalimat. Bahasa Indonesia sederhana."},
     {t:"Penjelasan untuk Anak SD", p:"Jelaskan [topik] seolah ke anak kelas 5 SD yang penasaran. Gunakan kata-kata yang semua anak kenal, kalimat pendek, analogi mainan atau kegiatan sekolah, dan sesekali ajak bertanya seperti bercerita. Hindari istilah teknis; kalau terpaksa dipakai, langsung jelaskan dengan cara sederhana. Panjang 200-300 kata dan akhiri dengan 1 pertanyaan menarik untuk memancing rasa ingin tahu mereka."},
     {t:"Ringkasan Materi", p:"Ringkas materi berikut menjadi catatan belajar yang enak dibaca: [tempel materimu]. Formatnya: 5-8 poin inti dengan kalimat pendek, istilah penting beserta definisi singkatnya, 2 contoh soal atau kasus, dan 3 hal yang paling sering keluar di ujian. Gunakan poin-poin dan tabel bila membantu. Pastikan semua konsep kunci tidak ada yang terlewat."},
     {t:"Kuis Pilihan Ganda", p:"Buatkan kuis pilihan ganda [jumlah soal, misal: 15] soal tentang [materi] untuk [jenjang, misal: siswa kelas 8 SMP]. Tiap soal: 4 pilihan (A-D), jawaban benar, dan penjelasan singkat kenapa jawabannya benar. Sebar tingkat kesulitan: 40 persen mudah, 40 persen sedang, 20 persen sulit yang menantang. Buat soal sedang dan sulit dengan jebakan logis yang umum, bukan soal menghafal saja."},
     {t:"Latihan Soal + Kunci", p:"Buatkan paket latihan soal [jumlah soal] tentang [materi] dalam 2 bagian: bagian soal (tanpa jawaban supaya bisa dikerjakan sungguhan) dan bagian kunci jawaban dengan pembahasan langkah demi langkah. Campur jenis soal: pilihan ganda, isian singkat, dan 2 soal uraian. Tingkatkan kesulitannya secara bertahap dari soal pemanasan sampai soal penantang."},
     {t:"Flashcard Hafalan", p:"Buatkan set flashcard untuk menghafal [topik, misal: kosakata bahasa Inggris, rumus kimia, istilah anatomi]. Format tabel 2 kolom: kolom pertanyaan dan kolom jawaban singkat. Buat [jumlah, misal: 30] kartu yang berjenjang dari dasar ke lanjutan, lalu tambahkan 5 kartu pengecoh berisi kesalahan yang sering terjadi. Akhiri dengan cara pakai flashcard metode pengulangan berjarak (spaced repetition) yang sederhana."},
     {t:"Jadwal Belajar Ujian", p:"Buatkan jadwal belajar [jumlah hari, misal: 14] hari menghadapi ujian [nama ujian]. Data saya: mata pelajaran yang diujikan [sebutkan], kelemahan saya [jelaskan], waktu belajar yang tersedia per hari [isi jam]. Susun per hari: topik apa, berapa lama, teknik belajarnya (baca, latihan soal, ajari ulang), dan hari peninjauan ulang. Sisakan hari ringan sebelum ujian dan jadwal istirahat yang realistis."},
     {t:"Teknik Menghafal Cepat", p:"Buatkan rencana menghafal [materi yang harus dihafal] menggunakan minimal 4 teknik berbeda: akronim atau jembatan keledai, cerita penghubung, lokasi imajiner (memory palace) dengan contoh penerapannya, dan lagu/rhythm. Untuk tiap teknik tunjukkan penerapan langsung pada materiku, lalu rekomendasikan teknik mana yang paling cocok untuk jenis materi ini beserta alasannya."},
     {t:"Tabel Perbandingan", p:"Buatkan tabel perbandingan antara [konsep A] dan [konsep B] berdasarkan aspek: definisi, cara kerja, kelebihan, kekurangan, contoh penerapan di Indonesia, dan kapan sebaiknya dipilih. Setelah tabel, tulis 3 kalimat kesimpulan yang menjelaskan perbedaan paling mendasar, dan 1 kalimat bimbingan untuk memilih sesuai kebutuhan. Bahasa ringkas yang mudah diingat saat ujian."},
     {t:"Peta Konsep Teks", p:"Buatkan peta konsep (mind map dalam bentuk teks bertingkat) untuk [topik/materi]. Mulai dari topik utama, pecah jadi 4-6 cabang besar, lalu tiap cabang punya 2-4 sub-cabang dengan kata kunci singkat. Gunakan indentasi dan simbol sederhana (misal: garis bercabang) supaya strukturnya jelas. Tambahkan catatan hubungan antar cabang bila ada keterkaitan penting."},
     {t:"Feedback & Perbaikan Esai", p:"Beri masukan untuk esai saya berikut: [tempel esaimu]. Analisis dari 4 sisi: kejelasan argumen dan alurnya, kekuatan pembuka dan penutup, penggunaan bukti atau contoh, serta tata bahasa. Untuk tiap sisi sebutkan yang sudah bagus dulu, lalu yang perlu diperbaiki dengan contoh perbaikan konkret. Tutup dengan versi paragraf yang paling lemah setelah ditulis ulang olehmu."},
     {t:"Kerangka Esai", p:"Buatkan kerangka esai tentang [topik esai] untuk [keperluan, misal: tugas sekolah, lomba, beasiswa]. Struktur: tesis atau gagasan utama dalam 1 kalimat, 3 argumen pendukung beserta jenis bukti yang bisa dipakai untuk masing-masing, 1 argumen tandingan dan cara membantahnya, serta arah penutup. Tambahkan saran pembuka yang kuat: 3 alternatif kalimat pertama."},
     {t:"Rumusan Masalah Penelitian", p:"Bantu merumuskan penelitian saya. Topik: [topik penelitian], jenjang: [skripsi/tesis/karya ilmiah sekolah]. Buatkan: latar belakang singkat 1 paragraf, 3 alternatif judul penelitian, rumusan masalah 2-3 butir, tujuan penelitian yang selaras, dan hipotesis bila relevan. Jelaskan juga secara singkat metode yang lazim untuk topik ini (kualitatif atau kuantitatif) beserta alasannya."},
     {t:"Outline Proposal Skripsi", p:"Buatkan kerangka lengkap proposal skripsi/tesis untuk topik [topik] dengan metode [kualitatif/kuantitatif]. Kerangka mencakup: bab 1 (latar belakang, rumusan masalah, tujuan, manfaat), bab 2 (kerangka teori 5-8 teori yang relevan plus variabel/konsep kunci), bab 3 (desain penelitian, populasi dan sampel, instrumen, teknik analisis). Tiap sub-bab beri keterangan 1-2 kalimat isi yang diharapkan."},
     {t:"Simulasi Ujian Lisan", p:"Buat simulasi ujian lisan untuk topik [topik skripsi atau materi]. Perankan sebagai penguji: ajukan 1 pertanyaan dulu, tunggu jawaban saya, lalu lanjut dengan pertanyaan lanjutan sesuai jawaban saya, termasuk pertanyaan menggali kelemahan. Setelah 8-10 pertanyaan, beri evaluasi: jawaban mana yang kuat, mana yang goyah, dan bagaimana memperbaikinya. Mulai sekarang sebagai penguji."},
     {t:"Roadmap Belajar Skill", p:"Buatkan peta jalan belajar [skill, misal: desain grafis, Excel, bahasa Inggris] dari nol sampai bisa dipakai kerja, dalam [durasi, misal: 3 bulan] dengan waktu belajar [jam per minggu]. Bagi per fase mingguan: apa yang dipelajari, sumber belajar gratis yang bisa dicari di YouTube atau web, latihan atau proyek kecil tiap fase, dan cara mengukur sudah paham atau belum. Realistis untuk pemula yang sibuk."},
     {t:"Struktur Presentasi", p:"Buatkan struktur presentasi [jumlah slide, misal: 10] slide tentang [topik] untuk audiens [siapa audiensnya]. Tiap slide tulis: judul slide, 2-3 poin isi singkat, dan ide visual sederhana (grafik, ikon, foto) tanpa teks berlebihan. Urutkan alur: pembuka yang menggigit, masalah, isi utama, bukti, dan penutup dengan ajakan. Sertakan saran slide pembuka dan penutup yang berkesan."},
     {t:"Naskah Presentasi", p:"Tulis naskah bicara untuk presentasi [durasi, misal: 7 menit] tentang [topik]. Naskah mencakup: kalimat pembuka yang menarik perhatian dalam 15 detik pertama, transisi natural antar bagian, poin-poin utama dengan contoh singkat, dan penutup yang kuat plus ajakan. Tulis seperti bahasa lisan yang natural, tandai bagian mana sebaiknya jeda, dan perkirakan waktu per bagian."},
     {t:"Latihan Percakapan Inggris", p:"Mari latihan percakapan bahasa Inggris untuk situasi [situasi, misal: wawancara kerja, pesan makanan, presentasi kantor]. Perankan sebagai lawan bicara berbahasa Inggris mulai sekarang. Setelah tiap balasan saya, koreksi kesalahan grammar saya secara singkat, beri versi yang lebih natural, lalu lanjutkan percakapan. Sesuaikan tingkat kesulitan dengan kemampuan saya, dan mulai dari kalimat pembuka yang mudah."},
     {t:"Kosakata Harian Inggris", p:"Buatkan paket belajar 10 kosakata bahasa Inggris per hari bertema [tema, misal: kerja kantor, kuliner, perjalanan]. Untuk tiap kata: artinya, cara baca yang ditulis dengan huruf Indonesia, 1 contoh kalimat sehari-hari plus terjemahannya, dan kata yang berhubungan. Akhiri dengan 5 kalimat latihan isi titik-titik memakai kosakata tadi beserta kunci jawabannya di bagian bawah."},
     {t:"RPP / Rencana Mengajar", p:"Buatkan rencana pembelajaran untuk mata pelajaran [mapel] kelas [jenjang] dengan alokasi [durasi, misal: 2 x 45 menit] tentang [materi]. Sertakan: capaian pembelajaran, tujuan yang terukur, kegiatan pembuka (apersepsi 5 menit), kegiatan inti dengan metode aktif seperti diskusi kelompok atau permainan, penilaian sederhana beserta rubriknya, dan tugas pengayaan untuk siswa yang lebih cepat selesai."}
    ]},
    { id:"kode", emoji:"💻", name:"Teknologi & Coding", prompts:[
     {t:"Jelaskan Kode Baris per Baris", p:"Jelaskan kode berikut baris demi baris seolah ke pemula yang baru belajar: [tempel kodenya]. Untuk tiap bagian penting sebutkan apa fungsinya, kenapa ditulis seperti itu, dan apa yang terjadi kalau diubah atau dihapus. Setelah penjelasan, rangkum alur kerja kode ini dalam 3 kalimat dan sebutkan 2 hal yang menurutmu bisa diperbaiki dari kodenya."},
     {t:"Debug Error", p:"Kode saya mengalami error. Pesan errornya: [tempel pesan error]. Kodenya: [tempel kode]. Bahasa/framework: [sebutkan]. Bantu saya dengan urutan: penjelasan apa arti errornya dan penyebab paling mungkin, cara memperbaiki dengan kode yang sudah diperbaiki (tandai bagian yang berubah), cara memastikan errornya benar hilang, dan tips agar kesalahan serupa tidak terulang."},
     {t:"Arti Pesan Error", p:"Jelaskan pesan error berikut dengan bahasa manusia biasa: [tempel pesan error]. Format jawaban: arti pesannya dalam 1 kalimat sederhana, penyebab 3 paling umum untuk error ini, urutan langkah cek dari yang paling mudah, dan kapan sebaiknya saya cari bantuan atau tanya di forum. Asumsikan saya masih pemula dan belum hafal istilah teknisnya."},
     {t:"Buat Fungsi/Script dari Nol", p:"Buatkan [fungsi/script/program] dengan bahasa [bahasa pemrograman] yang bisa [jelaskan yang ingin dikerjakan]. Syarat: input [jelaskan input], output [jelaskan output yang diharapkan], dan [syarat lain bila ada]. Sertakan: kode lengkap dengan komentar berbahasa Indonesia di bagian penting, contoh cara memanggilnya, penjelasan singkat cara kerjanya, dan batasan atau hal yang perlu diwaspadai."},
     {t:"Optimasi Kode", p:"Analisis dan optimasi kode berikut yang terasa lambat atau boros: [tempel kode]. Berikan: diagnosis bagian mana yang jadi penyebab lambat dan kenapa, versi yang sudah dioptimasi dengan penjelasan tiap perubahan, perkiraan peningkatan performanya, dan konsekuensi dari optimasi ini (misal: kode jadi lebih rumit). Prioritaskan optimasi yang paling berdampak dulu, jangan optimasi kecil yang tidak perlu."},
     {t:"Konversi Antar Bahasa", p:"Konversi kode berikut dari [bahasa asal] ke [bahasa tujuan]: [tempel kode]. Pastikan mengikuti idiom dan best practice bahasa tujuan, bukan sekadar terjemahan baris per baris. Jelaskan bagian yang harus diubah pendekatannya karena perbedaan bahasa, sebutkan library standar yang dipakai sebagai pengganti, dan beri catatan perbedaan perilaku yang mungkin terjadi."},
     {t:"Unit Test", p:"Buatkan unit test untuk fungsi berikut: [tempel fungsi]. Framework test: [misal: pytest, jest]. Cakupan: kasus normal, kasus batas (kosong, nol, nilai maksimum), dan kasus error (input tidak valid). Tiap test beri nama yang menjelaskan perilakunya dan tambahkan komentar singkat maksudnya. Akhiri dengan daftar skenario yang belum tercakup dan sebaiknya ditambahkan."},
     {t:"Code Review", p:"Review kode berikut seperti senior developer yang peduli: [tempel kode]. Tinjau dari 5 sisi: kebenaran logika, keterbacaan dan penamaan, kemungkinan bug di kondisi khusus, performa, dan keamanan dasar. Format: apa yang sudah bagus dulu (2-3 poin), lalu temuan berurutan prioritas dengan saran perbaikan berupa potongan kode. Tutup dengan 1 kebiasaan coding yang sebaiknya saya asah."},
     {t:"Regex Buatan", p:"Buatkan regex untuk [kebutuhan, misal: validasi nomor telepon Indonesia, ekstrak email dari teks]. Sertakan: pola regexnya, penjelasan tiap bagian pola dengan bahasa sederhana, contoh teks yang cocok dan tidak cocok (minimal 3 masing-masing), versi untuk 2-3 bahasa pemrograman berbeda bila sintaksnya beda, dan batasan pola ini (kasus apa yang lolos padahal tidak seharusnya)."},
     {t:"Query SQL", p:"Buatkan query SQL untuk [kebutuhan data, misal: laporan penjualan per bulan]. Struktur tabel saya: [jelaskan nama tabel dan kolomnya]. Sertakan: query utama dengan komentar per bagian, versi yang lebih optimal bila tabelnya besar, dan penjelasan cara kerja query dalam bahasa sederhana. Database yang dipakai: [MySQL/PostgreSQL/SQLite]. Buat juga 1 query alternatif dengan pendekatan berbeda."},
     {t:"Rumus Excel & Sheets", p:"Buatkan rumus Excel/Google Sheets untuk [kebutuhan, misal: rekap penjualan otomatis, hitung gaji, absensi]. Struktur data saya: [jelaskan kolom dan isinya]. Berikan: rumus siap tempel dengan penjelasan tiap bagiannya, versi rumus untuk Excel dan Sheets bila berbeda, contoh hasilnya, dan kesalahan umum yang bikin rumus error seperti #REF atau #VALUE beserta solusinya."},
     {t:"Perintah Terminal/CLI", p:"Saya perlu [tugas, misal: cari file besar, kompres folder, cari dan ganti teks di banyak file] di [Windows/Mac/Linux]. Berikan: perintah yang tepat beserta penjelasan tiap bagiannya, versi yang lebih aman untuk pemula (misal: coba-lihat dulu tanpa mengubah apa pun), perintah alternatif yang lebih mudah, dan peringatan perintah yang berisiko bila salah ketik. Jelaskan seolah mengajari, bukan sekadar memberi jawaban."},
     {t:"Konsep IT untuk Pemula", p:"Jelaskan [istilah teknologi, misal: API, cloud, database, VPN] untuk orang awam yang bukan orang IT. Struktur: definisi dengan analogi kehidupan sehari-hari, contoh nyata yang mereka pakai tanpa sadar (misal: aplikasi apa), kenapa konsep ini penting, dan miskonsepsi yang sering salah dipahami. Maksimal 300 kata, tanpa jargon yang belum dijelaskan, dan tutup dengan 1 kalimat ringkasan yang mudah diingat."},
     {t:"Setup Environment", p:"Pandu saya menyiapkan lingkungan development untuk [teknologi, misal: Python, Node.js, React] di sistem [Windows/Mac/Linux]. Langkah: apa yang harus diinstal berurutan dengan link atau perintahnya, cara verifikasi tiap instalasi berhasil, error umum saat setup beserta solusinya, dan konfigurasi dasar yang direkomendasikan. Asumsikan komputer saya masih bersih tanpa alat pengembangan apa pun."},
     {t:"Dokumentasi Kode/API", p:"Buatkan dokumentasi untuk [fungsi/API] berikut: [tempel kode]. Format: nama dan tujuan 1 kalimat, parameter dengan tipe dan keterangannya, nilai kembalian, error yang mungkin terjadi, 3 contoh pemakaian dari paling sederhana, dan catatan penting atau jebakan. Tulis gaya dokumentasi yang enak dibaca developer lain, dan tandai bagian mana yang belum jelas dari kode aslinya."},
     {t:"Ide Proyek Latihan", p:"Buatkan 10 ide proyek latihan untuk yang sedang belajar [bahasa/teknologi] dengan level [pemula/menengah]. Tiap ide: nama proyek, fitur inti yang dikerjakan, fitur bonus bila sudah jago, skill yang dilatih, dan perkiraan waktu pengerjaan. Urutkan dari paling mudah, pastikan tiap proyek menghasilkan sesuatu yang bisa dipamerkan di portofolio atau CV, dan tandai 3 yang paling berdampak untuk karir."},
     {t:"Refactor Best Practice", p:"Refactor kode berikut supaya mengikuti best practice: [tempel kode]. Fokus: pecah fungsi besar jadi fungsi kecil yang jelas tugasnya, perbaiki penamaan variabel dan fungsi, hilangkan duplikasi, dan tambahkan penanganan error yang wajar. Tampilkan hasil akhirnya utuh, lalu jelaskan tiap perubahan beserta alasannya dan prinsip yang dipakai. Bahasa: [sebutkan bahasa pemrograman]."},
     {t:"Keamanan Dasar Kode", p:"Audit keamanan dasar untuk kode berikut: [tempel kode]. Cek kerentanan umum seperti input tidak divalidasi, kata sandi atau kunci yang tertulis langsung, data sensitif yang terekspos, dan query yang rawan injection. Untuk tiap temuan: tingkat risikonya, cara mengeksploitasinya secara konsep, dan perbaikan konkretnya. Tutup dengan checklist keamanan yang bisa saya pakai untuk proyek berikutnya."},
     {t:"Penamaan yang Rapi", p:"Bantu perbaiki penamaan dalam kode berikut supaya jelas maksudnya: [tempel kode]. Untuk tiap perubahan nama: nama lama, nama baru, dan alasan singkat kenapa nama baru lebih jelas. Ikuti konvensi bahasa yang dipakai ([sebutkan bahasa]) untuk casing variabel, fungsi, dan class. Setelah itu beri 5 tips singkat memilih nama yang baik supaya ke depan kode saya selalu mudah dibaca."}
    ]},
    { id:"duit", emoji:"💰", name:"Uang & Keuangan", prompts:[
     {t:"Anggaran Bulanan", p:"Bantu saya menyusun anggaran bulanan. Data: penghasilan per bulan [jumlah], pengeluaran rutin [sebutkan beserta nilainya], cicilan atau utang [isi bila ada], dan jumlah tanggungan [isi]. Susun: alokasi ideal per pos pengeluaran dengan persentase, pos mana yang paling bisa dihemat beserta cara konkretnya, target tabungan realistis, dan tabel anggaran siap pakai yang bisa saya salin ke catatan."},
     {t:"Metode Menabung", p:"Bandingkan 3 metode menabung untuk kondisi saya: penghasilan [jumlah] per bulan, gaya pengeluaran [jelaskan gaya, misal: suka belanja impulsif]. Metodenya: 50/30/20, menabung otomatis di awal gajian (bayar diri sendiri duluan), dan sistem amplop. Untuk tiap metode jelaskan cara kerjanya, kelebihan-kekurangan untuk kondisi saya, dan rekomendasi mana yang paling cocok beserta langkah mulai minggu ini."},
     {t:"Dana Darurat", p:"Buatkan rencana membangun dana darurat. Data: pengeluaran rutin per bulan [jumlah], kemampuan menabung per bulan [jumlah], sumber penghasilan [tunggal/ganda/freelance]. Hitung: target dana darurat ideal untuk kondisi saya (3-6 kali pengeluaran, sesuaikan dengan risiko pekerjaan saya), timeline realistis mencapainya, di mana sebaiknya disimpan beserta alasannya, dan aturan kapan boleh dipakai."},
     {t:"Rencana Lunas Utang", p:"Buatkan strategi melunasi utang saya. Daftar utang: [sebutkan tiap utang beserta sisa pokok dan bunganya], kemampuan bayar per bulan [jumlah]. Bandingkan 2 strategi: avalanche (bunga tertinggi dulu) dan snowball (nominal terkecil dulu) dengan simulasi angka untuk kasus saya, hitung berapa lama lunas dengan tiap strategi, dan rekomendasikan yang cocok untuk kondisi saya [ingin cepat terlihat hasil / ingin total bunga paling hemat]."},
     {t:"Penjelasan Instrumen Investasi", p:"Jelaskan instrumen investasi [misal: deposito, emas, reksadana, saham, obligasi] untuk pemula total. Struktur: apa itu dengan analogi sederhana, potensi keuntungan dan risikonya yang realistis, modal minimal untuk mulai, cara mulai dari nol langkah demi langkah, kesalahan pemula yang harus dihindari, dan siapa yang cocok serta tidak cocok dengan instrumen ini. Bahasa Indonesia sederhana tanpa jargon berlebihan."},
     {t:"Perbandingan Investasi", p:"Bandingkan [instrumen A] dan [instrumen B] untuk pemula dengan modal awal [jumlah] dan target jangka [pendek/menengah/panjang]. Bandingkan dari: potensi imbal hasil historis yang wajar, tingkat risiko, likuiditas (mudah dicairkan atau tidak), biaya dan pajak, serta kerumitan mengelolanya. Sajikan dalam tabel, lalu rekomendasikan alokasi yang masuk akal untuk profil saya dengan penjelasan alasannya."},
     {t:"Dana Pendidikan Anak", p:"Buatkan perencanaan dana pendidikan untuk anak. Data: usia anak [usia], target jenjang [misal: kuliah], perkiraan biaya saat ini [jumlah, misal: 50 juta], kemampuan menabung per bulan [jumlah]. Hitung: estimasi biaya saat anak berusia kuliah dengan asumsi kenaikan biaya pendidikan [misal: 10 persen per tahun], kekurangan dana yang harus ditabung, dan 3 opsi instrumen yang cocok beserta jumlah tabungan bulanannya."},
     {t:"Dana Pensiun", p:"Bantu saya merencanakan dana pensiun. Data: usia sekarang [usia], rencana pensiun di usia [usia], pengeluaran bulanan yang diinginkan saat pensiun [jumlah], tabungan saat ini [jumlah]. Hitung perkiraan kebutuhan dana pensiun secara sederhana, berapa yang harus disiapkan per bulan mulai sekarang dengan asumsi imbal hasil wajar, dan 3 langkah konkret yang bisa dimulai bulan ini. Ingatkan juga kesalahan umum perencanaan pensiun."},
     {t:"Keuangan Penghasilan Naik-Turun", p:"Penghasilan saya tidak tetap karena [freelancer/pedagang/komisi]. Rata-rata masuk [jumlah] per bulan tapi bisa naik-turun [kisaran]. Buatkan sistem keuangan yang tahan fluktuasi: cara menentukan anggaran berdasarkan penghasilan terendah bukan rata-rata, sistem gaji tetap untuk diri sendiri, dana perata untuk bulan jelek, dan prioritas alokasi saat penghasilan besar datang. Buat praktis dan sederhana dijalankan."},
     {t:"Cek Kesehatan Finansial", p:"Buatkan checklist pengecekan kesehatan finansial yang bisa saya isi sekarang. Cakup 10 indikator: rasio tabungan, dana darurat, rasio utang terhadap penghasilan, keterlambatan bayar tagihan, perlindungan asuransi, dan persiapan masa depan. Untuk tiap indikator jelaskan cara menghitungnya dengan contoh, standar sehatnya berapa, dan apa artinya kalau hasil saya di bawah standar beserta langkah perbaikan pertamanya."},
     {t:"Rencana Beli Rumah/Motor", p:"Buatkan rencana membeli [rumah/motor]. Data: harga target [jumlah], penghasilan per bulan [jumlah], tabungan saat ini [jumlah]. Hitung: uang muka minimal dan ideal, cicilan wajar berdasarkan batas maksimal [30 persen] penghasilan, simulasi kredit dengan asumsi bunga wajar, timeline menabung uang muka, dan biaya-biaya tersembunyi yang sering lupa dihitung seperti notaris, pajak, dan asuransi."},
     {t:"Modal Usaha", p:"Bantu hitung kebutuhan modal usaha [jenis usaha]. Rincian yang saya tahu: [tulis estimasi biaya yang kamu tahu]. Buatkan tabel rincian modal lengkap: modal awal peralatan dan stok, biaya operasional 3 bulan pertama, dana cadangan tak terduga, dan total kebutuhannya. Lalu bandingkan 3 sumber modal (tabungan sendiri, pinjaman bank, pinjaman online) dari sisi bunga, risiko, dan kecocokan untuk usaha pemula."},
     {t:"Bunga & Bunga Majemuk", p:"Jelaskan konsep bunga tunggal dan bunga majemuk untuk pemula dengan bahasa sehari-hari. Sertakan: contoh perhitungan sederhana nominal [misal: 1 juta dengan bunga 5 persen per tahun] untuk 5 tahun, perbandingan hasilnya berdampingan, mengapa bunga majemuk disebut keajaiban sekaligus bahaya (untuk utang), serta 3 contoh nyata di kehidupan: tabungan bank, utang kartu kredit, dan investasi. Buat mudah dipahami sampai ke bawah."},
     {t:"Edukasi Saham Pemula", p:"Jelaskan dasar-dasar saham untuk pemula Indonesia: apa itu saham dengan analogi sederhana, cara kerja untung dan rugi, cara membeli langkah demi langkah mulai dari membuka rekening sekuritas yang legal dan terdaftar di OJK, biaya-biaya yang dikenakan, istilah wajib seperti lot, indeks, dan dividen, kesalahan pemula yang bikin rugi besar, dan pola pikir yang benar untuk pemula dengan modal kecil. Tekankan pentingnya belajar dulu sebelum uang besar."},
     {t:"Edukasi Reksadana Pemula", p:"Jelaskan reksadana untuk pemula: apa itu dan cara kerjanya dengan analogi patungan yang dikelola profesional, jenis-jenisnya (pasar uang, obligasi, saham, campuran) beserta tingkat risiko tiap jenis, cara membeli lewat aplikasi yang legal dan terdaftar, cara membaca kinerjanya tanpa tergiur imbal hasil tinggi, biaya yang perlu diperhatikan, dan strategi rutin menabung investasi untuk pemula."},
     {t:"Keuangan Pasangan Baru", p:"Buatkan panduan mengatur keuangan untuk pasangan yang baru menikah. Data kami: penghasilan saya [jumlah], penghasilan pasangan [jumlah], tanggungan dan utang masing-masing [jelaskan]. Bahas: opsi sistem keuangan (gabung penuh, patungan proporsional, rekening terpisah) dengan kelebihan-kekurangannya untuk kondisi kami, alokasi ideal bulanan, cara menyepakati tujuan finansial bersama, dan topik uang yang sering jadi sumber pertengkaran plus cara menghadapinya."},
     {t:"Tantangan Finansial 30 Hari", p:"Buatkan tantangan kebiasaan finansial 30 hari yang praktis dan tidak menyiksa. Tiap hari satu misi kecil: hari pertama catat semua pengeluaran, hari-hari berikutnya misalnya berhenti beli jajan impulsif selama sehari, cek langganan yang tak terpakai, negosiasi tagihan, dan seterusnya. Untuk tiap misi tulis: kegiatannya, perkiraan manfaatnya, dan kenapa penting. Urutkan dari yang paling mudah agar semangat terjaga."}
    ]},
    { id:"masak", emoji:"🍳", name:"Kuliner & Resep", prompts:[
     {t:"Resep dari Sisa Bahan", p:"Saya punya bahan-bahan berikut di rumah: [daftar bahan yang ada]. Buatkan 3 ide masakan yang bisa dibuat dari bahan itu, mungkin ditambah bumbu dasar rumahan seperti bawang, cabai, garam, dan minyak. Untuk tiap masakan: nama masakannya, bahan takaran lengkap, langkah memasak bernomor yang detail, perkiraan waktu masak, dan tips agar hasilnya enak. Prioritaskan resep yang sederhana dan cepat."},
     {t:"Menu Seminggu Keluarga", p:"Buatkan rencana menu makan siang dan malam selama 7 hari untuk keluarga [jumlah orang] dengan anggaran [jumlah] per minggu. Syarat: menu Indonesia, bahan-bahannya bisa dipakai silang antar hari supaya tidak boros, ada variasi lauk, dan tidak ada menu yang sama berulang. Sajikan tabel: hari, menu, bahan utama yang perlu dibeli, dan perkiraan biaya. Tutup dengan daftar belanja gabungan yang rapi."},
     {t:"Bekal Anak Sekolah", p:"Buatkan 10 ide bekal sekolah untuk anak [usia] yang: praktis dibawa, tidak cepat basi tanpa pendingin, bergizi seimbang, dan enak meski sudah dingin. Tiap ide: menu utama, tambahan buah atau camilan, dan tips penyajian supaya anak mau menghabiskannya. Perhitungkan juga pantangan anak bila ada: [sebutkan bila ada]. Tulis dalam Bahasa Indonesia dengan takaran porsi yang jelas."},
     {t:"Menu Diet Kalori", p:"Buatkan menu makan 1 hari (sarapan, makan siang, makan malam, 2 camilan) dengan total sekitar [jumlah kalori, misal: 1500] kalori, sesuai selera Indonesia. Tiap makan: perkiraan kalori, porsi, dan cara masak sederhananya. Buat 2 versi: versi hemat waktu untuk orang sibuk dan versi hemat biaya. Tambahkan tips bertahan tidak lapar di sela makan dan daftar belanja mingguan singkat."},
     {t:"Substitusi Bahan", p:"Resep saya membutuhkan [bahan yang tidak ada/sulit dicari] tapi saya tidak punya. Berikan: 3-5 alternatif pengganti yang mudah ditemukan di Indonesia beserta takaran perbandingannya, pengaruh tiap pengganti terhadap rasa dan tekstur hasil akhir, dan rekomendasi pengganti terbaik untuk resep [jenis resep: kue/masakan gurih]. Jelaskan juga bahan apa yang tidak boleh diganti dengan apa pun."},
     {t:"Menu Acara & Hajatan", p:"Buatkan rencana menu untuk acara [jenis acara: tahlilan, ulang tahun, arisan] dengan [jumlah tamu] porsi. Usulkan 3 paket menu (hemat, standar, spesial) berisi makanan utama, lauk, dan minuman. Untuk paket [sebutkan pilihanmu], buat: daftar belanja lengkap dengan perkiraan takaran per tamu, urutan memasak supaya semua siap tepat waktu, dan tips menyajikan agar tetap hangat dan cantik di meja."},
     {t:"Ide Jualan Makanan", p:"Buatkan 10 ide jualan makanan/minuman dengan modal di bawah [jumlah] yang cocok dijual dari rumah di lingkungan [kampung/perumahan/daring]. Tiap ide: produknya, estimasi modal dan harga pokok per porsi, harga jual yang wajar, cara produksi sederhana, dan cara menarik pembeli pertama. Tandai 3 ide yang paling cocok untuk pemula dan jelaskan alasannya: paling mudah, paling laris, paling untung."},
     {t:"Resep Minuman Segar", p:"Buatkan 5 resep minuman segar untuk cuaca [panas/hujan] dengan bahan utama [bahan, misal: jeruk, sirsak, kopi]. Tiap resep: takaran untuk 2 gelas, langkah membuat yang detail, variasi topping, dan perkiraan biaya per gelas. Sertakan 1 versi tanpa gula tambahan dan tips penyajian supaya cantik seperti di kafe tapi cara buatnya tetap sederhana di rumah."},
     {t:"Menu Anak Pilih-Pilih", p:"Anak saya [usia] susah makan dan hanya mau [sebutkan makanan yang disukainya]. Buatkan 8 strategi menyajikan makanan bergizi dengan cara yang menarik bagi anak pilih-pilih: trik menyembunyikan sayur dalam menu favorit, penyajian seru dengan bentuk atau warna, keterlibatan anak saat menyiapkan, dan aturan makan yang sehat tanpa memaksa. Untuk tiap strategi beri contoh menu konkret yang bisa langsung dipraktikkan besok."},
     {t:"Meal Prep Seminggu", p:"Buatkan panduan meal prep untuk [jumlah porsi] porsi makan siang seminggu. Data: selera [jelaskan], alat yang ada [misal: kulkas biasa, freezer], waktu memasak maksimal [jam]. Rancang: menu 5 hari yang tetap enak dipanaskan ulang, urutan memasak efisien dalam 1 sesi, teknik penyimpanan agar tidak cepat basi, dan cara menghangatkan tiap hari. Sertakan daftar belanja lengkap berdasarkan takaran."},
     {t:"Kue Sederhana Pemula", p:"Buatkan 5 resep kue/kudapan untuk pemula total yang tidak butuh oven dan alat mahal, cocok dijual atau disantap keluarga. Tiap resep: bahan dengan takaran yang mudah diukur (pakai sendok makan, sendok teh, gram), langkah bernomor yang super detail untuk orang yang jarang masak, kesalahan umum pemula beserta cara menghindarinya, dan perkiraan biaya per porsi. Prioritaskan resep dengan bahan yang mudah dicari di warung."},
     {t:"Teknik Dasar Memasak", p:"Ajari saya teknik dasar memasak: [pilih: menumis, menggoreng, merebus, memanggang, memotong sayur dengan benar]. Jelaskan: persiapan dan alatnya, langkah tekniknya secara detail termasuk kesalahan yang sering dilakukan pemula, tanda-tanda masakan sudah benar atau belum, dan 2 latihan sederhana untuk melatih teknik ini. Gaya penjelasan seperti orang tua yang sabar mengajari, bukan buku teks kaku."},
     {t:"Konversi Takaran", p:"Buatkan tabel konversi takaran masak yang sering dibutuhkan: cangkir ke gram untuk bahan umum (tepung, gula, beras, mentega), sendok makan dan teh ke ml dan gram, konversi suhu oven dari Fahrenheit ke Celsius, dan takaran yang biasa dipakai resep luar (pound, ounce, pint) ke takaran Indonesia. Sertakan juga tips mengukur tanpa timbangan bila alat terbatas. Susun rapi per bagian supaya bisa disimpan dan dibuka lagi."},
     {t:"Menu Ramah Budget", p:"Buatkan 7 menu makan keluarga yang murah tapi tetap bergizi dan enak, dengan anggaran bahan [jumlah] untuk seminggu. Syarat: bahan utama murah dan mudah didapat di pasar, porsi cukup untuk [jumlah orang], dan variasi rasa supaya tidak bosan. Untuk tiap menu: bahan utamanya, cara masak ringkas, perkiraan biaya, dan trik hemat tanpa mengorbankan rasa. Tutup dengan daftar belanja efisien untuk seminggu."},
     {t:"Masakan Rumahan Variatif", p:"Saya sering bingung masak apa hari ini. Buatkan daftar 30 menu masakan rumahan Indonesia yang dibagi per jenis: sayur, lauk hewani, lauk telur/tahu/tempe, sup, dan tumisan. Untuk tiap menu sebutkan bahan utamanya dan waktu masaknya. Lalu buat sistem sederhana: cara memilih menu mingguan secara bergilir agar bervariasi, dan 5 menu andalan untuk hari sibuk yang bisa dimasak di bawah 20 menit."},
     {t:"Sarapan Cepat Bergizi", p:"Buatkan 7 ide sarapan yang siap dalam [waktu, misal: 10 menit] atau bisa disiapkan semalaman, bergizi, dan cocok untuk [anak sekolah/pekerja]. Tiap ide: bahan dan takaran, langkah pembuatannya, perkiraan kalori, dan variasi rasa supaya tidak bosan. Prioritaskan bahan yang selalu ada di rumah orang Indonesia dan beri tips persiapan malam sebelumnya untuk tiap menu."},
     {t:"Resep Sesuai Alat", p:"Saya punya alat masak [misal: rice cooker, air fryer, magic com, teflon, tanpa oven]. Buatkan 5 resep lengkap yang bisa dibuat hanya dengan alat tersebut, dari menu sederhana sampai yang sedikit spesial. Tiap resep: bahan, langkah yang disesuaikan dengan cara kerja alat tersebut (termasuk setelan atau waktunya), tanda makanan sudah matang, dan trik memaksimalkan alat tersebut untuk berbagai masakan lain."}
    ]},
    { id:"jalan", emoji:"✈️", name:"Travel & Liburan", prompts:[
     {t:"Itinerary Kota", p:"Buatkan itinerary liburan ke [kota/negara] selama [jumlah hari] untuk [jumlah orang] dengan gaya [santai/padat/klasik]. Sertakan per hari: urutan tempat yang efisien supaya tidak bolak-balik, perkiraan waktu di tiap tempat, pilihan makan siang dan malam di dekat rute, transportasi antar lokasi beserta perkiraan biayanya, dan catatan tiket masuk. Tutup dengan tips khusus untuk tujuan ini."},
     {t:"Liburan Hemat Backpacker", p:"Buatkan rencana liburan hemat maksimal ke [destinasi] selama [jumlah hari] dengan budget [jumlah] termasuk transportasi. Strategi: pilihan transportasi termurah yang aman, akomodasi ramah kantong dengan kisaran harga, makan di tempat lokal yang enak dan murah, atraksi gratis atau murah yang tetap berkesan, dan trik hemat umum yang berlaku di sana. Sajikan rincian anggaran per kategori beserta totalnya."},
     {t:"Budget Rinci Liburan", p:"Bantu saya menyusun anggaran liburan ke [destinasi] untuk [jumlah orang], [jumlah hari]. Buatkan template rincian biaya per kategori: tiket transportasi, akomodasi per malam, makan per hari per orang, tiket wisata, transport lokal, oleh-oleh, dan dana darurat [sarankan 10-15 persen]. Isi dengan perkiraan kisaran harga yang realistis, hitung totalnya, dan beri tips menekan biaya di kategori terbesar."},
     {t:"Packing List", p:"Buatkan daftar bawaan (packing list) untuk liburan ke [destinasi] selama [jumlah hari] pada musim/cuaca [musim] dengan aktivitas [jenis aktivitas]. Kelompokkan: dokumen dan uang, pakaian dengan jumlah yang pas tanpa berlebihan, alat mandi dan obat-obatan, elektronik dan pengisinya, serta bawaan khusus sesuai aktivitas. Tambahkan barang yang sering lupa dibawa dan 5 trik berpakaian hemat tempat di koper."},
     {t:"Liburan Keluarga Anak Kecil", p:"Buatkan rencana liburan keluarga dengan anak [usia] ke [destinasi] selama [jumlah hari]. Pertimbangkan: ritme harian yang longgar sesuai jadwal tidur dan makan anak, pilihan tempat wisata ramah anak beserta fasilitasnya, akomodasi yang cocok keluarga, perlengkapan wajib untuk anak, rencana cadangan bila anak rewel atau cuaca buruk, dan tips perjalanan supaya anak nyaman. Prioritaskan keselamatan dan kenyamanan anak."},
     {t:"Bulan Madu Romantis", p:"Buatkan rencana bulan madu [jumlah hari] di [destinasi] dengan budget [jumlah]. Fokus pengalaman romantis: penginapan dengan suasana spesial di kisaran budget, 2-3 pengalaman berkesan seperti makan malam saat matahari terbenam atau spa pasangan, waktu bersama yang tidak terlalu padat jadwal, momen kejutan yang bisa disiapkan, dan foto-foto yang wajib diambil. Susun per hari dengan ritme santai dan catatan biayanya."},
     {t:"Wisata Dekat Rumah", p:"Saya di [kota/kecamatan]. Buatkan daftar 10 ide liburan atau aktivitas seru dalam radius [jarak, misal: 50 km] dari rumah untuk [solo/pasangan/keluarga]. Untuk tiap ide: lokasi perkiraan, jenis aktivitasnya, perkiraan biaya, waktu terbaik berkunjung, dan keunikannya. Sertakan juga 3 ide malam hari dan 3 ide yang gratis. Buat cocok untuk liburan dadakan akhir pekan tanpa persiapan rumit."},
     {t:"Rekomendasi Kuliner Daerah", p:"Buatkan panduan kuliner di [kota/daerah] untuk [jumlah hari]. Sertakan: makanan khas wajib coba beserta gambaran rasanya untuk orang yang belum pernah, kisaran harga yang wajar, jenis tempat makan dari kaki lima sampai restoran, tips memilih tempat yang bersih dan enak, dan jadwal kuliner per hari yang dirancang supaya bisa mencoba banyak tanpa kenyang berlebihan. Catat juga oleh-oleh makanan yang layak dibeli."},
     {t:"Staycation Santai", p:"Buatkan rencana staycation [jumlah hari] di [kota] untuk [jumlah orang] dengan budget [jumlah]. Isi: kriteria hotel yang cocok untuk staycation (kolam, sarapan enak, lokasi strategis) dengan kisaran harga, itinerary santai yang memaksimalkan fasilitas hotel, pilihan makan enak di sekitar, dan kegiatan santai tanpa perjalanan jauh. Tujuannya istirahat benaran tanpa lelah, jangan jadwal padat."},
     {t:"Liburan Sekolah Anak", p:"Buatkan rencana liburan sekolah [durasi] untuk anak [usia] yang bermanfaat dan menyenangkan tanpa harus mahal. Gabungkan: 2-3 wisata edukasi (museum, kebun binatang, pabrik), aktivitas keterampilan baru, waktu berkualitas bersama keluarga di rumah, dan kegiatan mandiri yang mengajarkan tanggung jawab. Susun jadwal per hari yang realistis dengan biaya perkiraan, plus tips membatasi gadget selama liburan."},
     {t:"Liburan Rombongan", p:"Buatkan rencana liburan rombongan [jumlah orang] ke [destinasi] selama [jumlah hari]. Bahas: cara menyepakati budget dan patungan yang adil tanpa drama, pilihan akomodasi untuk rombongan, itinerary yang fleksibel bagi yang ingin berpisah sementara, pembagian tugas panitia kecil (dana, konsumsi, dokumentasi), dan aturan main sederhana agar seru tanpa gesekan. Sertakan template tabel patungan siap pakai."},
     {t:"Solo Trip Pertama", p:"Buatkan panduan solo trip pertama ke [destinasi] untuk [jumlah hari]. Fokus keamanan dan kenyamanan: memilih akomodasi yang aman untuk solo, tips tetap aman di perjalanan dan malam hari, cara mengobrol dan bertanya tanpa kaku, aktivitas yang menyenangkan dilakukan sendiri, dan cara mendokumentasikan perjalanan. Sertakan persiapan mental untuk yang pertama kali jalan sendirian dan rencana komunikasi rutin ke keluarga."},
     {t:"Tips Dokumen & Visa", p:"Buatkan checklist kelengkapan perjalanan ke [negara tujuan] untuk WNI. Sertakan: syarat paspor (masa berlaku minimal), kebutuhan visa dan jenisnya bila ada, bukti tiket dan akomodasi, asuransi perjalanan, uang dan kartu pembayaran, serta dokumen tambahan yang lazim diminta imigrasi. Tambahkan tips menghadapi pemeriksaan imigrasi, urusan pendaftaran online bila ada, dan apa yang harus dilakukan bila paspor hilang di luar negeri."},
     {t:"Wisata Alam & Trekking", p:"Buatkan panduan pendakian/eksplorasi alam ke [gunung/destinasi alam] untuk level [pemula/menengah]. Sertakan: persiapan fisik minimal beberapa minggu sebelumnya, daftar perlengkapan wajib dan opsional, rute dengan estimasi waktu tiap segmen, kebutuhan air dan makanan, aturan keselamatan dan batas waktu aman turun, serta etika menjaga alam. Sertakan tanda bahaya yang mengharuskan membatalkan pendakian."},
     {t:"Liburan 1 Hari", p:"Buatkan itinerary liburan 1 hari penuh di [kota] dengan tema [kuliner/wisata/santai]. Mulai pagi sampai malam: urutan tempat yang realistis dengan waktu tempuh, tempat makan per waktu, biaya total perkiraan, dan versi singkat bila cuma punya setengah hari. Buat ritmenya santai dan tidak terburu-buru, sertakan titik istirahat, dan 1 momen spesial yang jadi sorotan hari itu."},
     {t:"Memilih Penginapan", p:"Bantu saya memilih penginapan di [destinasi] dengan budget [jumlah per malam] untuk [jumlah orang]. Buatkan kriteria pengecekan: lokasi strategis terhadap tempat yang mau dikunjungi, keamanan dan kebersihan, fasilitas yang benar-benar dibutuhkan, cara membaca ulasan dengan jujur (tanda ulasan palsu), kebijakan batal dan jam check-in, serta perbandingan jenis (hotel, guesthouse, villa, homestay) untuk kebutuhan saya."},
     {t:"Rencana B Cuaca Buruk", p:"Saya akan liburan ke [destinasi] pada [bulan] dan khawatir cuaca buruk. Buatkan rencana cadangan lengkap: daftar 10 aktivitas dalam ruangan yang seru di sekitar [destinasi] dari museum sampai kelas memasak, cara menyesuaikan itinerary luar dengan cepat saat hujan, barang bawaan antisipasi hujan, tips aman berkendara saat hujan, dan cara mengecek prakiraan cuaca yang akurat. Buat supaya liburan tetap seru meski cuaca tidak mendukung."}
    ]},
    { id:"sehat", emoji:"💪", name:"Kesehatan & Fitness", prompts:[
     {t:"Program Gym Pemula", p:"Buatkan program latihan gym untuk pemula total, [frekuensi, misal: 3 kali] per minggu, tujuan utama [sehat umum/turun berat/naik otot]. Sertakan: pembagian hari per kelompok otot, latihan per sesi dengan set dan repetisi, teknik dasar yang wajib benar untuk tiap gerakan, pemanasan dan pendinginan, progres mingguan yang bertahap, dan tanda tubuh yang berarti harus istirahat. Asumsikan saya belum pernah ke gym sama sekali."},
     {t:"Workout Rumah Tanpa Alat", p:"Buatkan program latihan di rumah tanpa alat selama [jumlah minggu] untuk [pemula/menengah], [durasi per sesi] per hari. Susun per hari dengan variasi supaya tidak bosan: latihan beban tubuh, kardio ringan, dan peregangan. Tiap sesi: nama gerakan, repetisi atau durasi, dan modifikasi lebih mudah atau lebih sulit sesuai kemampuan. Sertakan jadwal istirahat dan cara mengecek progres tanpa timbangan."},
     {t:"Program Turun Berat Badan", p:"Buatkan rencana menurunkan berat badan [jumlah kg] dalam [durasi] secara sehat. Data: berat dan tinggi [isi], aktivitas harian [ringan/sedang], kebiasaan makan [jelaskan]. Rencana mencakup: target defisit kalori yang aman dan realistis, prinsip makan tanpa harus mengukur tiap gram, aktivitas fisik yang menyenangkan dan bisa dilanjutkan lama, pola tidur, cara menghadapi masa stagnan, dan tanda bahaya yang berarti harus berhenti dan konsultasi dokter."},
     {t:"Naik Massa Otot", p:"Buatkan program menambah massa otot untuk [pemula/menengah] dalam [durasi]. Data: berat badan [isi], akses [gym/rumah]. Sertakan: prinsip surplus kalori yang sehat dengan contoh menu tambahan Indonesia, program latihan progresif per minggu, distribusi protein dan waktu makan yang praktis, latihan compound yang wajib, istirahat dan tidur untuk pemulihan, serta kesalahan umum yang bikin latihan sia-sia."},
     {t:"Peregangan Pekerja Kantor", p:"Buatkan rutinitas peregangan untuk pekerja kantorian yang duduk [jumlah jam] per hari, bisa dilakukan di meja kerja tanpa terlihat aneh. Sertakan 8-10 gerakan untuk leher, bahu, punggung, pinggang, dan pergelangan tangan: nama gerakan, cara melakukannya langkah demi langkah, durasinya, dan bagian tubuh yang direnggangkan. Susun 2 versi: versi 5 menit antar rapat dan versi lengkap 15 menit. Tambahkan pengingat posisi duduk yang benar."},
     {t:"Latihan Punggung & Postur", p:"Punggung saya sering pegal karena [bekerja di depan layar/membawa beban/lainnya]. Buatkan program memperkuat punggung dan memperbaiki postur untuk dilakukan [frekuensi] per minggu di rumah. Sertakan: gerakan penguatan inti dan punggung dengan repetisinya, peregangan yang melepas ketegangan, pengecekan postur sederhana untuk dilakukan sendiri, kebiasaan harian yang memperburuk dan cara memperbaikinya, serta latihan apa yang harus dihindari bila nyeri menjalar."},
     {t:"Rencana Lari Pemula", p:"Buatkan program dari nol sampai bisa lari 5 km terus-menerus dalam [durasi, misal: 10 minggu]. Program per minggu: kombinasi jalan dan lari dengan durasi persisnya, frekuensi per minggu dengan hari istirahat, kecepatan yang tepat (masih bisa ngobrol sambil lari), pemanasan dan peregangan yang benar, tips sepatu dan waktu lari, serta cara menghadapi hari malas. Sertakan tanda cedera yang berarti harus berhenti dulu."},
     {t:"Yoga Pemula", p:"Buatkan rangkaian yoga pemula [durasi, misal: 20 menit] untuk dilakukan [frekuensi] per minggu di rumah. Rangkaian: posisi pembuka, 6-8 pose inti dengan nama dan tujuannya, urutan transisi yang aman, dan relaksasi penutup. Tiap pose jelaskan: cara masuk ke posisi langkah demi langkah, apa yang harus dirasakan, kesalahan umum, dan modifikasi bila sulit. Tambahkan persiapan ruangan dan aturan napas yang benar untuk pemula."},
     {t:"Tidur Berkualitas", p:"Buatkan rencana memperbaiki kualitas tidur untuk kondisi saya: [jelaskan masalah tidurmu, misal: susah tidur, sering bangun, tidur larut]. Rencana: jadwal tidur-bangun yang konsisten dan realistis, rutinitas 1 jam sebelum tidur yang menenangkan, penataan kamar (cahaya, suhu, suara), hal yang harus dihindari sore-malam (kopi, layar, makan berat), dan kebiasaan bangun pagi yang menopang. Sertakan rencana 2 minggu bertahap dan kapan sebaiknya ke dokter."},
     {t:"Rutinitas Pagi Sehat", p:"Buatkan rutinitas pagi [durasi, misal: 1 jam] untuk orang yang bangun [jam bangunmu] dan bukan tipe morning person. Susun urutan kegiatan yang realistis dan menyegarkan: aktivitas beberapa menit pertama di tempat tidur, hidrasi dan gerakan ringan, momen untuk mental (menulis, doa, perencanaan), dan persiapan praktis. Buat 2 versi: versi lengkap saat punya waktu dan versi 15 menit untuk hari tergesa, plus tips bangun tanpa menunda alarm."},
     {t:"Meditasi Pemula", p:"Ajari saya meditasi dari nol untuk [tujuan: ketenangan/fokus/tidur]. Mulai dari: penjelasan apa yang sebenarnya terjadi saat meditasi tanpa istilah mistis, panduan sesi pertama 5 menit langkah demi langkah termasuk posisi duduk dan napas, apa yang harus dilakukan saat pikiran kabur (karena pasti sering), progres 4 minggu dari 5 menit ke 10-15 menit, dan miskonsepsi umum yang bikin orang menyerah terlalu cepat."},
     {t:"Mulai Olahraga dari Nol", p:"Saya sudah sangat lama tidak olahraga dan mau mulai dari nol dengan aman. Kondisi: [usia, berat kira-kira, kondisi khusus]. Buatkan rencana 4 minggu pertama yang super ringan agar tidak trauma dan tidak cedera: aktivitas per hari dengan durasi yang nyata, progres yang lambat tapi konsisten, cara membedakan pegal biasa dan cedera, motivasi ketika hasil belum terlihat, dan pemeriksaan kesehatan apa yang sebaiknya dilakukan dulu bila perlu."},
     {t:"Latihan Ringan Lansia", p:"Buatkan program aktivitas fisik ringan untuk orang tua [usia] di rumah, fokus menjaga keseimbangan, kelenturan, dan kekuatan dasar. Sertakan: gerakan aman per hari dengan repetisi ringan, latihan keseimbangan yang bisa bersandar ke kursi, peregangan lembut, durasi yang tidak melelahkan, dan tanda untuk berhenti. Tekankan pentingnya konsultasi dokter dulu bila ada riwayat [sebutkan kondisi]. Buat suasana menyenangkan, bukan menyiksa."},
     {t:"Recovery & Anti Cedera", p:"Buatkan panduan pemulihan (recovery) untuk yang rutin olahraga [jenis olahraga, frekuensi]. Cakup: pendinginan yang benar setelah latihan, peregangan yang fokus ke otot yang dipakai, nutrisi dan waktu makan pasca latihan, tidur untuk pemulihan otot, teknik mandi hangat/dingin dan foam rolling bila ada, serta tanda overtraining yang wajib istirahat. Sertakan jadwal mingguan latihan dan pemulihan yang seimbang."},
     {t:"Motivasi Konsisten Olahraga", p:"Saya sering semangat olahraga [durasi] lalu berhenti. Pola saya: [jelaskan pola terhentinya]. Buatkan strategi konsistensi yang realistis: menetapkan target yang terlalu kecil untuk gagal, sistem pengingat yang tidak menyiksa, menghubungkan olahraga dengan hal yang saya suka, rencana untuk hari malas (versi minimal 5 menit), cara merayakan progres kecil, dan menghadapi kegagalan tanpa menyalahkan diri. Buat terasa manusiawi."},
     {t:"Challenge 30 Hari", p:"Buatkan tantangan 30 hari untuk [tujuan: fit/lebih kuat/langsing] yang bisa dilakukan di rumah dengan progres bertahap. Format tabel per hari: latihan inti dengan repetisi yang naik perlahan, variasi agar tidak bosan tiap minggu, hari istirahat aktif, dan pengukuran mingguan sederhana (tanpa wajib timbangan). Sertakan aturan mainnya, hadiah kecil untuk tiap tonggak capaian, dan versi darurat untuk hari super sibuk (5 menit saja)."},
     {t:"Progress Tracker Sehat", p:"Buatkan sistem pelacakan progres gaya hidup sehat yang sederhana dan bisa berjalan lama: apa saja yang layak dicatat (berat, lingkar badan, energi harian, kualitas tidur, suasana hati, olahraga), frekuensi pencatatan yang tidak melelahkan, template tabel harian dan mingguan siap pakai, cara membaca tren tanpa panik karena fluktuasi harian, dan tanda progres yang sering terlewat padahal penting seperti tidur lebih nyenyak atau naik tangga tanpa ngos-ngosan."}
    ]},
    { id:"gambar", emoji:"🎨", name:"Gambar AI & Desain", prompts:[
     {t:"Foto Produk Jualan", p:"Saya ingin membuat foto produk untuk [nama produk]. Buatkan 3 prompt gambar berbahasa Inggris yang siap ditempel ke generator gambar AI (Midjourney, DALL-E, Bing Image Creator), dengan gaya foto profesional: latar [warna/suasana], pencahayaan studio lembut, komposisi yang menonjolkan produk, dan suasana [mewah/bersih/natural]. Pastikan hasilnya realistis dan tanpa tulisan apa pun di dalam gambar. Sertakan penjelasan singkat perbedaan tiap versi."},
     {t:"Maskot Brand", p:"Desainkan konsep maskot untuk brand [nama brand] yang menjual [produk/jasa] dengan karakter [ramah/seru/kocak]. Buatkan prompt gambar bahasa Inggris siap pakai untuk generator AI yang menghasilkan: karakter maskot [jenis hewan/objek] dengan gaya kartun flat yang lucu, warna brand [sebutkan warna], ekspresi hangat, dan pose menyapa. Minta 3 pose berbeda: berdiri, melambai, dan memegang produk. Tanpa teks di dalam gambar."},
     {t:"Ilustrasi Buku Anak", p:"Buatkan prompt gambar bahasa Inggris untuk ilustrasi buku cerita anak tentang [cerita/tema]. Gaya: ilustrasi cat air lembut yang hangat, warna pastel cerah, karakter anak Indonesia [deskripsi], suasana [adegan, misal: sawah saat senja]. Buat 4 prompt untuk 4 adegan berbeda agar satu cerita punya seri ilustrasi yang konsisten gayanya. Sertakan tips menjaga konsistensi karakter antar gambar. Tanpa tulisan dalam gambar."},
     {t:"Konsep Logo", p:"Saya butuh inspirasi visual logo untuk [nama usaha] di bidang [bidang]. Buatkan 5 prompt gambar bahasa Inggris untuk generator AI yang menghasilkan konsep logo bergaya [minimalis/vintage/modern] dengan simbol yang menggambarkan [makna brand]. Minta latar putih polos, gaya vektor flat, dan tanpa teks apa pun di gambar karena huruf akan saya tambahkan terpisah. Jelaskan tiap konsep cocok untuk citra brand seperti apa."},
     {t:"Pattern Wallpaper", p:"Buatkan 3 prompt gambar bahasa Inggris untuk pola (pattern) wallpaper dengan tema [tema, misal: bunga tropis, geometri, langit malam]. Gaya: pola berulang tanpa sambungan (seamless), palet warna [sebutkan warna favorit], dan suasana [tenang/ceria/elegan]. Tambahkan variasi untuk wallpaper ponsel dan desktop. Pastikan polanya sederhana dan tidak terlalu ramai agar enak dilihat lama. Tanpa teks di dalam gambar."},
     {t:"Foto Menu Makanan", p:"Buatkan prompt gambar bahasa Inggris untuk foto menu [nama makanan] yang menggugah selera: plating yang cantik, cahaya alami dari samping, uap panas tipis, latar meja kayu atau batu, dan sudut kamera [45 derajat/dari atas]. Buat 3 versi suasana: warung sederhana yang homey, kafe modern, dan restoran mewah. Gaya harus realistis seperti foto makanan profesional, tanpa tulisan apa pun dalam gambar."},
     {t:"Background Poster Event", p:"Saya membuat poster untuk [jenis acara] bertema [tema]. Buatkan prompt gambar bahasa Inggris untuk background poster di generator AI: suasana [energik/hangat/elegan], palet warna [sebutkan], gaya ilustrasi atau foto yang dramatis, dengan area kosong di tengah atau bawah untuk menaruh judul acara nantinya. Pastikan gambarnya tanpa teks sama sekali. Beri 3 alternatif gaya berbeda untuk dipilih."},
     {t:"Avatar Gaya Kartun", p:"Buatkan prompt gambar bahasa Inggris untuk mengubah foto diri menjadi avatar kartun. Ciri saya: [jelaskan dirimu: rambut, kacamata, hijab, dan lainnya]. Gaya pilihan: kartun 3D ala film animasi, ilustrasi flat modern, dan chibi lucu dengan kepala besar. Latar warna solid yang menenangkan, ekspresi tersenyum percaya diri, cocok untuk foto profil media sosial. Tanpa teks dalam gambar. Sertakan tips menyebut detail wajah agar mirip."},
     {t:"Lanskap Realistis", p:"Buatkan prompt gambar bahasa Inggris untuk pemandangan realistis seperti foto profesional di [tempat, misal: sawah Bali saat senja, Raja Ampat]. Detail: cahaya golden hour, komposisi sinematik, kualitas ultra realistis, dan elemen alam khas lokasi tersebut. Buat 3 variasi waktu: pagi berkabut, siang cerah, dan senja keemasan. Tanpa orang, atau dengan siluet orang kecil sesuai pilihan. Tanpa tulisan dalam gambar."},
     {t:"Mockup Interior", p:"Buatkan prompt gambar bahasa Inggris untuk visualisasi interior [jenis ruangan] dengan gaya [minimalis/Jepang/skandinavia/industrial]. Detail: palet warna [sebutkan], pencahayaan natural, furnitur yang menyatu, tanaman hijau secukupnya, dan sudut kamera lebar. Tujuannya sebagai referensi renovasi atau mood board. Buat 2 versi: versi siang terang dan versi malam dengan lampu hangt. Tanpa teks dalam gambar."},
     {t:"Referensi Outfit Fashion", p:"Buatkan prompt gambar bahasa Inggris untuk referensi outfit dengan gaya [casual/formal/streetwear/pantai] untuk [pria/wanita] bertubuh [jelaskan]. Detail: potongan baju, warna yang harmonis, aksesori pendukung, latar studio atau urban yang sederhana, dan gaya foto lookbook profesional. Buat 3 kombinasi outfit berbeda untuk 3 kesempatan berbeda. Realistis dan tanpa logo atau tulisan dalam gambar."},
     {t:"Lukisan Cat Air", p:"Buatkan prompt gambar bahasa Inggris untuk lukisan cat air tentang [subjek]. Gaya: sapuan kuas lembut khas watercolor, warna yang menyatu natural, bagian putih kertas yang menonjolkan cahaya, dan nuansa [tenang/nostalgia/ceria]. Buat 3 subjek berbeda dari tema yang sama supaya bisa jadi satu seri karya. Sertakan istilah teknik watercolor yang membuat hasilnya autentik. Tanpa teks dalam gambar."},
     {t:"Visual Arsitektur", p:"Buatkan prompt gambar bahasa Inggris untuk visualisasi eksterior [jenis bangunan: rumah tinggal, kafe, masjid, kantor] bergaya [modern tropis/minimalis/klasik]. Detail: material dominan [batu alam/kayu/beton], lanskap taman, cahaya matahari pagi, sudut pandang tiga perempat yang dramatis, dan kualitas render arsitektur realistis. Buat 2 versi suasana: cerah dan senja. Tanpa teks atau logo dalam gambar."},
     {t:"Ilustrasi Flat & Ikon", p:"Buatkan prompt gambar bahasa Inggris untuk ilustrasi flat modern bertema [tema, misal: pekerja remote, belanja online, kesehatan mental]. Gaya: vektor flat dengan gradasi halus, karakter sederhana tanpa detail wajah berlebihan, palet warna [sebutkan], dan latar polos. Cocok untuk ilustrasi artikel atau presentasi. Buat 4 variasi adegan dari tema yang sama. Tanpa teks dalam gambar."},
     {t:"Karakter Fantasi", p:"Buatkan prompt gambar bahasa Inggris untuk karakter fantasi [jenis: penyihir, ksatria, makhluk mitologi Indonesia seperti garuda] dengan detail: kostum dan senjata khas, suasana latar [hutan mistis/kota futuristik/istana], gaya [epik semi-realistis/anime], pencahayaan dramatis, dan pose heroik. Buat 3 variasi dari karakter yang sama: badan penuh, potret dekat, dan aksi bertarung. Tanpa tulisan dalam gambar."},
     {t:"Visual Pendukung Presentasi", p:"Saya perlu gambar pendukung untuk presentasi tentang [topik]. Buatkan prompt gambar bahasa Inggris untuk ilustrasi konsep yang menggambarkan [ide abstrak, misal: kerja sama, pertumbuhan, keamanan data] dengan gaya render 3D modern yang bersih, warna [sebutkan warna], latar putih terang, dan suasana profesional. Buat 5 gambar berbeda yang satu set agar presentasi konsisten. Tanpa teks apa pun dalam gambar."}
    ]},
    { id:"video", emoji:"🎬", name:"Video & Kreatif", prompts:[
     {t:"Script YouTube 8 Menit", p:"Buatkan script video YouTube berdurasi 8-10 menit tentang [topik]. Struktur: hook 20 detik pertama yang bikin penonton bertahan, pengenalan singkat, 4-6 bagian isi dengan contoh nyata dan storytelling, jeda interaksi tengah video (ajakan komentar), dan penutup kuat plus ajakan subscribe. Tulis naskah siap baca dengan penanda bagian, perkiraan waktu per bagian, dan saran visual atau b-roll di tiap bagian."},
     {t:"Hook 15 Detik", p:"Buatkan 10 pilihan hook 15 detik pertama untuk video tentang [topik]. Campur gaya: pertanyaan yang menggugah, pernyataan mengejutkan, adegan aksi langsung, cerita potongan yang bikin penasaran, dan angka atau statistik mengejutkan. Untuk tiap hook tulis: naskah bicaranya, aksi visual yang menyertai, dan alasan kenapa bisa menahan penonton. Tandai 3 yang paling kuat untuk audiens [jelaskan audiensmu]."},
     {t:"20 Ide Video", p:"Buatkan 20 ide video untuk channel [tema channel] yang [baru mulai/sudah jalan]. Bagi jadi 4 kategori: edukasi, hiburan, tren yang sedang naik, dan kolaborasi atau tantangan. Untuk tiap ide: judul yang menggoda klik tapi jujur, 1 kalimat gambaran isinya, format video (tutorial, vlog, review, dan lainnya), dan perkiraan potensi menarik penonton baru. Tandai 5 ide yang paling cocok untuk pemula dengan alat sederhana."},
     {t:"Script Tutorial", p:"Buatkan script video tutorial tentang [yang diajarkan] untuk pemula, durasi [jumlah menit]. Struktur: hasil akhir dulu supaya penonton penasaran, alat dan bahan yang dibutuhkan, langkah-langkah bernomor dengan penekanan pada kesalahan umum, dan penutup plus ajakan subscribe. Tulis naskah bicara yang natural dengan penanda kamera (close up, wide) di tiap langkah, dan perkirakan durasi tiap bagian."},
     {t:"Script Review Produk", p:"Buatkan script video review [nama produk] yang jujur dan dapat dipercaya, durasi [jumlah menit]. Struktur: kesimpulan singkat di awal untuk yang buru-buru, pengalaman unboxing, fitur diuji satu per satu dengan bukti nyata, kelebihan dan kekurangan yang berimbang, perbandingan dengan [produk pembanding] bila ada, dan rekomendasi akhir untuk siapa produk ini cocok. Nada seperti teman yang tidak dibayar untuk berbohong."},
     {t:"Storyboard Sederhana", p:"Buatkan storyboard teks untuk video pendek tentang [ide video]. Bagi jadi 8-12 adegan. Tiap adegan tulis: nomor, deskripsi visual (siapa di mana melakukan apa), sudut kamera (close up, medium, wide), durasi perkiraan, teks atau narasinya, dan transisi ke adegan berikutnya. Tujuannya supaya tim atau saya sendiri bisa langsung menggambar atau merekam sesuai peta ini."},
     {t:"Narasi Dokumenter Mini", p:"Tulis narasi dokumenter mini [durasi] menit tentang [topik/tempat/orang]. Gaya: sinematik, mengalir seperti cerita, dengan pembuka yang langsung menarik ke momen, latar belakang yang membangun konteks, konflik atau tantangan, dan penutup yang meninggalkan kesan. Bagi per bagian dengan penanda visual yang menyertai narasi dan penanda jeda. Nada tenang dan menghormati subjeknya."},
     {t:"Video Kenangan & Ulang Tahun", p:"Buatkan naskah video kenangan untuk [kejadian, misal: ulang tahun ke-25, pernikahan, kelulusan] yang akan menampilkan [foto/video] dari [rentang waktu]. Struktur: pembuka emosional, potongan-potongan kenangan yang diurutkan per babak (kecil, bertumbuh, hari ini), pesan dari orang terkasih, dan penutup yang hangat. Tulis narasi atau teks di layar untuk tiap bagian plus saran nuansa musik yang cocok."},
     {t:"Jingle Pendek", p:"Buatkan lirik jingle [durasi, misal: 15 detik] untuk [nama brand/produk] yang: mudah diingat, memuat nama brand minimal 2 kali, menyebut manfaat utama dengan ringan, dan punya hook nada yang gampang dinyanyikan anak-anak sampai orang tua. Buat 3 versi nada: ceria anak-anak, santai hangat, dan energik muda. Sertakan saran tempo dan gaya musiknya."},
     {t:"Cerita Pendek", p:"Tulis cerita pendek [jumlah kata, misal: 800 kata] dengan premis [premis cerita]. Syarat: karakter utama yang bisa dirasakan kemanusiannya, konflik yang muncul alami dari situasi, dialog yang hidup dan tidak kaku, detail indrawi yang membuat pembaca seolah ada di sana, dan akhir yang membekas walau sederhana. Hindari plot twist murahan, cari kejutan yang jujur dari karakternya sendiri."},
     {t:"Puisi", p:"Tulis puisi tentang [tema, misal: rindu kepada ibu, kota hujan, mimpi yang tertunda] dengan gaya [rima tradisional/puisi bebas modern]. Panjang [jumlah bait]. Gunakan imaji konkret dari pengalaman sehari-hari Indonesia yang dekat dengan pembaca, hindari kata-kata puitis klise seperti bayang, intan, permata. Tutup dengan bait yang meninggalkan rasa yang tidak selesai diucapkan."},
     {t:"Naskah Sketsa Komedi", p:"Buatkan naskah sketsa komedi [durasi] menit tentang situasi [misal: keluarga arisan, rapat kantor, ojek online menunggu orderan]. Struktur: keadaan normal yang relatable, konflik kocak yang meningkat bertahap, puncak kekacauan, dan ending dengan punchline. Tulis format naskah: nama karakter, dialog, dan aksi di dalam kurung. Gunakan humor situasi Indonesia yang tidak merendahkan pihak mana pun."},
     {t:"Dialog Komik", p:"Buatkan dialog komik [jumlah panel] panel tentang [situasi lucu sehari-hari]. Tiap panel tulis: deskripsi visual singkat (apa yang terlihat), balon teks dialog maksimal 15 kata, dan balon pikiran atau efek suara bila perlu. Alur: situasi awal, eskalasi kocak, dan panel terakhir yang menghantam. Pastikan tiap panel bisa dipahami walau tanpa dialog sebelumnya."},
     {t:"Plot Novel", p:"Bantu saya merancang plot novel bergenre [genre] dengan premis [premis]. Buatkan: logline 1 kalimat yang menjual, struktur 3 babak dengan poin-poin utama tiap babak, titik balik besar di akhir babak 1 dan 2, titik tengah yang mengubah tujuan protagonis, klimaks, dan resolusi. Sertakan 1 subplot yang saling mengunci dengan plot utama, dan 2-3 petunjuk tersirat (foreshadowing) yang bisa ditanam sejak awal."},
     {t:"Worldbuilding & Karakter", p:"Bantu membangun dunia cerita untuk [genre/setting]. Buatkan: aturan dasar dunia ini (apa yang bisa dan tidak bisa terjadi), sistem sosial atau kekuatan yang unik, 3 lokasi kunci dengan suasananya, dan sejarah singkat yang membentuk situasi sekarang. Lalu buat 1 karakter protagonis lengkap: latar belakang, luka masa lalu, keinginan vs kebutuhan, kelemahan, dan bagaimana dunia membentuk dirinya."},
     {t:"Penutup Video + CTA", p:"Buatkan 5 versi penutup video untuk channel [tema channel] yang mengajak subscribe tanpa terkesan minta-minta. Tiap versi: naskah bicara 15-30 detik yang menyambung natural dari isi video, alasan personal kenapa layak subscribe (bukan generik), preview episode berikutnya, dan gaya bicara yang hangat. Tandai versi yang paling cocok untuk [jenis konten utamamu]."},
     {t:"Deskripsi & Tag YouTube", p:"Buatkan deskripsi YouTube yang ramah pencarian untuk video berjudul [judul video] tentang [topik]. Isi: paragraf pembuka 2-3 kalimat yang memuat kata kunci utama secara natural, penanda waktu (timestamp) bagian penting [isi poin-poin video], link atau sumber yang disebut [isi bila ada], hashtag 3 buah, dan 15-20 tag yang relevan. Buat deskripsi yang menggugah klik di hasil pencarian, bukan sekadar daftar kata kunci."},
     {t:"Teks Thumbnail", p:"Buatkan 10 pilihan teks singkat untuk thumbnail video tentang [topik video]. Aturan: maksimal 4 kata per pilihan, kata yang memancing emosi atau rasa penasaran, dan cocok dipadukan dengan wajah atau objek utama. Untuk tiap teks, sarankan komposisi visualnya: apa yang tampil besar, warna teks yang kontras dengan [warna latar], dan ekspresi wajah bila ada. Tandai 3 kombinasi terbaik."},
     {t:"Judul Video Klik-worthy", p:"Buatkan 15 pilihan judul video YouTube tentang [topik]. Campur formula terbukti: angka dan daftar, pertanyaan, kesalahan umum, hasil mengagetkan, cerita personal, dan tantangan. Tiap judul maksimal 60 karakter agar tidak terpotong. Hindari clickbait yang menipu isi. Setelah daftar, jelaskan 3 judul teratas: formula yang dipakai dan jenis penonton seperti apa yang paling tergoda klik."},
     {t:"Ubah Video Jadi Tulisan", p:"Saya punya transkrip video berikut: [tempel transkrip]. Ubah jadi 4 bentuk tulisan: artikel blog 500-700 kata yang berdiri sendiri, thread X yang ringkas dan tajam, caption Instagram dengan hook kuat, dan newsletter ringan seperti bercerita ke teman. Pertahankan poin terpenting dan suara asli pembicaranya, sesuaikan gaya tiap platform. Tandai kutipan terbaik dari transkrip untuk dipakai sebagai kutipan menonjol."}
    ]},
    { id:"karir", emoji:"👔", name:"Karir & Lamaran Kerja", prompts:[
     {t:"CV ATS-Friendly", p:"Buatkan CV ATS-friendly untuk melamar posisi [posisi] di [jenis perusahaan]. Data saya: pengalaman kerja [jelaskan riwayat], pendidikan [isi], skill [sebutkan], pencapaian [isi bila ada]. Format: kontak di atas, ringkasan profil 3 kalimat, pengalaman dengan bullet point yang diawali kata kerja aksi dan angka hasil, skill relevan, dan pendidikan. Hindari tabel dan grafik yang membuat ATS gagal membaca. Tunjukkan kata kunci posisi yang wajib muncul."},
     {t:"Surat Lamaran Kerja", p:"Tulis surat lamaran kerja untuk posisi [posisi] di [nama perusahaan]. Data: pengalaman relevan [jelaskan], alasan tertarik dengan perusahaan [isi], keunggulan yang saya bawa [sebutkan]. Struktur: pembuka yang menyebut posisi dan sumber info lowongan, paragraf pencocokan skill dengan kebutuhan posisi, bukti pencapaian dengan angka, alasan memilih perusahaan itu khususnya, dan penutup ajakan wawancara. Maksimal 1 halaman, nada percaya diri tanpa arogan."},
     {t:"Ceritakan Tentang Dirimu", p:"Buatkan jawaban pertanyaan wawancara ceritakan tentang dirimu untuk posisi [posisi]. Data: latar belakang [isi], pengalaman kunci [isi], keahlian utama [isi], alasan tertarik posisi ini [isi]. Struktur jawaban 60-90 detik: kondisi sekarang, perjalanan yang membawa ke sini dengan 1-2 pencapaian konkret, dan kenapa posisi ini jadi langkah logis berikutnya. Buat 2 versi: formal dan yang lebih santai, plus tips penyampaian."},
     {t:"Simulasi Wawancara Kerja", p:"Perankan sebagai pewawancara untuk posisi [posisi] di perusahaan [jenis perusahaan]. Tanyakan 1 pertanyaan dulu, tunggu jawaban saya, lalu beri umpan balik singkat dan lanjutkan pertanyaan berikutnya. Cakup: pengalaman, situasi sulit dan penyelesaiannya, kerja tim, dan motivasi. Setelah 10 pertanyaan, beri evaluasi menyeluruh: jawaban yang kuat, yang goyah, dan cara memperbaikinya. Mulai sekarang sebagai pewawancara."},
     {t:"Jawab Kelemahan Diri", p:"Buatkan jawaban untuk pertanyaan wawancara tentang kelemahan terbesar untuk posisi [posisi]. Syarat: kelemahan yang jujur dan realistis tapi tidak fatal untuk posisi ini, contoh konkret kejadiannya, langkah perbaikan yang sudah saya jalankan, dan progres yang terlihat. Buat 3 pilihan kelemahan berbeda yang aman untuk posisi ini, plus 4 kelemahan yang justru harus dihindari disebut beserta alasannya."},
     {t:"Negosiasi Gaji", p:"Bantu saya menegosiasikan gaji untuk tawaran di posisi [posisi]. Data: gaji yang ditawarkan [jumlah], ekspektasi saya [jumlah], pengalaman dan pencapaian penguat [isi], data pasar [isi bila tahu]. Buatkan: naskah bicara yang menghargai tawaran tapi tetap menegosiasikan dengan data pencapaian, batas bawah dan strategi bila mereka tidak bisa naik gaji (alternatif tunjangan, review 6 bulan, kerja fleksibel), dan kalimat-kalimat kunci yang harus dihindari."},
     {t:"Follow-up Setelah Interview", p:"Tulis email follow-up setelah wawancara untuk posisi [posisi] di [nama perusahaan] yang dilakukan pada [tanggal]. Isi: terima kasih atas waktu pewawancaranya, 1-2 poin diskusi spesifik yang menarik untuk menunjukkan saya memperhatikan, konfirmasi antusiasme terhadap posisi, dan penawaran info tambahan bila dibutuhkan. Singkat maksimal 150 kata, hangat dan profesional. Beri juga versi bila sudah lewat 1 minggu tanpa kabar."},
     {t:"Ringkasan Profil LinkedIn", p:"Buatkan ringkasan (about) LinkedIn untuk profesi [profesi] dengan pengalaman [jumlah] tahun di [bidang]. Data: keahlian [sebutkan], pencapaian [isi], nilai kerja [jelaskan]. Struktur: kalimat pembuka yang menarik dan personal, cerita singkat perjalanan karir, keahlian dengan bukti pencapaian berupa angka, siapa yang saya bantu dan bagaimana, serta ajakan terhubung. Bahasa manusiawi bukan kata kunci berjajar, sekitar 200 kata."},
     {t:"Pencapaian Format STAR", p:"Bantu saya menulis pencapaian kerja dengan metode STAR untuk CV dan wawancara. Pencapaian mentah saya: [ceritakan pencapaianmu dengan bahasa sehari-hari]. Ubah menjadi: Situation (konteksnya), Task (tugas saya), Action (langkah yang saya ambil), Result (hasil dengan angka bila memungkinkan). Buat versi lengkap dan versi ringkas 2 kalimat untuk CV. Lalu buat 3 rumusan pencapaian serupa dari data ini yang bisa dipakai untuk melamar [posisi]."},
     {t:"Identifikasi Kekuatan Diri", p:"Bantu saya mengenali kekuatan utama saya. Cerita pengalaman berikut: [ceritakan 2-3 pengalaman kerja atau kehidupan yang kamu banggakan]. Analisis: kekuatan apa yang muncul berulang dari cerita-cerita itu, kekuatan teknis dan kekuatan interpersonal, cara membuktikannya ke perekrut dengan contoh, dan cara menyebutkannya dalam wawancara tanpa terdengar menggurui. Sertakan juga area pengembangan yang paling berdampak untuk karir saya."},
     {t:"Rencana Karir 5 Tahun", p:"Buatkan kerangka rencana karir 5 tahun untuk profesi [profesi] saat ini di level [level saat ini]. Tujuan saya: [jelaskan tujuan karirmu]. Susun per tahun: skill yang harus dikuasai, pencapaian yang harus ditunjukkan, relasi atau komunitas yang perlu dibangun, dan indikator sukses tahun itu. Sertakan skenario bila tujuan berubah, peluang sampingan yang mempercepat, dan kesalahan perencanaan karir yang umum terjadi."},
     {t:"Transisi Karir", p:"Saya mau pindah karir dari [bidang sekarang] ke [bidang tujuan]. Pengalaman saya: [jelaskan]. Buatkan rencana transisi 6 bulan: skill yang sudah relevan dan bisa ditransfer (sering lebih banyak dari yang dikira), skill baru yang wajib dipelajari dengan urutan prioritas, cara mendapat pengalaman awal (proyek sampingan, volunteer, freelance), cara menyusun cerita CV dan wawancara agar transisi ini terasa logis, dan pekerjaan jembatan yang paling dekat."},
     {t:"Lamaran Magang", p:"Buatkan surat lamaran magang untuk posisi [posisi magang] di [nama perusahaan]. Data: jurusan dan semester [isi], keahlian dan organisasi [isi], alasan tertarik [jelaskan]. Struktur: antusiasme yang tulus dan spesifik terhadap perusahaan, apa yang saya bawa meski belum berpengalaman (skill, kemauan belajar, proyek kuliah), apa yang ingin saya pelajari dari mereka, dan kesiapan waktu magang. Nada energik, rendah hati, dan berorientasi belajar."},
     {t:"Motivation Letter Beasiswa", p:"Tulis motivation letter beasiswa [nama beasiswa] untuk studi [jenjang dan bidang] di [universitas tujuan]. Data: latar belakang [isi], pencapaian [isi], rencana setelah lulus [jelaskan], alasan memilih bidang ini [jelaskan]. Struktur: cerita pembuka yang menunjukkan motivasi lahir dari pengalaman nyata, kesesuaian diri dengan beasiswa dan universitas, rencana studi konkret, dan komitmen kontribusi setelah lulus. Sekitar 500 kata, nada tulus dan meyakinkan."},
     {t:"Struktur Portofolio", p:"Buatkan struktur portofolio untuk bidang [bidang: desain, menulis, programming, marketing]. Isinya: urutan halaman atau bagian yang benar, kriteria memilih karya terbaik (berapa banyak yang ideal), format presentasi tiap karya (konteks masalah, proses, hasil dengan angka), bagian tentang diri yang tidak membosankan, dan cara menulis studi kasus yang menunjukkan cara berpikir, bukan hanya hasil akhir. Sertakan kesalahan portofolio pemula yang menurunkan peluang."},
     {t:"Elevator Pitch Diri", p:"Buatkan perkenalan diri 30 detik untuk situasi networking [acara karier/job fair]. Data: profesi [isi], keahlian utama [isi], yang sedang dicari [peluang apa]. Struktur: nama dan peran dengan kalimat yang mudah diingat, masalah yang saya selesaikan, 1 bukti pencapaian, dan ajakan lanjutan yang ringan. Buat 3 versi: formal ke HR, santai ke sesama profesional, dan versi pesan singkat LinkedIn. Sertakan tips nada bicara dan bahasa tubuh."},
     {t:"Hari Pertama Kerja", p:"Buatkan panduan persiapan hari pertama kerja di posisi [posisi]. Cakup: persiapan malam sebelumnya (pakaian, dokumen, rute), aturan jam datang yang aman, cara memperkenalkan diri yang natural ke tim, pertanyaan pintar untuk ditanyakan di hari pertama, kebiasaan yang bikin kesan buruk tanpa sadar, dan rencana 30 hari pertama untuk membangun reputasi positif. Sertakan checklist dokumen yang biasanya diminta HR."},
     {t:"Roadmap Skill untuk Posisi", p:"Saya ingin diterima di posisi [posisi target] tapi belum memenuhi syarat. Persyaratan posisinya: [tempel deskripsi lowongan]. Kondisi saya: [jelaskan skill dan pengalaman saat ini]. Analisis: celah mana yang kritis dan mana yang bisa dikesampingkan, urutan skill yang harus dipelajari dengan perkiraan waktu tiap skill, sumber belajar gratis yang bisa dicari, proyek kecil untuk membuktikan skill, dan cara menulis CV agar celah yang ada tidak menutup peluang."},
     {t:"Pertanyaan Pintar untuk HR", p:"Buatkan 10 pertanyaan cerdas untuk ditanyakan di akhir wawancara ke [HR/pewawancara teknis/atasan langsung] untuk posisi [posisi]. Kelompokkan: pertanyaan tentang ekspektasi dan sukses di 3 bulan pertama, tentang tim dan budaya kerja, tentang pertumbuhan dan pembelajaran, dan pertanyaan yang menunjukkan saya sudah riset perusahaan. Untuk tiap pertanyaan jelaskan kesan positif apa yang ditunjukkannya. Hindari pertanyaan yang bisa dijawab dari website perusahaan."}
    ]},
    { id:"jualan", emoji:"🛍️", name:"Jualan & UMKM", prompts:[
     {t:"Deskripsi Produk Marketplace", p:"Buatkan deskripsi produk marketplace untuk [nama produk]. Data: keunggulan [sebutkan 3-5], spesifikasi [isi], target pembeli [isi]. Struktur: judul produk yang ramah pencarian dengan kata kunci, paragraf pembuka yang menyentuh kebutuhan pembeli, bullet point keunggulan, spesifikasi lengkap dalam daftar rapi, info pengiriman dan garansi, serta FAQ singkat 3 pertanyaan. Bahasa persuasif tapi jujur, tanpa klaim berlebihan."},
     {t:"Broadcast WhatsApp Promo", p:"Buatkan pesan broadcast WhatsApp untuk promo [produk/penawaran] kepada pelanggan lama. Aturan: maksimal 8 baris agar tidak di-scroll, kalimat pembuka personal dengan menyapa, penawaran yang jelas beserta batas waktunya, dan ajakan yang mudah seperti balas MAU. Buat 3 versi nada: akrab seperti teman, profesional to the point, dan versi dengan sedikit humor. Tambahkan tips jam terbaik mengirim broadcast."},
     {t:"Script Live TikTok Jualan", p:"Buatkan script live TikTok jualan [nama produk] durasi 60 menit. Struktur per 10 menit: pembuka dan sapa pengunjung baru, demo produk dengan cara menarik, penawaran harga dengan bundling, jawab pertanyaan yang sering muncul, dan pengingat penawaran terbatas. Sertakan: kalimat-kalimat kunci yang harus diulang untuk pengunjung yang baru masuk, trik meningkatkan interaksi, dan penutup yang bikin orang balik besok."},
     {t:"Opening Live Shopping", p:"Buatkan 5 pilihan kalimat pembuka live shopping untuk produk [jenis produk] yang membuat orang berhenti scroll dan masuk live. Tiap versi maksimal 3 kalimat: sapaan hangat, janji manfaat yang spesifik di live ini, dan ajakan menetap plus komentar. Variasikan: versi untuk pembeli baru, versi pelanggan setia, versi ada flash sale, dan versi ada hadiah bagi yang komentar. Nada energik tapi tidak berlebihan."},
     {t:"Balas Chat Tanya-Tanya", p:"Pelanggan menanyakan tentang [produk] seperti ini: [tempel contoh pertanyaan pelanggan]. Buatkan template balasan untuk 6 pertanyaan yang paling sering muncul: tanya ketersediaan, tanya harga dan diskon, tanya cara pakai, tanya pengiriman, tanya garansi, dan tanya perbandingan dengan produk lain. Tiap balasan: ramah, singkat, menjawab langsung, dan selalu ditutup dengan pertanyaan lanjutan yang mendorong checkout."},
     {t:"Jawab Kata Mahal Banget", p:"Pelanggan sering bilang produk saya mahal. Produk saya: [nama produk] dijual [harga], pesaing sejenis [harga pesaing bila tahu], keunggulan [sebutkan]. Buatkan 5 cara menjawab kata mahal dengan pendekatan berbeda: membingkai ulang nilai per pemakaian, perbandingan kualitas, cerita bukti dari pelanggan, opsi cicilan atau bundling, dan versi yang tulus mengakui bukan untuk semua orang. Tiap jawaban santai, tidak defensif, dan tetap menjaga harga."},
     {t:"Follow-up Checkout Pending", p:"Buatkan 3 pesan follow-up untuk pelanggan yang checkout tapi belum bayar, atau sudah chat tapi menghilang. Versi 1 (1 jam setelah kejadian): pengingat lembut dengan bantuan bila ada kendala. Versi 2 (besoknya): alasan menarik untuk lanjut seperti stok menipis atau bonus hari ini. Versi 3 (2 hari): penawaran akhir yang sopan tanpa memaksa. Tiap pesan singkat, hangat, dan mudah dibalas. Sertakan waktu pengiriman yang ideal."},
     {t:"Balas Komplain Pelanggan", p:"Pelanggan mengeluh tentang [masalah: produk rusak, lama kirim, tidak sesuai]. Buatkan template balasan 3 tahap: respons pertama yang meminta maaf dan meminta detail dalam [jumlah jam], solusi kedua dengan pilihan kompensasi (penggantian, refund, voucher) beserta kalimatnya, dan follow-up ketiga setelah selesai untuk memastikan puas plus meminta kesempatan memperbaiki reputasi. Tiap tahap hangat, cepat, dan bertanggung jawab."},
     {t:"Minta Testimoni", p:"Buatkan 4 pesan meminta testimoni dari pelanggan yang baru menerima [produk], di waktu berbeda: 1 hari setelah terima, 3 hari (sudah dipakai), 1 minggu, dan versi bila mereka membagikan cerita di sosial media. Tiap pesan: sapaan hangat, pertanyaan pengalaman yang mudah dijawab, ajakan testimoni dengan cara yang praktis (balas chat ini saja), dan insentif kecil bila mau [misal: voucher pembelian berikutnya]. Buat terasa perhatian, bukan menuntut."},
     {t:"Balas Testimoni", p:"Buatkan 8 variasi balasan testimoni pelanggan untuk akun jualan [jenis usaha]: 3 untuk pujian dengan tanggapan yang personal (menyebut detail pujian mereka, bukan template), 2 untuk testimoni bintang 3 yang netral, 2 untuk keluhan yang diberikan di testimoni, dan 1 untuk testimoni lucu atau unik. Semua balasan hangat, tidak kaku, menumbuhkan kepercayaan calon pembeli yang membaca, dan mengajak belanja lagi."},
     {t:"Nama Produk Menjual", p:"Buatkan 15 ide nama untuk produk [jenis produk] saya yang: mudah diingat, menggambarkan manfaat utama, dan enak disebut dalam Bahasa Indonesia. Kelompokkan: nama deskriptif jelas, nama emosional, nama kreatif dengan permainan kata, dan nama dengan angka atau klaim spesifik. Tiap nama beri 1 kalimat alasan kenapa bisa menjual. Tandai 3 terbaik dan buatkan tagline pasangan untuk masing-masing."},
     {t:"Paket Bundling", p:"Bantu saya merancang paket bundling untuk [produk utama]. Produk pendukung yang saya punya: [sebutkan]. Buatkan 3 paket: starter (harga masuk rendah), best seller (paling menguntungkan), dan paket lengkap (nilai tertinggi). Untuk tiap paket: isi bundling, harga dengan logika diskon yang masih untung, nama paket yang menarik, dan kalimat jualan singkatnya. Jelaskan juga psikologi kenapa paket tengah biasanya terlaris."},
     {t:"Promo Ulang Tahun Pelanggan", p:"Buatkan program promo ulang tahun pelanggan untuk usaha [jenis usaha]. Cakup: cara mengumpulkan data tanggal lahir dengan sopan, penawaran yang menarik tapi tetap untung (diskon, bonus, gratis ongkir), template pesan ucapan yang personal tidak kaku, batas waktu klaim yang mendorong kunjungan, dan cara memanfaatkan momen ini untuk minta testimoni atau referensi. Sertakan 3 template pesan siap kirim."},
     {t:"Program Loyalitas Sederhana", p:"Rancang program loyalitas sederhana untuk usaha [jenis usaha] yang mudah dijalankan tanpa aplikasi khusus. Opsi: kartu stempel (beli 10 gratis 1), poin manual di catatan, grup WhatsApp eksklusif dengan benefit tertentu, dan level (perunggu, perak, emas). Untuk tiap opsi: cara kerjanya, biaya yang dikeluarkan, kelebihan-kekurangan, dan rekomendasi yang paling cocok untuk skala usaha saya saat ini. Sertakan template pesan peluncuran programnya."},
     {t:"Bio Profil Usaha", p:"Buatkan bio profil untuk akun jualan [jenis usaha] di [platform: Instagram, TikTok, WhatsApp Business]. Format: 1 baris apa yang dijual dan untuk siapa, 1 baris keunggulan atau bukti (misal: terjual ribuan, rating 4.9), 1 baris cara order, dan jam operasional. Buat 5 versi dengan gaya berbeda: profesional, lucu, hangat, to the point, dan versi premium. Tiap bio maksimal 150 karakter agar terbaca penuh."},
     {t:"Katalog Produk", p:"Buatkan teks katalog untuk [jumlah] produk [jenis usaha] saya. Untuk tiap produk berikut: [daftar produk dan ciri khasnya], tulis: nama menarik, deskripsi 2 kalimat yang menjual, harga dengan format rapi, dan tag kegunaannya (untuk hadiah, untuk harian, dan lainnya). Buat konsisten gayanya supaya katalog terasa satu brand, dan tambahkan kalimat pembuka serta penutup katalog yang mengajak order."},
     {t:"Spanduk & Banner", p:"Buatkan teks spanduk/promo untuk [jenis promo] usaha [nama usaha]. Struktur: headline maksimal 6 kata yang terbaca dari jauh, sub-headline penjelasan singkat, penawaran dengan angka yang menonjol, masa berlaku, dan kontak atau lokasi. Buat 3 versi: untuk spanduk depan toko, untuk banner sosial media, dan untuk flyer kecil. Tiap versi sertakan catatan urutan penting: teks mana yang harus paling besar."},
     {t:"Story Jualan Halus", p:"Buatkan 10 ide story Instagram/TikTok bertema soft selling untuk [jenis usaha] yang tidak terasa jualan tapi menjual diam-diam: behind the scene proses, cerita pelanggan, kesalahan umum yang diselesaikan produk, hari-hari usaha yang jujur, tips gratis yang bermanfaat, dan testimoni tanpa dipaksakan. Tiap ide: format konten, poin isinya, dan di mana letak sentuhan jualan halusnya. Urutkan yang paling membangun kepercayaan."},
     {t:"Urgensi yang Etis", p:"Buatkan 8 kalimat urgensi dan kelangkaan yang jujur dan etis untuk menjual [produk]. Syarat: hanya berdasarkan alasan nyata (stok memang terbatas karena [alasan], promo memang berakhir [tanggal], produksi terbatas karena [alasan]), tanpa manipulasi bohong, tapi tetap mendorong keputusan cepat. Tiap kalimat sertakan konteks pemakaiannya di chat, caption, atau live. Tambahkan daftar trik urgensi palsu yang harus dihindari demi reputasi."},
     {t:"Balas Obrolan Sopan", p:"Buatkan template balasan chat untuk situasi sulit di jualan online: pelanggan nanya-nanya lama tapi tidak beli, minta harga grosir untuk beli 1, nawar jauh di bawah harga, minta kirim hari ini padahal lewat batas waktu kirim, bilang di tempat lain lebih murah, dan pelanggan marah karena salah paham. Tiap template: sopan, tidak defensif, menjaga harga bila memang wajar, dan tetap membuka pintu jualan di akhir."},
     {t:"Promo Payday Sale", p:"Buatkan rencana promo gajian (payday sale) untuk [jenis usaha] dari tanggal [misal: 25] sampai [misal: 5]. Rencana: tema kampanye yang catchy, struktur penawaran berjenjang dari awal sampai akhir periode, konten yang perlu disiapkan per hari dengan pesan yang berbeda-beda, template broadcast dan story, dan target hasil yang terukur. Sertakan antisipasi: kapan memperpanjang, kapan harus tegas berhenti."}
    ]},
    { id:"rutin", emoji:"🧠", name:"Produktivitas & Kebiasaan", prompts:[
     {t:"Rencana Harian Ideal", p:"Buatkan template rencana harian untuk kondisi saya: pekerjaan [jenis pekerjaan], jam kerja [jam], waktu pribadi tersedia [kisaran]. Struktur: 3 prioritas utama hari itu (maksimal 3!), blok waktu kerja fokus, jeda istirahat yang terjadwal, waktu untuk diri sendiri, dan refleksi 5 menit malam. Sertakan 2 versi: hari kerja padat dan hari longgar, plus tips menghadapi hari yang berantakan dari rencana."},
     {t:"To-Do Prioritas", p:"Daftar tugas saya hari ini: [tulis semua tugasmu secara acak]. Urutkan dengan matriks Eisenhower: penting-mendesak, penting-tidak mendesak, tidak penting-mendesak, tidak penting-tidak mendesak. Untuk tiap tugas: kategorinya, kapan sebaiknya dikerjakan, bisa didelegasikan atau tidak, dan perkiraan waktunya. Lalu buat urutan eksekusi 3 tugas pertama dengan alasan kenapa mereka duluan, plus apa yang boleh ditunda tanpa rasa bersalah."},
     {t:"Bangun 1 Kebiasaan Baru", p:"Bantu saya membangun kebiasaan [kebiasaan yang diinginkan] dengan metode yang terbukti. Rancang: versi minimal 2 menit untuk hari malas (agar tidak putus rantai), pemicu berbasis kebiasaan yang sudah ada (habis [rutinitas], langsung [kebiasaan baru]), sistem pengingat dan pelacakan harian sederhana, aturan jangan dua hari beruntun bolong, hadiah kecil per tonggak capaian, dan rencana menghadapi 3 situasi penggugur kebiasaan paling umum untuk kondisi saya."},
     {t:"Rutinitas Malam", p:"Buatkan rutinitas malam [durasi] yang membuat besok lebih mudah: penutup hari kerja yang membersihkan mental, persiapan praktis untuk pagi (pakaian, tas, sarapan), waktu keluarga atau diri sendiri, mematikan layar bertahap, dan refleksi singkat 3 hal baik hari ini. Buat versi 30 menit dan versi 10 menit untuk hari capek berat. Fokusnya bukan produktivitas, tapi tidur nyenyak dan pagi tanpa tergesa."},
     {t:"Jurnal Refleksi Harian", p:"Buatkan template jurnal refleksi harian yang cepat diisi [5] menit dengan pertanyaan: 3 hal yang disyukuri hari ini, tantangan terbesar dan bagaimana menghadapinya, 1 hal yang dipelajari, interaksi yang membekas, dan niat esok. Tambahkan versi mingguan dengan pertanyaan lebih dalam tentang pola dan progres. Sertakan tips menjaga konsistensi menulis tanpa merasa diwajibkan sempurna, dan contoh isi jurnal satu hari."},
     {t:"Fokus Anti Distraksi", p:"Buatkan sistem kerja fokus untuk saya yang paling terdistraksi oleh [distraksi utama: HP, notifikasi, tetangga, media sosial]. Rancang: teknik kerja yang cocok (pomodoro, deep work, atau timeboxing) beserta alasan untuk kondisi saya, protokol memulai fokus 5 menit, penataan HP dan ruang kerja yang konkret, cara menghadapi dorongan cek HP di tengah fokus, dan kebiasaan pemulihan agar tidak kelelahan mental."},
     {t:"Goal Setting SMART", p:"Bantu saya merumuskan tujuan [tujuan besar yang kamu inginkan] dengan metode SMART dan memecahnya jadi terlaksana. Hasilkan: rumusan SMART lengkap (spesifik, terukur, achievable, relevan, berbatas waktu), penguraian jadi target per kuartal, bulan, dan minggu, indikator progres yang dicek tiap minggu, potensi penghambat beserta rencana menghadapinya, dan sistem pertanggungjawaban (siapa atau apa yang membuat saya tetap jalan)."},
     {t:"Review Mingguan", p:"Buatkan template review mingguan 20 menit yang mencakup: evaluasi target minggu lalu (apa yang tercapai, apa yang bergeser dan kenapa), pelajaran minggu ini, keadaan 4 aspek (kerja, keuangan, relasi, kesehatan) dengan skor 1-10, 3 prioritas minggu depan, dan satu hal yang harus berhenti dilakukan. Sertakan ritual waktu terbaik melakukannya dan pertanyaan pemicu bila merasa minggu ini gagal semua."},
     {t:"Rencana Tahunan Pribadi", p:"Buatkan kerangka perencanaan tahunan pribadi untuk saya: [ceritakan kondisi dan harapanmu tahun ini]. Struktur: refleksi tahun lalu (menang, gagal, pelajaran), visi tahun ini dalam 1 kalimat per aspek (karir, finansial, kesehatan, relasi, tumbuh diri), maksimal 3 tujuan per aspek dengan indikatornya, rencana per kuartal yang realistis, dan ritual review tiap bulan. Ingatkan prinsip: lebih sedikit tujuan, lebih dalam pengerjaan."},
     {t:"Jadwal Keluarga Harmonis", p:"Buatkan kerangka mengatur jadwal keluarga dengan [jumlah anggota] anggota: kerja dan sekolah masing-masing [jelaskan], kegiatan rutin [sebutkan]. Susun: kalender mingguan yang menyeimbangkan kewajiban dan waktu bersama, pembagian tugas rumah yang adil dan terlihat, ritual keluarga tetap per minggu (makan bersama, malam film), sistem komunikasi perubahan jadwal, dan waktu istirahat personal tiap anggota. Tujuan: lebih sedikit kacau, lebih banyak kualitas."},
     {t:"Declutter Rumah Bertahap", p:"Buatkan rencana merapikan dan mengurangi barang rumah dalam [durasi, misal: 4 minggu] tanpa membuang asal-asalan. Bagi per area (pakaian, dokumen, dapur, kamar, file digital) dengan urutan dari yang paling mudah. Tiap area: langkah menyeleksi dengan pertanyaan penentu (dipakai 12 bulan terakhir?), kategori simpan-donasi-buang, target waktunya, dan cara menghindari menyesal membuang. Sertakan sistem agar tidak menumpuk lagi."},
     {t:"Roadmap Skill Baru", p:"Saya ingin menguasai [skill] di sela kesibukan, dengan waktu [jam] per minggu. Buatkan roadmap [durasi]: fase-fase dari nol sampai bisa dipakai nyata, target konkret tiap fase, latihan terbaik per fase (bukan cuma menonton tutorial), proyek kecil sebagai bukti bisa, cara menjaga konsistensi dengan waktu terbatas, dan tanda sudah siap naik level. Sertakan kesalahan belajar skill yang bikin lama tapi tidak bisa."},
     {t:"Manajemen Energi", p:"Ganti cara saya mengelola waktu dengan mengelola energi. Petakan energi saya: jam paling segar [jam], jam tumpul [jam], sumber energi saya [sebutkan], penguras energi saya [sebutkan]. Buatkan: pembagian hari ke 3 zona energi (puncak, sedang, pulih) dan tugas yang cocok di tiap zona, ritual pemulihan mikro antar blok kerja, kebiasaan mingguan yang mengisi energi, dan cara melindungi jam puncak dari rapat yang tidak penting."},
     {t:"Digital Detoks", p:"Buatkan rencana digital detoks [durasi] untuk pengguna HP saya yang [jumlah jam] per hari, aplikasi terbanyak [sebutkan]. Bertahap: minggu 1 kesadaran (ukur pemakaian nyata, tanpa mengurangi), minggu 2 gesekan kecil (notifikasi mati, area bebas HP), minggu 3 pengganti (aktivitas nyata yang memuaskan dorongan scroll), minggu 4 sistem permanen. Sertakan aturan untuk momen krusial seperti bangun tidur dan sebelum tidur, serta rencana bila gagal satu hari."},
     {t:"Anti Burnout", p:"Saya merasa [jelaskan kondisi: capek terus, malas yang bukan malas, jenuh]. Buatkan rencana menghadapi potensi burnout: cara membedakan lelah biasa dan burnout sungguhan, identifikasi sumber utamanya (beban, tanpa kontrol, tanpa penghargaan), langkah pemulihan 2 minggu yang realistis sambil tetap bekerja, batasan yang harus dipasang (jam, tugas, ekspektasi), percakapan dengan atasan bila perlu, dan tanda kapan wajib mencari bantuan profesional."},
     {t:"Sistem Tidak Menunda", p:"Saya sering menunda tugas [jenis tugas yang ditunda]. Buatkan sistem anti menunda: diagnosis kenapa menunda (terlalu besar, tidak jelas langkahnya, takut gagal, membosankan) untuk kasus saya, teknik melawan tiap penyebab, aturan 5 menit mulai tanpa pikir, teknik memecah tugas besar jadi langkah yang tidak terasa berat, pengaturan lingkungan yang mengurangi godaan menunda, dan rencana bila tetap menunda (tanpa drama, langsung kembali)."},
     {t:"Checklist Harian Sehat", p:"Buatkan checklist harian keseimbangan hidup yang ringkas dan realistis untuk dijalankan orang sibuk, mencakup: fisik (gerak, air, makan, tidur), mental (jeda, batasan kerja), relasi (sapa atau hubungi 1 orang), dan tumbuh (baca atau belajar sedikit). Format: checklist centang dengan target minimal, bukan ideal. Sertakan penilaian mingguan sederhana, aturan 80 persen sudah sukses, dan versi hari libur yang lebih longgar."}
    ]},
    { id:"acara", emoji:"🎉", name:"Acara & Kehidupan", prompts:[
     {t:"Ucapan Ulang Tahun", p:"Buatkan 5 pilihan ucapan ulang tahun untuk [relasi: sahabat, orang tua, pasangan, rekan kerja] yang berusia [usia] dengan hubungan [jelaskan kedekatannya]. Variasikan: versi hangat menyentuh, versi lucu sesuai kedekatan, versi singkat padat untuk chat, versi panjang untuk ditulis di kartu, dan versi puisi ringan. Hindari ucapan generik copy-paste, sebutkan detail personal berdasarkan info ini: [ceritakan hal spesifik tentang dia]."},
     {t:"Ucapan Pernikahan", p:"Buatkan 4 pilihan ucapan pernikahan untuk [relasi dengan yang menikah] yang akan saya sampaikan [di kartu ucapan/di acara langsung/di chat]. Variasikan: formal elegan, hangat emosional, ringan jenaka yang tetap sopan, dan doa tulus singkat. Sertakan saran cara penyampaian yang berkesan bila dibacakan di acara, dan hindari kata-kata yang terlalu klise tanpa sentuhan personal."},
     {t:"Ucapan Kelahiran Bayi", p:"Buatkan 4 pilihan ucapan selamat untuk kelahiran bayi [anak pertama/kedua] milik [relasi]. Variasikan: doa kehangatan untuk bayi, dukungan untuk ibu yang baru melahirkan (sering terlupakan!), ucapan lucu ringan untuk chat grup, dan versi panjang menyentuh. Sertakan juga 3 ide bantuan konkret yang bisa ditawarkan kepada pasangan baru ini selain ucapan, karena tindakan kecil sering lebih berarti."},
     {t:"Ucapan Wisuda", p:"Buatkan 4 pilihan ucapan wisuda untuk [relasi: anak, adik, sahabat] yang lulus [jenjang] dari [bidang]. Variasikan: bangga yang emosional mengenang perjuangannya, motivasi langkah berikutnya yang tidak membosankan, humor ringan soal dunia kerja yang menanti, dan doa singkat tulus. Sertakan versi caption Instagram dengan emoji secukupnya, dan saran konsep foto yang menyenangkan."},
     {t:"Ucapan Hari Raya", p:"Buatkan 6 pilihan ucapan untuk [hari raya: Idul Fitri, Natal, Tahun Baru Imlek, Nyepi, Hari Kemerdekaan] untuk berbagai penerima: keluarga dekat, teman berbeda keyakinan bila relevan, rekan kerja, klien, dan unggahan sosial media umum. Tiap ucapan sesuai sopan santun momen tersebut, personal dan hangat, tidak asal template. Sertakan versi singkat untuk broadcast dan versi panjang untuk orang terdekat."},
     {t:"Kata Sambutan MC", p:"Buatkan naskah sambutan MC untuk acara [jenis acara] yang dihadiri [jenis tamu], durasi [menit]. Isi: pembuka salam sesuai adat dan agama para tamu, pengantar suasana yang menghangatkan, perkenalan singkat acara dan rangkaiannya, pengantar tokoh yang akan bicara, dan penutup dengan doa atau harapan. Sertakan naskah transisi antar segmen dan tips improvisasi bila ada perubahan mendadak."},
     {t:"Pidato Formal Singkat", p:"Buatkan pidato [durasi, misal: 5 menit] untuk [kesempatan: perpisahan sekolah, acara komunitas, peresmian] oleh [siapa yang bicara]. Struktur: salam pembuka lengkap, pembuka yang langsung menangkap perhatian dengan cerita atau fakta, isi dengan 2-3 pesan utama yang dibangun dari pengalaman nyata, dan penutup yang mengangkat semangat plus ucapan terima kasih. Nada formal tapi manusiawi, hindari jargon kosong."},
     {t:"Rencana Ulang Tahun Anak", p:"Buatkan rencana acara ulang tahun anak [usia] bertema [tema] untuk [jumlah] anak tamu dengan budget [jumlah]. Sertakan: rundown 2 jam yang mempertahankan perhatian anak, 5 permainan sesuai usia dengan alat sederhana, dekorasi buatan sendiri yang murah tapi cantik, menu yang disukai anak dan tetap ada untuk orang tua, dan souvenir buatan sendiri. Sertakan daftar belanja dan persiapan dari H-7 sampai hari H."},
     {t:"Kumpul Keluarga & Arisan", p:"Buatkan rencana kumpul keluarga/arisan di rumah untuk [jumlah orang] dengan budget [jumlah]. Cakup: menu potluck yang dibagi per keluarga supaya tidak berat satu orang, rundown santai [durasi], 5 permainan atau aktivitas lintas usia dari anak sampai kakek-nenek, sistem dokumentasi kenangan, dan ide kecil berkesan seperti video ucapan atau album digital bersama. Sertakan pesan undangan siap kirim ke grup WhatsApp."},
     {t:"Kata Dukungan Saat Sakit", p:"Buatkan 4 pilihan pesan dukungan untuk [relasi] yang sedang [kondisi: sakit, operasi, orang terdekat sakit]. Prinsip: tidak memaksa semangat, tidak menggurui, hadir tanpa menambah beban. Variasikan: pesan singkat hangat untuk chat, tawaran bantuan konkret (bukan sekadar kabari kalau butuh), pesan untuk yang sedang dirawat, dan pesan untuk keluarga yang menemani. Sertakan apa yang sebaiknya tidak disebutkan."},
     {t:"Pesan Minta Maaf", p:"Buatkan pesan permintaan maaf yang tulus untuk [relasi] karena [kesalahan yang terjadi]. Struktur: pengakuan langsung tanpa banyak beralasan, pemahaman atas perasaan yang terluka, tanggung jawab tanpa menyalahkan keadaan, perbaikan konkret yang akan dilakukan, dan ruang bagi mereka untuk menyampaikan perasaannya. Buat 3 versi tingkat kedekatan: teman dekat, rekan kerja, dan keluarga. Hindari kata tapi setelah permintaan maaf."},
     {t:"Rencana Surprise Pasangan", p:"Buatkan rencana kejutan untuk [pasangan] di momen [ulang tahun/anniversary/apa saja] dengan budget [jumlah]. Ide: rangkaian kejutan kecil sepanjang hari alih-alih satu besar, petunjuk berburu hadiah di rumah, makan spesial buatan sendiri dengan dekor sederhana, video kompilasi dari orang terdekat, atau mengulang kenangan tanggal penting kalian. Sertakan rundown, daftar persiapan, dan tips menjaga kerahasiaan rencananya."},
     {t:"Games Kumpul-Kumpul", p:"Buatkan 8 ide permainan untuk [acara: kumpul keluarga, arisan, gathering kantor] dengan [jumlah orang] peserta lintas usia. Tiap permainan: cara mainnya langkah demi langkah, alat yang dibutuhkan (prioritaskan yang ada di rumah), durasi, cara menang, dan tingkat kekacauan yang menyenangkan. Sertakan 2 permainan tanpa alat sama sekali, 1 permainan untuk mencairkan suasana awal, dan tips MC dadakan membawakan dengan seru."},
     {t:"Toast & Kata Selamat", p:"Buatkan 4 pilihan kata toast/selamat untuk momen [makan malam keluarga, sukses proyek, momen pencapaian] yang disampaikan sebelum makan atau merayakan. Tiap versi 20-40 detik: pembuka yang menghadirkan semua orang, cerita atau alasan spesifik perayaan ini, harapan atau apresiasi tulus, dan penutup yang mengajak bersulang atau berdoa. Variasikan nada: hangat, jenaka, khidmat, dan ringan spontan."},
     {t:"Caption Ulang Tahun Diri", p:"Buatkan 5 pilihan caption Instagram untuk ulang tahunku ke-[usia] tahun dengan gaya berbeda: bersyukur reflektif soal tahun yang lalu, lucu jujur soal bertambah umur, singkat padat dengan foto, visi dan harapan tahun baru, dan versi puitis ringan. Sertakan saran emoji dan 5 hashtag relevan. Hindari nada berlebihan, cari yang jujur dan menyenangkan seolah diucapkan teman kepada diri sendiri."},
     {t:"Ucapan Terima Kasih Orang Tua", p:"Buatkan pesan terima kasih yang dalam untuk [ibu/ayah/kedua orang tua] dengan kesempatan [hari ibu, ulang tahun, tanpa alasan khusus]. Sertakan: pengakuan atas pengorbanan spesifik yang selama ini tidak terucap (berdasarkan info ini: [ceritakan pengorbanan mereka]), permintaan maaf atas hal yang membuat mereka khawatir, doa dan janji yang realistis, dan kalimat yang sering sulit diucapkan langsung. Buat versi panjang untuk ditulis dan versi singkat untuk chat."},
     {t:"Teks Undangan Digital", p:"Buatkan teks undangan digital untuk [acara: pernikahan, aqiqah, ulang tahun, syukuran] pada [hari, tanggal, jam] di [tempat]. Isi: pembuka yang hangat, informasi acara lengkap dan rapi, narasi mengundang yang sopan dan menyentuh, info konfirmasi kehadiran, dan penutup yang berterima kasih. Buat 3 versi: formal untuk tamu senior dan rekan kerja, hangat untuk teman sebaya, dan singkat untuk broadcast WhatsApp. Sertakan saran urutan informasi terbaik."}
    ]}
  ],

  // State
  state: { cat: 'all', q: '' },
  favs: new Set(),
  current: null,
  root: null, // canvas root element

  init() {},

  mount() {
    this.favs = new Set(this._load('bp_favs', []));
    this.renderSidebar();
    this.renderCanvas();
  },

  unmount() {
    // Reset canvas-container styles
    const container = document.querySelector('.canvas-container');
    if (container) {
      container.style.alignItems = '';
      container.style.justifyContent = '';
      container.style.padding = '';
      container.style.overflowY = '';
      container.style.display = '';
    }
    // Close modal if open
    this.closeModal();
    WTS.State.setToolState('bank-prompt', { favs: Array.from(this.favs) });
  },

  captureState() {
    return { favs: Array.from(this.favs) };
  },

  restoreState(s) {
    if (s && s.favs) this.favs = new Set(s.favs);
    this.renderSidebar();
    this.renderCanvas();
  },

  reset() {
    this.state = { cat: 'all', q: '' };
    this.renderSidebar();
    this.renderCanvas();
  },

  showExport() {
    WTS.Notify.info('Gunakan tombol Salin pada setiap prompt untuk menyalin');
  },

  // Storage helpers
  _load(k, d) {
    try { const v = localStorage.getItem('wts:' + k); return v === null ? d : JSON.parse(v); }
    catch(e) { return d; }
  },
  _save(k, v) {
    try { localStorage.setItem('wts:' + k, JSON.stringify(v)); } catch(e) {}
  },

  // Helpers
  _esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  _hasPh(t) { return /\[[^\]\n]+\]/.test(t); },
  _phAll: /\[([^\]\n]+)\]/g,

  get ALL() {
    if (!this._all) {
      this._all = [];
      this.DATA.forEach(c => c.prompts.forEach((p, i) => this._all.push({ c, p, i, id: c.id + ':' + i })));
    }
    return this._all;
  },

  findItem(id) {
    const parts = id.split(':');
    const c = this.DATA.find(d => d.id === parts[0]);
    if (!c) return null;
    const i = +parts[1];
    if (!c.prompts[i]) return null;
    return { c, p: c.prompts[i], i, id };
  },

  /* ============================================
     SIDEBAR
     ============================================ */
  renderSidebar() {
    const sidebar = document.querySelector('.sidebar-content');
    if (!sidebar) return;
    const total = this.ALL.length;
    const cats = this.DATA.length;
    sidebar.innerHTML = `
      <div class="section-divider">Bank Prompt</div>
      <div style="padding:12px;background:var(--bg-input);border-radius:var(--radius);font-size:13px;line-height:1.6;color:var(--text-secondary)">
        <strong style="color:var(--accent)">${total}+ prompt siap pakai</strong> dalam ${cats} kategori. Semua prompt bisa langsung disalin ke ChatGPT, Gemini, Claude, atau AI lainnya.
      </div>

      <div class="text-stats" style="grid-template-columns:1fr 1fr;margin-top:12px">
        <div class="stat-card"><div class="label">Total Prompt</div><div class="value">${total}</div></div>
        <div class="stat-card"><div class="label">Favorit</div><div class="value" id="bp-fav-count">${this.favs.size}</div></div>
      </div>

      <div class="section-divider">Filter Kategori</div>
      <div id="bp-cat-list" style="display:flex;flex-direction:column;gap:4px;max-height:300px;overflow-y:auto">
        ${this.renderCatList()}
      </div>

      <div class="section-divider">Aksi</div>
      <button class="btn-block btn-secondary mb-2" data-action="random">🎲 Prompt Acak</button>
      <button class="btn-block btn-secondary mb-2" data-action="show-fav">❤️ Lihat Favorit</button>
      <button class="btn-block btn-secondary" data-action="show-all">📋 Semua Prompt</button>

      <div class="section-divider">Tips</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.6">
        <p style="margin-bottom:6px">• Tulisan dalam <strong style="color:var(--accent)">[kurung siku]</strong> adalah bagian yang perlu diganti dengan data Anda.</p>
        <p style="margin-bottom:6px">• Klik "Isi & Salin" untuk mengisi placeholder secara interaktif.</p>
        <p style="margin-bottom:6px">• Tekan ❤️ pada kartu untuk menyimpan ke favorit.</p>
        <p>• Favorit tersimpan otomatis di perangkat Anda.</p>
      </div>
    `;

    sidebar.querySelectorAll('[data-action]').forEach(el => {
      el.onclick = () => this.handleAction(el.dataset.action);
    });

    sidebar.querySelectorAll('[data-cat]').forEach(el => {
      el.onclick = () => {
        this.state.cat = el.dataset.cat;
        this.renderSidebar();
        this.renderCanvas();
      };
    });
  },

  renderCatList() {
    let html = `<div class="element-list-item ${this.state.cat === 'all' ? 'selected' : ''}" data-cat="all" style="cursor:pointer">
      <span class="name">🗂️ Semua Kategori</span>
      <span class="tool-badge">${this.ALL.length}</span>
    </div>`;
    html += `<div class="element-list-item ${this.state.cat === 'fav' ? 'selected' : ''}" data-cat="fav" style="cursor:pointer">
      <span class="name">❤️ Favorit</span>
      <span class="tool-badge">${this.favs.size}</span>
    </div>`;
    this.DATA.forEach(c => {
      html += `<div class="element-list-item ${this.state.cat === c.id ? 'selected' : ''}" data-cat="${c.id}" style="cursor:pointer">
        <span class="name">${c.emoji} ${this._esc(c.name)}</span>
        <span class="tool-badge">${c.prompts.length}</span>
      </div>`;
    });
    return html;
  },

  handleAction(action) {
    if (action === 'random') {
      const x = this.ALL[Math.floor(Math.random() * this.ALL.length)];
      this.openModal(x);
    } else if (action === 'show-fav') {
      this.state.cat = 'fav';
      this.renderSidebar();
      this.renderCanvas();
    } else if (action === 'show-all') {
      this.state.cat = 'all';
      this.state.q = '';
      this.renderSidebar();
      this.renderCanvas();
    }
  },

  /* ============================================
     CANVAS - render langsung, bukan iframe
     ============================================ */
  renderCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;

    // Fix canvas-container to allow scrolling for tall content
    container.style.alignItems = 'flex-start';
    container.style.justifyContent = 'flex-start';
    container.style.padding = '0';
    container.style.overflowY = 'auto';
    container.style.display = 'block';

    // Inject scoped styles (only once)
    if (!document.getElementById('bp-styles')) {
      const style = document.createElement('style');
      style.id = 'bp-styles';
      style.textContent = `
        .bp-root { max-width: 1200px; margin: 0 auto; padding: 20px; color: var(--text-primary); width: 100%; }
        .canvas-container:has(.bp-root) { align-items: flex-start !important; justify-content: flex-start !important; padding: 0 !important; overflow-y: auto !important; }
        .bp-search-wrap { position: relative; margin-bottom: 16px; }
        .bp-search { width: 100%; padding: 12px 16px 12px 42px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--bg-input); color: var(--text-primary); font-size: 14px; outline: none; transition: border-color 0.2s, box-shadow 0.2s; font-family: inherit; }
        .bp-search:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
        .bp-search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); opacity: 0.6; font-size: 16px; pointer-events: none; }
        .bp-chips { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 16px; scrollbar-width: none; }
        .bp-chips::-webkit-scrollbar { display: none; }
        .bp-chip { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--bg-panel); color: var(--text-primary); font-weight: 600; font-size: 13px; cursor: pointer; white-space: nowrap; transition: all 0.2s; font-family: inherit; }
        .bp-chip:hover { border-color: var(--accent); }
        .bp-chip.active { background: var(--accent); border-color: var(--accent); color: #fff; }
        .bp-chip .count { background: var(--accent-soft); color: var(--accent); border-radius: 999px; padding: 1px 8px; font-size: 11px; font-weight: 700; }
        .bp-chip.active .count { background: rgba(255,255,255,0.25); color: #fff; }
        .bp-section { margin-bottom: 24px; }
        .bp-sec-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .bp-sec-head h2 { font-size: 16px; font-weight: 700; }
        .bp-sec-count { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; }
        .bp-sec-line { flex: 1; height: 1px; background: var(--border); }
        .bp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
        .bp-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
        .bp-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); }
        .bp-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
        .bp-cat-badge { font-size: 11px; font-weight: 700; color: var(--accent); background: var(--accent-soft); padding: 3px 10px; border-radius: 999px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .bp-fav-btn { background: none; border: none; font-size: 16px; cursor: pointer; padding: 2px; transition: transform 0.15s; }
        .bp-fav-btn:hover { transform: scale(1.25); }
        .bp-card-title { font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 6px; color: var(--text-primary); }
        .bp-card-text { font-size: 12px; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 10px; line-height: 1.5; flex: 1; }
        .bp-card-actions { display: flex; gap: 6px; }
        .bp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .bp-btn-primary { background: var(--accent); color: #fff; flex: 1; }
        .bp-btn-primary:hover { background: var(--accent-hover); }
        .bp-btn-ghost { background: var(--bg-elevated); border-color: var(--border); color: var(--text-secondary); }
        .bp-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
        .bp-empty { text-align: center; padding: 60px 20px; color: var(--text-muted); }
        .bp-empty .icon { font-size: 48px; opacity: 0.3; margin-bottom: 12px; }
        .bp-empty h3 { font-size: 16px; color: var(--text-secondary); margin-bottom: 6px; }
        .bp-empty p { font-size: 13px; }
        .bp-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); z-index: 500; display: none; align-items: center; justify-content: center; padding: 20px; }
        .bp-modal-overlay.open { display: flex; }
        .bp-modal { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; max-width: 640px; width: 100%; max-height: 85vh; overflow-y: auto; padding: 24px; box-shadow: var(--shadow-lg); }
        .bp-modal-close { position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-primary); cursor: pointer; font-size: 16px; }
        .bp-modal h3 { font-size: 18px; font-weight: 700; margin: 8px 0 6px; padding-right: 40px; }
        .bp-modal-hint { font-size: 12px; color: var(--text-muted); margin-bottom: 14px; }
        .bp-modal-hint b { color: var(--accent); }
        .bp-inputs { display: grid; gap: 10px; margin-bottom: 14px; }
        .bp-inputs label { display: block; font-size: 11px; font-weight: 700; margin-bottom: 4px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.04em; }
        .bp-inputs input { width: 100%; padding: 9px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-input); color: var(--text-primary); font-family: inherit; font-size: 13px; outline: none; }
        .bp-inputs input:focus { border-color: var(--accent); }
        .bp-preview-label { font-size: 11px; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-secondary); }
        .bp-preview { white-space: pre-wrap; font-size: 13px; line-height: 1.6; background: var(--bg-input); border: 1px solid var(--border); border-radius: 8px; padding: 14px; max-height: 240px; overflow-y: auto; color: var(--text-primary); }
        .bp-preview mark { background: var(--accent-soft); color: var(--accent); font-weight: 700; padding: 0 2px; border-radius: 2px; }
        .bp-modal-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        @media (max-width: 768px) { .bp-grid { grid-template-columns: 1fr; } .bp-root { padding: 12px; } }
      `;
      document.head.appendChild(style);
    }

    const items = this.visibleItems();
    let html = `<div class="bp-root">
      <div class="bp-search-wrap">
        <span class="bp-search-icon">🔍</span>
        <input class="bp-search" type="search" placeholder="Cari prompt... mis. caption, resep, CV, jurnal" value="${this._esc(this.state.q)}" id="bp-search-input">
      </div>
      <div class="bp-chips">
        <button class="bp-chip ${this.state.cat === 'all' ? 'active' : ''}" data-cat="all">🗂️ Semua <span class="count">${this.ALL.length}</span></button>
        <button class="bp-chip ${this.state.cat === 'fav' ? 'active' : ''}" data-cat="fav">❤️ Favorit <span class="count">${this.favs.size}</span></button>
        ${this.DATA.map(c => `<button class="bp-chip ${this.state.cat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.emoji} ${this._esc(c.name)} <span class="count">${c.prompts.length}</span></button>`).join('')}
      </div>
    `;

    if (items.length === 0) {
      html += `<div class="bp-empty">
        <div class="icon">${this.state.cat === 'fav' ? '🤍' : '🔎'}</div>
        <h3>${this.state.cat === 'fav' ? 'Belum ada favorit' : 'Belum ada prompt yang cocok'}</h3>
        <p>${this.state.cat === 'fav' ? 'Tekan ❤️ pada kartu prompt untuk menyimpannya di sini.' : 'Coba kata kunci lain atau lihat semua kategori.'}</p>
      </div>`;
    } else {
      // Group by category
      const groups = new Map();
      items.forEach(x => {
        if (!groups.has(x.c.id)) groups.set(x.c.id, []);
        groups.get(x.c.id).push(x);
      });
      groups.forEach(arr => {
        const c = arr[0].c;
        html += `<div class="bp-section">
          <div class="bp-sec-head">
            <h2>${c.emoji} ${this._esc(c.name)}</h2>
            <span class="bp-sec-count">${arr.length} prompt</span>
            <span class="bp-sec-line"></span>
          </div>
          <div class="bp-grid">
            ${arr.map(x => this.cardHtml(x)).join('')}
          </div>
        </div>`;
      });
    }

    html += `</div>`;

    // Modal
    html += `<div class="bp-modal-overlay" id="bp-modal-overlay">
      <div class="bp-modal" style="position:relative">
        <button class="bp-modal-close" id="bp-modal-close">✕</button>
        <span class="bp-cat-badge" id="bp-m-cat"></span>
        <h3 id="bp-m-title"></h3>
        <p class="bp-modal-hint" id="bp-m-hint">Ganti tulisan dalam <b>[kurung siku]</b> dengan datamu di kolom di bawah. Boleh dikosongkan.</p>
        <div id="bp-m-inputs-wrap" style="display:none"><div class="bp-inputs" id="bp-m-inputs"></div></div>
        <div style="margin-top:16px">
          <div class="bp-preview-label">Prompt jadi</div>
          <div class="bp-preview" id="bp-m-preview"></div>
        </div>
        <div class="bp-modal-actions">
          <button class="bp-btn bp-btn-primary" id="bp-m-copy-filled">📋 Salin Prompt Jadi</button>
          <button class="bp-btn bp-btn-ghost" id="bp-m-copy-raw">Salin Tanpa Mengisi</button>
        </div>
      </div>
    </div>`;

    container.innerHTML = html;
    this.bindCanvasEvents();
  },

  cardHtml(x) {
    const isFav = this.favs.has(x.id);
    const openLabel = this._hasPh(x.p.p) ? '✏️ Isi & Salin' : '👁️ Lihat & Salin';
    return `<div class="bp-card" data-id="${x.id}">
      <div class="bp-card-head">
        <span class="bp-cat-badge">${x.c.emoji} ${this._esc(x.c.name)}</span>
        <button class="bp-fav-btn" data-act="fav" title="Simpan ke favorit">${isFav ? '❤️' : '🤍'}</button>
      </div>
      <h3 class="bp-card-title">${this._esc(x.p.t)}</h3>
      <p class="bp-card-text">${this._esc(x.p.p)}</p>
      <div class="bp-card-actions">
        <button class="bp-btn bp-btn-primary" data-act="open">${openLabel}</button>
        <button class="bp-btn bp-btn-ghost" data-act="copy">📋</button>
      </div>
    </div>`;
  },

  visibleItems() {
    const q = this.state.q.trim().toLowerCase();
    let items = this.ALL;
    if (this.state.cat !== 'all' && this.state.cat !== 'fav') {
      items = items.filter(x => x.c.id === this.state.cat);
    }
    if (q) {
      items = items.filter(x => (x.p.t + ' ' + x.p.p + ' ' + x.c.name).toLowerCase().includes(q));
    }
    if (this.state.cat === 'fav') {
      items = items.filter(x => this.favs.has(x.id));
    }
    return items;
  },

  bindCanvasEvents() {
    const root = document.querySelector('.bp-root');
    if (!root) return;

    // Search
    const search = document.getElementById('bp-search-input');
    if (search) {
      let deb = null;
      search.addEventListener('input', e => {
        clearTimeout(deb);
        deb = setTimeout(() => {
          this.state.q = e.target.value;
          // Re-render only results, not search input (preserve focus)
          this.renderCanvas();
          // Restore focus
          const newSearch = document.getElementById('bp-search-input');
          if (newSearch) {
            newSearch.focus();
            newSearch.setSelectionRange(newSearch.value.length, newSearch.value.length);
          }
        }, 150);
      });
    }

    // Chips
    root.querySelectorAll('.bp-chip').forEach(chip => {
      chip.onclick = () => {
        this.state.cat = chip.dataset.cat;
        this.renderSidebar();
        this.renderCanvas();
      };
    });

    // Card actions
    root.querySelectorAll('.bp-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelectorAll('[data-act]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const act = btn.dataset.act;
          const x = this.findItem(id);
          if (!x) return;
          if (act === 'fav') {
            if (this.favs.has(id)) {
              this.favs.delete(id);
              WTS.Notify.info('Dihapus dari favorit');
            } else {
              this.favs.add(id);
              WTS.Notify.success('Disimpan ke favorit');
            }
            this._save('bp_favs', Array.from(this.favs));
            this.renderSidebar();
            this.renderCanvas();
          } else if (act === 'copy') {
            this.copyText(x.p.p);
          } else if (act === 'open') {
            this.openModal(x);
          }
        };
      });
    });

    // Modal events
    document.getElementById('bp-modal-close')?.addEventListener('click', () => this.closeModal());
    document.getElementById('bp-modal-overlay')?.addEventListener('click', e => {
      if (e.target.id === 'bp-modal-overlay') this.closeModal();
    });
    document.getElementById('bp-m-copy-filled')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current._filled || this.current.p.p);
    });
    document.getElementById('bp-m-copy-raw')?.addEventListener('click', () => {
      if (this.current) this.copyText(this.current.p.p);
    });
  },

  copyText(text) {
    const msg = this._hasPh(text)
      ? 'Tersalin! Jangan lupa ganti tulisan dalam [kurung siku].'
      : 'Prompt tersalin! Tempel ke ChatGPT, Gemini, atau Claude.';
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
        WTS.Notify.success(msg);
      } catch(e) {
        WTS.Notify.error('Gagal menyalin. Coba salin manual.');
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => WTS.Notify.success(msg)).catch(fallback);
    } else {
      fallback();
    }
  },

  openModal(x) {
    this.current = x;
    this.current._filled = x.p.p;
    document.getElementById('bp-m-cat').textContent = x.c.emoji + ' ' + x.c.name;
    document.getElementById('bp-m-title').textContent = x.p.t;

    // Extract placeholders
    const phs = [];
    (x.p.p.match(this._phAll) || []).forEach(tok => {
      const name = tok.slice(1, -1);
      if (!phs.includes(name)) phs.push(name);
    });

    document.getElementById('bp-m-hint').style.display = phs.length === 0 ? 'none' : 'block';
    document.getElementById('bp-m-inputs-wrap').style.display = phs.length === 0 ? 'none' : 'block';
    document.getElementById('bp-m-inputs').innerHTML = phs.map((ph, i) =>
      `<div><label for="bp-ph${i}">${this._esc(ph)}</label><input id="bp-ph${i}" data-ph="${this._esc(ph)}" placeholder="Ketik di sini... boleh dikosongkan" autocomplete="off"></div>`
    ).join('');

    this.updatePreview();
    document.getElementById('bp-modal-overlay').classList.add('open');

    // Bind input events
    document.querySelectorAll('#bp-m-inputs input').forEach(inp => {
      inp.addEventListener('input', () => this.updatePreview());
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (this.current) this.copyText(this.current._filled || this.current.p.p);
        }
      });
    });

    // Focus first input
    const first = document.querySelector('#bp-m-inputs input');
    if (first) setTimeout(() => first.focus(), 60);
  },

  updatePreview() {
    if (!this.current) return;
    let t = this.current.p.p;
    document.querySelectorAll('#bp-m-inputs input').forEach(inp => {
      const v = inp.value.trim();
      if (v) {
        const token = '[' + inp.dataset.ph + ']';
        t = t.split(token).join(v);
      }
    });
    this.current._filled = t;
    // Render with highlighted remaining placeholders
    const escaped = this._esc(t);
    const highlighted = escaped.replace(this._phAll, '<mark>[$1]</mark>');
    document.getElementById('bp-m-preview').innerHTML = highlighted;
  },

  closeModal() {
    document.getElementById('bp-modal-overlay')?.classList.remove('open');
    this.current = null;
  },
};

console.log('Bank Prompt (native) loaded -', WTS.Tools.BankPrompt.DATA.reduce((a, c) => a + c.prompts.length, 0), 'prompts');
