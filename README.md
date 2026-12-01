<div align="center">

<img src="assets/img/logo.svg" alt="Logo Tangkap Pukul" width="180">

<h1 id="tangkap-pukul">Tangkap Pukul</h1>

**Whack-a-Mole ringan di browser. Pukul tikus, raih combo, hindari bom.**

Satu ronde 30 detik, sembilan lubang, dan keputusan cepat antara tikus emas dan bom. Tanpa framework, tanpa build step, tanpa aset audio eksternal.

[<img src="assets/img/icons/ic-play.svg" alt="" width="20" height="20"> Demo langsung](https://mifada2543.github.io/Tangkap-Pukul/)

[<img src="assets/img/icons/ic-globe.svg" alt="" width="20" height="20"> Bahasa Indonesia](#tangkap-pukul)

[![Deploy Jekyll site to Pages](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/deploy.yml/badge.svg)](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/deploy.yml)
[![Tests](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/ci.yml/badge.svg)](https://github.com/mifada2543/Tangkap-Pukul/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/Demo-live-2ea44f?style=flat-square&logo=github)](https://mifada2543.github.io/Tangkap-Pukul/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

---

<h2 id="ringkasan"><img src="assets/img/icons/ic-info.svg" alt="" width="22" height="22"> Ringkasan Proyek</h2>

| Fakta | Keterangan |
| --- | --- |
| Jenis proyek | Game web single-player bergenre *whack-a-mole* |
| Arena | Grid 3×3, sembilan lubang |
| Target | Tikus biasa, tikus emas, dan bom |
| Durasi ronde | 30 detik atau 60 detik |
| Tingkat kesulitan | Santai, Standar, Tantangan |
| Sistem progresi | Combo ×1–×5, skin yang terbuka lewat tantangan |
| Input | Mouse, sentuhan, dan keyboard |
| Teknologi | HTML5, CSS3, JavaScript ES module, Web Audio API |
| Dependensi | Tidak ada untuk aplikasi; Node.js 20+ hanya untuk tes |
| Lisensi | MIT |
| Demo | https://mifada2543.github.io/Tangkap-Pukul/ |

---

<h2 id="daftar-isi"><img src="assets/img/icons/ic-list.svg" alt="" width="22" height="22"> Daftar Isi</h2>

- [Ringkasan Proyek](#ringkasan)
- [Tentang](#tentang)
- [Fitur Utama](#fitur)
- [Quick Start](#quick-start)
- [Cara Main](#cara-main)
  - [Aturan skor](#aturan-skor)
  - [Kontrol](#kontrol)
- [Kustomisasi & Skin](#kustomisasi)
  - [Halaman kustomisasi](#halaman-kustomisasi)
  - [Enam skin](#enam-skin)
  - [Lima tantangan pembuka](#tantangan)
- [Hasil Akhir](#hasil-akhir)
- [Struktur Proyek](#struktur-proyek)
- [Testing](#testing)
- [Deployment](#deployment)
- [Tech Stack](#tech-stack)
- [Kontribusi](#kontribusi)
- [License](#license)
- [Penulis](#penulis)

---

<h2 id="tentang"><img src="assets/img/icons/ic-target.svg" alt="" width="22" height="22"> Tentang</h2>

**Tangkap Pukul** adalah game *whack-a-mole* single-player yang berjalan langsung di peramban. Tikus muncul dari grid 3×3, pemain memukulnya sebelum masuk kembali, dan skor dihitung dengan pengali combo yang naik seiring ronde. Kesulitan meningkat dari awal hingga akhir ronde: tikus muncul lebih cepat, durasi muncul lebih pendek, dan sesekali dua atau tiga tikus muncul bersamaan.

Seluruh logika ditulis dengan JavaScript ES module murni. Tikus, palu, dan aksesoris skin digambar dengan CSS/SVG, serta suara disintesis memakai Web Audio API — tidak ada berkas gambar maupun audio yang diunduh saat bermain, selain logo dan aset SVG lokal proyek.

---

<h2 id="fitur"><img src="assets/img/icons/ic-sparkles.svg" alt="" width="22" height="22"> Fitur Utama</h2>

| Fitur | Keterangan |
| --- | --- |
| <img src="assets/img/icons/ic-target.svg" alt="" width="20" height="20"> Grid 3×3 | Sembilan lubang; tikus muncul acak dan tidak langsung mengulang lubang terakhir. |
| <img src="assets/img/icons/ic-sparkles.svg" alt="" width="20" height="20"> Tiga jenis target | Biasa (+10), emas (+30, kuota tetap, hanya di sudut), dan bom (-20, jangan dipukul). |
| <img src="assets/img/icons/ic-bolt.svg" alt="" width="20" height="20"> Combo ×1–×5 | Naik tiap 3 pukulan sah; putus saat klik lubang kosong atau kena bom. |
| <img src="assets/img/icons/ic-gamepad.svg" alt="" width="20" height="20"> Tiga tingkat kesulitan | Santai, Standar, dan Tantangan — masing-masing dengan kurva spawn dan probabilitas bom berbeda. |
| <img src="assets/img/icons/ic-globe.svg" alt="" width="20" height="20"> Durasi fleksibel | Pilih ronde 30 detik atau 60 detik. |
| <img src="assets/img/icons/ic-lock.svg" alt="" width="20" height="20"> Skin & aksesoris | Enam skin dengan enam tampilan tikus; lima di antaranya dibuka lewat tantangan dan dipilih di halaman khusus `costumes.html`. |
| <img src="assets/img/icons/ic-preview.svg" alt="" width="20" height="20"> Preview skin | Tiap kartu menampilkan tikus Biasa lebih dulu; hover/fokus memunculkan ikon Preview, dan tombol Biasa/Emas/Bom mengganti desain dengan fade. |
| <img src="assets/img/icons/ic-trophy.svg" alt="" width="20" height="20"> High score lokal | Disimpan per kombinasi kesulitan dan durasi di `localStorage` (namespace `whack.`). |
| <img src="assets/img/icons/ic-tools.svg" alt="" width="20" height="20"> Keyboard & sentuhan | Klik, tap, atau angka numpad; tiap lubang tombol sungguhan sehingga `Tab` + `Enter`/`Space` bekerja. |
| <img src="assets/img/icons/ic-check.svg" alt="" width="20" height="20"> Aksesibel | Label ARIA, fokus keyboard jelas, dan menghormati `prefers-reduced-motion`. |
| <img src="assets/img/icons/ic-flask.svg" alt="" width="20" height="20"> Suara tanpa aset | Efek pukulan, emas, bom, combo, dan akhir ronde disintesis dengan Web Audio API; bisa dimatikan. |

---

<h2 id="quick-start"><img src="assets/img/icons/ic-bolt.svg" alt="" width="22" height="22"> Quick Start</h2>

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
> Tidak perlu `npm install` untuk bermain. Dependensi aplikasi tidak ada — `npm test` memakai test runner bawaan Node.js. Butuh Node.js 20+ hanya jika ingin menjalankan tes.

---

<h2 id="cara-main"><img src="assets/img/icons/ic-gamepad.svg" alt="" width="22" height="22"> Cara Main</h2>

1. Opsional: sebelum bermain, buka tautan berikon **Kustomisasi tikus** di layar mulai untuk menuju `costumes.html`, lalu pilih dan **simpan** skin di sana.
2. Pilih **kesulitan** (Santai / Standar / Tantangan) dan **durasi** (30 atau 60 detik), lalu tekan **MULAI**.
3. Pukul tikus yang muncul dari sembilan lubang sebelum masuk kembali. Tikus biasa bernilai +10, tikus emas +30, sedangkan bom bernilai -20 dan memutus combo.
4. Pukulan sah berturut-turut menaikkan pengali skor. Klik lubang kosong memutus combo, tetapi tikus yang kabur sendiri **tidak** memutusnya.
5. Selesaikan tantangan untuk membuka skin baru, lalu lihat ringkasan di layar hasil saat ronde berakhir.
6. Tekan **MAIN LAGI** untuk mengulang dengan pengaturan yang sama, atau **KEMBALI** untuk kembali ke layar mulai.

<h3 id="aturan-skor"><img src="assets/img/icons/ic-info.svg" alt="" width="20" height="20"> Aturan skor</h3>

| Aturan | Nilai |
| --- | --- |
| Tikus biasa | **+10** × pengali combo |
| Tikus emas | **+30** × pengali combo (3 ekor per ronde 30 detik, 6 ekor per ronde 60 detik, hanya di empat sudut) |
| Bom | **-20** dan combo kembali ke ×1 (skor dibatasi minimal 0) |
| Combo | Mulai **×1**, naik **+0.5** tiap 3 pukulan berturut-turut, maksimal **×5** |
| Klik lubang kosong | Combo kembali ke ×1, skor tidak berkurang |
| Tikus kabur | Tidak memutus combo, tetapi menurunkan akurasi |
| Bonus presisi | **+100** jika tidak ada klik meleset, tidak ada bom kena, dan minimal separuh target berhasil dipukul |
| Spawn bersamaan | Seiring progres ronde, satu event dapat memunculkan **2 tikus**, dan sesekali **3 tikus** di lubang berbeda |

<h3 id="kontrol"><img src="assets/img/icons/ic-tools.svg" alt="" width="20" height="20"> Kontrol</h3>

| Aksi | Mouse / Sentuh | Keyboard |
| --- | --- | --- |
| Pukul lubang | Klik / tap lubang | `7 8 9` (baris atas) · `4 5 6` (tengah) · `1 2 3` (bawah) |
| Pukul via fokus | — | `Tab` untuk berpindah, lalu `Enter` / `Space` |
| Jeda / lanjut | Tombol **Jeda** / **Lanjutkan** | `P` atau `Esc` |
| Ulangi ronde | Tombol **Ulangi** | `R` |
| Suara on/off | Tombol **Suara** | `M` |
| Pilih & simpan skin | Tautan berikon **Kustomisasi tikus** di layar mulai (menuju `costumes.html`) | `Tab` lalu `Enter` / `Space` pada tautan |

---

<h2 id="kustomisasi"><img src="assets/img/icons/ic-lock.svg" alt="" width="22" height="22"> Kustomisasi & Skin</h2>

Skin mengubah tampilan **tikus biasa** serta **aksesoris** pada tikus emas dan bom. Warna emas tetap kuning (`#ffb02e`) dan warna bom tetap merah (`#d4471f`) agar kedua target selalu mudah dibedakan. Sebagai contoh, skin **jas** memakai mahkota untuk tikus emas dan pisau untuk bom. Pemilihan dan penyimpanan skin dilakukan di halaman khusus `costumes.html`, bukan lagi di layar mulai.

<h3 id="halaman-kustomisasi"><img src="assets/img/icons/ic-preview.svg" alt="" width="20" height="20"> Halaman kustomisasi</h3>

Layar mulai kini hanya memuat tautan berikon **Kustomisasi tikus** yang menuju `costumes.html`. Di halaman tersebut, tiap kartu skin menampilkan preview tikus **Biasa** terlebih dahulu. Saat kartu di-hover atau menerima fokus keyboard, ikon Preview muncul; tombol **Biasa**, **Emas**, dan **Bom** mengganti desain yang ditampilkan dengan transisi fade. Skin yang belum terbuka menampilkan tantangan pembuka beserta progresnya, sehingga pemain dapat memantau capaiannya. Skin yang dipilih tersimpan secara lokal bersama preferensi lain di namespace `whack.` dan terpakai pada ronde berikutnya.

<h3 id="enam-skin"><img src="assets/img/icons/ic-check.svg" alt="" width="20" height="20"> Enam skin</h3>

| Skin | Cara pembukaan | Aksesoris emas / bom | Status awal |
| --- | --- | --- | --- |
| klasik | Bawaan, bebas digunakan | <img src="assets/img/accessories/star.svg" alt="" width="20" height="20"> bintang · <img src="assets/img/accessories/fuse.svg" alt="" width="20" height="20"> sumbu | Tersedia |
| panda | Tangkap 10 tikus emas, akumulatif | <img src="assets/img/accessories/star.svg" alt="" width="20" height="20"> bintang · <img src="assets/img/accessories/fuse.svg" alt="" width="20" height="20"> sumbu | Terkunci |
| ninja | Selesaikan ronde tanpa klik meleset | <img src="assets/img/accessories/headband.svg" alt="" width="20" height="20"> ikat kepala · <img src="assets/img/accessories/fuse.svg" alt="" width="20" height="20"> sumbu | Terkunci |
| robot | Capai skor 300 dalam satu ronde | <img src="assets/img/accessories/antenna.svg" alt="" width="20" height="20"> antenna · <img src="assets/img/accessories/flame.svg" alt="" width="20" height="20"> api | Terkunci |
| jas | Jas & Dasi — main bersih di Santai, Standar, dan Tantangan | <img src="assets/img/accessories/crown.svg" alt="" width="20" height="20"> mahkota · <img src="assets/img/accessories/knife.svg" alt="" width="20" height="20"> pisau; memakai <img src="assets/img/accessories/tie.svg" alt="" width="20" height="20"> dasi pada tikus biasa | Terkunci |
| petualang | Raih pengali ×5 dalam satu ronde | <img src="assets/img/accessories/gem.svg" alt="" width="20" height="20"> permata · <img src="assets/img/accessories/skull.svg" alt="" width="20" height="20"> tengkorak; memakai <img src="assets/img/accessories/hat.svg" alt="" width="20" height="20"> topi pada tikus biasa | Terkunci |

Semua skin kecuali **klasik** berstatus terkunci sampai tantangan pembukanya selesai; tantangan dan progresnya ditampilkan langsung pada kartu di `costumes.html`.

<h3 id="tantangan"><img src="assets/img/icons/ic-trophy.svg" alt="" width="20" height="20"> Lima tantangan pembuka</h3>

| Tantangan | Syarat | Skin yang dibuka |
| --- | --- | --- |
| 1 | Tangkap 10 tikus emas, akumulatif lintas ronde | panda |
| 2 | Selesaikan ronde tanpa klik meleset | ninja |
| 3 | Capai skor 300 dalam satu ronde | robot |
| 4 | Main bersih di Santai, Standar, dan Tantangan | jas |
| 5 | Raih pengali ×5 dalam satu ronde | petualang |

"Main bersih" berarti tidak ada klik meleset dan tidak ada bom yang dipukul. Setiap tantangan dinilai dari data ronde yang sama dengan layar hasil, sehingga capaiannya dapat diverifikasi langsung oleh pemain.

---

<h2 id="hasil-akhir"><img src="assets/img/icons/ic-trophy.svg" alt="" width="22" height="22"> Hasil Akhir</h2>

Saat waktu habis, layar hasil tetap menampilkan ringkasan lengkap ronde: **skor akhir** dan skor terbaik, **akurasi** (pukulan sah dibanding total target), **bonus presisi**, **tingkat kesulitan**, dan **durasi ronde** yang dimainkan. Jika salah satu tantangan skin selesai pada ronde tersebut, layar yang sama menampilkan **notifikasi skin baru** beserta petunjuk untuk melihatnya di halaman **Kustomisasi tikus**. Dari layar ini pemain bisa memilih **MAIN LAGI** dengan pengaturan yang sama atau **KEMBALI** ke layar mulai untuk mengubah kesulitan dan durasi serta membuka tautan kustomisasi.

---

<h2 id="struktur-proyek"><img src="assets/img/icons/ic-folder.svg" alt="" width="22" height="22"> Struktur Proyek</h2>

```text
Tangkap-Pukul/
|-- index.html                    # shell + tiga layar (start/play/gameover) + HUD
|-- costumes.html                 # halaman khusus memilih & menyimpan skin
|-- assets/
|   |-- css/index.css             # layout, grid lubang, animasi, skin, responsive, reduced-motion
|   |-- img/
|   |   |-- logo.svg              # logo proyek
|   |   |-- favicon.svg           # ikon tab peramban
|   |   |-- icons/                # ikon SVG untuk dokumentasi dan antarmuka
|   |   |   `-- ic-preview.svg    # ikon preview pada kartu skin
|   |   `-- accessories/          # aksesoris SVG untuk tikus per skin
|   `-- js/
|       |-- index.js              # entrypoint: bootstrap & wiring event
|       |-- costumes.js           # kartu skin: preview Biasa/Emas/Bom, tantangan, dan penyimpanan
|       |-- config.js             # konstanta, preset kesulitan, jadwal emas
|       |-- difficulty.js         # kurva kesulitan (pure)
|       |-- scoring.js            # skor, combo, akurasi, bonus presisi (pure)
|       |-- spawner.js            # pemilih lubang & jenis tikus (pure)
|       |-- skins.js              # data skin, aksesoris, dan syarat pembukaan
|       |-- game.js               # state machine + loop utama
|       |-- input.js              # klik / sentuh / keyboard
|       |-- audio.js              # sintesis suara Web Audio
|       |-- storage.js            # high score, skin, dan preferensi (localStorage)
|       `-- ui.js                 # render HUD, popup, dan layar
|-- tests/                        # tes modul murni (Node built-in test runner)
|-- .github/workflows/            # ci.yml (Tests) & deploy.yml (Deploy Jekyll site to Pages)
|-- _config.yml                   # konfigurasi Jekyll untuk GitHub Pages
|-- Gemfile                       # dependensi Jekyll
|-- package.json                  # skrip npm test
|-- README.md                     # dokumentasi proyek
`-- LICENSE                       # lisensi MIT
```

Tiga berkas yang ditambahkan untuk alur kustomisasi adalah `costumes.html`, `assets/js/costumes.js`, dan `assets/img/icons/ic-preview.svg`. Dokumen riset dan rancangan ada di `.agents/` (disimpan lokal, tidak ikut dipublikasikan).

---

<h2 id="testing"><img src="assets/img/icons/ic-flask.svg" alt="" width="22" height="22"> Testing</h2>

Logika inti berupa modul murni yang tidak menyentuh DOM, sehingga bisa diuji langsung di Node tanpa dependency pihak ketiga.

```bash
npm test
# atau secara langsung:
node --test tests/*.test.js
```

Suite saat ini berisi **24+ tes** yang mencakup perhitungan skor dan combo, kurva kesulitan, pemilihan lubang dan jenis tikus, penyimpanan `localStorage`, serta pembukaan skin. Semua dijalankan dengan `node:test` bawaan Node.js — tidak ada paket yang perlu dipasang. Tes yang sama dijalankan ulang oleh workflow CI **Tests** pada setiap push dan pull request.

---

<h2 id="deployment"><img src="assets/img/icons/ic-rocket.svg" alt="" width="22" height="22"> Deployment</h2>

Situs ini adalah situs statis dan di-deploy ke **GitHub Pages** melalui Jekyll serta GitHub Actions.

1. Simpan perubahan ke branch **`main`** (push langsung atau merge pull request).
2. Workflow **Deploy Jekyll site to Pages** berjalan: Actions menyiapkan lingkungan Pages, membangun situs dengan Jekyll, mengunggah hasil statis sebagai artefak, lalu mempublikasikannya ke GitHub Pages.
3. Workflow **Tests** berjalan paralel untuk memverifikasi modul inti sebelum perubahan dianggap siap.
4. Di pengaturan repository, sumber Pages diset ke **GitHub Actions**.

Karena aplikasi tidak punya build step, keluaran Jekyll langsung berisi `index.html`, `costumes.html`, `assets/`, dan berkas statis lainnya — termasuk ikon dan aksesoris SVG — tanpa transpilasi atau bundling. Demo: **https://mifada2543.github.io/Tangkap-Pukul/**.

---

<h2 id="tech-stack"><img src="assets/img/icons/ic-tools.svg" alt="" width="22" height="22"> Tech Stack</h2>

| Lapisan | Teknologi |
| --- | --- |
| Markup | HTML5 semantik + atribut ARIA |
| Gaya | CSS3 — custom properties, animasi, responsive, `prefers-reduced-motion` |
| Logika | JavaScript ES module (vanilla, tanpa framework dan tanpa build step) |
| Grafis | SVG inline dan berkas SVG lokal untuk logo, ikon, aksesoris skin, dan tikus |
| Audio | Web Audio API (sintesis oscillator/noise, tanpa berkas audio) |
| Penyimpanan | `localStorage` dengan namespace `whack.` |
| Testing | Node.js built-in test runner (`node:test`), tanpa dependency |
| Deployment | Jekyll + GitHub Actions menuju GitHub Pages |
| Lisensi | MIT |

---

<h2 id="kontribusi"><img src="assets/img/icons/ic-handshake.svg" alt="" width="22" height="22"> Kontribusi</h2>

Kontribusi berupa laporan bug, saran fitur, atau pull request sangat diterima.

1. Fork repository dan buat branch, misalnya `feat/nama-fitur` atau `fix/nama-bug`.
2. Pastikan `npm test` lolos sebelum mengirim perubahan.
3. Buka pull request dengan deskripsi perubahan dan langkah verifikasinya.

---

<h2 id="license"><img src="assets/img/icons/ic-file.svg" alt="" width="22" height="22"> License</h2>

Proyek ini dilisensikan di bawah [MIT License](LICENSE) — © 2026 mifada2543.

---

<h2 id="penulis"><img src="assets/img/icons/ic-user.svg" alt="" width="22" height="22"> Penulis</h2>

Dibuat oleh **[mifada2543](https://github.com/mifada2543)**.

[<img src="assets/img/icons/ic-arrow-up.svg" alt="" width="20" height="20"> Kembali ke atas](#tangkap-pukul)
