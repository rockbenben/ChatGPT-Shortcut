---
sidebar_label: Panduan Antarmuka
title: Panduan Antarmuka AI Short | Filter Tag dan Pencarian Cerdas
description: Kuasai antarmuka AI Short! Pelajari tata letak beranda, filter tag, pencarian kata kunci, detail kartu, dan pengisian variabel agar cepat menemukan prompt yang diinginkan.
---

# Panduan Antarmuka

Beranda AI Short terbagi dari atas ke bawah menjadi empat bagian: **area merek**, **bilah filter kategori**, **kotak pencarian**, dan **daftar kartu prompt**. Setelah login, muncul juga pengalih tampilan, tombol buat prompt, dan menu akun. Bagian ini menjelaskan cara memakainya untuk menemukan konten yang Anda inginkan dengan cepat.

![](/img/docs/interface-home.png)

## Area Merek

Bagian paling atas halaman menampilkan nama merek, satu slogan, dan model yang didukung (ChatGPT, DeepSeek, Claude, Gemini, dll.), di bawahnya ada tombol masuk:

- **Belum login**: "Prompt Komunitas" + "Login"
- **Sudah login**: pengalih tampilan ("Jelajahi" ⇄ "Koleksi Saya"), "Buat Prompt", serta menu pengaturan di kanan ("Akun Saya" "Keluar")

> 💡 AiShort dapat menjelajah, mencari, dan menyalin semua prompt pilihan tanpa login. Login hanya diperlukan untuk koleksi, pembuatan, sinkronisasi, dan berbagi.

## Filter Kategori

Saring prompt berdasarkan bidang dan fungsinya. Secara default ditampilkan 8 kategori yang paling sering dipakai, sisanya dikumpulkan di "**Lainnya (17)**"; klik untuk melihat semua 25 tag.

- Klik "**Semua**" untuk menghapus filter tag
- Setelah memilih tag, di kiri muncul "**Hapus filter (n)**" yang menghapus tag dan kata kunci sekaligus
- Saat memilih **2 tag atau lebih**, muncul pengalih **OR / AND** di kanan atas:
  - **OR** (default): tampil jika cocok dengan salah satu tag
  - **AND**: harus cocok dengan semua tag

Di ponsel, baris tag dapat digeser menyamping; setelah "Lainnya" dibuka, tag ditampilkan dalam baris baru.

![](/img/docs/interface-filter.png)

## Pencarian Kata Kunci

Mendukung pencarian judul, deskripsi, isi, dan catatan prompt.

- Di desktop tekan **`Ctrl + K`** (macOS: `⌘ + K`) untuk memfokuskan kotak pencarian, `Esc` untuk keluar
- Cakupan pencarian di beranda adalah **prompt pilihan**; setelah login, **koleksi** dan **prompt kustom** Anda juga ikut dicari
- Jika ada tag terpilih, pencarian dibatasi pada tag tersebut
- Hasil pencarian/filter diurutkan berdasarkan **popularitas salin**
- Jika tidak ada hasil di beranda, sistem otomatis mencari lagi di [Prompt komunitas](./community); hasil komunitas diberi tanda sumbernya

![](/img/docs/interface-search.png)

> Pencarian gagal (masalah jaringan atau layanan) dan "tidak ada hasil yang cocok" adalah dua keadaan berbeda: jika gagal, muncul "Gagal memuat data" dan tombol "Coba lagi", bukan seolah-olah tidak ditemukan.

## Kartu Prompt

Prompt pilihan secara default diurutkan sesuai rekomendasi editor; setelah pencarian atau filter, diurutkan berdasarkan popularitas salin.

### Informasi Kartu

Setiap kartu menampilkan judul, deskripsi, tag, dan tautan sumber. Ikon api dan angka di kanan atas adalah popularitas salin kumulatif; prompt komunitas juga menampilkan penulis serta jumlah suka/tidak suka.

### Melihat Detail

- Klik di mana saja pada kartu untuk membuka **popup detail**: lihat isi lengkap, terjemahan, dan catatan, serta langsung isi variabel dan salin
- Klik judul kartu untuk masuk ke **halaman detail**: selain isi, ada rekomendasi terkait, pertanyaan umum, tombol berbagi, dan area diskusi

![](/img/docs/prompt-card.webp)

### Menyalin Prompt

Klik tombol "**Salin**" di bagian bawah kartu atau di halaman detail. Untuk prompt dengan `[placeholder]`, isi dulu lewat "Isi variabel" di halaman detail, lalu salin dengan "Salin yang terisi".

### Menyimpan Prompt ke Favorit

Setelah login, kartu menampilkan tombol hati; klik untuk menambahkannya ke [Koleksi Saya](./my-collection).

## Pemuatan Daftar

Daftar prompt pilihan **memuat lebih banyak otomatis saat digulir ke bawah**, tanpa perlu membalik halaman manual. Jika pemuatan gagal, di bagian bawah daftar muncul "Gagal memuat data" dan tombol "Coba lagi".

Tombol berbagi mengambang di kanan bawah halaman dapat membagikan AiShort ke teman — mendukung berbagi sistem, salin tautan, serta X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit, dan Weibo.

## Tampilan Koleksi Saya

Setelah login, beralih ke "**Koleksi Saya**"; tata letaknya berbeda dari perpustakaan prompt: di atas ada statistik dan lencana level Anda, di bawahnya filter jenis, tag kustom, dan kotak pencarian. Penjelasan lengkap ada di [Koleksi Saya](./my-collection).

## Dokumentasi Terkait

- [Memulai](./getting-started) - Penggunaan dasar
- [Koleksi Saya](./my-collection) - Koleksi, tag, dan urutan
- [Prompt komunitas](./community) - Menemukan dan berbagi
