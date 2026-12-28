---
sidebar_label: Prompt Kustom
title: Prompt Kustom AI Short | Buat, Edit, dan Bagikan
description: Buat prompt AI sendiri dan simpan di akun untuk dipakai kapan saja. Bagikan ke komunitas atau jadikan pribadi, serta ekspor cadangan JSON sekali klik.
---

# Prompt Kustom

Setelah login, Anda dapat membuat prompt sendiri dan menyimpannya di akun untuk dipakai kapan saja. Prompt kustom muncul di tampilan "Koleksi Saya".

## Membuat Prompt

1. Setelah login, klik tombol "**Buat Prompt**" di bagian atas halaman
2. Isi formulir di jendela "Buat Prompt" yang muncul:
   - **Nama** (wajib): beri nama prompt Anda
   - **Konten prompt** (wajib): isi utama prompt; kurung siku `[...]` dikenali sebagai variabel
   - **Kegunaan** (opsional): jelaskan singkat fungsi prompt, maksimal 100 karakter
   - **Catatan** (opsional): sumber, versi bahasa lain, atau keterangan tambahan, maksimal 2000 karakter
3. Ketuk jumlah karakter di bawah prompt untuk melihat variabel dan perkiraan jumlah token. Peringatan muncul otomatis jika teks terlalu panjang.
4. **Publikasikan ke komunitas** aktif secara default. Matikan agar hanya Anda yang dapat melihat prompt ini.
5. Pilih **Buat dan publikasikan** untuk membagikan ke komunitas atau **Buat secara pribadi** untuk menyimpan prompt secara pribadi.

![Popup buat prompt](/img/docs/user-prompts-create.png)

Jika Anda menutup editor atau kembali sebelum menyimpan, Anda dapat melanjutkan pengeditan atau membuang perubahan. Browser mungkin meminta konfirmasi.

> 💡 **Contoh pengisian** — prompt "Asisten Laporan Mingguan":
> - **Nama**: Asisten Laporan Mingguan
> - **Konten prompt**: Anda adalah asisten penulisan profesional; buat laporan kerja mingguan berdasarkan isi berikut, dengan struktur jelas dan poin penting menonjol: `[tugas yang selesai minggu ini]`
> - **Kegunaan**: mengubah catatan kegiatan harian menjadi laporan mingguan terstruktur
> - **Catatan**: dipakai sekali setiap Senin pagi

## Mengedit Prompt

Di tampilan Koleksi Saya, klik tombol edit (pensil) pada kartu prompt yang Anda buat untuk membuka jendela "Ubah Prompt", di mana Anda dapat:

- mengubah nama, konten, kegunaan, dan catatan
- Untuk menjadikan prompt pribadi, nonaktifkan “Publikasikan ke komunitas”.
- klik "Simpan" untuk memperbarui

Jika prompt sudah dibagikan secara publik, perubahan ikut memperbarui konten di komunitas.

![Antarmuka edit prompt](/img/docs/user-prompts-edit.png)

Di ponsel, Anda dapat menggulir formulir saat papan ketik terbuka. Tombol kirim tetap terlihat di bawah.

![Di ponsel, Anda dapat menggulir formulir saat papan ketik terbuka. Tombol kirim tetap terlihat di bawah.](/img/docs/user-prompts-mobile.png)

Di ponsel, posisi Anda dalam formulir tetap terjaga saat berpindah kolom atau menutup papan ketik. Ketuk jumlah karakter untuk menampilkan atau menyembunyikan detail.

Saat prompt disimpan, isi dan visibilitasnya tidak dapat diubah. Jika gagal, teks dan pengaturan tetap ada sehingga Anda bisa mengedit dan mencoba lagi.

![Menyimpan prompt](/img/docs/user-prompts-saving.png)

## Menghapus Prompt

Di tampilan Koleksi Saya, klik tombol hapus (tempat sampah) pada kartu prompt yang Anda buat, lalu konfirmasi untuk menghapus. Penghapusan tidak dapat dibatalkan, harap berhati-hati.

## Berbagi ke Komunitas

Saat membuat atau mengedit, **Publikasikan ke komunitas** di bagian bawah mengatur visibilitas:

- **Aktif (default)**: prompt tampil di halaman [Prompt komunitas](./community); pengguna lain dapat melihat, memberi suara, dan menyimpannya
- **Mati**: prompt pribadi, hanya Anda yang dapat melihatnya; ikon gembok muncul di samping judul kartu

Status berbagi dapat diubah kapan saja. Prompt publik mengumpulkan suka yang diterima dan dihitung ke dalam [level](./account#level-saya) Anda.

## Variabel dalam Prompt

Bungkus bagian yang perlu diisi pengguna dengan kurung siku, misalnya `[topik]`, `[target pembaca]`:

- Halaman detail mengubahnya menjadi kolom isian "Isi variabel"; setelah diisi, salin langsung hasil jadinya
- Buat nama variabel sesingkat dan sejelas mungkin agar mudah dipahami pengguna

## Mengekspor Cadangan

1. Masuk ke "**Akun Saya**" → area "Manajemen Data"
2. Klik tombol "**Ekspor**"
3. Sistem membuat file JSON dan mengunduhnya secara otomatis

Isi ekspor mencakup:

- Nama, konten, kegunaan, catatan, dan status berbagi prompt
- Koleksi Anda (koleksi pilihan + koleksi komunitas)
- Urutan koleksi dan tag kustom (disimpan sebagai bidang cadangan)

Disarankan mengekspor cadangan secara berkala untuk mencegah kehilangan data.

## Mengimpor Prompt

Impor prompt dan koleksi dari file JSON:

1. Masuk ke "**Akun Saya**" → area "Manajemen Data"
2. Klik tombol "Impor" untuk memilih file, atau seret file JSON langsung ke baris tersebut
3. Sistem menggabungkan data otomatis:
   - **ID sama** dengan prompt yang sudah ada: diperbarui jika konten berubah, dilewati jika persis sama
   - **Tanpa ID**: diimpor sebagai prompt baru (mengikuti status berbagi dalam file, default publik)
   - **ID milik orang lain**: diimpor sebagai prompt baru dan dipaksa menjadi pribadi
   - Koleksi: hanya menambah, tidak menimpa koleksi yang sudah ada
4. Setelah impor selesai, data disegarkan otomatis

> Di versi online, impor hanya memulihkan prompt dan koleksi; bidang urutan dan tag kustom dalam file ekspor hanya untuk cadangan dan tidak menimpa urutan serta sistem tag Anda saat ini.

### Kolaborasi Tim

Alur yang disarankan untuk berbagi prompt di dalam tim:

1. **Saring dan bagikan**: setelah ekspor, hapus manual koleksi yang tidak diperlukan, atau pertahankan hanya prompt yang ingin dibagikan, lalu kirim file ke anggota tim
2. **Impor**: anggota tim mengimpor di "Akun Saya → Manajemen Data"; prompt dengan ID orang lain otomatis menjadi pribadi, sehingga data tiap anggota tidak saling mengganggu
3. Periksa pengaturan berbagi sebelum mengimpor. Untuk menjaga privasi prompt tanpa ID, tetapkan `"share": false`.

## Dokumentasi Terkait

- [Koleksi Saya](./my-collection) - Manajemen koleksi dan tag
- [Prompt komunitas](./community) - Berbagi dan pemberian suara
- [Manajemen akun](./account) - Login, level, dan manajemen data
