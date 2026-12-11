# SANCTUM (聖域 — Seiiki)

> **Arsip Kehidupan Dunia** — Aplikasi web interaktif berbasis bola dunia 3D tempat orang-orang membagikan catatan dan kisah kehidupan mereka pada titik daerah dan koordinat yang rinci, dibalut antarmuka bergaya **Wabi-Sabi & Washi** khas Jepang.

---

## ✨ Fitur Utama

1. **Bola Dunia 3D Kartografi Jepang (Three.js)**
   - Peta dunia ilustrasi prosedural bertekstur kertas *Washi*, garis pantai tinta *Sumi-e*, kontur topografi (*bump map*), jalur pelayaran cerita, dan cincin astrolab (*Tenmongaku*).
   - Pelacakan kursor real-time yang menampilkan **nama daerah**, **landmark terdekat**, **koordinat `LAT / LNG`**, serta **kode sektor Jepang (`区画`)**.
   - Pin lentera 3D interaktif yang berkilau sesuai nuansa perasaan (*mood*) cerita.

2. **7 Wilayah Rinci + Samudra**
   - **Kepulauan Kuroshio (黒潮諸島)** — Pelabuhan Lentera & Kuil Pasang Surut
   - **Dataran Tinggi Kirimine (霧峰高原)** — Puncak Cedar & Lembah Kabut Abadi
   - **Lembah Zamrud Midori (翠盆地)** — Delta Sungai, Hutan Bambu & Pasar Apung
   - **Gurun Pasir Putih Shirahama (白砂漠)** — Bukit Pasir Pucat & Oasis Bintang
   - **Pesisir Titik Balik Shiten (至点海岸)** — Kota Tebing Barat & Perpustakaan Tenggelam
   - **Mahkota Es Hyokan (氷冠)** — Tundra Aurora & Observatorium Sunyi
   - **Atol Samudra Shinen (深淵環礁)** — Laguna Bioluminesensi di Selatan
   - **Samudra Tinta Osumi (大墨海)** — Perairan terbuka di antara benua

3. **Tulis Catatan Langsung di Dunia**
   - Klik **Tulis Catatan di Dunia**, lalu klik titik mana saja pada bola dunia 3D untuk mengunci koordinat dan mendeteksi wilayah secara otomatis.
   - Dilengkapi pilihan **Cap Hanko pribadi (印鑑)**, **nuansa perasaan** (`静 Tenang`, `懐 Rindu`, `望 Harapan`, `哀 Sendu`, `謝 Syukur`), dan **musim** (`Haru`, `Natsu`, `Aki`, `Fuyu`).
   - Data tersimpan otomatis di `localStorage` browser bersama 7 kisah awal (*seed stories*).

4. **Pustaka & Pembaca Naskah Wabi-Sabi**
   - Pencarian kisah berdasarkan judul, penulis, atau wilayah, serta filter berdasarkan nuansa perasaan dan daerah.
   - Navigasi *fly-to* kamera 3D ke koordinat wilayah atau cerita yang dipilih.
   - Fitur **Tomoshibi (灯)** untuk menyalakan lentera penghormatan pada kisah.

---

## 🛠️ Teknologi yang Digunakan

- **React 19** + **TypeScript**
- **Vite 6**
- **Three.js** (3D Globe, OrbitControls, Raycasting, Procedural Canvas Texture)
- **Tailwind CSS v4**
- **Lucide React**
- Tipografi Google Fonts: `Shippori Mincho`, `Noto Serif JP`, `Zen Kaku Gothic New`, dan `JetBrains Mono`

---

## 📁 Struktur Proyek

```text
Sanctum/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── App.tsx                       # Orkestrasi utama, state & HUD koordinat
    ├── index.css                     # Sistem gaya Wabi-Sabi, Washi & cap Hanko
    ├── main.tsx
    ├── types/
    │   └── sanctum.ts                # Definisi tipe StoryEntry, WorldRegion, Coordinates
    ├── data/
    │   ├── worldRegions.ts           # Definisi 7 wilayah, landmark, format koordinat & sektor
    │   └── seedStories.ts            # 7 kisah awal di berbagai penjuru dunia
    ├── utils/
    │   └── worldMapGenerator.ts      # Generator tekstur peta Washi/Sumi-e & deteksi wilayah
    └── components/
        ├── SanctumGlobe.tsx          # Komponen bola dunia 3D interaktif (Three.js)
        ├── ArchiveSidebar.tsx        # Panel kiri pustaka cerita & atlas wilayah
        ├── StoryReaderModal.tsx      # Panel kanan pembaca naskah & tombol Tomoshibi
        └── StoryComposerModal.tsx    # Form penulisan kisah berbasis titik koordinat
```

---

## 🚀 Cara Menjalankan secara Lokal

Pastikan **Node.js** (v18+ atau v22) dan **npm** sudah terpasang.

```bash
# 1. Masuk ke direktori proyek
cd Sanctum

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka browser dan akses alamat yang tampil di terminal (secara default `http://localhost:5173/`).

### Perintah Lainnya

```bash
# Cek TypeScript & buat build produksi
npm run build

# Pratinjau hasil build produksi
npm run preview
```
