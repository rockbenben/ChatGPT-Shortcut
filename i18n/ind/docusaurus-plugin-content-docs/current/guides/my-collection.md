---
sidebar_label: Koleksi Saya
title: Koleksi Saya AI Short | Klasifikasi Tag dan Urutan Seret-Lepas
description: Simpan prompt AI favorit dan kelola dengan tag kustom. Didukung urutan seret-lepas dan pencarian untuk membangun perpustakaan prompt pribadi Anda.
---

# Koleksi Saya

Setelah login, tampilan **Koleksi Saya** memungkinkan Anda mengelola prompt favorit seperti bookmark — ubah urutan dengan seret-lepas, beri tag kustom, saring berdasarkan tag, agar mudah dipanggil kembali. Prompt yang Anda buat juga muncul di sini.

:::tip[Versi online dan offline]

Di versi online, data koleksi disimpan di server (perlu login); pada [versi deploy offline](../deploy/offline), data koleksi disimpan di penyimpanan lokal browser (localStorage, tanpa login), dengan fitur yang hampir sama.

:::

## Pengalih Tampilan

Tombol pengalih tampilan di atas halaman menawarkan dua mode:

- **Jelajahi**: menjelajahi prompt pilihan publik
- **Koleksi Saya**: menampilkan koleksi + prompt kustom Anda

Browser mengingat pilihan Anda, dan kunjungan berikutnya otomatis membuka tampilan terakhir. Anda juga dapat menentukan lewat tautan `/?view=explore` dan `/?view=collection`.

![Tampilan Koleksi Saya](/img/docs/my-collection-view.webp)

## Ringkasan Koleksi

Di desktop, statistik dan lencana level muncul di bagian atas koleksi.

- **Total** / **Prompt Saya** / **Favorit** / **Tag Kustom** — empat statistik
- Satu **lencana level** (L0–L9, ditampilkan sebagai L00–L09) — naik berdasarkan **jumlah prompt yang Anda bagikan secara publik**; klik lencana untuk melihat detail level di [Akun Saya](./account)

## Menambah ke Favorit

Klik tombol hati "Favorit" pada kartu prompt atau halaman detail untuk menambahkannya ke Koleksi Saya.

Menyimpan prompt komunitas ke favorit otomatis memberi satu suka, sehingga konten berkualitas mendapat lebih banyak eksposur.

## Filter dan Pencarian

Bilah alat di atas tampilan koleksi membantu menemukan konten dengan cepat:

- **Semua / Prompt / Favorit** — tiga pilihan untuk menyaring berdasarkan jenis
- Klik chip tag kustom untuk menyaring berdasarkan tag (hanya satu tag berlaku pada satu waktu; klik lagi untuk melepas)
- Cari kata kunci di kotak pencarian (di desktop tekan **`Ctrl + K`** untuk fokus, `Esc` untuk keluar)

Jika tidak ada filter aktif dan koleksi Anda tidak memuat hasil yang cocok, pencarian dilanjutkan ke prompt pilihan, lalu ke prompt komunitas. Jika rekomendasi gagal dimuat, ketuk **Coba lagi** untuk mencari lagi tanpa mengetik ulang kata kunci.

![Tidak ada hasil di koleksi Anda. Rekomendasi gagal dimuat.](/img/docs/collection-retry/collection-retry-ind.png)

## Tag Kustom

Beri tag pada prompt yang disimpan agar mudah diklasifikasikan.

### Menambah Tag

1. Klik "**Kelola Tag**" di bilah alat
2. Masukkan nama tag, klik lingkaran warna untuk memilih salah satu dari **11 warna prasetel**
3. Klik "Tambah"; setelah disimpan Anda dapat menyaring berdasarkan tag tersebut di bilah filter

### Mengelola Tag

Di popup "Kelola Tag" Anda dapat:

- mengubah nama tag
- mengganti warna tag (11 warna prasetel)
- menghapus tag

Nama tag tidak boleh kosong; jika ada tag kosong, tombol "Simpan" dinonaktifkan. Menghapus tag hanya menghapus tag itu sendiri; prompt dan koleksi tidak terpengaruh.

![Popup kelola tag](/img/docs/my-collection-tag.png)

Nama tag harus unik. Jika tidak ada hasil, hapus filter tanpa menghapus kata kunci.

Ketuk pesan di dekat tombol Simpan untuk menuju nama tag yang kosong atau duplikat.

![Ketuk pesan di dekat tombol Simpan untuk menuju nama tag yang kosong atau duplikat.](/img/docs/tag-validation.png)

### Memberi Tag pada Prompt

Klik ikon tag pada kartu (berwarna abu-abu jika belum ada tag), lalu centang tag yang ingin dipasang di daftar dropdown:

- Anda dapat memilih beberapa tag sekaligus
- Menutup dropdown menyimpan otomatis
- Jika belum ada tag kustom, mengklik ikon tag langsung membuka popup "Kelola Tag"

## Urutan Seret-Lepas

Di tampilan Koleksi Saya, urutan kartu dapat diubah dengan seret-lepas:

1. Tarik gagang seret di sisi kiri kartu
2. Lepaskan di posisi tujuan
3. Urutan baru disimpan otomatis (versi online di server, versi offline di penyimpanan lokal browser)

Saat filter aktif, seret-lepas hanya mengubah urutan relatif kartu yang terlihat. Jika penyimpanan gagal, kartu otomatis kembali ke posisi sebelum ditarik dan muncul pemberitahuan. Pengguna keyboard juga dapat mengangkat kartu dengan Spasi/Enter, memindahkannya dengan tombol panah, lalu meletakkannya dengan Spasi/Enter.

![Mengubah urutan dengan seret](/img/docs/my-collection-drag.webp)

## Menghapus Favorit dan Item Tidak Valid

Klik ikon hati pada kartu untuk menghapus dari favorit. Jika penulis asli sebuah prompt komunitas berhenti membagikannya, kartu menampilkan bilah informasi:

- **Simpan sebagai pribadi**: salin isi prompt tersebut menjadi prompt pribadi milik Anda, lalu hapus dari favorit
- **Hapus dari favorit**: hapus hanya favorit ini

Item tidak valid yang tidak memiliki cache lokal hanya dapat dihapus, tidak dapat dikonversi ke pribadi.

## Dokumentasi Terkait

- [Prompt kustom](./user-prompts) - Membuat dan mengelola prompt
- [Panduan antarmuka](./interface) - Pencarian dan filter
- [Manajemen akun](./account) - Login dan pengaturan
