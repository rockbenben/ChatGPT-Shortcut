---
sidebar_label: Versi Offline (Intranet Perusahaan)
title: Deploy Offline AI Short | Intranet Perusahaan Tanpa Server Eksternal
description: Versi offline AI Short dirancang untuk perusahaan dan tim yang tidak dapat mengakses jaringan luar. Tanpa server backend, tanpa pendaftaran akun, data disimpan di browser secara lokal dan siap pakai.
---

# Versi Deploy Offline

> **Target pembaca**: administrator IT atau penanggung jawab teknis yang bertugas melakukan deployment. Pengguna biasa cukup mengakses alamat intranet yang sudah di-deploy administrator; mereka tidak perlu membaca dokumen ini.

**Skenario yang cocok**: intranet perusahaan, jaringan pemerintahan, lingkungan rahasia, jaringan kampus, dan lingkungan lain yang **tidak dapat atau tidak nyaman mengakses jaringan luar**.

Tanpa backend, tanpa pendaftaran — semua data disimpan di browser secara lokal. Setelah deployment, tim intranet cukup membuka browser dan langsung memakainya.

## Cara Tim Menggunakan

Versi offline adalah situs statis murni. Setelah di-deploy ke server intranet, anggota tim cukup mengakses alamat intranet melalui browser:

1. **Administrator** men-deploy versi offline ke server intranet (misalnya `http://192.168.1.100:3000`)
2. **Anggota tim** membuka alamat tersebut di browser untuk menjelajah, mencari, dan menyalin prompt
3. **Koleksi dan prompt buatan sendiri disimpan di browser masing-masing**, tidak saling memengaruhi
4. Tidak perlu mendaftar akun atau memasang perangkat lunak apa pun; buka dan langsung pakai

![Arsitektur data versi offline: satu server intranet menghosting perpustakaan prompt bersama yang hanya-baca; koleksi, prompt, urutan, dan tag setiap pengguna tersimpan di localStorage browser masing-masing, tidak saling memengaruhi, tanpa akun](/img/docs/offline-architecture.svg)

:::tip[Tips]

Perpustakaan prompt (prompt pilihan) adalah data statis yang dikemas saat build, sehingga semua pengguna melihat konten yang sama. Koleksi, prompt buatan sendiri, urutan, dan tag setiap pengguna tersimpan di localStorage browser masing-masing secara independen.

:::

## Perbedaan dengan Versi Online

| Fitur                                              | Versi online       | Versi offline                          |
| -------------------------------------------------- | ------------------ | -------------------------------------- |
| Menjelajah/mencari/menyaring prompt                | ✅                 | ✅                                     |
| Menyalin prompt / mengisi variabel                  | ✅                 | ✅                                     |
| Manajemen koleksi                                   | Disimpan di server | Disimpan lokal di browser              |
| Prompt kustom                                       | Disimpan di server | Disimpan lokal di browser              |
| Koleksi Saya (urutan seret, tag 11 warna)           | ✅                 | ✅                                     |
| Halaman Akun Saya (nama panggilan/level/data lokal) | ✅                 | ✅ (tanpa kata sandi, tanpa login)      |
| Sistem level (L00–L09)                              | ✅                 | ✅                                     |
| Dukungan multibahasa (18 bahasa)                    | ✅                 | ✅                                     |
| Impor/ekspor data                                   | ✅                 | ✅ (format saling kompatibel)           |
| Halaman detail prompt                               | ✅                 | ✅ (data statis, tanpa komentar)        |
| Registrasi/login pengguna                           | ✅                 | ❌ (tanpa akun)                         |
| Daftar/pemberian suara prompt komunitas             | ✅                 | ❌ (halaman daftar memberi tahu hanya tersedia online) |
| Komentar, area diskusi, balasan AI                  | ✅                 | ❌                                     |

## Penyimpanan Data

Data setiap pengguna tersimpan di localStorage **browser masing-masing**, terpisah dari server:

| Data                | Kunci penyimpanan     | Keterangan                                  |
| ------------------- | --------------------- | ------------------------------------------- |
| Daftar koleksi      | `local_favorites`     | Array ID prompt yang disimpan                |
| Prompt buatan sendiri | `local_user_prompts` | Data prompt yang dibuat pengguna             |
| Urutan              | `local_myspace_order` | Urutan kartu di Koleksi Saya                 |
| Tag kustom          | `local_custom_tags`   | Definisi tag dan pemetaannya                 |
| Nama panggilan lokal | `local_display_name`  | Nama pengguna yang tampil di halaman Akun Saya |

:::caution[Perhatian]

- Kapasitas penyimpanan lokal browser sekitar 5MB, cukup untuk penggunaan sehari-hari.
- Menghapus data browser akan menghilangkan data pribadi — disarankan mencadangkan secara berkala lewat "Akun Saya → Manajemen Data → Ekspor Prompt".
- Setelah mengganti komputer atau browser, data perlu diimpor ulang.
- **"Hapus Cache" pada versi offline akan menghapus permanen seluruh data di browser ini** (koleksi, prompt, tag, urutan, nama panggilan) dan tidak dapat dipulihkan. Artinya berbeda dari "Hapus Cache" versi online yang hanya menyinkronkan ulang. Ekspor cadangan terlebih dahulu sebelum melakukannya.

:::

## Deployment

Versi offline berbasis pada cabang `offline`. Setelah administrator menyelesaikan deployment sekali, anggota tim tidak perlu melakukan apa pun.

### Deploy dengan Docker (disarankan)

