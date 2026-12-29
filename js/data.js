// Semua isi portofolio diambil dari file ini. Ubah atau tambah entri di sini, lalu muat ulang halaman.
// status: "live" (ada demo), "dev" (sedang dikerjakan), atau "" (kode saja).
// private: true menampilkan label PRIVAT dan menonaktifkan tautan.
// en: { ... } berisi teks versi Inggris. Field di dalamnya menggantikan field yang sama saat halaman dibuka dengan ?lang=en.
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
    linkedin: "muh-khaidir-nur-42b640371",
    services: "https://khaidir16.github.io/rixx/",
    sinceYear: 2024,
    cv: { id: "assets/cv/CV-Muh-Khaidir-Nur-ID.pdf", en: "assets/cv/CV-Muh-Khaidir-Nur-EN.pdf" },
    // The first photo shows on load; dragging or tapping the photo cycles through the rest.
    photos: ["assets/foto.webp?v=2", "assets/foto-3.webp"],
    quote: "Data baru berguna setelah orang bisa memakainya untuk memutuskan sesuatu.",
    en: {
      bio: "I build explainable machine learning models and the web apps that use them. As an Informatics student, I regularly write informatics journal articles on early warning, disaster risk, and geospatial data in Indonesia.",
      tagline: ["Turning data", "into decisions", "and apps."],
      quote: "Data becomes useful only once people can use it to decide something."
    }
  },

  // Kategori untuk filter di bagian "Semua proyek". Setiap proyek memilih satu atau lebih id lewat field cat.
  categories: [
    { id: "web", name: "Web", en: { name: "Web" } },
    { id: "ml", name: "Data & ML", en: { name: "Data & ML" } },
    { id: "sys", name: "Sistem & DevOps", en: { name: "Systems & DevOps" } },
    { id: "edu", name: "Edukasi", en: { name: "Education" } },
    { id: "mobile", name: "Mobile", en: { name: "Mobile" } },
    { id: "algo", name: "Algoritma", en: { name: "Algorithms" } },
    { id: "game", name: "Game", en: { name: "Game" } }
  ],

  featured: ["musikku", "rixxai", "snack", "flood", "undangan-digital", "rixx", "greencart", "serasi"],

  projects: [
    { id: "musikku", name: "SEPONGGEE", cat: ["web", "mobile"], desc: "Pemutar musik gratis bergaya Spotify dengan pencarian langsung, playlist, serta build Android dan iOS.", about: "Aplikasi pemutar musik gratis yang mirip Spotify. Pengguna bisa mencari lagu, menyusun playlist, dan memasang aplikasinya di Android atau iOS.", tech: "JavaScript · HTML · CSS", cover: "Pemutar musik · Web & mobile", year: 2026, status: "live", url: "https://khasic-8137b.web.app/#/", img: "assets/shots/musikku.webp", en: { desc: "Free Spotify-style music player with live search, playlists, and Android and iOS builds.", about: "A free music player similar to Spotify. Users can search for songs, build playlists, and install the app on Android or iOS.", cover: "Music player · Web & mobile" } },
    { id: "rixxai", name: "RixxAI", cat: ["web", "ml"], desc: "Web chat AI gratis tanpa login yang menjalankan model AI lokal lewat Ollama di server GPU sendiri.", about: "Situs chat AI gratis yang semua modelnya berjalan di server sendiri, bukan lewat API berbayar. Pengguna bisa memilih 12 model dan 5 persona (umum, kode, penerjemah, medis, dan bahasa daerah), bertanya tentang isi PDF atau DOCX dengan kutipan sumbernya, dan riwayat chat tersimpan di browser.", tech: "Python · FastAPI · Ollama", cover: "AI lokal gratis · Web chat", year: 2026, status: "live", url: "https://khaidir16.github.io/rixxai/", img: "assets/shots/rixxai.webp", en: { desc: "Free AI chat website without login, running local AI models through Ollama on my own GPU server.", about: "A free AI chat site whose models all run on my own server instead of a paid API. Users can pick from 12 models and 5 personas (general, code, translator, medical, and regional languages), ask questions about a PDF or DOCX with cited sources, and keep their chat history in the browser.", cover: "Free local AI · Web chat" } },
    { id: "snack", name: "Steal a Snack", cat: ["game"], desc: "Map game simulator Roblox: beli camilan dari belt, kumpulkan income, curi camilan base pemain lain, lalu rebirth.", about: "Game Roblox untuk 8 pemain dengan satu base dua lantai per pemain. Ada 12 camilan dengan 5 tingkat kelangkaan, mutasi Gold sampai Rainbow, event dunia setiap 150 detik, toko tool, 6 level rebirth, dan progres yang tersimpan di DataStore. Map dan skripnya dibangun di Roblox Studio.", tech: "Luau · Roblox Studio", cover: "Map game · Roblox", year: 2026, status: "dev", private: true, en: { desc: "Roblox simulator map: buy snacks from a belt, collect income, steal snacks from other bases, then rebirth.", about: "A Roblox game for 8 players with one two-floor base each. It has 12 snacks in 5 rarity tiers, Gold to Rainbow mutations, a world event every 150 seconds, a tool shop, 6 rebirth levels, and progress saved in DataStore. The map and scripts were built in Roblox Studio.", cover: "Game map · Roblox" } },
    { id: "cloudgame", name: "Cloud Game GPU", cat: ["sys"], desc: "Menjalankan game di server GPU NVIDIA L40S dan mengalirkannya ke browser lewat WebRTC tanpa akses root.", tech: "Shell · WebRTC · NVENC", year: 2026, status: "", private: true, en: { desc: "Runs games on an NVIDIA L40S GPU server and streams them to the browser over WebRTC without root access." } },
    { id: "flood", name: "Makassar Flood Risk Explorer", cat: ["ml", "web"], desc: "Dasbor offline risiko banjir Kota Makassar: bahaya, keterpaparan, kerentanan, dan penjelasan model SHAP.", about: "Peta interaktif tingkat risiko banjir di tiap wilayah Kota Makassar. Skor risikonya dihitung model machine learning, lalu SHAP menunjukkan faktor yang paling berpengaruh.", tech: "HTML · Leaflet · SHAP", cover: "Dasbor risiko banjir · ML", year: 2026, status: "live", url: "https://khaidir16.github.io/makassar-flood-risk-dashboard/", img: "assets/shots/flood.webp", en: { desc: "Offline flood risk dashboard for Makassar: hazard, exposure, vulnerability, and SHAP model explanations.", about: "An interactive map of flood risk across Makassar. A machine learning model computes the risk scores, and SHAP shows which factors matter most.", cover: "Flood risk dashboard · ML" } },
    { id: "sara", name: "Sara Pataanguna", cat: ["web", "edu"], desc: "Web bahan ajar pendidikan karakter berbasis etnososiologi, lengkap dengan asesmen dan dasbor peneliti.", tech: "Next.js · Supabase", year: 2026, status: "dev", private: true, en: { desc: "Character education teaching materials based on ethnosociology, with assessments and a researcher dashboard." } },
    { id: "undangan-digital", name: "Undangan Digital", cat: ["web"], desc: "Web gratis untuk membuat undangan pernikahan dengan 50 template, 90 font, tautan bernama untuk tiap tamu, dan check-in kode QR.", about: "Siapa pun bisa membuat undangan pernikahan sendiri tanpa akun dan tanpa biaya. Pilih satu dari 50 template, atur font dan lagunya, lalu kirim tautan bernama ke setiap tamu lewat WhatsApp.", tech: "JavaScript · HTML · CSS", cover: "Pembuat undangan · Gratis", year: 2026, status: "live", url: "https://khaidir16.github.io/undangan-digital/", img: "assets/shots/undangan-digital.webp", en: { name: "Digital Invitations", desc: "Free web app for making wedding invitations with 50 templates, 90 fonts, a named link for each guest, and QR code check-in.", about: "Anyone can make their own wedding invitation without an account and at no cost. Pick one of 50 templates, set the fonts and music, then send a named link to each guest over WhatsApp.", cover: "Invitation maker · Free" } },
    { id: "rixx", name: "RIXX", cat: ["web"], desc: "Situs jasa website, aplikasi, dokumen, dan pendampingan paper dengan nota pesanan yang terkirim ke WhatsApp.", about: "Situs untuk jasa yang saya kerjakan. Pengunjung memilih layanan di nota pesanan, lalu pesannya tersusun otomatis di WhatsApp. Ada juga halaman tiap layanan dan abstrak riset saya.", tech: "Next.js · React · TypeScript", cover: "Situs jasa · Nota WhatsApp", year: 2026, status: "live", url: "https://khaidir16.github.io/rixx/", img: "assets/shots/rixx.webp?v=2", en: { desc: "Services site for websites, apps, documents, and paper assistance, with an order form that goes to WhatsApp.", about: "The site for the services I offer. Visitors pick services on an order form, and the message is composed in WhatsApp automatically. It also has a page for each service and abstracts of my research.", cover: "Services site · WhatsApp orders" } },
    { id: "apotek", name: "Apotek Microservices", cat: ["sys", "web"], desc: "Proyek tim UAS RPL: layanan apotek dengan API gateway, beberapa service, dan frontend.", tech: "JavaScript · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/UAS-RPL-6A-KELOMPOK-3", en: { desc: "Team project for a software engineering final exam: a pharmacy system with an API gateway, several services, and a frontend." } },
    { id: "caching", name: "Caching Observatory", cat: ["sys"], desc: "Eksperimen strategi caching dan CDN dengan dasbor React, Redis, Node.js, dan Docker Compose.", tech: "TypeScript · Redis · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/tugas-3-caching-observatory", en: { desc: "Experiments with caching and CDN strategies, with a React dashboard, Redis, Node.js, and Docker Compose." } },
    { id: "replication", name: "Database Replication Simulation", cat: ["sys"], desc: "Animasi aliran data untuk replikasi Primary/Replica, Multi Primary, sinkron, dan asinkron.", tech: "TypeScript · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/TUGAS-5---Database-Replication-Simulation-main", en: { desc: "Animated data flow for Primary/Replica, Multi Primary, synchronous, and asynchronous replication." } },
    { id: "klinik", name: "Klinik Secure SDLC", cat: ["web", "sys"], desc: "Sistem informasi klinik dengan baseline sebelum dan sesudah perbaikan keamanan untuk mengukur dampak DevSecOps.", tech: "PHP · MySQL · Docker", year: 2026, status: "", url: "https://github.com/khaidir16/klinik-secure-sdlc-uts", en: { desc: "Clinic information system with baselines before and after security fixes to measure the impact of DevSecOps." } },
    { id: "edutech", name: "EduTech SMK LMS", cat: ["mobile", "edu"], desc: "Learning management system lintas platform untuk SMK dengan target Android dan web.", tech: "Flutter · Dart", year: 2026, status: "", url: "https://github.com/khaidir16/FINAL_MOBILE-CROSS-PLATFORM", en: { desc: "Cross-platform learning management system for vocational high schools, targeting Android and the web." } },
    { id: "greencart", name: "GreenCart", cat: ["web"], desc: "Toko tanaman dan perlengkapan berkebun beserta pengujian otomatis untuk UTS Software Testing & QA.", about: "Toko online tanaman dan alat berkebun yang saya buat untuk UTS Software Testing & QA. Setiap fitur utamanya diuji otomatis dengan skenario Gherkin.", tech: "TypeScript · Gherkin", cover: "E-commerce · QA", year: 2026, status: "live", url: "https://greencart-uts.vercel.app", img: "assets/shots/greencart.webp", en: { desc: "Plant and gardening supply store with automated tests for a Software Testing & QA midterm.", about: "An online store for plants and gardening tools that I built for a Software Testing & QA midterm. Each main feature has automated tests written as Gherkin scenarios.", cover: "E-commerce · QA" } },
    { id: "cap", name: "CAP Theorem & Quorum Lab", cat: ["sys"], desc: "Simulasi CAP theorem, quorum, dan fault injection untuk praktikum sistem terdistribusi.", tech: "TypeScript", year: 2026, status: "", url: "https://github.com/khaidir16/TUGAS-4-CAP-Theorem-Simulation-App", en: { desc: "CAP theorem, quorum, and fault injection simulation for a distributed systems lab." } },
    { id: "jelajah", name: "JELAJAH Pancasila", cat: ["edu", "web"], desc: "Laboratorium Discovery dan Inquiry Learning dengan misi penemuan untuk Pendidikan Pancasila SD.", tech: "JavaScript · HTML · CSS", year: 2026, status: "live", url: "https://khaidir16.github.io/web-5-dan-6-jelajah-pancasila/", img: "assets/shots/jelajah.webp", en: { desc: "Discovery and Inquiry Learning lab with discovery missions for primary school Pancasila Education." } },
    { id: "serasi", name: "SERASI Pancasila", cat: ["edu", "web"], desc: "Laboratorium Cooperative Learning (Jigsaw, STAD, NHT, TPS) dan Role Playing untuk Pendidikan Pancasila SD.", about: "Situs belajar interaktif untuk Pendidikan Pancasila SD. Mahasiswa PGSD bisa mencoba model Cooperative Learning (Jigsaw, STAD, NHT, dan TPS) serta Role Playing secara langsung.", tech: "JavaScript · HTML · CSS", cover: "Laboratorium pembelajaran", year: 2026, status: "live", url: "https://khaidir16.github.io/web-3-dan-4-serasi-pancasila/", img: "assets/shots/serasi.webp", en: { desc: "Cooperative Learning (Jigsaw, STAD, NHT, TPS) and Role Playing lab for primary school Pancasila Education.", about: "An interactive learning site for primary school Pancasila Education. Student teachers can try the Cooperative Learning models (Jigsaw, STAD, NHT, and TPS) and Role Playing hands-on.", cover: "Learning lab" } },
    { id: "prakarsa", name: "PRAKARSA Pancasila", cat: ["edu", "web"], desc: "Laboratorium Problem-Based dan Project-Based Learning terpadu untuk mahasiswa PGSD dan dosen.", about: "Situs belajar Pendidikan Pancasila untuk mahasiswa PGSD dan dosen. Isinya simulasi Problem-Based Learning dan Project-Based Learning yang bisa dicoba langkah demi langkah.", tech: "JavaScript · HTML · CSS", cover: "PBL & PjBL · E-learning", year: 2026, status: "live", url: "https://khaidir16.github.io/web-1-dan-2-prakarsa-pancasila/", img: "assets/shots/prakarsa.webp", en: { desc: "Problem-Based and Project-Based Learning lab for student teachers and lecturers.", about: "A Pancasila Education learning site for student teachers and lecturers. It holds Problem-Based Learning and Project-Based Learning simulations that users can work through step by step.", cover: "PBL & PjBL · E-learning" } },
    { id: "ragam", name: "RAGAM Pancasila", cat: ["edu", "web"], desc: "Laboratorium Group Investigation dan Make a Match/TGT untuk Pendidikan Pancasila SD.", about: "Situs belajar Pendidikan Pancasila SD dengan model Group Investigation dan dua permainan kelas, Make a Match dan Teams Games Tournament (TGT).", tech: "JavaScript · HTML · CSS", cover: "Group Investigation & TGT", year: 2026, status: "live", url: "https://khaidir16.github.io/web-9-dan-10-ragam-pancasila/", img: "assets/shots/ragam.webp", en: { desc: "Group Investigation and Make a Match/TGT lab for primary school Pancasila Education.", about: "A primary school Pancasila Education site with the Group Investigation model and two classroom games, Make a Match and Teams Games Tournament (TGT).", cover: "Group Investigation & TGT" } },
    { id: "nurani", name: "NURANI Pancasila", cat: ["edu", "web"], desc: "Laboratorium Contextual Teaching and Learning dan Value Clarification Technique untuk Pendidikan Pancasila SD.", tech: "JavaScript · HTML · CSS", year: 2026, status: "live", url: "https://khaidir16.github.io/web-7-dan-8-nurani-pancasila/", img: "assets/shots/nurani.webp", en: { desc: "Contextual Teaching and Learning and Value Clarification Technique lab for primary school Pancasila Education." } },
    { id: "lb", name: "Load Balancer L4 & L7", cat: ["sys"], desc: "Simulasi load balancing layer 4 dan layer 7 pada gateway sistem akademik.", tech: "Python", year: 2026, status: "", url: "https://github.com/khaidir16/SIMULASI-loadbalancer-l4-dan-l7", en: { desc: "Layer 4 and layer 7 load balancing simulation on an academic system gateway." } },
    { id: "printing", name: "Printing Management", cat: ["web"], desc: "Aplikasi web untuk mengelola pesanan percetakan.", tech: "PHP", year: 2025, status: "", url: "https://github.com/khaidir16/Printing_Management", en: { desc: "Web app for managing print shop orders." } },
    { id: "boyer", name: "Kamus Jawa–Indonesia", cat: ["algo", "web"], desc: "Pencarian kata kamus berbasis web dengan algoritma Boyer-Moore.", tech: "PHP · Algoritma", year: 2026, status: "", url: "https://github.com/khaidir16/Algoritma-Boyer-Moore-untuk-Optimasi-Pencarian-Kata-Kamus-Bahasa-Jawa-Indonesia-Berbasis-Web-", en: { name: "Javanese–Indonesian Dictionary", desc: "Web-based dictionary word search with the Boyer-Moore algorithm.", tech: "PHP · Algorithms" } },
    { id: "knapsack", name: "Algoritma Knapsack", cat: ["algo"], desc: "Penyelesaian masalah knapsack dalam Python.", tech: "Python · Algoritma", year: 2026, status: "", url: "https://github.com/khaidir16/Tugas-Code-Algoritma-Knapsack", en: { name: "Knapsack Algorithm", desc: "Solving the knapsack problem in Python.", tech: "Python · Algorithms" } }
  ],

  research: [
    { title: "Explainable Ensemble Learning for Flood Risk Mapping in Makassar", area: "Risiko bencana · SHAP", url: "https://khaidir16.github.io/makassar-flood-risk-dashboard/", en: { area: "Disaster risk · SHAP" } },
    { title: "One-Day-Ahead Wildfire Occurrence Forecasting in Indonesia", area: "Observasi bumi · Ensemble learning", note: "Disiapkan untuk Jurnal INFOTEL", private: true, en: { area: "Earth observation · Ensemble learning", note: "Prepared for Jurnal INFOTEL" } },
    { title: "Early Detection of Flight Departure Delays at Held-Out U.S. Airports", area: "Peringatan dini · Kalibrasi", url: "https://github.com/khaidir16/flight-delay-early-warning", en: { area: "Early warning · Calibration" } },
    { title: "Early Warning of Retail Rice Price Spikes in Indonesia", area: "Ekonomi pangan · Forecasting", private: true, en: { area: "Food economics · Forecasting" } },
    { title: "Rural–Urban Drinking Water Gaps Across Four WHO/UNICEF JMP Editions", area: "Data global · Reproduksibilitas", private: true, en: { area: "Global data · Reproducibility" } },
    { title: "Reconstructing PM2.5 Peaks During Sensor Outages Using Neighboring Station Data", area: "Kualitas udara · Imputasi data", private: true, en: { area: "Air quality · Data imputation" } },
    { title: "Global School Bullying Trends from PISA, TIMSS, and GSHS", area: "Data survei global", private: true, en: { area: "Global survey data" } },
    { title: "Stability of Occupational AI-Exposure Rankings Across O*NET Releases", area: "AI & pasar kerja", private: true, en: { area: "AI & labor market" } },
    { title: "Forecasting Gambling Content Injection on .go.id and .ac.id Websites", area: "Keamanan web · Arsip web", private: true, en: { area: "Web security · Web archives" } },
    { title: "Predicting Kaggle Leaderboard Shake-Up From Competition Design", area: "Evaluasi ML", private: true, en: { area: "ML evaluation" } }
  ],

  education: [
    { title: "S1 Informatika", place: "Universitas Muhammadiyah Makassar", note: "IPK 3,7", when: "2023 – SEKARANG", en: { title: "BSc in Informatics", note: "GPA 3.7 / 4.0", when: "2023 – PRESENT" } },
    { title: "Fokus riset", place: "Machine learning yang dapat dijelaskan, peringatan dini, dan data geospasial", when: "BERJALAN", en: { title: "Research focus", place: "Explainable machine learning, early warning, and geospatial data", when: "ONGOING" } }
  ],

  experience: [
    {
      title: "Printing Operator & Customer Service",
      place: "CV Sany Sejahtera, Makassar",
      when: "2023 – NOV 2026",
      desc: "Mengerjakan pesanan cetak harian dan melayani pelanggan, dari persiapan file sampai hasil jadi.",
      points: [
        "Mengerjakan pesanan cetak harian, dari persiapan file sampai finishing.",
        "Membantu pelanggan menentukan spesifikasi cetak dan kebutuhan pesanan.",
        "Mengoperasikan mesin cetak dan memeriksa kualitas hasil cetak.",
        "Mengatur banyak pesanan sekaligus agar selesai tepat waktu."
      ],
      en: {
        desc: "Handled daily print orders and served customers, from file preparation to the finished product.",
        points: [
          "Handled daily printing orders, from file preparation to finishing.",
          "Assisted customers with printing specifications and order requirements.",
          "Operated printing equipment and checked the quality of finished products.",
          "Managed multiple orders and ensured timely completion."
        ]
      }
    }
  ],

  // Bagian "Sertifikat" baru tampil setelah daftar ini berisi. Format: { name, issuer, year, url }.
  certificates: [],

  skills: ["Python", "Machine Learning", "SHAP / XAI", "Data Geospasial", "R", "LaTeX", "JavaScript", "TypeScript", "React", "Next.js", "PHP", "Flutter / Dart", "Docker", "Redis", "Supabase", "Git"],
  en: { skills: ["Python", "Machine Learning", "SHAP / XAI", "Geospatial Data", "R", "LaTeX", "JavaScript", "TypeScript", "React", "Next.js", "PHP", "Flutter / Dart", "Docker", "Redis", "Supabase", "Git"] },

  process: [
    { name: "Rumuskan", text: "Mulai dari pengguna nyata dan keputusan yang perlu mereka ambil.", en: { name: "Define", text: "Start from real users and the decisions they need to make." } },
    { name: "Kumpulkan", text: "Mengumpulkan, mengaudit, dan mendokumentasikan sumber data.", en: { name: "Collect", text: "Collect, audit, and document the data sources." } },
    { name: "Modelkan", text: "Melatih, mengkalibrasi, lalu menjelaskan model dengan SHAP.", en: { name: "Model", text: "Train, calibrate, then explain the model with SHAP." } },
    { name: "Bangun", text: "Menyajikan hasil sebagai dasbor atau aplikasi web yang cepat.", en: { name: "Build", text: "Present the results as a fast dashboard or web app." } },
    { name: "Rilis", text: "Menguji, menulis dokumentasi, dan menyiapkan paket reproduksi.", en: { name: "Release", text: "Test, write documentation, and prepare a reproduction package." } }
  ]
};
