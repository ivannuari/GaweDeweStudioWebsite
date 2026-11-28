/**
 * ============================================================================
 * DATA KONFIGURASI WEBSITE — GAWE DEWE STUDIO
 * ============================================================================
 * Anda dapat dengan mudah mengubah kontak, menambah/mengedit daftar game,
 * maupun menyesuaikan paket les Unity langsung dari file ini!
 */

const STUDIO_CONFIG = {
  studioName: "Gawe Dewe Studio",
  // Ganti nomor WhatsApp di bawah dengan format kode negara tanpa '+' (contoh: 6281234567890)
  whatsappNumber: "6281234567890",
  whatsappDisplay: "+62 812-3456-7890",
  email: "halo@gawedewestudio.com",
  location: "Indonesia (Online & Tatap Muka)",
  socials: [
    { label: "itch.io", url: "https://itch.io" },
    { label: "Roblox Group", url: "https://www.roblox.com" },
    { label: "YouTube", url: "https://www.youtube.com" },
    { label: "Instagram", url: "https://www.instagram.com" },
    { label: "GitHub", url: "https://github.com" }
  ]
};

const PORTFOLIO_GAMES = [
  {
    id: "nusantara-relic",
    title: "Relic of Golden Flame",
    engine: "Unity",
    genre: "3D Isometric Action RPG",
    platform: "PC & Android",
    year: "2026",
    status: "Featured Project",
    image: "assets/images/game-unity-1.png",
    summary: "Jelajahi reruntuhan kuno penuh teka-teki, kalahkan penjaga batu, dan kumpulkan kekuatan api emas dalam petualangan 3D isometrik.",
    description: "Dikembangkan menggunakan Unity Universal Render Pipeline (URP), game ini memadukan pertarungan hack-and-slash responsif dengan eksplorasi dungeon berisiko tinggi. Seluruh sistem AI musuh, skill combo, dan shader efek cahaya dirancang secara modular menggunakan C#.",
    features: [
      "Sistem pertarungan real-time dengan dodge, combo ringan/berat, dan skill elemen",
      "State-machine AI musuh & pertarungan Boss multi-fase",
      "Pencahayaan dinamis URP dan custom particle VFX",
      "Sistem penyimpanan progres & upgrade artefak karakter"
    ],
    tech: ["Unity 3D", "C#", "URP", "Cinemachine", "Shader Graph"],
    playUrl: "#kontak"
  },
  {
    id: "skyforge-tycoon",
    title: "SkyForge Islands Tycoon",
    engine: "Roblox Studio",
    genre: "Multiplayer Tycoon & Adventure",
    platform: "Roblox (PC, Mobile, Console)",
    year: "2026",
    status: "Playable on Roblox",
    image: "assets/images/game-roblox-1.png",
    summary: "Bangun markas pulau melayangmu sendiri, tambang kristal emas bersama teman, dan buka portal menuju pulau langit baru di Roblox!",
    description: "Pengalaman multiplayer interaktif di Roblox Studio yang menggabungkan progresi Tycoon adiktif dengan eksplorasi obby dan pulau langit. Dilengkapi penyimpanan data pemain otomatis (DataStore) yang aman dan sinkronisasi server-client menggunakan Luau.",
    features: [
      "Progresi pulau bertingkat dengan lebih dari 35 upgrade bangunan otomatis",
      "Sistem DataStore aman untuk menyimpan koin, rebirth, dan koleksi pet/item",
      "Portal antar-pulau dengan tantangan Obby berhadiah peti langka",
      "Optimasi performa UI responsif untuk pemain HP maupun PC"
    ],
    tech: ["Roblox Studio", "Luau Scripting", "DataStore", "Multiplayer Networking"],
    playUrl: "#kontak"
  },
  {
    id: "cyber-pulse-runner",
    title: "VoltRunner: Neon Overdrive",
    engine: "Unity",
    genre: "2.5D Cyber Platformer",
    platform: "PC & WebGL",
    year: "2025",
    status: "Playable Demo",
    image: "assets/images/game-unity-2.png",
    summary: "Platformer aksi berkecepatan tinggi dengan mekanik wall-dash, grapple magnetik, dan rintangan futuristik penuh lampu neon.",
    description: "Dirancang untuk menguji ketangkasan pemain dengan kontrol karakter presisi tinggi (coyote time, jump buffering, dan dash beruntun). Proyek ini juga menjadi salah satu studi kasus favorit di kelas menengah Les Unity Gawe Dewe Studio.",
    features: [
      "Custom 2D/2.5D character controller yang responsif dan presisi",
      "Sistem Time-Trial dengan leaderboard catatan waktu tercepat",
      "Efek kamera dinamis, screen-shake halus, dan soundtrack reaktif",
      "Dapat dimainkan langsung di browser melalui WebGL build"
    ],
    tech: ["Unity", "C#", "2.5D Physics", "WebGL", "DOTween"],
    playUrl: "#kontak"
  },
  {
    id: "obby-quest-legends",
    title: "Tower of Trials: Co-op Obby",
    engine: "Roblox Studio",
    genre: "Co-op Obstacle Course",
    platform: "Roblox (All Devices)",
    year: "2025",
    status: "Community Favorite",
    image: "assets/images/game-roblox-2.png",
    summary: "Tantang kerja sama tim bersama teman melewati menara rintangan dinamis, tombol teka-teki berpasangan, dan perlombaan menuju puncak.",
    description: "Map Obby modern di Roblox Studio yang menonjolkan mekanik kerja sama (co-op switches, moving platforms, dan checkpoint tim). Dibangun dengan arsitektur script modular sehingga penambahan stage baru sangat cepat dan ringan.",
    features: [
      "50+ stage kreatif dengan tingkat kesulitan bertahap & mekanik co-op",
      "Checkpoint otomatis per stage dan indikator progres pemain di layar",
      "Kustomisasi trail karakter & sistem reward harian",
      "Arsitektur ModuleScript Luau yang rapi dan bebas lag"
    ],
    tech: ["Roblox Studio", "Luau", "TweenService", "Custom UI"],
    playUrl: "#kontak"
  }
];