Cara deployment paling sederhana — jalankan di server intranet dengan satu perintah:

```bash
# Gunakan image versi offline yang sudah dibangun
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# Atau gunakan Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Setelah deployment, anggota tim cukup mengakses `http://<IP-server>:3000`.

Gunakan `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Build dari sumber

Jika ingin menyesuaikan isi prompt atau mengubah konfigurasi:

```bash
# Kloning cabang versi offline
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# Instal dependensi
yarn

# Pengembangan lokal
yarn start

# Build versi satu bahasa (Mandarin)
yarn build --locale zh-Hans

# Build semua bahasa
yarn build
```

Hasil build ada di direktori `build/` dan dapat di-deploy ke server file statis mana pun (Nginx, Apache, Caddy, dll.). Cabang offline tidak memiliki langkah pengambilan data komunitas, sehingga build tidak memerlukan jaringan luar.

### Contoh konfigurasi Nginx

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Deploy ke platform

Saat men-deploy ke platform seperti Vercel atau Cloudflare Pages, pilih cabang `offline`; langkah lainnya sama dengan versi online, lihat [Deployment proyek](../deploy).

## Halaman Akun Saya

Versi offline tidak memiliki sistem akun, tetapi halaman "Akun Saya" tetap ada untuk mengelola data lokal dan cadangan:

- **Data lokal**: menampilkan nama panggilan (dapat diubah lewat ikon edit); tanpa kata sandi, login, atau logout, dan email kosong
- **Kartu level**: level dihitung dari jumlah prompt yang **dibagikan secara publik** secara lokal, aturannya sama dengan versi online
- **Manajemen data**: ekspor, impor, dan hapus data lokal

## Impor dan Ekspor Data

### Ekspor

Masuk ke "Akun Saya → Manajemen Data → Ekspor Prompt" untuk mengekspor koleksi pribadi dan prompt buatan sendiri ke file JSON. File ekspor mencakup prompt, koleksi, urutan, tag kustom, dan pemetaan tag.

### Impor

Mendukung impor file JSON dengan format berikut:

- **Cadangan yang diekspor dari mesin ini**: memulihkan prompt di tempat berdasarkan ID (konten yang pernah diubah juga dapat dipulihkan), serta memulihkan koleksi, urutan, definisi tag, dan pemetaan tag secara lengkap
- **File dari sumber lain** (termasuk ekspor versi online, ekspor versi offline lama, file yang dibagikan orang lain):
  - Prompt pengguna → digabungkan dengan deduplikasi berdasarkan judul; entri dengan judul sama tidak menimpa konten yang sudah ada di mesin ini
  - Koleksi pilihan (card) → digabungkan ke koleksi lokal
  - Koleksi komunitas (community) → otomatis dikonversi menjadi prompt buatan sendiri lokal dan tetap pribadi
  - Urutan MySpace → dipulihkan secara lokal
  - Tag kustom → digabungkan dengan penambahan (tidak menimpa yang sudah ada)

### Migrasi dari versi online

1. Ekspor data dari halaman "Akun Saya" di versi online (aishort.top)
2. Impor file JSON tersebut di "Akun Saya → Manajemen Data" versi offline
3. Koleksi komunitas otomatis dikonversi menjadi prompt lokal, koleksi pilihan tersinkron normal

## Pertanyaan Umum

### Bagaimana tim menggunakan setelah deployment?

Setelah administrator men-deploy ke server intranet, cukup beri tahu alamat aksesnya (misalnya `http://192.168.1.100:3000`) kepada anggota tim. Setiap orang membuka di browser, tanpa perlu instalasi atau pendaftaran.

### Apakah data setiap orang saling memengaruhi?

Tidak. Koleksi dan prompt buatan sendiri setiap orang tersimpan di localStorage browser masing-masing, sepenuhnya independen. Di server hanya ada perpustakaan prompt bersama (hanya-baca).

### Apakah data bisa hilang?

Tindakan berikut dapat menyebabkan data pribadi hilang:

- Menghapus data/cache browser
- Menjelajah dalam mode privat/incognito
- Mengganti komputer atau browser
- Mengklik "Hapus Semua Cache" di "Akun Saya → Manajemen Data" (versi offline langsung menghapus semua data lokal)

Disarankan mencadangkan data penting secara berkala sebagai file JSON lewat "Akun Saya → Manajemen Data → Ekspor Prompt".

### Apakah prompt buatan sendiri bisa dibagikan di dalam tim?

Bisa. Setelah satu orang mengekspor file JSON, anggota lain cukup mengimpornya di "Akun Saya → Manajemen Data → Impor Prompt"; judul yang sama otomatis dideduplikasi sehingga prompt dari file orang lain tidak menimpa entri Anda yang bernama sama.

### Bagaimana memperbarui perpustakaan prompt?

Perpustakaan prompt adalah data statis yang dikemas saat build. Cara memperbaruinya:

1. Administrator menarik kode cabang `offline` terbaru
2. Build dan deploy ulang (atau tarik image Docker terbaru)
3. Anggota tim menyegarkan browser untuk melihat konten baru (data pribadi tidak terpengaruh)

### Apakah format data versi offline kompatibel dengan versi online?

Kompatibel. JSON hasil ekspor dapat diimpor di antara kedua versi. ID prompt berbeda (versi online memakai ID server, versi offline memakai ID stempel waktu), saat impor dideduplikasi berdasarkan judul sehingga tidak bentrok; cadangan milik versi offline dipulihkan apa adanya berdasarkan ID.
