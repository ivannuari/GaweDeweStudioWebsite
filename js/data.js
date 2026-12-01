/**
 * ============================================================================
 * DATA KONFIGURASI WEBSITE — GAWE DEWE STUDIO (IRVAN NUARI NUGROHO)
 * ============================================================================
 * Anda dapat dengan mudah mengubah profil, kontak, menambah/mengedit daftar game,
 * maupun menyesuaikan paket les privat Unity & Roblox langsung dari file ini!
 */

const STUDIO_CONFIG = {
  studioName: "Gawe Dewe Studio",
  founderName: "Irvan Nuari Nugroho",
  whatsappNumber: "628111122590",
  whatsappDisplay: "0811-1122-590",
  phoneTel: "+628111122590",
  email: "irvannuarinugroho@gmail.com",
  itchIoUrl: "https://gawe-dewe-studios.itch.io/",
  location: "Indonesia (Kelas Online & Tatap Muka)",
  socials: [
    { label: "itch.io Resmi (Gawe Dewe Studios)", url: "https://gawe-dewe-studios.itch.io/" },
    { label: "WhatsApp (0811-1122-590)", url: "https://wa.me/628111122590" },
    { label: "Email Langsung", url: "mailto:irvannuarinugroho@gmail.com" }
  ]
};

const PORTFOLIO_GAMES = [
  {
    id: "legend-of-pegadingan",
    title: "Legend of Pegadingan: Eternal Run",
    engine: "Unity",
    genre: "Adventure • Endless Runner",
    platform: "Android (itch.io)",
    year: "Rilis di itch.io",
    status: "Playable on itch.io",
    image: "assets/images/itch/legend-of-pegadingan-eternal-run.png",
    summary: "Game petualangan endless-run bertema lokal di mana pemain berlari melewati rintangan penuh tantangan sambil mencetak skor tertinggi.",
    description: "Dikembangkan menggunakan Unity untuk perangkat Android oleh Gawe Dewe Studio. Mengangkat nuansa lokal Pegadingan ke dalam mekanik endless runner yang seru, responsif, dan ringan dimainkan di smartphone.",
    features: [
      "Kontrol sentuh (touch/swipe) responsif yang dioptimalkan untuk layar Android",
      "Rintangan dinamis dengan kecepatan dan tingkat kesulitan yang terus meningkat",
      "Nuansa visual dan tema petualangan khas lokal",
      "Tersedia dan dapat diunduh langsung melalui halaman resmi itch.io"
    ],
    tech: ["Unity", "C#", "Android Build", "itch.io Release"],
    playUrl: "https://gawe-dewe-studios.itch.io/legend-of-pegadingan-eternal-run"
  },
  {
    id: "color-match-frenzy",
    title: "Color Match Frenzy",
    engine: "Unity",
    genre: "Arcade • Reflex Puzzle",
    platform: "Windows PC (itch.io)",
    year: "Rilis di itch.io",
    status: "Playable on itch.io",
    image: "assets/images/itch/color-match-frenzy.png",
    summary: "Uji kecepatan refleks dan ketepatan matamu mencocokkan kombinasi warna sebelum waktu habis dalam game arcade penuh warna!",
    description: "Game kasual-arcade cepat buatan Gawe Dewe Studio menggunakan Unity Engine. Dirancang dengan loop gameplay adiktif yang melatih fokus, kecepatan reaksi, serta pencapaian skor tinggi.",
    features: [
      "Gameplay cepat & adiktif yang menantang fokus serta refleks pemain",
      "Sistem combo & pengganda skor untuk pencocokan beruntun",
      "Antarmuka visual cerah dengan umpan balik efek suara yang memuaskan",
      "Tersedia untuk Windows PC di halaman itch.io Gawe Dewe Studio"
    ],
    tech: ["Unity 2D", "C#", "Windows Build", "Arcade UI"],
    playUrl: "https://gawe-dewe-studios.itch.io/color-match-frenzy"
  },
  {
    id: "skyforge-tycoon",
    title: "SkyForge Islands Tycoon",
    engine: "Roblox Studio",
    genre: "Multiplayer Tycoon & Adventure",
    platform: "Roblox (PC, Mobile, Console)",
    year: "Roblox Experience",
    status: "Roblox Studio",
    image: "assets/images/game-roblox-1.png",
    summary: "Bangun markas pulau melayangmu sendiri, tambang kristal emas bersama teman, dan buka portal menuju pulau langit baru di Roblox!",
    description: "Pengalaman multiplayer interaktif di Roblox Studio yang menggabungkan progresi Tycoon adiktif dengan eksplorasi obby dan pulau langit. Dilengkapi penyimpanan data pemain otomatis (DataStore) yang aman dan sinkronisasi server-client menggunakan Luau.",
    features: [
      "Progresi pulau bertingkat dengan upgrade bangunan otomatis",
      "Sistem DataStore aman untuk menyimpan koin, rebirth, dan koleksi item",
      "Portal antar-pulau dengan tantangan Obby berhadiah peti langka",
      "Optimasi performa UI responsif untuk pemain HP maupun PC"
    ],
    tech: ["Roblox Studio", "Luau Scripting", "DataStore", "Multiplayer"],
    playUrl: "#kontak"
  },
  {
    id: "sky-mission-astronaut",
    title: "Sky Mission : Astronaut Adventures",
    engine: "Unity",
    genre: "Sci-Fi Adventure",
    platform: "PC / itch.io",
    year: "Rilis di itch.io",
    status: "Playable on itch.io",
    image: "assets/images/itch/sky-mission-astronaut-adventures.png",
    summary: "Kendalikan astronot pemberani menjelajahi misi angkasa lepas, lewati bahaya gravitasi, dan selesaikan objektif antar-planet.",
    description: "Proyek petualangan bertema luar angkasa yang dikembangkan dengan Unity oleh Irvan Nuari Nugroho di Gawe Dewe Studio, memadukan kontrol karakter yang halus dengan desain level bertema eksplorasi antariksa.",
    features: [
      "Eksplorasi level bertema luar angkasa & misi penyelamatan astronot",
      "Mekanik pergerakan dan lompatan presisi dengan fisika Unity",
      "Desain rintangan bertahap yang ramah untuk segala usia",
      "Dipublikasikan di katalog resmi Gawe Dewe Studios itch.io"
    ],
    tech: ["Unity", "C#", "2D/3D Physics", "Level Design"],
    playUrl: "https://gawe-dewe-studios.itch.io/sky-mission-astronaut-adventures"
  },
  {
    id: "senyawa-alkana-ar",
    title: "Senyawa Turunan Alkana AR",
    engine: "Unity",
    genre: "Educational • Augmented Reality",
    platform: "Android AR (itch.io)",
    year: "Rilis di itch.io",
    status: "AR Edukasi",
    image: "assets/images/itch/senyawa-turunan-alkana-ar.png",
    summary: "Media pembelajaran kimia interaktif berbasis Augmented Reality (AR) untuk memvisualisasikan struktur molekul 3D secara nyata.",
    description: "Aplikasi edugame & Augmented Reality di Android yang dibuat menggunakan Unity. Memudahkan siswa memahami materi kimia Senyawa Turunan Alkana lewat visualisasi objek 3D interaktif dan evaluasi kuis.",
    features: [
      "Visualisasi struktur molekul 3D menggunakan kamera Augmented Reality (AR)",
      "Materi pembelajaran interaktif yang terstruktur & mudah dipahami pelajar",
      "Fitur latihan/evaluasi pemahaman langsung di dalam aplikasi",
      "Contoh nyata layanan pembuatan media edukasi & AR di Gawe Dewe Studio"
    ],
    tech: ["Unity 3D", "Augmented Reality", "C#", "Android APK"],
    playUrl: "https://gawe-dewe-studios.itch.io/senyawa-turunan-alkana-ar"
  },
  {
    id: "g-mode-sandbox",
    title: "G-Mode Sandbox",
    engine: "Unity",
    genre: "Simulation Sandbox",
    platform: "PC / itch.io",
    year: "Rilis di itch.io",
    status: "Playable on itch.io",
    image: "assets/images/itch/g-mode-sandbox.png",
    summary: "Eksperimen bebas di ruang simulasi fisika interaktif (G-Mode Sandbox) di mana pemain dapat menguji berbagai objek dan mekanik.",
    description: "Proyek simulasi sandbox eksperimental di Unity yang menonjolkan interaksi fisika bebas, spawning objek dinamis, dan kebebasan eksplorasi mekanik bagi pemain.",
    features: [
      "Interaksi objek berbasis sistem fisika real-time Unity",
      "Lingkungan sandbox terbuka untuk bereksperimen dengan berbagai item",
      "Kontrol kamera dan manipulasi objek yang intuitif",
      "Dapat diakses langsung di halaman itch.io Gawe Dewe Studios"
    ],
    tech: ["Unity", "C#", "Physics Simulation", "Sandbox"],
    playUrl: "https://gawe-dewe-studios.itch.io/g-mode-sandbox"
  },
  {
    id: "obby-quest-legends",
    title: "Tower of Trials: Co-op Obby",
    engine: "Roblox Studio",
    genre: "Co-op Obstacle Course",
    platform: "Roblox (All Devices)",
    year: "Roblox Experience",
    status: "Roblox Studio",
    image: "assets/images/game-roblox-2.png",
    summary: "Tantang kerja sama tim bersama teman melewati menara rintangan dinamis, tombol teka-teki berpasangan, dan perlombaan menuju puncak.",
    description: "Map Obby modern di Roblox Studio yang menonjolkan mekanik kerja sama (co-op switches, moving platforms, dan checkpoint tim). Dibangun dengan arsitektur script modular Luau sehingga ringan dimainkan bersama teman.",
    features: [
      "Stage kreatif dengan tingkat kesulitan bertahap & mekanik co-op",
      "Checkpoint otomatis per stage dan indikator progres pemain di layar",
      "Kustomisasi trail karakter & sistem reward pemain",
      "Materi favorit di kelas Les Private Roblox Studio"
    ],
    tech: ["Roblox Studio", "Luau", "TweenService", "Custom UI"],
    playUrl: "#kontak"
  },
  {
    id: "vocable-chain",
    title: "Vocable Chain",
    engine: "Unity",
    genre: "Word Puzzle • Edugame",
    platform: "PC / Mobile (itch.io)",
    year: "Rilis di itch.io",
    status: "Playable on itch.io",
    image: "assets/images/itch/vocable-chain.png",
    summary: "Asah perbendaharaan kosakata dengan menyambung rantai kata secara cepat dan tepat dalam permainan edukasi yang menantang!",
    description: "Game asah otak dan kosakata buatan Gawe Dewe Studio dengan Unity. Menggabungkan pembelajaran bahasa dan tantangan menyusun rantai kata yang seru dimainkan sendiri maupun bersama teman.",
    features: [
      "Mekanik rantai kata (word-chain) dengan validasi kosakata instan",
      "Tampilan antarmuka bersih yang nyaman untuk sesi bermain belajar",
      "Sistem skor dan tantangan waktu untuk menguji ketangkasan berpikir",
      "Dirilis secara resmi di itch.io Gawe Dewe Studios"
    ],
    tech: ["Unity", "C#", "String/Dictionary Logic", "Edugame"],
    playUrl: "https://gawe-dewe-studios.itch.io/vocable-chain"
  }
];

