---
sidebar_label: Deployment Proyek
title: Panduan Deploy AI Short | Konfigurasi Vercel/Docker Sekali Klik
description: Deploy proyek prompt AI Short dengan cepat! Mendukung Vercel, Cloudflare, Docker, lengkap dengan panduan konfigurasi kustom dan pembaruan otomatis.
---

# Deployment Proyek

> **Target pembaca**: pengembang yang ingin men-deploy sendiri atau menyesuaikan AiShort. Pengguna biasa cukup memakai [aishort.top](https://www.aishort.top); mereka tidak perlu membaca dokumen ini.

## Pilih Bentuk Deployment

Pilih dulu satu bentuk deployment sesuai kebutuhan:

| Bentuk                                        | Backend                          | Keterangan                                                                                                                                            |
| --------------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Deployment standar** (default)              | Memakai backend bersama resmi    | Setelah fork, Anda dapat menyesuaikan nama situs, deskripsi, prompt, dll. (lihat [Konfigurasi dan kustomisasi](./deploy/configuration)); login, koleksi, komunitas, dan sinkronisasi langsung siap pakai |
| **Versi deploy offline**                      | Tanpa backend, data di browser   | Untuk intranet perusahaan, jaringan pemerintahan, dan lingkungan tanpa akses internet, tanpa akun                                                        |
| **Self-deploy lengkap dengan backend**        | Backend mandiri terpisah         | Membutuhkan sistem akun independen, kendali penuh atas data, komunitas privat                                                                          |

Untuk dua bentuk pertama, ikuti dokumen ini. Untuk bentuk ketiga, layanan backend tidak bersumber terbuka, jadi [email pengembang](mailto:qingwhat@gmail.com) dengan penjelasan singkat tentang skenario dan skala penggunaan Anda, lalu dapatkan rencana deployment dan dukungannya.

## Dokumentasi Deployment

Dokumentasi dibagi menurut alur deployment; lihat sesuai kebutuhan:

- **[Deployment standar](./deploy/standard)** —— memakai backend bersama resmi, mendukung build lokal, Vercel, Cloudflare Pages, dan Docker.
- **[Versi deploy offline](./deploy/offline)** —— solusi offline untuk intranet perusahaan, jaringan pemerintahan, dan lingkungan tanpa akses internet, tanpa backend dan akun.
- **[Konfigurasi dan kustomisasi](./deploy/configuration)** —— mengubah judul dan deskripsi situs, prompt, serta menghubungkan backend kustom.
- **[Mengaktifkan pembaruan sinkron](./deploy/sync-updates)** —— membuat fork Anda mengikuti pembaruan upstream secara otomatis agar fiturnya tidak tertinggal.
