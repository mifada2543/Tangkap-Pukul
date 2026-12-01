<div align="center">

![Logo Tangkap Pukul](assets/img/logo.svg)

# Tangkap Pukul

**Whack-a-Mole ringan di browser — pukul tikus, raih combo, hindari bom.**

Satu ronde 30 detik, sembilan lubang, dan keputusan cepat antara tikus emas dan bom. Tanpa framework, tanpa build step, tanpa aset audio eksternal.

[▶ Demo langsung](https://mifada2543.github.io/Tangkap-Pukul/)

[![Deploy Jekyll site to Pages](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/deploy.yml/badge.svg)](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/deploy.yml)
[![Tests](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/ci.yml/badge.svg)](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/Demo-live-2ea44f?style=flat-square&logo=github)](https://mifada2543.github.io/Tangkap-Pukul/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red?style=flat-square)](#penulis)

**🇮🇩 Bahasa Indonesia**

</div>

---

## 📑 Daftar Isi

- [🎯 Tentang](#-tentang)
- [✨ Fitur Utama](#-fitur-utama)
- [⚡ Quick Start](#-quick-start)
- [🕹️ Cara Main](#-cara-main)
  - [Aturan skor](#aturan-skor)
  - [Kontrol](#kontrol)
- [📁 Struktur Proyek](#-struktur-proyek)
- [🧪 Testing](#-testing)
- [🚀 Deployment](#-deployment)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Kontribusi](#-kontribusi)
- [📄 License](#-license)
- [👤 Penulis](#-penulis)

---

## 🎯 Tentang

**Tangkap Pukul** adalah game *whack-a-mole* single-player yang berjalan langsung di peramban. Tikus muncul dari grid 3×3, pemain memukulnya sebelum masuk kembali, dan skor dihitung dengan pengali combo yang naik seiring ronde. Kesulitan meningkat dari awal hingga akhir ronde: tikus muncul lebih cepat, durasi muncul lebih pendek, dan sesekali dua atau tiga tikus muncul bersamaan.

Seluruh logika ditulis dengan JavaScript ES module murni. Tikus dan palu digambar dengan CSS/SVG, serta suara disintesis memakai Web Audio API — jadi tidak ada berkas gambar atau audio yang diunduh saat bermain (kecuali logo proyek).

---

## ✨ Fitur Utama

| Fitur | Keterangan |
| --- | --- |
| **Grid 3×3** | Sembilan lubang; tikus muncul acak dan tidak langsung mengulang lubang terakhir. |
| **3 jenis tikus** | Biasa (+10), emas (+30, kuota tetap, hanya di sudut), dan bom (−20, jangan dipukul). |
| **Combo ×1–×5** | Naik tiap 3 pukulan sah; putus saat klik lubang kosong atau kena bom. |
| **3 tingkat kesulitan** | Santai, Standar, dan Tantangan — masing-masing dengan kurva spawn dan probabilitas bom berbeda. |
| **Durasi fleksibel** | Pilih ronde 30 detik atau 60 detik. |
| **High score lokal** | Disimpan per kombinasi kesulitan dan durasi di `localStorage` (namespace `whack.`). |
| **Keyboard & sentuhan** | Klik, tap, atau angka numpad; tiap lubang tombol sungguhan sehingga `Tab` + `Enter`/`Space` bekerja. |
| **Aksesibel** | Label ARIA, fokus keyboard jelas, dan menghormati `prefers-reduced-motion`. |
| **Suara tanpa aset** | Efek pukulan, emas, bom, combo, dan akhir ronde disintesis dengan Web Audio API; bisa dimatikan. |

---

## ⚡ Quick Start

Proyek ini memakai ES module, jadi halaman **harus dibuka lewat HTTP** (`http://`), bukan dengan membuka `index.html` langsung lewat `file://`.

```bash
# 1. Clone repositori
git clone https://github.com/mifada2543/Tangkap-Pukul.git
cd Tangkap-Pukul

# 2. Jalankan server statis lokal
python3 -m http.server 8000
```

Lalu buka **http://localhost:8000** di peramban.

Alternatif tanpa Python: letakkan folder proyek di `htdocs` XAMPP, lalu buka `http://localhost/Tangkap-Pukul/`.

> [!NOTE]
> Tidak perlu `npm install` untuk bermain. Dependensi tidak ada — `npm test` memakai test runner bawaan Node.js. Butuh Node.js 20+ hanya jika ingin menjalankan tes.

---

## 🕹️ Cara Main

1. Pilih **kesulitan** (Santai / Standar / Tantangan) dan **durasi** (30 atau 60 detik), lalu tekan **MULAI**.
2. Pukul tikus yang muncul dari sembilan lubang sebelum masuk kembali. Tikus biasa bernilai +10, tikus emas +30, sedangkan bom bernilai −20 dan memutus combo.
3. Pukulan sah berturut-turut menaikkan pengali skor. Klik lubang kosong memutus combo, tetapi tikus yang kabur sendiri **tidak** memutusnya.
4. Saat waktu habis, lihat skor akhir, skor terbaik, akurasi, dan bonus presisi. Tekan **MAIN LAGI** atau **GANTI PENGATURAN**.

### Aturan skor

| Aturan | Nilai |
| --- | --- |
| Tikus biasa | **+10** × pengali combo |
| Tikus emas | **+30** × pengali combo (3 ekor per ronde 30 detik, 6 ekor per ronde 60 detik, hanya di empat sudut) |
| Bom | **−20** dan combo kembali ke ×1 (skor dibatasi minimal 0) |
| Combo | Mulai **×1**, naik **+0.5** tiap 3 pukulan berturut-turut, maksimal **×5** |
| Klik lubang kosong | Combo kembali ke ×1, skor tidak berkurang |
| Tikus kabur | Tidak memutus combo, tetapi menurunkan akurasi |
| Bonus presisi | **+100** jika tidak ada klik meleset, tidak ada bom kena, dan minimal separuh target berhasil dipukul |
| Spawn bersamaan | Seiring progres ronde, satu event dapat memunculkan **2 tikus**, dan sesekali **3 tikus** di lubang berbeda |

### Kontrol

| Aksi | Mouse / Sentuh | Keyboard |
| --- | --- | --- |
| Pukul lubang | Klik / tap lubang | `7 8 9` (baris atas) · `4 5 6` (tengah) · `1 2 3` (bawah) |
| Pukul via fokus | — | `Tab` untuk berpindah, lalu `Enter` / `Space` |
| Jeda / lanjut | Tombol **Jeda** / **Lanjutkan** | `P` atau `Esc` |
| Ulangi ronde | Tombol **Ulangi** | `R` |
| Suara on/off | Tombol **Suara** | `M` |

---

## 📁 Struktur Proyek

```text
Tangkap-Pukul/
├── index.html              # shell + tiga layar (start/play/gameover) + HUD
├── assets/
│   ├── css/index.css       # layout, grid lubang, animasi, responsive, reduced-motion
│   ├── img/logo.svg        # logo proyek
│   └── js/
│       ├── index.js        # entrypoint: bootstrap & wiring event
│       ├── config.js       # konstanta, preset kesulitan, jadwal emas
│       ├── difficulty.js   # kurva kesulitan (pure)
│       ├── scoring.js      # skor, combo, akurasi, bonus presisi (pure)
│       ├── spawner.js      # pemilih lubang & jenis tikus (pure)
│       ├── game.js         # state machine + loop utama
│       ├── input.js        # klik / sentuh / keyboard
│       ├── audio.js        # sintesis suara Web Audio
│       ├── storage.js      # high score & preferensi (localStorage)
│       └── ui.js           # render HUD, popup, dan layar
├── tests/                  # tes modul murni (Node built-in test runner)
├── .github/workflows/      # ci.yml (Tests) & deploy.yml (Deploy Jekyll site to Pages)
├── _config.yml             # konfigurasi Jekyll untuk GitHub Pages
├── Gemfile                 # dependensi Jekyll
├── README.md               # dokumentasi proyek
└── LICENSE                 # lisensi MIT
```

Dokumen riset dan rancangan ada di `.agents/` (disimpan lokal, tidak ikut dipublikasikan).

---

## 🧪 Testing

Logika inti berupa modul murni yang tidak menyentuh DOM, sehingga bisa diuji langsung di Node tanpa dependency pihak ketiga.

```bash
npm test
# atau secara langsung:
node --test tests/*.test.js
```

Saat ini ada **24 tes** yang mencakup perhitungan skor dan combo, kurva kesulitan, pemilihan lubang/jenis tikus, dan penyimpanan `localStorage`. Semua dijalankan dengan `node:test` bawaan Node.js — tidak ada paket yang perlu dipasang. Tes yang sama dijalankan ulang oleh workflow CI `Tests` pada setiap push dan pull request.

---

## 🚀 Deployment

Situs ini adalah situs statis dan di-deploy ke **GitHub Pages** melalui Jekyll serta GitHub Actions.

1. Simpan perubahan ke branch **`main`** (push langsung atau merge pull request).
2. Workflow **Deploy Jekyll site to Pages** berjalan: Actions menyiapkan lingkungan Pages, membangun situs dengan Jekyll, mengunggah hasil statis sebagai artefak, lalu mempublikasikannya ke GitHub Pages.
3. Workflow **Tests** berjalan paralel untuk memverifikasi modul inti sebelum perubahan dianggap siap.
4. Di pengaturan repository, sumber Pages diset ke **GitHub Actions**.

Karena tidak ada build step untuk aplikasinya, keluaran Jekyll langsung berisi `index.html`, `assets/`, dan berkas statis lainnya — tanpa transpilasi atau bundling. Demo: **https://mifada2543.github.io/Tangkap-Pukul/**.

---

## 🛠 Tech Stack

| Lapisan | Teknologi |
| --- | --- |
| Markup | HTML5 semantik + atribut ARIA |
| Gaya | CSS3 — custom properties, animasi, responsive, `prefers-reduced-motion` |
| Logika | JavaScript ES module (vanilla, tanpa framework dan tanpa build step) |
| Audio | Web Audio API (sintesis oscillator/noise, tanpa berkas audio) |
| Penyimpanan | `localStorage` dengan namespace `whack.` |
| Testing | Node.js built-in test runner (`node:test`), tanpa dependency |
| Deployment | Jekyll + GitHub Actions → GitHub Pages |
| Lisensi | MIT |

---

## 🤝 Kontribusi

Kontribusi berupa laporan bug, saran fitur, atau pull request sangat diterima.

1. Fork repository dan buat branch, misalnya `feat/nama-fitur` atau `fix/nama-bug`.
2. Pastikan `npm test` lolos sebelum mengirim perubahan.
3. Buka pull request dengan deskripsi perubahan dan langkah verifikasinya.

---

## 📄 License

Proyek ini dilisensikan di bawah [MIT License](LICENSE) — © 2026 mifada2543.

---

## 👤 Penulis

Dibuat dengan ❤️ oleh **[mifada2543](https://github.com/mifada2543)**.

[⬆ Kembali ke atas](#tangkap-pukul)
