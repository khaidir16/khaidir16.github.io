// Semua isi portofolio diambil dari file ini. Ubah atau tambah entri di sini, lalu muat ulang halaman.
// status: "live" (ada demo), "dev" (sedang dikerjakan), atau "" (kode saja).
// private: true menampilkan label PRIVAT dan menonaktifkan tautan.
window.PORTFOLIO = {
  profile: {
    name: "Muh. Khaidir Nur",
    first: "MUH. KHAIDIR",
    last: "NUR",
    role: ["DATA SCIENTIST &", "WEB DEVELOPER"],
    bio: "Saya membangun model machine learning yang dapat dijelaskan dan aplikasi web yang memakainya. Sebagai mahasiswa Informatika, saya rutin menulis artikel jurnal informatika tentang peringatan dini, risiko bencana, dan data geospasial di Indonesia.",
    city: "Makassar, Indonesia",
    tagline: ["Mengubah data", "menjadi keputusan", "dan aplikasi."],
    email: "ammuparocca@gmail.com",
    // International format without "+" or spaces, as wa.me expects.
    whatsapp: "6285750281871",
    github: "khaidir16",
    instagram: "rixx_166",
    services: "https://khaidir16.github.io/rixx/",
    sinceYear: 2024,
    // The first photo shows on load; dragging or tapping the photo cycles through the rest.
    photos: ["assets/foto.webp?v=2", "assets/foto-2.webp?v=2", "assets/foto-3.webp"],
    quote: "Data baru berguna setelah orang bisa memakainya untuk memutuskan sesuatu."
  },

  featured: ["rixx", "undangan", "flood", "undangan-digital", "musikku", "greencart"],

  projects: [
    { id: "rixx", name: "RIXX", desc: "Situs jasa website, aplikasi, dokumen, dan pendampingan paper dengan nota pesanan yang terkirim ke WhatsApp.", about: "Situs untuk jasa yang saya kerjakan. Pengunjung memilih layanan di nota pesanan, lalu pesannya tersusun otomatis di WhatsApp. Ada juga halaman tiap layanan dan abstrak riset saya.", tech: "Next.js · React · TypeScript", cover: "Situs jasa · Nota WhatsApp", year: 2026, status: "live", url: "https://khaidir16.github.io/rixx/", img: "assets/shots/rixx.webp?v=2" },
    { id: "undangan", name: "Undangan Digital", desc: "Undangan pernikahan interaktif bertema Makassar dengan pilihan warna, lagu, dan foto sendiri.", about: "Undangan pernikahan bertema Makassar dengan kapal pinisi, hitung mundur, dan konfirmasi kehadiran. Nama, warna, lagu, dan fotonya bisa langsung dicoba di halaman.", tech: "React · Web Audio · SVG", cover: "Undangan interaktif", year: 2026, status: "live", url: "https://khaidir16.github.io/rixx/contoh/undangan/", img: "assets/shots/undangan.webp" },
    { id: "undangan-digital", name: "Pembuat Undangan Digital", desc: "Web gratis untuk membuat undangan pernikahan dengan 50 template, 90 font, tautan bernama untuk tiap tamu, dan check-in kode QR.", about: "Siapa pun bisa membuat undangan pernikahan sendiri tanpa akun dan tanpa biaya. Pilih satu dari 50 template, atur font dan lagunya, lalu kirim tautan bernama ke setiap tamu lewat WhatsApp.", tech: "JavaScript · HTML · CSS", cover: "Pembuat undangan · Gratis", year: 2026, status: "live", url: "https://khaidir16.github.io/undangan-digital/", img: "assets/shots/undangan-digital.webp" },
    { id: "musikku", name: "SEPONGGEE", desc: "Pemutar musik gratis bergaya Spotify dengan pencarian langsung, playlist, serta build Android dan iOS.", about: "Aplikasi pemutar musik gratis yang mirip Spotify. Pengguna bisa mencari lagu, menyusun playlist, dan memasang aplikasinya di Android atau iOS.", tech: "JavaScript · HTML · CSS", cover: "Pemutar musik · Web & mobile", year: 2026, status: "live", url: "https://khasic-8137b.web.app/#/", img: "assets/shots/musikku.webp" },
    { id: "flood", name: "Makassar Flood Risk Explorer", desc: "Dasbor offline risiko banjir Kota Makassar: bahaya, keterpaparan, kerentanan, dan penjelasan model SHAP.", about: "Peta interaktif tingkat risiko banjir di tiap wilayah Kota Makassar. Skor risikonya dihitung model machine learning, lalu SHAP menunjukkan faktor yang paling berpengaruh.", tech: "HTML · Leaflet · SHAP", cover: "Dasbor risiko banjir · ML", year: 2026, status: "live", url: "https://khaidir16.github.io/makassar-flood-risk-dashboard/", img: "assets/shots/flood.webp" },
    { id: "greencart", name: "GreenCart", desc: "Toko tanaman dan perlengkapan berkebun beserta pengujian otomatis untuk UTS Software Testing & QA.", about: "Toko online tanaman dan alat berkebun yang saya buat untuk UTS Software Testing & QA. Setiap fitur utamanya diuji otomatis dengan skenario Gherkin.", tech: "TypeScript · Gherkin", cover: "E-commerce · QA", year: 2026, status: "live", url: "https://greencart-uts.vercel.app", img: "assets/shots/greencart.webp" },
    { id: "serasi", name: "SERASI Pancasila", desc: "Laboratorium Cooperative Learning (Jigsaw, STAD, NHT, TPS) dan Role Playing untuk Pendidikan Pancasila SD.", about: "Situs belajar interaktif untuk Pendidikan Pancasila SD. Mahasiswa PGSD bisa mencoba model Cooperative Learning (Jigsaw, STAD, NHT, dan TPS) serta Role Playing secara langsung.", tech: "JavaScript · HTML · CSS", cover: "Laboratorium pembelajaran", year: 2026, status: "live", url: "https://khaidir16.github.io/web-3-dan-4-serasi-pancasila/", img: "assets/shots/serasi.webp" },
    { id: "prakarsa", name: "PRAKARSA Pancasila", desc: "Laboratorium Problem-Based dan Project-Based Learning terpadu untuk mahasiswa PGSD dan dosen.", about: "Situs belajar Pendidikan Pancasila untuk mahasiswa PGSD dan dosen. Isinya simulasi Problem-Based Learning dan Project-Based Learning yang bisa dicoba langkah demi langkah.", tech: "JavaScript · HTML · CSS", cover: "PBL & PjBL · E-learning", year: 2026, status: "live", url: "https://khaidir16.github.io/web-1-dan-2-prakarsa-pancasila/", img: "assets/shots/prakarsa.webp" },
    { id: "jelajah", name: "JELAJAH Pancasila", desc: "Laboratorium Discovery dan Inquiry Learning dengan misi penemuan untuk Pendidikan Pancasila SD.", tech: "JavaScript · HTML · CSS", year: 2026, status: "live", url: "https://khaidir16.github.io/web-5-dan-6-jelajah-pancasila/", img: "assets/shots/jelajah.webp" },
    { id: "nurani", name: "NURANI Pancasila", desc: "Laboratorium Contextual Teaching and Learning dan Value Clarification Technique untuk Pendidikan Pancasila SD.", tech: "JavaScript · HTML · CSS", year: 2026, status: "live", url: "https://khaidir16.github.io/web-7-dan-8-nurani-pancasila/", img: "assets/shots/nurani.webp" },
    { id: "ragam", name: "RAGAM Pancasila", desc: "Laboratorium Group Investigation dan Make a Match/TGT untuk Pendidikan Pancasila SD.", about: "Situs belajar Pendidikan Pancasila SD dengan model Group Investigation dan dua permainan kelas, Make a Match dan Teams Games Tournament (TGT).", tech: "JavaScript · HTML · CSS", cover: "Group Investigation & TGT", year: 2026, status: "live", url: "https://khaidir16.github.io/web-9-dan-10-ragam-pancasila/", img: "assets/shots/ragam.webp" },
    { id: "sara", name: "Sara Pataanguna", desc: "Web bahan ajar pendidikan karakter berbasis etnososiologi, lengkap dengan asesmen dan dasbor peneliti.", tech: "Next.js · Supabase", year: 2026, status: "dev", private: true },
    { id: "cloudgame", name: "Cloud Game GPU", desc: "Menjalankan game di server GPU NVIDIA L40S dan mengalirkannya ke browser lewat WebRTC tanpa akses root.", tech: "Shell · WebRTC · NVENC", year: 2026, status: "", private: true },
    { id: "edutech", name: "EduTech SMK LMS", desc: "Learning management system lintas platform untuk SMK dengan target Android dan web.", tech: "Flutter · Dart", year: 2026, status: "", url: "https://github.com/khaidir16/FINAL_MOBILE-CROSS-PLATFORM" },
    { id: "klinik", name: "Klinik Secure SDLC", desc: "Sistem informasi klinik dengan baseline sebelum dan sesudah perbaikan keamanan untuk mengukur dampak DevSecOps.", tech: "PHP · MySQL · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/klinik-secure-sdlc-uts" },
    { id: "replication", name: "Database Replication Simulation", desc: "Animasi aliran data untuk replikasi Primary/Replica, Multi Primary, sinkron, dan asinkron.", tech: "TypeScript · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/TUGAS-5---Database-Replication-Simulation-main" },
    { id: "caching", name: "Caching Observatory", desc: "Eksperimen strategi caching dan CDN dengan dasbor React, Redis, Node.js, dan Docker Compose.", tech: "TypeScript · Redis · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/tugas-3-caching-observatory" },
    { id: "cap", name: "CAP Theorem & Quorum Lab", desc: "Simulasi CAP theorem, quorum, dan fault injection untuk praktikum sistem terdistribusi.", tech: "TypeScript", year: 2026, status: "", url: "https://github.com/khaidir16/TUGAS-4-CAP-Theorem-Simulation-App" },
    { id: "lb", name: "Load Balancer L4 & L7", desc: "Simulasi load balancing layer 4 dan layer 7 pada gateway sistem akademik.", tech: "Python", year: 2026, status: "", url: "https://github.com/khaidir16/SIMULASI-loadbalancer-l4-dan-l7" },
    { id: "apotek", name: "Apotek Microservices", desc: "Proyek tim UAS RPL: layanan apotek dengan API gateway, beberapa service, dan frontend.", tech: "JavaScript · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/UAS-RPL-6A-KELOMPOK-3" },
    { id: "boyer", name: "Kamus Jawa–Indonesia", desc: "Pencarian kata kamus berbasis web dengan algoritma Boyer-Moore.", tech: "PHP · Algoritma", year: 2026, status: "", url: "https://github.com/khaidir16/Algoritma-Boyer-Moore-untuk-Optimasi-Pencarian-Kata-Kamus-Bahasa-Jawa-Indonesia-Berbasis-Web-" },
    { id: "knapsack", name: "Algoritma Knapsack", desc: "Penyelesaian masalah knapsack dalam Python.", tech: "Python · Algoritma", year: 2026, status: "", url: "https://github.com/khaidir16/Tugas-Code-Algoritma-Knapsack" },
    { id: "printing", name: "Printing Management", desc: "Aplikasi web untuk mengelola pesanan percetakan.", tech: "PHP", year: 2025, status: "", url: "https://github.com/khaidir16/Printing_Management" }
  ],

  research: [
    { title: "Explainable Ensemble Learning for Flood Risk Mapping in Makassar", area: "Risiko bencana · SHAP", url: "https://khaidir16.github.io/makassar-flood-risk-dashboard/" },
    { title: "One-Day-Ahead Wildfire Occurrence Forecasting in Indonesia", area: "Observasi bumi · Ensemble learning", note: "Disiapkan untuk Jurnal INFOTEL", private: true },
    { title: "Early Detection of Flight Departure Delays at Held-Out U.S. Airports", area: "Peringatan dini · Kalibrasi", url: "https://github.com/khaidir16/flight-delay-early-warning" },
    { title: "Early Warning of Retail Rice Price Spikes in Indonesia", area: "Ekonomi pangan · Forecasting", private: true },
    { title: "Rural–Urban Drinking Water Gaps Across Four WHO/UNICEF JMP Editions", area: "Data global · Reproduksibilitas", private: true },
    { title: "Reconstructing PM2.5 Peaks During Sensor Outages Using Neighboring Station Data", area: "Kualitas udara · Imputasi data", private: true },
    { title: "Global School Bullying Trends from PISA, TIMSS, and GSHS", area: "Data survei global", private: true },
    { title: "Stability of Occupational AI-Exposure Rankings Across O*NET Releases", area: "AI & pasar kerja", private: true },
    { title: "Forecasting Gambling Content Injection on .go.id and .ac.id Websites", area: "Keamanan web · Arsip web", private: true },
    { title: "Predicting Kaggle Leaderboard Shake-Up From Competition Design", area: "Evaluasi ML", private: true }
  ],

  education: [
    { title: "S1 Informatika", place: "Universitas Muhammadiyah Makassar", when: "SEKARANG" },
    { title: "Fokus riset", place: "Machine learning yang dapat dijelaskan, peringatan dini, dan data geospasial", when: "BERJALAN" }
  ],

  skills: ["Python", "Machine Learning", "SHAP / XAI", "Data Geospasial", "R", "LaTeX", "JavaScript", "TypeScript", "React", "Next.js", "PHP", "Flutter / Dart", "Docker", "Redis", "Supabase", "Git"],

  process: [
    { name: "Rumuskan", text: "Mulai dari pengguna nyata dan keputusan yang perlu mereka ambil." },
    { name: "Kumpulkan", text: "Mengumpulkan, mengaudit, dan mendokumentasikan sumber data." },
    { name: "Modelkan", text: "Melatih, mengkalibrasi, lalu menjelaskan model dengan SHAP." },
    { name: "Bangun", text: "Menyajikan hasil sebagai dasbor atau aplikasi web yang cepat." },
    { name: "Rilis", text: "Menguji, menulis dokumentasi, dan menyiapkan paket reproduksi." }
  ]
};