const PRIVATE_COURSES = [
  {
    engine: "Unity Engine",
    level: "UNITY ENGINE • PEMULA",
    title: "Les Private Unity — Starter (Zero to Hero)",
    meta: "8x Pertemuan • @90 Menit • Privat 1-on-1",
    recommended: false,
    topicValue: "Les Private Unity Engine - Paket Pemula (Starter)",
    description: "Cocok untuk pelajar atau pemula yang belum pernah membuat game atau belum punya dasar coding sama sekali di Unity Engine.",
    syllabus: [
      "Pengenalan antarmuka Unity Editor, Scene, GameObject, & Asset",
      "Dasar pemrograman C# dari nol (Variabel, Fungsi, Kondisi, Loop)",
      "Input pemain, Rigidbody Physics, animasi dasar, & Collision",
      "Praktik membuat & mem-build 2 mini-game 2D pertamamu sampai jadi"
    ]
  },
  {
    engine: "Unity Engine",
    level: "UNITY ENGINE • FAVORIT",
    title: "Les Private Unity — Game Dev 2D/3D/AR & Tugas Akhir",
    meta: "12x Pertemuan / Fleksibel • Privat 1-on-1",
    recommended: true,
    topicValue: "Les Private Unity Engine - Game Dev 2D/3D/AR & Tugas Akhir",
    description: "Bimbingan komprehensif merancang game 2D/3D utuh, edugame media pembelajaran, aplikasi Augmented Reality (AR), maupun pendampingan skripsi/lomba.",
    syllabus: [
      "Character Controller 2D/3D, Animator State, & AI Musuh",
      "Sistem Health, Score, Kuis Interaktif, Inventory, atau Kamera AR",
      "Desain Main Menu, HUD responsif, Audio Manager, & Save Data",
      "Build final (.APK Android / .EXE PC / WebGL) siap rilis ke itch.io"
    ]
  },
  {
    engine: "Roblox Studio",
    level: "ROBLOX STUDIO • PEMULA",
    title: "Les Private Roblox Studio — World & Obby Creator",
    meta: "8x Pertemuan • @90 Menit • Privat 1-on-1",
    recommended: false,
    topicValue: "Les Private Roblox Studio - World & Obby Creator (Pemula)",
    description: "Sangat seru untuk anak-anak, pelajar SMP/SMA, maupun pemula yang ingin membuat map permainan sendiri di Roblox dan dimainkan bersama teman!",
    syllabus: [
      "Pengenalan Roblox Studio, 3D Modeling Part, Material, & Terrain",
      "Dasar bahasa scripting Luau dengan logika yang ramah pemula",
      "Membuat rintangan Obby interaktif (Kill Brick, Moving Platform, Checkpoint)",
      "Publish game pertamamu langsung ke akun Roblox agar bisa dimainkan publik"
    ]
  },
  {
    engine: "Roblox Studio",
    level: "ROBLOX STUDIO • LANJUTAN",
    title: "Les Private Roblox Studio — Luau Scripting & Game System",
    meta: "12x Pertemuan • @90 Menit • Privat 1-on-1",
    recommended: true,
    topicValue: "Les Private Roblox Studio - Luau Scripting & Game System",
    description: "Naik level membuat mekanik game Roblox yang lebih lengkap seperti genre Tycoon, Simulator, Co-op Adventure, dan penyimpanan data pemain.",
    syllabus: [
      "Pemrograman Luau menengah (Events, RemoteEvent Client-Server, ModuleScript)",
      "Membuat sistem mata uang dalam game, Shop UI, & Leaderboard",
      "Penyimpanan progres pemain otomatis menggunakan Roblox DataStore",
      "Optimasi multiplayer, efek Tweening/Partikel, & monetisasi Gamepass dasar"
    ]
  }
];

