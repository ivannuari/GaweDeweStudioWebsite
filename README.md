# Gawe Dewe Studio — Official Portfolio & Unity Academy Website

Website portofolio resmi **Gawe Dewe Studio**, studio pengembangan game independen menggunakan **Unity** dan **Roblox Studio**, sekaligus penyedia layanan les/mentoring pembuatan game menggunakan **Unity**.

## Fitur Utama
- **Identitas Visual Gawe Dewe Studio**: Menggunakan palet warna Obsidian, Gold/Amber, dan Putih yang selaras dengan emblem resmi studio, lengkap dengan partikel latar interaktif.
- **Showcase Portofolio Game (Filter & Modal Detail)**: Filter instan antara karya **Unity Engine** dan **Roblox Studio**, lengkap dengan popup detail mekanik dan teknologi yang digunakan.
- **Halaman Program Les Unity**: Penjelasan metode belajar *project-based*, alur belajar 4 tahap, dan 3 pilihan paket kelas yang langsung terhubung ke formulir konsultasi WhatsApp/Email.
- **Mudah Dikustomisasi (Tanpa Build Step)**: Seluruh daftar game, paket kelas, FAQ, nomor WhatsApp, dan email dapat diubah langsung melalui [`js/data.js`](js/data.js). Siap di-deploy langsung ke **GitHub Pages**, **Netlify**, atau **Cloudflare Pages**.

## Struktur Folder
```text
GaweDeweStudioWebsite/
├── index.html                  # Halaman utama website
├── css/
│   └── style.css               # Desain & responsive layout
├── js/
│   ├── data.js                 # Konfigurasi kontak, data game, paket les, & FAQ
│   └── main.js                 # Logika filter, modal, animasi, & form WhatsApp
└── assets/
    └── images/
        ├── logo.png            # Logo transparan Gawe Dewe Studio
        ├── favicon.png         # Icon tab browser
        └── ...                 # Gambar cover portofolio game & kelas
```

## Cara Mengubah Data Portofolio & Kontak
Buka file `js/data.js`:
1. **`STUDIO_CONFIG`**: Ganti `whatsappNumber`, `whatsappDisplay`, `email`, dan link sosial media.
2. **`PORTFOLIO_GAMES`**: Tambah atau ubah objek game (judul, `engine`: `"Unity"` atau `"Roblox Studio"`, gambar di `assets/images/`, deskripsi, dan `playUrl`).
3. **`UNITY_COURSES`**: Sesuaikan nama paket kelas, jumlah pertemuan, dan materi silabus.
