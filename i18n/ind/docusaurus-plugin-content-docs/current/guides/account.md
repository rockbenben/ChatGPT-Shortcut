---
sidebar_label: Manajemen Akun
title: Manajemen Akun AI Short | Login Google dan Tanpa Kata Sandi
description: Mendukung login satu klik Google dan login tanpa kata sandi via email, langsung mengakses koleksi pribadi. Pelajari progres level, manajemen data, dan pengaturan keamanan di halaman akun.
---

# Manajemen Akun

AiShort tetap bisa dipakai tanpa login — tetapi **setelah login** Anda dapat menyimpan prompt favorit, membuat prompt sendiri, membagikannya ke komunitas, dan menyinkronkan antar perangkat. Berikut penjelasan tentang login, registrasi, halaman akun, dan manajemen data.

## Metode Login

Klik "**Login**" di bagian atas beranda untuk membuka popup login; tersedia dua metode plus login satu klik Google.

### Login dengan Kata Sandi

Pilih **Kata sandi**, lalu masukkan nama pengguna atau email terdaftar beserta kata sandi. Jika Anda lupa kata sandi, klik **Lupa kata sandi?**.

Saat berganti metode masuk, nama pengguna atau email yang diketik tetap ada. Untuk mengatur ulang kata sandi, masukkan alamat email valid yang terdaftar.

### Login Tanpa Kata Sandi

1. Beralih ke "**Tautan email**" dan masukkan email terdaftar (nama pengguna juga bisa)
2. Klik "**Dapatkan Tautan Login**" — tautan login akan dikirim ke email Anda
3. Buka tautan di email untuk login

Tidak perlu mengingat kata sandi — cocok untuk yang jarang login. Tautan memiliki masa berlaku, segera klik setelah menerimanya.

### Login Google

Klik tombol Google di bagian bawah popup login, lalu setujui otorisasi di jendela yang muncul. Saat login pertama, akun dibuat otomatis.

![](/img/docs/account-login.png)

## Mendaftar Akun

1. Di popup login klik "**Daftar Sekarang**" untuk beralih ke pendaftaran
2. Isi nama pengguna, email, kata sandi, dan centang persetujuan "Ketentuan Layanan" serta "Kebijakan Privasi"
3. Klik "Daftar"; setelah berhasil Anda otomatis login

![](/img/docs/account-register.png)

## Halaman Akun Saya

Setelah login, klik menu pengaturan di bagian atas beranda → "**Akun Saya**" untuk membuka halaman akun (bisa juga langsung membuka `/user`). Halaman terbagi tiga bagian:

- **Kartu akun**: avatar (huruf pertama nama pengguna), nama pengguna, email, dan jenis akun (Akun Google / Akun email)
- **Kartu level**: level saat ini, progres naik level, dan petunjuk level berikutnya
- **Statistik data**: Prompt Saya, Dibagikan, Favorit, Tag Kustom, serta pintasan menuju "Koleksi Saya"

Di bawahnya ada dua kartu: "Manajemen Data" dan "Pengaturan Keamanan".

![Halaman akun saya](/img/docs/account-profile.png)

### Mengubah Nama Pengguna

Klik ikon edit di sebelah nama pengguna, masukkan nama baru lalu tekan Enter atau klik tombol simpan; tekan Esc untuk membatalkan.

### Level Saya

Level dihitung otomatis dari **jumlah prompt yang Anda bagikan secara publik**, total 10 level (L0–L9, ditampilkan di halaman sebagai L00–L09):

| Level | Nama             | Perlu dibagikan publik |
| ----- | ---------------- | ---------------------- |
| L0    | Penjelajah Pemula | 0                     |
| L1    | Perunggu         | 1                      |
| L2    | Perak            | 3                      |
| L3    | Emas             | 8                      |
| L4    | Platinum         | 18                     |
| L5    | Berlian          | 35                     |
| L6    | Safir            | 60                     |
| L7    | Rubi             | 100                    |
| L8    | Zamrud           | 160                    |
| L9    | Debu Bintang     | 260                    |

Kartu level menampilkan level saat ini dan progres "bagikan N lagi untuk naik ke 'level berikutnya'". Klik kartu level untuk membuka popup "**Lihat semua level**" yang memuat nama 10 level, syarat terbuka, dan progres saat ini.

### Manajemen Data

- **Ekspor Prompt** — ekspor prompt, favorit, urutan, dan tag kustom ke file JSON (di atas tombol ditampilkan berapa prompt dan favorit yang termasuk)
- **Impor Prompt** — klik tombol untuk memilih file JSON, atau seret file langsung ke baris tersebut; sistem menggabungkan data otomatis (aturan lihat [Prompt kustom → Impor Prompt](./user-prompts#mengimpor-prompt))
- **Clear local data** — permanently deletes everything this site stores in your browser: favorites, prompts, tags, ordering, and your display name. There is no backup and no undo; export first.

### Pengaturan Keamanan

- **Kata sandi → Ubah** — membuka jendela ubah kata sandi; akun email perlu memasukkan kata sandi saat ini dulu, akun Google langsung mengatur kata sandi baru
- **Lupa Kata Sandi** — masukkan email terdaftar, klik "Kirim Email Reset", lalu reset melalui tautan di email
- **Keluar** — keluar dari akun di perangkat ini dan menghapus cache sesi lokal

## Membuka Halaman Akun Tanpa Login

Jika membuka `/user` tanpa login, halaman menampilkan "Masuk untuk melihat akun Anda", disertai tombol login dan jalan kembali ke beranda. Jika pemuatan gagal, muncul "**Coba lagi**", bukan menyamarkan galat sebagai halaman kosong.

## Dokumentasi Terkait

- [Memulai](./getting-started) - Penggunaan dasar
- [Koleksi Saya](./my-collection) - Manajemen koleksi
- [Prompt kustom](./user-prompts) - Pembuatan dan manajemen
