---
sidebar_label: Mengaktifkan Pembaruan Sinkron
title: Pembaruan Sinkron AI Short | Fork Mengikuti Upstream Otomatis
description: Buat fork AI Short Anda mengikuti pembaruan upstream — atasi masalah deploy Vercel yang tidak menampilkan pembaruan, gunakan Sync fork GitHub atau penggabungan manual.
---

# Mengaktifkan Pembaruan Sinkron

Saat deploy satu klik dengan Vercel, Vercel secara default **membuat repositori baru**, bukan fork, sehingga tidak dapat mengetahui pembaruan upstream dan proyek akan tertahan di versi lama. Solusinya adalah lakukan Fork terlebih dahulu, lalu impor fork tersebut ke Vercel:

1. Di halaman proyek GitHub, klik tombol **Fork** di kanan atas
2. Buka [halaman proyek baru Vercel](https://vercel.com/new), pilih repositori yang baru di-fork di Import Git Repository, lalu deploy
3. Setelah itu, setiap kali Anda menyinkronkan upstream, Vercel otomatis membangun ulang

## Menyinkronkan Kode Upstream

### Cara pertama: sinkron via halaman GitHub (disarankan)

1. Buka halaman repositori hasil fork Anda
2. Klik **Sync fork** di atas cabang
3. Klik **Update branch**

Setelah sinkron, Vercel otomatis memicu satu deployment. Ini fitur bawaan GitHub, tidak perlu konfigurasi Actions tambahan.

### Cara kedua: penggabungan manual lokal

```bash
# Tambahkan repositori upstream (hanya sekali)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# Ambil pembaruan upstream
git fetch upstream

# Gabungkan ke cabang Anda (pilih main atau speedup/data-retrieval sesuai cabang deployment)
git checkout main
git merge upstream/main

# Push kembali ke fork Anda
git push origin main
```

Anda juga dapat merujuk ke [dokumentasi sinkron fork GitHub](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Hal yang Perlu Diperhatikan

- **Pilihan cabang**: `main` adalah dasar sumber terbuka (tanpa iklan/statistik), `speedup/data-retrieval` adalah cabang deployment online, dan versi offline memakai `offline`. Sinkronkan cabang yang sesuai dengan cara deployment Anda.
- **Pusatkan konten kustom**: setelah mengubah judul situs, prompt, atau konfigurasi, sinkronisasi upstream mungkin menimbulkan konflik. Simpan perubahan kustom dalam commit terpisah; jika konflik, pertahankan perubahan Anda sendiri.
- **Jangan ikut menyinkronkan `gh-pages`**: itu cabang hasil deployment yang diperbarui otomatis oleh Actions.
- Beri Star / Watch pada proyek agar mendapat notifikasi fitur baru tepat waktu.
