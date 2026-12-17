---
sidebar_label: Deployment Standar
title: Deployment Standar AI Short | Build Lokal, Vercel, Cloudflare, Docker
description: Tutorial deployment standar AI Short — memakai backend bersama resmi, mendukung build lokal, deploy satu klik Vercel, Cloudflare Pages, dan Docker, siap pakai.
---

# Deployment Standar

Memakai backend bersama resmi, siap pakai. Fork proyek ini terlebih dahulu, lalu pilih salah satu cara deployment.

**Kebutuhan lingkungan**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) atau lebih baru; mendukung macOS, Windows (termasuk WSL), dan Linux. Saat build juga diperlukan akses jaringan (untuk mengambil snapshot prompt komunitas; jika gagal, snapshot lokal dipakai dan build tetap berhasil).

![Topologi deployment standar: setelah fork proyek, pilih build lokal, Vercel, Cloudflare Pages, atau Docker; backend bersama resmi (login, koleksi, komunitas, komentar, sinkronisasi antar perangkat) langsung dipakai](/img/docs/standard-deploy-topology.svg)

## Build Lokal

```shell
# Instal dependensi
yarn

# Pengembangan lokal
yarn start

# Build: bangun semua 18 bahasa secara bertahap (sekaligus akan OOM), hasil di folder build; untuk satu bahasa lihat --locale di bawah
yarn build
```

> **Hanya membangun sebagian bahasa**: gunakan `yarn build --locale <locale>` (misalnya `zh-Hans`, `en`, `ja`…… daftar locale lengkap ada di `scripts/i18nLocales.mjs`).
>
> ⚠ Jika hanya satu locale **non-default** yang dicantumkan, bahasa itulah yang menjadi akar situs (hasil langsung di `build/`, URL tanpa awalan `/en/`). Untuk menghasilkan beberapa bahasa sekaligus, cantumkan semua locale dalam **satu** perintah yang sama, bahasa default di depan: `yarn build --locale zh-Hans --locale en` (→ `build/` akar Mandarin + `build/en/`). Untuk semua 18 bahasa gunakan langsung `yarn build` (otomatis bertahap + penggabungan sitemap).

Setelah build selesai, `build/` adalah hasil yang dapat di-deploy ke server statis mana pun; untuk pratinjau lokal jalankan `yarn serve`.

> Hook pre sebelum build otomatis menjalankan `scripts/generate.mjs`: menghasilkan gaya statis antd, shell halaman detail 5000+ prompt, snapshot komunitas, dan lain-lain. Build pertama yang lebih lambat adalah hal normal.

## Deploy ke Vercel

Klik tombol di bawah untuk deploy ke Vercel sekali klik:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Catatan**: versi gratis Vercel dapat menampilkan galat karena memori tidak cukup. Cukup deploy satu bahasa — masuk ke **Settings → Build & Deployment → Build Command** proyek, klik **Override**, lalu ganti dengan perintah satu bahasa (Mandarin `yarn build --locale zh-Hans`, Portugis `yarn build --locale pt`, dan seterusnya).
>
> Jika ingin nanti mengikuti pembaruan upstream dengan mudah, gunakan Fork alih-alih membuat repositori baru; lihat [Mengaktifkan pembaruan sinkron](./sync-updates).

## Deploy ke Cloudflare Pages

Pertama 👉 [Fork proyek ini](https://github.com/rockbenben/ChatGPT-Shortcut/fork), lalu deploy dengan langkah berikut:

1. Buka [halaman pembuatan Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) dan pilih **Connect to Git**. Jika terarah ke halaman Create a Worker, pintu masuk Pages ada di bagian bawah **Get started**
2. Hubungkan repositori yang baru di-fork
3. Konfigurasi build:
   - **Build command**: `yarn build --locale zh-Hans` (ganti locale sesuai bahasa yang di-deploy, untuk Portugis pakai `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Klik **Deploy** dan tunggu build Cloudflare Pages selesai

> **`YARN_VERSION` tidak boleh dihilangkan**: sistem build v3 Cloudflare secara default memakai Yarn 4.9.1 dan tidak lagi menyimpulkan versi dari `yarn.lock` seperti v2. Repositori ini memakai lockfile Yarn Classic v1; jika versi tidak dikunci, Yarn 4 akan mengambil alih. Node tidak perlu diatur — v3 default ke 22.16.0, sudah memenuhi kebutuhan proyek ini (22.12+).

Setelah itu, setiap kali kode baru di-push, build dan deploy otomatis berjalan.

## Deploy dengan Docker

Deploy dengan satu perintah:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Atau gunakan `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

Image dibangun dan di-push saat rilis di GitHub, mendukung amd64 dan arm64; `latest` diperbarui mengikuti versi stabil. Anda juga dapat membangunnya langsung di akar repositori ini:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Dokumentasi Terkait

- [Konfigurasi dan kustomisasi](./configuration) - Mengubah judul situs, prompt, dan backend
- [Versi deploy offline](./offline) - Solusi offline untuk lingkungan tanpa akses internet
- [Mengaktifkan pembaruan sinkron](./sync-updates) - Membuat fork mengikuti upstream
