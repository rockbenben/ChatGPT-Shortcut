---
sidebar_label: Konfigurasi dan Kustomisasi
title: Konfigurasi dan Kustomisasi AI Short | Ubah Judul, Prompt, Backend Kustom
description: Sesuaikan AI Short — ubah judul dan deskripsi situs, tambah prompt beranda, hubungkan backend kustom, lengkap dengan penjelasan hasil build dan struktur modul API.
---

# Konfigurasi dan Kustomisasi

AI Short bersumber terbuka, sehingga Anda bebas mengubah nama situs, deskripsi, prompt, dan backend.

## Judul dan Deskripsi Situs

Edit `docusaurus.config.js`:

- `title` / `tagline`: judul dan subjudul seluruh situs
- `url` / `baseUrl`: alamat deployment
- `i18n`: bahasa dan bahasa default

Judul SEO, deskripsi, dan slogan beranda ada di `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME`, dll.).

## Petunjuk Penggunaan dan Pengantar

Ubah file terkait di direktori `docs/`; terjemahan bahasa lain ada di `i18n/<locale>/docusaurus-plugin-content-docs/current/`. Struktur bilah samping ada di `sidebars.js`.

## Prompt Beranda

Data sumber ada di `src/data/prompt.json` — sebuah array, di mana setiap objek menyimpan versi semua bahasa dalam kunci kode bahasa seperti `zh` / `en` / `ja`. Format saat menambah prompt baru adalah sebagai berikut:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- Nilai `tags` lihat di `src/data/tags.tsx`; menambah tag baru berarti sekaligus menambahkan terjemahan untuk 18 bahasa (`i18n/<locale>/code.json`)
- `website` adalah tautan sumber; jika tidak ada, isi `null`
- `weight` adalah bobot urutan; urutan default beranda juga dipengaruhi oleh `ALL_IDS` di `src/data/constants.tsx`

Setelah mengedit, jalankan `python CodeUpdateHandler.py`; skrip akan:

1. Memisahkan per bahasa dan menghasilkan `src/data/prompt_<locale>.json`
2. Menghasilkan `src/data/cards/<id>_<locale>.json` untuk setiap prompt dan setiap bahasa (berisi rekomendasi terkait, judul/deskripsi meta, FAQ, waktu publikasi)
3. Menghasilkan himpunan kartu favorit default / kartu lain di `src/data/default/`
4. Melakukan konversi Mandarin sederhana-tradisional dengan OpenCC
5. Menghasilkan pembungkus beranda tiap bahasa `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (bahasa default langsung memakai `src/pages/index.tsx`)

![Alur data: data induk prompt.json dipisahkan per bahasa oleh python CodeUpdateHandler.py, menghasilkan file prompt tiap bahasa dan kartu JSON tiap id, serta konversi Mandarin sederhana-tradisional dengan OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` adalah sumber penyuntingan judul/deskripsi SEO tiap prompt, `src/data/meta_faqs.json` adalah sumber penyuntingan FAQ halaman detail; keduanya disisipkan oleh `CodeUpdateHandler.py` ke kartu terkait sesuai bahasa.

> **Catatan**: disarankan mengatur `id` di atas 500 agar tidak bentrok dengan ID prompt yang sudah ada atau konten komunitas. Data kartu dihasilkan oleh `CodeUpdateHandler.py`, sedangkan shell halaman detail dihasilkan oleh `scripts/genPromptPages.mjs` — keduanya berjalan otomatis lewat `scripts/generate.mjs` pada hook pre, sehingga file halaman tidak perlu dibuat manual. Prompt kustom secara default tidak memiliki deskripsi meta pilihan dan data komentar.

## Hasil yang Dibuat Saat Build

File berikut dihasilkan oleh skrip, **jangan diedit manual** (sebagian besar juga ada di `.gitignore`):

| Hasil                                                                 | Skrip pembuat                      |
| --------------------------------------------------------------------- | ---------------------------------- |
| `src/css/antd.dark.css` (gaya antd tema terang dan gelap)              | `scripts/genAntdCss.mjs`            |
| `src/pages/prompt/<id>.tsx` dan shell tiap bahasa                      | `scripts/genPromptPages.mjs`        |
| `src/data/communitySnapshot.json` (snapshot layar pertama komunitas)   | `scripts/genCommunitySnapshot.mjs`  |
| `src/data/community/` (korpus lengkap komunitas, hanya cabang deploy)  | `scripts/genCommunityData.mjs`      |
| `/community-data/*.json` (shard same-origin)                           | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` adalah satu-satunya pintu orkestrasi: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` semuanya hanya menjalankan `node scripts/generate.mjs [--prod]`. Skrip melewati generator yang tidak ada di cabang saat ini, sehingga kode yang sama dapat dipakai di cabang `speed` / `main` / `offline`. Saat pengembangan, snapshot komunitas default menulis stub kosong (tanpa jaringan); hanya dengan `--prod` data nyata diambil.

## Backend Kustom

Proyek ini secara default terhubung ke backend bersama (login, koleksi, komunitas, komentar, sinkronisasi antar perangkat, dan fitur lain bergantung padanya), dan `src/api` menyediakan kontrak antarmuka lengkap untuk referensi. Layanan backend sendiri tidak bersumber terbuka; jika memerlukan **self-deploy lengkap dengan backend**, lihat [Pilih bentuk deployment](../deploy#pilih-bentuk-deployment).

Struktur modul API:

```
src/api/
├── index.ts        # Pintu ekspor terpadu
├── config.ts       # Konfigurasi URL API
├── client.ts       # Klien Axios (dengan interceptor autentikasi)
├── token.ts        # Baca/tulis token (terpisah dari axios, agar axios tidak masuk bundel utama)
├── auth.ts         # API autentikasi (login/registrasi/OAuth/tanpa kata sandi)
├── user.ts         # Informasi pengguna
├── prompts.ts      # CRUD prompt + pencarian + pemberian suara
├── favorites.ts    # Pembaruan inkremental koleksi
├── myspace.ts      # Data ruang saya (sumber data utama)
├── comments.ts     # Sistem komentar
├── homepage.ts     # Data kartu beranda (semua dari JSON statis, bukan backend)
└── sessionCache.ts # Jejak lokal yang dibersihkan saat logout (dipakai tiga jalur logout)
```

Mekanisme cache: data API memakai `lscache` dengan ETag untuk caching cerdas — saat server mengembalikan 304 Not Modified, cache lokal langsung dipakai sehingga transfer data berkurang. Data prompt beranda dikemas sebagai JSON statis per bahasa dan tidak lewat backend.

## Tema dan Gaya

- Token tema Ant Design ada di `src/theme/antdTokens.mjs`, dipakai bersama oleh `src/theme/Root.tsx` (`ConfigProvider` runtime) dan `scripts/genAntdCss.mjs` (ekstraksi statis saat build)
- Variabel CSS tingkat situs dan dua set warna terang/gelap ada di `src/css/custom.css`
- Setelah mengubah token atau penggunaan komponen, jalankan `node scripts/genAntdCss.mjs --force` untuk memaksa pembuatan ulang gaya, lalu pratinjau dengan `yarn start`
