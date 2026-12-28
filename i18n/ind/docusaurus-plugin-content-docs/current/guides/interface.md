---
sidebar_label: Panduan Antarmuka
title: Panduan Antarmuka AI Short | Filter Tag dan Pencarian Cerdas
description: Kuasai antarmuka AI Short! Pelajari tata letak beranda, filter tag, pencarian kata kunci, detail kartu, dan pengisian variabel agar cepat menemukan prompt yang diinginkan.
---

# Panduan Antarmuka

Halaman utama menampilkan bagian atas, **kotak pencarian**, **filter kategori**, lalu **kartu prompt**.

![](/img/docs/interface-home.png)

## Bagian atas halaman

Tindakan yang tersedia bergantung pada apakah Anda sudah masuk.

- **Belum login**: "Prompt Komunitas" + "Login"
- **Sudah login**: pengalih tampilan ("Jelajahi" ⇄ "Koleksi Saya"), "Buat Prompt", serta menu pengaturan ("Akun Saya" "Keluar")

> 💡 Anda bisa menjelajahi, mencari, dan menyalin prompt pilihan serta membagikan tautan tanpa masuk. Masuk untuk menyimpan favorit, membuat prompt, atau menyinkronkan koleksi.

Di ponsel, setelah masuk, Anda dapat beralih tampilan, membuat prompt (+), dan membuka pengaturan dari satu baris. Setelah pencarian, papan ketik ditutup dan kata kunci tetap terlihat.

Untuk membagikan prompt, pilih judul kartu, lalu pilih **Bagikan tautan** di halaman detail.

## Pencarian Kata Kunci

Mendukung pencarian judul, deskripsi, isi, dan catatan prompt.

- Di desktop tekan **`Ctrl + K`** (macOS: `⌘ + K`) untuk memfokuskan kotak pencarian, `Esc` untuk keluar
- Cakupan pencarian di beranda adalah **prompt pilihan**; setelah login, **koleksi** dan **prompt kustom** Anda juga ikut dicari
- Jika ada tag terpilih, pencarian dibatasi pada tag tersebut
- Hasil pencarian/filter diurutkan berdasarkan **popularitas salin**
- Jika tidak ada hasil di beranda, sistem otomatis mencari lagi di [Prompt komunitas](./community); hasil komunitas diberi tanda sumbernya

Posisi kolom pencarian tetap sama saat Anda beralih tampilan. Setelah pencarian, daftar kategori akan diciutkan dan pilihan Anda tetap berlaku. Ketuk × di kolom pencarian untuk menghapus kata kunci saja.

Spasi di awal dan akhir teks pencarian diabaikan. Spasi antarkata tetap dipertahankan. Jika Anda hanya memasukkan spasi lalu mencari, kolom pencarian akan dikosongkan.

![](/img/docs/interface-search.png)

> Jika muncul **Gagal memuat**, pilih **Coba lagi**. Jika muncul **Prompt tidak ditemukan**, ubah kata kunci atau hapus filter.

Di ponsel, hasil pencarian muncul di bawah filter. Halaman tidak bergulir otomatis. Gulir ke bawah jika hasilnya belum terlihat.

![Tombol untuk mencoba lagi jika pencarian di komunitas gagal](/img/docs/search-retry/search-retry-ind.png)

## Filter Kategori

Saring prompt berdasarkan bidang dan fungsinya. Secara default ditampilkan 8 kategori yang paling sering dipakai, sisanya dikumpulkan di "**Lainnya (17)**"; klik untuk melihat semua 25 tag.

- Klik "**Semua**" untuk menghapus filter tag
- Setelah memilih tag, di kiri muncul "**Hapus filter (n)**" yang menghapus tag dan kata kunci sekaligus
- Saat memilih **2 tag atau lebih**, muncul pengalih **Salah satu / Semua** di kanan atas:
  - **Salah satu** (default): tampil jika cocok dengan salah satu tag
  - **Semua**: harus cocok dengan semua tag

Di ponsel, geser ke samping untuk melihat kategori atau ketuk panah untuk membuka dan menutup daftar.

![](/img/docs/interface-filter.png)

![Di ponsel, geser ke samping untuk melihat kategori atau ketuk panah untuk membuka dan menutup daftar.](/img/docs/interface-mobile.png)

## Kartu Prompt

Prompt pilihan secara default diurutkan sesuai rekomendasi editor; setelah pencarian atau filter, diurutkan berdasarkan popularitas salin.

### Informasi Kartu

Setiap kartu menampilkan judul, deskripsi, tag, dan tautan sumber. Ikon api dan angka di kanan atas adalah popularitas salin kumulatif; prompt komunitas juga menampilkan penulis serta jumlah suka/tidak suka.

### Melihat Detail

- Klik isi kartu untuk membuka **pratinjau**, mengisi variabel, atau menyalin teks. Saat fokus berada pada judul, tekan `Tab` lalu `Enter`.
- Klik judul kartu untuk masuk ke **halaman detail**: selain isi, ada rekomendasi terkait, pertanyaan umum, tombol **Bagikan tautan**, dan area diskusi

![](/img/docs/prompt-card.webp)

### Menyalin Prompt

Klik tombol "**Salin**" di bagian bawah kartu atau di halaman detail. Untuk prompt dengan `[placeholder]`, isi dulu lewat "Isi variabel" di halaman detail, lalu salin dengan "Salin prompt terisi".

### Menyimpan Prompt ke Favorit

Setelah login, kartu menampilkan tombol hati; klik untuk menambahkannya ke [Koleksi Saya](./my-collection).

## Pemuatan Daftar

Daftar prompt pilihan **memuat lebih banyak otomatis saat digulir ke bawah**, tanpa perlu membalik halaman manual. Jika pemuatan gagal, di bagian bawah daftar muncul "Gagal memuat" dan tombol "Coba lagi".

## Tampilan Koleksi Saya

Di [Koleksi Saya](./my-collection), gunakan kolom pencarian di atas, lalu filter berdasarkan jenis atau tag khusus.

## Dokumentasi Terkait

- [Memulai](./getting-started) - Penggunaan dasar
- [Koleksi Saya](./my-collection) - Koleksi, tag, dan urutan
- [Prompt komunitas](./community) - Menemukan dan berbagi
