/**
 * ============================================================================
 * DATA KONFIGURASI WEBSITE — GAWE DEWE STUDIO (IRVAN NUARI NUGROHO)
 * ============================================================================
 * Diperbarui berdasarkan katalog resmi terbaru https://gawe-dewe-studios.itch.io/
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
    id: "lose-to-win-jatuhin-aja",
    title: "Lose to Win: Jatuhin Aja!",
    engine: "Unity",
    isNew: true,
    genre: "2D Reverse-Arcade • Strategy",
    platform: "HTML5 / WebGL (Play in Browser)",
    year: "Gamitech Game Jam 2026",
    status: "🔥 RILIS BARU • WebGL",
    image: "assets/images/itch/dah-biarin-aja.png",
    imageFit: "cover",
    gallery: ["assets/images/itch/dah-biarin-aja.png"],
    summary: "Game 2D unik di mana tujuanmu justru harus KALAH! Jatuhkan bola ke Zona Kematian secepat mungkin melawan kejahilan sang Game Master demi meraih Rank S+.",
    description: "Biasanya game menyuruhmu bertahan hidup—tapi di sini kamu harus KALAH secepat mungkin! Saat kamu sengaja ingin Game Over, sang Game Master merasa tertantang dan mengerahkan segala cara untuk menyelamatkan bolamu. Taklukkan 9 level yang semakin absurd di mana Zona Kematian bahkan bisa bergerak kabur, mengecil, hingga teleport!",
    features: [
      "Konsep Reverse-Arcade segar karya Gawe Dewe Team di Gamitech Game Jam 2026",
      "4 jenis obstacle interaktif: Oranye (memantul), Hijau (klik hancur), Biru (jebakan membesar), & Ungu (teleport acak)",
      "9 level penuh kejutan dengan Deadzone yang bisa kabur, mengecil, dan menghilang",
      "Sistem penilaian kecepatan & akurasi Rank S+ serta koleksi Achievement bertema meme",
      "Dapat dimainkan langsung di browser (PC maupun HP) tanpa perlu instalasi!"
    ],
    tech: ["Unity 2D", "C#", "HTML5 / WebGL", "Gamitech Jam 2026"],
    playUrl: "https://gawe-dewe-studios.itch.io/dah-biarin-aja",
    playLabel: "Mainkan Langsung di Browser (itch.io) →"
  },
  {
    id: "pocket-guild-hero-tycoon",
    title: "Pocket Guild - Hero Tycoon",
    engine: "Unity",
    isNew: true,
    genre: "3D Fantasy Guild Simulation & Tycoon",
    platform: "Android / itch.io",
    year: "Rilis Baru 2026",
    status: "🔥 RILIS BARU • 3D Tycoon",
    image: "assets/images/itch/shots/pocket-guild-hero-tycoon-1.jpg",
    iconBadge: "assets/images/itch/pocket-guild-hero-tycoon.png",
    imageFit: "cover",
    gallery: [
      "assets/images/itch/shots/pocket-guild-hero-tycoon-1.jpg",
      "assets/images/itch/shots/pocket-guild-hero-tycoon-3.jpg",
      "assets/images/itch/shots/pocket-guild-hero-tycoon-2.jpg",
      "assets/images/itch/pocket-guild-hero-tycoon.png"
    ],
    summary: "Bangun markas guild fantasi 3D impianmu, rekrut hero dari Knight hingga Mage Rank SS, dekorasi tavern, dan kirim party menaklukkan quest berbahaya!",
    description: "Mulai dari sebuah guild kecil yang sederhana hingga menjadi Guild Master legendaris! Di Pocket Guild - Hero Tycoon, kamu mengelola markas petualang 3D, merekrut pahlawan berbagai kelas, melengkapi senjata 3D mereka, mendekorasi ruangan tavern hingga Level 20, dan menaklukkan misi Rank F sampai Rank SS.",
    features: [
      "Rekrut & upgrade Hero 3D dari kelas Knight, Ranger, Mage, Barbarian, hingga Rogue Rank S & SS",
      "Equipment pedang, kapak, tongkat sihir, & perisai yang langsung tampil secara visual di tangan karakter 3D",
      "Sistem formasi Solo & Party untuk menyelesaikan Quest Rank F hingga misi epik Rank SS",
      "Kustomisasi & dekorasi Guild Hall 3D (geser, putar, ganti warna furnitur, & rak buku pemberi XP otomatis)"
    ],
    tech: ["Unity 3D", "C#", "Tycoon & RPG System", "3D Customization"],
    playUrl: "https://gawe-dewe-studios.itch.io/pocket-guild-hero-tycoon",
    playLabel: "Buka Pocket Guild di itch.io →"
  },
  {
    id: "color-match-frenzy",
    title: "Color Match Frenzy",
    engine: "Unity",
    isNew: false,
    genre: "2D Hyper-Casual • Arcade",
    platform: "Windows PC (itch.io)",
    year: "GAMDO Mini Game Jam",
    status: "Released on itch.io",
    image: "assets/images/itch/shots/color-match-frenzy-1.jpg",
    iconBadge: "assets/images/itch/color-match-frenzy.png",
    imageFit: "cover",
    gallery: [
      "assets/images/itch/shots/color-match-frenzy-1.jpg",
      "assets/images/itch/shots/color-match-frenzy-2.jpg",
      "assets/images/itch/shots/color-match-frenzy-3.jpg"
    ],
    summary: "Game hyper-casual bertema 'Transformation' di mana kamu harus sigap mengubah dan mencocokkan warna karakter dengan objek yang jatuh dari atas!",
    description: "Dikembangkan menggunakan Unity Engine untuk GAMDO Mini Game Jam dengan tema 'Transformation'. Color Match Frenzy menantang kecepatan reaksi dan koordinasi mata pemain dalam mencocokkan transformasi warna karakter dilengkapi efek partikel warna-warni yang memuaskan.",
    features: [
      "Mekanik transformasi warna cepat yang melatih fokus dan refleks pemain",
      "Pencatatan Highscore untuk menantang rekor skor tertinggi",
      "Visual 2D penuh warna dengan efek partikel dinamis",
      "Tersedia untuk diunduh pada platform Windows PC melalui itch.io"
    ],
    tech: ["Unity 2D", "C#", "Particle FX", "Windows PC"],
    playUrl: "https://gawe-dewe-studios.itch.io/color-match-frenzy"
  },
  {
    id: "g-mode-sandbox",
    title: "G-Mode Sandbox",
    engine: "Unity",
    isNew: false,
    genre: "3D Physics Sandbox Simulation",
    platform: "Android (itch.io)",
    year: "Released on itch.io",
    status: "3D Sandbox",
    image: "assets/images/itch/shots/g-mode-sandbox-2.jpg",
    iconBadge: "assets/images/itch/g-mode-sandbox.png",
    imageFit: "cover",
    gallery: [
      "assets/images/itch/shots/g-mode-sandbox-2.jpg",
      "assets/images/itch/shots/g-mode-sandbox-1.jpg",
      "assets/images/itch/shots/g-mode-sandbox-3.jpg"
    ],
    summary: "Bebaskan kreativitasmu di dunia sandbox 3D Android: spawn bangunan, jalanan, kendaraan, karakter, hingga monster, lalu kendarai mobil & gunakan Gravity Gun!",
    description: "Game simulasi fisika 3D terbuka yang dibangun dengan Unity untuk perangkat Android. Pemain bebas memunculkan berbagai objek mulai dari gedung, jalan raya, kendaraan yang bisa dikemudikan, hingga monster dan bom menggunakan Gravity Gun maupun Modifier Gun.",
    features: [
      "Sistem spawning bebas: karakter, gedung, jalan raya, kendaraan, monster, hingga bom",
      "Fitur mengemudikan mobil (vehicle driving physics) mengelilingi arena sandbox",
      "Mode senjata interaktif: beralih antara Gravity Gun dan Modifier Gun",
      "Dioptimalkan untuk kontrol sentuh pada perangkat Android"
    ],
    tech: ["Unity 3D", "C#", "Vehicle & Ragdoll Physics", "Android"],
    playUrl: "https://gawe-dewe-studios.itch.io/g-mode-sandbox"
  },
  {
    id: "legend-of-pegadingan",
    title: "Legend of Pegadingan: Eternal Run",
    engine: "Unity",
    isNew: false,
    genre: "Fantasy Adventure • Endless Runner",
    platform: "Android (itch.io)",
    year: "Android Project",
    status: "Adventure Runner",
    image: "assets/images/itch/legend-of-pegadingan-eternal-run.png",
    imageFit: "contain",
    gallery: ["assets/images/itch/legend-of-pegadingan-eternal-run.png"],
    summary: "Terinspirasi legenda mistis tanah Jawa, berlari tanpa henti menembus hutan belantara dan rintangan kuno demi menjaga tanah suci Pegadingan.",
    description: "Mengangkat kisah fantasi lokal tentang tanah suci Pegadingan di Jawa yang dijaga makhluk mitologi. Pemain berperan sebagai petualang terpilih dalam genre endless runner melintasi lanskap hutan dan rintangan penuh bahaya di perangkat Android.",
    features: [
      "Latar cerita fantasi yang terinspirasi dari kearifan & legenda lokal Pegadingan",
      "Kontrol sentuh (swipe/tap) responsif untuk aksi berlari dan menghindar di Android",
      "Rintangan dinamis dengan atmosfer petualangan mistis",
      "Dapat diakses melalui halaman resmi Gawe Dewe Studios di itch.io"
    ],
    tech: ["Unity", "C#", "Endless Runner", "Android Build"],
    playUrl: "https://gawe-dewe-studios.itch.io/legend-of-pegadingan-eternal-run"
  },
  {
    id: "skyforge-tycoon",
    title: "SkyForge Islands Tycoon",
    engine: "Roblox Studio",
    isNew: false,
    genre: "Multiplayer Tycoon & Adventure",
    platform: "Roblox (PC, Mobile, Console)",
    year: "Roblox Experience",
    status: "Roblox Studio",
    image: "assets/images/game-roblox-1.png",
    imageFit: "cover",
    gallery: ["assets/images/game-roblox-1.png"],
    summary: "Bangun markas pulau melayangmu sendiri, tambang kristal emas bersama teman, dan buka portal menuju pulau langit baru di ekosistem Roblox!",
    description: "Pengalaman multiplayer interaktif di Roblox Studio yang menggabungkan progresi Tycoon adiktif dengan eksplorasi obby dan pulau langit. Dilengkapi penyimpanan data pemain otomatis (DataStore) yang aman dan sinkronisasi server-client menggunakan Luau.",
    features: [
      "Progresi pulau bertingkat dengan upgrade bangunan otomatis",
      "Sistem DataStore aman untuk menyimpan koin, rebirth, dan koleksi item",
      "Portal antar-pulau dengan tantangan Obby berhadiah peti langka",
      "Studi kasus unggulan untuk materi Les Private Roblox Studio"
    ],
    tech: ["Roblox Studio", "Luau Scripting", "DataStore", "Multiplayer"],
    playUrl: "#kontak"
  },
  {
    id: "sky-mission-astronaut",
    title: "Sky Mission : Astronaut Adventures",
    engine: "Unity",
    isNew: false,
    genre: "Sci-Fi Infinite Runner",
    platform: "Android / Mobile (itch.io)",
    year: "Released on itch.io",
    status: "Mobile Sci-Fi",
    image: "assets/images/itch/sky-mission-astronaut-adventures.png",
    imageFit: "contain",
    gallery: [
      "assets/images/itch/sky-mission-astronaut-adventures.png",
      "assets/images/itch/shots/sky-mission-astronaut-adventures-1.jpg",
      "assets/images/itch/shots/sky-mission-astronaut-adventures-2.jpg",
      "assets/images/itch/shots/sky-mission-astronaut-adventures-3.jpg"
    ],
    summary: "Pandu sang astronot melintasi rangkaian ruangan stasiun luar angkasa yang saling terhubung sambil menghindari rintangan gravitasi!",
    description: "Sentuhan unik pada genre infinite runner mobile yang membawa pemain menjelajahi lorong dan ruangan antariksa bertekanan tinggi. Memadukan kontrol sederhana yang mudah dipelajari dengan tantangan navigasi ruang sempit.",
    features: [
      "Eksplorasi rangkaian ruangan stasiun antariksa dengan tantangan presisi",
      "Kontrol mobile ramah pemain kasual namun menantang untuk skor tinggi",
      "Desain antarmuka vertikal yang nyaman dimainkan satu tangan di smartphone",
      "Tersedia di katalog resmi Gawe Dewe Studios itch.io"
    ],
    tech: ["Unity", "C#", "Mobile Portrait UI", "Infinite Runner"],
    playUrl: "https://gawe-dewe-studios.itch.io/sky-mission-astronaut-adventures"
  },
  {
    id: "hots-concept",
    title: "Hots Concept — Interactive Learning",
    engine: "Unity",
    isNew: false,
    genre: "Educational App • Multi-Role",
    platform: "Android Edu-App (itch.io)",
    year: "Released on itch.io",
    status: "Media Edukasi",
    image: "assets/images/itch/hots-concept.png",
    imageFit: "contain",
    gallery: [
      "assets/images/itch/hots-concept.png",
      "assets/images/itch/shots/hots-concept-1.jpg",
      "assets/images/itch/shots/hots-concept-2.jpg",
      "assets/images/itch/shots/hots-concept-3.jpg"
    ],
    summary: "Aplikasi pembelajaran Bahasa Inggris interaktif dengan dua peran pengguna (Murid & Guru), lengkap dengan materi teks, video, tugas, dan penilaian langsung.",
    description: "Contoh nyata layanan pembuatan aplikasi media pembelajaran interaktif menggunakan Unity di Gawe Dewe Studio. Hots Concept menghubungkan Murid dan Guru/Dosen dalam satu aplikasi pembelajaran Bahasa Inggris yang terstruktur.",
    features: [
      "Sistem login multi-peran: Mode Murid dan Mode Guru/Pengajar",
      "Akses materi pembelajaran interaktif dalam format teks maupun pemutar video",
      "Fitur pengerjaan tugas oleh siswa dan penilaian langsung oleh pengajar",
      "Referensi ideal bagi klien/mahasiswa yang membutuhkan jasa pembuatan media edukasi"
    ],
    tech: ["Unity", "C#", "Video & Quiz System", "Multi-Role App"],
    playUrl: "https://gawe-dewe-studios.itch.io/hots-concept"
  },
  {
    id: "senyawa-alkana-ar",
    title: "Senyawa Turunan Alkana AR",
    engine: "Unity",
    isNew: false,
    genre: "Educational • Augmented Reality",
    platform: "Android AR (itch.io)",
    year: "Released on itch.io",
    status: "AR Edukasi",
    image: "assets/images/itch/senyawa-turunan-alkana-ar.png",
    imageFit: "contain",
    gallery: ["assets/images/itch/senyawa-turunan-alkana-ar.png"],
    summary: "Media pembelajaran kimia interaktif berbasis Augmented Reality (AR) untuk memvisualisasikan struktur molekul 3D Senyawa Turunan Alkana secara nyata.",
    description: "Aplikasi edugame & Augmented Reality di Android yang dibuat menggunakan Unity Engine. Memudahkan pelajar memahami struktur ruang kimia lewat pemindaian kamera AR interaktif.",
    features: [
      "Visualisasi struktur molekul kimia 3D menggunakan kamera Augmented Reality (AR)",
      "Materi pembelajaran sains yang interaktif & mudah dipahami siswa SMA",
      "Antarmuka edukasi yang bersih dan responsif di perangkat Android",
      "Portofolio unggulan untuk jasa pembuatan aplikasi AR & bimbingan tugas akhir"
    ],
    tech: ["Unity 3D", "Augmented Reality", "C#", "Android APK"],
    playUrl: "https://gawe-dewe-studios.itch.io/senyawa-turunan-alkana-ar"
  },
  {
    id: "sneakers-ar",
    title: "Sneakers - AR Showcase",
    engine: "Unity",
    isNew: false,
    genre: "Product Visualization • AR",
    platform: "Android AR (itch.io)",
    year: "Released on itch.io",
    status: "AR 3D Product",
    image: "assets/images/itch/sneakers-ar.png",
    imageFit: "contain",
    gallery: ["assets/images/itch/sneakers-ar.png"],
    summary: "Aplikasi katalog produk Augmented Reality interaktif yang menampilkan 3 kategori sepatu 3D (Formal, Casual, Sport) yang dapat diputar 360° dengan sentuhan jari.",
    description: "Demonstrasi pemanfaatan Unity Augmented Reality untuk visualisasi produk komersial di Android. Pengguna dapat memproyeksikan tiga tipe sepatu Sneakers 3D (Formal, Casual, dan Sport) lalu memutar model 3D tersebut menggunakan gestur swipe di layar.",
    features: [
      "3 model produk sepatu 3D detail: kategori Formal, Casual, dan Sport",
      "Interaksi touch-swipe untuk memutar dan mengamati objek 3D dari segala sudut",
      "Pemindaian Augmented Reality real-time di perangkat Android",
      "Cocok sebagai referensi proyek AR katalog produk, pameran, maupun riset kampus"
    ],
    tech: ["Unity 3D", "Augmented Reality", "Touch Gesture 360°", "Android"],
    playUrl: "https://gawe-dewe-studios.itch.io/sneakers-ar"
  },
  {
    id: "obby-quest-legends",
    title: "Tower of Trials: Co-op Obby",
    engine: "Roblox Studio",
    isNew: false,
    genre: "Co-op Obstacle Course",
    platform: "Roblox (All Devices)",
    year: "Roblox Experience",
    status: "Roblox Studio",
    image: "assets/images/game-roblox-2.png",
    imageFit: "cover",
    gallery: ["assets/images/game-roblox-2.png"],
    summary: "Tantang kerja sama tim bersama teman melewati menara rintangan dinamis, tombol teka-teki berpasangan, dan perlombaan menuju puncak di Roblox.",
    description: "Map Obby modern di Roblox Studio yang menonjolkan mekanik kerja sama (co-op switches, moving platforms, dan checkpoint tim). Dibangun dengan arsitektur script modular Luau sehingga ringan dimainkan bersama teman.",
    features: [
      "Stage kreatif dengan tingkat kesulitan bertahap & mekanik teka-teki co-op",
      "Checkpoint otomatis per stage dan indikator progres pemain di layar",
      "Kustomisasi trail karakter & efek platform bergerak dengan TweenService",
      "Materi praktik favorit di kelas Les Private Roblox Studio"
    ],
    tech: ["Roblox Studio", "Luau", "TweenService", "Custom UI"],
    playUrl: "#kontak"
  },
  {
    id: "vocable-chain",
    title: "Vocable Chain",
    engine: "Unity",
    isNew: false,
    genre: "Word Puzzle • Edugame",
    platform: "Android / Google Play & itch.io",
    year: "Released",
    status: "Word Edugame",
    image: "assets/images/itch/vocable-chain.png",
    imageFit: "contain",
    gallery: ["assets/images/itch/vocable-chain.png"],
    summary: "Asah kekayaan kosakata bahasa Inggrismu dengan menyambung rantai kata secara cepat dan tepat dalam permainan puzzle kata yang seru!",
    description: "Game asah otak dan kosakata buatan Gawe Dewe Studio menggunakan Unity Engine yang telah dipublikasikan di itch.io serta Google Play Store. Menggabungkan pembelajaran kosakata dengan tantangan menyusun rantai kata.",
    features: [
      "Mekanik sambung kata (word-chain) dengan validasi kamus kosakata instan",
      "Tampilan bersih dan ramah untuk melatih perbendaharaan kata pelajar",
      "Sistem skor dan tantangan waktu untuk menguji ketangkasan berpikir",
      "Dirilis di halaman itch.io Gawe Dewe Studios & platform Android"
    ],
    tech: ["Unity", "C#", "Word Dictionary", "Google Play & itch.io"],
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
      "Build final (.APK Android / .EXE PC / WebGL) siap rilis ke itch.io & Play Store"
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
    answer: "Kami melayani pembuatan berbagai jenis game menggunakan Unity Engine, mulai dari game 2D/3D kasual & tycoon (seperti Pocket Guild & Lose to Win), game edukasi / media pembelajaran sekolah & kampus (seperti Hots Concept), aplikasi Augmented Reality (AR) di Android (seperti Senyawa Turunan Alkana AR & Sneakers AR), hingga prototype proyek penelitian dan lomba."
  },
  {
    question: "Bagaimana sistem dan biaya Jasa Pembuatan Game di Gawe Dewe Studio?",
    answer: "Biaya dan durasi pengerjaan menyesuaikan tingkat kerumitan mekanik, jumlah level/materi, serta target platform (Android APK/AAB, Windows PC, atau HTML5 WebGL). Silakan hubungi kami via WhatsApp di 0811-1122-590 untuk diskusi konsep gratis dan estimasi pengerjaannya."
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
