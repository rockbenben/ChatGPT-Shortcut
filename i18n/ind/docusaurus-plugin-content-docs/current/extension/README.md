---
sidebar_label: Memasang Ekstensi Browser
title: Ekstensi AI Short | Sidebar ChatGPT/Gemini/Claude · Chrome/Edge/Firefox
description: Panggil prompt AiShort langsung dari sidebar browser, berdampingan dengan halaman chat ChatGPT, Gemini, dan Claude, tanpa berpindah tab untuk salin-tempel. Pemasangan satu klik di Chrome, Edge, dan Firefox.
---

# Memasang Ekstensi Browser

Ekstensi AI Short (ChatGPT Shortcut) mengemas 5000+ prompt secara lokal bersama ekstensi dan menyajikannya dalam **sidebar, popup, jendela terpisah** di samping halaman chat ChatGPT, Gemini, Claude, DeepSeek, dan lainnya — tidak perlu kembali ke aishort.top untuk salin-tempel. Mendukung Chrome, Edge, Firefox; tekan `Alt + Shift + S` untuk membukanya dengan cepat.

## Cara Memasang

### 1. Toko aplikasi (disarankan, pemasangan satu klik)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (sejak v4.4.0 selaras dengan versi Chrome; perbedaannya lihat [Pengaturan ekstensi Firefox](./firefox-extension-setting))

### 2. Toko tidak bisa dibuka? Paket pemasangan lokal

Unduh dari kanal berikut, lalu pasang sesuai tutorialnya:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **Mirror Tiongkok**: [Alist Cloud Drive](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [Lanzou Cloud (kata sandi: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Tutorial pemasangan: [File CRX](./manual-chrome-extension) · [File ZIP](./manual-chrome-extension-zip)

## Setelah Terpasang

Tekan `Alt + Shift + S` untuk membukanya, atau klik ikon di toolbar. Penggunaan lengkap lihat [Tutorial penggunaan](./usage).

## Catatan Privasi

- Ekstensi memiliki perpustakaan prompt bawaan; menjelajah, mencari, dan menyalin tidak memerlukan akun, dan ekstensi tidak menyisipkan konten ke situs yang Anda kunjungi
- Preferensi seperti bahasa, tema, dan mode tampilan disimpan di penyimpanan lokal ekstensi browser
- Hanya fitur yang memerlukan akun — login, komunitas, sinkronisasi koleksi — yang meminta API AiShort; konten halaman yang Anda kunjungi tidak dibaca atau diubah (sesuai keterangan izin di masing-masing toko aplikasi)
- Penjelasan lengkap pemrosesan data ada di [Kebijakan Privasi](../privacy-policy)

## Skrip Tampermonkey (userscript)

Selain ekstensi, kami juga menyediakan [**skrip Tampermonkey ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey adalah ekstensi browser yang memungkinkan pengguna menjalankan skrip kustom untuk memperkaya fungsi halaman web.

Dengan skrip ini Anda dapat memunculkan sidebar AiShort di situs mana pun. Perlu diperhatikan, karena halaman resmi ChatGPT membatasi injeksi skrip, di halaman tersebut skrip berjalan sebagai **popup**, bukan sidebar.

Setelah mengaktifkan sidebar AiShort, Anda akan melihat ikon hijau di sudut kanan bawah halaman yang didukung. Klik ikon tersebut untuk membuka atau menutup sidebar. Saat ini secara default didukung ChatGPT, Gemini, Claude, Doubao, dan lainnya.

![](/img/docs/extension-sidebar.webp)