const FAQ_ITEMS = [
  {
    question: "Game seperti apa saja yang bisa dipesan melalui Jasa Pembuatan Game Unity?",
    answer: "Kami melayani pembuatan berbagai jenis game menggunakan Unity Engine, mulai dari game edukasi / media pembelajaran sekolah & kampus, kuis interaktif, aplikasi Augmented Reality (AR) di Android, game 2D/3D kasual (platformer, endless runner, puzzle, simulasi), hingga prototype proyek penelitian dan lomba."
  },
  {
    question: "Bagaimana sistem dan biaya Jasa Pembuatan Game di Gawe Dewe Studio?",
    answer: "Biaya dan durasi pengerjaan menyesuaikan tingkat kerumitan mekanik, jumlah level/materi, serta target platform (Android APK, Windows PC, atau WebGL). Silakan hubungi kami via WhatsApp di 0811-1122-590 untuk diskusi konsep gratis dan estimasi pengerjaannya."
  },
  {
    question: "Apakah pemula atau anak sekolah yang belum pernah coding bisa ikut Les Private Unity atau Roblox Studio?",
    answer: "Sangat bisa! Karena sistemnya Les Private (1-on-1), materi diajarkan perlahan dari nol menyesuaikan usia dan kecepatan tangkap siswa. Untuk anak-anak & remaja awal biasanya sangat cepat antusias di Roblox Studio maupun Unity 2D, sedangkan pelajar SMA/mahasiswa sering memilih Unity 2D/3D/AR."
  },
  {
    question: "Apakah Les Private dilakukan secara Online atau Tatap Muka?",
    answer: "Fleksibel! Les private tersedia secara Online interaktif (via Google Meet / Zoom / Discord dengan screen-sharing langsung) sehingga bisa diikuti dari kota mana saja, maupun tatap muka sesuai kesepakatan lokasi dan jadwal bersama Irvan Nuari Nugroho."
  }
];