const UNITY_COURSES = [
  {
    level: "LEVEL 01 • PEMULA",
    title: "Unity Starter (Zero to Hero)",
    meta: "8x Pertemuan • @90 Menit • Privat 1-on-1",
    recommended: false,
    topicValue: "Daftar Les Unity - Paket Pemula (Starter)",
    description: "Cocok untuk pelajar atau pemula yang belum pernah membuat game atau belum punya dasar coding sama sekali.",
    syllabus: [
      "Pengenalan antarmuka Unity Editor, Scene, & Asset",
      "Dasar pemrograman C# dari nol (Variabel, Fungsi, Kondisi, Loop)",
      "Input pemain, Rigidbody Physics, & deteksi Collision",
      "Membuat & mem-build 2 mini-game 2D pertamamu sampai selesai"
    ]
  },
  {
    level: "LEVEL 02 • FAVORIT",
    title: "Game Developer 2D & 3D",
    meta: "12x Pertemuan • @90 Menit • Privat / Kelompok Kecil",
    recommended: true,
    topicValue: "Daftar Les Unity - Paket Game Dev 2D/3D (Intermediate)",
    description: "Paket lengkap merancang game utuh dari konsep, animasi karakter, AI musuh, UI menu, hingga siap di-export ke PC/Android.",
    syllabus: [
      "Character Controller 2D & 3D + sistem Animator State",
      "Pembuatan AI musuh, sistem Health, Score, & Inventory",
      "Desain Main Menu, HUD responsif, Audio Manager, & Save Data",
      "Proyek akhir: 1 game orisinal siap masuk portofolio / itch.io"
    ]
  },
  {
    level: "CUSTOM • MENTORING",
    title: "Privat Proyek Khusus / Lomba",
    meta: "Jadwal Fleksibel • Kurikulum Sesuai Target",
    recommended: false,
    topicValue: "Daftar Les Unity - Privat Custom Project / Tugas Akhir",
    description: "Pendampingan intensif sesuai kebutuhan spesifik kamu: tugas akhir kuliah, lomba game dev sekolah/kampus, atau rilis Play Store.",
    syllabus: [
      "Bedah ide & perencanaan arsitektur game sesuai deadline",
      "Debugging, optimasi performa, & perapihan struktur kode C#",
      "Integrasi fitur khusus ( Edukasi, Quiz, AR/VR dasar, atau Mobile Touch )",
      "Panduan build, pengujian perangkat, dan publikasi game"
    ]
  }
];

const FAQ_ITEMS = [
  {
    question: "Apakah pemula yang belum pernah coding sama sekali bisa ikut les Unity?",
    answer: "Sangat bisa! Mayoritas siswa memulai dari nol. Materi dasar C# dan logika pemrograman diajarkan perlahan sambil langsung dipraktikkan ke objek visual di dalam game, sehingga jauh lebih seru dan mudah dipahami dibanding belajar teori saja."
  },
  {
    question: "Spesifikasi laptop/PC seperti apa yang dibutuhkan untuk belajar Unity?",
    answer: "Laptop/PC Windows atau Mac dengan RAM minimal 8 GB (disarankan 16 GB untuk proyek 3D yang lebih kompleks) dan ruang penyimpanan kosong sekitar 15–20 GB sudah cukup untuk menjalankan Unity dengan lancar. Kami juga akan membantu proses instalasi di pertemuan pertama."
  },
  {
    question: "Apakah kelas dilakukan secara Online atau Offline (Tatap Muka)?",
    answer: "Fleksibel! Kelas tersedia secara Online interaktif (via Google Meet / Zoom / Discord dengan screen-sharing langsung) sehingga bisa diikuti dari seluruh Indonesia, maupun tatap muka sesuai kesepakatan lokasi dan jadwal."
  },
  {
    question: "Apakah Gawe Dewe Studio juga menerima jasa pembuatan game Unity atau map Roblox Studio?",
    answer: "Ya! Selain mengembangkan IP game sendiri dan mengajar, kami terbuka untuk proyek pembuatan game edukasi, game promosi brand, prototipe gameplay di Unity, maupun pembuatan dunia/map interaktif di Roblox Studio."
  }
];
